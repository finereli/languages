-- One generic column for parallel-language notes, replacing a column per
-- language: {"he": true, "ru": false, "bg": false}. The old show_* columns
-- stay in place (SQLite can't drop them cheaply) but nothing reads them any
-- more. The paywall's unlocked column and funnel_events table are likewise
-- left behind, unused, since the course is free now.
ALTER TABLE users ADD COLUMN parallels TEXT NOT NULL DEFAULT '{}';
UPDATE users SET parallels = json_object(
  'he', json(CASE WHEN show_hebrew = 1 THEN 'true' ELSE 'false' END),
  'ru', json(CASE WHEN show_russian = 1 THEN 'true' ELSE 'false' END),
  'bg', json(CASE WHEN show_bulgarian = 1 THEN 'true' ELSE 'false' END)
);
