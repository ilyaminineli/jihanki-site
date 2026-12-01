# JIHANKI

JIHANKI (自販機) is an interactive memory archive presented through a Japanese vending machine.

The project began during the July 2026 stay of Eli Minin Eli and Takismana at SAIKONEON, near Lake Saiko in Yamanashi, Japan.

- [Visit the archive](https://ilyaminineli.github.io/jihanki-site/)
- [Source repository](https://github.com/ilyaminineli/jihanki-site)
- [SAIKONEON](https://saikoneon.com/)

## The archive

The eight physical selectors open photographs, video, music, sound, UTAU, documents, notes and performances. Search, Chronology and Memory Map provide other ways to find records.

**The game is being developed inside this same machine.** The approved architecture keeps the original cabinet as the persistent player-facing environment and presents internal game-world scenes inside its CRT/screen. The visitor must not navigate to a separate game application. `game.html` is a historical standalone prototype, not the approved player-facing game destination; see [the Machine Integration Contract](./docs/project/JIHANKI_MACHINE_INTEGRATION_CONTRACT.md). The game can maintain its own local progression state while continuing to use the canonical archive and machine controls.

My Collection, saved works, shelves and receipts stay in the visitor's browser. Sound Lab builds semi-automatic mixes from field textures and effects, while event-specific voice recordings are kept in a dated listening collection. Archive Listening remains a separate catalogue for the site's musical works.

## Repository map

| Path | Contents |
| --- | --- |
| `index.html` | Sole player-facing JIHANKI application: persistent cabinet, physical hit areas, CRT, archive and machine-hosted gameplay |
| `game.html` | Historical standalone prototype; not an approved game entry point and to be retired after reusable logic/content is integrated into the cabinet |
| `assets/` | Cabinet artwork, placeholder and geographic reference artwork |
| `data/archive.js` | Stable visitor-facing catalogue records and media references |
| `data/documents.json` | Long-form archive documents, project dossiers, claims and citations |
| `data/media-manifest.json` | Exact inventory of files under `media/` |
| `data/game/` | Structured world, scene, object and quest definitions |
| `data/game-soundscape.json` | Shared-audio soundscape handoff for the first game scene |
| `media/` | Source photographs, audio, music and video |
| `js/` | Archive, map, collection, audio, relationship and navigation modules |
| `js/game/` | Modular game-state and scene logic to be integrated into the existing cabinet/CRT; not a separate player-facing application |
| `css/` | Active machine/archive styles and retained view-specific CSS extraction sources |
| `projects/aokigahara/` | Standalone FUJI SONIC PI / AOKIGAHARA dossier |
| `docs/` | Art-game direction, the binding machine-integration contract, agent prompts, collaborator handoffs and implementation records |
| `scripts/` | Media-manifest generation and integrity/interface validators |
| `tests/game-core.test.mjs` | Deterministic game-state and save tests |
| `docs/implementation/archive/CABINET_FORECOURT_IMPLEMENTATION_HISTORICAL.md` | Game architecture decisions, save model and implementation notes |
| `docs/qa/CABINET_FORECOURT_PLAYTEST_GUIDE.md` | Collaborator playtest protocol |
| `docs/sound/CABINET_FORECOURT_SOUND_DESIGN.md` | Audio provenance, shared mute contract and sound cues |
| `.github/workflows/validate-archive.yml` | Automated Node syntax and archive validation |
| `sw.js` | Offline app-shell and runtime caching |

## Structured archive content

`data/archive.js` defines catalogue records and their stable IDs. Long-form visitor content, creative writing, research claims, testimony and source citations are stored in `data/documents.json`. Catalogue records open that content through `documentId`, and full-text search indexes the same structured documents.

**Status:** Experimental and actively maintained.
