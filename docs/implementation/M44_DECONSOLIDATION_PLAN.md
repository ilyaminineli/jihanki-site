# M44 — Refactoring and Deconsolidation Plan

**Branch:** game-design  
**Status:** Second profiling pass completed; artifact-window lifecycle and machine navigation routing now have separate production helpers. Exact-head behavioral and aggregate acceptance remain gated.  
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

| Candidate | Evidence required | Decision |
|---|---|---|
| Machine artifact lifecycle | Focus capture/restore, ARIA/open state, Tab/Escape behavior and shared audio/return contract | DOM/focus owner extracted; seven isolated tests pass; desktop/mobile browser validation is running on the exact commit |
| Machine navigation + Atlas/Temporal renderer boundary | Direct API timing plus machine navigation UI samples and renderer traces | State lifetime remains in navigation-coordinator; behavior routing is in navigation-controller. Renderers remain in js/atlas.js/js/temporal.js. Inclusive machine-registered click time is not exclusive machine CPU attribution |
| Cabinet host observers | callback count and total/p95/max duration, refresh work, retained lifecycle | Pending measurements |
| Cabinet host render/action projection | scene/panel duration and DOM/frame deltas | Pending measurements |
| Soundscape read model/field renderer | Five-repeat field/filter/layer-add distributions and dedicated layer-add trace | No >10 ms main-thread task in layer-add trace; investigate selection/layer lifecycle, not a proven CPU hotspot |
| Soundscape audio lifecycle | playback outcome, layer count, sustain, stop/dispose, retained media | Pending measurements |
| Legacy ESM duplicate | import graph and migration/fixture contract | Separate retirement gate |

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

Focused behavior tests cover lens/focus changes, exact caller capture, one-shot BACK, map/scroll restoration, contextual source recovery, Chronicle-only return capture, missing records and non-navigation fall-through. The dedicated CI gate now includes these tests and the Atlas navigation suite. Browser acceptance must pass the same desktop/mobile scenarios before this extraction is called behaviorally verified. This is an ownership refactor only; it adds no player-facing controls or navigation semantics.

Atlas/Temporal renderer ownership and the Soundscape/audio boundary are unchanged. Transaction/dispense coordination remains the next machine candidate, but must wait until this integrated boundary passes its tests, archive/offline-shell checks and desktop/mobile browser run.
