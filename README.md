# JIHANKI

JIHANKI (自販機) is an interactive memory archive presented through a Japanese vending machine.

The project began during the July 2026 stay of Eli Minin Eli and Takismana at SAIKONEON, near Lake Saiko in Yamanashi, Japan.

- [Visit the archive](https://ilyaminineli.github.io/jihanki-site/)
- [Source repository](https://github.com/ilyaminineli/jihanki-site)
- [SAIKONEON](https://saikoneon.com/)

## The archive

The eight physical selectors open photographs, video, music, sound, UTAU, documents, notes and performances. Search, Chronology and Memory Map provide other ways to find records.

[Enter Cabinet Forecourt — the first playable machine-world slice](./game.html). The game is a separate browser-local experience and leaves the canonical archive and purchase system independent.

My Collection, saved works, shelves and receipts stay in the visitor's browser. Sound Lab builds semi-automatic mixes from field textures and effects, while event-specific voice recordings are kept in a dated listening collection. Archive Listening remains a separate catalogue for the site's musical works.

## Repository map

| Path | Contents |
| --- | --- |
| `index.html` | Cabinet, physical hit areas, CRT and archive viewer |
| `game.html` | Separate Cabinet Forecourt art-game entry point |
| `assets/` | Cabinet artwork, placeholder and geographic reference artwork |
| `data/archive.js` | Stable visitor-facing catalogue records and media references |
| `data/documents.json` | Long-form archive documents, project dossiers, claims and citations |
| `data/media-manifest.json` | Exact inventory of files under `media/` |
| `data/game/` | Structured world, scene, object and quest definitions |
| `data/game-soundscape.json` | Shared-audio soundscape handoff for the first game scene |
| `media/` | Source photographs, audio, music and video |
| `js/` | Archive, map, collection, audio, relationship and navigation modules |
| `js/game/` | Isolated game-state, scene interaction, rendering and save modules |
| `css/` | Active machine/archive styles and retained view-specific CSS extraction sources |
| `projects/aokigahara/` | Standalone FUJI SONIC PI / AOKIGAHARA dossier |
| `docs/` | Art-game production documentation, collaborator handoffs and implementation records |
| `scripts/` | Media-manifest generation and integrity/interface validators |
| `tests/game-core.test.mjs` | Deterministic game-state and save tests |
| `docs/CABINET_FORECOURT_IMPLEMENTATION.md` | Game architecture decisions, save model and implementation notes |
| `docs/CABINET_FORECOURT_PLAYTEST_GUIDE.md` | Collaborator playtest protocol |
| `docs/CABINET_FORECOURT_SOUND_DESIGN.md` | Audio provenance, shared mute contract and sound cues |
| `.github/workflows/validate-archive.yml` | Automated Node syntax and archive validation |
| `sw.js` | Offline app-shell and runtime caching |

## Structured archive content

`data/archive.js` defines catalogue records and their stable IDs. Long-form visitor content, creative writing, research claims, testimony and source citations are stored in `data/documents.json`. Catalogue records open that content through `documentId`, and full-text search indexes the same structured documents.

**Status:** Experimental and actively maintained.
