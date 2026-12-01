# JIHANKI — QA Handoff: Machine-Hosted Cabinet Forecourt

**Role:** QA Engineer  
**Target branch:** `docs/art-game-direction-and-milestones`  
**Canonical host:** `index.html`  
**CRT host surface:** `#screen-content`  
**Status:** P0 architecture gate is failing; do not accept or merge the current build.

## 1. Binding acceptance decision

JIHANKI is one application and one persistent vending-machine environment. The player must explore the game by operating the original JIHANKI cabinet. The game renderer belongs inside the original CRT content surface (or another explicitly approved cabinet surface); game scenes are machine-display states, not new browser pages.

A separate game page, replacement shell, iframe or player-facing navigation away from the cabinet is a P0 failure even when its own interactions work.

## 2. Current source-level evidence

The current branch snapshot inspected by QA still has these non-compliant paths:

- `index.html` includes the visible `.forecourt-entry` anchor to `./game.html`.
- `game.html` remains a complete player-facing document with `body.game-page`, `.game-shell`, a separate header, start screen, game interface, controls row and footer; it loads `js/game/app.mjs`.
- `js/game/entry.mjs` only registers a click handler on the external launch link to stop existing audio. It does not mount a renderer in `#screen-content`.
- `index.html` still loads only `js/game/entry.mjs` for the game path. It does not yet load the Systems Engineer's public engine dependencies in the required order.
- `sw.js` still precaches `./game.html` and `./css/game.css` as shell assets.

The original cabinet itself remains in `index.html`: the cabinet artwork, CRT, eight `.product` selectors, `#coin-button`, `#home-button` and `#memory-button` are present. Their presence does not demonstrate that the game uses them.

## 3. QA gate now enforced

The QA-owned suite `tests/machine-host-architecture.test.mjs` checks:

1. The canonical entry document retains the original cabinet artwork, CRT content area, all eight selector buttons and the existing coin, HOME and pickup controls.
2. `index.html` does not link to a separate game page or embed a second application.
3. `game.html` is not left as a separately playable game shell.
4. The offline shell does not precache the separate game page or game-only stylesheet.
5. The active game module graph mounts its presentation into `#screen-content`.
6. The integrated renderer binds the existing selectors, coin, HOME and pickup controls.
7. The original archive, machine, audio, maintenance, collection and receipt runtime modules remain loaded.
8. Scene transitions do not use browser navigation.
9. `index.html` loads the Systems Engineer's engine scripts in the documented order before the cabinet adapter:
   - `js/game-conditions.js`
   - `js/game-state.js`
   - `js/game-save.js`
   - `js/game-engine.js`

The old standalone DOM harness is retained only as regression coverage for reusable Cabinet Forecourt state/save behaviour. Its pass status is **not** host-architecture acceptance. Standalone renderer-specific TODO checks were removed from the host acceptance suite; keyboard, touch and focus must be re-tested against the integrated CRT renderer.

The QA workflow now runs when the application entry, game runtime, machine integration, shell/CRT styles, service worker, Systems-owned engine modules, world/schema JSON or game soundscape JSON changes.

## 4. Reusable work to preserve

Do not discard these implementation layers merely because their first renderer was separate:

- game world, scene, object and quest definitions in `data/game/world.json`;
- schemas and world validation;
- deterministic condition evaluation and quest progression;
- game state and separate save/recovery/import/export/reset;
- the Systems Engineer's public API in `js/game-engine.js`;
- engine snapshots, including the derived `machineDisplay` CRT contract;
- canonical archive references by stable ID (including `photo-02`);
- truth-layer distinctions for documentary, fictional and visitor-interpretive records;
- existing sound mapping and the single shared `JIHANKI_AUDIO` owner;
- QA core/state/save and sound-source tests.

The Systems Engineer's current handoff is `docs/JIHANKI_GAME_ENGINE_INTEGRATION.md`. It describes a DOM-independent engine with `window.JIHANKI_GAME_ENGINE.create({ world, objects, quests })`, a `machineDisplay` snapshot, `subscribe()`, action methods and its own namespaced save keys. QA has verified the file and API source exists; the canonical host is not yet loading it.

## 5. Required cross-agent handoffs

### Web Developer — P0 runtime integration

Owns `index.html`, `js/machine.js`, `js/interaction-model.js`, machine/CRT rendering, player-facing CSS and `sw.js`.

- Remove the external `game.html` launch link and stop treating `game.html` as the destination.
- Load the Systems-owned scripts in the published order, then initialize the engine from the canonical world data.
- Mount the renderer inside `#screen-content`; keep the outer cabinet and its recognizable geometry persistent in every game state.
- Connect the existing selector, coin, HOME and pickup handlers to the engine without duplicating controls or mutating purchase/collection state for game-only progress.
- Keep top-level machine view state and game-scene state distinct; scene transitions should update the CRT, not the browser location.
- Route HOME to the engine's `returnToStart()` while preserving progress.
- Preserve normal archive, record viewer, receipts, collections, geography, chronology, maintenance and shared audio behaviour.
- Remove standalone `game.html` / `css/game.css` from the offline shell only after confirming no accepted functionality depends on them; bump the cache namespace when shell assets change.
- Retain keyboard, touch, responsive, focus and reduced-motion support in the existing cabinet.

QA will not modify these owned runtime files.

### Game Designer — control semantics still required

The Systems handoff explicitly says a complete eight-selector/coin binding table is not yet present. Provide an approved state-by-state mapping for all eight physical selectors and the coin control. Confirm the pickup mapping and HOME return semantics. QA will test the authored mapping; QA must not invent meanings for physical controls.

### Systems Engineer — engine boundary

The public API and CRT snapshot contract are available in `docs/JIHANKI_GAME_ENGINE_INTEGRATION.md`. Keep the engine deterministic, DOM-independent and separate from archive transactions/collections. Coordinate any API changes with Web Developer and update the contract before the host is wired.

### Sound Designer — shared audio continuity

Keep `JIHANKI_AUDIO` in the original application as the single audio owner. The updated `data/game-soundscape.json` correctly describes the original document's audio activation and notes that the renderer is not yet mounted. The optional roadside field recording remains disabled and progression must remain readable with sound muted. QA aligned its source-level test with the revised config shape; no Sound Designer-owned files were edited.

## 6. QA verification status and limitations

The latest completed QA workflow observed during this handoff was run #46, at commit `b6a65ea3fa09d0eb0ba7f8ba355e59ca26c601f0`:

- 68 tests total
- 61 passed
- 7 failed
- 0 TODO
- 0 skipped

Five failures directly identified the prohibited standalone-page or missing cabinet-host integration paths. A sixth identified that the canonical host did not load the Systems-owned engine scripts. The seventh was a stale QA assertion against the previous soundscape activation schema; QA updated that assertion to the current shared-cabinet audio contract and the new run must be checked before quoting a fresh count.

The archive validator run #1217 at commit `67df9c65a88e55540bdb5685a7aec93921b0bd76` passed. That validates static archive/game data and repository integrity; it does not prove the game is mounted in the CRT.

No real-browser screenshot, pointer/touch device run, screen-reader pass or unfamiliar-player 5–10-minute session was performed in this QA environment. The fake DOM harness cannot certify those behaviours. The playtest protocol is in `docs/CABINET_FORECOURT_PLAYTEST_GUIDE.md`; its first gate is to stop when a separate game page or shell is encountered.

## 7. Exit criteria before QA can approve

- The P0 machine-host architecture tests all pass.
- The engine API is loaded and used by the canonical host; the CRT visibly changes in place.
- All eight selector semantics and coin behaviour are documented and verified in archive and game modes.
- HOME restores the stable cabinet state without navigation and without clearing game progress.
- Pickup/reward behaviour uses existing physical vocabulary without corrupting or duplicating archive collections, receipts or purchase state.
- Original archive, maintenance/service, audio and mute behaviour are regression-tested in the same application.
- Save recovery and separate storage namespace remain verified.
- Browser tests cover desktop and narrow mobile viewports, keyboard, touch, focus, reduced motion, screen-reader semantics and shared audio/mute.
- An unfamiliar participant completes the 5–10-minute playtest without being told the intended control mapping.

## 8. Branch coordination note

This is a shared branch. QA edits only `tests/` and QA-owned documentation. No application, engine, world/quest, sound or shared UI files were modified by QA during this correction. PR #18 remains draft/open and must not be merged or deployed until the owner-approved architecture is implemented and verified.

The previously disclosed two accidental QA commits on `main` remain an owner-controlled branch-history issue. QA has not reset, reverted, amended or force-pushed `main`.
