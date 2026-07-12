(function (global) {
  const RepoSync = global.RepoSync || {};
  const { Utils, Parser } = RepoSync;

  function parseProblemTitle() {
    const el = Utils.firstMatch([".challenge-page-label", "h1", ".ui-icon-label"]);
    return Utils.safeText(el) || "Unknown Problem";
  }
  function parseProblemSlug() { return Parser.slugFromUrl(location.pathname, "/challenges/") || Utils.slugify(parseProblemTitle()); }
  function parseAcceptedStatus() {
    const el = Utils.firstMatch([".status.success", ".ui-message-success", "[class*='result-success']"]);
    return !!el;
  }
  function parseLanguage() {
    const el = Utils.firstMatch(["select.select-language", ".language-select .selected-language"]);
    if (el && el.tagName === "SELECT") return Parser.extractLanguageFromLabel(el.value);
    return Parser.extractLanguageFromLabel(Utils.safeText(el));
  }

  RepoSync.HackerRankParser = { parseProblemTitle, parseProblemSlug, parseAcceptedStatus, parseLanguage };
  global.RepoSync = RepoSync;
})(typeof globalThis !== "undefined" ? globalThis : this);
