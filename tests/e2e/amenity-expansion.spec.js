import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';
import Papa from 'papaparse';

const sources = [
  ['food-waste-collection', 'food-waste', 8],
  ['outdoor-sports', 'sports', 422],
  ['recycling-guide', 'recycling-guide', 11],
  ['monthly-waste', 'monthly-waste', 346],
];
const data = (kind) => JSON.parse(readFileSync(new URL(`../../public/data/amenity-expansion/${kind}.json`, import.meta.url), 'utf8'));
const surface = (page, kind) => page.locator(`.amenity-expansion[data-kind="${kind}"]`);

test.beforeEach(async ({ page }) => {
  // External basemap artwork is unrelated to local-data interactions.
  await page.route('https://**', (route) => route.abort());
});

test('expands navigation without adding duplicate layers or eager data requests to the shared map', async ({ page }) => {
  const expansionRequests = [];
  page.on('request', (request) => {
    if (request.url().includes('/data/amenity-expansion/')) expansionRequests.push(request.url());
  });
  await page.goto('/#/');
  await expect(page.locator('.facility-type-layer').getByRole('button')).toHaveCount(22);
  await expect(page.locator('.map-panel .leaflet-container')).toBeVisible();
  expect(expansionRequests).toEqual([]);
  const navigation = page.getByRole('navigation', { name: '服務目錄', exact: true });
  for (const [route] of sources) await expect(navigation.locator(`a[href="#/${route}"]`)).toHaveCount(1);
  await navigation.locator('a[href="#/food-waste-collection"]').click();
  await expect(surface(page, 'food-waste')).toBeVisible();
  await expect(surface(page, 'food-waste').getByRole('button', { name: '清除篩選', exact: true })).toBeVisible();
  expect(expansionRequests.every((url) => url.endsWith('/food-waste.json'))).toBe(true);
});

test('food-waste search combines district filtering, empty results and reset', async ({ page }) => {
  await page.goto('/#/food-waste-collection');
  const dashboard = surface(page, 'food-waste');
  await dashboard.getByRole('combobox', { name: '行政區', exact: true }).selectOption('信義區');
  await expect(dashboard.locator('.expansion-record')).toHaveCount(4);
  await expect(dashboard).toContainText('週三');
  await expect(dashboard).toContainText('週日');
  await dashboard.getByLabel('搜尋', { exact: true }).fill('不存在的清運地址');
  await expect(dashboard.getByText('沒有符合條件的紀錄。', { exact: true })).toBeVisible();
  await dashboard.getByRole('button', { name: '清除篩選', exact: true }).click();
  await expect(dashboard.locator('.expansion-record')).toHaveCount(8);
  await expect(dashboard.getByRole('combobox', { name: '行政區', exact: true })).toHaveValue('');
});

test('food-waste map follows district filters and keeps differing source coordinates explicit', async ({ page }) => {
  await page.goto('/#/food-waste-collection');
  const dashboard = surface(page, 'food-waste');
  await dashboard.getByRole('combobox', { name: '行政區', exact: true }).selectOption('中正區');
  await expect(dashboard.locator('.expansion-record')).toHaveCount(1);
  await expect(dashboard).toContainText('座標');
  await dashboard.getByRole('button', { name: '地圖', exact: true }).click();
  await expect(dashboard.locator('.leaflet-container')).toBeVisible();
  await expect(dashboard.locator('.leaflet-overlay-pane path.leaflet-interactive')).toHaveCount(1);
  await dashboard.getByRole('combobox', { name: '行政區', exact: true }).selectOption('信義區');
  await expect(dashboard.locator('.leaflet-overlay-pane path.leaflet-interactive')).toHaveCount(4);
});

test('sports filters preserve individually recorded courts and replace the previous source on navigation', async ({ page }) => {
  await page.goto('/#/outdoor-sports');
  const dashboard = surface(page, 'sports');
  const sample = data('sports').records.find((record) => record.sport.includes('匹克'));
  expect(sample).toBeTruthy();
  await dashboard.getByRole('combobox', { name: '運動類別', exact: true }).selectOption(sample.sport);
  await expect(dashboard.locator('.expansion-record').first()).toContainText('匹克');
  await dashboard.getByRole('button', { name: '地圖', exact: true }).click();
  await expect(dashboard.locator('.leaflet-overlay-pane path.leaflet-interactive')).toHaveCount(data('sports').records.filter((record) => record.sport === sample.sport && record.latitude !== null && record.longitude !== null).length);
  await page.getByRole('navigation', { name: '服務目錄', exact: true }).locator('a[href="#/food-waste-collection"]').click();
  await expect(surface(page, 'sports')).toHaveCount(0);
  await expect(surface(page, 'food-waste').locator('.expansion-record')).toHaveCount(8);
});

test('recycling guide searches material descriptions and collection days without creating markers', async ({ page }) => {
  await page.goto('/#/recycling-guide');
  const dashboard = surface(page, 'recycling-guide');
  await dashboard.getByLabel('搜尋', { exact: true }).fill('手機');
  await expect(dashboard.locator('.expansion-record')).toHaveCount(1);
  await expect(dashboard).toContainText('星期二、四、六回收');
  await dashboard.getByRole('combobox', { name: '回收日', exact: true }).selectOption('1');
  await expect(dashboard.getByText('沒有符合條件的紀錄。', { exact: true })).toBeVisible();
  await dashboard.getByRole('button', { name: '清除篩選', exact: true }).click();
  await expect(dashboard.locator('.expansion-record')).toHaveCount(11);
  await expect(dashboard.locator('.leaflet-container')).toHaveCount(0);
});

test('monthly report is reachable from existing district analytics and keeps citywide units separate', async ({ page }) => {
  await page.goto('/#/recycling-analytics');
  await page.locator('main').locator('a[href="#/monthly-waste"]').click();
  const dashboard = surface(page, 'monthly-waste');
  await dashboard.getByRole('combobox', { name: '年度', exact: true }).selectOption('2026');
  await expect(dashboard.getByRole('table', { name: /^每月資料/ }).locator('tbody tr')).toHaveCount(10);
  await expect(dashboard).toContainText('全市');
  await dashboard.getByRole('combobox', { name: '指標', exact: true }).selectOption('dailyGarbageTons');
  await expect(dashboard).toContainText('噸／日');
  await expect(dashboard).toContainText('平均');
  await expect(dashboard.getByRole('combobox', { name: '行政區', exact: true })).toHaveCount(0);
});

test('source notes distinguish refreshed metadata from older sports resource bytes', async ({ page }) => {
  await page.goto('/#/outdoor-sports');
  const dashboard = surface(page, 'sports');
  await dashboard.getByText('資料來源與品質', { exact: true }).click();
  await expect(dashboard).toContainText('2025-08-15');
  await expect(dashboard).toContainText('2026-11-20');
  await expect(dashboard.getByRole('link', { name: /臺北市政府體育局所轄河濱及市區公園運動場地位置表/ })).toHaveAttribute('href', /data\.taipei\/dataset\/detail/);
});

test('monthly missing values remain unavailable while zero contributes to the observed-month daily mean', async ({ page }) => {
  const fixture = data('monthly-waste');
  const template = fixture.records[0];
  fixture.records = [null, 0, 100].map((value, index) => ({
    ...template,
    id: `test-${index}`,
    year: 2099,
    month: index + 1,
    metrics: { ...template.metrics, garbageTons: value, dailyGarbageTons: value === null ? null : value / 5 },
  }));
  await page.route('**/data/amenity-expansion/monthly-waste.json', (route) => route.fulfill({ json: fixture }));
  await page.goto('/#/monthly-waste');
  const dashboard = surface(page, 'monthly-waste');
  const rows = dashboard.getByRole('table', { name: /^每月資料/ }).locator('tbody tr');
  await expect(rows).toHaveCount(3);
  await expect(rows.nth(0).getByRole('cell')).toHaveText('未提供');
  await expect(rows.nth(1).getByRole('cell')).toHaveText('0');
  await expect(rows.nth(2).getByRole('cell')).toHaveText('100');
  await expect(dashboard.locator('.expansion-metrics article').first().locator('strong')).toHaveText('100');
  await dashboard.getByRole('combobox', { name: '指標', exact: true }).selectOption('dailyGarbageTons');
  await expect(rows.nth(0).getByRole('cell')).toHaveText('未提供');
  await expect(rows.nth(1).getByRole('cell')).toHaveText('0');
  await expect(rows.nth(2).getByRole('cell')).toHaveText('20');
  await expect(dashboard.locator('.expansion-metrics article').first().locator('strong')).toHaveText('10');
});

test('a failed local snapshot has a retry action and never masquerades as an empty search', async ({ page }) => {
  let attempts = 0;
  let unavailable = true;
  await page.route('**/data/amenity-expansion/food-waste.json', async (route) => {
    attempts += 1;
    // StrictMode may cancel its first request; the outage persists until recovery.
    if (unavailable) await route.fulfill({ status: 503, body: 'Unavailable' });
    else await route.fulfill({ json: data('food-waste') });
  });
  await page.goto('/#/food-waste-collection');
  const dashboard = surface(page, 'food-waste');
  await expect(dashboard.getByRole('alert')).toBeVisible();
  await expect(dashboard.getByText('沒有符合條件的紀錄。', { exact: true })).toHaveCount(0);
  unavailable = false;
  await dashboard.getByRole('button', { name: '重試', exact: true }).click();
  await expect(dashboard.locator('.expansion-record')).toHaveCount(8);
  expect(attempts).toBeGreaterThanOrEqual(2);
});

test('filtered CSV downloads preserve source rows and protect spreadsheet formulas', async ({ page }) => {
  const fixture = data('food-waste');
  fixture.records[0].teamName = '=HYPERLINK("https://example.invalid")';
  await page.route('**/data/amenity-expansion/food-waste.json', (route) => route.fulfill({ json: fixture }));
  await page.goto('/#/food-waste-collection');
  const dashboard = surface(page, 'food-waste');
  await dashboard.getByRole('combobox', { name: '行政區', exact: true }).selectOption(fixture.records[0].districtName);
  const downloadPromise = page.waitForEvent('download');
  await dashboard.getByRole('button', { name: '下載篩選 CSV', exact: true }).click();
  const download = await downloadPromise;
  const csv = readFileSync(await download.path(), 'utf8');
  const parsed = Papa.parse(csv, { skipEmptyLines: true }).data;
  expect(parsed).toHaveLength(fixture.records.filter((record) => record.districtName === fixture.records[0].districtName).length + 1);
  expect(csv).toContain("'=HYPERLINK");
  expect(csv).toContain(fixture.records[0].address);
});

test('all four source pages remain bilingual and fit the viewport', async ({ page }, testInfo) => {
  for (const [route, kind] of sources) {
    await page.goto(`/#/${route}`);
    const dashboard = surface(page, kind);
    await expect(dashboard).toBeVisible();
    await expect(dashboard.getByRole('button', { name: '清除篩選', exact: true })).toBeVisible();
    await page.getByRole('button', { name: 'English', exact: true }).click();
    await expect(dashboard.getByRole('button', { name: 'Clear filters', exact: true })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true);
    await page.screenshot({ path: testInfo.outputPath(`${kind}.png`), fullPage: true });
    await page.getByRole('button', { name: '中文', exact: true }).click();
  }
});
