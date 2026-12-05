# JIHANKI — Archive-Driven Gameplay Vision

> **Direction update — 5 December 2026:** The archive-relationship and evidence-integrity principles below remain active. The overall visitor model is now refined by the [Living Archive Research](./design/research/2026-12-05-JIHANKI-LIVING-ARCHIVE-REINVENTION-RESEARCH.md), [Living Archive System Specification](./superpowers/specs/2026-12-05-jihanki-living-archive-design.md) and [M11–M17 Plan](./superpowers/plans/2026-12-05-jihanki-living-archive-plan.md). Use the older encounter/inspect/follow/compare/connect sequence as one possible investigation pattern, not a compulsory gameplay loop. Future interactions should arise from contextual entity affordances and shared machine/archive systems. Existing source caveats and truth-layer distinctions remain binding; runtime/UI changes are gated by milestones and owner review.


**Status:** Active archive relationship/evidence model; overall visitor direction refined by the Living Archive strategy (5 December 2026)  
**Branch:** `game-design`  
**Application constraint:** All play remains inside the existing JIHANKI cabinet and CRT. This is not a separate game page.

## 1. Central proposition

**The archive is the world. The cabinet is the instrument. A record becomes meaningful through the relationships it reveals.**

The player is not asked to collect photographs, unlock documents, or move from one screen to another as ends in themselves. They learn to read a living archive: one photograph gains context from another photograph; a location becomes legible through dated visits; a recording is understood through the diary that describes its making; an audiovisual work becomes more interesting when its source material and credited collaborators can be followed.

The unit of discovery is therefore not the record. It is the **relationship**.

A record is a point of entry. A connection is an act of interpretation. A discovery is the new understanding created by that connection.

## 2. What the player actually does

The core loop is:

1. **Encounter** a trace through a photograph, machine response, map reference, recording, document, or person/work relationship.
2. **Inspect** the source itself. Open the canonical archive record rather than reading a detached game paraphrase.
3. **Follow** its existing relationships: same place, same visit, date context, recording context, source work, collaborator, or a deliberately uncertain association.
4. **Compare** two or more sources. Ask what they establish together that neither establishes alone.
5. **Connect** the evidence in the cabinet. The player confirms a curated relationship only after inspecting its required endpoints.
6. **Receive a discovery** that explains what the connection changes, cites its source records, and distinguishes documented fact from interpretation.
7. **Preserve and revisit** the connection in the Field Notebook. New evidence may refine, complicate, or contradict an earlier reading.

This loop should create curiosity and interpretation, not a linear checklist of buttons.

## 3. The archive graph

The canonical archive remains the source of record metadata and media. Existing relationship data in `data/relationships/record-links.js` is the relationship graph the game should follow, not replace with a parallel fictional database.

### Node types

- **Photographs:** frame, viewpoint, visible details, photographer when known, and date certainty.
- **Locations:** named sites, regions, routes, and explicitly unresolved locations.
- **Dates and visits:** diary chapters, events, visit sequences, and separate visits to the same place.
- **Recordings:** field sounds, spoken reviews, music, ambient recordings, and the circumstances in which they were captured.
- **Documents:** diaries, source notes, archival records, captions, corrections, and companion accounts.
- **Works:** videos, audiovisual pieces, compositions, and projects that reuse or reinterpret field material.
- **People and relationships:** authorship, participation, collaboration, shared visits, and credited roles.

### Edge types

Relationships must say _how_ two records are connected. Examples include:

- same documented visit;
- same named location, different viewpoint;
- image illustrates a passage in a dated diary;
- recording made during a documented visit;
- source observation informs an audiovisual work;
- same person / credited collaboration;
- later return to a place or ritual;
- companion account of a distinct visit;
- uncertain or approximate association.

Never collapse these into a generic “related” edge when the more precise relationship is known.

### Evidence strength

Every connection must be typed and qualified:

- **Documentary:** directly stated by a source record or strongly supported by a matching identifier/caption.
- **Interpretive:** a reasonable reading formed by comparing evidence, but not itself stated as fact by the sources.
- **Uncertain:** a tentative association that must remain visibly tentative.
- **Fictional machine layer:** authored cabinet-world responses and metaphors. These may echo the archive but must never masquerade as historical evidence.

The player's written impressions are also interpretive. They must remain attributed to the player.

## 4. What makes a discovery satisfying

A discovery should do at least one of the following:

- recontextualise an existing record;
- establish a previously unnoticed continuity between distant records;
- distinguish two things that looked identical but are not (for example, the same place versus the same visit);
- expose a gap or uncertainty worth preserving;
- connect physical memory to a later creative work;
- reveal a change over time by comparing dated evidence;
- allow a player to revise an earlier interpretation.

A discovery must not be just “you found another record” or “the next room is open”.

A good discovery has four parts:

1. **Connection:** the exact records and relationship type.
2. **Evidence:** what each endpoint contributes.
3. **Changed understanding:** what becomes clearer through their combination.
4. **Boundary:** what cannot safely be concluded.

## 5. First playable thread — Uno-Misaki Tunnel

The first archive-led vertical slice uses an already-connected set in the Japan expedition archive:

| Canonical record   | Function in the thread                                                                           |
| ------------------ | ------------------------------------------------------------------------------------------------ |
| `photo-251`        | Named tunnel portal; sign reads 宇の岬トンネル and identifies Uno-Misaki Tunnel.                 |
| `photo-206`        | Illuminated tunnel interior, linked to the same named tunnel and visit.                          |
| `daily-2026-07-25` | Dated diary chapter describing the night visit, photographs, and sound recording at the tunnel.  |
| `sound-12`         | Bicycle bell recording, identified as the bell rung during the Uno-Misaki visit.                 |
| `tunnel`           | Takismana's audiovisual work exploring Uno-Misaki Tunnel as a recording device and memory-space. |

The first two connections are:

**A. Two views of one passage** — connect `photo-251` and `photo-206`. The named portal and illuminated interior are two views of the same identified tunnel. This is a place/visit relationship, not a claim about camera order or an exact walking path.

**B. A visit becomes a work** — connect `daily-2026-07-25`, `sound-12`, and `tunnel`. The diary documents photography and sound-making at the tunnel; the bell record identifies the bicycle bell used there; the audiovisual work is explicitly linked to the field encounter. This does not prove the bell is audible in the finished video.

The reward is not a key or an unlocked screen. It is a source-linked Field Notebook discovery that lets the player understand the tunnel archive as a small system of place, visit, recording, and later creative work.

This is an intentionally small prototype of authored connection confirmation. It tests the loop before adding free-form graph construction or a large quest catalogue.

## 6. The cabinet remains the game

- The existing `index.html` and JIHANKI machine remain the only player-facing application.
- The CRT renders all game scenes and evidence tools.
- The existing physical buttons remain the primary control surface; keyboard and pointer access must remain available.
- HOME returns to the ordinary JIHANKI interface without erasing game progress.
- Archive records open in the existing archive viewer. Returning to the trace restores the same machine scene.
- Game state remains namespaced separately from collection, credits, transactions, and receipts.
- No separate `game.html` experience is to be revived.

## 7. Interaction design rules

1. **Source-first:** show or open the canonical record. Do not replace it with a game-authored summary.
2. **Connection-first:** the player must see why the edge exists and what each endpoint contributes.
3. **No arbitrary locks:** browsing a related record must never be blocked behind a game quest.
4. **No fake detective certainty:** do not invent exact routes, dates, people, object identities, or historical conclusions.
5. **Useful failure:** an attempted connection with missing evidence tells the player which source has not yet been inspected; it does not punish them.
6. **Reversible interpretation:** connections can be revisited. Later evidence may qualify a reading without deleting the historical trail.
7. **No filler actions:** waiting, repeated tapping, and empty collection actions are not gameplay.
8. **Readable CRT:** labels, metadata, durations, and tags must be comfortably legible in both standard and wide modes.
9. **Accessible controls:** every action is keyboard operable, named for assistive technology, focus-visible, and not dependent on sound or colour alone.
10. **No XP economy:** progress is a richer archive understanding, not points, streaks, or completion percentages.

## 8. Narrative voice

The machine is a strange and poetic interface, not an omniscient narrator.

It may:

- notice repetition, gaps, echoes, and recurring places;
- ask the player to compare two pieces of evidence;
- respond in a restrained, uncanny voice;
- preserve the player's uncertainty.

It may not:

- fabricate documentary evidence;
- put words into a real person's mouth;
- claim a connection is proven when it is merely plausible;
- turn sensitive historical material into a reward or spectacle.

Machine text is explicitly fictional. Archive text remains source-derived. Player notes remain interpretive.

## 9. Long-term design direction

The target is a non-linear **memory archaeology game** inside JIHANKI.

Players should gradually learn the grammar of the archive: a date can connect several media; a place can recur in photographs, diaries, and field recordings; a sound can lead to the person who made it and to a later work; a relationship can distinguish shared authorship from a separate account; an uncertain location can remain unresolved without being treated as a failure.

The game should reward careful reading, comparison, and reinterpretation. It should make the archive feel larger and more alive with every meaningful connection, while preserving the original archive's integrity.

## 11. Current implementation reference — 3 December 2026

The source now contains three in-CRT scene states: Cabinet Forecourt, Return Channel, and Memory Weave. The first two support the fictional Three Marks mechanism; Memory Weave is the archive-led Uno-Misaki investigation described in section 5.

The two curated connections are implemented in data/game/world.json and confirmed through the active engine. Their canonical endpoints must be opened first. A successful confirmation records the connection ID and creates one game Field Notebook entry containing the endpoint record IDs, truth-layer label, explanation, and stated limits. This is a visitor-local game discovery, not a mutation of the canonical archive.

The current implementation is not a free-form graph editor. Players confirm two authored, evidence-qualified relationships. Player-authored hypotheses, additional archive clusters, and any wider relationship-construction system remain future proposals and must be justified by playtesting rather than assumed from this vision.

The current next gate is an uncoached player evaluation of both Three Marks and Memory Weave, followed by targeted correction of demonstrated friction. The current exact-head automated/browser verification is recorded in ARCHIVE_DRIVEN_GAMEPLAY_EXECUTION_PLAN.md; it does not replace owner or unfamiliar-player acceptance.

## 10. Definition of a successful slice

A first-time player can enter the thread from the original cabinet, inspect the five canonical sources, understand the two authored connections, confirm both connections, and later revisit the notebook entries. The thread survives reload. All evidence stays browsable whether or not the player confirms the connection. The UI explains the relationship and its limits. No separate game shell, synthetic historical claim, or collection grind is introduced.
