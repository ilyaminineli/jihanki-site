# JIHANKI — Game Engine / Machine Integration Handoff

**Role:** Systems Engineer  
**Applies to:** machine-hosted Cabinet Forecourt integration  
**Canonical player-facing host:** \`index.html\`  
**CRT content host:** \`#screen-content\`  
**Status:** Systems engine is integrated with the machine-host runtime and passes current CI; ready for owner testing, with browser/device verification still outstanding

## 1. Boundary

The engine is an internal state/logic module. It is not an application shell, renderer, route, modal, audio player, cabinet controller or purchase system.

The existing JIHANKI application remains the sole player-facing environment. The Web Developer owns \`index.html\`, \`js/machine.js\`, \`js/interaction-model.js\`, the CRT renderer and all player-facing controls. The Systems Engineer owns game progression and the API described here.

The engine does not import or mutate \`JIHANKI_INTERACTION\`, \`JIHANKI_MACHINE\`, \`JIHANKI_COLLECTION\`, \`JIHANKI_RECEIPTS\` or \`JIHANKI_AUDIO\`. This is deliberate: each retains its current owner and responsibility.

## 2. Public API and loading

The browser API is:

\`\`\`js
const engine = window.JIHANKI_GAME_ENGINE.create({
  world,
  objects: world.objects,
  quests: world.quests
});
\`\`\`

The current authoring source remains the designer-owned composite \`data/game/world.json\`; it contains \`scenes\`, \`objects\` and \`quests\`. Do not create parallel content copies. The factory also accepts separate \`objects\` and \`quests\` arrays when a future coordinated data loader supplies them.

Load the Systems modules in this order before the host code first creates the engine:

1. \`js/game-conditions.js\`
2. \`js/game-state.js\`
3. \`js/game-save.js\`
4. \`js/game-engine.js\`

The engine has no dependency on a DOM or module renderer and must not render anything itself.

## 3. CRT display contract

\`engine.getSnapshot()\` exposes both the authoritative game state and a derived \`machineDisplay\` object:

\`\`\`js
{
  machineDisplay: {
    hostApplication: "jihanki",
    surface: "crt",
    mode: "game",
    sceneId: "cabinet-forecourt",
    title: "Cabinet Forecourt",
    subtitle: "SURFACE / ROADSIDE",
    description: "...",
    layer: "surface",
    truthLayer: "fictional",
    hotspots: [ /* current scene hotspot definitions */ ],
    returnToStartAvailable: false
  }
}
\`\`\`

The exact authored strings and hotspot definitions come from the current world data. \`machineDisplay\` is derived on every snapshot; it is not a second copy in saved state.

The Web Developer should render this object **inside the existing \`#screen-content\` CRT area**. The cabinet shell, selectors, coin control, HOME control and pickup slot remain the existing elements. Do not mount a second full-page shell, new global navigation or game-only duplicate control row.

On engine state changes, the subscribed snapshot is the render source:

\`\`\`js
const unsubscribe = engine.subscribe((snapshot, event) => {
  renderCrt(snapshot.machineDisplay, snapshot);
});
renderCrt(engine.getSnapshot().machineDisplay, engine.getSnapshot());
\`\`\`

The subscription callback receives \`(snapshot, event)\`; \`event\` contains \`type\`, \`detail\` and an \`events\` array. A subscriber may update the CRT, selector labels/status and accessible announcements, but it must not mutate the snapshot.

## 4. Mapping the existing machine controls

The current machine has **two distinct banks of eight controls**. Do not conflate them.

### Original archive selector bank

The existing tall .product controls remain archive navigation, not game-action buttons:

| Existing control | Label / category | Engine responsibility |
|---|---|---|
| #video | VIDEO / video | Opens the canonical video archive in the same CRT; no game action is dispatched |
| #photo | PHOTO / photo | Opens the canonical photo archive; canonical photo-02 offers FOLLOW RETURN TRACE |
| #note | UTAU / utau | Opens the existing vocal-work archive; no game action is dispatched |
| #yokai | DOCS / text | Opens the existing documents/text archive; no game action is dispatched |
| #music | MUSIC / music | Opens the canonical music archive; no game action is dispatched |
| #sound | SOUND / sound | Opens sound/listening archive content through the shared audio owner; no game action is dispatched |
| #text | NOTES / text-index | Opens canonical Notes; the host may expose a separate game Field Notebook panel |
| #other | PERFORMANCE / performance | Opens the canonical performance archive; no game action is dispatched |

The Game Designer's current control contract deliberately keeps these selectors archive-owned in ordinary and game mode. Opening a category temporarily replaces CRT content, not game state. BACK TO TRACE restores the exact saved scene context. The engine must not receive these selector clicks as puzzle actions, relabel these controls, or copy an archive navigation action into quest state.

### Separate eight-button game-action bank

The designer's latest approved mapping in docs/CABINET_FORECOURT_GAME_DESIGN.md §5 uses the supplied css/layout/jihanki_layout.css button_1–button_8 positions. The controls are additional to the tall archive selectors, and are active only while the game CRT presentation is active.

| Button | Forecourt | Return Channel | Existing engine operation |
|---|---|---|---|
| button_1 | FACE | RELAY | performAction("cabinet-face") / performAction("relay-plate") |
| button_2 | PHOTO | PIPE | performAction("photo-two") / performAction("return-pipe") |
| button_3 | LISTEN | USE SLIP | performAction("forecourt-hum") / performAction("slip-slot") |
| button_4 | SEAM | COOLING | performAction("service-seam") / performAction("cooling-switch") |
| button_5 | WAIT | COMPARE | performAction("forecourt-wait") / performAction("three-cut-marks") |
| button_6 | STATUS | WAIT | renderGame("status") / performAction("channel-wait") |
| button_7 | POCKET | POCKET | renderGame("pocket") / renderGame("pocket") |
| button_8 | NOTEBOOK | NOTEBOOK | renderGame("notebook") / renderGame("notebook") |

All engine-bound mappings reuse existing authored scene hotspots. No new condition, reward, object or quest action is required:
- FACE and RELAY are inspect actions.
- PHOTO is the canonical archive-record action for photo-02; the host must open the existing archive record viewer after the engine records the action.
- LISTEN and PIPE are listen actions; quest progress records the accepted Listen interaction and does not depend on actual audible playback.
- SEAM is a declared scene exit.
- USE SLIP uses the existing obj-carbon-slip on slip-slot contract and remains optional.
- COOLING toggles the existing cooling-switch flag and remains optional.
- COMPARE invokes the existing quest confirmation hotspot; the engine still requires its three deterministic conditions and is repeat-safe.
- WAIT uses the existing authored wait hotspots.
- STATUS, POCKET and NOTEBOOK are CRT panels, not engine mutations.

The engine API remains generic: performAction(actionId) for authored hotspot operations and host-owned renderGame(panel) for panels. Each new physical button must invoke the same route as its matching CRT hotspot/panel so that the action is identical whichever input route is used. The eight game-action buttons must be inert outside game mode and must not intercept archive selectors, COIN, HOME, pickup or maintenance gestures.

### Other physical controls

- COIN (#coin-button) remains the original machine-owned archive credit input. It is not game currency, does not unlock quest conditions, and is not intercepted by the game engine.
- HOME (#home-button), while the machine is in game mode, calls engine.returnToStart(). The engine moves to world.startingSceneId (currently cabinet-forecourt) and preserves inventory, flags, quest state, notebook entries and visited-scene history.
- MEMORY / PICK UP (#memory-button), in Forecourt, dispatches engine.performAction("pickup-tray") only after the host confirms that the Carbon Slip is the pending game delivery and archive purchase/maintenance handling does not own the event. In Return Channel it opens the game-local POCKET panel. Existing archive dispense, pending purchases and maintenance retain priority.

The engine does not own the cabinet controls, machine transaction lifecycle or maintenance gestures. Do not call JIHANKI_COLLECTION.add() or create a purchase receipt for the fictional Carbon Slip or Return-Channel Rubbing.

## 5. Machine view state vs. game scene state

These remain separate state domains:

- JIHANKI_INTERACTION owns the machine's top-level view/overlay and transaction state.
- JIHANKI_GAME_ENGINE owns the current game scene, visits, hotspot interactions, objects, quest progression, notebook entries and game save.
- machineDisplay.sceneId is derived from the engine snapshot and describes current CRT content; it is not copied into the machine purchase model.

The current Web integration adds a machine-level game view and explicit enter/exit-game-mode transitions. js/game/cabinet-host.mjs loads the Systems engine, mounts its scene and panels inside the existing #screen-content, and keeps the original cabinet shell present. The eight archive selectors remain machine-owned; when one opens an archive category during game mode, BACK TO TRACE restores the scene without resetting or advancing the engine.

A scene change is an engine state transition, not a new machine view or browser route. Entering/exiting game presentation changes the machine view only; it must not create a parallel inventory or clear game progress.

## 6. HOME and return behaviour

The engine provides:

\`\`\`js
const result = engine.returnToStart();
if (result.accepted) renderCrt(result.snapshot.machineDisplay, result.snapshot);
\`\`\`

This is an unconditional, local in-world return to \`world.startingSceneId\`. It does not require an authored exit from the current scene. It does not clear inventory, quest progress, notebook entries, flags or visited-scene history. It saves the new current scene using the normal game save path and emits a \`machine-home\` event.

When the top-level machine view is \`game\`, the existing physical \`#home-button\` should call \`engine.returnToStart()\` and keep the machine in game mode, presenting the Cabinet Forecourt CRT state. It must not route to \`game.html\`, reload the browser, clear the game or replace the cabinet. The in-CRT \`channel-return\` hotspot remains a normal authored scene exit.

If the visitor separately exits game mode for archive browsing, the Web Developer can invoke the machine model's exit-game transition. That does not call \`engine.reset()\`.

## 7. Persistence and state ownership

The engine save is kept under its own keys:

- \`jihanki.game-engine.save.v1\`
- \`jihanki.game-engine.backup.v1\`
- \`jihanki.game-engine.recovery.v1\`

It remains independent of archive and machine state, including \`jihanki.collection.v1\`, \`jihanki.collectibles.v1\`, \`jihanki.receipts.v1\`, \`jihanki.events.v1\` and \`jihanki.audio.muted.v1\`.

Every accepted engine mutation persists automatically. \`save()\`, \`exportSave()\`, \`importSave(data)\` and \`reset()\` remain available to the host. Reset clears only the three game-engine keys. The audio mute preference stays owned by the existing shared audio system; game settings contain no second mute value.

A future-version save is preserved and the engine enters read-only mode rather than silently overwriting it. Corrupt primary data is preserved for recovery, and a valid backup can restore the session.

## 8. Command result and events

State-changing commands return:

\`\`\`js
{ accepted, reason, snapshot, result?, persistence? }
\`\`\`

A rejected action has \`accepted: false\`, a stable \`reason\` string and the unchanged current snapshot. Important event types include \`scene-entered\`, \`hotspot-inspected\`, \`object-collected\`, \`object-used\`, \`sound-heard\`, \`archive-record-viewed\`, \`quest-stage-completed\`, \`quest-completed\` and \`machine-home\`.

The engine does not play audio. The host can react to scene/action events using the existing shared \`JIHANKI_AUDIO\` owner and the Sound Designer's event-to-cue mapping.

## 9. Cross-role integration status

**Web Developer — core CRT integration present; new physical action bank remains to be implemented**

- index.html loads the engine scripts in the required dependency order, then js/game/cabinet-host.mjs.
- The host creates the engine from the single designer-owned data/game/world.json source and renders the derived snapshot inside #screen-content.
- The machine view has explicit game-mode transitions; original tall archive-selector and COIN handlers remain machine-owned.
- HOME returns to the starting Forecourt through returnToStart(); MEMORY / PICK UP arbitration calls the authored pickup-tray action only when appropriate.
- The host reuses the shared window.JIHANKI_AUDIO owner.
- **New dependency:** the current inspected index.html still has no separate button_1–button_8 elements, and the inspected CRT adapter does not bind those controls. The Game Designer has now specified their scene-dependent labels and actions. Web must add the eight accessible buttons in the existing 904 × 1656 #viewport coordinate system, position them using the supplied measurements and the existing global --scale, display the Forecourt/Return Channel labels in the appropriate mode, and route each press to the exact action/panel mapping in Section 4. They must remain inactive outside game mode. Do not replace the original archive selectors.
- The QA layout-reference test currently asserts that the separate button markup is absent; QA must update that expectation into functional/geometry assertions when Web adds the controls.
- Real browser/device verification remains outstanding for CRT fit, touch targets, keyboard/focus, accessibility, audio playback, narrow viewports and service-worker/reload behaviour.

**Game Designer — scene-dependent action semantics are now specified**

- The eight original tall selector elements remain archive navigation.
- The separate button_1–button_8 bank uses the Forecourt/Return Channel mapping recorded in Section 4 and docs/CABINET_FORECOURT_GAME_DESIGN.md §5.
- Mappings reuse existing hotspot IDs and panels; no new quest conditions, rewards or engine mechanics are specified.
- COIN, HOME and MEMORY / PICK UP retain their separate machine semantics.

**Sound Designer — shared audio ownership retained**

- The engine only emits state/action events. It does not instantiate playback, set mute preferences or play cues.
- The host uses the existing window.JIHANKI_AUDIO owner. The soundscape remains outside Systems engine ownership.

**QA Engineer — automated checks are green; action-bank acceptance material needs one update**

- QA added geometry checks for the supplied layout reference and fixed an initial regular-expression syntax error in the new test. Subsequent baseline runs are green.
- The current docs/CABINET_FORECOURT_PLAYTEST_GUIDE.md still says the small button array has no declared action semantics and asks the owner to clarify whether it is a separate bank. That is now superseded by the Game Designer's mapping in docs/CABINET_FORECOURT_GAME_DESIGN.md §5. Update the guide to test the eight new buttons with their scene-dependent labels/actions.
- Add tests for the newly documented labels/actions, shared engine-path equivalence, inactive behaviour outside game mode, keyboard/touch accessibility and exact 904 × 1656 layout scaling.
- Update the current assertion that no button_1 markup exists when the Web implementation is added.
- Keep automated/source checks distinct from real-browser, physical-device or unfamiliar-player testing.

## 10. Systems-owned verification

The Systems-owned unit suites are:

- \`tests/game-engine-core.test.mjs\`
- \`tests/game-engine-save.test.mjs\`

They exercise deterministic action and quest progression, object use/collection, the public engine API, CRT snapshot data, HOME return, subscription events, validation, versioned persistence, migration, recovery, future-version protection, import/export, volatile-storage fallback and game-only reset.

These are engine/unit checks. They do not certify that the Web Developer has completed the actual cabinet/CRT integration, that physical controls are wired correctly, or that the application has been visually verified in a browser.


## 11. Final verification checkpoint — 1 December 2026

**Latest inspected shared branch:** docs/art-game-direction-and-milestones  
**Latest inspected HEAD:** ba7b083feb60096ac07347326ee5521a8bf31abb  
**Latest inspected commit message:** sound: record final runtime metadata commit

### Systems implementation

The Systems-owned engine, state, conditions, save modules, schemas and unit tests are unchanged since the prior Systems implementation. The engine API consumed by the current cabinet host remains:

    const engine = window.JIHANKI_GAME_ENGINE.create({
      world,
      objects: world.objects,
      quests: world.quests
    });

It already supports every new Game Designer engine-bound button mapping through performAction(actionId). The STATUS, POCKET and NOTEBOOK controls use host-side CRT panel rendering and do not require new persisted engine state. The button bank therefore does not require a new Systems runtime module, duplicated action registry or second progression model.

### CI evidence

- QA baseline run #79 / run ID 46683660764, commit 71e2c3fd9a1cb5fdb8e1095b8ddcbe9264fef2ca: **success**.
- Archive validator run #1278 / run ID 46683661167, same commit: **success**.
- Archive validator run #1279 / run ID 46683692794, Systems handoff commit bdd00cefae1e3e8bccef247947ec4e8a8ec5cd3b: **success**.
- Archive validator run #1280 / run ID 46683703470, latest branch HEAD ba7b083feb60096ac07347326ee5521a8bf31abb: **success**.
- QA baseline run #78 / run ID 46683086513 and archive validator #1273 / run ID 46683086165 passed on commit 813091bd886bbd1afe201f04855341aaf1bf4588.
- QA baseline run #77 / run ID 46683068760 and archive validator #1272 / run ID 46683068798 passed after QA fixed an invalid regular-expression literal in the new layout-reference test (commit e4fc778e574145f8a28faa86924bd184933e473b). The earlier runs #75 and #76 failed on that QA test-file parse error; it was not a runtime or Systems failure.
- The latest HEAD includes the Game Designer's new button mapping, Sound Designer soundscape/handoff metadata updates and this Systems handoff. The Sound commits after the tested baseline changed the soundscape source metadata and Sound handoff document only; the latest archive validator #1280 passed. The new button implementation itself is still absent from the canonical DOM/host, so the passing checks do not certify the physical action bank.

### Verification boundary

Systems unit suites:
- tests/game-engine-core.test.mjs
- tests/game-engine-save.test.mjs

These cover deterministic action and quest progression, object use/collection, public engine API, derived CRT snapshot, HOME return, subscription events, validation, versioned persistence, migration, recovery, future-version protection, import/export, volatile-storage fallback and game-only reset.

No local repository checkout or local git status is available through the GitHub connector used for this work. No browser automation, screenshot capture, physical device test, screen-reader test, audible playback audition or unfamiliar-player playtest was performed by Systems. The owner retains independent manual acceptance and release decisions.

## 12. Supplied cabinet layout and new physical action bank

The branch contains the owner-supplied css/layout/jihanki_layout.css (blob 71789b31e1e77802d626316cdd45ef4da0b35472). It is a Figma-style measurement export, not a directly loadable stylesheet: its declarations are not enclosed in selector/rule blocks and the image URL is the placeholder url(.png). It must be translated into the existing cabinet stylesheet; do not link it as executable CSS or replace the existing assets/jihanki_main.png artwork.

The source coordinate system is the original 904 × 1656 #viewport. The existing inline index.html --scale calculation scales that single canvas; new controls must use the same coordinates and inherit the same scale. They must not calculate independent viewport coordinates or introduce a second scaling layer.

Key measurements:
- Cabinet artwork: 899 × 1646 at x=3, y=8.
- CRT: 549.18 × 431.25 at x=176.91, y=134.87.
- Existing tall archive selector slots: eight areas at roughly 143.13 × 246.5, across two rows. Keep these paired with the original VIDEO/PHOTO/UTAU/DOCS/MUSIC/SOUND/NOTES/PERFORMANCE selectors.
- Slot lamps: eight indicators in two rows, each about 66 × 11/12.
- New game-action buttons: button_1–button_8 each 62.76 × 60.24, four columns at x=126/282/437/593 on y=883 and y=1213.
- COIN: 62.76 × 60.24 at x=776.12, y=774.88.
- HOME: 114.8 × 73.57 at x=750.1, y=1234.22.
- MEMORY / PICK UP: 553.15 × 172.3 at x=174.92, y=1354.35.

The Game Designer has now supplied the semantic layer in docs/CABINET_FORECOURT_GAME_DESIGN.md §5:

| Button | Forecourt | Return Channel |
|---|---|---|
| button_1 | FACE / inspect cabinet-face | RELAY / inspect relay-plate |
| button_2 | PHOTO / open photo-02 via photo-two | PIPE / listen at return-pipe |
| button_3 | LISTEN / forecourt-hum | USE SLIP / use slip-slot |
| button_4 | SEAM / enter service-seam | COOLING / cooling-switch |
| button_5 | WAIT / forecourt-wait | COMPARE / three-cut-marks |
| button_6 | STATUS panel | WAIT / channel-wait |
| button_7 | POCKET panel | POCKET panel |
| button_8 | NOTEBOOK panel | NOTEBOOK panel |

These mappings reuse the existing engine API/hotspots/panels. They add no new quest condition, object, reward or save field. The engine is capable of dispatching all hotspot operations with performAction(actionId); the host retains rendering ownership for panels. The PHOTO action must still use the existing archive record viewer for canonical photo-02. In-CRT hotspots remain alternate inputs and must not be removed.

**Integration status of the new bank:** design semantics are now documented, but at latest inspected HEAD the canonical index.html still does not contain button_1–button_8 elements, the current host adapter does not listen for these controls, and current CSS does not position them. Thus they are **documented and mapped, not implemented or verified**. This is a Web-owned implementation task; Systems should not add DOM/UI bindings or modify Web files. The QA playtest guide also still describes the bank as semantically unresolved; QA should update it from the now-approved design table.

The QA layout-reference test was corrected in commit e4fc778 to assert the supplied measurements without assuming semantic mapping. When Web adds the new button elements, QA must replace its current "button_1 is absent" assertion with checks for the actual IDs, coordinates, responsive scaling, accessible labels, game-mode activation and scene-specific engine dispatch.

## 13. Final Systems handoff

### Role and status

**Systems Engineer — READY FOR OWNER TESTING, with one cross-role integration limitation.** The engine, state, conditions, save/load and action APIs are integrated and green in CI. The new physical action bank is beyond Systems ownership and is not yet implemented.

### Repository state

- Branch: docs/art-game-direction-and-milestones
- Latest inspected HEAD: 71dbfa40091a31b345b82084e83a5766dc81f89a
- Latest Systems commit: bfb16374c88d7bbc8644cd33c8e79e9afe2c5270
- Systems handoff document update: this file only; the new commit SHA is recorded in the completion message.

### Work completed

No new gameplay feature or engine mechanism was added in the final round. The Systems handoff was synchronized with the actual current host, the full existing control contract, the new eight-button scene-action mapping, persistence ownership, the supplied geometry, and current CI evidence. No other agent's files were modified.

### Defects and remaining dependencies

- **P0:** none identified in Systems engine/API. Latest source validators and QA runs pass on the last code snapshot.
- **P1 — Web Developer:** implement the separate eight-button bank in the existing cabinet DOM/CSS, with scene-specific accessible labels and exact engine/panel routing from Section 4. The new game-action controls are designed but not yet present in index.html or wired in the host. In-CRT hotspots remain a functional alternate input, so the slice can be explored, but the declared physical-control design is incomplete.
- **P1 — QA Engineer:** update docs/CABINET_FORECOURT_PLAYTEST_GUIDE.md: it still describes the new bank as unresolved, which is outdated after the Game Designer's mapping. Update the layout test to verify the newly implemented controls once Web adds them; currently it asserts no button_1 element exists. Add semantic dispatch and accessibility tests for both scenes.
- **P2 — owner/visual review:** verify the new lamp and slot registration against cabinet artwork at real desktop/mobile sizes; layout sheet slot coordinates vary by sub-pixel/approximately 1px from existing live selector CSS. Do not move archive hit areas solely to match rounded measurements without checking artwork.
- **Systems P0/P1:** none found. No Systems code change is required for the new semantic bank because every mapped hotspot/panel path already exists.

### Owner playtest attention

Start only from the canonical index.html cabinet. Enter via PHOTO → canonical photo-02 → FOLLOW RETURN TRACE. Verify that only CRT content changes; the original eight archive selector functions remain intact; COIN remains archive-credit-only; HOME returns to Forecourt without clearing progress; MEMORY / PICK UP collects only the pending Carbon Slip or opens Pocket in Return Channel; game reload preserves state while archive collections and receipts remain unchanged. For the new game-action buttons, expect the mapping in Section 12 only after the Web implementation lands; do not assume those physical buttons are presently active.

### Final recommendation

The Systems contribution is **READY FOR OWNER TESTING**. The integrated CRT vertical slice can be explored through its existing in-CRT hotspots and machine controls, but the newly specified physical button bank remains a known Web/QA integration task. This is not a claim that the complete project is release-ready or that browser/device playtesting is complete. The project owner retains final acceptance.
