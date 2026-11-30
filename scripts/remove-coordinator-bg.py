import gc
import os
import sys
import numpy as np
import onnxruntime as ort
from PIL import Image
from rembg import new_session, remove
from scipy.ndimage import binary_dilation, distance_transform_edt, gaussian_filter, label, sobel


def keep_main_person(rgba_arr):
    alpha = rgba_arr[:, :, 3]
    binary = alpha > 24
    labeled, num = label(binary)
    if num <= 1:
        return rgba_arr
    counts = np.bincount(labeled.ravel())
    counts[0] = 0
    main_id = int(np.argmax(counts))
    keep = labeled == main_id
    keep_soft = binary_dilation(keep, iterations=4)
    out = rgba_arr.copy()
    out[:, :, 3] = np.where(keep_soft, alpha, 0)
    return out


def pull_foreground_edges(rgba_arr):
    rgb = rgba_arr[:, :, :3].astype(np.float32)
    alpha = rgba_arr[:, :, 3].astype(np.float32) / 255.0
    solid = alpha >= 0.92
    if not np.any(solid):
        return rgba_arr
    _, indices = distance_transform_edt(~solid, return_indices=True)
    nearest_rgb = rgb[indices[0], indices[1]]
    edge = (alpha > 0.01) & (alpha < 0.92)
    blend = np.clip((0.92 - alpha) / 0.92, 0.0, 1.0)
    blend = np.power(blend, 0.65)
    out_rgb = rgb.copy()
    for c in range(3):
        out_rgb[:, :, c] = np.where(
            edge,
            rgb[:, :, c] * (1.0 - blend) + nearest_rgb[:, :, c] * blend,
            rgb[:, :, c],
        )
    out = rgba_arr.copy()
    out[:, :, :3] = np.clip(out_rgb, 0, 255).astype(np.uint8)
    out[alpha < 0.03, 3] = 0
    return out


def frame_portrait(rgba_im, target_w=640, target_h=960):
    arr = np.asarray(rgba_im)
    alpha = arr[:, :, 3]
    ys, xs = np.where(alpha > 40)
    top_y = int(ys.min())
    bottom_y = int(ys.max()) + 1
    head_band = (ys >= top_y) & (ys <= top_y + 260)
    head_cx = float(np.median(xs[head_band]))
    body_cx = float(np.median(xs))
    cx = head_cx * 0.65 + body_cx * 0.35

    desired_top = int(round(target_h * 0.085))
    avail_h = target_h - desired_top
    person_h = bottom_y - top_y
    scale = avail_h / float(person_h)

    scaled_w = int(round(rgba_im.width * scale))
    scaled_h = int(round(rgba_im.height * scale))
    resized = rgba_im.resize((scaled_w, scaled_h), Image.Resampling.LANCZOS)

    paste_x = int(round(target_w / 2.0 - cx * scale))
    paste_y = int(round(desired_top - top_y * scale))

    canvas = Image.new("RGBA", (target_w, target_h), (0, 0, 0, 0))
    canvas.paste(resized, (paste_x, paste_y), resized)
    return canvas


def make_halftone_grid(h, w, pitch=5.0, angle_deg=38.0):
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    rad = np.deg2rad(angle_deg)
    u = xx * np.cos(rad) + yy * np.sin(rad)
    v = -xx * np.sin(rad) + yy * np.cos(rad)
    du = (u % pitch) / pitch - 0.5
    dv = (v % pitch) / pitch - 0.5
    dist = np.sqrt(du * du + dv * dv) * 2.0
    return np.clip(1.0 - dist, 0.0, 1.0)


def make_comic_paper_texture(h, w, seed=19):
    rng = np.random.default_rng(seed)
    fine = rng.normal(0.0, 1.0, (h, w)).astype(np.float32)
    medium = gaussian_filter(rng.normal(0.0, 1.0, (h, w)).astype(np.float32), sigma=1.25)
    paper_fiber = gaussian_filter(
        rng.normal(0.0, 1.0, (h, w)).astype(np.float32), sigma=(3.8, 0.55)
    )
    cross_fiber = gaussian_filter(
        rng.normal(0.0, 1.0, (h, w)).astype(np.float32), sigma=(0.6, 2.8)
    )
    tex = fine * 0.44 + medium * 0.34 + paper_fiber * 0.24 + cross_fiber * 0.14
    tex /= np.std(tex) + 1e-6
    return tex


def apply_comic_print_texture(rgba_im, seed=19):
    arr = np.asarray(rgba_im, dtype=np.float32)
    orig = arr[:, :, :3] / 255.0
    alpha = arr[:, :, 3] / 255.0
    h, w, _ = arr.shape

    luma = orig[:, :, 0] * 0.299 + orig[:, :, 1] * 0.587 + orig[:, :, 2] * 0.114
    rgb = np.clip(luma[:, :, None] + (orig - luma[:, :, None]) * 0.86, 0.0, 1.0)
    rgb = np.clip((rgb - 0.47) * 1.19 + 0.47, 0.0, 1.0)

    r, g, b = orig[:, :, 0], orig[:, :, 1], orig[:, :, 2]
    skin_like = (
        np.clip((r - b - 0.06) / 0.14, 0.0, 1.0)
        * np.clip((r - g + 0.02) / 0.10, 0.0, 1.0)
        * np.clip((luma - 0.14) / 0.22, 0.0, 1.0)
    )
    skin_like = gaussian_filter(skin_like, sigma=3.0)

    shadow_w = (np.clip((0.44 - luma) / 0.44, 0.0, 1.0) ** 1.35) * (1.0 - skin_like * 0.45)
    shadow_ink = np.array([0.035, 0.135, 0.072], dtype=np.float32)
    rgb = rgb * (1.0 - shadow_w[:, :, None] * 0.44) + shadow_ink * (shadow_w[:, :, None] * 0.44)

    hi_w = np.clip((luma - 0.65) / 0.35, 0.0, 1.0) * (1.0 - skin_like * 0.5)
    newsprint_hi = np.array([0.88, 0.91, 0.82], dtype=np.float32)
    rgb = rgb * (1.0 - hi_w[:, :, None] * 0.28) + newsprint_hi * (hi_w[:, :, None] * 0.28)

    smooth_l = gaussian_filter(luma, sigma=0.75)
    gx = sobel(smooth_l, axis=1)
    gy = sobel(smooth_l, axis=0)
    edges = np.clip((np.hypot(gx, gy) - 0.14) / 0.42, 0.0, 1.0)
    edge_strength = 0.46 * (1.0 - skin_like * 0.65)
    rgb = rgb * (1.0 - (edges * edge_strength)[:, :, None])

    dots = make_halftone_grid(h, w, pitch=5.0, angle_deg=38.0)
    dot_zone = np.clip((0.72 - luma) / 0.58, 0.0, 1.0) * np.clip((luma - 0.04) / 0.14, 0.0, 1.0)
    dot_mask = np.clip((dots - (0.30 + luma * 0.36)) * 3.5, 0.0, 1.0) * dot_zone
    dot_strength = 0.26 * (1.0 - skin_like * 0.48)
    rgb = rgb * (1.0 - (dot_mask * dot_strength)[:, :, None])

    tex = make_comic_paper_texture(h, w, seed=seed)
    grain_amt = 0.068 * (1.0 - skin_like * 0.32)
    rgb = np.clip(rgb + (tex * grain_amt)[:, :, None], 0.0, 1.0)

    inside = alpha > 0.5
    dist = distance_transform_edt(inside)
    rim = np.exp(-((dist / 8.0) ** 2)) * (alpha > 0.08)
    yy = np.linspace(0.0, 1.0, h, dtype=np.float32)[:, None]
    top_weight = np.clip((0.84 - yy) / 0.55, 0.18, 1.0)
    rim_rgb = np.array([124 / 255.0, 224 / 255.0, 98 / 255.0], dtype=np.float32)
    rgb = np.clip(rgb + (rim * top_weight * 0.34)[:, :, None] * rim_rgb, 0.0, 1.0)

    out = np.zeros_like(arr, dtype=np.uint8)
    out[:, :, :3] = np.clip(rgb * 255.0, 0, 255).astype(np.uint8)
    out[:, :, 3] = arr[:, :, 3].astype(np.uint8)
    return Image.fromarray(out, "RGBA")


def main():
    if len(sys.argv) != 3:
        raise SystemExit("Usage: remove-coordinator-bg.py <raw-dir> <out-dir>")
    raw_dir, out_dir = sys.argv[1], sys.argv[2]
    os.makedirs(out_dir, exist_ok=True)

    opts = ort.SessionOptions()
    opts.enable_cpu_mem_arena = False
    opts.enable_mem_pattern = False
    opts.intra_op_num_threads = 2
    opts.inter_op_num_threads = 1
    session = new_session(
        "birefnet-general-lite",
        sess_opts=opts,
        providers=["CPUExecutionProvider"],
    )

    for idx, name in enumerate(sorted(os.listdir(raw_dir))):
        if not name.lower().endswith((".jpg", ".jpeg", ".png", ".webp")):
            continue
        slug = os.path.splitext(name)[0]
        raw = Image.open(os.path.join(raw_dir, name)).convert("RGB")
        w, h = raw.size
        cropped = raw.crop(
            (
                int(round(w * 0.125)),
                int(round(h * 0.1944)),
                int(round(w * 0.875)),
                int(round(h * 0.6989)),
            )
        )
        cut = remove(cropped, session=session)
        arr = np.asarray(cut.convert("RGBA"))
        arr = keep_main_person(arr)
        arr = pull_foreground_edges(arr)
        framed = frame_portrait(Image.fromarray(arr, "RGBA"), 640, 960)
        styled = apply_comic_print_texture(framed, seed=19 + idx * 7)
        out_webp = os.path.join(out_dir, f"{slug}.webp")
        styled.save(out_webp, format="WEBP", quality=90, alpha_quality=100, method=6)
        print(f"Cutout {slug}: {os.path.getsize(out_webp)} bytes", flush=True)
        gc.collect()


if __name__ == "__main__":
    main()
