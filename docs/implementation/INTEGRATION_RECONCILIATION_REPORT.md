# JIHANKI — Integration Reconciliation Report

**Date:** 4 December 2026  
**Repository:** [ilyaminineli/jihanki-site](https://github.com/ilyaminineli/jihanki-site)  
**Locked branch:** game-design only  
**Current inspected `game-design` HEAD:** `6116ca0e05ca0ce530aadf2a18eee9476e3734db`  
**Current `main` HEAD:** `6928a7176d47aefb43755e72364b9980c8399ed9`  
**Branch relation:** 1 ahead / 0 behind main; no merge approval implied.  
**Last fully verified archive/reference tree:** `4a6ec9dcd1dc67728358e1988a24e72567d36967` (historical).  
**Current exact-head QA:** 47233897629 — 139/139 passed.  
**Current Archive/Browser:** 47233897564 — browser passed, archive/reference job stopped at offline-shell reproducibility.  
**Canonical host:** index.html

## 1. Outcome

The cross-agent work is integrated into one JIHANKI cabinet experience. The existing application and cabinet remain the only player-facing host. Three authored CRT scenes are present: Cabinet Forecourt, Return Channel and Memory Weave. The machine's original archive selector bank, separate round game-action bank, COIN, HOME, MEMORY / PICK UP and machine-owned #artifact window retain their responsibilities.

The prior coordinator audit and board were materially stale. They cited an older runtime snapshot, superseded CI failures and an obsolete branch comparison. The canonical Feature Registry contained only JH-FTR-020–022 even though the Work Board tracked JH-FTR-001–022. Those coordinator-owned records have now been reconciled against the current source, handoffs and exact-source workflow.

**Historical recommendation for candidate 4a6ec9d only: READY FOR OWNER VISUAL REVIEW AND THE UNCOACHED EVALUATION.** The Return Trace UI rework was implemented and automated/browser-verified on 4a6ec9dcd1dc67728358e1988a24e72567d36967; this status does not describe current HEAD 6116ca0e. Photo-02 entry, archive-list return, archive-record return and Notebook-specific return use separate contextual panels. Owner visual, physical-device, assistive-technology and first-time comprehension acceptance remain open. No human participant session has occurred; B and C remain gated. This is not release, merge or deployment approval.

## 4 December current-head follow-up



The following section supersedes the older “both exact workflows pass” status for the current branch tip. The prior report's 4a6ec9d evidence remains valid for that historical candidate only.



- Current locked branch HEAD: `6116ca0e05ca0ce530aadf2a18eee9476e3734db`; `main`: `6928a7176d47aefb43755e72364b9980c8399ed9`; 1 ahead / 0 behind.

- QA run 47233897629 passes 139/139. Archive workflow 47233897564 passes game/world validation and 14/14 game-core tests.

- Archive job 144707813466 fails at generated offline-shell reproducibility. `node scripts/build-service-worker-shell.mjs --write` writes 69 dependencies, then `git diff --exit-code -- sw-shell.js` fails because the generated version changes `v-5275e034` → `v-8897583d` and the trailing comma is removed. The interface and archive/reference steps are skipped. Media manifest validation still passes with 341 assets.

- Desktop/mobile Chromium job 144707814061 passes with 2 viewports, `errors: []`, `warnings: []`; artifact 15787621594.

- **Next owner:** Web Developer/JH-WEB-001 to reconcile the tracked generated shell with the current generator result, preserving ownership boundaries, then rerun the complete Archive workflow. The Integration Coordinator must only update tracking evidence after the exact green rerun.

- **Human gate:** B1 still needs a real unfamiliar participant and owner/moderator environment, consent, fresh save context, device/browser and input details. Automated browser checks do not satisfy this. B2–B3 and C remain blocked/gated.

- No runtime changes, service-worker files, specialist handoffs, owner-correction ledger, merge, PR, release or deployment were made in this coordinator update.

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

The latest fully verified branch tree is 4a6ec9dcd1dc67728358e1988a24e72567d36967 on game-design.

QA baseline 47219299341 completed successfully: **139 tests, 139 passed, 0 failed, 0 skipped, 0 TODO**.

Archive/Browser run 47219299410 completed successfully:

- Archive/reference job 144656988338 passed all stages: JavaScript syntax, sitemap generation/check (2 public routes), SEO/public routes, game/world validation, 14/14 game-core, full 139-test regression diagnostic, generated offline-shell validation, interface hierarchy/shell geometry, archive/relationships/local assets, and media manifest (341 assets).
- The workflow ran the real repository --write; it wrote 69 dependencies, git diff --exit-code -- sw-shell.js succeeded, and subsequent --check confirmed all 69 dependencies.
- Archive validation checked 361 runtime archive records, relationships and local paths.
- Desktop/mobile Chromium job 144656987879 passed at 1440 × 960 and 390 × 844 emulation.
- Browser report: two viewports, zero reported page errors and zero warnings.
- The browser route verifies the dedicated photo-02 entry panel after metadata and before media, in-flow archive-list return, archive-record return, Notebook-specific return and absence of the old generic/floating trace controls.
- Browser artifact: [jihanki-browser-qa-1850](https://github.com/ilyaminineli/jihanki-site/actions/runs/47219299410/artifacts/15781530840).

These are automated/browser-emulated results. They do not establish unfamiliar-player comprehension, physical device operation, actual screen-reader behaviour or owner visual acceptance. No human session is claimed.

## 5. Cross-agent reconciliation

### Systems Engineer

The canonical engine/state/save implementation includes source-ID validation, confirmation ID validation, viewed-endpoint requirements and save/import validation. The public machine dialog adapter and exitGameMode path exist and are used by the host. Systems' current top handoff section still foregrounds an older 132/133 result. Refresh the Systems handoff and integration guide to exact branch tree 4a5539cf and QA run 47214568147; check for stale compact-CRT fallback wording. No Systems-owned source was changed by the Coordinator.

### Game Designer

The design and world contract accurately represent Three Marks and the two Memory Weave relationship types. The coordinator-owned moderator protocol has been corrected to describe SOURCE RECORDS buttons in recent entries and full history, canonical archive opening and the BACK TO FIELD NOTEBOOK return path. The Game Designer owns the role-handoff refresh. The protocol remains prepared, not played; conduct the real uncoached session before proposing B changes or new content.

### Web Developer

The existing cabinet host now renders dedicated Return Trace cards: photo-02 entry below metadata and before media, in-flow return during archive-category browsing, contextual archive-record return, and Notebook-specific return. The original `machine.js` archive rendering and generic action area remain unchanged; no second dialog or floating bottom control is introduced. Exact browser run 47219299410 verifies all routes at two viewports. The Web role handoff remains Web-owned and should be refreshed to the current UI; owner visual/device acceptance is open.

The live host retains scene-specific button maps, dialog adapter consumption and original cabinet geometry. Current exact browser run 47214567643 verifies keyboard hotspot focus, Notebook source-reopen and return. The Web handoff should be refreshed to current exact evidence. No new control bank or Figma geometry was introduced.

### Sound Designer

The single machine audio owner remains authoritative. sound-12 is the Uno-Misaki bicycle-bell archive record, not a machine cue; the interpretive relationship does not establish that the bell is audible in TUNNEL. The Sound handoff still cites an earlier shell failure. Refresh it to archive run 47214567643, then separately audition actual playback, global versus local mute, machine cues and interruption/recovery on an output device.

### QA Engineer

QA browser tests cover Return Trace entry placement, archive-list and record return, Notebook-specific return, and ensure trace controls are separate from generic archive actions and not a floating strip. Exact QA 47219299341 and Archive/Browser 47219299410 pass. QA role handoff, report and playtest guide remain QA-owned and should be refreshed; automated results do not establish owner or human acceptance.

QA's browser tests cover hotspot focus movement/wrap, Memory Weave, provenance, Notebook/history and HOME/re-entry. The QA role handoff, report and playtest guide still need an owner refresh to tree 4a5539cf and current source-reopen behaviour. QA automation does not claim an unfamiliar player, physical device, real screen reader or audible-output session.

Specialists own their handoffs. The shared Work Board and Feature Registry remain Integration-Coordinator-owned and were updated separately.

## 6. Important limitations and unresolved design questions

1. **Return Trace UI acceptance:** dedicated panels are implemented and browser-verified, but real-device visual hierarchy, text legibility at target zoom, touch comfort, focus behaviour and assistive-technology clarity require owner review. First-time visitors may still misunderstand the documentary/fiction boundary; observe this unprompted.
2. **Notebook revisit visibility:** recent CRT Notebook entries and full-history entries list resolved canonical endpoint IDs as native source buttons. The machine opens the selected canonical archive record, and its existing BACK TO FIELD NOTEBOOK action restores Notebook context. Browser QA covers this route; visitor comprehension remains untested.

3. **Notebook revisit visibility:** recent CRT Notebook entries and full-history entries list resolved canonical endpoint IDs as native source buttons. The machine opens the selected canonical archive record, and its existing BACK TO FIELD NOTEBOOK action restores the Notebook context. Browser QA covers recent/history source opening, return and focus. Whether an unfamiliar visitor discovers and understands this route remains untested.
4. **Global 6 / 6 count:** it counts photo-02 plus the five Memory Weave endpoints. The Memory Weave investigation still contains five endpoints, not six.
5. **Field Impression:** its optional game-local composer/API exists, but JH-OWN-001 remains blocked. It is not a required game mechanic or canonical archive Note.
6. **Evidence caveats:** the documentary relationship does not prove capture order or route sequence; the interpretive relationship does not prove bicycle-bell audibility in the finished TUNNEL work.
7. **Sound acceptance:** source-level sound integration and automated cue coverage do not establish audible device playback, mute latency, media recovery or mix quality.
8. **JH-UI-001:** C1–C4 remain IN_PROGRESS; C5 remains BLOCKED. No correction was marked SOLVED or DEFERRED.
9. **Human acceptance:** no unfamiliar-player session, physical handset, real screen-reader/assistive-technology session, physical cabinet interaction or owner visual/audio approval is recorded.

## 7. Follow-up ownership

| Priority | Owner                                     | Required action                                                                                                                                                                                                                                                                | Status                                               |
| -------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------- |
| P0       | Project Owner / QA + Web Developer        | Review the Return Trace cards on intended devices: photo-02 entry hierarchy and archive/fiction distinction, archive-list and record return, Notebook return, touch, keyboard/focus and actual assistive technology.                                                           | Owner/device acceptance needed                       |
| P0       | Project Owner / moderator + Game Designer | The moderator protocol is now current. Arrange and run the no-spoiler uncoached Three Marks and Memory Weave session; record spontaneous discovery, verbatim reasoning, caveats, global source-count understanding and whether Notebook discoveries are genuinely revisitable. | Blocked until a real participant session is arranged |
| P0       | Systems Engineer                          | Refresh the canonical Systems handoff and integration guide to the current machine-dialog/save-provenance implementation and exact QA result.                                                                                                                                  | Handoff refresh needed                               |
| P0       | Web Developer                             | Refresh the canonical Web handoff to include QA's 1c3af ArrowLeft/ArrowRight browser assertion and current offline-shell result.                                                                                                                                               | Handoff refresh needed                               |
| P0       | Game Designer                             | Refresh the canonical role handoff to source candidate 3a4fb6de and keep the moderator protocol explicitly unplayed; then record the actual session results.                                                                                                                   | Handoff refresh needed                               |
| P1       | Sound Designer                            | Refresh handoff to current archive workflow and perform real audible-output/mute acceptance.                                                                                                                                                                                   | Handoff refresh / owner test needed                  |
| P1       | Project Owner / QA                        | Physical-device touch/readability, assistive technology, visual and full keyboard acceptance.                                                                                                                                                                                  | Not started                                          |
| P1       | Project Owner / Sound Designer            | Audition archive audio, shared mute, per-record mute, machine cues and audio recovery.                                                                                                                                                                                         | Not started                                          |
| P1       | Project Owner                             | Decide JH-OWN-001 Field Impression include/defer.                                                                                                                                                                                                                              | Blocked                                              |
| P2       | Game Designer / Web / Systems             | Observe whether the new Notebook source actions are discoverable, clearly labelled and useful; make further changes only from demonstrated friction.                                                                                                                           | Pending playtest evidence                            |

## A → B → C execution status

- **A1–A2 — Technical stabilization/verification:** passed on exact tested tree 4a6ec9dc: 139/139 QA, 14/14 game-core, reproducible 69-dependency shell, archive/reference validation (361 records), 341-asset manifest and two-viewport Chromium.
- **Return Trace UI follow-up:** implementation and automated/browser verification passed; owner visual/device/assistive-technology and first-time comprehension acceptance remain open.
- **A3–A4 — Coordinator evidence and moderator protocol:** passed; current shared records and moderator protocol are reconciled. Specialist handoffs and QA-owned guide/report remain assigned to their respective owners.
- **B1 — Existing-game evaluation:** not conducted. It requires an actual unfamiliar participant and owner/moderator-led session with consent and device/browser details. No participant data is invented.
- **B2–B3 — Evidence-driven proposal and implementation:** blocked until B1 produces evidence and the owner approves a bounded proposal.
- **C — New mechanics:** remains gated behind B. Each proposed mechanic requires its own source-grounded brief and explicit owner approval before implementation.

## 8. Git and release boundary

The latest fully verified tree is 4a6ec9dcd1dc67728358e1988a24e72567d36967; the comparison against main at the recorded pre-documentation snapshot was 83 ahead / 0 behind. This is not merge approval. PR #18 remains closed, draft and unmerged. This reconciliation is coordinator-owned documentation only; application source and QA were already committed and verified on game-design. No merge, PR action, release or deployment was performed.

All changes in this reconciliation are coordinator-owned documentation and moderator-protocol updates on game-design. No specialist handoff, owner-correction ledger, application source, test code, media or design data was edited. No branch was created. No write was made to main. No force-push, reset, history rewrite, merge, PR action or deployment was performed. The branch was 70 commits ahead / 0 behind main at the recorded comparison snapshot, but this is not merge approval. PR #18 remains closed, draft, unmerged and unrelated to game-design.

**Current recommendation: RESTORE THE EXACT-HEAD ARCHIVE/REFERENCE GATE, THEN ARRANGE THE UNCOACHED EVALUATION.** The browser flow and 139-test QA baseline pass on HEAD 6116ca0e, but offline-shell reproducibility prevents current full archive acceptance. A real participant session remains outstanding; do not invent results or advance to B fixes/C mechanics without the required evidence and separate approvals.
