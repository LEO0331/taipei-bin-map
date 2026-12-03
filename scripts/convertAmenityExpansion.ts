import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { basename, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import iconv from 'iconv-lite';
import Papa from 'papaparse';
import type { ExpansionQuality, FoodWastePoint, MonthlyWasteRecord, OutdoorSportsRecord, RecyclingGuideRecord, WasteMetric } from '../src/types/amenityExpansion';
import { calculateDistanceMeters, isCoordinateOutlier, normalizeTaipeiDistrict } from '../src/utils/facilityUtils';
import { expansionSources } from './amenityExpansionSources';
import type { ExpansionManifest } from './fetchAmenityExpansion';

type Row = Record<string, string>;
type ExistingLocation = { id: string; districtName?: string; district?: string; address?: string; venueName?: string; schoolName?: string; longitude?: number | null; latitude?: number | null };
const clean = (value: unknown) => String(value ?? '').trim();
const normalizeIdentity = (value: string) => value.normalize('NFKC').replace(/台/g, '臺').replace(/\s+/g, '');
const hash = (value: string | Buffer) => createHash('sha256').update(value).digest('hex');
const id = (kind: string, identity: unknown) => `${kind}-${hash(JSON.stringify(identity)).slice(0, 16)}`;
const canonical = (row: Row) => JSON.stringify(Object.entries(row).sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0).map(([key, value]) => [key, clean(value)]));
const emptyQuality = (sourceRows: number): ExpansionQuality => ({ sourceRows, records: 0, duplicateRows: 0, invalidCoordinateRows: 0, missingRequiredRows: 0, relatedExistingRows: 0, conflictingRows: 0, missingMetricValues: 0 });

export function parseExpansionCsv(bytes: Buffer, encoding: string, requiredHeaders: string[]): Row[] {
  if (!['utf8', 'utf-8', 'big5', 'cp950'].includes(encoding.toLowerCase())) throw new Error('Unsupported CSV encoding');
  const text = iconv.decode(bytes, /big5|cp950/i.test(encoding) ? 'cp950' : 'utf8');
  if (text.includes('\uFFFD')) throw new Error('CSV contains undecodable characters');
  const parsed = Papa.parse<Row>(text, { header: true, skipEmptyLines: 'greedy', transformHeader: header => header.replace(/^\uFEFF/, '').trim() });
  if (parsed.errors.length) throw new Error(`Malformed CSV: ${parsed.errors.map(error => error.message).join('; ')}`);
  if (requiredHeaders.some(header => !parsed.meta.fields?.includes(header))) throw new Error('CSV schema changed: required headers missing');
  if (!parsed.data.length) throw new Error('CSV contains no source records');
  return parsed.data;
}

export function expansionCoordinates(longitude: unknown, latitude: unknown) {
  const lng = clean(longitude), lat = clean(latitude);
  const numberPattern = /^-?\d+(?:\.\d+)?$/;
  if (!numberPattern.test(lng) || !numberPattern.test(lat)) return { longitude: null, latitude: null };
  const x = Number(lng), y = Number(lat);
  return isCoordinateOutlier(x, y) ? { longitude: null, latitude: null } : { longitude: x, latitude: y };
}

function coordinateIdentity(row: Row) {
  const point = expansionCoordinates(row.經度, row.緯度);
  return point.longitude === null ? [clean(row.經度), clean(row.緯度)] : [point.longitude, point.latitude];
}

function uniqueRows(rows: Row[], quality: ExpansionQuality, identity: (row: Row) => string = canonical) {
  const seen = new Set<string>();
  return rows.filter(row => {
    const key = identity(row);
    if (seen.has(key)) { quality.duplicateRows++; return false; }
    seen.add(key);
    return true;
  });
}

function coordinateConflict(point: { longitude: number | null; latitude: number | null }, related: ExistingLocation[]) {
  if (point.longitude === null || point.latitude === null) return false;
  return related.some(other => typeof other.longitude === 'number' && typeof other.latitude === 'number'
    && !isCoordinateOutlier(other.longitude, other.latitude)
    && calculateDistanceMeters(point.latitude!, point.longitude!, other.latitude, other.longitude) > 50);
}

export function convertFoodWasteRows(rows: Row[], existing: ExistingLocation[] = []) {
  const quality = emptyQuality(rows.length);
  const identity = (row: Row) => JSON.stringify([normalizeTaipeiDistrict(clean(row.行政區)), clean(row.分隊), normalizeIdentity(clean(row.地址)), clean(row.時間), clean(row.備註), coordinateIdentity(row)]);
  const records = uniqueRows(rows, quality, identity).map((sourceFields): FoodWastePoint => {
    const districtName = normalizeTaipeiDistrict(clean(sourceFields.行政區));
    const address = clean(sourceFields.地址), teamName = clean(sourceFields.分隊), hoursRaw = clean(sourceFields.時間), note = clean(sourceFields.備註);
    const point = expansionCoordinates(sourceFields.經度, sourceFields.緯度);
    if (point.longitude === null) quality.invalidCoordinateRows++;
    if (!districtName || !address || !hoursRaw) quality.missingRequiredRows++;
    // A matching address links evidence; it never overwrites another source's coordinates or service schedule.
    const related = existing.filter(other => normalizeIdentity(other.district ?? other.districtName ?? '') === normalizeIdentity(districtName)
      && address && normalizeIdentity(other.address ?? '') === normalizeIdentity(address));
    if (related.length) quality.relatedExistingRows++;
    const relatedLocationConflict = coordinateConflict(point, related);
    if (relatedLocationConflict) quality.conflictingRows++;
    return { id: id('food-waste', identity(sourceFields)), districtName, teamName, address, hoursRaw, note,
      collectionDays: [3, 7], ...point, relatedTimedPointIds: related.map(other => other.id).sort(), relatedLocationConflict, sourceFields };
  });
  quality.records = records.length;
  return { records, quality };
}

export function convertOutdoorSportsRows(rows: Row[], pools: ExistingLocation[] = [], schools: ExistingLocation[] = []) {
  const quality = emptyQuality(rows.length);
  const identity = (row: Row) => JSON.stringify([normalizeTaipeiDistrict(clean(row.行政區)), normalizeIdentity(clean(row.場地)), clean(row.類別), coordinateIdentity(row)]);
  const records = uniqueRows(rows, quality, identity).map((sourceFields): OutdoorSportsRecord => {
    const districtName = normalizeTaipeiDistrict(clean(sourceFields.行政區));
    const venueName = clean(sourceFields.場地), categoryRaw = clean(sourceFields.類別);
    const point = expansionCoordinates(sourceFields.經度, sourceFields.緯度);
    if (point.longitude === null) quality.invalidCoordinateRows++;
    if (!districtName || !venueName || !categoryRaw) quality.missingRequiredRows++;
    const sameDistrict = (other: ExistingLocation) => (other.districtName ?? other.district) === districtName;
    const relatedPools = /游泳池/.test(categoryRaw) ? pools.filter(other => sameDistrict(other)
      && normalizeIdentity((other.venueName ?? '').replace(/游泳池$/, '')) === normalizeIdentity(venueName)) : [];
    const relatedSchools = schools.filter(other => sameDistrict(other) && normalizeIdentity(other.schoolName ?? '') === normalizeIdentity(venueName));
    if (relatedPools.length || relatedSchools.length) quality.relatedExistingRows++;
    const relatedLocationConflict = coordinateConflict(point, [...relatedPools, ...relatedSchools]);
    if (relatedLocationConflict) quality.conflictingRows++;
    // Only remove a terminal court identifier. Distinct courts at one venue or coordinate remain distinct source records.
    const sport = categoryRaw.replace(/[A-Z\d]+$/, '').trim();
    return { id: id('sports', identity(sourceFields)), districtName, venueName, categoryRaw, sport, ...point,
      relatedPoolIds: relatedPools.map(other => other.id).sort(), relatedSchoolIds: relatedSchools.map(other => other.id).sort(), relatedLocationConflict, sourceFields };
  });
  quality.records = records.length;
  return { records, quality };
}

export function parseCollectionDays(raw: string): number[] {
  if (/不可回收/.test(raw) || !/星期|週|周/.test(raw)) return [];
  const days: Record<string, number> = { 一: 1, 二: 2, 三: 3, 四: 4, 五: 5, 六: 6, 日: 7, 天: 7 };
  // Accept explicit lists only; an unfamiliar range is kept as raw text, never guessed into a schedule.
  if (/[至到~～-]/.test(raw)) return [];
  const list = raw.replace(/星期|週|周/g, '').trim();
  if (!/^[一二三四五六日天、，,\s]+(?:回收)?$/.test(list)) return [];
  return [...new Set([...list].filter(character => character in days).map(character => days[character]))].sort((a, b) => a - b);
}

export function convertRecyclingGuideRows(rows: Row[]) {
  const quality = emptyQuality(rows.length);
  const identity = (row: Row) => JSON.stringify([row.大類別, row.子類別, row.說明, row.回收時間].map(clean));
  const records = uniqueRows(rows, quality, identity).map((sourceFields): RecyclingGuideRecord => {
    const category = clean(sourceFields.大類別), subcategory = clean(sourceFields.子類別), description = clean(sourceFields.說明), collectionTimeRaw = clean(sourceFields.回收時間);
    if (!category || !subcategory || !description) quality.missingRequiredRows++;
    return { id: id('recycling-guide', identity(sourceFields)), category, subcategory, description, collectionTimeRaw, collectionDays: parseCollectionDays(collectionTimeRaw), sourceFields };
  });
  quality.records = records.length;
  return { records, quality };
}

export function parseWastePeriod(raw: string): { year: number; month: number } | null {
  const match = raw.normalize('NFKC').trim().match(/^(\d{2,4})\s*(?:年\s*|[-/])(\d{1,2})\s*月?$/);
  if (!match) return null;
  const rawYear = Number(match[1]), month = Number(match[2]), year = rawYear < 1911 ? rawYear + 1911 : rawYear;
  return year >= 1912 && year <= 2200 && month >= 1 && month <= 12 ? { year, month } : null;
}

export function parseWasteNumber(raw: unknown): number | null {
  const text = clean(raw);
  if (!/^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d+)?$/.test(text)) return null;
  const value = Number(text.replace(/,/g, ''));
  return Number.isFinite(value) ? value : null;
}

export const wasteMetricColumns: Record<WasteMetric, string> = {
  garbageTons: '一般垃圾/全月清運量[公噸]', dailyGarbageTons: '一般垃圾/每日清運量[公噸]', recyclingTons: '資源回收量[公噸]',
  foodWasteTons: '廚餘回收再利用量[公噸]', bulkyWasteTons: '巨大垃圾回收再利用量[公噸]',
};

export function convertMonthlyWasteRows(rows: Row[]) {
  const quality = emptyQuality(rows.length), periods = new Map<string, string>();
  const records: MonthlyWasteRecord[] = [];
  for (const sourceFields of rows) {
    const periodRaw = clean(sourceFields.統計期), period = parseWastePeriod(periodRaw);
    if (!period) throw new Error(`Invalid monthly source period: ${periodRaw}`);
    const key = `${period.year}-${String(period.month).padStart(2, '0')}`, sourceIdentity = canonical(sourceFields);
    if (periods.has(key)) {
      if (periods.get(key) !== sourceIdentity) throw new Error(`Conflicting rows for monthly period ${key}; source review required`);
      quality.duplicateRows++;
      continue;
    }
    periods.set(key, sourceIdentity);
    const metrics = Object.fromEntries(Object.entries(wasteMetricColumns).map(([metric, column]) => [metric, parseWasteNumber(sourceFields[column])])) as Record<WasteMetric, number | null>;
    quality.missingMetricValues += Object.values(metrics).filter(value => value === null).length;
    // Keep the complete official response in the hash-bound raw archive; publish only this module's waste-volume fields.
    const wasteSourceFields = Object.fromEntries(['統計期', ...Object.values(wasteMetricColumns)].map(column => [column, sourceFields[column] ?? '']));
    records.push({ id: `monthly-waste-${key}`, ...period, periodRaw, metrics, sourceFields: wasteSourceFields });
  }
  records.sort((a, b) => a.year - b.year || a.month - b.month);
  quality.records = records.length;
  return { records, quality };
}

export async function convertAmenityExpansion(rawDirectory = resolve('data/raw/amenity-expansion'), outputDirectory = resolve('public/data/amenity-expansion')) {
  const manifest: ExpansionManifest = JSON.parse(await readFile(join(rawDirectory, 'sources.json'), 'utf8'));
  if (!Array.isArray(manifest.sources) || manifest.sources.length !== expansionSources.length
    || new Set(manifest.sources.map(source => source.kind)).size !== expansionSources.length
    || manifest.sources.some(source => !expansionSources.some(definition => definition.kind === source.kind))) {
    throw new Error('Source manifest must contain exactly the four distinct reviewed datasets');
  }
  const readExisting = async (path: string): Promise<ExistingLocation[]> => JSON.parse(await readFile(resolve(path), 'utf8'));
  const [timed, pools, schools] = await Promise.all([
    readExisting('public/data/timed-collection-points.json'), readExisting('public/data/public-private-swimming-pools/records.json'), readExisting('public/data/public-school-sports-venues/records.json'),
  ]);
  const outputs: Array<{ name: string; data: unknown }> = [];
  for (const definition of expansionSources) {
    const archived = manifest.sources.find(source => source.kind === definition.kind);
    if (!archived || archived.datasetId !== definition.datasetId || archived.resourceId !== definition.resourceId || basename(archived.filename) !== archived.filename || !/^[a-z-]+-[a-f0-9]{16}\.csv$/.test(archived.filename)) throw new Error('Source manifest identity or path invalid');
    const bytes = await readFile(join(rawDirectory, archived.filename));
    if (bytes.length !== archived.bytes || hash(bytes) !== archived.sha256) throw new Error(`Source hash mismatch: ${definition.kind}`);
    const rows = parseExpansionCsv(bytes, archived.encoding, definition.requiredHeaders);
    const converted = definition.kind === 'food-waste' ? convertFoodWasteRows(rows, timed)
      : definition.kind === 'sports' ? convertOutdoorSportsRows(rows, pools, schools)
      : definition.kind === 'recycling-guide' ? convertRecyclingGuideRows(rows) : convertMonthlyWasteRows(rows);
    const { kind: _kind, filename: _filename, bytes: _bytes, ...source } = archived;
    outputs.push({ name: `${definition.kind}.json`, data: { source, ...converted } });
  }
  await mkdir(outputDirectory, { recursive: true });
  for (const output of outputs) await writeFile(join(outputDirectory, output.name), `${JSON.stringify(output.data, null, 2)}\n`);
  return outputs;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const outputs = await convertAmenityExpansion(process.argv[2] ? resolve(process.argv[2]) : undefined, process.argv[3] ? resolve(process.argv[3]) : undefined);
  console.log(`Converted ${outputs.length} amenity expansion datasets; existing facilities and policy sources retained.`);
}
