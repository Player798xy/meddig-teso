-- Migration 0003: Historical category priors and immutable daily finalized snapshots.
-- Zero personal data (no IP addresses, no user IDs, no cookies, no tokens).

CREATE TABLE IF NOT EXISTS category_history (
  category_id TEXT NOT NULL,
  canonical_key TEXT NOT NULL,
  hits INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (category_id, canonical_key)
) WITHOUT ROWID;

CREATE TABLE IF NOT EXISTS category_history_totals (
  category_id TEXT NOT NULL,
  total_submissions INTEGER NOT NULL DEFAULT 0,
  days_counted INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (category_id)
) WITHOUT ROWID;

CREATE TABLE IF NOT EXISTS daily_final (
  day_num INTEGER NOT NULL,
  finalized_at TEXT NOT NULL,
  snapshot_json TEXT NOT NULL,
  PRIMARY KEY (day_num)
) WITHOUT ROWID;
