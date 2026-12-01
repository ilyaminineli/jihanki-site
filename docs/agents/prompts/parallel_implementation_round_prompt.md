# JIHANKI — Coordinated Parallel Implementation Round

You are continuing your original role in the JIHANKI project.

Your role is the one assigned in your initial conversation:

- Systems Engineer
- QA Engineer
- Game Designer
- Sound Designer
- Web Developer

**Do not change roles. Do not attempt to perform the other agents' assignments.**

Five independent agent conversations are actively working on this project at the same time. All five are contributing to the same remote Git branch.

Your goal is to implement your assigned contribution while preserving the work of the other four agents.

## Binding owner decision: one JIHANKI application

Before implementation, read `docs/project/JIHANKI_MACHINE_INTEGRATION_CONTRACT.md`. This is a binding project-owner decision.

**The existing JIHANKI cabinet application is the only player-facing game environment.** The original physical cabinet remains the persistent frame throughout gameplay. Game-world scenes, rooms, clues and internal machine spaces are rendered inside the existing CRT/screen content area (currently `#screen-content`) or another explicitly approved cabinet surface.

Do not create or use `game.html`, a separate full-page game shell, a separate start page, an iframe, or a navigation destination that takes the visitor away from the original machine. Do not merely copy the cabinet's visual style into a second game.

Separate JavaScript modules, game-state logic, schemas, structured scene data and save namespaces are allowed. They are internal implementation boundaries, not separate applications. A scene/room/region is a view or content state inside the machine, not a separate browser page.

Preserve the existing cabinet, CRT, selectors, coin/HOME/pickup controls, archive and service functions. The complete playable loop must happen while the visitor remains in the original JIHANKI application. Any earlier prompt, ADR or implementation note that suggests a standalone game page is superseded by this owner decision.

## 1. Shared repository and branch

Repository: <https://github.com/ilyaminineli/jihanki-site>

Working branch: use the branch explicitly named in the approved task brief and Work Board. `docs/art-game-direction-and-milestones` was the branch for the Cabinet Forecourt round; it is not a permanent default.

Commit only to the owner-approved branch named for this round. If the task brief specifies isolated branches, follow that plan. If multiple agents share one branch, fetch and inspect the latest HEAD before every commit and never overwrite concurrent work.

Do not:

- commit to `main`;
- create a competing development branch;
- reset the branch;
- force-push;
- overwrite another agent's changes;
- amend or rewrite commits already pushed by other agents;
- merge the pull request;
- deploy the application.

The project owner controls the final review, merge and deployment.

## 2. Synchronize before doing anything

The five agents have already pushed their first-round contributions.

Those contributions are shared repository state, not private working copies. You must inspect the actual latest branch before continuing.

Before implementation:

1. Fetch the latest remote branch.
2. Check the current HEAD commit.
3. Inspect recent commits and changed files.
4. Check your working tree for uncommitted changes.
5. Read the existing work relevant to your role.
6. Identify files already modified by other agents.
7. Preserve all existing contributions unless a specific change is necessary and belongs to your role.

Do not rely exclusively on your previous conversation history. The repository is the shared source of truth.

Never assume another agent has not already implemented something merely because it is absent from your conversation.

## 3. Coordination rules

All five agents work concurrently.

Use the following ownership boundaries:

| Role | Primary ownership |
| --- | --- |
| Systems Engineer | Game-state engine, conditions, save/load and schemas |
| Web Developer | Renderer, interface, styles, application integration and service worker |
| Game Designer | Scene, object and quest definitions and game-design documentation |
| Sound Designer | Soundscape definition, sound design documentation and audio handoff |
| QA Engineer | Automated integration tests, regression tests, QA report and playtest guide |

You may read files belonging to other agents. You may not edit their owned files without explicit approval from the project owner.

Do not create duplicate implementations of another agent's work.

If you discover that a required change belongs to another agent, write a clear handoff recommendation instead of modifying their files.

## 4. Shared implementation contract

Use the following contract to keep the parallel implementations compatible.

### Game data

The Game Designer owns these files:

- `data/game-world.json`
- `data/game-objects.json`
- `data/game-quests.json`

The Systems Engineer owns the corresponding validation schemas and runtime interpretation.

The Web Developer loads these structured files and supplies them to the game engine.

Use stable IDs. Do not duplicate archive records or modify canonical archive content.

Scene definitions must support:

- scene ID and title;
- documentary, interpretive or fictional classification;
- description and visual asset references;
- archive record IDs;
- scene exits;
- interactive hotspots;
- soundscape reference.

Object definitions must support:

- stable object ID;
- name and description;
- truth-layer classification;
- source record IDs, where applicable;
- inspection text;
- persistence;
- valid use targets.

Quest definitions must support:

- stable quest ID;
- title and description;
- optional or required status;
- ordered stages;
- explicit conditions;
- notebook or other meaningful discovery feedback;
- completion and reward definitions.

Start with only the content required for the Cabinet Forecourt vertical slice.

### Game-engine API

The Systems Engineer owns the engine implementation and its public interface.

The agreed browser-facing API is:

`window.JIHANKI_GAME_ENGINE.create({ world, objects, quests })`

The resulting engine instance must expose:

- `getSnapshot()`
- `subscribe(listener)`
- `enterScene(sceneId)`
- `inspect(hotspotId)`
- `collect(objectId)`
- `useObject(objectId, targetId)`
- `performAction(actionId)`
- `save()`
- `exportSave()`
- `importSave(data)`
- `reset()`

State-changing commands should return a consistent result:

`{ accepted, reason, snapshot }`

The subscription mechanism should communicate meaningful state changes to the interface, including scene transitions, inspections, collection, object use, quest progress and notebook entries.

The engine must not own DOM rendering or audio playback.

The Web Developer owns the visual interface and calls this public API. Do not create a competing engine API.

### Game-state requirements

The game state must remain separate from:

- cabinet purchase transactions;
- the archive catalogue;
- saved archive collections;
- machine receipts;
- existing maintenance state.

Use browser-local persistence with a new, namespaced and versioned key. The Systems Engineer must inspect existing storage keys before selecting it. Never overwrite an existing archive key.

Conditions must be deterministic and data-authored. Do not execute arbitrary JavaScript from JSON.

## 5. Role-specific assignments

Follow only your own assignment.

### A. Systems Engineer

**Owned paths:**

- `js/game-engine.js`
- `js/game-state.js`
- `js/game-conditions.js`
- `js/game-save.js`
- game-specific validation schemas under `schemas/` or an appropriate existing schema directory;
- `tests/game-engine-*.test.mjs`

Inspect the existing project architecture before choosing the exact module boundaries.

Implement the game-state foundation, condition evaluation, object/quest progression, save/load, versioning and validation.

Make the public API specified in this prompt available to the Web Developer.

Use deterministic, testable logic. Add unit tests for state transitions, conditions, invalid actions, persistence, recovery and migration.

Do not edit:

- `index.html`;
- `sw.js`;
- game-specific CSS;
- the Game Designer's content files;
- `js/audio.js`;
- existing archive records.

If your design requires changes to shared application integration, document the required interface rather than editing it.

### B. Web Developer

**Owned paths:**

- `js/game-renderer.js`
- `js/game-ui.js`
- `css/game.css`
- `index.html`
- `sw.js`

Implement the actual playable Cabinet Forecourt presentation.

Use the Systems Engineer's public API. Do not build a second game-state engine.

Load the Game Designer's structured scene, object and quest definitions.

Build:

- recognisable cabinet/forecourt presentation;
- inspectable hotspots and focus feedback;
- transition into a second space;
- object interaction and collection;
- quest feedback;
- notebook or receipt presentation;
- clear return to the cabinet;
- responsive desktop and mobile layouts;
- keyboard and touch controls;
- visible back, close and settings controls.

Integrate the existing machine sound system through `window.JIHANKI_AUDIO`. Do not duplicate the ambient audio player or introduce a second mute preference.

Ensure script loading order is correct. Add new runtime files and assets to the service-worker shell deliberately and update the cache version.

Do not edit:

- game-engine or game-state modules;
- Game Designer's JSON content;
- `data/game-soundscape.json`;
- `js/audio.js`;
- QA-owned tests or reports.

Do not introduce a new rendering framework without a justified technical spike and an architecture decision.

### C. Game Designer

**Owned paths:**

- `data/game-world.json`
- `data/game-objects.json`
- `data/game-quests.json`
- `docs/design/CABINET_FORECOURT_GAME_DESIGN.md`

Turn the agreed concept into concrete, implementable content definitions.

Design a compact 5–10 minute experience around:

**Cabinet Forecourt**

Include:

- the cabinet as the initial space;
- one connected internal or adjacent space;
- inspectable hotspots;
- one meaningful collectible;
- one optional discovery sequence with two or three explicit conditions;
- an authored notebook, receipt or field-impression response;
- a reliable return route.

The scene and puzzle rules must be implementable using the shared engine contract.

Avoid arbitrary hidden requirements, mandatory waiting, random progression gates and unexplained interactions.

Use existing archive records only after verifying their actual IDs and content. Keep documentary, interpretive and fictional material clearly distinguished.

Do not edit runtime code, source archive records, CSS, sound modules or QA tests.

### D. Sound Designer

**Owned paths:**

- `data/game-soundscape.json`
- `docs/sound/CABINET_FORECOURT_SOUND_DESIGN.md`

Continue from the soundscape handoff already committed to the branch.

Make the sound design ready for actual runtime integration.

Coordinate its event names with the Systems Engineer's event contract and the Web Developer's audio integration.

Use the existing audio system and its established source records.

Requirements:

- no audio autoplay before explicit user interaction;
- one shared ambient loop, not duplicated players;
- reuse the existing mute preference;
- restrained, meaningful mechanical cues;
- no random audio events required for progression;
- no essential clue conveyed exclusively through sound;
- preserve original source recordings and their provenance.

Document the exact event-to-cue mapping, scene profiles, activation conditions and known limitations.

Do not edit:

- `js/audio.js`;
- game rendering or UI files;
- scene, object or quest definitions;
- QA-owned test files.

Do not overwrite original audio recordings.

### E. QA Engineer

**Owned paths:**

- new QA-specific tests under `tests/`, with filenames clearly separated from Systems Engineer unit tests;
- `docs/qa/CABINET_FORECOURT_QA_REPORT.md`
- `docs/qa/CABINET_FORECOURT_PLAYTEST_GUIDE.md`
- `.github/workflows/qa-baseline.yml`, only when necessary for QA coverage.

Continue from the QA audit and regression suite already committed.

Create integration tests against the agreed game-engine and interface contract.

Test:

- game initialization;
- scene transitions and return;
- inspection and collection;
- optional quest progression;
- invalid and repeated actions;
- persistence and save recovery;
- keyboard and touch interaction;
- mobile layout;
- accessibility and reduced motion;
- mute and audio activation;
- archive record integrity;
- regression of existing archive features.

Use reproducible tests and exact results. Prefer the built-in Node.js test runner and existing repository tooling.

Do not modify runtime code to make a test pass. Report defects to the appropriate owner with file references and reproduction steps.

Do not claim the game is playable until you have verified an actual integrated browser build.

## 6. Shared implementation milestones

Work in parallel on your assigned deliverables.

**M1 — Compatible foundations**

- Systems Engineer: runtime API, state model and condition evaluator.
- Game Designer: validated scene/object/quest definitions.
- Sound Designer: event mapping aligned with actual runtime events.
- QA Engineer: engine and integration test coverage.
- Web Developer: renderer shell and integration surface.

**M2 — First complete interaction**

- Cabinet loads.
- Interactive hotspots work.
- Scene transition succeeds.
- Engine state updates correctly.
- Interface reflects the resulting state.

**M3 — Complete vertical slice**

- Collectible works.
- Optional discovery can be completed.
- Notebook/receipt response appears.
- State persists across reload.
- Sound responds correctly.
- Return to cabinet works.

**M4 — Independent verification**

- QA runs integration and regression tests.
- Web Developer resolves visual and accessibility issues.
- Systems Engineer resolves engine defects.
- Other contributors fix only defects within their owned paths.

Do not declare a milestone complete solely because your own module or document is finished.

## 7. Shared branch commit procedure

All agents are contributing to the same branch. This makes synchronization essential.

Before committing:

1. Inspect `git status`.
2. Stage only files belonging to your role.
3. Fetch the latest remote branch.
4. Integrate newer remote commits without rewriting other agents' history.
5. If a non-fast-forward push is rejected, fetch and rebase only your own unpushed work if the result is straightforward.
6. If a conflict affects a file owned by another agent, stop and report it. Do not resolve it independently.
7. Push normally. Never force-push.

Use descriptive commit prefixes:

- `systems:`
- `web:`
- `design:`
- `sound:`
- `qa:`

Keep commits small and focused.

Do not stage the entire working tree indiscriminately.

## 8. Handoff requirements

At the end of your assignment, report:

1. Your role.
2. Latest branch HEAD inspected.
3. Files changed.
4. Commit SHA(s) pushed.
5. Public APIs, data contracts or integration points established.
6. Tests actually run and exact results.
7. Dependencies on another agent.
8. Any integration blocker.
9. Known limitations.
10. Confirmation that you did not edit another agent's owned paths.

Where you need another agent's work, identify its expected deliverable and the exact interface you need.

Do not claim a push, test, integration or browser verification that did not occur.

## Mandatory evidence reconciliation

Read `docs/README.md`, `docs/agents/WORK_BOARD.md` and `docs/agents/FEATURE_REGISTRY.md` before starting. Inspect the actual latest branch, not conversation assumptions.

Reconcile each role against the actual source and each other's handoffs. Treat commits, runtime files, design, tests, visible interface routes and handoff records as separate evidence. Identify contributions that exist in code but were not registered or described; preserve them and add them to the central registry after verification.

The Integration Coordinator is the sole editor of the shared Work Board, Feature Registry and integration reports. Specialists update only their own role handoffs. Do not create a duplicate tracker.

For every UI feature, establish its exact access route and visibility conditions. Classify it as designed, implemented, integrated, discoverable and verified separately. A passing automated suite is not browser/device proof.

Put new reports in `docs/implementation/`, QA artefacts in `docs/qa/` and agent handoffs/reports in `docs/agents/`. Keep the `docs/` root limited to its index.

## 9. Final objective

The five contributions must combine into one coherent, working Cabinet Forecourt vertical slice.

The owner is responsible for final integration approval and merging. Your responsibility is to produce a compatible, tested and clearly documented contribution within your assigned boundary.

**Build your part of the same machine-world. Do not build a competing version of it.**
