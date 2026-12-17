# M44.8 — Soundscape evidence review

**Branch:** `game-design`  
**Evidence run:** [#3139](https://github.com/ilyaminineli/jihanki-site/actions/runs/49907633795)  
**Measured commit:** `8adced952508663135ef27c946ca8b2d447e3585`  
**Browser:** Chromium 160.0.8195.19, Linux x64; desktop and touch-emulated mobile  
**Status:** Evidence reviewed; trace-fixture assertion corrected and browser re-run pending.

## Executive decision

**No production Soundscape extraction is justified by this evidence.** The high layer-add wall times do not correspond to long JavaScript tasks in the raw Chromium trace. Callback attribution shows a coherent Soundscape owner for layer creation, modest work for filtering and source selection, and minimal work for playback control and disposal. The current boundary between `js/soundscape.js` and the shared `js/audio.js` owner should remain intact.

The evidence does identify one performance investigation candidate: layer-add's mobile Playwright p95 is 219 ms. That is user-action-to-visible-state wall time, not CPU time; the captured layer-add trace contains no task longer than 7.03 ms.

## Desktop/mobile distributions

Values are milliseconds. These are Playwright wall-time samples, measured from the user action through the expected visible-state condition; they include browser and automation waiting and must not be read as JavaScript execution duration.

| Soundscape operation  | Desktop p50 / p95 (n) | Mobile p50 / p95 (n) |
| --------------------- | --------------------: | -------------------: |
| Field initial render  |       48.6 / 49.3 (5) |      64.2 / 72.0 (5) |
| Location filter       |       31.4 / 45.8 (5) |      47.1 / 49.4 (5) |
| Location filter reset |       32.7 / 35.4 (5) |      49.5 / 50.2 (5) |
| Record selection      |       33.5 / 47.8 (5) |      51.2 / 92.3 (5) |
| Layer add             |      99.9 / 144.3 (5) |    151.6 / 219.0 (5) |
| Layer removal         |       29.1 / 31.0 (5) |      44.5 / 58.7 (5) |
| Playback start        |       31.7 / 39.2 (5) |      48.2 / 54.0 (5) |
| Playback stop         |       29.5 / 39.4 (5) |      46.7 / 47.1 (5) |
| View switch           |       31.2 / 32.8 (5) |      47.7 / 49.9 (5) |
| Trace preservation    |              30.5 (1) |             34.9 (1) |
| Trace restoration     |              32.3 (1) |             56.8 (1) |
| Layer disposal        |               4.2 (1) |              4.2 (1) |

Trace preservation, trace restoration and disposal have only one measured sample each. They are functional lifecycle probes, not statistically robust performance distributions.

## Chromium trace inspection

The artifact contains separate desktop/mobile traces for Soundscape layer-add and view-switch.

| Trace metric                 | Desktop |  Mobile |
| ---------------------------- | ------: | ------: |
| Layer-add longest RunTask    | 6.57 ms | 7.03 ms |
| Layer-add longest Layout     | 3.17 ms | 2.95 ms |
| Layer-add cumulative Layout  | 8.44 ms | 7.86 ms |
| Layer-add cumulative Paint   | 5.41 ms | 5.50 ms |
| View-switch longest RunTask  | 3.59 ms | 3.81 ms |
| View-switch longest Layout   | 1.52 ms | 1.46 ms |
| View-switch cumulative Paint | 0.67 ms | 0.57 ms |

Neither Soundscape layer-add nor view-switch trace contains an individual RunTask above 50 ms. The measured layer-add wall time is therefore not explained by a single main-thread stall. The trace points instead to multiple small event, DOM/layout and state-settlement steps. The existing capture does not split media readiness, source lookup, DOM insertion and the final visible-state wait into independently timed phases.

The page-wide observer also records long tasks elsewhere during the visitor journey: desktop 8 tasks / 429 ms total / 64 ms maximum; mobile 10 tasks / 535 ms total / 62 ms maximum. Those are document-wide totals, not Soundscape-attributed tasks. The operation-correlated Soundscape summaries report zero long tasks and zero late frames. The separate sustain checkpoint reports one cumulative desktop task and zero mobile; without a task timestamp tied to the sustain interval, that count is not assigned to audio playback.

## Callback-owner evidence

Callback ownership is by registration source. Durations are inclusive of synchronous downstream calls; they are not exclusive CPU attribution.

For the five layer-add samples:

| Registration owner                            | Desktop total | Mobile total |
| --------------------------------------------- | ------------: | -----------: |
| Soundscape event listeners                    |       26.5 ms |      29.9 ms |
| Cabinet Host mutation observers and listeners |        4.8 ms |       5.5 ms |
| Machine event listeners                       |        0.7 ms |       0.6 ms |

Other Soundscape callback totals across their five-sample groups are small: location filtering 9.4 / 10.0 ms desktop/mobile, record selection 10.3 / 11.6 ms, view switch 2.9 / 2.3 ms, playback start 1.3 / 1.3 ms, playback stop 0.9 / 0.9 ms, and removal 4.1 / 4.1 ms.

The initial Field-render interaction has 36.8 ms desktop and 44.0 ms mobile attributed to Machine-registered event listeners, while Soundscape's registered callback total is 0.1 / 0.0 ms. That is a clear example of why registration-owner totals cannot be treated as exclusive module cost.

The whole-journey Machine click callback aggregate is 658.5 ms desktop and 675.5 ms mobile across 138 callbacks, with p95 45.8 / 48.0 ms and maximum 57.9 / 56.5 ms. Those delegated callbacks include downstream work and do not justify moving Soundscape behavior into or out of Machine.

## Lifecycle outcome and QA failure classification

The run completed five of five playback starts on both viewports. The five-second sustain checkpoint observed one active media element. Trace restoration returned the canonical source `eli-fx-car-voice` with matching settings on both viewports: loop enabled, echo/reverse disabled, rate 1.25, volume 61 and pan 0. Disposal then left zero layer IDs, zero layer-owned audio elements and zero playing media on both viewports.

The browser workflow failed only because the QA harness read the Instrument layer-row controls after switching to the Trace view. The view renderer replaces those Instrument DOM nodes, so the saved row snapshot was null even though the Soundscape state remained live and the subsequent persistence, restore and disposal probes succeeded. The snapshot is being moved before the view switch. This is a test-harness ordering defect, not evidence of a production Soundscape defect.

The archive/reference-integrity job for the same measured commit passed, including syntax, complete regression, archive, interface and media-manifest checks.

## Architecture decision

- Keep `js/audio.js` as the shared media, mute and audio-processor owner.
- Keep `js/soundscape.js` as the Acoustic Field state and interaction owner.
- Do not extract a Soundscape submodule based on source-file size or the current wall-time table.
- Do not move callbacks based on the Machine registration-owner aggregate.
- Do not optimize playback start/stop or disposal: their measured callback totals and trace work are already small.

The only justified next measurement is a **layer-add phase breakdown**, especially on mobile: archive source lookup, layer-state creation, audio-element/source assignment, media readiness, DOM insertion/layout, and visible-state settlement. Compare cold and warm cache behavior with at least ten samples per viewport. Keep those marks in the QA profiler; do not add production instrumentation or refactor the runtime before a phase shows repeatable cost.

## Decision

M44.8 finds no evidence-backed production extraction. The next milestone should be M44.9 — Layer-add latency attribution, a QA-only investigation that decomposes the mobile layer-add wall time before any implementation change.
