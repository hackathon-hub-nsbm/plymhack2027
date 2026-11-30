import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import sharp from "sharp";

const DEFAULT_CBR =
  "/home/irwtn/Downloads/Batman - One Bad Day - The Riddler 001 (2022) (Digital) (Zone-Empire).cbr";

const COMIC_ASSETS = [
  {
    key: "hero.bg",
    category: "hero",
    alt: "PlymHack hero background",
    quality: 88,
    alpha: false,
  },
  {
    key: "hero.front",
    category: "hero",
    alt: "PlymHack hero foreground",
    quality: 88,
    alpha: true,
  },
  {
    key: "about.topLeft",
    category: "about",
    alt: "Riddler bowler hat artifact",
    quality: 92,
    alpha: true,
  },
  {
    key: "about.topRight",
    category: "about",
    alt: "Riddler surveillance phone artifact",
    quality: 92,
    alpha: true,
  },
  {
    key: "about.bottomCenter",
    category: "about",
    alt: "Vintage surveillance CRT monitor",
    quality: 90,
    alpha: true,
  },
  {
    key: "criteria.icon1",
    category: "criteria",
    alt: "Form your team emblem",
    quality: 92,
    alpha: true,
  },
  {
    key: "criteria.icon2",
    category: "criteria",
    alt: "Crack the brief emblem",
    quality: 92,
    alpha: true,
  },
  {
    key: "criteria.icon3",
    category: "criteria",
    alt: "Zero entry fee emblem",
    quality: 92,
    alpha: true,
  },
  {
    key: "registration.bg",
    category: "registration",
    alt: "Registration emerald rain mesh backdrop",
    quality: 84,
    alpha: false,
  },
  {
    key: "registration.dossier",
    category: "registration",
    alt: "Riddler in emerald rain dossier portrait",
    quality: 90,
    alpha: false,
  },
  {
    key: "registration.accentTopRight",
    category: "registration",
    alt: "Live drone surveillance feed monitor",
    quality: 92,
    alpha: true,
  },
  {
    key: "registration.accentBottomLeft",
    category: "registration",
    alt: "Distressed crimson question mark case seal",
    quality: 92,
    alpha: true,
  },
  {
    key: "timeline.mountain",
    category: "timeline",
    alt: "Timeline emerald cliff valley",
    quality: 86,
    alpha: false,
  },
  {
    key: "timeline.ruinsMid",
    category: "timeline",
    alt: "Timeline mid-journey misty scenery",
    quality: 86,
    alpha: true,
  },
  {
    key: "timeline.ruinsEnd",
    category: "timeline",
    alt: "Timeline grand finale gothic hall",
    quality: 88,
    alpha: true,
  },
  {
    key: "timeline.bg1",
    category: "timeline",
    alt: "Registrations stage backdrop",
    quality: 80,
    alpha: false,
  },
  {
    key: "timeline.bg2",
    category: "timeline",
    alt: "Proposal and screening backdrop",
    quality: 80,
    alpha: false,
  },
  {
    key: "timeline.bg3",
    category: "timeline",
    alt: "Pre-hack workshops backdrop",
    quality: 80,
    alpha: false,
  },
  {
    key: "timeline.bg4",
    category: "timeline",
    alt: "Build sprint backdrop",
    quality: 80,
    alpha: false,
  },
  {
    key: "timeline.bg5",
    category: "timeline",
    alt: "Final showcase backdrop",
    quality: 80,
    alpha: false,
  },
  {
    key: "rewards.gold",
    category: "rewards",
    alt: "First place Riddler crest",
    quality: 92,
    alpha: true,
  },
  {
    key: "rewards.silver",
    category: "rewards",
    alt: "Second place Riddler crest",
    quality: 92,
    alpha: true,
  },
  {
    key: "rewards.bronze",
    category: "rewards",
    alt: "Third place Riddler crest",
    quality: 92,
    alpha: true,
  },
  {
    key: "oc.bg",
    category: "oc",
    alt: "Contact section emerald rain court backdrop",
    quality: 82,
    alpha: false,
  },
  {
    key: "oc.card1",
    category: "oc",
    alt: "Gotham emerald fire escapes comic panel",
    quality: 84,
    alpha: false,
  },
  {
    key: "oc.card2",
    category: "oc",
    alt: "Rain-soaked emerald court leaves comic panel",
    quality: 84,
    alpha: false,
  },
  {
    key: "oc.card3",
    category: "oc",
    alt: "Gotham night skyline comic panel",
    quality: 84,
    alpha: false,
  },
  {
    key: "oc.card4",
    category: "oc",
    alt: "Emerald storm trees comic panel",
    quality: 84,
    alpha: false,
  },
  {
    key: "oc.card5",
    category: "oc",
    alt: "Gotham storm crane silhouette comic panel",
    quality: 84,
    alpha: false,
  },
  {
    key: "oc.card6",
    category: "oc",
    alt: "Overhead emerald street grid comic panel",
    quality: 84,
    alpha: false,
  },
  {
    key: "oc.card7",
    category: "oc",
    alt: "Rain-streaked searchlight mist comic panel",
    quality: 84,
    alpha: false,
  },
  {
    key: "oc.card8",
    category: "oc",
    alt: "Rain-slicked Gotham highway exit comic panel",
    quality: 84,
    alpha: false,
  },
  {
    key: "oc.card9",
    category: "oc",
    alt: "Glowing emerald rain shafts comic panel",
    quality: 84,
    alpha: false,
  },
  {
    key: "faq.character",
    category: "faq",
    alt: "Riddler tipping crimson question mark bowler hat",
    quality: 92,
    alpha: true,
  },
  {
    key: "footer.center",
    category: "footer",
    alt: "Footer centerpiece silhouette",
    quality: 88,
    alpha: true,
  },
  {
    key: "footer.pillar",
    category: "footer",
    alt: "Footer gothic stone pillar",
    quality: 88,
    alpha: true,
  },
  {
    key: "footer.circle",
    category: "footer",
    alt: "Footer rotating cipher ring",
    quality: 90,
    alpha: true,
  },
];

function convexRun(fnName, argsObj, isProd) {
  const args = ["convex", "run"];
  if (isProd) {
    args.push("--prod");
  }
  args.push(fnName, JSON.stringify(argsObj));
  const output = execFileSync("bunx", args, {
    encoding: "utf8",
    maxBuffer: 10 * 1024 * 1024,
  }).trim();
  const jsonStart = output.search(/[{["\d-]/);
  return JSON.parse(jsonStart >= 0 ? output.slice(jsonStart) : output);
}

async function uploadBuffer(buffer, contentType, isProd) {
  const uploadUrl = convexRun("mediaAdmin:generateUploadUrl", {}, isProd);
  const res = await fetch(uploadUrl, {
    method: "POST",
    headers: { "Content-Type": contentType },
    body: buffer,
  });
  if (!res.ok) {
    throw new Error(`Upload failed (${res.status}): ${await res.text()}`);
  }
  const data = await res.json();
  return data.storageId;
}

function getFlagValue(flag, fallback) {
  const idx = process.argv.indexOf(flag);
  if (idx >= 0 && process.argv[idx + 1]) {
    return process.argv[idx + 1];
  }
  return fallback;
}

async function main() {
  const previewOnly = process.argv.includes("--preview-only");
  const isProd = process.argv.includes("--prod");
  const onlyCategory = getFlagValue("--only-category", null);
  const cbrPath = getFlagValue("--cbr", DEFAULT_CBR);
  const workDir = resolve(
    getFlagValue("--out-dir", join(tmpdir(), "plymhack-comic-assets")),
  );
  const pngDir = join(workDir, "png");
  const webpDir = join(workDir, "webp");

  mkdirSync(webpDir, { recursive: true });

  const extractorPath = resolve(import.meta.dirname, "extract-comic-assets.py");
  execFileSync("python3", [extractorPath, workDir, cbrPath], {
    stdio: "inherit",
  });

  const selectedAssets = onlyCategory
    ? COMIC_ASSETS.filter((item) => item.category === onlyCategory)
    : COMIC_ASSETS;

  const encoded = [];
  for (const item of selectedAssets) {
    const fileBase = item.key.replace(/\./g, "_");
    const pngBuffer = readFileSync(join(pngDir, `${fileBase}.png`));
    const webpBuffer = await sharp(pngBuffer)
      .webp({
        quality: item.quality,
        alphaQuality: item.alpha ? 100 : undefined,
      })
      .toBuffer();

    const outWebpPath = join(webpDir, `${fileBase}.webp`);
    writeFileSync(outWebpPath, webpBuffer);
    encoded.push({ item, webpBuffer });
    console.log(
      `Encoded ${item.key}: ${(webpBuffer.length / 1024).toFixed(1)} KB`,
    );
  }

  if (previewOnly) {
    console.log(`Preview complete. Files written to ${workDir}`);
    return;
  }

  const targetLabel = isProd ? "production" : "development";
  console.log(
    `Uploading ${encoded.length} comic assets to Convex (${targetLabel})...`,
  );

  for (const { item, webpBuffer } of encoded) {
    const storageId = await uploadBuffer(webpBuffer, "image/webp", isProd);
    convexRun(
      "mediaAdmin:upsertSiteAsset",
      {
        key: item.key,
        category: item.category,
        storageId,
        alt: item.alt,
        contentType: "image/webp",
      },
      isProd,
    );
    console.log(`Seeded ${targetLabel} asset: ${item.key}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
