// Builds the deployable image set from the full-size originals in .image-originals.
// Only files imported as `@img/<name>` in src are written, so unused photos never ship.
import { copyFile, mkdir, readdir, readFile, rm, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SRC = path.resolve(".image-originals");
const OUT = path.resolve("src/assets/images");
const APP = path.resolve("src/app");

// Longest edge for photos. Sources are ~1600 px, so this only caps future larger downloads.
const MAX_PHOTO = 2000;
// Logos render at most ~200 px wide, the mark at most 96 px: keep 3x for retina.
const MAX_LOGO = 600;
const MAX_MARK = 288;

async function usedImages() {
  const names = new Set();
  const walk = async (dir) => {
    for (const entry of await readdir(dir, { withFileTypes: true })) {
      const p = path.join(dir, entry.name);
      if (entry.isDirectory()) await walk(p);
      else if (/\.(tsx?|css)$/.test(entry.name)) {
        for (const m of (await readFile(p, "utf8")).matchAll(/@img\/([\w.-]+)/g)) names.add(m[1]);
      }
    }
  };
  await walk(path.resolve("src"));
  return [...names].sort();
}

const kb = (n) => `${Math.round(n / 1024)} KB`;

await rm(OUT, { recursive: true, force: true });
await mkdir(OUT, { recursive: true });

let before = 0;
let after = 0;
for (const name of await usedImages()) {
  const input = path.join(SRC, name);
  const out = path.join(OUT, name);
  const { size } = await stat(input);
  let info;
  if (name.endsWith(".png")) {
    const max = name.startsWith("mark") ? MAX_MARK : MAX_LOGO;
    info = await sharp(input)
      .resize({ width: max, height: max, fit: "inside", withoutEnlargement: true })
      .png({ compressionLevel: 9, palette: true, quality: 95, effort: 10 })
      .toFile(out);
  } else {
    info = await sharp(input)
      .rotate()
      .resize({ width: MAX_PHOTO, height: MAX_PHOTO, fit: "inside", withoutEnlargement: true })
      .jpeg({ quality: 78, mozjpeg: true, progressive: true })
      .toFile(out);
    // Some sources are already well compressed; re-encoding those only adds bytes.
    const original = await sharp(input).metadata();
    if (info.size >= size && original.width === info.width && !original.orientation) {
      await copyFile(input, out);
      info = { ...info, size };
    }
  }
  before += size;
  after += info.size;
  console.log(`${name.padEnd(28)} ${kb(size).padStart(7)} -> ${kb(info.size).padStart(7)}  ${info.width}x${info.height}`);
}

// Metadata file conventions: favicon and the social share card.
const mark = path.join(SRC, "mark.png");
await sharp(mark)
  .resize(192, 192, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png({ compressionLevel: 9, palette: true })
  .toFile(path.join(APP, "icon.png"));
await sharp(path.join(SRC, "hero.jpg"))
  .resize(1200, 630, { fit: "cover", position: "attention" })
  .jpeg({ quality: 80, mozjpeg: true, progressive: true })
  .toFile(path.join(APP, "opengraph-image.jpg"));

console.log(`\nTotal ${kb(before)} -> ${kb(after)} (${Math.round((1 - after / before) * 100)}% smaller)`);
