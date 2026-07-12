(function (global) {
  const RepoSync = global.RepoSync || {};
  const { Logger, Observer, Extractor, Payload, Validator, Utils } = RepoSync;
  const { parseProblemSlug, parseProblemTitle, parseDifficulty, parseLanguage, parseAcceptedStatus, parseRuntimeMemory } = RepoSync.LeetCodeParser;

  let lastHandledSlug = null;

  function handle() {
    if (!parseAcceptedStatus()) return;
    const slug = parseProblemSlug();
    if (!slug) { Logger.warn("DETECTION_ERROR", "Accepted detected but slug missing"); return; }
    if (slug === lastHandledSlug) return;

    Logger.stage("LEETCODE_ACCEPTED_DETECTED", { slug });

    const sourceCode = Extractor.extractSourceCode();
    if (!sourceCode) { Logger.error("EXTRACTION_ERROR", "LeetCode: could not extract source code", { slug }); return; }

    const { runtime, memory } = parseRuntimeMemory();

    const payload = Payload.buildPayload({
      platform: RepoSync.CONSTANTS.PLATFORMS.LEETCODE,
      problemSlug: slug,
      problemTitle: parseProblemTitle(),
      problemUrl: location.origin + "/problems/" + slug + "/",
      difficulty: parseDifficulty(),
      language: parseLanguage(),
      sourceCode,
      submissionUrl: location.href,
      runtime, memory
    });

    const validation = Validator.validatePayload(payload);
    if (!validation.valid) { Logger.error("VALIDATION_ERROR", "LeetCode payload failed validation", validation.errors); return; }

    lastHandledSlug = slug;
    Logger.stage("LEETCODE_PAYLOAD_VALIDATED_SENDING", payload);

    chrome.runtime.sendMessage(
      { type: RepoSync.CONSTANTS.MESSAGE_TYPES.SUBMISSION_DETECTED, payload },
      (response) => {
        if (response && response.ok) Logger.info("SYNC", "LeetCode submission synced", response.data);
        else Logger.error("BACKEND_ERROR", "LeetCode submission sync failed", response);
      }
    );
  }

  Observer.watchDom(document.body, Utils.debounce(handle, 400));
  Observer.watchUrlChanges(() => { lastHandledSlug = null; });
  Logger.info("DETECTION_ERROR", "LeetCode detector initialized");
})(typeof globalThis !== "undefined" ? globalThis : this);
