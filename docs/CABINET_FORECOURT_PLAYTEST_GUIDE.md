# JIHANKI — Cabinet Forecourt Collaborator Playtest Guide

**Status:** Ready for use when a playable Cabinet Forecourt build is available  
**Target session:** 5–10 minutes  
**Audience:** Collaborators unfamiliar with the archive and its design documents

This is a test protocol, not a walkthrough. Do not explain the machine-world model, reveal the discovery conditions or tell the participant which object to inspect before the session. The goal is to see what the build communicates on its own.

## Mandatory architecture gate

Start from the repository's root `index.html` and the original JIHANKI cabinet. Do not open or link to `game.html` as a player-facing game destination. Before inviting a tester, confirm that the original cabinet remains visible during every game state, the CRT changes content in place, machine controls remain available, and the complete slice can be played without leaving the JIHANKI application. A separate page, shell or iframe is a P0 failure; stop the session and report it rather than playtesting that build as if it were the intended game. See `JIHANKI_MACHINE_INTEGRATION_CONTRACT.md`.

Before inviting a participant, complete this machine-control audit:

| Physical surface | QA action | Pass condition |
| --- | --- | --- |
| Eight product selectors | Count and activate each selector in ordinary archive mode, then repeat in the active game-world state using the Game Designer's approved control mapping. | All eight existing selectors remain present, labelled and operable; game mode does not replace them with a new button bank; each state-specific action is documented and consistent. |
| Coin control | Operate the existing coin control in archive and game-world states. | It produces only the state-specific response defined in the approved machine-control map; it does not unexpectedly purchase, reset or navigate. |
| HOME control | Enter an internal machine-world state, then activate HOME using keyboard and touch. | It restores the documented stable cabinet/display state without reloading or navigating away from `index.html`. |
| Pickup slot | Complete an action that should produce a physical output, then use the existing pickup control. | The expected receipt/object/output is exposed through the existing pickup surface; repeat activation does not duplicate state. |
| CRT | Enter and leave at least one internal machine-world state. | The CRT content changes in place while the outer cabinet, selectors and machine controls remain visible. |
| Application location | Observe the browser URL before and after every transition. | The visitor remains in the original JIHANKI application; no `game.html`, iframe or second application is opened. |

Do not invent an action mapping during QA. Use the Game Designer's current approved control specification; where a mapping is missing or ambiguous, record it as a design blocker rather than deciding what the physical control should mean.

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
