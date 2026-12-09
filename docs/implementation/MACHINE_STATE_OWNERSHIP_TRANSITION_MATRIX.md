# JIHANKI — Machine-State Ownership and Transition Matrix

**Milestone:** M15 — Deterministic machine and environmental systems  
**Status:** Current-source audit / working contract; human and device acceptance remains open  
**Working branch:** game-design only  
**Audit branch HEAD:** 1d3ecc553c0471301753a693554c6c19023c14c4  
**Last fully verified runtime/test candidate:** f886accc7a5cb9df3ca198f43f9dd9b552a27812  
**Binding architecture:** [Machine-Hosted Gameplay Integration Contract](../project/JIHANKI_MACHINE_INTEGRATION_CONTRACT.md)  
**Related owner correction:** [JH-UI-001](owner-correction-briefs/JH-UI-001_MACHINE_MODE_CRT_AND_CONTROL_INTEGRATION.md)

This document consolidates the *implemented ownership and transition behaviour* of the existing JIHANKI cabinet. It does not introduce a replacement state machine, new player-facing controls, a second application, or another persistence/audio owner. Where the current behaviour is ambiguous or needs physical-device/owner confirmation, it is recorded as an open acceptance item rather than silently redefined.

## 1. System ownership

The central rule is one owner per state domain. A subsystem may request a transition through another subsystem's public API, but it must not write that subsystem's private state or reproduce its lifecycle.

| State / responsibility | Canonical owner | Boundary and non-owner rule |
| --- | --- | --- |
| Machine view, overlay, selected archive item, credits and purchase transaction | `js/interaction-model.js` defines transitions; `js/machine.js` applies and renders them | The machine controller owns the physical cabinet controls and ordinary HOME. The game engine does not own credits, stock, purchases or receipts. |
| Machine dialog / artifact window | `js/machine.js` | The public game boundary is `JIHANKI_MACHINE.openGameDialog()` / `closeGameDialog(id)`. The Web host must not create a second modal or call private `openSystemPanel()`. |
| Game-mode presentation, action bank, in-CRT panels, panel history and contextual archive returns | `js/game/cabinet-host.mjs` | The host adapts the game to the cabinet. It requests machine transitions through the public machine API; it does not own physical HOME, COIN, maintenance or the artifact dialog lifecycle. |
| Game world, scene, quest, inventory, viewed-source state and Notebook discoveries | `js/game-engine.js`, validated by `js/game-state.js` | Stable archive IDs are references only. The engine must not mutate canonical archive records or archive Collection. |
| Game save, migration, backup, recovery, import/export and game-only reset | `js/game-save.js` through the engine API | The versioned game namespace is isolated from machine credits, receipts, archive Collection and audio preferences. The UI must not clear all browser storage. |
| Global mute, ambient profiles, foreground audio sessions, one-shots and Acoustic Field audio graph | `js/audio.js` | This is the only sound/mute owner. Game scenes and machine views request profiles/cues; they do not create a parallel audio preference or audio lifecycle. |
| Canonical archive catalogue, documents, events and typed relationships | Existing archive data/document/relationship modules | Game progression may point to canonical IDs; it cannot edit documentary truth or create duplicate source records. |
| Archive Collection / Museum, saved works and collected objects | Existing Collection / Museum subsystem | Separate from the game save and transaction receipts. |
| Purchase receipts, stock and machine transaction history | Existing receipt / inventory / machine subsystems | COIN is archive transaction credit, not game currency. A game reward is not a dispensed archive item. |
| Hidden service-mode trigger and maintenance presentation | `js/machine.js` and `js/maintenance.js` | Service mode is machine-owned and temporarily suppresses normal/game controls. It does not become another application or a game scene. |

### Authoritative source snapshot

The following files were fetched from the named branch at the audit HEAD. These blob SHAs identify the source reviewed for this matrix.

| Source | Blob SHA |
| --- | --- |
| `js/interaction-model.js` | `ce2679f51e34cbc53a7b34bd20923a4afced29b6` |
| `js/machine.js` | `24a9031873af70134803c06d87555dbf8c892d53` |
| `js/game/cabinet-host.mjs` | `2abb166878e19981b091586bfcc2f94544df5274` |
| `js/game-engine.js` | `4520c2c197d6eebe04cdb27c9168f7389bd5bc49` |
| `js/game-state.js` | `da1fac50befedeae5d6d80a930a2e1d47656a97b` |
| `js/game-save.js` | `07f2343113be12802bb059f09e948ffab11eaf2e` |
| `js/audio.js` | `c68b1deddeaa6c599a6c7dd881301eb85737b18d` |

## 2. Transition matrix — implemented behaviour

| Current context | Input / trigger | State owner and transition | Expected destination / preserved state |
| --- | --- | --- | --- |
| Ordinary JIHANKI home or archive view | Physical HOME | Machine controller applies `NAVIGATE_HOME`, closes the machine window, then renders ordinary home. | Normal cabinet home. Pending purchase recovery is handled by the interaction model; game save, archive Collection, receipts and mute preference are separate domains. |
| Game scene or in-CRT game panel | Physical HOME | Capture-phase handler in the game host calls its exit coordinator; it releases transient host presentation ownership, then calls `JIHANKI_MACHINE.exitGameMode()`. The machine applies `EXIT_GAME_MODE`. | Ordinary JIHANKI home. The engine is neither reset nor sent to `returnToStart()`; saved progress remains available for contextual PHOTO → photo-02 → FOLLOW RETURN TRACE re-entry. |
| Game scene or in-CRT game panel | Physical HOME while a machine purchase is pending | Machine `EXIT_GAME_MODE` rejects with `transaction-busy`. The host restores its transient presentation state and reports that the transaction must finish or cancel first. | Remains in the current game presentation. No false successful exit; pending credit reservation is not silently discarded by this path. |
| Game scene, with no machine dialog open | Escape | Game host exits game mode through the same machine-owned `exitGameMode()` boundary as physical HOME. | Ordinary JIHANKI home; game save remains intact. |
| Game mode with the machine-owned `#artifact` dialog open | Escape | Machine key handler closes the artifact window. The host does not process Escape as a game exit while the dialog is open. | Returns to the underlying CRT/game context, not ordinary home. Focus and game audio profile are restored by the machine close lifecycle. |
| Archive category/list while an active game trace is retained | Escape | The game host's exit condition is not met because the game scene is not the displayed CRT view. | Escape does not currently perform BACK TO TRACE. The explicit BACK TO TRACE action or physical HOME remains the return route. |
| Game Pocket / Notebook / Status / Context CRT panel, no artifact dialog | Escape | Current host condition treats any displayed game view as game mode; it calls `exitGameModeFromHost()`. It does not first pop `panelHistory`. | Ordinary JIHANKI home. This is an important current semantic, not an assumed “one step back” behaviour; see the open acceptance item in §7. |
| Machine-owned artifact dialog | Close button, backdrop click or Escape | Machine closes `#artifact`, clears its overlay state, removes panel audio suppression and restores focus if the opener remains connected. Game dialog IDs are checked when the public close API is used. | Previous machine/CRT context. A game dialog close is not a game-mode exit and must not reset game state. |
| Game dialog request | Host calls `openGameDialog({ id, title, content, returnFocus })` | Machine validates the dialog ID/content, service state, pending transaction, current machine view and absence of another overlay; captures return focus/audio state; then opens the existing artifact window. | Existing `#artifact` becomes the expanded game reading/inspection surface. No duplicate modal is created. |
| Service trigger is armed | HOME ×3, COIN ×2 in the rolling sequence window; then MEMORY / PICK UP held | Machine owns the trigger. The sequence is retained for 7 seconds; a valid sequence arms service for 8 seconds; the pickup hold enters service after 2.6 seconds. | Machine maintenance/service view. This is a hidden machine affordance, not a game control or access-control boundary. |
| Any machine view | Maintenance successfully entered | Machine closes any open artifact window, applies `ENTER_SERVICE`, sets the service audio profile and renders the maintenance terminal. The interaction transition recovers a pending purchase reservation if one exists. | Service view takes ownership of the cabinet. Game progression/save is not reset. The game action bank is suppressed while maintenance is active. |
| Maintenance view | Physical HOME, MEMORY / PICK UP, or an archive selector | Machine exits service and returns to ordinary home (a selector then opens its selected archive category). | Ordinary machine context. It does not resume the prior game scene automatically. |
| Purchase attempt | COIN / purchase action | Interaction model checks live catalogue membership, stock and available credit; reserves one credit and marks the transaction pending. | Pending machine transaction; game engine state is not involved. |
| Purchase pending | Matching completion / abort / recovery | Interaction model accepts only the matching pending item and, on completion, a receipt code. Abort/recovery refunds the reserved credit once. | Dispensed/receipt state or failed/recovered state. Receipt, Collection and game save remain separate. |
| Purchase pending | Open game dialog or enter/exit game mode | Machine rejects the request as `transaction-busy`. | Current machine context remains active until transaction completion/cancellation/recovery. |
| Game CRT panel | Open / return between Pocket, Notebook, Status and Context panels | Game host maintains `currentPanel` and `panelHistory`; the engine remains the progression authority. | Return action restores the previous in-CRT panel/scene. This stack is distinct from the machine artifact-dialog stack. |
| Game Save Tools dialog | Import or reset | Game host calls the engine import/reset API. On successful close, it re-renders the equivalent CRT panel and focuses the replacement Save Tools opener. | Same game context, with the accepted imported/reset game save. Machine receipts, credits and archive Collection are not imported/reset. |
| Browser reload | Re-enter the canonical JIHANKI application | Engine loads its own versioned save and exposes persistence availability/read-only/recovery information. | Game progress resumes only to the extent the browser storage is available and the save is accepted. Reload does not turn volatile in-memory fallback into durable storage. |

## 3. Dialog and focus lifecycle

The machine-owned artifact window is the only expanded game dialog surface. Its lifecycle is:

1. The game host supplies a finite dialog ID, title, content and initiating control as `returnFocus`.
2. The machine validates the request. It rejects invalid content/ID, maintenance mode, a pending transaction, a non-game machine view or an already-open overlay.
3. The machine opens the existing `#artifact`, gives it the machine dialog semantics, suppresses the ambient panel channel and focuses the existing close control.
4. Tab and Shift+Tab are constrained within the open dialog. Close button, backdrop and Escape use the same machine-owned close path.
5. On close, media inside the window is paused/released, panel suppression is removed, the prior view/game audio profile is restored, ambient playback is re-requested, and focus returns to the initiating control only if that node is still connected.
6. For Save Tools import/reset, the host knows that the originating CRT control is replaced during the re-render. It therefore focuses the equivalent new Save Tools control rather than relying on a stale DOM node.

**Focus invariants:** closing a dialog must not send the visitor to an unrelated screen; a dialog close is not HOME; a missing/detached opener must not be described as successfully restored; and no new game-specific focus trap or modal is permitted. Real keyboard and screen-reader acceptance is still required.

## 4. Audio ownership and restoration

- `js/audio.js` remains the one audio owner for the cabinet, archive media, ambient loop, foreground sessions, machine cues and Acoustic Field.
- The global mute preference is stored under `jihanki.audio.muted.v1`; it is independent of the game save.
- Ambient profiles are requested by machine/game context. Opening the artifact panel suppresses the ambient loop through the machine's panel suppression token; closing removes that token and requests the prior state again.
- When mute is enabled, active one-shots are paused and rewound, queued event sequences are invalidated, and registered foreground media are paused/muted. Unmuting restores the preference but does not resume an interrupted foreground one-shot/sequence automatically. A new visitor action is required for foreground playback.
- On return from a hidden browser tab, the audio owner may restart the requested ambient loop when unmuted. It does not imply that paused archive media should restart.
- Silence remains a valid state. No clue, puzzle condition or progression may depend on audible playback; an explicit Listen action is not evidence that sound was physically heard.

## 5. Persistence and data-domain boundaries

| Data domain | Storage / owner | HOME and mode-exit effect | Reset effect |
| --- | --- | --- | --- |
| Game progression, inventory, flags, Notebook, viewed archive IDs and game-local connections | Engine save namespace: `jihanki.game-engine.save.v1`, `jihanki.game-engine.backup.v1`, `jihanki.game-engine.recovery.v1` | Physical HOME / Escape mode exit does not clear or replace these keys. | Game reset removes only these game save/backup/recovery keys (plus its migration receipt bookkeeping); it must not clear broader browser storage. |
| Machine credit and pending transaction | Machine interaction model / machine transaction flow | Game-mode exit is blocked while a purchase is pending. Ordinary HOME/service transition can recover a pending reservation through the interaction model. | Not part of game save reset. |
| Receipts and purchase history | Receipt subsystem | Remain separate from game progression and game save import/export. | Not part of game save reset. |
| Archive Collection / Museum / saved works / visitor trail | Collection and Museum subsystems | Remain separate from game progression and machine credit. | Not part of game save reset. |
| Global mute preference | `jihanki.audio.muted.v1` via `js/audio.js` | Remains unchanged by game HOME/return. | Not part of game save reset. |
| Canonical archive records and provenance | Archive source data and editorial sidecars | Read-only from the game layer. | Never reset by game reset or game save import. |

The engine distinguishes durable browser storage from unavailable/volatile storage and future-version read-only state. If storage is unavailable, the engine can continue with an in-memory fallback, but that session cannot be described as durably saved across reload. A read-only future-version save must not be silently overwritten. These are engine persistence facts; the machine's navigation success alone is not proof that a durable write occurred.

## 6. M15 acceptance matrix

The following checks are required before M15 can be accepted. Automated tests, browser emulation and human/device evidence must be recorded separately.

| ID | Setup / action | Required observation |
| --- | --- | --- |
| M15-T01 | Fresh game save → game scene → physical HOME → PHOTO → photo-02 → FOLLOW RETURN TRACE | Ordinary home appears; exact game progression returns; no engine reset or duplicate game shell. |
| M15-T02 | Game scene → Escape | Same exit semantics as HOME; the game save remains; focus lands on a meaningful normal-home control/state. |
| M15-T03 | Open Pocket / Notebook / Status / Context CRT panel → Escape | Record current behaviour (game exit) and test whether that is the intended, comprehensible back model. Do not count this as accepted until the owner/design decision is explicit. |
| M15-T04 | Open a game dialog from each supported CRT panel → Tab / Shift+Tab / close / backdrop / Escape | Dialog stays within the existing artifact window; focus is contained and restored to its live opener; close does not exit the game. |
| M15-T05 | Enter archive category and open a source while game mode remains active → close source / BACK TO TRACE / HOME | Correct calling context is restored; HOME exits game mode; archive return does not silently advance progression. |
| M15-T06 | Arm and enter maintenance from the supported physical sequence; exit via HOME, MEMORY and selector | Service ownership is clear, no game action leaks through, return destination matches the documented machine behaviour, game save survives. |
| M15-T07 | Start purchase → attempt game dialog / game exit; then complete, abort and recover | Pending guard is deterministic; matching completion succeeds; abort/recovery refunds once; no receipt/credit enters the game save. |
| M15-T08 | Open game dialog during an active game audio profile; close it; repeat while muted | Ambient state is restored; global mute remains authoritative; no foreground audio unexpectedly resumes. |
| M15-T09 | Mute during one-shot and pickup sequence; unmute | Active cue/sequence is cancelled, not queued for later; unmute does not replay the interrupted pickup close cue. |
| M15-T10 | Export/import/reset game save with non-empty Collection and receipts | Only game-owned state changes; archive records, Collection, receipts and credit remain intact. |
| M15-T11 | Repeat HOME/return with unavailable storage and with a future-version read-only save | UI does not imply durable persistence when unavailable; future-version data remains recoverable and is not silently overwritten. |
| M15-T12 | Keyboard, touch, reduced-motion, muted and assistive-technology pass across desktop and physical mobile | All machine and game controls remain operable and understandable; no progression depends on sound or hover. |

## 7. Open findings and decisions

### O1 — Escape from an in-CRT game panel currently exits game mode

The current host condition checks whether a game view is displayed, not whether `panelHistory` contains an in-CRT parent. Therefore Escape from Pocket, Notebook, Status or Context exits to ordinary JIHANKI home rather than unwinding one in-CRT level. Escape from the machine-owned artifact dialog is different: it closes only that dialog.

This distinction is observable in source but has not been accepted in a physical/uncoached session. Recommended next decision: either keep this as an intentional one-key cabinet exit and verify that visitors understand it, or make Escape unwind the in-CRT panel stack before it can exit game mode. Do not silently change the rule in the Systems layer; the host owns that presentation stack and QA must cover the chosen behaviour.

### O2 — HOME success copy is stronger than the storage guarantee

The current host announces “PROGRESS SAVED” after an accepted game-mode exit. The engine separately exposes whether browser persistence is available and whether the save is read-only. When storage falls back to memory, a successful mode exit is not proof of durable persistence. Web should align the status copy with the engine persistence snapshot; until then, treat the message as a navigation message, not persistence evidence.

### O3 — Physical and assistive acceptance remains open

Automated desktop/mobile Chromium is not a physical handset, physical cabinet-control test, real screen-reader session or audible-output audition. JH-UI-001 C1–C4 remain IN_PROGRESS and C5 remains BLOCKED. No item may be marked SOLVED on the strength of this matrix or documentation alone.

## 8. Current disposition

- **M15 is IN PROGRESS.** Ownership and current transition semantics are now documented; complete human/device recovery and accessibility acceptance remains outstanding.
- No runtime, save schema, world definition, archive record, CSS, service-worker or player-facing control was changed by this matrix.
- JH-OWN-001 remains a project-owner decision. This matrix does not approve or expand Field Impression scope.
- Work Board, Feature Registry and cross-agent integration status remain Integration Coordinator-owned and are not updated here.
