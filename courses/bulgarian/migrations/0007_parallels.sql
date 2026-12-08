-- One generic column for parallel-language notes, replacing a column per
-- language: {"he": true, "ru": false}. The old show_* columns stay in place
-- (SQLite can't drop them cheaply) but nothing reads them any more.
ALTER TABLE users ADD COLUMN parallels TEXT NOT NULL DEFAULT '{}';
UPDATE users SET parallels = json_object(
  'he', json(CASE WHEN show_hebrew = 1 THEN 'true' ELSE 'false' END),
  'ru', json(CASE WHEN show_russian = 1 THEN 'true' ELSE 'false' END)
);
