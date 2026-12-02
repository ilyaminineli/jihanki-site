# JIHANKI — Cross-Agent Integration Audit

**Audit date:** 2 December 2026  
**Repository:** [ilyaminineli/jihanki-site](https://github.com/ilyaminineli/jihanki-site)  
**Locked branch:** game-design  
**Audited HEAD:** bb21e5158e33f28f83572d6c128c5c1b3d3e3379  
**Main HEAD at comparison:** 2c008acb2471800258e2e8f1457eee942d4ea558  
**Branch relationship:** diverged; 71 commits ahead / 1 behind main; merge base 5d64209d25bf7cdb5f9f995f7e462d03627883ba  
**PR #18:** closed, draft flag retained, unmerged; it points from docs/art-game-direction-and-milestones, not from game-design  
**Canonical application:** index.html

## 1. Executive finding

The specialist work has substantially converged on the original JIHANKI cabinet. Since the first integration audit commit, the project owner added commit bb21e5158e33f28f83572d6c128c5c1b3d3e3379 (Update archive.js), changing descriptions for five existing sound/archive entries only. No game runtime, UI or architecture files changed in that contribution. The latest QA and Archive workflows therefore exercise this newer source HEAD. The runtime is not a separate game website: the original vending-machine artwork, CRT, eight archive selectors, COIN, HOME, MEMORY / PICK UP and the existing machine-owned artifact window remain the player-facing application. The two authored game scenes render in the existing CRT. The old game.html endpoint is a redirect to index.html.

The important integration boundary is now present in source: Systems exposes a public machine-owned openGameDialog / closeGameDialog adapter over the existing artifact window, and the cabinet host consumes it for long-form Pocket, Notebook and Save / Status content. The previous registry claim that the adapter was missing is stale and corrected in the canonical registry and board by this audit.

The current game loop is materially more specific than the earlier three-step prototype. The optional Three Marks investigation now validates five live conditions, including a seated Carbon Slip and an active cooling relay at comparison time. The written Listen interaction is recorded separately from whether audible output was heard.

**Release verdict: NOT READY FOR OWNER TESTING.** The latest workflows ran on exact source HEAD bb21e5158e33f28f83572d6c128c5c1b3d3e3379. Chromium passed desktop 1440×960 and mobile 390×844; the QA suite remains red at 118/120, and the Archive/reference-integrity job still fails the generated offline-shell freshness check. The branch is 71 commits ahead and 1 behind main. Specialist handoffs and owner acceptance remain open. This audit uses remote source, CI logs and browser artifacts; no local checkout or physical device was tested.

## 2. Audit method and evidence limits

The owner-correction index was read first. It lists one active brief relevant to the current game work: JH-UI-001, “Machine mode, CRT and control integration”. The full brief was inspected. No additional correction brief was present in the index.

The following were inspected on game-design: the integration contract, art-game direction, design bible, Cabinet Forecourt design, milestones, delegation guide, Work Board, Feature Registry, specialist handoffs, current integration guide, relevant implementation files, machine CSS, layout measurements, service-worker generator, validators, regression tests, workflow definitions, Actions runs and logs.

The remote GitHub branch snapshot and GitHub Actions artifacts were inspected. No local repository checkout was available, so no local git status, unstaged-change, or local test-run claim is made. The Chromium workflow used Playwright desktop/mobile emulation; it is not a physical-device or screen-reader test. No audible playback session was performed. No merge, deployment, branch creation, rebase, reset, force-push or write to main was performed. No specialist-owned handoff was edited.

## 3. Owner-correction authority and status

JH-UI-001 remains the latest explicit owner direction for these machine/game interactions. Its original resolution ledger is authoritative and was not duplicated or closed by this audit.

| Correction | Current state | What source now shows | What is still required |
| --- | --- | --- | --- |
| C1 — HOME lifecycle | IN_PROGRESS | Physical HOME and active-game Escape delegate to the machine-owned exitGameMode path; game save is not reset. BACK TO TRACE is a distinct in-mode return. | Real browser test for both scenes and game panels, transaction and maintenance guards, focus, save preservation, reload and re-entry. |
| C2 — round pictograms | IN_PROGRESS | Eight native physical button elements use decorative SVG pictograms and scene-specific accessible names; no visible microtext is intended. | Desktop/mobile visual clarity, focus, keyboard, touch-target and screen-reader evidence. |
| C3 — CRT visual parity | IN_PROGRESS | Both game scenes and their hotspot/panel styles are in CRT-specific stylesheets. | Readability, contrast, clipping and responsive screenshots at representative desktop, portrait and landscape sizes. |
| C4 — compact CRT and machine-window reuse | IN_PROGRESS | Public machine-owned dialog API is implemented and consumed by the game host through the original artifact window. | Verify open/close, return-to-view, focus trap/restore, Escape/Tab, mobile layout and audio suppression in a real browser and assistive technology. |
| C5 — integrated acceptance | BLOCKED | Depends on acceptance of C1–C4. | Remains blocked until all four corrections are solved with recorded evidence. |

No correction is SOLVED or DEFERRED. A commit, source assertion, passing isolated test or documentation update is not enough to close a visible UI correction.

## 4. Architecture and visitor-facing application

The canonical entry is index.html. It contains the 904 × 1656 cabinet coordinate canvas and mounts game scenes into #screen-content inside #screen. The cabinet artwork is 899 × 1646 at x=3, y=8. The CRT is x=176.91, y=134.87, 549.18 × 431.25.

The application contains eight original tall archive-selector buttons, a separate eight-button round game-action bank, COIN, HOME, MEMORY / PICK UP, the machine announcer and the shared #artifact window. The original archive selectors remain distinct from the game-action bank and continue to represent VIDEO, PHOTO, UTAU, DOCS, MUSIC, SOUND, NOTES and PERF.

The production script order loads archive data, the three themed relationship definition files, then js/relationships.js; machine/audio/archive modules follow, then the active game engine scripts and the module host js/game/cabinet-host.mjs. The active production path uses js/game-conditions.js, js/game-state.js, js/game-save.js and js/game-engine.js. The separate js/game/*.mjs modules and the retired game.html redirect must not be confused with a second player-facing runtime.

game.html is a redirect-only compatibility endpoint. It is not a game shell, independent launcher or iframe. There is no second playable application in the inspected canonical entry path.

**Architecture invariant remains satisfied in source:** JIHANKI itself is the game; the cabinet remains its world, frame and persistent interface.

## 5. Feature inventory

This is a source-backed inventory of the player-facing scope and its integration boundary. “Browser verification pending” is not a claim of full usability. Exact source links use the locked branch.

| Feature | Actual access path / current implementation | Status and remaining work |
| --- | --- | --- |
| JH-FTR-001 — Persistent cabinet host | Open index.html. Original cabinet, CRT and controls remain mounted; cabinet host renders game content into the original CRT. [index.html](https://github.com/ilyaminineli/jihanki-site/blob/game-design/index.html), [cabinet-host.mjs](https://github.com/ilyaminineli/jihanki-site/blob/game-design/js/game/cabinet-host.mjs) | Implemented; browser verification pending for normal home, archive and game states. |
| JH-FTR-002 — Original archive selectors | Eight tall physical selectors remain in the cabinet in archive and game modes. [index.html](https://github.com/ilyaminineli/jihanki-site/blob/game-design/index.html), [machine-shell.css](https://github.com/ilyaminineli/jihanki-site/blob/game-design/css/machine-shell.css), [machine.js](https://github.com/ilyaminineli/jihanki-site/blob/game-design/js/machine.js) | Implemented; verify all eight routes, focus and return behavior in-browser. |
| JH-FTR-003 — Contextual trace entry | Normal JIHANKI home → PHOTO → canonical photo-02 record → FOLLOW RETURN TRACE. [cabinet-host.mjs](https://github.com/ilyaminineli/jihanki-site/blob/game-design/js/game/cabinet-host.mjs) | Implemented; first-visit discoverability and saved-state resume need browser/playtest evidence. |
| JH-FTR-004 — Cabinet Forecourt | Follow the trace; inspect CRT hotspots or use the physical action bank. World ID cabinet-forecourt. [world.json](https://github.com/ilyaminineli/jihanki-site/blob/game-design/data/game/world.json), [crt-game.css](https://github.com/ilyaminineli/jihanki-site/blob/game-design/css/crt-game.css) | Implemented; CRT readability, contrast, pacing and responsive behavior pending. |
| JH-FTR-005 — Return Channel | Enter through Forecourt SEAM; the second authored scene remains inside the same CRT. World ID machine-interior. [world.json](https://github.com/ilyaminineli/jihanki-site/blob/game-design/data/game/world.json) | Implemented; scene transitions, return and resume need browser evidence. |
| JH-FTR-006 — Eight-button game-action bank | Eight native round controls are hidden outside game display and enabled in valid game scenes; each receives scene-specific accessible name and SVG glyph. [index.html](https://github.com/ilyaminineli/jihanki-site/blob/game-design/index.html), [game-action-buttons.css](https://github.com/ilyaminineli/jihanki-site/blob/game-design/css/game-action-buttons.css), [cabinet-host.mjs](https://github.com/ilyaminineli/jihanki-site/blob/game-design/js/game/cabinet-host.mjs) | Implemented; C2 remains open for icon recognition, keyboard/focus, touch and screen-reader verification. |
| JH-FTR-007 — CRT hotspots | Scene-specific native hotspot buttons invoke engine actions defined in world.json. [cabinet-host.mjs](https://github.com/ilyaminineli/jihanki-site/blob/game-design/js/game/cabinet-host.mjs), [world.json](https://github.com/ilyaminineli/jihanki-site/blob/game-design/data/game/world.json) | Implemented; test all hotspot states, keyboard/touch parity and focus recovery. |
| JH-FTR-008 — Contextual return controls | FOLLOW RETURN TRACE enters from photo-02; BACK TO TRACE returns from temporary archive views to the previous game scene/panel. [cabinet-host.mjs](https://github.com/ilyaminineli/jihanki-site/blob/game-design/js/game/cabinet-host.mjs) | Implemented; verify exact prior view and no URL/page reset in browser. |
| JH-FTR-009 — COIN archive credit | Physical COIN remains bound to the machine credit/transaction system, not game quest currency. [machine.js](https://github.com/ilyaminineli/jihanki-site/blob/game-design/js/machine.js), [interaction-model.js](https://github.com/ilyaminineli/jihanki-site/blob/game-design/js/interaction-model.js) | Implemented; accepted/rejected purchase and transaction arbitration need owner/browser checks. |
| JH-FTR-010 — HOME / Escape lifecycle | Physical HOME exits game mode to normal JIHANKI home; Escape exits the active game CRT when the artifact/maintenance state does not own it. Game save is preserved. [cabinet-host.mjs](https://github.com/ilyaminineli/jihanki-site/blob/game-design/js/game/cabinet-host.mjs), [machine.js](https://github.com/ilyaminineli/jihanki-site/blob/game-design/js/machine.js) | Implemented; C1 remains IN_PROGRESS pending full browser transaction, maintenance, focus and re-entry checks. |
| JH-FTR-011 — MEMORY / PICK UP arbitration | Forecourt retrieves the waiting Carbon Slip once; Return Channel opens game Pocket; archive dispense, pending purchase and maintenance retain priority. [cabinet-host.mjs](https://github.com/ilyaminineli/jihanki-site/blob/game-design/js/game/cabinet-host.mjs) | Implemented; verify physical control, repeated pickup, purchase and maintenance paths in-browser. |
| JH-FTR-012 — Pocket, Notebook, Status and machine dialogs | Round buttons open game-local panels. Long-form Pocket details, Notebook history and Save / Status tools use the public machine-owned dialog adapter on the existing #artifact window. [cabinet-host.mjs](https://github.com/ilyaminineli/jihanki-site/blob/game-design/js/game/cabinet-host.mjs), [machine.js](https://github.com/ilyaminineli/jihanki-site/blob/game-design/js/machine.js), [game-dialog.css](https://github.com/ilyaminineli/jihanki-site/blob/game-design/css/game-dialog.css) | Implemented; correct old “adapter missing” statements. C4 browser, keyboard, screen-reader and mobile verification remains open. |
| JH-FTR-013 — The Three Marks | Return Channel COMPARE checks five live conditions: Carbon Slip collected, relay plate inspected, pipe Listen interaction recorded, slip seated and cooling relay active at comparison time. [world.json](https://github.com/ilyaminineli/jihanki-site/blob/game-design/data/game/world.json), [game-engine.js](https://github.com/ilyaminineli/jihanki-site/blob/game-design/js/game-engine.js) | Implemented in source; latest suite still has stale legacy assertions. Verify complete deterministic loop, relay-off retry and single reward after QA updates. |
| JH-FTR-014 — Game-local save | SAVE / STATUS exposes game save, export, import and reset through the machine-owned dialog. [game-state.js](https://github.com/ilyaminineli/jihanki-site/blob/game-design/js/game-state.js), [game-save.js](https://github.com/ilyaminineli/jihanki-site/blob/game-design/js/game-save.js), [game-engine.js](https://github.com/ilyaminineli/jihanki-site/blob/game-design/js/game-engine.js) | Implemented; verify browser storage, recovery, future-version read-only behavior and re-entry. |
| JH-FTR-015 — Separation from archive transactions | Game inventory/save are separate from archive credits, purchases, receipts and Collection. [machine.js](https://github.com/ilyaminineli/jihanki-site/blob/game-design/js/machine.js), [game-save.js](https://github.com/ilyaminineli/jihanki-site/blob/game-design/js/game-save.js) | Implemented in source; verify archive purchase/receipt paths across game entry and exit. |
| JH-FTR-016 — Shared machine audio | Game scene profiles and accepted-operation/pickup cues use JIHANKI_AUDIO. Soundscape JSON is declarative data; audio.js owns playback and mute state. [audio.js](https://github.com/ilyaminineli/jihanki-site/blob/game-design/js/audio.js), [game-soundscape.json](https://github.com/ilyaminineli/jihanki-site/blob/game-design/data/game-soundscape.json) | Implemented; real playback, mute, scene transitions and one-shot tail need a real browser/audio-device test. |
| JH-FTR-017 — Maintenance/service priority | Existing machine maintenance/service state remains authoritative; game host yields when service or transaction guards own the physical action. [machine.js](https://github.com/ilyaminineli/jihanki-site/blob/game-design/js/machine.js), [cabinet-host.mjs](https://github.com/ilyaminineli/jihanki-site/blob/game-design/js/game/cabinet-host.mjs) | Implemented in source; verify full hold/activation and conflict paths using pointer, touch and keyboard. |
| JH-FTR-018 — Visitor Field Impression | Optional collapsed 500-character interpretive composer in Field Notebook; recordImpression stores a game-local entry, never a canonical Note or archival fact. [cabinet-host.mjs](https://github.com/ilyaminineli/jihanki-site/blob/game-design/js/game/cabinet-host.mjs), [game-engine.js](https://github.com/ilyaminineli/jihanki-site/blob/game-design/js/game-engine.js) | Implemented, owner decision pending. JH-OWN-001 must decide include or defer for the frozen slice; not a quest condition. |
| JH-FTR-019 — Standalone game page | No approved player path; game.html redirects to index.html. [game.html](https://github.com/ilyaminineli/jihanki-site/blob/game-design/game.html) | Rejected as player-facing architecture. Do not restore a separate game shell, launcher, iframe or navigation. |

### Supporting archive integration

Themed relationship definitions are separated into record links, place links and trails, loaded before the public relationship API. A curated Satyam 1 trace references photo-127, the 3 August 2026 visit chapter and photo-173; it awards the defined field-pass only after all three records have been encountered. The current Archive workflow did not reach the relationship/local-asset validator because the generated shell check failed first; this remains source-inspected, not archive-validator-verified on the current HEAD. This is archive relationship/memory infrastructure, not an additional game scene or an independent application. The source and test are [relationships.js](https://github.com/ilyaminineli/jihanki-site/blob/game-design/js/relationships.js), [record-links.js](https://github.com/ilyaminineli/jihanki-site/blob/game-design/data/relationships/record-links.js), [place-links.js](https://github.com/ilyaminineli/jihanki-site/blob/game-design/data/relationships/place-links.js), [trails.js](https://github.com/ilyaminineli/jihanki-site/blob/game-design/data/relationships/trails.js), [memory-traces.js](https://github.com/ilyaminineli/jihanki-site/blob/game-design/js/memory-traces.js) and [satyam-trace-source.test.mjs](https://github.com/ilyaminineli/jihanki-site/blob/game-design/tests/satyam-trace-source.test.mjs). Do not claim a browser playthrough of this feature from source inspection alone.

## 6. Physical interface audit

Coordinates below are on the 904 × 1656 machine artboard. Production CSS, not the measurement export alone, positions the actual elements. The file css/layout/jihanki_layout.css is a measurement reference and is not loaded as executable production CSS.

| Physical control | DOM identity | Position / dimensions | Accessible name / visibility | Actual action and verification |
| --- | --- | --- | --- | --- |
| CRT | #screen / #screen-content | x=176.91, y=134.87; 549.18 × 431.25 | CRT content surface; changes between home, archive and game views. | Original machine renderer; game host mounts the scenes in #screen-content. |
| Archive selector 1 | #video | x=80.44, y=630.5; 143.13 × 246.5 | Visible VIDEO button text. | Opens video archive category. Native button and focus styling; browser pending. |
| Archive selector 2 | #photo | x=239.44, y=630.5; 143.13 × 246.5 | Visible PHOTO button text. | Opens photo archive; contextual game entry uses canonical photo-02. Browser pending. |
| Archive selector 3 | #note | x=398.44, y=630.5; 143.13 × 246.5 | Visible UTAU button text. | Opens UTAU archive category. Browser pending. |
| Archive selector 4 | #yokai | x=557.44, y=630.5; 143.13 × 246.5 | Visible DOCS button text. | Opens document archive category. Browser pending. |
| Archive selector 5 | #music | x=81.44, y=951.5; 143.13 × 246.5 | Visible MUSIC button text. | Opens music archive category. Browser pending. |
| Archive selector 6 | #sound | x=240.44, y=951.5; 143.13 × 246.5 | Visible SOUND button text. | Opens sound archive category. Browser pending. |
| Archive selector 7 | #text | x=399.44, y=951.5; 143.13 × 246.5 | Visible NOTES button text. | Opens notes index. Browser pending. |
| Archive selector 8 | #other | x=558.44, y=951.5; 143.13 × 246.5 | Visible PERF button text. | Opens performance archive category. Browser pending. |
| COIN | #coin-button | x=776.12, y=774.88; 62.76 × 60.24 | Native button; aria-label “Insert coin”; machine control. | Original archive credit input. Never game currency. Browser pending. |
| HOME | #home-button | x=750.1, y=1234.22; 114.8 × 73.57 | Native button; aria-label “Home”. | During game mode, delegates to JIHANKI_MACHINE.exitGameMode(); transaction/maintenance may reject. Browser pending. |
| MEMORY / PICK UP | #memory-button | x=174.92, y=1354.35; 553.15 × 172.3 | Native button with visible “MEMORY / PICK UP” text. | Collects Carbon Slip once in Forecourt; opens Pocket in Return Channel; transaction/service guards apply. Browser pending. |
| Game action 1 | #game-action-1 / data-game-control=button_1 | x=126, y=883; 62.76 × 60.24 | Round native button; decorative SVG; aria-label/title supplied from active scene; hidden outside active game display. | Forecourt FACE / Return Channel RELAY. Browser/AT pending. |
| Game action 2 | #game-action-2 / button_2 | x=282, y=883; 62.76 × 60.24 | Same dynamic accessible-name pattern. | Forecourt PHOTO / Return Channel PIPE. Browser/AT pending. |
| Game action 3 | #game-action-3 / button_3 | x=437, y=883; 62.76 × 60.24 | Same dynamic accessible-name pattern. | Forecourt LISTEN / Return Channel USE SLIP. Browser/AT pending. |
| Game action 4 | #game-action-4 / button_4 | x=593, y=883; 62.76 × 60.24 | Same dynamic accessible-name pattern. | Forecourt SEAM / Return Channel COOLING. Browser/AT pending. |
| Game action 5 | #game-action-5 / button_5 | x=126, y=1213; 62.76 × 60.24 | Same dynamic accessible-name pattern. | WAIT in both scenes / scene-specific wait hotspot. Browser/AT pending. |
| Game action 6 | #game-action-6 / button_6 | x=282, y=1213; 62.76 × 60.24 | Same dynamic accessible-name pattern. | Forecourt STATUS / Return Channel WAIT. Browser/AT pending. |
| Game action 7 | #game-action-7 / button_7 | x=437, y=1213; 62.76 × 60.24 | Same dynamic accessible-name pattern. | Opens Pocket in both scenes. Browser/AT pending. |
| Game action 8 | #game-action-8 / button_8 | x=593, y=1213; 62.76 × 60.24 | Same dynamic accessible-name pattern. | Opens Field Notebook in both scenes. Browser/AT pending. |
| Shared machine window | #artifact / #artifact-content | Centered overlay; responsive width with standard/wide mode. | role=dialog, aria-modal=true, dynamic visible heading label in machine.js; close button and wide-view control. | Public game adapter reuses it; C4 interaction and screen-reader verification pending. |
| Machine announcer | #machine-announcer | Screen-reader-only status node. | role=status, aria-live=polite, aria-atomic=true. | Host announcements; browser/AT behavior pending. |

The eight game-action controls are not eight archive selectors. Their round SVG pictograms are intentionally not accompanied by visible microtext. The runtime updates accessible names/title for the current scene. Exact-head Chromium run #46956603734 found all eight controls named in both viewports, verified desktop Tab order and visible focus across the bank, exercised touch activation in mobile emulation, and confirmed that HOME hides/aria-hides/disables the bank. Each control measured 36.38×34.92 CSS px at desktop 1440×960 and 27.07×25.99 px at mobile 390×844; both passed the browser script's 24 px threshold. The mobile controls are still compact and need physical-touch, icon-recognition and screen-reader review.

## 7. Game loop, state ownership and persistence

### Entry and scenes

The game is entered contextually from the PHOTO archive record rather than from a new homepage. The canonical photo-02 record remains documentary. Cabinet Forecourt and Return Channel are explicitly fictional. Visitor-authored Field Impressions are interpretive. The source/design boundary must not describe the fictional machine mechanism as something shown by the documentary photograph.

Both scene renderers write to the original CRT. The host's scene action bank is separate from the eight tall archive selectors. Temporary archive navigation returns to the previous game scene or panel through BACK TO TRACE; it is not HOME and does not reset the game.

### The Three Marks — five live conditions

The current world and engine contract require all five conditions at the COMPARE action:

1. Carbon Slip collected from the physical MEMORY / PICK UP flow.
2. Relay plate inspected.
3. Listen interaction selected at the Return Channel pipe; this records the written pulse/pause clue as an interaction, not proof that audio was heard.
4. Carbon Slip seated at the slot, setting carbon-slip-seated.
5. Cooling relay active at comparison time, represented by cooling-relay-on.

The engine rechecks the live state at comparison time. Turning the relay off after readiness removes eligibility until it is reactivated. A successful comparison/reward is repeat-safe. It has no timer, chance, game currency or requirement to hear a sound. The old three-condition QA fixture and older handoff language are stale; the five-condition runtime/design contract is authoritative.

### Save and transaction boundaries

The active production game engine is loaded by index.html through js/game-conditions.js, js/game-state.js, js/game-save.js and js/game-engine.js, with js/game/cabinet-host.mjs as its cabinet host. The game save has its own versioned browser-local namespace and backup/recovery operations. Export/import/reset are scoped to game state. The host does not write game inventory or interpretive impressions into archive Collection, canonical Notes, credits, stock or receipts.

The Field Impression composer is implemented, optional, collapsed and limited to 500 characters. It calls recordImpression() and stores interpretive, game-local data. JH-OWN-001 remains the project owner's include/defer decision for the frozen vertical slice; the existence of the route is not implied owner approval.

COIN remains the archive credit input. MEMORY / PICK UP checks pending purchase/transaction and maintenance state before claiming the physical pickup. HOME is a machine-mode exit, not the in-world engine returnToStart action. A successful HOME exit clears transient host presentation state without resetting engine save data.

## 8. Sound and offline delivery

The shared js/audio.js module owns playback, mute state, one-shots and sequence handling. Game host events use JIHANKI_AUDIO; data/game-soundscape.json describes profiles/cues but is not a separate playback engine. The accepted flagged operate interaction emits one machine button cue. Carbon Slip pickup uses the defined pickup sequence. The Listen condition is satisfied by the selected written interaction; audible playback is not a quest condition.

The mute implementation tracks active one-shots and prevents a queued pickup sequence from continuing after mute. Actual speaker/device output, mute transition, ambient profile changes, and any in-flight one-shot tail still need a real browser/audio-device test.

Service-worker source has evolved beyond manual cache clearing. scripts/build-service-worker-shell.mjs discovers local index.html script/style dependencies, CSS asset URLs, core game/archive data and referenced local audio; it creates a sorted manifest and derives a content-based version. sw.js imports sw-shell.js, precaches the shell, uses a versioned runtime cache and bounds it to 40 entries / 48 MiB with per-resource limits. Older namespaced caches are deleted during activation; videos and Range requests are excluded from runtime caching. This makes shell invalidation automatic only when the generated manifest is kept current and bounds runtime growth. It does not provide a visible in-site manual cache-management panel. Exact-head Archive workflow #46956603734 failed scripts/build-service-worker-shell.mjs --check with the message: Offline shell manifest is incomplete or stale. The check did not identify the individual stale dependency. Interface geometry, archive/relationship/local-asset validation and media-manifest validation were skipped. Regenerate sw-shell.js with node scripts/build-service-worker-shell.mjs --write, inspect the generated diff, then rerun --check and the full Archive workflow. The Chromium script does not test the service-worker update lifecycle.

## 9. Contradictions and reconciliation decisions

| Disagreement / stale claim | Current evidence and authority | Resolution |
| --- | --- | --- |
| Feature Registry says the existing machine dialog adapter is missing/blocked. | Current js/machine.js exports public openGameDialog/closeGameDialog; cabinet-host.mjs calls the public API; JH-UI-001 records Systems and Web integration commits. | Registry and Work Board now record the adapter as implemented. C4 remains IN_PROGRESS pending browser/AT verification. |
| Web handoff says C4 has no public adapter / still uses compact CRT fallback. | Current host opens per-object Pocket, Notebook history and Save Tools through the public machine-owned adapter. | Web owner must refresh the handoff. Do not revert the integrated adapter or call private openSystemPanel(). |
| Game Designer handoff and old QA test still describe a three-condition Three Marks quest. | Current world.json and Cabinet Forecourt design define five live conditions including slip seating and cooling-relay-active-at-compare. | Five-condition contract is authoritative. Game Designer and QA must refresh their own canonical files/tests. |
| Exact-head legacy dialog test expects one static dialogs object containing pocket-details, notebook-history and save-tools. | Current host uses static entries for notebook-history and save-tools, then resolves pocket-details separately using the selected object and maps it to pocket-object-details. | QA should test the real public adapter path and per-object identity rather than require the obsolete object-literal shape. The failed assertion alone does not prove a runtime interaction defect. |
| Old standalone game proposals describe a second game shell. | game.html redirects to index.html; canonical entry only loads the cabinet host. Architecture direction explicitly prohibits a second player-facing shell. | Rejected; preserve the redirect and original machine. |
| Field Impression route exists, but scope is undecided. | Current host/engine implement an optional game-local interpretive composer; JH-OWN-001 remains BLOCKED. | Keep it optional and separate. Do not describe it as approved for the frozen slice or as a quest prerequisite. |
| Earlier browser logs show missing relationship definitions and Pocket dialog accessible-name issues. | Current index loads relationship data before js/relationships.js; current test and machine source bind dialog name to a visible heading. | Earlier source issues appear corrected, but no current-head browser run proves the fix. Do not mark C4 solved. |
| Sound metadata versus operation cue naming had diverged in older snapshots. | Current host and shared sound API use accepted operation/pickup events; soundscape data remains metadata. | Source mapping is coherent; audible output and mute verification remain outstanding. |

## 10. CI and QA evidence

### Exact audited HEAD

[QA baseline run #46952306728](https://github.com/ilyaminineli/jihanki-site/actions/runs/46952306728) ran on the exact audited HEAD 32837b51dbbafa59faa930761f633c4535b9f19f after a push on 2 December 2026. It completed with failure: **120 tests, 118 passed, 2 failed**.

The two failures are:

- tests/game-action-bank-handoff.test.mjs, test “compact CRT panels route long-form content through the existing machine-owned dialog”, assertion at line 647. It expects a single literal dialog-map structure for all three panels. The current host deliberately handles selected Pocket object details in a separate conditional branch and gives it a per-object dialog ID; Notebook history and Save Tools retain stable static IDs. QA should update the assertion to verify the public open/close route, selected-object resolution and focus-return behavior without coupling it to the obsolete source layout.
- tests/game-integration.test.mjs, test “Cabinet Forecourt discovery logic and save flow remain covered by the legacy DOM harness”, assertion at line 109. It expects “0 of 3” / “1 of 3”; the current approved quest reports five traces and the actual observed text is “The Three Marks — 1 of 5 traces noticed.” The legacy fake-game browser tests the old isolated app module, not the active canonical index.html/cabinet-host production path. The suite also contains later old three-condition expectations. QA should replace or comprehensively update this obsolete harness rather than merely patch one regex.

Neither failure is evidence that the current runtime should be reverted to three quest conditions or that the dynamic Pocket dialog should be removed. They are nevertheless current CI failures and must be corrected by the QA owner before the integration gate can turn green.

### Exact-current-head QA and Archive / Chromium evidence

**Source tested:** bb21e5158e33f28f83572d6c128c5c1b3d3e3379 (Update archive.js, 2 December 2026). The only source change after the first integration commit is five description edits in data/archive.js; the game runtime and UI remain unchanged.

**QA baseline:** [run #46956603664](https://github.com/ilyaminineli/jihanki-site/actions/runs/46956603664) failed with **120 tests, 118 passed and 2 failed**. The failures are the same stale expectations observed on the previous tested source:
- tests/game-action-bank-handoff.test.mjs expects one static dialogs map for three panels. The host resolves selected Pocket-object details separately using a per-object dialog ID; Notebook history and Save Tools use their own stable entries. QA should test public API behavior, object identity and focus restoration rather than obsolete object-literal shape.
- tests/game-integration.test.mjs expects a three-mark display/progression. Current world/design require five live conditions. The test uses a legacy fake-browser harness, not the active canonical index.html / cabinet host.

**Archive workflow:** [run #46956603734](https://github.com/ilyaminineli/jihanki-site/actions/runs/46956603734) failed in its Archive/reference-integrity job. JavaScript syntax, sitemap, SEO and Cabinet Forecourt world/game-core validation passed. The full legacy regression diagnostic reports the same 118/120 result. The generated offline-shell step then failed with the message "Offline shell manifest is incomplete or stale" and advised running node scripts/build-service-worker-shell.mjs --write. Interface hierarchy/geometry, archive relationships/local assets and media-manifest validation were skipped. The log does not identify a specific stale path.

**Chromium job within that workflow:** passed on desktop **1440×960** and mobile **390×844**. Artifact jihanki-browser-qa-1626 contains report.json, 12 axe reports and screenshots. The report records:
- **0 axe violations** across all 12 scans (cabinet home, Forecourt, Pocket panel, Pocket details dialog, Return Channel and Aokigahara in each viewport); there are 14 axe-incomplete checks across those scans, so human review remains necessary.
- No horizontal overflow, page errors or failed local requests in either viewport.
- All eight action controls have accessible names; desktop Tab navigation reaches all eight with visible 2 px focus outlines. The mobile emulation taps the exercised controls, but deliberately does not run the keyboard Tab sequence.
- Action-control bounds of **36.38×34.92 CSS px desktop** and **27.07×25.99 CSS px mobile**. They pass the script's 24 px minimum; comfortable real-device use and visual recognition remain unverified.
- Pocket-details dialog axe scans pass and close returns focus to the initiating control.
- HOME exits to ordinary machine home, hides/aria-hides/disables the action bank, and reload → PHOTO → photo-02 → FOLLOW RETURN TRACE re-entry preserves the collected Carbon Slip.
- Screenshots cover home, PHOTO category, Forecourt, Pocket, Pocket details dialog, Return Channel and re-entry.

This is browser automation/emulation, not physical-device, screen-reader, actual audio-output or unfamiliar-player acceptance. Axe-incomplete checks require manual review. The test does not exercise pending-transaction/maintenance rejection, Notebook history or Save Tools dialogs, or full screen-reader interaction. Do not mark any JH-UI-001 item solved on this basis alone.

### Earlier, superseded workflow evidence

Earlier run #46949251942 on ee15f900 failed at validator regular-expression syntax and found Pocket accessible-name / relationship script-order browser errors. Current source syntax passes, and the exact-current-head Chromium job passed the tested dialog and relationship-dependent flows. Those earlier failures are historical, not current Chromium failures.

No physical-device run, screen-reader check, audible-playback check or owner playtest was found. No local checkout/test execution is claimed.

## 11. Specialist reconciliation and handoff status

The current source and canonical design spec no longer agree with every specialist handoff. Each role owner must refresh their own canonical handoff and preserve prior round reports as history. The Integration Coordinator does not edit role-owned handoffs.

| Role | Current contribution found | Handoff / follow-up |
| --- | --- | --- |
| Systems Engineer | Active game engine state/condition/save APIs; live five-condition validation; public machine-owned game dialog adapter; machine transition API; Field Impression persistence. | Refresh Systems handoff to exact HEAD. Review older fallback wording in JIHANKI_GAME_ENGINE_INTEGRATION.md and state clearly that Web now consumes the public adapter. Preserve owner decision on Field Impression. |
| Game Designer | Two-scene cabinet experience, physical action mapping, documentary/fictional/interpretive truth layers, Five-condition Three Marks contract, Field Impression scope caveat. | Refresh own handoff and checklist: older handoff still contains three-condition wording; the current design specification is five-condition. |
| Web Developer | Canonical cabinet host, actual round button bank, contextual entry/return, HOME and MEMORY arbitration, Pocket/Notebook/Save Tools machine dialogs, responsive artboard scaling. | Refresh Web handoff: adapter is now implemented and consumed. Complete C1–C4 desktop/mobile/focus/touch testing with screenshots/reproducible evidence. |
| Sound Designer | Shared audio vocabulary, scene profiles, button cue on accepted flagged operate, Carbon Slip pickup sequence, shared mute. | Refresh own handoff against current host/audio source. Audition output and mute on a real browser/device; document any short one-shot tail. |
| QA Engineer | World and host regression suite, browser-qa Playwright/axe flow, archive validators and path-filtered workflows. | Refresh own handoff/report/playtest guide; repair the two exact-head stale tests; run the full suite and archive + Chromium workflows on the resulting current head. |
| Integration Coordinator | Canonical inventory, audit, reconciliation report, Work Board and Feature Registry. | Maintain coordinator docs only; keep original owner-correction item statuses unchanged. |

Historical specialist reports are evidence of prior decisions, not current executable acceptance. Do not overwrite or delete them.

## 12. Priorities and release gates

1. **QA Engineer — release-blocking:** replace the two stale test contracts and cover the production five-condition quest plus the public machine-dialog behavior. Rerun the full suite; do not revert runtime behavior to satisfy legacy fixture assumptions.
2. **Web/Systems owner + QA Engineer — release-blocking:** regenerate the offline shell using node scripts/build-service-worker-shell.mjs --write, review sw-shell.js, then run --check and the complete Archive workflow. The current-head run skipped interface hierarchy/geometry, archive relationships/local assets and media manifest after the shell check failed.
3. **Web Developer + QA Engineer — JH-UI-001 C1–C4:** retain the successful exact-head Chromium coverage and extend it to all scene/button mappings, BACK TO TRACE, pending transaction/maintenance guards, Notebook history and Save Tools dialogs, focus trap/Tab/Escape, desktop/mobile portrait/landscape, and screen-reader/manual review. Review the compact mobile button size on real touch hardware.
4. **Systems Engineer + QA Engineer — C4:** verify public machine adapter contract, active view preservation, focus return, accessible name/heading, focus trap and audio suppression; confirm the game host never calls private openSystemPanel().
5. **Sound Designer + owner — JH-FTR-016:** audition machine cues, scene profiles and mute on actual output; record browser/device and one-shot-tail disposition.
6. **Project owner — JH-OWN-001:** decide include or defer Field Impression for the frozen slice. No agent should infer this approval.
7. **Project owner — JH-OWN-002 / JH-OWN-003:** perform independent playtest only after test and handoff refresh; decide any future review/release approach separately. Do not merge/deploy automatically.

## 13. Git and release boundary

All writes from this integration pass are limited to coordinator-owned documentation on game-design. The branch is 71 commits ahead and one behind main; it is diverged and needs an explicit future comparison before any merge decision. PR #18 is closed, draft and unmerged, and has a different head branch. No PR was reopened or retargeted. No merge or deployment was performed.

**Final recommendation: NOT READY FOR OWNER TESTING.** The cabinet-hosted integration exists, but the current exact-head QA suite is red, archive/browser acceptance on that HEAD is absent, specialist handoffs are stale and JH-UI-001 remains IN_PROGRESS/BLOCKED.