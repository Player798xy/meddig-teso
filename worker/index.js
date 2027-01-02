import shared from '../rarity-shared.js';

const {
  PRIOR_WEIGHT,
  HISTORY_MIN_SUBMISSIONS,
  stripParens,
  normalizeText,
  getCanonicalKey,
  computeRarityPercent,
  computeBayesianRarity,
  getTierPriorPct,
  resolvePriorPct,
  computeEffectiveRarity,
  mapRarityPctToTier
} = shared;

export {
  PRIOR_WEIGHT,
  HISTORY_MIN_SUBMISSIONS,
  stripParens,
  normalizeText,
  getCanonicalKey,
  computeRarityPercent,
  computeBayesianRarity,
  getTierPriorPct,
  resolvePriorPct,
  computeEffectiveRarity,
  mapRarityPctToTier
};

const EPOCH_UTC = Date.UTC(2026, 10, 1); // 2026-11-01 (Day #1)
const BUDAPEST_TZ = 'Europe/Budapest';
const WIKIMEDIA_UA = 'MeddigTeso/2.2 (https://github.com/Player798xy/meddig-teso)';
const TURNSTILE_SITEVERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
const TURNSTILE_EXPECTED_ACTION = 'daily_submit';
const SNAPSHOT_CACHE_TTL_SEC = 60;
const FINAL_CACHE_TTL_SEC = 604800; // 7 days immutable cache
const FINAL_NOT_FOUND_CACHE_TTL_SEC = 300;
const MAX_HISTORY_KEYS_PER_CATEGORY = 100;
const MAX_BATCH_PAYLOAD_BYTES = 8192;
const MAX_DAY_CACHE_ENTRIES = 32;
const YESTERDAY_GRACE_MINUTES = 30;
const CONTROL_CHARS_RE = /[\x00-\x1F\x7F]/g;
const HAS_CONTROL_CHARS_RE = /[\x00-\x1F\x7F]/;
const COMPACT_FLUSH_SUBMISSIONS = 15;
const COMPACT_FLUSH_DELAY_MS = 5000;
const COMPACT_CAS_MAX_ATTEMPTS = 5;

// Per-category cache version bump to bypass stale verdicts without SQL migrations
const AI_CACHE_CATEGORY_VERSION = {
  wiki_reneszansz_muvesz: 'v2',
  wiki_alpok_karpatok: 'v2'
};

function getAiCacheCategoryId(categoryId) {
  return Object.prototype.hasOwnProperty.call(AI_CACHE_CATEGORY_VERSION, categoryId)
    ? (categoryId + ':' + AI_CACHE_CATEGORY_VERSION[categoryId])
    : categoryId;
}

const WORKER_META_DISAMBIG_P31 = new Set([
  'Q4167410', // Wikimedia disambiguation page
  'Q13406463', // Wikimedia list article
  'Q11266439', // Wikimedia template
  'Q4167836', // Wikimedia category
  'Q14204246' // Wikimedia project page
]);

const WORKER_PERSON_ALLOWED_NON_PERSON_CATS = new Set([
  'hu_zene', 'jat_vilag_zenekar', 'hu_mese', 'jat_karakter',
  'jat_szuperhos', 'jat_keresztnev', 'kviz_istenseg', 'kviz_urkutatas',
  'wiki_rock_metal'
]);

const WORKER_STRICT_TOPIC_CLAIMS = {
  currency: { p31: ['Q8142', 'Q41429', 'Q13479982', 'Q41207', 'Q47433', 'Q11105360', 'Q2586431', 'Q60965524', 'Q1643989', 'Q1368'] },
  country: { p31: ['Q6256', 'Q3624078', 'Q7275'] },
  world_country: { p31: ['Q6256', 'Q3624078', 'Q7275'] },
  language: { p31: ['Q34770', 'Q33742', 'Q1288568', 'Q33215'] },
  chemistry: { p31: ['Q11344', 'Q11173'] },
  nobel: { p166: ['Q7191', 'Q38104', 'Q44585', 'Q80061', 'Q37922', 'Q35637', 'Q47170'] },
  dog: { p31: ['Q39367'] },
  dino: { p31: ['Q16521', 'Q23038290'] }
};

function extractChanges(res) {
  return Number((res && res.meta && res.meta.changes) || 0);
}

function extractWdClaimQids(entity, propId) {
  const list = entity && entity.claims && Array.isArray(entity.claims[propId])
    ? entity.claims[propId]
    : [];
  const out = [];
  for (const stmt of list) {
    const id = stmt && stmt.mainsnak && stmt.mainsnak.datavalue && stmt.mainsnak.datavalue.value && stmt.mainsnak.datavalue.value.id;
    if (typeof id === 'string') out.push(id);
  }
  return out;
}

const compactTableSupportCache = new WeakMap();
const pendingCompactBuffer = new Map(); // dayNum -> { submissions, counts: Map<catId, Map<key, number>>, pending: Map<catId, Map<key, { label, hits }>>, flushScheduled }
const lastCompactFlushAt = new Map();

export function clearCompactCounterState() {
  pendingCompactBuffer.clear();
  lastCompactFlushAt.clear();
}

async function hasCompactCountersTable(db) {
  if (!db || typeof db.prepare !== 'function') return false;
  if (compactTableSupportCache.has(db)) return compactTableSupportCache.get(db);
  let supported = false;
  try {
    const stmt = db.prepare(
      "SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'daily_compact_counts' LIMIT 1"
    );
    const rows = typeof stmt.all === 'function'
      ? extractResultsFromBatchItem(await stmt.all())
      : (typeof db.batch === 'function' ? extractResultsFromBatchItem((await db.batch([stmt]))[0]) : []);
    supported = Array.isArray(rows) && rows.length > 0;
  } catch (_) {
    supported = false;
  }
  compactTableSupportCache.set(db, supported);
  return supported;
}

function getOrCreateCompactBuffer(dayNum) {
  let buf = pendingCompactBuffer.get(dayNum);
  if (!buf) {
    buf = {
      submissions: 0,
      counts: new Map(),
      pending: new Map(),
      flushScheduled: false
    };
    pendingCompactBuffer.set(dayNum, buf);
  }
  return buf;
}

function addCompactCount(buf, categoryId, canonicalKey, delta = 1) {
  let catMap = buf.counts.get(categoryId);
  if (!catMap) {
    catMap = new Map();
    buf.counts.set(categoryId, catMap);
  }
  catMap.set(canonicalKey, (catMap.get(canonicalKey) || 0) + delta);
}

function addCompactPending(buf, categoryId, canonicalKey, label, delta = 1) {
  let catMap = buf.pending.get(categoryId);
  if (!catMap) {
    catMap = new Map();
    buf.pending.set(categoryId, catMap);
  }
  const prev = catMap.get(canonicalKey);
  if (prev) {
    prev.hits += delta;
    if (!prev.label && label) prev.label = label;
  } else {
    catMap.set(canonicalKey, { label: label || '', hits: delta });
  }
}

export async function flushCompactBufferForDay(dayNum, env, now = new Date()) {
  const d = Math.floor(Number(dayNum));
  if (!Number.isInteger(d) || d < 1 || !env || !env.DB) return { flushed: false, rowsWritten: 0 };
  const buf = pendingCompactBuffer.get(d);
  if (!buf) return { flushed: false, rowsWritten: 0 };
  if (buf.counts.size === 0 && buf.pending.size === 0) {
    pendingCompactBuffer.delete(d);
    return { flushed: false, rowsWritten: 0 };
  }

  // Atomically detach snapshot so concurrent arrivals buffer cleanly into a fresh entry
  pendingCompactBuffer.delete(d);
  const ts = (now instanceof Date ? now : new Date()).toISOString();
  const stmts = [];

  try {
    let compactWritten = false;
    if (buf.counts.size > 0) {
      let casCommitted = false;
      for (let attempt = 0; attempt < COMPACT_CAS_MAX_ATTEMPTS; attempt++) {
        const selStmt = env.DB.prepare('SELECT counts_json, updated_at FROM daily_compact_counts WHERE day_num = ?').bind(d);
        const selRows = typeof selStmt.all === 'function'
          ? extractResultsFromBatchItem(await selStmt.all())
          : extractResultsFromBatchItem((await env.DB.batch([selStmt]))[0]);
        const nextUpdatedAt = `${ts}#${attempt}:${Math.random().toString(36).slice(2, 10)}`;

        if (!selRows || selRows.length === 0) {
          const initObj = {};
          for (const [catId, keyMap] of buf.counts.entries()) {
            const bucket = {};
            for (const [key, delta] of keyMap.entries()) {
              bucket[key] = Math.max(0, Math.floor(delta));
            }
            initObj[catId] = bucket;
          }
          const insStmt = env.DB.prepare(
            'INSERT OR IGNORE INTO daily_compact_counts (day_num, counts_json, updated_at) VALUES (?, ?, ?)'
          ).bind(d, JSON.stringify(initObj), nextUpdatedAt);
          const insRes = typeof insStmt.run === 'function'
            ? await insStmt.run()
            : (await env.DB.batch([insStmt]))[0];
          if (extractChanges(insRes) === 1) {
            casCommitted = true;
            break;
          }
          continue;
        }

        const prevRow = selRows[0];
        const prevUpdatedAt = typeof prevRow.updated_at === 'string' ? prevRow.updated_at : '';
        let currentObj = {};
        if (typeof prevRow.counts_json === 'string') {
          try {
            const parsed = JSON.parse(prevRow.counts_json);
            if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
              currentObj = parsed;
            }
          } catch (_) {}
        }
        for (const [catId, keyMap] of buf.counts.entries()) {
          const bucket = (currentObj[catId] && typeof currentObj[catId] === 'object' && !Array.isArray(currentObj[catId]))
            ? currentObj[catId]
            : {};
          for (const [key, delta] of keyMap.entries()) {
            bucket[key] = Math.max(0, Math.floor((Number(bucket[key]) || 0) + delta));
          }
          currentObj[catId] = bucket;
        }

        const updStmt = env.DB.prepare(
          'UPDATE daily_compact_counts SET counts_json = ?, updated_at = ? WHERE day_num = ? AND updated_at = ?'
        ).bind(JSON.stringify(currentObj), nextUpdatedAt, d, prevUpdatedAt);
        const updRes = typeof updStmt.run === 'function'
          ? await updStmt.run()
          : (await env.DB.batch([updStmt]))[0];
        if (extractChanges(updRes) === 1) {
          casCommitted = true;
          break;
        }
      }

      if (!casCommitted) {
        throw new Error('compact_cas_contention');
      }
      compactWritten = true;
    }

    for (const [catId, keyMap] of buf.pending.entries()) {
      for (const [key, entry] of keyMap.entries()) {
        stmts.push(
          env.DB.prepare(
            'INSERT INTO pending_answers (day_num, category_id, canonical_key, raw_label, hits) VALUES (?, ?, ?, ?, ?) ON CONFLICT(day_num, category_id, canonical_key) DO UPDATE SET hits = hits + excluded.hits'
          ).bind(d, catId, key, entry.label || '', Math.max(1, Math.floor(entry.hits)))
        );
      }
    }

    if (stmts.length > 0) {
      await env.DB.batch(stmts);
    }
    const rowsWritten = (compactWritten ? 1 : 0) + stmts.length;
    if (rowsWritten > 0) {
      lastCompactFlushAt.set(d, (now instanceof Date ? now : new Date()).getTime());
    }
    return { flushed: true, rowsWritten };
  } catch (err) {
    // Re-merge deltas back into buffer so transient D1 glitches don't lose votes
    const target = getOrCreateCompactBuffer(d);
    target.submissions += buf.submissions;
    for (const [catId, keyMap] of buf.counts.entries()) {
      for (const [key, delta] of keyMap.entries()) {
        addCompactCount(target, catId, key, delta);
      }
    }
    for (const [catId, keyMap] of buf.pending.entries()) {
      for (const [key, entry] of keyMap.entries()) {
        addCompactPending(target, catId, key, entry.label, entry.hits);
      }
    }
    logEvent('error', {
      event: 'compact_flush_error',
      dayNum: d,
      error: err instanceof Error ? err.message : String(err)
    });
    return { flushed: false, rowsWritten: 0, error: err instanceof Error ? err.message : String(err) };
  }
}

let cachedHmacSecretStr = null;
let cachedHmacKeyPromise = null;
let ephemeralFallbackSaltBytes = null;

export const SECURITY_HEADERS = {
  'Content-Security-Policy':
    "default-src 'self'; script-src 'self' https://challenges.cloudflare.com https://static.cloudflareinsights.com; frame-src https://challenges.cloudflare.com; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self' https://challenges.cloudflare.com https://cloudflareinsights.com https://hu.wikipedia.org https://en.wikipedia.org https://www.wikidata.org https://wikimedia.org; frame-ancestors 'none'; base-uri 'self';",
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), interest-cohort=()'
};

const dayLookupCache = new Map();

export function clearDayLookupCache() {
  dayLookupCache.clear();
}

export function getBudapestDateTimeParts(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: BUDAPEST_TZ,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23'
  }).formatToParts(now);
  const map = Object.fromEntries(parts.map(p => [p.type, p.value]));
  const rawHour = Number(map.hour);
  return {
    year: Number(map.year),
    month: Number(map.month),
    day: Number(map.day),
    hour: rawHour === 24 ? 0 : rawHour,
    minute: Number(map.minute),
    second: Number(map.second)
  };
}

export function getCurrentBudapestDayNum(now = new Date()) {
  const p = getBudapestDateTimeParts(now);
  const midnightUtc = Date.UTC(p.year, p.month - 1, p.day);
  return Math.max(1, Math.floor((midnightUtc - EPOCH_UTC) / 86400000) + 1);
}

export function isSubmitDayAllowed(dayNum, now = new Date()) {
  if (!Number.isInteger(dayNum) || dayNum < 1) return false;
  const p = getBudapestDateTimeParts(now);
  const todayNum = Math.max(1, Math.floor((Date.UTC(p.year, p.month - 1, p.day) - EPOCH_UTC) / 86400000) + 1);
  if (dayNum === todayNum) return true;
  if (dayNum === todayNum - 1 && p.hour === 0 && p.minute < YESTERDAY_GRACE_MINUTES) {
    return true;
  }
  return false;
}

export function isAllowedWikimediaUrl(rawUrl) {
  if (typeof rawUrl !== 'string' || rawUrl.length === 0 || rawUrl.length > 2048) {
    return false;
  }
  let parsed;
  try {
    parsed = new URL(rawUrl);
  } catch (_) {
    return false;
  }
  if (parsed.protocol !== 'https:') return false;
  if (parsed.username || parsed.password || parsed.port) return false;
  if (parsed.pathname.includes('..') || parsed.pathname.includes('%2e%2e') || parsed.pathname.includes('%2E%2E')) {
    return false;
  }

  const host = parsed.hostname.toLowerCase();
  if (
    (host === 'hu.wikipedia.org' || host === 'en.wikipedia.org' || host === 'www.wikidata.org') &&
    parsed.pathname === '/w/api.php'
  ) {
    return true;
  }
  if (
    host === 'wikimedia.org' &&
    parsed.pathname.startsWith('/api/rest_v1/metrics/pageviews/')
  ) {
    return true;
  }
  return false;
}

function sanitizeLabel(raw, maxLen = 80) {
  if (typeof raw !== 'string') return '';
  return raw.replace(CONTROL_CHARS_RE, '').replace(/\s+/g, ' ').trim().slice(0, maxLen);
}

export function buildDayLookup(dayJson) {
  if (
    !dayJson ||
    typeof dayJson !== 'object' ||
    (dayJson.schemaVersion !== 1 && dayJson.schemaVersion !== 2) ||
    !Array.isArray(dayJson.categories)
  ) {
    return null;
  }

  const categories = [];
  const byCategoryId = new Map();

  for (const cat of dayJson.categories) {
    if (!cat || typeof cat !== 'object' || typeof cat.id !== 'string' || !cat.id) continue;
    const allowedKeysObj = (cat.canonicalKeys && typeof cat.canonicalKeys === 'object') ? cat.canonicalKeys : {};
    const keyToInfo = new Map();
    const tierExamples = {};

    // Derive verified display labels and priors strictly from tiers["1".."7"]
    if (cat.tiers && typeof cat.tiers === 'object') {
      for (let t = 1; t <= 7; t++) {
        const rawList = cat.tiers[String(t)] !== undefined ? cat.tiers[String(t)] : cat.tiers[t];
        if (typeof rawList !== 'string' || !rawList) continue;
        const items = rawList.split('|');
        for (const rawItem of items) {
          const item = rawItem.trim();
          if (!item) continue;
          const displayLabel = stripParens(item) || item;
          if (!tierExamples[t]) tierExamples[t] = [];
          if (tierExamples[t].length < 3 && !tierExamples[t].includes(displayLabel)) {
            tierExamples[t].push(displayLabel);
          }
          const key = getCanonicalKey(cat.id, item, null);
          if (!keyToInfo.has(key)) {
            const hasAllowed = Object.prototype.hasOwnProperty.call(allowedKeysObj, key);
            const tierNum = hasAllowed ? Number(allowedKeysObj[key]) : t;
            const resolvedTier = Number.isInteger(tierNum) && tierNum >= 1 && tierNum <= 7 ? tierNum : t;
            keyToInfo.set(key, {
              displayLabel,
              tier: resolvedTier,
              priorPct: computeRarityPercent(cat.id, item, resolvedTier)
            });
          }
        }
      }
    }

    // Check aliases as secondary source for display labels (still restricted to canonicalKeys)
    if (cat.aliases && typeof cat.aliases === 'object') {
      for (const aliasTarget of Object.values(cat.aliases)) {
        if (typeof aliasTarget !== 'string' || !aliasTarget.trim()) continue;
        const item = aliasTarget.trim();
        const key = getCanonicalKey(cat.id, item, null);
        if (!Object.prototype.hasOwnProperty.call(allowedKeysObj, key) || keyToInfo.has(key)) continue;
        const tierNum = Number(allowedKeysObj[key]);
        const resolvedTier = Number.isInteger(tierNum) && tierNum >= 1 && tierNum <= 7 ? tierNum : 4;
        const displayLabel = stripParens(item) || item;
        keyToInfo.set(key, {
          displayLabel,
          tier: resolvedTier,
          priorPct: computeRarityPercent(cat.id, item, resolvedTier)
        });
      }
    }

    // Fallback for any remaining key present in canonicalKeys (supports schemaVersion 2 optional labels map)
    const explicitLabels = (cat.labels && typeof cat.labels === 'object') ? cat.labels : null;
    for (const [key, rawTier] of Object.entries(allowedKeysObj)) {
      if (keyToInfo.has(key)) continue;
      const tierNum = Number(rawTier);
      const resolvedTier = Number.isInteger(tierNum) && tierNum >= 1 && tierNum <= 7 ? tierNum : 4;
      const fallbackLabel = (explicitLabels && typeof explicitLabels[key] === 'string' && explicitLabels[key].trim())
        ? explicitLabels[key].trim()
        : (key.startsWith('norm:') ? key.slice(5) : key);
      keyToInfo.set(key, {
        displayLabel: fallbackLabel,
        tier: resolvedTier,
        priorPct: computeRarityPercent(cat.id, fallbackLabel, resolvedTier)
      });
    }

    const entry = {
      id: cat.id,
      topicTag: typeof cat.topicTag === 'string' ? cat.topicTag : null,
      prompt: cat.prompt || '',
      hint: cat.hint || '',
      person: Boolean(cat.person),
      closedSet: Boolean(cat.closedSet),
      tierExamples,
      keyToInfo
    };
    categories.push(entry);
    byCategoryId.set(cat.id, entry);
  }

  return {
    dayNum: Number(dayJson.dayNum),
    schemaVersion: dayJson.schemaVersion,
    categories,
    byCategoryId
  };
}

async function loadDayLookup(dayNum, env, baseUrl = 'https://meddig-teso.invalid') {
  if (!Number.isInteger(dayNum) || dayNum < 1) return null;
  if (dayLookupCache.has(dayNum)) {
    return dayLookupCache.get(dayNum);
  }
  if (!env || !env.ASSETS || typeof env.ASSETS.fetch !== 'function') {
    return null;
  }

  try {
    const assetUrl = new URL('/days/' + dayNum + '.json', baseUrl).toString();
    const assetReq = new Request(assetUrl, { method: 'GET' });
    const resp = await env.ASSETS.fetch(assetReq);
    if (!resp || !resp.ok) return null;
    const parsed = await resp.json();
    if (!parsed || Number(parsed.dayNum) !== dayNum) return null;
    const lookup = buildDayLookup(parsed);
    if (!lookup) return null;

    // Best-effort merge server-trusted static Daily Lexicon entries for non-closedSet categories
    try {
      const lexUrl = new URL('/days/' + dayNum + '-lexicon.json', baseUrl).toString();
      const lexResp = await env.ASSETS.fetch(new Request(lexUrl, { method: 'GET' }));
      if (lexResp && lexResp.ok) {
        const lex = await lexResp.json();
        if (lex && lex.schemaVersion === 1 && lex.categories && typeof lex.categories === 'object') {
          for (const [catId, catLex] of Object.entries(lex.categories)) {
            const catLookup = lookup.byCategoryId.get(catId);
            if (!catLookup || catLookup.closedSet || !catLex || !catLex.entries || typeof catLex.entries !== 'object') {
              continue;
            }
            for (const val of Object.values(catLex.entries)) {
              if (!Array.isArray(val) || typeof val[0] !== 'string' || !val[0].trim()) continue;
              const displayLabel = sanitizeLabel(stripParens(val[0]) || val[0], 80);
              if (!displayLabel) continue;
              const tierNum = Number(val[1]);
              const resolvedTier = Number.isInteger(tierNum) && tierNum >= 1 && tierNum <= 7 ? tierNum : 5;
              const key = getCanonicalKey(catId, displayLabel, null);
              if (!catLookup.keyToInfo.has(key)) {
                catLookup.keyToInfo.set(key, {
                  displayLabel,
                  tier: resolvedTier,
                  priorPct: computeRarityPercent(catId, displayLabel, resolvedTier)
                });
              }
            }
          }
        }
      }
    } catch (_) {}

    if (dayLookupCache.size >= MAX_DAY_CACHE_ENTRIES) {
      const oldestKey = dayLookupCache.keys().next().value;
      if (oldestKey !== undefined) dayLookupCache.delete(oldestKey);
    }
    dayLookupCache.set(dayNum, lookup);
    return lookup;
  } catch (_) {
    return null;
  }
}

export function validateSubmitBatchPayload(body, now = new Date()) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { ok: false, status: 400, error: 'invalid_json' };
  }

  const dayNum = Number(body.dayNum);
  if (!Number.isInteger(dayNum) || dayNum < 1) {
    return { ok: false, status: 400, error: 'invalid_day_num' };
  }
  if (!isSubmitDayAllowed(dayNum, now)) {
    return { ok: false, status: 400, error: 'day_out_of_window' };
  }

  const turnstileToken = typeof body.turnstileToken === 'string' ? body.turnstileToken.trim() : '';
  if (!turnstileToken || turnstileToken.length > 2048) {
    return { ok: false, status: 403, error: 'missing_turnstile_token' };
  }

  if (!Array.isArray(body.answers) || body.answers.length === 0 || body.answers.length > 8) {
    return { ok: false, status: 400, error: 'invalid_answers' };
  }

  const seenCats = new Set();
  const answers = [];
  for (const item of body.answers) {
    if (!item || typeof item !== 'object' || Array.isArray(item)) {
      return { ok: false, status: 400, error: 'invalid_answer_entry' };
    }
    const categoryId = typeof item.categoryId === 'string' ? item.categoryId.trim() : '';
    if (!categoryId || categoryId.length > 80 || !/^[a-z0-9_]+$/i.test(categoryId)) {
      return { ok: false, status: 400, error: 'invalid_category_id' };
    }
    if (seenCats.has(categoryId)) {
      return { ok: false, status: 400, error: 'duplicate_category_id' };
    }
    seenCats.add(categoryId);

    const canonicalKey = typeof item.canonicalKey === 'string' ? item.canonicalKey.trim() : '';
    if (!canonicalKey || canonicalKey.length > 120 || HAS_CONTROL_CHARS_RE.test(canonicalKey)) {
      return { ok: false, status: 400, error: 'invalid_canonical_key' };
    }

    const pendingLabel = sanitizeLabel(item.pendingLabel, 80);
    answers.push({ categoryId, canonicalKey, pendingLabel });
  }

  return {
    ok: true,
    value: { dayNum, turnstileToken, answers }
  };
}

async function getHmacKey(env) {
  const configuredSalt = env && typeof env.RATE_LIMIT_SALT === 'string'
    ? env.RATE_LIMIT_SALT.trim()
    : '';
  const cacheId = configuredSalt ? 'env:' + configuredSalt : 'ephemeral';
  if (cachedHmacSecretStr === cacheId && cachedHmacKeyPromise) {
    return cachedHmacKeyPromise;
  }

  let keyBytes;
  if (configuredSalt) {
    keyBytes = new TextEncoder().encode(configuredSalt);
  } else {
    if (!ephemeralFallbackSaltBytes) {
      ephemeralFallbackSaltBytes = new Uint8Array(32);
      crypto.getRandomValues(ephemeralFallbackSaltBytes);
    }
    keyBytes = ephemeralFallbackSaltBytes;
  }

  cachedHmacSecretStr = cacheId;
  cachedHmacKeyPromise = crypto.subtle.importKey(
    'raw',
    keyBytes,
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  return cachedHmacKeyPromise;
}

export async function computeEphemeralRateKey(request, env) {
  const rawIp = request.headers.get('CF-Connecting-IP') || '';
  if (!rawIp) return 'anon';
  try {
    if (
      typeof crypto !== 'undefined' &&
      crypto.subtle &&
      typeof crypto.subtle.importKey === 'function' &&
      typeof crypto.subtle.sign === 'function'
    ) {
      const key = await getHmacKey(env);
      const data = new TextEncoder().encode(rawIp);
      const sig = await crypto.subtle.sign('HMAC', key, data);
      const bytes = new Uint8Array(sig);
      let hex = '';
      for (let i = 0; i < 8; i++) {
        hex += bytes[i].toString(16).padStart(2, '0');
      }
      return 'h:' + hex;
    }
  } catch (_) {}
  return 'anon';
}

function getAllowedTurnstileHostnames(request, env) {
  const configured = env && typeof env.TURNSTILE_HOSTNAMES === 'string'
    ? env.TURNSTILE_HOSTNAMES.split(',').map(h => h.trim().toLowerCase()).filter(Boolean)
    : [];
  if (configured.length > 0) {
    return new Set(configured);
  }
  try {
    return new Set([new URL(request.url).hostname.toLowerCase()]);
  } catch (_) {
    return new Set();
  }
}

async function verifyTurnstileToken(token, request, env, fetchImpl) {
  const secret = env && typeof env.TURNSTILE_SECRET_KEY === 'string' ? env.TURNSTILE_SECRET_KEY.trim() : '';
  if (!secret) {
    return { ok: false, status: 503, error: 'turnstile_not_configured' };
  }

  const allowedHostnames = getAllowedTurnstileHostnames(request, env);
  if (allowedHostnames.size === 0) {
    return { ok: false, status: 403, error: 'turnstile_failed' };
  }

  const formParams = new URLSearchParams({
    secret,
    response: token
  });
  const remoteIp = request.headers.get('CF-Connecting-IP');
  if (remoteIp) {
    formParams.set('remoteip', remoteIp);
  }

  let result;
  try {
    const resp = await fetchImpl(TURNSTILE_SITEVERIFY_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      signal: typeof AbortSignal !== 'undefined' && typeof AbortSignal.timeout === 'function'
        ? AbortSignal.timeout(8000)
        : undefined,
      body: formParams
    });
    if (!resp || !resp.ok) {
      let errorCodes = [];
      try {
        const errBody = resp ? await resp.json().catch(() => null) : null;
        if (errBody && Array.isArray(errBody['error-codes'])) {
          errorCodes = errBody['error-codes'].filter(c => typeof c === 'string').slice(0, 5);
        }
      } catch (_) {}
      logEvent('warn', {
        event: 'turnstile_rejected',
        reason: 'siteverify_http_error',
        siteverifyStatus: resp ? resp.status : 0,
        success: false,
        hostOk: false,
        actionOk: false,
        errorCodes
      });
      return { ok: false, status: 403, error: 'turnstile_failed' };
    }
    result = await resp.json();
  } catch (_) {
    logEvent('warn', {
      event: 'turnstile_rejected',
      reason: 'siteverify_network_or_json_error',
      siteverifyStatus: 0,
      success: false,
      hostOk: false,
      actionOk: false,
      errorCodes: []
    });
    return { ok: false, status: 403, error: 'turnstile_failed' };
  }

  const hostOk = Boolean(result && typeof result.hostname === 'string' && allowedHostnames.has(result.hostname.toLowerCase()));
  const actionOk = Boolean(result && result.action === TURNSTILE_EXPECTED_ACTION);
  if (!result || result.success !== true || !actionOk || !hostOk) {
    const errorCodes = (result && Array.isArray(result['error-codes']))
      ? result['error-codes'].filter(c => typeof c === 'string').slice(0, 5)
      : [];
    logEvent('warn', {
      event: 'turnstile_rejected',
      reason: !result || result.success !== true
        ? 'siteverify_failed'
        : (!actionOk ? 'action_mismatch' : 'hostname_mismatch'),
      siteverifyStatus: 200,
      success: Boolean(result && result.success === true),
      hostOk,
      actionOk,
      errorCodes
    });
    return { ok: false, status: 403, error: 'turnstile_failed' };
  }

  return { ok: true };
}

function jsonResponse(payload, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...SECURITY_HEADERS,
      ...extraHeaders
    }
  });
}

function logEvent(level, fields) {
  // GDPR: strictly structured logs with zero IP addresses, zero User-Agent, zero tokens, zero personal identifiers
  const line = JSON.stringify({
    ts: new Date().toISOString(),
    ...fields
  });
  if (level === 'error') {
    console.error(line);
  } else {
    console.log(line);
  }
}

function getEdgeCache(deps) {
  if (deps && deps.cache !== undefined) return deps.cache;
  return typeof caches !== 'undefined' && caches && caches.default ? caches.default : null;
}

function extractResultsFromBatchItem(item) {
  return (item && Array.isArray(item.results)) ? item.results : [];
}

async function querySnapshotBundle(db, dayNum, categoryIds) {
  const dailyStmt = db.prepare(
    'SELECT category_id, canonical_key, hits FROM daily_answers WHERE day_num = ?'
  ).bind(dayNum);

  if (!Array.isArray(categoryIds) || categoryIds.length === 0) {
    if (typeof dailyStmt.all === 'function') {
      const res = await dailyStmt.all();
      return { dailyRows: extractResultsFromBatchItem(res), histTotalsRows: [], histRows: [], aiVerifiedLabels: new Map() };
    }
    const batchRes = await db.batch([dailyStmt]);
    return { dailyRows: extractResultsFromBatchItem(batchRes && batchRes[0]), histTotalsRows: [], histRows: [], aiVerifiedLabels: new Map() };
  }

  const placeholders = categoryIds.map(() => '?').join(', ');
  const histTotalsStmt = db.prepare(
    `SELECT category_id, total_submissions, days_counted FROM category_history_totals WHERE category_id IN (${placeholders})`
  ).bind(...categoryIds);
  const histRowsStmt = db.prepare(
    `SELECT category_id, canonical_key, hits FROM category_history WHERE category_id IN (${placeholders})`
  ).bind(...categoryIds);

  let dailyRows = [];
  let histTotalsRows = [];
  let histRows = [];
  let loadedMain = false;

  try {
    if (typeof db.batch === 'function') {
      const batchRes = await db.batch([dailyStmt, histTotalsStmt, histRowsStmt]);
      dailyRows = extractResultsFromBatchItem(batchRes && batchRes[0]);
      histTotalsRows = extractResultsFromBatchItem(batchRes && batchRes[1]);
      histRows = extractResultsFromBatchItem(batchRes && batchRes[2]);
      loadedMain = true;
    }
  } catch (_) {
    // Graceful fallback if migration 0003 has not yet been applied
  }

  if (!loadedMain) {
    if (typeof dailyStmt.all === 'function') {
      dailyRows = extractResultsFromBatchItem(await dailyStmt.all());
    } else {
      const batchRes = await db.batch([dailyStmt]);
      dailyRows = extractResultsFromBatchItem(batchRes && batchRes[0]);
    }
  }

  // Optional: include D1-verified AI/Wikidata answers (migration 0004) in community distribution
  const aiVerifiedLabels = new Map();
  try {
    const cacheCatIdSet = new Set();
    for (const cid of categoryIds) {
      cacheCatIdSet.add(cid);
      cacheCatIdSet.add(getAiCacheCategoryId(cid));
    }
    const cacheCatIds = [...cacheCatIdSet];
    const cachePlaceholders = cacheCatIds.map(() => '?').join(', ');
    const aiStmt = db.prepare(
      `SELECT category_id, canonical_key, canonical_label FROM ai_verdict_cache WHERE valid = 1 AND category_id IN (${cachePlaceholders})`
    ).bind(...cacheCatIds);
    const aiRows = (typeof aiStmt.all === 'function')
      ? extractResultsFromBatchItem(await aiStmt.all())
      : extractResultsFromBatchItem((await db.batch([aiStmt]))[0]);
    for (const row of (aiRows || [])) {
      if (!row || typeof row.category_id !== 'string' || typeof row.canonical_key !== 'string') continue;
      if (typeof row.canonical_label !== 'string' || !row.canonical_label.trim()) continue;
      const baseCatId = row.category_id.split(':')[0];
      aiVerifiedLabels.set(baseCatId + '::' + row.canonical_key, row.canonical_label.trim());
    }
  } catch (_) {
    // Graceful fallback if migration 0004 has not yet been applied
  }

  // Merge compact per-day JSON counter row (migration 0005) + unflushed isolate deltas
  const mergedMap = new Map();
  const addMerged = (catId, key, delta) => {
    const hits = Math.max(0, Math.floor(Number(delta) || 0));
    if (hits <= 0) return;
    const mk = catId + '\u0000' + key;
    const prev = mergedMap.get(mk);
    if (prev) {
      prev.hits += hits;
    } else {
      mergedMap.set(mk, { category_id: catId, canonical_key: key, hits });
    }
  };
  for (const row of dailyRows) {
    if (!row || typeof row.category_id !== 'string' || typeof row.canonical_key !== 'string') continue;
    addMerged(row.category_id, row.canonical_key, row.hits);
  }
  try {
    const compactStmt = db.prepare('SELECT counts_json FROM daily_compact_counts WHERE day_num = ?').bind(dayNum);
    const compactRows = typeof compactStmt.all === 'function'
      ? extractResultsFromBatchItem(await compactStmt.all())
      : extractResultsFromBatchItem((await db.batch([compactStmt]))[0]);
    if (compactRows && compactRows.length > 0 && typeof compactRows[0].counts_json === 'string') {
      const parsed = JSON.parse(compactRows[0].counts_json);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        for (const [catId, bucket] of Object.entries(parsed)) {
          if (!bucket || typeof bucket !== 'object' || Array.isArray(bucket)) continue;
          for (const [key, hits] of Object.entries(bucket)) {
            addMerged(catId, key, hits);
          }
        }
      }
    }
  } catch (_) {
    // Graceful fallback if migration 0005 has not yet been applied
  }
  const liveBuf = pendingCompactBuffer.get(dayNum);
  if (liveBuf && liveBuf.counts.size > 0) {
    for (const [catId, keyMap] of liveBuf.counts.entries()) {
      for (const [key, hits] of keyMap.entries()) {
        addMerged(catId, key, hits);
      }
    }
  }
  const combinedDailyRows = [...mergedMap.values()];

  return { dailyRows: combinedDailyRows, histTotalsRows, histRows, aiVerifiedLabels };
}

function buildCategoriesDistributionPayload(dayLookup, dailyRows, histTotalsRows, histRows, aiVerifiedLabels) {
  const categories = Object.create(null);
  const aiLabels = aiVerifiedLabels instanceof Map ? aiVerifiedLabels : new Map();
  for (const cat of dayLookup.categories) {
    categories[cat.id] = {
      total: 0,
      counts: Object.create(null),
      labels: Object.create(null),
      historyTotal: 0,
      historyCounts: Object.create(null)
    };
  }

  for (const row of (histTotalsRows || [])) {
    if (!row || typeof row.category_id !== 'string') continue;
    const bucket = categories[row.category_id];
    if (!bucket) continue;
    bucket.historyTotal = Math.max(0, Math.floor(Number(row.total_submissions) || 0));
  }

  for (const row of (histRows || [])) {
    if (!row || typeof row.category_id !== 'string' || typeof row.canonical_key !== 'string') continue;
    const catLookup = dayLookup.byCategoryId.get(row.category_id);
    if (!catLookup) continue;
    const hasKnown = catLookup.keyToInfo.has(row.canonical_key) || aiLabels.has(row.category_id + '::' + row.canonical_key);
    if (!hasKnown) continue;
    const hits = Math.max(0, Math.floor(Number(row.hits) || 0));
    if (hits <= 0) continue;
    categories[row.category_id].historyCounts[row.canonical_key] = hits;
  }

  for (const row of (dailyRows || [])) {
    if (!row || typeof row.category_id !== 'string' || typeof row.canonical_key !== 'string') continue;
    const catLookup = dayLookup.byCategoryId.get(row.category_id);
    if (!catLookup) continue;
    const keyInfo = catLookup.keyToInfo.get(row.canonical_key);
    const aiLabel = !keyInfo ? aiLabels.get(row.category_id + '::' + row.canonical_key) : null;
    if (!keyInfo && !aiLabel) continue;
    const hits = Math.max(0, Math.floor(Number(row.hits) || 0));
    if (hits <= 0) continue;

    const bucket = categories[row.category_id];
    bucket.total += hits;
    bucket.counts[row.canonical_key] = (bucket.counts[row.canonical_key] || 0) + hits;
    // Always serve server-verified display label (from immutable day file or D1 AI cache), never from client
    bucket.labels[row.canonical_key] = keyInfo ? keyInfo.displayLabel : aiLabel;
  }

  return categories;
}

async function getCachedSnapshotPayload(dayNum, request, env, ctx, deps, options = {}) {
  const edgeCache = getEdgeCache(deps);
  const cacheKey = new Request('https://meddig-teso.invalid/api/rarity/snapshot?day=' + dayNum, { method: 'GET' });
  const bypassCache = Boolean(options && options.bypassCache === true);

  if (edgeCache && !bypassCache) {
    try {
      const cached = await edgeCache.match(cacheKey);
      if (cached) {
        const cachedPayload = await cached.json();
        return { ok: true, payload: cachedPayload, cacheStatus: 'HIT' };
      }
    } catch (_) {}
  }

  const dayLookup = await loadDayLookup(dayNum, env, request.url);
  if (!dayLookup) {
    return { ok: false, status: 404, error: 'day_not_found' };
  }

  const catIds = dayLookup.categories.map(c => c.id);
  const { dailyRows, histTotalsRows, histRows, aiVerifiedLabels } = await querySnapshotBundle(env.DB, dayNum, catIds);
  const categories = buildCategoriesDistributionPayload(dayLookup, dailyRows, histTotalsRows, histRows, aiVerifiedLabels);

  const payload = { ok: true, dayNum, categories };

  if (edgeCache) {
    const cacheResp = new Response(JSON.stringify(payload), {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': `public, max-age=${SNAPSHOT_CACHE_TTL_SEC}, s-maxage=${SNAPSHOT_CACHE_TTL_SEC}`
      }
    });
    if (bypassCache) {
      try {
        await edgeCache.put(cacheKey, cacheResp);
      } catch (_) {}
    } else if (ctx && typeof ctx.waitUntil === 'function') {
      ctx.waitUntil(edgeCache.put(cacheKey, cacheResp));
    }
  }

  return { ok: true, payload, cacheStatus: 'MISS' };
}

export async function finalizeDay(dayNum, env, deps = {}) {
  const d = Math.floor(Number(dayNum));
  if (!Number.isInteger(d) || d < 1) {
    return { ok: false, error: 'invalid_day_num', rowsWritten: 0 };
  }
  if (!env || !env.DB) {
    return { ok: false, error: 'db_unavailable', rowsWritten: 0 };
  }

  // Step A: Idempotency check — never double-finalize or double-count history
  const existingStmt = env.DB.prepare('SELECT day_num FROM daily_final WHERE day_num = ?').bind(d);
  let existingRows = [];
  if (typeof existingStmt.all === 'function') {
    existingRows = extractResultsFromBatchItem(await existingStmt.all());
  } else {
    const res = await env.DB.batch([existingStmt]);
    existingRows = extractResultsFromBatchItem(res && res[0]);
  }
  if (existingRows.length > 0) {
    return { ok: true, alreadyFinalized: true, dayNum: d, rowsWritten: 0 };
  }

  // Step B: Load immutable day lookup
  const dayLookup = await loadDayLookup(d, env, deps.baseUrl || 'https://meddig-teso.invalid');
  if (!dayLookup) {
    return { ok: false, error: 'day_not_found', dayNum: d, rowsWritten: 0 };
  }

  // Flush any buffered compact writes for this day before reading final snapshot
  await flushCompactBufferForDay(d, env, deps.now instanceof Date ? deps.now : new Date());

  // Step C: Read day answers + historical priors BEFORE adding dayNum
  const catIds = dayLookup.categories.map(c => c.id);
  const { dailyRows, histTotalsRows, histRows, aiVerifiedLabels } = await querySnapshotBundle(env.DB, d, catIds);
  const categories = buildCategoriesDistributionPayload(dayLookup, dailyRows, histTotalsRows, histRows, aiVerifiedLabels);

  const finalizedAt = (deps.now instanceof Date ? deps.now : new Date()).toISOString();
  const finalPayload = {
    ok: true,
    dayNum: d,
    finalizedAt,
    categories
  };

  // Step D: Single atomic batch — plain INSERT into daily_final guarantees zero double-count
  const stmts = [
    env.DB.prepare(
      'INSERT INTO daily_final (day_num, finalized_at, snapshot_json) VALUES (?, ?, ?)'
    ).bind(d, finalizedAt, JSON.stringify(finalPayload))
  ];

  for (const cat of dayLookup.categories) {
    const bucket = categories[cat.id];
    if (!bucket || bucket.total <= 0) continue;

    stmts.push(
      env.DB.prepare(
        'INSERT INTO category_history_totals (category_id, total_submissions, days_counted) VALUES (?, ?, 1) ON CONFLICT(category_id) DO UPDATE SET total_submissions = total_submissions + excluded.total_submissions, days_counted = days_counted + 1'
      ).bind(cat.id, bucket.total)
    );

    const sortedKeys = Object.entries(bucket.counts)
      .filter(([, hits]) => Number(hits) > 0)
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, MAX_HISTORY_KEYS_PER_CATEGORY);

    for (const [canonicalKey, hits] of sortedKeys) {
      stmts.push(
        env.DB.prepare(
          'INSERT INTO category_history (category_id, canonical_key, hits) VALUES (?, ?, ?) ON CONFLICT(category_id, canonical_key) DO UPDATE SET hits = hits + excluded.hits'
        ).bind(cat.id, canonicalKey, Math.floor(hits))
      );
    }
  }

  try {
    await env.DB.batch(stmts);
    return {
      ok: true,
      alreadyFinalized: false,
      dayNum: d,
      finalizedAt,
      rowsWritten: stmts.length
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    // If a concurrent invocation inserted daily_final first, treat as idempotent success
    if (/UNIQUE constraint failed/i.test(msg) && /daily_final/i.test(msg)) {
      return { ok: true, alreadyFinalized: true, dayNum: d, rowsWritten: 0 };
    }
    throw err;
  }
}

export async function handleScheduled(controller, env, ctx, deps = {}) {
  const now = deps.now instanceof Date
    ? deps.now
    : (controller && typeof controller.scheduledTime === 'number' ? new Date(controller.scheduledTime) : new Date());
  const todayNum = getCurrentBudapestDayNum(now);
  const targets = [];
  if (todayNum - 1 >= 1) targets.push(todayNum - 1);
  if (todayNum - 2 >= 1) targets.push(todayNum - 2);

  const results = [];
  for (const targetDay of targets) {
    try {
      const res = await finalizeDay(targetDay, env, { ...deps, now });
      results.push(res);
      logEvent('info', {
        event: 'daily_finalize',
        dayNum: targetDay,
        ok: Boolean(res.ok),
        alreadyFinalized: Boolean(res.alreadyFinalized),
        rowsWritten: Number(res.rowsWritten) || 0,
        error: res.error || null
      });
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : String(err);
      results.push({ ok: false, dayNum: targetDay, error: errorMsg, rowsWritten: 0 });
      logEvent('error', {
        event: 'daily_finalize_error',
        dayNum: targetDay,
        error: errorMsg
      });
    }
  }
  return results;
}

async function handleRarityFinal(request, env, ctx, deps) {
  if (request.method !== 'GET') {
    return jsonResponse({ ok: false, error: 'method_not_allowed' }, 405, { Allow: 'GET' });
  }
  if (!env || !env.DB) {
    return jsonResponse({ ok: false, error: 'db_unavailable' }, 503);
  }

  const url = new URL(request.url);
  const dayNum = Number(url.searchParams.get('day'));
  if (!Number.isInteger(dayNum) || dayNum < 1) {
    return jsonResponse({ ok: false, error: 'invalid_day_num' }, 400);
  }

  const edgeCache = getEdgeCache(deps);
  const cacheKey = new Request('https://meddig-teso.invalid/api/rarity/final?day=' + dayNum, { method: 'GET' });

  if (edgeCache) {
    try {
      const cached = await edgeCache.match(cacheKey);
      if (cached) {
        const hitHeaders = new Headers(cached.headers);
        for (const [k, v] of Object.entries(SECURITY_HEADERS)) hitHeaders.set(k, v);
        hitHeaders.set('X-Rarity-Final-Cache', 'HIT');
        return new Response(cached.body, { status: cached.status, headers: hitHeaders });
      }
    } catch (_) {}
  }

  try {
    const stmt = env.DB.prepare('SELECT finalized_at, snapshot_json FROM daily_final WHERE day_num = ?').bind(dayNum);
    let rows = [];
    if (typeof stmt.all === 'function') {
      rows = extractResultsFromBatchItem(await stmt.all());
    } else {
      const batchRes = await env.DB.batch([stmt]);
      rows = extractResultsFromBatchItem(batchRes && batchRes[0]);
    }

    if (rows.length === 0) {
      return jsonResponse(
        { ok: false, error: 'not_finalized', dayNum },
        404,
        {
          'Cache-Control': `public, max-age=${FINAL_NOT_FOUND_CACHE_TTL_SEC}`,
          'X-Rarity-Final-Cache': 'MISS'
        }
      );
    }

    const row = rows[0];
    const parsed = JSON.parse(row.snapshot_json);
    const resp = jsonResponse(parsed, 200, {
      'Cache-Control': `public, max-age=${FINAL_CACHE_TTL_SEC}, s-maxage=${FINAL_CACHE_TTL_SEC}, immutable`,
      'X-Rarity-Final-Cache': 'MISS'
    });

    if (edgeCache && ctx && typeof ctx.waitUntil === 'function') {
      ctx.waitUntil(edgeCache.put(cacheKey, resp.clone()));
    }

    return resp;
  } catch (err) {
    logEvent('error', {
      event: 'rarity_final_error',
      error: err instanceof Error ? err.message : String(err)
    });
    return jsonResponse({ ok: false, error: 'db_error' }, 500, { 'Cache-Control': 'no-store' });
  }
}

export function canonicalizeWikimediaUrl(rawUrl) {
  const parsed = new URL(rawUrl);
  const entries = [...parsed.searchParams.entries()].sort((a, b) => {
    if (a[0] !== b[0]) return a[0] < b[0] ? -1 : 1;
    if (a[1] !== b[1]) return a[1] < b[1] ? -1 : 1;
    return 0;
  });
  parsed.search = '';
  for (const [k, v] of entries) {
    parsed.searchParams.append(k, v);
  }
  return parsed.toString();
}

async function handleWikiProxy(request, ctx, fetchImpl = fetch, deps = {}) {
  if (request.method !== 'GET') {
    return jsonResponse({ ok: false, error: 'method_not_allowed' }, 405, { Allow: 'GET' });
  }

  const reqUrl = new URL(request.url);
  const targetRaw = reqUrl.searchParams.get('url') || '';
  if (!isAllowedWikimediaUrl(targetRaw)) {
    return jsonResponse({ ok: false, error: 'invalid_target_url' }, 400);
  }

  const normalizedTarget = canonicalizeWikimediaUrl(targetRaw);
  const edgeCache = getEdgeCache(deps);
  const cacheKey = new Request(normalizedTarget, { method: 'GET' });

  if (edgeCache) {
    try {
      const cached = await edgeCache.match(cacheKey);
      if (cached) {
        const hitHeaders = new Headers(cached.headers);
        for (const [k, v] of Object.entries(SECURITY_HEADERS)) hitHeaders.set(k, v);
        hitHeaders.set('X-Wiki-Cache', 'HIT');
        return new Response(cached.body, { status: cached.status, headers: hitHeaders });
      }
    } catch (_) {}
  }

  try {
    // Deliberately omit all client IP / forwarded headers so player IP never reaches Wikimedia
    const upstream = await fetchImpl(normalizedTarget, {
      method: 'GET',
      headers: {
        'User-Agent': WIKIMEDIA_UA,
        'Accept': 'application/json'
      }
    });

    const respHeaders = new Headers({
      'Content-Type': upstream.headers.get('content-type') || 'application/json; charset=utf-8',
      'Cache-Control': upstream.ok ? 'public, max-age=604800, s-maxage=604800, stale-while-revalidate=86400' : 'no-store',
      'X-Wiki-Cache': 'MISS',
      ...SECURITY_HEADERS
    });

    const response = new Response(upstream.body, {
      status: upstream.status,
      headers: respHeaders
    });

    if (edgeCache && upstream.ok && ctx && typeof ctx.waitUntil === 'function') {
      ctx.waitUntil(edgeCache.put(cacheKey, response.clone()));
    }

    return response;
  } catch (err) {
    logEvent('error', {
      event: 'wiki_proxy_upstream_error',
      error: err instanceof Error ? err.message : String(err)
    });
    return jsonResponse({ ok: false, error: 'upstream_failed' }, 502);
  }
}

async function handleRaritySnapshot(request, env, ctx, deps) {
  if (request.method !== 'GET') {
    return jsonResponse({ ok: false, error: 'method_not_allowed' }, 405, { Allow: 'GET' });
  }
  if (!env || !env.DB) {
    return jsonResponse({ ok: false, error: 'db_unavailable' }, 503);
  }

  const url = new URL(request.url);
  const dayNum = Number(url.searchParams.get('day'));
  if (!Number.isInteger(dayNum) || dayNum < 1) {
    return jsonResponse({ ok: false, error: 'invalid_day_num' }, 400);
  }

  try {
    const snap = await getCachedSnapshotPayload(dayNum, request, env, ctx, deps);
    if (!snap.ok) {
      return jsonResponse({ ok: false, error: snap.error }, snap.status || 404, { 'Cache-Control': 'no-store' });
    }
    return jsonResponse(snap.payload, 200, {
      'Cache-Control': `public, max-age=${SNAPSHOT_CACHE_TTL_SEC}, s-maxage=${SNAPSHOT_CACHE_TTL_SEC}`,
      'X-Rarity-Cache': snap.cacheStatus
    });
  } catch (err) {
    logEvent('error', {
      event: 'rarity_snapshot_error',
      error: err instanceof Error ? err.message : String(err)
    });
    return jsonResponse({ ok: false, error: 'db_error' }, 500);
  }
}

async function handleRarityStats(request, env, ctx, deps) {
  if (request.method !== 'GET') {
    return jsonResponse({ ok: false, error: 'method_not_allowed' }, 405, { Allow: 'GET' });
  }
  if (!env || !env.DB) {
    return jsonResponse({ ok: false, error: 'db_unavailable' }, 503);
  }

  const url = new URL(request.url);
  const dayNum = Number(url.searchParams.get('day'));
  if (!Number.isInteger(dayNum) || dayNum < 1) {
    return jsonResponse({ ok: false, error: 'invalid_day_num' }, 400);
  }
  const categoryId = (url.searchParams.get('category') || '').trim();
  if (categoryId && (categoryId.length > 80 || !/^[a-z0-9_]+$/i.test(categoryId))) {
    return jsonResponse({ ok: false, error: 'invalid_category_id' }, 400);
  }

  try {
    const snap = await getCachedSnapshotPayload(dayNum, request, env, ctx, deps);
    if (!snap.ok) {
      return jsonResponse({ ok: false, error: snap.error }, snap.status || 404, { 'Cache-Control': 'no-store' });
    }

    const cats = snap.payload.categories || {};
    const targetIds = categoryId
      ? (Object.prototype.hasOwnProperty.call(cats, categoryId) ? [categoryId] : [])
      : Object.keys(cats).sort();

    const totals = [];
    const answers = [];
    for (const cid of targetIds) {
      const bucket = cats[cid];
      if (!bucket) continue;
      const total = Number(bucket.total) || 0;
      if (total > 0 || categoryId) {
        totals.push({ category_id: cid, total_submissions: total });
      }
      const counts = bucket.counts || {};
      const labels = bucket.labels || {};
      const rows = Object.keys(counts).map((key) => ({
        category_id: cid,
        canonical_key: key,
        display_label: labels[key] || key,
        hits: Number(counts[key]) || 0
      }));
      rows.sort((a, b) => b.hits - a.hits);
      const perCatLimit = categoryId ? 100 : 250;
      for (const r of rows.slice(0, perCatLimit)) {
        answers.push(r);
      }
    }

    const trimmedAnswers = categoryId ? answers.slice(0, 100) : answers.slice(0, 250);
    return jsonResponse({
      ok: true,
      dayNum,
      totals,
      answers: trimmedAnswers
    }, 200, {
      'Cache-Control': `public, max-age=${SNAPSHOT_CACHE_TTL_SEC}, s-maxage=${SNAPSHOT_CACHE_TTL_SEC}`,
      'X-Rarity-Cache': snap.cacheStatus
    });
  } catch (err) {
    logEvent('error', {
      event: 'rarity_stats_error',
      error: err instanceof Error ? err.message : String(err)
    });
    return jsonResponse({ ok: false, error: 'db_error' }, 500);
  }
}

function isValidWikidataEntityForCategory(entity, catLookup) {
  if (!entity || typeof entity !== 'object' || entity.missing !== undefined) return false;
  const isHuCat = String(catLookup.id || '').startsWith('hu_');
  const huTitle = entity.sitelinks && entity.sitelinks.huwiki && entity.sitelinks.huwiki.title;
  const enTitle = entity.sitelinks && entity.sitelinks.enwiki && entity.sitelinks.enwiki.title;
  if (isHuCat && !huTitle) return false;
  if (!huTitle && !enTitle) return false;

  const p31 = extractWdClaimQids(entity, 'P31');
  if (p31.some(q => WORKER_META_DISAMBIG_P31.has(q))) return false;
  if (!catLookup.person && !WORKER_PERSON_ALLOWED_NON_PERSON_CATS.has(catLookup.id) && p31.includes('Q5')) {
    return false;
  }

  const strictRule = catLookup.topicTag && Object.prototype.hasOwnProperty.call(WORKER_STRICT_TOPIC_CLAIMS, catLookup.topicTag)
    ? WORKER_STRICT_TOPIC_CLAIMS[catLookup.topicTag]
    : null;
  if (strictRule && p31.length > 0) {
    const p279 = extractWdClaimQids(entity, 'P279');
    const p166 = extractWdClaimQids(entity, 'P166');
    const okByP166 = Array.isArray(strictRule.p166) && p166.some(q => strictRule.p166.includes(q));
    const okByP31 = Array.isArray(strictRule.p31) && p31.concat(p279).some(q => strictRule.p31.includes(q));
    if (!okByP166 && !okByP31) return false;
  }

  return true;
}

async function verifyWikidataEntitiesBatch(unknownWdItems, dayLookup, env, ctx, fetchImpl, deps) {
  const verified = new Map(); // `${categoryId}::${canonicalKey}` -> { targetKey, displayLabel, persistKey, qid, shouldPersist }
  if (!Array.isArray(unknownWdItems) || unknownWdItems.length === 0) return verified;

  const edgeCache = getEdgeCache(deps);
  const entitiesByQid = new Map();
  const missingQids = [];
  const seenMissing = new Set();

  for (const item of unknownWdItems) {
    const qid = item.qid;
    if (entitiesByQid.has(qid) || seenMissing.has(qid)) continue;
    if (edgeCache) {
      try {
        const cacheKey = new Request('https://meddig-teso.invalid/api/wikidata-entity-v1/' + qid, { method: 'GET' });
        const cached = await edgeCache.match(cacheKey);
        if (cached && cached.ok) {
          const parsed = await cached.json();
          if (parsed && typeof parsed === 'object') {
            entitiesByQid.set(qid, parsed);
            continue;
          }
        }
      } catch (_) {}
    }
    seenMissing.add(qid);
    missingQids.push(qid);
  }

  if (missingQids.length > 0 && typeof fetchImpl === 'function') {
    const wdUrl =
      'https://www.wikidata.org/w/api.php?action=wbgetentities&ids=' +
      encodeURIComponent(missingQids.slice(0, 8).join('|')) +
      '&props=labels|sitelinks|claims&languages=hu|en&format=json';
    try {
      const resp = await fetchImpl(wdUrl, {
        method: 'GET',
        headers: {
          'User-Agent': WIKIMEDIA_UA,
          'Accept': 'application/json'
        },
        signal: typeof AbortSignal !== 'undefined' && typeof AbortSignal.timeout === 'function'
          ? AbortSignal.timeout(2500)
          : undefined
      });
      if (resp && resp.ok) {
        const data = await resp.json().catch(() => null);
        if (data && data.entities && typeof data.entities === 'object') {
          for (const [rawId, ent] of Object.entries(data.entities)) {
            const qid = String(rawId || '').toUpperCase();
            if (!/^Q\d+$/.test(qid) || !ent || typeof ent !== 'object') continue;
            entitiesByQid.set(qid, ent);
            if (edgeCache) {
              const cacheReq = new Request('https://meddig-teso.invalid/api/wikidata-entity-v1/' + qid, { method: 'GET' });
              const cacheResp = new Response(JSON.stringify(ent), {
                status: 200,
                headers: {
                  'Content-Type': 'application/json; charset=utf-8',
                  'Cache-Control': 'public, max-age=604800'
                }
              });
              if (ctx && typeof ctx.waitUntil === 'function') {
                ctx.waitUntil(edgeCache.put(cacheReq, cacheResp));
              } else {
                try { await edgeCache.put(cacheReq, cacheResp); } catch (_) {}
              }
            }
          }
        }
      }
    } catch (_) {
      // Fail-safe: leave missing QIDs unverified so they fall back to pending_answers
    }
  }

  for (const item of unknownWdItems) {
    const catLookup = dayLookup.byCategoryId.get(item.categoryId);
    if (!catLookup || catLookup.closedSet) continue;
    const entity = entitiesByQid.get(item.qid);
    if (!entity || !isValidWikidataEntityForCategory(entity, catLookup)) continue;

    const huwikiTitle = entity.sitelinks && entity.sitelinks.huwiki && entity.sitelinks.huwiki.title;
    const huLabel = entity.labels && entity.labels.hu && entity.labels.hu.value;
    const enwikiTitle = entity.sitelinks && entity.sitelinks.enwiki && entity.sitelinks.enwiki.title;
    const enLabel = entity.labels && entity.labels.en && entity.labels.en.value;
    const serverLabel = sanitizeLabel(stripParens(huwikiTitle || huLabel || enwikiTitle || enLabel || ''), 80);
    if (!serverLabel) continue;

    const normKey = getCanonicalKey(item.categoryId, serverLabel, null);
    const mapKey = item.categoryId + '::' + item.canonicalKey;
    if (catLookup.keyToInfo.has(normKey)) {
      const known = catLookup.keyToInfo.get(normKey);
      verified.set(mapKey, {
        targetKey: normKey,
        displayLabel: known.displayLabel,
        qid: item.qid,
        shouldPersist: false
      });
    } else {
      const wdKey = 'wd:' + item.qid;
      verified.set(mapKey, {
        targetKey: wdKey,
        displayLabel: serverLabel,
        qid: item.qid,
        shouldPersist: true
      });
    }
  }

  return verified;
}

async function handleRaritySubmitBatch(request, env, ctx = null, now = new Date(), fetchImpl = fetch, deps = {}) {
  if (request.method !== 'POST') {
    return jsonResponse({ ok: false, error: 'method_not_allowed' }, 405, { Allow: 'POST' });
  }
  if (!env || !env.DB) {
    return jsonResponse({ ok: false, error: 'db_unavailable' }, 503);
  }

  if (env.SUBMIT_RATE_LIMITER && typeof env.SUBMIT_RATE_LIMITER.limit === 'function') {
    try {
      const rateKey = await computeEphemeralRateKey(request, env);
      const limitRes = await env.SUBMIT_RATE_LIMITER.limit({ key: rateKey });
      if (!limitRes || !limitRes.success) {
        return jsonResponse(
          { ok: false, error: 'rate_limited' },
          429,
          { 'Retry-After': '60', 'Cache-Control': 'no-store' }
        );
      }
    } catch (_) {
      // Fail open on rate limiter internal glitch; Turnstile + payload validation still protect D1
    }
  }

  const contentLengthHeader = request.headers.get('content-length');
  if (contentLengthHeader !== null && Number(contentLengthHeader) > MAX_BATCH_PAYLOAD_BYTES) {
    return jsonResponse({ ok: false, error: 'payload_too_large' }, 413, { 'Cache-Control': 'no-store' });
  }

  let rawText;
  try {
    rawText = await request.text();
  } catch (_) {
    return jsonResponse({ ok: false, error: 'invalid_json' }, 400, { 'Cache-Control': 'no-store' });
  }
  if (new TextEncoder().encode(rawText).byteLength > MAX_BATCH_PAYLOAD_BYTES) {
    return jsonResponse({ ok: false, error: 'payload_too_large' }, 413, { 'Cache-Control': 'no-store' });
  }

  let body;
  try {
    body = JSON.parse(rawText);
  } catch (_) {
    return jsonResponse({ ok: false, error: 'invalid_json' }, 400, { 'Cache-Control': 'no-store' });
  }

  const validation = validateSubmitBatchPayload(body, now);
  if (!validation.ok) {
    const errStatus = validation.status || 400;
    logEvent('info', { event: 'submit_batch_rejected', error: validation.error, status: errStatus });
    return jsonResponse({ ok: false, error: validation.error }, errStatus, { 'Cache-Control': 'no-store' });
  }

  const { dayNum, turnstileToken, answers } = validation.value;

  const dayLookup = await loadDayLookup(dayNum, env, request.url);
  if (!dayLookup) {
    logEvent('info', { event: 'submit_batch_rejected', error: 'day_not_found', status: 404 });
    return jsonResponse({ ok: false, error: 'day_not_found' }, 404, { 'Cache-Control': 'no-store' });
  }

  for (const ans of answers) {
    if (!dayLookup.byCategoryId.has(ans.categoryId)) {
      logEvent('info', { event: 'submit_batch_rejected', error: 'unknown_category_id', status: 400 });
      return jsonResponse({ ok: false, error: 'unknown_category_id' }, 400, { 'Cache-Control': 'no-store' });
    }
  }

  const turnstileRes = await verifyTurnstileToken(turnstileToken, request, env, fetchImpl);
  if (!turnstileRes.ok) {
    const tsStatus = turnstileRes.status || 403;
    logEvent('info', { event: 'submit_batch_rejected', error: turnstileRes.error, status: tsStatus });
    return jsonResponse({ ok: false, error: turnstileRes.error }, tsStatus, { 'Cache-Control': 'no-store' });
  }

  const useCompact = await hasCompactCountersTable(env.DB);
  const stmts = [];
  const compactKnown = [];
  const compactPending = [];
  const pendingWdVerify = [];
  let acceptedKnown = 0;
  let acceptedPending = 0;

  // Batch D1 AI/Wikidata verdict cache lookup for unknown answers (eliminates N+1 SELECTs)
  const aiVerifiedByPair = new Map();
  const unknownPairs = [];
  const seenUnknownPair = new Set();
  for (const ans of answers) {
    const catLookup = dayLookup.byCategoryId.get(ans.categoryId);
    if (!catLookup || catLookup.keyToInfo.has(ans.canonicalKey)) continue;
    const cacheCatId = getAiCacheCategoryId(ans.categoryId);
    const pairKey = cacheCatId + '::' + ans.canonicalKey;
    if (seenUnknownPair.has(pairKey)) continue;
    seenUnknownPair.add(pairKey);
    unknownPairs.push({ cacheCatId, canonicalKey: ans.canonicalKey });
  }
  if (unknownPairs.length > 0 && env && env.DB) {
    try {
      const whereParts = unknownPairs.map(() => '(category_id = ? AND canonical_key = ?)');
      const bindArgs = [];
      for (const pair of unknownPairs) {
        bindArgs.push(pair.cacheCatId, pair.canonicalKey);
      }
      const aiStmt = env.DB.prepare(
        `SELECT category_id, canonical_key, canonical_label, tier FROM ai_verdict_cache WHERE valid = 1 AND (${whereParts.join(' OR ')})`
      ).bind(...bindArgs);
      const rows = (typeof aiStmt.all === 'function')
        ? extractResultsFromBatchItem(await aiStmt.all())
        : extractResultsFromBatchItem((await env.DB.batch([aiStmt]))[0]);
      if (Array.isArray(rows)) {
        for (const row of rows) {
          if (row && typeof row.canonical_label === 'string' && row.canonical_label.trim()) {
            aiVerifiedByPair.set(String(row.category_id) + '::' + String(row.canonical_key), row);
          }
        }
      }
    } catch (_) {}
  }

  for (const ans of answers) {
    const catLookup = dayLookup.byCategoryId.get(ans.categoryId);
    const known = catLookup.keyToInfo.get(ans.canonicalKey);
    if (known) {
      acceptedKnown += 1;
      if (useCompact) {
        compactKnown.push({ categoryId: ans.categoryId, canonicalKey: ans.canonicalKey });
      } else {
        stmts.push(
          env.DB.prepare(
            'INSERT INTO daily_answers (day_num, category_id, canonical_key, display_label, hits) VALUES (?, ?, ?, ?, 1) ON CONFLICT(day_num, category_id, canonical_key) DO UPDATE SET hits = hits + 1'
          ).bind(dayNum, ans.categoryId, ans.canonicalKey, known.displayLabel)
        );
      }
    } else {
      const cacheCatId = getAiCacheCategoryId(ans.categoryId);
      const aiVerified = aiVerifiedByPair.get(cacheCatId + '::' + ans.canonicalKey) || null;

      if (aiVerified) {
        acceptedKnown += 1;
        if (useCompact) {
          compactKnown.push({ categoryId: ans.categoryId, canonicalKey: ans.canonicalKey });
        } else {
          stmts.push(
            env.DB.prepare(
              'INSERT INTO daily_answers (day_num, category_id, canonical_key, display_label, hits) VALUES (?, ?, ?, ?, 1) ON CONFLICT(day_num, category_id, canonical_key) DO UPDATE SET hits = hits + 1'
            ).bind(dayNum, ans.categoryId, ans.canonicalKey, aiVerified.canonical_label.trim())
          );
        }
      } else {
        const wdMatch = !catLookup.closedSet ? ans.canonicalKey.match(/^wd:(Q\d+)$/i) : null;
        if (wdMatch) {
          pendingWdVerify.push({
            categoryId: ans.categoryId,
            canonicalKey: ans.canonicalKey,
            qid: wdMatch[1].toUpperCase(),
            pendingLabel: ans.pendingLabel || ''
          });
        } else {
          acceptedPending += 1;
          if (useCompact) {
            compactPending.push({ categoryId: ans.categoryId, canonicalKey: ans.canonicalKey, label: ans.pendingLabel || '' });
          } else {
            stmts.push(
              env.DB.prepare(
                'INSERT INTO pending_answers (day_num, category_id, canonical_key, raw_label, hits) VALUES (?, ?, ?, ?, 1) ON CONFLICT(day_num, category_id, canonical_key) DO UPDATE SET hits = hits + 1'
              ).bind(dayNum, ans.categoryId, ans.canonicalKey, ans.pendingLabel || '')
            );
          }
        }
      }
    }
  }

  if (pendingWdVerify.length > 0) {
    const wdVerifiedMap = await verifyWikidataEntitiesBatch(pendingWdVerify, dayLookup, env, ctx, fetchImpl, deps);
    const persistIso = (now instanceof Date ? now : new Date()).toISOString();
    for (const item of pendingWdVerify) {
      const hit = wdVerifiedMap.get(item.categoryId + '::' + item.canonicalKey);
      if (hit) {
        acceptedKnown += 1;
        if (hit.shouldPersist) {
          try {
            const cacheCatId = getAiCacheCategoryId(item.categoryId);
            await env.DB.prepare(
              'INSERT OR REPLACE INTO ai_verdict_cache (category_id, norm_answer, valid, canonical_key, canonical_label, tier, reason, provider, created_at) VALUES (?, ?, 1, ?, ?, 5, ?, ?, ?)'
            ).bind(
              cacheCatId,
              hit.targetKey,
              hit.targetKey,
              hit.displayLabel,
              '',
              'wikidata',
              persistIso
            ).run();
          } catch (_) {}
        }
        if (useCompact) {
          compactKnown.push({ categoryId: item.categoryId, canonicalKey: hit.targetKey });
        } else {
          stmts.push(
            env.DB.prepare(
              'INSERT INTO daily_answers (day_num, category_id, canonical_key, display_label, hits) VALUES (?, ?, ?, ?, 1) ON CONFLICT(day_num, category_id, canonical_key) DO UPDATE SET hits = hits + 1'
            ).bind(dayNum, item.categoryId, hit.targetKey, hit.displayLabel)
          );
        }
      } else {
        acceptedPending += 1;
        if (useCompact) {
          compactPending.push({ categoryId: item.categoryId, canonicalKey: item.canonicalKey, label: item.pendingLabel });
        } else {
          stmts.push(
            env.DB.prepare(
              'INSERT INTO pending_answers (day_num, category_id, canonical_key, raw_label, hits) VALUES (?, ?, ?, ?, 1) ON CONFLICT(day_num, category_id, canonical_key) DO UPDATE SET hits = hits + 1'
            ).bind(dayNum, item.categoryId, item.canonicalKey, item.pendingLabel)
          );
        }
      }
    }
  }

  let didFlushFreshData = !useCompact;
  try {
    if (useCompact) {
      const buf = getOrCreateCompactBuffer(dayNum);
      buf.submissions += 1;
      for (const k of compactKnown) addCompactCount(buf, k.categoryId, k.canonicalKey, 1);
      for (const p of compactPending) addCompactPending(buf, p.categoryId, p.canonicalKey, p.label, 1);

      const flushDelayMs = typeof deps.flushDelayMs === 'number' ? deps.flushDelayMs : COMPACT_FLUSH_DELAY_MS;
      const nowMs = (now instanceof Date ? now : new Date()).getTime();
      const lastFlushMs = lastCompactFlushAt.get(dayNum) || 0;
      const isIdleInterval = !lastFlushMs || (nowMs - lastFlushMs) >= flushDelayMs;
      const shouldFlushNow =
        deps.flushImmediately === true ||
        (deps.flushImmediately !== false && isIdleInterval) ||
        buf.submissions >= COMPACT_FLUSH_SUBMISSIONS ||
        !ctx ||
        typeof ctx.waitUntil !== 'function';
      if (shouldFlushNow) {
        await flushCompactBufferForDay(dayNum, env, now);
        didFlushFreshData = true;
      } else if (!buf.flushScheduled) {
        buf.flushScheduled = true;
        ctx.waitUntil(
          new Promise(resolve => setTimeout(resolve, flushDelayMs))
            .then(() => flushCompactBufferForDay(dayNum, env, now))
        );
      }
    } else if (stmts.length > 0) {
      await env.DB.batch(stmts);
    }

    // Bypass snapshot Edge Cache only when fresh data was just flushed to D1;
    // during buffered high-traffic bursts, reuse the cached snapshot and overlay
    // in-memory pendingCompactBuffer deltas (0 extra D1 reads + instant live count).
    let snapshotPayload = null;
    try {
      const snap = await getCachedSnapshotPayload(dayNum, request, env, ctx, deps, { bypassCache: didFlushFreshData });
      if (snap && snap.ok && snap.payload) {
        snapshotPayload = snap.payload;
        if (!didFlushFreshData && snap.cacheStatus === 'HIT' && pendingCompactBuffer.has(dayNum)) {
          const buf = pendingCompactBuffer.get(dayNum);
          if (buf && buf.counts && buf.counts.size > 0 && snapshotPayload.categories) {
            const clonedCats = Object.create(null);
            for (const [cid, bucket] of Object.entries(snapshotPayload.categories)) {
              clonedCats[cid] = {
                ...bucket,
                counts: { ...(bucket.counts || {}) },
                labels: { ...(bucket.labels || {}) }
              };
            }
            for (const [cid, keyMap] of buf.counts.entries()) {
              const bucket = clonedCats[cid];
              if (!bucket || !keyMap) continue;
              const catLookup = dayLookup.byCategoryId.get(cid);
              const cacheCatId = getAiCacheCategoryId(cid);
              for (const [key, deltaHits] of keyMap.entries()) {
                const add = Math.max(0, Math.floor(Number(deltaHits) || 0));
                if (add <= 0) continue;
                bucket.total = (Number(bucket.total) || 0) + add;
                bucket.counts[key] = (Number(bucket.counts[key]) || 0) + add;
                if (!bucket.labels[key]) {
                  const keyInfo = catLookup && catLookup.keyToInfo ? catLookup.keyToInfo.get(key) : null;
                  const aiRow = aiVerifiedByPair.get(cacheCatId + '::' + key);
                  const lbl = keyInfo ? keyInfo.displayLabel : (aiRow ? String(aiRow.canonical_label || '').trim() : '');
                  if (lbl) bucket.labels[key] = lbl;
                }
              }
            }
            snapshotPayload = { ...snapshotPayload, categories: clonedCats };
          }
        }
      }
    } catch (_) {}

    return jsonResponse({
      ok: true,
      dayNum,
      acceptedKnown,
      acceptedPending,
      snapshot: snapshotPayload
    }, 200, { 'Cache-Control': 'no-store' });
  } catch (err) {
    logEvent('error', {
      event: 'rarity_submit_batch_db_error',
      error: err instanceof Error ? err.message : String(err)
    });
    return jsonResponse({ ok: false, error: 'db_error' }, 500, { 'Cache-Control': 'no-store' });
  }
}

const GEMINI_MODELS = [
  { id: 'gemini-3.5-flash-lite', timeoutMs: 5500 },
  { id: 'gemini-3.1-flash-lite-preview', timeoutMs: 3500 }
];

const WORKER_HU_HATNOTE_PARA_RE = /^(?:ez a szocikk|ha a(?:z)?\b|lasd meg\b|hasonlo cimmel|nem tevesztendo ossze|tovabbi jelentesei|az alabbi szocikk|a\s+[a-z0-9-]+\s+rovidites)/i;

function stripWorkerHuHatnotes(rawExtract) {
  const raw = String(rawExtract || '').trim();
  if (!raw) return '';
  const paragraphs = raw.split(/\n+/).map(p => p.trim()).filter(Boolean);
  let idx = 0;
  while (idx < paragraphs.length) {
    if (WORKER_HU_HATNOTE_PARA_RE.test(normalizeText(paragraphs[idx], false))) {
      idx += 1;
    } else {
      break;
    }
  }
  return paragraphs.slice(idx).join(' ').replace(/\s+/g, ' ').trim();
}

async function fetchWikimediaGrounding(answer, normAnswer, fetchImpl, edgeCache, ctx) {
  if (!answer || !normAnswer || typeof fetchImpl !== 'function') return '';
  const cacheReq = new Request(
    'https://meddig-teso.invalid/api/ai-grounding/v1/' + encodeURIComponent(normAnswer.slice(0, 120)),
    { method: 'GET' }
  );
  if (edgeCache) {
    try {
      const cached = await edgeCache.match(cacheReq);
      if (cached && cached.ok) {
        const parsed = await cached.json();
        if (parsed && typeof parsed.text === 'string') return parsed.text;
      }
    } catch (_) {}
  }

  const withTimeout = async (url) => {
    try {
      const resp = await fetchImpl(url, {
        method: 'GET',
        headers: { 'User-Agent': WIKIMEDIA_UA, 'Accept': 'application/json' },
        signal: typeof AbortSignal !== 'undefined' && typeof AbortSignal.timeout === 'function'
          ? AbortSignal.timeout(1200)
          : undefined
      });
      if (!resp || !resp.ok) return null;
      return await resp.json().catch(() => null);
    } catch (_) {
      return null;
    }
  };

  const huUrl =
    'https://hu.wikipedia.org/w/api.php?action=query&titles=' +
    encodeURIComponent(answer) +
    '&redirects=1&prop=extracts|categories|pageprops&exintro=1&explaintext=1&exsentences=2&clshow=!hidden&cllimit=10&format=json';
  const wdUrl =
    'https://www.wikidata.org/w/api.php?action=wbsearchentities&search=' +
    encodeURIComponent(answer) +
    '&language=en&uselang=en&limit=4&format=json';

  const [huData, wdData] = await Promise.all([withTimeout(huUrl), withTimeout(wdUrl)]);
  const huResponded = Boolean(huData && huData.query && huData.query.pages && typeof huData.query.pages === 'object');
  const wdResponded = Boolean(wdData && Array.isArray(wdData.search));
  if (!huResponded && !wdResponded) {
    return '';
  }

  const snippets = [];
  if (huResponded) {
    const pages = Object.values(huData.query.pages);
    for (const p of pages) {
      if (!p || p.missing !== undefined || Number(p.ns) !== 0 || !p.title) continue;
      if (p.pageprops && p.pageprops.disambiguation !== undefined) continue;
      const clean = stripWorkerHuHatnotes(p.extract || '').slice(0, 180);
      const cats = (Array.isArray(p.categories) ? p.categories : [])
        .map(c => (c && c.title ? String(c.title).replace(/^Kategória:/i, '').trim() : ''))
        .filter(Boolean)
        .slice(0, 5);
      const catPart = cats.length > 0 ? ` [${cats.join(', ')}]` : '';
      if (clean || catPart) {
        snippets.push(`HU Wikipédia (${p.title}): ${clean}${catPart}`.trim());
        break;
      }
    }
  }

  if (wdResponded) {
    const wdItems = [];
    for (const item of wdData.search) {
      if (!item || typeof item.label !== 'string') continue;
      const desc = typeof item.description === 'string' ? item.description.trim() : '';
      if (!desc) continue;
      wdItems.push(`${item.label} — ${desc}`);
      if (wdItems.length >= 3) break;
    }
    if (wdItems.length > 0) {
      snippets.push(`Wikidata: ${wdItems.join('; ')}`);
    }
  }

  const text = snippets.length > 0
    ? snippets.join(' | ').slice(0, 380)
    : 'Nincs közvetlen magyar Wikipédia- vagy Wikidata-találat erre a névre.';

  if (edgeCache) {
    const cacheResp = new Response(JSON.stringify({ text }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'public, max-age=604800'
      }
    });
    if (ctx && typeof ctx.waitUntil === 'function') {
      ctx.waitUntil(edgeCache.put(cacheReq, cacheResp));
    } else {
      try { await edgeCache.put(cacheReq, cacheResp); } catch (_) {}
    }
  }

  return text;
}

export function validateAiPayload(body) {
  if (!body || typeof body !== 'object') {
    return { ok: false, error: 'invalid_json' };
  }
  const dayNum = Number(body.dayNum);
  if (!Number.isInteger(dayNum) || dayNum < 1) {
    return { ok: false, error: 'invalid_day_num' };
  }
  const categoryId = typeof body.categoryId === 'string' ? body.categoryId.trim() : '';
  if (!categoryId || categoryId.length > 80 || !/^[a-z0-9_]+$/i.test(categoryId)) {
    return { ok: false, error: 'invalid_category_id' };
  }
  const answer = typeof body.answer === 'string' ? body.answer.trim() : '';
  if (!answer || answer.length > 120 || HAS_CONTROL_CHARS_RE.test(answer)) {
    return { ok: false, error: 'invalid_answer' };
  }
  return {
    ok: true,
    value: { dayNum, categoryId, answer }
  };
}

function buildSafeRejectFallback(text, catLookup) {
  if (/pontatlan|önmagában|teljes\s+név|vezetéknév|keresztnév|túl\s+általános|nem\s+egyértelmű|pontosíts|részletesebb/i.test(text)) {
    return ((catLookup && catLookup.person) || /(?:^|[\s([{"„,;:])név/i.test(text))
      ? 'A megadott név önmagában túl pontatlan, adj meg teljes nevet.'
      : 'A megadott válasz túl általános vagy pontatlan ehhez a kategóriához.';
  }
  if (catLookup && catLookup.closedSet) {
    return 'Ez a válasz nem szerepel a kategória hivatalos listájában.';
  }
  return 'Ez a válasz nem felel meg ennek a kategóriának.';
}

const AI_SPOILER_CUE_RES = [
  /(?:^|[\s([{"„,;:])pl\.?(?=$|[\s:),;])/i,
  /(?:^|[\s([{"„,;:])például(?=$|[\s:),;.!?])/i,
  /(?:^|[\s([{"„,;:])(?:helyette|helyettük|inkább|próbáld|javasolt|ajánlott|javaslom|ajánlom|érdemes|tipp(?:el)?|gondolhattál|gondoltál)(?=$|[\s)\]}"”,.;:!?])/i,
  /(?:lenne|volna)\s+(?:érvényes|helyes|jó|megfelelő|elfogadható|pontos)/i,
  /(?:érvényes|helyes|elfogadható|megfelelő)\s+(?:lenne|volna|válasz(?:ok)?\s*[:(])/i,
  /listá(?:n|ból)\s+(?:szerepel|van|pl|például|:)/i
];

export function sanitizeAiRejectionReason(rawReason, catLookup, normAnswer) {
  const text = sanitizeLabel(rawReason, 160);
  if (!text) return '';

  // 1. Explicit example / hint / suggestion cues
  for (const re of AI_SPOILER_CUE_RES) {
    if (re.test(text)) {
      return buildSafeRejectFallback(text, catLookup);
    }
  }

  const normReason = normalizeText(text, true);
  const paddedReason = ' ' + normReason + ' ';
  const userNorm = normalizeText(normAnswer || '', true);
  const paddedUser = ' ' + userNorm + ' ';

  // 2. Known-answer leak against category dictionary
  if (catLookup && catLookup.keyToInfo && typeof catLookup.keyToInfo.values === 'function') {
    for (const info of catLookup.keyToInfo.values()) {
      const normLabel = normalizeText((info && info.displayLabel) || '', true);
      if (!normLabel || normLabel.length < 3 || paddedUser.includes(' ' + normLabel + ' ')) {
        continue;
      }
      if (
        paddedReason.includes(' ' + normLabel + ' ') ||
        (normLabel.includes(' ') && normLabel.length >= 6 && paddedReason.includes(' ' + normLabel))
      ) {
        return buildSafeRejectFallback(text, catLookup);
      }
    }
  }

  // 3. Person-category partial-name completion leak (off-dictionary names)
  if (catLookup && catLookup.person && userNorm.length >= 3 && !userNorm.includes(' ')) {
    const capPairRe = /[A-ZÁÉÍÓÖŐÚÜŰ][a-záéíóöőúüű]{1,}(?:-[A-ZÁÉÍÓÖŐÚÜŰ][a-záéíóöőúüű]{1,})?\s+[A-ZÁÉÍÓÖŐÚÜŰ][a-záéíóöőúüű]{1,}/g;
    const pairs = text.match(capPairRe) || [];
    for (const pair of pairs) {
      const nm = normalizeText(pair, true);
      if (nm && nm !== userNorm && (' ' + nm + ' ').includes(' ' + userNorm + ' ')) {
        return buildSafeRejectFallback(text, catLookup);
      }
    }
  }

  // 4. Parenthetical proper-name leak
  const parens = text.match(/\([^)]{2,80}\)/g) || [];
  for (const paren of parens) {
    const capWords = paren.match(/[A-ZÁÉÍÓÖŐÚÜŰ][a-záéíóöőúüű]{2,}/g) || [];
    for (const word of capWords) {
      const nw = normalizeText(word, true);
      if (nw && !paddedUser.includes(' ' + nw + ' ')) {
        return buildSafeRejectFallback(text, catLookup);
      }
    }
  }

  return text;
}

function parseAiVerdict(rawText, fallbackAnswer) {
  const str = String(rawText || '').trim();
  if (!str) return null;
  const cleaned = str.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
  const match = cleaned.match(/\{[\s\S]*\}/);
  if (!match) return null;
  try {
    const parsed = JSON.parse(match[0]);
    if (typeof parsed.valid !== 'boolean') return null;
    const canonical = (typeof parsed.canonical === 'string' && parsed.canonical.trim())
      ? sanitizeLabel(parsed.canonical, 120)
      : sanitizeLabel(fallbackAnswer, 120);
    const tierNum = Number(parsed.tier);
    const tier = Number.isFinite(tierNum) ? Math.max(1, Math.min(7, Math.round(tierNum))) : 4;
    const reason = typeof parsed.reason === 'string' ? sanitizeLabel(parsed.reason, 160) : '';
    return { valid: parsed.valid, canonical: canonical || fallbackAnswer, tier, reason };
  } catch (_) {
    return null;
  }
}

async function runGeminiJudge(apiKey, systemPrompt, userPrompt, fallbackAnswer, fetchImpl) {
  for (const entry of GEMINI_MODELS) {
    const model = entry.id;
    const endpoint = 'https://generativelanguage.googleapis.com/v1beta/models/' + model + ':generateContent';
    const generationConfig = model.startsWith('gemini-3')
      ? {
          maxOutputTokens: 256,
          responseMimeType: 'application/json',
          thinkingConfig: { thinkingLevel: 'low' }
        }
      : {
          temperature: 0,
          maxOutputTokens: 256,
          responseMimeType: 'application/json'
        };
    try {
      const resp = await fetchImpl(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey
        },
        signal: typeof AbortSignal !== 'undefined' && typeof AbortSignal.timeout === 'function'
          ? AbortSignal.timeout(entry.timeoutMs)
          : undefined,
        body: JSON.stringify({
          system_instruction: { parts: [{ text: systemPrompt }] },
          contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
          generationConfig
        })
      });
      if (!resp || !resp.ok) {
        logEvent('warn', { event: 'ai_gemini_failed', model, status: resp ? resp.status : 0 });
        continue;
      }
      const data = await resp.json();
      const parts = (data && Array.isArray(data.candidates) && data.candidates[0] && data.candidates[0].content && Array.isArray(data.candidates[0].content.parts))
        ? data.candidates[0].content.parts
        : [];
      const text =
        parts.filter(p => p && !p.thought && typeof p.text === 'string').map(p => p.text).join('\n') ||
        parts.map(p => (p && typeof p.text === 'string' ? p.text : '')).join('\n');
      const verdict = parseAiVerdict(text, fallbackAnswer);
      if (verdict) {
        return { ...verdict, provider: 'gemini', model };
      }
      logEvent('warn', { event: 'ai_gemini_invalid_json', model });
    } catch (_) {
      logEvent('warn', { event: 'ai_gemini_error', model });
    }
  }
  return null;
}

function extractWorkersAiText(aiOut) {
  if (typeof aiOut === 'string') return aiOut;
  if (!aiOut || typeof aiOut !== 'object') return '';
  if (typeof aiOut.response === 'string') return aiOut.response;
  if (aiOut.result && typeof aiOut.result.response === 'string') return aiOut.result.response;
  if (Array.isArray(aiOut.choices) && aiOut.choices[0] && aiOut.choices[0].message && typeof aiOut.choices[0].message.content === 'string') {
    return aiOut.choices[0].message.content;
  }
  if (aiOut.result && Array.isArray(aiOut.result.choices) && aiOut.result.choices[0] && aiOut.result.choices[0].message && typeof aiOut.result.choices[0].message.content === 'string') {
    return aiOut.result.choices[0].message.content;
  }
  if (typeof aiOut.result === 'string') return aiOut.result;
  return '';
}

async function runWorkersAiJudge(aiBinding, systemPrompt, userPrompt, fallbackAnswer) {
  const models = [
    { id: '@cf/mistralai/mistral-small-3.1-24b-instruct', provider: 'cf_mistral' },
    { id: '@cf/ibm-granite/granite-4.0-h-micro', provider: 'cf_granite' },
    { id: '@cf/utter-project/eurollm-9b-it', provider: 'cf_eurollm' }
  ];
  for (const entry of models) {
    try {
      const aiOut = await aiBinding.run(entry.id, {
        temperature: 0,
        max_tokens: 256,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ]
      });
      const rawText = extractWorkersAiText(aiOut);
      const verdict = parseAiVerdict(rawText, fallbackAnswer);
      if (verdict) {
        return { ...verdict, provider: entry.provider, model: entry.id };
      }
    } catch (_) {
      logEvent('warn', { event: 'ai_workers_failed', model: entry.id });
    }
  }
  return null;
}

async function handleAiValidate(request, env, ctx, deps = {}) {
  if (request.method !== 'POST') {
    return jsonResponse({ ok: false, error: 'method_not_allowed' }, 405, { Allow: 'POST' });
  }

  const fetchImpl = deps.fetch || fetch;
  const now = deps.now || new Date();

  const contentLength = Number(request.headers.get('content-length') || '0');
  if (contentLength > 4096) {
    return jsonResponse({ ok: false, error: 'payload_too_large' }, 413, { 'Cache-Control': 'no-store' });
  }

  let rawText;
  try {
    rawText = await request.text();
  } catch (_) {
    return jsonResponse({ ok: false, error: 'invalid_json' }, 400, { 'Cache-Control': 'no-store' });
  }
  if (new TextEncoder().encode(rawText).byteLength > 4096) {
    return jsonResponse({ ok: false, error: 'payload_too_large' }, 413, { 'Cache-Control': 'no-store' });
  }

  let body;
  try {
    body = JSON.parse(rawText);
  } catch (_) {
    return jsonResponse({ ok: false, error: 'invalid_json' }, 400, { 'Cache-Control': 'no-store' });
  }

  const validation = validateAiPayload(body);
  if (!validation.ok) {
    return jsonResponse({ ok: false, error: validation.error }, 400, { 'Cache-Control': 'no-store' });
  }

  const { dayNum, categoryId, answer } = validation.value;
  const normAnswer = normalizeText(answer, true);
  if (!normAnswer) {
    return jsonResponse({ ok: false, error: 'invalid_answer' }, 400, { 'Cache-Control': 'no-store' });
  }

  const dayLookup = await loadDayLookup(dayNum, env, request.url);
  if (!dayLookup) {
    return jsonResponse({ ok: false, error: 'day_not_found' }, 404, { 'Cache-Control': 'no-store' });
  }
  const catLookup = dayLookup.byCategoryId.get(categoryId);
  if (!catLookup) {
    return jsonResponse({ ok: false, error: 'unknown_category_id' }, 400, { 'Cache-Control': 'no-store' });
  }

  const cacheCategoryId = getAiCacheCategoryId(categoryId);
  const edgeCacheKey = (cacheCategoryId + '::' + normAnswer).slice(0, 240);
  const edgeCache = getEdgeCache(deps);
  const cacheReq = new Request('https://meddig-teso.invalid/api/validate-cache/v4/' + encodeURIComponent(edgeCacheKey), { method: 'GET' });

  // 1. Cloudflare Edge Cache first (0 D1 reads, < 5 ms for repeat answers)
  if (edgeCache) {
    try {
      const cached = await edgeCache.match(cacheReq);
      if (cached) {
        const hitHeaders = new Headers(cached.headers);
        for (const [k, v] of Object.entries(SECURITY_HEADERS)) hitHeaders.set(k, v);
        hitHeaders.set('X-Validate-Cache', 'EDGE-HIT');
        return new Response(cached.body, { status: cached.status, headers: hitHeaders });
      }
    } catch (_) {}
  }

  // 2. Permanent D1 cache lookup (0 AI quota cost, works across all days for the same category + answer)
  // Backfills Edge Cache on hit so subsequent players avoid D1 completely.
  if (env && env.DB) {
    try {
      const cacheStmt = env.DB.prepare(
        'SELECT valid, canonical_key, canonical_label, tier, reason, provider FROM ai_verdict_cache WHERE category_id = ? AND norm_answer = ? LIMIT 1'
      ).bind(cacheCategoryId, normAnswer);
      const cachedRows = (typeof cacheStmt.all === 'function')
        ? extractResultsFromBatchItem(await cacheStmt.all())
        : extractResultsFromBatchItem((await env.DB.batch([cacheStmt]))[0]);
      if (cachedRows && cachedRows.length > 0) {
        const row = cachedRows[0];
        const isClosedMatch = Boolean(catLookup.closedSet && catLookup.keyToInfo.has(row.canonical_key));
        const d1Resp = jsonResponse({
          ok: true,
          valid: Boolean(row.valid),
          canonical: row.canonical_label,
          canonicalKey: row.canonical_key,
          tier: Math.max(1, Math.min(7, Number(row.tier) || 4)),
          reason: row.valid ? '' : sanitizeAiRejectionReason(row.reason || '', catLookup, normAnswer),
          provider: row.provider || 'cache',
          closedMatch: isClosedMatch,
          cached: true
        }, 200, {
          'Cache-Control': 'public, max-age=604800, s-maxage=604800',
          'X-Validate-Cache': 'D1-HIT'
        });
        if (edgeCache && ctx && typeof ctx.waitUntil === 'function') {
          ctx.waitUntil(edgeCache.put(cacheReq, d1Resp.clone()));
        }
        return d1Resp;
      }
    } catch (_) {
      // Graceful fallback if migration 0004 has not yet been applied
    }
  }

  // 3. Guard fresh AI calls: active daily puzzle only + provider availability + rate limiter
  if (!isSubmitDayAllowed(dayNum, now)) {
    return jsonResponse({ ok: false, error: 'day_not_active' }, 403, { 'Cache-Control': 'no-store' });
  }

  const geminiKey = (env && typeof env.GEMINI_API_KEY === 'string') ? env.GEMINI_API_KEY.trim() : '';
  const hasGemini = Boolean(geminiKey);
  const hasWorkersAi = Boolean(env && env.AI && typeof env.AI.run === 'function');
  if (!hasGemini && !hasWorkersAi) {
    return jsonResponse({ ok: false, error: 'ai_unavailable' }, 503, { 'Cache-Control': 'no-store' });
  }

  if (env && env.VALIDATE_RATE_LIMITER && typeof env.VALIDATE_RATE_LIMITER.limit === 'function') {
    try {
      const rateKey = await computeEphemeralRateKey(request, env);
      const limitRes = await env.VALIDATE_RATE_LIMITER.limit({ key: rateKey });
      if (!limitRes || !limitRes.success) {
        return jsonResponse(
          { ok: false, error: 'rate_limited' },
          429,
          { 'Retry-After': '60', 'Cache-Control': 'no-store' }
        );
      }
    } catch (_) {
      // Fail open on internal limiter glitch
    }
  }

  // 4. Build server-trusted Hungarian judge prompt strictly from days/<dayNum>.json
  const closedList = catLookup.closedSet
    ? [...catLookup.keyToInfo.values()].map(v => v.displayLabel).slice(0, 120)
    : null;

  const TIER_PCT_LABELS = {
    1: '~40%',
    2: '~21%',
    3: '~11%',
    4: '~5,5%',
    5: '~2,7%',
    6: '~1,1%',
    7: '~0,35%'
  };
  let rarityRefBlock = '';
  if (!catLookup.closedSet && catLookup.tierExamples && typeof catLookup.tierExamples === 'object') {
    const lines = [];
    for (let t = 1; t <= 7; t++) {
      const ex = catLookup.tierExamples[t];
      if (Array.isArray(ex) && ex.length > 0) {
        lines.push(`${t} (${TIER_PCT_LABELS[t]}): ${ex.join(', ')}`);
      }
    }
    if (lines.length > 0) {
      rarityRefBlock = '\nRitkasági referencia ebben a kategóriában (hány % játékos írná be 30 mp alatt):\n' + lines.join('\n');
    }
  }

  const systemPrompt = catLookup.closedSet
    ? (
      'Te egy szigorú magyar kvízbíró vagy. Egy zárt, véges listás kategóriában kell eldöntened, hogy a játékos válasza egyértelműen megfelel-e valamelyik hivatalos listaelemnek (elírás, ékezethiány, magyar/angol elnevezés, rövidítés vagy szóközhiba megengedett). ' +
      'SOHA ne fogadj el olyan elemet, amely nincs a megadott hivatalos listán. ' +
      'Ha megfelel, a "canonical" mezőbe PONTOSAN a listában szereplő nevet írd! ' +
      'Elutasításkor (valid: false) a "reason" mezőben SOHA ne említs a hivatalos listából egyetlen érvényes elemet, példát vagy javaslatot sem (tilos: "pl. ...", "helyette ...", "inkább ..."); csak 1 rövid mondatban írd le, miért nem jó a játékos válasza. Ha valid: true, a "reason" legyen üres string "". ' +
      'Csak nyers JSON-t válaszolj: {"valid":boolean,"canonical":"pontos név a listából","tier":1-7,"reason":"rövid magyar indoklás"}.'
    )
    : (
      'Te egy okos, szigorú és pontos magyar kvízbíró vagy egy utazós/ritkasági szójátékban („Meddig, tesó?”). ' +
      'Döntsd el, hogy a játékos válasza tényszerűen beletartozik-e a megadott kategóriába. ' +
      'Fogadd el a kisebb elírásokat, ékezethiányt, hétköznapi szinonimákat, külön-/egybeírási eltéréseket (pl. "busz vezető" -> "Buszvezető") és az ismert nemzetközi márkákat/fogalmakat (pl. "Next" ruhamárka -> "Next"). ' +
      'A „művész” jellegű kategóriákban (pl. reneszánsz vagy barokk művész) a korszak zenészei és zeneszerzői (pl. Bach, Vivaldi, Händel, Mozart, Monteverdi) is teljes értékű művészek, akkor is, ha a kategória tippje csak festőt vagy szobrászt említ. ' +
      'MINDEN feltételnek maradéktalanul teljesülnie kell (földrajzi hely, hegységrendszer, ország, kontinens, korszak, évtized, kizárások mint „nélkül” / „kívüli”). Ha egy válasz csak lazán rokon, másik hegységben/országban/korszakban van (pl. előhegységi mellékcsúcs vagy szomszédos hegység), vagy túl elvont/általános, vagy nem ellenőrizhető/alig létező név (nincs ismert enciklopédia-azonosítása), KÖTELEZŐEN utasítsd el (valid: false)! Kétség esetén mindig utasítsd el (valid: false), soha ne találgass! ' +
      'Ha a felhasználói üzenetben szerepel „Külső enciklopédia-tények” blokk, azt tekintsd tényszerű támpontnak a földrajzi hely, korszak és típus ellenőrzéséhez. ' +
      'A "canonical" mezőbe írd a szép, helyes magyar (vagy nemzetközi) egyes számú nevet. ' +
      'A "tier" mező NEM azt jelenti, hogy létező vagy ismert szó-e, hanem hogy 100 magyar játékosból hányan írnák be pontosan ezt a választ 30 másodperc alatt egy asszociációs kvízben (1=~40% top klisé, 2=~21% nagyon gyakori, 3=~11% gyakori, 4=~5,5% közepes, 5=~2,7% ritkább/kreatív, 6=~1,1% ritka, 7=~0,35% különleges gyöngyszem). Szigorúan a megadott kategória-referenciákhoz viszonyíts! Mivel ez a válasz nincs a szótár legkézenfekvőbb alaplistájában, szinte mindig 4 és 7 közé esik (1-et vagy 2-t ne adj szótáron kívüli válasznak). ' +
      'FONTOS ANTI-SPOILER SZABÁLY: Elutasításkor (valid: false) a "reason" mezőben SOHA ne adj meg érvényes választ, példát, teljes nevet, utalást vagy a ritkasági referenciából származó elemet (szigorúan tilos pl. „pl. ...”, „helyette ...”, „inkább ...”, „teljes névvel lenne érvényes”)! Csak röviden (max. 1 mondatban) írd le, miért nem jó a beadott válasz (pl. „A megadott név önmagában túl pontatlan, adj meg teljes nevet.”). Ha valid: true, a "reason" legyen üres string "". ' +
      'Csak nyers JSON-t válaszolj: {"valid":boolean,"canonical":"kanonikus név","tier":1-7,"reason":"rövid magyar indoklás"}.'
    );

  const groundingText = !catLookup.closedSet
    ? await fetchWikimediaGrounding(answer, normAnswer, fetchImpl, edgeCache, ctx)
    : '';

  const userPrompt =
    'Kategória: ' + catLookup.prompt +
    (catLookup.hint ? '\nTipp: ' + catLookup.hint : '') +
    (categoryId === 'wiki_reneszansz_muvesz'
      ? '\nMegjegyzés: a reneszánsz és barokk (valamint 1760-ig született korai klasszicista) zeneszerzők és zenészek (pl. Bach, Vivaldi, Händel, Mozart) is érvényes művészek.'
      : '') +
    (groundingText ? '\nKülső enciklopédia-tények (tájékoztató): ' + groundingText : '') +
    rarityRefBlock +
    (closedList && closedList.length > 0 ? '\nHivatalos lista: ' + closedList.join(', ') : '') +
    '\nJátékos válasza: ' + answer;

  let verdict = null;
  if (hasGemini) {
    verdict = await runGeminiJudge(geminiKey, systemPrompt, userPrompt, answer, fetchImpl);
  }
  if (!verdict && hasWorkersAi) {
    verdict = await runWorkersAiJudge(env.AI, systemPrompt, userPrompt, answer);
  }
  if (!verdict) {
    return jsonResponse({ ok: false, error: 'ai_error' }, 502, { 'Cache-Control': 'no-store' });
  }

  // 5. Server-side verification & snapping against official day lookup
  let finalValid = Boolean(verdict.valid);
  let finalCanonical = verdict.canonical;
  let finalTier = verdict.tier;
  let canonicalKey = getCanonicalKey(categoryId, finalCanonical, null);
  let closedMatch = false;

  const matchedKnown = catLookup.keyToInfo.get(canonicalKey);
  if (matchedKnown) {
    finalCanonical = matchedKnown.displayLabel;
    finalTier = matchedKnown.tier;
    closedMatch = Boolean(catLookup.closedSet);
  } else if (catLookup.closedSet) {
    // Strictly block any hallucinated answer outside closed-set lists
    finalValid = false;
    finalCanonical = answer;
    canonicalKey = getCanonicalKey(categoryId, answer, null);
  } else if (finalValid) {
    // Off-dictionary valid answers are outside the curated top-frequency lists -> never Tier 1-3 (~11-40%)
    finalTier = Math.max(4, finalTier);
  }

  const finalReason = finalValid ? '' : sanitizeAiRejectionReason(verdict.reason || '', catLookup, normAnswer);
  const provider = verdict.provider || 'ai';

  // 6. Persist permanently to D1 ai_verdict_cache (best-effort)
  if (env && env.DB) {
    try {
      await env.DB.prepare(
        'INSERT OR REPLACE INTO ai_verdict_cache (category_id, norm_answer, valid, canonical_key, canonical_label, tier, reason, provider, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)'
      ).bind(
        cacheCategoryId,
        normAnswer,
        finalValid ? 1 : 0,
        canonicalKey,
        finalCanonical,
        finalTier,
        finalReason,
        provider,
        now.toISOString()
      ).run();
    } catch (_) {
      // Graceful fallback if migration 0004 has not yet been applied
    }
  }

  const resp = jsonResponse(
    {
      ok: true,
      valid: finalValid,
      canonical: finalCanonical,
      canonicalKey,
      tier: finalTier,
      reason: finalReason,
      provider,
      model: verdict.model || '',
      closedMatch
    },
    200,
    { 'Cache-Control': 'public, max-age=604800', 'X-Validate-Cache': 'MISS' }
  );

  if (edgeCache && ctx && typeof ctx.waitUntil === 'function') {
    ctx.waitUntil(edgeCache.put(cacheReq, resp.clone()));
  }

  return resp;
}

export async function handleRequest(request, env, ctx, deps = {}) {
  const startedAt = Date.now();
  const url = new URL(request.url);
  const pathname = url.pathname;
  const fetchImpl = deps.fetch || fetch;
  const now = deps.now || new Date();

  let response;
  if (pathname === '/api/wiki-proxy') {
    response = await handleWikiProxy(request, ctx, fetchImpl, deps);
  } else if (pathname === '/api/rarity/snapshot') {
    response = await handleRaritySnapshot(request, env, ctx, deps);
  } else if (pathname === '/api/rarity/final') {
    response = await handleRarityFinal(request, env, ctx, deps);
  } else if (pathname === '/api/rarity/submit-batch') {
    response = await handleRaritySubmitBatch(request, env, ctx, now, fetchImpl, deps);
  } else if (pathname === '/api/rarity/submit') {
    response = jsonResponse(
      { ok: false, error: 'endpoint_gone', replacement: '/api/rarity/submit-batch' },
      410,
      { 'Cache-Control': 'no-store' }
    );
  } else if (pathname === '/api/rarity/stats') {
    response = await handleRarityStats(request, env, ctx, deps);
  } else if (pathname === '/api/validate') {
    response = await handleAiValidate(request, env, ctx, deps);
  } else if (pathname.startsWith('/api/')) {
    response = jsonResponse({ ok: false, error: 'not_found' }, 404);
  } else if (env && env.ASSETS && typeof env.ASSETS.fetch === 'function') {
    const assetResp = await env.ASSETS.fetch(request);
    const headers = new Headers(assetResp.headers);
    for (const [k, v] of Object.entries(SECURITY_HEADERS)) {
      if (!headers.has(k)) headers.set(k, v);
    }
    response = new Response(assetResp.body, {
      status: assetResp.status,
      statusText: assetResp.statusText,
      headers
    });
  } else {
    response = jsonResponse({ ok: false, error: 'not_found' }, 404);
  }

  if (pathname.startsWith('/api/')) {
    logEvent('info', {
      event: 'api_request',
      method: request.method,
      path: pathname,
      status: response.status,
      durationMs: Date.now() - startedAt
    });
  }

  return response;
}

export default {
  async fetch(request, env, ctx) {
    return handleRequest(request, env, ctx);
  },
  async scheduled(controller, env, ctx) {
    return handleScheduled(controller, env, ctx);
  }
};
