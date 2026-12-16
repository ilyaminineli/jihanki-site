# M44.10 — Cache and frame-boundary validation

**Branch:** `game-design`  
**Status:** QA instrumentation committed; exact-head evidence pending  
**Production changes:** none

## M44.9 finding and test-environment cause

M44.9's nominal warm samples still transferred 37,810 bytes. Inspection found that the CI browser URL was `http://127.0.0.1:4173/`, but `index.html` registers the production service worker only on HTTPS or the hostname `localhost`. Its guard therefore skipped registration in CI. The previous test exercised browser media preloading only; it did not exercise the `jihanki-runtime-*` CacheStorage path.

M44.10 changes the QA-only static server and `JIHANKI_BASE_URL` to `http://localhost:4173/`. The harness waits for an active controlling JIHANKI service worker and records its registration scope/script URL. Chromium's HTTP cache is disabled for every cache sample, keeping browser HTTP cache distinct from service-worker CacheStorage.

## Cache provenance protocol

For the same selected archive source and each desktop/mobile viewport:

1. Five cold trials delete that exact URL from the worker's runtime CacheStorage before layer-add. Each sample records CacheStorage before/after and the corresponding CDP media request.
2. Before the warm group, the harness reproduces the legacy detached-`Audio` metadata preload and inspects whether it created a runtime CacheStorage entry.
3. If legacy audio preloading did not populate the worker cache, the harness primes it using an ordinary same-origin GET without a Range header, then verifies the stored response and `X-Jihanki-Cache-Size` header.
4. Five warm trials retain the CacheStorage entry and again add the source with Chromium's HTTP cache disabled.

The per-request evidence includes the `Range` request header, CDP `fromServiceWorker` and disk-cache flags, status, response headers (`Content-Length`, `Accept-Ranges`, `X-Jihanki-Cache-Size`), encoded transfer length, and the Resource Timing `workerStart` value. The cache-path classifier distinguishes a runtime-cache response from a Range request deliberately bypassed by `sw.js`, a service-worker network fallback, browser cache, or an uncontrolled-page network request.

The service worker's current fetch handler deliberately returns without `respondWith` for GET requests carrying a Range header. If media playback uses a Range request, the test should report that as the concrete bypass reason; it must not silently treat an ordinary fetch prime as proof that the media element itself was cache-served.

## Frame-boundary protocol

The DOM observer now marks when the Instrument row appears, when rAF is requested and when its callback begins. It measures `getBoundingClientRect()` synchronously in that callback and schedules a second rAF to measure the following frame boundary.

Reported intervals are separate:
- DOM mutation to first rAF callback.
- First rAF callback to geometry-read start.
- Synchronous geometry-read duration.
- Geometry-read completion to the next rAF callback.

The representative Chrome trace contains UserTiming marks for these transitions. `UpdateLayoutTree` and `Layout` event durations from the trace remain the source for actual style/layout CPU. The rAF intervals include scheduling and frame cadence and must not be described as layout CPU.

## Acceptance and decision gate

M44.10 requires ten complete phase probes per viewport, a controlled service worker in both browser sessions, per-sample cache state and CDP request provenance, and a representative trace with frame marks. Cache comparisons are only labelled valid where the exact CacheStorage entry is verified before warm samples and each observed media request can be classified. An invalid cache comparison is reported as a limitation, not treated as a failed runtime behavior.

No production change is authorized by the harness. The report will state whether the previous full transfer was caused by the skipped service-worker registration, Range bypass, an ineligible response, or another observed path. Likewise, frame-boundary delays will be distinguished from measured style/layout CPU before proposing any optimization.
