# JIHANKI — Cabinet Forecourt Collaborator Playtest Guide

**Status:** Ready for owner playtest with documented limitations; real-browser acceptance is not yet recorded  
**Target session:** 5–10 minutes  
**Audience:** Collaborators unfamiliar with the archive and its design documents

This is a test protocol, not a walkthrough. Do not explain the machine-world model, reveal the discovery conditions or tell the participant which object to inspect before the session. The goal is to see what the build communicates on its own.

## 0. Owner quick start

**Tested branch:** `docs/art-game-direction-and-milestones`  
**QA-tested commit:** `813091bd886bbd1afe201f04855341aaf1bf4588`  
**Entry point:** `index.html` on the local static server

This repository is a static HTML/CSS/JavaScript application; no package install or build step is required for the current owner playtest.

1. Check out or update the shared branch:
   `git checkout docs/art-game-direction-and-milestones`
   `git pull`
2. Open a terminal in the repository root and start the static server:
   `python -m http.server 8000`
   On Windows installations that expose the Python launcher instead, use:
   `py -m http.server 8000`
3. Open `http://localhost:8000/` in the browser. Do not open `game.html` as the game entry.
4. In the original machine, select PHOTO, open the canonical record `photo-02`, then activate **FOLLOW RETURN TRACE** inside the record viewer. The Cabinet Forecourt should replace only the CRT content.

The application registers its service worker on `localhost`. After switching to a newer commit, use a hard reload. If the old app shell persists, unregister only the JIHANKI service worker in the browser's Application/Storage developer panel, then reload. Do not clear all site data or local storage as a cache troubleshooting step.

### Reset only the game save

Preferred method: while the game is active, open **SAVE / STATUS** inside the CRT, choose **RESET GAME SAVE**, and confirm the prompt. The runtime clears only these game-engine keys:

- `jihanki.game-engine.save.v1`
- `jihanki.game-engine.backup.v1`
- `jihanki.game-engine.recovery.v1`

For technical recovery only, those exact three keys can be removed from the local JIHANKI origin's DevTools Console:

```js
[
  "jihanki.game-engine.save.v1",
  "jihanki.game-engine.backup.v1",
  "jihanki.game-engine.recovery.v1"
].forEach((key) => localStorage.removeItem(key));
```

Do not call `localStorage.clear()`, use a broad “Clear site data” action, or remove archive/collection/receipt keys. The game's own Reset control is preferred because it also resets the in-memory engine state immediately.

### Supplied cabinet layout measurements and additional game-action buttons

The new \`css/layout/jihanki_layout.css\` file is a measurement export, not a live stylesheet. It contains unscoped declarations and a placeholder image URL; do not link it directly from \`index.html\`. Its measured cabinet, CRT, COIN, HOME and pickup geometry matches the existing operational CSS. Its additional small-button group is a separate bank from the original tall archive selectors.

| Surface / control | Position and dimensions on the 904 × 1656 machine canvas |
| --- | --- |
| Cabinet artwork | x=3, y=8; 899 × 1646 |
| CRT | x=176.91, y=134.87; 549.18 × 431.25 |
| COIN | x=776.12, y=774.88; 62.76 × 60.24 |
| HOME | x=750.1, y=1234.22; 114.8 × 73.57 |
| MEMORY / PICK UP | x=174.92, y=1354.35; 553.15 × 172.3 |
| Original archive slots | Eight existing \`.product\` buttons; 143.13 × 246.5 each |
| Additional game-action bank | Eight small buttons; 62.76 × 60.24 each; four columns x=126/282/437/593 and two rows y=883/1213 |

The new **game-action bank is a second set of physical controls**, not a replacement for the eight \`.product\` archive selectors. The Game Designer has now supplied the semantic mapping in \`CABINET_FORECOURT_GAME_DESIGN.md\` §§2 and 5:

| Button | Forecourt action | Return Channel action |
| --- | --- | --- |
| \`button_1\` | FACE — inspect \`cabinet-face\` | RELAY — inspect \`relay-plate\` |
| \`button_2\` | PHOTO — open \`photo-02\` via \`photo-two\` | PIPE — listen at \`return-pipe\` |
| \`button_3\` | LISTEN — \`forecourt-hum\` | USE SLIP — \`slip-slot\` (optional) |
| \`button_4\` | SEAM — \`service-seam\` | COOLING — \`cooling-switch\` (optional) |
| \`button_5\` | WAIT — \`forecourt-wait\` | COMPARE — \`three-cut-marks\` |
| \`button_6\` | STATUS — game-local Status panel | WAIT — \`channel-wait\` |
| \`button_7\` | POCKET — game inventory | POCKET — game inventory |
| \`button_8\` | NOTEBOOK — game Field Notebook | NOTEBOOK — game Field Notebook |

**Current implementation status:** the design mapping is documented, but the current \`index.html\`, \`css/machine-shell.css\`, \`js/machine.js\` and \`js/game/cabinet-host.mjs\` still do not contain the eight additional button elements, styles or event handlers. This is a P1 Web Developer integration handoff, not a verified feature. The in-CRT hotspots and panels remain the current alternate route to those game actions. For the present owner session, use those in-CRT controls; do not claim the physical action bank is working.

When the Web Developer implements the bank, verify all eight controls in both scenes. Their visible labels and accessible names must change to the authored mapping; activation by pointer, touch and keyboard must invoke the same engine hotspot/panel action as the corresponding in-CRT control. In ordinary archive mode the new bank must be inactive and must not intercept archive selectors, COIN, HOME, MEMORY / PICK UP, pending purchases or maintenance. Also confirm actions never alter archive categories, credits, stock, receipts or collections.

All of these coordinates belong to the existing 904 × 1656 \`#viewport\`. Its current \`--scale\` calculation is already the single responsive scale owner; new controls must inherit that transform rather than introduce a second viewport or coordinate system. The raw measurement file itself has no media queries or scale declarations.

## Mandatory architecture gate

Start from the repository's root `index.html` and the original JIHANKI cabinet. Do not open or link to `game.html` as a player-facing game destination. Before inviting a tester, confirm that the original cabinet remains visible during every game state, the CRT changes content in place, machine controls remain available, and the complete slice can be played without leaving the JIHANKI application. A separate page, shell or iframe is a P0 failure; stop the session and report it rather than playtesting that build as if it were the intended game. See `JIHANKI_MACHINE_INTEGRATION_CONTRACT.md`.

Before inviting a participant, complete this machine-control audit against the current approved design in `CABINET_FORECOURT_GAME_DESIGN.md` §§3–6. The eight selectors retain their original labels, categories, hit areas and machine-owned handlers in both ordinary and game mode. They are archive navigation, not a second set of game controls.

| Physical selector | Required behaviour in ordinary archive and game mode |
| --- | --- |
| `#video` | VIDEO / `video` — open the canonical video archive in the same CRT. |
| `#photo` | PHOTO / `photo` — open the canonical photo archive in the same CRT; opening `photo-02` offers FOLLOW RETURN TRACE. |
| `#note` | UTAU / `utau` — open the existing UTAU/vocal-work archive. |
| `#yokai` | DOCS / `text` — open the existing documents/text archive. |
| `#music` | MUSIC / `music` — open the existing music archive. |
| `#sound` | SOUND / `sound` — open the existing sound archive/listening material through the shared audio owner. |
| `#text` | NOTES / `text-index` — open canonical Notes. The host may offer a separate GAME FIELD NOTEBOOK action; game notes must remain separate from archive Notes. |
| `#other` | PERFORMANCE / `performance` — open the existing performance archive. |

For every selector, verify its original label and category still match the table, the corresponding archive content appears inside the same CRT, and **BACK TO TRACE** restores the exact previously active game scene when the selector was used during game mode. Opening a category must not silently advance a quest or alter game inventory. The scene-specific actions (inspect, listen, use, operate, compare, enter, wait) belong to labelled CRT hotspots, not relabelled physical selectors.

Also verify the remaining physical controls:

| Physical surface | QA action | Pass condition |
| --- | --- | --- |
| PHOTO / trace entry | From ordinary machine home, activate PHOTO, open canonical record `photo-02`, and inspect its contextual action. | The record viewer offers FOLLOW RETURN TRACE. Activating it changes only the CRT to the saved Forecourt scene; there is no separate home-screen launch button, route, page or iframe. |
| COIN | Press COIN in archive mode and while the game CRT is active. | The original machine-owned accepted-credit handler remains active. Credits remain archive credits and never become game currency, a quest key or a progression condition. |
| HOME | Enter Return Channel and press HOME; open Pocket/Notebook or an archive category during game mode and press HOME; separately test ordinary archive mode. | During game mode, HOME calls the engine's stable return and puts the CRT at `cabinet-forecourt`, keeping game mode active and preserving inventory, notebook, quest progress, flags and visited history. Outside game mode, original HOME-to-archive-home behaviour remains intact. No URL change or reload. |
| MEMORY / PICK UP — pending | In Forecourt with the Carbon Slip waiting, activate the physical pickup button (not the CRT hotspot). | The host collects `obj-carbon-slip` using `pickup-tray` once and stores it only in game save. The hotspot only explains/focuses the physical control. No archive stock, credits, receipts or collection are touched. |
| MEMORY / PICK UP — already collected | Press again in Forecourt after the Carbon Slip is held. | An explicit already-retrieved message appears; the event is consumed by game mode and does not fall through to random archive dispense or play a duplicate pickup sequence. |
| MEMORY / PICK UP — Return Channel | Enter the internal Return Channel and press the physical pickup button. | It opens the game-local POCKET panel inside the CRT; it must not invoke archive `dispense()`. |
| MEMORY / PICK UP — archive/service | Open an archive category, use ordinary archive mode, arm the maintenance long-hold, and simulate an in-flight archive purchase before pressing pickup. | The game adapter yields to the original archive/service/purchase handler. A pending archive transaction completes through the original transaction system; game delivery remains pending and is not combined. The maintenance `pointerdown` long-hold is unchanged. |
| CRT / return context | Enter Forecourt, Return Channel, Pocket/Notebook, and an archive category or record while game mode is active. | Only the existing CRT content changes. Cabinet artwork, selector bank and physical controls remain visible. BACK TO TRACE restores the exact scene; HOME returns to stable Forecourt. |
| Application location | Observe the browser URL before and after each state change. | The visitor remains in the original `index.html` application. No standalone game destination, iframe or replacement shell is used. |

Do not invent an action mapping. Use the authored selector table and the control rules above. A missing handler, changed archive category meaning, ambiguous Pocket/Notebook path, failed HOME return or pickup ownership conflict is an integration blocker, not an invitation to improvise.

## 1. Build and test record

Complete before each session:

| Field | Record |
| --- | --- |
| Branch / commit | |
| Build date | |
| Browser and version | |
| Device / operating system | |
| Viewport / orientation | |
| Input | Keyboard / touch / both |
| Save state | Fresh / existing / imported |
| Audio | Available / blocked / muted |
| Reduced motion | On / off |
| Tester familiarity with JIHANKI | None / some / familiar |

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

### D. Object and optional discovery — approximately 1–2 minutes

1. Let the participant find and inspect the collectible.
2. Observe whether its action and result are understandable.
3. Allow optional exploration for the discovery sequence.
4. Do not reveal its two or three conditions. Record what evidence the participant used, whether the result felt earned and whether it could be skipped.

**Pass signals:** collecting is explicit and repeat-safe; the object has a clear identity and useful response; the optional discovery is deterministic; the visitor is not punished for missing it; no arbitrary waiting or random roll is required for essential progress.

### E. Record and return — approximately 1 minute

1. Let the participant receive the receipt, notebook entry or field impression.
2. Ask what the record means and whether it is clear that this is a visitor-made game artifact rather than a new documentary archive fact.
3. Ask the participant to return to the cabinet.
4. Observe whether their location and any relevant state are preserved correctly.

**Pass signals:** the response is tied to a real action; documentary and interpretive/fictional layers are legible; the participant can return to the cabinet reliably.

### F. Persistence and audio — approximately 1–2 minutes

1. Reload the page and verify that intended game progress persists.
2. Verify that an interrupted or corrupt save cannot strand the visitor.
3. Test ambient sound after a user gesture.
4. Toggle mute, reload, and verify the intended setting persists.
5. Repeat the core interaction with sound muted.

**Pass signals:** saved game progress is versioned and recoverable; mute is obvious and remains muted after reload; no essential clue is available only through sound.

## 4. Input and accessibility checks

Run these checks with a fresh save and again after the main path has been explored.

| Area | Action | Pass condition |
| --- | --- | --- |
| Keyboard | Tab through controls; activate with Enter/Space; use documented movement keys | All actions are reachable; focus is visible; focus does not disappear behind overlays. |
| Touch | Use one hand on a narrow phone viewport | Controls are large enough; gestures do not conflict with browser scrolling; no hover-only interaction is required. |
| Return | Enter a second space and return using keyboard and touch | Return control is consistently available and clearly named. |
| Zoom / text size | Browser zoom and system text scaling | Text and controls do not clip or overlap; content remains usable. |
| Reduced motion | Enable operating-system reduced-motion preference | Non-essential movement is reduced; all state changes remain understandable. |
| Sound off | Mute before the discovery and repeat it | Equivalent visual/text information is available; no progression depends on hearing. |
| Screen reader | Inspect names, roles, state announcements and dialog boundaries | Controls have meaningful accessible names and state; scene changes are announced without excessive repetition. |
| Contrast | Inspect captions, labels, focus rings and disabled controls | Text and control states remain legible in both ambient light and dim settings. |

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
- encounter or intentionally skip the optional discovery;
- return to the cabinet;
- explain in their own words how the internal space relates to the machine.

A session is not a release sign-off. Technical save recovery, accessibility, mobile/desktop coverage, source integrity and archive regressions require separate recorded checks.
