# JIHANKI — Agent Work Board

**Purpose:** Track specialist ownership, status, dependencies and acceptance evidence.  
**Board owner:** Integration Coordinator. Specialists must update their own canonical handoff, not this shared board.  
**Current shared branch:** `docs/art-game-direction-and-milestones`  
**Audit base HEAD:** `6351ac3b698881cdab27f07db47f70256946dbc2`  
**Coordinator documentation commit:** `3bf36b6dd52540d31b8bc9bab43762420c5e8cc3` (atomic audit/registry/board/index update).  
**PR #18:** open / draft / unmerged.  
**Snapshot:** 1 December 2026, after remote source audit.

## Status vocabulary

- `proposed` — suggested, not approved.
- `ready` — brief and dependencies approved.
- `in-progress` — owned work underway.
- `blocked` — depends on an owner decision or missing dependency.
- `handoff-refresh-needed` — role handoff missing, placeholder or stale.
- `owner-test-needed` — source work exists; independent owner/browser/device verification remains.
- `in-review` — evidence assembled; awaiting review.
- `accepted` — acceptance criteria and evidence complete.
- `deferred` — explicitly postponed by owner.
- `rejected` — explicitly declined or superseded.

## Current integration snapshot

| Task ID | Area | Owner | Status | Evidence / next action |
| --- | --- | --- | --- | --- |
| JH-INT-001 | Cross-agent reconciliation, audit and registry | Integration Coordinator | in-review | Audit and canonical Feature Registry populated from source. Owner review required for Field Impression, stale PR body and release decision. |
| JH-SYS-001 | Systems canonical handoff | Systems Engineer | handoff-refresh-needed | Handoff exists but is a placeholder. Document active engine API, state, save/recovery, tests and exact commits. |
| JH-SYS-002 | Field Impression state/API support | Systems Engineer | blocked | Active host/API has no visitor free-text route. Wait for owner + Designer implement/defer decision; if approved, design game-save-only API and isolation tests. |
| JH-DES-001 | Game Designer handoff and implementation checklist | Game Designer | handoff-refresh-needed | Canonical handoff is a placeholder; older report is in `docs/agents/reports/game-designer/`. Correct bank status using HTML/CSS/host/test evidence. |
| JH-DES-002 | Field Impression scope and acceptance | Game Designer | blocked | Recommend implement/defer to owner; update design/checklist only after decision. |
| JH-WEB-001 | Cabinet host and physical action-bank owner test | Web Developer | owner-test-needed | Source bank/host exists; browser/device verification remains for controls, CRT navigation, focus, keyboard/touch, responsive layout and arbitration. Update own handoff with evidence. |
| JH-QA-001 | Current-head automation and integrated browser/device QA | QA Engineer | owner-test-needed | Prior report records 82/82 at `af3b46a`; no current-head run was confirmed in this audit. Run on latest branch and keep browser claims distinct. |
| JH-QA-002 | QA workflow doc-path filters | QA Engineer | ready | `qa-baseline.yml` still names old flat doc paths; align with current canonical folders so docs-only changes trigger QA baseline. |
| JH-SND-001 | Shared-audio documentation reconciliation | Sound Designer | handoff-refresh-needed | Current host emits one `button` cue after accepted flagged `operate`; Sound handoff and sound JSON say cue is missing. Refresh own doc/handoff/map. |
| JH-OWN-001 | Field Impression scope decision | Project owner | blocked | Decide implement within this slice or formally defer. |
| JH-OWN-002 | Independent browser/device acceptance | Project owner | owner-test-needed | Use `docs/qa/CABINET_FORECOURT_PLAYTEST_GUIDE.md`; cover both scenes, physical banks, machine controls, persistence, audio, responsive layout and accessibility. |


## Owner-approved corrective implementation round — JH-UI-001

**Authority:** [JH-UI-001 Machine Mode, HOME Lifecycle and CRT Integration](../implementation/owner-correction-briefs/JH-UI-001_MACHINE_MODE_CRT_AND_CONTROL_INTEGRATION.md). This brief supersedes any earlier instruction that physical HOME returns to the game's Forecourt/start scene.

| Task ID | Area | Accountable role | Status | Dependencies / acceptance |
| --- | --- | --- | --- | --- |
| JH-UI-001 | Game-mode lifecycle and HOME exit to JIHANKI main home | Web Developer | ready | Reuse JIHANKI_MACHINE.exitGameMode(); preserve game save; distinguish HOME from BACK TO TRACE; test transaction and maintenance guards. |
| JH-UI-002 | Icon-only round game controls | Web Developer | ready | Game Designer supplies consistent pictogram mapping; overlays stay transparent and use the existing measured positions; full action names stay accessible. |
| JH-UI-003 | CRT visual parity and compact scene/panel layout | Web Developer | ready | Reuse existing --jhk-color-* / --jhk-font-* tokens; remove independent green theme; fit scene and controls to real CRT. |
| JH-UI-004 | Reuse and allocate existing machine modules/windows | Web Developer | ready | Game Designer and Systems Engineer confirm context/state boundaries; reuse #artifact, openSystemPanel(), openItem() and existing module owners. |
| JH-UI-005 | Integrated browser/device verification | QA Engineer | blocked | Depends on JH-UI-001–004; run exact-head automation and manual viewport/device, HOME/re-entry, archive, modal, keyboard, touch and audio tests. |

These tasks are assigned on the one shared branch only. The Integration Coordinator owns subsequent board/registry reconciliation; specialists update their own handoffs.

## Task register

| Task ID | Feature IDs | Owner | Scope / allowed paths | Dependency | Acceptance evidence | Status |
| --- | --- | --- | --- | --- | --- | --- |
| JH-INT-001 | JH-FTR-001–019 | Integration Coordinator | Reconcile runtime/design/QA/handoffs; maintain `INTEGRATION_AUDIT.md`, `INTEGRATION_RECONCILIATION_REPORT.md`, this board and `FEATURE_REGISTRY.md`. | Current shared branch and canonical docs | Remote inventory, branch comparison, control audit, source evidence, role boundaries preserved; no merge/deploy. | in-review |
| JH-SYS-001 | JH-FTR-013–014, JH-FTR-018 | Systems Engineer | Refresh only `docs/agents/handoffs/systems-engineer.md`; Systems-owned engine files only by separate task. | Current source; Field Impression owner decision | API/state/save/recovery/test contract, known limits and exact commit SHAs. | handoff-refresh-needed |
| JH-SYS-002 | JH-FTR-018 | Systems Engineer | If approved, add bounded visitor-note mutation to game-owned state/save domain; otherwise document technical deferral. | JH-OWN-001 + Game Designer specification | Validation, length limits, truth layer, save/import/export/reset/recovery and no archive mutation tests. | blocked |
| JH-DES-001 | JH-FTR-002–008, JH-FTR-013, JH-FTR-018 | Game Designer | Refresh own handoff and `docs/design/CABINET_FORECOURT_GAME_DESIGN.md`. | Current source inventory | Accurate visitor access paths, scene/control semantics, truth layers, bank status and Field Impression status. | handoff-refresh-needed |
| JH-DES-002 | JH-FTR-018 | Game Designer | Propose Field Impression implement/defer; update approved design after owner decision. | JH-OWN-001 | Explicit decision consistently reflected in design and registry. | blocked |
| JH-WEB-001 | JH-FTR-001–012, JH-FTR-017 | Web Developer | Browser/device test cabinet host, both physical banks, CRT routes and arbitration; refresh own handoff. | Latest branch; Field Impression decision if in scope | Device/viewport, controls tested, failures, reproduction notes and evidence captured. | owner-test-needed |
| JH-QA-001 | JH-FTR-001–019 | QA Engineer | Rerun tests/validators on latest branch and complete manual matrix; refresh own QA records. | Latest shared HEAD; agreed Field Impression scope | Exact tested SHA, workflow IDs/results, coverage, browser/device limitations. | owner-test-needed |
| JH-QA-002 | JH-FTR-001–019 | QA Engineer | Update `.github/workflows/qa-baseline.yml` path filters for moved docs. | Review intended path scope with owner/coordinator | Filters cover current doc paths; suitable CI evidence. | ready |
| JH-SND-001 | JH-FTR-016 | Sound Designer | Refresh own handoff, `docs/sound/CABINET_FORECOURT_SOUND_DESIGN.md` and `data/game-soundscape.json`. | Current `cabinet-host.mjs` | Accepted flagged `operate` produces exactly one shared `JIHANKI_AUDIO.sfx("button")`; no duplicate; shared mute documented; playback remains unverified. | handoff-refresh-needed |
| JH-OWN-001 | JH-FTR-018 | Project owner | Decide whether visitor-authored Field Impression is part of this vertical slice or deferred. | None | Explicit implement/defer decision reflected in design/board/registry. | blocked |
| JH-OWN-002 | JH-FTR-001–017 | Project owner | Perform independent browser/device acceptance using playtest guide. | Latest branch; JH-OWN-001 where applicable | Recorded manual checklist, device/viewport, failures and owner acceptance decision. | owner-test-needed |

## Owner-correction brief tracking

The [owner-correction briefs index](../implementation/owner-correction-briefs/README.md) is a required research source for every new or resumed task. Before a task is assigned, inspect all relevant briefs and link their IDs plus unresolved correction item IDs in the Work Board task row or its linked brief. Do not create duplicate correction trackers. Individual correction states and evidence stay in the originating brief's resolution ledger; the Integration Coordinator keeps the index and this board consistent. A correction is SOLVED only after implementation and acceptance evidence at an exact commit SHA; visible/UI corrections also require relevant browser/device verification. A commit, passing unit test or documentation edit alone is not enough. Deferred items are not solved.

## Operating rules

1. Every implementation task has a unique ID and one accountable owner.
2. Every visitor-facing feature has a stable Feature ID in the canonical registry.
3. A specialist proposal is not approved scope until the owner accepts it.
4. Specialists update only their own handoffs and owned implementation paths. The Integration Coordinator updates this board and the shared registry.
5. Record exact base SHA, resulting commit SHA, changed paths, tests actually run and unavailable verification in the responsible handoff.
6. A task is not accepted because a commit exists; acceptance requires agreed evidence and a current handoff.
7. Never mark designed-only, inaccessible or unverified features as done.
8. The owner controls merge, release and deployment.
9. Preserve branch history and other agents' work. No force-push, reset, history rewrite, merge or deployment without owner approval.
