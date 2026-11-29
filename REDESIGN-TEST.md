# JIHANKI redesign test branch

Branch: `redesign/2026-machine-scale-typography`

The cabinet shell now uses the supplied 904 × 1656 artboard. Archive data and the existing interaction modules are retained. The guide image is 899 × 1646 and sits at artboard coordinate (3, 8). The source is extracted from layer `image_1` in the Figma HTML export.

## Local test

1. Check out this branch.
2. Replace `assets/jihanki_main.png` with the exact 899 × 1646 image extracted from Figma layer `image_1` (the linked `image_1_from_guide.png`). Keep the filename unchanged; do not resize or add transparent padding.
3. Run the same local static-server workflow used for the main branch.
4. Check desktop, narrow mobile and landscape mobile.
5. Test all eight product bays, the CRT, coin control, home control and pickup panel.

## Exact Figma geometry

All values below are artboard coordinates in CSS pixels. Keep the decimals; do not round them back to the earlier 904 × 1656 draft values.

| Layer | X | Y | Width | Height |
|---|---:|---:|---:|---:|
| Cabinet image | 3 | 8 | 899 | 1646 |
| CRT | 176.91 | 134.87 | 549.18 | 431.25 |
| VIDEO | 80.44 | 630.5 | 143.13 | 246.5 |
| PHOTO | 239.44 | 630.5 | 143.13 | 246.5 |
| UTAU | 398.44 | 630.5 | 143.13 | 246.5 |
| DOCS | 557.44 | 630.5 | 143.13 | 246.5 |
| MUSIC | 81.44 | 951.5 | 143.13 | 246.5 |
| SOUND | 240.44 | 951.5 | 143.13 | 246.5 |
| NOTES | 399.44 | 951.5 | 143.13 | 246.5 |
| PERFORMANCE | 558.44 | 951.5 | 143.13 | 246.5 |
| COIN | 776.12 | 774.88 | 62.76 | 60.24 |
| HOME | 750.1 | 1234.22 | 114.8 | 73.57 |
| PICK UP | 174.92 | 1354.35 | 553.15 | 172.3 |

## Design decisions

- Screen and hit areas use the exact decimal coordinates from the latest Figma CSS export.
- The green placement layers define the hit areas: COIN is the circular target at (776.12, 774.88), 62.76 × 60.24; HOME is the lower rectangular target at (750.1, 1234.22), 114.8 × 73.57. The action labels and handlers remain attached to their corresponding physical controls.
- Product selectors keep the old translucent outlined hit-area treatment. COIN and HOME remain unpainted hit targets over the printed hardware; the pickup control retains the old subtle dark overlay.
- Shared analog tokens and existing archive styles remain in place.
- The original CRT home layout is retained at its former 238 × 177 logical size and scaled to fill the 549.18 × 431.25 guide screen rectangle. Product selectors retain the old translucent hit-area treatment at the eight new guide rectangles. All English interface text uses the central `--jhk-font-mono` token (VT323); the font is loaded by the shared analog stylesheet, including project subpages and generated receipts. Japanese lettering retains Mincho.
- No global replacement of em dashes, multiplication signs or arrows was applied to source writing or archival records. Those characters are not, by themselves, evidence of generated text.

## Validation status

The branch was updated through GitHub's file API. A browser/device rendering session and the full automated test workflow were not run here. The CSS audit replaced hard-coded Courier New declarations in the shared archive, shell and project stylesheets with the central font token. The replacement cabinet PNG is provided separately and still needs to be copied into the local branch at `assets/jihanki_main.png`. Check pixel alignment, touch accuracy and cross-browser layout locally before merging. The repository background file must be replaced with the Figma export before the screen shot can match the guide: the existing branch PNG is an older asset.
