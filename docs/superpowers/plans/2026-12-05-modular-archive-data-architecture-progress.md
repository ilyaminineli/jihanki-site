# M10 execution ledger

## Result

- Status: complete; implementation and verification are on the locked `game-design` branch. `main` was not modified.
- Final verified commit: `90b672b85eae97fd93e6eac783d343d7476c3369`.
- Legacy aggregate `data/documents.json`: deleted. A production test explicitly fails if it reappears.
- Source extraction: 29 independent document bodies; 28 editorial sidecars; canonical manifest, compact public search index and date-oriented event index.
- Public search: 26 public documents / 9,040 generated terms; internal review documents and editorial sidecars are excluded.
- Event index: 17 dated or month/year-precision event/journal entries; no exact dates were invented.
- Runtime: boot fetches only document manifest and search index; the selected body is lazy-loaded; existing typed-block renderer and cabinet UI remain in place.
- Offline: shell precaches the small indexes; individual document bodies are fetched on demand.

## Exact-head verification

- QA: [run 47468864969](https://github.com/ilyaminineli/jihanki-site/actions/runs/47468864969) — 149/149 tests passed, 0 failed.
- Archive and browser: [run 47468864990](https://github.com/ilyaminineli/jihanki-site/actions/runs/47468864990) — archive/reference integrity, generated indexes, complete regression suite, generated offline shell, interface validation, archive relationships/local assets, media manifest and desktop/mobile Chromium all passed.
- Test coverage retains migration fixture tests, live manifest/body/sidecar integrity, lazy reader contract, public/internal boundary and the Satyam trace source checks. The live test no longer needs the retired aggregate file.

## Cleanup

- Removed the legacy aggregate file and replaced the final tests that read it with manifest/body/sidecar lookups.
- Updated README and archive documentation to point to the modular storage layout.
- Made the full Node regression suite a blocking CI step rather than a continue-on-error diagnostic.
- Retained the reusable schema-v1 migration utility and its synthetic fixtures as an import tool; it does not run in the visitor application.
- Retained the M10 specification and completed plan as the implementation record; no temporary scratch or thought files are part of the runtime.

## Architecture decisions

- Preserve typed JSON bodies rather than converting the source material to Markdown.
- Keep stable document and archive-record IDs, original dates, media paths and content order.
- Editorial sidecars are not security-private; they are excluded from visitor rendering/search but remain in the public repository for validation.
