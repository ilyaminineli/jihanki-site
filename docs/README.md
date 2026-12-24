# JIHANKI Documentation Index

This directory is organised by the purpose of each document. **Keep the documentation root limited to this index.** Put new specifications, reports, prompts and handoffs in the matching folder below.

## Project foundations

- [Art Game Design Bible](project/JIHANKI_ART_GAME_DESIGN_BIBLE.md) — foundational creative and production specification.
- [Artistic Direction](project/ART_GAME_DIRECTION.md) — current project-specific artistic decisions.
- [Machine World Model](project/MACHINE_WORLD_MODEL.md) — the vending machine as the world and its internal ontology.
- [Machine Integration Contract](project/JIHANKI_MACHINE_INTEGRATION_CONTRACT.md) — binding application architecture.
- [Development Milestones](project/DEVELOPMENT_MILESTONES.md) — staged roadmap and acceptance criteria.
- [Experience Terminology](project/EXPERIENCE_TERMINOLOGY.md) — shared vocabulary.

## Current development design

- [Main Development Milestones — M11–M17](project/DEVELOPMENT_MILESTONES.md) — authoritative archive-first roadmap, dependency order and acceptance criteria.
- [Archive-to-Immersive-Sim Architecture](superpowers/specs/2026-12-07-jihanki-archive-to-immersive-sim-architecture.md) — current data, provenance, event/day/place/route and immersive-sim architecture.
- [M12 Event, Day, Place and Route Architecture Contract](implementation/M12_EVENT_DAY_PLACE_ROUTE_CONTRACT.md) — approved target schemas and invariants for place identity, evidence, dates, day/event cardinality and route geometry; migration remains gated.
- [M12 Uno-Misaki Tunnel Place Pilot](implementation/M12_PLACE_PILOT_UNO_MISAKI.md) — owner-approved place assignment and read-only geography projection parity checkpoint.
- [M12 Legacy-Name Coverage Census](implementation/M12_EVENT_DAY_PLACE_ROUTE_ACCEPTANCE.md#12-legacy-name-coverage-census--24-december-2026) — read-only inventory of unresolved event/place-link/route labels against the stable place registry.
- [Archive-first Event and Catalogue Execution Plan](superpowers/plans/2026-12-07-jihanki-archive-authoring-and-modularisation-plan.md) — active execution sequence for M11–M17.
- [M10 — Modular Archive Data Architecture](superpowers/specs/2026-12-05-modular-archive-data-architecture-design.md) — completed document/event storage and lazy retrieval architecture.
- [M10 Implementation Plan](superpowers/plans/2026-12-05-modular-archive-data-architecture.md) — completed migration record.
- [EXIF Geolocation Export Review](PHOTO_GEOLOCATION_EXPORT_REVIEW_2026-12-07.md) — five-export inventory, candidate clusters, per-photo cross-match and owner confirmation questions.
- [Japan Photo Location, Chronology and Folder Reconciliation](PHOTO_LOCATION_RECONCILIATION_2026-12-07.md) — current photo catalogue/folder work and unresolved location list.
- [Living Archive Experience and System Architecture — 5 December](superpowers/specs/2026-12-05-jihanki-living-archive-design.md) — earlier design research/specification; reference context only where it does not conflict with the 7 December architecture.
- [Living Archive Reinvention Plan — 5 December](superpowers/plans/2026-12-05-jihanki-living-archive-plan.md) — historical planning snapshot; superseded as the active M11–M17 task sequence by the 7 December main milestones and execution plan.
- [M11 Physical-Control Comprehension Design](superpowers/specs/2026-12-06-jihanki-physical-control-comprehension-design.md) — existing M11 human-study protocol, still an open acceptance gate.
- [M11 Physical-Control Study Implementation Plan](superpowers/plans/2026-12-06-jihanki-physical-control-comprehension-plan.md) — documentation preparation, QA reconciliation and later human-study acceptance gate.

## Design and research

- [Living Archive and Systemic Experience Research — 5 December 2026](design/research/2026-12-05-JIHANKI-LIVING-ARCHIVE-REINVENTION-RESEARCH.md) — repository-specific design research for a coherent, systemic, human-readable archive-machine; source review, not human playtest evidence.
- [M11 Uncoached Visitor Evaluation](design/research/2026-12-05-JIHANKI-M11-UNCOACHED-VISITOR-EVALUATION.md) — primary whole-cabinet, moderator-only qualitative evaluation; prepared but not yet run.
- [M11 Visitor Session Record Template](design/research/2026-12-05-JIHANKI-M11-VISITOR-SESSION-RECORD-TEMPLATE.md) — blank anonymous observation record; duplicate once per participant.
- [M11 Physical-Control Comprehension Study](design/research/2026-12-06-JIHANKI-M11-PHYSICAL-CONTROL-COMPREHENSION.md) — moderator-only protocol for first-time understanding of the eight round action controls; prepared, not yet run.
- [M11 Physical-Control Session Record](design/research/2026-12-06-JIHANKI-M11-PHYSICAL-CONTROL-SESSION-RECORD-TEMPLATE.md) — blank anonymous per-participant record for control predictions, task outcomes and input/accessibility observations.

- [AI-assisted Source-based Cognitive Walkthrough — 4 December 2026](design/research/2026-12-04-AI-COGNITIVE-WALKTHROUGH.md) — supplemental implementation/source review; candidate friction hypotheses for B1, not a human playtest.

- [Cabinet Yard Game Design](design/CABINET_FORECOURT_GAME_DESIGN.md) — current vertical-slice design and control mapping.
- [Gameplay Direction and Binding Decisions](design/JIHANKI_GAMEPLAY_DIRECTION.md) — owner-approved direction, Three Marks rework, interaction grammar and playtest gates.
- [Mechanic Design Template](design/templates/ART_GAME_MECHANIC_DESIGN_TEMPLATE.md) — template for proposing new mechanics.
- [Liminal Art Game Reference Study](design/research/LIMINAL_ART_GAME_REFERENCE_STUDY.md) — research and design references.

## Implementation and verification

- [M44 First Desktop/Mobile Profiling Results](implementation/M44_PROFILE_RESULTS_2026-12-16.md) — first measured Chromium run, operation distributions, limitations and evidence-based extraction order.
- [M44 Refactoring and Deconsolidation Plan](implementation/M44_DECONSOLIDATION_PLAN.md) — staged extraction and legacy ESM retirement gates.
- [Runtime Profiling — M44](RUNTIME_PROFILING_M44.md) — browser profiling protocol and desktop/mobile measurements.
- [Runtime and Visitor Experience Map](implementation/RUNTIME_AND_VISITOR_EXPERIENCE_MAP.md) — canonical current map of production boot, visitor routes, state owners, return semantics and runtime divergence.
- [Game Condition Vocabulary](implementation/GAME_CONDITION_VOCABULARY.md) — canonical condition names, required fields, deprecated aliases and v1 save-compatibility rules.
- [Machine Integration Contract](project/JIHANKI_MACHINE_INTEGRATION_CONTRACT.md) — binding cabinet-host and physical-control rules.
- [Front-End Ownership Map](implementation/FRONTEND_OWNERSHIP_MAP.md) — CSS/JavaScript responsibilities, service-worker ownership and staged controller extraction.
- [Owner-Correction Briefs](implementation/owner-correction-briefs/README.md) — mandatory pre-task research source for owner-approved corrections and acceptance evidence.
- [QA Report](qa/CABINET_FORECOURT_QA_REPORT.md) — automated evidence, known defects and verification boundaries.
- [Playtest Guide](qa/CABINET_FORECOURT_PLAYTEST_GUIDE.md) — technical moderator guide and device/browser checks.
- [Investigation Comprehension Playtest](design/INVESTIGATION_COMPREHENSION_PLAYTEST.md) — secondary moderator-only diagnostic for Three Marks and Memory Weave; use only after the uncoached segment or in a separately labelled diagnostic.
- [Sound Design](sound/CABINET_FORECOURT_SOUND_DESIGN.md) — source provenance, cue mapping and shared-audio contract.
- [Field-recording Provenance](sound/RECORDING_PROVENANCE.md) — owner-corrected locations, source confidence and listening notes.

## Authoring and content maintenance

- [Authoring Guide](authoring/README.md) — current source-of-truth map, safe editing workflow and future experience-profile direction.
- [Editing Archive Entities](authoring/EDITING_ARCHIVE_ENTITIES.md) — practical record/document/relationship editing and validation guide.
- [Experience Profile Authoring Template](authoring/EXPERIENCE_PROFILE_TEMPLATE.md) — proposal template for M14; not an active runtime schema.

## Editorial and archive research

- [Editorial Language Audit](editorial/EDITORIAL_LANGUAGE_AUDIT.md)
- [Archive Information Completion Interview Prompt](editorial/ARCHIVE_INFORMATION_COMPLETION_INTERVIEW_PROMPT.md)
- [Archive Relationship Discovery Prompt](editorial/ARCHIVE_RELATIONSHIP_DISCOVERY_PROMPT.md)

## Agent coordination

- [Agent Delegation Guide](agents/AGENT_DELEGATION_GUIDE.md) — roles, boundaries and collaboration process.
- [Work Board](agents/WORK_BOARD.md) — task ownership, state and dependencies. Maintained by the Integration Coordinator.
- [Feature Registry](agents/FEATURE_REGISTRY.md) — the canonical inventory of designed, implemented and verified features. Maintained by the Integration Coordinator.
- [Agent Task Brief Template](agents/templates/AGENT_TASK_BRIEF_TEMPLATE.md)
- [Agent Prompts](agents/prompts/README.md) — role, round and coordinator prompts, including the [Archive Event Completion and Owner Confirmation Prompt](agents/prompts/6.archive_event_completion_and_confirmation_prompt.md).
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

## M11.6 direction review

- [Fundamental Experience and Direction Review](design/research/2026-12-17-JIHANKI-FUNDAMENTAL-DIRECTION-REVIEW.md) — corrected relationship-graph evidence and proposed direction.
- [M11.6 Concept Probe Session Record](design/research/2026-12-18-JIHANKI-M11.6-CONCEPT-PROBE-SESSION-RECORD-TEMPLATE.md) — optional static-probe record, separate from the existing uncoached session.
- [JH-DES-003 M11.6 Task](agents/tasks/JH-DES-003_M11.6_FUNDAMENTAL_DIRECTION_REVIEW.md) — dependencies, scope and acceptance.
- [Relationship Pair Stimulus Template](design/templates/RELATIONSHIP_PAIR_STIMULUS_TEMPLATE.md) — source and graph-structure checks before any probe.
- [Relationship Kind Review CSV](design/templates/RELATIONSHIP_KIND_REVIEW_TEMPLATE.csv) — blank template only; no taxonomy or owner approval implied.

- [M11.6 Graph Recount and Candidate Preflight](design/research/2026-12-18-JIHANKI-M11.6-GRAPH-RECOUNT-AND-CANDIDATE-001.md) — effective-object recount, duplicate-edge correction and one static pair candidate pending visual/editorial review.

- [PAIR-001 Static Concept Stimulus](design/research/2026-12-18-JIHANKI-M11.6-PAIR-001-STIMULUS.md) — visually reviewed static pair with source boundary, moderator sequence and pending editorial/owner gates.

- [M11.6 Relationship-Kind Census](design/research/2026-12-18-JIHANKI-M11.6-RELATIONSHIP-KIND-CENSUS.md) and [editable kind census CSV](design/research/2026-12-18-JIHANKI-M11.6-RELATIONSHIP-KIND-CENSUS.csv) — source-derived mechanical inventory of all 128 kinds; editorial columns remain unreviewed.
