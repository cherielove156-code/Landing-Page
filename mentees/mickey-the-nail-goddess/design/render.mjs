// Renders each design to PNG in ../exports. Usage: node render.mjs [scale]
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { fileURLToPath } from 'url';
import path from 'path';

const dir = path.dirname(fileURLToPath(import.meta.url));
const scale = Number(process.argv[2] || 2);
const pages = ['header-banner', 'welcome', 'policies', 'thank-you'];

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1600, height: 1200 }, deviceScaleFactor: scale });
for (const name of pages) {
  await page.goto('file://' + path.join(dir, name + '.html'), { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const el = await page.$('#graphic');
  const out = path.join(dir, '..', 'exports', `${name}.png`);
  await el.screenshot({ path: out });
  const box = await el.boundingBox();
  console.log(name, Math.round(box.width * scale) + 'x' + Math.round(box.height * scale), '->', out);
}
await browser.close();
