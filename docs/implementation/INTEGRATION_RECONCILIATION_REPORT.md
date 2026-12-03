# JIHANKI — Integration Reconciliation Report

**Date:** 2 December 2026  
**Repository:** [ilyaminineli/jihanki-site](https://github.com/ilyaminineli/jihanki-site)  
**Locked branch:** game-design only  
**Source HEAD audited:** bb21e5158e33f28f83572d6c128c5c1b3d3e3379  
**Current documentation HEAD:** 179527f343d26ce6b65a59bb05a50819c50a69b0 (two docs-only commits after source audit)  
**Main HEAD at comparison:** 2c008acb2471800258e2e8f1457eee942d4ea558  
**Branch comparison:** diverged; runtime snapshot 71 ahead / 1 behind main; current documentation branch 73 ahead / 1 behind main  
**Canonical host:** index.html

## 1. Outcome

The current game implementation is integrated into the existing JIHANKI cabinet. The latest owner commit bb21e5158e33f28f83572d6c128c5c1b3d3e3379 changes five descriptions in data/archive.js; no game runtime or UI files changed in that commit. The original machine remains the one player-facing application; Cabinet Forecourt and Return Channel render in its CRT. The eight original archive selectors, separate round action bank, COIN, HOME, MEMORY / PICK UP and original machine window are present in source.

The public machine-owned dialog adapter is implemented and consumed by the host. The previous canonical Feature Registry and Work Board claim that this adapter was missing is obsolete. The integration documentation now records the implementation and the remaining C4 browser/assistive-technology acceptance work.

The optional Three Marks investigation is now a five-condition live mechanism. The current Game Designer design specification, world data and engine contract agree; parts of the historical QA test and canonical Game Designer handoff still expect an older three-condition version. Those role-owned records need refresh by their owners.

**The release gate is not green.** Exact-current-head QA run #46956603664 reports 120 tests, 118 passed and 2 failed: one expects an obsolete static dialog-map structure; the other expects the previous three-condition quest. The runtime must not be reverted to satisfy stale assertions. Exact-current-head Archive/Chromium run #46956603734 has a split result: the Chromium job passed desktop and mobile emulation, but the Archive integrity job failed at generated offline-shell freshness and skipped subsequent integrity checks.

## 2. Coordinator-owned records updated

This report accompanies the following canonical coordinator records:

- docs/implementation/INTEGRATION_AUDIT.md — full current source inventory, physical control map, current-head CI, contradictions, owner-correction state and release priorities.
- docs/agents/FEATURE_REGISTRY.md — canonical JH-FTR-001–019 visitor-feature registry refreshed to the actual host/runtime routes, five-condition quest, implemented public machine-dialog adapter and Field Impression owner-decision boundary.
- docs/agents/WORK_BOARD.md — current owner task states, allowed paths, handoff refresh dependencies and evidence requirements.
- docs/implementation/INTEGRATION_RECONCILIATION_REPORT.md — this integration decision record.

docs/README.md already links to the audit/report and remains the only documentation-root index. No second registry, board or owner-correction tracker was created.

## 3. Reconciled implementation facts

| Area                  | Current fact                                                                                                                                             | Verdict                                                                        |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Architecture          | index.html remains canonical; game.html is a redirect; scenes mount in #screen-content.                                                                  | Architecture invariant satisfied in source.                                    |
| Archive selectors     | Eight original tall physical selectors remain distinct from the round game-action bank.                                                                  | Implemented; browser pending.                                                  |
| Game action controls  | Eight native round controls map to different actions in each of two scenes (16 scene/control mappings).                                                  | Implemented; JH-UI-001 C2 open.                                                |
| Entry                 | PHOTO → canonical photo-02 → FOLLOW RETURN TRACE.                                                                                                        | Implemented; discoverability/resume browser checks pending.                    |
| Scenes                | Cabinet Forecourt and Return Channel are both CRT content within the same cabinet.                                                                       | Implemented; C3 visual acceptance pending.                                     |
| HOME / BACK TO TRACE  | HOME exits machine game mode and preserves game save; BACK TO TRACE restores prior game view after temporary archive browse.                             | Source path implemented; C1 browser acceptance pending.                        |
| MEMORY / PICK UP      | Carbon Slip pickup is guarded by archive transaction and maintenance state; pickup is repeat-safe; Return Channel opens game Pocket.                     | Source path implemented; physical interaction pending.                         |
| Machine window        | Public openGameDialog/closeGameDialog adapter reuses the existing artifact window for selected Pocket details, full Notebook history and Save Tools.     | Implemented; C4 browser/AT acceptance pending.                                 |
| Three Marks           | Current world/engine/design contract validates five live conditions, including slip seated and cooling relay active at compare time.                     | Implemented in source; test suite has a stale three-condition test failure.    |
| Save                  | Game save, backup/recovery/import/export/reset remain game-local; archive credits/receipts/Collection are separate.                                      | Implemented; browser storage/recovery test pending.                            |
| Field Impression      | Optional 500-character interpretive form writes game-local entries, not canonical Notes.                                                                 | Implemented; JH-OWN-001 scope decision blocked.                                |
| Sound                 | Shared JIHANKI_AUDIO owns playback and mute; soundscape JSON supplies event/profile metadata.                                                            | Source mapping present; actual audible/mute test pending.                      |
| Offline cache         | Generated content-fingerprinted shell manifest and bounded runtime cache replace manual-only cache management.                                           | Source present; exact-head generator and browser lifecycle validation pending. |
| Archive relationships | Record links, place links and trails are separate authored files loaded before the relationship query API; Satyam 1 trace checks a three-record journey. | Source/data/test present; do not infer browser completion.                     |

## 4. Exact-current-head QA disposition

[QA run #46956603664](https://github.com/ilyaminineli/jihanki-site/actions/runs/46956603664) ran on source HEAD bb21e5158e33f28f83572d6c128c5c1b3d3e3379: **120 tests, 118 passed and 2 failed**.

1. tests/game-action-bank-handoff.test.mjs expects one static dialog object containing Pocket details, Notebook history and Save Tools. The active host uses a selected-object branch for Pocket details and static IDs for the other two. This is a stale source-shape expectation; QA should assert the public machine adapter route, dialog ID/object identity and focus behavior.
2. tests/game-integration.test.mjs expects the older three-mark progression in a legacy fake-DOM harness. The active world/design requires five conditions: Carbon Slip collected, relay plate inspected, Listen interaction recorded, slip seated and cooling relay active at compare time. Replace the obsolete fixture/expectations and verify the real production flow.

The failing tests remain a real release blocker even though they do not establish a runtime defect. Do not revert the game design or public dialog API to satisfy stale QA.

## 5. Exact-current-head Archive and browser verification

[Archive workflow #46956603734](https://github.com/ilyaminineli/jihanki-site/actions/runs/46956603734) ran on the same source HEAD. The Archive/reference-integrity job passed JavaScript syntax, sitemap generation, SEO metadata/routes and Cabinet Forecourt world/game-core checks. The legacy diagnostic suite produced the same 118/120 result. It then failed scripts/build-service-worker-shell.mjs --check with “Offline shell manifest is incomplete or stale”, recommending node scripts/build-service-worker-shell.mjs --write. The log did not identify the stale path. Interface hierarchy/geometry, archive relationships/local assets and media-manifest steps were skipped. Regenerate and inspect sw-shell.js, then rerun --check and the full Archive workflow.

The Chromium job in the same run **passed** on desktop 1440×960 and mobile 390×844. Artifact jihanki-browser-qa-1626 contains Playwright screenshots, report.json and 12 axe reports. Findings:

- Zero axe violations across 12 scans; 14 axe-incomplete checks remain for human review.
- No horizontal overflow, page errors or failed local requests.
- All eight round controls have accessible names; desktop Tab reaches each with a visible 2 px outline; mobile tap activation is exercised on relevant controls.
- Control bounds are 36.38×34.92 CSS px desktop and 27.07×25.99 CSS px mobile. They pass the script's 24 px threshold but still need physical touch-comfort and visual-recognition review.
- Pocket-details dialog passes axe scans and restores focus to its opener.
- HOME exits game mode, hides/aria-hides/disables the action bank, and reload → PHOTO → photo-02 → FOLLOW RETURN TRACE restores play with the Carbon Slip still in Pocket.

This is browser emulation only. Pending transaction/maintenance rejection, Notebook history and Save Tools dialogs, full focus-trap behavior, screen-reader use, physical-device rendering/touch comfort, audible output and independent owner playtest remain unverified.

The earlier workflow #46949251942 on ee15f900 failed a validator regex and had browser errors for Pocket dialog naming and relationship script order. Current syntax checks and the exact-current-head browser run pass those previously failing areas; those old failures are historical, not current blockers.

## 6. Specialist handoffs and responsibility boundaries

No specialist canonical handoff or specialist-owned runtime/test file was changed by the Integration Coordinator.

| Role             | Handoff discrepancy / next action                                                                                                                                                                          |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Systems Engineer | Refresh own handoff against the public dialog adapter, current HOME transition, live engine/save API and five-condition quest. Review older compact-CRT fallback wording in the Systems integration guide. |
| Game Designer    | Refresh own handoff/checklist: older three-condition wording conflicts with current five-condition design/runtime. Keep Field Impression scope explicitly pending owner approval.                          |
| Web Developer    | Refresh own handoff: C4 public adapter now exists and is consumed by host. Supply C1–C4 real-browser desktop/mobile evidence.                                                                              |
| Sound Designer   | Refresh own handoff to exact audio source and current host call sites; audition actual playback/mute and describe any one-shot tail.                                                                       |
| QA Engineer      | Refresh QA report/playtest guide/handoff; repair the two exact-head failing assertions and run current-head QA, archive integrity and Chromium/axe. Preserve previous round reports.                       |

The Integration Coordinator alone owns the Feature Registry and Work Board. Specialist agents must not edit those coordinator-owned files. The original JH-UI-001 brief remains the single correction-resolution ledger.

## 7. Open owner decisions and gates

- JH-OWN-001: include or defer optional Field Impression in the frozen slice. Until an explicit decision, its route remains optional and its task blocked.
- JH-UI-001 C1–C4: remain IN_PROGRESS. C5 remains BLOCKED. No correction has been marked SOLVED or DEFERRED.
- QA: fix the two stale test contracts in the exact-current-head suite, rerun QA, regenerate the offline shell with the owning implementation role, and rerun the complete Archive workflow so skipped interface/archive/media-manifest steps execute.
- Web/Systems/QA: exercise entry, both scenes, all 16 game-action mappings, eight archive selectors, HOME/Escape, Memory pickup, Pocket/Notebook/Save Tools dialog paths, focus, keyboard, touch, responsive portrait/landscape, transaction/maintenance arbitration, persistence and re-entry.
- Sound Designer / owner: test mute/profile/cue behavior on actual output.
- Owner: conduct independent playtest only after exact-head CI and handoff refresh; decide PR/release independently.

## 8. Git and release boundary

This integration pass updates coordinator documentation only. All repository writes are constrained to game-design. The branch remains diverged from main (73 ahead / 1 behind at the current documentation HEAD). PR #18 remains closed, draft and unmerged and does not point at game-design. No merge, deployment, branch creation, force push, reset, rebase or history rewrite was performed.

**Final recommendation: NOT READY FOR OWNER TESTING.** The cabinet-hosted game and desktop/mobile Chromium flows are connected and browser-tested, but QA remains 118/120, the generated offline shell is stale and downstream archive-integrity checks are skipped, specialist handoffs remain stale, and JH-UI-001 is IN_PROGRESS/BLOCKED.
