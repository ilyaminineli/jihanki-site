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

Before accepting work, each agent must read:

- `docs/project/JIHANKI_ART_GAME_DESIGN_BIBLE.md`;
- `docs/project/ART_GAME_DIRECTION.md`;
- `docs/project/MACHINE_WORLD_MODEL.md`;
- `docs/project/DEVELOPMENT_MILESTONES.md`;
- `docs/project/EXPERIENCE_TERMINOLOGY.md`;
- `docs/project/JIHANKI_MACHINE_INTEGRATION_CONTRACT.md`;
- `docs/design/JIHANKI_GAMEPLAY_DIRECTION.md` and `docs/design/CABINET_FORECOURT_GAME_DESIGN.md`;
- `docs/design/research/2026-12-05-JIHANKI-LIVING-ARCHIVE-REINVENTION-RESEARCH.md`;
- `docs/superpowers/specs/2026-12-05-jihanki-living-archive-design.md`;
- `docs/superpowers/plans/2026-12-05-jihanki-living-archive-plan.md`;
- `docs/implementation/RUNTIME_AND_VISITOR_EXPERIENCE_MAP.md`;
- `docs/implementation/FRONTEND_OWNERSHIP_MAP.md`;
- `docs/authoring/README.md` and the relevant authoring guide/template;
- `docs/agents/WORK_BOARD.md`, `docs/agents/FEATURE_REGISTRY.md`, the assigned task brief and the specialist's current handoff.

Agents must preserve the central decision: the vending machine is the world itself. They must distinguish documentary, interpretive and fictional content.

## Owner-correction briefs are mandatory inputs

Before creating, accepting or executing any task, read `docs/implementation/owner-correction-briefs/README.md` and inspect every brief relevant to the requested features, files, UI, user flows or acceptance criteria. These briefs capture explicit owner findings from real review sessions, including defects and incorrect UI/design decisions. They are actionable requirements, not optional suggestions. A relevant brief supersedes older conflicting guidance in the Bible, project/design documents, integration contracts, test expectations, handoffs and agent reports.

Every new task brief must include the relevant brief IDs, unresolved correction item IDs and the exact acceptance work it covers. Specialists record the same references and status in their own handoffs; the Integration Coordinator links them to Work Board tasks. If no brief applies, record that the folder was reviewed and no relevant correction was found.

Do not create a second correction tracker. Update the original brief's item ledger. Use OPEN, IN_PROGRESS, BLOCKED, SOLVED or DEFERRED. SOLVED requires the requested behaviour/design to be implemented in the real application and verified at an exact commit SHA; visible/UI corrections also require browser/device verification. Record tests, environment, viewport/device and evidence. Documentation changes alone do not solve runtime defects. The brief is only SOLVED when every required item is SOLVED; DEFERRED is not SOLVED. The implementation owner updates evidence; the Integration Coordinator reconciles the index and Work Board; the project owner retains final acceptance authority.

## Mandatory feature tracking and integration workflow

Before editing, read `docs/README.md`, `docs/agents/WORK_BOARD.md`, `docs/agents/FEATURE_REGISTRY.md`, the current approved task brief and your own persistent handoff in `docs/agents/handoffs/`.

- Work only on an assigned Task ID, its approved Feature IDs and allowed paths. First inspect the owner-correction briefs and map relevant unresolved correction IDs into the task. If a feature/task is missing from the board or registry, record the proposal in your own handoff and ask the Integration Coordinator to register/approve it before implementation.
- The Integration Coordinator alone maintains `WORK_BOARD.md`, `FEATURE_REGISTRY.md` and cross-agent integration reports. Specialists must not concurrently edit these shared files.
- Each specialist must update only their own `docs/agents/handoffs/<role>.md` file. Record exact base HEAD SHA, resulting commit SHA, changed paths, Feature IDs, actual implementation state, tests actually run, dependencies and next owner.
- Every UI/control contribution must document its exact visitor access path, DOM ID or generated selector, handler/API, visibility and disabled conditions, accessibility name/focus behaviour, responsive styling and test evidence. If it has no visitor route, explicitly label it **not player-facing**.
- Distinguish **designed**, **implemented**, **integrated**, **discoverable** and **verified**. Never mark a feature complete from a document, test fixture or CSS rule alone.
- Put project specifications in `docs/project/`, design in `docs/design/`, implementation notes in `docs/implementation/`, QA in `docs/qa/`, sound in `docs/sound/`, editorial material in `docs/editorial/`, and all agent prompts/handoffs/reports under `docs/agents/`. Keep the `docs/` root for its index only.
- Do not add duplicate registries, work boards, status logs or new root-level documents.
- At handoff, identify contradictions with other agents instead of silently changing another role's files. The coordinator reconciles the combined evidence.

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

The lead works on the branch named in the approved task brief and current Work Board. The branch `game-design` was used for the Cabinet Forecourt round; treat it as a historical/current-round value, not a permanent default.

For agent environments that can create separate branches:

- create one branch per isolated work package from the agreed base;
- never use `main` for direct commits;
- do not merge automatically;
- report the parent/base SHA and agent head SHA;
- avoid branches that touch the same paths;
- the lead reviews and cherry-picks or merges intentionally.

For agents that share a working tree:

- assign non-overlapping file paths;
- do not run simultaneous edits to the same file;
- use one integrator for shared files;
- inspect `git status` before and after each handoff.

Every agent handoff must include:

1. Task and role.
2. Base branch and base commit SHA.
3. Changed paths.
4. Commit SHA(s), if any.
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

For new design or implementation tasks, use the Living Archive research, specification and M11–M17 plan as the strategic direction. The existing machine integration contract, current owner-approved control decisions and owner-correction briefs remain binding until a milestone explicitly changes them with evidence and owner approval.

Content contributors must distinguish three responsibilities:

- **Canonical source:** archive catalogue records, modular document/event bodies and media provenance.
- **Editorial validation:** source provenance, citations and maintenance-sidecar values.
- **Experience definition:** optional future affordance or space profiles that reference canonical IDs without duplicating their content.

Do not create or assume an active `data/experience/` runtime path before M13 establishes the schema, finite handler registry, validator and production reader. Keep one relationship graph. Never invent archive facts or use JSON to store executable code or runtime LLM prompts. When in doubt, propose the profile in a task brief and link the exact canonical entities and relationship evidence.

The Living Archive Reinvention Plan is the only forward M11–M17 task sequence. Historical Archive-Driven documents are retained only as short compatibility notes for older handoff links; use the Runtime and Visitor Experience Map for current implementation facts.
