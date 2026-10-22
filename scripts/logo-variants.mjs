// Builds trimmed logo variants from the original PNG: brand colours, and a light
// version where only the indigo wordmark turns white (mark + tagline untouched).
import sharp from "sharp";

const src = ".image-originals/logo.png";
const trimmed = await sharp(src).trim().png().toBuffer();
await sharp(trimmed).toFile(".image-originals/logo-color.png");

const { data, info } = await sharp(trimmed).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const markStart = Math.round(info.width * 0.395);
const markEnd = Math.round(info.width * 0.637);
const taglineTop = Math.round(info.height * 0.66);

for (let y = 0; y < taglineTop; y++) {
  for (let x = 0; x < info.width; x++) {
    if (x > markStart && x < markEnd) continue;
    const i = (y * info.width + x) * 4;
    data[i] = 255;
    data[i + 1] = 255;
    data[i + 2] = 255;
  }
}
await sharp(data, { raw: info }).png().toFile(".image-originals/logo-light.png");
console.log(info.width, info.height);

// Wordmark-only versions for the nav, where the tagline would render at ~11 px.
// 76% falls in the empty band between the bottom petal of the mark and the tagline.
const wordmarkBottom = Math.round(info.height * 0.76);
const wordmark = (input, out) =>
  sharp(input)
    .extract({ left: 0, top: 0, width: info.width, height: wordmarkBottom })
    .toBuffer()
    .then((buf) => sharp(buf).trim().png().toFile(out));
await wordmark(trimmed, ".image-originals/logo-color-wordmark.png");
await wordmark(await sharp(data, { raw: info }).png().toBuffer(), ".image-originals/logo-light-wordmark.png");
