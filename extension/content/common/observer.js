(function (global) {
  const RepoSync = global.RepoSync || {};
  function watchDom(rootSelectorOrNode, onMutation, options = { childList: true, subtree: true }) {
    const root = typeof rootSelectorOrNode === "string"
      ? document.querySelector(rootSelectorOrNode) || document.body
      : (rootSelectorOrNode || document.body);
    const observer = new MutationObserver((mutations) => {
      try { onMutation(mutations); } catch (e) { RepoSync.Logger.error("DETECTION_ERROR", "Observer callback threw", { error: e.message }); }
    });
    observer.observe(root, options);
    return observer;
  }
  function watchUrlChanges(onChange) {
    let lastUrl = location.href;
    const check = () => {
      if (location.href !== lastUrl) {
        lastUrl = location.href;
        try { onChange(lastUrl); } catch (e) { RepoSync.Logger.error("DETECTION_ERROR", "URL change callback threw", { error: e.message }); }
      }
    };
    setInterval(check, 1000);
    window.addEventListener("popstate", check);
  }
  RepoSync.Observer = { watchDom, watchUrlChanges };
  global.RepoSync = RepoSync;
})(typeof globalThis !== "undefined" ? globalThis : this);
