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

## Current implementation baseline — 3 December 2026

The prompt files below are reusable role instructions, not a substitute for checking the live repository. The current branch contains three in-CRT scenes and two distinct investigations: fictional Three Marks and archive-led Memory Weave. The Uno-Misaki source browsing, endpoint-gated connection confirmation, source-linked Field Notebook persistence and focused automated tests are already implemented. Do not issue tasks to build them again.

Before assigning a new task, use docs/ARCHIVE_DRIVEN_GAMEPLAY_EXECUTION_PLAN.md to identify the open player-evaluation and acceptance gates. The immediate next work is an uncoached evaluation and targeted correction, not additional rooms or a generic free-form hypothesis system. The exact-head automated evidence and its limitations are recorded in that plan.

## Recommended sequence

1. **Before parallel work:** the project owner or lead prepares a task brief using [the task brief template](../templates/AGENT_TASK_BRIEF_TEMPLATE.md), creates task rows in [the Work Board](../WORK_BOARD.md), and confirms Feature IDs in [the Feature Registry](../FEATURE_REGISTRY.md).
2. **Specialist assignment:** send exactly one role-specific prompt to each specialist:
   - [Systems Engineer](1.%20first_round_system_engineer_prompt.md)
   - [QA Engineer](1.%20first_round_qa_engineer_prompt.md)
   - [Game Designer](1.%20first_round_game_designer_prompt.md)
   - [Sound Designer](1.%20first_round_sound_designer_prompt.md)
   - [Web Developer](1.%20first_round_web_developer_prompt.md)

   The role prompts share the project rules but define different ownership.

3. **Parallel implementation:** use [the parallel implementation round prompt](2.parallel_implementation_round_prompt.md) when the specialists need to work concurrently on one approved scope.
4. **Stabilization:** use [the final integration prompt](3.%20final_integration_prompt.md) after specialist implementation, to freeze scope and gather owner-test evidence.
5. **Reconciliation:** use [the Integration Coordinator prompt](4.%20integration_coordinator_prompt.md) in a separate coordinator conversation to discover untracked work, reconcile sources, update the registry and prepare the owner review.
6. **Post-parallel integration:** use [the post-parallel implementation prompt](5.post_parallel_implementation_prompt.md) after the five specialists have contributed, when the task is to connect their code into one functioning application.
7. **Single lead workflow:** [the lead implementation agent prompt](single_agent/lead_implementation_agent_prompt.md) is for a lead agent who owns an integrated implementation, not a substitute for five separate role assignments.

## Prompt selection rules

- Do not send all prompts to one specialist. The task brief assigns the role and allowed files.
- Do not run the coordinator prompt in each specialist conversation. It is a separate integration responsibility.
- Do not treat the final integration prompt as permission to merge or deploy.
- Prompt files are reusable instructions. The current Work Board, Feature Registry, owner decisions and actual source code remain the live project state.
- If a prompt conflicts with a later explicit owner decision, follow the owner decision and update the prompt through the normal documentation review.
