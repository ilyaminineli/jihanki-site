# JIHANKI — Agent Work Board

**Purpose:** Track specialist ownership, status, dependencies and acceptance evidence.  
**Board owner:** Integration Coordinator. Specialists refresh their own handoffs; they do not edit this board or Feature Registry.  
**Locked shared branch:** game-design only  
**Audited runtime HEAD:** a73e51100bc29dc9e071e24ec30618351299b7f2
**Supporting QA/design handoff commit:** 163f4e68c46b74e25c50d6c558ad03d64a3de255
**Work Board snapshot commit:** 17f9e804e753fd26bafafe1d2056aa2a180c32e8
**Main HEAD at comparison:** 2c008acb2471800258e2e8f1457eee942d4ea558
**Branch comparison:** diverged; audited source snapshot 114 ahead / 1 behind, merge base 5d64209d25bf7cdb5f9f995f7e462d03627883ba
**PR #18:** closed; draft flag retained; unmerged; head is docs/art-game-direction-and-milestones, not game-design  
**Exact-HEAD QA:** #389 / 46983691955 — 121 tests, 121 passed, 0 failed
**Exact-HEAD Archive / Chromium:** #1668 / 46983691808 — Archive integrity and desktop/mobile Chromium passed; artifact jihanki-browser-qa-1668 / 15658559190
**Snapshot:** 3 December 2026; M0/M1 verified; M2 implementation and exact-head automation ready for unfamiliar-player verification. Physical-device/accessibility/audio and JH-OWN-001 boundaries remain open.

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
| JH-INT-001 | Cross-agent audit, source inventory, registry and reconciliation | Integration Coordinator | in-review | M0/M1 verified; M2 Three Marks implementation and exact-head CI/browser evidence recorded at `a73e511`. Shared roadmap, QA docs and handoffs refreshed. Owner-correction C1–C4 remain IN_PROGRESS and C5 BLOCKED. No release/merge decision made. |
| JH-SYS-001 | Systems canonical handoff | Systems Engineer | handoff-refresh-needed | Refresh exact-head API, engine, state/save/recovery, five-condition quest, Field Impression and dialog-adapter facts. Preserve the owner's JH-OWN-001 decision boundary. |
| JH-SYS-002 | Field Impression state/API support | Systems Engineer | blocked | recordImpression() and host route exist. No further scope work until JH-OWN-001 decides include/defer; keep entries game-local and interpretive. |
| JH-SYS-003 | HOME semantics and machine-owned game-dialog API contract | Systems Engineer | handoff-refresh-needed | Public openGameDialog/closeGameDialog exists in machine.js and is consumed by cabinet-host.mjs. Refresh Systems handoff and clarify any old compact-CRT fallback wording in the Systems integration guide. Do not edit Web-owned host or private openSystemPanel(). |
| JH-DES-001 | Game Designer handoff and implementation checklist | Game Designer | in-review | Current design documents five readiness prerequisites, separate cycle solution, fictional STEADY/THREE / REST outcomes and Return Channel CYCLE mapping. Exact candidate `a73e511`; unfamiliar-player comprehension remains open. |
| JH-DES-002 | Field Impression scope/design | Game Designer | blocked | Wait for JH-OWN-001. Only update approved design/checklist after an explicit include/defer decision. No implied approval. |
| JH-WEB-001 | Cabinet host, eight game-action controls and shared machine dialogs | Web Developer | in-review | Return Channel button_6 now runs CYCLE in the existing cabinet host. Exact-head Chromium #1668 passed M2 interaction, Pocket reward and HOME/re-entry at desktop/mobile emulation. Broader dialog/device/touch/screen-reader acceptance remains open. |
| JH-QA-001 | Exact-head regression and integrated browser/device QA | QA Engineer | owner-test-needed | QA #389: 121/121; Archive #1668: all stages passed; Chromium job `143831477384` passed wrong-state/CYCLE/reward/save-reentry flow and uploaded `jihanki-browser-qa-1668`. Remaining: physical device, screen reader, manual axe incomplete-check review and unfamiliar-player testing. |
| JH-QA-002 | QA workflow path filters | QA Engineer | accepted | qa-baseline and validate-archive include relevant docs/source/test paths. Keep accepted unless a new path-filter regression appears. |
| JH-QA-003 | QA evidence refresh and canonical handoffs | QA Engineer | in-review | QA report, non-spoiler playtest guide and QA handoff refreshed with exact candidate `a73e511`, QA #389, Archive #1668, Chromium artifact and manual acceptance boundaries. |
| JH-SND-001 | Shared machine-audio integration | Sound Designer | owner-test-needed | Source event vocabulary/host call sites agree. Refresh handoff against current source; audition scene profiles, accepted/rejected cues, mute and one-shot tail on an actual audio device. Coordinate QA call-count coverage. |
| JH-OWN-001 | Field Impression scope decision | Project owner | blocked | Explicitly decide whether the optional game-local Field Impression composer belongs in the frozen slice or is deferred. Its route/API exists; this is not a missing implementation task. |
| JH-OWN-002 | Independent browser/device acceptance | Project owner | owner-test-needed | Run the updated non-spoiler playtest guide against `a73e511` (or a later exact candidate); record participant hypothesis/explanation, browser/device details, touch/accessibility/audio observations and whether the game invites further exploration. |
| JH-OWN-003 | PR / release decision | Project owner | in-review | `game-design` is 114 ahead / 1 behind `main`; exact-head CI is green at `a73e511`, but player/device acceptance and divergence review remain before any release decision. No merge/deploy action taken. |

## Owner-correction tracking — JH-UI-001

The [original JH-UI-001 brief](../implementation/owner-correction-briefs/JH-UI-001_MACHINE_MODE_CRT_AND_CONTROL_INTEGRATION.md) is the single detailed resolution ledger. Do not create a duplicate defect list here.

| Correction roll-up | Current state | Required evidence / linked work |
| --- | --- | --- |
| JH-UI-001 C1 — HOME lifecycle | IN_PROGRESS | JH-WEB-001 / JH-QA-001: real browser HOME/Escape in both scenes/panels, transaction/maintenance guards, save preservation, reload and PHOTO re-entry. |
| JH-UI-001 C2 — round pictograms | IN_PROGRESS | JH-WEB-001 / JH-QA-001: Chromium found eight accessible names, desktop Tab/focus and mobile tap activation; bounds 36.38×34.92 px desktop / 27.07×25.99 px mobile. Still require icon-recognition, physical touch comfort and screen-reader evidence. |
| JH-UI-001 C3 — CRT visual parity | IN_PROGRESS | JH-WEB-001 / JH-QA-001: Chromium screenshots at 1440×960 and 390×844, no horizontal overflow and zero axe violations in tested views. Need owner visual review, other orientations/devices and remaining readability checks. |
| JH-UI-001 C4 — compact CRT and machine-window reuse | IN_PROGRESS | JH-SYS-003 / JH-WEB-001 / JH-QA-001: Pocket-details dialog passed axe and restored opener focus in desktop/mobile emulation. Notebook history and Save Tools dialogs, full focus trap/Tab/Escape, screen-reader and audio suppression remain open. |
| JH-UI-001 C5 — integrated acceptance | BLOCKED | Depends on C1–C4 acceptance and integrated browser/device evidence. |

No JH-UI-001 item is SOLVED or DEFERRED. A source file, code commit, documentation update or automated assertion alone does not solve a visible/UI correction. The accountable implementation lead updates evidence in the original brief; the Integration Coordinator maintains this roll-up.

## Task register and boundaries

| Task ID | Feature IDs / corrections | Accountable owner | Allowed paths / scope | Dependency | Acceptance evidence | Status |
| --- | --- | --- | --- | --- | --- | --- |
| JH-INT-001 | JH-FTR-001–019; JH-UI-001 C1–C5 | Integration Coordinator | Audit, reconciliation report, this Work Board and Feature Registry only; owner brief statuses unchanged; no specialist handoff edits. | Current `game-design` candidate `a73e511`; owner brief and exact CI. | M0/M1/M2 source/tests reconciled; 121/121 QA, Archive #1668 and desktop/mobile browser pass recorded; do not mark owner/UI correction solved from CI alone. | in-review |
| JH-SYS-001 | JH-FTR-013–014, JH-FTR-018 | Systems Engineer | Engine/state/save/schema/tests and docs/agents/handoffs/systems-engineer.md. | Current engine contract; JH-OWN-001 for visitor-note scope. | API/state/save/recovery/5-condition tests and exact SHA in Systems handoff. | handoff-refresh-needed |
| JH-SYS-002 | JH-FTR-018 | Systems Engineer | Existing recordImpression() and game-save domain; no new scope until owner decision. | JH-OWN-001. | If approved: bounded validation/persistence isolation tests; if deferred: explicit technical non-scope. | blocked |
| JH-SYS-003 | JH-FTR-010, JH-FTR-012; JH-UI-001 C1/C4 | Systems Engineer | Systems-owned machine API/source, JIHANKI_GAME_ENGINE_INTEGRATION.md and Systems handoff only; coordinate before changing machine API. | Public machine-owned API exists; coordinate Web before any API change. | Clarify HOME lifecycle and adapter close/return/focus/Tab/Escape/audio contract; remove stale fallback wording; refresh handoff. | handoff-refresh-needed |
| JH-DES-001 | JH-FTR-002–008, JH-FTR-013, JH-FTR-018 | Game Designer | Own canonical handoff and `docs/design/CABINET_FORECOURT_GAME_DESIGN.md`. | Current M2 runtime and JH-UI-001. | Five readiness prerequisites + separate cycle solution, fictional truth-layer, CYCLE mapping and exact-head evidence match source; unbriefed player explanation pending. | in-review |
| JH-DES-002 | JH-FTR-018 | Game Designer | Design proposal/checklist only after owner decision. | JH-OWN-001. | Explicit include/defer decision reflected consistently in approved design and handoff. | blocked |
| JH-WEB-001 | JH-FTR-001–012, JH-FTR-017; JH-UI-001 C1–C4 | Web Developer | Own active host/HTML/CSS and docs/agents/handoffs/web-developer.md; coordinate before machine-owned API changes. | Current `game-design` branch and Systems adapter contract. | CYCLE action and M2 desktop/mobile browser flow verified in #1668; remaining dialogs, touch ergonomics, screen-reader and physical acceptance remain open. | in-review |
| JH-QA-001 | JH-FTR-001–019; JH-UI-001 C1–C5 | QA Engineer | Own tests/workflows/browser-qa and browser artifacts. | Exact candidate `a73e511`; current source/design changes. | QA #389 121/121; Archive #1668 all integrity stages; Chromium job `143831477384` passes M2 and uploads artifact `15658559190`; physical/device/assistive/player gates remain. | owner-test-needed |
| JH-QA-002 | JH-FTR-001–019 | QA Engineer | .github/workflows/qa-baseline.yml and validate-archive.yml path filters. | None; relevant paths included. | Workflow runs trigger for assigned source/docs/test changes. | accepted |
| JH-QA-003 | JH-FTR-016; JH-UI-001 C1–C5 | QA Engineer | QA report, playtest guide and QA handoff only. | Current game-action map and exact runs #46983691955 / #46983691808. | Current M2 automated results, changed CYCLE action, artifact, non-spoiler player protocol and remaining limitations recorded in all three QA documents. | in-review |
| JH-SND-001 | JH-FTR-016 | Sound Designer | Own soundscape metadata, docs/sound/CABINET_FORECOURT_SOUND_DESIGN.md and Sound handoff. | Current host and Systems event vocabulary. | Source calls mapped; playback/mute audition and one-shot-tail disposition recorded with actual browser/device. | owner-test-needed |
| JH-OWN-001 | JH-FTR-018 | Project owner | Scope decision. | None. | Explicit include/defer decision; dependent design/QA documents align afterwards. | blocked |
| JH-OWN-002 | JH-FTR-001–017; JH-UI-001 C1–C5 | Project owner | Independent owner playtest; evidence goes in originating brief/QA guide. | M2 automated gate green and guide refreshed. | Uncoached participant explanation, physical/browser/device, accessibility and audio evidence; assess curiosity and reason to return. | owner-test-needed |
| JH-OWN-003 | JH-FTR-001–019 | Project owner | Release / PR decision. | Exact green CI, owner acceptance and divergence review. | Explicit owner approval for any future PR/merge/deployment. | in-review |

## Current CI evidence

- Exact source/test HEAD: `a73e51100bc29dc9e071e24ec30618351299b7f2` on `game-design`.
- QA baseline #389 / Actions `46983691955`: **121 tests; 121 passed; 0 failed**.
- Archive #1668 / Actions `46983691808`: **passed** syntax, sitemap/SEO, game/schema validation, full regression, generated-shell check, interface hierarchy, archive relationships/local assets and media manifest.
- Desktop/mobile Chromium job `143831477384` in #1668: **passed** the M2 wrong STEADY comparison, CYCLE selection, recorded result, Pocket reward, HOME/reload/PHOTO re-entry. Two viewports; runner reported no page errors or warnings. Artifact [`jihanki-browser-qa-1668`](https://github.com/ilyaminineli/jihanki-site/actions/runs/46983691808/artifacts/15658559190) / ID `15658559190`.
- The automated candidate has not been validated by an unfamiliar human player. The updated guide asks for a non-leading hypothesis and explanation; no solution hint should be given.
- No physical-device ergonomics, real screen-reader/assistive-technology, actual speaker-output or owner acceptance is claimed. Review any axe incomplete checks in the artifact manually.
- Historical QA #46956603664 and Archive #46956603734 failures are retained as historical evidence only; they are not the current exact-head status.

Do not use failed legacy assertions to revert the five-condition quest or public machine-dialog adapter.

## Git discipline

- All repository writes remain on game-design.
- Verify the current remote HEAD before each commit/push. If it moves, preserve the newer work and re-audit before proceeding.
- Do not create an integration, agent, feature, task or PR branch.
- Do not write to main or another branch.
- Never force-push, reset, amend, rebase, rewrite history or delete another agent's work.
- Do not merge or deploy without owner approval.
- A common branch does not mean a merge or release has occurred.
