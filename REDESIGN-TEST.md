# JIHANKI redesign test branch

Branch: `redesign/2026-machine-scale-typography`

The cabinet shell now uses the supplied 904 × 1656 artboard. Archive data and the existing interaction modules are retained. The guide image is 899 × 1646 and sits at artboard coordinate (3, 8).

## Local test

1. Check out this branch.
2. Replace `assets/jihanki_main.png` with the supplied `jihanki_main.png` extracted from the latest HTML guide. Keep the filename unchanged.
3. Run the same local static-server workflow used for the main branch.
4. Check desktop, narrow mobile and landscape mobile.
5. Test all eight product bays, the CRT, coin control, home control and pickup panel.

## Design decisions

- Screen and hit areas use the uploaded guide's artboard coordinates.
- The green placement layers define the hit areas: COIN is the circular target at (774, 773), 67 × 64; HOME is the lower rectangular target at (748, 1232), 119 × 78. The action labels and handlers remain attached to their corresponding physical controls.
- Product selectors keep the old translucent outlined hit-area treatment. COIN and HOME remain unpainted hit targets over the printed hardware; the pickup control retains the old subtle dark overlay.
- Shared analog tokens and existing archive styles remain in place.
- The original CRT home layout is retained at its former 238 × 177 logical size and scaled to fill the 553 × 435 guide screen rectangle. Product selectors retain the old translucent hit-area treatment at the eight new guide rectangles. All English interface text uses the central `--jhk-font-mono` token (VT323); the font is loaded by the shared analog stylesheet, including project subpages and generated receipts. Japanese lettering retains Mincho.
- No global replacement of em dashes, multiplication signs or arrows was applied to source writing or archival records. Those characters are not, by themselves, evidence of generated text.

## Validation status

The branch was updated through GitHub's file API. A browser/device rendering session and the full automated test workflow were not run here. The CSS audit replaced hard-coded Courier New declarations in the shared archive, shell and project stylesheets with the central font token. The replacement cabinet PNG is provided separately and still needs to be copied into the local branch at `assets/jihanki_main.png`. Check pixel alignment, touch accuracy and cross-browser layout locally before merging.
