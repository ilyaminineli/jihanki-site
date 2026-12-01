# Sound Designer — Current Role Handoff

**Role:** Sound Designer  
**Status:** **READY WITH KNOWN LIMITATIONS** — source cue map, Systems event vocabulary and sound documentation are reconciled; real-browser audible playback and mute verification remain outstanding.  
**Repository:** `ilyaminineli/jihanki-site`  
**Locked working branch:** `game-design` only  
**Task / Feature:** `JH-SND-001` / `JH-FTR-016`  
**Final-round starting HEAD inspected:** `8173f1ae52598a0f1f455703a47a8500a699129d`  
**Latest shared HEAD inspected before this handoff update:** `d9d6b142dd07ae7e5867fac4ebdde93a390e462f`

**Sound commits in this role's contribution:**

- `0eda845286b255b5f7c38c7bdc7cc29168cf9f28` — map accepted machine-operated cue.
- `9a44601dbe87ef79fdb131be41d7e90dd236ff04` — reconcile sound design and machine-owned HOME.
- `f7e7627c0d9c417e08c6ee2a7a1703a8aafe3aeb` — refresh Sound Designer handoff.
- `9803169835023dcfcb0d45b5c80d9bbf8f410c8a` — align cue map to Systems engine event contract.
- `f94573e0fbd9e418b70e0ec779aeb7418aac5f1b` — document exact event contract and current audio verification.
- `5c77eecbcda846237542fec54ec687666ef140a7` — refresh earlier QA evidence in the sound-design document.
- `a070433ed30fe1fe15f87c7e4b5f48e8be8221dd` — final-round source/event-contract and QA evidence refresh in the sound-design document.
- `d9d6b142dd07ae7e5867fac4ebdde93a390e462f` — final integrated QA/archive validation evidence refresh in the sound-design document.

This handoff refresh is committed directly after inspected shared HEAD `d9d6b142dd07ae7e5867fac4ebdde93a390e462f`. The final-round sound-document evidence commits are `a070433ed30fe1fe15f87c7e4b5f48e8be8221dd` and `d9d6b142dd07ae7e5867fac4ebdde93a390e462f`.

**Pull-request context:** PR #18 remains closed and unmerged, based on `main` and not the locked `game-design` head. No PR was created, merged or deployed by Sound Design.

## 1. Owned scope and architecture

Sound owns the soundscape definition and sound-design documentation:

- `data/game-soundscape.json`
- `docs/sound/CABINET_FORECOURT_SOUND_DESIGN.md`
- its persistent role handoff, `docs/agents/handoffs/sound-designer.md`

The original `index.html` JIHANKI cabinet remains the one player-facing application. Game content stays inside the existing CRT. The soundscape JSON is declarative integration metadata and is **not** imported as a runtime controller.

There is one audio owner: `js/audio.js` / `window.JIHANKI_AUDIO`. The original application owns the ambient loop, existing profiles, one-shot cues and mute preference. Do not create a game-only audio context, loop, player, mute UI or preference. The Systems engine remains audio-agnostic.

## 2. Current runtime and cue mapping

The shared audio owner starts its one machine loop after the original document's first pointer gesture. The game does not add another activation screen or restart the loop on scene transitions.

- **Archive selectors:** the original eight `.product` selectors continue to open VIDEO, PHOTO, UTAU, DOCS, MUSIC, SOUND, NOTES and PERFORMANCE in both modes. Each explicit activation receives one shared `button` cue.
- **COIN:** `coinDrop` follows only an accepted machine `INSERT_CREDIT` transition. It remains archive credit, not game currency.
- **Archive dispense:** an accepted archive purchase plays `ticket → takeOff → pickupClose`. This remains distinct from game inventory.
- **Carbon Slip pickup:** the physical `#memory-button` invokes `engine.performAction("pickup-tray")` only when the pending game delivery is confirmed and archive transaction/maintenance ownership does not take precedence. On the first accepted collection it plays the physical `button` cue, then `takeOff → pickupClose`. It does not issue a ticket or modify archive stock, credits, receipt or archive collection. Repeated pickup does not replay the collection sequence; Return Channel Pocket access gives button feedback only.
- **Accepted machine operation:** the Systems engine event type is exactly `machine-operated`, with `detail.hotspotId` identifying the action. In the current world, `cooling-switch` has `flagId: "cooling-relay-on"`. The Web host calls `JIHANKI_AUDIO.sfx("button")` directly after the accepted `performHotspot()` result, only when `spot.action === "operate"` and `spot.flagId` is truthy. Rejected, unflagged and non-operate actions are silent.
- **HOME / Escape:** active game-mode HOME and scene Escape delegate to `JIHANKI_MACHINE.exitGameMode()`. Only an accepted `EXIT_GAME_MODE` transition plays one `home` cue and selects `idle`; the original machine renders ordinary JIHANKI home and the game save is preserved. Rejected exits do not sound. BACK TO TRACE remains the in-mode archive return.
- **Profiles:** Cabinet Forecourt uses `idle`; Return Channel uses `service`; Pocket, Notebook and Save/Status use `collection`; archive categories and records reuse `browsing` and `reading`. No profile creates a second loop or an entry sting.

The game Listen interactions emit the Systems event `sound-heard` and a written response. They do not start a field recording and do not prove that the visitor audibly heard anything. Muted, missing or blocked sound must not block progress.

## 3. Systems event-contract alignment

The Systems public event types are recorded verbatim in the sound map for the two game actions that carry cues:

| Systems event | Event detail / condition | Sound behaviour |
|---|---|---|
| `object-collected` | `detail.objectId === "obj-carbon-slip"` | `takeOff → pickupClose` after accepted first pickup only |
| `machine-operated` | `detail.hotspotId === "cooling-switch"` and authored hotspot has a truthy `flagId` | One `button` cue after accepted operation |
| `scene-entered` | Accepted in-game scene transition | Change existing profile only; no sting |
| `sound-heard` | Visitor selects Listen | No additional audio; written clue remains available |
| `machine-home` | Legacy engine `returnToStart()` method | Not the physical HOME cue trigger |

The Systems API subscription provides `(snapshot, event)`, with `event.type`, `event.detail` and `event.events`. The current Web host subscription uses snapshots for rendering; the two game-action cues are emitted directly after accepted host command results. This avoids duplicate playback. Do not add a second audio dispatch from `engine.subscribe()`.

The physical HOME path is **not** the engine's `machine-home` event. It exits game mode through the existing machine API. The legacy `integrationEvents.status` metadata string remains unchanged for compatibility with the current QA handoff test; its proposed transaction event names are not emitted by the Systems engine and are not the active game cue triggers.

## 4. Source provenance and optional recording

The existing machine cue IDs resolve in `data/archive.js`, and the corresponding media paths are present in `data/media-manifest.json`:

- `jihanki-sfx-coin-drop`
- `jihanki-sfx-obtain-ticket`
- `jihanki-sfx-take-off`
- `jihanki-sfx-pickup-close`
- `eli-texture-road-crickets`

The optional `eli-texture-road-crickets` candidate remains disabled. The archive identifies a roadside recording but does not establish the precise road or prove that it belongs to Cabinet Forecourt. Do not describe it as documentary sound from that particular site. It must not be enabled until it has been auditioned and a scene-scoped player can stop promptly under the shared mute control.

Do not use the randomized Sound Lab field mix as deterministic game ambience or a puzzle signal. No clue, quest, interaction or return should depend on sound.

## 5. Owner corrections and role boundaries

Reviewed `docs/README.md`, `docs/implementation/owner-correction-briefs/README.md`, and the full `JH-UI-001_MACHINE_MODE_CRT_AND_CONTROL_INTEGRATION.md` brief at the final-round source snapshot.

- No individual JH-UI-001 item directly changes the Sound-owned cue map or requires a Sound runtime edit. C5's integrated acceptance gate includes audio continuity, mute, persistence and archive-regression checks. The cue map follows C1's machine-owned HOME route.
- The full brief's latest ledger records C1, C2, C3 and C4 as **IN_PROGRESS**, and C5 as **BLOCKED**. The index still labels the overall brief “OPEN — ready for specialist assignment”; that status summary is stale relative to the item ledger. No correction is marked SOLVED by Sound Design.
- The Work Board's JH-SND-001 / JH-FTR-016 row and Feature Registry JH-FTR-016 entry remain stale: they still say the accepted flagged `operate` cue is missing / the sound map is contradictory, and the Board status remains `handoff-refresh-needed`. This conflicts with the current host source, Sound map/document and QA contract assertions. The Integration Coordinator is the sole editor of these central records; Sound did not change them.
- QA now asserts the exact `object-collected` / `machine-operated` event names, details, map bindings, engine event emissions, shared audio APIs, mute blocking and sequence progression. A dedicated behavioural assertion for exactly-one/no-call `operate` cue dispatch at the live host boundary is still missing.
- The two archive documentation links that previously blocked the validator were corrected by the Game Designer in commits `fb3501cb14d214773098e763d9d17eb9d3495e73` and `f7ef9ce3a97c2fed348abc281aa59f64fba26a54`. Subsequent archive validator runs passed.
- QA owns `tests/` and `docs/qa/`; the Integration Coordinator owns the Work Board and Feature Registry; the Web Developer owns the application host; Systems owns the engine. Sound did not edit files outside its three-path ownership.

## 6. Verification evidence and limitations

### Repository state and ownership

- Repository: `ilyaminineli/jihanki-site`; locked working branch: `game-design` only.
- Final-round starting HEAD inspected: `8173f1ae52598a0f1f455703a47a8500a699129d`.
- Latest shared HEAD inspected before this handoff refresh: `d9d6b142dd07ae7e5867fac4ebdde93a390e462f`.
- Sound-owned paths: `data/game-soundscape.json`, `docs/sound/CABINET_FORECOURT_SOUND_DESIGN.md`, and this handoff. The JSON cue map remains unchanged at blob `c750fe7072e0bcf9db8339cdc6c92adc950d4f48` because its event/source/profile bindings match the inspected implementation.
- Sound documentation updates: `a070433ed30fe1fe15f87c7e4b5f48e8be8221dd` and `d9d6b142dd07ae7e5867fac4ebdde93a390e462f`.
- Runtime/test source revisions inspected: host `cdaa7711cda9823be190cf87ac5618d3b86155db`; audio owner `221db3edfc26470dbb3867306f4fad61c178c913`; Systems engine `212ad896940e38cb334676ff1744fcd85b8f8c7d`; soundscape contract test `8b4b4493de3b0d839eb034619adcc1009ac3ce3b`; host interaction test `07756edec904923bb2d193e937004d3cb857e580).
- Since Sound's evidence refresh `a070433e`, other agents changed only Design/Systems handoffs, Design reference/template links, the Systems test title, and the owner-correction evidence ledger. There were no changes to the game host, audio runtime, soundscape data or Systems event implementation.
- No local checkout was available; no local `git status`, local Node command or clean-working-tree claim is made.

### Automated evidence

- QA baseline run **#164 / ID `46735338004`** on source SHA `f70d18b0acd17e275df5e92b27d42e4f7333fb58`: success; **89 passed, 0 failed, 0 skipped, 0 TODO**.
- Archive/reference run **#1404 / ID `46735337992`** on the same SHA: success; **14 passed, 0 failed, 0 skipped, 0 TODO**, with `JIHANKI integrity check passed`.
- Earlier corresponding baselines on `c5389ad` also passed: QA run #163 / `46735188941` (89/89) and archive run #1403 / `46735188964` (success).
- The latest shared HEAD before this handoff was `d9d6b142dd07ae7e5867fac4ebdde93a390e462f`, created by the Sound-owned documentation update only. QA run **#165 / ID `46735463025`** and archive run **#1405 / ID `46735463064`** were in progress when checked. Therefore the fully completed CI evidence above is for `f70d18b`, not a claimed post-update pass on `d9d6b`.
- CI verifies automated source/regression checks, not browser/device interaction, audio audition or audible mix quality.

### Sound integration findings

- The one runtime audio owner remains `js/audio.js` / `window.JIHANKI_AUDIO`; the original ambient loop, profiles and `jihanki.audio.muted.v1` preference are reused. The declarative sound map is not loaded as a separate runtime controller.
- Engine event names are exact: `object-collected` with `detail.objectId === "obj-carbon-slip"`; `machine-operated` with `detail.hotspotId === "cooling-switch"`. The Systems engine remains audio-agnostic.
- Carbon Slip first accepted pickup: physical button cue, then `takeOff → pickupClose`; repeat pickup does not replay the pickup sequence and does not trigger archive ticket/receipt/stock/collection state.
- Accepted flagged `operate`: host source returns silently on rejected actions and sends one `sfx("button")` after accepted `operate` only when `spot.flagId` is truthy. This source condition is verified; the exact one-call/no-call host behaviour is not yet covered by its own automated call-count assertion.
- Physical HOME exits through `JIHANKI_MACHINE.exitGameMode()`; accepted exit gets one HOME cue and `idle`. No audio listener is duplicated through engine subscription. BACK TO TRACE remains a separate in-game archive-return path.
- Scene profiles remain Forecourt `idle`, Return Channel `service`, Pocket/Notebook/Save-Status `collection`, archive browsing `browsing` and record reading `reading`. No new loop, random ambience or transition sting was added.
- All sound-map source IDs resolve to archive records and their media-manifest paths. `eli-texture-road-crickets` remains disabled because its metadata does not establish this exact Forecourt as the recording location.
- Shared mute prevents new cues and mutes the loop, but it cannot cancel the short tail of a one-shot Audio object already playing. During a sequence it prevents the next cue, but does not stop the active clip.

### P0 / P1 / P2 and verification boundaries

- **P0:** none identified within Sound-owned files or source integration.
- **P1:** no source-level blocker identified, but audible playback and mute behaviour have not been demonstrated in a real browser/device. Sound is therefore not classified as fully browser-verified.
- **P2:** the current shared audio implementation permits a short in-flight one-shot tail after mute; a focused behavioural test for the accepted/rejected/unflagged `operate` cue call count is still needed. Do not alter `js/audio.js` or host code without an approved task and ownership change.
- Not performed: real-browser audio playback/mix audition; physical-device mute persistence/tail; touch or screen-reader audio session; desktop/mobile visual check; unfamiliar-player 5–10-minute playtest; local test execution.

The role status remains **READY WITH KNOWN LIMITATIONS**. This is not overall game readiness, owner acceptance or release sign-off.

## 7. Next actions and handoff

**Web Developer**
- Preserve the one `JIHANKI_AUDIO` owner, accepted-result cue dispatch, single HOME cue after accepted machine-owned exit, and distinct game/archive pickup sequences.
- Do not add a second `machine-operated` event-subscription listener or modify the audio engine for this mapping.

**Systems Engineer**
- Keep the engine audio-agnostic. The existing `object-collected` and `machine-operated` public event vocabulary is sufficient; no Systems code change is needed for current cue integration.

**QA Engineer**
- Keep the updated soundscape test aligned with the Systems event names/details and shared audio API/mute/sequence behaviour.
- Add a host-level assertion for exactly one `sfx("button")` after accepted flagged `operate`, and no call for rejected, unflagged or non-`operate` actions.
- In browser testing verify first/repeat Carbon Slip pickup, cooling-switch feedback, selector/COIN/archive dispense cues, HOME/Escape, shared mute persistence and sound-off progression. Observe the already-playing one-shot mute tail.

**Game Designer**
- Preserve sound-source provenance. Do not enable roadside cricket audio as Forecourt ambience without an audition and a scene-scoped, shared-mute-safe player.

**Integration Coordinator**
- Reconcile the stale JH-SND-001 / JH-FTR-016 Work Board and Feature Registry entries with current source, Sound documentation and QA assertions; the accepted flagged `operate` cue is present.
- Keep the owner-correction index aligned with the full JH-UI-001 item ledger. C1–C4 remain IN_PROGRESS; C5 remains BLOCKED pending integrated browser/device acceptance.

**Project owner — first listening checks**
- Follow the entry instructions in `docs/qa/CABINET_FORECOURT_PLAYTEST_GUIDE.md`; use an explicit pointer gesture before evaluating ambient playback.
- Listen for one physical selector activation cue, first Carbon Slip pickup sequence, cooling-switch operation cue, and accepted HOME return. Toggle the shared mute while idle and during a one-shot to observe the documented short tail. Verify muted/blocked sound never removes written clues or prevents progress.
- Owner playtest is not yet completed by this role.

No runtime, CSS, game-world/quest, archive/media, Systems, QA or shared coordination file was changed by Sound Design. No PR was created, no merge was performed and no deployment was made.
