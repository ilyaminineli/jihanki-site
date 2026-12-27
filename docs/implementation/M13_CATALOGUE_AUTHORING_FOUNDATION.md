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
- references to modular document IDs and metadata-related IDs (counts only, without guessing targets);
- unique local media paths and repeated reference counts;
- missing local media paths;
- duplicate/missing record IDs, invalid groups and archive-schema diagnostics.

The report is an audit output, not a canonical data store. The command does not repair, normalize or write archive records. It is suitable for review in CI or before a contributor edit.

## 3. Validation contract

The pure inventory helper is covered by `tests/archive-catalogue-inventory.test.mjs`. Synthetic tests assert deterministic group/field/date/media reporting, missing-path detection, duplicate-ID diagnostics, schema diagnostics and input immutability.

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

1. Extend the inventory to an explicit reference/caller matrix, using repository source inspection rather than inferred dependencies.
2. Add a preview path through the existing archive/catalogue API and cabinet, without creating a second application or CMS.
3. Keep production consumer migration as a later, separate task behind M12 field-level parity evidence.
