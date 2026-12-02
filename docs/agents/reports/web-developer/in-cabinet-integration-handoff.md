# JIHANKI — Web Developer handoff: in-cabinet game integration

**Role:** Web Developer  
**Branch:** \`game-design\`  
**Latest branch head inspected before this handoff:** \`d1c6c6995a19610b0c12abf94cdaccc8b871c45b\`  
**Date:** 2026-12-01

## 1. Result

The player-facing game path is now the original JIHANKI machine application. \`index.html\` remains the sole canonical entry point. Game scenes are rendered into the existing \`#screen-content\` CRT surface; the physical cabinet artwork, selectors, COIN, HOME, MEMORY / PICK UP, archive viewer and machine shell remain the host environment.

The previous \`game.html\` destination is a redirect-only compatibility stub to \`index.html\`. It no longer contains a playable game shell. The old separate game launch link has been removed from the archive home, and the standalone game renderer is no longer loaded by the canonical entry point or precached by the service worker.

This handoff records an integration implementation, not final owner acceptance. A real browser/device playtest has not been performed by this role.

## 2. Files changed by Web Developer

| File                         | Change                                                                                                                                                                                                                                                      |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| \`index.html\`               | Removed the separate game launch link; loads CRT styling, Systems engine scripts in contract order, then the cabinet host adapter. Original machine markup and controls remain.                                                                             |
| \`game.html\`                | Replaced the separate playable page with a redirect to \`./index.html\` for old inbound links.                                                                                                                                                              |
| \`js/game/cabinet-host.mjs\` | New in-CRT renderer/adapter. Reads \`machineDisplay\` from the Systems engine snapshot, renders authored hotspots and game panels inside \`#screen-content\`, adds contextual archive return controls, and routes HOME/pickup through the original machine. |
| \`css/crt-game.css\`         | Styles only the CRT-hosted display, hotspots, panels and contextual return action. No second application shell or full-page game layout. Includes narrow-screen and reduced-motion rules.                                                                   |
| \`sw.js\`                    | Updated cache namespace to v62; removed the standalone game page and old game-only app/CSS from the shell cache; added the integrated engine, adapter and CRT stylesheet.                                                                                   |
| \`js/interaction-model.js\`  | Added the machine-level \`game\` view and explicit \`ENTER_GAME_MODE\` / \`EXIT_GAME_MODE\` transitions. This state describes the machine's active display mode only; it does not contain game inventory, quests or save data.                              |
| \`js/machine.js\`            | Exposes \`JIHANKI_MACHINE.enterGameMode()\` and \`exitGameMode()\` to transition the existing machine model. It rejects entry during service or a pending purchase and does not change the native selector or COIN handlers.                                |

No Game Designer scene/quest files, Systems engine/state/save/schema files, Sound Designer soundscape files, or QA-owned reports/tests were modified by this role.

## 3. Reusable work preserved

The integration retains the Systems implementation rather than duplicating it:

- \`window.JIHANKI_GAME_ENGINE.create({ world, objects, quests })\` and its snapshot/subscribe/action API.
- The authored \`data/game/world.json\` scenes, hotspot/action IDs, object definitions and optional Three Marks quest.
- Systems-owned condition evaluation, deterministic state, versioned save/load, reset and import/export.
- The canonical \`photo-02\` archive record as a documentary source, referenced by ID rather than copied into game data.
- The existing archive machine, category handlers, record viewer, collection/receipt transaction model, maintenance entry and shared \`JIHANKI_AUDIO\` owner.
- The existing QA and playtest material; the QA-owned acceptance tests still need the design-contract reconciliation noted below.

The legacy files \`js/game/entry.mjs\`, \`js/game/app.mjs\`, \`js/game/core.mjs\`, \`js/game/save.mjs\`, \`css/game.css\` and \`css/forecourt-entry.css\` were not deleted. They are no longer loaded by \`index.html\` or required by the service-worker shell. They should only be deleted after the repository owners verify there are no historical, documentation or test references that still require them.

## 4. How the original machine hosts gameplay

### Entry and rendering

The contextual entry is the existing archive record \`photo-02\`. Opening that record in the normal PHOTO archive exposes **FOLLOW RETURN TRACE** in the existing artifact viewer. Selecting it closes the record viewer and enters the machine's \`game\` view; the engine resumes its saved scene and the CRT renders it in place.

The adapter renders only inside \`#screen-content\`. It uses the authored hotspot percentage coordinates relative to that CRT surface. Forecourt and Return Channel are two machine-world display states, not separate pages, iframes, walking-simulator canvases or duplicate cabinet artwork.

### Existing controls

- **Eight selectors:** per the current \`docs/design/CABINET_FORECOURT_GAME_DESIGN.md\` §5 contract, the original labels, IDs, categories and machine-owned handlers remain intact in game mode. They continue to open their archive categories in the same CRT. The adapter adds **BACK TO TRACE** to those category views; it does not relabel or intercept selector activations. The Notes category can also open the game Field Notebook without merging it into canonical archive notes.
- **COIN:** remains entirely machine-owned. It accepts archive credit through the existing transaction model. The game adapter does not reference or intercept the coin control; game progression never uses credits.
- **HOME:** while game mode is active, it calls \`engine.returnToStart()\`, then ensures the machine's top-level view is \`game\`. This returns the CRT to the stable Forecourt scene without leaving game mode or resetting progress.
- **MEMORY / PICK UP:** the adapter yields to the original machine handler during maintenance, archive-category views and pending archive purchases. When a Carbon Slip delivery is pending in the Forecourt, it consumes the physical click and dispatches \`engine.performAction("pickup-tray")\`. In Return Channel it opens the game Pocket. A repeat Forecourt press while the slip is already held reports that state rather than accidentally dispensing unrelated archive stock. The original \`pointerdown\` maintenance gesture is untouched.

The \`interaction-model.js\` machine view (\`game\`) is separate from the Systems engine's scene state. Opening an archive category changes the machine view but leaves the engine scene/save resident; **BACK TO TRACE** returns the machine view to \`game\` and redraws the saved scene.

### Persistence and audio

Game inventory, quest progress, flags, notebook discoveries and visited-scene history remain in the Systems-owned versioned game save. They are not copied into archive collections, purchase receipts, credits, catalogue stock or canonical archive records.

The adapter uses the existing \`window.JIHANKI_AUDIO\` owner and its existing profiles/cues. It does not create a second ambient player, mute preference or audio control. The game pickup does not use the archive purchase \`ticket\` cue.

## 5. Separate-game assumptions replaced

| Previous assumption                                 | Corrected implementation                                                                                          |
| --------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| \`game.html\` is the game destination               | Redirect-only compatibility stub; \`index.html\` is the only player-facing application.                           |
| The cabinet launches another game page              | Entry comes from \`photo-02\`'s contextual **FOLLOW RETURN TRACE** action.                                        |
| A separate full-page shell owns scenes and controls | Game scenes/panels occupy the original CRT surface only.                                                          |
| Game UI duplicates the machine controls             | Existing selector, COIN, HOME and pickup controls remain authoritative; adapter only adds contextual CRT content. |
| Scene navigation is browser navigation              | Scene changes use the engine and machine-state transitions.                                                       |
| Game state is mixed into archive transactions       | Engine save and machine/archive purchase model remain separate.                                                   |

## 6. Commits pushed by this role

The following commits were made directly to the shared branch, without merging or deployment:

| Commit                                       | Message                                                            |
| -------------------------------------------- | ------------------------------------------------------------------ |
| \`bea44fa4b1b99accd1da281ca741a86469bbba8b\` | \`web: add the CRT-hosted Cabinet Forecourt adapter\`              |
| \`27cf3a03a48df0fc4239b2cf059d2098709f90ec\` | \`web: style Cabinet Forecourt inside the original CRT\`           |
| \`80f101d1592edbcfee9858a5d0faa560208a6405\` | \`web: make the original cabinet the game host\`                   |
| \`46a7f3ad104d423bd2f9844e09d2d3ff53c227e4\` | \`web: retire the separate game page in favour of the cabinet\`    |
| \`47526de54353ce7db822ff46b0104a1217e106d3\` | \`web: cache the in-cabinet game integration\`                     |
| \`000bf2f3193a25b1fb6d0adbe0f673d9ef1acdd2\` | \`web: align the CRT host with cabinet control semantics\`         |
| \`e79dfd9aacf507c699f668bbe175b5a7f4ab947d\` | \`web: render authored hotspots within the original CRT\`          |
| \`d34341b675e0285b73bcfba0ec73bc5faedd32c7\` | \`web: arbitrate game pickup against archive transactions\`        |
| \`3f3543eb10dddfca7c655d4c08a8348eef74bb06\` | \`web: preserve archive pickup unless the Carbon Slip is pending\` |
| \`d3a8ff030d610eccb24be425dda0cf2327d0ff77\` | \`web: keep hotspot focus outside pickup arbitration checks\`      |
| \`568236749fa02af103eb6138a44da15ff60d2611\` | \`web: add explicit machine game-mode transitions\`                |
| \`8983be6eaa690a363fec705721f8b95a06169d4f\` | \`web: expose machine-owned game mode transitions\`                |
| \`e0ea553c95c8c20b56a558d32189b252c16e31e8\` | \`web: connect CRT gameplay to the machine view state\`            |
| \`d1c6c6995a19610b0c12abf94cdaccc8b871c45b\` | \`web: route Return Channel pickup to the game Pocket\`            |

A prior Web Developer contribution, \`2e262ca97d1de27b5067757b64ac46f641d0c39a\`, improved secondary-text contrast and advanced the service-worker cache before this owner correction.

Concurrent agent commits were preserved. The latest branch head inspected for this handoff is \`d1c6c6995a19610b0c12abf94cdaccc8b871c45b\`; it includes subsequent Game Designer documentation changes that arrived during this work.

## 7. Verification performed and not performed

Source-level checks performed against the latest files:

- JavaScript syntax parse of \`js/game/cabinet-host.mjs\`: passed.
- Engine script order in \`index.html\`: passed.
- Canonical cabinet, artwork, CRT and physical controls remain in \`index.html\`: passed.
- Separate launch link removed; legacy \`game.html\` is redirect-only: passed.
- Service-worker shell no longer precaches \`game.html\` or \`css/game.css\`, and includes the CRT adapter/assets: passed.
- Host contains contextual PHOTO entry, HOME calls \`engine.returnToStart()\`, and there is no game-page navigation: passed.
- Machine model transitions checked in-memory: enter from idle and return from category accepted; entry while an archive purchase is pending rejected; exit transition returns to idle.
- Pickup guards checked in source order: maintenance and pending-transaction checks precede scene/inventory/hotspot checks; the physical click is consumed only for the intended game interaction.
- Return Channel Pocket and already-retrieved Forecourt behaviour are present in the adapter.

Automated CI results for the final Web Developer commit were not returned by the workflow/status lookup available during this handoff. Do not treat source-level checks as a substitute for the QA-owned Node test suite.

No local repository checkout was available in this workflow, so local \`git status\` cleanliness is not certified. No real desktop/mobile browser session, screenshot, keyboard/touch playtest or unfamiliar-player session was performed. No merge or deployment was made.

## 8. QA handoff — current acceptance contract

The QA Engineer has updated `tests/machine-host-architecture.test.mjs` to match the latest Game Designer contract. The current suite contains 17 architecture tests and now verifies:

- HOME calls `engine.returnToStart()`, keeps game mode active and renders the Forecourt CRT in place.
- The original eight selector labels, IDs, categories and machine-owned event handlers remain unchanged; category views receive **BACK TO TRACE**.
- COIN remains machine-owned archive credit.
- MEMORY / PICK UP yields during maintenance and pending archive purchases, retrieves only a pending Forecourt Carbon Slip, opens Pocket in Return Channel, and prevents accidental second dispensing once the slip is already held.
- Contextual entry is through the canonical PHOTO record, and game-world transitions do not use browser navigation.

This resolves the earlier test/design disagreement. The current host and design source were checked against the updated QA assertions rather than the superseded HOME-exit and selector-remapping expectations.

A separate source-level verification pass after the latest Web changes reported **21/21 checks passed**. It covered module syntax, the engine script order, original selector/category ownership, machine game-view transitions, HOME/pickup routing, purchase-priority guards, service long-hold preservation, the legacy redirect and service-worker cache paths. The in-memory machine model check confirmed entry from idle and category, rejection while a purchase is pending, and preservation of pending purchase state on attempted game exit.

The source-level pass is not the full Node regression suite. No CI status or PR workflow run was returned for the latest branch head inspected during this handoff update. QA should run the full suite and complete the browser checks below before declaring acceptance.

## 9. Dependencies and remaining blockers

- **Systems Engineer:** engine factory, \`machineDisplay\`, \`returnToStart()\`, persistence and action APIs are consumed as documented. The current engine exposes authored notebook discoveries but no visitor-written impression API; visitor-authored notes remain unsupported. Add a dedicated API if that feature is required.
- **Game Designer:** current design contract governs contextual PHOTO entry, selector/archive behaviour, HOME and the two CRT scene states. Any further selector or machine-control change must be reflected consistently in the design document and QA tests.
- **Sound Designer:** shared \`JIHANKI_AUDIO\` owner and cue mapping are reused. The pickup flow uses a single button cue plus the Carbon Slip pickup sequence.
- **QA Engineer:** update the two stale assertions above, run Node/CI tests, and complete browser/device verification.
- **Project owner:** final architecture and experience acceptance remains with the owner.

The most important remaining verification is a real browser session proving that the cabinet frame never disappears, PHOTO → FOLLOW RETURN TRACE enters the CRT scene, category navigation returns to the same game scene, HOME preserves progress, and pickup/COIN/maintenance remain mutually exclusive under the authored rules.
