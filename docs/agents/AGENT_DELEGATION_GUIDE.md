# JIHANKI — Agent Delegation Guide

## Parallel collaboration without losing project coherence

**Purpose:** Allow a lead agent and specialist agents to contribute to JIHANKI without conflicting edits, duplicated systems or drift from the Art Game Design Bible.

## 1. Coordination model

The lead implementation agent is the integration owner and has final responsibility for:

- interpreting the Art Game Design Bible and confirmed owner decisions;
- deciding architecture and public interfaces;
- assigning bounded agent tasks;
- resolving cross-module dependencies;
- reviewing evidence, tests and code;
- integrating contributions on the owner-selected working branch;
- reporting actual implementation status.

Specialist agents are contributors, not independent project owners. They may propose changes but must not silently change the creative direction, data contracts, branch policy or release scope.

**Binding host-architecture rule:** read `docs/project/JIHANKI_MACHINE_INTEGRATION_CONTRACT.md` before implementation. The existing `index.html` JIHANKI cabinet application is the sole player-facing host. All game scenes and internal rooms are rendered within the existing CRT/cabinet surfaces. Modular game logic is allowed; a separate game page, app shell, iframe or launch destination is not. This rule applies to every role and overrides older briefs that describe an isolated playable game.

## 2. Shared sources every agent must read

Before accepting work, each agent must read the current authoritative sources first:

- `docs/project/DEVELOPMENT_MILESTONES.md` — the active M11–M17 roadmap.
- `docs/superpowers/specs/2026-12-07-jihanki-archive-to-immersive-sim-architecture.md` — current architecture.
- `docs/superpowers/plans/2026-12-07-jihanki-archive-authoring-and-modularisation-plan.md` — active execution sequence.
- `docs/project/JIHANKI_MACHINE_INTEGRATION_CONTRACT.md` — one-app/cabinet boundary.
- `docs/design/JIHANKI_GAMEPLAY_DIRECTION.md` — owner-approved gameplay constraints.
- `docs/implementation/RUNTIME_AND_VISITOR_EXPERIENCE_MAP.md` and `docs/implementation/FRONTEND_OWNERSHIP_MAP.md` — actual runtime and ownership.
- `docs/authoring/README.md` and the relevant authoring guide/template.
- `docs/implementation/owner-correction-briefs/README.md` and every brief relevant to the task.
- `docs/agents/WORK_BOARD.md`, `docs/agents/FEATURE_REGISTRY.md`, the assigned task brief and the specialist's current handoff.
- `docs/PHOTO_LOCATION_RECONCILIATION_2026-12-07.md` and `docs/PHOTO_GEOLOCATION_EXPORT_REVIEW_2026-12-07.md` whenever photos, dates, places, events or routes are involved.
- The Art Game Design Bible, Machine World Model, Experience Terminology and other relevant durable design references.

The 5 December Living Archive research/design material remains useful context, but the 7 December milestones, architecture and execution plan are the current strategic authorities where wording differs. Older Archive-Driven documents and earlier milestone copies are historical references, not active implementation plans.

Agents must preserve the central decision: the vending machine is the world itself. They must distinguish documentary, recollection/testimony, supported inference, uncertainty, interpretation, fiction and visitor-authored content.

## 5. Branch, commit and handoff rules

**Locked shared write branch: game-design.** This is a fixed owner instruction for every agent and every workflow stage.

- Fetch and verify the latest remote game-design HEAD before editing and again before committing.
- All repository writes and commits must target game-design.
- Do not create, use, push to or commit to agent, feature, task, integration, temporary or PR-specific branches.
- Do not write to main or another branch. A different branch may be inspected read-only only when needed.
- Do not follow older prompt/task wording that says to create isolated branches or that game-design is merely a historical round value. This lock overrides it.
- If an agent environment cannot guarantee writes to the shared game-design branch, stop before editing and report the blocker; do not choose another branch as a workaround.
- Assign non-overlapping file paths. Specialists do not concurrently edit shared integration files, Work Board or Feature Registry. The integration owner coordinates shared files and serialises updates.
- Before each commit, inspect the diff and working-tree status. Preserve other agents' changes and never overwrite a later branch HEAD.

Every agent handoff must include:

1. Task and role.
2. Base branch and base commit SHA.
3. Resulting commit SHA(s), if any.
4. Changed paths.
5. Tests run and exact results.
6. Screenshots or evidence where applicable.
7. Assumptions and unresolved questions.
8. Known limitations.
9. Confirmation that forbidden paths were not changed.

## 6. Integration gates

Before integration, the lead checks:

- no unrequested archive or media changes;
- stable IDs and schema compatibility;
- no duplicate state ownership;
- no new dependency without justification;
- game renderer is mounted inside the original cabinet/CRT and no separate page, shell or iframe is used;
- mobile, keyboard, focus and reduced-motion behaviour;
- mute and audio behaviour;
- truth-layer and provenance metadata;
- tests and actual command results;
- return, cancel and failure paths;
- no accidental changes to existing receipts, collection, maintenance, map, chronology or search.

A green unit-test run does not replace a full application regression.

## 7. Agent task brief template

Use `docs/agents/templates/AGENT_TASK_BRIEF_TEMPLATE.md` for each assignment. Every task must have a single accountable owner, exact allowed paths, explicit exclusions, an acceptance checklist and a handoff format.

## 8. Conflict resolution

If two documents or agents disagree:

1. Check the project owner's latest explicit decision.
2. Check the confirmed artistic-direction and machine-world documents.
3. Check the Bible's durable principles.
4. Inspect the current code and data for actual behaviour.
5. Present the conflict and options to the lead.
6. Do not silently resolve a significant artistic or data-model conflict.

## 9. Completion standard

A delegated task is not complete because code was written. It is complete when the agreed behaviour is demonstrated, the relevant tests pass, provenance and accessibility requirements are met, the handoff is reproducible and the lead has accepted the work.

## Living Archive direction and authoring boundary

For all new design and implementation work, follow the current M11–M17 roadmap in `docs/project/DEVELOPMENT_MILESTONES.md`, its 7 December architecture blueprint and execution plan. The forthcoming Deep Learning Mode strategy has not yet been reviewed; when supplied, compare it against the repository and owner decisions, then update the one authoritative roadmap rather than maintaining competing strategies.

Content contributors must distinguish three responsibilities:

- **Canonical source:** archive catalogue records, modular document/event bodies and media provenance.
- **Editorial validation:** source provenance, citations, attributed recollections, uncertainty, coordinates and review decisions.
- **Experience definition:** optional future affordance or space profiles that reference canonical IDs without duplicating source content.

The M11–M17 order is: evidence/event reconciliation; event/day/place/route model; catalogue inventory/parity/modular authoring; entity affordances; deterministic machine/environment systems; integrated archive-first immersive-sim slice; human acceptance and careful expansion.

Do not create production experience-profile files before M14 establishes the schema, finite handler registry, validator, runtime reader and pilot. Keep one relationship graph. Never invent archive facts or use JSON to store executable code or runtime LLM prompts. When in doubt, propose the profile in a task brief and cite exact canonical entities and relationship evidence.

For uncertain event, date or location facts, use the EXIF export review and owner-confirmation queue. Never silently infer an exact place from GPS proximity or promote a recollection/interpretation into documentary fact. Keep unknowns visible until the owner confirms or new source evidence resolves them.
