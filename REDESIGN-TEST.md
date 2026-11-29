# JIHANKI redesign test branch

Branch: `redesign/2026-machine-scale-typography`

The cabinet shell now uses the supplied 904 × 1656 artboard. Archive data and the existing interaction modules are retained.

## Local test

1. Check out this branch.
2. Run the same local static-server workflow used for the main branch.
3. Check desktop, narrow mobile and landscape mobile.
4. Test all eight product bays, the CRT, coin control, home control and pickup panel.

## Design decisions

- Screen and hit areas use the uploaded guide's artboard coordinates.
- Controls are transparent over the cabinet image. The artwork provides its own metal, recesses and physical labels.
- Shared analog tokens and existing archive styles remain in place.
- The interface remains system monospace with Japanese Mincho fallback. IBM Plex Mono is an optional local face, not a remote font dependency.
- No global replacement of em dashes, multiplication signs or arrows was applied to source writing or archival records. Those characters are not, by themselves, evidence of generated text.

## Validation status

The branch was updated through GitHub's file API. A browser/device rendering session and the full automated test workflow were not run here. Check pixel alignment, touch accuracy and cross-browser layout locally before merging.
