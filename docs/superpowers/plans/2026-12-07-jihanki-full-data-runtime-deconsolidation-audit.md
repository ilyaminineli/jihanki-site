# JIHANKI — Full Data and Runtime Deconsolidation Audit

**Date:** 7 December 2026  
**Repository:** `ilyaminineli/jihanki-site`  
**Branch:** `game-design` only  
**Inspection / exact-head CI snapshot:** `cbbd068cdda4b82933b897c057e96d2594f274cf`  
**Status:** Current-state audit and bounded catalogue-access pilot; **M13 is not accepted**.  
**Purpose:** Establish the actual ownership and dependency map before wider runtime extraction.

## 1. Executive findings

JIHANKI is no longer at the monolithic-catalogue baseline described by earlier plans. The working branch already contains a completed structural split of the original catalogue into nine canonical collection modules. An immutable pre-migration fixture, a per-record migration ledger and a field-for-field parity test preserve the original 383-record data set. `data/archive.js` remains the compatibility adapter.

A small read/query facade now exists in `js/archive-catalogue.js`. It is loaded after the adapter and before archive consumers. Five high-value consumer modules prefer the facade but retain fallbacks to the legacy globals. This is a bounded access-contract pilot, not proof that every caller has migrated and not permission to remove the compatibility adapter.

The current repository also contains M10 document modularisation, dated event/document bodies, editorial sidecars, a single typed relationship system, generated media integrity data, game-world definitions and an established classic-JavaScript cabinet runtime.

The larger runtime remains mixed-responsibility. The largest extraction target is `js/machine.js`; `js/game/cabinet-host.mjs` and `js/map.js` also contain substantial coordination/presentation logic. Those modules must not be mechanically split by line count. Call sites, state owners, browser behavior and recovery paths need to be mapped before extracting them.

**Hold point:** the authoritative roadmap keeps M12 (event/day/place/route model) upstream of M13 acceptance. The catalogue parity/stability report also records unresolved archive-integrity findings. Do not infer event or zone links, broaden the catalogue migration, or begin additional large runtime extractions until those gates are reviewed.

## 2. Canonical data inventory and ownership

### 2.1 Catalogue

The nine original catalogue groups are represented by these canonical source modules:

| Original group | Records | Canonical module                               |
| -------------- | ------: | ---------------------------------------------- |
| videos         |       7 | `data/archive/collections/videos.js`           |
| photos         |     282 | `data/archive/collections/photos.js`           |
| utau           |       4 | `data/archive/collections/utau.js`             |
| music          |       6 | `data/archive/collections/music.js`            |
| sound          |      17 | `data/archive/collections/sound.js`            |
| fieldSound     |      36 | `data/archive/collections/field-recordings.js` |
| notes          |      24 | `data/archive/collections/notes.js`            |
| text           |       3 | `data/archive/collections/texts.js`            |
| performance    |       4 | `data/archive/collections/performances.js`     |
| **Total**      | **383** |                                                |

Stable IDs, original group order and record order are retained. The parity test compares reconstructed records to `tests/fixtures/archive-catalogue-baseline.json`. `data/archive/MIGRATION_LEDGER.json` contains 383 rows and identifies the original source group and canonical module for every stable ID.

The ledger's event and zone associations are null/unassigned. This is an honest migration result, not a missing value to be filled from filenames or folder names. Documentary data was not copied to create event-local duplicates.

### 2.2 Other data authorities

| Path                       | Current responsibility                                        | Boundary                                                                    |
| -------------------------- | ------------------------------------------------------------- | --------------------------------------------------------------------------- |
| `data/documents/`          | M10 document manifest, bodies and generated search index      | Completed system; do not repeat or reformat the migration                   |
| `data/events/`             | 18 dated/event document bodies and generated event index      | Existing source material; full day/event semantics remain an M12 contract   |
| `data/editorial/`          | Provenance, claims, citations and editorial review sidecars   | Maintenance/evidence content; not visitor body prose or a second archive    |
| `data/relationships/`      | Record links, place links and trails                          | Single typed relationship authority; do not clone edges into game data      |
| `data/game/`               | Existing world definitions and game schemas                   | Production game data; not a substitute for archive facts                    |
| `data/media-manifest.json` | Generated file sizes and Git blob identities beneath `media/` | Generated integrity projection; regenerate with its builder                 |
| `media/`                   | Physical media paths and storage groupings                    | Preserve paths unless a separately verified reference migration is approved |

The document manifest currently accounts for 30 body files, with public search excluding three internal documents. The event tree contains 18 dated/event bodies. Their generated indexes remain derived outputs, not separate prose stores.

### 2.3 Events, days, places, routes and zones

The current event tree is date-oriented. It contains daily diary bodies and named event/route accounts, but the existence of a date folder does not prove that the day is one event. Multiple occurrences may belong to one day, and one event may span several days.

`js/geography.js` builds the current geographical lookup from existing archive metadata and relationship sources. There is not yet a separate canonical `data/geography/` place/route registry. The route, place precision, raw-GPS versus reviewed-place distinction, and event-to-record association contract belong to M12.

There is no canonical `data/zones/` schema or production zone registry at this snapshot. The physical photo tree uses date folders such as `media/photo/photos_from_japan/July/<day>/` and `August/<day>/`, with some nested descriptive groupings (for example, ropeway, walk, coast, castle-night and music-session folders). Those paths organise files; they do not by themselves establish the exact place, event or zone of every image inside them.

Keep these concepts separate in any future schema:

- **Media folder grouping:** physical storage path; not necessarily a factual location.
- **Collection/subject grouping:** an editorial grouping of related material; not necessarily an event.
- **Event zone:** a documented sub-area or phase of an occurrence; requires source-backed association.
- **Spatial/world zone:** a future navigable composition; an authored experience construct, not a documentary place.
- **Place:** a geographical entity with explicit precision and evidence.
- **Route:** an ordered, supported sequence of place/segment references.

Do not promote a folder name such as `aokigahara` or `mt_fuji_panoramic_ropeway` into an exact venue assignment for every contained file. Unknown place/event/zone values remain valid.

## 3. Archive access contract

`data/archive.js` assembles the legacy `window.ARCHIVE` and `window.JIHANKI_ARCHIVE` globals from collection modules. These remain available for compatibility.

`js/archive-catalogue.js` adds `window.JIHANKI_ARCHIVE_CATALOGUE` with this current contract:

| Method/property        | Behavior                                                       |
| ---------------------- | -------------------------------------------------------------- |
| `groups`               | Frozen array of the nine original group keys                   |
| `all()`                | Shallow copy of the flattened canonical record array           |
| `get(id)`              | Canonical record object by stable ID, or `null`                |
| `group(name)`          | Shallow copy of the selected original group, or an empty array |
| `byCategory(category)` | Records whose category matches case-insensitively              |
| `count()`              | Number of unique indexed IDs                                   |

The facade exposes no write methods. Array results are copies, but individual record objects are shared canonical objects; deep immutability is **not** enforced. Consumers must treat them as read-only. The index is built once during page initialisation, consistent with the static catalogue.

The following modules now prefer this API and retain a legacy-global fallback during transition:

- `js/machine.js`
- `js/relationships.js`
- `js/discovery.js`
- `js/temporal.js`
- `js/soundscape.js`

The entry script is loaded after `data/archive.js` and before other archive consumers in `index.html`. `sw-shell.js` includes the module in the generated offline dependency set. Direct global access may remain in other consumers and must be discovered before any compatibility removal.

## 4. JavaScript responsibility and dependency map

### 4.1 Current module inventory

The following are substantial modules in the current tree. Sizes are approximate byte sizes from the inspected tree; they are useful for locating review effort, not as automatic split criteria.

| Module                     | Approx. size | Primary responsibility / observation                                                                                                                                         |
| -------------------------- | -----------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `js/machine.js`            |      96.7 KB | Cabinet/controller, screen and artifact rendering, navigation, transaction/dispense flows, museum/collection, maintenance and game bridge; highest mixed-responsibility risk |
| `js/game/cabinet-host.mjs` |      76.5 KB | Mounted browser host adapter, game integration, scene/dialog lifecycle, input/focus and return behavior                                                                      |
| `js/game-engine.js`        |      46.3 KB | Classic production game engine/API; keep its state contract stable                                                                                                           |
| `js/map.js`                |      44.8 KB | Memory Map rendering, layout, viewport/gesture handling and relationship presentation                                                                                        |
| `js/game/core.mjs`         |      31.4 KB | Unmounted legacy ESM game core; not the production authority                                                                                                                 |
| `js/game-save.js`          |      27.9 KB | Browser-local production save persistence and migration                                                                                                                      |
| `js/geography.js`          |      24.2 KB | Geographic index/lookups from current archive data                                                                                                                           |
| `js/archive-documents.js`  |      23.5 KB | M10 document loading, lazy retrieval, rendering and search contract; retain                                                                                                  |
| `js/soundscape.js`         |      23.4 KB | Soundscape selection and playback orchestration                                                                                                                              |
| `js/game/app.mjs`          |      19.9 KB | Unmounted legacy ESM application shell                                                                                                                                       |
| `js/collection.js`         |      16.9 KB | Visitor-local collection and shelves                                                                                                                                         |
| `js/game/action-map.mjs`   |      15.6 KB | Legacy ESM action mapping; preserve pending compatibility decision                                                                                                           |
| `js/media-record.js`       |      15.3 KB | Media record presentation helpers                                                                                                                                            |
| `js/museum.js`             |      15.1 KB | Personal collection/museum behavior                                                                                                                                          |
| `js/temporal.js`           |      13.2 KB | Chronology indexing and presentation                                                                                                                                         |
| `js/game-state.js`         |      12.1 KB | Production game state creation/validation                                                                                                                                    |
| `js/interaction-model.js`  |      11.1 KB | Existing machine transaction/view transition contract; already separated                                                                                                     |
| `js/relationships.js`      |       5.2 KB | Typed relationship access and validation                                                                                                                                     |
| `js/discovery.js`          |       5.9 KB | Archive evidence/search discovery and relationship traversal                                                                                                                 |
| `js/archive-catalogue.js`  |       1.9 KB | New read/query facade over canonical catalogue                                                                                                                               |

The runtime is not uniformly monolithic. Several focused modules already own a coherent concern and should remain intact unless a concrete testable boundary is found.

### 4.2 Script and dependency structure

The production application loads classic scripts in a deliberate order from `index.html`. The collection modules load first, followed by `data/archive.js`, then `js/archive-catalogue.js`, then the archive, geography, relationship, temporal, audio, machine and game scripts. The final mounted host is `js/game/cabinet-host.mjs`, loaded as an ES module.

This order is a hidden dependency graph: most classic modules publish `window.JIHANKI_*` APIs rather than explicit imports. The current meaningful links include:

- Catalogue collection scripts → `data/archive.js` → `js/archive-catalogue.js`.
- Relationship access → geography lookups; the relationship functions resolve geography when called.
- Discovery → catalogue records, document reader, geography and typed relationships.
- Memory Map → geography and typed relationships.
- Chronology → catalogue records.
- Soundscape → catalogue records and audio playback services.
- Machine controller → catalogue access, document reader, collection, interaction model, inventory, archive/discovery/map/chronology/geography/relationships, audio, museum, maintenance, receipts and presentation helpers.
- Cabinet host → machine and Memory Map public APIs.
- Production game state/save/engine → mounted by the classic application; cabinet host bridges the machine and game experience.

`js/events.js` is a small browser-local machine activity journal. It is **not** the historical archive event/day system and must not be renamed into or reused as its source.

### 4.3 Runtime boundaries to preserve

- `js/archive-documents.js` is the completed M10 document subsystem; do not fold event logic into it or repeat its migration.
- `data/relationships/` plus `js/relationships.js` remain the only typed relationship authority.
- `js/interaction-model.js` owns the finite machine view/transaction transitions; it is already separated from rendering in `machine.js`.
- The classic engine loaded by `index.html` remains production-authoritative.
- The unmounted ESM `js/game/app.mjs`, `core.mjs`, `action-map.mjs` and `save.mjs` are legacy material. Do not delete them, enable them or migrate their save namespace without a separately tested decision.
- Preserve the existing eight-selector cabinet navigation and all current visitor return semantics.

## 5. Consolidation and deconsolidation risk register

| Risk                                                 | Why it matters                                                                                   | Required control                                                                              |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------- |
| Treating dates/folders as event truth                | Capture time, day chapter, occurrence and media folder are different facts                       | M11 evidence plus M12 typed schema; preserve unknown                                          |
| Treating folder names as place/zone proof            | A path can organise a set without establishing an exact venue or every contained file's location | Keep physical grouping separate from place, event zone and world zone                         |
| Removing legacy globals too early                    | Existing classic scripts and tests still depend on them                                          | Migrate call sites incrementally; retain adapter and fallback until exact-head proof          |
| Splitting `machine.js` mechanically                  | It coordinates transactions, dialogs, map and game return paths                                  | Build function/call-site/state ownership map and extract one bounded responsibility at a time |
| Splitting `cabinet-host.mjs` without a host contract | Input, focus, modal, save and return lifecycles cross component boundaries                       | Preserve public machine host adapter and add direct host tests before moving code             |
| Duplicating relationship data                        | Different graphs would diverge and invalidate discovery                                          | Keep the existing typed graph as single authority                                             |
| Reworking M10 documents                              | Would add risk without solving the current event/zone gap                                        | Keep the current document manifest, lazy loading, sidecars and search index                   |
| Conflating machine events with history               | Browser-local state is not documentary chronology                                                | Keep `js/events.js` local and `data/events/` archival                                         |
| Activating the legacy ESM runtime                    | Could create competing game/save authorities                                                     | Maintain current classic production runtime pending a compatibility decision                  |
| Generated assets become stale                        | Service-worker and media manifests affect offline correctness and integrity checks               | Always run deterministic builders and their `--check` modes after dependency/media changes    |

## 6. Target architecture and contracts

Retain distinct owners and connect them using stable IDs:

1. **Canonical archive:** collection modules own record metadata and exact paths. The catalogue access service provides read-only lookup; it does not own documentary facts.
2. **Temporal/events:** day chapters and event occurrences are separate typed entities. Event records reference canonical archive IDs; they do not copy media records.
3. **Geography:** places, raw GPS evidence, reviewed place assignments and routes have explicit precision/provenance. Avoid a second place index.
4. **Zones:** use typed zone references only after deciding whether a zone is a media folder, documented event sub-area, editorial collection or future navigable world composition.
5. **Relationships:** keep all evidence-backed links in the existing graph.
6. **Documents/editorial:** preserve M10 content and sidecar boundaries.
7. **Experience/game:** M14 profiles reference canonical IDs and registered handlers; do not introduce executable behavior or factual claims in data.
8. **Machine/runtime:** reusable systems own state transitions; archive facts remain read-only.
9. **Visitor state:** collection, receipts, discoveries and game progression remain local/runtime state and never rewrite canonical archive records.
10. **UI/application:** the existing cabinet is the only player-facing host.

A day/event contract must allow multiple events per day, multi-day events, several zones per event, records referenced by multiple supported contexts, unknown event/place values and approximate spatial precision. It must not require an event, place or zone for every record.

## 7. Recommended execution sequence

The following is an implementation sequence, not an authorization to bypass the M11/M12 gates:

### Gate A — close current evidence and integrity findings

- Review every finding in the catalogue parity/stability report against the actual document body, media asset, EXIF/source record and relationship authority.
- Fix only structurally unambiguous link/path/render defects. Date, venue, event, participant and relationship claims require supporting evidence or an explicit owner decision.
- Re-run the full archive workflow and preserve its exact-head output.

### Gate B — complete M12 event/day/place/route semantics

- Define day, event, place, route and typed reference contracts.
- Separate source GPS, reviewed place assignment and visitor-facing label.
- Pilot one source-rich event/day/zone cluster after owner confirmation.
- Keep unassigned records unassigned when the evidence does not support a link.

### Gate C — close M13 catalogue/runtime access

- Finish a complete call-site inventory of every `window.ARCHIVE` and `window.JIHANKI_ARCHIVE` read.
- Migrate each consumer behind the catalogue access contract, with explicit exceptions and compatibility tests.
- Extend parity and media/document/reference tests to cover every consumer.
- Keep `data/archive.js` and legacy globals until all consumers and public contracts are proven; retire only in a separately reviewed change.

### Gate D — deconsolidate mixed runtime responsibilities

Only after gates A–C:

- Split `machine.js` by bounded ownership, likely beginning with archive-viewer/query presentation versus machine transaction/dispense orchestration. Keep DOM/return/focus semantics in the existing host boundary.
- Evaluate `cabinet-host.mjs` only after its lifecycle and public contracts are covered by direct tests.
- Split `map.js` only if pure spatial layout, viewport/gesture handling and DOM presentation can be separated without changing the map's visitor behavior.
- Keep focused modules such as `interaction-model.js`, `relationships.js`, `game-state.js` and `game-save.js` independently owned.
- Avoid new generic frameworks, unnecessary one-file-per-record layouts and parallel runtime shells.

### Gate E — prepare M14/M15 without bypassing them

- Specify profile/handler/state contracts and validation.
- Reuse current machine, inventory, audio, receipt, collection, geography and relationship APIs.
- Keep production experience profiles gated until the validator, registry, runtime contract and pilot are accepted.

## 8. Verification record and outstanding work

The catalogue parity/stability report records the 383-record source split and the earlier exact-head verification. On this implementation pass, the exact-head verification at `cbbd068cdda4b82933b897c057e96d2594f274cf` confirms:

- The archive catalogue access API was added in commit `392f7c5520e6aba4bfeaf2f68dc339d2d25ad591`.
- A cross-realm array assertion in its test was corrected in `7b7242b698c6a98829c2793a2e054606ce9bcbd5`.
- QA baseline workflow `47803462940` passed **193/193 Node tests** (0 failures, 0 skipped).
- Archive workflow `47803462870` generated and validated the offline shell across all **82 discovered dependencies**; interface validation passed; the media manifest check passed with **368 assets**.
- A later contributor commit `cbbd068cdda4b82933b897c057e96d2594f274cf` aligned the shell fingerprint with the generator's exact output. The archive job reached the final integrity validator without a generated-shell or media-manifest failure.
- Desktop/mobile Chromium QA in Archive workflow `47803462870` subsequently completed successfully on the same exact head.

The exact-head archive validator still fails on **16 content/reference findings**:

1. Plain-text photo IDs in descriptions for `photo-277`, `photo-289` and `photo-272`.
2. A timestamped source-filename/catalogue-date mismatch for `photo-180` (source filename indicates `2026-08-02T16:44`).
3. Invalid structured document lists in `kadoya-shoten-miura` (one finding) and `japan-trip-2026` (two findings).
4. An unresolved media path in `daily-2026-07-24`: `media/photo/photos_from_japan/July/24/28.7.26.08.09.jpg`.
5. Missing archive references from `japan-trip-2026` to `event-2026-08-16-mt-fuji-lantern-floating`, and a self-reference inside that event document.
6. Missing Kadoya connected-record links to `photo-183`, `photo-29` and `dance-2`.
7. The public search expectation for “fireworks opened above the lake” is not satisfied for `event-2026-08-15-nagahama-furusato-festival`.
8. `daily-2026-07-24` does not render the canonical photograph `photo-224`; the reader check also reports the missing image element.

No dates, places, event identities or relationship facts were guessed to clear these failures. The photo timestamp issue and event/record relationships require evidence review. The media-path, document-list and missing-render issues need inspection against the canonical body, file tree and reader contract before a correction is made.

**Current acceptance is still open:** M13 is not accepted while the M12 event/day/place/route gate and these archive integrity issues remain unresolved. Desktop/mobile browser verification for the latest exact-head run was still pending when this report was updated. Automated tests and Chromium do not replace owner, unfamiliar-visitor, physical-device or assistive-technology acceptance.

## 9. Explicit non-goals

- Do not redo M10.
- Do not rewrite historical descriptions, dates, locations, participants or event associations during structural migration.
- Do not infer events or exact places from filename clusters or physical folders.
- Do not duplicate records or create a second relationship graph.
- Do not remove the catalogue compatibility adapter or legacy globals prematurely.
- Do not convert the local machine-event journal into historical event storage.
- Do not enable or delete the unmounted ESM/save path.
- Do not change the cabinet selectors, build another app shell or introduce a generic simulation engine.
- Do not create production M14 experience profiles before their schema/validator/handler gate.

**Architectural principle:** make JIHANKI modular internally while preserving one continuous cabinet-world externally.
