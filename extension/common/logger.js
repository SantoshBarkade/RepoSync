(function (global) {
  const RepoSync = global.RepoSync || {};
  const PREFIX = "[RepoSync]";
  function ts() { return new Date().toISOString(); }
  RepoSync.Logger = {
    info(category, message, data) {
      console.log(`${PREFIX} [INFO] [${category}] ${message}`, data || "");
      return { level: "INFO", category, message, data, timestamp: ts() };
    },
    warn(category, message, data) {
      console.warn(`${PREFIX} [WARN] [${category}] ${message}`, data || "");
      return { level: "WARN", category, message, data, timestamp: ts() };
    },
    error(category, message, data) {
      console.error(`${PREFIX} [ERROR] [${category}] ${message}`, data || "");
      return { level: "ERROR", category, message, data, timestamp: ts() };
    },
    stage(stageName, data) { console.log(`${PREFIX} STAGE -> ${stageName}`, data || ""); }
  };
  global.RepoSync = RepoSync;
})(typeof globalThis !== "undefined" ? globalThis : this);
