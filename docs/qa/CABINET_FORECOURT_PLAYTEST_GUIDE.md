# JIHANKI — Cabinet Forecourt Collaborator Playtest Guide

## Gameplay change and exact-head verification — 3 December 2026

M2 replaces the Return Channel's no-op WAIT control with CYCLE. The five evidence/preparation prerequisites remain, but they only make COMPARE ready to test; the selected cycle is a separate solution condition. The fictional mechanism has two independent controls: cooling relay power/vibration and cycle rhythm. STEADY produces a blurred, non-completing comparison; THREE / REST produces three separate impressions and a release gap. This is fictional game design, not a historical machine or archive claim.

**Status:** Automated regression, archive-integrity and desktop/mobile Chromium checks pass at `a73e51100bc29dc9e071e24ec30618351299b7f2`. The M2 test sequence includes wrong comparison, reversible cycle selection, completion, Pocket reward, HOME/reload/re-entry. An uncoached unfamiliar-player session has not yet been performed. Physical-device, screen-reader, full manual accessibility, audible-playback and owner acceptance remain open.

**Exact verification:** QA baseline #389 / `46983691955` — 121/121 tests; Archive #1668 / `46983691808` — all stages passed; Chromium job `143831477384` — desktop and mobile passed, two viewports, no page errors/warnings. Artifact `jihanki-browser-qa-1668` / ID `15658559190`.
**Target session:** 5–10 minutes
**Audience:** Collaborators unfamiliar with the archive and its design documents

This is a test protocol, not a walkthrough. Do not explain the machine-world model, reveal the discovery conditions or tell the participant which object to inspect before the session. The goal is to see what the build communicates on its own.

## 0. Owner quick start

**Branch:** `game-design`
**Current exact-head candidate:** `a73e51100bc29dc9e071e24ec30618351299b7f2`.
**Latest QA baseline:** [#389 / `46983691955`](https://github.com/ilyaminineli/jihanki-site/actions/runs/46983691955) — 121 tests, 121 passed, 0 failed.
**Latest archive/browser workflow:** [#1668 / `46983691808`](https://github.com/ilyaminineli/jihanki-site/actions/runs/46983691808); archive/reference job `143831477920` passed; desktop/mobile job `143831477384` passed; artifact [jihanki-browser-qa-1668](https://github.com/ilyaminineli/jihanki-site/actions/runs/46983691808/artifacts/15658559190) / ID `15658559190`.
**Entry point:** `index.html` served from the repository root. Do not open `game.html` as the game entry.

**Browser flow actually exercised:** Playwright Chromium completed PHOTO → `photo-02` → FOLLOW RETURN TRACE → Forecourt → Carbon Slip pickup → Pocket/details dialog → Return Channel → physical HOME → reload and PHOTO re-entry on desktop **1440×960** and mobile/touch emulation **390×844**. The Carbon Slip persisted in the game-local Pocket; no page errors, failed local requests or horizontal overflow were reported.

**Keyboard and target results:** desktop Tab reached all eight physical game-action buttons in order with visible 2px focus rings; Enter activated Return Channel. Target rectangles: **36.38×34.92 CSS px** desktop and **27.07×25.99 CSS px** mobile emulation. Reduced-motion was active with **0.01ms** button transition. Pocket details close restored focus to its opener; after HOME the action bank was hidden, `aria-hidden="true"` and disabled.

**Current automated result:** the exact-head #1668 Chromium run completed the M2 interaction sequence at both configured viewports and uploaded screenshots/accessibility reports. Archive/reference and media-manifest validation passed on the same candidate. Review the artifact's axe/incomplete-check details manually; a passing automated job is not full WCAG or assistive-technology acceptance.

**Verification boundary:** Chromium was headless desktop and mobile/touch emulation, not a physical handset. It does not establish screen-reader, audible playback/mute, or owner playtest acceptance.

This is a static HTML/CSS/JavaScript application. No package install or build step is required for the owner playtest.

**Verification boundary:** the current Node and browser evidence is recorded above. Chromium desktop/mobile emulation is not physical-device acceptance. Complete the owner’s physical-device, screen-reader and audible-playback matrix on the current shared branch and record browser/device, viewport and evidence before marking any UI correction solved.

1. Check out or update the shared branch:
   `git checkout game-design`
   `git pull`
2. Open a terminal in the repository root and start the server:
   `python -m http.server 8000`
   On Windows, use `py -m http.server 8000` if that is the installed Python launcher.
3. Open `http://localhost:8000/`. Do not open `game.html` as the game entry.
4. In the original machine, select PHOTO, open canonical record `photo-02`, then activate **FOLLOW RETURN TRACE** inside the record viewer. Only the CRT content should change.

The application registers its service worker on `localhost`. After switching to a newer commit, use a hard reload. If the previous app shell persists, unregister only the JIHANKI service worker in the browser's Application/Storage developer panel and reload. Do not clear all site data or local storage as a cache troubleshooting step.

### Reset only the game save

Preferred method: while the game is active, open **SAVE / STATUS** inside the CRT, choose **RESET GAME SAVE**, and confirm. This uses the engine reset API and clears only the game-specific save state.

For technical recovery only, the game save uses these three local-storage keys:

- `jihanki.game-engine.save.v1`
- `jihanki.game-engine.backup.v1`
- `jihanki.game-engine.recovery.v1`

Those exact keys can be removed from the local JIHANKI origin's DevTools Console:

```js
[
  "jihanki.game-engine.save.v1",
  "jihanki.game-engine.backup.v1",
  "jihanki.game-engine.recovery.v1",
].forEach((key) => localStorage.removeItem(key));
```

Do not call `localStorage.clear()`, use broad “Clear site data”, or remove archive/collection/receipt keys. Prefer the in-game Reset control because it resets in-memory engine state as well.

### Supplied cabinet layout measurements

The supplied `css/layout/jihanki_layout.css` is a measurement export, not the stylesheet loaded by the application. It includes unscoped measurement declarations and a placeholder image URL; do not link it directly from `index.html`. The Web Developer translated the measurements into the live machine CSS and the separate `css/game-action-buttons.css`.

| Surface / control              | Position and dimensions on the 904 × 1656 machine canvas            |
| ------------------------------ | ------------------------------------------------------------------- |
| Cabinet artwork                | x=3, y=8; 899 × 1646                                                |
| CRT                            | x=176.91, y=134.87; 549.18 × 431.25                                 |
| COIN                           | x=776.12, y=774.88; 62.76 × 60.24                                   |
| HOME                           | x=750.1, y=1234.22; 114.8 × 73.57                                   |
| MEMORY / PICK UP               | x=174.92, y=1354.35; 553.15 × 172.3                                 |
| Original archive slots         | Eight `.product` buttons; 143.13 × 246.5 each                       |
| Additional game-action buttons | Eight buttons; 62.76 × 60.24 each; x=126/282/437/593 and y=883/1213 |

The eight tall archive selectors and the eight smaller game-action buttons are separate banks. The original selectors keep VIDEO, PHOTO, UTAU, DOCS, MUSIC, SOUND, NOTES and PERF. The additional buttons have this source-level mapping:

| Button     | Forecourt                        | Return Channel                 |
| ---------- | -------------------------------- | ------------------------------ |
| `button_1` | FACE — `cabinet-face`            | RELAY — `relay-plate`          |
| `button_2` | PHOTO — `photo-two` / `photo-02` | PIPE — `return-pipe`           |
| `button_3` | LISTEN — `forecourt-hum`         | USE SLIP — `slip-slot`         |
| `button_4` | SEAM — `service-seam`            | COOLING — `cooling-switch`     |
| `button_5` | WAIT — `forecourt-wait`          | COMPARE — `three-cut-marks`    |
| `button_6` | STATUS — game Status panel       | CYCLE — `pulse-cycle-selector` |
| `button_7` | POCKET — game inventory          | POCKET — game inventory        |
| `button_8` | NOTEBOOK — game Field Notebook   | NOTEBOOK — game Field Notebook |

The live bank is in the original `#viewport` and uses the same responsive `--scale` transform as the cabinet. It is hidden and disabled outside active game-mode CRT scenes. The `#game-action-buttons` container is a named semantic group (`role="group"`, `aria-label="Cabinet game actions"`); its existing children remain the eight scene-mapped native buttons. Each circular face displays a decorative inline SVG pictogram only; the full action wording remains in each button's `aria-label` and `title`. Do not expect visible microtext. QA commit `9d2bc97ed719bf2fd56e356421eded93a2afb14f` asserts the group role; exact QA run #189 includes that test. Source/automated checks do not prove actual visual clarity, group/button announcement quality or physical touch response.

### Pictogram appearance and accessible names

Verify the pictogram is visible, the circular hit area remains transparent, and the button has the exact scene-specific accessible name and title:

| Button | Cabinet Forecourt `aria-label` / title | Return Channel `aria-label` / title                          |
| ------ | -------------------------------------- | ------------------------------------------------------------ |
| 1      | Inspect cabinet face                   | Inspect the relay plate                                      |
| 2      | Open the documentary photograph        | Listen at the return pipe                                    |
| 3      | Listen to the forecourt signal         | Use the Carbon Slip at the slot                              |
| 4      | Enter the Return Channel               | Operate the cooling relay                                    |
| 5      | Wait at the Forecourt                  | Compare the three marks                                      |
| 6      | Open game status                       | Toggle the return-pipe cycle between STEADY and THREE / REST |
| 7      | Open the game Pocket                   | Open the game Pocket                                         |
| 8      | Open the game Field Notebook           | Open the game Field Notebook                                 |

The SVG itself should be decorative (`aria-hidden="true"`, `focusable="false"`); accessible wording belongs to the native button. Verify that the face has no small visible text, that focus is visible, and that switching scenes updates both the accessible name and `title`. In a screen reader, verify that the container is announced as the labelled “Cabinet game actions” group and that tabbing through it exposes the eight current scene-specific button names without duplicate SVG descriptions. The automated role assertion is not a substitute for this listening test.

## Mandatory architecture and machine-control gate

Start from the repository root `index.html` and the original JIHANKI cabinet. The cabinet remains the persistent frame. The game changes only the existing CRT content. Do not open or link to `game.html` as a player-facing game destination. A separate playable page, full-page shell or iframe is a P0 failure.

### Original archive selector bank

The original eight tall selector buttons remain archive navigation in both ordinary and game mode:

| Physical selector | Required label and category |
| ----------------- | --------------------------- |
| `#video`          | VIDEO / `video`             |
| `#photo`          | PHOTO / `photo`             |
| `#note`           | UTAU / `utau`               |
| `#yokai`          | DOCS / `text`               |
| `#music`          | MUSIC / `music`             |
| `#sound`          | SOUND / `sound`             |
| `#text`           | NOTES / `text-index`        |
| `#other`          | PERF / `performance`        |

For each selector, confirm the original label/category, open the canonical archive category inside the same CRT, and verify **BACK TO TRACE** restores the exact previous game scene. No archive-category activation should silently advance a quest or alter the game inventory.

### Additional physical game-action bank

The eight smaller buttons are separate from the archive selectors. Verify the pictogram-only face, full accessible name/title and action in both game scenes. The exact wording is listed in the Pictogram appearance and accessible names table above:

| Button | Cabinet Forecourt                 | Return Channel                        |
| ------ | --------------------------------- | ------------------------------------- |
| 1      | FACE — inspect `cabinet-face`     | RELAY — inspect `relay-plate`         |
| 2      | PHOTO — open canonical `photo-02` | PIPE — select Listen at `return-pipe` |
| 3      | LISTEN — `forecourt-hum`          | USE SLIP — `slip-slot`                |
| 4      | SEAM — enter via `service-seam`   | COOLING — `cooling-switch`            |
| 5      | WAIT — `forecourt-wait`           | COMPARE — `three-cut-marks`           |
| 6      | STATUS — game Status panel        | CYCLE — `pulse-cycle-selector`        |
| 7      | POCKET — game inventory           | POCKET — game inventory               |
| 8      | NOTEBOOK — game Field Notebook    | NOTEBOOK — game Field Notebook        |

For each scene, test pointer/touch and keyboard activation. Confirm the physical button and the matching in-CRT hotspot/panel produce the same state change, without duplicate rewards or quest transitions. Confirm the label and accessible name change when switching scenes.

Outside active game-mode CRT scenes, the action bank must be hidden, `aria-hidden`, and disabled. Verify it remains unavailable while ordinary archive content or a record dialog occupies the CRT, and during maintenance/service. The bank must never intercept the original archive selectors, COIN, HOME, MEMORY / PICK UP, archive purchases or maintenance long-hold.

### Compact CRT scene and machine-owned secondary dialogs

The game remains inside the original `#screen-content` CRT. Long-form content uses the existing machine-owned `#artifact` window through `JIHANKI_MACHINE.openGameDialog/closeGameDialog`; it is not a second modal or separate application surface.

- The scene stage is 78px high. Long orientation text is behind the collapsed **READ ORIENTATION** disclosure.
- Pocket keeps a short item-description preview in the CRT. Select **VIEW OBJECT DETAILS** to open the full object description in the existing machine window.
- Field Notebook shows the two latest entries. Select **OPEN FULL FIELD NOTEBOOK** to inspect the complete game-local history in the machine window. The optional Field Impression composer remains collapsed by default.
- Save / Status presents **BACKUP / IMPORT / RESET**. Select it to open the machine-owned save-tools window; the underlying Save / Status CRT panel remains in place.
- Use the existing machine close control, backdrop click and Escape to close. Verify Tab remains within the open dialog and focus returns to the initiating control when it is still present.
- After a successful save import or reset in a disposable test profile, the machine window closes, Save / Status is re-rendered, and focus moves to the equivalent newly rendered Save Tools opener.
- The machine dialog suppresses the background audio profile while open and restores the underlying game-scene profile on close.
- The CRT remains the single underlying scroll surface. Check that preview content, dialog lists/forms, close action and return controls do not clip or overlap at desktop and mobile sizes.

**Pass signals:** the long-form panel opens inside the original JIHANKI machine window; the current game scene remains behind it; the initiating focus target is restored; Save / Status remains usable after import/reset; no duplicate modal, URL change or second game shell appears. QA VM/source tests cover the adapter contract but do not prove live visual fit, screen-reader announcements or real-browser focus.

### Other physical controls

| Physical surface                   | QA action                                                                                                                         | Pass condition                                                                                                                                                                                                                                                                    |
| ---------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| PHOTO / trace entry                | From archive home, activate PHOTO, open `photo-02`, then activate FOLLOW RETURN TRACE.                                            | The contextual record action enters the saved Forecourt in the same CRT; no generic home launcher, page, route or iframe appears.                                                                                                                                                 |
| COIN                               | Press in archive mode and during the game trace.                                                                                  | The original accepted-credit handler remains active. Credits are archive credits, never game currency or quest requirements.                                                                                                                                                      |
| HOME                               | Press from Return Channel, a game panel, and an archive subview while game mode is active; separately test ordinary archive mode. | Game-mode HOME exits to the ordinary JIHANKI home rendered by the original machine; game save is preserved. Re-enter via PHOTO → `photo-02` → FOLLOW RETURN TRACE and verify resume. Outside game mode, original HOME-to-archive-home behaviour remains. No URL change or reload. |
| MEMORY / PICK UP — pending         | In Forecourt with Carbon Slip waiting, activate the physical pickup control, not the CRT hotspot.                                 | Collects `obj-carbon-slip` once via `pickup-tray`, stored only in game save. No archive stock, credit, receipt or collection mutation.                                                                                                                                            |
| MEMORY / PICK UP — already held    | Press again after collection.                                                                                                     | Explicit already-retrieved response; no duplicate object, pickup sequence or random archive dispense.                                                                                                                                                                             |
| MEMORY / PICK UP — Return Channel  | Press in the internal scene.                                                                                                      | Opens the game-local POCKET panel; does not invoke archive `dispense()`.                                                                                                                                                                                                          |
| MEMORY / PICK UP — archive/service | Test ordinary archive mode, open an archive category, arm maintenance long-hold, and test while an archive purchase is pending.   | The game adapter yields to archive/service/purchase ownership. No combined transactions. Original maintenance `pointerdown` path remains.                                                                                                                                         |
| CRT / return context               | Visit Forecourt, Return Channel, Pocket/Notebook, and archive category/record views during game mode.                             | Cabinet and controls remain present. BACK TO TRACE restores the exact prior game scene after temporary archive viewing. Physical HOME exits to ordinary JIHANKI home. The in-world `channel-return` action moves from Return Channel to Forecourt.                                |
| Application location               | Observe URL before/after transitions.                                                                                             | Remains in the original `index.html` application.                                                                                                                                                                                                                                 |

Do not invent an action mapping. Use the authored mappings above. Missing labels, incorrect dispatch, a hidden return path, or control ownership conflicts are integration blockers.

## 1. Build and test record

Complete before each session:

| Field                           | Record                      |
| ------------------------------- | --------------------------- |
| Branch / commit                 |                             |
| Build date                      |                             |
| Browser and version             |                             |
| Device / operating system       |                             |
| Viewport / orientation          |                             |
| Input                           | Keyboard / touch / both     |
| Save state                      | Fresh / existing / imported |
| Audio                           | Available / blocked / muted |
| Reduced motion                  | On / off                    |
| Tester familiarity with JIHANKI | None / some / familiar      |

Use a fresh browser profile for the first-run path. Do not clear a participant's existing collection or machine data to create a test state. Keep test profiles separate from the creator's everyday archive.

## 2. Participant instructions

Read only this:

> Please explore the cabinet for a few minutes. You can look around, open things, listen or move between spaces. There is no score and you do not need to finish anything. Please say what you are noticing and what you expect an interaction to do. You can stop whenever you like.

Do not teach the controls unless the participant cannot proceed after a reasonable attempt. Record the first point at which help was needed.

## 3. Five-to-ten-minute session

### A. First encounter — approximately 1 minute

1. Start from a fresh save.
2. Observe whether the participant recognises the cabinet as the starting environment.
3. Note what they believe can be inspected or operated.
4. Ask what they expect will happen when they interact with the machine.
5. Confirm that the cabinet remains visible and that the first interaction changes or uses the existing CRT/machine surface rather than navigating to a different game page.

**Pass signals:** the original cabinet is recognisable and remains visible; at least one useful action is discoverable through its own controls; the CRT responds in place; no separate game page or shell is entered; the first interaction does not require reading a long explanation.

### B. Inspection and movement — approximately 1–2 minutes

1. Let the participant inspect the visible interactive elements.
2. Ask them to move or navigate using the input that is natural for their device.
3. Observe focus feedback, pointer/tap targets, scrolling and orientation behaviour.
4. Ask whether the machine's controls feel like parts of one system.

**Pass signals:** every interactive element has a visible or accessible affordance; keyboard focus is visible; touch targets can be used without accidental adjacent activation; movement does not hide the return path.

### C. Threshold and second space — approximately 1 minute

1. Let the participant find a transition into an internal or adjacent machine-world view presented inside the CRT or an approved cabinet surface.
2. Do not tell them which selector, hotspot or control to use.
3. Ask what changed and whether the new space still feels connected to the cabinet.
4. Ask them to return to the previous space without assistance.

**Pass signals:** the transition is discoverable but not mandatory to understand the opening; the second space feels like part of the machine-world; the participant can retrace the transition.

### D. Object and optional discovery — approximately 3–4 minutes

1. Let the participant find and retrieve the Carbon Slip through physical MEMORY / PICK UP. Do not explain its use.
2. Let the participant enter Return Channel, inspect the relay plate and select LISTEN at the return pipe. Record whether the written three-pulse / pause clue is understandable without audible playback.
3. Let the participant try COMPARE before seating the slip and powering the relay. Record whether the feedback distinguishes missing evidence/preparation from a wrong hypothesis.
4. Let the participant seat the Carbon Slip and power the cooling relay. Do not identify either control as the answer; observe whether they distinguish preparation from the actual cycle choice.
5. Before the participant changes CYCLE, ask a neutral question: **“What do you think the marks, cuts and pipe pattern are telling you?”** Record their exact explanation and confidence. Do not offer the words STEADY or THREE / REST.
6. Let them decide what to operate and when to compare. If they try the initial setting, observe the result and whether the blurred band communicates a continuous-contact failure. Do not coach them toward another setting.
7. If they change the cycle, observe whether the CRT readout makes the current state legible and whether they can explain the reason for the change. A completed discovery should be visible in the CRT record and the game-local Pocket/Notebook.
8. Before success, test cooling-off invalidation on a separate moderator-controlled recovery pass if the participant has not already explored it: switch cooling off and COMPARE; it must be incomplete, then recover by powering it again. Do not disrupt or erase the participant's completed save.
9. Repeat a completed comparison and verify that the reward and note are not duplicated. Revisit the scene and ask what, if anything, the player would inspect again.

Do not tell the participant the five readiness prerequisites, the existence of two cycle settings, or the intended solution before the session. The discovery remains optional; once they pursue it, observe their reasoning rather than coaching the control sequence.

**Moderator-only expected behavior (do not read aloud or show before the session):** the five evidence/preparation prerequisites make the mechanism ready to test. With cooling powered and the Carbon Slip seated, STEADY returns an accepted but non-completing blurred-band result. The player can reverse the selector and test again. THREE / REST completes the fictional contact-and-release mechanism and adds one Return-Channel Rubbing to Pocket/Notebook. Power-off invalidates readiness before completion. This is an authored fictional game rule, not documentary archive fact.

**Pass signals:** the player makes a hypothesis from the three marks, three cuts and written pulse/pause clue; distinguishes relay power from cycle rhythm; can interpret a wrong result and recover without a hint; can explain why their final configuration matches the evidence; understands the rubbing as fictional; and can state whether the machine/archive encounter makes them want to explore further. No arbitrary waiting, random roll, timer, hearing-only clue or irreversible failure is required.

### E. Record and return — approximately 1 minute

1. Let the participant receive the authored quest/discovery notebook entry.
2. Ask what the record means and whether it is clear that this is a game artifact rather than a new documentary archive fact.
3. Ask the participant whether they expected to be able to add their own field impression.
4. Ask the participant to return to the cabinet.
5. Observe whether their location and any relevant state are preserved correctly.

**Current implementation:** Field Notebook includes a collapsed **LEAVE A FIELD IMPRESSION / INTERPRETIVE** composer with a 500-character limit. A submitted impression is stored as an interpretive visitor entry in the game-owned save/notebook model. It is not added to canonical Notes and does not mutate archive records, archive collection, credits, receipts or stock. It is an optional interpretive note, not a quest condition.

**Owner-scope boundary:** the implementation exists, but the project owner has not yet decided whether visitor-authored Field Impression belongs in the frozen vertical slice or should be deferred. `JH-OWN-001` remains BLOCKED. Do not present the control's existence as owner approval, and do not make it compulsory. Record whether a participant notices it, understands its interpretive status and expects it to be part of the experience. Do not ask a participant to write one as a required task while the owner decision is unresolved.

**Pass signals:** if the owner confirms it is in scope, the collapsed composer can be opened, text is capped at 500 characters, saved game state preserves the note, and the entry remains interpretive/game-local rather than appearing in canonical Notes or archive data. A missing owner decision is a scope blocker, not a participant usability failure.

### F. Persistence and audio — approximately 1–2 minutes

1. Reload the page and verify that intended game progress persists.
2. Verify that an interrupted or corrupt save cannot strand the visitor.
3. Verify the ambient player remains silent before any pointer, key or touch gesture. Then make one deliberate interaction and confirm the existing shared loop activates once, without creating a second player or loop.
4. In Return Channel, inspect the relay, read the written pipe clue, seat the Carbon Slip and operate the cooling relay. Confirm the CRT readout reports each current state. Switch the relay off after all other conditions are met and verify COMPARE is blocked; reactivate it and complete the comparison. The single shared button cue is optional enrichment, not a clue or gate.
5. Toggle the existing machine mute control, reload, and verify the shared preference persists.
6. Repeat the interaction with sound muted; confirm the written response and state change remain understandable without audio.
7. On a separate fresh test profile/save where the Carbon Slip is awaiting pickup, activate physical MEMORY / PICK UP and enable mute while the first pickup cue is active. The expected implementation response is immediate stop/rewind of active one-shots and cancellation of the remaining pickup sequence.
8. Keep mute active until the original first cue would have ended, then unmute. The cancelled `pickupClose` cue must not resume. Also verify no new cue is created while muted.
9. Test a standalone selector or operation one-shot with mute enabled during playback. Record browser/device and whether it stops promptly; do not clear archive data or use `localStorage.clear()`.

**Pass signals:** saved game progress is versioned and recoverable; mute remains active after reload; enabling mute stops active one-shots promptly and permanently cancels an interrupted pickup sequence; unmuting does not resume the cancelled `pickupClose`; accepted operations provide one appropriate shared cue; and no essential clue or progression depends on hearing. QA #230 verifies this control flow in a harness, but physical playback, stop latency, balance and mute persistence still need browser/device verification.

## 4. Input and accessibility checks

Run these checks with a fresh save and again after the main path has been explored.

| Area             | Action                                                                                                                                                                                                                            | Pass condition                                                                                                                                                                                              |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Keyboard         | Tab through controls; activate with Enter/Space; use documented movement keys                                                                                                                                                     | All actions are reachable; focus is visible; focus does not disappear behind overlays.                                                                                                                      |
| Touch            | Use one hand on a narrow phone viewport                                                                                                                                                                                           | Controls are large enough; gestures do not conflict with browser scrolling; no hover-only interaction is required.                                                                                          |
| Return           | Enter a second space and return using keyboard and touch                                                                                                                                                                          | Return control is consistently available and clearly named.                                                                                                                                                 |
| Zoom / text size | Browser zoom and system text scaling                                                                                                                                                                                              | Text and controls do not clip or overlap; content remains usable.                                                                                                                                           |
| Reduced motion   | Enable operating-system reduced-motion preference                                                                                                                                                                                 | Non-essential movement is reduced; all state changes remain understandable.                                                                                                                                 |
| Sound off        | Mute before the discovery and repeat it                                                                                                                                                                                           | Equivalent visual/text information is available; no progression depends on hearing.                                                                                                                         |
| Screen reader    | Inspect names, roles, state announcements and dialog boundaries; verify the labelled `Cabinet game actions` group, eight scene-specific button names, machine-dialog title and close control for Pocket, Notebook and Save Tools. | Group, buttons and dialog are announced meaningfully; focus stays inside the dialog while open and returns to the initiating control after close; scene changes are announced without excessive repetition. |
| Contrast         | Inspect captions, labels, focus rings and disabled controls                                                                                                                                                                       | Text and control states remain legible in both ambient light and dim settings.                                                                                                                              |

A visually ambiguous environment may be intentional. An inaccessible control, hidden focus state or unclear close action is not atmospheric ambiguity.

## 5. Save and recovery checks

Perform these as separate technical passes; do not use them to interrupt the first-time participant session.

- Create progress, reload, and confirm the current scene, collected IDs, flags, quest stage and notebook entries restore consistently.
- Close the tab during a safe state boundary, reopen and verify recovery.
- Simulate malformed JSON and an unknown future schema version. The game must preserve a recoverable state or clearly offer reset; it must not silently overwrite the archive collection.
- Simulate unavailable localStorage and quota/write errors. The visitor must receive honest feedback if progress cannot persist.
- Export a save, import it into a clean profile, and compare all supported fields.
- Import the same save twice and confirm idempotent inventory and quest state.
- Reset using the visible confirmation path and verify only game progress is cleared, not the archive collection or unrelated preferences.
- Verify migrations from each supported prior game-save version with fixtures.

Record the actual save schema version and the exact before/after state for every migration failure.

## 6. Existing archive regression checks

After game testing, verify that the original archive still works independently of the game:

- all eight physical selectors;
- search and opening a search result;
- record close/back behaviour;
- typed relationships and onward links;
- Memory Map and place details;
- chronology and date navigation;
- collection save/reopen, shelves and local collectible objects;
- receipt creation, history and download/print actions;
- maintenance/service view and return;
- Sound Lab/listening views, foreground-media audio suppression;
- reload and direct entry to the archive without starting a game sequence.

Do not interpret the presence of a game inventory object as permission to duplicate its source archive record.

## 7. Post-session questions

Ask after the participant has finished, not during the opening:

1. What did you think the cabinet was?
2. What did you think you could do?
3. Which interaction made you want to continue?
4. What made the second space feel connected or disconnected from the cabinet?
5. Did the collectible change what you could do or understand?
6. Did the optional discovery feel understandable, arbitrary or too hidden?
7. What did you think the receipt/notebook entry represented?
8. Could you return to something you wanted to inspect again?
9. What felt unfamiliar in an interesting way?
10. What felt broken or confusing?

Do not ask only whether the participant liked the atmosphere. Identify the exact interaction that produced the response.

## 8. Observation and issue template

For each issue, capture:

- **ID / severity:** blocker, high, medium or low;
- **Build / commit:**
- **Device / browser / viewport:**
- **Save state:** fresh, existing, imported or corrupted;
- **Steps to reproduce:**
- **Expected result:**
- **Actual result:**
- **Frequency:** always, intermittent or once;
- **Console / network evidence:**
- **Screenshot or short recording:** include only when it helps reproduce the issue;
- **Accessibility impact:**
- **Archive truth-layer / provenance impact:**
- **Suggested owner:** runtime, design, content, sound, accessibility or integration.

Separate interface failures from deliberate interpretive ambiguity. Never “fix” a mystery by silently changing documentary archive content.

## 9. Session sign-off

A session is a successful first-time playtest when the participant can:

- identify the cabinet as the starting environment;
- discover at least one meaningful interaction without instruction;
- enter and leave another space;
- collect the object and understand the response;
- encounter or intentionally skip the optional discovery; if attempting it, complete the causal five-condition sequence and test relay-off invalidation;
- return to the cabinet;
- explain in their own words how the internal space relates to the machine.

A session is not a release sign-off. Technical save recovery, accessibility, mobile/desktop coverage, source integrity and archive regressions require separate recorded checks.

## Owner-correction briefs — current owner decisions and verification

Before using this document as the basis for a new task, implementation, design revision or QA pass, read the [Owner-Correction Briefs index](../implementation/owner-correction-briefs/README.md) and inspect every relevant brief. These briefs collect explicit owner findings from review of the integrated application, including bugs, incorrect UI/design, confusing interactions and implementation suggestions. A relevant brief supersedes conflicting older instructions or assumptions in this document. Record related brief/item IDs in the task and handoff. Track resolution in the original brief; mark an item SOLVED only after the requested change is actually implemented and verified at an exact commit SHA. For UI/interaction changes, include representative real-browser/device evidence. Do not mark a defect solved from documentation edits or automated tests alone.
