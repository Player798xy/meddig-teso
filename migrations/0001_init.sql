-- EU-jurisdiction D1 schema for anonymous community rarity counters
-- Zero personal data (no IP addresses, no user IDs, no cookies)

CREATE TABLE IF NOT EXISTS daily_answers (
  day_num INTEGER NOT NULL,
  category_id TEXT NOT NULL,
  canonical_key TEXT NOT NULL,
  display_label TEXT NOT NULL,
  hits INTEGER NOT NULL DEFAULT 1,
  PRIMARY KEY (day_num, category_id, canonical_key)
);

CREATE TABLE IF NOT EXISTS daily_category_totals (
  day_num INTEGER NOT NULL,
  category_id TEXT NOT NULL,
  total_submissions INTEGER NOT NULL DEFAULT 1,
  PRIMARY KEY (day_num, category_id)
);

CREATE INDEX IF NOT EXISTS idx_daily_answers_day_cat
  ON daily_answers (day_num, category_id);
