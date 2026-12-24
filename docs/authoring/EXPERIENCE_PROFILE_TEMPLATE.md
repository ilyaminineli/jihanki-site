# Experience Profile — Authoring Template (schema v1)

**Status:** Production authoring contract, version 1  
**Target milestone:** M14 — Contextual affordances and shared interaction runtime  
**Schema:** [`schemas/experience-profiles.schema.json`](../../schemas/experience-profiles.schema.json)  
**Runtime:** `js/experience-runtime.js`  
**Registry validation:** `node scripts/validate-experience.mjs`

Use this template for optional contextual actions attached to a canonical archive record. A profile does not copy the record, change its metadata or create another source of historical truth.

## Profile identity

- **Profile ID:** stable lowercase kebab-case ID
- **Entity:** `{ "kind": "record", "id": "<canonical-record-id>" }`
- **Status:** proposed / reviewed / accepted / deprecated
- **Source owner / reviewer:**
- **Canonical source path:**

## Supported affordance fields

Each affordance uses only:

| Field             | Contract                                                                      |
| ----------------- | ----------------------------------------------------------------------------- |
| `id`              | Stable lowercase kebab-case ID, unique within its profile                     |
| `label`           | Visitor-facing action label                                                   |
| `description`     | What the action does, without claiming more than the source supports          |
| `handlerId`       | One of the registered finite handler IDs below                                |
| `preconditions`   | Array of registered condition IDs, rechecked at invocation                    |
| `unavailableText` | Plain explanation when preconditions fail                                     |
| `persistence`     | Must match the handler contract; both v1 handlers use `none`                  |
| `returnContext`   | Must match the handler contract; both v1 handlers use `source-record`         |
| `view`            | Required only by `machine.open-record-atlas-view`: `territory` or `chronicle` |

No JavaScript, CSS selectors, raw state paths, expressions, prompts, network calls or arbitrary mutation names belong in a profile.

## Registered v1 handlers and preconditions

| Handler                           | Purpose                                                     | Required/compatible preconditions                                                           |
| --------------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `machine.open-record-connections` | Open the record's existing typed-relationship view in Atlas | `record-has-relationships`, `archive-view-available`                                        |
| `machine.open-record-atlas-view`  | Open a record-focused Territory or Chronicle view in Atlas  | `record-has-place` for Territory; `record-has-date` for Chronicle; `archive-view-available` |

Preconditions:

- `record-has-relationships` uses the existing typed relationship API. It does not infer a relationship from shared place membership.
- `record-has-place` uses the existing geography module's reviewed record-location membership. It does not turn a place label into a precise camera coordinate.
- `record-has-date` uses the existing temporal parser and the record's catalogue date field. Chronicle preserves the date's precision and explicitly distinguishes catalogue date from event, capture, inscription and import dates.
- `archive-view-available` asks the public machine adapter whether the exact source record and requested Atlas view can be opened in the current machine state.

## Source and truth boundary

Before proposing an affordance, record:

- what the canonical source directly establishes;
- what is attributed recollection, supported inference, uncertain or interpretive;
- what the action deliberately does _not_ imply;
- any rights, consent and attribution requirements;
- whether date precision and geographic precision support the proposed view.

Fictional machine framing must remain visibly separate from documentary statements. An action may navigate to an archive view, but it must never create or modify canonical archive facts.

## Example

```json
{
  "id": "example-photo",
  "entity": { "kind": "record", "id": "photo-251" },
  "affordances": [
    {
      "id": "open-place-in-atlas",
      "label": "OPEN PLACE IN ATLAS",
      "description": "Open the reviewed place membership in the existing Memory Map.",
      "handlerId": "machine.open-record-atlas-view",
      "view": "territory",
      "preconditions": ["record-has-place", "archive-view-available"],
      "unavailableText": "A reviewed place view is unavailable for this record or current machine state.",
      "persistence": "none",
      "returnContext": "source-record"
    }
  ]
}
```

## Validation and review

Run `node scripts/validate-experience.mjs` and `node --test tests/experience-runtime.test.mjs`.

- Every entity ID must exist in the canonical catalogue and the reviewed game slice.
- Every handler and precondition must be in the runtime registry and the JSON schema.
- Handler-specific fields (including Atlas `view`) must satisfy the schema and runtime checks.
- Unavailable actions must explain the failed precondition.
- Rejected dispatch must leave archive data unchanged.
- Opening an Atlas view must return to the exact source record through the machine-owned return adapter.
- Automated validation does not establish visitor comprehension, visual acceptance or assistive-technology acceptance.

Keep the pilot small. Add an affordance only when it provides more value than direct archive navigation and can be verified against actual source material.
