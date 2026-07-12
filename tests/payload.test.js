const assert = require("assert");

function slugify(text) {
  return String(text).trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}
function buildPayload(input) {
  return {
    platform: input.platform,
    problemSlug: slugify(input.problemSlug || input.problemTitle),
    problemTitle: input.problemTitle,
    language: String(input.language || "unknown").toLowerCase(),
    sourceCode: input.sourceCode
  };
}

{
  const payload = buildPayload({ platform: "leetcode", problemTitle: "Two Sum!!", language: "Java", sourceCode: "x" });
  assert.strictEqual(payload.problemSlug, "two-sum");
  assert.strictEqual(payload.language, "java");
}
{
  const payload = buildPayload({ platform: "gfg", problemSlug: "Reverse A LinkedList", problemTitle: "Different Title", language: "cpp", sourceCode: "x" });
  assert.strictEqual(payload.problemSlug, "reverse-a-linkedlist");
}

console.log("payload.test.js: ALL TESTS PASSED");
