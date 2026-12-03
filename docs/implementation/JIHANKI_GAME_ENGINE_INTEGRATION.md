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
hotspots: [ /_current scene hotspot definitions_/ ],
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

| Existing control | Label / category   | Engine responsibility                                                                              |
| ---------------- | ------------------ | -------------------------------------------------------------------------------------------------- |
| #video           | VIDEO / video      | Opens the canonical video archive in the same CRT; no game action is dispatched                    |
| #photo           | PHOTO / photo      | Opens the canonical photo archive; canonical photo-02 offers FOLLOW RETURN TRACE                   |
| #note            | UTAU / utau        | Opens the existing vocal-work archive; no game action is dispatched                                |
| #yokai           | DOCS / text        | Opens the existing documents/text archive; no game action is dispatched                            |
| #music           | MUSIC / music      | Opens the canonical music archive; no game action is dispatched                                    |
| #sound           | SOUND / sound      | Opens sound/listening archive content through the shared audio owner; no game action is dispatched |
| #text            | NOTES / text-index | Opens canonical Notes; the host may expose a separate game Field Notebook panel                    |
| #other           | PERF / performance | Opens the canonical performance archive; no game action is dispatched                              |

The Game Designer's current control contract deliberately keeps these selectors archive-owned in ordinary and game mode. Opening a category temporarily replaces CRT content, not game state. BACK TO TRACE restores the exact saved scene context. The engine must not receive these selector clicks as puzzle actions, relabel these controls, or copy an archive navigation action into quest state.

### Separate eight-button game-action bank

The designer's latest approved mapping in docs/design/CABINET_FORECOURT_GAME_DESIGN.md §5 uses the supplied css/layout/jihanki_layout.css button_1–button_8 positions. The controls are additional to the tall archive selectors, and are active only while the game CRT presentation is active.

| Button   | Forecourt | Return Channel | Existing engine operation                                          |
| -------- | --------- | -------------- | ------------------------------------------------------------------ |
| button_1 | FACE      | RELAY          | performAction("cabinet-face") / performAction("relay-plate")       |
| button_2 | PHOTO     | PIPE           | performAction("photo-two") / performAction("return-pipe")          |
| button_3 | LISTEN    | USE SLIP       | performAction("forecourt-hum") / performAction("slip-slot")        |
| button_4 | SEAM      | COOLING        | performAction("service-seam") / performAction("cooling-switch")    |
| button_5 | WAIT      | COMPARE        | performAction("forecourt-wait") / performAction("three-cut-marks") |
| button_6 | STATUS    | WAIT           | renderGame("status") / performAction("channel-wait")               |
| button_7 | POCKET    | POCKET         | renderGame("pocket") / renderGame("pocket")                        |
| button_8 | NOTEBOOK  | NOTEBOOK       | renderGame("notebook") / renderGame("notebook")                    |

All engine-bound mappings reuse existing authored scene hotspots. No new condition, reward, object or quest action is required:

- FACE and RELAY are inspect actions.
- PHOTO is the canonical archive-record action for photo-02; the host must open the existing archive record viewer after the engine records the action.
- LISTEN and PIPE are listen actions; quest progress records the accepted Listen interaction and does not depend on actual audible playback.
- SEAM is a declared scene exit.
- USE SLIP uses the existing obj-carbon-slip on slip-slot contract. Seating the slip is required to complete Three Marks.
- COOLING toggles the existing cooling-switch flag. The relay must be active at the moment of comparison.
- COMPARE invokes the existing quest confirmation hotspot; the engine requires all five authored conditions, rechecks the live relay state at activation time and is repeat-safe. Switching the relay off after readiness blocks the comparison until it is reactivated.
- WAIT uses the existing authored wait hotspots.
- STATUS, POCKET and NOTEBOOK are CRT panels, not engine mutations.

The engine API remains generic: performAction(actionId) for authored hotspot operations and host-owned renderGame(panel) for panels. Each new physical button must invoke the same route as its matching CRT hotspot/panel so that the action is identical whichever input route is used. The eight game-action buttons must be inert outside game mode and must not intercept archive selectors, COIN, HOME, pickup or maintenance gestures.

### Other physical controls

- COIN (#coin-button) remains the original machine-owned archive credit input. It is not game currency, does not unlock quest conditions, and is not intercepted by the game engine.
- Physical HOME (#home-button), while the machine is in game mode, exits the optional game mode through the machine-owned window.JIHANKI_MACHINE.exitGameMode() path. It returns to ordinary JIHANKI home and preserves the game engine save; it must not call engine.returnToStart() or reset the engine.
- engine.returnToStart() remains an in-world engine action that returns to world.startingSceneId while preserving inventory, flags, quest state, notebook entries and visited-scene history. It is not the physical cabinet HOME action.
- MEMORY / PICK UP (#memory-button), in Forecourt, dispatches engine.performAction("pickup-tray") only after the host confirms that the Carbon Slip is the pending game delivery and archive purchase/maintenance handling does not own the event. In Return Channel it opens the game-local POCKET panel. Existing archive dispense, pending purchases and maintenance retain priority.

The engine does not own the cabinet controls, machine transaction lifecycle or maintenance gestures. Do not call JIHANKI_COLLECTION.add() or create a purchase receipt for the fictional Carbon Slip or Return-Channel Rubbing.

## 5. Machine view state vs. game scene state

These remain separate state domains:

- JIHANKI_INTERACTION owns the machine's top-level view/overlay and transaction state.
- JIHANKI_GAME_ENGINE owns the current game scene, visits, hotspot interactions, objects, quest progression, notebook entries and game save.
- machineDisplay.sceneId is derived from the engine snapshot and describes current CRT content; it is not copied into the machine purchase model.

The current Web integration adds a machine-level game view and explicit enter/exit-game-mode transitions. js/game/cabinet-host.mjs loads the Systems engine, mounts its scene and panels inside the existing #screen-content, and keeps the original cabinet shell present. The eight archive selectors remain machine-owned; when one opens an archive category during game mode, BACK TO TRACE restores the scene without resetting or advancing the engine.

A scene change is an engine state transition, not a new machine view or browser route. Entering/exiting game presentation changes the machine view only; it must not create a parallel inventory or clear game progress.

## 6. In-world return, physical HOME and machine-owned game dialogs

### 6.1 In-world engine return

The engine's returnToStart() method returns to the configured world.startingSceneId. It is a local game-world action, not physical cabinet HOME.

```js
const result = engine.returnToStart();
if (result.accepted) renderCrt(result.snapshot.machineDisplay, result.snapshot);
```

This transition preserves inventory, quest progress, notebook entries, flags and visited-scene history. The Return Channel's authored channel-return hotspot remains an ordinary in-world scene exit.

### Three Marks live condition contract — owner-approved P0 update

The optional/discoverable quest is completed only when all five conditions are true at the COMPARE action: Carbon Slip collected, relay plate inspected, pipe Listen interaction recorded, slip seated (`carbon-slip-seated`) and cooling relay active (`cooling-relay-on`). The last two operations are mandatory for completing this quest, even though entering/attempting the optional discovery remains voluntary. The engine rechecks the live condition set at comparison time, so a relay switched off after readiness cannot still complete it. A written three-pulse / pause clue remains authoritative; `sound-heard` records the Listen interaction and does not assert audible playback.

The state map and control labels in this guide describe the existing scene-specific actions, not the proposed future stable-verb control grammar. See [Gameplay Direction and Binding Decisions](../design/JIHANKI_GAMEPLAY_DIRECTION.md) for the future control-vocabulary proposal and its real-cabinet test gate.

### 6.2 Physical cabinet HOME

When the machine is in game mode, physical HOME exits the game mode through the machine-owned API:

```js
const result = window.JIHANKI_MACHINE.exitGameMode();
if (!result.accepted) {
  // Keep the current game scene and allow the visitor to retry safely.
}
```

The machine controller applies EXIT_GAME_MODE and renders the ordinary JIHANKI home. The game engine is not reset, and returnToStart() is not called. The host continues to own the HOME click and active-scene Escape delegation; a pending archive transaction may reject the exit, and maintenance retains machine ownership. BACK TO TRACE remains a separate in-mode return after archive browsing.

### 6.3 Public machine-owned dialog adapter (JH-SYS-003 / JH-UI-001-C4)

The existing artifact window remains the only large machine dialog. Systems exposes a constrained game-mode adapter on window.JIHANKI_MACHINE; the private openSystemPanel() and closeArtifact() functions remain private implementation details.

```js
const opened = window.JIHANKI_MACHINE.openGameDialog({
  id: "field-notebook-history",
  title: "FIELD NOTEBOOK",
  content: trustedLocalMarkup,
  returnFocus: openerButton,
});

if (!opened.accepted) {
  // Handle opened.reason without changing game state.
}

window.JIHANKI_MACHINE.closeGameDialog("field-notebook-history");
```

The explicit close method is optional; the existing close button, backdrop and Escape also close this dialog through the same machine-owned path.

Contract:

- openGameDialog({ id, title, content, returnFocus }) accepts a stable local dialog ID, a non-empty title, locally authored HTML content and an optional connected focus-return element. If returnFocus is absent or disconnected, the active element is captured.
- Opening is accepted only while the machine view is game, no artifact overlay is open, maintenance is inactive and no archive purchase transaction is pending. Stable rejection reasons are invalid-dialog-id, invalid-dialog-content, machine-in-service, transaction-busy, not-in-game-mode and overlay-open.
- The adapter calls the existing private openSystemPanel() with view "game". The interaction model therefore remains currentView="game" and changes only overlay to "panel". It does not create a new route, page, DOM shell, modal or game-state transition.
- The original #screen-content CRT is left untouched beneath the artifact dialog. Closing the dialog returns to the exact game scene and in-CRT panel that were visible before opening it; no scene ID, panel state, inventory or save data needs to be copied into a second return stack.
- The dialog uses the existing artifact close button, backdrop dismissal and Escape handling. The current Tab focus trap remains authoritative. closeGameDialog(id) closes only the active game dialog whose ID matches; it cannot close an unrelated archive record or another game dialog.
- Focus returns to the explicit connected returnFocus element, or otherwise to the active element captured at open time, using the machine's existing lastFocusedElement mechanism.
- Opening captures the current shared audio state, then uses the existing browsing state and suppressForPanel("artifact-panel", true). Closing uses the existing media cleanup and audio suppression release, then restores the captured game-scene or game-panel audio state. No second audio owner or mute preference is introduced.
- getState() exposes activeGameDialogId for diagnostics and state-dependent host behaviour. It is null when no game dialog is active.
- content must be trusted local host markup. The caller must escape dynamic archive or visitor-supplied values before interpolation; do not pass untrusted raw HTML. The game host remains responsible for rendering content and deciding when long-form content should use this adapter.
- The adapter is a machine API, not a new visitor-facing control. The current Web host consumes it for full Pocket object details, complete game Field Notebook history and Save Tools; concise previews/status remain in the CRT while long-form content uses the existing artifact window. This is the integrated presentation, not a pending fallback.

The machine owns the overlay lifecycle; the game engine remains unaware of DOM, machine dialogs, focus or audio. The Web host consumes the public API and must not call private functions or manipulate #artifact directly.

## 7. Persistence and state ownership


State validation also checks archive provenance on import: viewed IDs and Notebook source IDs must resolve to the world's canonical archive ID list; Notebook source IDs must be unique; and a confirmed authored connection is valid only when every configured endpoint is present in the viewed-record state. This prevents an imported save from bypassing the same endpoint-evidence gate used by the live action. Older version-1 saves without the optional confirmed-connection field remain compatible.

The engine save is kept under its own keys:

- \`jihanki.game-engine.save.v1\`
- \`jihanki.game-engine.backup.v1\`
- \`jihanki.game-engine.recovery.v1\`

It remains independent of archive and machine state, including \`jihanki.collection.v1\`, \`jihanki.collectibles.v1\`, \`jihanki.receipts.v1\`, \`jihanki.events.v1\` and \`jihanki.audio.muted.v1\`.

Every accepted engine mutation persists automatically. \`save()\`, \`exportSave()\`, \`importSave(data)\` and \`reset()\` remain available to the host. Reset clears only the three game-engine keys. The audio mute preference stays owned by the existing shared audio system; game settings contain no second mute value.

A future-version save is preserved and the engine enters read-only mode rather than silently overwriting it. Corrupt primary data is preserved for recovery, and a valid backup can restore the session.

The public snapshot's `persistence` object retains `available` and `readOnly` and also exposes load diagnostics:

- `loadedFrom`: `"new"`, `"primary"` or `"backup"`, identifying the source of the state loaded for this session.
- `recovered`: whether the load path recovered from a backup or had to fall back after a damaged/unusable primary save.
- `loadWarning`: the load/migration warning reason, or `null` for a normal load. Examples include `"corrupt-json"`, `"invalid-save"`, `"invalid-backup-corrupt-json"`, `"future-version"` and `"storage-unavailable"`.

These diagnostics are deliberately separate from `available`: a backup may be restored while browser storage remains writable, and a fresh in-memory session may be running because browser storage is unavailable. The engine exposes the information; the Web host owns any visitor-facing presentation.

## 8. Command result and events

State-changing commands return:

\`\`\`js
{ accepted, reason, snapshot, result?, persistence? }
\`\`\`

A rejected action has \`accepted: false\`, a stable \`reason\` string and the unchanged current snapshot. Important event types include \`scene-entered\`, \`hotspot-inspected\`, \`object-collected\`, \`object-used\`, \`sound-heard\`, \`archive-record-viewed\`, \`quest-stage-completed\`, \`quest-completed\` and \`machine-home\`.

The engine does not play audio. The host can react to scene/action events using the existing shared \`JIHANKI_AUDIO\` owner and the Sound Designer's event-to-cue mapping.

## 9. Cross-role integration status

**Web Developer — secondary physical game-action bank now present in the cabinet source**

- index.html contains a separate #game-action-buttons bank with eight native buttons, using IDs game-action-1 through game-action-8 and data-game-control values button_1 through button_8. The original eight .product archive selector elements remain separate and untouched.
- css/game-action-buttons.css positions the controls on the original 904 × 1656 #viewport: 62.76 × 60.24 px, four columns and two rows matching the supplied layout geometry. box-sizing:border-box preserves those outer hit-area dimensions.
- js/game/cabinet-host.mjs now defines GAME_ACTIONS_BY_SCENE, updates scene-dependent visible labels and aria-labels, enables the bank only while a game CRT scene is displayed, and dispatches each button through the same performHotspot/action or panel-render path as the in-CRT controls.
- The host parses the semantic data-game-control value button_n to select the matching ordered scene action. The mapping has been source-reviewed against the engine hotspot IDs.
- sw.js now includes css/game-action-buttons.css in the shell precache.
- The bank is hidden/disabled outside active game mode, on archive subviews, while maintenance is active, and while the artifact is open. Keyboard accessibility comes from native button elements with dynamic accessible labels and visible focus styling; reduced-motion preference removes button transitions.
- No browser/device visual test has yet been performed by Systems. Verify the actual physical placement, text legibility, focus rings, touch response and dynamic label changes in both scenes.

**Game Designer — semantic action contract is implemented in the Web host**

- The original tall selector bank remains archive navigation.
- The additional small bank follows the designer mapping in docs/design/CABINET_FORECOURT_GAME_DESIGN.md §5 and is reproduced in Section 12 below.
- Every action uses an existing engine hotspot or CRT panel. No separate quest/action subsystem, extra conditions or new persisted save fields are needed.
- The designer-owned implementation-status paragraph in the design document still says the buttons are not present in index.html. That text is now outdated after Web commits 804ec3f, ce652be, d96e439, 3f1a582 and 583ea69; Game Designer should update the status to match the integrated source.

**Sound Designer — shared audio ownership retained**

- The engine only emits state/action events. It does not instantiate playback, set mute preferences or play cues.
- The host uses the existing window.JIHANKI_AUDIO owner. The soundscape remains outside Systems engine ownership.

**QA Engineer — final action-bank acceptance needs a test/guide correction**

- The owner playtest guide still tells testers the eight-button bank is not implemented and to use in-CRT alternatives only. That is stale; the controls now exist in index.html, css/game-action-buttons.css and js/game/cabinet-host.mjs.
- tests/game-action-bank-handoff.test.mjs still tests for an absent runtime and expects an outdated designer sentence. Latest QA baseline #86 fails that assertion. Replace the "not yet implemented" assertions with runtime checks for the eight accessible elements, coordinates, scene-dependent labels, data-game-control parsing, hotspot/panel dispatch and inert behaviour outside game mode.
- tests/cabinet-layout-reference.test.mjs still contains an obsolete assertion about the old id="button_1" name. The current markup deliberately uses game-action-1 IDs and button_1 data-game-control values to avoid reusing archive selector IDs; update the test to validate this distinction.
- Keep source-level automation distinct from real-browser, device, screen-reader and unfamiliar-player testing.

## 10. Systems-owned verification

The Systems-owned unit suites are:

- \`tests/game-engine-core.test.mjs\`
- \`tests/game-engine-save.test.mjs\`

They exercise deterministic action and quest progression, object use/collection, the public engine API, CRT snapshot data, HOME return, subscription events, validation, versioned persistence, migration, recovery, future-version protection, import/export, volatile-storage fallback and game-only reset.

These are engine/unit checks. They do not certify that the Web Developer has completed the actual cabinet/CRT integration, that physical controls are wired correctly, or that the application has been visually verified in a browser.

## 11. Final verification checkpoint — 1 December 2026

**Latest inspected shared branch:** game-design  
**Latest inspected HEAD:** 583ea695e85b217f392044628f025506e2521b76  
**Latest inspected commit message:** web: keep game-action hit areas at measured outer dimensions

### Systems implementation and integration review

The Systems-owned engine, state, conditions, save modules, schemas and unit tests are unchanged. The current Web host still uses the Systems public API:

    const engine = window.JIHANKI_GAME_ENGINE.create({
      world,
      objects: world.objects,
      quests: world.quests
    });

The new physical controls reuse the existing engine API. The scene-specific hotspot actions map to the same action IDs as the corresponding in-CRT hotspots; STATUS, POCKET and NOTEBOOK map to the host-owned CRT panels. No Systems code change or new save field is required.

Source review confirmed:

- Forecourt: FACE → cabinet-face; PHOTO → photo-two; LISTEN → forecourt-hum; SEAM → service-seam; WAIT → forecourt-wait; STATUS/POCKET/NOTEBOOK → matching CRT panels.
- Return Channel: RELAY → relay-plate; PIPE → return-pipe; USE SLIP → slip-slot; COOLING → cooling-switch; COMPARE → three-cut-marks; WAIT → channel-wait; POCKET/NOTEBOOK → matching CRT panels.
- The host dispatch parses data-game-control="button_n" into the correct one-based action slot.
- The engine hotspot IDs already exist in data/game/world.json. Object/quest logic remains owned by the engine; the controls are only alternate input routes.

### CI evidence

- Archive validator run #1294 / run ID 46684740399, latest inspected HEAD 583ea695e85b217f392044628f025506e2521b76: **success**. This includes the interface hierarchy/shell geometry check and confirms the new game-action stylesheet is included in the service-worker shell cache.
- QA baseline run #86 / run ID 46684608688, commit 3f1a58299d56e65f538305f6ccbba201a67c1d4d: **failure**. It reports 81 passing tests and one failing test in tests/game-action-bank-handoff.test.mjs: the assertion "the Game Designer must keep the incomplete runtime status explicit" no longer matches the design text after runtime integration. This is a stale QA expectation, not an engine/action failure. The current QA test also contains other "not present in runtime" assertions and needs a proper positive integration test.
- Earlier baseline run #79 / run ID 46683660764 and archive validator #1280 / run ID 46683703470 passed before the physical button bank was landed; they are historical, not substitutes for the latest action-bank checks.
- The latest QA run has not yet demonstrated a complete successful suite after the action bank was integrated.

### Verification boundary

Systems unit suites:

- tests/game-engine-core.test.mjs
- tests/game-engine-save.test.mjs

The successful archive validator verifies source-level structure, CSS shell cache and world/schema consistency. It does not prove actual pointer/touch behaviour, rendering, readable button legends at every scale, focus/reader announcements or a complete player session. No local repository checkout or local git status is available through the GitHub connector. No browser automation, screenshot capture, physical device test, screen-reader session, audible playback audition or unfamiliar-player playtest was performed by Systems.

## 12. Supplied cabinet layout and integrated eight-button bank

The branch contains the owner-supplied css/layout/jihanki_layout.css (blob 71789b31e1e77802d626316cdd45ef4da0b35472). It remains a Figma-style measurement export, not a directly loadable stylesheet: declarations are not enclosed in selector/rule blocks and the image URL is the placeholder url(.png). The live Web implementation correctly translates the geometry into css/game-action-buttons.css; do not link the raw export as executable CSS or replace assets/jihanki_main.png.

The source coordinate system is the original 904 × 1656 #viewport. The existing inline index.html --scale calculation scales that single canvas; the new controls inherit that transform and do not create another coordinate system.

Key measurements:

- Cabinet artwork: 899 × 1646 at x=3, y=8.
- CRT: 549.18 × 431.25 at x=176.91, y=134.87.
- Existing tall archive selector slots: eight areas approximately 143.13 × 246.5, across two rows; keep paired with VIDEO/PHOTO/UTAU/DOCS/MUSIC/SOUND/NOTES/PERF.
- Slot lamps: eight indicators in two rows, each approximately 66 × 11/12.
- Additional game-action controls: eight hit areas, each 62.76 × 60.24, at x=126/282/437/593 and y=883/1213.
- COIN: 62.76 × 60.24 at x=776.12, y=774.88.
- HOME: 114.8 × 73.57 at x=750.1, y=1234.22.
- MEMORY / PICK UP: 553.15 × 172.3 at x=174.92, y=1354.35.

The live styles use IDs game-action-1 through game-action-8 and data-game-control values button_1 through button_8. This keeps the new game-action IDs separate from the original archive selector IDs and avoids reusing generic layout labels as DOM IDs. css/game-action-buttons.css uses box-sizing:border-box so the outer interactive rectangles remain the measured 62.76 × 60.24 px.

The current host mapping is:

| Button   | Forecourt                           | Return Channel               |
| -------- | ----------------------------------- | ---------------------------- |
| button_1 | FACE / inspect cabinet-face         | RELAY / inspect relay-plate  |
| button_2 | PHOTO / open photo-02 via photo-two | PIPE / listen at return-pipe |
| button_3 | LISTEN / forecourt-hum              | USE SLIP / use slip-slot     |
| button_4 | SEAM / enter service-seam           | COOLING / cooling-switch     |
| button_5 | WAIT / forecourt-wait               | COMPARE / three-cut-marks    |
| button_6 | STATUS panel                        | WAIT / channel-wait          |
| button_7 | POCKET panel                        | POCKET panel                 |
| button_8 | NOTEBOOK panel                      | NOTEBOOK panel               |

The engine API supports each hotspot action through performAction(actionId). The CRT host handles record viewer navigation and panel rendering. This does not create additional quest conditions or duplicate rewards. The original archive selector bank, COIN, HOME and MEMORY / PICK UP retain their separate roles.

## 13. Final Systems handoff

### Role and status

**Systems Engineer — READY FOR OWNER TESTING.** The engine, state, save/load and action API are integrated with both the CRT hotspot route and the new physical eight-button route. Systems-owned CI and engine coverage are passing; the remaining current baseline failure is in QA's stale handoff assertion.

### Repository state

- Branch: game-design
- Latest inspected HEAD: 583ea695e85b217f392044628f025506e2521b76
- Latest Systems commit: 42db985207ade2c3e288e8228e0cb1d2d897e9fe
- This update is the only Systems-owned file change in this final review; its resulting SHA is recorded in the completion message.

### Work completed

- Reconciled Systems API and CRT host action dispatch for the new button bank.
- Confirmed every mapped hotspot ID exists in the current world and is supported by the engine.
- Updated the Systems handoff with current machine ownership, exact button coordinates, semantic action mapping, service-worker CSS cache status and latest CI evidence.
- No other role-owned runtime, tests or guide files were modified.

### Defects and remaining dependencies

- **P0:** none found in Systems engine/API or latest archive validator.
- **P1 — QA Engineer:** latest baseline fails one stale assertion in tests/game-action-bank-handoff.test.mjs; revise this to positively verify runtime integration. Update tests/cabinet-layout-reference.test.mjs so its name/assertions reflect actual controls, and correct docs/qa/CABINET_FORECOURT_PLAYTEST_GUIDE.md which still says the bank is not implemented.
- **P1 — Game Designer:** update the implementation-status statement in docs/design/CABINET_FORECOURT_GAME_DESIGN.md; it still says the new controls are not present in index.html.
- **P2 — owner/browser review:** visually verify exact physical button placement and text legibility at desktop and mobile scales, keyboard focus, touch target response, reduced motion and screen-reader labels. Source/CI checks are not a substitute.

### Owner playtest attention

Start only from canonical index.html. Enter via PHOTO → canonical photo-02 → FOLLOW RETURN TRACE. In Forecourt, verify the eight new game-action controls show FACE, PHOTO, LISTEN, SEAM, WAIT, STATUS, POCKET and NOTEBOOK. Enter Return Channel and verify RELAY, PIPE, USE SLIP, COOLING, COMPARE, WAIT, POCKET and NOTEBOOK. Confirm each maps to the same interaction as its CRT hotspot/panel; the PHOTO action opens canonical photo-02; the optional use/cooling/compare actions respect engine conditions; buttons hide/disable on archive views, artifact open, maintenance and outside game mode. Check original selectors, COIN, HOME and MEMORY / PICK UP remain machine-owned and unaltered. Reload and verify game save isolation from archive collections and receipts.

### Final recommendation

The Systems contribution is **READY FOR OWNER TESTING**. The new physical button bank now exists in the Web source and uses existing Systems actions. The current project still needs QA to replace stale absence assertions and the owner to perform real-browser/device/manual playtesting. Overall release acceptance remains with the project owner.

## 11. Owner correction — HOME lifecycle and existing machine windows (1 December 2026)

The game engine's returnToStart() returns to the engine's starting scene; it is not the physical cabinet HOME action.

When physical HOME is pressed during game mode, the Web host must call the existing machine-owned window.JIHANKI_MACHINE.exitGameMode(). On success, it synchronises its host flags, hides/disables the game-action bank and lets the original machine showHome() render the normal JIHANKI home. The game save must remain intact. Re-entry through FOLLOW RETURN TRACE resumes saved game progress. BACK TO TRACE remains a distinct in-mode return after archive browsing.

The existing #artifact dialog remains the only large machine window. The public JIHANKI_MACHINE.openGameDialog() / closeGameDialog() adapter provides a game-mode entry into that machine-owned window while keeping currentView="game" and the underlying CRT content intact. The Web host now consumes this adapter for full Pocket object details, complete game Field Notebook history and Save Tools. Concise previews/status remain in the CRT; long-form content uses the existing artifact window. Map, Collection, Search, Sound Lab, Chronology, Archaeology and archive media continue reusing their existing modules. Do not implement duplicate game-only versions.

This is the latest owner correction and supersedes earlier statements in this handoff that physical HOME calls engine.returnToStart(). See [JH-UI-001](owner-correction-briefs/JH-UI-001_MACHINE_MODE_CRT_AND_CONTROL_INTEGRATION.md).

## Owner-correction briefs — current owner decisions and verification

Before using this document as the basis for a new task, implementation, design revision or QA pass, read the [Owner-Correction Briefs index](../implementation/owner-correction-briefs/README.md) and inspect every relevant brief. These briefs collect explicit owner findings from review of the integrated application, including bugs, incorrect UI/design, confusing interactions and implementation suggestions. A relevant brief supersedes conflicting older instructions or assumptions in this document. Record related brief/item IDs in the task and handoff. Track resolution in the original brief; mark an item SOLVED only after the requested change is actually implemented and verified at an exact commit SHA. For UI/interaction changes, include representative real-browser/device evidence. Do not mark a defect solved from documentation edits or automated tests alone.
