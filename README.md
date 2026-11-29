# JIHANKI

JIHANKI (自販機) is an interactive memory archive presented through a Japanese vending machine. It brings together photographs, field recordings, music, video, documents, travel notes and the relationships between them.

The project began during the July 2026 stay of Ilya Minin (Eli) and Takismana at SAIKONEON, near Lake Saiko in Yamanashi, Japan.

- [Visit the archive](https://ilyaminineli.github.io/jihanki-site/)
- [Source repository](https://github.com/ilyaminineli/jihanki-site)
- [SAIKONEON](https://saikoneon.com/)

## Using the archive

The eight physical selectors open photographs, video, music, sound, UTAU, documents, notes and performances. Search, Chronology and Memory Map provide other ways to find records.

My Collection, saved works, shelves and receipts stay in the visitor's browser. Sound Lab is a separate listening and mixing space.

A photograph does not need a story to be worth keeping. A title, date, place or short note can be enough.

## Run locally

The site is static. From the repository root, run:

```bash
python -m http.server 8000
```

Open <http://localhost:8000/>.

Run the repository checks:

```bash
node scripts/build-media-manifest.mjs --check
node scripts/validate-archive.mjs
node scripts/validate-interface.mjs
```

The current site behaviour has been confirmed in the browser. GitHub Actions runs the manifest, archive, interface and JavaScript syntax checks.

## Repository map

| Path | Contents |
| --- | --- |
| `index.html` | Cabinet, physical hit areas, CRT and archive viewer |
| `assets/` | Cabinet artwork and geographic references |
| `data/` | Archive catalogue, structured long-form documents and media manifest |
| `media/` | Source photographs, audio, music and video |
| `js/` | Archive, map, collection, audio and navigation modules |
| `css/` | Machine shell and view-specific styles |
| `projects/` | Standalone project dossiers |
| `documents/notes/` | Travel records and editorial archive notes |
| `documents/research/` | Intake records, source checks and unresolved identifications |
| `documents/design/` | Visual principles |
| `documents/architecture/` | Runtime and machine geometry |
| `documents/roadmap/` | Milestones and maintenance work |
| `scripts/` | Integrity and interface checks |
| `sw.js` | Offline shell and runtime cache |

## Structured archive content

Long-form visitor content, creative writing, research claims and source citations are consolidated in `data/documents.json`. Archive records use stable `documentId` references, and full-text search reads the same JSON that powers the document viewer. Markdown remains only while source material is awaiting migration or when it is an editorial or operational document rather than an archive item.

## Preservation

- Keep stable archive IDs.
- Do not infer dates, places, routes, authorship or relationships.
- Preserve source wording and uncertainty.
- Keep original media masters unchanged; create web derivatives separately.
- Keep visitor data local unless a separately approved consent model is introduced.
- Review research material before making it a public archive entry.

**Status:** Experimental and actively maintained.
