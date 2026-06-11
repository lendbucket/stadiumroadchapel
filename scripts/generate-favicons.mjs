/**
 * Generate favicon set from the chapel logo mark.
 *
 * Uses logo-dark.png (black mark on transparent) because dark marks
 * stay legible at 16px on light browser tab bars.
 *
 * Outputs:
 *   src/app/favicon.ico   - 16x16, 32x32, 48x48
 *   src/app/icon.png      - 512x512 (transparent)
 *   src/app/apple-icon.png - 180x180 (limestone background, iOS needs solid bg)
 *
 * Run: node scripts/generate-favicons.mjs
 */

import sharp from "sharp";
import pngToIco from "png-to-ico";
import { writeFileSync, mkdirSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
const SOURCE = resolve(ROOT, "public/images/logo-dark.png");
const OUT_DIR = resolve(ROOT, "src/app");

// Brand color: limestone-50 (#FAF8F5)
const LIMESTONE_BG = { r: 250, g: 248, b: 245, alpha: 1 };

// 8% margin on each side means the mark fills 84% of the canvas
const MARGIN_PERCENT = 0.08;

async function extractMark() {
  // First get actual dimensions
  const meta = await sharp(SOURCE).metadata();
  console.log(`  Source: ${meta.width}x${meta.height}`);

  // Crop the left portion of the logo (mark lives in x=0..340)
  const cropWidth = Math.min(340, meta.width);
  const cropped = await sharp(SOURCE)
    .extract({ left: 0, top: 0, width: cropWidth, height: meta.height })
    .toBuffer();

  // Then trim transparent edges to isolate the chapel icon
  const trimmed = await sharp(cropped).trim().toBuffer();

  return trimmed;
}

async function padToSquare(markBuffer, size) {
  const meta = await sharp(markBuffer).metadata();
  const markW = meta.width;
  const markH = meta.height;

  // The mark area (after margin) is 84% of the target size
  const innerSize = Math.round(size * (1 - 2 * MARGIN_PERCENT));

  // Scale the mark to fit inside innerSize, preserving aspect ratio
  const scale = Math.min(innerSize / markW, innerSize / markH);
  const scaledW = Math.round(markW * scale);
  const scaledH = Math.round(markH * scale);

  const resized = await sharp(markBuffer)
    .resize(scaledW, scaledH, { fit: "inside" })
    .toBuffer();

  // Center on a transparent square canvas
  const padLeft = Math.round((size - scaledW) / 2);
  const padTop = Math.round((size - scaledH) / 2);

  return sharp({
    create: {
      width: size,
      height: size,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite([{ input: resized, left: padLeft, top: padTop }])
    .png()
    .toBuffer();
}

async function padToSquareWithBg(markBuffer, size, bg) {
  const meta = await sharp(markBuffer).metadata();
  const markW = meta.width;
  const markH = meta.height;

  const innerSize = Math.round(size * (1 - 2 * MARGIN_PERCENT));
  const scale = Math.min(innerSize / markW, innerSize / markH);
  const scaledW = Math.round(markW * scale);
  const scaledH = Math.round(markH * scale);

  const resized = await sharp(markBuffer)
    .resize(scaledW, scaledH, { fit: "inside" })
    .toBuffer();

  const padLeft = Math.round((size - scaledW) / 2);
  const padTop = Math.round((size - scaledH) / 2);

  return sharp({
    create: {
      width: size,
      height: size,
      channels: 4,
      background: bg,
    },
  })
    .composite([{ input: resized, left: padLeft, top: padTop }])
    .png()
    .toBuffer();
}

async function main() {
  console.log("Extracting chapel mark from logo-dark.png...");
  const mark = await extractMark();
  const markMeta = await sharp(mark).metadata();
  console.log(`  Mark extracted: ${markMeta.width}x${markMeta.height}`);

  // Generate icon.png (512x512, transparent)
  console.log("Generating icon.png (512x512)...");
  const icon512 = await padToSquare(mark, 512);
  writeFileSync(resolve(OUT_DIR, "icon.png"), icon512);

  // Generate apple-icon.png (180x180, limestone background)
  console.log("Generating apple-icon.png (180x180 with limestone bg)...");
  const apple180 = await padToSquareWithBg(mark, 180, LIMESTONE_BG);
  writeFileSync(resolve(OUT_DIR, "apple-icon.png"), apple180);

  // Generate ICO sizes on transparent background
  console.log("Generating favicon.ico (16, 32, 48)...");
  const ico16 = await padToSquare(mark, 16);
  const ico32 = await padToSquare(mark, 32);
  const ico48 = await padToSquare(mark, 48);

  const icoBuffer = await pngToIco([ico16, ico32, ico48]);
  writeFileSync(resolve(OUT_DIR, "favicon.ico"), icoBuffer);

  // Verify outputs and report sizes
  console.log("\nGenerated files:");
  for (const name of ["favicon.ico", "icon.png", "apple-icon.png"]) {
    const path = resolve(OUT_DIR, name);
    const meta = name.endsWith(".ico")
      ? { note: "ICO with 16/32/48" }
      : await sharp(path).metadata();
    const size = name.endsWith(".ico")
      ? `${icoBuffer.length} bytes`
      : `${meta.width}x${meta.height}`;
    console.log(`  ${name}: ${size}`);
  }

  // Render the 16px and 32px at actual size to verify legibility
  console.log("\nLegibility check (pixel dimensions of ICO layers):");
  const check16 = await sharp(ico16).metadata();
  const check32 = await sharp(ico32).metadata();
  console.log(`  16px layer: ${check16.width}x${check16.height}`);
  console.log(`  32px layer: ${check32.width}x${check32.height}`);
  console.log("\nDone. Visually verify the outputs in src/app/.");
}

main().catch((err) => {
  console.error("Failed:", err);
  process.exit(1);
});
