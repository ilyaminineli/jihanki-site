# JIHANKI — Agent Work Board

**Purpose:** Track specialist ownership, status, dependencies and acceptance evidence.  
**Board owner:** Integration Coordinator. Specialists refresh their own handoffs; they do not edit this board or the Feature Registry.  
**Locked shared branch:** game-design only  
**Branch HEAD at coordinator reconciliation:** 4ac0f233d6b94db4a3ce2c048771a5ed903ed4c6  
**Exact tested application/source candidate:** 4ac0f233d6b94db4a3ce2c048771a5ed903ed4c6  
**main HEAD at comparison:** 1181d5e0b69ae85c5ecdcd88d4ea28fa51c29706  
**Branch comparison:** 29 commits ahead / 0 behind; merge base equals main HEAD. This is not merge approval.  
**PR #18:** closed, draft, unmerged; its head is docs/art-game-direction-and-milestones, not game-design. No PR merge or deployment is approved.  
**Exact current-source verification:** [QA baseline 47135111407](https://github.com/ilyaminineli/jihanki-site/actions/runs/47135111407) and [Archive/Browser 47135111374](https://github.com/ilyaminineli/jihanki-site/actions/runs/47135111374) on 4ac0f23 — 133/133 regression, 14/14 game core, all archive/reference steps and desktop/mobile Chromium passed.  
**Browser artifact:** [jihanki-browser-qa-1793](https://github.com/ilyaminineli/jihanki-site/actions/runs/47135111374/artifacts/15738372364).  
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
| JH-INT-001 | Cross-agent audit, feature registry and reconciliation | Integration Coordinator | in-review | Coordinator audit/registry/board/report updated against branch head 4ac0f23. Notebook source reopening was implemented in commit 32c839c2; generated shell fingerprint refreshed in 4ac0f233. QA baseline 47135111407 passed 133/133; Archive/Browser 47135111374 passed archive/reference and desktop/mobile Chromium, including recent Notebook and history source reopen, exact Notebook return and focus restoration. Specialist-owned handoffs/protocol still need refresh; uncoached playtest and physical/device owner acceptance remain open. |
| JH-SYS-001 | Systems engine/state/save handoff | Systems Engineer | handoff-refresh-needed | Current source includes archive-provenance validation and save/import validation in 55c9727. Systems handoff still foregrounds an older 132/133 result at 55c; current exact-candidate QA diagnostic is 133/133 at 1c3afc5. Refresh own handoff and exact SHA/evidence. |
| JH-SYS-002 | Field Impression state/API support | Systems Engineer | blocked | Optional recordImpression() path exists and remains game-local/interpretive. No further scope until JH-OWN-001 explicitly decides include or defer. |
| JH-SYS-003 | HOME semantics and machine-owned game-dialog contract | Systems Engineer | handoff-refresh-needed | Public openGameDialog/closeGameDialog and exitGameMode exist in machine.js; Web host consumes the adapter. Refresh Systems handoff and JIHANKI_GAME_ENGINE_INTEGRATION.md for current adapter/save provenance contract. Do not edit Web-owned host or private openSystemPanel(). |
| JH-DES-001 | Three Marks / Memory Weave design handoff and playtest protocol | Game Designer | handoff-refresh-needed | The uncoached protocol is prepared, not played, and its Notebook moderator note is now stale: recent entries and full Notebook history expose canonical source reopen buttons. Refresh the role handoff and moderator protocol to reflect the current route, then conduct the uncoached evaluation. No extra content is authorised before that gate. |
| JH-DES-002 | Field Impression scope/design | Game Designer | blocked | Wait for JH-OWN-001. Update only after explicit owner include/defer decision; do not imply approval. |
| JH-WEB-001 | Cabinet host, action bank, CRT, dialogs and Notebook revisit | Web Developer | handoff-refresh-needed | Commit 32c839c2 adds canonical source actions to recent and full-history Notebook entries; opening a source uses the archive viewer and returns to the same Notebook context. Shell fingerprint refreshed in 4ac0f23. Exact browser coverage passes at two viewports. Refresh own handoff; manual device/assistive-tech acceptance remains open. |
| JH-QA-001 | Exact-head regression and integrated browser/device QA | QA Engineer | owner-test-needed | QA run 47135111407 passed 133/133, 0 failed/skipped/TODO. Archive/Browser run 47135111374 passed all archive/reference steps and desktop/mobile Chromium with 0 errors/warnings; artifact 15738372364. New browser checks exercise recent Notebook and full-history source links, canonical record opening, Notebook return and focus restoration. Physical device, real assistive technology, owner visual/audio review and uncoached playtest remain open. |
| JH-QA-002 | QA workflow path filters | QA Engineer | accepted | Relevant source/test/docs paths are covered; current run executed all expected steps. Reopen only if a new path-filter regression appears. |
| JH-QA-003 | QA evidence/report, browser coverage and role handoff refresh | QA Engineer | handoff-refresh-needed | QA script now verifies Notebook source reopen from both recent entries and full history, Notebook-context return and focus restoration. Exact runs 47135111407 and 47135111374 pass on 4ac0f23. Refresh own report, playtest guide and handoff to the new behavior; moderator protocol update is owned by Game Design. |
| JH-SND-001 | Shared machine-audio integration | Sound Designer | handoff-refresh-needed | Single JIHANKI_AUDIO source boundary and archive-only sound-12 semantics are documented. Latest Sound handoff still cites the earlier archive shell failure; refresh to current workflow 47125530253. Then owner/Sound must audition actual playback, shared mute, per-record mute and sequence interruption/recovery. |
| JH-OWN-001 | Field Impression scope decision | Project owner | blocked | Explicitly decide whether the optional game-local interpretive composer belongs in the frozen slice or should be deferred. Existing route/API is not a missing implementation task and must not become a quest condition. |
| JH-OWN-002 | Independent player/browser/device acceptance | Project owner | owner-test-needed | Use the refreshed docs/design/INVESTIGATION_COMPREHENSION_PLAYTEST.md without showing moderator answers. Capture spontaneous route, reasoning, documentary/interpretive caveats, global 6/6 understanding, whether Notebook source actions make evidence revisitable, timing, actual device/browser and verbatim observations. Complete physical, screen-reader, visual and audio review separately. |
| JH-OWN-003 | PR / release decision | Project owner | in-review | Branch is 29 ahead / 0 behind main. PR #18 is closed/unmerged and does not use game-design. Review this candidate and all manual gates before any PR, merge, release or deployment decision. |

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
| JH-INT-001 | JH-FTR-001–022; JH-UI-001 C1–C5 | Integration Coordinator | INTEGRATION_AUDIT.md, INTEGRATION_RECONCILIATION_REPORT.md, WORK_BOARD.md and FEATURE_REGISTRY.md only. No specialist handoff or owner-brief edits. | Current game-design head 4ac0f23; JH-UI-001 remains open. | Source-backed inventory, Notebook revisit integration, exact QA/Archive/Browser evidence and manual acceptance register. | in-review |
| JH-SYS-001 | JH-FTR-013–014, JH-FTR-018, JH-FTR-021–022 | Systems Engineer | Engine/state/save/schema/tests and docs/agents/handoffs/systems-engineer.md. | Current engine contract; JH-OWN-001 for Field Impression scope. | Refresh current source/test SHA and provenance/save validation evidence in own handoff. | handoff-refresh-needed |
| JH-SYS-002 | JH-FTR-018 | Systems Engineer | Existing recordImpression() and game-save domain; no new scope until owner decision. | JH-OWN-001. | If approved: bounded validation/persistence isolation; if deferred: explicit technical non-scope. | blocked |
| JH-SYS-003 | JH-FTR-010, JH-FTR-012; JH-UI-001 C1/C4 | Systems Engineer | Systems-owned machine API/source, JIHANKI_GAME_ENGINE_INTEGRATION.md and Systems handoff only; coordinate before changing machine API. | Public machine-owned dialog adapter and exitGameMode exist; Web integration consumes it. | Refresh HOME/dialog contract, close/return/focus/Tab/Escape/audio semantics and stale compact-CRT fallback wording. | handoff-refresh-needed |
| JH-DES-001 | JH-FTR-002–008, JH-FTR-013, JH-FTR-018, JH-FTR-020–022 | Game Designer | Own canonical handoff, design checklist and moderator-only playtest protocol. | Current Three Marks / Memory Weave runtime and JH-UI-001. | Refresh handoff/protocol to describe canonical Notebook source buttons, Notebook-specific record return and current candidate 4ac0f23; then record an actual uncoached player session. | handoff-refresh-needed |
| JH-DES-002 | JH-FTR-018 | Game Designer | Design proposal/checklist only after owner decision. | JH-OWN-001. | Explicit include/defer decision reflected consistently in approved design/handoff. | blocked |
| JH-WEB-001 | JH-FTR-001–012, JH-FTR-017, JH-FTR-020; JH-UI-001 C1–C4 | Web Developer | Web-owned host, HTML, CSS, service-worker shell and docs/agents/handoffs/web-developer.md. | Current machine adapter contract. | Refresh handoff to 32c839c2 Notebook-source navigation and Notebook-specific return context; exact browser run 47135111374 passes at two viewports. Manual device acceptance remains separate. | handoff-refresh-needed |
| JH-QA-001 | JH-FTR-001–017, JH-FTR-020–022; JH-UI-001 C1–C5 | QA Engineer | scripts/browser-qa.mjs, tests, QA report and playtest guide. | Exact branch source candidate 4ac0f23. | QA 47135111407 passes 133/133; Archive/Browser 47135111374 verifies all archive stages and Notebook source revisit at desktop/mobile. Physical/device/manual acceptance remains open. | owner-test-needed |
| JH-QA-002 | QA workflow path filters | QA Engineer | Workflow path filters only. | New tracked paths. | Current workflow includes relevant source/docs/test paths. | accepted |
| JH-QA-003 | QA evidence/report refresh | QA Engineer | QA report, playtest guide and QA handoff. | Exact source/test candidate 4ac0f23. | Refresh report/guide/handoff to run 47135111407 and Archive/Browser run 47135111374, including the recent-entry/history source-open route and Notebook-context focus return. | handoff-refresh-needed |
| JH-SND-001 | JH-FTR-016 | Sound Designer | data/game-soundscape.json, docs/sound/CABINET_FORECOURT_SOUND_DESIGN.md and own handoff. | Shared JIHANKI_AUDIO and current media sources. | Refresh handoff to current green archive run; then record actual audible playback/mute/transition evidence. | handoff-refresh-needed |
| JH-OWN-001 | JH-FTR-018 | Project owner | Owner decision only. | Optional Field Impression already exists. | Explicit include/defer statement; no implied approval. | blocked |
| JH-OWN-002 | JH-FTR-003–008, JH-FTR-010–017, JH-FTR-020–022; JH-UI-001 | Project owner | Manual participant/device acceptance and decision record. | Current exact candidate 4ac0f23 and refreshed no-spoiler protocol. | Uncoached session, physical device, actual assistive technology, visual and audible acceptance evidence. | owner-test-needed |
| JH-OWN-003 | Release / PR | Project owner | Owner decision and any approved review path. | Human acceptance and current branch review. | Explicit approval before PR merge/release/deployment. | in-review |

## Integration coordinator next actions

1. Keep this branch lock. Fetch game-design before each coordinator write and compare its exact SHA to the expected parent.
2. Do not edit the five specialist canonical handoffs. Ask their owners to refresh the stale evidence called out above; record completion by exact commit SHA.
3. Conduct the uncoached human-testing gate before proposing new scenes, archive clusters or a hypothesis editor.
4. Keep the original JH-UI-001 brief as the only resolution ledger.
5. Do not merge, deploy or change main without explicit owner approval.
