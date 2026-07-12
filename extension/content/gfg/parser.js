(function (global) {
  const RepoSync = global.RepoSync || {};
  const { Utils, Parser } = RepoSync;

  function parseProblemTitle() {
    const el = Utils.firstMatch([".problem_title", ".problems_header_content__title h3", "h1"]);
    return Utils.safeText(el) || "Unknown Problem";
  }
  function parseProblemSlug() { return Utils.slugify(parseProblemTitle()); }
  function parseDifficulty() {
    const el = Utils.firstMatch([".problem_difficulty", ".difficulty"]);
    return Parser.extractDifficulty(Utils.safeText(el));
  }
  function parseLanguage() {
    const el = Utils.firstMatch(["#language, select#lang", ".ace_editor"]);
    if (el && el.tagName === "SELECT") return Parser.extractLanguageFromLabel(el.value);
    return "cpp";
  }
  function parseAcceptedStatus() {
    const el = Utils.firstMatch([".problems_verdict_container", ".success-message", ".verdict-success"]);
    return /correct|accepted|success/i.test(Utils.safeText(el));
  }

  RepoSync.GfgParser = { parseProblemTitle, parseProblemSlug, parseDifficulty, parseLanguage, parseAcceptedStatus };
  global.RepoSync = RepoSync;
})(typeof globalThis !== "undefined" ? globalThis : this);
