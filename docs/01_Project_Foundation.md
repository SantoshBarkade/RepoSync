# RepoSync

## Project Foundation, Requirements, Architecture & Planning

---

**Document:** `docs/01_Project_Foundation.md`
**Version:** 1.1.0
**Status:** Approved — Architecture Frozen
**Authors:** RepoSync Engineering Team
**Date:** 2026-07-12

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Vision](#2-vision)
3. [Problem Statement](#3-problem-statement)
4. [Goals](#4-goals)
5. [Scope](#5-scope)
6. [Target Users & Personas](#6-target-users--personas)
7. [Functional Requirements](#7-functional-requirements)
8. [Non-Functional Requirements](#8-non-functional-requirements)
9. [Technology Stack](#9-technology-stack)
10. [Repository Structure](#10-repository-structure)
11. [Development Principles](#11-development-principles)
12. [Coding Standards & Quality Rules](#12-coding-standards--quality-rules)
13. [UI/UX Principles](#13-uiux-principles)
14. [Security Principles](#14-security-principles)
15. [Risks & Assumptions](#15-risks--assumptions)
16. [Success Criteria](#16-success-criteria)
17. [Glossary](#17-glossary)
18. [Revision History](#18-revision-history)
19. [End-to-End Data Flow](#19-end-to-end-data-flow)
20. [Module Communication Rules](#20-module-communication-rules)
21. [Threading & Background Processing](#21-threading--background-processing)
22. [Error Classification & Handling](#22-error-classification--handling)
23. [Architecture Governance](#23-architecture-governance)
24. [Scalability Principles](#24-scalability-principles)
25. [Extension Responsibilities](#25-extension-responsibilities)
26. [Backend Responsibilities](#26-backend-responsibilities)
27. [Desktop Responsibilities](#27-desktop-responsibilities)
28. [Maintainability Goals](#28-maintainability-goals)

---

## 1. Executive Summary

RepoSync is a production-quality, open-source desktop application that bridges the gap between online competitive programming platforms and a developer's GitHub repository. By combining a lightweight browser extension with a local Java desktop application, RepoSync automatically detects accepted coding submissions, organizes them into a consistent repository structure, and pushes them to GitHub — all without requiring any manual intervention from the user.

The application targets students, competitive programmers, software engineers, and interview preparation candidates who solve problems on platforms such as LeetCode, GeeksforGeeks, HackerRank, Codeforces, and others, and who want to maintain a clean, organized, and always-up-to-date GitHub portfolio of their solutions.

RepoSync is designed to be:

- **Reliable** — it retries failed operations and never silently drops data.
- **Private** — all data stays local; only solutions the user authorises are pushed to GitHub.
- **Extensible** — adding support for a new coding platform requires implementing a single, well-defined interface.
- **Maintainable** — the codebase follows Clean Architecture, SOLID principles, and is fully tested.
- **Cross-platform** — it runs on Windows, macOS, and Linux.

This document establishes the complete project foundation: vision, requirements, technology choices, architecture guidelines, coding standards, and risks. No implementation code is included or implied here.

---

## 2. Vision

> **"Solve once. Sync automatically. Showcase effortlessly."**

RepoSync envisions a world where competitive programmers spend zero time on administrative bookkeeping. Every accepted solution — regardless of platform — is instantly captured, organized, and committed to GitHub with a meaningful commit message, a well-structured README, and accurate statistics. The developer's GitHub repository becomes a living, auto-updating portfolio that faithfully reflects their growth and achievement over time.

RepoSync will eventually become the de-facto standard tool for maintaining competitive programming repositories, trusted by thousands of open-source users worldwide.

---

## 3. Problem Statement

### 3.1 Background

Competitive programmers and software engineering interview candidates regularly solve problems across a wide variety of online platforms. These platforms include, but are not limited to:

| Platform | Primary Focus |
|---|---|
| LeetCode | Interview preparation, DSA |
| GeeksforGeeks | DSA, System Design |
| HackerRank | Multi-domain challenges |
| Coding Ninjas / Code360 | Interview preparation |
| Naukri Code360 | Interview preparation |
| Codeforces | Competitive programming |
| AtCoder | Competitive programming |
| InterviewBit | Interview preparation |
| CodeChef | Competitive programming |
| HackerEarth | Competitive programming |
| SPOJ | Classic algorithmic challenges |
| TopCoder | Advanced competitive programming |

### 3.2 Core Pain Points

**Manual Effort Is High**
After solving a problem, the developer must copy their solution, switch to a text editor, create the correct directory, name the file correctly, write a commit message, and push to GitHub. This workflow is repeated hundreds of times and is entirely mechanical.

**Consistency Is Impossible to Maintain Manually**
Different sessions, different moods, and different time pressures lead to inconsistent folder names, file names, commit messages, and README formats. The repository becomes messy and unmaintainable.

**Solutions Are Frequently Lost**
Platforms do not permanently guarantee solution availability. Page redesigns, account issues, or simple browsing-away can cause a hard-earned solution to be lost.

**Statistics and README Become Stale**
Manually updating a README with problem counts, difficulty distributions, and platform breakdowns is so tedious that most developers stop doing it after a few weeks.

**No Cross-Platform Aggregation**
There is no single tool that aggregates solutions from all major platforms into one normalized, consistent repository structure.

### 3.3 Current Alternatives and Their Shortcomings

- **Manual copy-paste workflows** — error-prone, time-consuming, unsustainable.
- **Platform-specific scripts** — fragile (break on DOM changes), single-platform, require technical setup.
- **Browser bookmarks** — capture URLs only, not solutions.
- **Existing LeetCode-specific sync tools** — support only one platform, limited feature sets, often unmaintained.

### 3.4 Opportunity

RepoSync addresses this problem holistically by:

1. Detecting accepted submissions across all supported platforms through a browser extension.
2. Routing submission data to a local backend running on the user's machine.
3. Organizing, committing, and pushing solutions to GitHub automatically.
4. Providing a desktop dashboard for configuration, monitoring, and history.

---

## 4. Goals

### 4.1 Primary Goals

| ID | Goal | Description |
|---|---|---|
| G-01 | Automatic Detection | Detect accepted submissions across all supported platforms without user action. |
| G-02 | GitHub Synchronization | Commit and push solutions to the user's chosen GitHub repository reliably. |
| G-03 | Consistent Organization | Organize solutions into a predictable, clean folder and file structure. |
| G-04 | Repository Maintenance | Auto-generate and update README files and statistics. |
| G-05 | Desktop Dashboard | Provide a polished, intuitive desktop UI for configuration and monitoring. |
| G-06 | Multi-Platform Support | Support all twelve listed coding platforms with a uniform extension interface. |
| G-07 | Offline Resilience | Queue operations when offline and process them when connectivity returns. |
| G-08 | Ease of Use | Require minimal technical knowledge to install and operate. |
| G-09 | Extensibility | Allow new platform support to be added by implementing a single interface. |
| G-10 | Professional Codebase | Follow modern Java, Clean Architecture, and open-source contribution standards. |

### 4.2 Non-Goals

The following are explicitly **out of scope** for RepoSync:

- AI code explanation or code review.
- Flashcard or spaced-repetition study tools.
- Resume or portfolio generation beyond a structured README.
- Social features, leaderboards, or peer comparison.
- Cloud hosting or SaaS backend.
- Automated code submission to platforms.
- Problem recommendation engines.
- IDE plugins.

---

## 5. Scope

### 5.1 In-Scope Components

| Component | Description |
|---|---|
| Browser Extension | Manifest V3 extension that intercepts accepted submissions on supported platforms. |
| Desktop Application | JavaFX-based dashboard for configuration, monitoring, and history. |
| Local Backend | Spring Boot application that handles business logic, database, Git, and GitHub operations. |
| Git Integration | Local git operations (commit, push, pull) using JGit. |
| GitHub API Integration | Creating repositories, checking status, managing remote via GitHub REST API. |
| Local Database | SQLite database for storing settings, submissions, history, and queue. |
| Synchronization Queue | Persistent queue that retries failed operations with exponential backoff. |
| README Generation | Automatic creation and update of problem-level and repository-level README files. |
| Statistics Engine | Computation and persistence of statistics: problem counts, difficulty, platform, language. |
| Activity History | Persistent log of all sync events, errors, and user actions visible in the dashboard. |
| Settings Manager | Secure storage and retrieval of application configuration including GitHub tokens. |
| Logging | Structured application logging with configurable log levels and file rotation. |
| Installer | Platform-specific installers for Windows, macOS, and Linux. |

### 5.2 Supported Coding Platforms (v1.0)

LeetCode, GeeksforGeeks, HackerRank, Coding Ninjas, Naukri Code360, Codeforces, AtCoder, InterviewBit, CodeChef, HackerEarth, SPOJ, TopCoder.

### 5.3 Supported Languages

The application must store solutions in any language accepted by the supported platforms. Language detection must be automatic. File extensions must be mapped correctly from the platform's language label to the appropriate file extension (e.g., `Python3` → `.py`, `C++17` → `.cpp`).

---

## 6. Target Users & Personas

### Persona 1 — The DSA Student (Arjun, 20)

**Background:** Second-year computer science student learning data structures and algorithms for the first time. Solving 2–3 LeetCode problems per day as part of a structured study plan.

**Goals:**
- Build a GitHub portfolio to show to recruiters.
- Track their progress over time.
- Never lose a solution they worked hard to understand.

**Pain Points:**
- Doesn't know Git well enough to maintain a consistent repository manually.
- Often forgets to push solutions after long study sessions.
- README is always outdated and embarrassing to share.

**How RepoSync Helps:**
- Automatically captures every accepted solution without Git knowledge.
- Keeps README and stats current at all times.
- Provides a clean, organized repository suitable for sharing with recruiters.

---

### Persona 2 — The Competitive Programmer (Priya, 23)

**Background:** Active competitive programmer participating in Codeforces rounds, AtCoder contests, and CodeChef long challenges. Solves 10–15 problems per week across multiple platforms.

**Goals:**
- Maintain one unified repository for all platform solutions.
- Organize solutions by contest, difficulty, and topic.
- Never spend time on repository maintenance.

**Pain Points:**
- Switching between platforms means inconsistent commit habits.
- Some platforms (SPOJ, TopCoder) don't have native export features.
- Multi-platform organization requires custom scripting that breaks often.

**How RepoSync Helps:**
- Monitors all twelve platforms through a single browser extension.
- Applies a consistent folder structure across all platforms.
- Handles all Git operations automatically in the background.

---

### Persona 3 — The Interview Candidate (Ravi, 27)

**Background:** Software engineer at a mid-size company preparing for FAANG-level interviews. Solving 5–7 LeetCode and InterviewBit problems per week over 3–4 months.

**Goals:**
- Demonstrate consistent practice to future employers.
- Organize solutions by topic (Trees, Graphs, DP) for revision.
- Track which problems have been solved.

**Pain Points:**
- Too busy to maintain a repository manually alongside a full-time job.
- Forgets to push solutions, then loses track of what has been done.
- Inconsistent commit messages make history unreadable.

**How RepoSync Helps:**
- Fully automatic sync means zero manual effort during a busy schedule.
- Consistent file and folder naming makes revision easy.
- Structured commit messages provide a readable activity history.

---

### Persona 4 — The Open-Source Contributor (Sarah, 25)

**Background:** Software engineer and open-source enthusiast who values clean codebases and wants to contribute to tools used by the community.

**Goals:**
- Use a well-architected, well-documented open-source tool.
- Contribute platform support or features to the project.
- Trust the tool to handle their own solutions reliably.

**Pain Points:**
- Existing tools are poorly documented and not contributor-friendly.
- Extension APIs are often undocumented, making contribution hard.
- No clear plugin or extension interface for adding platforms.

**How RepoSync Helps:**
- Clean Architecture and well-documented interfaces make contribution straightforward.
- A dedicated `CONTRIBUTING.md` and clearly defined platform adapter interface lower the barrier to adding new platforms.
- Comprehensive test coverage gives contributors confidence.

---

### Persona 5 — The Hiring Manager / Recruiter (Meera, 35)

**Background:** Technical recruiter evaluating candidates' GitHub profiles as part of the hiring pipeline.

**Goals:**
- Quickly assess a candidate's volume and consistency of practice.
- Understand which platforms and difficulty levels the candidate focuses on.
- See organized, readable code rather than a disorganized dump of files.

**Pain Points:**
- Most candidates' solution repositories are unorganized or empty.
- Hard to tell frequency and consistency of practice.
- Mixed file naming conventions make browsing difficult.

**How RepoSync Helps (indirectly):**
- RepoSync users present a well-organized, consistently updated repository.
- Auto-generated README provides an at-a-glance summary of stats and topics.
- Meaningful commit messages show a clear, dated history of activity.

---

## 7. Functional Requirements

### 7.1 Requirement Format

Each requirement is documented with:
- **ID** — Unique identifier.
- **Title** — Short name.
- **Description** — Detailed explanation.
- **Priority** — High / Medium / Low.
- **Dependencies** — Other requirements this depends on.
- **Acceptance Criteria** — Measurable conditions for completeness.

---

### 7.2 User Onboarding

| ID | FR-001 |
|---|---|
| **Title** | Application First-Launch Wizard |
| **Description** | On first launch, the desktop application must present a step-by-step onboarding wizard that guides the user through: (1) GitHub token entry and validation, (2) repository selection or creation, (3) extension installation confirmation, (4) platform enablement. |
| **Priority** | High |
| **Dependencies** | FR-002, FR-003, FR-010 |
| **Acceptance Criteria** | A new user can complete onboarding in under 5 minutes. All steps are validated before proceeding. Incomplete onboarding prevents the application from starting sync. The wizard is skipped on subsequent launches. |

| ID | FR-002 |
|---|---|
| **Title** | GitHub Personal Access Token Entry |
| **Description** | The user must be able to enter a GitHub Personal Access Token (PAT) through the UI. The application must validate the token against the GitHub API before saving. |
| **Priority** | High |
| **Dependencies** | None |
| **Acceptance Criteria** | Invalid tokens produce a clear, descriptive error. Valid tokens are stored securely (encrypted at rest). Token permissions are checked; a warning is shown if required scopes (`repo`) are missing. |

| ID | FR-003 |
|---|---|
| **Title** | GitHub Repository Selection |
| **Description** | After token validation, the user must be presented with a list of their existing GitHub repositories. The user may select an existing repository or create a new one from within the application. |
| **Priority** | High |
| **Dependencies** | FR-002 |
| **Acceptance Criteria** | Repository list loads within 5 seconds. New repository creation includes name, visibility (public/private), and description fields. Selected repository is validated to be accessible with the provided token. |

---

### 7.3 Platform Management

| ID | FR-010 |
|---|---|
| **Title** | Platform Enable/Disable |
| **Description** | The user must be able to enable or disable syncing for each supported coding platform independently through the desktop Settings panel. |
| **Priority** | High |
| **Dependencies** | None |
| **Acceptance Criteria** | Changes take effect immediately. Disabling a platform stops future syncs for that platform but does not delete existing synced solutions. State is persisted across application restarts. |

| ID | FR-011 |
|---|---|
| **Title** | Platform Configuration Per Platform |
| **Description** | For each platform, the user must be able to configure: custom subfolder name, whether to include the problem statement as a comment, language filter. |
| **Priority** | Medium |
| **Dependencies** | FR-010 |
| **Acceptance Criteria** | Configuration is platform-specific and does not affect other platforms. Defaults are applied automatically for new installations. |

---

### 7.4 Submission Detection

| ID | FR-020 |
|---|---|
| **Title** | Browser Extension Submission Interception |
| **Description** | The browser extension must detect when the user's submission is accepted on a supported platform. Detection must occur without user action (automatically, on page events). |
| **Priority** | High |
| **Dependencies** | None |
| **Acceptance Criteria** | Detection occurs within 3 seconds of the accepted verdict appearing on the page. Non-accepted submissions (Wrong Answer, TLE, etc.) are ignored. Detection works in Chrome and Firefox. |

| ID | FR-021 |
|---|---|
| **Title** | Submission Data Extraction |
| **Description** | Upon detecting an accepted submission, the extension must extract: platform name, problem ID, problem title, problem URL, solution code, programming language, difficulty (if available), tags/topics (if available), submission timestamp, and submission ID. |
| **Priority** | High |
| **Dependencies** | FR-020 |
| **Acceptance Criteria** | All mandatory fields (platform, problem ID, title, code, language, timestamp) are always populated. Optional fields (difficulty, tags) are populated when available and left null otherwise. Extracted data is accurate and matches what is shown on screen. |

| ID | FR-022 |
|---|---|
| **Title** | Extension-to-Backend Communication |
| **Description** | The browser extension must transmit extracted submission data to the local backend over a local HTTP connection (localhost). Communication must be authenticated with a per-session shared secret to prevent other local processes from injecting data. |
| **Priority** | High |
| **Dependencies** | FR-021 |
| **Acceptance Criteria** | Data arrives at the backend within 2 seconds of extraction. Authentication fails gracefully if the backend is not running. The extension shows a notification if the backend cannot be reached and retries automatically. |

| ID | FR-023 |
|---|---|
| **Title** | Duplicate Detection |
| **Description** | The backend must detect and ignore duplicate submissions (same platform + problem ID + language combination already synced). |
| **Priority** | High |
| **Dependencies** | FR-022 |
| **Acceptance Criteria** | Re-submitting an already-synced problem does not create a duplicate file or commit. The duplicate is logged. The user is not notified unless they request history. |

---

### 7.5 Synchronization

| ID | FR-030 |
|---|---|
| **Title** | Synchronization Queue |
| **Description** | All incoming submissions must be placed into a persistent synchronization queue before processing. The queue must survive application restarts. |
| **Priority** | High |
| **Dependencies** | FR-022 |
| **Acceptance Criteria** | Submissions received while the application is processing are never dropped. Queue is persisted in the local database. On startup, pending queue items are processed automatically. |

| ID | FR-031 |
|---|---|
| **Title** | File Organization |
| **Description** | Synced solutions must be organized according to the following folder structure: `{platform}/{difficulty}/{problem-id}-{problem-slug}/{language}/solution.{ext}`. All path components must be sanitized for filesystem safety. |
| **Priority** | High |
| **Dependencies** | FR-030 |
| **Acceptance Criteria** | All generated paths are valid on Windows, macOS, and Linux. Special characters in problem titles are sanitized. Difficulty is used when available; `Unknown` is used otherwise. |

| ID | FR-032 |
|---|---|
| **Title** | Git Commit |
| **Description** | Each synced solution must result in a git commit with a standardized commit message in the format: `[Platform] Add {Problem Title} — {Difficulty} — {Language}`. |
| **Priority** | High |
| **Dependencies** | FR-031 |
| **Acceptance Criteria** | Every commit contains exactly one solution unless bulk sync is triggered. Commit messages follow the defined format without truncation for reasonable title lengths (up to 100 characters). Commits are attributed to the user's GitHub identity. |

| ID | FR-033 |
|---|---|
| **Title** | GitHub Push |
| **Description** | After committing, the application must push the commit to the remote GitHub repository automatically. |
| **Priority** | High |
| **Dependencies** | FR-032 |
| **Acceptance Criteria** | Push succeeds within 15 seconds on a standard broadband connection. Push failures are retried with exponential backoff (max 5 retries). After max retries, the item remains in the queue with a `FAILED` status and the user is notified. |

| ID | FR-034 |
|---|---|
| **Title** | Offline Queue and Retry |
| **Description** | When the application detects no internet connectivity, incoming submissions must be accepted and queued. When connectivity is restored, the queue must be processed automatically. |
| **Priority** | High |
| **Dependencies** | FR-030 |
| **Acceptance Criteria** | No submission is lost during an offline period. Connectivity detection occurs within 30 seconds of change. Queue processing begins within 10 seconds of connectivity restoration. |

| ID | FR-035 |
|---|---|
| **Title** | Conflict Resolution |
| **Description** | If a push fails due to a remote conflict (diverged history), the application must pull with rebase, resolve straightforward conflicts automatically (non-overlapping files), and retry the push. If automatic resolution fails, the user must be notified with clear instructions. |
| **Priority** | Medium |
| **Dependencies** | FR-033 |
| **Acceptance Criteria** | Non-overlapping file conflicts are resolved automatically. Conflicted items are marked `CONFLICT` in the queue and surfaced in the dashboard. User instructions are actionable and specific. |

---

### 7.6 README Generation

| ID | FR-040 |
|---|---|
| **Title** | Repository-Level README |
| **Description** | The application must generate and maintain a root `README.md` in the synced repository. The README must include: project description, total problem count, per-platform breakdown, per-difficulty breakdown, per-language breakdown, a table of recent solutions (last 10), and a timestamp of the last update. |
| **Priority** | High |
| **Dependencies** | FR-032 |
| **Acceptance Criteria** | README is updated on every successful sync. Statistics are accurate and reflect the current database state. README renders correctly on GitHub. |

| ID | FR-041 |
|---|---|
| **Title** | Problem-Level README |
| **Description** | Each problem directory must contain a `README.md` with: problem title, platform, difficulty, tags, problem URL, and solution notes (if provided by the user). |
| **Priority** | Medium |
| **Dependencies** | FR-031 |
| **Acceptance Criteria** | Problem README is created on first sync. It is not overwritten on subsequent syncs unless the user explicitly updates notes. |

---

### 7.7 Dashboard

| ID | FR-050 |
|---|---|
| **Title** | Dashboard Home Screen |
| **Description** | The desktop application must display a home dashboard showing: current sync status, number of problems synced today / this week / total, recent activity feed, and queue status. |
| **Priority** | High |
| **Dependencies** | FR-030 |
| **Acceptance Criteria** | Dashboard loads within 2 seconds on application start. Statistics are accurate and updated in real-time as syncs occur. |

| ID | FR-051 |
|---|---|
| **Title** | Activity History |
| **Description** | The dashboard must include a searchable, filterable activity history log showing all past sync events, errors, and user actions. |
| **Priority** | High |
| **Dependencies** | FR-050 |
| **Acceptance Criteria** | History is paginated (50 items per page). Filter by platform, status (success, failed, pending), and date range. Each entry shows timestamp, platform, problem title, status, and error message (if applicable). |

| ID | FR-052 |
|---|---|
| **Title** | Sync Queue View |
| **Description** | The dashboard must display the current synchronization queue with status for each item (pending, in-progress, failed, succeeded). The user must be able to manually retry failed items or remove items from the queue. |
| **Priority** | High |
| **Dependencies** | FR-030 |
| **Acceptance Criteria** | Queue updates in real-time. Retry and remove actions have confirmation dialogs. Bulk retry of all failed items is supported. |

| ID | FR-053 |
|---|---|
| **Title** | Statistics Screen |
| **Description** | A dedicated statistics screen must show: total problems by platform (bar chart), problems by difficulty (pie/donut chart), problems by language (bar chart), and a calendar heatmap of daily activity. |
| **Priority** | Medium |
| **Dependencies** | FR-050 |
| **Acceptance Criteria** | Charts render correctly with up to 5,000 data points. Charts are interactive (hover for detail). Data reflects the current database state. |

---

### 7.8 Settings

| ID | FR-060 |
|---|---|
| **Title** | Settings Screen |
| **Description** | A settings screen must allow configuration of: GitHub token, target repository, per-platform settings, sync frequency, notification preferences, dark/light mode, log level. |
| **Priority** | High |
| **Dependencies** | FR-002, FR-003, FR-010 |
| **Acceptance Criteria** | Settings are saved immediately on change. Settings are validated before saving. Invalid values show inline error messages. Settings persist across restarts. |

| ID | FR-061 |
|---|---|
| **Title** | Token Rotation |
| **Description** | The user must be able to update their GitHub token at any time without losing historical data. |
| **Priority** | Medium |
| **Dependencies** | FR-002 |
| **Acceptance Criteria** | New token is validated before the old one is replaced. A success confirmation is shown. Sync continues without interruption after token update. |

---

### 7.9 Logging and Diagnostics

| ID | FR-070 |
|---|---|
| **Title** | Application Logging |
| **Description** | The application must produce structured logs to a file in the user's application data directory. Logs must be rotated daily, with a maximum retention of 30 days. |
| **Priority** | High |
| **Dependencies** | None |
| **Acceptance Criteria** | Logs are written in a structured format (JSON or structured text). Sensitive data (tokens, secrets) is never written to logs. Log files are accessible from the Settings > Diagnostics screen. |

| ID | FR-071 |
|---|---|
| **Title** | Export Diagnostic Bundle |
| **Description** | From the settings screen, the user must be able to export a diagnostic bundle (sanitized logs + configuration snapshot) for support purposes. |
| **Priority** | Low |
| **Dependencies** | FR-070 |
| **Acceptance Criteria** | Bundle is a ZIP file saved to the user's chosen location. All tokens and secrets are redacted from the bundle before export. Bundle includes application version and OS information. |

---

## 8. Non-Functional Requirements

### 8.1 Performance

| ID | NFR-P01 |
|---|---|
| **Requirement** | Application startup must complete and display the dashboard within **3 seconds** on a modern machine (8GB RAM, SSD). |
| **Acceptance Criteria** | Measured from process launch to first interactive frame. Validated on Windows 11, macOS 14, and Ubuntu 22.04. |

| ID | NFR-P02 |
|---|---|
| **Requirement** | End-to-end sync latency (detection to GitHub push confirmed) must be **under 20 seconds** on a 10 Mbps connection with no queue backlog. |
| **Acceptance Criteria** | Measured by automated integration test over a simulated network. 95th percentile must meet the threshold. |

| ID | NFR-P03 |
|---|---|
| **Requirement** | The application must consume **less than 200MB RAM** during idle operation. |
| **Acceptance Criteria** | Measured via JVM heap monitor after 60 minutes of idle operation. |

| ID | NFR-P04 |
|---|---|
| **Requirement** | Database queries must complete within **100ms** for any query on a database of up to 10,000 solution records. |
| **Acceptance Criteria** | Slow queries logged as warnings. Integration tests assert query times. |

---

### 8.2 Scalability

| ID | NFR-S01 |
|---|---|
| **Requirement** | The synchronization queue must handle **1,000 pending items** without degradation. |
| **Acceptance Criteria** | Load test with 1,000 items shows no memory leaks, no dropped items, and acceptable throughput. |

| ID | NFR-S02 |
|---|---|
| **Requirement** | The application must support **up to 12 concurrent platform monitors** (one per supported platform) without performance regression. |
| **Acceptance Criteria** | All 12 platform detectors active simultaneously; CPU usage remains below 5% at idle. |

---

### 8.3 Reliability

| ID | NFR-R01 |
|---|---|
| **Requirement** | The application must **never lose a submission** that was successfully received by the local backend, even if the application crashes before the GitHub push completes. |
| **Acceptance Criteria** | Queue is persisted in the database before any processing begins. Crash recovery test: kill the process during push; on restart, the item is found in the queue and retried. |

| ID | NFR-R02 |
|---|---|
| **Requirement** | Failed syncs must be retried with **exponential backoff**: 10s, 30s, 2m, 5m, 15m — maximum 5 retries before marking as FAILED and alerting the user. |
| **Acceptance Criteria** | Retry behaviour verified by unit and integration tests with a mock GitHub API. |

| ID | NFR-R03 |
|---|---|
| **Requirement** | The application must recover automatically from transient errors (network timeout, GitHub API 5xx) without user intervention. |
| **Acceptance Criteria** | Mock server simulating 503 responses; application retries and eventually succeeds after server mock is restored. |

---

### 8.4 Availability

| ID | NFR-A01 |
|---|---|
| **Requirement** | The local backend service must start automatically with the desktop application and be available within **5 seconds** of application launch. |
| **Acceptance Criteria** | Health-check endpoint responds within 5s of application startup. |

---

### 8.5 Maintainability

| ID | NFR-M01 |
|---|---|
| **Requirement** | Unit test coverage must be **>= 80%** across the backend module measured by JaCoCo. |
| **Acceptance Criteria** | CI pipeline fails if coverage drops below threshold. |

| ID | NFR-M02 |
|---|---|
| **Requirement** | Adding support for a new coding platform must require changes to **only one module** and must not require changes to the core sync engine. |
| **Acceptance Criteria** | Demonstrated by adding a mock thirteenth platform with changes confined to the `platform-adapters` package and extension content scripts only. |

---

### 8.6 Security

| ID | NFR-SEC01 |
|---|---|
| **Requirement** | GitHub tokens must be stored **encrypted at rest** using platform-native secure storage (Windows Credential Manager, macOS Keychain, Linux Secret Service). |
| **Acceptance Criteria** | Token is not present in plaintext in the database, file system, or application logs. |

| ID | NFR-SEC02 |
|---|---|
| **Requirement** | Local HTTP communication between the extension and backend must be **authenticated** with a per-session shared secret. |
| **Acceptance Criteria** | Requests without a valid secret are rejected with HTTP 401. Secret is regenerated on each application start. |

| ID | NFR-SEC03 |
|---|---|
| **Requirement** | All outbound HTTPS connections must **validate TLS certificates**. |
| **Acceptance Criteria** | TLS validation is not disabled in any production code path. |

---

### 8.7 Portability

| ID | NFR-PORT01 |
|---|---|
| **Requirement** | The desktop application and backend must run on **Windows 10+, macOS 12+, and Ubuntu 22.04+** without code changes. |
| **Acceptance Criteria** | CI matrix covers all three OS targets. Installation tested on clean VMs. |

---

### 8.8 Usability

| ID | NFR-UX01 |
|---|---|
| **Requirement** | A non-technical user familiar with GitHub must be able to complete onboarding and perform their first sync within **10 minutes** without reading documentation. |
| **Acceptance Criteria** | Usability test with 3 non-technical participants. All complete onboarding within 10 minutes unassisted. |

| ID | NFR-UX02 |
|---|---|
| **Requirement** | All error messages must be written in plain language with a suggested corrective action. |
| **Acceptance Criteria** | Error copy reviewed and approved before v1.0 release. No raw stack traces visible to the user. |

---

### 8.9 Accessibility

| ID | NFR-ACC01 |
|---|---|
| **Requirement** | The desktop UI must be fully navigable via keyboard (Tab, Enter, Arrow keys). |
| **Acceptance Criteria** | All interactive controls reachable by keyboard. Focus indicators visible. |

| ID | NFR-ACC02 |
|---|---|
| **Requirement** | Text contrast ratios must meet **WCAG 2.1 AA** requirements. |
| **Acceptance Criteria** | Contrast check tool passes on all UI screens in both dark and light mode. |

---

### 8.10 Logging

| ID | NFR-LOG01 |
|---|---|
| **Requirement** | Every sync operation (start, success, failure, retry) must produce a log entry with: timestamp, operation ID, platform, problem ID, status, and duration. |
| **Acceptance Criteria** | Log entries verified in integration tests. All fields present for every event. |

---

## 9. Technology Stack

### 9.1 Overview

| Layer | Technology | Version |
|---|---|---|
| Desktop UI | JavaFX + FXML + CSS | 21+ |
| Backend | Spring Boot | 3.x |
| Language | Java | 21 LTS |
| Database | SQLite | Latest stable |
| DB Migration | Flyway | 10.x |
| ORM | Spring Data JPA (Hibernate) | 6.x |
| Git | JGit | 6.x |
| HTTP Client | Spring WebClient | 3.x |
| Extension | Manifest V3 (Chrome + Firefox) | — |
| Testing | JUnit 5 + Mockito | 5.x / 5.x |
| Build | Gradle | 8.x |
| Packaging | jpackage | JDK 21+ |

---

### 9.2 Justification

#### Java 21 LTS

Java 21 is the current Long-Term Support release. It provides:
- **Virtual Threads (Project Loom)** — enabling high-concurrency I/O-bound operations (HTTP calls, Git pushes) without the complexity of reactive programming.
- **Records** — immutable data carriers ideal for DTOs.
- **Sealed Classes** — for modelling submission states and queue statuses safely.
- **Pattern Matching** — cleaner conditional dispatch.
- **Text Blocks** — clean SQL and template strings.

Java remains the most widely deployed enterprise language with the largest library ecosystem, excellent tooling, and guaranteed long-term support.

#### JavaFX (with FXML and CSS)

JavaFX is the modern, actively maintained Java UI toolkit. It provides:
- Scene Graph rendering pipeline.
- CSS styling for complete UI customization.
- FXML for clean separation of UI markup from controller logic.
- Native-looking, GPU-accelerated rendering.
- Excellent packaging support via jpackage.

JavaFX is preferred over Swing (legacy), SWT (Eclipse-centric), or web-based alternatives (Electron adds ~150MB overhead and Node.js dependency).

#### Spring Boot 3.x

Spring Boot provides:
- Auto-configuration and dependency injection via Spring IoC container.
- Spring Data JPA for database access with minimal boilerplate.
- Spring Web for the local REST API (extension-to-backend communication).
- Spring Scheduling for queue processing and periodic tasks.
- Excellent testability via Spring Test and MockMvc.

Spring Boot 3.x requires Java 17+ and provides native compilation readiness via Spring Native (future consideration).

#### SQLite

SQLite is selected as the local database because:
- It is serverless — no installation or process management required.
- It is file-based — simple backup, portability across OS.
- It is fully ACID-compliant.
- It is the most widely deployed embedded database in the world.
- It is sufficient for the data volumes RepoSync handles (thousands of rows, not millions).

PostgreSQL or MySQL would introduce unnecessary operational complexity for a local desktop tool.

#### Flyway

Flyway manages database schema evolution through versioned SQL migration scripts. This ensures:
- Clean upgrade paths from one version to the next.
- Reproducible database state across all environments.
- No manual schema management.

#### Spring Data JPA (Hibernate)

Spring Data JPA abstracts database interactions via Repository interfaces, eliminating boilerplate. Hibernate provides the JPA implementation. For complex queries, native JPQL or native SQL is used. SQLite is supported via a community dialect.

#### JGit

JGit is a pure-Java implementation of Git. It is embedded in the application to perform all local Git operations (init, add, commit, push, pull, rebase) without requiring Git to be installed on the user's machine. This significantly simplifies installation and ensures cross-platform compatibility.

#### Spring WebClient

Spring WebClient is used for all outbound HTTP calls (GitHub REST API, connectivity checks). It supports non-blocking I/O and is the recommended HTTP client in Spring 3.x (replacing the deprecated RestTemplate).

#### Browser Extension (Manifest V3)

Manifest V3 is the current extension API standard for both Chrome and Firefox. The extension is implemented in vanilla JavaScript (no frameworks) to minimize footprint and maximize compatibility. Content scripts detect submission events per platform; the background service worker handles communication with the local backend.

#### JUnit 5 + Mockito

JUnit 5 (Jupiter) is the current standard for Java unit testing. Mockito provides clean, readable mock objects for unit isolation. Spring Test provides integration test support with context loading and MockMvc.

#### Gradle

Gradle is selected over Maven for:
- Faster incremental builds.
- Flexible multi-project builds (backend, desktop, shared modules).
- Kotlin DSL for type-safe build scripts.
- Better JavaFX plugin ecosystem.

#### jpackage

jpackage (bundled with JDK 14+) creates platform-native installers (.exe for Windows, .dmg for macOS, .deb/.rpm for Linux) that bundle the JVM, eliminating the requirement for users to have Java installed.

---

## 10. Repository Structure

```
C:\RepoSync\
|
+-- backend\                         # Spring Boot local backend service
|   +-- src\
|   |   +-- main\
|   |   |   +-- java\com\reposync\backend\
|   |   |   |   +-- api\             # REST controllers (extension endpoints)
|   |   |   |   +-- config\          # Spring configuration classes
|   |   |   |   +-- domain\          # Domain entities, value objects, enums
|   |   |   |   +-- dto\             # Immutable record-based DTOs
|   |   |   |   +-- exception\       # Custom exceptions and handlers
|   |   |   |   +-- git\             # JGit integration (commit, push, pull)
|   |   |   |   +-- github\          # GitHub REST API client
|   |   |   |   +-- platform\        # Platform adapter interfaces and implementations
|   |   |   |   |   +-- api\         # PlatformAdapter interface
|   |   |   |   |   +-- leetcode\
|   |   |   |   |   +-- geeksforgeeks\
|   |   |   |   |   +-- codeforces\
|   |   |   |   |   +-- ...          # One package per platform
|   |   |   |   +-- queue\           # Sync queue service and retry logic
|   |   |   |   +-- readme\          # README generation engine
|   |   |   |   +-- repository\      # Spring Data JPA repositories
|   |   |   |   +-- security\        # Shared secret auth, token encryption
|   |   |   |   +-- service\         # Core application services
|   |   |   |   +-- statistics\      # Statistics computation
|   |   |   |   +-- sync\            # Sync orchestration
|   |   |   +-- resources\
|   |   |       +-- application.yml
|   |   |       +-- db\migration\    # Flyway SQL migration scripts (V1__, V2__, ...)
|   |   +-- test\
|   |       +-- java\com\reposync\backend\
|   |           +-- api\             # Controller tests (MockMvc)
|   |           +-- git\             # JGit integration tests
|   |           +-- platform\        # Platform adapter unit tests
|   |           +-- queue\           # Queue service tests
|   |           +-- service\         # Service unit tests
|   +-- build.gradle.kts
|
+-- desktop\                         # JavaFX desktop application
|   +-- src\
|   |   +-- main\
|   |   |   +-- java\com\reposync\desktop\
|   |   |   |   +-- app\             # Main application class, JavaFX lifecycle
|   |   |   |   +-- controller\      # FXML controllers (one per screen)
|   |   |   |   +-- model\           # JavaFX observable models (bindings)
|   |   |   |   +-- service\         # Desktop-side services (backend client, notifications)
|   |   |   |   +-- util\            # UI utilities, formatters, validators
|   |   |   |   +-- viewmodel\       # ViewModels bridging service data and UI
|   |   |   +-- resources\
|   |   |       +-- fxml\            # One .fxml file per screen
|   |   |       +-- css\             # Stylesheets (dark.css, light.css, common.css)
|   |   |       +-- fonts\           # Bundled fonts
|   |   |       +-- images\          # Icons, logo assets
|   |   +-- test\
|   |       +-- java\com\reposync\desktop\
|   |           +-- controller\      # Controller unit tests (TestFX)
|   |           +-- viewmodel\       # ViewModel unit tests
|   +-- build.gradle.kts
|
+-- extension\                       # Browser extension (Manifest V3)
|   +-- src\
|   |   +-- background\              # Service worker (background.js)
|   |   +-- content\                 # Content scripts (one per platform)
|   |   |   +-- leetcode.js
|   |   |   +-- geeksforgeeks.js
|   |   |   +-- codeforces.js
|   |   |   +-- ...
|   |   +-- popup\                   # Extension popup UI
|   |   +-- shared\                  # Shared utilities (constants, messaging)
|   +-- manifest.json
|   +-- icons\
|
+-- shared\                          # Shared constants, models, and utilities
|   +-- src\
|   |   +-- main\java\com\reposync\shared\
|   |       +-- constants\           # Platform names, status codes, API paths
|   |       +-- model\               # Shared DTOs used by both backend and desktop
|   +-- build.gradle.kts
|
+-- docs\                            # Project documentation
|   +-- 01_Project_Foundation.md     # This document
|   +-- 02_Architecture.md
|   +-- 03_API_Specification.md
|   +-- 04_Database_Schema.md
|   +-- 05_Platform_Adapter_Guide.md
|   +-- 06_Build_and_Deploy.md
|   +-- diagrams\
|
+-- scripts\                         # Automation scripts
|   +-- build-all.sh
|   +-- package-windows.sh
|   +-- package-macos.sh
|   +-- package-linux.sh
|   +-- run-tests.sh
|
+-- installer\                       # Installer configurations
|   +-- windows\
|   +-- macos\
|   +-- linux\
|
+-- docker\                          # Docker configuration (for CI / test environments)
|   +-- docker-compose.test.yml
|
+-- .github\                         # GitHub repository configuration
|   +-- workflows\
|   |   +-- ci.yml
|   |   +-- release.yml
|   |   +-- codeql.yml
|   +-- ISSUE_TEMPLATE\
|   |   +-- bug_report.md
|   |   +-- feature_request.md
|   +-- PULL_REQUEST_TEMPLATE.md
|
+-- .gitignore
+-- build.gradle.kts
+-- settings.gradle.kts
+-- gradle.properties
+-- CHANGELOG.md
+-- CONTRIBUTING.md
+-- LICENSE
+-- README.md
```

### Directory Purpose Summary

| Directory | Purpose |
|---|---|
| `backend/` | All server-side business logic: queue, sync, git, GitHub, statistics. |
| `desktop/` | All JavaFX UI code. Communicates with the backend via its local REST API. |
| `extension/` | Browser extension code. One content script per platform. Detection and forwarding only — no business logic. |
| `shared/` | Constants and DTOs referenced by multiple modules to avoid duplication. |
| `docs/` | Human-readable documentation for developers, contributors, and users. |
| `scripts/` | Shell scripts for building, packaging, and testing across platforms. |
| `installer/` | Platform-specific installer configurations and resources. |
| `docker/` | Docker Compose files for spinning up isolated test environments. |
| `.github/` | CI/CD workflows, issue templates, and pull request templates. |

---

## 11. Development Principles

### 11.1 Architecture Principles

**Clean Architecture**
The codebase is organized in concentric layers: Entities > Use Cases > Interface Adapters > Frameworks & Drivers. Dependencies point inward only. The core domain has no dependency on Spring, JGit, or any external framework.

**High Cohesion, Low Coupling**
Each class has a single, clearly defined responsibility. Packages group classes that change together. Inter-package dependencies are minimized and always one-directional.

**Dependency Inversion**
All dependencies on external systems (GitHub API, Git, database) are behind interfaces defined in the domain layer. Concrete implementations live in the infrastructure layer and are injected via Spring IoC.

**Interface-Driven Design**
The `PlatformAdapter` interface is the primary extension point. All platform-specific detection and normalization logic implements this interface. The sync engine depends only on the interface, never on concrete platform implementations.

**Event-Driven Communication**
Internal application events (`SubmissionReceivedEvent`, `SyncCompletedEvent`, `SyncFailedEvent`) are published via Spring's `ApplicationEventPublisher`. The UI layer subscribes to these events and updates reactively. This decouples the sync engine from the UI entirely.

**Separation of Concerns**
- Extension: detection only.
- Backend API layer: HTTP request parsing and response serialization only.
- Service layer: business logic only.
- Repository layer: data access only.
- Desktop: presentation and user interaction only.

**Immutable DTOs**
All data transfer objects are Java Records (immutable by nature). They are never modified after construction. This eliminates entire categories of bugs.

**Constructor Injection**
All Spring beans use constructor injection exclusively. Field injection is forbidden. Setter injection is used only when unavoidable (circular dependencies, optional dependencies).

**Asynchronous Processing**
The sync queue is processed asynchronously. Git and GitHub operations run on dedicated thread pools (via Spring's `@Async` or virtual threads). The UI remains responsive at all times.

**Fail-Safe Defaults**
When configuration is missing or ambiguous, the application chooses the safest option (e.g., skip sync rather than commit to an unintended repository). Explicit user confirmation is required for destructive or irreversible operations.

**Offline-First Queue**
No submission is processed synchronously in the request-response cycle. Every submission is immediately persisted to the queue and acknowledged. Processing is decoupled and asynchronous.

---

### 11.2 Plugin-Based Platform Architecture

Every supported coding platform is implemented as an independent plugin module. The synchronization engine has no knowledge of any specific platform. It operates exclusively through the `PlatformAdapter` contract.

#### 11.2.1 The PlatformAdapter Contract

The `PlatformAdapter` interface is the single integration boundary between the platform layer and the rest of the backend. Every supported platform — LeetCode, Codeforces, GeeksforGeeks, and all others — must provide an implementation of this interface and no other integration point.

The interface defines the following responsibilities:

- **Platform Identification** — return the canonical platform name used for folder naming, logging, and database records.
- **Submission Normalization** — accept the raw payload received from the browser extension and produce a normalized, validated `SubmissionDto` that conforms to the internal domain model.
- **Language Mapping** — translate the platform's language label (e.g., `"Python 3"`, `"C++17"`) into the canonical internal language identifier and correct file extension.
- **Difficulty Mapping** — translate the platform's difficulty vocabulary (e.g., `"Easy"`, `"Medium"`, `"Hard"`, `"School"`, `"Basic"`) into the internal `Difficulty` enum value.
- **Problem Slug Generation** — produce a clean, filesystem-safe slug from the problem title or ID for use in directory naming.
- **Tag Normalization** — translate platform-specific topic labels into the internal canonical tag set where applicable.

#### 11.2.2 Plugin Registration

Each `PlatformAdapter` implementation is registered as a Spring-managed bean annotated with a qualifier that identifies the platform. The backend discovers all registered adapters at startup via Spring's dependency injection and builds an internal registry keyed by platform name. When a submission arrives from the extension, the backend looks up the correct adapter from the registry using the platform name field in the payload and delegates all normalization to that adapter.

This design ensures that the sync engine never contains a `switch`, `if-else`, or any platform-specific conditional. It operates solely through the `PlatformAdapter` interface.

#### 11.2.3 Adding a New Platform

Adding support for a new coding platform requires exactly the following changes and no others:

1. Create a new Java class in `com.reposync.backend.platform.{platformname}` that implements `PlatformAdapter`.
2. Annotate the class with `@Component` and `@PlatformPlugin(name = "PlatformName")`.
3. Add a new content script `{platformname}.js` in `extension/src/content/`.
4. Register the new content script's host permission in `manifest.json`.

No changes are required to the sync engine, queue engine, git engine, README generator, statistics engine, or any other backend component. The architecture enforces this constraint through its interface-only dependency rule.

#### 11.2.4 Platform Plugin Isolation Rules

- A platform adapter must not call any other adapter.
- A platform adapter must not access the database directly.
- A platform adapter must not perform Git or GitHub operations.
- A platform adapter must not produce side effects beyond returning a normalized DTO.
- A platform adapter must be stateless; all state belongs to the domain entities and services.

---

### 11.3 Dedicated Engine Architecture

The backend is structured as a set of independently operable engines. Each engine owns a clearly bounded set of responsibilities. Engines communicate exclusively through well-defined interfaces and domain events. No engine is allowed to call another engine's internal methods directly; all cross-engine communication occurs through the service layer or Spring events.

#### Validation Engine

**Package:** `com.reposync.backend.validation`

**Responsibility:** Receives the raw `SubmissionPayload` as delivered by the browser extension and applies all validation rules before the data is trusted by any downstream engine. Checks include: mandatory field presence, field type correctness, value range constraints, platform name recognition against the registered adapter registry, language identifier validity, path-safety of title and slug fields, and payload size limits. Validation failures produce a typed `ValidationException` containing a structured list of all violated rules. The Validation Engine never writes to the database and never modifies the payload — it either passes the payload unchanged or rejects it entirely.

#### Queue Engine

**Package:** `com.reposync.backend.queue`

**Responsibility:** Accepts a validated `SubmissionDto` from the service layer and persists it to the synchronization queue in the database. Manages the lifecycle of each queue item through the states: `PENDING`, `IN_PROGRESS`, `SUCCEEDED`, `FAILED`, `CONFLICT`. Implements exponential backoff retry scheduling (10s, 30s, 2m, 5m, 15m) and enforces the maximum retry limit. Emits `QueueItemAddedEvent`, `QueueItemUpdatedEvent`, and `QueueItemFailedEvent` domain events so the dashboard can refresh in real time. The Queue Engine does not perform Git or GitHub operations — it only manages queue state and delegates work items to the Synchronization Engine.

#### Synchronization Engine

**Package:** `com.reposync.backend.sync`

**Responsibility:** Orchestrates the complete sync workflow for a single queue item. Receives a dequeued `SubmissionDto`, determines the correct file path using the adapter's slug and the configured folder structure, delegates file writing to the Git Engine, and coordinates the sequence: write file → stage → commit → push → update database → update statistics → regenerate README → emit completion event. The Synchronization Engine is the only consumer of the Git Engine, GitHub Engine, Statistics Engine, and README Generator. It never contains platform-specific logic. On failure, it informs the Queue Engine to schedule a retry.

#### Git Engine

**Package:** `com.reposync.backend.git`

**Responsibility:** Encapsulates all local Git operations using JGit. Provides operations: initialize repository, write file to working directory, stage specific files, commit with message and author identity, pull with rebase, push to remote, check for conflicts, and resolve non-overlapping conflicts automatically. All file path manipulation uses `java.nio.file.Path`. The Git Engine does not know about platforms, problems, or submission metadata — it operates only on file paths and content strings provided by the Synchronization Engine.

#### GitHub Engine

**Package:** `com.reposync.backend.github`

**Responsibility:** Wraps the GitHub REST API. Provides operations: validate token, list repositories, create repository, check repository accessibility, and push via HTTPS using the stored PAT. Handles GitHub API rate limiting (respects `X-RateLimit-Remaining`, retries after `Retry-After` on 429 responses). Handles transient 5xx errors with retry. All outbound calls use Spring WebClient with TLS validation enforced. The GitHub Engine does not know about the local Git working directory — it is called by the Git Engine for remote push operations.

#### Statistics Engine

**Package:** `com.reposync.backend.statistics`

**Responsibility:** Computes and persists aggregated statistics from the submissions stored in the database. Statistics include: total problem count, per-platform count, per-difficulty count, per-language count, and per-day activity count. Statistics are recomputed incrementally after each successful sync (not via full table scan, unless explicitly requested). Exposes a query API consumed by the dashboard's ViewModels and by the README Generator. The Statistics Engine never writes solution files and never performs Git operations.

#### README Generator

**Package:** `com.reposync.backend.readme`

**Responsibility:** Generates and updates Markdown README files. Produces two types: the repository-level `README.md` summarizing all statistics and listing recent solutions, and the problem-level `README.md` describing a single problem's metadata. Consumes data from the Statistics Engine and the submission record. Generates pure Markdown strings and delegates the actual file writing to the Git Engine. The README Generator is stateless — it takes input data and returns a Markdown string. It has no direct database access.

#### Logging Engine

**Package:** `com.reposync.backend.logging`

**Responsibility:** Provides structured, contextual logging for all sync operations. Every significant operation (queue item state change, sync attempt, git commit, push, failure, retry) produces a log entry persisted to both the log file and the `sync_events` database table. The log entries in the database power the Activity History screen in the dashboard. Log entries stored in the database are limited in retention (configurable, default 90 days) to prevent unbounded growth. The Logging Engine never logs sensitive data.

#### Notification Engine

**Package:** `com.reposync.backend.notification`

**Responsibility:** Listens to domain events (`SyncCompletedEvent`, `SyncFailedEvent`, `QueueItemFailedEvent`) and dispatches desktop notifications. Uses the Java AWT `SystemTray` API for system tray icon management and the OS notification API for toast notifications. Respects user-configured notification preferences (enabled/disabled, frequency throttling). The Notification Engine does not perform any business logic — it is a pure event consumer and presenter.

---

## 12. Coding Standards & Quality Rules

### 12.1 Package Naming

All packages follow the format: `com.reposync.{module}.{layer}.{feature}`

Examples:
- `com.reposync.backend.domain.submission`
- `com.reposync.backend.service.sync`
- `com.reposync.backend.platform.leetcode`
- `com.reposync.desktop.controller.dashboard`

### 12.2 Class Naming

| Type | Convention | Example |
|---|---|---|
| Service | `{Noun}Service` | `SyncService`, `QueueService` |
| Repository | `{Entity}Repository` | `SubmissionRepository` |
| Controller | `{Feature}Controller` | `SubmissionController` |
| DTO | `{Noun}Dto` (Record) | `SubmissionDto`, `SyncResultDto` |
| Entity | `{Noun}` | `Submission`, `SyncEvent` |
| Adapter | `{Platform}PlatformAdapter` | `LeetCodePlatformAdapter` |
| Configuration | `{Feature}Configuration` | `SecurityConfiguration` |
| Exception | `{Noun}Exception` | `SyncFailedException` |
| Enum | `{Noun}` | `SyncStatus`, `Difficulty` |
| Interface | `{Noun}` (no prefix/suffix) | `PlatformAdapter`, `TokenStorage` |
| FXML Controller | `{Screen}Controller` | `DashboardController` |
| ViewModel | `{Screen}ViewModel` | `DashboardViewModel` |

### 12.3 Method Naming

| Pattern | Use Case |
|---|---|
| `getX()` | Retrieve a value (no side effects) |
| `findX()` | Query that may return empty Optional |
| `saveX()` / `updateX()` | Persist state |
| `deleteX()` | Remove state |
| `processX()` | Execute a significant operation |
| `handleX()` | Respond to an event |
| `buildX()` / `createX()` | Construct a new object |
| `validateX()` | Assert correctness, throw on failure |
| `isX()` / `hasX()` | Boolean predicate |
| `onX()` | JavaFX event handler |

### 12.4 Constants

All constants are `public static final` in a dedicated constants class within the relevant package. No magic strings or numbers in business logic.

```java
// com.reposync.backend.platform.PlatformConstants
public final class PlatformConstants {
    public static final String LEETCODE = "LeetCode";
    public static final int MAX_RETRY_ATTEMPTS = 5;
    private PlatformConstants() {}
}
```

### 12.5 Configuration

- All configuration values are externalized to `application.yml`.
- Configuration is bound to `@ConfigurationProperties` classes — never read via `@Value` in service classes.
- Sensitive values are never committed to source control. `application-local.yml` is gitignored.

### 12.6 Logging

- SLF4J is the logging facade; Logback is the implementation.
- Log at `DEBUG` for operational detail, `INFO` for significant business events, `WARN` for recoverable issues, `ERROR` for failures requiring attention.
- Never log tokens, passwords, or personal data.
- Use parameterized logging: `log.info("Syncing submission {}", submissionId)` — never string concatenation.
- Every service class declares: `private static final Logger log = LoggerFactory.getLogger(MyService.class);`

### 12.7 Exception Handling

- Domain exceptions extend `RepoSyncException` (unchecked).
- Infrastructure exceptions are caught at the service boundary and translated to domain exceptions.
- Never swallow exceptions silently.
- `@ControllerAdvice` handles all uncaught exceptions in the API layer and returns structured error responses.
- User-facing errors are translated to human-readable messages before reaching the UI.

### 12.8 Documentation

- All public classes and methods have Javadoc.
- Javadoc describes **why**, not **what** (the code describes what).
- Complex algorithms include inline comments explaining the approach.
- `@param`, `@return`, and `@throws` are documented for all non-trivial methods.

### 12.9 Formatting

- Google Java Style Guide is the formatting standard.
- Enforced by the Spotless Gradle plugin.
- Maximum line length: 120 characters.
- No trailing whitespace. Unix line endings (LF) in all source files.

### 12.10 Code Quality Principles

The following principles govern engineering decisions across the entire codebase. Every pull request is reviewed against these principles before merge.

| Principle | Definition | Application in RepoSync |
|---|---|---|
| **SOLID — Single Responsibility** | A class has exactly one reason to change. | Services, repositories, and controllers are never combined into a single class. |
| **SOLID — Open/Closed** | Software entities are open for extension, closed for modification. | New platforms are added via `PlatformAdapter` implementations. The sync engine is never modified. |
| **SOLID — Liskov Substitution** | Subtypes are substitutable for their base types without altering correctness. | All `PlatformAdapter` implementations are fully interchangeable at the injection point. |
| **SOLID — Interface Segregation** | No client should be forced to depend on methods it does not use. | `PlatformAdapter` is decomposed into focused sub-interfaces if responsibilities grow too wide. |
| **SOLID — Dependency Inversion** | High-level modules must not depend on low-level modules; both must depend on abstractions. | All engines depend on interfaces defined in the domain layer. Concrete implementations reside in infrastructure. |
| **DRY** | Do not repeat yourself. | Shared logic is extracted into utilities or base classes. No copy-pasted validation, path construction, or formatting logic. |
| **KISS** | Keep it simple. | The simplest correct solution is always preferred. Complexity is introduced only when simplicity is provably insufficient. |
| **YAGNI** | You aren't going to need it. | Features are not built speculatively. Every line of code exists because a current requirement demands it. |
| **Clean Architecture** | Concentric layers; dependencies point inward only. | Domain entities know nothing of Spring, JGit, or SQLite. The reverse is permitted and expected. |
| **Clean Code** | Code is written for humans first, machines second. | Method names describe intent. Comments explain why, not what. Functions are short, focused, and named accurately. |
| **Constructor Injection** | All dependencies are supplied at construction time. | `@Autowired` on fields is forbidden. All beans declare their dependencies as final constructor parameters. |
| **Interface-Driven Design** | Program to abstractions, not implementations. | Every external dependency (Git, GitHub API, Token Store, Platform) is hidden behind an interface. |
| **Composition over Inheritance** | Prefer composing behaviour from simple parts rather than inheriting it. | Behaviour is added by injecting collaborators, not by extending base classes. |
| **Immutable DTOs** | Data transfer objects are never mutated after creation. | All DTOs are Java Records. Their fields are effectively final. Mutation creates a new instance. |
| **Event-Driven Communication** | Components communicate through events rather than direct calls where decoupling is required. | The dashboard refreshes in response to domain events, not by polling backend services. |

### 12.11 Documentation Standards

All modules and public interfaces must be documented to a consistent standard before a pull request is accepted. The following requirements are enforced during code review.

#### Module-Level Documentation

Every module (`backend`, `desktop`, `extension`, `shared`) must contain a `MODULE.md` file in its root directory. This file must document:

- **Purpose** — a concise statement of why this module exists.
- **Responsibilities** — a bulleted list of what this module owns and manages.
- **Dependencies** — which other modules or external systems this module depends on.
- **Extension Points** — the interfaces or extension mechanisms that contributors use to extend this module's behaviour.

#### Package-Level Documentation

Every Java package that forms a significant functional boundary (e.g., `platform`, `queue`, `sync`, `git`, `github`, `statistics`, `readme`) must contain a `package-info.java` file with a Javadoc comment describing the package's purpose and its position in the layered architecture.

#### Class-Level Documentation

- Every public class and every public interface must have a Javadoc comment.
- The Javadoc must describe the **responsibility** of the class and any important behavioural contracts (thread safety, statefulness, lifecycle expectations).
- Implementation classes that are Spring beans must note the bean scope.

#### Method-Level Documentation

- Every public method must have a Javadoc comment.
- `@param` must describe the semantic meaning of each parameter, not merely its type.
- `@return` must describe what the return value represents.
- `@throws` must document every checked exception and every domain exception that may propagate from the method.
- The Javadoc body must explain **why** the method exists and any non-obvious behaviour.

#### Inline Comments

- Inline comments are used for non-obvious algorithmic decisions, workarounds for platform quirks, or references to external specifications.
- Commenting the obvious is discouraged. `// increment counter` above `count++` is not acceptable.
- Every workaround comment must include a reference to the issue or reason: `// LeetCode changed verdict class name in 2025-Q3, see issue #142`.

---

## 13. UI/UX Principles

### 13.1 Design Philosophy

RepoSync's UI must feel **calm, professional, and trustworthy**. The application runs persistently in the background, so its UI must convey stability. It should never feel cluttered, alarming, or overwhelming. When the user opens the dashboard, they should immediately understand the state of their synchronization with no confusion.

### 13.2 Simplicity

- Every screen has a single primary purpose.
- Secondary and advanced options are hidden behind progressive disclosure (expandable sections, secondary tabs).
- The user completes their most common task (checking sync status) in one click from any screen.

### 13.3 Responsiveness

- All operations that may take longer than 200ms run on a background thread.
- The UI never blocks or freezes while a sync, push, or API call is in progress.
- Progress indicators (spinners, progress bars) are always shown for operations exceeding 500ms.
- All animations complete within 250ms.

### 13.4 Consistency

- A unified design system (colors, spacing, typography, component styles) is defined in `common.css` and applied globally.
- All primary actions use the same button style. All destructive actions use the same warning style.
- Icon usage follows a single icon library. No mixing of icon styles.

### 13.5 Feedback

- Every user action produces immediate visual feedback (button active state, loading indicator, success/error toast).
- Sync events produce system tray notifications (configurable, can be silenced).
- Errors are never silent. They appear in the dashboard, in the activity log, and optionally as desktop notifications.

### 13.6 Error Presentation

- Error messages are written in plain English. No technical jargon, exception class names, or stack traces.
- Every error message includes: what went wrong, why it likely happened, and what the user can do next.
- Critical errors (authentication failure, repository not found) are shown prominently. Non-critical warnings are shown inline without blocking the user.

### 13.7 Notifications

- System tray integration is mandatory on all platforms.
- The system tray icon shows the current sync status (idle, syncing, error).
- Desktop notifications are shown for: successful sync (brief, non-intrusive), sync failure (actionable), and queue completion.
- Notification frequency is configurable to avoid fatigue.

### 13.8 Dark Mode and Light Mode

- Both dark and light themes are fully supported from day one.
- Theme follows the system preference by default but can be overridden in Settings.
- Both themes use HSL-calibrated color palettes — no harsh pure blacks or whites.
- All assets (icons, illustrations) are theme-aware.

### 13.9 Keyboard Navigation

- All interactive elements are reachable via Tab. Focus order follows visual reading order.
- Common actions have keyboard shortcuts (e.g., Ctrl+S for Settings, Ctrl+R for Retry All).
- Keyboard shortcuts are documented in a Help overlay (accessible via `?`).

### 13.10 Layout

- The application has a fixed minimum window size of 800x600.
- Primary navigation uses a left sidebar with icons and labels.
- Content area occupies the remaining space and scrolls vertically when needed.
- Responsive layout adjusts gracefully between 800px and 1920px width.

---

## 14. Security Principles

### 14.1 Local-First Architecture

All user data (solutions, settings, tokens, history) is stored exclusively on the user's local machine. Nothing is transmitted to any RepoSync server. The only outbound connections are to GitHub's API and the coding platforms (via the browser extension's existing web requests).

### 14.2 Secure Token Storage

GitHub Personal Access Tokens are never stored in plaintext. Storage strategy:

| OS | Storage Mechanism |
|---|---|
| Windows | Windows Credential Manager (via `java-keyring` or JNA) |
| macOS | Keychain Services |
| Linux | SecretService (libsecret / GNOME Keyring / KWallet) |

The database stores a reference key to the credential store, never the token itself.

### 14.3 Least Privilege

- The GitHub PAT requires only the `repo` scope. The application never requests broader scopes.
- The browser extension declares only the permissions it strictly requires (`activeTab`, `scripting`, `storage`, specific host permissions per platform).
- The local backend binds to `127.0.0.1` only — never to `0.0.0.0`.

### 14.4 No Plaintext Secrets

- `application.yml` contains no secrets.
- No secrets are logged at any log level.
- No secrets appear in error messages, stack traces, or diagnostic bundles.

### 14.5 Secure Logging

- Log files are written to the user's application data directory (not the project directory).
- Log files are not world-readable (mode 0600 on Unix-like systems).
- The diagnostic export bundle redacts all sensitive fields before creating the ZIP.

### 14.6 Input Validation

- All data received from the browser extension is validated before processing (schema validation, type checking, length limits).
- Problem titles and slugs used in file paths are sanitized against path traversal characters.
- GitHub repository names and branch names are validated before use in Git operations.

### 14.7 Output Encoding

- All user-supplied data included in generated README files is escaped for Markdown.
- Data included in commit messages is sanitized to prevent injection.

### 14.8 HTTPS for Remote Communication

- All calls to the GitHub API use HTTPS with TLS 1.2 minimum.
- Certificate validation is enforced. No `trustAllCerts` or hostname verification overrides in production code.

### 14.9 Shared Secret for Local API

- On startup, the backend generates a cryptographically random shared secret (32 bytes, Base64-encoded).
- The secret is written to a local file readable only by the current user, or shared via environment variable with the desktop process.
- The browser extension reads the secret from the file (or via the desktop app's extension messaging) and includes it as a request header.
- Requests missing or presenting an incorrect secret are rejected with HTTP 401.

### 14.10 Principle of Least Surprise

- The application never initiates any action without the user explicitly enabling it.
- Auto-sync is off by default on first install.
- All Git operations (commit, push) are clearly described in the UI before they occur.

---

## 15. Risks & Assumptions

### 15.1 Risk Register

| ID | Risk | Probability | Impact | Mitigation |
|---|---|---|---|---|
| RSK-01 | Platform HTML/DOM changes break detection | High | High | Modular content scripts per platform. Weekly smoke tests. Community-reported issue workflow. Adapter versioning. |
| RSK-02 | GitHub API rate limiting (5,000 req/hr for authenticated) | Low | Medium | Cache GitHub API responses. Batch operations where possible. Exponential backoff on 429 responses. |
| RSK-03 | Network outages during push | Medium | Medium | Persistent queue with retry. Offline detection. User notification. |
| RSK-04 | Git merge conflicts in target repository | Low | High | Non-overlapping file paths by design (platform/difficulty/id/lang). Auto-rebase on diverged history. User notification for unresolvable conflicts. |
| RSK-05 | Extension manifest changes (MV3 API deprecation) | Low | High | Follow Chrome Extension developer blog. Abstract extension API access behind a compatibility layer. |
| RSK-06 | Cross-platform filesystem differences (path separators, case sensitivity) | Medium | Medium | Use `java.nio.file.Path` exclusively. Test on all three OS targets in CI. |
| RSK-07 | JVM startup time (cold start perception) | Medium | Low | jpackage bundles a pre-warmed JVM. Splash screen during startup. System tray keeps the process resident after first launch. |
| RSK-08 | User revokes GitHub token | Low | High | Validate token on startup. Clear error surfaced in UI with instructions to re-enter. Queue paused until resolved. |
| RSK-09 | Sensitive data exposure through logs | Low | High | No token/secret logging policy enforced by code review and static analysis. |
| RSK-10 | SQLite file corruption | Very Low | High | WAL mode enabled. Periodic automated backup of the database file to a `.bak` copy. |
| RSK-11 | Platform login session expiry | Medium | Medium | Extension detects unauthenticated states and notifies the user rather than attempting to extract data. |
| RSK-12 | Corporate machines with restricted permissions | Low | Medium | Document requirements clearly. Installer requests only user-level permissions, not admin. Data stored in user AppData, not system directories. |

### 15.2 Assumptions

| ID | Assumption |
|---|---|
| ASM-01 | The user has a valid GitHub account and can create a Personal Access Token with `repo` scope. |
| ASM-02 | The user has Google Chrome or Mozilla Firefox installed. |
| ASM-03 | The target machine has at least 512MB of free RAM and 200MB of disk space. |
| ASM-04 | The user is logged into the coding platforms in their browser during use. |
| ASM-05 | Coding platforms render accepted verdicts in the browser DOM (not exclusively via WebSocket messages that cannot be intercepted by content scripts). |
| ASM-06 | The user's target GitHub repository is not force-pushed to from other sources during sync (or they accept merge conflicts in that case). |
| ASM-07 | Git operations (commit, push) complete within 60 seconds on the user's connection. |
| ASM-08 | The user's machine has outbound HTTPS access to `api.github.com`. |

---

## 16. Success Criteria

### 16.1 Functional Success Criteria

| ID | Criterion | Measurement Method |
|---|---|---|
| SC-F01 | Accepted submissions are detected on all 12 supported platforms. | Manual acceptance test per platform. Automated smoke tests for 5 primary platforms. |
| SC-F02 | Detected submissions are committed to GitHub without manual action. | End-to-end integration test verifying commit and push. |
| SC-F03 | Repository folder structure is consistent across platforms and sessions. | Automated assertion of generated paths for a test corpus of submissions. |
| SC-F04 | No submission is lost during a simulated application crash. | Crash recovery test: inject submission, kill process, restart, verify queue and retry. |
| SC-F05 | README is updated correctly after every successful sync. | Assert README content matches database statistics after each sync in integration tests. |
| SC-F06 | Offline submissions are queued and processed upon reconnection. | Integration test with simulated network disconnect and reconnect. |
| SC-F07 | Duplicate submissions are correctly ignored. | Unit test: submit same problem twice; verify single commit. |
| SC-F08 | User can complete onboarding in under 10 minutes without assistance. | Usability test with 3 first-time users. |

### 16.2 Non-Functional Success Criteria

| ID | Criterion | Threshold |
|---|---|---|
| SC-NF01 | Application startup time | < 3 seconds on target hardware |
| SC-NF02 | End-to-end sync latency | < 20 seconds on 10 Mbps, p95 |
| SC-NF03 | Idle memory consumption | < 200 MB |
| SC-NF04 | Unit test coverage (backend) | >= 80% (JaCoCo) |
| SC-NF05 | No security vulnerabilities | 0 critical/high findings in OWASP dependency check |
| SC-NF06 | Cross-platform compatibility | Installer tested and passing on Windows 11, macOS 14, Ubuntu 22.04 |
| SC-NF07 | New platform addition scope | Changes confined to one package + one content script |

---

## 17. Glossary

| Term | Definition |
|---|---|
| **Accepted Submission** | A solution submitted to a coding platform that passes all test cases and receives an "Accepted" verdict. |
| **Adapter** | An implementation of the `PlatformAdapter` interface for a specific coding platform. |
| **Backend** | The Spring Boot local service that runs on the user's machine and handles all business logic. |
| **Content Script** | A JavaScript file injected by the browser extension into a specific coding platform's web pages. |
| **Dashboard** | The JavaFX desktop UI that provides monitoring, configuration, and history. |
| **Difficulty** | The categorization of a problem's challenge level: Easy, Medium, Hard, or Unknown. |
| **DTO** | Data Transfer Object. An immutable Java Record used to carry data between layers. |
| **Flyway** | A database migration library that manages SQL schema version history. |
| **JGit** | A pure-Java implementation of Git embedded in the backend. |
| **jpackage** | A JDK tool that bundles a Java application with the JVM into a platform-native installer. |
| **Manifest V3 (MV3)** | The current Chrome/Firefox browser extension API standard. |
| **PAT** | Personal Access Token. A GitHub authentication token used in place of a password. |
| **Platform** | A coding challenge website (LeetCode, Codeforces, etc.). |
| **Queue** | The persistent, ordered list of sync operations waiting to be processed. |
| **Service Worker** | The background script in a Manifest V3 browser extension. |
| **Shared Secret** | A cryptographically random token generated on startup and shared between the desktop app and browser extension to authenticate local API calls. |
| **Slug** | A URL-friendly, lowercase, hyphenated version of a problem title (e.g., `two-sum`). |
| **Sync** | The complete process of detecting, extracting, committing, and pushing a solution to GitHub. |
| **WAL** | Write-Ahead Logging. A SQLite mode that improves reliability and concurrency. |

---

## 18. Revision History

| Version | Date | Author | Summary of Changes |
|---|---|---|---|
| 1.0.0 | 2026-07-12 | RepoSync Engineering Team | Initial document creation. Complete project foundation, requirements, architecture, and planning. |
| 1.1.0 | 2026-07-12 | RepoSync Engineering Team | Added plugin-based platform architecture (§11.2), dedicated engine architecture (§11.3), end-to-end data flow (§19), module communication rules (§20), threading model (§21), error classification (§22), architecture governance (§23), scalability principles (§24), extension/backend/desktop responsibility sections (§25–§27), expanded code quality principles (§12.10), documentation standards (§12.11), and maintainability goals (§28). |

---

## 19. End-to-End Data Flow

This section documents the complete lifecycle of a submission — from the moment the user clicks **Submit** on a coding platform until the solution is visible on GitHub and the dashboard is refreshed. Every step is described in the order it occurs. No step may be skipped. No step may occur out of sequence.

---

### Step 1 — User Submits a Solution in the Browser

The user has written a solution in the coding platform's online editor and clicks the Submit button. The platform's JavaScript sends the solution to the platform's backend server and awaits a verdict. This step is entirely external to RepoSync. The browser extension is passively observing the page at this point.

---

### Step 2 — Platform Renders the Accepted Verdict

The platform's backend evaluates the solution. If it passes all test cases, the platform renders an "Accepted" verdict in the DOM. The verdict may appear as a DOM mutation (innerHTML change), a URL navigation event, or a WebSocket message that triggers a DOM update. The browser extension's content script has registered a `MutationObserver` on the relevant DOM node for this specific platform. The observer fires when the verdict element appears or changes.

---

### Step 3 — Content Script Detects the Accepted Verdict

The content script running in the context of the platform's page evaluates the mutation. It checks whether the verdict text, CSS class, or element attribute matches the accepted state for this platform. If the verdict is not "Accepted" (i.e., if it is Wrong Answer, Time Limit Exceeded, Compilation Error, or any other non-accepted state), the content script discards the event and returns to observation mode. No data is extracted.

---

### Step 4 — Content Script Extracts Submission Metadata

Upon confirming the accepted verdict, the content script reads the following data from the DOM of the current page:

- Platform name (hardcoded constant per content script).
- Problem ID (from the URL path or a DOM element).
- Problem title (from the page heading or metadata element).
- Problem URL (the current page URL, normalized).
- Solution source code (from the code editor element or a "View Solution" panel).
- Programming language (from the language selector or submission result panel).
- Difficulty (from the problem metadata if present; otherwise null).
- Topic tags (from the problem metadata if present; otherwise an empty array).
- Submission timestamp (from the submission result panel or `Date.now()` as fallback).
- Submission ID (from the URL or result panel if available; otherwise null).

All values are extracted as raw strings. No normalization occurs in the content script. Extraction is platform-specific and implemented separately for each platform.

---

### Step 5 — Content Script Sends Payload to the Background Service Worker

The content script packages the extracted data into a JSON object and sends it to the extension's background service worker via the Chrome/Firefox extension messaging API (`chrome.runtime.sendMessage`). This message transfer is local to the browser process and does not involve the network.

---

### Step 6 — Background Service Worker Forwards Payload to the Backend

The background service worker receives the message from the content script. It retrieves the shared secret (read from the local file or previously loaded into extension storage during initialization). It constructs an HTTP POST request to `http://127.0.0.1:{port}/api/v1/submissions` with the payload as JSON body and the shared secret as a request header (`X-RepoSync-Secret`). The request is sent over the local loopback network.

If the backend is unreachable (e.g., the desktop application is not running), the service worker stores the payload in browser extension local storage for deferred delivery. It retries delivery every 30 seconds until the backend acknowledges the request.

---

### Step 7 — Backend API Controller Receives the Request

The Spring Boot backend's `SubmissionController` receives the HTTP POST request. The controller's first action is to verify the shared secret header. If the secret is absent or incorrect, the request is rejected with HTTP 401 and an error is logged. If the secret is valid, the controller deserializes the JSON body into a `SubmissionPayload` record and passes it to the service layer. The controller's responsibility ends here. It does not perform validation, normalization, or any business logic.

---

### Step 8 — Validation Engine Validates the Payload

The Validation Engine receives the `SubmissionPayload`. It applies all validation rules: mandatory field presence, field type correctness, platform recognition, language identifier validity, slug safety, and payload size. If any rule is violated, a `ValidationException` is thrown containing a list of all violated rules. The controller's exception handler translates this into an HTTP 422 response with a structured error body. The service worker in the extension logs the validation failure and surfaces a notification to the user.

If validation passes, the Validation Engine passes the payload to the Platform Adapter registry.

---

### Step 9 — Platform Adapter Normalizes the Submission

The backend looks up the registered `PlatformAdapter` for the platform name in the payload. The adapter's `normalize` method is called with the raw payload. The adapter translates platform-specific field values into the canonical internal domain model: standardized language identifier, file extension, `Difficulty` enum value, topic tags, and problem slug. The result is a fully normalized, immutable `SubmissionDto`.

If no adapter is registered for the platform name, a `PlatformNotSupportedException` is thrown and the request is rejected.

---

### Step 10 — Duplicate Detection

The service layer queries the database for an existing submission record matching the same platform, problem ID, and language. If a matching record exists and its status is `SUCCEEDED`, the submission is identified as a duplicate. A log entry is written, the queue is not updated, and the backend returns HTTP 200 with a body indicating the submission was already synced. No further processing occurs.

If the record exists but its status is `FAILED` or `CONFLICT`, the submission is treated as a retry and proceeds to the queue.

---

### Step 11 — Queue Engine Persists the Submission

The Queue Engine inserts a new record into the `sync_queue` table with status `PENDING`. The record includes the full normalized `SubmissionDto` serialized as JSON, the current timestamp, a retry count of zero, and the next scheduled attempt time. The insert is transactional. The HTTP response is returned to the extension's service worker with HTTP 202 (Accepted) immediately after the queue insert — before any Git or GitHub operation begins. The queue acknowledgement confirms that the submission will not be lost regardless of what happens next.

A `QueueItemAddedEvent` domain event is published. The dashboard's queue view refreshes.

---

### Step 12 — Synchronization Engine Processes the Queue Item

The Queue Engine's scheduler dequeues the next `PENDING` item. The item's status is updated to `IN_PROGRESS` and persisted. The Synchronization Engine receives the `SubmissionDto` and begins the sync workflow.

The Synchronization Engine first constructs the target file path: `{platform}/{difficulty}/{problem-id}-{problem-slug}/{language}/solution.{ext}`. All path components are sanitized. The engine confirms the path does not traverse outside the repository root.

---

### Step 13 — Git Engine Writes and Commits the Solution

The Synchronization Engine calls the Git Engine with the file path and solution content. The Git Engine:

1. Writes the solution content to the file at the correct path within the local working directory of the cloned repository.
2. If a problem-level `README.md` does not yet exist for this problem directory, the README Generator is called to produce one, and the Git Engine writes it.
3. Stages both files (`git add`).
4. Commits with the standardized message: `[{Platform}] Add {Problem Title} — {Difficulty} — {Language}`, attributed to the user's GitHub identity.

---

### Step 14 — Git Engine Updates the Repository-Level README

After the solution commit, the Statistics Engine is called to compute updated aggregate statistics. The README Generator uses the updated statistics to produce the new content for the repository's root `README.md`. The Git Engine writes this file, stages it, and commits it with the message `[RepoSync] Update README — {total} problems synced`.

---

### Step 15 — Git Engine Pushes to GitHub

The Git Engine calls the GitHub Engine to push the local branch to the configured remote repository. The GitHub Engine performs the HTTPS push using the stored PAT as the credential. Push progress is monitored.

If the push is rejected due to a non-fast-forward update (the remote has diverged), the Git Engine performs a `pull --rebase`. If the rebase succeeds (no overlapping file paths, which is guaranteed by the folder structure design), the push is retried. If the rebase fails due to a genuine conflict, the queue item is marked `CONFLICT` and the user is notified with specific instructions.

If the push fails due to a network error or GitHub 5xx response, the Synchronization Engine reports the failure to the Queue Engine, which schedules a retry according to the exponential backoff schedule.

---

### Step 16 — Database Update

Upon a successful push, the Synchronization Engine updates the `submissions` database table with the full submission record, file path, commit SHA, push timestamp, and status `SUCCEEDED`. The `sync_queue` record is marked `SUCCEEDED`. Both updates occur in a single database transaction.

---

### Step 17 — Statistics Update

The Statistics Engine is called to increment the relevant counters in the `statistics` table: total problem count, platform-specific count, difficulty-specific count, language-specific count, and today's activity count. These are maintained as pre-computed aggregates for fast dashboard reads.

---

### Step 18 — Dashboard Refresh

The Synchronization Engine publishes a `SyncCompletedEvent` domain event. The desktop application's event listener receives this event and updates the JavaFX ObservableList and ObservableValue bindings that back the dashboard's UI components. The statistics cards, activity feed, and queue view all refresh without any polling or manual intervention. All UI updates are marshalled to the JavaFX Application Thread via `Platform.runLater()`.

---

### Step 19 — Desktop Notification

The Notification Engine receives the `SyncCompletedEvent`. If the user has enabled sync notifications, the Notification Engine dispatches a system tray notification: `"[Platform] {Problem Title} synced successfully."`. If the user has disabled notifications, this step is skipped silently. If the sync failed after all retries, a failure notification is dispatched instead: `"Sync failed for {Problem Title}. Tap to view details."`.

---

### Step 20 — Solution Is Visible on GitHub

The committed solution, organized under `{platform}/{difficulty}/{problem-id}-{problem-slug}/{language}/solution.{ext}`, is now visible in the user's GitHub repository. The repository's root `README.md` reflects updated statistics. The commit appears in the repository's commit history with a descriptive message. The entire flow, from submission detection to GitHub visibility, completes in under 20 seconds on a standard broadband connection under normal conditions.

---

## 20. Module Communication Rules

This section defines the permitted communication paths between all components of the RepoSync system. These rules are architectural constraints, not guidelines. Violations are treated as defects.

### 20.1 Permitted Communication Hierarchy

Communication flows top-to-bottom only. Lower layers must never initiate calls to higher layers. Cross-layer communication at the same level is permitted only through domain events, not direct method calls.

```
Browser (External)
        |
        v
Browser Extension
        |
        v  (HTTP POST to 127.0.0.1)
Backend API Layer (Controllers)
        |
        v
Service / Orchestration Layer
       / \
      v   v
Engine Layer          Platform Adapter Registry
(Validation, Queue,   (PlatformAdapter implementations)
Sync, Git, GitHub,
Statistics, README,
Notification, Logging)
        |
        v
Repository Layer (Spring Data JPA)
        |
        v
Database (SQLite)

  Git Engine
        |
        v
Local Filesystem (Working Directory)
        |
        v
GitHub Engine
        |
        v
GitHub API (External, HTTPS)

Backend (Domain Events)
        |
        v
Desktop Application (Event Listener)
        |
        v
JavaFX ViewModels
        |
        v
JavaFX UI (Controllers / FXML)
```

### 20.2 Explicit Prohibition Rules

The following communication paths are **strictly forbidden**. Any code that violates these rules must be rejected at code review.

| Prohibited Communication | Reason |
|---|---|
| Desktop module directly accessing the SQLite database | Desktop must use the backend's REST API only. Direct database access bypasses the business logic layer and creates hidden coupling. |
| Desktop module performing Git operations | All Git logic is owned by the Git Engine in the backend. The desktop has no JGit dependency. |
| Desktop module calling GitHub API directly | All GitHub communication is owned by the GitHub Engine. The desktop never holds or uses the GitHub PAT directly. |
| Browser extension performing Git operations | The extension is a detection and forwarding agent only. It has no knowledge of the repository. |
| Browser extension accessing the database | The extension communicates with the backend exclusively via the local HTTP API. |
| Browser extension making GitHub API calls | All GitHub communication is the backend's exclusive responsibility. |
| Platform adapter accessing the database | Adapters are pure normalization functions. Database access belongs to the Repository layer. |
| Platform adapter calling another platform adapter | Adapters are independent. Cross-adapter dependencies are forbidden. |
| Sync Engine containing platform-specific conditional logic | All platform-specific logic lives in the adapter. The Sync Engine operates through the interface only. |
| README Generator writing to the database | The README Generator produces content strings only. File writing is delegated to the Git Engine. |
| Statistics Engine writing files or performing Git operations | The Statistics Engine computes and persists statistics only. |
| UI Controllers executing business logic | Controllers bind to ViewModels. Business logic belongs in the service layer of the backend. |

### 20.3 Cross-Module Communication via Events

Communication that crosses the backend-to-desktop boundary occurs exclusively via domain events published by the backend's Spring `ApplicationEventPublisher`. The desktop's backend client service listens for these events via a Server-Sent Events (SSE) stream exposed by the backend. The desktop never polls for state — it reacts to events.

Events crossing this boundary include:

| Event | Publisher | Subscriber |
|---|---|---|
| `QueueItemAddedEvent` | Queue Engine | Desktop Queue View |
| `QueueItemUpdatedEvent` | Queue Engine | Desktop Queue View |
| `SyncCompletedEvent` | Sync Engine | Desktop Dashboard, Notification Engine |
| `SyncFailedEvent` | Sync Engine | Desktop Dashboard, Notification Engine |
| `StatisticsUpdatedEvent` | Statistics Engine | Desktop Statistics Screen |
| `ReadmeUpdatedEvent` | README Generator | Desktop Dashboard |

---

## 21. Threading & Background Processing

RepoSync operates with multiple threads. Understanding the threading model is essential for contributors to avoid race conditions, UI freezes, and data corruption.

### 21.1 Thread Model Overview

| Thread / Pool | Owner | Responsibility |
|---|---|---|
| JavaFX Application Thread (JAT) | JVM / JavaFX | All UI rendering, event handling, and observable property updates. |
| Backend HTTP Thread Pool | Spring Web / Tomcat | Handling incoming HTTP requests from the browser extension. Request processing is short; the thread is released after queue insertion. |
| Queue Processor Thread Pool | Spring `@Scheduled` + virtual threads | Dequeuing and dispatching items to the Synchronization Engine. Managed pool of virtual threads (Java 21 Project Loom). |
| Git / GitHub Operation Threads | Virtual threads | All JGit operations (commit, push, pull, rebase) and GitHub Engine calls. Blocked on I/O; suitable for virtual threads. |
| Database Operation Threads | Spring Data JPA / Hibernate | All database reads and writes. Spring transaction management ensures thread safety. |
| Event Publisher Thread | Spring context | Publishing domain events. Listeners may be synchronous (same thread) or asynchronous (`@Async` annotated). |
| SSE Emitter Thread | Spring Web | Streaming domain events to the desktop client over HTTP SSE. |

### 21.2 JavaFX Application Thread Rules

The following rules are absolute and enforced at code review:

- **All JavaFX node modifications must occur on the JavaFX Application Thread.** Any code running off the JAT that modifies scene graph nodes, ObservableList contents, or bound properties must marshal the update via `Platform.runLater(Runnable)`.
- **No blocking operations may execute on the JAT.** Database queries, HTTP calls, file I/O, Git operations, and any operation that may take more than a few milliseconds must run on a background thread.
- **Network calls are forbidden on the JAT.** Any call to the backend REST API from the desktop must use an asynchronous HTTP client call and handle the response on a completion callback, marshalling UI updates to `Platform.runLater()`.
- **`Platform.runLater()` is not a catch-all.** It must not be used to defer blocking operations onto the JAT; it is used only to marshal lightweight UI updates back to the JAT after background work completes.

### 21.3 Background Task Pattern

Long-running desktop operations (initial data load, manual retry trigger, settings save with validation) use JavaFX `Task<T>`. The `Task` runs on a background thread from the common fork-join pool. On completion, the `Task.setOnSucceeded` and `Task.setOnFailed` callbacks marshal results back to the JAT. Progress indicators are bound to the `Task.progressProperty()`.

### 21.4 Backend Concurrency Rules

- The Queue Engine processes items sequentially by default to avoid concurrent pushes to the same repository branch. Concurrency is enabled only when the user configures multiple target repositories.
- Git Engine operations on the same working directory are serialized via a per-repository lock to prevent concurrent `git commit` or `git push` calls from corrupting the index.
- All Spring service beans are stateless singletons. State is stored in the database or in thread-local context, never in instance fields of service classes.
- Virtual threads are used for all I/O-bound backend work (HTTP calls to GitHub, JGit push/pull operations) to maximize throughput without the overhead of platform thread pool exhaustion.

---

## 22. Error Classification & Handling

All errors in RepoSync are classified into exactly one of the following categories. Each category has a defined handling strategy. Unclassified errors default to `UNEXPECTED_INTERNAL_ERROR` and are always logged at `ERROR` level.

### 22.1 Error Categories

| Category | Exception Class | Description | Handling Strategy |
|---|---|---|---|
| **Validation Error** | `ValidationException` | The submission payload received from the extension fails one or more validation rules. | Reject with HTTP 422. Return structured error body listing all violated rules. Log at `WARN`. Do not queue. Notify extension. |
| **Authentication Error** | `AuthenticationException` | The GitHub PAT is invalid, expired, or lacks required scopes. Alternatively, the shared secret for the local API is incorrect. | Pause the sync queue. Surface a prominent error in the dashboard with instructions to update the token. Log at `ERROR`. Do not retry until credentials are updated. |
| **Platform Detection Error** | `PlatformDetectionException` | The platform name in the payload does not match any registered `PlatformAdapter`. | Reject the submission. Log at `WARN` with the unrecognised platform name. Return HTTP 400. Notify the user via the dashboard. |
| **Parsing Error** | `SubmissionParsingException` | The adapter was found but failed to extract a required field from the payload (e.g., code was empty, title was null). | Reject the submission. Log at `WARN`. Return HTTP 422. Surface a notification suggesting the user re-submit after accepting. |
| **Queue Error** | `QueueException` | An error occurred while persisting the submission to the sync queue (e.g., database constraint violation, disk full). | Log at `ERROR`. Return HTTP 500. Alert the user that the submission could not be queued. Do not retry automatically (the root cause is likely a system condition that requires user intervention). |
| **Database Error** | `DatabaseException` | An unexpected database error occurred during a read or write (other than queue insertion). | Log at `ERROR` with full stack trace. Mark the current queue item `FAILED`. Retry if the operation is idempotent. Alert the user if retries are exhausted. |
| **Git Error** | `GitEngineException` | A local JGit operation failed (e.g., commit failed, working directory is corrupted, index is locked). | Log at `ERROR`. Mark the queue item `FAILED`. Attempt to release the index lock automatically. Alert the user with specific remediation instructions if the error is unrecoverable. |
| **GitHub Error** | `GitHubEngineException` | The push to GitHub failed due to a client error (4xx, except 401) or a non-transient server error. | Log at `ERROR`. Mark the queue item `FAILED`. If the error is a 401, escalate to `AuthenticationError`. If 429, respect `Retry-After`. If 5xx, schedule retry. |
| **Network Error** | `NetworkException` | An outbound HTTP call (to GitHub or the extension's local API call to the backend) failed due to a timeout, connection refused, or DNS failure. | Log at `WARN`. Schedule retry with exponential backoff. Update the system tray icon to indicate network issue. |
| **Configuration Error** | `ConfigurationException` | Required configuration is missing or invalid (e.g., no repository configured, invalid branch name, malformed token storage reference). | Surface prominently in the dashboard with specific instructions. Pause the sync queue until resolved. Log at `ERROR`. |
| **Unexpected Internal Error** | `RepoSyncException` (uncaught) | Any exception not matching the above categories. | Log at `ERROR` with full stack trace and a unique correlation ID. Display a generic user-facing error: "An unexpected error occurred. Please check the activity log (ID: {correlationId}) or export a diagnostic bundle." Never display a raw stack trace. |

### 22.2 Error Propagation Rules

- Errors are caught at the boundary of each engine. They are translated into the appropriate typed exception before being rethrown or returned.
- Infrastructure exceptions (JGit exceptions, SQLite exceptions, HTTP client exceptions) are never allowed to propagate above the engine layer. They must be wrapped in the corresponding domain exception class.
- The dashboard and UI never receive a raw Java exception. They receive a structured `ErrorDto` with a user-facing message, an error category, and a correlation ID.
- The browser extension never receives a raw Java exception. Error responses conform to the API contract with a JSON error body.

---

## 23. Architecture Governance

This section defines the rules that govern changes to the RepoSync architecture once this document has been approved. These rules exist to protect the long-term maintainability, extensibility, and reliability of the project as it grows and attracts contributors.

### 23.1 Architecture Freeze

Upon approval of this document (v1.1.0), the following architectural elements are considered frozen:

| Element | Frozen Aspect | Change Requires |
|---|---|---|
| Module structure | `backend`, `desktop`, `extension`, `shared` module boundaries | Major version bump + ADR + team consensus |
| Folder / package structure | The package hierarchy defined in §10 | Architecture review + ADR |
| Public interfaces | `PlatformAdapter` and all engine interfaces | Major version bump + backward-compatibility analysis |
| Module dependency direction | Direction of allowed dependencies as defined in §20 | Architecture review + unanimous approval |
| Engine responsibilities | The engine responsibilities defined in §11.3 | Architecture review + ADR |
| Communication protocol | Extension-to-backend HTTP API contract | Minor version bump + API versioning |
| Database schema | Flyway-managed schema | Flyway migration script + backwards compatibility review |

**ADR** = Architecture Decision Record. Every significant architectural change must be documented as an ADR in `docs/decisions/`. ADRs use the format: context, decision, rationale, consequences.

### 23.2 Compatibility Rules

- Changes that are backward-compatible (adding a new `PlatformAdapter`, adding a new optional field to an API response, adding a new screen to the desktop) may be introduced in a minor version without governance review.
- Changes that break existing behavior (removing a `PlatformAdapter` method, changing a database column type without a migration, changing the extension API endpoint path) require a major version increment and a published migration guide.
- The `PlatformAdapter` interface must remain stable between minor versions. New optional methods may be added as `default` interface methods to avoid breaking existing adapter implementations.

### 23.3 Contribution Governance

- Pull requests that introduce new dependencies must include justification in the PR description and receive approval from at least one maintainer.
- Pull requests that cross module boundaries (e.g., adding a direct dependency from `desktop` to a `backend` internal class) will be rejected automatically.
- Architecture violations detected in code review are blocking. A PR is not merged while an architecture violation remains unaddressed.
- New engines or major new subsystems must be documented in `docs/` with a module document and an ADR before implementation begins.

---

## 24. Scalability Principles

RepoSync is designed as a local desktop application. Its scalability requirements are defined in terms of feature extensibility and future architectural evolution, not in terms of request throughput or user count. The following principles ensure that the current architecture can accommodate foreseeable growth without requiring redesign.

### 24.1 Adding New Platforms

The plugin-based `PlatformAdapter` architecture (§11.2) ensures that any number of new coding platforms can be added without modifying any existing code. Each new platform is an independent module. Platform count has no effect on the sync engine's complexity. The adapter registry is discovered dynamically at startup; there is no hardcoded list of platforms anywhere in the codebase.

### 24.2 Supporting Multiple GitHub Accounts

The architecture accommodates multiple GitHub accounts by associating each PAT and target repository with a named profile in the settings database. The sync engine selects the correct profile for each submission based on a per-platform or per-category configuration. The credential store supports multiple named entries. This feature is not included in v1.0 but requires no architectural changes to introduce.

### 24.3 Supporting Multiple Target Repositories

The folder structure and sync engine are designed to support routing submissions to different repositories based on platform, difficulty, language, or user-defined rules. The routing logic is encapsulated in a `SyncRouterService` that maps a `SubmissionDto` to a target repository profile. In v1.0, a single repository is configured. In future versions, multiple repositories can be configured through routing rules without changing any engine code.

### 24.4 Future Cloud Sync

The current architecture is local-first. A future cloud sync capability (syncing submission history, settings, and statistics to a cloud backend) can be introduced as a new engine (`CloudSyncEngine`) that subscribes to the same domain events consumed by the Notification Engine. No existing engine requires modification. The cloud sync engine is an opt-in feature disabled by default.

### 24.5 Adding Analytics Modules

Analytics features (topic mastery tracking, difficulty progression, time-to-solve trends) can be added as new consumers of the `StatisticsUpdatedEvent` domain event and as new screens in the desktop application. The domain event system ensures that analytics modules are fully decoupled from the sync pipeline.

### 24.6 Future IDE Plugin

A future IDE plugin (for VS Code, IntelliJ IDEA) could submit solutions to the same local backend HTTP API used by the browser extension. Because the API contract is platform-agnostic, no backend changes are required. The IDE plugin would implement the same payload format as the browser extension. The backend would treat it as any other client.

---

## 25. Extension Responsibilities

The browser extension is a lightweight, focused component. Its sole purpose is to observe coding platform pages, detect accepted submissions, extract raw metadata, and forward that metadata to the local backend. The extension contains no business logic, no persistence, and no awareness of the repository structure.

### 25.1 What the Extension Is Allowed to Do

- Inject content scripts into the pages of supported coding platforms.
- Observe DOM mutations to detect accepted submission verdicts.
- Read submission metadata (problem title, ID, URL, code, language, difficulty, tags) from the DOM.
- Package extracted metadata into a JSON payload conforming to the `SubmissionPayload` schema.
- Read the shared secret from extension local storage (where the desktop application has placed it during initialization).
- Send the payload to `http://127.0.0.1:{port}/api/v1/submissions` with the shared secret header.
- Store undelivered payloads in browser extension local storage if the backend is unreachable, and retry delivery.
- Display a simple popup UI showing the connection status and the count of pending undelivered payloads.
- Display browser notifications if the backend is unreachable for an extended period.

### 25.2 What the Extension Is Strictly Forbidden From Doing

- Performing any Git operations.
- Calling the GitHub REST API.
- Accessing the local SQLite database.
- Computing statistics.
- Generating README content.
- Making decisions about folder structure or file naming.
- Normalizing or transforming submission metadata beyond packaging it into JSON.
- Storing submission history (beyond temporary buffering of undelivered payloads).
- Communicating with any server other than the local backend (`127.0.0.1`).

### 25.3 Content Script Structure

Each supported platform has exactly one dedicated content script. Content scripts share no code with each other beyond utility functions in `extension/src/shared/`. Each content script is responsible for:

- Registering the appropriate `MutationObserver` for its platform's verdict DOM node.
- Implementing the verdict detection logic specific to that platform's DOM structure.
- Implementing the metadata extraction logic specific to that platform.
- Sending the extracted payload to the service worker.

No content script may import code from another platform's content script.

---

## 26. Backend Responsibilities

The backend is the intelligence of RepoSync. It owns all business logic, all data persistence, all Git operations, all GitHub communication, and all orchestration. It is the single authoritative source for all system state.

### 26.1 Complete Responsibility List

| Responsibility | Engine / Layer |
|---|---|
| Authenticating extension requests (shared secret) | Security layer, API Controller |
| Validating submission payloads | Validation Engine |
| Normalizing platform-specific data into the domain model | Platform Adapter Registry |
| Detecting duplicate submissions | Service layer, Repository layer |
| Persisting submissions to the sync queue | Queue Engine |
| Managing queue item lifecycle and retry scheduling | Queue Engine |
| Orchestrating the sync workflow | Synchronization Engine |
| Writing solution files to the local working directory | Git Engine |
| Staging, committing, and pushing via JGit | Git Engine |
| Handling push conflicts and rebase | Git Engine |
| Communicating with the GitHub REST API | GitHub Engine |
| Managing GitHub credentials securely | Security layer, Token Storage |
| Computing aggregate statistics | Statistics Engine |
| Generating repository-level README content | README Generator |
| Generating problem-level README content | README Generator |
| Persisting all sync events to the activity log | Logging Engine |
| Sending domain events to the desktop via SSE | Event Publisher |
| Dispatching desktop notifications | Notification Engine |
| Managing all application settings | Settings Service, Repository layer |
| Managing Flyway database migrations | Flyway, startup lifecycle |
| Exposing the health-check endpoint | API Controller |

### 26.2 What the Backend Must Not Do

- Render any UI.
- Make decisions about how information is presented to the user.
- Directly communicate with the browser extension's internal storage.
- Perform operations on behalf of the user that the user has not explicitly authorized through settings.

---

## 27. Desktop Responsibilities

The JavaFX desktop application is the user's window into RepoSync. It presents information, accepts configuration, and reflects the state of the backend in real time. It contains no business logic and performs no Git, GitHub, or database operations directly.

### 27.1 Complete Responsibility List

| Responsibility | Component |
|---|---|
| Displaying the onboarding wizard on first launch | `OnboardingController` |
| Displaying the dashboard with sync status, stats, and activity feed | `DashboardController`, `DashboardViewModel` |
| Displaying the sync queue with real-time status updates | `QueueController`, `QueueViewModel` |
| Displaying the activity history with search and filter | `HistoryController`, `HistoryViewModel` |
| Displaying the statistics screen with charts | `StatisticsController`, `StatisticsViewModel` |
| Displaying and saving all application settings | `SettingsController`, `SettingsViewModel` |
| Displaying the logs / diagnostics screen | `LogsController` |
| Displaying the repository configuration screen | `RepositoryController` |
| Triggering manual retry of failed queue items (via backend API call) | `QueueController` |
| Managing the system tray icon and tooltip | `SystemTrayService` |
| Receiving domain events from the backend via SSE and updating ViewModels | `BackendEventClient` |
| Marshalling all UI updates to the JavaFX Application Thread | `Platform.runLater()` in event handlers |
| Applying the dark or light theme based on user preference | `ThemeService` |

### 27.2 What the Desktop Must Not Do

- Execute any Git operations (no JGit dependency in the desktop module).
- Call the GitHub REST API directly.
- Access the SQLite database directly (no JDBC or JPA dependency in the desktop module).
- Contain any business logic for validation, normalization, or synchronization.
- Modify the file system directly (other than saving user-selected export files such as diagnostic bundles).
- Hold the GitHub PAT in memory for longer than the single request that sends it to the backend for storage.

---

## 28. Maintainability Goals

RepoSync is designed to be maintained by a distributed open-source team. The following goals define the maintainability expectations that the architecture and codebase must meet.

### 28.1 Easy Debugging

- Every significant operation produces a structured log entry with a unique correlation ID that can be traced across the backend, database, and log file.
- Error messages surfaced in the dashboard include the correlation ID, allowing a user to provide it in a bug report and allowing a developer to locate the exact log entries.
- The diagnostic bundle export (§FR-071) provides all information needed to reproduce a reported issue without access to the user's machine.
- Log levels are configurable at runtime through the Settings screen, allowing verbose debug output to be enabled without restarting the application.

### 28.2 Predictable Package Structure

- A new contributor can navigate the codebase and locate any class within 30 seconds by following the naming and structural conventions in §12.
- Package names describe function, not implementation technology. A package named `sync` contains sync logic. A package named `spring` does not exist.
- No `util` or `helper` god-packages. Utility classes live in the package they serve.

### 28.3 Minimal Coupling

- The coupling between any two modules is formalized as an interface, an event, or an API contract. There are no informal couplings.
- Removing support for a platform requires deleting its adapter class and its content script. No other file requires modification.
- Changing the README template requires modifying only the README Generator. No other engine, service, or controller requires modification.

### 28.4 Easy Testing

- Every engine is independently testable in isolation using Mockito mocks for its dependencies.
- No engine depends on the running Spring context for unit tests. Spring integration tests are reserved for testing wiring, not business logic.
- Every `PlatformAdapter` implementation has a dedicated unit test that verifies normalization against a fixture payload captured from the real platform's DOM.
- The Git Engine is tested against a temporary local repository (JGit can operate entirely in memory or in a temp directory).
- The GitHub Engine is tested against a WireMock server that simulates the GitHub API.

### 28.5 Easy Onboarding for Contributors

- The `CONTRIBUTING.md` file explains the full contribution workflow: fork, branch, implement, test, document, submit.
- The `docs/05_Platform_Adapter_Guide.md` document provides a complete step-by-step guide to adding support for a new platform, including a template adapter class and a checklist.
- The project builds from source with a single command: `./gradlew build`.
- All required tools (JDK 21, Gradle wrapper) are either bundled or documented with installation instructions.
- A new contributor can add a new `PlatformAdapter`, write its unit tests, add its content script, and submit a pull request without needing to understand any other part of the codebase.

### 28.6 Readable Code

- Method names accurately describe what the method does. A reader should not need to read the method body to understand what it does from its name and Javadoc.
- No method exceeds 40 lines. Methods that grow beyond this are refactored into smaller, named sub-methods.
- No class exceeds 300 lines. Classes that grow beyond this are candidates for decomposition.
- Magic numbers and magic strings are absent from business logic. All such values are named constants.
- All boolean parameters are replaced with enums or named objects to avoid call-site ambiguity (`processSync(SubmissionDto, SyncMode.IMMEDIATE)` is preferred over `processSync(dto, true)`).

---

*End of Document — RepoSync Project Foundation v1.1.0*
