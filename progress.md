# Session Progress Log

## Current State

**Last Updated:** 2026-12-02 Asia/Taipei
**Active Feature:** None — feat-052 implemented and verified locally

## 2026-12-02 — Commit and push handoff

- User explicitly requested committing and pushing the completed expansion. Publish one feature commit on the current `codex/retire-travel-review-policy-sources-27-28` branch; no PR, merge or deployment requested.
- Retain the completed 601 unit/component, 262 desktop/mobile E2E, eight offline checks and build evidence below. This follow-up changes delivery documentation only; checks are not unnecessarily rerun.
- Mark archived original CSV/HTML as binary diffs, matching other evidence archives: official CRLF and source whitespace must remain byte-identical to their manifest hashes. Application/text files remain subject to whitespace checks.

## 2026-12-02 — Four-source expansion implementation

- User authorized all four researched additions, refreshing relevant sources and preserving existing behavior. Scope is one expansion feature, feat-052; source-specific pages avoid adding duplicate shared-map records or changing Bin Policy/Shade Equity inputs.
- Baseline: Node 24.14.0 satisfies package engines; dependencies already present. 574 unit/component tests and production build passed. Initial restricted browser-server run stalled and was cancelled; unrestricted local-server run progressed normally. Its existing four-times-throttled mobile policy sensitivity test timed out before any implementation edits; final baseline summary and isolated verification follow.
- Baseline final: 231/232 E2E passed; mobile throttled policy sensitivity measured 25,005 ms against 15,000 ms. An isolated single-worker rerun also failed at 18,928 ms. No policy code or performance threshold is changed by this expansion; this pre-existing host-sensitive limitation remains explicit.
- Data audit: eight food-waste rows, 422 sports rows, 11 recycling rules, 346 monthly rows through October 2026. Exact-address food relation has conflicting official coordinates; pool relations also require provenance rather than automatic coordinate replacement. Monthly garbage daily averages must remain separate from monthly totals.
- Implemented four lazy routes, shared service-navigation/Explorer entries, a related link from existing Recycling Analytics, bilingual source-specific filters, bounded maps, pagination, safe filtered CSV, loading/error/retry and separate source-date/quality disclosures. Existing district calculations, 22 shared-map layers, policy inputs/methods and shade gates remain unchanged.
- Added bounded four-source acquisition, hash-bound original CSV/catalogue archives, CP950 decoding, deterministic conversion and conservative source relationships. Monthly browser data retains only the period and five waste raw fields; the full official CSV remains in the raw archive. Source snapshots regenerate byte-identically offline; all 8/422/11/346 IDs are unique. Review's normalized-coordinate duplicate-ID edge case was fixed with regression tests; repeated explicit weekday prefixes are also supported without guessing ranges.
- Verification to date: 20 converter/source tests and seven component regressions; final single-worker full unit run passed all 601 tests/44 files and TypeScript/production build passed. Earlier concurrent run had three existing 5-second policy/governance fixture timeouts (598/601); no assertion or threshold was relaxed. Focused new browser suite passed 22/22 desktop/mobile; inspected rendered food/sports/guide and mobile monthly screenshots. Production offline new-source checks passed 2/2 and existing policy/shade checks passed 6/6. Full 262-case regression is running with one worker.
- Updated package commands, service-worker v39 precache, bilingual READMEs, source guide and session handoff. No dependency, existing snapshot, commit, push or deployment changes. Remaining source limits: older sports CSV, source-listed hours only, related-coordinate disagreements and citywide/district non-comparability remain visible.
- Final verification: all **262 desktop/mobile E2E passed** with one worker (6.8 minutes), including the unchanged four-times-throttled mobile sensitivity check (8.4 seconds). Combined completion evidence: 601 unit/component tests, TypeScript/production build, 262 full E2E, eight production offline checks, source hash/unique-ID and deterministic replay checks, protected-path diff, documentation links, JSON validity and whitespace checks passed. Independent review confirmed the duplicate-ID fix and no remaining actionable findings. No test threshold or policy logic changed. Feature complete; next action is owner review of the local diff.

## 2026-12-02 — Read-only Taipei Open Data discovery

- User requested research only, with no implementation. Compared candidates against the 2026-11-13 last recorded project update and sibling dashboard source catalogues. No application, source snapshot, dependency or feature-status changes.
- Live official catalogue and four small CSV downloads were inspected in memory. Strongest recent addition: Wednesday/Sunday food-waste collection (`2e96506b-5a36-4afd-8d7b-1bea60486f46`), resource updated 2026-11-26, eight data rows with hours/coordinates. Review overlap against existing timed collection points before adoption.
- Outdoor sports locations (`d540c002-9946-498b-bc88-1040db9e344f`) have 422 CSV data rows; metadata/coverage updated 2026-11-20, but resource remains dated 2025-08-15. Companion sports-fee CSV (`58c763a0-c534-49a4-a3d7-4e8fd9cb9ae3`) has ten data rows and resource date 2025-06-03; it contains fees, not structured opening hours despite its title. Recycling classification (`74643872-ee76-4727-bd02-d73b536eaad7`) has 11 data rows, resource date 2026-10-29, metadata date 2026-11-25. These are unused candidates, not confirmed newly published datasets.
- Monthly environmental-cleanliness statistics (`b1e76617-9024-497a-af8b-27d711185eec`) catalogue updated 2026-11-27, coverage through October 2026; linked statistical payload not audited. Waste-volume series could complement existing district recycling analytics without adopting complaint analytics.
- Excluded recycling-business registry (already in civic-groups dashboard), arts venues (existing sibling coverage), and safety/health/social-service datasets already represented elsewhere. Other shortlisted IDs were absent from scanned sibling source/docs; this is a local-checkout comparison, not a deployed-site guarantee.
- Verification: direct HTTPS catalogue/CSV reads and local source inspection only. Tests/build/E2E/browser smoke not rerun because no runtime or data adoption occurred. Next step is owner selection, followed by source-quality and overlap review before implementation.

## 2026-11-13 — Security hardening

- Scope: minimize public Mode B and browser exports; neutralize spreadsheet formulas in CSV; make the publication workflow artifact-only with read permissions and pin Actions; validate facility links; bound source downloads while streaming. No branch, commit, push, deployment or adoption changes by the assistant.
- Verification: 574 unit/component tests, production build, 232 desktop/mobile E2E, four production offline checks, both frozen policy replays and YAML/pinning checks passed. Facility conversion was byte-identical; source archives and Mode A remain unchanged. The hosted workflow was not dispatched. Older deployments, downloads and offline copies are not retroactively changed; general cache cleanup and anti-embedding headers are outside this change.

## 2026-11-11 — Taipei Travel retirement and Issues #27/#28

- Based on current main `958fdb38cfb8e22e1f4b9987e9e0941ae2e54775`. Baseline lockfile install, 518 unit tests, production build, and 228 browser executions passed after stopping stale local test servers.
- Mode B now uses proposed `priority-v2-541148442bec70ac`, five weights, and explicit source retirement. Frozen non-Travel bytes, prior research archives, Mode A, bus references, and the separate 130-row supplementary evidence are unchanged. Exact v1/v2 parity across 143 scenario pairs confirmed.
- #27 live vendor hash matches the November alert. 47 rows both versions, 42→39 eligible entities, seven revised geometry exclusions, and changed rankings. HOLD for quality/provenance; new CSV remains review-only. #28 official hash and isolated replay match October; HOLD for baseline replacement.
- [Consolidated evidence](docs/issues-27-28-source-review-2026-11.md) records source dates, hash identities, review outputs, and remaining approval gates. The active read-only monitor found one changed source among five HTTP200 responses and made no Travel request.
- Final verification: 527 unit tests, build, four offline preview tests, and both frozen replays passed. Full E2E passed 229/230; an unrelated Shade Equity browser startup hit Windows `ERR_NO_BUFFER_SPACE` and passed two isolated repeats. Protected-path diff and whitespace checks passed. Human review of the retirement-only PR is pending; no source adoption, automatic issue closure, merge or deployment.

## 2026-11-11 — Civic Explorer v4.0 Phase 2

- Header placement follow-up: moved 探索公共服務 into the service-navigation row immediately after 樹蔭公平決策, before the optional back link. Removed its dedicated centered grid row. Navigation items no longer squeeze or wrap; overflow uses safe centering with horizontal scrolling, and focus retains room for its outline. Two new desktop/mobile placement checks failed before the move, as expected. Verification: 518 unit tests, production build and all 62 Explorer E2E executions passed; desktop/mobile header screenshots inspected. No Explorer, routing, map, or data logic changed. Full unrelated browser suite not rerun for this layout-only follow-up.

- Started from `origin/main` at `868c6df` on `codex/civic-explorer-public-amenities-v4`. Verified Portfolio `dc77b28` retained the generic Explorer and MIT notice from the researched `28019b3`. No other repository was modified.
- Baseline: lockfile install, 505 unit tests, TypeScript/Vite build, and all 166 desktop/mobile E2E executions passed. The optional dialog and 4-theme/11-route adapter are integrated; the original map and directory links remain the default. See [integration evidence](docs/civic-explorer-phase-2.md) for routing, accessibility, asset sizes, and manual follow-up.
- Existing timing-sensitive checks exceeded their limits during higher-concurrency runs (governance 5s timeouts and a throttled desktop policy E2E at 16,265ms against 15,000ms). No threshold, test, or policy logic was changed to bypass them. `npm test -- --maxWorkers=2` passed all 518 tests and the final build passed. Full `npm run test:e2e -- --workers=2` passed 223/224; the remaining case could not load `/src/main.tsx` because Chromium reported `ERR_NO_BUFFER_SPACE` on localhost. It passed three isolated repetitions on a fresh port, with no test changes. All 58 Explorer cases passed across the full run and rerun.
- Production preview confirmed that both optional assets load only on open, map identity and bounds stay unchanged, no extra dataset requests or interaction shifts were observed on the settled map, and optional chunk failures leave the map usable. Existing policy/shade production offline tests passed 6/6. Manual NVDA/VoiceOver and Safari/Firefox review remains; no certification is claimed.
- One small map lifecycle fix cancels an existing scheduled resize on unmount after the rapid Back/Forward test exposed a Leaflet console error. No facility filtering, protected data, scoring, or publication gates changed.

## 2026-10-29 — Source evidence disclosure UX

- User approved the single-column/single-open recommendation after observing equal-height blank source cards. Scope is the Shade source component, scoped styles and regressions; no source/analysis/publication changes or new dependencies.
- Baseline492tests/build passed. Added behavior tests first (8expected failures on old UI), then replaced the multi-column card grid with controlled native details/summary rows. Collapsed rows show source name, suitability and original update day; active body keeps dates, counts, scope and caveats. A second technical disclosure contains full IDs/CRS/hash and copy buttons with failure/manual-copy feedback. No unknown value is fabricated/copied as actual data.
- New targeted component run passed28tests including existing dashboard/source behavior. Relevant E2E, keyboard, mobile layout and visual-verdict checks follow. Continue owner-managed commit/push only; no PR/issue/merge operations.
- Final verification:505tests/33files, application/Node TypeScript and production build passed;24relateddesktop/mobile E2E passed (6new source cases plus18existing Shade cases). Added13component regressions, including valid ARIAcontrol targets whilecollapsed. Single-open toggle, Enter/Space keyboard activation, secondarytechnical reset, exactdataset/resource/hash copying, unavailable/deniedclipboard fallback and unknown-count handling verified. Clipboard browser tests mock the API and never alter the real OSclipboard.
- Visual-verdict inspected actual desktop/mobile captures:94pass, no stretchedneighborcards or page-levelhorizontaloverflow. Scoped styles reuse existing white/teal surfaces and amberlimited-source labels. Changedfiles: ShadeEquitySourceHealth.tsx, itsnewunit tests, existingdashboardtest expectations and scopedstyles; new source E2E file plus documentation/harness. Shared card grids elsewhere are unchanged.
- Simplification: source provenance is rendered only for the active row; one local copy helper handles allthreeidentifiers, and native summary keyboard semantics avoid a modal/focus trap. Original source dates/metrics/limits remain intact. No conversion/source/analysis/weight/publication changes or dependencies. Remainingrisk: Clipboard API requires browser support/permission/secure context; manualcopy remains available. No standalone lintscript configured; diff checks passed. FullunrelatedE2E notrerun because changes are source-panel scoped.

## 2026-10-29 — Owner-managed document handoff

- Owner restored codex/audit-issues-22-23 at a0ae8b6 and requested only local document updates, commit and push; no PR creation/update, issue operation or merge is authorized by this follow-up.
- Latest technical review now records the completed evidence/assessment commits, externally merged PR24, and the restored-branch workflow. The earlier Draft creation failed with422 after the remote merge; the agent did not merge or close issues. Source-adoption approval is still separate from merging audit documentation.
- Updated docs/issues-22-23-technical-review.md, session-handoff.md and the feature delivery record. Technical findings and all archived data/code remain unchanged. Documentation-only verification: local links, feature JSON and git diff checks; prior492tests/build/50applicable E2E are retained as dated evidence, not rerun results.

## 2026-10-29 — Issues #22/#23 audit baseline and plan

- Clean initial checkout; latest main f037677 includes Vite8.3.5 and merged monitor correction. One isolated branch codex/audit-issues-22-23. Read both issue bodies/comments and run40279402599 artifacts/jobs; no issue/comment changes or closure.
- Baseline: npm ci zero vulnerabilities;484tests/31files, TypeScript/build and50applicable desktop/mobile policy/governance E2E passed. No new dependencies.
- Plan: preserve Oct26monitor artifact bytes/digests; capture official bin revision and catalogue separately; verify exact historical/current SHA binding; reuse existing reconciliation and unchanged fixed-parameter allocation for source-version sensitivity; recheck six research sources and alertfingerprints; add only audit-reproduction glue/tests ifneeded; produce one concise combined report and one DraftPR, no merge/adoption.
- Artifact receipts show Oct26bins SHA a5dc928c93b99794d31eaf513bc4f82a953937488aece61d004ed0ee5faf91d1. Actual Oct29official61369-byte CSV has the identical SHA; resource267d550f-c6ec-46e0-b8af-fd5a464eb098 remains present, updated2026-10-21, declaredBig5/CSV. This reobtains the exact byte revision, not merely the same row count; dates remain distinct.
- Results: raw681→661, validunique679→657;601supportedpairs (597unchanged,3coordinateedits+1addressformat=4modified),65old-only45new-only,10ambiguousgroups containing14old/13newrows, invalid1→2. Original reconciliation and all source rows are retained; no inference of20physical removals. New errors include malformed121.513.652 and reversedaxes; no guessed corrections.
- Same original method with R300/count5/separation0/cost-budgetnull across city+12districts: citybaseline1137→1109, post1224→1199, increment87→90. Threeoffive cityanchorsretained; nine district topfive sequences change. ModeBnotrebased orfalselyapproved. Recommendation separatepublicationreview, contingent on coordinate/identity investigation, not production adoption.
- Issue22: twoactualchecks returnwarning/exit0, Travel403known_unavailable, otherfive200exacthashes unchanged; allfiveportalresourceIDs/updateDates freshly confirmed. FingerprintmatchesOct26Issue22. Prior17/18closedOct20 explains recurrence; no open-issue dedup defect or codefix warranted. Existingstale, unknownpublication and commercialgeometrywarnings remain; Travel currenthashnull is not byteequality.
- Reused existing import/GIS, reconciliation, monitor and allocation functions; onlynewexecutable is a bounded frozen-evidence audit reproducer with8RED/GREEN tests and safe temporary/output paths. No fakeapproval, protectedarchive overwrite, productionwrite or interface change. Exact artifact receipts and dated reports kept below reports/audit-issues-22-23-2026-10-29; scoped Git attributes preserve originalbytes.
- Verification:492tests/32files, TypeScript/build,50applicablepolicy/governance desktop/mobile E2E,55existinggovernance tests, bothliveCLI monitors and repeatedfrozenreplay passed. Findingshash5fbf2b5d7249cd78df6fc1664bfd3f22d8e312a8e870293c56fe29bfea555921 identical after excluding execution-onlyvalidatedAt; rowevidence exact. Link/diffchecks passed; no lintscript exists. Broader unrelated E2E notrerun because no browser/runtime change; no hostedworkflow dispatch.
- Combined technical report with briefTraditionalChinese summary: docs/issues-22-23-technical-review.md. Original delivery plan requested onebranch/oneDraftPR with exacttitle and non-closing references. PR24 was subsequently created/merged externally, before the agent could create its Draft; current owner-managed commit/push instructions supersede that delivery plan. Source-quality and upstream-access limitations remain explicit.

## 2026-10-20 — Research source-monitor failure classification

- Inspected actual Actions run39209033524/job117918071962 and its Issue18 report: research Travel403 caused deliberate failure; five other sources200unchanged, approved-source monitor succeeded. Latest origin/main612d621 includes merged Shade Equity PR19; isolated codex/research-monitor-warning avoids modifying feature/data baselines.
- Bounded plan: add regressions first; recognize only the exact audited/excluded Travel endpoint's unchanged HTTP403 as warning; preserve new failures and frozen validation; show workflow warnings and issue/artifact evidence; live-check, test/build, document, commit/push. No source access bypass or automatic source adoption.
- Initial default4-worker baseline had six unrelated fixture timeouts before implementation; no assertion/timeout changes. Verification uses one worker to reduce host contention. New targeted governance suite established RED then passed29tests after the classification change.
- Final verification:31targeted governance tests and484fulltests/31files passed with one worker; application/Node TypeScript and production build passed. The exact workflow warning program compiled and emitted its warning against the actual retained report; YAML structure/failure guard manually inspected (local YAML/actionlint unavailable). No standalone lint script exists. `git diff --check` passed. Browser E2E not rerun: this change affects only offline monitoring/workflow classification; frontend build chunks and all published/raw datasets remain unchanged.
- Live read-only check executed twice: Travel403known_unavailable, five200unchanged sources, overallwarning/exit0, publicationreview_required and no published changes. Alert fingerprint c99d0a8ff16bd9228bd23ed5f90ac7b2d765d9607fa6eb09791e3a39a4031191 remained stable across checks; stale/unknown dates remained visible. Dated report/summary retained in reports/bin-policy/research-monitor-classification-2026-10-20.
- Added13regressions covering the exact blocked expectation, available-source/new403/503/timeouts, changed URL, frozen hash drift, HTTP200manualreview (including unchanged blocked bytes), readable warnings and deduplication. Independent bounded review found no outstanding high/medium regression. Neither the upstream403 itself nor action-runtime deprecation is claimed fixed.
- User requested commit/push. Changes stay on codex/research-monitor-warning; merging into main is required for future scheduled runs. The historical failed Actions execution is not rewritten, and no hosted workflow was dispatched by this task.

## 2026-10-20 — Shade Equity verified inventory-first delivery

- Delivery handoff: implementation commit `0d94343` pushed to origin/codex/shade-equity-v1 and remote SHA verified. Connected GitHub draft-PR creation returned HTTP403 Resource not accessible by integration; no PR created by this task. Complete description and manual compare link retained in docs/shade-equity-pr.md; no credential/permission bypass, main merge or deployment. User-authorized commit/push completed; PR creation requires maintainer permissions.
- Added one lazy bilingual `#/shade-equity` route and independent source/types/GIS/evidence-tier/scenario/export files. Official sources yielded 90,358 tree rows / 89,860 admitted observations; 15,053 sidewalk features / 14,896 admitted units; 56,720 pit/planter features / 50,730 admitted pits, excluding 5,816 flowerbeds. Parks and historical greening remain context; protected trees never substitute for roadside trees.
- Actual source identities, hashes, dates, raw fields and exclusions are audited. Five gzip originals preserve 69,874,202 original bytes; exact-hash restoration and same-version publication replay executed successfully. Source/body-bound derived snapshot `shade-equity-v1-8e4cfb4029d0831d`; two full independent builds share SHA256 `6683224b154200e9f321742c8f4c69d72cb0dabd4c805e3e6a8f9c21c097c3c6`. Scoped Git attributes prevent Windows newline conversion from invalidating evidence.
- Indexed projected-metre joins, holes/topology, exact district provenance, non-additive ambiguous associations and stable side-specific IDs are tested. Independent review's enclosing-hole defect was fixed RED/GREEN; actual `.prj` verification corrected district source metadata to EPSG:3826 with inverse-TM normalization. Counts remain unchanged after both fixes.
- At2m: trees45,559matched/44,274unmatched/27ambiguous; pits46,109/480/4,141. Same-source0/2/5m comparisons and real5/10/evidence/balanced examples are saved in reports/shade-equity. All real ranking cases have0eligible/0selected: official length semantics/units and comparable coverage are not established. No invented shortlist, canopy, shade, heat, vacancy or planting approval.
- Browser initially loads13,723bytes of metadata;12district chunks preserve all14,896admitted units without raw full-dataset downloads. Loading/error/retry, source-bound tolerance evidence, compact disclosure cards, selected-scope metrics, CSV formula protection and cached offline inventory are verified. Visual-verdict aligned controls with established styling; real desktop/mobile captures are saved in docs/images.
- Final checks:471tests/31files, TypeScript/production build,160desktop/mobile E2E(singleworker),2Shadeoffline,4unchangedBinPolicyoffline and2Shadeproject-base cases passed. New source scripts explicitly executed;14browser test/config files passed JavaScript syntax checks. No standalone lint script exists; no lint success claimed. `git diff --check` passed; protected Bin Policy methods/data/workflows are unchanged against origin/main.
- Verification history is explicit: a two-worker run encountered Chromium ERR_NO_BUFFER_SPACE loading an unchanged app module (159passed); full single-worker rerun passed160. The new offline test's marker-before-reload race was fixed by observing actual activation navigation. No new retries, sleeps or relaxed application assertions; concurrent-host resource exhaustion is not claimed permanently eliminated.
- Required Chinese decision guide, methodology, source audit, delivery record, README/architecture/deployment and handoff are updated. User authorized commit/push; one reviewable feature PR is prepared, never auto-merged. No live hosting deployment, hosted workflow permissions, actual field measurements or whole-app GitHub Pages migration verified. Source measurement/comparability review is the next analytical prerequisite, not an unfinished code workaround.

## 2026-10-20 — Shade Equity baseline and bounded plan

- Repository root and shared/protected-tree, policy/GIS/governance, hash-routing and deployment contracts audited. Clean starting branch head `490f649`; dedicated `codex/shade-equity-v1`. No Portfolio repository access or edits.
- Baseline commands executed: npm ci (zero vulnerabilities), 308 Vitest tests, TypeScript/production build and all 142 desktop/mobile Playwright flows passed (`PLAYWRIGHT_PORT=5230`, two workers). These npm checks are the documented PowerShell equivalent of init.sh.
- Plan: (0) audit official source bytes/identities, units, geometry and eligibility; (1) separate projected GIS validation/indexed joins and compact source-bound snapshot; (2) test-first pure evidence tiers, capacity/balanced scenarios and safe exports; (3) lazy bilingual source/quality/map/list/briefing route; (4) source reproduction, regression/browser/offline/visual checks; (5) required documentation, scoped commits and independent-review PR, never auto-merge.
- Go/no-go: no segment ranking without validated tree and sidewalk sources; no low-recorded distribution ranking without comparable coverage; absent canopy/heat and common feasibility prerequisites are global limits, never inflated per-segment issues. Pit proximity never proves occupancy/vacancy. Preserve all Bin Policy algorithms, snapshots and review gates.

## 2026-10-16 — Documentation consistency audit

- Audited all 29 tracked Markdown documents against route/components, package scripts, static summaries, service-worker behavior and current GitHub PR metadata. Documentation/harness records only; no application logic, datasets or dependencies changed.
- Updated both READMEs (missing swimming route, runtime/verification guidance), bilingual system design/tradeoffs/deployment, current session handoff, consultant decision-making report and policy version-scope/provenance notes. Replaced outdated three-type/3,256-record/CARTO/current-vulnerability handoff claims with current retained-state descriptions. Clarified root-hosting vs GitHub Pages subpath support, actual network/cache policies and offline limits.
- GitHub metadata confirms v1.1 PR #14 and v1.2 PR #15 are merged; v1.2 head `01d07aa`, merge `1280011b086f498404abf138c29f64041963e14c`. Earlier create-PR HTTP403 records remain historical evidence, not a current missing-PR claim. No hosting deployment, cloud workflow execution or operational source approval verified here.
- Corrected research-monitor date to 2026-10-16, benchmark vs example-output references and unverified Travel `Total` schema assumption. Preserved generated source reports, actual HTTP403 failures, historical dates/test counts and raw bytes.
- Recorded one implementation follow-up without changing behavior: cooling UI claims grid clusters but code currently draws up to 80 filtered individual points; general docs now describe actual behavior. Marked retired low-carbon feature as historical in the ledger.
- Final documentation checks: 29 Markdown files, 116 local link targets and 192 documented npm-run occurrences; no missing targets/scripts or UTF-8 replacement characters. Feature ledger JSON parsed successfully; all 23 changed files since the v1.2 head are Markdown/ledger only. `git diff --check` passed. Fresh functional checks: 308 tests / 23 files passed and TypeScript/production build passed. The first sandbox run could not access Vitest transform-temp files; approved unsandboxed execution passed without implementation changes. Browser E2E/preview were not rerun for these documentation-only changes; prior 142/4 results remain dated evidence.
- An external `79d42e2` documentation commit appeared during the audit; preserved it and continued on the same branch without reset or checkout. The user subsequently authorized committing and pushing the remaining documentation corrections to `codex/bin-policy-v1-2`; this does not merge those follow-up changes into main.

Historical-log note: all subsequent sections preserve the state at their original milestone. The undated legacy Status/What's Done/Next sections are historical, not the current handoff; use [session-handoff.md](session-handoff.md) for current state. Later entries can supersede earlier basemap, feature, dependency, test-count and PR statements.

## 2026-10-16 — Bin policy v1.2 completed implementation

- PR handoff: six implementation/evidence commits pushed to origin/codex/bin-policy-v1-2; connected GitHub create-PR returned HTTP403 Resource not accessible by integration. **No PR was created**, and no main merge or source adoption occurred. Full draft description, screenshots and compare link are saved in docs/bin-policy-v1.2-pr.md for the maintainer; no credential/permission bypass attempted.

- Separate original transport Mode A and review-required category-balanced Mode B at the existing route. Original `analysis.json` and `src/lib/binPolicyDecision.ts` are unchanged. No newer bus adoption, production merge, government operational workflow or other repository changes.
- Frozen research snapshot contains3,557entities:42officialvendorconcentrations,47markets,73MRTcentres and retained3,395busreferences. Tourism API/Swagger HTTP403 and235commercial context-only rows are explicit missing categories, not zero demand. Full source rows, hashes, dates, aliases and exclusions are retained; no unsupported geocoding or fabricated centroids.
- Central `policy-priority-weights-v1` defaults4/4/3/3/2/1, bounded0–10 editing/reset, independent `policy-balanced-coverage-v1` fixed-category-denominator scoring, global canonical rules, indexed exact spatial checks, deterministic relative ties, budget/count limits and11equal/default/active/±25%scenarios. SparseN<5 and missing categories are warnings, not confidence/demand estimates.
- UI explains applied weights, baseline/post/raw/weighted gains, candidate category contributions, source precision, ranking omissions and field checks. Mode B/data load only after selection. JSON/CSV preserve source/method/weight versions, quality and uncertainty; actual example reports and screenshots are committed for independent review.
- Reused v1.1 governance helpers in separate research monitoring/artifacts/deduplicated alerts and nonproduction exact-hash technical review bundles. Actual monitoring: fiveHTTP200 unchanged resources, tourism403; reported failure/exit1 intentionally, never silently approved. Cloud workflow execution and permissions remain unverified locally.
- Independent review fixes: district geometry hash/provenance binding; blocked/context-only source-category and availability guards. Added type validation and tiny-weight scaling tests. Actual analysis validation event is separate from raw archival checks. Git newline normalization was corrected only for policy raw archives, restoring originally recorded CSV bytes; committed Git objects now match source manifests without changing approved values/hashes/dates.
- Final verification: npm ci with0reportedvulnerabilities; **308tests/23files**, TypeScript/build, **142desktop/mobile E2E**, **4production-preview offline cases**, deterministic reference regeneration and diffcheck passed. No new dependencies. A prior loading/download timeout is documented; originalCSVcase passed10isolatedrepetitions and finalfullsuite passed. First-failure traces retained; no test retries/sleeps added. Vitest workers bounded4 to reduce fixture contention without losing isolation.
- Performance: actual citywide3,557refs/3,468anchors/11sensitivities around0.7–0.8sec Node on this machine, not real-phone latency. Desktop/mobile profiles passed4×CPU-throttled citywide10anchor flow under15secguard. Equal/default bothgain125rawentities;bus-1210 changesrank7→3, not measured policy effectiveness.
- Documentation/architecture/reproduction/limits: docs/bin-policy-v1.2-audit.md and bilingual methodology; sample JSON/CSV and timing in reports/bin-policy-v1.2; screenshots in docs/images. Branch and PR are prepared for independent review only; do not auto-merge.

## 2026-10-15 — Bin policy v1.2 baseline

- Main `1a048dd` contains merged v1.1 PR #14. Clean dedicated `codex/bin-policy-v1-2`; no other repositories in scope.
- Startup verification: npm ci successful with zero vulnerabilities; 186 tests, TypeScript/build and 122 desktop/mobile E2E cases passed, port5214/two workers.
- Preserve approved analysis, 2021 bus baseline and original algorithm unchanged. New policy input snapshots are research/review-required, not automatically approved by acquisition. Weights are explicit scenario assumptions; missing categories remain unavailable.
- Architecture, source audit and phased implementation plan: `docs/bin-policy-v1.2-audit.md`. Historical 2022-stopped procedure is not a current siting standard.

## 2026-10-15 — Bin policy v1.1 implementation and verification

- PR handoff: implementation commits pushed to origin/codex/bin-policy-v1-1. Connected GitHub create-PR call returned HTTP403 Resource not accessible by integration; **no PR created**, no merge/deployment. Complete draft description and manual compare link are saved in docs/bin-policy-v1.1-pr.md. Repository permissions must be resolved by its maintainer; no credential bypass attempted.

- Dedicated `codex/bin-policy-v1-1` branch, reviewable staged commits; no main merge or production deployment. Existing `analysis.json` and `src/lib/binPolicyDecision.ts` are byte-for-byte unchanged from the main baseline.
- Reconciliation preserves all 2,008 input rows and versioned JSON/CSV/summary. 576 confirmed / 42 probable relationships; 535 historical-only, 22 current-only, 13 possible location changes, 23 ambiguous groups, 130 different-scope rows and two invalid records remain distinct. Zero in the specific unresolved category does not resolve the remaining 725 non-confirmed/non-probable relationships. Tourist file rows describe named places with notes totalling 940 處, not verified physical-bin counts. Separate 806-group/1,612-bin announcement is not combined.
- Added four-source read-only monitor, safe official portal JSON metadata parser, stable Issue fingerprint, weekly/manual workflow and actual retained monitor report: HTTP 200 for all four, unchanged hashes/counts. Review-only publication checks hashes/identity/schema/coordinates/completeness, blocks filename and same-hash metadata bypasses, preserves archive provenance and regenerates associated reports before drafting a PR. Approval examples/tests are explicitly test-only, not real source approval.
- Newer official bus feed frozen: 5,374 raw / 3,453 accepted Taipei coordinates; 1,916 outside/ambiguous and five duplicate-coordinate exclusions retained. Audited 2021 default remains unchanged. Fixed 中正區/300m/5/50m-separation sensitivity gives old baseline135/223 +52 versus proposed129/218 +53; these are different populations, not intervention effects. TDX endpoints returned401 without credentials; optional adapter is tested only.
- Added small bilingual health/reconciliation/source-comparison panels, lazy audit loading, source-version association guards, explicit unknown dates, separate successful-retrieval events and offline/tile-failure notices. No paid provider/key, dependencies or unrelated dashboard behavior changes. Shared/public policy maps remain standard OSM; stable production-preview browser diagnostics loaded tiles and five candidates.
- Final evidence: npm ci succeeded; **186 unit/component/GIS/governance tests**, **122 full desktop/mobile E2E cases**, **two production-preview offline cases**, TypeScript/build and `git diff --check` passed. Independent review findings were fixed and regression-tested. Workflow YAML manually inspected; local YAML/actionlint parser unavailable; GitHub jobs, Issue/PR permissions and protected environment were not dispatched/configured by this task. A pre-existing high dependency advisory remains out of scope.
- Architecture, commands, report locations, verification details, decision table and v1.2 boundaries: `docs/bin-policy-v1.1-audit.md`, governance, reconciliation and bus-migration guides. Run `npm run dev` and visit `#/bin-policy`; use alternate PLAYWRIGHT_PORT if5173 is occupied. Screenshots are generated under ignored test-results; no public deployment preview is claimed.

## 2026-10-15 — Bin policy v1.1 baseline

- Clean `origin/main` `cfa0fb1` includes PR #11 and #13; created `codex/bin-policy-v1-1` without modifying main. Reviewed source manifests, GIS importer, allocation model, PWA and route tests. No existing workflow directory.
- Baseline: npm ci successful (one existing high advisory); 102 unit/component tests, TypeScript/build and 108 desktop/mobile E2E tests passed, port 5206 / two workers. No standalone lint command configured.
- Implementation plan and backward-compatible sidecar contract boundary: `docs/bin-policy-v1.1-audit.md`. Current default and allocation methodology remain unchanged pending reviewed migration.

## 2026-10-15 — Contextual map legend

- Replaced the fixed full-height legend with a native keyboard-accessible disclosure in the top-right corner. Only selected facility types and a confirmed user-location marker are explained; an empty map has no legend. Desktop opens initially, mobile starts collapsed; manual toggling is retained during selection and language changes.
- Changed `MapLegend.tsx`, `FacilityMap.tsx`, `App.tsx`, scoped legend styles and service-worker cache v35. Reused one marker-symbol definition instead of maintaining duplicate symbol lists. No filtering, data or marker-placement logic changed; no dependencies added.
- Added `MapLegend.test.tsx` (5 cases), `map-legend.spec.js` (3 flows on both devices), and updated the obsolete all-types-on-empty-map E2E expectation. The new browser cases failed against the previous implementation before changes.
- Verification: 102 unit/component tests, TypeScript/production build and all 108 desktop/mobile E2E cases passed (`PLAYWRIGHT_PORT=5205`, two workers). `git diff --check` passed. No standalone lint script is configured. Desktop/mobile screenshots confirm compact placement and disclosure behavior; remote OSM tiles were unavailable during capture, so tile availability is not claimed. Existing mobile header wrapping is outside this legend-only change.

## Status

### What's Done

- [x] Fetched the official Taipei Open Data accessible public off-street parking CSV (113 rows) into `data/raw/accessible-public-parking-facilities/`.
- [x] Added UTF-8-SIG/Big5/CP950-safe conversion, raw accessibility preservation, non-negative count parsing, TWD97/WGS84 detection, TWD97-to-WGS84 conversion, primary/fallback keys, and conversion-quality reporting.
- [x] Generated 113 records: 86 valid markers and 27 invalid-coordinate directory records across all 12 districts; merged them into 16,956 combined facilities.
- [x] Added shared filters, search fields, exact marker safeguards, popup/list fields, bilingual labels/notices, PWA cache entries, and a seven-view module dashboard with overview cards, district/feature charts, directory, quality, and notes views.
- [x] Added converter regression coverage for counts, accessibility normalization, and TWD97 coordinates.
- [x] Verification: `npm.cmd test` passed 56 tests; `npm.cmd run build` passed; alternate-port desktop Playwright suite passed 32 tests including the new accessible-parking flow.
- [x] Browser smoke fetched the app shell and `/data/accessible-public-parking-facilities/records.json` successfully; the standard `npm run test:e2e` port 5173 check remains unavailable because an unrelated WSL relay owns that strict port.

- [x] Added 385 green-space adoption records from `臺北市行道樹公園綠地廣場認養人資料.csv`.
- [x] Added Big5/CP950 raw-data copy, conversion, summary generation, combined facility merge, PWA cache entries, README workflow notes, feature ledger state, and focused tests for the green-space adoption layer.
- [x] Kept green-space adoption records address-only because the source has no official coordinates; no automatic geocoding or fake exact markers were added.
- [x] Added management-unit, district-code, target-attribute, target-category, adopter-name, adopter-category, road-name, range/boundary, and intersection filters.
- [x] Added searchable directory cards/popups, district summary bubbles, notices, and no ownership, real-time maintenance, plant-health, safety, boundary, legal, ranking, or recommendation claims.
- [x] Added 617 commercial EV charging and battery-swap station records from three Big5/CP950 commercial EV source files.
- [x] Added service-type classification, operator/city/city-code/address/district filters, address-based Google Maps links, district summary bubbles, notices, legend entry, PWA cache entries, README notes, and tests for the commercial EV layer.
- [x] Kept commercial EV records address-only because the source files do not include coordinates; no automatic geocoding or fake markers were added.
- [x] Added 75 gas/LPG station records from the UTF-8-SIG `臺北市加油站及加氣站分布圖.csv` source.
- [x] Converted TWD97 coordinates to WGS84 at build time and rendered exact gas/LPG markers with supplier/service/hour/status filters and nearby lookup.
- [x] Kept gas/LPG business hours, service flags, and status as source-data fields only; no real-time opening, fuel availability, price, or recommendation claims were added.
- [x] Added `drinking_fountain` to the shared `FacilityType` and drinking fountain fields to `Facility`.
- [x] Added `npm run fetch:drinking-fountains` to fetch `臺北市公共場所飲水機資訊` from Taipei Open Data into `data/raw/drinking-fountains/`.
- [x] Added drinking fountain conversion from raw API JSON with trimmed headers, district normalization, numeric parsing, place-category classification, and coordinate reporting.
- [x] Generated `public/data/drinking-fountains.json` and merged drinking fountains into `public/data/facilities.json`.
- [x] Added public drinking fountain filters for place category and opening-hour information.
- [x] Updated search, list cards, nearby results, popups, warning notices, map legend, footer, service worker cache, metadata, and README for the drinking fountain layer.
- [x] Updated Playwright e2e coverage for four datasets and drinking fountain filter/nearby flows.
- [x] Added 30 timed collection points with conservative accepted-item parsing and special-hours filtering.
- [x] Added 733 direct drinking stations with status, Taipei-only, place-type, maintenance, and photo filters.
- [x] Added local Big5/CP950 fetch/copy scripts, raw source metadata, individual JSON outputs, combined conversion, map/list/popups, notices, cache entries, README, and tests.
- [x] Added 1,184 approved used-clothing recycling boxes with village, organization, phone, search, nearby, map/list/popup, notice, cache, and local CSV workflow support.
- [x] Improved combined-layer responsiveness with deferred map updates, cache-first static data, and a list-first marker policy: broad selections hide individual pins while nearby and small single-layer results keep exact markers.
- [x] Replaced the deployed OpenStreetMap tile endpoint with CARTO's no-key light basemap after the former rendered an empty gray map in production.
- [x] Added 202 designated smoking areas from the UTF-8-SIG `臺北市指定吸菸區.csv` source.
- [x] Added source WGS84 exact markers, type/opening-hour/photo/relative-location/management filters, nearby lookup, notices, PWA cache entries, README notes, and tests for the designated smoking area layer.
- [x] Added 3,786 announced no-smoking place records from three Taipei Department of Health CSV resources.
- [x] Added mixed UTF-8-SIG/CP950 conversion, district-code normalization, WGS84/TWD97 coordinate detection, announcement-date parsing, no-smoking record type/year/source/coordinate filters, marker/legend/list/popup details, notices, PWA cache entries, README notes, and tests for the announced no-smoking place layer.
- [x] Added 483 lactation rooms from two Big5/CP950 resources with deduplication and legal-list cross-reference.
- [x] Added lactation search, filters, directory details, district summary bubbles, address-based Google Maps links, notices, PWA cache entries, and optional verified-coordinate cache support.
- [x] Added 334 riverside toilets and 393 family-friendly toilets with exact markers, focused filters, nearby results, summaries, bilingual notices, and service-worker cache entries.
- [x] Preserved specialized toilet records and cross-referenced all current family-friendly records to the general public-toilet dataset.
- [x] Added 245 motorcycle inspection stations with UTF-8-SIG conversion, district summary bubbles, brand/postal/phone filters, address-based Google Maps links, notices, cache entries, and privacy-minimized default UI.
- [x] Added 3,874 protected tree records from the UTF-8-SIG `樹籍資料匯出-202603201657.csv` source with exact coordinates.
- [x] Added protected tree ID/species/scientific-name/English-name/location-type/management-unit/diameter/circumference/coordinate-quality filters, exact markers for narrowed views, list/popup fields, bilingual notices, cache entries, README notes, and tests.
- [x] Added 227 pay.taipei cardless parking lot records from the UTF-8-SIG `pay.taipei支援無卡進出停車場清單_20260211 (1).csv` source.
- [x] Added support-status, operator, operator ID, postal code, postal-code type, road, phone/note, stopped-service hint, basement, operator/platform address, location-precision, and geocoding-status filters.
- [x] Kept pay.taipei parking records address-only because the source has no official coordinates; the app uses district summary bubbles and address-based Google Maps lookup links.

### What's In Progress

- [x] No active feature work remains for feat-029.

### What's Next

1. Refresh source CSVs before publishing when newer snapshots are available.

## Blockers / Risks

- [ ] The pedestrian-bin CSV is absent at `/Users/Leo/Downloads/●行人專用清潔箱總表.csv`; converter fallback uses `public/data/bins.json`.
- [ ] The dog-waste bag box CSV is absent at `/Users/Leo/Downloads/狗便袋箱位置總表 .csv`; converter fallback uses `public/data/dog-waste-bag-boxes.json`.
- [ ] Public drinking fountain data is a fetched API snapshot, not live runtime data.
- [ ] Timed collection capabilities are conservatively inferred from notes; unknown values are intentionally not treated as false.
- [ ] Direct drinking station status and sampling dates are listed-data snapshots, not real-time guarantees.
- [ ] Used-clothing box coordinates include 29 outliers; they remain listed and are excluded from map rendering.
- [ ] Used-clothing box availability and accepted-item rules are not real-time.
- [ ] Lactation-room sources contain no coordinates; exact nearby sorting remains unavailable until coordinates are manually verified.
- [ ] Lactation-room opening hours, equipment, availability, and venue rules are not real-time.
- [ ] Toilet cleanliness, maintenance, opening status, equipment counts, and award fields are snapshot data rather than real-time guarantees.
- [ ] Motorcycle inspection station business hours, service status, and inspection rules are snapshot/public-data references, not real-time guarantees.
- [ ] Electric motorcycle charging station availability, business hours, charger specifications, pricing, and on-site rules are snapshot/public-data references, not real-time guarantees.
- [ ] Commercial EV charging and battery-swap station availability, fees, payment methods, membership rules, equipment specs, and battery inventory are snapshot/public-data references, not real-time guarantees.
- [ ] Gas/LPG station business hours, fuel/LPG supply, pricing, self-service availability, and operating status are snapshot/public-data references, not real-time guarantees.
- [ ] Designated smoking area opening hours, on-site usability, legal applicability, health interpretation, and complete legal boundaries are snapshot/public-data references, not real-time guarantees or advice.
- [ ] Announced no-smoking place points are source-location references, not complete legal boundaries, real-time enforcement status, legal advice, health advice, smoking advice, or on-site signage guarantees.
- [ ] Protected tree records are source-data lookup points, not real-time tree health, collapse-risk, pruning/transplant permit, land-ownership, cadastral-boundary, maintenance-progress, legal-advice, or tourism-ranking data.
- [ ] pay.taipei cardless parking records have no official coordinates and do not represent real-time parking availability, real-time operating status, parking fees, payment success, cardless entry or exit success, exact entrance location, navigation advice, legal parking determination, consumer advice, or official endorsement.
- [ ] Green-space adoption records have no official coordinates and do not represent land or facility ownership, complete maintenance responsibility, real-time maintenance status, plant health, public safety judgment, facility boundaries, legal advice, official ranking, or official recommendation.
- [ ] `npm audit --audit-level=moderate` previously reported the known Vite/esbuild dev-server advisory with a breaking Vite upgrade path.

## Decisions Made

- **Keep one `Facility` model**: Pedestrian bins, dog-waste bag boxes, public toilets, and public drinking fountains remain distinct without duplicating the UI.
- **Keep API access out of the frontend**: The app loads static JSON only; Taipei Open Data access is handled by `scripts/fetchDrinkingFountains.ts`.
- **Keep drinking fountains scoped to public-place equipment**: Labels avoid implying complete coverage of every outdoor direct-drinking station in Taipei.
- **Do not add dashboard charts**: The app has no existing dashboard surface.
- **Do not geocode lactation rooms automatically**: Address-only records use district summaries and address-based Google Maps links until verified coordinates are added.
- **Keep specialized toilet layers separate**: Cross-reference matches aid traceability but do not merge away source-specific fields.
- **Hide responsible person by default**: `responsiblePersonName` remains in JSON but is not shown in normal cards/popups.
- **Skip optional nearby shortcut buttons**: The existing nearby button already respects selected facility layers.
- **Use a strict E2E dev server**: Playwright always starts this app on port 5173 and fails fast if the port is occupied, preventing accidental tests against another local Vite app.
- **Do not geocode electric motorcycle charging stations automatically**: Address-only records use district summaries and address-based Google Maps links until verified coordinates are added.
- **Do not geocode commercial EV charging/swap stations automatically**: Address-only records use district summaries and address-based Google Maps links until verified coordinates are added.
- **Convert gas/LPG station coordinates offline**: Source TWD97 coordinates are converted during data conversion; frontend stays on static WGS84 JSON.
- **Keep broad map views list-first**: Rendering hundreds of individual Leaflet markers blocks mobile interaction. Broad selections hide exact pins; nearby results and small single-type selections render them.
- **Use CARTO for base tiles**: The previous OpenStreetMap tile endpoint failed to render in the deployed app; CARTO preserves a no-key static Leaflet map.
- **Keep designated smoking areas as lookup data**: The layer shows source fields and nearby distance only; UI copy avoids smoking recommendations, health advice, legal interpretation, and current-availability claims.
- **Keep announced no-smoking places as lookup data**: The layer complements designated smoking areas but does not claim complete no-smoking boundaries, enforcement status, legal interpretation, health advice, or smoking advice.
- **Keep protected trees in the shared facility surface**: The app has no standalone dashboard module, so protected trees use the existing map/list/filter/popup workflow.
- **Keep pay.taipei parking address-only**: The source has addresses but no official coordinates, so no automatic geocoding or exact parking markers were added.
- **Keep green-space adoption records address-only**: The source has location descriptions but no official longitude/latitude, so the UI uses district summaries, directory search, and address-based Google Maps lookup links.

## Files Modified This Session

- `scripts/fetchGreenSpaceAdoptionRecords.ts` - Added local CSV copy and metadata script for the Taipei green-space adoption dataset.
- `scripts/convertGreenSpaceAdoptionRecords.ts` - Added Big5/CP950 conversion, category classification, parsed-road/range/intersection flags, and address-only facility mapping.
- `scripts/buildGreenSpaceAdoptionSummary.ts` - Added summary generation for districts, management units, target categories, adopter categories, and road names.
- `scripts/convertBins.ts` - Merged green-space adoption records into combined static facility output and public amenity totals.
- `src/types.ts`, `src/utils/facilityUtils.ts`, `src/components/*`, `src/i18n.ts`, `src/App.tsx` - Added the shared facility type, focused filters, labels, district summaries, popup/list fields, and interpretation notices.
- `public/data/green-space-adoption-records/records.json`, `public/data/green-space-adoption-records/summary.json`, `public/data/facilities.json`, `public/data/conversion-report.json`, `public/data/public-amenities-summary.json` - Regenerated static data with the new layer.
- `public/service-worker.js`, `README.md`, `package.json`, `tests/e2e/bin-map.spec.js`, `scripts/newFacilityConverters.test.ts`, `src/utils/facilityUtils.test.ts`, `feature_list.json`, `progress.md` - Updated cache, docs, scripts, regression coverage, and harness state.
- `scripts/fetchDrinkingFountains.ts` - Added Taipei Open Data API fetch with pagination and raw resource index output.
- `scripts/convertDrinkingFountains.ts` - Added drinking fountain conversion, district normalization, category classification, and coordinate reporting.
- `scripts/convertBins.ts` - Merged drinking fountains into combined facility conversion.
- `src/types.ts` - Added `drinking_fountain` and drinking fountain fields.
- `src/utils/facilityUtils.ts` - Added drinking fountain search/filter behavior and place-category/district helpers.
- `src/utils/facilityUtils.test.ts` - Added drinking fountain regression tests.
- `src/App.tsx` - Added drinking fountain filter state and marker coordinate exclusion.
- `src/components/DrinkingFountainFilters.tsx` - Added place-category and opening-hour filters.
- `src/components/FacilityTypeFilter.tsx`, `FacilityList.tsx`, `FacilityPopup.tsx`, `FacilityMap.tsx`, `MapLegend.tsx`, `WarningNotice.tsx` - Added drinking fountain labels, details, notice, and marker.
- `src/i18n.ts` - Added drinking fountain bilingual labels and notices.
- `src/styles.css` - Updated facility type layout and fountain marker styling.
- `public/service-worker.js`, `index.html` - Updated cache and metadata for the drinking fountain layer.
- `data/raw/drinking-fountains/` - Added raw Taipei Open Data API snapshot and resource index.
- `public/data/drinking-fountains.json` - Generated drinking fountain dataset.
- `public/data/facilities.json` - Regenerated combined dataset.
- `public/data/conversion-report.json` - Regenerated conversion report with drinking fountain source.
- `tests/e2e/bin-map.spec.js` - Added four-dataset, drinking fountain filter, and nearby-flow coverage.
- `package.json` - Added fetch and drinking-fountain conversion scripts.
- `README.md` - Documented the drinking fountain static data workflow and disclaimer.
- `feature_list.json`, `progress.md` - Updated harness state.
- `src/components/FacilityMap.tsx`, `index.html` - Switched the Leaflet base tiles and preconnects from OpenStreetMap to CARTO.
- `tests/e2e/bin-map.spec.js` - Added a regression assertion for the deployed tile host.
- `scripts/fetchDesignatedSmokingAreas.ts` - Added local CSV copy and metadata script for the Taipei designated smoking area dataset.
- `scripts/convertDesignatedSmokingAreas.ts` - Added UTF-8-SIG/CP950 fallback parsing, WGS84 coordinate validation, type/opening-hour/manager classification, and summary generation.
- `scripts/convertBins.ts` - Merged designated smoking areas into combined static facility output.
- `src/types.ts`, `src/utils/facilityUtils.ts`, `src/components/*`, `src/i18n.ts`, `src/App.tsx` - Added the shared facility type, filters, labels, marker, popup/list fields, and notices.
- `public/data/designated-smoking-areas.json`, `public/data/designated-smoking-area-summary.json`, `public/data/facilities.json`, `public/data/conversion-report.json` - Regenerated static data with the new layer.
- `public/service-worker.js`, `README.md`, `package.json`, `tests/e2e/bin-map.spec.js`, `scripts/newFacilityConverters.test.ts`, `src/utils/facilityUtils.test.ts` - Updated cache, docs, scripts, and regression coverage.
- `scripts/fetchAnnouncedNoSmokingPlaces.ts`, `scripts/convertAnnouncedNoSmokingPlaces.ts` - Added local CSV copy and mixed-encoding conversion for announced no-smoking places and smoke-free parks/green spaces.
- `scripts/convertBins.ts` - Merged announced no-smoking places into combined static facility output.
- `src/types.ts`, `src/utils/facilityUtils.ts`, `src/components/*`, `src/i18n.ts`, `src/App.tsx` - Added the shared facility type, focused filters, labels, marker, popup/list fields, and no legal-boundary/enforcement/advice notices.
- `public/data/announced-no-smoking-places.json`, `public/data/announced-no-smoking-place-summary.json`, `public/data/facilities.json`, `public/data/conversion-report.json` - Regenerated static data with the new layer.
- `public/service-worker.js`, `README.md`, `package.json`, `tests/e2e/bin-map.spec.js`, `scripts/newFacilityConverters.test.ts`, `src/utils/facilityUtils.test.ts` - Updated cache, docs, scripts, and regression coverage for the no-smoking layer.

## Evidence of Completion

- [x] `npm run data:fetch:green-space-adoption` copied the Big5/CP950 source CSV into `data/raw/green-space-adoption-records/`.
- [x] `npm run convert:facilities` generated 16,843 facilities, including 385 green-space adoption records.
- [x] `npm test` passed 55 unit/converter tests.
- [x] `npm run build` passed after the green-space adoption layer.
- [x] `npm run test:e2e` passed 62 desktop/mobile Playwright tests after the green-space adoption E2E flow was added.
- [x] `npm run fetch:drinking-fountains` fetched 144 raw public drinking fountain records.
- [x] `npm run convert:facilities` generated 3,400 total facilities: 1,197 pedestrian bins, 510 dog-waste bag boxes, 1,549 public toilets, and 144 public drinking fountain locations.
- [x] Drinking fountain conversion generated 1,086 total drinking fountain units across all 12 Taipei districts with no invalid or outlier fountain coordinates.
- [x] `conversion-report.json` records the `臺北市公共場所飲水機資訊` source, 144 valid rows, and no drinking fountain coordinate errors.
- [x] `npm test` passed 16 utility tests.
- [x] `npm run build` passed.
- [x] `npm run test:e2e` passed 20 desktop/mobile Playwright tests.
- [x] `npm run convert:bins` generated 4,163 facilities: 30 timed collection points and 733 direct drinking stations in addition to the existing four layers.
- [x] Direct drinking conversion preserved 695 Taipei and 38 outside-Taipei records.
- [x] `npm test` passed 22 utility/converter tests.
- [x] `npm run build` passed.
- [x] `npm run test:e2e` and `./init.sh` passed 24 desktop/mobile Playwright tests.
- [x] Responsive smoke at 390px and 1440px found no horizontal overflow with six facility buttons.
- [x] `npm run convert:bins` generated 5,347 facilities, including 1,184 used-clothing recycling boxes from 48 organizations and 367 villages.
- [x] `npm test` passed 24 utility/converter tests.
- [x] `npm run build` passed.
- [x] `npm run test:e2e` and `./init.sh` passed 26 desktop/mobile Playwright tests.
- [x] Repeat visits now read static facility JSON from the service-worker cache while deployments refresh it through the versioned cache.
- [x] `npm run convert:bins` generated 5,830 facilities, including 483 lactation rooms across all 12 Taipei districts.
- [x] Lactation conversion cross-referenced all current records with the legal-required list and parsed all provided certification dates.
- [x] `npm run convert:bins` generated 6,557 facilities, including 334 riverside toilets and 393 family-friendly toilets.
- [x] Both new toilet datasets decoded as CP950 and produced 727 valid WGS84 coordinates with no outliers.
- [x] `npm test` passed 33 unit/converter tests and `npm run test:e2e` passed 34 desktop/mobile tests.
- [x] `npm run convert:bins` generated 6,802 facilities, including 245 motorcycle inspection stations across 12 districts and 9 brands.
- [x] `npm test` passed 35 unit/converter tests.
- [x] `npm run build` passed.
- [x] `npm run test:e2e` passed 38 desktop/mobile Playwright tests.
- [x] `npm run data:fetch:electric-motorcycle-charging-stations` copied the UTF-8-SIG 398-row source CSV into `data/raw/electric-motorcycle-charging-stations/`.
- [x] `npm run convert:bins` generated 7,200 facilities, including 398 electric motorcycle charging stations across all 12 districts.
- [x] `npm test` passed 37 unit/converter tests.
- [x] `npm run build` passed.
- [x] `npm run test:e2e` and `./init.sh` passed 40 desktop/mobile Playwright tests.
- [x] `npm run data:fetch:commercial-ev` copied the three Big5/CP950 commercial EV charging/swap source CSVs into `data/raw/commercial-ev-charging-swap-stations/`.
- [x] `npm run data:convert:commercial-ev` generated 617 commercial EV charging/swap station records and summary JSON.
- [x] `npm run convert:bins` generated 7,817 facilities, including 240 commercial electric-car charging records, 12 commercial electric-motorcycle charging records, and 365 commercial electric-motorcycle battery-swap records.
- [x] Commercial EV records are all `address_only` and span all 12 Taipei districts; no fake coordinates were generated.
- [x] `npm test` passed 39 unit/converter tests.
- [x] `npm run build` passed.
- [x] `npm run test:e2e` and `./init.sh` passed 42 desktop/mobile Playwright tests.
- [x] `npm run data:fetch:gas-lpg-stations` copied the UTF-8-SIG gas/LPG source CSV into `data/raw/gas-lpg-stations/`.
- [x] `npm run convert:bins` generated 7,892 facilities, including 75 gas/LPG stations with 75 valid converted coordinates across all 12 districts.
- [x] `npm test` passed 41 unit/converter tests.
- [x] `npm run build` passed.
- [x] `npm run test:e2e` and `./init.sh` passed 44 desktop/mobile Playwright tests.
- [x] Added a list-first marker-rendering policy: broad selections mount no individual markers, while narrowed single-type/district views and nearby results retain exact markers.
- [x] `./init.sh` passed 41 unit/converter tests, production build, and 46 desktop/mobile Playwright tests after the marker policy update.
- [x] `./init.sh` passed 41 unit/converter tests, production build, and 48 desktop/mobile Playwright tests after the CARTO base-map fix.
- [x] `npm run data:fetch:designated-smoking-areas` copied the UTF-8-SIG 202-row source CSV into `data/raw/designated-smoking-areas/`.
- [x] `npm run convert:facilities` generated 8,094 facilities, including 202 designated smoking areas.
- [x] Targeted converter/filter tests passed with 43 tests before final full verification.
- [x] `./init.sh` passed 43 unit/converter tests, production build, and 50 desktop/mobile Playwright tests after the designated smoking area layer.
- [x] `npm run data:fetch:no-smoking` copied three announced no-smoking CSV resources into `data/raw/announced-no-smoking-places/`.
- [x] `npm run convert:facilities` generated 11,880 facilities, including 3,786 announced no-smoking place records.
- [x] Targeted converter/filter tests passed with 45 tests.
- [x] `npm run build` passed after the announced no-smoking layer.
- [x] `npm run test:e2e` passed 52 desktop/mobile Playwright tests, including the announced no-smoking flow.
- [x] `./init.sh` passed 45 unit/converter tests, production build, and 52 desktop/mobile Playwright tests after the announced no-smoking layer.
- [x] `npm run data:fetch:clean-needle` copied the CP950 clean needle source CSV into `data/raw/clean-needle-exchange-service-points/`.
- [x] `npm run convert:facilities` generated 12,357 facilities, including 88 clean needle service point records across all 12 districts.
- [x] Targeted converter/filter tests passed with 49 tests.
- [x] `npm run build` passed after the clean needle layer.
- [x] `npm run test:e2e -- --grep "clean needle"` passed desktop/mobile Playwright coverage for the clean needle flow.
- [x] `npm run test:e2e` passed 56 desktop/mobile Playwright tests after the clean needle layer.
- [x] `./init.sh` passed 49 unit/converter tests, production build, and 56 desktop/mobile Playwright tests after the clean needle layer.
- [x] `npm run data:fetch:protected-trees` copied the UTF-8-SIG protected tree source CSV into `data/raw/protected-trees/`.
- [x] `npm run convert:facilities` generated 16,231 facilities, including 3,874 protected tree records.
- [x] `npm test` passed 51 unit/converter tests.
- [x] `npm run build` passed after the protected tree layer.
- [x] `npm run test:e2e -- --grep "protected trees"` passed desktop/mobile Playwright coverage for the protected tree flow.
- [x] `npm run test:e2e` passed 58 desktop/mobile Playwright tests after the protected tree layer.
- [x] `./init.sh` passed 51 unit/converter tests, production build, and 58 desktop/mobile Playwright tests after the protected tree layer.
- [x] `npm run data:fetch:pay-taipei-parking` copied the UTF-8-SIG pay.taipei cardless parking source CSV into `data/raw/pay-taipei-cardless-parking-lots/`.
- [x] `npm run convert:facilities` generated 16,458 facilities, including 227 pay.taipei cardless parking lot records.
- [x] `npm test` passed 53 unit/converter tests.
- [x] `npm run build` passed after the pay.taipei parking layer.
- [x] `npm run test:e2e -- --grep "pay.taipei"` passed desktop/mobile Playwright coverage for the pay.taipei parking flow.
- [x] `npm run test:e2e` passed 60 desktop/mobile Playwright tests after the pay.taipei parking layer.
- [x] `./init.sh` passed 53 unit/converter tests, production build, and 60 desktop/mobile Playwright tests after the pay.taipei parking layer.

## Notes for Next Session

## Public bin allocation decision support MVP — 2026-10-15

- Feature `feat-041`, branch `codex/bin-policy-mvp`; original workspace clean. Added isolated `#/bin-policy` lazy route and policy-specific map, leaving shared discovery behavior and older source snapshots intact.
- Phase 0: read repository architecture and source metadata; npm ci, baseline 72 tests and build passed. Baseline full E2E had 18 obsolete failures expecting collapsed data-limit text to be visible; updated nine test flows to open the disclosure first. No corresponding product behavior was changed.
- Phase 1: official refreshed main bin CSV has 681 source rows / 679 valid unique coordinates, versus original 1197-record local snapshot. Official bus archive has 3407 features / 3395 accepted references, 11 duplicate-coordinate candidates and one outside/ambiguous district exclusion. Added official district polygons for exact point containment; five near-duplicate reference pairs within 5m are reported without merging. Original CSV/ZIP, hashes, retrieval/resource dates, raw input evidence, archive timestamps and CRS discrepancy are retained separately. No Metro OD flows, petition locations or IoT sensors integrated.
- Phase 2: pure `greedy-equal-reference-coverage-v1`, Haversine inclusive-radius coverage, stable-ID ties, no double-counting, budget/count/separation limits, cross-boundary baseline bins, baseline and alternate-radius scenario comparisons; unit/GIS regression coverage.
- Phase 3: bilingual scenario controls, map toggles, ordered numbered field-review candidates and input evidence, baseline uncovered-reference list, JSON/CSV exports with source/method IDs, print briefing, historical-data notice, loading/error/retry/empty states.
- Phase 4: 97 unit/GIS tests passed; full E2E 102/102 passed on desktop/mobile; final focused policy flow 16/16 passed, including exports and no policy GIS request in ordinary discovery. Production TypeScript/Vite build passed. Screenshots captured via Playwright in test-results; desktop scenarios and mobile geometry reviewed. External map tiles were not fully loaded at capture; point layers and briefing/list were functional.
- Reproduce: `npm ci`, `npm run data:convert:bin-policy -- data/raw/bin-policy/v1-14c24bcdbade`, `npm test`, `npm run build`, `npm run test:e2e -- --workers=2`, then open `#/bin-policy` in dev/preview.
- Remaining limits: bus geometry dated 2021, no bus .prj (actual geographic values retained), straight-line/equal-reference proxy only, field/jurisdiction/collection validation required. No new npm dependencies. Initial npm ci reported a pre-existing high advisory; dependency remediation is outside this policy feature.

## Public school sports navigation cleanup — 2026-09-04

- Removed the user-facing `運動與設施 / Sports and Facilities` summary view while retaining the sport filter for direct search.
- Localized `duplicateAgencyCodes` as `重複機關代碼` in Chinese Data Quality output.
- Increased shared bulky-filter column and row gaps so filters and the CSV action remain visually separated across the dashboard modules.
- Added desktop/mobile E2E coverage for the removed tab and localized quality label.
- Verification: focused Playwright passed 2/2; `npm test` passed 72 tests; `npm run build` passed.

## Industrial reuse directory cleanup — 2026-09-04

- Removed the empty `核准再利用量 / Approved Reuse Capacity` view from the industrial-waste reuse dashboard.
- The converter now records rows missing both an operator name and control number in Data Quality but excludes them from customer-facing records and the directory. Current generated output contains 32 identifiable records.
- Added a converter RED/GREEN regression test and desktop/mobile E2E coverage for the removed tab and identifiable directory rows.
- Verification: `npm test` passed 72 tests; focused Playwright passed 2/2; `npm run build` passed.

## New dashboard module test coverage — 2026-08-28

- Added seven generated-data contract tests for swimming pools, certified bathhouses, and recycling analytics: coordinate bounds, string preservation, certification date/status shapes, ROC-to-Gregorian conversion, non-district recycling rows, and numeric import ranges.
- Added three route-level smoke flows, exercised on desktop and mobile, for swimming-pool district filtering, bathhouse certification-result filtering, and recycling period selection.
- Verification: `npm test` passed 71 tests; focused Playwright smoke run passed 6 tests across desktop and mobile.

## Regression test refresh — 2026-08-27

- Updated the main-map Playwright baseline from the obsolete all-types-selected/CARTO assumptions to the current empty-selection/OpenStreetMap behavior.
- Added isolated desktop/mobile coverage for initial empty selection, replacement of the active facility type, and clearing an active type; removed obsolete assertions that expected selected-type notices under an empty selection.
- Verification: focused Playwright regression passed 8/8; `npm test` passed 64 unit/converter tests.

## Blank-page recovery — 2026-08-27

- Changed service-worker handling so hashed JavaScript/CSS assets use network-first retrieval, preventing a newly deployed page shell from combining with an obsolete cached bundle.
- Reload once when a new service-worker controller takes over, and added an application error boundary with a customer-facing refresh recovery state instead of a blank page.
- Verification: `npm run build` and `npm test` passed (64 tests).

## Optional English basemap labels — 2026-08-27

- Added a persisted map-label preference to the shared Leaflet map. `Local names` uses the default OpenStreetMap tiles; `English` uses Wikimedia's international `osm-intl` tiles with English requested.
- The selector explicitly states that it changes only basemap labels. Official source names, addresses, districts, and records remain in their original language to preserve source fidelity.
- Verification: `npm run build` passed.

## Default filter-state and cooling tab polish — 2026-08-27

- Changed the shared map's initial facility-type state to empty, so first load starts without selected facility markers or district summary bubbles.
- Matched the cooling primary and comfort-need buttons to the shared compact pill-tab format used by the swimming-pool module.
- Verification: `npm run build` and `npm test` passed (64 tests).

## Interaction and localization polish — 2026-08-27

- Converted shared facility-type selection to single-select: selecting a different type replaces the prior type; selecting the active type clears it. Empty selection keeps the shared map free of district-summary markers.
- Localized the public-school and industrial-waste Data Quality labels, translated public-school campus-opening weekday/weekend labels, and brought cooling primary tabs in line with the shared compact tab style.
- Added contextual module subtitles to the common app header for bulky waste, unused medicine, industrial reuse, public-school sports, and cooling locations.
- Verification: `npm run build` and `npm test` passed (64 tests).

## Final navigation and data cleanup — 2026-08-27

- Removed the low-carbon sustainable community certification route, navigation entry, source snapshot, generated JSON, converter/fetch scripts, package commands, README entries, and PWA cache entries at the user's request.
- Changed the service navigation to one centered, horizontally scrollable row; it includes all retained modules and places the back-to-map link last for routed modules.
- An empty facility-type selection now suppresses all district summary markers on the shared map while preserving the established utility behavior used by detailed filters and tests.
- Verification: `npm run build` and `npm test` passed (64 tests).

## Cross-module UX and data repair — 2026-08-27

- Unified the service-navigation alignment around the app title, centered the service links, and made the back-to-map link the final navigation option for routed modules.
- Replaced the key-gated basemap URL with OpenStreetMap tiles, enabled deselecting all facility types, localized unused-medicine data-quality labels, formatted industrial reuse tonnes to two decimal places, and added bounded record cards for swimming pools.
- Re-fetched the low-carbon source as raw bytes and decoded CP950 during conversion; the regenerated records now retain source fields, district/village data, certification levels, and achievement dates. Cooling-spot names also remove the visible leading replacement marker.
- Verification: `npm run build` and `npm test` (64 tests) passed.

## District Recycling Analytics — 2026-08-21

- Added `#/recycling-analytics` for official Taipei district-cleaning-team monthly recycling volumes. It includes selected-period KPIs, district ranking, monthly trend, matching-period YoY, and district/year/month filters.
- Converted ROC years to Gregorian years, uses official administrative district codes, and retains the non-district `其他` rows in local data while excluding them from the 12-district comparison.
- The module explicitly labels the values as recycling volume, not recycling rate, efficiency, or environmental performance; it has no fabricated facility markers or unsupported choropleth geometry.

## Certified Bathhouses — 2026-08-17

- Added `#/certified-bathhouses`, an address-directory module for the official Taipei hygiene self-management certification record for bathhouse businesses.
- Preserved the five actual source fields, derived Taipei districts without changing source addresses, calculated validity only for unambiguous YYYYMMDD dates, and added result/district/validity/text filters, result distribution, CSV export, and safe Google Maps address lookup.
- The source has no official coordinates or phone numbers. No runtime geocoding, fabricated markers, or nearby-distance claims were added; current certification, opening, safety, and service status remain subject to agency and establishment confirmation.

## Taipei Swimming Pool Finder — 2026-08-14

- Added `#/swimming-pools` with local records from the official public/private swimming-pool CSV, validated official coordinates, district and operator filters, explicit nearby sorting, map, directory, contact links, and filtered CSV export.
- The current official CSV has 84 rows and exactly eight fields; it does not expose structured lifeguard data despite the dataset title. The module makes no real-time opening, staffing, water-quality, availability, price, or safety claims.
- Freshness metadata is preserved separately: resource update 2023-03-22, coverage end 2024-09-19, metadata update 2025-03-18.

## Low-Carbon Sustainable Community Certification — 2026-08-14

- Added `#/low-carbon-sustainable-communities`, a static bilingual administrative certification registry for the official `低碳永續家園評等認證名單` CSV snapshot.
- Preserved all six official fields and raw values. Actual current-level values are 銀級, 銅級, and 報名成功; they are normalized only for labels, filters, and distributions.
- Added local data conversion, district/village/level/date filtering, overview, level and district distributions, achievement-year distribution, directory, CSV export, data-quality summary, PWA caching, and explicit non-emissions/non-ranking interpretation note. No geographic markers or geocoding were added because the source has no official coordinates.

## Map-first information hierarchy — 2026-08-13

- Moved the shared public-amenities map before the search and filter controls, so the map is the first task surface after the site header.
- Replaced the page-level facility-type grid with a dedicated map-layer panel beside the map, stacked below it on narrow screens. It preserves all 22 type filters and the selected count without covering map points.
- Consolidated map-data limitations into an accessible `<details>` disclosure, and kept the source-use notice as a separate `<details>` disclosure after results. Complete source-specific reminders remain available without displacing the map.
- Verification: `npm.cmd test` passed 64 tests; `npm.cmd run build` passed; focused main-map Playwright regression passed on desktop and mobile; browser smoke reviewed desktop and mobile map-layer placement.

## Cooling dashboard information hierarchy — 2026-08-13

- Reframed the cooling-spot navigation around four user goals: explore, browse, compare, and data/help. Secondary options appear only within their relevant goal.
- The search view retains its direct filters and comfort-need controls. Map and directory views now place those controls in a collapsed results-refinement panel; comparison and data pages avoid exposing irrelevant controls and show a clear-filter action when a prior filter still affects the numbers.
- Verification: `npm.cmd test` passed 64 tests; `npm.cmd run build` passed; focused cooling-spot Playwright coverage passed on desktop and mobile; browser smoke review confirmed desktop and 393 px mobile hierarchy.

## Taipei Cooling & Comfort Spots — 2026-08-13

- Started a separate, map-first static module at `#/cooling-comfort-spots` using the official Environmental Protection Department CP950/Big5 CSV, preserving fields for environment, coordinates, contacts, opening hours, amenities, highlights, and notes.
- The module deliberately treats location and amenity values as a reference snapshot: no current-opening, equipment-working, accessibility, emergency-shelter, crowding, or heat-safety claims are made.
- Added conservative amenity normalization, raw-text opening-hour preservation, customer comfort-need matching, local-only nearby radius filtering, CSV export, grid clustering for broad map results, and source-quality reporting. The source yielded 494 records, 491 mappable coordinates, and all 12 Taipei districts.
- Verification: `npm.cmd test` passed 64 unit/converter tests; `npm.cmd run build` passed with the cooling map kept in a lazy-loaded chunk; focused Playwright passed desktop and mobile on isolated ports 5175 and 5176.

## Public School Sports Venue Search — 2026-07-27

- Added the official UTF-8 Education Department CSV snapshot for Taipei municipal school campus-opening times and a static converter that preserves all seven official fields as strings.
- Added a directory-first route at `#/public-school-sports-venues`, with sport/district/day/time/booking/text filters, source-text details, conservative derived schedule labels, CSV export, district/sport/booking/data-quality views, and PWA caching.
- No location, phone, booking URL, price, availability, facility quality, or pickleball compatibility is inferred. The current source schedule text contains no explicit sport names, so all schools correctly remain `Sport not specified` rather than being assigned sports from campus access alone.
- Verification: `npm.cmd run data:convert:public-school-sports-venues` wrote 224 records; `npm.cmd test` passed 61 tests; `npm.cmd run build` passed; the new desktop and mobile Playwright checks passed. Full Playwright run on isolated port 5174 had 67 passing tests and one unrelated existing desktop CARTO tile-image load timeout.

Start with `AGENTS.md`, then inspect `feature_list.json` and `progress.md`. The bulky-waste module is a dedicated directory route (`#/bulky-waste-collection-booking`), deliberately separate from map facilities because the source has no coordinates or full service-location addresses.

## Unused Medicine Collection Stations — 2026-07-21

- Added a CP950 static converter, address-only customer directory route (`#/unused-medicine-collection-stations`), local records/summary cache, filters, charts, sorting, pagination, phone/address copy actions, external map search links, and filtered CSV export.
- The converter preserves the six official source fields, derives district only when the address contains a Taipei district, and reports duplicate rows, missing names/addresses, malformed phones, unknown categories, and unresolved districts in `conversion-report.json`.
- The module does not create markers or geocode addresses and its disclaimer avoids operating-status, acceptance, pharmacist, home-visit, fee, disposal-outcome, and medical-advice claims.
- Verification: `npm.cmd run data:convert:unused-medicine-collection-stations` generated 378 records across 12 districts and 2 source categories; `npm.cmd run convert:facilities`, `npm.cmd test` (57 tests), and `npm.cmd run build` passed.

## Code Review Follow-up — 2026-07-21

- Fixed the unused-medicine mobile dial links so extensions are not concatenated into the base phone number; extensions remain display/copy text only.
- Made the overview's top-district card derive from the active filters, added explicit source-category validation, and added converter plus route-level browser regression coverage.
- Verification: `npm.cmd test` passed 58 tests and `npm.cmd run build` passed. The focused Playwright command could not start because port 5173 is occupied by an existing local server.

## Cleanup Pass — 2026-07-21

- Removed duplicate directory-route state in `src/App.tsx` in favor of one validated route value.
- Reworked the unused-medicine converter into readable, single-purpose conversion steps while retaining its data contract and generated output.
- Behavior lock and verification: static conversions succeeded; `npm.cmd test` passed 58 tests; `npm.cmd run build` and `git diff --check` passed.

## Bulky Waste Collection Booking — 2026-07-16

- Added `scripts/convertBulkyWasteCollectionBookings.ts`, using actual CP950/Big5 headers with tolerant header matching, source-field preservation, clear-delimiter village splitting, deduplication, and data-quality reporting for duplicate rows, missing districts, malformed phone values, and empty service areas.
- Generated `public/data/bulky-waste-collection-booking/records.json` and `summary.json` from the official Taipei Open Data CSV; the current source produced 65 records.
- Added a bilingual, directory-only module with overview, district, team, village, directory, and notes views; filters update metrics and rows, and the directory supports sorting, pagination, clickable phone links, copying, and filtered CSV download.
- Added the hash route, navigation entry, PWA cache entries, README documentation, converter tests, and conversion-report quality source.
- Verification: `npm.cmd run data:convert:bulky-waste-collection-booking`, `npm.cmd run convert:facilities`, `npm.cmd test` (57 tests), and `npm.cmd run build` passed. Full Playwright regression was blocked because port 5173 was already in use by an existing local server.
