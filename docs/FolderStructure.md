# RepoSync Extension - Folder Structure

```
extension/
  manifest.json

  background/
    background.js       - message router, alarms, notifications
    api.js               - fetch wrapper, timeout, backend health check
    queue.js             - offline queue enqueue/process/retry/backoff
    storage.js           - chrome.storage.local wrapper (single source of truth)
    constants_ref.js      - ES-module copy of shared constants for background context

  common/
    constants.js         - all shared constants (classic script, globalThis.RepoSync)
    logger.js             - structured console logging with stage/info/warn/error
    utils.js              - slugify, debounce, firstMatch, tryEach, retryDelay
    validator.js          - required-field payload validation
    payload.js            - canonical payload builder

  content/
    common/
      observer.js         - MutationObserver + URL-change watcher wrappers
      parser.js            - generic difficulty/language/slug parsing helpers
      extractor.js         - Monaco/CodeMirror/textarea source code extraction

    leetcode/ gfg/ codeforces/ hackerrank/
    codechef/ atcoder/ interviewbit/ codingninjas/ spoj/ hackerearth/
      parser.js    - platform-specific DOM/URL parsing
      detector.js  - orchestration: observe -> detect -> extract -> validate -> send

  popup/
    popup.html  popup.css  popup.js  - status dashboard + settings

  icons/
    icon16.png  icon32.png  icon48.png  icon128.png

tests/
  validator.test.js
  payload.test.js
  parser.test.js
  backend_communication.test.js
  queue.test.js
  MANUAL_QA_CHECKLIST.md

docs/
  Architecture.md
  AddingPlatform.md
  Troubleshooting.md
  FolderStructure.md
```
