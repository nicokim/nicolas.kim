import { globSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { chromium } from '@playwright/test';
import { stations, underConstruction } from '../src/data/career.ts';
import { projects } from '../src/data/projects.ts';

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
const before = stations.at(-2);
if (!before) throw new Error('career.ts needs two stations');
const line = { prev: `${before.short} ’${before.start.slice(2, 4)}`, next: underConstruction.org };

const cards = new Map();
for (const file of globSync('dist/**/*.html', { cwd: ROOT })) {
  const html = readFileSync(new URL(file, ROOT), 'utf8');
  if (html.includes('content="noindex')) continue;
  const out = `public${new URL(meta(html, 'og:image')).pathname}`;
  const locale = out.split('/')[2];
  const slug = out.match(/\/projects\/([\w-]+)\.jpg$/)?.[1];
  const i = projects.findIndex((p) => p.slug === slug);
  const p = projects[i];
  if (slug && !p) throw new Error(`no project ${slug}`);
  const [title, ...rest] = meta(html, 'og:title').split(' · ');
  cards.set(
    out,
    p
      ? {
          name: p.name,
          sub: p.kind[locale],
          prev: projects.at(i - 1).name,
          next: projects[(i + 1) % projects.length].name,
          nico: 'laptop',
        }
      : { name: title, sub: rest.join(' · '), ...line, nico: out.endsWith('/cv.jpg') ? 'point' : 'wave' },
  );
}
if (cards.size === 0) throw new Error('no built pages: run `npm run build` first');

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.goto(new URL('scripts/og.html', ROOT).href);
await page.evaluate(() => document.fonts.ready);

for (const [out, card] of cards) {
  await page.evaluate(async ({ name, sub, prev, next, nico }) => {
    const $ = (id) => document.getElementById(id);
    $('card').hidden = false;
    $('name').textContent = name;
    $('sub').textContent = sub;
    $('prev').textContent = prev;
    $('next').textContent = next;
    const img = $('nico');
    img.src = `../public/nico/${nico}.svg`;
    img.className = `nico ${nico}`;
    await img.decode();
    const fit = (el, from, to, step, over) => {
      for (let px = from; px >= to; px -= step) {
        el.style.fontSize = `${px}px`;
        if (!over()) return;
      }
    };
    const h1 = $('name');
    const face = $('face');
    fit(h1, 88, 44, 2, () => h1.scrollWidth > h1.clientWidth || face.scrollHeight > face.clientHeight);
    for (const id of ['prev-stop', 'next-stop']) {
      const stop = $(id);
      fit(stop, 28, 18, 1, () => stop.scrollWidth > stop.clientWidth);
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
