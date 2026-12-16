# JIHANKI — Runtime and Visitor Experience Map

**Status:** M11 runtime/visitor map; production validator aligned with the mounted engine  
**Audit baseline:** `game-design`, commit `d020a9c9cac17c8988cae0c8c657ca61b7bce05a`  
**Purpose:** One current reference for the live visitor routes, code owners, persistence boundaries and known runtime divergence. This is an implementation map, not a replacement for the binding [Machine Integration Contract](../project/JIHANKI_MACHINE_INTEGRATION_CONTRACT.md), the [Living Archive specification](../superpowers/specs/2026-12-05-jihanki-living-archive-design.md) or the [M11–M17 plan](../superpowers/plans/2026-12-05-jihanki-living-archive-plan.md).

## 1. The production application

`index.html` is the only player-facing application. The physical JIHANKI cabinet remains mounted while its CRT content changes. The existing `#artifact` window is the machine-owned expanded reading/dialog surface.

`game.html` is a compatibility redirect to `index.html`; it is not a playable application. No runtime should route visitors to a separate game shell, page or iframe.

The active game host is `js/game/cabinet-host.mjs`. It mounts the game presentation into `#screen-content` and calls the classic public API exposed by `js/game-engine.js`. Long-form game content is opened through the machine-owned `JIHANKI_MACHINE.openGameDialog/closeGameDialog` adapter; the host does not create a second dialog system.

## 2. Boot and module ownership

The script order in `index.html` is significant: the classic game engine dependencies load before the module host.

| Responsibility                      | Current owner                                                                                      | Canonical input / boundary                                                                                                                                   |
| ----------------------------------- | -------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Archive catalogue                   | `data/archive.js`                                                                                  | Canonical stable record IDs and public catalogue fields                                                                                                      |
| Long-form documents and events      | `data/documents/index.json`, `data/documents/`, `data/events/`, `js/archive-documents.js`          | Manifest and generated indexes are derived; document/event bodies remain individually addressable                                                            |
| Typed relationships                 | `data/relationships/{record-links,place-links,trails}.js`, `js/relationships.js`                   | One relationship graph; no second game-only graph                                                                                                            |
| Category and stock rules            | `js/categories.js`, `js/inventory.js`                                                              | The eight tall selectors remain archive navigation                                                                                                           |
| Machine navigation and transactions | `js/machine.js`, `js/interaction-model.js`                                                         | The machine controller owns top-level view, overlay and transaction lifecycle; artifact DOM/focus mechanics are delegated to `js/machine/artifact-window.js` |
| Places and chronology               | `js/geography.js`, `js/map.js`, `js/temporal.js`                                                   | Map, place records, trails and date precision refer back to canonical archive records                                                                        |
| Search and relationship exploration | `js/discovery.js`, `js/relationships.js`, `js/archive-documents.js`                                | Search and graph views open canonical records rather than copied records                                                                                     |
| Collection and receipts             | `js/collection.js`, `js/museum.js`, `js/receipts.js`                                               | Collection/objects and purchase receipts are separate local data domains                                                                                     |
| Audio                               | `js/audio.js`, `js/soundscape.js`, `js/listening-room.js`                                          | Shared audio owner; field-recording mixer and curated music player are distinct interfaces                                                                   |
| Service and machine responses       | `js/maintenance.js`, `js/anomalies.js`, `js/personality.js`, `js/quiet-signals.js`, `js/events.js` | Hidden maintenance, deterministic/curated responses and local event journal; not an online simulation                                                        |
| Memory traces                       | `js/field-impressions.js`, `js/memory-traces.js`                                                   | Curated additions derived from typed archive paths and local visit history                                                                                   |
| Game conditions/state/save/engine   | `js/game-conditions.js`, `js/game-state.js`, `js/game-save.js`, `js/game-engine.js`                | Active production gameplay domain runtime                                                                                                                    |
| Cabinet game host                   | `js/game/cabinet-host.mjs`                                                                         | Adapts the active engine to the CRT, physical action bank, machine dialogs and archive viewer                                                                |
| Game content                        | `data/game/world.json`, `data/game/schemas.json`                                                   | Three current scenes and their stable record references; content does not own source archive facts                                                           |

The rest of the application modules loaded by `index.html` include boot status, Markdown rendering, video/media record presentation, machine layout and the shared sound/listening surfaces. They are not alternate game runtimes.

## 3. Visitor route map

| Visitor entry or activity         | What happens                                                                                                                                           | Return / continuity route                                                                                |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------- |
| Ordinary home                     | The cabinet presents archive navigation and entry points for map, chronology, search, collection and sound experiences                                 | Physical HOME returns to ordinary JIHANKI home                                                           |
| Eight tall archive selectors      | VIDEO → `video`; PHOTO → `photo`; UTAU → `utau`; DOCS → `text`; MUSIC → `music`; SOUND → `sound`; NOTES → `text-index`; PERF → `performance`           | A category view remains inside the same CRT; while a game trace is active, the host adds BACK TO TRACE   |
| Memory Map and place trails       | `JIHANKI_MAP` and geography resolve places and their associated archive records                                                                        | Place/archive return controls restore the prior map context                                              |
| Chronology                        | `JIHANKI_TEMPORAL` groups records by date while retaining the available date precision                                                                 | Map and record actions lead back to the chronology context where applicable                              |
| Search and relationships          | `JIHANKI_DISCOVERY` searches canonical catalogue/document text and renders typed relationships                                                         | Selecting a result opens the canonical archive record; the graph remains anchored to that record         |
| Archive record and media          | `js/machine.js` opens a record through `JIHANKI_ARTIFACT_WINDOW` in the machine-owned `#artifact` window                                               | Close returns to the previous CRT view; contextual actions can return to a map, active trace or Notebook |
| Sound Lab                         | `JIHANKI_SOUNDSCAPE` mixes archive field recordings in shared audio channels                                                                           | Shared mute and audio ownership remain in `js/audio.js`                                                  |
| Archive Listening                 | `JIHANKI_LISTENING_ROOM` presents curated musical works from the music archive                                                                         | Uses the same shared audio engine; it is not a second copy of Sound Lab                                  |
| Collection / Museum               | `JIHANKI_COLLECTION` and `js/museum.js` present collected works, objects, shelves, saved works and visit trail                                         | Collection data can be exported/imported separately from receipts and game saves                         |
| COIN and dispensing               | The machine controller arbitrates the physical credit and purchase flow; successful purchases use receipt/collection owners                            | COIN is not game currency; receipts are not Notebook entries or game objects                             |
| Maintenance                       | The existing pickup control can enter the hidden service gesture only when armed; `js/maintenance.js` owns the service presentation                    | Exiting service returns to ordinary machine home; maintenance does not become a separate application     |
| Memory traces / field impressions | Curated checks use the local visit trail and typed archive relationships, then add a field pass/trace to Collection                                    | These are optional archive responses, not global quest progression or claims about other visitors        |
| Game entry                        | From canonical archive record `photo-02`, the contextual FOLLOW RETURN TRACE action enters the Cabinet Forecourt in the same CRT                       | The source photograph remains a documentary archive record                                               |
| Game scenes                       | `data/game/world.json` currently defines `cabinet-forecourt`, `machine-interior` (Return Channel) and `memory-weave`                                   | In-world exits and `engine.returnToStart()` preserve game-local progress                                 |
| Game evidence and Notebook        | Memory Weave opens canonical records in the ordinary archive viewer; the Field Notebook stores game-local discoveries and links back to source records | BACK TO TRACE restores the active scene; BACK TO FIELD NOTEBOOK restores the Notebook context            |

### B1–B8 trace rail and the fixed round-action bank

During an active game scene, the eight upper rectangular cabinet slots become the scene-specific TRACE ACTIONS rail. The slot order is the same authored priority plus spatial fallback formerly used by the horizontal CRT snap rail. The first through eighth trace entries map directly to B1–B8; unused bays are disabled. Each slot dispatches its existing world hotspot through the same game engine path.

| Scene             | B1–B8 trace-action labels                                                                         |
| ----------------- | ------------------------------------------------------------------------------------------------- |
| Cabinet Forecourt | PHOTO-02 · IDLE SIGNAL · ↪ RETURN SEAM · ⛓ ARCHIVE LINK · CABINET FACE · PICKUP TRAY              |
| Return Channel    | CARBON SLIP · RELAY PLATE · RETURN PIPE · COOL RELAY · PIPE CYCLE · THREE MARKS · ↩               |
| Memory Weave      | PORTAL PHOTO · INNER PHOTO · FIELD DIARY · BELL AUDIO · TUNNEL WORK · LINK VIEWS · FIELD LINK · ↩ |

Within Memory Weave, the first five bays are independent shortcuts to the five canonical sources and may be used in any order; they are not a five-step progression. B6 / LINK VIEWS and B7 / FIELD LINK remain explicit preservation actions for the two authored relationships. Their full accessible names now describe the preserve action while the established compact bay labels remain unchanged.

The CRT presents two independent relationship rows. Each row shows its authored claim, canonical endpoint titles, limitation and its own state: AVAILABLE TO EXPLORE, READY TO PRESERVE or PRESERVED IN NOTEBOOK. Readiness uses only that row's endpoint IDs. INSPECT and FOLLOW remain contextual to the currently focused source; COMPARE selects the authored relationship containing that source, or a fully reviewed relationship when no source relationship is focused. It no longer imposes the authored connection-list order. Opening all five sources never auto-confirms either relationship; the visitor must still choose COMPARE. The existing game save v1 and source-linked Notebook entries remain the only owners of review, confirmation and preserved-note state.

Physical bay labels are short, uppercase and limited to twelve characters. Full authored hotspot descriptions remain unchanged in the game data and are preserved in accessible descriptions.

The CRT no longer contains a duplicate horizontal rail or a separate NEXT action card. It is reserved for the current scene title, orientation, machine state, relationship evidence and the selected canonical archive record. A2 and the former A3 action band are combined into one flexible, vertically scrollable reading surface beneath the fixed system header. Since scene-specific actions now occupy the physical B1–B8 bays, A3 no longer needs its own row; the reader expands into that space. Its scene heading, orientation, explanatory copy, mechanism state and relationship rows use a larger reading scale and remain available through scrolling.

The A4 running-message ticker remains fixed at the bottom of the bordered CRT reader frame and outside the A2/A3 vertical text scroll. The redundant visible “A4 / MACHINE NOTICE” heading has been removed; only the moving message line remains, so the former heading row returns to the main reading area. The ticker's duplicated text track moves horizontally when a message exceeds the available width. The full text remains in the accessible live region and title; reduced-motion users receive a wrapped, keyboard-scrollable presentation. Machine feedback such as COIN ACCEPTED is routed into A4 without replacing the active game scene.

The upper slot fields use pictograms for conventional direction/link actions (↪ seam, ⛓ archive link, ↩ return). Their accessible names retain the human-readable action and full authored hotspot description.

The lower plaques and the eight separate round pictogram controls remain unchanged and fixed: INSPECT, FOLLOW, LISTEN, COMPARE, LOCATE, PRESERVE, CONTEXT and RETURN. They continue to use the existing scene-aware action resolver; they are not replaced by trace actions.

When a canonical archive record or a game utility is open, B1–B8 switch to **RETURN TO YOUR TRACE**. Selecting any bay closes the temporary reader/panel and restores the same game scene without discarding viewed-record or investigation progress. Outside game mode, all eight upper bays return to their original VIDEO / PHOTO / UTAU / DOCS / MUSIC / SOUND / NOTES / PERF archive-category behavior.

- COIN remains the machine transaction control.
- HOME is the physical cabinet return to ordinary JIHANKI home.
- MEMORY / PICK UP remains the machine pickup/service surface; the game host arbitrates a pending game delivery only in its approved game context. It is not a generic “interact” button.

## 4. Return semantics

| Action                          | Meaning                                                                      | What it must preserve                                                          |
| ------------------------------- | ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Physical HOME                   | Exit game mode or close the current machine view and return to ordinary home | The game save, archive Collection, receipts and archive records                |
| BACK TO TRACE                   | Return from temporary archive browsing to the active game scene              | Current scene, object inventory, flags, Notebook and quest/connection progress |
| BACK TO FIELD NOTEBOOK          | Return after opening a source record from a saved Notebook entry             | The same Notebook context and source list                                      |
| In-world scene return           | A declared scene transition or engine `returnToStart()`                      | All valid game-local progression                                               |
| Artifact close                  | Close the machine-owned expanded window                                      | The underlying CRT view/panel and appropriate focus-return target              |
| BACK TO MAP / chronology return | Restore the relevant archive navigation context                              | The map or chronology state the visitor came from                              |

Do not use one of these labels to mean another. The host, machine controller and engine own different parts of the transition.

## 5. Local state and persistence owners

| Data domain                                            | Current owner / known storage                                                                                           | Boundary                                                                                         |
| ------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| Canonical archive, documents, events and relationships | Tracked source files under `data/`                                                                                      | Never mutate canonical archive truth as a side effect of a game action                           |
| Machine view/overlay/transaction state                 | `js/interaction-model.js` and `js/machine.js`                                                                           | Machine lifecycle; not a parallel game progression store                                         |
| Purchase receipts                                      | `jihanki.receipts.v1`, `jihanki.receipt-sequence.v1` via `js/receipts.js`                                               | Remain separate from Collection objects and game-local inventory                                 |
| Collection and collectible objects                     | `jihanki.collection.v1`, `jihanki.collectibles.v1` via `js/collection.js`                                               | Game reset must not clear archive Collection                                                     |
| Local machine event journal                            | `jihanki.events.v1` via `js/events.js`                                                                                  | Anonymous, bounded browser-local history; no remote visitor-presence claim                       |
| Active classic game save                               | `jihanki.game-engine.save.v1`, `jihanki.game-engine.backup.v1`, `jihanki.game-engine.recovery.v1` via `js/game-save.js` | Current production game namespace; must not overwrite archive keys                               |
| Legacy ESM game save                                   | `jihanki.game.save.v1`, `jihanki.game.save.backup.v1`, `jihanki.game.save.recovery.v1` in `js/game/save.mjs`            | Separate old namespace; do not delete, reset or silently overwrite while migration is unresolved |
| Legacy ESM import receipt                              | `jihanki.game-engine.legacy-esm-import.v1` via `js/game-save.js`                                                        | One-time migration/skip/preserve outcome marker; not game progression state                      |

Credit/transaction state, machine view state and game-local save state are not substitutes for one another. The legacy import receipt is a separate, bounded compatibility marker: it records whether the old ESM save was migrated, deliberately skipped, or preserved without changing archive, receipt, collection or cabinet state.

## 6. Runtime truth and M11 decision

### Active production runtime

The actual `index.html` script chain loads `js/game-conditions.js`, `js/game-state.js`, `js/game-save.js` and `js/game-engine.js`, then loads `js/game/cabinet-host.mjs`. The host calls `window.JIHANKI_GAME_ENGINE.create(...)`. The classic global engine therefore owns production game state, action evaluation, persistence and the public API used by the cabinet.

The production runtime has direct test coverage in:

- `tests/game-engine-core.test.mjs`
- `tests/game-engine-save.test.mjs`
- `tests/cabinet-host-interaction.test.mjs`
- `tests/game-archive-connections.test.mjs`
- production-host assertions in `tests/game-integration.test.mjs`

### Unmounted ESM implementation and compatibility boundary

A second implementation remains in `js/game/core.mjs`, `js/game/save.mjs`, `js/game/app.mjs` and `js/game/entry.mjs`. The current `index.html` does not load its app; `game.html` redirects to the cabinet. `scripts/validate-game.mjs` loads the four classic runtime scripts in the same order as `index.html` and validates the real world through `JIHANKI_GAME_ENGINE.validateDefinition()`. The retained `tests/game-core.test.mjs` exercises the old ESM core contract; it is a compatibility/regression suite, not a production-runtime test. `tests/helpers/fake-game-browser.mjs` remains tied to that unmounted app.

The two engines have different state models and save namespaces. The ESM app is not a second production game. Its old save keys remain available for the compatibility importer and are never reset or deleted by the current engine.

### M11 runtime/save resolution — 10 December 2026

**Production authority:** the classic engine mounted by the existing JIHANKI cabinet. This is determined by the actual `index.html` boot chain and the machine-host contract.

The classic `js/game-save.js` already implements a one-time, non-destructive ESM-save import when—and only when—there is no production primary save, backup or recovery state:

1. It checks the old ESM primary save first, then its backup. It validates the envelope, supported schema version, world identity and state against the current production definition before writing anything.
2. It maps compatible legacy progress into the classic state model. A legacy used-hotspot is reconstructed as an object/target pair only when the current authored definition makes the pair unambiguous. Quest completion is re-evaluated from current conditions rather than blindly trusting an old completion flag.
3. It writes the production save and a receipt at `jihanki.game-engine.legacy-esm-import.v1`. The receipt records the source and any explicitly dropped legacy fields.
4. The original `jihanki.game.save.v1`, `jihanki.game.save.backup.v1` and `jihanki.game.save.recovery.v1` values are retained unchanged. Reset clears only the production save/backup/recovery keys; the terminal receipt prevents a reset from importing the old progress again.

If a production save, backup or recovery already exists, it takes precedence and the old ESM keys are marked skipped. An unsupported, malformed or unresolvable legacy save is preserved as `preserved-unmigrated`; a recovery-only legacy namespace is not treated as playable state. None of these paths silently deletes the original keys. The ESM code and its regression tests are deliberately retained; this reconciliation does not authorise their deletion.

The production save tests cover the successful primary import, quest-state downgrade when a newer solution condition is unproven, backup recovery when the legacy primary is corrupt, preservation of unsupported legacy data, no repeat import after reset, and precedence of an existing production save. The repository's exact-head QA and Archive/Browser workflows both passed at `62db720466067b476d78eff1c21024191b0c0529` on 10 December 2026: [QA baseline #48405687828](https://github.com/ilyaminineli/jihanki-site/actions/runs/48405687828) and [Archive/Browser #48405687553](https://github.com/ilyaminineli/jihanki-site/actions/runs/48405687553).

**Disposition:** M11-SAVE-001's technical reconciliation is resolved through the existing tested importer and preservation boundary. No ESM runtime/file deletion is planned. Human, owner, physical-device, assistive-technology and audible-output acceptance remain separate M11 gates.

## 7. Verification evidence and limits

At exact source baseline `d020a9c9cac17c8988cae0c8c657ca61b7bce05a`:

- Archive/Browser workflow [47553781271](https://github.com/ilyaminineli/jihanki-site/actions/runs/47553781271) completed **all jobs successfully**.
- The full Node regression suite passed **150/150**. The game validator reported `JIHANKI game validation passed using production cabinet engine API v1`, with 3 scenes, 2 objects, 1 quest and 6 canonical archive references.
- Deterministic document-index validation, the 71-dependency offline shell check, interface validation and the 345-asset media-manifest check all passed.
- Desktop and mobile Chromium QA both passed in the same workflow. These are automated browser results, not physical-device, assistive-technology or human-playtest evidence.

A preceding red test-first commit (`a093a0d`) demonstrated that the validator still depended on the unmounted ESM core; the follow-up implementation commit (`d020a9c`) made that regression test and the complete suite pass.

**Not established by automation:** uncoached player comprehension, physical-device behavior, real screen-reader support, audible playback quality and project-owner visual acceptance. The moderator-only [Investigation Comprehension Playtest](../design/INVESTIGATION_COMPREHENSION_PLAYTEST.md), [Cabinet Forecourt QA guide](../qa/CABINET_FORECOURT_PLAYTEST_GUIDE.md) and [JH-UI-001 owner brief](owner-correction-briefs/JH-UI-001_MACHINE_MODE_CRT_AND_CONTROL_INTEGRATION.md) remain required references. The owner-correction brief still records C1–C4 IN_PROGRESS and C5 BLOCKED.

## 8. M11 exit checklist

- [x] Canonical production entry point and machine host identified.
- [x] Visitor routes, control banks, return semantics and local state owners mapped.
- [x] Production runtime distinguished from the unmounted ESM implementation.
- [x] Active runtime decision recorded: classic engine is the production authority.
- [ ] Whole-cabinet uncoached human baseline conducted and recorded.
- [x] Repository validator uses the production classic engine; exact-head 150/150 regression and desktop/mobile browser workflows are green.
- [ ] Production tests and retained ESM legacy/save-format tests are clearly separated, with the old-save preservation/import decision recorded.
- [x] Exact-head archive/reference, generated-index, offline-shell, interface, media-manifest and desktop/mobile browser workflows are green.
- [ ] Physical-device, assistive-technology and owner acceptance handled separately from automated QA.

## M44 — Shared artifact-window DOM owner

`js/machine/artifact-window.js` owns only the shared `#artifact` DOM lifecycle: open/closed class and ARIA state, accessible name, focus-return capture/restoration, initial Close focus, Tab wrapping and Escape delegation. `js/machine.js` retains overlay and contextual return state, game-dialog identity, boot-status flush, media disposal and the `JIHANKI_AUDIO` suppression/state/start contract. The helper is loaded immediately after `js/atlas.js` and immediately before `js/machine.js`; it is also included in the generated offline shell. No second dialog, app shell or page is introduced.
