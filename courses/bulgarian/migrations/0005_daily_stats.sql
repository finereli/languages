CREATE TABLE daily_stats (
  user_id INTEGER NOT NULL REFERENCES users(id),
  day TEXT NOT NULL,
  xp INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (user_id, day)
);
