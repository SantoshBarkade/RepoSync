const assert = require("assert");

function computeBackoff(attempt, base = 2000, max = 60000) {
  const exp = Math.min(max, base * Math.pow(2, attempt));
  return exp;
}

function simulateEnqueueDequeue() {
  let queue = [];
  function enqueue(payload) {
    queue.push({ payload, attempts: 0, nextAttemptAt: Date.now(), status: "QUEUED" });
  }
  function markFailed(index) {
    queue[index].attempts += 1;
    if (queue[index].attempts >= 5) queue[index].status = "FAILED";
    else queue[index].nextAttemptAt = Date.now() + computeBackoff(queue[index].attempts);
  }
  return { enqueue, markFailed, getQueue: () => queue };
}

{
  const q = simulateEnqueueDequeue();
  q.enqueue({ problemTitle: "Two Sum" });
  assert.strictEqual(q.getQueue().length, 1);
  assert.strictEqual(q.getQueue()[0].status, "QUEUED");
}
{
  const q = simulateEnqueueDequeue();
  q.enqueue({ problemTitle: "Two Sum" });
  for (let i = 0; i < 5; i++) q.markFailed(0);
  assert.strictEqual(q.getQueue()[0].status, "FAILED");
  assert.strictEqual(q.getQueue()[0].attempts, 5);
}
{
  assert.strictEqual(computeBackoff(0), 2000);
  assert.strictEqual(computeBackoff(1), 4000);
  assert.strictEqual(computeBackoff(10), 60000);
}

console.log("queue.test.js: ALL TESTS PASSED");
