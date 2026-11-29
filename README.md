# JIHANKI

**JIHANKI (自販機)** is an interactive memory archive presented through a Japanese vending machine.

The archive brings together photographs, field recordings, music, video, documents, travel notes and the relationships between them. The machine is the way visitors encounter those materials.

The project began during the July 2026 stay of Ilya Minin (Eli) and Takismana at SAIKONEON, near Lake Saiko in Yamanashi, Japan. Ordinary vending machines, roads, forests, tunnels, shrines and small settlements became part of the archive.

- **Live site:** https://ilyaminineli.github.io/jihanki-site/
- **Repository:** https://github.com/ilyaminineli/jihanki-site
- **Residency:** https://saikoneon.com/

## Visiting the archive

The eight physical selectors open the main catalogue: photographs, video, music, sound, UTAU, documents, notes and performances.

Search, chronology and the memory map offer other ways to find material and follow documented relationships. My Collection, receipts and shelves are kept locally in the visitor's browser. Sound Lab provides a separate space for listening and live mixing.

Optional experiences remain small and source-based. There are no XP levels, leaderboards, streaks, daily missions or requirements to complete the archive.

A photograph does not need a story to be worth keeping. A title, date, place name or one short sentence may be enough. Some fragments remain unexplained.

## Design

JIHANKI is designed as a physical archive interface, not a generic dashboard or a retro terminal theme. The cabinet artwork supplies the machine's material character. Archive text remains readable, source photographs keep their original appearance, and the monochrome interface stays subordinate to the material it presents.

Typography has separate roles: VT323 for selected machine readouts, DotGothic16 for compact Japanese machine labels, Zen Antique for Japanese editorial text, and readable system/editorial faces for English interface and archive content.

See [the design principles](documents/design/JIHANKI-ANALOG-DESIGN-SYSTEM.md), [machine geometry](documents/architecture/MACHINE-GEOMETRY.md) and [runtime overview](documents/architecture/RUNTIME-OVERVIEW.md).

## Local development

The site is static. It does not require a framework, package build step, backend or visitor account.

Run a local HTTP server from the repository root:

```bash
python -m http.server 8000
```

Open http://localhost:8000/.

Run the maintained repository checks:

```bash
node scripts/build-media-manifest.mjs --check
node scripts/validate-archive.mjs
node scripts/validate-interface.mjs
```

The manifest command checks media paths, sizes and Git blob fingerprints. The archive validator checks catalogue records, stable IDs, category mapping, stock states, local paths, typed relationships, manifest coverage, HTML IDs, runtime script references and Markdown links. The interface validator checks stylesheet and offline-cache references, fixed machine geometry, the square sound control, primary navigation and retired feature paths.

GitHub Actions also checks JavaScript syntax and runs the maintained validators. Physical iOS Safari and Android Chrome testing is still required before a release.

## Repository map

| Path | Purpose |
| --- | --- |
| `index.html` | Physical machine shell, its fixed-coordinate controls and artifact viewer |
| `css/machine-shell.css` | Fixed cabinet artwork layout, physical hit targets and CRT shell |
| `css/archive-system.css` | Archive panels, collection, map and creative tools |
| `css/jihanki-analog.css` | Shared typography, visual tokens and cross-module treatments |
| `css/chronology.css` | Chronology and original-date browsing |
| `css/sound-lab.css` | Sound Lab and Listening Room |
| `css/memory-map.css` | Geographic memory map and relationship presentation |
| `css/collection.css` | Personal collection, saved works and shelves |
| `data/archive.js` | Archive catalogue and record metadata |
| `data/media-manifest.json` | Local media integrity manifest |
| `js/` | Runtime behavior, loaded in dependency order from `index.html` |
| `documents/notes/` | Travel records, editorial notes and the maintained identification register |
| `documents/research/` | Internal photo-intake provenance, unresolved questions and concept history |
| `documents/design/` | Visual identity and design principles |
| `documents/architecture/` | Runtime structure and physical machine geometry |
| `documents/roadmap/` | Development history and planned maintenance |
| `media/` | Source photographs, audio, music and video |
| `assets/` | Machine artwork and geographic reference artwork |
| `projects/` | Standalone project dossiers |
| `scripts/` | Repository validation and media-manifest tools |
| `sw.js` | Offline shell and runtime cache |

## Preservation rules

1. Keep stable archive IDs when correcting titles, media or metadata.
2. Do not invent capture dates, GPS coordinates, locations, routes, authorship or provenance.
3. Preserve uncertainty where the source does not establish an exact place or date.
4. Keep original media masters unchanged; create web derivatives separately.
5. Keep visitor collection, receipts and preferences in the browser unless a separately approved backend and consent model is introduced.
6. Do not turn internal research, intake prompts or implementation notes into public archive entries without deliberate editorial review.
7. Preserve the original wording of first-person accounts and source material. Interface typography changes are not a reason to rewrite archival text.

**Status:** Experimental and actively maintained.
