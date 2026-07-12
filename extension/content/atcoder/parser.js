(function (global) {
  const RepoSync = global.RepoSync || {};
  const { Utils, Parser } = RepoSync;

  function parseProblemTitle() {
    const el = Utils.firstMatch([".h2", "span.h2", "h1"]);
    return Utils.safeText(el) || "Unknown Problem";
  }

  function parseProblemSlug() {
    return Parser.slugFromUrl(location.pathname, "/tasks/") || Utils.slugify(parseProblemTitle());
  }

  function parseAcceptedStatus() {
    const el = Utils.firstMatch(["span.label-success", "td.text-center span.label-success"]);
    const text = Utils.safeText(el);
    return /(ac|accepted)/i.test(text) || !!el;
  }

  RepoSync.AtCoderParser = { parseProblemTitle, parseProblemSlug, parseAcceptedStatus };
  global.RepoSync = RepoSync;
})(typeof globalThis !== "undefined" ? globalThis : this);
