# RepoSync Extension - Troubleshooting

## Extension won't load / shows manifest errors
- Ensure `manifest_version` is 3 and Chrome is version 110+.
- Check `chrome://extensions` for the exact error line; content script file paths are case-sensitive.

## Detector never fires
- Open DevTools Console on the platform page and filter for `[RepoSync]`.
- Confirm you see `"<platform> detector initialized"` on page load. If not, the content script
  didn't match the URL - check `manifest.json` `matches` patterns.
- If initialized but never fires, the accept-selector may have changed; inspect the DOM and
  update the fallback selector list in that platform's `parser.js`.

## "Could not extract source code" errors
- The editor library on the page may not be Monaco/CodeMirror/textarea. Add a new extraction
  strategy in `content/common/extractor.js` following the existing pattern, and log with
  `Logger.stage(...)`.

## Backend shows "offline" in popup
- Confirm Spring Boot backend is running on `http://localhost:8085`.
- Confirm `host_permissions` includes `http://localhost:8085/*`.
- Check the shared secret matches exactly between popup and backend `application.yml`.

## Submissions stuck in queue
- Open the popup and click "Retry Queue" to force an immediate attempt.
- Check `chrome://extensions` -> RepoSync -> "service worker" console for background logs.

## Duplicate submissions being sent
- Detectors track `lastHandledSlug` in memory, resetting only on URL change. If duplicates
  still occur, backend deduplicates by `(platform, problemSlug, language)` via a unique DB
  constraint as a second line of defense.
