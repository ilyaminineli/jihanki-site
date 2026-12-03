# JIHANKI — Feature Registry

**Purpose:** Canonical inventory of designed, implemented and visitor-accessible JIHANKI features.  
**Owner:** Integration Coordinator. Specialists provide source/verification evidence in their own handoffs; they do not edit this registry.  
**Audited runtime source:** 3bf9d7203d68b009e094d5cab5f69e799808533d  
**Prior documentation reconciliation baseline:** e65a1dbc81e6a46e21290525cb6305136c39a63d (3 December reconciliation commit)  
**Main at comparison:** 2c008acb2471800258e2e8f1457eee942d4ea558 (game-design was 202 ahead / 1 behind at the 3 December comparison)  
**Canonical player-facing host:** index.html / original vending-machine cabinet  
**Related owner correction:** JH-UI-001 — C1–C4 IN_PROGRESS; C5 BLOCKED. The original brief remains the item-level resolution ledger.

## Status model

- **Implemented, browser verification pending:** Active visitor route and runtime implementation exist; representative browser/device evidence is not complete.
- **Implemented, exact-head automation not green:** Runtime/source exists, but the current exact-head test gate is failing or not yet complete.
- **Implemented, owner decision pending:** Working visitor route exists; the owner has not approved its inclusion in the frozen slice.
- **Designed only:** Design exists without an active runtime route.
- **Implemented but inaccessible:** Source exists, but no canonical visitor route is connected.
- **Rejected:** Explicitly superseded or prohibited as player-facing architecture.
- **Blocked / Deferred:** Use only for a real dependency or owner-approved deferral. Deferred is not solved.

Source, automated, browser, physical-device, keyboard, screen-reader, audio and unfamiliar-player evidence must remain separate.

## Exact-current-head browser evidence

[Archive workflow run 47025417915](https://github.com/ilyaminineli/jihanki-site/actions/runs/47025417915) completed successfully on runtime source HEAD 3bf9d7203d68b009e094d5cab5f69e799808533d. Its Archive/reference integrity and desktop/mobile Chromium jobs both passed. The separate QA regression workflow run 47025417854 also completed successfully. Artifact [jihanki-browser-qa-1754](https://github.com/ilyaminineli/jihanki-site/actions/runs/47025417915/artifacts/15681191389) contains browser screenshots and accessibility reports. This is CI and emulated-browser evidence; it does not establish physical-device, screen-reader, or unfamiliar-player acceptance.

## Registry

| Feature ID | Feature                                                  | Source of truth                                                                  | Implementation status at runtime HEAD 3bf9d72                                                                                   | Remaining acceptance                                                                         |
| ---------- | -------------------------------------------------------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| JH-FTR-020 | Memory Weave / Uno-Misaki archive-led scene              | data/game/world.json; js/game/cabinet-host.mjs                                   | Implemented in the original CRT; five canonical records are browsable via existing archive viewer                               | Uncoached discovery, source-reading clarity, return context and owner review                 |
| JH-FTR-021 | Evidence-gated archive relationship confirmation         | data/game/world.json; js/game-engine.js; tests/game-archive-connections.test.mjs | Implemented; two authored connections require all endpoints to be viewed before confirmation; repeat confirmation is idempotent | Player comprehension of relationship type, evidence sufficiency and caveats                  |
| JH-FTR-022 | Source-linked game Field Notebook connection discoveries | js/game-engine.js; js/game-state.js; tests/game-archive-connections.test.mjs     | Implemented; confirmed relationship IDs and provenance-bearing Notebook entries persist through save/export/import              | Player understanding and meaningful revisit value; do not merge with canonical archive Notes |

## Supporting archive integration

Themed relationship data is split into record links, place links and trails and loaded before the relationship query API. The curated Satyam 1 trace is source-backed and checks that photo-127, daily-2026-08-03 and photo-173 have been encountered before awarding its field-pass. The archive relationship/local-asset validator was skipped on the current exact-head run after generated shell validation failed, so this remains source/test-supported but not current-head archive-validator-verified. Supporting source: [relationships.js](../../js/relationships.js), [record-links.js](../../data/relationships/record-links.js), [place-links.js](../../data/relationships/place-links.js), [trails.js](../../data/relationships/trails.js), [memory-traces.js](../../js/memory-traces.js) and [satyam-trace-source.test.mjs](../../tests/satyam-trace-source.test.mjs). This is archive infrastructure, not a second game or extra scene. Visitor-facing/browser verification remains separate from source/test presence.

### Memory Weave archive integration

Memory Weave is a game scene, not an independent copy of the archive graph. It references canonical records photo-251, photo-206, daily-2026-07-25, sound-12 and tunnel. Its two authored connections are endpoint-gated and preserve relation kind, truth layer and explicit source caveats. Confirmation persists in the game save and writes a game Field Notebook discovery with the original endpoint IDs. It does not mutate archive records or canonical Notes. The active implementation and focused tests are listed in JH-FTR-020 through JH-FTR-022 above. Player-facing comprehension and revisit acceptance remain open.

## Change control

The runtime implementation baseline for this registry refresh is 3bf9d7203d68b009e094d5cab5f69e799808533d. The subsequent reconciliation commits changed documentation only; they did not change game runtime behaviour.

1. Preserve stable Feature IDs; do not silently remove or renumber entries.
2. Specialists refresh their own canonical handoffs and assigned implementation paths.
3. The Integration Coordinator alone updates this registry and the Work Board.
4. When an access path changes, update both the visitor route and matching runtime source.
5. A design document, stylesheet or test fixture alone does not prove a visitor-facing implementation.
6. Keep automated results distinct from browser, device, screen-reader, audio and unfamiliar-player acceptance.
7. Read the [owner-correction index](../implementation/owner-correction-briefs/README.md) and every relevant brief before each new or resumed task.
