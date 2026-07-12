// Shared helper injected alongside platform-specific scripts.
// Sends a normalized payload to background.js. Extension NEVER talks to Git/GitHub directly.

function sendSubmissionToBackground(payload) {
  chrome.runtime.sendMessage(
    { type: "SUBMISSION_DETECTED", payload },
    (response) => {
      if (response && response.ok) {
        console.log("RepoSync: submission synced", response.data);
      } else {
        console.warn("RepoSync: sync failed", response && response.error);
      }
    }
  );
}
