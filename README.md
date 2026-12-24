# JIHANKI

JIHANKI (自販機) is an exploratory art game and interactive memory archive presented through a Japanese vending machine. The archive is the world and source material of the game; the machine's existing systems are how visitors explore it.

The project began during the July 2026 stay of Eli Minin Eli and Takismana at SAIKONEON, near Lake Saiko in Yamanashi, Japan.

- [Visit the archive](https://ilyaminineli.github.io/jihanki-site/)
- [Source repository](https://github.com/ilyaminineli/jihanki-site)
- [SAIKONEON](https://saikoneon.com/)

## Experience

The eight physical selectors open the following: photographs, videos, music, sounds, UTAU, documents, notes and performances. Other parts of the cabinet provide access to the Memory Map, Chronology, Search function, record relationships, Collection, receipts, the integrated Acoustic Field Sound Lab, Memory Traces and Maintenance settings.

Jihanki itself is the game. While the CRT shows archive records, machine interiors, clues, investigations and service views, the original cabinet remains on screen. Visitors can explore the cabinet.

Saved works, shelves, receipts, visitor history and acoustic traces are stored in the browser. The Sound Lab is an integrated acoustic field in which recordings are navigated by canonical place and archive relationships. They are loaded into a three-source experimental instrument and preserved as local traces. Event recordings retain their dates and context, while composed musical releases remain in the music archive.

<!-- ## Repository map

| Path                                                                         | Contents                                                                                                                           |
| ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `index.html`                                                                 | Sole player-facing JIHANKI application: persistent cabinet, physical hit areas, CRT, archive and machine-hosted gameplay           |
| `robots.txt` / `sitemap.xml`                                                 | Crawler access and canonical public-page discovery                                                                                 |
| `game.html`                                                                  | Compatibility redirect to `index.html`; not a playable game destination                                                            |
| `assets/`                                                                    | Cabinet artwork, placeholder and geographic reference artwork                                                                      |
| `data/archive/collections/*.js`                                              | Canonical catalogue records split by the original nine source groups; stable IDs and media references                              |
| `data/archive.js`                                                            | Compatibility entrypoint exposing the original `window.ARCHIVE` and `window.JIHANKI_ARCHIVE` APIs                                  |
| `data/documents/index.json`                                                  | Canonical manifest mapping stable document IDs to individual bodies and editorial sidecars                                         |
| `data/documents/` and `data/events/`                                         | Function-organised documents and date-organised event accounts                                                                     |
| `data/documents/search-index/` / `data/events/index.json`                | Generated visitor search terms and event/date projection                                                                           |
| `data/editorial/documents/`                                                  | Source provenance, claims and citation sidecars used for integrity checks, not visitor rendering                                   |
| `data/media-manifest.json`                                                   | Exact inventory of files under `media/`                                                                                            |
| `data/game/`                                                                 | Structured world, scene, object and quest definitions                                                                              |
| `data/game-soundscape.json`                                                  | Shared-audio soundscape handoff for the first game scene                                                                           |
| `media/`                                                                     | Source photographs, audio, music and video                                                                                         |
| `js/`                                                                        | Archive, map, collection, audio, relationship and navigation modules                                                               |
| `js/game/`                                                                   | Cabinet host adapter plus an unmounted legacy ESM app/core/save path; see the M11 runtime map                                      |
| `css/`                                                                       | Active machine/archive styles and retained view-specific CSS extraction sources                                                    |
| `projects/aokigahara/`                                                       | Standalone FUJI SONIC PI / AOKIGAHARA dossier                                                                                      |
| `docs/`                                                                      | Artistic direction, living-archive research/specification, milestones, authoring guides, agent workflow and implementation records |
| `scripts/`                                                                   | Media-manifest generation and integrity/interface validators                                                                       |
| `tests/game-core.test.mjs`                                                   | Legacy ESM state/save regression tests retained pending M11 runtime/save consolidation                                             |
| `docs/implementation/archive/CABINET_YARD_IMPLEMENTATION_HISTORICAL.md` | Game architecture decisions, save model and implementation notes                                                                   |
| `docs/qa/CABINET_YARD_PLAYTEST_GUIDE.md`                                | Collaborator playtest protocol                                                                                                     |
| `docs/sound/CABINET_YARD_SOUND_DESIGN.md`                               | Audio provenance, shared mute contract and sound cues                                                                              |
| `.github/workflows/validate-archive.yml`                                     | Automated Node syntax and archive validation                                                                                       |
| `sw.js`                                                                      | Offline app-shell and runtime caching                                                                                              | -->

<!--
## Structured archive content

`data/archive/collections/*.js` contains the canonical catalogue records, separated into the original nine source groups. `index.html` loads those modules before `data/archive.js`, which reconstructs the original stable global APIs for existing consumers. Edit the owning collection module, not the adapter. Long-form visitor content lives in one JSON body per document under `data/documents/` or `data/events/`, located by `data/documents/index.json`. The visitor reader loads a body only when its record is opened; public search uses alphabetic document shards and compact Unicode n-gram bitmask postings under `data/documents/search-index/`. Source provenance, claims and citations are retained in editorial sidecars under `data/editorial/documents/` and excluded from visitor rendering and search.

                                     | -->

**Status:** Experimental and actively maintained.

<!-- ## Project documentation

Start with the [documentation index](docs/README.md). The current experience direction is the [Living Archive and Systemic Experience Research](docs/design/research/2026-12-05-JIHANKI-LIVING-ARCHIVE-REINVENTION-RESEARCH.md), its [design specification](docs/superpowers/specs/2026-12-05-jihanki-living-archive-design.md), and the [M11–M17 implementation plan](docs/superpowers/plans/2026-12-05-jihanki-living-archive-plan.md). For current boot/runtime ownership and visitor navigation, use the [Runtime and Visitor Experience Map](docs/implementation/RUNTIME_AND_VISITOR_EXPERIENCE_MAP.md). Content contributors should begin with the [authoring guide](docs/authoring/README.md). -->
