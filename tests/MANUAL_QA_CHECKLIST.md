# RepoSync Extension - Manual QA Checklist

## Installation
- [ ] Extension loads in chrome://extensions with no errors or warnings
- [ ] Extension loads in Edge without modification
- [ ] Extension loads in Brave without modification
- [ ] Icon appears correctly in toolbar at all sizes

## Popup
- [ ] Popup opens and shows current backend status
- [ ] Popup shows "missing" badge when no secret is saved
- [ ] Saving a secret updates the badge to "configured"
- [ ] "Test Backend" button reflects real backend state (try with backend on/off)
- [ ] Queue size updates after a failed submission
- [ ] "Retry Queue" clears queue when backend comes back online
- [ ] "Clear Queue" prompts confirmation and empties queue

## LeetCode
- [ ] Solve an Easy/Medium/Hard problem, verify Accepted triggers detection
- [ ] Verify correct language is extracted for Java, Python, C++, JavaScript
- [ ] Verify source code matches exactly what was submitted
- [ ] Verify no duplicate submission is sent when re-rendering occurs

## GeeksforGeeks / Codeforces / HackerRank
- [ ] Verify acceptance detection and metadata extraction for each

## CodeChef / AtCoder / InterviewBit / Coding Ninjas / SPOJ / HackerEarth
- [ ] Verify generic detector triggers on accepted verdict
- [ ] Verify slug/title extraction is reasonable even with minimal selectors

## Offline Queue
- [ ] Stop the backend, submit a solution, verify it queues instead of failing silently
- [ ] Restart backend, verify queued item auto-syncs within 15-30 seconds
- [ ] Verify notification appears for both immediate sync and queued-offline cases

## Security
- [ ] Confirm shared secret is never included in the outgoing payload body (only in header)
- [ ] Confirm DevTools Network tab shows secret only in request header, not URL or body
- [ ] Confirm no eval() or innerHTML with unsanitized content anywhere in source

## Console Logs
- [ ] Every detection stage logs a distinct message (detected -> extracted -> validated -> sent -> response)
- [ ] Errors are never silent - every failure path produces a console.error with category
