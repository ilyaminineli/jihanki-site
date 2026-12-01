# JIHANKI — Cabinet Forecourt Sound Design / Final Handoff

**Role:** Sound Designer  
**Branch:** `game-design`  
**Latest shared source snapshot re-audited:** `38698bc1e78be6f02122eb7f72fb795c706145aa`  
**Sound-map event-contract commit:** `9803169835023dcfcb0d45b5c80d9bbf8f410c8a`  
**Earlier Sound commits:** `0eda845286b255b5f7c38c7bdc7cc29168cf9f28`, `9a44601dbe87ef79fdb131be41d7e90dd236ff04`, `f7e7627c0d9c417e08c6ee2a7a1703a8aafe3aeb`  
**Task / feature:** `JH-SND-001` / `JH-FTR-016`  
**Final-round status:** **READY WITH KNOWN LIMITATIONS** — the source-level audio integration is aligned to the machine-hosted build; real-browser and audible playback verification remain for the owner  
**Scope:** Soundscape definition and documentation only. No application, CSS, game-engine, machine-control, archive, audio-runtime or QA-owned source files changed.

## 1. Binding sound identity

**One application, one cabinet, one shared audio owner.**

The original JIHANKI application in `index.html` hosts both archive and game-world states. Its physical cabinet remains the persistent frame, while the game renderer changes content inside `#screen-content`. Audio must follow that same model.

- `js/audio.js` remains the only ambient/audio owner.
- The original machine loop continues across archive and game states. Scene changes select an existing profile; they do not create another player or restart a second loop.
- The original HOME, coin, selector and pickup controls keep their canonical ownership.
- Game inventory pickup is distinct from archive purchase and receipt issuance.
- The shared mute setting applies to all machine states.
- No essential interaction, clue, state transition or progression step depends on hearing a sound.

The soundscape JSON is a declarative design and integration contract. The current runtime calls `JIHANKI_AUDIO` directly; it does not load `data/game-soundscape.json`.

## 2. Current integrated host — source audit

The inspected canonical application is `index.html`. It loads `js/audio.js`, the Systems game modules, and `js/game/cabinet-host.mjs`. The cabinet host mounts the game display inside the existing `#screen-content`; it does not create a second page or a second audio owner. `game.html` is now a redirect-only compatibility stub to `index.html`, not a playable destination.

The Systems engine remains audio-agnostic. The cabinet host subscribes to engine snapshots to update the CRT, but its current subscription callback does not consume the engine event payload for sound. The live sound calls occur directly after accepted physical-control or machine operations in `js/machine.js` and `js/game/cabinet-host.mjs`. The soundscape JSON records those real call sites without pretending to be loaded by the runtime.

### Shared audio module

The existing owner in `js/audio.js` provides:

- One ambient loop: `media/sound/jihanki-sfx/jihanki-music-loop.opus`.
- Existing profiles: `idle`, `browsing`, `reading`, `dispensing`, `service`, `collection`, and `anomaly`.
- `start()`, `setState()`, `sfx()`, `eventCue()`, and `eventSequence()`.
- One mute preference: `jihanki.audio.muted.v1`.

The loop starts after the original document's first pointer gesture. This is the existing application-level activation path; no game-specific start screen or additional audio activation step is required.

## 3. Existing controls and actual cue mapping

The physical selectors retain their archive meanings in both ordinary archive mode and game mode. Their activation is a machine operation; they are not relabelled as a second game-control bank.

| Existing physical control | Actual identity | Current sound behaviour | Meaning in game mode |
| --- | --- | --- | --- |
| Selector 1 | `#video` — VIDEO / `video` | One `button` cue on explicit activation; enters `browsing` | Opens the canonical video archive in the same CRT |
| Selector 2 | `#photo` — PHOTO / `photo` | Same one `button` cue | Opens the canonical photo archive; `photo-02` exposes FOLLOW RETURN TRACE |
| Selector 3 | `#note` — UTAU / `utau` | Same one `button` cue | Opens the UTAU archive |
| Selector 4 | `#yokai` — DOCS / `text` | Same one `button` cue | Opens the documents/text archive |
| Selector 5 | `#music` — MUSIC / `music` | Same one `button` cue | Opens the music archive |
| Selector 6 | `#sound` — SOUND / `sound` | Same one `button` cue | Opens the sound archive/listening material |
| Selector 7 | `#text` — NOTES / `text-index` | Same one `button` cue | Opens canonical Notes; the game Field Notebook remains separate |
| Selector 8 | `#other` — PERFORMANCE / `performance` | Same one `button` cue | Opens the performance archive |
| COIN | `#coin-button` | `coinDrop` only after the original `INSERT_CREDIT` transition is accepted; then `dispensing` for 850 ms | Still inserts archive credit. It is not game currency or a quest shortcut |
| HOME | `#home-button` | One `home` cue after an accepted mode exit, then `idle` | In game mode, HOME delegates to `JIHANKI_MACHINE.exitGameMode()`; the original machine renders normal JIHANKI home and the game save is preserved. Rejected exits do not sound |
| MEMORY / PICK UP | `#memory-button` | Archive mode: existing button cue and archive dispense path | Forecourt: button cue, then Carbon Slip pickup sequence on first accepted collection. Return Channel: button cue and opens Pocket. Already-held Carbon Slip: button cue only |

All eight selectors are handled by the original `js/machine.js` click handler. Their categories do not change in game mode. BACK TO TRACE restores the active game scene after temporary archive browsing.

### Game pickup — Carbon Slip

The actual game pickup path is in `js/game/cabinet-host.mjs`:

1. The visitor activates the physical MEMORY / PICK UP control while in Forecourt.
2. The host checks game mode, scene, pending archive transaction, maintenance state and whether the Carbon Slip is already held.
3. For a pending pickup, it plays `JIHANKI_AUDIO.sfx("button")`.
4. It calls `engine.performAction("pickup-tray")`.
5. Only if the action is accepted and the object was not already collected does it play `JIHANKI_AUDIO.eventSequence(["takeOff", "pickupClose"])`.

This adds the object to the separate game inventory only. It does not create an archive receipt, spend credits, decrement archive stock or add an archive collection item. Repeated pickup does not replay the two-part sequence.

In Return Channel, MEMORY / PICK UP opens the game-local Pocket and emits only the button cue. If the Carbon Slip is already held, it produces an already-retrieved response and does not play another pickup sequence. If an archive purchase is pending or maintenance owns the control, the host yields to the original machine handler.

### Archive dispense — distinct from game pickup

A successful archive purchase in `js/machine.js` creates its canonical receipt, updates the collection and accepts `PURCHASE_COMPLETE`; it then plays the existing sequence:

`ticket → takeOff → pickupClose`

This is not the Carbon Slip sound. The game pickup is `takeOff → pickupClose` only.

### HOME and keyboard return

The game-mode HOME and Escape handlers use the host's `exitGameModeFromHost(source)` path, which delegates the accepted `EXIT_GAME_MODE` transition to `JIHANKI_MACHINE.exitGameMode()`. The original machine renders normal JIHANKI home; the game save is preserved and only transient host presentation references are cleared. One `home` cue and the `idle` profile are applied only after the machine accepts the exit. A rejected exit does not sound. BACK TO TRACE remains distinct: it restores the saved game view after temporary archive browsing and does not exit game mode.

## 4. Scene and panel profiles

| In-machine display state | Existing profile | Source-level behaviour |
| --- | --- | --- |
| Cabinet Forecourt | `idle` | Stable cabinet/Forecourt state |
| Return Channel (`machine-interior`) | `service` | Existing quieter internal/service profile |
| Game Pocket | `collection` | Panel state inside the CRT |
| Game Field Notebook | `collection` | Panel state inside the CRT |
| Game Save / Status | `collection` | Panel state inside the CRT |
| Archive categories and maps | `browsing` | Existing archive handler |
| Archive record viewer | `reading` | Existing record viewer |
| Accepted archive coin | transient `dispensing` | Existing machine transaction |
| Successful archive dispense | existing dispense sequence | Existing archive transaction |
| Maintenance | `service` | Existing maintenance/service interface |

The host sets profiles from `renderGame(panel)`. No extra interior ambience, entry sting, random event or game-only loop is introduced. The optional `anomaly` profile remains reserved for an explicit authored state; it is not used as continuous horror ambience.

## 5. The supplied layout reference

The branch contains `css/layout/jihanki_layout.css`. It is useful as an additional physical-geometry reference: it records dimensions and positions for the cabinet artwork, CRT, pickup area, HOME control, coin acceptor, selector bank, eight anonymous button positions, lamps and slots.

There is an important implementation distinction:

- The layout file contains measurement declarations labelled `button_1` through `button_8`; those labels are not DOM IDs or semantic game actions.
- It contains no selector blocks and no scale/transform declarations, and `index.html` does not load it.
- The actual eight active selectors and their archive categories are defined by the existing `index.html` elements and `data-category` attributes.
- The active machine scale and layout remain implemented through the canonical machine styles and existing scale logic.

Therefore, I used `css/layout/jihanki_layout.css` as a geometry reference, not as an active stylesheet or proof of eight newly-created runtime controls. The eight physical selectors already exist in the application. Translating these measurements into live geometry or adding control elements belongs to the Web Developer; this Sound Designer pass does not modify that file.

## 6. Cue sources and provenance

The current soundscape references stable archive IDs. The IDs and their media paths were checked against `data/archive.js` and `data/media-manifest.json` on the inspected branch.

| Archive ID | Source media | Runtime use |
| --- | --- | --- |
| `jihanki-sfx-coin-drop` | `media/sound/jihanki-sfx/additional/coin_drop.opus` | Accepted archive credit only |
| `jihanki-sfx-obtain-ticket` | `media/sound/jihanki-sfx/additional/obtain_ticket.opus` | First cue in a successful archive dispense sequence |
| `jihanki-sfx-take-off` | `media/sound/jihanki-sfx/additional/take_off.opus` | Game Carbon Slip pickup and archive dispense |
| `jihanki-sfx-pickup-close` | `media/sound/jihanki-sfx/additional/pickup_close.opus` | Follows `takeOff` in the two relevant pickup sequences |
| `eli-texture-road-crickets` | `media/sound/eli/textures/road_crickets.opus` | Optional field-listening candidate; disabled |

The selected machine-cue records are attributed to Eli. No participant voice recording is used by the current slice. This handoff does not claim a separate broader redistribution licence. No source recording was edited, renamed, duplicated or overwritten.

### Optional roadside recording

`eli-texture-road-crickets` remains disabled. Its archive description says it was recorded alongside a road but does not identify the exact road or establish that it belongs to this particular Forecourt. It must not be presented as documentary sound from this exact site.

Do not enable it until it has been auditioned and a scene-scoped player can respect the shared mute control and stop promptly. It remains optional and must never be required to complete a clue or quest.

## 7. Accessibility and known audio limitations

- Archive and game modes share `jihanki.audio.muted.v1`; there is no game-only mute control or preference.
- Reduced-motion and audio preferences remain independent.
- Selector and physical-control sounds occur only on explicit activation; not on hover or focus.
- The forecourt-hum and return-pipe Listen interactions record `sound-heard` and provide written responses. They do not start another field recording.
- Missing, blocked or muted audio does not block any action or progression.
- The existing `js/audio.js` mute function mutes the loop and prevents new cues, but it does not retain references to one-shot Audio objects already playing. A one-shot may finish its short tail after mute; muting during an `eventSequence` prevents the next cue but cannot cancel the currently playing cue.

### Accepted machine-operated hotspot feedback

The current `js/game/cabinet-host.mjs` `performHotspot(spotId)` path first calls `engine.performAction(spotId)`. Rejected results return before any cue. After an accepted result, the host emits exactly one `JIHANKI_AUDIO.sfx("button")` when the authored hotspot has `spot.action === "operate"` and a truthy `spot.flagId`.

This direct action-result call is the active sound binding. The Systems engine emits the exact event type `machine-operated` with `detail.hotspotId`; the sound map uses that event name verbatim. The current Web host does not dispatch audio from the subscription payload: it emits one `JIHANKI_AUDIO.sfx("button")` after the accepted `performHotspot()` result, and only when the hotspot is `operate` with a truthy `flagId`. Unflagged operations, other hotspot types and rejected actions remain silent. Do not add a second event listener for this cue.

### Systems engine event-contract alignment

The sound map uses the Systems contract's exact engine event types for the two game actions that have cues:

- `machine-operated` — `detail.hotspotId` identifies the accepted `cooling-switch` action. The Web host emits one `button` cue directly after the accepted command result when the hotspot has a `flagId`.
- `object-collected` — `detail.objectId === "obj-carbon-slip"` identifies the accepted Carbon Slip collection. The Web host emits `takeOff` then `pickupClose` only after the physical pickup action succeeds and the item was not already held.
- `scene-entered` changes only the existing ambience profile; it adds no transition sting.
- `sound-heard` records the visitor's Listen selection and written response; it does not start another recording or imply that playback was audible.
- `machine-home` is emitted by the engine's `returnToStart()` game-scene method. The current physical HOME path does **not** call that method: it exits game mode through `JIHANKI_MACHINE.exitGameMode()` and uses the host's one HOME cue only after acceptance.

The Systems public subscription supplies `(snapshot, event)`, with `event.type`, `event.detail` and `event.events`. The current Web host subscription uses snapshots for rendering; machine-operation and pickup cues remain direct accepted-result calls. This is intentional: do not wire the same cues a second time from `engine.subscribe()`.

## 8. Verification evidence and boundary

### Source checks performed in this final pass

Re-audited the shared remote `game-design` branch at `38698bc1e78be6f02122eb7f72fb795c706145aa`, including the current Sound map and the changed Web/Systems/Game Design/QA files. The Sound-map event-alignment commit is `9803169835023dcfcb0d45b5c80d9bbf8f410c8a`; this evidence refresh does not change runtime audio code. Checked:

- `index.html` loads the one shared audio module and the in-CRT game host.
- `js/audio.js` owns the single loop, existing profiles, shared mute preference and audio methods.
- `js/machine.js` owns the original selectors, accepted coin insertion, ordinary HOME, archive pickup, record reading and successful archive dispense.
- `js/game/cabinet-host.mjs` at `cdaa7711cda9823be190cf87ac5618d3b86155db` keeps the direct accepted-result cue path and machine-owned HOME exit.
- `js/game-engine.js` at `212ad896940e38cb334676ff1744fcd85b8f8c7d` emits `object-collected`, `machine-operated`, `scene-entered`, `sound-heard` and the other documented public events.
- `data/game/world.json` at `4125ef335183374f6c1cb5618a4ca7d9d2efe307` retains stable `pickup-tray` / `obj-carbon-slip` and `cooling-switch` / `cooling-relay-on` semantics; its authored orientation strings now match the machine-owned HOME lifecycle.
- `js/audio.js` at `221db3edfc26470dbb3867306f4fad61c178c913` remains the sole shared audio owner and mute preference implementation.
- Machine-cue source IDs resolve in `data/archive.js`, and their file paths are present in `data/media-manifest.json`.
- The supplementary `css/layout/jihanki_layout.css` reference and current active index stylesheet list.
- The current QA report, test file, QA handoff, Web Developer handoff, Game Designer handoff, Systems integration contract and owner playtest guide.

### Automated evidence available from GitHub Actions

At the audited branch HEAD `38698bc1e78be6f02122eb7f72fb795c706145aa`:

- QA baseline run **46731377174** completed **success**: **89 passed, 0 failed, 0 skipped, 0 TODO**. The regression suite included the shared-audio handoff/API checks and the updated compact-CRT/pictogram tests. It does not yet assert the new exact `object-collected` / `machine-operated` event names as a dedicated sound-map test.
- Archive validation run **46731351125** completed **failure** in `node scripts/validate-archive.mjs` because of two unresolved relative documentation links outside Sound ownership:
  - `docs/design/research/LIMINAL_ART_GAME_REFERENCE_STUDY.md:279` → `../implementation/owner-correction-briefs/README.md` (target does not exist).
  - `docs/design/templates/ART_GAME_MECHANIC_DESIGN_TEMPLATE.md:71` → the same unresolved target.

The QA regression suite passed. Archive/reference integrity failed at the unresolved relative links; media-manifest validation was skipped. This Sound Designer role did not run a local Node command or modify the failing files.

### Not performed by this role

- No local checkout or local `git status` was available; the repository was inspected and updated through remote GitHub file/commit operations.
- No real-browser playback or audible mix audition was performed by Sound Design.
- No physical touch-device, screen-reader or desktop/mobile layout session was performed by Sound Design.
- No unfamiliar-player 5–10-minute session was performed.

These limitations are not represented as successful browser or device verification. The project owner should use the existing `docs/qa/CABINET_FORECOURT_PLAYTEST_GUIDE.md` for the independent browser/device pass.

## 9. Cross-role handoff

**Web Developer**

- Preserve the single `JIHANKI_AUDIO` owner, selector cues, accepted-coin cue, accepted flagged `operate` button cue, machine-owned HOME exit cue and separate game/archive pickup sequences.
- Avoid emitting a second `machine-operated` cue from the engine subscription; the host already calls it once after an accepted flagged operation.
- The current HOME destination is normal JIHANKI home via `JIHANKI_MACHINE.exitGameMode()`, not the game's Forecourt scene.
- Use `css/layout/jihanki_layout.css` only as a geometry reference; the file is not currently loaded and does not itself define DOM control identities or working scale rules.

**Systems Engineer**

- Keep the engine audio-agnostic. Its public event types are `object-collected` and `machine-operated` for the two mapped game cues; the engine must not own or instantiate audio. The current host dispatches from accepted command results, not the subscription payload.
- If Carbon Slip provenance expands beyond `pickup-tray`, expose the originating hotspot/action to the host rather than broadening the sound trigger by object ID alone.

**Game Designer**

- Keep the selector categories, COIN archive-credit role, HOME return and MEMORY / PICK UP semantics stable. No new cue is needed for quest completion or the written Listen clue.

**QA Engineer**

- Keep `tests/soundscape-handoff.test.mjs` aligned with the shared audio owner, stable source IDs and exact Systems event names `object-collected` / `machine-operated`; retain its legacy `integrationEvents.status` expectation until the QA-owned test is deliberately updated.
- Add an automated assertion for both mapped event names and, where practical, one-call/no-call coverage for accepted Carbon Slip pickup and accepted flagged operate versus rejected/unflagged actions.
- Browser-test one shared loop, selector feedback, accepted/rejected COIN, machine-operated action, HOME/Escape, first/repeat Carbon Slip pickup, archive purchase sequence, shared mute persistence and sound-off progression.

## 10. Changed-file boundary

This final Sound Designer pass updates only:

- `data/game-soundscape.json` — actual in-CRT runtime bindings, control identities, event/source mapping and layout-reference status.
- `docs/sound/CABINET_FORECOURT_SOUND_DESIGN.md` — current source audit, integrated cue contract, limitations and owner handoff.
- `docs/agents/handoffs/sound-designer.md` — final-round role status and persistent handoff.

No runtime, CSS, archive, game-engine, world/quest, service-worker or QA-owned source files were edited. No merge or deployment was performed.


## 11. Owner-correction and task tracking

- Registered task: `JH-SND-001`; feature: `JH-FTR-016` (shared machine audio).
- Reviewed the current owner-correction index and full `JH-UI-001_MACHINE_MODE_CRT_AND_CONTROL_INTEGRATION.md` brief. No correction item directly changes the soundscape event map. `JH-UI-001-C1`, C2 and C3 remain `IN_PROGRESS`; C4 remains `OPEN`; C5 remains `BLOCKED` pending integrated browser/device acceptance. Sound's HOME wording follows C1 and does not treat `machine-home` as the physical HOME route.
- The canonical game world now carries the corrected HOME orientation: physical HOME exits to ordinary JIHANKI home; `channel-return` remains the in-world Return Channel → Forecourt transition; BACK TO TRACE is the archive-view return.
- The live soundscape remains internal machine metadata, not a separate player-facing destination. The only audio owner and mute preference remain the original JIHANKI `js/audio.js` subsystem.

## Owner-correction briefs — current owner decisions and verification

Before using this document as the basis for a new task, implementation, design revision or QA pass, read the [Owner-Correction Briefs index](../implementation/owner-correction-briefs/README.md) and inspect every relevant brief. These briefs collect explicit owner findings from review of the integrated application, including bugs, incorrect UI/design, confusing interactions and implementation suggestions. A relevant brief supersedes conflicting older instructions or assumptions in this document. Record related brief/item IDs in the task and handoff. Track resolution in the original brief; mark an item SOLVED only after the requested change is actually implemented and verified at an exact commit SHA. For UI/interaction changes, include representative real-browser/device evidence. Do not mark a defect solved from documentation edits or automated tests alone.
