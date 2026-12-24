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
  let sharedUtilitiesPromise = null;
  async function ensureSharedUtilities() {
    if (!sharedUtilitiesPromise) {
      sharedUtilitiesPromise = (async () => {
        for (const relativePath of [
          "js/shared/regex.js",
          "js/shared/text.js",
        ]) {
          const sharedSource = await readFile(
            new URL("../../" + relativePath, import.meta.url),
            "utf8",
          );
          vm.runInContext(sharedSource, context, { filename: relativePath });
        }
      })();
    }
    await sharedUtilitiesPromise;
  }

  return {
    window,
    localStorage,
    async load(relativePath) {
      await ensureSharedUtilities();
      const source = await readFile(
        new URL("../../" + relativePath, import.meta.url),
        "utf8",
      );
      if (relativePath === "data/archive.js") {
        const collectionPaths = [
          "data/archive/collections/videos.js",
          "data/archive/collections/photos.js",
          "data/archive/collections/utau.js",
          "data/archive/collections/music.js",
          "data/archive/collections/sound.js",
          "data/archive/collections/field-recordings.js",
          "data/archive/collections/notes.js",
          "data/archive/collections/texts.js",
          "data/archive/collections/performances.js",
        ];
        for (const collectionPath of collectionPaths) {
          const collectionSource = await readFile(
            new URL("../../" + collectionPath, import.meta.url),
            "utf8",
          );
          vm.runInContext(collectionSource, context, {
            filename: collectionPath,
          });
        }
      }
      vm.runInContext(source, context, { filename: relativePath });
      return window;
    },
  };
}
