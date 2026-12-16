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

| Owner        | Operation                     |         Desktop |          Mobile | Samples (D / M) |
| ------------ | ----------------------------- | --------------: | --------------: | --------------: |
| Machine      | Archive record open           |     36.6 / 47.2 |     53.8 / 63.1 |           5 / 5 |
| Machine      | Atlas open                    |     71.8 / 71.8 |     70.9 / 70.9 |           1 / 1 |
| Machine      | Atlas view switch             |   109.9 / 120.8 |   119.7 / 131.4 |           9 / 9 |
| Cabinet host | Forecourt entry               |     49.5 / 49.5 |     68.4 / 68.4 |           1 / 1 |
| Cabinet host | Panel open                    |     34.8 / 46.6 |     51.1 / 59.4 |           5 / 5 |
| Cabinet host | Panel close / return to trace |     62.5 / 63.2 |     78.9 / 80.2 |           5 / 5 |
| Cabinet host | Scene → Return Channel        |     31.6 / 33.7 |     48.3 / 51.6 |           5 / 5 |
| Cabinet host | Scene → Forecourt             |     45.6 / 46.5 |     46.8 / 47.7 |           5 / 5 |
| Soundscape   | Initial Field render          |     49.3 / 49.3 |     75.3 / 75.3 |           1 / 1 |
| Soundscape   | Location filter               |     34.5 / 34.5 |     65.1 / 65.1 |           1 / 1 |
| Soundscape   | Location filter reset         |     34.5 / 34.5 |     62.7 / 62.7 |           1 / 1 |
| Soundscape   | Layer add                     |     76.9 / 76.9 |   100.6 / 100.6 |           1 / 1 |
| Soundscape   | Layer playback start          |     39.3 / 39.3 |     41.3 / 41.3 |           1 / 1 |
| Soundscape   | Layer playback sustain        | 5001.2 / 5001.2 | 5001.6 / 5001.6 |           1 / 1 |
| Soundscape   | View switch                   |     30.6 / 34.0 |     47.2 / 51.3 |           5 / 5 |

## First evidence-based interpretation

### 1. Atlas navigation — highest repeated interaction timing, renderer ownership still to be attributed

The nine-sample distributions are the strongest current signal: p95 is 120.8 ms on desktop and 131.4 ms on mobile. Archive record opening is lower (47.2 / 63.1 ms p95). Important ownership correction: machine.js initiates Atlas navigation and calls JIHANKI_ATLAS.render(), but the four-lens markup renderer is already owned by js/atlas.js; its Chronicle lens delegates to js/temporal.js. Therefore this 131 ms interaction is not evidence that machine.js itself is the CPU bottleneck. Direct Atlas and Temporal renderer timings are now included in the second profiling pass below. Chronicle's synchronous renderer is materially faster than the full lens-switch interaction. Preserve the machine coordinator → Atlas renderer → Temporal renderer boundary; do not move renderer code into machine.js or interpret an inclusive delegated callback as exclusive machine CPU.

### 2. Cabinet host — scene transitions are comparatively stable; panel return is the stronger secondary candidate

Five scene-transition samples remain below 52 ms p95 on both viewports. Panel close/return is higher at 63.2 ms desktop and 80.2 ms mobile p95, while panel open is 46.6 / 59.4 ms. Investigate the return/focus restoration path and observer-triggered refreshes, but do not yet claim MutationObserver is the cause. The trace and owner-attributed callback measurements should decide whether the next seam is host lifecycle, return-stack logic, or DOM projection.

### 3. Soundscape — view switching is moderate; source-rich field/layer work needs more repeats

View switching has five samples (34.0 / 51.3 ms p95). Initial Field render, location filter and layer-add have now been repeated five times per viewport. Mobile layer-add reached 151.6 ms p50 / 203.4 ms p95, but its dedicated Chrome trace did not show an equivalent CPU block or Long Task. Treat it as a UI/state/lifecycle candidate, not a confirmed CPU regression. The 5-second sustain value is only the explicit wait. Playback-start timing is 39.3 / 41.3 ms, but it does not measure the ongoing mixer CPU cost by itself.

## M44 extraction order — updated by evidence

1. **Artifact-window lifecycle first — now extracted.** Its DOM/focus ownership is a stable seam and has been moved without changing machine overlay or shared-audio ownership. Atlas/Temporal renderer ownership stays separate; full lens-switch latency includes more than synchronous markup generation.
2. **Cabinet host: inspect panel return and observer callback totals next.** Keep the scene/action bank and exact return/focus semantics integrated; do not split the host into a second app.
3. **Soundscape: inspect layer-add as a selection/render/media handoff.** Five-repeat mobile p95 reached 203.4 ms, but trace tasks remained below 10 ms; do not call this a CPU hotspot.
4. **Legacy ESM retirement remains a separate compatibility gate.** No legacy engine or renderer file should be deleted before the import graph and legacy-save migration dependencies are established.

The first production extraction is now implemented: `js/machine/artifact-window.js` owns shared artifact DOM/ARIA/focus/keyboard mechanics; `js/machine.js` retains machine overlay, return, media and audio decisions.

## Verification status

- Desktop/mobile Chromium QA: **passed** on the measured commit; 106 artifacts uploaded.
- JavaScript syntax, sitemap and SEO checks, and media manifest: **passed** in the archive-validation workflow before its game/production test stage.
- Full regression suite after artifact-window extraction and cross-realm test correction: **257 passed / 45 failed / 302 total**. All seven new artifact-window lifecycle tests pass; the 45 failures remain in existing Acoustic Field, Atlas, cabinet/game-action-bank, machine-host and Soundscape integration tests. The M44 callback aggregation fixture was corrected; the remaining failures are in existing Acoustic Field, Atlas, cabinet/game-action-bank, machine-host, Pocket and Soundscape integration assertions. The broader branch is therefore not green.
- The browser measurement code was unchanged between the measured commit and the follow-up test-fixture fix. The measurements remain applicable to the current branch state.

## Next deconsolidation boundary

The next extraction candidate is machine navigation/return orchestration, but only after mapping its mutable state and return-stack invariants into focused tests. Do not combine this with a renderer extraction. The second-pass timings establish that Atlas/Temporal are already separate owners; the next task should preserve that boundary and avoid treating registration-owner callback time as exclusive machine CPU.

## Second profiling pass — direct renderer timings and repeated Soundscape measurements

A second desktop/mobile Chromium run (#2999; measured commit `8e8683920bfd8642ae0ff0a0991148f4d591e47e`) captured direct synchronous renderer API timings, five-repeat Soundscape operations and dedicated Atlas/Soundscape traces.

**Direct synchronous render timings (p50 / p95, milliseconds; five measured calls per API and view after one warm-up):**

| API                                             |     Desktop |      Mobile |
| ----------------------------------------------- | ----------: | ----------: |
| `JIHANKI_ATLAS.render()` / Chronicle            | 14.5 / 16.8 | 15.0 / 15.2 |
| `JIHANKI_ATLAS.currentViewMarkup()` / Chronicle | 14.9 / 15.5 | 15.6 / 18.5 |
| `JIHANKI_TEMPORAL.render()`                     | 15.3 / 16.0 | 14.8 / 15.3 |
| Atlas render / Territory                        |   1.7 / 2.0 |   1.6 / 1.7 |
| Atlas render / Constellations                   |   1.1 / 1.3 |   0.7 / 0.9 |
| Atlas render / Trajectories                     |   0.0 / 0.2 |   0.1 / 0.1 |

Chronicle is the expensive lens, but its synchronous renderer remains around 15 ms p50. The nine-sample full Atlas view-switch interaction reached 132.2 ms p95 desktop / 166.4 ms mobile, with five document-wide Long Tasks totalling 398 ms / 369 ms across the sampled view switches. The direct renderer is therefore only one part of the interaction cost. Preserve the machine navigation → Atlas renderer → Temporal renderer boundary; do not treat the delegated listener's inclusive duration as machine-exclusive CPU.

**Repeated Soundscape measurements (p50 / p95 milliseconds; five samples per viewport):**

| Operation             |       Desktop |        Mobile |
| --------------------- | ------------: | ------------: |
| Initial Field render  |   54.4 / 56.8 |   70.6 / 79.1 |
| Location filter       |   45.4 / 51.7 |   61.7 / 63.0 |
| Location filter reset |   33.0 / 44.5 |   49.5 / 65.4 |
| Add instrument layer  | 102.4 / 119.0 | 151.6 / 203.4 |
| Playback start        |   31.6 / 36.0 |   48.0 / 51.4 |
| View switch           |   37.5 / 62.5 |   45.9 / 55.0 |

All five playback attempts started in both viewports; playback remained active at the end of the five-second sustain. The 5,001 ms sustain operation is an intentional wait, not CPU cost.

**Chrome trace examination:** dedicated layer-add traces were captured in both viewports. The largest main-thread task in those traces was 8.79 ms desktop / 9.77 ms mobile; the longest click EventDispatch was 3.00 / 3.88 ms, Layout 4.85 / 3.86 ms, and Paint below 1.2 / 1.0 ms. The higher 102 / 152 ms median wall time includes Playwright action and visible-state waits; the trace does not show an equivalent CPU block or document Long Task during those layer-add operations. This is a lifecycle/rendering candidate, not proof of a CPU hotspot.

Atlas render-cycle traces show a different shape: the longest click EventDispatch was about 70 ms desktop / 70 ms mobile, with nested JavaScript function call about 70 / 69 ms. Layout peaked at 14.51 / 18.47 ms and Paint at 1.93 / 1.35 ms. The instrumented callback is named `wrapped` because QA wraps registered listeners for attribution; the source owner is the module that registered the listener, not necessarily every downstream module called from it.

**Callback-owner data:** over the full journey, the machine-registered delegated click listener accumulated about 933 ms in each viewport (138 calls; maximum single callback 80.7 ms desktop / 85.6 ms mobile). Its Atlas view-switch operation alone includes roughly 428 ms / 403 ms over 171 / 213 calls. This is inclusive callback time, not an exclusive machine CPU budget. The Cabinet Host MutationObserver accumulated about 19 ms in each viewport (76 callbacks; max 0.7 ms). The Soundscape layer-add sample group attributed about 29 ms desktop / 31 ms mobile to Soundscape click callbacks across five cycles.

The first trace pass with `disabled-by-default-v8.cpu_profiler` was not used for CPU attribution because it introduced profiler-start events. Run #2999 traces omit that category. Raw timings, callback distributions and traces are in the workflow artifact [jihanki-browser-qa-2999](https://github.com/ilyaminineli/jihanki-site/actions/runs/49676527815/artifacts/16944346157).

## Artifact-window extraction

The first production deconsolidation is implemented in `js/machine/artifact-window.js`. It owns only the `#artifact` open/closed DOM state, accessible naming, focus return target, initial Close-button focus, Tab wrapping and Escape delegation. `js/machine.js` retains machine overlay transitions, contextual-return state, game-dialog identity, media cleanup and all `JIHANKI_AUDIO` suppression/state/start calls. The helper is loaded immediately before `js/machine.js` and is included in the generated service-worker shell. Seven isolated lifecycle tests pass. Desktop/mobile Chromium QA also passed on exact documentation-updated head `c195da56d2f3896ab338d1a42528c39dea7868f1` (run #3003; 108 artifacts).

### Extraction verification — exact integrated branch

The production extraction consists of commit `a3fc17d80a777c4fe9c3ffaacbd044c75790a4d1`, archive-record initial-focus follow-up `01b60252d027980891cdf13fab4122d263a47764`, and VM-realm test correction `034d4988e490264742b0b1db251642e3d98c2c47`. The profiling, extraction and documentation are on `game-design`; the latest recorded head for the successful desktop/mobile browser run is `c195da56d2f3896ab338d1a42528c39dea7868f1`.

- Desktop and mobile Chromium QA: **passed** on run #3003; 108 artifacts uploaded. [Open browser QA artifacts](https://github.com/ilyaminineli/jihanki-site/actions/runs/49688582722/artifacts/16948943206).
- Artifact-window lifecycle tests: **7/7 passed** within the branch regression run.
- Full regression: **257 passed / 45 failed / 302 total**. All 45 remaining failures are outside the new artifact-window tests and are concentrated in the existing Acoustic Field, Atlas and cabinet/game-action-bank/host integration areas.
- Focused Forecourt production validation: **62 passed / 9 failed / 71 total**. The archive workflow stops at this gate, so its later generated offline-shell validation step is skipped; do not represent that workflow as globally green.
- JavaScript syntax, sitemap, SEO metadata/routes and media manifest checks passed; the media manifest reports 365 assets. The service-worker shell was regenerated with the helper URL and a new blob-derived fingerprint. Its dedicated validation step remains unexecuted in this workflow because the earlier production gate fails.
