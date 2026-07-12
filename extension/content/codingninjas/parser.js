(function (global) {
  const RepoSync = global.RepoSync || {};
  const { Utils, Parser } = RepoSync;

  function parseProblemTitle() {
    const el = Utils.firstMatch([".problem-title", "h1"]);
    return Utils.safeText(el) || "Unknown Problem";
  }

  function parseProblemSlug() {
    return Parser.slugFromUrl(location.pathname, "/problem/") || Utils.slugify(parseProblemTitle());
  }

  function parseAcceptedStatus() {
    const el = Utils.firstMatch([".verdict-accepted", ".text-green", "[class*='accepted']"]);
    const text = Utils.safeText(el);
    return /(accepted|correct)/i.test(text) || !!el;
  }

  RepoSync.CodingNinjasParser = { parseProblemTitle, parseProblemSlug, parseAcceptedStatus };
  global.RepoSync = RepoSync;
})(typeof globalThis !== "undefined" ? globalThis : this);
