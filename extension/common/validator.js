(function (global) {
  const RepoSync = global.RepoSync || {};
  const ERR = RepoSync.CONSTANTS.ERROR_CATEGORIES;
  const REQUIRED_FIELDS = ["platform", "problemSlug", "problemTitle", "language", "sourceCode"];
  function validatePayload(payload) {
    const errors = [];
    if (!payload || typeof payload !== "object") return { valid: false, errors: ["Payload is not an object"], category: ERR.VALIDATION };
    for (const field of REQUIRED_FIELDS) {
      if (!payload[field] || String(payload[field]).trim().length === 0) errors.push(`Missing required field: ${field}`);
    }
    if (payload.sourceCode && payload.sourceCode.length > 200000) errors.push("sourceCode exceeds maximum allowed size");
    return { valid: errors.length === 0, errors, category: errors.length ? ERR.VALIDATION : null };
  }
  RepoSync.Validator = { validatePayload, REQUIRED_FIELDS };
  global.RepoSync = RepoSync;
})(typeof globalThis !== "undefined" ? globalThis : this);
