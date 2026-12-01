# JIHANKI — Integration Reconciliation Report

**Date:** 1 December 2026  
**Branch:** `docs/art-game-direction-and-milestones`  
**Audit base HEAD:** `6351ac3b698881cdab27f07db47f70256946dbc2`  
**Coordinator documentation commit:** `3bf36b6dd52540d31b8bc9bab43762420c5e8cc3` (atomic audit/registry/board/index update).  
**PR #18:** open / draft / unmerged.

## 1. Outcome

Cross-agent source reconciliation is complete. The current branch implements the original machine-host architecture at source level. The primary work is no longer “build a second game and migrate it”; it is to close the remaining design/runtime gap, refresh contradictory specialist documentation and complete real browser/device testing.

The active visitor flow stays in `index.html` and renders scenes inside `#screen-content`. The additional eight-button bank exists in HTML/CSS and is scene-mapped. The original archive selectors and machine controls retain their distinct roles.

## 2. Reconciled findings

| Area | Finding | Coordinator disposition |
| --- | --- | --- |
| Architecture | Runtime is in-cabinet; `game.html` redirects to `index.html`. | Recorded current source and corrected branch-level status; no runtime change. |
| Archive selectors | Eight original selectors retain category IDs/handlers. | Added IDs, labels, positions, visitor paths and owners to audit/registry. |
| Physical game buttons | Eight real buttons exist at supplied positions and are mapped by scene. | Added DOM IDs, data identities, coordinates, labels, visibility, dispatch and test evidence. |
| Geometry file | `css/layout/jihanki_layout.css` is a measurement export. | Clarified that active HTML and `css/game-action-buttons.css` create the live controls. |
| Game scenes/quest | Forecourt, Return Channel, Carbon Slip and optional Three Marks exist in world/engine data. | Recorded actual scene/hotspot/object/quest path; Listen is a text-equivalent action, not proof of audible playback. |
| Machine controls | COIN remains archive credit; HOME preserves game progress; MEMORY / PICK UP arbitrates game/archive/service. | Documented actual handlers and manual regression cases. |
| Persistence | Game save keys are separate from archive transactions and collections. | Recorded local keys and export/import/reset route. |
| Audio | Current host emits accepted-operation cue; Sound documents still say it is missing. | Recorded contradiction and assigned Sound Designer refresh; did not overwrite Sound-owned files. |
| Field Impression | Design includes visitor-authored notes; active host/API do not. | Marked designed-only and presented implement/defer options; no scope decision invented. |
| Handoffs | Systems and Game Designer handoffs exist but are placeholders; other role files exist with differing freshness. | Updated Work Board to match actual file state and assign role-owned follow-ups. |
| Prompt | Latest commit adds the single-agent Lead Implementation prompt, consistent with contract and shared-file ownership. | Preserved; no prompt edits. |
| PR / branch | PR body is stale; branch is 176 ahead and 2 behind main. | Recorded; no merge, deployment, reset or force-push. |

## 3. Coordinator-owned documents

**Created**
- `docs/implementation/INTEGRATION_AUDIT.md` — source inventory, control/geometry audit, discrepancies, verification boundary and owner test list.
- `docs/implementation/INTEGRATION_RECONCILIATION_REPORT.md` — this record.

**Updated**
- `docs/agents/FEATURE_REGISTRY.md` — canonical registry populated with stable IDs and real visitor access routes.
- `docs/agents/WORK_BOARD.md` — statuses, owners, task IDs, dependencies and acceptance evidence.
- `docs/README.md` — index links for the audit and reconciliation report.

No second registry was created. Documentation root remains controlled by `docs/README.md`.

## 4. Specialist handoff disposition

No specialist handoff was rewritten by the Integration Coordinator.

| Role | Handoff state at audit | Required action |
| --- | --- | --- |
| Systems Engineer | `docs/agents/handoffs/systems-engineer.md` is a refresh placeholder. | Replace with active engine API/state/save/recovery/test evidence and exact commits; cooperate on Field Impression only after owner decision. |
| Game Designer | `docs/agents/handoffs/game-designer.md` is a refresh placeholder; older report is retained under `docs/agents/reports/game-designer/`. | Refresh current handoff, correct outdated action-bank checklist, resolve Field Impression scope with owner. |
| Web Developer | Persistent handoff exists and records in-cabinet host/action bank; its source revision predates the latest doc-only commits. | Complete browser/device/accessibility playtest and add evidence to own handoff. |
| Sound Designer | Persistent handoff exists but cooling-switch cue statement is stale. | Reconcile own handoff, sound design doc and `data/game-soundscape.json` with current host source. |
| QA Engineer | Persistent handoff/report has prior automated evidence and outstanding manual checks. | Record latest-head CI run, adjust relocated-document path filters if approved, keep browser/device limits explicit. |

Specialists update their own handoffs only. The shared Work Board and Feature Registry remain Integration Coordinator-owned.

## 5. Verification boundary

### Source-confirmed at audit base HEAD

- Canonical HTML contains the original cabinet/CRT and both physical control banks.
- `game.html` is a redirect-only compatibility page.
- Host mounts game view inside `#screen-content`.
- Game bank is hidden/disabled outside valid game CRT states, during maintenance and while archive artifact is open.
- Game buttons dispatch to existing panels/hotspots and update accessible labels.
- Original archive selectors preserve their handlers.
- COIN/HOME/MEMORY retain machine ownership and arbitration.
- `js/game-engine.js` exposes the active public engine; host calls its action/save API.
- Game save keys are separate from archive data.
- Accepted flagged machine-operation cue exists in current host source.

### Previously reported automated evidence

- QA baseline #93 / ID `46687387310`: 82 passed, 0 failed, 0 TODO, 0 skipped at `af3b46a614ac9ac678dbfa15b7cc59f897268c35`.
- Archive validation results through run #1316 are recorded by QA for later report/handoff revisions.
- Relevant suites: `tests/machine-host-architecture.test.mjs`, `tests/game-action-bank-handoff.test.mjs`, game engine/save tests and `tests/soundscape-handoff.test.mjs`.

These are prior QA-reported results. No current-head CI record was returned during this audit. No local test run or browser session was performed.

### Not performed

No local working-tree inspection, real-browser pass, mobile/tablet test, screen-reader session, audible playback audition, storage quota/recovery device check or unfamiliar-player session was performed by the Coordinator.

## 6. Remaining gates

1. Owner decides implement versus defer for visitor-authored Field Impression.
2. Systems and Game Designer refresh their own handoffs; if approved in scope, Systems defines a game-save-only API and Web adds the CRT input.
3. Sound Designer reconciles the cooling-switch cue mapping.
4. QA reruns automated suites at latest branch head and records current workflow evidence.
5. Web/QA/project owner perform the actual browser/device manual pass.
6. Update PR #18 body so it no longer describes the in-cabinet migration as unfinished; retain draft and owner-controlled merge.
7. Review branch divergence before any merge.

## 7. Git / release discipline

- Target branch: `docs/art-game-direction-and-milestones`; audit base `6351ac3b698881cdab27f07db47f70256946dbc2`.
- `main` at comparison: `f6240a8671d7686c748a72ff97f07adca118bcf1`.
- Merge base: `8ed738815a41ba95844981a0278a16f7e27a49b2`.
- Comparison: 176 commits ahead / 2 behind; diverged.
- PR #18 remains open/draft.
- No changes to `main`, force-push, reset, history rewrite, merge or deployment by this audit.

**Coordinator recommendation: READY FOR REVIEW AFTER IDENTIFIED FIXES.** Source integration is present; owner decision, specialist refreshes and real browser/device verification remain release gates.


## Owner-correction briefs — current owner decisions and verification

Before using this document as the basis for a new task, implementation, design revision or QA pass, read the [Owner-Correction Briefs index](../implementation/owner-correction-briefs/README.md) and inspect every relevant brief. These briefs collect explicit owner findings from review of the integrated application, including bugs, incorrect UI/design, confusing interactions and implementation suggestions. A relevant brief supersedes conflicting older instructions or assumptions in this document. Record related brief/item IDs in the task and handoff. Track resolution in the original brief; mark an item SOLVED only after the requested change is actually implemented and verified at an exact commit SHA. For UI/interaction changes, include representative real-browser/device evidence. Do not mark a defect solved from documentation edits or automated tests alone.
