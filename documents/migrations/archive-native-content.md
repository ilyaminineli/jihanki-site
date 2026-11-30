# Archive-native content migration

## Goal

Keep the visitor archive complete, searchable and independent of Markdown source files. Catalogue metadata, long-form text, event memories, creative work, research claims and citations have canonical structured representations. The archive reader and full-text search consume the same JSON document store.

This is not a blind file-format conversion. The aim is to preserve wording, distinctions, links, provenance and uncertainty, not simply copy Markdown syntax into JSON.

## Canonical architecture

- `data/archive.js` — stable visitor-facing catalogue records, IDs, media references, dates, categories, stock state, locations and catalogue-level metadata.
- `data/documents.json` — canonical long-form text, field notes, trip chapters, event memories, companion accounts, creative dossiers, claims and citations.
- `js/archive-documents.js` — JSON loader, safe renderer and full-text extraction.
- `js/discovery.js` — searches catalogue metadata and the full text and citations extracted from JSON.
- `js/relationships.js` — typed record-to-record links.
- `js/geography.js` and `js/map.js` — place indexing and schematic map presentation.

Catalogue records open long-form documents through `documentId`. No Japan travel-note Markdown file is required by the reader or search system.

## Document model and provenance

Each structured document should use:

- `id`: stable, unique identifier.
- `title`, `documentType`, `date`, `status`, optional languages and tags.
- `recordIds`, `projectId` or `entityIds` to connect it to archive records and projects.
- `sections`: ordered sections with typed blocks such as paragraph, quote, heading, list, flow, image, audio, link or shared-fragment reference.
- `claims`: individual assertions with clear epistemic status, e.g. traveller-confirmed, externally-listed, uncertain, inferred or fictional.
- `citations`: stable citation ID, source type, title, URL, contextual note and the claim IDs the source supports.
- `testimony`: original wording, speaker, language and handling notes where exact wording matters.
- `sourceDocuments`: only for source files that remain in the repository and genuinely support a working project or creative dossier.
- `sourceProvenance`: historical Git blob hashes and source roles for migrated material. This is audit metadata, not a file path or runtime dependency.

Creative work retains its authorial structure, credits, language and explicit distinction between invention, homage and factual folklore. Research distinguishes recollection from independent corroboration. Do not silently correct an uncertain date, place, route, name reading, attribution or translation.

## Preservation and validation rules

Before retiring a source document:

1. Inspect the complete source and matching archive records, relationship edges, incoming links and navigation references.
2. Preserve unique prose, headings, lists, quotations, original language, credits, dates, claims, citation sources, media references and uncertainty.
3. Merge only genuine duplicates. Keep distinct perspectives and versions as separate documents or explicitly labelled sections.
4. Connect the structured document to existing catalogue records with stable IDs and `documentId`; connect photos, videos, people, places and projects through typed relationships where supported.
5. Check that document IDs, record IDs, claim/citation references and relationship targets resolve. Do not infer an exact location or event from general geographic proximity.
6. Check that the reader and full-text search consume the structured JSON, and that no retired Markdown path remains in the live catalogue or document text.
7. Validate JSON and JavaScript syntax, local media references, the media manifest and repository checks before merging or publishing.

A source hash may be retained in `sourceProvenance` after its source file is deleted. The hash is historical provenance, not a promise that a Markdown copy remains in the working tree.

## Migrated content

### Creative and project documents

- **The Six Great Yōkai of Fuji** — the creative archive text and video script are unified as `fuji-six-yokai`, retaining credits and an explicit fiction notice.
- **AOKIGAHARA / Fuji Sonic Pi** — the canonical dossier is `aokigahara-pentalogy`; the earlier project statement is preserved as labelled supplemental material.
- **Archive Rotation** — retained as `archive-rotation`, an earlier creative concept. Its visitor-facing date-rotation prototype was retired in M73.

### Japan expedition and event archive

The canonical overview is `japan-trip-2026`; date-specific chapters remain individual structured documents. The trip overview also carries the chronology policy and recurring motifs that were previously kept in a separate editorial index.

The structured Japan archive preserves:

- The dated travel chapters for 20–29 July, 31 July, 1–3 August and 18 August, plus the separate August road-trip account. There is no standalone 30 July chapter. The 27 and 28 July chapters are carried from explicitly labelled chronological source sections, not inferred from empty calendar dates. No daily chapters are invented for the sparse 4–17 August interval.
- The 22 July supplemental expedition observations within the same day's document, without flattening them into a summary.
- The separate first-night vending-machine account as `first-jihanki-note`, connected to the 22 July chapter and the Aokigahara project.
- Takismana's complete first-person Fujisan and Katori accounts as `takismana-fujisan` and `takismana-katori`. Their original voice remains separate from the overview; the Katori account is not assigned an unsupported exact date.
- DYNAKYRIS's selected 13 and 17 August diary entries as `dynakyris-japan-corroborations`. These are identified as edited English summaries, not verbatim quotations.
- The Nagahama Furusato Festival on 15 August 2026 as `event-2026-08-15-nagahama-furusato-festival`, explicitly connected to `photo-179` and `photo-180`. The separate 2 August Hanabi chapter is not conflated with this named festival.
- The Kadoya Shoten / 三浦正重さん person-and-place memory as `kadoya-shoten-miura`, connected to the person record, shop-front and counter photographs, performance fragment and regional tourism citation.

Content-sensitive distinctions remain explicit:

- The 27 July Manyōshū stone section retains the original archaic Japanese poem, the Russian poetic translation, the modern Japanese version, the second poem and the story recorded about the stone. The stone story remains an attributed account, not independent verification.
- The 3 August visit distinguishes Satyam 1 from Satyam No. 7. Official archival material and the cited academic account are represented as separate claims; the difference over whether the planned sarin plant was near-complete or never completed is not silently resolved. The observed cloud is not attributed to the former compound.
- The Kyoto account calls Genko-an a temple and preserves the Fushimi Castle ceiling history without asserting unsupported room-specific casualty or plank counts. Osaka Castle and Ueno Castle (Iga-Ueno) remain separate visits.
- Kadoya Shoten's original Japanese self-introduction is retained without guessing a romanized reading for the personal name.
- Unidentified places, approximate routes, tentative photo matches and unresolved dates remain unresolved rather than being completed with guesses.

### Notes-tree retirement

The visitor-facing and editorial material formerly grouped under the notes tree has been migrated into `data/documents.json`, catalogue records and typed relationships. This includes the daily chronology, 22 July supplement, 23 July map-pin register, first Jihanki origin, companion accounts, the festival event and the two complete Takismana accounts. The daily editorial index's date policy and recurring motifs now live in the Japan trip overview.

The source Markdown files in that notes tree have been removed from this branch after migration. Their Git blob hashes and source roles remain in `sourceProvenance`; no deleted source path is used as a runtime link.

## Current repository boundary

This migration retires the Japan expedition notes tree. It does not remove unrelated project, script, research-concept or visual-presentation source material elsewhere in the repository. Those files must be reviewed as separate migration candidates rather than deleted as a side effect of the notes cleanup.

Keep changes on the existing redesign branch; do not modify `main`.
