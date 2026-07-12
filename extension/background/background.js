import { CONSTANTS } from "./constants_ref.js";
import { sendSubmission, checkBackendHealth } from "./api.js";
import { enqueue, processQueue, retryAllNow, clearQueue, queueSize } from "./queue.js";
import { saveSharedSecret, getSharedSecret, getLastSync, getLastError, getBackendStatus, setLastSync } from "./storage.js";

chrome.runtime.onInstalled.addListener(() => {
  chrome.alarms.create(CONSTANTS.ALARM_NAMES.QUEUE_RETRY, {
    delayInMinutes: 0.25,   // 15 seconds (first run)
    periodInMinutes: 1      // repeat every 1 minute
  });

  chrome.alarms.create(CONSTANTS.ALARM_NAMES.HEALTH_CHECK, {
    delayInMinutes: 0.5,    // 30 seconds (first run)
    periodInMinutes: 1      // repeat every 1 minute
  });

  console.log("[RepoSync] Background service worker installed. Alarms scheduled.");
});

chrome.alarms.onAlarm.addListener(async (alarm) => {
  if (alarm.name === CONSTANTS.ALARM_NAMES.QUEUE_RETRY) await processQueue();
  if (alarm.name === CONSTANTS.ALARM_NAMES.HEALTH_CHECK) await checkBackendHealth();
});

function notify(title, message) {
  try {
    chrome.notifications.create({ type: "basic", iconUrl: "../icons/icon48.png", title, message });
  } catch (e) {
    console.warn("[RepoSync] Notification failed", e.message);
  }
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  handleMessage(message, sender).then(sendResponse);
  return true;
});

async function handleMessage(message, sender) {
  switch (message.type) {
    case CONSTANTS.MESSAGE_TYPES.SUBMISSION_DETECTED: {
      const result = await sendSubmission(message.payload);
      if (result.ok) {
        await setLastSync(result.data);
        notify("RepoSync", `Synced: ${message.payload.problemTitle}`);
        return { ok: true, data: result.data };
      } else {
        await enqueue(message.payload);
        notify("RepoSync - Queued Offline", `Backend unreachable. Queued: ${message.payload.problemTitle}`);
        return { ok: false, error: result.error, queued: true };
      }
    }
    case CONSTANTS.MESSAGE_TYPES.GET_STATUS: {
      const [secret, lastSync, lastError, backendStatus, qSize] = await Promise.all([
        getSharedSecret(), getLastSync(), getLastError(), getBackendStatus(), queueSize()
      ]);
      return { ok: true, version: CONSTANTS.EXTENSION_VERSION, secretConfigured: !!secret, lastSync, lastError, backendStatus, queueSize: qSize };
    }
    case CONSTANTS.MESSAGE_TYPES.TEST_BACKEND: {
      const healthy = await checkBackendHealth();
      return { ok: healthy };
    }
    case CONSTANTS.MESSAGE_TYPES.CLEAR_QUEUE: {
      await clearQueue();
      return { ok: true };
    }
    case CONSTANTS.MESSAGE_TYPES.RETRY_QUEUE: {
      const result = await retryAllNow();
      return { ok: true, result };
    }
    case CONSTANTS.MESSAGE_TYPES.SAVE_SECRET: {
      await saveSharedSecret(message.secret);
      return { ok: true };
    }
    default:
      return { ok: false, error: "Unknown message type: " + message.type };
  }
}
