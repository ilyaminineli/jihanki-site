# JIHANKI — Cabinet Forecourt Game Design

**Role:** Game Designer  
**Status:** Owner correction applied; aligned to current cabinet host and QA contract  
**Branch:** `docs/art-game-direction-and-milestones`

## 1. Binding design decision

**JIHANKI itself is the game. The original vending machine is the world and the only player-facing host.**

The existing `index.html` application is the canonical environment. The physical cabinet remains visible as the persistent frame. Every game scene is content rendered inside the original CRT, `#screen-content`. Scenes are not browser pages, external rooms, separate applications, full-page shells or destinations reached through a launcher.

The eight physical selectors keep their original labels, IDs, archive categories and machine-owned click handlers in both ordinary archive mode and game mode. They continue to open VIDEO, PHOTO, UTAU, DOCS, MUSIC, SOUND, NOTES and PERFORMANCE content inside the same cabinet display. When an archive category temporarily occupies the CRT, the host adds **BACK TO TRACE** to restore the active game scene. Game-specific actions remain in-CRT hotspots and panels; they do not replace the physical archive selector bank.

COIN remains the original machine-owned credit input. HOME, while game mode is active, calls the engine's stable return and displays the Forecourt CRT without clearing progress or leaving game mode. MEMORY / PICK UP retrieves the Carbon Slip in Forecourt, opens the game Pocket in Return Channel, and yields to archive transactions or maintenance when those systems own the action.

Separate engine modules, scene data, quest logic, inventory and game save keys are allowed. They are internal implementation boundaries, not player-facing applications.

The standalone interpretation is superseded. `game.html` is not an approved playable destination. A separate `.game-shell`, duplicate game navigation, iframe or link away from JIHANKI is not permitted. The Web Developer owns presentation and host-control integration; this document defines the authored player experience and control semantics.

## 2. The physical cabinet and actual geometry

The source layout in `index.html`, `css/machine-shell.css` and `css/machine-screen.css` defines a 904 × 1656 machine coordinate canvas. The original artwork `#machine-image` is 899 × 1646, positioned inside `#jihanki` at x=3, y=8.

| Surface | Position and size in machine coordinates | Design consequence |
| --- | --- | --- |
| CRT `#screen` | x=176.91, y=134.87; 549.18 × 431.25 | Game renderer mounts inside `#screen-content`. Scene positions are relative to this CRT content rectangle. |
| Selector row 1 | y=630.5; x=80.44 / 239.44 / 398.44 / 557.44; each 143.13 × 246.5 | Preserve all four original physical controls and hit areas. |
| Selector row 2 | y=951.5; x=81.44 / 240.44 / 399.44 / 558.44; each 143.13 × 246.5 | Preserve all four original physical controls and hit areas. |
| COIN `#coin-button` | x=776.12, y=774.88; 62.76 × 60.24 | Existing machine-owned credit input only. |
| HOME `#home-button` | x=750.1, y=1234.22; 114.8 × 73.57 | In game mode, returns to stable Forecourt through `engine.returnToStart()`. |
| MEMORY / PICK UP `#memory-button` | x=174.92, y=1354.35; 553.15 × 172.3 | Physical transfer input; game pickup is arbitrated against archive dispense and maintenance. |

These are source-layout measurements, not a proposal to move or resize controls. Do not position hotspots on the whole-cabinet canvas or browser viewport. The CRT is the changing display; the original body, artwork and tactile controls remain visible around it.

### Additional measurements from `css/layout/jihanki_layout.css`

The supplied measurement sheet introduces a **second bank of eight small physical action buttons**, separate from the eight tall archive-slot controls.

| Layout element | Position and dimensions on the 904 × 1656 canvas | Meaning |
| --- | --- | --- |
| `slots_array` | x=81, y=630.5; 620.13 × 568.5 | Eight existing tall archive windows, each 143.13 × 246.5. |
| `lamps_array` | x=120, y=629; 544 × 332 | Eight slot indicators: four at y=629 (66 × 12) and four at y=950 (66 × 11), paired row-major with slots 1–8. |
| `buttons_array` | x=126, y=883; 529.76 × 390.24 | Additional eight-button game-action bank. Each button is 62.76 × 60.24. |

The eight new button hit areas are arranged row-major:

| Layout button | x | y | Width × height |
| --- | ---: | ---: | ---: |
| `button_1` | 126 | 883 | 62.76 × 60.24 |
| `button_2` | 282 | 883 | 62.76 × 60.24 |
| `button_3` | 437 | 883 | 62.76 × 60.24 |
| `button_4` | 593 | 883 | 62.76 × 60.24 |
| `button_5` | 126 | 1213 | 62.76 × 60.24 |
| `button_6` | 282 | 1213 | 62.76 × 60.24 |
| `button_7` | 437 | 1213 | 62.76 × 60.24 |
| `button_8` | 593 | 1213 | 62.76 × 60.24 |

The sheet's screen, COIN, HOME and MEMORY / PICK UP dimensions match the existing machine geometry listed above. Its slot coordinates differ slightly from the current runtime selector CSS (sub-pixel x offsets and approximately 1 px in the lower-row y position). Treat those as a visual-registration check, not permission to overwrite working archive hit areas without checking the cabinet artwork.

### Responsive scale contract

All positions in the layout sheet use the machine's 904 × 1656 coordinate space. The original `#viewport` scales that fixed canvas as one unit; individual controls must not independently re-scale or use browser-viewport coordinates.

The existing inline script in `index.html` computes `widthScale = min(viewportWidth / 904, 1)` and `heightScale = min(visualViewportHeight / 1656, 1)`. Normally `--scale = min(widthScale, heightScale)`. On narrow or short-landscape screens where the full cabinet cannot fit, the viewport uses `widthScale` and enables vertical machine scrolling.

The scale logic is already in the application. The new controls should inherit it through the existing `#viewport`, not create a second scale system.

**File status:** `css/layout/jihanki_layout.css` is a measurement export, not a load-ready stylesheet: its declarations are not enclosed in selectors/rules, and the machine-image background contains the placeholder `url(.png)`. It is not linked by the current `index.html`. Use it as the geometry source and translate its values into real rules in the Web Developer-owned stylesheet; retain the existing `assets/jihanki_main.png` image element.

## 3. Entry: a contextual archive action

There is no separate game homepage, launch screen or generic game-launch control.

1. The visitor opens JIHANKI and sees the original vending machine and its ordinary archive/home CRT.
2. They use the existing **PHOTO** selector.
3. They browse the canonical photograph record `photo-02`, “A single machine under shelter”.
4. The existing record viewer offers the contextual action **FOLLOW RETURN TRACE**.
5. Selecting it changes only the CRT content to the saved `cabinet-forecourt` scene. The cabinet, artwork, controls and surrounding application remain in place.

FOLLOW RETURN TRACE is a contextual action on the canonical documentary record, not a link, route, iframe, modal game embed or replacement shell. It does not use browser navigation.

The game engine retains its own scene and save. The entry action resumes the saved game state where supported, or starts at `cabinet-forecourt` on a first visit. While game mode is active, physical HOME calls `engine.returnToStart()` and returns the CRT to `cabinet-forecourt`. The host keeps the player inside the game presentation; it does not leave game mode or clear the save.

When game mode is not active, the original machine HOME handler retains its normal behaviour. The visitor can browse the ordinary archive through the original machine controls and re-enter the trace through PHOTO → `photo-02` → FOLLOW RETURN TRACE.

Truth layers remain explicit: `photo-02` is documentary and canonical; Cabinet Forecourt, Return Channel, Carbon Slip and The Three Marks are fictional; visitor-authored impressions are interpretive. The photograph is an archive anchor, not evidence that the real photographed machine contained the fictional mechanism.

## 4. Machine and CRT state model

The cabinet is one persistent application. CRT contents change without replacing the cabinet or taking the visitor out of JIHANKI.

| Machine/display state | CRT presentation | Expected behaviour |
| --- | --- | --- |
| Ordinary machine home | Existing JIHANKI home/archive screen | Original archive selectors, COIN, HOME, pickup, receipts, collections and service behaviour. |
| Cabinet Forecourt | Forecourt Signal / surface trace | Game hotspots and game-local Status, Pocket and Notebook panels appear inside the CRT. Original physical selectors continue to open archive categories. |
| Return Channel | Internal service diagram / operation view | In-CRT hotspots inspect the relay, listen to the pipe, seat the slip, operate the optional relay, compare and wait. Physical selectors continue archive navigation. MEMORY / PICK UP opens Pocket. |
| Archive category opened during game mode | Existing archive category content inside the same CRT | Original machine selector handler opens the category. The host adds BACK TO TRACE to restore the previous game scene. |
| Canonical archive record opened from a game scene | Existing record viewer/media in the same CRT | The record remains canonical; FOLLOW RETURN TRACE or BACK TO TRACE restores the saved game display. |
| Game Pocket | Game-local inventory panel inside the CRT | Shows game objects; it does not replace the canonical archive collection. |
| Game Field Notebook | Game-local discoveries inside the CRT | Separate from canonical Notes and purchase receipts. |
| Maintenance / service | Existing hidden maintenance terminal | Preserve its current access sequence and behaviour. It is optional, not a quest prerequisite. |

The game renderer changes only the CRT content surface. The cabinet artwork, eight original selector controls, COIN, HOME and MEMORY / PICK UP remain the host. Selectors keep their archive category function in game mode; the game host does not replace or intercept their clicks. When an archive category temporarily occupies the CRT, **BACK TO TRACE** restores the prior scene without resetting or advancing quest state.

Game state remains separate from archive state: opening an archive category or record does not collect a game object, complete a quest, change credits, create a purchase receipt or modify canonical archive collections.

## 5. The eight existing selectors: binding table

The physical selector bank retains its original labels, IDs, categories, hit areas and machine-owned click handlers in both ordinary archive mode and game mode. The game adapter does not relabel the buttons, substitute puzzle verbs for archive categories or intercept selector clicks.

| Existing selector | Existing label / category | Meaning while game mode is active |
| --- | --- | --- |
| `#video` | VIDEO / `video` | Opens the canonical video archive in the same CRT. The current game scene remains the return context. |
| `#photo` | PHOTO / `photo` | Opens the canonical photo archive in the same CRT. Opening `photo-02` exposes FOLLOW RETURN TRACE in its record viewer. |
| `#note` | UTAU / `utau` | Opens the existing UTAU and vocal-work archive. |
| `#yokai` | DOCS / `text` | Opens the existing documents and text archive. |
| `#music` | MUSIC / `music` | Opens the existing music archive. |
| `#sound` | SOUND / `sound` | Opens the existing sound archive/listening material through the shared machine audio owner. |
| `#text` | NOTES / `text-index` | Opens canonical Notes. The host may add a separate GAME FIELD NOTEBOOK action in this CRT view; game entries remain a separate state domain. |
| `#other` | PERFORMANCE / `performance` | Opens the existing performance archive. |

The original `js/machine.js` selector handler reads each button's `data-category` and opens the canonical archive category. The game host does not attach a competing click handler to `.product` elements or mutate their labels/categories.

When a selector opens an archive category while game mode is active, the host keeps the engine's scene/save intact and adds **BACK TO TRACE** in the same CRT. Returning restores the exact scene context. Opening a category or record must not silently trigger a quest action or mutate game inventory.

Scene-specific actions such as inspect, listen, use, operate, compare, enter and wait remain labelled controls inside the CRT content. They do not overwrite the physical selector controls. When game mode is not active, the original archive behaviour remains unchanged.

### Additional eight-button game-action bank

The new `button_1`–`button_8` controls are **additional physical game controls**, not replacements for the eight archive selectors above:

- The tall `.product` buttons continue to open the original eight archive categories in every machine mode.
- The new small buttons operate authored game actions while Cabinet Forecourt is active.
- `#coin-button`, `#home-button` and `#memory-button` retain their separate machine roles.

The layout file gives positions but no labels or gameplay semantics. The following is the Game Designer's functional mapping, reusing existing scene hotspots and game panels instead of inventing a second quest/action system.

| Layout button | Forecourt label and action | Return Channel label and action |
| --- | --- | --- |
| `button_1` | **FACE** — inspect `cabinet-face` | **RELAY** — inspect `relay-plate` |
| `button_2` | **PHOTO** — open canonical `photo-02` via `photo-two` | **PIPE** — select LISTEN at `return-pipe` |
| `button_3` | **LISTEN** — select `forecourt-hum` | **USE SLIP** — use `slip-slot` (optional) |
| `button_4` | **SEAM** — enter Return Channel via `service-seam` | **COOLING** — toggle `cooling-switch` (optional) |
| `button_5` | **WAIT** — pause via `forecourt-wait` | **COMPARE** — invoke `three-cut-marks` |
| `button_6` | **STATUS** — open the game-local Status panel | **WAIT** — pause via `channel-wait` |
| `button_7` | **POCKET** — open game inventory | **POCKET** — open game inventory |
| `button_8` | **NOTEBOOK** — open game Field Notebook | **NOTEBOOK** — open game Field Notebook |

Buttons 1–4 occupy the upper row; buttons 5–8 occupy the lower row. Their numbers follow the original left-to-right, top-to-bottom layout. The eight archive selectors remain separately mapped as VIDEO, PHOTO, UTAU, DOCS, MUSIC, SOUND, NOTES and PERFORMANCE.

Each new button needs a visible short legend and matching accessible name. Its action should call the same engine hotspot/panel path as the corresponding in-CRT control, so pointer, touch, keyboard and physical-button use produce identical state changes. In-CRT hotspots remain available as an alternate route; the new buttons do not add quest conditions or duplicate rewards.

In ordinary archive mode the game-action bank is inactive and must not intercept archive selector, coin, pickup or maintenance events. The exact visible treatment (dim/inert versus hidden) is a Web presentation decision, but no game action should fire outside active game mode.

**Implementation status:** the layout sheet defines geometry and this document defines functions. The current `index.html` does not yet contain these eight additional button elements, so this is a design handoff—not a claim that the bank is already live or tested.

## 6. COIN, HOME and MEMORY / PICK UP

### COIN — original credit control

The original `#coin-button` and its machine-owned accepted-credit handler remain in force. COIN is not game currency, a quest key, access token, paywall, randomizer or progression gate. Cabinet Forecourt has no coin condition. Credits remain archive credits; game progress, object pickup and notebook entries never consume them, alter catalogue stock or create purchase receipts.

### HOME — safe return to stable Forecourt

While game mode is active, the existing physical HOME control calls the Systems API `engine.returnToStart()`. It returns the CRT to `cabinet-forecourt`, keeps game mode active, and preserves inventory, notebook entries, quest progress, flags and visited-scene history.

HOME is not a reset and is not an exit from the game presentation. It does not navigate, reload the page, clear the save or invoke the ordinary archive-home transition. The original machine HOME behaviour remains unchanged outside game mode.

The in-CRT `channel-return` hotspot is a local scene transition from Return Channel to Forecourt. It preserves progress. Physical HOME remains the reliable global return from any game state or active archive subview.

### MEMORY / PICK UP — physical transfer, Pocket access and transaction priority

The same physical `#memory-button` retains the machine's transfer role, with distinct, mutually exclusive actions:

| Machine context | Physical MEMORY / PICK UP behaviour |
| --- | --- |
| Ordinary archive mode / archive record view | Preserve original archive dispense, credit, stock, receipt and collection behaviour. |
| Forecourt, Carbon Slip pending | Dispatch `engine.performAction("pickup-tray")`; add `obj-carbon-slip` to game-local inventory only. |
| Forecourt, Carbon Slip already held | Show an already-retrieved message and suppress a second dispense; do not invent another archive item. |
| Return Channel | Open the game-local POCKET panel. Do not invoke archive dispense or consume stock. |
| Maintenance/service gesture | Preserve the original machine's maintenance long-hold/sequence; it takes precedence over game pickup. |

In Forecourt, the CRT's `pickup-tray` hotspot explains that the slip is waiting. It does not collect the object by itself. The host may consume the physical click for game collection only when game mode and the Forecourt view are active, the Carbon Slip is not already held, the authored `pickup-tray` action is present, no archive purchase is pending and maintenance is not active.

A pending archive transaction has priority: allow the original machine dispense handler to complete it before collecting a game object. When the game view is not displayed because an archive category/record is open, the original archive pickup path remains active. Preserve the original service `pointerdown` long-hold path.

A game pickup is not an archive transaction:

- no credit is spent, reserved or refunded;
- no catalogue stock is decremented;
- no archive purchase/dispense state or transaction receipt is created;
- nothing is added to `JIHANKI_COLLECTION` or the canonical archive;
- Carbon Slip is stored only in the Systems-owned game save.

The first accepted Carbon Slip collection may use the shared-audio `takeOff` + `pickupClose` sequence once. It must not use the `ticket` cue reserved for real archive purchases. Return Channel Pocket access and the already-held response should use existing machine button feedback without a purchase sound sequence.

## 7. Cabinet Forecourt: scene states inside the CRT

The original scene IDs remain stable to protect saves and agent integrations.

### `cabinet-forecourt` — surface trace

This is the first game-world display state inside the CRT. It presents a restrained roadside signal, the documentary archive connection, the pending game object and an entry to the return path.

It is not a second image of the vending machine and not an outdoor walking simulator. The physical JIHANKI cabinet is already the outer world and must not be duplicated inside the CRT. The world data uses `environment: "crt-forecourt"` to identify the in-CRT display state.

### `machine-interior` — internal service view

This is a compact CRT diagram or diagnostic view of the machine's internal geography. Present the relay plate, return pipe and paper slot as parts of the same mechanism. It is not a separately navigable room website, a first-person world, a full-viewport illustration or another application shell.

The world data uses `environment: "crt-return-channel"`. A scene transition changes the current game scene and CRT content only.

### Hotspot geometry and actions

The `position.x` and `position.y` values in `data/game/world.json` are percentages relative to `#screen-content`, not the 904 × 1656 whole-cabinet canvas or browser viewport. Keep the scene title, orientation/status, feedback and action labels legible within the 549.18 × 431.25 CRT surface.

| Scene / hotspot | Meaning | State effect |
| --- | --- | --- |
| Forecourt / `cabinet-face` | Inspect cabinet/display status | Records an inspection in game state. |
| Forecourt / `photo-two` | Open documentary `photo-02` | Opens the canonical archive record in the same application. |
| Forecourt / `pickup-tray` | Carbon Slip waiting at physical shutter | Collected only when MEMORY / PICK UP dispatches the action. |
| Forecourt / `forecourt-hum` | Optional Listen interaction | Records the Listen action; written response remains available. |
| Forecourt / `service-seam` | Enter internal return path | Changes CRT scene to `machine-interior`. |
| Forecourt / `forecourt-wait` | Pause | No timer, random event or hidden expiry. |
| Return Channel / `relay-plate` | Inspect three marks | Satisfies one optional discovery condition. |
| Return Channel / `return-pipe` | Listen to written pulse clue | Satisfies one optional condition when Listen is selected; playback is not required. |
| Return Channel / `slip-slot` | Seat Carbon Slip beside marks | Sets `carbon-slip-seated`; optional. |
| Return Channel / `cooling-switch` | Operate cooling relay | Toggles `cooling-relay-on`; optional. |
| Return Channel / `three-cut-marks` | Compare the three traces | Completes the optional discovery when all three conditions are met. |
| Return Channel / `channel-return` | Return to Forecourt | Local CRT transition; progress is preserved. |
| Return Channel / `channel-wait` | Pause by pipe | No timer or timed gate. |

## 8. Optional discovery — The Three Marks

- **ID:** `quest-three-marks`
- **Truth layer:** fictional
- **Availability:** optional / discoverable after entering the Return Channel
- **Confirmation action:** the in-CRT COMPARE hotspot / `three-cut-marks`

The existing quest retains three deterministic completion conditions:

1. Retrieve `obj-carbon-slip` using the physical MEMORY / PICK UP control.
2. Inspect `relay-plate`.
3. Select LISTEN at `return-pipe`.

The engine records the third condition as the accepted Listen interaction (`sound-heard`), not proof that the visitor physically heard a cue. The written response describes three soft pulses and a pause. Muted audio, absent speakers, blocked playback or volume level cannot prevent progression.

COMPARE is non-punitive. Before all conditions are met it gives a practical hint; it does not consume the slip, lock the screen or create a fail state. After completion it reports that the pattern is already recorded and does not duplicate the reward.

Seating the paper at `slip-slot`, operating the cooling relay, waiting and ambient playback remain optional. No timer, rapid clicking, random chance, coin insertion or external clock affects the quest.

The object supplies a physical pattern; the relay gives it a second reference; the pipe response adds a readable rhythm. Their comparison is a small act of personal archaeology inside the authored machine-space. It is not a claim about the construction of the real photographed machine.

## 9. Objects, notebook and truth layers

| Material | Truth layer | State domain |
| --- | --- | --- |
| `photo-02` — “A single machine under shelter” | Documentary | Canonical archive record and source media; referenced by stable ID only. |
| Cabinet Forecourt and Return Channel | Fictional | CRT scene definitions and separate game save. |
| Carbon Slip | Fictional | Game inventory; retrieved through physical pickup. |
| Return-Channel Rubbing | Fictional | Game reward/inventory and discovery note; not a purchase receipt or archive collection item. |
| The Three Marks | Fictional | Optional quest state in the game engine. |
| Visitor-authored field impression | Interpretive | Browser-local game notebook; never merged into the shared archive. |

The Systems engine adds quest `completionText` to its game-local notebook as a discovery note with the quest's truth layer. The Return-Channel Rubbing is a separate game inventory reward. The NOTES archive may expose GAME FIELD NOTEBOOK as a distinct in-CRT subsection, without replacing canonical Notes.

The game notebook is not the purchase-receipt printer. A receipt is created only by the original accepted archive transaction. Do not issue a receipt code, transaction event or archive collection entry for a fictional discovery.

Satyam 1 remains outside this vertical slice. Do not substitute it for `photo-02` or merge its documentary trace into the fictional Return Channel.

## 10. Shared machine sound and mute

There is one sound owner: the original application's `window.JIHANKI_AUDIO` in `js/audio.js`. Do not create a game-only audio context, ambient player, mute button or preference.

| CRT / machine state | Existing profile |
| --- | --- |
| Stable Cabinet Forecourt | `idle` |
| Return Channel / internal service view | `service` |
| Close inspection or archive record reading | `reading` |
| Ordinary archive categories | `browsing` |
| Game Pocket / Field Notebook | `collection` |

Follow the Sound Designer's shared event mapping: `scene-entered` changes profile without a transition sting or loop restart; `machine-home` restores `idle`; `sound-heard` displays the written response but starts no new field recording; quest completion and bookkeeping remain silent by default.

Carbon Slip retrieval may play the existing `takeOff` + `pickupClose` sequence once on the accepted `obj-carbon-slip` collection event. Do not use `ticket`; that cue is reserved for an actual archive dispense. Sound remains optional and mute-safe.

## 11. Accessibility and pacing

- Keep all original physical selector hit areas, labels, category data and handlers unchanged.
- Every CRT hotspot is a labelled, keyboard- and touch-accessible control. Pointer, touch and keyboard activation must dispatch the same authored action.
- Archive subviews must provide BACK TO TRACE and restore the saved game scene and focus context.
- Do not hijack keyboard or browser controls outside the active CRT interaction context.
- The Return Channel pulse clue is fully described in text.
- Reduced motion preserves scene information, hotspots and focus positions.
- No clue depends on colour alone, audio alone, a timing window, random chance or pixel-perfect pointer placement.
- Waiting is a pause, not a gate.
- Storage failures must be reported honestly; do not imply account sync or server persistence.

**Pacing target:** approximately 5–10 minutes for an unfamiliar first visit, paced by observation rather than waiting. This remains an unmeasured target. Do not add mandatory delays or repetitive actions to force a duration.

## 12. Role handoffs

### Web Developer — player-facing host

1. Keep `index.html` as the sole player-facing application and mount all game-world content inside `#screen-content`.
2. Keep the original cabinet artwork, eight physical selectors, COIN, HOME and MEMORY / PICK UP present.
3. Preserve original selector labels, category data and machine-owned handlers in both game and archive mode. When a category occupies the CRT, provide BACK TO TRACE; do not intercept `.product` clicks.
4. Keep entry contextual: PHOTO → canonical `photo-02` record → FOLLOW RETURN TRACE.
5. In game mode, route HOME to `engine.returnToStart()` and render the Forecourt CRT while preserving game mode and saved progress. Outside game mode, preserve the original machine HOME path.
6. In Return Channel, physical MEMORY / PICK UP opens the game Pocket and must not call archive `dispense()`.
7. In Forecourt, physical MEMORY / PICK UP collects only a pending Carbon Slip. If already held, stop the event from reaching archive dispense and show an already-held status.
8. If an archive purchase is pending, yield the click to the original archive transaction handler. In ordinary/archive view or maintenance, preserve the original dispense/service handlers. Never interfere with the maintenance `pointerdown` hold.
9. Keep COIN on its original machine-owned credit handler; it is not game currency.
10. Keep the Pocket, Field Notebook, archive collection, purchase receipts and maintenance state logically separate.
11. Keep one shared `window.JIHANKI_AUDIO`; do not add a game-only sound or mute system.
12. Translate `css/layout/jihanki_layout.css` into valid rules in the Web-owned stylesheet; do not link the measurement export as-is.
13. Implement the separate eight-button bank at the exact positions and sizes in §2. Keep it distinct from the eight `.product` archive selectors and from COIN/HOME/MEMORY.
14. Wire `button_1`–`button_8` to the Forecourt/Return Channel map in §5. Reuse existing engine hotspot/panel actions, update visible and accessible labels per scene, and keep the bank inactive outside game mode.
15. Add automated host tests for all eight new controls in both scenes, panel return, focus, and the invariant that they never change archive category, credits, receipts, stock or maintenance behaviour.
16. Use the existing 904 × 1656 `#viewport` and `--scale` logic. Do not introduce a separate responsive coordinate system.

### Systems Engineer — game-state API

1. Preserve the public engine API and stable scene/object/quest/action IDs.
2. Keep game inventory, notebook, quest state and save keys isolated from credits, archive collection, receipts, stock and machine view state.
3. Keep `pickup-tray` dispatchable through `performAction("pickup-tray")`; repeated calls must not duplicate the object.
4. Ensure `returnToStart()` returns to `cabinet-forecourt` without resetting progress or saved game state.

### Sound Designer — shared machine audio

1. Preserve the original `window.JIHANKI_AUDIO` owner and shared mute preference.
2. Use existing machine profiles only; do not add another ambient loop or game-only control.
3. Carbon Slip pickup uses the pickup-only cue sequence, never the purchase ticket cue.
4. Prevent duplicate button and engine-event cues.

### QA Engineer — independent verification

1. Treat any separate playable page, iframe or full-page game shell as P0.
2. Verify the cabinet remains visible and functional throughout game scenes and archive views.
3. Verify the eight original selector categories, BACK TO TRACE, contextual PHOTO entry, HOME, COIN and MEMORY / PICK UP.
4. Verify pending archive purchases complete through the original machine handler before game delivery; maintenance long-hold remains available.
5. Verify game object pickup does not change credits, stock, purchase receipts or canonical archive collections.
6. Verify muted Listen progression, notebook separation, keyboard, touch and reduced motion.
7. Once implemented, verify all eight new physical controls in both scenes and confirm that the original eight archive selectors continue to work independently.

## 13. Design acceptance checklist

- [x] The original scene IDs remain stable and are defined as CRT content states.
- [x] Scene data does not ask for a duplicate cabinet image or separate walkable room application.
- [x] The eight physical selectors retain their original labels, categories and machine-owned handlers in archive and game modes.
- [x] Archive categories opened during game mode have a BACK TO TRACE path to the saved game scene.
- [x] Game entry is contextual to canonical PHOTO `photo-02` and FOLLOW RETURN TRACE.
- [x] COIN remains the original archive-credit input and never gates game progress.
- [x] HOME calls `engine.returnToStart()`, returning to Forecourt while game mode and progress remain intact.
- [x] MEMORY / PICK UP retrieves the Carbon Slip only when pending, opens Pocket in Return Channel, and respects archive transaction/maintenance priority.
- [x] Documentary, fictional and interpretive material remain distinct.
- [x] The optional Three Marks quest retains its three deterministic conditions and written Listen equivalent.
- [x] The Field Notebook and game reward remain separate from purchase receipts and canonical archive collections.
- [x] The supplied layout geometry and responsive scale contract are documented.
- [x] The eight additional game-action buttons have a complete Forecourt/Return Channel mapping separate from archive selectors.
- [ ] The eight additional physical buttons are implemented in HTML/CSS and covered by browser/automation tests.
- [ ] A real-browser session verifies in-CRT navigation, BACK TO TRACE, HOME, pickup arbitration and archive regression.
- [ ] An unfamiliar-player session verifies discoverability and the 5–10-minute pacing target.

**Design handoff:** This document defines the player experience and content contract. It does not certify browser/device acceptance or an unfamiliar-player session.


## 12. Owner correction — normal home, game mode and physical HOME (1 December 2026)

The normal JIHANKI home is the screen containing MEMORY MAP, COLLECTION, SOUND LAB, SEARCH, SOUND / ON-OFF and CHRONOLOGY. Cabinet Forecourt is an optional mode entered contextually from the archive; it is not the application home or a replacement title screen.

Physical HOME exits game mode to the normal JIHANKI home through JIHANKI_MACHINE.exitGameMode(). It preserves the game save and must not call the engine's returnToStart(). BACK TO TRACE remains the local return to the saved game scene after archive browsing. First load continues to show the original normal home.

The small round game controls should use transparent icon overlays with short inline SVG pictograms, not text printed over the physical circles. The game CRT must reuse the existing JIHANKI palette/type system and be composed for the real 549.18 × 431.25 logical screen. See the owner-approved [JH-UI-001 corrective brief](../implementation/owner-correction-briefs/JH-UI-001_MACHINE_MODE_CRT_AND_CONTROL_INTEGRATION.md) for exact milestones and acceptance criteria.


## Owner-correction briefs — current owner decisions and verification

Before using this document as the basis for a new task, implementation, design revision or QA pass, read the [Owner-Correction Briefs index](../implementation/owner-correction-briefs/README.md) and inspect every relevant brief. These briefs collect explicit owner findings from review of the integrated application, including bugs, incorrect UI/design, confusing interactions and implementation suggestions. A relevant brief supersedes conflicting older instructions or assumptions in this document. Record related brief/item IDs in the task and handoff. Track resolution in the original brief; mark an item SOLVED only after the requested change is actually implemented and verified at an exact commit SHA. For UI/interaction changes, include representative real-browser/device evidence. Do not mark a defect solved from documentation edits or automated tests alone.
