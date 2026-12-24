# M44.16 — Legacy ESM runtime retirement

**Branch:** `game-design`  
**Status:** accepted — unmounted standalone runtime cluster removed  
**Exact-head commit:** `e9fc34354d3728b4bb85c1edf20e9035e599b42e`  
**Production engine:** classic engine loaded by `index.html`  
**Active ESM host:** `js/game/cabinet-host.mjs` + `js/game/action-map.mjs`  
**Production runtime changes:** none; only four unmounted standalone ESM files deleted

## 1. Reference audit

The M44.12/M44.15 source graph was rechecked after retirement of the old standalone test suite. No active HTML entry point, module import, script, test, validator, build script or offline-shell dependency references the four files.

Before deletion, the only remaining internal import relationships were:

- `js/game/app.mjs` imported `./core.mjs` and `./save.mjs`.
- `js/game/save.mjs` imported `./core.mjs`.
- `js/game/core.mjs` had no further application-module dependency.
- `js/game/entry.mjs` had no in-repository import or script reference.

The paths remain listed as negative assertions in `tests/machine-host-architecture.test.mjs`. That test checks that legacy modules cannot enter the canonical `index.html`, active Cabinet Host import graph or generated offline shell; it does not import the deleted files. Historical project notes and role handoffs may still mention their old names as provenance, not as executable references.

## 2. Deleted source files

| File                | Change                                         | Commit                                     |
| ------------------- | ---------------------------------------------- | ------------------------------------------ |
| `js/game/app.mjs`   | Removed retired standalone UI/controller       | `2af8ea7e76aee6fc2137ac8991c6026a355df54f` |
| `js/game/save.mjs`  | Removed retired standalone save implementation | `548e54adb4fbf9e9a41a9de851be70a38910c6c2` |
| `js/game/core.mjs`  | Removed retired standalone engine core         | `a39e82a3d0b6ace9bb7d74fdcc53a7b3538b0dbf` |
| `js/game/entry.mjs` | Removed unreferenced standalone entry helper   | `e9fc34354d3728b4bb85c1edf20e9035e599b42e` |

The deletions followed M44.15's separate removal of the two old ESM test files and their exclusive fake-browser helper. No replacement standalone application or parallel engine was created.

## 3. Compatibility boundary retained

Deleting the old modules does **not** delete, rename or rewrite old visitor save data.

The active classic `js/game-save.js` continues to:

- read the old ESM primary, backup and recovery keys (`jihanki.game.save.v1`, `jihanki.game.save.backup.v1`, `jihanki.game.save.recovery.v1`);
- validate and map supported old-format saves into the current production engine state;
- preserve old source bytes and unsupported/future-version values;
- record the one-time migration receipt under `jihanki.game-engine.legacy-esm-import.v1`; and
- give an existing production save/backup/recovery the established precedence.

The current migration tests and manually-authored legacy fixtures remain in `tests/game-engine-save.test.mjs`. The production keys, current save schema, receipt semantics, source preservation, and migration test coverage are unchanged.

## 4. Exact-head verification

The final source-retirement head is [`e9fc343`](https://github.com/ilyaminineli/jihanki-site/commit/e9fc34354d3728b4bb85c1edf20e9035e599b42e).

- QA baseline [#1218](https://github.com/ilyaminineli/jihanki-site/actions/runs/49939475219): **330/330** regression tests passed.
- Archive/Browser [#3183](https://github.com/ilyaminineli/jihanki-site/actions/runs/49939475222): both jobs passed.
  - Production game tests **71/71**.
  - Focused machine/game validation **6/6**.
  - Full regression suite **330/330**.
  - Generated offline shell and document indexes passed; **27 public documents** and **18 dated events** indexed.
  - Interface validation passed.
  - Archive/reference integrity passed for **384 runtime archive records**.
  - Media manifest current at **365 assets**.
  - Desktop/mobile Chromium: zero errors and zero warnings.
  - Navigation QA: **14/14**.
  - Browser artifact: [`jihanki-browser-qa-3183`](https://github.com/ilyaminineli/jihanki-site/actions/runs/49939475222/artifacts/17064632852).

## 5. Disposition and next boundary

M44.16 is accepted. The legacy standalone ESM runtime cluster is removed. The classic production engine, Cabinet Host, shared action map, machine controller, audio owners, world data and save migration adapter remain unchanged.

The legacy save namespace is now **compatibility data only**, not a live runtime implementation. Do not delete the old storage-key reader or migration fixtures without a separate owner-approved data-retention decision and migration evidence.

No JH-UI-001 corrections are marked solved or deferred by this source-retirement work. Human/player, physical-device, screen-reader, audible-output and owner visual acceptance remain independent gates.
