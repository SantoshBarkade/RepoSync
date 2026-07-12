CREATE TABLE platform (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    code TEXT NOT NULL UNIQUE,
    display_name TEXT NOT NULL,
    enabled INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE submission (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    platform_code TEXT NOT NULL,
    problem_slug TEXT NOT NULL,
    problem_title TEXT NOT NULL,
    difficulty TEXT,
    language TEXT NOT NULL,
    source_code TEXT NOT NULL,
    submission_url TEXT,
    status TEXT NOT NULL DEFAULT 'PENDING',
    error_message TEXT,
    file_path TEXT,
    commit_hash TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    synced_at TEXT,
    UNIQUE(platform_code, problem_slug, language)
);

CREATE TABLE sync_queue (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    submission_id INTEGER NOT NULL REFERENCES submission(id),
    attempts INTEGER NOT NULL DEFAULT 0,
    next_attempt_at TEXT,
    status TEXT NOT NULL DEFAULT 'QUEUED',
    last_error TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE sync_log (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    submission_id INTEGER REFERENCES submission(id),
    level TEXT NOT NULL,
    category TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE settings (
    key TEXT PRIMARY KEY,
    value TEXT
);

INSERT INTO platform (code, display_name) VALUES
 ('leetcode','LeetCode'),
 ('gfg','GeeksforGeeks'),
 ('hackerrank','HackerRank'),
 ('codeforces','Codeforces'),
 ('atcoder','AtCoder'),
 ('interviewbit','InterviewBit'),
 ('codechef','CodeChef'),
 ('code360','Coding Ninjas / Code360');
