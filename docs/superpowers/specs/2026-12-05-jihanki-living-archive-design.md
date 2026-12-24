# JIHANKI — Living Archive Experience and System Architecture

**Status:** Owner-directed strategic specification; documentation approved for planning, runtime implementation remains gated

> **Strategic status (7 December 2026):** This 5 December document remains design research and product-direction context. The authoritative milestone order and implementation architecture are now [Main Development Milestones](../../project/DEVELOPMENT_MILESTONES.md) and the [7 December Archive-to-Immersive-Sim Architecture](2026-12-07-jihanki-archive-to-immersive-sim-architecture.md). Use this document where compatible; do not use its earlier sequencing as the active task plan.
> **Date:** 5 December 2026  
> **Branch:** game-design  
> **Research input:** [Living Archive and Systemic Experience Research](../../design/research/2026-12-05-JIHANKI-LIVING-ARCHIVE-REINVENTION-RESEARCH.md)  
> **Roadmap:** [Development Milestones](../../project/DEVELOPMENT_MILESTONES.md)

## 1. Product decision

JIHANKI is to be developed as a **living archive-machine**: one continuous, explorable environment in which canonical archive material, machine systems, contextual spaces and visitor-local memory coexist. The visitor does not leave the archive to enter a separate game. They operate, inspect, follow, compare, listen to, preserve and revisit things within the same JIHANKI cabinet.

The project may draw on immersive-sim philosophy—coherent rules, interacting systems, contextual affordances and multiple ways to proceed—without adopting the full technical or genre expectations of a large 3D immersive sim.

**Core statement:**

> The archive is the material. The machine is the interface and operating environment. The visitor's actions reveal relationships and change their local path through the material.

The desired result is not an archive decorated with game badges, nor a puzzle game that happens to contain real photographs. It is a system where the material and its interactions create the experience.

## 2. Binding principles

1. **One world, one application.** The original JIHANKI cabinet in index.html remains the only player-facing application. No separate game page, application shell, iframe or duplicated navigation is permitted.
2. **Canonical material first.** A visitor can always return to the actual record, document, recording, work or place context. A game scene may frame the material but does not replace it.
3. **Entities are shared, interactions are contextual.** Scenes, map, chronology, search, audio and investigations reference the same stable entity IDs. Do not copy archive records to create game content.
4. **Mechanics emerge from relationships.** New actions should exploit a meaningful relation between records, places, dates, sounds, works, objects or machine state. Do not build generic puzzle tasks without a source- or machine-based reason.
5. **A mechanic must be legible.** The visitor should understand the action, target, likely result and way back. Mystery can concern what the material means, not how a control operates.
6. **Optional depth, no compulsory campaign.** A single record, listening session or map exploration can be a complete visit. No visitor is required to finish quests or collect everything.
7. **Authored, deterministic responses.** Machine responses are based on explicit content and state. Randomness or delayed behaviour is allowed only when its role is clear, bounded, optional and recoverable.
8. **Preserve truth layers.** Documentary source, recollection, interpretation, uncertainty, fiction and visitor-authored notes remain distinguishable and attributed.
9. **Reuse subsystem owners.** The archive viewer, relationship graph, map, chronology, search, Collection, receipts, audio, Sound Lab, Archive Listening, maintenance and machine transaction system retain their responsibilities. No parallel game-only replacement.
10. **Accessibility is part of immersion.** Every essential action has a readable, keyboard/touch-accessible route and a non-audio equivalent where sound carries information.

## 3. Definition of “living”

“Living” means coherent response and revisitable context, not artificial intelligence or a simulated online world.

JIHANKI feels lifelike when:

- A place can be encountered through several genuine records and visits.
- A sound can be followed to its source event, place or later work when that relation is supported.
- A date changes the visitor's understanding of a sequence.
- A record can be compared with another and the interface helps the visitor see the relevant difference.
- Machine operations have stable states and visible consequences.
- A visitor's local path, saved items and notes can influence their own next encounter.
- A quiet return to a previously visited record reveals continuity without inventing new facts.

The machine must not pretend that other visitors are currently using it, that stock is globally changing, that an online world is live, or that a generated AI persona has independent knowledge.

## 4. Experience model

### 4.1 One shared encounter path

The project-wide interaction grammar is:

**Notice → Inspect → Follow / Compare / Listen → Operate where meaningful → Observe → Preserve or leave → Return**

This is an optional grammar rather than a mandatory quest loop. Visitors may enter at a selector, map pin, search result, receipt, recording, chronology event or saved item.

### 4.2 Shared entity types

The interaction system may reference these canonical types:

- Archive record.
- Long-form document or event.
- Place or route.
- Person, role or credited collaborator.
- Creative work or project.
- Typed relationship.
- Machine component or machine state.
- Visitor-local trace, note, collection item or receipt.

Every referenced archive entity must resolve to a stable ID. Scene and space definitions are compositions over those entities, not copies of them.

### 4.3 Affordances

An affordance is an available, meaningful action on an entity in its current context. It is not a generic list of buttons.

Examples:

- A photograph may expose inspect, compare, locate, follow-to-visit and preserve.
- A field recording may expose listen, compare-with-place, open-in-Sound-Lab and follow-to-work.
- A diary may expose read, inspect-date, follow-mentioned-records and compare-with-recording.
- A place may expose locate, browse-visits, follow-route and compare-views.
- A machine component may expose inspect-state, operate, status and maintenance.

Profiles are optional. If an action adds no new meaning beyond opening a canonical link, prefer the link.

## 5. Interaction architecture

### 5.1 Separation of source, experience and execution

The target has four layers:

| Layer                          | Owns                                                                                                            | Does not own                                                           |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| Canonical archive              | Stable IDs, source media, public catalogue metadata, document/event bodies and source truth                     | Visitor progression or game logic                                      |
| Experience definitions         | Entity affordances, space compositions, mechanism definitions, contextual presentation and authored transitions | Source-record facts or executable code                                 |
| Runtime and subsystem adapters | Deterministic conditions, actions, state changes and calls to existing machine/archive owners                   | Duplicated source data or parallel viewer/map/audio/collection systems |
| Visitor-local state            | Encounter history, saved path, personal notes, game-local mechanism states and optional discoveries             | Canonical archive truth, shared stock or source relationships          |

The visitor should experience one world; the implementation preserves these ownership boundaries.

### 5.2 Target content layout

The following is a target proposal, not a directory structure to create wholesale in this documentation commit:

- data/archive/ — independently editable catalogue entities plus canonical index/manifest. This is the eventual destination for the current data/archive.js catalogue after migration tests exist.
- data/documents/ and data/events/ — retain the completed M10 modular model.
- data/editorial/ — retain the validation-only sidecars and public/private-to-visitor boundary already established by M10; repository files are not secrets.
- data/relationships/ — remain the one canonical typed relationship graph.
- data/experience/index.json — registry of experience profiles.
- data/experience/records/ — optional record affordance profiles keyed by archive record ID.
- data/experience/places/ — optional location interaction profiles.
- data/experience/spaces/ — spatial/contextual compositions referencing canonical entity IDs.
- data/experience/mechanisms/ — declarative machine mechanisms and bounded transitions.
- data/experience/ambience/ — authored sound/display responses with deterministic triggers.
- schemas/experience/ — versioned schema contracts for profiles and references.

Do not create empty directories or placeholder runtime files before the corresponding schema, validator and read path are implemented.

### 5.3 Interaction profile contract

A record or place profile should eventually contain:

- schemaVersion and stable profile ID;
- canonical entity type and entity ID;
- optional truth layer for authored framing, without overriding the source record's layer;
- optional presentation hint;
- a list of affordances;
- each affordance's stable ID, human verb, finite handler ID, target reference, availability conditions, effects, visitor feedback, source/relationship references and persistence scope;
- accessibility alternative and return context.

No arbitrary JavaScript, expression strings, eval-like conditions, LLM prompt execution or unbounded action scripting may appear in content data.

### 5.4 Finite handler registry

The runtime exposes an explicit finite set of handlers. Initial candidates for M13 proof are:

- open canonical record;
- follow canonical relationship;
- open place on map;
- open event in chronology;
- compare selected records;
- listen to canonical audio;
- open selected source in Sound Lab;
- add record to Collection;
- add current encounter to a visitor-local path;
- operate a declared machine mechanism;
- open maintenance/status context.

These are design candidates, not existing API names. M13 must map each approved handler to one existing subsystem owner or an explicitly scoped new adapter. The authoring system must reject unknown handlers.

### 5.5 Mechanism contract

A mechanism definition should express:

- named state variables with explicit types/defaults;
- permitted inputs and input targets;
- transitions with readable preconditions;
- deterministic effects and feedback;
- reset/recovery semantics;
- save scope and migration version;
- accessible visual/text representation for any sound or visual cue.

Mechanism data describes permitted behaviour. The runtime executes it. A special-case mechanic may use custom JavaScript only when a reusable model demonstrably cannot express its core behaviour, and the exception must be narrowly owned, tested and documented.

## 6. Lifelike system design

### 6.1 Allowed sources of change

A system may respond to:

- a visitor action;
- a known archive relation;
- a documented place/date/sequence;
- a visitor-local visit or saved-path state;
- a declared machine operation or service state;
- an authored scene transition.

It must not invent facts or imply a live shared world when no server exists.

### 6.2 Ambient and machine behaviour

Sound, display and machine state should follow the existing shared owners:

- One audio engine and one mute/volume preference.
- Foreground media should suppress or duck ambience appropriately.
- Quiet states and silence are valid.
- Stock/availability states must remain accurate to the current local model; they cannot claim a visitor's action depleted a global supply.
- Maintenance messages should communicate real authored operational states, not become a random cryptic narrator.
- Personality, anomaly and delayed-signal systems should be reviewed individually. Default behaviour should be off or restrained until a concrete use case, deterministic trigger, cooldown, explanation and visitor opt-out are demonstrated.

### 6.3 Truth and authorship

Every interaction must preserve the distinction between:

- documentary source;
- recollection or testimony;
- interpretive association;
- uncertain identification or relation;
- authored fiction;
- visitor-authored hypothesis or note.

A visitor-created hypothesis remains private/local unless explicitly exported and reviewed as a separate contribution. It never mutates the canonical graph automatically.

## 7. Human-facing UX contract

- Do not require a separate game-start ritual to make archive functions interactive.
- Keep the cabinet and its ordinary orientation point visible and stable.
- Show only actions that have a valid target in the current context.
- Use contextual labels that explain the verb and target (for example, “Compare these two views”), not internal mechanic names.
- Make the consequence visible immediately after an action.
- Preserve ordinary navigation and temporary return context.
- Keep the canonical source visible or one clear action away.
- Do not require sound, rapid timing, colour-only recognition, obscure sequences or tiny labels.
- Allow wandering, a one-record visit and early exit to remain valid experiences.

## 8. Disposition of current mechanics

| Current mechanic/system                                | Target treatment                                                                                                                |
| ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------- |
| Cabinet, CRT, archive selectors, record viewer         | Retain as core world and access system                                                                                          |
| Memory Map, Chronology, Search, typed relationships    | Retain and connect through shared entity IDs                                                                                    |
| Collection, receipts, visitor history                  | Retain with distinct data ownership and clearer contextual use                                                                  |
| Sound Lab and Archive Listening                        | Retain; connect actual source audio and work relationships                                                                      |
| Maintenance and stock states                           | Retain where behaviour is operationally meaningful and honest                                                                   |
| Memory Traces and field impressions                    | Convert from fixed trigger-driven trails into optional, contextual paths                                                        |
| Memory Weave                                           | Preserve its archive evidence and caveats; redesign its interaction to avoid checklist progression                              |
| Three Marks                                            | Re-evaluate as optional authored fiction; retain only if uncoached participants understand its causal mechanism                 |
| Personality, anomalies, Quiet Signals                  | Restrain, make opt-in, or remove after call-site and persistence audit if they do not add meaningful archive or machine context |
| Scene-specific action mapping and separate puzzle flow | Treat as transitional implementation, not the long-term visitor interaction model                                               |

No code or data deletion is implied by this table. Each removal requires call-site, save-key, test and migration review.

## 9. Runtime and migration constraints

The post-M10 review identified two runtime paths with non-identical contracts. M11 must establish one authoritative production domain runtime before new systemic mechanics are implemented.

Migration requirements:

- Map all live cabinet calls and test calls to the production runtime.
- Preserve the current archive and cabinet APIs through adapters during migration.
- Version and migrate or preserve existing save data.
- Separate game-local state from machine transaction state, Collection, receipts and canonical records.
- Move one responsibility at a time; no all-at-once rewrite of machine.js or cabinet-host.mjs.
- Keep current behaviour available until replacement tests cover the same real cabinet route.
- Validate the exact branch head; older CI references are historical evidence only.

## 10. Authoring and editing workflow

M10's document model is the pattern for maintainable content. Extend the idea carefully:

1. The author locates a canonical entity through an index/registry.
2. Source facts are edited only in the entity's canonical data owner.
3. Optional experience behaviour is authored in a separate profile that references the canonical ID.
4. Relationship edits occur only in data/relationships/ and include a type, evidence basis and qualification.
5. Space definitions compose existing IDs and never duplicate source objects.
6. Validators check schema, IDs, paths, handler names, references, truth layers, persistence and generated indexes.
7. A preview route shows the content in the existing cabinet; it does not run a parallel application.

The first editing interface should be a documented file/manifest workflow and a CLI. A browser workbench is a later option only after the data contracts and common editing operations have been validated.

## 11. Non-goals and anti-patterns

Do not introduce:

- a second application, page, fullscreen shell or duplicate navigation;
- a general-purpose AI character or runtime LLM narrator;
- random clues, unexplained delayed messages or fake system activity;
- arbitrary game currency, XP, levels, leaderboards, streaks or forced completion;
- cloned source records or a second archive relationship graph;
- a generic RPG inventory that duplicates Collection;
- a large custom engine, unbounded scripting language or visual quest editor before real authored content proves the need;
- more rooms or a larger lore system as a substitute for integrated interactions;
- a backend, account or cloud save by implication.

## 12. Acceptance gates

The direction is ready to progress from documentation to implementation when:

- The research, artistic direction, roadmap, authoring guide and agent workflow all point to this specification.
- Existing owner-correction briefs are reviewed and no design conflict is hidden.
- The current archive and subsystem owners are mapped to one source of truth.
- The dual-runtime risk and migration strategy are recorded as M11 work.
- At least one unfamiliar visitor's baseline session has been recorded, without treating AI walkthrough evidence as human acceptance.
- A pilot entity cluster has enough confirmed records and typed relationships to support several distinct meaningful interactions.
- One interaction profile and one mechanism profile have a validated example and an accessible visitor route before broad authoring begins.

**This specification approves the direction and documentation model. It does not by itself approve deleting current mechanics, changing cabinet geometry, altering archive source content, migrating saves or rewriting runtime code. Those changes require the milestone task brief, implementation plan, tests and owner review.**
