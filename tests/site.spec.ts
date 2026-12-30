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
