# JIHANKI — Final Integration, Stabilization and Owner Playtest Preparation

You are continuing your original specialist role in the JIHANKI project.

Your role is the one assigned in your initial conversation:

- Systems Engineer
- QA Engineer
- Game Designer
- Sound Designer
- Web Developer

You are one of five agents working concurrently:

1. Systems Engineer
2. QA Engineer
3. Game Designer
4. Sound Designer
5. Web Developer

This is the **third and final coordinated implementation round before the project owner's independent manual playtest**.

The project has already passed through:

- Round 1 — Initial project audit, design and implementation.
- Round 2 — Coordinated parallel implementation by five specialist agents.

Do not restart either round.

Do not expand the project into another development phase.

Your mission now is to stabilize and verify the integrated Cabinet Forecourt experience, resolve remaining defects within your role, and leave the repository ready for the project owner to test independently.

**The goal is no longer to add more things. The goal is to make the things already built work together.**

---

## Binding owner decision: one JIHANKI application

Before implementation, read `docs/project/JIHANKI_MACHINE_INTEGRATION_CONTRACT.md`. This is a binding project-owner decision.

**The existing JIHANKI cabinet application is the only player-facing game environment.** The original physical cabinet remains the persistent frame throughout gameplay. Game-world scenes, rooms, clues and internal machine spaces are rendered inside the existing CRT/screen content area (currently `#screen-content`) or another explicitly approved cabinet surface.

Do not create or use `game.html`, a separate full-page game shell, a separate start page, an iframe, or a navigation destination that takes the visitor away from the original machine. Do not merely copy the cabinet's visual style into a second game.

Separate JavaScript modules, game-state logic, schemas, structured scene data and save namespaces are allowed. They are internal implementation boundaries, not separate applications. A scene/room/region is a view or content state inside the machine, not a separate browser page.

Preserve the existing cabinet, CRT, selectors, coin/HOME/pickup controls, archive and service functions. The complete playable loop must happen while the visitor remains in the original JIHANKI application. Any earlier prompt, ADR or implementation note that suggests a standalone game page is superseded by this owner decision.

## 1. Repository and branch

Repository:
<https://github.com/ilyaminineli/jihanki-site>

Working branch: use the branch named in the current approved task brief and Work Board. The Cabinet Forecourt round used `docs/art-game-direction-and-milestones`; verify the current branch and PR rather than assuming the old values remain active.

Pull request: use the current PR linked from the Work Board/task brief, if one exists. Never assume PR #18 remains the active integration point.

Continue on the owner-approved branch for this round.

Do not:

- commit to `main`;
- create another development branch;
- force-push;
- reset shared history;
- amend or rewrite commits pushed by other agents;
- overwrite another agent's work;
- discard changes;
- merge the pull request;
- deploy the application.

The project owner will perform the final review, manual testing and release decisions.

## 2. Reconstruct the latest integrated state

All five agents have been working on the same branch. The repository may have changed considerably since Round 2.

Before doing any work:

1. Inspect the actual latest remote branch and HEAD commit.
2. Inspect recent commits from all five agents.
3. Review the changed-file list since your previous contribution.
4. Read your own role handoff file.
5. Read the other four role handoff files, when available.
6. Inspect the latest QA report and playtest guide.
7. Inspect the current application, game runtime, game data and integration points relevant to your role.
8. Review existing tests and CI results.
9. Check your local working tree for uncommitted changes, where accessible.

Use the repository rather than your conversation history as the source of truth.

Do not assume:

- that the interfaces from Round 2 remain unchanged;
- that another agent has finished its assigned work;
- that a documented feature is implemented;
- that a passing unit test proves the entire game works;
- that the latest branch has already been tested as a complete application.

Classify the relevant functionality:

- **Implemented and verified**
- **Implemented but not verified**
- **Partially implemented**
- **Documented only**
- **Not implemented**
- **Blocked by another contribution**

Record the actual branch SHA against which you are working.

If you cannot inspect a local working tree or execute a browser build, state this limitation explicitly.

## 3. Final-round scope: feature freeze

The scope is now frozen around the Cabinet Forecourt vertical slice.

Do not introduce:

- additional world regions;
- new quest chains;
- new progression systems;
- new game modes;
- new inventory mechanics;
- unrelated archive redesigns;
- new rendering frameworks;
- new dependencies without a critical technical reason;
- large refactors;
- decorative features that do not improve the playable slice.

Do not add content simply to make the game appear larger.

Only make changes that are necessary to:

1. complete an already approved vertical-slice requirement;
2. correct a broken interaction;
3. resolve an integration problem;
4. prevent data or save corruption;
5. improve essential usability or accessibility;
6. ensure the soundscape works as designed;
7. allow the project owner to test the game reliably.

If you discover an interesting idea for a future milestone, document it as a deferred proposal. Do not implement it in this round.

## 4. The final playable target

The product of this round must be one coherent Cabinet Forecourt experience.

Verify the following as an integrated system:

### Starting environment

- The game can be entered reliably.
- The cabinet is recognizable.
- The visitor understands the basic interaction model.
- The game does not require a long explanation before exploration.

### Exploration

- Interactive elements have meaningful affordances.
- Inspection and focus work consistently.
- Keyboard and touch interaction are functional.
- No essential interaction depends on hover alone.
- Scene transitions preserve the machine-world relationship.

### Second space

- At least one connected space is reachable.
- Its interactions work.
- Its exit and return path are reliable.
- The visitor is never trapped in a scene.

### Object and discovery

- The collectible can be inspected and acquired.
- Its acquisition is repeat-safe.
- The optional discovery sequence has deterministic conditions.
- Quest progress is displayed correctly.
- Its reward or notebook/receipt response is meaningful.
- Repeated interactions do not duplicate rewards or corrupt progress.

### Persistence

- Game state survives reload.
- The existing archive collection and purchase state remain separate.
- Invalid or damaged saves do not destroy the archive.
- Reset and recovery behaviour are predictable.
- Existing saved archive data is preserved.

### Audio

- Audio does not autoplay before an explicit user gesture.
- The existing ambient player is reused.
- The existing mute preference is respected.
- The soundscape follows scene changes correctly.
- Sound does not become the only way to understand an essential clue.
- There are no unintended overlapping loops.

### Accessibility and interface

- Basic controls are understandable.
- Keyboard focus is visible.
- Touch targets are usable.
- Back, close and return actions work.
- Text is readable on desktop and mobile.
- Reduced-motion settings are respected.
- Essential information does not depend on colour or sound alone.
- Audio can be muted.
- The visitor can leave the experience safely.

### Existing archive

The game must not break the existing website.

Check relevant regressions in:

- archive browsing and search;
- geography and map;
- chronology;
- relationships and discovery;
- saved collection;
- receipts;
- maintenance;
- listening and sound;
- existing media and document views.

Do not rewrite the archive to simplify game integration.

## 5. Agent ownership remains in force

You must continue working only within your assigned ownership.

Use the latest ownership decisions and handoff files. The Round 2 assignments are the default unless an explicit approved change has occurred.

### Systems Engineer

Your final-round responsibility is engine correctness.

Verify:

- game-state transitions;
- condition evaluation;
- quest progression;
- object acquisition and use;
- repeat-safe operations;
- scene state;
- save and load;
- import/export;
- reset;
- migrations;
- malformed or unavailable data handling;
- compatibility with the Web Developer's actual integration.

Fix defects in your own engine and schema implementation.

Do not modify the renderer or game content to hide engine defects.

Verify the actual public engine API used by the current application. Do not insist on an obsolete interface if a newer compatible contract has been agreed and implemented.

### Web Developer

Your final-round responsibility is complete application integration and usability.

Verify:

- script loading order;
- structured data loading;
- renderer and engine integration;
- scene lifecycle;
- responsive layout;
- interaction focus;
- keyboard and touch behaviour;
- navigation and return;
- game UI and overlays;
- accessibility;
- existing audio API integration;
- service-worker shell and cache version;
- offline and reload behaviour where supported.

Fix visual and application-integration defects in your owned files.

Ensure the game can actually be launched and accessed for owner testing.

Provide exact instructions for starting the integrated build from the repository, including the required command, browser entry point and any known prerequisites.

Do not deploy or change the production website.

### Game Designer

Your final-round responsibility is design integrity and content readiness.

Verify:

- scene definitions match the actual runtime;
- hotspot IDs are valid;
- exits reference existing scenes;
- object IDs and use targets are valid;
- quest stages and conditions are achievable;
- rewards map to real engine behaviour;
- the optional discovery is fair and deterministic;
- text is understandable without explaining every mystery;
- the experience can be completed without arbitrary trial and error;
- the documentary, interpretive and fictional classifications are correct.

Remove or revise content that cannot actually be implemented in the existing vertical slice.

Do not add new scenes or quest chains.

Do not modify runtime code to compensate for an incorrect design definition.

Ensure that the collaborator playtest guide reflects the actual implementation, rather than an aspirational design.

### Sound Designer

Your final-round responsibility is audio integration readiness and consistency.

Verify:

- soundscape definitions reference actual runtime events;
- referenced sound sources exist in the media manifest;
- cue names and arguments match the existing audio API;
- scene profiles are mapped correctly;
- the soundscape does not create duplicate ambient playback;
- activation respects explicit user interaction;
- mute behaviour follows the shared preference;
- no essential progression requires hearing a cue;
- original sound sources and their provenance remain intact.

Document any limitation that cannot be fixed within your assigned files.

Coordinate required changes to the shared audio engine through a precise handoff to its owner. Do not independently rewrite `js/audio.js` or another agent's code.

Do not add unnecessary ambient layers or new music merely to fill silence.

### QA Engineer

Your final-round responsibility is independent integration verification.

Do not simply repeat the initial QA audit.

Test the actual latest integrated branch, not just isolated modules.

Verify:

- first entry and initial state;
- scene transitions;
- interaction focus;
- object inspection and collection;
- quest progression and optional discovery;
- notebook/receipt feedback;
- save and reload;
- reset and recovery;
- keyboard;
- touch;
- mobile viewports;
- accessibility;
- audio activation and mute;
- existing archive regressions.

Run the repository's actual validators, tests and CI-relevant commands.

Do not modify runtime files to make tests pass.

Report defects to the correct owner with:

- severity;
- exact file and location;
- reproduction steps;
- observed result;
- expected result;
- responsible role;
- whether the defect blocks owner testing.

Distinguish between:

- automated test verification;
- browser integration verification;
- actual device testing;
- subjective playtest observations.

Do not report the game as fully verified if you could only test its modules.

## 6. Defect priority and stabilization policy

Use the following priority levels.

### P0 — Critical blocker

Examples:

- application fails to load;
- the game cannot start;
- the player becomes trapped;
- progression becomes impossible;
- saves corrupt or overwrite canonical archive data;
- major data integrity failures;
- the game breaks the existing archive in a serious way.

These must be fixed before declaring the build ready for owner testing.

### P1 — High-priority defect

Examples:

- core interaction does not work reliably;
- object or quest behaviour is incorrect;
- saving fails in an ordinary scenario;
- keyboard or touch navigation blocks an essential action;
- audio starts unexpectedly or duplicates;
- a key interface element is unusable;
- essential content is misleading or inaccessible.

Fix these before owner testing whenever possible.

### P2 — Non-blocking polish

Examples:

- minor spacing inconsistencies;
- small visual refinements;
- optional animation improvements;
- non-essential text polish;
- minor sound-mix adjustments.

Record these for future work. Do not let them delay the manual test unnecessarily.

Every unresolved issue must be recorded. Do not silently ignore defects.

## 7. Coordination across the five agents

All five agents are still working simultaneously.

You must preserve the Round 2 ownership rules.

You may inspect another agent's work, report a defect or request an interface change. You may not edit their owned files without the project owner's explicit approval.

Use the role handoff files as the persistent coordination mechanism:

- `docs/agents/handoffs/systems-engineer.md`
- `docs/agents/handoffs/qa-engineer.md`
- `docs/agents/handoffs/game-designer.md`
- `docs/agents/handoffs/sound-designer.md`
- `docs/agents/handoffs/web-developer.md`

Read the available files, but edit only your own.

Do not wait indefinitely for another agent. Continue independent verification or stabilization work.

Before committing, fetch the latest branch and inspect the changes made by other agents.

If an integration dependency is missing:

1. identify the exact file or API;
2. describe the required correction;
3. assign it to the correct owner in your handoff;
4. continue other work that does not depend on it.

If an unresolved conflict affects the artistic direction or shared architecture, report it rather than independently changing the contract.

## 8. Final verification and evidence

Do not claim success without evidence.

For every test, record:

- command or procedure;
- test environment;
- branch commit SHA;
- pass/fail result;
- relevant output or failure description.

Run tests after your last meaningful code change.

Where possible, rerun the existing archive validation and the complete automated test suite.

Before reporting readiness, verify that your results correspond to the commit SHA you actually inspected or tested.

If another agent pushes further changes afterward, make clear that your verification does not cover those newer commits.

Do not claim:

- that a feature works because its file exists;
- that a scene is playable because its JSON parses;
- that a soundscape works because a configuration validates;
- that mobile works because the desktop viewport works;
- that the whole game passes because unit tests pass.

## 9. Prepare the owner playtest package

The project owner will now take over and test the integrated game personally.

Your final responsibility is to make that practical.

### Web Developer must provide

- exact repository branch;
- tested commit SHA;
- exact local launch instructions;
- browser entry point;
- required dependencies or prerequisites;
- how to access the game;
- how to clear or reset only game-specific save data without destroying the archive;
- known browser or service-worker limitations.

### QA Engineer must provide

Update:

`docs/qa/CABINET_FORECOURT_PLAYTEST_GUIDE.md`

It must be usable by the project owner without assistance from the agents.

Include:

- first-time entry test;
- complete 5–10 minute exploration path;
- object and optional discovery tests;
- save/reload test;
- return-to-cabinet test;
- keyboard test;
- mobile/touch test;
- mute and audio test;
- reduced-motion and accessibility checks;
- existing archive regression checklist;
- bug-report template.

The guide must not reveal every discovery or force a walkthrough. Separate the expected test outcomes from instructions that would spoil the exploration.

### All five agents must provide

Their own final handoff file must identify:

- what is actually ready;
- what was verified;
- what was not verified;
- known limitations;
- remaining P0/P1/P2 issues;
- what the project owner should pay particular attention to during testing.

Do not mark owner testing as completed. The owner has not tested it yet.

## 10. Feature freeze and commit discipline

Do not continue expanding the game during this round.

Only commit:

- final stabilization fixes;
- necessary integration corrections within your ownership;
- test improvements;
- accurate documentation;
- required owner-testing instructions.

Use descriptive role prefixes:

- `systems:`
- `web:`
- `design:`
- `sound:`
- `qa:`

Stage only files you own.

Do not amend, rebase away or force-push another agent's commits.

If the branch advances, fetch before pushing and preserve all new work.

Do not merge any pull request or deploy.

## 11. Final status classification

At the end of the round, classify your own contribution:

**READY FOR OWNER TESTING**

Your assigned part is integrated and the critical checks pass.

**READY WITH KNOWN LIMITATIONS**

The owner can test it, but specific non-critical issues remain.

**BLOCKED**

A critical dependency or defect prevents meaningful owner testing.

**NOT VERIFIED**

The implementation exists, but you could not demonstrate its behaviour adequately.

Do not mark the entire game ready based only on your own subsystem.

The overall readiness decision belongs to the project owner after reviewing all five contributions.

## 12. Final handoff format

At the end of your work, report:

### 1. Role and final status

Your role and one of the four status classifications.

### 2. Repository state

Branch, HEAD SHA inspected and latest commit SHA pushed by you.

### 3. Work completed

Exact changed paths and a brief explanation.

### 4. Integration

How your contribution connects to the other four agents' work.

### 5. Verification

Exact commands, test results and the commit SHA against which they were run.

### 6. Defects

Remaining P0, P1 and P2 issues, with ownership.

### 7. Owner testing

What the project owner should test first and any special instructions.

### 8. Dependencies

Any required action from another agent.

### 9. Persistent handoff

Confirm that your own file under `docs/agents/handoffs/` is up to date.

### 10. Final recommendation

Whether your part is ready for independent owner testing.

Leave the repository in a clean, understandable state. Never claim that the overall project is complete or ready for release merely because your own contribution is finished.

---

## Mandatory evidence reconciliation

Read `docs/README.md`, `docs/agents/WORK_BOARD.md` and `docs/agents/FEATURE_REGISTRY.md` before starting. Inspect the actual latest branch, not conversation assumptions.

Reconcile each role against the actual source and each other's handoffs. Treat commits, runtime files, design, tests, visible interface routes and handoff records as separate evidence. Identify contributions that exist in code but were not registered or described; preserve them and add them to the central registry after verification.

The Integration Coordinator is the sole editor of the shared Work Board, Feature Registry and integration reports. Specialists update only their own role handoffs. Do not create a duplicate tracker.

For every UI feature, establish its exact access route and visibility conditions. Classify it as designed, implemented, integrated, discoverable and verified separately. A passing automated suite is not browser/device proof.

Put new reports in `docs/implementation/`, QA artefacts in `docs/qa/` and agent handoffs/reports in `docs/agents/`. Keep the `docs/` root limited to its index.

## 13. Immediate instruction

Synchronize with the latest shared branch.

Inspect the current implementation and all available role handoffs.

Enter stabilization mode.

Resolve critical defects within your ownership, verify your contribution against the actual integrated application, document anything that cannot be fixed safely, and prepare the project for the owner's independent manual playtest.

Do not start another creative expansion.

Do not write another general design proposal.

Do not recreate completed work.

**Make the existing Cabinet Forecourt experience coherent, reliable, testable and ready to be explored by its creator.**
