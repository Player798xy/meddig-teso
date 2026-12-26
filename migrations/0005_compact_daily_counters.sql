-- Migration 0005: Compact per-day JSON counter row for 8x-20x fewer D1 rows_written
-- Zero personal data (anonymous aggregated category counts only)

CREATE TABLE IF NOT EXISTS daily_compact_counts (
  day_num INTEGER PRIMARY KEY,
  counts_json TEXT NOT NULL DEFAULT '{}',
  updated_at TEXT NOT NULL
) WITHOUT ROWID;
