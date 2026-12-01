# JIHANKI — Cabinet Forecourt QA Audit

**Date:** 1 December 2026  
**Role:** QA Engineer  
**Target branch:** docs/art-game-direction-and-milestones  
**Decision:** NOT READY FOR GAMEPLAY ACCEPTANCE — the Cabinet Forecourt runtime is not present in the inspected branch.

## 1. Executive result

The existing archive application has a passing repository-integrity baseline. The QA contribution adds an isolated Node.js regression suite for the current cabinet transaction model, browser-local collection behaviour and the optional Satyam 1 archive trace.

The requested playable slice cannot yet be accepted or playtested. The inspected branch contains the design and agent-delegation package, but does not contain game scenes, game objects, quest definitions, a game-state runtime, a game save manager or game-specific input/rendering modules. The existing website remains an interactive archive, not yet a playable Cabinet Forecourt game.

No runtime, canonical archive record, source media, CSS, service-worker shell list or application entry point was changed by this QA contribution.

## 2. Scope, branch and inspection limits

The audit read the eight required game-design documents and inspected the repository tree, current application entry point, JavaScript module inventory, structured archive/document models, media manifest, CSS hierarchy, service worker, validation scripts and GitHub Actions workflow.

At the start of the audit, the named branch pointed to 94e3dfd (17 commits ahead of main and zero behind). The QA additions were committed only to the named feature branch. At the latest branch check (PR head `b65849a4`), the branch was 30 commits ahead of `main` and zero behind. The associated pull request #18 remained open and draft; it was not merged. No deployment was initiated.

**Working-tree limitation:** repository inspection was performed against the remote GitHub branch. The connector does not expose a local clone's uncommitted or untracked files, so local working-tree cleanliness and local stashes cannot be certified. No claim is made that a developer's local checkout is clean.

The original branch tree contained 435 files, including 26 JavaScript modules, 12 CSS files, seven validation/build scripts and 341 media files (559,398,568 bytes in total). The latest tree after the QA test additions contained 440 files, before these two QA documents were added. Binary media were audited through the repository tree, README context and committed manifest; every binary was not individually opened or listened to in this QA pass.

## 3. Architecture audit

### Existing application foundations

- The current site is a single-page browser application rooted at index.html. It uses plain JavaScript modules that register APIs on window; there is no package manifest or existing browser-test framework.
- The physical cabinet, CRT, selectors and interaction shell are implemented in js/machine.js and the CSS shell/screen styles.
- js/interaction-model.js is a focused state machine for existing archive views, overlays, credits and purchase transactions. It is not a game-world state engine and should remain separate.
- data/archive.js owns stable catalogue IDs. data/documents.json owns long-form content, claims, citations, testimony and other structured documents. New game scenes should reference archive IDs rather than copy archive records.
- js/relationships.js provides typed record connections; js/geography.js and js/map.js provide geographic/archive map structure; js/temporal.js supports chronology; js/museum.js records a visitor-local trail and collection context.
- js/collection.js manages the browser-local saved-record collection and collectible objects. js/receipts.js creates machine receipts. js/events.js maintains a bounded local event journal.
- js/audio.js already provides ambient machine audio, mute persistence and foreground-media suppression. A parallel sound-design handoff now exists in `data/game-soundscape.json` and `docs/CABINET_FORECOURT_SOUND_DESIGN.md`; it references the shared audio API and existing archive sound records, but remains declarative and is not wired to a game scene or event runtime.
- The handoff's cue keys and source IDs are checked by `tests/soundscape-handoff.test.mjs`, but this is not a full JSON Schema validator. `JIHANKI_AUDIO.toggleMute()` mutes the persistent loop and prevents newly requested cues; one-shot `Audio` instances created by `eventCue()` are not retained for immediate cancellation. The sound handoff documents this limitation, so an integrated runtime must account for the short one-shot tail or request a core audio-owner change.
- js/personality.js, js/quiet-signals.js, js/field-impressions.js and js/memory-traces.js already provide limited responses or archive traces.
- sw.js currently uses the jihanki-shell-v59 and jihanki-runtime-v59 cache namespaces. New scripts or assets will need to be added to the shell list and the cache version will need an integration-owner decision.
- scripts/validate-archive.mjs checks archive records, relationships, local asset references, structured documents, markdown links and media manifest integrity. scripts/validate-interface.mjs checks interface hierarchy, established cabinet/CRT geometry, local stylesheet references and shell cache membership.

### Game architecture not yet found

The inspected tree has no game-specific scene/world definitions, game-object schema, quest schema, deterministic condition evaluator, game-state store, versioned game-save/migration module, game input controller, game renderer or Cabinet Forecourt scene. No schema validator or fixture set exists for those game data types.

The existing collection, receipts, event journal and interaction model solve separate archive-machine responsibilities. Treating any one of them as the universal game save or progression engine would create the coupling the Design Bible explicitly warns against.

### Runtime integration points to preserve

1. Keep archive record IDs canonical; scene/object/quest data should refer to them.
2. Keep game state separate from purchase credits and cabinet transaction state.
3. Preserve current selectors, search, chronology, Memory Map, collection, receipts, maintenance and Sound Lab.
4. Add new script and stylesheet paths to the service-worker shell deliberately; do not silently serve a stale runtime to returning visitors.
5. Keep documentary, interpretive and fictional content distinct. The existing source records remain unchanged.

## 4. Existing baseline and automated QA additions

### Existing repository CI

The latest confirmed archive-integrity workflow completed successfully. Its job ran:

- JavaScript syntax checks over the existing application, service worker and scripts;
- interface hierarchy and cabinet/CRT geometry validation;
- archive, relationship, document and local-asset validation;
- media-manifest verification.

The repository's existing validator suite therefore passes at the inspected baseline. These checks do not exercise the future game runtime.

### Added QA suite

The QA contribution adds a no-dependency Node.js test command: node --test tests/*.test.mjs. It runs in a separate GitHub Actions workflow on Node.js 22.

| Test file | Coverage |
| --- | --- |
| tests/interaction-model.test.mjs | Initial state; rejected transitions; view and overlay navigation; service return; credit cap; purchase prerequisites; pending transactions; abort/recovery/refund; home navigation during a pending transaction; receipt-code matching. |
| tests/collection-storage.test.mjs | Collection persistence across module reload; stable archive IDs; distinct receipt objects; idempotent field impressions; malformed import rejection; memory fallback when storage is denied; clear/reset. |
| tests/satyam-trace-source.test.mjs | Three canonical source IDs; source-document provenance; correct Satyam 1 versus Satyam No. 7 distinction; real source media paths; typed relationship edges; optional trace completion only after all three records are encountered. |
| tests/soundscape-handoff.test.mjs | Soundscape handoff schema/activation metadata; stable sound-source IDs and manifest paths; shared audio API/profile/cue-key compatibility; mute prevents new cue instances; one-shot sequence behavior. |
| tests/helpers/browser-harness.mjs | Isolated VM harness and controllable localStorage test double. |

**Latest confirmed QA result:** workflow run 46652051399, “JIHANKI QA baseline tests”, completed successfully: 18 tests, 18 passed, zero failed, zero skipped. Runtime was approximately 130 ms on Node.js 22.23.5.

The initial test attempt found a QA assertion using the wrong field name for the Satyam chapter provenance. The document schema uses sourceProvenance. The assertion was corrected and the final run passed; no source-document or production runtime changes were required.

These tests are regression coverage for the existing archive-machine systems. They are not game-engine acceptance tests.

## 5. Satyam 1 source verification — optional archive integration only

The existing Satyam trace was checked against its actual structured archive material before being included in the regression suite.

- photo-127 is the earlier ridge/lookout photograph of the Satyam 1 site.
- daily-2026-08-03 is the source-derived chapter “Machines / Memory / The Hidden History — 3 August 2026”.
- photo-173 is the present-day clearing at the Satyam 1 site.
- The chapter's preserved visit section includes both image references and the Koba-san visit account.
- The authored links connect the two photographs with the 3 August visit chapter in the relevant directions.
- The chapter explicitly distinguishes Satyam 1 from Satyam No. 7. The latter is identified as the separate planned / near-completed sarin-production facility; photo-173 is not presented as that plant.

The source test verifies stable IDs, relationship edges, the structured source chapter and media-manifest paths. It does not make Satyam 1 the Cabinet Forecourt discovery. The trace remains an optional archive integration test only.

**Editorial integration note:** js/memory-traces.js creates an authored memory-trace field pass, but the definition does not currently carry an explicit truthLayer field. Before reusing its text as a game artifact, the content owner should label the authored interpretation as interpretive and retain the documentary source references separately.

## 6. Findings and risks

### Blocker — Cabinet Forecourt is not implemented in this branch

No playable scene or game runtime is present. Consequently, none of the ten requested vertical-slice acceptance points can currently be tested end to end: cabinet start environment, inspectable game hotspots, space transition, game collectible, multi-condition discovery, notebook/field response, versioned game save, game ambient sound and mute, keyboard/touch movement, or reliable return to cabinet.

Existing cabinet interactions, receipts, collection and ambient audio are not substitutes for those game behaviours. The separate sound-design handoff is not runtime integration: its `game.*` event names remain explicitly marked as proposed and awaiting alignment with the systems engineer.

### High — no independent game save contract

Existing data is stored by separate modules and keys. The archive collection and receipts have their own formats, but there is no versioned top-level game save with migrations, corrupt-save recovery, import/export, reset confirmation and explicit game-state ownership. Do not reuse the collection payload as a whole-game save.

### Medium — current collection import drops memory-trace subtype metadata

The existing collection importer preserves the kind/sourceIds fields only when an imported object has kind equal to field-impression. A field pass created with kind equal to memory-trace therefore loses its explicit subtype and sourceIds during import. This is a current archive-collection compatibility issue to review before relying on collection export/import for trace portability. It is not fixed in this QA-only change.

### Medium — pull-request path filter omits media and assets

The existing archive workflow's push path filter includes assets/** and media/**, but its pull_request path filter does not. A PR that changes only media or assets may therefore not trigger the same integrity checks. The workflow should be aligned by the integration owner.

### Medium — no browser/device end-to-end coverage

The repository has static validators and now has Node VM regression tests, but no Playwright/WebDriver setup and no browser automation for actual focus, touch, responsive layout, audio permissions, reduced motion or screen-reader interaction. Those require a built scene and browser/device session.

### Low — stale research README reference

The root README references documents/research/README.md, but the inspected tree contains no documents/ directory. The canonical structured research content is currently under data/documents.json. Update or remove the stale reference when the documentation owner reviews the README.

### Environment limitation — local uncommitted work is unknown

The remote branch and history were inspected, but no local checkout was available. Local uncommitted files, stashes and locally configured deployment state remain unverified.

## 7. Cabinet Forecourt acceptance matrix

| Requirement | Current result | Evidence / next test |
| --- | --- | --- |
| Recognizable cabinet/forecourt game start | BLOCKED | No game scene or entry route. |
| Inspectable game elements | BLOCKED | No game hotspot/inspection model. |
| Transition into a second internal/adjacent space | BLOCKED | No scene graph or transition runtime. |
| One collectible game object | BLOCKED | Existing archive collectibles are not game inventory objects. |
| Optional discovery with two or three deterministic conditions | BLOCKED | No game condition evaluator or quest schema. |
| Receipt, notebook or field-impression response | PARTIAL / NOT GAME-VERIFIED | Existing archive receipts and field passes exist; no game event is wired to them. |
| Browser-local versioned game save and recovery | BLOCKED | Existing archive persistence is fragmented; no game save schema/migrations. |
| Ambient game sound with mute option | PARTIAL / NOT GAME-VERIFIED | A declarative soundscape handoff references existing ambient/audio APIs and source records; no scene runtime consumes it and game event wiring remains proposed. |
| Keyboard and touch controls | BLOCKED | No game movement/focus controller to exercise. |
| Reliable return to cabinet | BLOCKED | Existing archive HOME/back paths are not a game scene-return test. |
| Existing archive search, map, chronology, collection, receipts and maintenance regressions | STATIC BASELINE PASSED | Existing interface/archive validators pass; browser-level interaction regression remains untested. |
| Screenshot or playable demonstration | NOT AVAILABLE | There is no Cabinet Forecourt scene to capture. |

## 8. Required next QA gate

When the runtime owner supplies the first integrated vertical slice, QA should not sign off until:

1. Scene, object and quest data validate against the agreed schemas.
2. Condition evaluation is deterministic and covers missing, false, satisfied and malformed inputs.
3. Save/load tests cover new saves, reload, migration, corrupt data, partial writes, storage denial, export/import and reset.
4. Scene entry, exit and return work from every supported input path and after reload.
5. The collectible uses a stable game-object ID and does not duplicate its canonical archive record.
6. Optional discovery requires its authored two or three conditions and can be skipped without blocking core access.
7. Keyboard, touch, visible focus, screen-reader labels and reduced-motion settings are verified on real browsers.
8. Audio begins only after an allowed user gesture, mute is clear and persistent, and no clue is sound-only.
9. Existing archive views remain accessible and their search/map/chronology/collection/receipt/maintenance paths still work.
10. A first-time visitor can explore for 5–10 minutes, understand that the cabinet is the world and return without verbal explanation.

## 9. Changed files and ownership boundary

QA-only additions on the target branch:

- .github/workflows/qa-baseline.yml
- tests/helpers/browser-harness.mjs
- tests/interaction-model.test.mjs
- tests/collection-storage.test.mjs
- tests/satyam-trace-source.test.mjs
- tests/soundscape-handoff.test.mjs
- docs/CABINET_FORECOURT_QA_REPORT.md
- docs/CABINET_FORECOURT_PLAYTEST_GUIDE.md

No changes were made to game runtime, existing JS modules, archive records, structured source documents, source media, CSS, index.html, sw.js or the original archive-validation workflow. The QA work does not merge or deploy the branch.

