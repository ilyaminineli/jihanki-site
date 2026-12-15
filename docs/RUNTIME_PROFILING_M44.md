# Runtime Profiling — M44

**Scope:** `js/machine.js`, `js/game/cabinet-host.mjs`, and `js/soundscape.js`  
**Working branch:** `game-design`  
**Status:** Profiling plan and measurement contract; no runtime modules extracted.

## Purpose

Measure the runtime cost of the three existing owners before making further module boundaries. Source length, function count, or visual complexity are not performance evidence. This milestone should identify which user-visible workflows spend time in JavaScript, DOM work, layout/paint, media, or resource loading.

The site remains one integrated JIHANKI application. The machine controller owns the physical cabinet, the cabinet host owns the integrated CRT game adapter, and Soundscape owns the acoustic-field workspace. Profiling must preserve those ownership boundaries.

## Existing instrumentation

`scripts/performance-diagnostics.mjs` currently analyses Resource Timing entries and image request repetition across checkpoints and document reloads. `scripts/browser-qa.mjs` already captures page navigation/resource data and observes Long Tasks where supported. These are useful foundations, but they do not attribute JavaScript execution to the three modules or their workflows.

Current browser QA checkpoints include cabinet/game navigation and Sound Lab transitions. Extend those checkpoints rather than adding a second, competing browser harness.

## Measurement contract

Record the following for every scenario and viewport:

- Wall time: p50, p95, maximum, and sample count after warm-up.
- Long Tasks: count, total duration, p95, and longest task; preserve individual entries and their start times.
- Event Loop Utilization where Node-side diagnostics can measure it; do not pretend browser pages expose the same API.
- Rendering: number and duration of animation frames where measurable; dropped/late frames against the active refresh interval.
- DOM work: subtree size/element count before and after the operation, mutation count, and time spent in synchronous rendering.
- Memory: heap used before/after repeated cycles where Chromium exposes `performance.memory`; label it as Chromium-only and avoid treating one snapshot as a leak.
- Audio: active layer count, media readiness, play/rejection outcomes, and CPU/long-task correlation during sustained playback. Do not benchmark audible output with muted playback only.
- Browser context: browser/version, OS, viewport, device scale factor, reduced-motion setting, cache state, audio permission/gesture state, and network throttling.

Do not instrument every tiny helper by default. Prefer named boundaries around user-visible operations, then use a browser performance trace to drill into a slow sample.

## Scenarios

Run both desktop and mobile Chromium, at least three independent runs per scenario, with at least five measured repetitions after one warm-up where repetition is safe. Use a clean browser context for cold-start tests. Store raw run JSON alongside the summary.

### A. Machine controller — `js/machine.js`

1. Cold page boot to interactive cabinet/home state.
2. Open and close a representative archive item containing text, images, and related media.
3. Browse a large category and change sort/filter options.
4. Open Atlas of Traces from home and from a source record; measure render and return paths separately.
5. Search the archive with a short query and a broad query.
6. Open/close maintenance panels and return home.
7. Repeatedly navigate through the same sequence to expose retained DOM/listener/state growth.

Capture operation timings around actual entry points and rendering boundaries. Include layout/paint in browser traces; synchronous JS duration alone will miss forced layout and expensive visual updates.

### B. Cabinet host — `js/game/cabinet-host.mjs`

1. Enter Cabinet Forecourt from the existing cabinet and return HOME.
2. Change scenes using hotspot actions.
3. Open/close every distinct in-CRT panel class (status, pocket, notebook, save tools, trace/source return).
4. Exercise a source-record return and physical control arbitration.
5. Trigger cabinet/artifact MutationObserver paths, recording callback count, duration, and refresh work.
6. Repeat scene and panel navigation cycles to identify duplicate observers, event handlers, or retained references.

Measure observer callbacks separately from the functions they invoke. In particular, test whether broad refreshes in observers dominate over actual scene rendering; do not assume the observer is a bottleneck based on its presence.

### C. Soundscape — `js/soundscape.js`

1. Open Acoustic Field and measure initial render.
2. Switch Field / Instrument / Trace views.
3. Filter by location and select recordings with few and many declared relationships.
4. Preview one recording.
5. Add, modify, and remove layers; test loop, rate, volume, pan, echo, and reverse controls where supported.
6. Save/load traces and dispose the workspace.
7. Sustain representative multi-layer playback for 60 seconds, then stop and close; record audio failures and memory/long-task trends.

Measure the repeated archive/catalogue reads, location grouping, relationship resolution, SVG/network generation, and media setup independently. Include both empty and populated data cases.

## Attribution strategy

Use named marks/measures in the existing browser QA runner:

- `machine:boot`, `machine:archive-open`, `machine:category-render`, `machine:atlas-render`, `machine:search-render`
- `cabinet:enter`, `cabinet:scene-transition`, `cabinet:panel-open`, `cabinet:panel-close`, `cabinet:observer-callback`
- `soundscape:initial-render`, `soundscape:view-switch`, `soundscape:location-filter`, `soundscape:relationship-render`, `soundscape:media-start`, `soundscape:dispose`

Prefer `performance.mark/measure` around production entry points, with sampling disabled by default and enabled only by an explicit QA flag/query parameter. Instrumentation must not write to archive state, game saves, credits, receipts, or the Sound Lab's saved traces. It must be inert in normal sessions and avoid logging user-entered search text or personal notebook content.

Where production marks are too intrusive, collect timings around the same user actions in Playwright, then correlate them with Long Tasks and browser trace events. Use Chrome DevTools Performance traces for representative slow runs to distinguish script execution from style/layout/paint and media decoding.

## Interpretation thresholds

These are investigation triggers, not acceptance criteria or claims about current performance:

- Any repeatable operation p95 above 50 ms: inspect the browser trace.
- Any main-thread Long Task above 50 ms during a core interaction: attribute it to a named workflow and owner.
- Any operation with p95 above 100 ms: classify as a user-visible performance issue unless the scenario is explicitly a background/offline task.
- Sustained audio playback that causes recurring Long Tasks, missed frames, or steadily rising retained heap: investigate media/source lifecycle and rendering interaction.
- Repeated navigation cycles that grow listeners, observers, DOM nodes, active media, or retained heap: treat as a lifecycle issue before considering extraction.

Do not compare one desktop run to one mobile run. Compare distributions within the same browser/viewport profile and retain environment metadata.

## Deliverables

1. Raw measurements for each scenario and viewport.
2. A compact report with p50/p95/max, Long Task summary, frame observations, DOM/memory observations, and trace links.
3. A per-owner hotspot table classifying evidence as:
   - **CPU-bound JavaScript**
   - **DOM / style / layout / paint**
   - **media / decoding / audio**
   - **network / resource loading**
   - **lifecycle / retained state**
   - **not a demonstrated bottleneck**
4. Proposed changes ordered by measured user impact and regression risk.
5. A before/after baseline for any optimization.

## Decision gate for module extraction

A module extraction is justified when profiling demonstrates one or more of:

- a distinct responsibility with a stable API and independent lifecycle;
- a testable, reusable subsystem that can be moved without broad ownership changes;
- a measurable cost or complexity boundary that the extraction helps isolate;
- a clear reduction in coupling, not merely a reduction in line count.

Do not extract code merely because it is long, minified, or visually difficult to read. In particular, avoid splitting `machine.js` into arbitrary line-based chunks, and do not move cabinet-host game ownership into the machine controller or vice versa.

## Risks and controls

- Profiling changes can distort timings. Compare instrumented and non-instrumented runs.
- Browser automation and screenshots affect frame timings. Keep trace captures separate from headline timing runs.
- Audio playback requires a real user gesture in some browsers. Record permission/autoplay state and do not silently count a rejected play as a successful sample.
- Resource Timing does not attribute CPU work. Keep network diagnostics separate from execution measurements.
- Memory snapshots are noisy. Use repeated cycles and trend evidence, not single deltas.
- The browser QA harness has many scenario side effects; reset the context or use scenario-specific isolated contexts where required.

## Completion criteria

M44 profiling is complete when all three owners have reproducible measurements across the scenario set, at least one representative trace per owner, a written hotspot classification, and an explicit extraction/optimization recommendation tied to the collected evidence. No module extraction is required to complete this milestone.
