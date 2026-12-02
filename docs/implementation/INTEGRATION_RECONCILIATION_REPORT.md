# JIHANKI — Integration Reconciliation Report

**Date:** 2 December 2026  
**Repository:** [ilyaminineli/jihanki-site](https://github.com/ilyaminineli/jihanki-site)  
**Locked branch:** game-design only  
**Source HEAD audited:** 32837b51dbbafa59faa930761f633c4535b9f19f  
**Main HEAD at comparison:** 2c008acb2471800258e2e8f1457eee942d4ea558  
**Branch comparison:** diverged; 69 ahead / 1 behind main  
**Canonical host:** index.html

## 1. Outcome

The current game implementation is integrated into the existing JIHANKI cabinet. The original machine remains the one player-facing application; Cabinet Forecourt and Return Channel render in its CRT. The eight original archive selectors, separate round action bank, COIN, HOME, MEMORY / PICK UP and original machine window are present in source.

The public machine-owned dialog adapter is implemented and consumed by the host. The previous canonical Feature Registry and Work Board claim that this adapter was missing is obsolete. The integration documentation now records the implementation and the remaining C4 browser/assistive-technology acceptance work.

The optional Three Marks investigation is now a five-condition live mechanism. The current Game Designer design specification, world data and engine contract agree; parts of the historical QA test and canonical Game Designer handoff still expect an older three-condition version. Those role-owned records need refresh by their owners.

**The release gate is not green.** Exact-head QA run #46952306728 reports 120 tests, 118 passed and 2 failed. The failures are stale tests: one expects the old dialog-map source structure; the other expects three quest conditions. The code behavior should not be reverted to satisfy those stale assertions. QA must update its tests and rerun the suite. There is no Archive/Chromium workflow result on the audited HEAD, so the fixes to the validator, relationship script load order and Pocket accessible name remain browser/archive-unverified at the current revision.

## 2. Coordinator-owned records updated

This report accompanies the following canonical coordinator records:

- docs/implementation/INTEGRATION_AUDIT.md — full current source inventory, physical control map, current-head CI, contradictions, owner-correction state and release priorities.
- docs/agents/FEATURE_REGISTRY.md — canonical JH-FTR-001–019 visitor-feature registry refreshed to the actual host/runtime routes, five-condition quest, implemented public machine-dialog adapter and Field Impression owner-decision boundary.
- docs/agents/WORK_BOARD.md — current owner task states, allowed paths, handoff refresh dependencies and evidence requirements.
- docs/implementation/INTEGRATION_RECONCILIATION_REPORT.md — this integration decision record.

docs/README.md already links to the audit/report and remains the only documentation-root index. No second registry, board or owner-correction tracker was created.

## 3. Reconciled implementation facts

| Area | Current fact | Verdict |
| --- | --- | --- |
| Architecture | index.html remains canonical; game.html is a redirect; scenes mount in #screen-content. | Architecture invariant satisfied in source. |
| Archive selectors | Eight original tall physical selectors remain distinct from the round game-action bank. | Implemented; browser pending. |
| Game action controls | Eight native round controls map to different actions in each of two scenes (16 scene/control mappings). | Implemented; JH-UI-001 C2 open. |
| Entry | PHOTO → canonical photo-02 → FOLLOW RETURN TRACE. | Implemented; discoverability/resume browser checks pending. |
| Scenes | Cabinet Forecourt and Return Channel are both CRT content within the same cabinet. | Implemented; C3 visual acceptance pending. |
| HOME / BACK TO TRACE | HOME exits machine game mode and preserves game save; BACK TO TRACE restores prior game view after temporary archive browse. | Source path implemented; C1 browser acceptance pending. |
| MEMORY / PICK UP | Carbon Slip pickup is guarded by archive transaction and maintenance state; pickup is repeat-safe; Return Channel opens game Pocket. | Source path implemented; physical interaction pending. |
| Machine window | Public openGameDialog/closeGameDialog adapter reuses the existing artifact window for selected Pocket details, full Notebook history and Save Tools. | Implemented; C4 browser/AT acceptance pending. |
| Three Marks | Current world/engine/design contract validates five live conditions, including slip seated and cooling relay active at compare time. | Implemented in source; test suite has a stale three-condition test failure. |
| Save | Game save, backup/recovery/import/export/reset remain game-local; archive credits/receipts/Collection are separate. | Implemented; browser storage/recovery test pending. |
| Field Impression | Optional 500-character interpretive form writes game-local entries, not canonical Notes. | Implemented; JH-OWN-001 scope decision blocked. |
| Sound | Shared JIHANKI_AUDIO owns playback and mute; soundscape JSON supplies event/profile metadata. | Source mapping present; actual audible/mute test pending. |
| Offline cache | Generated content-fingerprinted shell manifest and bounded runtime cache replace manual-only cache management. | Source present; exact-head generator and browser lifecycle validation pending. |
| Archive relationships | Record links, place links and trails are separate authored files loaded before the relationship query API; Satyam 1 trace checks a three-record journey. | Source/data/test present; do not infer browser completion. |

## 4. Exact-head QA disposition

[Actions run #46952306728](https://github.com/ilyaminineli/jihanki-site/actions/runs/46952306728) ran on 32837b51dbbafa59faa930761f633c4535b9f19f and completed with failure.

**120 tests / 118 passed / 2 failed.**

1. tests/game-action-bank-handoff.test.mjs: the test requires one static dialogs object to include pocket-details, notebook-history and save-tools. The live host uses static dialog definitions for Notebook history and Save Tools, then separately resolves a selected Pocket object and opens it as pocket-object-details. This is a stale source-shape assumption; QA should test the API behavior, per-object identity and focus return.
2. tests/game-integration.test.mjs: the old isolated fake-game DOM harness expects “0 of 3” / “1 of 3”. Current world data and the approved design use five required live conditions. The same test file contains subsequent three-condition assertions. QA should replace or comprehensively update this legacy harness to cover the active canonical cabinet host and five-condition engine.

The failures remain a real CI failure until QA updates tests and reruns. The integration coordinator did not edit QA-owned source/tests.

## 5. Earlier failure evidence and verification limits

The latest visible Archive/Chromium workflow at audit time, #46949251942, ran on earlier commit ee15f90051d858df40ad2ca59a06346ced6c5c3a, not the audited HEAD. Its archive job stopped at an invalid regular expression in scripts/validate-interface.mjs. The current source has the corrected escaping, but the archive job must run again at a current HEAD to verify syntax, service-worker shell, interface geometry, archive relationships and media manifest.

The Chromium job on that earlier commit failed with a Pocket-dialog accessible-name mismatch and relationship definitions not loaded before js/relationships.js. Current source has the ordered relationship script tags and the machine window sets its accessible name from the visible dialog heading; source-level tests cover these points. There is no exact-head browser result, so neither earlier failure can be declared resolved for browser acceptance.

No exact-head Archive/Chromium workflow, physical-device check, screen-reader run, real audio-device audition or owner playtest is recorded here. No local checkout/test execution is claimed.

## 6. Specialist handoffs and responsibility boundaries

No specialist canonical handoff or specialist-owned runtime/test file was changed by the Integration Coordinator.

| Role | Handoff discrepancy / next action |
| --- | --- |
| Systems Engineer | Refresh own handoff against the public dialog adapter, current HOME transition, live engine/save API and five-condition quest. Review older compact-CRT fallback wording in the Systems integration guide. |
| Game Designer | Refresh own handoff/checklist: older three-condition wording conflicts with current five-condition design/runtime. Keep Field Impression scope explicitly pending owner approval. |
| Web Developer | Refresh own handoff: C4 public adapter now exists and is consumed by host. Supply C1–C4 real-browser desktop/mobile evidence. |
| Sound Designer | Refresh own handoff to exact audio source and current host call sites; audition actual playback/mute and describe any one-shot tail. |
| QA Engineer | Refresh QA report/playtest guide/handoff; repair the two exact-head failing assertions and run current-head QA, archive integrity and Chromium/axe. Preserve previous round reports. |

The Integration Coordinator alone owns the Feature Registry and Work Board. Specialist agents must not edit those coordinator-owned files. The original JH-UI-001 brief remains the single correction-resolution ledger.

## 7. Open owner decisions and gates

- JH-OWN-001: include or defer optional Field Impression in the frozen slice. Until an explicit decision, its route remains optional and its task blocked.
- JH-UI-001 C1–C4: remain IN_PROGRESS. C5 remains BLOCKED. No correction has been marked SOLVED or DEFERRED.
- QA: make the exact-head suite green, then execute current-head Archive/Chromium. Test evidence must include exact SHA, run links, artifacts/screenshots and failures.
- Web/Systems/QA: exercise entry, both scenes, all 16 game-action mappings, eight archive selectors, HOME/Escape, Memory pickup, Pocket/Notebook/Save Tools dialog paths, focus, keyboard, touch, responsive portrait/landscape, transaction/maintenance arbitration, persistence and re-entry.
- Sound Designer / owner: test mute/profile/cue behavior on actual output.
- Owner: conduct independent playtest only after exact-head CI and handoff refresh; decide PR/release independently.

## 8. Git and release boundary

This integration pass updates coordinator documentation only. All repository writes are constrained to game-design. The branch remains diverged from main (69 ahead / 1 behind). PR #18 remains closed, draft and unmerged and does not point at game-design. No merge, deployment, branch creation, force push, reset, rebase or history rewrite was performed.

**Final recommendation: NOT READY FOR OWNER TESTING.** Source integration is substantially present, but the exact-head QA suite is failing; current-head archive/browser verification is missing; role handoffs are stale; and JH-UI-001 acceptance remains open.
