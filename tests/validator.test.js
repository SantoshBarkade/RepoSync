const assert = require("assert");

function validatePayload(payload) {
  const REQUIRED_FIELDS = ["platform", "problemSlug", "problemTitle", "language", "sourceCode"];
  const errors = [];
  if (!payload || typeof payload !== "object") return { valid: false, errors: ["Payload is not an object"] };
  for (const field of REQUIRED_FIELDS) {
    if (!payload[field] || String(payload[field]).trim().length === 0) errors.push(`Missing required field: ${field}`);
  }
  return { valid: errors.length === 0, errors };
}

{
  const payload = { platform: "leetcode", problemSlug: "two-sum", problemTitle: "Two Sum", language: "java", sourceCode: "class Solution {}" };
  const result = validatePayload(payload);
  assert.strictEqual(result.valid, true, "Valid payload should pass validation");
}
{
  const payload = { platform: "leetcode", problemSlug: "two-sum", problemTitle: "Two Sum", language: "java" };
  const result = validatePayload(payload);
  assert.strictEqual(result.valid, false, "Payload missing sourceCode should fail");
  assert.ok(result.errors.some(e => e.includes("sourceCode")));
}
{
  const result = validatePayload({});
  assert.strictEqual(result.valid, false);
  assert.strictEqual(result.errors.length, 5);
}

console.log("validator.test.js: ALL TESTS PASSED");
