# M44.15 — Legacy ESM test-contract reconciliation

**Branch:** `game-design`  
**Status:** accepted — test-contract reconciliation and test-only retirement complete  
**Reviewed baseline:** `94ee07cb2037453e5ff616282b4b2e7c3ec967ae` (before generated-index/shell synchronization commits)  
**Production runtime changes:** none  
**Owner correction:** JH-UI-001 reviewed; HOME, Escape, machine dialog, focus and save ownership boundaries remain unchanged.

## Decision

The two legacy test files and their helper exercise the former standalone ESM game application, not the current Cabinet Host production runtime. Their useful domain-level invariants are covered by tests and validators for the classic production engine, current Cabinet Host, persistent save adapter and actual browser route.

M44.15 retires the obsolete test contracts and their exclusively used helper. It does **not** delete `js/game/app.mjs`, `core.mjs`, `save.mjs` or `entry.mjs`; that is a separate M44.16 production/test source cleanup gate. It also does not remove any old ESM save keys, migration compatibility code or manually-authored legacy-format fixtures in `tests/game-engine-save.test.mjs`.

## 1. `tests/game-core.test.mjs` — 14 legacy unit tests

| Legacy contract | Current owner / replacement evidence | Disposition |
| --- | --- | --- |
| Old ESM world validation and stable archive references | `scripts/validate-game.mjs`, `tests/game-engine-core.test.mjs` current composite-world/schema checks, `tests/game-engine-core.test.mjs` invalid content and unknown condition-reference rejection | Retire old `validateWorld` API tests; keep active validator/engine checks |
| Invalid archive IDs and scene exits | Current engine creation validates references before runtime; `tests/game-engine-core.test.mjs` rejects invalid configuration and unknown condition references; production `scripts/validate-game.mjs` validates authored world | Covered by current source-of-truth validation |
| Scene entry and reliable return | `tests/game-engine-core.test.mjs`: declared exits, return-to-start semantics, progress retention; `tests/cabinet-host-interaction.test.mjs`: machine context/return path | Covered |
| Archive inspection without copying records into game inventory | `tests/game-engine-core.test.mjs`: current-scene inspection and canonical archive IDs; `tests/cabinet-host-interaction.test.mjs`: opening/returning from archive records and preserving viewed source IDs | Covered |
| Idempotent collection and item use | `tests/game-engine-core.test.mjs`: location-aware collection, repeat-safe collection and use-target contract; `tests/cabinet-host-interaction.test.mjs`: physical MEMORY delivery and duplicate-pickup behavior | Covered |
| Three Marks progression, live conditions and rewards | `tests/game-engine-core.test.mjs`: active, locked, ready, misaligned, complete and reward state, including mechanism/save import; `tests/cabinet-host-interaction.test.mjs`: live relay recheck and unavailable feedback; `tests/game-storage-domain-integration.test.mjs`: mechanism state persists in isolated game save | Covered by broader production-state tests |
| Deterministic LISTEN/OPERATE progression | `tests/game-engine-core.test.mjs`: authored action conditions and deterministic mechanism transitions; `tests/cabinet-host-interaction.test.mjs`: LISTEN/COMPARE state and live-scene/scroll preservation | Covered |
| Interpretive Field Impressions and local setting separation | `tests/game-engine-core.test.mjs`: bounded Field Impressions, limits, truth layer, event notification, reload and 100-entry history; `tests/cabinet-host-interaction.test.mjs`: actual Notebook form, save and focus/return; `tests/audio-session.test.mjs`: global mute semantics | Covered. The legacy standalone-only `setGameSetting(reducedMotion)` API is not a current game-engine feature; the current shell/media reduced-motion contract is tested by its owning UI/browser suite. Preserve `reducedMotion` while importing old snapshots. |
| Malformed notes and unknown source IDs | `tests/game-engine-core.test.mjs`: production save import rejects unknown archive evidence and invalid Notebook provenance; runtime validator rejects malformed saves | Covered |
| Version-0 save migration | `tests/game-engine-save.test.mjs`: version-zero primary migration; separate manually authored ESM-format fixtures test import from old namespace | Covered |
| Corrupt primary / last valid backup | `tests/game-engine-save.test.mjs`: corrupt primary recovery, invalid backup diagnostics, preservation of raw data | Covered |
| Previous backup and future-version read-only behavior | `tests/game-engine-save.test.mjs`: last-known-good backup, future-version preservation and read-only state | Covered |
| Reset isolation | `tests/game-engine-save.test.mjs` and `tests/game-storage-domain-integration.test.mjs`: reset clears only game keys and preserves receipts, Collection, Museum and machine domains | Covered |

The previous ESM `save.mjs` tests did not prove the canonical production save converter: that converter is independently implemented by `js/game-save.js`. The current production migration tests intentionally build legacy-format fixture values and verify original bytes/keys remain unchanged, primary and backup precedence, semantic quest re-evaluation, unsupported-save preservation and one-time import receipt behavior. These tests remain.

## 2. `tests/game-integration.test.mjs` — four legacy integration tests

| Legacy test | Current evidence | Disposition |
| --- | --- | --- |
| Full standalone Forecourt / Return Channel / Three Marks / Notebook / reload scenario through `app.mjs` and old standalone DOM IDs | `tests/game-engine-core.test.mjs`, `tests/game-engine-save.test.mjs`, `tests/game-storage-domain-integration.test.mjs`, `tests/cabinet-host-interaction.test.mjs`, `scripts/browser-qa.mjs` and `scripts/navigation-qa.mjs` cover the current production runtime, real Cabinet Host API, persistence, visitor domains, desktop/mobile route and return behavior | Retire the old standalone-UI harness. Do not recreate its second DOM or UI contract |
| Retired `game.html` redirects to `index.html` and current action bank exists | `tests/cabinet-entry.test.mjs` | Duplicate; retain current entry test |
| ArrowLeft/ArrowRight traverses old `.game-hotspot` controls | The standalone `.game-hotspot` application is no longer mounted. Current game interactions use the machine's physical selector buttons and the separate B1–B8 action bank; active host and desktop/mobile browser tests cover the current controls | Retire obsolete standalone-specific keyboard contract; do not add old hotspots or arrow navigation back into production |
| Canonical host instantiates the public factory API | `tests/cabinet-entry.test.mjs` and `tests/machine-host-architecture.test.mjs` | Duplicate; retain current entry/architecture tests |

## 3. Fake-browser helper ownership

A repository-wide test-source scan found `tests/helpers/fake-game-browser.mjs` is used only by `tests/game-integration.test.mjs`. No other test imports `createFakeGameBrowser` or `createFakeStorage`. Its `loadApp()` dynamically imports `js/game/app.mjs`; all of its old DOM fixtures exist solely to simulate the retired standalone interface.

The helper can therefore be removed with the two test files in this test-only milestone. The shared production-host test fixtures in `tests/cabinet-host-interaction.test.mjs` and `tests/helpers/browser-harness.mjs` remain untouched.

## 4. Files retired in M44.15

- `tests/game-core.test.mjs`
- `tests/game-integration.test.mjs`
- `tests/helpers/fake-game-browser.mjs`

Files explicitly retained:
- `tests/game-engine-core.test.mjs`
- `tests/game-engine-save.test.mjs`, including manually-authored legacy ESM migration snapshots
- `tests/cabinet-host-interaction.test.mjs`
- `tests/cabinet-entry.test.mjs`
- `tests/game-storage-domain-integration.test.mjs`
- `tests/machine-host-architecture.test.mjs` production-isolation guard
- `js/game-save.js` and its old-key import adapter
- `js/game/app.mjs`, `js/game/core.mjs`, `js/game/save.mjs` and `js/game/entry.mjs` (not retired in this milestone)

## 5. Acceptance boundary

M44.15 is accepted only after full Node regression, production game/experience validation, generated shell and document-index checks, archive/reference/media validation, and desktop/mobile Chromium/navigation workflows pass on the exact post-deletion head.

No production runtime, UI, canonical archive record, media asset, save schema or migration behavior is changed by M44.15. If any replacement coverage fails, restore the corresponding test contract before deleting its implementation dependency.

**Next gate:** M44.16 — source/reference audit and separately-reviewed removal of now-unreferenced standalone ESM runtime modules. Do not combine that source deletion with the M44.15 test-retirement commit. Keep the production legacy-save converter and its migration fixtures.


## 6. M44.15 implementation and exact-head acceptance

**Status:** accepted — the three superseded test-only files were removed; no production ESM runtime file was deleted.

Deletion commits on `game-design`:
- `ce8ef384d24e4539b3a888c7de935a50890bd9fc` — remove `tests/game-integration.test.mjs`.
- `8efa392e0cdedb32098b87960acf2fc079027561` — remove its now-unreferenced `tests/helpers/fake-game-browser.mjs`.
- `55ceed20db48d6b7ff40ac7e0d64acec5e19f187` — remove `tests/game-core.test.mjs`.

The archive run regenerated/checked the public source outputs. During this pass, the generated offline shell fingerprint and trailing-comma normalization, media manifest for eight edited photo assets, and compact document search index were synchronized with their builders. This was generated-output maintenance; no media content was edited in M44.15.

Exact-head QA baseline [#1210](https://github.com/ilyaminineli/jihanki-site/actions/runs/49938864373) passed **330/330** regression tests. Exact-head Archive/Browser [#3175](https://github.com/ilyaminineli/jihanki-site/actions/runs/49938864493) passed both jobs: production game **71/71**, focused validation **6/6**, full regression **330/330**, generated shell and document indexes (27 public docs / 18 events), interface, archive/reference integrity (384 runtime records), media manifest (365 assets), desktop/mobile Chromium (zero errors and warnings), and navigation **14/14**. Browser artifact: [`jihanki-browser-qa-3175`](https://github.com/ilyaminineli/jihanki-site/actions/runs/49938864493/artifacts/17064022479).

## 7. M44.16 boundary

M44.15 did not delete `js/game/app.mjs`, `js/game/core.mjs`, `js/game/save.mjs` or `js/game/entry.mjs`. Their production absence is guarded, and the retired tests that imported them are now gone. M44.16 must perform a fresh source, script, documentation and generated-shell reference audit before separately deleting those runtime files.

Keep the classic `js/game-save.js` converter, old storage-key readers and migration receipt. Do not remove or rewrite the fixtures in `tests/game-engine-save.test.mjs`; those protect real visitor data compatibility.
