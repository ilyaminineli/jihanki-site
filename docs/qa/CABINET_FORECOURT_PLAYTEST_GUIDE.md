# JIHANKI — Cabinet Yard Collaborator Playtest Guide

## Current candidate and participant protocol — 19 December 2026

**Repository:** ilyaminineli/jihanki-site  
**Shared working branch:** `game-design`  
**Exact source-verified runtime candidate:** [`3792594592b057c35817680987725bbbc9f8e4fc`](https://github.com/ilyaminineli/jihanki-site/commit/3792594592b057c35817680987725bbbc9f8e4fc)  
**Exact-head QA baseline:** [run #50412853926](https://github.com/ilyaminineli/jihanki-site/actions/runs/50412853926) — 336/336 regression tests passed.  
**Exact-head archive/browser workflow:** [run #50412853903](https://github.com/ilyaminineli/jihanki-site/actions/runs/50412853903) — 72/72 production game tests, 10/10 additional game validation tests, 336/336 full regression tests, 384 runtime archive records and relationships, Markdown links/anchors, local assets, generated indexes, offline shell, interface and 365-asset media manifest passed. Desktop/mobile Chromium passed 14/14 checks with zero reported errors or warnings. [Browser QA artifact](https://github.com/ilyaminineli/jihanki-site/actions/runs/50412853903/artifacts/17278341821).

These are automated results for the source-verified runtime candidate only. At session time, re-check the branch head, open that exact build, and record its SHA and corresponding CI run in the participant record. Documentation-only updates after this candidate do not constitute a new runtime test.

The current browser flow covers the original cabinet in `index.html`, photo-02 trace entry, Yard, Three Marks / Return Channel, all five Memory Weave investigation sources, both evidence-qualified connections, Field Notebook, HOME/reload/PHOTO re-entry, Atlas place/Chronicle/Constellations/Trajectories and exact contextual source returns. The Chronicle path specifically opens canonical `photo-251`, follows its date affordance and returns to the same source record. Desktop/mobile Chromium emulation is not physical-device evidence.

**Historical performance reference — 9 December 2026 candidate:** the scripted cabinet session observed 135 same-origin resources / 9.76 MB desktop and 185 / 22.58 MB mobile, with a maximum long task of 84 ms in each viewport. These are cumulative scripted-session measurements on a local static server, not production network or cold-first-paint budgets, and have not been remeasured for the 19 December candidate.

**Human evaluation is still pending.** The whole-cabinet [M11 Uncoached Visitor Evaluation](../design/research/2026-12-05-JIHANKI-M11-UNCOACHED-VISITOR-EVALUATION.md) remains the primary cold-start protocol. The new [M11 Physical-Control Comprehension Study](../design/research/2026-12-06-JIHANKI-M11-PHYSICAL-CONTROL-COMPREHENSION.md) adds a separate controlled task phase for the eight stable verbs across all three scenes. Use its [control session record](../design/research/2026-12-06-JIHANKI-M11-PHYSICAL-CONTROL-SESSION-RECORD-TEMPLATE.md). Do not name or explain controls before the uncoached phase ends. No participant session is claimed.

The Memory Weave scene has five investigation endpoints: photo-251, photo-206, daily-2026-07-25, sound-12 and tunnel. The displayed **6 / 6 SOURCES READ** counter is game-wide because it also includes photo-02, the Yard entry anchor. Do not explain the counter to the participant before observing whether they distinguish the global register from the five investigation endpoints. Opening a source is not proof that the participant understood it.

**Evidence boundary:** no physical-button hardware, physical-device ergonomics, actual screen-reader, audible-playback or unfamiliar-player acceptance is claimed by CI. Automated axe-core reports are not a complete accessibility audit. JH-UI-001 C1–C4 remain IN_PROGRESS and C5 remains BLOCKED.

## 0. Owner quick start

**Shared working branch:** `game-design`  
**Exact source-verified runtime candidate:** `3792594592b057c35817680987725bbbc9f8e4fc`  
**Player entry point:** `index.html` in the original cabinet. Do not open `game.html` or use a separate game shell.

**Automated baseline:** [QA run #50412853926](https://github.com/ilyaminineli/jihanki-site/actions/runs/50412853926) passed 336/336 tests. [Archive/Browser run #50412853903](https://github.com/ilyaminineli/jihanki-site/actions/runs/50412853903) passed archive/reference integrity and desktop/mobile Chromium on the source-verified runtime candidate above. The browser artifact is [jihanki-browser-qa-3237](https://github.com/ilyaminineli/jihanki-site/actions/runs/50412853903/artifacts/17278341821). Automated tests do not establish novice comprehension, physical feel or assistive-technology acceptance.

**Participant flow:** begin at ordinary JIHANKI home in a clean disposable profile with only the game save reset. Run the general M11 uncoached segment before the control-specific diagnostic. The detailed control tasks live in the [M11 Physical-Control Comprehension Study](../design/research/2026-12-06-JIHANKI-M11-PHYSICAL-CONTROL-COMPREHENSION.md).

**Stable eight-button action bank in the current candidate:**

| Button | Fixed label | Candidate role                                  |
| -----: | ----------- | ----------------------------------------------- |
|      1 | INSPECT     | Inspect focused object / record                 |
|      2 | FOLLOW      | Follow the next trace / connected record        |
|      3 | LISTEN      | Listen to current scene / sound record          |
|      4 | COMPARE     | Compare relevant objects / archive records      |
|      5 | LOCATE      | Open the geographic Memory Map                  |
|      6 | PRESERVE    | Keep the focused source in the visitor Museum   |
|      7 | CONTEXT     | Open Pocket, Field Notebook and scene tools     |
|      8 | RETURN      | Unwind one level in the current machine context |

The verb labels and accessible names remain stable across scenes; only the contextual target and enabled state change. The resolver covers Cabinet Yard, Return Channel and Memory Weave. See the moderator study for the exact target matrix. Do not present that matrix to participants before their unprompted tasks.

**Other controls remain separate:**

- The eight tall selectors continue to open archive categories.
- COIN remains the archive credit / transaction control.
- Physical HOME exits game mode to ordinary JIHANKI home while preserving game progress.
- MEMORY / PICK UP remains the physical transfer / pickup control.
- BACK TO TRACE restores the active game scene after temporary archive browsing.
- In-world RETURN is not a synonym for HOME or BACK TO TRACE.

**Existing automation:** the browser path checks the integrated cabinet, game scenes, archive viewer and return routes. It is not a human-comprehension result, physical-button test or actual screen-reader acceptance.

**Browser matrix:** desktop Chromium 1440 × 960 and mobile/touch emulation 390 × 844. The latter is not physical-device evidence.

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

The eight smaller round controls are a **fixed verb bank** and remain separate from the eight tall archive selectors. Their visible legend, labels and accessible names retain the same eight positions in every game scene. Targets resolve through `js/game/action-map.mjs`; do not substitute scene-specific labels or meanings.

| Button | Fixed label | Cabinet Yard                | Return Channel                            | Memory Weave                                            |
| -----: | ----------- | -------------------------------- | ----------------------------------------- | ------------------------------------------------------- |
|      1 | INSPECT     | Inspect cabinet face             | Inspect relay plate                       | Open next unread / focused source                       |
|      2 | FOLLOW      | Continue through service seam    | Follow linked photo-02 record             | Follow next endpoint in selected relationship           |
|      3 | LISTEN      | Inspect Yard hum            | Listen at return pipe                     | Open sound-12 interaction                               |
|      4 | COMPARE     | Open archive-thread entry        | Compare Three Marks                       | Confirm available connection after source prerequisites |
|      5 | LOCATE      | Open Memory Map                  | Open Memory Map                           | Open Memory Map                                         |
|      6 | PRESERVE    | Preserve Yard source anchor | Preserve relevant source context          | Preserve focused / related source                       |
|      7 | CONTEXT     | Open utility hub                 | Open utility hub and mechanism tools      | Open utility hub                                        |
|      8 | RETURN      | Unavailable at entry scene       | Unwind nested panel / return to Yard | Unwind nested panel / return to Yard               |

The fixed accessible names do not change by scene; only the contextual target and enabled state may change. Return Channel Context tools include SEAT THE CARBON SLIP, OPERATE THE COOLING RELAY and SELECT THE PIPE CYCLE. These are contextual CRT controls, not extra permanent verbs.

Test:

- the legend and round bank are visually distinct from the eight tall archive selectors;
- pointer, touch and keyboard activation dispatch the same action target;
- visible label, accessible name, title, disabled state and focus remain understandable;
- participants can tell a deliberately unavailable action from a broken button;
- the action bank does not alter archive selectors, COIN, HOME, MEMORY / PICK UP, purchases, dispensing or maintenance.

Outside active supported game CRT scenes, while ordinary archive content or a record dialog occupies the CRT, and during maintenance/service, the action bank remains hidden, `aria-hidden` and disabled.

**Human acceptance:** follow the [M11 Physical-Control Comprehension Study](../design/research/2026-12-06-JIHANKI-M11-PHYSICAL-CONTROL-COMPREHENSION.md). Automated mapping tests do not prove first-time comprehension or comfortable real-device operation.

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
| PHOTO / trace entry                | From archive home, activate PHOTO, open `photo-02`, then activate FOLLOW RETURN TRACE.                                            | The contextual record action enters the saved Yard in the same CRT; no generic home launcher, page, route or iframe appears.                                                                                                                                                 |
| COIN                               | Press in archive mode and during the game trace.                                                                                  | The original accepted-credit handler remains active. Credits are archive credits, never game currency or quest requirements.                                                                                                                                                      |
| HOME                               | Press from Return Channel, a game panel, and an archive subview while game mode is active; separately test ordinary archive mode. | Game-mode HOME exits to the ordinary JIHANKI home rendered by the original machine; game save is preserved. Re-enter via PHOTO → `photo-02` → FOLLOW RETURN TRACE and verify resume. Outside game mode, original HOME-to-archive-home behaviour remains. No URL change or reload. |
| MEMORY / PICK UP — pending         | In Yard with Carbon Slip waiting, activate the physical pickup control, not the CRT hotspot.                                 | Collects `obj-carbon-slip` once via `pickup-tray`, stored only in game save. No archive stock, credit, receipt or collection mutation.                                                                                                                                            |
| MEMORY / PICK UP — already held    | Press again after collection.                                                                                                     | Explicit already-retrieved response; no duplicate object, pickup sequence or random archive dispense.                                                                                                                                                                             |
| MEMORY / PICK UP — Return Channel  | Press in the internal scene.                                                                                                      | Opens the game-local POCKET panel; does not invoke archive `dispense()`.                                                                                                                                                                                                          |
| MEMORY / PICK UP — archive/service | Test ordinary archive mode, open an archive category, arm maintenance long-hold, and test while an archive purchase is pending.   | The game adapter yields to archive/service/purchase ownership. No combined transactions. Original maintenance `pointerdown` path remains.                                                                                                                                         |
| CRT / return context               | Visit Yard, Return Channel, Pocket/Notebook, and archive category/record views during game mode.                             | Cabinet and controls remain present. BACK TO TRACE restores the exact prior game scene after temporary archive viewing. Physical HOME exits to ordinary JIHANKI home. The in-world `channel-return` action moves from Return Channel to Yard.                                |
| Application location               | Observe URL before/after transitions.                                                                                             | Remains in the original `index.html` application.                                                                                                                                                                                                                                 |

Do not invent an action mapping. Use the authored mappings above. Missing labels, incorrect dispatch, a hidden return path, or control ownership conflicts are integration blockers.

## 1. Current build and test record

- **Exact-head CI:** workflow #47125530253, archive job 144320751745 and Chromium job 144320752198, on 1c3afc5ffbe2c8a6b9194025a941763d42f80faf — both PASS.
- **Archive regression:** 133/133 full legacy tests and 14/14 game-core tests passed; syntax, sitemap, SEO, generated offline shell, interface hierarchy, archive/relationships/local assets and media-manifest checks all passed.
- **Chromium:** desktop 1440 × 960 and mobile/touch emulation 390 × 844; both pass, two viewport reports, zero page errors and zero warnings.
- **Artifact:** jihanki-browser-qa-1788 / ID 15732740454. Contains screenshots, per-viewport JSON and axe-core reports.
- **Memory Weave:** five canonical source records opened through the archive viewer; both connections remained gated until their required endpoints were read; every viewer returned through BACK TO TRACE; exactly two source-linked Notebook discoveries persisted with source IDs, truth layers and caveats.
- **Notebook/recovery:** Field Notebook and history dialog checked on first visit and after reload; HOME hid, aria-hid and disabled the game action bank; PHOTO → photo-02 → FOLLOW RETURN TRACE resumed the saved Memory Weave state.
- **Hotspot keyboard:** ArrowRight advances, ArrowLeft moves back, and both ends wrap, tested against visible/enabled Yard hotspots at both browser viewports.
- **Accessibility/layout automation:** zero axe-core violations in tested Memory Weave, Notebook and Notebook-history contexts; no horizontal page overflow. This is not full WCAG or assistive-technology acceptance.
- **Not run / not accepted:** no local checkout or local Node execution, no physical handset, no screen-reader session, no actual audible-playback test and no unfamiliar-player session.

For the unfamiliar-player session, use the moderator-only Game Designer protocol linked above. Keep intended answers and reference interpretations hidden. The procedures below remain technical setup, reset, regression and recovery guidance; they are not a coaching script.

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
