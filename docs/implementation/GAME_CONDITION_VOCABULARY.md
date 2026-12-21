# JIHANKI Game Condition Vocabulary

**Status:** Production contract for the classic cabinet game engine  
**Save compatibility:** Existing version-one save shape retained

This document defines the condition vocabulary used by authored scenes, quests and exits. The active world schema, standalone quest schema, runtime evaluator and game validator must expose the same vocabulary and required-field contract.

## Canonical condition types

| Type                    | Required fields                 | Meaning                                                                                                                     |
| ----------------------- | ------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `scene-visited`         | `sceneId`                       | The scene appears in the visitor's visited-scene history.                                                                   |
| `hotspot-inspected`     | `hotspotId`                     | The visitor invoked the hotspot's Inspect action.                                                                           |
| `object-collected`      | `objectId`                      | The object is present in game-local inventory.                                                                              |
| `object-used`           | `objectId`, `targetId`          | That exact object was used on that exact hotspot.                                                                           |
| `action-performed`      | `actionId` or `hotspotId`       | The selected action identifier appears in game-local performed-action history.                                              |
| `listen-selected`       | `hotspotId`                     | The visitor selected LISTEN at the hotspot. It does not establish that playback succeeded, was audible, or was interpreted. |
| `archive-record-viewed` | `recordId` or `archiveRecordId` | The canonical archive record was opened in the game context.                                                                |
| `flag-set`              | `flag` or `flagId`              | The named game-local flag matches the requested boolean; omitted `value` means `true`.                                      |

Condition arrays are conjunctive (AND). The current evaluator does not define OR, NOT or nested condition groups. The JSON Schemas now enforce the required field set for every type; `scripts/validate-game.mjs` also checks schema/runtime vocabulary parity and rejects deprecated aliases in current authored data.

## Compatibility aliases

The following names remain accepted when loading older authored definitions, but must not be used in new world data:

| Deprecated type  | Canonical replacement | Compatibility behavior                                                                         |
| ---------------- | --------------------- | ---------------------------------------------------------------------------------------------- |
| `spot-inspected` | `hotspot-inspected`   | Reads the existing inspected-hotspot state; accepts the former `spotId` field.                 |
| `sound-heard`    | `listen-selected`     | Reads the existing LISTEN-interaction state; accepts the former `spotId` or `hotspotId` field. |

The persisted `heardHotspotIds` property is retained as part of the version-one save contract. Renaming it would require a save-schema migration and is not needed to correct the meaning of authored conditions. New interaction events are recorded as `listen-selected`; historical `sound-heard` event records remain untouched.

## Authoring and validation rules

- Use `hotspotId` for canonical hotspot conditions.
- Use `listen-selected` only to gate on the selection of LISTEN, never on actual audio output, listener comprehension, or acknowledgement of a clue.
- Keep `object-used` specific to the object/target pair; possession alone does not imply use.
- Use `flag-set` with explicit `value: false` when the false state is meaningful.
- Keep archive record IDs canonical; game-local condition state must not mutate archive records or receipts.
- Keep aliases in the runtime schema for compatibility, but do not author new world content with them.

This is a vocabulary, validation and compatibility correction only. It does not add an interaction, a mechanism, a save field, a player-facing surface or an acceptance claim.
