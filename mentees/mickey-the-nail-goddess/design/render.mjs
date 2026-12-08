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

// Combined single image for Acuity: welcome (no button) + policies + Book Below button at the end.
const shot = async (name, css, js) => {
  await page.goto('file://' + path.join(dir, name + '.html'), { waitUntil: 'networkidle' });
  if (css) await page.addStyleTag({ content: css });
  if (js) await page.evaluate(js);
  await page.evaluate(() => document.fonts.ready);
  return (await (await page.$('#graphic')).screenshot()).toString('base64');
};
const top = await shot('welcome', '.footer .book{display:none} .footer{margin-top:40px}');
const bottom = await shot('policies', '.agree{margin-top:44px}', () => {
  const b = document.createElement('div');
  b.style.cssText = 'text-align:center;margin-top:34px';
  b.innerHTML = '<div style="display:inline-block;background:#0B0B0B;color:#fff;font-family:Oswald,sans-serif;font-weight:600;font-size:36px;letter-spacing:8px;padding:16px 54px;text-transform:uppercase;border:4px double #C0C0C0">Book Below</div>';
  document.querySelector('.agree').appendChild(b);
});
const join = await browser.newPage({ deviceScaleFactor: 1, viewport: { width: 1080 * scale, height: 1000 } });
await join.setContent(`<body style="margin:0"><div id="g" style="width:${1080 * scale}px;line-height:0"><img style="display:block;width:100%" src="data:image/png;base64,${top}"><img style="display:block;width:100%" src="data:image/png;base64,${bottom}"></div></body>`, { waitUntil: 'load' });
const outAll = path.join(dir, '..', 'exports', 'acuity-full-page.png');
await (await join.$('#g')).screenshot({ path: outAll });
console.log('acuity-full-page ->', outAll);

await browser.close();
