!(function (e) {
  "use strict";
  const n = Object.freeze({
    inlineLink: /\[([^\]]+)\]\(([^)]+)\)/g,
    inlineCode: /\x60([^\x60]+)\x60/g,
    strongAsterisk: /\*\*([^*\n]+?)\*\*/g,
    strongUnderscore: /__([^_\n]+?)__/g,
    emphasisAsterisk: /\*([^*\n]+?)\*/g,
    emphasisUnderscore: /_([^_\n]+?)_/g,
  });
  e.JIHANKI_REGEX = Object.freeze({
    htmlSpecialCharacters: /[&<>"']/g,
    audioExtension: /^(?:mp3|wav|ogg|m4a|aac|flac|opus)$/i,
    audioFilePath: /\.(?:mp3|wav|ogg|m4a|aac|flac|opus)$/i,
    markdown: n,
  });
})(window);
