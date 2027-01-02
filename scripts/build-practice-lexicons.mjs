import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import {
  fetchStructuredCategoryItems,
  hasStructuredSource,
  reloadLexiconCatalog
} from './lexicon-sources.mjs';

const require = createRequire(import.meta.url);
const shared = require('../rarity-shared.js');

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const LEXICONS_DIR = path.join(ROOT_DIR, 'lexicons');
const LEARNED_JSON_PATH = path.join(ROOT_DIR, 'data-learned.json');
const CATALOG_PATH = path.join(__dirname, 'lexicon-catalog.json');
const DATA_FILES = [
  'data-magyarorszag.js',
  'data-altalanos.js',
  'data-jatekos.js',
  'data-kviz.js',
  'data-boost.js'
];

const BUCKET_COUNT = 32;
const MAX_ENTRIES_PER_CAT = 800;
const MAX_REDIRECTS_PER_CAT = 600;
const MAX_REDIRECT_TITLES_PER_CAT = 120;
const REDIRECT_BATCH_SIZE = 50;
const FETCH_TIMEOUT_MS = 6000;
const POLITE_DELAY_MS = 180;
const USER_AGENT = 'MeddigTesoPracticeLexiconBot/1.0 (+https://meddig-teso.meddigteso.workers.dev/)';

function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

function loadStaticCategories() {
  const ctx = { console };
  ctx.window = ctx;
  ctx.globalThis = ctx;
  vm.createContext(ctx);
  for (const f of DATA_FILES) {
    const p = path.join(ROOT_DIR, f);
    if (fs.existsSync(p)) {
      vm.runInContext(fs.readFileSync(p, 'utf8'), ctx, { filename: f });
    }
  }
  const byId = new Map();
  for (const c of (ctx.MEDDIG_CATEGORIES || [])) {
    if (c && c.id && c.closedSet !== true) byId.set(c.id, c);
  }
  return byId;
}

function collectBaseNormsAndTitles(cat) {
  const existingNorms = new Set();
  const titles = [];
  const seenTitle = new Set();
  for (let t = 1; t <= 7; t++) {
    const raw = (cat.tiers && (cat.tiers[String(t)] !== undefined ? cat.tiers[String(t)] : cat.tiers[t])) || '';
    for (const part of String(raw).split('|')) {
      const clean = part.trim();
      if (!clean) continue;
      const label = shared.stripParens(clean) || clean;
      const n = shared.normalizeText(label, true);
      if (n) existingNorms.add(n);
      const tl = label.toLowerCase();
      if (label.length >= 2 && label.length <= 64 && !seenTitle.has(tl)) {
        seenTitle.add(tl);
        titles.push(label);
      }
    }
  }
  if (cat.aliases && typeof cat.aliases === 'object') {
    for (const aliasKey of Object.keys(cat.aliases)) {
      const n = shared.normalizeText(aliasKey, true);
      if (n) existingNorms.add(n);
    }
  }
  return { existingNorms, titles };
}

function shouldSkipRedirectTitle(title) {
  const t = String(title || '').trim();
  if (!t || t.length < 2 || t.length > 72) return true;
  if (t.includes(':')) return true;
  if (/\((egyértelműsítő|listája)/i.test(t)) return true;
  if (/^lista\b/i.test(t)) return true;
  return false;
}

async function fetchHuWikiRedirectsBatch(titles, fetchImpl = fetch) {
  const url =
    'https://hu.wikipedia.org/w/api.php?action=query&prop=redirects&rdnamespace=0&rdlimit=max&redirects=1&format=json&titles=' +
    encodeURIComponent(titles.join('|'));
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), FETCH_TIMEOUT_MS);
  try {
    const res = await fetchImpl(url, {
      headers: { 'User-Agent': USER_AGENT, Accept: 'application/json' },
      signal: ctrl.signal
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
    clearTimeout(timer);
  }
}

function bucketIndexForCategory(catId) {
  const digest = crypto.createHash('sha256').update(String(catId)).digest();
  return digest[0] % BUCKET_COUNT;
}

function parseArgs(argv) {
  const opts = {
    cacheFile: null,
    limit: 0,
    maxEntries: MAX_ENTRIES_PER_CAT,
    maxRedirects: MAX_REDIRECTS_PER_CAT,
    skipRedirects: false,
    onlyNew: false
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--cache' && i + 1 < argv.length) opts.cacheFile = path.resolve(argv[++i]);
    else if (a === '--limit' && i + 1 < argv.length) opts.limit = Number(argv[++i]) || 0;
    else if (a === '--max-entries' && i + 1 < argv.length) opts.maxEntries = Number(argv[++i]) || MAX_ENTRIES_PER_CAT;
    else if (a === '--max-redirects' && i + 1 < argv.length) opts.maxRedirects = Number(argv[++i]) || MAX_REDIRECTS_PER_CAT;
    else if (a === '--skip-redirects') opts.skipRedirects = true;
    else if (a === '--only-new') opts.onlyNew = true;
  }
  return opts;
}

async function seedCacheFromExistingDays(rawCache) {
  const daysDir = path.join(ROOT_DIR, 'days');
  if (!fs.existsSync(daysDir)) return 0;
  let seeded = 0;
  const files = fs.readdirSync(daysDir).filter(n => /^\d+-lexicon\.json$/.test(n)).sort();
  for (const name of files) {
    try {
      const obj = JSON.parse(fs.readFileSync(path.join(daysDir, name), 'utf8'));
      const cats = (obj && obj.categories) || {};
      for (const [catId, catLex] of Object.entries(cats)) {
        if (!catLex || typeof catLex !== 'object') continue;
        const entryCount = Object.keys(catLex.entries || {}).length;
        const redirCount = Object.keys(catLex.redirects || {}).length;
        if (entryCount + redirCount === 0) continue;
        const prev = rawCache[catId];
        const prevScore = prev ? (Object.keys(prev.entries || {}).length + Object.keys(prev.redirects || {}).length) : -1;
        if (entryCount + redirCount > prevScore) {
          rawCache[catId] = {
            entries: catLex.entries || {},
            redirects: catLex.redirects || {},
            seededFrom: name
          };
          seeded += 1;
        }
      }
    } catch (_) {}
  }
  return seeded;
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  reloadLexiconCatalog();
  const catalog = JSON.parse(fs.readFileSync(CATALOG_PATH, 'utf8'));
  const staticCats = loadStaticCategories();
  const learnedCats = fs.existsSync(LEARNED_JSON_PATH)
    ? ((JSON.parse(fs.readFileSync(LEARNED_JSON_PATH, 'utf8')).categories) || {})
    : {};

  let rawCache = {};
  if (opts.cacheFile && fs.existsSync(opts.cacheFile)) {
    try {
      rawCache = JSON.parse(fs.readFileSync(opts.cacheFile, 'utf8'));
    } catch (_) {}
  }

  // Always opportunistically seed rich existing daily lexicons so we never re-fetch them
  const seededCount = await seedCacheFromExistingDays(rawCache);
  console.log(`[practice-lexicons] Seeded/updated ${seededCount} categories from existing days/*-lexicon.json`);

  const targetIds = [...staticCats.keys()].sort();
  const toFetch = targetIds.filter(id => {
    const entry = catalog[id];
    const hasStruct = entry && (entry.mode === 'structured' || entry.mode === 'handtuned') && hasStructuredSource(id);
    if (!hasStruct) return false;
    if (opts.onlyNew && rawCache[id] && Object.keys(rawCache[id].entries || {}).length > 0) return false;
    return true;
  });

  const activeList = opts.limit > 0 ? toFetch.slice(0, opts.limit) : toFetch;
  console.log(`[practice-lexicons] Static categories: ${targetIds.length}, structured to build: ${activeList.length} (cached: ${Object.keys(rawCache).length})`);

  let fetchedOk = 0;
  let fetchedEmpty = 0;
  for (let i = 0; i < activeList.length; i++) {
    const catId = activeList[i];
    const cat = staticCats.get(catId);
    const { existingNorms, titles } = collectBaseNormsAndTitles(cat);

    const cached = rawCache[catId];
    // Reuse cached entry if it already came from a full structured fetch
    if (cached && cached.fetchedAt && Object.keys(cached.entries || {}).length >= 10) {
      continue;
    }

    const entries = {};
    const redirects = {};
    const knownNorms = new Set(existingNorms);
    const titleToNorm = new Map();
    for (const t of titles) {
      const n = shared.normalizeText(t, true);
      if (n && !titleToNorm.has(t.toLowerCase())) titleToNorm.set(t.toLowerCase(), n);
    }
    // Preserve any existing seeded entries first
    if (cached && cached.entries) {
      for (const [k, v] of Object.entries(cached.entries)) {
        if (Object.keys(entries).length >= opts.maxEntries) break;
        if (knownNorms.has(k)) continue;
        entries[k] = v;
        knownNorms.add(k);
        if (Array.isArray(v) && v[0]) titleToNorm.set(String(v[0]).toLowerCase(), k);
      }
    }

    // Fetch structured Wiki/Wikidata/Wiktionary items
    let structRes = null;
    try {
      structRes = await fetchStructuredCategoryItems(catId, {
        maxItems: opts.maxEntries,
        quiet: true,
        enrich: false
      });
    } catch (_) {
      structRes = null;
    }

    const structItems = Array.isArray(structRes)
      ? structRes
      : ((structRes && Array.isArray(structRes.items)) ? structRes.items : []);
    for (const item of structItems) {
      if (Object.keys(entries).length >= opts.maxEntries) break;
      const label = shared.stripParens(item.label || '') || String(item.label || '').trim();
      if (!label) continue;
      const n = shared.normalizeText(label, true);
      if (!n || knownNorms.has(n)) continue;
      const tier = Math.max(1, Math.min(7, Number(item.tier) || 4));
      entries[n] = [label, tier];
      knownNorms.add(n);
      titleToNorm.set(label.toLowerCase(), n);
      if (Array.isArray(item.aliases)) {
        for (const al of item.aliases) {
          if (Object.keys(redirects).length >= opts.maxRedirects) break;
          const alNorm = shared.normalizeText(shared.stripParens(al) || al, true);
          if (!alNorm || alNorm === n || knownNorms.has(alNorm) || redirects[alNorm]) continue;
          redirects[alNorm] = n;
        }
      }
    }

    // Merge learned community answers
    const learnedList = learnedCats[catId];
    if (Array.isArray(learnedList)) {
      for (const item of learnedList) {
        if (Object.keys(entries).length >= opts.maxEntries) break;
        const label = String((item && (item.label || item.canonical)) || '').trim();
        if (!label) continue;
        const n = shared.normalizeText(label, true);
        if (!n || knownNorms.has(n)) continue;
        entries[n] = [label, Math.max(1, Math.min(7, Number(item.tier) || 5))];
        knownNorms.add(n);
      }
    }

    // Preserve seeded redirects
    if (cached && cached.redirects) {
      for (const [rk, rv] of Object.entries(cached.redirects)) {
        if (Object.keys(redirects).length >= opts.maxRedirects) break;
        if (!redirects[rk] && (entries[rv] || existingNorms.has(rv))) {
          redirects[rk] = rv;
        }
      }
    }

    // Optional HU Wikipedia redirects for top local titles (only if not skipping)
    if (!opts.skipRedirects && titles.length > 0 && Object.keys(redirects).length < opts.maxRedirects) {
      const batchTitles = titles.slice(0, MAX_REDIRECT_TITLES_PER_CAT);
      for (let b = 0; b < batchTitles.length; b += REDIRECT_BATCH_SIZE) {
        if (Object.keys(redirects).length >= opts.maxRedirects) break;
        const slice = batchTitles.slice(b, b + REDIRECT_BATCH_SIZE);
        const rds = await fetchHuWikiRedirectsBatch(slice);
        for (const rd of rds) {
          if (Object.keys(redirects).length >= opts.maxRedirects) break;
          if (shouldSkipRedirectTitle(rd.from)) continue;
          const targetNorm = titleToNorm.get(rd.to.toLowerCase()) || shared.normalizeText(shared.stripParens(rd.to) || rd.to, true);
          const fromNorm = shared.normalizeText(shared.stripParens(rd.from) || rd.from, true);
          if (!fromNorm || !targetNorm || fromNorm === targetNorm || knownNorms.has(fromNorm) || redirects[fromNorm]) continue;
          if (entries[targetNorm]) {
            redirects[fromNorm] = targetNorm;
          }
        }
        await sleep(POLITE_DELAY_MS);
      }
    }

    const eCount = Object.keys(entries).length;
    const rCount = Object.keys(redirects).length;
    if (eCount > 0 || rCount > 0) {
      rawCache[catId] = { entries, redirects, fetchedAt: new Date().toISOString() };
      fetchedOk += 1;
    } else {
      rawCache[catId] = { entries: {}, redirects: {}, fetchedAt: new Date().toISOString() };
      fetchedEmpty += 1;
    }

    if ((i + 1) % 15 === 0 || i === activeList.length - 1) {
      console.log(`[practice-lexicons] Progress ${i + 1}/${activeList.length} (ok=${fetchedOk}, empty=${fetchedEmpty})`);
      if (opts.cacheFile) {
        fs.mkdirSync(path.dirname(opts.cacheFile), { recursive: true });
        fs.writeFileSync(opts.cacheFile, JSON.stringify(rawCache));
      }
    }
    await sleep(POLITE_DELAY_MS);
  }

  // Shard all populated categories into 32 deterministic buckets
  fs.rmSync(LEXICONS_DIR, { recursive: true, force: true });
  fs.mkdirSync(LEXICONS_DIR, { recursive: true });

  const buckets = Array.from({ length: BUCKET_COUNT }, () => ({}));
  let totalCats = 0;
  let totalEntries = 0;
  let totalRedirects = 0;

  for (const catId of Object.keys(rawCache).sort()) {
    if (!staticCats.has(catId)) continue;
    const item = rawCache[catId];
    if (!item || typeof item !== 'object') continue;
    const trimmedEntries = {};
    const entryKeys = Object.keys(item.entries || {}).slice(0, opts.maxEntries);
    for (const k of entryKeys) trimmedEntries[k] = item.entries[k];
    const trimmedRedirects = {};
    const redirKeys = Object.keys(item.redirects || {}).slice(0, opts.maxRedirects);
    for (const k of redirKeys) {
      const target = item.redirects[k];
      if (Object.prototype.hasOwnProperty.call(trimmedEntries, target)) {
        trimmedRedirects[k] = target;
      }
    }
    const eLen = Object.keys(trimmedEntries).length;
    const rLen = Object.keys(trimmedRedirects).length;
    if (eLen === 0 && rLen === 0) continue;
    const bIdx = bucketIndexForCategory(catId);
    buckets[bIdx][catId] = { entries: trimmedEntries, redirects: trimmedRedirects };
    totalCats += 1;
    totalEntries += eLen;
    totalRedirects += rLen;
  }

  const catToBucket = {};
  let totalBytes = 0;
  let bucketFileCount = 0;
  for (let b = 0; b < BUCKET_COUNT; b++) {
    const catsMap = buckets[b];
    const catIds = Object.keys(catsMap).sort();
    if (catIds.length === 0) continue;
    const payload = { schemaVersion: 1, bucket: b, categories: {} };
    for (const id of catIds) payload.categories[id] = catsMap[id];
    const raw = JSON.stringify(payload);
    const hash = crypto.createHash('sha256').update(raw).digest('hex').slice(0, 8);
    const hexIdx = b.toString(16).padStart(2, '0');
    const filename = `bucket-${hexIdx}.${hash}.json`;
    fs.writeFileSync(path.join(LEXICONS_DIR, filename), raw, 'utf8');
    totalBytes += Buffer.byteLength(raw, 'utf8');
    bucketFileCount += 1;
    for (const id of catIds) catToBucket[id] = filename;
  }

  const manifest = {
    schemaVersion: 1,
    bucketCount: BUCKET_COUNT,
    categoryCount: totalCats,
    totalEntries,
    totalRedirects,
    totalBytes,
    generatedAt: new Date().toISOString(),
    catToBucket
  };
  const manifestPath = path.join(LEXICONS_DIR, 'manifest.json');
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
  console.log(
    `[practice-lexicons] DONE: ${bucketFileCount} buckets, ${totalCats} cats, ` +
    `${totalEntries} entries, ${totalRedirects} redirects, ${(totalBytes / 1024 / 1024).toFixed(2)} MB`
  );
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
