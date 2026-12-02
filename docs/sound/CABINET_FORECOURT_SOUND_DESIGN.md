# JIHANKI — Cabinet Forecourt Sound Design / Final Handoff

**Role:** Sound Designer  
**Branch:** `game-design`  
**Latest shared source snapshot re-audited:** `cd2e6181acff5c8f6e43e7d066e5469420645253` (2 December 2026 remote branch audit)  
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
| MEMORY / PICK UP          | `#memory-button`                | Archive mode: existing button cue and archive dispense path                                             | Forecourt: button cue, then Carbon Slip pickup sequence on first accepted collection. Return Channel: button cue and opens Pocket. Already-held Carbon Slip: button cue only   |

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

| In-machine display state            | Existing profile           | Source-level behaviour                    |
| ----------------------------------- | -------------------------- | ----------------------------------------- |
| Cabinet Forecourt                   | `idle`                     | Stable cabinet/Forecourt state            |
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

`eli-texture-road-crickets` remains disabled. Its archive description says it was recorded alongside a road but does not identify the exact road or establish that it belongs to this particular Forecourt. It must not be presented as documentary sound from this exact site.

Do not enable it until it has been auditioned and a scene-scoped player can respect the shared mute control and stop promptly. It remains optional and must never be required to complete a clue or quest.

## 7. Accessibility and known audio limitations

- Archive and game modes share `jihanki.audio.muted.v1`; there is no game-only mute control or preference.
- Reduced-motion and audio preferences remain independent.
- Selector and physical-control sounds occur only on explicit activation; not on hover or focus.
- The forecourt-hum and return-pipe Listen interactions record `sound-heard` and provide written responses. They do not start another field recording.
- Missing, blocked or muted audio does not block any action or progression.
- The existing `js/audio.js` mute function mutes the ambient loop and prevents new cue creation, but it does not retain references to one-shot `Audio` objects already playing. An already-started `sfx()` or `eventCue()` can therefore continue after mute is enabled.
- `eventSequence()` keeps the active cue in a local variable and checks `muted` only when starting each next item. If mute remains enabled until the active item ends, the next cue is suppressed; the active item is not stopped. If the visitor unmutes before that item ends, the sequence can advance when it finishes. This is a source-level control-flow finding, not an audible playback measurement.

**Recommended Web-owned follow-up (not implemented by Sound):** preserve the existing `JIHANKI_AUDIO` API, preference key and single audio owner, but retain handles for active one-shots and the current sequence. When shared mute is enabled, stop/pause active one-shots and invalidate the remaining sequence so it cannot unexpectedly resume after unmute. Do not add a game-only player, audio context or mute control. This runtime change belongs to the Web Developer; Sound does not edit `js/audio.js` under the current ownership contract.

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
- All five soundscape source IDs were resolved in `data/archive.js`; their referenced media paths are present in `data/media-manifest.json`. No source recording or provenance metadata was changed. `eli-texture-road-crickets` remains disabled because its record does not establish the Cabinet Forecourt as its exact location.
- Scene/panel mapping still uses the existing profiles: Forecourt `idle`, Return Channel `service`, Pocket/Notebook/Save-Status `collection`, archive categories `browsing` and archive records `reading`. No new loop or scene-transition sting is introduced.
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

### Current locked-branch audit — 2 December 2026

The latest remote `game-design` HEAD inspected before this Sound update is `cd2e6181acff5c8f6e43e7d066e5469420645253`. Since the previous Sound audit at `8a0089b1980296a553f95cf30950be09feaabe15`, seven shared commits arrived: Game Designer documentation, Web Developer accessible-group markup and its service-worker cache refresh, QA's group-semantics assertion, Web's corresponding owner-brief update, and two Web handoff refinements. The changed paths are confined to Design/QA/Web-owned documents, `index.html`, `sw.js`, the QA group assertion and the owner-correction brief. No Sound-owned file, audio runtime, game host or Systems event source changed.

Current source revisions inspected before this Sound update:

- `data/game-soundscape.json`: prior blob `c750fe7072e0bcf9db8339cdc6c92adc950d4f48`; this Sound update changes only the descriptive `accessibility.currentMuteLimitation` field, preserving all cue/profile/source mappings.
- `js/audio.js`: `221db3edfc26470dbb3867306f4fad61c178c913`.
- `js/game/cabinet-host.mjs`: `cdaa7711cda9823be190cf87ac5618d3b86155db`.
- `js/game-engine.js`: `212ad896940e38cb334676ff1744fcd85b8f8c7d`.
- `tests/soundscape-handoff.test.mjs`: `8b7b73e00e3af329a2b06cbdbddd044bf3fdb537` (QA-owned).

Exact-HEAD Actions evidence on the inspected pre-update HEAD:

- QA run **#189 / ID `46749018588`**, source `cd2e6181acff5c8f6e43e7d066e5469420645253`: **success; 90 passed, 0 failed, 0 skipped, 0 TODO**. The focused host test verifies one shared `button` cue after accepted flagged `operate`, no cue for rejected/accepted-unflagged/flagged non-`operate`, and action-before-cue ordering.
- Archive validation run **#1429 / ID `46749018660`**, source `cd2e6181acff5c8f6e43e7d066e5469420645253`: **success**. JavaScript syntax, game/state validation, interface/shell checks, archive/relationship/local-asset validation and media-manifest validation passed; 361 runtime archive records and 341 assets were reported.
- The accessible action-bank group semantics assertion is included in the same QA baseline. It does not change the Sound event contract or prove physical screen-reader/touch behaviour.

The cue mapping remains aligned with the source. The existing profile levels correspond to the `js/audio.js` profile table; the machine-bed reference level `0.095` matches `PROFILES.idle.volume`. The two game event bindings remain `machine-operated` / `cooling-switch` → one accepted-result `button` call, and `object-collected` / `obj-carbon-slip` → first accepted pickup `takeOff → pickupClose`. No second event listener, audio owner, loop or mute preference is needed.

The source review also confirms a mute limitation: `toggleMute()` mutes the ambient loop and blocks new cue creation, but `sfx()` and `eventCue()` do not retain their active one-shot `Audio` handles. `eventSequence()` checks mute before each next clip; the active clip is not cancelled. If the user unmutes before that clip ends, the next sequence item may still start. The map's current-limitations description is being clarified to match this actual control flow. The Web-owned runtime follow-up remains a recommendation, not an implemented fix: track and stop active one-shots and invalidate the remaining sequence on shared mute, while preserving the existing API and preference.

The Work Board and Feature Registry remain Coordinator-owned. Their current text still says the focused host call-count test is pending, despite the green exact-HEAD QA run #189; the Work Board also carries stale QA-003 handoff-refresh text. Sound did not edit either file. JH-SND-001 correctly remains `owner-test-needed` because audible playback and mute behaviour still require browser/device audition.

The latest remote `game-design` HEAD inspected for this Sound refresh is `18b4505d1a7827d877b76fb4380a4a60fa49dfe2`. Since the preceding Sound audit, QA repaired and covered the host call-count test, QA refreshed its report/playtest guide/handoff, Web refreshed its handoff, and Game Design refreshed its own design document/handoff. Those changes did not alter Sound-owned files, the shared audio runtime, the game host or the sound-map data. Current audited source blobs remain:

- `data/game-soundscape.json`: `c750fe7072e0bcf9db8339cdc6c92adc950d4f48`.
- `js/audio.js`: `221db3edfc26470dbb3867306f4fad61c178c913`.
- `js/game/cabinet-host.mjs`: `cdaa7711cda9823be190cf87ac5618d3b86155db`.
- `tests/soundscape-handoff.test.mjs`: `8b7b73e00e3af329a2b06cbdbddd044bf3fdb537` (QA-owned).

Exact-HEAD Actions evidence:

- QA run **#180 / ID `46747197301`**, source `18b4505d1a7827d877b76fb4380a4a60fa49dfe2`: **success; 90 passed, 0 failed, 0 skipped, 0 TODO**. This includes the focused host test for one `button` cue after an accepted flagged `operate`, and no cue for rejected, accepted-unflagged or flagged non-`operate` cases; it also checks action-before-cue ordering.
- Archive validation run **#1420 / ID `46747197202`**, source `18b4505d1a7827d877b76fb4380a4a60fa49dfe2`: **success**. JavaScript syntax, game-world/state, interface/shell, archive/relationship/local-asset and media-manifest stages passed. The validator reported 361 runtime archive records and 341 manifest assets.
- Earlier QA runs #175–#179 also passed after the transient #173/#174 test-extraction failure was corrected in QA commit `162ae890eee72050f83bbe4b02109b3012df3047`. No unresolved automated cue-count failure remains.

The automated host cue-count gap is now closed. This does not replace a real-browser audible playback or mute test. The Work Board and Feature Registry are Coordinator-owned and have not yet been refreshed to reflect that this host call-count test now passes; the latest Feature Registry text still lists it as pending. Sound did not edit those shared files. The `JH-SND-001` task remains `owner-test-needed` because real playback/mute audition is outstanding.

### Not verified by Sound Design

- Real-browser audible playback, mix balance, browser audio restrictions and the owner-perceived cue level.
- Actual mute persistence and one-shot tail behaviour on a physical browser/device.
- Touch-device or screen-reader playback behaviour.
- Desktop/mobile visual verification and the unfamiliar-player 5–10-minute session.

No local checkout, `git status` or local Node command was available in this role session. The current QA evidence is from GitHub Actions, not a locally executed test. The project owner should use `docs/qa/CABINET_FORECOURT_PLAYTEST_GUIDE.md` for the independent browser/device pass.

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

- QA's current `tests/soundscape-handoff.test.mjs` already asserts the exact Systems event names/details, event-map cue bindings, engine source emissions, shared API/profile/mute behaviour and event-sequence progression. Keep these checks aligned with the current host contract.
- QA added the focused host-behaviour assertion for exactly one `sfx("button")` after accepted flagged `operate`, and no cue for rejected, unflagged or non-`operate` actions, in commit `47c19329d2b7c0976212183c38f7f2c841409b2d`. The extraction marker was corrected in QA commit `162ae890eee72050f83bbe4b02109b3012df3047`. The test is green on the latest inspected HEAD in QA run #189: action-before-cue ordering and accepted/rejected/unflagged/non-operate cases all pass. This test is QA-owned and should not be edited by Sound.
- Browser-test audible activation/playback, selector feedback, accepted/rejected COIN, machine-operated action, HOME/Escape, first/repeat Carbon Slip pickup, archive purchase sequence, shared mute persistence, one-shot mute tail and sound-off progression.

## 10. Changed-file boundary

This Sound continuation updates three Sound-owned files: the `data/game-soundscape.json` accessibility limitation text now describes the observed active-one-shot and event-sequence mute behaviour precisely; this design document records the current branch/QA evidence and owner handoff; the persistent Sound Designer handoff is refreshed. Cue IDs, event names, source archive IDs, provenance, profile assignments and runtime bindings are unchanged.

No `js/audio.js`, machine/host, engine, Game Designer, Web Developer, Systems, QA, archive, CSS or service-worker files were edited. No other agent-owned files were changed. No merge or deployment was performed.

## 11. Owner-correction and task tracking

- Registered task: `JH-SND-001`; feature: `JH-FTR-016` (shared machine audio).
- Reviewed the current owner-correction index and full `JH-UI-001_MACHINE_MODE_CRT_AND_CONTROL_INTEGRATION.md` brief. No correction item directly changes the soundscape event map. `JH-UI-001-C1` through C4 remain `IN_PROGRESS`; C5 remains `BLOCKED` pending integrated browser/device acceptance. Sound's HOME wording follows C1 and does not treat `machine-home` as the physical HOME route.
- The canonical game world now carries the corrected HOME orientation: physical HOME exits to ordinary JIHANKI home; `channel-return` remains the in-world Return Channel → Forecourt transition; BACK TO TRACE is the archive-view return.
- The live soundscape remains internal machine metadata, not a separate player-facing destination. The only audio owner and mute preference remain the original JIHANKI `js/audio.js` subsystem.

## Owner-correction briefs — current owner decisions and verification

Before using this document as the basis for a new task, implementation, design revision or QA pass, read the [Owner-Correction Briefs index](../implementation/owner-correction-briefs/README.md) and inspect every relevant brief. These briefs collect explicit owner findings from review of the integrated application, including bugs, incorrect UI/design, confusing interactions and implementation suggestions. A relevant brief supersedes conflicting older instructions or assumptions in this document. Record related brief/item IDs in the task and handoff. Track resolution in the original brief; mark an item SOLVED only after the requested change is actually implemented and verified at an exact commit SHA. For UI/interaction changes, include representative real-browser/device evidence. Do not mark a defect solved from documentation edits or automated tests alone.
