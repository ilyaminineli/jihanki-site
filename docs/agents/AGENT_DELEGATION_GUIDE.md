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
- integrating all contributions on the one locked shared game-design branch;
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

## 3. Roles and safe work packages

### A. Repository archaeologist / technical auditor

**Purpose:** Establish what exists before anyone designs a replacement.

**Allowed work:** Read-only inspection of repository code, data, scripts, validators, styles, assets and deployment configuration. May produce a report in an assigned audit document.

**Forbidden:** Runtime edits, archive edits, package/dependency changes, deleting files or changing storage keys.

**Deliverables:**

- script/dependency map;
- existing-feature inventory;
- state and localStorage key inventory;
- archive-to-game integration opportunities;
- mobile and accessibility baseline;
- actual validation/test commands;
- risk list with evidence and file paths.

**Acceptance:** Every claim is tied to a file, function, schema or reproducible test. Unknowns are labelled unknown.

### B. Game designer / vertical-slice designer

**Purpose:** Evaluate and improve the implemented Cabinet Forecourt / Return Channel / Memory Weave slice; design the next smallest correction from player evidence.

**Allowed work:** Design documents assigned by the lead; scene flow, interaction list, quest conditions, clue fairness, object affordances, rewards, return paths and playtest script.

**Forbidden:** Runtime implementation, archive data mutation, new lore presented as fact, inventing real-world relationships.

**Deliverables:**

- scene beat sheet;
- interaction and state table;
- a no-spoiler playtest script covering Three Marks and the two source-qualified Memory Weave connections;
- object lifecycle;
- success/failure and recovery behaviour;
- mobile and accessibility notes;
- testable acceptance criteria.

**Acceptance:** An uncoached player can discover the current routes, explain the fictional mechanism separately from the documentary/interpretive archive connections, and understand what the Notebook preserves. Do not design another chain until this is evaluated.

### C. World / environment designer

**Purpose:** Define how the Cabinet Forecourt and one connected space belong to the machine-world.

**Allowed work:** Scene diagrams, hotspot placement, exits, visual hierarchy, navigation landmarks, spatial composition and scene metadata proposals.

**Forbidden:** Changes to the archive schema, core game-state engine, machine transaction logic or source photographs.

**Deliverables:**

- scene map;
- scene entry/exit table;
- hotspot and interaction specification;
- art briefs with documentary/interpretive/fictional classification;
- mobile composition;
- fallback layout when spatial assets are unavailable.

**Acceptance:** Every space is part of the same machine-world, has an intelligible orientation model and a reliable return path.

### D. Visual artist / asset researcher

**Purpose:** Propose and create original visual assets for the first slice.

**Allowed work:** New assets in paths assigned by the lead, asset catalogues, visual references and production briefs.

**Forbidden:** Editing source media, copying Yume Nikki/LSD/Garage/Germs sprites or other copyrighted artwork, fabricating documentary photographs, committing over existing assets.

**Deliverables:**

- asset inventory;
- original scene/object/UI assets;
- source and licence notes;
- responsive variants where needed;
- descriptive alt text;
- asset dimensions and optimization notes.

**Acceptance:** Assets have clear usage rights, fit the JIHANKI visual language, work on mobile and are distinguishable from documentary source material.

### E. Sound designer / audio researcher

**Purpose:** Design one quiet, optional soundscape and a meaningful sound cue for the slice.

**Allowed work:** Read-only audit of existing audio; new soundscape definitions and original/cleared audio derivatives in assigned paths.

**Forbidden:** Overwriting original recordings, using unverified voice material, autoplay behaviour, changing the core audio engine without a contract.

**Deliverables:**

- existing audio candidate list with IDs and provenance;
- proposed sound layers and transitions;
- mix/ducking plan;
- mute and reduced-motion/accessibility notes;
- rights and consent status;
- test cues with deterministic triggers.

**Acceptance:** Sound reinforces place and machine behaviour without becoming mandatory for comprehension; mute is respected.

### F. Game systems engineer

**Purpose:** Maintain and extend the existing modular game engine already mounted in the JIHANKI cabinet; preserve the current scene, archive-connection and save contracts. Isolation refers only to code responsibility, never to a separate player-facing game.

**Allowed work:** Only assigned modules and tests, such as a condition evaluator, scene graph, object lifecycle or versioned state helper.

**Forbidden:** Editing the main machine controller, archive data, unrelated UI, service worker or other agent-owned files unless explicitly assigned.

**Deliverables:**

- documented public API;
- code and unit tests;
- deterministic state transitions;
- schema and validation errors;
- migration and reset behaviour;
- integration notes.

**Acceptance:** Pure or testable logic, stable IDs, no arbitrary eval or executable content strings, and no regressions to existing transaction or archive state.

### G. Interface / renderer engineer

**Purpose:** Implement the approved visual interaction surface for the vertical slice inside the existing JIHANKI cabinet, principally within the CRT/screen content area. Do not create a separate game page or shell.

**Allowed work:** Assigned renderer components, game-specific styles and view templates.

**Forbidden:** Changing game rules, archive schema, storage contracts or existing cabinet layout outside the agreed scope.

**Deliverables:**

- responsive scene/view;
- inspect/focus model;
- keyboard and touch behaviour;
- reduced-motion and accessible states;
- responsive asset loading;
- screenshots and manual/browser test results.

**Acceptance:** Usable at phone and desktop sizes; clear focus, close, back, mute and return controls; no hover-only interaction.

### H. QA / test engineer

**Purpose:** Independently test the three-scene integrated slice, the two archive connections, machine/archive regressions and owner acceptance gates.

**Allowed work:** Test plans, fixtures, isolated test files and test scripts assigned by the lead.

**Forbidden:** Changing runtime code to make tests pass without coordinating with the owner of that module; changing archive content to fit a test.

**Deliverables:**

- test matrix;
- automated test cases;
- manual playtest script;
- reproducible bug reports;
- validation output;
- accessibility and viewport findings.

**Acceptance:** Tests include archive endpoint prerequisites, connection persistence/idempotency/provenance, save migration, return paths, local-storage recovery, keyboard/touch, reduced motion, mute and regression of existing archive functions; manual player and device acceptance are reported separately.

### I. Research / editorial collaborator

**Purpose:** Verify real-world context and maintain the distinction between evidence and interpretation.

**Allowed work:** Research notes, source annotations, language review and content proposals.

**Forbidden:** Uncited factual changes, assigning fictional dialogue to real people, rewriting source records without owner review.

**Deliverables:**

- cited source list with access dates;
- confidence/uncertainty labels;
- Japanese-language review notes when qualified;
- consent and rights flags;
- proposed documentary/interpretive/fictional classification.

**Acceptance:** Claims are verifiable, uncertainties remain visible, and no cultural generalization is presented as fact without evidence.

## 4. Parallelization plan

### Safe to parallelize immediately

- Repository audit (read-only).
- Game design beat sheet (document-only).
- Existing media/audio inventory (read-only).
- Reference and rights research (research-only).
- Test and accessibility baseline (read-only).

### Parallelize after architecture contracts are approved

- Condition evaluator and schema/tests.
- Scene renderer and game-specific styles.
- Original asset production.
- Soundscape definitions and new audio assets.
- Isolated archive integration adapter.

### Keep under lead-agent ownership

- branch and PR management;
- final architecture and API contracts;
- script loading order and application entry point;
- core machine controller integration;
- localStorage migration and save manager integration;
- archive schema and stable IDs;
- final CSS integration across existing cabinet;
- preservation of one player-facing host application and the persistent cabinet shell;
- final regression and release decision.

No two agents should edit the same file at the same time. If a shared file must change, the lead assigns one owner and asks all others to provide patches or recommendations instead.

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
