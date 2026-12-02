# JIHANKI — Agent Work Board

**Purpose:** Track specialist ownership, status, dependencies and acceptance evidence.  
**Board owner:** Integration Coordinator. Specialists refresh their own handoffs; they do not edit this board or Feature Registry.  
**Locked shared branch:** game-design only  
**Audited HEAD:** 32837b51dbbafa59faa930761f633c4535b9f19f  
**Main HEAD at comparison:** 2c008acb2471800258e2e8f1457eee942d4ea558  
**Branch comparison:** diverged; 69 ahead / 1 behind main; merge base 5d64209d25bf7cdb5f9f995f7e462d03627883ba  
**PR #18:** closed; draft flag retained; unmerged; head is docs/art-game-direction-and-milestones, not game-design  
**Exact-HEAD QA:** #46952306728 — 120 tests, 118 passed, 2 failed  
**Exact-HEAD archive / Chromium:** no run found on 32837b51dbbafa59faa930761f633c4535b9f19f  
**Snapshot:** 2 December 2026, remote branch source and Actions evidence.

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
| JH-INT-001 | Cross-agent audit, source inventory, registry and reconciliation | Integration Coordinator | in-review | Current source inventory and exact-head QA evidence recorded; two QA tests fail, archive/browser current-head evidence absent. Coordinator docs refreshed in this integration commit. No UI correction is marked solved. |
| JH-SYS-001 | Systems canonical handoff | Systems Engineer | handoff-refresh-needed | Refresh exact-head API, engine, state/save/recovery, five-condition quest, Field Impression and dialog-adapter facts. Preserve the owner's JH-OWN-001 decision boundary. |
| JH-SYS-002 | Field Impression state/API support | Systems Engineer | blocked | recordImpression() and host route exist. No further scope work until JH-OWN-001 decides include/defer; keep entries game-local and interpretive. |
| JH-SYS-003 | HOME semantics and machine-owned game-dialog API contract | Systems Engineer | handoff-refresh-needed | Public openGameDialog/closeGameDialog exists in machine.js and is consumed by cabinet-host.mjs. Refresh Systems handoff and clarify any old compact-CRT fallback wording in the Systems integration guide. Do not edit Web-owned host or private openSystemPanel(). |
| JH-DES-001 | Game Designer handoff and implementation checklist | Game Designer | handoff-refresh-needed | Current CABINET_FORECOURT_GAME_DESIGN.md requires five live quest conditions; the canonical Game Designer handoff still contains older three-condition wording. Refresh own handoff/checklist to exact source and current owner correction. |
| JH-DES-002 | Field Impression scope/design | Game Designer | blocked | Wait for JH-OWN-001. Only update approved design/checklist after an explicit include/defer decision. No implied approval. |
| JH-WEB-001 | Cabinet host, eight game-action controls and shared machine dialogs | Web Developer | handoff-refresh-needed | Runtime host is connected to index.html and uses public machine dialog adapter. Refresh stale C4 handoff wording; complete C1–C4 browser/device evidence: both scenes, all 16 scene/button mappings, archive return, HOME/re-entry, focus, keyboard/touch, responsive geometry, transaction and maintenance guards. |
| JH-QA-001 | Exact-head regression and integrated browser/device QA | QA Engineer | in-progress | Exact-head run #46952306728 is red at 118/120. Fix obsolete dialog-map assertion and old three-condition legacy test; then re-run full suite and exact-head desktop/mobile Chromium/axe checks. Capture artifacts/screenshots and browser/device/viewport. |
| JH-QA-002 | QA workflow path filters | QA Engineer | accepted | qa-baseline and validate-archive include relevant docs/source/test paths. Keep accepted unless a new path-filter regression appears. |
| JH-QA-003 | QA evidence refresh and canonical handoffs | QA Engineer | handoff-refresh-needed | Refresh docs/qa/CABINET_FORECOURT_QA_REPORT.md, docs/qa/CABINET_FORECOURT_PLAYTEST_GUIDE.md and docs/agents/handoffs/qa-engineer.md with exact-head run #46952306728 (120/118/2), prior-run dates/SHAs and explicit missing archive/browser evidence. QA owns all three files. |
| JH-SND-001 | Shared machine-audio integration | Sound Designer | owner-test-needed | Source event vocabulary/host call sites agree. Refresh handoff against current source; audition scene profiles, accepted/rejected cues, mute and one-shot tail on an actual audio device. Coordinate QA call-count coverage. |
| JH-OWN-001 | Field Impression scope decision | Project owner | blocked | Explicitly decide whether the optional game-local Field Impression composer belongs in the frozen slice or is deferred. Its route/API exists; this is not a missing implementation task. |
| JH-OWN-002 | Independent browser/device acceptance | Project owner | owner-test-needed | After QA and specialist handoff refresh, use the current playtest guide. Record browser/version, device, viewport/orientation, keyboard/touch/accessibility/audio observations, screenshots or reproducible steps and owner decision. |
| JH-OWN-003 | PR / release decision | Project owner | in-review | PR #18 is closed/draft/unmerged and points to another head branch. game-design is 69 ahead / 1 behind main. Review divergence and exact CI before any separate merge/release decision. No merge/deploy action taken. |

## Owner-correction tracking — JH-UI-001

The [original JH-UI-001 brief](../implementation/owner-correction-briefs/JH-UI-001_MACHINE_MODE_CRT_AND_CONTROL_INTEGRATION.md) is the single detailed resolution ledger. Do not create a duplicate defect list here.

| Correction roll-up | Current state | Required evidence / linked work |
| --- | --- | --- |
| JH-UI-001 C1 — HOME lifecycle | IN_PROGRESS | JH-WEB-001 / JH-QA-001: real browser HOME/Escape in both scenes/panels, transaction/maintenance guards, save preservation, reload and PHOTO re-entry. |
| JH-UI-001 C2 — round pictograms | IN_PROGRESS | JH-WEB-001 / JH-QA-001: visual clarity, keyboard/focus, touch target and screen-reader evidence at desktop/mobile viewports. |
| JH-UI-001 C3 — CRT visual parity | IN_PROGRESS | JH-WEB-001 / JH-QA-001: contrast/readability, clipping and responsive screenshots on desktop, portrait and landscape. |
| JH-UI-001 C4 — compact CRT and machine-window reuse | IN_PROGRESS | JH-SYS-003 / JH-WEB-001 / JH-QA-001: public adapter is implemented and adopted; verify close/return/focus/Tab/Escape/audio suppression in real browser and assistive technology. |
| JH-UI-001 C5 — integrated acceptance | BLOCKED | Depends on C1–C4 acceptance and integrated browser/device evidence. |

No JH-UI-001 item is SOLVED or DEFERRED. A source file, code commit, documentation update or automated assertion alone does not solve a visible/UI correction. The accountable implementation lead updates evidence in the original brief; the Integration Coordinator maintains this roll-up.

## Task register and boundaries

| Task ID | Feature IDs / corrections | Accountable owner | Allowed paths / scope | Dependency | Acceptance evidence | Status |
| --- | --- | --- | --- | --- | --- | --- |
| JH-INT-001 | JH-FTR-001–019; JH-UI-001 C1–C5 | Integration Coordinator | Audit, reconciliation report, this Work Board and Feature Registry only; owner brief statuses unchanged; no specialist handoff edits. | Current game-design source and owner brief. | Remote tree/commit/PR/source review; exact-head Actions IDs/logs; current correction roll-up; role boundaries retained. | in-review |
| JH-SYS-001 | JH-FTR-013–014, JH-FTR-018 | Systems Engineer | Engine/state/save/schema/tests and docs/agents/handoffs/systems-engineer.md. | Current engine contract; JH-OWN-001 for visitor-note scope. | API/state/save/recovery/5-condition tests and exact SHA in Systems handoff. | handoff-refresh-needed |
| JH-SYS-002 | JH-FTR-018 | Systems Engineer | Existing recordImpression() and game-save domain; no new scope until owner decision. | JH-OWN-001. | If approved: bounded validation/persistence isolation tests; if deferred: explicit technical non-scope. | blocked |
| JH-SYS-003 | JH-FTR-010, JH-FTR-012; JH-UI-001 C1/C4 | Systems Engineer | Systems-owned machine API/source, JIHANKI_GAME_ENGINE_INTEGRATION.md and Systems handoff only; coordinate before changing machine API. | Public machine-owned API exists; coordinate Web before any API change. | Clarify HOME lifecycle and adapter close/return/focus/Tab/Escape/audio contract; remove stale fallback wording; refresh handoff. | handoff-refresh-needed |
| JH-DES-001 | JH-FTR-002–008, JH-FTR-013, JH-FTR-018 | Game Designer | Own canonical handoff and docs/design/CABINET_FORECOURT_GAME_DESIGN.md. | Current source inventory and JH-UI-001. | Visitor paths, scene/control mapping, truth-layer classification, five-condition bank/quest state and scope caveats match runtime. | handoff-refresh-needed |
| JH-DES-002 | JH-FTR-018 | Game Designer | Design proposal/checklist only after owner decision. | JH-OWN-001. | Explicit include/defer decision reflected consistently in approved design and handoff. | blocked |
| JH-WEB-001 | JH-FTR-001–012, JH-FTR-017; JH-UI-001 C1–C4 | Web Developer | Own active host/HTML/CSS and docs/agents/handoffs/web-developer.md; coordinate before machine-owned API changes. | Current game-design branch and Systems adapter contract. | Real browser evidence for entry, scenes, all 16 button mappings, archive return, HOME/re-entry, focus, keyboard/touch, responsive layout, dialogs, maintenance and transactions. | handoff-refresh-needed |
| JH-QA-001 | JH-FTR-001–019; JH-UI-001 C1–C5 | QA Engineer | Own tests/workflows/browser-qa and browser artifacts. | Exact current branch; source/design owner corrections. | Fix both exact-head failures; green exact-head test suite; exact-head archive integrity and Chromium/axe workflows with screenshots/repro steps. | in-progress |
| JH-QA-002 | JH-FTR-001–019 | QA Engineer | .github/workflows/qa-baseline.yml and validate-archive.yml path filters. | None; relevant paths included. | Workflow runs trigger for assigned source/docs/test changes. | accepted |
| JH-QA-003 | JH-FTR-016; JH-UI-001 C1–C5 | QA Engineer | QA report, playtest guide and QA handoff only. | Current sound map, Web call sites and run #46952306728. | Refresh exact-head run #46952306728 (120 tests / 118 pass / 2 fail); state no exact-head archive/browser result; preserve history and test boundary. | handoff-refresh-needed |
| JH-SND-001 | JH-FTR-016 | Sound Designer | Own soundscape metadata, docs/sound/CABINET_FORECOURT_SOUND_DESIGN.md and Sound handoff. | Current host and Systems event vocabulary. | Source calls mapped; playback/mute audition and one-shot-tail disposition recorded with actual browser/device. | owner-test-needed |
| JH-OWN-001 | JH-FTR-018 | Project owner | Scope decision. | None. | Explicit include/defer decision; dependent design/QA documents align afterwards. | blocked |
| JH-OWN-002 | JH-FTR-001–017; JH-UI-001 C1–C5 | Project owner | Independent owner playtest; evidence goes in originating brief/QA guide. | QA gate green and role handoffs refreshed. | Browser/device, viewport, keyboard/touch/accessibility/audio evidence and owner acceptance. | owner-test-needed |
| JH-OWN-003 | JH-FTR-001–019 | Project owner | Release / PR decision. | Exact green CI, owner acceptance and divergence review. | Explicit owner approval for any future PR/merge/deployment. | in-review |

## Current CI evidence

- Exact audited HEAD: QA baseline run [#46952306728](https://github.com/ilyaminineli/jihanki-site/actions/runs/46952306728), push event, 2 December 2026: **120 tests; 118 passed; 2 failed**.
- Failure 1: tests/game-action-bank-handoff.test.mjs, dialog test expects an obsolete static object-literal map. Host handles Pocket details dynamically and per selected object; QA must test actual public API/ID behavior.
- Failure 2: tests/game-integration.test.mjs still expects 3 of 3 traces and older quest mechanics, while current world/design require five live conditions.
- Exact-head Archive/Chromium run: none found.
- Earlier archive/browser run #46949251942 on ee15f900 (not current HEAD) failed at validator syntax and Pocket accessible-name/relationship-load browser checks. Current source contains corresponding validator escaping, script order and dialog-name changes, but a fresh exact-head run remains required.

Do not use the failed legacy assertions to revert the five-condition quest or the public adapter.

## Git discipline

- All repository writes remain on game-design.
- Verify the current remote HEAD before each commit/push. If it moves, preserve the newer work and re-audit before proceeding.
- Do not create an integration, agent, feature, task or PR branch.
- Do not write to main or another branch.
- Never force-push, reset, amend, rebase, rewrite history or delete another agent's work.
- Do not merge or deploy without owner approval.
- A common branch does not mean a merge or release has occurred.
