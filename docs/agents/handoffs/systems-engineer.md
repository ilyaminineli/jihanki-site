# Systems Engineer — Persistent Handoff

**Task:** JH-SYS-001 — Systems canonical handoff refresh  
**Role:** Systems Engineer  
**Status:** **SOURCE REVIEW COMPLETE — HANDOFF REFRESHED; AUTOMATED / BROWSER ACCEPTANCE NOT RUN BY THIS ROLE**  
**Repository:** `ilyaminineli/jihanki-site`  
**Locked branch:** `game-design`  
**Inspected base HEAD:** `8c3dabad01f7f0fad075491866eb590fe3d9054f`  
**Inspected commit:** `design: align scene orientation with machine HOME lifecycle` (1 December 2026, 19:46 UTC)  
**Work Board scope:** update this handoff only; Systems runtime/schema/test changes require a separately registered task.

## 1. Scope, ownership and authority

The current Work Board assigns JH-SYS-001 to this file only: `docs/agents/handoffs/systems-engineer.md`. It asks for the active engine API, state, save/recovery, tests and exact source revisions. JH-SYS-002 (Field Impression state/API support) remains **blocked** on JH-OWN-001 and the Game Designer's approved scope recommendation.

The source review follows the owner-selected single-application architecture in `docs/project/JIHANKI_MACHINE_INTEGRATION_CONTRACT.md`: `index.html` is the only player-facing application, the original cabinet remains present, and game scenes are rendered in its existing `#screen-content` CRT. Game logic, state, schemas, data and tests are internal modules, not another application.

**Do not create, load or restore a standalone game shell, playable `game.html`, iframe, separate launch route or parallel machine state system.** The legacy `js/game/app.mjs`, `js/game/core.mjs`, `js/game/save.mjs` and `js/game/entry.mjs` path is not the canonical application route.

### Owner-correction review

Reviewed the owner-correction index and the full [JH-UI-001 — Machine Mode, HOME Lifecycle and CRT Integration](../../implementation/owner-correction-briefs/JH-UI-001_MACHINE_MODE_CRT_AND_CONTROL_INTEGRATION.md).

Systems relevance:

- **JH-UI-001-C1 — HOME lifecycle:** Systems owns the game-state/save contract; the machine-level exit itself belongs to the Web host and existing machine transition API. The engine save must survive leaving and re-entering game mode. Do not repurpose `engine.returnToStart()` as physical HOME.
- **JH-UI-001-C4 — compact CRT / existing machine windows:** keep engine scene, inventory, quest and notebook state separate from machine view/dialog state. Opening or closing an existing machine window must not mutate or reset game progress.
- **JH-UI-001-C5 — integrated acceptance:** still an integration/QA gate, not something the Systems unit suite can sign off.

The current owner brief records C1 as **IN_PROGRESS** (host change and assertions committed, browser/device acceptance pending), C2 and C3 as **IN_PROGRESS**, C4 as **OPEN**, and C5 as **BLOCKED**. No correction is marked solved by this handoff.

## 2. Current runtime layout and load order

The canonical application loads the Systems scripts in this order before the Web host module:

1. `js/game-conditions.js`
2. `js/game-state.js`
3. `js/game-save.js`
4. `js/game-engine.js`
5. `js/game/cabinet-host.mjs` (module; Web-owned)

The host fetches `data/game/world.json` and constructs the engine with:

```js
window.JIHANKI_GAME_ENGINE.create({
  world,
  objects: world.objects,
  quests: world.quests
});
```

The composite `data/game/world.json` is the active content definition. Do not substitute the historical flat-file paths from the first-round prompt for the current repository layout.

### Systems-owned source files

| Path | Responsibility | Inspected blob SHA |
| --- | --- | --- |
| `js/game-conditions.js` | Deterministic condition evaluation and condition reference validation | `c454a510acb7ea14fca5321904d8bb34c5e3944b` |
| `js/game-state.js` | Initial state, truth layers, bounded events/notebook, state validation | `9f55a17bc77773ec4335c78058c6d0ed67beae69` |
| `js/game-save.js` | Versioned game-only storage, migration, backup/recovery, import/export/reset | `adba768adfedcbcb427e13a3fb4e5467fcc967d6` |
| `js/game-engine.js` | Public engine API, action dispatch, scene/object/quest progression and subscriptions | `212ad896940e38cb334676ff1744fcd85b8f8c7d` |

Schemas under `schemas/`:

- `schemas/game-world.schema.json`
- `schemas/game-objects.schema.json`
- `schemas/game-quest.schema.json`
- `schemas/game-save.schema.json`

The schema and runtime contract use version 1. Keep stable scene, hotspot, object, quest and archive IDs. Conditions are data-authored and deterministic; they do not execute JavaScript from JSON.

## 3. Public engine API

The browser global is `window.JIHANKI_GAME_ENGINE` (API version 1). The factory is:

```js
const engine = window.JIHANKI_GAME_ENGINE.create({
  world,
  objects: world.objects,
  quests: world.quests
});
```

The engine instance currently exposes:

| Method | Contract |
| --- | --- |
| `getSnapshot()` | Returns a detached snapshot of game state, current scene, derived machine-display data, inventory, quest summaries and persistence availability/read-only status. |
| `subscribe(listener)` | Receives a new snapshot and event after accepted state changes; returns an unsubscribe function. Listener errors do not interrupt state progression. |
| `enterScene(sceneId)` | Enters a scene only when it is a declared current-scene exit. |
| `returnToStart()` | Returns to the world's configured starting scene without clearing progress. This is an in-world scene return, **not** physical machine HOME. |
| `inspect(hotspotId)` | Inspects a hotspot in the current scene. |
| `collect(objectId)` | Collects an object available in the current scene; repeat collection is idempotent. |
| `useObject(objectId, targetId)` | Validates inventory ownership and the object's allowed target before recording use. |
| `performAction(actionId)` | Dispatches the authored action for a current-scene hotspot. |
| `recordImpression(value)` | Records a bounded interpretive visitor note in the game-local notebook. See §7. |
| `save()` | Persists the current game state unless the save is read-only or storage is unavailable. |
| `exportSave()` | Produces a versioned game-save envelope. A preserved future-version save is exported without overwriting it. |
| `importSave(data)` | Validates format, schema, world identity and state before persisting imported state. |
| `reset()` | Resets only the game engine save namespace. |

State-changing results use `accepted`, `reason` and `snapshot`, with optional `result` details. Do not make the engine responsible for DOM rendering, focus, machine navigation, audio playback or archive transactions.

### Supported action and condition vocabulary

The engine validates the authored action vocabulary: `inspect`, `enter`, `listen`, `operate`, `wait`, `collect`, `use`, `compare`, `archive-record` and `action`.

The condition evaluator supports: `scene-visited`, `hotspot-inspected` / `spot-inspected`, `object-collected`, `object-used`, `action-performed`, `sound-heard`, `archive-record-viewed` and `flag-set`. Unknown condition types and invalid references are rejected rather than executed.

## 4. State model and truth layers

State version: **1**. The active model includes:

- `worldId`, `currentSceneId`, `visitedSceneIds`;
- `inventoryObjectIds`;
- `inspectedHotspotIds`, `heardHotspotIds`, `usedObjectTargets`, `performedActionIds`;
- `viewedArchiveRecordIds`;
- boolean `flags`;
- per-quest progress, completed stages, reward state and completion timestamp;
- `notebookEntries`, bounded `eventLog`;
- `settings.reducedMotion`;
- creation/save timestamps.

Truth layers are exactly `documentary`, `interpretive` and `fictional`. Archive records are referenced by stable ID; game inventory and fictional discoveries do not copy or mutate canonical archive records.

Limits enforced by the state helper include:

- notebook: at most 100 entries;
- event log: at most 100 entries;
- notebook text: at most 500 characters per entry;
- boolean-only game flags;
- unique, non-empty identifiers in state ID arrays;
- scene, hotspot, object and quest references validated against the active world definition.

The machine's audio mute preference is intentionally not a game setting. The existing `window.JIHANKI_AUDIO` / `js/audio.js` subsystem remains the only sound and mute owner.

## 5. Save, migration and recovery contract

The save format is `jihanki-game-engine-save`, schema version 1. The active keys are:

| Key | Purpose |
| --- | --- |
| `jihanki.game-engine.save.v1` | Primary game state |
| `jihanki.game-engine.backup.v1` | Previous valid primary snapshot |
| `jihanki.game-engine.recovery.v1` | Preserved raw data and reason when a save cannot be accepted/replaced |

Important behaviours verified by source inspection and represented in Systems-owned tests:

- The save envelope includes format, schema version, world ID, export timestamp and state.
- Import rejects malformed JSON/shape, unsupported versions, unknown formats, world mismatches and invalid state without replacing the current valid game state.
- Version 0 data is migrated into version 1 defaults while preserving valid scene/progression fields.
- Before a valid primary is replaced, the prior valid primary is copied to the backup key.
- Corrupt/invalid primary data is preserved in recovery before a valid backup is considered.
- A future-version primary or backup is preserved and opens the engine in read-only mode; the engine does not silently overwrite it.
- Objects declared `persistent: false` may exist for the current session but are omitted from persisted/exported inventory.
- If browser storage is unavailable, the engine falls back to volatile in-memory storage and exposes `persistence.available === false`. This is not durable persistence.
- Reset removes only the three `jihanki.game-engine.*.v1` keys; it does not clear archive collection, receipt, credit, machine or audio keys.

Never use `localStorage.clear()` to reset game progress. Never reuse archive storage keys for game state.

## 6. Machine-host integration and HOME boundary

The engine is mounted inside the original cabinet by the Web-owned `js/game/cabinet-host.mjs`. Its snapshot describes the current scene as a game-mode CRT display (`hostApplication: "jihanki"`, `surface: "crt"`, `mode: "game"`).

The latest host implementation routes physical HOME and the active-scene Escape action through the existing machine-owned:

```js
window.JIHANKI_MACHINE.exitGameMode()
```

On an accepted exit, the machine's original home renderer resumes. The engine is not reset; its game save and progression remain available for contextual re-entry via PHOTO → canonical `photo-02` → FOLLOW RETURN TRACE. The host preserves the distinct BACK TO TRACE return after opening an archive category/record while game mode remains active. Pending-transaction and maintenance guards remain machine-owned.

**Systems rule:** do not change `returnToStart()` to implement application HOME. It retains its meaning as a local return to `world.startingSceneId`; physical HOME is a machine-level mode exit implemented by the host/machine controller. The new owner correction JH-UI-001-C1 supersedes older paragraphs in historical integration material that say otherwise.

The engine must remain independent from the machine's purchase/receipt/credit/stock state. Game pickup and game rewards are game-owned state transitions, not archive purchases.

## 7. Field Impression — implemented source, scope decision still open

The previous placeholder and older integration/QA text say visitor-written Field Impressions are unavailable. That statement no longer matches the active source at the inspected HEAD:

- `js/game-engine.js` exposes `recordImpression(value)`.
- Input is trimmed; blank values are rejected; values longer than 500 characters are rejected.
- A successful entry uses `kind: "visitor-impression"`, `truthLayer: "interpretive"` and an empty `sourceRecordIds` array.
- The active Web host renders `LEAVE A FIELD IMPRESSION` in the Field Notebook and submits through this engine method.
- The entry is game-save-only. It is not written to canonical Notes, archive records, archive Collection, receipts, credits or stock.
- The host distinguishes durable browser storage from session-only fallback and disables new writes for a newer-version read-only save.

This is **implemented in inspected source**; it is not a claim of owner acceptance or browser verification. JH-OWN-001 remains blocked in the Work Board, and the Game Designer handoff explicitly says the project owner must decide whether the feature belongs in this vertical slice or is formally deferred. If retained, it must remain an optional interpretive notebook affordance and must never become a Three Marks condition or a documentary archive claim.

**Cross-role reconciliation required:** the Work Board JH-SYS-002 description and Feature Registry JH-FTR-018 row still state that no active host/API route exists. Those tracking files are Integration Coordinator-owned and were not edited. QA report/playtest text also contains older unavailable wording and is QA-owned. Reconcile only after the owner decision; do not duplicate a correction tracker or unilaterally change another role's files.

## 8. Feature and current task mapping

| Feature ID | Systems contribution / evidence | Current qualification |
| --- | --- | --- |
| JH-FTR-013 — Three Marks | Deterministic three-condition quest evaluation, progress stages and idempotent reward handling in the engine/world contract. | Engine/world automation is present; actual visitor/browser loop still needs integrated verification. `sound-heard` records selection of Listen, not proof that the visitor audibly heard sound. |
| JH-FTR-014 — game-local save | Versioned primary/backup/recovery save, import/export, migration and isolated reset. | Automated test source exists; browser storage/quota/offline behaviour remains outside this handoff's verification. |
| JH-FTR-018 — Field Impression | Bounded interpretive-note API, state validation and game-save persistence are present in active source. | Implementation exists; project-owner implement/defer decision and QA/browser acceptance remain unresolved. |

Current task:
- **JH-SYS-001:** refresh this canonical handoff. Scope complete after this contribution is committed.
- **JH-SYS-002:** do not start a new runtime/API implementation while its dependency JH-OWN-001 is blocked. The API and host form already exist in source; the outstanding work is decision/status reconciliation and verification, not inventing a second API.

## 9. Systems-owned tests and verification boundary

Systems-owned suites:

- `tests/game-engine-core.test.mjs` — engine API, definition/schema validation, scene transitions, inspection, collection, object use, ordered quest progression, subscriptions, detached snapshots, invalid definitions/actions, Field Impression validation/isolation and bounded notebook IDs.
- `tests/game-engine-save.test.mjs` — persistence across engine instances, export/import, backup recovery, version migration, future-version read-only handling, save namespace isolation, volatile storage, non-persistent objects and machine-scene return persistence.

The current files were source-inspected at:

- `tests/game-engine-core.test.mjs`: `95a1f7e1ebd1e242b199ce8ed8f3096e82c3fcbe`
- `tests/game-engine-save.test.mjs`: `80378333ed2851090e9fb1369ee50b509576ef9b`

**Tests executed by this Systems session:** none. The available environment did not contain a local repository checkout, so no local `git status`, Node test command or local validator run was possible. The remote combined-status query returned no status entries for inspected commit `5488d869dfc4f49c1e05788f5860d957f2ebd55d`; the available workflow-run lookup returned no PR-triggered runs for that commit. Those empty results are not a passing CI claim. The QA handoff records a historical 87/87 baseline at `9a44601dbe87ef79fdb131be41d7e90dd236ff04`, but that predates later host/icon/UI updates and is not evidence for the latest head.

No real-browser, device, screen-reader, audio audition, offline storage, quota/recovery or unfamiliar-player test was performed by Systems in this session. Automated tests are not proof of host/UI acceptance.

## 10. Current source snapshot and changes in this handoff

**Shared remote branch:** `game-design`  
**Base HEAD inspected for this handoff:** `8c3dabad01f7f0fad075491866eb590fe3d9054f`  
**Commit:** `design: align scene orientation with machine HOME lifecycle`  
**Changed paths by this Systems task:** `docs/agents/handoffs/systems-engineer.md` only.
**Handoff content commit:** `04403c1d32a06efd06f3b6e62a89abfe8673b18f` (this is the commit that replaced the placeholder with the refreshed handoff).  
**Systems engine/schema/test paths changed by this handoff:** none.  
**Other roles' paths changed by this handoff:** none.

The latest preceding shared changes reviewed include:
- Web host HOME/ESCAPE machine-exit change and regression assertions;
- Web pictogram, game-control and CRT token updates;
- refreshed Game Designer, Web Developer, QA and Sound Designer handoffs;
- the Game Designer's `8c3dabad` correction of both authored scene-orientation strings to match physical HOME exiting to ordinary JIHANKI home.

The Work Board, Feature Registry, owner-correction ledger, QA-owned documents, Web-owned host/styles and Game Designer-owned content were not edited by this Systems contribution.

## 11. Outstanding dependencies and next owners

1. **Integration Coordinator:** reconcile JH-SYS-002 / JH-FTR-018 and the Work Board/Feature Registry with the live Field Impression API/form; keep the owner decision pending until JH-OWN-001 is explicit.
2. **Project owner:** decide whether Field Impression remains in the vertical slice or is formally deferred. Existing code does not decide product scope.
3. **QA Engineer:** run `node --test tests/*.test.mjs` and the repository validators on a current, exact branch HEAD; reconcile outdated Field Impression assertions/docs as assigned; separately complete integrated browser/device acceptance.
4. **Web Developer:** continue JH-UI-001-C4 and browser/device evidence for C1–C3; preserve the machine-owned exit, existing windows, focus/return context and shared machine audio.
5. **Game Designer:** scene orientation text was corrected in commit `8c3dabad01f7f0fad075491866eb590fe3d9054f`; retain stable scene/hotspot IDs and keep Field Impression optional if approved.
6. **Systems Engineer:** no engine change is presently registered. Continue only against a new/updated Systems task; do not edit designer-owned `data/game/world.json`, Web-owned host code, QA-owned tests or coordinator-owned board/registry under JH-SYS-001.

## 12. Continuation guardrails

- Preserve the one-cabinet / one-application machine architecture.
- Keep game save and quest state isolated from archive credits, receipts, stock, collection, machine transitions and audio preferences.
- Do not add a second engine, duplicate Field Impression API, duplicate audio owner or new machine-level state machine.
- Do not treat `returnToStart()` as physical HOME.
- Do not mark owner-correction items solved from source presence or unit tests alone.
- Do not claim tests, CI, browser/device acceptance, clean working tree or a push that was not actually observed.
- Work only on `game-design`; re-fetch its latest HEAD before each further branch update; never force-push, reset, merge or deploy without the project owner's approval.
