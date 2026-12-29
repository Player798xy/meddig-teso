import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import {
  CATEGORY_SOURCE_SPECS,
  compileWdTemplate,
  isForbiddenMetaCategory
} from './lexicon-sources.mjs';
import { EXTRA_DYNAMIC_TOPIC_SPECS } from './dynamic-topics-extra.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const CATALOG_PATH = path.join(__dirname, 'lexicon-catalog.json');
const USER_AGENT = 'MeddigTesoCatalogValidator/1.0 (+https://meddig-teso.meddigteso.workers.dev/)';

const DATA_FILES = [
  'data-magyarorszag.js', 'data-magyarorszag-2.js',
  'data-altalanos.js', 'data-altalanos-2.js',
  'data-jatekos.js', 'data-jatekos-2.js',
  'data-kviz.js', 'data-kviz-2.js',
  'data-extra.js', 'data-listak.js',
  'data-krillion-altalanos.js', 'data-krillion-jatekos.js', 'data-krillion-kviz.js', 'data-krillion-magyar.js',
  'data-krillion-altalanos-2.js', 'data-krillion-jatekos-2.js', 'data-krillion-kviz-2.js', 'data-krillion-magyar-2.js',
  'data-krillion-altalanos-3.js', 'data-krillion-altalanos-4.js', 'data-krillion-altalanos-5.js',
  'data-krillion-jatekos-3.js', 'data-krillion-jatekos-4.js', 'data-krillion-jatekos-5.js',
  'data-krillion-kviz-3.js', 'data-krillion-kviz-4.js', 'data-krillion-kviz-5.js',
  'data-krillion-magyar-3.js', 'data-krillion-magyar-4.js', 'data-krillion-magyar-5.js',
  'data-boost.js'
];

const VALID_MODES = new Set(['handtuned', 'closed', 'redirect_only', 'structured']);
const EMOJI_RE = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u;

function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

export function loadAllExpectedIds() {
  const ctx = { console };
  ctx.window = ctx;
  ctx.globalThis = ctx;
  vm.createContext(ctx);
  for (const f of DATA_FILES) {
    vm.runInContext(fs.readFileSync(path.join(ROOT_DIR, f), 'utf8'), ctx, { filename: f });
  }
  const staticCats = ctx.MEDDIG_CATEGORIES || [];
  const staticIds = staticCats.map(c => c.id);

  const gdSrc = fs.readFileSync(path.join(ROOT_DIR, 'scripts/generate-daily.mjs'), 'utf8');
  const start = gdSrc.indexOf('const BASE_DYNAMIC_TOPIC_SPECS');
  const end = gdSrc.indexOf('const BASE_DYNAMIC_TOPIC_TAGS');
  const slice = gdSrc.slice(start, end) + '\nexport_specs = BASE_DYNAMIC_TOPIC_SPECS;';
  const gdCtx = { export_specs: null };
  vm.createContext(gdCtx);
  vm.runInContext(slice, gdCtx, { filename: 'base-dyn.js' });
  const baseDyn = gdCtx.export_specs || [];
  const dynIds = [...new Set([...baseDyn, ...EXTRA_DYNAMIC_TOPIC_SPECS].map(s => s && s.id).filter(Boolean))];
  const handTunedIds = Object.keys(CATEGORY_SOURCE_SPECS);
  const allExpected = new Set([...staticIds, ...dynIds, ...handTunedIds]);

  return { staticIds, dynIds, handTunedIds, allExpected };
}

function collectQidsFromTemplate(src) {
  const out = [];
  for (const k of ['qids', 'sportQids', 'targets', 'typeQids']) {
    if (Array.isArray(src[k])) {
      for (const q of src[k]) if (typeof q === 'string' && /^Q\d+$/i.test(q)) out.push(q.toUpperCase());
    }
  }
  for (const k of ['country', 'citizenship']) {
    if (typeof src[k] === 'string' && /^Q\d+$/i.test(src[k])) out.push(src[k].toUpperCase());
  }
  return out;
}

async function fetchJsonRetry(url, timeoutMs = 15000) {
  for (let attempt = 1; attempt <= 2; attempt++) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeoutMs);
    try {
      const res = await fetch(url, {
        headers: { 'User-Agent': USER_AGENT, Accept: 'application/json' },
        signal: ctrl.signal
      });
      if (res.status === 429 || res.status >= 500) {
        if (attempt < 2) {
          await sleep(1200 * attempt);
          continue;
        }
        return null;
      }
      if (!res.ok) return null;
      return await res.json();
    } catch (_) {
      if (attempt < 2) {
        await sleep(1000);
        continue;
      }
      return null;
    } finally {
      clearTimeout(timer);
    }
  }
  return null;
}

async function checkCategoryInfoLive(apiBase, titles) {
  const valid = new Map(); // requestedTitle -> { pages, subcats }
  const batches = [];
  for (let i = 0; i < titles.length; i += 50) batches.push(titles.slice(i, i + 50));

  for (let i = 0; i < batches.length; i++) {
    if (i > 0) await sleep(80);
    const batch = batches[i];
    const url =
      `${apiBase}?action=query&prop=categoryinfo&redirects=1&format=json&titles=${encodeURIComponent(batch.join('|'))}`;
    const data = await fetchJsonRetry(url);
    if (!data || !data.query || !data.query.pages) continue;

    const normMap = new Map();
    if (Array.isArray(data.query.normalized)) {
      for (const n of data.query.normalized) if (n && n.from && n.to) normMap.set(n.from, n.to);
    }
    const redirMap = new Map();
    if (Array.isArray(data.query.redirects)) {
      for (const r of data.query.redirects) if (r && r.from && r.to) redirMap.set(r.from, r.to);
    }
    const byTitle = new Map();
    for (const p of Object.values(data.query.pages)) {
      if (!p || !p.title || p.missing !== undefined) continue;
      const ci = p.categoryinfo || {};
      byTitle.set(p.title, { pages: Number(ci.pages) || 0, subcats: Number(ci.subcats) || 0 });
    }
    for (const orig of batch) {
      let cur = orig;
      if (normMap.has(cur)) cur = normMap.get(cur);
      if (redirMap.has(cur)) cur = redirMap.get(cur);
      const info = byTitle.get(cur) || byTitle.get(orig);
      if (info && info.pages + info.subcats > 0) {
        valid.set(orig, info);
      }
    }
  }
  return valid;
}

async function checkQidsLive(qids) {
  const valid = new Set();
  const batches = [];
  for (let i = 0; i < qids.length; i += 50) batches.push(qids.slice(i, i + 50));

  for (let i = 0; i < batches.length; i++) {
    if (i > 0) await sleep(80);
    const batch = batches[i];
    const url =
      `https://www.wikidata.org/w/api.php?action=wbgetentities&ids=${encodeURIComponent(batch.join('|'))}` +
      `&props=labels&languages=hu|en&format=json`;
    const data = await fetchJsonRetry(url);
    if (!data || !data.entities) continue;
    for (const [qid, ent] of Object.entries(data.entities)) {
      if (ent && ent.missing === undefined) valid.add(qid.toUpperCase());
    }
  }
  return valid;
}

function parseArgs(argv) {
  const opts = { live: false, prune: false, report: null };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--live') opts.live = true;
    else if (argv[i] === '--prune') opts.prune = true;
    else if (argv[i] === '--report' && i + 1 < argv.length) opts.report = argv[++i];
  }
  return opts;
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (!fs.existsSync(CATALOG_PATH)) {
    console.error(`Catalog file not found: ${CATALOG_PATH}`);
    process.exit(1);
  }
  const raw = fs.readFileSync(CATALOG_PATH, 'utf8');
  if (EMOJI_RE.test(raw)) {
    console.error('ERROR: Emoji found in lexicon-catalog.json');
    process.exit(1);
  }
  const catalog = JSON.parse(raw);
  const { staticIds, dynIds, handTunedIds, allExpected } = loadAllExpectedIds();

  const errors = [];
  const warnings = [];
  const modeCounts = { handtuned: 0, closed: 0, redirect_only: 0, structured: 0 };
  const sourceTypeCounts = { wikiCat: 0, wiktionaryCat: 0, wdTemplate: 0 };

  const huWikiCats = new Set();
  const enWikiCats = new Set();
  const huWiktCats = new Set();
  const enWiktCats = new Set();
  const allQids = new Set();

  for (const id of allExpected) {
    if (!Object.prototype.hasOwnProperty.call(catalog, id)) {
      errors.push(`MISSING ID in catalog: ${id}`);
    }
  }
  for (const id of Object.keys(catalog)) {
    if (!allExpected.has(id)) {
      errors.push(`EXTRA/ORPHAN ID in catalog: ${id}`);
    }
  }

  for (const [id, entry] of Object.entries(catalog)) {
    if (!entry || typeof entry !== 'object' || !VALID_MODES.has(entry.mode)) {
      errors.push(`INVALID mode for ${id}: ${JSON.stringify(entry)}`);
      continue;
    }
    modeCounts[entry.mode] += 1;
    if (entry.mode === 'structured') {
      if (!Array.isArray(entry.sources) || entry.sources.length === 0) {
        errors.push(`EMPTY sources for structured category ${id}`);
        continue;
      }
      for (const src of entry.sources) {
        if (!src || typeof src !== 'object') {
          errors.push(`INVALID source object in ${id}`);
          continue;
        }
        if (src.type === 'wikiCat') {
          sourceTypeCounts.wikiCat += 1;
          if (!src.cat || isForbiddenMetaCategory(src.cat)) {
            errors.push(`FORBIDDEN/INVALID wikiCat in ${id}: ${src.cat}`);
          } else if (src.lang === 'en') enWikiCats.add(src.cat);
          else huWikiCats.add(src.cat);
        } else if (src.type === 'wiktionaryCat') {
          sourceTypeCounts.wiktionaryCat += 1;
          if (!src.cat || isForbiddenMetaCategory(src.cat)) {
            errors.push(`FORBIDDEN/INVALID wiktionaryCat in ${id}: ${src.cat}`);
          } else if (src.lang === 'en') enWiktCats.add(src.cat);
          else huWiktCats.add(src.cat);
        } else if (src.type === 'wdTemplate') {
          sourceTypeCounts.wdTemplate += 1;
          const sparql = compileWdTemplate(src);
          if (!sparql) {
            errors.push(`INVALID wdTemplate in ${id}: ${JSON.stringify(src)}`);
          } else {
            for (const q of collectQidsFromTemplate(src)) allQids.add(q);
          }
        } else {
          errors.push(`UNKNOWN source type in ${id}: ${src.type}`);
        }
      }
    }
  }

  console.log(`Catalog IDs: ${Object.keys(catalog).length} (expected ${allExpected.size}: ${staticIds.length} static + ${dynIds.length} dynamic + ${handTunedIds.length} hand-tuned)`);
  console.log(`Modes:`, modeCounts);
  console.log(`Source refs:`, sourceTypeCounts);
  console.log(`Unique refs: huWiki=${huWikiCats.size}, enWiki=${enWikiCats.size}, huWikt=${huWiktCats.size}, enWikt=${enWiktCats.size}, qids=${allQids.size}`);

  let brokenHuWiki = [];
  let brokenEnWiki = [];
  let brokenHuWikt = [];
  let brokenEnWikt = [];
  let brokenQids = [];

  if (opts.live) {
    console.log('Running --live verification against Wikimedia & Wikidata...');
    const validHuWiki = await checkCategoryInfoLive('https://hu.wikipedia.org/w/api.php', [...huWikiCats]);
    const validEnWiki = enWikiCats.size ? await checkCategoryInfoLive('https://en.wikipedia.org/w/api.php', [...enWikiCats]) : new Map();
    const validHuWikt = huWiktCats.size ? await checkCategoryInfoLive('https://hu.wiktionary.org/w/api.php', [...huWiktCats]) : new Map();
    const validEnWikt = enWiktCats.size ? await checkCategoryInfoLive('https://en.wiktionary.org/w/api.php', [...enWiktCats]) : new Map();
    const validQids = allQids.size ? await checkQidsLive([...allQids]) : new Set();

    brokenHuWiki = [...huWikiCats].filter(c => !validHuWiki.has(c));
    brokenEnWiki = [...enWikiCats].filter(c => !validEnWiki.has(c));
    brokenHuWikt = [...huWiktCats].filter(c => !validHuWikt.has(c));
    brokenEnWikt = [...enWiktCats].filter(c => !validEnWikt.has(c));
    brokenQids = [...allQids].filter(q => !validQids.has(q));

    console.log(`Live valid: huWiki=${validHuWiki.size}/${huWikiCats.size}, enWiki=${validEnWiki.size}/${enWikiCats.size}, huWikt=${validHuWikt.size}/${huWiktCats.size}, qids=${validQids.size}/${allQids.size}`);

    if (brokenHuWiki.length) warnings.push(`Broken/empty huWiki (${brokenHuWiki.length}): ${brokenHuWiki.slice(0, 20).join(' | ')}`);
    if (brokenEnWiki.length) warnings.push(`Broken/empty enWiki (${brokenEnWiki.length}): ${brokenEnWiki.slice(0, 20).join(' | ')}`);
    if (brokenHuWikt.length) warnings.push(`Broken/empty huWikt (${brokenHuWikt.length}): ${brokenHuWikt.slice(0, 20).join(' | ')}`);
    if (brokenEnWikt.length) warnings.push(`Broken/empty enWikt (${brokenEnWikt.length}): ${brokenEnWikt.slice(0, 20).join(' | ')}`);
    if (brokenQids.length) warnings.push(`Invalid QIDs (${brokenQids.length}): ${brokenQids.slice(0, 20).join(' | ')}`);

    if (opts.prune && (brokenHuWiki.length || brokenEnWiki.length || brokenHuWikt.length || brokenEnWikt.length || brokenQids.length)) {
      const bHu = new Set(brokenHuWiki);
      const bEn = new Set(brokenEnWiki);
      const bHw = new Set(brokenHuWikt);
      const bEw = new Set(brokenEnWikt);
      const bQ = new Set(brokenQids);
      let prunedSources = 0;
      let downgraded = 0;
      for (const [id, entry] of Object.entries(catalog)) {
        if (entry.mode !== 'structured') continue;
        const kept = entry.sources.filter(src => {
          if (src.type === 'wikiCat') {
            if ((src.lang === 'en' ? bEn : bHu).has(src.cat)) { prunedSources++; return false; }
            return true;
          }
          if (src.type === 'wiktionaryCat') {
            if ((src.lang === 'en' ? bEw : bHw).has(src.cat)) { prunedSources++; return false; }
            return true;
          }
          if (src.type === 'wdTemplate') {
            const qs = collectQidsFromTemplate(src);
            if (qs.some(q => bQ.has(q))) { prunedSources++; return false; }
            return true;
          }
          return false;
        });
        if (kept.length === 0) {
          catalog[id] = { mode: 'redirect_only', reason: 'All candidate sources failed live validation; using HU Wiki redirects' };
          downgraded++;
        } else {
          entry.sources = kept;
        }
      }
      const sorted = {};
      for (const k of Object.keys(catalog).sort()) sorted[k] = catalog[k];
      fs.writeFileSync(CATALOG_PATH, JSON.stringify(sorted, null, 2) + '\n', 'utf8');
      console.log(`Pruned ${prunedSources} broken source(s), downgraded ${downgraded} category(ies) to redirect_only.`);
      // Clear broken counts after pruning? Wait: let caller re-run --live to prove 0 broken!
    }
  }

  if (opts.report) {
    fs.writeFileSync(
      opts.report,
      JSON.stringify({ modeCounts, sourceTypeCounts, errors, warnings, brokenHuWiki, brokenEnWiki, brokenHuWikt, brokenEnWikt, brokenQids }, null, 2),
      'utf8'
    );
  }

  for (const w of warnings) console.warn(`WARN: ${w}`);
  if (errors.length > 0) {
    for (const e of errors.slice(0, 50)) console.error(`ERROR: ${e}`);
    console.error(`Total schema/coverage errors: ${errors.length}`);
    process.exit(1);
  }
  if (opts.live && !opts.prune && (brokenHuWiki.length || brokenEnWiki.length || brokenHuWikt.length || brokenEnWikt.length || brokenQids.length)) {
    console.error('Live validation found broken references.');
    process.exit(1);
  }
  console.log('Catalog validation PASSED.');
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  main().catch(err => {
    console.error(err);
    process.exit(1);
  });
}
