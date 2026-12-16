# M44.9 — Soundscape layer-add latency attribution

**Branch:** `game-design`  
**Status:** QA instrumentation committed; exact-head browser evidence pending  
**Production changes:** none

## Question

M44.8 found a 219 ms mobile p95 for the user-action-to-Instrument-visible interval, but the trace did not isolate source lookup, media setup, state mutation, rendering, or resource readiness. M44.9 adds phase marks without changing the Soundscape or shared audio runtime.

## Probe boundaries

The browser-only probe observes the existing implementation boundaries:

| Phase | Observation |
|---|---|
| Archive source lookup | Timed matching `Map.get(recordId)` returning the canonical archive record from `JIHANKI_ARCHIVE_CATALOGUE` |
| Audio element and source | `Document.createElement("audio")` and the native media `src` setter |
| Audio-bank insertion | The new audio element appended to `[data-sound-audio-bank]` |
| Processor setup | Duration of `JIHANKI_AUDIO.createSoundLabLayer(audio)` |
| Layer state | `JIHANKI_EVENTS.record("sound-layer-added", ...)`, emitted after the layer state is appended |
| DOM insertion | MutationObserver detection of the new `[data-sound-layer-row]` |
| Layout | `getBoundingClientRect()` in the following animation frame to force geometry calculation |
| Visible settlement | Existing browser assertion that the new row exists and INSTRUMENT is active |
| Media readiness | `loadedmetadata`/`error` outcome plus the matching Resource Timing entry |

All monkey-patches and observers exist only for one QA sample and are restored before the next operation. Audio-element timestamps are correlated by the expected canonical source URL and are only captured for audio elements created after the target click; this excludes unrelated page/button audio. The first matching catalogue Map lookup is used, and a timestamp-order assertion rejects contaminated or impossible phase sequences. No instrumentation is shipped in production files.

## Sampling protocol

Each viewport performs ten controlled layer-add/remove cycles using the same initially selected archive source. Five cold samples clear and disable Chromium's HTTP cache before the add. Five warm samples follow a metadata preload with the HTTP cache enabled. Each trial stores its cache condition, phase timestamps/durations, media readiness, and Resource Timing transfer/encoded/decoded byte data. Every add is followed by the existing full layer removal check. The five record-selection probes run separately, so their preview-media request cannot contaminate the cold-cache group.

The browser service worker is deliberately left enabled to preserve the normal page request path. A zero Resource Timing transfer size is treated as evidence of a memory/service-worker/cache response, not proof that the media was never requested. The cache-comparison audit requires positive transfer sizes for all five cold samples and zero transfer size for all five warm samples; otherwise the phase data remains useful but the cold/warm comparison is explicitly invalid. Network throttling is not introduced, so this remains a controlled Chromium comparison rather than a physical-device latency claim.

## Acceptance gate

M44.9 requires ten captured layer-add probes and ten successful corresponding removals on both viewports, five samples per cache condition, no probe restoration errors, valid phase ordering, and recorded media readiness/resource outcomes. The resulting phase distributions must be reviewed against the raw Chromium traces. Missing marks or cached responses in the nominal cold group invalidate that group's comparison rather than being silently counted as cold.

No production optimization, extraction, or UI change is authorized by the instrumentation alone. A later change requires a repeatable phase cost which survives the cache comparison and agrees with the browser trace.

## Result

Pending exact-head Chromium Actions run. The committed workflow artifact is the evidence source; no timing result is asserted in this document before that run completes.

### Probe integrity refinement

The first instrumentation run completed, but its phase data showed negative lookup-to-audio-creation intervals. Inspection identified that the global `createElement("audio")` hook could capture unrelated page/button audio before the Soundscape source element. The next revision correlates the created element with the canonical source URL, ignores audio created before the target click, and rejects any sample whose lookup → element creation → source assignment → bank insertion timestamps are not monotonic. The first run's phase timings are therefore diagnostic only and are not used for the M44.9 decision.
