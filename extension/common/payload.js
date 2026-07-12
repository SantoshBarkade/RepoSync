(function (global) {
  const RepoSync = global.RepoSync || {};
  function buildPayload({
    platform, problemId = "", problemSlug, problemTitle, problemUrl = "",
    difficulty = "unknown", language, sourceCode, submissionUrl = "",
    submittedAt = new Date().toISOString(), runtime = "", memory = "", contest = "", tags = []
  }) {
   return {
    platformCode: platform,          // Backend required
    platform: platform,              // Extension internal

    problemId: String(problemId),

    problemSlug: RepoSync.Utils.slugify(problemSlug || problemTitle),

    problemTitle: problemTitle,

    problemUrl: problemUrl,

    difficulty: difficulty,

    language: String(language || "unknown").toLowerCase(),

    sourceCode: sourceCode,

    submissionUrl: submissionUrl,

    

    submittedAt: submittedAt,

    runtime: runtime,

    memory: memory,

    contest: contest,

    tags: tags,

    extensionVersion: RepoSync.CONSTANTS.EXTENSION_VERSION
};
  }
  RepoSync.Payload = { buildPayload };
  global.RepoSync = RepoSync;
})(typeof globalThis !== "undefined" ? globalThis : this);
