document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("secretInput");
  const status = document.getElementById("status");

  chrome.storage.local.get(["sharedSecret"], (result) => {
    if (result.sharedSecret) input.value = result.sharedSecret;
  });

  document.getElementById("saveBtn").addEventListener("click", () => {
    chrome.storage.local.set({ sharedSecret: input.value }, () => {
      status.textContent = "Saved!";
      setTimeout(() => (status.textContent = ""), 2000);
    });
  });
});
