# M35–M40: Machine foundations

## M35 — Interaction integrity

**Status:** Implemented. **Depends on:** M25–M34.

`js/interaction-model.js` owns view, overlay, selection, credit and transaction state. `js/machine.js` renders the state and performs effects.

| Area | Invariant |
| --- | --- |
| Navigation | Home, category, location and service are named views. Interrupted pending purchases are refunded. |
| Panels and records | Closing an overlay restores the underlying view and selection. |
| Credits | Balance never exceeds nine or becomes negative. |
| Purchases | Validate current catalogue membership, stock and credit. One purchase can be pending at a time. |
| Failure | Rejected or interrupted purchases preserve selection and refund reserved credit. |
| Receipts | Outcomes are bound to the receipt code. Download started and print dialog opened are not treated as proof of completion. |

Tests cover transitions, credit limits, stock states, concurrent attempts, rollback, recovery and receipt actions. GitHub Actions runs the interaction and browser regression suites.

## M36 — Media preservation and delivery

**Status:** Planned; dependent on source-video preparation.

Preserve original masters and serve separate web derivatives. Each derivative should map to its source and record codec, dimensions, duration, size and checksum. Use posters and metadata before playback; do not download full video from category lists. Choose codec, resolution and bitrate after visual and audio comparison. Never overwrite masters during optimisation.

## M37 — Archive schema and validation

**Status:** Implemented.

The repository validators cover:
- Type-specific archive record fields and stable IDs.
- Category and stock states.
- Local files, media manifest and Git blob fingerprints.
- Relationship targets.
- Markdown links, images, heading anchors and HTML fragments.
- Fixtures for valid and invalid records.

Key modules: `archive-schema.mjs`, `markdown-links.mjs`, `media-manifest.mjs` and `validate-archive.mjs`. GitHub Actions runs the fixtures and integrated checks.

Future migrations remain explicit and versioned. Runtime modules should not silently create or rewrite editorial records.

## M38 — Accessibility and device robustness

**Status:** Core behaviour implemented; assistive-technology and physical-device checks remain separate.

The site preserves user zoom, announces status changes, moves focus into the memory viewer, traps focus while it is open, restores focus on close, shows keyboard focus and respects reduced motion.

Remaining checks include narrow portrait, short landscape, tablet and desktop layouts; pointer-free operation; accessible names and state; text scaling; nested scrolling; and media playback with assistive technology.

## M39 — Archive discovery

**Status:** Core discovery delivered through M43 and M44.

Search, typed record relationships, archaeology, place index, memory network and chronological trails provide routes beyond the physical category selectors. Connections remain editorially curated; visual similarity and broad category overlap are not sufficient evidence.

## M40 — Visitor continuity

**Status:** Implemented baseline through M46 and M47.

Collection objects, saved works, shelves, visit trail, export/import and machine preferences remain browser-local. Data domains are separate and independently clearable. Imports validate before merge; removed catalogue entries in a local snapshot are not made purchasable again.
