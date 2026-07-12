(function (global) {
  const RepoSync = global.RepoSync || {};
  const { Logger, Observer, Extractor, Payload, Validator, Utils } = RepoSync;
  const { findAcceptedRow, parseFromRow } = RepoSync.CodeforcesParser;

  let lastHandledSlug = null;

  function handle() {
    const row = findAcceptedRow();
    if (!row) return;
    const meta = parseFromRow(row);
    if (!meta || meta.problemSlug === lastHandledSlug) return;

    Logger.stage("CODEFORCES_ACCEPTED_DETECTED", meta);

    const sourceCode = Extractor.extractSourceCode(["textarea#sourceCodeTextarea", "textarea[name='source']"])
      || "// Source not visible on this page - open submission page to capture full code";

    const payload = Payload.buildPayload({
      platform: RepoSync.CONSTANTS.PLATFORMS.CODEFORCES,
      problemSlug: meta.problemSlug, problemTitle: meta.problemTitle, problemUrl: meta.problemUrl,
      difficulty: "unknown", language: "cpp", sourceCode, submissionUrl: meta.submissionUrl
    });

    const validation = Validator.validatePayload(payload);
    if (!validation.valid) { Logger.error("VALIDATION_ERROR", "Codeforces payload failed validation", validation.errors); return; }

    lastHandledSlug = meta.problemSlug;
    chrome.runtime.sendMessage(
      { type: RepoSync.CONSTANTS.MESSAGE_TYPES.SUBMISSION_DETECTED, payload },
      (response) => {
        if (response && response.ok) Logger.info("SYNC", "Codeforces submission synced", response.data);
        else Logger.error("BACKEND_ERROR", "Codeforces submission sync failed", response);
      }
    );
  }

  Observer.watchDom(document.body, Utils.debounce(handle, 400));
  Observer.watchUrlChanges(() => { lastHandledSlug = null; });
  Logger.info("DETECTION_ERROR", "Codeforces detector initialized");
})(typeof globalThis !== "undefined" ? globalThis : this);
