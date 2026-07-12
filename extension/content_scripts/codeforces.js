// Codeforces submission detector.
// Watches the submission status table for "Accepted" verdict rows.

(function () {
  function checkVerdict() {
    const verdictCells = document.querySelectorAll(".verdict-accepted");
    if (verdictCells.length === 0) return;

    const row = verdictCells[0].closest("tr");
    if (!row) return;

    const problemLink = row.querySelector("a[href*='/problem/']");
    if (!problemLink) return;

    const problemSlug = problemLink.getAttribute("href").split("/problem/")[1];
    const problemTitle = problemLink.textContent.trim();

    fetchSourceAndSend(row, problemSlug, problemTitle);
  }

  function fetchSourceAndSend(row, problemSlug, problemTitle) {
    const sourceLink = row.querySelector("a[href*='/submission/']");
    if (!sourceLink) return;

    sendSubmissionToBackground({
      platformCode: "codeforces",
      problemSlug,
      problemTitle,
      language: "cpp",
      sourceCode: "// Fetch full source via Codeforces submission page if needed",
      submissionUrl: window.location.origin + sourceLink.getAttribute("href")
    });
  }

  const observer = new MutationObserver(checkVerdict);
  observer.observe(document.body, { childList: true, subtree: true });
})();
