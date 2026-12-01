# JIHANKI — Cabinet Forecourt QA Integration Report

> **Architecture status after owner correction:** The results below describe an earlier build that used a separate `game.html` page. Although the reported automated tests passed for that implementation, that architecture now fails the owner's P0 requirement: the complete game must run inside the original JIHANKI cabinet application. These historic test results are not acceptance of the corrected architecture. QA must retest the integrated `index.html` cabinet, verify that the cabinet remains visible during gameplay, and reject any separate game page/shell/iframe. See `JIHANKI_MACHINE_INTEGRATION_CONTRACT.md`.


**Date:** 1 December 2026  
**Role:** QA Engineer  
**Target branch:** \`docs/art-game-direction-and-milestones\`  
**Latest inspected feature HEAD:** \`8307a768a539bc2fc7281945ee4b83c83fe6673f\`  
**Historical result for the separate-page build:** Automated integration suite green; two explicit TODOs remained; real-browser/device playtest was still required. **Current architecture acceptance:** NOT PASSED until the machine-hosted integration is implemented and retested.

## 1. Executive result

The report below is retained as a historical verification record. It must not be read as approval of a separate game application or as proof that the owner-requested machine-hosted experience is complete.

The shared branch now contains a two-scene Cabinet Forecourt implementation. QA has added an isolated fake-browser integration harness and exercised the actual \`game.html\` module flow against the current world JSON and the canonical archive record \`photo-02\`.

The latest confirmed QA workflow completed with **36 tests, 34 passed, 0 failed and 2 TODO**. The two TODOs are known integration gaps, not passing assertions:

1. ArrowLeft/ArrowRight do not move hotspot focus because the event key is lowercased before comparison with mixed-case literals.
2. The agreed \`window.JIHANKI_GAME_ENGINE.create({ world, objects, quests })\` public factory is not exposed. The current page imports individual functions from \`core.mjs\` directly.

The latest archive-integrity workflow also passed: world validation, 14 game-core tests, interface/shell validation, archive/relationship/local-path validation and media-manifest verification.

**This is not a real-browser release sign-off.** The integration harness runs the real ES module against a small simulated DOM in Node. It verifies DOM wiring and state effects, but does not render pixels, dispatch real touch/pointer events, test browser audio output or replace an unfamiliar-player session. No screenshot or recorded 5–10-minute browser playtest was captured.

## 2. Synchronization and branch status

The branch was re-read from the remote repository during this round; recent collaborator commits changed the quest conditions and sound handoff while QA was in progress. The final integration test follows the latest authored quest definition at the time of the last test run.

At the latest branch comparison:

- Feature branch HEAD: \`8307a768a539bc2fc7281945ee4b83c83fe6673f\`
- Feature branch: **47 commits ahead and 2 commits behind** \`main\`
- PR #18: open, draft, not merged
- Deployment: none initiated

**Local working-tree limitation:** this environment exposes remote GitHub branch content, not a local clone. Local uncommitted/untracked files and stashes cannot be certified.

### Branch coordination incident — owner attention required

Two QA-only correction commits were accidentally created on the default branch after I omitted the explicit \`branch\` argument on two GitHub file updates:

- \`1cf73756a5fdd5981080eeff656b348d164f2e64\` — \`qa: initialize fake DOM from game shell visibility\`
- \`f6240a8671d7686c748a72ff97f07adca118bcf1\` — \`qa: correct archive entry markup assertion\`

A compare of the original common base \`8ed738815a41ba95844981a0278a16f7e27a49b2\` to the current \`main\` confirms those are the two main-only commits; they add only \`tests/helpers/fake-game-browser.mjs\` and \`tests/game-integration.test.mjs\`, not application runtime, archive content or media. Equivalent QA corrections were also committed to the requested feature branch with an explicit branch argument.

I have not reset, amended, force-pushed or reverted \`main\`. The owner should decide whether/how to remove the two accidental main commits. This is why the feature branch currently reports two commits behind \`main\`; I have not merged or rebased either branch to conceal the incident.

## 3. Current architecture and integration audit

### Historical runtime structure — separate-page build (not accepted as the target)

The structure below records what QA inspected at that time. It is not the intended future architecture. The separate game host is a P0 failure under the latest owner decision.

- \`game.html\` is a separate Cabinet Forecourt page. \`index.html\` retains the archive and adds the entry link.
- \`data/game/world.json\` contains two scenes, two game objects and one optional quest. \`data/game/schemas.json\` contains the authoring schema definitions.
- \`js/game/core.mjs\` contains world validation, initial state creation, condition evaluation, spot actions, scene entry/return, inventory, notebook and state validation.
- \`js/game/save.mjs\` owns the game-local save, backup, recovery, migration, import/export and reset.
- \`js/game/app.mjs\` loads world data, builds the DOM presentation, binds controls, calls the core functions and integrates the existing \`JIHANKI_AUDIO\`.
- \`sw.js\` now uses cache namespace v61 and includes the game page, runtime modules, world/schema files and game styles.
- The existing archive transaction model, collection, receipts, maintenance and canonical archive remain separate from game state.

### Current slice content

The world begins at **Cabinet Forecourt** and transitions into **Return Channel**. Both constructed spaces and both game objects are labelled fictional. The field notebook classifies visitor-written impressions as interpretive.

The forecourt opens canonical archive record \`photo-02\` (“A single machine under shelter”) by ID; its record is not copied into game inventory or duplicated in game data.

The latest optional quest, **The Three Marks**, has these three deterministic completion conditions:

1. Collect \`obj-carbon-slip\`.
2. Inspect \`relay-plate\`.
3. Select LISTEN at \`return-pipe\`.

The sound response has a written equivalent; actual audio playback, speaker availability and volume are not progression requirements. Seating the slip in \`slip-slot\` and operating the cooling relay are optional interactions under the latest design data.

### Public API contract deviation

The coordinated implementation brief specified a browser-facing \`window.JIHANKI_GAME_ENGINE.create({ world, objects, quests })\` factory with a snapshot/subscription/command API. The current implementation does not expose that object. Instead, \`app.mjs\` imports functions such as \`validateWorld\`, \`createInitialState\`, \`applySpotAction\` and \`returnToCabinet\` directly from \`core.mjs\`, and the app module owns the current state variable.

This implementation can run its current slice, but it does not satisfy the explicit shared API contract. The Systems Engineer and Web Developer should either provide the agreed façade or document an owner-approved contract change before additional collaborators integrate against it.

The content layout also differs from the agreed path list: the current data is consolidated under \`data/game/world.json\` and \`data/game/schemas.json\`, rather than separate \`data/game-world.json\`, \`data/game-objects.json\` and \`data/game-quests.json\` files. This should be treated as an explicit architecture/content contract decision, not silently assumed to be equivalent by future agents.

## 4. QA files added in this round

- \`tests/helpers/fake-game-browser.mjs\` — deterministic DOM, localStorage, keyboard-event and shared-audio test doubles; imports the real game app module.
- \`tests/game-integration.test.mjs\` — end-to-end-in-module integration flow and static shell/accessibility/cache checks.

The helper and test files are within QA ownership. No runtime, world/quest data, CSS, service-worker, audio, Systems Engineer unit-test or canonical archive file was edited by QA.

### What the integration flow verifies

1. The game page boots with the forecourt and six authored hotspots; no ambient start occurs during boot.
2. The explicit begin action starts the existing audio adapter.
3. The \`photo-02\` hotspot opens a documentary source panel and stores only its stable archive ID.
4. Collecting the carbon slip twice results in one inventory ID and one pickup cue sequence.
5. The side seam enters Return Channel; the machine profile changes to \`service\`.
6. Comparing before the quest evidence is complete is rejected.
7. Collecting the slip, inspecting the relay plate and listening at the return pipe completes the optional discovery; the notebook reward and rubbing object appear.
8. The test also checks that seating the slip is not required by the current quest.
9. A visitor-authored note is stored with the \`interpretive\` truth layer.
10. Progress, scene, inventory and notebook entries survive app reload using the game-only storage key.
11. Returning to the cabinet restores the forecourt and \`idle\` audio profile.
12. WASD focus movement works in the simulated DOM.
13. HTML, focus, responsive media-query, reduced-motion and service-worker shell references are present.

The existing systems tests continue to cover state transitions, version migration, corrupt-save recovery, future-version preservation, reset isolation and game-world validation.

## 5. Latest automated results

**QA workflow:** run #35, ID \`46657608702\`, commit \`8307a768\`

- Node.js 22, \`node --test tests/*.test.mjs\`
- 36 tests total
- **34 passed**
- **0 failed**
- **2 TODO**

**Archive/integration validator:** run #1203, ID \`46657608718\`, same commit

- JavaScript syntax checks: passed
- Cabinet Forecourt world validation: passed
- World inventory: 2 scenes, 2 objects, 1 quest
- Canonical archive reference: \`photo-02\`
- Game-core unit tests: **14/14 passed**
- Existing interface hierarchy and cabinet/CRT geometry validation: passed
- Archive, relationship, local-path and HTML/script validation: passed; 361 runtime archive records
- Media manifest: current; 341 assets

Both workflows completed successfully at the feature head shown above.

## 6. Open defects and verification limits

### TODO — Arrow key navigation

In \`js/game/app.mjs\`, the key handler evaluates \`event.key.toLowerCase()\` but compares the result against \`"ArrowRight"\`, \`"ArrowLeft"\`, \`"ArrowDown"\` and \`"ArrowUp"\`. Those strings are mixed-case, so the arrow-key branches are not reached. The simulated integration test demonstrates this and remains TODO. The WASD branches work.

**Owner:** Web Developer.  
**Reproduction:** enter the game, focus a hotspot, press ArrowRight or ArrowLeft; focus does not advance. Press D or A; focus advances.

### TODO — Shared engine factory API

\`window.JIHANKI_GAME_ENGINE.create\` is undefined after app boot. The TODO test records the missing agreed interface.

**Owner:** Systems Engineer / Web Developer.  
**Required decision:** implement the agreed API or obtain owner approval for a revised boundary and update the shared integration contract.

### Real-browser and accessibility acceptance still pending

The fake DOM does not verify actual browser layout, pointer/touch hit testing, viewport clipping, screen-reader announcements, real focus behaviour, audio permissions/playback, reduced-motion rendering or browser storage quota behaviour. CSS and HTML hooks are statically checked, not visually inspected on devices.

No unfamiliar-player playtest has established that the slice reliably lasts 5–10 minutes or that the optional discovery is understandable without help. Use \`docs/CABINET_FORECOURT_PLAYTEST_GUIDE.md\` for that session.

### Existing archive regressions

The repository validators confirm existing archive structure, links, local assets, media and interface geometry. They are not a full browser regression of search, map, chronology, collection, receipts, maintenance or listening interactions. Those still require a real-browser pass against the built branch.

## 7. Cabinet Forecourt acceptance matrix

| Requirement | QA result | Evidence / limitation |
| --- | --- | --- |
| Recognisable cabinet starting environment | PASS IN DOM HARNESS | Scene title, cabinet environment asset reference and hotspots render in the app module; visual appearance not browser-captured. |
| Inspectable interactive elements | PASS IN DOM HARNESS | Buttons and inspection responses are generated from world data. |
| Transition into internal space | PASS IN DOM HARNESS | Side seam opens Return Channel. |
| Collectible object | PASS IN DOM HARNESS | Carbon Slip is idempotent in inventory. |
| Optional multi-condition discovery | PASS IN DOM HARNESS | Three current conditions verified; repeat compare is covered by core tests. |
| Notebook / field impression | PASS IN DOM HARNESS | Discovery is fictional; visitor note is interpretive. |
| Browser-local save and reload | PASS IN DOM HARNESS + CORE TESTS | Game-only namespaced save restores scene/inventory/notebook. Export/import/recovery also have core tests. |
| Ambient sound and mute | PARTIAL | Shared API is invoked on user action; fake-audio/handoff tests cover API behaviour. Real browser audio and one-shot mute tail remain unverified. |
| Keyboard controls | PARTIAL | WASD tested; arrow keys TODO. |
| Touch controls | NOT DEVICE-VERIFIED | Native button controls are present; no touch device or pointer automation. |
| Mobile responsiveness | STATIC CHECK ONLY | Responsive CSS breakpoints present; no physical viewport playtest. |
| Reduced motion | STATIC + STATE CHECK | Operating-system media query and game setting exist; actual motion output not rendered. |
| Reliable return to cabinet | PASS IN DOM HARNESS | Return control and Escape path are wired; arrow focus issue remains separate. |
| Existing archive regressions | STATIC BASELINE PASSED | Existing validator passes; full browser regression still pending. |
| Screenshot / playable browser demonstration | NOT AVAILABLE | No real browser session was available in this QA environment. |

## 8. Handoff and changed-file summary

**QA-owned feature-branch files:**

- \`tests/helpers/fake-game-browser.mjs\`
- \`tests/game-integration.test.mjs\`
- \`docs/CABINET_FORECOURT_QA_REPORT.md\`

**Feature-branch QA commits in this round:**

- \`33c97abf\` — fake DOM integration harness
- \`52074c39\` — Cabinet Forecourt integration tests
- \`d2078ace\` — initialize the fake DOM from the page's hidden state
- \`bbd83341\` — correct the archive-entry markup assertion
- \`1820a700\` — align the integration test with the then-current quest contract
- \`8307a768\` — match the authored return-pipe response

The current feature test file was subsequently aligned to the latest \`return-pipe\` condition and verified by workflow run #35.

**No edits by QA were made to** \`js/game/core.mjs\`, \`js/game/save.mjs\`, \`js/game/app.mjs\`, game content, the audio system, CSS, service worker, archive records, source media or the Systems Engineer's \`tests/game-core.test.mjs\`.

**Owner action required:** review the two accidental commits on \`main\` listed in Section 2 and decide how to restore the desired branch relationship. Do not merge or deploy this draft PR as part of QA closeout.

## 9. Recommended next QA gate

1. Systems/Web resolve the public engine API contract and the arrow-key defect.
2. Re-run the 36-test QA suite and archive validator after their fixes.
3. Open \`game.html\` in current desktop and mobile browsers; verify keyboard, touch, focus, responsive layout, audio activation/mute and reduced motion.
4. Run an unfamiliar-collaborator 5–10-minute playtest and capture actual screenshots plus reproducible notes.
5. Re-run existing archive search, Memory Map, chronology, collection, receipts, maintenance and listening paths in the same browser build.

Until those checks are recorded, this is an automated integration pass for a working two-scene code path, not final browser gameplay acceptance.
