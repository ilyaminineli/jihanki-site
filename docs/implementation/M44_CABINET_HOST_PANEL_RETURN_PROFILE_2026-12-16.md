# M44.6 — Cabinet Host panel-return profile

**Date:** 2026-12-16  
**Branch:** `game-design`  
**Baseline source:** workflow run [#3093](https://github.com/ilyaminineli/jihanki-site/actions/runs/49702196340), commit `2df03403942f8235b1fcf0dad0219dad300e0a1d`  
**Artifact:** `jihanki-browser-qa-3093`, generated at `2026-12-16T02:31:35.255Z`  
**Status:** dedicated panel-return trace complete on run [#3135](https://github.com/ilyaminineli/jihanki-site/actions/runs/49898977120); exact focus/scroll/scene/B1–B8 restoration passed on desktop and mobile emulation. No observer or panel-return production extraction is justified by the measured trace.

## Scope

This pass isolates the current CRT visitor path:

`B1 / PHOTO-02 → canonical archive reader → BACK TO TRACE → same Cabinet Forecourt and B1–B8 bank`.

Five repetitions were measured on desktop and five on mobile. The timed operation is the browser-harness wall interval around the delegated action and awaited visible state; callback deltas are synchronous JavaScript attribution, not a partition of the entire wall interval.

## Repeated measurements

| Operation                          |  Desktop p50 / p95 / max |   Mobile p50 / p95 / max | Samples |
| ---------------------------------- | -----------------------: | -----------------------: | ------: |
| Panel open                         | 46.50 / 47.40 / 47.40 ms | 52.20 / 63.70 / 63.70 ms |   5 / 5 |
| Panel close + return to trace      | 62.70 / 64.00 / 64.00 ms | 78.50 / 79.30 / 79.30 ms |   5 / 5 |
| Scene transition to Forecourt      | 46.00 / 46.40 / 46.40 ms | 46.90 / 47.30 / 47.30 ms |   5 / 5 |
| Scene transition to Return Channel | 32.80 / 46.90 / 46.90 ms | 48.60 / 51.70 / 51.70 ms |   5 / 5 |

Raw panel-return samples:

- Desktop: 43.3, 49.5, 63.3, 62.7, 64.0 ms.
- Mobile: 48.6, 79.3, 60.5, 78.9, 78.5 ms.

The close/return wall interval is consistently above scene-transition cost and tends to exceed panel-open cost. This is a prioritization signal only; the measurement includes input dispatch and browser state waiting, and is not equivalent to exclusive Cabinet Host CPU time.

## Callback attribution during close/return

| Attribution                             | Desktop, five samples | Mobile, five samples |
| --------------------------------------- | --------------------: | -------------------: |
| Cabinet Host event listeners            |    39 calls / 12.2 ms |   62 calls / 12.3 ms |
| Cabinet Host MutationObserver callbacks |     10 calls / 1.7 ms |    10 calls / 2.0 ms |
| Machine event listeners                 |     35 calls / 4.2 ms |    35 calls / 4.4 ms |
| Soundscape event listeners              |        0 calls / 0 ms |       0 calls / 0 ms |
| Long Tasks                              |                     0 |                    0 |

Per return, the observed Cabinet Host MutationObserver work is approximately two callbacks and 0.3–0.4 ms total. Cabinet Host event-listener work is approximately 2.3–2.6 ms per sample. These measured callback totals are far below the 62–79 ms wall interval. No long tasks were recorded.

## DOM and state integrity

Before and after every timed close/return sample:

- Total document elements: 331.
- `#screen-content` descendants: 20.
- `#artifact-content` descendants: 101.

The test also confirms that the same eight trace slots return in order, including B1 `PHOTO-02`, B2 `IDLE SIGNAL`, and the existing B3/B4 glyph labels; the fixed round-action bank is hidden while the reader is open and restored on return.

No persistent DOM-node growth was observed in these five-cycle runs.

## Trace pass — dedicated panel return

Workflow run [#3099](https://github.com/ilyaminineli/jihanki-site/actions/runs/49703138689) captured a separate open → canonical reader → BACK TO TRACE trace on both viewports. The trace is a diagnostic addition after the five timed samples, so it does not change their sample count.

Updated five-sample distributions from the same artifact:

| Operation                     |  Desktop p50 / p95 / max |   Mobile p50 / p95 / max |
| ----------------------------- | -----------------------: | -----------------------: |
| Panel open                    | 34.50 / 46.40 / 46.40 ms | 51.90 / 55.80 / 55.80 ms |
| Panel close + return          | 63.00 / 63.60 / 63.60 ms | 78.50 / 80.90 / 80.90 ms |
| Scene transition to Forecourt | 35.60 / 45.50 / 45.50 ms | 47.30 / 47.80 / 47.80 ms |

The separate trace records two primary click interactions per viewport:

| Trace measure                                                      |          Desktop | Mobile touch-emulated |
| ------------------------------------------------------------------ | ---------------: | --------------------: |
| Click EventTiming duration, first / second click                   | 20.79 / 22.56 ms |      35.54 / 36.03 ms |
| Click EventDispatch, first / second click                          |   5.83 / 3.03 ms |        5.62 / 2.89 ms |
| Largest main-thread RunTask in trace                               |          7.77 ms |               6.74 ms |
| Layout-tree update + Layout + PrePaint + Paint inclusive event sum |          9.58 ms |               9.58 ms |
| Cabinet Host MutationObserver deliveries / inclusive time          |      5 / 1.20 ms |           5 / 1.00 ms |
| Cabinet Host event-listener callbacks / inclusive time             |     13 / 7.60 ms |          17 / 7.40 ms |
| New Long Tasks during trace                                        |                0 |                     0 |

EventTiming includes input queueing and presentation, not only application JavaScript. On the touch-emulated mobile run, each click had approximately 15.4–15.6 ms between the event timestamp and enqueue to the main thread; the desktop gap was below 0.1 ms. Processing began about 0.8–1.1 ms after enqueue in both cases. The trace is Playwright mobile emulation, not a substitute for physical-device latency measurement.

### Exact return-state snapshot

Before and after the dedicated trace, both viewports reported the same:

- focused element: B1 `#video` (PHOTO-02);
- focused trace slot: `PHOTO-02 / photo-two`;
- B1–B8 action/label identities, in the same order;
- Cabinet Forecourt scene text;
- page scroll `(0, 0)` and screen-content scroll `0`;
- artifact closed and fixed action bank visible;
- 331 document elements, 20 screen-content elements and 101 artifact-content elements.

Mobile had one 50 ms Long Task already present before the trace; its count and cumulative duration did not increase during the diagnostic. Desktop had zero before and after. Thus, no Long Task was attributed to the panel return itself.

The trace and state snapshot are evidence against an observer-driven bottleneck: observer callbacks are only around 1 ms total during the diagnostic, compared with the much larger end-to-end wall interval. The traces show short event handlers and sub-8 ms RunTasks. Current evidence points to input/presentation scheduling and the overall two-interaction browser path rather than a monolithic observer callback. It does not justify an observer-isolation production change or a new Cabinet Host module solely for speed.

The current harness revision adds explicit equality checks for focus, scroll, scene text, B1–B8 slot identity and action-bank state. That stricter acceptance gate is being rerun on the latest commit.

## Current interpretation

1. The two Cabinet Host observers are not a demonstrated bottleneck. The callback count and duration are small; removing or disabling them would be an unsupported production change.
2. The event-listener callbacks measured so far also do not account for the full wall interval.
3. The extra cost is likely outside the measured synchronous callbacks, but this remains a hypothesis until the panel-return Chrome trace identifies browser work, rendering/layout, scheduling or other non-callback activity.
4. Existing source structure has two observer owners in this module: one observer tracks the artifact container and its open class; the other tracks changes beneath the CRT screen-content root. Current aggregate callback attribution does not separate those instances.

## Final decision — no Cabinet Host extraction warranted

The dedicated desktop/mobile panel-return trace and exact before/after state snapshot passed in workflow run [#3135](https://github.com/ilyaminineli/jihanki-site/actions/runs/49898977120). The timed five-sample close/return p95 is **63.6 ms desktop / 80.9 ms mobile** (p50 63.0 / 78.5 ms).

| Trace measure                                                      |          Desktop | Mobile touch-emulated |
| ------------------------------------------------------------------ | ---------------: | --------------------: |
| Click EventTiming, first / second                                  | 20.79 / 22.56 ms |      35.54 / 36.03 ms |
| Click EventDispatch, first / second                                |   5.83 / 3.03 ms |        5.62 / 2.89 ms |
| Largest main-thread RunTask                                        |          7.77 ms |               6.74 ms |
| Layout-tree update + Layout + PrePaint + Paint inclusive event sum |          9.58 ms |               9.58 ms |
| MutationObserver deliveries / inclusive time                       |      5 / 1.20 ms |           5 / 1.00 ms |
| New Long Tasks during trace                                        |                0 |                     0 |

EventTiming includes input queueing and presentation, not only application JavaScript. The mobile-emulated clicks had approximately 15.4–15.6 ms between event timestamp and enqueue to the main thread; desktop was below 0.1 ms. Processing began about 0.8–1.1 ms after enqueue on both. This is Playwright mobile emulation, not physical-device latency evidence.

Before and after the trace, both viewports restored the exact same state: focused element B1 #video (PHOTO-02), focused trace slot, B1–B8 action/label identities and order, Cabinet Forecourt scene text, page scroll (0, 0), screen-content scroll 0, artifact closed, fixed action bank visible, and the same counts (331 document elements, 20 screen-content elements, 101 artifact-content elements).

Mobile had one 50 ms Long Task already present before the trace; its count and cumulative duration did not increase during the diagnostic. Desktop had zero before and after. No Long Task was attributed to panel return.

**Decision:** the measured observer cost is approximately 1 ms total in the dedicated trace and 0.3–0.4 ms per timed return. The event callbacks and main-thread tasks do not account for the full wall interval; mobile input queueing/presentation scheduling is a visible contributor. No observer-driven bottleneck or independent panel-return module boundary has been demonstrated. Do not extract or modify production observers, add another host module, or move the B1–B8 bank. Preserve the single integrated host, exact return/focus stack and classic engine ownership.

The stricter exact-state assertion is now part of the passing browser harness. M44.6.1 profiling is closed as a negative extraction result; M44.6.2 Forecourt production-test stabilization and M44.6.3 architecture/interface regression reconciliation are accepted in the same exact-head archive/browser run.
