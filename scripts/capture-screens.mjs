// Captures screenshots of the live demo sites into public/images/projects/.
// Usage: npm run screens   (uses your installed Chrome via playwright-core)
import { chromium } from 'playwright-core';
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const targets = [
  { id: 'nova-networks', url: 'https://projects-hhxf.vercel.app/landingpage1.html' },
  { id: 'evo-systems', url: 'https://projects-hhxf.vercel.app/landingpage2.html' },
  { id: 'pixelcraft-faq', url: 'https://generalfaq.vercel.app/generalfaq.html' },
];

const browser = await chromium.launch({ channel: 'chrome' });
const only = process.argv.slice(2);
for (const t of targets.filter((x) => !only.length || only.includes(x.id))) {
  // held: true sends captures to ../_held-assets/ (outside the project, never built or deployed).
  const dir = t.held ? `../_held-assets/${t.id}` : 'public/images/projects';
  mkdirSync(dir, { recursive: true });
  for (const vp of [
    { name: 'desktop', width: 1440, height: 900, out: 1600 },
    { name: 'mobile', width: 390, height: 844, out: 780 },
  ]) {
    const page = await browser.newPage({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: 2 });
    try {
      await page.goto(t.url, { waitUntil: 'networkidle', timeout: 45000 });
      await page.waitForTimeout(2500); // let entrance animations settle
      const buf = await page.screenshot({ type: 'png' });
      await sharp(buf).resize(vp.out).webp({ quality: 80 }).toFile(`${dir}/${t.id}-${vp.name}.webp`);
      // A second, scrolled-down frame for the desktop gallery.
      if (vp.name === 'desktop') {
        await page.evaluate(() => window.scrollTo(0, window.innerHeight * 1.1));
        await page.waitForTimeout(1500);
        const b2 = await page.screenshot({ type: 'png' });
        await sharp(b2).resize(vp.out).webp({ quality: 80 }).toFile(`${dir}/${t.id}-desktop-2.webp`);
      }
      console.log('ok', t.id, vp.name);
    } catch (e) {
      console.log('FAIL', t.id, vp.name, e.message.split('\n')[0]);
    }
    await page.close();
  }
}
await browser.close();
