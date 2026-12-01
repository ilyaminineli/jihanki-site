# Game Designer Handoff — Machine-Hosted Cabinet Forecourt

**Role:** Game Designer  
**Branch:** `docs/art-game-direction-and-milestones`  
**Latest shared branch inspected:** `d34341b675e0285b73bcfba0ec73bc5faedd32c7`  
**Status:** Game content and design contract corrected; latest Web host transaction-arbitration change inspected  
**Owned paths:** `data/game/world.json`, `docs/CABINET_FORECOURT_GAME_DESIGN.md`, this handoff

## 1. Owner decision applied

JIHANKI is one application and one machine. The original vending machine remains the persistent player-facing world. All game scenes are content states in the original CRT. A separate game website, page, shell, iframe or replacement control set is not an approved play destination.

Entry is contextual to the existing PHOTO archive path: **PHOTO → canonical `photo-02` record → FOLLOW RETURN TRACE**. The visitor remains inside `index.html`.

## 2. Current implementation inspected

At the latest shared revision inspected:

- `index.html` contains the original machine and loads the in-CRT host adapter; it has no link to `game.html` as a play destination.
- `game.html` is a redirect to `index.html`, not a playable game shell.
- `js/game/cabinet-host.mjs` mounts game scenes in `#screen-content`, renders in-CRT hotspots and Pocket/Notebook/Status panels, and adds FOLLOW RETURN TRACE to the canonical `photo-02` record.
- The host adapter does not repurpose the physical selector bank. The original selector handlers continue opening the original archive categories. A BACK TO TRACE control restores the previously active game scene when a category/record temporarily occupies the CRT.
- The NOTES category can expose a separate GAME FIELD NOTEBOOK action. It does not replace canonical Notes.
- The adapter does not intercept COIN. The original `js/machine.js` handler continues to call `acceptCoin("physical")`; credits remain archive credits.
- The physical HOME control calls `engine.returnToStart()` while game mode is active. It returns to the stable `cabinet-forecourt` CRT scene and preserves game progress.
- The physical MEMORY / PICK UP control has an explicit `pendingGameDelivery(data)` predicate, checks `purchasePending` / pending transaction status and the maintenance state, verifies the Forecourt scene and that Carbon Slip is not already held, then dispatches `engine.performAction("pickup-tray")`.
- The Web Developer's latest transaction guard currently consumes a physical pickup click while an archive transaction is pending and announces that the game delivery will wait. Because the original machine's dispense handler is registered on the same control, this must be checked: the owner experience requires the pending archive dispense to complete first, not be blocked by the game adapter. See the Web handoff below.
- The shared `window.JIHANKI_AUDIO` remains the audio owner. Game pickup uses the pickup-only sequence and does not use the purchase ticket cue.

This is source inspection, not a real browser/device playtest.

## 3. Files changed by the Game Designer

### `data/game/world.json`

- Preserved the world ID, both stable scene IDs, all current hotspot IDs, object IDs, quest ID and canonical archive reference `photo-02`.
- Kept `environment: "crt-forecourt"` and `environment: "crt-return-channel"` so these scene identifiers describe in-CRT content states rather than duplicate cabinet or separate room environments.
- Corrected the world and scene orientation text: entry comes from the canonical PHOTO record and FOLLOW RETURN TRACE; HOME returns to the starting Forecourt CRT state and preserves progress.
- Clarified that the Carbon Slip is fictional and retrieved through physical MEMORY / PICK UP without spending credits, consuming archive stock or creating a purchase receipt.
- Preserved the optional Three Marks condition set: collect Carbon Slip, inspect `relay-plate`, select Listen at `return-pipe`.
- Preserved the written pulse response; actual playback is not a progression requirement.
- Kept slip-slot use and cooling-relay operation optional.

### `docs/CABINET_FORECOURT_GAME_DESIGN.md`

- Replaced the earlier, superseded idea of context-sensitive physical selector labels with a stable mapping: VIDEO, PHOTO, UTAU, DOCS, MUSIC, SOUND, NOTES and PERFORMANCE remain the physical categories in game mode.
- Specified that game-specific actions belong to in-CRT hotspots and panels.
- Specified the contextual PHOTO → `photo-02` → FOLLOW RETURN TRACE entry.
- Corrected HOME to call `engine.returnToStart()` and stay in game mode at `cabinet-forecourt`.
- Defined COIN as the original, unmodified archive-credit control.
- Defined explicit pending-delivery guards for game pickup and archive transaction priority.
- Kept the game Pocket/Field Notebook, inventory, quest, notebook discoveries and rewards distinct from canonical archive data, archive collections and receipts.

### `docs/CABINET_FORECOURT_GAME_DESIGN_HANDOFF.md`

Updated this role-specific handoff with the source-level host review, QA results and remaining Web-owned event-ordering check.

## 4. Previous work salvaged

- The original two connected scenes and all stable IDs.
- Canonical documentary archive source `photo-02`.
- Fictional Carbon Slip and Return-Channel Rubbing.
- Optional Three Marks discovery and its deterministic three-condition logic.
- Optional slip-slot and cooling-relay interactions.
- Text equivalent for the return-pipe listening clue.
- Game-local save, inventory and Field Notebook concepts.
- Documentary, fictional and interpretive truth-layer separation.
- Systems engine and save APIs.

No canonical archive record, source media, original selector, purchase transaction, archive collection or maintenance code was modified by this role.

## 5. Corrected selector contract

All eight physical selectors retain their original labels and archive-category handlers while the game is active:

- VIDEO → `video`
- PHOTO → `photo`
- UTAU → `utau`
- DOCS → `text`
- MUSIC → `music`
- SOUND → `sound`
- NOTES → `text-index` (with GAME FIELD NOTEBOOK offered separately)
- PERFORMANCE → `performance`

The CRT itself owns scene hotspots: inspect, listen, use, operate, compare, enter and wait. The physical selector bank is not converted into a parallel game control row. Returning from an archive view restores the same current game scene.

## 6. Outstanding cross-role handoffs

### Web Developer — physical pickup must yield to a pending archive dispense

The current adapter's explicit `pendingGameDelivery(data)` predicate and `purchasePending` guard are useful. However, the branch version inspected shows the pending-purchase branch calling `event.preventDefault()` and `event.stopImmediatePropagation()`. Since the original machine's `#memory-button` click handler is registered in `js/machine.js`, this prevents its original archive `dispense()` handler from completing a pending purchase while the game CRT is active.

Required behaviour:
1. When maintenance is active, leave the original service gesture/handler alone.
2. When the ordinary archive/category/record view is displayed, leave the original archive dispense handler alone.
3. When the game view is active but an archive purchase is pending, allow the original machine handler to complete that pending archive dispense; do not consume the click as a game pickup.
4. Only when no archive transaction is pending, the Forecourt CRT is active, the Carbon Slip is not already held and `pickup-tray` is present should the host consume the click and dispatch `engine.performAction("pickup-tray")`.
5. Preserve the original `pointerdown` long-hold path for maintenance.
6. Re-run the machine-host architecture suite and add a browser check for a pending archive purchase followed by Carbon Slip pickup.

Do not remove the explicit pending-delivery predicate or bypass the machine purchase model. This is a Web-owned host event-ordering fix; the Game Designer has not changed the adapter.

### Systems Engineer

- Keep the engine return contract unconditional and progress-preserving: `returnToStart()` returns to `cabinet-forecourt` without resetting game save state.
- Keep game objects, notebook, quest flags and saves separate from archive data, stock, credits and receipts.
- Preserve the stable authored action and condition IDs.

### Sound Designer

- Keep `window.JIHANKI_AUDIO` as the sole audio owner and preserve the shared mute preference.
- Forecourt uses `idle`; Return Channel uses `service`; archive reading/browsing and game collection use the existing profiles.
- Carbon Slip uses the pickup-only `takeOff` + `pickupClose` sequence. Do not emit `ticket` for a game object or duplicate physical control feedback.

### QA Engineer

- Test the original cabinet as the persistent frame, in-CRT scene states, canonical PHOTO entry, the eight original selectors, COIN, HOME, pickup, Pocket, Notebook, archive category return, receipts, maintenance, keyboard, touch and reduced motion.
- Test that a pending archive transaction completes before any game delivery.
- Test that Carbon Slip collection changes only game save state.
- Keep the architecture P0 if the visitor can only play through a separate page, iframe or second shell.

## 7. Verification and limits

Source-level checks performed:
- Inspected the latest shared branch revision and current adapter/machine handler.
- Confirmed `index.html` loads the integrated host and contains no separate game play link.
- Confirmed `game.html` redirects to the canonical machine application.
- Confirmed the current adapter has contextual FOLLOW RETURN TRACE entry and calls `engine.returnToStart()` for physical HOME.
- Confirmed current host has a named `pendingGameDelivery(data)` check and reads the machine's pending purchase state before attempting game pickup.
- Parse-checked the updated `data/game/world.json` before committing.

CI status at the latest run inspected before this revision:
- Archive validation passed on Game Designer commit `932fbd375141be6f70a0bbc73865e167b76474e2`.
- QA baseline reported 72/73 tests passing on the same commit. The only failure was the selector table's exact three-column header text; the selector mapping content was present but the header did not match QA's required `| Existing selector | Existing label / category | Meaning while game mode is active |`.
- The pending purchase/dispense guard and physical pickup ordering now pass the automated assertion: the host returns without consuming the event while `purchasePending` is true, leaving the original `js/machine.js` dispense handler available.
- The present documentation correction aligns the table header and combines label/category in the required column. A fresh QA run is required to confirm the final result.

Not performed by this role:
- No local checkout or local `git status`.
- No real browser/device playtest or screenshot verification.
- No unfamiliar-player session or measured 5–10-minute pacing test.
- No merge or deployment.

The project owner retains the final acceptance decision.
