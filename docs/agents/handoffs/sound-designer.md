# Sound Designer — Current Role Handoff

**Role:** Sound Designer  
**Status:** **READY WITH KNOWN LIMITATIONS** — source cue map, Systems event vocabulary and sound documentation are reconciled; real-browser audible playback and mute verification remain outstanding.  
**Repository:** `ilyaminineli/jihanki-site`  
**Locked working branch:** `game-design` only  
**Task / Feature:** `JH-SND-001` / `JH-FTR-016`  
**Resume-session branch HEAD:** `5488d869dfc4f49c1e05788f5860d957f2ebd55d`  
**Latest shared HEAD inspected before this handoff update:** `5c77eecbcda846237542fec54ec687666ef140a7`

**Sound commits in this role's contribution:**

- `0eda845286b255b5f7c38c7bdc7cc29168cf9f28` — map accepted machine-operated cue.
- `9a44601dbe87ef79fdb131be41d7e90dd236ff04` — reconcile sound design and machine-owned HOME.
- `f7e7627c0d9c417e08c6ee2a7a1703a8aafe3aeb` — refresh Sound Designer handoff.
- `9803169835023dcfcb0d45b5c80d9bbf8f410c8a` — align cue map to Systems engine event contract.
- `f94573e0fbd9e418b70e0ec779aeb7418aac5f1b` — document exact event contract and current audio verification.
- `5c77eecbcda846237542fec54ec687666ef140a7` — refresh current QA evidence in the sound-design document.

This handoff refresh is committed directly after the inspected `game-design` HEAD above. Its resulting commit SHA is recorded by the repository after this update.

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

Reviewed the owner-correction index and the full `JH-UI-001_MACHINE_MODE_CRT_AND_CONTROL_INTEGRATION.md` brief.

- No correction item directly changes the soundscape event map.
- The current ledger records C1, C2, C3 and C4 as **IN_PROGRESS** and C5 as **BLOCKED**. C1's HOME authority is followed in the cue map and sound documentation. C5 remains blocked until integrated audio, persistence and responsive behaviour is accepted against a tested SHA with browser/device evidence.
- The Game Designer corrected both authored world orientation strings so physical HOME exits to ordinary JIHANKI home. `channel-return` remains the in-world Return Channel → Forecourt transition; BACK TO TRACE remains archive-view restoration.
- The Integration Coordinator owns the Work Board and Feature Registry. Those shared files still need their JH-SND-001 / JH-FTR-016 status reconciled; Sound Design did not edit them.
- QA owns `tests/soundscape-handoff.test.mjs`, the QA report and playtest guide. Sound Design did not edit QA files.

## 6. Verification evidence and limitations

**Remote source inspection:** re-audited `game-design` through HEAD `5c77eecbcda846237542fec54ec687666ef140a7`. The current relevant source snapshot includes:

- `js/game/cabinet-host.mjs`: `cdaa7711cda9823be190cf87ac5618d3b86155db`
- `js/game-engine.js`: `212ad896940e38cb334676ff1744fcd85b8f8c7d`
- `data/game/world.json`: `4125ef335183374f6c1cb5618a4ca7d9d2efe307`
- `js/audio.js`: `221db3edfc26470dbb3867306f4fad61c178c913`
- `data/game-soundscape.json`: `c750fe7072e0bcf9db8339cdc6c92adc950d4f48`
- Systems integration event contract: `1613d9096451921ab1dd9b2f356934dde6f775cd`

**GitHub Actions at source HEAD `38698bc1e78be6f02122eb7f72fb795c706145aa`:**

- QA baseline run **46731377174** completed **success**: **89 passed, 0 failed, 0 skipped, 0 TODO**.
- Archive validation run **46731351125** completed **failure** because two documentation links outside Sound ownership are unresolved:
  - `docs/design/research/LIMINAL_ART_GAME_REFERENCE_STUDY.md:279` → `../implementation/owner-correction-briefs/README.md`
  - `docs/design/templates/ART_GAME_MECHANIC_DESIGN_TEMPLATE.md:71` → the same unresolved target.

The QA suite passed on that source snapshot. Archive/reference integrity failed; media-manifest validation was skipped. The latest `game-design` HEAD `5c77eecbcda846237542fec54ec687666ef140a7` adds only QA trigger/test and coordination-document changes after the tested source snapshot; no Sound runtime or event-map source changed.

**Not verified by Sound Design:**

- real-browser audible playback and mix balance;
- one-shot mute tail and mute persistence on physical browsers/devices;
- touch-device or screen-reader playback behaviour;
- desktop/mobile visual verification;
- unfamiliar-player 5–10-minute playtest.

The `js/audio.js` mute function mutes the loop and prevents new cues, but does not retain references to one-shot Audio objects already playing. A one-shot can finish its short tail after mute; during `eventSequence`, muting suppresses the next cue but cannot cancel the active one. Do not modify the core audio engine without a separate approved task/contract.

No local checkout or local `git status` was available. No local Node command was run by Sound Design.

## 7. Next actions and handoff

**Web Developer:** preserve the one shared audio owner, direct accepted-result cue calls, and one HOME cue only after accepted machine-owned mode exit. Do not add duplicate event-payload playback.

**Systems Engineer:** keep the game engine audio-agnostic. The exact `object-collected` and `machine-operated` event types are already sufficient; no Systems code change is required for the current cue integration.

**QA Engineer:** add explicit assertions for `object-collected` and `machine-operated` in the soundscape contract test where practical, and test one-call/no-call behaviour for accepted versus rejected pickup/operation. Perform real-browser audio activation, playback, shared mute and sound-off progression checks.

**Integration Coordinator:** reconcile JH-SND-001 and JH-FTR-016 in the Work Board and Feature Registry. Keep JH-UI-001-C5 blocked until integrated acceptance evidence exists.

No runtime, CSS, world/quest, archive/media, Systems engine, QA-owned test/report or shared coordination file was changed by this Sound Designer task. No PR, merge or deployment was performed.
