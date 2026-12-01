# Implementation Documentation

This directory holds implementation contracts, cross-role integration reports and historical engineering records.

- [Game Engine / Machine Integration](JIHANKI_GAME_ENGINE_INTEGRATION.md) — engine API and machine-host contract.
- [Historical first pass](archive/CABINET_FORECOURT_IMPLEMENTATION_HISTORICAL.md) — superseded standalone-page implementation record.

- [Owner-Correction Briefs](owner-correction-briefs/README.md) — owner-approved cross-cutting implementation briefs and corrective milestones.

Cross-agent reconciliation outputs belong here:

- [Integration Audit](INTEGRATION_AUDIT.md) — current cross-agent source inventory, controls, contradictions and verification state.
- [Integration Reconciliation Report](INTEGRATION_RECONCILIATION_REPORT.md) — current coordinator changes, task ownership and remaining release gates.

The authoritative feature inventory and task state live under `docs/agents/FEATURE_REGISTRY.md` and `docs/agents/WORK_BOARD.md`, not in a second implementation-only registry.

## Owner-correction workflow

The [Owner-Correction Briefs](owner-correction-briefs/README.md) folder is the canonical collection of project-owner corrections, observed bugs, incorrect UI/design findings and required implementation changes. Read its index before every new or resumed task, then inspect the full briefs relevant to the assigned scope. A relevant brief is an actionable owner requirement and supersedes older conflicting wording in project/design documents, integration contracts, test expectations and agent handoffs.

Every task brief and specialist handoff must name the relevant correction brief IDs and the unresolved items it addresses. The Integration Coordinator links them to Work Board tasks and keeps the folder index aligned. Track each item in its original brief as OPEN, IN_PROGRESS, BLOCKED, SOLVED or DEFERRED. SOLVED requires the actual requested change plus acceptance evidence at an exact commit SHA; visual/UI corrections also require representative real-browser checks. A commit or documentation edit alone is not proof. The overall brief becomes SOLVED only when every required item is solved and evidence is recorded. Deferred items are not solved.
