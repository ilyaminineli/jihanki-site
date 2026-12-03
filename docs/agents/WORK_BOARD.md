# JIHANKI — Agent Work Board

**Purpose:** Track specialist ownership, status, dependencies and acceptance evidence.  
**Board owner:** Integration Coordinator. Specialists refresh their own handoffs; they do not edit this board or the Feature Registry.  
**Locked shared branch:** game-design only  
**Branch HEAD at coordinator reconciliation:** 3c7da7fbf178353ae28cb6b79ca2ccc263e3fe02  
**Exact tested application/source candidate:** 1c3afc5ffbe2c8a6b9194025a941763d42f80faf  
**main HEAD at comparison:** 1181d5e0b69ae85c5ecdcd88d4ea28fa51c29706  
**Branch comparison:** 26 commits ahead / 0 behind; merge base equals main HEAD. This is not merge approval.  
**PR #18:** closed, draft, unmerged; its head is docs/art-game-direction-and-milestones, not game-design. No PR merge or deployment is approved.  
**Exact current-source verification:** [Actions run 47125530253](https://github.com/ilyaminineli/jihanki-site/actions/runs/47125530253) on 1c3afc5 — archive/reference job passed all steps; 133/133 regression diagnostic; 14/14 game-core; desktop/mobile Chromium passed.  
**Browser artifact:** [jihanki-browser-qa-1788](https://github.com/ilyaminineli/jihanki-site/actions/runs/47125530253/artifacts/15732740454).  
**Snapshot:** 3 December 2026. Three in-CRT scenes, Three Marks and Memory Weave are implemented. The immediate gate is uncoached human evaluation and remaining owner/device/accessibility/audio acceptance, not another implementation wave.

## Status vocabulary

- proposed — suggested, not approved.
- ready — brief and dependencies approved for implementation.
- in-progress — active work underway.
- blocked — requires an owner decision or missing dependency.
- handoff-refresh-needed — current role handoff/report is missing, stale or behind current source/test evidence.
- owner-test-needed — source work exists; independent owner/browser/device verification remains.
- in-review — evidence assembled; review/acceptance still open.
- accepted — task acceptance criteria and evidence are complete for its stated scope.
- deferred — explicitly postponed by owner; not solved.
- rejected — explicitly declined or superseded.

## Current integration snapshot

| Task ID | Area | Owner | Status | Evidence / next action |
| --- | --- | --- | --- | --- |
| JH-INT-001 | Cross-agent audit, feature registry and reconciliation | Integration Coordinator | in-review | Coordinator audit/registry/board/report updated against branch 3c7da7f and source candidate 1c3afc5. Current archive/reference and Chromium run 47125530253 passes. Five role handoffs are not all current to this final QA evidence; assign role owners to refresh. Uncoached playtest and owner/device acceptance remain open. |
| JH-SYS-001 | Systems engine/state/save handoff | Systems Engineer | handoff-refresh-needed | Current source includes archive-provenance validation and save/import validation in 55c9727. Systems handoff still foregrounds an older 132/133 result at 55c; current exact-candidate QA diagnostic is 133/133 at 1c3afc5. Refresh own handoff and exact SHA/evidence. |
| JH-SYS-002 | Field Impression state/API support | Systems Engineer | blocked | Optional recordImpression() path exists and remains game-local/interpretive. No further scope until JH-OWN-001 explicitly decides include or defer. |
| JH-SYS-003 | HOME semantics and machine-owned game-dialog contract | Systems Engineer | handoff-refresh-needed | Public openGameDialog/closeGameDialog and exitGameMode exist in machine.js; Web host consumes the adapter. Refresh Systems handoff and JIHANKI_GAME_ENGINE_INTEGRATION.md for current adapter/save provenance contract. Do not edit Web-owned host or private openSystemPanel(). |
| JH-DES-001 | Three Marks / Memory Weave design handoff and playtest protocol | Game Designer | handoff-refresh-needed | Uncoached protocol is prepared, not played. Handoff still reports the earlier #1778 shell failure; run 47125530253 now passes and ArrowLeft/ArrowRight browser assertions are present. Refresh the handoff against current report. Conduct the uncoached session before proposing new content. |
| JH-DES-002 | Field Impression scope/design | Game Designer | blocked | Wait for JH-OWN-001. Update only after explicit owner include/defer decision; do not imply approval. |
| JH-WEB-001 | Cabinet host, action bank, CRT and shared machine dialogs | Web Developer | handoff-refresh-needed | Web commit 24b21c1 adds arrow-key hotspot focus navigation and fixes generated offline shell. QA commit 1c3af adds and passes focused browser assertions; Web handoff still says the assertion is missing. Refresh own handoff. Keep existing geometry and Figma constraints. |
| JH-QA-001 | Exact-head regression and integrated browser/device QA | QA Engineer | owner-test-needed | Current exact-candidate run 47125530253 passed 133/133 regression diagnostic, 14/14 game-core, archive/reference and desktop/mobile Chromium; 0 browser errors/warnings. Still needs physical device, real assistive technology, owner visual review and uncoached player session. |
| JH-QA-002 | QA workflow path filters | QA Engineer | accepted | Relevant source/test/docs paths are covered; current run executed all expected steps. Reopen only if a new path-filter regression appears. |
| JH-QA-003 | QA evidence/report and role handoff refresh | QA Engineer | accepted | Current QA report, playtest guide and handoff record the exact 1c3af candidate and run 47125530253; browser evidence artifact retained. Human acceptance is tracked separately under JH-QA-001 / JH-OWN-002. |
| JH-SND-001 | Shared machine-audio integration | Sound Designer | handoff-refresh-needed | Single JIHANKI_AUDIO source boundary and archive-only sound-12 semantics are documented. Latest Sound handoff still cites the earlier archive shell failure; refresh to current workflow 47125530253. Then owner/Sound must audition actual playback, shared mute, per-record mute and sequence interruption/recovery. |
| JH-OWN-001 | Field Impression scope decision | Project owner | blocked | Explicitly decide whether the optional game-local interpretive composer belongs in the frozen slice or should be deferred. Existing route/API is not a missing implementation task and must not become a quest condition. |
| JH-OWN-002 | Independent player/browser/device acceptance | Project owner | owner-test-needed | Use docs/design/INVESTIGATION_COMPREHENSION_PLAYTEST.md without showing moderator answers. Capture spontaneous route, reasoning, documentary/interpretive caveats, global 6/6 understanding, Notebook revisit, timing, actual device/browser and verbatim observations. Complete physical, screen-reader, visual and audio review separately. |
| JH-OWN-003 | PR / release decision | Project owner | in-review | Branch is 26 ahead / 0 behind main. PR #18 is closed/unmerged and does not use game-design. Review this candidate and all manual gates before any PR, merge, release or deployment decision. |

## Owner-correction tracking — JH-UI-001

The [original JH-UI-001 brief](../implementation/owner-correction-briefs/JH-UI-001_MACHINE_MODE_CRT_AND_CONTROL_INTEGRATION.md) is the single detailed resolution ledger. Do not create a duplicate correction tracker. Its current item states remain unchanged:

| Correction roll-up | Current state | Linked acceptance |
| --- | --- | --- |
| JH-UI-001 C1 — HOME lifecycle | IN_PROGRESS | JH-SYS-003 / JH-WEB-001 / JH-QA-001: verify HOME and Escape across supported game contexts, transaction/maintenance guards, focus, save preservation, reload and PHOTO re-entry. Current browser confirms HOME and re-entry only; full manual matrix remains open. |
| JH-UI-001 C2 — round pictograms | IN_PROGRESS | JH-WEB-001 / JH-QA-001: source, accessible names, desktop keyboard/focus and mobile emulation are present. Physical icon recognition, touch comfort and real screen-reader acceptance remain open. |
| JH-UI-001 C3 — CRT visual parity | IN_PROGRESS | JH-WEB-001 / JH-QA-001: tested Chromium at 1440×960 and 390×844 with no overflow and zero axe violations in tested Memory Weave/Notebook contexts. Owner visual review, portrait/landscape device checks and readability acceptance remain open. |
| JH-UI-001 C4 — compact CRT and machine-window reuse | IN_PROGRESS | JH-SYS-003 / JH-WEB-001 / JH-QA-001: public machine adapter is implemented and used. Current tests cover selected Notebook/history and dialog route. Wide-view reading comfort, all dialog types, focus trap/Tab/Escape/backdrop, screen-reader and mobile acceptance remain open. |
| JH-UI-001 C5 — integrated acceptance | BLOCKED | Depends on C1–C4 acceptance and complete integrated browser/device/owner evidence. |

No item is SOLVED or DEFERRED. A code commit, source file, unit test, passing axe scan or documentation update alone does not close a visible/interaction correction. Update the original brief's ledger only when its own evidence requirements are met.

## Task register and boundaries

| Task ID | Feature IDs / correction | Accountable owner | Allowed paths / scope | Dependency | Acceptance evidence | Status |
| --- | --- | --- | --- | --- | --- | --- |
| JH-INT-001 | JH-FTR-001–022; JH-UI-001 C1–C5 | Integration Coordinator | INTEGRATION_AUDIT.md, INTEGRATION_RECONCILIATION_REPORT.md, WORK_BOARD.md and FEATURE_REGISTRY.md only. No specialist handoff or owner-brief edits. | Current game-design head and exact candidate 1c3afc5; current owner brief. | Source-backed inventory, updated canonical registry/board, current QA/browser evidence and explicit manual gate register. | in-review |
| JH-SYS-001 | JH-FTR-013–014, JH-FTR-018, JH-FTR-021–022 | Systems Engineer | Engine/state/save/schema/tests and docs/agents/handoffs/systems-engineer.md. | Current engine contract; JH-OWN-001 for Field Impression scope. | Refresh current source/test SHA and provenance/save validation evidence in own handoff. | handoff-refresh-needed |
| JH-SYS-002 | JH-FTR-018 | Systems Engineer | Existing recordImpression() and game-save domain; no new scope until owner decision. | JH-OWN-001. | If approved: bounded validation/persistence isolation; if deferred: explicit technical non-scope. | blocked |
| JH-SYS-003 | JH-FTR-010, JH-FTR-012; JH-UI-001 C1/C4 | Systems Engineer | Systems-owned machine API/source, JIHANKI_GAME_ENGINE_INTEGRATION.md and Systems handoff only; coordinate before changing machine API. | Public machine-owned dialog adapter and exitGameMode exist; Web integration consumes it. | Refresh HOME/dialog contract, close/return/focus/Tab/Escape/audio semantics and stale compact-CRT fallback wording. | handoff-refresh-needed |
| JH-DES-001 | JH-FTR-002–008, JH-FTR-013, JH-FTR-018, JH-FTR-020–022 | Game Designer | Own canonical handoff, design checklist and moderator-only playtest protocol. | Current Three Marks / Memory Weave runtime and JH-UI-001. | Refresh handoff to 1c3afc5 / run 47125530253; then record an actual uncoached player session, not just protocol preparation. | handoff-refresh-needed |
| JH-DES-002 | JH-FTR-018 | Game Designer | Design proposal/checklist only after owner decision. | JH-OWN-001. | Explicit include/defer decision reflected consistently in approved design/handoff. | blocked |
| JH-WEB-001 | JH-FTR-001–012, JH-FTR-017, JH-FTR-020; JH-UI-001 C1–C4 | Web Developer | Web-owned host, HTML, CSS, service-worker shell and docs/agents/handoffs/web-developer.md. | Current machine adapter contract. | Refresh handoff with 24b21c1 arrow-key implementation and QA 1c3af browser assertions; manual device acceptance remains separate. | handoff-refresh-needed |
| JH-QA-001 | JH-FTR-001–017, JH-FTR-020–022; JH-UI-001 C1–C5 | QA Engineer | scripts/browser-qa.mjs, tests, QA report and playtest guide. | Exact branch source candidate. | Current 133/133 regression diagnostic, 14/14 game core, archive and Chromium pass. Owner/device/manual acceptance remains open. | owner-test-needed |
| JH-QA-002 | QA workflow path filters | QA Engineer | Workflow path filters only. | New tracked paths. | Current workflow includes relevant source/docs/test paths. | accepted |
| JH-QA-003 | QA evidence/report refresh | QA Engineer | QA report, playtest guide and QA handoff. | Exact source/test candidate. | Current documentation records 1c3af and run 47125530253; completed in QA-owned paths. | accepted |
| JH-SND-001 | JH-FTR-016 | Sound Designer | data/game-soundscape.json, docs/sound/CABINET_FORECOURT_SOUND_DESIGN.md and own handoff. | Shared JIHANKI_AUDIO and current media sources. | Refresh handoff to current green archive run; then record actual audible playback/mute/transition evidence. | handoff-refresh-needed |
| JH-OWN-001 | JH-FTR-018 | Project owner | Owner decision only. | Optional Field Impression already exists. | Explicit include/defer statement; no implied approval. | blocked |
| JH-OWN-002 | JH-FTR-003–008, JH-FTR-010–017, JH-FTR-020–022; JH-UI-001 | Project owner | Manual participant/device acceptance and decision record. | Current exact candidate 1c3afc5 and prepared no-spoiler protocol. | Uncoached session, physical device, actual assistive technology, visual and audible acceptance evidence. | owner-test-needed |
| JH-OWN-003 | Release / PR | Project owner | Owner decision and any approved review path. | Human acceptance and current branch review. | Explicit approval before PR merge/release/deployment. | in-review |

## Integration coordinator next actions

1. Keep this branch lock. Fetch game-design before each coordinator write and compare its exact SHA to the expected parent.
2. Do not edit the five specialist canonical handoffs. Ask their owners to refresh the stale evidence called out above; record completion by exact commit SHA.
3. Conduct the uncoached human-testing gate before proposing new scenes, archive clusters or a hypothesis editor.
4. Keep the original JH-UI-001 brief as the only resolution ledger.
5. Do not merge, deploy or change main without explicit owner approval.
