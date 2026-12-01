# JIHANKI — Cabinet Forecourt Game Design

**Role:** Game Designer  
**Status:** Owner correction applied to scene content and control semantics  
**Branch:** `docs/art-game-direction-and-milestones`  
**Scope:** Scene, object, quest and machine-control design; host rendering remains Web Developer-owned

## 1. Binding design decision

**JIHANKI itself is the game. The original vending machine is the world and the only player-facing host.**

The existing `index.html` application is the canonical environment. The original cabinet remains visible as the persistent frame. Game-world scenes are content states rendered inside the existing CRT, currently `#screen-content`. They are not browser pages, external rooms, separate applications, full-page shells or destinations reached from a launcher.

The machine's physical controls are part of the gameplay vocabulary. The eight selectors keep their archive-category meanings; COIN remains the real credit input; HOME is the safe return to the stable game display; MEMORY / PICK UP is the physical transfer control. The archive, record viewer, collections, receipts, map, chronology, listening and maintenance remain parts of the same JIHANKI experience.

Separate engine modules, scene data, quest logic and game save keys are allowed. They are internal implementation boundaries, not player-facing applications.

The prior standalone interpretation is superseded. `game.html`, a separate `.game-shell`, duplicate game navigation, an iframe, or a launch link away from JIHANKI are not approved play destinations. The Web Developer owns the migration of presentation and host controls; this document defines what the player must experience.

## 2. The physical cabinet and actual geometry

The source layout inspected in `index.html`, `css/machine-shell.css` and `css/machine-screen.css` defines a 904 × 1656 machine coordinate canvas. The original artwork `#machine-image` is 899 × 1646, positioned inside `#jihanki` at x=3, y=8.

| Surface | Position and size in machine coordinates | Design consequence |
|---|---|---|
| CRT `#screen` | x=176.91, y=134.87; 549.18 × 431.25 | The renderer mounts inside `#screen-content`. Scene coordinates are relative to this CRT content rectangle only. |
| Selector row 1 | y=630.5; x=80.44 / 239.44 / 398.44 / 557.44; each 143.13 × 246.5 | Keep all four existing selector hit areas and labels. |
| Selector row 2 | y=951.5; x=81.44 / 240.44 / 399.44 / 558.44; each 143.13 × 246.5 | Keep all four existing selector hit areas and labels. |
| COIN `#coin-button` | x=776.12, y=774.88; 62.76 × 60.24 | Existing archive-credit transaction input only. |
| HOME `#home-button` | x=750.1, y=1234.22; 114.8 × 73.57 | Game-mode safe return to the Forecourt CRT start state. |
| MEMORY / PICK UP `#memory-button` | x=174.92, y=1354.35; 553.15 × 172.3 | Physical transfer control for either an explicitly pending game item or the normal archive dispense path. |

These are source-layout measurements, not a proposal to move or resize anything. Do not place game hotspots on the whole-cabinet canvas or the browser viewport. The CRT is the changing world display; the artwork, outer body and real controls stay outside it and remain recognizable.

## 3. Entry into the game-world: a contextual archive trace

There is no separate game start page, launch button or external destination.

The intended route begins in ordinary JIHANKI:

1. The visitor opens the original cabinet application.
2. They press the existing **PHOTO** selector.
3. They open the canonical archive record `photo-02`, “A single machine under shelter”.
4. The existing record view offers a contextual **FOLLOW RETURN TRACE** action.
5. Activating that action changes only the CRT content into the Cabinet Forecourt game state. The cabinet, selector bank and physical controls remain present.
6. On later entry, the host resumes the saved game state/scene where supported; a first visit starts at `cabinet-forecourt`.

FOLLOW RETURN TRACE is a contextual relationship/action within the original record viewer. It is not a link to another page and must not use `location.href`, `game.html`, an iframe or a replacement shell.

Truth layers stay explicit. `photo-02` is documentary and remains canonical archive material. The Return Trace, Forecourt and Return Channel are authored fictional content. The photograph is an anchor for the visitor's route; it is not evidence that the pictured real machine contained the fictional mechanisms.

## 4. Machine state and CRT state are not the same thing

The cabinet's top-level view and the game's current scene are separate state domains:

| Machine/display state | CRT presentation | Expected behaviour |
|---|---|---|
| Ordinary machine home | Existing JIHANKI home/archive screen | Existing machine functions continue unchanged. |
| Archive category or record | Existing archive content and record viewer | Same canonical archive data; ordinary credits, transactions and collection behaviour. |
| Game mode / `cabinet-forecourt` | Forecourt Signal content state | Original cabinet persists; scene hotspots are displayed within CRT. |
| Game mode / `machine-interior` | Return Channel content state | Only CRT content changes; outer cabinet and controls remain unchanged. |
| Archive category temporarily opened from game mode | Existing archive content in the same CRT | Preserve the underlying game scene and save; a clearly labelled in-CRT return action restores the same scene. |
| Game Field Notebook | Separate game-local notebook subsection in the existing NOTES surface | Keep distinct from canonical Notes archive records. |
| Maintenance / service | Existing hidden maintenance terminal | Preserve its current access sequence and behaviour. It is optional, not a quest prerequisite. |

An archive selector does not reset or overwrite the game scene. The Web Developer should keep the saved game scene as the return context while a category or canonical archive record temporarily occupies the CRT. A contextual **BACK TO TRACE** action restores that scene. HOME remains the global safe return described below.

The game engine API is owned by Systems. It exposes `window.JIHANKI_GAME_ENGINE.create({ world, objects: world.objects, quests: world.quests })`, `getSnapshot()`, `subscribe()`, `performAction(actionId)` and `returnToStart()`. Its derived `machineDisplay` is rendered inside `#screen-content`; the engine does not own the cabinet shell, machine controls or audio. See `docs/JIHANKI_GAME_ENGINE_INTEGRATION.md`.

## 5. The eight existing selectors: binding table

The selectors retain their original labels, IDs and archive categories in both ordinary and game modes. They are not converted into an unrelated game-only directional pad or a new set of puzzle buttons.

| Existing selector | Existing label / category | Meaning while game mode is active |
|---|---|---|
| `#video` | VIDEO / `video` | Open existing video records as moving-image memory fragments. |
| `#photo` | PHOTO / `photo` | Open photographic archive sources and documentary image records, including `photo-02`. The contextual FOLLOW RETURN TRACE action is reached here through the canonical record viewer. |
| `#note` | UTAU / `utau` | Open existing UTAU, vocal and voice-work records. Do not invent character dialogue or anonymous voices. |
| `#yokai` | DOCS / `text` | Open documents, texts, provenance material and production notes. |
| `#music` | MUSIC / `music` | Open existing musical works and their archive context. |
| `#sound` | SOUND / `sound` | Open field recordings and listening content through the original shared audio owner. |
| `#text` | NOTES / `text-index` | Preserve the existing Notes archive. A separately labelled game Field Notebook subsection may appear in this CRT view, but must not replace or merge canonical archive notes. |
| `#other` | PERFORMANCE / `performance` | Open existing performance records and related works. |

**Binding rule:** a selector activation opens its existing archive category within the original CRT and preserves the current game scene/save as return context. Closing the archive subview or choosing BACK TO TRACE restores that same scene. The selector must not silently execute a quest action, change inventory or create an archive transaction merely because game mode is active.

The Web Developer owns the actual event wiring. The Systems engine must not hard-code archive selector mappings into quest logic.

## 6. COIN, HOME and MEMORY / PICK UP

### COIN — archive transaction input only

The physical COIN control retains its original behaviour. It accepts a machine credit through the existing machine transaction model and produces the existing accepted-credit feedback only when that transition is accepted.

COIN is not game currency, a quest key, an access token, a randomizer, a paywall or a progression gate. Cabinet Forecourt has no coin condition. Game progress, objects and notebook entries never decrement credits, alter catalogue stock, trigger a purchase, or create a transaction receipt. If a visitor inserts a credit while viewing a game state, it remains a real archive credit under the original machine rules.

### HOME — return to the stable Forecourt CRT state while in game mode

When the machine is in game mode, the existing physical HOME control calls the Systems API `engine.returnToStart()`. It returns the CRT to `cabinet-forecourt`, keeps the top-level machine view in game mode and preserves inventory, quest progress, notebook entries, flags and visited-scene history.

HOME does not navigate, reload the page, clear a save, erase the Carbon Slip, exit to another application or play a second HOME cue from the engine subscriber. The original host control owns its existing tactile HOME response; the Systems engine emits its machine-home event and the shared audio contract restores the `idle` profile without duplicating the one-shot.

Within the Return Channel, the in-CRT `channel-return` hotspot is a local scene transition back to `cabinet-forecourt`. It does not reset progress. Outside game mode, the original HOME behaviour remains unchanged.

### MEMORY / PICK UP — one physical transfer point, separate transaction domains

The original pickup control has two mutually exclusive outcomes:

| Current machine context | Physical MEMORY / PICK UP behaviour |
|---|---|
| A Carbon Slip delivery is explicitly pending in the game Forecourt | Dispatch the authored `pickup-tray` action through the game engine. Add `obj-carbon-slip` to the game-local inventory only. |
| No game delivery is pending and the visitor is using the ordinary archive | Preserve the original archive `dispense()` behaviour and its credit, stock, receipt and collection rules. |
| An archive category/record is temporarily open from a game return context | Use the ordinary archive pickup/dispense behaviour for that archive context; do not consume a game object in place of a selected archive item. |
| Maintenance/service gesture is armed | Preserve the existing hidden maintenance long-hold/sequence behaviour; do not reinterpret or shorten it as a game pickup. |

The `pickup-tray` CRT hotspot identifies that the Carbon Slip is waiting and may focus/arm the physical pickup control. It must not directly collect the object on a normal hotspot click. The actual `collect` action occurs only when the visitor activates the existing physical MEMORY / PICK UP control and the host dispatches `engine.performAction("pickup-tray")`.

Game pickup is not an archive transaction:
- no credit is spent or reserved;
- no archive stock is decremented;
- no purchase/dispense state is created;
- no purchase receipt is generated;
- nothing is added to `JIHANKI_COLLECTION` or the canonical archive;
- game object state remains in the Systems-owned game save.

If an archive transaction is pending, do not combine it with a game delivery. Serialize the physical slot so that one delivery is handled at a time and give an explicit CRT status. Repeated pickup after the Carbon Slip is already held must be safe and must not duplicate the object or reward.

The Sound Designer's agreed event mapping is deliberately distinct: a first accepted Carbon Slip collection may use the existing `takeOff` + `pickupClose` sequence, never the `ticket` cue. The physical host must avoid duplicating any button cue already emitted for the same activation. A real archive purchase keeps its original `ticket` + `takeOff` + `pickupClose` sequence.

## 7. Cabinet Forecourt: scene states inside the CRT

The existing stable identifiers are retained to protect saves and agent integrations.

### `cabinet-forecourt` — Cabinet Forecourt / surface trace

This is the initial game-world display state inside the CRT. It is not a second image of the cabinet and not an outdoor walking simulator. It presents a restrained roadside signal, the documentary archive connection, the pending game object and an entry to the return path.

The physical JIHANKI cabinet is already the outer world and must not be duplicated inside the CRT. The world data uses `environment: "crt-forecourt"` to identify the in-CRT presentation.

### `machine-interior` — Return Channel / internal service view

This is a compact CRT diagram or diagnostic view of the machine's internal geography. Present the relay plate, return pipe and paper slot as parts of the same mechanism. It is not a separately navigable room website, a first-person world, a full-viewport illustration or another application shell.

The world data uses `environment: "crt-return-channel"`. The scene transition updates the current game scene and the CRT content only.

### Hotspot geometry and actions

The `position.x` and `position.y` values in `data/game/world.json` are percentages relative to the `#screen-content` rectangle. They are not positions on the 904 × 1656 whole-cabinet canvas. Keep labels readable within the 549.18 × 431.25 CRT surface, preserve a visible title/status/feedback area, and avoid covering the original machine's physical controls.

The existing authored action IDs remain stable:

| Scene / hotspot ID | Meaning | Dispatch / state effect |
|---|---|---|
| Forecourt / `cabinet-face` | Read the cabinet/display status | Inspect action; game-local trace only. |
| Forecourt / `photo-two` | Open documentary `photo-02` | Reuse the canonical archive record viewer. |
| Forecourt / `pickup-tray` | Carbon Slip is waiting at the physical shutter | Physical MEMORY / PICK UP dispatches the collect action; hotspot alone does not collect. |
| Forecourt / `forecourt-hum` | Optional Listen interaction | Records the authored action; written response remains available. |
| Forecourt / `service-seam` | Enter the internal return path | Changes CRT state to `machine-interior`. |
| Forecourt / `forecourt-wait` | Pause | No timer, random event or hidden expiry. |
| Return Channel / `relay-plate` | Inspect the three marks | Satisfies one optional discovery condition. |
| Return Channel / `return-pipe` | Listen to the written pulse clue | Satisfies one optional condition when Listen is selected; sound playback is not tested. |
| Return Channel / `slip-slot` | Seat the Carbon Slip beside the marks | Sets `carbon-slip-seated`; optional and requires the object. |
| Return Channel / `cooling-switch` | Operate the cooling relay | Toggles `cooling-relay-on`; optional. |
| Return Channel / `three-cut-marks` | Compare the three traces | Explicit confirmation action for the optional discovery. |
| Return Channel / `channel-return` | Return to Forecourt | Local CRT scene transition; preserves game progress. |
| Return Channel / `channel-wait` | Pause by the pipe | No timer or timed gate. |

## 8. Optional discovery — The Three Marks

- **ID:** `quest-three-marks`
- **Truth layer:** fictional
- **Availability:** optional / discoverable after entering the Return Channel
- **Confirmation action:** select `three-cut-marks` / “Compare the three marks”

The existing quest keeps its three deterministic completion conditions:

1. Retrieve `obj-carbon-slip` using the physical MEMORY / PICK UP control.
2. Inspect `relay-plate`.
3. Select LISTEN at `return-pipe`.

The engine records the third condition as the accepted Listen interaction (`sound-heard`), not proof that audio reached a human listener. The written response describes the three pulses and pause. Muted audio, unavailable speakers, blocked playback or volume level cannot prevent progression.

The compare action is non-punitive. Before all conditions are met it gives a practical hint; it does not consume the slip, lock the scene or create a fail state. After completion it reports that the pattern is already recorded and does not duplicate the reward.

Seating the paper at `slip-slot`, operating the cooling relay, waiting and ambient playback remain optional. No timer, rapid clicking, random chance, coin insertion or external clock affects the quest.

The object supplies a physical pattern; the relay gives it a second reference; the pipe response adds a readable rhythm. Their comparison is a small act of personal archaeology inside the authored machine-space. It is not a claim about the construction of the real photographed machine.

## 9. Objects, notebook and truth layers

| Material | Truth layer | State domain |
|---|---|---|
| `photo-02` — “A single machine under shelter” | Documentary | Canonical archive record and source media; referenced by stable ID only. |
| Cabinet Forecourt and Return Channel | Fictional | Game scene/display definitions and separate game save. |
| Carbon Slip | Fictional | Game inventory, retrieved through the physical pickup control. |
| Return-Channel Rubbing | Fictional | Game reward/inventory and discovery note; not a purchase receipt or archive collection item. |
| The Three Marks | Fictional | Optional quest state in the game engine. |
| Visitor-authored field impression | Interpretive | Browser-local game notebook; never merged into the shared archive. |

The Systems engine adds `completionText` to its game-local notebook as a `discovery` note with the quest's truth layer. The Return-Channel Rubbing is a separate game inventory reward. The NOTES selector must preserve canonical Notes and may expose the game Field Notebook as a clearly distinct subsection in the same CRT.

The game notebook is not the physical purchase receipt printer. A purchase receipt is created only by the existing accepted archive transaction. Do not issue a receipt code, transaction event or archive collection entry for a fictional discovery.

Satyam 1 remains outside this vertical slice. Do not substitute it for `photo-02` or merge its documentary trace into the fictional Return Channel.

## 10. Shared machine sound and mute

There is one sound owner: the original application's `window.JIHANKI_AUDIO` in `js/audio.js`. Do not create a game-only audio context, ambient player, mute button or preference.

Use the existing sound profiles as follows:

| CRT / machine state | Existing profile |
|---|---|
| Stable Cabinet Forecourt and HOME return | `idle` |
| Return Channel / internal service view | `service` |
| Close inspection or archive record reading | `reading` |
| Archive category browsing | `browsing` |
| Game inventory / Field Notebook | `collection` |

Follow the Sound Designer's event mapping: `scene-entered` changes the profile without a transition sting or loop restart; `machine-home` restores `idle`; `sound-heard` displays the written response but starts no new field recording; quest completion and bookkeeping remain silent by default. The host control owns tactile button/HOME cues, so engine subscription must not play them twice.

Carbon Slip retrieval may play the existing `takeOff` + `pickupClose` sequence once on the accepted `obj-carbon-slip` collection event, excluding quest-reward collections. Do not use `ticket`; that is reserved for an actual archive dispense. All sound stays optional and mute-safe.

## 11. Accessibility and pacing

- Keep the eight physical selector hit areas and labels unchanged. They are familiar machine inputs, not newly assigned directional controls.
- Every CRT hotspot is a labelled control with adequate touch target, keyboard focus and visible focus feedback.
- Pointer, touch and keyboard activation must dispatch the same authored action.
- Do not hijack keyboard or browser controls outside the CRT interaction context.
- Preserve focus when archive subviews close and restore the current game scene.
- The Return Channel's pulse clue is fully described in text.
- Reduced motion must preserve all scene information and hotspot positions.
- No clue depends on colour alone, audio alone, a timing window, random chance or pixel-perfect pointer placement.
- Waiting is a pause, not a gate.
- Storage failures must be reported honestly; do not imply account sync or server persistence.

**Pacing target:** approximately 5–10 minutes for an unfamiliar first visit, paced by observation rather than waiting. This remains an unmeasured target. Do not add mandatory delays or repetitive actions to force a duration.

## 12. Role handoffs

### Web Developer — player-facing host and control binding

1. Make `index.html` the only player-facing application and remove the separate `game.html` launch destination.
2. Mount the Systems `machineDisplay` renderer inside `#screen-content`; keep the original artwork, shell and controls visible.
3. Implement PHOTO → canonical `photo-02` → FOLLOW RETURN TRACE in the existing archive record viewer.
4. Implement the eight-selector table in §5. In game mode, open the original category within the same CRT and preserve the underlying game scene as return context.
5. Dispatch the pickup-tray collect action from `#memory-button` only when the game delivery is explicitly pending; otherwise preserve normal archive dispense and service gesture behaviour.
6. In game mode, route `#home-button` to `engine.returnToStart()` without exiting game mode or clearing save.
7. Keep COIN on its existing accepted-credit path only.
8. Make NOTES preserve the canonical Notes archive while providing a distinct game Field Notebook subsection.
9. Keep the original machine's keyboard, touch, accessibility, reduced-motion and sound controls authoritative.

### Systems Engineer — game-state API

1. Preserve the current public API and stable scene/object/quest/action IDs.
2. Keep game inventory, notebook, quest state and save keys isolated from credits, archive collection, receipts, stock and machine view state.
3. Ensure the `pickup-tray` action can be called by the host's physical pickup handler and that repeated collection is safe.
4. Preserve scene state when the host temporarily displays archive content.
5. Keep `returnToStart()` unconditional and save-preserving for physical HOME.

### Sound Designer — one shared audio owner

1. Preserve the original `JIHANKI_AUDIO` instance and mute preference.
2. Map forecourt/internal/reading/archive/notebook states to existing profiles only.
3. Keep Carbon Slip pickup distinct from archive purchase sound; no ticket cue for a game object.
4. Suppress duplicate cues when the physical host control has already emitted feedback.

### QA Engineer — independent architecture and control verification

1. Treat any separate playable page, iframe or full-page game shell as P0.
2. Verify the original cabinet remains present through all CRT game and archive subviews.
3. Test all eight selectors, category return context, COIN, HOME and physical pickup.
4. Verify the Carbon Slip path leaves credits, stock, purchase receipts and canonical collections unchanged.
5. Verify ordinary archive dispense still runs its original purchase/receipt sequence.
6. Verify HOME returns to the Forecourt scene without losing state and that the Return Channel local return also works.
7. Verify muted Listen progression, notebook separation, maintenance access, keyboard, touch and reduced motion.

## 13. Content acceptance checklist

- [x] The two original scene IDs remain stable and are defined as CRT content states.
- [x] The physical cabinet is the persistent world frame; scene data no longer asks for a duplicate cabinet image.
- [x] All eight existing selector labels/categories retain their archive responsibility and have explicit game-mode semantics.
- [x] COIN remains transaction-only and is not a game gate.
- [x] HOME returns to the stable Forecourt CRT state while preserving game mode and progress.
- [x] MEMORY / PICK UP is the actual Carbon Slip transfer control, separate from archive purchase and receipt logic.
- [x] Documentary, fictional and interpretive material remain distinct.
- [x] The optional Three Marks quest retains its three deterministic conditions and written Listen equivalent.
- [x] The game Field Notebook/reward remain distinct from purchase receipts and canonical archive collections.
- [ ] Web host integration and engine/control wiring are implemented.
- [ ] QA browser tests confirm the cabinet remains present throughout the complete loop.
- [ ] An unfamiliar-player session verifies discoverability and the 5–10-minute pacing target.

**Design handoff:** This document defines player experience and control semantics. It does not certify that the Web Developer's renderer has been mounted, that all physical controls are wired, or that browser/device QA has passed.
