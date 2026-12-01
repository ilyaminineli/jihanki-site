# Cabinet Forecourt — Sound Design

**Role:** Sound Designer  
**Branch:** `docs/art-game-direction-and-milestones`  
**Shared branch state reviewed before sound alignment:** `3ae6c043dabe75190c7b2f99ba954710cd5859f6`  
**Status:** Historical source audit of the separate-page build; soundscape JSON was declarative and not loaded by that page. The target integration is the original JIHANKI cabinet application.  
**Scope:** Soundscape definition and documentation only; no runtime, UI, archive, QA or original-media edits

## 1. Artistic intent

The forecourt should sound like a real machine occupying a quiet roadside interval. The machine's low continuous presence is the bed; its operations are the few audible events. The soundtrack should not tell the visitor how to feel or constantly announce that a game is running.

The design is deliberately sparse:

- one existing, low-level cabinet loop;
- brief mechanical responses to deliberate machine operations;
- silence between interactions.

No new music cue, generic “Japan ambience”, horror drone, jump scare, random sound event or continuous decorative layer is proposed. Waiting is allowed to remain quiet. Sound may invite attention, but it must never become the only way to identify an object, understand a clue, complete a condition or return to the cabinet.

The machine is the world: the low hum is its operating presence, while receipt and pickup sounds are audible evidence of its systems responding. The current vertical slice only uses the pickup sound; it does not model an actual game receipt.

## 2. Historical runtime architecture — separate-page build (superseded)

The details in this section document the earlier separate-page implementation and its call sites. They are not a design instruction to retain `game.html`.

### `game.html` — historical host, not approved

The previous playable page was a separate document. It loads:

- `data/archive.js`;
- `js/events.js`;
- `js/audio.js`;
- `js/game/app.mjs` as a module.

It does not load the archive Sound Lab (`js/soundscape.js`) or Archive Listening (`js/listening-room.js`). Do not add a second audio player or those unrelated listening surfaces to the game page.

### `js/audio.js` — shared cabinet audio owner

The existing `window.JIHANKI_AUDIO` API owns the persistent cabinet loop, state profiles, short effects, temporary ducking, foreground-media suppression and the shared mute preference.

Methods used by the current slice:

| Method | Current role | Forecourt use |
|---|---|---|
| `start()` | Starts the existing cabinet loop | Called after the visitor activates the entry control |
| `setState(name)` | Selects an existing machine ambience profile | `idle` outside; `service` inside the Return Channel |
| `sfx(name)` | Plays a short interaction effect | One button cue for an accepted operation |
| `eventSequence(names)` | Plays known cues sequentially | Pickup slot sequence for the Carbon Slip |
| `toggleMute()` / `isMuted()` | Controls and reads shared mute state | The game mute button and label |
| `stop()` | Stops the persistent loop | Called on pagehide and game reset |

The loop is already defined inside the audio module as `media/sound/jihanki-sfx/jihanki-music-loop.opus`. It loops at a very low level. The existing `idle` profile volume is 0.095; `service` is 0.035. The previous separate-page build reused these profiles and did not create another player. In the corrected architecture, the same audio owner remains active in the original cabinet application; game scene changes alter the machine's existing profile without navigating away or reinitializing a second application.

The shared mute preference is `jihanki.audio.muted.v1`. The game UI reads it through `isMuted()` and changes it through `toggleMute()`. There is no game-only mute key. The audio module also starts the loop after its first document pointer gesture; the game itself calls `startAmbient()` from the explicit `#begin-game` activation path.

### `js/game/app.mjs` — actual sound call sites

The current integration is direct and source-level, not an event bus. The engine/core state functions do not publish a browser-facing sound event bus. The UI adapter calls the existing global audio API after accepted state transitions.

| Runtime trigger | Actual call site | Audible result |
|---|---|---|
| Visitor activates `#begin-game` | `startAmbient()` | Selects the current scene profile, then starts the existing loop |
| Accepted spot where `spot.action === "operate"` | `interact(spot)` | `JIHANKI_AUDIO.sfx("button")` |
| First accepted collection from `pickup-tray` | `interact(spot)` | `JIHANKI_AUDIO.eventSequence(["takeOff", "pickupClose"])` |
| A scene changes to `machine-interior` | `interact(spot)` | Sets `service` |
| A scene changes back to the forecourt | `interact(spot)` | Sets `idle` |
| Visitor uses RETURN TO CABINET | `returnToStart()` | Restores `idle` |
| Visitor activates `#mute-toggle` | `toggleMute()` | Toggles the shared audio preference and updates the button |

The current interactive operation that exercises the button cue is `cooling-switch`. The pickup source is `pickup-tray`, which collects the game object `obj-carbon-slip`. The pickup sequence is guarded by `!alreadyHeld`, so revisiting the tray does not replay the sequence after the object has been collected.

The existing `JIHANKI_AUDIO.sfx()` implementation has a global 45 ms throttle. The game does not add its own debounce.

### Listen actions are state records, not custom playback

The two world hotspots `forecourt-hum` and `return-pipe` use the `listen` action. In `js/game/core.mjs`, this records the hotspot in `heardSpotIds`, appends a `sound-heard` state event and refreshes quest conditions. The response is textual. It does **not** start a separate field-recording clip or play an isolated pulse.

The machine bed remains audible while sound is enabled. The return-pipe description supplies a visual/text equivalent, so no essential clue depends on hearing the mix or distinguishing a sound.

### The soundscape JSON is not loaded by the runtime

`game.html` and `js/game/app.mjs` do not currently fetch or import `data/game-soundscape.json`; nor does `data/game/world.json` refer to a soundscape ID. The JSON is an integration specification and source map, while the active calls currently live directly in `app.mjs`.

This distinction matters: editing the JSON alone does not change live playback. If the project wants the soundscape file to become authoritative runtime data, that loader/adapter change belongs to the Web Developer. This Sound Designer contribution records the exact existing call sites and does not edit the renderer/application module.

## 3. Existing source inventory and provenance

The archive currently exposes 53 records across its sound and field-sound groups. The media manifest contains 341 media-file entries. Configuration references stable archive IDs rather than copying descriptions or media paths into a second source catalogue.

| Stable archive ID | Existing archive context | Current decision |
|---|---|---|
| `jihanki-sfx-take-off` | Item removed from the machine pickup slot; author recorded as Eli | Active: first collection at `pickup-tray` |
| `jihanki-sfx-pickup-close` | Pickup slot closes; author recorded as Eli | Active: follows `takeOff` |
| `jihanki-sfx-coin-drop` | Coin drops into the vending machine; author recorded as Eli | Reserved: no coin acceptance action in the slice |
| `jihanki-sfx-obtain-ticket` | Machine issues a ticket; author recorded as Eli | Reserved: no game receipt-issued action in the slice |
| `eli-texture-road-crickets` | Roadside field texture; “Crickets recorded alongside the road”; author Eli | Optional Listen candidate only; disabled pending audition and mute-safe playback |
| `eli-texture-bicycle` | Bicycle passing through a recorded roadside environment | Not used; exact site is not identified in this record |
| `eli-texture-aoki-wind`, `eli-texture-aoki-rain` | Field textures associated with Aokigahara | Not transplanted into the forecourt as if recorded there |
| `eli-fx-car-voice`, `eli-fx-garagara-and-voice` | Field effects associated with Uno-Misaki Tunnel; one contains voice | Excluded from this scene |
| `nagahama-vox-song_1`, `nagahama-vox-song_2`, `nagahama-vox-story` | Event-specific Nagahama Furusato Festival recordings, 15 August 2026 | Kept in dated listening context; not used as anonymous ambience or game voice material |
| `sound-01`, `sound-03` | Broad bird and rain recordings in the field archive | Not selected: current source context does not establish a forecourt-specific location |

The four machine-operation source IDs and the optional roadside candidate were rechecked against `data/archive.js` and `data/media-manifest.json`. Each stable ID resolves to a source record, and each source path is present in the manifest.

### Provenance, consent and rights

No participant voice recording is used in the current slice. No original field recording is edited, renamed, copied or overwritten. No Yume Nikki, LSD: Dream Emulator or other reference-game audio is used.

The selected source records are attributed to Eli. The inspected archive and manifest establish the source paths, but do not supply a separate licence statement; this handoff does not claim a broader redistribution licence.

The roadside crickets record does **not** identify the exact road and does not establish that it was captured at the Cabinet Forecourt. Keep the candidate disabled and do not present it as documentary audio from the exact scene.

## 4. Active cues, reserved cues and scene profiles

### Active cue A — cooling relay

When `applySpotAction()` accepts the `cooling-switch` operation, `interact(spot)` calls `JIHANKI_AUDIO.sfx("button")`. This is a brief tactile response to a real machine operation. It is not played on hotspot hover, focus or scene load.

### Active cue B — Carbon Slip pickup

When the visitor first collects `obj-carbon-slip` from the `pickup-tray`, the app calls `JIHANKI_AUDIO.eventSequence(["takeOff", "pickupClose"])`. This is specific to the machine pickup slot. It is not used for the Return-Channel Rubbing or other world objects, and the guard prevents replay when the object is already held.

### Ambient scene states

- Cabinet Forecourt: `idle`.
- Return Channel (`machine-interior`): `service`.
- Return to cabinet: `idle`.

These are existing profiles, not new engine states. The existing loop continues through the transition; no sting or rising horror effect is needed.

### Reserved cue A — coin acceptance

The archive has a coin-drop source, but the vertical slice does not model coin acceptance. Do not play the cue merely because the scene begins or because the player interacts with the cabinet. It stays reserved until a real accepted-coin state exists.

### Reserved cue B — machine receipt

The archive has a ticket-issued source, but the current slice has no machine receipt issuance event. The Carbon Slip is an object and the field notebook is a player-authored impression surface; neither should be misrepresented as a machine transaction receipt. Do not play the ticket cue in the current game.

## 5. Optional roadside listening candidate

`eli-texture-road-crickets` is the closest metadata match because its archive group is Roadside and its description says it was recorded alongside a road. The source record does not establish that it came from this exact forecourt.

Keep it **disabled**. After the recording has been auditioned, a future explicit Listen control may play one non-looping clip. Suggested initial gain 0.14 is a test starting point, not a measured loudness value. It is optional and must not unlock essential progression.

Before enabling it, the game audio adapter must:
1. check `JIHANKI_AUDIO.isMuted()` before playback;
2. stop active custom playback immediately when the visitor mutes sound;
3. stop the clip when the scene closes or the player returns to the cabinet;
4. call `JIHANKI_AUDIO.duck(true)` while it plays and `duck(false)` when it ends;
5. avoid `JIHANKI_AUDIO.bindMedia` for this clip if gentle ducking is intended, because the existing binding path suppresses the ambient loop completely while bound media is active.

If this adapter is not available, leave the clip disabled. The current game remains complete without it.

## 6. Accessibility and known audio-engine limitation

**Mute:** reuse the current game button and `jihanki.audio.muted.v1` preference. Do not create a second mute flag. The game UI reads the shared state during render and changes it through `JIHANKI_AUDIO.toggleMute()`.

**No autoplay (historical separate-page note):** the corrected machine-hosted experience must follow the existing JIHANKI machine's explicit user-gesture policy. Do not add a separate game start page or duplicate mute control.

**Historical autoplay note:** the game app starts its ambient loop from the explicit `#begin-game` action. The existing audio module also has a one-time document pointerdown start handler; browser audio still only starts following a player gesture, not on page load.

**Reduced motion:** motion preference and sound preference remain independent. The game can reduce visual motion without changing its audio choice.

**Keyboard and touch:** the same explicit action path is used by pointer/touch and keyboard activation of the buttons. Hover or focus movement does not play operation cues.

**Sound-off parity:** scene transitions, inspect, collect, compare, notebook response and return remain available when muted. The `listen` interactions also provide written responses; sound is not a progression gate.

**One-shot mute limitation:** `toggleMute()` mutes the continuous loop and prevents new cue requests, but it does not retain references to one-shot `Audio` objects already playing. Muting during a cue may therefore allow that short cue to finish. For an `eventSequence`, the muted check prevents the next cue from starting, but cannot cancel the current cue. Strict immediate cancellation requires a separately owned audio-engine change; it is not part of this Sound Designer assignment.

## 7. Verification and remaining integration work

### Source checks performed against the live branch

- Confirmed that `game.html` loads `js/audio.js` and `js/game/app.mjs`, but not the Sound Lab or Archive Listening modules.
- Confirmed the actual `startAmbient()`, `interact(spot)`, `toggleMute()` and `returnToStart()` call sites.
- Confirmed `cooling-switch` is the active `operate` hotspot and `pickup-tray` collects `obj-carbon-slip`.
- Confirmed the two `listen` spots record `sound-heard` state and render text rather than play another audio file.
- Confirmed the four machine cue source records and the roadside candidate resolve by stable ID and their files are present in `data/media-manifest.json`.
- Confirmed the QA handoff test currently asserts the existing cue argument structure and the legacy proposed-event status; the JSON preserves those compatibility fields.

### Not performed

- No acoustic audition or browser/device playback test was performed by this task.
- The optional roadside recording remains disabled.
- No full CI test suite was executed in a local checkout.
- No custom game event bus or data-driven soundscape loader was added.

### Next owner actions

1. **Web Developer:** decide whether to load `data/game-soundscape.json` in `js/game/app.mjs` or keep the direct calls as the runtime source of truth. If loading the JSON, make the call-site adapter map stable IDs/conditions to the exact active cue entries; preserve the shared mute key.
2. **Systems Engineer:** no new engine event bus is required for the current two cues. If the game later adds coin/receipt operations, expose deterministic accepted-state outcomes and coordinate the reserved event names before wiring them.
3. **QA Engineer:** keep the existing handoff contract test aligned with the active versus reserved cue status. Browser testing should verify the loop after entry activation, scene profile changes, one-shot pickup behaviour, mute persistence and silent parity.

## 8. Changed-file boundary

This continuation changes only:

- `data/game-soundscape.json`;
- `docs/CABINET_FORECOURT_SOUND_DESIGN.md`.

It does not edit `js/game/app.mjs`, `js/game/core.mjs`, `js/audio.js`, `game.html`, `index.html`, `sw.js`, game world definitions, QA tests, archive records, media manifest or any source recording.
