-- The full schema a new course starts from. Copy this file into the new
-- course's migrations/ as 0001_init.sql. Older courses reached the same
-- shape through their own migration history; their extra legacy columns
-- (show_hebrew, unlocked...) are unused.

CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  -- "guest:<hex>" for guest rows until they sign in with Google.
  google_sub TEXT UNIQUE NOT NULL,
  email TEXT NOT NULL,
  name TEXT,
  picture TEXT,
  is_guest INTEGER NOT NULL DEFAULT 0,
  -- Parallel-language note choices, {"he": true}. Absent = course default.
  parallels TEXT NOT NULL DEFAULT '{}',
  xp INTEGER NOT NULL DEFAULT 0,
  streak INTEGER NOT NULL DEFAULT 0,
  best_streak INTEGER NOT NULL DEFAULT 0,
  last_active_day TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE lesson_progress (
  user_id INTEGER NOT NULL REFERENCES users(id),
  lesson_id TEXT NOT NULL,
  next_item INTEGER NOT NULL DEFAULT 0,
  total_items INTEGER NOT NULL DEFAULT 0,
  correct INTEGER NOT NULL DEFAULT 0,
  wrong INTEGER NOT NULL DEFAULT 0,
  completed_at TEXT,
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (user_id, lesson_id)
);

CREATE INDEX idx_lesson_progress_user ON lesson_progress(user_id);

-- Per-item telemetry: the ground truth for where the course is too hard.
CREATE TABLE item_attempts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id),
  lesson_id TEXT NOT NULL,
  item_index INTEGER NOT NULL,
  item_type TEXT NOT NULL,
  outcome TEXT NOT NULL,
  attempts INTEGER NOT NULL DEFAULT 1,
  hint_used INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX idx_item_attempts_user_lesson ON item_attempts(user_id, lesson_id);

CREATE TABLE daily_stats (
  user_id INTEGER NOT NULL REFERENCES users(id),
  day TEXT NOT NULL,
  xp INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (user_id, day)
);
