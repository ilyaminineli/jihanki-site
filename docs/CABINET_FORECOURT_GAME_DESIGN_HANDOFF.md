# Game Designer Handoff — Machine-Hosted Cabinet Forecourt

**Role:** Game Designer  
**Branch:** `docs/art-game-direction-and-milestones`  
**Latest shared branch inspected:** `d1c6c6995a19610b0c12abf94cdaccc8b871c45b`  
**Status:** Design/data contract corrected to the latest QA state map; remaining host work handed to Web Developer  
**Owned paths:** `data/game/world.json`, `docs/CABINET_FORECOURT_GAME_DESIGN.md`, this handoff

## 1. Owner decision applied

JIHANKI is one application and one vending machine. The original cabinet is the persistent player-facing world; all game scenes are rendered inside its CRT. No separate game homepage, full-page shell, iframe or navigation away from the original application is approved.

Game entry remains contextual: **PHOTO → canonical `photo-02` record → FOLLOW RETURN TRACE**. Physical selectors are reused in place with an authored state-specific machine grammar; no second game-control bank is added.

## 2. Current implementation inspected

At the latest branch revision inspected:

- `index.html` remains the player-facing application and loads the integrated game engine and `js/game/cabinet-host.mjs`.
- `game.html` redirects to `index.html`; it is not the playable destination.
- `js/game/cabinet-host.mjs` mounts game scenes inside `#screen-content` and renders the Forecourt/Return Channel content as CRT states.
- The host adds **FOLLOW RETURN TRACE** to canonical `photo-02` and keeps the current game scene/save in its own state.
- The host currently does **not yet implement** the state-specific physical selector mapping required by the latest QA test: the latest inspected adapter contains the game hotspots/panels, but not all product-button bindings, state labels and accessible-name updates.
- The physical HOME handler currently calls `engine.returnToStart()` and renders Forecourt regardless of the current scene. It does not yet implement the second HOME transition from Forecourt to ordinary machine home.
- The Web Developer's latest commit `d1c6c69` routes MEMORY / PICK UP in Return Channel to the game Pocket, without archive dispense.
- The same adapter suppresses a second Forecourt pickup when Carbon Slip is already held, displays the explicit already-retrieved status and stops the click from reaching archive dispense.
- A pending archive purchase is checked before game pickup. When pending, the handler returns without consuming the event, leaving the original machine dispense handler available.
- Maintenance state, ordinary/archive view and the original service long-hold path are preserved by the current guards.
- COIN remains owned by `js/machine.js`; the game adapter does not treat it as game currency.
- The shared `window.JIHANKI_AUDIO` remains the only audio owner.

This is source inspection, not a real browser/device playtest.

## 3. Files changed by the Game Designer

### `data/game/world.json`

- Preserved the world ID, both stable scene IDs, all current hotspot IDs, object IDs, quest ID and canonical archive reference `photo-02`.
- Kept `environment: "crt-forecourt"` and `environment: "crt-return-channel"` to identify in-CRT content states, not duplicate cabinet art or separate rooms.
- Updated world/scene orientation text to match contextual PHOTO entry, Forecourt/Return Channel selector states and two-stage HOME.
- Clarified that the Carbon Slip is fictional and retrieved through physical MEMORY / PICK UP without spending credits, consuming archive stock or creating a purchase receipt.
- Preserved the optional Three Marks conditions: collect Carbon Slip, inspect `relay-plate`, select Listen at `return-pipe`.
- Preserved the written pulse response; actual playback is not a progression requirement.
- Kept slip-slot use and cooling-relay operation optional.

### `docs/CABINET_FORECOURT_GAME_DESIGN.md`

- Replaced the earlier archive-only selector interpretation with the newer state-specific physical selector map now required by QA.
- Added both Forecourt and Return Channel maps using the original eight physical controls.
- Specified that the original archive labels/handlers are restored on exiting game mode; the controls are not duplicated.
- Specified two-stage HOME: Return Channel → Forecourt via `engine.returnToStart()`, then Forecourt → ordinary machine home/archive through the original machine HOME path, with game save preserved.
- Specified that MEMORY / PICK UP in Return Channel opens Pocket; in Forecourt it retrieves only the pending Carbon Slip; repeated pickup is suppressed; maintenance/archive transactions retain priority.
- Kept the Pocket/Field Notebook, game inventory, quest, notes and rewards distinct from canonical archive data, archive collections and receipts.

### `docs/CABINET_FORECOURT_GAME_DESIGN_HANDOFF.md`

Updated this durable role handoff with latest source inspection, CI findings and explicit Web implementation requests.

## 4. Previous work salvaged

- Both original scene IDs and all stable spot/action IDs.
- Canonical documentary archive source `photo-02`.
- Fictional Carbon Slip and Return-Channel Rubbing.
- Optional Three Marks discovery and its deterministic three-condition logic.
- Optional slip-slot and cooling-relay interactions.
- Text equivalent for the return-pipe listening clue.
- Game-local save, inventory and Field Notebook concepts.
- Documentary, fictional and interpretive truth-layer separation.
- Systems engine and save APIs.

No canonical archive record, source media, original selector element, purchase transaction, archive collection or maintenance code was modified by this role.

## 5. Delivered physical-control design

### Forecourt

1. `#video` → FACE / inspect cabinet.
2. `#photo` → PHOTO / canonical `photo-02`.
3. `#note` → LISTEN / `forecourt-hum`.
4. `#yokai` → SEAM / enter Return Channel.
5. `#music` → WAIT.
6. `#sound` → STATUS panel.
7. `#text` → POCKET.
8. `#other` → NOTEBOOK.

### Return Channel

1. `#video` → RELAY / `relay-plate`.
2. `#photo` → PIPE / `return-pipe` Listen.
3. `#note` → USE SLIP / `slip-slot`.
4. `#yokai` → COOLING / `cooling-switch`.
5. `#music` → COMPARE / `three-cut-marks`.
6. `#sound` → WAIT.
7. `#text` → POCKET.
8. `#other` → NOTEBOOK.

The physical selector elements remain the original controls; only their contextual labels/actions change while the game is active. Ordinary archive mode restores the original VIDEO, PHOTO, UTAU, DOCS, MUSIC, SOUND, NOTES and PERFORMANCE categories.

## 6. Outstanding cross-role handoffs

### Web Developer — remaining selector and HOME integration

1. Bind the original eight `.product` controls (or the existing product container) when game mode becomes active.
2. Apply the exact Forecourt and Return Channel labels/actions in §5. Update accessible names along with visible text; keep hit areas and positions unchanged.
3. Route each selector to the corresponding engine action or game panel; preserve the in-CRT hotspots as alternate direct access if desired.
4. On exit from game mode, restore the original labels and normal `js/machine.js` archive handlers.
5. HOME from Return Channel must call `engine.returnToStart()`, preserving progress and staying in game mode at Forecourt.
6. HOME from Forecourt must set `gameMode = false` and then invoke the original machine HOME path to restore ordinary machine home/archive. Do not reset the engine/save.
7. Preserve the current correct MEMORY / PICK UP logic: Return Channel opens Pocket; Forecourt collects pending Carbon Slip; already-held suppresses archive dispense; pending archive transaction and maintenance take priority.
8. Keep COIN machine-owned and preserve shared sound/mute behaviour.

### Systems Engineer

- Keep `returnToStart()` unconditional and progress-preserving; it returns the CRT to `cabinet-forecourt`.
- Keep game objects, notebook, quest flags and saves separate from archive records, collections, stock, credits and receipts.
- Preserve stable scene/action/condition IDs.

### Sound Designer

- Keep `window.JIHANKI_AUDIO` as the only sound owner and preserve the shared mute preference.
- Forecourt uses `idle`; Return Channel uses `service`; Pocket/Notebook use the existing `collection` profile.
- Carbon Slip uses the pickup-only `takeOff` + `pickupClose` sequence. Do not emit `ticket` for a game object or duplicate physical control feedback.

### QA Engineer

- Verify the dynamic physical selector map and restoration of archive labels outside game mode.
- Verify both HOME stages preserve save state and remain inside the same application.
- Verify Return Channel pickup opens Pocket, and repeated Forecourt pickup does not dispense a random archive item.
- Verify pending purchase and maintenance paths retain original machine behaviour.
- Then perform real desktop/mobile, keyboard/touch, accessibility, audio and unfamiliar-player playtests.

## 7. Verification and limits

Source-level checks performed:
- Inspected the latest shared branch and current Web host adapter.
- Confirmed `index.html` loads the integrated host and that the legacy `game.html` points back to the canonical app.
- Confirmed the contextual PHOTO record action exists and no generic game launcher is used.
- Confirmed the current Web adapter handles pending transaction priority, Return Channel Pocket access and duplicate Forecourt pickup suppression.
- Confirmed the current Web adapter's two remaining gaps: state-specific selector binding and two-stage HOME exit.
- Parse-checked the revised `data/game/world.json`.

CI checkpoint before the latest Web commit:
- Archive validation passed on branch commit `92e1ee4a0e912621710f174f625c36fbe18bff29`.
- QA baseline on commit `803c062652cc74d6fadd5f571204b98a344cd3da` reported **72 passed, 4 failed (76 total)**. The failing architecture tests concerned two-stage HOME, the physical selector map, Return Channel Pocket and duplicate pickup suppression. The Web Developer's later commit `d1c6c69` addresses the Return Channel Pocket and duplicate-pickup failures. The state-specific selector host binding and two-stage HOME remain unimplemented in the latest inspected adapter.
- The design table in this commit now specifies the exact selector rows expected by QA. A fresh QA run after the next Web integration commit is required.

Not performed by this role:
- No local checkout or local `git status`.
- No real browser/device playtest or screenshot verification.
- No unfamiliar-player session or measured 5–10-minute pacing test.
- No merge or deployment.

The project owner retains the final acceptance decision.
