# Archive data

The archive is split into independently addressable catalogue, event, document and relationship layers.

- `archive.js` is the canonical media catalogue: stable record IDs, media paths, dates, categories and light metadata.
- `documents/index.json` maps stable long-form document IDs to individual content files and editorial sidecars.
- `documents/search-index.json` is generated from visitor-facing document content. It contains per-document search terms, not document prose.
- `events/index.json` is a generated date-oriented projection of event and diary documents.
- `events/YYYY/MM/` stores dated diaries and event accounts at the date precision already supported by the source.
- `documents/` stores function-organised project dossiers, creative works, people/place memories, journeys, first-person accounts, field notes and research.
- `editorial/documents/<document-id>/editorial.json` stores source provenance, original source-document references, claims, citations and companion-account provenance for maintainers and integrity checks. These fields are not loaded by the visitor reader or included in public search. They remain part of the public repository and are not access-controlled secrets.

## Modular document model

The canonical manifest uses `schemaVersion: 2`. Each body file retains its original stable `id`, title, date, document type, sections, typed blocks, media references, record IDs, credits, testimony, notes and presentation fields. The migration does not rewrite or summarise text.

The reader loads only the document manifest and generated search index at startup. It fetches an individual document body when its archive record is opened. `JIHANKI_DOCUMENTS.get(id)` is a loaded-only synchronous accessor; `load(id)` retrieves a document asynchronously; `render(id)` renders a document after it has been loaded. Search continues to use the compact per-document term index without loading the full body.

## Event and date rules

Event documents are placed by their existing date precision. Daily records use `events/YYYY/MM/DD-<stable-document-id>/document.json`. Month-level accounts use `events/YYYY/MM/<slug>/document.json`. Year-only and undated records retain that precision and are not assigned an invented day. `events/index.json` is generated from the canonical manifest; it does not duplicate event prose.

## Editorial sidecars

The migration moves only these fields out of visitor-facing document bodies: `sourceDocuments`, `sourceProvenance`, `companionAccountProvenance`, `claims` and `citations`. Their values are retained verbatim in the corresponding sidecar. Visitor-facing disclaimers, testimony, notes and typed sections remain in the document body unless they are explicitly marked as internal-only documents.

## Index generation and validation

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

A catalogue record opens a long-form document through its stable `documentId`. Do not copy document prose into `archive.js`. Stable archive record IDs are used by `js/relationships.js` for typed cross-references; shared geography alone is not a record relationship.

The eight physical selectors and their aliases are defined in `js/categories.js`. Supported stock states are `new`, `available`, `low-stock`, `sold-out`, `restocking`, `archived` and `withdrawn`. Purchases and collections remain browser-local because the site has no backend.

Japan travel photographs use calendar folders under `media/photo/photos_from_japan/`: `July/<day>/` and `August/<day>/`. Filenames retain their capture-date naming (`d.M.yy.HH.mm` with an optional collision suffix); folders describe the calendar date and do not replace the filename. Do not infer an exact capture day from a broad year-only catalogue date. Photos with no trustworthy day-level date (including legacy `addition_*` files and camera-named imports) are held in `unidentified_date/` until identified; do not assign a guessed day just to empty the holding folder.

`data/media-manifest.json` records every file under `media/` with its byte size and Git blob SHA. After changing media files, regenerate it with `node scripts/build-media-manifest.mjs`; use `node scripts/build-media-manifest.mjs --check` to verify it.

## Future experience authoring (planned, not yet implemented)

The long-term direction is to attach optional contextual affordances to canonical archive entities without copying the source record into a game file. This is planned for M13 and is not an active data contract yet.

The proposed model is:

- Canonical archive record remains in `data/archive.js` until the M12 catalogue migration is designed, tested and accepted.
- Existing long-form bodies remain in `data/documents/` and `data/events/` through the M10 manifest/index model.
- Typed relationships remain in `data/relationships/`; there must be one authoritative graph.
- A future experience profile may reference an entity ID and declare optional visitor actions, finite handler IDs, availability, feedback, state effects and persistence scope.
- A future space definition may compose canonical entity IDs without duplicating their content.
- Runtime behavior remains deterministic JavaScript. JSON describes data and finite operations; it does not embed executable code, generated factual claims or arbitrary LLM prompts.

Do not create production files under a proposed `data/experience/` directory until M13 provides a versioned schema, validator, handler registry, runtime reader, migration plan and a tested pilot. For current editing tasks, use [docs/authoring/README.md](../docs/authoring/README.md) and [docs/authoring/EDITING_ARCHIVE_ENTITIES.md](../docs/authoring/EDITING_ARCHIVE_ENTITIES.md).
