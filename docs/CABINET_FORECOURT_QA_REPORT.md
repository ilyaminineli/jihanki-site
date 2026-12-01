# JIHANKI — Cabinet Forecourt QA Report

**Date:** 1 December 2026  
**Role:** QA Engineer  
**Target branch:** `docs/art-game-direction-and-milestones`  
**Latest branch HEAD at this report update:** `a18f23d0a05c4756bb73183a7e6342209991ea41`  
**Branch comparison at inspection:** 73 commits ahead, 2 behind `main`  
**Application runtime snapshot last rechecked:** `d1bd36dfa94fc96bb66f22bae4cc50a0316cdee2` (subsequent commits were QA workflow/documentation only; runtime entry and game-host files were unchanged)  
**PR #18:** open, draft, unmerged  
**Deployment:** none initiated  
**Architecture acceptance:** <strong>NOT PASSED — P0 failure remains</strong>

## 1. Executive result

The owner correction has been translated into an explicit automated QA gate. The current implementation still launches the player into a separate game application; it does not yet host the game inside the original JIHANKI cabinet.

At the inspected branch head:

- `index.html` still contains a visible link to `./game.html`.
- `game.html` remains a standalone `game-page` / `game-shell` with its own start screen, game interface, controls, header and footer.
- `js/game/entry.mjs` only stops archive audio when the external link is clicked; it does not mount a CRT renderer.
- `index.html` does not load the Systems Engineer's public engine dependencies.
- `sw.js` still precaches the separate `game.html` page and `css/game.css`.

The physical cabinet artwork, CRT, eight selectors, coin control, HOME and pickup controls remain in the original `index.html`. This is a necessary preservation result, but the game does not yet use those controls as its player-facing interaction system.

**The current build is not accepted, and QA does not recommend merging or deploying PR #18.** A working separate game page is not a substitute for the requested machine-hosted game.

## 2. Latest verified automated results

### QA baseline workflow

**Run #48**, run ID `46672799797`, commit `d9321b66824f5ccd7eb60eec93925838a72ee213`:

| Result | Count |
|---|---:|
| Total tests | 68 |
| Passed | 62 |
| Failed | 6 |
| TODO | 0 |
| Skipped | 0 |

Run #48 is the latest completed QA workflow. Its only changes after commit `ae9040d` were workflow trigger coverage; the subsequent QA handoff-document update did not alter runtime or test source.

The six failing assertions are all machine-host architecture gates:

1. `index.html` still links to `game.html` (P0).
2. `game.html` remains a separately playable application (P0).
3. The service worker still precaches the standalone page and game-only stylesheet (P0).
4. The game entry module does not mount content in the original `#screen-content` CRT area (P0).
5. The game module does not bind the original selector bank, coin, HOME and pickup controls (P0).
6. `index.html` does not load the Systems-owned engine scripts in their documented order before the host adapter (integration blocker).

The Sound Designer's latest configuration update changed the shape of the activation metadata. QA updated its own `tests/soundscape-handoff.test.mjs` assertions to verify the current original-document activation and shared audio owner. That test passed in run #47; no Sound Designer-owned file was changed by QA.

### Archive validator

Archive validator run #1225 at commit `d1bd36dfa94fc96bb66f22bae4cc50a0316cdee2` passed, and run #1226 at commit `9e3ec00fc801cc3f7a97a60bae058064cb96f6e5` passed.

These are repository/archive and authored game-data integrity results. They do not certify machine-hosted rendering or real-browser gameplay. The latest validator was not rerun after the final documentation/workflow-only commits.

## 3. Architecture inspection

### Original cabinet preserved

The current `index.html` still includes:

- original `#jihanki` cabinet shell and `#machine-image` artwork;
- `#screen` and `#screen-content` CRT;
- eight `.product` selector buttons;
- `#coin-button`;
- `#home-button`;
- `#memory-button` pickup control;
- existing archive, interaction, machine, audio, collection, receipts and maintenance scripts.

QA's source-level test counts exactly eight selector buttons. Presence in markup alone is not evidence that the game uses them.

### Standalone path still active

The original entry page has `<a class="forecourt-entry" href="./game.html">`. The target page still owns `body.game-page`, `.game-shell`, its own interface and `js/game/app.mjs` loader.

The original application's `js/game/entry.mjs` currently only adds a click handler to that link and stops existing audio surfaces before navigation. It has no renderer mount, no engine initialization and no physical machine-control binding.

The service-worker shell still includes `./game.html` and `./css/game.css`. That preserves the old page as an offline destination instead of treating `index.html` as the one application.

### Systems API is now available, but not integrated

The Systems Engineer has added `js/game-engine.js` and the integration contract `docs/JIHANKI_GAME_ENGINE_INTEGRATION.md`. QA verified that the public API source exists and exposes `window.JIHANKI_GAME_ENGINE.create(...)`. Its snapshot includes a derived `machineDisplay` object with `hostApplication: "jihanki"`, `surface: "crt"`, scene identity, text, truth layer, hotspots and return availability.

The Systems integration contract specifies this load order:

1. `js/game-conditions.js`
2. `js/game-state.js`
3. `js/game-save.js`
4. `js/game-engine.js`

The canonical `index.html` currently loads none of these four scripts; it loads only the legacy `js/game/entry.mjs` adapter. QA added a test that checks the required scripts and ordering. The host adapter should render the engine snapshot inside `#screen-content`; the engine itself remains DOM-independent.

The game engine keeps state and save data separate from archive transactions, collection and receipts. This separation is appropriate and should be preserved through the migration.

### Physical control mapping dependency

The Systems Engineer's handoff says the complete eight-selector and coin-control semantic mapping has not yet been supplied by the Game Designer. It explicitly instructs the Web Developer not to invent those meanings. QA accepts that boundary: the mapping must be documented first, then verified against the original physical controls in archive and game modes.

## 4. Reusable work to preserve

The separate renderer does not invalidate the underlying work. Preserve and migrate:

- `data/game/world.json` scene, object and quest definitions;
- game schemas and validators;
- deterministic conditions and quest progression;
- game state, inventory, notebook, truth-layer and archive-ID handling;
- versioned save/load, backup, recovery, import/export and reset;
- Systems Engineer's public engine API and `machineDisplay` snapshot;
- the stable canonical archive reference `photo-02` rather than copying its source record;
- existing shared machine audio APIs and the updated soundscape source/provenance work;
- QA's state/save regression harness and archive/source checks.

The earlier `game.html` interaction flow remains covered only as a legacy state/save regression harness. Its pass status must not be reported as proof that the corrected game can be played inside the original cabinet.

## 5. QA-owned changes in this correction round

- `tests/machine-host-architecture.test.mjs` — P0 tests for the original cabinet, CRT mount, separate-page prohibition, service-worker shell, existing physical controls, archive runtime, navigation and engine load order.
- `tests/game-integration.test.mjs` — removed assertions that treated the standalone shell and launch link as accepted; retained the legacy state/save harness but no longer labels it host acceptance.
- `tests/soundscape-handoff.test.mjs` — aligned assertions with the Sound Designer's updated original-document activation contract.
- `.github/workflows/qa-baseline.yml` — added application entry, game runtime, machine integration, CRT/shell styles, service worker, Systems engine modules, world/schema JSON and game soundscape paths to QA triggers.
- `docs/CABINET_FORECOURT_PLAYTEST_GUIDE.md` — added physical selector, coin, HOME, pickup, CRT and URL-stability checks; leaves semantic mapping to the Game Designer.
- `docs/CABINET_FORECOURT_QA_HANDOFF.md` — added the current cross-agent responsibilities, P0 blockers and QA exit criteria.
- This report.

QA did not edit `index.html`, `game.html`, `js/machine.js`, `js/interaction-model.js`, Systems engine files, scene/object/quest data, Sound Designer-owned configuration or shared audio runtime files.

### QA commit record

QA commits created in this correction round (shared branch history is interleaved with other collaborators' commits):

- `c9fa7cc` — add P0 machine-host architecture gate.
- `0183103` — stop treating the standalone game shell as accepted.
- `1cc27d5` — trigger QA on application integration changes.
- `e426ab2` — add physical cabinet-control playtest checks.
- `67df9c6` — make separate-page and CRT/control failures explicit.
- `1fbea31` — verify Systems engine script load order.
- `b6a65ea` — remove stale standalone-renderer TODOs from host acceptance.
- `ae9040d` — align soundscape test with the revised shared-audio config.
- `46fd4f9` — add machine-host integration role handoff.

## 6. Cross-agent handoff

### Web Developer — P0 owner

- Remove the external game launch link.
- Mount the game renderer within the original `#screen-content` CRT.
- Load the Systems scripts in order, initialize the engine from canonical world data and render its `machineDisplay` snapshot.
- Route the existing eight selectors, coin, HOME and pickup through the approved state-specific mapping; do not add a duplicate game control bank.
- Integrate a top-level game view with the existing machine interaction model, keeping game scene changes within the CRT.
- Route HOME to the engine's stable return operation without navigation or progress loss.
- Preserve archive, purchase, collection, receipts, maintenance, responsive layout and shared audio.
- Remove the standalone page and game-only CSS from the service-worker shell after verifying migration completeness; bump cache namespaces as appropriate.

QA has not changed these Web Developer-owned files.

### Game Designer — mapping required

Provide the full eight-selector binding table and coin semantics for archive and game states. Confirm how pickup and HOME map to the slice. QA will test the approved design rather than invent a new control grammar.

### Systems Engineer — engine boundary

The public engine API and save boundary are present. Continue to keep engine state independent from archive transaction/collection state and coordinate any API changes with Web Developer.

### Sound Designer — shared audio

The revised soundscape contract continues to describe one original `JIHANKI_AUDIO` owner, no autoplay or second game-only mute state, and no sound-dependent progression. QA updated its test for this schema; no sound runtime changes were made by QA.

## 7. Browser and playtest limitations

No real-browser screenshot, physical mobile/touch test, screen-reader test or unfamiliar-player session was performed in this QA environment. The Node fake DOM can validate module/state wiring but cannot prove:

- the physical cabinet remains visually present at all responsive sizes;
- CRT content is clipped and composed correctly within the real screen geometry;
- pointer and touch targets work on devices;
- real focus order and screen-reader announcement quality;
- actual ambient/SFX playback, one-shot mute behaviour or browser audio permissions;
- 5–10-minute first-time discoverability.

The collaborator playtest guide begins with the architecture gate. Do not run a player session against the separate page and call it a successful Cabinet Forecourt playtest.

## 8. Acceptance decision and next gate

**Current status: BLOCKED / P0 architecture failure.**

QA can approve only after the integrated renderer runs from `index.html`, stays inside the original CRT, uses the existing machine controls, preserves archive behaviour and passes the new P0 tests. Then run real desktop/mobile, keyboard/touch, accessibility, audio and unfamiliar-player checks using the playtest guide.

PR #18 remains open/draft. No merge or deployment has been performed.

## 9. Branch coordination incident from the earlier QA round

The earlier report recorded two accidental QA-only commits on `main` caused by omitting the explicit branch argument in two GitHub file updates:

- `1cf73756a5fdd5981080eeff656b348d164f2e64`
- `f6240a8671d7686c748a72ff97f07adca118bcf1`

Those commits touched only QA test/helper files; equivalent corrections were separately committed to the feature branch. QA has not reset, amended, reverted or force-pushed `main`. The branch still reports two commits behind `main`; the owner retains control of any history repair.

The feature branch is shared. All QA changes in this round were explicitly targeted to `docs/art-game-direction-and-milestones`, and no merge or deployment was initiated.
