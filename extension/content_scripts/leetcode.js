// LeetCode submission detector.
// Watches DOM for the "Accepted" result banner after a submission.

(function () {
  const OBSERVED_SELECTOR = "[data-e2e-locator='submission-result']";

  const observer = new MutationObserver(() => {
    const resultEl = document.querySelector(OBSERVED_SELECTOR);
    if (resultEl && resultEl.textContent.trim() === "Accepted") {
      extractAndSend();
    }
  });

  observer.observe(document.body, { childList: true, subtree: true });

  function extractAndSend() {
    const titleEl = document.querySelector('[data-cy="question-title"], a[href*="/problems/"]');
    const codeEl = document.querySelector(".monaco-editor textarea, .CodeMirror-code");
    const langEl = document.querySelector('[data-cy="lang-select"] button, .ant-select-selection-item');

    if (!titleEl) return;

    const problemTitle = titleEl.textContent.trim();
    const problemSlug = window.location.pathname.split("/problems/")[1]?.split("/")[0] || problemTitle;
    const language = langEl ? langEl.textContent.trim().toLowerCase() : "unknown";
    const sourceCode = window.monaco
      ? window.monaco.editor.getModels()[0]?.getValue()
      : (codeEl ? codeEl.innerText : "");

    if (!sourceCode) return;

    sendSubmissionToBackground({
      platformCode: "leetcode",
      problemSlug,
      problemTitle,
      language,
      sourceCode,
      submissionUrl: window.location.href
    });
  }
})();
