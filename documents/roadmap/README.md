# JIHANKI roadmap

The roadmap records implemented work and current maintenance. Completed milestones do not imply that their runtime modules are obsolete.

## Foundations

| Milestones | Focus |
| --- | --- |
| [M35–M40](./ROADMAP.md) | Machine integrity, media preservation, validation, accessibility and visitor continuity |
| [M41–M50](./M41-M50-IMPLEMENTATION-MAP.md) | Media, discovery, geography, collection and audio |
| [M67–M72](./M67-M72-LIMINAL-EXPLORATION.md) | Place integrity and optional archive experiences |

## Interface refinement

| Milestone | Focus | State |
| --- | --- | --- |
| [M73](./M73-HOME-AND-CHRONOLOGY-CLARITY.md) | Home navigation and Chronology | Implemented |
| [M74](./M74-VISUAL-IDENTITY-AND-REPOSITORY-REFINEMENT.md) | Visual system and repository structure | Initial redesign implemented |
| [M75](./M75-INTERFACE-AND-EDITORIAL-CLEANUP.md) | Control placement, media audio ducking, navigation recovery, hierarchy and editorial cleanup | Implemented; manual device review remains |

## Current work

M75 removes template-like interface habits without adding new features. It covers the sound control, map-return path, Chronology and shared metadata treatment, plus concise project documentation and code comments.

The next priorities are manual desktop and mobile review, archive/media integrity and source-aware relationship checks. Do not add new mechanics merely because the existing roadmap has been completed.

## Checks

```bash
node scripts/build-media-manifest.mjs --check
node scripts/validate-archive.mjs
node scripts/validate-interface.mjs
```

GitHub Actions runs these checks and JavaScript syntax validation. Physical device and browser review remains manual.
