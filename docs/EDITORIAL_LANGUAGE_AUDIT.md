# JIHANKI — Editorial language audit

**Scope:** visitor-facing English text on `fix/sound-lab-audio-preview`, reviewed for generic, over-explained or AI-sounding phrasing.  
**Reference:** [Wikipedia:Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing) (used as a diagnostic checklist, not a detector or list of banned words).  
**Branch:** `fix/sound-lab-audio-preview`

## Editorial direction

The aim is not to make JIHANKI sound more literary, more academic or more “human” by adding personality everywhere. It is to let the actual material carry the writing.

Prefer:

- What is visibly in a photograph, what happened, where it happened, who made the work, what can be heard, and what the source actually says.
- First-person plural statements when they reflect our shared recollection or artistic interpretation.
- Short, plain captions for catalogue entries.
- Uncertainty stated once, concretely: what cannot be identified and why.
- The vending-machine voice only in machine UI, receipts, service messages and intentional fiction.

Avoid:

- A symbolic interpretation appended to every photograph.
- A paragraph that says an event is meaningful without saying what happened.
- Repeated “not X, but Y” framing when a direct statement would do.
- Abstract nouns stacked together (memory / presence / landscape / threshold / residue / connection) without a concrete referent.
- Headings that expose analysis scaffolding (“Possible themes”, “Observations”) as finished visitor copy.
- Repeating editorial caveats after the factual limit has already been made clear.

The Wikipedia guide itself warns that these are potential signs, not proof; the same patterns can occur in human writing. Do not rewrite a line merely because a flagged word appears.

## Priority 1 — Rewrite first

### 1. `data/documents.json` — repeated editorial scaffolding

This is the highest-priority content file. It contains long-form travel chapters, project statements, research notes and several layers of older material. It is also where the site most often slips into abstract summary language.

| Current wording / heading | Why it feels generic | Direction to take |
| --- | --- | --- |
| `Possible themes` (repeated across several expedition documents) | Reads like a planning prompt or LLM analysis heading, not a finished archive entry. | Replace with a heading drawn from the actual place or object: “Vending machines at night”, “Roadside shrines”, “The cave spring”, “Shop signs and Teto goods”. Where the list is private analysis, remove the heading from the public view. |
| `Possible theme` | Same issue, singular. The hedge is doing no useful work as a title. | Name the subject, or omit the heading. |
| `Observations` (several records) | Too broad to distinguish a personal impression, factual note or field report. | Use “What I noticed”, “On the walk to…”, “At the station”, or a concrete subject heading. Do not mechanically replace every instance with the same phrase. |
| `Possible connection:` | Vague association language; it sounds like an unfinished inference. | State the relationship directly if supported, e.g. “The shop appears in the photograph and in the performance filmed inside.” If uncertain, say exactly what is uncertain. |
| `Threshold objects.` | Abstract, theory-like label without telling the visitor which objects or why. | List the actual objects (machines, gates, mirrors, tunnels, signs) or remove the label. Keep “threshold” only where it is an intentional concept in the project text. |
| `Preserved memory.` | Broad conceptual phrase used as a label rather than a description. | Say what survives: “The visit is recorded in three photographs and a field note”, if that matches the record. |
| `Later development — GONSHAN / Higanbana (6–8 August)` | “Later development” is an editorial placeholder. | “GONSHAN and the higanbana images (6–8 August)” or another title that reflects the contents. |
| `Expedition note — Possible themes` | Combines a useful source label with an unfinished analytical heading. | “Expedition note — [place / subject / date]”. |
| `**Archive status:** this file preserves the source document's observations and possible themes without turning the recommendations into claims about actual folklore.` | Meta-commentary about editorial handling; it tells visitors how careful the archive is rather than showing them the facts. | Keep this as an internal note or replace with: “The suggested films are viewing references, not evidence for the fictional yokai.” |
| `The travel chapters are source-derived recollections, not independent historical verification. A suggested theme remains a possible theme; an encounter left unidentified remains unidentified; an approximate date or location is not made more precise without evidence.` | Overloaded procedural disclaimer and three-part parallel construction. | “These chapters follow the travellers’ notes. Dates and places remain approximate where the notes do not give a precise answer.” Put any source-specific caveat beside the affected record. |
| `The encounter remained undefined, but significant enough to record. Rather than explaining it immediately, its meaning remained open.` | “Significant enough” claims importance without evidence; “meaning remained open” is a polished but empty conclusion. | “We could not identify what we saw. We wrote it down so we would not forget the details.” Adjust to the actual encounter and first-person source. |
| `This marked an important distinction: the project was not only about monsters or ghosts. It was gradually becoming about the Japanese idea that landscapes themselves can possess presence.` | Abstract and overconfident. “The Japanese idea” generalises a personal artistic impression into a national cultural claim. | “At this point we were thinking less about individual monsters and more about the feeling that a place might have a presence of its own.” Keep this as our artistic impression, not a claim about Japan as a whole. |
| `The visit reinforced the idea that Japan's relationship with technology is not only futuristic and digital. It also encompasses preserved machinery, historical memory and artefacts carrying stories from previous generations.` | Generic culture-summary sentence, abstract contrast and tidy trio. | Describe the actual visit: the museum, machines, objects, labels, and what could or could not be photographed. Then add one personal sentence if needed. |
| `The cave was not only a geological formation. It was also associated with water, worship and the relationship between humans and the natural world. This connected directly with Koba-san's explanation that a small shrine was dedicated to the spring inside the cave.` | Repeats the “not only…but also” template and adds broad language before the useful detail. | “Inside the cave, Koba-san pointed out a small shrine dedicated to the spring.” Add geological detail only if it helps the visitor understand the place. |
| `Jihanki became a recurring visual marker and a personal metaphor for save points, orientation and the return of memories.` | “Recurring visual marker” and the abstract trio sound like outside analysis of the artist’s experience. | “We started noticing vending machines everywhere. They became a kind of save point during the trip.” Keep only if this matches the original note. |
| `The feeling that a jihanki was not simply a vending machine became stronger and stronger, although the idea had still not been clearly formulated.` | Awkward “not simply” contrast and “stronger and stronger” filler. | “We kept feeling there was something more to the machines, though we could not yet explain what.” |
| `The project should be understood as originating from the specific experience of being at Saiko and moving through its surrounding landscape, together with Julia Baranyuk, rather than as an abstract website concept designed independently of the journey.` | Defensive, abstract explanation of origin. | “JIHANKI began during the stay at SAIKONEON near Lake Saiko, while Eli Minin and Julia Baranyuk were travelling around the area.” Confirm names and wording against the source record. |
| `SAIKONEON is a place built around research, creation, exchange, and encounters between artists. The landscape around the residence — the lake, forest, mountain roads, small settlements, and isolated infrastructure — became part of the material of the trip rather than simply its backdrop.` | Promotional-sounding description and overbuilt contrast. | “At SAIKONEON, we worked, recorded sounds and travelled around Lake Saiko, the forest and nearby roads.” Replace with activities that are documented. |
| `DYNAKYRIS describes The Mountain Remembers as a work of memory rather than a travelogue. He associates it with…` | “Describes/associates” can sound like vague attribution. The next sentence lists motifs instead of quoting or identifying a specific statement. | Say what the artist wrote or said, with a link or quotation, or write a direct catalogue description of the video. |
| `The original wording is retained here rather than supplying an assumed romanized reading for the personal name.` | Process note about editorial restraint. | “The sign reads 三浦正重さん; the reading of the name has not been confirmed.” Keep the uncertainty, not the explanation of the editorial process. |
| `The Kyoto impressions are preserved as a personal account of the city and its temples, without reconstructing private lodging or unrecorded travel logistics.` | Meta-description of privacy boundaries. | “These notes cover the Kyoto visits and impressions. Private accommodation details are not included.” Or remove if the boundary is already obvious. |
| `The Osaka city impressions remain personal observations.` | Says almost nothing; “personal observations” is a generic category label. | Replace with the actual impressions, or remove the paragraph. |
| `The experience is recorded as a personal encounter rather than a broad statement about the city or its shops.` | Explains what the paragraph is not instead of describing the encounter. | State the specific shop, Teto imagery and what was seen. |
| `The first version imagined leaving the patches running and allowing them to change, rather than arranging them like a conventional song.` | Repeated negative contrast. | “The first version let the patches run continuously and change while they played.” |
| `That early idea is kept here because it explains why the project is built around processes rather than a fixed sequence.` | Meta-commentary and repeated contrast. | “This is why the work still uses running processes instead of a fixed sequence.” |
| `The exact code may change, but the important parts are that a fragment remains available for a while, grows older and can return in a different form.` | “Important parts” plus a tidy abstract list. | “A fragment stays available for a time. As it ages, the patch may alter it before playing it again.” |
| `The music reaches silence because there is less and less left to happen, rather than because everything is cut off at once.` | Neat contrast that restates the same idea already described concretely. | “As the patches lose activity, fewer sounds occur until the piece falls silent.” |
| `The five environments are collected here as one work. An external release link can be added when there is a public page to point to.` | Drafting note left in visitor-facing copy. | Remove the second sentence until a release link exists. |
| `Across the expedition notes, the project's focus develops through a sequence: yōkai folklore → strange encounters → contemporary infrastructure → landscape as presence → memory archive → created mythology.` | Over-neat conceptual timeline. The next sentence already admits the stages have no clear boundaries. | Replace the arrow ladder with a short first-person paragraph naming the actual change in interests, or omit it. |

**Other sections in this file to inspect:** all entries around the repeated “Possible themes” / “Observations” headings, plus the JIHANKI-origin statement, SAIKONEON description, cave visit, Kyoto/Osaka impressions, and final project summary. Do not change source quotations or structured claim statements merely to make the vocabulary less formal.

### 2. `data/archive.js` — catalogue captions

Captions should normally identify what is in frame and any confirmed context. A visitor can decide what it means.

| Current wording | Why it feels generic | Suggested direction |
| --- | --- | --- |
| `A fragmented music video… It is not a travel diary; the real places become part of an imagined landscape of memory.` | Ends with an abstract thesis after already describing the footage and lyrics. | “A music video assembled from footage around Mount Fuji, the Fuji Five Lakes, Aokigahara and Lake Saiko. Cedar paths, roads, caves, shrines and vending machines appear alongside field recordings and three UTAU voices. The lyrics return to lost names, old prayers and voices on the mountain.” |
| `The photograph is kept as a night-drive memory rather than assigned to a named route.` | Explains cataloguing policy, not the photograph. | “A narrow road disappears between the trees at night. The route has not been identified.” |
| `…so it remains a visual record rather than a named shrine or monument.` | “Visual record” is filler. | “A small stone marker stands beneath a tree. The inscription is too blurred to read.” |
| `The sequence adds to the archive's recurring road-as-threshold motif.` | Tells the visitor how to interpret the image using abstract curatorial language. | “Red traffic lights mark a bend in the road at night.” Use a motif note only in an essay where the connection is explained. |
| `This joins the first-night Jihanki photographs as another machine cluster at the edge of ordinary space.` | “Edge of ordinary space” is vague and theatrical. | “Several vending machines stand together beside the dark road. Similar machines appear in the first-night photographs near SAIKONEON.” |
| `This is a location-specific addition to the Jihanki archive, not only a thematic comparison.` | Defensive explanation and awkward “not only”. | “The machine was photographed in Kyoto beside the Kitaoji Shinmachi bus stop (北大路新町).” |
| `The first night-time vending-machine encounter near SAIKONEON and the origin of the JIHANKI memory archive.` | Repeats “memory archive” where the project name already provides context. | “The vending machine outside SAIKONEON on the first night of the stay. This encounter led to JIHANKI.” |
| `A person memory connected to かどや商店…` | “Person memory” is unnatural and impersonal. | “三浦正重さん at かどや商店, Nagahama. The archive includes the shop-front photograph, a photograph of the old counter and Takismana’s Performance fragment 02, filmed inside the shop. We remember him for the poster, the gifts and his kindness.” Use first-person/plural only if that reflects the intended voice. |

**General rule for the 250+ photo captions:** lead with the subject, then add only confirmed place/date/context. Remove phrases such as “the archive’s recurring motif”, “edge of ordinary space”, “visual record”, “part of the wider…”, “extends the motif”, “adds another layer”, “continues the theme” unless the sentence gives specific information that the caption otherwise lacks.

### 3. `media/video/README.txt` — older video descriptions

This file contains several conspicuously overwritten descriptions. It deserves a dedicated creative-writing pass, not a mechanical trim.

| Current wording | Concern | Suggested direction |
| --- | --- | --- |
| `The visuals are created using the digital collage technique… creating the sensation of piecing together scattered fragments of memory.` | Explains the technique, then explains its symbolic effect in generic language. | “The video layers old newspaper clippings, footprints and photographs of crimson higanbana (spider lilies) into a moving collage.” |
| `This is an audiovisual exploration of the memory of walls. The mica in the concrete absorbs the vibrations of decades…` | “Audiovisual exploration” is generic; the mica sentence invents a physical metaphor unless it is clearly the artist’s stated fiction. | “A piece about the sounds that seem to linger in old walls: footsteps, coins at a toll booth and a courier’s bicycle.” Keep decade/date details only if they belong to the artwork’s own text. |
| `…it’s not a special effect, but the archives of the past coming to the surface.` | Strong “not X but Y” construction, and “archives of the past” is inflated. | “When the figure doubles, the image suggests an earlier version of the room appearing over the present one.” Or use a plain production description if that is what the video shows. |
| `This song is a journey along a river at twilight, where fireflies are not merely lights, but voices from the other side. Each verse is a manifestation of their light…` | “Journey”, “not merely…but”, “manifestation”, and a three-part mythic gloss appear together. | “The song follows a river at twilight. Fireflies become voices in the lyrics: old blades, love that cannot touch and unborn souls. The refrain asks, ‘Is that you?’” Preserve the original imagery if it is intentional; this is a suggested trim, not a factual correction. |

### 4. `projects/aokigahara/index.html` and `data/documents.json` — Aokigahara pentalogy

The current Aokigahara prose is already much stronger than the earlier “SYSTEM FLOW” copy. Do not revert to abstract process diagrams. A few repeated explanatory moves can still be tightened.

| Current wording | Concern | Suggested direction |
| --- | --- | --- |
| `FIVE PLACES / FIVE IDEAS` | “Five ideas” is generic and does not identify the places. | “FUJISAN / AOKIGAHARA / SAIKO / VILLAGE / SHRINE”. |
| `The five environments… They are not sound portraits: each takes a different idea of time and human presence as its starting point…` | Defensive “not sound portraits” framing. | “Each part starts from a place near Mount Fuji and a different sense of time or human presence. Some of the links between the places are fictional.” |
| `WHY IT IS NOT SIMPLY RANDOM` | Defensive section title. | “HOW CHANCE WORKS” or “CHANCE AND RECALL”. |
| `Chance is used, but it is not left on its own. Events are limited by the rules of each patch…` | Same point as the heading; unnecessary rhetorical setup. | “Each patch uses chance within its own rules. An event can change the conditions for the next one.” |
| `The terms used in this dossier describe the music-making code. The project is not a scientific simulation of the forest.` | “Dossier” and defensive disclaimer. Keep the scientific boundary, but make it plain. | “These terms describe the Sonic Pi patches. They do not model the forest.” |
| `The music reaches silence because there is less and less left to happen…` | Repeats the “not X but Y” pattern after the process has already been explained. | “The patches gradually lose activity. New sounds become rarer until the remaining drones and reverberation fade.” |
| `Structure produced by interaction rather than a fixed score.` | Clear enough technically, but repeats the negative contrast. | “Structure that emerges as the patches interact.” Only use “emerges” if that is the intended technical meaning. |

The Aokigahara section contains technical language—state, event, probability, persistence, decay, mutation, feedback, emergence. Keep these where they have precise meanings in the code. The problem is not technical vocabulary; it is using technical terms as decoration or stacking them without explaining what the patch does.

### 5. `js/relationships.js` and `js/geography.js` — place and route descriptions

These files are mostly functional metadata, but some details are surfaced to visitors in relationship cards and place panels.

- `One of the two important checkpoints recorded in the daily note.` — remove “important”; simply say “The first checkpoint in the daily note. The stone carries a tanka associated with Mount Fuji.”
- `A viewpoint with a wooden structure, where clouds passed through the landscape and several videos were recorded.` — say what is seen: “A wooden viewpoint above the ridge. Clouds moved across the view; several videos were recorded here.”
- `an ordered memory sequence rather than a plotted hiking route` — shorten to “The stops are shown in the order described. The trailhead and descent route are unknown.”
- `The archive connects its shop-front photo…` — “The archive includes the shop-front photo, a photograph of the counter, and Takismana’s performance filmed there.”

Preserve exact uncertainty statements about unknown trailheads, unidentified locations, map pins and camera positions. Those are useful. Remove only the meta-rhetoric around them.

## Priority 2 — UI voice and repeated system vocabulary

These phrases are not automatically wrong. Some are part of the vending-machine fiction and give the interface a consistent voice. Review them as a group rather than replacing them globally.

| File | Current wording | Recommendation |
| --- | --- | --- |
| `js/receipts.js` | `ITEM DISPENSED.` | Use a literal transaction confirmation on the receipt. Keep `MEMORY ARCHIVE` as the installation identity. |
| `js/inventory.js` | `RESTOCKING IN PROGRESS`, `OUT OF STOCK`, `NOT AVAILABLE FOR DISPENSING`, `IN STOCK` | Stock states now use normal vending-machine language. The category names and archive concept remain separate. |
| `js/anomalies.js` | `UNREGISTERED MEMORY DETECTED`, `THE MACHINE REMEMBERS`, `RECORD PRESERVED AS FRAGMENT` | Keep these as rare anomaly messages. Their uncanny wording is intentional and works because it is not used for ordinary transactions. |
| `js/machine.js` | Purchase, stock, loading and error messages | Use `ITEM`, `RECORD` and `TRANSACTION` for ordinary operations. Keep `MEMORY MAP`, `MEMORY ARCHIVE`, `MEMORY ARCHAEOLOGY` and the physical `MEMORY / PICK UP` control as established installation language. |
| `js/maintenance.js` | `CURRENT ITEMS`, `PREVIOUS CYCLE ITEMS`, `ITEMS ROTATED OUT` | Service mode should describe the actual stock rotation. The internal `residue` state remains unchanged in code. |
| `js/collection.js` | Collectible-object stamps and inscriptions | Replace abstract generated aphorisms with brief statements about issue, collection and filing. Keep `memory-trace` as the named curated feature. |
| `js/personality.js` | `NIGHT CIRCUIT / MEMORY SIGNALS ACTIVE` | Keep as a rare personality line. The machine can still speak strangely when it is meant to. |
| `js/quiet-signals.js` | `THE CLEARING REMAINS / NO FURTHER DETAILS AVAILABLE` | Keep as the single curated Satyam 1 signal. It is specific to that trace, not general stock or navigation copy. |
| `js/memory-traces.js` | `MEMORY TRACE / SATYAM 1` and its trace title | Keep: this is a deliberately named, curated object with source records and a defined trigger. |

The UI vocabulary is now divided by purpose:

- **Installation identity:** keep “MEMORY ARCHIVE”, “MEMORY MAP”, “MEMORY ARCHAEOLOGY” and the physical “MEMORY / PICK UP” control.
- **Ordinary operations:** use “item”, “record”, “transaction”, “in stock”, “out of stock” and “not available for dispensing”.
- **Deliberate fiction:** keep “THE MACHINE REMEMBERS” and the rare anomaly / Satyam 1 signal language. Do not use those lines for routine errors.
- **Implementation vocabulary:** do not rename event types such as `memory-opened` or `memory-dispensed`, object kinds such as `memory-trace`, storage keys, CSS selectors or archive IDs as part of copy editing.

Do not rename code identifiers, event names, schema values or CSS selectors as part of a copy edit unless every reference has been audited. Examples include `memory-opened`, `memory-dispensed`, `memory-trace`, `project-dossier`, and `possible-same-viewpoint`. These are implementation vocabulary, not reader-facing prose.

## Priority 3 — README and internal documentation

- `README.md`: “interactive memory archive” is a useful one-line description of the project and can stay. The repository map is technical documentation, so words such as “canonical”, “structured” and “runtime” are acceptable there.
- `data/README.md`: the explanation of the two content layers can stay. Review only sentences that narrate editorial caution rather than the data model.
- `media/video/README.txt`: see the dedicated section above.
- Code comments and validator messages should not be rewritten merely to reduce a keyword count.

## Search checklist for the next manual pass

Use these as search terms, then judge the whole sentence. Do not bulk-replace them.

**Generic interpretation:**  
`possible theme`, `possible connection`, `observations`, `later development`, `threshold object`, `preserved memory`, `significant enough`, `meaning remained open`, `important distinction`, `reinforced the idea`, `broader statement`.

**Superficial significance / AI vocabulary:**  
`serves as`, `stands as`, `testament`, `underscores`, `highlights`, `interplay`, `intricate`, `multifaceted`, `pivotal`, `crucial`, `significant`, `broader`, `enduring`, `vibrant`, `robust`, `fosters`, `enhances`, `showcases`, `landscape` (when abstract), `tapestry`.

**Rhetorical templates:**  
`not simply`, `not only`, `not merely`, `not X but Y`, `rather than`, `instead of`, `more than`, `This marked an important`, `This reflects`, `This suggests`, `This demonstrates`, `Taken together`, `Ultimately`.

**Meta-editorial / source disclaimers:**  
`the archive preserves`, `the original wording is retained`, `not independent historical verification`, `without turning ... into claims`, `not assigned to`, `not reconstructed`, `the exact ... is not established`.

These are search leads, not banned phrases. “Rather than” is appropriate when it expresses a real technical distinction; a disclaimer about an unidentified place can be important and must not be removed.

## Suggested order of work

1. Rewrite repeated headings and short interpretation paragraphs in `data/documents.json`.
2. Clean catalogue captions in `data/archive.js`, starting with the entries listed above; keep the rest factual and concise.
3. Rewrite older creative descriptions in `media/video/README.txt` while preserving imagery and artistic intent.
4. Tighten the Aokigahara page and keep the technical explanation grounded in what the Sonic Pi patches do.
5. Review UI strings as a separate pass so the machine has a deliberate vocabulary rather than saying “memory” everywhere.
6. Run archive and interface validators after each content batch. Confirm document JSON still parses and all content IDs, links, source notes and uncertainty labels remain intact.

## Important preservation rules

- Do not invent dates, locations, people, cultural meanings or source certainty.
- Do not turn a personal impression into a statement about “Japanese culture” or Japan as a whole.
- Do not remove explicit uncertainty where it protects against false identification.
- Do not flatten creative writing into sterile cataloguing. Descriptions of songs and videos can remain poetic; they should sound like the artist’s imagery, not a universal art-critical template.
- Do not remove machine-fiction language from deliberately fictional UI states simply because it contains words like “memory”, “archive”, “fragment” or “residue”.
- Make edits on `fix/sound-lab-audio-preview` only. Leave `main` unchanged.

## Reference

Wikipedia, [“Signs of AI writing”](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing). Particularly relevant sections: vague expression of connection or association; superficial analyses; high density of generic AI vocabulary; negative parallelisms; rule of three. The page explicitly cautions that these are descriptive indicators, not proof of AI authorship.
