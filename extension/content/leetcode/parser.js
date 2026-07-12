(function (global) {
  const RepoSync = global.RepoSync || {};
  const { Utils, Parser } = RepoSync;

  function parseProblemSlug() { return Parser.slugFromUrl(location.pathname, "/problems/"); }

  function parseProblemTitle() {
    const el = Utils.firstMatch(["[data-cy='question-title']", "a[href*='/problems/'] div.text-title-large", "div.text-title-large", "h1"]);
    return Utils.safeText(el) || parseProblemSlug() || "Unknown Problem";
  }

  function parseDifficulty() {
    const el = Utils.firstMatch(["[diff]", "div.text-difficulty-easy, div.text-difficulty-medium, div.text-difficulty-hard", ".text-olive, .text-yellow, .text-pink"]);
    return Parser.extractDifficulty(Utils.safeText(el));
  }

  function parseLanguage() {
    const el = Utils.firstMatch(["[data-cy='lang-select'] button", ".ant-select-selection-item", "button[id*='lang']"]);
    return Parser.extractLanguageFromLabel(Utils.safeText(el));
  }

  function parseAcceptedStatus() {
    const el = Utils.firstMatch(["[data-e2e-locator='submission-result']", "span[data-e2e-locator='console-result']"]);
    return /accepted/i.test(Utils.safeText(el));
  }

  function parseRuntimeMemory() {
    const runtimeEl = Utils.firstMatch(["[data-e2e-locator='submission-runtime']", "span.font-medium"]);
    const memoryEl = Utils.firstMatch(["[data-e2e-locator='submission-memory']"]);
    return { runtime: Utils.safeText(runtimeEl), memory: Utils.safeText(memoryEl) };
  }

  RepoSync.LeetCodeParser = { parseProblemSlug, parseProblemTitle, parseDifficulty, parseLanguage, parseAcceptedStatus, parseRuntimeMemory };
  global.RepoSync = RepoSync;
})(typeof globalThis !== "undefined" ? globalThis : this);
