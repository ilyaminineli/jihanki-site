# Sound Designer — Current Role Handoff

**Role:** Sound Designer  
**Status:** **READY WITH KNOWN LIMITATIONS** — source cue map, Systems event vocabulary and sound documentation are reconciled; real-browser audible playback and mute verification remain outstanding.  
**Repository:** `ilyaminineli/jihanki-site`  
**Locked working branch:** `game-design` only  
**Task / Feature:** `JH-SND-001` / `JH-FTR-016`  
**Earlier final-round starting HEAD:** `8173f1ae52598a0f1f455703a47a8500a699129d`  
**Latest shared HEAD audited in this session before the Sound update:** `cd2e6181acff5c8f6e43e7d066e5469420645253`  
**Latest substantive Sound documentation commit:** `4fa3bd1d71a249f0daf0cd1a4fa01bb36036e895`

**Sound commits in this role's contribution:**

- `0eda845286b255b5f7c38c7bdc7cc29168cf9f28` — map accepted machine-operated cue.
- `9a44601dbe87ef79fdb131be41d7e90dd236ff04` — reconcile sound design and machine-owned HOME.
- `f7e7627c0d9c417e08c6ee2a7a1703a8aafe3aeb` — refresh Sound Designer handoff.
- `9803169835023dcfcb0d45b5c80d9bbf8f410c8a` — align cue map to Systems engine event contract.
- `f94573e0fbd9e418b70e0ec779aeb7418aac5f1b` — document exact event contract and current audio verification.
- `5c77eecbcda846237542fec54ec687666ef140a7` — refresh earlier QA evidence in the sound-design document.
- `a070433ed30fe1fe15f87c7e4b5f48e8be8221dd` — final-round source/event-contract and QA evidence refresh in the sound-design document.
- `d9d6b142dd07ae7e5867fac4ebdde93a390e462f` — final integrated QA/archive validation evidence refresh in the sound-design document.
- `4fa3bd1d71a249f0daf0cd1a4fa01bb36036e895` — current-branch source audit, precise one-shot mute-tail assessment, QA call-count evidence and refreshed owner/task handoff.

The prior Sound evidence refresh commits are `a070433ed30fe1fe15f87c7e4b5f48e8be8221dd` and `d9d6b142dd07ae7e5867fac4ebdde93a390e462f`. This session's substantive Sound documentation refresh is commit `4fa3bd1d71a249f0daf0cd1a4fa01bb36036e895`, based on inspected shared HEAD `18b4505d1a7827d877b76fb4380a4a60fa49dfe2`. Its exact-HEAD QA run #181 and archive run #1421 both succeeded; this follow-up records that commit in the persistent handoff.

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

- **Archive selectors:** the original eight `.product` selectors continue to open VIDEO, PHOTO, UTAU, DOCS, MUSIC, SOUND, NOTES and PERF in both modes. Each explicit activation receives one shared `button` cue.
- **COIN:** `coinDrop` follows only an accepted machine `INSERT_CREDIT` transition. It remains archive credit, not game currency.
- **Archive dispense:** an accepted archive purchase plays `ticket → takeOff → pickupClose`. This remains distinct from game inventory.
- **Carbon Slip pickup:** the physical `#memory-button` invokes `engine.performAction("pickup-tray")` only when the pending game delivery is confirmed and archive transaction/maintenance ownership does not take precedence. On the first accepted collection it plays the physical `button` cue, then `takeOff → pickupClose`. It does not issue a ticket or modify archive stock, credits, receipt or archive collection. Repeated pickup does not replay the collection sequence; Return Channel Pocket access gives button feedback only.
- **Accepted machine operation:** the Systems engine event type is exactly `machine-operated`, with `detail.hotspotId` identifying the action. In the current world, `cooling-switch` has `flagId: "cooling-relay-on"`. The Web host calls `JIHANKI_AUDIO.sfx("button")` directly after the accepted `performHotspot()` result, only when `spot.action === "operate"` and `spot.flagId` is truthy. Rejected, unflagged and non-operate actions are silent.
- **HOME / Escape:** active game-mode HOME and scene Escape delegate to `JIHANKI_MACHINE.exitGameMode()`. Only an accepted `EXIT_GAME_MODE` transition plays one `home` cue and selects `idle`; the original machine renders ordinary JIHANKI home and the game save is preserved. Rejected exits do not sound. BACK TO TRACE remains the in-mode archive return.
- **Profiles:** Cabinet Forecourt uses `idle`; Return Channel uses `service`; Pocket, Notebook and Save/Status use `collection`; archive categories and records reuse `browsing` and `reading`. No profile creates a second loop or an entry sting.

The game Listen interactions emit the Systems event `sound-heard` and a written response. They do not start a field recording and do not prove that the visitor audibly heard anything. Muted, missing or blocked sound must not block progress.

## 3. Systems event-contract alignment

The Systems public event types are recorded verbatim in the sound map for the two game actions that carry cues:

| Systems event      | Event detail / condition                                                           | Sound behaviour                                          |
| ------------------ | ---------------------------------------------------------------------------------- | -------------------------------------------------------- |
| `object-collected` | `detail.objectId === "obj-carbon-slip"`                                            | `takeOff → pickupClose` after accepted first pickup only |
| `machine-operated` | `detail.hotspotId === "cooling-switch"` and authored hotspot has a truthy `flagId` | One `button` cue after accepted operation                |
| `scene-entered`    | Accepted in-game scene transition                                                  | Change existing profile only; no sting                   |
| `sound-heard`      | Visitor selects Listen                                                             | No additional audio; written clue remains available      |
| `machine-home`     | Legacy engine `returnToStart()` method                                             | Not the physical HOME cue trigger                        |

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
- The current Work Board row records JH-SND-001 as `owner-test-needed`; the Feature Registry JH-FTR-016 entry records the shared audio source/map as implemented with browser/audio verification pending. Their remaining visitor-acceptance scope is correct: audible playback and mute behaviour still need owner/browser verification. However, the Feature Registry's note that the focused host call-count test remains pending is now stale: QA run #189 on the exact current HEAD passes 90/90, including that assertion. The Work Board and Feature Registry are Integration-Coordinator-owned; Sound did not edit them. The Coordinator should refresh the test evidence and preserve the task's `owner-test-needed` status until audio playback/mute audition is complete.
- QA's `tests/soundscape-handoff.test.mjs` asserts exact Systems event names/details, event-map cue bindings, engine source emissions, shared API/profile/mute behaviour, event-sequence progression and live host cue call counts. The focused test passes in exact-HEAD QA run #189 (90/90): one cue after accepted flagged `operate`; none for rejected, accepted unflagged or flagged non-`operate` actions. The transient extraction-marker failure on #173/#174 was fixed by QA in commit `162ae890eee72050f83bbe4b02109b3012df3047`.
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
- Accepted flagged `operate`: host source returns silently on rejected actions and sends one `sfx("button")` after accepted `operate` only when `spot.flagId` is truthy. QA's live host call-count test verifies one cue for accepted flagged `operate`, and no cue for rejected, accepted unflagged or flagged non-operate actions; exact-HEAD QA #189 passes.
- Physical HOME exits through `JIHANKI_MACHINE.exitGameMode()`; accepted exit gets one HOME cue and `idle`. No audio listener is duplicated through engine subscription. BACK TO TRACE remains a separate in-game archive-return path.
- Scene profiles remain Forecourt `idle`, Return Channel `service`, Pocket/Notebook/Save-Status `collection`, archive browsing `browsing` and record reading `reading`. No new loop, random ambience or transition sting was added.
- All sound-map source IDs resolve to archive records and their media-manifest paths. `eli-texture-road-crickets` remains disabled because its metadata does not establish this exact Forecourt as the recording location.
- Shared mute prevents new cues and mutes the loop, but it cannot cancel the short tail of a one-shot Audio object already playing. During a sequence it prevents the next cue, but does not stop the active clip.

### P0 / P1 / P2 and verification boundaries

- **P0:** none identified within Sound-owned files or source integration.
- **P1:** no source-level blocker identified, but audible playback and mute behaviour have not been demonstrated in a real browser/device. Sound is therefore not classified as fully browser-verified.
- **P2:** the current shared audio implementation permits an already-started one-shot to continue after mute; `eventSequence()` can also continue after an unmute that occurs before the active item ends. A Web-owned follow-up should retain/cancel active one-shots and invalidate the remaining sequence on mute. The host operation call-count test is now covered and green in QA #189. Do not alter `js/audio.js` or host code without an approved ownership change.
- Not performed: real-browser audio playback/mix audition; physical-device mute persistence/tail; touch or screen-reader audio session; desktop/mobile visual check; unfamiliar-player 5–10-minute playtest; local test execution.

The role status remains **READY WITH KNOWN LIMITATIONS**. This is not overall game readiness, owner acceptance or release sign-off.

## 6A. Current remote audit — 2 December 2026

- Locked branch: `game-design`; latest shared HEAD audited before this Sound update: `cd2e6181acff5c8f6e43e7d066e5469420645253`. Since the previous Sound snapshot, Game Design refreshed its design handoff; Web added a named accessible group for the game-action bank, bumped the shell cache, refreshed the owner-brief evidence and updated its role handoff; QA added the action-bank group-semantics assertion. These commits were preserved. They do not change Sound-owned files, audio runtime, cabinet host or Systems event source.
- Current source blobs before the Sound update: map `c750fe7072e0bcf9db8339cdc6c92adc950d4f48`; `js/audio.js` `221db3edfc26470dbb3867306f4fad61c178c913`; cabinet host `cdaa7711cda9823be190cf87ac5618d3b86155db`; Systems engine `212ad896940e38cb334676ff1744fcd85b8f8c7d`; QA soundscape test `8b7b73e00e3af329a2b06cbdbddd044bf3fdb537`.
- Exact-HEAD QA run **#189 / ID `46749018588`**: **90 passed, 0 failed, 0 skipped, 0 TODO**. The focused host test verifies one shared `button` cue after accepted flagged `operate`, no cue for rejected, accepted-unflagged or flagged non-operate actions, and action-before-cue ordering. The new accessible action-bank group assertion also passes.
- Exact-HEAD archive run **#1429 / ID `46749018660`**: success; JavaScript syntax, game/state validation, interface/shell checks, archive integrity and media-manifest stages passed (361 runtime archive records, 341 assets).
- The Work Board's JH-SND-001 status remains `owner-test-needed`, which is correct until browser/device listening occurs. Its details still say to coordinate QA's call-count test; the Feature Registry still says that call-count test remains pending. The JH-QA-003 row also has stale run IDs and asks to add the test that now exists. These are Integration-Coordinator/QA-owned tracking records; Sound did not edit them.
- JH-UI-001 was re-read in full. C1–C4 remain `IN_PROGRESS`, C5 remains `BLOCKED`; the new accessible-group source assertion does not solve visual, keyboard, touch or screen-reader acceptance. No correction item directly changes Sound's cue map.
- Repository search returned no open PR. PR #18 remains closed, unmerged and draft on another head branch; no PR/merge/deployment action is authorised or taken.
- No local repository checkout is available in this role session. No local `git status`, local Node test, browser/device session, screen-reader test or audible playback audition is claimed.

### Current source-observed mute limitation

The shared `toggleMute()` preference mutes the ambient loop and prevents new `sfx()`, `eventCue()` and `eventSequence()` audio instances from being created. The runtime does not retain handles to already-playing one-shot `Audio` objects, so an active clip may continue until its `ended` or `error` event. `eventSequence()` checks `muted` before starting each item: if mute is still active when the current clip ends, the remaining queue is suppressed; if sound is re-enabled before the current clip ends, the sequence may continue. This is source-observed control flow, not a measurement of audible tail length on a real device.

**Web-owned recommended follow-up (not implemented by Sound):** retain references to active one-shots and the current sequence; when shared mute is enabled, stop active one-shots and invalidate the remaining sequence. Preserve the one original `JIHANKI_AUDIO` owner, API and `jihanki.audio.muted.v1` preference. Do not add a game-only player, audio context, mute UI or preference.

- Locked branch: `game-design`; latest shared HEAD audited before this Sound-owned refresh: `18b4505d1a7827d877b76fb4380a4a60fa49dfe2`. Since the previous Sound audit, QA corrected the host call-count test and refreshed the QA report/playtest guide/handoff, Web refreshed its handoff, and Game Design refreshed its design document/handoff. No Sound-owned file or active audio runtime changed.
- Current source blobs: sound map `c750fe7072e0bcf9db8339cdc6c92adc950d4f48`; `js/audio.js` `221db3edfc26470dbb3867306f4fad61c178c913`; cabinet host `cdaa7711cda9823be190cf87ac5618d3b86155db`; QA soundscape test `8b7b73e00e3af329a2b06cbdbddd044bf3fdb537`.
- Exact-HEAD QA run **#189 / ID `46749018588`**: **90 passed, 0 failed, 0 skipped, 0 TODO**. The focused test verifies exactly one shared `button` cue after an accepted flagged `operate`, and none for rejected, accepted unflagged or flagged non-operate actions. It checks that the cue follows the accepted engine action.
- Exact-HEAD archive run **#1429 / ID `46749018660`**: success; all workflow stages passed, including JavaScript syntax, game/state validation, interface/shell checks, archive integrity and media manifest (361 records, 341 assets).
- Sound documentation refresh commit **`4fa3bd1d71a249f0daf0cd1a4fa01bb36036e895`**: its exact-HEAD QA run **#181 / ID `46747465874`** passed 90/90; archive run **#1421 / ID `46747465703`** passed all stages (361 records, 341 assets). These jobs verify the documentation commit on `game-design`; they do not test audible playback or mute-tail behaviour.
- QA's transient #173/#174 test-extraction failures were corrected in QA commit `162ae890eee72050f83bbe4b02109b3012df3047`; later QA runs #175–#189 pass. No unresolved automated cue-count failure remains.
- Repository search returned no open PR. PR #18 remains closed, unmerged and draft, with a different head branch; no PR/merge/deployment action is authorised or taken.
- There is no local repository checkout in this session. No local `git status`, clean-tree claim, local Node test or browser/device/audio audition was performed.

### Assigned feature visibility and controls

- Task / Feature: `JH-SND-001` / `JH-FTR-016`.
- Sound-owned paths only: `data/game-soundscape.json`, `docs/sound/CABINET_FORECOURT_SOUND_DESIGN.md`, `docs/agents/handoffs/sound-designer.md`.
- Visitor access path: **not player-facing**. The JSON is declarative cue/source/profile metadata and is not loaded as a runtime controller. No player-facing button, DOM selector, handler, label, coordinate or visual affordance was added or changed. There are no state-dependent visibility/disabled rules owned by Sound.
- The shared owner remains `window.JIHANKI_AUDIO` in Web-owned `js/audio.js`; do not edit that module or the Web host under this task's current allowed paths.
- JH-UI-001 review: no correction item directly changes the Sound-owned map. C1–C4 remain `IN_PROGRESS`; C5 remains `BLOCKED`. C5 is the cross-agent integrated acceptance gate and includes audio continuity/mute checks, not a separate Sound runtime assignment.

## 7. Next actions and handoff

**Web Developer**

- Preserve the one `JIHANKI_AUDIO` owner, accepted-result cue dispatch, single HOME cue after accepted machine-owned exit, and distinct game/archive pickup sequences.
- Do not add a second `machine-operated` event-subscription listener for this mapping.
- Review the mute-tail follow-up: `js/audio.js` currently loses handles to active one-shots; consider stopping active one-shots and invalidating the current `eventSequence()` when shared mute is enabled. Keep the existing audio owner, API and preference; no game-only player or mute state.

**Systems Engineer**

- Keep the engine audio-agnostic. The existing `object-collected` and `machine-operated` public event vocabulary is sufficient; no Systems code change is needed for current cue integration.

**QA Engineer**

- The focused host cue-count test is complete and green in QA #189 (90/90). Refresh the QA report, playtest guide and QA handoff to include exact-HEAD QA #189 / archive #1429; retain browser/device/audio audition as outstanding.
- In browser testing verify first/repeat Carbon Slip pickup, cooling-switch feedback, selector/COIN/archive dispense cues, HOME/Escape, shared mute persistence and sound-off progression. Observe what happens when mute is enabled during an active one-shot and during the pickup sequence.

**Game Designer**

- Preserve sound-source provenance. Do not enable roadside cricket audio as Forecourt ambience without an audition and a scene-scoped, shared-mute-safe player.

**Integration Coordinator**

- Refresh JH-SND-001 / JH-FTR-016 Work Board and Feature Registry evidence: the focused host cue-count assertion now passes in QA #189 (90/90), while real-browser audible playback and mute audition remain outstanding. Keep the task `owner-test-needed` until owner acceptance is complete.
- Keep the owner-correction index aligned with the full JH-UI-001 item ledger. C1–C4 remain IN_PROGRESS; C5 remains BLOCKED pending integrated browser/device acceptance.

**Project owner — first listening checks**

- Follow the entry instructions in `docs/qa/CABINET_FORECOURT_PLAYTEST_GUIDE.md`; use an explicit pointer gesture before evaluating ambient playback.
- Listen for one physical selector activation cue, first Carbon Slip pickup sequence, cooling-switch operation cue, and accepted HOME return. Toggle the shared mute while idle and during a one-shot to observe the documented short tail. Verify muted/blocked sound never removes written clues or prevents progress.
- Owner playtest is not yet completed by this role.

No runtime, CSS, game-world/quest, archive/media, Systems, QA or shared coordination file was changed by Sound Design. No PR was created, no merge was performed and no deployment was made.
