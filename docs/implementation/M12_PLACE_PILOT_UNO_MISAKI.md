# M12 bounded place pilot — Uno-Misaki Tunnel

**Status:** SOURCE-REVIEWED CANDIDATE — explicit owner approval of the target assignment remains pending.  
**Date:** 21 December 2026  
**Branch:** `game-design` only  
**Scope:** one place entity and one archive-record assignment; no runtime migration.

## Selection

The pilot uses only the canonical archive record `photo-251`.

The record is titled **“Uno-Misaki Tunnel — named portal”**, dated `2026-08-03T20:15`, and describes the portal inscription as `宇の岬トンネル`. It distinguishes this tunnel from Niikura Tunnel. The current geography source also retains `Unamisaki Tunnel` as an alias for `Uno-Misaki Tunnel`.

The `daily-2026-07-25` travel diary separately describes the first encounter with Uno-Misaki Tunnel. The M11.4 owner-confirmation record confirms that day-level encounter. That earlier visit is not the capture date of `photo-251`: the photo record remains dated **3 August 2026 at 20:15**.

## Target records

- Place entity: `place-uno-misaki-tunnel`, kind `site`, preferred name “Uno-Misaki Tunnel”, Japanese name `宇の岬トンネル`, transliteration alias “Unamisaki Tunnel”.
- Assignment: `photo-251` → `place-uno-misaki-tunnel`, role `depicts`, spatial precision `site`, truth layer `documentary`, review status `candidate`.
- Evidence: the canonical `photo-251` archive record. The evidence is limited to identification of the depicted named site.
- Observations: none. `location-observations.js` is present with an empty collection because no raw GPS observation is being attached to this image.
- Anchor: none. `spatialAnchor` is explicitly `null`.

The assignment is deliberately `candidate`, not `confirmed`, until the project owner approves the target-model name, alias set, `depicts` role and site-level precision. Candidate assignments are not eligible for factual map/search projections.

## Explicit non-claims

This pilot does not:

- assign the 25 July EXIF/GPS cluster to the tunnel or to any individual photograph;
- claim that `photo-251` was captured on 25 July;
- assign an exact camera position, tunnel entrance coordinate or surveyed tunnel geometry;
- create a route, route segment, map line, event occurrence, day-chapter relation or place-to-place link;
- modify `photo-251`, its legacy `metadata.locations`, `js/geography.js`, any other archive record, generated index or visitor-facing projection.

The target stores are not yet consumed by the production runtime. Existing archive metadata and geography projections remain authoritative until the read-only compatibility adapter and field-for-field parity gates are completed.

## Next gate

Project-owner review of this single candidate assignment. On approval, promote only the approved claim/status and then implement the read-only compatibility adapter with parity checks. If the owner does not approve the site-level depiction claim, retain or revise the candidate without promoting it.
