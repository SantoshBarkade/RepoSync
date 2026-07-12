const assert = require("assert");

async function mockSendSubmission(payload, mockFetch) {
  try {
    const response = await mockFetch("http://localhost:8085/api/submissions", {
      method: "POST",
      headers: { "X-RepoSync-Secret": "test-secret" },
      body: JSON.stringify(payload)
    });
    if (!response.ok) return { ok: false, status: response.status };
    const data = await response.json();
    return { ok: true, data };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

(async () => {
  const successFetch = async () => ({ ok: true, json: async () => ({ id: 1, status: "PENDING" }) });
  const r1 = await mockSendSubmission({ problemTitle: "Two Sum" }, successFetch);
  assert.strictEqual(r1.ok, true);
  assert.strictEqual(r1.data.id, 1);

  const errorFetch = async () => ({ ok: false, status: 401 });
  const r2 = await mockSendSubmission({ problemTitle: "Two Sum" }, errorFetch);
  assert.strictEqual(r2.ok, false);
  assert.strictEqual(r2.status, 401);

  const networkFailFetch = async () => { throw new Error("Failed to fetch"); };
  const r3 = await mockSendSubmission({ problemTitle: "Two Sum" }, networkFailFetch);
  assert.strictEqual(r3.ok, false);
  assert.strictEqual(r3.error, "Failed to fetch");

  console.log("backend_communication.test.js: ALL TESTS PASSED");
})();
