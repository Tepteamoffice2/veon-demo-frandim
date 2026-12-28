// One-off: turns the client's originals (../audit/client-media) into light masters in src/assets/img.
// Astro then builds AVIF/WebP with srcset from them. Run by hand: node scripts/prepare-images.mjs
import path from "node:path";
import sharp from "sharp";

const SRC = path.resolve("../audit/client-media");
const OUT = path.resolve("src/assets/img");
const files = {
  "scandinavia": "2026_10_suchasnyj-zhytlovyj-kompleks-na-zahodi-sonczya.png",
  "sota": "2026_11_1-scaled.png",
  "storozhnytsia": "2024_08_kap_c_01-2-scaled.jpg",
  "uzh-point": "2026_09_1-2.png",
  "avelon": "2026_09_pro_tru_view_03-scaled.jpg",
  "avelon-thumb": "2026_05_pro_tru_view_04-scaled-e1777886691721-1024x686.jpg",
  "aura": "2024_10_img_20240917_115619_144-2-scaled.jpg",
  "team": "2022_09_photo1662539547-1024x768.jpeg",
};
const save = (img, name) => img.jpeg({ quality: 92, chromaSubsampling: "4:4:4", mozjpeg: true }).toFile(path.join(OUT, `${name}.jpg`));

for (const [name, file] of Object.entries(files)) {
  await save(sharp(path.join(SRC, file)).rotate().flatten({ background: "white" }).resize({ width: 1920, withoutEnlargement: true }), name);
}

// The interior file is darkened by the client. Per channel: black point 0.2nd, white point 99.7th percentile, gamma 0.85 (design/concept.md).
const { data, info } = await sharp(path.join(SRC, "2022_08_remont-kvartyr-1.jpg")).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const n = info.width * info.height;
for (let c = 0; c < 3; c++) {
  const hist = new Uint32Array(256);
  for (let i = c; i < data.length; i += 3) hist[data[i]]++;
  const at = (q) => { let s = 0; for (let v = 0; v < 256; v++) { s += hist[v]; if (s >= q * n) return v; } return 255; };
  const lo = at(0.002), hi = at(0.997);
  const lut = Uint8Array.from({ length: 256 }, (_, v) => Math.round(255 * Math.min(1, Math.max(0, (v - lo) / (hi - lo))) ** 0.85));
  for (let i = c; i < data.length; i += 3) data[i] = lut[data[i]];
}
await save(sharp(data, { raw: { width: info.width, height: info.height, channels: 3 } }), "interior");
