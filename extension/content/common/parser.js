(function (global) {
  const RepoSync = global.RepoSync || {};
  const { Utils } = RepoSync;

  function extractDifficulty(text) {
    if (!text) return "unknown";
    const normalized = text.trim().toLowerCase();
    if (normalized.includes("easy")) return "Easy";
    if (normalized.includes("medium")) return "Medium";
    if (normalized.includes("hard")) return "Hard";
    return "unknown";
  }

  function extractLanguageFromLabel(label) {
    if (!label) return "unknown";
    const map = {
      "c++": "cpp", "cpp": "cpp", "python3": "python", "python": "python",
      "java": "java", "javascript": "javascript", "typescript": "typescript",
      "c#": "csharp", "golang": "go", "go": "go", "kotlin": "kotlin", "rust": "rust"
    };
    const key = label.trim().toLowerCase();
    return map[key] || key.replace(/[^a-z0-9]/g, "");
  }

  function slugFromUrl(pathname, marker) {
    const idx = pathname.indexOf(marker);
    if (idx === -1) return null;
    const rest = pathname.substring(idx + marker.length);
    return rest.split("/").filter(Boolean)[0] || null;
  }

  RepoSync.Parser = { extractDifficulty, extractLanguageFromLabel, slugFromUrl };
  global.RepoSync = RepoSync;
})(typeof globalThis !== "undefined" ? globalThis : this);
