# JIHANKI — Cabinet Forecourt Game Design

**Role:** Game Designer  
**Status:** Owner correction applied to scene content and physical-control semantics  
**Branch:** `docs/art-game-direction-and-milestones`  
**Scope:** Scene, object, quest and machine-control design; host rendering remains Web Developer-owned


## 1. Binding design decision

**JIHANKI itself is the game. The original vending machine is the world and the only player-facing host.**

The existing `index.html` application is the canonical environment. The original cabinet remains visible as the persistent frame. All game-world scenes are content states rendered inside the existing CRT, currently `#screen-content`. They are not browser pages, external rooms, separate applications, full-page shells or destinations reached through a launcher.

The existing physical machine controls remain the player's vocabulary. The eight selectors keep their original archive-category identities and behaviour during game mode. They continue to open VIDEO, PHOTO, UTAU, DOCS, MUSIC, SOUND, NOTES and PERFORMANCE material inside the same cabinet display. In-CRT game hotspots provide scene-specific actions; they do not repurpose the physical selector bank.

COIN remains the machine's original credit input. HOME is the game's safe return to the stable Forecourt CRT state. MEMORY / PICK UP remains the physical transfer point and can retrieve a game object only when a Carbon Slip delivery is explicitly pending and no archive transaction or maintenance action has priority.

Separate engine modules, scene data, quest logic, inventory and game save keys are allowed. They are internal implementation boundaries, not player-facing applications.

The standalone interpretation is superseded. `game.html` is not an approved playable destination. A separate `.game-shell`, duplicate game navigation, iframe or link away from JIHANKI is not permitted. The Web Developer owns presentation and host-control integration; this document defines the player experience and authored content contract.

## 2. The physical cabinet and actual geometry

The source layout inspected in `index.html`, `css/machine-shell.css` and `css/machine-screen.css` defines a 904 × 1656 machine coordinate canvas. The original artwork `#machine-image` is 899 × 1646, positioned inside `#jihanki` at x=3, y=8.

| Surface | Position and size in machine coordinates | Design consequence |
|---|---|---|
| CRT `#screen` | x=176.91, y=134.87; 549.18 × 431.25 | The renderer mounts inside `#screen-content`. Scene coordinates are relative to this CRT content rectangle only. |
| Selector row 1 | y=630.5; x=80.44 / 239.44 / 398.44 / 557.44; each 143.13 × 246.5 | Keep the original four physical selector hit areas. |
| Selector row 2 | y=951.5; x=81.44 / 240.44 / 399.44 / 558.44; each 143.13 × 246.5 | Keep the original four physical selector hit areas. |
| COIN `#coin-button` | x=776.12, y=774.88; 62.76 × 60.24 | Archive-credit input in ordinary mode; no game currency or progression gate. |
| HOME `#home-button` | x=750.1, y=1234.22; 114.8 × 73.57 | In active game mode, return to the stable Forecourt CRT state and preserve progress. Outside game mode, preserve the original machine HOME behaviour. |
| MEMORY / PICK UP `#memory-button` | x=174.92, y=1354.35; 553.15 × 172.3 | Physical game-object transfer while the Carbon Slip is pending; otherwise original archive pickup behaviour. |

These are source-layout measurements, not a proposal to move or resize anything. Do not place game hotspots on the whole-cabinet canvas or the browser viewport. The CRT is the changing world display; the artwork, outer body and real controls stay outside it and remain recognizable.


## 3. Entry and return: a contextual archive action

There is no separate game homepage, launch screen or generic machine-home launch action.

1. The visitor opens JIHANKI and sees the original vending machine and its ordinary archive/home CRT.
2. They use the existing **PHOTO** selector.
3. They browse the canonical photograph record `photo-02`, “A single machine under shelter”.
4. The existing record viewer offers the contextual action **FOLLOW RETURN TRACE**.
5. Selecting it changes only the CRT content to the saved `cabinet-forecourt` scene. The cabinet, artwork, controls and surrounding application remain in place.

FOLLOW RETURN TRACE is a contextual action on the canonical documentary record, not a link, route, iframe, modal game embed or replacement shell. It does not use browser navigation.

The game engine retains its own scene and save. The entry action resumes the saved game state where supported, or starts at `cabinet-forecourt` on a first visit. Pressing physical HOME while game mode is active calls the engine's `returnToStart()`: it returns the CRT to `cabinet-forecourt`, keeps the machine in game mode and preserves inventory, notebook entries, quest progress, flags and visited-scene history. The visitor remains inside the same JIHANKI application.

The original HOME handler remains unchanged when game mode is not active. No game-mode HOME action clears the save, returns to another application, reloads the page or navigates away.

Truth layers remain explicit: `photo-02` is documentary and canonical; Cabinet Forecourt, Return Channel, Carbon Slip and The Three Marks are fictional; visitor-authored impressions are interpretive. The photograph is an archive anchor, not evidence that the real photographed machine contained the fictional mechanism.


## 4. Machine and CRT state model

The cabinet is one persistent application. The CRT's current contents can change without replacing the cabinet or taking the visitor out of JIHANKI.

| Machine/display state | CRT presentation | Expected behaviour |
|---|---|---|
| Ordinary machine home | Existing JIHANKI home/archive screen | Original archive selectors, COIN, HOME, pickup, receipts, collections and service behaviour. The canonical PHOTO record is the entry route to the fictional trace. |
| Cabinet Forecourt | Forecourt Signal / surface trace | Game hotspots and Pocket/Notebook/Status actions are rendered in the CRT. The physical selector bank still opens its original archive categories. |
| Return Channel | Internal service diagram / operation view | In-screen hotspots inspect the relay, listen to the pipe, seat the slip, operate the optional relay, compare and wait. Physical selectors still open archive categories. |
| Archive category opened during game mode | Existing archive category content in the same CRT | Preserve the engine's current scene/save as return context. The host supplies BACK TO TRACE to restore the same game scene. |
| Canonical archive record opened during game mode | Existing record viewer / media inside the same cabinet | Preserve the game scene and return context. The contextual archive action can return to the trace. |
| Game Pocket | Game-local inventory panel inside the CRT | Shows game objects; it does not call or replace the canonical archive collection. |
| Game Field Notebook | Game-local discoveries inside the CRT, accessible as a distinct entry from NOTES | Separate from the canonical Notes archive and purchase receipts. |
| Maintenance / service | Existing hidden maintenance terminal | Preserve its current access sequence and behaviour. It is optional, not a quest prerequisite. |

The game renderer changes only the CRT content surface. The cabinet artwork, eight physical selectors, COIN, HOME and MEMORY / PICK UP remain the host controls. The existing archive continues to operate inside the same CRT. When an archive category temporarily occupies the display during game mode, a clear **BACK TO TRACE** action restores the scene that was active before the category was opened. This does not reset or advance quest state.

Game state remains separate from archive state: opening an archive category or record does not collect a game object, complete a quest, alter a credit balance, create a receipt or modify canonical archive collections.


## 5. The eight existing selectors: binding table

The physical selector bank retains its original labels, IDs, categories, hit areas and machine-owned event handlers in both ordinary archive mode and game mode. The game adapter does not relabel the buttons, replace their categories with puzzle verbs or intercept their clicks.

| Existing selector | Original label | Existing category | Function while the game is active |
|---|---|---|---|
| `#video` | VIDEO | `video` | Opens the canonical video archive in the same CRT. The current game scene remains the return context. |
| `#photo` | PHOTO | `photo` | Opens the canonical photo archive in the same CRT. Opening `photo-02` exposes FOLLOW RETURN TRACE in its record viewer. |
| `#note` | UTAU | `utau` | Opens the existing UTAU and vocal-work archive. |
| `#yokai` | DOCS | `text` | Opens the existing documents and text archive. |
| `#music` | MUSIC | `music` | Opens the existing music archive. |
| `#sound` | SOUND | `sound` | Opens the existing sound archive/listening material through the shared machine audio owner. |
| `#text` | NOTES | `text-index` | Opens the canonical Notes archive. The host may add a separately labelled GAME FIELD NOTEBOOK action here; game entries remain a separate state domain. |
| `#other` | PERFORMANCE | `performance` | Opens the existing performance archive. |

The selector bank remains machine navigation, not a second game controller. Scene-specific actions such as inspect, listen, use, operate, compare, enter and wait are exposed as labelled hotspots within the CRT content. They do not overwrite the physical selector controls.

When a selector opens an archive category while game mode is active, the host keeps the engine's scene/save intact and provides **BACK TO TRACE** in the same CRT. Returning restores the exact scene context. Opening a category or record must not silently trigger a quest action or mutate game inventory.

When game mode is not active, the original selector mapping and category behaviour remain unchanged.


## 6. COIN, HOME and MEMORY / PICK UP

### COIN — the original credit control

The original `#coin-button` and its machine-owned accepted-credit handler remain in force during game mode. The game host does not intercept or replace COIN. An inserted credit remains an archive credit under the existing machine transaction model.

COIN is not game currency, a quest key, an access token, a paywall, a randomizer or a progression gate. Cabinet Forecourt has no coin condition. Game progress, object pickup and notebook entries never consume credits, reserve a credit, alter catalogue stock or create a purchase receipt. A visitor can add a credit while viewing the trace, but that credit can only be used by the original archive purchase system.

### HOME — return to the stable Forecourt CRT state

While game mode is active, the existing physical HOME control calls the Systems API `engine.returnToStart()`. It returns the CRT to `cabinet-forecourt` from any game scene or active in-machine subview, keeps game mode active, and preserves inventory, notebook entries, quest progress, flags and visited-scene history.

HOME is not a reset and is not an exit from the game application. It does not navigate, reload the page, clear the save, erase the Carbon Slip or return the visitor to a different application. Outside game mode, the original machine HOME behaviour remains unchanged.

The in-CRT `channel-return` hotspot is a local scene transition from Return Channel to Forecourt. It also preserves progress. The physical HOME button remains the reliable global return.

### MEMORY / PICK UP — physical transfer with transaction priority

The existing `#memory-button` is the physical transfer point. The game object is collected only when all of these conditions hold: the game mode and game CRT view are active; the current scene is `cabinet-forecourt`; the Carbon Slip is not already in the game inventory; the authored `pickup-tray` hotspot is present; no maintenance/service gesture is active; and no archive purchase transaction is pending.

When those guards are satisfied, the visitor presses the physical MEMORY / PICK UP control and the host dispatches `engine.performAction("pickup-tray")`. The CRT hotspot itself only tells the visitor that the slip is waiting and may focus the physical control; clicking the hotspot does not collect the object.

If an archive purchase is pending, its existing transaction/dispense must take priority and complete through the original machine handler. The game delivery remains pending until that transaction is complete. If the visitor has opened an archive category/record, or maintenance is active, the game host yields to the original archive/service control behaviour. Do not consume a physical pickup event before determining which machine subsystem owns the pending action.

A game pickup is not an archive transaction:
- no credit is spent, reserved or refunded;
- no catalogue stock is decremented;
- no archive purchase/dispense state or transaction receipt is created;
- nothing is added to `JIHANKI_COLLECTION` or the canonical archive;
- the Carbon Slip is stored only in the Systems-owned game save.

The first accepted Carbon Slip collection may use the existing shared-audio `takeOff` + `pickupClose` sequence once. It must not use the `ticket` cue, which is reserved for a real archive purchase. Avoid duplicate button feedback. The original MEMORY / PICK UP long-hold/service gesture must remain available; never block or repurpose its `pointerdown` path.

## 7. Cabinet Forecourt: scene states inside the CRT

The original scene IDs remain stable to protect saves and agent integrations.

### `cabinet-forecourt` — surface trace

This is the first game-world display state inside the CRT. It presents a restrained roadside signal, a documentary archive connection, the pending game object and a route into the Return Channel.

It is not a second picture of the vending machine and not an outdoor walking simulator. The physical JIHANKI cabinet is already the outer world and must not be duplicated inside the CRT. The world data uses `environment: "crt-forecourt"` to identify the in-CRT display state.

### `machine-interior` — internal service view

This is a compact CRT diagram or diagnostic view of the machine's internal geography. Present the relay plate, return pipe and paper slot as parts of the same mechanism. It is not a separately navigable room website, a first-person world, a full-viewport illustration or another application shell.

The world data uses `environment: "crt-return-channel"`. A scene transition changes the current game scene and CRT content only.

### Hotspot geometry and actions

The `position.x` and `position.y` values in `data/game/world.json` are percentages relative to `#screen-content`, not the 904 × 1656 whole-cabinet canvas and not the browser viewport. Keep scene title, orientation/status, feedback and actionable labels legible within the 549.18 × 431.25 CRT surface.

The existing hotspot and action IDs remain stable:

| Scene / hotspot ID | Meaning | State effect |
|---|---|---|
| Forecourt / `cabinet-face` | Inspect cabinet/display status | Records an inspection in game state. |
| Forecourt / `photo-two` | Open documentary `photo-02` | Opens canonical archive record inside the CRT. |
| Forecourt / `pickup-tray` | Carbon Slip waiting at the physical shutter | Collected only when MEMORY / PICK UP dispatches the action. |
| Forecourt / `forecourt-hum` | Optional Listen interaction | Records the action; written response is available. |
| Forecourt / `service-seam` | Enter internal return path | Changes CRT scene to `machine-interior`. |
| Forecourt / `forecourt-wait` | Pause | No timer, random event or hidden expiry. |
| Return Channel / `relay-plate` | Inspect three marks | Satisfies one optional discovery condition. |
| Return Channel / `return-pipe` | Listen to written pulse clue | Satisfies one optional condition when Listen is selected; playback is not required. |
| Return Channel / `slip-slot` | Seat Carbon Slip beside the marks | Sets `carbon-slip-seated`; optional. |
| Return Channel / `cooling-switch` | Operate cooling relay | Toggles `cooling-relay-on`; optional. |
| Return Channel / `three-cut-marks` | Compare the three traces | Completes the optional discovery when all three conditions are met. |
| Return Channel / `channel-return` | Return to Forecourt | Local CRT transition; progress is preserved. |
| Return Channel / `channel-wait` | Pause by the pipe | No timer or timed gate. |

## 8. Optional discovery — The Three Marks

- **ID:** `quest-three-marks`
- **Truth layer:** fictional
- **Availability:** optional / discoverable after entering the Return Channel
- **Confirmation action:** selector COMPARE / `three-cut-marks`

The existing quest retains three deterministic completion conditions:

1. Retrieve `obj-carbon-slip` using the physical MEMORY / PICK UP control.
2. Inspect `relay-plate`.
3. Select LISTEN at `return-pipe`.

The engine records the third condition as the accepted Listen interaction (`sound-heard`), not proof that a visitor physically heard a cue. The written response describes the three pulses and pause. Muted audio, unavailable speakers, blocked playback or volume level cannot prevent progression.

COMPARE is non-punitive. Before all conditions are met it gives a practical hint; it does not consume the slip, lock the scene or create a fail state. After completion it reports that the pattern is already recorded and does not duplicate the reward.

Seating the paper at `slip-slot`, operating the cooling relay, waiting and ambient playback remain optional. No timer, rapid clicking, random chance, coin insertion or external clock affects the quest.

The object supplies a physical pattern; the relay gives it a second reference; the pipe response adds a readable rhythm. Their comparison is a small act of personal archaeology inside the authored machine-space. It is not a claim about the construction of the real photographed machine.

## 9. Objects, notebook and truth layers

| Material | Truth layer | State domain |
|---|---|---|
| `photo-02` — “A single machine under shelter” | Documentary | Canonical archive record and source media; referenced by stable ID only. |
| Cabinet Forecourt and Return Channel | Fictional | CRT scene definitions and separate game save. |
| Carbon Slip | Fictional | Game inventory; retrieved through physical pickup. |
| Return-Channel Rubbing | Fictional | Game reward/inventory and discovery note; not a purchase receipt or archive collection item. |
| The Three Marks | Fictional | Optional quest state in the game engine. |
| Visitor-authored field impression | Interpretive | Browser-local game notebook; never merged into the shared archive. |

The Systems engine adds `completionText` to its game-local notebook as a `discovery` note with the quest's truth layer. The Return-Channel Rubbing is a separate game inventory reward. The NOTES selector must preserve the canonical Notes archive in ordinary archive mode and expose the game Field Notebook as a separate panel in game mode.

The game notebook is not the purchase-receipt printer. A receipt is created only by the original accepted archive transaction. Do not issue a receipt code, transaction event or archive collection entry for a fictional discovery.

Satyam 1 remains outside this vertical slice. Do not substitute it for `photo-02` or merge its documentary trace into the fictional Return Channel.

## 10. Shared machine sound and mute

There is one sound owner: the original application's `window.JIHANKI_AUDIO` in `js/audio.js`. Do not create a game-only audio context, ambient player, mute button or preference.

| CRT / machine state | Existing profile |
|---|---|
| Stable Cabinet Forecourt and HOME return | `idle` |
| Return Channel / internal service view | `service` |
| Close inspection or archive record reading | `reading` |
| Ordinary archive categories | `browsing` |
| Game Pocket / Field Notebook | `collection` |

Follow the Sound Designer's event mapping: `scene-entered` changes profile without a transition sting or loop restart; `machine-home` restores `idle`; `sound-heard` displays the written response but starts no new field recording; quest completion and bookkeeping remain silent by default. The host control owns tactile button/HOME cues, so engine subscription must not play them twice.

Carbon Slip retrieval may play the existing `takeOff` + `pickupClose` sequence once on the accepted `obj-carbon-slip` collection event, excluding quest-reward collections. Do not use `ticket`; that cue is reserved for an actual archive dispense. All sound stays optional and mute-safe.

## 11. Accessibility and pacing

- Keep all eight physical selector hit areas in their existing locations. State-specific labels must remain visible on the CRT and accessible through button labels.
- Every scene action has a legible, keyboard- and touch-accessible control. Pointer, touch and keyboard activation must dispatch the same authored action.
- Panels must provide a clear BACK route and restore the scene without losing focus context.
- Do not hijack keyboard or browser controls outside the active CRT interaction context.
- The Return Channel pulse clue is fully described in text.
- Reduced motion must preserve scene information, selector behaviour and focus positions.
- No clue depends on colour alone, audio alone, a timing window, random chance or pixel-perfect pointer placement.
- Waiting is a pause, not a gate.
- Storage failures must be reported honestly; do not imply account sync or server persistence.

**Pacing target:** approximately 5–10 minutes for an unfamiliar first visit, paced by observation rather than waiting. This is unmeasured. Do not add mandatory delays or repetitive actions to force a duration.

## 12. Role handoffs


### Web Developer — player-facing host and control binding

1. Keep `index.html` as the sole player-facing application and mount all game-world content inside `#screen-content`.
2. Keep the original cabinet artwork, eight physical selectors, COIN, HOME and MEMORY / PICK UP present.
3. Preserve all eight original selector labels and category handlers in game mode. Do not relabel the selectors, intercept their click events or substitute scene verbs for archive categories.
4. Keep entry contextual: PHOTO → canonical `photo-02` record → **FOLLOW RETURN TRACE**. Do not add a generic game-launch control to machine home.
5. When an archive category/record temporarily occupies the CRT, preserve the active game scene and expose **BACK TO TRACE** in the same application.
6. In the NOTES category, expose GAME FIELD NOTEBOOK as a distinct game-local panel without replacing canonical Notes.
7. Keep the original COIN handler untouched; credits remain archive-only.
8. Route physical HOME through `engine.returnToStart()` while game mode is active; keep game mode/save intact and show `cabinet-forecourt`.
9. For game pickup, verify game view, Forecourt scene, Carbon Slip not already held, authored `pickup-tray` action present, no maintenance gesture and no pending archive transaction before consuming the physical click.
10. If `JIHANKI_MACHINE.getState().purchasePending` (or equivalent pending transaction status) is true, allow the original archive transaction/dispense handler to complete rather than swallowing the click. Only after that transaction is no longer pending may the game delivery be collected.
11. Do not intercept MEMORY / PICK UP `pointerdown`; preserve the original maintenance/service long-hold.
12. Keep game pickup separate from archive `dispense()`, stock, credits, receipt and `JIHANKI_COLLECTION`.
13. Keep one shared `window.JIHANKI_AUDIO`; never add a game-only audio player or mute setting.

### Systems Engineer — game-state API

1. Preserve the public engine API and stable scene/object/quest/action IDs.
2. Keep game inventory, notebook, quest state and save keys isolated from credits, archive collection, receipts, stock and machine view state.
3. Keep `pickup-tray` dispatchable through `performAction("pickup-tray")`; repeated calls must not duplicate the object.
4. Ensure the engine can return to `cabinet-forecourt` without resetting progress.
5. Clarify in the integration handoff how the host exits game mode at Forecourt after the first HOME has returned from an internal scene.

### Sound Designer — one shared audio owner

1. Preserve the original `JIHANKI_AUDIO` owner and mute preference.
2. Map Forecourt/internal/reading/archive/notebook states to existing profiles only.
3. Carbon Slip pickup uses the agreed pickup-only sequence, without a ticket cue.
4. Prevent duplicate cues when the physical host control has already emitted feedback.

### QA Engineer — independent architecture and control verification

1. Treat any separate playable page, iframe or full-page game shell as P0.
2. Verify the original cabinet remains present through every CRT scene and panel.
3. Test all eight original archive selectors, in-CRT hotspots, ordinary archive restoration, Pocket, Notebook, COIN, HOME and physical pickup.
4. Verify Carbon Slip retrieval leaves credits, stock, purchase receipts and canonical collections unchanged.
5. Verify ordinary archive dispensing retains its original purchase/receipt sequence.
6. Verify both HOME stages preserve progress and leave the visitor inside the same application.
7. Verify muted Listen progression, maintenance access, keyboard, touch, focus and reduced motion.

## 13. Content acceptance checklist

- [x] The original scene IDs remain stable and are defined as CRT content states.
- [x] Scene data no longer asks for a duplicate full-height cabinet image.
- [x] The eight physical selectors keep their original archive labels, categories and handlers in game mode; scene-specific actions remain in-CRT hotspots.
- [x] COIN has no game-currency or progression role.
- [x] HOME returns to the Forecourt CRT state while preserving the game save and progress.
- [x] MEMORY / PICK UP is the actual Carbon Slip transfer control, separate from archive purchase/receipt logic.
- [x] Documentary, fictional and interpretive material remain distinct.
- [x] The optional Three Marks quest retains its three deterministic conditions and written Listen equivalent.
- [x] The game Field Notebook/reward remain distinct from purchase receipts and canonical archive collections.
- [ ] Web host integration and control wiring are verified in a real browser.
- [ ] QA confirms the cabinet remains present throughout the complete loop.
- [ ] An unfamiliar-player session verifies discoverability and the 5–10-minute pacing target.

**Design handoff:** This document defines player experience and control semantics. It does not certify browser/device acceptance or a successful unfamiliar-player session.
