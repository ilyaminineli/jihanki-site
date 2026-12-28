# JIHANKI — Machine-State Ownership and Transition Matrix

**Milestone:** M15 — Deterministic machine and environmental systems  
**Status:** Current-source audit / working contract; human and device acceptance remains open  
**Working branch:** game-design only  
**Initial audit branch HEAD (historical):** 1d3ecc553c0471301753a693554c6c19023c14c4  
**Latest exact-head source and automated verification candidate:** `0e2301f796e2e660db5815f91c4080b701616e48`  
**Binding architecture:** [Machine-Hosted Gameplay Integration Contract](../project/JIHANKI_MACHINE_INTEGRATION_CONTRACT.md)  
**Related owner correction:** [JH-UI-001](owner-correction-briefs/JH-UI-001_MACHINE_MODE_CRT_AND_CONTROL_INTEGRATION.md)

This document consolidates the _implemented ownership and transition behaviour_ of the existing JIHANKI cabinet. It does not introduce a replacement state machine, new player-facing controls, a second application, or another persistence/audio owner. Where the current behaviour is ambiguous or needs physical-device/owner confirmation, it is recorded as an open acceptance item rather than silently redefined.

## 1. System ownership

The central rule is one owner per state domain. A subsystem may request a transition through another subsystem's public API, but it must not write that subsystem's private state or reproduce its lifecycle.

| State / responsibility                                                                             | Canonical owner                                                                                                                   | Boundary and non-owner rule                                                                                                                                                                                                                                                              |
| -------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Machine view, overlay, selected archive item and persistent transaction state                      | `js/interaction-model.js` owns legal view/transaction transitions; `js/machine.js` coordinates physical controls and presentation | `js/machine/transaction-controller.js` sequences purchase preflight, reserve, receipt/Collection adapters, completion/abort and event/audio callbacks. It owns no credits, stock, receipt storage or persistent transaction state.                                                       |
| Machine dialog / artifact window                                                                   | `js/machine.js` + `js/machine/artifact-window.js`                                                                                 | `machine.js` owns overlay admission, media/audio suppression and close routing; the window module owns `#artifact` DOM/ARIA, initial focus, Tab wrapping, Escape handling and connected-opener focus restoration. `js/machine/public-api.js` exposes the frozen public adapter contract. |
| Game-mode presentation, action bank and in-CRT panel history                                       | `js/game/cabinet-host.mjs`                                                                                                        | The host owns game presentation, panel history and source-record return. It requests machine transitions through the public machine API; physical HOME, COIN, maintenance and the artifact-window lifecycle remain outside the host.                                                     |
| Game world, scene, quest, inventory, viewed-source state and Notebook discoveries                  | `js/game-engine.js`, validated by `js/game-state.js`                                                                              | Stable archive IDs are references only. The engine must not mutate canonical archive records or archive Collection.                                                                                                                                                                      |
| Game save, migration, backup, recovery, import/export and game-only reset                          | `js/game-save.js` through the engine API                                                                                          | The versioned game namespace is isolated from machine credits, receipts, archive Collection and audio preferences. The UI must not clear all browser storage.                                                                                                                            |
| Global mute, ambient profiles, foreground audio sessions, one-shots and Acoustic Field audio graph | `js/audio.js`                                                                                                                     | This is the only sound/mute owner. Game scenes and machine views request profiles/cues; they do not create a parallel audio preference or audio lifecycle.                                                                                                                               |
| Canonical archive catalogue, documents, events and typed relationships                             | Existing archive data/document/relationship modules                                                                               | Game progression may point to canonical IDs; it cannot edit documentary truth or create duplicate source records.                                                                                                                                                                        |
| Archive Collection / Museum, saved works and collected objects                                     | Existing Collection / Museum subsystem                                                                                            | Separate from the game save and transaction receipts.                                                                                                                                                                                                                                    |
| Purchase receipts, stock and machine transaction history                                           | Existing receipt / inventory / machine subsystems                                                                                 | COIN is archive transaction credit, not game currency. A game reward is not a dispensed archive item.                                                                                                                                                                                    |
| Hidden service-mode sequence and maintenance presentation                                          | `js/machine/maintenance-controller.js`, `js/interaction-model.js` and `js/maintenance.js`                                         | The maintenance controller owns only transient sequence/authorization/hold/cancel/click-suppression state; `JIHANKI_INTERACTION` owns the persistent service view/transition; `js/maintenance.js` renders the terminal.                                                                  |
| Atlas/Chronicle return snapshots and delegated navigation routes                                   | `js/machine/navigation-coordinator.js` + `js/machine/navigation-controller.js`                                                    | The coordinator alone owns clone-safe Atlas state and one-shot `L/R/H` return contexts; the behavior controller routes Atlas/Temporal click actions through injected machine adapters. Atlas and Temporal remain renderer/domain owners.                                                 |
| Purchase/dispense sequencing                                                                       | `js/machine/transaction-controller.js`                                                                                            | The controller delegates every state change to `JIHANKI_INTERACTION` and delegates inventory, receipt, Collection, audio, event and record-open effects to injected machine adapters. It creates no parallel credit or persistence owner.                                                |
| Public machine API contract                                                                        | `js/machine/public-api.js`                                                                                                        | The facade publishes the fixed, frozen method list from machine-owned closures. It owns no machine state, DOM, rendering, audio, event or persistence behavior.                                                                                                                          |

### Initial ownership audit snapshot — historical

The following SHAs preserve the provenance of the original, pre-deconsolidation M15 audit. They are not the current source map; the current map follows below.

| Source                     | Blob SHA                                   |
| -------------------------- | ------------------------------------------ |
| `js/interaction-model.js`  | `ce2679f51e34cbc53a7b34bd20923a4afced29b6` |
| `js/machine.js`            | `24a9031873af70134803c06d87555dbf8c892d53` |
| `js/game/cabinet-host.mjs` | `2abb166878e19981b091586bfcc2f94544df5274` |
| `js/game-engine.js`        | `4520c2c197d6eebe04cdb27c9168f7389bd5bc49` |
| `js/game-state.js`         | `da1fac50befedeae5d6d80a930a2e1d47656a97b` |
| `js/game-save.js`          | `07f2343113be12802bb059f09e948ffab11eaf2e` |
| `js/audio.js`              | `c68b1deddeaa6c599a6c7dd881301eb85737b18d` |

### Current source-owner snapshot — 18 December 2026

The M15 matrix is rebased to the M44-deconsolidated source tree. The modules below are the current implementation owners, fetched from `game-design` at the verified branch head.

| Responsibility                                                  | Current source                         | Blob SHA                                   |
| --------------------------------------------------------------- | -------------------------------------- | ------------------------------------------ |
| Persistent machine transition rules                             | `js/interaction-model.js`              | `9d68b52c6447b923f439a2548f7199981a0c58b2` |
| Machine composition / physical controls / overlay orchestration | `js/machine.js`                        | `da7f4436a0d7f53a5675368989fe8b1b93aaaaca` |
| Artifact-window DOM, ARIA and focus/keyboard lifecycle          | `js/machine/artifact-window.js`        | `65dab8dd23dc5101691e12706a8eb98e5d87c08d` |
| Atlas state snapshots and one-shot return contexts              | `js/machine/navigation-coordinator.js` | `59b4bd879cabdb29d1c7c342841fdff753096b50` |
| Atlas / Chronicle delegated interaction routing                 | `js/machine/navigation-controller.js`  | `78d8f0e6f5e52e3edb598b1e7f14cc28810d2f47` |
| Purchase / dispense sequencing adapter                          | `js/machine/transaction-controller.js` | `7ed9a18899ab6df2c66944451abc0d4d150c7254` |
| Hidden maintenance sequence / transient hold state              | `js/machine/maintenance-controller.js` | `31ed18fa70292e50d3617968e59b548c367a37e1` |
| Frozen public machine adapter                                   | `js/machine/public-api.js`             | `1601c8f8234302d381215755c7708bc15b42a654` |
| Game presentation / in-CRT host                                 | `js/game/cabinet-host.mjs`             | `133660847db2a05bd199e09dab3b1a8fb71c7cff` |
| Game-state validation                                           | `js/game-state.js`                     | `e5bf20c0cee0defc61b17d5b457feea77bcf7ae1` |
| Game persistence, import/export and recovery                    | `js/game-save.js`                      | `d68a8961f60596f3ceb9802139f20a81981e3ae1` |
| Game engine and deterministic mechanism transitions             | `js/game-engine.js`                    | `aceb7fc0a2be977ce105d39448bb9363cea3d52c` |
| Shared mute, ambient and foreground audio                       | `js/audio.js`                          | `ae351c5a1ac87e7f274e6a65651a70039785ba6a` |
| Maintenance terminal renderer                                   | `js/maintenance.js`                    | `87be7dab47f3a5ae9dff98cbc8172463e1428a17` |

**Owner boundaries:** these helpers are coordination/behavior modules, not replacement state machines. Persistent machine view and transaction transitions remain in `JIHANKI_INTERACTION`; machine side effects remain composed by `js/machine.js`; the game host does not own physical machine controls; the game engine/save namespace remains distinct from receipts, Collection, credits and canonical archive facts; and `js/audio.js` remains the only global sound/mute owner.

### Exact-head automated verification — 18 December 2026

Current candidate: [`0e2301f796e2e660db5815f91c4080b701616e48`](https://github.com/ilyaminineli/jihanki-site/commit/0e2301f796e2e660db5815f91c4080b701616e48).

- [Archive / Reference Integrity and Desktop / Mobile Chromium — run #3215](https://github.com/ilyaminineli/jihanki-site/actions/runs/50180202818): both jobs passed.
- [QA baseline — run #3214](https://github.com/ilyaminineli/jihanki-site/actions/runs/50180202813): passed.
- Full regression: **334/334**; production game: **71/71**; focused machine navigation: **32/32**; transaction/interaction: **15/15**; maintenance: **20/20**; public machine API: **6/6**.
- Experience validator: **5 profiles / 9 affordances / 2 finite handlers**. Generated document indexes, modular reader, offline shell, interface geometry, archive/reference/local assets and the **365-asset** media manifest passed.
- Desktop and mobile Chromium completed successfully. These are automated browser checks, not physical-device or assistive-technology sign-off.

This is an exact-head source/automation refresh, not an M15 completion claim. H01–H07 in the [physical-device, recovery and assistive acceptance protocol](M15_HUMAN_DEVICE_ACCEPTANCE.md) remain external work. No unfamiliar-visitor session, physical cabinet/handset test, real screen-reader session, audible-output audition or owner visual acceptance is claimed.

### M15 closure implementation and verification snapshot

The source table above remains the historical snapshot for the initial ownership audit. The following files record the subsequent Web/QA closure work on `game-design`:

| File                                             | Blob SHA                                   |
| ------------------------------------------------ | ------------------------------------------ |
| `js/game/cabinet-host.mjs`                       | `e533afcd4d881c34d4c105576b6687f195e4d7e6` |
| `tests/cabinet-host-interaction.test.mjs`        | `4963c84c0f1b75a25d002f32225e2ea5edfe9658` |
| `tests/machine-host-architecture.test.mjs`       | `a466e5e5862813701f100d31ed448b85a713ee26` |
| `tests/machine-state-transition-matrix.test.mjs` | `b150fba1c4220a56a50bbbbdc03e4fe21266bb96` |
| `scripts/browser-qa.mjs`                         | `1dc9f071a2003991b7cb8044f97626a2c46a884b` |
| `sw-shell.js`                                    | `c92959c14eb1c1b8c3beb7b5c301d1d4ab432370` |

**Earlier verification snapshot (superseded):** `3e910bb305a5536c25145ceaa674fb402e61ef87` passed 277/277 regressions, 71 production game tests and four focused game validation tests. The current candidate and evidence are recorded below; automated evidence remains distinct from physical-device and human acceptance.

### Current M15 verification — 9 December 2026

Candidate: [`077d4cf35d3631f27f25436ccbad45f33c8ef998`](https://github.com/ilyaminineli/jihanki-site/commit/077d4cf35d3631f27f25436ccbad45f33c8ef998).

- Archive/Browser workflow [#48404198433](https://github.com/ilyaminineli/jihanki-site/actions/runs/48404198433): Archive/Reference Integrity and Desktop/Mobile Chromium both pass.
- QA baseline [#48404198293](https://github.com/ilyaminineli/jihanki-site/actions/runs/48404198293): pass.
- Regression suite: **286/286**; production game tests: **71/71**; focused game validation: **6/6**.
- Archive validator: **384 runtime-normalized records**; 87 offline-shell dependencies; 365 media-manifest assets current.
- Chromium: two viewports, zero page errors and zero warnings. Artifact: [jihanki-browser-qa-2897](https://github.com/ilyaminineli/jihanki-site/actions/runs/48404198433/artifacts/16333942196).

The shared audio owner now exposes `ambientPlayError` from `JIHANKI_AUDIO.getState()` when its ambient `play()` request is rejected. The payload is limited to an error name and message; it is cleared on a later start/retry. Browser QA treats either a successful playing state or this diagnostic as the terminal result, then fails with the captured reason if restoration did not succeed. This is improved observability, not a new playback owner or altered mute/foreground-media policy.

## 2. Transition matrix — implemented behaviour

| Current context                                                         | Input / trigger                                                             | State owner and transition                                                                                                                                                                                               | Expected destination / preserved state                                                                                                                                             |
| ----------------------------------------------------------------------- | --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Ordinary JIHANKI home or archive view                                   | Physical HOME                                                               | Machine controller applies `NAVIGATE_HOME`, closes the machine window, then renders ordinary home.                                                                                                                       | Normal cabinet home. Pending purchase recovery is handled by the interaction model; game save, archive Collection, receipts and mute preference are separate domains.              |
| Game scene or in-CRT game panel while the game host owns an active session | Physical HOME                                                               | Capture-phase handler in the game host calls its exit coordinator; it releases transient host presentation ownership, then calls `JIHANKI_MACHINE.exitGameMode()`. `EXIT_GAME_MODE` is accepted from the machine's current view. | Ordinary JIHANKI home. The engine is neither reset nor sent to `returnToStart()`; saved progress remains available for contextual PHOTO → photo-02 → FOLLOW RETURN TRACE re-entry. |
| Any machine view while the game host owns an active session and a machine purchase is pending | Physical HOME while a machine purchase is pending | Machine `EXIT_GAME_MODE` rejects with `transaction-busy`. The host restores its transient presentation state and reports that the transaction must finish or cancel first. | Remains in the current presentation. No false successful exit; pending credit reservation is not silently discarded by this path. |
| Game scene, with no machine dialog open                                 | Escape                                                                      | Game host exits game mode through the same machine-owned `exitGameMode()` boundary as physical HOME.                                                                                                                     | Ordinary JIHANKI home; game save remains intact.                                                                                                                                   |
| Game mode with the machine-owned `#artifact` dialog open                | Escape                                                                      | Machine key handler closes the artifact window. The host does not process Escape as a game exit while the dialog is open.                                                                                                | Returns to the underlying CRT/game context, not ordinary home. Focus and game audio profile are restored by the machine close lifecycle.                                           |
| Archive category/list while an active game trace is retained            | Escape                                                                      | The game host's exit condition is not met because the game scene is not the displayed CRT view.                                                                                                                          | Escape does not currently perform BACK TO TRACE. The explicit BACK TO TRACE action or physical HOME remains the return route.                                                      |
| Archive category/list while an active game trace is retained            | Physical HOME                                                               | The capture-phase game-host exit coordinator remains authoritative while its session is active and calls machine `EXIT_GAME_MODE`; the machine transition now accepts the current archive view.                       | Ordinary JIHANKI home. Game-engine progress and the saved trace are preserved; this is an exit, not BACK TO TRACE.                                                                 |
| Game Pocket / Notebook / Status / Context CRT panel, no artifact dialog | Escape                                                                      | Current host condition treats any displayed game view as game mode; it calls `exitGameModeFromHost()`. It does not first pop `panelHistory`.                                                                             | Ordinary JIHANKI home. This is an important current semantic, not an assumed “one step back” behaviour; see the open acceptance item in §7.                                        |
| Machine-owned artifact dialog                                           | Close button, backdrop click or Escape                                      | Machine closes `#artifact`, clears its overlay state, removes panel audio suppression and restores focus if the opener remains connected. Game dialog IDs are checked when the public close API is used.                 | Previous machine/CRT context. A game dialog close is not a game-mode exit and must not reset game state.                                                                           |
| Game dialog request                                                     | Host calls `openGameDialog({ id, title, content, returnFocus })`            | Machine validates the dialog ID/content, service state, pending transaction, current machine view and absence of another overlay; captures return focus/audio state; then opens the existing artifact window.            | Existing `#artifact` becomes the expanded game reading/inspection surface. No duplicate modal is created.                                                                          |
| Service trigger is armed                                                | HOME ×3, COIN ×2 in the rolling sequence window; then MEMORY / PICK UP held | Machine owns the trigger. The sequence is retained for 7 seconds; a valid sequence arms service for 8 seconds; the pickup hold enters service after 2.6 seconds.                                                         | Machine maintenance/service view. This is a hidden machine affordance, not a game control or access-control boundary.                                                              |
| Any machine view                                                        | Maintenance successfully entered                                            | Machine closes any open artifact window, applies `ENTER_SERVICE`, sets the service audio profile and renders the maintenance terminal. The interaction transition recovers a pending purchase reservation if one exists. | Service view takes ownership of the cabinet. Game progression/save is not reset. The game action bank is suppressed while maintenance is active.                                   |
| Maintenance view                                                        | Physical HOME, MEMORY / PICK UP, or an archive selector                     | Machine exits service and returns to ordinary home (a selector then opens its selected archive category).                                                                                                                | Ordinary machine context. It does not resume the prior game scene automatically.                                                                                                   |
| Purchase attempt                                                        | COIN / purchase action                                                      | Interaction model checks live catalogue membership, stock and available credit; reserves one credit and marks the transaction pending.                                                                                   | Pending machine transaction; game engine state is not involved.                                                                                                                    |
| Purchase pending                                                        | Matching completion / abort / recovery                                      | Interaction model accepts only the matching pending item and, on completion, a receipt code. Abort/recovery refunds the reserved credit once.                                                                            | Dispensed/receipt state or failed/recovered state. Receipt, Collection and game save remain separate.                                                                              |
| Purchase pending                                                        | Open game dialog or enter/exit game mode                                    | Machine rejects the request as `transaction-busy`.                                                                                                                                                                       | Current machine context remains active until transaction completion/cancellation/recovery.                                                                                         |
| Game CRT panel                                                          | Open / return between Pocket, Notebook, Status and Context panels           | Game host maintains `currentPanel` and `panelHistory`; the engine remains the progression authority.                                                                                                                     | Return action restores the previous in-CRT panel/scene. This stack is distinct from the machine artifact-dialog stack.                                                             |
| Game Save Tools dialog                                                  | Import or reset                                                             | Game host calls the engine import/reset API. On successful close, it re-renders the equivalent CRT panel and focuses the replacement Save Tools opener.                                                                  | Same game context, with the accepted imported/reset game save. Machine receipts, credits and archive Collection are not imported/reset.                                            |
| Browser reload                                                          | Re-enter the canonical JIHANKI application                                  | Engine loads its own versioned save and exposes persistence availability/read-only/recovery information.                                                                                                                 | Game progress resumes only to the extent the browser storage is available and the save is accepted. Reload does not turn volatile in-memory fallback into durable storage.         |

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
- Ambient profiles are requested by machine/game context. Opening any archive record/player panel acquires the machine's `artifact-panel` suppression token before its content is rendered; this applies even before an audio/video record starts playback. The full-screen Acoustic Field / Sound Lab holds the same token for its entire open lifetime. Closing either workspace removes the token and requests the prior ambient state again.
- Archive-track playback still obtains foreground ownership through `js/audio.js`; panel suppression is not a substitute for foreground arbitration. It prevents the JIHANKI cabinet loop from remaining audible under the player while the player is idle or loading.
- When mute is enabled, active one-shots are paused and rewound, queued event sequences are invalidated, and registered foreground media are paused/muted. Unmuting restores the preference but does not resume an interrupted foreground one-shot/sequence automatically. A new visitor action is required for foreground playback.
- On return from a hidden browser tab, the audio owner may restart the requested ambient loop when unmuted. It does not imply that paused archive media should restart.
- Silence remains a valid state. No clue, puzzle condition or progression may depend on audible playback; an explicit Listen action is not evidence that sound was physically heard.

## 5. Persistence and data-domain boundaries

| Data domain                                                                                 | Storage / owner                                                                                                          | HOME and mode-exit effect                                                                                                                                | Reset effect                                                                                                                                      |
| ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Game progression, inventory, flags, Notebook, viewed archive IDs and game-local connections | Engine save namespace: `jihanki.game-engine.save.v1`, `jihanki.game-engine.backup.v1`, `jihanki.game-engine.recovery.v1` | Physical HOME / Escape mode exit does not clear or replace these keys.                                                                                   | Game reset removes only these game save/backup/recovery keys (plus its migration receipt bookkeeping); it must not clear broader browser storage. |
| Machine credit and pending transaction                                                      | Machine interaction model / machine transaction flow                                                                     | Game-mode exit is blocked while a purchase is pending. Ordinary HOME/service transition can recover a pending reservation through the interaction model. | Not part of game save reset.                                                                                                                      |
| Receipts and purchase history                                                               | Receipt subsystem                                                                                                        | Remain separate from game progression and game save import/export.                                                                                       | Not part of game save reset.                                                                                                                      |
| Archive Collection / Museum / saved works / visitor trail                                   | Collection and Museum subsystems                                                                                         | Remain separate from game progression and machine credit.                                                                                                | Not part of game save reset.                                                                                                                      |
| Global mute preference                                                                      | `jihanki.audio.muted.v1` via `js/audio.js`                                                                               | Remains unchanged by game HOME/return.                                                                                                                   | Not part of game save reset.                                                                                                                      |
| Canonical archive records and provenance                                                    | Archive source data and editorial sidecars                                                                               | Read-only from the game layer.                                                                                                                           | Never reset by game reset or game save import.                                                                                                    |

The engine distinguishes durable browser storage from unavailable/volatile storage and future-version read-only state. If storage is unavailable, the engine can continue with an in-memory fallback, but that session cannot be described as durably saved across reload. A read-only future-version save must not be silently overwritten. These are engine persistence facts; the machine's navigation success alone is not proof that a durable write occurred.

## 6. M15 acceptance matrix

The following checks are required before M15 can be accepted. Automated regression evidence is linked per row; Chromium emulation and real human/device evidence remain distinct.

| ID      | Setup / action                                                                                                 | Required observation                                                                                                                                                                                                         | Automated evidence                                                                                                               | External acceptance still required                                                                     |
| ------- | -------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| M15-T01 | Fresh game save → game scene → physical HOME → PHOTO → photo-02 → FOLLOW RETURN TRACE                          | Ordinary home appears; exact game progression returns; no engine reset or duplicate shell.                                                                                                                                   | tests/cabinet-host-interaction.test.mjs; tests/game-engine-save.test.mjs; tests/machine-host-architecture.test.mjs               | Uncoached physical-cabinet return/re-entry and save continuity.                                        |
| M15-T02 | Game-scene root → Escape                                                                                       | Uses the same machine-owned exit as HOME; save is preserved; the host does not reset the engine.                                                                                                                             | tests/cabinet-host-interaction.test.mjs; tests/machine-host-architecture.test.mjs                                                | Keyboard/focus acceptance on desktop and physical mobile.                                              |
| M15-T03 | Pocket / Notebook / Status / Context → Escape, one nested level at a time                                      | Escape returns to the parent CRT panel; focus returns to the control that opened that panel; the next Escape from the scene root exits game mode. The machine-owned artifact dialog still consumes Escape first.             | tests/cabinet-host-interaction.test.mjs; tests/machine-host-architecture.test.mjs; scripts/browser-qa.mjs                        | Uncoached visitor comprehension and physical keyboard acceptance.                                      |
| M15-T04 | Open the machine-owned artifact dialog from supported CRT panels → Tab / Shift+Tab / close / backdrop / Escape | Focus stays in #artifact; close restores the live opener when it still exists; Escape closes the dialog only and preserves the CRT context.                                                                                  | tests/pocket-dialog-accessibility.test.mjs; tests/cabinet-host-interaction.test.mjs; tests/machine-host-architecture.test.mjs    | Real screen-reader and keyboard-only session on desktop/mobile.                                        |
| M15-T05 | Game → archive category/source → close source / BACK TO TRACE / HOME                                           | Calling context is restored; archive return does not fabricate progression; HOME remains the explicit machine exit.                                                                                                          | tests/cabinet-host-interaction.test.mjs; tests/game-trace-navigation.test.mjs; tests/game-archive-connections.test.mjs           | Human confirmation that the return affordance is discoverable without coaching.                        |
| M15-T06 | Arm and enter maintenance with the physical sequence; exit via HOME, MEMORY and selector                       | Service owns the cabinet; game controls are suppressed; return is ordinary home/category as documented; game save remains intact.                                                                                            | tests/interaction-model.test.mjs; tests/machine-host-architecture.test.mjs; tests/game-engine-save.test.mjs                      | Actual physical sequence, held-button timing, selector and control feel on cabinet hardware.           |
| M15-T07 | Start purchase → attempt game dialog/exit → complete, abort and recover                                        | Pending guard is deterministic; only matching completion succeeds; abort/recovery refunds once; receipt/credit never enters the game save.                                                                                   | tests/interaction-model.test.mjs; tests/cabinet-host-interaction.test.mjs; tests/game-storage-domain-integration.test.mjs        | Physical COIN/dispense timing and operator recovery.                                                   |
| M15-T08 | Open archive MUSIC player before playback and Acoustic Field; close each; repeat while muted                   | Ambient target is suppressed as soon as each panel opens; archive playback uses foreground ownership; close restores the requested ambient profile; global mute remains authoritative and interrupted media does not resume. | tests/audio-session.test.mjs; tests/soundscape-handoff.test.mjs; tests/cabinet-host-interaction.test.mjs; scripts/browser-qa.mjs | Audible-output audition with speakers/headphones and physical cabinet controls remains required.       |
| M15-T09 | Mute during one-shot/pickup sequence; unmute                                                                   | Active cues/sequences are cancelled, not replayed; unmute is not an implicit play gesture.                                                                                                                                   | tests/audio-session.test.mjs; tests/acoustic-field.test.mjs                                                                      | Physical mute control and audible-output check.                                                        |
| M15-T10 | Export/import/reset with non-empty Collection and receipts                                                     | Only game-owned state changes; canonical archive, Collection, receipts and credit stay separate.                                                                                                                             | tests/game-engine-save.test.mjs; tests/game-storage-domain-integration.test.mjs                                                  | Human review of recovery/export/import instructions and failure feedback.                              |
| M15-T11 | HOME/return with unavailable storage and future-version read-only save                                         | HOME does not claim durable success for volatile/read-only state; future-version envelope is not silently overwritten.                                                                                                       | tests/game-engine-save.test.mjs; tests/cabinet-host-interaction.test.mjs                                                         | Browser reload/restart on real target devices and review of save-status language.                      |
| M15-T12 | Keyboard, touch, reduced-motion, mute and assistive-technology pass on desktop/mobile                          | Controls remain operable and understandable; progression never depends on sound or hover.                                                                                                                                    | tests/pocket-dialog-accessibility.test.mjs; scripts/browser-qa.mjs; all tests/*.test.mjs                                         | Physical handset(s), cabinet controls, screen reader, keyboard-only, touch and audible-output session. |

## 7. Open findings and decisions

### O1 — Escape hierarchy (RESOLVED IN WEB HOST)

Escape now unwinds one entry from the existing host-owned `panelHistory` whenever an in-CRT panel has a parent. The next Escape from the scene root uses the same guarded machine exit as physical HOME. If the machine-owned `#artifact` dialog is open, its own handler still closes that dialog first; the game host does not also exit. The production-engine/host integration test exercises Notebook → Context → scene → HOME and verifies that the first two Escape presses do not leave game mode.

### O2 — Persistence-aware HOME feedback (RESOLVED IN WEB HOST)

After an accepted machine exit, the host reads the engine persistence snapshot. “PROGRESS SAVED” is reserved for `available === true` and `readOnly === false`; volatile/unavailable storage warns that progress may not survive reload; a future-version read-only save reports that the existing data was preserved. The integration test covers all three messages and confirms that the existing save envelope is not replaced by exit.

### O3 — Physical and assistive acceptance remains open

The exact external procedure and evidence register are in [M15 Physical Device, Recovery and Assistive Acceptance](M15_HUMAN_DEVICE_ACCEPTANCE.md). Automated desktop/mobile Chromium is not a physical handset, physical cabinet-control test, real screen-reader session or audible-output audition. JH-UI-001 C1–C4 remain IN_PROGRESS and C5 remains BLOCKED. No item may be marked SOLVED on the strength of this matrix or documentation alone.

## 8. Current disposition

- **M15 remains IN PROGRESS.** O1/O2 are implemented and covered by production-engine/host integration assertions. The automated matrix is mapped; physical controls, target-device reload/recovery, real screen-reader use and audible-output acceptance are still external gates.
- The earlier host-closure pass changed nested Escape navigation and persistence-aware HOME status; this follow-up adds ambient-playback failure observability and regression evidence. It adds no world content, second state/audio owner, new player-facing control or alternate cabinet surface. The offline shell is regenerated for the changed audio module.
- JH-OWN-001 remains a project-owner decision. This work does not approve or expand Field Impression scope.
- Work Board, Feature Registry and cross-agent integration status remain Integration Coordinator-owned and are not updated here.

## M17 — Navigation and return-state ownership audit

**Date:** 16 December 2026  
**Branch:** `game-design`  
**Status:** Architecture audit and test contract; production extraction is explicitly blocked pending behavioral coverage.

### Boundary decision

This milestone does not merge the Atlas, Temporal, or Soundscape renderer domains.

| Responsibility                                                                  | Owner                                       | Permitted collaboration                                                                  |
| ------------------------------------------------------------------------------- | ------------------------------------------- | ---------------------------------------------------------------------------------------- |
| Physical machine view, overlay, HOME, archive item lifecycle, transaction guard | `js/machine.js` + `js/interaction-model.js` | May request an Atlas view or open an archive source via their public interfaces.         |
| Atlas lens state, normalization, current-view rendering                         | `js/atlas.js` / `JIHANKI_ATLAS`             | May compose the independent Temporal renderer for the Chronicle lens.                    |
| Temporal date parsing, chronology grouping, chronology markup and stats         | `js/temporal.js` / `JIHANKI_TEMPORAL`       | Emits stable record IDs; the machine routes activation through its archive lifecycle.    |
| Soundscape installation and controls                                            | `js/soundscape.js` / `JIHANKI_SOUNDSCAPE`   | Machine controls its installation lifecycle and audio policy; no renderer consolidation. |
| Ambient, foreground audio, mute and audio restoration                           | `js/audio.js` / `JIHANKI_AUDIO`             | Receives machine / panel state requests.                                                 |

### Current observed navigation state

The machine controller retains several distinct contexts:

- `L`: normalized Atlas lens state and the focused record/place/trail context.
- `R`: snapshot of the prior Atlas state, map viewport and scroll offsets while a canonical archive record is open from Atlas.
- `H`: return target for opening Atlas contextually from a currently open experience/source record.
- `y`: return snapshot for the ordinary geography map.
- `h` and the interaction model state: current machine view and overlay.

These are not interchangeable histories. In particular, the archive item lifecycle (`de()`) opens a canonical record, and the machine controller supplies BACK TO ATLAS from `R`; Atlas itself has no return-stack responsibility. The Chronicle lens composes `JIHANKI_TEMPORAL.render()`, and Temporal's `data-temporal-open` IDs are delegated to the machine archive opener.

### Audit findings / questions to verify

1. **Chronicle lens state versus Temporal renderer state.** Temporal currently renders its chronology and exposes stable record-opening controls; it does not expose a mutable navigation state API. The Atlas `normalizeState` path preserves the Chronicle lens but clears lens-specific place/trail state by design. Confirm no scroll/expanded-year behavior is silently presented as durable renderer state.
2. **Return snapshot lifetime.** `R` is captured before a record opens from Atlas and cleared when the artifact dialog closes. Verify every path that replaces or closes an open source record: BACK TO ATLAS, X, backdrop, Escape, opening a second source record, and HOME. A return snapshot must never attach to an unrelated later record.
3. **Repeated source navigation.** Open record A from Chronicle, return; open B, return; open a nested/source relationship record; return again. Each BACK action must restore the latest caller snapshot, not a stale prior snapshot.
4. **Machine exit and re-entry.** HOME from Atlas and from an Atlas-opened canonical record must reach ordinary JIHANKI home. Reopening Atlas starts from its explicitly intended entry state; no stale source-return or previous-map snapshot may leak across this boundary.
5. **Independent renderer ownership.** Atlas remains the only owner of its lens shell and Atlas normalization; Temporal remains the only owner of chronological grouping/date precision; the machine remains the caller-context and artifact lifecycle owner.
6. **Soundscape isolation.** Navigation performance evidence must not be used to split Soundscape. Its operations are asynchronous media/graph workloads, so wall-time measurements alone are insufficient. It remains intact unless repeated single-sample measurements, CPU/heap/GC evidence, callback ownership and media lifecycle evidence converge.

### Required transition test matrix

| ID      | Sequence                                                                                                  | Invariant                                                                                                                                           |
| ------- | --------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| M17-N01 | Home → Atlas / Territory → Atlas / Chronicle                                                              | Machine view is Atlas; Atlas lens is Chronicle; the Temporal renderer is composed without taking over machine state.                                |
| M17-N02 | Chronicle → open record A → BACK TO ATLAS                                                                 | A opens via the canonical machine source lifecycle; BACK restores Chronicle and its pre-open context.                                               |
| M17-N03 | Chronicle → A → BACK → B → BACK                                                                           | The second return restores B's caller snapshot, not A's; no stale snapshot survives a completed return.                                             |
| M17-N04 | Chronicle → A → X / backdrop / Escape                                                                     | Explicit close returns to ordinary machine-owned close semantics; it must not falsely display BACK TO ATLAS or reopen the stale Chronicle snapshot. |
| M17-N05 | Territory with map viewport/scroll → open record → BACK                                                   | Atlas Territory and map snapshot are restored; map state is not held by Temporal or Soundscape.                                                     |
| M17-N06 | Constellations / Trajectories → source → BACK                                                             | Correct lens and normalized state return; record/place/trail focus remains canonical and valid.                                                     |
| M17-N07 | Atlas → HOME → reopen Atlas                                                                               | Ordinary home is reached and no prior source-return context is resurrected.                                                                         |
| M17-N08 | Open a source from Chronicle → open a different machine destination through a supported close/action path | Return owner explicitly invalidates replaced context; no context is inherited by the next unrelated destination.                                    |
| M17-N09 | Temporal's direct record activation and Random record                                                     | Both open canonical records through the same machine lifecycle; Temporal does not create a parallel source viewer or return owner.                  |

### Test implementation constraints

- Prefer a behavior-level test harness around the actual machine controller or extract only a pure, side-effect-free state transition contract after documenting current behavior.
- Do not create an additional browser navigation stack or a second Atlas/Temporal state object.
- Do not test architecture solely by searching minified identifiers/regex snippets. Keep narrow source-shape checks only for non-ownership constraints.
- Verify DOM-level active view, source record ID, opener/focus behavior, scroll restoration, map restoration and machine HOME separately.
- Keep Temporal chronology tests and Atlas renderer tests independently executable.
- Keep Soundscape performance investigation separate from the navigation ownership pass.

### Extraction gate

No machine navigation boundary is ready to extract until M17-N01 through M17-N09 pass in a behavior-level harness and the corresponding browser QA sequence passes at desktop and mobile viewports. If the state object is to be extracted, the first candidate is a machine-owned navigation coordinator that owns only caller snapshots and explicit invalidation, while `JIHANKI_ATLAS` and `JIHANKI_TEMPORAL` remain renderer/domain owners. This is a candidate boundary, not an approved implementation.

## M17.1 — Behavioral Navigation Harness

**Date:** 16 December 2026  
**Implementation:** State and behavior layers are extracted. M17.1 browser acceptance passed 14/14 desktop/mobile scenario executions on run #3051 (commit `1aeb7d973d0f3c661379feecdfe6f3df1aac000d`); the focused navigation gate passed 32/32 and the offline shell validated. The broader Cabinet Yard production regression remains separately open.

### Deconsolidated ownership

The machine-owned lifecycle state is in `js/machine/navigation-coordinator.js`, loaded before the behavior controller and `js/machine.js` by `index.html`. The behavior controller is now separate at `js/machine/navigation-controller.js`; it receives the coordinator and delegates machine-owned side effects through injected callbacks.

| Domain                       | Coordinator field                   | Ownership and lifetime                                                                                                                                                                                                                                     |
| ---------------------------- | ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Atlas current lens and focus | `atlasState` (the former `L`)       | Normalized through `JIHANKI_ATLAS.normalizeState()`; persists while navigating Atlas lenses and resets on physical HOME.                                                                                                                                   |
| Atlas caller snapshot        | `atlasReturn` (the former `R`)      | Captured for one canonical record open; contains prior Atlas state, map viewport and both machine-window/content scroll offsets. `consumeAtlasReturn()` is one-shot. Explicit close invalidates it.                                                        |
| Experience source caller     | `experienceReturn` (the former `H`) | Retains the exact canonical source-record ID/title during contextual Atlas navigation. It survives a BACK TO SOURCE RECORD / BACK TO ATLAS round-trip and is cleared on ordinary close, replacement by a different record, failed contextual open or HOME. |

The coordinator owns no event dispatch. The navigation behavior controller owns the finite delegated-click routes listed below; it does not own state, rendering, audio or persistence. `js/machine.js` retains physical HOME, artifact/overlay lifecycle, record opening, renderer invocation, map/scroll integration, experience-profile execution and unrelated archive/transaction/Museum handlers. It supplies the behavior controller with callbacks to these existing owners.

The artifact-window's `data-return-map` route is delegated to the behavior controller. The separate cabinet-screen expedition return uses the same action marker but remains in the screen-level machine host handler; it is not part of the extracted Atlas route boundary.

### Territory viewport correction

The browser sequence exposed a second state-lifetime requirement: once Territory changes from its map to a place detail, the map DOM no longer exists, so taking a fresh DOM snapshot while opening a record is too late. The controller now captures the live map snapshot before leaving the Territory map and keeps that snapshot in the normalized Atlas state. The coordinator uses the retained state snapshot when a record opens from a place detail. Returning to the place detail preserves the snapshot; returning to the full Territory map restores it after the map controller is rebound.

The retained map snapshot contains the map mode, pan offsets and zoom scale. The archive return snapshot separately contains the artifact-window and artifact-content scroll offsets. No map state is moved into Temporal or Soundscape.

### Behavioral harness

`scripts/navigation-qa.mjs` runs real Chromium interactions at desktop (1440×1000) and mobile (390×844) viewports. It drives the current page controls and checks the machine controller state after each transition. The harness waits for the default Territory lens before explicitly switching to Chronicle/other requested lenses, closes the modal before pressing physical HOME, and compares map zoom against the viewport's own baseline rather than assuming a scale greater than 1.

| Sequence                                                     | Behavioral assertions                                                                                                                                              |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Chronicle → record A → BACK → record B → BACK                | Each record opens through the canonical record lifecycle; each BACK consumes only the latest caller snapshot; the Chronicle lens remains selected.                 |
| Chronicle → record → Escape / X / backdrop                   | Each close route closes the artifact window and clears Atlas and experience return contexts.                                                                       |
| Territory → place record → BACK                              | Restores the prior place detail, map mode/pan/zoom snapshot, machine-window scroll and artifact-content scroll; clearing the place restores the full map viewport. |
| Atlas → physical HOME → reopen Atlas                         | HOME resets Atlas focus/place/trail plus both return contexts; reopening starts at the ordinary Territory entry.                                                   |
| Constellations / Trajectories → canonical source → BACK      | A record opened from a selected Constellations record or authored trajectory evidence returns to that exact lens and its selected record/trail state.              |
| Contextual Atlas from an existing experience record          | The exact source record is retained; BACK TO SOURCE RECORD and BACK TO ATLAS work repeatedly without overwriting the source identity.                              |
| Repeated Atlas lens changes and canonical record round-trips | Territory, Constellations, Chronicle and Trajectories can be revisited without a stale return context or lens state mismatch.                                      |

The harness writes `artifacts/browser-qa/navigation-qa.json` for the CI artifact upload. State tests in `tests/machine-navigation-ownership.test.mjs` verify defensive snapshots, independent `L/R/H` lifetimes, one-shot consumption, guards and HOME reset. Behavior tests in `tests/machine-navigation-controller.test.mjs` cover event routing, state normalization, caller capture/consumption, source-record recovery and renderer/map/scroll callbacks. The focused CI step runs both suites plus Atlas navigation tests.

### Ownership preserved

- `JIHANKI_ATLAS` remains the owner of Atlas lens normalization and rendering.
- `JIHANKI_TEMPORAL` remains the owner of chronology parsing, grouping, ordering and markup. Its record controls emit canonical IDs; the machine owns activation and return.
- `JIHANKI_SOUNDSCAPE` and `js/soundscape.js` remain intact. Navigation timing is not used to justify a Soundscape split.
- The coordinator owns no rendering, DOM markup, Temporal data or audio lifecycle.
- The navigation behavior controller owns no persistent state or rendering; it delegates to machine-provided callbacks and does not reach into Atlas/Temporal internals.
- `JIHANKI_EXPERIENCE.execute()` remains in the machine host because it is an approved profile/handler boundary, not an Atlas/Chronicle navigation event.

### Acceptance gate

M17.1 is behaviorally accepted: all seven scenario groups passed at both desktop (1440×1000) and mobile (390×844) viewports, for 14/14 executions and zero failures on workflow run #3051. The dedicated coordinator/controller/Atlas gate passed 32/32; syntax and offline-shell regeneration/check also passed on that code line. The wider Cabinet Yard/Game production gate still fails on unrelated pre-existing integration assertions, and the later aggregate tests in that job are skipped; this does not invalidate the focused navigation evidence. M17.1 acceptance does not imply the entire repository regression suite is green.

## M44 — purchase/dispense ownership extraction

`js/machine/transaction-controller.js` now owns the archive purchase orchestration formerly embedded in `ue()`. The machine host supplies adapters for live-catalogue lookup, inventory, validated interaction-model transitions, credits, receipt creation, Collection insertion, dispense audio, event journaling, record opening and visitor feedback.

The controller contains no machine state, DOM rendering/listeners, receipt storage or audio lifecycle. It does not implement a second credit balance or decide whether a transaction may be completed: all state changes still pass through `JIHANKI_INTERACTION`. Inventory, Receipts and Collection retain their existing data ownership. COIN insertion, credit UI and physical controls remain in `js/machine.js`.

The new focused test suite covers transaction ordering, live and non-live records, stock rejection, abort/refund and rejected completion. CI also reruns `tests/interaction-model.test.mjs` to protect the underlying transition owner. The transaction module is loaded before the machine host and present in the generated offline shell. Focused orchestration/model tests passed 15/15. Workflow run [#3065](https://github.com/ilyaminineli/jihanki-site/actions/runs/49700047232) passed the live desktop and mobile purchase paths, each verifying a completed matching transaction, persisted and visible receipt, changed Collection, zero credits and no browser/local-request errors. The same run passed 14/14 deterministic M17.1 desktop/mobile navigation scenarios. Syntax and offline-shell checks passed. M44 extraction 3 is behaviorally accepted; the unrelated Cabinet Yard production gate remains red and the later aggregate stages are skipped.

## M44.4 — Maintenance access and lifecycle orchestration — accepted

`js/machine/maintenance-controller.js` owns only the transient hidden service-access protocol: ordered HOME/HOME/HOME/COIN/COIN inputs, seven-second rolling window, eight-second authorization, the 2.6-second long hold, cancellation and one-click suppression after entry. Accepted enter/exit effects are delegated to the machine host. `JIHANKI_INTERACTION.view` remains the only persistent owner of the service view; no duplicate service flag remains. The brief `enteringService` phase preserves the existing pre-transition audio/close ordering but does not become persistent state.

`js/maintenance.js` remains the renderer. Inventory, Receipts, Collection, Events, Atlas, Temporal, shared audio and physical controls retain their owners. The exact hidden sequence and visitor-facing behavior are unchanged.

The focused maintenance/interaction-model gate passed 20/20. Workflow run [#3083](https://github.com/ilyaminineli/jihanki-site/actions/runs/49701497576) passed the real maintenance sequence on desktop and mobile, including suppressed entry click and explicit exit; both ended idle with zero page errors or failed local requests. Purchase desktop/mobile and M17.1 navigation 14/14 passed in the same Chromium run. Syntax and 94-dependency offline-shell validation passed. The unrelated Cabinet Yard test gate remains 62/71 and prevents aggregate workflow acceptance.

## M44.5 — Thin public machine API façade — accepted

`js/machine/public-api.js` defines the fixed, frozen public method contract for `window.JIHANKI_MACHINE`: 18 operations in their existing order. It rejects missing/non-function methods and copies only declared operations, preventing internal host keys from leaking.

`js/machine.js` continues to implement the operations through its existing closures and passes those references to the façade. The façade has no interaction state, DOM, rendering, event, audio or persistence ownership.

Six contract tests passed. Workflow run [#3093](https://github.com/ilyaminineli/jihanki-site/actions/runs/49702196340) on `2df03403942f8235b1fcf0dad0219dad300e0a1d` passed the façade gate, syntax check and 95-dependency offline-shell regeneration/check. Desktop/mobile Chromium passed the full visitor journey, including both purchase paths, both maintenance paths and 14/14 navigation scenarios. The broader Cabinet Yard gate remains separately red at 62/71. M44.5 is behaviorally accepted.

## M44 — Deconsolidation status — M44.1–M44.16 closed

The previous M44.6 “in progress” note is a historical snapshot. The authoritative current status is [M44 Refactoring and Deconsolidation Plan](M44_DECONSOLIDATION_PLAN.md): M44.1–M44.6.3 accepted; M44.7–M44.11 profiling/cache decisions closed; M44.12–M44.16 legacy ESM audit, test-contract reconciliation and removal of the unmounted standalone runtime completed.

The final M44 decisions preserve `js/soundscape.js` and `js/audio.js` without extraction, keep the Range-aware media-cache feature deferred, retain the classic `js/game-engine.js` / `js/game-save.js` production path and its legacy-save compatibility reader, and keep the M17.1 navigation coordinator/controller as dedicated behavior owners. No additional runtime extraction is approved without fresh measured visitor impact and a demonstrable ownership boundary.

M44 is closed as an engineering/deconsolidation track. This does not close M15's external physical-device/assistive/audible acceptance, M16's uncoached slice acceptance, or M17's human acceptance.


## Exact-head verification — 29 December 2026

Runtime candidate `9fe6ee183169e336da8835227603a387f27ecd79` passed Archive/Browser [run #52407380336](https://github.com/ilyaminineli/jihanki-site/actions/runs/52407380336), including desktop/mobile Chromium across five viewport scenarios with zero reported errors or warnings. QA baseline [run #52406140139](https://github.com/ilyaminineli/jihanki-site/actions/runs/52406140139) passed **377/377** regression tests on the same runtime candidate before the final browser-test-only title parser adjustment. The HOME regression covers exiting from an archive category while the game host still owns the active session; the purchase-pending rejection remains covered.
