// GeeksforGeeks submission detector (Practice / Problem of the Day pages).

(function () {
  const observer = new MutationObserver(() => {
    const verdictEl = document.querySelector(".problems_verdict_container, .success-message");
    if (verdictEl && /correct|accepted/i.test(verdictEl.textContent)) {
      extractAndSend();
    }
  });

  observer.observe(document.body, { childList: true, subtree: true });

  function extractAndSend() {
    const titleEl = document.querySelector(".problem_title, h1");
    const codeEl = document.querySelector(".CodeMirror-code, textarea#code");

    if (!titleEl || !codeEl) return;

    const problemTitle = titleEl.textContent.trim();
    const problemSlug = problemTitle.toLowerCase().replace(/\s+/g, "-");

    sendSubmissionToBackground({
      platformCode: "gfg",
      problemSlug,
      problemTitle,
      language: "cpp",
      sourceCode: codeEl.innerText || codeEl.value,
      submissionUrl: window.location.href
    });
  }
})();
