import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const shared = require('../rarity-shared.js');

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const LEARNED_PATH = path.join(ROOT_DIR, 'data-learned.json');
const PRIORS_PATH = path.join(ROOT_DIR, 'days', 'priors.json');
const FETCH_TIMEOUT_MS = 4000;
const USER_AGENT = 'MeddigTesoLearnBot/1.0 (+https://meddig-teso.meddigteso.workers.dev/)';
const HAS_CONTROL_RE = /[\u0000-\u001f\u007f]/;
const MAX_PRIOR_KEYS_PER_CAT = 60;
const MIN_HISTORY_TOTAL = 20;

function loadCategoryMetaById(rootDir = ROOT_DIR) {
  const map = new Map();
  const files = fs.readdirSync(rootDir).filter(f => /^data-.*\.js$/.test(f)).sort();
  for (const file of files) {
    const src = fs.readFileSync(path.join(rootDir, file), 'utf8');
    const sandbox = { window: {}, globalThis: {} };
    sandbox.window = sandbox;
    sandbox.globalThis = sandbox;
    try {
      vm.runInNewContext(src, sandbox, { filename: file });
    } catch (_) {
      continue;
    }
    for (const val of Object.values(sandbox)) {
      if (!Array.isArray(val) || !val.length || !val[0] || !val[0].id || !val[0].tiers) continue;
      for (const cat of val) {
        if (!cat || !cat.id || map.has(cat.id)) continue;
        const baseNorms = new Set();
        for (let t = 1; t <= 7; t++) {
          const raw = (cat.tiers && cat.tiers[t]) || '';
          for (const part of String(raw).split('|')) {
            const clean = shared.stripParens(part.trim()) || part.trim();
            const n = shared.normalizeText(clean, true);
            if (n) baseNorms.add(n);
          }
        }
        map.set(cat.id, {
          id: cat.id,
          closedSet: Boolean(cat.closedSet),
          person: Boolean(cat.person),
          wikiHints: Array.isArray(cat.wikiHints) ? cat.wikiHints.filter(h => typeof h === 'string' && h.trim()) : [],
          baseNorms
        });
      }
    }
  }
  return map;
}

const HU_LEARN_HATNOTE_PARA_RE = /^(?:ez a szocikk|ha a(?:z)?\b|lasd meg\b|hasonlo cimmel|nem tevesztendo ossze|tovabbi jelentesei|a(?:z)?\s+.{1,60}\s+egyeb jelentesei|az alabbi szocikk|a\s+[a-z0-9-]+\s+rovidites)/i;

function stripLearnHatnotes(rawExtract) {
  const raw = String(rawExtract || '').trim();
  if (!raw) return '';
  const paragraphs = raw.split(/\n+/).map(p => p.trim()).filter(Boolean);
  let idx = 0;
  while (idx < paragraphs.length) {
    const pNorm = shared.normalizeText(paragraphs[idx], false);
    if (HU_LEARN_HATNOTE_PARA_RE.test(pNorm)) {
      idx += 1;
    } else {
      break;
    }
  }
  return paragraphs.slice(idx).join('\n').trim();
}

function learnMatchesHint(haystack, rawHint) {
  const nh = shared.normalizeText(rawHint, false);
  if (!nh) return false;
  if (nh.length <= 3) return (' ' + haystack + ' ').includes(' ' + nh + ' ');
  return (' ' + haystack).includes(' ' + nh);
}

async function verifyOnHuWikipedia(label, meta, fetchImpl = fetch) {
  const url =
    'https://hu.wikipedia.org/w/api.php?action=query&redirects=1&prop=categories|extracts|pageprops&exintro=1&explaintext=1&exsentences=3&clshow=!hidden&cllimit=50&format=json&titles=' +
    encodeURIComponent(label);
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = controller ? setTimeout(() => {
    try { controller.abort(); } catch (_) {}
  }, FETCH_TIMEOUT_MS) : null;
  try {
    const res = await fetchImpl(url, {
      headers: { 'User-Agent': USER_AGENT, Accept: 'application/json' },
      signal: controller ? controller.signal : undefined
    });
    if (!res || !res.ok) return { ok: false, canonical: null };
    const data = await res.json();
    const pages = data && data.query && data.query.pages ? Object.values(data.query.pages) : [];
    for (const p of pages) {
      if (!p || p.missing !== undefined || Number(p.ns) !== 0 || !p.title) continue;
      if (p.pageprops && p.pageprops.disambiguation !== undefined) continue;
      if (/\(egyértelműsítő/i.test(p.title)) continue;
      const catText = shared.normalizeText(
        (Array.isArray(p.categories) ? p.categories : [])
          .map(c => (c && c.title ? String(c.title).replace(/^Kategória:/i, '') : ''))
          .join(' '),
        false
      );
      if (
        meta &&
        !meta.person &&
        (catText.includes('elo szemelyek') || catText.includes('elhunyt szemelyek') || catText.includes('szuletett szemelyek'))
      ) {
        continue;
      }
      const cleanIntro = stripLearnHatnotes(p.extract || '');
      const introNorm = shared.normalizeText(cleanIntro.slice(0, 600), false);
      const combined = (catText + ' ' + introNorm).trim();
      if (meta && Array.isArray(meta.wikiHints) && meta.wikiHints.length > 0) {
        if (!meta.wikiHints.some(h => learnMatchesHint(combined, h))) {
          continue;
        }
      }
      return { ok: true, canonical: shared.stripParens(p.title) || p.title };
    }
    return { ok: false, canonical: null };
  } catch (_) {
    return { ok: false, canonical: null };
  } finally {
    if (timer) clearTimeout(timer);
  }
}

export async function processPendingRows(rows, options = {}) {
  const minHits = Math.max(1, Number(options.minHits) || 3);
  const offline = Boolean(options.offline);
  const fetchImpl = options.fetchImpl || options.fetch || fetch;
  const now = options.now instanceof Date ? options.now : new Date();
  const categoryMetaById = options.categoryMetaById instanceof Map
    ? options.categoryMetaById
    : loadCategoryMetaById(options.rootDir || ROOT_DIR);

  const existing = (options.existingLearned && typeof options.existingLearned === 'object' && options.existingLearned.categories)
    ? options.existingLearned.categories
    : {};

  const mergedByCat = new Map();
  for (const [catId, catObj] of Object.entries(existing)) {
    const entriesMap = new Map();
    if (catObj && catObj.entries && typeof catObj.entries === 'object') {
      for (const [k, v] of Object.entries(catObj.entries)) {
        if (Array.isArray(v) && typeof v[0] === 'string' && v[0].trim()) {
          entriesMap.set(k, [v[0].trim(), Math.max(1, Math.min(7, Number(v[1]) || 5))]);
        }
      }
    }
    mergedByCat.set(catId, entriesMap);
  }

  let acceptedCount = 0;
  let skippedCount = 0;

  for (const row of (Array.isArray(rows) ? rows : [])) {
    if (!row || typeof row !== 'object') {
      skippedCount += 1;
      continue;
    }
    const hits = Number(row.total_hits !== undefined ? row.total_hits : row.hits) || 0;
    if (hits < minHits) {
      skippedCount += 1;
      continue;
    }
    const catId = typeof row.category_id === 'string' ? row.category_id.trim() : '';
    const meta = categoryMetaById.get(catId);
    if (!meta || meta.closedSet) {
      skippedCount += 1;
      continue;
    }
    const rawLabel = typeof row.raw_label === 'string' ? row.raw_label.trim() : '';
    if (rawLabel.length < 2 || rawLabel.length > 80 || HAS_CONTROL_RE.test(rawLabel)) {
      skippedCount += 1;
      continue;
    }
    const clean = shared.stripParens(rawLabel) || rawLabel;
    const norm = shared.normalizeText(clean, true);
    if (!norm || norm.length < 2 || meta.baseNorms.has(norm)) {
      skippedCount += 1;
      continue;
    }
    const existingMap = mergedByCat.get(catId) || new Map();
    if (existingMap.has(norm)) {
      skippedCount += 1;
      continue;
    }

    let finalCanonical = clean;
    if (!offline) {
      const check = await verifyOnHuWikipedia(clean, meta, fetchImpl);
      if (!check.ok || !check.canonical) {
        skippedCount += 1;
        continue;
      }
      finalCanonical = check.canonical;
    }

    const finalNorm = shared.normalizeText(finalCanonical, true);
    if (!finalNorm || meta.baseNorms.has(finalNorm) || existingMap.has(finalNorm)) {
      skippedCount += 1;
      continue;
    }
    existingMap.set(finalNorm, [finalCanonical, 5]);
    mergedByCat.set(catId, existingMap);
    acceptedCount += 1;
  }

  const categories = {};
  for (const catId of [...mergedByCat.keys()].sort()) {
    const entriesMap = mergedByCat.get(catId);
    if (!entriesMap || entriesMap.size === 0) continue;
    const entries = {};
    for (const k of [...entriesMap.keys()].sort()) {
      entries[k] = entriesMap.get(k);
    }
    categories[catId] = { entries };
  }

  return {
    learned: {
      schemaVersion: 1,
      updatedAt: now.toISOString(),
      categories
    },
    acceptedCount,
    skippedCount
  };
}

export function buildPriorsFromHistory(totalsRows, histRows, now = new Date()) {
  const totalsByCat = new Map();
  for (const row of (Array.isArray(totalsRows) ? totalsRows : [])) {
    if (!row || typeof row.category_id !== 'string') continue;
    const total = Math.max(0, Math.floor(Number(row.total_submissions) || 0));
    if (total >= MIN_HISTORY_TOTAL) {
      totalsByCat.set(row.category_id, total);
    }
  }

  const countsByCat = new Map();
  for (const row of (Array.isArray(histRows) ? histRows : [])) {
    if (!row || typeof row.category_id !== 'string' || typeof row.canonical_key !== 'string') continue;
    if (!totalsByCat.has(row.category_id)) continue;
    const hits = Math.max(0, Math.floor(Number(row.hits) || 0));
    if (hits <= 0) continue;
    if (!countsByCat.has(row.category_id)) countsByCat.set(row.category_id, []);
    countsByCat.get(row.category_id).push([row.canonical_key, hits]);
  }

  const categories = {};
  for (const catId of [...totalsByCat.keys()].sort()) {
    const historyTotal = totalsByCat.get(catId);
    const list = (countsByCat.get(catId) || [])
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, MAX_PRIOR_KEYS_PER_CAT);
    const historyCounts = {};
    for (const [key, hits] of list) {
      historyCounts[key] = hits;
    }
    categories[catId] = { historyTotal, historyCounts };
  }

  return {
    schemaVersion: 1,
    updatedAt: (now instanceof Date ? now : new Date()).toISOString(),
    categories
  };
}

function queryD1Remote(sql) {
  const npxBin = process.platform === 'win32' ? 'npx.cmd' : 'npx';
  const raw = execFileSync(
    npxBin,
    ['wrangler', 'd1', 'execute', 'meddig-teso-eu', '--remote', '--json', '--command', sql],
    {
      cwd: ROOT_DIR,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
      timeout: 30000
    }
  );
  const parsed = JSON.parse(raw);
  if (Array.isArray(parsed) && parsed[0] && Array.isArray(parsed[0].results)) {
    return parsed[0].results;
  }
  return [];
}

function parseArgs(argv) {
  const opts = { input: null, d1Remote: false, minHits: 3, offline: false, dryRun: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--input' && i + 1 < argv.length) opts.input = argv[++i];
    else if (a === '--d1-remote') opts.d1Remote = true;
    else if (a === '--min-hits' && i + 1 < argv.length) opts.minHits = Number(argv[++i]);
    else if (a === '--offline') opts.offline = true;
    else if (a === '--dry-run') opts.dryRun = true;
  }
  return opts;
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const opts = parseArgs(process.argv.slice(2));
  let existingLearned = { schemaVersion: 1, categories: {} };
  if (fs.existsSync(LEARNED_PATH)) {
    try {
      existingLearned = JSON.parse(fs.readFileSync(LEARNED_PATH, 'utf8'));
    } catch (_) {}
  }

  let pendingRows = [];
  let histTotalsRows = [];
  let histRows = [];

  if (opts.input) {
    const data = JSON.parse(fs.readFileSync(opts.input, 'utf8'));
    pendingRows = Array.isArray(data) ? data : (data.pending || []);
    histTotalsRows = Array.isArray(data.historyTotals) ? data.historyTotals : [];
    histRows = Array.isArray(data.history) ? data.history : [];
  } else if (opts.d1Remote) {
    try {
      pendingRows = queryD1Remote(
        `SELECT category_id, canonical_key, MAX(raw_label) AS raw_label, SUM(hits) AS total_hits FROM pending_answers WHERE raw_label != '' GROUP BY category_id, canonical_key HAVING SUM(hits) >= ${Math.max(1, Math.floor(opts.minHits))} ORDER BY total_hits DESC LIMIT 200`
      );
      histTotalsRows = queryD1Remote(
        'SELECT category_id, total_submissions FROM category_history_totals'
      );
      histRows = queryD1Remote(
        'SELECT category_id, canonical_key, hits FROM category_history'
      );
    } catch (err) {
      console.warn('[learn-pending-answers] Remote D1 query skipped:', err && err.message ? err.message : String(err));
      process.exit(0);
    }
  } else {
    console.log('[learn-pending-answers] Provide --input <file> or --d1-remote.');
    process.exit(0);
  }

  const res = await processPendingRows(pendingRows, {
    existingLearned,
    minHits: opts.minHits,
    offline: opts.offline
  });
  console.log(
    `[learn-pending-answers] Accepted ${res.acceptedCount} new entries (skipped ${res.skippedCount}).`
  );

  if (!opts.dryRun) {
    if (res.acceptedCount > 0 || !fs.existsSync(LEARNED_PATH)) {
      fs.writeFileSync(LEARNED_PATH, JSON.stringify(res.learned, null, 2) + '\n', 'utf8');
    }
    if (histTotalsRows.length > 0) {
      const priors = buildPriorsFromHistory(histTotalsRows, histRows);
      fs.writeFileSync(PRIORS_PATH, JSON.stringify(priors, null, 2) + '\n', 'utf8');
      console.log(`[learn-pending-answers] Updated days/priors.json (${Object.keys(priors.categories).length} categories).`);
    }
  }
}
