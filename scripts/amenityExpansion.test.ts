import { describe, expect, it } from 'vitest';
import iconv from 'iconv-lite';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import {
  convertAmenityExpansion, convertFoodWasteRows, convertMonthlyWasteRows, convertOutdoorSportsRows, convertRecyclingGuideRows,
  expansionCoordinates, parseCollectionDays, parseExpansionCsv, parseWasteNumber, parseWastePeriod, wasteMetricColumns,
} from './convertAmenityExpansion';
import { parseExpansionCatalogue, validateExpansionDownloadUrl } from './fetchAmenityExpansion';
import { expansionSources } from './amenityExpansionSources';

const food = { 行政區: '中正區', 分隊: '公館分隊', 地址: '臺北市中正區師大路臨241號', 時間: '6:00 ~ 17:00', 備註: '公園對面', 經度: '121.5232304', 緯度: '25.02047576' };
const court = { 行政區: '大安區', 場地: '大安森林公園', 類別: '籃球場1', 經度: '121.5358', 緯度: '25.0316' };
const guide = { 序號: '1', 機關名稱: '環保局', 機關代碼: 'agency', 大類別: '立體類', 子類別: '一般類資源物', 說明: '手機、吹風機', 回收時間: '星期二、四、六回收' };
const monthly = (period: string, value: string): Record<string, string> => ({ 統計期: period, ...Object.fromEntries(Object.values(wasteMetricColumns).map(column => [column, value])) });

describe('amenity expansion source integrity and CSV decoding', () => {
  it('decodes CP950 while preserving raw Chinese values and quoted multiline text', () => {
    const bytes = iconv.encode('大類別,說明\r\n立體類,"手機\n吹風機"\r\n', 'cp950');
    expect(parseExpansionCsv(bytes, 'Big5', ['大類別', '說明'])).toEqual([{ 大類別: '立體類', 說明: '手機\n吹風機' }]);
  });
  it('rejects missing headers, HTML error responses, malformed rows and empty sources', () => {
    expect(() => parseExpansionCsv(Buffer.from('wrong,header\nx,y'), 'UTF-8', ['行政區'])).toThrow('schema changed');
    expect(() => parseExpansionCsv(Buffer.from('<html>blocked</html>'), 'UTF-8', ['行政區'])).toThrow();
    expect(() => parseExpansionCsv(Buffer.from('a,b\n1,2,3'), 'UTF-8', ['a'])).toThrow('Malformed CSV');
    expect(() => parseExpansionCsv(Buffer.from('a,b\n'), 'UTF-8', ['a'])).toThrow('no source records');
  });
  it('allows only official HTTPS download hosts without embedded credentials', () => {
    expect(validateExpansionDownloadUrl('/api/dataset/id/resource/id/download')).toBe('https://data.taipei/api/dataset/id/resource/id/download');
    expect(validateExpansionDownloadUrl('https://tsis.dbas.gov.taipei/statis/webMain.aspx?sys=220')).toContain('tsis.dbas.gov.taipei');
    for (const url of ['http://data.taipei/a', 'https://example.com/a', 'https://user:secret@data.taipei/a', 'https://data.taipei:444/a']) expect(() => validateExpansionDownloadUrl(url)).toThrow();
  });
  it('reads a portal JSON reference table without evaluating scripts', () => {
    const table = [{ pid: 1, title: 2, resources: 3 }, 'source-id', '來源', []];
    expect(parseExpansionCatalogue(`<script id="__NUXT_DATA__">${JSON.stringify(table)}</script>`)).toMatchObject({ pid: 'source-id', title: '來源', resources: [] });
    expect(() => parseExpansionCatalogue('<html>Unavailable</html>')).toThrow('Nuxt');
  });
  it('rejects incomplete and repeated source manifests before publishing outputs', async () => {
    const directory = await mkdtemp(join(tmpdir(), 'amenity-manifest-'));
    try {
      for (const sources of [[], [expansionSources[0], expansionSources[0], expansionSources[2], expansionSources[3]]]) {
        await writeFile(join(directory, 'sources.json'), JSON.stringify({ sources }));
        await expect(convertAmenityExpansion(directory, join(directory, 'output'))).rejects.toThrow('four distinct');
      }
    } finally { await rm(directory, { recursive: true, force: true }); }
  });
  it('rejects source-byte drift before generating any new public snapshot', async () => {
    const directory = await mkdtemp(join(tmpdir(), 'amenity-integrity-'));
    try {
      const sources = expansionSources.map(source => ({ ...source, filename: `${source.kind}-${'0'.repeat(16)}.csv`, bytes: 3, sha256: '0'.repeat(64) }));
      await writeFile(join(directory, 'sources.json'), JSON.stringify({ sources }));
      await writeFile(join(directory, sources[0].filename), 'bad');
      await expect(convertAmenityExpansion(directory, join(directory, 'output'))).rejects.toThrow('hash mismatch');
      await expect(readFile(join(directory, 'output', 'food-waste.json'))).rejects.toThrow();
    } finally { await rm(directory, { recursive: true, force: true }); }
  });
});

describe('food-waste points and related source evidence', () => {
  it('removes duplicate rows, retains source schedules and creates order-independent IDs', () => {
    const other = { ...food, 地址: '臺北市中正區另一號', 時間: '18:00～21:00' };
    const a = convertFoodWasteRows([food, food, other]);
    const b = convertFoodWasteRows([other, food]);
    expect(a.quality).toMatchObject({ sourceRows: 3, records: 2, duplicateRows: 1 });
    expect(a.records[0]).toMatchObject({ hoursRaw: food.時間, collectionDays: [3, 7], sourceFields: food });
    expect(a.records.map(row => row.id).sort()).toEqual(b.records.map(row => row.id).sort());
  });
  it('links the same address without overwriting conflicting official coordinates', () => {
    const existing = { id: 'timed-18', district: '中正區', address: food.地址, longitude: 121.52533, latitude: 25.02094 };
    const { records, quality } = convertFoodWasteRows([food], [existing]);
    expect(records[0]).toMatchObject({ relatedTimedPointIds: ['timed-18'], relatedLocationConflict: true, longitude: 121.5232304 });
    expect(quality).toMatchObject({ relatedExistingRows: 1, conflictingRows: 1 });
    expect(existing.longitude).toBe(121.52533);
  });
  it('never merges opposite-side addresses or nearby distinct sites by fuzzy matching', () => {
    const existing = { id: 'other', district: '中正區', address: `${food.地址}對面`, longitude: 121.5232304, latitude: 25.02047576 };
    expect(convertFoodWasteRows([food], [existing]).records[0].relatedTimedPointIds).toEqual([]);
  });
  it('deduplicates harmless address whitespace and coordinate formatting but preserves different service hours', () => {
    const variant = { ...food, 地址: ' 台北市中正區師大路 臨241號 ', 經度: '121.523230400', 緯度: '25.020475760' };
    const result = convertFoodWasteRows([food, variant, { ...food, 時間: '18:00～21:00' }]);
    expect(result.quality).toMatchObject({ records: 2, duplicateRows: 1 });
    expect(new Set(result.records.map(row => row.id)).size).toBe(2);
  });
  it('retains address-only rows while refusing malformed or reversed coordinates', () => {
    for (const longitude of ['', '121.5junk', '121.513.652', '25.03', '0']) {
      const result = convertFoodWasteRows([{ ...food, 經度: longitude }]);
      expect(result.records[0].longitude).toBeNull();
      expect(result.records[0].latitude).toBeNull();
      expect(result.quality.invalidCoordinateRows).toBe(1);
    }
    expect(expansionCoordinates('121.523', '25.020')).toEqual({ longitude: 121.523, latitude: 25.02 });
  });
});

describe('outdoor sports inventory', () => {
  it('preserves separate courts at a common venue/coordinate and source-explicit sports', () => {
    const { records, quality } = convertOutdoorSportsRows([court, { ...court, 類別: '籃球場2' }, { ...court, 類別: '匹克球場' }, court]);
    expect(quality).toMatchObject({ sourceRows: 4, records: 3, duplicateRows: 1 });
    expect(new Set(records.map(row => row.id)).size).toBe(3);
    expect(records.map(row => row.sport)).toEqual(['籃球場', '籃球場', '匹克球場']);
    expect(records[0].categoryRaw).toBe('籃球場1');
  });
  it('deduplicates coordinate formatting variants without producing duplicate IDs', () => {
    const result = convertOutdoorSportsRows([court, { ...court, 經度: '121.535800', 緯度: '25.031600' }]);
    expect(result.records).toHaveLength(1);
    expect(result.quality.duplicateRows).toBe(1);
    const invalid = convertOutdoorSportsRows([{ ...court, 經度: 'bad' }, { ...court, 經度: 'different-bad' }]);
    expect(new Set(invalid.records.map(row => row.id)).size).toBe(2);
  });
  it('links existing pool evidence only for exact venue names and keeps source locations', () => {
    const row = { ...court, 行政區: '內湖區', 場地: '碧湖公園', 類別: '游泳池', 經度: '121.5812', 緯度: '25.0827' };
    const pools = [{ id: '81', venueName: '碧湖公園游泳池', districtName: '內湖區', longitude: 121.5865, latitude: 25.0814 }];
    const result = convertOutdoorSportsRows([row], pools);
    expect(result.records[0]).toMatchObject({ relatedPoolIds: ['81'], relatedLocationConflict: true, longitude: 121.5812 });
    expect(convertOutdoorSportsRows([{ ...row, 類別: '籃球場' }], pools).records[0].relatedPoolIds).toEqual([]);
  });
});

describe('recycling classification guidance', () => {
  it('keeps nonrecyclable descriptions distinct and derives only explicit weekday lists', () => {
    expect(parseCollectionDays('星期一、二、四、五、六回收')).toEqual([1, 2, 4, 5, 6]);
    expect(parseCollectionDays('星期二、星期四、星期六回收')).toEqual([2, 4, 6]);
    expect(parseCollectionDays('週一、週五回收')).toEqual([1, 5]);
    expect(parseCollectionDays('星期一、五回收，週日另行公告')).toEqual([]);
    expect(parseCollectionDays('不可回收')).toEqual([]);
    expect(parseCollectionDays('星期一至五')).toEqual([]);
    const result = convertRecyclingGuideRows([guide, { ...guide, 序號: '99' }, { ...guide, 子類別: '不可回收', 回收時間: '不可回收', 說明: '布偶' }]);
    expect(result.quality.duplicateRows).toBe(1);
    expect(result.records[0].collectionDays).toEqual([2, 4, 6]);
    expect(result.records[1].collectionDays).toEqual([]);
    expect(result.records[1].description).toBe('布偶');
  });
});

describe('monthly waste statistics', () => {
  it('converts source ROC years and Gregorian periods without changing month identity', () => {
    expect(parseWastePeriod('87年 1月')).toEqual({ year: 1998, month: 1 });
    expect(parseWastePeriod('115年 10月')).toEqual({ year: 2026, month: 10 });
    expect(parseWastePeriod('2026-10')).toEqual({ year: 2026, month: 10 });
    expect(parseWastePeriod('115年 13月')).toBeNull();
    expect(parseWastePeriod('合計')).toBeNull();
  });
  it('distinguishes zero from unavailable, malformed or negative values', () => {
    expect(parseWasteNumber('0')).toBe(0);
    expect(parseWasteNumber('1,234.5')).toBe(1234.5);
    for (const value of ['', '-', '…', 'NA', '-3', '12x', '1,23']) expect(parseWasteNumber(value)).toBeNull();
    const row = monthly('115年 10月', '0');
    row[wasteMetricColumns.foodWasteTons] = '-';
    const result = convertMonthlyWasteRows([row]);
    expect(result.records[0].metrics.garbageTons).toBe(0);
    expect(result.records[0].metrics.foodWasteTons).toBeNull();
    expect(result.quality.missingMetricValues).toBe(1);
  });
  it('sorts periods chronologically and deduplicates source rows without adding twice', () => {
    const october = monthly('115年 10月', '100');
    const result = convertMonthlyWasteRows([october, monthly('114年 1月', '50'), october]);
    expect(result.records.map(row => row.id)).toEqual(['monthly-waste-2025-01', 'monthly-waste-2026-10']);
    expect(result.quality).toMatchObject({ records: 2, duplicateRows: 1 });
  });
  it('publishes waste-volume fields only while the original archive retains unrelated statistics', () => {
    const row = { ...monthly('115年 10月', '100'), '公害污染陳情件數[件]': '4724', '流浪犬貓捕捉數[隻]': '133' };
    const result = convertMonthlyWasteRows([row]);
    expect(Object.keys(result.records[0].sourceFields)).toHaveLength(6);
    expect(result.records[0].sourceFields['公害污染陳情件數[件]']).toBeUndefined();
    expect(row['公害污染陳情件數[件]']).toBe('4724');
  });
  it('blocks conflicting period values and invalid periods instead of silently summing or dropping them', () => {
    expect(() => convertMonthlyWasteRows([monthly('115年 10月', '100'), monthly('115年 10月', '101')])).toThrow('Conflicting rows');
    expect(() => convertMonthlyWasteRows([monthly('115年 13月', '100')])).toThrow('Invalid monthly');
  });
});
