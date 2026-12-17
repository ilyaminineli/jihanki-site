# M44 — Refactoring and Deconsolidation Plan

**Branch:** game-design  
**Status:** M44.1–M44.5 are implemented and behaviorally accepted. M44.6.1 profiling is complete and does not justify a Cabinet Host observer or panel-return extraction. M44.6.2 Forecourt production-test stabilization and M44.6.3 architecture/interface regression reconciliation are accepted on `game-design`: the Forecourt production suite passed 71/71, the full regression suite passed 347/347, all archive/integrity gates passed, and desktop/mobile Chromium passed 14/14 navigation scenarios on run [#3135](https://github.com/ilyaminineli/jihanki-site/actions/runs/49898977120). No production UI or runtime code was changed during M44.6.2/.3. The next evidence-led investigation is M44.7 Soundscape lifecycle profiling.  
**Companion:** [Runtime Profiling — M44](../RUNTIME_PROFILING_M44.md)

## Objective

Reduce accidental coupling across the three runtime owners without replacing the integrated application, duplicating state or changing visitor-facing behavior. M44 begins with runtime evidence; deconsolidation follows in small, reversible steps with before/after measurements. Fewer lines in a file is not an outcome.

## Machine controller — js/machine.js

Continue one boundary at a time: (1) shared artifact-window DOM/focus lifecycle is extracted to `js/machine/artifact-window.js`; (2) machine navigation is split between the state-only `js/machine/navigation-coordinator.js` and the event-routing `js/machine/navigation-controller.js`, with `js/machine.js` supplying narrow machine callbacks; (3) transaction/dispense coordination; (4) maintenance orchestration; (5) thin public JIHANKI_MACHINE façade. Do not absorb existing renderers into either navigation helper: Atlas markup is owned by js/atlas.js and its Chronicle lens delegates to js/temporal.js. Preserve public APIs, event ordering, focus, audio suppression, pending-transaction arbitration and physical-control ownership. Do not move game engine or game-save state into the machine controller.

## Cabinet host — js/game/cabinet-host.mjs

Candidate boundaries, selected by profiling: scene projection/CRT presentation; physical action-bank synchronisation (B1–B8, captions, focus and keyboard navigation); contextual panels and exact return/focus restoration; observer/event subscription lifecycle. Keep the host as the integrated CRT adapter. Physical COIN/HOME/MEMORY controls remain machine-owned; state transitions remain in the active classic engine; archive facts remain in the canonical archive. No second shell, iframe or duplicated modal.

## Soundscape — js/soundscape.js

Candidate boundaries: archive read model (selection/location/relationship lookup); field renderer (location index/network/record strip); instrument/media lifecycle (preview, layers, effects, reverse, play/stop/disposal); trace persistence. js/audio.js remains the single shared audio/mute owner. Soundscape must use its acquisition/release and Sound Lab layer APIs; do not introduce another audio engine or mute preference.

## Legacy ESM game code — M44.12–M44.16 retirement complete

The standalone ESM application, core, save and entry modules under `js/game/` were removed in M44.16 after the full production/import graph and test dependencies were reconciled. The canonical application still uses the classic `js/game-engine.js` and `js/game-save.js`, with the active ESM Cabinet Host adapter and shared action map. No second game shell or engine remains.

The old ESM save namespace is retained as **compatibility data**, not as a live module. The classic `js/game-save.js` owns the validated converter from legacy primary/backup/recovery records to the current production save. Its one-time receipt, raw source preservation and migration precedence are tested by manually-authored old-format fixtures in `tests/game-engine-save.test.mjs`. Keep those readers and fixtures; do not remove or rewrite old visitor save keys as part of code cleanup. No extraction of the old `save.mjs` codec into a new compatibility module is required.

The production-isolation assertion in `tests/machine-host-architecture.test.mjs` remains as a guard against reintroducing the retired module paths into `index.html`, the active host graph or the generated offline shell. Current source-retirement evidence: [M44.12 audit](M44_LEGACY_ESM_RETIREMENT_AUDIT_2026-12-17.md), [M44.15 test reconciliation](M44_LEGACY_ESM_TEST_RECONCILIATION_2026-12-17.md), and [M44.16 runtime retirement](M44_LEGACY_ESM_RUNTIME_RETIREMENT_2026-12-17.md).

## Per-extraction gates

Every change stays on game-design, identifies state ownership before moving code, defines a narrow API and forwarding adapter where needed, adds behavior tests before extraction, compares identical desktop/mobile scenarios before and after, preserves focus/return/audio/credits/receipts/Collection/game saves/archive provenance, regenerates the service-worker shell when dependencies change, and runs syntax, relevant tests, validators and browser QA at the exact commit.

## Decision record

| Candidate                                                | Evidence required                                                                            | Decision                                                                                                                                                                                                                         |
| -------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Machine artifact lifecycle                               | Focus capture/restore, ARIA/open state, Tab/Escape behavior and shared audio/return contract | DOM/focus owner extracted; seven isolated tests pass; desktop/mobile browser validation is running on the exact commit                                                                                                           |
| Machine navigation + Atlas/Temporal renderer boundary    | Direct API timing plus machine navigation UI samples and renderer traces                     | State lifetime remains in navigation-coordinator; behavior routing is in navigation-controller. Renderers remain in js/atlas.js/js/temporal.js. Inclusive machine-registered click time is not exclusive machine CPU attribution |
| Cabinet host observers                                   | callback count and total/p95/max duration, refresh work, retained lifecycle                  | Dedicated trace #3135: 5 deliveries / 1.20 ms desktop and 5 / 1.00 ms mobile; no new Long Tasks. No observer extraction warranted.                                                                                               |
| Cabinet host render/action projection                    | scene/panel duration and DOM/frame deltas                                                    | Five-sample close/return p95 63.6 ms desktop / 80.9 ms mobile; exact state restoration. No independent production extraction justified; keep the integrated adapter.                                                             |
| M44.6.2 Forecourt production-test stabilization          | Production interaction tests against current runtime owners                                  | Accepted: 71/71 production game tests pass on run #3135.                                                                                                                                                                         |
| M44.6.3 architecture/interface regression reconciliation | Regression tests and static validators against current module contracts                      | Accepted: 347/347 full regression tests and all archive/interface validators pass on run #3135.                                                                                                                                  |
| Soundscape read model/field renderer                     | Five-repeat field/filter/layer-add distributions and dedicated layer-add trace               | No >10 ms main-thread task in layer-add trace; investigate selection/layer lifecycle, not a proven CPU hotspot                                                                                                                   |
| Soundscape audio lifecycle                               | playback outcome, layer count, sustain, stop/dispose, retained media                         | Pending measurements                                                                                                                                                                                                             |
| Legacy ESM duplicate                                     | import graph and migration/fixture contract                                                  | Separate retirement gate                                                                                                                                                                                                         |

Only refactor for a stable responsibility or measured user impact. Do not invent a performance bottleneck to justify architectural cleanup.

## First profile decision

The first desktop/mobile measurements are recorded in [M44 First Desktop/Mobile Profiling Results](../implementation/M44_PROFILE_RESULTS_2026-12-16.md). Prioritise tracing the machine → Atlas/Temporal navigation/render boundary (nine interaction samples per viewport), then investigate cabinet panel return and observer lifecycle; repeat source-rich Soundscape field/filter/layer-add measurements before selecting its extraction seam. These priorities are investigations, not confirmed CPU bottlenecks.

## Second profiling pass and first production extraction

Run #2999 passed desktop/mobile Chromium on measured commit `8e8683920bfd8642ae0ff0a0991148f4d591e47e`. Direct Atlas/Temporal Chronicle rendering is about 15 ms p50, versus 132.2 / 166.4 ms p95 for the full Atlas lens-switch wall-time operation. The machine click callback profile is registration-owner inclusive time and can include downstream Atlas work; it is not an exclusive machine CPU budget. The Atlas trace showed a ~70 ms click/JavaScript path with lower layout and paint. Soundscape layer-add measured 102.4 / 151.6 ms p50 desktop/mobile but its dedicated trace showed no individual main-thread task above 10 ms. Full distributions and limits are in the M44 profiling results report.

The first production extraction is now implemented in `js/machine/artifact-window.js`. It owns the artifact root's open/closed state, ARIA state/name, focus-return target, initial Close-button focus, Tab wrapping and Escape delegation. It does not own machine overlay state, map/experience return stacks, game-dialog identity, boot-status flush, media pause/disposal, `JIHANKI_AUDIO` suppression/state restoration/start, transaction gating or event journal semantics. `machine.js` remains the machine coordinator and passes its close callback to the window helper. The module is loaded immediately before `machine.js`; `sw-shell.js` includes the dependency. Seven isolated lifecycle tests pass. The broader suite remains at 257 pass / 45 fail / 302 total, with the failures in pre-existing Soundscape, Atlas and cabinet-host/game-action-bank areas. Desktop/mobile Chromium QA passed on run #3003 on the exact documentation-updated head. The wider archive/production regression remains red and is reported separately.

## Second production boundary — machine navigation behavior

The next deconsolidation separates the route-decision/event-dispatch layer from the machine host while preserving one machine-owned state coordinator:

- `js/machine/navigation-coordinator.js` remains the sole owner of Atlas lens/focus state and one-shot Atlas/experience return contexts.
- `js/machine/navigation-controller.js` owns the finite delegated-click routing for Atlas view/focus, canonical-record openings, Chronicle record openings, caller returns, and the existing map-return action. It contains no renderer, archive store, save system, DOM renderer, audio owner or persistent state.
- `js/machine.js` wires the controller to the existing machine-owned record resolver/opener, Atlas renderer adapter, map snapshot/restore API, status announcements and scroll containers. The experience-profile executor and Museum/Collection/Search/transaction/maintenance handlers remain with their current owners.
- `index.html` loads the behavior controller after the state coordinator and before the machine host. The offline shell includes both helpers.

Focused behavior tests cover lens/focus changes, exact caller capture, one-shot BACK, map/scroll restoration, contextual source recovery, Chronicle-only return capture, missing records and non-navigation fall-through. The dedicated CI gate passed 32/32 coordinator/controller/Atlas tests. Browser run [#3051](https://github.com/ilyaminineli/jihanki-site/actions/runs/49698945246) passed all 14 desktop/mobile scenario executions with zero failures; the offline shell was also validated. M17.1 is behaviorally accepted on its measured head. This is an ownership refactor only; it adds no player-facing controls or navigation semantics.

Atlas/Temporal renderer ownership and the Soundscape/audio boundary are unchanged.

## Third production boundary — purchase/dispense orchestration

The purchase sequence is now delegated to `js/machine/transaction-controller.js`. It owns orchestration only:

- It verifies the selected record against the live machine catalogue and asks the existing inventory owner for stock status/availability.
- It asks `JIHANKI_INTERACTION` through the machine adapter to reserve a credit and begin the pending transaction.
- It preserves the established order: refresh credit display, remember the last dispensed item, create the receipt, add the record to Collection, transition the matching transaction to dispensed, play the existing dispense sequence, journal the event, and open the canonical record with its receipt.
- On commit failure it requests the existing abort transition, refreshes the credit display only when that abort/refund is accepted, journals the failure/refund result and delegates the established feedback.

Ownership that remains outside this module:

- `js/interaction-model.js` owns all mutable credit and transaction state plus transition validation, including pending reservation, receipt matching, abort/refund and HOME recovery.
- `js/inventory.js` owns stock status and availability; `js/receipts.js` owns receipt identity, persistence, print and download; Collection owns collected records.
- `js/machine.js` remains the public machine API/host adapter and owns COIN presentation, the credit display, user feedback, shared audio coordination, receipt-event DOM bridging, selection/dispense mode and physical controls.
- No second transaction state, inventory cache, receipt store, collection path or audio owner is introduced.

`ue()` now forwards to the transaction controller. The module is loaded before `js/machine.js` and included in the service-worker shell. Dedicated tests cover success ordering, blocked and non-live items, commit failure/refund, rejected completion, null input and the machine adapter boundary; the interaction-model transition suite runs alongside them. The focused orchestration/model gate passed 15/15. On workflow run [#3065](https://github.com/ilyaminineli/jihanki-site/actions/runs/49700047232), desktop and mobile purchase journeys both passed: transaction status `dispensed`, no pending reservation, zero remaining credits, matching persisted/visible receipt, Collection mutation, no page errors and no failed local requests. The same run's deterministic navigation QA passed 14/14 across both viewports. Syntax and offline-shell regeneration/check passed. M44 extraction 3 is behaviorally accepted; the broader archive job remains blocked later by the existing Cabinet Forecourt production-test failures.

## Fourth production boundary — maintenance access and lifecycle orchestration — accepted

`js/machine/maintenance-controller.js` now owns the transient hidden service-access protocol: exact HOME/HOME/HOME/COIN/COIN ordering, seven-second rolling input window, eight-second authorization, 2.6-second Memory/PICK UP hold, cancellation and one-click suppression after entry. It delegates accepted entry/exit effects to `js/machine.js`; the only persistent service-view truth remains `JIHANKI_INTERACTION.view`. The short-lived `enteringService` phase exists only to preserve the existing close-before-transition ambience callback and is cleared synchronously after entry.

`js/maintenance.js` remains the service renderer. Inventory, Receipts, Collection, Events, Atlas, Temporal, audio and physical-control ownership remain unchanged. The duplicate machine service boolean and timer/sequence fields have been removed. No unlock sequence, threshold or visitor-facing affordance changed.

The focused maintenance/interaction-model gate passed 20/20. On workflow run [#3083](https://github.com/ilyaminineli/jihanki-site/actions/runs/49701497576), real desktop and mobile browser journeys passed the hidden input sequence, hold, entry-click suppression and explicit exit; both ended in idle with no browser errors or failed local requests. The same run passed both real purchase journeys and 14/14 deterministic M17.1 navigation scenarios. Syntax and offline-shell validation passed with 94 dependencies. The wider Cabinet Forecourt production suite remains separately red at 62/71; this is not a full-repository green status. M44.4 is behaviorally accepted.

## Fifth production boundary — thin public machine API façade

`js/machine/public-api.js` now defines the established frozen `JIHANKI_MACHINE` public contract in one place: 18 stable operations, checked for presence and function type before publication. `js/machine.js` continues to own each operation's behavior and constructs the public object from its existing closures. This boundary moves only API shape, method order, completeness checks and immutability; it does not move state, DOM, transition rules, persistence, renderers, event listeners or audio.

The façade deliberately copies only its declared method names and ignores internal implementation keys. It keeps the existing plain-object shape, method references, property order and method names, and it fails construction rather than publishing a partially initialized machine API. Consumers continue to use `window.JIHANKI_MACHINE`; no visitor-facing or public method change is intended.

The six dedicated contract tests cover the 18-method surface, stable property order, reference identity, missing/non-function rejection, unknown-key exclusion, host load order and the absence of state/DOM/audio ownership. On workflow run [#3093](https://github.com/ilyaminineli/jihanki-site/actions/runs/49702196340) at commit `2df03403942f8235b1fcf0dad0219dad300e0a1d`, the API gate passed, JavaScript syntax passed, and offline-shell regeneration/check passed with 95 dependencies. Desktop/mobile Chromium passed the complete journey, including transaction/receipt/Collection, maintenance entry/exit, and 14/14 M17.1 navigation scenarios. The archive job remains red only at the separate Cabinet Forecourt gate (62/71); this does not invalidate the public API or browser evidence. M44.5 is behaviorally accepted.

## Sixth production boundary — Cabinet Host panel return and observer lifecycle profiling

M44.6.1 is complete. The five-sample timing and observer attribution are recorded in [M44_CABINET_HOST_PANEL_RETURN_PROFILE_2026-12-16.md](M44_CABINET_HOST_PANEL_RETURN_PROFILE_2026-12-16.md). The dedicated open → canonical reader → BACK TO TRACE trace and exact state snapshot were captured on both viewports by run [#3135](https://github.com/ilyaminineli/jihanki-site/actions/runs/49898977120).

Updated panel close/return p95 is **63.6 ms desktop / 80.9 ms mobile**. The separate trace records EventTiming 20.79 / 22.56 ms desktop and 35.54 / 36.03 ms mobile; EventDispatch 5.83 / 3.03 ms desktop and 5.62 / 2.89 ms mobile. Largest main-thread RunTask was 7.77 ms desktop / 6.74 ms mobile. No new Long Tasks occurred during either trace. Layout/PrePaint/Paint inclusive event sum was 9.58 ms.

Observer work is not a bottleneck: five deliveries accounted for 1.20 ms desktop and 1.00 ms mobile. The trace preserved the same focused B1 PHOTO-02 opener, focused trace slot, all B1–B8 action/label identities, Forecourt scene, page/screen scroll positions, closed artifact/action-bank visibility, and DOM counts. The mobile figures are touch-emulated Chromium and are not physical-device latency evidence.

**Decision:** no observer extraction, no panel-return module extraction, and no production cleanup on this evidence. Callback cost is small, no long task is attributable to the return, and no independent state/ownership seam has been demonstrated. Keep the integrated Cabinet Host adapter and its current return/focus choreography. A later extraction requires a newly measured independent responsibility, not a target reduction in file size.

## M44.6.2 — Forecourt production-test stabilization — accepted

The Forecourt production test suite now asserts the active owners instead of retired inline handler names and source formatting. Coverage includes the canonical HOME exit adapter, COIN credit ownership, MEMORY pickup arbitration and game Pocket path, archive-selector/game-slot routing, shared action descriptors, B1–B8 visibility/labels, exact dialog return/focus behavior, and Sound Lab isolation. The exact-head archive workflow passed the production game suite **71/71** and the complete Node regression suite **347/347** on run #3135. Test contracts were migrated; no production Cabinet Host, engine, machine, HTML or CSS behavior was changed.

## M44.6.3 — Architecture and interface regression reconciliation — accepted

The architecture suite now verifies the actual module boundaries: navigation coordinator/controller, artifact-window lifecycle, transaction and maintenance controllers, machine public API, Cabinet Host action map, and shared game-dialog API. Responsive-layout, Pocket-dialog, Sound Lab and media tests exercise current module owners rather than retired monolithic source strings. The current interface validator checks measured cabinet/CRT geometry, cache bounds, module load order, action-bank and Acoustic Field touch targets, shared typography, modal focus lifecycle, and renderer/audio ownership. The archive validator now follows the current geography record/place indexes and loads the shared text dependencies in its isolated document-reader harness. Generated document search index and offline shell are synchronized.

Exact-head run [#3135](https://github.com/ilyaminineli/jihanki-site/actions/runs/49898977120) passed the 347-test full regression suite, game/experience validation, generated search-index and shell checks, interface validation, archive/relationship/local-asset validation, and 365-asset media manifest. Desktop/mobile Chromium passed **14/14** navigation scenario executions across two viewports with zero page errors or warnings. The browser QA artifact is [jihanki-browser-qa-3135](https://github.com/ilyaminineli/jihanki-site/actions/runs/49898977120).

## Next evidence-led milestone — M44.7 Soundscape lifecycle profiling

Repeat five-sample measurements for Field render, place filtering, record selection, layer add/remove, playback start/sustain/stop/disposal, and trace restore on desktop and mobile. Keep `js/audio.js` as the shared audio/mute owner. Do not extract a Soundscape module until repeated source-attributed traces establish a stable owner or measurable user impact.

## M44.7 — Soundscape lifecycle profiling — accepted

The browser QA harness measures five repetitions of record selection, layer add/remove and playback start/stop; the fifth playback cycle retains the five-second sustain observation. A dedicated one-source trace exercises local preservation/restoration, source/settings parity, and final media disposal. See [M44 Soundscape lifecycle profiling](M44_SOUNDscape_LIFECYCLE_PROFILE_2026-12-17.md).

The trace snapshot-order harness defect was corrected, and exact-head run [#3140](https://github.com/ilyaminineli/jihanki-site/actions/runs/49909398293) passed archive/reference validation and desktop/mobile Chromium QA on commit `b6839f6`. M44.7 browser acceptance is closed. No production audio code, ownership or interface styling changed.

## M44.8 — Soundscape evidence review — no production extraction

Evidence from [browser QA run #3139](https://github.com/ilyaminineli/jihanki-site/actions/runs/49907633795) is documented in [M44.8 Soundscape Evidence Review](M44_SOUNDscape_EVIDENCE_REVIEW_2026-12-17.md). The layer-add mobile p95 is 219.0 ms wall time, but the captured Soundscape layer-add trace peaks at a 7.03 ms RunTask; view-switch peaks at 3.81 ms. Callback durations are inclusive by registration owner and do not establish a need to extract or relocate production code. Trace restoration and disposal succeeded in both viewports. The desktop/mobile browser job in run #3139 exposed a QA snapshot-order defect: Instrument controls were sampled after switching to Trace. The sample was moved before the view switch; exact-head run #3140 then passed and closed M44.7.

**Architecture decision:** retain `js/soundscape.js` and `js/audio.js` as-is. The next milestone is M44.9 — QA-only layer-add latency attribution; no runtime extraction is scheduled.

## M44.9 — Soundscape layer-add latency attribution — complete; no production extraction

The final QA-only probe is documented in [M44.9 Soundscape layer-add latency attribution](M44_SOUNDscape_LAYER_ADD_ATTRIBUTION_2026-12-17.md). Exact-head commit [ee3f46e](https://github.com/ilyaminineli/jihanki-site/commit/ee3f46ec44350d26637856f5eba0ccdef2152481) passed [archive validation and desktop/mobile Chromium QA run #3143](https://github.com/ilyaminineli/jihanki-site/actions/runs/49911811794); the [baseline regression workflow](https://github.com/ilyaminineli/jihanki-site/actions/runs/49911811021) also passed. The browser artifact `jihanki-browser-qa-3143` records ten complete, monotonic phase probes per viewport, all media-ready, with zero browser-report errors and 14/14 navigation checks passing.

The initial negative lookup-to-creation interval was traced to a second same-ID catalogue Map lookup during Instrument rendering overwriting the first lookup's end timestamp. The final probe records only the first match, correlates audio creation to the canonical source URL, and enforces monotonic phase order.

The timing evidence does not justify production changes. Catalogue lookup is below the 0.1 ms display resolution, processor setup peaks at 1.4 ms, and state-to-row insertion peaks at 1.6 ms. The DOM-mutation-to-next-frame geometry read is about 11–12 ms, but raw traces show maximum Layout events of 3.13 ms desktop / 3.03 ms mobile and no `RunTask` above 50 ms; the phase includes a frame wait and is not layout CPU. Media metadata arrives after the Instrument UI becomes visible. Preserve `js/soundscape.js` and `js/audio.js` without extraction or refactoring.

The nominal warm cache samples still transferred the full 37,810 bytes in all five repetitions on both viewports, so the cold/warm cache comparison is explicitly invalid. This remains a limitation of the test environment, not evidence for a production runtime defect. A future performance task should first isolate frame scheduling from layout work or resolve the Resource Timing/cache behavior; do not refactor the Soundscape on the present evidence.

## M44.10 — Cache and frame-boundary validation — complete; QA-only

The final QA harness is documented in [M44.10 Cache and Frame-Boundary Validation](M44_SOUNDscape_CACHE_FRAME_VALIDATION_2026-12-17.md). Exact-head commit [`5a902c5`](https://github.com/ilyaminineli/jihanki-site/commit/5a902c594198812dcf29b9fc3bce09f67f9c40b4) passed [Validate JIHANKI archive / browser QA run #3148](https://github.com/ilyaminineli/jihanki-site/actions/runs/49915445112): archive/reference integrity, full regression suite, desktop/mobile Chromium, and 14/14 navigation checks. Browser report had zero errors and zero warnings. Artifact: [`jihanki-browser-qa-3148`](https://github.com/ilyaminineli/jihanki-site/actions/runs/49915445112/artifacts/17054835426).

**Cache finding:** M44.9 had used `127.0.0.1`, which skipped service-worker registration because the production page permits registration only on HTTPS or hostname `localhost`. M44.10 moved the QA server to `localhost` and proved the active worker/runtime CacheStorage path. A no-Range same-origin GET is intercepted and stored in `jihanki-runtime-v-55be8b18` (37,510 bytes, marked with `X-Jihanki-Cache-Size`). Both the legacy detached-Audio preload and the actual media-element request use `Range: bytes=0-`, which the current `sw.js` guard deliberately bypasses. Across all five warm samples per viewport the cache entry was present, but the media request was never served from it; each still transferred 37,698 encoded bytes. This is the existing Range bypass policy, not a missing CacheStorage entry. The CI Python static server answers with 200/full-body and no `Accept-Ranges`; no claim is made here about production host Range support.

**Frame finding:** DOM mutation to first rAF is p50 10.5 ms desktop / 10.3 ms mobile; synchronous geometry read is 0–0.1 ms; the next frame arrives after 16.6–16.7 ms. Trace `Layout` maxima are 3.620 ms desktop / 3.474 ms mobile and `UpdateLayoutTree` maxima are 0.214 / 0.203 ms. No RunTask exceeds 7.788 ms. The previously measured 11–12 ms interval is frame scheduling, not layout CPU.

**Architecture decision:** no production changes, no service-worker change, no audio/runtime extraction, and no UI redesign. Preserve `sw.js`, `js/audio.js`, and `js/soundscape.js` as-is. The QA-only workflow and browser-harness changes are the complete M44.10 implementation.

## M44.11 — Range-aware media caching product decision — deferred

The product-requirement assessment is recorded in [M44.11 — Range-aware media caching product decision](M44_RANGE_AWARE_MEDIA_CACHE_DECISION_2026-12-17.md), committed as [`db1728e`](https://github.com/ilyaminineli/jihanki-site/commit/db1728e2555160691a0a85daa36a517d3f83aeec).

**Decision:** do not make Range-aware service-worker caching a product requirement yet. The current offline contract covers the generated application shell and declared dependencies; it does not promise offline playback of the dynamically selected archive catalogue. The Sound Design contract requires graceful operation when audio is missing, blocked or muted, not guaranteed offline listening. The runtime media cache remains bounded and opportunistic, and there is no visitor-facing download/pin or retention contract.

Keep the existing `sw.js` Range bypass. M44.10's CI origin did not implement HTTP Range responses, so its full-body transfers cannot establish production-host inefficiency or a production playback defect. Reopen only when offline installation, offline revisit, or explicit saved-media use is approved as a visitor-facing requirement and its media scope, retention, quota and availability semantics are defined.

Any future implementation requires a separate strategy decision (complete-representation caching with synthesized partial responses versus segment caching), tests for HTTP Range/validator/error semantics against a Range-capable origin, and production-origin verification. No worker, audio, Soundscape, UI or media-manifest changes are authorized by M44.11.

**M44.11 is closed as a product decision only; no production implementation or runtime test run was required.**

## M44.12 — Legacy ESM runtime and save retirement audit — accepted; no deletion

The read-only audit is recorded in [M44.12 — Legacy ESM runtime and save retirement audit](M44_LEGACY_ESM_RETIREMENT_AUDIT_2026-12-17.md), committed at [`8f9f413`](https://github.com/ilyaminineli/jihanki-site/commit/8f9f41369c8479aed2ed83efdb12572fb236ec70).

**Production graph:** `index.html` loads the classic `js/game-conditions.js`, `js/game-state.js`, `js/game-save.js`, and `js/game-engine.js`, followed by the active ESM `js/game/cabinet-host.mjs`. The host imports the shared `js/game/action-map.mjs`; both active modules are present in the generated offline shell. The legacy standalone `app.mjs`, `core.mjs`, and `save.mjs` are absent from the player-facing entry point and shell. `entry.mjs` has no in-repository code, test, script, HTML or shell reference and is only a cleanup candidate.

**Retirement blockers:** `app.mjs` remains loaded by the legacy fake-browser helper and `game-integration.test.mjs`; `core.mjs` and `save.mjs` remain direct dependencies of `game-core.test.mjs`, while `core.mjs` is also read by a static WAIT-action assertion. These test contracts must be reconciled against the active engine/host suite before deletion. Preserve the useful legacy UI invariants in tests against the canonical host; do not equate the old harness with production integration evidence.

**Save compatibility decision:** the active classic `js/game-save.js` contains its own legacy-format converter. It reads the old ESM primary/backup/recovery keys and writes the current production namespace, with a one-time migration receipt. The current `tests/game-engine-save.test.mjs` manually authors legacy-format fixtures and proves migration, semantic quest re-evaluation, corrupt-primary backup fallback, preservation of unsupported saves/source bytes, and production-save precedence. The old ESM `save.mjs` implementation is not required for that migration. Keep the old storage keys, converter, migration receipt and fixture coverage even if old runtime modules are later removed.

Exact-head verification on audited baseline `96186f4`: Archive/Browser [#3151](https://github.com/ilyaminineli/jihanki-site/actions/runs/49923720191) and QA baseline [#1187](https://github.com/ilyaminineli/jihanki-site/actions/runs/49923720294) passed; 347/347 regression tests, 384 runtime archive records, 365 media assets, and 14/14 navigation checks. No runtime files or tests were changed by this audit.

**Next safe implementation order:** add a negative production-entry/shell assertion for legacy runtime modules; migrate or explicitly quarantine the legacy fake-browser/core tests while preserving unmatched invariants; then remove `entry.mjs` and, separately, `app.mjs`/`core.mjs`/`save.mjs` only after their references and test responsibilities are eliminated. Run exact-head full regression, production, shell, archive/interface and desktop/mobile browser gates after each deletion stage.

**M44.12 closes as a read-only retirement audit.** It authorizes no runtime deletion, test removal, save-format change or UI change.

## M44.13 — Legacy ESM production-isolation guard — accepted; test-only

A focused architecture regression was added to `tests/machine-host-architecture.test.mjs`. It verifies that `app.mjs`, `core.mjs`, `save.mjs`, and `entry.mjs` are absent from the canonical `index.html`, unreachable from the active ESM host import graph, and absent from the generated offline shell. It also asserts that the live `cabinet-host.mjs` and `action-map.mjs` remain part of the production entry/shell contract.

Exact-head verification on [commit `a1948c7`](https://github.com/ilyaminineli/jihanki-site/commit/a1948c71e37860d98c75aaa2ab493c7d90f4e46e):

- QA baseline [#1194](https://github.com/ilyaminineli/jihanki-site/actions/runs/49926077896): **348/348** regression tests passed, including the new production-isolation assertion.
- Archive/Browser [#3158](https://github.com/ilyaminineli/jihanki-site/actions/runs/49926077886): both jobs passed; generated shell, production game, interface, archive/reference and 365-asset media checks passed; desktop/mobile Chromium passed with zero browser errors/warnings; navigation QA **14/14**. Browser artifact: [`jihanki-browser-qa-3158`](https://github.com/ilyaminineli/jihanki-site/actions/runs/49926077886/artifacts/17057352896).

**Scope:** test-only. No production modules, save code, compatibility keys, fixtures, UI, media or service-worker behavior changed. M44.13 proves the legacy runtime remains outside production loading; it does not prove the remaining legacy tests can be removed.

**Next gate:** map the old standalone fake-browser/core test assertions to current production engine/host coverage, preserve unmatched invariants, and retire/quarantine the old harness only after replacement evidence passes. Keep the legacy save format fixtures and the classic migration reader.

## M44.14 — Remove a stale legacy-core dependency from the action-bank test — accepted

`tests/game-action-bank-handoff.test.mjs` no longer reads `js/game/core.mjs` to assert the absence of the obsolete WAIT action. The same test continues to verify the active world entries, current schema action enum, and classic production `js/game-engine.js`. The removed assertion only inspected the retired standalone ESM implementation and did not describe the production runtime.

Exact-head commit [`5048f2d`](https://github.com/ilyaminineli/jihanki-site/commit/5048f2d40e984662a373bac480b3829a9ad151a3) passed QA baseline [#1197](https://github.com/ilyaminineli/jihanki-site/actions/runs/49927023836) and Archive/Browser [#3161](https://github.com/ilyaminineli/jihanki-site/actions/runs/49927023929). The full regression suite remained **348/348**; production game tests **71/71**, focused game validations **6/6**, interface and offline-shell checks, 384 runtime archive records and 365 media assets all passed. Desktop/mobile Chromium reported zero errors/warnings and navigation QA **14/14**. Browser artifact: [`jihanki-browser-qa-3161`](https://github.com/ilyaminineli/jihanki-site/actions/runs/49927023929/artifacts/17057439848).

**Scope:** test-only. No production files, ESM modules, legacy save fixtures, migration code, storage keys or UI changed. The old `core.mjs` is still referenced by `app.mjs` and `tests/game-core.test.mjs`; the old `app.mjs` remains loaded by the legacy fake-browser integration test. This change removes one obsolete reference, not the entire legacy dependency graph.

**Next gate:** reconcile `tests/game-core.test.mjs` and the old fake-browser flow against current production engine/host coverage. Map each legacy-only invariant before quarantining or removing those tests; preserve the production migration fixtures and classic legacy-save reader.


## M44.15 — Legacy ESM test-contract reconciliation — accepted; test-only retirement

The coverage map and retirement decision are recorded in [M44.15 — Legacy ESM Test-Contract Reconciliation](M44_LEGACY_ESM_TEST_RECONCILIATION_2026-12-17.md).

Removed only the superseded test graph:
- `tests/game-core.test.mjs` — 14 standalone ESM core/save tests whose current production invariants are covered by the classic-engine, save, host and validator suites.
- `tests/game-integration.test.mjs` — four standalone-page integration tests. The former Forecourt flow used `app.mjs` and its old DOM; retired URL/API checks already live in `tests/cabinet-entry.test.mjs`; old `.game-hotspot` arrow cycling applied only to that retired UI.
- `tests/helpers/fake-game-browser.mjs` — sole test consumer was the retired integration file; no other test imported the helper.

The replacement coverage was mapped before deletion. Retained active suites include `tests/game-engine-core.test.mjs`, `tests/game-engine-save.test.mjs` (including all manually-authored legacy-format migration fixtures), `tests/cabinet-host-interaction.test.mjs`, `tests/cabinet-entry.test.mjs`, `tests/game-storage-domain-integration.test.mjs`, the production-isolation architecture guard and real desktop/mobile browser QA.

**Compatibility boundary:** no production engine or host module was removed. `js/game/app.mjs`, `core.mjs`, `save.mjs` and `entry.mjs` remain on disk for the separately-reviewed M44.16 source retirement audit. Keep `js/game-save.js`, all legacy storage-key readers, its one-time migration receipt and current legacy-primary/backup/future-version fixture coverage. No save schema, archive, media or visitor-facing behavior changed.

**Generated artifacts reconciled after the intervening branch updates:** `sw-shell.js` now matches its builder output and current dependency fingerprint; `data/media-manifest.json` matches all **365** Git media blobs, including eight edited photo files; `data/documents/search-index.json` is restored to the builder's canonical compact serialization. Current document-index validation reports **27 public documents** and **18 dated events**.

Exact-head verification on [`55ceed2`](https://github.com/ilyaminineli/jihanki-site/commit/55ceed20db48d6b7ff40ac7e0d64acec5e19f187):
- QA baseline [#1210](https://github.com/ilyaminineli/jihanki-site/actions/runs/49938864373): **330/330** full regression tests passed.
- Archive/Browser [#3175](https://github.com/ilyaminineli/jihanki-site/actions/runs/49938864493): both jobs passed; production game **71/71**, focused validation **6/6**, full regression **330/330**, generated shell/document indexes, interface validation, **384** runtime archive records, **365** media assets, and desktop/mobile Chromium with zero browser errors/warnings. Navigation QA: **14/14**. Browser artifact: [`jihanki-browser-qa-3175`](https://github.com/ilyaminineli/jihanki-site/actions/runs/49938864493/artifacts/17064022479).

**M44.15 closes.** The next gate is M44.16 — read-only reference audit and separately reviewed deletion of the now-unreferenced standalone ESM runtime modules. Do not remove the production legacy-save compatibility adapter or its migration fixtures.


## M44.15 — Legacy ESM test-contract reconciliation — accepted

The standalone `tests/game-core.test.mjs`, `tests/game-integration.test.mjs` and their exclusive helper `tests/helpers/fake-game-browser.mjs` were removed after each behavioral contract was mapped to the current engine, host, save, visitor-domain and browser suites. The old standalone arrow-key/`.game-hotspot` contract was intentionally retired with its UI; duplicate redirect/public-factory checks remain in `tests/cabinet-entry.test.mjs`.

Exact-head commit [`55ceed2`](https://github.com/ilyaminineli/jihanki-site/commit/55ceed20db48d6b7ff40ac7e0d64acec5e19f187) passed QA baseline [#1210](https://github.com/ilyaminineli/jihanki-site/actions/runs/49938864373) (**330/330**) and Archive/Browser [#3175](https://github.com/ilyaminineli/jihanki-site/actions/runs/49938864493): production game 71/71, focused 6/6, 27 public documents / 18 events, 384 archive records, 365 media assets, desktop/mobile Chromium zero errors/warnings and 14/14 navigation. See [M44.15 reconciliation](M44_LEGACY_ESM_TEST_RECONCILIATION_2026-12-17.md).

## M44.16 — Legacy ESM runtime retirement — accepted

After M44.15, the remaining four unmounted files were confirmed to have no active application, test, script, HTML or shell consumers; the only residual old-module imports were internal to the retired cluster. Deleted separately on `game-design`:

- `js/game/app.mjs` — commit `2af8ea7e76aee6fc2137ac8991c6026a355df54f`.
- `js/game/save.mjs` — commit `548e54adb4fbf9e9a41a9de851be70a38910c6c2`.
- `js/game/core.mjs` — commit `a39e82a3d0b6ace9bb7d74fdcc53a7b3538b0dbf`.
- `js/game/entry.mjs` — commit `e9fc34354d3728b4bb85c1edf20e9035e599b42e`.

Exact-head commit [`e9fc343`](https://github.com/ilyaminineli/jihanki-site/commit/e9fc34354d3728b4bb85c1edf20e9035e599b42e) passed QA baseline [#1218](https://github.com/ilyaminineli/jihanki-site/actions/runs/49939475219) (**330/330**) and Archive/Browser [#3183](https://github.com/ilyaminineli/jihanki-site/actions/runs/49939475222). Production game 71/71, focused 6/6, document indexes 27/18, archive 384, media 365, Chromium zero errors/warnings and navigation 14/14. Browser artifact: [`jihanki-browser-qa-3183`](https://github.com/ilyaminineli/jihanki-site/actions/runs/49939475222/artifacts/17064632852). Full ownership and compatibility findings: [M44.16 runtime retirement report](M44_LEGACY_ESM_RUNTIME_RETIREMENT_2026-12-17.md).

**Post-M44.16 boundary:** no duplicate standalone ESM runtime remains. The current classic engine/save owner and active Cabinet Host/action map stay intact. The legacy save namespace and conversion path remain for existing visitors; the deleted modules are not required to read it. The original remaining M44 extraction candidates should be reconsidered only from fresh measured user impact and ownership evidence; M44 does not authorize cosmetic deconsolidation or speculative Soundscape/audio extraction.
