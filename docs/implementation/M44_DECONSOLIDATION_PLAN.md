# M44 — Refactoring and Deconsolidation Plan

**Branch:** game-design  
**Status:** The machine deconsolidation sequence M44.1–M44.5 is implemented and behaviorally verified on branch `game-design`. M17.1, M44.3, M44.4 and M44.5 passed focused gates and desktop/mobile Chromium. The next evidence-led boundary is Cabinet Host panel return and observer lifecycle profiling; no host extraction is approved until repeated attribution identifies a stable owner. The unrelated Cabinet Forecourt production-test regression remains separately red.  
**Companion:** [Runtime Profiling — M44](../RUNTIME_PROFILING_M44.md)

## Objective

Reduce accidental coupling across the three runtime owners without replacing the integrated application, duplicating state or changing visitor-facing behavior. M44 begins with runtime evidence; deconsolidation follows in small, reversible steps with before/after measurements. Fewer lines in a file is not an outcome.

## Machine controller — js/machine.js

Continue one boundary at a time: (1) shared artifact-window DOM/focus lifecycle is extracted to `js/machine/artifact-window.js`; (2) machine navigation is split between the state-only `js/machine/navigation-coordinator.js` and the event-routing `js/machine/navigation-controller.js`, with `js/machine.js` supplying narrow machine callbacks; (3) transaction/dispense coordination; (4) maintenance orchestration; (5) thin public JIHANKI_MACHINE façade. Do not absorb existing renderers into either navigation helper: Atlas markup is owned by js/atlas.js and its Chronicle lens delegates to js/temporal.js. Preserve public APIs, event ordering, focus, audio suppression, pending-transaction arbitration and physical-control ownership. Do not move game engine or game-save state into the machine controller.

## Cabinet host — js/game/cabinet-host.mjs

Candidate boundaries, selected by profiling: scene projection/CRT presentation; physical action-bank synchronisation (B1–B8, captions, focus and keyboard navigation); contextual panels and exact return/focus restoration; observer/event subscription lifecycle. Keep the host as the integrated CRT adapter. Physical COIN/HOME/MEMORY controls remain machine-owned; state transitions remain in the active classic engine; archive facts remain in the canonical archive. No second shell, iframe or duplicated modal.

## Soundscape — js/soundscape.js

Candidate boundaries: archive read model (selection/location/relationship lookup); field renderer (location index/network/record strip); instrument/media lifecycle (preview, layers, effects, reverse, play/stop/disposal); trace persistence. js/audio.js remains the single shared audio/mute owner. Soundscape must use its acquisition/release and Sound Lab layer APIs; do not introduce another audio engine or mute preference.

## Legacy ESM game code — controlled retirement gate

The production path loaded by index.html is the classic js/game-engine.js plus js/game/cabinet-host.mjs. The unmounted ESM implementation under js/game/*.mjs is a compatibility/legacy path, not an alternate player-facing app. Before deletion, build a full import/reference graph; identify dependencies in legacy-save migration and compatibility fixtures; extract any required schema/codec into a small tested compatibility module; prove classic production no longer imports the legacy runtime; and verify old saves still migrate without changing old storage keys. Remove only proven-dead renderer/engine modules in a separate reviewed commit. No legacy deletion is part of initial M44 profiling.

## Per-extraction gates

Every change stays on game-design, identifies state ownership before moving code, defines a narrow API and forwarding adapter where needed, adds behavior tests before extraction, compares identical desktop/mobile scenarios before and after, preserves focus/return/audio/credits/receipts/Collection/game saves/archive provenance, regenerates the service-worker shell when dependencies change, and runs syntax, relevant tests, validators and browser QA at the exact commit.

## Decision record

| Candidate                                             | Evidence required                                                                            | Decision                                                                                                                                                                                                                         |
| ----------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Machine artifact lifecycle                            | Focus capture/restore, ARIA/open state, Tab/Escape behavior and shared audio/return contract | DOM/focus owner extracted; seven isolated tests pass; desktop/mobile browser validation is running on the exact commit                                                                                                           |
| Machine navigation + Atlas/Temporal renderer boundary | Direct API timing plus machine navigation UI samples and renderer traces                     | State lifetime remains in navigation-coordinator; behavior routing is in navigation-controller. Renderers remain in js/atlas.js/js/temporal.js. Inclusive machine-registered click time is not exclusive machine CPU attribution |
| Cabinet host observers                                | callback count and total/p95/max duration, refresh work, retained lifecycle                  | Pending measurements                                                                                                                                                                                                             |
| Cabinet host render/action projection                 | scene/panel duration and DOM/frame deltas                                                    | Pending measurements                                                                                                                                                                                                             |
| Soundscape read model/field renderer                  | Five-repeat field/filter/layer-add distributions and dedicated layer-add trace               | No >10 ms main-thread task in layer-add trace; investigate selection/layer lifecycle, not a proven CPU hotspot                                                                                                                   |
| Soundscape audio lifecycle                            | playback outcome, layer count, sustain, stop/dispose, retained media                         | Pending measurements                                                                                                                                                                                                             |
| Legacy ESM duplicate                                  | import graph and migration/fixture contract                                                  | Separate retirement gate                                                                                                                                                                                                         |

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

The first five-sample attribution pass is recorded in [`M44_CABINET_HOST_PANEL_RETURN_PROFILE_2026-12-16.md`](M44_CABINET_HOST_PANEL_RETURN_PROFILE_2026-12-16.md), generated from workflow run #3093. It measures panel close/return at p95 **64.0 ms desktop / 79.3 ms mobile**, versus panel-open p95 47.4 / 63.7 ms. Scene transitions remain below 52 ms p95.

This does not show a MutationObserver bottleneck: Cabinet Host observers account for two callbacks and only 0.3–0.4 ms per return, with zero Long Tasks and stable DOM element counts. The current evidence does not justify an observer extraction or production observer change.

The current QA revision adds one unmeasured close/return trace per viewport after the five timed repetitions. It captures active element/focused trace slot, page and screen scroll, scene identity, B1–B8 action/label identity, action-bank/artifact state, callback totals, Long Tasks, and a Chromium Main/Renderer trace. The extra trace is deliberately excluded from the five-sample latency distribution.

Next decision: inspect that trace before extracting anything. Only pursue an observer-isolated diagnostic if the trace contradicts the low measured callback cost or identifies significant observer work. Otherwise, focus on the actual panel-return owner/state choreography, or make no production extraction. Preserve the integrated CRT host, physical B1–B8 action-bank ownership, exact return/focus stack, scene engine state and the single canonical game runtime. Do not move scene renderers or action-bank state as generic cleanup.
