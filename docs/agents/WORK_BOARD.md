# JIHANKI — Agent Work Board

**Purpose:** Track ownership, status, dependencies and acceptance for work performed by specialist agents.
**Board owner:** Integration Coordinator.
**Specialist agents:** Do not edit this shared board directly. Update your own handoff in `docs/agents/handoffs/`; the coordinator reconciles it here.
**Current branch at board creation:** `docs/art-game-direction-and-milestones`
**Snapshot note:** The initial statuses below are based on the latest available branch handoffs and QA documents. The coordinator must re-check the actual branch HEAD and update these statuses before treating them as current.

## Status vocabulary

- `proposed` — suggested, not approved.
- `ready` — task brief and dependencies are approved.
- `in-progress` — owned work is underway.
- `blocked` — progress depends on an unresolved external item.
- `handoff-refresh-needed` — implementation/design exists, but the persistent role handoff is missing or stale.
- `owner-test-needed` — specialist/automated work is complete enough for the owner's manual verification.
- `in-review` — integration evidence is assembled and awaiting review.
- `accepted` — acceptance criteria and evidence are complete.
- `deferred` — explicitly postponed by the project owner.
- `rejected` — explicitly declined or superseded.

## Current integration snapshot

| Task ID | Area | Accountable owner | Initial status | Evidence / next action |
|---|---|---|---|---|
| JH-INT-001 | Cross-agent reconciliation and registry population | Integration Coordinator | ready | Compare source, design, QA and handoffs; populate the Feature Registry and reconciliation report. |
| JH-SYS-001 | Systems role handoff | Systems Engineer | handoff-refresh-needed | No dedicated Systems Engineer handoff was present in the inspected tree. Reconcile against the engine integration document and create a factual handoff. |
| JH-DES-001 | Game Designer handoff | Game Designer | handoff-refresh-needed | The prior design handoff is retained under reports; refresh the canonical handoff against current HTML, host mappings and QA evidence. |
| JH-WEB-001 | Machine-host interface verification | Web Developer | owner-test-needed | Source implementation and action-bank QA coverage are documented; visual, touch, keyboard and real-browser checks remain. |
| JH-QA-001 | Integrated browser/device QA | QA Engineer | owner-test-needed | Automated baseline is reported as 82/82 at the tested commit; run/record current-head and manual verification separately. |
| JH-SND-001 | Shared audio verification | Sound Designer | owner-test-needed | Source mapping is documented; audible playback, mute behaviour and optional audio audition remain to be verified. |

## Task register

Add one row per approved task. Never use a vague task such as “finish the game”; split it into independently verifiable outcomes.

| Task ID | Feature IDs | Role / owner | Scope | Allowed paths | Dependencies | Acceptance evidence | Status |
|---|---|---|---|---|---|---|---|
| — | — | — | No additional task registered | — | — | — | — |

## Operating rules

1. Every implementation task must have a unique task ID and an accountable owner.
2. Every new or changed visitor-facing feature must have a stable Feature ID in the Feature Registry.
3. A specialist may propose a feature but must not silently add it to the approved scope.
4. Specialists update only their own handoff and owned files. The Integration Coordinator updates this board and the central Feature Registry.
5. Record the exact base SHA, resulting commit SHA, changed paths, tests actually run and any unavailable verification.
6. A task is not accepted because a commit exists. Acceptance requires the agreed evidence and an up-to-date handoff.
7. Do not mark an item complete when it is only documented, hidden without a documented access route, or unverified in the relevant environment.
8. The project owner controls merge, release and deployment decisions.
