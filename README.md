# RepoSync Browser Extension v2.0 (Production Rewrite)

Manifest V3 extension that detects accepted submissions across 10 coding platforms and syncs
normalized metadata + source code to a local RepoSync backend. Ground-up rewrite with a fully
modular architecture - no monolithic files.

## What this extension does
- Detects accepted submissions (LeetCode, GFG, Codeforces, HackerRank, CodeChef, AtCoder,
  InterviewBit, Coding Ninjas/Code360, SPOJ, HackerEarth)
- Extracts problem metadata + source code (Monaco / CodeMirror / textarea support)
- Validates and normalizes into one canonical payload shape
- Sends to `http://localhost:8085/api/submissions` with the secret in a header, never in the body
- Queues offline and retries automatically with exponential backoff
- Shows live status, queue size, and controls via the popup

## What this extension NEVER does
No Git operations. No GitHub API calls. No database writes. No README generation.
All of that lives in the Spring Boot backend.

## Install (Chrome / Edge / Brave)
1. Go to `chrome://extensions` (or `edge://extensions`, `brave://extensions`)
2. Enable Developer Mode
3. Click "Load unpacked" -> select the `extension/` folder
4. Click the RepoSync icon -> enter the shared secret matching your backend's `application.yml`

## Folder structure
```
extension/
  manifest.json
  background/        - service worker: api.js, queue.js, storage.js, background.js
  common/             - constants, logger, utils, validator, payload (shared by content scripts)
  content/common/     - observer, parser, extractor (shared DOM helpers)
  content/<platform>/ - parser.js + detector.js per platform
  popup/              - popup.html, popup.css, popup.js
  icons/
tests/                - unit tests + manual QA checklist
docs/                 - architecture, adding platforms, troubleshooting, detection flow
```

## Testing
Run the Node-based unit tests (no browser needed):
```
node tests/validator.test.js
node tests/payload.test.js
node tests/backend_communication.test.js
```
See `tests/MANUAL_QA_CHECKLIST.md` for the full manual QA pass across all platforms.

## Documentation
- `docs/ARCHITECTURE.md` - full pipeline and module boundaries
- `docs/HOW_DETECTION_WORKS.md` - step-by-step detection flow
- `docs/ADDING_A_NEW_PLATFORM.md` - plugin pattern for new platforms
- `docs/TROUBLESHOOTING.md` - common issues and fixes

## Security
- Shared secret sent only via `X-RepoSync-Secret` header, never in payload body or URL
- Minimum permissions: `storage`, `alarms`, `notifications` only
- `host_permissions` scoped exactly to supported platforms + localhost backend
- No `eval()`, no dynamic code execution, no innerHTML with unsanitized content
