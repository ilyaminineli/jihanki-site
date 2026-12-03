# JIHANKI — Archive-Driven Gameplay Execution Plan

**Branch:** `game-design` (locked working branch)  
**Vision:** [ARCHIVE_DRIVEN_GAMEPLAY_VISION.md](./ARCHIVE_DRIVEN_GAMEPLAY_VISION.md)  
**Strategic audit:** [GAME_MECHANICS_RESCUE_STRATEGY.md](./GAME_MECHANICS_RESCUE_STRATEGY.md)  
**Execution ledger:** [GAME_RESCUE_EXECUTION_ROADMAP.md](./GAME_RESCUE_EXECUTION_ROADMAP.md)  
**Application:** Existing `index.html` cabinet only

> This is a milestone plan and implementation ledger, not a substitute for the gameplay vision. Update evidence and commit SHAs after each milestone. Do not merge to `main`.

## Objective

Replace shallow screen-unlock progression with archive-led memory archaeology. Every meaningful discovery must arise from a typed relationship between canonical records: photographs, locations, dates, recordings, documents, works, and people.

## Current baseline

The active production path is the existing cabinet runtime:

1. `index.html` loads the archive and relationship data.
2. `js/game-conditions.js`, `js/game-state.js`, `js/game-save.js`, and `js/game-engine.js` provide the deterministic engine and persistence.
3. `js/game/cabinet-host.mjs` mounts the game in the original CRT.
4. `js/machine.js` owns machine mode, HOME, artifact viewing, and game dialogs.
5. Canonical archive data is in `data/archive.js` and `data/documents.json`; curated edges are in `data/relationships/record-links.js`.

Do not use the retired standalone game runtime as proof that the active host works.

## Milestone sequence

### M0 — Protect the existing project

**Goal:** Preserve the branch and the source archive.

Tasks:
- Work only on `game-design`.
- Read the current branch head before every write batch.
- Do not edit, merge, reset, or force-push `main`.
- Keep canonical archive records and receipts independent from game save state.
- Record the exact base SHA used for a batch.

Acceptance:
- All changes are committed to `game-design`.
- No archive content or source media is overwritten by gameplay code.
- The ordinary JIHANKI home experience still works.

### M1 — Establish the archive graph as the gameplay substrate

**Goal:** Make archive relationships queryable and typed.

Tasks:
- Treat `data/relationships/record-links.js` as the authoritative curated adjacency data.
- Define the graph vocabulary: same visit, same location/different view, diary context, field recording, source work, collaborator, later return, separate account, uncertain association.
- Preserve source record IDs on every connection and every notebook discovery.
- Validate endpoint IDs against the canonical archive.
- Preserve documentary / interpretive / uncertain / fictional distinctions.

Acceptance:
- No connection references a missing archive record.
- Every authored connection names its relation and evidence endpoints.
- Unknown or uncertain data is not silently upgraded to fact.

### M2 — Engine support for evidence inspection and confirmed connections

**Goal:** Model a connection as a persistent player action, not a Boolean screen unlock.

Tasks:
- Record canonical archive records viewed while the player browses from game mode.
- Add a version-tolerant `confirmedArchiveConnectionIds` field to game state.
- Add a deterministic engine action for confirming an authored connection.
- Require every endpoint record to have been viewed first.
- On confirmation, add a source-linked Field Notebook entry with the connection's explanation and its limits.
- Keep old version-1 saves readable; missing connection arrays should default to empty.
- Make repeated confirmation idempotent and prevent duplicate notebook rewards.

Acceptance:
- A connection cannot be confirmed before its evidence endpoints have been opened.
- Correct confirmation persists after reload and save export/import.
- Repeating a confirmed connection does not duplicate the note.
- The game save never changes archive records, collection, credits, receipts, or machine transaction state.

### M3 — First playable thread: Uno-Misaki Tunnel

**Goal:** Prove the loop against real archive material.

Sources:
- `photo-251` — named tunnel portal.
- `photo-206` — illuminated tunnel interior.
- `daily-2026-07-25` — dated field diary.
- `sound-12` — bicycle-bell recording.
- `tunnel` — audiovisual work.

Connections:
1. Portal + interior = two views of the same named tunnel.
2. Diary + sound recording + audiovisual work = a field visit connected to its recording and later creative treatment.

Tasks:
- Add a route from Cabinet Forecourt to an in-CRT Thread Table.
- Open all five sources using the existing archive viewer.
- Present two distinct connection actions with precise prerequisites.
- Show the evidence status and confirmation state in the CRT.
- Write discoveries into the Field Notebook with endpoint IDs and truth-layer labels.
- Explain what the relationship establishes and what it does not establish.

Acceptance:
- The player can inspect all five records without any gameplay prerequisite.
- Both connections are only confirmable after all endpoints have been viewed.
- Each confirmation creates one durable source-linked discovery.
- The player can return to the cabinet and resume the same state.
- The interface does not create a separate game page or change original archive records.

### M4 — Reusable connection browser

**Goal:** Remove one-off quest logic from the long-term game.

Tasks:
- Build a reusable archive thread renderer from authored graph data.
- Let players browse outgoing and incoming relationships from any viewed record.
- Show connection type, evidence strength, provenance, and unresolved questions.
- Use readable, responsive cards/list rows rather than a tiny network diagram alone.
- Support multi-node relationships and distinguish reciprocal edges from one-way editorial links.

Acceptance:
- One implementation can render multiple threads without hardcoded scene IDs.
- Relationship labels and endpoints are read from data.
- Mobile, standard CRT, and wide CRT layouts remain legible.

### M5 — Player-authored hypotheses and reversible linking

**Goal:** Make comparison an actual player decision.

Tasks:
- Allow the player to select two or more viewed records and propose a relationship type.
- Compare the proposal with curated relationships without pretending that every inference has one right answer.
- Distinguish confirmed source-backed edges, player hypotheses, rejected/unsupported claims, and unresolved edges.
- Let players revise or annotate their own hypotheses without rewriting archive metadata.
- Record why a hypothesis was accepted, qualified, or left open.

Acceptance:
- Players can construct and revise their own evidence chains.
- Personal hypotheses never appear as canonical archive facts.
- There is no arbitrary penalty for an uncertain but clearly labelled interpretation.

### M6 — Cross-domain threads

**Goal:** Use the archive's full potential.

Build investigations that intentionally cross:
- photographs ↔ locations ↔ visit dates;
- photographs ↔ diary passages ↔ documents;
- field recordings ↔ visit context ↔ audiovisual works;
- people ↔ credited roles ↔ collaborative works;
- repeated locations ↔ separate dates ↔ changing views;
- companion accounts ↔ shared places but distinct visits.

Acceptance:
- At least three distinct thread patterns exist.
- Each thread uses real source material and contains a meaningful inference.
- No thread requires players to grind through unrelated records.

### M7 — Narrative and machine response

**Goal:** Make the cabinet feel perceptive without turning it into an unreliable narrator.

Tasks:
- Add sparse machine responses triggered by meaningful connections, not every click.
- Preserve a clear documentary/interpretive/fictional boundary.
- Use recurring motifs, omissions, and contradictions as atmosphere only where source material supports them.
- Allow a connection to change the player's understanding of an earlier record.
- Avoid fake characters, invented diary extracts, or false attribution.

Acceptance:
- Every machine response is clearly authored fiction.
- No machine response introduces a documentary claim.
- The tone is restrained, strange, and consistent with JIHANKI's existing archive aesthetic.

### M8 — UX, accessibility, and playtesting

**Goal:** Make the new loop understandable and comfortable to use.

Tasks:
- Fix microscopic technical labels, durations, metadata, and tags.
- Preserve standard/wide display preference across reloads.
- Ensure visible focus, useful accessible names, keyboard traversal, and screen-reader status feedback.
- Test at desktop, narrow desktop, and mobile viewport sizes.
- Test reduced motion and muted audio. Sound must never be a required clue.
- Run an unfamiliar-player test: observe where the player misunderstands the archive graph or cannot tell what an action will do.

Acceptance:
- No clipped or microscopic primary gameplay text.
- Every interactive action is keyboard accessible.
- The player understands why a connection is available and what changed after confirming it.
- First-time players can complete the first thread without agent explanation.

### M9 — Release gate

**Goal:** Verify the exact branch head before treating the rescue as complete.

Required checks:
- `npm test` (or the repository's canonical test command).
- `npm run validate:game` (or current canonical validation command).
- active-host integration tests, not only legacy module tests.
- save migration and export/import tests.
- archive relationship integrity checks.
- browser smoke test of the real `index.html` cabinet.
- accessibility and responsive checks.
- exact branch-head SHA recorded here and in the rescue roadmap.

No merge or deployment is implied by passing this gate.

## First implementation batch — M2 / M3

The first batch should deliver:
- `archiveConnections` as small authored definitions that reference canonical IDs and relationship kinds;
- engine support for viewed records and confirmed connections;
- backward-compatible save defaults;
- an in-CRT Uno-Misaki Thread Table;
- Field Notebook notes that describe what each connection means and what it does not prove;
- tests for prerequisites, idempotency, persistence, and source ID preservation.

This first batch is intentionally curated. It does **not** claim to be the final free-form graph builder. M4 and M5 generalise the graph browser and add player-authored hypotheses only after this core loop has been tested.

## Progress ledger

| Milestone | Status | Evidence |
| --- | --- | --- |
| M0 — branch protection | Baseline inspected | Active branch: `game-design`; no writes to `main` |
| M1 — archive graph | Baseline inspected | Existing curated edges include Uno-Misaki photo, diary, work, and recording links |
| M2 — connection engine | In progress | Implement and test before marking complete |
| M3 — Uno-Misaki thread | In progress | In-CRT first playable slice |
| M4–M9 | Not started | Start only after prior acceptance gates pass |

## Change log

- 2026-12-03 — Established archive-driven direction, the Uno-Misaki first thread, and milestone gates. Update this file after each verified implementation batch.


## Visual integration — preserve the original cabinet

The Figma frames are concept references only. Their geometry, coordinate measurements, ticket artwork, fixed screen partitions, colours and speculative physical controls are not production requirements. See [FIGMA_GAMEPLAY_CONCEPT_NOTES.md](./FIGMA_GAMEPLAY_CONCEPT_NOTES.md) for the permitted gameplay ideas and explicit exclusions.

Production layout ownership stays with the original cabinet files:

- `assets/jihanki_main.png` — cabinet artwork.
- `css/machine-shell.css` — the original eight dark archive bays and physical cabinet controls.
- `css/machine-screen.css` and `css/modular-style.css` — the original CRT frame and content scaling.
- `css/game-action-buttons.css` — the separate round game-action hit areas.
- `js/machine-layout.js` — responsive scaling of the existing 904 × 1656 cabinet canvas.
- `index.html` — existing controls and archive navigation.

Keep the eight rectangular category bays exactly as the original plain black slots with centred labels. Do not add ticket cards, B1–B8 badges, barcodes, mint outlines, mock contents, or alternate selector circles. Keep the eight round controls separate and reveal their game-action bank only during active gameplay. Keep the original CRT size and position; game content must adapt to it rather than resize the CRT to a concept-board measurement.

COIN, HOME and MEMORY / PICK UP keep their current behaviour. Do not add speculative refund, archive-access, physical-audio, lever, service-lock or other controls from the Figma frames. If a concept conflicts with the established cabinet, discard the concept rather than modifying the cabinet.