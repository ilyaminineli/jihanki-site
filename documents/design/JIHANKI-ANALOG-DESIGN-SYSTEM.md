# JIHANKI design principles

JIHANKI is an interactive archive encountered through the form of a Japanese vending machine. The interface should make the machine believable, help visitors find material and stay out of the way of the archive itself.

This document describes the visual direction. Exact dimensions, script loading and implementation details belong in the architecture documents.

## Visual character

The cabinet is a physical object, not a theme applied to a dashboard. Its photograph, printed labels, controls, metal surfaces and dispensing area provide the visual identity.

The archive should feel documentary and personal. It can contain carefully catalogued material, incomplete memories, uncaptioned photographs and recordings that do not need an explanation.

Avoid familiar product-template patterns: rows of rounded cards, repeated decorative labels, generic dashboard grids, strong gradient backgrounds, layered glow effects and unnecessary interface decoration.

## Colour

The interface remains primarily monochrome. Its existing black, grey and white roles are retained, with contrast and surface differences used sparingly.

Do not introduce a separate accent colour system for individual modules. Source photographs, artworks, album covers and printed exports retain their own colours and materials. They do not need to be recoloured to match the interface.

## Typography

Typography has distinct jobs. No single typeface should be used everywhere.

| Role | Typeface | Use |
| --- | --- | --- |
| Machine readouts | VT323 | CRT status, credit readouts and selected mechanical labels |
| Compact Japanese machine text | DotGothic16 | Small Japanese labels and pixel-like machine details |
| Japanese editorial text | Zen Antique | Japanese titles, place names and longer Japanese archive material |
| English interface | System UI stack | Navigation, controls, metadata and functional text |
| English archival prose | Georgia with Japanese serif fallbacks | Long notes, captions and readable record text |

Use DotGothic16 selectively. Its pixel character belongs to small machine labels, not long paragraphs. Zen Antique supplies a different, more literary Japanese voice. VT323 should not be the default font for every English sentence.

Only introduce another typeface when a distinct typographic role needs it.

## The machine

Keep the existing cabinet artwork and exact hit-area geometry. Interactive targets should not look like extra panels painted over the physical photograph.

Resting controls should be visually quiet. Hover and focus states must remain visible, but should not create large bright rectangles or artificial hardware. Preserve usable touch targets independently of their visible treatment.

Album artwork in Listening Room remains in its source colour; only native playback controls may use a restrained monochrome treatment.

The home sound control is a single square tumbler in the upper-right status area of the CRT, below the credit readout. It is absolutely positioned and must never overlap Search, Memory Map or Chronology. Its visible face stays icon-only; its mute state is conveyed accessibly without turning it into a large labelled action. The visible face remains 34px in artboard coordinates, while its transparent hit area expands inversely with the machine scale to preserve a minimum 44 CSS-pixel target on screen.

The CRT may have restrained scanlines and screen glare. Flicker and animation should be subtle, purposeful and disabled or reduced for visitors who request reduced motion. Do not apply CRT effects to every archive panel.

## Archive presentation

Let the material determine its presentation.

- Photographs keep their natural proportions and original colour.
- Audio and video use clear, direct playback controls.
- Long text uses a comfortable reading face, readable size and line length.
- Dates, locations and source notes remain compact and factual.
- Contact sheets and catalogue lists are preferred where they help visitors compare or browse material.
- Relationship lines and labels must retain their actual meaning. A visual similarity is not evidence of a shared event or location.

Not every photograph needs a caption. Not every note needs a conclusion. Do not add explanatory text merely to fill empty space.

## Experience hierarchy

The physical selectors and the catalogue are the main experience.

Search, chronology, the geographic memory map and typed relationships support archive discovery. They are alternate ways to encounter existing material, not game rewards.

Collection, shelves and receipts are visitor tools. They should explain what is saved locally without making the visitor feel that browsing is a transaction they must complete.

Sound Lab is a separate creative and listening tool. Maintenance and experimental archive experiences are optional. Field Impressions, Memory Traces and Quiet Signals should remain rare, source-based and unobtrusive. Do not expand them into levels, badges, streaks, checklists or arbitrary unlock systems.

## Accessibility and motion

Keep text contrast sufficient, preserve visible keyboard focus, use semantic control labels and support narrow screens. Controls must remain usable with touch and keyboard input.

Respect `prefers-reduced-motion`. Animation should not be used solely to make a static interface appear more active.

## Preservation

The design system governs presentation, not archive meaning. It must not change source wording, dates, place certainty, authorship, provenance or relationship semantics.

When a visual treatment would obscure or alter source material, prefer the source material.
