# M12 bounded place pilot — Uno-Misaki Tunnel

**Status:** OWNER-APPROVED PLACE CLAIM — read-only geography parity implemented; exact-head CI pending.  
**Date:** 21 December 2026  
**Branch:** `game-design` only  
**Scope:** one place entity and one archive-record assignment; no runtime migration.

## Selection

The pilot uses only the canonical archive record `photo-251`.

The record is titled **“Uno-Misaki Tunnel — named portal”**, dated `2026-08-03T20:15`, and describes the portal inscription as `宇の岬トンネル`. It distinguishes this tunnel from Niikura Tunnel. The current geography source also retains `Unamisaki Tunnel` as an alias for `Uno-Misaki Tunnel`.

The `daily-2026-07-25` travel diary separately describes the first encounter with Uno-Misaki Tunnel. The M11.4 owner-confirmation record confirms that day-level encounter. That earlier visit is not the capture date of `photo-251`: the photo record remains dated **3 August 2026 at 20:15**.

## Owner decision

**Owner approval recorded — 21 December 2026:** the project owner approved the target assignment for `photo-251`: preferred name “Uno-Misaki Tunnel”, Japanese name `宇の岬トンネル`, transliteration alias “Unamisaki Tunnel”, role `depicts`, and spatial precision `site`. The assignment status is now `confirmed` with documentary truth layer. This approval is scoped to the depicted named site only; it does not establish a camera coordinate, the 25 July GPS/photo association, a route line or a 25 July capture date.

## Target records

- Place entity: `place-uno-misaki-tunnel`, kind `site`, preferred name “Uno-Misaki Tunnel”, Japanese name `宇の岬トンネル`, transliteration alias “Unamisaki Tunnel”.
- Assignment: `photo-251` → `place-uno-misaki-tunnel`, role `depicts`, spatial precision `site`, truth layer `documentary`, review status `confirmed`.
- Evidence: the canonical `photo-251` archive record. The evidence is limited to identification of the depicted named site.
- Observations: none. `location-observations.js` is present with an empty collection because no raw GPS observation is being attached to this image.
- Anchor: none. `spatialAnchor` is explicitly `null`.

The assignment is `confirmed` because the owner approved the exact name/alias/role/precision scope above. It is eligible for factual geography projection at the named-site level; the limitations below remain in force.

## Explicit non-claims

This pilot does not:

- assign the 25 July EXIF/GPS cluster to the tunnel or to any individual photograph;
- claim that `photo-251` was captured on 25 July;
- assign an exact camera position, tunnel entrance coordinate or surveyed tunnel geometry;
- create a route, route segment, map line, event occurrence, day-chapter relation or place-to-place link;
- modify `photo-251`, its legacy `metadata.locations`, `js/geography.js`, any other archive record, generated index or visitor-facing projection.

The target stores are not yet consumed by the production runtime. Existing archive metadata and geography projections remain authoritative until the read-only compatibility adapter and field-for-field parity gates are completed.

## Next gate

`scripts/m12-compatibility.mjs` now builds a non-mutating legacy geography preview. It applies only confirmed documentary assignments and preserves legacy location arrays for records and claims not migrated. The dedicated test compares every archive record's projected location array and aggregate place counts field-for-field against the current geography runtime output. It also asserts source immutability, candidate exclusion and ambiguous-alias rejection.

The next gate is the read-only legacy-name coverage census in `scripts/m12-legacy-coverage.mjs`. It inventories event place labels, place-link endpoints and route stop/evidence names against the target stable-place registry, without minting IDs. Use its unresolved-name report to select a small source-reviewable event/relationship cluster; only after identity and assignment decisions should event/place-link/route target records and their compatibility parity be added. No production runtime caller switches in this checkpoint.

## Approval and parity checkpoint — 21 December 2026

**Owner approval recorded — 21 December 2026:** the project owner approved the target assignment for `photo-251`: preferred name “Uno-Misaki Tunnel”, Japanese name `宇の岬トンネル`, transliteration alias “Unamisaki Tunnel”, role `depicts`, and spatial precision `site`. The assignment status is now `confirmed` with documentary truth layer. This approval is scoped to the depicted named site only; it does not establish a camera coordinate, the 25 July GPS/photo association, a route line or a 25 July capture date.

The read-only compatibility module and all-archive geography parity test are implemented. The target stores are not loaded by the production page; legacy fields remain unchanged.
