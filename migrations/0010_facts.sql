-- Facts worth knowing by heart (14 × 17), one row each time one is asked or
-- comes up (worker/facts.ts). They're too many and too small for the map of
-- ideas, so they have a list of their own.
-- what: right or missed, from a drill; recalled, worked_out or missed, from
-- a lesson. seq is the learner's message it came from, day their local date.
CREATE TABLE facts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_sub TEXT NOT NULL,
  lang TEXT NOT NULL,
  seq INTEGER NOT NULL,
  fact TEXT NOT NULL,
  source TEXT NOT NULL, -- drill or lesson
  what TEXT NOT NULL,
  seconds REAL, -- in a drill, unless they left the app in the middle
  note TEXT, -- what they said instead, or the tutor's line about it
  day TEXT NOT NULL,
  created_at INTEGER NOT NULL
);
CREATE INDEX facts_fact ON facts (user_sub, lang, fact);
