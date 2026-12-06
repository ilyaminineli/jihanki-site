# JIHANKI — Development Milestones

**Planning baseline:** 5 December 2026  
**Status:** Owner-directed integrated art-game roadmap  
**Primary target:** Mobile browser, with desktop parity  
**Canonical working branch:** game-design  
**Canonical host:** Existing JIHANKI application in index.html

This roadmap develops JIHANKI as one integrated exploratory art game. The archive is not a separate website or a collection of optional features attached to a game. It is the material, geography, evidence, sound, memory and relationship system through which the game exists. The game is not a separate layer placed on top of the archive. It is the way the archive becomes an explorable, responsive experience.

The project should feel like one continuous work: a visitor operates JIHANKI, encounters its actual records and places, follows relationships, listens, compares, collects, interprets and gradually discovers how the machine holds the archive together. The Memory Map, categories, Search, Chronology, artifact viewer, Collection, receipts, Sound Lab, Archive Listening, Museum, Maintenance, memory traces and machine behaviour are all parts of this experience. The CRT is the concise operating surface; the existing machine-owned artifact window is the expanded reading and interaction surface for longer game elements. Both are part of the cabinet, not separate experiences.

**Architecture invariant:** JIHANKI itself is the game. The existing vending-machine application is the sole player-facing host. The original cabinet remains the persistent frame; the CRT and integrated machine surfaces present archive material, internal machine spaces, investigations and system states. No separate game page, second application shell, iframe or external game destination is permitted. Code and data may remain modular. See JIHANKI_MACHINE_INTEGRATION_CONTRACT.md.

**Experience invariant:** archive and game must not feel like two products or two navigation systems. They may have different presentation states and interaction rhythms, but they share the same world, controls, record identities, geography, chronology, sound system, visitor history and return logic. A scene should lead naturally into source material; source material should be able to lead naturally into scenes, connections and investigations.

**Owner-correction invariant:** read docs/implementation/owner-correction-briefs/README.md and all relevant briefs before every affected task. JH-UI-001 is currently open and remains binding. Physical HOME returns from game mode to ordinary JIHANKI home while preserving game progress; BACK TO TRACE is the separate in-context return from an archive view to the saved game scene. These are machine states within one work, not evidence of separate products.

## Current implementation snapshot — 5 December 2026

The roadmap must be read against the live implementation, not as a list of unbuilt concepts. At branch HEAD 3bf9d7203d68b009e094d5cab5f69e799808533d, the active game world contains three in-CRT scenes: Cabinet Forecourt, Return Channel, and Memory Weave.

- Three Marks is an implemented fictional mechanism investigation with distinct power/vibration and cycle/rhythm conditions, recoverable wrong-state feedback, a game-local Carbon Slip and Return-Channel Rubbing. It is not documentary material.
- Memory Weave is an implemented archive-led investigation using photo-251, photo-206, daily-2026-07-25, sound-12, and tunnel.
- Two curated connections are implemented: uno-misaki-two-views (documentary) and uno-misaki-field-to-work (interpretive). The active engine requires every endpoint to be viewed, confirms idempotently, and creates source-linked game Field Notebook entries. The caveats in data/game/world.json are part of the design contract.
- tests/game-archive-connections.test.mjs covers endpoint prerequisites, multi-record provenance, idempotency, persistence/export-import and legacy save compatibility.
- QA run 47025417854 and Archive/Browser run 47025417915 both passed at the snapshot HEAD. The latter includes desktop/mobile Chromium QA and archive/reference validation.

**Current development priority:** do not add more rooms or another archive cluster yet. Run an uncoached evaluation of both existing investigations, verify that the Memory Weave route is discoverable and understandable, and correct only evidenced UX or gameplay friction. CI is not unfamiliar-player, physical-device, screen-reader, or owner acceptance.

This snapshot supersedes older statements in this roadmap that only photo-02 is a documentary anchor, that Memory Weave is not implemented, or that a second archive thread still needs to be created. The archive/game architecture and branch lock remain unchanged.

---

## 1. The integrated experience

### 1.1 The game is the primary experiential structure

JIHANKI should be understood and designed as an art game whose world is made from the existing archive and the vending machine that presents it.

- The archive supplies the actual places, events, people, images, video, sound, music, documents, testimony, performances and creative works.
- The machine supplies the physical interaction grammar: selectors, CRT, credit/selection, dispensing, pickup, receipts, shelves, collection, maintenance and machine responses.
- The game supplies attentive exploration: inspection, listening, comparison, navigation, object use, inference, contextual discovery, changed states and personal paths.
- The visitor's local history supplies a personal route through the shared authored material.

Do not describe the game as a mode that visitors enter after leaving the archive. A visitor may move between a map, photograph, sound, document, internal room or maintenance view, but all are encounters within JIHANKI. The distinction between archive view and exploration view is a contextual interface state, not a product boundary.

The normal JIHANKI home remains the stable orientation point, with Memory Map as its primary entry into the archive-world. Returning HOME does not erase or invalidate the visitor's discoveries. A saved game context can be resumed through the machine's own navigation.

### 1.2 Five rules for the entire game

These are binding creative and editorial rules for interface copy, archive captions, scene writing, clues, receipts, machine messages, sound descriptions, quests, research and future content. They translate the project's editorial direction into practical game-wide constraints.

1. **Show the material before interpreting it.** Describe what a photograph shows, what a recording contains, what happened, where it happened and who made it before adding an interpretation. Do not append a symbolic reading to every record. Let actual material carry the experience. Interpretation belongs where it adds something specific: a project essay, an authored scene, a relationship note or a visitor's own notebook.

2. **Keep documentary, recollection, interpretation and fiction distinguishable.** Preserve the source and provenance of real photographs, recordings, documents, places and people. Attribute personal recollection. Mark uncertainty plainly and only where it matters. Fictional machine objects, invented transcripts, impossible spaces and authored events must remain identifiable as fiction. Fiction may frame or connect a real record; it must not silently rewrite what the record proves.

3. **Use the machine voice only where the machine is speaking.** Short operational language belongs in machine UI, selectors, receipts, stock notices, service messages, diagnostics and deliberately authored fiction. Documentary captions and research writing should use direct human language. Do not make every archive record sound like an enigmatic system log.

4. **Make every connection concrete and legible.** When one record leads to another, say why: same event, same place, companion account, chronological sequence, source/derivative work, sound or visual correspondence, documented route, or explicitly interpretive association. Avoid vague labels and stacked abstractions. State uncertainty directly. Do not invent links to make the world feel dense.

5. **Reward attention, not completionism.** The game should reward noticing, listening, comparing, remembering, returning and forming one's own interpretation. Discovery can provide access, knowledge, an object with a purpose, a changed machine response or a new route. Do not rely on XP, levels, leaderboards, streaks, artificial scarcity, arbitrary timers, forced collection or a compulsory main plot. A quiet self-contained encounter is a complete experience.

A mechanic, screen, sentence or piece of content that violates these rules requires revision or an explicit owner-approved exception.

### 1.3 One continuous loop

The shared JIHANKI loop is:

**Orient → Encounter → Inspect / Listen → Connect → Act / Collect → Reflect → Revisit**

A visitor may enter at any point. They can arrive through Memory Map, a physical selector, Search, Chronology, a receipt, Collection, Sound Lab, a memory trace or a contextual link. They encounter an archive record or machine state, follow a meaningful relationship, investigate or simply stay with it, then return, collect, write, listen or continue.

Not every encounter needs a quest, puzzle, object or state change. Do not add a game mechanic where a direct archive interaction is more meaningful. Conversely, do not leave an archive function as a detached website panel when it can become an integrated part of exploration.

### 1.4 Shared world, distinct data responsibilities

The visitor should experience one world, but the implementation must preserve clear ownership:

- Canonical archive records and stable IDs remain in data/archive.js.
- Long-form source text remains in independently addressable files under data/documents/ and data/events/. Editorial claims and citations remain in validation sidecars under data/editorial/documents/.
- Source media and exact file provenance remain unchanged.
- Typed archive relationships remain evidence-aware; shared geography alone does not prove a relationship.
- Game scenes, quest conditions, fictional objects and progression remain in the game data/state layer.
- Visitor-local collection, receipts, path history, notebook and game progression remain local to the visitor's browser unless a separately approved backend/privacy design is introduced.
- Archive collection and purchase transactions remain distinct from game inventory and discoveries.

Scenes and rooms should reference canonical archive IDs rather than duplicate source records. A game discovery may add a visitor-local trace or change a game-state flag; it must not mutate documentary source data.

---

### 1.5 Experience hierarchy

The visitor should encounter one continuous hierarchy of meaning rather than a menu of unrelated features:

- **Place:** a real location, remembered location or explicitly fictional internal region provides spatial orientation.
- **Encounter:** a canonical photograph, recording, document, work, event or machine object gives the visitor something concrete to notice.
- **Connection:** geography, chronology, typed relationships, sound correspondence or an authored clue gives a reason to continue.
- **Investigation:** the visitor inspects, listens, compares, operates or uses an object when the material supports that action.
- **Interpretation:** the visitor forms a reading, follows a hypothesis or adds a clearly attributed personal impression.
- **Memory:** the visitor may retain the record, receipt, trace or path and return to it later.

The machine is the persistent host of all six. None is a separate product or mandatory stage. A single photograph may be a complete encounter; a longer investigation may move through every level.

## 2. Existing archive and machine systems: integration map

Every existing subsystem should have a clear role in the same game. New systems must reuse these owners instead of creating parallel versions.

| Existing system                         | Role in the integrated art game                                                                 | Required relationship                                                                                                                            |
| --------------------------------------- | ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Physical cabinet and eight selectors    | The persistent body and tactile access points of the world                                      | Preserve geometry, selector labels, category IDs and machine-owned handlers                                                                      |
| CRT / screen-content                    | Immediate presentation surface for records, scenes, clues, maps, status and service views       | Keep scenes concise; use the existing artifact window for deeper reading and expanded game interactions                                          |
| Artifact / machine window               | Expanded reading and interaction surface for canonical records and game-owned long-form content | Reuse the machine-owned #artifact overlay and public dialog adapter; preserve the prior CRT scene and focus context; never create a second modal |
| Memory Map                              | Geographic orientation and access to place-based encounters                                     | Preserve real place anchors and precision; show visitor path separately from real-world route                                                    |
| Archive categories                      | Physical and semantic entry points into source material                                         | Categories remain useful during exploration; do not hide documentary content behind puzzles                                                      |
| Search / discovery                      | Direct retrieval and relationship navigation                                                    | Search remains an accessible way into the world, not a failure to explore                                                                        |
| Relationships / Memory Archaeology      | The authored connective tissue between records                                                  | Display the reason and epistemic status of each relationship                                                                                     |
| Chronology                              | Temporal structure and sequence of events/works                                                 | Preserve actual dates, date precision and uncertainty                                                                                            |
| Artifact / record viewer                | Deep inspection of a canonical source record                                                    | Reuse the existing viewer; preserve return context and add BACK TO TRACE when appropriate                                                        |
| My Collection / museum                  | Visitor's chosen shelf of archive records and personal curation                                 | Keep distinct from game inventory; remain browser-local                                                                                          |
| Game inventory / Pocket                 | Fictional or acquired objects used in investigations                                            | Reference source records where relevant; never behave as archive stock                                                                           |
| Receipts                                | Machine-language traces of selections, acquisitions and discoveries                             | Link back to the source record and the visitor's path where relevant; do not imply a real shared transaction                                     |
| Events / visit trail                    | Visitor-local history and sequence of encounters                                                | Distinguish viewed, deliberately followed, collected and completed                                                                               |
| Memory Traces                           | Curated, evidence-aware trails through existing records                                         | Connect trails to game investigation only when the record relationships justify it                                                               |
| Field Impressions / notebook            | Visitor-authored interpretation and personal observations                                       | Label as interpretive; keep local and exportable                                                                                                 |
| Museum / curated views                  | A way to encounter collections and thematic groupings                                           | Integrate as authored exhibitions within the same machine-world                                                                                  |
| Sound Lab                               | A playable instrument for recombining field textures and discovered sound families              | Reuse its existing AIR, MACHINE, VOICES and TONES model; do not build a second mixer                                                             |
| Archive Listening                       | Catalogue and listening space for composed musical works                                        | Keep distinct from field-sample mixing while remaining part of the same exploration                                                              |
| Audio engine                            | Shared machine ambience, cues, state changes and foreground-media coordination                  | One owner for mute, fades, playback arbitration and accessibility                                                                                |
| Personality / Quiet Signals / Anomalies | Restrained responses to meaningful visitor and archive conditions                               | Authored triggers, cooldowns, reset rules and non-intrusive feedback                                                                             |
| Maintenance / service terminal          | Deeper operational reading of the same machine                                                  | Reuse existing service infrastructure; preserve safe exit and essential navigation                                                               |
| Stock / credits / dispensing            | The cabinet's original selection and transaction metaphor                                       | Do not use archive purchase credits as generic quest energy; no global scarcity without a real backend                                           |

A feature is not fully integrated merely because a link to it exists. Integration means the feature shares record identity, machine state, navigation context, data ownership, audio/accessibility behaviour and a reason to exist in the same experience.

---

## 3. Development milestones

Milestones describe outcomes, not dates. Work may overlap where dependencies allow, but the acceptance gates should be met in order. The roadmap is not a mandate to build every proposed room or mechanic.

## M0 — Preservation, branch integrity and project baseline

**Purpose:** Establish a safe, reproducible baseline and preserve all work that is not yet on main.

### Work

- Keep feature and art-game development on the game-design branch or an explicitly approved successor branch; do not make direct changes to main during feature work.
- Inventory current main, game-design and other relevant off-main work before reconciliation or cherry-picking. Preserve the full game-design branch history, game implementation, tests, layouts, owner corrections, briefs, handoffs, QA reports, sound work and design documents.
- Record exact HEAD SHA, branch relationship, modified files, CI status and media manifest.
- Identify canonical runtime files versus historical or superseded prototypes. Retain historical implementation records where useful, but do not treat a superseded standalone game shell as an approved player-facing architecture.
- Confirm backup and restore procedures for archive data, structured documents, media, game definitions and browser-local state.
- Document the commands for archive, media, schema, interface, game and test validation.
- Preserve the existing cabinet geometry, assets and source media as a known reference state.

### Acceptance

- A known commit can be restored and the branch's off-main work is accounted for.
- No unreviewed change is written to main.
- All canonical archive and game-related files are inventoried.
- Validation procedures can be run from the documented environment.
- No source media, archive record, owner brief or unmerged work is removed as part of baseline cleanup.

## M1 — Unified product identity, editorial rules and system design

**Purpose:** Make the game/archive relationship the governing product concept before further feature work.

### Work

- Adopt the experience premise in section 1: the game is the primary experiential structure; the archive is its documentary and audiovisual substrate.
- Retire wording that frames the game as merely an optional feature placed over or behind a separate archive website. Keep technical terms such as game mode only when describing an internal runtime state.
- Add and apply the five game-wide editorial rules in all task briefs, design documents, prompts and content review.
- Produce a complete integration map for existing archive and machine systems. Identify the canonical owner for each function and prohibit duplicate implementations.
- Define the shared vocabulary for encounter, record, source, evidence, recollection, interpretation, fiction, trace, investigation, object, room, route, receipt, collection and game inventory.
- Define how ordinary JIHANKI home, Memory Map, archive selectors, contextual exploration and HOME/return coexist. HOME restores ordinary JIHANKI home and preserves game progress; BACK TO TRACE restores the saved in-context investigation.
- Describe the visitor experience without promising a mandatory quest, linear campaign, completion percentage or conventional RPG progression.
- Ensure privacy and local-storage wording reflects the actual implementation.

### Acceptance

- The bible, artistic direction, machine-world model, integration contract and milestones express the same integrated product direction.
- A first-time visitor should not perceive an archive product and a separate game product.
- Every existing subsystem has one defined responsibility and a clear integration path.
- The five editorial rules are included in content and implementation review criteria.
- Owner corrections remain linked and unresolved items are not marked solved by documentation alone.

## M2 — Cabinet-native interface, CRT art direction and control integration

**Purpose:** Make the experience feel and operate as one physical machine in every state.

### Work

- Preserve the original cabinet artwork, proportions, 904 × 1656 machine coordinate system, CRT placement, selectors, COIN, HOME, MEMORY / PICK UP and supplied eight-button geometry.
- Keep archive selectors and the round game-action bank as distinct control systems. Archive selectors retain their current category behaviour.
- Prefer a stable verb per round-button position with scene-specific targets; test the proposed INSPECT / TRACE / LISTEN / OPERATE / COMPARE / STATUS / POCKET / NOTEBOOK mapping on the real cabinet before freezing it.
- Keep the CRT as the concise state/orientation/action surface and the existing artifact window as the expanded inspection/reading surface. Do not introduce another modal.
- Make the artifact window's accessible name follow its visible heading. Pocket details must examine one selected object at a time and explain its actual use and truth layer.
- Keep CSS ownership explicit: global tokens, cabinet shell, physical action bank, CRT, shared artifact shell and game-dialog content each have a documented owner.
- Extract low-coupling layout code before transaction/modal state. The responsive artboard scaler belongs outside the machine coordinator; no stateful machine responsibilities move without a compatibility interface and regression evidence.
- Use the original JIHANKI application as the only player-facing host. No separate page, full-screen shell, iframe, replacement navigation or duplicate game controls.
- Treat archive, exploration, inspection, investigation, notebook and service as presentation states of the same cabinet. Use the CRT for concise machine state and the existing #artifact window for expanded reading and game interactions; neither is a separate product or design system.
- Coordinate machine and game state through an explicit adapter. The machine owns cabinet views, overlays, transactions, HOME, selector handlers and existing navigation; the game engine owns scene, quest, object and progression state. Coordinate the two deterministically without replacing either state model or independently rewriting machine.js / interaction-model.js.
- Establish three CRT presentation registers that share the existing JIHANKI tokens:
  - **Archive:** calm, readable presentation of actual records, dates, captions, documents, citations and media controls.
  - **Exploration:** authored spatial/visual presentation, limited hotspots, concise instructions and contextual status.
  - **Service:** technical diagrams, operational logs, inventory and diagnostics.
    These are tonal/compositional variations, not different palettes or separate applications.
- Use existing JIHANKI typography and color tokens. Follow JH-UI-001-C3: no competing green theme or independent visual language.
- Keep the CRT information hierarchy restrained: one principal visual or record, one primary action or question, and one secondary status/context line. Put dense material and extended game interactions in the existing machine-owned artifact window rather than compressing everything into the CRT.
- Treat #artifact as an intentional second gameplay surface for object inspection, evidence dossiers, clue comparison, relationship detail, full Pocket/Notebook views, investigation history and multi-step game tools. Open it through the public machine dialog adapter; preserve the prior CRT scene, opener focus and machine-owned close/Escape/Tab/audio lifecycle.
- Give desktop visitors an optional wide-reading mode in the existing artifact window. Increase long-form paragraph/list typography while preserving comfortable line length; the wide frame may benefit maps, media and comparison layouts. Keep the standard constrained window on phones and do not change cabinet or CRT scale.
- Preserve original colour and integrity of documentary photographs and video. Do not apply blanket grayscale, glitch, blur or horror filters to source material.
- Use restrained scene framing, authentic archive imagery, diagrams and authored fictional artwork where each is appropriate. Do not substitute generic atmospheric stock imagery for documented places.
- Preserve all eight original archive selectors and their canonical categories. They remain usable during exploration and open actual archive content within the same cabinet. Restore the saved investigation context with BACK TO TRACE where appropriate.
- Keep the eight tall selectors' labels, IDs, canonical archive categories and machine-owned click handlers stable. A contextual game prompt may explain why a selector is relevant, but it must not arbitrarily remap or disable the underlying archive function.
- Implement the additional eight small physical controls according to the owner-supplied measurements. Use restrained inline SVG pictograms over transparent hit areas; keep full accessible names, focus states, keyboard/touch operation and scene-action mappings. Do not put unreadable text labels on the small round controls.
- Treat the second eight-button bank as the contextual action vocabulary for investigations. Do not create a duplicate text-button row inside the CRT.
- Keep COIN as the original credit/transaction input. Do not repurpose it as generic quest energy or a universal confirmation button. Preserve transaction arbitration and refund/recovery behaviour.
- Physical HOME exits the current game-mode context to ordinary JIHANKI home through the machine-owned exit transition; it must not erase game progress. BACK TO TRACE is a separate in-context navigation action.
- MEMORY / PICK UP must arbitrate correctly between archive dispensing, game object retrieval and maintenance ownership.
- Reuse existing machine windows, artifact viewer, openSystemPanel(), openItem(), audio and module owners where appropriate. Do not force every detailed function into the small CRT.
- Provide compact layouts that preserve reading comfort, focus visibility, large touch targets, reduced motion and screen-reader names.

### Acceptance

- The original cabinet remains visible, correctly scaled and usable through all player-facing states.
- Archive and exploration states look like the same machine, not different websites.
- JH-UI-001-C1 through C4 have implementation evidence; C5 remains blocked until integrated browser/device verification.
- HOME, BACK TO TRACE, archive selectors, game controls, COIN and pickup behaviour are distinct and correct.
- The CRT remains readable at actual device sizes and does not become a compressed dashboard.
- Existing archive functions and windows work without duplication.
- Long-form game content is reachable in the machine-owned artifact window; wide mode works on desktop and returns to standard width on close, while mobile keeps its constrained layout.
- Desktop and representative mobile browser checks verify the same interaction hierarchy and reading comfort.

## M3 — The archive becomes the world: records, geography, chronology and relationships

**Purpose:** Make the archive's existing structure the underlying geography and connective tissue of the game.

### Work

- Treat each canonical archive record as an encounterable object: a photograph, video, sound, musical work, document, performance, voice recording, field note or project dossier.
- Use stable archive IDs as the single reference between game scenes and canonical records. Never duplicate full archive records merely to place them in a room or quest.
- Design room-like groupings from real event clusters, places, visits, projects or meaningful material relationships. A room is a presentation of existing records with optional fictional framing, not a new factual archive.
- Connect Memory Map to spatial exploration. Use verified place anchors and their precision class; keep actual geography separate from symbolic or dreamlike machine geography.
- Connect Chronology to temporal exploration. Preserve dates, ranges, unknown dates and source precision; do not manufacture exact times or order where the source does not support them.
- Use the typed relationship graph to provide meaningful onward paths. Distinguish same event, same place, companion recollection, source/derivative work, chronology, visual or sonic correspondence and interpretive association.
- Explain why each transition exists. Do not show generic "related" links or create relationships solely to fill empty areas.
- Keep Search available as direct retrieval across the archive and documents. Search results should open the canonical record in the existing viewer and preserve return context.
- Connect category selectors to the same underlying archive entities whether the visitor approaches through a scene, map, chronology or physical selector.
- Use the artifact viewer for long captions, documents, citations, media and provenance. Scene views can summarize and invite inspection, but must not become the only way to access source information.
- Build initial prototypes from well-documented clusters, such as a specific event with its photographs and voice recordings, a documented field-recording cluster, or a place with multiple distinct visits. Do not assume that shared place alone proves a connection.
- Allow empty or disconnected records when the evidence does not support a link.

### Acceptance

- At least one important event/place cluster can be explored through multiple routes: geography, chronology, relationship, category and direct search.
- The same canonical record opens from every entry point.
- Visitors can see why an authored connection exists and whether it is factual, recollected or interpretive.
- The map never confuses real location data with the machine's imagined internal geography.
- Archive records and source files remain unchanged by game play.
- The integrated record-to-scene loop works without leaving the original cabinet.

## M4 — Personal path, collection, receipts and memory

**Purpose:** Make each visitor's route through the shared archive meaningful, retraceable and personal.

### Work

- Combine the existing event journal, museum trail, collection, receipts, memory traces and game state into one coherent visitor-facing history without merging their data responsibilities.
- Distinguish an opened record, an inspected detail, a deliberately followed relationship, a completed investigation, a collected archive record, a game object and a visitor-written impression.
- Provide a personal path or dream-chart view that shows actual encounters in order and allows visitors to revisit them. The view should reveal patterns without assigning psychological meaning or scores to the visitor.
- Let visitors pin selected source records and discovered objects to a personal shelf. Do not require collecting everything.
- Use receipts as compact records of meaningful operations or discoveries, linking back to the record, source context and path step where applicable.
- Keep archive Collection and game Pocket separate in state and meaning. A real archive record collected for later reading is not the same as a fictional object used to operate a mechanism.
- Make notebook entries and field impressions explicitly visitor-authored and interpretive. Allow export or reset consistent with the storage design.
- Keep storage browser-local and explain reload persistence, export/import, reset and data-loss limitations accurately.
- Use versioned save migration and ensure game progression never overwrites archive collection, receipt or machine transaction storage.
- Add a clear, deliberate reset path. Do not erase visitor data through an ordinary HOME return.

### Acceptance

- Visitors can reconstruct and revisit a meaningful path through actual records and game discoveries.
- Receipts, archive collection, game inventory, visit history and notebook entries have distinct meanings and stable links.
- Export/import and reset behave predictably.
- HOME preserves progression; re-entry restores the expected context.
- No personal history is sent to a server or described as a cloud account.
- The interface never implies that the visitor's interpretation is an objective archive claim.

## M5 — Integrated investigations and the internal machine-world

**Purpose:** Make exploration, puzzles and discoveries emerge from the archive and machine mechanics rather than from a detached quest layer.

### Work

- Build investigations from three complementary families:
  - **Spatial:** notice routes, alignments, repeated forms, thresholds, paths and place relationships.
  - **Audiovisual:** listen to field recordings, recognize a sound, compare audio with photographs/video, or use Sound Lab to examine source families.
  - **Archival:** compare dates, records, testimony, documents, related works and source provenance.
- Treat a quest as an authored path through material, not a checklist of tasks. Each condition must have a reason grounded in the machine-world or archive.
- Treat Cabinet Forecourt, Return Channel and Memory Weave as the current integrated three-scene slice. Preserve the existing source-to-scene and machine-world implementations; do not rebuild the host or create a parallel application.
- Treat Three Marks as the P0 design task: replace checklist-like completion with a causal mechanism interaction. Meaningful slip placement and relay operation must affect the outcome when they are central to the puzzle.
- Define the exact slip / relay / pipe relationship before coding. Make correct and incorrect states deterministic, visibly different, informative and reversible.
- Show mechanism state in the CRT diagram and provide an equivalent written/visual clue. Actual sound playback remains optional; the sound-heard event is not proof of audible playback.
- Keep waiting as an optional pause, not a progress gate. Do not add random clues, arbitrary timers, forced delays or irreversible failures.
- Preserve game saves through state/schema migration. Add tests for correct, incorrect, repeated, reversed, reload, exit and resume paths.
- Use existing object-use, action-performed and flag conditions before proposing new engine condition types.
- Treat 5–10 minutes as the target for an unfamiliar-player session, not a mandatory or verified runtime. This target remains unmeasured until playtesting.
- Memory Weave and the two Uno-Misaki connections are already implemented as the current archive-led trace. Validate this thread before choosing another cluster. The Ueno Castle cluster remains only a possible future candidate and is not an approved factual link.
- Record visitor-path signals only from actual browser-local events. Receipts and machine signals must remain truthful, deterministic and revisitable.
- Make the first investigation connect an actual archive record, an internal machine interaction, a discovered object, a typed relationship and a visitor-facing result.
- Ensure the first ten to fifteen minutes are understandable without a lengthy tutorial. Provide clear affordances while leaving the machine's larger purpose open.
- Prototype candidate internal spaces only where they reveal a real machine or archive system:
  - **Return Channel:** route and history of objects or records that pass through the machine.
  - **Stockroom:** availability, archived and withdrawn material, with no false global scarcity.
  - **Relay Chamber:** connections and patterns between records or signals.
  - **Cooling System:** environmental recordings, silence, ventilation and machine ambience.
  - **Memory Reservoir:** visitor encounters and fragments retained by the machine.
  - **Service Terminal:** diagnostics, maintenance and a deeper operational reading.
- Treat these names as proposals, not a requirement to build six rooms. Each scene needs a distinctive interaction, real material or machine function, return route and acceptance test.
- Use machine personality, Quiet Signals and anomalies sparingly, with deterministic triggers, cooldowns, clear reset/persistence and no arbitrary click sequences.
- Make every discovery available to visitors who explore at different speeds. Do not gate essential archive information behind secrets.
- Preserve optional wandering and quiet encounters that have no puzzle or completion state.

### Acceptance

- One coherent, replayable investigation is playable inside the existing JIHANKI cabinet. The 5–10 minute duration is a playtest target, not a mandatory timer or verified runtime.
- The investigation relies on actual archive material and existing machine/archive systems, not a duplicated content set.
- At least one spatial, audiovisual or archival relationship changes what the visitor can inspect or do.
- Game state, archive state, credit transactions and collections remain correctly separated.
- Visitors can pause, leave, use HOME, return and resume without losing progress.
- No XP, leaderboard, artificial scarcity or compulsory completion mechanic is required.

## M6 — Sound as archive, navigation and instrument

**Purpose:** Make sound an integrated way of encountering and investigating the archive.

### Work

- Reuse the existing audio engine and state profiles. Do not add a separate game audio engine, duplicate mixer or competing mute setting.
- Establish shared sound behaviour for idle, archive browsing, reading, dispensing, exploration, discovery and service states.
- Use the existing field-source families AIR, MACHINE, VOICES and TONES in Sound Lab. Keep event-specific collections and composed music in their existing curated contexts.
- Treat the four field-source families as ways to listen to source material, not as generic ambient loops detached from provenance.
- Connect sound motifs to meaningful archive relationships: same event, recording location, later work, companion voice or a clearly marked artistic correspondence.
- Design at least one audio-led investigation with a visual/text alternative. Listening must enrich exploration but not be required for basic accessibility.
- Let Sound Lab act as an instrument within the world: discovered source families and their contextual relationships can inform a visitor's personal mix. Do not turn it into a score-based rhythm or productivity game.
- Preserve Archive Listening as the catalogue for musical works, distinct from field-sample mixing but reachable through the same machine.
- Coordinate ambient audio with foreground audio/video; fade or suppress ambience while a record is playing, then restore it smoothly.
- Keep voices opt-in where appropriate, make volume and mute available, respect reduced motion and browser autoplay restrictions, and avoid surprise loud events.
- Use silence and the absence of a sound as authored possibilities. Do not fill every state with music.

### Acceptance

- All archive and game audio uses the shared machine audio owner and mute state.
- At least one complete sound-led discovery has an accessible non-audio route.
- Foreground media suppresses ambient sound without stuck or overlapping loops.
- Sound Lab, Archive Listening and game interactions do not compete for playback.
- Source provenance and event-specific context remain visible.
- Quiet and muted visits remain fully navigable.

## M7 — Editorial, visual world-building and liminal atmosphere

**Purpose:** Make scenes and writing artistically specific without sacrificing documentary integrity or interface clarity.

### Work

- Apply the five rules in section 1.2 to all visitor-facing text and authored content.
- Rewrite generic or unfinished editorial scaffolding into concrete subject headings, or keep private analysis out of visitor-facing records.
- Captions should identify visible/audible material and confirmed context first. Longer interpretation belongs in project writing or a clearly labelled authored layer.
- Keep cultural, historical, folklore and geographical claims sourced. Do not generalize from one personal visit or assign invented meaning to a real person or place.
- Use plain uncertainty statements: what is unknown, approximate, disputed or not confirmed, and why. Do not add repeated procedural disclaimers.
- Build visual states from the actual material. The archive should retain source colour and image integrity; fictional machine spaces may use authored diagrams, abstract forms, technical drawings, collage and atmospheric illustration.
- Develop four complementary artistic strands without separating them into modes: environmental art (real landscapes, roads, interiors and infrastructure); archival art (photographs, testimony, documents and recordings); electronic art (CRT, signals, interference, circuitry and responsive sound); and liminal interactive fiction (internal spaces, impossible transitions, repeated motifs and quiet anomalies).
- Keep a consistent JIHANKI visual grammar: original cabinet geometry, DotGothic16 / VT323 / Zen Antique roles, shared color tokens, square restrained controls and coherent surface treatment.
- Maintain clear differences in composition, not competing design systems: Archive is documentary and legible; Exploration can be spatial, atmospheric and responsive; Service can be schematic and diagnostic. All remain recognizably JIHANKI.
- Use one principal visual, one main action or question, and one secondary status line in compact CRT layouts. Reveal detailed metadata or longer writing through existing machine windows and record panels.
- Use the archive's actual liminal material where possible: roads, tunnels, bridges, roadside stops, shops, empty interiors, night scenes, repeated locations, forests, shorelines, field recordings and places revisited at different times.
- Avoid generic horror effects, constant glitches, arbitrary darkness, jump scares, meaningless warning overlays, decorative status indicators and tiny illegible type.
- Allow mystery in the system's purpose and the meaning of a scene, never in basic control operation.
- Preserve credit, attribution and consent for identifiable people, voices, companion accounts and source material.

### Acceptance

- Visitor-facing writing sounds grounded in the specific source and the intended authorial voice.
- Documentary facts, recollection, interpretation and fiction remain distinguishable.
- Source media retain their integrity and provenance.
- The three CRT registers feel like one visual system.
- Atmosphere creates curiosity without making basic operation confusing.
- The work does not rely on generic horror styling to manufacture tension.

## M8 — Playtesting and integrated quality assurance

**Purpose:** Verify the total experience as one game and one archive, not a set of isolated working modules.

### Work

- Playtest with people unfamiliar with the journey, archive, machine metaphor and project vocabulary.
- Ask visitors to explore without a long preliminary explanation. Observe whether they naturally move between Memory Map, archive records, category selectors, Search, Chronology, Collection, Sound Lab, service views and investigations.
- Test whether a visitor perceives the archive and gameplay as one continuous experience. If they describe "the archive" and "the game" as two separate products, identify the UI or navigation boundary that caused that impression.
- Observe what visitors remember, which source material they discuss, what connections they infer and whether their interpretation is supported by what they encountered.
- Test an unprompted 5–10 minute target session and a longer wandering session. Do not require quest completion as the only success measure; include visitors who explore but do not solve the mechanism.
- Ask unfamiliar visitors what they think the machine is doing, what made them continue, what changed after operating it, why records connect, whether they could revisit material, whether the mystery felt productive or unclear, and what they understood as documentary, fictional or personal interpretation.
- Test mobile portrait, mobile landscape, tablet and desktop. Include small and large text scaling, keyboard-only use, touch, focus states, reduced motion, muted sound and foreground media playback.
- Verify machine HOME, BACK TO TRACE, archive viewer return, selector interactions, eight action pictograms, COIN transaction arbitration, pickup arbitration and maintenance ownership.
- Verify storage isolation: game reset does not clear archive Collection/receipts; archive reset does not corrupt game progress; export/import and save migration work.
- Run all current automated tests, archive/document/relationship validation, media manifest, game schema, interface geometry and offline/PWA checks at the exact candidate HEAD.
- Keep automated test evidence distinct from real-browser/device evidence. Do not mark owner correction items solved without the evidence required in their original brief.
- Use Julia's and collaborators' feedback as documented perspectives, not as the sole definition of visitor behaviour.
- Convert observations into prioritised issues with reproducible steps and screenshots/device evidence where relevant.

### Acceptance

- First-time visitors can enter and navigate the experience without a tutorial video.
- Visitors understand that archive material and investigations belong to one work.
- Mystery is productive rather than a substitute for missing controls or missing context.
- The game remains meaningful for visitors who mainly read, listen, browse or wander.
- All core functions are usable on mobile and desktop with accessibility settings enabled.
- The integrated regression suite passes at a recorded commit.
- All applicable owner-correction items have truthful statuses and evidence.

## M9 — Release candidate, documentation and maintenance

**Purpose:** Prepare JIHANKI as a stable public art game that can be maintained and expanded without fragmenting its identity.

### Work

- Resolve all release-blocking integration, navigation, readability, accessibility, media, storage and performance issues.
- Re-run archive schema, relationship, document, geography, media manifest, game schema, interaction and interface validators.
- Verify the generated service-worker dependency manifest with `node scripts/build-service-worker-shell.mjs --check`, bounded runtime-cache eviction, offline shell assets, media loading and graceful failure.
- Prepare a short visitor introduction that explains what the machine allows without over-explaining its mysteries.
- Prepare a project statement that describes JIHANKI as one integrated art game / interactive memory archive, not an archive website with an optional game bolted on.
- Document source material, provenance, credits, consent, fiction/recollection boundaries, local storage and data reset.
- Capture a release baseline, exact commit SHA, screenshots, browser/device QA matrix, known limitations and recovery procedure.
- Ensure future content can be added through documented schemas and review gates without repeatedly modifying core runtime code.
- Preserve all accepted off-main work until the project owner approves integration to main.

### Acceptance

- A release candidate has a known, reproducible commit and no release-blocking validation failures.
- The public description matches the actual integrated player experience.
- All main archive systems remain available and meaningfully connected to exploration.
- Provenance, credits, privacy and local storage are explained accurately.
- The project can be maintained by collaborators using the current docs, schemas, tests and work ownership model.

---

## M10 — Modular Archive Data Architecture

**Status:** Complete on `game-design` after exact-head deletion verification (5 December 2026). QA: 149/149; archive/reference integrity, offline shell, media manifest and desktop/mobile Chromium all passed in [run 47468864990](https://github.com/ilyaminineli/jihanki-site/actions/runs/47468864990); QA baseline [run 47468864969](https://github.com/ilyaminineli/jihanki-site/actions/runs/47468864969).

**Purpose:** Replace the monolithic long-form document payload with independently addressable, date-organised event records and function-organised documents. The archive must remain the canonical source for game content, while document retrieval and editing become narrow, verifiable operations.

### Work

- Extract every current structured document without rewriting its prose, dates, record IDs, section IDs, typed blocks, media paths or ordering.
- Store dated travel/event accounts in calendar folders under data/events/YYYY/MM/DD/. Keep multi-day or month-level accounts at their supported date precision; do not invent a more exact date or event.
- Store non-event documents by function under data/documents/ (projects, creative works, people and places, journeys, field notes, first-person accounts, research and internal editorial material).
- Keep each document's stable ID. Use a small canonical manifest to map IDs to titles, dates, document types, visibility, content paths and optional editorial sidecar paths.
- Move source provenance, source-document pointers, companion-account provenance, claims and citations into separate editorial sidecars. Retain their exact values for maintainers and validation; do not render or index them as visitor-facing prose.
- Generate a compact per-document search-term index from visitor-facing content only. Internal documents and editorial sidecars must not enter public search.
- Load only the manifest and search index at startup. Fetch one document body when its archive record is opened; deduplicate concurrent requests and preserve the existing synchronous renderer after the requested body is ready.
- Keep archive records and game scenes linked by stable IDs. Do not copy full catalogue records into event or game files.
- After the modular content, search, reader, validator, service-worker shell and browser routes pass exact-head checks, delete the legacy monolith. The modular files and indexes become the sole archive document source of truth.
- Provide deterministic migration/index-build commands, duplicate-ID and path checks, missing-reference checks, and a reproducible check mode for generated search data.

### Acceptance

- All 29 current document IDs resolve to one modular document file; no ID is renamed, merged, invented or dropped.
- Each extracted visitor-facing document preserves its original content and order apart from the explicit relocation of editorial-only fields to its sidecar.
- Event paths reflect the precision already present in the source date. Year-only and month-only records are not assigned fabricated days.
- The application does not fetch document bodies during initial boot. Opening one document requests only that document body.
- Full-text archive search continues to find existing public phrases, including Japanese text, while internal records, source paths, provenance and citation proofs are absent from visitor search and document rendering.
- The integrity validator checks every manifest path, body ID, editorial sidecar, archive documentId, recordIds reference, event index and generated search index.
- The service-worker shell precaches only the small indexes; individual document bodies use the existing bounded runtime cache.
- Node syntax checks, modular document tests, game tests, archive validation, generated shell check, media validation and desktop/mobile Chromium QA pass at the exact candidate commit after legacy-source deletion.

### Migration boundary

M10 is a data-architecture milestone, not a content rewrite or a gameplay redesign. Ambiguous records remain ambiguous. The original archive catalogue, dates, media assets, relationship graph, game-world schema and player-facing machine layout remain unchanged unless a separate approved task requires a change.

---

## M11–M17 — Living Archive Reinvention

**Status:** Owner-directed strategic direction; planning and documentation accepted, runtime work not yet authorised by this roadmap alone.  
**North star:** [Living Archive and Systemic Experience Research](../design/research/2026-12-05-JIHANKI-LIVING-ARCHIVE-REINVENTION-RESEARCH.md)  
**Binding design specification:** [Living Archive Experience and System Architecture](../superpowers/specs/2026-12-05-jihanki-living-archive-design.md)  
**Execution plan:** [Living Archive Reinvention Implementation Plan](../superpowers/plans/2026-12-05-jihanki-living-archive-plan.md)

The former post-M10 source findings are consolidated in the [Runtime and Visitor Experience Map](../implementation/RUNTIME_AND_VISITOR_EXPERIENCE_MAP.md). That map records the actual production script path, the unmounted ESM implementation, visitor routes, data owners and remaining M11 risks. The M11–M17 order below is the current forward plan.

The goal is not a larger game layer. It is one **living archive-machine** in which canonical archive entities, relationships, places, dates, machine functions and visitor-local memory coexist. The visitor discovers affordances in context and creates their own route through the archive. The immersive-sim influence is a design philosophy—coherent rules, understandable affordances and interacting systems—not a commitment to a first-person 3D simulation.

The existing cabinet, archive selectors, CRT, shared artifact window, archive viewer, map, chronology, Search, typed relationship graph, Collection, receipts, Sound Lab, Archive Listening and Maintenance remain the shared environment and subsystem owners. No duplicate map, archive graph, media viewer, collection, audio engine or parallel navigation should be introduced.

### M11 — Experience rebaseline and runtime truth

**Purpose:** Establish what visitors actually experience and ensure the tested gameplay rules are the production rules.

**Work**

- Map the real visitor paths through home, eight archive selectors, Memory Map, Chronology, Search, record viewer, relationships, audio/listening, Collection, receipts, Maintenance and existing game scenes.
- Identify mode boundaries, context loss, duplicate controls, hard-to-discover actions and unexplained responses using both source evidence and human observation.
- Run an uncoached human baseline using the existing playtest protocol as a starting point. Expand it beyond puzzle completion to cover browsing, transitions, affordances, return paths and the perceived connection between the archive and machine.
- Re-audit the classic runtime used by the live cabinet and the parallel ES-module path. Reconcile state, condition/action contracts, persistence keys and save migrations before declaring one authoritative runtime.
- Preserve the current public machine APIs and existing saves through adapters until production-path tests cover equivalent behaviour.
- **11.5 — Physical-control comprehension:** evaluate the implemented eight-verb candidate with unfamiliar visitors using the [M11 Physical-Control Comprehension Study](../design/research/2026-12-06-JIHANKI-M11-PHYSICAL-CONTROL-COMPREHENSION.md). Keep the whole-cabinet cold-start observation separate from control-neutral tasks in Forecourt, Return Channel and Memory Weave. Recruit 6–8 unfamiliar participants and use one anonymous session record per participant.
- Test round-bank discovery and grouping, prediction and interpretation of each verb, CONTEXT hub discovery, disabled-state feedback, RETURN vs HOME vs BACK TO TRACE, input accessibility and physical ergonomics. Do not rename or reassign controls before the first participant round.
- Keep actual-hardware ergonomics, touchscreen-overlay comfort, remote-live interaction and first-click prototype findings as separate evidence classes. Do not add telemetry or remote behavioural tracking.

**Acceptance**

- The visitor journey and principal friction points are mapped against the live branch.
- Human baseline observations are recorded separately from AI walkthroughs and automated tests.
- The production cabinet, validator and tests use one authoritative runtime, or a documented compatibility migration is approved and tested.
- HOME, BACK TO TRACE, archive-view return context, Collection, receipts, transactions and game state retain their separate responsibilities.
- The control-comprehension moderator protocol and blank session template are available through the documentation index; results are captured as anonymous human observations with exact build/device metadata.
- The eight round controls are evaluated in all three scenes using control-neutral tasks; CONTEXT discovery, RETURN/HOME distinction, accessibility and physical ergonomics are reported separately.
- No existing mechanic is silently removed.

### M12 — Modular catalogue and authoring foundation

**Purpose:** Make canonical archive entities easier to locate, edit, validate and reference.

**Work**

- Inventory stable IDs and canonical owners for archive records, documents, events, places, projects, works, relationships and existing machine/game entities.
- Generate a content registry/dependency report from existing canonical sources. It should report entity ID, type, path, references and visibility; it must not become a second manually maintained feature registry.
- Design and test a migration of the large catalogue in data/archive.js into independently editable record files and a compact manifest. M10's modular documents/events work is the precedent, not a reason to change formats without tests.
- Preserve every record ID, media path, date precision, category, documentId, relationship pointer and metadata value. Do not merge possible duplicates or rewrite facts automatically.
- Maintain a backwards-compatible archive API while callers migrate incrementally.
- Add focused CLI commands for listing, inspecting, referencing and validating entities. Generated indexes must have deterministic build and check modes.

**Acceptance**

- Each canonical entity has one authoritative source and a stable ID.
- The modular catalogue produces equivalent site behaviour through one compatibility API.
- Search, map, chronology, category browsing, record opening, media loading and relationship queries remain equivalent.
- Validators find duplicate IDs, missing references, stale generated indexes and unused/orphaned content without rewriting it.
- A human contributor can locate and edit a single record without searching a monolithic file.

### M13 — Entity affordances and shared interaction runtime

**Purpose:** Let mechanics attach to existing entities as optional, context-specific affordances.

**Work**

- Prove the model on a small cluster of verified records before broad migration.
- Store optional interaction profiles separately from canonical source records. Profiles reference stable entity IDs and describe a human-readable action, target, finite handler, availability, feedback, effects and persistence scope.
- Use a finite handler registry for operations such as inspect, follow, compare, listen, locate, preserve and operate. The exact list is selected by the pilot, not assumed universal.
- Reuse the existing archive viewer, relationship graph, map, chronology, audio, Sound Lab, Collection and receipts through explicit adapters.
- Reject unknown handlers, broken references and unsupported state changes during validation.
- Keep content data declarative; no executable JavaScript, runtime LLM prompts or unrestricted expression language in JSON.

**Acceptance**

- A canonical entity remains directly accessible and can expose an optional contextual action without being duplicated.
- Different entity types expose only actions with meaningful targets.
- Multiple authored interactions reuse the same finite handlers.
- Unavailable actions explain why and provide a safe return path.
- An ordinary link remains preferable where a mechanic adds no useful agency or understanding.

### M14 — Coherent machine and environmental systems

**Purpose:** Make the cabinet feel responsive through consistent, authored and understandable system state.

**Work**

- Audit current personality, anomalies, Quiet Signals, memory traces, field impressions, inventory, receipts, maintenance, soundscape, temporal and geography modules before refactoring or deleting anything.
- For each system, document purpose, call sites, triggers, state owner, visibility, persistence/reset, accessibility, dependencies and actual visitor value.
- Prefer deterministic responses grounded in a visitor action, archive relationship, documented place/date, local visit history or declared machine state.
- Reuse one shared audio owner and mute setting. Sound remains optional and foreground media retains priority.
- Demote, disable by default or remove opaque/random behaviour only after confirming it has no required callers, save-state dependency or owner-approved artistic purpose.
- Preserve quiet and inactive states; not every action needs an animation, sound or notification.

**Acceptance**

- Every responsive effect has an explicit trigger, state owner, frequency/cooldown, persistence and reset behaviour.
- Visitors can understand the relationship between an action and its response.
- The system does not imply fake live activity, global stock changes or generated factual knowledge.
- Audio, mute, foreground playback, keyboard, reduced motion and non-audio alternatives remain coherent.

### M15 — Integrated systemic archive prototype

**Purpose:** Prove the new experience through one real archive cluster, not a new detached quest layer.

**Work**

- Select a pilot using verified canonical material with meaningful relationships across several media or document types.
- Validate every connection, source limit, date, place and truth layer before designing interactions.
- Start from ordinary JIHANKI navigation and provide multiple supported ways to continue, such as map, chronology, typed relationship, comparison or listening.
- Let an individual record encounter be worthwhile without requiring investigation completion.
- Rework Memory Weave to preserve its evidence and source caveats while reducing checklist-style progress gates.
- Re-evaluate Three Marks as optional authored fiction. Keep it only if unfamiliar visitors understand the causal relationship between slip, relay, signal and machine response without coaching; otherwise plan a reviewed retirement/save migration.
- Do not add more rooms, another archive cluster or new collectible types as substitutes for testing the integrated loop.

**Acceptance**

- The prototype runs entirely inside the existing cabinet and uses canonical entity IDs.
- Visitors can reach meaningful outcomes through more than one supported route.
- Archive, map, chronology, media and machine responses feel like parts of one world.
- Quiet browsing/listening remains a valid complete visit.
- Documentary material, recollection, interpretation, uncertainty, fiction and visitor-authored notes remain distinct.

### M16 — Contributor authoring workflow and workbench evaluation

**Purpose:** Make the growing archive and interaction system practical to maintain for humans and LLM-assisted contributors.

**Work**

- Stabilise the registry, schemas, templates, validators and CLI before considering a graphical editor.
- Provide commands to list, inspect, create from template, validate, find references, inspect dependencies and preview an entity/profile in the existing cabinet.
- Generate derived indexes and registries; do not hand-edit build outputs.
- Report affected IDs, dependencies, truth-layer and persistence implications before applying a change.
- Evaluate a local-only editing workbench only if repeated human authoring tasks show that CLI/file editing is insufficient.
- Keep source files in Git as the canonical content. Do not add a hosted CMS, backend, account system or cloud save without a separate architecture decision.

**Acceptance**

- A contributor can locate, edit, validate and preview one entity and its optional experience profile using a documented workflow.
- The authoring tools distinguish canonical facts, editorial sidecars and visitor-facing experience metadata.
- A change report identifies linked entities and affected subsystems.
- The edit is reviewable as a normal Git diff and safe for static-site deployment.

### M17 — Human acceptance and careful expansion

**Purpose:** Establish that the new direction is more understandable and interesting to real visitors before scaling content or mechanics.

**Work**

- Run uncoached playtests with visitors unfamiliar with the repository, machine metaphor and game vocabulary.
- Test mobile first, then desktop parity, keyboard-only, screen reader, muted audio and reduced-motion paths.
- Observe exploration, not only task completion: what attracts attention, why visitors continue, what they understand, what feels artificial, what they remember and what they revisit.
- Distinguish deliberate wandering from confusion, and accessibility friction from lack of interest.
- Remove or redesign mechanics that visitors cannot understand, do not value or cannot connect to the actual material.
- Expand entity profiles and systemic interactions only after the pilot is accepted.
- Reconcile documentation, task ownership, feature registry, QA and owner-correction evidence at the exact accepted commit.

**Acceptance**

- A first-time visitor can begin and understand a useful action without a long tutorial.
- Visitors perceive one coherent machine/archive rather than a website plus detached game.
- Visitors can explain at least one meaningful relationship or consequence in their own words.
- The experience is worthwhile without solving a puzzle or enabling sound.
- Documentary integrity, local privacy, accessibility and return paths are preserved.
- Automated, browser, physical-device, assistive-technology, human and owner evidence are reported separately.

**Recommended order:** M11 → M12 → M13 → M14 → M15 → M16 → M17. M11–M12 establish truthful runtime ownership and editable content; M13–M14 establish the shared interaction systems; M15 proves them through one source-led prototype; M16 improves the authoring workflow; M17 validates whether to expand. Milestone completion requires its evidence, not merely its document.

## M11 execution status — 5 December 2026

**Status: IN PROGRESS.** Documentation consolidation, the source-backed visitor/runtime map and production-validator alignment are complete. Human evaluation and legacy-save disposition remain open.

- **11.1 — Product documentation:** consolidated the current reading path around the Living Archive research, specification, M11–M17 plan, binding Machine Integration Contract and Runtime and Visitor Experience Map. Eight overlapping long-form documents are now short compatibility pointers rather than competing current guides.
- **11.2 — Visitor experience map:** recorded the actual production boot path, all eight selector routes, map/chronology/search/relationships, archive viewer, sound surfaces, Collection, receipts, Maintenance, memory traces, game scenes, physical controls and distinct return semantics.
- **11.3 — Human baseline:** still open. The moderator-only protocol exists, but no unfamiliar participant session has been conducted. Automated browser coverage is not human evidence.
- **11.5 — Physical-control comprehension:** protocol, spec and blank anonymous session template prepared on 6 December 2026. No participant has been recruited or tested; first-time discoverability, verb comprehension, physical ergonomics and assistive-technology acceptance remain open. See [JH-UX-001](../design/research/2026-12-06-JIHANKI-M11-PHYSICAL-CONTROL-COMPREHENSION.md) and its [implementation plan](../superpowers/plans/2026-12-06-jihanki-physical-control-comprehension-plan.md).
- **11.4 — Runtime truth:** the classic engine loaded by `index.html` is the production authority because `cabinet-host.mjs` calls its public API. `scripts/validate-game.mjs` now loads that same classic runtime and invokes `JIHANKI_GAME_ENGINE.validateDefinition()`; the regression guard and full suite passed on the exact head. The unmounted ESM app/core/save path and its `jihanki.game.save.v1` namespace remain retained as legacy material until the old-save preservation/import decision is tested. No save migration or ESM deletion is claimed.

At exact source head `d020a9c9cac17c8988cae0c8c657ca61b7bce05a`, Archive/Browser workflow [47553781271](https://github.com/ilyaminineli/jihanki-site/actions/runs/47553781271) passed all jobs: **150/150** Node tests, production classic-engine validation, document index, 71-dependency offline shell, interface validation, 345-asset media manifest and desktop/mobile Chromium. This is automated evidence only; physical-device, assistive-technology, owner and unfamiliar-player acceptance remain open. See the [runtime map](../implementation/RUNTIME_AND_VISITOR_EXPERIENCE_MAP.md) for detailed boundaries.

## 4. Cross-cutting rules and implementation gates

- **No direct feature work on main.** Work on game-design or an explicitly approved successor branch. Merge/deploy only after owner review.
- **Preserve off-main work.** Before reconciliation, compare branches and account for all game, archive, QA, design, layout, owner-correction, sound and agent-documentation work. Do not assume that main contains the latest approved material.
- **One player-facing application.** No standalone game page, second shell, iframe or parallel navigation.
- **One shared archive identity.** Use stable record IDs and canonical documents; never duplicate source records to create game rooms.
- **One owner per function.** Reuse existing map, chronology, discovery, record viewer, collection, receipt, listening, audio and maintenance systems. A new mechanic must not fork an existing subsystem.
- **Truth-layer integrity.** Documentary source, testimony/recollection, interpretation and fiction remain distinguishable.
- **No invented relationships.** A curated link requires evidence or an explicit interpretive label and explanation.
- **No forced completion.** Visitors can leave at any point; wandering, listening and single-record encounters are valid experiences.
- **No arbitrary scarcity.** Browser-local selection does not deplete a shared archive.
- **No generic progression grind.** No XP, leaderboards, daily streaks or compulsory checklists.
- **Mobile-first, desktop-compatible.** Mobile readability, large hit areas and robust return paths are release criteria.
- **Accessibility is part of the artwork.** Controls, focus, text, audio, reduced motion, contrast and settings must remain clear.
- **One front-end owner per concern.** Follow `docs/implementation/FRONTEND_OWNERSHIP_MAP.md`; extract stateful coordinator code only through explicit APIs and behavioural regression tests.
- **Generated offline manifest.** Treat `sw-shell.js` as generated output; check it in CI and do not manually maintain a second asset list.
- **No backend by implication.** Local state is not an account or cloud save.
- **Quietness is deliberate.** Avoid adding motion, sound or a machine response to every event.
- **A mechanic needs a reason.** Before implementation, specify source material, visitor action, machine response, state ownership, persistence/reset, return path, accessibility and why the mechanic is better than a simple link or caption.
- **Owner corrections take precedence.** Read relevant briefs before each task. Mark a correction SOLVED only at an exact commit SHA with the required automated and, for UI, browser/device evidence.

## 5. Suggested implementation sequence

1. Preserve and audit the game-design branch and its off-main history.
2. Reconcile the bible, artistic direction, machine-world model, integration contract and this roadmap around the unified experience.
   2a. Use `docs/design/JIHANKI_GAMEPLAY_DIRECTION.md` as the current gameplay decision record and `docs/implementation/FRONTEND_OWNERSHIP_MAP.md` as the front-end/CSS refactor contract.
3. Complete the JH-UI-001 machine lifecycle, icon controls, CRT parity, module reuse and real-browser verification.
4. Run uncoached playtests of the existing Three Marks and Memory Weave investigations; record comprehension and friction separately.
5. Correct only demonstrated problems in source inspection, endpoint prerequisites, connection feedback, Notebook revisiting, and return navigation.
6. Verify that visitor path, receipts, game Pocket, archive Collection and Notebook remain distinct and accurately described.
7. Evaluate whether a sound-led investigation is justified by an actual archive relationship; keep sound optional and use the shared audio owner.
8. Add further scenes or authored content only after the current loop is understood and accepted by players.
9. Run integrated QA, document exact-head evidence and prepare an owner-reviewed release candidate.

This sequence prioritizes coherence over feature count. The first successful release should be a small but convincing world in which archive and game are already inseparable.

## 6. Owner-correction briefs and current decisions

Before planning or executing any task that affects the machine, CRT, controls, game state, archive windows or navigation, read the Owner-Correction Briefs index and every relevant brief.

- JH-UI-001 — Machine Mode, HOME Lifecycle and CRT Integration: binding correction for HOME/return behaviour, round-control pictograms, CRT visual parity, compact layout and reuse of existing machine windows/modules.
- The original brief is the source of truth for item-level status and evidence.
- The owner retains final acceptance authority.
- A documentation update does not solve a runtime/UI defect.
- If this roadmap or another design document conflicts with a newer explicit owner decision, record and reconcile that conflict before implementation.
