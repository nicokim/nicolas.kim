// Share cards and the touch icon, drawn in the site's own world: `npm run og` after a build, then commit public/og.
// Reads og:title, og:description and og:image from every built page, so the cards never drift from the pages.
import { globSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { chromium } from '@playwright/test';

const ROOT = new URL('..', import.meta.url);
const meta = (html, prop) => {
  const value = html.match(new RegExp(`<meta property="${prop}" content="([^"]*)"`))?.[1];
  if (value === undefined) throw new Error(`missing ${prop}`);
  return value
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
};
const pose = (path) =>
  path.includes('/projects/') ? 'laptop' : path.endsWith('/cv.png') ? 'point' : 'phones';

const cards = new Map();
for (const file of globSync('dist/**/*.html', { cwd: ROOT })) {
  const html = readFileSync(new URL(file, ROOT), 'utf8');
  if (html.includes('content="noindex')) continue; // the 404s reuse the home card
  const out = `public${new URL(meta(html, 'og:image')).pathname}`;
  const [title, ...rest] = meta(html, 'og:title').split(' · ');
  cards.set(out, { title, kicker: rest.join(' · '), desc: meta(html, 'og:description'), nico: pose(out) });
}
if (cards.size === 0) throw new Error('no built pages: run `npm run build` first');

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.goto(new URL('scripts/og.html', ROOT).href);
await page.evaluate(() => document.fonts.ready);

for (const [out, card] of cards) {
  await page.evaluate(async ({ title, kicker, desc, nico }) => {
    const $ = (id) => document.getElementById(id);
    $('card').hidden = false;
    $('title').textContent = title;
    $('kicker').textContent = kicker;
    $('desc').textContent = desc;
    const img = $('nico');
    img.src = `../public/nico/${nico}-still.webp`;
    img.className = `nico ${nico}`;
    await img.decode();
    // Largest title on one line; names too long for that (hyphenated packages) may break once, at a hyphen.
    const h1 = $('title');
    const words = h1.parentElement;
    const fits = (size, lines) => {
      h1.style.fontSize = `${size}px`;
      return (
        h1.scrollWidth <= h1.clientWidth &&
        h1.offsetHeight <= size * 1.05 * lines + 2 &&
        words.scrollHeight <= words.clientHeight
      );
    };
    for (const lines of [1, 2]) {
      let size = 124;
      while (size > 56 && !fits(size, lines)) size -= 4;
      if (fits(size, lines)) break;
    }
  }, card);
  mkdirSync(new URL(dirname(out), ROOT), { recursive: true });
  await page.locator('#card').screenshot({ path: new URL(out, ROOT).pathname, type: 'jpeg', quality: 86 });
}

await page.evaluate(() => {
  document.getElementById('card').hidden = true;
  document.getElementById('icon').hidden = false;
});
await page.locator('#icon').screenshot({ path: new URL('public/apple-touch-icon.png', ROOT).pathname });
await browser.close();
console.log(`${cards.size} cards and apple-touch-icon.png`);
