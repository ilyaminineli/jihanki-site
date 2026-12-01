# JIHANKI — Game Engine / Machine Integration Handoff

**Role:** Systems Engineer  
**Applies to:** machine-hosted Cabinet Forecourt integration  
**Canonical player-facing host:** \`index.html\`  
**CRT content host:** \`#screen-content\`  
**Status:** Systems API contract implemented; host integration remains Web Developer-owned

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

The current eight physical selector elements are \`.product[data-category]\`. The physical coin, HOME and pickup elements are \`#coin-button\`, \`#home-button\` and \`#memory-button\`. Their existing non-game behaviour must remain intact.

The Game Designer owns the context-sensitive semantic mapping from those controls to authored game actions. At the time of this handoff, the design specifies the cabinet/CRT presentation and the pickup/HOME roles, but does not yet provide a complete eight-selector/coin binding table. Do not invent or hard-code missing selector semantics in the engine.

Once the designer's binding table is present, the Web Developer should route the existing controls through the engine using the authored hotspot/action IDs. The engine supports these methods:

- \`performAction(actionId)\` — resolve and execute an authored hotspot action in the current scene;
- \`inspect(hotspotId)\` — record a hotspot inspection;
- \`collect(objectId)\` — add a scene-available game object to the separate game inventory;
- \`useObject(objectId, targetId)\` — use a carried game object on a valid current-scene target;
- \`enterScene(sceneId)\` — move to a scene declared as an exit from the current scene;
- \`returnToStart()\` — physical HOME/return behaviour described below.

For the current authored slice, the pickup control can route to the \`pickup-tray\` collect action. This must update only the game inventory. Do not call \`JIHANKI_COLLECTION.add()\` or issue a purchase receipt for a fictional game object.

The physical coin control must not become a quest-condition shortcut or mutate credits as a side effect of game progress. The Designer must first define its exact in-game action. If a real archive purchase is initiated, that remains under the existing transaction lifecycle.

## 5. Machine view state vs. game scene state

These are intentionally separate:

- \`JIHANKI_INTERACTION\` owns the machine's top-level view/overlay and transaction state.
- \`JIHANKI_GAME_ENGINE\` owns the current game scene, visits, hotspot interactions, objects, quest progression, notebook entries and game save.
- \`machineDisplay.sceneId\` is the current CRT scene derived from the engine snapshot.

The Web Developer's minimal machine-model integration is to add a top-level \`game\` view and explicit enter/exit-game-mode transitions to \`js/interaction-model.js\`. Do not place game inventory, quest flags, visited scenes or scene progression inside the cabinet purchase/transaction state.

Recommended transition semantics:

- \`ENTER_GAME_MODE\`: switch the top-level machine view to \`game\`, close any machine overlay and clear the current archive selection. Reject entry while a real archive purchase is pending rather than silently altering the transaction.
- \`EXIT_GAME_MODE\`: switch from \`game\` to the ordinary machine home/archive view. Do not clear the game save or game progress.
- Scene navigation within game mode: call the engine command; do not create a new machine view for each scene. \`machineDisplay.sceneId\` changes while the top-level machine view remains \`game\`.

These are handoff recommendations, not changes made by the Systems Engineer to the shared machine model.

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

## 9. Open handoffs

**Web Developer — required host work**

- Integrate the engine factory and load order into the existing \`index.html\` application.
- Add machine top-level \`game\` view and enter/exit transitions to \`js/interaction-model.js\`.
- Call the engine from existing \`js/machine.js\` control handlers and render \`machineDisplay\` inside \`#screen-content\`.
- Route HOME to \`returnToStart()\` while the machine is in game view.
- Preserve archive browsing, purchase/receipt transactions, service mode, the physical cabinet shell and all current controls.
- Do not import or navigate to \`game.html\`.

**Game Designer — remaining control data**

- Provide the explicit eight-selector binding table and coin-control semantics by machine state.
- Confirm the physical pickup control maps to the authored \`pickup-tray\` game action.
- Keep the HOME behaviour as a return to the stable Cabinet Forecourt display while game mode is active.

**QA Engineer — new architecture assertions**

- Test \`machineDisplay\` as CRT-derived content rather than a page.
- Verify HOME returns from any game scene even without a declared exit and preserves progress.
- Test that game pickup never mutates archive collection/receipt/credit state.
- Verify archive, service and purchase behaviour is unchanged outside game mode.
- Treat any navigation to \`game.html\` or replacement of the cabinet as P0 failure.

## 10. Systems-owned verification

The Systems-owned unit suites are:

- \`tests/game-engine-core.test.mjs\`
- \`tests/game-engine-save.test.mjs\`

They exercise deterministic action and quest progression, object use/collection, the public engine API, CRT snapshot data, HOME return, subscription events, validation, versioned persistence, migration, recovery, future-version protection, import/export, volatile-storage fallback and game-only reset.

These are engine/unit checks. They do not certify that the Web Developer has completed the actual cabinet/CRT integration, that physical controls are wired correctly, or that the application has been visually verified in a browser.


## 11. Verification checkpoint — 1 December 2026

**Systems implementation commits:**

- \`c8af72c\` — initial public engine API, deterministic condition/state modules, save/recovery manager, JSON schemas and Systems unit tests.
- \`1904f65\` — derived \`machineDisplay\` CRT snapshot and unconditional \`returnToStart()\`; added machine-host integration contract and HOME tests.
- \`1d7085f\` — aligned Systems test coverage with the explicit compare-to-complete quest rule.

**Verified CI on the machine-host correction branch:**

- Archive/reference integrity run [#46671167344](https://github.com/ilyaminineli/jihanki-site/actions/runs/46671167344), commit \`67df9c6\`: **passed**.
- QA baseline run [#46671167244](https://github.com/ilyaminineli/jihanki-site/actions/runs/46671167244), same commit: **62 passed, 5 failed, 2 TODO (69 total)**. All Systems-owned engine and save tests pass in this run. No Systems-owned assertion is among the five failures.

The remaining QA failures belong to the Web Developer's host integration and are now separated into explicit P0 checks:

1. \`index.html\` still provides a launch path to \`game.html\`.
2. \`game.html\` is still a separately playable \`.game-page\` application.
3. \`sw.js\` still precaches the standalone game page and game-only stylesheet.
4. The current entry script still does not mount game rendering into the existing \`#screen-content\` CRT surface.
5. The existing coin control is not yet bound through the integrated machine-host game-mode path.

The two TODOs retained by QA concern the old standalone app's ArrowLeft/ArrowRight focus handling and the renderer not yet loading/exposing the shared engine factory. The Systems factory itself is exposed by the ordered scripts documented in Section 2; Web integration must load those scripts and call it from the machine host.

**Current integration status:** the Systems side of the engine/CRT boundary is ready for the Web Developer to consume. The actual player-facing migration is not complete while the above P0 checks fail. The original cabinet is not yet the host for the playable loop, and no browser-level acceptance is claimed. The Web Developer must complete the host migration before the overall architecture can pass QA.

At the last branch inspection for this checkpoint, branch HEAD was \`b353bef03cd5b37895b5834d5423f55af27e9fc0\`. The QA and Sound commits after \`1d7085f\` were preserved. No Web-owned files, \`js/interaction-model.js\`, \`js/machine.js\`, CSS, \`index.html\`, \`game.html\`, \`sw.js\`, sound handoff or QA-owned files were edited by Systems.
