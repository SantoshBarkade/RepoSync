const assert = require("node:assert/strict");
const { test } = require("node:test");

require("../extension/common/constants.js");
require("../extension/common/validator.js");
const { validatePayload } = globalThis.RepoSync.Validator;
const sample = {
  platform: "leetcode", problemSlug: "two-sum", problemTitle: "Two Sum",
  language: "java", sourceCode: "class Solution {}"
};

test("accepts a complete submission", () => {
  assert.equal(validatePayload(sample).valid, true);
});

for (const field of Object.keys(sample)) {
  test(`rejects missing or blank ${field}`, () => {
    const incomplete = { ...sample };
    delete incomplete[field];
    for (const input of [incomplete, { ...sample, [field]: "  " }]) {
      const result = validatePayload(input);
      assert.equal(result.valid, false);
      assert.ok(result.errors.some(error => error.includes(field)));
    }
  });
}

test("reports all missing fields and handles null", () => {
  assert.equal(validatePayload({}).errors.length, 5);
  assert.equal(validatePayload(null).valid, false);
});

test("accepts 200000 characters and rejects one more", () => {
  const sourceCode = "x".repeat(200000);
  assert.equal(validatePayload({ ...sample, sourceCode }).valid, true);
  assert.equal(validatePayload({ ...sample, sourceCode: sourceCode + "x" }).valid, false);
});
