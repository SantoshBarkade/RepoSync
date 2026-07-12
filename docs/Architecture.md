# RepoSync Extension v2.0 - Architecture

## Pipeline
```
Browser
  -> Platform Content Script (detector.js)
  -> Submission Detector (Observer + parseAcceptedStatus)
  -> Submission Parser (platform-specific parser.js)
  -> Metadata Extractor (parser.js fields: title, slug, difficulty, url)
  -> Code Extractor (content/common/extractor.js - Monaco/CodeMirror/textarea)
  -> Payload Validator (common/validator.js)
  -> Payload Normalizer (common/payload.js)
  -> chrome.runtime.sendMessage -> Background Service Worker
  -> background/api.js -> POST http://localhost:8085/api/submissions
  -> Local Spring Boot Backend
```

## Folder responsibilities

| Folder | Responsibility |
|---|---|
| `background/` | Service worker: api.js, queue.js, storage.js, background.js, constants_ref.js. ES modules. |
| `common/` | Shared code used by ALL content scripts: constants, logger, utils, validator, payload builder. Classic scripts attached to `globalThis.RepoSync`. |
| `content/common/` | Reusable DOM observer, generic parsing helpers, universal code extractor. |
| `content/<platform>/` | One `parser.js` (DOM/URL parsing) + one `detector.js` (orchestration) per platform. |
| `popup/` | User-facing status dashboard and settings. |
| `icons/` | Extension icons at 16/32/48/128px. |

## Why content scripts use classic scripts, not ES modules
All content-script files attach to a single `globalThis.RepoSync` namespace and load in
manifest-declared order (constants -> logger -> utils -> validator -> payload -> observer ->
parser -> extractor -> platform parser -> platform detector). The background service worker
uses `"type": "module"` with proper `import`/`export` since MV3 service workers fully support it.

## Module communication rules
- Content scripts NEVER call `fetch()` directly. They only call `chrome.runtime.sendMessage`.
- Background NEVER touches the DOM, Git, or GitHub. It only relays HTTP to the local backend.
- Popup NEVER talks to the backend directly. It only messages the background service worker.

## Detection strategy (resilience to UI changes)
Every detector uses `Utils.firstMatch(selectors)` and `Utils.tryEach(strategies)` so that if
platform selectors change, the parser tries multiple fallbacks before giving up, logging which
strategy succeeded or failed via `Logger.stage()` / `Logger.error()`.

## Threading / async model
- `MutationObserver` callbacks are debounced (400ms) to avoid re-firing on every DOM tick.
- Background `chrome.alarms` drive queue retry (every 15s) and health checks (every 30s)
  independently of any open tab, so sync continues even with the popup closed.
