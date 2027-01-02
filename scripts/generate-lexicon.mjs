import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { fetchStructuredCategoryItems, hasStructuredSource } from './lexicon-sources.mjs';

const require = createRequire(import.meta.url);
const shared = require('../rarity-shared.js');

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const DAYS_DIR = path.join(ROOT_DIR, 'days');
const DAILY_JSON_PATH = path.join(ROOT_DIR, 'daily-questions.json');
const LEARNED_JSON_PATH = path.join(ROOT_DIR, 'data-learned.json');
const EPOCH_UTC = Date.UTC(2026, 10, 1);

const MAX_ENTRIES_PER_CAT = 2500;
const MAX_REDIRECTS_PER_CAT = 4000;
const MAX_HU_REDIRECT_TITLES = 800;
const REDIRECT_BATCH_SIZE = 50;
const FETCH_TIMEOUT_MS = 4000;
const USER_AGENT = 'MeddigTesoLexiconBot/1.0 (+https://meddig-teso.meddigteso.workers.dev/)';

function getBudapestTodayDayNum(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Budapest',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).formatToParts(now);
  const map = Object.fromEntries(parts.map(p => [p.type, p.value]));
  const utc = Date.UTC(Number(map.year), Number(map.month) - 1, Number(map.day));
  return Math.max(1, Math.floor((utc - EPOCH_UTC) / 86400000) + 1);
}

function collectBaseCategoryItems(cat) {
  const existingNorms = new Set();
  const tierByCanonical = new Map();
  const titles = [];

  for (let t = 1; t <= 7; t++) {
    const raw = (cat.tiers && (cat.tiers[String(t)] !== undefined ? cat.tiers[String(t)] : cat.tiers[t])) || '';
    for (const part of String(raw).split('|')) {
      const clean = part.trim();
      if (!clean) continue;
      const n = shared.normalizeText(shared.stripParens(clean) || clean, true);
      if (n) existingNorms.add(n);
      const baseTitle = shared.stripParens(clean) || clean;
      if (!tierByCanonical.has(baseTitle)) {
        tierByCanonical.set(baseTitle, t);
        titles.push(baseTitle);
      }
    }
  }
  if (cat.aliases && typeof cat.aliases === 'object') {
    for (const aliasKey of Object.keys(cat.aliases)) {
      const n = shared.normalizeText(aliasKey, true);
      if (n) existingNorms.add(n);
    }
  }

  return { existingNorms, tierByCanonical, titles };
}

function shouldSkipRedirectTitle(title) {
  const t = String(title || '').trim();
  if (!t || t.length < 2 || t.length > 80) return true;
  if (t.includes(':')) return true;
  if (/\((egyértelműsítő|listája)/i.test(t)) return true;
  if (/^lista\b/i.test(t)) return true;
  return false;
}

async function fetchHuWikiRedirectsBatch(titles, fetchImpl = fetch) {
  const url =
    'https://hu.wikipedia.org/w/api.php?action=query&prop=redirects&rdnamespace=0&rdlimit=max&redirects=1&format=json&titles=' +
    encodeURIComponent(titles.join('|'));
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = controller ? setTimeout(() => {
    try { controller.abort(); } catch (_) {}
  }, FETCH_TIMEOUT_MS) : null;

  try {
    const res = await fetchImpl(url, {
      headers: { 'User-Agent': USER_AGENT, Accept: 'application/json' },
      signal: controller ? controller.signal : undefined
    });
    if (!res || !res.ok) return [];
    const data = await res.json();
    const pages = data && data.query && data.query.pages ? Object.values(data.query.pages) : [];
    const out = [];
    for (const page of pages) {
      if (!page || !page.title || !Array.isArray(page.redirects)) continue;
      for (const rd of page.redirects) {
        if (rd && typeof rd.title === 'string') {
          out.push({ from: rd.title, to: page.title });
        }
      }
    }
    return out;
  } catch (_) {
    return [];
  } finally {
    if (timer) clearTimeout(timer);
  }
}

export async function buildDayLexicon(dayObj, options = {}) {
  if (!dayObj || !Array.isArray(dayObj.categories)) {
    throw new Error('Invalid dayObj passed to buildDayLexicon');
  }
  const dayNum = Number(dayObj.dayNum);
  const offline = Boolean(options.offline);
  const fetchImpl = options.fetch || fetch;
  const dailyData = options.dailyData || null;
  const learnedCats = (options.learnedData && options.learnedData.categories && typeof options.learnedData.categories === 'object')
    ? options.learnedData.categories
    : {};
  const dynamicById = new Map();
  if (dailyData && Array.isArray(dailyData.dynamicTopics)) {
    for (const dt of dailyData.dynamicTopics) {
      if (dt && dt.id) dynamicById.set(dt.id, dt);
    }
  }

  const structuredCache = options.structuredCache instanceof Map ? options.structuredCache : new Map();
  const categories = {};
  let totalEntries = 0;
  let totalStructuredEntries = 0;
  let totalRedirects = 0;

  for (const cat of dayObj.categories) {
    if (!cat || !cat.id || cat.closedSet === true) continue;

    const { existingNorms, tierByCanonical, titles } = collectBaseCategoryItems(cat);
    const entries = {};
    const redirects = {};
    const knownEntryNorms = new Set(existingNorms);
    const titleToNormKey = new Map();

    for (const title of titles) {
      const n = shared.normalizeText(title, true);
      if (n && !titleToNormKey.has(title.toLowerCase())) {
        titleToNormKey.set(title.toLowerCase(), n);
      }
    }

    let entryCount = 0;
    const dynTopic = dynamicById.get(cat.id);
    if (dynTopic && dynTopic.tiers && typeof dynTopic.tiers === 'object') {
      for (let t = 1; t <= 7; t++) {
        if (entryCount >= MAX_ENTRIES_PER_CAT) break;
        const raw = dynTopic.tiers[String(t)] !== undefined ? dynTopic.tiers[String(t)] : dynTopic.tiers[t];
        if (!raw) continue;
        for (const part of String(raw).split('|')) {
          if (entryCount >= MAX_ENTRIES_PER_CAT) break;
          const clean = part.trim();
          if (!clean) continue;
          const label = shared.stripParens(clean) || clean;
          const n = shared.normalizeText(label, true);
          if (!n || knownEntryNorms.has(n)) continue;
          entries[n] = [label, t];
          knownEntryNorms.add(n);
          titleToNormKey.set(label.toLowerCase(), n);
          entryCount += 1;
        }
      }
    }

    const learnedCat = learnedCats[cat.id];
    if (learnedCat && learnedCat.entries && typeof learnedCat.entries === 'object') {
      for (const [k, val] of Object.entries(learnedCat.entries)) {
        if (entryCount >= MAX_ENTRIES_PER_CAT) break;
        if (!Array.isArray(val) || !val[0]) continue;
        const label = shared.stripParens(String(val[0]).trim()) || String(val[0]).trim();
        const tier = Math.max(1, Math.min(7, Number(val[1]) || 5));
        const n = shared.normalizeText(k, true) || shared.normalizeText(label, true);
        if (!n || knownEntryNorms.has(n)) continue;
        entries[n] = [label, tier];
        knownEntryNorms.add(n);
        titleToNormKey.set(label.toLowerCase(), n);
        entryCount += 1;
      }
    }

    let structuredEntryCount = 0;
    let redirectCount = 0;
    if (!offline && typeof fetchImpl === 'function' && options.structured !== false && hasStructuredSource(cat.id)) {
      const structuredItems = await fetchStructuredCategoryItems(cat.id, {
        fetch: fetchImpl,
        cache: structuredCache,
        skipDelay: options.skipDelay !== undefined ? options.skipDelay : (fetchImpl !== fetch),
        quiet: options.quiet
      });
      for (const item of structuredItems) {
        if (!item || !item.label) continue;
        const cleanLabel = shared.stripParens(String(item.label).trim()) || String(item.label).trim();
        const targetNorm = shared.normalizeText(cleanLabel, true);
        if (!targetNorm || targetNorm.length < 2) continue;
        const itemTier = Math.max(1, Math.min(7, Number(item.tier) || 5));

        if (!knownEntryNorms.has(targetNorm) && entryCount < MAX_ENTRIES_PER_CAT) {
          entries[targetNorm] = [cleanLabel, itemTier];
          knownEntryNorms.add(targetNorm);
          titleToNormKey.set(cleanLabel.toLowerCase(), targetNorm);
          entryCount += 1;
          structuredEntryCount += 1;
        }

        const ensureTargetEntry = () => {
          if (Object.prototype.hasOwnProperty.call(entries, targetNorm)) return true;
          if (!existingNorms.has(targetNorm)) return false;
          if (entryCount >= MAX_ENTRIES_PER_CAT) return false;
          const resolvedTier = tierByCanonical.get(cleanLabel) || itemTier;
          entries[targetNorm] = [cleanLabel, resolvedTier];
          entryCount += 1;
          return true;
        };

        const addAliasRedirect = (aliasRaw, minLen) => {
          if (redirectCount >= MAX_REDIRECTS_PER_CAT) return;
          if (!aliasRaw || typeof aliasRaw !== 'string') return;
          const cleanAlias = shared.stripParens(aliasRaw.trim()) || aliasRaw.trim();
          const aliasNorm = shared.normalizeText(cleanAlias, true);
          if (!aliasNorm || aliasNorm.length < minLen || aliasNorm === targetNorm) return;
          if (knownEntryNorms.has(aliasNorm) || Object.prototype.hasOwnProperty.call(redirects, aliasNorm)) return;
          if (!ensureTargetEntry()) return;
          redirects[aliasNorm] = targetNorm;
          redirectCount += 1;
        };

        if (Array.isArray(item.aliases)) {
          for (const a of item.aliases) addAliasRedirect(a, 3);
        }
        if (Array.isArray(item.shortAliases)) {
          for (const sa of item.shortAliases) addAliasRedirect(sa, 2);
        }
      }
    }

    if (!offline && typeof fetchImpl === 'function' && titles.length > 0) {
      const queryTitles = titles.slice(0, MAX_HU_REDIRECT_TITLES);
      for (let i = 0; i < queryTitles.length && redirectCount < MAX_REDIRECTS_PER_CAT; i += REDIRECT_BATCH_SIZE) {
        const batch = queryTitles.slice(i, i + REDIRECT_BATCH_SIZE);
        const pairs = await fetchHuWikiRedirectsBatch(batch, fetchImpl);
        for (const pair of pairs) {
          if (redirectCount >= MAX_REDIRECTS_PER_CAT) break;
          if (shouldSkipRedirectTitle(pair.from)) continue;
          const cleanFrom = shared.stripParens(pair.from) || pair.from;
          const fromNorm = shared.normalizeText(cleanFrom, true);
          if (!fromNorm || fromNorm.length < 3) continue;
          if (knownEntryNorms.has(fromNorm) || Object.prototype.hasOwnProperty.call(redirects, fromNorm)) continue;

          const toClean = shared.stripParens(pair.to) || pair.to;
          const toNorm = titleToNormKey.get(toClean.toLowerCase()) || shared.normalizeText(toClean, true);
          if (!toNorm || toNorm === fromNorm) continue;

          if (!Object.prototype.hasOwnProperty.call(entries, toNorm) && !existingNorms.has(toNorm)) {
            continue;
          }
          // Make sure entries map also knows target label/tier for direct O(1) resolution
          if (!Object.prototype.hasOwnProperty.call(entries, toNorm)) {
            const targetTier = tierByCanonical.get(toClean) || 4;
            if (entryCount >= MAX_ENTRIES_PER_CAT) continue;
            entries[toNorm] = [toClean, targetTier];
            entryCount += 1;
          }
          redirects[fromNorm] = toNorm;
          redirectCount += 1;
        }
      }
    }

    if (entryCount > 0 || redirectCount > 0) {
      categories[cat.id] = { entries, redirects };
      totalEntries += entryCount;
      totalStructuredEntries += structuredEntryCount;
      totalRedirects += redirectCount;
    }
  }

  return {
    schemaVersion: 1,
    dayNum,
    generatedAt: (options.now || new Date()).toISOString(),
    categories,
    _meta: { totalEntries, structuredEntries: totalStructuredEntries, totalRedirects }
  };
}

function serializeLexicon(lex) {
  const clean = {
    schemaVersion: lex.schemaVersion,
    dayNum: lex.dayNum,
    generatedAt: lex.generatedAt,
    categories: lex.categories
  };
  return JSON.stringify(clean);
}

export async function generateDailyLexicons(options = {}) {
  const daysDir = options.daysDir || DAYS_DIR;
  const startDay = Number.isInteger(options.day) && options.day >= 1
    ? options.day
    : getBudapestTodayDayNum(options.now || new Date());
  const windowSize = Number.isInteger(options.window) && options.window >= 1 ? options.window : 3;
  const force = Boolean(options.force);
  const offline = Boolean(options.offline);

  let dailyData = options.dailyData || null;
  if (!dailyData && fs.existsSync(DAILY_JSON_PATH)) {
    try {
      dailyData = JSON.parse(fs.readFileSync(DAILY_JSON_PATH, 'utf8'));
    } catch (_) {}
  }

  let learnedData = options.learnedData || null;
  if (!learnedData && fs.existsSync(LEARNED_JSON_PATH)) {
    try {
      learnedData = JSON.parse(fs.readFileSync(LEARNED_JSON_PATH, 'utf8'));
    } catch (_) {}
  }

  const structuredCache = new Map();
  const results = [];
  for (let d = startDay; d < startDay + windowSize; d++) {
    const dayPath = path.join(daysDir, `${d}.json`);
    if (!fs.existsSync(dayPath)) continue;
    const outPath = path.join(daysDir, `${d}-lexicon.json`);
    if (fs.existsSync(outPath) && !force) {
      results.push({ dayNum: d, skipped: true, path: outPath });
      continue;
    }
    const dayObj = JSON.parse(fs.readFileSync(dayPath, 'utf8'));
    const lex = await buildDayLexicon(dayObj, {
      offline,
      dailyData,
      learnedData,
      fetch: options.fetch,
      now: options.now,
      structured: options.structured,
      structuredCache,
      skipDelay: options.skipDelay
    });
    const raw = serializeLexicon(lex);
    fs.writeFileSync(outPath, raw, 'utf8');
    results.push({
      dayNum: d,
      skipped: false,
      path: outPath,
      bytes: Buffer.byteLength(raw, 'utf8'),
      categories: Object.keys(lex.categories).length,
      entries: lex._meta.totalEntries,
      structuredEntries: lex._meta.structuredEntries,
      redirects: lex._meta.totalRedirects
    });
  }
  return results;
}

function parseArgs(argv) {
  const opts = { day: null, window: 3, force: false, offline: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--day' && i + 1 < argv.length) {
      opts.day = Number(argv[++i]);
    } else if (a === '--window' && i + 1 < argv.length) {
      opts.window = Number(argv[++i]);
    } else if (a === '--force') {
      opts.force = true;
    } else if (a === '--offline') {
      opts.offline = true;
    }
  }
  return opts;
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const opts = parseArgs(process.argv.slice(2));
  const results = await generateDailyLexicons(opts);
  for (const r of results) {
    if (r.skipped) {
      console.log(`[generate-lexicon] day #${r.dayNum}: skipped (already exists)`);
    } else {
      console.log(
        `[generate-lexicon] day #${r.dayNum}: ${r.categories} cats, ${r.entries} entries (${r.structuredEntries || 0} structured), ${r.redirects} redirects (${r.bytes} bytes)`
      );
    }
  }
}
