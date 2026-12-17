# M44.9 — Soundscape layer-add latency attribution

**Branch:** `game-design`  
**Status:** complete — exact-head browser and regression gates passed; cache comparison invalid; no production change justified  
**Production changes:** none

## Question

M44.8 found a 219 ms mobile p95 for the user-action-to-Instrument-visible interval, but the trace did not isolate source lookup, media setup, state mutation, rendering, or resource readiness. M44.9 adds phase marks without changing the Soundscape or shared audio runtime.

## Probe boundaries

The browser-only probe observes the existing implementation boundaries:

| Phase                    | Observation                                                                                                |
| ------------------------ | ---------------------------------------------------------------------------------------------------------- |
| Archive source lookup    | Timed matching `Map.get(recordId)` returning the canonical archive record from `JIHANKI_ARCHIVE_CATALOGUE` |
| Audio element and source | `Document.createElement("audio")` and the native media `src` setter                                        |
| Audio-bank insertion     | The new audio element appended to `[data-sound-audio-bank]`                                                |
| Processor setup          | Duration of `JIHANKI_AUDIO.createSoundLabLayer(audio)`                                                     |
| Layer state              | `JIHANKI_EVENTS.record("sound-layer-added", ...)`, emitted after the layer state is appended               |
| DOM insertion            | MutationObserver detection of the new `[data-sound-layer-row]`                                             |
| Layout                   | `getBoundingClientRect()` in the following animation frame to force geometry calculation                   |
| Visible settlement       | Existing browser assertion that the new row exists and INSTRUMENT is active                                |
| Media readiness          | `loadedmetadata`/`error` outcome plus the matching Resource Timing entry                                   |

All monkey-patches and observers exist only for one QA sample and are restored before the next operation. Audio-element timestamps are correlated by the expected canonical source URL and are only captured for audio elements created after the target click; this excludes unrelated page/button audio. The first matching catalogue Map lookup is used, and a timestamp-order assertion rejects contaminated or impossible phase sequences. No instrumentation is shipped in production files.

## Sampling protocol

Each viewport performs ten controlled layer-add/remove cycles using the same initially selected archive source. Five cold samples clear and disable Chromium's HTTP cache before the add. Five warm samples follow a metadata preload with the HTTP cache enabled. Each trial stores its cache condition, phase timestamps/durations, media readiness, and Resource Timing transfer/encoded/decoded byte data. Every add is followed by the existing full layer removal check. The five record-selection probes run separately, so their preview-media request cannot contaminate the cold-cache group.

The browser service worker is deliberately left enabled to preserve the normal page request path. A zero Resource Timing transfer size is treated as evidence of a memory/service-worker/cache response, not proof that the media was never requested. The cache-comparison audit requires positive transfer sizes for all five cold samples and zero transfer size for all five warm samples; otherwise the phase data remains useful but the cold/warm comparison is explicitly invalid. Network throttling is not introduced, so this remains a controlled Chromium comparison rather than a physical-device latency claim.

## Acceptance gate

M44.9 requires ten captured layer-add probes and ten successful corresponding removals on both viewports, five samples per cache condition, no probe restoration errors, valid phase ordering, and recorded media readiness/resource outcomes. The resulting phase distributions must be reviewed against the raw Chromium traces. Missing marks or cached responses in the nominal cold group invalidate that group's comparison rather than being silently counted as cold.

No production optimization, extraction, or UI change is authorized by the instrumentation alone. A later change requires a repeatable phase cost which survives the cache comparison and agrees with the browser trace.

## Result

**Accepted for phase-attribution coverage.** The exact final source-correlated revision passed both GitHub Actions workflows on commit [ee3f46e](https://github.com/ilyaminineli/jihanki-site/commit/ee3f46ec44350d26637856f5eba0ccdef2152481):

- [Validate JIHANKI archive / browser QA run #3143](https://github.com/ilyaminineli/jihanki-site/actions/runs/49911811794): Archive and reference integrity passed; desktop/mobile Chromium passed.
- [JIHANKI QA baseline run](https://github.com/ilyaminineli/jihanki-site/actions/runs/49911811021): passed.
- Browser QA artifact: `jihanki-browser-qa-3143` (artifact ID `17052196322`).
- Browser report: zero errors; 14 navigation checks passed, zero failed. The only two report warnings are the explicitly invalid cache comparisons below.

Each viewport completed ten add/remove samples, with five configured cache-disabled and five prewarmed/cache-enabled. All 10/10 probes per viewport were captured, had complete required phase marks, passed monotonic timestamp validation, and reached media metadata readiness. The source URL was matched against the canonical archive record for every probe.

### Phase timings

The table reports p50 / maximum across all ten samples per viewport. Values are rounded to 0.1 ms; catalogue lookup values below the display resolution appear as 0.0 ms.

| Phase                                     | Desktop (ms) | Mobile (ms) |
| ----------------------------------------- | -----------: | ----------: |
| Archive catalogue lookup                  |  <0.1 / <0.1 | <0.1 / <0.1 |
| Lookup to audio-element creation          |   <0.1 / 0.2 |  <0.1 / 0.1 |
| Audio element to source assignment        |    0.1 / 0.4 |   0.1 / 0.4 |
| Source assignment to audio-bank insertion |    0.2 / 0.3 |   0.3 / 0.3 |
| Audio processor setup                     |    0.3 / 1.4 |   0.4 / 1.4 |
| Audio-bank insertion to layer-state event |    0.4 / 1.5 |   0.4 / 1.5 |
| Layer-state event to row insertion        |    1.2 / 1.6 |   1.4 / 1.6 |
| DOM mutation to next-frame geometry read  |  11.4 / 11.6 | 11.3 / 11.9 |
| Click to visible Instrument state         |   6.0 / 12.3 |   5.6 / 8.4 |
| Audio-bank insertion to `loadedmetadata`  |  19.6 / 21.9 | 18.5 / 19.4 |

Playwright operation wall time for layer-add was 30.9 / 46.2 ms desktop and 48.0 / 73.8 ms mobile (p50 / maximum, n=10). This includes the browser automation action and visible-state wait; it is not JavaScript CPU time and is not directly comparable with M44.8's earlier protocol, which also changed the record-selection and layer-add sequence.

### Trace cross-check

The representative layer-add Chrome traces contain no task longer than 50 ms. Maximum `RunTask` was 6.52 ms desktop and 7.39 ms mobile. Maximum `Layout` event was 3.13 ms desktop and 3.03 ms mobile; maximum `UpdateLayoutTree` was 0.21 ms and 0.20 ms respectively.

The approximately 11–12 ms DOM-mutation-to-geometry-read phase includes waiting for the following animation frame. It must not be interpreted as 11–12 ms of layout CPU. The trace confirms that the actual recorded layout work is materially shorter. Likewise, media metadata arrives roughly 18–22 ms after bank insertion, after the Instrument UI has already become visible; this readiness wait is asynchronous and is not blocking initial UI settlement.

### Cache-comparison limitation

The metadata preload completed successfully in both viewports, but Resource Timing reported a 37,810-byte transfer for every sample: all five nominal cold samples and all five nominal warm samples. The audit therefore reports `warmCacheHitCount: 0` and `cacheComparisonValid: false` on desktop and mobile. The configured cache modes did not produce a distinguishable transfer pattern in this test environment; no cold-versus-warm performance conclusion is valid. This does not invalidate the phase probes or browser QA, but the cache comparison remains unaccepted.

### Decision

The measured source lookup, processor setup, state update and row insertion are all small. The largest observed frame-boundary interval is not supported as a long layout task by the raw trace, and metadata readiness occurs after the UI is visible. There is no reproducible production CPU bottleneck or ownership boundary here that justifies extracting or refactoring `js/soundscape.js` or `js/audio.js`.

**M44.9 is closed as an evidence-only milestone.** Keep the current production ownership and UI unchanged. Any later performance investigation should separately instrument frame scheduling versus layout CPU, and only revisit cache comparisons after the QA server's actual Resource Timing/cache behavior is understood.

### Probe integrity refinement

The first instrumentation run produced negative lookup-to-audio-creation intervals because the matching catalogue `Map.get` wrapper updated the lookup end mark on every same-ID hit. A second lookup during Instrument rendering could therefore overwrite the initial source lookup's end mark with a time after audio creation. The correction records the first matching lookup only. The final revision also correlates the created audio element by canonical source URL, limits candidates to elements created after the target click, and rejects any sample whose lookup → element creation → source assignment → bank insertion marks are not monotonic. The first run's derived phase timings are diagnostic only and are excluded from the M44.9 decision.
