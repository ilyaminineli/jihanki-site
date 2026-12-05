# JIHANKI Documentation Index

This directory is organised by the purpose of each document. **Keep the documentation root limited to this index.** Put new specifications, reports, prompts and handoffs in the matching folder below.

## Project foundations

- [Art Game Design Bible](project/JIHANKI_ART_GAME_DESIGN_BIBLE.md) — foundational creative and production specification.
- [Artistic Direction](project/ART_GAME_DIRECTION.md) — current project-specific artistic decisions.
- [Machine World Model](project/MACHINE_WORLD_MODEL.md) — the vending machine as the world and its internal ontology.
- [Machine Integration Contract](project/JIHANKI_MACHINE_INTEGRATION_CONTRACT.md) — binding application architecture.
- [Development Milestones](project/DEVELOPMENT_MILESTONES.md) — staged roadmap and acceptance criteria.
- [Experience Terminology](project/EXPERIENCE_TERMINOLOGY.md) — shared vocabulary.

## Approved development design

- [Stabilization, Gameplay Improvement and World Expansion](superpowers/specs/2026-12-04-jihanki-game-stabilization-validation-expansion-design.md) — A → B → C milestone design, exact-head baseline, stage gates and implementation constraints.
- [Stabilization Implementation Plan](superpowers/plans/2026-12-04-jihanki-stabilization-validation-expansion.md) — task-level execution plan for repair/verification, existing-game evaluation, evidence-led improvements and individually approved mechanics.

- [M10 — Modular Archive Data Architecture](superpowers/specs/2026-12-05-modular-archive-data-architecture-design.md) — modular document/event storage, editorial sidecars, search indexing and lazy retrieval.
- [M10 Implementation Plan](superpowers/plans/2026-12-05-modular-archive-data-architecture.md) — completed test-first migration sequence and acceptance gates.
- [Living Archive Experience and System Architecture](superpowers/specs/2026-12-05-jihanki-living-archive-design.md) — current strategic specification for the living archive-machine direction.
- [Living Archive Reinvention Plan](superpowers/plans/2026-12-05-jihanki-living-archive-plan.md) — M11–M17 execution sequence; planning only until each task is approved.

## Design and research

- [Living Archive and Systemic Experience Research — 5 December 2026](design/research/2026-12-05-JIHANKI-LIVING-ARCHIVE-REINVENTION-RESEARCH.md) — repository-specific design research for a coherent, systemic, human-readable archive-machine; source review, not human playtest evidence.
- [Archive-Driven Gameplay Vision](../ARCHIVE_DRIVEN_GAMEPLAY_VISION.md) — retained archive relationship/evidence principles; its former overall game loop is refined by the Living Archive direction.
- [Archive-Driven Gameplay Execution Plan](../ARCHIVE_DRIVEN_GAMEPLAY_EXECUTION_PLAN.md) — historical Three Marks / Memory Weave implementation snapshot, not the forward roadmap.

- [AI-assisted Source-based Cognitive Walkthrough — 4 December 2026](design/research/2026-12-04-AI-COGNITIVE-WALKTHROUGH.md) — supplemental implementation/source review; candidate friction hypotheses for B1, not a human playtest.

- [Cabinet Forecourt Game Design](design/CABINET_FORECOURT_GAME_DESIGN.md) — current vertical-slice design and control mapping.
- [Gameplay Direction and Binding Decisions](design/JIHANKI_GAMEPLAY_DIRECTION.md) — owner-approved direction, Three Marks rework, interaction grammar and playtest gates.
- [Mechanic Design Template](design/templates/ART_GAME_MECHANIC_DESIGN_TEMPLATE.md) — template for proposing new mechanics.
- [Liminal Art Game Reference Study](design/research/LIMINAL_ART_GAME_REFERENCE_STUDY.md) — research and design references.

## Implementation and verification

- [Game Engine / Machine Integration](implementation/JIHANKI_GAME_ENGINE_INTEGRATION.md) — public engine contract and machine-host integration.
- [Integration Audit](implementation/INTEGRATION_AUDIT.md) — cross-agent feature inventory, control/geometry audit and release blockers.
- [Front-End Ownership Map](implementation/FRONTEND_OWNERSHIP_MAP.md) — CSS/JavaScript responsibilities, service-worker ownership and staged machine.js extraction plan.
- [Integration Reconciliation Report](implementation/INTEGRATION_RECONCILIATION_REPORT.md) — coordinator change record and remaining acceptance gates.
- [Owner-Correction Briefs](implementation/owner-correction-briefs/README.md) — mandatory pre-task research source for owner-approved corrections, UI findings and implementation acceptance; review relevant briefs before every new or resumed task.
- [Historical first implementation](implementation/archive/CABINET_FORECOURT_IMPLEMENTATION_HISTORICAL.md) — retained record of the superseded standalone-page first pass; not an architecture guide.
- [QA Report](qa/CABINET_FORECOURT_QA_REPORT.md) — automated evidence, known defects and verification boundary.
- [Playtest Guide](qa/CABINET_FORECOURT_PLAYTEST_GUIDE.md) — owner and collaborator manual test protocol.
- [Sound Design](sound/CABINET_FORECOURT_SOUND_DESIGN.md) — source provenance, cue mapping and shared-audio contract.
- [Field-recording Provenance](sound/RECORDING_PROVENANCE.md) — owner-corrected locations, source confidence and listening notes for the archive recordings.

## Authoring and content maintenance

- [Authoring Guide](authoring/README.md) — current source-of-truth map, safe editing workflow and future experience-profile direction.
- [Editing Archive Entities](authoring/EDITING_ARCHIVE_ENTITIES.md) — practical record/document/relationship editing and validation guide.
- [Experience Profile Authoring Template](authoring/EXPERIENCE_PROFILE_TEMPLATE.md) — proposal template for M13; not an active runtime schema.

## Editorial and archive research

- [Editorial Language Audit](editorial/EDITORIAL_LANGUAGE_AUDIT.md)
- [Archive Information Completion Interview Prompt](editorial/ARCHIVE_INFORMATION_COMPLETION_INTERVIEW_PROMPT.md)
- [Archive Relationship Discovery Prompt](editorial/ARCHIVE_RELATIONSHIP_DISCOVERY_PROMPT.md)

## Agent coordination

- [Agent Delegation Guide](agents/AGENT_DELEGATION_GUIDE.md) — roles, boundaries and collaboration process.
- [Work Board](agents/WORK_BOARD.md) — task ownership, state and dependencies. Maintained by the Integration Coordinator.
- [Feature Registry](agents/FEATURE_REGISTRY.md) — the canonical inventory of designed, implemented and verified features. Maintained by the Integration Coordinator.
- [Agent Task Brief Template](agents/templates/AGENT_TASK_BRIEF_TEMPLATE.md)
- [Agent Prompts](agents/prompts/) — role, round and coordinator prompts.
- [Agent Handoffs](agents/handoffs/) — one persistent current handoff per specialist.
- [Agent Reports](agents/reports/) — dated or round-specific historical handoffs and reports.

## Required working pipeline

1. Before creating or resuming a task, the owner/coordinator reads `implementation/owner-correction-briefs/README.md` and every relevant brief; record the related brief IDs and unresolved correction items in the task brief. Then create the task brief with a unique task ID, feature IDs, accountable role, allowed paths, dependencies and acceptance criteria.
2. The Integration Coordinator registers the task on the Work Board before specialist work starts.
3. Each specialist reads the current Feature Registry and their own handoff, then works only within the assigned boundary.
4. Every specialist updates their own handoff with changed paths, implementation state, visitor access path (or explicitly “not player-facing”), verification and unresolved dependencies.
5. The Integration Coordinator audits the actual branch, reconciles the evidence, and alone updates the Work Board and Feature Registry.
6. QA verifies the integrated result and each applicable owner-correction item. Mark a correction SOLVED only with implementation evidence at an exact commit SHA and relevant automated plus browser/device verification; documentation-only edits do not solve runtime/UI defects. “Designed”, “implemented”, “integrated”, “discoverable” and “verified” remain separate claims.
7. The project owner decides whether to merge and deploy.

Do not create new documents directly in this directory root. Do not create a second feature register or task board. See the [Agent Delegation Guide](agents/AGENT_DELEGATION_GUIDE.md) for the full protocol.
