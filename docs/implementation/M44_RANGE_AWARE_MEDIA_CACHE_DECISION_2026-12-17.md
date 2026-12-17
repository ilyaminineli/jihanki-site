# M44.11 — Range-aware media caching product decision

**Branch:** `game-design`  
**Status:** decision recorded — deferred; not a product requirement  
**Baseline:** `7b63b65eda9ae6d74b718c7107891e6b29db6525`  
**Production changes:** none

## Decision

Do **not** promote Range-aware service-worker caching to a JIHANKI product requirement at this stage. Keep the current `sw.js` policy that lets requests carrying a `Range` header bypass the service worker.

This is a deliberate deferral, not a rejection of offline listening as a possible future capability. The current product specifications establish offline application-shell support and graceful operation when audio is unavailable; they do not establish a promise that arbitrary archive recordings, once visited or selected, must remain playable offline.

The observed cache miss is therefore not, by itself, a product defect. It identifies a boundary between the offline shell and dynamically requested media that should only be changed after the intended visitor experience is explicit.

## Evidence and current contract

### 1. Offline support is presently an application-shell guarantee

- The project documentation and generated-shell workflow describe an offline application shell.
- `scripts/build-service-worker-shell.mjs` constructs the shell from the application entry point, its scripts/styles, core archive data, CSS dependencies, and local media explicitly referenced by the shared machine-audio owner.
- The current `sw-shell.js` includes the machine's local cue/ambient assets. It does not enumerate the complete archive recording catalogue as a pre-cached offline media library.
- This shell boundary must not be confused with a promise that every dynamically selected archive recording is available offline.

### 2. Runtime media caching is opportunistic and bounded

The current `sw.js` runtime cache:

- considers same-origin audio files with a per-asset ceiling of 8 MiB;
- enforces a total runtime-cache budget of 48 MiB and a maximum of 40 entries;
- stores eligible successful responses only when the response exposes a usable positive `Content-Length`;
- relies on ordinary non-Range GETs to reach its runtime-cache path; and
- deliberately returns without installing a response handler for GET requests carrying `Range`.

There is no visitor-facing download/pin action, retention promise, or offline-availability indicator for Sound Lab recordings. A bounded opportunistic cache is not equivalent to a durable offline-media feature.

### 3. The current sound contract makes audio non-essential to progression

`docs/sound/CABINET_FORECOURT_SOUND_DESIGN.md` states that missing, blocked, or muted audio must not block an action or progression. It also keeps the game and archive within one shared audio owner. The requirement is graceful degradation, not guaranteed playback under every network condition.

The Sound Lab remains a meaningful archive-listening surface, but its existence alone does not specify offline availability, cache retention, download behavior, or an offline guarantee.

### 4. M44.10 established the request path, not a production-host defect

M44.10 proved that the actual Soundscape media element requests `Range: bytes=0-`, and that those requests bypass the service worker even when an equivalent full response is already present in CacheStorage.

The CI server used for that measurement was Python's static HTTP server. It answered the Range requests with a full `200` response and did not advertise `Accept-Ranges` or return `Content-Range`. These observations describe the test origin; they do **not** establish how the deployed production host handles byte ranges.

Consequently, the measured full-body transfer in M44.10 is not a valid basis for claiming that production playback is inefficient or broken. Production-origin Range semantics and real offline-listening demand have not yet been established.

## Product interpretation

The current visitor-facing contract should be understood as follows:

| Area                                                   | Current contract                                                                      |
| ------------------------------------------------------ | ------------------------------------------------------------------------------------- |
| Application shell and declared dependencies            | Offline-capable through the generated shell cache                                     |
| Machine cue/ambient assets included in that shell      | Available from the shell cache after successful installation                          |
| Dynamically selected archive recordings                | Network/browser availability; best-effort runtime caching where the request qualifies |
| Sound Lab playback after a Range request               | Not guaranteed by the service worker's runtime cache                                  |
| Actions and game progression when audio is unavailable | Must remain usable; no audio-only progression dependency                              |
| Explicitly saved offline recordings                    | No such product capability is currently defined                                       |

Do not market, document, or test the current opportunistic runtime cache as an offline Sound Lab guarantee.

## Reopening criteria

Reopen this decision only when at least one of these product needs is explicit:

1. **Offline installation / kiosk use:** visitors must be able to listen to a defined set of archive recordings in a location with intermittent or absent connectivity.
2. **Offline revisit:** a visitor who has deliberately prepared a recording for offline use must be able to replay and seek it without a network connection.
3. **Explicit media preservation:** JIHANKI gains a visitor-facing action to save/pin selected recordings for later offline listening, with a visible availability and storage policy.

Before implementation, the requirement must identify:

- which catalogue families and formats are in scope (Sound Lab field recordings, Archive Listening works, record-level previews, or a smaller curated set);
- whether availability is automatic, best-effort, or explicitly user-pinned;
- what counts as a completed download and which playback/seek actions must work offline;
- the maximum per-item and total storage budgets, eviction policy, and user messaging when an item is removed or cannot be stored;
- how updates to a canonical media URL invalidate an older cached representation; and
- which supported browsers/devices and deployment origins are in scope.

An unqualified requirement such as “cache audio offline” is too ambiguous to implement safely.

## Future design and correctness gate

If a product requirement is approved, create a separate design milestone before editing `sw.js`. The design must choose and justify one representation strategy:

- **Complete-representation cache:** fetch/store a complete response and synthesize correct partial responses for later Range requests; or
- **Segment cache:** store independently keyed byte intervals and define how gaps, overlaps, eviction, and complete-object reconstruction work.

Do not mix partial responses into the same cache key/contract as a complete representation. The selected strategy must preserve HTTP semantics, including at least:

- valid single ranges: `bytes=0-0`, `bytes=N-M`, `bytes=N-`, and `bytes=-N`;
- correct `206 Partial Content`, `Content-Range`, `Content-Length`, and `Accept-Ranges` behavior;
- unsatisfiable and malformed ranges, including correct `416 Range Not Satisfiable` handling where applicable;
- `If-Range` with entity tags and date validators, plus resource replacement/invalidation;
- origins that ignore Range and return `200`, and origins that correctly return `206`;
- cold, warm, offline-hit, partial-cache-miss, interrupted-transfer, overlapping, repeated, and cache-eviction paths; and
- unchanged behavior for ordinary GET/HEAD, cross-origin requests, unsupported media, and application-shell resources.

The test origin must implement real Range behavior rather than emulate it with a full-body `200`. The deployed production origin must also be probed before making claims about user-visible transfer or playback behavior. Tests should verify status and headers as well as exact returned bytes; reduced transfer size alone is not a correctness assertion.

## Scope boundary

This decision does not authorize:

- a change to the current service-worker Range guard;
- pre-caching the entire archive media catalogue;
- increasing the existing storage budgets;
- adding download, pin, progress, or offline badges to the interface;
- changing Soundscape or shared audio ownership; or
- changing the archive's canonical media files or URLs.

**M44.11 closes as a product-requirement assessment only.** The current worker and UI remain unchanged. Any future Range-aware implementation requires an approved product scope, its own design record, isolated correctness tests, and separate production acceptance.
