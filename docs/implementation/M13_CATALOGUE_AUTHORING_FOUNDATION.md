# M13 — Modular Archive Catalogue and Authoring Foundation

**Status:** IN PROGRESS — owner-directed implementation start, 27 December 2026  
**Branch:** `game-design` only  
**Runtime boundary:** The existing `data/archive.js` compatibility adapter and all current consumers remain in place.

## 1. Gate disposition

The project owner has directed that full M12 acceptance is no longer a prerequisite for M13 inventory, authoring and validation work. This allows the modular catalogue foundation to advance without turning incomplete factual review into fabricated data.

The following boundaries remain binding:

- The nine canonical source groups under `data/archive/collections/` remain the record owners.
- The 383-record migration fixture remains the field-for-field baseline; the runtime-normalized count of 384 is a separate projection.
- No record ID, media path, date, description, location, event association or relationship is changed by this M13 slice.
- The M12 target stores remain staged and unresolved place labels remain unresolved.
- `data/archive.js` remains until all its callers have parity evidence and a separately reviewed migration decision is made.

## 2. First implementation slice — read-only inventory

Run:

```sh
node scripts/archive-catalogue-inventory.mjs > archive-catalogue-inventory.json
```

The command reads the nine existing group modules in their established order and emits deterministic JSON. It reports:

- record and per-group counts;
- type and category distributions;
- date precision buckets without converting or filling dates;
- top-level and nested field-coverage counts;
- aggregate reference counts; the companion reference/consumer audit resolves individual IDs against known sources;
- unique local media paths and repeated reference counts;
- missing local media paths;
- duplicate/missing record IDs, invalid groups and archive-schema diagnostics.

The reports are audit outputs, not canonical data stores. They do not repair, normalize or write archive records. The consumer scan is heuristic text evidence, not an AST call graph or field-level parity proof. It is suitable for review in CI or before a contributor edit.

## 3. Validation contract

The pure inventory helper is covered by `tests/archive-catalogue-inventory.test.mjs`. Synthetic tests assert deterministic group/field/date/media reporting, missing-path detection, duplicate-ID diagnostics, schema diagnostics and input immutability. The archive workflow also runs both inventory CLIs against the live 383-record catalogue and enforces unique-ID/schema integrity.

The existing modular-catalogue parity suite remains authoritative for the nine-group source order, all 383 stable IDs, canonical fixture equality, migration ledger and read-only catalogue API. M13 inventory does not replace that parity contract.

## 4. Current implementation — one-record edit transaction

A one-record update preview is available through `scripts/archive-authoring-transaction.mjs`.

Transaction shape:

```json
{
  "schemaVersion": 1,
  "operation": "update",
  "recordId": "photo-01",
  "sourceGroup": "photos",
  "expectedBefore": { "...": "exact canonical snapshot" },
  "proposedRecord": { "...": "complete proposed record" }
}
```

Preview command:

```sh
node scripts/archive-authoring-transaction.mjs ./photo-01-edit.json
```

The transaction is rejected when the snapshot is stale, the record is absent or ambiguous, the operation is unsupported, the stable ID changes, the proposal fails the existing archive schema, or no field changes. A valid result supplies the exact canonical source file, changed-field list, before/after values and complete preview record. It performs no writes.

Tests in `tests/archive-authoring-transaction.test.mjs` cover valid diff output, stale snapshots, stable-ID preservation, schema rejection, missing/ambiguous targets, no-op updates and input immutability. This is a preview/validation boundary, not a file writer or approval to change canonical archive content.

## 5. Next implementation sequence

1. The read-only reference/caller audit is available in `scripts/archive-reference-audit.mjs`; it resolves record/document references without guessing and lists static consumer source/line references.
2. Completed: a local-only preview adapter opens validated transaction output in the existing cabinet artifact window and reuses the document/media renderers. Browser QA verifies canonical immutability, unchanged persistent machine state and overlay restoration.
3. Completed: `scripts/archive-authoring-patch.mjs` produces a deterministic, reviewable, one-file Git patch from a validated transaction. It is read-only and does not apply the patch.
4. Keep production consumer migration as a later, separate task behind M12 field-level parity evidence.


## 6. Third implementation slice — source reference and consumer inventory

Run:

```sh
node scripts/archive-reference-audit.mjs > archive-reference-audit.json
```

The report lists every canonical record ID with its owning group/module, date, type/category, media paths, raw location labels, related references and optional document reference. `metadata.related` resolves only to an existing archive ID or an ID in `data/documents/index.json`; unknown or ambiguous targets stay explicit.

The consumer section scans the existing `js/` runtime modules and `index.html` for known public archive/relationship global tokens and records each matching path and line. This is a static source inventory only: it may miss dynamic aliases or computed lookups and must not be treated as a complete call graph or parity evidence.

Tests are in `tests/archive-reference-audit.test.mjs` and cover archive/document target resolution, unresolved and ambiguous references, and stable source/line locations for consumer tokens. The tool is read-only.

## 7. Fourth implementation slice — local cabinet preview

The browser adapter is loaded by `index.html` as `js/archive-preview.js`. It delegates to the local-only `JIHANKI_MACHINE.previewItem` operation, which accepts only a transaction result with `status: "ready-for-review"`, `writesPerformed: false`, a canonical collection source path and a complete `previewRecord`. Production origins are rejected.

For a local contributor session:

```sh
node scripts/archive-authoring-transaction.mjs ./photo-01-edit.json > ./archive-preview.local.json
python3 -m http.server 4173
```

Open `http://localhost:4173/`, then run in the browser console:

```js
const preview = await fetch("./archive-preview.local.json", { cache: "no-store" }).then((response) => response.json());
await window.JIHANKI_ARCHIVE_PREVIEW.open(preview);
```

The proposal appears in the existing artifact window with an explicit LOCAL AUTHORING PREVIEW / NOT SAVED notice and its changed-field list. It uses the same machine-owned archive record reader as normal browsing; document, media, voicebank, text and image handling are not duplicated. The artifact overlay and reading-audio profile are transient machine-owned presentation state and are restored on close. Persistent view/category/selection/credits/transaction/navigation state and `window.JIHANKI_ARCHIVE` remain unchanged. The local output filename is ignored by Git.

The desktop/mobile browser suite opens a synthetic title-only preview for canonical `photo-02`, checks the preview surface and warning, verifies persistent machine state and canonical data remain unchanged, and confirms the prior overlay state is restored after close. This establishes the preview bridge only; it does not approve the proposed edit or authorize canonical writes.

## 8. Fifth implementation slice — source-level review patch

Generate a Git patch from the same transaction JSON used by the validation preview:

```sh
node scripts/archive-authoring-transaction.mjs ./photo-01-edit.json
node scripts/archive-authoring-patch.mjs ./photo-01-edit.json > ./photo-01-review.patch
```

The first command emits the structured field-level preview. The second emits a deterministic, one-file unified Git patch to standard output; redirecting stdout creates a separate review artifact and does not change the canonical collection file.

Before considering application, inspect the patch and run:

```sh
git apply --stat ./photo-01-review.patch
git apply --check ./photo-01-review.patch
```

Only after explicit contributor/owner review should a separate command apply it:

```sh
git apply ./photo-01-review.patch
git diff --check
git diff -- data/archive/collections/
```

The generator accepts only the existing schema-version-1, single-record `update` transaction. It first runs the original transaction validator, then requires the ID to be globally unique across all nine canonical groups, locates the record in the declared source module, and compares the source-object parse with both the canonical loader and the exact `expectedBefore` snapshot. It changes only top-level fields listed in `changedFields`, preserving untouched source text and unrelated record objects. Nested changed fields are replaced as one serialized value; added fields are inserted deterministically, and removed root fields are removed with their own source line. The updated module is evaluated in isolation and checked against the exact proposed record and unchanged neighboring records before a patch is returned.

The result carries the old/new Git blob hashes and a standard unified hunk. Stale snapshots, mismatched source text, duplicate IDs, invalid schemas, unsupported source syntax and any reconstructed output mismatch are rejected. CRLF source files are rejected rather than silently normalized. The CLI writes no canonical file and never runs `git apply`; it returns a patch only.

Coverage in `tests/archive-authoring-patch.test.mjs` includes deterministic output, byte-for-byte source immutability, field replacement/addition/removal, nested values, a real `git apply --check` and apply against an isolated temporary repository, stale/source mismatch rejection, global duplicate-ID rejection, and a CLI smoke test against canonical `photo-01`.

**Remaining M13 work:** production consumer migration remains a separate future decision after M12 field-level parity evidence. The patch generator completes the authoring review-artifact slice; it does not approve any proposed factual change, authorize automatic writes, or close M13 as a whole.


**Automated verification — 29 December 2026:** implementation candidate `91a2a4db22c4408929d0aead05e8309589d706c6` passed QA baseline [run #52417689468](https://github.com/ilyaminineli/jihanki-site/actions/runs/52417689468), **384/384** tests, including the source-patch fixture, `git apply --check`/apply test in a temporary repository, stale/source mismatch and duplicate-ID rejection, and the real-catalogue CLI smoke test. Archive/Browser [run #52417689504](https://github.com/ilyaminineli/jihanki-site/actions/runs/52417689504) passed archive/reference integrity and desktop/mobile Chromium: five viewport scenarios, zero reported browser errors/warnings, plus navigation QA **14/14** across two viewports. The CLI remains read-only; the CI tests apply a generated patch only inside a disposable fixture repository.
