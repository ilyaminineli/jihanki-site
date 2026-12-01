# JIHANKI — Machine-Hosted Gameplay Integration Contract

**Status:** Owner-approved, binding architectural decision  
**Applies to:** All game design, implementation, QA, agent prompts, milestones, ADRs and future development rounds  
**Canonical host:** The existing JIHANKI application in `index.html`  
**Working branch:** `game-design`

## 1. Non-negotiable decision

**JIHANKI ITSELF IS THE GAME. THE EXISTING VENDING MACHINE IS THE PLAYER-FACING WORLD AND THE HOST ENVIRONMENT FOR ALL GAMEPLAY.**

The existing vending-machine application is not a launcher, title screen, portal, decorative frame or introductory menu for another game. The visitor plays by operating and exploring JIHANKI itself.

The physical cabinet remains the persistent frame of the experience. Its CRT/screen is the principal dynamic presentation surface. The eight selectors, coin control, HOME control, pickup slot, receipts, maintenance/service interface, archive and shared sound system remain parts of the same machine-world.

This is an application and interaction requirement, not merely a metaphor or visual theme.

## 2. One player-facing application; modular implementation is allowed

The canonical player-facing application remains the existing JIHANKI page, currently `index.html`.

Permitted implementation structure:

- separate JavaScript modules for game state, conditions, save/load, quests and object logic;
- separate JSON/structured definitions for scenes, objects, quests and soundscape;
- schemas, validators, unit tests and integration adapters;
- a game renderer mounted inside the existing CRT/screen content area;
- internal view states, overlays or panels that remain visually and functionally part of the cabinet;
- a separate game-save namespace, provided it does not overwrite archive storage.

These are code and data boundaries. They do **not** authorize a second player-facing application.

A modular engine is acceptable. A standalone game application is not.

## 3. Required presentation model

The application must preserve the original cabinet shell and its recognizable geometry while gameplay is active.

### Physical cabinet

The original cabinet artwork, body, proportions, selectors and physical control areas remain present and recognizable. Do not replace the cabinet with a new game layout.

### CRT / screen

The existing CRT and its content area host the changing presentation of the machine-world, including:

- ordinary archive views;
- game-world views and internal machine spaces;
- archive records and media;
- inspection, clue and puzzle feedback;
- object and collection interfaces;
- notebook, receipt and status views;
- maintenance and diagnostic views;
- machine responses and anomalies.

An authored room, region or scene is a **content/view state rendered within the existing machine interface**. It is not a new browser page or an independent application shell.

The scene renderer must be mounted inside the existing CRT/screen surface or another explicitly approved area of the existing cabinet. Scene artwork and hotspots must remain contained within that machine surface; they must not replace the whole browser viewport.

### Existing artifact / machine window

The existing #artifact / .artifact-window is the cabinet's second content surface. It is a machine-owned overlay inside the same JIHANKI application, not a separate page, game shell or independent modal system.

Use the CRT for immediate scene state, concise orientation, hotspots and short feedback. Use the existing artifact window as the expanded reading and interaction space for longer game elements where its larger viewport materially helps: object inspection, evidence dossiers, source context, clue comparison, relationship detail, full Pocket and Field Notebook views, investigation/history panels, and game-save tools. It may also host future authored game panels and multi-step interactions, provided they remain within the same machine window and preserve game/archive data ownership.

Game-owned content must enter through the public machine-owned JIHANKI_MACHINE.openGameDialog({ id, title, content, returnFocus }) / closeGameDialog(id) adapter. The machine retains close/backdrop/Escape/Tab, focus restoration, view/transaction guards and shared-audio suppression. Dynamic content must be escaped. Closing a game dialog restores the same CRT scene/panel and initiating control; opening it must not reset game state or mutate canonical archive records, collection, receipts, credits or stock.

The artifact window has a standard constrained layout and an optional wide reading mode on desktop. Wide mode expands the existing window, not the cabinet or CRT; it should retain comfortable text line lengths while allowing media, maps and comparison layouts to use more horizontal space. On narrow screens it retains the normal responsive window and scrolling behaviour. No second modal, global navigation or replacement game surface is permitted.

### Existing controls

The existing eight selectors, coin control, HOME control and pickup slot should be given coherent, context-sensitive gameplay roles where appropriate. The Game Designer must define their use from the real cabinet geometry and existing behaviour.

Do not duplicate them with an unrelated page-level game controller row. Additional controls are acceptable only where the existing machine genuinely lacks an accessible affordance, and they must remain integrated into the cabinet presentation.

### Archive continuity

The visitor must be able to move between archive and game-world functions without leaving JIHANKI. Preserve the existing archive, record viewer, search, collection, receipts, geography, chronology, listening and maintenance capabilities.

The game may have its own progression state, inventory and quest data. Those must remain logically separate from canonical archive records, purchase transactions and archive collections, while being presented through the same machine.

## 4. Explicitly forbidden player-facing architecture

Do not create or use:

- `game.html` as the playable game destination;
- a separate game homepage or start page;
- a full-page `.game-shell` or equivalent replacement for the cabinet;
- a second application header, footer or global navigation that replaces the machine;
- an independent full-screen world/scene app outside the cabinet;
- an iframe containing a separate game;
- a separate route that abandons the cabinet and makes another page the actual game;
- a launch button that takes the visitor away from the original JIHANKI machine;
- duplicate game-only controls that make the original cabinet irrelevant.

Do not attempt to satisfy this contract by copying the cabinet's colours, fonts or artwork into a separate web game. Do not leave the cabinet visible only as a background while gameplay happens in an unrelated layout.

A temporary CRT state, inspection panel, record overlay, game-owned machine-window panel or service display is allowed only when it remains part of the existing JIHANKI application and preserves the cabinet as the persistent environment. The existing #artifact window is explicitly approved for expanded game content; a new game-specific modal is not.

## 5. Meaning of scene, room, region and transition

Use these terms consistently:

- **Scene:** an authored content/presentation state of the machine-world, rendered within the existing cabinet interface.
- **Room / region:** a contextual grouping or internal geography represented through the CRT or an integrated cabinet surface. It does not imply a separate HTML page.
- **Transition:** a change of the machine's current display/state, possibly accompanied by sound, lighting, receipt or selector feedback. It does not mean navigating away from JIHANKI.
- **Return:** restoring the cabinet's stable display/state or the previous machine context using HOME or another explicit machine affordance.
- **Game engine:** the internal state/logic layer. It is not the player-facing application.

The world may depict a roadside forecourt, a tunnel, a memory room, a service channel or an impossible internal space. Such content remains a representation shown by the machine. The visitor does not leave the host application or the persistent cabinet.

## 6. Existing architecture and integration

Before implementation, inspect and preserve the responsibilities of:

- `index.html`;
- `js/machine.js`;
- `js/interaction-model.js`;
- cabinet shell and CRT styles;
- existing selector and control hit areas;
- archive record/artifact viewer, including the machine-owned #artifact overlay and wide-reading presentation;
- archive collection and receipt systems;
- maintenance/service interface;
- geography, chronology and discovery;
- `js/audio.js`;
- `sw.js` and offline behaviour.

Do not make the existing purchase transaction model the entire quest engine. Keep game progression modular, but integrate it with the existing machine's view and control lifecycle through an explicit interface or adapter.

The Web Developer owns the host/renderer/application integration. The Systems Engineer owns game logic/state contracts. The Game Designer owns scene and control semantics. Other agents must provide bounded handoffs instead of concurrently editing shared application files.

Do not independently replace `js/machine.js` or `js/interaction-model.js` without an approved integration design.

## 7. Cabinet Forecourt interpretation

Cabinet Forecourt is the first playable vertical slice **inside the original JIHANKI cabinet experience**.

The outer cabinet remains visible throughout. Its CRT may depict the roadside forecourt, the photographed machine, a display surface, a return channel or an internal mechanism. The visitor operates the original machine controls to inspect, navigate, collect, compare, listen and return.

The proposed second space is an internal machine-world view, not a separate website or page. The Cabinet Forecourt flow must be possible without abandoning `index.html`.

The original archive remains part of the same machine. Documentary records are resolved by stable archive IDs; fictional game objects and scenes remain explicitly classified; visitor-written notes remain interpretive.

## 8. Acceptance and regression gates

The architecture is not accepted until all of the following are true:

1. Opening the site loads the existing JIHANKI cabinet.
2. The cabinet remains the persistent player-facing environment during all game states.
3. Gameplay runs inside the existing application.
4. Game-world content is rendered within the CRT or the existing machine-owned #artifact window; long-form game interactions may use the latter without leaving the cabinet.
5. The original selectors and machine controls have coherent roles during gameplay.
6. No separate game page, app shell, iframe or navigation destination is required.
7. The player can complete the approved Cabinet Forecourt loop without leaving JIHANKI.
8. HOME/return restores a stable cabinet state and does not trap the visitor.
9. Archive browsing and existing machine functions remain available.
10. Game persistence does not overwrite canonical archive or purchase state.
11. The existing sound and mute owner is reused.
12. Keyboard, touch, mobile, accessibility and reduced-motion behaviour remain supported.
13. The existing artifact window hosts expanded game content, preserves the prior CRT context and offers optional desktop-wide reading mode; no duplicate modal is introduced.

QA must treat any separate playable page or shell as a **P0 architectural failure**, even if that standalone page works perfectly.

A complete automated test suite does not replace a browser check that verifies the actual original cabinet remains present while gameplay occurs.

## 9. Historical implementation warning

Any existing files or reports that describe `game.html`, a separate `.game-shell`, a separate start screen or a link from the cabinet to a second game page describe a previous implementation attempt. They are not the approved architecture.

Preserve reusable game logic, schemas, content definitions, save code, sound mappings and tests. Migrate their presentation into the existing JIHANKI machine. Retire the standalone page only after confirming that no accepted player-facing functionality depends on it.

Do not repeat the previous separate-page architecture merely because it already exists in the repository.

## 10. Authority and conflict resolution

This contract makes the project owner's machine-hosting decision explicit across the documentation set.

For this architectural question, use the following precedence:

1. the project owner's latest explicit instruction;
2. this Machine-Hosted Gameplay Integration Contract;
3. the confirmed machine-world decisions in `ART_GAME_DIRECTION.md` and `MACHINE_WORLD_MODEL.md`;
4. the Art Game Design Bible's durable creative principles;
5. older agent proposals, implementation notes, ADRs, examples and assumptions.

If an older document or prompt describes a separate game page, standalone shell or external game destination, treat that description as superseded and update it. Do not reinterpret the owner's decision as merely a request for visual continuity.

This contract changes the implementation boundary, not the artistic thesis: the world remains mysterious, associative, quiet and internally coherent. **The visitor explores that world by operating JIHANKI itself.**


## 11. Owner correction — physical HOME exits game mode (1 December 2026)

The latest owner decision clarifies the meaning of HOME:

- The normal JIHANKI home with MEMORY MAP, COLLECTION, SOUND LAB, SEARCH, SOUND and CHRONOLOGY remains the application's main home.
- Cabinet Forecourt is an authored exploration context within the same JIHANKI art game, entered contextually through the archive-world. It is not a separate product, application or second main experience. Ordinary JIHANKI home and Memory Map remain the stable orientation point within that one work.
- Physical HOME while game mode is active exits game mode to the normal JIHANKI home through the existing machine-owned JIHANKI_MACHINE.exitGameMode() / EXIT_GAME_MODE path.
- The game save is preserved. Do not call engine.returnToStart() for physical HOME; that method returns to the game-world starting scene.
- BACK TO TRACE is a separate in-mode return from an archive view to the saved game scene.

This owner correction supersedes earlier wording in this contract that said HOME returns to the Forecourt/start scene. See [JH-UI-001](../implementation/owner-correction-briefs/JH-UI-001_MACHINE_MODE_CRT_AND_CONTROL_INTEGRATION.md).


## 12. Owner direction — archive and game are one experience (2 December 2026)

The latest project-owner direction clarifies the overall product identity and supersedes any interpretation of Cabinet Forecourt as a separate or merely optional game product.

**JIHANKI is one integrated art game. The archive is its world, documentary substance, evidence, geography, chronology, relationships and audiovisual material. The game is the way visitors operate, explore, inspect, connect, interpret and remember that archive through the machine.**

This is an experience-level decision. It does not require deleting internal runtime states or renaming every technical view. Terms such as archive view, exploration state or game mode may describe implementation and presentation states, but they must not suggest two products, two separate navigation systems or an optional game bolted onto an archive website.

Required consequences:

- Memory Map, categories, Search, Chronology, record/artifact viewer, relationships, Collection, receipts, Museum, Memory Traces, Field Impressions, Sound Lab, Archive Listening and Maintenance remain core ways to play and explore the same machine-world.
- A visitor must be able to move between documentary records and authored scenes without losing context or leaving the cabinet.
- Game scenes and investigations must use canonical archive IDs and existing subsystem owners rather than duplicating source material or recreating existing archive features.
- The archive must remain directly usable. Essential photographs, documents, recordings and provenance must never require solving a puzzle first.
- A canonical record can be encountered through a scene, map, chronology, category selector, Search, receipt, Collection or relationship, and every route must resolve to the same source record.
- Game progression and fictional objects remain logically separate from archive collection, credit transactions and source records. Unity of experience does not mean merging data responsibilities.
- The normal JIHANKI home and Memory Map are not an "archive product" outside the game. They are stable orientation and navigation states within the same work.
- Physical HOME keeps the owner-approved behaviour: return to ordinary JIHANKI home, preserve game progress and never erase the saved investigation. BACK TO TRACE remains the in-context return to the saved scene.
- The five game-wide editorial rules in DEVELOPMENT_MILESTONES.md and JIHANKI_ART_GAME_DESIGN_BIBLE.md apply to all UI, writing, content, clues, relationships, sound descriptions and authored fiction.

The acceptance question is not merely whether the game runs inside the cabinet. It is whether visitors experience one coherent world in which the machine, archive and gameplay naturally depend on one another. If a visitor experiences a separate archive website and a separate game that happen to share a cabinet frame, the integration is incomplete.

This direction changes the product and design interpretation; it does not silently resolve any implementation item in JH-UI-001. Those items retain their original statuses and evidence requirements.

## Owner-correction briefs — current owner decisions

Before planning or executing a new task that affects this subject, read the [Owner-Correction Briefs index](../implementation/owner-correction-briefs/README.md) and every relevant brief. These documents record explicit corrections from the project owner's review of the integrated application, including bugs, inaccurate UI/design, interaction problems and implementation requirements. A relevant brief supersedes conflicting older guidance in this document. Link its brief/item IDs in the new task and handoff. Do not mark a correction SOLVED until the actual required change is implemented and verified at an exact commit SHA; UI corrections also require relevant browser/device evidence. The original brief's resolution ledger is the source of truth.
