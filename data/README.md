# Archive data

The archive is split into independently addressable catalogue, event, document and relationship layers.

- `archive/collections/*.js` contains the canonical media catalogue, split by the original nine catalogue groups. Stable record IDs, media paths, dates, categories and light metadata remain unchanged.
- `archive.js` is a compatibility adapter only. It reconstructs `window.ARCHIVE` and `window.JIHANKI_ARCHIVE` after the collection scripts have loaded. Do not edit it as a record source.
- `../js/archive-catalogue.js` publishes `window.JIHANKI_ARCHIVE_CATALOGUE`, a read/query surface with `groups`, `all()`, `get(id)`, `group(name)`, `byCategory(category)` and `count()`. The returned arrays are copies; the record objects remain canonical shared references and must not be mutated by consumers.
- The catalogue access migration is staged. `machine.js`, `relationships.js`, `discovery.js`, `temporal.js` and `soundscape.js` prefer the new API and retain legacy-global fallbacks. Do not assume every runtime caller has migrated yet.
- `documents/index.json` maps stable long-form document IDs to individual content files and editorial sidecars.
- `documents/search-index/index.json` describes alphabetic document shards under `documents/search-index/documents/` and Unicode n-gram bitmask postings under `documents/search-index/terms/`. Both are generated from visitor-facing document content; neither stores document prose.
- `events/index.json` is a generated date-oriented projection of event and diary documents.
- `events/YYYY/MM/` stores dated diaries and event accounts at the date precision already supported by the source.
- `documents/` stores function-organised project dossiers, creative works, people/place memories, journeys, first-person accounts, field notes and research.
- `editorial/documents/<document-id>/editorial.json` stores source provenance, original source-document references, claims, citations and companion-account provenance for maintainers and integrity checks. These fields are not loaded by the visitor reader or included in public search. They remain part of the public repository and are not access-controlled secrets.

## Modular document model

The canonical manifest uses `schemaVersion: 2`. Each body file retains its original stable `id`, title, date, document type, sections, typed blocks, media references, record IDs, credits, testimony, notes and presentation fields. The migration does not rewrite or summarise text.

The reader loads the document manifest and small search-shard manifest at startup. Public terms are stored in alphabetic document shards keyed by the first character of stable document IDs. Query postings are stored in Unicode n-gram buckets as compact bitmasks over the alphabetic document-shard list; they do not repeat document IDs or shard names. Bigrams and trigrams identify candidate shards, while the final substring check uses the original per-document terms. A query loads only the relevant posting buckets and candidate document shards. The service-worker shell precaches the complete generated shard tree for offline use. `JIHANKI_DOCUMENTS.prepareQuery(query)` warms the relevant shards before synchronous catalogue consumers call `searchText(id)`; `search(query)` does this automatically. Successful shards are cached in memory, failed fetches are retried, and failed shard requests remain retryable. Internal documents never enter public shards or postings. Optional `searchAliases` are index-only alternate names and do not render as prose. Individual document bodies still load only when their archive record is opened; `get(id)` remains a loaded-only synchronous accessor, `load(id)` retrieves asynchronously, and `render(id)` renders a loaded body.

## M12 target-model validation (pre-migration)

The approved target contract is documented in `../docs/implementation/M12_EVENT_DAY_PLACE_ROUTE_CONTRACT.md`. Its pure validator is `../scripts/m12-schema.mjs`; synthetic positive/negative fixtures live in `../tests/fixtures/m12-contract-fixtures.mjs`, with regression tests in `../tests/m12-schema.test.mjs`. Run `node scripts/validate-m12-contract.mjs` to verify the target schemas independently of production archive data. These validators do not make the existing v2/name-based event and geography sources conform by implication; do not migrate or edit historical data until the M11 source gate and the approved compatibility/parity sequence are satisfied.

## Event and date rules

Event and diary documents are placed by their existing date precision. Daily records use `events/YYYY/MM/DD-<stable-document-id>/document.json`. Month-level accounts use `events/YYYY/MM/<slug>/document.json`. Year-only and undated records retain that precision and are not assigned an invented day. A calendar-day chapter is not necessarily one event: one day can contain several occurrences, and an event may span multiple days. The approved [M12 Event, Day, Place and Route Architecture Contract](../docs/implementation/M12_EVENT_DAY_PLACE_ROUTE_CONTRACT.md) defines the target many-to-many relationships, place identity/assignments, typed dates and route geometry. During migration, `temporalScope: "day" | "journey"` is authored on travel-diary source bodies and projected by the builder into `events/index.json` schema version 2. The current v2 event data and folder structure have not yet been migrated and must not be treated as already satisfying that target. `events/index.json` is generated from canonical source documents; it does not duplicate event prose.

## Notes, event memories and photo evidence folders

Use date-first folders for records whose source date is known, and purpose-first folders for material that belongs to a longer-lived subject:

- **Daily notes and event memories:** `events/YYYY/MM/DD-<stable-document-id>/document.json`. Keep the stable event ID in the folder name. Separate distinct events on the same date into separate folders; do not merge a festival, a travel-day diary and an unrelated recording merely because they share a date.
- **Month-precision or route notes:** `events/YYYY/MM/<slug>/document.json` when the source only supports a month or a multi-day route. Keep the date at its actual precision in the manifest.
- **Journeys and companion accounts:** `documents/journeys/<journey-id>/document.json`; use this for a trip-wide account rather than copying daily material into a second file.
- **Field notes:** `documents/field-notes/<subject-id>/document.json`; use stable subject IDs for notes that are not tied to one exact day.
- **Research, source reviews and identification work:** keep under the appropriate `documents/research/` or `documents/editorial/` path. Distinguish visitor-facing source-derived notes from internal editorial review.
- **Photos:** store date-confirmed Japan captures under `media/photo/photos_from_japan/July/<day>/` or `August/<day>/`. Keep uncertain-date files in `unidentified_date/`; keep source filenames and EXIF provenance intact. A photo's catalogue date, capture-time label, event date and inscription date are distinct facts and should not be silently substituted for one another.
- **Import/reconciliation evidence:** keep machine-readable candidate lists, matching reports and review-session state with the reconciliation/audit materials, not among public photo records. Do not import a candidate as an archive record until its file exists in the canonical media tree, the date/location attribution is reviewed, and the document/record relationships are updated.

After changing document paths or date/title metadata, regenerate both derived indexes with `node scripts/build-document-index.mjs --root data --write`, then verify with `--check`. After moving or adding media, rebuild and check `data/media-manifest.json` with `node scripts/build-media-manifest.mjs` and `--check`. Do not change manifest/index files by hand when their builder is the source of truth.

## Editorial sidecars

The migration moves only these fields out of visitor-facing document bodies: `sourceDocuments`, `sourceProvenance`, `companionAccountProvenance`, `claims` and `citations`. Their values are retained verbatim in the corresponding sidecar. Visitor-facing disclaimers, testimony, notes and typed sections remain in the document body unless they are explicitly marked as internal-only documents.

## Index generation and validation

The search index is generated into alphabetic document shards and n-gram posting buckets. On the first `--write` migration, the builder compares the existing monolithic search index against the flat projection rebuilt from canonical document bodies and refuses to proceed on any mismatch. The migration test additionally fingerprints the exact pre-migration Git blob and compares a flattened shard reconstruction against the rebuilt flat projection. The old `documents/search-index.json` and obsolete root-level shard are retired only after this parity gate passes.

The one-time migration utility can import an externally supplied schemaVersion 1 snapshot into a separate empty output directory: `node scripts/migrate-legacy-documents.mjs --source path/to/legacy-schema-v1.json --output-root path/to/empty-data`. It refuses to overwrite existing files. The active archive is already modular; do not rerun the utility against the live `data/` tree.

After editing a document or its metadata, regenerate the derived indexes with:

```sh
node scripts/build-document-index.mjs --root data --write
```

Check that committed indexes are current with:

```sh
node scripts/build-document-index.mjs --root data --check
```

The archive validator reads document bodies and editorial sidecars independently, reconstructs the editorial view for integrity checks, validates stable IDs and cross-references, and verifies that public search excludes internal documents and sidecar-only fields.

## Catalogue records, relationships, geography and media

A catalogue record opens a long-form document through its stable `documentId`. Do not copy document prose into `archive/collections/*.js` or the `archive.js` compatibility adapter. Stable archive record IDs are used by `js/relationships.js` for typed cross-references; shared geography alone is not a record relationship.

The eight physical selectors and their aliases are defined in `js/categories.js`. Supported stock states are `new`, `available`, `low-stock`, `sold-out`, `restocking`, `archived` and `withdrawn`. Purchases and collections remain browser-local because the site has no backend.

Japan travel photographs use calendar folders under `media/photo/photos_from_japan/`: `July/<day>/` and `August/<day>/`. Filenames retain their capture-date naming (`d.M.yy.HH.mm` with an optional collision suffix); folders describe the calendar date and do not replace the filename. Do not infer an exact capture day from a broad year-only catalogue date. Photos with no trustworthy day-level date (including legacy `addition_*` files and camera-named imports) are held in `unidentified_date/` until identified; do not assign a guessed day just to empty the holding folder. Preserve filename labels, DateTimeOriginal, event date and dates depicted in an image as separate values. GPS latitude/longitude, altitude and horizontal accuracy are separate evidence fields: a GPS point alone does not prove the exact place or event.

`data/media-manifest.json` records every file under `media/` with its byte size and Git blob SHA. After changing media files, regenerate it with `node scripts/build-media-manifest.mjs`; use `node scripts/build-media-manifest.mjs --check` to verify it.

## Future experience authoring (planned, not yet implemented)

The long-term direction is to attach optional contextual affordances to canonical archive entities without copying the source record into a game file. This is planned for M14 and is not an active data contract yet.

The proposed model is:

- Canonical archive records are authored in `data/archive/collections/*.js`; `data/archive.js` reconstructs the legacy global API. `js/archive-catalogue.js` is the current read/query seam. Keep the adapter and legacy globals until every caller has been reviewed and a separately accepted retirement change is justified.
- Existing long-form bodies remain in `data/documents/` and `data/events/` through the M10 manifest/index model.
- Typed relationships remain in `data/relationships/`; there must be one authoritative graph.
- A future experience profile may reference an entity ID and declare optional visitor actions, finite handler IDs, availability, feedback, state effects and persistence scope.
- A future space definition may compose canonical entity IDs without duplicating their content.
- Runtime behavior remains deterministic JavaScript. JSON describes data and finite operations; it does not embed executable code, generated factual claims or arbitrary LLM prompts.

Do not create production files under a proposed `data/experience/` directory until M14 provides a versioned schema, validator, handler registry, runtime reader, migration plan and a tested pilot. For current editing tasks, use [docs/authoring/README.md](../docs/authoring/README.md) and [docs/authoring/EDITING_ARCHIVE_ENTITIES.md](../docs/authoring/EDITING_ARCHIVE_ENTITIES.md).
