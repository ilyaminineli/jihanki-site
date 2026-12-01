# Web Developer — Final Integration and Owner Playtest Handoff

**Role:** Web Developer  
**Final-round status:** **READY WITH KNOWN LIMITATIONS**  
**Repository:** `ilyaminineli/jihanki-site`  
**Branch:** `docs/art-game-direction-and-milestones`  
**Source revision inspected:** `6a314573ce6e1f41042addd2e3525539ed589b50`  
**Latest Web Developer commit:** `6a314573ce6e1f41042addd2e3525539ed589b50`  
**Pull request:** #18 — the QA and Game Designer handoffs report it as open/draft; no merge or deployment was performed.

## 1. Final status

The Web Developer contribution is **READY WITH KNOWN LIMITATIONS** for independent owner testing.

The canonical JIHANKI application remains the only player-facing environment. The Cabinet Forecourt and Return Channel render in the original CRT. The new secondary eight-button bank is now implemented as a separate physical control layer, using the supplied layout measurements and the Game Designer's scene-specific mapping.

Source-level layout, engine, persistence and isolation checks passed. The game engine smoke path completed the optional discovery and confirmed repeat-safe collection/comparison, reload persistence and reset isolation. The full repository test suite was not run in a local checkout, no current CI status was returned for the latest branch head, and no real browser/device playtest was performed. The owner should therefore test this build before accepting it.

This is not a release sign-off and does not mark the overall game complete.

## 2. Repository and branch state

- Repository: `https://github.com/ilyaminineli/jihanki-site`
- Branch: `docs/art-game-direction-and-milestones`
- Inspected branch HEAD: `6a314573ce6e1f41042addd2e3525539ed589b50`
- Latest Web commit: `6a314573ce6e1f41042addd2e3525539ed589b50`
- Canonical browser entry: `index.html`
- Game renderer: `js/game/cabinet-host.mjs`
- CRT host surface: `#screen-content`
- Secondary control bank: `#game-action-buttons`
- Service-worker shell cache: `jihanki-shell-v63` / runtime cache `jihanki-runtime-v63`

The latest source revision was fetched from the shared branch before this handoff was written. Concurrent Systems, Game Design, Sound Design and QA commits were preserved. No main-branch commit, branch creation, force-push, history rewrite, merge or deployment was performed.

No local repository checkout or working tree was available in this environment. Files were read and committed through the repository integration, so local `git status` cleanliness is not certified.

## 3. Work completed

### Final-round Web-owned paths

| Path | Final change |
| --- | --- |
| `index.html` | Loads the new game-action stylesheet and adds eight separate native game-action buttons inside the existing 904 × 1656 machine viewport. The original eight tall archive selectors remain unchanged. |
| `css/game-action-buttons.css` | New physical-button bank presentation and measured positions. Uses existing JIHANKI colour/font tokens, visible focus styling, native target dimensions, and reduced-motion handling. |
| `js/game/cabinet-host.mjs` | Adds scene-dependent game-action mapping, label/ARIA synchronisation, visibility/disabled gating, physical-button dispatch through the existing engine hotspot/panel paths, keyboard-gesture audio activation and one accepted machine-operation cue. |
| `sw.js` | Bumps the shell/runtime cache namespace to v63 and precaches `css/game-action-buttons.css`. |

The raw `css/layout/jihanki_layout.css` file was not modified or linked. It remains the supplied geometry reference, not executable CSS.

### New physical game-action bank

The layout file measures the eight controls at 62.76 × 60.24 px in the 904 × 1656 machine coordinate system. The live CSS uses the exact measured positions. HTML uses semantic IDs `game-action-1` through `game-action-8` and `data-game-control="button_1"` through `button_8`; the generic layout element names are not reused as HTML IDs.

| Control | Forecourt | Return Channel |
| --- | --- | --- |
| `button_1` | FACE → `cabinet-face` | RELAY → `relay-plate` |
| `button_2` | PHOTO → `photo-two` / canonical `photo-02` | PIPE → `return-pipe` |
| `button_3` | LISTEN → `forecourt-hum` | USE SLIP → `slip-slot` |
| `button_4` | SEAM → `service-seam` | COOLING → `cooling-switch` |
| `button_5` | WAIT → `forecourt-wait` | COMPARE → `three-cut-marks` |
| `button_6` | STATUS panel | WAIT → `channel-wait` |
| `button_7` | POCKET panel | POCKET panel |
| `button_8` | NOTEBOOK panel | NOTEBOOK panel |

The controls reuse the existing Systems engine actions and panels. They introduce no new quest conditions, inventory rules, rewards or persisted state.

The bank is hidden, disabled and removed from the accessibility tree outside active game display. It is also hidden/disabled while an archive record dialog is open, while an archive category temporarily occupies the CRT, or while machine maintenance is active. Dynamic visible labels and accessible names follow the current game scene. Native buttons provide Tab/Enter/Space activation; focus-visible styling is present.

The original tall `.product` selectors still open their original archive categories. COIN remains machine-owned archive credit. HOME and MEMORY / PICK UP keep their established machine/game arbitration. The new bank does not intercept those controls.

### Audio integration

- Game-action and CRT-hotspot activation calls the existing `JIHANKI_AUDIO.start()` on an explicit user gesture, including keyboard activation.
- An accepted `operate` hotspot (the optional COOLING switch) plays one shared `button` cue after the engine accepts the action.
- Rejected operations and inspection/listen/quest actions do not receive that operation cue.
- The original shared loop, mute preference and audio owner remain unchanged. No game-only audio player or mute state was added.

## 4. Integration with the other roles

### Systems Engineer

The host continues using `window.JIHANKI_GAME_ENGINE.create({ world, objects, quests })` and the public engine snapshot/action/save API. All new controls reuse existing hotspot IDs or the existing Pocket/Notebook/Status render panels. The Systems handoff commit `de4c8693d30634e420879bfa26f4891bfde5c8bb` independently recorded that the bank is present and aligned to the existing engine contract.

Game inventory, quest flags, notebook discoveries and save data remain separate from archive credits, purchases, receipts, catalogue stock and the canonical collection.

### Game Designer

The current Game Design document maps the additional physical controls separately from the original archive selectors. The runtime mapping follows that contract and the layout coordinates.

**Game Designer follow-up:** `docs/agents/reports/game-designer/initial-integration-handoff.md` still contains a paragraph/checklist saying the new buttons are not yet implemented. Update that implementation-status text to match the current HTML/CSS/host. The design contract itself remains the source for the labels and hotspot mapping.

### Sound Designer

The original `window.JIHANKI_AUDIO` owner remains authoritative. The accepted machine-operation cue is now wired through the same `performHotspot()` path used by both physical bank controls and in-CRT hotspots.

**Sound Designer follow-up:** review the handoff note that described the machine-operated cue as a remaining gap, and record that the Web host now emits one `sfx("button")` after an accepted flagged `operate` action. Audible playback and mute behavior still require browser testing.

### QA Engineer

A new QA-owned `tests/game-action-bank-handoff.test.mjs` is present with three test cases covering the mapped design rows and measured grid, the rendered/accessibility-gated physical bank, and the shared responsive machine coordinate system. The existing architecture, layout-reference and archive tests remain in the repository.

**QA follow-up:**

- Run the complete Node suite against the latest branch HEAD.
- Keep the three new bank tests and add/retain interaction-level assertions for actual click dispatch, both scene mappings, panel controls, hidden/inert behavior, and the original selector/COIN/HOME/pickup/maintenance regressions.
- Update `docs/qa/CABINET_FORECOURT_PLAYTEST_GUIDE.md` with the two scene-specific physical-button label sets.
- Add `css/game-action-buttons.css` to both push and pull-request path filters in `.github/workflows/qa-baseline.yml`. The current workflow watches `index.html`, so this integration change triggers it, but a future CSS-only correction to the new file would not trigger the workflow by itself.
- Reconcile the older layout-reference test comments with the newer approved mapping. The raw measurement file still contains no semantic labels; the Game Designer's document supplies those semantics.

## 5. Verification and evidence

All results below are source-level checks or direct engine simulations against the repository files fetched at branch HEAD `6a314573ce6e1f41042addd2e3525539ed589b50`. They are not browser/device test results.

### Source and geometry checks

- Parsed `js/game/cabinet-host.mjs` as JavaScript in the available V8 execution environment after replacing the module-only `import.meta.url` expression with a fixed test URL: **PASS**.
- Confirmed eight HTML game-action buttons, semantic IDs, `data-game-control` values, hidden-by-default bank and label slots: **PASS**.
- Confirmed Forecourt and Return Channel mapping IDs against the actual `data/game/world.json` scene hotspot IDs: **PASS**, no missing hotspots.
- Compared all eight live button positions and dimensions to `css/layout/jihanki_layout.css`: **8/8 exact** (left, top, width and height).
- Compared all original archive selector dimensions and positions to their slot references: **8/8 sizes exact; positions within 1 px**.
- Compared machine artwork, CRT, COIN, HOME and MEMORY / PICK UP against layout measurements: **5/5 exact** for left/top/width/height.
- Confirmed the new CSS uses only declared JIHANKI style tokens: **PASS**.
- Confirmed the new bank inherits the original `#viewport` scale rather than creating a second transform: **PASS**.
- Confirmed engine dependency order in `index.html`, CSS loading, v63 service-worker namespace and stylesheet precache: **PASS**.
- Confirmed original eight archive selectors, COIN, HOME and pickup controls remain in the canonical application: **PASS**.

### Engine smoke simulation

The four Systems browser scripts and `data/game/world.json` were evaluated in the available V8 environment with an isolated in-memory `localStorage` implementation. The sequence exercised:

1. FACE / `cabinet-face`
2. PHOTO / `photo-two`
3. LISTEN / `forecourt-hum`
4. Carbon Slip pickup / `pickup-tray`
5. SEAM / `service-seam`
6. RELAY / `relay-plate`
7. PIPE / `return-pipe`
8. USE SLIP / `slip-slot`
9. COOLING twice / `cooling-switch`
10. WAIT / `channel-wait`
11. COMPARE / `three-cut-marks`

All 12 engine actions were accepted; the optional quest reached `complete`, the inventory contained the Carbon Slip and Return-Channel Rubbing, and one discovery note was recorded. `returnToStart()` returned to the Forecourt. Repeated pickup returned `alreadyCollected`; repeating the completed comparison returned `alreadyCompleted` without duplicating inventory or notebook entries. Recreating the engine from the same storage restored the scene, inventory, quest and notebook state.

The simulation seeded separate archive collection/receipt sentinel keys. Game reset removed only `jihanki.game-engine.save.v1`, `jihanki.game-engine.backup.v1` and `jihanki.game-engine.recovery.v1`; the archive sentinels remained unchanged.

### Automated CI status and limitations

- The QA report records an earlier baseline of **76 passed / 0 failed** at commit `28eba61cffd89e9d4313df5b90b5bd3b55377489`, plus successful archive validation runs through #1266. That result predates the final secondary button bank and must not be presented as a test of this final implementation.
- The current branch contains three tests in `tests/game-action-bank-handoff.test.mjs`, but I did not execute the full Node suite locally.
- The latest combined commit-status lookup returned no status checks, and the available pull-request workflow-run lookup returned no runs for `6a314573ce6e1f41042addd2e3525539ed589b50`. Current CI is therefore **not verified** by this handoff.
- No local clone/working tree was available; no local `git status` was run.
- No real-browser screenshot, desktop/mobile browser session, physical touch test, screen-reader pass, actual audible playback/mute test, offline reload test or unfamiliar-player session was performed.
- No merge or deployment was performed.

## 6. Defects and remaining limitations

### P0 — Critical

No P0 defect was identified by the source checks or engine smoke simulation. This does not rule out a browser-only P0 defect.

### P1 — Before overall acceptance

- QA must execute the current full suite and archive validator against the latest branch head.
- The owner must verify in a browser that the buttons physically align with the actual artwork at desktop, narrow mobile and short-landscape sizes, and remain usable with pointer, touch and keyboard.
- The owner must verify archive category return, artifact open/close, HOME, pickup/transaction priority and maintenance long-hold with the new bank present.
- The owner must verify real audio playback, the accepted COOLING cue, shared mute persistence and sound-off progression.

### P2 — Documentation and automation follow-up

- Game Designer handoff implementation status is stale after the button-bank implementation.
- QA playtest guide and QA report should be refreshed for the new button bank and latest build.
- QA workflow path filters should include `css/game-action-buttons.css`.
- Sound Designer handoff should close the machine-operated cue gap now addressed by the host.

The raw `css/layout/jihanki_layout.css` remains a measurement export, not a stylesheet. Its declarations are not enclosed in selector/rule blocks, and its machine-image declaration contains a placeholder `url(.png)`. It must not be linked directly. The live bank geometry has been translated into `css/game-action-buttons.css`; the existing `assets/jihanki_main.png` remains the artwork.

## 7. Owner playtest quick start

No npm install or build step is required to serve the static application. A local HTTP server is required because the page loads ES modules and fetches `data/game/world.json`; do not open the app using `file://`.

From an existing local clone:

```bash
git fetch origin
git switch docs/art-game-direction-and-milestones
git pull --ff-only origin docs/art-game-direction-and-milestones
python -m http.server 8000
```

On Windows, use `py -m http.server 8000` if the `python` launcher is unavailable.

Open:

`http://localhost:8000/index.html`

Enter the game through the original cabinet:
**PHOTO selector → canonical `photo-02` record → FOLLOW RETURN TRACE**.

Do not launch `game.html`; it is only a redirect to the canonical application.

### First checks for the owner

1. In Forecourt, confirm the new bank shows: FACE, PHOTO, LISTEN, SEAM, WAIT, STATUS, POCKET, NOTEBOOK.
2. Enter Return Channel and confirm it changes to: RELAY, PIPE, USE SLIP, COOLING, COMPARE, WAIT, POCKET, NOTEBOOK.
3. Exercise each small button and verify it produces the same state change as the matching CRT hotspot or panel.
4. Confirm the original eight tall archive selectors remain independent and still browse their archive categories.
5. Confirm the bank is hidden/inert outside game mode, during archive category/record views, and during maintenance.
6. Check PHOTO opens the canonical archive record and BACK TO TRACE returns to the same game scene.
7. Check COIN remains archive credit; HOME returns to Forecourt without resetting game progress; MEMORY / PICK UP retrieves only a pending Carbon Slip and yields to archive purchase/service actions.
8. Test keyboard Tab/Enter/Space, visible focus, touch targets, reduced motion, sound mute and the COOLING operation cue.
9. Reload after progress and verify inventory/quest/notebook persistence. Repeat collection/comparison and confirm no duplicate reward.
10. For reset testing, use the game-local Status panel and RESET GAME SAVE; then verify archive collection and receipts are unchanged.

### Reset only game-specific progress

Use the Forecourt **STATUS** game-action button (button 6), or the in-CRT **SAVE / STATUS** panel, then choose **RESET GAME SAVE** and confirm.

The engine's save namespace consists of:

- `jihanki.game-engine.save.v1`
- `jihanki.game-engine.backup.v1`
- `jihanki.game-engine.recovery.v1`

Do not clear all browser site data or all local storage to reset the game; that could remove unrelated archive state. The in-game reset is the intended isolated operation.

After updating to v63, perform a hard reload. If the old shell remains cached, unregister only the JIHANKI service worker from the browser's Application/Storage tools and reload; do not clear all site storage. The service worker registers on HTTPS or localhost. Google Fonts may require a network connection; local font fallbacks remain available.

## 8. Required cross-role follow-up

- **QA Engineer:** run `node --test tests/*.test.mjs` under Node.js 22; run the repository's archive validator; add `css/game-action-buttons.css` to QA workflow path filters; update the owner playtest guide and verify all eight controls plus original machine regressions in a real browser.
- **Game Designer:** update the implementation-status paragraph/checklist in `docs/agents/reports/game-designer/initial-integration-handoff.md` and any remaining “not implemented” wording now that the bank is in source.
- **Sound Designer:** update the role handoff to acknowledge the accepted machine-operated `button` cue added by Web, and verify sound metadata remains consistent.
- **Systems Engineer:** no new engine API or persistence change is requested. The new bank uses existing scene actions and panels.

## 9. Final recommendation

The Web Developer contribution is **READY WITH KNOWN LIMITATIONS** for the project owner's independent manual playtest. The original cabinet remains the host; the second physical button bank is implemented at the supplied measured coordinates and mapped to the existing engine; archive controls and game save boundaries remain separate.

The owner should begin with the local server instructions, test the two button label sets, then perform the archive/COIN/HOME/pickup and save-isolation checks. Overall project acceptance remains with the project owner after QA's fresh automated run and real-browser/device playtesting.
