# JIHANKI — Integration Reconciliation Report

**Date:** 3 December 2026  
**Repository:** [ilyaminineli/jihanki-site](https://github.com/ilyaminineli/jihanki-site)  
**Locked branch:** game-design only  
**Branch HEAD before this coordinator documentation commit:** 3c7da7fbf178353ae28cb6b79ca2ccc263e3fe02  
**Exact tested application/source candidate:** 1c3afc5ffbe2c8a6b9194025a941763d42f80faf  
**main HEAD at comparison:** 1181d5e0b69ae85c5ecdcd88d4ea28fa51c29706  
**Branch comparison:** 26 ahead / 0 behind main  
**Canonical host:** index.html

## 1. Outcome

The cross-agent work is integrated into one JIHANKI cabinet experience. The existing application and cabinet remain the only player-facing host. Three authored CRT scenes are present: Cabinet Forecourt, Return Channel and Memory Weave. The machine's original archive selector bank, separate round game-action bank, COIN, HOME, MEMORY / PICK UP and machine-owned #artifact window retain their responsibilities.

The prior coordinator audit and board were materially stale. They cited an older runtime snapshot, superseded CI failures and an obsolete branch comparison. The canonical Feature Registry contained only JH-FTR-020–022 even though the Work Board tracked JH-FTR-001–022. Those coordinator-owned records have now been reconciled against the current source, handoffs and exact-source workflow.

**Current recommendation: READY FOR OWNER TESTING.** Exact-candidate automated regression, archive/reference integrity and desktop/mobile Chromium checks pass. This is not an overall release, merge or deployment approval. Uncoached-player comprehension and physical-device, assistive-technology, owner visual and audible-playback acceptance remain open.

## 2. Coordinator-owned records updated

This reconciliation updates the existing canonical files only:

- [docs/implementation/INTEGRATION_AUDIT.md](INTEGRATION_AUDIT.md) — current source inventory, physical interface audit, contradictions, exact candidate and evidence boundary.
- [docs/agents/FEATURE_REGISTRY.md](../agents/FEATURE_REGISTRY.md) — restored stable JH-FTR-001–019 entries and reconciled all JH-FTR-001–022 against live visitor access, source and verification.
- [docs/agents/WORK_BOARD.md](../agents/WORK_BOARD.md) — updated branch/test baseline, task statuses, owner-correction roll-up and specialist handoff refresh dependencies.
- This report — decision record and remaining acceptance boundaries.

No second registry, board or owner-correction tracker was created. The documentation root index docs/README.md remains unchanged. No specialist handoff or owner-correction ledger was edited by the Integration Coordinator.

## 3. What is implemented and accessible

| Area | Integrated state | Player access / consequence |
| --- | --- | --- |
| Canonical application | index.html and original cabinet remain the only player-facing application. | Ordinary JIHANKI home and archive remain the normal starting point. |
| Game entry | Existing contextual trace route is wired. | PHOTO → photo-02 → FOLLOW RETURN TRACE. |
| Cabinet Forecourt | Implemented as an in-CRT scene. | Enter through the contextual trace; inspect CRT hotspots and round game actions. |
| Return Channel / Three Marks | Implemented as a second in-CRT scene; five setup conditions plus a separate rhythm solution condition. | Enter from Forecourt through SEAM; operate relay, pipe, slip, cooling and cycle controls. |
| Memory Weave | Implemented as a third in-CRT archive-led scene. | Forecourt THREADS; open the five canonical archive endpoints in the ordinary archive viewer. |
| Evidence-gated connections | Two authored relationship IDs, each with its own required endpoints and truth layer. | Documentary two-view link and interpretive field-to-work link; each remains gated until its own endpoint list has been opened. |
| Field Notebook | Connection discoveries are saved with sourceRecordIds, truth-layer classification and caveat. | Open Notebook using its scene-specific round control; full history uses the existing machine window. |
| Cabinet controls | Eight rectangular archive selectors and eight separate round game controls coexist. | Archive selectors retain their category routes; round controls expose current scene actions and are hidden outside valid game display. |
| HOME and BACK TO TRACE | Distinct return semantics are implemented. | HOME exits game mode to normal home without resetting the game save; BACK TO TRACE returns from temporary archive browsing. |
| Machine dialog | Systems-owned openGameDialog/closeGameDialog adapter is present and used by the host. | Pocket details, Notebook history and Save / Status tools use the existing #artifact. |
| Save separation | Game progress and inventory use a dedicated local save namespace. | Save/export/import/recovery/reset do not reuse archive purchase/receipt/Collection state. |
| Shared sound | Game profiles/cues use the single machine audio owner. | No parallel game-only player or mute control. Audio output still needs manual audition. |

## 4. Verified automated and browser evidence

Current exact candidate is 1c3afc5ffbe2c8a6b9194025a941763d42f80faf on game-design.

[GitHub Actions run 47125530253](https://github.com/ilyaminineli/jihanki-site/actions/runs/47125530253) completed successfully:

- Archive/reference integrity job 144320751745 passed all 12 steps.
- Full regression diagnostic: 133/133 passed; zero failures, skips or TODOs.
- Game-core tests: 14/14 passed.
- Syntax, sitemap, SEO/public routes, generated offline shell, interface hierarchy/shell geometry, archive relationships/local assets and media-manifest validation passed.
- Desktop/mobile Chromium job 144320752198 passed at 1440 × 960 and 390 × 844 emulation.
- Browser artifact 15732740454 records two viewports, zero browser errors/warnings and no horizontal overflow.
- The test covers the active Memory Weave route, five endpoint views, relationship gating/confirmation, persisted connection/source provenance, Notebook/history, HOME, saved re-entry and return to Forecourt.
- ArrowLeft/ArrowRight focus navigation is checked for next/previous movement and wrap at both ends. This is focus movement, not activation of a hotspot.
- Axe-core reported zero violations in tested Memory Weave, Notebook and Notebook-history contexts. This remains automated accessibility scanning, not a full WCAG or assistive-technology assessment.

[Browser artifact](https://github.com/ilyaminineli/jihanki-site/actions/runs/47125530253/artifacts/15732740454).

The branch HEAD 3c7da7f was two documentation-only commits beyond this tested candidate; their changed files were qa-engineer.md, CABINET_FORECOURT_PLAYTEST_GUIDE.md and CABINET_FORECOURT_QA_REPORT.md. No application or test source changed. This coordinator update is documentation-only; no claim is made that the new docs commit itself has been through CI.

## 5. Cross-agent reconciliation

### Systems Engineer

The canonical engine/state/save implementation includes source-ID validation, confirmation ID validation, viewed-endpoint requirements and save/import validation. The public machine dialog adapter and exitGameMode path exist and are used by the host. Systems' current top handoff section still foregrounds an older 132/133 QA result and should be refreshed to 1c3af / run 47125530253. The Systems integration guide should be checked for stale compact-CRT fallback wording. No Systems-owned source was changed by the Coordinator.

### Game Designer

The design and world contract accurately represent Three Marks and the two Memory Weave relationship types. The moderator-only protocol is prepared and clearly separates participant observations from the answer key. The Game Designer handoff still contains the prior Archive shell failure and earlier browser workflow; current run 47125530253 passes the generated shell and browser assertions. Refresh the handoff. Conduct the uncoached session before designing new content.

### Web Developer

The live host retains scene-specific button maps, dialog adapter consumption and original cabinet geometry. Commit 24b21c1 implements ArrowLeft/ArrowRight hotspot focus cycling and fixes the generated offline shell; QA commit 1c3af adds browser assertions for its movement and wrap behavior. The Web handoff still says the feature lacks a dedicated assertion. Refresh the handoff to current evidence. No new control bank or Figma geometry was introduced.

### Sound Designer

The single machine audio owner remains authoritative. sound-12 is the Uno-Misaki bicycle-bell archive record, not a machine cue; the interpretive relationship does not establish that the bell is audible in TUNNEL. The Sound handoff still cites the earlier failed shell-validation run. Refresh to current archive validation, then separately audition actual playback, global versus local mute, machine cues and interruption/recovery on an output device.

### QA Engineer

The current QA handoff, QA report and playtest guide document the exact candidate and current successful workflow. The browser tests include hotspot focus movement/wrap, Memory Weave, provenance, Notebook/history and HOME/re-entry. QA's automation does not claim an unfamiliar player, physical device, real screen reader or audible-output session. No further QA handoff correction is assigned here.

Specialists own their handoffs. The shared Work Board and Feature Registry remain Integration-Coordinator-owned and were updated here.

## 6. Important limitations and unresolved design questions

1. **Notebook revisit visibility:** the engine stores canonical endpoint sourceRecordIds and QA asserts them. The current Notebook renderer does not visibly display that list or give direct endpoint-reopen links. The playtest protocol correctly treats this as an observation question. Do not promise source links in the UI or implement a new revisit affordance before evidence.
2. **Global 6 / 6 count:** it counts photo-02 plus the five Memory Weave endpoints. The Memory Weave investigation still contains five endpoints, not six.
3. **Field Impression:** its optional game-local composer/API exists, but JH-OWN-001 remains blocked. It is not a required game mechanic or canonical archive Note.
4. **Evidence caveats:** the documentary relationship does not prove capture order or route sequence; the interpretive relationship does not prove bicycle-bell audibility in the finished TUNNEL work.
5. **Sound acceptance:** source-level sound integration and automated cue coverage do not establish audible device playback, mute latency, media recovery or mix quality.
6. **JH-UI-001:** C1–C4 remain IN_PROGRESS; C5 remains BLOCKED. No correction was marked SOLVED or DEFERRED.
7. **Human acceptance:** no unfamiliar-player session, physical handset, real screen-reader/assistive-technology session, physical cabinet interaction or owner visual/audio approval is recorded.

## 7. Follow-up ownership

| Priority | Owner | Required action | Status |
| --- | --- | --- | --- |
| P0 | Game Designer + Project Owner / moderator | Run the no-spoiler uncoached Three Marks and Memory Weave session; record spontaneous discovery, verbatim reasoning, caveats, global source count understanding and Notebook revisit. | Not started |
| P0 | Systems Engineer | Refresh the canonical Systems handoff and integration guide to the current machine-dialog/save-provenance implementation and exact QA result. | Handoff refresh needed |
| P0 | Web Developer | Refresh the canonical Web handoff to include QA's 1c3af ArrowLeft/ArrowRight browser assertion and current offline-shell result. | Handoff refresh needed |
| P0 | Game Designer | Refresh the canonical design handoff to the current passing archive/browser result and keep playtest protocol explicitly unplayed. | Handoff refresh needed |
| P1 | Sound Designer | Refresh handoff to current archive workflow and perform real audible-output/mute acceptance. | Handoff refresh / owner test needed |
| P1 | Project Owner / QA | Physical-device touch/readability, assistive technology, visual and full keyboard acceptance. | Not started |
| P1 | Project Owner / Sound Designer | Audition archive audio, shared mute, per-record mute, machine cues and audio recovery. | Not started |
| P1 | Project Owner | Decide JH-OWN-001 Field Impression include/defer. | Blocked |
| P2 | Game Designer / Web / Systems | Reassess Notebook source revisit only if uncoached observations show a real friction point. | Deferred pending evidence |

## 8. Git and release boundary

All changes in this reconciliation are coordinator-owned documentation on game-design. No specialist handoff, owner-correction ledger, application source, test code, media or design data was edited. No branch was created. No write was made to main. No force-push, reset, history rewrite, merge, PR action or deployment was performed. The branch is 26 ahead / 0 behind main, but this is not merge approval. PR #18 remains closed, draft, unmerged and unrelated to game-design.

**Final recommendation: READY FOR OWNER TESTING.** Start the uncoached evaluation and manual acceptance gates; do not expand the game or treat this as release approval.
