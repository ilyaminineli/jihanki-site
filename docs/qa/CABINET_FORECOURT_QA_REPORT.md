# JIHANKI — Current QA Report

## Current exact-head verification — 19 December 2026

**Runtime candidate:** [`3792594592b057c35817680987725bbbc9f8e4fc`](https://github.com/ilyaminineli/jihanki-site/commit/3792594592b057c35817680987725bbbc9f8e4fc), branch `game-design`. The later commits in this documentation refresh change only documentation; the runtime candidate remains the tested source baseline.

### Automated regression and archive integrity

- QA baseline [run #50412853926](https://github.com/ilyaminineli/jihanki-site/actions/runs/50412853926): **336/336** tests passed.
- Archive/Browser [run #50412853903](https://github.com/ilyaminineli/jihanki-site/actions/runs/50412853903): **72/72** production game tests, **10/10** additional game validation tests and **336/336** full regression tests passed.
- Archive/reference integrity passed for **384 runtime archive records**, relationships, local asset paths, Markdown relative links/anchors and HTML/script references.
- Generated document indexes, modular reader contract, offline shell, interface hierarchy/shell geometry and the **365-asset** media manifest passed.

### Integrated desktop/mobile Chromium

- Desktop/mobile Chromium passed **14/14** browser checks across two game viewports, with zero reported errors or warnings.
- Browser artifact: [jihanki-browser-qa-3237](https://github.com/ilyaminineli/jihanki-site/actions/runs/50412853903/artifacts/17278341821).
- These are automated browser results, not physical-device, actual screen-reader, audible-output or unfamiliar-player acceptance.

### Current interaction-source findings

- The production action bank has a fixed registry of eight labels: **INSPECT, FOLLOW, LISTEN, COMPARE, LOCATE, PRESERVE, CONTEXT, RETURN**. Targets and availability resolve against the current scene/panel; labels are not remapped per scene.
- **CONTEXT** opens PERSONAL TOOLS, including POCKET, FIELD NOTEBOOK and SAVE / STATUS. The Notebook is therefore reachable without first returning to Yard; whether a first-time visitor discovers this route remains untested.
- The production registry differs from the owner-preferred grammar documented in Gameplay Direction. No remapping is authorised by this QA refresh; owner review and real-cabinet testing remain open.
- The 4 December AI-assisted walkthrough now carries a current-source appendix correcting its superseded implementation premises for AI-WALK-02 and AI-WALK-06. It remains source analysis, not participant evidence.

### Current QA disposition

The candidate is **READY FOR HUMAN / DEVICE ACCEPTANCE**, not accepted as a finished experience. The M11 primary uncoached round, the separate M11.5 control study, physical-device ergonomics, actual keyboard/screen-reader sessions, audible-output checks and owner decisions remain open. M16-A09 remains a human acceptance gate; M17 remains blocked. No release/merge/deployment approval is implied.

**QA refresh scope:** this report update is documentation-only. No runtime, CSS, HTML, archive data, media, game save, browser script or automated test was changed in this refresh.

---

**Date:** 19 December 2026  
**Role:** QA Engineer  
**Status:** **Latest source-verified runtime candidate passes automated regression, archive/reference integrity and desktop/mobile Chromium.** This is not unfamiliar-player, physical-device, assistive-technology, audible-playback or owner acceptance.  
**Repository:** ilyaminineli/jihanki-site  
**Locked write branch:** game-design only  
**Latest source-verified runtime candidate:** [`3792594592b057c35817680987725bbbc9f8e4fc`](https://github.com/ilyaminineli/jihanki-site/commit/3792594592b057c35817680987725bbbc9f8e4fc)  
**Exact-head QA baseline:** [run #50412853926](https://github.com/ilyaminineli/jihanki-site/actions/runs/50412853926) — **336/336** tests passed.  
**Exact-head Archive/Browser workflow:** [run #50412853903](https://github.com/ilyaminineli/jihanki-site/actions/runs/50412853903) — **72/72** production game tests, **10/10** additional game validation tests, **336/336** full regression tests, archive/reference integrity and desktop/mobile Chromium passed.  
**Archive/browser evidence:** 384 runtime archive records and relationships; 365 assets; Chromium 14/14 checks, two game viewports, zero reported errors/warnings. Artifact [jihanki-browser-qa-3237](https://github.com/ilyaminineli/jihanki-site/actions/runs/50412853903/artifacts/17278341821).  
**Current QA documentation:** report, collaborator playtest guide and QA-owned handoff aligned to the verified runtime candidate. The documentation commits after the candidate do not alter runtime source.  
**Canonical player-facing application:** index.html; game CRT is #screen-content; existing machine-owned #artifact remains the only expanded dialog surface.  
**Local checkout:** unavailable. No local git status, local Node execution or clean-working-tree claim is made.  
**Release state:** no merge, deployment or release approval performed.

## Historical exact-head verification — 3 December 2026 (superseded)

### Automated regression and integration

- Full legacy regression diagnostic on exact HEAD 1c3afc5: **133 tests, 133 passed, 0 failed, 0 skipped, 0 TODO**.
- Cabinet Yard game-core validation on exact HEAD: **14/14 passed**.
- QA-owned selector-layout matcher accepts the existing multiline setAttribute call; no production selector behavior was changed.
- scripts/browser-qa.mjs covers Memory Weave and the latest Web-owned CRT hotspot arrow-navigation behavior. No production runtime module, scene data, archive record, CSS, service-worker manifest or machine markup was changed by QA.

### Integrated desktop/mobile Chromium

- Chromium job 144320752198 in workflow #47125530253: **PASS** on exact HEAD 1c3afc5.
- Desktop viewport: **1440 × 960**. Mobile/touch emulation: **390 × 844**.
- Browser artifact 15732740454 records two viewports, zero page errors and zero warnings.
- Yard stage hotspot keyboard navigation is tested in each viewport: ArrowRight advances to the next visible/enabled hotspot; ArrowLeft returns to the previous; ArrowLeft from the first wraps to the last; ArrowRight from the last wraps to the first. The test verifies focus only and does not activate a hotspot.
- The current Three Marks/Return Channel and Memory Weave route runs inside the original JIHANKI application. Memory Weave opens all five canonical investigation endpoints: photo-251, photo-206, daily-2026-07-25, sound-12 and tunnel.
- Each source is opened in the existing archive viewer and returned to the in-CRT investigation through BACK TO TRACE.
- The documentary connection remains gated until photo-251 and photo-206 have both been viewed. The interpretive connection remains gated until daily-2026-07-25, sound-12 and tunnel have all been viewed.
- Both confirmed connection IDs persist: uno-misaki-two-views and uno-misaki-field-to-work. Repeated confirmation does not duplicate the two discovery entries.
- Notebook persistence checks verify exactly two connection-discovery entries, their truth layers, exact sourceRecordIds arrays and caveats:
  - Documentary: photo-251 and photo-206; the photographs do not establish the exact order or route.
  - Interpretive: daily-2026-07-25, sound-12 and tunnel; the field-to-work interpretation does not prove that the bicycle bell is audible in the finished video.
- The Field Notebook and history dialog are opened through the existing Yard NOTEBOOK action and machine-owned dialog adapter. Both entries and caveats are checked on first visit and after reload.
- Physical HOME returns to ordinary machine home; the game action bank becomes hidden, aria-hidden and disabled. Re-entry through PHOTO → photo-02 → FOLLOW RETURN TRACE restores Memory Weave with viewed record IDs and both confirmed connections.
- The evidence-table counter is **6 / 6 SOURCES READ**. This is the game-wide six-record register: Yard entry photograph photo-02 plus the five Memory Weave endpoints. It is not a sixth Memory Weave endpoint; the five thread endpoints are asserted separately by exact ID.
- The browser run reports no horizontal page overflow and zero axe-core violations in the tested Memory Weave scene, Notebook panel and Notebook history dialog at both viewports. Axe-core is automated scanning, not a full WCAG audit or assistive-technology acceptance.
- The eight round action targets measured 36.38 × 34.92 CSS px at 1440 × 960 and 27.07 × 25.99 CSS px at 390 × 844 emulation. These are browser measurements, not physical-touch acceptance.

### Full archive/reference and generated-shell validation

All steps passed in workflow #47125530253, archive job 144320751745:

1. JavaScript syntax check.
2. Public sitemap generation/check.
3. SEO metadata and public route validation.
4. Cabinet Yard world/game-core tests — 14/14.
5. Full legacy regression diagnostic — 133/133.
6. Generated offline-shell validation.
7. Interface hierarchy and shell geometry.
8. Archive, relationships and local assets.
9. Media manifest.

The previous generated offline-shell blocker was resolved by the Web-owned update that regenerated sw-shell.js and removed the manifest mismatch. QA did not edit the service-worker generator or generated shell. The full archive run now passes.

## Historical task and owner-correction status — 3 December 2026

- QA task scope: JH-QA-001 (exact-head regression and integrated browser/device QA) and JH-QA-003 (QA evidence/report/handoff refresh). JH-QA-002 remains accepted and was not changed.
- Feature coverage: JH-FTR-020 Memory Weave; JH-FTR-021 evidence-gated archive connections; JH-FTR-022 source-linked Field Notebook discoveries; broader current game and machine regression.
- Reviewed docs/implementation/owner-correction-briefs/README.md and the full applicable JH-UI-001 brief. C1–C4 remain IN_PROGRESS; C5 remains BLOCKED. No correction was marked SOLVED or DEFERRED. QA does not own the originating resolution ledger.
- Reviewed the Game Designer's moderator-only docs/design/INVESTIGATION_COMPREHENSION_PLAYTEST.md. It is an uncoached participant protocol for Three Marks and Memory Weave; no participant session has yet been conducted.

## Remaining acceptance gates

1. Conduct the moderator-led, uncoached evaluation of Three Marks and Memory Weave using the Game Designer's protocol. Record exact tested HEAD, participant familiarity, browser/device/input, viewport, spontaneous actions, verbatim explanations, observed friction and timing. Do not coach or show the moderator-only reference section.
2. Complete physical-device checks; 390 × 844 is Chromium/touch emulation, not a physical handset.
3. Complete actual screen-reader/assistive-technology and manual keyboard/focus/reading checks. Zero axe violations does not prove these.
4. Verify audible playback, mute behavior and audio transitions on hardware with an output device. No audible-playback acceptance is claimed.
5. Keep JH-UI-001 C1–C4 IN_PROGRESS and C5 BLOCKED until the original brief's acceptance criteria and owner evidence are satisfied.

---

## Historical gameplay stabilization before M2 — superseded by current M2 verification

The current `game-design` branch contains a P0 Three Marks rework newer than every Actions/browser run documented below. The discovery remains optional to enter, but comparison now requires five conditions: Carbon Slip collected, relay plate inspected, written pipe clue acknowledged with LISTEN, Carbon Slip seated, and cooling relay active at comparison time. The runtime rechecks all conditions when COMPARE is activated; switching the relay off after readiness prevents completion until it is reactivated. A text-first CRT mechanism readout and missing-step guidance have also been added.

Pocket details now examine one selected object at a time. The machine-owned dialog receives its accessible name from the current visible heading; game-dialog content has a separate stylesheet from the shared artifact shell. The previous Pocket foreground contrast token was raised, but this improvement has not yet been re-measured in a real browser or accessibility scan. Relationship definitions have been separated by theme, responsive artboard scaling has been extracted from `machine.js`, and the offline shell/runtime caches now use generated content fingerprints and bounded release-scoped namespaces.

Tests and validators were updated, but **no fresh GitHub Actions run or browser/device/assistive-technology test had been returned for implementation HEAD `e9c6d7a0419ef181c54c39e9a1d2757d8597141d` when this note was written**. The Actions results, contrast finding, screenshots and source claims in the following report sections are historical evidence for earlier tested commits, not evidence for this reworked source. Re-run the full Node suite, game/schema/archive/interface validation and desktop/mobile browser axe flow at one exact HEAD before changing any QA status. Physical handset, screen reader, audible playback and unfamiliar-player acceptance remain separate manual gates.

## Historical stabilization verification — source snapshot superseded by the current M2 verification above

### 1. Repository and ownership

- Reviewed `docs/README.md`, Work Board, Feature Registry, owner-correction index and the complete applicable `JH-UI-001_MACHINE_MODE_CRT_AND_CONTROL_INTEGRATION.md` brief; all five role handoffs; current QA report/guide; active host, engine, tests and workflow definitions.
- The only indexed owner-correction brief is JH-UI-001. Its ledger remains **C1–C4 IN_PROGRESS; C5 BLOCKED**. No correction was marked SOLVED or DEFERRED. The optional Field Impression feature remains subject to owner decision JH-OWN-001.
- The remote commits from `7586607...` through `5144adf...` changed only Systems and Sound handoff/design documentation; no application runtime, CSS, HTML, world data, archive, or browser script changed. The QA test-only commits above then update the canonical factory API assertion.
- Work Board, Feature Registry and coordinator integration reports still refer to audited HEAD `904974a15e853c2397c7ab9853884c13f7d28799` and stale run references #171/#1411. These are Integration Coordinator-owned and were not edited by QA.
- The Web handoff's top C4 summary still says the machine dialog adapter is absent, conflicting with the current Systems handoff, machine adapter, current integration contract and the tested Pocket details dialog. Web should refresh its own handoff.

### 2. Automated regression and archive evidence

- QA baseline [#317 / `46919358894`](https://github.com/ilyaminineli/jihanki-site/actions/runs/46919358894) checked out `7586607f58885b04a1937909956f6dc2caea4fc0` and completed successfully. Command: `node --test tests/*.test.mjs` (Node.js 22 in CI). Result: **112 total, 110 passed, 0 failed, 0 skipped, 2 tracked TODO**.
- Archive/browser workflow [#1588 / `46919358872`](https://github.com/ilyaminineli/jihanki-site/actions/runs/46919358872) checked out the same source/test HEAD. World/game-core tests **14/14**; diagnostic full suite **110 passed, 0 failed, 2 TODO**. JavaScript syntax, sitemap generation, SEO/public-route validation and interface hierarchy/shell geometry passed.
- Archive/reference validation failed at `scripts/validate-archive.mjs`: `Media checksum mismatch: media/video/README.txt`. The media-manifest stage was skipped. This file and its manifest are outside QA ownership.

### 3. Integrated browser evidence

Browser job `143596179549` in workflow #1588 tested desktop **1440×960** and mobile/touch emulation **390×844**. Artifact `jihanki-browser-qa-1588`, ID `15625469366`.

- Both viewports completed the central route: original cabinet → PHOTO → canonical `photo-02` → FOLLOW RETURN TRACE → Cabinet Yard → Carbon Slip pickup → Pocket → machine-owned details dialog → Return Channel → physical HOME → reload and PHOTO re-entry. The Carbon Slip remained in the game-local Pocket after re-entry; navigation stayed in the original `index.html` application.
- Desktop Tab traversal reached all eight `#game-action-1` through `#game-action-8` controls in order. Each was visible with a solid **2px** focus-visible outline. Enter activated Return Channel.
- All eight controls measured **36.38×34.92 CSS px** on desktop and **27.07×25.99 CSS px** in mobile/touch emulation. These emulated targets are not proof of physical handset ergonomics.
- Reduced-motion emulation was active; the action-button transition computed to **0.01ms**, below the 1ms QA threshold. Pocket details close returned focus to its opener. After HOME, the action bank was hidden, `aria-hidden="true"`, and all eight controls were disabled.
- No horizontal overflow on cabinet home, Yard, Return Channel or Aokigahara; no page/JavaScript errors or failed local requests.
- axe reported zero violations on cabinet home, Yard, Pocket panel, Return Channel and Aokigahara. **One serious axe violation remains in Pocket details at both desktop and mobile:** the `FICTIONAL` truth-layer label (`section > ul > li > .crt-game-list-heading > span`) renders `#777777` on `#070707`, 11px normal text, measured **4.49:1** against a **4.5:1** minimum. The existing declaration is in Web-owned `css/artifact.css` at `.game-dialog-panel .crt-game-list-heading span` (inspected source line 192; responsive 11px font-size rule line 385). Web owns the correction; QA did not edit CSS.

### 4. QA-owned factory contract and audio dispatch tests

- The previous `JIHANKI_GAME_ENGINE` factory TODO was attached to a legacy fake-browser harness loading retired `js/game/app.mjs`, not the current visitor path. Systems' latest handoff clarified that `index.html` loads `js/game-engine.js` before `js/game/cabinet-host.mjs`, that the engine exports `window.JIHANKI_GAME_ENGINE.create()`, and that the canonical host calls that factory. QA replaced the misleading TODO with a source-contract assertion in `tests/game-integration.test.mjs`. The resulting assertion commits are `4490dd2c16428d22219fd49443de72cdfa9acdd4` and matcher correction `4e34e8c546e486ab3550ce00ae74153d6a6a5c77`. **The updated assertion awaits a post-change CI run; it is not claimed passed here.**
- `tests/soundscape-handoff.test.mjs` already contains the focused live host-boundary cue-count test: one `sfx("button")` for accepted flagged `operate`; none for rejected, accepted unflagged or flagged non-operate. It passed on #317, so QA did not duplicate it.
- One tracked test TODO remains for ArrowLeft/ArrowRight hotspot focus cycling. Web owns the active renderer behavior; QA did not edit the renderer.

### 5. Defects and severity

- **P0:** none identified in QA-owned tests or the exercised central browser flow. Unverified device-only failures are not ruled out.
- **P1 — Web / accessibility:** the Pocket details `FICTIONAL` label remains below contrast minimum (4.49:1). Web should adjust the existing label styling without changing its truth-layer meaning or palette, then request a desktop/mobile browser rerun.
- **P2 — archive-content / Integration Coordinator:** `media/video/README.txt` checksum mismatch blocks archive/reference integrity validation, although it did not block the tested game flow. Route reconciliation to the archive/content owner; do not rewrite original authored content.
- **P2 — Web:** ArrowLeft/ArrowRight hotspot focus navigation remains a tracked test TODO; keyboard Tab traversal of the physical action bank is verified, but full keyboard hotspot navigation is not.
- **Owner-only acceptance still outstanding:** physical touch-device use; complete keyboard-only journey and all dialog Tab/Escape/backdrop cases; screen-reader announcements for the labelled action group/buttons/dialog; audible playback, mute persistence and pickup-sequence interruption; offline/storage/quota recovery on target browsers; and the unfamiliar-player 5–10-minute session.

### 6. Owner playtest handoff

The updated `docs/qa/CABINET_YARD_PLAYTEST_GUIDE.md` contains the exact branch/source evidence, the non-spoiler 5–10-minute path, object and optional discovery tests, save/reload and game-only reset, keyboard/touch, reduced-motion, accessibility, explicit no-autoplay and mute checks, archive regression checklist and bug-report template.

Launch from the repository root: `python -m http.server 8000` (Windows: `py -m http.server 8000`) then open `http://localhost:8000/`. Enter through PHOTO → canonical `photo-02` → FOLLOW RETURN TRACE. Reset only through SAVE / STATUS → RESET GAME SAVE; never call `localStorage.clear()` or clear archive site data.

**QA contribution classification:** **READY WITH KNOWN LIMITATIONS** for independent owner playtesting. This is not overall project acceptance or release sign-off.

## Historical QA snapshot — superseded by this final stabilization section

### Final browser result — run #1587

Archive workflow **#1587**, Actions ID `46918077416`, browser job `143591550939`, artifact `jihanki-browser-qa-1587` / ID `15626840972`, ran on docs HEAD `3811526909d100cbddb6f4ede89a227d5b0ce232` with implementation code HEAD `f17ef7dac34fa0eddce3688df36be26e0e8adc15`. Playwright Chromium tested desktop **1440×960** and mobile/touch emulation **390×844**.

- Both viewports completed PHOTO → canonical `photo-02` → FOLLOW RETURN TRACE → Yard → Carbon Slip pickup → Pocket details → Return Channel → HOME → reload/re-entry with the Carbon Slip preserved.
- Desktop Tab order reached all eight game-action controls sequentially. Each had a visible **2px** focus outline; keyboard Enter activated Return Channel.
- All eight action targets measured **36.38×34.92 CSS px** on desktop and **27.07×25.99 CSS px** on mobile.
- `prefers-reduced-motion: reduce` was active; computed transition duration `0.00001s` (0.01 ms) passed the 1 ms threshold.
- Pocket dialog close returned focus to its opener. After HOME, the bank was hidden, `aria-hidden="true"` and all eight controls disabled.
- No horizontal overflow, page/JavaScript errors or failed local requests. axe reported zero violations on cabinet home, Yard, Pocket panel, Return Channel and Aokigahara.
- **One serious axe failure remains:** Pocket details `FICTIONAL` label at `section > ul > li > .crt-game-list-heading > span`, `#777777` on `#070707`, 11px normal text; **4.49:1**. The browser job correctly failed on this contrast violation. Web Developer owns the CSS correction; QA did not edit CSS.

**Locked branch:** `game-design`  
**Implementation/test HEAD:** `f17ef7dac34fa0eddce3688df36be26e0e8adc15`  
**Role:** QA Engineer only. This round preserved Systems, Sound, Game Designer and Web-owned changes.

### Exact-HEAD automated results

Archive/reference workflow **#1586**, Actions ID `46916887797`, archive job `143587241260` checked out the exact HEAD above:

- Game validator and game-core tests: **14/14 passed**.
- Full diagnostic `node --test tests/*.test.mjs`: **112 tests, 110 passed, 0 failed, 0 skipped, 2 tracked TODO**.
- The TODOs remain the Web-owned keyboard-arrow navigation expectation and the Systems/integration-owned `JIHANKI_GAME_ENGINE` factory API expectation.
- Archive/reference validation failed at `scripts/validate-archive.mjs`: `Media checksum mismatch: media/video/README.txt`. Syntax, sitemap generation, SEO, game/core and interface validation passed; the later media-manifest stage was skipped.

The latest dedicated QA baseline preceding this browser-script-only correction is run **#315**, Actions ID `46916791420`, on parent HEAD `3ef9e433fe99a2f9d0c3d133d0ce709d3a813a89`; it completed successfully. The #1586 full-suite diagnostic confirms the unchanged regression suite on the exact current HEAD `f17ef7da...`.

### Browser coverage added in the parallel round

QA commit `e41deb51a5a7d2bfa2e0d2dfaba120c2fb349040` extends `scripts/browser-qa.mjs` to:

- Traverse all eight physical game-action controls in desktop Tab order and assert visible focus plus a 2px outline.
- Activate the Return Channel control with keyboard Enter on desktop while retaining touch activation on mobile.
- Measure the rendered size of all eight controls in both viewports (and fail below 24 CSS px).
- Assert the reduced-motion preference is active and the action bank is hidden, `aria-hidden` and disabled after HOME.
- Record the keyboard sequence, target dimensions, reduced-motion state and inactive-bank state in the browser artifact.

The first browser run **#1580**, Actions ID `46916217594`, at exact parent HEAD `e41deb51...`, demonstrated that all eight controls were reached in order, visible, and had a 2px focus indicator. Rendered targets measured **36.38×34.92 CSS px** on desktop and **27.07×25.99 CSS px** on mobile; after HOME, the bank was hidden, `aria-hidden="true"` and all controls were disabled. Mobile used touch emulation; the desktop run activated Return Channel via Enter.

That first run failed two assertions:

1. The reduced-motion check treated a site-wide near-zero duration of `0.00001s` (0.01 ms) as a meaningful transition. This was an overly strict QA threshold, not a runtime/CSS finding.
2. The already-reproduced Pocket-dialog contrast issue remained: one serious axe `color-contrast` violation on the `FICTIONAL` label at **4.49:1**.

QA commit `f17ef7dac34fa0eddce3688df36be26e0e8adc15` changes only `scripts/browser-qa.mjs` so the reduced-motion assertion permits durations up to **1 ms** and fails anything longer. No CSS or Web-owned runtime was changed.

**Corrected browser rerun:** run #1587 completed. The reduced-motion threshold, keyboard traversal, visible focus, Enter activation, target dimensions, dialog focus return and HOME state passed. The browser job remains failed on the Pocket-dialog contrast issue; see the final browser result section above.

### Open findings and ownership

- **Web Developer:** Pocket details `FICTIONAL` label contrast remains a serious accessibility finding from the completed prior browser scan: `#777777` on `#070707`, 11px normal text, 4.49:1 versus 4.5:1 required. Correct the existing label styling in Web-owned CSS and ask QA to rerun desktop/mobile axe. QA has not changed CSS.
- **Archive/content owner via Integration Coordinator:** `media/video/README.txt` checksum mismatch. QA has not modified the media file, manifest or archive text.
- **Project owner:** physical device/touch, screen-reader, full manual accessibility, audible playback/mute-tail and first-time playtest still need owner/device evidence. Playwright mobile emulation is not a handset.
- **JH-UI-001:** C1–C4 remain `IN_PROGRESS`; C5 remains `BLOCKED`. No item was marked SOLVED/DEFERRED.
- **Known TODOs:** keyboard-arrow hotspot navigation and factory API exposure remain with Web and Systems/integration owners respectively.

### QA-owned commits in this parallel round

- `e41deb51a5a7d2bfa2e0d2dfaba120c2fb349040` — add desktop game-action Tab-order/focus checks, desktop Enter activation, mobile target-size measurement, reduced-motion verification and strict HOME bank state to `scripts/browser-qa.mjs`.
- `f17ef7dac34fa0eddce3688df36be26e0e8adc15` — calibrate the reduced-motion test to allow the site’s sub-1ms duration.

Changed path in both commits: `scripts/browser-qa.mjs` only. No other agent's files, Work Board, Feature Registry, owner-correction ledger, application runtime, CSS, game data or archive content were changed by QA.

## Previous integrated-browser verification — exact HEAD `3235661b474747cd7b25adfaa184f1e1ad32a078`

**Tested implementation HEAD:** `3235661b474747cd7b25adfaa184f1e1ad32a078` on locked branch `game-design`.

### Node/game regression

Archive workflow run **#1568**, Actions ID `46906973653`, job `143551702938`: game validator and game-core tests **14/14 passed**; `node --test tests/*.test.mjs` reported **111 tests, 109 passed, 0 failed, 0 skipped, 2 tracked TODO**. The TODOs remain keyboard-arrow hotspot navigation (Web) and the `JIHANKI_GAME_ENGINE` factory API task (Systems/integration). The dedicated QA baseline run #299 / `46906301799` also passed 109/111 with the same TODOs on parent HEAD `15e7ad282ac35fcc624cfbc41ad67feede8331b5`.

### Headless Chromium integration

Archive workflow run **#1568**, Actions ID `46906973653`, browser job `143551703689`, artifact `jihanki-browser-qa-1568` / ID `15617472934`. Playwright Chromium ran desktop **1440×960** and mobile/touch emulation **390×844**.

Both viewports completed: PHOTO → canonical `photo-02` → FOLLOW RETURN TRACE → Yard in the original `#screen-content`; all eight existing `#game-action-buttons` controls visible, enabled, named and exposed as labelled group; Carbon Slip pickup via `#memory-button`; Pocket and machine-owned details dialog; dialog close with focus returned to opener; `#game-action-4` transition to Return Channel with “Operate the cooling relay” accessible name; physical HOME; reload; same PHOTO re-entry with Carbon Slip still in game-local Pocket. Both viewports had zero horizontal overflow, no JS/page errors and no failed local requests. axe had zero violations on home, Yard, Pocket panel, Return Channel and Aokigahara.

### Open accessibility finding — Web Developer

The Pocket details dialog has one **serious** axe `color-contrast` violation at both viewports. Target: `section > ul > li > .crt-game-list-heading > span` (the small `FICTIONAL` truth-layer label). Foreground `#777777`, background `#070707`, 11px normal text; measured **4.49:1**, below **4.5:1**. Artifact files: `desktop-game-pocket-dialog.png`, `mobile-game-pocket-dialog.png`, `axe-desktop-pocket-details-dialog.json`, `axe-mobile-pocket-details-dialog.json`. Web Developer owns the CSS correction. Increase the existing label foreground/token minimally to meet threshold without changing truth-layer wording or adding a new palette. QA did not edit runtime CSS and did not mark JH-UI-001 solved.

### Archive-integrity blocker — outside QA ownership

Archive validation in run #1568 failed: `Media checksum mismatch: media/video/README.txt`. Syntax, sitemap, SEO, game/core, full regression diagnostic and interface validation passed before this failure; media-manifest validation was skipped. QA did not edit the media file, manifest or archive data. Route checksum reconciliation through the Integration Coordinator to the responsible content/archive owner.

### QA commits and paths

QA-only commits: `18eeda4c685b70cab0d6efca75757501ed0ac2fc`, `3790589e928d01282e665c6d5b8cd003fc0e32e7`, `1c24a080c0fe096d3b72dbbabfbb919ed256db45`, `7f4275c0188e2e64dcffe29f029b76ba9e83262c`, `15e7ad282ac35fcc624cfbc41ad67feede8331b5`, and `3235661b474747cd7b25adfaa184f1e1ad32a078`. QA-owned paths changed: `tests/cabinet-layout-reference.test.mjs`, `tests/game-action-bank-handoff.test.mjs`, `tests/machine-host-architecture.test.mjs`, `tests/satyam-trace-source.test.mjs`, `scripts/browser-qa.mjs`. Existing accepted/rejected/unflagged/non-operate sound call-count coverage in `tests/soundscape-handoff.test.mjs` was retained and passed; no duplicate test was added. No runtime, CSS, engine, Web host, game content, Work Board, Feature Registry or owner-correction file was changed by QA.

The mobile browser run is viewport/touch emulation, not a physical handset. Full keyboard traversal, physical touch ergonomics, screen-reader announcements, audible playback/mute-tail, offline recovery and unfamiliar-player pacing remain unverified. This is not a release sign-off.

## Historical QA snapshot — pre-integrated-browser baseline (superseded by current exact-HEAD section above)

The latest verified QA baseline is **run #235**, Actions ID `46756085490`, at exact tested HEAD `837f9c345a8da82506d0d384e3981a220bbf6586`: **94 tests, 94 passed, 0 failed, 0 skipped, 0 TODO**. The workflow command is `node --test tests/*.test.mjs` on Node.js 22. Coverage includes:

- The labelled eight-control game-action group and scene-specific action mapping.
- Compact CRT previews and routing full Pocket details, Notebook history and Save / Status tools through the existing machine-owned dialog.
- Machine dialog open/reject/matching-close/focus-return, audio suppression/profile restoration, and existing close/backdrop/Escape/Tab routes.
- Production `performHotspot()` cue counts and action-before-cue ordering across accepted flagged operate, rejected operate, accepted unflagged operate and accepted flagged non-operate cases.
- Shared mute pausing/rewinding active one-shot/event/sequence audio and cancelling the remainder of a pickup sequence across unmute.
- Successful Save / Status import/reset re-rendering and focus transfer to the replacement opener.

These are automated source/VM/harness checks; they are not real-browser, device, assistive-technology or audible-playback acceptance.

### Archive validator result

Archive/reference validator run **#1478**, Actions ID `46756085423`, at the same exact HEAD `837f9c345a8da82506d0d384e3981a220bbf6586` completed successfully. All stages passed: JavaScript syntax, Cabinet Yard world/game-state tests, interface hierarchy/shell geometry, archive/relationship/local-asset integrity and media-manifest validation. The logs confirm **361 runtime archive records** and a current media manifest of **341 assets**.

This supersedes the earlier archive failures recorded in runs #1389–#1394. The two Design-owned relative documentation links were repaired in Design commits `fb3501cb14d214773098e763d9d17eb9d3495e73` and `f7ef9ce3a97c2fed348abc281aa59f64fba26a54`. The older failure details below are retained only as historical evidence.

No local checkout was available, so QA did not run Node locally. The green CI pair does not substitute for browser/device, screen-reader or physical-audio acceptance.

This supersedes the earlier archive failures recorded in runs #1389–#1394. The two Design-owned relative documentation links were repaired in Design commits `fb3501cb14d214773098e763d9d17eb9d3495e73` and `f7ef9ce3a97c2fed348abc281aa59f64fba26a54`. The older failure details below are retained only as historical evidence; they are not the current archive-validation status.

## 2. QA-owned changes in this continuation

| Path                                      | Current QA coverage                                                                                                                                                                                                                                                                                  |
| ----------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `tests/cabinet-host-interaction.test.mjs` | Verifies the eight icon-only controls in Yard and Return Channel: complete native accessible names and title text, decorative non-focusable SVGs, and no microtext.                                                                                                                                  |
| `tests/game-action-bank-handoff.test.mjs` | Verifies the labelled action-bank group, scene-specific controls, compact CRT previews and machine-dialog open/reject/matching-close/focus-return contract. It also verifies Save / Status re-render and replacement-opener focus after successful import/reset.                                     |
| `tests/soundscape-handoff.test.mjs`       | Verifies Systems event vocabulary/map/engine events; executes production `performHotspot()` across accepted/rejected/flagged/unflagged/non-operate cases; and verifies shared-mute interruption of active `sfx`, event-cue and pickup-sequence audio, including no sequence resumption after unmute. |
| `.github/workflows/qa-baseline.yml`       | Watches `docs/**` and `css/crt-game.css` for both push and pull-request events, as well as existing runtime/test paths.                                                                                                                                                                              |

Relevant QA commits:

- `b79d3cf771b9b40d6a5519172c391b9de2280452` — glyph inventory, icon slots and accessible-name coverage.
- `2629337cb5c84a4b538cda6481c485f699158a37` — current icon-only interaction assertions in both scenes.
- `04bdab2c70009bb80099974e4aa22a41aa82f045` — compact CRT and panel disclosure assertions.
- `38698bc1e78be6f02122eb7f72fb795c706145aa` — add `css/crt-game.css` to both workflow path-filter groups.
- `f4df04a0cb84f0d21264531835a75be416b62f02` — assert Systems `object-collected` and `machine-operated` event names and sound-map cue mapping.
- `47c19329d2b7c0976212183c38f7f2c841409b2d` — add focused accepted-operation cue call-count regression.
- `162ae890eee72050f83bbe4b02109b3012df3047` — correct the production-function extraction boundary.
- `9d2bc97ed719bf2fd56e356421eded93a2afb14f` — assert `role="group"` on the labelled game-action bank.
- `7d84dd3c93a8ca74e1836951560d215da5779483` — replace obsolete Pocket/Notebook/Save disclosure expectations with compact preview + machine-dialog contracts and add the machine adapter VM harness.
- `c421c346369daf00c8b443300e402070aa193482` — fix the VM `esc()` helper and Notebook copy assertion.
- `a6f78195c84b6c60a7c775a73fd2ef5db4759e5c` — make VM transition/event checks cross-realm portable; #218 passed 93/93.
- `ed377496bd2819e12a5bb9f2c7fbc0ef81ec7069` — test active one-shot stop/rewind and pickup-sequence cancellation under shared mute.
- `56344baffd03cc5f384cb2173b6a83eaaa8c2ccd` — assert Save / Status re-render and focus transfer after successful import/reset; included in QA #225–#230.
- Earlier workflow docs-path correction: `005d6724c2e3d243a48192b6630d35d6ba3bc7c8`.

### JH-QA-003 — focused sound dispatch coverage (2 December 2026)

- **Task / feature:** JH-QA-003 / JH-FTR-016. Related owner correction review: JH-UI-001 C1–C5; C1–C4 remain IN_PROGRESS and C5 remains BLOCKED. No correction item was marked SOLVED.
- **Visitor access path:** `index.html` → original cabinet → `#screen-content` → Return Channel → `cooling-switch` hotspot. `js/game/cabinet-host.mjs` `performHotspot()` calls `engine.performAction(spotId)` and dispatches `JIHANKI_AUDIO.sfx("button")` only after an accepted result when `spot.action === "operate"` and `spot.flagId` is truthy.
- **QA addition:** `tests/soundscape-handoff.test.mjs` executes the production `performHotspot()` function with isolated engine/audio stubs. The test is **not player-facing**; no visitor control, DOM ID, handler or runtime API was added or changed.
- **Commit sequence:** initial test `47c19329d2b7c0976212183c38f7f2c841409b2d`; function-boundary correction `162ae890eee72050f83bbe4b02109b3012df3047`. Intervening Web-owned handoff commits `cb8fb4f81a3b07e1770747a699be1a897bf98eaa` and `453f9ffa4d654e49b645a01691b12945cccf874b` were preserved; QA did not modify Web-owned paths.
- **Verification:** QA Actions run `46746210207` — 90/90 passed at `162ae...`; archive validator run `46746210181` — all stages passed at `162ae...`. No local checkout/test run was available. No browser/device, screen-reader or audible playback session was performed.

### JH-QA-001 — accessible action-bank group semantics (2 December 2026)

- **Feature / correction:** JH-FTR-006 / JH-UI-001 C2. The original owner-correction index and full brief were reviewed; C2 remains IN_PROGRESS pending visual, keyboard, touch and screen-reader acceptance.
- **Web source change:** commit `d975bc3fc380b4b82fc9f4dcada56f97421f8a4b` adds `role="group"` to `#game-action-buttons` while retaining its accessible name, hidden/aria-hidden state and existing eight child controls. Service-worker shell/runtime caches were bumped to v66 in Web commit `0db9b4afa8a6e4e819e66bb6a4cfa93eed14e97f`.
- **QA assertion:** commit `9d2bc97ed719bf2fd56e356421eded93a2afb14f` adds an assertion for the semantic group role to the existing action-bank integration test. This is not a new player-facing control; it verifies the existing labelled control group. No Web runtime, CSS or service-worker file was edited by QA.
- **Visitor path:** original `index.html` → Cabinet Yard / Return Channel in `#screen-content` → existing `#game-action-buttons` group with the eight scene-mapped native buttons. The group remains hidden and aria-hidden outside its existing active game-mode visibility rules.
- **Verification:** QA run #189 / `46749018588` passed **90/90**, including the group assertion; archive run #1429 / `46749018660` passed all stages at `cd2e6181...`. Both are before the final Sound metadata-only update at `57c91...`; no QA or application runtime code changed after the tested snapshot. No browser/device or screen-reader announcement test was performed.

## 3. Integrated architecture and controls

The existing JIHANKI cabinet remains the only player-facing application. Gameplay is mounted in `index.html` inside `#screen-content`; the machine remains the persistent frame. The canonical entry path is PHOTO → canonical `photo-02` → FOLLOW RETURN TRACE. QA does not accept a separate playable game page, full-page shell or iframe.

The eight original tall selectors remain archive navigation. The eight additional round controls are a separate game-action bank. Their visual face is now the SVG pictogram only; their complete scene-specific names remain exposed through native button `aria-label` and `title` attributes. Automated source assertions cover all 16 names, the 13-glyph bank, decorative `aria-hidden`/non-focusable SVG properties and the absence of microtext. They do not prove physical touch response, visual clarity or screen-reader quality.

The current scene/panel layout uses a 78px stage and collapsed READ ORIENTATION disclosure. Pocket displays a short in-CRT preview; VIEW OBJECT DETAILS opens the machine-owned dialog. Notebook displays two recent entries and the optional collapsed Field Impression composer; OPEN FULL FIELD NOTEBOOK opens the history dialog. Save / Status uses BACKUP / IMPORT / RESET to open the same machine-owned window. Web uses the public `JIHANKI_MACHINE.openGameDialog/closeGameDialog` API rather than private `openSystemPanel()`, direct `#artifact` manipulation or a second modal. The underlying CRT remains mounted during a dialog. Systems owns close/backdrop/Escape/Tab and audio/focus lifecycle. Following successful import/reset, the host closes the dialog, re-renders the current Save / Status panel and focuses the equivalent newly rendered opener. Run #1568 verified the integrated desktop/mobile flow and focus return. Run #1580 later verified all eight physical-control Tab stops, visible 2px focus rings, Enter activation for Return Channel, mobile target size and inactive-bank semantics. Its reduced-motion assertion was overly strict and was corrected in QA commit `f17ef7da...`; run #1586's corrected browser rerun was still installing Chromium at the last check. Physical-device behaviour, screen-reader announcements and audible playback remain unverified; Pocket-dialog contrast remains open.

## 4. Owner-correction status

The owner-correction index and the full applicable **JH-UI-001 — Machine Mode, HOME Lifecycle and CRT Integration** brief were reviewed. Its original correction ledger remains authoritative; the latest recorded per-item states are:

| Item                              | Status      | QA interpretation                                                                                                                                                                                                                                                                             |
| --------------------------------- | ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| C1 — HOME lifecycle               | IN_PROGRESS | Machine-owned HOME exit and automated assertions exist; browser/re-entry verification remains pending.                                                                                                                                                                                        |
| C2 — Round-control pictograms     | IN_PROGRESS | SVG and accessible-name source/test assertions exist; keyboard, touch, screen-reader and visual checks remain pending.                                                                                                                                                                        |
| C3 — CRT visual parity            | IN_PROGRESS | Existing monochrome tokens are used; contrast and side-by-side browser checks remain pending.                                                                                                                                                                                                 |
| C4 — Compact CRT and module reuse | IN_PROGRESS | Public Systems dialog adapter and Web host adoption are implemented in source. QA #230 covers adapter open/reject/close/focus and Save / Status post-import/reset focus restoration. Desktop/mobile fit, long-form readability, live keyboard focus and screen-reader acceptance remain open. |
| C5 — Integrated acceptance        | BLOCKED     | Depends on C1–C4 and recorded integrated browser/device evidence.                                                                                                                                                                                                                             |

No correction is marked SOLVED by QA. The original brief remains the sole resolution ledger; this report does not duplicate or override it.

## 5. Field Impression and sound boundaries

The visitor Field Impression form is now present in the game-local Field Notebook as a collapsed interpretive composer, with a 500-character limit. The current host stores it in the game-owned save/notebook model; it is not canonical Notes and does not mutate archive records, collection, receipts, credits or stock. This is an implementation fact, **not** the project owner's decision to include the feature in the frozen slice. `JH-OWN-001` remains blocked pending an explicit implement/defer decision. QA must not describe the composer as approved scope until that decision is recorded.

The Sound Designer's map and active host agree: an accepted flagged `operate` hotspot emits one `button` cue; first accepted Carbon Slip pickup maps to `object-collected` / `takeOff` then `pickupClose`. QA executes production `performHotspot()` across four cases: accepted flagged operate (one cue), rejected operate (no cue), accepted unflagged operate (no cue), and accepted flagged inspect (no cue), asserting action-before-cue ordering. The suite also verifies the current Web shared-mute implementation pauses and rewinds active `sfx()`/event-cue/sequence audio and invalidates the remaining pickup sequence so it cannot resume after unmute. QA #230 passed 94/94.

### Shared mute — automated source/harness regression; audible acceptance pending

Web's active `js/audio.js` implementation tracks one-shot instances. On a transition from unmuted to muted, it advances the event-sequence generation, pauses and rewinds active one-shots, and prevents the remainder of an interrupted sequence from starting after unmute. QA's `tests/soundscape-handoff.test.mjs` regression verifies active button, event and pickup-sequence instances stop/rewind; unmuting before the original pickup cue's ended event does not resume the queued `pickupClose`; and new cue instances remain blocked while muted.

This is deterministic source/harness evidence, not physical audible measurement. Real-browser verification remains for shared mute preference persistence, audible cue levels, scene transitions, dialog audio suppression/restoration, and absence of overlapping ambient loops. QA did not modify `js/audio.js` or the Sound Designer's declarative map.

## 6. Verification not performed

No real-browser session, representative desktop/mobile viewport capture, physical touch-device pass, screen-reader test, or audible playback audition was available in this QA pass. These remain required before integrated acceptance:

- HOME versus BACK TO TRACE and channel-return behaviour, game-save preservation and re-entry;
- all 8 pictogram controls in both scenes using pointer/touch and keyboard;
- responsive CRT layout, readability, clipping, contrast and disclosure operation;
- native accessible names, focus order/visibility and screen-reader announcements;
- archive selector, COIN, MEMORY / PICK UP, purchase and maintenance arbitration;
- persistence, reload, offline/service-worker behaviour, storage errors and reset isolation;
- mute persistence, accepted/rejected cue dispatch, and in-progress one-shot behaviour;
- unfamiliar-player 5–10-minute discoverability and pacing.

## 7. Branch and coordination boundary

All QA writes in this continuation explicitly targeted `game-design`. No other branch was created or written; no merge, deployment, force-push, reset or history rewrite was performed. QA-owned edits were confined to `tests/game-action-bank-handoff.test.mjs`, this report, the playtest guide and the QA role handoff. The test and report updates did not edit runtime or Web-owned paths.

PR #18 is currently reported by the repository connector as **closed, unmerged**; older metadata conflicts remain coordinator-owned. The Integration Coordinator owns the Work Board and Feature Registry; QA did not edit either, the owner-correction index or the original JH-UI-001 ledger. The Work Board and Feature Registry still show stale QA #171/#1411 results; JH-QA-003 remains `handoff-refresh-needed`; JH-FTR-012 says machine-window reuse is blocked; and JH-FTR-016 says the focused mute/cue regression is pending. The Integration Coordinator and C4 correction-ledger owner should reconcile to QA #235/#1478 and the current dialog, mute and Save / Status focus regression commits. Browser/device, screen-reader and physical-audio acceptance remain open.

**QA conclusion:** exact-HEAD QA run #235 (`46756085490`) passed **94/94**, including machine dialog, Save / Status focus restoration, cue dispatch and active-mute/sequence cancellation. Exact-HEAD archive run #1478 (`46756085423`) passed all stages, verifying 361 runtime archive records and 341 assets. Both ran against `837f9c345a8da82506d0d384e3981a220bbf6586`. Integrated browser/device, keyboard/touch, screen-reader, dialog visual fit and audible-playback acceptance remain outstanding. This is not an overall game release approval.

---

## Historical QA stabilization snapshot — superseded by the 2 December 2026 continuation

The active status, 90/90 QA run and fully green archive validation are recorded above. Historical entries below may mention earlier link failures and older run IDs; do not treat them as current evidence.

**Date:** 1 December 2026  
**Role:** QA Engineer  
**Status:** **READY WITH KNOWN LIMITATIONS** for the project owner's independent browser test  
**Target branch:** `game-design`  
**QA-tested source/test commit:** `af3b46a614ac9ac678dbfa15b7cc59f897268c35`  
**Latest branch head inspected before this report update:** `7084eecd71aaf8242087344c4132808e239302b1`  
**PR #18:** open/draft, unmerged  
**Branch comparison at inspection:** 168 commits ahead, 2 behind `main`  
**Deployment:** none

## 1. Final QA result

The original machine-host architecture and new physical game-action bank pass the automated QA baseline.

- **QA baseline run #93**, ID `46687387310`, commit `af3b46a614ac9ac678dbfa15b7cc59f897268c35`: **82 passed, 0 failed, 0 TODO, 0 skipped**.
- **Archive validator run #1303**, ID `46687387123`, same commit: **success**.
- **Archive validator run #1304**, ID `46687969631`, report/owner-guide head `9b898e36dcb7b69e335f0fdd8dfcb25e24ad7640`: **success**.
- **Archive validator run #1309**, ID `46689430326`, latest owner-guide/report/handoff head `802d1061a67900933d8a5cdfedc54f424f607b68`: **success**.
- **Archive validator run #1310**, ID `46689654830`, QA report head `024c1a8362847e02af727f0a7c8cb12fb448d801`: **success**.
- **Archive validator run #1311**, ID `46689665817`, QA handoff head `bb8bf62f3a99c9b0f18d08383fe747e700941ba8`: **success**.
- **Archive validator run #1312**, ID `46689805200`, latest role-handoff head `c7a13e6e441d185840f2f85127ba125159300787`: **success**.
- **Archive validator run #1313**, ID `46690141561`, QA report/guide head `677de93e18db269025cceb06a4b0671386317025`: **success**.
- **Archive validator run #1314**, ID `46690240345`, QA handoff head `3693ef1c880ae71db7fa76a0162b1159bb53c055`: **success**.
- **Archive validator run #1315**, ID `46690256620`, latest QA role-handoff parent `d4b55e2c0073b43ffc4e8cee7a1129017f81f551`: **success**.
- **Archive validator run #1316**, ID `46690465442`, report/QA handoff parent `11f12eb514d6584b85cd4776ab52ea306f93743d`: **success**.
- **Archive validator run #1315**, ID `46690256620`, latest QA role-handoff head `d4b55e2c0073b43ffc4e8cee7a1129017f81f551`: **success**.

All commits after QA run #93 changed QA-owned documentation and handoff files only. Runtime and QA test source at the tested commit remained unchanged. Archive validation was rerun on the later documentation heads.

This is a source-level and automated test pass on Node.js 22 GitHub Actions. No real-browser session, physical device test, screen-reader session, audible-playback audition or unfamiliar-player test was performed.

## 2. Single JIHANKI application and cabinet layout

The original P0 standalone-game architecture defect is resolved in the inspected source:

- `index.html` remains the sole player-facing game application.
- The game renderer mounts inside the existing `#screen-content` CRT; the original cabinet is the persistent frame.
- `game.html` is a redirect-only compatibility page, not a second playable shell.
- The service worker serves the integrated application and caches the new game-action stylesheet.
- Game scene transitions remain in the machine; they do not navigate the browser to another page.

The supplied `css/layout/jihanki_layout.css` is a raw measurement export, not executable CSS. It contains unscoped measurement declarations and a placeholder image URL; it is not linked directly from `index.html`. Web translated its values into the live machine styles and `css/game-action-buttons.css`.

The reference uses a 904 × 1656 machine canvas. Main measurements include cabinet artwork 899 × 1646 at (3,8), CRT 549.18 × 431.25 at (176.91,134.87), COIN 62.76 × 60.24 at (776.12,774.88), HOME 114.8 × 73.57 at (750.1,1234.22), and MEMORY / PICK UP 553.15 × 172.3 at (174.92,1354.35). The new game-action bank has eight 62.76 × 60.24 hit areas at x=126/282/437/593 and y=883/1213.

The original eight tall `.product` selectors remain archive navigation. The smaller game-action bank is separate and uses the same responsive `--scale` transform.

## 3. Additional eight-button bank — source-level verified

The canonical app now contains eight native buttons, `#game-action-1` through `#game-action-8`, with `data-game-control="button_1"…`button_8`. They are styled in`css/game-action-buttons.css` and wired by the host adapter.

| Button | Yard                             | Return Channel              |
| ------ | -------------------------------- | --------------------------- |
| 1      | FACE — `cabinet-face`            | RELAY — `relay-plate`       |
| 2      | PHOTO — `photo-two` / `photo-02` | PIPE — `return-pipe`        |
| 3      | LISTEN — `yard-hum`              | USE SLIP — `slip-slot`      |
| 4      | SEAM — `service-seam`            | COOLING — `cooling-switch`  |
| 5      | WAIT — `yard-wait`               | COMPARE — `three-cut-marks` |
| 6      | STATUS panel                     | WAIT — `channel-wait`       |
| 7      | POCKET panel                     | POCKET panel                |
| 8      | NOTEBOOK panel                   | NOTEBOOK panel              |

The host updates the visible label and accessible name according to the active scene. The bank is hidden and controls disabled outside active game-mode CRT scenes, while maintenance is active, or while the archive artifact viewer is open. It dispatches through the existing engine hotspot/panel paths; it does not add quest conditions or create duplicate game rewards. The original archive selectors, COIN and MEMORY / PICK UP retain separate owners.

QA automated assertions cover the button IDs and data identities, both scene maps, live CSS positions/sizes, accessibility label updates, disabled/hidden gating, archive separation, maintenance/artifact guards, focus-visible and reduced-motion rules, and service-worker caching. These checks validate markup and source contracts, not real visual placement or physical input response.

## 4. QA-owned deliverables

| Path                                                     | Verification responsibility                                                                                                                             |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `tests/cabinet-layout-reference.test.mjs`                | Checks original cabinet geometry and the live game-action bank positions/sizes against the supplied measurement file and live styles.                   |
| `tests/game-action-bank-handoff.test.mjs`                | Checks eight actual buttons, scene/action mapping, DOM/CSS wiring, dynamic accessible labels, state guards, archive isolation and service-worker asset. |
| `tests/machine-host-architecture.test.mjs`               | Checks the single-app architecture, original cabinet/CRT, engine loading and machine control ownership.                                                 |
| `tests/game-integration.test.mjs` and helper             | Retain legacy game-state/save regression only; not treated as browser-render proof.                                                                     |
| `tests/soundscape-handoff.test.mjs`                      | Checks the shared-audio activation/configuration contract.                                                                                              |
| `.github/workflows/qa-baseline.yml`                      | Runs for action-bank CSS, geometry, tests and relevant design/engine/sound contract changes.                                                            |
| `docs/qa/CABINET_YARD_PLAYTEST_GUIDE.md`                 | Owner launch/reset, action-bank mapping, archive controls and browser/device playtest matrix.                                                           |
| `docs/agents/reports/qa-engineer/previous-qa-handoff.md` | Cross-role QA handoff.                                                                                                                                  |
| `docs/agents/handoffs/qa-engineer.md`                    | Persistent QA role handoff.                                                                                                                             |
| This file                                                | Final QA evidence report.                                                                                                                               |

QA did not edit Web Developer runtime/CSS, Systems engine or save code, Game Designer world/quest data, Sound Designer configuration, archive data or shared machine files.

## 5. Verification evidence

### QA baseline run #93

Run ID: `46687387310`  
Commit: `af3b46a614ac9ac678dbfa15b7cc59f897268c35`

| Measure     | Count |
| ----------- | ----: |
| Total tests |    82 |
| Passed      |    82 |
| Failed      |     0 |
| TODO        |     0 |
| Skipped     |     0 |

Workflow command: `node --test tests/*.test.mjs`, Node.js 22.

### Archive validator

- Run #1303, ID `46687387123`, commit `af3b46a`: passed.
- Run #1304, ID `46687969631`, owner-guide head `9b898e3`: passed.

Validator steps passed: JavaScript syntax, Cabinet Yard world/game-state tests, interface hierarchy/shell geometry, archive/relationship/local-asset validation and media-manifest validation.

No local checkout or local `git status` was available. Remote repository files/commits and GitHub Actions were inspected through the repository integration.

## 6. Remaining defects and known limitations

### P1 — visitor-authored Field Impression is documented but unsupported

The Game Designer's current content model includes a visitor-authored Field Impression as an interpretive, browser-local game notebook entry (`docs/design/CABINET_YARD_GAME_DESIGN.md`, Field Notebook content table). The current host notebook explicitly displays that visitor-written impressions are not available in the current engine API. Authored discovery notes can appear; visitors cannot add their own impression.

This does not prevent the main Yard/Return Channel loop, but it is a real design/runtime mismatch. Systems Engineer and Game Designer should decide whether this is required in the frozen vertical slice or formally deferred. If required, Systems should expose a bounded game-save-only API and Web should add the CRT input path. The data must remain separate from canonical Notes and shared archive records. QA did not implement this outside its ownership.

### P2 — soundscape documentation mismatch

The current host calls the shared `button` cue for an accepted `operate` hotspot with a flag ID. The Sound Designer's `data/game-soundscape.json` still says cooling-switch has no button cue. This is a documentation/contract mismatch; reconcile the sound declaration with the current host source.

### P2 — one-shot mute tail

The Sound Designer documents that shared mute prevents new cues and mutes the loop, but cannot stop a one-shot audio object that is already playing. A cue may finish its short tail after mute. Verify this on a real browser/audio device before deciding whether an audio-engine change is warranted.

### Remaining physical-device, assistive-technology and audio verification

A headless Chromium/Playwright session now covers desktop 1440×960 and mobile/touch emulation 390×844, with screenshots and axe reports. This is not a physical-device, screen-reader or audible-playback audition. Manual verification remains for:

- button placement/label legibility at desktop and mobile scales;
- pointer/touch and keyboard activation parity for all 8 controls in both scenes;
- focus order, dynamic accessible names and screen-reader announcements;
- hidden/disabled state outside game scenes and during archive/maintenance states;
- archive selector, COIN, HOME, MEMORY / PICK UP and purchase arbitration;
- save/reload/recovery and offline service-worker reload;
- muted Listen progression, mute persistence and in-progress one-shot behaviour;
- first-time discoverability and pacing.

## 7. Cross-agent follow-up

- **Web Developer:** the physical action bank is implemented in source and passes automated checks. Complete browser/device layout, touch, keyboard, focus, screen-reader and audio checks. Refresh the Web handoff, which still describes an older runtime snapshot and omits the completed bank.
- **Systems Engineer:** decide whether visitor-authored impressions belong in the frozen slice; if yes, provide a game-save-only API that never mutates archive Notes/collection.
- **Game Designer:** refresh the design checklist/handoff; it still marks the physical bank as not implemented even though the source now contains it. Confirm Field Impression acceptance or defer it explicitly.
- **Sound Designer:** reconcile the cooling-switch cue statement with current host source and update the action-bank cue mapping. Preserve one shared audio owner/mute preference.
- **Project owner:** perform the independent browser/device test using the owner guide and decide whether the Field Impression gap blocks acceptance.

## 8. Branch/release state

- Shared branch: `game-design`.
- PR #18 remains open/draft.
- Branch comparison at preparation: 168 commits ahead, 2 behind `main`.
- No merge, deployment, reset, force-push or main-branch history repair was performed by QA.
- The previously disclosed two accidental QA-only commits on `main` remain owner-controlled; QA has not rewritten or reverted them.

**QA conclusion:** the machine-host and new action-bank automated acceptance gates pass (82/82). QA contribution is **READY WITH KNOWN LIMITATIONS** for the project owner's independent browser test. This is not an overall game release approval.

## Owner-correction briefs — current owner decisions and verification

Before using this document as the basis for a new task, implementation, design revision or QA pass, read the [Owner-Correction Briefs index](../implementation/owner-correction-briefs/README.md) and inspect every relevant brief. These briefs collect explicit owner findings from review of the integrated application, including bugs, incorrect UI/design, confusing interactions and implementation suggestions. A relevant brief supersedes conflicting older instructions or assumptions in this document. Record related brief/item IDs in the task and handoff. Track resolution in the original brief; mark an item SOLVED only after the requested change is actually implemented and verified at an exact commit SHA. For UI/interaction changes, include representative real-browser/device evidence. Do not mark a defect solved from documentation edits or automated tests alone.
