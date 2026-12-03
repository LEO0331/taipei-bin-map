# Public amenity and waste-data expansion

The December 2026 expansion adds four source-specific static views. Traditional Chinese remains the default; the language control also translates the new controls and explanations. Official place names, addresses and source descriptions remain available in Chinese.

| Route | Purpose | Official dataset |
| --- | --- | --- |
| `#/food-waste-collection` | Wednesday/Sunday food-waste points, published hours and official coordinates | [週三、週日廚餘專用限時收受點](https://data.taipei/dataset/detail?id=2e96506b-5a36-4afd-8d7b-1bea60486f46) |
| `#/outdoor-sports` | Riverside and city-park facility records by district and source category | [河濱及市區公園運動場地位置表](https://data.taipei/dataset/detail?id=d540c002-9946-498b-bc88-1040db9e344f) |
| `#/recycling-guide` | Search official item descriptions, classifications and collection days | [資源回收分類方式](https://data.taipei/dataset/detail?id=74643872-ee76-4727-bd02-d73b536eaad7) |
| `#/monthly-waste` | Citywide garbage, recycling, food-waste and bulky-waste series | [環境清潔及公害污染陳情按月別](https://data.taipei/dataset/detail?id=b1e76617-9024-497a-af8b-27d711185eec) |

The new views are linked from the service navigation and Civic Explorer. Recycling Analytics links to the citywide series without changing its district calculations. The shared map retains its existing 22 layers and existing facility records; the new data does not become an allocation or shade-equity input.

## Refresh and convert

Run from the repository root:

```powershell
npm run data:fetch:amenity-expansion
npm run data:convert:amenity-expansion
npm test
npm run build
npm run test:e2e
npm run test:amenity-preview
```

Acquisition resolves the current official catalogue resources. Source snapshots, resource dates, catalogue dates, retrieval timestamps and hashes are retained under `data/raw/amenity-expansion/`. Conversion produces per-source JSON under `public/data/amenity-expansion/`; visitors use those local files, not live government requests. Source bytes are exempt from Git text conversion so CP950 CSVs and original line endings remain reproducible.

Check the source and quality disclosures after refreshing. A recent catalogue date does not establish recent file contents. On the initial inspection, sports metadata had been updated on November 20, 2026 while its downloadable CSV remained dated August 15, 2025; recycling guidance had November 25 metadata and an October 29 CSV. Keep those dates distinct.

## Identity and interpretation

- Repeated source records are deduplicated conservatively. Courts at the same venue are separate source-listed facilities; a shared venue or coordinate alone is not grounds for merging courts.
- An exact-address food-waste relation to an existing timed collection point is recorded without overwriting either source's coordinates or hours. The initial source pair differs by approximately 218 metres. Two outdoor-pool records also relate to existing pool-directory entries; relationships are disclosed rather than counted as additional unique facilities across modules.
- Food-waste hours are source text for the Wednesday/Sunday service. They do not establish current opening or acceptance. No automatic geocoding or coordinate repair occurs.
- Sports records describe the official inventory, not a booking, current availability, facility condition or confirmation of fees. School campus opening and outdoor sports remain separate source populations.
- Recycling classification is a reference guide, not a guarantee that every nearby point accepts every listed item. Unspecified days stay unspecified; a non-recyclable entry does not acquire a collection day.
- Monthly waste values cover the whole city. They are not joined to district recycling totals or added to them. Daily garbage averages use tonnes/day; monthly quantities use tonnes. Missing values remain missing, and recorded zero remains zero. Volume is not a recycling rate, efficiency or district performance score. Complaint statistics are not added to the existing 1999 dashboard or charted here.

Policy source-adoption procedures and Shade Equity measurement gates continue to apply independently; this refresh does not approve or change their inputs.
