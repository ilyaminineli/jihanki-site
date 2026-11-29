# JIHANKI roadmap

Implemented milestones and project maintenance.

## Foundations

| Milestones | Focus |
| --- | --- |
| [M35–M40](./ROADMAP.md) | Machine state, media preservation, archive validation, accessibility and visitor continuity |
| [M41–M50](./M41-M50-IMPLEMENTATION-MAP.md) | Media delivery, discovery, geography, collection, audio and Chronology |
| [M67–M72](./M67-M72-LIMINAL-EXPLORATION.md) | Place integrity and optional archive experiences |

## Interface refinement

| Milestone | Focus | Status |
| --- | --- | --- |
| [M73](./M73-HOME-AND-CHRONOLOGY-CLARITY.md) | Home navigation and Chronology | Implemented |
| [M74](./M74-VISUAL-IDENTITY-AND-REPOSITORY-REFINEMENT.md) | Visual identity and repository structure | Implemented |
| [M75](./M75-INTERFACE-AND-EDITORIAL-CLEANUP.md) | Controls, media audio, navigation and editorial cleanup | Complete |

## Checks

```bash
node scripts/build-media-manifest.mjs --check
node scripts/validate-archive.mjs
node scripts/validate-interface.mjs
```

GitHub Actions runs the manifest, archive, interface and JavaScript syntax checks.
