-- Migration 0004: Persistent D1 cache for AI semantic validation verdicts.
-- Zero personal data (stores only category_id, normalized answer, verdict, canonical key/label, tier, provider).

CREATE TABLE IF NOT EXISTS ai_verdict_cache (
  category_id TEXT NOT NULL,
  norm_answer TEXT NOT NULL,
  valid INTEGER NOT NULL,
  canonical_key TEXT NOT NULL,
  canonical_label TEXT NOT NULL,
  tier INTEGER NOT NULL,
  reason TEXT NOT NULL DEFAULT '',
  provider TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL,
  PRIMARY KEY (category_id, norm_answer)
) WITHOUT ROWID;

CREATE INDEX IF NOT EXISTS idx_ai_verdict_canonical
  ON ai_verdict_cache (category_id, canonical_key)
  WHERE valid = 1;
