(function (global) {
  const RepoSync = global.RepoSync || {};
  const { Logger, Observer, Extractor, Payload, Validator, Utils } = RepoSync;
  const { parseProblemTitle, parseProblemSlug, parseDifficulty, parseLanguage, parseAcceptedStatus } = RepoSync.GfgParser;

  let lastHandledSlug = null;

  function handle() {
    if (!parseAcceptedStatus()) return;
    const slug = parseProblemSlug();
    if (!slug || slug === lastHandledSlug) return;

    Logger.stage("GFG_ACCEPTED_DETECTED", { slug });

    const sourceCode = Extractor.extractSourceCode(["textarea#code", "#code_ta"]);
    if (!sourceCode) { Logger.error("EXTRACTION_ERROR", "GFG: could not extract source code", { slug }); return; }

    const payload = Payload.buildPayload({
      platform: RepoSync.CONSTANTS.PLATFORMS.GFG,
      problemSlug: slug, problemTitle: parseProblemTitle(), problemUrl: location.href,
      difficulty: parseDifficulty(), language: parseLanguage(), sourceCode, submissionUrl: location.href
    });

    const validation = Validator.validatePayload(payload);
    if (!validation.valid) { Logger.error("VALIDATION_ERROR", "GFG payload failed validation", validation.errors); return; }

    lastHandledSlug = slug;
    chrome.runtime.sendMessage(
      { type: RepoSync.CONSTANTS.MESSAGE_TYPES.SUBMISSION_DETECTED, payload },
      (response) => {
        if (response && response.ok) Logger.info("SYNC", "GFG submission synced", response.data);
        else Logger.error("BACKEND_ERROR", "GFG submission sync failed", response);
      }
    );
  }

  Observer.watchDom(document.body, Utils.debounce(handle, 400));
  Observer.watchUrlChanges(() => { lastHandledSlug = null; });
  Logger.info("DETECTION_ERROR", "GFG detector initialized");
})(typeof globalThis !== "undefined" ? globalThis : this);
