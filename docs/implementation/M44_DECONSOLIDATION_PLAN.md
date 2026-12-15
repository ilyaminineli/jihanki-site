# M44 — Refactoring and Deconsolidation Plan

**Branch:** game-design  
**Status:** Measurement-led sequence; no production owner has been extracted yet.  
**Companion:** [Runtime Profiling — M44](../RUNTIME_PROFILING_M44.md)

## Objective

Reduce accidental coupling across the three runtime owners without replacing the integrated application, duplicating state or changing visitor-facing behavior. M44 begins with runtime evidence; deconsolidation follows in small, reversible steps with before/after measurements. Fewer lines in a file is not an outcome.

## Machine controller — js/machine.js

Extract one boundary at a time in the existing ownership order: (1) shared artifact-window lifecycle and focus/return management; (2) machine-owned navigation orchestration and return context; (3) transaction/dispense coordination; (4) maintenance orchestration; (5) thin public JIHANKI_MACHINE façade. Do not absorb existing renderers into the controller: Atlas markup is owned by js/atlas.js and its Chronicle lens delegates to js/temporal.js. Preserve public APIs, event ordering, focus, audio suppression, pending-transaction arbitration and physical-control ownership. Do not move game engine or game-save state into the machine controller.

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
| Machine artifact lifecycle | open/close p50/p95, focus/return correctness, repeated-cycle lifecycle growth | Pending measurements |
| Machine navigation + Atlas/Temporal renderer boundary | separate machine navigation duration from js/atlas.js render/currentViewMarkup and js/temporal.js render duration | Next profiling refinement |
| Cabinet host observers | callback count and total/p95/max duration, refresh work, retained lifecycle | Pending measurements |
| Cabinet host render/action projection | scene/panel duration and DOM/frame deltas | Pending measurements |
| Soundscape read model/field renderer | initial render, location filter and relationship render distributions | Pending measurements |
| Soundscape audio lifecycle | playback outcome, layer count, sustain, stop/dispose, retained media | Pending measurements |
| Legacy ESM duplicate | import graph and migration/fixture contract | Separate retirement gate |

Only refactor for a stable responsibility or measured user impact. Do not invent a performance bottleneck to justify architectural cleanup.


## First profile decision

The first desktop/mobile measurements are recorded in [M44 First Desktop/Mobile Profiling Results](../implementation/M44_PROFILE_RESULTS_2026-12-16.md). Prioritise tracing the machine → Atlas/Temporal navigation/render boundary (nine interaction samples per viewport), then investigate cabinet panel return and observer lifecycle; repeat source-rich Soundscape field/filter/layer-add measurements before selecting its extraction seam. These priorities are investigations, not confirmed CPU bottlenecks.
