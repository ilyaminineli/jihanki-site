# Archive data

The visitor archive has two canonical structured content layers:

- `archive.js` defines stable catalogue records, media references, dates, semantic categories, stock state, place assignments and record links.
- `documents.json` stores complete long-form text, project dossiers, creative writing, selected travel narratives, research claims, evidence and citations.

A catalogue record opens long-form JSON content through `documentId`. A `file` reference remains for media and text that has not yet been migrated. Do not delete a Markdown source until every unique detail, citation, uncertainty and relationship is represented in JSON; the viewer renders it; full-text search finds it; and validators pass.

## Structured document model

`documents.json` uses `schemaVersion: 1`. Each document has a stable ID, title, document type, status, source provenance, tags, sections and typed content blocks. Supported blocks include paragraphs, quotations, headings, lists, flows, images, audio, links and references to shared fragments.

Research documents may include:
- `claims`: discrete statements with explicit epistemic status, source record and citation links;
- `citations`: stable citation ID, source type, title, URL, claim support and context;
- `testimony`: source wording retained in its original language with attribution and handling notes.

Creative works must explicitly distinguish invention, homage and real-world references. Traveller recollection, externally corroborated information, inference and unresolved uncertainty must not be blended into one undifferentiated statement.

`sourceDocuments` records the original path and Git blob SHA as historical provenance. These are not runtime dependencies and remain meaningful after an MD source is removed from the working tree.

## Catalogue record shape

A media record normally has a stable `id`, human-readable `title`, `type`, semantic `category`, and a local `file` or `image`. A long-form text or project record can use a `documentId` instead of a Markdown `file`.

```javascript
{
  id: "example-memory",
  title: "EXAMPLE MEMORY",
  date: "2026-08-14",
  type: "text",
  category: "notes",
  group: "FIELD NOTES",
  documentId: "example-memory",
  stock: { status: "available", quantity: null },
  metadata: { locations: ["Lake Saiko"], related: [] }
}
```

Use the original date precision: a year-only date stays year-only, and unknown dates stay unknown.

## Categories, stock, relationships and geography

- The eight physical selectors and their aliases are defined in `js/categories.js`. Keep semantic category values in the catalogue.
- Supported stock states are `new`, `available`, `low-stock`, `sold-out`, `restocking`, `archived` and `withdrawn`. Visitor purchases do not update a shared server inventory because the site has no backend.
- Stable record IDs are used by `js/relationships.js` for typed cross-references. Shared geography alone is not a record relationship.
- `js/geography.js` defines place information and `js/map.js` provides the schematic map and archive-network view.
- WGS84 place anchors and their `site`, `locality`, `area` or `prefecture` precision class are editorial map anchors, not photo EXIF coordinates or navigation instructions.

## Search and reading

`js/archive-documents.js` loads `documents.json`, safely renders its structured blocks and exposes all long-form content to `js/discovery.js`. The same JSON powers the record reader and full-text search, including creative text, quotations, source titles, citation context, claims and testimony. Migrated documents must not depend on Markdown fetches at runtime.

## Runtime and media manifest

The site loads modules in dependency order from `index.html`. Collection, receipts and preferences are browser-local; they are not synced or sent to a backend.

`data/media-manifest.json` records each local media path, size and Git blob fingerprint. Check it with:

```bash
node scripts/build-media-manifest.mjs --check
node scripts/validate-archive.mjs
node scripts/validate-interface.mjs
```

After intentionally adding or changing media, rebuild the manifest with `node scripts/build-media-manifest.mjs`. A Git blob value is an integrity fingerprint, not an authorship signature.

## Migration policy

Follow [Archive-native content migration](../documents/migrations/archive-native-content.md). Migrate in small batches. Preserve source path and blob SHA, keep uncertain details uncertain, do not fabricate metadata, and delete sources only after reader, search, relationship and validator checks succeed.
