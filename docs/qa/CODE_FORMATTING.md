# Code formatting

JIHANKI uses Prettier for source formatting. The repository intentionally has no
package manifest solely for formatting; run Prettier through `npx`.

## Windows

From the repository root:

```powershell
npx.cmd prettier --write . --ignore-unknown
```

To check formatting without changing files:

```powershell
npx.cmd prettier --check . --ignore-unknown
```

Prettier reads `.prettierrc.json` and `.prettierignore` automatically. Do not
add explicit file globs to the everyday command: the ignore file is the single
source of truth for files that must not be rewritten.

## Formatting rules

- Two spaces, LF line endings, semicolons, double quotes and trailing commas.
- 100-column print width; Markdown prose is preserved rather than reflowed.
- Format maintained source, tests, configuration and authored documentation.
- Do not format generated search shards, event indexes, media manifests,
  generated service-worker shells or generated sitemaps.
- Do not format media/binary files or local build/test output.
- Keep canonical archive/document content and hand-maintained manifests
  reviewable; do not exclude an entire data directory just because it contains
  generated projections.

## Generated data workflow

Use the owning generator and its check mode. For example:

```powershell
node scripts/build-document-index.mjs --root data --check
node scripts/build-media-manifest.mjs --check
node scripts/build-service-worker-shell.mjs --check
```

If a generated file changes, regenerate it with its script and review the
result. Never run Prettier over generated indexes to make their output look
nicer: their exact serialization is part of the generator's reproducibility
contract.

## Test quality

Tests should assert observable behavior, public module contracts, data
invariants and ownership boundaries. Avoid assertions that depend on local
variable names, minified identifiers, exact whitespace, statement layout or
regexes matching one particular source formatting. When a source-level check
is necessary to protect a boundary, make it semantic and narrowly scoped, and
pair it with a runtime test where practical.

Do not delete a failing test merely because it fails after formatting. First
classify it as (1) a formatting-sensitive assertion, (2) a test-harness or
fixture defect, or (3) a production behavior/contract regression. Replace
brittle checks with behavior-level coverage before removing them.

## Soundscape scope

The current Soundscape implementation and shared audio ownership are frozen
for this milestone pass. Formatting exclusions do not alter sound assets or
runtime behavior. Do not refactor, regenerate, replace or expand Soundscape
audio unless a separate issue is approved.
