# JIHANKI — Integration Reconciliation Report

**Date:** 4 December 2026  
**Repository:** [ilyaminineli/jihanki-site](https://github.com/ilyaminineli/jihanki-site)  
**Locked branch:** game-design only  
**Current inspected `game-design` HEAD:** `b98380f96f8ce39e311828e02729d847f89c7f79` (documentation-only follow-up on implementation/test commit `e5a1baeb78ef64aa5c252a8d362ee636424bbbb2`)  
**Current `main` HEAD:** `6928a7176d47aefb43755e72364b9980c8399ed9`  
**Branch relation at CI-validated HEAD:** 14 ahead / 0 behind main; no merge approval implied.  
**Current exact-head QA:** 47367726952 — 139/139 passed.  
**Current Archive/Browser:** 47367726895 — archive/reference and desktop/mobile Chromium jobs both passed.  
**Current browser artifact:** `jihanki-browser-qa-1887`, ID `15856473704`.  
**Canonical host:** index.html

## 1. Outcome

The cross-agent work is integrated into one JIHANKI cabinet experience. The existing application and cabinet remain the only player-facing host. Three authored CRT scenes are present: Cabinet Forecourt, Return Channel and Memory Weave. The machine's original archive selector bank, separate round game-action bank, COIN, HOME, MEMORY / PICK UP and machine-owned #artifact window retain their responsibilities.

The prior coordinator audit and board were materially stale. They cited an older runtime snapshot, superseded CI failures and an obsolete branch comparison. The canonical Feature Registry contained only JH-FTR-020–022 even though the Work Board tracked JH-FTR-001–022. Those coordinator-owned records have now been reconciled against the current source, handoffs and exact-source workflow.

**Current outcome: TECHNICAL BASELINE VERIFIED; HUMAN ACCEPTANCE STILL OPEN.** The three-scene implementation remains inside the canonical JIHANKI cabinet. Return Trace remains browser-verified, and exact current-head QA/Archive checks pass. JH-ARC-001 archive geography maintenance correction is accepted. Owner visual, physical-device, assistive-technology, audible playback and first-time comprehension acceptance remain open; no human participant session has occurred. B2–B3 and C remain gated. This is not release, merge or deployment approval.

## 4 December current-head follow-up — technical gate restored

The latest CI-validated branch snapshot is `b98380f96f8ce39e311828e02729d847f89c7f79`, a documentation-only commit on top of implementation/test commit `e5a1baeb78ef64aa5c252a8d362ee636424bbbb2`.

- **Branch:** `game-design`; `main` is `6928a7176d47aefb43755e72364b9980c8399ed9`; 14 ahead / 0 behind at the CI snapshot. No merge/release/deployment implied.
- **QA:** [47367726952](https://github.com/ilyaminineli/jihanki-site/actions/runs/47367726952) — 139/139 passed.
- **Archive/Browser:** [47367726895](https://github.com/ilyaminineli/jihanki-site/actions/runs/47367726895) — both Archive/reference and Desktop/mobile Chromium jobs passed.
- **Archive/reference:** syntax, sitemap (2 public routes), SEO, world validation and 14/14 game-core, the 139-test diagnostic, offline-shell generation/check (69 dependencies), interface hierarchy/shell geometry, archive/reference integrity (361 records, relationships and local paths) and media manifest (341 assets) all passed.
- **Chromium:** desktop 1440×960 and mobile/touch 390×844; 2 viewports, zero reported errors/warnings. Artifact [jihanki-browser-qa-1887](https://github.com/ilyaminineli/jihanki-site/actions/runs/47367726895/artifacts/15856473704).
- **JH-ARC-001 accepted:** false SAIKONEON values were removed only from `metadata.locations` on `photo-233` and `daily-2026-07-31`; narrative references remain. Validator checks every archive record. No new feature or relationship was introduced.
- **Human gate:** B1 remains unperformed. An unfamiliar participant, moderator, consent, fresh save context and device/browser/input details are still required. No participant results are claimed; B2–B3 and C remain gated.
- **Owner acceptance:** JH-UI-001 C1–C4 remain IN_PROGRESS, C5 BLOCKED. Physical device, actual assistive technology, audible output and owner visual review remain open.

## 2. Coordinator-owned records updated

This reconciliation updates the existing canonical files only:

- [docs/implementation/INTEGRATION_AUDIT.md](INTEGRATION_AUDIT.md) — current source inventory, Return Trace UI integration, physical interface audit, contradictions and evidence boundary.
- [docs/agents/FEATURE_REGISTRY.md](../agents/FEATURE_REGISTRY.md) — stable JH-FTR-001–022, including contextual trace entry and return UI.
- [docs/agents/WORK_BOARD.md](../agents/WORK_BOARD.md) — branch/test baseline, Return Trace implementation follow-up, owner-correction roll-up and handoff dependencies.
- This report — decision record and remaining acceptance boundaries.

No second registry, board or owner-correction tracker was created. The existing docs/README.md index links the approved design and detailed implementation plan. The moderator protocol is coordinator-owned and was corrected to the current Notebook source-reopen route. No specialist handoff or owner-correction ledger was edited by the Integration Coordinator.

## 3. What is implemented and accessible

| Area                         | Integrated state                                                                                       | Player access / consequence                                                                                                                                                             |
| ---------------------------- | ------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Canonical application        | index.html and original cabinet remain the only player-facing application.                             | Ordinary JIHANKI home and archive remain the normal starting point.                                                                                                                     |
| Game entry                   | Dedicated contextual trace entry is wired.                                                             | PHOTO → photo-02 → RETURN CHANNEL card below source metadata and before archive media → FOLLOW RETURN TRACE.                                                                            |
| Cabinet Forecourt            | Implemented as an in-CRT scene.                                                                        | Enter through the contextual trace; inspect CRT hotspots and round game actions.                                                                                                        |
| Return Channel / Three Marks | Implemented as a second in-CRT scene; five setup conditions plus a separate rhythm solution condition. | Enter from Forecourt through SEAM; operate relay, pipe, slip, cooling and cycle controls.                                                                                               |
| Memory Weave                 | Implemented as a third in-CRT archive-led scene.                                                       | Forecourt THREADS; open the five canonical archive endpoints in the ordinary archive viewer.                                                                                            |
| Evidence-gated connections   | Two authored relationship IDs, each with its own required endpoints and truth layer.                   | Documentary two-view link and interpretive field-to-work link; each remains gated until its own endpoint list has been opened.                                                          |
| Field Notebook               | Connection discoveries are saved with sourceRecordIds, truth-layer classification and caveat.          | Recent CRT entries and full-history entries in the existing machine window expose each canonical endpoint as a reopen action; opening a record returns to the exact Notebook context.   |
| Cabinet controls             | Eight rectangular archive selectors and eight separate round game controls coexist.                    | Archive selectors retain their category routes; round controls expose current scene actions and are hidden outside valid game display.                                                  |
| HOME and contextual returns  | Return paths have separate semantics and dedicated contextual panels.                                  | HOME exits to ordinary JIHANKI home; BACK TO TRACE restores the saved game scene from archive-list/record browsing; BACK TO FIELD NOTEBOOK returns to the originating Notebook context. |
| Machine dialog               | Systems-owned openGameDialog/closeGameDialog adapter is present and used by the host.                  | Pocket details, Notebook history and Save / Status tools use the existing #artifact.                                                                                                    |
| Save separation              | Game progress and inventory use a dedicated local save namespace.                                      | Save/export/import/recovery/reset do not reuse archive purchase/receipt/Collection state.                                                                                               |
| Shared sound                 | Game profiles/cues use the single machine audio owner.                                                 | No parallel game-only player or mute control. Audio output still needs manual audition.                                                                                                 |

## 4. Verified automated and browser evidence

The latest CI-validated snapshot is `b98380f96f8ce39e311828e02729d847f89c7f79`, a documentation-only commit on tested implementation commit `e5a1baeb78ef64aa5c252a8d362ee636424bbbb2`.

QA baseline [47367726952](https://github.com/ilyaminineli/jihanki-site/actions/runs/47367726952) completed successfully: **139 tests, 139 passed, 0 failed, 0 skipped, 0 TODO**.

Archive/Browser run [47367726895](https://github.com/ilyaminineli/jihanki-site/actions/runs/47367726895) completed successfully:

- Archive/reference job 145161977134 passed syntax, sitemap, SEO, game/world validation, 14/14 game-core, the full 139-test diagnostic, generated offline-shell validation, interface hierarchy/shell geometry, archive/relationships/local assets and media manifest.
- Offline shell: repository `--write` generated 69 dependencies; no diff remained; subsequent `--check` passed all 69.
- Archive validation: 361 runtime archive records, relationships and local paths validated; Markdown relative links/anchors, HTML IDs and script references checked.
- Media manifest current at 341 assets.
- Desktop/mobile Chromium job 145161977534 passed at 1440×960 and 390×844; 2 viewports, zero reported page errors and warnings.
- Browser artifact: [jihanki-browser-qa-1887](https://github.com/ilyaminineli/jihanki-site/actions/runs/47367726895/artifacts/15856473704), artifact ID 15856473704.

These are automated/browser-emulated results. They do not establish unfamiliar-player comprehension, physical device operation, actual screen-reader behaviour, audible playback or owner visual acceptance. No human session is claimed.

## 5. Cross-agent reconciliation

### Systems Engineer

The canonical engine/state/save implementation includes source-ID validation, confirmation ID validation, viewed-endpoint requirements and save/import validation. The public machine dialog adapter and exitGameMode path exist and are used by the host. Systems' current handoff/integration guide still needs its owner refresh to the accepted archive-provenance/save-recovery contract and exact current evidence. No Systems-owned source or handoff was changed in this coordinator reconciliation.

### Game Designer

The design and world contract accurately represent Three Marks and the two Memory Weave relationship types. The coordinator-owned moderator protocol has been corrected to describe SOURCE RECORDS buttons in recent entries and full history, canonical archive opening and the BACK TO FIELD NOTEBOOK return path. The Game Designer owns the role-handoff and moderator-protocol metadata refresh. The protocol remains prepared, not played. Its inspected SHA and the QA guide's candidate/run metadata need refresh by the Game Designer and QA owners before the live session. Do not propose B changes or new content before that session.

### Web Developer

The existing cabinet host now renders dedicated Return Trace cards: photo-02 entry below metadata and before media, in-flow return during archive-category browsing, contextual archive-record return, and Notebook-specific return. The original `machine.js` archive rendering and generic action area remain unchanged; no second dialog or floating bottom control is introduced. Exact browser run 47219299410 verifies all routes at two viewports. The Web role handoff remains Web-owned and should be refreshed to the current UI and generated-shell commit e5a1baeb; owner visual/device/assistive-technology acceptance remains open.

The live host retains scene-specific button maps, dialog adapter consumption and original cabinet geometry. Current exact browser run 47214567643 verifies keyboard hotspot focus, Notebook source-reopen and return. The Web handoff should be refreshed to current exact evidence. No new control bank or Figma geometry was introduced.

### Sound Designer

The single machine audio owner remains authoritative. sound-12 is the Uno-Misaki bicycle-bell archive record, not a machine cue; the interpretive relationship does not establish that the bell is audible in TUNNEL. The Sound handoff still cites an earlier shell failure. Refresh the Sound handoff to Archive/Browser run 47367726895, then separately audition actual playback, global versus local mute, machine cues and interruption/recovery on an output device.

### QA Engineer

QA browser tests cover Return Trace entry placement, archive-list and record return, Notebook-specific return, and ensure trace controls are separate from generic archive actions and not a floating strip. Exact QA 47367726952 and Archive/Browser 47367726895 pass. QA role handoff, report and playtest guide remain QA-owned and should be refreshed; automated results do not establish owner or human acceptance.

QA's browser tests cover hotspot focus movement/wrap, Memory Weave, provenance, Notebook/history and HOME/re-entry. The QA role handoff, report and playtest guide still need an owner refresh to tree 4a5539cf and current source-reopen behaviour. QA automation does not claim an unfamiliar player, physical device, real screen reader or audible-output session.

Specialists own their handoffs. The shared Work Board and Feature Registry remain Integration-Coordinator-owned and were updated separately.

## 6. Important limitations and unresolved design questions

1. **Human comprehension:** no unfamiliar-player session has occurred. First-discovery of Return Channel, Three Marks' separate mechanism controls, THREADS, the five Memory Weave sources, both relationship caveats, the global 6 / 6 counter and Notebook revisiting remain untested.
2. **Return Trace UI acceptance:** dedicated entry/category/record/Notebook return panels are implemented and browser-verified, but real-device visual hierarchy, text legibility at target zoom, touch comfort, focus behaviour, assistive-technology clarity and owner visual acceptance remain open.
3. **HOME and machine controls:** automated Chromium evidence does not replace physical HOME/Escape arbitration, transaction/maintenance guards, all 24 action mappings, original eight archive selectors, touch ergonomics or real screen-reader review.
4. **Field Impression:** its optional game-local composer/API exists, but JH-OWN-001 remains blocked. It is not a required mechanic, quest condition or canonical archive Note.
5. **Evidence caveats:** the documentary relationship does not prove capture order or route sequence; the interpretive relationship does not prove bicycle-bell audibility in the finished TUNNEL work.
6. **Sound acceptance:** source-level sound integration and automated cue coverage do not establish audible device playback, mute latency, media recovery or mix quality.
7. **JH-UI-001:** C1–C4 remain IN_PROGRESS; C5 remains BLOCKED. No item is SOLVED or DEFERRED.
8. **Release:** technical workflows passing does not constitute owner acceptance, merge approval, release approval or deployment approval.

## 7. Follow-up ownership

| Priority | Owner                                     | Required action                                                                                                                                                                                                                               | Status                                               |
| -------- | ----------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| P0       | Project Owner / moderator + Game Designer | Arrange and run the no-spoiler uncoached Three Marks and Memory Weave session; record spontaneous discovery, participant wording, evidence caveats, source-count understanding, Notebook revisit usefulness, timing and device/input context. | Blocked until a real participant session is arranged |
| P0       | Project Owner / QA + Web Developer        | Review Return Trace entry/category/record/Notebook panels, HOME versus BACK TO TRACE, readability, touch, keyboard/focus, portrait/landscape and actual assistive technology on intended devices.                                             | Owner/device acceptance needed                       |
| P0       | Systems / Web / QA owners                 | Refresh each specialist's own persistent handoff/report against exact CI subject `b98380f` (application/test commit `e5a1baeb`) and passing CI evidence; do not edit another role's handoff.                                                  | Handoff refresh needed                               |
| P1       | Project Owner / Sound Designer            | Audition archive playback, shared mute, per-record mute, machine cues, interruption/recovery and audio transitions on an actual output device.                                                                                                | Not started                                          |
| P1       | Project Owner                             | Decide JH-OWN-001 Field Impression include/defer.                                                                                                                                                                                             | Blocked                                              |
| P2       | Game Designer / Web / Systems             | Use B1 observations to decide whether Notebook source actions are discoverable, clearly labelled and useful; make further changes only from demonstrated friction.                                                                            | Pending playtest evidence                            |

## A → B → C execution status

- **A1–A2 — Technical stabilization/verification:** PASS on exact CI subject `b98380f` (implementation/test commit `e5a1baeb`): QA 139/139; game-core 14/14; generated 69-dependency shell reproducible; interface validation passed; archive/reference validation checked 361 records/relationships/local paths; media manifest 341 assets; desktop/mobile Chromium 2 viewports with zero reported errors/warnings.
- **JH-ARC-001 — archive geography maintenance correction:** ACCEPTED. SAIKONEON remains in documentary/narrative context but has been removed from the two false geographic metadata arrays; validator now checks all archive records.
- **Return Trace UI follow-up:** implementation and automated/browser verification passed; owner visual/device/assistive-technology and first-time comprehension acceptance remain open.
- **A3–A4 — Coordinator evidence and moderator protocol:** coordinator records reconciled to the current exact-head verification; specialist handoffs remain with their owners.
- **B1 — Existing-game evaluation:** NOT CONDUCTED. A real unfamiliar participant and owner/moderator-led session with consent and device/browser/input details are still required. No participant data is invented.
- **B2–B3 — Evidence-driven proposal and implementation:** BLOCKED until B1 produces evidence and the owner approves a bounded proposal.
- **C — New mechanics:** GATED behind B. Each proposal requires source-grounded design and explicit owner approval before implementation.

## 8. Git and release boundary

The CI-validated locked branch snapshot `b98380f` was 14 commits ahead / 0 behind `main`, with `6928a7176d47aefb43755e72364b9980c8399ed9` as merge base. Exact code/test HEAD `e5a1baeb78ef64aa5c252a8d362ee636424bbbb2` passed QA 47337126480 and Archive/Browser 47337126221. This coordinator-owned documentation refresh follows the tested candidate. No merge, PR action, release or deployment was performed; no write was made to `main`; no force-push, reset or history rewrite was used. All writes remained on `game-design`.
