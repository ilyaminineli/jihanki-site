## Optional interaction sound layer — 24 December 2026

- **Repository / locked branch:** `ilyaminineli/jihanki-site` / `game-design` only.
- **Starting HEAD:** `4910614e05e8b5b711f71e013e8931f7724a406d`.
- **Scope:** optional interaction cue dispatch in the existing cabinet host/shared audio owner, declarative cue contract, regression assertions and Sound documentation.
- **New accepted-action mappings:**
  - 003 / `memoryResonance`: first accepted confirmation of `uno-misaki-two-views` only.
  - 007 / `electricalHum`: accepted `cooling-switch` action only when the resulting `cooling-relay-on` flag is true.
  - 008 / `metallicBellCluster`: first accepted confirmation of `uno-misaki-field-to-work` only.
- **Exactly-once boundary:** connection actions returning `alreadyConnected: true` do not dispatch again. Rejected actions and relay-off transitions remain silent.
- **Audio architecture:** Systems remains audio-agnostic. The cabinet host calls the existing `JIHANKI_AUDIO` owner. `hasCue()` prevents playback until an optional file is registered; global machine mute continues to apply. No new player, loop, mute preference, control, clue or progression gate.
- **Existing sounds:** button, coin, ticket, takeOff, pickupClose and HOME are unchanged. The canonical `sound-12` bicycle-bell record is not layered with generated audio.
- **Asset limitation:** the three target files are not yet present in the media manifest or shared audio cue map. Generation prompts and target paths are documented in `data/game-soundscape.json` and the Sound Design document. The OpenAI Sound-generation endpoint was not exposed as a callable tool in this session; no audio rendering or audible playback is claimed.
- **Acceptance gate:** keep the uncoached Three Marks / Memory Weave evaluation unchanged. Generated assets require owner audition, media-manifest validation, browser/device playback, shared-mute and stop-latency checks before activation.
- **Verification status:** regression tests are added for optional cue registration and accepted-action gating; exact-head CI and real audible/device acceptance remain pending.
- **Changed paths:** `js/audio.js`, `js/game/cabinet-host.mjs`, `data/game-soundscape.json`, `docs/sound/CABINET_FORECOURT_SOUND_DESIGN.md`, `docs/agents/handoffs/sound-designer.md`, `tests/audio-session.test.mjs`, `tests/soundscape-handoff.test.mjs`.

---

## Current second-round Sound Designer continuation — 3 December 2026

> This entry supersedes older source-head and CI-status statements below wherever they conflict. Historical handoff entries remain as an audit trail.

- **Role / assignment:** Sound Designer; JH-SND-001 / JH-FTR-016. No role change.
- **Repository / locked branch:** `ilyaminineli/jihanki-site` / `game-design` only.
- **Starting HEAD inspected in this round:** `e366c43da23d3d004361e6af6e4280b073d0e0b7`.
- **Latest remote HEAD inspected before this Sound update:** `8f10453992ecb185cf247c508cba3b83eceb75eb`.
- **Mandatory research:** reviewed the second-round prompt; README; Machine Integration Contract; Archive Gameplay Execution Plan/Vision; Gameplay Direction; Development Milestones; Figma Concept Notes; Work Board; Feature Registry; relevant agent handoffs; QA report/playtest guide; owner-correction index and full JH-UI-001 brief.
- **Owner-correction scope:** JH-UI-001 reviewed; no item directly assigns a Sound-owned runtime correction. C1–C4 remain `IN_PROGRESS`; C5 remains `BLOCKED`. The original ledger was not edited.
- **Sound-owned paths:** `data/game-soundscape.json`, `docs/sound/CABINET_YARD_SOUND_DESIGN.md`, and `docs/agents/handoffs/sound-designer.md`.
- **Current finding:** Memory Weave's `sound-12` is an archive-only bicycle-bell record opened through the canonical archive player, not a machine cue. The finished `TUNNEL` soundtrack is not claimed to contain the bell.
- **Mute distinction:** global machine mute controls the ambient loop and machine one-shots/sequences; it does not mute/pause foreground archive audio/video. The record player has local, non-persistent volume/mute controls. Active archive media uses `JIHANKI_AUDIO.bindMedia()` to set the machine loop target to zero while it plays. The Soundscape JSON and design document now state this source-level distinction.
- **Memory Weave source count:** five connection endpoints remain distinct from the six game-wide source IDs (`photo-02` plus five thread endpoints); global `6 / 6` does not create a sixth Memory Weave endpoint.
- **Shared audio boundary:** `window.JIHANKI_AUDIO` remains the sole machine-audio owner; Systems remains audio-agnostic. No parallel player, loop, persistent mute preference, sound-12 cue, new control or sound-dependent clue was added.
- **Latest completed post-Sound CI:** QA baseline #489 / `47123727767` on Sound source commit `99b6b391eb0acdbe8a705a91625637eae610f103`: **133/133 passed**, including all four Sound-specific tests. Archive #1783 / `47123727759` on the same source commit: diagnostic full suite **133/133**, game-core **14/14**, media-manifest validation current (**341 assets**); generated offline-shell validation failed, so interface/archive-reference stages were skipped. Desktop/mobile Chromium job `144314301508` passed on two viewports with zero page errors and warnings. This is emulated-browser evidence, not physical-device or audible-output acceptance.
- **Manual acceptance remains open:** audible playback of `sound-12`; ambient suppression/recovery; global mute vs per-record mute; machine one-shot stop latency; shared mute persistence after reload; physical keyboard/touch/screen-reader; muted progression. No local checkout, local Node execution, local `git status` or audible audition is claimed.
- **Coordinator handoff:** Work Board's cue-count coordination note is stale because QA #487 passes the test; Feature Registry still lacks JH-FTR-016. Both are Integration-Coordinator-owned and were not edited by Sound.
- **Task state:** keep JH-SND-001 `owner-test-needed` pending actual audible browser/device and owner acceptance. No JH-UI-001 item was marked solved.
- **Commit record:** Sound audit/content commit `99b6b391eb0acdbe8a705a91625637eae610f103` (updates `data/game-soundscape.json`, this design document and this handoff); this follow-up commit records that SHA in the persistent handoff.

---

## Current live-branch continuation — 3 December 2026

> This entry supersedes older HEAD and CI-status statements below wherever they conflict. Historical handoff entries are retained as an audit trail.

- **Role:** Sound Designer.
- **Repository / locked branch:** `ilyaminineli/jihanki-site` / `game-design` only.
- **Base remote HEAD inspected:** `99e8e63d39f69bacb3163cfcf468314e62b6b332` (the branch tip at the start of this continuation).
- **Task / feature:** `JH-SND-001` / `JH-FTR-016`.
- **Allowed paths:** `data/game-soundscape.json`, `docs/sound/CABINET_YARD_SOUND_DESIGN.md`, `docs/agents/handoffs/sound-designer.md`.
- **Changed paths in this continuation:** `docs/sound/CABINET_YARD_SOUND_DESIGN.md` and this handoff only. The Soundscape JSON was audited and left unchanged because it already matches the shared runtime.
- **Visitor access path:** not player-facing for the new audit. Existing Memory Weave access is inside the existing JIHANKI CRT: its archive-record hotspot opens canonical `sound-12` in the existing archive viewer. There is no new control or player route.
- **Correction briefs:** read `docs/implementation/owner-correction-briefs/README.md` and the full `JH-UI-001_MACHINE_MODE_CRT_AND_CONTROL_INTEGRATION.md`. No individual correction directly changes Sound-owned files or cues. C1–C4 remain `IN_PROGRESS`; C5 remains `BLOCKED`. The original brief remains the only resolution ledger; Sound did not edit it.
- **Current Sound finding:** `sound-12` is the Uno-Misaki bicycle bell (“Ring”) archive record, not a machine SFX. The current Soundscape map and `js/audio.js` do not map or play it as a game cue. The interpretive `uno-misaki-field-to-work` connection explicitly does not establish that the bell is audible in the finished `TUNNEL` video. No claim was made about the video's actual soundtrack because it was not auditioned.
- **Shared audio:** `window.JIHANKI_AUDIO` remains the only audio owner; profiles and the shared mute preference are reused. Mute interrupts active one-shots and cancels pending sequence tails. No parallel engine, player, mute control, new cue or essential sound gate was added.
- **Current exact-head CI evidence:** QA baseline run `47031691852` reports 132 tests, 131 passed, 1 failed. All Sound-specific tests (subtests 125–128) passed; the failure is the Web/layout-owned stale `aria-pressed` assertion in `tests/cabinet-layout-reference.test.mjs:54`. Archive run `47031691754` has passing desktop/mobile Chromium QA but fails generated offline-shell validation (`scripts/build-service-worker-shell.mjs --check`); archive integrity was skipped after that failure, while the media-manifest check passed (341 assets). These failures are not Sound-owned.
- **Previous Sound CI evidence:** run `46919358894` passed 112 tests with 110 passed, 0 failed and 2 tracked TODO; the four Sound-specific subtests passed on that earlier source HEAD. This is not a fresh test run at the current branch head.
- **Local/physical verification:** no local checkout or `git status` was available; no local Node tests or actual browser/device audible playback were run in this continuation. Audio level, mute stop latency, reload preference and screen-reader audio acceptance remain open.
- **Coordinator-only records:** the Work Board's JH-SND-001 task row and the Feature Registry are Integration-Coordinator-owned. The Feature Registry currently has no JH-FTR-016 row and the Work Board still requests QA call-count coordination that is now covered by the latest QA job. Sound did not change either shared coordination file.
- **Current task status:** keep JH-SND-001 `owner-test-needed` until the owner performs actual audible browser/device acceptance. No JH-UI-001 correction was marked solved.
- **Next actions:** (1) maintain the shared-audio/source boundary; (2) complete the owner listening pass against the list in section 12 of the Sound Design document; (3) hand the stale registry/Work Board records to the Integration Coordinator; (4) do not add a new sound-led thread before the existing Three Marks and Memory Weave player evaluation.
- **Commit record:** based on `99e8e63d39f69bacb3163cfcf468314e62b6b332`; Sound audit/documentation commit: `3c1dac966ec41d71ca3a4fdb9790eb2f4bb4c3a1` (updates this handoff and `docs/sound/CABINET_YARD_SOUND_DESIGN.md`). This follow-up is a handoff metadata-only commit; its SHA is available in the `game-design` branch history.

---

## Current implementation reconciliation — 3 December 2026

> This snapshot supersedes older handoff passages below wherever they say only two CRT scenes exist, photo-02 is the only archive anchor, or the first archive-led connection thread remains unimplemented.

- Reviewed branch HEAD: 3bf9d7203d68b009e094d5cab5f69e799808533d (game-design).
- The active world has three in-CRT scenes: cabinet-yard, machine-interior / Return Channel, and memory-weave.
- Three Marks is implemented as a fictional mechanism investigation.
- Memory Weave is implemented as an archive-led Uno-Misaki investigation using photo-251, photo-206, daily-2026-07-25, sound-12 and tunnel.
- Two authored connections exist: uno-misaki-two-views (documentary) and uno-misaki-field-to-work (interpretive). Their evidence caveats are binding.
- The active engine gates confirmation on all canonical endpoint records being viewed; successful confirmation is idempotent, persists and creates a source-linked game Field Notebook entry. Focused tests cover prerequisites, persistence/export-import, provenance, repeated confirmation and old-save compatibility.
- Exact-head QA workflow 47025417854 and Archive/Browser workflow 47025417915 passed; the latter includes desktop/mobile Chromium and archive/reference validation.
- These automated results do not establish unfamiliar-player comprehension, physical-device ergonomics, actual screen-reader behaviour, or audible-playback acceptance.

**Next project gate:** conduct an uncoached evaluation of Three Marks and Memory Weave, then correct only demonstrated friction. Follow docs/ARCHIVE_DRIVEN_GAMEPLAY_EXECUTION_PLAN.md and current owner-correction briefs. Do not add another archive cluster or room before this gate.

**Sound Designer:** keep JIHANKI_AUDIO as the sole audio owner. The Uno-Misaki bicycle-bell recording is a source record; do not claim that it is audible in the TUNNEL video. No essential sound clue or parallel mixer.

# Sound Designer — Current Role Handoff

**Role:** Sound Designer  
**Status:** **READY WITH KNOWN LIMITATIONS** — cue/event mapping is aligned; Web's active-mute interruption is implemented and automated-QA-covered; real-browser audible playback, mix and physical-device acceptance remain outstanding.  
**Repository:** `ilyaminineli/jihanki-site`  
**Locked working branch:** `game-design` only  
**Task / Feature:** `JH-SND-001` / `JH-FTR-016`  
**Earlier final-round starting HEAD:** `8173f1ae52598a0f1f455703a47a8500a699129d`  
**Latest shared HEAD audited for final stabilization before this handoff refresh:** `782651c44bf4f6095be07f9f6d9bb3ea78ea31fe`  
**Latest Sound documentation commit:** `782651c44bf4f6095be07f9f6d9bb3ea78ea31fe`

**Sound commits in this role's contribution:**

- `0eda845286b255b5f7c38c7bdc7cc29168cf9f28` — map accepted machine-operated cue.
- `9a44601dbe87ef79fdb131be41d7e90dd236ff04` — reconcile sound design and machine-owned HOME.
- `f7e7627c0d9c417e08c6ee2a7a1703a8aafe3aeb` — refresh Sound Designer handoff.
- `9803169835023dcfcb0d45b5c80d9bbf8f410c8a` — align cue map to Systems engine event contract.
- `f94573e0fbd9e418b70e0ec779aeb7418aac5f1b` — document exact event contract and current audio verification.
- `5c77eecbcda846237542fec54ec687666ef140a7` — refresh earlier QA evidence in the sound-design document.
- `a070433ed30fe1fe15f87c7e4b5f48e8be8221dd` — final-round source/event-contract and QA evidence refresh in the sound-design document.
- `d9d6b142dd07ae7e5867fac4ebdde93a390e462f` — final integrated QA/archive validation evidence refresh in the sound-design document.
- `4fa3bd1d71a249f0daf0cd1a4fa01bb36036e895` — prior current-branch source audit and QA call-count evidence.
- `9b1b3e6d7e0ff09e2514325f9fb3be515fc16671` — align declarative soundscape mute contract with Web's active one-shot cancellation.
- `fc916a05d27c7b167ed740b8a8627a3d78f8cecb` — refresh current sound-design evidence and handoff.
- `fd011dfdb6802946bc4b575d4d8a04736ca5ef25` — record final stabilization source audit and exact QA #317 / archive #1588 evidence in the Sound design document.
- `782651c44bf4f6095be07f9f6d9bb3ea78ea31fe` — keep the final stabilization section in document order.

The prior Sound evidence refresh commits are `a070433ed30fe1fe15f87c7e4b5f48e8be8221dd` and `d9d6b142dd07ae7e5867fac4ebdde93a390e462f`. This session's substantive Sound documentation refresh is commit `4fa3bd1d71a249f0daf0cd1a4fa01bb36036e895`, based on inspected shared HEAD `18b4505d1a7827d877b76fb4380a4a60fa49dfe2`. Its exact-HEAD QA run #181 and archive run #1421 both succeeded; this follow-up records that commit in the persistent handoff.

**Pull-request context:** PR #18 remains closed and unmerged, based on `main` and not the locked `game-design` head. No PR was created, merged or deployed by Sound Design.

## 1. Owned scope and architecture

Sound owns the soundscape definition and sound-design documentation:

- `data/game-soundscape.json`
- `docs/sound/CABINET_YARD_SOUND_DESIGN.md`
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
- **Profiles:** Cabinet Yard uses `idle`; Return Channel uses `service`; Pocket, Notebook and Save/Status use `collection`; archive categories and records reuse `browsing` and `reading`. No profile creates a second loop or an entry sting.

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

The optional `eli-texture-road-crickets` candidate remains disabled. The archive identifies a roadside recording but does not establish the precise road or prove that it belongs to Cabinet Yard. Do not describe it as documentary sound from that particular site. It must not be enabled until it has been auditioned and a scene-scoped player can stop promptly under the shared mute control.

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
- Sound-owned paths: `data/game-soundscape.json`, `docs/sound/CABINET_YARD_SOUND_DESIGN.md`, and this handoff. The JSON cue map remains unchanged at blob `c750fe7072e0bcf9db8339cdc6c92adc950d4f48` because its event/source/profile bindings match the inspected implementation.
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
- Scene profiles remain Yard `idle`, Return Channel `service`, Pocket/Notebook/Save-Status `collection`, archive browsing `browsing` and record reading `reading`. No new loop, random ambience or transition sting was added.
- All sound-map source IDs resolve to archive records and their media-manifest paths. `eli-texture-road-crickets` remains disabled because its metadata does not establish this exact Yard as the recording location.
- Shared mute still uses the original loop and preference. The previously observed one-shot tail issue is now fixed in Web-owned `js/audio.js`: active one-shots are tracked, paused and rewound on mute, and the queued sequence is invalidated so it cannot resume after unmute.

### P0 / P1 / P2 and verification boundaries

- **P0:** none identified within Sound-owned files or source integration.
- **P1:** no source-level blocker identified, but audible playback and mute behaviour have not been demonstrated in a real browser/device. Sound is therefore not classified as fully browser-verified.
- **P2:** no unresolved Sound-owned source issue is identified in the current cue map or mute contract. The previously identified one-shot tail/sequence-resume issue has been addressed by the Web Developer and is covered by QA's mute-interruption regression. Physical audible stop latency and preference persistence remain unverified.
- Not performed: real-browser audio playback/mix audition; physical-device mute persistence/tail; touch or screen-reader audio session; desktop/mobile visual check; unfamiliar-player 5–10-minute playtest; local test execution.

The role status remains **READY WITH KNOWN LIMITATIONS**. This is not overall game readiness, owner acceptance or release sign-off.

## 6A. Historical remote audit — 2 December 2026 (superseded by the latest continuation audit in §8)

- Locked branch: `game-design`; latest shared HEAD audited before this Sound update: `cd2e6181acff5c8f6e43e7d066e5469420645253`. Since the previous Sound snapshot, Game Design refreshed its design handoff; Web added a named accessible group for the game-action bank, bumped the shell cache, refreshed the owner-brief evidence and updated its role handoff; QA added the action-bank group-semantics assertion. These commits were preserved. They do not change Sound-owned files, audio runtime, cabinet host or Systems event source.
- Current source blobs before the Sound update: map `c750fe7072e0bcf9db8339cdc6c92adc950d4f48`; `js/audio.js` `221db3edfc26470dbb3867306f4fad61c178c913`; cabinet host `cdaa7711cda9823be190cf87ac5618d3b86155db`; Systems engine `212ad896940e38cb334676ff1744fcd85b8f8c7d`; QA soundscape test `8b7b73e00e3af329a2b06cbdbddd044bf3fdb537`.
- Exact-HEAD QA run **#189 / ID `46749018588`**: **90 passed, 0 failed, 0 skipped, 0 TODO**. The focused host test verifies one shared `button` cue after accepted flagged `operate`, no cue for rejected, accepted-unflagged or flagged non-operate actions, and action-before-cue ordering. The new accessible action-bank group assertion also passes.
- Exact-HEAD archive run **#1429 / ID `46749018660`**: success; JavaScript syntax, game/state validation, interface/shell checks, archive integrity and media-manifest stages passed (361 runtime archive records, 341 assets).
- The Work Board's JH-SND-001 status remains `owner-test-needed`, which is correct until browser/device listening occurs. Its details still say to coordinate QA's call-count test; the Feature Registry still says that call-count test remains pending. The JH-QA-003 row also has stale run IDs and asks to add the test that now exists. These are Integration-Coordinator/QA-owned tracking records; Sound did not edit them.
- JH-UI-001 was re-read in full. C1–C4 remain `IN_PROGRESS`, C5 remains `BLOCKED`; the new accessible-group source assertion does not solve visual, keyboard, touch or screen-reader acceptance. No correction item directly changes Sound's cue map.
- Repository search returned no open PR. PR #18 remains closed, unmerged and draft on another head branch; no PR/merge/deployment action is authorised or taken.
- No local repository checkout is available in this role session. No local `git status`, local Node test, browser/device session, screen-reader test or audible playback audition is claimed.

### Historical source-observed mute limitation — superseded by the Web fix

At the earlier `18b4505d` source snapshot, the shared `toggleMute()` preference muted the ambient loop and blocked new cues but did not stop active one-shots. This finding is retained here as historical context only; the Web implementation has since been updated. See §8 for the current source and QA evidence.

**Historical Web-owned recommendation — now implemented:** retain references to active one-shots and the current sequence; when shared mute is enabled, stop active one-shots and invalidate the remaining sequence. The implementation preserves the one original `JIHANKI_AUDIO` owner, API and `jihanki.audio.muted.v1` preference. No game-only player, audio context, mute UI or preference was added.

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
- Sound-owned paths only: `data/game-soundscape.json`, `docs/sound/CABINET_YARD_SOUND_DESIGN.md`, `docs/agents/handoffs/sound-designer.md`.
- Visitor access path: **not player-facing**. The JSON is declarative cue/source/profile metadata and is not loaded as a runtime controller. No player-facing button, DOM selector, handler, label, coordinate or visual affordance was added or changed. There are no state-dependent visibility/disabled rules owned by Sound.
- The shared owner remains `window.JIHANKI_AUDIO` in Web-owned `js/audio.js`; do not edit that module or the Web host under this task's current allowed paths.
- JH-UI-001 review: no correction item directly changes the Sound-owned map. C1–C4 remain `IN_PROGRESS`; C5 remains `BLOCKED`. C5 is the cross-agent integrated acceptance gate and includes audio continuity/mute checks, not a separate Sound runtime assignment.

## 7. Next actions and handoff

**Web Developer**

- Preserve the one `JIHANKI_AUDIO` owner, accepted-result cue dispatch, single HOME cue after accepted machine-owned exit, and distinct game/archive pickup sequences.
- Do not add a second `machine-operated` event-subscription listener for this mapping.
- The previously recommended mute-tail fix is now implemented in the shared Web-owned `js/audio.js`: active one-shots stop/rewind and the queued sequence is invalidated on mute. Preserve the existing owner/API/preference; no additional Sound or Web runtime change is requested by this handoff.

**Systems Engineer**

- Keep the engine audio-agnostic. The existing `object-collected` and `machine-operated` public event vocabulary is sufficient; no Systems code change is needed for current cue integration.

**QA Engineer**

- The current QA report records QA #235 (94/94) and archive validator #1478 (all stages passed). The mute interruption regression covers active `sfx`/event cues and cancellation of the remaining pickup sequence across unmute. Keep browser/device/audio audition as a separate outstanding acceptance step.
- In browser testing verify first/repeat Carbon Slip pickup, cooling-switch feedback, selector/COIN/archive dispense cues, HOME/Escape, shared mute persistence and sound-off progression. Observe what happens when mute is enabled during an active one-shot and during the pickup sequence.

**Game Designer**

- Preserve sound-source provenance. Do not enable roadside cricket audio as Yard ambience without an audition and a scene-scoped, shared-mute-safe player.

**Integration Coordinator**

- Refresh JH-SND-001 / JH-FTR-016 Work Board and Feature Registry evidence to the current QA #235 / archive #1478 records, and note the implemented shared-mute interruption regression. Keep the task `owner-test-needed` until browser/device audible playback and owner acceptance are complete. These coordinator-owned files were not edited by Sound.
- Keep the owner-correction index aligned with the full JH-UI-001 item ledger. C1–C4 remain IN_PROGRESS; C5 remains BLOCKED pending integrated browser/device acceptance.

**Project owner — first listening checks**

- Follow the entry instructions in `docs/qa/CABINET_YARD_PLAYTEST_GUIDE.md`; use an explicit pointer gesture before evaluating ambient playback.
- Listen for one physical selector activation cue, first Carbon Slip pickup sequence, cooling-switch operation cue, and accepted HOME return. Toggle shared mute while idle and during an active one-shot/sequence; source and QA harness now expect prompt stop/rewind and permanent cancellation of the remaining sequence. Verify the audible result, mute persistence after reload and that muted/blocked sound never removes written clues or prevents progress.
- Owner playtest is not yet completed by this role.

No runtime, CSS, game-world/quest, archive/media, Systems, QA or shared coordination file was changed by Sound Design. No PR was created, no merge was performed and no deployment was made.

## 8. Previous continuation audit — 2 December 2026 (superseded by the final stabilization audit in §9)

**Assigned role:** Sound Designer. **Task / Feature:** `JH-SND-001` / `JH-FTR-016`.  
**Locked branch:** `game-design` only. The branch was verified before writing; the starting remote SHA available at the start of this continuation was `d1cb1a24a81ca5740bec7540a4203d97d23e70ea`.  
**Sound commits pushed to `game-design` in this continuation:**

- `9b1b3e6d7e0ff09e2514325f9fb3be515fc16671` — updated `data/game-soundscape.json` to describe the implemented active-mute interruption, keeping all cue/source/profile mappings unchanged.
- `fc916a05d27c7b167ed740b8a8627a3d78f8cecb` — refreshed `docs/sound/CABINET_YARD_SOUND_DESIGN.md` with current runtime source, QA evidence, and acceptance boundaries.
- This handoff is being refreshed as the next Sound-owned commit on the same branch.

### Current source audit

- `js/audio.js` blob `af93927f996321de5353d18da882858e0db4ed79` (Web-owned, read-only): tracks `activeOneShots`; on mute transition increments `eventSequenceGeneration`; stops/rewinds active one-shots; each sequence checks its captured generation.
- `js/game/cabinet-host.mjs` blob `9c87754ba2ca3f71ed0202e286e8186414630bf9` (Web-owned, read-only): existing accepted-result cue dispatch remains unchanged.
- `tests/soundscape-handoff.test.mjs` blob `875a0eaf68305fa0cfe7ca013f9544fc83bb359c` (QA-owned, read-only): contains the active-mute test for stopping/rewinding one-shots and preventing a pickup sequence from resuming after unmute.
- `data/game-soundscape.json` was updated from blob `78db598889a790ade5e482a60bf3ee1fdf3b820e` to `c5c6d7a18c5df4e93b59db55256b0d483feb08e9`; only `accessibility.currentMuteLimitation` wording and the third `runtimeIntegration.actualLimitations` entry were changed.

### Automated verification

The latest evidence recorded in the current QA report is QA baseline **#235 / Actions ID `46756085490`**, tested HEAD `837f9c345a8da82506d0d384e3981a220bbf6586`: **94 passed, 0 failed, 0 skipped, 0 TODO**. The associated archive/reference validator **#1478 / Actions ID `46756085423`** succeeded on the same tested HEAD (361 runtime records; 341 media-manifest assets). These are existing CI results recorded by QA, not a claim that the two Sound documentation/data commits above have themselves completed a fresh CI run.

No local checkout or `git status` was available. No local Node test, real-browser audio playback, mute-persistence test, mobile-device test or screen-reader session was performed by Sound in this continuation. Do not infer audible playback or physical stop latency from the VM/harness test.

### Owner corrections, boundaries and next action

- Read `docs/implementation/owner-correction-briefs/README.md` and the full `JH-UI-001_MACHINE_MODE_CRT_AND_CONTROL_INTEGRATION.md` brief. No correction item directly changes the Sound-owned cue map. C1–C4 remain `IN_PROGRESS`; C5 remains `BLOCKED` pending integrated browser/device acceptance. No owner-correction status was changed.
- Sound-owned paths remain `data/game-soundscape.json`, `docs/sound/CABINET_YARD_SOUND_DESIGN.md` and this handoff. QA reports/tests, Web runtime/host, Systems engine, Work Board and Feature Registry were read-only.
- Visitor access path: **not player-facing**; the soundscape JSON is declarative metadata and is not runtime-loaded. No control, DOM selector, label, handler, coordinate or responsive rule was created or changed.
- One audio owner remains `window.JIHANKI_AUDIO` in `js/audio.js`; the original shared mute key remains `jihanki.audio.muted.v1`. No duplicate loop/player/context/control/preference was introduced.
- Keep `eli-texture-road-crickets` disabled; its source record does not establish the Cabinet Yard as the recording location.
- Keep `JH-SND-001` at `owner-test-needed` until real-browser/device listening and owner acceptance are recorded. Next step: conduct the QA guide's listening pass for selectors, Carbon Slip pickup, cooling-switch, archive dispense, HOME, mute persistence and in-progress one-shot interruption.

## 9. Final coordinated implementation round — Sound stabilization (2 December 2026)

**Role:** Sound Designer only.  
**Registered task / feature:** `JH-SND-001` / `JH-FTR-016`.  
**Locked write branch:** `game-design` only.  
**Final-round starting source HEAD inspected:** `7586607f58885b04a1937909956f6dc2caea4fc0`.  
**Latest shared HEAD inspected before the Sound final-report update:** `9df67373bf95571cbcfc341716d8efa4b8def662` (Systems-only handoff commit beyond the tested source HEAD).  
**Sound final-report commit:** `fd011dfdb6802946bc4b575d4d8a04736ca5ef25`.  
**Sound document-order correction:** `782651c44bf4f6095be07f9f6d9bb3ea78ea31fe`.  
**Final-round handoff content commit:** `c617784dc0d650789451a2de675ef487d4c1d59b` (the current handoff file is this commit's resulting update).

### 1. Final source audit

The source-tested integrated snapshot is `7586607f58885b04a1937909956f6dc2caea4fc0`. Comparing that SHA to the latest shared tip before the Sound report found one Systems-owned handoff-only commit. The Sound report and heading correction then changed only `docs/sound/CABINET_YARD_SOUND_DESIGN.md`. No Web runtime, machine controller, Systems engine, game content, archive data, service-worker, QA test or media file changed after the tested source snapshot.

Current source blobs inspected on `game-design`:

- `data/game-soundscape.json`: `c5c6d7a18c5df4e93b59db55256b0d483feb08e9`.
- `js/audio.js`: `af93927f996321de5353d18da882858e0db4ed79` (Web-owned; read-only).
- `js/game/cabinet-host.mjs`: `9c87754ba2ca3f71ed0202e286e8186414630bf9` (Web-owned; read-only).
- `js/machine.js`: `b15265d4c9c7a8c7d4e3aec78b1bb204d9f097af` (machine-owned; read-only).
- `data/archive.js`: `d0310e43805a1db216a9021ea634aea7b33e9f28`.
- `data/media-manifest.json`: `6b0f7660d48de0aaeea0123fd20d7cacafa43577`.
- `tests/soundscape-handoff.test.mjs`: `875a0eaf68305fa0cfe7ca013f9544fc83bb359c` (QA-owned; read-only).

### 2. Final cue, source and profile reconciliation

The declarative map is version 1 and is not runtime-loaded. The active application calls the shared audio API directly.

- One audio owner remains `window.JIHANKI_AUDIO` in `js/audio.js`. The existing ambient loop starts after the original document's first pointer gesture; no game-only start screen, loop or player exists.
- The original shared mute preference remains `jihanki.audio.muted.v1`; no second mute control or preference was introduced by Sound.
- The API cue keys used by the map exist in the shared module: `button`, `home`, `coinDrop`, `ticket`, `takeOff` and `pickupClose`. Existing profiles remain `idle`, `browsing`, `reading`, `dispensing`, `service`, `collection` and `anomaly`.
- Yard uses `idle`; Return Channel uses `service`; Pocket, Notebook and Save / Status use `collection`; archive browsing and record viewing use `browsing` and `reading`. No second ambient loop or scene-entry sting is required.
- The eight original archive selectors emit one `button` cue on explicit activation. COIN emits `coinDrop` only after accepted archive credit. Successful archive purchase retains `ticket → takeOff → pickupClose`.
- The first accepted Carbon Slip pickup emits physical `button` feedback followed by `takeOff → pickupClose`. Repeated pickup, rejected collection, pending archive purchase and maintenance arbitration do not replay it or mutate archive receipts/credits/stock/collection.
- An accepted flagged `operate` hotspot (currently `cooling-switch`) emits one `button` cue after accepted `performHotspot()`; rejected, unflagged and non-`operate` actions are silent. The host uses the accepted command result directly; no duplicate engine-subscription listener is used.
- Accepted physical HOME exit emits one `home` cue and switches to `idle`; BACK TO TRACE remains the separate in-mode archive return.
- The Listen interactions record `sound-heard` and show written responses. They do not prove that audio was audible, and no essential clue/progression depends on hearing.
- All five map source IDs resolve in `data/archive.js`, and each source path is present in `data/media-manifest.json`: `jihanki-sfx-coin-drop`, `jihanki-sfx-obtain-ticket`, `jihanki-sfx-take-off`, `jihanki-sfx-pickup-close` and `eli-texture-road-crickets`. The generic button/home/loop media paths are present as well. No original sound recording or provenance metadata was edited.
- `eli-texture-road-crickets` remains disabled. Its source says roadside, not Cabinet Yard; do not attribute it to that exact location or enable it without an audition and a scene-scoped player that obeys the shared mute.

### 3. Shared mute stabilization

The previously identified one-shot mute-tail issue is fixed in Web-owned `js/audio.js`. It tracks active one-shot instances; on the transition into muted state, it increments the event-sequence generation, pauses and rewinds active one-shots, and invalidates the remainder of an interrupted `eventSequence()`. Unmuting does not resume a sequence cancelled by the mute transition. The original audio owner, API and preference remain unchanged.

### 4. Exact final CI evidence

On source HEAD `7586607f58885b04a1937909956f6dc2caea4fc0`:

- **QA baseline #317 / Actions ID `46919358894`** completed successfully on Node.js 22: `node --test tests/*.test.mjs`; **112 tests, 110 passed, 0 failed, 0 skipped, 2 tracked TODO**.
- All four Sound-focused subtests passed:
  1. Soundscape references existing shared audio APIs and archive sources.
  2. Shared machine audio exposes the declared APIs, profiles and cue keys.
  3. Shared mute stops active one-shots and permanently cancels a queued pickup sequence.
  4. Cabinet host emits exactly one button cue only for accepted flagged `operate` hotspots.
- The two TODOs concern Web-owned ArrowLeft/ArrowRight hotspot-focus cycling and a legacy factory-API assertion against the retired `js/game/app.mjs` harness. The Systems final handoff explains that the active `index.html` host does call `JIHANKI_GAME_ENGINE.create()`; QA/Coordinator should reconcile the outdated harness assertion. Sound did not edit or waive either TODO.
- **Archive/reference workflow #1588 / Actions ID `46919358872`** ran on the same HEAD. Game validation and game-core tests passed **14/14**; syntax, sitemap/SEO and interface validation passed. Archive integrity failed with `Media checksum mismatch: media/video/README.txt`; media-manifest validation was skipped. This is outside Sound ownership.
- The desktop/mobile Chromium job in workflow #1588 failed on the known serious Pocket details `FICTIONAL` label color-contrast finding at both emulated viewports (**4.49:1**, below **4.5:1**). Web owns this CSS correction; this is not an audio failure. Desktop/mobile Chromium emulation is not physical-device acceptance.

The QA/Archive evidence above applies to source HEAD `7586607...`. After it, the shared branch contains one Systems handoff-only commit and Sound documentation commits only; no audio runtime or QA test source changed. No claim is made that the final Sound documentation commits themselves completed a fresh CI run.

### 5. Final status, open acceptance and owner test

**Sound contribution status: READY WITH KNOWN LIMITATIONS.**

- **P0:** none identified within Sound-owned data, documentation or inspected source integration.
- **P1:** no Sound-owned code blocker is identified. Real-browser audible playback, mix level, browser activation restrictions, mute preference persistence and audible stop latency remain unverified and require the owner’s listening pass; this is an acceptance gap, not a newly discovered source defect.
- **P2:** no further Sound change is justified during the feature freeze. Keep the optional roadside recording disabled.
- **Implemented and source/automated verified:** single shared audio owner, pointer-gesture activation, cue/profile mapping, Systems event vocabulary, source IDs and media-manifest paths, accepted/rejected hotspot cue dispatch, and active-one-shot/queued-sequence cancellation on mute.
- **Not performed by Sound:** no local checkout or `git status`; no local Node test; no real-browser audible-playback session; no physical-device playback or mute-persistence test; no screen-reader audio-session test; no unfamiliar-player listening/playtest.
- **Owner-correction review:** re-read the owner-correction index and the complete JH-UI-001 brief. No item directly assigns a Sound-owned correction. C1–C4 remain `IN_PROGRESS`; C5 remains `BLOCKED`. No owner-correction ledger status was changed.
- **Coordinator reconciliation:** the Work Board’s JH-SND-001 detail still asks to assess a one-shot mute tail and coordinate the cue-count test; Feature Registry JH-FTR-016 still says the accepted/rejected/unflagged/non-operate cue test is pending. QA #317 confirms the mute and cue-count tests pass. These central records are Integration-Coordinator-owned and were not edited by Sound. Keep JH-SND-001 `owner-test-needed` until real-browser/device listening and owner acceptance are recorded.
- **Owner listening order:** make one explicit pointer gesture before judging the ambient loop; audition one selector cue, accepted COIN, first Carbon Slip pickup, accepted cooling-switch operation, archive receipt sequence and accepted HOME return; toggle shared mute while idle and during an active one-shot/pickup sequence; reload to confirm mute preference persistence; repeat the written Listen clue/progression while muted. Do not clear all local storage.
- **PR/release:** PR #20 remains `main → game-design` cleanup context, not an integration target. No PR was created, merged or deployed.

## 10. Field-recording provenance update — 2 December 2026

A new owner-supplied four-page commentary, _Комментарии к звуковым сэмплам проекта — запись 130_, was applied to the audio archive.

**Changed paths**

- `data/archive.js` — corrected bicycle-bell naming; reclassified the festival, vending-machine, shrine-route, weather, remembrance and probable Saiko-village sources; retained uncertainty in descriptions and metadata; linked paired cuts/isolated versions.
- `js/soundscape.js` — extended the existing AIR, MACHINE, VOICES and TONES group allowlists so the reclassified recordings remain discoverable in Sound Lab. The Nagasaki remembrance siren is in a separate group outside automatic field mixes.
- `docs/sound/RECORDING_PROVENANCE.md` — full source-context and listening-note register.
- `docs/README.md` — documentation index link.

**Important corrections**

- Gara gara and voice is a probable festival recording, not an Uno-Misaki Tunnel recording.
- Uno-Misaki motobell files are bicycle bells, not motorbike bells.
- Three bird/crow/people/dialogue recordings are tentatively associated with an unidentified Shinto shrine on the route from the Lake Saiko settlement to Kawaguchiko, not Aokigahara.
- Rain/wind provenance was revised without overclaiming: Lake Saiko first hanabi is a possible rain source; wind location is unconfirmed. Ame 1/2 may be from the Fujisan Dragon Tower outing.
- Bird 1 and Shika animal identifications remain uncertain. The Shika display spelling is retained.
- The two Alarm files are versions of the Nagasaki remembrance siren. The speaker's exact recording date remains unconfirmed, even though official 2026 references confirm Hiroshima on 6 August / 08:15 and Nagasaki on 9 August / 11:02.
- The speaker's proposed level lifts for birds-and-dialogue, Aokigahara cricket, long cricket and Ame 2 are recorded as master notes only. No audio media was re-encoded or gain-adjusted; audition and peak/headroom review remain necessary.

**Boundary**

- `data/game-soundscape.json`, `js/audio.js`, the cabinet host, machine runtime, game scenes and QA tests were not changed. These archive field recordings were not introduced into Cabinet Yard cues.
- The existing shared audio owner, mute preference and game cue mappings remain unchanged.
- No local browser/audio audition or physical-device listening was performed in this content pass. No PR, merge or deployment was made.

The complete provenance and confidence notes are in `docs/sound/RECORDING_PROVENANCE.md`.

## 11. Exact-head validation and cross-role reconciliation — 2 December 2026

**Source/code head tested:** `086ab0079c195d8de9696176b446796c34f60c50`  
**Archive and Chromium workflow:** `46926621541` (GitHub Actions)  
**Browser-state/archive regression workflow:** `46926621538` (passed)

**Passing stages**

- JavaScript syntax check.
- Public sitemap generation/validation.
- SEO metadata and public-route validation.
- Cabinet Yard world/game-core checks.
- Full regression suite: **112 tests, 111 passed, 0 failed, 1 tracked TODO**.
- Interface hierarchy and shell geometry validation.
- Browser-state/archive regression workflow `46926621538` passed.
- Sound-specific subtests in the full suite: existing shared audio APIs/archive sources, shared machine audio profiles/cue keys, mute cancellation of active one-shots/queued pickup, and exactly-once button cue for accepted flagged operate hotspots all passed.

**Failing stages**

- Archive/reference integrity: the validator still asserts seven superseded location pairs. It expects the three shrine-route recordings plus Rain and Wind to be Aokigahara recordings, and expects Gara gara and voice plus Opening a can to be Uno-Misaki Tunnel recordings. Those assertions contradict the new owner-supplied commentary and corrected `data/archive.js` metadata. The same job reports the existing `media/video/README.txt` checksum mismatch; no media binaries or manifest entries were changed in this task.
- Desktop/mobile Chromium QA: axe reports one serious color-contrast issue in the Pocket Details dialog at both desktop and mobile viewports. This is the previously known Web-owned dialog-contrast issue, not an audio regression.

**Cross-role items left unchanged**

- `js/relationships.js` still labels three shrine-route recordings and the revised Rain/Wind sources as Aokigahara field recordings in the project and dated-diary relation maps; it also labels Gara gara and voice / Opening a can as Uno-Misaki recordings.
- `data/documents.json` retains those IDs in the Aokigahara / 24 July and Uno-Misaki / 25 July record lists. The project dossier references may still be valid as project source material; the dated/location implications require review.
- `scripts/validate-archive.mjs` contains the stale hard-coded `soundLocationChecks` around lines 1546–1559. These source-location expectations need QA/Coordinator reconciliation. Do not reintroduce false `metadata.locations` to make the old validator pass.

The archive corrections are committed; cross-role relationship/validator reconciliation remains a blocker to an all-green archive workflow. No PR, merge or deployment was performed.
