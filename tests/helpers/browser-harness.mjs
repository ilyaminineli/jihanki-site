import { readFile } from "node:fs/promises";
import vm from "node:vm";

export function createMemoryStorage({
  initial = {},
  failReads = false,
  failWrites = false,
} = {}) {
  const values = new Map(
    Object.entries(initial).map(([key, value]) => [key, String(value)]),
  );
  return {
    getItem(key) {
      if (failReads) throw new Error("Storage read denied");
      return values.has(key) ? values.get(key) : null;
    },
    setItem(key, value) {
      if (failWrites) throw new Error("Storage write denied");
      values.set(String(key), String(value));
    },
    removeItem(key) {
      if (failWrites) throw new Error("Storage write denied");
      values.delete(String(key));
    },
    clear() {
      if (failWrites) throw new Error("Storage write denied");
      values.clear();
    },
    snapshot() {
      return Object.fromEntries(values);
    },
  };
}

export function createBrowserHarness({
  localStorage = createMemoryStorage(),
  window = {},
  globals = {},
} = {}) {
  const context = vm.createContext({ ...globals, window, localStorage });
  return {
    window,
    localStorage,
    async load(relativePath) {
      const source = await readFile(
        new URL("../../" + relativePath, import.meta.url),
        "utf8",
      );
      if (relativePath === "data/archive.js") {
        const collectionSource = await readFile(new URL("../../data/archive/collections/videos.js", import.meta.url), "utf8");
        vm.runInContext(collectionSource, context, { filename: "data/archive/collections/videos.js" });
        const collectionSource = await readFile(new URL("../../data/archive/collections/photos.js", import.meta.url), "utf8");
        vm.runInContext(collectionSource, context, { filename: "data/archive/collections/photos.js" });
        const collectionSource = await readFile(new URL("../../data/archive/collections/utau.js", import.meta.url), "utf8");
        vm.runInContext(collectionSource, context, { filename: "data/archive/collections/utau.js" });
        const collectionSource = await readFile(new URL("../../data/archive/collections/music.js", import.meta.url), "utf8");
        vm.runInContext(collectionSource, context, { filename: "data/archive/collections/music.js" });
        const collectionSource = await readFile(new URL("../../data/archive/collections/sound.js", import.meta.url), "utf8");
        vm.runInContext(collectionSource, context, { filename: "data/archive/collections/sound.js" });
        const collectionSource = await readFile(new URL("../../data/archive/collections/field-recordings.js", import.meta.url), "utf8");
        vm.runInContext(collectionSource, context, { filename: "data/archive/collections/field-recordings.js" });
        const collectionSource = await readFile(new URL("../../data/archive/collections/notes.js", import.meta.url), "utf8");
        vm.runInContext(collectionSource, context, { filename: "data/archive/collections/notes.js" });
        const collectionSource = await readFile(new URL("../../data/archive/collections/texts.js", import.meta.url), "utf8");
        vm.runInContext(collectionSource, context, { filename: "data/archive/collections/texts.js" });
        const collectionSource = await readFile(new URL("../../data/archive/collections/performances.js", import.meta.url), "utf8");
        vm.runInContext(collectionSource, context, { filename: "data/archive/collections/performances.js" });
      }
      vm.runInContext(source, context, { filename: relativePath });
      return window;
    },
  };
}
