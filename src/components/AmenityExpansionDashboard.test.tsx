import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AmenityExpansionDashboard } from './AmenityExpansionDashboard';
import type { ExpansionDataset, ExpansionQuality, ExpansionSource, FoodWastePoint, MonthlyWasteRecord, OutdoorSportsRecord, RecyclingGuideRecord } from '../types/amenityExpansion';

const source: ExpansionSource = {
  title: '官方來源', datasetId: 'source', resourceId: 'resource', datasetUrl: 'https://data.taipei/dataset/detail?id=source', downloadUrl: 'https://data.taipei/download',
  resourceUpdatedAt: '2025-08-15', metadataUpdatedAt: '2026-11-20', coverageStart: null, coverageEnd: '2026-11-20', fetchedAt: '2026-12-02', encoding: 'UTF-8', sha256: 'a'.repeat(64),
};
const quality: ExpansionQuality = { sourceRows: 2, records: 2, duplicateRows: 0, invalidCoordinateRows: 0, missingRequiredRows: 0, relatedExistingRows: 0, conflictingRows: 0, missingMetricValues: 0 };
const dataset = <T,>(records: T[]): ExpansionDataset<T> => ({ source, quality, records });
const food = (id: string, districtName: string): FoodWastePoint => ({ id, districtName, teamName: `分隊${id}`, address: `${districtName}測試路1號`, hoursRaw: '18:00～21:00', note: '來源備註', collectionDays: [3, 7], latitude: 25.05, longitude: 121.55, relatedTimedPointIds: [], relatedLocationConflict: false, sourceFields: {} });
const sports = (id: string, categoryRaw: string): OutdoorSportsRecord => ({ id, districtName: '士林區', venueName: '同一公園', categoryRaw, sport: categoryRaw.replace(/\d+$/, ''), latitude: 25.05, longitude: 121.55, relatedPoolIds: [], relatedSchoolIds: [], relatedLocationConflict: false, sourceFields: {} });
const guide = (id: string, collectionDays: number[]): RecyclingGuideRecord => ({ id, category: '平面類', subcategory: `分類${id}`, description: '乾淨紙袋', collectionTimeRaw: collectionDays.length ? '星期一、五回收' : '請洽清潔隊', collectionDays, sourceFields: {} });
const monthly = (month: number, garbageTons: number | null, dailyGarbageTons: number | null): MonthlyWasteRecord => ({ id: `m${month}`, year: 2026, month, periodRaw: `115年 ${month}月`, metrics: { garbageTons, dailyGarbageTons, recyclingTons: 10, foodWasteTons: 3, bulkyWasteTons: 1 }, sourceFields: {} });
const respond = (value: unknown) => ({ ok: true, json: async () => value });

afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

describe('amenity expansion user flows', () => {
  it('reports an HTTP failure and retries without presenting a fabricated empty dataset', async () => {
    const fetcher = vi.fn().mockResolvedValueOnce({ ok: false, status: 503 }).mockResolvedValueOnce(respond(dataset([food('1', '大安區')])));
    vi.stubGlobal('fetch', fetcher);
    render(<AmenityExpansionDashboard kind="food-waste" language="en" />);
    expect(await screen.findByRole('alert')).toHaveTextContent('could not be loaded');
    expect(screen.queryByText('0 matching source records')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Retry' }));
    expect(await screen.findByText('1 matching source records')).toBeInTheDocument();
    expect(fetcher).toHaveBeenCalledTimes(2);
  });

  it('filters food-waste points without losing original hours or hiding source conflicts', async () => {
    const related = { ...food('1', '中正區'), relatedTimedPointIds: ['0018'], relatedLocationConflict: true };
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(respond(dataset([related, food('2', '大安區')]))));
    render(<AmenityExpansionDashboard kind="food-waste" language="en" />);
    await screen.findByText('2 matching source records');
    fireEvent.change(screen.getByLabelText('District'), { target: { value: '中正區' } });
    expect(screen.getByRole('status')).toHaveTextContent('1 matching source records');
    expect(screen.getByText('18:00～21:00')).toBeInTheDocument();
    expect(screen.getByText('Wednesday, Sunday')).toBeInTheDocument();
    expect(screen.getByText(/Coordinates differ between related sources/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Existing collection-point layer' })).toHaveAttribute('href', '#/');
    expect(screen.queryByRole('heading', { name: '分隊2' })).not.toBeInTheDocument();
  });

  it('retains separate sports courts at identical coordinates and filters by explicit sport', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(respond(dataset([sports('1', '籃球場1'), sports('2', '籃球場2'), sports('3', '匹克球場')]))));
    const { container } = render(<AmenityExpansionDashboard kind="sports" language="zh" />);
    await screen.findByText('符合 3 筆來源紀錄');
    expect(container.querySelectorAll('.expansion-record')).toHaveLength(3);
    fireEvent.change(screen.getByLabelText('運動類別'), { target: { value: '匹克球場' } });
    expect(screen.getByRole('status')).toHaveTextContent('符合 1 筆來源紀錄');
    expect(container.querySelectorAll('.expansion-record')).toHaveLength(1);
    fireEvent.change(screen.getByLabelText('搜尋'), { target: { value: '不存在' } });
    expect(screen.getByText('沒有符合條件的紀錄。')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '下載篩選 CSV' })).toBeDisabled();
    fireEvent.click(screen.getByRole('button', { name: '清除篩選' }));
    expect(screen.getByRole('status')).toHaveTextContent('符合 3 筆來源紀錄');
  });

  it('does not infer a collection weekday for guide records without explicit days', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(respond(dataset([guide('1', [1, 5]), guide('2', [])]))));
    render(<AmenityExpansionDashboard kind="recycling-guide" language="en" />);
    await screen.findByText('2 matching classification records');
    fireEvent.change(screen.getByLabelText('Collection day'), { target: { value: '1' } });
    expect(screen.getByRole('status')).toHaveTextContent('1 matching classification records');
    expect(screen.queryByText('分類2')).not.toBeInTheDocument();
    expect(screen.getByText('星期一、五回收')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Clear filters' }));
    expect(screen.getByRole('status')).toHaveTextContent('2 matching classification records');
  });

  it('preserves monthly zero and missing values, and averages daily values without summing them', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(respond(dataset([monthly(1, 0, 10), monthly(2, null, null), monthly(3, 20, 30)]))));
    const { container } = render(<AmenityExpansionDashboard kind="monthly-waste" language="en" />);
    await screen.findByText('2026: 3 monthly records; 2 months have values for this measure.');
    const table = screen.getByRole('table');
    expect(within(table).getByRole('row', { name: '2026-01 0' })).toBeInTheDocument();
    expect(within(table).getByRole('row', { name: '2026-02 Not supplied' })).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText('Measure'), { target: { value: 'dailyGarbageTons' } });
    expect(screen.getByText('Mean of recorded monthly daily averages')).toBeInTheDocument();
    expect(container.querySelector('.expansion-metrics article strong')).toHaveTextContent('20');
    expect(screen.getByText(/not a day-weighted annual average or annual total/)).toBeInTheDocument();
    expect(screen.getByText(/not added to them/)).toBeInTheDocument();
  });

  it('shows separate file, metadata and coverage dates without treating them as the same update', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(respond(dataset([sports('1', '籃球場1')]))));
    render(<AmenityExpansionDashboard kind="sports" language="en" />);
    await screen.findByText('1 matching source records');
    fireEvent.click(screen.getByText('Source and data quality'));
    const details = screen.getByText('Source and data quality').closest('details')!;
    expect(within(details).getByText('2025-08-15')).toBeVisible();
    expect(within(details).getAllByText('2026-11-20')).toHaveLength(2);
    expect(within(details).getByText(/metadata update does not establish a file-content update/)).toBeVisible();
  });

  it('aborts the previous source when changing routes and ignores its late response', async () => {
    let resolveFirst!: (value: unknown) => void;
    const first = new Promise(resolve => { resolveFirst = resolve; });
    const fetcher = vi.fn().mockReturnValueOnce(first).mockResolvedValueOnce(respond(dataset([guide('1', [1])])));
    vi.stubGlobal('fetch', fetcher);
    const { rerender } = render(<AmenityExpansionDashboard kind="food-waste" language="en" />);
    const signal = fetcher.mock.calls[0][1].signal as AbortSignal;
    rerender(<AmenityExpansionDashboard kind="recycling-guide" language="en" />);
    expect(signal.aborted).toBe(true);
    await screen.findByText('1 matching classification records');
    resolveFirst(respond(dataset([food('late', '大安區')])));
    await waitFor(() => expect(screen.queryByText('分隊late')).not.toBeInTheDocument());
    expect(fetcher.mock.calls[1][0]).toMatch(/amenity-expansion\/recycling-guide\.json$/);
  });
});
