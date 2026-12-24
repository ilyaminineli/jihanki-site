# M44.10 — Cache and frame-boundary validation

**Branch:** `game-design`  
**Status:** complete — exact-head CI passed; cache path and frame-boundary causes established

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

## Results

**M44.10 accepted.** The final revision on commit [`5a902c5`](https://github.com/ilyaminineli/jihanki-site/commit/5a902c594198812dcf29b9fc3bce09f67f9c40b4) passed [Validate JIHANKI archive / browser QA run #3148](https://github.com/ilyaminineli/jihanki-site/actions/runs/49915445112). Both the Archive and reference-integrity job and the desktop/mobile Chromium job completed successfully. The workflow included the full regression suite. Browser report: zero errors, zero warnings; navigation QA: 14 passed, 0 failed. Artifact: [`jihanki-browser-qa-3148`](https://github.com/ilyaminineli/jihanki-site/actions/runs/49915445112/artifacts/17054835426), ID `17054835426`.

### Cache provenance — cause established

Both browser sessions were controlled by the activated JIHANKI service worker at `http://localhost:4173/sw.js`. Chromium's HTTP cache was disabled during the cache comparison, and the exact runtime CacheStorage entry was inspected before and after each sample.

The result distinguishes three request paths:

| Probe                                     | Request path                                        | Cache result                                                                                        |
| ----------------------------------------- | --------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| Legacy detached-`Audio` metadata preload  | `GET` with `Range: bytes=0-`                        | Bypasses the service worker; does not populate runtime CacheStorage                                 |
| Explicit same-origin GET without Range    | Intercepted by the service worker; network fallback | Stores the 37,510-byte response in `jihanki-runtime-v-55be8b18`, with `X-Jihanki-Cache-Size: 37510` |
| Actual Soundscape layer-add media element | `GET` with `Range: bytes=0-`                        | Bypasses the service worker even when the exact CacheStorage entry already exists                   |

For both desktop and mobile, all five cold samples began with no matching CacheStorage entry and all five warm samples began with the 37,510-byte entry present. Nevertheless, **all five warm media requests per viewport carried `Range: bytes=0-` and none was served by the service worker or its runtime cache**. Each media request transferred 37,698 encoded bytes; aggregate transfer was 188,490 bytes for each five-sample group and viewport.

This is directly explained by the existing `sw.js` fetch guard: GET requests carrying a Range header return before `respondWith` is installed. The guard deliberately leaves Range semantics to the browser/network path. The CI `python3 -m http.server` responds to these requests with status 200 and the full 37,510-byte body; it does not advertise `Accept-Ranges` or return `Content-Range`. That last behaviour is specific to the QA server and is not a claim about the production hosting server.

The M44.9 test had two separate limitations: it used `127.0.0.1`, so the page's hostname guard skipped service-worker registration, and its detached-`Audio` preload used a Range request. M44.10 corrected the first issue and isolated the second. The final audit reports the cache preconditions as valid, while accurately classifying the actual media requests as Range bypasses rather than cache hits.

### Frame boundary — scheduling separated from layout CPU

Ten samples per viewport produced these p50 / p95 / maximum intervals:

| Frame phase                        |       Desktop (ms) |        Mobile (ms) |
| ---------------------------------- | -----------------: | -----------------: |
| DOM mutation → first rAF callback  | 10.5 / 11.4 / 11.4 | 10.3 / 10.9 / 10.9 |
| rAF callback → geometry read start |    0.0 / 0.1 / 0.1 |    0.0 / 0.1 / 0.1 |
| Synchronous geometry read          |    0.0 / 0.1 / 0.1 |    0.0 / 0.1 / 0.1 |
| Geometry read → next rAF callback  | 16.6 / 16.7 / 16.7 | 16.6 / 16.7 / 16.7 |
| DOM mutation → next rAF callback   | 27.2 / 28.1 / 28.1 | 26.9 / 27.6 / 27.6 |

The representative Chrome traces corroborate the separation. Desktop recorded 8 `Layout` events (9.522 ms total, 3.620 ms maximum) and 23 `UpdateLayoutTree` events (1.624 ms total, 0.214 ms maximum). Mobile recorded 6 `Layout` events (8.936 ms total, 3.474 ms maximum) and 14 `UpdateLayoutTree` events (1.297 ms total, 0.203 ms maximum). Maximum `RunTask` was 7.788 ms desktop and 7.549 ms mobile, with no task above 50 ms.

The 10–12 ms first-frame interval is animation-frame scheduling/cadence, not layout CPU. The synchronous geometry read is at or below 0.1 ms. The following 16.6–16.7 ms interval is one frame interval. No production layout optimization is supported by this evidence.

Layer-add Playwright wall time was p50 31.4 ms / p95 44.4 ms desktop and p50 48.1 ms / p95 65.4 ms mobile (n=10). It produced zero operation-correlated long tasks and zero late-frame samples.

### Decision

M44.10 closes both questions without a production change:

- The cache behaviour is explained by the service worker's explicit Range-request bypass. The runtime cache itself works for eligible no-Range requests. Do not change the worker's Range semantics as part of this profiling milestone.
- The previous apparent layout delay is predominantly frame scheduling; actual forced geometry-read duration and trace-derived style/layout CPU are small.
- No production extraction, runtime instrumentation, service-worker change, audio change, or UI redesign is justified.

The browser-QA origin correction is limited to `.github/workflows/validate-archive.yml` and `scripts/browser-qa.mjs`. `sw.js`, `index.html`, `js/audio.js`, `js/soundscape.js`, and UI assets are unchanged.
