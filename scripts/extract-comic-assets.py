import math
import os
import subprocess
import sys
from collections import deque

import numpy as np
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter


DEFAULT_CBR = "/home/irwtn/Downloads/Batman - One Bad Day - The Riddler 001 (2022) (Digital) (Zone-Empire).cbr"
PAGE_PREFIX = "Batman - One Bad Day (2022-) - The Riddler 001-"
REQUIRED_PAGES = [0, 2, 5, 10, 14, 15, 16, 21, 23, 25, 26, 42, 43, 44, 51, 57, 58, 62, 63]


def ensure_pages(cbr_path, pages_dir):
    os.makedirs(pages_dir, exist_ok=True)
    missing = [
        f"{PAGE_PREFIX}{num:03d}.jpg"
        for num in REQUIRED_PAGES
        if not os.path.exists(os.path.join(pages_dir, f"{PAGE_PREFIX}{num:03d}.jpg"))
    ]
    if not missing:
        return
    subprocess.run(
        ["unrar", "e", "-o+", cbr_path, *missing, pages_dir + "/"],
        check=True,
        stdout=subprocess.DEVNULL,
    )


def load_page(pages_dir, num):
    path = os.path.join(pages_dir, f"{PAGE_PREFIX}{num:03d}.jpg")
    return Image.open(path).convert("RGB")


def fit_cover(im, target_w, target_h, anchor_x=0.5, anchor_y=0.5):
    src_w, src_h = im.size
    scale = max(target_w / src_w, target_h / src_h)
    nw = max(target_w, int(round(src_w * scale)))
    nh = max(target_h, int(round(src_h * scale)))
    resized = im.resize((nw, nh), Image.Resampling.LANCZOS)
    x0 = int(round((nw - target_w) * anchor_x))
    y0 = int(round((nh - target_h) * anchor_y))
    return resized.crop((x0, y0, x0 + target_w, y0 + target_h))


def soft_patch(im, dst_box, src_box, feather=22):
    x0, y0, x1, y1 = dst_box
    w, h = x1 - x0, y1 - y0
    patch = im.crop(src_box).resize((w, h), Image.Resampling.LANCZOS)
    inset = min(feather, w // 4, h // 4)
    if inset > 0:
        mask = Image.new("L", (w, h), 0)
        draw = ImageDraw.Draw(mask)
        draw.rectangle([inset, inset, w - inset, h - inset], fill=255)
        mask = mask.filter(ImageFilter.GaussianBlur(radius=inset * 0.55))
    else:
        mask = Image.new("L", (w, h), 255)
    out = im.copy()
    out.paste(patch, (x0, y0), mask)
    return out


def grade_noir_emerald(im, black_lift=0.0, contrast=1.08, sat=1.05):
    arr = np.asarray(im.convert("RGB"), dtype=np.float32) / 255.0
    arr = np.clip((arr - 0.5) * contrast + 0.5, 0.0, 1.0)
    luma = arr[:, :, 0] * 0.299 + arr[:, :, 1] * 0.587 + arr[:, :, 2] * 0.114
    arr = np.clip(luma[:, :, None] + (arr - luma[:, :, None]) * sat, 0.0, 1.0)
    floor = np.array([6 / 255.0, 10 / 255.0, 7 / 255.0], dtype=np.float32)
    arr = np.maximum(arr * (1.0 - black_lift) + floor * black_lift, floor)
    return Image.fromarray((np.clip(arr, 0.0, 1.0) * 255).astype(np.uint8), "RGB")


def regrade_amber_to_emerald_gold(im):
    arr = np.asarray(im.convert("RGB"), dtype=np.float32) / 255.0
    r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]
    luma = 0.30 * r + 0.59 * g + 0.11 * b
    glow_mask = np.clip((luma - 0.62) / 0.30, 0.0, 1.0)
    dark_r = np.clip(luma * 0.24 + 0.015, 0.0, 1.0)
    dark_g = np.clip(np.power(luma, 0.88) * 0.66 + 0.035, 0.0, 1.0)
    dark_b = np.clip(luma * 0.28 + 0.02, 0.0, 1.0)
    gold_r = np.clip(luma * 0.96, 0.0, 1.0)
    gold_g = np.clip(luma * 0.78, 0.0, 1.0)
    gold_b = np.clip(luma * 0.36, 0.0, 1.0)
    out = np.stack(
        [
            dark_r * (1.0 - glow_mask * 0.85) + gold_r * (glow_mask * 0.85),
            dark_g * (1.0 - glow_mask * 0.65) + gold_g * (glow_mask * 0.65),
            dark_b * (1.0 - glow_mask * 0.75) + gold_b * (glow_mask * 0.75),
        ],
        axis=2,
    )
    return Image.fromarray((np.clip(out, 0.0, 1.0) * 255).astype(np.uint8), "RGB")


def regrade_warm_to_emerald(im):
    arr = np.asarray(im.convert("RGB"), dtype=np.float32) / 255.0
    luma = arr[:, :, 0] * 0.30 + arr[:, :, 1] * 0.59 + arr[:, :, 2] * 0.11
    redness = np.clip(arr[:, :, 0] - arr[:, :, 1] * 1.15, 0.0, 1.0)
    out = np.stack(
        [
            np.clip(luma * 0.22 + redness * 0.45, 6 / 255.0, 1.0),
            np.clip(np.power(luma, 0.86) * 0.78, 10 / 255.0, 1.0),
            np.clip(luma * 0.28, 7 / 255.0, 1.0),
        ],
        axis=2,
    )
    return Image.fromarray((np.clip(out, 0.0, 1.0) * 255).astype(np.uint8), "RGB")


def flood_fill_bg(bg_candidate, seeds=None):
    h, w = bg_candidate.shape
    visited = np.zeros((h, w), dtype=bool)
    q = deque()
    if seeds is None:
        for x in range(w):
            if bg_candidate[0, x]:
                visited[0, x] = True
                q.append((0, x))
            if bg_candidate[h - 1, x]:
                visited[h - 1, x] = True
                q.append((h - 1, x))
        for y in range(h):
            if bg_candidate[y, 0] and not visited[y, 0]:
                visited[y, 0] = True
                q.append((y, 0))
            if bg_candidate[y, w - 1] and not visited[y, w - 1]:
                visited[y, w - 1] = True
                q.append((y, w - 1))
    else:
        for y, x in seeds:
            if 0 <= y < h and 0 <= x < w and bg_candidate[y, x] and not visited[y, x]:
                visited[y, x] = True
                q.append((y, x))
    while q:
        y, x = q.popleft()
        if y > 0 and not visited[y - 1, x] and bg_candidate[y - 1, x]:
            visited[y - 1, x] = True
            q.append((y - 1, x))
        if y + 1 < h and not visited[y + 1, x] and bg_candidate[y + 1, x]:
            visited[y + 1, x] = True
            q.append((y + 1, x))
        if x > 0 and not visited[y, x - 1] and bg_candidate[y, x - 1]:
            visited[y, x - 1] = True
            q.append((y, x - 1))
        if x + 1 < w and not visited[y, x + 1] and bg_candidate[y, x + 1]:
            visited[y, x + 1] = True
            q.append((y, x + 1))
    return visited


def keep_largest_component(fg_mask, min_ratio=0.06):
    h, w = fg_mask.shape
    visited = np.zeros((h, w), dtype=bool)
    components = []
    for sy in range(h):
        row = fg_mask[sy]
        vrow = visited[sy]
        if not np.any(row & ~vrow):
            continue
        for sx in range(w):
            if not row[sx] or vrow[sx]:
                continue
            q = deque([(sy, sx)])
            visited[sy, sx] = True
            pts = []
            while q:
                y, x = q.popleft()
                pts.append((y, x))
                if y > 0 and fg_mask[y - 1, x] and not visited[y - 1, x]:
                    visited[y - 1, x] = True
                    q.append((y - 1, x))
                if y + 1 < h and fg_mask[y + 1, x] and not visited[y + 1, x]:
                    visited[y + 1, x] = True
                    q.append((y + 1, x))
                if x > 0 and fg_mask[y, x - 1] and not visited[y, x - 1]:
                    visited[y, x - 1] = True
                    q.append((y, x - 1))
                if x + 1 < w and fg_mask[y, x + 1] and not visited[y, x + 1]:
                    visited[y, x + 1] = True
                    q.append((y, x + 1))
            components.append(pts)
    if not components:
        return fg_mask
    max_len = max(len(c) for c in components)
    out = np.zeros((h, w), dtype=bool)
    for pts in components:
        if len(pts) >= max_len * min_ratio:
            ys, xs = zip(*pts)
            out[ys, xs] = True
    return out


def decontaminate_edges(rgba_im, dark_rgb=(8, 18, 11), erode_px=1, blur_px=1.2):
    _, _, _, a = rgba_im.split()
    if erode_px > 0:
        a = a.filter(ImageFilter.MinFilter(size=erode_px * 2 + 1))
    if blur_px > 0:
        a = a.filter(ImageFilter.GaussianBlur(radius=blur_px))
    arr = np.asarray(rgba_im, dtype=np.float32)
    alpha = np.asarray(a, dtype=np.float32) / 255.0
    fringe = np.clip((0.92 - alpha) / 0.92, 0.0, 1.0)
    dark = np.array(dark_rgb, dtype=np.float32)
    for c in range(3):
        arr[:, :, c] = arr[:, :, c] * (1.0 - fringe * 0.72) + dark[c] * (fringe * 0.72)
    arr[:, :, 3] = np.clip(alpha * 255.0, 0, 255)
    return Image.fromarray(arr.astype(np.uint8), "RGBA")


def apply_linear_alpha(rgba_im, top_fade=0.0, bottom_fade=0.0, left_fade=0.0, right_fade=0.0):
    arr = np.asarray(rgba_im.convert("RGBA"), dtype=np.float32)
    h, w, _ = arr.shape
    mask = np.ones((h, w), dtype=np.float32)
    if top_fade > 0:
        n = max(1, int(h * top_fade))
        ramp = np.linspace(0.0, 1.0, n, dtype=np.float32)[:, None]
        mask[:n, :] *= ramp * ramp * (3.0 - 2.0 * ramp)
    if bottom_fade > 0:
        n = max(1, int(h * bottom_fade))
        ramp = np.linspace(1.0, 0.0, n, dtype=np.float32)[:, None]
        mask[h - n :, :] *= ramp * ramp * (3.0 - 2.0 * ramp)
    if left_fade > 0:
        n = max(1, int(w * left_fade))
        ramp = np.linspace(0.0, 1.0, n, dtype=np.float32)[None, :]
        mask[:, :n] *= ramp * ramp * (3.0 - 2.0 * ramp)
    if right_fade > 0:
        n = max(1, int(w * right_fade))
        ramp = np.linspace(1.0, 0.0, n, dtype=np.float32)[None, :]
        mask[:, w - n :] *= ramp * ramp * (3.0 - 2.0 * ramp)
    arr[:, :, 3] = np.clip(arr[:, :, 3] * mask, 0, 255)
    return Image.fromarray(arr.astype(np.uint8), "RGBA")


def extract_crimson_question_mask(p000):
    hat = p000.crop((710, 480, 1340, 1260))
    arr = np.asarray(hat, dtype=np.float32)
    r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]
    score = r - np.maximum(g, b) * 1.15
    mask = np.clip((score - 22.0) / 52.0, 0.0, 1.0)
    m_im = Image.fromarray((mask * 255).astype(np.uint8), "L")
    m_im = m_im.filter(ImageFilter.GaussianBlur(radius=0.8))
    bbox = m_im.getbbox()
    if bbox:
        pad = 12
        x0 = max(0, bbox[0] - pad)
        y0 = max(0, bbox[1] - pad)
        x1 = min(m_im.width, bbox[2] + pad)
        y1 = min(m_im.height, bbox[3] + pad)
        m_im = m_im.crop((x0, y0, x1, y1))
    return m_im


def build_diamond_emblem(inner_im, border_hex, glow_hex, size=320):
    canvas = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    cx = cy = size // 2
    outer_r = int(size * 0.44)
    inner_r = int(size * 0.39)

    def hex_rgb(h):
        h = h.lstrip("#")
        return tuple(int(h[i : i + 2], 16) for i in (0, 2, 4))

    b_rgb = hex_rgb(border_hex)
    g_rgb = hex_rgb(glow_hex)

    glow = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    gdraw = ImageDraw.Draw(glow)
    gdraw.polygon(
        [(cx, cy - outer_r), (cx + outer_r, cy), (cx, cy + outer_r), (cx - outer_r, cy)],
        fill=(*g_rgb, 95),
    )
    glow = glow.filter(ImageFilter.GaussianBlur(radius=16))
    canvas = Image.alpha_composite(canvas, glow)

    mask = Image.new("L", (size, size), 0)
    mdraw = ImageDraw.Draw(mask)
    mdraw.polygon(
        [(cx, cy - inner_r), (cx + inner_r, cy), (cx, cy + inner_r), (cx - inner_r, cy)],
        fill=255,
    )
    fitted = fit_cover(inner_im.convert("RGB"), size, size)
    fitted = fitted.filter(ImageFilter.UnsharpMask(radius=1.2, percent=115, threshold=2))
    fitted_rgba = fitted.convert("RGBA")
    fitted_rgba.putalpha(mask)

    base = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    bdraw = ImageDraw.Draw(base)
    bdraw.polygon(
        [(cx, cy - outer_r), (cx + outer_r, cy), (cx, cy + outer_r), (cx - outer_r, cy)],
        fill=(6, 10, 7, 245),
    )
    canvas = Image.alpha_composite(canvas, base)
    canvas = Image.alpha_composite(canvas, fitted_rgba)

    frame = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    fdraw = ImageDraw.Draw(frame)
    fdraw.polygon(
        [(cx, cy - outer_r), (cx + outer_r, cy), (cx, cy + outer_r), (cx - outer_r, cy)],
        outline=(*b_rgb, 235),
        width=4,
    )
    fdraw.polygon(
        [(cx, cy - inner_r), (cx + inner_r, cy), (cx, cy + inner_r), (cx - inner_r, cy)],
        outline=(*g_rgb, 150),
        width=2,
    )
    for px, py in [(cx, cy - outer_r), (cx + outer_r, cy), (cx, cy + outer_r), (cx - outer_r, cy)]:
        fdraw.ellipse([px - 4, py - 4, px + 4, py + 4], fill=(*b_rgb, 255))
    return Image.alpha_composite(canvas, frame)


def build_reward_crest(q_mask, primary_hex, secondary_hex, dark_hex, size=320):
    def hex_rgb(h):
        h = h.lstrip("#")
        return tuple(int(h[i : i + 2], 16) for i in (0, 2, 4))

    p_rgb = hex_rgb(primary_hex)
    s_rgb = hex_rgb(secondary_hex)
    d_rgb = hex_rgb(dark_hex)

    canvas = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    cx = cy = size // 2
    r1 = int(size * 0.44)
    r2 = int(size * 0.37)
    r3 = int(size * 0.31)

    halo = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    hdraw = ImageDraw.Draw(halo)
    hdraw.polygon(
        [(cx, cy - r1), (cx + r1, cy), (cx, cy + r1), (cx - r1, cy)],
        fill=(*p_rgb, 95),
    )
    halo = halo.filter(ImageFilter.GaussianBlur(radius=18))
    canvas = Image.alpha_composite(canvas, halo)

    shield = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    sdraw = ImageDraw.Draw(shield)
    sdraw.polygon(
        [(cx, cy - r1), (cx + r1, cy), (cx, cy + r1), (cx - r1, cy)],
        fill=(8, 14, 10, 245),
        outline=(*p_rgb, 240),
        width=5,
    )
    sdraw.polygon(
        [(cx, cy - r2), (cx + r2, cy), (cx, cy + r2), (cx - r2, cy)],
        fill=(*d_rgb, 90),
        outline=(*s_rgb, 185),
        width=2,
    )
    sdraw.polygon(
        [(cx, cy - r3), (cx + r3, cy), (cx, cy + r3), (cx - r3, cy)],
        outline=(*p_rgb, 120),
        width=2,
    )
    for angle in range(0, 360, 45):
        rad = math.radians(angle)
        x0 = cx + math.cos(rad) * (r2 - 6)
        y0 = cy + math.sin(rad) * (r2 - 6)
        x1 = cx + math.cos(rad) * (r1 - 4)
        y1 = cy + math.sin(rad) * (r1 - 4)
        sdraw.line([(x0, y0), (x1, y1)], fill=(*s_rgb, 150), width=2)

    canvas = Image.alpha_composite(canvas, shield)

    q_scaled = q_mask.copy()
    q_scaled.thumbnail((int(size * 0.42), int(size * 0.46)), Image.Resampling.LANCZOS)
    qw, qh = q_scaled.size
    grad = np.zeros((qh, qw, 4), dtype=np.uint8)
    qa = np.asarray(q_scaled, dtype=np.float32) / 255.0
    yy = np.linspace(0.0, 1.0, qh, dtype=np.float32)[:, None]
    for c in range(3):
        grad[:, :, c] = np.clip(s_rgb[c] * (1.0 - yy) + p_rgb[c] * yy, 0, 255).astype(np.uint8)
    grad[:, :, 3] = np.clip(qa * 255.0, 0, 255).astype(np.uint8)
    q_im = Image.fromarray(grad, "RGBA")

    q_glow = q_im.filter(ImageFilter.GaussianBlur(radius=6))
    ox = cx - qw // 2
    oy = cy - qh // 2 + 2
    canvas.alpha_composite(q_glow, (ox, oy))
    canvas.alpha_composite(q_im, (ox, oy))
    return canvas


def build_footer_circle(q_mask, size=1200):
    canvas = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(canvas)
    cx = cy = size // 2

    rings = [
        (560, (143, 227, 82, 225), 5),
        (536, (34, 154, 72, 185), 3),
        (440, (143, 227, 82, 200), 4),
        (418, (34, 154, 72, 165), 2),
        (330, (143, 227, 82, 145), 2),
    ]
    for radius, color, width in rings:
        draw.ellipse(
            [cx - radius, cy - radius, cx + radius, cy + radius],
            outline=color,
            width=width,
        )

    for i in range(72):
        deg = i * 5
        rad = math.radians(deg)
        r_in = 538 if i % 2 == 0 else 546
        r_out = 558
        draw.line(
            [
                (cx + math.cos(rad) * r_in, cy + math.sin(rad) * r_in),
                (cx + math.cos(rad) * r_out, cy + math.sin(rad) * r_out),
            ],
            fill=(143, 227, 82, 215 if i % 3 == 0 else 135),
            width=3 if i % 3 == 0 else 2,
        )

    for i in range(36):
        deg = i * 10
        rad = math.radians(deg)
        px = cx + math.cos(rad) * 374
        py = cy + math.sin(rad) * 374
        d = 10 if i % 3 == 0 else 6
        draw.polygon(
            [(px, py - d), (px + d, py), (px, py + d), (px - d, py)],
            outline=(143, 227, 82, 200),
            fill=(34, 154, 72, 140) if i % 3 == 0 else None,
        )

    q_glyph = q_mask.copy()
    q_glyph.thumbnail((72, 82), Image.Resampling.LANCZOS)
    qa = np.asarray(q_glyph, dtype=np.float32) / 255.0
    q_rgba = np.zeros((q_glyph.height, q_glyph.width, 4), dtype=np.uint8)
    q_rgba[:, :, 0] = 143
    q_rgba[:, :, 1] = 227
    q_rgba[:, :, 2] = 82
    q_rgba[:, :, 3] = np.clip(qa * 245.0, 0, 255).astype(np.uint8)
    q_stamp = Image.fromarray(q_rgba, "RGBA")

    for i in range(12):
        deg = i * 30
        rad = math.radians(deg)
        rotated = q_stamp.rotate(-deg - 90, resample=Image.Resampling.BICUBIC, expand=True)
        px = int(cx + math.cos(rad) * 488 - rotated.width / 2)
        py = int(cy + math.sin(rad) * 488 - rotated.height / 2)
        canvas.alpha_composite(rotated, (px, py))

    return canvas


def build_hero_bg(p042):
    panel = p042.crop((0, 2127, 1988, 2948))
    fog_src = panel.crop((1380, 15, 1940, 295))
    fog_patch = Image.new("RGB", (560, 440))
    fog_patch.paste(fog_src, (0, 0))
    fog_patch.paste(fog_src.transpose(Image.Transpose.FLIP_TOP_BOTTOM), (0, 160))
    mask = Image.new("L", (560, 440), 0)
    mdraw = ImageDraw.Draw(mask)
    mdraw.rectangle([38, 38, 522, 402], fill=255)
    mask = mask.filter(ImageFilter.GaussianBlur(radius=24))
    panel = panel.copy()
    panel.paste(fog_patch, (1390, 230), mask)
    panel = grade_noir_emerald(panel, black_lift=0.05, contrast=1.08, sat=1.06)

    w, h = 1988, 1118
    canvas = Image.new("RGB", (w, h), (6, 10, 7))
    top_pad = h - panel.height
    canvas.paste(panel, (0, top_pad))

    arr = np.asarray(canvas, dtype=np.float32)
    bg = np.array([6.0, 10.0, 7.0], dtype=np.float32)

    fade_end = top_pad + 260
    yy = np.linspace(0.0, 1.0, fade_end, dtype=np.float32)[:, None, None]
    curve = np.clip((yy - 0.32) / 0.68, 0.0, 1.0)
    curve = curve * curve * (3.0 - 2.0 * curve)
    strip = arr[top_pad : top_pad + 260, :, :]
    ext = Image.fromarray(strip[::-1, :, :].astype(np.uint8), "RGB").resize(
        (w, fade_end), Image.Resampling.BILINEAR
    )
    ext = ext.filter(ImageFilter.GaussianBlur(radius=42))
    ext_arr = np.asarray(ext, dtype=np.float32)

    arr[:top_pad, :, :] = bg * (1.0 - curve[:top_pad]) + ext_arr[:top_pad] * curve[:top_pad] * 0.55
    seam_curve = np.linspace(0.0, 1.0, 260, dtype=np.float32)[:, None, None]
    seam_curve = seam_curve * seam_curve * (3.0 - 2.0 * seam_curve)
    top_blend = bg * (1.0 - curve[top_pad:]) + ext_arr[top_pad:] * curve[top_pad:] * 0.55
    arr[top_pad:fade_end, :, :] = (
        top_blend * (1.0 - seam_curve) + arr[top_pad:fade_end, :, :] * seam_curve
    )

    out = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8), "RGB")
    out = out.filter(ImageFilter.UnsharpMask(radius=1.3, percent=90, threshold=3))
    return out.resize((1920, 1080), Image.Resampling.LANCZOS)


def build_hero_front(p043):
    panel = p043.crop((75, 2267, 1912, 2952))
    panel = soft_patch(panel, (1410, 465, 1837, 685), (860, 465, 1287, 685), feather=22)
    panel = grade_noir_emerald(panel, black_lift=0.0, contrast=1.22, sat=0.92)
    panel = panel.resize((1920, 720), Image.Resampling.LANCZOS)

    canvas = Image.new("RGBA", (1920, 1080), (0, 0, 0, 0))
    rgba_panel = panel.convert("RGBA")
    arr = np.asarray(rgba_panel, dtype=np.float32)
    luma = (arr[:, :, 0] * 0.299 + arr[:, :, 1] * 0.587 + arr[:, :, 2] * 0.114) / 255.0

    yy = np.linspace(0.0, 1.0, 720, dtype=np.float32)[:, None]
    xx = np.linspace(-1.0, 1.0, 1920, dtype=np.float32)[None, :]

    structure_alpha = np.clip((0.46 - luma) / 0.30, 0.0, 1.0)
    edge_weight = np.clip((np.abs(xx) - 0.34) / 0.42, 0.0, 1.0)
    bottom_weight = np.clip((yy - 0.36) / 0.40, 0.0, 1.0)
    frame_weight = np.maximum(edge_weight * np.clip(yy * 1.4, 0.0, 1.0), bottom_weight)
    top_fade = np.clip(yy / 0.26, 0.0, 1.0)

    alpha = structure_alpha * frame_weight * top_fade
    arr[:, :, 3] = np.clip(alpha * 235.0, 0, 255)
    fg = Image.fromarray(arr.astype(np.uint8), "RGBA")
    canvas.paste(fg, (0, 1080 - 720))
    return canvas


def build_about_hat(p063):
    crop = p063.crop((76, 2022, 376, 2430))
    arr = np.asarray(crop, dtype=np.float32)
    r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]
    luma = 0.299 * r + 0.587 * g + 0.114 * b
    bg_cand = (luma > 118) & (g > r + 4) & (g > b + 6)
    bg = flood_fill_bg(bg_cand)
    fg = keep_largest_component(~bg, min_ratio=0.25)
    rgba = np.zeros((arr.shape[0], arr.shape[1], 4), dtype=np.uint8)
    rgba[:, :, :3] = arr.astype(np.uint8)
    rgba[:, :, 3] = np.where(fg, 255, 0).astype(np.uint8)
    im = Image.fromarray(rgba, "RGBA")
    im = decontaminate_edges(im, dark_rgb=(9, 20, 11), erode_px=1, blur_px=1.1)
    bbox = im.getbbox()
    if bbox:
        im = im.crop(bbox)
    im = ImageEnhance.Contrast(im).enhance(1.14)
    im = im.filter(ImageFilter.UnsharpMask(radius=1.1, percent=120, threshold=2))
    out = Image.new("RGBA", (480, 480), (0, 0, 0, 0))
    im.thumbnail((430, 430), Image.Resampling.LANCZOS)
    out.paste(im, ((480 - im.width) // 2, (480 - im.height) // 2), im)
    return out


def build_about_phone(p063):
    crop = p063.crop((330, 2375, 595, 2675))
    arr = np.asarray(crop, dtype=np.float32)
    h, w, _ = arr.shape
    arr[:95, 160:, :] = [180, 215, 160]
    r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]
    luma = 0.299 * r + 0.587 * g + 0.114 * b
    bg_cand = (luma > 132) & (g > r - 2)
    bg = flood_fill_bg(bg_cand)
    fg = keep_largest_component(~bg, min_ratio=0.25)
    rgba = np.zeros((h, w, 4), dtype=np.uint8)
    rgba[:, :, :3] = arr.astype(np.uint8)
    rgba[:, :, 3] = np.where(fg, 255, 0).astype(np.uint8)
    im = Image.fromarray(rgba, "RGBA")
    im = decontaminate_edges(im, dark_rgb=(8, 19, 10), erode_px=1, blur_px=1.1)
    bbox = im.getbbox()
    if bbox:
        im = im.crop(bbox)
    im = ImageEnhance.Contrast(im).enhance(1.15)
    im = im.filter(ImageFilter.UnsharpMask(radius=1.0, percent=125, threshold=2))
    out = Image.new("RGBA", (440, 480), (0, 0, 0, 0))
    im.thumbnail((390, 430), Image.Resampling.LANCZOS)
    out.paste(im, ((440 - im.width) // 2, (480 - im.height) // 2), im)
    return out


def build_about_crt(p005):
    crop = p005.crop((68, 72, 682, 636))
    w, h = crop.size
    mask = Image.new("L", (w, h), 0)
    draw = ImageDraw.Draw(mask)
    draw.rounded_rectangle([12, 12, w - 12, h - 12], radius=82, fill=255)
    mask = mask.filter(ImageFilter.GaussianBlur(radius=4))
    arr = np.asarray(crop, dtype=np.float32)
    arr[:, :, 1] = np.clip(arr[:, :, 1] * 1.12 + 4, 0, 255)
    rgba = Image.fromarray(arr.astype(np.uint8), "RGB").convert("RGBA")
    rgba.putalpha(mask)

    out = Image.new("RGBA", (540, 380), (0, 0, 0, 0))
    crt = rgba.resize((460, 324), Image.Resampling.LANCZOS)
    rim = Image.new("RGBA", (540, 380), (0, 0, 0, 0))
    rdraw = ImageDraw.Draw(rim)
    rdraw.rounded_rectangle(
        [38, 26, 502, 354],
        radius=58,
        outline=(143, 227, 82, 130),
        width=4,
    )
    rim_glow = rim.filter(ImageFilter.GaussianBlur(radius=8))
    out = Image.alpha_composite(out, rim_glow)
    out.alpha_composite(crt, (40, 28))
    out = Image.alpha_composite(out, rim)
    return out


def build_timeline_mountain(p023):
    crop = p023.crop((535, 185, 1988, 2715))
    crop = grade_noir_emerald(crop, black_lift=0.04, contrast=1.09, sat=1.05)
    w, h = crop.size
    top_pad = 360
    canvas = Image.new("RGB", (w, h + top_pad), (6, 10, 7))
    canvas.paste(crop, (0, top_pad))

    arr = np.asarray(canvas, dtype=np.float32)
    bg = np.array([6.0, 10.0, 7.0], dtype=np.float32)
    fade_h = 280
    ramp = np.linspace(0.0, 1.0, fade_h, dtype=np.float32)[:, None, None]
    ramp = ramp * ramp * (3.0 - 2.0 * ramp)
    arr[top_pad : top_pad + fade_h, :, :] = (
        bg * (1.0 - ramp) + arr[top_pad : top_pad + fade_h, :, :] * ramp
    )
    out = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8), "RGB")
    out = out.filter(ImageFilter.UnsharpMask(radius=1.3, percent=95, threshold=3))
    return out.resize((1440, 2400), Image.Resampling.LANCZOS)


def build_timeline_ruins_mid(p026):
    panel = p026.crop((75, 1053, 1912, 1982))
    panel = soft_patch(panel, (465, 45, 745, 245), (840, 45, 1120, 245), feather=26)
    panel = grade_noir_emerald(panel, black_lift=0.05, contrast=1.12, sat=1.06)
    rgba = panel.convert("RGBA")
    rgba = apply_linear_alpha(rgba, top_fade=0.28, bottom_fade=0.14, left_fade=0.12, right_fade=0.12)
    return rgba.resize((1480, 760), Image.Resampling.LANCZOS)


def build_timeline_ruins_end(p010):
    panel = p010.crop((0, 110, 1988, 778))
    graded = regrade_amber_to_emerald_gold(panel)
    arr = np.asarray(graded, dtype=np.float32)
    raw = np.asarray(panel, dtype=np.float32)
    raw_luma = (raw[:, :, 0] * 0.299 + raw[:, :, 1] * 0.587 + raw[:, :, 2] * 0.114) / 255.0

    h, w, _ = arr.shape
    yy = np.linspace(0.0, 1.0, h, dtype=np.float32)[:, None]
    sky_clear = np.clip((raw_luma - 0.80) / 0.14, 0.0, 1.0) * np.clip((0.46 - yy) / 0.30, 0.0, 1.0)
    alpha = 1.0 - sky_clear

    box_mask = Image.new("L", (w, h), 255)
    bdraw = ImageDraw.Draw(box_mask)
    bdraw.rectangle([295, 0, 620, 210], fill=0)
    box_mask = box_mask.filter(ImageFilter.GaussianBlur(radius=14))
    alpha *= np.asarray(box_mask, dtype=np.float32) / 255.0

    rgba = np.zeros((h, w, 4), dtype=np.uint8)
    rgba[:, :, :3] = arr.astype(np.uint8)
    rgba[:, :, 3] = np.clip(alpha * 255.0, 0, 255).astype(np.uint8)
    im = Image.fromarray(rgba, "RGBA")
    im = apply_linear_alpha(im, top_fade=0.12, bottom_fade=0.18, left_fade=0.10, right_fade=0.10)
    out = Image.new("RGBA", (1920, 960), (0, 0, 0, 0))
    resized = im.resize((1920, 646), Image.Resampling.LANCZOS)
    out.paste(resized, (0, 960 - 646), resized)
    return out


def build_timeline_bgs(pages):
    bgs = {}
    bg1 = fit_cover(pages[5].crop((68, 72, 682, 636)), 1024, 1280)
    bgs["timeline.bg1"] = grade_noir_emerald(bg1, black_lift=0.05, contrast=1.1, sat=1.1)

    bg2_raw = fit_cover(pages[16].crop((0, 1751, 1480, 2327)), 1024, 1280, anchor_x=0.45)
    bg2 = regrade_warm_to_emerald(bg2_raw)
    bgs["timeline.bg2"] = grade_noir_emerald(bg2, black_lift=0.05, contrast=1.1, sat=1.08)

    bg3_raw = fit_cover(pages[25].crop((495, 83, 1914, 525)), 1024, 1280, anchor_x=0.38)
    bgs["timeline.bg3"] = grade_noir_emerald(bg3_raw, black_lift=0.05, contrast=1.08, sat=1.05)

    bg4_raw = fit_cover(pages[43].crop((75, 1695, 1912, 2115)), 1024, 1280, anchor_x=0.68)
    bgs["timeline.bg4"] = grade_noir_emerald(bg4_raw, black_lift=0.05, contrast=1.12, sat=1.06)

    bg5_raw = fit_cover(pages[57].crop((702, 2022, 1285, 2950)), 1024, 1280)
    bgs["timeline.bg5"] = grade_noir_emerald(bg5_raw, black_lift=0.05, contrast=1.1, sat=1.05)
    return bgs


def build_faq_character(p000):
    crop = p000.crop((180, 200, 1840, 2110))
    arr = np.asarray(crop, dtype=np.float32)
    h, w, _ = arr.shape
    r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]
    luma = 0.299 * r + 0.587 * g + 0.114 * b

    is_white_or_pale_green = (luma > 180) | ((g > 158) & (r > 118) & (b > 95))
    is_outer_red_splatter = (r > 105) & (g < 75) & (b < 75)
    outer_zone = np.ones((h, w), dtype=bool)
    outer_zone[180:1360, 280:1360] = False
    bg_cand = is_white_or_pale_green | (is_outer_red_splatter & outer_zone)

    bg = flood_fill_bg(bg_cand)
    bg[:1480, :90] = True
    bg[:1480, w - 90 :] = True

    fg = keep_largest_component(~bg, min_ratio=0.04)

    rgba = np.zeros((h, w, 4), dtype=np.uint8)
    rgba[:, :, :3] = arr.astype(np.uint8)
    rgba[:, :, 3] = np.where(fg, 255, 0).astype(np.uint8)

    im = Image.fromarray(rgba, "RGBA")
    im = decontaminate_edges(im, dark_rgb=(7, 16, 10), erode_px=2, blur_px=1.6)
    im = apply_linear_alpha(im, bottom_fade=0.18, left_fade=0.05, right_fade=0.05)

    bbox = im.getbbox()
    if bbox:
        im = im.crop(bbox)
    im = ImageEnhance.Contrast(im).enhance(1.06)
    im = im.filter(ImageFilter.UnsharpMask(radius=1.2, percent=95, threshold=2))

    out = Image.new("RGBA", (960, 1152), (0, 0, 0, 0))
    im.thumbnail((920, 1110), Image.Resampling.LANCZOS)
    out.paste(im, ((960 - im.width) // 2, (1152 - im.height) // 2), im)
    return out


def build_footer_center(p026):
    crop = p026.crop((430, 83, 1610, 1015))
    crop = grade_noir_emerald(crop, black_lift=0.04, contrast=1.14, sat=1.08)
    w, h = crop.size
    rgba = crop.convert("RGBA")
    arr = np.asarray(rgba, dtype=np.float32)

    yy = np.linspace(0.0, 1.0, h, dtype=np.float32)[:, None]
    xx = np.linspace(-1.0, 1.0, w, dtype=np.float32)[None, :]
    radial = np.sqrt((xx / 0.90) ** 2 + ((yy - 0.52) / 0.78) ** 2)
    mask = np.clip((1.06 - radial) / 0.38, 0.0, 1.0)
    mask = mask * mask * (3.0 - 2.0 * mask)
    top_fade = np.clip(yy / 0.06, 0.0, 1.0)
    bottom_fade = np.clip((1.0 - yy) / 0.14, 0.0, 1.0)
    final_alpha = mask * top_fade * (0.28 + 0.72 * bottom_fade)

    arr[:, :, 3] = np.clip(final_alpha * 245.0, 0, 255)
    im = Image.fromarray(arr.astype(np.uint8), "RGBA")
    im = im.filter(ImageFilter.UnsharpMask(radius=1.2, percent=95, threshold=2))
    out = Image.new("RGBA", (960, 1080), (0, 0, 0, 0))
    resized = im.resize((960, 758), Image.Resampling.LANCZOS)
    out.paste(resized, (0, 1080 - 758), resized)
    return out


def build_footer_pillar(p015):
    crop = p015.crop((75, 2266, 445, 2952))
    arr = np.asarray(crop, dtype=np.float32)
    h, w, _ = arr.shape
    r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]
    leaf = (r > 205) & (g > 210) & (b > 200) & (np.abs(r - b) < 32)
    leaf_im = Image.fromarray((leaf.astype(np.uint8) * 255), "L")
    leaf_im = leaf_im.filter(ImageFilter.MaxFilter(size=9)).filter(
        ImageFilter.GaussianBlur(radius=4)
    )

    shifted = np.roll(arr, shift=-175, axis=0)
    shifted[h - 175 :, :, :] = np.roll(arr, shift=175, axis=0)[h - 175 :, :, :]
    lm = (np.asarray(leaf_im, dtype=np.float32) / 255.0)[:, :, None]
    cleaned = Image.fromarray(
        np.clip(arr * (1.0 - lm) + shifted * lm, 0, 255).astype(np.uint8), "RGB"
    )
    cleaned = grade_noir_emerald(cleaned, black_lift=0.02, contrast=1.18, sat=1.04)

    carr = np.asarray(cleaned.convert("RGBA"), dtype=np.float32)
    luma = (carr[:, :, 0] * 0.299 + carr[:, :, 1] * 0.587 + carr[:, :, 2] * 0.114) / 255.0
    xx = np.linspace(0.0, 1.0, w, dtype=np.float32)[None, :]
    yy = np.linspace(0.0, 1.0, h, dtype=np.float32)[:, None]

    pillar_keep = np.clip((0.76 - xx) / 0.34, 0.0, 1.0)
    tone_keep = np.clip((0.68 - luma) / 0.32, 0.0, 1.0)
    top_fade = np.clip(yy / 0.18, 0.0, 1.0)
    alpha = np.maximum(pillar_keep * 0.9, pillar_keep * tone_keep) * top_fade
    carr[:, :, 3] = np.clip(alpha * 240.0, 0, 255)
    im = Image.fromarray(carr.astype(np.uint8), "RGBA")
    im = apply_linear_alpha(im, bottom_fade=0.08, right_fade=0.22)
    im = im.filter(ImageFilter.UnsharpMask(radius=1.1, percent=110, threshold=2))
    out = Image.new("RGBA", (640, 760), (0, 0, 0, 0))
    resized = im.resize((410, 760), Image.Resampling.LANCZOS)
    out.paste(resized, (0, 0), resized)
    return out


def build_registration_bg(p058):
    panel = p058.crop((74, 2420, 1911, 2955))
    panel = grade_noir_emerald(panel, black_lift=0.06, contrast=1.1, sat=1.06)
    w, h = panel.size
    out_h = 840
    pad = (out_h - h) // 2
    canvas = Image.new("RGB", (w, out_h), (6, 10, 7))
    top_ext = panel.crop((0, 0, w, pad + 110)).transpose(Image.Transpose.FLIP_TOP_BOTTOM)
    bot_ext = panel.crop((0, h - (out_h - h - pad) - 110, w, h)).transpose(
        Image.Transpose.FLIP_TOP_BOTTOM
    )
    canvas.paste(top_ext.filter(ImageFilter.GaussianBlur(radius=14)), (0, 0))
    canvas.paste(bot_ext.filter(ImageFilter.GaussianBlur(radius=14)), (0, pad + h - 110))

    p_mask = Image.new("L", (w, h), 0)
    pm_arr = np.ones((h, w), dtype=np.float32)
    seam = 110
    r_top = np.linspace(0.0, 1.0, seam, dtype=np.float32)[:, None]
    r_bot = np.linspace(1.0, 0.0, seam, dtype=np.float32)[:, None]
    pm_arr[:seam, :] = r_top * r_top * (3.0 - 2.0 * r_top)
    pm_arr[h - seam :, :] = r_bot * r_bot * (3.0 - 2.0 * r_bot)
    p_mask = Image.fromarray((pm_arr * 255).astype(np.uint8), "L")
    canvas.paste(panel, (0, pad), p_mask)

    arr = np.asarray(canvas, dtype=np.float32)
    bg = np.array([6.0, 10.0, 7.0], dtype=np.float32)
    yy = np.linspace(0.0, 1.0, out_h, dtype=np.float32)[:, None, None]
    xx = np.linspace(-1.0, 1.0, w, dtype=np.float32)[None, :, None]
    v_fade = np.clip(yy / 0.30, 0.0, 1.0) * np.clip((1.0 - yy) / 0.30, 0.0, 1.0)
    h_fade = np.clip((1.0 - np.abs(xx)) / 0.22, 0.0, 1.0)
    keep = (v_fade * v_fade * (3.0 - 2.0 * v_fade)) * (h_fade * h_fade * (3.0 - 2.0 * h_fade))
    arr = bg * (1.0 - keep) + arr * keep
    out = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8), "RGB")
    return out.resize((1920, 960), Image.Resampling.LANCZOS)


def build_registration_dossier(p057):
    panel = p057.crop((702, 1172, 1285, 1982))
    rain_patch = panel.crop((0, 0, 290, 118)).transpose(Image.Transpose.FLIP_LEFT_RIGHT)
    mask = Image.new("L", (290, 118), 0)
    mdraw = ImageDraw.Draw(mask)
    mdraw.rectangle([28, 0, 290, 94], fill=255)
    mask = mask.filter(ImageFilter.GaussianBlur(radius=14))
    cleaned = panel.copy()
    cleaned.paste(rain_patch, (293, 0), mask)
    cleaned = grade_noir_emerald(cleaned, black_lift=0.04, contrast=1.12, sat=1.08)
    cleaned = cleaned.filter(ImageFilter.UnsharpMask(radius=1.2, percent=105, threshold=2))
    return fit_cover(cleaned, 720, 1020, anchor_x=0.5, anchor_y=0.35)


def build_registration_drone_feed(p063):
    crop = p063.crop((1334, 2210, 1865, 2670))
    pad_l, pad_r = 28, 22
    padded = Image.new("RGB", (crop.width + pad_l + pad_r, crop.height), (10, 20, 13))
    padded.paste(crop, (pad_l, 0))
    rotated = padded.rotate(
        -8.2, resample=Image.Resampling.BICUBIC, expand=True, fillcolor=(10, 20, 13)
    )
    rw, rh = rotated.size
    screen = rotated.crop((int(rw * 0.085), int(rh * 0.165), int(rw * 0.905), int(rh * 0.77)))
    arr = np.asarray(screen, dtype=np.float32)
    sh, sw, _ = arr.shape
    r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]
    white_tail = (r > 205) & (g > 205) & (b > 205)
    tail_zone = np.zeros((sh, sw), dtype=bool)
    tail_zone[int(sh * 0.65) :, : int(sw * 0.42)] = True
    bad = white_tail & tail_zone
    if np.any(bad):
        bad_im = Image.fromarray((bad.astype(np.uint8) * 255), "L")
        bad_im = bad_im.filter(ImageFilter.MaxFilter(size=11)).filter(
            ImageFilter.GaussianBlur(radius=4)
        )
        bm = (np.asarray(bad_im, dtype=np.float32) / 255.0)[:, :, None]
        shifted = np.roll(arr, shift=56, axis=0)
        arr = arr * (1.0 - bm) + shifted * bm

    cleaned = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8), "RGB")
    cleaned = grade_noir_emerald(cleaned, black_lift=0.04, contrast=1.16, sat=1.12)
    cleaned = cleaned.filter(ImageFilter.UnsharpMask(radius=1.1, percent=115, threshold=2))
    fitted = cleaned.resize((420, 260), Image.Resampling.LANCZOS)

    mask = Image.new("L", (420, 260), 0)
    mdraw = ImageDraw.Draw(mask)
    mdraw.rounded_rectangle([0, 0, 419, 259], radius=24, fill=255)
    fitted_rgba = fitted.convert("RGBA")
    fitted_rgba.putalpha(mask)

    out = Image.new("RGBA", (468, 308), (0, 0, 0, 0))
    frame = Image.new("RGBA", (468, 308), (0, 0, 0, 0))
    fdraw = ImageDraw.Draw(frame)
    fdraw.rounded_rectangle([18, 18, 450, 290], radius=28, fill=(8, 16, 10, 235), outline=(143, 227, 82, 165), width=3)
    glow = frame.filter(ImageFilter.GaussianBlur(radius=9))
    out = Image.alpha_composite(out, glow)
    out = Image.alpha_composite(out, frame)
    out.alpha_composite(fitted_rgba, (24, 24))
    return out


def build_registration_case_seal(q_mask, size=360):
    canvas = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    cx = cy = size // 2

    glow = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    gdraw = ImageDraw.Draw(glow)
    gdraw.ellipse([cx - 148, cy - 148, cx + 148, cy + 148], fill=(200, 30, 36, 65))
    glow = glow.filter(ImageFilter.GaussianBlur(radius=22))
    canvas = Image.alpha_composite(canvas, glow)

    disc = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    ddraw = ImageDraw.Draw(disc)
    ddraw.ellipse([cx - 146, cy - 146, cx + 146, cy + 146], fill=(9, 18, 12, 238), outline=(143, 227, 82, 195), width=4)
    ddraw.ellipse([cx - 130, cy - 130, cx + 130, cy + 130], outline=(200, 30, 36, 180), width=3)
    ddraw.ellipse([cx - 102, cy - 102, cx + 102, cy + 102], outline=(143, 227, 82, 115), width=2)

    for i in range(36):
        deg = i * 10
        rad = math.radians(deg)
        r0 = 132 if i % 3 == 0 else 136
        r1 = 144
        ddraw.line(
            [
                (cx + math.cos(rad) * r0, cy + math.sin(rad) * r0),
                (cx + math.cos(rad) * r1, cy + math.sin(rad) * r1),
            ],
            fill=(143, 227, 82, 185 if i % 3 == 0 else 110),
            width=3 if i % 3 == 0 else 2,
        )

    for deg in [0, 90, 180, 270]:
        rad = math.radians(deg)
        px = cx + math.cos(rad) * 116
        py = cy + math.sin(rad) * 116
        ddraw.polygon(
            [(px, py - 7), (px + 7, py), (px, py + 7), (px - 7, py)],
            fill=(200, 30, 36, 225),
        )

    canvas = Image.alpha_composite(canvas, disc)

    q_scaled = q_mask.copy()
    q_scaled.thumbnail((148, 168), Image.Resampling.LANCZOS)
    qw, qh = q_scaled.size
    qa = np.asarray(q_scaled, dtype=np.float32) / 255.0
    grad = np.zeros((qh, qw, 4), dtype=np.uint8)
    yy = np.linspace(0.0, 1.0, qh, dtype=np.float32)[:, None]
    grad[:, :, 0] = np.clip(226 * (1.0 - yy) + 175 * yy, 0, 255).astype(np.uint8)
    grad[:, :, 1] = np.clip(48 * (1.0 - yy) + 22 * yy, 0, 255).astype(np.uint8)
    grad[:, :, 2] = np.clip(52 * (1.0 - yy) + 28 * yy, 0, 255).astype(np.uint8)
    grad[:, :, 3] = np.clip(qa * 245.0, 0, 255).astype(np.uint8)
    q_im = Image.fromarray(grad, "RGBA")
    q_glow = q_im.filter(ImageFilter.GaussianBlur(radius=6))
    ox = cx - qw // 2
    oy = cy - qh // 2 + 2
    canvas.alpha_composite(q_glow, (ox, oy))
    canvas.alpha_composite(q_im, (ox, oy))
    return canvas


def grade_oc_comic_card(im, brightness=0.62, contrast=1.14, sat=0.96, emerald_tint=0.45):
    fitted = fit_cover(im, 640, 960, anchor_x=0.5, anchor_y=0.45)
    arr = np.asarray(fitted, dtype=np.float32) / 255.0
    arr = np.clip((arr - 0.5) * contrast + 0.5, 0.0, 1.0)
    luma = arr[:, :, 0] * 0.299 + arr[:, :, 1] * 0.587 + arr[:, :, 2] * 0.114
    arr = np.clip(luma[:, :, None] + (arr - luma[:, :, None]) * sat, 0.0, 1.0)

    em = np.stack(
        [
            np.clip(luma * 0.26, 0.0, 1.0),
            np.clip(np.power(luma, 0.88) * 0.86, 0.0, 1.0),
            np.clip(luma * 0.34, 0.0, 1.0),
        ],
        axis=2,
    )
    arr = arr * (1.0 - emerald_tint) + em * emerald_tint
    arr = arr * brightness

    h, w, _ = arr.shape
    yy = np.linspace(0.0, 1.0, h, dtype=np.float32)[:, None]
    xx = np.linspace(-1.0, 1.0, w, dtype=np.float32)[None, :]

    halo = np.exp(-((xx / 0.68) ** 2 + ((yy - 0.32) / 0.38) ** 2))
    vignette = np.clip(
        1.0
        - 0.48
        * np.maximum(
            0.0, np.sqrt((xx / 1.02) ** 2 + ((yy - 0.36) / 0.80) ** 2) - 0.32
        ),
        0.34,
        1.0,
    )
    bottom_darken = np.clip((1.0 - yy) / 0.45, 0.14, 1.0)
    top_darken = np.clip(yy / 0.10, 0.68, 1.0)

    arr = arr * (vignette * bottom_darken * top_darken)[:, :, None]
    rim_rgb = np.array([34 / 255.0, 140 / 255.0, 72 / 255.0], dtype=np.float32)
    arr = np.clip(arr + halo[:, :, None] * rim_rgb * 0.22, 0.0, 1.0)

    floor = np.array([6 / 255.0, 10 / 255.0, 7 / 255.0], dtype=np.float32)
    arr = np.maximum(arr, floor)
    out = Image.fromarray((np.clip(arr, 0.0, 1.0) * 255).astype(np.uint8), "RGB")
    return out.filter(ImageFilter.UnsharpMask(radius=1.0, percent=85, threshold=3))


def build_oc_bg(p051):
    panel = p051.crop((2010, 40, 3940, 990))
    fitted = fit_cover(panel, 1920, 960, anchor_x=0.5, anchor_y=0.5)
    arr = np.asarray(fitted, dtype=np.float32) / 255.0
    luma = arr[:, :, 0] * 0.299 + arr[:, :, 1] * 0.587 + arr[:, :, 2] * 0.114
    em = np.stack([luma * 0.24, np.power(luma, 0.9) * 0.80, luma * 0.32], axis=2)
    arr = (arr * 0.45 + em * 0.55) * 0.52

    yy = np.linspace(0.0, 1.0, 960, dtype=np.float32)[:, None, None]
    xx = np.linspace(-1.0, 1.0, 1920, dtype=np.float32)[None, :, None]
    v_fade = np.clip(yy / 0.30, 0.0, 1.0) * np.clip((1.0 - yy) / 0.30, 0.0, 1.0)
    h_fade = np.clip((1.0 - np.abs(xx)) / 0.20, 0.0, 1.0)
    keep = (v_fade * v_fade * (3.0 - 2.0 * v_fade)) * (h_fade * h_fade * (3.0 - 2.0 * h_fade))
    bg = np.array([6 / 255.0, 10 / 255.0, 7 / 255.0], dtype=np.float32)
    arr = bg * (1.0 - keep) + arr * keep
    return Image.fromarray((np.clip(arr, 0.0, 1.0) * 255).astype(np.uint8), "RGB")


def build_oc_cards(pages):
    specs = [
        ("oc.card1", pages[43].crop((820, 88, 1435, 755)), 0.72),
        ("oc.card2", pages[51].crop((2080, 60, 3120, 1480)), 0.64),
        ("oc.card3", pages[25].crop((735, 1048, 1445, 1488)), 0.56),
        ("oc.card4", pages[14].crop((80, 85, 720, 615)), 0.62),
        ("oc.card5", pages[21].crop((840, 100, 1890, 1340)), 0.72),
        ("oc.card6", pages[25].crop((910, 565, 1525, 1005)), 0.54),
        ("oc.card7", pages[62].crop((1020, 1152, 1545, 1715)), 0.62),
        ("oc.card8", pages[25].crop((1045, 2028, 1690, 2465)), 0.60),
        ("oc.card9", pages[44].crop((680, 2265, 1455, 2740)), 0.56),
    ]
    return {
        key: grade_oc_comic_card(crop_im, brightness=brightness)
        for key, crop_im, brightness in specs
    }


def make_contact_sheet(assets, sheet_path):
    keys = list(assets.keys())
    cols = 5
    rows = math.ceil(len(keys) / cols)
    cw, ch = 340, 300
    board = Image.new("RGB", (cols * cw, rows * ch), (6, 10, 7))
    draw = ImageDraw.Draw(board)

    checker = Image.new("RGB", (cw - 24, ch - 46), (12, 18, 14))
    cdraw = ImageDraw.Draw(checker)
    tile = 16
    for y in range(0, checker.height, tile):
        for x in range(0, checker.width, tile):
            if ((x // tile) + (y // tile)) % 2 == 0:
                cdraw.rectangle([x, y, x + tile - 1, y + tile - 1], fill=(18, 28, 20))

    for idx, key in enumerate(keys):
        r, c = divmod(idx, cols)
        x0, y0 = c * cw, r * ch
        draw.rectangle([x0 + 6, y0 + 6, x0 + cw - 6, y0 + ch - 6], outline=(34, 154, 72), width=1)
        board.paste(checker, (x0 + 12, y0 + 34))
        im = assets[key].copy()
        w0, h0 = im.size
        im.thumbnail((cw - 28, ch - 52), Image.Resampling.LANCZOS)
        ox = x0 + 12 + (cw - 24 - im.width) // 2
        oy = y0 + 34 + (ch - 46 - im.height) // 2
        if im.mode == "RGBA":
            board.paste(im, (ox, oy), im)
        else:
            board.paste(im, (ox, oy))
        draw.rectangle([x0 + 10, y0 + 10, x0 + cw - 10, y0 + 30], fill=(6, 10, 7))
        draw.text((x0 + 14, y0 + 14), f"{key} ({w0}x{h0})", fill=(143, 227, 82))

    board.save(sheet_path, quality=90)


def main():
    out_dir = sys.argv[1]
    cbr_path = sys.argv[2] if len(sys.argv) > 2 else DEFAULT_CBR
    pages_dir = os.path.join(out_dir, "_pages")
    png_dir = os.path.join(out_dir, "png")
    os.makedirs(png_dir, exist_ok=True)

    ensure_pages(cbr_path, pages_dir)
    pages = {num: load_page(pages_dir, num) for num in REQUIRED_PAGES}
    q_mask = extract_crimson_question_mask(pages[0])

    assets = {
        "hero.bg": build_hero_bg(pages[42]),
        "hero.front": build_hero_front(pages[43]),
        "about.topLeft": build_about_hat(pages[63]),
        "about.topRight": build_about_phone(pages[63]),
        "about.bottomCenter": build_about_crt(pages[5]),
        "criteria.icon1": build_diamond_emblem(
            grade_noir_emerald(pages[57].crop((1330, 1085, 1898, 1780)), 0.02, 1.12, 1.08),
            "#8FE352",
            "#229A48",
        ),
        "criteria.icon2": build_diamond_emblem(
            pages[0].crop((500, 350, 1520, 1370)),
            "#C81E24",
            "#8FE352",
        ),
        "criteria.icon3": build_diamond_emblem(
            grade_noir_emerald(pages[2].crop((86, 118, 404, 490)), 0.02, 1.15, 1.1),
            "#8FE352",
            "#C81E24",
        ),
        "registration.bg": build_registration_bg(pages[58]),
        "registration.dossier": build_registration_dossier(pages[57]),
        "registration.accentTopRight": build_registration_drone_feed(pages[63]),
        "registration.accentBottomLeft": build_registration_case_seal(q_mask),
        "timeline.mountain": build_timeline_mountain(pages[23]),
        "timeline.ruinsMid": build_timeline_ruins_mid(pages[26]),
        "timeline.ruinsEnd": build_timeline_ruins_end(pages[10]),
        **build_timeline_bgs(pages),
        "rewards.gold": build_reward_crest(q_mask, "#D49B38", "#F2D078", "#5E4311"),
        "rewards.silver": build_reward_crest(q_mask, "#B8D8B0", "#EEF2E8", "#1A4D2B"),
        "rewards.bronze": build_reward_crest(q_mask, "#D97A54", "#F4B084", "#6B191C"),
        "oc.bg": build_oc_bg(pages[51]),
        **build_oc_cards(pages),
        "faq.character": build_faq_character(pages[0]),
        "footer.center": build_footer_center(pages[26]),
        "footer.pillar": build_footer_pillar(pages[15]),
        "footer.circle": build_footer_circle(q_mask),
    }

    for key, im in assets.items():
        safe_name = key.replace(".", "_") + ".png"
        im.save(os.path.join(png_dir, safe_name))

    sheet_path = os.path.join(out_dir, "contact_sheet.jpg")
    make_contact_sheet(assets, sheet_path)
    print(f"Extracted {len(assets)} comic assets to {png_dir}")
    print(f"Contact sheet: {sheet_path}")


if __name__ == "__main__":
    main()
