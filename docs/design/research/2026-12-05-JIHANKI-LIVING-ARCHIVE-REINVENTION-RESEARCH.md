# JIHANKI — Living Archive and Systemic Experience Research

**Research date:** 5 December 2026  
**Repository reviewed:** ilyaminineli/jihanki-site  
**Working branch:** game-design  
**Reviewed source baseline:** 7fc7c93e138ba0a80ffb4ed4a3e00db8d3100b2d (repository tree inspected before this documentation update)  
**Research status:** Design research and repository-specific synthesis; not a human playtest or runtime acceptance report  
**Companion specification:** [Living Archive Experience and System Architecture](../../superpowers/specs/2026-12-05-jihanki-living-archive-design.md)

---

## 1. Executive summary

JIHANKI should move away from a discrete game layer that asks visitors to enter a separate play mode, learn a scene-specific set of actions, complete a prescribed investigation and then return to the archive. The stronger direction is an **immersive, systemic archive**: the archive, cabinet, map, chronology, records, sound, collection, receipts, maintenance and visitor history coexist as parts of one environment. Visitors create their own routes by acting on real archive material and on the machine systems that already frame it.

The phrase _immersive sim_ is useful here as a design philosophy, not as a promise to recreate a large first-person 3D simulation. JIHANKI does not need physics, combat, NPC schedules or an expensive world simulator. It needs a small number of coherent rules that make the existing website feel like a place and a machine whose parts respond to one another. The visitor should be able to ask, “What happens if I inspect this, compare it with that, listen here, follow this route, preserve this item or return later?” and receive a comprehensible response grounded in the archive or in clearly authored machine fiction.

The central design shift is:

> **Do not put a game on top of the archive. Make the archive and the machine into one system of discoverable affordances.**

The current repository already has many of the ingredients: a persistent cabinet, eight archive selectors, a Memory Map, Chronology, Search, typed record relationships, Collection, receipts, Sound Lab, Archive Listening, Memory Traces and Maintenance. The README describes these as parts of the same application, and the development roadmap already states that the archive and game should share records, geography, chronology, sound and return logic. The main problem is therefore not a lack of features. It is that the parts can still feel like separate destinations and some game-specific systems ask visitors to follow an abstract interaction grammar rather than act naturally on the archive material.

The recommended course is to:

1. Preserve the existing JIHANKI cabinet and archive as the sole player-facing application.
2. Reconcile the two game runtime paths and their differing state/save contracts before extending gameplay.
3. Make archive records, places, works, documents and machine components addressable entities with optional, context-specific affordances.
4. Reuse existing owners—record viewer, map, chronology, search, relationship graph, Collection, receipts, audio and maintenance—instead of creating game-only duplicates.
5. Let visitors create meaning through inspection, comparison, listening, spatial and temporal navigation, operating machine systems, preserving a path and revisiting material.
6. Remove or demote opaque “AI-like” behaviours that produce mystery without evidence, meaningful choices or understandable consequences.
7. Make authoring modular and verifiable, so a new interaction can be attached to an existing entity through data rather than a bespoke branch in a large renderer.
8. Validate the direction with unfamiliar human visitors before expanding the world.

A successful JIHANKI experience should feel lifelike because its systems are coherent, responsive, layered and grounded—not because it pretends to be an autonomous AI character.

## 2. Repository baseline and evidence boundaries

### 2.1 What is already present

The repository README identifies the following as existing parts of the cabinet experience:

- Eight physical archive selectors for photographs, video, music, sound, UTAU, documents, notes and performances.
- Memory Map, Chronology, Search and record relationships.
- Collection and receipts.
- Sound Lab and Archive Listening.
- Memory Traces and Maintenance.
- A persistent cabinet, CRT and shared artifact window in the canonical index.html application.

The current data architecture also provides a useful basis:

- The archive catalogue in data/archive.js provides stable record IDs and media metadata.
- M10 has moved long-form documents into individually addressable files under data/documents/ and date-organised accounts under data/events/.
- data/documents/index.json is the document manifest, data/documents/search-index.json is generated visitor-facing search data, and data/events/index.json is a date-oriented projection.
- Editorial provenance, claims and citations are retained in data/editorial/documents/ sidecars and are excluded from visitor rendering and search.
- The canonical relationship graph is separated into typed relationship data under data/relationships/.
- Game definitions currently live under data/game/, while game and cabinet behaviour is implemented through JavaScript modules.

M10 proves that narrow, independently editable content files can be introduced while preserving stable IDs and public content. It is a sound precedent for the next authoring and interaction-data milestones. It does not mean that every remaining data source should immediately be split into thousands of files.

### 2.2 Existing friction reported by the project owner

The owner reports that the game mechanics feel separate from the main site, overly straightforward, difficult to understand without knowing how to play, and sometimes too much like artificial or AI-generated mechanics. The desired alternative is a world in which systems and archive elements coexist and the interaction between them creates the experience.

This is an important product signal, but it should not be misreported as a completed user study. The repository contains an uncoached comprehension playtest protocol, but its status says no participant session has yet been conducted. An AI-assisted source walkthrough is also documented as supplemental evidence, not a human playtest.

### 2.3 Technical findings that affect the design

The post-M10 code review records two game-runtime paths: the classic-script runtime used by the live cabinet and a parallel ES-module core/app path used by some tests and validation. Their state fields, condition vocabularies and save implementations are not identical. That is a concrete maintenance risk: the system being validated is not yet guaranteed to be exactly the system visitors are playing.

The same review identifies a large cabinet host with scene-specific rendering and action mapping, duplicated schema definitions, and the need for a single authoritative runtime contract. These are not reasons to build a bigger framework. They are reasons to consolidate ownership before making the gameplay more systemic.

The current game already has two materially different strands:

- **Three Marks / Return Channel:** an explicitly fictional mechanism investigation. It should only remain prominent if people can understand the causal relationship between the paper slip, relay, pipe signal and machine response.
- **Memory Weave / Uno-Misaki:** an archive-led investigation using canonical records and typed relationships. It should not make the visitor feel they are completing a checklist just to reveal a prewritten answer.

Both strands should be evaluated as existing material, not treated as a mandate to build more rooms.

### 2.4 What this research does not claim

This document is a synthesis of the research report, repository documentation and source-level review. It does not claim that:

- The proposed interaction model has been tested with unfamiliar visitors.
- Every current mechanic is broken or should be deleted.
- A full immersive-sim genre implementation is technically or artistically necessary.
- The current branch passes new tests merely because its existing documentation cites earlier green CI runs.
- The archive contains facts or relationships not already present in its canonical records and evidence.

Every proposed mechanic must be proven against actual content, a visitor need and a coherent machine response.

## 3. Design precedents and transferable principles

### 3.1 Immersive-sim philosophy: systems before scripted solutions

A useful definition of immersive-sim design focuses on coherent world rules, interacting systems, understandable affordances and multiple ways to approach a situation. The important part is not first-person perspective or a specific genre checklist. It is the player’s ability to experiment with a system and receive a response that follows from the system’s rules.

For JIHANKI, this translates into a limited but powerful principle: one entity may participate in several systems. A photograph can be inspected, opened on the map, compared with another view, placed into a personal path and connected to a field recording. Those actions should be available because of what the record is and how it is connected—not because the visitor entered a special puzzle room.

A visitor should not need to discover a secret sequence of arbitrary buttons to use a photograph. The challenge should be noticing which relationship matters and deciding what to do with it.

### 3.2 Systemic narrative: meaning emerges from interactions

Systemic narrative describes story as the result of interacting inputs, state and rules rather than only as a fixed sequence of authored beats. JIHANKI can use a modest version:

- A record supplies an entity and its source context.
- A relationship supplies a reason to follow another entity.
- A visitor action changes local visit or investigation state.
- A machine subsystem presents a response or a new way to inspect the material.
- The visitor’s path gives the encounter a personal sequence.
- A receipt or notebook entry preserves what happened without converting an interpretation into fact.

This is enough to make interactions produce meaning without inventing a synthetic narrator or building a full simulation engine.

### 3.3 Museum and archive interpretation: invite participation without obscuring the source

Interactive museum experiences can move visitors from passive reading toward looking, listening, comparing and handling representations of material. The transferable lesson is not to add interaction everywhere. It is to make the interaction deepen the encounter with an object and preserve a clear route back to the source.

JIHANKI should therefore show the original record first, then offer the contextual tools that help visitors explore it. The record viewer remains the canonical place for the source; a machine scene can frame or juxtapose it but should not replace it with a paraphrase.

### 3.4 Accessibility and legibility are part of immersion

Mystery can exist in a system’s larger meaning. It should not exist in the basic operation of a control. The first-time visitor should understand what can be selected, what will happen, how to go back, what is saved and whether sound is necessary.

A quiet, legible machine is more convincing than a cryptic interface that hides essential controls. Every audio-dependent action needs a visual or textual equivalent. Keyboard, touch, screen-reader names, readable typography, reduced-motion preferences and mute behaviour remain first-class design requirements.

## 4. The proposed concept: a living archive-machine

### 4.1 One environment, many ways to enter

JIHANKI remains one environment. The visitor may enter through the Memory Map, a selector, search, chronology, a receipt, a collection item, a recording, a maintenance view or a contextual relation. The visitor does not have to “start the game” to begin participating.

The experience can still have spatial rooms, internal machine spaces and authored investigations. They are contextual arrangements of existing entities and machine systems—not separate products with their own navigation and duplicated content.

### 4.2 A living archive is not an AI simulation

“Lifelike” should mean:

- Records have temporal and spatial relationships.
- Repeated places, viewpoints and sounds become meaningful when compared.
- The machine has understandable operational state.
- A visitor’s actions can leave a local, revisitable trace.
- Some systems are quiet until an action gives them context.
- Sound, image, text, map and chronology reinforce one another.
- The machine responds consistently to the material being explored.

It should not mean fake live activity, random notifications, generated backstory, an AI persona that comments on every action, arbitrary anomalies, pretend online users or a time system that has no connection to the archive.

### 4.3 The visitor’s role

The visitor is an explorer, listener, reader, archivist and occasional operator. They may form a hypothesis, build a route, revisit an image or make a sound composition. They are not required to finish a campaign, solve a puzzle, collect every object or interpret every record.

A single photograph or a short listening session can be a complete encounter. A longer investigation may emerge naturally when the visitor follows several meaningful connections.

### 4.4 A more natural loop

Use this as the overall experience grammar:

**Notice → Inspect → Follow / Compare / Listen → Act if meaningful → Observe the machine → Preserve or leave → Return**

This is not a compulsory sequence. The visitor can enter, stop, wander or return at any point.

## 5. Interaction model: entities, affordances and shared systems

### 5.1 Entities

Use canonical IDs for the things the archive already contains:

| Entity type       | Examples                                                                  | Existing owner to reuse                           |
| ----------------- | ------------------------------------------------------------------------- | ------------------------------------------------- |
| Archive record    | Photograph, audio recording, video, music, performance, note              | Archive catalogue and record viewer               |
| Document          | Diary, field note, research, project dossier, companion account           | Modular document reader                           |
| Event / visit     | Dated day, festival, expedition, visit sequence                           | Event index and chronology                        |
| Place             | Site, town, route, region, unresolved location                            | Geography and Memory Map                          |
| Work / project    | Video artwork, composition, performance, research project                 | Archive catalogue and document links              |
| Relationship      | Same visit, same location, source material, later work, companion account | Typed relationship graph                          |
| Machine component | Selector, CRT, pickup, receipt printer metaphor, maintenance panel        | Machine interaction model                         |
| Visitor trace     | Viewed, compared, saved, listened, personal note                          | Local history, Collection, receipts and game save |

Do not copy the same record into a scene or a quest. A scene, route or composition references the canonical entity ID.

### 5.2 Affordances belong to the entity context

A record may expose one or more actions. These should be optional, understandable and specific to that record:

- Photograph: inspect, zoom, compare, locate, trace to the visit, preserve.
- Audio: listen, compare with a related place or document, open in Sound Lab, preserve.
- Document: read, compare dates, follow referenced records, revisit a named place.
- Video or artwork: view, follow credits and sources, compare with source material.
- Place: open map, inspect visits, compare repeated visits, follow a documented route.
- Machine component: inspect state, operate, read status, view maintenance context.

Not every entity should have all actions. The profile exists to describe real affordances, not to fill a standard checklist.

### 5.3 Shared interaction vocabulary

Prefer a small set of human-readable actions, with the target and result provided by context:

| Verb     | Visitor meaning                              | Typical result                                               |
| -------- | -------------------------------------------- | ------------------------------------------------------------ |
| Inspect  | Look closer at this thing                    | Canonical source or focused detail                           |
| Follow   | Continue along a stated relationship         | Another record, place, event or work                         |
| Compare  | Put two or more things alongside one another | A difference, recurrence or shared context becomes visible   |
| Listen   | Hear the source or a documented relation     | Audio playback or an accessible transcript/visual equivalent |
| Locate   | See where this belongs                       | Map, route or geographic context                             |
| Operate  | Change a machine or mechanism state          | Deterministic, understandable response                       |
| Preserve | Keep this for later                          | Visitor-local collection, path or receipt                    |
| Reflect  | Add a personal interpretation                | Attributed visitor note, never a canonical fact              |

The existing eight round controls may remain part of the current cabinet contract during the transition. This research does not authorize changing their geometry or handlers before a new interaction prototype and owner review. The goal is to avoid making visitors learn a separate, scene-specific action system as the long-term interaction model.

### 5.4 Relationships remain evidence-aware

The relationship graph is the connective tissue. Keep the existing distinction between typed archive relationships and geographic co-location. A shared place alone does not prove that two records document the same event or visit.

Every curated connection should explain:

- What kind of relationship exists.
- Which canonical entities support it.
- Whether it is documentary, recollected, interpretive, uncertain or fictional.
- What the connection does not establish.

Visitor-created hypotheses should be stored as personal interpretations, not added to the public relationship graph.

## 6. What to retain, transform or demote

| Current system / mechanic                                           | Direction                                                   | Reason                                                                                                                       |
| ------------------------------------------------------------------- | ----------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Original cabinet, CRT, archive selectors and shared artifact window | Retain                                                      | Core identity and the strongest diegetic interface                                                                           |
| Memory Map and Chronology                                           | Retain and connect more deeply                              | Give the archive spatial and temporal structure                                                                              |
| Search and canonical record viewer                                  | Retain                                                      | Preserve direct access and source integrity                                                                                  |
| Typed record relationships                                          | Retain and expose contextually                              | Already support evidence-based exploration                                                                                   |
| Collection and receipts                                             | Retain, clarify their roles                                 | Useful memory and return mechanisms; keep separate from game inventory                                                       |
| Sound Lab and Archive Listening                                     | Retain and contextualise                                    | Let real recordings and works become instruments of exploration                                                              |
| Maintenance and stock/availability                                  | Retain, but make operational state legible                  | Machine systems can create meaningful consequences when grounded                                                             |
| Memory Traces and field impressions                                 | Transform                                                   | Turn fixed trails into optional contextual pathways and visitor history, not mandatory quests                                |
| Memory Weave                                                        | Redesign                                                    | Preserve the archive relationships, remove checklist-like progression and make following/ comparing sources a natural action |
| Three Marks                                                         | Re-evaluate as optional authored fiction                    | Keep only if the causal relation between objects and machine response is understandable without coaching                     |
| Personality / anomalies / quiet signals                             | Demote, disable by default or remove after usage audit      | Opaque or random reactions can feel like synthetic “AI behaviour” rather than meaningful archive responses                   |
| Generic game inventory / quest flags                                | Minimise                                                    | Retain only state that gives a specific object or system a real purpose                                                      |
| Scene-specific action banks and separate puzzle mode                | Retire as the long-term model, subject to control migration | They encourage a separate game mental model and make the visitor learn a new interface                                       |

These are design directions, not proof that a particular runtime module is dead or safe to delete. Before removal, inspect all callers, persistence keys, public APIs and regression tests.

## 7. Authoring and data architecture

### 7.1 Separate source content from interaction metadata

The archive should remain the factual source. Interaction profiles describe how a visitor may engage with an entity; they must not rewrite archive metadata.

A future modular structure may look like:

- data/archive/ — stable catalogue records split into independently editable entity files and a canonical manifest.
- data/documents/ and data/events/ — the already-migrated M10 document/event model.
- data/relationships/ — the canonical evidence-aware graph.
- data/experience/records/ — optional interaction profiles keyed by archive record ID.
- data/experience/places/ — optional place affordances and context.
- data/experience/spaces/ — compositions of existing entity IDs, not duplicated source objects.
- data/experience/mechanisms/ — declarative machine mechanisms and their state transitions.
- data/experience/ambience/ — authored sound/visual state profiles with deterministic triggers.
- schemas/ — versioned contracts for each authorable data type.

This is a target proposal. These experience directories do not yet constitute an implemented runtime contract.

### 7.2 A record interaction profile

A future profile should describe:

- Stable profile ID and canonical entity ID.
- Entity type and truth layer.
- Available affordances and the finite handler each uses.
- Contextual label and short explanation visible to the visitor.
- Prerequisites and resulting state changes, where meaningful.
- Related source/relationship IDs and limits.
- Persistence rules: transient, visit-local, browser-local or authored/shared.
- Accessibility alternative and return path.

A profile must not embed executable JavaScript, generate factual prose at runtime or create a parallel copy of a source record.

### 7.3 Keep the runtime small

JSON defines content, state names, permitted handlers and conditions. JavaScript defines the deterministic engine that interprets those declarations. Do not build an unrestricted scripting language, plugin runtime or visual quest builder before several real content examples prove the contract.

### 7.4 Editing should become narrow and verifiable

A contributor should be able to:

1. Find the canonical entity by stable ID.
2. Edit its source metadata or document in its existing owner.
3. Add or change an optional interaction profile that references the entity.
4. Add a relationship only when supported and correctly typed.
5. Run focused validators to discover broken IDs, unsupported handlers, missing source references and generated-index drift.
6. Preview the effect in the existing cabinet without changing the canonical source record.

M10's document migration is the precedent for this workflow. Catalogue and experience-profile modularisation should follow only after schemas, validators and compatibility tests are approved.

## 8. Making JIHANKI feel lifelike

Use connected, authored signals rather than an all-purpose artificial personality.

### Temporal life

Show actual dates, intervals, revisits, sequences and gaps. A second visit can change how the first is understood. Do not invent daily events or simulate real-time archive activity.

### Spatial life

Let one place appear through its photographs, recordings, diary references, mapped route and later artistic use. Distinguish exact coordinates, approximate places, named sites and unknown locations.

### Material life

Let the machine's stock, selection, receipt, pickup and maintenance functions have consistent meanings. A machine can be quiet, unavailable, interrupted or ready for service when its authored state says so. Do not use fake scarcity to create a game economy.

### Acoustic life

Use actual field recordings and composed works as source material. Let ambience respond to foreground playback and machine state, but never make sound mandatory for understanding.

### Visitor memory

Preserve a local trail of selected encounters, comparisons, receipts and personal notes. The visitor should be able to return to the same sources and see why they saved them.

### Quiet presence

Use a few authored visual or sound cues where they support a known context. Silence and inactivity should also be valid machine states. The system should not interrupt every visitor action with a synthetic response.

## 9. Onboarding without a tutorial wall

The first encounter needs only enough guidance for a visitor to begin:

- Show the visitor that the machine's existing controls open different kinds of material.
- Give one clear invitation to inspect or follow something visible.
- Keep a persistent, understandable route back to home and a temporary route back to the previous context.
- Reveal other actions only where they have a target and a reason.
- Explain the result of an operation in plain language.
- Keep deeper mystery in the archive or machine-world, not in hidden control semantics.

A visitor should be able to explore without knowing the phrase “immersive sim”, “truth layer”, “affordance” or any project-specific terminology.

## 10. Human evaluation questions

The redesign should be tested with unfamiliar visitors, not only the project owner or agents. The most useful observations are:

- Can the visitor identify what is interactive without a tutorial?
- Do they know what a control will do before activating it?
- Do they understand how archive records, map, chronology, sound and relationships are connected?
- Do they move naturally between ordinary browsing and deeper exploration?
- Do machine responses feel caused by their actions and by the material?
- Can they stop and return without losing their context?
- Do they discover something that changes how they understand an earlier record?
- Can they distinguish documentary evidence, recollection, interpretation, fiction and their own notes?
- Does the system feel alive without seeming random, fake or “AI-generated”?
- Can they use it with sound off, keyboard input, a screen reader or a narrow mobile viewport?

Do not measure success only by puzzle completion, time-on-task or number of clicks. A quiet, self-directed path can be successful.

## 11. Recommended sequence

The research is translated into M11–M17 in the companion development roadmap:

1. Rebase the experience direction and establish one truthful runtime/UX baseline.
2. Make the archive and interaction content easier to index, validate and edit.
3. Introduce entity-bound affordances through a small, deterministic interaction runtime.
4. Make machine and environment systems respond coherently to real archive and visitor context.
5. Redesign one existing archive cluster as an integrated systemic prototype.
6. Improve the authoring workflow based on real editing tasks, then consider a local workbench.
7. Expand only after unfamiliar-player tests establish that the interaction model is legible and valuable.

No source media, archive text, relationships or current player-facing behaviour should be changed as part of this research document alone.

## 12. References

These references informed the design principles. They are useful design perspectives, not proof that a particular JIHANKI mechanic will succeed.

- RSD, [“Immersive Sim” is a Design Philosophy, not a Genre](https://rosodudemods.wordpress.com/2020/12/14/immersive-sim-is-a-design-philosophy-not-a-genre/), 14 December 2020. A design essay on system coherence, experimentation and emergent solutions.
- Game Developer, [What are we talking about when we talk about systemic narrative?](https://www.gamedeveloper.com/design/what-are-we-talking-about-when-we-talk-about-systemic-narrative). A discussion of narrative as inputs, state, rules and outputs that can be consumed by other systems.
- Museo dei Bambini, [The Art of Storytelling through Interactive Museum Design](https://www.museodeibambini.it/the-art-of-storytelling-through-interactive-museum-design/). A practical design discussion of visitor participation, sensory presentation and narrative cohesion in exhibitions.

## 13. Repository sources reviewed

- README.md — product identity, cabinet systems and repository map.
- docs/README.md — documentation ownership and required agent workflow.
- docs/project/DEVELOPMENT_MILESTONES.md — existing integrated experience principles and M0–M10 history.
- docs/project/POST_M10_GAMEPLAY_AND_ARCHITECTURE_REVIEW.md — dual-runtime, schema, control and host ownership findings.
- docs/project/ART_GAME_DIRECTION.md and docs/project/JIHANKI_ART_GAME_DESIGN_BIBLE.md — artistic direction and existing machine-world model.
- docs/design/JIHANKI_GAMEPLAY_DIRECTION.md — current control and save boundaries.
- docs/ARCHIVE_DRIVEN_GAMEPLAY_VISION.md and docs/ARCHIVE_DRIVEN_GAMEPLAY_EXECUTION_PLAN.md — existing Memory Weave / Uno-Misaki evidence contracts.
- docs/superpowers/specs/2026-12-05-modular-archive-data-architecture-design.md and its implementation plan/progress ledger — completed M10 architecture.
- data/README.md — current modular document/event model.
- data/game/ and js/game/ — current game data/runtime paths.
- js/discovery.js and data/relationships/ — existing archive discovery and typed relationship ownership.
- js/inventory.js, js/receipts.js, js/maintenance.js, js/soundscape.js, js/memory-traces.js and js/field-impressions.js — existing machine and visitor-memory systems.

**Research conclusion:** JIHANKI does not need more artificial game features. It needs a shared, understandable system in which real records, machine functions, visitor actions and authored fiction can interact without losing their distinct identities.
