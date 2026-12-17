# M44.12 — Legacy ESM runtime and save retirement audit

**Branch:** `game-design`  
**Status:** audit complete — production/runtime boundary confirmed; retirement candidates identified  
**Audited head:** `96186f49b252b66ac82b2b86dd2daa5d9086f59a`  
**Exact-head verification:** [Archive/Browser run #3151](https://github.com/ilyaminineli/jihanki-site/actions/runs/49923720191) and [QA baseline #1187](https://github.com/ilyaminineli/jihanki-site/actions/runs/49923720294) both passed. The archive job reports 347/347 full regression tests, archive/reference integrity across 384 runtime records, 365 media assets, and desktop/mobile browser QA with 14/14 navigation checks.  
**Production changes:** none  
**Owner-correction review:** read the owner-correction index and full JH-UI-001 brief. This audit preserves the machine-owned HOME/dialog and game-save boundaries; no correction item is marked SOLVED or DEFERRED.

## Decision

The mounted application uses the classic production game engine and the ESM Cabinet Host adapter. The older standalone ESM game application is not part of the production page or generated offline shell. Its remaining references are test-only.

**Do not delete the ESM application/core/save files in this audit.** Their use by the legacy fake-browser and direct unit suite must first be replaced, retired, or explicitly retained as a quarantined historical compatibility suite. The audit does establish that the old ESM save implementation is not required by the production migration path: the classic production save adapter contains an independent legacy-snapshot converter and preserves the original storage keys.

The service-worker and product compatibility boundary is different from the old runtime code:

- The old ESM renderer/engine modules are not loaded by the production application.
- Existing visitors' old ESM save records may still exist in browser storage and must remain importable.
- The old save keys must not be deleted, rewritten or cleared by removing the obsolete runtime modules.

## 1. Production boot and module graph

The canonical entry point is `index.html`. Its current sequence loads the classic game dependencies before the module host:

```text
index.html
  ├─ js/game-conditions.js
  ├─ js/game-state.js
  ├─ js/game-save.js
  ├─ js/game-engine.js
  └─ js/game/cabinet-host.mjs
       └─ js/game/action-map.mjs
```

The classic `js/game-engine.js` exposes `window.JIHANKI_GAME_ENGINE`. The production `js/game/cabinet-host.mjs` imports only the shared `action-map.mjs` module and creates/uses the classic engine through that global. It does not import `app.mjs`, `core.mjs` or `save.mjs`.

The generated `sw-shell.js` includes `js/game/cabinet-host.mjs` and `js/game/action-map.mjs`. It does **not** include the old ESM application, core, save or entry module. The `game.html` compatibility page redirects to `index.html`; it is not a second game runtime.

Relevant source identities at the audited head:

| File                       | Blob SHA                                   | Production disposition                                              |
| -------------------------- | ------------------------------------------ | ------------------------------------------------------------------- |
| `index.html`               | `e601d46436d48453777c3ea0a7a36e3ba63006f2` | Sole player-facing entry point                                      |
| `js/game-conditions.js`    | `8394f9416671c8637c38ea0fe888c309ecf499be` | Active classic dependency                                           |
| `js/game-state.js`         | `e5bf20c0cee0defc61b17d5b457feea77bcf7ae1` | Active classic state owner                                          |
| `js/game-save.js`          | `d68a8961f60596f3ceb9802139f20a81981e3ae1` | Active classic save and migration owner                             |
| `js/game-engine.js`        | `aceb7fc0a2be977ce105d39448bb9363cea3d52c` | Active classic engine                                               |
| `js/game/cabinet-host.mjs` | `d0ff3e5cd2aa5c4206facad6cceda977dd57f08d` | Active integrated CRT host                                          |
| `js/game/action-map.mjs`   | `754f57d68f799101f4b808437ca068c6709d23e4` | Active host dependency                                              |
| `sw-shell.js`              | `2ee06f9d2e50ddce3d33d6105a9acaa250747856` | Includes only the active host/action-map modules from this ESM area |

## 2. Legacy ESM application graph and remaining references

The old module graph is:

```text
tests/game-integration.test.mjs
  └─ tests/helpers/fake-game-browser.mjs
       └─ dynamic import: js/game/app.mjs
            ├─ js/game/core.mjs
            └─ js/game/save.mjs
                 └─ js/game/core.mjs

tests/game-core.test.mjs
  ├─ direct import: js/game/core.mjs
  └─ direct import: js/game/save.mjs

tests/game-action-bank-handoff.test.mjs
  └─ reads js/game/core.mjs for a legacy WAIT-action assertion
```

The source/test/build reference review covered the repository's JavaScript modules, game-focused tests and helpers, build/validation scripts, `index.html`, `game.html`, both Actions workflows and the generated offline shell.

File dispositions:

| File                       | References found                                                                                                       | Disposition                                                                                                  |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `js/game/app.mjs`          | Loaded dynamically only by `tests/helpers/fake-game-browser.mjs`; imports old core/save                                | Unmounted legacy UI; retire only with its fake-browser test dependency                                       |
| `js/game/core.mjs`         | Imported by old app and old save; imported directly by `tests/game-core.test.mjs`; read by one static WAIT-action test | Unmounted legacy engine core; remove only after test coverage reconciliation                                 |
| `js/game/save.mjs`         | Imported by old app and directly by `tests/game-core.test.mjs`; owns the old ESM save API/keys                         | Unmounted legacy save implementation; not used by the live migration adapter                                 |
| `js/game/entry.mjs`        | No reference found in the scanned executable source, tests, scripts, HTML entry points or service-worker shell         | Unreferenced cleanup candidate; verify external/document references, then remove in a separate narrow commit |
| `js/game/action-map.mjs`   | Imported by active Cabinet Host and used directly by focused tests; listed in generated shell                          | Active module; retain                                                                                        |
| `js/game/cabinet-host.mjs` | Loaded by `index.html`, included in generated shell, exercised by production browser/host tests                        | Active module; retain                                                                                        |

The legacy integration test does still execute a broad old standalone UI flow. That is valuable as historical coverage, but it is not evidence that the old UI is mounted in the current cabinet. Its current fixture uses the retired standalone DOM IDs and writes the legacy `jihanki.game.save.v1` key. The same file also contains assertions about the canonical entry point; those assertions should be preserved in an active-host architecture test if the old harness is retired.

The old core suite is likewise a direct test of the unmounted functional engine, not the production engine. The current classic runtime has its own engine/core/save, host-interaction, storage-domain, route-diversity and browser suites. Before removing the old suite, compare each meaningful legacy-only invariant against those current tests; do not delete tests just to make the file graph look clean.

## 3. Save migration and compatibility boundary

The old ESM implementation used these keys:

- `jihanki.game.save.v1`
- `jihanki.game.save.backup.v1`
- `jihanki.game.save.recovery.v1`

The active classic save owner in `js/game-save.js` explicitly retains these as migration inputs. It also maintains the separate migration receipt `jihanki.game-engine.legacy-esm-import.v1` and the current production keys:

- `jihanki.game-engine.save.v1`
- `jihanki.game-engine.backup.v1`
- `jihanki.game-engine.recovery.v1`

The production adapter reads legacy primary and backup snapshots only when no current production save/backup/recovery takes precedence. It validates the legacy envelope/version/world, maps legacy field names into the current engine state, resolves old `usedSpotIds` to current `usedObjectTargets`, normalizes Notebook/event entries, recomputes quest progress against current conditions, records dropped data, and writes the new production save. It leaves the source legacy keys untouched and records a one-time migration disposition.

The active `tests/game-engine-save.test.mjs` does not import the legacy ESM save module to perform this migration. It constructs frozen legacy-format snapshots itself and tests the classic production adapter for:

- successful primary migration and preservation of the original bytes;
- semantic re-evaluation of legacy quest completion when the current proof conditions are not met;
- fallback to a valid legacy backup when the primary is corrupt;
- preservation of unsupported/future legacy data and no repeated import after reset; and
- precedence of an existing production save over an old legacy save.

This establishes that `js/game-save.js` owns the compatibility codec independently of `js/game/save.mjs`. **Do not remove the old storage-key readers, migration receipt or frozen legacy fixtures as part of ESM runtime retirement.** Removing the old renderer/core/save implementation does not imply that old visitor data may be discarded.

## 4. Test inventory and retirement requirements

The following test contracts need explicit dispositions before deletion:

1. `tests/game-integration.test.mjs` plus `tests/helpers/fake-game-browser.mjs`: replace the old standalone DOM-flow test with current production `index.html`/Cabinet Host evidence, or move the old suite into a clearly labelled historical compatibility group that remains intentional.
2. `tests/game-core.test.mjs`: map old world/state/save invariants to `tests/game-engine-core.test.mjs`, `tests/game-engine-save.test.mjs`, game/host integration and current browser coverage. Preserve any unmapped invariants before removal.
3. `tests/game-action-bank-handoff.test.mjs`: remove its dependency on `core.mjs` by asserting the no-WAIT invariant against the active world/schema/engine only; its current active-engine assertion already exists alongside the legacy-core assertion.
4. `tests/game-engine-save.test.mjs`: retain the manually authored compatibility fixtures and all original-key/non-destructive migration checks after any ESM file deletion.
5. `tests/cabinet-host-interaction.test.mjs`, `tests/cabinet-entry.test.mjs`, `tests/machine-host-architecture.test.mjs`, `tests/game-action-map.test.mjs`, `tests/game-slot-evidence.test.mjs`, `tests/game-trace-navigation.test.mjs`, `tests/pocket-dialog-accessibility.test.mjs`, `tests/soundscape-handoff.test.mjs`, `tests/game-storage-domain-integration.test.mjs` and `scripts/browser-qa.mjs`: keep the active-host/engine/DOM/save boundary coverage intact.

M44.12 did not rewrite or run these tests. Exact-head CI #3151 confirms the existing 347-test suite and browser workflow still pass; it does not prove the old test-only modules are redundant.

## 5. Retirement sequence

The safe sequence is:

1. Add an explicit architecture assertion that the canonical entry point and generated offline shell load the classic engine plus `cabinet-host.mjs`/ `action-map.mjs`, and do not load `app.mjs`, `core.mjs`, `save.mjs` or `entry.mjs`.
2. Preserve the current legacy storage fixtures in the classic migration suite. Add/retain assertions for raw legacy-primary and backup bytes, migration receipt, source precedence, future-version preservation and reset/reload behavior.
3. Replace or explicitly quarantine the obsolete fake-browser integration suite. Preserve its useful invariants in tests against the real production host, not against a parallel fake UI.
4. Remove the now-unreferenced `entry.mjs` in its own narrow reviewed commit once documentation and repository history references have been checked.
5. Remove `app.mjs`, `core.mjs` and `save.mjs) together only after their production absence is tested and their remaining test responsibilities have been reconciled. Keep this deletion separate from test migration and from any future schema/save changes.
6. Run exact-head full regression, production game validation, shell generation/check, archive/interface validators and desktop/mobile browser QA. Verify that existing legacy saves still migrate with source keys unchanged.

No file deletion, save-format change, runtime extraction, test removal or user-interface change is authorised by this audit.

## 6. Final M44.12 disposition

- Production runtime is the classic engine plus the integrated ESM Cabinet Host and action map.
- Legacy ESM app/core/save modules are absent from the production entry point and offline shell but remain pinned by legacy tests.
- The legacy-save compatibility contract is implemented and tested by the active classic save adapter; it must outlive the old runtime files.
- `entry.mjs` is an unreferenced candidate, not deleted here.
- No compatibility codec extraction is currently required: the active migration conversion is already owned by `js/game-save.js` and covered by production save tests.
- M44.12 is **accepted as a read-only retirement audit**. The next implementation task, if retirement is pursued, is test-contract migration followed by separately reviewed deletions.
