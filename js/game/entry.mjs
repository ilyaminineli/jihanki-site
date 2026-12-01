const entry = document.querySelector(".forecourt-entry");

entry?.addEventListener("click", () => {
  // Release any archive listening surface before the browser changes pages.
  window.JIHANKI_SOUNDSCAPE?.stop?.(document, true);
  window.JIHANKI_LISTENING_ROOM?.stop?.(document, true);
  window.JIHANKI_AUDIO?.stop?.();
});
