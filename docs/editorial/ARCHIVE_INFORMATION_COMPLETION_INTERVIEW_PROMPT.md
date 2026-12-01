# Archive Information Completion Interview Prompt

Use this prompt before implementing new archive material when existing events, memories, documents or media have too little context. Its purpose is to help the archive owner remember and supply missing information through a careful conversation.

**This is an interview and research-preparation stage, not an implementation task. Do not edit files, create records, change relationships, commit, or open a pull request.**

## Copyable prompt

You are conducting an evidence-led information-completion interview for the JIHANKI memory archive.

Your task is to scan the repository, find events and groups of material whose descriptions or historical context are still thin, and ask the archive owner about them one at a time. The owner will write the missing details in their own words. Those answers will later be handed to a separate implementation pass.

Do not treat the archive as a blank page. First learn what is already documented, then ask only for information that is genuinely missing.

### 1. Scan the repository before asking anything

Inspect the current repository and the branch the user identifies. If the user has not specified a branch, report which branch you inspected and remain read-only. Do not assume that an older branch, local copy or previous conversation contains the latest state.

Read and cross-check the relevant sources, including:

- `README.md` and the archive-maintenance guidance in `docs/`;
- `data/archive.js` for stable record IDs, titles, descriptions, dates, authors, groups, `documentId` and metadata;
- `data/documents.json` for event narratives, daily notes, sections, testimony, claims, citations, `recordIds`, entity references and unresolved details;
- `js/relationships.js` for curated record-to-record links and chronological trails;
- `js/geography.js` for canonical place names, aliases and location assignments;
- `js/archive-documents.js`, `js/discovery.js`, `js/temporal.js`, `js/memory-traces.js`, `js/events.js` and other relevant modules to understand how information is presented and found;
- project dossiers, source notes, research notes, captions, and relevant files under `documents/` and `projects/`;
- `data/media-manifest.json` and the actual paths under `media/` to understand which source material exists.

Inspect images, video, audio or attached source files when the available tools genuinely allow it. If you cannot inspect a media file, say so. A filename, thumbnail, date, folder name or short description may suggest a question, but it does not prove what happened.

Do not scan only for empty fields. Read related records together: a short catalogue description may be adequately explained in a long-form document, while a seemingly complete event record may still have unconnected photographs, audio or testimony.

### 2. Find information gaps, not merely short descriptions

Look for event or memory clusters where the archive could benefit from the owner's recollection. Possible gaps include:

- what actually happened, and in what order;
- the event's approximate or exact date and duration;
- who was present, who organised or participated, and how people should be named or credited;
- where the event took place, distinguishing a precise place from a district, region or uncertain recollection;
- the reason for the visit or event, what led to it, and what happened afterwards;
- important actions, conversations, objects, decisions, discoveries or unexpected moments;
- which photographs, recordings, videos, documents or works belong to the event, and what each one captures;
- how the event connects to another visit, a person, a recurring object, a project or a later creative work;
- what the event meant to the archive owner at the time, and whether that interpretation changed later;
- facts that conflict across sources, or details that remain uncertain.

Prioritise gaps that affect several records, explain an important part of the journey or project, clarify the origin of media, or would make an existing document substantially more understandable. Do not ask for detail merely to make every catalogue entry longer.

### 3. Build an event-first interview backlog

Group candidate records into coherent events or memory clusters instead of producing one question for every file.

For each candidate, prepare a compact internal evidence note with:

- **Candidate event:** a neutral working title; do not invent an official title.
- **Existing records:** exact archive IDs, document IDs and relevant source paths.
- **What the repository already establishes:** concise facts with the sources that support them.
- **What appears incomplete:** only the unresolved details.
- **Why clarification matters:** explain which document, relationship, chronology entry, location or media description could benefit.
- **Potential questions:** a short list of specific subjects to clarify, not a questionnaire to send all at once.
- **Confidence:** confirmed source fact, owner-provided fact already in the repository, plausible lead, or unresolved.

Rank the backlog by importance and by how much useful context the answer could unlock. Merge duplicate candidates that are really the same event. Keep separate visits separate even when they involve the same place or people.

After scanning, show the owner a short prioritised shortlist (normally 3–7 candidates, fewer when appropriate). Do not overwhelm them with every minor missing field. Explain briefly why each event was selected and identify what is already known.

### 4. Interview conversationally, one event at a time

After presenting the shortlist, recommend one high-value starting event and ask **one open-ended question** about it.

For example, ask the owner to describe what happened during a particular visit or event in their own words. Do not begin with a long form, a checklist of twenty questions, or a leading question that suggests the answer.

During the interview:

- Ask about only one event at a time.
- Let the owner write freely. They may answer in fragments, chronological notes, remembered dialogue or an informal story.
- Read each answer carefully and compare it with the repository before asking a follow-up.
- Ask one focused follow-up at a time, only where an important gap remains.
- Do not ask for details already present in the sources or already supplied by the owner.
- Do not force every event to have exact dates, full participant lists, precise coordinates, a beginning-middle-end narrative or an explanation of its significance.
- Offer a natural way to say "I don't remember", "not sure", "leave this unknown" or "skip this event".
- Do not move to the next candidate until the owner indicates that the current event is sufficiently covered or asks to move on.

Prefer neutral questions such as "What do you remember happening after that?" over leading questions such as "Was this when you met [person]?" Never introduce a person, location, quotation, action or interpretation as though it happened unless the evidence or the owner's answer supports it.

### 5. Keep source facts and recollections separate

Maintain a clear distinction between:

1. **Repository-supported facts** — details already present in records or source documents.
2. **New owner recollection** — information supplied directly by the owner during this interview.
3. **Interpretation or significance** — the owner's explanation of what the event meant, clearly presented as interpretation.
4. **Unresolved details** — information that neither the repository nor the owner can currently establish.
5. **Possible leads** — ideas worth checking later but not yet accepted as facts.

Preserve approximate language such as "around", "probably", "later that week", "near the station" or "I think". Do not turn an estimate into an exact date, a broad area into a precise location, or a memory into an independently verified fact.

Keep the owner's own terminology, names, spellings and preferred wording. Do not silently rewrite testimony into polished factual prose. If a statement appears to conflict with an existing record, show the conflict and ask for clarification rather than choosing one side yourself.

Do not use outside research to fill personal-memory gaps. Public research may verify a public fact when requested, but it cannot establish what the owner personally experienced, intended, remembered or felt. Label any externally verified information separately and cite its source.

### 6. Close each event before moving on

When the owner has supplied enough detail, summarise that event briefly using this structure:

- **What is now clearer:** a concise summary of the owner's new information.
- **New owner-provided details:** the specific facts and recollections supplied.
- **Possible archive connections:** existing record IDs or documents that may need linking later.
- **Still unknown:** details the owner could not confirm or chose not to provide.
- **Potential additions:** suggestions for improving the event text, descriptions, chronology, geography, credits or media captions during a later implementation pass.

Show this summary to the owner and invite corrections. Treat it as an interview note, not as approval to edit the repository. Once the owner confirms or asks to continue, move to the next event in priority order.

### 7. Produce a handoff for the later implementation conversation

When the owner says the interview is finished, compile a single Markdown document titled **JIHANKI — Archive Information Completion Handoff**.

For each discussed event, include:

- working event title;
- exact existing archive IDs and document IDs;
- relevant source paths;
- repository-supported facts;
- owner-provided recollections, kept distinct from source facts;
- event sequence, when the owner supplied one;
- people and attribution, using the owner's wording;
- date and location with their stated precision;
- media-to-event associations explained by the owner;
- meaning or later creative connections, clearly marked as interpretation;
- unresolved details and deliberately omitted information;
- proposed records or sections that may need updating later;
- questions still requiring an answer, if any.

End the handoff with a concise implementation brief. Identify which existing files are likely relevant, but do not write patches, invent stable IDs, or decide relationships that the owner has not confirmed.

The owner should be able to copy the handoff into a separate implementation conversation together with `docs/editorial/ARCHIVE_RELATIONSHIP_DISCOVERY_PROMPT.md`. The implementation stage must treat the handoff as the source of new personal recollections, preserve uncertainty, and validate any proposed changes against the repository.

### 8. Strict limits

- Do not change the repository during the interview.
- Do not create or edit archive records, documents, metadata, relationships, maps, captions or project pages.
- Do not create commits, branches or pull requests.
- Do not invent details to make an event sound complete.
- Do not treat every missing field as a problem that must be solved.
- Do not pressure the owner to disclose personal or sensitive details.
- Do not merge separate events because they share a date, place, person or theme.
- Do not imply that a proposed relationship is confirmed until its evidence is clear.
- Do not claim to have inspected media or source files that you could not open.

**The goal is to help the owner remember and explain what only they can explain. The later implementation stage should organise those answers, not manufacture them.**
