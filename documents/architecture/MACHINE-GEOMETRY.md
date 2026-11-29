# Machine geometry

The cabinet uses a fixed **904 by 1656 CSS-pixel artboard**. The artwork and interactive hit areas scale together. On narrow or short viewports, the page may scroll vertically while their relative positions remain unchanged.

The cabinet image is 899 by 1646 pixels, placed at (3, 8) on the artboard. Interactive areas are transparent hit targets. They do not represent extra plates or borders painted over the photograph.

## Coordinates

All values are CSS pixels relative to the artboard. Preserve the decimal values.

| Element | Left | Top | Width | Height |
| --- | ---: | ---: | ---: | ---: |
| Cabinet image | 3 | 8 | 899 | 1646 |
| CRT screen | 176.91 | 134.87 | 549.18 | 431.25 |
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
| MEMORY / PICK UP | 174.92 | 1354.35 | 553.15 | 172.3 |

## CRT home controls

Within the 238 × 177 logical CRT layout, both home navigation rows use 26px-high controls. The sound switch is 26 × 26px between My Collection and Sound Lab. Its transparent hit area expands with the CRT transform to a 44 CSS-pixel target.

## Interaction rules

- COIN targets the circular physical acceptor.
- HOME targets the lower rectangular physical control.
- MEMORY / PICK UP targets the lower dispensing area.
- The eight selectors target the eight product bays.
- Keep action labels and handlers attached to their existing targets.
- Hit areas may be transparent, but keyboard focus must remain visible.
- Do not add a decorative rectangle over the photographed hardware.

## Verification

Check the artboard at desktop width, narrow phone portrait and short landscape. Confirm the selectors, coin, home and pickup controls align with the photographed hardware. Test touch accuracy and keyboard focus after any geometry or scaling change.
