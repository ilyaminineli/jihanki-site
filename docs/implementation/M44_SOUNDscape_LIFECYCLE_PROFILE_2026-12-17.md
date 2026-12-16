# M44.7 — Soundscape lifecycle profiling

**Branch:** `game-design`  
**Implementation scope:** QA-only instrumentation in `scripts/browser-qa.mjs`  
**Production owners:** `js/soundscape.js` for Acoustic Field state; `js/audio.js` for shared media, mute and audio-processor ownership.  
**Status:** Five-cycle desktop/mobile measurements and lifecycle probes captured in run #3139; browser QA had a test-harness snapshot-order failure, now corrected pending rerun.

## Measurement contract

The browser QA run exercises the same visitor journey at desktop and touch-emulated mobile viewports. For each viewport, it records five repetitions of Field initial render, location filtering and reset, record selection, layer add and layer removal, playback start and playback stop. The fifth playback cycle includes the existing five-second sustain observation. Trace preservation, trace restoration and final layer disposal are captured as separate operations with state and resource checks.

The per-operation sample summaries report p50, p95 and maximum wall durations. Those durations include Playwright's awaited visible-state conditions; they are not CPU-only measurements. Source-attributed callback deltas, document-wide Long Tasks and Chromium timeline captures remain the evidence for main-thread cost.

## Lifecycle acceptance

- Each add/remove repetition returns Soundscape state to its previous layer count and checks the layer-owned audio-element count against that state.
- Each playback stop waits for the playback control to become inactive and every layer audio element to be paused.
- A deliberately configured, single-source arrangement is preserved under a unique QA-local name; the stored trace must retain the canonical archive source ID.
- Restoring the trace must reconstruct the exact ordered layer ID list, one layer media element, and persisted loop/reverse/echo/rate/volume/pan settings.
- `JIHANKI_SOUNDSCAPE.dispose(root)` must leave no layer IDs, no layer audio elements and no active document media.

This does not test physical output routing, a physical handset, or long-duration audio-context stability. Mobile is Chromium touch emulation, not a physical device.

## Architecture decision

No production Soundscape or shared audio-owner code changed. Keep `JIHANKI_AUDIO` as the shared media/mute owner. Do not extract Soundscape modules on the basis of Playwright wall-time distributions alone. Review exact-head raw Chromium traces and repeated callback attribution first; only a reproducible ownership boundary or measurable user-facing regression can justify a production extraction.


## M44.8 evidence review

Run [#3139](https://github.com/ilyaminineli/jihanki-site/actions/runs/49907633795) produced desktop/mobile operation distributions, callback-owner profiles and raw Soundscape layer-add/view-switch traces. Layer-add wall time reaches 144.3 ms desktop p95 and 219.0 ms mobile p95, but the corresponding longest Chromium RunTask is 6.57 / 7.03 ms and no Soundscape operation-correlated Long Task was recorded. Trace restoration reproduced the expected source/settings and disposal left no layer media or active playback. The browser run's only errors were the QA harness reading Instrument row controls after switching to Trace; the snapshot is now moved before that switch and the rerun remains the acceptance gate.

M44.8 found no justified production extraction. Keep the current `js/soundscape.js` and `js/audio.js` ownership boundary. The next evidence task is M44.9 — QA-only layer-add latency attribution, with separate timings for source lookup, state creation, media readiness, DOM insertion/layout and visible-state settlement, using at least ten samples per viewport.
