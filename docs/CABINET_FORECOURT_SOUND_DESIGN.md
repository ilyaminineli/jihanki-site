# Cabinet Forecourt — Sound Design and Role Handoff

**Role:** Sound Designer  
**Branch:** `docs/art-game-direction-and-milestones`  
**Latest shared branch inspected for this pass:** `b353bef03cd5b37895b5834d5423f55af27e9fc0`  
**Status:** Shared cabinet audio and Systems engine event contract audited; Web Developer's in-CRT host integration remains outstanding  
**Ownership:** Soundscape definition and sound-design documentation only. No changes to application entry points, machine controls, game engine, archive data, audio runtime or QA files.

## 1. Non-negotiable architecture

**JIHANKI is one application and one machine. The machine is the world.**

The original cabinet remains visible and persistent. Game-world states, internal spaces, inspection, clues, inventory, notebook and receipts must be rendered within the existing CRT or another already-integrated cabinet surface. The visitor must not leave the machine application to play.

Sound follows that same boundary:

- One persistent audio owner: the original application's `window.JIHANKI_AUDIO`, defined in `js/audio.js`.
- One existing cabinet loop and one shared mute preference.
- Game scenes change the existing machine sound profile; they do not create a game-only loop, audio context, player or mute setting.
- Physical controls keep their established feedback. A game action must not replay a cue that the canonical machine operation already played.
- Sound remains optional. No essential clue, interaction, state transition or progression step may depend on hearing a cue.

The soundscape JSON is a declarative sound-design and integration contract. It is not loaded by the current runtime.

## 2. Current implementation audit

### Original application

The current `index.html` loads `js/audio.js`, `js/interaction-model.js`, `js/machine.js`, and `js/game/entry.mjs`. The original archive, machine artwork, CRT, eight product selectors, coin control, HOME control and pickup control remain in this page.

The game entry module currently only registers a click handler on the external forecourt link and stops the archive soundscape/listening room and ambient loop before the browser leaves the page. It does not mount the game renderer in the CRT. The current forecourt link still points to `game.html`.

The separate `game.html` / `js/game/app.mjs` implementation is therefore a transitional, non-compliant player-facing destination. It calls the same source module in a different document, which creates a separate audio-module instance. It must not be treated as the target sound host, embedded as an iframe, or retained as a required game entry path.

### Systems engine contract now available

The Systems Engineer has added the public `window.JIHANKI_GAME_ENGINE.create()` API and a subscription contract. Its subscriber receives `(snapshot, event)`; the event has a `type`, `detail` and an `events` array. The engine reports semantic events such as `scene-entered`, `hotspot-inspected`, `object-collected`, `object-used`, `sound-heard`, `archive-record-viewed`, `machine-operated`, `quest-stage-completed`, `quest-completed` and `machine-home`.

The engine does not import or play audio. This is correct: the Web Developer's cabinet-host adapter should subscribe to the engine and call the existing `JIHANKI_AUDIO` owner only when the accepted game state requires a profile change or a specific machine sound. The Systems module files and the new engine API are not yet loaded by the current `index.html` entry point.

### Shared audio owner

`js/audio.js` already owns:

- The persistent loop at `media/sound/jihanki-sfx/jihanki-music-loop.opus`.
- Existing ambience profiles: `idle`, `browsing`, `reading`, `dispensing`, `service`, `collection`, and `anomaly`.
- Machine one-shots and event sequences.
- Foreground-media suppression and temporary ducking.
- The shared mute preference `jihanki.audio.muted.v1`.

The loop begins after the existing document pointer gesture and is reused by the machine. The integration must not add a second start screen or require a second audio activation step. Scene transitions should call `setState`; they should not stop and recreate the loop.

The current mute API does not cancel a one-shot Audio object that is already playing. It prevents new cues and mutes the loop; when an event sequence is in progress, the next cue is suppressed but the cue already playing may finish. Strict immediate cancellation would require a separate audio-runtime change and is outside this role's ownership.

## 3. Existing cabinet controls and sound contract

These are current source-level bindings in `js/machine.js`, not proposed new sounds.

| Existing surface / operation | Current source behaviour | Sound contract |
| --- | --- | --- |
| Eight product selectors (`.product`) | Starts the shared loop, plays `button`, opens a category and selects the `browsing` profile | Keep one tactile button cue per selector activation; no hover/focus sound |
| Coin control | `acceptCoin(source)` plays `coinDrop` only after `INSERT_CREDIT` is accepted, then selects `dispensing` for 850 ms | Reuse the accepted-credit path in archive mode only. A rejected credit must not play the acceptance cue. The game must not mutate archive credits as a quest shortcut |
| HOME control | Plays `home`, records the HOME sequence and restores `idle` through the home transition | In game mode, the same physical HOME control calls engine return-to-start; retain one HOME cue and return to the forecourt CRT state |
| Memory / pickup control | Plays `button` on activation and attempts to dispense the selected or available archive item | In game mode, route this same physical control to the authored pickup-tray game action instead of archive dispense; never create a purchase or archive receipt for a fictional game object |
| Successful archive item dispense | After receipt creation, collection update and accepted `PURCHASE_COMPLETE`, plays `ticket`, `takeOff`, then `pickupClose` | This is the canonical archive receipt-and-pickup sequence. Do not reuse the ticket cue for the game's Carbon Slip |
| Archive record opening | Plays `button` and sets `reading`; a receipt view briefly selects `dispensing` before returning to its stable profile | Preserve the distinction between browsing, reading and an actual archive dispense |
| Collection / Museum | The view profile resolves to `collection` | Reuse the existing profile |
| Maintenance / service | Entry selects `service` and plays `home`; exit returns to the machine's HOME state | Keep the same loop and shared mute control |
| Sound setting | HOME screen and maintenance ambient controls call the shared mute API; keyboard shortcut uses it too | No game-only mute control or second preference |

The existing view-to-profile mapping in `audioStateForView()` is: category/location/exploration → `browsing`; collection/museum → `collection`; temporal and home → `idle`; maintenance/service → `service`. Record opening explicitly selects `reading`.

## 4. Systems engine event-to-sound mapping

This mapping uses the event names now present in `js/game-engine.js` and the Systems handoff. It is the agreed sound contract for the in-CRT renderer; it does not imply that the renderer has already been integrated.

| Engine event | Sound response | Conditions and duplicate prevention |
| --- | --- | --- |
| `scene-entered` | Change profile only | `cabinet-forecourt` → `idle`; `machine-interior` → `service`. No scene-entry sting and no loop restart |
| `machine-operated` | `JIHANKI_AUDIO.sfx("button")` | Only after the engine accepts the operation. If the physical selector/control handler already played `button` for the same activation, do not play it again |
| `object-collected` for `obj-carbon-slip` | `eventSequence(["takeOff", "pickupClose"])` | First accepted collection from the authored `pickup-tray` action only. No `ticket` cue: this is game inventory, not an archive purchase or receipt. Ignore quest-reward collection events |
| `object-used` | No additional cue by default | The visual/text response is sufficient; do not turn every object use into a generic button or reward sound |
| `hotspot-inspected` | No additional cue by default | Preserve the existing control's tactile feedback if it already occurred; no repeated cue on detail reveal |
| `archive-record-viewed` | Reuse the archive record viewer and `reading` profile | Do not create a second record player or replay the selector/record button cue |
| `sound-heard` | No new playback | Record the action and display its text equivalent. The machine bed remains optional and shared |
| `machine-home` | Restore `idle` only | The physical HOME handler owns the `home` one-shot; do not play it again from the engine subscription |
| `quest-stage-completed`, `quest-completed`, `quest-comparison-confirmed` | Silence by default | No victory jingle, reward chime or generic progress sound |
| Save/import/reset and other bookkeeping events | Silence | Persistence is not an audible machine operation |

The current engine's top-level `object-collected` detail contains an object ID; quest-reward additions are marked with `source: "quest-reward"` in the event list. The pickup sound is therefore constrained to the known Carbon Slip object and a non-reward collection. If the Designer later allows that object to be collected from more than one place, the Systems Engineer should add the originating hotspot/action ID to the event detail before the audio adapter broadens the trigger.

The original cabinet's accepted coin and archive receipt/dispense sounds remain separate from game progression. The Systems engine does not need a new coin or receipt sound event for the current vertical slice. The Game Designer and Web Developer must not turn game object collection into a real archive transaction.

## 5. Game-world profiles inside the CRT

| Machine-world state displayed in the CRT | Existing profile | Rule |
| --- | --- | --- |
| Stable cabinet / forecourt | `idle` | The machine's ordinary baseline; no game-start sting |
| Moving through an internal machine space | `service` | Reuse the quieter existing profile; do not add a second interior ambience |
| Inspecting a record, clue or close detail | `reading` | Use only while the visitor is attending to content |
| Browsing connected archive material or machine-world options | `browsing` | Reuse the existing browsing profile |
| Inventory / collection view | `collection` | Use when the screen is functioning as a collection surface |
| A real accepted archive credit insertion | Existing transient `dispensing` | Only the canonical archive transaction handler may trigger coin acceptance feedback |
| A successful archive receipt/dispense | Existing sequence `ticket` → `takeOff` → `pickupClose` | Archive transaction only; never use it for the game's fictional pickup |
| A deterministic, authored anomaly state | `anomaly` | Use only when the game state explicitly reports an anomaly; never as random background horror ambience |
| HOME / return to stable cabinet | `idle` | Restore the same machine baseline without stopping or recreating the loop |

## 6. Source inventory and provenance

The existing machine cues are sourced from stable archive records. These IDs should remain the source of truth; do not copy or invent replacement media.

| Stable archive ID | Existing context | Decision |
| --- | --- | --- |
| `jihanki-sfx-coin-drop` | Coin drops into the machine; credited to Eli | Active through accepted archive credit insertion only |
| `jihanki-sfx-obtain-ticket` | Machine issues a ticket; credited to Eli | Active as the first cue in a successful archive dispense/receipt sequence |
| `jihanki-sfx-take-off` | Item removed from machine pickup slot; credited to Eli | Active in the archive dispense sequence and in the Carbon Slip's game-mode pickup sequence |
| `jihanki-sfx-pickup-close` | Pickup slot closes; credited to Eli | Active after `takeOff` in either relevant pickup sequence |
| `eli-texture-road-crickets` | “Crickets recorded alongside the road”, Roadside field-texture group | Optional interpretive Listen candidate only; disabled pending audition and mute-safe playback |
| `eli-texture-bicycle` | Bicycle passing through a recorded roadside environment | Not selected; exact site is not identified |
| `eli-texture-aoki-wind`, `eli-texture-aoki-rain` | Aokigahara-associated field textures | Not transplanted into the forecourt as if recorded there |
| `eli-fx-car-voice`, `eli-fx-garagara-and-voice` | Uno-Misaki Tunnel-associated field effects; one contains voice | Not used as anonymous cabinet ambience |
| `nagahama-vox-song_1`, `nagahama-vox-song_2`, `nagahama-vox-story` | Nagahama Furusato Festival recordings, 15 August 2026 | Retain their event-specific context; do not use as generic game voice material |

The previous source audit verified the four machine-operation IDs and the roadside candidate against the archive and media manifest. No original recording is edited, renamed, copied or overwritten in this task. The inspected source records attribute these selected sounds to Eli; this handoff does not claim a separate broader redistribution licence.

The roadside crickets record does not identify the exact road or prove it was recorded at the Cabinet Forecourt. Keep it disabled and do not present it as documentary sound from this precise location.

## 7. Optional field listening

`eli-texture-road-crickets` remains disabled. It may be considered only as an explicit, non-looping, optional Listen action after the recording has been auditioned and the integrated adapter can:

1. Check the shared mute state before playback.
2. Stop active custom playback immediately when the visitor mutes sound or leaves the relevant CRT state.
3. Use at most one active instance.
4. Duck the existing machine bed only while the clip plays, then restore it.
5. Provide a written or otherwise visible equivalent; never gate essential progression on hearing it.

Do not use the randomized Sound Lab field-mix shuffle as game ambience or as a deterministic puzzle signal. Do not call `JIHANKI_AUDIO.bindMedia` for this proposed clip if gentle ducking is intended: the current binding path suppresses the ambient loop while bound media is active.

## 8. Listening actions, accessibility and silence

The world spots `forecourt-hum` and `return-pipe` use the engine's `sound-heard` event. This records that the visitor attended to the sound and provides a textual response; it does not play a separate field recording or sound-only clue. Keep this silent-accessible behaviour when the interaction is migrated into the CRT.

- Shared mute is the existing `jihanki.audio.muted.v1` preference. It applies to archive and game-world states because both use the same host audio owner.
- Sound and reduced-motion settings remain independent.
- Keyboard, touch and pointer activation must reach the same accepted machine action; hover and focus alone do not play operation cues.
- If sound is unavailable, blocked or muted, every action and all progression remain understandable through the visual/text interface.
- Do not make the audio state the sole indicator of a control's success. Preserve visible machine/CRT feedback.
- The current one-shot cancellation limitation is documented above; do not claim immediate cancellation until the audio runtime is changed and tested.

## 9. Owner handoff and remaining dependencies

### Web Developer — required host integration

- Keep `index.html` as the only player-facing application and retain its existing `js/audio.js` instance as the single audio owner.
- Load the Systems engine modules in the documented order, create the engine and subscribe to its snapshots/events.
- Mount `machineDisplay` inside the existing `#screen-content` CRT. Do not use `game.html`, a second shell, an iframe or an external game-only mute control as the playable destination.
- Route the eight selectors, coin, HOME, pickup and maintenance through the existing machine-control vocabulary. Preserve each control's archive-mode behaviour outside game mode.
- Map the engine events above to profile changes and one-shot cues, with duplicate prevention when the physical control handler already emitted feedback.
- In game mode, route the physical pickup control to the `pickup-tray` game action. Do not call the archive purchase/receipt/collection path for a fictional game object.
- If the soundscape JSON becomes runtime-authoritative, load it from the original application and keep its definitions consistent with this contract. Until then, it remains a declarative handoff.

### Systems Engineer — event contract

- The public engine API and subscription event list are now implemented in `js/game-engine.js`; no separate sound player or audio logic belongs in the engine.
- The Carbon Slip collection event currently exposes its object ID but not its originating hotspot. The current sound mapping is safe only while that object is exclusive to the pickup-tray action. Add a source/hotspot identifier if that changes.
- Do not add coin/receipt transaction semantics to game progression; preserve separation from the original purchase and archive systems.

### Game Designer — remaining control data

- Provide the explicit context-sensitive eight-selector binding table and coin-control semantics by machine state.
- Confirm the physical pickup control maps to the authored `pickup-tray` action.
- Keep the HOME behaviour as a return to the stable Cabinet Forecourt CRT state while game mode is active.
- Preserve the documentary, fictional and interpretive distinctions in any sound-triggering actions.

### QA Engineer — verification

- Verify the integrated CRT game with the cabinet still visible, not the separate page.
- Test one shared loop, scene profile changes, selectors, accepted/rejected archive coin insertion, HOME, Carbon Slip pickup, successful archive dispense, service entry/exit, mute persistence and sound-off progression.
- Explicitly check that game pickup plays only `takeOff` + `pickupClose`, while an archive purchase plays `ticket` + `takeOff` + `pickupClose`.
- Test that physical controls and engine events do not double-fire the same cue.
- Browser/device playback and acoustic audition have not been performed by this Sound Designer pass.

## 10. Verification boundary for this pass

Inspected the shared branch at `b353bef03cd5b37895b5834d5423f55af27e9fc0` and audited:

- `index.html`, cabinet controls and the still-external forecourt link.
- `js/game/entry.mjs`, confirming it does not mount the game renderer in the CRT.
- `js/audio.js`, confirming the shared loop, profiles, mute preference and event APIs.
- `js/machine.js` and `js/interaction-model.js`, confirming the current selector, coin, HOME, archive dispense, record, collection and maintenance call sites.
- `js/game-engine.js` and `docs/JIHANKI_GAME_ENGINE_INTEGRATION.md`, confirming the public engine API, event names, payloads and ownership boundary.
- `tests/machine-host-architecture.test.mjs`, confirming the new P0 acceptance assertions exist. The inspected current source still contains the external `game.html` link, a separately playable `game.html` shell and no in-CRT renderer module; this pass did not run the test suite.
- The legacy game adapter's direct audio calls and its separate-page assumptions.

**Not performed:** no acoustic audition, browser/device playback test, full CI run or automated test execution. This pass changes only the two Sound Designer-owned files. It does not change the application entry point, the renderer, the audio engine, machine state model, game definitions, archive data, media manifest or QA tests.

**Current blocker:** the Systems API is available, but the Web Developer has not yet mounted the renderer in the original CRT or wired its event subscription and physical controls. Sound integration can only be fully verified after that host work is completed.
