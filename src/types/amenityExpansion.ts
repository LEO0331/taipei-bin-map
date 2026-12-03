export type ExpansionKind = 'food-waste' | 'sports' | 'recycling-guide' | 'monthly-waste';

export interface ExpansionSource {
  title: string;
  datasetId: string;
  resourceId: string;
  datasetUrl: string;
  downloadUrl: string;
  resourceUpdatedAt: string | null;
  metadataUpdatedAt: string | null;
  coverageStart: string | null;
  coverageEnd: string | null;
  fetchedAt: string;
  encoding: string;
  sha256: string;
}

export interface ExpansionQuality {
  sourceRows: number;
  records: number;
  duplicateRows: number;
  invalidCoordinateRows: number;
  missingRequiredRows: number;
  relatedExistingRows: number;
  conflictingRows: number;
  missingMetricValues: number;
}

export interface ExpansionDataset<T> {
  source: ExpansionSource;
  quality: ExpansionQuality;
  records: T[];
}

export interface FoodWastePoint {
  id: string;
  districtName: string;
  teamName: string;
  address: string;
  hoursRaw: string;
  note: string;
  collectionDays: number[];
  longitude: number | null;
  latitude: number | null;
  relatedTimedPointIds: string[];
  relatedLocationConflict: boolean;
  sourceFields: Record<string, string>;
}

export interface OutdoorSportsRecord {
  id: string;
  districtName: string;
  venueName: string;
  categoryRaw: string;
  sport: string;
  longitude: number | null;
  latitude: number | null;
  relatedPoolIds: string[];
  relatedSchoolIds: string[];
  relatedLocationConflict: boolean;
  sourceFields: Record<string, string>;
}

export interface RecyclingGuideRecord {
  id: string;
  category: string;
  subcategory: string;
  description: string;
  collectionTimeRaw: string;
  collectionDays: number[];
  sourceFields: Record<string, string>;
}

export type WasteMetric = 'garbageTons' | 'dailyGarbageTons' | 'recyclingTons' | 'foodWasteTons' | 'bulkyWasteTons';

export interface MonthlyWasteRecord {
  id: string;
  year: number;
  month: number;
  periodRaw: string;
  metrics: Record<WasteMetric, number | null>;
  sourceFields: Record<string, string>;
}
