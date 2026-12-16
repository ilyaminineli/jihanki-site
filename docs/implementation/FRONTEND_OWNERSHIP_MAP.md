# JIHANKI — Front-End Ownership and Refactoring Map

**Status:** Binding implementation guidance for the `game-design` branch  
**Purpose:** make CSS/JavaScript ownership legible and keep refactoring incremental  
**Last reviewed:** 2 December 2026

## 1. Ownership rules

1. Every visible component has one primary stylesheet owner. A different stylesheet may provide a narrowly scoped integration override, but it must not redefine the component's base layout.
2. Global tokens and typography belong to `css/modular-style.css`; feature stylesheets consume those tokens.
3. Physical cabinet geometry is not owned by game content. The original 904 × 1656 coordinate system and supplied control measurements remain canonical.
4. The CRT game renderer owns only content inside `#screen-content`. It does not own cabinet placement, archive selectors, HOME, COIN, pickup or the shared artifact window.
5. The artifact stylesheet owns the shared overlay/window lifecycle's visual shell. Game dialog content inside that window belongs to `css/game-dialog.css`.
6. Do not add a global selector to solve a feature-local defect. Prefer explicit roots such as `#screen-content .crt-game`, `#artifact-content .game-dialog-panel` or the owning component class.
7. Avoid duplicate selector blocks spread across unrelated files. When a selector genuinely needs a responsive override, keep it beside the component rules or document why the shell owner must override it.
8. CSS changes must preserve source order in `index.html`, include the stylesheet in the generated service-worker shell, and pass interface validation.
9. The layout measurement export `css/layout/jihanki_layout.css` is a reference, not an executable stylesheet. Do not load it into the public shell.

## 2. CSS ownership matrix

| Stylesheet                    | Primary owner                          | Owns                                                                                                                 | Must not become                                        |
| ----------------------------- | -------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| `css/modular-style.css`       | Global design tokens / typography      | CSS variables, root type roles, resets and shared tokens                                                             | A dumping ground for component layouts                 |
| `css/archive-system.css`      | Archive selector/catalogue             | Category controls, archive item presentation and category surfaces                                                   | Game scene controls                                    |
| `css/jihanki-analog.css`      | Shared analog visual treatment         | Cabinet-wide texture, CRT/analog effects and reusable surface treatment                                              | Geometry overrides for every feature                   |
| `css/machine-shell.css`       | Physical cabinet shell                 | `#viewport`, `#jihanki`, machine artwork and original physical-control placement                                     | Game content or artifact-window typography             |
| `css/game-action-buttons.css` | Eight round game-action controls       | Button bank canvas, hitbox geometry, icon placement, focus/hover treatment                                           | Tall archive selectors or game panel content           |
| `css/machine-screen.css`      | CRT hardware surface                   | CRT position, shape, clipping, screen frame and credit display placement                                             | Scene-specific game cards                              |
| `css/artifact.css`            | Shared machine window / archive reader | `#artifact`, `.artifact-window`, close/width tools, generic archive reading and shared overlay surface               | Game-specific Pocket/notebook content components       |
| `css/game-dialog.css`         | Expanded game panels                   | `.game-dialog-panel`, Pocket object details, notebook-history/save-tools content inside the existing artifact window | A second modal or the artifact shell itself            |
| `css/crt-game.css`            | In-CRT game presentation               | `#screen-content .crt-game`, scene diagram, hotspot cards, Pocket/Notebook compact panels, CRT feedback              | Physical cabinet coordinates or artifact overlay shell |
| `css/media-record.css`        | Archive media record                   | Photo/audio/video record detail layout                                                                               | Generic artifact window geometry                       |
| `css/collection.css`          | Archive Collection                     | Collection cards, filters and collection states                                                                      | Game Pocket inventory                                  |
| `css/chronology.css`          | Archive chronology                     | Chronological timeline and event layout                                                                              | Game quest progression                                 |
| `css/memory-map.css`          | Archive map                            | Map, pins, geographic navigation and map states                                                                      | A duplicate game-world map                             |
| `css/sound-lab.css`           | Sound Lab interface                    | Sound Lab controls, mixer and listening layout                                                                       | A second audio owner or mute preference                |

### CSS change protocol

Before adding a rule, identify the owning component and stylesheet. Search for existing selectors first. If the rule is currently in another file, move it to the correct owner instead of adding a duplicate. Keep intentional container overrides narrowly scoped and add a regression assertion where the rule protects a known boundary.

## 3. JavaScript ownership map

| Module                               | Intended responsibility                                                                                                                                                  | Boundary                                                                                             |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------- |
| `js/machine-layout.js`               | Responsive 904 × 1656 artboard scaling, visual viewport changes and scaled sound hit areas                                                                               | Pure viewport/layout work. No archive, transaction, audio, game or maintenance state                 |
| `js/machine/artifact-window.js`      | Shared #artifact DOM/focus lifecycle: open/closed state, ARIA naming, focus capture/restore, initial Close focus, Tab wrap and Escape delegation                         | No machine overlay/transaction decision, game-dialog identity, media disposal or shared-audio policy |
| `js/interaction-model.js`            | Machine interaction state and transition rules                                                                                                                           | The model does not render archive/game UI                                                            |
| `js/machine.js`                      | Machine coordinator/facade: transaction arbitration, view transitions, archive navigation/rendering, museum/collection integration, maintenance and game-mode entry/exit | Transitional coordinator; machine overlay/return decisions and media/audio cleanup remain here       |
| `js/game-engine.js`                  | Data-driven world, actions, conditions and game state transitions                                                                                                        | Must not own physical machine controls or archive transaction state                                  |
| `js/game-state.js`                   | Validated serialisable game state                                                                                                                                        | No DOM or rendering                                                                                  |
| `js/game-save.js`                    | Versioned local game save, backup, restore and migration                                                                                                                 | Never mutate archive Collection/receipts                                                             |
| `js/game/cabinet-host.mjs`           | Player-facing in-CRT game renderer, action-bank mapping and cabinet adapter                                                                                              | Uses machine APIs; does not reimplement physical control arbitration                                 |
| `js/relationships.js`                | Public archive relationship query/validation API                                                                                                                         | Definitions are separate data, not embedded in this query module                                     |
| `data/relationships/record-links.js` | Curated record-to-record edges                                                                                                                                           | Data only                                                                                            |
| `data/relationships/place-links.js`  | Curated place-to-place edges                                                                                                                                             | Data only                                                                                            |
| `data/relationships/trails.js`       | Curated chronological/geographic trails                                                                                                                                  | Data only                                                                                            |

The first low-coupling extraction was responsive artboard scaling into `js/machine-layout.js`. M44 has now also extracted the shared artifact-window DOM/focus lifecycle into `js/machine/artifact-window.js`, loaded immediately before `js/machine.js`. Machine overlay/return decisions, game-dialog identity, media cleanup and shared audio remain in the machine coordinator.

The relationship definitions have also been separated by theme while the public `window.JIHANKI_RELATIONSHIPS` API remains stable. This is a data-ownership refactor, not a change to the relationship model or meaning of existing edges.

## 4. Machine coordinator extraction plan

`js/machine.js` still combines several concerns. It must not be split by file size or function-name grouping alone: its mutable state is shared across archive browsing, transactions, the artifact window, map return context, maintenance, game mode and audio.

| Stage         | Candidate extraction                                                         | Why it can be separated                                                                                                               | Main risks / required tests                                                                                                                                                      |
| ------------- | ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0 — completed | Responsive layout → `js/machine-layout.js`                                   | Reads viewport dimensions and writes layout CSS variables; no business state                                                          | Desktop, mobile portrait, short landscape, visualViewport resize, touch hit-area scaling                                                                                         |
| 1 — completed | Shared artifact-window DOM/focus lifecycle → `js/machine/artifact-window.js` | Owns root open/closed and ARIA state, focus capture/restore, initial Close focus, Tab wrap and Escape delegation                      | Seven isolated tests and desktop/mobile Chromium run #3003 pass. Machine overlay/game-dialog decisions, contextual returns, media disposal and shared audio remain machine-owned |
| 2             | Archive presentation/navigation modules                                      | Search, category list, item renderer, relation presentation, map/chronology entry and museum presentation have bounded inputs/outputs | Selector routing, lazy media, map return context, archive Collection, async render-token cancellation                                                                            |
| 3             | Transaction/dispense boundary                                                | COIN, credit display, purchase confirmation and pickup are one domain when expressed behind an explicit API                           | Pending transaction arbitration, stock/credits, receipt integrity, game pickup priority and maintenance priority                                                                 |
| 4             | Maintenance orchestration                                                    | Maintenance view and service interactions have a distinct mode                                                                        | Long-press entry, exit restoration, control priority, audio state and machine safety                                                                                             |
| 5             | Thin machine bootstrap/facade                                                | Remaining role should coordinate stable modules and preserve the public `JIHANKI_MACHINE` API                                         | No duplicate state owners, hidden globals or regressions                                                                                                                         |

### Required extraction method

- Name the current state owner before moving any function. Do not copy shared variables into two modules.
- Define a small public interface for the extracted owner. Pass explicit dependencies or use one stable facade; avoid a second hidden global graph.
- Move one concern per commit. Keep the old public API as a forwarding adapter until callers and tests use the new boundary.
- Add behavioural tests before the extraction, then compare the same flows after it.
- Preserve event ordering and focus/audio semantics. The artifact window is shared by archive and game content.
- Do not rename or remove existing global APIs until search proves all callers and tests have migrated.
- Run syntax checks, unit/regression tests, archive validation and desktop/mobile browser QA on the exact commit.
- Update `index.html`, generated shell dependencies and documentation in the same change.

## 5. Service-worker/cache ownership

- `sw.js` owns install/activate/fetch policy and runtime eviction.
- `sw-shell.js` is generated output, not a hand-maintained source list.
- `scripts/build-service-worker-shell.mjs` discovers local entry-point, script, stylesheet, CSS URL and designated core data dependencies. Run it with `--write` after adding or removing a shell dependency; run `--check` in CI.
- The shell version fingerprints the Git blob identity of every dependency (with text line endings normalised), not just the asset path. An edit to a referenced file therefore creates a new shell namespace without manually bumping a version.
- Both shell and runtime cache names use the same fingerprint. A new release retires stale runtime media entries as well as stale shell assets. Cache Storage cleanup must remain isolated from browser-local game saves.
- Runtime cache policy must have explicit per-kind asset limits, maximum entry count and total byte budget. Unknown-size assets should not enter a bounded cache.
- Video streaming and HTTP Range requests remain network-handled, not cached as ordinary whole-file responses.
- The offline shell must contain the existing cabinet, not a second game page.
- Cache Storage and local game save storage are different data domains; cache cleanup must never clear the visitor's game save.

## 6. Refactor safety gates

- [ ] Only `game-design` or an explicitly approved successor branch is modified.
- [ ] No CSS component has two competing base owners.
- [ ] New scripts and styles load in dependency order and are represented in `sw-shell.js`.
- [ ] Existing `JIHANKI_MACHINE`, `JIHANKI_RELATIONSHIPS` and game engine APIs retain compatibility until callers migrate.
- [ ] The original cabinet geometry, eight archive selectors, eight game actions, COIN, HOME and MEMORY / PICK UP still behave as specified.
- [ ] Artifact close, Escape, focus trap/return, accessible naming and shared audio restoration still work.
- [ ] Archive records, Collection, receipts, game inventory, notes and save state remain isolated.
- [ ] Automated tests and browser/device evidence refer to the same candidate commit.

A smaller file is not itself a successful refactor. The success criterion is one clear owner per behaviour, an explicit interface and preserved observable behaviour.
