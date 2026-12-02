# 臺北公共便利設施地圖

[English](README.md) | [繁體中文](README.zh-Hant.md)

這是一個以行動裝置為優先的雙語公共設施地圖與目錄。它整合臺北市官方公開資料，協助市民與旅客尋找設施、比較來源所列資訊，並了解哪些事項仍應向現場或管理單位確認。

專案採靜態網站與 PWA 架構，不需要後端、帳號、資料庫、Google Maps API 金鑰或付費地圖服務。

## 支援功能

- 預設繁體中文介面，可切換英文；語言偏好只保存在瀏覽器本機。
- 關鍵字、行政區與來源專屬條件篩選；地址查詢連結；授權後的附近排序。
- Leaflet 地圖與標準 OpenStreetMap 底圖；大範圍結果採清單優先，避免地圖失去操作性。
- 本機 JSON 資料、轉換品質報告與 service worker 離線快取。
- 響應式卡片、目錄、表格、CSV 匯出、鍵盤操作與行動版介面。

## 公共服務探索

點選頁首的 **探索公共服務**，即可按四個主題瀏覽十五個服務。探索工具以對話框開啟；預設仍是原地圖與服務目錄。可使用 HTML **清單**或視覺化**主題圖**、依主題篩選，或輸入中英文服務名稱搜尋。選取服務可先閱讀簡介，按 **開啟模組**才會前往既有連結。

按 **Esc** 或選擇 **關閉探索**，可回到原頁並保留地圖篩選及縮放狀態。探索工具不新增資料請求，也不變更研究方法。鍵盤操作、驗證限制及 Portfolio 元件的 MIT 授權來源，詳見[整合與驗證說明](docs/civic-explorer-phase-2.md)。

## 系統架構

```mermaid
flowchart LR
  O["臺北市開放資料<br/>官方 CSV / JSON 快照"] --> R["data/raw/<br/>來源資料快照"]
  R --> C["scripts/<br/>編碼安全的轉換與驗證程式"]
  C --> P["public/data/<br/>靜態 JSON 與摘要"]

  P --> A["Vite + React 應用程式<br/>src/App.tsx"]
  A --> M["共用公共設施地圖<br/>篩選、清單、Leaflet"]
  A --> D["獨立探索與目錄模組<br/>涼適點、學校、游泳池、回收統計等"]
  A --> Q["延遲載入清潔箱政策頁<br/>保留模式 A 與研究模式 B"]
  A --> H["延遲載入樹蔭研究頁<br/>官方盤點與證據門檻"]
  M --> B["瀏覽器"]
  D --> B
  Q --> B
  H --> B

  S["public/service-worker.js<br/>PWA 快取策略"] --> B
  P --> S
```

瀏覽器在執行時只讀取已生成的本機 JSON。資料擷取、解碼、驗證與標準化皆在部署前完成；使用者瀏覽網站時不會呼叫臺北市開放資料 API。

## 資料模組

主公共設施地圖涵蓋行人垃圾桶、狗便袋箱、一般／河濱／親子廁所、飲水設施、回收服務、哺集乳室、機車檢驗、電動車服務、加油／瓦斯站、吸菸與禁菸場所、清潔針具服務點、受保護樹木、停車、綠地認養與公有路外停車無障礙設施等資料。

另有以下依來源設計的獨立查詢模組：

| 路由 | 模組 | 使用界線 |
| --- | --- | --- |
| `#/food-waste-collection` | 廚餘專用收受點 | 週三、週日服務與來源記載時間；關聯既有收受點，不覆寫衝突座標。 |
| `#/outdoor-sports` | 戶外運動場地 | 官方河濱及市區公園場地盤點，不代表即時可用或預約成功。 |
| `#/recycling-guide` | 回收分類指南 | 官方分類、品項說明及收運日，不保證各站接受所有品項。 |
| `#/monthly-waste` | 全市廢棄物月報 | 與行政區回收統計分開；每日平均量不加總為月度總量。 |
| `#/bin-policy` | 清潔箱配置決策支援 | 模式 A 保留交通等權覆蓋；模式 B 分析類別平衡政策優先、明示權重、缺漏與敏感度；兩者皆不核准設置位置。 |
| `#/shade-equity` | 樹蔭公平與都市熱環境決策分析 | 登錄樹木不等於樹冠，樹穴不等於空穴。可查官方盤點與空間證據；量測與可比較性門檻未通過，不產生排名。 |
| `#/cooling-comfort-spots` | 臺北市涼適點 | 設施、開放時間與設備是來源快照，不代表即時可用或緊急避難所。 |
| `#/public-school-sports-venues` | 公立學校運動場地搜尋 | 校園開放不表示可預約、存在特定運動場地或目前有空檔。 |
| `#/swimming-pools` | 臺北市游泳池查詢 | 官方座標與聯絡資料不代表即時開放、救生員配置或游泳安全狀態。 |
| `#/bulky-waste-collection-booking` | 巨大廢棄物清運預約 | 預約時間與電話不表示即時受理。 |
| `#/unused-medicine-collection-stations` | 廢棄藥品檢收站 | 目錄資訊不構成醫療建議或即時收受保證。 |
| `#/industrial-waste-reuse-operators` | 事業廢棄物再利用者 | 登錄紀錄不代表可現場交付或有即時處理量。 |
| `#/certified-bathhouses` | 衛生認證浴室 | 認證紀錄不代表即時營業、安全或精確位置資訊。 |
| `#/recycling-analytics` | 資源回收統計 | 行政區回收量不代表回收率、效率或環保表現。 |

## 資料使用原則

四項新增來源的路由、更新指令、去重關聯及使用界線，詳見[公共設施與廢棄物資料擴充](docs/amenity-expansion.md)。

### 樹蔭公平 v1.0：具明確停止門檻的盤點查核

獨立 `#/shade-equity` 路由稽核行道樹、人行道多邊形與樹穴設施，不與受保護樹木、園樹背景或清潔箱政策混用母體。2026-10-20 來源快照有 90,358 列行道樹、15,053 個人行道多邊形及 56,720 個樹穴／花圃多邊形；GIS 驗證後保留 89,860 筆樹木觀察、14,896 個人行道單元及 50,730 個樹穴。這些不是完整實體普查、遮蔭率或空穴容量。

人行道長度欄位的量測定義／單位對應，以及跨來源可比較性尚未充分驗證，因此真實可排序候選為 **零**；容量 5／10 及行政區均衡不會產生虛構清單，低登錄樹木密度排序停用。A/B/C 與非空容量配置只在明示的合成測試驗證。前端先載入小型摘要，選行政區才載入明細，不傳原始大型檔案。

詳見[來源稽核](docs/shade-equity-source-audit.md)、[方法](docs/shade-equity-methodology.md)、[決策應用](docs/shade-equity-decision-mvp.zh-Hant.md)及[交付證據](docs/shade-equity-delivery.md)。下載成功不等於分析採用或政府種植核准；不宣稱實測樹冠、街道熱暴露或降溫成效。

### 清潔箱政策 v1.2：獨立的政策優先研究模式

在既有政策頁選擇「分析模式 → B. 政策優先配置（研究情境）」。模式 A、核准箱位／2021 公車基線及原匯出不變；模式 B 只在選取後載入待審查研究資料。現行 v2 攤販／市場／商圈／捷運／公車預設權重為 **4／3／3／2／1**，可於 0–10 內調整並重設。計分為 `Σ（權重 × 類別新增覆蓋 ÷ 該類固定有效母體）`，避免公車密度壓過其他類別；不是實測需求、人數或政策成效。

實際納入 42 處官方攤販集中場、47 處市場、73 處捷運站參考位置及原有 3,395 處公車參考點。臺北旅遊網及觀光類別已退出現行研究，原權重不轉配，亦不代表觀光需求為零；歷史 v1 證據保留。235 筆商圈／公會資料沒有可辯護的商圈幾何，只保留背景。缺漏不是零需求，也不把權重轉給其他類別。候選位置是交通參考錨點，不是人行道核准設置點；2022 年停止適用的歷史程序不作現行法規。

同來源、半徑與預算下，可比較類別等優先、文件預設、目前自訂權重，以及預設各類別單獨 ±25% 敏感度。JSON／CSV 分開保存方法、權重及來源版本。詳見[方法說明](docs/bin-policy-v1.2-methodology.zh-Hant.md)、[來源稽核](docs/bin-policy-v1.2-sources.md)、[治理](docs/bin-policy-v1.2-governance.md)及[實作證據](docs/bin-policy-v1.2-audit.md)。

現行監測僅查核其餘五個研究來源，不連線至臺北旅遊網。原檔變更須另行審查；攤販集中場及清潔箱名冊的採用決策詳見[十一月來源審查](docs/issues-27-28-source-review-2026-11.md)。

### 清潔箱政策 v1.1：資料治理，不是自動換版

政策頁新增資料健康日期、逐筆清潔箱對帳，以及較新官方公車來源與同參數敏感度比較。預設仍保留經稽核的 2021 年參考點，採用新版本須另外明確審查。每週監測只產生報告與去重提醒；獨立流程要求已審查的精確雜湊，只產出測試通過的審查檔。更新分支與建立發布 PR 由維護者自行決定。

舊地圖 1,197 筆、目前 681 原始列／679 有效去重位置、附檔 130 列命名地點，以及公告 806 組／1,612 座並非同一計數單位。未對應不等於已撤除，附檔也不直接加入主清單。請先閱讀[逐筆對帳與未解釋差異](docs/bin-policy-bin-reconciliation.zh-Hant.md)。

治理架構：官方來源 → 只讀監測／版本化原始檔 → 對帳及版本敏感度 → 精確雜湊審查 → 隔離驗證包 → 草稿 PR → 人工審查。模式 A 持續使用已發布的已知良好快照與原有貪婪 A/B/C 模型；模式 B 另載入待審查研究快照。

詳細操作見[資料治理及發布程序](docs/bin-policy-data-governance.zh-Hant.md)、[公車來源遷移證據](docs/bin-policy-bus-stop-migration.md)與[v1.1 稽核紀錄](docs/bin-policy-v1.1-audit.md)。

- 前端只讀取本機靜態 JSON，不會在使用者瀏覽時呼叫臺北市開放資料 API。
- 轉換時會盡可能保留來源原值；衍生分類會依來源與規則標示。
- 精確地圖標記只使用通過驗證的官方座標。無座標、地址型或座標異常紀錄仍會保留於目錄中，不會自動地理編碼。
- 開放時間、設備、電話、可近性、容量、價格與可用狀態都是資料更新當下的快照，使用前請向管理單位或現場公告確認。
- 只有在使用者授權後，瀏覽器才會於本次工作階段計算附近距離；專案不會保存精確位置。

## 安裝與啟動

Node.js 需求依 `package.json` 為 `^20.19.0 || >=22.12.0`；來源監測工作流程使用 Node 22。需要依鎖定版本重現安裝時，請使用 `npm ci`。

```bash
npm install
npm run dev
```

請開啟 Vite 顯示的本機網址。

## 轉換本機資料

多數原始資料快照位於 `data/raw/`，前端使用的結果寫入 `public/data/`。

```bash
# 重建合併後的公共設施地圖資料
npm run convert:facilities

# 重建獨立查詢與目錄資料
npm run data:convert:cooling-comfort-spots
npm run data:convert:public-school-sports-venues
npm run data:convert:bulky-waste-collection-booking
npm run data:convert:unused-medicine-collection-stations
npm run data:convert:industrial-waste-reuse-operators
npm run data:convert:certified-bathhouses
npm run data:convert:recycling-analytics
npm run data:fetch:amenity-expansion
npm run data:convert:amenity-expansion
npm run data:convert:bin-policy -- data/raw/bin-policy/v1-14c24bcdbade
npm run data:reconcile:bins
npm run data:monitor:bin-policy -- test-results/bin-policy-monitor
npm run data:health:bin-policy -- test-results/bin-policy-monitor/report.json
npm run data:compare:bus-policy
npm run data:convert:policy-priority -- data/raw/bin-policy-priority/priority-v2-541148442bec70ac data/raw/bin-policy/v1-14c24bcdbade/districts.zip test-results/new-priority-v2-candidate
npm run benchmark:policy-priority

# 還原雜湊鎖定的壓縮原檔，不以即時新資料替代
npm run data:fetch:shade-equity -- --restore-frozen
npm run data:audit:shade-equity
npm run data:convert:shade-equity
```

部分資料集需要先執行擷取指令，將官方來源複製或取得為本機快照；完整指令請見 `package.json`。轉換後請查看 `public/data/conversion-report.json` 與各模組摘要，了解來源專屬的品質檢查結果。

資料轉換屬於會改動資料的維護操作，不是部署前的必要步驟。政策資料更新／採用必須遵守審查程序；研究監測遇到來源阻擋而回傳失敗，不代表可直接替換保留快照。

## 驗證

```bash
npm test
npm run build
npm run test:e2e
npm run test:policy-preview # 先執行 npm run build，驗證已快取資料的離線回復
npm run test:shade-preview # production 樹蔭盤點與離線驗證
./init.sh
```

`init.sh` 是依序執行單元測試、建置及 E2E 的 Bash 包裝，不是另一組獨立驗證。PowerShell 可直接執行上述三個 npm 指令。

Playwright 會啟動自己的 Vite 伺服器。若預設連接埠被本機程序占用，可改用其他連接埠：

```powershell
$env:PLAYWRIGHT_PORT='5175'; npm run test:e2e
```

## 部署

專案可作為靜態 Vite 網站部署到 Vercel、Netlify 或 GitHub Pages。

- Framework：`Vite`
- Install：`npm ci`
- Build：`npm run build`
- Output：`dist`
- Environment variables：無

詳細內容請見[部署指南](docs/deployment.zh-Hant.md)。

## 延伸文件

- [目前交接與驗證狀態](session-handoff.md)
- [政策 v1.2 方法](docs/bin-policy-v1.2-methodology.zh-Hant.md)、[來源](docs/bin-policy-v1.2-sources.md)及[治理](docs/bin-policy-v1.2-governance.md)
- [清潔箱配置決策支援 MVP 與更新程序](docs/bin-policy-mvp.zh-Hant.md)
- [政策模組來源稽核與演算法方法](docs/bin-policy-methodology.md)

- [決策應用與營運建議](docs/dashboard-decision-making.zh-Hant.md)
- [系統設計](docs/system-design.zh-Hant.md)
- [架構取捨](docs/tradeoffs.zh-Hant.md)
- [部署指南](docs/deployment.zh-Hant.md)

## 授權

請見 [LICENSE](LICENSE)。
