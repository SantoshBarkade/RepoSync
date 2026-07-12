const assert = require("assert");

function slugFromUrl(pathname, marker) {
  const idx = pathname.indexOf(marker);
  if (idx === -1) return null;
  const rest = pathname.substring(idx + marker.length);
  return rest.split("/").filter(Boolean)[0] || null;
}
function extractDifficulty(text) {
  if (!text) return "unknown";
  const n = text.trim().toLowerCase();
  if (n.includes("easy")) return "Easy";
  if (n.includes("medium")) return "Medium";
  if (n.includes("hard")) return "Hard";
  return "unknown";
}
function extractLanguageFromLabel(label) {
  if (!label) return "unknown";
  const map = { "c++": "cpp", "python3": "python", "java": "java" };
  const key = label.trim().toLowerCase();
  return map[key] || key.replace(/[^a-z0-9]/g, "");
}

{
  assert.strictEqual(slugFromUrl("/problems/two-sum/description/", "/problems/"), "two-sum");
  assert.strictEqual(slugFromUrl("/tasks/abc123_a", "/tasks/"), "abc123_a");
  assert.strictEqual(slugFromUrl("/no-marker-here", "/problems/"), null);
}
{
  assert.strictEqual(extractDifficulty("Medium"), "Medium");
  assert.strictEqual(extractDifficulty("some hard text"), "Hard");
  assert.strictEqual(extractDifficulty(""), "unknown");
}
{
  assert.strictEqual(extractLanguageFromLabel("C++"), "cpp");
  assert.strictEqual(extractLanguageFromLabel("Python3"), "python");
  assert.strictEqual(extractLanguageFromLabel("Rust"), "rust");
}

console.log("parser.test.js: ALL TESTS PASSED");
