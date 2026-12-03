import AxeBuilder from '@axe-core/playwright';
import { expect, type Page, test } from '@playwright/test';

const pages = [
  { path: '/', lang: 'en' },
  { path: '/es', lang: 'es-AR' },
  { path: '/cv', lang: 'en' },
  { path: '/es/cv', lang: 'es-AR' },
  { path: '/projects/bimova', lang: 'en' },
  { path: '/es/projects/modo', lang: 'es-AR' },
  { path: '/projects/omnivoice-tts-inference', lang: 'en' },
  { path: '/es/projects/sun-bros-bazar', lang: 'es-AR' },
];

const consoleErrors = (page: Page) => {
  const errors: string[] = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(String(e)));
  return errors;
};
const overflowX = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth - innerWidth);

for (const { path, lang } of pages) {
  test(`${path}: one language, accessible, no errors, no sideways scroll`, async ({ page }) => {
    const errors = consoleErrors(page);
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.locator('html')).toHaveAttribute('lang', lang);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      `https://nicolas.kim${path === '/' ? '' : path}`,
    );

    const axe = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(axe.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual([]);

    for (const width of [1440, 390, 375, 320]) {
      await page.setViewportSize({ width, height: 900 });
      expect(await overflowX(page), `overflow at ${width}px`).toBe(0);
    }
    expect(errors).toEqual([]);
  });
}

test('no email or phone anywhere: contact is LinkedIn and GitHub only', async ({ page }) => {
  for (const { path } of pages) {
    await page.goto(path);
    await expect(page.locator('a[href^="mailto:"], a[href^="tel:"]')).toHaveCount(0);
    expect(await page.locator('body').textContent()).not.toMatch(/[\w.+-]+@[\w-]+\.[\w.]+|\+54\s?9?\s?11/);
  }
});

test('nothing is named like an ad, so ad blockers leave every page whole', async ({ page }) => {
  for (const { path } of pages) {
    await page.goto(path);
    const names = await page.evaluate(() =>
      [...document.querySelectorAll('[class], [id]')].flatMap((e) => [...e.classList, e.id]),
    );
    expect(
      names.filter((n) => /(^|[-_])(ads?|advert\w*|sponsor\w*|banner)([-_]|$)/i.test(n)),
      path,
    ).toEqual([]);
  }
});

test('404 speaks the language of the missing path', async ({ page }) => {
  let res = await page.goto('/no-such-page');
  expect(res?.status()).toBe(404);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('h1')).toHaveText('Wrong stop.');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);

  res = await page.goto('/es/no-existe');
  expect(res?.status()).toBe(404);
  await page.waitForURL('**/es/404');
  await expect(page.locator('html')).toHaveAttribute('lang', 'es-AR');
  await expect(page.locator('h1')).toHaveText('Parada equivocada.');

  await page.goto('/especial');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

for (const path of ['/', '/es']) {
  test(`${path}: on a phone, LinkedIn is in the first viewport`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(path);
    const box = await page.locator('.board .btn.primary').boundingBox();
    expect(box && box.y + box.height).toBeLessThanOrEqual(844);
    await expect(page.locator('.board .role')).toHaveText(/^\d+ (years in|años en) software/);
    const short = await page.locator('.card h3 a, .card h4 a, .pkgs a').evaluateAll((links) =>
      links
        .filter((a) => {
          a.scrollIntoView({ block: 'center', behavior: 'instant' });
          const r = a.getBoundingClientRect();
          const x = r.left + Math.min(r.width / 2, 20);
          const mid = r.top + r.height / 2;
          return [mid - 22, mid + 22].some((y) => document.elementFromPoint(x, y)?.closest('a') !== a);
        })
        .map((a) => a.textContent?.trim()),
    );
    expect(short).toEqual([]);

    for (const tabindex of await page
      .locator('[data-station]')
      .evaluateAll((a) => a.map((s) => s.getAttribute('tabindex'))))
      expect(tabindex).toBe('-1');
  });
}

test('on a short laptop or a tablet held sideways, LinkedIn is in the first screen', async ({ page }) => {
  for (const [width, height] of [
    [1366, 768],
    [1280, 720],
    [1024, 768],
  ] as const) {
    await page.setViewportSize({ width, height });
    for (const path of ['/', '/es']) {
      await page.goto(path);
      const box = await page.locator('.board .btn.primary').boundingBox();
      expect(box && box.y + box.height, `${path} at ${width}x${height}`).toBeLessThanOrEqual(height);
    }
  }
});

test('on a wide screen the header, the window and the content share one column', async ({ page }) => {
  await page.setViewportSize({ width: 2400, height: 900 });
  await page.goto('/');
  const edges = async (selector: string): Promise<[number, number]> => {
    const box = await page.locator(selector).first().boundingBox();
    return box ? [Math.round(box.x), Math.round(box.x + box.width)] : [Number.NaN, Number.NaN];
  };
  const [left, right] = await edges('.work .wrap');
  expect(right - left).toBeLessThan(2400 / 2 + 200);
  expect((await edges('.site-header .name'))[0]).toBe(left);
  const header = await page
    .locator('.site-header')
    .evaluate((h) =>
      Math.round(h.getBoundingClientRect().right - Number.parseFloat(getComputedStyle(h).paddingRight)),
    );
  expect(header).toBe(right);
  expect(await edges('.window')).toEqual([left, right]);
});

test('the header button pauses every motion, and the pause follows you to the next page', async ({
  page,
}) => {
  await page.goto('/');
  const button = page.locator('button.still');
  await expect(button).toHaveAccessibleName('Pause the motion');
  await page.mouse.wheel(0, 8000);
  await expect(page.locator('img[data-loop]').first()).toHaveAttribute('src', /\/nico\/[a-z]+\.svg#play$/);
  await button.click();
  await expect(page.locator('html')).toHaveAttribute('data-still', '');
  await expect(button).toHaveAccessibleName('Resume the motion');
  const stills = () =>
    page.locator('img[data-loop]').evaluateAll((imgs) => imgs.map((i) => (i as HTMLImageElement).src));
  for (const src of await stills()) expect(src).toMatch(/\/nico\/[a-z]+\.svg$/);
  await expect(page.locator('.city.near').first()).toHaveCSS('animation-play-state', 'paused');

  await page.goto('/es/projects/modo');
  await expect(page.locator('html')).toHaveAttribute('data-still', '');
  await expect(button).toHaveAccessibleName('Reanudar el movimiento');
  await button.click();
  await expect(page.locator('html')).not.toHaveAttribute('data-still');
});

test('the home keeps its height once loaded', async ({ page }) => {
  await page.goto('/');
  await page.mouse.wheel(0, 4000);
  await page.waitForTimeout(500);
  const height = () => page.evaluate(() => document.documentElement.scrollHeight);
  const settled = await height();
  await page.waitForTimeout(1000);
  expect(await height()).toBe(settled);
});

test('the marker rides to the stop being read, stays on the first stop below the line and parks above it', async ({
  page,
}) => {
  await page.goto('/');
  const marker = page.locator('[data-marker]');
  const center = async (l: ReturnType<Page['locator']>) => {
    const box = await l.boundingBox();
    return box ? box.x + box.width / 2 : Number.NaN;
  };
  const parked = await center(marker);
  const here = page.locator('[data-map-here]');
  const now = (await here.textContent()) ?? '';
  const ibm = page.locator('[data-station="ibm"]');
  await ibm.click();
  await expect(ibm).toHaveAttribute('aria-current', 'location');
  await expect(here).toHaveText((await ibm.getAttribute('data-here')) ?? '');
  const station = await center(ibm.locator('.hit'));
  expect(station).toBeGreaterThan(parked);
  await expect.poll(async () => Math.abs((await center(marker)) - station)).toBeLessThanOrEqual(1);
  await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }));
  const utn = page.locator('[data-station="utn"]');
  await expect(utn).toHaveAttribute('aria-current', 'location');
  const origin = await center(utn.locator('.hit'));
  await expect.poll(async () => Math.abs((await center(marker)) - origin)).toBeLessThanOrEqual(1);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await expect(page.locator('[data-station][aria-current]')).toHaveCount(0);
  await expect(here).toHaveText(now);
  await expect.poll(async () => Math.abs((await center(marker)) - parked)).toBeLessThanOrEqual(1);
});

test('the playing drawings leave the main thread mostly idle', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('img.nico[src$="#play"]').first()).toBeAttached();
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Performance.enable');
  const busy = async () =>
    (await cdp.send('Performance.getMetrics')).metrics.find((m) => m.name === 'TaskDuration')?.value ?? 0;
  const from = await busy();
  await page.waitForTimeout(2000);
  expect((await busy()) - from).toBeLessThan(1);
});

test('on a phone the folded earlier stops still carry the marker to the end of the line', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const marker = page.locator('[data-marker]');
  const here = page.locator('[data-map-here]');
  const utn = page.locator('[data-station="utn"]');
  const end = async () => {
    await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }));
    const box = await utn.locator('.hit').boundingBox();
    const x = box ? box.x + box.width / 2 : Number.NaN;
    await expect
      .poll(async () => {
        const m = await marker.boundingBox();
        return m ? Math.abs(m.x + m.width / 2 - x) : Number.NaN;
      })
      .toBeLessThanOrEqual(1);
  };
  await end();
  await expect(here).toHaveText(/^Earlier ’\d\d–’\d\d$/);
  await page.locator('.fold-open').click();
  await end();
  await expect(here).toHaveText((await utn.getAttribute('data-here')) ?? '');
});

test('on the home the name scrolls back up without a reload, and the language switch keeps your place', async ({
  page,
}) => {
  await page.goto('/');
  const ibm = () =>
    page.evaluate(() => document.getElementById('st-ibm')?.scrollIntoView({ behavior: 'instant' }));
  await page.evaluate(() => Object.assign(window, { stayed: true }));
  await ibm();
  await page.locator('.site-header .name').click();
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  expect(await page.evaluate(() => 'stayed' in window)).toBe(true);
  await ibm();
  await page.locator('.site-nav a[hreflang]').evaluate((a) => (a as HTMLElement).click());
  await page.waitForURL('**/es#st-ibm');
  await expect(page.locator('html')).toHaveAttribute('lang', 'es-AR');
});

test('the line map is one Tab stop: Tab lands on now, the arrow keys ride the line', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('[data-station]:not([tabindex="-1"])')).toHaveCount(1);
  await page.locator('.site-header .name').focus();
  await page.keyboard.press('Tab');
  await expect(page.locator('[data-station="modo-fde"]')).toBeFocused();
  const ring = await page.locator('[data-station="modo-fde"] .hit').boundingBox();
  const marker = await page.locator('[data-marker]').boundingBox();
  expect(ring && marker && ring.width).toBeGreaterThan(marker?.width ?? 0);
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('[data-station="modo-ai"]')).toBeFocused();
  await page.keyboard.press('Home');
  await expect(page.locator('[data-station="unir"]')).toBeFocused();
  await page.keyboard.press('End');
  await expect(page.locator('[data-station="utn"]')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.locator('.site-nav a').first()).toBeFocused();
});

test('reduced motion keeps every Nico still', async ({ browser }) => {
  const page = await browser.newPage({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.mouse.wheel(0, 8000);
  await page.waitForTimeout(800);
  const sources = await page
    .locator('img[data-loop]')
    .evaluateAll((imgs) => imgs.map((i) => (i as HTMLImageElement).currentSrc));
  expect(sources.length).toBeGreaterThan(0);
  for (const src of sources) expect(src).toMatch(/\/nico\/[a-z]+\.svg$/);
  await expect(page.locator('button.still')).toBeHidden();
  await page.close();
});

test('without JavaScript the whole story is there', async ({ browser }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  await page.goto('/');
  await expect(page.locator('[data-stop]:not(.fold)')).toHaveCount(8);
  await expect(page.locator('[data-stop]').first()).toHaveAttribute('data-stop', 'unir');
  await expect(page.locator('[data-stop]').last()).toHaveAttribute('data-stop', 'utn');
  await expect(page.locator('.fold')).toBeHidden();
  await expect(page.locator('#st-utn')).toBeVisible();
  await expect(page.locator('.card')).toHaveCount(6);
  await expect(page.locator('button.still')).toBeHidden();
  expect(await overflowX(page)).toBe(0);
  await page.close();
});

test('llms.txt and the sitemap list the real pages', async ({ request }) => {
  const llms = await request.get('/llms.txt');
  expect(llms.headers()['content-type']).toContain('text/plain');
  const text = await llms.text();
  expect(text).toMatch(/^# Nicolas Kim/);
  expect(text).toContain('https://nicolas.kim/projects/bimova');

  const sitemap = await (await request.get('/sitemap-0.xml')).text();
  expect(sitemap.match(/<loc>/g)).toHaveLength(24);
  expect(sitemap).not.toContain('404');
});

test('every page in the sitemap has its share card (run `npm run og` after adding one)', async ({
  request,
}) => {
  const sitemap = await (await request.get('/sitemap-0.xml')).text();
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1] ?? '').pathname);
  const missing: string[] = [];
  for (const path of urls) {
    const html = await (await request.get(path)).text();
    const image = html.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
    const res = image ? await request.get(new URL(image).pathname) : undefined;
    if (res?.status() !== 200 || res.headers()['content-type'] !== 'image/jpeg') missing.push(path);
  }
  expect(missing).toEqual([]);
});
