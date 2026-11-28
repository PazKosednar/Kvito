// Builds the website's PNG images from the CGP assets in public/img (run from the repo root: node web/scripts/make-images.mjs).
//   og-image.png          1200×630 link preview (dark theme: logo, headline, the town)
//   apple-touch-icon.png  180×180 from kvito-app-icon.svg (opaque, square: iOS rounds the corners itself)
// Uses sharp from the repo's node_modules (dev only; the website server itself has no dependencies).
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const img = (name) => fileURLToPath(new URL(`../public/img/${name}`, import.meta.url));

// Apple touch icon: the app icon is already full-bleed on stone (#EEECE7).
await sharp(await readFile(img("kvito-app-icon.svg")), { density: 300 })
  .resize(180, 180)
  .flatten({ background: "#eeece7" })
  .png()
  .toFile(img("apple-touch-icon.png"));

// Link preview, Grafit theme (tokens: surface #0c0c0d, ink #f2f1ec, ink-muted, line).
const W = 1200;
const H = 630;
const grid = Array.from({ length: Math.ceil(W / 40) }, (_, i) => `<path d="M${i * 40} 0V${H}" />`).join("") +
  Array.from({ length: Math.ceil(H / 40) }, (_, i) => `<path d="M0 ${i * 40}H${W}" />`).join("");
const text = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <rect width="${W}" height="${H}" fill="#0c0c0d"/>
  <g stroke="#ffffff" stroke-opacity="0.035" stroke-width="1">${grid}</g>
  <text font-family="Geist, Inter, Segoe UI, Helvetica, Arial, sans-serif" font-size="54" font-weight="600" fill="#f2f1ec" letter-spacing="-1">
    <tspan x="72" y="250">Nepremičnine</tspan><tspan x="72" y="314">in najemi.</tspan><tspan x="72" y="378">Na enem mestu.</tspan>
  </text>
  <text x="72" y="440" font-family="Geist Mono, Consolas, Menlo, monospace" font-size="18" fill="#a8a69f" letter-spacing="1">NAJEMNINE · STROŠKI · DAVKI</text>
</svg>`;

const logo = await sharp(await readFile(img("kvito-lockup-dark.svg")), { density: 300 }).resize({ height: 44 }).png().toBuffer();
const townWidth = 640;
const town = await sharp(img("town-dark.webp")).resize({ width: townWidth }).png().toBuffer();
const townMeta = await sharp(town).metadata();

await sharp(Buffer.from(text))
  .composite([
    { input: logo, left: 72, top: 64 },
    { input: town, left: W - townWidth - 48, top: Math.round((H - (townMeta.height ?? 0)) / 2) + 20 },
  ])
  .png({ compressionLevel: 9 })
  .toFile(img("og-image.png"));

console.log("og-image.png and apple-touch-icon.png written to web/public/img");
