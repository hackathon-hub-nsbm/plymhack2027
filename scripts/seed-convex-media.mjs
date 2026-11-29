import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

const UPLOADED_DIR =
  "/home/irwtn/.gemini/antigravity/brain/3c09f6ac-3d90-4b88-ae87-195f0d8d18fb/.user_uploaded";
const PREVIEW_DIR =
  "/home/irwtn/.gemini/antigravity/brain/3c09f6ac-3d90-4b88-ae87-195f0d8d18fb/scratch/seed-previews";

const EVENT_LOGO_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 110" fill="none">
  <g stroke-width="2.4" stroke-linejoin="round" transform="translate(8, 4) scale(0.86)">
    <polygon points="56,4 74,34 56,64 38,34" stroke="#EEF2E8" />
    <polygon points="38,16 56,46 38,76 20,46" stroke="#EEF2E8" />
    <polygon points="74,16 92,46 74,76 56,46" stroke="#EEF2E8" />
    <polygon points="22,32 40,62 22,92 4,62" stroke="#EEF2E8" />
    <polygon points="90,32 108,62 90,92 72,62" stroke="#EEF2E8" />
    <polygon points="56,22 72,49 56,76 40,49" stroke="#229A48" />
    <polygon points="40,34 56,61 40,88 24,61" stroke="#8FE352" />
    <polygon points="72,34 88,61 72,88 56,61" stroke="#8FE352" />
    <polygon points="56,46 74,76 56,106 38,76" stroke="#EEF2E8" />
  </g>
  <text x="116" y="56" font-family="system-ui, -apple-system, sans-serif" font-weight="900" font-size="33" letter-spacing="1.5" fill="#EEF2E8">PLYM<tspan fill="#8FE352">HACK</tspan></text>
  <rect x="116" y="66" width="54" height="3" fill="#C81E24" />
  <text x="178" y="79" font-family="monospace" font-weight="700" font-size="16" letter-spacing="4" fill="#EEF2E8" opacity="0.82">2027</text>
</svg>`;

const FAVICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
  <rect width="64" height="64" rx="14" fill="#060A07" />
  <polygon points="32,6 48,32 32,58 16,32" stroke="#EEF2E8" stroke-width="2.5" />
  <polygon points="32,14 43,32 32,50 21,32" stroke="#8FE352" stroke-width="2.5" />
  <circle cx="32" cy="32" r="4.5" fill="#C81E24" />
</svg>`;

const MEMORIES = [
  {
    slug: "plymhack-entrance",
    order: 1,
    title: "PlymHack Entrance",
    caption: "Stepping into the PlymHack arena",
    featuredDesktop: false,
    file: join(UPLOADED_DIR, "media_1795862039331_2ece3464.png"),
  },
  {
    slug: "deepbuild-collaboration",
    order: 2,
    title: "DeepBuild Collaboration",
    caption: "Teams brainstorming and shipping solutions around the clock",
    featuredDesktop: false,
    file: join(UPLOADED_DIR, "media_1795862039359_1506efaf.jpg"),
  },
  {
    slug: "plymhack-2026-champions",
    order: 3,
    title: "PlymHack 2026 Champions",
    caption: "Local and international first-place winners of PlymHack 2026",
    featuredDesktop: true,
    file: "/home/irwtn/.gemini/antigravity/brain/cb890601-ce0a-4898-9bed-4ce342b74642/scratch/ig-slide-1.jpg",
  },
  {
    slug: "peninsula-college-sprint",
    order: 4,
    title: "Peninsula College Sprint",
    caption:
      "Peninsula College Georgetown students building during the 24-hour sprint",
    featuredDesktop: false,
    file: "/home/irwtn/.gemini/antigravity/brain/cb890601-ce0a-4898-9bed-4ce342b74642/scratch/ig-pcg-slide-3.jpg",
  },
  {
    slug: "paper-plane-challenge",
    order: 5,
    title: "Paper Plane Challenge",
    caption: "Taking a breather from coding on the balcony",
    featuredDesktop: false,
    file: join(UPLOADED_DIR, "media_1795862039359_4cbda6fb.png"),
  },
  {
    slug: "plymhack-squad",
    order: 6,
    title: "PlymHack Squad",
    caption: "Competing team ready for the 24-hour PlymHack sprint",
    featuredDesktop: false,
    file: "/home/irwtn/.gemini/antigravity/brain/cb890601-ce0a-4898-9bed-4ce342b74642/.user_uploaded/media_1795961361834_9d38e65f.jpg",
  },
  {
    slug: "tokens-of-appreciation",
    order: 7,
    title: "Tokens of Appreciation",
    caption: "Keepsakes prepared for PlymHack contributors",
    featuredDesktop: false,
    file: join(UPLOADED_DIR, "media_1795862039472_f606fd07.png"),
  },
  {
    slug: "mentorship-code-review",
    order: 8,
    title: "Mentorship & Code Review",
    caption: "Organizers guiding teams through technical hurdles",
    featuredDesktop: false,
    file: join(UPLOADED_DIR, "media_1795862039478_66a03925.jpg"),
  },
];

const COORDINATORS = [
  {
    slug: "seniru-samaranayake",
    order: 1,
    name: "Seniru Samaranayake",
    role: "President",
    instagramUrl: "https://www.instagram.com/p/DV6McJuEl28/",
    imageUrl:
      "https://scontent-bom5-1.cdninstagram.com/v/t51.82787-15/651015324_17936461692190636_5655832977952115202_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=110&_nc_map=urlgen_bucketless&ig_cache_key=Mzg1MzQ0NzE0MjMwODk5NDQ5Mg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkZFRUQueHBpZHMuMTQ0MC5zZHIucmVndWxhcl9waG90by5DMyJ9&_nc_ohc=_RefQ5QAtBMQ7kNvwEfC8rr&_nc_oc=AdrhXlv_LN8PlTE55E-gT3Az-WpWoXwkdAKsyk6qGNzG4IfKHS4ue7IFv5Js2eCcfhKkYACB-ljuEsQn7Pnorbzm&_nc_zt=23&_nc_ht=scontent-bom5-1.cdninstagram.com&_nc_gid=xMu7wVbnJp9BghtXG9GV3Q&_nc_ss=78789&_nc_ct=RQosPBUIFQIlBAAAAA&oh=00_AQU8lYDQPLYFujsZAIkVTZIrzokHQuDXk_Bbq_v8E17CYQ&oe=6B10817D",
  },
  {
    slug: "akash-de-silva",
    order: 2,
    name: "Akash De Silva",
    role: "Vice President",
    instagramUrl: "https://www.instagram.com/p/DV6Mp1Lknkk/",
    imageUrl:
      "https://scontent-bom2-2.cdninstagram.com/v/t51.82787-15/651833468_17936461935190636_8238036353200204866_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=109&_nc_map=urlgen_bucketless&ig_cache_key=Mzg1MzQ0ODA4MjMyODAyNTM4MA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkZFRUQueHBpZHMuMTQ0MC5zZHIucmVndWxhcl9waG90by5DMyJ9&_nc_ohc=KUf0Zkk4U6cQ7kNvwH9gtkZ&_nc_oc=Adqj88lpi85ehpfRwWpMSQxvM6ZyL9DA6LS-QVjdoBrpPlS6z62cs8HVq29hmS6sB1mJ4Xv5TjIKjGalwUGnNpM8&_nc_zt=23&_nc_ht=scontent-bom2-2.cdninstagram.com&_nc_gid=mWcGB0S1WjZGiBrqOIhAxg&_nc_ss=78789&_nc_ct=RQosPBUIFQIlBAAAAA&oh=00_AQWcTbSdriwaFtaLYq3fo1pMXVu0ZPqPoWIvCPGD6uSQ3Q&oe=6B108E25",
  },
  {
    slug: "wasana-fernando",
    order: 3,
    name: "Wasana Fernando",
    role: "Secretary",
    instagramUrl: "https://www.instagram.com/p/DV6NI-9Et-5/",
    imageUrl:
      "https://scontent-bom5-1.cdninstagram.com/v/t51.82787-15/651786085_17936462277190636_2589871242632609284_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=103&_nc_map=urlgen_bucketless&ig_cache_key=Mzg1MzQ1MDIyMzEyNTk3OTA2NQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkZFRUQueHBpZHMuMTQ0MC5zZHIucmVndWxhcl9waG90by5DMyJ9&_nc_ohc=vC6ZpdGiNVEQ7kNvwHx16OO&_nc_oc=AdoTFEz3KhDqT9kHRdMSwu-95nMOC9cdzsAsf-epsblV0Bcd-y7ap1o7uIfArwgszW-xYAJF4xgjytLgHkrtgB6u&_nc_zt=23&_nc_ht=scontent-bom5-1.cdninstagram.com&_nc_gid=wdF2_yGn1fB300VR8dXfHA&_nc_ss=78789&_nc_ct=RQosPBUIFQIlBAAAAA&oh=00_AQXTigbamZAP6eLcUS12ib_fPNhw1oQGx6X6N5gDwH8luA&oe=6B107832",
  },
  {
    slug: "senali-jayasundara",
    order: 4,
    name: "Senali Jayasundara",
    role: "Vice Secretary",
    instagramUrl: "https://www.instagram.com/p/DV6NbAzEoCL/",
    imageUrl:
      "https://scontent-bom2-1.cdninstagram.com/v/t51.82787-15/652472098_17936462526190636_6336371968397279097_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=111&_nc_map=urlgen_bucketless&ig_cache_key=Mzg1MzQ1MTQ2MjA1NjI0NzQzNQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkZFRUQueHBpZHMuMTQ0MC5zZHIucmVndWxhcl9waG90by5DMyJ9&_nc_ohc=6uB7F-v_WMoQ7kNvwEORb__&_nc_oc=Adr0AA2cJxQcI4EoEecB6WrnZWMZJEm_kFwsAGpWV8Y0TT0AnEGYbYuxMMnjqVIyuzQFHunPxmy8UIILAV-_Xmga&_nc_zt=23&_nc_ht=scontent-bom2-1.cdninstagram.com&_nc_gid=TFlFRyTVe4nf6-zI7An2sA&_nc_ss=78789&_nc_ct=RQosPBUIFQIlBAAAAA&oh=00_AQW3um9bWTYVUOQrgqoHrLFugn8FKkX55PcyPP_YBQlIDw&oe=6B109436",
  },
  {
    slug: "sanidula-liyanage",
    order: 5,
    name: "Sanidula Liyanage",
    role: "Treasurer",
    instagramUrl: "https://www.instagram.com/p/DV6NzgQkvK7/",
    imageUrl:
      "https://scontent-bom5-2.cdninstagram.com/v/t51.82787-15/652576637_17936462889190636_1307352576376947716_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=110&_nc_map=urlgen_bucketless&ig_cache_key=Mzg1MzQ1MzE0NTEwNDY0Mjc0Nw%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkZFRUQueHBpZHMuMTQ0MC5zZHIucmVndWxhcl9waG90by5DMyJ9&_nc_ohc=ZqVIY18f_iQQ7kNvwHB3_U9&_nc_oc=AdqcOq794kCBbLlsZ0NX3sZE7CJPziIa7s2cypVqIhfL4IzcHp3uZJJmlZKrziGMA87BHJuEodGMmRyXFIGpayEt&_nc_zt=23&_nc_ht=scontent-bom5-2.cdninstagram.com&_nc_gid=-X6e4BwALl2z-U8F0ZO6jA&_nc_ss=78789&_nc_ct=RQosPBUIFQIlBAAAAA&oh=00_AQX55P8ViahkudJSAUCEIupr4tUDXpxh_EK0Z3bvbyO_-Q&oe=6B107808",
  },
  {
    slug: "achini-subasinghe",
    order: 6,
    name: "Achini Subasinghe",
    role: "Vice Treasurer",
    instagramUrl: "https://www.instagram.com/p/DV6OMmiEhzN/",
    imageUrl:
      "https://scontent-bom2-1.cdninstagram.com/v/t51.82787-15/651842597_17936463201190636_4786790761014744214_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=107&_nc_map=urlgen_bucketless&ig_cache_key=Mzg1MzQ1NDg2OTgyNzU1ODYwNQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkZFRUQueHBpZHMuMTQ0MC5zZHIucmVndWxhcl9waG90by5DMyJ9&_nc_ohc=Ss1rbgvhGRYQ7kNvwE72-dx&_nc_oc=AdrypLBpGjnb-nRvTqDUDiM1RCrvWmpyn0xYMpx2X4tdme3Aog1l3qAQvGSAhm9XOafOH8zA1ess8GhFGc0grdVf&_nc_zt=23&_nc_ht=scontent-bom2-1.cdninstagram.com&_nc_gid=SiLpFqYUQQPZOAtJBoZeLg&_nc_ss=78789&_nc_ct=RQosPBUIFQIlBAAAAA&oh=00_AQV5VmGrXuOBSalfDUMqUvd6YBWXbC1MOnBRonYAee1RCg&oe=6B106F13",
  },
  {
    slug: "selvam-prabath",
    order: 7,
    name: "Selvam Prabath",
    role: "Event Coordinator",
    instagramUrl: "https://www.instagram.com/p/DV6OhThkg8V/",
    imageUrl:
      "https://scontent-bom5-1.cdninstagram.com/v/t51.82787-15/652905112_17936463516190636_3152171980897309976_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=106&_nc_map=urlgen_bucketless&ig_cache_key=Mzg1MzQ1NjI5MjUyNzA4MzI4NQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkZFRUQueHBpZHMuMTQ0MC5zZHIucmVndWxhcl9waG90by5DMyJ9&_nc_ohc=QF7D57BIu2cQ7kNvwEPhBF1&_nc_oc=AdqxjhfVj7s88vMIbp2AnQ5NAJ17aOu0VrEB9s9ziNg1fzJT1sxxD8BMvcpxnS0y9AtyWlcBG-pYGTAFlje0mMUg&_nc_zt=23&_nc_ht=scontent-bom5-1.cdninstagram.com&_nc_gid=sUBUhl3hZC2mXX8GXIzUqA&_nc_ss=78789&_nc_ct=RQosPBUIFQIlBAAAAA&oh=00_AQW9rxdwkIysfc7q0TX6A-Ey1WrcB4iSjNVJXjwj_Cfa6Q&oe=6B106B48",
  },
  {
    slug: "saditha-fernando",
    order: 8,
    name: "Saditha Fernando",
    role: "Volunteer Lead",
    instagramUrl: "https://www.instagram.com/p/DV6O1SWEnfU/",
    imageUrl:
      "https://scontent-bom5-2.cdninstagram.com/v/t51.82787-15/650767266_17936464029190636_5628777067499876753_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=110&_nc_map=urlgen_bucketless&ig_cache_key=Mzg1MzQ1NzY2NTY0OTk2NTAxMg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkZFRUQueHBpZHMuMTQ0MC5zZHIucmVndWxhcl9waG90by5DMyJ9&_nc_ohc=TZOzvnwtGicQ7kNvwFqA2zc&_nc_oc=AdqK_ODNrjrTUV3i98zjSfBjK6anwMMHdJjvCUxThh8Hf10AqVg1t2ZllwZA3cgjLSryxmv24JNSXWBZRPKjsPH_&_nc_zt=23&_nc_ht=scontent-bom5-2.cdninstagram.com&_nc_gid=2mvhNbuJR87GZZmh9V41lQ&_nc_ss=78789&_nc_ct=RQosPBUIFQIlBAAAAA&oh=00_AQWO3Gt9ECr1ROIJoJ5m_mTogkrgI6K6zim7_lchpFmrEQ&oe=6B107B60",
  },
  {
    slug: "thidaya-athukorala",
    order: 9,
    name: "Thidaya Athukorala",
    role: "Social Media Lead",
    instagramUrl: "https://www.instagram.com/p/DV6Qhfwkjlc/",
    imageUrl:
      "https://scontent-bom2-3.cdninstagram.com/v/t51.82787-15/651905709_17936466513190636_8750454657125757497_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=103&_nc_map=urlgen_bucketless&ig_cache_key=Mzg1MzQ2NTEwMTc1NjY3NjQ0NA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkZFRUQueHBpZHMuMTQ0MC5zZHIucmVndWxhcl9waG90by5DMyJ9&_nc_ohc=664hiHZ_9BkQ7kNvwGcJItp&_nc_oc=AdqH_Ntbor8_YoNRDNQHWHecj2W1s-LE63pwsJFzdWyCLVHLVIGKhTZ073y7G0KATaUpTYBpirI9syQyNdwBg_f1&_nc_zt=23&_nc_ht=scontent-bom2-3.cdninstagram.com&_nc_gid=EstFAHhPgYLNTUo_WvUdfQ&_nc_ss=78789&_nc_ct=RQosPBUIFQIlBAAAAA&oh=00_AQWNauQ3Z-1SnYlfjE3dODNh3BPQQ6W3M1ITTmAbWK1-IQ&oe=6B10660F",
  },
];

const EMPTY_SITE_ASSETS = [
  { key: "hero.bg", category: "hero", alt: "PlymHack hero background" },
  { key: "hero.front", category: "hero", alt: "PlymHack hero foreground" },
  { key: "about.topLeft", category: "about", alt: "About artifact top left" },
  { key: "about.topRight", category: "about", alt: "About artifact top right" },
  {
    key: "about.bottomCenter",
    category: "about",
    alt: "About artifact bottom center",
  },
  { key: "criteria.icon1", category: "criteria", alt: "Eligibility icon 1" },
  { key: "criteria.icon2", category: "criteria", alt: "Eligibility icon 2" },
  { key: "criteria.icon3", category: "criteria", alt: "Eligibility icon 3" },
  {
    key: "timeline.mountain",
    category: "timeline",
    alt: "Timeline intro visual",
  },
  {
    key: "timeline.ruinsMid",
    category: "timeline",
    alt: "Timeline mid scenery",
  },
  {
    key: "timeline.ruinsEnd",
    category: "timeline",
    alt: "Timeline finals scenery",
  },
  {
    key: "timeline.bg1",
    category: "timeline",
    alt: "Timeline stage 1 backdrop",
  },
  {
    key: "timeline.bg2",
    category: "timeline",
    alt: "Timeline stage 2 backdrop",
  },
  {
    key: "timeline.bg3",
    category: "timeline",
    alt: "Timeline stage 3 backdrop",
  },
  {
    key: "timeline.bg4",
    category: "timeline",
    alt: "Timeline stage 4 backdrop",
  },
  {
    key: "timeline.bg5",
    category: "timeline",
    alt: "Timeline stage 5 backdrop",
  },
  { key: "rewards.gold", category: "rewards", alt: "First place emblem" },
  { key: "rewards.silver", category: "rewards", alt: "Second place emblem" },
  { key: "rewards.bronze", category: "rewards", alt: "Third place emblem" },
  { key: "partners.slot1", category: "partners", alt: "Partner logo slot 1" },
  { key: "partners.slot2", category: "partners", alt: "Partner logo slot 2" },
  { key: "partners.slot3", category: "partners", alt: "Partner logo slot 3" },
  { key: "partners.slot4", category: "partners", alt: "Partner logo slot 4" },
  { key: "partners.slot5", category: "partners", alt: "Partner logo slot 5" },
  { key: "partners.slot6", category: "partners", alt: "Partner logo slot 6" },
  { key: "faq.character", category: "faq", alt: "FAQ character artwork" },
  { key: "footer.circle", category: "footer", alt: "Footer rotating emblem" },
  { key: "footer.pillar", category: "footer", alt: "Footer side artwork" },
  {
    key: "footer.center",
    category: "footer",
    alt: "Footer centerpiece artwork",
  },
];

function convexRun(fnName, argsObj = {}, isProd = false) {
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

async function uploadBuffer(buffer, contentType, isProd = false) {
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

async function cropAndCleanPortrait(rawBuffer) {
  const meta = await sharp(rawBuffer).metadata();
  const width = meta.width ?? 1080;
  const height = meta.height ?? 1350;

  const cropLeft = Math.round(width * 0.16);
  const cropTop = Math.round(height * 0.235);
  const cropWidth = Math.round(width * 0.68);
  const cropHeight = Math.round(height * 0.445);

  const outW = 640;
  const outH = 860;
  const { data } = await sharp(rawBuffer)
    .extract({
      left: cropLeft,
      top: cropTop,
      width: cropWidth,
      height: cropHeight,
    })
    .resize({ width: outW, height: outH, fit: "cover", position: "top" })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const pixels = Uint8Array.from(data);
  const maxZoneY = 185;
  const mask = new Uint8Array(outW * maxZoneY);

  for (let y = 0; y < maxZoneY; y++) {
    for (let x = 0; x < outW; x++) {
      const idx = (y * outW + x) * 3;
      const r = pixels[idx];
      const g = pixels[idx + 1];
      const b = pixels[idx + 2];

      const inSideZone = (y < 185 && x < 150) || (y < 155 && x > 440);
      const inTopCenter = y < 105 && x >= 150 && x <= 440;

      if (inSideZone && g > 46 && b >= r - 18 && g >= r - 10) {
        mask[y * outW + x] = 1;
      } else if (
        inTopCenter &&
        r > 155 &&
        g > 160 &&
        b > 155 &&
        Math.abs(r - b) < 28
      ) {
        mask[y * outW + x] = 1;
      }
    }
  }

  const dilated = new Uint8Array(mask);
  const radius = 3;
  for (let y = 0; y < maxZoneY; y++) {
    for (let x = 0; x < outW; x++) {
      if (!mask[y * outW + x]) continue;
      for (let dy = -radius; dy <= radius; dy++) {
        const ny = y + dy;
        if (ny < 0 || ny >= maxZoneY) continue;
        for (let dx = -radius; dx <= radius; dx++) {
          const nx = x + dx;
          if (nx < 0 || nx >= outW) continue;
          dilated[ny * outW + nx] = 1;
        }
      }
    }
  }

  for (let y = 0; y < maxZoneY; y++) {
    let sumR = 0;
    let sumG = 0;
    let sumB = 0;
    let count = 0;
    for (let x = 0; x < outW; x++) {
      if (dilated[y * outW + x]) continue;
      if (x > 165 && x < 430) continue;
      const idx = (y * outW + x) * 3;
      const r = pixels[idx];
      const g = pixels[idx + 1];
      const b = pixels[idx + 2];
      if (r < 32 && g < 55 && b < 45) {
        sumR += r;
        sumG += g;
        sumB += b;
        count++;
      }
    }
    const bgR = count > 0 ? Math.round(sumR / count) : 6;
    const bgG = count > 0 ? Math.round(sumG / count) : 24;
    const bgB = count > 0 ? Math.round(sumB / count) : 17;

    for (let x = 0; x < outW; x++) {
      if (!dilated[y * outW + x]) continue;
      const idx = (y * outW + x) * 3;
      pixels[idx] = bgR;
      pixels[idx + 1] = bgG;
      pixels[idx + 2] = bgB;
    }
  }

  const buffer = await sharp(pixels, {
    raw: { width: outW, height: outH, channels: 3 },
  })
    .webp({ quality: 88 })
    .toBuffer();

  return { buffer, width, height };
}

async function main() {
  mkdirSync(PREVIEW_DIR, { recursive: true });
  const previewOnly = process.argv.includes("--preview-only");
  const onlyMemories = process.argv.includes("--only-memories");
  const pruneMemories = process.argv.includes("--prune");
  const isProd = process.argv.includes("--prod");
  const slugsIdx = process.argv.indexOf("--slugs");
  const slugFilter =
    slugsIdx >= 0 && process.argv[slugsIdx + 1]
      ? new Set(
          process.argv[slugsIdx + 1]
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean),
        )
      : null;

  if (onlyMemories) {
    const selected = slugFilter
      ? MEMORIES.filter((mem) => slugFilter.has(mem.slug))
      : MEMORIES;
    for (const mem of selected) {
      const webpBuffer = await sharp(readFileSync(mem.file))
        .rotate()
        .webp({ quality: 86 })
        .toBuffer();
      const storageId = await uploadBuffer(webpBuffer, "image/webp", isProd);
      convexRun(
        "mediaAdmin:upsertMemory",
        {
          slug: mem.slug,
          order: mem.order,
          title: mem.title,
          caption: mem.caption,
          featuredDesktop: mem.featuredDesktop,
          storageId,
        },
        isProd,
      );
      console.log(
        `Seeded memory ${mem.order}/${MEMORIES.length}: ${mem.title}`,
      );
    }
    if (pruneMemories) {
      const current = convexRun("media:getSiteMedia", {}, isProd);
      const keepAssetKeys = Object.keys(current.assets ?? {});
      const keepCoordinatorSlugs = (current.coordinators ?? []).map(
        (c) => c.slug,
      );
      if (keepAssetKeys.length === 0 || keepCoordinatorSlugs.length === 0) {
        throw new Error(
          "Refusing to prune memories because existing assets or coordinators came back empty.",
        );
      }
      const pruned = convexRun(
        "mediaAdmin:pruneRecords",
        {
          keepAssetKeys,
          keepMemorySlugs: MEMORIES.map((mem) => mem.slug),
          keepCoordinatorSlugs,
        },
        isProd,
      );
      console.log("Prune result:", JSON.stringify(pruned));
    }
    return;
  }

  if (previewOnly) {
    for (const coord of COORDINATORS) {
      const response = await fetch(coord.imageUrl, {
        headers: { "User-Agent": "Mozilla/5.0" },
      });
      if (!response.ok) {
        throw new Error(
          `Failed to fetch ${coord.name} (${response.status}) from ${coord.instagramUrl}`,
        );
      }
      const rawBuffer = Buffer.from(await response.arrayBuffer());
      const { buffer, width, height } = await cropAndCleanPortrait(rawBuffer);
      writeFileSync(join(PREVIEW_DIR, `${coord.slug}.webp`), buffer);
      console.log(
        `Previewed coordinator ${coord.order}/9: ${coord.name} (${width}x${height})`,
      );
    }
    return;
  }

  const uploadedBrandAssets = [
    {
      key: "brand.eventLogo",
      category: "brand",
      alt: "PlymHack 2027 Logo",
      buffer: Buffer.from(EVENT_LOGO_SVG, "utf8"),
      contentType: "image/svg+xml",
    },
    {
      key: "brand.favicon",
      category: "brand",
      alt: "PlymHack 2027 Icon",
      buffer: Buffer.from(FAVICON_SVG, "utf8"),
      contentType: "image/svg+xml",
    },
    {
      key: "brand.plymouthLogo",
      category: "brand",
      alt: "University of Plymouth Logo",
      buffer: await sharp(
        readFileSync(join(UPLOADED_DIR, "media_1795863726751_9b213ea1.png")),
      )
        .trim()
        .webp({ quality: 95, alphaQuality: 100 })
        .toBuffer(),
      contentType: "image/webp",
    },
    {
      key: "brand.nsbmLogo",
      category: "brand",
      alt: "NSBM Green University Town Logo",
      buffer: await sharp(
        readFileSync(join(UPLOADED_DIR, "media_1795863734328_daaa95fb.png")),
      )
        .trim()
        .webp({ quality: 95, alphaQuality: 100 })
        .toBuffer(),
      contentType: "image/webp",
    },
  ];

  const keepAssetKeys = [];
  for (const asset of uploadedBrandAssets) {
    const storageId = await uploadBuffer(asset.buffer, asset.contentType);
    convexRun("mediaAdmin:upsertSiteAsset", {
      key: asset.key,
      category: asset.category,
      storageId,
      alt: asset.alt,
      contentType: asset.contentType,
    });
    keepAssetKeys.push(asset.key);
    console.log(`Seeded brand asset: ${asset.key}`);
  }

  for (const slot of EMPTY_SITE_ASSETS) {
    convexRun("mediaAdmin:upsertSiteAsset", {
      key: slot.key,
      category: slot.category,
      storageId: null,
      alt: slot.alt,
      contentType: null,
    });
    keepAssetKeys.push(slot.key);
  }
  console.log(`Seeded ${EMPTY_SITE_ASSETS.length} empty site asset slots`);

  const keepMemorySlugs = [];
  for (const mem of MEMORIES) {
    const webpBuffer = await sharp(readFileSync(mem.file))
      .webp({ quality: 86 })
      .toBuffer();
    const storageId = await uploadBuffer(webpBuffer, "image/webp");
    convexRun("mediaAdmin:upsertMemory", {
      slug: mem.slug,
      order: mem.order,
      title: mem.title,
      caption: mem.caption,
      featuredDesktop: mem.featuredDesktop,
      storageId,
    });
    keepMemorySlugs.push(mem.slug);
    console.log(`Seeded memory ${mem.order}/8: ${mem.title}`);
  }

  const keepCoordinatorSlugs = [];
  for (const coord of COORDINATORS) {
    const response = await fetch(coord.imageUrl, {
      headers: { "User-Agent": "Mozilla/5.0" },
    });
    if (!response.ok) {
      throw new Error(
        `Failed to fetch ${coord.name} (${response.status}) from ${coord.instagramUrl}`,
      );
    }
    const rawBuffer = Buffer.from(await response.arrayBuffer());
    const {
      buffer: croppedWebp,
      width,
      height,
    } = await cropAndCleanPortrait(rawBuffer);

    writeFileSync(join(PREVIEW_DIR, `${coord.slug}.webp`), croppedWebp);

    const storageId = await uploadBuffer(croppedWebp, "image/webp");
    convexRun("mediaAdmin:upsertCoordinator", {
      slug: coord.slug,
      order: coord.order,
      name: coord.name,
      role: coord.role,
      email: null,
      phone: null,
      instagramUrl: coord.instagramUrl,
      storageId,
    });
    keepCoordinatorSlugs.push(coord.slug);
    console.log(
      `Seeded coordinator ${coord.order}/9: ${coord.name} (${width}x${height} -> cropped)`,
    );
  }

  const pruned = convexRun("mediaAdmin:pruneRecords", {
    keepAssetKeys,
    keepMemorySlugs,
    keepCoordinatorSlugs,
  });
  console.log("Prune result:", JSON.stringify(pruned));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
