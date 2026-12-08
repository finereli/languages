// Renders public/favicon.svg (the azulejo) into the PWA icons with the
// preinstalled Playwright Chromium. Run: npm run icons
import { createRequire } from "node:module";
import fs from "node:fs";
const { chromium } = createRequire(import.meta.url)("playwright");
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const svg = fs.readFileSync(path.join(root, "public/favicon.svg"), "utf8")
  .replace(/ rx="1[12]"/g, ""); // square corners: the OS rounds icons itself
const browser = await chromium.launch();
const page = await browser.newPage();
for (const [name, size] of [["icon-192.png", 192], ["icon-512.png", 512], ["apple-touch-icon.png", 180]]) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(`<style>*{margin:0}svg{display:block;width:${size}px;height:${size}px}</style>${svg}`);
  await page.screenshot({ path: path.join(root, "public/icons", name) });
  console.log("wrote", name);
}
await browser.close();
