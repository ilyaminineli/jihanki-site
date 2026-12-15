(function (root) {
  "use strict";

  // Shared patterns used by the classic-script application and ES-module host.
  // Global patterns below are replacement-only: String.prototype.replace resets
  // their lastIndex, so repeated renders do not inherit state from prior calls.
  const markdown = Object.freeze({
    inlineLink: /\\[([^\\]]+)\\]\\(([^)]+)\\)/g,
    inlineCode: /`([^`]+)`/g,
    strongAsterisk: /\\*\\*([^*\\n]+?)\\*\\*/g,
    strongUnderscore: /__([^_\\n]+?)__/g,
    emphasisAsterisk: /\\*([^*\\n]+?)\\*/g,
    emphasisUnderscore: /_([^_\\n]+?)_/g,
  });

  root.JIHANKI_REGEX = Object.freeze({
    htmlSpecialCharacters: /[&<>"']/g,
    audioExtension: /^(?:mp3|wav|ogg|m4a|aac|flac|opus)$/i,
    audioFilePath: /\\.(?:mp3|wav|ogg|m4a|aac|flac|opus)$/i,
    markdown,
  });
})(window);
