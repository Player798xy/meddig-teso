-- Migration 0002: Drop redundant index, convert daily_answers to WITHOUT ROWID
-- (preserving existing rows), and add non-public pending_answers table.
-- Zero personal data (no IP addresses, no user IDs, no cookies).

DROP INDEX IF EXISTS idx_daily_answers_day_cat;

CREATE TABLE daily_answers_v2 (
  day_num INTEGER NOT NULL,
  category_id TEXT NOT NULL,
  canonical_key TEXT NOT NULL,
  display_label TEXT NOT NULL,
  hits INTEGER NOT NULL DEFAULT 1,
  PRIMARY KEY (day_num, category_id, canonical_key)
) WITHOUT ROWID;

INSERT INTO daily_answers_v2 (day_num, category_id, canonical_key, display_label, hits)
SELECT day_num, category_id, canonical_key, display_label, hits
FROM daily_answers;

DROP TABLE daily_answers;
ALTER TABLE daily_answers_v2 RENAME TO daily_answers;

CREATE TABLE IF NOT EXISTS pending_answers (
  day_num INTEGER NOT NULL,
  category_id TEXT NOT NULL,
  canonical_key TEXT NOT NULL,
  raw_label TEXT NOT NULL DEFAULT '',
  hits INTEGER NOT NULL DEFAULT 1,
  PRIMARY KEY (day_num, category_id, canonical_key)
) WITHOUT ROWID;
