import { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import type { Language } from '../types';
import type {
  ExpansionDataset, ExpansionKind, ExpansionQuality, ExpansionSource, FoodWastePoint,
  MonthlyWasteRecord, OutdoorSportsRecord, RecyclingGuideRecord, WasteMetric,
} from '../types/amenityExpansion';
import { serializeCsv } from '../lib/serializeCsv';
import '../styles/amenityExpansion.css';

export type AmenityExpansionKind = ExpansionKind;
const ExpansionMap = lazy(() => import('./AmenityExpansionMap').then(module => ({ default: module.AmenityExpansionMap })));
const PAGE_SIZE = 24;
const MAP_LIMIT = 500;
const numberText = (value: number) => value.toLocaleString('en-US', { maximumFractionDigits: 2 });
const dateText = (value: string | null | undefined) => value?.slice(0, 10) || '—';
const dayText = (day: number, zh: boolean) => (zh
  ? ['星期一', '星期二', '星期三', '星期四', '星期五', '星期六', '星期日']
  : ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'])[day - 1];

function downloadRows(name: string, rows: unknown[][]) {
  const url = URL.createObjectURL(new Blob([serializeCsv(rows)], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = `taipei-${name}.csv`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function useDataset<T>(kind: AmenityExpansionKind) {
  const [dataset, setDataset] = useState<ExpansionDataset<T> | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    setDataset(null);
    setFailed(false);
    fetch(`${import.meta.env.BASE_URL}data/amenity-expansion/${kind}.json`, { signal: controller.signal })
      .then(response => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json();
      })
      .then((value: ExpansionDataset<T>) => {
        if (!Array.isArray(value.records) || !value.source || !value.quality) throw new Error('Invalid dataset');
        if (!controller.signal.aborted) setDataset(value);
      })
      .catch(() => { if (!controller.signal.aborted) setFailed(true); });
    return () => controller.abort();
  }, [kind, attempt]);
  return { dataset, failed, retry: () => setAttempt(value => value + 1) };
}

function DataState({ failed, retry, zh }: { failed: boolean; retry: () => void; zh: boolean }) {
  return failed ? <div className="expansion-empty" role="alert">
    <p>{zh ? '無法載入資料，請重試。' : 'Data could not be loaded. Please try again.'}</p>
    <button type="button" onClick={retry}>{zh ? '重試' : 'Retry'}</button>
  </div> : <p role="status">{zh ? '載入資料中…' : 'Loading data…'}</p>;
}

function SourceDetails({ source, quality, zh }: { source: ExpansionSource; quality: ExpansionQuality; zh: boolean }) {
  const qualityLabels: Record<string, string> = {
    sourceRows: zh ? '原始資料列' : 'Source rows', records: zh ? '保留紀錄' : 'Retained records',
    duplicateRows: zh ? '重複資料列' : 'Duplicate rows', invalidCoordinateRows: zh ? '座標未通過檢核' : 'Invalid coordinate rows',
    missingRequiredRows: zh ? '缺少必要欄位' : 'Missing required values', relatedExistingRows: zh ? '與現有來源有關聯' : 'Related existing records',
    conflictingRows: zh ? '來源位置或數值差異' : 'Conflicting source values',
    missingMetricValues: zh ? '未提供的指標數值' : 'Missing measure values',
  };
  return <details className="expansion-source">
    <summary>{zh ? '資料來源與品質' : 'Source and data quality'}</summary>
    <p><a href={source.datasetUrl} target="_blank" rel="noreferrer">{source.title}</a></p>
    <dl className="expansion-source-dates">
      <div><dt>{zh ? '檔案更新' : 'File updated'}</dt><dd>{dateText(source.resourceUpdatedAt)}</dd></div>
      <div><dt>{zh ? '詮釋資料更新' : 'Metadata updated'}</dt><dd>{dateText(source.metadataUpdatedAt)}</dd></div>
      <div><dt>{zh ? '收錄截止' : 'Coverage through'}</dt><dd>{dateText(source.coverageEnd)}</dd></div>
      <div><dt>{zh ? '取得日期' : 'Retrieved'}</dt><dd>{dateText(source.fetchedAt)}</dd></div>
    </dl>
    <p>{zh ? '詮釋資料更新不表示檔案內容已更新。所有資料均為離線快照。' : 'A metadata update does not establish a file-content update. All records are static snapshots.'}</p>
    <dl className="expansion-source-dates">{Object.entries(qualityLabels).map(([key, label]) => <div key={key}>
      <dt>{label}</dt><dd>{quality[key as keyof ExpansionQuality] ?? '—'}</dd>
    </div>)}</dl>
  </details>;
}

function Pagination({ page, pages, onPage, zh }: { page: number; pages: number; onPage: (page: number) => void; zh: boolean }) {
  return <nav className="expansion-pagination" aria-label={zh ? '結果分頁' : 'Result pages'}>
    <button type="button" disabled={page <= 1} onClick={() => onPage(page - 1)}>{zh ? '上一頁' : 'Previous'}</button>
    <span>{page} / {pages}</span>
    <button type="button" disabled={page >= pages} onClick={() => onPage(page + 1)}>{zh ? '下一頁' : 'Next'}</button>
  </nav>;
}

type LocationRecord = FoodWastePoint | OutdoorSportsRecord;
const isFoodPoint = (record: LocationRecord): record is FoodWastePoint => 'teamName' in record;
const locationName = (record: LocationRecord) => isFoodPoint(record) ? record.teamName : record.venueName;
const hasCoordinates = (record: LocationRecord) => record.latitude !== null && record.longitude !== null;

function ExistingRelations({ record, zh }: { record: LocationRecord; zh: boolean }) {
  const links = isFoodPoint(record)
    ? (record.relatedTimedPointIds.length ? [{ href: '#/', label: zh ? '現有垃圾收受點圖層' : 'Existing collection-point layer' }] : [])
    : [
      ...(record.relatedPoolIds.length ? [{ href: '#/swimming-pools', label: zh ? '現有游泳池目錄' : 'Existing swimming-pool directory' }] : []),
      ...(record.relatedSchoolIds.length ? [{ href: '#/public-school-sports-venues', label: zh ? '現有校園場地目錄' : 'Existing school-venue directory' }] : []),
    ];
  if (!links.length) return null;
  return <aside className="expansion-relation">
    <p>{zh ? '其他來源亦有相關紀錄；本頁呈現來源紀錄，未新增至共用地圖或合計為獨立設施。' : 'Another source has a related record. This page presents source records without adding another shared-map facility or counting them as distinct places.'}</p>
    {links.map(link => <a href={link.href} key={link.href}>{link.label}</a>)}
    {record.relatedLocationConflict && <p className="expansion-caution">{zh ? '相關來源的座標不一致，請依原始地址與現場資訊確認位置。' : 'Coordinates differ between related sources. Check the original address and on-site information.'}</p>}
  </aside>;
}

function LocationDashboard({ kind, language }: { kind: 'food-waste' | 'sports'; language: Language }) {
  const zh = language === 'zh';
  const { dataset, failed, retry } = useDataset<LocationRecord>(kind);
  const [query, setQuery] = useState('');
  const [district, setDistrict] = useState('');
  const [sport, setSport] = useState('');
  const [view, setView] = useState<'list' | 'map'>('list');
  const [page, setPage] = useState(1);
  const districts = useMemo(() => [...new Set(dataset?.records.map(record => record.districtName).filter(Boolean) ?? [])].sort(), [dataset]);
  const sports = useMemo(() => [...new Set(dataset?.records.filter((record): record is OutdoorSportsRecord => !isFoodPoint(record)).map(record => record.sport) ?? [])].sort(), [dataset]);
  const rows = useMemo(() => {
    const text = query.trim().toLocaleLowerCase();
    return (dataset?.records ?? []).filter(record => (!district || district === record.districtName)
      && (!sport || (!isFoodPoint(record) && sport === record.sport))
      && (!text || [locationName(record), record.districtName,
        ...(isFoodPoint(record) ? [record.address, record.hoursRaw, record.note] : [record.categoryRaw, record.sport]),
      ].join(' ').toLocaleLowerCase().includes(text)));
  }, [dataset, district, query, sport]);
  const pages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  const currentPage = Math.min(page, pages);
  const pageRows = rows.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  const coordinateRows = rows.filter(hasCoordinates);
  const mapPoints = coordinateRows.slice(0, MAP_LIMIT).map(record => ({
    id: record.id, name: locationName(record), latitude: record.latitude!, longitude: record.longitude!,
    detail: isFoodPoint(record) ? `${record.address} · ${record.hoursRaw}` : `${record.districtName} · ${record.categoryRaw}`,
  }));
  const reset = () => { setQuery(''); setDistrict(''); setSport(''); setPage(1); };
  const exportCsv = () => downloadRows(kind, kind === 'food-waste'
    ? [[zh ? '分隊' : 'Team', zh ? '行政區' : 'District', zh ? '地址' : 'Address', zh ? '服務日' : 'Service days', zh ? '時間（原文）' : 'Hours (source)', zh ? '備註' : 'Notes', zh ? '經度' : 'Longitude', zh ? '緯度' : 'Latitude', zh ? '來源' : 'Source'],
      ...rows.filter(isFoodPoint).map(record => [record.teamName, record.districtName, record.address, record.collectionDays.map(day => dayText(day, zh)).join(' / '), record.hoursRaw, record.note, record.longitude, record.latitude, dataset!.source.datasetUrl])]
    : [[zh ? '場地' : 'Venue', zh ? '行政區' : 'District', zh ? '類別（原文）' : 'Category (source)', zh ? '經度' : 'Longitude', zh ? '緯度' : 'Latitude', zh ? '來源' : 'Source'],
      ...rows.filter((record): record is OutdoorSportsRecord => !isFoodPoint(record)).map(record => [record.venueName, record.districtName, record.categoryRaw, record.longitude, record.latitude, dataset!.source.datasetUrl])]);

  if (!dataset) return <DataState failed={failed} retry={retry} zh={zh} />;
  return <>
    <p className="expansion-intro">{kind === 'food-waste'
      ? (zh ? '週三、週日的廚餘專用收受服務，依來源列示的時間前往。' : 'Food-waste-only collection on Wednesdays and Sundays. Follow the hours recorded by the source.')
      : (zh ? '依行政區與來源運動類別，尋找河濱及市區公園場地。' : 'Find riverside and city-park facilities by district and source-listed sport type.')}</p>
    <div className="expansion-filters">
      <label>{zh ? '搜尋' : 'Search'}<input type="search" value={query} placeholder={zh ? '名稱、地點或來源文字' : 'Name, place, or source text'} onChange={event => { setQuery(event.target.value); setPage(1); }} /></label>
      <label>{zh ? '行政區' : 'District'}<select value={district} onChange={event => { setDistrict(event.target.value); setPage(1); }}><option value="">{zh ? '全部行政區' : 'All districts'}</option>{districts.map(value => <option key={value}>{value}</option>)}</select></label>
      {kind === 'sports' && <label>{zh ? '運動類別' : 'Sport type'}<select value={sport} onChange={event => { setSport(event.target.value); setPage(1); }}><option value="">{zh ? '全部類別' : 'All types'}</option>{sports.map(value => <option key={value}>{value}</option>)}</select></label>}
      <button type="button" onClick={reset}>{zh ? '清除篩選' : 'Clear filters'}</button>
      <button type="button" onClick={exportCsv} disabled={!rows.length}>{zh ? '下載篩選 CSV' : 'Download filtered CSV'}</button>
    </div>
    <div className="expansion-results-heading">
      <p role="status">{zh ? `符合 ${rows.length} 筆來源紀錄` : `${rows.length} matching source records`}</p>
      <nav className="module-view-tabs" aria-label={zh ? '顯示方式' : 'Display view'}>{(['list', 'map'] as const).map(value => <button type="button" key={value} className={view === value ? 'active' : ''} aria-pressed={view === value} onClick={() => setView(value)}>{value === 'list' ? (zh ? '清單' : 'List') : (zh ? '地圖' : 'Map')}</button>)}</nav>
    </div>
    {!rows.length && <p className="expansion-empty">{zh ? '沒有符合條件的紀錄。' : 'No records match these filters.'}</p>}
    {view === 'list' && <>
      <div className="expansion-records">{pageRows.map(record => <article className="expansion-record" key={record.id}>
        <p className="expansion-eyebrow">{record.districtName || (zh ? '行政區未提供' : 'District not supplied')}</p>
        <h3>{locationName(record)}</h3>
        {isFoodPoint(record) ? <><p>{record.address}</p><dl><div><dt>{zh ? '服務日' : 'Service days'}</dt><dd>{record.collectionDays.map(day => dayText(day, zh)).join(zh ? '、' : ', ') || (zh ? '未提供' : 'Not supplied')}</dd></div><div><dt>{zh ? '時間（原文）' : 'Hours (source)'}</dt><dd>{record.hoursRaw || '—'}</dd></div></dl>{record.note && <p>{record.note}</p>}</>
          : <p className="expansion-category">{record.categoryRaw}</p>}
        {!hasCoordinates(record) && <p>{zh ? '未提供有效官方座標；仍保留目錄紀錄。' : 'No valid official coordinates; the directory record is retained.'}</p>}
        <ExistingRelations record={record} zh={zh} />
      </article>)}</div>
      {rows.length > PAGE_SIZE && <Pagination page={currentPage} pages={pages} onPage={setPage} zh={zh} />}
    </>}
    {view === 'map' && rows.length > 0 && <>
      {mapPoints.length ? <Suspense fallback={<p role="status">{zh ? '載入地圖中…' : 'Loading map…'}</p>}><ExpansionMap points={mapPoints} language={language} /></Suspense> : <p className="expansion-empty">{zh ? '符合紀錄沒有有效座標，請切換清單。' : 'Matching records have no valid coordinates. Use the list.'}</p>}
      <p className="expansion-map-note">{zh ? `顯示 ${mapPoints.length} / ${coordinateRows.length} 筆有效座標紀錄${coordinateRows.length > MAP_LIMIT ? '；請縮小篩選範圍以查看其他紀錄' : ''}。同址場地可能重疊，請參考清單。` : `Showing ${mapPoints.length} of ${coordinateRows.length} records with valid coordinates${coordinateRows.length > MAP_LIMIT ? '; narrow the filters to see other records' : ''}. Facilities at the same location may overlap; refer to the list.`}</p>
    </>}
    <p className="expansion-boundary">{kind === 'food-waste'
      ? (zh ? '本頁是來源時段快照，不保證目前收受、假日服務或現場可用。一般垃圾及其他資源物請查詢既有收受點。' : 'Source hours are a snapshot and do not guarantee current acceptance, holiday service, or on-site availability. Use the existing collection points for general garbage and other recycling.')
      : (zh ? '來源紀錄可能包含同場館的多面球場，筆數不等於獨立場館數。資料不代表即時開放、空場、預約成功或免費使用。' : 'Several records may be courts at the same venue; record counts are not unique venue counts. Records do not establish current opening, availability, successful booking, or free use.')}</p>
    <SourceDetails source={dataset.source} quality={dataset.quality} zh={zh} />
  </>;
}

function RecyclingGuide({ language }: { language: Language }) {
  const zh = language === 'zh';
  const { dataset, failed, retry } = useDataset<RecyclingGuideRecord>('recycling-guide');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [day, setDay] = useState('');
  const categories = useMemo(() => [...new Set(dataset?.records.map(record => record.category) ?? [])], [dataset]);
  const rows = useMemo(() => (dataset?.records ?? []).filter(record => (!category || record.category === category)
    && (!day || record.collectionDays.includes(Number(day)))
    && (!query.trim() || [record.category, record.subcategory, record.description, record.collectionTimeRaw].join(' ').toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()))), [dataset, query, category, day]);
  if (!dataset) return <DataState failed={failed} retry={retry} zh={zh} />;
  return <>
    <p className="expansion-intro">{zh ? '搜尋物品名稱，查看來源列示的分類說明與回收日。' : 'Search an item to check the source classification and collection days.'}</p>
    <div className="expansion-filters">
      <label>{zh ? '搜尋' : 'Search'}<input type="search" value={query} placeholder={zh ? '例如：電池、紙袋、保麗龍' : 'Search original Chinese item names'} onChange={event => setQuery(event.target.value)} /></label>
      <label>{zh ? '分類' : 'Category'}<select value={category} onChange={event => setCategory(event.target.value)}><option value="">{zh ? '全部分類' : 'All categories'}</option>{categories.map(value => <option key={value}>{value}</option>)}</select></label>
      <label>{zh ? '回收日' : 'Collection day'}<select value={day} onChange={event => setDay(event.target.value)}><option value="">{zh ? '全部／未指定' : 'All / unspecified'}</option>{Array.from({ length: 7 }, (_, index) => index + 1).map(value => <option key={value} value={value}>{dayText(value, zh)}</option>)}</select></label>
      <button type="button" onClick={() => { setQuery(''); setCategory(''); setDay(''); }}>{zh ? '清除篩選' : 'Clear filters'}</button>
      <button type="button" disabled={!rows.length} onClick={() => downloadRows('recycling-guide', [
        [zh ? '分類' : 'Category', zh ? '子分類' : 'Subcategory', zh ? '說明（原文）' : 'Description (source)', zh ? '回收時間（原文）' : 'Collection time (source)', zh ? '來源' : 'Source'],
        ...rows.map(record => [record.category, record.subcategory, record.description, record.collectionTimeRaw, dataset.source.datasetUrl]),
      ])}>{zh ? '下載篩選 CSV' : 'Download filtered CSV'}</button>
    </div>
    <p role="status">{zh ? `符合 ${rows.length} 筆分類紀錄` : `${rows.length} matching classification records`}</p>
    {!rows.length && <p className="expansion-empty">{zh ? '沒有符合條件的紀錄。' : 'No records match these filters.'}</p>}
    <div className="expansion-guide-records">{rows.map(record => <article className="expansion-record" key={record.id}>
      <p className="expansion-eyebrow">{record.category}</p><h3>{record.subcategory}</h3>
      <p className="expansion-source-text">{record.description}</p>
      <p className="expansion-schedule"><strong>{zh ? '回收時間（原文）' : 'Collection time (source)'}</strong><span>{record.collectionTimeRaw || (zh ? '未提供' : 'Not supplied')}</span></p>
    </article>)}</div>
    <p className="expansion-boundary">{zh ? '物品說明保留來源中文。未列出的物品與未指定的回收日需向清潔隊確認；篩選結果不代表特定收受點接受所有物品。' : 'Item descriptions retain the original Chinese. Confirm unlisted items and unspecified collection days with the cleaning team. Filter results do not establish acceptance at every collection point.'}</p>
    <SourceDetails source={dataset.source} quality={dataset.quality} zh={zh} />
  </>;
}

const metricLabels = (zh: boolean): Record<WasteMetric, string> => ({
  garbageTons: zh ? '一般垃圾清運量' : 'Garbage collected', dailyGarbageTons: zh ? '每日垃圾清運量' : 'Daily garbage collected',
  recyclingTons: zh ? '資源回收量' : 'Recycling', foodWasteTons: zh ? '廚餘回收再利用量' : 'Food waste reused',
  bulkyWasteTons: zh ? '巨大垃圾回收再利用量' : 'Bulky waste reused',
});
const metricKeys: WasteMetric[] = ['garbageTons', 'dailyGarbageTons', 'recyclingTons', 'foodWasteTons', 'bulkyWasteTons'];

function MonthlyWaste({ language }: { language: Language }) {
  const zh = language === 'zh';
  const { dataset, failed, retry } = useDataset<MonthlyWasteRecord>('monthly-waste');
  const [selectedYear, setSelectedYear] = useState('');
  const [metric, setMetric] = useState<WasteMetric>('garbageTons');
  const years = useMemo(() => [...new Set(dataset?.records.map(record => record.year) ?? [])].sort((a, b) => b - a), [dataset]);
  const year = selectedYear || String(years[0] ?? '');
  const rows = useMemo(() => (dataset?.records ?? []).filter(record => record.year === Number(year)).sort((a, b) => a.month - b.month), [dataset, year]);
  const observed = rows.map(record => record.metrics[metric]).filter((value): value is number => typeof value === 'number' && Number.isFinite(value));
  const daily = metric === 'dailyGarbageTons';
  const unit = daily ? (zh ? '公噸／日' : 'tonnes/day') : (zh ? '公噸' : 'tonnes');
  const total = observed.reduce((sum, value) => sum + value, 0);
  const summary = observed.length ? (daily ? total / observed.length : total) : null;
  const max = Math.max(...observed, 1);
  const labels = metricLabels(zh);
  if (!dataset) return <DataState failed={failed} retry={retry} zh={zh} />;
  return <>
    <p className="expansion-intro">{zh ? '全市逐月廢棄物清運與回收再利用紀錄。此來源與既有各行政區回收量分開呈現，不相加。' : 'Citywide monthly waste collection and reuse records. This source is shown separately from existing district recycling totals and is not added to them.'}</p>
    <div className="expansion-filters">
      <label>{zh ? '年度' : 'Year'}<select value={year} onChange={event => setSelectedYear(event.target.value)}>{years.map(value => <option key={value}>{value}</option>)}</select></label>
      <label>{zh ? '指標' : 'Measure'}<select value={metric} onChange={event => setMetric(event.target.value as WasteMetric)}>{metricKeys.map(value => <option key={value} value={value}>{labels[value]}</option>)}</select></label>
      <button type="button" onClick={() => { setSelectedYear(''); setMetric('garbageTons'); }}>{zh ? '清除篩選' : 'Clear filters'}</button>
      <button type="button" disabled={!rows.length} onClick={() => downloadRows('monthly-waste', [
        [zh ? '年度' : 'Year', zh ? '月份' : 'Month', ...metricKeys.map(value => `${labels[value]} (${value === 'dailyGarbageTons' ? (zh ? '公噸／日' : 'tonnes/day') : (zh ? '公噸／月' : 'tonnes/month')})`), zh ? '來源' : 'Source'],
        ...rows.map(record => [record.year, record.month, ...metricKeys.map(value => record.metrics[value]), dataset.source.datasetUrl]),
      ])}>{zh ? '下載篩選 CSV' : 'Download filtered CSV'}</button>
    </div>
    <div className="dashboard-cards expansion-metrics">
      <article><span>{daily ? (zh ? '有紀錄月份的日均量平均' : 'Mean of recorded monthly daily averages') : (zh ? '有紀錄月份合計' : 'Total for recorded months')}</span><strong>{summary === null ? '—' : numberText(summary)}</strong><span>{unit}</span></article>
      <article><span>{zh ? '有數值月份' : 'Months with values'}</span><strong>{observed.length} / 12</strong><span>{year}</span></article>
      <article><span>{zh ? '收錄截止' : 'Coverage through'}</span><strong>{dateText(dataset.source.coverageEnd)}</strong><span>{zh ? '非即時資料' : 'Static snapshot'}</span></article>
    </div>
    <p role="status">{zh ? `${year} 年：${rows.length} 筆月份紀錄，${observed.length} 個月有此指標數值。` : `${year}: ${rows.length} monthly records; ${observed.length} months have values for this measure.`}</p>
    {daily && <p className="expansion-boundary">{zh ? '每日清運量的單位為公噸／日。摘要為各有紀錄月份日均量的算術平均，不是全年每日加權平均或年度總量。' : 'Daily collection is measured in tonnes/day. The summary is the arithmetic mean of recorded monthly daily averages, not a day-weighted annual average or annual total.'}</p>}
    <div className="expansion-trend" aria-label={zh ? '每月趨勢' : 'Monthly trend'}>
      <h3>{labels[metric]} <small>({unit})</small></h3>
      {rows.map(record => {
        const value = record.metrics[metric];
        return <div className="expansion-trend-row" key={record.id}><span>{record.month}{zh ? '月' : ''}</span><div aria-hidden="true">{value !== null && <i style={{ width: `${value / max * 100}%` }} />}</div><strong>{value === null ? '—' : numberText(value)}</strong></div>;
      })}
    </div>
    <div className="expansion-table-wrap"><table>
      <caption>{zh ? '每月資料' : 'Monthly data'} — {labels[metric]} ({unit})</caption>
      <thead><tr><th scope="col">{zh ? '月份' : 'Month'}</th><th scope="col">{zh ? '來源數值' : 'Source value'}</th></tr></thead>
      <tbody>{rows.map(record => <tr key={record.id}><th scope="row">{record.year}-{String(record.month).padStart(2, '0')}</th><td>{record.metrics[metric] === null ? (zh ? '未提供' : 'Not supplied') : numberText(record.metrics[metric]!)}</td></tr>)}</tbody>
    </table></div>
    <p className="expansion-boundary">{zh ? '缺值保留為未提供，不當作零。合計僅涵蓋有數值月份；數量不代表回收率、效率、需求或行政區環保表現。' : 'Missing values remain unavailable and are not treated as zero. Totals cover recorded months only. Volumes do not measure recycling rates, efficiency, demand, or district environmental performance.'}</p>
    <SourceDetails source={dataset.source} quality={dataset.quality} zh={zh} />
  </>;
}

export function AmenityExpansionDashboard({ kind, language }: { kind: AmenityExpansionKind; language: Language }) {
  return <section className="amenity-expansion" data-kind={kind} key={kind}>
    {kind === 'food-waste' || kind === 'sports' ? <LocationDashboard key={kind} kind={kind} language={language} />
      : kind === 'recycling-guide' ? <RecyclingGuide language={language} /> : <MonthlyWaste language={language} />}
  </section>;
}
