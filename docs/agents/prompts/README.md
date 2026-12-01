# Agent Prompt Library

Use one prompt per conversation and one accountable role per task.

## Mandatory branch lock

Every prompt in this library and every task created from it must work exclusively on `docs/art-game-direction-and-milestones`. This is fixed, not a default. Do not create agent-specific, feature or integration branches, and do not follow a different branch named by a task brief, Work Board entry, handoff or PR. All repository writes go to the locked shared branch after fetching its latest HEAD. If the branch is unavailable, stop and report the blocker instead of using another branch.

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
