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

The current application retains eight existing archive selectors in index.html. They are the machine's archive navigation controls, not eight game-action buttons. The approved categories are:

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

The Game Designer's current control contract deliberately keeps these selectors archive-owned in both ordinary and game mode. Opening a category temporarily replaces CRT content, not game state. BACK TO TRACE restores the exact saved scene context. The game engine must not receive selector clicks as puzzle actions, relabel these controls, or copy an archive navigation action into quest state.

Other physical controls:

- COIN (#coin-button) remains the original machine-owned archive credit input. It is not game currency, does not unlock quest conditions, and is not intercepted by the game engine.
- HOME (#home-button), while the machine is in game mode, calls engine.returnToStart(). The engine moves to world.startingSceneId (currently cabinet-forecourt) and preserves inventory, flags, quest state, notebook entries and visited-scene history.
- MEMORY / PICK UP (#memory-button), in Forecourt, dispatches engine.performAction("pickup-tray") only after the host confirms that the Carbon Slip is the pending game delivery and archive purchase/maintenance handling does not own the event. In Return Channel it opens the game-local POCKET panel. Existing archive dispense, pending purchases and maintenance retain priority.

The engine supports the authored in-CRT actions through current-scene hotspot IDs: performAction(actionId), inspect(hotspotId), collect(objectId), useObject(objectId, targetId), enterScene(sceneId), and returnToStart(). It does not own the cabinet selector bank, COIN, machine transaction lifecycle or maintenance gestures. Do not call JIHANKI_COLLECTION.add() or create a purchase receipt for the fictional Carbon Slip or Return-Channel Rubbing.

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

**Web Developer — integration present in the latest inspected source**

- index.html loads the engine scripts in the required dependency order, then js/game/cabinet-host.mjs.
- The host creates the engine from the single designer-owned data/game/world.json source and renders the derived snapshot inside #screen-content.
- The machine view has explicit game-mode transitions; original selector and COIN handlers remain machine-owned.
- HOME returns to the starting Forecourt through returnToStart(); pickup arbitration calls the authored pickup-tray action only when appropriate.
- The host reuses the shared window.JIHANKI_AUDIO owner.
- Remaining Web-side verification is a real browser/device pass for CRT fit, touch targets, keyboard/focus, accessibility, audio playback, narrow viewports and service-worker/reload behaviour.

**Game Designer — current control semantics are present**

- The eight existing archive selectors, their IDs, labels and categories are specified in docs/CABINET_FORECOURT_GAME_DESIGN.md and data/game/world.json orientation text.
- They deliberately remain archive navigation in game mode. They are not a new eight-button game controller.
- COIN remains archive-credit-only; HOME returns to stable Forecourt; MEMORY / PICK UP arbitrates the Carbon Slip and game Pocket.
- Stable scene, hotspot, object and quest IDs are retained. Systems must not add separate content copies or invent more control bindings.

**Sound Designer — shared audio ownership retained**

- The engine only emits state/action events. It does not instantiate playback, set mute preferences or play cues.
- The host uses the existing window.JIHANKI_AUDIO owner. The soundscape remains outside Systems engine ownership.

**QA Engineer — current automated integration checks are green**

- The latest QA baseline and archive validator are recorded in Section 11.
- The QA handoff still distinguishes source/automated verification from a real-browser, physical-device or unfamiliar-player test.

## 10. Systems-owned verification

The Systems-owned unit suites are:

- \`tests/game-engine-core.test.mjs\`
- \`tests/game-engine-save.test.mjs\`

They exercise deterministic action and quest progression, object use/collection, the public engine API, CRT snapshot data, HOME return, subscription events, validation, versioned persistence, migration, recovery, future-version protection, import/export, volatile-storage fallback and game-only reset.

These are engine/unit checks. They do not certify that the Web Developer has completed the actual cabinet/CRT integration, that physical controls are wired correctly, or that the application has been visually verified in a browser.


## 11. Final verification checkpoint — 1 December 2026

**Latest inspected shared branch:** docs/art-game-direction-and-milestones  
**Latest inspected HEAD before this Systems handoff update:** e4a293a022f2aa852b4a36d645555b191707968b  
**Latest inspected commit message:** design: align forecourt design with integrated cabinet

### Systems implementation

The Systems-owned engine, state, conditions and save modules are present at the latest HEAD. The compare from the previous Systems checkpoint to this HEAD shows no changes to the Systems runtime, schemas or Systems unit tests; the intervening commits were from the coordinated Web, QA, Game Designer and Sound work. The public engine API used by the host remains:

    const engine = window.JIHANKI_GAME_ENGINE.create({
      world,
      objects: world.objects,
      quests: world.quests
    });

The current host loads the engine dependencies in the required order and calls this same API. The engine is now consumed by the in-cabinet host; the previous Section 11 checkpoint describing a missing renderer/standalone-page blocker is historical and superseded.

### CI evidence on the latest inspected HEAD

- QA baseline run #74 / run ID 46680892057, commit e4a293a022f2aa852b4a36d645555b191707968b: **success**. The isolated Browser-state and archive regression tests job completed successfully.
- Archive validator run #1269 / run ID 46680891937, same commit: **success**. JavaScript syntax, Cabinet Forecourt world/game-state validation, interface hierarchy/shell geometry, archive/relationships/local assets and media-manifest steps all completed successfully.
- The preceding published QA report records baseline run #73 as **76 passed, 0 failed, 0 TODO, 0 skipped** at commit 28eba61cffd89e9d4313df6b6b6b0cf7ec5c4e. Run #74 is the later successful run on the current inspected HEAD; its available job result confirms success, but does not expose a per-test count in the job summary.

### Verification boundary

The Systems engine is covered by its own unit suites:

- tests/game-engine-core.test.mjs
- tests/game-engine-save.test.mjs

The whole integration is additionally checked by the current QA baseline and archive validator. These are CI/Node/source-level checks. Neither this Systems pass nor the QA report claims a completed real-browser visual session, physical touch-device test, screen-reader test, audible playback audition or unfamiliar-player playtest.

No local repository checkout or local git status is available through the GitHub connector used for this work. No browser automation, screenshot capture or deployment was performed by Systems. The owner retains independent manual acceptance and release decisions.

## 12. Additional cabinet layout reference — eight separate button hit areas

The latest branch contains the owner-supplied css/layout/jihanki_layout.css (blob 71789b31e1e77802d626316cdd45ef4da0b35472). It is a useful geometric supplement to the original machine layout:

- Cabinet artwork: 899 × 1646, positioned at x=3, y=8 within the existing 904 × 1656 machine coordinate canvas.
- CRT: x=176.91, y=134.87, size 549.18 × 431.25.
- Existing slot/window rectangles: eight areas of approximately 143.13 × 246.5 at the two existing selector rows.
- Additional button_1–button_8 rectangles: each 62.76 × 60.24, at x=126 / 282 / 437 / 593 on y=883 and y=1213.
- Lamps: eight measured 66-pixel strips around the two slot rows.
- COIN, HOME and MEMORY / PICK UP dimensions correspond to the existing cabinet controls.

**Important distinction:** the current eight .product elements in index.html are the archive selectors and occupy the larger slot/window hit areas. The new button_1–button_8 geometry is a separate set of eight smaller physical button rectangles underneath those slots. These eight additional controls do not currently have corresponding DOM elements/IDs or authored behaviour in the canonical application. The new file provides geometry only; it does not define labels, action semantics, product associations, or a game-engine binding table for them.

The file is a measurement/design source rather than a directly loadable stylesheet: its declarations are not enclosed in selector rule blocks. The Web Developer should translate the measurements into the existing scaled #viewport coordinate system if the owner approves these additional controls. The Game Designer/owner must define their actual purpose and labels first. Systems must not map them arbitrarily to the eight archive selectors, COIN, quest actions or engine hotspots.

No Systems runtime change is required for this geometry alone. It is a handoff dependency only if these additional controls are intended to be active in the owner playtest; otherwise, keep them unbound during the frozen Cabinet Forecourt slice.

## 13. Final Systems handoff

### Role and status

**Systems Engineer — READY FOR OWNER TESTING.** The Systems engine/state/save contribution is integrated with the current cabinet host and its latest automated CI checks pass.

### Repository state

- Branch: docs/art-game-direction-and-milestones
- HEAD inspected: e4a293a022f2aa852b4a36d645555b191707968b
- This handoff update is the only Systems-owned final-round file change. Its resulting commit is recorded in the completion message after push.

### Work completed

No new game feature was added in this final round. The existing engine contract was reconciled with the latest host and design implementation. The documentation now describes the actual in-CRT entry, existing selector semantics, HOME, pickup arbitration, persistence boundary, CI evidence and new button geometry handoff.

### Remaining defects and dependencies

- **P0:** none found in the Systems engine/API or latest automated branch checks.
- **P1:** none found in the Systems engine/API or latest automated branch checks.
- **P2 / owner decision:** the eight additional physical button rectangles in jihanki_layout.css are not represented by DOM controls and have no semantic mapping in the approved game data. They should be implemented only after their function is agreed; they are not a Systems engine defect and do not block testing of the currently declared slice unless the owner considers them essential.
- **Browser/device verification:** still outstanding across the integrated application. Owner/QA should test CRT scaling, the additional control geometry if approved, touch, keyboard/focus, responsive layout, screen-reader output and actual audio behaviour.

### Owner playtest attention

Start only from the original index.html cabinet. Enter via PHOTO → canonical photo-02 → FOLLOW RETURN TRACE. Verify the scene remains inside the CRT; all eight original archive selectors continue their existing archive categories; COIN stays archive-only; HOME returns to Forecourt without clearing progress; MEMORY / PICK UP only collects the pending Carbon Slip or opens game Pocket in Return Channel; reload preserves game state without changing archive collection/receipt keys.

### Final recommendation

The Systems part is **READY FOR OWNER TESTING**. This is not a claim that the whole project is release-ready or that visual/device playtesting is complete. The project owner retains final overall acceptance.
