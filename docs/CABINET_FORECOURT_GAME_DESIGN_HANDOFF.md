# Game Designer Handoff — Machine-Hosted Cabinet Forecourt

**Role:** Game Designer  
**Branch:** `docs/art-game-direction-and-milestones`  
**Latest shared branch inspected for this handoff:** `7c079063cfab736521a22abcdfc4c7edb880c9d9`  
**Status:** Design/data correction committed; browser acceptance remains QA-owned  
**Owned paths:** `data/game/world.json`, `docs/CABINET_FORECOURT_GAME_DESIGN.md`, this handoff

## 1. Owner decision applied

JIHANKI is one application and one machine. The original cabinet remains the player-facing world frame. Game scenes render inside the existing CRT. There is no separate playable destination, full-page game shell, iframe or duplicated physical-control set.

The standalone implementation is legacy material, not the approved player-facing architecture. On the inspected branch, `index.html` loads the in-CRT host adapter; `game.html` redirects to `index.html`.

## 2. Current implementation inspected

The latest branch revision inspected for this handoff includes the Web Developer's new host work:

- `index.html` loads `css/crt-game.css`, the Systems game modules and `js/game/cabinet-host.mjs`. It no longer contains the external `game.html` launch link.
- `js/game/cabinet-host.mjs` mounts game content inside `#screen-content` and uses the existing selector bank, COIN, HOME and MEMORY / PICK UP controls.
- The host adapter uses state-specific selector bindings: FACE / PHOTO / LISTEN / SEAM / WAIT / STATUS in Forecourt; RELAY / PIPE / USE SLIP / COOLING / COMPARE / WAIT in Return Channel; POCKET and NOTEBOOK remain available as the seventh and eighth selectors.
- The adapter maps the physical pickup control to `pickup-tray` in Forecourt; in Return Channel it opens the Pocket.
- The adapter intercepts COIN during active game mode with “no coin required” feedback. The ordinary machine handler is restored when game mode ends.
- The adapter uses the physical HOME control to return from Return Channel to Forecourt and, from Forecourt, leave game mode to ordinary machine home. It preserves the engine instance and save.
- `game.html` is a redirect back to `index.html`, not a playable game shell. The old `js/game/app.mjs` remains a legacy separate-page renderer and is not loaded by the canonical `index.html`.
- `sw.js` precaches the new CRT stylesheet, host adapter, engine modules and world data.

This is source inspection, not proof of a successful browser session. The Web host integration is present in code but still requires independent QA.

## 3. Files changed by the Game Designer

### `data/game/world.json`

- Preserved stable scene IDs `cabinet-forecourt` and `machine-interior`, all current hotspot IDs, object IDs, quest ID and documentary archive reference `photo-02`.
- Replaced the old environment identifiers with `crt-forecourt` and `crt-return-channel`; scene descriptions now describe screen content rather than a duplicate cabinet or a separate walkable room.
- Reframed the Carbon Slip as an object waiting behind the physical pickup shutter. The in-CRT hotspot does not replace the MEMORY / PICK UP control.
- Kept the optional Three Marks conditions: collect Carbon Slip, inspect `relay-plate`, select Listen at `return-pipe`.
- Kept the written pulse response so actual audio playback is never required.
- Kept the paper-slot use and cooling relay optional.
- Clarified that the Return-Channel Rubbing and completion note are fictional, game-local outputs, not archive collection items or purchase receipts.

### `docs/CABINET_FORECOURT_GAME_DESIGN.md`

Added the measured cabinet/CRT geometry and explicit semantics for:
- the in-CRT OPEN MACHINE TRACE operation;
- ordinary archive selectors versus the context-specific Forecourt and Return Channel selector tables;
- COIN as archive-credit input only;
- the two-stage HOME return through Forecourt and ordinary machine home;
- MEMORY / PICK UP as game-object transfer without archive transactions;
- game Pocket and Field Notebook separated from archive collection and canonical Notes;
- in-CRT scene transitions, shared audio and truth-layer boundaries.

### `docs/CABINET_FORECOURT_GAME_DESIGN_HANDOFF.md`

Added this persistent role handoff and recorded the current Web/Sound/Systems integration boundaries.

## 4. Previous work salvaged

- The two connected scene IDs and stable authored action IDs.
- Canonical documentary archive record `photo-02`.
- Fictional Carbon Slip and Return-Channel Rubbing.
- Optional Three Marks quest and deterministic conditions.
- Optional slip-slot use and cooling-relay operation.
- The text equivalent of the return-pipe pulse clue.
- Game-local notebook and the distinction between documentary, fictional and interpretive material.
- Systems engine API and versioned game-save domain.

No source archive record, source media, original physical selector, purchase transaction, archive collection or maintenance module was modified by this role.

## 5. Control semantics delivered

The context-sensitive selector tables in the design document match the current Web adapter's authored control set:

- Forecourt: FACE, PHOTO, LISTEN, SEAM, WAIT, STATUS, POCKET, NOTEBOOK.
- Return Channel: RELAY, PIPE, USE SLIP, COOLING, COMPARE, WAIT, POCKET, NOTEBOOK.
- Ordinary archive mode restores VIDEO, PHOTO, UTAU, DOCS, MUSIC, SOUND, NOTES and PERFORMANCE.

The physical MEMORY / PICK UP control dispatches the Carbon Slip action only while the game delivery is pending in Forecourt; normal archive dispense returns when game mode ends. COIN never becomes game currency. The current adapter explains that no coin is required while game mode is active.

## 6. Cross-role handoffs and reconciliation items

### Web Developer

- Preserve the in-CRT mount and existing physical controls.
- Keep the state-specific selector mapping and restore ordinary archive labels outside game mode.
- Keep the physical pickup arbitration; it must not call archive `dispense()` for Carbon Slip.
- Consider routing the Return Channel HOME through `engine.returnToStart()` rather than directly invoking the `channel-return` hotspot, so the host follows the Systems API's unconditional return contract.
- Keep the game save intact when leaving game mode to ordinary machine home.
- Do not reintroduce a link or navigation to `game.html`.

### Systems Engineer

- The current Systems handoff describes HOME as returning to the starting scene while remaining in game mode. The Web adapter implements a two-stage machine return: internal scene → Forecourt; second HOME at Forecourt → ordinary machine home. Align the machine-state contract and event naming with this explicit two-stage behaviour without clearing game state.
- Preserve the game-only save, inventory and notebook domains.

### Sound Designer

- Keep `window.JIHANKI_AUDIO` as the only audio owner.
- Preserve Forecourt `idle`, Return Channel `service`, record `reading`, Pocket/Notebook `collection` profiles.
- Carbon Slip pickup must use the pickup-only sequence, never the archive ticket cue; prevent duplicate physical-control/event cues.

### QA Engineer

- Verify the actual original cabinet and CRT in browser; source inspection alone is insufficient.
- Exercise both selector sets, Pocket/Notebook, COIN feedback, pickup arbitration, both HOME stages and ordinary archive restoration.
- Verify no credits, stock, receipts or archive collection change on Carbon Slip retrieval.
- Verify the old `game.html` redirect cannot present a separately playable shell.

## 7. Verification boundary

Performed for the Game Designer contribution:
- Inspected the latest shared remote branch and current Web host adapter, engine contract and Sound Designer handoff.
- Confirmed source-level `index.html` no longer contains a `game.html` launch link.
- Confirmed `game.html` is a redirect to the original application.
- Parse-checked the updated `data/game/world.json` before commit.
- Updated only Game Designer-owned content and documentation.

Not performed by this role:
- no local checkout or local `git status`;
- no browser/device playtest or screenshot verification;
- no independent execution of the full QA or CI suite after the Web host changes;
- no unfamiliar-player session or measured play-duration test.

No merge or deployment was performed. The project owner retains the final acceptance decision.
