# Cabinet Forecourt — Sound Design

**Role:** Sound Designer  
**Branch:** `docs/art-game-direction-and-milestones`  
**Baseline at handoff:** `8fb39c654087149ce2fce34f6ac1228dee865ff2`  
**Status:** Design and data handoff ready; runtime wiring, listening audition and browser playback validation pending  
**Scope:** Additive soundscape definition and sound-design documentation only

## 1. Artistic intent

The forecourt should sound like a real machine occupying a quiet roadside interval. The machine's low continuous presence is the bed; its operations are the few audible events. The soundtrack should not tell the visitor how to feel or constantly announce that a game is running.

The design is deliberately sparse:

- one existing, low-level cabinet loop;
- brief mechanical responses to deliberate machine operations;
- a short paper/ticket cue when the machine issues a receipt;
- silence between interactions.

No new music cue, generic “Japan ambience”, horror drone, jump scare, random sound event or continuous decorative layer is proposed. Waiting is allowed to remain quiet. Sound may invite attention, but it must never become the only way to identify an object, understand a clue, complete a condition or return to the cabinet.

The machine is the world: the low hum is its operating presence, while receipt and pickup sounds are audible evidence of its systems responding.

## 2. Existing audio architecture audit

### `js/audio.js` — cabinet audio owner

The application already exposes `window.JIHANKI_AUDIO`. It owns the cabinet loop, state profiles, short sound effects, temporary ducking, foreground-media suppression and the global mute preference.

Relevant public methods inspected:

| Method | Current role | Forecourt use |
|---|---|---|
| `start()` | Starts the existing cabinet loop | Call only after an explicit player gesture |
| `setState(name)` | Selects an existing machine ambience profile | Use `idle` in the forecourt and `service` in the internal machine space |
| `sfx(name)` | Plays a short cabinet interaction effect | One brief response to explicit control operation |
| `eventCue(name)` | Plays one named machine cue | Coin accepted or receipt issued |
| `eventSequence(names)` | Plays a list of known cues sequentially | Pickup action, if the item really comes from the machine tray |
| `duck(value)` | Reduces the loop to 28% of its current profile | Future optional foreground recording only |
| `toggleMute()` / `isMuted()` | Controls and reads the existing shared mute state | Reuse the cabinet's existing control and preference |

Existing profiles inspected:

| Profile | Loop volume | Playback rate | Forecourt role |
|---|---:|---:|---|
| `idle` | 0.095 | 1.000 | Cabinet Forecourt baseline |
| `browsing` | 0.070 | 0.995 | Not required for the first sound pass |
| `reading` | 0.040 | 0.985 | Not required for the first sound pass |
| `dispensing` | 0.145 | 1.010 | Existing transaction behaviour only |
| `service` | 0.035 | 0.975 | Internal machine space |
| `collection` | 0.060 | 0.990 | Not required for the first sound pass |
| `anomaly` | 0.025 | 0.970 | Do not use as a generic secret cue |

The loop is already defined by the audio module as `media/sound/jihanki-sfx/jihanki-music-loop.opus`. It loops at a very low level and is started only after a user gesture in the existing application. The soundscape reuses that runtime owner and profile; it does not create another player for the same file.

The shared mute key is `jihanki.audio.muted.v1`. The current cabinet interface already has a mute control and keyboard handling in `js/machine.js`. The game should reuse that control and preference rather than inventing a second game-only toggle.

**Mute limitation that integration must account for:** the current API mutes its continuous loop and prevents new SFX calls, but it does not track or stop a one-shot `Audio` object that is already playing. The sound designer does not change the core audio engine in this task. The integrator must decide whether the short audible tail is acceptable or ask the audio-engine owner for a separately scoped change that cancels active cues on mute. Do not claim that the existing API instantly stops every in-flight sound.

### `js/soundscape.js` — existing Sound Lab field mixer

The current module is a dedicated archive field-mix interface. It selects source families and shuffles tracks. That is useful for open listening, but it is not a deterministic game soundscape and must not be used as essential puzzle logic or as the forecourt's continuous bed.

The module exposes a stop method. On game entry, stop any existing mixer playback through `JIHANKI_SOUNDSCAPE.stop(document, true)` if present.

### `js/listening-room.js` — curated Archive Listening

This remains the separate curated music/listening surface. It also exposes a stop method. On game entry, stop it through `JIHANKI_LISTENING_ROOM.stop(document, true)` if present, so archive listening does not continue underneath the game.

### `index.html`, `sw.js` and CSS

The existing page loads the archive and sound modules directly. The service worker already allows common audio extensions and caches relevant sound modules. This sound-design contribution does not change script loading order, service-worker cache versions, CSS, deployment or the existing player UI. The game/runtime integrator should add any required game-specific loading and offline-cache entries once its module contract is established.

## 3. Existing source inventory and provenance

The archive currently exposes 53 records across its sound and field-sound groups. The media manifest contains 341 media-file entries. The following existing archive records were selected or considered for the forecourt. Configuration references their stable IDs rather than duplicating their descriptions and media paths.

| Stable archive ID | Existing source description / context | Decision |
|---|---|---|
| `jihanki-sfx-coin-drop` | Coin drops into the vending machine; JIHANKI / Machine interactions; author recorded as Eli | Use only when the game actually accepts a coin |
| `jihanki-sfx-obtain-ticket` | The machine issues a ticket; JIHANKI / Machine interactions; author recorded as Eli | Use when the game creates a receipt |
| `jihanki-sfx-take-off` | An item is removed from the pickup slot; JIHANKI / Machine interactions; author recorded as Eli | Use only for an item retrieved from the machine's pickup slot |
| `jihanki-sfx-pickup-close` | The pickup slot closes; JIHANKI / Machine interactions; author recorded as Eli | Follow the pickup sound for a machine-issued object |
| `eli-texture-road-crickets` | Crickets recorded alongside a road; Field textures / Roadside; author Eli | Optional Listen candidate only; disabled pending audition and mute integration |
| `eli-texture-bicycle` | Bicycle passing through a recorded roadside environment; exact site not identified in the record | Do not place in the forecourt; keep as a candidate for a later route scene |
| `eli-texture-aoki-wind`, `eli-texture-aoki-rain` | Field textures explicitly associated with Aokigahara | Do not transplant into the forecourt as if recorded there |
| `eli-fx-car-voice`, `eli-fx-garagara-and-voice` | Field effects associated with Uno-Misaki Tunnel; one contains voice | Exclude from this scene |
| `nagahama-vox-song_1`, `nagahama-vox-song_2`, `nagahama-vox-story` | Event-specific recordings from Nagahama Furusato Festival, 15 August 2026 | Keep in their dated listening context; do not use as anonymous ambience or game voice material |
| `sound-01`, `sound-03` | Broad bird and rain recordings in the field archive | Not selected: the current record context does not establish a forecourt-specific location |

The four machine cue IDs and the optional roadside candidate were rechecked against the current `data/archive.js` records and `data/media-manifest.json`. Each ID resolves to an archive record, and each record's media path is listed in the manifest.

### Provenance, consent and rights

No participant voice recording is used in this proposal. No original field recording is edited, renamed, copied or overwritten. No Yume Nikki, LSD: Dream Emulator or other reference-game audio is used.

The current source records attribute the selected cues and candidate to Eli. The inspected records and manifest establish that the source files exist, but they do not provide a separate licence statement. This handoff treats them as existing project assets for internal JIHANKI use; it does not assert a broader redistribution licence.

The roadside crickets record does **not** identify the exact road and does not establish that it was captured at the Cabinet Forecourt. If it is used, present it as an interpreted listening association, not as documentary audio from the exact scene. It remains disabled until auditioned.

## 4. Sound layers and transitions

### Layer A — machine bed

Use the existing `JIHANKI_AUDIO` loop and the `idle` profile while the visitor is in Cabinet Forecourt. Do not layer a new music track or an unverified field recording on top.

When the player enters the internal machine room, select the existing `service` profile. On a reliable return to the cabinet, restore `idle`. The profile change itself is the transition; no sting or rising horror effect is needed.

Do not infer that reduced motion means reduced sound. Motion preference and sound preference are separate.

### Layer B — optional roadside listening texture

`eli-texture-road-crickets` is the closest metadata match because its archive group is Roadside and its description says it was recorded alongside a road. The record does not establish that it came from this exact forecourt.

Keep this layer **disabled** for the first runtime integration. After the recording has been auditioned, it may be offered through a deliberate **Listen** action as one non-looping clip. Suggested initial gain is 0.14 as a listening-test starting point, not a measured loudness value. It is optional and must not unlock essential progression.

Before enabling it, the game audio adapter must:
1. check `JIHANKI_AUDIO.isMuted()` before playback;
2. stop active custom playback immediately when the shared mute control is used;
3. stop the clip when the scene closes or the player returns to the cabinet;
4. call `JIHANKI_AUDIO.duck(true)` while it plays and `duck(false)` when it ends;
5. avoid `JIHANKI_AUDIO.bindMedia` for this clip if gentle ducking is intended, because that existing binding path suppresses the ambient loop completely while bound media is active.

If this adapter is not available, leave the clip disabled. The game remains complete without it.

### Layer C — deterministic machine-operation cues

The following event labels are **proposed integration contract names**. They are not confirmed events in the current runtime. The systems engineer must align these with the final game event/state model before wiring the JSON.

| Proposed event | Existing API call | Archive source | Audible meaning |
|---|---|---|---|
| `game.machine.control.used` | `JIHANKI_AUDIO.sfx("button")` | Existing button sound path in `js/audio.js` | One tactile confirmation of a deliberate control operation |
| `game.machine.coin.accepted` | `JIHANKI_AUDIO.eventCue("coinDrop")` | `jihanki-sfx-coin-drop` | The machine has physically accepted the coin |
| `game.machine.item.taken` | `JIHANKI_AUDIO.eventSequence(["takeOff", "pickupClose"])` | `jihanki-sfx-take-off`, then `jihanki-sfx-pickup-close` | An item has been removed from the machine's pickup slot |
| `game.receipt.issued` | `JIHANKI_AUDIO.eventCue("ticket")` | `jihanki-sfx-obtain-ticket` | The machine has printed and issued a receipt |

Do not fire the pickup sequence for an object found on the ground or collected elsewhere in the world. It represents a particular physical operation of this machine.

If the optional discovery produces a receipt, it should use the ordinary receipt-issued event. Do not add a separate celebratory or achievement sound. This keeps the cue tied to the machine's operation rather than an XP-like reward.

## 5. Mix, timing and repetition rules

- Keep one continuous bed only. Use the current `idle` volume of 0.095; do not raise it to compete with other material.
- Use `service` for the internal machine room and return to `idle` on exit.
- Keep operation cues short and event-driven. No sound on hover, focus movement, passive scene load, idle timers or random events.
- Use a suggested 180 ms debounce for generic repeated control activation; deduplicate receipt/item cues by stable operation or object ID in the game runtime.
- A physical operation should produce one cue or one authored sequence, never both a sequence and a second confirmation for the same state change.
- Do not randomize essential sound events. A failed or blocked audio request is a silent fallback, not a failed quest.
- Stop Sound Lab and Archive Listening when the game takes audio focus. Do not stack all three listening experiences.
- Keep silence between events; do not fill every pause with a new layer.
- A sound may invite attention, but every game-relevant clue must have a visual, textual or state-based counterpart.

## 6. Accessibility and player control

**Mute:** reuse the existing cabinet mute control and `jihanki.audio.muted.v1` preference. Do not store a second mute flag. The existing API's in-flight one-shot limitation must be documented in the runtime QA result; ask the audio-engine owner for a separate change if strict immediate cancellation is required.

**No autoplay:** do not play a new soundscape on page load. Start the existing loop only after an explicit player action. If the browser blocks audio, continue silently.

**Reduced motion:** motion settings must not change the visitor's sound preference. Sound must remain independent of animation and flashing UI states.

**Keyboard and touch:** the same explicit action produces the same cue whether activated through keyboard or touch. Hover is never the only way to discover or hear something.

**Sound-off parity:** scene transitions, object inspection, collection, receipt creation, optional discovery and return remain available with sound muted. Never require pitch, rhythm or recording recognition for essential progression.

**Focus and stop:** on game entry, stop the existing Sound Lab and Archive Listening players. When leaving the game, restore the appropriate cabinet profile and do not silently restart an unrelated listening session.

## 7. Deterministic integration test cues

These are acceptance checks for the runtime and QA collaborators. They have **not** been run in a browser because the game runtime is not yet wired to this data handoff.

1. Enter Cabinet Forecourt using a deliberate action. Confirm that the existing loop starts only after that gesture and uses `idle`.
2. Enter the internal machine space. Confirm the existing loop uses `service`; return to the cabinet and confirm `idle` is restored.
3. Operate one machine control once. Confirm one button cue. Hovering and moving keyboard focus do not cue.
4. Accept a coin only if the final game actually models coin acceptance. Confirm one coin cue for that accepted operation.
5. Retrieve an item from the machine pickup slot. Confirm `takeOff` followed by `pickupClose` exactly once. Confirm ordinary world-object collection does not use this pickup-slot sequence.
6. Issue one receipt. Confirm one ticket cue for that receipt ID. Confirm that optional discovery receipts use the same cue and no separate win sound.
7. Mute sound and repeat the operations. Confirm the continuous loop is silent and no new cue is started; gameplay still advances. Record the known limitation that a one-shot already in progress may finish its brief tail.
8. Reload with mute enabled. Confirm the existing global mute preference remains active.
9. Start Sound Lab or Archive Listening before game entry. Confirm both are stopped when the game takes audio focus and do not continue underneath it.
10. Repeat interactions with keyboard and touch; repeat with reduced motion enabled. No clue or action should depend on hearing a sound.
11. Only after the roadside clip is auditioned and enabled: check its content, level, natural ending, stop-on-return and immediate stop-on-mute behaviour. Confirm one instance maximum and no automatic loop.

## 8. Integration handoff and changed-file boundary

**Files added by this sound-design task:**

- `data/game-soundscape.json` — versioned, data-authored sound profile, scene states, cue mapping, stable archive references, optional listening candidate and accessibility constraints.
- `docs/CABINET_FORECOURT_SOUND_DESIGN.md` — source audit, sound intent, transition/mix design, provenance, mute limitations, QA cues and integration notes.

**Existing files deliberately not changed:**

- `js/audio.js`, `js/soundscape.js`, `js/listening-room.js`, `js/machine.js`;
- `index.html`, `sw.js`, all CSS;
- `data/archive.js`, `data/media-manifest.json` and original media files;
- game-state, scene, quest, renderer, save and transaction modules owned by other collaborators.

**Next integration actions:** the systems engineer should confirm the event names and scene-role contract. The renderer/UI owner should expose the existing shared mute state in the game overlay. The audio-engine owner should decide whether one-shot sounds already playing must be cancelled immediately on mute. Keep the roadside clip disabled until audition and custom-playback mute/stop support are complete.

**Verification performed for this handoff:** five existing archive IDs were resolved; all five source file paths were present in the media manifest; the eight referenced `JIHANKI_AUDIO` methods were found in the existing runtime; the JSON parsed during creation. No browser playback, acoustic audition, full repository validator or end-to-end game test was performed here.
