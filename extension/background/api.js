import { CONSTANTS } from "./constants_ref.js";
import { getSharedSecret, setBackendStatus, setLastError } from "./storage.js";

function withTimeout(promise, ms) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("Request timed out")), ms);
    promise.then(
      (val) => { clearTimeout(timer); resolve(val); },
      (err) => { clearTimeout(timer); reject(err); }
    );
  });
}

export async function sendSubmission(payload) {
  const secret = await getSharedSecret();
  const url = CONSTANTS.BACKEND_BASE_URL + CONSTANTS.BACKEND_SUBMISSIONS_ENDPOINT;

  try {
    const response = await withTimeout(
      fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json", [CONSTANTS.SECRET_HEADER]: secret },
        body: JSON.stringify(payload)
      }),
      CONSTANTS.RETRY.TIMEOUT_MS
    );

    if (!response.ok) {
      const text = await response.text().catch(() => "");
      await setLastError({ category: CONSTANTS.ERROR_CATEGORIES.BACKEND, message: `HTTP ${response.status}: ${text}` });
      await setBackendStatus("error");
      return { ok: false, status: response.status, error: text };
    }

    const data = await response.json();
    await setBackendStatus("connected");
    return { ok: true, data };

  } catch (err) {
    const category = err.message === "Request timed out" ? CONSTANTS.ERROR_CATEGORIES.TIMEOUT : CONSTANTS.ERROR_CATEGORIES.NETWORK;
    await setLastError({ category, message: err.message });
    await setBackendStatus("offline");
    return { ok: false, error: err.message, category };
  }
}

export async function checkBackendHealth() {
  const url = CONSTANTS.BACKEND_BASE_URL + CONSTANTS.BACKEND_HEALTH_ENDPOINT;
  try {
    const response = await withTimeout(fetch(url, { method: "GET" }), 4000);
    const ok = response.ok;
    await setBackendStatus(ok ? "connected" : "error");
    return ok;
  } catch (err) {
    await setBackendStatus("offline");
    return false;
  }
}
