# JIHANKI — Cross-Agent Integration Audit

**Date:** 1 December 2026  
**Repository:** https://github.com/ilyaminineli/jihanki-site  
**Locked branch:** \`game-design\` only  
**Audited HEAD:** \`904974a15e853c2397c7ab9853884c13f7d28799\`  
**Main HEAD at comparison:** \`f6240a8671d7686c748a72ff97f07adca118bcf1\`  
**Branch comparison:** 261 commits ahead / 2 behind \`main\`; diverged  
**Canonical application:** [index.html](../../index.html)  
**PR #18:** closed, still marked draft, not merged  
**Audit method:** remote GitHub repository, source, commits, PR and Actions inspection. No local checkout or local working-tree status was available.

## 1. Executive finding

JIHANKI's Cabinet Forecourt integration is present in the canonical application. The active architecture follows the owner's binding decision: **JIHANKI itself is the game**. The original vending machine remains the persistent world and interface, and game scenes are presented inside the original CRT. A separate playable page, application shell or iframe is not part of the current visitor route.

The actual entry journey is:

**Normal JIHANKI home → PHOTO → canonical documentary record \`photo-02\` → FOLLOW RETURN TRACE → Cabinet Forecourt in the existing CRT.**

The active world contains two authored scenes, Cabinet Forecourt and Return Channel, two game objects and the optional Three Marks discovery. The eight original tall archive selectors retain their own categories and machine-owned handlers. A second bank of eight small physical game-action buttons is present in the cabinet markup and mapped to existing scene hotspots or CRT panels. COIN, HOME and MEMORY / PICK UP preserve their distinct machine roles.

The latest exact-HEAD automation is green:

- [QA baseline #171](https://github.com/ilyaminineli/jihanki-site/actions/runs/46737013359), run ID \`46737013359\`, exact HEAD \`904974a15e853c2397c7ab9853884c13f7d28799\`: **89 passed, 0 failed, 0 cancelled, 0 skipped, 0 TODO**. Node.js 22; \`node --test tests/*.test.mjs\`.
- [Archive validator #1411](https://github.com/ilyaminineli/jihanki-site/actions/runs/46737013367), run ID \`46737013367\`, same exact HEAD: every workflow stage passed, including JavaScript syntax, game-world/game-state validation, interface hierarchy/shell geometry, archive/reference/local-path checks and media-manifest validation. Its log reports **361 runtime archive records** and **341 media assets**.

These are remote source/regression and integrity results. They do not prove browser rendering, touch response, visual clarity, screen-reader usability or audible playback. No real-browser session, representative desktop/mobile screenshot, physical touch-device test, keyboard-only test, screen-reader pass, audio audition or unfamiliar-player playtest was performed by this coordinator.

**Recommendation: READY FOR OWNER TESTING, WITH KNOWN LIMITATIONS.** The build is ready for the owner to test manually; it is not merge/deploy approval. JH-UI-001's C1–C4 acceptance evidence is still pending, C5 remains blocked, Field Impression scope remains an owner decision, and machine-window reuse still lacks a public adapter.

## 2. Repository state and method

| Item                            | Verified value                                                                  |
| ------------------------------- | ------------------------------------------------------------------------------- |
| Required branch                 | \`game-design\`                                                                 |
| Audited HEAD                    | \`904974a15e853c2397c7ab9853884c13f7d28799\`                                    |
| HEAD commit                     | \`design: record final handoff commit reference\`, 1 December 2026 20:22:36 UTC |
| \`main\` HEAD at comparison     | \`f6240a8671d7686c748a72ff97f07adca118bcf1\`                                    |
| Ahead / behind \`main\`         | 261 ahead / 2 behind                                                            |
| Comparison                      | Diverged                                                                        |
| PR #18                          | Closed, draft flag true, not merged                                             |
| QA workflow                     | #171 / \`46737013359\`, success                                                 |
| Archive workflow                | #1411 / \`46737013367\`, success                                                |
| Local checkout / \`git status\` | Unavailable; cleanliness is not claimed                                         |

The six commits between the previous integrated runtime/test snapshot \`d9d6b142dd07ae7e5867fac4ebdde93a390e462f\` and the audited HEAD changed documentation only. The active application/runtime and test sources inspected therefore match that source snapshot. Both current workflows nevertheless ran on the exact audited HEAD.

The audit reviewed:

- \`docs/implementation/owner-correction-briefs/README.md\` and the complete applicable \`JH-UI-001\` brief.
- The Machine Integration Contract, Art Game Direction, Art Game Design Bible, Cabinet Forecourt design, Development Milestones and Agent Delegation Guide.
- The canonical Work Board and Feature Registry, existing integration reports, QA report/playtest guide and Sound Design document.
- All five canonical specialist handoffs: Systems Engineer, Game Designer, Web Developer, Sound Designer and QA Engineer.
- Available round-specific reports under \`docs/agents/reports/\`.
- Canonical HTML, machine and game host, engine, save code, schemas, world and soundscape data, CSS, tests, validators and workflow definitions.
- Branch commits, compare metadata, PR #18, Actions run metadata, job steps and logs.

No runtime, archive, media, test or specialist-owned handoff file is modified by this coordinator reconciliation. All repository writes target \`game-design\` only.

## 3. Binding architecture and visitor journey

The [Machine Integration Contract](../project/JIHANKI_MACHINE_INTEGRATION_CONTRACT.md), [Art Game Direction](../project/ART_GAME_DIRECTION.md), [Art Game Design Bible](../project/JIHANKI_ART_GAME_DESIGN_BIBLE.md) and [Agent Delegation Guide](../agents/AGENT_DELEGATION_GUIDE.md) agree that the original machine is the experience, not merely an entrance to another game.

Current source evidence:

- [index.html](../../index.html) contains the original cabinet, CRT, eight archive selectors, COIN, HOME and MEMORY / PICK UP, plus the additional game-action bank.
- [cabinet-host.mjs](../../js/game/cabinet-host.mjs) mounts the game display in the existing \`#screen-content\`.
- [machine.js](../../js/machine.js) owns machine transitions, ordinary-home rendering, archive transactions, existing panels and service priority.
- [game-engine.js](../../js/game-engine.js) provides the active game API; [game-save.js](../../js/game-save.js) owns versioned game-only persistence.
- [world.json](../../data/game/world.json) provides the authored scenes, objects, hotspots and optional quest.
- [game.html](../../game.html) is a redirect-only compatibility page. It is not a playable application.
- The older \`js/game/app.mjs\` route is not loaded by canonical \`index.html\` and is not a visitor-facing alternative shell.

The ordinary JIHANKI home remains the normal home screen. Cabinet Forecourt is an optional mode entered contextually through the archive. It must not become a boot screen or replace the main JIHANKI home.

## 4. Cross-agent feature inventory

The canonical [Feature Registry](../agents/FEATURE_REGISTRY.md) contains the full stable-ID inventory and per-feature access, ownership, source, status and evidence fields. The following is the integration summary:

| Feature ID | Feature                                       | Current visitor route / implementation                                      | Current verdict                                                  |
| ---------- | --------------------------------------------- | --------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| JH-FTR-001 | Persistent cabinet host                       | Original site; \`index.html\`, \`#jihanki\`, \`#screen-content\`            | Implemented; browser verification pending                        |
| JH-FTR-002 | Eight original archive selectors              | Physical VIDEO, PHOTO, UTAU, DOCS, MUSIC, SOUND, NOTES, PERF bank           | Implemented; browser verification pending                        |
| JH-FTR-003 | Contextual trace entry                        | PHOTO → \`photo-02\` → FOLLOW RETURN TRACE                                  | Implemented; browser verification pending                        |
| JH-FTR-004 | Cabinet Forecourt scene                       | Follow trace; in-CRT hotspots and game-action bank                          | Implemented; browser verification pending                        |
| JH-FTR-005 | Return Channel scene                          | Forecourt SEAM; in-CRT return / machine HOME                                | Implemented; browser verification pending                        |
| JH-FTR-006 | Additional eight-button game-action bank      | Physical pictogram-only controls, active in game CRT scenes                 | Implemented; browser verification pending                        |
| JH-FTR-007 | CRT hotspots                                  | Native in-CRT action buttons                                                | Implemented; browser verification pending                        |
| JH-FTR-008 | BACK TO TRACE / FOLLOW RETURN TRACE           | Archive-view return / canonical photo record entry                          | Implemented; browser verification pending                        |
| JH-FTR-009 | COIN archive credit                           | Original physical COIN handler                                              | Implemented; browser feedback pending                            |
| JH-FTR-010 | HOME / Escape lifecycle                       | Game mode exits through machine-owned \`exitGameMode()\`                    | Source correction implemented; browser/re-entry pending          |
| JH-FTR-011 | MEMORY / PICK UP arbitration                  | Pending Carbon Slip / Return Channel Pocket / archive and service ownership | Implemented; physical-device verification pending                |
| JH-FTR-012 | Pocket, Field Notebook and Save/Status        | Game-local CRT panels plus per-object Pocket inspection in the public machine dialog | Adapter/source present; browser and focus acceptance pending |
| JH-FTR-013 | Optional Three Marks discovery                | Five-condition causal mechanism investigation in Return Channel              | World/engine implemented; reworked playthrough pending            |
| JH-FTR-014 | Game-local persistence                        | Versioned game save, backup/recovery, import/export/reset                   | Implemented and automated-tested; browser/storage checks pending |
| JH-FTR-015 | Archive transaction and collection separation | Existing machine transaction, receipt and collection path                   | Implemented and regression-tested; owner regression pending      |
| JH-FTR-016 | Shared machine audio                          | Existing \`JIHANKI_AUDIO\` owner and accepted-result cues                   | Source/documentation aligned; audible/mute verification pending  |
| JH-FTR-017 | Maintenance/service priority                  | Existing hidden machine-owned service surface                               | Implemented in source; manual accessibility test pending         |
| JH-FTR-018 | Visitor-authored Field Impression             | Field Notebook composer → engine \`recordImpression()\`                     | Implemented; owner scope decision pending                        |
| JH-FTR-019 | Standalone playable game page                 | No approved route; \`game.html\` redirects                                  | Rejected player-facing architecture                              |

A feature's presence in source, CI, the visitor route and browser acceptance are reported separately. Nothing is marked browser/device accepted from source inspection alone.

## 5. Physical interface and geometry audit

All coordinates below use the original 904 × 1656 \`#viewport\` coordinate system. The supplied [layout reference](../../css/layout/jihanki_layout.css) is a measurement export, not an executable production stylesheet. The live controls are actual DOM elements in \`index.html\` with geometry in [game-action-buttons.css](../../css/game-action-buttons.css). The machine's existing \`--scale\` calculation remains the single viewport transform.

### 5.1 Original eight archive selectors

| Physical position | DOM identity       | Visible/native accessible name | x, y, width × height          | Visitor action / ownership                             |
| ----------------- | ------------------ | ------------------------------ | ----------------------------- | ------------------------------------------------------ |
| Row 1, col 1      | \`#video.product\` | VIDEO                          | 80.44, 630.5, 143.13 × 246.5  | Opens VIDEO archive; original machine handler          |
| Row 1, col 2      | \`#photo.product\` | PHOTO                          | 239.44, 630.5, 143.13 × 246.5 | Opens PHOTO archive; \`photo-02\` exposes trace action |
| Row 1, col 3      | \`#note.product\`  | UTAU                           | 398.44, 630.5, 143.13 × 246.5 | Opens UTAU archive; original machine handler           |
| Row 1, col 4      | \`#yokai.product\` | DOCS                           | 557.44, 630.5, 143.13 × 246.5 | Opens documents/text archive                           |
| Row 2, col 1      | \`#music.product\` | MUSIC                          | 81.44, 951.5, 143.13 × 246.5  | Opens MUSIC category                                   |
| Row 2, col 2      | \`#sound.product\` | SOUND                          | 240.44, 951.5, 143.13 × 246.5 | Opens SOUND category                                   |
| Row 2, col 3      | \`#text.product\`  | NOTES                          | 399.44, 951.5, 143.13 × 246.5 | Opens canonical Notes; game notebook is separate       |
| Row 2, col 4      | \`#other.product\` | PERF                           | 558.44, 951.5, 143.13 × 246.5 | Opens PERF category                                    |

These remain the original archive controls in both ordinary and game mode. They are not relabelled as game quest controls. During temporary category navigation in game mode, the archive can occupy the CRT and BACK TO TRACE restores the prior game view. The machine owns each selector's native action.

### 5.2 Additional eight-button game-action bank

These are eight real native buttons, separate from the tall archive selectors. Each hit area is 62.76 × 60.24 px. The visible face is a decorative inline SVG pictogram with a transparent button surface; action text is not printed in tiny type. Each live button carries its full scene-specific action in its native \`aria-label\` and \`title\`.

| DOM identity / layout ID          | x, y, width × height     | Forecourt mapping                                   | Return Channel mapping                         |
| --------------------------------- | ------------------------ | --------------------------------------------------- | ---------------------------------------------- |
| \`#game-action-1\` / \`button_1\` | 126, 883, 62.76 × 60.24  | FACE — Inspect cabinet face / \`cabinet-face\`      | RELAY — Inspect relay plate / \`relay-plate\`  |
| \`#game-action-2\` / \`button_2\` | 282, 883, 62.76 × 60.24  | PHOTO — Open documentary photograph / \`photo-two\` | PIPE — Listen at return pipe / \`return-pipe\` |
| \`#game-action-3\` / \`button_3\` | 437, 883, 62.76 × 60.24  | LISTEN — \`forecourt-hum\`                          | USE SLIP — \`slip-slot\`                       |
| \`#game-action-4\` / \`button_4\` | 593, 883, 62.76 × 60.24  | SEAM — Enter Return Channel / \`service-seam\`      | COOLING — \`cooling-switch\`                   |
| \`#game-action-5\` / \`button_5\` | 126, 1213, 62.76 × 60.24 | WAIT — \`forecourt-wait\`                           | COMPARE — \`three-cut-marks\`                  |
| \`#game-action-6\` / \`button_6\` | 282, 1213, 62.76 × 60.24 | STATUS panel                                        | WAIT — \`channel-wait\`                        |
| \`#game-action-7\` / \`button_7\` | 437, 1213, 62.76 × 60.24 | POCKET panel                                        | POCKET panel                                   |
| \`#game-action-8\` / \`button_8\` | 593, 1213, 62.76 × 60.24 | NOTEBOOK panel                                      | NOTEBOOK panel                                 |

Visibility and interaction conditions:

- The host requires an initialized engine, active game mode, a displayed authored game CRT scene and a matching scene action map.
- The bank is hidden and disabled outside that state, during maintenance/service and while the original artifact dialog is open.
- The parent toggles \`hidden\` and \`aria-hidden\`; child buttons are disabled when unavailable.
- Scene transitions update the button's SVG, \`aria-label\` and \`title\`.
- Panel actions call the existing CRT panel renderer. Hotspots use the same \`performHotspot()\` path as in-CRT actions; the bank does not create another quest/action subsystem.
- SVGs are decorative (\`aria-hidden="true"\`, \`focusable="false"\`). Native button semantics provide keyboard activation; source tests assert these attributes and labels. Actual focus visibility, screen-reader announcement, icon legibility and touch response remain unverified in a real browser/device.

### 5.3 Cabinet, CRT and machine controls

| Surface                    | DOM identity / accessible label              | Geometry                                    | Visibility / action / owner                                                                                            | Verification boundary                                      |
| -------------------------- | -------------------------------------------- | ------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| Cabinet                    | \`#jihanki\`, \`#machine-image\`             | Artwork 899 × 1646 at x=3, y=8              | Persistent original machine frame                                                                                      | Source/architecture tests; visual pass pending             |
| CRT                        | \`#screen\`, \`#screen-content\`             | 549.18 × 431.25 at x=176.91, y=134.87       | Original content surface; game host replaces content only                                                              | Interface validation; browser readability pending          |
| COIN                       | \`#coin-button\`, “Insert coin”              | 62.76 × 60.24 at x=776.12, y=774.88         | Original accepted-credit transition; archive credit only, cap 9                                                        | Source/automation; browser feedback pending                |
| HOME                       | \`#home-button\`, “Home”                     | 114.8 × 73.57 at x=750.1, y=1234.22         | During game mode calls machine-owned \`exitGameMode()\`; normal \`showHome()\` renders standard JIHANKI home           | Source/automation; browser/re-entry pending                |
| MEMORY / PICK UP           | \`#memory-button\`                           | 553.15 × 172.3 at x=174.92, y=1354.35       | Forecourt collects pending Carbon Slip once; Return Channel opens Pocket; archive/service priority stays machine-owned | Source/automation; physical arbitration pending            |
| CRT hotspots               | \`.crt-game-hotspot[data-game-hotspot]\`     | Coordinates relative to current CRT surface | Scene-local engine actions; pickup hotspot explains physical pick-up control                                           | Host assertions; touch/keyboard browser pass pending       |
| BACK TO TRACE              | \`[data-back-to-trace]\`                     | Within CRT                                  | Restores previous game view after temporary archive browsing                                                           | Source/tests; focus restoration pending                    |
| FOLLOW RETURN TRACE        | \`[data-game-trace-action]\` on \`photo-02\` | Existing record dialog                      | Contextual entry into game mode                                                                                        | Source path; first-time discoverability pending            |
| Pocket / Notebook / Status | CRT navigation / physical controls 6–8       | Within CRT                                  | Game-local panels and save tools                                                                                       | Source/tests; layout acceptance pending                    |
| Maintenance                | Existing machine service surface             | Original physical controls                  | Existing arm/hold path; game-action bank yields in service state                                                       | Source guard; pointer/touch/keyboard accessibility pending |

The geometry export contains anonymous positions, not semantic DOM elements or event handlers. It is not imported by \`index.html\`. The live CSS positions the actual buttons on the same original machine canvas; do not link the raw export as executable CSS or introduce another coordinate transform.

### 5.4 CRT and machine-window boundary

Current \`css/crt-game.css\` uses JIHANKI monochrome CSS tokens and contains no literal hex/RGB/HSL colour declarations. The compact scene stage is 78 px high. Orientation, object details, earlier notebook entries and save tools use disclosure controls; return actions remain within the CRT.

The machine-owned dialog adapter is present: `window.JIHANKI_MACHINE.openGameDialog()` and `closeGameDialog()` wrap the private `openSystemPanel()` / `closeArtifact()` lifecycle. The host supplies a stable dialog ID, title, trusted local markup and the initiating control as the focus-return target; it does not manipulate `#artifact` directly or introduce a second modal. The existing machine controller retains the focus, Tab, Escape, close and audio-suppression lifecycle. Pocket details are now per-object and the shared dialog receives its accessible name from its visible heading. JH-UI-001 C4 remains IN_PROGRESS pending exact-HEAD browser, keyboard and assistive-technology verification; game dialog content is owned by `css/game-dialog.css` and the shared window shell by `css/artifact.css`.

### Owner-approved gameplay and architecture update — 2 December 2026

The P0 gameplay change is committed on `game-design`: Three Marks remains optional to enter, but completion requires the Carbon Slip to be collected and seated, relay plate inspected, written pipe Listen interaction recorded and cooling relay active at the moment of COMPARE. The engine rechecks the live condition set during comparison. The CRT shows current mechanism state and tells the player what is missing. The historical three-condition descriptions in earlier source snapshots are superseded.

Pocket inspection is now per-object; the public machine dialog adapter is in use; the artifact window is labelled by its live heading. Game dialog content belongs to `css/game-dialog.css`, distinct from the shared artifact shell. Relationship data is separated into record/place/trail files, with the public query API retained. Responsive artboard scaling is extracted from `machine.js`; remaining coordinator extractions are staged in the Front-End Ownership Map. Service-worker shell dependencies are generated and content-fingerprinted, with a bounded release-scoped runtime cache.

These changes are present in source and regression tests, but no fresh CI or browser/device verification has returned for the current branch HEAD. Do not mark the relevant UI corrections or gameplay acceptance as solved from these source changes alone.

## 6. State, persistence, world data and archive separation## 6. State, persistence, world data and archive separation

### Active world

[world.json](../../data/game/world.json) identifies \`cabinet-forecourt\` as the starting scene and contains Cabinet Forecourt and \`machine-interior\` (Return Channel), the two game objects \`obj-carbon-slip\` and \`obj-return-rubbing\`, and the optional \`quest-three-marks\`. Three Marks now has five authored conditions: Carbon Slip collected, relay plate inspected, pipe Listen interaction recorded, slip seated and cooling relay active at comparison time. The engine rechecks the live relay state, so switching it off after readiness blocks completion until it is reactivated. The Listen interaction is also communicated in writing; progress does not require audible playback.

### Save domain

The active save code uses three separate game-only keys:

- \`jihanki.game-engine.save.v1\`
- \`jihanki.game-engine.backup.v1\`
- \`jihanki.game-engine.recovery.v1\`

The versioned save path provides validation, backup/recovery, import/export and game-only reset. Game inventory, quest progress and notebook entries are separate from canonical archive Notes, Collection, stock, credits and purchase receipts. Broad site-data clearing is not an acceptable game reset procedure.

### Field Impression — active implementation, owner scope pending

The earlier coordinator documents said Field Impression was unavailable. That is stale. The active host now renders a collapsed **LEAVE A FIELD IMPRESSION / INTERPRETIVE** composer inside the game Field Notebook. It has a 500-character textarea limit and calls the Systems engine's \`recordImpression()\` API. Accepted entries are trimmed and stored as \`kind: "visitor-impression"\`, \`truthLayer: "interpretive"\` and \`sourceRecordIds: []\` in the game-local save. The interface says the note is not uploaded and is not added to canonical Notes. Future-version read-only saves cannot accept a new entry.

This is an implementation fact, not an owner decision. \`JH-OWN-001\` and \`JH-DES-002\` remain BLOCKED pending the project owner's explicit decision to include or defer Field Impression in the frozen slice. Keep it optional and non-blocking. It must never become a Three Marks condition, progression gate or documentary/archive fact.

## 7. Shared sound and mute reconciliation

The Sound Designer handoff, sound design document, soundscape metadata and active source now agree on the source-level event/cue mapping:

- \`js/audio.js\` / \`window.JIHANKI_AUDIO\` remains the one ambient/audio and mute owner.
- An accepted flagged machine \`operate\` hotspot emits one shared \`button\` cue from the host after the action is accepted. Rejected, unflagged or non-operate actions do not emit that operation cue.
- First accepted Carbon Slip pickup emits the physical button cue followed by \`takeOff\` and \`pickupClose\` once. It does not use the archive \`ticket\` cue and does not create an archive receipt.
- Return Channel Pocket access and already-held responses use button feedback only.
- Archive dispense retains its own \`ticket\` / \`takeOff\` / \`pickupClose\` sequence.
- Shared mute preference remains \`jihanki.audio.muted.v1\`. The Listen clue has a written equivalent and no progress depends on sound.
- The optional road-crickets recording remains disabled until auditioned and a mute-safe scene-scoped playback adapter is available.

The soundscape JSON is declarative metadata, not a runtime event dispatcher. The earlier cooling-switch/machine-operated cue-map disagreement is reconciled. A one-shot already in flight may finish its short tail after mute; the shared mute prevents new cues and mutes the loop, but does not cancel an already-playing one-shot. Actual mix, device output and mute-tail acceptability remain unverified. QA should retain/add a focused host call-count test for accepted flagged versus rejected, unflagged and non-operate actions.

## 8. Specialist contribution reconciliation

| Role             | Current canonical handoff / owned work                                                    | Integrated result                                                                                                          | Remaining role-owned work                                                                                                                                                    |
| ---------------- | ----------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Systems Engineer | [Systems handoff](../agents/handoffs/systems-engineer.md); engine/state/save/schema/tests | Active engine API and isolated versioned save are documented. \`recordImpression()\` is present.                           | Correct stale physical-HOME wording in the older integration guide; own the public dialog adapter contract for C4. No extra Field Impression work before the owner decision. |
| Game Designer    | [Game Designer handoff](../agents/handoffs/game-designer.md); Cabinet Forecourt design    | Two scenes, object/quest model, action mappings and the current owner correction are reconciled.                           | Resolve Field Impression design scope after owner decision. Do not claim browser acceptance.                                                                                 |
| Web Developer    | [Web handoff](../agents/handoffs/web-developer.md); canonical HTML/host/CSS               | Single cabinet host, icon-only physical game controls, machine-owned HOME exit, compact CRT and arbitration are in source. | Complete browser/device/touch/keyboard/focus verification. C4 adapter depends on Systems boundary.                                                                           |
| Sound Designer   | [Sound handoff](../agents/handoffs/sound-designer.md); sound design and game soundscape   | Shared event vocabulary and host cue paths are aligned.                                                                    | Audible audition and mute test; review in-flight one-shot tail; coordinate focused QA assertion.                                                                             |
| QA Engineer      | [QA handoff](../agents/handoffs/qa-engineer.md), QA report and playtest guide             | Exact audited HEAD passes #171 and #1411; source/test automation is green.                                                 | Refresh owned docs with the latest run IDs; add focused operation cue count assertion; perform browser/device/accessibility/audio acceptance.                                |

Specialists own their canonical handoffs. The Integration Coordinator has not rewritten another role's file. Older round-specific reports under \`docs/agents/reports/\` are retained as history; where they say physical HOME calls \`returnToStart()\`, the action bank is absent, or Field Impression has no API, those statements are superseded and are not the current project status.

## 9. Contradictions and authoritative resolution

| Topic                     | Stale/conflicting source                                                                                                                                   | Current evidence and resolution                                                                                                                                               | Follow-up owner                                                                                                        |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| HOME lifecycle            | Early sections of \`JIHANKI_GAME_ENGINE_INTEGRATION.md\` and historical reports say physical HOME calls engine \`returnToStart()\` and stays in Forecourt. | Owner correction JH-UI-001 and Machine Integration Contract §11; host calls \`JIHANKI_MACHINE.exitGameMode()\`; machine applies \`EXIT_GAME_MODE\` and renders ordinary home. | Systems: label/rewrite superseded text in its owned guide. Do not revert runtime.                                      |
| Physical game-action bank | Earlier reports say absent or show visible microtext.                                                                                                      | Active HTML, CSS, host map and QA assertions show eight transparent icon-only native buttons.                                                                                 | Web/QA: browser icon/focus/touch test remains.                                                                         |
| CRT visual system         | Earlier registry claims independent green palette and dense full-screen content.                                                                           | Active CSS uses JIHANKI tokens; 78 px stage and compact disclosures are present.                                                                                              | Web/QA: contrast and readability at target viewports.                                                                  |
| Field Impression          | Old registry/audit says no route or engine API.                                                                                                            | Active host form and engine \`recordImpression()\`; current Systems/Game Designer handoffs agree.                                                                             | Owner JH-OWN-001 decides scope; QA refreshes owned report.                                                             |
| Cooling-switch cue        | Old sound/QA notes say accepted operate has no cue.                                                                                                        | Current host emits shared \`button\` cue only after accepted flagged operation; sound map now describes it.                                                                   | QA adds focused accepted/rejected/unflagged/non-operate call-count test; Sound auditions audio.                        |
| Existing machine dialog   | Older audit said host had no public adapter.                                                                                                                  | `JIHANKI_MACHINE.openGameDialog/closeGameDialog` now wrap the existing artifact window; per-object Pocket details use it. | QA/browser/keyboard/screen-reader verification; C4 remains IN_PROGRESS until evidence is accepted. |
| QA status                 | QA report/guide/handoff cite older run #154/#151 and the previous archive failure.                                                                         | Exact audited HEAD passes #171 and #1411; Design fixed the broken relative links in commits \`fb3501c\` and \`f7ef9ce\`.                                                      | QA refreshes its own report, guide and handoff.                                                                        |
| Owner-correction index    | Index still calls JH-UI-001 ready for assignment while item ledger is active.                                                                              | Full original brief ledger remains authoritative.                                                                                                                             | Coordinator aligns index with C1–C5 roll-up; no item marked solved.                                                    |
| PR #18                    | Closed draft description says migration has not occurred and a standalone game page remains playable.                                                      | Current source integrates the game in-cabinet; \`game.html\` redirects. GitHub reports closed/draft/unmerged.                                                                 | Owner decides whether PR metadata needs any further handling. No PR change made.                                       |
| Historical reports        | Older handoffs contain previous HOME, button-bank and Field Impression claims.                                                                             | Current runtime, approved correction and canonical handoffs supersede them.                                                                                                   | Preserve history; don't cite as current evidence.                                                                      |

Authority order applied: explicit owner-approved correction; binding Machine Integration Contract; active runtime and accepted integration APIs; approved current design; current specialist handoffs/QA evidence; historical reports and old prompts.

## 10. Owner-correction status

The owner-correction index and full applicable brief \`JH-UI-001_MACHINE_MODE_CRT_AND_CONTROL_INTEGRATION.md\` were reviewed. The original brief remains the single source of truth for item-level resolution.

| Correction                                | State       | Outstanding acceptance                                                                                                                  |
| ----------------------------------------- | ----------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| C1 — HOME lifecycle                       | IN_PROGRESS | Browser HOME/Escape, transaction/maintenance rejection, save preservation and PHOTO re-entry                                            |
| C2 — round-control pictograms             | IN_PROGRESS | Icon clarity, focus, keyboard/touch targets and screen-reader checks in browser                                                         |
| C3 — CRT visual parity                    | IN_PROGRESS | Contrast/readability and screenshots at representative desktop/mobile sizes                                                             |
| C4 — compact CRT and machine-window reuse | IN_PROGRESS | Compact fallback is present; public adapter or owner-approved layout decision, return/focus contract and browser/device evidence remain |
| C5 — integrated acceptance                | BLOCKED     | Depends on C1–C4 acceptance with recorded browser/device evidence                                                                       |

No item is SOLVED or DEFERRED. A passing automated workflow or documentation update does not close a visible/UI correction.

## 11. Verification inventory and owner test

### Exact audited-HEAD automated evidence

| Check                        | Exact evidence                                                                                      | What passed                                                                                                               | What it does not prove                                         |
| ---------------------------- | --------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| QA baseline                  | #171 / 46737013359; 89/89, 0 fail/skip/TODO; Node 22; HEAD 904974a15e853c2397c7ab9853884c13f7d28799 | \`node --test tests/*.test.mjs\`                                                                                          | Browser rendering, touch, keyboard/focus, screen-reader, audio |
| Archive/reference validation | #1411 / 46737013367; same HEAD; all workflow steps successful                                       | JS syntax, game world/state, interface shell geometry, archive refs/paths/Markdown links/HTML IDs/scripts, media manifest | Browser/device interaction or audible output                   |
| Integrity totals             | Run #1411 logs                                                                                      | 361 archive records; 341 media assets                                                                                     | Editorial truth or visitor comprehension                       |

Current relevant coverage includes \`tests/machine-host-architecture.test.mjs\`, \`tests/cabinet-host-interaction.test.mjs\`, \`tests/game-action-bank-handoff.test.mjs\`, \`tests/cabinet-layout-reference.test.mjs\`, \`tests/game-engine-core.test.mjs\`, \`tests/game-engine-save.test.mjs\` and \`tests/soundscape-handoff.test.mjs\`.

### Not performed by this coordinator

No local Node run or local working-tree inspection; no real browser session/screenshots; no physical touch device; no keyboard-only or screen-reader acceptance; no audible mix/mute-tail test; no storage quota/offline recovery device test; no unfamiliar-player discoverability/pacing observation.

### Owner acceptance sequence

1. Update only the shared \`game-design\` branch and run the site locally with a static server (for example, \`python -m http.server 8000\`). Open the canonical root and verify ordinary JIHANKI home first.
2. Enter through PHOTO → \`photo-02\` → FOLLOW RETURN TRACE. Confirm the cabinet remains visible and no page/URL transition occurs.
3. Test both scenes, all 16 game-button action variants, icon clarity, accessible names, native focus, keyboard and touch.
4. Open all eight archive categories while in game mode; verify BACK TO TRACE returns to the exact prior game view and focus.
5. Test COIN, HOME and Escape. HOME must exit to normal JIHANKI home and preserve save; Escape must respect an open artifact dialog and maintenance state.
6. Test MEMORY / PICK UP with Carbon Slip pending/already held, in Return Channel, during pending archive purchase and during maintenance. Verify no duplicate object or archive credit/stock/receipt/collection mutation.
7. Complete Three Marks through all five conditions. Switch the relay off after readiness and verify COMPARE is rejected; reactivate it, complete once, repeat and verify the optional reward is not duplicated.
8. Reload and test game-only save/recovery/import/export/reset without clearing unrelated site storage.
9. Audition sound, shared mute, written Listen fallback, accepted cooling-switch cue and in-flight one-shot tail on a real audio device.
10. Test desktop, narrow portrait and short-landscape viewports, keyboard-only interaction, screen-reader names and unfamiliar-player 5–10 minute discoverability.

## 12. Release boundary

- The in-cabinet integration is present in the canonical app and passed current exact-head automated checks.
- Field Impression exists in source but its inclusion in the frozen slice remains an owner decision.
- The public machine dialog adapter is not exposed; compact CRT disclosures remain the safe fallback.
- JH-UI-001 C1–C4 remain IN_PROGRESS and C5 remains BLOCKED.
- No specialist handoff was edited by the Integration Coordinator.
- No branch other than \`game-design\` was written. No force-push, reset, history rewrite, merge, PR reopen or deployment was performed.
- No local checkout/clean-tree status is claimed.

**Final recommendation: READY FOR OWNER TESTING, WITH KNOWN LIMITATIONS.** This is not merge/deployment approval.

## Mandatory owner-correction research

Before any new or resumed task, read [the owner-correction index](owner-correction-briefs/README.md) and the complete applicable brief. The originating brief remains the single detailed ledger. Put relevant brief/item IDs, accountable role, allowed paths and acceptance evidence on the Work Board and each specialist's own handoff. Never mark a visual/UI correction SOLVED without implementation plus representative browser/device evidence.
