# JIHANKI

JIHANKI (自販機) is an interactive memory archive presented through a Japanese vending machine.

The project began during the July 2026 stay of Ilya Minin (Eli) and Takismana at SAIKONEON, near Lake Saiko in Yamanashi, Japan.

- [Visit the archive](https://ilyaminineli.github.io/jihanki-site/)
- [Source repository](https://github.com/ilyaminineli/jihanki-site)
- [SAIKONEON](https://saikoneon.com/)

## Using the archive

The eight physical selectors open photographs, video, music, sound, UTAU, documents, notes and performances. Search, Chronology and Memory Map provide other ways to find records.

My Collection, saved works, shelves and receipts stay in the visitor's browser. Sound Lab is a separate listening and mixing space.

A photograph does not need a story to be worth keeping. A title, date, place or short note can be enough.

## Repository map

| Path | Contents |
| --- | --- |
| `index.html` | Cabinet, physical hit areas, CRT and archive viewer |
| `assets/` | Cabinet artwork, placeholder and geographic reference artwork |
| `data/archive.js` | Stable visitor-facing catalogue records and media references |
| `data/documents.json` | Long-form archive documents, project dossiers, claims and citations |
| `data/media-manifest.json` | Exact inventory of files under `media/` |
| `media/` | Source photographs, audio, music and video |
| `js/` | Archive, map, collection, audio, relationship and navigation modules |
| `css/` | Active machine/archive styles and retained view-specific CSS extraction sources |
| `projects/aokigahara/` | Standalone FUJI SONIC PI / AOKIGAHARA dossier |
| `documents/research/README.md` | Current research and photo-evidence handling notes |
| `scripts/` | Media-manifest generation and integrity/interface validators |
| `.github/workflows/validate-archive.yml` | Automated Node syntax and archive validation |
| `sw.js` | Offline app-shell and runtime caching |

The previous travel-note, design, architecture and roadmap Markdown folders have been retired. Long-form visitor-facing archive material is stored in `data/documents.json`; remaining Markdown and text files are maintainer documentation or supplemental project/media notes, not runtime archive dependencies.

Only the stylesheets linked by `index.html` or a project page are active. The chronology, collection, map and sound view CSS files are retained as extraction/reference files and are not currently linked into the main page.

## Structured archive content

`data/archive.js` defines catalogue records and their stable IDs. Long-form visitor content, creative writing, research claims, testimony and source citations are stored in `data/documents.json`. Catalogue records open that content through `documentId`, and full-text search indexes the same structured documents.

Historical Markdown source paths and Git blob SHAs may remain in provenance fields for traceability. They are not runtime dependencies.

## Local checks

Run these commands from the repository root:

```sh
for source in js/*.js projects/aokigahara/*.js sw.js scripts/*.mjs; do
  node --check "$source"
done
node scripts/build-media-manifest.mjs --check
node scripts/validate-archive.mjs
node scripts/validate-interface.mjs
```

After adding, removing or replacing files under `media/`, regenerate the manifest with `node scripts/build-media-manifest.mjs` before committing.

## Preservation

- Keep stable archive IDs.
- Do not infer dates, places, routes, authorship or relationships.
- Preserve source wording and uncertainty.
- Keep original media masters unchanged; create web derivatives separately.
- Keep visitor data local unless a separately approved consent model is introduced.
- Review research material before making it a public archive entry.

**Status:** Experimental and actively maintained.
