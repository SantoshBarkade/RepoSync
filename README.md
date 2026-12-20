# RepoSync

Save accepted coding submissions as files in a dedicated Git repository. A browser extension captures the solution and problem details, a local Spring Boot service stores them in SQLite and commits the files, and an optional JavaFX dashboard displays activity.

[Quick start](#quick-start) · [Test the extension](#test-the-extension) · [Architecture](docs/Architecture.md) · [Troubleshooting](docs/Troubleshooting.md)

## What happens after acceptance?

1. A site-specific detector looks for an accepted result. The extension reads the available source code, language and problem metadata.
2. The extension validates the payload and sends it to `POST /api/submissions` on localhost. Failed deliveries can stay in the extension queue for retry.
3. The backend checks the shared secret, persists the submission and handles Git synchronization. Remote pushes are optional.

The [manifest](extension/manifest.json) defines the active browser integrations. The source includes detectors for LeetCode, GeeksforGeeks, Codeforces, HackerRank, CodeChef, AtCoder, InterviewBit, Coding Ninjas, SPOJ and HackerEarth. Sites change their editors and verdict pages. Check each integration against the [manual QA checklist](tests/MANUAL_QA_CHECKLIST.md) before relying on it.

## Quick start

Use JDK 21, Git and a Chromium browser. The backend includes a Gradle wrapper. The following PowerShell example keeps pushes disabled and uses a fresh solution directory. Run it in a new terminal.

> **Before starting** — The checked-in configuration enables automatic pushes and contains example settings. Override them before starting the backend. The Git service stages the entire solution directory, so keep other work and credentials out of it.

```powershell
git clone https://github.com/SantoshBarkade/RepoSync.git
Set-Location RepoSync/backend
New-Item -ItemType Directory -Force "$HOME/.reposync" | Out-Null
$env:SERVER_ADDRESS = "127.0.0.1"
$env:REPOSYNC_SYNC_AUTOPUSH = "false"
$env:REPOSYNC_REPOSITORY_LOCALPATH = "$HOME/RepoSync-Demo-$([guid]::NewGuid())"
$env:REPOSYNC_REPOSITORY_REMOTEURL = "https://example.invalid/demo.git"
$env:REPOSYNC_EXTENSION_SHAREDSECRET = [guid]::NewGuid().ToString("N")
$env:LOGGING_LEVEL_ORG_HIBERNATE_ORM_JDBC_BIND = "OFF"
$env:REPOSYNC_EXTENSION_SHAREDSECRET
.\gradlew.bat bootRun
```

Copy the generated secret privately for the extension. Keep this terminal running. The demo directory and secret change if you run the entire block again. The SQLite database in `~/.reposync` persists across runs.

### Connect the extension

1. Open [the health endpoint](http://localhost:8085/api/health) in a second window. Look for `"status":"UP"`. This checks the service only.
2. Open `chrome://extensions` or `edge://extensions`, enable Developer mode, choose **Load unpacked** and select the cloned `RepoSync/extension` directory.
3. In the RepoSync popup, paste the generated value into **Shared Secret**, click **Save Secret**, then **Test Backend**.
4. Submit a practice solution you are allowed to store. Check the popup queue and inspect the new solution directory for the file and Git commit. If the queue grows, check the backend logs before retrying.

### Enable remote sync deliberately

Use a separate empty remote you control. Set `REPOSYNC_REPOSITORY_REMOTEURL` before the first commit in a fresh solution directory. For an existing Git repository, verify its origin with `git remote -v` first. Changing the configuration does not replace an existing origin. Supply `REPOSYNC_GITHUB_TOKEN` privately with access limited to that repository and set `REPOSYNC_SYNC_AUTOPUSH=true` before restarting the service.

Keep the backend on loopback. Source code can be stored in the extension queue, SQLite, Git history and the configured remote. Never commit credentials or include secrets in bug reports. Respect contest rules and publication restrictions.

## Test the extension

From the repository root with Node.js 22 or newer, run the following without installing npm dependencies.

```sh
node --test
```

These checks cover validation and isolated examples for parsing, payloads, queue behavior and backend communication. They do not exercise live websites, the Java service or a remote Git push.

## Contribute

For a detection bug, include the platform, browser version, language, expected verdict and observed queue state in a [new issue](https://github.com/SantoshBarkade/RepoSync/issues/new). Remove private code and account details. For a new integration, follow [Adding a platform](docs/AddingPlatform.md), include a small reproducible case and record which browser flows you tested.

| Component | Entry point |
| --- | --- |
| Browser extension | [Manifest](extension/manifest.json) and [service worker](extension/background/background.js) |
| Local API and sync | [Backend source](backend/src/main/java/com/reposync) |
| Optional dashboard | [JavaFX source](desktop/src/main/java/com/reposync/desktop) |
