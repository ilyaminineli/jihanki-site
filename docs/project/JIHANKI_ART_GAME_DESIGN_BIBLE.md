# JIHANKI — Art Game Design Bible

## The Vending Machine Is the World

**Version:** 1.1  
**Date:** 2026-12-02  
**Status:** Foundational creative and production document  
**Repository:** <https://github.com/ilyaminineli/jihanki-site>  
**Prepared for:** Creative direction, game design, engineering, art, sound, writing, research and collaborators

---

## How to use this bible

This document is a shared reference for creative direction, game design, engineering, visual/audio production, writing, research and future collaborators. It is deliberately both conceptual and actionable.

- **Principle** means a durable creative rule.
- **Proposal** means a recommended design direction, not yet implemented.
- **Reference** means an external work or source used for study. It is not a license to copy its content or style.
- **Decision required** means the project owner should explicitly resolve the question before production.
- **Implementation note** means a concrete engineering requirement.

The game is not required to become a conventional RPG. It may borrow the vocabulary of games—quests, inventory, doors, hidden conditions, collection and progression—without adopting combat, XP grinding, conventional dialogue trees or a compulsory main plot.

## 0. Executive direction

JIHANKI is one integrated exploratory art game whose world, material and systems are the interactive memory archive itself, presented through a Japanese vending machine. The archive is not a separate product and gameplay is not an optional layer attached to it. Maps, records, documents, chronology, relationships, collection, receipts, sound, listening, maintenance and visitor memory are the interconnected systems through which the game is experienced. Its primary metaphor is literal at the level of world architecture:

> **The vending machine is the world itself.**

The cabinet is not merely a menu or portal to a collection of unrelated sections. It is the visible face of a large, partially understood mechanism. The archive, maps, rooms, memories, receipts, recordings, objects, maintenance systems, seasonal cycles and anomalies are internal subsystems of that mechanism.

**Host-application invariant:** the existing JIHANKI application and its original vending-machine cabinet are the one player-facing game environment. The visitor plays by operating this machine. The cabinet remains the persistent outer frame, with two complementary content surfaces: the CRT/screen for immediate machine state and compact spatial presentation, and the existing machine-owned #artifact window for expanded reading, inspection and multi-step game interactions. The window overlays the cabinet view; it is not a separate page or app shell. Internal geography remains inside the existing machine interface. Separate code modules and game-state data are allowed; a separate player-facing game application is not. See `docs/project/JIHANKI_MACHINE_INTEGRATION_CONTRACT.md` for the binding implementation contract.

The player encounters the archive by operating and exploring the machine. They enter places, inspect actual records, listen, compare, follow typed relationships, collect selected material, use objects, revisit locations and gradually discover how the machine's world is organized. Browsing, reading and listening are not outside the game; they are central player actions. The game's spatial and fictional framing should make those existing archive actions more meaningful, not replace them.

### High-level experience

A player arrives at a seemingly ordinary vending machine. The cabinet offers familiar operations: inspect, select, pay, receive, read a receipt. These operations reveal that the machine is connected to a geography of places and memories. A receipt may become a map fragment. A sound may indicate a hidden room. A place may contain a memory that changes the machine's response. A maintenance panel may expose a second model of the world. Objects collected from places can alter how other places are perceived.

The player's central activity is **attentive exploration**. There is no need to explain every mystery, and not every discovery must be useful. The world rewards paying attention, returning, comparing, listening and forming hypotheses.

### Product identity

- **Form:** browser-based, single-player exploratory art game.
- **Core verbs:** inspect, listen, travel, compare, collect, operate, restore, remember, interpret.
- **Emotional register:** quiet, curious, intimate, occasionally uncanny, sometimes melancholic, never relentlessly frightening.
- **Structure:** interconnected spaces and systems, nonlinear discoveries, optional quest chains and layered revelations.
- **Narrative:** distributed through objects, environments, recordings, interface behaviour, spatial relationships, documents and the player's own collection.
- **Progression:** knowledge, access, changed perception, object affordances, remembered routes and system states—not character levels.
- **Source identity:** real JIHANKI materials remain the documentary substrate. Fictional game content must be labelled and authored as fiction.

### What it is not

- Not a generic Japanese-themed RPG.
- Not a tourism brochure or checklist of Japanese stereotypes.
- Not a conventional horror game built around jump scares.
- Not an endless catalogue with decorative badges called quests.
- Not a gamified social network, leaderboard or achievement grind.
- Not a fictional story that overwrites the provenance of real people, photographs or recordings.
- Not a copy of Yume Nikki, LSD: Dream Emulator or any other reference.

## 1. Existing prototype: assets, systems and constraints

### 1.1 Current repository foundation

The repository already includes a substantial, functioning archive and interface. This section is based on inspection of the repository's README, data documentation and selected JavaScript modules.

| Existing component                        | Current role                                                             | Game-design opportunity                                                                                                  |
| ----------------------------------------- | ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ |
| `index.html`, cabinet art and hit areas   | Canonical player-facing machine application and persistent cabinet shell | Sole host environment and central control surface for archive and all gameplay; game views render within the CRT/cabinet |
| `data/archive.js`                         | Stable visitor-facing catalogue                                          | Source records and discoverable memory entities                                                                          |
| `data/documents.json`                     | Long-form documents, dossiers, claims and citations                      | Inspectable texts, narrative fragments, evidence and quest content                                                       |
| `data/media-manifest.json`                | Inventory of local media and integrity metadata                          | Asset registry for game scenes and media objects                                                                         |
| `js/interaction-model.js`                 | Explicit machine view and transaction transitions                        | Retain as cabinet/transaction state machine; do not make it the whole game state                                         |
| `js/discovery.js`                         | Search, typed record links, relationship graph                           | Memory archaeology and clue graph                                                                                        |
| `js/collection.js`, `js/inventory.js`     | Collection, acquisition and catalogue stock                              | Separate player object inventory and world-state progression from stock                                                  |
| `js/personality.js`                       | Browser-local adaptive response to browsing                              | Machine memory, subtle personalization and long-term reactivity                                                          |
| `js/anomalies.js`                         | Low-frequency unexpected interface event                                 | Authored anomaly system with controlled triggers and cooldowns                                                           |
| `js/maintenance.js`                       | Internal machine/service terminal                                        | Diegetic subsystem exploration, diagnostics and hidden access                                                            |
| `js/memory-traces.js`                     | Curated trace requiring visits to linked records                         | Quest-like memory trails with explicit evidence conditions                                                               |
| `js/quiet-signals.js`                     | Deferred signal delivered later                                          | Delayed consequences and asynchronous-feeling world response                                                             |
| `js/audio.js`                             | State-aware ambience and sound effects                                   | Diegetic soundscape and sound-based clues                                                                                |
| `js/geography.js`, `js/map.js`            | Places and map/network views                                             | World regions, routes, local maps and layered geography                                                                  |
| `js/listening-room.js`, Sound Lab         | Audio collections and listening                                          | Sound puzzles, listening spaces and audio archaeology                                                                    |
| `js/museum.js`, `js/field-impressions.js` | Interpretive and field-oriented views                                    | Field notebook, impressions, traces and site observations                                                                |
| `js/events.js`                            | Local event history                                                      | Player action log and authored world event stream                                                                        |

Existing media includes photographs, video, music, field recordings, voice recordings, sound effects, machine artwork and a prefecture map asset. These should be audited and reused where appropriate.

### 1.2 Existing data architecture

The archive has two canonical structured content layers:

1. `data/archive.js` defines stable catalogue records, media references, dates, semantic categories, stock state, place assignments and record links.
2. `data/documents.json` stores long-form text and structured documents, including source provenance and citation-aware research content.

The project already uses stable record IDs and typed relationships. Geography is deliberately separate from record relationships: two records sharing a location does not automatically prove a meaningful relationship. Preserve that distinction in the game.

The media manifest tracks local media file sizes and Git blob SHAs. Browser-local collection and receipts are not synchronized to a backend. The project currently has no server-side player profile.

### 1.3 Architectural constraints to preserve

- Stable archive IDs must remain stable.
- Do not mutate source photographs or recordings as a side effect of game play.
- Do not silently convert uncertain editorial associations into factual links.
- Keep documentary provenance separate from fictional interpretation.
- The archive catalogue is not the same thing as the player's quest log or inventory.
- Browser-local storage is not a secure account system and does not synchronize across devices.
- Existing transaction logic handles a cabinet purchase lifecycle; it should not become a universal quest engine.
- The original `index.html` cabinet application remains the sole player-facing host for all gameplay; do not create a separate game page, app shell, iframe or navigation destination.
- Render scenes/rooms/regions as states or content within the existing CRT and machine-owned artifact-window surfaces; do not interpret those terms as separate HTML pages.
- Treat the CRT as the concise, immediate operating surface and #artifact as the expanded reading/interaction surface for longer game material. Neither replaces the persistent cabinet.
- Preserve keyboard, touch, reduced-motion and audio opt-out support.
- Continue using archive validation and media-manifest checks in CI.

### 1.4 Proposed new runtime layers

Add new modules without collapsing existing responsibilities:

- `js/game-state.js`: player-local progression, visited scenes, flags and save version.
- `js/world.js`: world regions, spaces, exits, entry conditions and scene loading.
- `js/player.js`: player presence, navigation, interaction focus and movement mode.
- `js/objects.js`: game objects, pickup, inspection, use and combination.
- `js/quests.js`: quest definitions, condition evaluation, stages and outcomes.
- `js/puzzles.js`: puzzle state and validation.
- `js/world-events.js`: authored and state-driven world reactions.
- `js/dialogue.js`: optional short exchanges and nonverbal character response.
- `js/soundscape.js`: ambience zones, spatial audio, sound motifs and listening interactions.
- `js/save-manager.js`: versioned save/load and migration.
- `js/game-ui.js`: journal, map, inventory and focus prompts.

The archive remains the canonical store of documentary records. The game layer references record IDs; it does not duplicate full record data. The game engine may be modular, but its renderers must use the existing JIHANKI cabinet interface: the CRT for immediate state and the machine-owned artifact window for expanded content. Game state is separate from archive/purchase state; the player-facing experience is not a separate application.

## 2. Creative thesis and world ontology

### 2.1 The machine as a world

Treat the vending machine as a system whose scale exceeds the cabinet. Its visible face is a user interface, but its internal logic extends through places, objects, routing, storage, memory, time, sound and maintenance.

The machine can be understood through overlapping models:

- **Physical model:** cabinet, display, buttons, coin slot, dispenser, receipt printer, service hatch, power and cooling.
- **Geographic model:** regions, sites, roads, paths, stations, tunnels, rooms, clearings and thresholds.
- **Archival model:** records, documents, photographs, recordings, dates, provenance and relationships.
- **Temporal model:** cycles, seasons, visits, repetition, remembered events and changed states.
- **Social model:** visitors, caretakers, absent people, traces of use and local voices.
- **Dream model:** impossible connections, repeated spaces, altered scale, transitions and anomalies.
- **Player model:** attention, memory, collected objects, learned patterns and personal interpretation.

These are not seven independent worlds. They are seven ways to read the same world.

### 2.2 Central design rule

Every game feature should answer at least one of these questions:

1. What does this reveal about the machine?
2. What does this reveal about a place or memory?
3. What does this let the player notice, access, interpret or change?
4. What meaningful relationship does this establish?
5. What feeling does the interaction produce?

If a feature answers none of them, it is probably decorative complexity.

### 2.3 The machine's personality

The machine is a presence, not a chatty mascot. It may react to repeated visits, preferred categories, objects held, time, discovered signals and player behaviour. Its voice should be sparse and operational: status messages, incomplete receipts, stock notices, system logs and rare personal-seeming remarks.

It must not pretend to know more about the player than browser-local data warrants. Personality adaptation should remain transparent, local, resettable and respectful.

### 2.4 World layers

**Surface / Cabinet** — The initial recognizable interface. Transactions, stock, selection, receipts and first clues.

**Public spaces** — Roadside machines, stations, shops, paths, museums, shrines, parking areas and public routes. These are the accessible geography of the archive.

**Memory spaces** — Rooms or locations organized around specific records, dates, voices, visits and collected impressions.

**Internal machine** — Inventory rooms, product routing, storage racks, cooling systems, receipt mechanisms, power, logs and maintenance corridors. These spaces reinterpret ordinary machine functions as architecture.

**Threshold spaces** — Tunnels, bridges, stairways, forest edges, doorways, passageways, shorelines and places that mediate between regions or modes of reality.

**Anomalous spaces** — Rarely accessible spaces in which the archive's usual rules are bent. They must follow authored symbolic logic, not random noise.

**Deep archive** — A late-game or optional area where the player can inspect provenance, competing versions, missing links and the difference between evidence and interpretation.

### 2.5 Diegetic interface

The interface should feel like part of the world. The CRT and artifact window are two registers of the same machine, not two products:

- The CRT carries immediate state, spatial orientation, machine responses and short action prompts.
- The existing #artifact machine window carries extended reading, source context, object/evidence inspection, clue comparison, investigation detail, full game-local history and multi-step game tools. It is an approved gameplay surface, not an archive-only dialog.
- On desktop the artifact window may open in an optional wide reading mode; text keeps a comfortable measure while maps, media and comparison layouts may use the additional width. Mobile retains the standard constrained window.

- Receipts are compact records of completed operations and discoveries.
- Inventory resembles a storage tray, cabinet shelf or carried pouch.
- The map resembles a machine routing diagram, annotated field map or archive plan.
- Quest information appears as traces, work orders, unfinished receipts or notebook observations.
- System status is expressed through machine indicators, paper, LEDs, CRT text and mechanical sounds.
- Accessibility and settings remain easy to reach even when styled as machine controls.

Do not make the diegetic interface obscure basic usability.

## 3. Reference library and critical readings

References are grouped by what they teach. The purpose is to extract design methods, not surface imitation.

### 3.1 Japanese exploratory and experimental games

#### Yume Nikki — Kikiyama (2004; Steam release 2018)

**Study for:** nonlinear dream geography, silent observation, world-to-world transitions, unusual encounters, collectible effects and interpretive openness.

The official Steam description presents freely explorable dream worlds and collectible effects without a conventional explanatory story. This is relevant to JIHANKI's ability to make exploration itself meaningful.

**Extract:**

- Give each region a distinct internal visual and spatial rule.
- Allow players to enter spaces without immediately knowing their purpose.
- Use a hub or threshold network to create a readable macro-structure.
- Let discoveries alter the player's available actions or perception.
- Avoid explaining every character and encounter.
- Keep a few hidden encounters rare and memorable.

**Do not copy:** character designs, specific dream locations, effects, creatures, maps, sound or plot details. JIHANKI's spaces should derive from its own archive, field material and machine ontology.

Reference: <https://store.steampowered.com/app/650700/Yume_Nikki/>

#### LSD: Dream Emulator — Osamu Sato (1998)

**Study for:** dream logic, nontraditional interaction, collage-like world composition, audiovisual experimentation and the game console as an artistic medium.

In a substantial interview, Sato describes his multimedia-art background, his desire to use the PlayStation as an artistic medium, and the use of dream-diary material as raw material for a world that keeps transforming. He explicitly discusses wanting a game that allows exploration and world transitions without conventional failure barriers.

**Extract:**

- Let collision, proximity, attention or environmental events create transitions.
- Build spaces from strong visual associations rather than realistic geography alone.
- Treat sound, image and interaction as equal materials.
- Permit the player to develop a personal account of what happened.
- Make transitions surprising but establish enough recurring logic that exploration feels intentional.

**Do not copy:** exact transition tables, imagery, soundtrack, textures or visual identity.

Reference: <https://daily.redbullmusicacademy.com/2017/11/osamu-sato-interview/>

#### Eastern Mind: The Lost Souls of Tong-Nou — Osamu Sato (1994)

**Study for:** body transformation, ritualized interaction, bizarre multimedia spaces and a world that behaves according to its own symbolic logic.

Use this as a reference for how an interactive artwork can create a complete symbolic vocabulary. Its relevance is structural and expressive, not an instruction to imitate its imagery.

Reference and creator interview: <https://daily.redbullmusicacademy.com/2017/11/osamu-sato-interview/>

#### Déraciné — Japan Studio / FromSoftware (2018)

**Study for:** quiet supernatural presence, an enclosed location, frozen or shifted time, object-led mystery and narrative revealed through exploration.

**Extract:**

- Make the player feel present in a place whose inhabitants have their own lives.
- Use objects and spatial clues to make the past legible.
- Keep narrative delivery restrained.
- Let the player become an observer and participant rather than a conventional hero.

Reference: <https://blog.playstation.com/2018/06/11/deracine-japan-studio-x-fromsoftwares-ps-vr-debut/>

### 3.2 Exploration, place and indirect narrative

#### A Short Hike — Adam Robinson-Yu (2019)

**Study for:** compact open-world exploration, curiosity rewards, off-path activities, readable navigation and relaxed pacing.

A developer-focused account of the game's design discusses planning for players to take the opposite of the obvious route and still find satisfying pacing. For JIHANKI, the main path should not be the only path that yields meaningful content.

**Extract:**

- Reward detours with small discoveries.
- Make landmarks visually distinct.
- Support short play sessions without making them feel incomplete.
- Let optional activities reinforce the place rather than distract from it.
- Tune navigation for wandering, not speedrunning.

Reference: <https://blog.playstation.com/2021/08/05/crafting-a-tiny-open-world-a-look-behind-the-scenes-at-the-creation-of-a-short-hike/>

#### Proteus — Ed Key and David Kanaga (2013)

**Study for:** sound-driven exploration, environmental musicality, changing seasonal states and the player as an active listener.

A peer-reviewed article examines Proteus's procedural ambient soundtrack as central to wandering through an environment without conventional goals.

**Extract:**

- Let sound change with position, season, proximity and player action.
- Use sound as a navigational and interpretive clue.
- Treat silence as a designed state.
- Make sound discovery meaningful even when it does not unlock a conventional reward.

Reference: <https://doi.org/10.1525/jsmg.2020.1.3.35>

#### Kentucky Route Zero — Cardboard Computer (2013–2020)

**Study for:** magical realism, roads as narrative structure, episodic spaces, strange infrastructure and communities on the margins.

**Extract:**

- Let travel connect stories rather than simply move the player between objectives.
- Build a sense of place through local detail and recurring motifs.
- Let infrastructure carry emotional and social meaning.
- Use interludes and small self-contained episodes.

Reference: <https://kentuckyroutezero.com/>

#### Environmental storytelling — Harvey Smith and Matthias Worch, GDC 2010

**Study for:** using environment, props, lighting, texture, spatial arrangement and system reactions to invite player inference.

The lecture's central premise is to make the environment itself a narrative device. It covers spaces that invite players to infer what happened, using props, scripted events, textures, lighting and dynamic environmental reactions.

Reference: <https://www.gdcvault.com/play/1012647/What-Happened-Here-Environmental>

#### What Remains of Edith Finch — Giant Sparrow (2017)

**Study for:** environmental narrative, embodied interaction, the relationship between literary structure and play, and making physical space carry a point of view.

Use it to study how a player's movement and interaction can become part of the telling, rather than placing all narrative in text.

Reference: <https://www.giantsparrow.com/games/finch/>

### 3.3 Japanese aesthetics: use as design questions, not decoration

The Stanford Encyclopedia of Philosophy surveys historically significant concepts in Japanese aesthetics. They are not universal rules followed by all Japanese people, and should not be flattened into an art-style checklist. The tradition is historically diverse and these concepts have changed over time.

Reference: <https://plato.stanford.edu/entries/japanese-aesthetics/>

#### Mono no aware — 物の哀れ

An awareness of the poignancy of things and their transience.

**Design translation:** records can be precious because they are specific, incomplete, dated and impossible to reproduce. A fading seasonal state or an empty place can matter as much as a dramatic event.

Potential mechanics:

- time-stamped traces;
- seasonal archive layers;
- objects with finite or changing states, without punitive loss;
- records whose context is revealed through multiple dates;
- revisiting a place to notice what changed.

#### Wabi and sabi — 侘び・寂び

Traditions associated with austere, subdued beauty and the patina of age.

**Design translation:** wear, repair, residue, weathering, imperfect maintenance and practical objects can carry visual and emotional value.

Potential mechanics:

- repair an old mechanism without making it pristine;
- compare a location's current and earlier state;
- inspect material surfaces and traces of use;
- preserve an imperfect object rather than replacing it.

#### Yūgen — 幽玄

Mysterious depth or profundity that is not fully disclosed.

**Design translation:** show enough to establish a meaningful presence, but leave room for imagination. Mystery should be structured: clues echo one another, while the full explanation may remain open.

Potential mechanics:

- sound from beyond a visible threshold;
- a room whose geometry is only partly shown;
- recurring symbols in different contexts;
- two plausible interpretations of one event;
- environmental changes with no explanatory popup.

#### Iki — 粋

A historically situated aesthetic notion associated with stylishness, restraint and cultivated urban sensibility.

**Design translation:** avoid overdecorating the interface. Use purposeful contrast, confident restraint, precise timing and a few memorable details.

#### Kire — 切れ

A concept discussed in relation to cutting, discontinuity and expressive breaks, including in poetics and film.

**Design translation:** use deliberate cuts between ordinary and impossible spaces, between sound and silence, between an archival image and its physical echo. The transition should feel authored, not glitchy by default.

### 3.4 Japanese vending machines and public infrastructure

Research the real-world context before designing fictional vending-machine rituals. Japanese vending machines are not merely an exotic prop: they are ordinary infrastructure embedded in everyday life, retail, transport, convenience, tourism and local environments. Their variety is material, commercial and historical.

For research, prioritize:

- Japan Vending System Manufacturers Association and related industry sources for market, machine type and operational context;
- local government and tourism sources for placement, regional use and special machines;
- field photography and firsthand observation for signage, wear, weather protection, payment hardware, stock display and surrounding architecture;
- oral histories or interviews when representing specific places and operators.

**Design requirement:** distinguish documented real-world vending-machine behaviour from fictional machine rules. A maintenance hatch is not a magical portal in documentary mode; it may become one in a clearly fictional game layer.

Research starting points:

- Japan Vending System Manufacturers Association: <https://www.jvma.or.jp/>
- Japan National Tourism Organization: <https://www.japan.travel/en/>
- Stanford Encyclopedia of Philosophy, Japanese aesthetics: <https://plato.stanford.edu/entries/japanese-aesthetics/>

Do not treat a single machine, region or tourist experience as representative of all Japan.

---

## 4. Player experience and design pillars

### Pillar 1 — Curiosity over instruction

The player should often notice a clue before the game names it. Use light, sound, alignment, repeated symbols, a slightly unusual object or a changed machine state to invite investigation.

**Test:** Can a player describe what caught their attention without having been told to look there?

### Pillar 2 — The archive is a real substrate

Real photographs, recordings, documents and place records retain provenance. Fiction can frame them, connect them or let the player encounter them in altered contexts, but must not misrepresent them.

**Test:** Can a collaborator identify which parts are documentary, authored interpretation or fictional world content?

### Pillar 3 — Every system belongs to the machine

Collection, map, sound, quests, maintenance and memory should feel like different interfaces to one world. Avoid unrelated minigames that only exist to increase playtime.

**Test:** Can the system be explained through the vending-machine/world metaphor without strained lore?

### Pillar 4 — Discovery is a meaningful reward

Reward the player with access, knowledge, a new connection, an object with a use, a changed environment, a sound, a record or a new interpretation. Do not rely on XP bars.

**Test:** Would the discovery still feel valuable if no points were awarded?

### Pillar 5 — Quietness is active design

Silence, waiting, empty space, repetition and small changes can be gameplay. Quiet should not mean inert or devoid of feedback.

**Test:** Is the player choosing to observe, listen or wait, rather than being made to wait for a timer?

### Pillar 6 — Accessibility and clarity are part of the artwork

The work can be obscure in meaning, never in basic operation. Controls, text, contrast, audio levels, keyboard navigation, focus states and reduced-motion alternatives must be reliable.

**Test:** Can a new player understand how to inspect, move, open the map and reach settings without a tutorial video?

### Five binding editorial and integration rules

These rules apply to every part of JIHANKI: archive captions, documents, scenes, clues, quest text, receipts, machine messages, sound descriptions, research, interface labels and visitor-created memory.

1. **Show the material before interpreting it.** Describe what a photograph shows, what a recording contains, what happened, where it happened and who made it before adding a reading. Do not append a symbolic interpretation to every record. The actual material should carry the experience; interpretation belongs where it adds specific value.
2. **Keep documentary, recollection, interpretation and fiction distinguishable.** Preserve source and provenance. Attribute personal recollection. State uncertainty plainly. Invented machine objects, transcripts, impossible spaces and authored events must remain identifiable as fiction. Fiction may frame or connect a real record, but must not silently rewrite what it proves.
3. **Use the machine voice only where the machine is speaking.** Operational language belongs in machine UI, selectors, receipts, stock notices, service messages, diagnostics and intentional fiction. Documentary captions and research writing should use direct human language.
4. **Make every connection concrete and legible.** State whether a link is based on the same event/place, companion account, chronology, source/derivative work, sound/visual correspondence, documented route or interpretation. Avoid vague labels, abstract scaffolding and invented links.
5. **Reward attention, not completionism.** Reward noticing, listening, comparing, remembering, returning and interpretation. Do not rely on XP, leaderboards, streaks, artificial scarcity, arbitrary timers, compulsory collection or a mandatory main plot. A quiet self-contained encounter is complete.

These are production constraints, not merely copy-editing preferences. A mechanic or presentation that breaks them must be redesigned or explicitly approved as an exception.

## 5. Core gameplay loop

A recommended loop:

1. **Arrive:** enter a region, room or cabinet state.
2. **Orient:** notice landmarks, exits, sounds, machine signals and available interactions.
3. **Investigate:** inspect objects, listen, read traces, compare records and test hypotheses.
4. **Acquire:** collect an object, memory fragment, field impression, receipt or access token.
5. **Connect:** discover a relationship between a place, date, recording, photograph or mechanism.
6. **Act:** use an object, change a machine state, restore a mechanism or open a route.
7. **Reflect:** update the notebook, map, collection or understanding of the world.
8. **Return or continue:** revisit a place with new knowledge or follow an unlocked passage.

Keep the loop flexible. Not every excursion needs all eight steps.

### 5.1 Primary verbs

| Verb    | Player action                             | Typical affordance                             | Feedback                                            |
| ------- | ----------------------------------------- | ---------------------------------------------- | --------------------------------------------------- |
| Inspect | Focus an object or environmental detail   | Highlight, close-up, context text              | Label, sound, detail view                           |
| Listen  | Attend to ambient or focused sound        | Listening point, directional cue, audio object | New layer, signal, recognition                      |
| Move    | Traverse a scene                          | Path, doorway, route, map link                 | Spatial transition                                  |
| Collect | Pick up a world object or fragment        | Visible object, paper, token, trace            | Inventory entry and subtle sound                    |
| Use     | Apply an object to a target/system        | Compatible target, slot, mechanism             | World-state change                                  |
| Compare | Place two memories or records in relation | Notebook, archive, side-by-side view           | New connection or clue                              |
| Operate | Use a machine or device                   | Buttons, levers, switches, service panel       | Mechanical response                                 |
| Record  | Save an impression or interpretation      | Field notebook prompt                          | Player-authored note or tagged observation          |
| Wait    | Remain in a place and observe             | Ambient time, cycle, signal window             | Environmental variation (optional and non-punitive) |

## 6. World structure and spatial grammar

### 6.1 Macro structure: hub and spokes with hidden loops

Keep the existing cabinet as the persistent host and visible frame of the entire experience. Build a navigable graph of regions and spaces as internal machine-world content, not as a set of external pages or independent app screens. Present each room/region through the existing CRT or another approved cabinet surface. Some routes are direct; others require a discovered clue, object or machine state. Hidden loops reward players who compare views and revisit earlier contexts.

A useful starting model:

- **Cabinet / Front Screen:** the persistent host interface and CRT presentation surface; archive and game-world views appear here without leaving the cabinet.
- **The Route:** outdoor and public geography, map-linked places and travel corridors.
- **The Archive Floor:** media and record rooms, shelves, display cases and index spaces.
- **The Service Interior:** maintenance, stock, machine operation and system logs.
- **The Listening Field:** sound-led locations and acoustic transitions.
- **The Unlisted Circuit:** hidden and anomalous spaces unlocked through multi-step observations.

These are design categories, not final names or required discrete levels.

### 6.2 Space types

1. **Anchor space:** a recognizable hub, machine or landmark.
2. **Transit space:** a road, corridor, tunnel, stair, bridge or path that connects places.
3. **Memory room:** a space associated with a record, event, date or person.
4. **System room:** an internal machine subsystem with operational affordances.
5. **Listening space:** an area where sound carries navigational or narrative information.
6. **Threshold:** an interface between layers, states or interpretations.
7. **Secret space:** optional area with a unique rule, not merely a reward chest.

### 6.3 Navigation philosophy

- The player should rarely become lost in a frustrating way.
- Landmarks, silhouettes, light, sound and spatial repetition should support orientation.
- A diegetic map can be incomplete at first, but the player should always have a simple way to understand where they are and how to return.
- Avoid making hidden content dependent on arbitrary pixel hunting.
- Use visible irregularities to invite investigation, then make successful interaction predictable.
- Teleportation or dream transitions are allowed when the world has taught a recognizable grammar for them.

### 6.4 Example region concepts

**The Cabinet Forecourt (CRT view)** — a roadside-machine environment represented within the existing cabinet's CRT/screen, with concrete pad, utility pole, dim road and distant building. The physical vending-machine cabinet remains visible as the persistent outer frame; the roadside environment is not a separate full-page scene. Teaches inspection, ambient sound and the first receipt.

**The Back of the Display** — a spatial interpretation of the cabinet's internal product system. Rows of slots become rooms; inventory labels become doors; cooling noise becomes weather.

**The Receipt Corridor** — a long narrow space formed from paper rolls and printed fragments. Each receipt points to a documented record or a fictional clue, with provenance clearly shown.

**The Listening Field** — a quiet outdoor or semi-real environment where environmental textures reveal nearby points of interest.

**The Tunnel Threshold** — a transition space based on a real or archive-documented tunnel only when the source material supports it. The fictional layer can extend it, but should never claim that invented geometry is documentary fact.

**The Night Service Room** — an internal terminal available under selected conditions. It exposes status and logs, not an omniscient explanation of the story.

---

## 7. Quest design

### 7.1 What a JIHANKI quest is

A quest is a structured invitation to notice, connect, test, interpret or change something in the world. It may have an explicit prompt, but it can also be discovered through a receipt, object, sound, machine response or repeated environmental detail.

A quest should not simply be “collect five things.” It should create a meaningful relationship among a place, object, memory, system or person.

### 7.2 Quest families

| Family            | Structure                              | Example activity                              | Expected reward                    |
| ----------------- | -------------------------------------- | --------------------------------------------- | ---------------------------------- |
| Field observation | Notice a specific detail in a place    | Find a repeated symbol across three locations | Field impression, route clue       |
| Memory trace      | Visit records in a meaningful sequence | Compare before / during / after material      | Trace object, new annotation       |
| Machine operation | Understand and operate a subsystem     | Restore a jammed receipt mechanism            | New service function               |
| Listening         | Identify, compare or locate a sound    | Follow a sound motif through spaces           | Audio fragment, hidden route       |
| Collection        | Assemble related objects or records    | Complete a set of machine labels              | Context, not just completion badge |
| Spatial puzzle    | Infer a route or spatial rule          | Match a corridor to a map pattern             | Access to a new space              |
| Temporal          | Revisit or compare different states    | See a site in a different cycle               | Changed environment, new reading   |
| Social trace      | Understand traces left by others       | Follow a sequence of notes or objects         | A character perspective or memory  |
| Maintenance       | Diagnose a fault through evidence      | Inspect stock, logs and power signals         | Machine-system insight             |
| Interpretation    | Choose or record a plausible reading   | Connect two conflicting documents             | A player-authored conclusion       |

### 7.3 Quest structure

A quest definition should contain:

- stable ID;
- title and short premise;
- authoring status and visibility;
- documentary, interpretive or fictional classification;
- starting triggers;
- stages;
- explicit and implicit conditions;
- required evidence and optional evidence;
- fail/retry policy;
- completion effects;
- reward type;
- journal text and world feedback;
- linked archive IDs, place IDs, object IDs and scene IDs;
- provenance/citation references when factual claims are involved.

### 7.4 Quest design rules

- Each quest should teach one principal interaction or deepen one existing system.
- A quest must be completable without guessing the author's arbitrary intention.
- Use spatial and audiovisual cues before explanatory text where practical.
- Optional quests should remain optional; no major content should be hidden behind an undocumented sequence of frame-perfect inputs.
- Do not use real people as quest-givers or imply consent to fictionalized dialogue without explicit permission.
- Quests involving real locations must distinguish documented observations from fictional additions.
- Avoid real-world trespass, dangerous routes or instructions to approach restricted infrastructure.
- The player should be able to review what they have learned without being forced into a checklist interface.

### 7.5 Sample quest A — Three Visits to the Clearing

**Type:** memory trace / temporal / observation  
**Status:** proposed example; content references must be verified against current archive records before implementation.

**Premise:** three records seem to concern one clearing at different moments. The player is invited to understand the relationship rather than simply collect them.

**Candidate existing source records:** `photo-127`, `daily-2026-08-03`, `photo-173`, matching the existing curated trace module's source ID list. This is a promising seed because the prototype already encodes a relationship among these records.

**Stages:**

1. Encounter the first photograph and inspect its location/context.
2. Find the dated visit record.
3. Encounter the later photograph.
4. Open the field notebook and compare the three observations.
5. Receive a field-pass object or trace receipt.

**Completion condition:** all required records have been encountered and the player opens the comparison surface. The game should not claim that the records prove more than their source descriptions support.

**Reward:** a field-pass object that appears in the collection and a changed line on the machine's display.

**Design value:** turns an existing memory-trace implementation into an understandable quest pattern while retaining archival evidence and provenance.

### 7.6 Sample quest B — The Receipt That Has No Purchase

**Type:** machine anomaly / investigation  
**Status:** fictional proposal.

**Premise:** a receipt appears in the tray despite no completed transaction. It contains a time, a partial machine code and a location reference that is not visible on the map.

**Stages:**

1. Notice the receipt after a normal cabinet interaction.
2. Inspect its code in the receipt viewer.
3. Find the matching code in a maintenance log.
4. Listen for a short mechanical pattern in the service room.
5. Find a new route behind the receipt printer.

**Completion condition:** receipt clue, log clue and sound clue are all discovered.

**Reward:** access to the Receipt Corridor and a new machine log category.

**Design value:** links ordinary interface operations to exploration and introduces a repeatable “artifact → cross-reference → sound → space” quest grammar.

### 7.7 Sample quest C — A Machine Remembers the Weather

**Type:** environmental / sound / temporal  
**Status:** fictional proposal, with field recordings as possible source material.

**Premise:** the ambient sound around a machine changes after the player discovers several weather-related recordings.

**Stages:**

1. Find or listen to one field recording.
2. Identify a recurring texture in a second recording.
3. Return to a matching outdoor scene.
4. Wait or interact with the environment to hear a layered version.
5. Record an impression.

**Completion condition:** the player has encountered the authored sound motif in the required contexts and records or confirms the observation.

**Reward:** a sound-object in the listening collection and a subtle ambience layer.

**Design value:** makes the player's listening activity alter the game world without turning sound into a conventional lock-and-key puzzle.

### 7.8 Sample quest D — Service Hatch 04

**Type:** maintenance / systems puzzle  
**Status:** fictional proposal.

**Premise:** the service terminal shows an inconsistent status across inventory, power and rotation logs.

**Stages:**

1. Discover a service hint in an ordinary machine message.
2. Inspect the inventory system.
3. Compare with the system log and rotation state.
4. Find the correct maintenance sequence from a diagram or pattern.
5. Operate the service hatch.

**Completion condition:** correct diagnosis and interaction sequence.

**Reward:** maintenance corridor, a new diagnostic view and one optional archive record.

**Design value:** gives existing maintenance UI a diegetic purpose and teaches the player that different machine subsystems expose different views of the same system.

---

## 8. Puzzle design and clue grammar

### 8.1 Puzzle philosophy

JIHANKI puzzles should be observational and relational. The player should solve them by noticing correspondences, comparing evidence, reading spatial structure, listening, testing machine operations or understanding a repeated symbol.

Avoid arbitrary cipher gates, opaque number combinations and puzzles whose only solution is hidden in external walkthrough culture.

### 8.2 Puzzle families

- **Correspondence:** match a photograph detail to a location, object or another record.
- **Sequence:** infer order from dates, machine logs, receipts or sound patterns.
- **Spatial:** use map geometry, routes, door orientation or repeated room layouts.
- **Audio:** distinguish timbre, direction, rhythm, repetition or an environmental change.
- **Mechanical:** operate switches, slots, levers or service routines.
- **Temporal:** revisit after a non-punitive state change or discover a different archive layer.
- **Semantic:** compare wording, symbols, categories, annotations or conflicting interpretations.
- **Contextual:** use an object in the place where its material or provenance makes sense.

### 8.3 Fairness rules

1. Every necessary clue must be present in the game or clearly identified as an external research task.
2. The clue should have at least one recognizable signal: repeated visual, sound, text, placement or state change.
3. Important puzzles should have a gentle hint path.
4. Failure should not consume a unique item or permanently close a route unless that consequence is clearly communicated and reversible.
5. Do not require precise hearing; provide optional visual transcription or signal visualization.
6. Do not make colour the only puzzle channel.
7. Provide a way to review discovered evidence.

### 8.4 Example clue grammar

A recurring symbol appears on a receipt, a photo detail and a service diagram. The first appearance should be noticeable but not explained. The second should make the similarity apparent. The third should make the relationship actionable. A correct interaction produces a small, consistent response: indicator light, sound motif, state log or paper output.

This “notice → recognize → apply” grammar is a reusable pattern across the world.

---

## 9. Objects, inventory and collections

### 9.1 Distinguish three kinds of things

**Archive records** — documentary catalogue entities such as photographs, recordings, videos, documents and projects. These already have stable IDs.

**Game objects** — fictional or authored interactive entities the player can carry, use, combine, inspect or place. Examples: a receipt fragment, a service key, a blank field card, a small machine label.

**Interpretive artifacts** — objects representing a relationship or observation, such as a memory trace, field pass, route rubbing or listening token. These may be generated by completing a quest, but should have clear provenance and conditions.

Do not collapse these into one inventory array.

### 9.2 Inventory principles

- Inventory is a memory aid, not a weight-management simulation.
- Objects should have meaningful descriptions and, where useful, use affordances.
- Key objects should not be permanently missable through accidental disposal.
- Allow inspection without consuming the object.
- Combining objects should be rare and legible.
- An object can change meaning depending on context without becoming a generic key.
- The collection should preserve a readable history of acquisition and source.

### 9.3 Object lifecycle

`available → discovered → collected → inspected → used / placed / combined → archived`

Not every object uses every state. Some discoveries are intangible and belong in a notebook instead of inventory.

### 9.4 Collection as player-authored museum

The collection should not only count things. It should preserve what the player has encountered and let them arrange or compare it. Consider shelves, drawers, receipt rolls, sound reels, map pins and field cards as different collection views.

A completed collection may unlock context, not just a trophy. For example, collecting several machine labels could reveal that their serial patterns correspond to separate archive regions.

---

## 10. Narrative design and writing

### 10.1 Narrative model

Use a distributed narrative with no requirement for a single explanatory narrator. The player assembles context from:

- documentary records;
- captions and field notes;
- machine status messages;
- receipts and system logs;
- environmental traces;
- recurring objects and symbols;
- character fragments or voice recordings;
- place relationships;
- optional authored fiction;
- the player's own notebook entries.

### 10.2 Three truth layers

Every narrative element should be classified:

1. **Documentary:** supported by a source record, original media, date, testimony or citation.
2. **Interpretive:** an editorial reading or hypothesis based on documentary material. Its uncertainty must remain visible.
3. **Fictional:** created for the game. It may be inspired by real themes, but must not masquerade as evidence.

This classification should be available in authoring metadata and, where relevant, visible in the player-facing experience.

### 10.3 Writing voice

Machine language is concise, procedural and occasionally strange. Environmental writing is specific and concrete. Longer documents retain their own authored voice. Avoid a uniform “mysterious Japanese” voice.

Prefer:

- specific nouns over vague poetic abstractions;
- concise status messages;
- observed details over generalized atmosphere;
- intentional gaps rather than deliberately confusing grammar;
- natural Japanese checked by a fluent editor when Japanese text is authored;
- translations that retain the original where useful.

### 10.4 Characters and real people

Real people documented in the archive must not be converted into fictional quest-givers, dialogue characters or supernatural entities without explicit consent and a clear editorial decision. A voice recording is not automatically permission to fictionalize the speaker. Use anonymization only when it is meaningful and does not erase provenance internally.

Fictional characters can appear as traces, notes, silhouettes, operator messages or other limited forms. Avoid unnecessary exposition.

---

## 11. Art direction

### 11.1 Visual thesis

The visual identity should grow from the material contrast between ordinary infrastructure and improbable inner space. It should feel observed, collected and designed—not a stock retro-futurist theme.

Useful material vocabulary:

- painted metal, sun-faded plastics, acrylic display panels;
- printed labels, paper slips, receipts and adhesive residue;
- fluorescent lighting, CRT-like display behaviour and small LEDs;
- concrete, asphalt, damp ground, tile, timber and utility hardware;
- dust, fingerprints, rain, condensation, scratches and repair marks;
- photographic realism placed beside deliberately constructed dream spaces.

### 11.2 Avoid generic visual shortcuts

Do not assume “Japanese” means neon Tokyo, sakura, torii gates, anime characters, kanji wallpaper or cyberpunk. The archive's actual places, objects, photographs and recordings are more specific and more valuable than these shortcuts.

Use real Japanese text only when it belongs to the object, place or authored setting. Check typography and copy with a fluent Japanese-language collaborator. Do not use decorative pseudo-Japanese glyphs.

### 11.3 Visual modes

**Documentary mode:** source photographs, video, scans and field material presented faithfully, with captions and provenance.

**Interpretive mode:** collages, overlays, map annotations, relationships and visual comparisons. Clearly authored as interpretation.

**Fictional world mode:** constructed 2D/2.5D spaces, dream transitions, impossible architecture and machine interiors. These can transform source motifs but should not be presented as unaltered documentary media.

### 11.4 Composition and movement

- Favor strong silhouettes and readable landmarks.
- Let some scenes be sparse; negative space is an asset.
- Use scale shifts carefully: an ordinary object may become architecture, but the player should recognize the motif.
- Transitions can be hard cuts, sliding CRT changes, paper feeds, power interruptions or spatial dissolves, each used consistently.
- Motion should be purposeful and relatively restrained.
- Provide reduced-motion alternatives for camera movement, flicker and parallax.

### 11.5 Art production checklist

For every scene, define:

- scene intent and emotional tone;
- documentary/interpretive/fictional classification;
- location and time context;
- composition and navigation landmarks;
- palette and material references;
- lighting and weather state;
- interactive objects and exits;
- animation list and motion budget;
- soundscape and acoustic cues;
- source media references and usage rights;
- mobile layout strategy;
- accessibility and reduced-motion alternative.

---

## 12. Sound and music design

Sound is not a decorative background layer. It is one of the game's world systems and potentially a navigation language.

### 12.1 Sound categories

- **Machine sounds:** motors, buttons, coin/credit, dispensing, paper feed, cooling, relay, door and service hatch.
- **Environmental textures:** wind, rain, insects, traffic, birds, water, footsteps, room tone and distant activity.
- **Memory audio:** music, voice, performances and recordings already present in the archive.
- **Anomaly signals:** rare motifs that signal an unusual state or hidden route.
- **Silence:** designed absence, not merely missing audio.

### 12.2 Layered soundscape

Each scene can define:

- base ambience;
- positional or proximity layers;
- event-triggered sounds;
- interactive sound sources;
- a musical layer, if any;
- anomaly layer;
- mix priorities and ducking rules.

Sound should change gradually when the player moves between zones. Foreground media should duck or pause ambience predictably. The player's mute setting must always override scene audio.

### 12.3 Sound as clue

Use a motif to connect places, not simply to signal “correct answer.” A pattern can become recognizable through repetition and context. The player may learn that a certain mechanical resonance appears near service spaces, or that a field recording contains a texture repeated in a constructed room.

Do not require a player to distinguish subtle audio frequencies without an equivalent accessibility cue. Offer captions, a visual pulse, a waveform or a notebook transcription when the clue is essential.

### 12.4 Existing assets

The repository contains substantial audio in `media/sound/`, including JIHANKI SFX, field textures, voice and music. Audit the existing manifest and rights/consent status before assigning any clip to a narrative role. Preserve original files and create processed derivatives separately.

### 12.5 Technical sound requirements

- Respect browser autoplay restrictions; start sound only after a clear user gesture.
- Provide master, ambience and effects controls.
- Persist mute/volume preferences locally.
- Avoid multiple overlapping copies of the same loop.
- Use fades for scene transitions and foreground media.
- Make sound state deterministic enough for quest testing.
- Provide transcript/caption alternatives for meaningful speech and essential clues.

---

## 13. Time, cycles and machine behavior

### 13.1 Time as an optional dimension

Use time-of-day, weather, season and visit history to create changes, but do not punish players for missing a real-world time window. A browser game must work across time zones and irregular play schedules.

Recommended model:

- a stable authored world clock or scene-state cycle;
- optional local-time ambience variation, never a hard gate for essential progression;
- seasonal variants selected through authored state, not only the user's real calendar;
- visit history stored locally;
- explicit rules for any timed interaction.

### 13.2 Machine behavior

The machine can respond to:

- first visit;
- repeated visits;
- the current region;
- recently opened record categories;
- collected game objects;
- completed memory traces;
- service/maintenance interactions;
- time or world cycle;
- anomalies already seen.

Do not let random selection hide critical content. Randomness may select among cosmetic or optional reactions; progression triggers must be reproducible and testable.

### 13.3 Anomalies

An anomaly is a deliberate deviation from an established rule. It should have:

- a trigger condition;
- an eligible scene/state;
- rarity and cooldown;
- a recognizable audiovisual signature;
- a clear exit or recovery path;
- a log or memory consequence when appropriate;
- an accessibility-safe presentation.

Avoid relying on uncontrolled random popups. The existing low-probability anomaly prototype is useful as a seed, but production anomalies should be authored and testable.

---

## 14. Character, presence and social traces

JIHANKI need not have a large cast. Presence can be conveyed by use, maintenance, absence and traces.

Possible forms:

- an operator's handwritten maintenance note;
- a regular visitor's repeated pattern, represented only with consent or as explicit fiction;
- a voice heard from a recording device;
- an empty room with evidence of recent use;
- a character who appears only in an object or record;
- an unnamed figure whose purpose is never completely explained.

A character should have a clear reason to exist beyond delivering exposition. Give them a recurring material or behavioural signature: a way of annotating, a sound, an object they repair or a route they use.

Do not turn actual archive participants into game characters by inference.

---

## 15. Interface and player experience

The items below are **view types or states inside one persistent JIHANKI application**, not separate browser pages or independent game shells. The original cabinet remains visible as the host frame while the CRT or an integrated cabinet surface changes its contents.

### 15.1 Primary screens

- Cabinet / world hub
- Exploration scene
- Map / route diagram
- Inventory / object tray
- Field notebook / journal
- Archive record viewer
- Receipt viewer
- Listening interface
- Maintenance terminal
- Settings and accessibility

### 15.2 Interaction model

Prefer a consistent inspect/use model:

1. The player moves focus or pointer to an interactable.
2. A subtle focus state identifies it.
3. A short label or affordance appears.
4. The player chooses inspect, use, collect or enter when appropriate.
5. A clear response occurs.
6. The state change is persisted if meaningful.

Do not make every object clickable. Prioritize meaningful affordances and use ambient composition to direct attention.

### 15.3 Input modes

**Desktop:** keyboard and mouse. Provide a documented keyboard map. Avoid requiring hover-only interactions.

**Mobile:** touch targets, explicit tap-to-inspect, simple gesture vocabulary and reliable back navigation. Avoid relying on hover or multi-finger gestures.

**Controller:** optional future support; do not design the initial version around unsupported assumptions.

### 15.4 Accessibility

- readable text sizes and contrast;
- keyboard navigation and visible focus;
- screen-reader labels for controls and meaningful media;
- captions/transcripts for speech and essential audio cues;
- visual alternatives to audio-only clues;
- reduced motion;
- no essential flashing effects;
- volume controls and full mute;
- adjustable text density where practical;
- no colour-only information;
- pause/exit paths for ambient or long-running scenes.

---

## 16. Technical architecture proposal

### 16.1 Architecture principles

1. Keep archive data canonical and independent of quest state.
2. Use stable IDs and explicit references between systems.
3. Separate rendering from game-state transitions.
4. Make quest conditions pure and testable where possible.
5. Keep player state serializable and versioned.
6. Treat every content item as authored data rather than hard-coded DOM behaviour.
7. Keep documentary provenance attached to the source, not inferred from the scene.
8. Prefer progressive enhancement and browser compatibility over a heavy engine migration before validating the game loop.

### 16.2 Recommended incremental approach

The existing project is a browser application with modular JavaScript, structured JSON/JS data, CSS and offline support. The existing `index.html` cabinet application is the required player-facing host. Do not create a second game page or replace the cabinet with a standalone game shell. Mount the constrained 2D/2.5D game renderer inside the current CRT/screen area and prove the world model, scene transitions, object use, quest evaluation and save behaviour there. Do not immediately replace the site with a new engine.

After the vertical slice, evaluate whether a scene renderer such as Phaser or PixiJS is justified. Choose a library based on an explicit technical spike, not preference alone.

Potential technology candidates:

- **Existing DOM/CSS + Canvas:** best for retaining current interface and building focused room scenes.
- **Phaser:** useful if the project requires a mature 2D game loop, scene manager, input and camera systems.
- **PixiJS:** useful for a custom 2D renderer and layered visual composition when physics/gameplay needs are light.
- **Howler.js or Web Audio API:** audio management; compare with the existing audio module before adding a dependency.
- **JSON Schema / Ajv:** structured validation for quest, world and object data.
- **Playwright:** browser interaction and regression tests.

Do not add a framework merely because a reference game uses one. The architecture should serve JIHANKI's scale and maintenance capacity.

### 16.3 Proposed data model

Example world scene:

```json
{
  "id": "scene-cabinet-forecourt",
  "title": "Cabinet Forecourt",
  "layer": "surface",
  "truthLayer": "interpretive",
  "regionId": "region-route",
  "entryConditions": [],
  "exits": [
    {
      "id": "exit-to-road",
      "targetSceneId": "scene-roadside-path",
      "conditionIds": []
    }
  ],
  "objects": ["obj-receipt-fragment", "obj-weathered-label"],
  "archiveRecordIds": ["photo-example-id"],
  "soundscapeId": "soundscape-forecourt",
  "visualProfile": "forecourt-night",
  "tags": ["hub", "machine", "outdoor"]
}
```

Example game object:

```json
{
  "id": "obj-receipt-fragment",
  "name": "Unmatched Receipt Fragment",
  "kind": "clue",
  "truthLayer": "fictional",
  "description": "A narrow paper strip with a cut-off machine code.",
  "inspectText": "The time is printed clearly. The purchase line is blank.",
  "icon": "assets/objects/receipt-fragment.svg",
  "stackable": false,
  "persistent": true,
  "useTargets": ["target-service-log-index"],
  "sourceRecordIds": [],
  "tags": ["paper", "machine", "clue"]
}
```

Example quest:

```json
{
  "id": "quest-three-visits-clearing",
  "title": "Three Visits to the Clearing",
  "summary": "Compare three records associated with the same place.",
  "status": "draft",
  "truthLayer": "interpretive",
  "startConditions": [{ "type": "record-viewed", "recordId": "photo-127" }],
  "stages": [
    {
      "id": "before",
      "conditions": [{ "type": "record-viewed", "recordId": "photo-127" }],
      "journalText": "A photograph from before the visit."
    },
    {
      "id": "visit",
      "conditions": [
        { "type": "record-viewed", "recordId": "daily-2026-08-03" }
      ],
      "journalText": "The visit is now part of the trace."
    },
    {
      "id": "after",
      "conditions": [{ "type": "record-viewed", "recordId": "photo-173" }],
      "journalText": "A later image completes the sequence."
    }
  ],
  "completionConditions": [
    { "type": "all-stages-complete" },
    { "type": "action", "actionId": "open-memory-comparison" }
  ],
  "rewards": [
    { "type": "add-object", "objectId": "obj-field-pass-satyam-1" },
    { "type": "world-flag", "flag": "trace-satyam-1-complete" }
  ],
  "sourceRecordIds": ["photo-127", "daily-2026-08-03", "photo-173"],
  "placeIds": [],
  "notes": "Validate record descriptions and editorial relationships before release."
}
```

### 16.4 Condition vocabulary

Start with a small, explicit set of conditions:

- `scene-entered`
- `scene-visited`
- `record-viewed`
- `record-compared`
- `object-collected`
- `object-inspected`
- `object-used`
- `sound-heard`
- `machine-state`
- `flag-set`
- `all-stages-complete`
- `action`
- `world-cycle`

Do not use arbitrary JavaScript strings in content files. A constrained condition schema is safer, easier to validate and easier for collaborators to author.

### 16.5 Event model

Use an event stream for state changes such as:

- `scene:entered`
- `scene:exited`
- `object:collected`
- `object:inspected`
- `object:used`
- `record:viewed`
- `record:compared`
- `sound:heard`
- `machine:state-changed`
- `quest:started`
- `quest:stage-completed`
- `quest:completed`
- `anomaly:triggered`

Events should be deterministic and carry IDs, timestamps and minimal data. Avoid storing sensitive browsing information. Do not send player behaviour to a server without an explicit product and privacy decision.

### 16.6 Save data

Keep saves local initially. Use a versioned top-level schema and migration functions.

Example:

```json
{
  "schemaVersion": 1,
  "savedAt": "2026-12-01T00:00:00.000Z",
  "currentSceneId": "scene-cabinet-forecourt",
  "visitedSceneIds": [],
  "flags": {},
  "inventoryObjectIds": [],
  "questStates": {},
  "notebookEntries": [],
  "settings": {
    "muted": false,
    "reducedMotion": false
  }
}
```

Requirements:

- autosave at safe state boundaries;
- manual export/import of save data;
- clear/reset with confirmation;
- migration from old versions;
- recovery from corrupt or partial data;
- do not overwrite archive collection state accidentally;
- do not claim browser-local data is account-backed or synchronized.

### 16.7 Rendering and performance

- Load scene assets lazily.
- Preload only the immediate next scene when useful.
- Provide responsive image sizes and video poster frames.
- Avoid running many independent animation loops.
- Respect reduced-motion and low-power devices.
- Keep 2D interaction responsive on desktop and mobile.
- Set a measurable performance budget before introducing a large renderer.
- Use the media manifest for integrity and existence checks.

### 16.8 Testing

- unit tests for quest condition evaluation;
- unit tests for state transitions and save migrations;
- schema validation for all world/quest/object data;
- integration tests for a complete quest;
- browser tests for keyboard, touch and back navigation;
- accessibility checks for focus, labels and reduced motion;
- regression tests for current archive features;
- media manifest and broken-link checks;
- manual playtest notes with reproducible steps.

---

## 17. Content authoring and collaboration workflow

### 17.1 Content pipeline

1. **Research:** record a source, URL, date accessed, creator, relevant context and usage restrictions.
2. **Evidence review:** classify it as documented, interpretive or fictional.
3. **Concept:** define the intended player experience and why the content belongs in JIHANKI.
4. **Design:** write scene/quest/object definitions and interaction conditions.
5. **Asset production:** create or prepare image, sound, text, animation and layout files.
6. **Implementation:** connect content through IDs and validated data.
7. **Playtest:** observe whether the clue and reward make sense without verbal explanation.
8. **Review:** validate provenance, Japanese language, accessibility, rights and performance.
9. **Release:** add changelog entry and preserve relevant source history.

### 17.2 Required metadata for new content

- stable ID;
- title;
- content type;
- truth layer;
- source/provenance;
- author/editor;
- date created or observed;
- region/scene associations;
- related archive IDs;
- tags;
- rights/consent notes;
- accessibility notes;
- implementation status;
- review status.

### 17.3 Collaborator roles

**Creative director:** maintains the core thesis and resolves conflicts between systems and artistic intent.

**Game designer:** defines loops, quest rules, puzzle fairness, progression, balance and playtest criteria.

**World/environment designer:** plans spatial grammar, scene graph, landmarks, transitions and interaction placement.

**Programmer:** implements state, scene runtime, save/load, conditions, rendering, input and testing.

**Visual artist:** creates scenes, objects, UI assets, transitions and visual variants.

**Sound designer/composer:** builds ambience, motifs, transitions, spatial sound and mix rules.

**Writer/editor:** authors machine text, environmental traces, notebook content and fictional documents; maintains truth-layer clarity.

**Research/editorial collaborator:** verifies facts, places, dates, cultural context, provenance, translations and consent.

One person may hold multiple roles, but responsibilities should be explicit.

### 17.4 Review gates

No content should ship without:

- source and rights check;
- documentary/interpretive/fictional classification;
- working implementation and recovery path;
- mobile/keyboard test;
- accessibility review;
- provenance check for real people and places;
- content schema validation;
- a short playtest.

---

## 18. Production roadmap

The canonical staged plan is maintained in docs/project/DEVELOPMENT_MILESTONES.md. The production phases below are its bible-level summary. They intentionally place archive integration at the centre of the first playable slice rather than treating it as a later optional feature.

### M0 — Preservation and branch baseline

Preserve the full game-design branch and all off-main game, archive, design, owner-correction, QA, layout, sound and agent work. Record exact commits, tests, assets, state ownership and recovery procedures. Do not perform feature work directly on main.

### M1 — Unified experience and design rules

Make the game the primary experiential structure of the whole archive. Reconcile the bible, artistic direction, machine-world model, integration contract and milestones. Adopt the five rules in section 4 across all content, implementation and review. Map every existing subsystem to one shared world and one canonical owner.

### M2 — Machine-native interface and CRT

Preserve the actual cabinet, CRT, selectors, COIN, HOME, pickup and measured action controls. Establish coherent archive, exploration and service presentation registers using one JIHANKI design system. Complete the applicable owner corrections for HOME lifecycle, control pictograms, CRT visual parity, compact layouts and existing machine-window reuse.

### M3 — Archive as playable world

Connect stable archive records, typed relationships, real geography, chronology, categories, Search and the artifact viewer. Build rooms and routes as views over canonical source records, not duplicated content. The same records must be reachable through map, time, category, direct search and authored investigation.

### M4 — Personal path and memory

Integrate local encounter history, receipts, game Pocket, archive Collection, memory traces and visitor notebook while preserving distinct data responsibilities. Provide a retraceable personal route and honest local save/export/reset behaviour.

### M5 — Integrated investigations

Complete a polished Cabinet Forecourt / Return Channel / Three Cut Marks vertical slice that uses existing archive material, typed relationships, physical machine controls and game-state logic. Add only internal machine spaces and mechanics that reveal an actual system or a meaningful relationship.

### M6 — Shared sound and listening

Use the existing audio owner, field-source families, Sound Lab and Archive Listening. Build at least one audio-led investigation with an accessible alternative, shared mute and foreground-media arbitration.

### M7 — Authored content and visual atmosphere

Apply the editorial rules to all writing. Expand only source-grounded scenes, carefully labelled fictional spaces and meaningful transitions. Keep documentary media intact. Develop a restrained liminal atmosphere without generic horror or illegible UI.

### M8 — Integrated playtesting and QA

Test whether visitors experience one coherent game/archive. Verify that the archive systems, controls, sound, storage, scene state, accessibility and return paths work together on mobile and desktop. Separate automated results from real-browser/device acceptance.

### M9 — Release and maintenance

Prepare a stable public art-game release with documented provenance, credits, privacy, local storage, known limitations, reproducible validation and a maintenance workflow. The project owner approves merge/deployment.

### Production principle

The vertical slice must prove archive/game unity from its first encounter. Do not build a standalone game first and promise archive integration later. Each added scene should use canonical archive material or reveal a meaningful part of the machine; each archive feature should remain a meaningful way to explore the same world.

---

## 19. Quality bar and evaluation

Evaluate the game against the following questions:

### Creative coherence

- Does the vending-machine metaphor shape actual interactions, not just the visual theme?
- Do the archive and fictional layers complement rather than confuse one another?
- Are the spaces specific to JIHANKI?
- Is mystery supported by recognizable patterns?

### Game design

- Does the player have a meaningful reason to inspect, listen, compare or return?
- Are quests discoverable, fair and optional where intended?
- Do rewards change understanding, access or perception?
- Does the game work in short sessions?

### Content and research

- Are real-world claims supported by sources?
- Are uncertainty and interpretation labeled?
- Are Japanese language and cultural references handled carefully?
- Are all media rights and consent questions resolved?

### Engineering

- Is game progression separate from archive browsing and machine transactions?
- Are state changes deterministic and testable?
- Can saves recover from corruption and migrate safely?
- Does the game remain usable on mobile and low-power devices?

### Emotional experience

- Does the game make the player curious rather than simply confused?
- Are moments of quiet intentional?
- Do small discoveries feel valuable?
- Does the experience leave room for the player to form their own interpretation?

---

## 20. Risks and mitigations

| Risk                                           | Why it matters                                 | Mitigation                                                                                                 |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| “Japanese aesthetic” becomes cliché            | Weakens specificity and cultural credibility   | Use primary research, real locations/materials, contextual language review and explicit anti-cliché review |
| The archive is gamified without transformation | The site remains a catalogue with quest labels | Make spatial navigation, object affordances and world reactions central                                    |
| Documentary and fiction blur                   | Misrepresents real people, places or events    | Mandatory truth-layer metadata and provenance display                                                      |
| Too many unrelated systems                     | Scope expands and the metaphor loses force     | Every system must serve the machine ontology and core verbs                                                |
| Random anomalies feel arbitrary                | Player cannot infer rules or trust progression | Authored triggers, cooldowns, recognizable signals and deterministic tests                                 |
| Browser storage limitations                    | Players may lose progress or expect sync       | Versioned saves, export/import, clear messaging and recovery paths                                         |
| Sound-only clues exclude players               | Essential content becomes inaccessible         | Captions, visual equivalents and adjustable audio                                                          |
| Mobile controls become cumbersome              | Browser audience cannot navigate               | Touch-first playtests and simple interaction vocabulary                                                    |
| Overbuilding before playtesting                | Large investment in unproven architecture      | One polished vertical slice before engine migration or world expansion                                     |

---

## 21. Open creative decisions

These should be decided through prototyping rather than assumed:

1. **Representation:** primarily 2D illustrated rooms, photographic collage, 2.5D spaces or a hybrid?
2. **Player presence:** visible avatar, first-person camera, cursor/point-and-click presence or no avatar?
3. **World navigation:** continuous movement, room-to-room point-and-click or hybrid?
4. **Narrative density:** how much authored fiction should sit alongside documentary archive material?
5. **Machine voice:** how often should the machine appear to respond personally?
6. **Time system:** authored cycles, real local time variants or a mixture?
7. **Save portability:** browser-local only initially, or export/import as a first-release feature?
8. **Japanese language:** Japanese-first, bilingual Japanese/English, or English-first with Japanese source content?
9. **Ending model:** no single ending, optional completion event, several interpretive endings or a finite authored conclusion?

Recommended defaults for the first slice: 2D/2.5D hybrid; no mandatory avatar; room-to-room exploration with simple direct movement; documentary substrate with a modest fictional layer; restrained machine voice; authored cycles; local saves with export; bilingual-ready content model; no compulsory final ending.

---

## 22. Glossary

- **Archive record:** canonical documentary catalogue entity with stable ID.
- **Game object:** interactive item created for the game layer.
- **Interpretive artifact:** an item or record created from a documented relationship or player observation.
- **Truth layer:** documentary, interpretive or fictional classification.
- **Scene:** a navigable playable space or interface-state environment.
- **Region:** a grouping of scenes connected by geography or design logic.
- **World flag:** a persistent boolean or enumerated state used by conditions.
- **Quest stage:** an authored milestone within a quest.
- **Trace:** a clue chain formed by connected records, places, times or objects.
- **Anomaly:** a deliberate rule deviation with authored trigger and feedback.
- **Diegetic interface:** an interface element that exists inside the fiction, such as a receipt or service terminal.
- **Field impression:** an observation or interpretation recorded by the player.

---

## 23. Reference and research bibliography

The list below is a starting bibliography, not a claim that every reference has been exhaustively analyzed. For production, record exact sections, timestamps, quotes, dates accessed and the design decision each source informed.

### Games and creator material

- Kikiyama, _Yume Nikki_. Official Steam listing: <https://store.steampowered.com/app/650700/Yume_Nikki/>
- Osamu Sato, _LSD: Dream Emulator_ and _Eastern Mind_. Red Bull Music Academy interview: <https://daily.redbullmusicacademy.com/2017/11/osamu-sato-interview/>
- PlayStation Blog, “Déraciné: Japan Studio x FromSoftware's PS VR Debut”: <https://blog.playstation.com/2018/06/11/deracine-japan-studio-x-fromsoftwares-ps-vr-debut/>
- Adam Robinson-Yu, _A Short Hike_, development discussion: <https://blog.playstation.com/2021/08/05/crafting-a-tiny-open-world-a-look-behind-the-scenes-at-the-creation-of-a-short-hike/>
- Cardboard Computer, _Kentucky Route Zero_: <https://kentuckyroutezero.com/>
- Giant Sparrow, _What Remains of Edith Finch_: <https://www.giantsparrow.com/games/finch/>
- Ed Key and David Kanaga, _Proteus_; academic discussion of its soundscape: <https://doi.org/10.1525/jsmg.2020.1.3.35>

### Game design and environmental storytelling

- Harvey Smith and Matthias Worch, “What Happened Here? Environmental Storytelling,” GDC 2010: <https://www.gdcvault.com/play/1012647/What-Happened-Here-Environmental>
- Matthias Worch, lecture context and notes: <https://www.worch.com/2010/03/11/gdc-2010/>

### Japanese aesthetics and cultural research

- Graham Parkes, “Japanese Aesthetics,” Stanford Encyclopedia of Philosophy: <https://plato.stanford.edu/entries/japanese-aesthetics/>
- Japan Vending System Manufacturers Association: <https://www.jvma.or.jp/>
- Japan National Tourism Organization: <https://www.japan.travel/en/>

### Project-specific primary sources

- JIHANKI repository: <https://github.com/ilyaminineli/jihanki-site>
- JIHANKI deployed archive: <https://ilyaminineli.github.io/jihanki-site/>
- SAIKONEON: <https://saikoneon.com/>

---

## 24. Immediate next step

Do not begin by writing a large linear story or building dozens of disconnected rooms. Implement one vertical slice that proves the thesis:

**A player approaches the cabinet, discovers a receipt clue, enters one internal or adjacent space, finds a record/object, connects it to an existing archive memory, changes one machine state and returns with a new understanding of the cabinet.**

If that small experience feels like entering a coherent world—and not browsing a website with extra steps—the design is working.

## Owner-correction briefs — current owner decisions

Before planning or executing a new task that affects this subject, read the [Owner-Correction Briefs index](../implementation/owner-correction-briefs/README.md) and every relevant brief. These documents record explicit corrections from the project owner's review of the integrated application, including bugs, inaccurate UI/design, interaction problems and implementation requirements. A relevant brief supersedes conflicting older guidance in this document. Link its brief/item IDs in the new task and handoff. Do not mark a correction SOLVED until the actual required change is implemented and verified at an exact commit SHA; UI corrections also require relevant browser/device evidence. The original brief's resolution ledger is the source of truth.


## Living Archive Reinvention — 5 December 2026

The new strategic phase develops the same central premise—**the vending machine is the world**—through an explicitly systemic archive experience. Archive records, places, dates, documents, relationships, sound, machine components and visitor-local memory should operate as one coherent environment, not as a separate game layer. The visitor should be able to act on an entity because of its context and affordances, not because they have entered a mini-game with a new instruction set.

This direction does not require a full first-person 3D immersive sim. It borrows the design principles of coherent rules, meaningful affordances, interacting systems and multiple understandable ways to proceed. It prioritises human curiosity and source material over quest count, generated machine personality, random anomalies or completion metrics.

The governing documents are the [Living Archive Research](../design/research/2026-12-05-JIHANKI-LIVING-ARCHIVE-REINVENTION-RESEARCH.md), [Living Archive System Specification](../superpowers/specs/2026-12-05-jihanki-living-archive-design.md) and [M11–M17 Implementation Plan](../superpowers/plans/2026-12-05-jihanki-living-archive-plan.md). They refine this bible's direction; they do not authorise changing existing cabinet geometry, deleting mechanics, mutating archive facts or migrating saves without their milestone gates and owner review.

M10 modular documents remain the current authoring precedent. Future mechanics should reference stable canonical IDs through optional profiles, with one typed relationship graph and a finite deterministic handler registry. The proposed profile format is not yet a runtime contract.
