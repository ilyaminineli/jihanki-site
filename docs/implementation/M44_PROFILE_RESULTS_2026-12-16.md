# M44 — First Desktop/Mobile Profiling Results

**Measured:** 15 December 2026 UTC (16 December 2026, Europe/Zurich)  
**Working branch:** `game-design`  
**Browser run:** [GitHub Actions — Validate JIHANKI archive #49673408159](https://github.com/ilyaminineli/jihanki-site/actions/runs/49673408159)  
**Measured source commit:** `408093052cf09e8cb98942ccf3e04a0922c5cf6a`  
**Current branch at report registration:** `f0e1346ee5754b0465d65af44557462f2af7f373`  
**Artifact:** [jihanki-browser-qa-2992 — 106 files](https://github.com/ilyaminineli/jihanki-site/actions/runs/49673408159/artifacts/16942353467)

## Method and limitations

The existing Playwright browser journey exercised the canonical JIHANKI page in isolated Chromium contexts at 1440×960 and 390×844. The timings below are operation wall times from before the Playwright action until the expected UI state became visible. They include browser and Playwright state-wait overhead; they are not isolated JavaScript CPU timings and must not be read as such.

For repeated operations, p50/p95 use the reported sample set (five or nine samples). Operations with one sample are single-run observations; p50 and p95 are identical to that one measurement and are not stable distributions. The five-second Soundscape sustain sample is a deliberately requested wait, not a five-second CPU task.

This first pass establishes a usable baseline and the next trace targets. It does not yet prove which rendering phase (JavaScript, style/layout, paint, media decode or automation wait) caused any observed wall time. The run uploaded representative Chromium trace files and raw desktop/mobile JSON for deeper attribution.

## Operation timings

All timings are milliseconds. Each cell is **p50 / p95**.

| Owner | Operation | Desktop | Mobile | Samples (D / M) |
|---|---|---:|---:|---:|
| Machine | Archive record open | 36.6 / 47.2 | 53.8 / 63.1 | 5 / 5 |
| Machine | Atlas open | 71.8 / 71.8 | 70.9 / 70.9 | 1 / 1 |
| Machine | Atlas view switch | 109.9 / 120.8 | 119.7 / 131.4 | 9 / 9 |
| Cabinet host | Forecourt entry | 49.5 / 49.5 | 68.4 / 68.4 | 1 / 1 |
| Cabinet host | Panel open | 34.8 / 46.6 | 51.1 / 59.4 | 5 / 5 |
| Cabinet host | Panel close / return to trace | 62.5 / 63.2 | 78.9 / 80.2 | 5 / 5 |
| Cabinet host | Scene → Return Channel | 31.6 / 33.7 | 48.3 / 51.6 | 5 / 5 |
| Cabinet host | Scene → Forecourt | 45.6 / 46.5 | 46.8 / 47.7 | 5 / 5 |
| Soundscape | Initial Field render | 49.3 / 49.3 | 75.3 / 75.3 | 1 / 1 |
| Soundscape | Location filter | 34.5 / 34.5 | 65.1 / 65.1 | 1 / 1 |
| Soundscape | Location filter reset | 34.5 / 34.5 | 62.7 / 62.7 | 1 / 1 |
| Soundscape | Layer add | 76.9 / 76.9 | 100.6 / 100.6 | 1 / 1 |
| Soundscape | Layer playback start | 39.3 / 39.3 | 41.3 / 41.3 | 1 / 1 |
| Soundscape | Layer playback sustain | 5001.2 / 5001.2 | 5001.6 / 5001.6 | 1 / 1 |
| Soundscape | View switch | 30.6 / 34.0 | 47.2 / 51.3 | 5 / 5 |

## First evidence-based interpretation

### 1. Atlas navigation — highest repeated interaction timing, renderer ownership still to be attributed

The nine-sample distributions are the strongest current signal: p95 is 120.8 ms on desktop and 131.4 ms on mobile. Archive record opening is lower (47.2 / 63.1 ms p95). Important ownership correction: machine.js initiates Atlas navigation and calls JIHANKI_ATLAS.render(), but the four-lens markup renderer is already owned by js/atlas.js; its Chronicle lens delegates to js/temporal.js. Therefore this 131 ms interaction is not evidence that machine.js itself is the CPU bottleneck. The next profiling refinement must separately time the Atlas and Temporal render APIs and correlate them with the Chromium trace. Preserve the current machine coordinator → Atlas renderer boundary; do not move the Atlas renderer into machine.js or split machine.js based on this aggregate number.

### 2. Cabinet host — scene transitions are comparatively stable; panel return is the stronger secondary candidate

Five scene-transition samples remain below 52 ms p95 on both viewports. Panel close/return is higher at 63.2 ms desktop and 80.2 ms mobile p95, while panel open is 46.6 / 59.4 ms. Investigate the return/focus restoration path and observer-triggered refreshes, but do not yet claim MutationObserver is the cause. The trace and owner-attributed callback measurements should decide whether the next seam is host lifecycle, return-stack logic, or DOM projection.

### 3. Soundscape — view switching is moderate; source-rich field/layer work needs more repeats

View switching has five samples (34.0 / 51.3 ms p95). Initial field render, location filter and layer add have one sample each; layer add reached 100.6 ms on mobile, making it a trace and repeat candidate, not a stable regression result. Repeat location filter, field render and layer-add under the same data/state with warm-up and at least five samples. The 5-second sustain value is only the explicit wait. Playback-start timing is 39.3 / 41.3 ms, but it does not measure the ongoing mixer CPU cost by itself.

## M44 extraction order — updated by evidence

1. **Atlas navigation/render boundary first for deeper profiling**, because it has the highest repeated wall-time distribution. Keep machine-owned navigation/return orchestration in machine.js and the existing renderer in js/atlas.js (with Chronicle delegated to js/temporal.js). Attribute actual render API duration before choosing an extraction.
2. **Cabinet host: inspect panel return and observer callback totals next.** Keep the scene/action bank and exact return/focus semantics integrated; do not split the host into a second app.
3. **Soundscape: repeat/trace Field render, location filter and layer-add before choosing its first extraction.** Candidate read-model/render separation remains plausible, but the data does not yet justify choosing one over the other.
4. **Legacy ESM retirement remains a separate compatibility gate.** No legacy engine or renderer file should be deleted before the import graph and legacy-save migration dependencies are established.

No production module extraction has been made as a result of this first measurement pass.

## Verification status

- Desktop/mobile Chromium QA: **passed** on the measured commit; 106 artifacts uploaded.
- JavaScript syntax, sitemap and SEO checks, and media manifest: **passed** in the archive-validation workflow before its game/production test stage.
- Full regression suite at the subsequent fixture-fix commit: **250 passed / 45 failed / 295 total**. The M44 callback aggregation fixture was corrected; the remaining failures are in existing Acoustic Field, Atlas, cabinet/game-action-bank, machine-host, Pocket and Soundscape integration assertions. The broader branch is therefore not green.
- The browser measurement code was unchanged between the measured commit and the follow-up test-fixture fix. The measurements remain applicable to the current branch state.

## Next measurement refinement

The next browser-profiling pass should add direct synchronous timing around JIHANKI_ATLAS.render/currentViewMarkup and JIHANKI_TEMPORAL.render so machine navigation latency can be separated from the already-modular renderers. Increase to at least five samples for Soundscape initial render, location filter/reset, layer-add and playback-start, include an explicit multi-layer state if safely achievable, and add repeated Atlas open/close cycles. Preserve Long Task, callback-owner, frame, DOM, heap and active-media captures. Compare trace event breakdown before proposing CPU, render, caching or lifecycle optimisations.
