// Downloads the original gunungparadis.com photography into .image-originals.
// Run `npm run images` afterwards to build the optimised set in src/assets/images.
import { mkdir, writeFile, access } from "node:fs/promises";
import path from "node:path";

const WP = "https://gunungparadis.com/wp-content/uploads";
const ES = "https://estage-test.b-cdn.net/public-media/user-1189/pages/project-54444";

const assets = {
  "logo.png": `${WP}/2023/04/cropped-logo-extra-white-under.png`,
  "mark-small.png": `${WP}/2018/03/small_logo-e1528540251367.png`,
  "mark.png": `${ES}/e5c06080c990b7176ad37da687336f17.png`,
  "hero.jpg": `${WP}/2023/05/IMG_2018-scaled.jpg`,
  "valley.jpg": `${WP}/2018/03/IMG_2049-e1683012514237.jpg`,
  "valley-2.jpg": `${WP}/2018/03/IMG_2049-2.jpg`,
  "valley-mayong.jpg": `${ES}/f1eaf3aae81d0ea3a992a491df9a9965.jpg`,
  "garden-view.jpg": `${WP}/2018/03/DSC03136-1.jpg`,
  "garden-suite.jpg": `${WP}/2026/01/GPR-GS-pergola-straight-view-3x2-lowpix.jpg`,
  "garden-suite-dinner.jpg": `${ES}/ebc7db98d662a7f326e2b99cf8b3a748.jpg`,
  "artist-studio.jpg": `${WP}/2023/01/AS-interior-2.jpg`,
  "artist-studio-bed.jpg": `${WP}/2020/02/P1050715-scaled.jpg`,
  "villa-jepun.jpg": `${WP}/2018/03/DSC03112.3.jpg`,
  "villa-jepun-front.jpg": `${ES}/09d0b90826041a8368439d7b133ecaa7.jpg`,
  "mountain-view.jpg": `${WP}/2018/03/DSC03143-1.jpg`,
  "mountain-view-terrace.jpg": `${WP}/2018/03/mv03outdoor_terras_57_2.jpg`,
  "villa-cempaka.jpg": `${WP}/2018/02/grote-GS-foto.jpg`,
  "villa-cempaka-garden.jpg": `${WP}/2018/02/P1030313__Copy.jpg`,
  "exclusive.jpg": `${WP}/2018/02/GPE4whole_property_DSC_0023.jpg`,
  "pool.jpg": `${WP}/2025/01/e544182d-3031-4a7d-9b91-91b17767f139.jpg`,
  "poolside.jpg": `${WP}/2018/03/DSC02922.4-1.jpg`,
  "poolside-2.jpg": `${WP}/2018/03/DSC02922.5.jpg`,
  "children-pool.jpg": `${WP}/2026/02/88.-children-pool-and-sun-terras-scaled.jpg`,
  "essence.jpg": `${WP}/2018/03/Our-Essence-IMG_0432.jpg`,
  "food.jpg": `${WP}/2018/03/1.jpg`,
  "rijsttafel.jpg": `${WP}/2018/03/rijsttafel-DSC02710.jpg`,
  "dinner-table.jpg": `${WP}/2018/02/GPE9dinner_table_57.jpg`,
  "hot-stone.jpg": `${WP}/2025/01/Hot-Stone-massage-3x2-1.jpg`,
  "meditation.jpg": `${WP}/2026/02/Sunrise-meditation-figure-16-9.jpg`,
  "dolphins.jpg": `${WP}/2018/03/P1040086.jpg`,
  "dolphins-dawn.jpg": `${ES}/0cfaf647b70532c38bdbc3c54470c39d.jpg`,
  "waterfall.jpg": `${ES}/a57853f39926e41458e76c8718494bd8.jpg`,
  "tamblingan.jpg": `${WP}/2026/02/Lake-Tamblingan-P1000718-scaled.jpg`,
  "hot-springs.jpg": `${WP}/2018/03/air_panas_2.jpg`,
  "ceremony.jpg": `${WP}/2018/03/cleaning_ceremonyJPG.jpg`,
  "blessing.jpg": `${ES}/6d154f080cf65819ad1ee2d2d52d4a7a.jpg`,
  "temple-waterfall.jpg": `${WP}/2018/03/pura-bij-waterval-e1520929127151.jpg`,
  "blue-lagoon.jpg": `${WP}/2018/03/blue-lagoon-16-9.jpg`,
  "temple-statue.jpg": `${WP}/2018/03/tyempelbeeld-P1030801-2.2.jpg`,
  "ricefields.jpg": `${WP}/2018/03/ricefields.jpg`,
  "entrance.jpg": `${WP}/2017/05/CM2the_entrance57_.jpg`,
  "estate.jpg": `${WP}/2018/02/DSC03065.jpg`,
  "estate-2.jpg": `${WP}/2017/05/CM8DSC02388.jpg`,
  "bath-relief.jpg": `${WP}/2017/05/CM10wandrelief_in_badkamer_.jpg`,
  "gallery-1.jpg": `${WP}/2018/02/IMG_7391-scaled.jpg`,
  "gallery-2.jpg": `${WP}/2018/02/IMG_7417-scaled.jpg`,
  "gallery-3.jpg": `${WP}/2018/02/IMG_7668-scaled.jpg`,
  "gallery-4.jpg": `${WP}/2018/02/GPE1.jpg`,
  "gallery-5.jpg": `${WP}/2018/03/stretched_garden.jpg`,
  "gallery-6.jpg": `${WP}/2018/03/DSC00962.jpg`,
  "gallery-7.jpg": `${WP}/2018/03/IMG_2460.jpg`,
};

const outDir = path.resolve(".image-originals");
await mkdir(outDir, { recursive: true });

for (const [name, url] of Object.entries(assets)) {
  const file = path.join(outDir, name);
  try {
    await access(file);
    continue;
  } catch {}
  const res = await fetch(url);
  if (!res.ok) {
    console.warn(`skip ${name}: ${res.status}`);
    continue;
  }
  await writeFile(file, Buffer.from(await res.arrayBuffer()));
  console.log(`saved ${name}`);
}
