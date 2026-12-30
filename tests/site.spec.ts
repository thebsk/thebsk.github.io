import { expect, test } from '@playwright/test';

for (const width of [320, 360, 390, 768, 1360, 1920])
  test(`no sideways scroll at ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 }); await page.goto('/');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  });
test('complete without JavaScript', async ({ browser }) => {
  const page = await (await browser.newContext({ javaScriptEnabled: false })).newPage(); await page.goto('/');
  await expect(page.locator('h1')).toHaveText('Large Android apps, modernised while they keep shipping.');
  await expect(page.locator('article')).toHaveCount(7);
  expect(await page.locator('script[src]').count()).toBe(0);
});
test('every in-page link has a target', async ({ page }) => {
  await page.goto('/');
  expect(await page.$$eval('a[href^="#"]', a => a.filter(x => !document.getElementById(x.getAttribute('href')!.slice(1))).length)).toBe(0);
});
test('requests stay on this site', async ({ page }) => {
  const hosts = new Set<string>(); page.on('request', r => hosts.add(new URL(r.url()).host));
  await page.goto('/', { waitUntil: 'networkidle' }); expect(hosts.size).toBe(1);
});
test('CV downloads', async ({ request }) => {
  const r = await request.get('/Burak-Sinan-Karabulut-CV.pdf');
  expect(r.status()).toBe(200); expect((await r.body()).subarray(0, 4).toString()).toBe('%PDF');
});
test('link preview is complete', async ({ page, request }) => {
  await page.goto('/');
  const og = await page.locator('meta[property="og:image"]').getAttribute('content');
  expect(og).toBe('https://thebsk.github.io/og.png');
  expect((await request.get('/og.png')).status()).toBe(200);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://thebsk.github.io/');
  const ld = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
  expect(ld).toMatchObject({ '@type': 'Person', name: 'Burak Sinan Karabulut', jobTitle: 'Senior Android Engineer' });
  expect(ld.sameAs).toEqual(['https://www.linkedin.com/in/buraksinankarabulut', 'https://github.com/thebsk']);
});
test('deep 404 is styled and leads home', async ({ page }) => {
  const r = await page.goto('/work/x'); expect(r!.status()).toBe(404);
  await expect(page.locator('h1')).toHaveText("This page doesn't exist.");
  await expect(page.locator('h1')).toHaveCSS('font-family', /Geist/);
  await expect(page.getByRole('link', { name: 'Go to the home page' })).toHaveAttribute('href', '/');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
  await expect(page.locator('link[rel="canonical"], script[type="application/ld+json"]')).toHaveCount(0);
});
