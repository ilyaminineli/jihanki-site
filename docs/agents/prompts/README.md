# Agent Prompt Library

Use one prompt per conversation and one accountable role per task.

## Mandatory branch lock

Every prompt in this library and every task created from it must work exclusively on `game-design`. This is fixed, not a default. Do not create agent-specific, feature or integration branches, and do not follow a different branch named by a task brief, Work Board entry, handoff or PR. All repository writes go to the locked shared branch after fetching its latest HEAD. If the branch is unavailable, stop and report the blocker instead of using another branch.

## Owner-correction briefs — mandatory task research and resolution tracking

Before researching, preparing a new task, resuming an existing task, designing, changing UI, implementing, integrating, testing or updating documentation:

1. Read `docs/implementation/owner-correction-briefs/README.md`.
2. Inspect every owner-correction brief relevant to the task's feature IDs, files, controls, user flows or acceptance criteria. Read the brief itself, not only its title.
3. Treat an applicable owner-correction brief as the latest explicit project-owner direction. It supersedes older conflicting wording in the Bible, project/design documents, contracts, test expectations, prior prompts, handoffs and agent reports. Preserve unrelated guidance that does not conflict.
4. Compare the actual application and current docs against the brief. Owner corrections are actionable requirements and identified defects, not optional inspiration.
5. In every new task brief and your own handoff, record the related correction brief ID(s), affected item(s), relevant sections, owner, allowed paths and acceptance evidence. If no brief is relevant, explicitly record that the folder was reviewed and no relevant correction was found. The Integration Coordinator links relevant correction tasks on the shared Work Board.
6. If you find a conflict between a brief and older guidance, follow the brief, identify the stale source and include its correction in your assigned work or handoff. Do not silently reintroduce the old behaviour.

### Correction status rules

Track each correction item in its original brief; do not create a duplicate issue list. Use `OPEN`, `IN_PROGRESS`, `BLOCKED`, `SOLVED` or `DEFERRED`.

- Mark an item `SOLVED` only after the requested behaviour/design is actually corrected in the application (where runtime work is required), integrated, and verified against a recorded commit SHA.
- UI/interaction corrections additionally require relevant real-browser verification at representative desktop/mobile sizes; include test results and screenshots or reproducible evidence where available.
- Update the original brief's resolution ledger with the implementation commit, exact tests, browser/device/viewport evidence and any changed documentation. The Integration Coordinator keeps the brief index and Work Board aligned.
- A source file existing, a code commit being pushed, an automated unit test passing, or documentation being edited does not alone solve a visible/UI defect.
- Partial work remains `IN_PROGRESS`; an unresolved dependency is `BLOCKED`. `DEFERRED` is not `SOLVED`.
- Mark the overall brief `SOLVED` only when every required correction item is solved and its acceptance evidence is recorded. Do not mark it solved merely to close a task.

## Current baseline — 7 December 2026

The archive-first living-world roadmap is authoritative: read `docs/project/DEVELOPMENT_MILESTONES.md`, the 7 December architecture blueprint and the 7 December execution plan before assigning work. The M11–M17 sequence is:

1. Evidence/event chronology and geolocation reconciliation; owner confirmations; existing runtime/human evaluation.
2. Event/day/place/route model and dossier pilot.
3. Catalogue inventory, compatibility/parity, modular migration and authoring foundation.
4. Entity affordances with finite handlers.
5. Deterministic machine/environment systems.
6. One integrated archive-first immersive-sim slice using a confirmed event cluster.
7. Human acceptance, stewardship and careful expansion.

The repository already has the canonical archive catalogue, completed M10 modular documents, date-oriented event bodies/generated event index, editorial sidecars, typed relationship graph, map/chronology/archive-reader modules and a playable in-cabinet baseline. Do not issue tasks to create these from scratch or redo M10.

The documented automated verification snapshot at d020a9c9cac17c8988cae0c8c657ca61b7bce05a and Archive/Browser workflow 47553781271 records 150/150 Node tests plus its listed production/browser jobs. This is not human, physical-device, screen-reader or owner acceptance. The current playable scenes/investigations and unresolved save/runtime decisions are documented in the milestones and Runtime Map; verify live source before changing them.

The supplied five EXIF exports contain 2,340 entries, 1,299 with GPS and 2,324 with DateTimeOriginal. The dedicated geolocation review document contains the unresolved cluster questions. Treat coordinates as evidence, not automatic place/event assignments. Never modify canonical dates, locations, events or relations based on unconfirmed guesses.

The legacy Archive-Driven Gameplay documents and 5 December milestone snapshots are historical references only. Do not use them as active task sequence or as evidence that a feature is missing. Preserve all owner-correction briefs and one existing JIHANKI application.

## Recommended sequence

# Recommended sequence

1. **Archive completion first:** use [the archive event and information completion prompt](6.archive_event_completion_and_confirmation_prompt.md) to inventory the current evidence, prepare an event/day review queue and ask the owner specific confirmation questions. It is research/reconciliation work, not permission to invent or write unconfirmed facts.  
2. **Before parallel work:** the project owner or lead prepares a task brief using [the task brief template](../templates/AGENT_TASK_BRIEF_TEMPLATE.md), creates task rows in [the Work Board](../WORK_BOARD.md), and confirms Feature IDs in [the Feature Registry](../FEATURE_REGISTRY.md).
3. **Specialist assignment:** send exactly one role-specific prompt to each specialist:
   - [Systems Engineer](1.%20first_round_system_engineer_prompt.md)
   - [QA Engineer](1.%20first_round_qa_engineer_prompt.md)
   - [Game Designer](1.%20first_round_game_designer_prompt.md)
   - [Sound Designer](1.%20first_round_sound_designer_prompt.md)
   - [Web Developer](1.%20first_round_web_developer_prompt.md)

   The role prompts share the project rules but define different ownership.

4. **Parallel implementation:** use [the parallel implementation round prompt](2.parallel_implementation_round_prompt.md) when the specialists need to work concurrently on one approved scope.
5. **Stabilization:** use [the final integration prompt](3.%20final_integration_prompt.md) after specialist implementation, to freeze scope and gather owner-test evidence.
6. **Reconciliation:** use [the Integration Coordinator prompt](4.%20integration_coordinator_prompt.md) in a separate coordinator conversation to discover untracked work, reconcile sources, update the registry and prepare the owner review.
7. **Post-parallel integration:** use [the post-parallel implementation prompt](5.post_parallel_implementation_prompt.md) after the five specialists have contributed, when the task is to connect their code into one functioning application.
8. **Single lead workflow:** [the lead implementation agent prompt](single_agent/lead_implementation_agent_prompt.md) is for a lead agent who owns an integrated implementation, not a substitute for five separate role assignments.

