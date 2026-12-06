# JIHANKI — Game Design Review and Improvement Decision

**Review date:** 2 December 2026  
**Reviewed branch:** `game-design`  
**Review scope:** Existing in-cabinet art-game, authored game data, runtime, design documents and current QA evidence.  
**Full review:** [Download the detailed Markdown review](https://github.com/ilyaminineli/jihanki-site/blob/game-design/docs/design/JIHANKI_GAME_DESIGN_REVIEW.md)

## Executive decision

Do not expand the game with more rooms, quests, lore, collectibles or interface systems yet. Rework the interaction design of the current vertical slice first.

The current implementation has a suitable host and a useful data-driven engine, but the actual playable content is thin: two scenes, two fictional objects and one optional quest. The central “Three Marks” investigation can be completed by collecting the Carbon Slip, inspecting the relay plate and selecting Listen at the return pipe. The authored data explicitly makes seating the slip and operating the cooling relay optional. As a result, the player can complete the puzzle without using the key mechanism the scenario introduces.

The recommended identity is **JIHANKI as a memory instrument**: the archive is the material, the cabinet is the instrument, and the player operates it to discover relationships between fragments through changing states, traces, receipts and returns.

## Updated owner decisions — 2 December 2026

The detailed owner-supplied review is now represented as two authoritative repository documents:

- [Gameplay Direction and Binding Decisions](JIHANKI_GAMEPLAY_DIRECTION.md) records the memory-instrument direction, causal Three Marks redesign, control grammar, archive-led second trace and unfamiliar-player acceptance.
- [Front-End Ownership Map](../implementation/FRONTEND_OWNERSHIP_MAP.md) defines CSS/JavaScript ownership, staged machine.js extraction and generated service-worker dependency management.

Implementation slices already committed on `game-design` improve per-object Pocket inspection and accessible dialog naming, separate relationship definitions by theme, and generate/check the offline shell with bounded runtime caching. These changes do not make the full gameplay rewrite or physical accessibility QA complete.

### Latest implementation checkpoint — 2 December 2026

The P0 Three Marks change is now present in authored world data and both the classic runtime engine and the test-oriented ES-module core: the Carbon Slip must be collected and seated, the relay plate inspected, the written pipe pattern acknowledged, and the cooling relay actively vibrating when comparison occurs. The classic engine rechecks that live relay state at comparison time, preventing a player from switching the relay off after becoming ready and still completing the investigation. The CRT exposes the current state of the mechanism and contextual missing-step guidance.

The offline shell version now fingerprints the Git blob identity of every cached dependency. Both shell and runtime cache namespaces follow that fingerprint, while the runtime cache remains bounded. This avoids manual version bumps for ordinary changes to existing shell files.

These are implementation changes, not evidence that the experience has passed browser, assistive-technology, physical cabinet or unfamiliar-player acceptance. CI and real-device evidence remain required at one exact candidate SHA.

## Binding constraints to preserve

- The eight tall selectors remain VIDEO, PHOTO, UTAU, DOCS, MUSIC, SOUND, NOTES and PERF.
- The additional eight round buttons remain the separate game-action bank.
- COIN remains an archive credit control, not game currency.
- HOME exits to ordinary JIHANKI home while preserving game progress.
- BACK TO TRACE restores the game view after archive browsing.
- MEMORY / PICK UP keeps its existing pickup/transaction/maintenance arbitration.
- The game remains inside the existing `index.html` cabinet. The CRT is the immediate state display; the existing `#artifact` window is the expanded inspection surface.
- Game-local inventory/notebook/save remain separate from canonical archive records, Collection and transaction receipts.

## Core recommendations

1. **Turn Three Marks into a causal mechanism puzzle.** Make slip placement, relay state and pipe signal affect one another. Use deterministic state and written/visual feedback; never require actual audio playback, timing, colour-only cues or irreversible failure.
2. **Give the eight round buttons stable meanings.** Avoid making a button change from LISTEN to USE SLIP or from WAIT to COMPARE when the scene changes. Keep a stable verb per position, with scene-specific targets and concise CRT hints.
3. **Make the real archive the source of future investigations.** Use verified typed relationships between existing photographs, dated chapters, companion accounts, field recordings and authored works. Do not fill the project with unrelated fantasy lore.
4. **Use the existing machine window for depth.** CRT = current place/state/short prompt; artifact window = full record, object inspection, evidence comparison, notebook and save tools.
5. **Express progress as known / connected / tested / preserved**, not XP, levels, scores or completion percentages.
6. **Make machine responses truthful.** Personalisation should describe actual browser-local encounters, not imply server memory or psychological knowledge.
7. **Do not rewrite the engine.** Existing conditions already include `object-used`, `flag-set`, `action-performed`, `spot-inspected` and `sound-heard`; the condition evaluator is AND-based. The first improvement can likely be data and focused host changes.

## Priority order

- **P0:** Rework Three Marks so the player observes evidence, uses the slip, operates the relay, observes a state change, compares and preserves a trace.
- **P1:** Stabilise the eight-button vocabulary and verify its touch-target size after cabinet scaling.
- **P2:** Add one content-led trace using existing archive relationships, after verifying provenance.
- **P3:** Make visit history, receipts and subtle machine response useful and revisitable.
- **P4:** Complete real-device, screen-reader, keyboard, audio, storage and unfamiliar-player acceptance before release.

## Known verification boundary

The QA report records a successful test baseline on one tested commit and a headless Chromium flow through desktop and mobile emulation. It also records a Pocket truth-layer contrast issue (4.49:1 against a 4.5:1 threshold), an archive checksum mismatch and outstanding physical-device, screen-reader, audible-playback and unfamiliar-player checks. A later QA baseline #330 passed on SHA `086ab007`; archive validation #1601 failed on a different earlier SHA `5d06f35`. Do not combine results from different commits into one all-green claim.

The complete review contains the source references, current-control assessment, revised puzzle flow, machine philosophy, archive-trace examples, technical feasibility notes, QA criteria and detailed implementation plan.

**Final recommendation:** build one coherent, replayable 5–10 minute investigation before adding more game systems. The test is whether the interaction could only exist in JIHANKI because it emerges from this archive, this cabinet and its specific ways of storing and returning memory.
