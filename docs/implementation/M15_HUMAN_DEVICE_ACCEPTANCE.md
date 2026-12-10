# M15 — Physical Device, Recovery and Assistive Acceptance

**Status:** Prepared for external execution; no physical-device or real assistive-technology sign-off is recorded.  
**Branch:** `game-design` only.  
**Scope:** verify the existing cabinet/machine and game integration. This document is a test protocol, not a substitute for running the tests.

## 1. Acceptance boundary

CI now covers the production host/engine integration, the 12-row machine-state matrix, the desktop/mobile Chromium browser paths and axe scans. Those checks do not establish behavior on a real handset, physical cabinet controls, real screen readers, speakers or headphones, or comprehension by an uncoached visitor.

Do not mark M15 SOLVED until every required external case below has a dated result and evidence reference. An unavailable device is a blocker, not a pass. Do not add new game content to work around an untested transition.

**Latest automated candidate — 9 December 2026:** `077d4cf35d3631f27f25436ccbad45f33c8ef998`. Archive/Browser workflow [#48404198433](https://github.com/ilyaminineli/jihanki-site/actions/runs/48404198433) and QA baseline [#48404198293](https://github.com/ilyaminineli/jihanki-site/actions/runs/48404198293) pass. Machine/host, save, audio and integrated browser regressions pass; desktop/mobile Chromium reports two viewports, no page errors and no warnings. This does not change the external evidence register below: none of H01–H07 has been run on physical devices, a real assistive technology, a physical audio output or an unfamiliar visitor.

## 2. Test setup

Record the candidate commit, device model, operating system, browser and version, viewport/orientation, input method, assistive technology, reduced-motion setting, audio state, and whether the test uses a clean or existing game-save profile.

Use a disposable browser profile or export a backup before testing destructive/reset/recovery paths. Do not use a real purchase/dispense workflow unless the cabinet is explicitly in a safe test-stock configuration. Preserve any original save envelope before using an unavailable-storage or future-version fixture.

## 3. Required external cases

### M15-H01 — Escape hierarchy and keyboard focus

1. Enter the game through the canonical PHOTO record and FOLLOW RETURN TRACE. Confirm the original JIHANKI cabinet remains the only application surface.
2. Open CONTEXT with the physical CONTEXT action. Press Escape. Confirm the scene returns and focus returns to the CONTEXT action.
3. Open CONTEXT again, open POCKET, then press Escape. Confirm POCKET closes to CONTEXT and focus returns to the POCKET card. Press Escape again; confirm the scene returns and focus returns to CONTEXT.
4. Repeat the nested-panel path for NOTEBOOK and SAVE / STATUS. Confirm exactly one level closes per Escape.
5. From the scene root, press Escape. Confirm the guarded machine exit returns to ordinary JIHANKI HOME without resetting game progress.
6. Open a game dialog from a supported panel. Tab and Shift+Tab must stay within `#artifact`. Press Escape once: only the dialog closes, the game panel remains, and focus returns to the opener. A second Escape must follow the panel hierarchy above.

**Pass:** every Escape has one predictable effect, no view is skipped, focus never falls to a detached element or the browser chrome, and the action bank/CRT remain correctly exposed to keyboard users.

### M15-H02 — HOME, save recovery and storage status

1. Create a small amount of game progress and confirm it survives ordinary panel returns.
2. Exit with physical HOME, re-enter the game and confirm the same progression is present. This is a navigation/re-entry check, not a proof of browser durability by itself.
3. In a disposable profile where browser storage is unavailable, create volatile progress and exit. Confirm the machine announces that the save is unavailable and progress may not survive reload. Reload the page and record whether the volatile state is lost, as expected.
4. Use the existing future-version read-only save fixture in a disposable profile. Confirm HOME reports read-only data was preserved and the original envelope is not overwritten.
5. Exercise the documented export/import/recovery path with a backup. Confirm an invalid import fails without replacing the current primary save, and confirm the backup/recovery record remains available.
6. Confirm archive Collection, receipts, machine credit and global mute remain unchanged by game-save reset/recovery.

**Pass:** status copy matches the engine's persistence state; invalid or future-version data is not silently destroyed; reset/recovery affects only game-owned data.

### M15-H03 — Physical cabinet and maintenance transitions

1. With no pending transaction, use physical HOME from a game scene and from an in-CRT panel. Confirm the machine returns to ordinary HOME and the game engine is not reset.
2. Start a safe test transaction. While it is pending, attempt game-dialog open and game-mode exit. Confirm guards reject the conflicting transition. Complete or abort using the normal machine flow and verify reserved credit is settled/refunded exactly once.
3. Test the documented hidden service trigger on the actual cabinet: HOME ×3, then COIN ×2 within the arming window; hold MEMORY / PICK UP for the required hold interval. Confirm the machine enters maintenance rather than game content.
4. Exit maintenance via each supported physical path (HOME, MEMORY and selector). Confirm service ownership ends, ordinary machine state is restored and the game save is unchanged.

**Pass:** timing is repeatable on hardware; controls do not double-trigger, dispense unexpectedly or leak game actions into maintenance; transaction recovery is deterministic.

### M15-H04 — Physical handset, touch and responsive layout

1. Test on at least one real iOS Safari device and one real Android Chrome device when both are part of the supported target range. Record exact models and OS/browser versions.
2. Test portrait and landscape, browser chrome expanded/collapsed, text zoom and a reload from the saved route.
3. Operate the entire existing route with touch only: archive record → game entry → CONTEXT → POCKET/NOTEBOOK/STATUS → return → HOME. No function may depend on hover or precise mouse positioning.
4. Confirm game controls are not clipped, overlap is not introduced, and each touch/focus target remains at least the project's 24 CSS-pixel regression floor with practical spacing for the device.
5. Confirm scroll, back/close and orientation changes do not lose the current record or silently reset game progress.

**Pass:** no unreachable action, accidental neighbouring activation, blocked scroll, clipped panel, lost focus, or unexpected route reset on the real device.

### M15-H05 — Screen-reader and keyboard-only session

Run at least one real desktop screen-reader session (NVDA on Windows or VoiceOver on macOS) and one mobile screen-reader session (VoiceOver on iOS or TalkBack on Android) for the supported devices.

- Confirm the game action bank is announced as the named group “Cabinet game actions”; each button has its meaningful action name, not only an icon.
- Confirm each CRT panel heading receives focus when the panel opens and the invoking control receives focus when the panel closes.
- Confirm `#artifact` exposes dialog semantics and its visible title, traps Tab / Shift+Tab while open, closes on Escape, and restores focus.
- Confirm machine announcer messages distinguish saved, unavailable and read-only persistence. They must not claim “PROGRESS SAVED” in volatile or read-only mode.
- Confirm disabled controls expose their disabled state and a reason where the interface provides one; focus order follows the visible task order.
- Check zoom/text resizing and high-contrast/forced-colors behavior where supported by the device.

**Pass:** no inaccessible critical control, silent state change, focus trap, ambiguous icon-only announcement, or false persistence announcement.

### M15-H06 — Reduced motion, mute and audible output

1. Enable the operating system's reduced-motion preference. Repeat the current game route and dialogs; no essential information or action may depend on motion.
2. Repeat the route with global mute enabled. All critical state and puzzle feedback must remain understandable in text/visual form.
3. With speakers or headphones, listen to the ambient profile, dialog suppression/restoration, accepted button cues and pickup sequence.
4. Mute during a one-shot and during the pickup sequence. Confirm active/queued cues are cancelled. Unmute; confirm no interrupted cue unexpectedly replays.
5. Confirm closing a dialog restores the requested ambient profile only when unmuted, and foreground media is not unexpectedly resumed.

**Pass:** audible output is intentional and balanced, global mute remains authoritative, and no gameplay progression depends on sound.

### M15-H07 — Uncoached recovery and comprehension

Give a first-time visitor only the ordinary cabinet context. Do not explain Escape, point out the return affordance or coach a recovery. Ask them to browse a source, enter/leave the existing game slice, inspect a panel, recover to the same context and explain what they believe was saved. Record every wrong turn, accidental exit, focus loss, inaccessible control, unexpected sound and assumption about persistence. Do not interpret a successful coached run as acceptance.

**Pass:** the visitor can predict and recover from the machine transitions without step-by-step instruction. Use the full M16 uncoached route protocol for the Chronicle/Atlas and integrated narrative encounter.

## 4. Evidence register

Fill one row per device/session. Attach recordings only with the participant's consent and redact unrelated personal data.

| Case                            | Device / browser / assistive technology | Result  | Evidence reference | Tester / date |
| ------------------------------- | --------------------------------------- | ------- | ------------------ | ------------- |
| M15-H01 Escape and focus        | Not run — external keyboard/device      | NOT RUN | —                  | —             |
| M15-H02 storage and recovery    | Not run — disposable device/profile     | NOT RUN | —                  | —             |
| M15-H03 cabinet and maintenance | Not run — physical cabinet              | NOT RUN | —                  | —             |
| M15-H04 handset and touch       | Not run — physical handset(s)           | NOT RUN | —                  | —             |
| M15-H05 screen reader           | Not run — real assistive technology     | NOT RUN | —                  | —             |
| M15-H06 reduced motion / audio  | Not run — physical audio output         | NOT RUN | —                  | —             |
| M15-H07 uncoached visitor       | Not run — participant session           | NOT RUN | —                  | —             |

## 5. Closure rule

M15 remains **IN PROGRESS** until H01–H07 are completed with evidence, failures have been fixed and rerun, and the project owner has reviewed the recovery and accessibility outcomes. Passing CI, Chromium emulation or axe alone does not close these physical and human gates.
