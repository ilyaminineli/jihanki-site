const o = document.querySelector(".forecourt-entry");
o?.addEventListener("click", () => {
  (window.JIHANKI_SOUNDSCAPE?.stop?.(document, !0),
    window.JIHANKI_LISTENING_ROOM?.stop?.(document, !0),
    window.JIHANKI_AUDIO?.stop?.());
});
