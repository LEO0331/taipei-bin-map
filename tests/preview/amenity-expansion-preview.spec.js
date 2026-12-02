import { expect, test } from '@playwright/test';

const views = [
  ['food-waste-collection', 'food-waste', '廚餘專用收受點'],
  ['outdoor-sports', 'sports', '戶外運動場地'],
  ['recycling-guide', 'recycling-guide', '回收分類指南'],
  ['monthly-waste', 'monthly-waste', '全市廢棄物月報'],
];

test('production cache retains all four source views, filters and exports after offline reload', async ({ page, context }) => {
  await page.route('https://**', route => route.abort());
  let navigations = 0;
  page.on('framenavigated', frame => { if (frame === page.mainFrame()) navigations++; });
  await page.goto('/#/food-waste-collection');
  await expect.poll(() => navigations, { timeout: 15_000 }).toBeGreaterThanOrEqual(2);
  await expect.poll(async () => {
    try { return await page.evaluate(() => Boolean(navigator.serviceWorker.controller) && sessionStorage.getItem('sw-reloaded') === '1'); }
    catch { return false; }
  }, { timeout: 15_000 }).toBe(true);
  for (const [route, kind, title] of views) {
    await page.goto(`/#/${route}`);
    await expect(page.getByRole('heading', { name: title, exact: true })).toBeVisible();
    await expect(page.locator('.amenity-expansion').getByRole('button', { name: '清除篩選', exact: true })).toBeVisible();
    await expect.poll(() => page.evaluate(async file => Boolean(await caches.match(`/data/amenity-expansion/${file}.json`)), kind)).toBe(true);
  }
  await context.setOffline(true);
  for (const [route, kind, title] of views) {
    await page.goto(`/#/${route}`);
    await page.reload();
    const dashboard = page.locator(`.amenity-expansion[data-kind="${kind}"]`);
    await expect(page.getByRole('heading', { name: title, exact: true })).toBeVisible();
    await expect(dashboard.getByRole('button', { name: '清除篩選', exact: true })).toBeVisible();
    await expect(dashboard.getByRole('alert')).toHaveCount(0);
    const download = page.waitForEvent('download');
    await dashboard.getByRole('button', { name: '下載篩選 CSV', exact: true }).click();
    expect((await download).suggestedFilename()).toBe(`taipei-${kind}.csv`);
  }
  await context.setOffline(false);
});
