(function (global) {
  const RepoSync = global.RepoSync || {};
  const { Logger, Observer, Extractor, Payload, Validator, Utils } = RepoSync;
  const { parseProblemTitle, parseProblemSlug, parseAcceptedStatus } = RepoSync.InterviewBitParser;

  let lastHandledSlug = null;

  function handle() {
    if (!parseAcceptedStatus()) return;
    const slug = parseProblemSlug();
    if (!slug || slug === lastHandledSlug) return;

    Logger.stage("INTERVIEWBIT_ACCEPTED_DETECTED", { slug });

    const sourceCode = Extractor.extractSourceCode(["textarea", ".ace_text-input"]);
    if (!sourceCode) {
      Logger.error("EXTRACTION_ERROR", "interviewbit: could not extract source code", { slug });
      return;
    }

    const payload = Payload.buildPayload({
      platform: RepoSync.CONSTANTS.PLATFORMS.INTERVIEWBIT,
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
      Logger.error("VALIDATION_ERROR", "interviewbit payload failed validation", validation.errors);
      return;
    }

    lastHandledSlug = slug;
    chrome.runtime.sendMessage(
      { type: RepoSync.CONSTANTS.MESSAGE_TYPES.SUBMISSION_DETECTED, payload },
      (response) => {
        if (response && response.ok) Logger.info("SYNC", "interviewbit submission synced", response.data);
        else Logger.error("BACKEND_ERROR", "interviewbit submission sync failed", response);
      }
    );
  }

  Observer.watchDom(document.body, Utils.debounce(handle, 400));
  Observer.watchUrlChanges(() => { lastHandledSlug = null; });
  Logger.info("DETECTION_ERROR", "interviewbit detector initialized");
})(typeof globalThis !== "undefined" ? globalThis : this);
