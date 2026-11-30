// Build the static pictures of the home page (docs/superpowers/plans/2026-11-27-landing-page.md, Task 4)
// from ../content/artworks. Output is committed in public/landing/home/, so the home page needs no API.
//
//   <slug>-800.webp, <slug>-1600.webp   every collection artwork, by width
//   story-1..3.webp                      three crops of the hero artwork (Kisah section)
//   step-sketsa/blok/detail.webp         stand-in stages of the hero artwork (Cara kerja section),
//                                        until real screenshots of the practice room replace them
import { mkdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const CONTENT = path.join(ROOT, "..", "content", "artworks");
const OUT = path.join(ROOT, "public", "landing", "home");

// Same order as HOME_ARTWORKS in lib/home.ts.
export const SLUGS = [
  "mas-pirngadie-sawah-berundak",
  "raden-saleh-penangkapan-diponegoro",
  "raden-saleh-perburuan-singa",
  "lukisan-kain-bali-goteborg",
  "batik-sarung-buketan-cooper-hewitt",
];
const HERO = SLUGS[0];
// Crops of the hero for the story panels, as fractions of the picture: [left, top, width, height].
const STORY_CROPS = [
  [0.0, 0.0, 0.5, 0.6],
  [0.45, 0.3, 0.55, 0.7],
  [0.15, 0.45, 0.6, 0.55],
];

async function source(slug) {
  const meta = JSON.parse(await readFile(path.join(CONTENT, slug, "meta.json"), "utf8"));
  return path.join(CONTENT, slug, meta.image ?? "image.jpg");
}

const webp = (img, file, quality = 78) => img.webp({ quality, effort: 6 }).toFile(path.join(OUT, file));

await mkdir(OUT, { recursive: true });
const written = [];

for (const slug of SLUGS) {
  const src = await source(slug);
  for (const width of [800, 1600]) {
    const file = `${slug}-${width}.webp`;
    await webp(sharp(src).rotate().resize({ width, withoutEnlargement: true }), file, width > 800 ? 44 : 66);
    written.push(file);
  }
}

const heroSrc = await source(HERO);
const { width: W, height: H } = await sharp(heroSrc).rotate().metadata();

for (const [i, [l, t, w, h]] of STORY_CROPS.entries()) {
  const file = `story-${i + 1}.webp`;
  const region = { left: Math.round(l * W), top: Math.round(t * H), width: Math.round(w * W), height: Math.round(h * H) };
  await webp(sharp(heroSrc).rotate().extract(region).resize({ width: 720, withoutEnlargement: true }), file, 66);
  written.push(file);
}

const STEP_W = 1000;
const base = () => sharp(heroSrc).rotate().resize({ width: STEP_W });
// Sketch: Sobel edges of the blurred greyscale picture; the strongest 9% of pixels become dark
// lines on white paper.
const grey = await base().greyscale().blur(2).raw().toBuffer({ resolveWithObject: true });
const { width: gw, height: gh } = grey.info;
const mag = new Float32Array(gw * gh);
const px = (x, y) => grey.data[y * gw + x];
for (let y = 1; y < gh - 1; y++) {
  for (let x = 1; x < gw - 1; x++) {
    const gx = px(x + 1, y - 1) + 2 * px(x + 1, y) + px(x + 1, y + 1) - px(x - 1, y - 1) - 2 * px(x - 1, y) - px(x - 1, y + 1);
    const gy = px(x - 1, y + 1) + 2 * px(x, y + 1) + px(x + 1, y + 1) - px(x - 1, y - 1) - 2 * px(x, y - 1) - px(x + 1, y - 1);
    mag[y * gw + x] = Math.hypot(gx, gy);
  }
}
const cut = Float32Array.from(mag).sort()[Math.floor(mag.length * 0.91)];
const lines = Buffer.alloc(gw * gh);
for (let i = 0; i < mag.length; i++) lines[i] = mag[i] >= cut ? 40 : 255;
const sketch = sharp(lines, { raw: { width: gw, height: gh, channels: 1 } }).median(3);
// Blocks: a smoothed copy with every channel cut to a few levels, so it reads as flat areas of colour.
const LEVELS = 5;
const { data, info } = await base().median(9).blur(3).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const step = 255 / (LEVELS - 1);
for (let i = 0; i < data.length; i++) data[i] = Math.round(Math.round(data[i] / step) * step);
const blocks = sharp(data, { raw: { width: info.width, height: info.height, channels: info.channels } }).median(7);
await webp(sketch, "step-sketsa.webp");
await webp(blocks, "step-blok.webp", 70);
await webp(base(), "step-detail.webp", 64);
written.push("step-sketsa.webp", "step-blok.webp", "step-detail.webp");

// The logo at twice its 32px nav height (106x32 shown), so the bar does not load the 695px original.
await sharp(path.join(ROOT, "public", "brand", "rerupa-logo.png")).resize({ height: 64 }).webp({ quality: 86 }).toFile(path.join(OUT, "rerupa-logo-64.webp"));
written.push("rerupa-logo-64.webp");

let total = 0;
for (const file of written) total += (await stat(path.join(OUT, file))).size;
console.log(`${written.length} files in public/landing/home, ${(total / 1024).toFixed(0)} KB`);
