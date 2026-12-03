# JIHANKI — Integration Reconciliation Report

**Date:** 4 December 2026  
**Repository:** [ilyaminineli/jihanki-site](https://github.com/ilyaminineli/jihanki-site)  
**Locked branch:** game-design only  
**Branch HEAD before this coordinator documentation refresh:** 6131e1f11bc747e02c74a66d2df611a550b8de03  
**Exact tested application/source candidate:** 3a4fb6deb1d289655d710e7a98d3b241c57253b7  
**main HEAD at comparison:** 1181d5e0b69ae85c5ecdcd88d4ea28fa51c29706  
**Branch comparison:** 69 ahead / 0 behind main  
**Canonical host:** index.html

## 1. Outcome

The cross-agent work is integrated into one JIHANKI cabinet experience. The existing application and cabinet remain the only player-facing host. Three authored CRT scenes are present: Cabinet Forecourt, Return Channel and Memory Weave. The machine's original archive selector bank, separate round game-action bank, COIN, HOME, MEMORY / PICK UP and machine-owned #artifact window retain their responsibilities.

The prior coordinator audit and board were materially stale. They cited an older runtime snapshot, superseded CI failures and an obsolete branch comparison. The canonical Feature Registry contained only JH-FTR-020–022 even though the Work Board tracked JH-FTR-001–022. Those coordinator-owned records have now been reconciled against the current source, handoffs and exact-source workflow.

**Current recommendation: READY FOR THE UNCOACHED OWNER-ARRANGED EVALUATION.** Application/source candidate 3a4fb6de passes exact-candidate regression, archive/reference integrity and desktop/mobile Chromium, including the source-linked Notebook route. The moderator protocol is now reconciled to that route. No human participant session has occurred; physical-device, assistive-technology, owner visual and audible-playback acceptance remain open. This is not a release, merge or deployment approval.

## 2. Coordinator-owned records updated

This reconciliation updates the existing canonical files only:

- [docs/implementation/INTEGRATION_AUDIT.md](INTEGRATION_AUDIT.md) — current source inventory, physical interface audit, contradictions, exact candidate and evidence boundary.
- [docs/agents/FEATURE_REGISTRY.md](../agents/FEATURE_REGISTRY.md) — restored stable JH-FTR-001–019 entries and reconciled all JH-FTR-001–022 against live visitor access, source and verification.
- [docs/agents/WORK_BOARD.md](../agents/WORK_BOARD.md) — updated branch/test baseline, task statuses, owner-correction roll-up and specialist handoff refresh dependencies.
- This report — decision record and remaining acceptance boundaries.

No second registry, board or owner-correction tracker was created. The existing docs/README.md index links the approved design and detailed implementation plan. The moderator protocol is coordinator-owned and was corrected to the current Notebook source-reopen route. No specialist handoff or owner-correction ledger was edited by the Integration Coordinator.

## 3. What is implemented and accessible

| Area                         | Integrated state                                                                                       | Player access / consequence                                                                                                                                                           |
| ---------------------------- | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Canonical application        | index.html and original cabinet remain the only player-facing application.                             | Ordinary JIHANKI home and archive remain the normal starting point.                                                                                                                   |
| Game entry                   | Existing contextual trace route is wired.                                                              | PHOTO → photo-02 → FOLLOW RETURN TRACE.                                                                                                                                               |
| Cabinet Forecourt            | Implemented as an in-CRT scene.                                                                        | Enter through the contextual trace; inspect CRT hotspots and round game actions.                                                                                                      |
| Return Channel / Three Marks | Implemented as a second in-CRT scene; five setup conditions plus a separate rhythm solution condition. | Enter from Forecourt through SEAM; operate relay, pipe, slip, cooling and cycle controls.                                                                                             |
| Memory Weave                 | Implemented as a third in-CRT archive-led scene.                                                       | Forecourt THREADS; open the five canonical archive endpoints in the ordinary archive viewer.                                                                                          |
| Evidence-gated connections   | Two authored relationship IDs, each with its own required endpoints and truth layer.                   | Documentary two-view link and interpretive field-to-work link; each remains gated until its own endpoint list has been opened.                                                        |
| Field Notebook               | Connection discoveries are saved with sourceRecordIds, truth-layer classification and caveat.          | Recent CRT entries and full-history entries in the existing machine window expose each canonical endpoint as a reopen action; opening a record returns to the exact Notebook context. |
| Cabinet controls             | Eight rectangular archive selectors and eight separate round game controls coexist.                    | Archive selectors retain their category routes; round controls expose current scene actions and are hidden outside valid game display.                                                |
| HOME and BACK TO TRACE       | Distinct return semantics are implemented.                                                             | HOME exits game mode to normal home without resetting the game save; BACK TO TRACE returns from temporary archive browsing.                                                           |
| Machine dialog               | Systems-owned openGameDialog/closeGameDialog adapter is present and used by the host.                  | Pocket details, Notebook history and Save / Status tools use the existing #artifact.                                                                                                  |
| Save separation              | Game progress and inventory use a dedicated local save namespace.                                      | Save/export/import/recovery/reset do not reuse archive purchase/receipt/Collection state.                                                                                             |
| Shared sound                 | Game profiles/cues use the single machine audio owner.                                                 | No parallel game-only player or mute control. Audio output still needs manual audition.                                                                                               |

## 4. Verified automated and browser evidence

The exact application/source candidate 3a4fb6deb1d289655d710e7a98d3b241c57253b7 on game-design was tested by both current workflows.

[QA baseline 47212614199](https://github.com/ilyaminineli/jihanki-site/actions/runs/47212614199) completed successfully: **139 tests, 139 passed, 0 failed, 0 skipped, 0 TODO**.

[Archive/Browser run 47212614197](https://github.com/ilyaminineli/jihanki-site/actions/runs/47212614197) completed successfully:

- Archive/reference integrity job 144633719723 passed all stages: JavaScript syntax, sitemap generation/check (2 public canonical routes), SEO/public routes, game/world validation, 14/14 game-core tests, full 139-test regression diagnostic, generated offline-shell validation (69 discovered dependencies), interface hierarchy/shell geometry, archive/relationships/local assets, and media manifest (341 assets).
- Desktop/mobile Chromium job 144633720394 passed at 1440 × 960 and 390 × 844 emulation.
- Browser report: two viewports, zero reported page errors and zero warnings.
- The current QA route covers the cabinet-hosted Three Marks and Memory Weave slice, source/provenance and caveat checks, Notebook recent/history source-reopen route, canonical archive item opening and return, HOME/re-entry and keyboard hotspot focus coverage.
- Browser artifact: [jihanki-browser-qa-1835](https://github.com/ilyaminineli/jihanki-site/actions/runs/47212614197/artifacts/15777396685).

The offline-shell regression was test-first: the test-only run failed on legal trailing-comma parsing and non-string entries before the production parser correction. The parser fix, refreshed fingerprint and canonical generated-array formatting then passed the exact-candidate workflows above. A subsequent workflow-only update executes the real repository --write command and checks for a zero diff before running --check.

These are automated/browser-emulated results. They do not establish unfamiliar-player comprehension, physical device operation, actual screen-reader behaviour, owner visual acceptance or audible playback. No human session is claimed.

## 5. Cross-agent reconciliation

### Systems Engineer

The canonical engine/state/save implementation includes source-ID validation, confirmation ID validation, viewed-endpoint requirements and save/import validation. The public machine dialog adapter and exitGameMode path exist and are used by the host. Systems' current top handoff section still foregrounds an older 132/133 QA result and should be refreshed to 1c3af / run 47125530253. The Systems integration guide should be checked for stale compact-CRT fallback wording. No Systems-owned source was changed by the Coordinator.

### Game Designer

The design and world contract accurately represent Three Marks and the two Memory Weave relationship types. The moderator-only protocol has now been corrected to describe SOURCE RECORDS buttons in recent entries and full history, canonical archive opening and the BACK TO FIELD NOTEBOOK return path. The Game Designer owns the role-handoff refresh. The protocol remains prepared, not played; conduct the real uncoached session before proposing B changes or new content.

### Web Developer

The live host retains scene-specific button maps, dialog adapter consumption and original cabinet geometry. Commit 24b21c1 implements ArrowLeft/ArrowRight hotspot focus cycling and fixes the generated offline shell; QA commit 1c3af adds browser assertions for its movement and wrap behavior. The Web handoff still says the feature lacks a dedicated assertion. Refresh the handoff to current evidence. No new control bank or Figma geometry was introduced.

### Sound Designer

The single machine audio owner remains authoritative. sound-12 is the Uno-Misaki bicycle-bell archive record, not a machine cue; the interpretive relationship does not establish that the bell is audible in TUNNEL. The Sound handoff still cites the earlier failed shell-validation run. Refresh to current archive validation, then separately audition actual playback, global versus local mute, machine cues and interruption/recovery on an output device.

### QA Engineer

The current QA handoff, QA report and playtest guide document the exact candidate and current successful workflow. The browser tests include hotspot focus movement/wrap, Memory Weave, provenance, Notebook/history and HOME/re-entry. QA's automation does not claim an unfamiliar player, physical device, real screen reader or audible-output session. No further QA handoff correction is assigned here.

Specialists own their handoffs. The shared Work Board and Feature Registry remain Integration-Coordinator-owned and were updated here.

## 6. Important limitations and unresolved design questions

1. **Notebook revisit visibility:** recent CRT Notebook entries and full-history entries list resolved canonical endpoint IDs as native source buttons. The machine opens the selected canonical archive record, and its existing BACK TO FIELD NOTEBOOK action restores the Notebook context. The exact browser workflow covers recent/history source opening, return and focus. Whether an unfamiliar visitor discovers and understands this route remains untested.
2. **Global 6 / 6 count:** it counts photo-02 plus the five Memory Weave endpoints. The Memory Weave investigation still contains five endpoints, not six.
3. **Field Impression:** its optional game-local composer/API exists, but JH-OWN-001 remains blocked. It is not a required game mechanic or canonical archive Note.
4. **Evidence caveats:** the documentary relationship does not prove capture order or route sequence; the interpretive relationship does not prove bicycle-bell audibility in the finished TUNNEL work.
5. **Sound acceptance:** source-level sound integration and automated cue coverage do not establish audible device playback, mute latency, media recovery or mix quality.
6. **JH-UI-001:** C1–C4 remain IN_PROGRESS; C5 remains BLOCKED. No correction was marked SOLVED or DEFERRED.
7. **Human acceptance:** no unfamiliar-player session, physical handset, real screen-reader/assistive-technology session, physical cabinet interaction or owner visual/audio approval is recorded.

## 7. Follow-up ownership

| Priority | Owner                                     | Required action                                                                                                                                                                                                                                                                                             | Status                              |
| -------- | ----------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| P0       | Project Owner / moderator + Game Designer | The moderator protocol is now current. Arrange and run the no-spoiler uncoached Three Marks and Memory Weave session; record spontaneous discovery, verbatim reasoning, caveats, global source-count understanding and whether Notebook discoveries are genuinely revisitable. | Blocked until a real participant session is arranged |
| P0       | Systems Engineer                          | Refresh the canonical Systems handoff and integration guide to the current machine-dialog/save-provenance implementation and exact QA result.                                                                                                                                                               | Handoff refresh needed              |
| P0       | Web Developer                             | Refresh the canonical Web handoff to include QA's 1c3af ArrowLeft/ArrowRight browser assertion and current offline-shell result.                                                                                                                                                                            | Handoff refresh needed              |
| P0       | Game Designer                             | Refresh the canonical role handoff to source candidate 3a4fb6de and keep the moderator protocol explicitly unplayed; then record the actual session results.                                                                                                                                                    | Handoff refresh needed              |
| P1       | Sound Designer                            | Refresh handoff to current archive workflow and perform real audible-output/mute acceptance.                                                                                                                                                                                                                | Handoff refresh / owner test needed |
| P1       | Project Owner / QA                        | Physical-device touch/readability, assistive technology, visual and full keyboard acceptance.                                                                                                                                                                                                               | Not started                         |
| P1       | Project Owner / Sound Designer            | Audition archive audio, shared mute, per-record mute, machine cues and audio recovery.                                                                                                                                                                                                                      | Not started                         |
| P1       | Project Owner                             | Decide JH-OWN-001 Field Impression include/defer.                                                                                                                                                                                                                                                           | Blocked                             |
| P2       | Game Designer / Web / Systems             | Observe whether the new Notebook source actions are discoverable, clearly labelled and useful; make further changes only from demonstrated friction.                                                                                                                                                        | Pending playtest evidence           |

## A → B → C execution status

- **A1–A2 — Technical stabilization/verification:** passed on application/source candidate 3a4fb6de; both exact-candidate workflows are green.
- **A3–A4 — Coordinator evidence and moderator protocol:** updated in this reconciliation. Specialist-owned handoffs and QA-owned guide/report remain assigned to their respective owners.
- **B1 — Existing-game evaluation:** not conducted. It requires an actual unfamiliar participant and owner/moderator-led session with consent and device/browser details. No participant data is invented.
- **B2–B3 — Evidence-driven proposal and implementation:** blocked until B1 produces evidence and the owner approves a bounded proposal.
- **C — New mechanics:** remains gated behind B. Each proposed mechanic requires its own source-grounded brief and explicit owner approval before implementation.
## 8. Git and release boundary

All changes in this reconciliation are coordinator-owned documentation and moderator-protocol updates on game-design. No specialist handoff, owner-correction ledger, application source, test code, media or design data was edited. No branch was created. No write was made to main. No force-push, reset, history rewrite, merge, PR action or deployment was performed. The branch is 26 ahead / 0 behind main, but this is not merge approval. PR #18 remains closed, draft, unmerged and unrelated to game-design.

**Final recommendation: READY FOR THE UNCOACHED EVALUATION.** The protocol and technical baseline are prepared. A real participant session remains outstanding; do not invent results or advance to B fixes/C mechanics without the required evidence and separate approvals.
