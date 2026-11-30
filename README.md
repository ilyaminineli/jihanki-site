# JIHANKI

JIHANKI (自販機) is an interactive memory archive presented through a Japanese vending machine.

The project began during the July 2026 stay of Eli Minin Eli and Takismana at SAIKONEON, near Lake Saiko in Yamanashi, Japan.

- [Visit the archive](https://ilyaminineli.github.io/jihanki-site/)
- [Source repository](https://github.com/ilyaminineli/jihanki-site)
- [SAIKONEON](https://saikoneon.com/)

## The archive

The eight physical selectors open photographs, video, music, sound, UTAU, documents, notes and performances. Search, Chronology and Memory Map provide other ways to find records.

My Collection, saved works, shelves and receipts stay in the visitor's browser. Sound Lab builds semi-automatic mixes from field textures and effects, while event-specific voice recordings are kept in a dated listening collection. Archive Listening remains a separate catalogue for the site's musical works.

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

## Structured archive content

`data/archive.js` defines catalogue records and their stable IDs. Long-form visitor content, creative writing, research claims, testimony and source citations are stored in `data/documents.json`. Catalogue records open that content through `documentId`, and full-text search indexes the same structured documents.

**Status:** Experimental and actively maintained.


## Sound archive

For a repeatable, evidence-led way to discover and implement links between new material and existing memories, use the [Archive Relationship Discovery Prompt](docs/ARCHIVE_RELATIONSHIP_DISCOVERY_PROMPT.md).

The sound archive preserves source recordings under `media/sound/`. The Eli field recordings are grouped by role: `eli/textures/` for Aokigahara and roadside environments, `eli/fx/` for short field effects, `eli/melodies/` for musical fragments, and `eli/vox/` for the Nagahama Furusato Festival recordings. The four files under `jihanki-sfx/additional/` are the physical transaction cues for coin drop, ticket issue, item removal and pickup-slot closure. Sound Lab mixes field-source families; the 15 August 2026 festival recordings remain a separate event collection rather than being treated as anonymous ambience.
