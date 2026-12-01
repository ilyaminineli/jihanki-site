# JIHANKI — Cabinet Forecourt Game Design

**Role:** Game Designer  
**Status:** Owner correction applied to scene content and physical-control semantics  
**Branch:** `docs/art-game-direction-and-milestones`  
**Scope:** Scene, object, quest and machine-control design; host rendering remains Web Developer-owned

## 1. Binding design decision

**JIHANKI itself is the game. The original vending machine is the world and the only player-facing host.**

The existing `index.html` application is the canonical environment. The original cabinet remains visible as the persistent frame. Game-world scenes are content states rendered inside the existing CRT, currently `#screen-content`. They are not browser pages, external rooms, separate applications, full-page shells or destinations reached through another launcher.

The machine's physical controls are part of the gameplay vocabulary. In ordinary archive mode, the eight selectors retain their existing archive-category behaviour. In the Cabinet Forecourt game mode, their labels and actions change by machine state to operate the authored trace, open the source photograph, show status, access the game Pocket and open the game Field Notebook. COIN remains reserved for archive-credit transactions and is not needed for game progression. HOME returns through the machine's stable states. MEMORY / PICK UP is the physical transfer control for the waiting game object.

Separate engine modules, scene data, quest logic and game save keys are allowed. They are internal implementation boundaries, not player-facing applications.

The prior standalone interpretation is superseded. `game.html` is not an approved playable destination. A separate `.game-shell`, duplicate game navigation, iframe or link away from JIHANKI is not permitted. The Web Developer owns presentation and host-control integration; this document defines the intended player experience.

## 2. The physical cabinet and actual geometry

The source layout inspected in `index.html`, `css/machine-shell.css` and `css/machine-screen.css` defines a 904 × 1656 machine coordinate canvas. The original artwork `#machine-image` is 899 × 1646, positioned inside `#jihanki` at x=3, y=8.

| Surface | Position and size in machine coordinates | Design consequence |
|---|---|---|
| CRT `#screen` | x=176.91, y=134.87; 549.18 × 431.25 | The renderer mounts inside `#screen-content`. Scene coordinates are relative to this CRT content rectangle only. |
| Selector row 1 | y=630.5; x=80.44 / 239.44 / 398.44 / 557.44; each 143.13 × 246.5 | Keep the original four physical selector hit areas. |
| Selector row 2 | y=951.5; x=81.44 / 240.44 / 399.44 / 558.44; each 143.13 × 246.5 | Keep the original four physical selector hit areas. |
| COIN `#coin-button` | x=776.12, y=774.88; 62.76 × 60.24 | Archive-credit input in ordinary mode; no game currency or progression gate. |
| HOME `#home-button` | x=750.1, y=1234.22; 114.8 × 73.57 | Hierarchical safe return: internal scene → Forecourt CRT → ordinary machine home. |
| MEMORY / PICK UP `#memory-button` | x=174.92, y=1354.35; 553.15 × 172.3 | Physical game-object transfer while the Carbon Slip is pending; otherwise original archive pickup behaviour. |

These are source-layout measurements, not a proposal to move or resize anything. Do not place game hotspots on the whole-cabinet canvas or the browser viewport. The CRT is the changing world display; the artwork, outer body and real controls stay outside it and remain recognizable.

## 3. Entry and return: machine state changes, not page navigation

The visitor opens the original JIHANKI machine. The existing home CRT may expose **OPEN MACHINE TRACE** as an in-machine operation. Activating it changes the CRT content into the Cabinet Forecourt state; it does not change the URL, open another page, create an iframe or replace the cabinet.

This control is not a title screen or a launcher for another application. It is a command on the existing machine display, comparable to selecting an existing machine function. The visitor remains within `index.html` and continues operating the original cabinet.

The **PHOTO** selector in the Forecourt state opens the canonical archive record `photo-02`, “A single machine under shelter”, in the same CRT. This gives the fictional trace a documentary archive anchor without copying the record or asserting that the real photographed machine contains the fictional Return Channel.

The game engine retains its own current scene and saved progress. Leaving the game mode through HOME restores ordinary JIHANKI home/archive presentation but does not reset or erase the game save. Re-entering OPEN MACHINE TRACE resumes the saved scene where supported, or starts at `cabinet-forecourt` on first entry.

Truth layers remain explicit: `photo-02` is documentary; the Forecourt, Return Channel, Carbon Slip and Three Marks are fictional; visitor-authored impressions are interpretive.

## 4. Machine and CRT state model

The cabinet's top-level presentation and the game's current scene are separate state domains.

| Machine/display state | CRT presentation | Expected behaviour |
|---|---|---|
| Ordinary machine home | Existing JIHANKI home/archive screen | Original eight archive selectors, COIN, HOME, pickup, receipts, collections and service behaviour. OPEN MACHINE TRACE enters the CRT game state. |
| Cabinet Forecourt | Forecourt Signal / surface trace | Scene-specific selectors and game panels; PHOTO opens `photo-02`; physical pickup retrieves Carbon Slip. |
| Return Channel | Internal service diagram / operation view | Scene-specific selectors operate relay, pipe, slip, compare and wait actions. |
| Game Pocket | Game-local inventory | Shows collected game objects; does not call or replace the canonical archive collection. |
| Game Field Notebook | Game-local discovery and impression notes | Separate from the original Notes archive and purchase receipts. |
| Canonical archive record in game mode | The selected source record, inside the same CRT | Close/return restores the previous game scene; source record remains canonical. |
| Maintenance / service | Existing hidden maintenance terminal | Preserve its current access sequence and behaviour. It is optional, not a quest prerequisite. |

Game mode is a temporary presentation state of the same machine. The full archive remains available from ordinary machine home, reached through HOME from the Forecourt. The game save persists across this transition. The PHOTO source record and the existing archive record viewer remain available from the in-game selector context.

## 5. The eight existing selectors: context-sensitive binding table

The physical selector bank stays in its original locations and retains its physical identity. Its function changes with the machine's current state. The scene-specific labels below are authored interactions from the actual machine-world content, not arbitrary game buttons.

### Ordinary archive mode

Outside the game view, preserve the current original mapping and handlers:

| Selector ID | Visible label | Existing category |
|---|---|---|
| `#video` | VIDEO | `video` |
| `#photo` | PHOTO | `photo` |
| `#note` | UTAU | `utau` |
| `#yokai` | DOCS | `text` |
| `#music` | MUSIC | `music` |
| `#sound` | SOUND | `sound` |
| `#text` | NOTES | `text-index` |
| `#other` | PERFORMANCE | `performance` |

### Cabinet Forecourt selector state

| Physical selector | In-CRT label | Authored meaning |
|---|---|---|
| 1 / `#video` | FACE | Inspect the cabinet/display status (`cabinet-face`). |
| 2 / `#photo` | PHOTO | Open canonical documentary source `photo-02` (`photo-two`). |
| 3 / `#note` | LISTEN | Select the optional forecourt Listen interaction (`forecourt-hum`). |
| 4 / `#yokai` | SEAM | Enter the Return Channel CRT state (`service-seam`). |
| 5 / `#music` | WAIT | Pause at the Forecourt; no timer advances (`forecourt-wait`). |
| 6 / `#sound` | STATUS | Open the game-local machine/save status panel. |
| 7 / `#text` | POCKET | Open game inventory; distinct from archive collection. |
| 8 / `#other` | NOTEBOOK | Open the game Field Notebook; distinct from canonical Notes. |

### Return Channel selector state

| Physical selector | In-CRT label | Authored meaning |
|---|---|---|
| 1 / `#video` | RELAY | Inspect the three relay marks (`relay-plate`). |
| 2 / `#photo` | PIPE | Select Listen at the return pipe (`return-pipe`). |
| 3 / `#note` | USE SLIP | Use the carried Carbon Slip at `slip-slot`; optional. |
| 4 / `#yokai` | COOLING | Toggle the cooling relay (`cooling-switch`); optional. |
| 5 / `#music` | COMPARE | Confirm The Three Marks (`three-cut-marks`) when ready. |
| 6 / `#sound` | WAIT | Pause beside the pipe; no timer advances (`channel-wait`). |
| 7 / `#text` | POCKET | Open game inventory. |
| 8 / `#other` | NOTEBOOK | Open the game Field Notebook. |

### While a game panel is open

Selector 1 provides BACK to the current machine display. Selectors 7 and 8 continue to open POCKET and NOTEBOOK. The remaining selectors are inactive until the visitor returns to a scene. This prevents a hidden scene action from being triggered while a panel is in front of the CRT.

The Web Developer owns the actual event wiring and focus behaviour. The Systems engine must not hard-code cabinet selector semantics into quest logic. When game mode ends, restore the original archive labels, hit targets and handlers.

## 6. COIN, HOME and MEMORY / PICK UP

### COIN — credits are not game currency

The physical COIN control is never a quest key, access token, paywall, randomizer or progression gate. Cabinet Forecourt has no coin condition. Game progress, objects and notebook entries never decrement credits, alter stock or create a transaction receipt.

While the CRT is showing the game trace, the coin control may communicate that no coin is required for this interaction. When ordinary archive mode is restored, the original accepted-credit path and its sound feedback resume unchanged. Any credit already on the machine remains an archive credit; it cannot be converted into game progress.

### HOME — two-stage return through the same machine

HOME is the stable machine return, not a reset.

- From the Return Channel, HOME returns to the stable `cabinet-forecourt` CRT state. It must not erase inventory, notebook entries, quest progress, flags or visited-scene history.
- From the Forecourt CRT state, HOME exits the temporary game display and restores ordinary JIHANKI machine home/archive mode. The game save remains intact, so OPEN MACHINE TRACE can resume it later.
- In ordinary archive mode, preserve the existing HOME behaviour.
- Neither action navigates to another page, reloads the browser or replaces the cabinet.

The current Systems API exposes `engine.returnToStart()` for the first step. The machine host owns the second step (exit game mode to ordinary machine home). The Web and Systems agents should align the current adapter with this two-stage rule and ensure the one HOME sound cue is not duplicated by the engine subscription.

The in-CRT `channel-return` hotspot remains an explicit local scene return from Return Channel to Forecourt. It does not reset progress.

### MEMORY / PICK UP — physical transfer, separate data domains

The existing `#memory-button` is the actual physical transfer action while Carbon Slip is waiting in the Forecourt.

| Current context | Physical MEMORY / PICK UP behaviour |
|---|---|
| Forecourt, Carbon Slip pending | Dispatch `engine.performAction("pickup-tray")`; add `obj-carbon-slip` to the game-local inventory. |
| Forecourt, Carbon Slip already collected | Report that it is already held; do not duplicate the object or sound. |
| Return Channel | Open the game POCKET panel; do not invoke archive dispense from the internal scene. |
| Ordinary archive mode | Preserve the original archive `dispense()` behaviour, including credits, stock, receipts and collection. |
| Maintenance/service gesture armed | Preserve the existing hidden maintenance long-hold/sequence. Do not reinterpret it as a game pickup. |

The CRT pickup hotspot identifies that the Carbon Slip is waiting; it is not a second clickable pickup control. The visitor must activate the physical MEMORY / PICK UP button for the `collect` action to occur.

Game pickup is not an archive transaction:
- no credit is spent or reserved;
- no archive stock is decremented;
- no purchase/dispense state is created;
- no purchase receipt is generated;
- nothing is added to `JIHANKI_COLLECTION` or the canonical archive;
- the game object is stored only in the Systems-owned game save.

Do not combine an in-flight archive transaction with a game delivery. The physical pickup must represent one pending transfer at a time. The accepted first Carbon Slip retrieval may use the Sound Designer's existing `takeOff` + `pickupClose` sequence, never `ticket`. A real archive purchase retains its original `ticket` + `takeOff` + `pickupClose` sequence. Prevent duplicate cues when the host control already emitted feedback.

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

1. Keep `index.html` as the only player-facing application and keep all game content inside `#screen-content`.
2. Retain the original physical cabinet, CRT, eight selector controls, COIN, HOME and MEMORY / PICK UP.
3. Preserve the scene-specific selector binding tables in §5 and restore the original archive labels/handlers when ordinary mode resumes.
4. Keep OPEN MACHINE TRACE as an in-CRT machine operation only; it must not change browser location or replace the original home screen with a second shell.
5. Keep PHOTO opening canonical `photo-02` through the existing archive record data.
6. Route MEMORY / PICK UP to `engine.performAction("pickup-tray")` only while the game Carbon Slip is pending in the Forecourt; otherwise preserve ordinary archive dispensing and existing maintenance gestures.
7. Keep COIN out of game progression. Its game-mode feedback may say that no coin is required; the original credit handler must resume when the visitor returns to ordinary archive mode.
8. Implement the two-stage HOME behaviour in §6 and align its engine interaction with the Systems API.
9. Preserve Pocket, game Field Notebook, archive collection, receipts and maintenance as distinct machine functions.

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
3. Test all eight scene-specific selectors, ordinary archive restoration, Pocket, Notebook, COIN, HOME and physical pickup.
4. Verify Carbon Slip retrieval leaves credits, stock, purchase receipts and canonical collections unchanged.
5. Verify ordinary archive dispensing retains its original purchase/receipt sequence.
6. Verify both HOME stages preserve progress and leave the visitor inside the same application.
7. Verify muted Listen progression, maintenance access, keyboard, touch, focus and reduced motion.

## 13. Content acceptance checklist

- [x] The original scene IDs remain stable and are defined as CRT content states.
- [x] Scene data no longer asks for a duplicate full-height cabinet image.
- [x] The eight physical selectors have authored context-specific functions in Forecourt and Return Channel; ordinary archive mappings are preserved outside game mode.
- [x] COIN has no game-currency or progression role.
- [x] HOME provides a two-stage safe return through Forecourt and ordinary machine home without clearing game state.
- [x] MEMORY / PICK UP is the actual Carbon Slip transfer control, separate from archive purchase/receipt logic.
- [x] Documentary, fictional and interpretive material remain distinct.
- [x] The optional Three Marks quest retains its three deterministic conditions and written Listen equivalent.
- [x] The game Field Notebook/reward remain distinct from purchase receipts and canonical archive collections.
- [ ] Web host integration and control wiring are verified in a real browser.
- [ ] QA confirms the cabinet remains present throughout the complete loop.
- [ ] An unfamiliar-player session verifies discoverability and the 5–10-minute pacing target.

**Design handoff:** This document defines player experience and control semantics. It does not certify browser/device acceptance or a successful unfamiliar-player session.
