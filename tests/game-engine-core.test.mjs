import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";

const plain = (value) => JSON.parse(JSON.stringify(value));

async function loadRuntime() {
  const context = vm.createContext({ console });
  context.window = context;
  for (const path of [
    "js/game-conditions.js",
    "js/game-state.js",
    "js/game-save.js",
    "js/game-engine.js",
  ]) {
    const source = await readFile(
      new URL("../" + path, import.meta.url),
      "utf8",
    );
    vm.runInContext(source, context, { filename: path });
  }
  return {
    engine: context.JIHANKI_GAME_ENGINE,
    conditions: context.JIHANKI_GAME_CONDITIONS,
  };
}

async function loadApi() {
  return (await loadRuntime()).engine;
}

function definition() {
  return {
    world: {
      id: "yard-test",
      startingSceneId: "cabinet-yard",
      scenes: [
        {
          id: "cabinet-yard",
          title: "Cabinet Yard",
          truthLayer: "fictional",
          description: "A roadside cabinet.",
          exits: ["machine-interior"],
          hotspots: [
            {
              id: "cabinet-face",
              actionId: "inspect-cabinet",
              action: "inspect",
              label: "Inspect cabinet",
              response: "A warm cabinet.",
            },
            {
              id: "photo-record",
              action: "archive-record",
              archiveRecordId: "photo-02",
              label: "Photograph",
            },
            {
              id: "paper-tray",
              action: "collect",
              objectId: "carbon-slip",
              label: "Paper slip",
            },
            {
              id: "side-seam",
              action: "enter",
              targetSceneId: "machine-interior",
              label: "Side seam",
            },
          ],
        },
        {
          id: "machine-interior",
          title: "Machine Interior",
          truthLayer: "fictional",
          description: "A narrow channel behind the display.",
          exits: ["cabinet-yard"],
          hotspots: [
            { id: "relay-plate", action: "inspect", label: "Relay plate" },
            { id: "return-pipe", action: "listen", label: "Return pipe" },
            {
              id: "compare-marks",
              action: "compare",
              questId: "three-marks",
              label: "Compare marks",
            },
            {
              id: "paper-slot",
              action: "use",
              requiredObjectId: "carbon-slip",
              label: "Paper slot",
              flagOnUse: "paper-seated",
            },
            {
              id: "return-home",
              action: "enter",
              targetSceneId: "cabinet-yard",
              label: "Return",
            },
          ],
        },
      ],
    },
    objects: [
      {
        id: "carbon-slip",
        name: "Carbon Slip",
        description: "A blank paper slip.",
        truthLayer: "fictional",
        sourceRecordIds: [],
        inspectionText: "Three shallow cuts.",
        persistent: true,
        useTargets: ["paper-slot"],
        sceneId: "cabinet-yard",
      },
      {
        id: "rubbing",
        name: "Return Rubbing",
        description: "A fictional impression.",
        truthLayer: "fictional",
        sourceRecordIds: [],
        inspectionText: "The marks align.",
        persistent: true,
        useTargets: [],
      },
    ],
    quests: [
      {
        id: "three-marks",
        title: "The Three Marks",
        description: "An optional comparison.",
        truthLayer: "fictional",
        status: "optional",
        completionActionId: "compare-marks",
        startConditions: [
          { type: "scene-visited", sceneId: "machine-interior" },
        ],
        stages: [
          {
            id: "alignment",
            conditions: [
              { type: "object-collected", objectId: "carbon-slip" },
              { type: "hotspot-inspected", hotspotId: "relay-plate" },
              { type: "listen-selected", hotspotId: "return-pipe" },
            ],
            notebookText: "The three marks settle into one alignment.",
          },
        ],
        completionText: "A rubbing is recorded.",
        rewards: [
          { type: "add-object", objectId: "rubbing" },
          { type: "set-flag", flag: "pattern-read" },
        ],
      },
    ],
  };
}

test("the active engine rejects the removed WAIT action", async () => {
  const api = await loadApi();
  const config = definition();
  config.world.scenes[0].hotspots.push({
    id: "yard-wait",
    actionId: "yard-wait",
    action: "wait",
    label: "Wait a moment",
  });
  assert.throws(
    () => api.create(config),
    /world\.scenes\[0\]\.hotspots\[4\]\.action is unsupported/,
  );
});

test("both authored schemas match the production condition vocabulary", async () => {
  const runtime = await loadRuntime();
  const schema = JSON.parse(
    await readFile(
      new URL("../data/game/schemas.json", import.meta.url),
      "utf8",
    ),
  );
  const questSchema = JSON.parse(
    await readFile(
      new URL("../schemas/game-quest.schema.json", import.meta.url),
      "utf8",
    ),
  );
  assert.equal(schema.$schema, "https://json-schema.org/draft/2020-12/schema");
  assert.equal(schema.properties.schemaVersion.const, 1);
  assert.deepEqual(schema.$defs.truthLayer.enum, [
    "documentary",
    "interpretive",
    "fictional",
  ]);
  assert.ok(schema.$defs.spot.properties.action.enum.includes("connect"));
  assert.ok(schema.$defs.spot.properties.action.enum.includes("operate"));
  assert.equal(schema.properties.mechanisms.type, "array");
  assert.equal(
    schema.$defs.mechanismInput.properties.operation.const,
    "toggle",
  );
  assert.deepEqual(
    schema.$defs.condition.properties.type.enum,
    plain(runtime.conditions.TYPES),
  );
  assert.deepEqual(
    questSchema.$defs.condition.properties.type.enum,
    plain(runtime.conditions.TYPES),
  );
  assert.deepEqual(
    schema.$defs.condition.allOf,
    questSchema.$defs.condition.allOf,
  );
  const conditionRequirements = Object.fromEntries(
    schema.$defs.condition.allOf.map((rule) => [
      rule.if.properties.type.const,
      rule.then,
    ]),
  );
  assert.deepEqual(conditionRequirements["scene-visited"].required, [
    "sceneId",
  ]);
  assert.deepEqual(conditionRequirements["hotspot-inspected"].required, [
    "hotspotId",
  ]);
  assert.deepEqual(conditionRequirements["object-collected"].required, [
    "objectId",
  ]);
  assert.deepEqual(conditionRequirements["object-used"].required, [
    "objectId",
    "targetId",
  ]);
  assert.deepEqual(conditionRequirements["listen-selected"].required, [
    "hotspotId",
  ]);
  assert.deepEqual(conditionRequirements["action-performed"].anyOf, [
    { required: ["actionId"] },
    { required: ["hotspotId"] },
  ]);
  assert.deepEqual(plain(runtime.conditions.DEPRECATED_TYPES), [
    "spot-inspected",
    "sound-heard",
  ]);
  assert.ok(schema.$defs.quest.properties.status.enum.includes("approved"));
});

test("LISTEN records a selected interaction without asserting audible hearing", async () => {
  const runtime = await loadRuntime();
  const world = JSON.parse(
    await readFile(new URL("../data/game/world.json", import.meta.url), "utf8"),
  );
  const engine = runtime.engine.create({ world });

  assert.equal(engine.enterScene("machine-interior").accepted, true);
  const listened = engine.performAction("return-pipe");
  assert.equal(listened.accepted, true);

  const snapshot = engine.getSnapshot();
  assert.ok(snapshot.heardHotspotIds.includes("return-pipe"));
  assert.ok(
    snapshot.eventLog.some((event) => event.type === "listen-selected"),
  );
  assert.equal(
    runtime.conditions.evaluateCondition(
      { type: "listen-selected", hotspotId: "return-pipe" },
      snapshot,
    ),
    true,
  );
  assert.equal(
    runtime.conditions.evaluateCondition(
      { type: "hotspot-inspected", hotspotId: "relay-plate" },
      snapshot,
    ),
    false,
  );

  // Existing v1 authored data and saves remain readable through these aliases.
  assert.equal(
    runtime.conditions.evaluateCondition(
      { type: "sound-heard", hotspotId: "return-pipe" },
      snapshot,
    ),
    true,
  );
  assert.equal(
    runtime.conditions.evaluateCondition(
      { type: "spot-inspected", spotId: "relay-plate" },
      { ...snapshot, inspectedHotspotIds: ["relay-plate"] },
    ),
    true,
  );
  assert.deepEqual(
    plain(
      runtime.conditions.validateCondition(
        { type: "listen-selected", hotspotId: "return-pipe" },
        { hotspotIds: new Set(["return-pipe"]) },
      ),
    ),
    [],
  );
});

test("the engine accepts the current composite Cabinet Yard data without editing it", async () => {
  const api = await loadApi();
  const world = JSON.parse(
    await readFile(new URL("../data/game/world.json", import.meta.url), "utf8"),
  );
  const engine = api.create({ world });
  assert.equal(engine.getSnapshot().currentSceneId, "cabinet-yard");
  assert.equal(engine.getSnapshot().quests[0].status, "optional");
  assert.equal(engine.collect("obj-carbon-slip").accepted, true);
  engine.enterScene("machine-interior");
  engine.inspect("relay-plate");
  engine.performAction("return-pipe");
  assert.equal(engine.useObject("obj-carbon-slip", "slip-slot").accepted, true);
  assert.equal(engine.performAction("cooling-switch").accepted, true);
  assert.equal(
    engine.getSnapshot().questProgress["quest-three-marks"].status,
    "ready",
  );
  const wrong = engine.performAction("three-cut-marks");
  assert.equal(wrong.accepted, true);
  assert.equal(wrong.result.comparison, "misaligned");
  assert.match(wrong.result.response, /blurred band/i);
  assert.equal(
    wrong.snapshot.questProgress["quest-three-marks"].status,
    "ready",
  );
  assert.ok(!wrong.snapshot.inventoryObjectIds.includes("obj-return-rubbing"));
  assert.equal(engine.performAction("pulse-cycle-selector").accepted, true);
  assert.equal(engine.getSnapshot().flags["three-pulse-cycle-selected"], true);
  const correct = engine.performAction("three-cut-marks");
  assert.equal(correct.accepted, true);
  assert.equal(correct.result.questId, "quest-three-marks");
  assert.equal(
    correct.snapshot.questProgress["quest-three-marks"].status,
    "complete",
  );
  assert.ok(
    engine.getSnapshot().inventoryObjectIds.includes("obj-return-rubbing"),
  );
  assert.deepEqual(world.scenes[0].spots[0].id, "cabinet-face");
});

test("Three Marks distinguishes incomplete, misaligned and correct states and preserves both mechanism controls through save import", async () => {
  const api = await loadApi();
  const world = JSON.parse(
    await readFile(new URL("../data/game/world.json", import.meta.url), "utf8"),
  );
  const engine = api.create({ world });
  assert.equal(engine.collect("obj-carbon-slip").accepted, true);
  assert.equal(engine.enterScene("machine-interior").accepted, true);

  const incomplete = engine.performAction("three-cut-marks");
  assert.equal(incomplete.accepted, false);
  assert.equal(incomplete.reason, "quest-conditions-not-met");

  assert.equal(engine.inspect("relay-plate").accepted, true);
  assert.equal(engine.performAction("return-pipe").accepted, true);
  assert.equal(engine.useObject("obj-carbon-slip", "slip-slot").accepted, true);
  assert.equal(engine.performAction("cooling-switch").accepted, true);

  const readyWrong = engine.performAction("three-cut-marks");
  assert.equal(readyWrong.accepted, true);
  assert.equal(readyWrong.result.comparison, "misaligned");
  assert.equal(
    readyWrong.snapshot.questProgress["quest-three-marks"].status,
    "ready",
  );
  assert.ok(
    !readyWrong.snapshot.inventoryObjectIds.includes("obj-return-rubbing"),
  );

  // Prove the cycle choice is reversible before a successful comparison.
  assert.equal(engine.performAction("pulse-cycle-selector").accepted, true);
  assert.equal(engine.getSnapshot().flags["three-pulse-cycle-selected"], true);
  assert.equal(engine.performAction("pulse-cycle-selector").accepted, true);
  assert.notEqual(
    engine.getSnapshot().flags["three-pulse-cycle-selected"],
    true,
  );
  const reversibleWrong = engine.performAction("three-cut-marks");
  assert.equal(reversibleWrong.accepted, true);
  assert.equal(reversibleWrong.result.comparison, "misaligned");

  const steadySave = engine.exportSave();
  const restoredSteady = api.create({ world });
  const importedSteady = restoredSteady.importSave(steadySave);
  assert.equal(importedSteady.accepted, true);
  assert.equal(importedSteady.snapshot.flags["cooling-relay-on"], true);
  assert.notEqual(
    importedSteady.snapshot.flags["three-pulse-cycle-selected"],
    true,
  );
  assert.equal(
    restoredSteady.performAction("three-cut-marks").result.comparison,
    "misaligned",
  );

  assert.equal(
    restoredSteady.performAction("pulse-cycle-selector").accepted,
    true,
  );
  const cycleSave = restoredSteady.exportSave();
  const restoredCycle = api.create({ world });
  const importedCycle = restoredCycle.importSave(cycleSave);
  assert.equal(importedCycle.accepted, true);
  assert.equal(
    importedCycle.snapshot.flags["three-pulse-cycle-selected"],
    true,
  );

  const complete = restoredCycle.performAction("three-cut-marks");
  assert.equal(complete.accepted, true);
  assert.equal(
    complete.snapshot.questProgress["quest-three-marks"].status,
    "complete",
  );
  assert.ok(
    complete.snapshot.inventoryObjectIds.includes("obj-return-rubbing"),
  );
  assert.equal(
    restoredCycle.performAction("three-cut-marks").result.alreadyCompleted,
    true,
  );
});

test("Three Marks resolves a complete four-state mechanism and records every deterministic transition", async () => {
  const api = await loadApi();
  const world = JSON.parse(
    await readFile(new URL("../data/game/world.json", import.meta.url), "utf8"),
  );
  const engine = api.create({ world });
  const current = () =>
    engine
      .getSnapshot()
      .mechanisms.find(
        (mechanism) => mechanism.id === "return-channel-three-marks",
      );
  assert.equal(current().stateId, "relay-off-steady");
  assert.deepEqual(plain(current().values), {
    relayPowered: false,
    threePulseCycle: false,
  });

  assert.equal(engine.enterScene("machine-interior").accepted, true);
  const transitions = [
    ["cooling-switch", "relay-on-steady"],
    ["pulse-cycle-selector", "relay-on-three-rest"],
    ["cooling-switch", "relay-off-three-rest"],
    ["pulse-cycle-selector", "relay-off-steady"],
  ];
  for (const [inputId, stateId] of transitions) {
    const result = engine.performAction(inputId);
    assert.equal(result.accepted, true);
    assert.equal(result.result.stateId, stateId);
    assert.equal(current().stateId, stateId);
  }

  const recorded = engine
    .getSnapshot()
    .eventLog.filter((event) => event.type === "machine-mechanism-transition");
  assert.deepEqual(
    plain(
      recorded.map((event) => [
        event.detail.fromStateId,
        event.detail.toStateId,
      ]),
    ),
    [
      ["relay-off-steady", "relay-on-steady"],
      ["relay-on-steady", "relay-on-three-rest"],
      ["relay-on-three-rest", "relay-off-three-rest"],
      ["relay-off-three-rest", "relay-off-steady"],
    ],
  );
  assert.equal(recorded[0].detail.dimensionId, "relayPowered");
  assert.equal(recorded[1].detail.dimensionId, "threePulseCycle");
});

test("mechanism definitions fail closed for incomplete states and mismatched hotspot inputs", async () => {
  const api = await loadApi();
  const world = JSON.parse(
    await readFile(new URL("../data/game/world.json", import.meta.url), "utf8"),
  );
  const missingState = structuredClone(world);
  missingState.mechanisms[0].states.pop();
  assert.throws(
    () => api.create({ world: missingState }),
    /states must exhaust every boolean dimension combination/,
  );

  const mismatchedHotspot = structuredClone(world);
  mismatchedHotspot.scenes[1].spots.find(
    (hotspot) => hotspot.id === "cooling-switch",
  ).mechanismInputId = "pulse-cycle-toggle";
  assert.throws(
    () => api.create({ world: mismatchedHotspot }),
    /mechanism references must match in both directions/,
  );
});

test("version-one saves derive mechanism states from the existing persisted flag namespace", async () => {
  const api = await loadApi();
  const world = JSON.parse(
    await readFile(new URL("../data/game/world.json", import.meta.url), "utf8"),
  );
  const legacyWorld = structuredClone(world);
  delete legacyWorld.mechanisms;
  for (const scene of legacyWorld.scenes) {
    for (const hotspot of scene.spots || scene.hotspots || []) {
      delete hotspot.mechanismId;
      delete hotspot.mechanismInputId;
    }
  }
  const legacyEngine = api.create({ world: legacyWorld });
  assert.equal(legacyEngine.enterScene("machine-interior").accepted, true);
  const legacyV1Save = legacyEngine.exportSave();
  assert.equal(JSON.parse(legacyV1Save).schemaVersion, 1);

  const restoredLegacy = api.create({ world });
  const legacyImport = restoredLegacy.importSave(legacyV1Save);
  assert.equal(legacyImport.accepted, true);
  assert.equal(
    legacyImport.snapshot.mechanisms.find(
      (mechanism) => mechanism.id === "return-channel-three-marks",
    ).stateId,
    "relay-off-steady",
  );

  const first = api.create({ world });
  assert.equal(first.enterScene("machine-interior").accepted, true);
  assert.equal(first.performAction("cooling-switch").accepted, true);
  assert.equal(first.performAction("pulse-cycle-selector").accepted, true);
  const exported = first.exportSave();
  const envelope = JSON.parse(exported);
  assert.equal(envelope.schemaVersion, 1);
  assert.equal(envelope.state.flags["cooling-relay-on"], true);
  assert.equal(envelope.state.flags["three-pulse-cycle-selected"], true);

  const restored = api.create({ world });
  const imported = restored.importSave(exported);
  assert.equal(imported.accepted, true);
  assert.equal(
    imported.snapshot.mechanisms.find(
      (mechanism) => mechanism.id === "return-channel-three-marks",
    ).stateId,
    "relay-on-three-rest",
  );
});

test("the public API is exposed and creates an isolated initial state", async () => {
  const api = await loadApi();
  assert.equal(typeof api.create, "function");
  const engine = api.create(definition());
  const snapshot = engine.getSnapshot();
  assert.equal(snapshot.currentSceneId, "cabinet-yard");
  assert.deepEqual(plain(snapshot.visitedSceneIds), ["cabinet-yard"]);
  assert.deepEqual(plain(snapshot.inventoryObjectIds), []);
  assert.equal(snapshot.persistence.readOnly, false);
  assert.equal(snapshot.machineDisplay.hostApplication, "jihanki");
  assert.equal(snapshot.machineDisplay.surface, "crt");
  assert.equal(snapshot.machineDisplay.mode, "game");
  assert.equal(snapshot.machineDisplay.sceneId, "cabinet-yard");
  assert.equal(snapshot.machineDisplay.hotspots.length, 4);
  assert.equal(snapshot.machineDisplay.returnToStartAvailable, false);
  for (const method of [
    "getSnapshot",
    "subscribe",
    "enterScene",
    "returnToStart",
    "inspect",
    "collect",
    "useObject",
    "performAction",
    "recordImpression",
    "save",
    "exportSave",
    "importSave",
    "reset",
  ]) {
    assert.equal(typeof engine[method], "function", method);
  }
});

test("scene transitions follow declared exits and return to the starting cabinet", async () => {
  const api = await loadApi();
  const engine = api.create(definition());
  const blocked = engine.enterScene("unknown-room");
  assert.equal(blocked.accepted, false);
  assert.equal(blocked.reason, "scene-is-not-a-current-exit");
  const entered = engine.performAction("side-seam");
  assert.equal(entered.accepted, true);
  assert.equal(entered.snapshot.currentSceneId, "machine-interior");
  const returned = engine.enterScene("cabinet-yard");
  assert.equal(returned.accepted, true);
  assert.equal(returned.snapshot.currentSceneId, "cabinet-yard");
  assert.deepEqual(plain(returned.snapshot.visitedSceneIds), [
    "cabinet-yard",
    "machine-interior",
  ]);
});

test("engine returnToStart returns to the configured starting scene without requiring a declared exit or clearing progress", async () => {
  const api = await loadApi();
  const game = definition();
  game.world.scenes[1].exits = [];
  const engine = api.create(game);
  engine.collect("carbon-slip");
  engine.enterScene("machine-interior");
  engine.inspect("relay-plate");
  assert.equal(engine.getSnapshot().machineDisplay.sceneId, "machine-interior");
  assert.equal(
    engine.getSnapshot().machineDisplay.returnToStartAvailable,
    true,
  );
  const result = engine.returnToStart();
  assert.equal(result.accepted, true);
  assert.equal(result.result.sceneId, "cabinet-yard");
  assert.equal(result.snapshot.currentSceneId, "cabinet-yard");
  assert.equal(result.snapshot.machineDisplay.sceneId, "cabinet-yard");
  assert.equal(result.snapshot.machineDisplay.returnToStartAvailable, false);
  assert.deepEqual(plain(result.snapshot.inventoryObjectIds), ["carbon-slip"]);
  assert.ok(result.snapshot.visitedSceneIds.includes("machine-interior"));
  assert.ok(result.snapshot.inspectedHotspotIds.includes("relay-plate"));
  assert.equal(engine.returnToStart().result.alreadyAtStart, true);
});

test("inspection is limited to the current scene and retains canonical archive IDs", async () => {
  const api = await loadApi();
  const engine = api.create(definition());
  assert.equal(
    engine.inspect("relay-plate").reason,
    "hotspot-not-in-current-scene",
  );
  const opened = engine.performAction("photo-record");
  assert.equal(opened.accepted, true);
  assert.deepEqual(plain(opened.snapshot.viewedArchiveRecordIds), ["photo-02"]);
  assert.equal(opened.snapshot.inventoryObjectIds.length, 0);
  const inspected = engine.inspect("cabinet-face");
  assert.equal(inspected.accepted, true);
  assert.ok(inspected.snapshot.inspectedHotspotIds.includes("cabinet-face"));
});

test("collection is location-aware, idempotent and separate from archive record data", async () => {
  const api = await loadApi();
  const engine = api.create(definition());
  const notHere = engine.collect("rubbing");
  assert.equal(notHere.accepted, false);
  assert.equal(notHere.reason, "object-not-available-in-current-scene");
  const first = engine.collect("carbon-slip");
  assert.equal(first.accepted, true);
  assert.deepEqual(plain(first.snapshot.inventoryObjectIds), ["carbon-slip"]);
  const repeated = engine.collect("carbon-slip");
  assert.equal(repeated.accepted, true);
  assert.equal(repeated.result.alreadyCollected, true);
  assert.equal(repeated.snapshot.inventoryObjectIds.length, 1);
  assert.deepEqual(plain(repeated.snapshot.viewedArchiveRecordIds), []);
});

test("object use checks inventory and the target use contract", async () => {
  const api = await loadApi();
  const engine = api.create(definition());
  const missing = engine.useObject("carbon-slip", "paper-slot");
  assert.equal(missing.accepted, false);
  assert.equal(missing.reason, "object-not-in-inventory");
  engine.collect("carbon-slip");
  engine.enterScene("machine-interior");
  const wrongTarget = engine.useObject("carbon-slip", "relay-plate");
  assert.equal(wrongTarget.accepted, false);
  assert.equal(wrongTarget.reason, "object-cannot-be-used-on-target");
  const used = engine.useObject("carbon-slip", "paper-slot");
  assert.equal(used.accepted, true);
  assert.equal(used.snapshot.flags["paper-seated"], true);
  assert.deepEqual(plain(used.snapshot.usedObjectTargets), [
    { objectId: "carbon-slip", targetId: "paper-slot" },
  ]);
});

test("ordered quest progression requires all three deterministic conditions", async () => {
  const api = await loadApi();
  const engine = api.create(definition());
  engine.collect("carbon-slip");
  engine.enterScene("machine-interior");
  engine.inspect("relay-plate");
  let progress = engine.getSnapshot().questProgress["three-marks"];
  assert.equal(progress.status, "active");
  assert.equal(progress.completedStageIds.length, 0);
  engine.performAction("return-pipe");
  const snapshot = engine.getSnapshot();
  progress = snapshot.questProgress["three-marks"];
  assert.equal(progress.status, "ready");
  assert.deepEqual(plain(progress.completedStageIds), ["alignment"]);
  assert.ok(
    !snapshot.inventoryObjectIds.includes("rubbing"),
    "conditions alone do not grant the reward",
  );
  const compared = engine.performAction("compare-marks");
  assert.equal(compared.accepted, true);
  const completed = compared.snapshot;
  assert.equal(completed.questProgress["three-marks"].status, "complete");
  assert.ok(completed.inventoryObjectIds.includes("rubbing"));
  assert.equal(completed.flags["pattern-read"], true);
  assert.ok(
    completed.notebookEntries.some((note) => note.text.includes("three marks")),
  );
  assert.ok(
    completed.notebookEntries.some((note) => note.text.includes("rubbing")),
  );
  assert.equal(
    engine.performAction("compare-marks").result.alreadyCompleted,
    true,
  );
});

test("a quest does not activate before its start conditions are met", async () => {
  const api = await loadApi();
  const engine = api.create(definition());
  assert.equal(
    engine.getSnapshot().questProgress["three-marks"].status,
    "locked",
  );
  engine.enterScene("machine-interior");
  assert.equal(
    engine.getSnapshot().questProgress["three-marks"].status,
    "active",
  );
});

test("subscriptions receive scene, inspection, object and quest changes", async () => {
  const api = await loadApi();
  const engine = api.create(definition());
  const received = [];
  const unsubscribe = engine.subscribe((snapshot, event) => {
    received.push({
      scene: snapshot.currentSceneId,
      type: event.type,
      types: event.events.map((item) => item.type),
    });
  });
  engine.collect("carbon-slip");
  engine.enterScene("machine-interior");
  engine.inspect("relay-plate");
  engine.performAction("return-pipe");
  engine.performAction("compare-marks");
  assert.ok(received.some((item) => item.type === "scene-entered"));
  engine.returnToStart();
  assert.ok(received.some((item) => item.type === "machine-home"));
  assert.ok(received.some((item) => item.types.includes("hotspot-inspected")));
  assert.ok(received.some((item) => item.types.includes("object-collected")));
  assert.ok(received.some((item) => item.types.includes("quest-completed")));
  unsubscribe();
  const count = received.length;
  engine.inspect("return-pipe");
  assert.equal(received.length, count);
});

test("snapshots are detached copies and cannot mutate private engine state", async () => {
  const api = await loadApi();
  const engine = api.create(definition());
  const snapshot = engine.getSnapshot();
  snapshot.inventoryObjectIds.push("forged-object");
  snapshot.currentScene.title = "Overwritten";
  assert.deepEqual(plain(engine.getSnapshot().inventoryObjectIds), []);
  assert.equal(engine.getSnapshot().currentScene.title, "Cabinet Yard");
});

test("invalid content and unknown condition references are rejected before engine creation", async () => {
  const api = await loadApi();
  const invalidAction = definition();
  invalidAction.world.scenes[0].hotspots[0].action = "execute-script";
  assert.throws(
    () => api.create(invalidAction),
    (error) => error.name === "GameEngineConfigurationError",
  );
  const invalidCondition = definition();
  invalidCondition.quests[0].stages[0].conditions[0].objectId = "missing";
  assert.throws(() => api.create(invalidCondition), /unknown object/);
  const invalidSolution = definition();
  invalidSolution.quests[0].solutionConditions = [
    { type: "unsupported-solution" },
  ];
  assert.throws(
    () => api.create(invalidSolution),
    /solutionConditions.*unsupported/,
  );
});

test("a malformed save state is never accepted by the runtime validator", async () => {
  const api = await loadApi();
  const invalid = definition();
  invalid.objects[0].persistent = "yes";
  assert.throws(() => api.create(invalid), /persistent must be boolean/);
});

test("action conditions and flag conditions are evaluated from state only", async () => {
  const api = await loadApi();
  const game = definition();
  game.quests[0].stages[0].conditions = [
    { type: "flag-set", flag: "paper-seated" },
    { type: "action-performed", actionId: "return-pipe" },
  ];
  const engine = api.create(game);
  engine.collect("carbon-slip");
  engine.enterScene("machine-interior");
  engine.useObject("carbon-slip", "paper-slot");
  assert.equal(
    engine.getSnapshot().questProgress["three-marks"].status,
    "active",
  );
  engine.performAction("return-pipe");
  assert.equal(
    engine.getSnapshot().questProgress["three-marks"].status,
    "ready",
  );
  engine.performAction("compare-marks");
  assert.equal(
    engine.getSnapshot().questProgress["three-marks"].status,
    "complete",
  );
});

test("visitor Field Impressions are bounded interpretive notes in the isolated game save", async () => {
  const api = await loadApi();
  const values = new Map([
    ["jihanki.collection.v1", "archive-collection-untouched"],
    ["jihanki.receipts.v1", "archive-receipts-untouched"],
    ["jihanki.machine.v1", "machine-state-untouched"],
  ]);
  const storage = {
    getItem(key) {
      return values.has(key) ? values.get(key) : null;
    },
    setItem(key, value) {
      values.set(key, String(value));
    },
    removeItem(key) {
      values.delete(key);
    },
  };
  const engine = api.create({ ...definition(), storage });
  const events = [];
  engine.subscribe((_snapshot, event) => events.push(event));

  assert.equal(engine.recordImpression("   ").reason, "empty-impression");
  assert.equal(
    engine.recordImpression("x".repeat(501)).reason,
    "impression-too-long",
  );
  assert.equal(engine.getSnapshot().notebookEntries.length, 0);

  const recorded = engine.recordImpression(
    "  A quiet pause beside the return pipe.  ",
  );
  assert.equal(recorded.accepted, true);
  assert.equal(
    recorded.result.message,
    "Field impression recorded in this browser.",
  );
  const entry = engine.getSnapshot().notebookEntries[0];
  assert.equal(entry.kind, "visitor-impression");
  assert.equal(entry.truthLayer, "interpretive");
  assert.equal(entry.text, "A quiet pause beside the return pipe.");
  assert.deepEqual(plain(entry.sourceRecordIds), []);
  assert.ok(events.some((event) => event.type === "impression-recorded"));
  assert.ok(
    events.some((event) =>
      event.events.some((item) => item.type === "notebook-entry"),
    ),
  );
  assert.deepEqual(plain(engine.getSnapshot().inventoryObjectIds), []);

  const exactLimit = engine.recordImpression("z".repeat(500));
  assert.equal(exactLimit.accepted, true);
  assert.equal(engine.getSnapshot().notebookEntries[1].text.length, 500);

  const reloaded = api.create({ ...definition(), storage });
  assert.equal(reloaded.getSnapshot().notebookEntries.length, 2);
  assert.equal(
    reloaded.getSnapshot().notebookEntries[0].text,
    "A quiet pause beside the return pipe.",
  );
  assert.equal(
    values.get("jihanki.collection.v1"),
    "archive-collection-untouched",
  );
  assert.equal(values.get("jihanki.receipts.v1"), "archive-receipts-untouched");
  assert.equal(values.get("jihanki.machine.v1"), "machine-state-untouched");
  assert.ok(values.has("jihanki.game-engine.save.v1"));
});

test("bounded notebook history uses unique IDs after its oldest entry rolls off", async () => {
  const api = await loadApi();
  const engine = api.create(definition());
  for (let index = 0; index < 102; index += 1) {
    assert.equal(
      engine.recordImpression("Observation " + index).accepted,
      true,
    );
  }
  const entries = plain(engine.getSnapshot().notebookEntries);
  assert.equal(entries.length, 100);
  assert.equal(entries[0].text, "Observation 2");
  assert.equal(new Set(entries.map((entry) => entry.id)).size, 100);
});

test("canonical archive save validation rejects unknown evidence and Notebook provenance", async () => {
  const api = await loadApi();
  const world = JSON.parse(
    await readFile(new URL("../data/game/world.json", import.meta.url), "utf8"),
  );
  const engine = api.create({ world });
  const makeSave = () => JSON.parse(engine.exportSave());
  const assertRejected = (envelope) => {
    const result = engine.importSave(JSON.stringify(envelope));
    assert.equal(result.accepted, false);
    assert.equal(result.reason, "invalid-save");
    assert.deepEqual(plain(engine.getSnapshot().viewedArchiveRecordIds), []);
    assert.deepEqual(
      plain(engine.getSnapshot().confirmedArchiveConnectionIds),
      [],
    );
  };

  const unknownViewedRecord = makeSave();
  unknownViewedRecord.state.viewedArchiveRecordIds.push(
    "archive-record-not-in-world",
  );
  assertRejected(unknownViewedRecord);

  const unknownNotebookSource = makeSave();
  unknownNotebookSource.state.notebookEntries.push({
    id: "game-note-invalid-001",
    kind: "connection-discovery",
    truthLayer: "documentary",
    text: "A forged source reference.",
    sourceRecordIds: ["archive-record-not-in-world"],
    createdAt: "2026-12-03T00:00:00.000Z",
  });
  assertRejected(unknownNotebookSource);

  const duplicateNotebookSources = makeSave();
  duplicateNotebookSources.state.notebookEntries.push({
    id: "game-note-invalid-002",
    kind: "connection-discovery",
    truthLayer: "documentary",
    text: "Duplicated provenance must be rejected.",
    sourceRecordIds: ["photo-251", "photo-251"],
    createdAt: "2026-12-03T00:00:00.000Z",
  });
  assertRejected(duplicateNotebookSources);

  const invalidNotebookTruthLayer = makeSave();
  invalidNotebookTruthLayer.state.notebookEntries.push({
    id: "game-note-invalid-003",
    kind: "connection-discovery",
    truthLayer: "unverified",
    text: "An unsupported truth layer must be rejected.",
    sourceRecordIds: ["photo-251"],
    createdAt: "2026-12-03T00:00:00.000Z",
  });
  assertRejected(invalidNotebookTruthLayer);

  const unreviewedConfirmedConnection = makeSave();
  unreviewedConfirmedConnection.state.confirmedArchiveConnectionIds.push(
    "uno-misaki-two-views",
  );
  assertRejected(unreviewedConfirmedConnection);
});

test("repository game validation uses the same classic engine loaded by the cabinet", async () => {
  const validator = await readFile(
    new URL("../scripts/validate-game.mjs", import.meta.url),
    "utf8",
  );
  const productionScripts = [
    "js/game-conditions.js",
    "js/game-state.js",
    "js/game-save.js",
    "js/game-engine.js",
  ];
  for (const path of productionScripts) {
    assert.ok(
      validator.includes(path),
      "repository validator must load " + path,
    );
  }
  assert.doesNotMatch(
    validator,
    /from\s+["']\.\.\/js\/game\/core\.mjs["']/,
    "the unmounted ESM engine must not be the production data validator",
  );
});
