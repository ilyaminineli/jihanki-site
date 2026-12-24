# JIHANKI — Cabinet Yard Sound Design / Final Handoff

**Role:** Sound Designer  
**Branch:** `game-design`  
**Latest integrated source HEAD audited for final stabilization:** `7586607f58885b04a1937909956f6dc2caea4fc0` (2 December 2026; latest branch tip at audit `9df67373bf95571cbcfc341716d8efa4b8def662` is one Systems-handoff-only commit ahead)  
**Sound-map event-contract commit:** `9803169835023dcfcb0d45b5c80d9bbf8f410c8a`  
**Earlier Sound commits:** `0eda845286b255b5f7c38c7bdc7cc29168cf9f28`, `9a44601dbe87ef79fdb131be41d7e90dd236ff04`, `f7e7627c0d9c417e08c6ee2a7a1703a8aafe3aeb`  
**Task / feature:** `JH-SND-001` / `JH-FTR-016`  
**Final-round status:** **READY WITH KNOWN LIMITATIONS** — cue/event mapping and active-mute interruption are source-integrated and automated-QA-covered; real-browser audible playback, mix and device acceptance remain outstanding  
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

| Existing physical control | Actual identity                 | Current sound behaviour                                                                                 | Meaning in game mode                                                                                                                                                           |
| ------------------------- | ------------------------------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Selector 1                | `#video` — VIDEO / `video`      | One `button` cue on explicit activation; enters `browsing`                                              | Opens the canonical video archive in the same CRT                                                                                                                              |
| Selector 2                | `#photo` — PHOTO / `photo`      | Same one `button` cue                                                                                   | Opens the canonical photo archive; `photo-02` exposes FOLLOW RETURN TRACE                                                                                                      |
| Selector 3                | `#note` — UTAU / `utau`         | Same one `button` cue                                                                                   | Opens the UTAU archive                                                                                                                                                         |
| Selector 4                | `#yokai` — DOCS / `text`        | Same one `button` cue                                                                                   | Opens the documents/text archive                                                                                                                                               |
| Selector 5                | `#music` — MUSIC / `music`      | Same one `button` cue                                                                                   | Opens the music archive                                                                                                                                                        |
| Selector 6                | `#sound` — SOUND / `sound`      | Same one `button` cue                                                                                   | Opens the sound archive/listening material                                                                                                                                     |
| Selector 7                | `#text` — NOTES / `text-index`  | Same one `button` cue                                                                                   | Opens canonical Notes; the game Field Notebook remains separate                                                                                                                |
| Selector 8                | `#other` — PERF / `performance` | Same one `button` cue                                                                                   | Opens the performance archive                                                                                                                                                  |
| COIN                      | `#coin-button`                  | `coinDrop` only after the original `INSERT_CREDIT` transition is accepted; then `dispensing` for 850 ms | Still inserts archive credit. It is not game currency or a quest shortcut                                                                                                      |
| HOME                      | `#home-button`                  | One `home` cue after an accepted mode exit, then `idle`                                                 | In game mode, HOME delegates to `JIHANKI_MACHINE.exitGameMode()`; the original machine renders normal JIHANKI home and the game save is preserved. Rejected exits do not sound |
| MEMORY / PICK UP          | `#memory-button`                | Archive mode: existing button cue and archive dispense path                                             | Yard: button cue, then Carbon Slip pickup sequence on first accepted collection. Return Channel: button cue and opens Pocket. Already-held Carbon Slip: button cue only        |

All eight selectors are handled by the original `js/machine.js` click handler. Their categories do not change in game mode. BACK TO TRACE restores the active game scene after temporary archive browsing.

### Game pickup — Carbon Slip

The actual game pickup path is in `js/game/cabinet-host.mjs`:

1. The visitor activates the physical MEMORY / PICK UP control while in Yard.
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

| In-machine display state            | Existing profile           | Source-level behaviour                    |
| ----------------------------------- | -------------------------- | ----------------------------------------- |
| Cabinet Yard                        | `idle`                     | Stable cabinet/Yard state                 |
| Return Channel (`machine-interior`) | `service`                  | Existing quieter internal/service profile |
| Game Pocket                         | `collection`               | Panel state inside the CRT                |
| Game Field Notebook                 | `collection`               | Panel state inside the CRT                |
| Game Save / Status                  | `collection`               | Panel state inside the CRT                |
| Archive categories and maps         | `browsing`                 | Existing archive handler                  |
| Archive record viewer               | `reading`                  | Existing record viewer                    |
| Accepted archive coin               | transient `dispensing`     | Existing machine transaction              |
| Successful archive dispense         | existing dispense sequence | Existing archive transaction              |
| Maintenance                         | `service`                  | Existing maintenance/service interface    |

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

| Archive ID                  | Source media                                            | Runtime use                                            |
| --------------------------- | ------------------------------------------------------- | ------------------------------------------------------ |
| `jihanki-sfx-coin-drop`     | `media/sound/jihanki-sfx/additional/coin_drop.opus`     | Accepted archive credit only                           |
| `jihanki-sfx-obtain-ticket` | `media/sound/jihanki-sfx/additional/obtain_ticket.opus` | First cue in a successful archive dispense sequence    |
| `jihanki-sfx-take-off`      | `media/sound/jihanki-sfx/additional/take_off.opus`      | Game Carbon Slip pickup and archive dispense           |
| `jihanki-sfx-pickup-close`  | `media/sound/jihanki-sfx/additional/pickup_close.opus`  | Follows `takeOff` in the two relevant pickup sequences |
| `eli-texture-road-crickets` | `media/sound/eli/textures/road_crickets.opus`           | Optional field-listening candidate; disabled           |

The selected machine-cue records are attributed to Eli. No participant voice recording is used by the current slice. This handoff does not claim a separate broader redistribution licence. No source recording was edited, renamed, duplicated or overwritten.

### Optional roadside recording

`eli-texture-road-crickets` remains disabled. Its archive description says it was recorded alongside a road but does not identify the exact road or establish that it belongs to this particular Yard. It must not be presented as documentary sound from this exact site.

Do not enable it until it has been auditioned and a scene-scoped player can respect the shared mute control and stop promptly. It remains optional and must never be required to complete a clue or quest.

## 7. Accessibility and known audio limitations

- Archive and game modes share `jihanki.audio.muted.v1`; there is no game-only mute control or preference.
- Reduced-motion and audio preferences remain independent.
- Selector and physical-control sounds occur only on explicit activation; not on hover or focus.
- The yard-hum and return-pipe Listen interactions record `sound-heard` and provide written responses. They do not start another field recording.
- Missing, blocked or muted audio does not block any action or progression.
- Archive and game modes share `jihanki.audio.muted.v1`; there is no game-only mute control or preference.
- Reduced-motion and audio preferences remain independent.
- Selector and physical-control sounds occur only on explicit activation; not on hover or focus.
- The yard-hum and return-pipe Listen interactions record `sound-heard` and provide written responses. They do not start another field recording.
- Missing, blocked or muted audio does not block any action or progression.
- The Web-owned `js/audio.js` implementation now tracks active one-shot `Audio` instances. When the shared mute setting changes from off to on, it advances the event-sequence generation, pauses and rewinds active one-shots, and invalidates the rest of any in-progress `eventSequence()`. Re-enabling sound does not resume a sequence cancelled by mute.
- QA's current soundscape handoff test verifies that active `sfx()`, event-cue and sequence instances stop/rewind, that an interrupted Carbon Slip pickup sequence does not resume after unmute, and that new cues remain blocked while muted.
- These are source and automated-harness findings, not an audible measurement. Browser/device stop latency, audible balance, activation restrictions and mute-preference persistence still require listening tests.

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

### Historical source checks at final-round HEAD — 1 December snapshot; superseded by the current audit below

Re-audited the locked remote branch `game-design` at HEAD `8173f1ae52598a0f1f455703a47a8500a699129d` (1 December 2026, 20:01:57 UTC). The nine commits since the previous Sound contribution changed Game Designer, QA, Web Developer, owner-correction, playtest-guide and QA-report files; no Sound-owned map, design document or runtime audio file changed in that interval.

The current source revisions checked were:

- `js/game/cabinet-host.mjs` — `cdaa7711cda9823be190cf87ac5618d3b86155db`.
- `js/game-engine.js` — `212ad896940e38cb334676ff1744fcd85b8f8c7d`.
- `js/audio.js` — `221db3edfc26470dbb3867306f4fad61c178c913`.
- `data/game-soundscape.json` — `c750fe7072e0bcf9db8339cdc6c92adc950d4f48`.
- `data/archive.js` — `cd3d2dd7b431970345dc5c4ee899d86a220882dc`.
- `data/media-manifest.json` — re-fetched on the same branch snapshot.
- `tests/soundscape-handoff.test.mjs` — `8b4b4493de3b0d839eb034619adcc1009ac3ce3b`.
- `tests/cabinet-host-interaction.test.mjs` — `07756edec904923bb2d193e937004d3cb857e580`.

### Integration findings

- The declarative map remains version 1 and is not runtime-loaded. The single runtime owner remains `js/audio.js` / `window.JIHANKI_AUDIO`; one ambient loop, existing profile set and shared `jihanki.audio.muted.v1` preference are reused.
- The mapped action events remain exact: `object-collected` with `detail.objectId === "obj-carbon-slip"`, and `machine-operated` with `detail.hotspotId === "cooling-switch"`. The engine remains audio-agnostic; the Web host emits cues from accepted command results, not a second subscription listener.
- `performHotspot()` returns before audio on rejected actions. After acceptance it emits one `sfx("button")` only for `spot.action === "operate"` with a truthy `spot.flagId`. The current authored cooling switch satisfies that condition.
- The first accepted physical Carbon Slip pickup emits the button cue followed by `eventSequence(["takeOff", "pickupClose"])`. Archive ticket dispense remains a separate machine transaction; repeat pickup does not replay the sequence.
- All five soundscape source IDs were resolved in `data/archive.js`; their referenced media paths are present in `data/media-manifest.json`. No source recording or provenance metadata was changed. `eli-texture-road-crickets` remains disabled because its record does not establish the Cabinet Yard as its exact location.
- Scene/panel mapping still uses the existing profiles: Yard `idle`, Return Channel `service`, Pocket/Notebook/Save-Status `collection`, archive categories `browsing` and archive records `reading`. No new loop or scene-transition sting is introduced.
- The shared audio module reads and persists the existing mute preference. Mute prevents new `sfx` / sequence cues and mutes the loop. It does not retain references to one-shot Audio objects already playing, so a short one-shot tail may continue after mute; muting during a sequence suppresses its next cue but does not cancel the active cue.

### Automated evidence on the exact inspected HEAD

GitHub Actions QA baseline run **#155 / ID `46733070939`** completed **success** on `8173f1ae52598a0f1f455703a47a8500a699129d`. Its job log reports **89 tests, 89 passed, 0 failed, 0 skipped, 0 TODO**. The run includes the updated soundscape contract test, which now checks the exact `object-collected` / `machine-operated` vocabulary, event details, declarative cue binding, Systems event emission, shared audio API availability, profile switching, mute blocking and pickup event-sequence progression.

The host integration test also verifies the physical Carbon Slip pickup sequence and the in-machine action-bank route. It does **not** currently assert the machine-operated cue call count at the live host boundary for accepted, rejected and unflagged actions. The current host source was inspected directly; the single-call condition is therefore source-verified, not covered by a dedicated behavioural assertion.

Archive/reference validator run **#1395 / ID `46733071065`** failed on that same HEAD in `node scripts/validate-archive.mjs` because of two Design-owned relative links:

- `docs/design/research/LIMINAL_ART_GAME_REFERENCE_STUDY.md:279` → `../implementation/owner-correction-briefs/README.md` (target does not exist relative to that file).
- `docs/design/templates/ART_GAME_MECHANIC_DESIGN_TEMPLATE.md:71` → the same unresolved target.

JavaScript syntax, game-world/state tests and interface hierarchy/shell geometry checks passed before the archive/reference step. Media-manifest workflow validation was skipped after the archive-link failure. The Sound Designer verified the cue source records and manifest paths separately by source inspection; this does not convert the failed workflow into a passing archive validation. The broken Design links are outside Sound ownership and must be routed to the Game Designer / Integration Coordinator.

### Subsequent integrated validation after the Design link corrections

The two unresolved relative links were corrected outside Sound ownership:

- `docs/design/research/LIMINAL_ART_GAME_REFERENCE_STUDY.md:279` was corrected in Design commit `fb3501cb14d214773098e763d9d17eb9d3495e73`.
- `docs/design/templates/ART_GAME_MECHANIC_DESIGN_TEMPLATE.md:71` was corrected in Design commit `f7ef9ce3a97c2fed348abc281aa59f64fba26a54`.

The corrected integrated branch passed archive/reference validation:

- Archive run **#1399 / ID `46734631028`** on `b718559b9e488c05a62a8d7c89d9cee50fb48085`: success; integrity check passed.
- Archive run **#1400 / ID `46734851757`** on `c2aff9657c5b936ab5e4fb831a797c9c2b5a20e7`: success.
- Archive run **#1401 / ID `46735026018`** on `c8ffa92f0d656bf4f0e39fe879899d092bfb373e`: success; integrity check passed.
- Archive run **#1402 / ID `46735153953`** on `efb25cc8eced7edc07785683fa48e8602943eea0`: success.

QA baseline results on subsequent snapshots:

- Run **#160 / ID `46734851892`** on `c2aff965`: 89 passed, 0 failed, 0 skipped, 0 TODO.
- Run **#161 / ID `46735025983`** on `c8ffa92`: 89 passed, 0 failed, 0 skipped, 0 TODO.
- Run **#163 / ID `46735188941`** on `c5389ad819eae4f033babe63f7dbc0a924e17557`: 89 passed, 0 failed, 0 skipped, 0 TODO.

The source diff since Sound's evidence refresh commit `a070433ed30fe1fe15f87c7e4b5f48e8be8221dd` contains Design and Systems handoff updates, the two Design link corrections, a Systems test-title clarification, and an update to the owner-correction evidence ledger. It does not change the Sound map, shared audio runtime, game host or Systems event implementation. These runs provide automated repository evidence only; they do not prove browser playback, audible mix or physical-device mute behaviour.

Archive run **#1403 / ID `46735188964`** for `c5389ad` and run **#1404 / ID `46735337992`** for `f70d18b` were still in progress when checked. QA run **#164 / ID `46735338004`** was queued for `f70d18b`. Do not represent these current-HEAD checks as passed until completed.

### Current locked-branch audit — 2 December 2026 (post-parallel implementation)

The locked remote write target remains `game-design`. The branch existed and was verified before editing; the latest branch SHA available from the remote pull-request base inspection at the start of this continuation was `d1cb1a24a81ca5740bec7540a4203d97d23e70ea`. The Sound-owned soundscape update was then committed directly to `game-design` as `9b1b3e6d7e0ff09e2514325f9fb3be515fc16671`. No other branch was used. No local checkout is available in this session, so no local working-tree cleanliness claim is made.

The current source revisions inspected from `game-design` are:

- `data/game-soundscape.json`: updated to blob `c5c6d7a18c5df4e93b59db55256b0d483feb08e9` by Sound commit `9b1b3e6d7e0ff09e2514325f9fb3be515fc16671`.
- `js/audio.js`: `af93927f996321de5353d18da882858e0db4ed79` (Web-owned; read-only inspection).
- `js/game/cabinet-host.mjs`: `9c87754ba2ca3f71ed0202e286e8186414630bf9` (Web-owned; read-only inspection).
- `tests/soundscape-handoff.test.mjs`: `875a0eaf68305fa0cfe7ca013f9544fc83bb359c` (QA-owned; read-only inspection).
- `docs/qa/CABINET_YARD_QA_REPORT.md`: `a65e40311a425f1d4d2d0ae5c8894dffffef8fad` (QA-owned; read-only inspection).
- `docs/qa/CABINET_YARD_PLAYTEST_GUIDE.md`: `0e0bbc6f4f33e4a6a08c147b16a5a8bf9325feb3` (QA-owned; read-only inspection).

#### Current shared-mute behaviour

The previous Sound audit described the one-shot mute tail as an unresolved Web follow-up. That finding is now superseded by the Web implementation already present on the shared branch:

- `js/audio.js` stores active one-shots in `activeOneShots`.
- On the transition into muted state, `toggleMute()` increments `eventSequenceGeneration` and calls `stopActiveOneShots()`.
- Active one-shots are paused and rewound to `currentTime = 0`; their handles are released.
- Each `eventSequence()` captures the generation and checks it before continuing. A mute transition invalidates the remainder even if the visitor unmutes before the current cue's normal end.
- The existing `JIHANKI_AUDIO` owner, API and `jihanki.audio.muted.v1` preference remain unchanged. No second player, loop, audio context or mute control was introduced.

QA's `tests/soundscape-handoff.test.mjs` includes the test “shared mute stops active one-shots and permanently cancels a queued pickup sequence”. It exercises active one-shot stop/rewind, suppression of replacement cue creation, and no sequence resumption after unmute. This remains a harness assertion; it is not proof of audible stop latency on physical hardware.

#### Current automated evidence and acceptance boundary

The latest QA report records:

- QA baseline run **#235 / Actions ID `46756085490`**, tested HEAD `837f9c345a8da82506d0d384e3981a220bbf6586`: **94 passed, 0 failed, 0 skipped, 0 TODO**. The suite includes cue dispatch and active-mute/sequence-cancellation coverage.
- Archive/reference validation **#1478 / Actions ID `46756085423`**, on the same tested HEAD: success across all stages; 361 runtime archive records and 341 media-manifest assets.

These are the latest results recorded in the QA report, not a claim that this Sound documentation/soundscape commit has itself been rerun through CI. No local Node tests or browser/device listening were performed by Sound in this session.

The remaining Sound acceptance is real-browser/device verification of first-gesture ambient activation, selector and accepted-operation cues, Carbon Slip pickup sequence, archive dispense separation, HOME return, mute persistence, prompt one-shot stop, mix balance and sound-off progression. No audible playback, device stop latency or screen-reader audio-session result is claimed.

#### Assignment, ownership and corrections

- Registered task / feature: `JH-SND-001` / `JH-FTR-016`.
- Sound-owned paths: `data/game-soundscape.json`, `docs/sound/CABINET_YARD_SOUND_DESIGN.md`, and `docs/agents/handoffs/sound-designer.md`. The handoff is maintained separately in the Sound role file.
- Visitor access path: **not player-facing**. The JSON remains declarative cue/source/profile metadata and is not runtime-loaded. No DOM selector, visitor control, label, handler, position or responsive rule was added or changed.
- The shared owner is still Web-owned `window.JIHANKI_AUDIO` in `js/audio.js`; the Systems engine remains audio-agnostic. The cue map still binds `machine-operated` / `cooling-switch` to one accepted-result `button` cue, and `object-collected` / `obj-carbon-slip` to first accepted Carbon Slip pickup `takeOff → pickupClose`. No cue, source ID, archive provenance or profile mapping was changed.
- Reviewed `docs/implementation/owner-correction-briefs/README.md` and the complete `JH-UI-001_MACHINE_MODE_CRT_AND_CONTROL_INTEGRATION.md` brief. No individual correction item directly changes the Sound-owned cue map. C1–C4 remain `IN_PROGRESS`; C5 remains `BLOCKED` pending integrated browser/device acceptance. Sound did not edit the owner-correction ledger.
- `JH-SND-001` remains `owner-test-needed`: mute interruption is now implemented and automated-test-covered, but real-browser audible playback and device acceptance are still open. The Work Board and Feature Registry remain Integration-Coordinator-owned; Sound did not edit them.
- `eli-texture-road-crickets` remains disabled. Its archive provenance does not establish the Cabinet Yard as the recording location, and no optional scene-scoped playback adapter has been approved.

## 8A. Final stabilization audit — 2 December 2026

**Role / task:** Sound Designer — `JH-SND-001` / `JH-FTR-016`.  
**Locked write branch:** `game-design`. **Audited branch tip before this Sound refresh:** `9df67373bf95571cbcfc341716d8efa4b8def662`. The tested application/runtime snapshot is `7586607f58885b04a1937909956f6dc2caea4fc0`; comparison from that SHA to the audited tip shows one additional commit changing only `docs/agents/handoffs/systems-engineer.md`. No Sound, Web runtime, engine, game data, archive or QA test source changed in that commit.

### Current source and contract verification

The current source blobs inspected on `game-design` are:

- `data/game-soundscape.json`: `c5c6d7a18c5df4e93b59db55256b0d483feb08e9`.
- `js/audio.js`: `af93927f996321de5353d18da882858e0db4ed79` (Web-owned; read only).
- `js/game/cabinet-host.mjs`: `9c87754ba2ca3f71ed0202e286e8186414630bf9` (Web-owned; read only).
- `js/machine.js`: `b15265d4c9c7a8c7d4e3aec78b1bb204d9f097af` (machine-owned; read only).
- `data/archive.js`: `d0310e43805a1db216a9021ea634aea7b33e9f28`.
- `data/media-manifest.json`: `6b0f7660d48de0aaeea0123fd20d7cacafa43577`.
- `tests/soundscape-handoff.test.mjs`: `875a0eaf68305fa0cfe7ca013f9544fc83bb359c` (QA-owned; read only).

The current cue map matches the active Web host and shared audio API:

- One original loop owner remains `window.JIHANKI_AUDIO` in `js/audio.js`, activated by the first explicit document pointer gesture. The mute preference remains `jihanki.audio.muted.v1`.
- Existing API cue keys include `button`, `home`, `coinDrop`, `ticket`, `takeOff` and `pickupClose`; the seven shared profiles remain `idle`, `browsing`, `reading`, `dispensing`, `service`, `collection` and `anomaly`.
- Yard uses `idle`; Return Channel uses `service`; Pocket, Notebook and Save / Status use `collection`; archive browsing and reading retain `browsing` and `reading`.
- The eight original archive selectors issue one `button` cue on explicit activation. COIN uses `coinDrop` only after accepted archive credit. A successful archive purchase retains `ticket → takeOff → pickupClose`.
- The first accepted Carbon Slip pickup gives physical `button` feedback followed by `takeOff → pickupClose`; repeat pickup, rejected collection, pending purchase and maintenance arbitration do not replay that sequence or mutate archive receipts/stock/credits/collection.
- An accepted flagged `operate` hotspot (the authored `cooling-switch`) receives one `button` cue after accepted `performHotspot()`; rejected, unflagged and non-`operate` hotspots remain silent. The engine subscription is not used as a second audio dispatcher.
- Accepted physical HOME exit plays one `home` cue and sets `idle`; BACK TO TRACE remains a separate in-mode return. The `sound-heard` Listen action provides a written clue and does not imply audible playback.
- All five referenced archive source IDs resolve in `data/archive.js`, and their media paths are present in `data/media-manifest.json`. The runtime's generic button/home/loop and additional machine cue files are also present in the manifest. Original source recordings and provenance metadata were not changed.
- `eli-texture-road-crickets` remains disabled: its archive entry says roadside, but does not identify the Cabinet Yard as the recording location. It must not be described as documentary audio from that exact place or enabled without an audited scene-scoped player that obeys shared mute.

### Shared mute: implementation and regression

The Web-owned implementation tracks active one-shots in `activeOneShots`. On a transition into muted state, `toggleMute()` increments `eventSequenceGeneration`, pauses and rewinds active one-shots, and invalidates the remainder of any running `eventSequence()`. Unmuting does not resume a sequence cancelled by that mute transition. The existing audio owner, public API and preference are unchanged.

### Latest exact-HEAD CI and browser evidence

The latest exact-source QA workflow is **run #317 / Actions ID `46919358894`**, on `game-design` source HEAD `7586607f58885b04a1937909956f6dc2caea4fc0`. Its Node.js 22 regression job succeeded: **112 tests, 110 passed, 0 failed, 2 tracked TODO**. The four Sound-specific subtests all passed:

1. Subtest 109 — soundscape references existing shared audio APIs and archive sources.
2. Subtest 110 — shared machine audio exposes the declared APIs, profiles and cue keys.
3. Subtest 111 — shared mute stops active one-shots and permanently cancels a queued pickup sequence.
4. Subtest 112 — cabinet host emits exactly one button cue only for accepted flagged `operate` hotspots.

The two tracked TODOs are the Web-owned ArrowLeft/ArrowRight hotspot-focus task and a legacy integration-harness factory-API assertion; Systems' latest handoff explains that the active `index.html` host does call `JIHANKI_GAME_ENGINE.create()`, while the TODO still targets the retired `js/game/app.mjs` test harness.

The corresponding archive workflow is **run #1588 / Actions ID `46919358872`**, also on source HEAD `7586607f58885b04a1937909956f6dc2caea4fc0`. Game validation and game-core tests passed **14/14**; syntax, sitemap/SEO and interface validation passed. Archive integrity failed on the out-of-scope error `Media checksum mismatch: media/video/README.txt`, so the later media-manifest validation stage did not complete.

The desktop/mobile Chromium job in run #1588 (job `143596179549`) is **failed** only on the already documented serious Pocket-details `FICTIONAL` label contrast issue at both viewports (4.49:1 against 4.5:1). Web owns that CSS correction. It is not an audio failure. Browser testing used headless desktop/mobile emulation, not a physical device, and does not establish audible playback or mute latency.

The current branch tip `9df67373bf95571cbcfc341716d8efa4b8def662` is one Systems handoff-only commit beyond the tested source HEAD `7586607`; no Sound/runtime/test source changed between those commits. No CI status is reported for the new Sound documentation commits until Actions provides it.

### Final Sound assessment and owner playtest boundary

- **P0:** none identified within Sound-owned data/documentation or the inspected audio integration.
- **P1:** no Sound-owned source blocker identified. Real-browser/device audible playback, mix balance, activation restrictions and mute preference persistence still require the owner's listening test; this is an acceptance gap, not a newly discovered runtime defect.
- **P2:** no additional soundscape change is justified in this feature-frozen round. Keep the optional roadside recording disabled.
- **Implemented and source/automated verified:** one shared audio owner, activation gate, cue/profile mapping, event-to-cue contract, source IDs and manifest paths, accepted/rejected hotspot cue dispatch, and active-one-shot/sequence cancellation on mute.
- **Not verified by Sound in this session:** audible playback or level balance in a real browser; audible stop latency when mute is toggled during a clip; mute persistence after reload on a physical browser/device; overlap/transition audition around the machine-owned dialog; physical touch-device or screen-reader audio session. No local checkout, local `git status`, local Node command or physical/browser audio audition was available.
- **Owner listening order:** make one explicit pointer gesture before judging the ambient loop; listen for a selector cue, first Carbon Slip pickup sequence, accepted cooling-switch cue, archive receipt sequence and accepted HOME return; toggle shared mute both while idle and during a one-shot/pickup sequence; reload and confirm the preference persists; repeat key interactions muted and confirm the written clue/state progression is unchanged.
- **Owner-correction review:** re-read `docs/implementation/owner-correction-briefs/README.md` and the full `JH-UI-001_MACHINE_MODE_CRT_AND_CONTROL_INTEGRATION.md` ledger. No item directly assigns a Sound-owned correction. C1–C4 remain `IN_PROGRESS`; C5 remains `BLOCKED`. No correction status was changed.
- **Tracking reconciliation:** the Work Board's JH-SND-001 detail still asks to assess the one-shot mute tail/coordinate the cue-count test, and Feature Registry JH-FTR-016 still says the accepted/rejected/unflagged/non-operate test is pending. The current QA #317 logs show both the active-mute test and focused host cue-count test passing. The Integration Coordinator owns those central records; Sound did not edit them. Keep JH-SND-001 `owner-test-needed` until the owner has listened on a real browser/device.
- **PR/release:** PR #20 remains `main → game-design`, not a Sound or branch integration target. No PR was created, merged or deployed.

## 9. Cross-role handoff

**Web Developer**

- Preserve the single `JIHANKI_AUDIO` owner, selector cues, accepted-coin cue, accepted flagged `operate` button cue, machine-owned HOME exit cue and separate game/archive pickup sequences.
- Avoid emitting a second `machine-operated` cue from the engine subscription; the host already calls it once after an accepted flagged operation.
- The current HOME destination is normal JIHANKI home via `JIHANKI_MACHINE.exitGameMode()`, not the game's Yard scene.
- Use `css/layout/jihanki_layout.css` only as a geometry reference; the file is not currently loaded and does not itself define DOM control identities or working scale rules.

**Systems Engineer**

- Keep the engine audio-agnostic. Its public event types are `object-collected` and `machine-operated` for the two mapped game cues; the engine must not own or instantiate audio. The current host dispatches from accepted command results, not the subscription payload.
- If Carbon Slip provenance expands beyond `pickup-tray`, expose the originating hotspot/action to the host rather than broadening the sound trigger by object ID alone.

**Game Designer**

- Keep the selector categories, COIN archive-credit role, HOME return and MEMORY / PICK UP semantics stable. No new cue is needed for quest completion or the written Listen clue.

**QA Engineer**

- QA's current `tests/soundscape-handoff.test.mjs` already asserts the exact Systems event names/details, event-map cue bindings, engine source emissions, shared API/profile/mute behaviour and event-sequence progression. Keep these checks aligned with the current host contract.
- QA's production-host cue assertion verifies exactly one `sfx("button")` after accepted flagged `operate`, and no cue for rejected, unflagged or non-`operate` actions. In the latest QA baseline #317 / Actions ID `46919358894`, this focused test passes as subtest 112, after the source/provenance (109), shared API/profile (110) and active-mute interruption (111) tests also pass. The test remains QA-owned and must not be edited by Sound.
- Browser-test audible activation/playback, selector feedback, accepted/rejected COIN, machine-operated action, HOME/Escape, first/repeat Carbon Slip pickup, archive purchase sequence, shared mute persistence, one-shot mute tail and sound-off progression.

## 10. Changed-file boundary

This Sound continuation updates three Sound-owned files: the `data/game-soundscape.json` accessibility limitation text now describes the observed active-one-shot and event-sequence mute behaviour precisely; this design document records the current branch/QA evidence and owner handoff; the persistent Sound Designer handoff is refreshed. Cue IDs, event names, source archive IDs, provenance, profile assignments and runtime bindings are unchanged.

No `js/audio.js`, machine/host, engine, Game Designer, Web Developer, Systems, QA, archive, CSS or service-worker files were edited. No other agent-owned files were changed. No merge or deployment was performed.

## 11. Owner-correction and task tracking

- Registered task: `JH-SND-001`; feature: `JH-FTR-016` (shared machine audio).
- Reviewed the current owner-correction index and full `JH-UI-001_MACHINE_MODE_CRT_AND_CONTROL_INTEGRATION.md` brief. No correction item directly changes the soundscape event map. `JH-UI-001-C1` through C4 remain `IN_PROGRESS`; C5 remains `BLOCKED` pending integrated browser/device acceptance. Sound's HOME wording follows C1 and does not treat `machine-home` as the physical HOME route.
- The canonical game world now carries the corrected HOME orientation: physical HOME exits to ordinary JIHANKI home; `channel-return` remains the in-world Return Channel → Yard transition; BACK TO TRACE is the archive-view return.
- The live soundscape remains internal machine metadata, not a separate player-facing destination. The only audio owner and mute preference remain the original JIHANKI `js/audio.js` subsystem.

## Owner-correction briefs — current owner decisions and verification

Before using this document as the basis for a new task, implementation, design revision or QA pass, read the [Owner-Correction Briefs index](../implementation/owner-correction-briefs/README.md) and inspect every relevant brief. These briefs collect explicit owner findings from review of the integrated application, including bugs, incorrect UI/design, confusing interactions and implementation suggestions. A relevant brief supersedes conflicting older instructions or assumptions in this document. Record related brief/item IDs in the task and handoff. Track resolution in the original brief; mark an item SOLVED only after the requested change is actually implemented and verified at an exact commit SHA. For UI/interaction changes, include representative real-browser/device evidence. Do not mark a defect solved from documentation edits or automated tests alone.

## 12. Live-branch source-separation audit — 3 December 2026

**Locked branch:** `game-design`  
**Remote HEAD inspected:** `99e8e63d39f69bacb3163cfcf468314e62b6b332`  
**Task / feature:** `JH-SND-001` / `JH-FTR-016`  
**Scope:** Sound-owned documentation and handoff only. No runtime or archive source change was justified by this audit.

### Uno-Misaki bicycle-bell source

The canonical archive record `sound-12` in `data/archive.js` is titled **“Uno-Misaki — bicycle bell (Ring)”** and points to `media/sound/taki/Ring.opus`. Its description says the bell belonged to the bicycle used at Uno-Misaki Tunnel and was rung during that visit. Its metadata explicitly identifies it as a bicycle bell, not a motorbike bell. The owner-supplied sound-sample commentary and `docs/sound/RECORDING_PROVENANCE.md` support the correction: the older “motobell” filenames do not indicate a motorbike recording.

This record is an archive endpoint in Memory Weave, not a machine sound effect or a game-engine cue. The current soundscape definition contains no `sound-12`, `Ring.opus`, bicycle-bell or tunnel cue mapping. The shared `js/audio.js` source registry contains only the existing JIHANKI machine loop and machine-operated cues. The scene opens `sound-12` through the canonical archive viewer; the visitor can inspect the documentary recording directly without any game-specific audio player.

The interpretive connection `uno-misaki-field-to-work` relates `daily-2026-07-25`, `sound-12` and `tunnel`. Its discovery text explicitly states that this relationship **does not prove the bicycle bell is audible in the finished TUNNEL video**. Preserve that caveat. This audit did not audition the finished video, so it makes no claim either way about whether a bell can be heard in its soundtrack. Do not map the bicycle-bell source to scene ambience, a game cue, or a required listening action.

### Shared audio owner — current source check

The inspected current source remains consistent with the existing contract:

- `js/audio.js` exposes the single `window.JIHANKI_AUDIO` owner and existing shared profiles.
- Archive and game states share the `jihanki.audio.muted.v1` preference; no second player, game-only mute control or alternative audio context is present in the Sound-owned mapping.
- The existing mute implementation interrupts active one-shots and invalidates the remainder of a queued event sequence. Unmuting does not resume the cancelled sequence.
- Scene/profile transitions reuse existing machine profiles. The Memory Weave bicycle-bell record is read as archive media; it is not injected into the ambience loop.
- Sound remains optional. The written/visual source information remains available when muted, blocked or inaudible.

No change to `data/game-soundscape.json` is warranted: its declared source IDs, event vocabulary and profile mapping remain aligned with the active host and the shared audio API. No audio binary, source metadata, game world data, host code, machine code or QA test was changed.

### Current remote verification and limits

At the inspected branch HEAD, the GitHub Actions runs reported:

- QA baseline run **47031691852**: **132 tests, 131 passed, 1 failed**. The failing test is the Web/layout-owned `tests/cabinet-layout-reference.test.mjs` assertion at line 54, which still expects an `aria-pressed` source expression. Sound-specific subtests **125–128** all passed: shared source/API contract, shared audio profiles/cue keys, active one-shot and queued-sequence mute cancellation, and exactly-once accepted flagged-operation cue dispatch.
- Archive workflow run **47031691754**: desktop/mobile Chromium QA passed. The archive job failed at `node scripts/build-service-worker-shell.mjs --check` because the generated offline-shell manifest is stale/incomplete; later interface/archive checks were skipped. The media-manifest check passed and reported 341 assets.
- The failure conditions above are outside Sound's owned paths. They are recorded for the responsible QA/Web/integration owners; this Sound task does not modify their tests or generated shell.

The earlier Sound stabilization run **46919358894** also passed all four Sound-specific assertions (112 total tests; 110 passed, 0 failed, 2 tracked TODO) on its earlier source HEAD. It is historical evidence and is not represented as a fresh test run on this current documentation head.

No local checkout or `git status` was available in this session. No local Node command, real-browser audible audition, physical-device playback, measured mute latency, reload-persistence listening test, or screen-reader audio session was performed. Source inspection and CI assertions do not substitute for those checks.

### Ownership and next acceptance

- **Owner-correction review:** read the owner-correction index and the full `JH-UI-001_MACHINE_MODE_CRT_AND_CONTROL_INTEGRATION.md` brief. No item directly assigns a Sound-owned correction. C1–C4 remain `IN_PROGRESS`; C5 remains `BLOCKED`. No correction ledger state was changed.
- **Task state:** retain `JH-SND-001` as `owner-test-needed`. The outstanding acceptance is an actual audible browser/device pass covering the shared loop, selector cue, first Carbon Slip pickup sequence, cooling-switch cue, archive dispense sequence, accepted HOME return, mute during an active one-shot, preference after reload, and silent progression while muted.
- **Coordinator handoff:** the Work Board has the task row but its QA call-count wording is stale. The current Feature Registry does not contain a `JH-FTR-016` entry, despite the registered task referring to it. These coordinator-owned records were not edited by Sound; the Integration Coordinator should reconcile them against the current QA evidence.
- **No additional sound-led investigation or new room is proposed.** Follow the existing evaluation gate for Three Marks and Memory Weave before expanding sound-led gameplay.

### Current source revisions inspected

| Path                                | Blob SHA                                   | Ownership / use                                      |
| ----------------------------------- | ------------------------------------------ | ---------------------------------------------------- |
| `data/game-soundscape.json`         | `ccc54e8c4fed9dc38df7e4fcf546018c741e1a23` | Sound-owned declarative sound map                    |
| `js/audio.js`                       | `af93927f996321de5353d18da882858e0db4ed79` | Web-owned shared audio runtime; read only            |
| `js/game/cabinet-host.mjs`          | `f2ad597d515d3a676ac1b6faec9db4f715b7aaea` | Web-owned host; read only                            |
| `data/archive.js`                   | `401de1a2037081d201158ed73671b23410b70877` | Canonical archive source; read only                  |
| `data/game/world.json`              | `33f5cce100c68855f440498e1777a09f42d682d1` | Memory Weave source references and caveat; read only |
| `data/media-manifest.json`          | `78263ffd2edbb40fd1c39c68a4362931aa081a34` | Confirms source media paths; read only               |
| `tests/soundscape-handoff.test.mjs` | `875a0eaf68305fa0cfe7ca013f9544fc83bb359c` | QA-owned regression assertions; read only            |

## 13. Second-round shared-audio reconciliation — 3 December 2026

**Role / task:** Sound Designer — `JH-SND-001` / `JH-FTR-016`  
**Locked branch:** `game-design`  
**Source HEAD inspected before this Sound update:** `8f10453992ecb185cf247c508cba3b83eceb75eb`  
**Round direction:** validate the existing Three Marks and Memory Weave experience; do not rebuild the engine, add another archive cluster, or author a new sound-led puzzle.

### Foreground archive media and shared machine mute

Memory Weave's `sound-12` endpoint remains a canonical archive recording, not a game cue. Its archive record is **“Uno-Misaki — bicycle bell (Ring)”**, stored at `media/sound/taki/Ring.opus`; the archive record and media manifest agree on the source path. It identifies the bicycle bell rung during the Uno-Misaki Tunnel visit. The interpretive connection to `tunnel` does not establish that the bell is audible in the finished audiovisual work.

The active player route is the existing JIHANKI archive viewer. Memory Weave's `thread-bell` action opens `sound-12` through the archive-record route. `js/machine.js` uses `JIHANKI_MEDIA_RECORD.render/bind` for audio records and calls `JIHANKI_AUDIO.bindMedia(body)`. `js/media-record.js` provides explicit Play/Pause, per-record Mute and volume controls; the audio element does not autoplay and playback starts after an explicit player action.

`JIHANKI_AUDIO.bindMedia()` tracks the media element's play/pause/end/error lifecycle. While foreground audio/video is active, `targetVolume()` sets the machine ambient-loop target to zero. When the media pauses/ends, or the record overlay closes and pauses/clears the media, the existing machine profile can return.

**Global mute scope is narrower than “mute every media element.”** The original HOME/maintenance/M shortcut controls the shared `jihanki.audio.muted.v1` machine-audio preference: the ambient loop and machine one-shots/sequences. It pauses and rewinds active machine one-shots and cancels any queued sequence tail. It does **not** mute or pause an already playing foreground archive audio/video element; that element is controlled by its own record-player controls. Those per-record volume/mute controls are local to that player and do not create another persistent machine mute preference.

This distinction follows the existing control label (“background ambience and vending-machine sounds”) and active source behaviour. Do not describe the global machine mute as silencing a currently playing archive source. Do not wire `sound-12` into the machine soundscape, ambient loop, `JIHANKI_AUDIO.sfx()`, a second player or a progression condition. The optional `eli-texture-road-crickets` candidate remains disabled pending its separate mute-safe, scene-scoped playback requirement.

### Memory Weave source-count context

The Game Designer's current moderator protocol distinguishes **five investigation endpoints** from the **six game-wide source IDs**: the Yard entry photograph `photo-02` plus those five Memory Weave endpoints. The CRT's global source counter can therefore read `6 / 6 SOURCES READ` after all six records are opened. This does not create a sixth Memory Weave connection endpoint. The authored documentary and interpretive connections retain their own endpoint lists, with `sound-12` only in the interpretive field-to-work connection. Preserve the existing caveat about the finished `TUNNEL` video's audio.

### Live source reconciliation

- `js/audio.js` remains the sole owner of the ambient loop, existing profiles, the shared machine mute preference and machine one-shot/sequence playback.
- `js/machine.js` owns archive record open/close and calls `JIHANKI_AUDIO.bindMedia()` for rendered document/audio/video content. Closing a record pauses media, clears the active-media set and releases panel suppression.
- `js/media-record.js` owns the per-record Play/Pause, mute and volume controls. These do not replace or persist the shared machine mute preference.
- `js/game/cabinet-host.mjs` continues to issue direct cue calls after accepted machine actions. The Systems engine remains audio-agnostic; do not add duplicate dispatch from its subscription payload.
- `data/game-soundscape.json` remains declarative metadata, not a second runtime controller. Its cue map does not include `sound-12` or `Ring.opus`.

No runtime change is justified. This continuation clarifies only the Soundscape metadata, sound-design document and Sound handoff.

### Parallel work preserved and verification

Newer Systems, Game Design and QA commits were inspected. The latest Game Design changes distinguish the six-record game-wide counter from the five thread endpoints; the latest QA changes check the in-game Notebook access and expect the global `6 / 6` counter. Those commits did not change active audio runtime, archive-media playback, Soundscape source IDs or Systems sound-event vocabulary.

- QA baseline **#487 / Actions ID `47123017824`**, source/test HEAD `85dd5f99e58d7893a054d1f06a34cbb5abe2efe3`: **133 tests, 133 passed, 0 failed, 0 skipped, 0 TODO**. All four Sound subtests passed: source/API references; shared audio API/profile/cue keys; active one-shot stop and queued-sequence cancellation on machine mute; exactly-once accepted flagged-`operate` cue.
- Archive workflow **#1781 / Actions ID `47123017697`**, source HEAD `85dd5f99e58d7893a054d1f06a34cbb5abe2efe3`: diagnostic full Node suite **133/133** and game-core tests **14/14** passed. The archive job failed at `node scripts/build-service-worker-shell.mjs --check` because the generated offline-shell manifest reports application/runtime/media paths as missing; archive/reference checks were skipped. Media-manifest validation passed.
- The same #1781 desktop/mobile Chromium job was still running at the last status check. No result is claimed for that job.

The completed QA run is for the preceding source/test SHA, not this Sound documentation update. These are automated/source results, not audible playback evidence. No local checkout, local `git status`, local Node execution or audible browser/device session is available in this role environment. No measurement is claimed for media fade, loop recovery, machine one-shot stop latency, per-record mute, foreground-media interaction or physical preference persistence.

### Owner corrections, dependencies and listening acceptance

- Reviewed `docs/implementation/owner-correction-briefs/README.md` and the complete `JH-UI-001_MACHINE_MODE_CRT_AND_CONTROL_INTEGRATION.md` brief. No item directly assigns a Sound-owned runtime correction. C1–C4 remain `IN_PROGRESS`; C5 remains `BLOCKED`. C5 includes audio continuity/regression, but depends on C1–C4 and must not be marked solved from Sound documentation or automated tests.
- The Work Board retains JH-SND-001 as `owner-test-needed` and still asks for cue-count-test coordination, although QA #487 includes and passes that test. The Feature Registry still has no `JH-FTR-016` row. Both are Integration-Coordinator-owned; Sound did not edit them.
- **Owner/device listening pass:** (1) confirm no playback before interaction and that the shared machine loop starts after the first supported user gesture; (2) open Memory Weave's SOUND / BELL record and play `sound-12`; (3) listen for ambient fade-out during playback and profile recovery after pause/end/close; (4) toggle global machine mute during archive playback and verify its scope—machine ambience/cues muted, foreground record controlled by its own player; (5) exercise the record player's local mute/volume independently; (6) test selector, cooling-switch, Carbon Slip and HOME cues plus mute during a machine one-shot/sequence; (7) verify shared machine mute after reload and confirm written progression remains usable while muted.
- No new sound-led mechanic or player-facing control is proposed. Complete the existing uncoached Three Marks / Memory Weave evaluation before expanding the Sound role.

### Current source revisions inspected

| Path                                | Blob SHA                                   | Ownership / relevance                                       |
| ----------------------------------- | ------------------------------------------ | ----------------------------------------------------------- |
| `data/game-soundscape.json`         | `ccc54e8c4fed9dc38df7e4fcf546018c741e1a23` | Sound-owned declarative map; clarified in this continuation |
| `js/audio.js`                       | `af93927f996321de5353d18da882858e0db4ed79` | Web-owned shared machine audio; read only                   |
| `js/machine.js`                     | `14ca46845090911152cd1a43bf5d5b430f295068` | Machine/archive record lifecycle; read only                 |
| `js/media-record.js`                | `9c419990187eb752306ffc90b9b3963255669845` | Canonical archive audio/video player; read only             |
| `js/game/cabinet-host.mjs`          | `f2ad597d515d3a676ac1b6faec9db4f715b7aaea` | Web-owned game host; read only                              |
| `data/archive.js`                   | `401de1a2037081d201158ed73671b23410b70877` | Canonical `sound-12` record; read only                      |
| `data/media-manifest.json`          | `78263ffd2edbb40fd1c39c68a4362931aa081a34` | Confirms `Ring.opus` path; read only                        |
| `data/game/world.json`              | `33f5cce100c68855f440498e1777a09f42d682d1` | Memory Weave route and interpretive caveat; read only       |
| `tests/soundscape-handoff.test.mjs` | `875a0eaf68305fa0cfe7ca013f9544fc83bb359c` | QA-owned Sound contract tests; read only                    |

## 14. Post-Sound exact-source CI reconciliation — 3 December 2026

The Sound clarification commit `99b6b391eb0acdbe8a705a91625637eae610f103` triggered new verification. Completed results on that exact source commit:

- **QA baseline #489 / Actions ID `47123727767`:** **133 tests, 133 passed, 0 failed, 0 skipped, 0 TODO**. All four Sound-specific subtests passed: source/API mapping; shared audio APIs and profiles; machine mute stopping active one-shots and cancelling queued pickup sequences; exactly-once cue after an accepted flagged `operate`.
- **Archive workflow #1783 / Actions ID `47123727759`:** game-core tests **14/14** and the diagnostic full regression suite **133/133** passed. The generated offline-shell check failed because the shell manifest reports application/runtime/media paths as missing; interface and archive/reference validation stages were skipped. Media-manifest validation passed and reported **341 assets**.
- **Desktop/mobile Chromium job `144314301508`:** passed on the same workflow and source commit. The browser output reports **two viewports, zero page errors and zero warnings**. This is automated desktop/mobile emulation, not physical-device, screen-reader, audible-output or owner acceptance.

The new evidence does not close Sound manual acceptance. Playback of `sound-12`, ambient suppression/recovery, the distinction between global machine mute and per-record mute, audible machine-cue balance/stop latency, and shared-mute persistence on a physical browser/device still require the owner's listening pass. The offline-shell failure is outside Sound-owned files.

## Optional game-interaction accents — 24 December 2026

The interaction layer adds three rare accents without changing the established machine vocabulary. The original button, coin, receipt, pickup and HOME cues remain canonical and unchanged.

| Asset                       | Accepted event                                             | Intended role                                                                                   | Runtime key           | Target file                                                     |
| --------------------------- | ---------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | --------------------- | --------------------------------------------------------------- |
| 003 / Memory Resonance      | First confirmation of `uno-misaki-two-views`               | A restrained resonance after the documentary relationship is preserved                          | `memoryResonance`     | `media/sound/jihanki-sfx/additional/memory_resonance.opus`      |
| 007 / Electrical Hum        | `cooling-switch` accepted with `cooling-relay-on === true` | A brief mechanical/electrical texture when the relay engages                                    | `electricalHum`       | `media/sound/jihanki-sfx/additional/electrical_hum.opus`        |
| 008 / Metallic Bell Cluster | First confirmation of `uno-misaki-field-to-work`           | A rare, non-celebratory resonance after the interpretive field-memory relationship is preserved | `metallicBellCluster` | `media/sound/jihanki-sfx/additional/metallic_bell_cluster.opus` |

### Runtime and availability

The Systems engine remains audio-agnostic. The cabinet host dispatches these accents only after an accepted action result. Repeated archive-connection confirmations do not replay a cue (`alreadyConnected`); rejected actions and relay-off transitions remain silent.

The shared audio owner exposes `JIHANKI_AUDIO.hasCue(key)`. The host checks this before dispatch, so an unregistered optional asset is silent rather than causing a request for a missing file. Each cue is assigned a deliberately low initial gain (003: 0.18; 007: 0.12; 008: 0.16). The shared machine mute still governs playback.

**Asset status:** event hooks and gain policy are integrated, but the three audio files are not yet registered or included in the media manifest. The OpenAI Sound-generation endpoint was not available as a callable tool in this implementation session; the prompts below are prepared for generation, not a claim that audio has already been rendered. Add each generated file to the manifest and register its path in `js/audio.js` before enabling audible playback.

### Generation prompts

- **003 / Memory Resonance:** Create a short, delicate memory-resonance sound effect: one small struck metallic object with glass-like upper partials, a slightly unstable pitch and a slow natural decay of about 2.8 seconds. Close, intimate, restrained and tactile, with a faint sense of distance. No melody, no music, no cinematic impact, no synthetic sci-fi beep, no voices. Leave a clean tail.
- **007 / Electrical Hum:** Create a short, close-miked electrical-mechanical hum for a vintage vending-machine relay engaging. A low restrained transformer tone with a faint upper electrical vibration, a subtle startup fluctuation and a natural fade after roughly 2.2 seconds. Industrial and believable, not ominous, not cinematic, no alarm, no speech, no rhythmic pulse and no continuous loop.
- **008 / Metallic Bell Cluster:** Create a rare, restrained cluster of three or four small metallic bell resonances, unevenly spaced and gently overlapping. Use delicate inharmonic partials, a slightly imperfect tuning relationship and a long but quiet decay of about 3.2 seconds. It should suggest separate traces finding a relation, not a reward or celebration. No melody, no musical chord progression, no magical sparkle, no game-success chime, no voices, no cinematic swell.

### Non-negotiable boundaries

- No generated sound replaces the existing machine sounds or canonical archive media.
- Do not layer 008 over the actual bicycle-bell source record `sound-12`; that record remains in its canonical archive player.
- No sound is a clue, prerequisite, or progression gate.
- No hover/focus playback, random ambience, new player, second mute preference, or continuous background loop is introduced.
- The existing Memory Weave evidence requirements and uncoached evaluation gate remain unchanged.
