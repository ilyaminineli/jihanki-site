# JIHANKI — Cross-Agent Integration Audit

**Audit date:** 3 December 2026  
**Repository:** [ilyaminineli/jihanki-site](https://github.com/ilyaminineli/jihanki-site)  
**Locked branch:** game-design only  
**Branch HEAD at start of coordinator reconciliation:** 4ac0f233d6b94db4a3ce2c048771a5ed903ed4c6  
**Exact tested application/source candidate:** 4ac0f233d6b94db4a3ce2c048771a5ed903ed4c6  
**Current main HEAD at comparison:** 1181d5e0b69ae85c5ecdcd88d4ea28fa51c29706  
**Branch comparison:** 29 commits ahead / 0 behind main; merge base equals main HEAD  
**Canonical player-facing application:** index.html

The two commits after the tested source candidate and before this reconciliation changed only QA-owned documentation: the QA handoff, playtest guide and QA report. No runtime, test, world-data, CSS, HTML, service-worker or media path changed in those two commits. This audit is based on remote GitHub source and Actions evidence; no local checkout or working-tree status was available.

## 1. Executive finding

**The current game implementation is integrated into the original JIHANKI application.** The canonical index.html remains the only player-facing host. Cabinet Forecourt, Return Channel and Memory Weave are rendered within the existing CRT. The eight original archive selectors, separate eight-button round game-action bank, COIN, HOME, MEMORY / PICK UP and machine-owned #artifact window remain distinct parts of the same cabinet.

Three Marks and Memory Weave are existing implemented investigations, not proposals awaiting construction:

- Three Marks is a fictional mechanism investigation. Its five preparation conditions are separate from the final cycle solution. Power/vibration and the STEADY versus THREE / REST rhythm are independent controls.
- Memory Weave uses five canonical endpoints: photo-251, photo-206, daily-2026-07-25, sound-12 and tunnel.
- Two curated links are present: uno-misaki-two-views (documentary) and uno-misaki-field-to-work (interpretive). Their evidence caveats remain part of the feature contract.
- The active engine requires each connection's endpoints to have been viewed before confirmation. Confirmation is idempotent, saved in game-local state and recorded as a source-provenance-bearing Field Notebook entry.
- The ordinary machine HOME exits game mode while preserving game progress. BACK TO TRACE is the separate in-mode return from a temporary archive view.

**Automated integration verification is green at the exact tested branch HEAD.** QA baseline [47135111407](https://github.com/ilyaminineli/jihanki-site/actions/runs/47135111407) on 4ac0f23 reports 133/133 regression tests with zero failures, skips or TODOs. Archive/Browser run [47135111374](https://github.com/ilyaminineli/jihanki-site/actions/runs/47135111374) passed 14/14 game-core tests, all archive/reference stages, and desktop/mobile Chromium at 1440×960 and 390×844 emulation with zero reported page errors or warnings. The browser flow includes both Memory Weave connection gates, Notebook persistence/caveats, reopening canonical sources from recent Notebook entries and full history, returning to the exact Notebook context with opener focus restored, HOME/re-entry and ArrowLeft/ArrowRight hotspot focus cycling.

**This is ready for owner testing, not release approval.** No uncoached participant session has occurred. Physical-device ergonomics, real assistive-technology use, owner visual acceptance and audible playback remain outstanding. The original JH-UI-001 ledger remains C1–C4 IN_PROGRESS and C5 BLOCKED. No correction is marked SOLVED or DEFERRED.

## 2. Audit method and evidence boundary

The following were inspected on the locked branch: WORK_BOARD.md; FEATURE_REGISTRY.md; all five specialist handoffs; the handoff/report and playtest documents; the owner-correction index and full JH-UI-001 brief; the Machine Integration Contract; Art Game Direction; the design bible; Cabinet Forecourt and gameplay direction documents; Development Milestones; Archive-Driven Gameplay Vision and Execution Plan; Figma concept notes; index.html; active cabinet host, machine, engine, state/save and audio sources; world data; production CSS and layout source; browser QA script; focused game and archive-connection tests; latest Actions run, jobs and artifact; branch comparison and PR #18 metadata.

The owner-correction index lists JH-UI-001 as the only detailed correction brief relevant to this slice. Its original item ledger is authoritative. The brief requires actual correction and exact-commit integration evidence before an item is marked SOLVED; visible UI corrections also require relevant real-browser/device evidence. This audit did not edit the originating brief or change any correction status.

Remote GitHub inspection only was available. No claim is made about local git status, unstaged files, local test execution, a physical cabinet, physical handset, real screen-reader session or audible output session.

## 3. Architecture and visitor-facing application

The binding architecture decision is satisfied in source:

- index.html is the canonical application. Its original machine canvas is 904 × 1656 logical units.
- The CRT at #screen / #screen-content is the active scene and archive surface.
- The game host renders the three scenes inside the existing CRT. The game engine, world data, save modules and CSS are internal implementation boundaries, not a second application.
- The existing #artifact / #artifact-content dialog is the only approved expanded machine content surface. The Systems-owned JIHANKI_MACHINE.openGameDialog / closeGameDialog API is consumed by the host for long-form Pocket details, Field Notebook history and Save / Status tools.
- game.html is a redirect-only compatibility endpoint, not a playable game destination.
- No separate game homepage, shell, iframe, global navigation or duplicate archive selector bank is present in the canonical player route.
- Figma gameplay layouts remain conceptual only. No coordinates, CRT partitions, slot cards, colours, labels, mock artwork or proposed Refund / Archive / lever / service-lock controls were copied into production.

Relevant sources: [index.html](https://github.com/ilyaminineli/jihanki-site/blob/game-design/index.html), [cabinet-host.mjs](https://github.com/ilyaminineli/jihanki-site/blob/game-design/js/game/cabinet-host.mjs), [machine.js](https://github.com/ilyaminineli/jihanki-site/blob/game-design/js/machine.js), [JIHANKI Machine Integration Contract](https://github.com/ilyaminineli/jihanki-site/blob/game-design/docs/project/JIHANKI_MACHINE_INTEGRATION_CONTRACT.md).

## 4. Feature inventory and verdict

The canonical registry is expanded in [FEATURE_REGISTRY.md](../agents/FEATURE_REGISTRY.md). The following is the cross-agent integration verdict, not a claim that every manual acceptance gate has passed.

| Feature | Runtime and visitor access | Current verdict | Remaining acceptance / limitation |
| --- | --- | --- | --- |
| JH-FTR-001 — Persistent cabinet host | index.html opens the original cabinet; game host mounts content into #screen-content. | Implemented and browser-verified in tested home/game routes. | Broader everyday archive and physical-device regression remains owner-facing. |
| JH-FTR-002 — Original archive selectors | Eight existing tall native buttons open VIDEO, PHOTO, UTAU, DOCS, MUSIC, SOUND, NOTES and PERF categories. | Implemented; complete category-by-category browser verification pending. | Verify all category routes, keyboard/focus and exact return behaviour; never repurpose the selectors as game controls. |
| JH-FTR-003 — Contextual trace entry | Normal JIHANKI home → PHOTO → canonical photo-02 → FOLLOW RETURN TRACE. | Implemented and browser-verified. | Uncoached first-discovery and saved-state comprehension remain untested. |
| JH-FTR-004 — Cabinet Forecourt | Follow the contextual trace; inspect CRT hotspots or use the round action bank. | Implemented and browser-verified. | Visual readability, physical control recognition and uncoached comprehension remain open. |
| JH-FTR-005 — Return Channel | Forecourt SEAM action opens the machine-interior scene in the same CRT. | Implemented and browser-verified. | Manual comprehension of the mechanism and complete physical input acceptance remain open. |
| JH-FTR-006 — Eight-button game-action bank | Existing round buttons #game-action-1…8; labels and accessible names are assigned for each scene. | Implemented; automated browser coverage is partial across the 3 × 8 scene/action map. | Verify all 24 current scene mappings, icon recognition and real touch/screen-reader use. |
| JH-FTR-007 — CRT hotspots | Scene-authored native buttons dispatch world actions. ArrowLeft/ArrowRight cycle focus among visible/enabled stage hotspots when one is focused. | Implemented and browser-verified in tested Forecourt and Memory Weave routes. | Automated arrow-key checks cover next/previous/wrap; physical keyboard and broader assistive-technology acceptance remain open. |
| JH-FTR-008 — Contextual return controls | FOLLOW RETURN TRACE enters the game; BACK TO TRACE restores the prior game view after temporary archive browsing. | Implemented and browser-verified in the investigated route. | Owner should verify the wider selector/category matrix and all return contexts. |
| JH-FTR-009 — COIN archive credit | #coin-button remains the machine credit input, not game currency. | Implemented in machine source. | Accepted/rejected transaction and game-mode interaction checks remain owner/browser acceptance. |
| JH-FTR-010 — HOME / Escape lifecycle | Physical HOME and active-game Escape call the machine-owned exit path; game save is preserved. | Implemented; HOME/re-entry browser path verified. | Full Escape, focus, maintenance and pending-transaction guard acceptance remains open under C1. |
| JH-FTR-011 — MEMORY / PICK UP arbitration | Forecourt retrieves the Carbon Slip once; Return Channel opens Pocket; machine purchase/service guards retain priority. | Implemented in host and machine integration. | Full accepted/rejected purchase, service and repeated pickup matrix needs manual verification. |
| JH-FTR-012 — Pocket, Notebook, Status and machine dialogs | Concise CRT panels; long-form Pocket details, Notebook history and Save / Status tools use the existing #artifact through the public machine adapter. | Implemented; current Notebook/history route has browser evidence. | Verify every dialog type, wide view, focus trap/restore, close/Escape/Tab, screen-reader announcements and mobile fit. |
| JH-FTR-013 — Three Marks | Return Channel uses five preparation conditions and a separate THREE / REST solution condition; STEADY is a reversible non-completing result. | Implemented; engine/data validation and automated regression pass. | Uncoached player reasoning, complete mechanism retry and owner acceptance remain open. |
| JH-FTR-014 — Game-local save | Save, recovery, export/import and reset use a separate versioned game-save namespace. | Implemented; automated save/provenance tests and browser re-entry persistence pass. | Owner should verify import/recovery/reset on target browsers and confirm archive data remains unaffected. |
| JH-FTR-015 — Separation from archive transactions | Game inventory and save remain separate from archive Collection, credits, receipts, stock and canonical records. | Implemented in source and save validation. | Manual cross-system purchase/collection acceptance remains open. |
| JH-FTR-016 — Shared machine audio | Game profiles and machine cues use the single JIHANKI_AUDIO owner; sound-12 is a canonical archive recording, not a machine cue. | Implemented at source/API boundary. | Actual playback, global mute, local record mute, interruption, recovery and device audition remain unverified. |
| JH-FTR-017 — Maintenance/service priority | Machine maintenance and transaction guards take priority over game actions. | Implemented in machine/host guards. | Full interactive conflict matrix across pointer, keyboard and touch remains open. |
| JH-FTR-018 — Visitor Field Impression | Optional 500-character interpretive composer persists only in the game Field Notebook. | Implemented but blocked on owner scope decision JH-OWN-001. | Do not make it required or treat it as a canonical Note; owner must explicitly include or defer it. |
| JH-FTR-019 — Standalone game page | game.html redirects to index.html; there is no supported separate-game route. | Rejected as player-facing architecture. | Keep rejected; do not restore a separate shell, launcher or iframe. |
| JH-FTR-020 — Memory Weave / Uno-Misaki scene | Forecourt THREADS opens the in-CRT table; five canonical records open in the ordinary archive viewer and return through BACK TO TRACE. | Implemented and browser-verified. | Uncoached discovery and source comprehension remain open. |
| JH-FTR-021 — Evidence-gated archive relationships | Two authored connections require all endpoints to be viewed; confirm is repeat-safe and persistent. | Implemented and browser-verified; focused tests pass. | Player must understand the two evidence types and their caveats without coaching. |
| JH-FTR-022 — Source-linked game Field Notebook discoveries | Connection ID, endpoint sourceRecordIds, truth layer and caveat persist in the game Notebook entry. Recent CRT entries and full history in the existing #artifact window now show canonical source actions. | Implemented and verified at automated/browser level. | QA 133/133 and Archive/Browser run 47135111374 verify source actions from recent entries and full history, canonical archive record opening, Notebook-specific return, and opener focus restoration. Uncoached understanding/value remains untested. |

### Memory Weave source and caveat integrity

The game-wide archive register contains six IDs: the Forecourt entry anchor photo-02 plus the five Memory Weave endpoints. The Memory Weave scene itself has exactly five connection endpoints. Do not misrepresent the global 6 / 6 counter as a sixth Memory Weave source.

The documentary relationship uno-misaki-two-views uses photo-251 and photo-206. It supports two views of the same named tunnel visit; it does not establish exact capture order or a frame-by-frame route.

The interpretive relationship uno-misaki-field-to-work uses daily-2026-07-25, sound-12 and tunnel. It relates a dated field visit, a bicycle-bell recording and the later audiovisual work. It does not prove that the bicycle bell is audible in the finished video. sound-12 remains an archive record, not an added machine cue.

Supporting source: [world.json](https://github.com/ilyaminineli/jihanki-site/blob/game-design/data/game/world.json), [game-engine.js](https://github.com/ilyaminineli/jihanki-site/blob/game-design/js/game-engine.js), [game-state.js](https://github.com/ilyaminineli/jihanki-site/blob/game-design/js/game-state.js), [game-archive-connections.test.mjs](https://github.com/ilyaminineli/jihanki-site/blob/game-design/tests/game-archive-connections.test.mjs).

## 5. Physical cabinet and control audit

Coordinates below are logical 904 × 1656 machine-artboard coordinates from the active production CSS. The original cabinet is scaled responsively by the existing machine layout code. The layout measurement export is reference material only; active production positions are declared in machine-shell.css and game-action-buttons.css.

| Control / physical location | DOM identity | Position and size (logical artboard px) | Accessible name and visibility | Actual action / owner / verification |
| --- | --- | --- | --- | --- |
| CRT | #screen / #screen-content | x=176.91, y=134.87; 549.18 × 431.25 | Persistent display surface; content changes between normal home, archive and game scenes. | Machine owns display; Web game host mounts scenes. Exact route browser-tested; visual/device acceptance open. |
| VIDEO selector (upper-left row) | #video | x=80.44, y=630.5; 143.13 × 246.5 | Visible VIDEO; aria-label “Browse video archive”; category button. | Opens video archive; Machine owns route. Full category matrix pending. |
| PHOTO selector (upper row, second) | #photo | x=239.44, y=630.5; 143.13 × 246.5 | Visible PHOTO; aria-label “Browse photo archive”. | Opens photo archive; canonical photo-02 entry route browser-tested. |
| UTAU selector (upper row, third) | #note | x=398.44, y=630.5; 143.13 × 246.5 | Visible UTAU; aria-label “Browse UTAU archive”. | Opens UTAU archive; category-by-category browser check pending. |
| DOCS selector (upper-right row) | #yokai | x=557.44, y=630.5; 143.13 × 246.5 | Visible DOCS; aria-label “DOCS — Browse documents archive”. | Opens documents; full route matrix pending. |
| MUSIC selector (lower-left row) | #music | x=81.44, y=951.5; 143.13 × 246.5 | Visible MUSIC; aria-label “Browse music archive”. | Opens music archive; full route matrix pending. |
| SOUND selector (lower row, second) | #sound | x=240.44, y=951.5; 143.13 × 246.5 | Visible SOUND; aria-label “Browse sound archive”. | Opens sound archive; audible device acceptance separate. |
| NOTES selector (lower row, third) | #text | x=399.44, y=951.5; 143.13 × 246.5 | Visible NOTES; aria-label “Browse notes archive”. | Opens notes index; full route matrix pending. |
| PERF selector (lower-right row) | #other | x=558.44, y=951.5; 143.13 × 246.5 | Visible PERF; aria-label “PERF — Browse performance archive”. | Opens performance archive; full route matrix pending. |
| COIN | #coin-button | x=776.12, y=774.88; 62.76 × 60.24 | Native button; aria-label “Insert coin”; always machine-owned. | Archive-credit input only; never game currency. |
| HOME | #home-button | x=750.1, y=1234.22; 114.8 × 73.57 | Native button; aria-label “Home”. | In game mode exits to ordinary JIHANKI home through JIHANKI_MACHINE.exitGameMode(); progress is not reset. Maintenance/transaction guards remain. |
| MEMORY / PICK UP | #memory-button | x=174.92, y=1354.35; 553.15 × 172.3 | Native button with visible text “MEMORY / PICK UP”. | Retrieves Carbon Slip in Forecourt or opens Pocket in Return Channel. Purchase/service guards and repeat safety apply. |
| Game action 1 | #game-action-1 / button_1 | x=126, y=883; 62.76 × 60.24 | Dynamic aria-label/title; decorative SVG; hidden outside valid active scene. | Forecourt FACE / Return Channel RELAY / Memory Weave PORTAL. |
| Game action 2 | #game-action-2 / button_2 | x=282, y=883; 62.76 × 60.24 | Same dynamic accessible-name pattern. | Forecourt PHOTO / Return Channel PIPE / Memory Weave INTERIOR. |
| Game action 3 | #game-action-3 / button_3 | x=437, y=883; 62.76 × 60.24 | Same dynamic accessible-name pattern. | Forecourt LISTEN / Return Channel USE SLIP / Memory Weave DIARY. |
| Game action 4 | #game-action-4 / button_4 | x=593, y=883; 62.76 × 60.24 | Same dynamic accessible-name pattern. | Forecourt SEAM / Return Channel COOLING / Memory Weave BELL. |
| Game action 5 | #game-action-5 / button_5 | x=126, y=1213; 62.76 × 60.24 | Same dynamic accessible-name pattern. | Forecourt THREADS / Return Channel COMPARE / Memory Weave WORK. |
| Game action 6 | #game-action-6 / button_6 | x=282, y=1213; 62.76 × 60.24 | Same dynamic accessible-name pattern. | Forecourt STATUS / Return Channel CYCLE / Memory Weave LINK / VIEWS. |
| Game action 7 | #game-action-7 / button_7 | x=437, y=1213; 62.76 × 60.24 | Same dynamic accessible-name pattern. | Forecourt POCKET / Return Channel POCKET / Memory Weave LINK / FIELD. |
| Game action 8 | #game-action-8 / button_8 | x=593, y=1213; 62.76 × 60.24 | Same dynamic accessible-name pattern. | Forecourt NOTEBOOK / Return Channel NOTEBOOK / Memory Weave RETURN. |
| Machine artifact window | #artifact / #artifact-content | Existing centered responsive machine overlay; standard mode is default, optional desktop-wide mode. | role=dialog, aria-modal=true; visible machine heading becomes accessible name; close and WIDE VIEW controls. | Public machine-owned game dialog adapter; focus/lifecycle/audio remain Machine-owned. Browser automation covers selected routes, not all manual acceptance. |
| Machine announcer | #machine-announcer | Screen-reader-only; no cabinet geometry. | role=status, aria-live=polite, aria-atomic=true. | Host/machine status announcements; actual assistive-technology output not tested. |

### Action-bank state and accessibility

The eight original archive selectors and eight round game actions are separate DOM/control systems. The game-action bank starts hidden, aria-hidden and disabled. The host makes it visible only while an active supported game scene is displayed, with no maintenance state and no open artifact dialog. Each button receives its scene-specific accessible name and title; its SVG pictogram is decorative. Missing or disabled scene actions remain disabled.

The active maps contain 24 scene/button assignments across the three scenes. The game host supports 1–8 shortcuts and left/right focus cycling between visible enabled CRT stage hotspots only when a hotspot is already focused. Text inputs, textareas, selects and editable content retain native arrow-key behaviour; arrows outside a focused hotspot are not intercepted. The browser script verifies next/previous and wrap-around at both tested viewports. Mobile-emulated target measurements are 27.07 × 25.99 CSS px and desktop measurements are 36.38 × 34.92 CSS px; these are measured emulation results, not physical touch-comfort acceptance.

## 6. Cross-agent implementation and ownership reconciliation

| Role | Current integrated contribution | Handoff / coordination finding |
| --- | --- | --- |
| Systems Engineer | Engine/state/save contract, canonical archive provenance validation, recovery/import validation and machine-owned HOME/dialog adapter. | Current handoff top section still records an older QA failure (132/133) on a previous SHA. Refresh its exact-head verification and the Systems integration guide's remaining stale prose. Do not change Web/QA-owned files. |
| Game Designer | Three Marks design, Memory Weave source/connection contract, and prepared no-spoiler uncoached playtest protocol. | Handoff still cites earlier shell-validation failure and earlier browser workflow. The protocol is prepared, not played. Refresh evidence after the current green QA workflow; preserve the human-testing gate. |
| Web Developer | Existing cabinet host/control mappings, compact CRT presentation, game dialog adoption and ArrowLeft/ArrowRight hotspot focus navigation; regenerated offline shell. | Handoff still says the arrow-key behavior has no dedicated browser assertion, but QA's 1c3af browser test now verifies it. Refresh handoff to current test evidence. |
| Sound Designer | Single JIHANKI_AUDIO contract; declarative scene/cue map; distinctions between machine mute and foreground archive media; sound-12 archive-only semantics. | Latest handoff still cites prior shell failure and 99b6 CI. Refresh against the current successful workflow; audible/device test remains open. |
| QA Engineer | 133-test regression diagnostic, 14 game-core tests, integrated Chromium route, keyboard hotspot focus tests, archive/reference validation and QA report/guide. | Current QA report, playtest guide and handoff are refreshed to run 47125530253 and the 1c3af candidate. No human session is claimed. |

Specialists own their own handoffs. The Integration Coordinator updates only the shared Work Board, Feature Registry and coordinator integration documents. No specialist handoff or owner correction was edited by this integration update.

## 7. Contradictions and controlling source

| Discrepancy | Stale claim / record | Controlling evidence and resolution |
| --- | --- | --- |
| Old source and branch baseline | Board/audit refer to runtime 3bf9d72, old documentation baseline and 202 ahead / 1 behind main. | Current branch is 3c7da7f; code/test candidate is 1c3afc5; branch is 26 ahead / 0 behind main. Board and reports updated accordingly. |
| Registry coverage | Registry contained only JH-FTR-020–022 while Work Board already tracked JH-FTR-001–022. | Restore the existing stable FTR-001–019 entries from source-backed inventory and reconcile all 22 entries in the single canonical registry. |
| Previous QA and Archive failures | Old coordinator docs cite 118/120, stale shell, skipped archive steps and an old browser artifact. | Current workflow 47125530253 on 1c3afc5 passes: 133/133 regression, 14/14 game-core, archive/reference integrity and Chromium. Old results remain historical, not current blockers. |
| Web dialog adapter | Historical Web handoff passages say the public machine adapter does not exist. | Current Systems contract and machine.js expose openGameDialog/closeGameDialog; active host uses them. The latest Web handoff acknowledges this; preserve that implementation. |
| Arrow-key hotspot evidence | Web's latest implementation handoff says the new behavior lacks a dedicated assertion. | QA commit 1c3af and browser workflow 47125530253 cover left/right movement and both wrap directions. Web handoff needs owner refresh. |
| Sound and archive validation | Sound handoff cites archive workflow 1783 failing at the generated shell check. | Web regenerated sw-shell.js; current archive workflow 1788 passes shell, interface, archive/relationships/local assets and media manifest. Audible playback remains untested. |
| Field Notebook source revisit | Engine data previously stored sourceRecordIds without visitor-facing navigation. | Commit 32c839c2 adds source buttons to recent and full-history Notebook entries; run 47135111374 verifies opening canonical records via the existing archive viewer, returning to the Notebook context and restoring focus. The Game Designer's moderator protocol and Web/QA role handoffs must be refreshed; unfamiliar-player comprehension remains open. |
| Global source count | A global 6 / 6 display can be mistaken for six Memory Weave endpoints. | The game-wide list is photo-02 plus the five Memory Weave endpoints; each connection has its own 2- or 3-endpoint prerequisite list. |
| Field Impression scope | Existing optional UI/API can be misread as owner-approved frozen-slice scope. | JH-OWN-001 is still blocked. Feature exists as optional game-local interpretive state, not a required quest or canonical archive note. |
| PR/release metadata | Historical audit describes branch divergence and PR #18 as if it were a game-design review path. | Current branch is 26 ahead / 0 behind. PR #18 is closed, draft, unmerged and points from docs/art-game-direction-and-milestones, not game-design. No merge/deploy approval is implied. |

## 8. Exact verification evidence

### Exact tested branch head

[QA baseline 47135111407](https://github.com/ilyaminineli/jihanki-site/actions/runs/47135111407) and [Archive/Browser workflow 47135111374](https://github.com/ilyaminineli/jihanki-site/actions/runs/47135111374) both tested `4ac0f233d6b94db4a3ce2c048771a5ed903ed4c6` on `game-design` and completed successfully.

- QA baseline: 133 tests, 133 passed, 0 failed, 0 skipped, 0 TODO.
- Archive/reference integrity job `144354985839`: PASS all stages, including syntax, sitemap, SEO/routes, 14/14 game-core, full 133-test regression diagnostic, offline-shell manifest, interface hierarchy/shell geometry, archive/relationships/local assets and media manifest.
- Offline shell: all 68 discovered dependencies covered.
- Archive validation: 361 runtime archive records/relationships/local paths validated; media manifest covers 341 assets.
- Desktop/mobile Chromium job `144354984888`: PASS at desktop 1440 × 960 and mobile/touch emulation 390 × 844. Browser report: two viewports, zero reported errors, zero warnings.
- The tested route covers Forecourt/Three Marks, both Memory Weave connection gates, confirmations, saved IDs/provenance/truth layers/caveats, Notebook and full history, HOME hidden/aria-hidden/disabled action bank state, PHOTO re-entry and return to Forecourt.
- Notebook revisit checks: recent entries expose their own canonical source records; activating sound-12 opens the canonical archive viewer; BACK TO FIELD NOTEBOOK restores the same CRT Notebook panel and returns focus to the source action. Full history repeats this with photo-251 and restores focus to the history opener.
- ArrowLeft/ArrowRight hotspot focus checks include next, previous and wrap at both ends. They move focus only; they do not activate a hotspot.
- Axe-core reported zero violations in the tested Memory Weave, Notebook and Notebook-history contexts at both viewports. This is automated scanning, not a full WCAG audit or assistive-technology acceptance.
- Browser artifact: [jihanki-browser-qa-1793](https://github.com/ilyaminineli/jihanki-site/actions/runs/47135111374/artifacts/15738372364), artifact ID `15738372364`.

The Notebook revisit implementation was committed as `32c839c2704ef4eb012725482fe6f184008b7619`; the generated offline-shell fingerprint refresh was committed as `4ac0f233d6b94db4a3ce2c048771a5ed903ed4c6`. The final tested branch head is `4ac0f23`. This audit update is coordinator-owned documentation only and is not represented as application source.

### Verification that is not complete

No unfamiliar-player session; physical device; real screen-reader/assistive-technology session; owner visual review at portrait/landscape and target zoom; audible archive playback; actual machine-audio mute/stop/recovery test; or physical control ergonomic test is claimed. Automated browser emulation and axe scans do not substitute for these checks.

## 9. Prioritised remaining work

1. **P0 — Uncoached player evaluation.** Refresh the Game Designer's moderator protocol to the new Notebook source-reopen path, then test both Three Marks and Memory Weave without coaching. Record unprompted route discovery, participant wording, hypotheses, five-source comprehension, documentary/interpretive caveats, global 6 / 6 understanding, whether source actions make Notebook discoveries genuinely revisitable, browser/device/input, viewport, timing and reproducible friction. Do not show moderator answers.
2. **P0 — Owner correction acceptance.** Keep JH-UI-001 C1–C4 IN_PROGRESS and C5 BLOCKED until original item criteria are met with the exact commit and relevant browser/device evidence. Complete the remaining HOME, control recognition, visual parity, artifact-window wide/readability and integrated acceptance matrix.
3. **P1 — Physical and assistive technology.** Test physical touch ergonomics and real keyboard/focus/reading paths on intended devices; conduct actual screen-reader/assistive-technology review. Axe/Playwright are not substitutes.
4. **P1 — Sound acceptance.** Audition actual record playback and verify global machine mute, record-local mute, media binding, cue interruption/recovery and sound transitions through the single shared audio owner.
5. **P1 — Resolve owner decision.** Obtain explicit JH-OWN-001 include/defer decision for optional Field Impression before expanding its scope.
6. **P2 — Revisit usability.** The direct source-reopen path is now implemented in the existing Notebook views. Use player observations to decide whether its labels, placement and return context are understandable and useful; make no further UI expansion without evidence.
7. **Deferred.** No additional archive cluster, room, quest, player-authored hypothesis editor, collectible type or sound-led puzzle until the two current investigations pass player testing and source review.

## 10. Git, branch and release boundary

Notebook source-revisit implementation commit: `32c839c2704ef4eb012725482fe6f184008b7619`. Generated offline-shell fingerprint refresh commit: `4ac0f233d6b94db4a3ce2c048771a5ed903ed4c6`. All coordinator writes are constrained to game-design. The branch fast-forwards main and is 29 commits ahead / 0 behind; this is repository comparison evidence, not merge approval. PR #18 is closed, draft and unmerged, and does not target game-design. No alternate branch, merge, deployment, reset, force-push, history rewrite or change to main was performed.

**Recommendation: READY FOR OWNER TESTING.** Automated integration, archive/reference integrity and the current desktop/mobile Chromium candidate pass. This recommendation authorises the next human-validation phase only; it is not release, merge or deployment approval.
