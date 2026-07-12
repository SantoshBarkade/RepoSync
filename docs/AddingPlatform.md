# Adding a New Platform to RepoSync

RepoSync's platform support follows a strict plugin pattern. Adding a platform requires ONLY
new files - never modify the sync engine, background module, or existing platforms.

## Steps

1. Create `content/<platform>/parser.js`
   - Implement `parseProblemTitle()`, `parseProblemSlug()`, `parseAcceptedStatus()` at minimum.
   - Attach to `RepoSync.<Platform>Parser` namespace, following the exact pattern used by
     `content/hackerrank/parser.js` or the generic template platforms (codechef, atcoder, etc.).

2. Create `content/<platform>/detector.js`
   - Use `Observer.watchDom(document.body, Utils.debounce(handle, 400))`.
   - Call `Extractor.extractSourceCode([...fallback textarea selectors])`.
   - Build payload with `Payload.buildPayload({...})`.
   - Validate with `Validator.validatePayload(payload)`.
   - Send via `chrome.runtime.sendMessage({ type: CONSTANTS.MESSAGE_TYPES.SUBMISSION_DETECTED, payload })`.
   - Reset `lastHandledSlug` on `Observer.watchUrlChanges(...)`.

3. Add the platform code to `common/constants.js` under `PLATFORMS`, and to
   `background/constants_ref.js` if referenced by the background module.

4. Register the new content script block in `manifest.json` under `content_scripts`, listing
   the exact same 9 shared files (constants -> ... -> extractor) plus the new platform's
   parser.js and detector.js, matched to the platform's real domain in both `matches` and
   `host_permissions`.

5. Add a QA section for the platform in `tests/MANUAL_QA_CHECKLIST.md`.

No backend changes are required if the platform code is already registered in the `platform`
database table (see `backend/src/main/resources/db/migration/V1__init.sql`).
