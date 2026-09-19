-- Guest mode: a session cookie is issued on first visit, before any login,
-- backed by a real users row (is_guest=1) so it reuses every existing
-- progress/xp/streak/settings table as-is. Signing in with Google later
-- graduates that same row (google_sub attached, is_guest cleared) instead
-- of starting a second account, so nothing already done is lost.
ALTER TABLE users ADD COLUMN is_guest INTEGER NOT NULL DEFAULT 0;
