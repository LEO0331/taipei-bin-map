import { createHash } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import type { ExpansionSource } from '../src/types/amenityExpansion';
import { expansionSources } from './amenityExpansionSources';
import { parseExpansionCsv } from './convertAmenityExpansion';
import { readBoundedResponse } from './readBoundedResponse';

interface CatalogueResource {
  rid: string;
  url: string;
  encoding: string;
  file_format: string;
  last_modified: string;
}
interface Catalogue {
  pid: string;
  title: string;
  metadata_changed: string;
  coverage_temporal_start: string;
  coverage_temporal_end: string;
  resources: CatalogueResource[];
}
export interface ExpansionManifestSource extends ExpansionSource {
  kind: string;
  filename: string;
  bytes: number;
}
export interface ExpansionManifest { sources: ExpansionManifestSource[] }

/** Decode the portal's reference table as JSON only; never evaluate page scripts. */
export function parseExpansionCatalogue(html: string): Catalogue {
  const match = html.match(/<script[^>]*id="__NUXT_DATA__"[^>]*>([\s\S]*?)<\/script>/);
  if (!match) throw new Error('Official catalogue has no Nuxt JSON data');
  const table: unknown[] = JSON.parse(match[1]);
  if (!Array.isArray(table)) throw new Error('Invalid catalogue reference table');
  const decode = (index: number, depth = 0): unknown => {
    if (index < 0) return null;
    if (depth > 80 || index >= table.length) throw new Error('Invalid catalogue reference');
    const value = table[index];
    if (Array.isArray(value)) return value.map(item => typeof item === 'number' ? decode(item, depth + 1) : item);
    if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, typeof item === 'number' ? decode(item, depth + 1) : item]));
    return value;
  };
  const index = table.findIndex(value => value && !Array.isArray(value) && typeof value === 'object' && 'pid' in value && 'resources' in value);
  if (index < 0) throw new Error('Official catalogue dataset payload missing');
  const result = decode(index) as Catalogue;
  if (!Array.isArray(result.resources)) throw new Error('Official catalogue resources missing');
  return result;
}

export function validateExpansionDownloadUrl(raw: string): string {
  const url = new URL(raw, 'https://data.taipei');
  if (url.protocol !== 'https:' || !['data.taipei', 'tsis.dbas.gov.taipei'].includes(url.hostname) || url.username || url.password || url.port) {
    throw new Error('Unexpected official download URL; review required');
  }
  return url.href;
}

export async function fetchAmenityExpansion(rawDirectory = resolve('data/raw/amenity-expansion'), fetcher: typeof fetch = fetch) {
  const sources: ExpansionManifestSource[] = [];
  const pending: Array<{ filename: string; bytes: Buffer }> = [];
  for (const definition of expansionSources) {
    const datasetUrl = `https://data.taipei/dataset/detail?id=${definition.datasetId}`;
    const catalogueResponse = await fetcher(datasetUrl, { signal: AbortSignal.timeout(30_000) });
    if (!catalogueResponse.ok) throw new Error(`${definition.kind} catalogue HTTP ${catalogueResponse.status}`);
    const catalogueBytes = await readBoundedResponse(catalogueResponse, 5_000_000, 'Catalogue exceeds limit', 1);
    const catalogue = parseExpansionCatalogue(catalogueBytes.toString('utf8'));
    if (catalogue.pid !== definition.datasetId) throw new Error('Official dataset identity changed');
    const resource = catalogue.resources.find(item => item.rid === definition.resourceId);
    if (!resource || resource.file_format?.toUpperCase() !== 'CSV') throw new Error('Reviewed CSV resource missing');
    const encoding = String(resource.encoding || '').toLowerCase();
    if (!['utf-8', 'utf8', 'big5', 'cp950'].includes(encoding)) throw new Error(`Unsupported CSV encoding: ${encoding}`);
    const downloadUrl = validateExpansionDownloadUrl(resource.url);
    const response = await fetcher(downloadUrl, { signal: AbortSignal.timeout(30_000) });
    if (!response.ok) throw new Error(`${definition.kind} CSV HTTP ${response.status}`);
    if (response.url) validateExpansionDownloadUrl(response.url);
    const bytes = await readBoundedResponse(response, 5_000_000, 'CSV exceeds limit', 1);
    parseExpansionCsv(bytes, encoding, definition.requiredHeaders);
    const sha256 = createHash('sha256').update(bytes).digest('hex');
    const filename = `${definition.kind}-${sha256.slice(0, 16)}.csv`;
    pending.push({ filename, bytes });
    // Preserve original catalogue bytes separately; resource and metadata timestamps are distinct.
    pending.push({ filename: `${definition.kind}-catalogue-${createHash('sha256').update(catalogueBytes).digest('hex').slice(0, 16)}.html`, bytes: catalogueBytes });
    sources.push({
      kind: definition.kind, title: catalogue.title, datasetId: definition.datasetId, resourceId: definition.resourceId,
      datasetUrl, downloadUrl, resourceUpdatedAt: resource.last_modified || null, metadataUpdatedAt: catalogue.metadata_changed || null,
      coverageStart: catalogue.coverage_temporal_start || null, coverageEnd: catalogue.coverage_temporal_end || null,
      fetchedAt: new Date().toISOString(), encoding: resource.encoding, sha256, filename, bytes: bytes.length,
    });
  }
  // All four responses must validate before changing the current manifest. Previous revision files remain available.
  await mkdir(rawDirectory, { recursive: true });
  for (const item of pending) await writeFile(join(rawDirectory, item.filename), item.bytes);
  await writeFile(join(rawDirectory, 'sources.json'), `${JSON.stringify({ sources }, null, 2)}\n`);
  return sources;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const sources = await fetchAmenityExpansion(process.argv[2] ? resolve(process.argv[2]) : undefined);
  console.log(`Fetched ${sources.length} official amenity-expansion sources; no browser data changed.`);
}
