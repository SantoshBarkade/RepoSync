(function (global) {
  const RepoSync = global.RepoSync || {};
  const { Utils } = RepoSync;

  function findAcceptedRow() {
    const cells = document.querySelectorAll(".verdict-accepted");
    if (!cells.length) return null;
    return cells[0].closest("tr");
  }

  function parseFromRow(row) {
    const problemLink = row.querySelector("a[href*='/problem/']");
    const sourceLink = row.querySelector("a[href*='/submission/']");
    if (!problemLink) return null;
    const slug = problemLink.getAttribute("href").split("/problem/")[1] || Utils.slugify(Utils.safeText(problemLink));
    return {
      problemSlug: slug,
      problemTitle: Utils.safeText(problemLink),
      problemUrl: location.origin + problemLink.getAttribute("href"),
      submissionUrl: sourceLink ? location.origin + sourceLink.getAttribute("href") : location.href
    };
  }

  RepoSync.CodeforcesParser = { findAcceptedRow, parseFromRow };
  global.RepoSync = RepoSync;
})(typeof globalThis !== "undefined" ? globalThis : this);
