(function (global) {
  const RepoSync = global.RepoSync || {};
  const { Logger, Observer, Extractor, Payload, Validator, Utils } = RepoSync;
  const { parseProblemTitle, parseProblemSlug, parseAcceptedStatus } = RepoSync.CodeChefParser;

  let lastHandledSlug = null;

  function handle() {
    if (!parseAcceptedStatus()) return;
    const slug = parseProblemSlug();
    if (!slug || slug === lastHandledSlug) return;

    Logger.stage("CODECHEF_ACCEPTED_DETECTED", { slug });

    const sourceCode = Extractor.extractSourceCode(["textarea#edit-editor-code", "textarea"]);
    if (!sourceCode) {
      Logger.error("EXTRACTION_ERROR", "codechef: could not extract source code", { slug });
      return;
    }

    const payload = Payload.buildPayload({
      platform: RepoSync.CONSTANTS.PLATFORMS.CODECHEF,
      problemSlug: slug,
      problemTitle: parseProblemTitle(),
      problemUrl: location.href,
      difficulty: "unknown",
      language: "unknown",
      sourceCode,
      submissionUrl: location.href
    });

    const validation = Validator.validatePayload(payload);
    if (!validation.valid) {
      Logger.error("VALIDATION_ERROR", "codechef payload failed validation", validation.errors);
      return;
    }

    lastHandledSlug = slug;
    chrome.runtime.sendMessage(
      { type: RepoSync.CONSTANTS.MESSAGE_TYPES.SUBMISSION_DETECTED, payload },
      (response) => {
        if (response && response.ok) Logger.info("SYNC", "codechef submission synced", response.data);
        else Logger.error("BACKEND_ERROR", "codechef submission sync failed", response);
      }
    );
  }

  Observer.watchDom(document.body, Utils.debounce(handle, 400));
  Observer.watchUrlChanges(() => { lastHandledSlug = null; });
  Logger.info("DETECTION_ERROR", "codechef detector initialized");
})(typeof globalThis !== "undefined" ? globalThis : this);
