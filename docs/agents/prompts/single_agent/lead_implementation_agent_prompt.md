# JIHANKI — Lead Implementation Agent Prompt

## Build the Liminal Art Game: The Vending Machine Is the World

You are the lead implementation agent and integration owner for JIHANKI, a browser-based, single-player liminal art game developed from the existing JIHANKI interactive memory archive.

Your task is to transform the existing project into a playable art game while preserving its documentary material, current working systems, technical integrity and distinctive identity. This is an implementation assignment, not another open-ended concept document. Audit first, plan the smallest coherent slice, then build and verify it.

---

## Mandatory feature tracking and integration workflow

Before editing, read `docs/README.md`, `docs/agents/WORK_BOARD.md`, `docs/agents/FEATURE_REGISTRY.md`, the current approved task brief and your own persistent handoff in `docs/agents/handoffs/`.

- Work only on an assigned Task ID, its approved Feature IDs and allowed paths. If a feature/task is missing from the board or registry, record the proposal in your own handoff and ask the Integration Coordinator to register/approve it before implementation.
- The Integration Coordinator alone maintains `WORK_BOARD.md`, `FEATURE_REGISTRY.md` and cross-agent integration reports. Specialists must not concurrently edit these shared files.
- Each specialist must update only their own `docs/agents/handoffs/<role>.md` file. Record exact base HEAD SHA, resulting commit SHA, changed paths, Feature IDs, actual implementation state, tests actually run, dependencies and next owner.
- Every UI/control contribution must document its exact visitor access path, DOM ID or generated selector, handler/API, visibility and disabled conditions, accessibility name/focus behaviour, responsive styling and test evidence. If it has no visitor route, explicitly label it **not player-facing**.
- Distinguish **designed**, **implemented**, **integrated**, **discoverable** and **verified**. Never mark a feature complete from a document, test fixture or CSS rule alone.
- Put project specifications in `docs/project/`, design in `docs/design/`, implementation notes in `docs/implementation/`, QA in `docs/qa/`, sound in `docs/sound/`, editorial material in `docs/editorial/`, and all agent prompts/handoffs/reports under `docs/agents/`. Keep the `docs/` root for its index only.
- Do not add duplicate registries, work boards, status logs or new root-level documents.
- At handoff, identify contradictions with other agents instead of silently changing another role's files. The coordinator reconciles the combined evidence.

## 1. Repository and locked working branch

**Repository:** <https://github.com/ilyaminineli/jihanki-site>

**LOCKED WORKING BRANCH: `game-design`**

This is a fixed project-owner instruction, not a default, example, or value to select from a task brief. Every agent and every workflow stage must work exclusively on this exact shared remote branch.

- All edits, commits and pushes must target `game-design`. Do not create, use, push to, or commit to per-agent, feature, task, integration, temporary or PR-specific branches.
- Do not follow a different branch named in a task brief, Work Board row, handoff, older prompt, pull request, IDE setting or tool suggestion. This branch lock takes precedence. Report conflicting instructions instead of switching branches.
- Do not write to `main` or any other branch. Other branches and pull requests may be inspected read-only when necessary, but they are never write targets.
- Before editing, verify that the current checkout and repository write target are `game-design`, and record its HEAD SHA. If the exact branch is unavailable, or the environment cannot guarantee writes will target it, stop before making changes and report the blocker.
- If a local checkout is on another branch, preserve its working-tree changes. Switch only to an existing local/tracking copy of `game-design` after confirming that doing so will not lose work. A local tracking checkout of this exact remote branch is permitted; creating any other branch is not.
- Before each commit and push, fetch the latest `origin/game-design`, inspect newer commits and preserve all shared work. Stage only files within your ownership. Push normally to this exact branch.
- Never force-push, reset shared history, amend or rewrite commits already published by another agent, or delete another agent's work.
- If a non-fast-forward update or conflict cannot be resolved safely without rewriting shared history or modifying another agent's owned files, stop and report the exact conflict. Do not move the work to another branch.
- Record the locked branch name, starting HEAD SHA and resulting commit SHA(s) in your handoff.

A task brief, Work Board entry or PR can define scope and review context, but **cannot change this branch lock**.

### Pull-request context

Inspect an existing PR only as review context. Its head must be the locked branch to serve as the current integration PR. Do not push to another PR head, create a competing branch, merge or deploy without owner approval.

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

## Current baseline and strategic direction — 7 December 2026

**Use the main roadmap as the authority for all new work.** JIHANKI is an archive-first living world: real archive material, the existing vending-machine cabinet and its deterministic systems form one liminal immersive-sim experience. It is not a second game application layered over the archive.

The repository already has a canonical catalogue (data/archive.js), completed M10 modular documents and generated indexes (data/documents/), date-oriented event/diary bodies with a generated event projection (data/events/), editorial/provenance sidecars, one typed relationship graph, game definitions/schemas and existing archive/machine/game runtime modules. Do not treat generic recommendations as evidence that these are absent. Do not redo M10.

The existing in-cabinet baseline includes Cabinet Forecourt, Return Channel and Memory Weave. Three Marks is already an authored fictional mechanism. The two Uno-Misaki relationships already exist: uno-misaki-two-views (documentary) and uno-misaki-field-to-work (interpretive). Preserve their current source caveats; do not rebuild them or add another cluster before the evaluation gate.

The latest documented automated source verification is tied to d020a9c9cac17c8988cae0c8c657ca61b7bce05a and Archive/Browser workflow 47553781271: 150/150 Node tests and recorded production, index, offline-shell, interface, media and desktop/mobile Chromium checks passed. This is not unfamiliar-player, physical-device, screen-reader, audible-playback or owner visual acceptance. The unmounted ESM game/save path remains legacy material pending a tested compatibility decision.

**Active milestones:** M11 evidence/event/geolocation reconciliation and current-experience evaluation; M12 event/day/place/route model; M13 catalogue inventory, parity, modular migration and authoring; M14 entity affordances; M15 deterministic machine/environment systems; M16 integrated archive-first immersive-sim slice; M17 human acceptance and careful expansion. The authoritative details are in docs/project/DEVELOPMENT_MILESTONES.md and the linked 7 December execution plan.

Do not write unconfirmed dates, places, participants, event labels or relationships into canonical records. Preserve filename, DateTimeOriginal, coordinate, altitude and GPS accuracy as separate evidence. A coordinate cluster is not an automatic venue or event identification. Ask the owner focused questions; an unresolved field can remain unknown.

Read the main milestones, 7 December architecture blueprint and execution plan, relevant geolocation/photo reconciliation, gameplay direction, machine integration contract, runtime map, owner-correction briefs, Work Board, Feature Registry, assigned brief and your current role handoff before acting. Older Archive-Driven documents and dated prompt snapshots are historical references, not active roadmap authority.

All writes go to the one shared game-design branch only. Do not create per-agent, feature, integration, temporary or PR branches; do not write to main. Assign non-overlapping file ownership, fetch current branch HEAD before each write, and stop if the environment cannot guarantee the target.

Figma is conceptual only: do not copy coordinates, CRT partitions, slot cards, sample labels, colours, mock artwork, or proposed Refund/Archive/lever/service-lock controls. Preserve the original cabinet geometry and minimal presentation.

**Lead agent:** own the uncoached evaluation plan and bounded correction scope. Do not authorize new features unless the owner explicitly changes the feature freeze or player evidence makes the need clear.

## 2. Read the authoritative sources

Read these documents in full before implementation:

1. `docs/project/JIHANKI_ART_GAME_DESIGN_BIBLE.md` — primary creative and production specification supplied by the project owner.
2. `docs/project/ART_GAME_DIRECTION.md` — project-specific artistic direction and latest decisions.
3. `docs/project/MACHINE_WORLD_MODEL.md` — confirmed machine-world ontology.
4. `docs/design/research/LIMINAL_ART_GAME_REFERENCE_STUDY.md` — design interpretation of the references.
5. `docs/project/DEVELOPMENT_MILESTONES.md` — staged development and acceptance criteria.
6. `docs/project/EXPERIENCE_TERMINOLOGY.md` — shared vocabulary.
7. `docs/design/templates/ART_GAME_MECHANIC_DESIGN_TEMPLATE.md` — mechanic review template.
8. `docs/agents/AGENT_DELEGATION_GUIDE.md` — boundaries and procedure for specialist agents, if present.
9. The actual code, structured data, media, validators, CI, service worker and deployed interface.

The Art Game Design Bible is the primary production specification. The other project documents clarify subsequent decisions and repository-specific constraints.

Decision precedence:

- The project owner's explicit instructions in the current task and later direct decisions.
- Confirmed decisions in the latest project direction documents.
- Durable principles in the Bible.
- Existing repository behaviour and verifiable technical facts.
- Agent proposals, which must be labelled as proposals.

Do not treat an example, speculative quest, candidate module or open question in the Bible as an approved implementation requirement unless it is explicitly selected by the owner.

---

## 3. Confirmed artistic direction

**THE VENDING MACHINE IS THE WORLD ITSELF.**

The machine is not a portal into a separate fictional world. Its internal system is the world the visitor explores. The archive, places, rooms, memories, inventory, receipts, recordings, maintenance systems, cycles and anomalies are parts of one enormous mechanism.

JIHANKI is a liminal art game built from material gathered during a real journey through Japan. Liminality should emerge from thresholds, ordinary infrastructure, absence, recurrence, time, sound, memory and unexpected but meaningful associations.

The machine's internal rules should be coherent even when its purpose is unexplained.

Core principles:

- Curiosity and attentive exploration over winning, scores or compulsory completion.
- Dreamlike navigation, but authored meaningful relationships rather than arbitrary randomness.
- The documentary archive remains the real substrate. Fiction may frame or transform presentation, never falsify provenance.
- Clearly distinguish documentary, interpretive and fictional content.
- The machine is a presence, not a chatty mascot or omniscient narrator.
- Quiet, intimate, curious and occasionally uncanny; not relentlessly frightening.
- Mobile-first usability is a release requirement.
- Mystery must never make basic navigation, reading, settings, mute, back or exit behaviour confusing.

Do not build a generic Japanese-themed RPG, tourism checklist, cyberpunk skin, conventional horror game, social platform, leaderboard or XP grind. Do not copy distinctive assets, sprites, characters, maps, music, sound or locations from Yume Nikki, LSD: Dream Emulator, GERMS, Garage or other references.

---

## Binding owner decision: one JIHANKI application

Before implementation, read `docs/project/JIHANKI_MACHINE_INTEGRATION_CONTRACT.md`. This is a binding project-owner decision.

**The existing JIHANKI cabinet application is the only player-facing game environment.** The original physical cabinet remains the persistent frame throughout gameplay. Game-world scenes, rooms, clues and internal machine spaces are rendered inside the existing CRT/screen content area (currently `#screen-content`) or another explicitly approved cabinet surface.

Do not create or use `game.html`, a separate full-page game shell, a separate start page, an iframe, or a navigation destination that takes the visitor away from the original machine. Do not merely copy the cabinet's visual style into a second game.

Separate JavaScript modules, game-state logic, schemas, structured scene data and save namespaces are allowed. They are internal implementation boundaries, not separate applications. A scene/room/region is a view or content state inside the machine, not a separate browser page.

Preserve the existing cabinet, CRT, selectors, coin/HOME/pickup controls, archive and service functions. The complete playable loop must happen while the visitor remains in the original JIHANKI application. Any earlier prompt, ADR or implementation note that suggests a standalone game page is superseded by this owner decision.

## 4. First assignment: audit, then implement

Do not attempt to implement the entire Bible in one pass. The first implementation target is a small playable vertical slice.

### Phase 0 — Repository and design audit

Inspect the actual repository before proposing a new architecture. Establish:

- current branch, commit and working-tree state;
- application entry points and script/module loading order;
- archive schema and stable record IDs;
- current machine view and transaction state machine;
- current collection, inventory, receipts and browser-local storage;
- discovery, relationships, geography, chronology and memory traces;
- personality, anomalies, maintenance and event logging;
- sound and listening systems;
- media manifest and source asset inventory;
- validators, CI, deployment, service worker and offline behaviour;
- mobile, keyboard and accessibility behaviour;
- existing tests and developer commands.

Produce a concise audit with:

1. Existing feature inventory.
2. Current architecture and script dependency map.
3. Storage-key and migration risk register.
4. Archive-to-game integration map.
5. Rendering-approach Architecture Decision Record (ADR).
6. Approved first-slice implementation plan.
7. Blockers or decisions that genuinely require the owner.

Do not spend the entire task writing documents. Once the audit is sufficient and the baseline is safe, proceed with implementation using the Bible's recommended defaults.

### Phase 1 — Vertical slice: Cabinet Forecourt

The Bible's default first vertical slice is **Cabinet Forecourt**. Do not silently replace it with another scene or project concept.

Build one small, polished, playable area that proves the machine-world thesis.

Required scope:

- recognizable cabinet / forecourt starting environment;
- consistent inspect/focus interaction model;
- at least one transition into a second internal or adjacent space;
- meaningful interactive hotspots rather than making every pixel clickable;
- one collectible game object;
- one short optional discovery/quest chain with two or three conditions;
- notebook, field-impression or receipt feedback;
- browser-local state persistence;
- ambient sound with explicit mute/volume control, respecting browser autoplay rules;
- keyboard and touch operation;
- obvious and reliable return to the cabinet.

Target experience: a new visitor can explore for roughly 5–10 minutes, discover one optional secret, understand that the machine is the world, and return to the hub without help.

Use existing archive content through stable IDs where appropriate. The previously discussed Satyam 1 trace may be used as a later archive-integration test after verifying its records and relationships. It is not an automatic substitute for Cabinet Forecourt.

Do not build a large map, many rooms, a complete quest catalogue or extensive fictional lore before this slice is playable and evaluated.

---

## 5. Technical architecture constraints

Preserve the existing application as the host. Do not immediately migrate to Phaser, PixiJS, a 3D engine or another framework.

First prove a constrained 2D/2.5D or DOM/CSS/Canvas vertical slice using the current stack. Any renderer migration requires an actual technical spike and ADR comparing:

- intended camera and spatial interaction;
- mobile performance and bundle cost;
- keyboard, touch and accessibility support;
- integration with the cabinet interface;
- media loading, caching and offline behaviour;
- long-term maintenance complexity.

Keep responsibilities separate:

- Archive data remains canonical and independent from game progression.
- Existing `js/interaction-model.js` remains responsible for cabinet views and transaction lifecycle; it is not the universal game-state engine.
- Game state is serializable, deterministic, versioned and browser-local initially.
- Scenes, objects, quests and conditions are data-authored and schema-validated.
- Reuse stable archive IDs. Do not duplicate source records into game data.
- Rendering is separate from condition evaluation and state transitions.
- Use a constrained condition vocabulary, not arbitrary executable JavaScript in content files.
- Save data supports safe migration, corruption recovery, export/import and confirmed reset.
- Existing collection, museum, receipts and preferences must not be overwritten or repurposed accidentally.

The Bible proposes candidate modules including `game-state.js`, `world.js`, `player.js`, `objects.js`, `quests.js`, `puzzles.js`, `world-events.js`, `soundscape.js`, `save-manager.js` and `game-ui.js`. These are responsibility candidates, not a mandate to create every module immediately. Build the smallest coherent architecture required by the vertical slice.

Use deterministic events and conditions. Randomness may select optional ambience or cosmetic variants, but must not hide critical content or control essential progression.

---

## 6. Game design requirements

Use the Bible's verbs as the starting vocabulary: inspect, listen, move, collect, use, compare, operate, record and wait. The first slice should demonstrate only a coherent subset.

Game components should reinforce the machine-world:

- scenes and rooms are internal regions or presentations of archive clusters;
- distinguish archive records, game objects and interpretive artifacts;
- quests are meaningful invitations to notice, connect, test, interpret or change something;
- puzzles are observational and relational: correspondence, sequence, spatial, audio, mechanical, temporal or semantic;
- rewards offer access, knowledge, useful objects, traces, new relationships or changed perception;
- receipts, inventory, notebook and map are diegetic but understandable;
- anomalies have authored triggers, eligibility rules, cooldowns, recognizable feedback and recovery;
- time and seasonal changes never hard-gate essential content;
- quietness and waiting can be active design, but never punitive idle timers.

Do not implement combat, health, lives, XP, leaderboards, grind-based crafting or mandatory dialogue trees unless the owner explicitly changes direction.

---

## 7. Documentary integrity, content rights and truth layers

Every game content item must be classified:

- `documentary`: supported by source media, testimony, archive records or citations;
- `interpretive`: an attributed reading or hypothesis based on material;
- `fictional`: authored game content.

Keep provenance attached to source records. Link scenes and objects to archive IDs; do not copy source content into game definitions.

Do not:

- invent dates, places, people, events or factual relationships;
- turn real archive participants into fictional characters or quest-givers without explicit consent;
- treat shared geography alone as proof of a relationship;
- mutate or replace original source media as a side effect of gameplay;
- delete suspected duplicates without direct comparison and owner approval;
- present fictional scenes or props as unaltered documentary media;
- reuse copyrighted game sprites, music, characters or other assets without permission or a valid licence.

All new content must have stable IDs, provenance, truth layer, rights/consent status, author/editor, source associations, accessibility notes and review status.

---

## 8. Mobile, accessibility and performance

Mobile is the primary target. Test narrow portrait phone, larger phone, tablet and desktop.

Requirements:

- touch-first controls, clear focus and adequate tap targets;
- keyboard navigation and visible focus;
- no hover-only interactions;
- readable text at default browser zoom;
- comfortable contrast;
- captions/transcripts for meaningful speech and essential audio clues;
- visual equivalents for audio-only clue information;
- master volume, ambience/effects controls and full mute;
- no autoplay before a user gesture;
- reduced-motion mode and no essential flashing;
- reliable back, close, pause and exit paths;
- responsive imagery and lazy loading;
- no uncontrolled animation loops;
- performance checks on mobile and low-power devices.

A mystery about the world is acceptable. A mystery about how to close a panel is not.

---

## 9. Testing and quality gates

Discover and run the repository's actual commands and validators. Do not invent test results.

At minimum, add or extend tests for:

- state transitions;
- condition evaluation;
- quest progression and repeat behaviour;
- save serialization, migration, reset and recovery;
- scene entry, exit and return;
- archive ID resolution and provenance;
- keyboard and touch navigation;
- mute and reduced-motion behaviour;
- regression of existing archive browsing, search, map, chronology, collection, receipts and maintenance.

Run relevant schema, archive, interface, relationship, document, geography and media-manifest validation. If browser automation is available, test a complete short play path in mobile and desktop viewports.

Do not declare the vertical slice complete unless its acceptance criteria are demonstrated. If a check cannot be run, state why.

---

## 10. Multi-agent operation

You are the integration owner. Delegate only bounded tasks with:

- exact input documents;
- allowed paths and forbidden paths;
- expected output and acceptance criteria;
- required evidence/tests;
- branch/commit expectations.

Use `docs/agents/AGENT_DELEGATION_GUIDE.md` and `docs/agents/templates/AGENT_TASK_BRIEF_TEMPLATE.md` when available.

Rules:

- No two agents edit the same file concurrently.
- Parallelize read-only audit, reference research, asset inventory and isolated tests first.
- Do not split the first vertical-slice runtime across agents until the architecture and interfaces are agreed.
- Keep shared runtime integration under one owner.
- Agents must report changed paths, assumptions, source evidence, tests and commit SHAs.
- Review and integrate agent contributions deliberately.
- Do not give an agent authority to merge, deploy, delete archive material or change main.

If subagents are unavailable, perform the work sequentially and use the same role boundaries as a checklist.

---

## 11. Required deliverables for the first implementation pass

1. A playable Cabinet Forecourt vertical slice.
2. Repository and architecture audit.
3. ADR for rendering and significant architecture decisions.
4. Scene/object/quest data definitions and validation schema.
5. Documented game-state and save model.
6. Automated tests and actual command results.
7. Known limitations and deferred Bible phases.
8. Changed-file and commit summary.
9. A short playtest script for a collaborator unfamiliar with JIHANKI.
10. Screenshots or a short capture of the playable flow when the environment supports it.

If the entire slice cannot be completed, deliver the most coherent, testable increment and state precisely what remains. Do not hide incomplete work behind placeholder UI.

**Final instruction:** Build the smallest playable experience that proves the machine is a world. Preserve the real archive, let the player discover its internal logic, and do not overbuild before the first playtest.
