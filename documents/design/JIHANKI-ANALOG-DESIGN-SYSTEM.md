# JIHANKI design principles

The cabinet is a physical object, not a theme applied to a dashboard. Its photograph, printed labels and controls provide the identity. The interface should help visitors reach the archive without competing with it.

## Visual language

- Keep the interface monochrome; preserve the original colour of photographs, videos and artwork.
- Use the machine's texture rather than adding fake wear, glow or gradients to every panel.
- Prefer open layouts and contact sheets to repeated cards.
- Use borders only to separate meaningful groups.
- Avoid stacked labels, captions and footnotes that repeat the same information.
- Use sentence case for explanatory interface text. Reserve uppercase for physical labels, short machine readouts and established archive codes.

## Typography

| Role | Typeface | Use |
| --- | --- | --- |
| Machine readouts | VT323 | CRT status and selected mechanical text |
| Small Japanese machine labels | DotGothic16 | Short labels only |
| Japanese editorial text | Zen Antique | Titles and longer Japanese material |
| English interface | System UI | Navigation, controls and metadata |
| English archive prose | Georgia | Long notes and readable descriptions |

Do not use VT323 or DotGothic16 for long paragraphs. Introduce another typeface only when it has a distinct purpose.

## Machine controls

- Keep the eight physical selectors, COIN, HOME and PICK UP aligned to the existing 904 × 1656 artboard.
- Place the 26 × 26 sound tumbler between My Collection and Sound Lab on the CRT home screen. Keep both home rows 26px high and preserve the switch's expanded 44px touch target.
- When a location or record is opened from Memory Map, retain a visible **BACK TO MAP / EXPEDITION** action. It must restore the saved map mode and view. Closing a record with X must not discard that context.
- Keep controls quiet at rest and clearly visible on keyboard focus.
- Fade the ambient machine loop to silence while any foreground archive audio or video is playing. Restore the active panel level after it pauses or ends.

## Archive presentation

Photographs keep their proportions and original colour. Audio and video use direct playback controls. Dates, locations and source notes stay compact and factual.

Show metadata values without prefixes when the context is clear. Do not add an explanation to fill empty space. A caption is useful when it identifies something or prevents a misunderstanding; otherwise it can be omitted.

## Hierarchy and accessibility

The cabinet and catalogue come first. Search, Chronology and Memory Map support discovery; Collection and Sound Lab are secondary tools. Optional experiences should remain unobtrusive.

Keep text readable, preserve keyboard focus, support touch and narrow screens, and respect `prefers-reduced-motion`.

## Preservation

Visual refinement must not change source wording, dates, place certainty, authorship, provenance or relationship meaning.
