(function (global) {
  const RepoSync = global.RepoSync || {};
  const { Utils, Parser } = RepoSync;

  function parseProblemTitle() {
    const el = Utils.firstMatch([".title", "h1"]);
    return Utils.safeText(el) || "Unknown Problem";
  }

  function parseProblemSlug() {
    return Parser.slugFromUrl(location.pathname, "/problems/") || Utils.slugify(parseProblemTitle());
  }

  function parseAcceptedStatus() {
    const el = Utils.firstMatch([".status-accepted", ".text-success"]);
    const text = Utils.safeText(el);
    return /(accepted|success)/i.test(text) || !!el;
  }

  RepoSync.InterviewBitParser = { parseProblemTitle, parseProblemSlug, parseAcceptedStatus };
  global.RepoSync = RepoSync;
})(typeof globalThis !== "undefined" ? globalThis : this);
