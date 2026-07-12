// RepoSync Background Service Worker
// Responsibility: relay normalized submission payloads to local backend only.
// NO Git logic, NO GitHub API calls, NO database access, NO business rules here.

const BACKEND_URL = "http://localhost:8085/api/submissions";

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type !== "SUBMISSION_DETECTED") return;

  chrome.storage.local.get(["sharedSecret"], (result) => {
    const payload = {
      ...message.payload,
      sharedSecret: result.sharedSecret || ""
    };

    fetch(BACKEND_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    })
      .then((res) => res.json())
      .then((data) => {
        chrome.storage.local.set({ lastSync: { time: Date.now(), data } });
        sendResponse({ ok: true, data });
      })
      .catch((err) => {
        console.error("RepoSync: failed to reach backend", err);
        sendResponse({ ok: false, error: err.message });
      });
  });

  return true;
});
