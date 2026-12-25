-- The tutor's record of each learner (worker/record.ts), written by the
-- tutor itself with tools. It replaces the judge's evidence table, whose
-- rows stay where they are.

-- One row per thing logged about an idea. what: met, explained, used or
-- missed. seq is the learner's message it was logged after, day their local
-- date.
CREATE TABLE record (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_sub TEXT NOT NULL,
  lang TEXT NOT NULL,
  seq INTEGER NOT NULL,
  idea TEXT NOT NULL,
  what TEXT NOT NULL,
  note TEXT,
  day TEXT NOT NULL,
  created_at INTEGER NOT NULL
);
CREATE INDEX record_idea ON record (user_sub, lang, idea);

-- One learner's own version of a course's map: only the ideas the tutor
-- added, changed or took out for them. Everything else comes from the
-- course's graph, so improving that still reaches everyone.
CREATE TABLE map_changes (
  user_sub TEXT NOT NULL,
  lang TEXT NOT NULL,
  idea TEXT NOT NULL,
  name TEXT,
  needs TEXT,
  removed INTEGER NOT NULL DEFAULT 0,
  why TEXT,
  created_at INTEGER NOT NULL,
  PRIMARY KEY (user_sub, lang, idea)
);
