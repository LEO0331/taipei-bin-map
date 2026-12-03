# Session Handoff

Last reviewed: **2026-12-02 Asia/Taipei**. Historical milestones remain in [progress.md](progress.md).

## Current work — four-source amenity expansion (feat-052)

- User authorized all four researched additions: Wednesday/Sunday food-waste points, outdoor sports, recycling classification and monthly citywide waste volumes. New routes are `#/food-waste-collection`, `#/outdoor-sports`, `#/recycling-guide`, and `#/monthly-waste`; service navigation and Civic Explorer expose all four. Existing district Recycling Analytics links to the separate citywide page.
- Official source snapshots were retrieved on December 2, 2026 with hashes, encodings and separate file/metadata dates. Converted counts are 8 / 422 / 11 / 346. Run `npm run data:fetch:amenity-expansion` and `npm run data:convert:amenity-expansion`; see [source and refresh notes](docs/amenity-expansion.md).
- Existing 22 map layers, facility records, policy inputs/methods and shade evidence are unchanged. Exact-address/venue relations retain coordinate conflicts without automatic replacement; monthly totals and daily averages remain separate from district data. No source already used in another dashboard is added.
- Final verification passed: 601 unit/component tests, TypeScript/production build, all 262 desktop/mobile E2E and eight production offline checks. The 22 new focused browser checks and rendered desktop/mobile layouts were also verified. Initial host-sensitive timeouts and final passing single-worker verification are recorded in progress.md. User subsequently authorized committing and pushing this expansion on the current branch. No PR, merge or deployment requested.

## Previous work — research-source retirement and Issues #27/#28

- Proposed Mode B v2 retires Taipei Travel and its weight; frozen non-tourism inputs, the approved bin/bus baseline and numerical results are retained.
- Both changed source payloads were verified and held. The vendor CSV has malformed/out-of-range coordinates and changes candidate rankings. The bin revision still matches the prior audit exactly. No vendor or bin revision is adopted.
- See the [November review](docs/issues-27-28-source-review-2026-11.md) for hashes, reproduction, and human approval gates.

## Historical work — source evidence accordion

- `feat-048` implements the approved single-column, single-open source list on the current `codex/audit-issues-22-23` branch. Owner manages all PRs/issues/merges; agent only commits/pushes local work.
- Summary rows show original source name, suitability and source-update day. Counts/dates/coverage/limitations stay in the active body; full IDs/CRS/SHA live under a second technical disclosure with exact-copy buttons. Unknown values are never copied as real identifiers. Denied/unavailable Clipboard API gives manual-copy guidance.
- 505unit/component tests/33files, TypeScript/build and24related desktop/mobile E2E passed. Keyboard and linkedhiddenpanels verified; visual-verdict94pass confirms no blank stretched neighbors or page-leveloverflow. RealOSclipboard was not modified in automatedtests. No datasets, scoring or publication gates changed.

## Prior work — Issues #22/#23 technical audit

- One branch `codex/audit-issues-22-23` from main `f037677`; no automatic publication, issue closure or merge. [Combined review](docs/issues-22-23-technical-review.md) contains the actual findings, evidence links, reproducible commands and Traditional Chinese summary.
- #23: the exact October26bin bytes were reobtained by SHA; raw681→661 but validunique679→657, with substantial row churn and two newinvalidcoordinates. Same-method fixed-parameter coverage/ranking differences justify a **separate publication review with further investigation**, not immediate adoption or20physical-removal claims.
- #22: six source checks and five fresh portal checks found no reproducible monitor/dedup bug. Keep Travel403 unavailablewarning, stale dates and missing commercialgeometry; no fabricated data or zero-demand interpretation.
- 492tests/32files, build,50applicablepolicyE2E and deterministic frozen replay passed during the audit. Protected datasets/formulas/weights/gates are unchanged. Supporting reports live under reports/audit-issues-22-23-2026-10-29; these checks were not rerun for the documentation-only handoff.
- PR24 was created/merged externally during delivery; the agent did not merge it or close issues. The owner restored codex/audit-issues-22-23 and now requests document updates, commit and push only. Do not create/update PRs, operate on issues or merge; the owner handles the rest. The latest report includes this handoff, and data adoption remains out of scope.

## Historical work — research monitor correction

- `feat-046` verified on `codex/research-monitor-warning`, based on updated main `612d621` (Shade Equity PR #19 has now merged).
- The exact archived/excluded Travel403 is visible `warning`/`known_unavailable`, not healthy data or a newly broken build. Previously available sources failing403, new503/timeouts and frozen provenance errors still fail. A recovered response requires manual review before use.
- 484 tests/31files (one worker), TypeScript/build, live read-only checks and diff checks passed. Live report: Travel403, five unchanged200 sources, warning/exit0; no datasets/algorithms/publication gates changed. See [the updated governance contract](docs/bin-policy-v1.2-governance.md) and [actual dated report](reports/bin-policy/research-monitor-classification-2026-10-20/summary.md).
- User requested commit/push, not automatic merge. This correction must reach main before future scheduled jobs use it; no hosted run was dispatched. Upstream API access remains denied. E2E not rerun for this script/workflow-only change; prior Shade results below remain dated feature evidence.

## Merged Shade Equity product context

- New bounded feature: `feat-045`, independent `#/shade-equity` evidence-readiness/inventory module.
- Original feature branch: `codex/shade-equity-v1`, based on preserved `490f649`; its delivery notes below describe the implementation handoff before the maintainer merged PR #19.
- Public Bin Policy Mode A/B methods, approved inputs, research snapshots and review workflows are unchanged. No Portfolio repository, backend, account system, paid API or dependency was added.
- User requested commit/push and one reviewable PR; no automatic merge or operational source approval. Final delivery/PR status is recorded in [the delivery document](docs/shade-equity-delivery.md).
- Implementation commit `0d94343` was pushed and remote SHA verified. The GitHub integration returned HTTP403 on draft-PR creation; no PR created by this task. See [the complete draft and manual link](docs/shade-equity-pr.md); no main merge or public deployment is claimed.

## Actual supported analysis

Roadside-tree observations, official sidewalk geometry, explicit tree pits, park context, historical greening, measured canopy/heat and physical feasibility remain separate.

| Population | Raw | GIS admitted |
| --- | ---: | ---: |
| Roadside trees | 90,358 | 89,860 |
| Sidewalk polygons | 15,053 | 14,896 |
| Pit/planter polygons | 56,720 | 50,730 tree pits; 5,816 flowerbeds not admitted as pits |

At 2 m: trees 45,559 matched / 44,274 unmatched / 27 ambiguous; pits 46,109 / 480 / 4,141. These are possible spatial associations, never canopy/shade or occupancy/vacancy.

**Actual ranked eligibility is zero.** Official sidewalk length semantics/units and cross-source comparability remain unverified; capacity 5/10 and district balancing do not produce a fabricated shortlist. Non-empty tiers/scenarios are explicitly synthetic tests only. To reopen selection, obtain authoritative export-specific measurement/coverage evidence, validate and review a new snapshot. Do not infer lengths from polygon perimeter or divide a partial population by a complete-city denominator.

## Versions and architecture

- Sources: `shade-source-v1-078b91443dc33e45`.
- Derived snapshot: `shade-equity-v1-8e4cfb4029d0831d`.
- Method: `shade-equity-evidence-review-v1`; configuration `1.0.0`.
- Generation event: `2026-10-20T00:41:41.554Z`, not current-browser-time ranking.
- The actual district archive is EPSG:3826 projected metres; its `.prj` is asserted and inverse TM normalization precedes geographic district containment.
- Browser metadata is 13,723 bytes. Twelve district chunks contain the full admitted inventory and load only on selection. Chunk identities, source roles and unavailable states are validated.
- Source-bound 0/2/5 m offline comparisons are different evidence scopes, not environmental improvements. JSON/CSV preserve inventory separately from selected-subset counts and resist spreadsheet formula injection.
- New JSON uses network-first, cached after use (service-worker v38); no raw tree/geometry downloads or third-party source APIs in browser scenarios.

## Reproduction and verification

Restore exact originals with `npm run data:fetch:shade-equity -- --restore-frozen`, then `npm run data:audit:shade-equity` and `npm run data:convert:shade-equity`. Use `npm run data:analyze:shade-equity` for actual examples/sensitivity. Five gzip originals preserve 69,874,202 expanded bytes; original hashes/sizes are checked before restoration. Scoped Git attributes prevent newline changes from breaking exact-byte replay.

Two independent full-source builds match SHA256 `6683224b154200e9f321742c8f4c69d72cb0dabd4c805e3e6a8f9c21c097c3c6`. Actual offline conversion is about 15.5–16.1 s on this machine; validated-input alternative joins about 2 s, not physical-phone latency.

Latest checks passed: **471 tests / 31 files**, TypeScript/production build, **160 full desktop/mobile E2E cases with one worker**, **2 Shade offline**, **4 unchanged Bin Policy offline** and **2 Shade project-base cases**. A prior two-worker run hit Chromium `ERR_NO_BUFFER_SPACE` while loading an unchanged app module (159 passed); the final single-worker rerun passed. The offline test observes actual activation navigation, not merely the pre-navigation session marker. No new retries, sleeps or relaxed app assertions were added; concurrent-host exhaustion is not claimed permanently eliminated.

The bounded independent review's hole-enclosure containment finding was fixed with RED/GREEN regression. All twelve district chunks and count partitions validate. Metadata CRS was separately corrected from the actual projection file. Actual-snapshot screenshots are linked in the delivery document.

## Remaining boundaries

No measured shade percentage, street-level thermal exposure, cooling benefit, vacant-pit inventory, approved planting site, removal history reconstruction or physical tree survival claim is supported. Source monitoring/adoption, hosted Actions permissions, real hosting deployment and physical-phone testing were not exercised by this implementation. The new module's project-base loader is tested; whole-app GitHub Pages path migration is not claimed.

Read [source audit](docs/shade-equity-source-audit.md), [methodology](docs/shade-equity-methodology.md), [Chinese decision guide](docs/shade-equity-decision-mvp.zh-Hant.md) and [delivery evidence](docs/shade-equity-delivery.md) before extending. Run npm tests/build/E2E (or Bash `init.sh` equivalent), then production preview checks. Do not run unrelated facility refresh or Bin Policy publication as a side effect.
