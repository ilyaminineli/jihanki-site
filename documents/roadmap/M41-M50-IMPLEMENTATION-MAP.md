# M41–M50: Archive systems

## Status

| Milestone | Focus | Status |
| --- | --- | --- |
| M41 | Media manifest and offline shell | Implemented |
| M42 | Media delivery and responsive access | Implemented |
| M43 | Search and memory archaeology | Implemented |
| M44 | Geographic and memory maps | Implemented |
| M45 | Local machine personality | Implemented |
| M46 | Collectible memory objects | Implemented |
| M47 | Personal collection and shelves | Implemented |
| M48 | Sound Lab and archive listening | Implemented |
| M49 | Visitor Memory Exchange | Designed; not activated |
| M50 | Chronology | Implemented |

## M41 — Media manifest and offline shell

The manifest records each media path, byte size and Git blob fingerprint. CI checks exact coverage and validates catalogue references. The service worker caches the shell and visited local documents/images; large audio/video files and uncached range requests are not promised offline.

## M42 — Media delivery and responsive access

- Lazy-load non-critical images and decode asynchronously.
- Provide media failure states and metadata from the browser.
- Start large media only after a visitor action.
- Preserve the 904 × 1656 machine composition. Short landscape and narrow screens may scroll rather than shrink controls.
- Keep keyboard focus, zoom, screen-reader names and reduced motion in scope.

Automated viewport and offline checks run in CI. The visitor has confirmed that the current experience works.

## M43 — Search and memory archaeology

Search covers titles, descriptions, contributors, dates and known places. Record relationships have explicit types and valid targets. The archaeology view shows curated connections; shared categories alone do not create links.

## M44 — Memory map

The map has place-index, memory-network, travel-trail and source-pin views. Pins use the geography index; relationship lines retain their distinct meanings. The map is schematic, not a navigation or surveying tool. Unknown locations remain approximate or unplaced.

## M45 — Machine personality

The machine uses bounded browser-local interaction signals to vary idle messages and random pick-up selection. It avoids immediate repeats where alternatives exist. Personality can be reset independently of Collection and receipts.

## M46 — Collectible memory objects

A successful receipt creates one local object linked to its source record and receipt code. Objects can be browsed and exported. Collection backup supports versions 1 and 2; imports validate before additive merge and do not duplicate existing objects.

## M47 — Personal collection

The Collection separates acquired works, objects, saved works, one visit trail and named shelves. Works can belong to multiple shelves. Collection backups are separate from receipts and preferences; each local data domain has an independent clear/reset action.

## M48 — Sound Lab and archive listening

Sound Lab provides a visitor-controlled multi-layer mixer. Selection, level and loop changes apply to the current mix; Start reconciles the current selection, and Stop or panel close releases every layer. Archive Listening plays catalogue sources sequentially in the same panel. Hidden playback modes are stopped when switching modes.

Ambient machine sound is independent of foreground playback. M75 records its full-silence behaviour while archive audio/video plays.

## M49 — Visitor Memory Exchange

**Not enabled.** The privacy and backend decisions are design records only. No service is provisioned and no submission endpoint or form is active.

Supabase Pro in Frankfurt is the preferred target, subject to jurisdiction, operator, DPA, moderation and recovery approval. The proposed first release is anonymous plain text, up to 500 characters, optionally linked to an existing archive record. Human approval is required before publication; media uploads, accounts and public profiles are excluded.

References: [privacy and moderation](../privacy/M49-VISITOR-MEMORY-EXCHANGE-PRIVACY-AND-MODERATION.md) · [backend and operations decision](../architecture/M49-BACKEND-AND-MODERATION-OPERATIONS-DECISION.md).

## M50 — Chronology

Chronology is built from original catalogue dates and retains day, month and year precision. Undated or unparsed records remain separate; missing years are gaps, not events. The visitor-local clock and present-day selection affect presentation only and never replace recording dates. Every entry opens its original archive record.

## Shared constraints

- The catalogue remains the source of truth.
- Visitor data remains browser-local unless a separately approved backend is activated.
- Stable archive IDs are used for records, receipts, objects and relationships.
- Preserve original media masters and provenance.
- Do not infer dates, places, routes, duration or authorship.
