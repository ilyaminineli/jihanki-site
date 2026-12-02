# JIHANKI — Experience Terminology

A shared vocabulary for project discussions, visitor-facing copy and implementation notes.

| Term                              | Meaning in JIHANKI                                                                                                            | Use carefully                                                                                |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| **Exploratory web artwork**       | The clearest practical description of the visitor experience: a web-based artwork explored through fragments and connections. | Recommended public descriptor when “art game” may mislead.                                   |
| **Art game**                      | The broader artistic category and ambition: an artwork with interaction, changing states, discovery and game-like systems.    | Fine for describing the project's direction, but do not imply conventional goals or winning. |
| **Memory archive**                | The material and its preservation structure: photographs, recordings, writing, events, works, sources and relationships.      | It describes the archive layer, not the full experience.                                     |
| **Rhizome / network**             | The non-linear relationship structure through which a fragment can lead into several contexts.                                | Useful for the artistic concept; explain in plain language when speaking to visitors.        |
| **Exploration**                   | A visitor's act of following links, opening fragments, moving between views and discovering context.                          | Use for the current exploration mode.                                                        |
| **Path / visitor path**           | The sequence of records a visitor has encountered during a visit.                                                             | Do not call it a geographic route unless it represents actual travel.                        |
| **Route**                         | A documented journey or geographical sequence between places.                                                                 | Keep distinct from a visitor's sequence of clicks.                                           |
| **Event**                         | A bounded occurrence or visit supported by recollection or sources.                                                           | A date, location or shared topic alone does not establish an event.                          |
| **Relationship / connection**     | A curated, typed link between two records, with a stated reason or evidence.                                                  | Avoid generic “related items” when a more precise label exists.                              |
| **Trace**                         | A designed record or discovery that can emerge from a meaningful sequence of encounters.                                      | State its trigger and meaning in implementation documentation.                               |
| **Collection**                    | Items a visitor deliberately saves in their own browser.                                                                      | Do not imply account sync or shared server storage.                                          |
| **Receipt**                       | A machine-styled record of an interaction or dispensed item.                                                                  | It can be an artefact of the experience, not proof of a real-world transaction.              |
| **Easter egg / hidden discovery** | An optional interaction or content fragment found through attention or a condition.                                           | Do not use this label for essential controls or ordinary navigation.                         |
| **Quest**                         | A specific authored sequence involving a task, question, puzzle or defined objective.                                         | Not a synonym for the whole JIHANKI experience.                                              |
| **Game mechanic**                 | A rule-driven interaction that changes available actions, state or feedback.                                                  | Every mechanic should serve discovery, memory, orientation or the machine concept.           |

## Copy guidance

Prefer:

- “Follow a connection to another fragment.”
- “Save this item to your collection.”
- “Retrace the records you have opened.”
- “This photograph was taken during the August road trip.”
- “The recording was made while cycling; the contributor remembers it as…”
- “The place has not been identified.”

Avoid:

- “Begin your quest” unless there is a real quest;
- “Complete the archive” or “collect them all” as the default objective;
- “Your route” when referring to a click history;
- “The machine remembers you” unless the relevant state is actually stored and its persistence is explained;
- “Discover the hidden truth” where the material offers no such answer.

## Liminal art-game language

| Term                           | Meaning in JIHANKI                                                                                                                                   | Use carefully                                                                                            |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| **Liminal art game**           | The artistic form: an exploratory work shaped by thresholds, transitions, absence, recurrence and uncertain context.                                 | It does not mean that the work must be horror, a maze or a conventional game with objectives.            |
| **Liminality**                 | The quality of being between states, places, purposes or moments: travelling/stopping, arriving/leaving, familiar/unfamiliar, documented/remembered. | Do not reduce it to empty corridors or a visual filter.                                                  |
| **Dream logic**                | Associative transitions and altered context that make one fragment lead unexpectedly to another.                                                     | The archive's factual claims remain grounded; dreamlike presentation is not permission to invent events. |
| **Threshold**                  | A point of transition between spaces, states or contexts; the vending machine itself can operate as one.                                             | Use for a concrete interaction or an intentional concept, not as a decorative synonym for every object.  |
| **Drift**                      | Open-ended movement through the archive without a compulsory destination.                                                                            | The visitor must retain orientation and a way back.                                                      |
| **Machine state**              | A defined condition of the machine or interface that can respond to visitor actions or archive conditions.                                           | Document triggers, persistence and reset behaviour.                                                      |
| **Dream chart / visitor path** | A visual record of the actual fragments encountered by one visitor.                                                                                  | It is not a psychological diagnosis, a score or a geographical route.                                    |

## Confirmed machine-world model

| Term                      | Meaning in JIHANKI                                                                                                              | Use carefully                                                                           |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| **Machine-world**         | The complete experiential world formed by the vending machine's surface, operations, internal geography and accumulated memory. | The machine is the world; it is not merely a portal into a separate world.              |
| **Cabinet / surface**     | The visible body and controls of the machine.                                                                                   | Do not treat the cabinet as disposable decoration.                                      |
| **Operation / machinery** | The rules for stock, dispensing, receipts, collection, service and machine state.                                               | Keep operational behaviour internally consistent and honest about what is simulated.    |
| **Internal geography**    | The representation of places, events, rooms and connected archive regions within the machine.                                   | Distinguish represented geography from real-world coordinates and actual travel routes. |
| **Room / region**         | A contextual cluster of records presented as a part of the machine's internal world.                                            | Do not duplicate archive records to create room contents.                               |
| **Machine memory**        | Local or authored state that can affect later presentation and discoveries.                                                     | State exactly what is stored, where it persists and how it can be reset.                |

| **Machine-hosted gameplay** | Gameplay that takes place through the existing JIHANKI cabinet application. | The cabinet remains the persistent host; a separate game page or app shell is not allowed. |
| **CRT scene / machine view state** | A room, region, clue, archive view or internal environment rendered inside the existing CRT/screen or an approved cabinet surface. | A scene is a content/view state, not a separate HTML page. |
| **Game engine (internal)** | Modular logic for state, conditions, objects, quests and saves. | Separate code modules do not imply a separate player-facing game application. |

## Owner-correction briefs — current owner decisions

Before using this reference to plan or execute a new design/research task, consult the [Owner-Correction Briefs index](../implementation/owner-correction-briefs/README.md) and review any relevant owner correction. The briefs preserve explicit findings from the project owner's review of the integrated application; relevant corrections supersede older conflicting assumptions in this document. Record applicable brief and correction-item IDs in the new task and handoff. A correction is SOLVED only after its requested result is implemented and verified, with exact commit/test evidence and browser/device evidence for UI work. Do not treat a design proposal, research note or documentation-only change as a solved runtime defect.
