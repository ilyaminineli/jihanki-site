# M44.7 — Soundscape lifecycle profiling

**Branch:** `game-design`  
**Implementation scope:** QA-only instrumentation in `scripts/browser-qa.mjs`  
**Production owners:** `js/soundscape.js` for Acoustic Field state; `js/audio.js` for shared media, mute and audio-processor ownership.  
**Status:** Instrumentation prepared; exact-head desktop/mobile Chromium run and trace inspection pending.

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
