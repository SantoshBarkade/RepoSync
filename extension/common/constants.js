(function (global) {
  const RepoSync = global.RepoSync || {};
  RepoSync.CONSTANTS = {
    BACKEND_BASE_URL: "http://localhost:8085",
    BACKEND_SUBMISSIONS_ENDPOINT: "/api/submissions",
    BACKEND_HEALTH_ENDPOINT: "/api/health",
    SECRET_HEADER: "X-RepoSync-Secret",
    EXTENSION_VERSION: "2.0.0",
    STORAGE_KEYS: {
      SHARED_SECRET: "reposync_shared_secret",
      OFFLINE_QUEUE: "reposync_offline_queue",
      LAST_SYNC: "reposync_last_sync",
      LAST_ERROR: "reposync_last_error",
      BACKEND_STATUS: "reposync_backend_status"
    },
    RETRY: { MAX_ATTEMPTS: 5, BASE_DELAY_MS: 2000, MAX_DELAY_MS: 60000, TIMEOUT_MS: 8000 },
    ALARM_NAMES: { QUEUE_RETRY: "reposync-queue-retry", HEALTH_CHECK: "reposync-health-check" },
    PLATFORMS: {
      LEETCODE: "leetcode", GFG: "gfg", CODEFORCES: "codeforces", HACKERRANK: "hackerrank",
      CODECHEF: "codechef", ATCODER: "atcoder", INTERVIEWBIT: "interviewbit",
      CODINGNINJAS: "codingninjas", SPOJ: "spoj", HACKEREARTH: "hackerearth"
    },
    MESSAGE_TYPES: {
      SUBMISSION_DETECTED: "SUBMISSION_DETECTED", GET_STATUS: "GET_STATUS",
      TEST_BACKEND: "TEST_BACKEND", CLEAR_QUEUE: "CLEAR_QUEUE",
      RETRY_QUEUE: "RETRY_QUEUE", SAVE_SECRET: "SAVE_SECRET"
    },
    ERROR_CATEGORIES: {
      DETECTION: "DETECTION_ERROR", EXTRACTION: "EXTRACTION_ERROR", VALIDATION: "VALIDATION_ERROR",
      BACKEND: "BACKEND_ERROR", TIMEOUT: "TIMEOUT_ERROR", NETWORK: "NETWORK_ERROR",
      PERMISSION: "PERMISSION_ERROR", STORAGE: "STORAGE_ERROR"
    }
  };
  global.RepoSync = RepoSync;
})(typeof globalThis !== "undefined" ? globalThis : this);
