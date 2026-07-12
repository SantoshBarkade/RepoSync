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
    const el = Utils.firstMatch([".status.ac", ".label-ac", "[class*='status-ac']"]);
    const text = Utils.safeText(el);
    return /(accepted|ac)/i.test(text) || !!el;
  }

  RepoSync.HackerEarthParser = { parseProblemTitle, parseProblemSlug, parseAcceptedStatus };
  global.RepoSync = RepoSync;
})(typeof globalThis !== "undefined" ? globalThis : this);
