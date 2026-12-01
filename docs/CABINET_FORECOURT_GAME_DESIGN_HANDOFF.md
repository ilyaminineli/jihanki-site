# Game Designer Handoff — Machine-Hosted Cabinet Forecourt

**Role:** Game Designer  
**Branch:** `docs/art-game-direction-and-milestones`  
**Latest shared branch inspected before this handoff:** 7d08981cf957b938b91e4f266b9779d71b287e9d  
**Status:** Design/content correction committed; host integration remains Web Developer-owned  
**Owned paths:** `data/game/world.json`, `docs/CABINET_FORECOURT_GAME_DESIGN.md`, this handoff

## 1. Owner decision applied

JIHANKI is one application and one machine. The original cabinet is the persistent world frame. All game scenes are CRT content states inside `#screen-content`. There is no separate playable page, launch screen, iframe, replacement shell or duplicated game-control row.

The old standalone implementation is treated as a source of reusable game content and logic, not as an approved player-facing destination.

## 2. Current branch findings

At the branch state reviewed for this correction:

- `index.html` still contains the original cabinet artwork, CRT, eight selectors, COIN, HOME and MEMORY / PICK UP controls.
- The existing selector/category mapping is VIDEO/`video`, PHOTO/`photo`, UTAU/`utau`, DOCS/`text`, MUSIC/`music`, SOUND/`sound`, NOTES/`text-index`, and PERFORMANCE/`performance`.
- The CRT content surface is `#screen-content` inside `#screen`; its source geometry is documented in the design file.
- The prior scene data still used `environment: "cabinet-forecourt"` and `environment: "machine-interior"`, which were also used by the legacy separate-page renderer to draw a duplicate full-height cabinet or a standalone scene environment. Those environment identifiers have now been changed to explicit CRT display-state identifiers.
- The Systems Engineer has added the public `window.JIHANKI_GAME_ENGINE` API, derived `machineDisplay` snapshot, `performAction()`, `returnToStart()`, subscription and separate game-save domain. See `docs/JIHANKI_GAME_ENGINE_INTEGRATION.md`.
- The Sound Designer has added an engine-event sound mapping. The agreed owner is the original `window.JIHANKI_AUDIO`; game events must not instantiate a second loop or duplicate the existing host control sounds.
- The Web Developer still owns `index.html`, the in-CRT renderer, host control event wiring and removal/deprecation of the standalone launch path.
- QA owns the machine-host architecture tests and browser/acceptance report.

The branch was inspected through remote GitHub repository operations. No local checkout was available, so this handoff makes no claim about local `git status` or uncommitted files.

## 3. Files changed by the Game Designer

### `data/game/world.json`

- Preserved stable scene IDs `cabinet-forecourt` and `machine-interior`, hotspot IDs, object IDs, quest ID and the canonical archive reference `photo-02`.
- Changed the scene environment identifiers to `crt-forecourt` and `crt-return-channel`; descriptions explicitly state that the CRT content must not redraw the outer cabinet or create an independent room/application.
- Reworded the Forecourt and Return Channel descriptions, labels and responses as views of one machine.
- Kept the Carbon Slip and Return-Channel Rubbing fictional and separate from the documentary archive.
- Kept the optional Three Marks conditions: collect Carbon Slip, inspect `relay-plate`, select Listen at `return-pipe`.
- Identified the physical MEMORY / PICK UP control as the actual dispatch surface for the `pickup-tray` collect action.
- Preserved the written pulse pattern and made sound playback unnecessary for progression.
- Kept the slip-slot operation and cooling relay optional.

### `docs/CABINET_FORECOURT_GAME_DESIGN.md`

Replaced the prior high-level integration description with the actual cabinet geometry and explicit interaction contracts for:
- contextual PHOTO → canonical `photo-02` → FOLLOW RETURN TRACE entry;
- all eight existing selector/category bindings in game mode;
- COIN as archive-credit input only;
- HOME as return to the stable Forecourt CRT state while game mode remains active;
- MEMORY / PICK UP as game-object retrieval only when a pending game delivery exists, otherwise preserving archive dispense and the hidden maintenance gesture;
- in-CRT scene transitions and hotspot coordinate system;
- game-local notebook and sound ownership.

### `docs/CABINET_FORECOURT_GAME_DESIGN_HANDOFF.md`

Added this persistent Game Designer handoff because the repository did not contain a dedicated Game Designer role handoff file.

## 4. Previous work salvaged

The following authored work remains in place:

- Two connected scene IDs and all stable hotspot IDs.
- Canonical documentary archive source ID `photo-02`.
- Fictional Carbon Slip and Return-Channel Rubbing.
- Optional Three Marks discovery and its deterministic condition set.
- Optional slip-slot use and cooling-relay operation.
- Text alternative for the three-pulse listening clue.
- Game-local notebook and truth-layer distinction between documentary, fictional and interpretive content.
- Existing System-engine action/condition vocabulary and versioned persistence contract.

No source archive record, original media asset, archive selector, transaction, archive collection or maintenance module was changed by this role.

## 5. Separate-game assumptions replaced

- The Forecourt is no longer defined as a duplicate cabinet environment; it is a CRT surface trace.
- The Return Channel is no longer specified as an independently navigable room; it is an in-CRT internal service view.
- Entry is a contextual action from the canonical PHOTO record, not a launch link.
- The physical MEMORY / PICK UP control dispatches game collection for a pending Carbon Slip; the screen hotspot itself is not the physical pickup.
- The eight selectors remain the existing archive categories and preserve a game-scene return context.
- COIN has no game progression semantics.
- HOME calls the Systems engine's return-to-start behaviour while keeping the visitor inside game mode and preserving progress.
- Game inventory and notebook are not archive collection items or purchase receipts.

## 6. Exact dependencies for other roles

### Web Developer

- Mount `machineDisplay` inside `#screen-content`.
- Implement contextual FOLLOW RETURN TRACE in the existing `photo-02` archive record view.
- Wire the eight physical selectors to the table in the design document and restore the saved game scene after archive subviews.
- Route the physical pickup control to `engine.performAction("pickup-tray")` only when the game delivery is explicitly pending; otherwise keep archive dispense intact.
- Route HOME to `engine.returnToStart()` in game mode.
- Keep COIN on the existing machine transaction handler.
- Render the Field Notebook as a distinct subsection of the existing NOTES selector.
- Preserve service long-hold behaviour and shared machine audio controls.
- Remove the external `game.html` play path only as part of the integrated host migration; do not embed it.

### Systems Engineer

- Preserve the public engine API, current stable IDs, and separate game-save domain.
- Keep `pickup-tray` dispatchable through `performAction("pickup-tray")` and safe on repeated invocation.
- Ensure object collection changes only game inventory.
- Preserve the existing save and scene when archive categories are displayed temporarily.
- Keep `returnToStart()` save-preserving and unconditional.

### Sound Designer

- Preserve the existing shared audio owner and mute preference.
- Forecourt maps to `idle`; Return Channel to `service`; record reading to `reading`; archive categories to `browsing`; Field Notebook/inventory to `collection`.
- Carbon Slip uses the agreed pickup-only sequence, without a ticket cue.
- Prevent duplicate control and engine-event cues.

### QA Engineer

- Verify the P0 machine-host architecture, not merely a working game state engine.
- Verify all selector category/return-context behaviour, physical pickup arbitration, COIN transaction isolation and HOME return.
- Verify no separate page, iframe or second shell is required.
- Verify muted Listen progression, notes and archive collection/receipt separation, service access and responsive keyboard/touch behaviour.

## 7. Verification boundary

This contribution updates the authored world data and design contract. It does not prove:
- that the Web Developer has mounted the renderer in the canonical CRT;
- that the selectors, coin, HOME and pickup physical controls have been wired;
- that the obsolete separate game link/page has been removed or safely retired;
- that the actual machine interface has been played in a browser;
- that desktop/mobile, keyboard, touch, focus or reduced-motion acceptance has passed;
- that a first-time player completes the intended 5–10-minute target.

The JSON payload was parse-checked before the repository write. Runtime/schema, automated test and browser results are reported separately only after they are executed on the committed branch.

## 8. Local and release boundary

Remote GitHub operations were used to update the shared branch. No claim is made about a local working tree. No merge or deployment was performed. The project owner retains the final acceptance decision.
