import type { ExpansionKind } from '../src/types/amenityExpansion';

export interface ExpansionSourceDefinition {
  kind: ExpansionKind;
  datasetId: string;
  resourceId: string;
  requiredHeaders: string[];
}

export const expansionSources: ExpansionSourceDefinition[] = [
  {
    kind: 'food-waste', datasetId: '2e96506b-5a36-4afd-8d7b-1bea60486f46', resourceId: '28a2ea94-a660-4e81-a9ac-56643a0981c7',
    requiredHeaders: ['行政區', '分隊', '地址', '時間', '備註', '經度', '緯度'],
  },
  {
    kind: 'sports', datasetId: 'd540c002-9946-498b-bc88-1040db9e344f', resourceId: 'e1545dd4-cc24-4c16-b81f-3fc2752d379b',
    requiredHeaders: ['行政區', '場地', '類別', '緯度', '經度'],
  },
  {
    kind: 'recycling-guide', datasetId: '74643872-ee76-4727-bd02-d73b536eaad7', resourceId: 'a4693269-1a96-4914-9c4d-cd7cfb3f3bce',
    requiredHeaders: ['序號', '機關名稱', '機關代碼', '大類別', '子類別', '說明', '回收時間'],
  },
  {
    kind: 'monthly-waste', datasetId: 'b1e76617-9024-497a-af8b-27d711185eec', resourceId: '044663d6-f585-433b-8e19-e39194cd3218',
    requiredHeaders: ['統計期', '一般垃圾/全月清運量[公噸]', '一般垃圾/每日清運量[公噸]', '資源回收量[公噸]', '廚餘回收再利用量[公噸]', '巨大垃圾回收再利用量[公噸]'],
  },
];
