# JIHANKI — Cabinet Forecourt Game Design

**Role:** Game Designer  
**Status:** Owner correction applied to scene content and physical-control semantics  
**Branch:** `docs/art-game-direction-and-milestones`  
**Scope:** Scene, object, quest and machine-control design; host rendering remains Web Developer-owned



## 1. Binding design decision

**JIHANKI itself is the game. The original vending machine is the world and the only player-facing host.**

The existing `index.html` application is the canonical environment. The original cabinet remains visible as the persistent frame. All game-world scenes are content states rendered inside the existing CRT, currently `#screen-content`. They are not browser pages, external rooms, separate applications, full-page shells or destinations reached through a launcher.

The same eight physical selector buttons remain in their original positions. Their labels and functions are contextual machine controls: in ordinary archive mode they retain the archive categories; in Cabinet Forecourt they operate the Forecourt machine state; in Return Channel they operate that internal machine state. The game does not add a second button bank or use an unrelated game controller. Scene actions remain tied to the existing machine's logic and authored spots.

COIN remains the machine's original credit input. HOME provides a two-stage safe return: Return Channel → Forecourt CRT → ordinary JIHANKI home/archive. MEMORY / PICK UP is the physical transfer control: it retrieves the Carbon Slip in Forecourt, opens the game Pocket in Return Channel, and yields to the original archive/service behaviour when those systems own the pending action.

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
| HOME `#home-button` | x=750.1, y=1234.22; 114.8 × 73.57 | Two-stage return: Return Channel → Forecourt CRT → ordinary machine home/archive. Save and quest progress are preserved at both stages. |
| MEMORY / PICK UP `#memory-button` | x=174.92, y=1354.35; 553.15 × 172.3 | Physical game-object transfer while the Carbon Slip is pending; otherwise original archive pickup behaviour. |

These are source-layout measurements, not a proposal to move or resize anything. Do not place game hotspots on the whole-cabinet canvas or the browser viewport. The CRT is the changing world display; the artwork, outer body and real controls stay outside it and remain recognizable.



## 3. Entry and return: a contextual archive action

There is no separate game homepage, launch screen or generic game-launch control.

1. The visitor opens JIHANKI and sees the original vending machine and its ordinary archive/home CRT.
2. They use the existing **PHOTO** selector.
3. They browse the canonical photograph record `photo-02`, “A single machine under shelter”.
4. The existing record viewer offers the contextual action **FOLLOW RETURN TRACE**.
5. Selecting it changes only the CRT content to the saved `cabinet-forecourt` scene. The cabinet, artwork, controls and surrounding application remain in place.

FOLLOW RETURN TRACE is a contextual action on the canonical documentary record, not a link, route, iframe, modal game embed or replacement shell. It does not use browser navigation.

The game engine retains its own scene and save. The entry action resumes the saved game state where supported, or starts at `cabinet-forecourt` on a first visit. The physical HOME control has two distinct game-mode transitions:
- From `machine-interior` / Return Channel, HOME calls the engine's `returnToStart()` and returns the CRT to `cabinet-forecourt`, while keeping game mode active.
- From `cabinet-forecourt` / Forecourt, HOME exits the temporary game presentation and restores ordinary JIHANKI home/archive through the original machine HOME path.

Neither step clears inventory, notebook entries, quest progress, flags or visited-scene history. Re-entering through PHOTO → `photo-02` → FOLLOW RETURN TRACE resumes the saved trace.

Truth layers remain explicit: `photo-02` is documentary and canonical; Cabinet Forecourt, Return Channel, Carbon Slip and The Three Marks are fictional; visitor-authored impressions are interpretive. The photograph is an archive anchor, not evidence that the real photographed machine contained the fictional mechanism.


## 4. Machine and CRT state model

The cabinet is one persistent application. The CRT's current contents can change without replacing the cabinet or taking the visitor out of JIHANKI.

| Machine/display state | CRT presentation | Expected behaviour |
|---|---|---|
| Ordinary machine home | Existing JIHANKI home/archive screen | Original eight archive selectors, COIN, HOME, pickup, receipts, collections and service behaviour. The canonical PHOTO record is the entry route to the fictional trace. |
| Cabinet Forecourt | Forecourt Signal / surface trace | Eight physical selectors use the Forecourt mapping in §5. In-CRT hotspots remain available as direct, labelled alternatives. |
| Return Channel | Internal service diagram / operation view | Eight physical selectors use the Return Channel mapping in §5. MEMORY / PICK UP opens the game Pocket. |
| Archive record opened from Forecourt PHOTO | Existing canonical record viewer in the same cabinet | The visitor can inspect `photo-02` and select FOLLOW RETURN TRACE. The record stays canonical; it is not copied into game state. |
| Game Pocket | Game-local inventory panel inside the CRT | Shows game objects; it does not call or replace the canonical archive collection. |
| Game Field Notebook | Game-local discoveries inside the CRT | Separate from the canonical Notes archive and purchase receipts. |
| Maintenance / service | Existing hidden maintenance terminal | Preserve its current access sequence and behaviour. It is optional, not a quest prerequisite. |

The game renderer changes only the CRT content surface. The cabinet artwork and physical controls remain the host. In game mode, the eight selectors change their contextual labels/actions according to §5; when game mode ends, their original archive labels and handlers are restored. The game engine scene, save and quest state remain separate from machine view state.

Opening the canonical PHOTO record from Forecourt does not mutate game state. The record's FOLLOW RETURN TRACE action resumes the saved game display inside the CRT. No archive category, receipt, collection or source record is duplicated to create the game world.


## 5. The eight existing selectors: state-specific machine-world binding table

The same eight physical selector controls stay in their original cabinet positions. Their functions change with the active machine state, as a coherent extension of the vending-machine interface. No separate row of game buttons is added. The original archive category labels and handlers return when the visitor exits game mode.

### Ordinary archive mode

| Physical selector | Original label / category |
|---|---|
| `#video` | VIDEO / `video` |
| `#photo` | PHOTO / `photo` |
| `#note` | UTAU / `utau` |
| `#yokai` | DOCS / `text` |
| `#music` | MUSIC / `music` |
| `#sound` | SOUND / `sound` |
| `#text` | NOTES / `text-index` |
| `#other` | PERFORMANCE / `performance` |

### Cabinet Forecourt selector state

| Physical selector | Forecourt label | Machine-world action |
|---|---|---|
| 1 / `#video` | FACE | Inspect the cabinet/display status — `cabinet-face`. |
| 2 / `#photo` | PHOTO | Open the documentary photograph — `photo-two` / canonical `photo-02`. |
| 3 / `#note` | LISTEN | Select the optional Forecourt listening interaction — `forecourt-hum`. |
| 4 / `#yokai` | SEAM | Enter the Return Channel — `service-seam`. |
| 5 / `#music` | WAIT | Pause at the Forecourt — `forecourt-wait`. No timer advances. |
| 6 / `#sound` | STATUS | Open the game-local machine/save status panel. |
| 7 / `#text` | POCKET | Open game inventory; distinct from archive collection. |
| 8 / `#other` | NOTEBOOK | Open the game Field Notebook; distinct from canonical Notes. |

### Return Channel selector state

| Physical selector | Return Channel label | Machine-world action |
|---|---|---|
| 1 / `#video` | RELAY | Inspect the three relay marks — `relay-plate`. |
| 2 / `#photo` | PIPE | Select LISTEN at the return pipe — `return-pipe`. |
| 3 / `#note` | USE SLIP | Use the carried Carbon Slip at `slip-slot`; optional. |
| 4 / `#yokai` | COOLING | Toggle the cooling relay — `cooling-switch`; optional. |
| 5 / `#music` | COMPARE | Confirm The Three Marks — `three-cut-marks`. |
| 6 / `#sound` | WAIT | Pause beside the pipe — `channel-wait`. No timer advances. |
| 7 / `#text` | POCKET | Open game inventory. |
| 8 / `#other` | NOTEBOOK | Open the game Field Notebook. |

The labels are part of the state grammar, not arbitrary replacement game controls: each selector remains a physical machine input and each action corresponds to an authored machine operation, archive reference, status, object or notebook function. The accessible name must update with the visible state label.

In-CRT hotspots may provide an additional direct route to scene interactions. They do not replace the physical selector mapping. When ordinary game mode ends, restore the exact original selector labels, archive categories and handlers.


## 6. COIN, HOME and MEMORY / PICK UP

### COIN — the original credit control

The original `#coin-button` and its machine-owned accepted-credit handler remain in force. COIN is not a game key, access token, paywall, randomizer or progression gate. Cabinet Forecourt has no coin condition. Credits remain archive credits; game progress, object pickup and notebook entries never consume them, alter catalogue stock or create purchase receipts.

### HOME — a two-stage return through the same machine

HOME is a safe return, not a reset:

1. **Return Channel → Forecourt:** while the active game scene is `machine-interior`, the physical HOME control calls `engine.returnToStart()`. The CRT returns to `cabinet-forecourt`; game mode remains active and all game state is preserved.
2. **Forecourt → ordinary machine home:** while the active game scene is `cabinet-forecourt`, the physical HOME control leaves the temporary game presentation and invokes the original machine HOME path. The ordinary archive/home CRT is restored, and the game save remains available for a later PHOTO → `photo-02` → FOLLOW RETURN TRACE entry.

Neither stage clears inventory, notebook entries, quest progress, flags or visited-scene history. Neither stage navigates or reloads the browser. Outside game mode, the original HOME behaviour remains unchanged.

The in-CRT `channel-return` hotspot is a local transition from Return Channel to Forecourt. It preserves progress but does not replace the physical HOME control's two-stage machine return.

### MEMORY / PICK UP — physical transfer, Pocket access and transaction priority

The same physical `#memory-button` has a defined function in each state:

| Machine context | Physical MEMORY / PICK UP behaviour |
|---|---|
| Ordinary archive mode / archive record view | Preserve original archive dispense, credit, stock, receipt and collection behaviour. |
| Forecourt, Carbon Slip pending | Dispatch `engine.performAction("pickup-tray")`; add `obj-carbon-slip` to game-local inventory only. |
| Forecourt, Carbon Slip already held | Show an already-retrieved message and suppress a second dispense; do not invent another archive item. |
| Return Channel | Open the game-local POCKET panel. Do not invoke archive dispense or consume stock. |
| Maintenance/service gesture | Preserve the original machine's maintenance long-hold/sequence; it takes precedence over game pickup. |

In Forecourt, the CRT's `pickup-tray` hotspot only explains that the slip is waiting and may focus the physical control. It does not collect the object. The host may consume the physical click for game collection only when game mode and the Forecourt view are active, the Carbon Slip is not already held, the authored `pickup-tray` action is present, no archive purchase is pending and maintenance is not active.

A pending archive transaction has priority: allow the original machine dispense handler to complete it before collecting a game object. When the game view is not displayed because an archive category/record is open, the original archive pickup path remains active. Preserve the original service `pointerdown` long-hold path.

A game pickup is not an archive transaction:
- no credit is spent, reserved or refunded;
- no catalogue stock is decremented;
- no archive purchase/dispense state or transaction receipt is created;
- nothing is added to `JIHANKI_COLLECTION` or the canonical archive;
- Carbon Slip is stored only in the Systems-owned game save.

The first accepted Carbon Slip collection may use the shared-audio `takeOff` + `pickupClose` sequence once. It must not use the `ticket` cue reserved for real archive purchases. Return Channel Pocket access and the already-held response should use the existing shared machine button feedback without a purchase sound sequence.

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
2. Keep the original cabinet artwork and the original eight physical selector elements, COIN, HOME and MEMORY / PICK UP.
3. Implement the exact Forecourt and Return Channel selector maps in §5. Update visible and accessible labels for the current game scene; restore the original archive labels/handlers when game mode ends.
4. Bind the original selector bank through the existing product-button elements. Do not create a second button row or route scene navigation outside the CRT.
5. Keep entry contextual: PHOTO → canonical `photo-02` record → **FOLLOW RETURN TRACE**.
6. From Return Channel, HOME must call `engine.returnToStart()` and leave game mode active at Forecourt. From Forecourt, HOME must set `gameMode = false` and then invoke the original machine HOME path to restore ordinary machine home/archive. The game save remains intact at both stages.
7. In Return Channel, physical MEMORY / PICK UP opens `renderGame("pocket")` and must not call archive `dispense()`.
8. In Forecourt, physical MEMORY / PICK UP collects only an explicitly pending Carbon Slip. If already held, prevent the event from reaching archive dispense, show an already-held status, and stop duplicate collection/sound.
9. If a purchase transaction is pending, yield the click to the original archive transaction handler. In ordinary/archive view or maintenance, preserve the original dispense/service handlers. Never interfere with the maintenance `pointerdown` hold.
10. Keep COIN on its original machine-owned credit handler; it is not game currency.
11. Keep the Pocket, Field Notebook, archive collection, purchase receipts and maintenance state logically separate.
12. Keep one shared `window.JIHANKI_AUDIO`; do not add another game-only sound or mute system.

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
- [x] The eight physical selectors retain the same physical controls but use the authored Forecourt/Return Channel labels and actions; original archive labels/handlers are restored outside game mode.
- [x] COIN has no game-currency or progression role.
- [x] HOME has two save-preserving stages: Return Channel → Forecourt → ordinary machine home/archive.
- [x] MEMORY / PICK UP is the actual Carbon Slip transfer control, separate from archive purchase/receipt logic.
- [x] Documentary, fictional and interpretive material remain distinct.
- [x] The optional Three Marks quest retains its three deterministic conditions and written Listen equivalent.
- [x] The game Field Notebook/reward remain distinct from purchase receipts and canonical archive collections.
- [ ] Web host integration and control wiring are verified in a real browser.
- [ ] QA confirms the cabinet remains present throughout the complete loop.
- [ ] An unfamiliar-player session verifies discoverability and the 5–10-minute pacing target.

**Design handoff:** This document defines player experience and control semantics. It does not certify browser/device acceptance or a successful unfamiliar-player session.
