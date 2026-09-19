-- Paywall: modules 2-7 are gated behind a one-time unlock. Everyone who
-- used the app before the paywall existed is grandfathered in for free.
ALTER TABLE users ADD COLUMN unlocked INTEGER NOT NULL DEFAULT 0;
UPDATE users SET unlocked = 1;

-- Ad-funnel instrumentation: landing / signed_in / exercise_first /
-- module1_complete / checkout_started (client) and unlock (webhook),
-- each carrying whatever UTM tags were present when the anon id was
-- first seen, so cost-per-step can be broken down by ad campaign.
CREATE TABLE funnel_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  anon_id TEXT NOT NULL,
  user_id INTEGER REFERENCES users(id),
  type TEXT NOT NULL,
  utm_source TEXT,
  utm_campaign TEXT,
  utm_content TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX idx_funnel_events_type ON funnel_events(type);
CREATE INDEX idx_funnel_events_anon ON funnel_events(anon_id);
