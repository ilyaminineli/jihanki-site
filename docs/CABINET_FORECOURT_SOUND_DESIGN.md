# Cabinet Forecourt — Sound Design and Role Handoff

**Role:** Sound Designer  
**Branch:** `docs/art-game-direction-and-milestones`  
**Latest shared branch inspected before this correction:** `83e06f558bbbc71b1df4c728d09da483aa35a855`  
**Status:** Original-cabinet sound architecture audited; in-CRT game integration remains a Web Developer dependency  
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
| Coin control | `acceptCoin(source)` plays `coinDrop` only after `INSERT_CREDIT` is accepted, then selects `dispensing` for 850 ms | Reuse the accepted-credit path. A rejected credit, including the credit limit, must not play the acceptance cue |
| HOME control | Plays `home`, records the HOME sequence and restores `idle` through the home transition | HOME remains the reliable return-to-machine sound and state |
| Memory / pickup control | Plays `button` on activation and attempts to dispense the selected or available item | Keep the button response distinct from a successful dispense |
| Successful item dispense | After receipt creation, collection update and accepted `PURCHASE_COMPLETE`, plays `ticket`, `takeOff`, then `pickupClose` | This is the existing machine receipt-and-pickup sequence. Do not play a second game receipt or pickup sequence for the same transaction |
| Archive record opening | Plays `button` and sets `reading`; a receipt view briefly selects `dispensing` before returning to its stable profile | Preserve the distinction between browsing, reading and an actual dispense |
| Collection / Museum | The view profile resolves to `collection` | Reuse the existing profile |
| Maintenance / service | Entry selects `service` and plays `home`; exit returns to the machine's HOME state | Keep the same loop and shared mute control |
| Sound setting | HOME screen and maintenance ambient controls call the shared mute API; keyboard shortcut uses it too | No game-only mute control or second preference |

The existing view-to-profile mapping in `audioStateForView()` is: category/location/exploration → `browsing`; collection/museum → `collection`; temporal and home → `idle`; maintenance/service → `service`. Record opening explicitly selects `reading`.

## 4. Game-world states inside the CRT

The following is the sound-design mapping for the integrated Cabinet Forecourt. It is a profile contract for the Web Developer and Systems Engineer, not a claim that the game is already mounted in the CRT.

| Machine-world state displayed in the CRT | Existing profile | Rule |
| --- | --- | --- |
| Stable cabinet / forecourt | `idle` | The machine's ordinary baseline; no game-start sting |
| Moving through an internal machine space | `service` | Reuse the quieter existing profile; do not create a second interior ambience |
| Inspecting a record, clue or close detail | `reading` | Use only while the visitor is attending to content |
| Browsing connected archive material or machine-world options | `browsing` | Reuse the existing browsing profile |
| Inventory / collection view | `collection` | Use when the screen is functioning as a collection surface |
| A real accepted machine transaction | Existing transient `dispensing` | Only the canonical transaction handler may trigger this profile and its receipt/pickup sequence |
| A deterministic, authored anomaly state | `anomaly` | Use only when the game state explicitly reports an anomaly; never as random background horror ambience |
| HOME / return to stable cabinet | `idle` | Restore the same machine baseline without stopping or recreating the loop |

A future game adapter may map semantic game-state changes to these profiles. It must do so after the relevant state transition is accepted. It must not independently replay the coin, ticket or pickup sounds already emitted by the host machine.

The separate-page version currently calls `button` for accepted operate hotspots and plays `takeOff` / `pickupClose` when the Carbon Slip is first collected from its pickup tray. Preserve the useful meaning of those interactions, but migrate them carefully: if the integrated interaction is the original memory/pickup control or an actual dispense, reuse the existing cabinet action and transaction sequence. Do not emit both the legacy game sequence and the cabinet sequence for one action.

## 5. Source inventory and provenance

The existing machine cues are sourced from stable archive records. These IDs should remain the source of truth; do not copy or invent replacement media.

| Stable archive ID | Existing context | Decision |
| --- | --- | --- |
| `jihanki-sfx-coin-drop` | Coin drops into the machine; credited to Eli | Active through accepted cabinet credit insertion only |
| `jihanki-sfx-obtain-ticket` | Machine issues a ticket; credited to Eli | Active as the first cue in a successful cabinet dispense/receipt sequence |
| `jihanki-sfx-take-off` | Item removed from machine pickup slot; credited to Eli | Active in the canonical dispense sequence |
| `jihanki-sfx-pickup-close` | Pickup slot closes; credited to Eli | Active after `takeOff` in the canonical dispense sequence |
| `eli-texture-road-crickets` | “Crickets recorded alongside the road”, Roadside field-texture group | Optional interpretive Listen candidate only; disabled pending audition and mute-safe playback |
| `eli-texture-bicycle` | Bicycle passing through a recorded roadside environment | Not selected; exact site is not identified |
| `eli-texture-aoki-wind`, `eli-texture-aoki-rain` | Aokigahara-associated field textures | Not transplanted into the forecourt as if recorded there |
| `eli-fx-car-voice`, `eli-fx-garagara-and-voice` | Uno-Misaki Tunnel-associated field effects; one contains voice | Not used as anonymous cabinet ambience |
| `nagahama-vox-song_1`, `nagahama-vox-song_2`, `nagahama-vox-story` | Nagahama Furusato Festival recordings, 15 August 2026 | Retain their event-specific context; do not use as generic game voice material |

The previous source audit verified the four machine-operation IDs and the roadside candidate against the archive and media manifest. No original recording is edited, renamed, copied or overwritten in this task. The inspected source records attribute these selected sounds to Eli; this handoff does not claim a separate broader redistribution licence.

The roadside crickets record does not identify the exact road or prove it was recorded at the Cabinet Forecourt. Keep it disabled and do not present it as documentary sound from this precise location.

## 6. Optional field listening

`eli-texture-road-crickets` remains disabled. It may be considered only as an explicit, non-looping, optional Listen action after the recording has been auditioned and the integrated adapter can:

1. Check the shared mute state before playback.
2. Stop active custom playback immediately when the visitor mutes sound or leaves the relevant CRT state.
3. Use at most one active instance.
4. Duck the existing machine bed only while the clip plays, then restore it.
5. Provide a written or otherwise visible equivalent; never gate essential progression on hearing it.

Do not use the randomized Sound Lab field-mix shuffle as game ambience or as a deterministic puzzle signal. Do not call `JIHANKI_AUDIO.bindMedia` for this proposed clip if gentle ducking is intended: the current binding path suppresses the ambient loop while bound media is active.

## 7. Listening actions, accessibility and silence

The legacy world spots `forecourt-hum` and `return-pipe` record a `sound-heard` state and provide a written response. They do not play a separate field recording or sound-only clue. Keep this silent-accessible behaviour when the interaction is migrated into the CRT.

- Shared mute is the existing `jihanki.audio.muted.v1` preference. It applies to the archive and the game because both use the same host audio owner.
- Sound and reduced-motion settings remain independent.
- Keyboard, touch and pointer activation must reach the same accepted machine action; hover and focus alone do not play operation cues.
- If sound is unavailable, blocked or muted, every action and all progression remain understandable through the visual/text interface.
- Do not make the audio state the sole indicator of a control's success. Preserve visible machine/CRT feedback.
- The current one-shot cancellation limitation is documented above; do not claim immediate cancellation until the audio runtime is changed and tested.

## 8. Owner handoff and remaining dependencies

### Web Developer — required host integration

- Keep `index.html` as the only player-facing application and retain its existing `js/audio.js` instance as the single audio owner.
- Mount the game renderer inside the existing CRT/screen. Do not use `game.html`, a second shell, an iframe or an external game-only mute control as the playable destination.
- Route selector, coin, HOME, pickup and maintenance actions through the existing machine-control vocabulary and handlers.
- Use `JIHANKI_AUDIO.setState()` for game-world profile changes. Do not create, stop or recreate a second loop during CRT scene changes.
- Ensure one successful transaction produces one ticket/pickup sequence. Retire the legacy duplicate game cue path when the corresponding machine action is migrated.
- If the soundscape JSON becomes runtime-authoritative, load it from the original application and keep its definitions consistent with the existing direct calls. Until then, it remains a declarative handoff.

### Systems Engineer — state contract

- Expose accepted game-state transitions and stable scene identifiers to the CRT renderer.
- Coordinate semantic sound-event names before adding any new event surface. Existing coin acceptance and item dispense already have canonical machine operations; do not create parallel transaction events merely to play a cue.
- Keep game progression separate from purchase transactions and canonical archive collection state.

### QA Engineer — verification

- Verify the integrated CRT game with the cabinet still visible, not the separate page.
- Test one shared loop, existing profile changes, selectors, accepted and rejected coin insertion, HOME, successful dispense, service entry/exit, mute persistence and sound-off progression.
- Explicitly check that one machine action cannot trigger both a legacy game sequence and the cabinet's existing sequence.
- Browser/device playback and acoustic audition have not been performed by this Sound Designer pass.

## 9. Verification boundary for this pass

Inspected the shared branch at `83e06f558bbbc71b1df4c728d09da483aa35a855` and audited:

- `index.html` script loading, cabinet controls and the still-external forecourt link.
- `js/game/entry.mjs`, confirming it only performs cleanup before page navigation and does not mount a CRT renderer.
- `js/audio.js`, confirming the single shared loop, profiles, mute preference and event APIs.
- `js/machine.js` and `js/interaction-model.js`, confirming the current selector, coin, HOME, dispense, record, collection and maintenance call sites.
- The legacy game adapter's direct audio calls and its separate-page assumptions.
- Existing soundscape JSON and this role's previous source/provenance documentation.

**Not performed:** no acoustic audition, browser/device playback test, full CI run or automated test execution. This pass changes only the two Sound Designer-owned files. It does not change the application entry point, the renderer, the audio engine, the machine state model, game definitions, archive data, media manifest or QA tests.

**Current blocker:** the game renderer is not yet mounted in the original CRT. Sound integration can only be fully verified after the Web Developer migrates the game interaction loop into the cabinet host and the Systems Engineer provides any required accepted-state contract.
