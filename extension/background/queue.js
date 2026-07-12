import { CONSTANTS } from "./constants_ref.js";
import { getQueue, saveQueue, clearQueue as clearQueueStorage } from "./storage.js";
import { sendSubmission } from "./api.js";

export async function enqueue(payload) {
  const queue = await getQueue();
  queue.push({ payload, attempts: 0, nextAttemptAt: Date.now(), enqueuedAt: Date.now() });
  await saveQueue(queue);
}

function computeBackoff(attempt) {
  const base = CONSTANTS.RETRY.BASE_DELAY_MS;
  const max = CONSTANTS.RETRY.MAX_DELAY_MS;
  const exp = Math.min(max, base * Math.pow(2, attempt));
  return exp + Math.random() * 0.3 * exp;
}

export async function processQueue() {
  let queue = await getQueue();
  if (queue.length === 0) return { processed: 0, remaining: 0 };

  const now = Date.now();
  const remaining = [];
  let processed = 0;

  for (const item of queue) {
    if (item.nextAttemptAt > now) { remaining.push(item); continue; }

    const result = await sendSubmission(item.payload);
    if (result.ok) { processed++; continue; }

    item.attempts += 1;
    item.lastError = result.error;

    if (item.attempts >= CONSTANTS.RETRY.MAX_ATTEMPTS) {
      item.status = "FAILED";
      remaining.push(item);
    } else {
      item.nextAttemptAt = Date.now() + computeBackoff(item.attempts);
      remaining.push(item);
    }
  }

  await saveQueue(remaining);
  return { processed, remaining: remaining.length };
}

export async function retryAllNow() {
  const queue = await getQueue();
  const reset = queue.map((item) => ({ ...item, nextAttemptAt: Date.now(), status: "QUEUED" }));
  await saveQueue(reset);
  return processQueue();
}

export async function clearQueue() { await clearQueueStorage(); }

export async function queueSize() {
  const queue = await getQueue();
  return queue.length;
}
