# JIHANKI — Cabinet Forecourt implementation (historical first pass)

> **OWNER ARCHITECTURE CORRECTION:** This document records the implementation that placed gameplay in a separate `game.html` page. That decision is superseded. The approved architecture is defined in `docs/project/JIHANKI_MACHINE_INTEGRATION_CONTRACT.md`: all gameplay must be hosted by the original JIHANKI cabinet application in `index.html`, with internal scenes rendered within the existing CRT/cabinet surfaces. Reuse the logic and data described here where useful, but do not reproduce this separate-page architecture or use its launch instructions as the current target.

**Status:** Historical record of the first implementation pass — its separate-page architecture is superseded and rejected by the project owner.  
**Target branch:** \`game-design\`  
**Historical scope:** Standalone playable vertical slice; no changes to canonical archive records or source media. This page describes the earlier, now-rejected presentation architecture and is not an approved implementation target.

## 1. Repository and architecture audit

The branch at the start of this implementation was \`94e3dfd001216809aa43574223e75f4722e904fc\`. Its recursive Git tree contained 435 tracked blobs (approximately 567.7 MB, predominantly photographs, recordings and video). The required art-game documents were read alongside the current application entry point, archive data documentation, the archive and media manifest, the machine interaction model, inventory, receipt, field-impression, audio and maintenance modules, the service worker and the existing validation workflow.

The project is a static browser application, not a server-backed game. Its main pieces are:

| Existing path / system                               | Existing responsibility                            | Integration decision                                                                                                                            |
| ---------------------------------------------------- | -------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| \`index.html\`, cabinet artwork and hit areas        | Physical machine and archive navigation            | Historical rejected decision: separate entry link; the approved integration mounts gameplay within the existing CRT/cabinet                     |
| \`data/archive.js\`                                  | Canonical catalogue records and stable IDs         | Read-only source; reference \`photo-02\` by ID                                                                                                  |
| \`data/documents.json\`                              | Long-form documents, citations and testimony       | Remains untouched                                                                                                                               |
| \`data/media-manifest.json\`                         | Existing media inventory and blob integrity        | Remains untouched                                                                                                                               |
| \`js/interaction-model.js\` and \`js/machine.js\`    | Cabinet navigation and transaction lifecycle       | Remain untouched; credits are not game progression                                                                                              |
| \`js/inventory.js\`                                  | Catalogue stock and availability                   | Not reused as player inventory                                                                                                                  |
| \`js/collection.js\`, \`js/museum.js\`               | Existing archive collection and saved works        | Not reset or repurposed by the game                                                                                                             |
| \`js/receipts.js\`                                   | Transaction receipts                               | Not repurposed as game journal                                                                                                                  |
| \`js/field-impressions.js\`, \`js/memory-traces.js\` | Existing archive-side field trace and memory trace | Retained independently                                                                                                                          |
| \`js/audio.js\`, \`js/soundscape.js\`                | Existing cabinet audio and sound collections       | The new page reuses the shared JIHANKI_AUDIO loop, scene profiles and global mute preference. It does not add a second audio player or mute key |
| \`sw.js\`                                            | Offline app shell and runtime cache                | Versioned and extended to include the new entry point                                                                                           |

The archive contains a suitable starting documentary record, \`photo-02\` (“A single machine under shelter”), whose source file remains \`media/photo/photos_from_japan/taki_photos (24).png\`. The game opens this record from the runtime archive catalogue. It does not copy its title, description or photograph into game data.

The GitHub integration exposes remote repository state and commits, not a local checkout or the owner's uncommitted filesystem. The implementation uses remote branch trees and branch-head compare-and-swap updates. A local working-tree status cannot be asserted from this environment.

## 2. Architecture decisions

### ADR-001 — Keep the existing browser stack

**Decision:** Use an isolated HTML/CSS/ES-module experience. Do not add Phaser, PixiJS, a bundler or a runtime dependency for this small slice.

**Reason:** The first test needs scene entry/return, inspection, inventory, deterministic conditions and local saves—not physics, a camera, sprite animation or a large game loop. Native buttons provide touch and keyboard semantics, and the existing archive page remains intact.

**Revisit when:** The world needs authored camera movement, tiled environments, many animated layers or performance characteristics that cannot be maintained comfortably with DOM/CSS.

### ADR-002 — SUPERSEDED: separate game page (rejected by owner)

**Historical decision — not approved:** the first pass placed the forecourt in a separate `game.html` page and linked to it from the archive. This separated the actual gameplay from the original vending-machine interface.

**Current owner decision:** retain reusable game-state, quest, save/load and content modules, but mount their renderer inside the original `index.html` cabinet application. The cabinet and CRT remain the single player-facing host. Separate code responsibilities do not justify a separate game page. See `JIHANKI_MACHINE_INTEGRATION_CONTRACT.md`.

### ADR-003 — Canonical archive data stays canonical

**Decision:** Game data stores stable archive IDs. The documentary entry point references \`photo-02\`; its contents are looked up from \`window.JIHANKI_ARCHIVE\` when opened.

**Reason:** A room is a presentation over the archive, not a duplicate catalogue. No factual relationship is inferred from the photo's inclusion in the scene.

### ADR-004 — Small deterministic content vocabulary

**Decision:** Scene, spot, object and quest definitions are structured JSON. Runtime conditions use a closed vocabulary: \`scene-visited\`, \`object-collected\`, \`spot-inspected\`, \`sound-heard\`, \`archive-record-viewed\` and \`flag-set\`. No content-supplied JavaScript, eval or dynamic condition expressions are accepted.

**Reason:** Determinism and a small schema are more useful than adding a new dependency for two scenes. The JSON Schema definitions are in \`data/game/schemas.json\`; cross-reference, uniqueness and progression rules are additionally enforced by \`validateWorld\` in \`js/game/core.mjs\`.

### ADR-005 — Game save namespace is independent and versioned

**Decision:** Use \`jihanki.game.save.v1\`, a separate backup key and a recovery key. Reset only these three game keys.

**Reason:** Browser-local progress must not mutate or clear archive collections, shelves, purchases, receipts, preferences or source records. A corrupt primary save is copied into the recovery key before attempting the backup.

### ADR-006 — No Satyam 1 substitution

**Decision:** Cabinet Forecourt is the initial slice. Satyam 1 remains a possible future archive-integration test only after its source material is independently verified.

## 3. First playable slice

### Spaces

**Cabinet Forecourt** is the surface layer. The existing cabinet artwork gives the visitor a recognizable starting point. Interactions include inspecting the cabinet, opening the documentary \`photo-02\` record, listening to ambient shelter sound, collecting a paper slip, waiting and entering the side seam.

**Return Channel** is an authored internal operation space. The pipe, relay and return slot are fictional machine-space elements; they are not depictions of a verified physical machine interior. The visible return route is always available.

### Object and optional discovery

- \`obj-carbon-slip\` — fictional paper object collected from the tray.
- \`obj-return-rubbing\` — fictional reward produced by the optional comparison.
- \`quest-three-marks\` — optional, fictional comparison. It requires exactly three conditions: collect the slip, inspect the relay plate and listen at the return pipe. The visitor then chooses to compare the marks. Failure to meet the conditions is non-punitive; there is no timer or random progression.

The sound clue has a visible written equivalent. Ambient audio is optional and never required to solve the discovery.

### Sound integration

The runtime follows the separate `data/game-soundscape.json` handoff. It reuses `JIHANKI_AUDIO.start`, `setState`, `toggleMute`, `isMuted`, `sfx` and `eventSequence`. The archive entry script stops Sound Lab, Archive Listening and the shared loop before navigation. There is no second ambient player or game mute key. The roadside field recording stays disabled. No sound is emitted on focus or hover, and the return-pipe clue is written in the interaction response.

### Truth-layer rules

- \`photo-02\` is opened as a **documentary source record** using the canonical archive.
- Both constructed spaces, both game objects and the optional quest declare **fictional**.
- Visitor-written notebook impressions declare **interpretive**.
- No existing participant has been turned into a character, quest-giver or narrator.

## 4. Data contracts

- \`data/game/world.json\` — world metadata, scenes, hotspot positions and action declarations, archive references, object definitions, quest conditions and rewards.
- \`data/game/schemas.json\` — JSON Schema draft 2020-12 definitions for world, scene, spot, object and quest authoring.
- \`js/game/core.mjs\` — state creation, deterministic condition evaluation, scene transitions, interactions, inventory, notebook and state validation.
- \`js/game/save.mjs\` — local save, backup, recovery, version migration, export/import and reset.
- \`js/game/app.mjs\` — DOM renderer, archive adapter, keyboard/touch interactions and shared-audio adapter.
- `js/game/entry.mjs` — stops archive listening surfaces before navigation into the game.
- \`scripts/validate-game.mjs\` — world/schema vocabulary, archive ID and local asset validation.

### State shape

The version-one save contains:

- current scene and visited scene IDs;
- collected game object IDs and inspected object IDs;
- inspected, heard, used and waited hotspot IDs;
- viewed archive record IDs;
- authored flags and per-quest status;
- notebook entries and a bounded local event log;
- the game-owned reduced-motion preference; shared mute remains in JIHANKI_AUDIO and is not copied into the game save;
- schema version and saved timestamp.

The save deliberately does not contain copied archive records, source photographs, purchase credits, transaction receipts, the archive collection or a mute preference. The global mute preference remains owned by `js/audio.js` under `jihanki.audio.muted.v1`; the game save contains only the independent reduced-motion preference. It is local to the current browser and is not an account or cloud save.

### Recovery behaviour

1. Load and validate the primary save.
2. If malformed, preserve its raw contents in the recovery key.
3. Attempt the last valid backup.
4. If neither is usable, create a fresh game state without touching archive data.
5. Migrate version zero into the current version-one shape.
6. Reject future versions rather than overwriting them.

Export creates a JSON file. Import validates the selected save before replacing the current game save. Reset only removes the three \`jihanki.game.*\` keys.

## 5. Controls and accessibility

- **Mouse / touch:** tap or click the labelled hotspot buttons. Hotspots have touch-sized hit areas.
- **Keyboard:** arrows or WASD move focus among the visible hotspots; Enter activates the focused hotspot; Escape closes the source-record panel, closes a utility panel or returns to the cabinet.
- **Return:** the persistent “RETURN TO CABINET” control works from either scene.
- **Sound:** the existing `JIHANKI_AUDIO` loop starts only after the visitor's start gesture. The game uses `idle` in the forecourt and `service` in the machine interior, then returns to `idle`. The mute control calls the shared audio API and uses its existing global preference; no game-only mute key is created.
- **Motion:** the visitor can request reduced motion; the page also respects \`prefers-reduced-motion\`.
- **Clue access:** the listening trace has a written equivalent. No essential clue depends on audio discrimination.
- **No hover-only interaction:** all hotspots are buttons with labels and keyboard focus.

## 6. Automated checks

Run from the repository root with Node.js 22:

\`\`\`sh
node --check js/game/core.mjs
node --check js/game/save.mjs
node --check js/game/app.mjs
node --check scripts/validate-game.mjs
node scripts/validate-game.mjs
node --test tests/game-core.test.mjs
node scripts/validate-interface.mjs
node scripts/validate-archive.mjs
node scripts/build-media-manifest.mjs --check
\`\`\`

The repository workflow runs the existing checks plus game-world validation and the Node test suite. Record CI's actual result before treating the integration as verified.

### Verified CI results — commit `02cd098`

GitHub Actions completed successfully for both the branch push and the existing pull-request event:

- [Archive and reference integrity — push](https://github.com/ilyaminineli/jihanki-site/actions/runs/46654584907) — passed.
- [Archive and reference integrity — pull request](https://github.com/ilyaminineli/jihanki-site/actions/runs/46654594299) — passed.
- [Browser-state and archive regression tests — push](https://github.com/ilyaminineli/jihanki-site/actions/runs/46654584913) — passed, **32/32 tests**.
- [Browser-state and archive regression tests — pull request](https://github.com/ilyaminineli/jihanki-site/actions/runs/46654594285) — passed.

The archive workflow ran the JavaScript syntax checks, `scripts/validate-game.mjs`, the dedicated game test file (**14/14 passed**), the existing interface/shell geometry validator, archive/relationship/local-path validation (**361 runtime records**), and the media-manifest check (**341 assets; current**). The interface validation reported success, including the existing 904×1656 shell geometry.

These are repository/Node/structure and state-logic results. They are **not** a real-browser or device playtest. No screenshot was captured, and the 5–10-minute experience target has not yet been timed with an unfamiliar visitor. The supplied collaborator playtest guide remains the next validation step. The branch is not deployed.

## 7. Local playtest and collaborator handoff

For an unfamiliar-player session, use the separately maintained [Cabinet Forecourt Collaborator Playtest Guide](../../qa/CABINET_FORECOURT_PLAYTEST_GUIDE.md). It is intentionally a test protocol rather than a walkthrough: do not tell the participant the discovery conditions or which hotspots to choose.

Serve the repository root over HTTP (the browser fetches \`data/game/world.json\` as JSON; opening \`game.html\` directly with \`file://\` is not supported):

\`\`\`sh
python3 -m http.server 8000
\`\`\`

**Historical-only instruction — do not use for current testing.** The old standalone build used `http://localhost:8000/game.html`. The corrected owner-test entry point must be `http://localhost:8000/index.html`; all gameplay must run inside the original cabinet.

1. Start with sound enabled, then mute it. Confirm the mute label changes and no clue disappears.
2. Inspect the cabinet face and open the photograph. Confirm the viewer labels it documentary and shows source ID \`photo-02\`.
3. Collect the carbon slip. Open Pocket and inspect it.
4. Enter the side seam. Confirm the Return Channel is presented as part of the same machine, not as a portal to a separate world.
5. Inspect the relay plate and listen at the pipe. Try comparing before all three conditions are met; it should not complete.
6. Use the paper slip at the slot and operate the cooling relay. Confirm the interaction response is stable when repeated.
7. Complete the three-condition comparison. Confirm the rubbing appears once in Pocket and the discovery is recorded in the notebook.
8. Write a field impression. Confirm its layer is interpretive.
9. Return to the cabinet, reload the page and check that scene, inventory and notebook state persist.
10. Export the save; reset the game; import the exported save. Confirm progress returns.
11. Test the same path with keyboard only and with a phone/touch viewport. Check visible focus, text wrapping and the always-present return control.
12. Test reduced motion and browser audio denial. Both should leave the core path usable.

### Regression checklist

The new entry link and page must not replace or intercept:

- archive search;
- Memory Map and geography;
- Chronology;
- My Collection, shelves and kept works;
- transaction receipts and credits;
- maintenance/service mode;
- media and listening views;
- existing audio state/preferences.

## 8. Limitations and next milestones

- This is a two-space vertical slice, not a complete world map or a full 5–10-minute production-quality environment. Actual playtest duration and discoverability still need first-time visitors.
- Scene art currently uses the existing cabinet image and CSS-built internal architecture. It is intentionally a structural prototype, not a commissioned illustration pass.
- The soundscape reuses the existing `JIHANKI_AUDIO` ambience loop only. The app stops Sound Lab and Archive Listening before navigating into the game. The pickup sequence is used only when the carbon slip is actually retrieved from the machine pickup tray; the cooling relay uses the existing button cue. The game does not play a coin cue or ticket cue because it does not model accepted coins or transaction receipts. The roadside crickets candidate in `data/game-soundscape.json` remains disabled pending audition and a mute-safe player. The existing audio API does not cancel an already-playing one-shot immediately on mute; this limitation is documented in the sound-design handoff.
- The GitHub API integration cannot provide a local browser session or screenshot capture. The branch is not deployed; a live GitHub Pages demonstration requires a separate deployment decision. The stale `documents/research/README.md` pointer in the root README was replaced with the current `docs/` documentation location.
- No Phaser/PixiJS spike is needed for this DOM prototype. Revisit rendering technology only after player testing identifies a concrete limitation.
- The Satyam 1 integration remains out of scope pending source verification.

**Next:** run the repository CI, fix any validation issues, then arrange an unfamiliar-player playtest. After that, decide whether the return channel needs original environmental artwork or whether the current restrained rendering communicates the machine-world sufficiently.
