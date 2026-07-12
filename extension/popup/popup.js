document.addEventListener("DOMContentLoaded", () => {
  refreshStatus();

  document.getElementById("saveSecretBtn").addEventListener("click", () => {
    const secret = document.getElementById("secretInput").value.trim();
    chrome.runtime.sendMessage({ type: "SAVE_SECRET", secret }, (response) => {
      setFooter(response && response.ok ? "Secret saved" : "Failed to save secret");
      refreshStatus();
    });
  });

  document.getElementById("testBackendBtn").addEventListener("click", () => {
    setFooter("Testing backend...");
    chrome.runtime.sendMessage({ type: "TEST_BACKEND" }, (response) => {
      setFooter(response && response.ok ? "Backend is reachable" : "Backend unreachable");
      refreshStatus();
    });
  });

  document.getElementById("retryQueueBtn").addEventListener("click", () => {
    setFooter("Retrying queued submissions...");
    chrome.runtime.sendMessage({ type: "RETRY_QUEUE" }, () => {
      setFooter("Retry complete");
      refreshStatus();
    });
  });

  document.getElementById("clearQueueBtn").addEventListener("click", () => {
    if (!confirm("Clear the offline queue? Unsent submissions will be lost.")) return;
    chrome.runtime.sendMessage({ type: "CLEAR_QUEUE" }, () => {
      setFooter("Queue cleared");
      refreshStatus();
    });
  });
});

function setFooter(msg) { document.getElementById("footerMessage").textContent = msg; }

function setBadge(elId, text, cls) {
  const el = document.getElementById(elId);
  el.textContent = text;
  el.className = "badge " + cls;
}

function refreshStatus() {
  chrome.runtime.sendMessage({ type: "GET_STATUS" }, (response) => {
    if (!response || !response.ok) { setFooter("Could not load status"); return; }

    document.getElementById("version").textContent = "v" + response.version;

    const backendCls = response.backendStatus === "connected" ? "connected" : "offline";
    setBadge("backendStatus", response.backendStatus, backendCls);

    setBadge("secretStatus", response.secretConfigured ? "configured" : "missing", response.secretConfigured ? "configured" : "missing");

    document.getElementById("queueSize").textContent = response.queueSize;

    document.getElementById("lastSync").textContent = response.lastSync ? new Date(response.lastSync.time).toLocaleString() : "never";

    document.getElementById("lastError").textContent = response.lastError ? (response.lastError.error.message || "error") : "none";
  });
}
