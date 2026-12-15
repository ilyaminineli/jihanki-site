# Shared browser utilities

This folder contains **stateless utilities shared by the classic-script application and the cabinet ES-module host**.

## Load order

`index.html` loads these files before every consumer:

1. `regex.js` defines `window.JIHANKI_REGEX`.
2. `text.js` defines `window.JIHANKI_SHARED`.

Keep that order. These are browser globals on purpose: most of JIHANKI still uses ordered classic scripts, while `cabinet-host.mjs` is an ES module. Do not convert individual consumers to imports without planning and testing a broader module-graph migration.

## Current API

- `JIHANKI_REGEX.htmlSpecialCharacters` — HTML-special-character matcher used by the shared escaper.
- `JIHANKI_REGEX.markdown` — shared inline link, code, strong and emphasis patterns.
- `JIHANKI_REGEX.audioExtension` / `audioFilePath` — audio extension and path matching.
- `JIHANKI_SHARED.escapeHTML(value)` — HTML-escapes arbitrary values.
- `JIHANKI_MARKDOWN.escape` remains the existing compatibility entry point and delegates to `JIHANKI_SHARED.escapeHTML`.

Global regex patterns are shared objects. Use the Markdown patterns with `String.prototype.replace` only; replacement resets the global pattern's `lastIndex`. Do not use a shared global pattern with stateful `.test()` across independent inputs. Use a non-global matcher for predicate checks.

## Extraction boundary

Move only pure, stateless helpers here when they have identical semantics across consumers. Keep machine transitions, archive ownership, game state, audio-session state and per-view rendering logic in their existing modules. A helper should not be centralized merely because two functions have similar names: URL allow-lists, path normalization and document-specific sanitization can have different trust boundaries.

## Tests and offline support

`tests/shared-utils.test.mjs` covers the public helpers and loading order. Isolated VM tests should load `regex.js` then `text.js` before loading a consumer, matching the page's runtime order. `tests/helpers/browser-harness.mjs` does this automatically.

The offline service-worker shell is generated from `index.html` and its dependencies. After changing the entry script list or adding a runtime dependency, regenerate and verify it:

```sh
node scripts/build-service-worker-shell.mjs --write
node scripts/build-service-worker-shell.mjs --check
```
