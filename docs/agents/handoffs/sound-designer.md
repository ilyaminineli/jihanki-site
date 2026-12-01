# Sound Designer — Current Role Handoff

**Role:** Sound Designer  
**Status:** **READY WITH KNOWN LIMITATIONS** — source cue mapping and Sound-owned documentation reconciled; audible browser/device verification remains outstanding.  
**Repository:** `ilyaminineli/jihanki-site`  
**Locked branch:** `game-design` only  
**Task / Feature:** `JH-SND-001` / `JH-FTR-016`  
**Original base HEAD at this task's first inspection:** `33c7c47083404e4d5de615c0000f1ce250e566f6`  
**Re-audited source base before Sound changes:** `005d6724c2e3d243a48192b6630d35d6ba3bc7c8`  
**Latest remote HEAD inspected before this handoff update:** `0bf2e29b47b76c0c041e39d56340004b035dce8e`  
**Sound commits created in this session:**  
- `0eda845286b255b5f7c38c7bdc7cc29168cf9f28` — `sound: map accepted machine-operated cue`
- `9a44601dbe87ef79fdb131be41d7e90dd236ff04` — `sound: reconcile cabinet forecourt audio handoff`

This handoff refresh is committed directly after the inspected HEAD above on `game-design`; its exact commit SHA is available in the branch history and in the session result.

**Pull-request context:** no open PR was present. PR #18 is closed, unmerged, based on `main`, and its head is `docs/art-game-direction-and-milestones`; it is not the locked `game-design` integration head. No PR was created or merged.

## 1. Responsibility and task scope

Own the JIHANKI game soundscape definition, source provenance and sound documentation; keep game audio on the original shared cabinet audio system. This task changes only:

- `data/game-soundscape.json`
- `docs/sound/CABINET_FORECOURT_SOUND_DESIGN.md`
- `docs/agents/handoffs/sound-designer.md`

Feature access for the data/documentation deliverables: **not player-facing**. Runtime audio is accessed only inside the canonical `index.html` machine application, through its existing cabinet controls and the in-CRT game mode. Do not introduce a second game page, audio player, event bus, audio loop or game-only mute control.

## 2. Current implementation and cue contract

**One application, one cabinet, one shared audio owner:** `js/audio.js` / `window.JIHANKI_AUDIO`. The soundscape JSON is declarative documentation and integration metadata; `index.html` does not load it as a runtime controller. The game engine remains audio-agnostic.

Current source-confirmed mappings:

- The original eight tall selectors retain VIDEO, PHOTO, UTAU, DOCS, MUSIC, SOUND, NOTES and PERFORMANCE archive navigation. Each explicit activation uses one shared `button` cue.
- COIN plays `coinDrop` only after the machine accepts its archive-credit transition. It is not game currency.
- Successful archive dispense remains `ticket → takeOff → pickupClose`; it is separate from game inventory.
- First accepted Carbon Slip pickup from the Forecourt pickup tray uses the physical `button` cue followed by `takeOff → pickupClose`. Repeated pickup does not replay the collection sequence. Return Channel MEMORY / PICK UP opens Pocket with the button cue only.
- **Accepted machine operation:** `js/game/cabinet-host.mjs` calls `engine.performAction(spotId)`; only after acceptance, and only for an authored hotspot where `spot.action === "operate"` and `spot.flagId` is truthy, it calls `JIHANKI_AUDIO.sfx("button")` exactly once. Rejected, unflagged and non-operate actions are silent. This is a direct accepted-action-result binding; the engine subscription payload is not used for sound. Do not add a duplicate event listener.
- **HOME / Escape:** the host delegates to `JIHANKI_MACHINE.exitGameMode()`. Only an accepted mode exit emits one `home` cue and selects `idle`; the machine renders normal JIHANKI home and the game save is preserved. Rejected exits do not sound. BACK TO TRACE remains a separate in-mode return.
- Scene/panel changes reuse existing `idle`, `service` and `collection` profiles. They do not create or restart a second loop.
- Shared mute preference remains `jihanki.audio.muted.v1`, using the existing machine sound setting / keyboard shortcut. Audio is optional; no clue, action or progression depends on hearing it.

The optional `eli-texture-road-crickets` candidate remains disabled. Its archive description does not identify the exact road or prove it belongs to Cabinet Forecourt; do not present it as documentary sound from that specific location. Do not use the randomized Sound Lab field mix as deterministic game ambience or puzzle signal. Written Listen feedback remains sufficient and does not start another recording.

## 3. Owner-correction and source reconciliation

Reviewed `docs/implementation/owner-correction-briefs/README.md` and the full `JH-UI-001_MACHINE_MODE_CRT_AND_CONTROL_INTEGRATION.md` brief before this task.

- No correction item directly changes the soundscape cue map.
- `JH-UI-001-C1` — HOME lifecycle — has a committed Web source correction and regression assertions; the latest brief records it as **IN_PROGRESS**, not SOLVED, because tests have not been executed and browser/device verification is pending. Sound documentation now describes the machine-owned HOME exit and does not reintroduce Forecourt-return behaviour.
- `JH-UI-001-C5` — integrated acceptance including audio — remains **BLOCKED** pending C1–C4 and cross-application verification. Sound cannot close this item independently.
- The latest QA handoff still contains a stale P2 note claiming the accepted `operate` cue is missing. QA owns that handoff and should reconcile it with commits `0eda845...` and `9a44601...`. The Integration Coordinator owns the Work Board and Feature Registry; do not edit them.

## 4. Verification actually available

**Source audit:** checked the current remote `game-design` files for `js/audio.js`, `js/game/cabinet-host.mjs`, `js/machine.js`, `data/game-soundscape.json`, the soundscape test, owner-correction brief and role handoffs. No local checkout was available; therefore no local `git status` or local Node command was run.

**GitHub Actions QA baseline:** run **46724567855**, commit `9a44601dbe87ef79fdb131be41d7e90dd236ff04`, completed **success**. The Node test job reported **87 passed, 0 failed, 0 skipped, 0 TODO**. The run included the existing `tests/soundscape-handoff.test.mjs` subtests (shared audio map/source validation and shared `js/audio.js` API). The current test does **not** yet assert the new `machine-operated` cue mapping or its exactly-once condition.

**GitHub Actions archive validation:** run **46724567737**, same commit, completed **failure** at `node scripts/validate-archive.mjs`. The failing step reported two unrelated broken relative links:
- `docs/design/research/LIMINAL_ART_GAME_REFERENCE_STUDY.md:279` — `../implementation/owner-correction-briefs/README.md` (target does not exist).
- `docs/design/templates/ART_GAME_MECHANIC_DESIGN_TEMPLATE.md:71` — same unresolved target.

The syntax check, 14 game-world/game-state tests and interface hierarchy/shell validator passed in that workflow; archive/reference integrity failed and media-manifest validation was skipped. These paths are outside Sound ownership and were not edited.

**Not verified by this role:** real-browser audible playback, mix balance, first-gesture playback on actual browsers/devices, shared mute persistence across reloads/devices, the one-shot mute tail, mobile/touch, screen-reader playback, and the full 5–10-minute visitor session. No claim of audible playback or browser/device acceptance is made.

## 5. Known limitations and next work

1. The current `js/audio.js` mute path mutes the loop and prevents new cues, but does not hold references to one-shot `Audio` objects already playing. A one-shot may finish its short tail after mute; muting during `eventSequence` prevents the next cue but cannot cancel the active cue. Do not change the core audio engine without a separately approved task/contract.
2. QA should add assertions for the `machine-operated` sound-map entry and, where practical, test one call for accepted flagged `operate` and no call for rejected/unflagged/non-operate actions. QA should also cover shared mute and sound-off progression in an integrated browser/device pass.
3. Web should preserve the direct accepted-action-result cue and avoid adding a second engine-event dispatch. Preserve one `home` cue only after accepted machine-owned mode exit.
4. Systems should keep the game engine audio-agnostic. No Systems API change is required for the current cue binding.
5. The Integration Coordinator should reconcile the JH-SND-001 Work Board status and JH-FTR-016 registry row after this handoff; QA should remove the stale P2 cue-gap text from its own handoff.

No runtime, CSS, archive/media, game-engine, world/quest, service-worker, QA-owned test or shared coordination file was changed by this Sound Designer task. No merge or deployment was performed.
