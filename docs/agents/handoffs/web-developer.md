# Web Developer — Persistent Role Handoff

## Current continuation status — 1 December 2026

**Role:** Web Developer  
**Task:** JH-WEB-001 — cabinet host and physical action-bank owner test  
**Related owner corrections:** JH-UI-001-C1 through C5  
**Repository:** `ilyaminineli/jihanki-site`  
**Locked write branch:** `game-design` only  
**Starting HEAD inspected in this continuation:** `33c7c47083404e4d5de615c0000f1ce250e566f6`  
**Latest shared HEAD inspected before this handoff update:** `61f6c072a897c1d70b5ae91202c1ed2326bcb73a`  
**Latest Web runtime commit:** `e1c622a3d6c5d1bfeb7c7a1332b13ccd083ad291`  
**Latest Web CRT stylesheet commit:** `80ea6391e1edec150fb6e8aa514395c7de10f6b9`  
**Local checkout:** unavailable. Remote GitHub source/branch operations only; no local working-tree status is claimed.

### 1. Responsibility and owner-correction review

This role owns the game renderer, cabinet-host integration, game-specific presentation CSS, application script/style integration and service-worker integration. The original JIHANKI `index.html` cabinet remains the only player-facing application. Do not introduce or revive `game.html`, another page shell, iframe, route, modal system or standalone game application.

Reviewed `docs/README.md`, the Work Board, Feature Registry, Agent Delegation Guide, the owner-correction index and the full relevant `JH-UI-001_MACHINE_MODE_CRT_AND_CONTROL_INTEGRATION.md` brief, plus the machine integration contract and the restored current design authority `docs/design/CABINET_FORECOURT_GAME_DESIGN.md` (present at the inspected HEAD). The applicable correction items are C1–C5. The original brief is the resolution ledger; do not duplicate its issue list or edit the shared Board/Registry.

Current ledger state in JH-UI-001:
- **C1 — IN_PROGRESS:** machine-owned HOME exit is implemented and regression assertions exist. GitHub Actions run `46724567855` at commit `9a44601dbe87ef79fdb131be41d7e90dd236ff04` completed with 87 passed, 0 failed, 0 skipped, 0 TODO; real-browser/device verification remains outstanding.
- **C2 — IN_PROGRESS:** approved inline SVG pictograms and all 16 scene-specific accessible names are implemented. QA added per-scene accessible-name, decorative/focusable SVG and no-microtext assertions in `tests/cabinet-host-interaction.test.mjs` (QA commit `2629337cb5c84a4b538cda6481c485f699158a37`). QA run `46731377174` on `38698bc1` reports 89/89 passed; real-browser keyboard/touch and visual verification remain outstanding.
- **C3 — IN_PROGRESS:** the competing green literal palette was replaced with existing JIHANKI monochrome tokens; visual contrast and side-by-side browser verification remain outstanding.
- **C4 — IN_PROGRESS:** compact CRT scene/panel work is committed. Long-form game content remains in disclosures inside the single CRT until the machine exposes an approved public dialog adapter; `openSystemPanel()` is currently private to `js/machine.js`, so the host must not manipulate `#artifact` directly.
- **C5 — BLOCKED:** integrated regression acceptance depends on C1–C4 and real browser/device evidence.

Do not mark any item SOLVED from source presence or historical automation alone. Only the Integration Coordinator reconciles the shared Work Board and Feature Registry. The brief index still contains an older overall summary (“ready for specialist assignment”); use the live per-item ledger in the brief and ask the Integration Coordinator to reconcile the index/Board, not edit those shared coordination files.

### C4 continuation — compact CRT and machine-window boundary

**Implementation commits:** host `e1c622a3d6c5d1bfeb7c7a1332b13ccd083ad291`; CSS `80ea6391e1edec150fb6e8aa514395c7de10f6b9`.

**Scene access and layout:** the normal game scene keeps the concise scene identifier/title and subtitle visible, with the full authored orientation description retained in a collapsed `READ ORIENTATION` disclosure. The stage is 78 CSS px high (down from 170) at desktop and mobile rules. The duplicated textual POCKET / NOTEBOOK / STATUS CRT action row is removed because the existing eight round physical game controls already expose those actions. Quest/pocket/note counts, live notice and truth-layer label remain in the CRT.

**Panel access and compact content:**
- **Pocket:** physical round control 7 in either scene; physical MEMORY / PICK UP also opens Pocket in Return Channel. The CRT shows all game objects as a compact name/truth-layer list; each longer description is inside an `INSPECT OBJECT` disclosure. `BACK TO MACHINE DISPLAY` returns to the current machine scene.
- **Field Notebook:** physical round control 8. The CRT shows the two most recent entries; earlier entries are in an `EARLIER ENTRIES` disclosure. The existing visitor Field Impression form is still available inside a collapsed `LEAVE A FIELD IMPRESSION` disclosure, subject to the still-unresolved owner scope decision. `BACK TO NOTES ARCHIVE` or `BACK TO MACHINE DISPLAY` retains the existing return-context behavior.
- **Save / Status:** physical round control 6. Storage/read-only/session status is visible immediately. Save-scope explanation and export/import/reset tools are grouped into disclosures. Reset confirmation and game-save isolation are unchanged.

The main `.crt-game` is the only scroll container. Panel return controls use a sticky bottom treatment so the user is not required to scroll to discover the way back. Disclosure bodies remain available; no content was deleted and no game state API was changed.

**Machine-window reuse blocker (important):** `js/machine.js` defines `openSystemPanel()` inside its private closure, but `window.JIHANKI_MACHINE` exports `openItem`, `openMap`, `openSearch`, `openMuseum`, `openArchaeology`, `openSoundscape` and other module entry points—not `openSystemPanel()` or a generic game-panel adapter. `openSystemPanel()` owns the existing artifact dialog's focus return, Tab trap, Escape handling and shared-audio suppression. The Web host does not toggle `#artifact` or implement another modal. Canonical `photo-02` continues to use the existing `JIHANKI_MACHINE.openItem()` path. Long-form game panels stay in compact/disclosure form until the machine owner exposes an approved public dialog API with a clear owner, entry contract, close behavior, game scene/panel return context and focus restoration. No `js/machine.js` change was made by Web.

**Verification boundary:** GitHub Actions QA baseline run `46731377174` at commit `38698bc1e78be6f02122eb7f72fb795c706145aa` reports 89 passed, 0 failed, 0 skipped, 0 TODO (recorded by the Sound handoff). QA added `css/crt-game.css` to both push and pull-request path filters in `38698bc1`; this baseline therefore includes the compact-CRT CSS commit `80ea6391...` and updated icon assertions. It is automated regression evidence, not visual/browser/mobile acceptance. Archive validation run `46731351125` failed on two unresolved relative links in Design-owned documents; no Web files were changed for that failure. No local tests or browser/device checks were performed by Web. C4 remains IN_PROGRESS.

### 2. Repository state and preserved concurrent work

The locked branch was inspected and updated directly through branch-targeted repository operations. Every write in this continuation explicitly targeted `game-design`; no other branch was created, written or selected. There was no local checkout, so no claim about a clean local working tree is made.

Web commits created in this continuation:

| Commit | Changed paths | Result |
| --- | --- | --- |
| `1bcb2883d379c47645654a1a378e323ce30c474b` | `js/game/cabinet-host.mjs` | Physical HOME and active-scene Escape use the machine-owned game-mode exit; save is preserved. |
| `a16c40d77d9a5bd3a430b1be40f3c30af8094675` | `tests/cabinet-host-interaction.test.mjs` | Added interaction-harness assertions for maintenance, pending transaction, HOME, save preservation, re-entry and Escape. This is QA-owned test territory; QA must review/adopt the diff. |
| `380b06d58145e3bab5b881ebb41fda7d99ae123c` | `tests/machine-host-architecture.test.mjs` | Initial architecture assertion update; immediately superseded by the correction below. |
| `17d68c26de2f6939cee038913d96bfb8a6d4dc58` | `tests/machine-host-architecture.test.mjs` | Corrected regex assertions for the new HOME lifecycle. QA must review/adopt this QA-owned test diff. |
| `40d7bf5ec605da61ba87a2446ea39075ca697893` | `css/crt-game.css` | Replaced 68 green-tinted colour literals with existing JIHANKI monochrome design tokens. |
| `e8f3f130d899ae7f7f3190bdeb46cd1211d01968` | `js/game/cabinet-host.mjs` | Added approved inline SVG glyph templates and the complete scene-specific accessible-name map. |
| `c7e33629aeca7d91988238a9ef5d82236a18128d` | `index.html` | Mounted eight empty, aria-hidden icon slots in the existing physical action buttons. |
| `a3edfe6a306382b5ac39a13a0956ee9ac3c43e87` | `css/game-action-buttons.css` | Removed visible microtext, styled icon-only overlays, preserved geometry and visible keyboard focus. |
| `dd73c76bd3fe4e9d7c854f5eac008f4ab2a61c0c` | Owner-correction brief | Recorded C1 implementation progress (subsequently refreshed). |
| `d9dbfd599ad43bf409ff97b2930d420265860579` | Owner-correction brief | Recorded C3 token-parity source work. |
| `7e78a10e549959cfaee46daa8df95594c3eabd53` | Owner-correction brief | Recorded C2 icon integration progress. |

Concurrent shared commits preserved:
- Game Designer: `2410f48c1928a238fb90174feed639c37197c3a2` — refreshed the design contract with approved pictogram metaphors/full names and C4 panel-placement rules. A following design commit briefly removed the file; the current branch later restored and completed it at `353abb51a049d34a3fdee2bcfab45b759f64fad3`. The current canonical path is `docs/design/CABINET_FORECOURT_GAME_DESIGN.md`.
- Sound Designer: `0eda845286b255b5f7c38c7bdc7cc29168cf9f28`, `9a44601dbe87ef79fdb131be41d7e90dd236ff04`, `f7e7627c0d9c417e08c6ee2a7a1703a8aafe3aeb` — reconciled accepted machine-operation cue and HOME sound documentation to current host behavior.
- QA Engineer: `005d6724c2e3d243a48192b6630d35d6ba3bc7c8`, `0bf2e29b47b76c0c041e39d56340004b035dce8e` — QA handoff/workflow records, including current C1 progress; `2629337cb5c84a4b538cda6481c485f699158a37` — per-scene SVG/accessibility regression assertions; `38698bc1e78be6f02122eb7f72fb795c706145aa` — added `css/crt-game.css` to the QA baseline push/PR path filters. The 89/89 baseline run is `46731377174`.
- Game Designer restore/completion: `353abb51a049d34a3fdee2bcfab45b759f64fad3` — restored the canonical design document and updated it to current icon/C4 status.

The current shared HEAD above is the source revision inspected before this handoff write. Refresh the branch tip before any subsequent commit; other agents are still working concurrently.

### 3. Player access path and current runtime behavior

**Canonical access path:** original JIHANKI home → original PHOTO selector → canonical archive record `photo-02` → `FOLLOW RETURN TRACE` → Cabinet Forecourt inside the original `#screen-content` CRT. This does not change the URL or leave the cabinet.

**Game-mode HOME / Escape**
- Physical control: `#home-button`. Existing original control, not a replacement.
- Host handler delegates to `exitGameModeFromHost("HOME")` only when game mode is active and maintenance does not own the machine.
- API: `window.JIHANKI_MACHINE.exitGameMode()`, which applies the existing machine-owned `EXIT_GAME_MODE` transition and renders ordinary JIHANKI home.
- On rejection (for example a pending archive transaction), preserve the current game view and announce that the transaction must finish or be cancelled before retry. Do not reset the engine or play the HOME cue.
- On acceptance, clear only transient game-host presentation references, hide/disable the game action bank and leave the game engine/save intact.
- Escape on an active game scene uses the same exit path when no established archive record dialog is open. Escape on an open record remains with the existing dialog-close behavior.
- **BACK TO TRACE is distinct:** it returns from temporary archive browsing to the saved in-mode game scene; it does not exit to normal home.

**Eight additional round game controls**
- Container: `#game-action-buttons`.
- Buttons: `#game-action-1` through `#game-action-8`, with `data-game-control="button_1"` through `button_8`.
- They are separate from the eight tall archive selectors. The original selectors continue to own VIDEO, PHOTO, UTAU, DOCS, MUSIC, SOUND, NOTES and PERFORMANCE.
- Visibility condition: engine exists, game mode is active, a game CRT view is displayed, a scene action map exists, maintenance is inactive and the archive record dialog is closed. Outside those conditions the bank is hidden and `aria-hidden`; each action button is disabled when unavailable.
- Current measured cabinet-canvas coordinates remain unchanged (left/top, px): 1=(126,883), 2=(282,883), 3=(437,883), 4=(593,883), 5=(126,1213), 6=(282,1213), 7=(437,1213), 8=(593,1213). Each hit area remains 62.76 × 60.24 px and inherits the original 904 × 1656 `#viewport` scale.
- The host defines 13 inline SVG glyph templates covering the 16 Forecourt/Return Channel action variants. Every SVG is `aria-hidden="true"` and `focusable="false"`; the button itself receives the complete approved `aria-label` and `title`. SVGs are decorative and do not replace semantic names.
- The action bank dispatches to the existing hotspot/panel action mapping; it does not introduce new quest state or reward logic.

### 4. Current implementation and verification status

**Implemented in source**
- C1 physical HOME and active-scene Escape delegate to the existing machine transition, preserve game save, and respect pending transaction / maintenance ownership.
- C2 scene-specific SVG glyphs and complete accessible names are rendered through the existing eight buttons.
- C3 all explicit colour values in `css/crt-game.css` were replaced by existing monochrome JIHANKI tokens; the source pass found no remaining raw hex/RGB literals in that stylesheet.
- C4 remains unimplemented in the current host: Pocket, Field Notebook and Save / Status still render as full CRT panels. The latest Game Designer document is the current placement contract for keeping compact summaries in the CRT and routing longer content through the existing `#artifact` / `openSystemPanel()` API only after a focused interaction note and owner coordination.
- Field Impression scope/acceptance remains subject to the project-owner decision; do not expand it as part of C4 without that decision.

**Source checks performed remotely**
- Re-fetched host, index and action-bank stylesheet after the C2 source commits.
- Counted 13 SVG template definitions, 16 `accessibleName` mappings and eight empty aria-hidden icon slots.
- Confirmed all eight action-bank left/top positions still match the supplied measurement guide.
- Confirmed the action stylesheet retains transparent backgrounds, `:focus-visible`, reduced-motion behavior and zero font-size for the old text slot.
- Confirmed no raw hex/RGB colour literals remain in `css/crt-game.css` after the C3 source update.
- These are source-level checks, not browser-rendering evidence.

**Automated evidence**
- GitHub Actions run `46724567855`, commit `9a44601dbe87ef79fdb131be41d7e90dd236ff04`: job “Browser-state and archive regression tests” completed successfully; Sound handoff reports **87 passed, 0 failed, 0 skipped, 0 TODO**. This run includes the corrected C1 interaction/architecture assertions.
- That CI run predates C2/C3 implementation commits. There is no confirmed passing test run for the later pictogram/palette changes in this handoff.
- Archive validation run `46724567737` at the same historical commit failed on two broken relative links outside Web ownership:
  - `docs/design/research/LIMINAL_ART_GAME_REFERENCE_STUDY.md:279`
  - `docs/design/templates/ART_GAME_MECHANIC_DESIGN_TEMPLATE.md:71`
  Both point to the owner-correction index through an incorrect relative path. Report to the Integration Coordinator; do not edit these Design-owned files.
- No local test command was run. Local clone attempt failed because GitHub DNS/network access was unavailable in the execution environment. No local `git status` or clean-working-tree claim is available.
- No real-browser, mobile-device, keyboard-only, touch, screen-reader, visual-contrast or owner playtest was performed. No screenshots are available.

### 5. Dependencies and ownership handoffs

- **QA Engineer:** the QA-owned C1 test changes and C2 SVG/accessibility assertions are now present; run the suite at the latest HEAD as needed and complete keyboard/touch/browser/device verification. The latest reported 89/89 run is `46731377174` on `38698bc1`, before this handoff/brief-only continuation. Update the owner playtest guide/report for the compact CRT, and preserve the archive-validator broken-link finding for Design/Coordinator resolution.
- **Game Designer:** the restored approved mapping and C4 placement contract is in `docs/design/CABINET_FORECOURT_GAME_DESIGN.md` at `353abb51a049d34a3fdee2bcfab45b759f64fad3`. No further C2 mapping is needed.
- **Systems Engineer:** coordinate before moving Field Notebook, Pocket or Save/Status long-form views into `#artifact`; preserve existing save/state APIs and return-context ownership. Field Impression scope remains an owner decision; do not expand it.
- **Integration Coordinator:** reconcile Work Board/Feature Registry after the owner-correction ledger changes. The brief index still describes the work as “ready for specialist assignment” while its individual ledger now shows C1–C4 IN_PROGRESS and C5 BLOCKED; index/Board alignment belongs to the coordinator. PR #18 status is also inconsistent in older records; no PR was created, merged or deployed by this role. The archive-validator broken links also need routing to the appropriate Design owner.

### 6. Remaining work in priority order

1. QA to run automated tests at the latest shared `game-design` HEAD and extend icon/accessibility assertions.
2. Real-browser desktop and mobile verification: normal home baseline, contextual entry, both scenes, all 16 action variants, round-button visibility/focus/touch, original archive selectors, COIN, MEMORY / PICK UP arbitration, maintenance, artifact close/Escape, physical HOME, pending transaction retry, save/re-entry and BACK TO TRACE.
3. Compare normal home and game CRT at native cabinet scale; check actual text/controls, focus visibility, contrast, scrolling, zoom and small viewport behavior; retain screenshots and environment details.
4. For C4, write a bounded interaction note first (surface owner/API, entry, close, prior scene/panel context, focus restoration). Coordinate with Game Designer and Systems before reusing `openSystemPanel()` / `#artifact`; no second modal or duplicated archive renderer.
5. Close C5 only after C1–C4 and integrated archive/audio/persistence/responsive checks are verified against an exact tested SHA.

### 7. Do not redo / continuation constraints

- Do not revert HOME to `engine.returnToStart()`; that is an in-game scene return, not the normal application HOME.
- Do not collapse BACK TO TRACE into physical HOME.
- Do not replace the eight action buttons, their positions, the archive selectors, COIN, HOME or MEMORY / PICK UP.
- Do not reintroduce text into the round control faces or use a second visual palette for the game CRT.
- Do not invent glyphs or action mappings beyond the latest Game Designer document.
- Do not edit Systems, Design, Sound or QA-owned runtime/test files without an explicit task reassignment. Do not edit the shared Work Board or Feature Registry.
- Do not claim browser/device acceptance, local cleanliness or latest-head CI success without new evidence.

---

## Historical handoff snapshot (preserved for reference; superseded where it conflicts with the current status above)

**Role:** Web Developer  
**Final-round status:** **READY WITH KNOWN LIMITATIONS**  
**Repository:** `ilyaminineli/jihanki-site`  
**Branch:** `game-design`  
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
- Branch: `game-design`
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
git switch game-design
git pull --ff-only origin game-design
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
