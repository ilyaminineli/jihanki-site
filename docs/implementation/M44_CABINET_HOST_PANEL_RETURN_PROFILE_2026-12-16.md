# M44.6 — Cabinet Host panel-return profile

**Date:** 2026-12-16  
**Branch:** `game-design`  
**Baseline source:** workflow run [#3093](https://github.com/ilyaminineli/jihanki-site/actions/runs/49702196340), commit `2df03403942f8235b1fcf0dad0219dad300e0a1d`  
**Artifact:** `jihanki-browser-qa-3093`, generated at `2026-12-16T02:31:35.255Z`  
**Status:** first attribution pass complete; panel-return-specific Chrome trace pending in the current QA revision.

## Scope

This pass isolates the current CRT visitor path:

`B1 / PHOTO-02 → canonical archive reader → BACK TO TRACE → same Cabinet Forecourt and B1–B8 bank`.

Five repetitions were measured on desktop and five on mobile. The timed operation is the browser-harness wall interval around the delegated action and awaited visible state; callback deltas are synchronous JavaScript attribution, not a partition of the entire wall interval.

## Repeated measurements

| Operation | Desktop p50 / p95 / max | Mobile p50 / p95 / max | Samples |
|---|---:|---:|---:|
| Panel open | 46.50 / 47.40 / 47.40 ms | 52.20 / 63.70 / 63.70 ms | 5 / 5 |
| Panel close + return to trace | 62.70 / 64.00 / 64.00 ms | 78.50 / 79.30 / 79.30 ms | 5 / 5 |
| Scene transition to Forecourt | 46.00 / 46.40 / 46.40 ms | 46.90 / 47.30 / 47.30 ms | 5 / 5 |
| Scene transition to Return Channel | 32.80 / 46.90 / 46.90 ms | 48.60 / 51.70 / 51.70 ms | 5 / 5 |

Raw panel-return samples:

- Desktop: 43.3, 49.5, 63.3, 62.7, 64.0 ms.
- Mobile: 48.6, 79.3, 60.5, 78.9, 78.5 ms.

The close/return wall interval is consistently above scene-transition cost and tends to exceed panel-open cost. This is a prioritization signal only; the measurement includes input dispatch and browser state waiting, and is not equivalent to exclusive Cabinet Host CPU time.

## Callback attribution during close/return

| Attribution | Desktop, five samples | Mobile, five samples |
|---|---:|---:|
| Cabinet Host event listeners | 39 calls / 12.2 ms | 62 calls / 12.3 ms |
| Cabinet Host MutationObserver callbacks | 10 calls / 1.7 ms | 10 calls / 2.0 ms |
| Machine event listeners | 35 calls / 4.2 ms | 35 calls / 4.4 ms |
| Soundscape event listeners | 0 calls / 0 ms | 0 calls / 0 ms |
| Long Tasks | 0 | 0 |

Per return, the observed Cabinet Host MutationObserver work is approximately two callbacks and 0.3–0.4 ms total. Cabinet Host event-listener work is approximately 2.3–2.6 ms per sample. These measured callback totals are far below the 62–79 ms wall interval. No long tasks were recorded.

## DOM and state integrity

Before and after every timed close/return sample:

- Total document elements: 331.
- `#screen-content` descendants: 20.
- `#artifact-content` descendants: 101.

The test also confirms that the same eight trace slots return in order, including B1 `PHOTO-02`, B2 `IDLE SIGNAL`, and the existing B3/B4 glyph labels; the fixed round-action bank is hidden while the reader is open and restored on return.

No persistent DOM-node growth was observed in these five-cycle runs.

## Current interpretation

1. The two Cabinet Host observers are not a demonstrated bottleneck. The callback count and duration are small; removing or disabling them would be an unsupported production change.
2. The event-listener callbacks measured so far also do not account for the full wall interval.
3. The extra cost is likely outside the measured synchronous callbacks, but this remains a hypothesis until the panel-return Chrome trace identifies browser work, rendering/layout, scheduling or other non-callback activity.
4. Existing source structure has two observer owners in this module: one observer tracks the artifact container and its open class; the other tracks changes beneath the CRT screen-content root. Current aggregate callback attribution does not separate those instances.

## Next diagnostic pass

The browser harness is being extended with one additional, unmeasured trace per viewport after the five timed repetitions. That trace records before/after:

- active element and focused trace slot;
- page and screen-content scroll positions;
- scene text and exact B1–B8 action/label identity;
- artifact-open state and action-bank visibility;
- owner callback totals and long-task counters;
- the representative Chromium trace for panel open → canonical reader → BACK TO TRACE.

The unmeasured trace must not be added to the five-sample latency distribution. After inspecting its Main/Renderer timeline, decide whether a narrower diagnostic is warranted. An observer-isolated control is justified only if the trace or new per-observer metrics show meaningful observer cost. No M44.6 production extraction is approved by this first pass.
