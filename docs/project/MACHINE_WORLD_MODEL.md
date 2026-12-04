# JIHANKI — Machine-World Model

**Status:** Working design model, 1 December 2026  
**Decision:** The vending machine is the world itself.  
**Scope:** Artistic ontology, experience architecture and design constraints; not a specification for immediate full implementation.

## 1. Core statement

The vending machine is not a portal that transports the visitor into a separate fictional world. The vending machine is the world.

Its internal system contains the archive, places, rooms, memories, inventory and machine states. These are different parts of one enormous mechanism.

The world may be presented through a web interface, a CRT-like screen, a network, a set of room-like clusters, maps, text, sound and changing machine states. A literal 3D interior is not required. The requirement is conceptual coherence: every part should feel as though it belongs to the same machine.

The machine's purpose and origin may remain unexplained. Its rules should still be consistent.

### 1.1 One persistent player-facing host

The current JIHANKI cabinet application is the host for the complete experience. The physical cabinet remains the persistent outer frame, and the existing CRT/screen presents archive views, internal rooms, machine states, clues and game-world scenes. These are view/content states inside the same application, not separate web pages or independent game shells.

The game engine, scene definitions, quest logic and save system may be separate code/data modules. That separation is internal to the implementation. It must not create a second player-facing application. The visitor must be able to play the complete approved slice while remaining in the original JIHANKI cabinet interface. See `JIHANKI_MACHINE_INTEGRATION_CONTRACT.md` for the binding technical interpretation.

## 2. The four layers

### 2.1 Surface — the cabinet

The visible vending machine is the surface and body of the world.

Existing components include:

- the cabinet artwork;
- eight selectors;
- the CRT display;
- credit display;
- physical controls and interaction areas;
- pickup and receipt-related interface elements;
- machine lighting, sound and visual feedback.

The surface is not just decoration. It teaches the visitor how to interact with the world. It should preserve the physical metaphor while making essential controls understandable.

### 2.2 Operation — the machinery

This is the system that governs what the machine can do.

Existing and potential components include:

- stock and availability;
- selection and dispensing;
- credits and transactions;
- receipts;
- collections and souvenirs;
- maintenance and service states;
- machine personality and feedback;
- local event and encounter state.

These systems need an internal logic. For example, a record may have a catalogue availability state, but one visitor's selection must not consume it for every other visitor when the implementation has no shared backend. A local receipt is an artefact of that visitor's interaction, not evidence of a real transaction.

### 2.3 Internal geography — the world inside

The machine's archive is not just a list of records. Its places, events and relationships form an internal geography.

Possible units:

- **Object:** one photograph, video, sound, document or work.
- **Room / region:** a contextual cluster of records associated with an event, place, subject or project.
- **Route:** a documented real-world journey or a curated sequence with an explicitly stated basis.
- **Network:** the wider set of typed relationships between fragments.
- **Threshold:** a transition between two records, rooms, times, people or contexts.

A room is a presentation and navigation structure over existing archive records. It should not require duplicated copies of those records.

Geographical representations must distinguish real-world location data from an artistic arrangement inside the machine.

### 2.4 Memory — accumulated state

The machine has two distinct memory domains:

1. **Authored archive memory:** stable records, documents, provenance and curated relationships maintained in the repository.
2. **Visitor-local memory:** the actual encounters, collections, receipts, traces and preferences stored in that visitor's browser.

Do not confuse these domains. Visitor-local state must not rewrite the shared archive. The interface should explain what persists across reloads and how the visitor can clear local state.

## 3. Mapping the existing interface

| Existing feature | Machine-world interpretation                                         | Design responsibility                                                                                                             |
| ---------------- | -------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Eight selectors  | Access systems into archive contents                                 | Make them feel like part of one operating cabinet                                                                                 |
| CRT              | Current machine presentation surface and in-cabinet scene viewport   | Show records, game-world scenes, internal rooms and machine states inside the same cabinet application without losing orientation |
| Credits          | Machine input / transaction state                                    | Keep feedback consistent and comprehensible                                                                                       |
| Stock            | What the machine can present                                         | Do not imply shared depletion where none exists                                                                                   |
| Dispensing       | Making an archive object available                                   | Connect the action to a clear record and pickup state                                                                             |
| Pickup slot      | Transfer point between machine and visitor                           | Signal when an item is ready                                                                                                      |
| Receipt          | A trace of an encounter or interaction                               | Link back to source and contextual relationships                                                                                  |
| My Collection    | Visitor's chosen inventory                                           | Keep browser-local and distinguish from archive stock                                                                             |
| Chronology       | Temporal structure of the internal archive                           | Preserve actual dates and their precision                                                                                         |
| Memory Map       | Geographic structure of the archive                                  | Preserve actual place anchors and precision                                                                                       |
| Exploration      | Movement across authored connections through cabinet/CRT view states | Explain why one fragment leads to another without leaving the host application                                                    |
| Search           | Direct lookup into machine contents                                  | Keep accessible; it is not a failure of exploration                                                                               |
| Maintenance      | Deeper operational layer                                             | Reveal optional system information without breaking controls                                                                      |
| Memory traces    | Conditional discoveries from encountered records                     | Document trigger, effect and persistence                                                                                          |

This table is a conceptual mapping, not a claim that every existing feature already behaves like a full machine-world.

## 4. Visitor movement inside the machine

A possible interaction loop is:

**Select → Dispense → Encounter → Connect → Affect the system → Return**

It is not a compulsory quest. A visitor can stop after any stage, search directly, enter through chronology or geography, return to the cabinet, or leave.

The machine should not react to every action. Some encounters should remain quiet and self-contained. State changes should be reserved for moments where a response adds meaning.

## 5. How the machine can reveal its depth

Prefer gradual revelation over a tutorial explaining the whole system.

Examples:

- At first, a selector appears to open a simple category. Later, relationships show that its contents are distributed across several internal regions.
- A receipt initially records a dispensed item. A later discovery makes it possible to follow the receipt back into the visitor's encounter history.
- An event cluster is first presented as a room-like collection. Later, the same location appears from a different date or companion account.
- Maintenance mode reveals how a few machine functions relate to the archive.
- A familiar machine message changes after a defined sequence of encounters.

These are prototype ideas, not approved feature requirements.

## 6. Consistency rules

1. The machine's internal rules should remain coherent even when its purpose is unexplained.
2. The archive's factual content and provenance must remain stable.
3. Artistic presentation may change context, ordering or emphasis, but must not silently alter the source record.
4. Every room, path or hidden discovery should use existing records where possible rather than duplicating content.
5. The visitor must be able to close, return, save, mute and navigate without solving a secret.
6. Local visitor memory must remain distinct from shared archive data.
7. Stock and credits must not simulate server-side transactions or global scarcity unless such a system is explicitly built.
8. Liminality should emerge from thresholds, recurrence, absence, time, sound and association — not from visual noise alone.
9. A visitor can explore one object or many regions without completing the whole machine.
10. The interface remains mobile-first and accessible.
11. The existing JIHANKI cabinet application remains the sole player-facing host. Rooms and regions are presented within its CRT/cabinet surfaces; a separate game page or app shell is not permitted.

## 7. First prototype sequence

### Prototype 1 — One room

Select one documented event with several kinds of material. Create a room-like presentation that groups the existing photographs, sound, documents and recollections without duplicating catalogue records.

**Test:** Does it feel like a place inside the machine, while remaining clear about the real event represented?

### Prototype 2 — One receipt path

Make one existing receipt or newly designed receipt preserve a path fragment: the selected record, a meaningful context link and a return action.

**Test:** Does the receipt become a useful memory object rather than just decorative paper?

### Prototype 3 — One maintenance reveal

Create one optional service state that exposes a deeper relationship or system message.

**Test:** Does it reveal something about the machine without blocking archive access?

### Prototype 4 — One state change

Make one small cabinet or CRT detail change after an authored sequence of encounters.

**Test:** Is the change discoverable, meaningful, reversible or resettable, and clearly separate from documentary truth?

Do not implement all four at once. Prototype them individually, test on a phone, and keep the ones that genuinely strengthen the work.

## 8. Out of scope for now

- A mandatory 3D walkable vending-machine interior.
- A fictional explanation of who built the machine.
- A machine character that narrates every interaction.
- A separate fantasy lore system unrelated to the Japan archive.
- Global shared inventory or cloud-based visitor accounts.
- Conventional levels, scores, leaderboards or compulsory completion.
- Replacing the current archive navigation before the machine-world prototype has been tested.
- A separate player-facing game application, `game.html` destination, full-page game shell or iframe that takes the visitor away from the existing cabinet.

## 9. Questions for later design work

- Does the CRT show the whole internal world, or only the current region?
- Are the eight selectors fixed categories, or can their meaning shift with machine state?
- What makes a collection a private inventory rather than a second copy of the archive?
- Can a room be entered from multiple records and still preserve the visitor's return context?
- What should the visitor see when a record has no confirmed relationships?
- How much of the maintenance system is visible?
- Should the machine remember only the current visit, or some local state across visits?
- How can the internal geography preserve the actual travel geography without becoming a conventional map-only experience?

These questions can guide prototypes. They do not need to be answered all at once.

## 10. Archive and game are one system

The archive is not an external catalogue that the visitor leaves the game to browse. It is the machine-world's documentary substance and the central content system of the art game. Exploration is the experiential structure through which visitors encounter that material; archive browsing, reading, listening, searching and collecting are already forms of play.

A visitor may enter through the Memory Map, a physical selector, Search, Chronology, a receipt, a collection item, a sound recording, a memory trace or a contextual relationship. These are not separate products or modes of engagement. They are different entry points into the same system.

### 10.1 Existing system responsibilities

| System                                  | Place in the machine-world                                                     |
| --------------------------------------- | ------------------------------------------------------------------------------ |
| Memory Map                              | Real-world geography, place-based entry and spatial orientation                |
| Chronology                              | Actual temporal structure of events, visits and works                          |
| Search                                  | Direct retrieval of machine contents                                           |
| Archive selectors                       | Tactile category access to canonical records                                   |
| Artifact viewer                         | Inspection of source material, long-form documents, media and provenance       |
| Relationships / Memory Archaeology      | Evidence-aware connections and authored transitions                            |
| Collection / Museum                     | Visitor's chosen shelf and curated ways of revisiting source records           |
| Game Pocket                             | Objects and fragments used by investigations; separate from archive collection |
| Receipts                                | Trace of machine operations and meaningful encounters                          |
| Events / visit trail                    | Visitor-local sequence of encounters and returns                               |
| Memory Traces                           | Authored paths through existing records when supported by their relationships  |
| Field Impressions / notebook            | Personal interpretive response, clearly attributed to the visitor              |
| Sound Lab                               | Instrument for exploring and recombining field-recording families              |
| Archive Listening                       | Listening catalogue for composed musical works                                 |
| Maintenance                             | Deeper operational view of the same machine                                    |
| Personality / Quiet Signals / Anomalies | Restrained machine response to authored, meaningful conditions                 |

No subsystem should be duplicated simply to make it feel more game-like. Its existing owner remains authoritative; gameplay should coordinate and enrich it.

### 10.2 The record encounter loop

One canonical archive record may be encountered through a scene, selector, map pin, chronology entry, search result, receipt, collection or relationship. Each route resolves to the same stable record ID and existing artifact viewer.

From that record, the visitor may inspect its source, read its context, listen, follow a verified relationship, compare it with another item, collect it, preserve a receipt, use it as evidence in an investigation or add a personal note. Not every record needs every affordance. The purpose is to keep the archive materially present inside play rather than reduce it to background texture.

### 10.3 Separation of data, unity of experience

Keep the data domains distinct while presenting them as one world:

- Authored archive data and source media are canonical and immutable during visitor play.
- Documentary provenance, testimony, recollection, interpretation and fiction retain explicit distinctions.
- Game progression, fictional objects, quest flags and scene state remain in the game-state namespace.
- Archive Collection and receipts retain their existing storage and transaction responsibilities.
- Visitor path history and notebook entries remain local and resettable.
- Map coordinates and chronology represent real evidence; machine geography and authored scene order are interpretive presentation structures.

The visitor should feel one coherent experience; the implementation should preserve clean ownership, stable IDs and reliable recovery.

### 10.4 Unity test

A new room, scene or mechanic is integrated only when it can identify its archive material, reuse the correct existing subsystem, preserve return context, maintain truth/provenance and create a meaningful action beyond a decorative link. If it duplicates Search, map, chronology, artifact viewing, Collection, receipts, listening or maintenance, revise the design instead.

## Owner-correction briefs — current owner decisions and verification

Before using this document as the basis for a new task, implementation, design revision or QA pass, read the [Owner-Correction Briefs index](../implementation/owner-correction-briefs/README.md) and inspect every relevant brief. These briefs collect explicit owner findings from review of the integrated application, including bugs, incorrect UI/design, confusing interactions and implementation suggestions. A relevant brief supersedes conflicting older instructions or assumptions in this document. Record related brief/item IDs in the task and handoff. Track resolution in the original brief; mark an item SOLVED only after the requested change is actually implemented and verified at an exact commit SHA. For UI/interaction changes, include representative real-browser/device evidence. Do not mark a defect solved from documentation edits or automated tests alone.
