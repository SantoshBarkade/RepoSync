(function (global) {
  const RepoSync = global.RepoSync || {};
  const { Utils, Parser } = RepoSync;

  function parseProblemTitle() {
    const el = Utils.firstMatch(["h1.problem-name", ".problem-statement h3", "h1"]);
    return Utils.safeText(el) || "Unknown Problem";
  }

  function parseProblemSlug() {
    return Parser.slugFromUrl(location.pathname, "/problems/") || Utils.slugify(parseProblemTitle());
  }

  function parseAcceptedStatus() {
    const el = Utils.firstMatch([".alert-success", ".ui.green.message", "[class*='result-correct']"]);
    const text = Utils.safeText(el);
    return /(correct|accepted)/i.test(text) || !!el;
  }

  RepoSync.CodeChefParser = { parseProblemTitle, parseProblemSlug, parseAcceptedStatus };
  global.RepoSync = RepoSync;
})(typeof globalThis !== "undefined" ? globalThis : this);
