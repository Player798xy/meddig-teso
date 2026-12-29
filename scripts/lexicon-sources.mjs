import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CATALOG_PATH = path.join(__dirname, 'lexicon-catalog.json');

const WDQS_ENDPOINT = 'https://query.wikidata.org/sparql';
const WIKIDATA_API_ENDPOINT = 'https://www.wikidata.org/w/api.php';
const JOLPICA_F1_BASE = 'https://api.jolpi.ca/ergast/f1';
const USER_AGENT = 'MeddigTesoLexiconBot/2.0 (+https://meddig-teso.meddigteso.workers.dev/)';
const WDQS_TIMEOUT_MS = 20000;
const WDQS_RETRY_BACKOFF_MS = 1500;
const API_TIMEOUT_MS = 10000;
const POLITE_DELAY_MS = 250;
const WIKI_POLITE_DELAY_MS = 100;
const JOLPICA_PAGE_LIMIT = 100;
const JOLPICA_MAX_PAGES = 12;
const WIKI_ENRICH_MAX_TITLES = 400;
const WIKI_MAX_SUBCATS = 25;
const WIKI_DEFAULT_MAX_ITEMS = 500;
const WIKI_BATCH_SIZE = 50;

export const FORBIDDEN_SUBCAT_RE =
  /(csonk|sablon|portál|listá|egyértelműsítő|kategória|wikipédia|navigációs|forrás|született|elhunyt|\d{4}-ben|\d{1,2}\.\s*század|díjasok|kép|fájl|\bstubs?\b|\btemplates?\b|\blists? of\b|\bdisambiguation\b|\bcategory\b|\bwikipedia\b|\bbirths\b|\bdeaths\b)/i;

const FORBIDDEN_META_CAT_RE =
  /^(?:Kategória|Category):\s*(?:(?:Élő személyek|Férfiak|Nők|Magyarok|Emberek|Történelem|Földrajz|Tudomány|Kultúra|Sport|Művészet|Living people|People|Men|Women|History|Geography|Science|Culture|Sports|Arts)\s*$|.*?(?:született|elhunyt|births|deaths|csonk|sablon|stub|template|karbantartás|maintenance))/i;

const NON_PERSON_TITLE_RE =
  /(\btörténete\b|\blistája\b|\bválogatott\b|\bszövetség\b|\bbajnokság\b|\bmúzeum\b|^Magyarország\b)/i;

const ALLOWED_PART_OF_PROPS = new Set(['P361', 'P4552', 'P131', 'P30', 'P136', 'P17']);
const RETRYABLE_WDQS_STATUS = new Set([429, 500, 502, 503, 504]);

function loadCatalogFromDisk() {
  try {
    if (!fs.existsSync(CATALOG_PATH)) return {};
    const raw = fs.readFileSync(CATALOG_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  } catch (err) {
    console.warn(`[lexicon-sources] Failed to load lexicon-catalog.json: ${err && err.message ? err.message : err}`);
    return {};
  }
}

export let LEXICON_CATALOG = loadCatalogFromDisk();

export function reloadLexiconCatalog() {
  LEXICON_CATALOG = loadCatalogFromDisk();
  return LEXICON_CATALOG;
}

export function isForbiddenMetaCategory(catTitle) {
  if (typeof catTitle !== 'string') return true;
  const s = catTitle.trim();
  if (!s) return true;
  if (!/^(?:Kategória|Category):/i.test(s)) return true;
  return FORBIDDEN_META_CAT_RE.test(s);
}

function compileSafeRegex(pattern) {
  if (!pattern || typeof pattern !== 'string') return null;
  try {
    return new RegExp(pattern, 'i');
  } catch (_) {
    return null;
  }
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export function isCleanStructuredLabel(str) {
  if (typeof str !== 'string') return false;
  const s = str.trim();
  if (s.length < 2 || s.length > 75) return false;
  if (/^Q\d+$/i.test(s)) return false;
  if (s.includes(':')) return false;
  if (/(egyértelműsítő|listája|\blist of\b|^lista\b)/i.test(s)) return false;
  if (/^https?:\/\//i.test(s) || /\bwww\./i.test(s)) return false;
  return true;
}

export function sitelinksToTier(sitelinks, rankIndex = 0, totalCount = 0) {
  const sl = Number(sitelinks) || 0;
  const total = Math.max(0, Number(totalCount) || 0);
  const rankRatio = total > 0 ? Math.max(0, Number(rankIndex) || 0) / total : 1;

  if (sl >= 90 || (total >= 20 && rankRatio < 0.03 && sl >= 45)) return 1;
  if (sl >= 55 || (total >= 20 && rankRatio < 0.08 && sl >= 30)) return 2;
  if (sl >= 35 || (total >= 20 && rankRatio < 0.16 && sl >= 18)) return 3;
  if (sl >= 20 || (total >= 20 && rankRatio < 0.30 && sl >= 10)) return 4;
  if (sl >= 10 || (total >= 20 && rankRatio < 0.55)) return 5;
  if (sl >= 5 || (total >= 20 && rankRatio < 0.80)) return 6;
  return 7;
}

function normalizeLabelKey(str) {
  return String(str || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

function buildItemsFromMap(itemMap) {
  const entries = [];
  for (const rec of itemMap.values()) {
    const label = rec.huLabel || rec.enLabel || rec.localLabel || '';
    if (!isCleanStructuredLabel(label)) continue;

    const labelKey = normalizeLabelKey(label);
    const seenAlias = new Set([labelKey]);
    const aliases = [];
    for (const candidate of [rec.huLabel, rec.enLabel, rec.localLabel, ...(rec.extraAliases || [])]) {
      if (!isCleanStructuredLabel(candidate)) continue;
      const k = normalizeLabelKey(candidate);
      if (!k || seenAlias.has(k)) continue;
      seenAlias.add(k);
      aliases.push(candidate.trim());
    }

    const seenShort = new Set([labelKey]);
    const shortAliases = [];
    for (const code of rec.codes || []) {
      const c = String(code || '').trim();
      if (!/^[A-Za-z0-9]{1,3}$/.test(c)) continue;
      const ck = c.toLowerCase();
      if (seenShort.has(ck) || seenAlias.has(ck)) continue;
      seenShort.add(ck);
      shortAliases.push(c);
    }

    entries.push({
      item: rec.item || '',
      label: label.trim(),
      aliases,
      shortAliases,
      sitelinks: rec.sitelinks || 0
    });
  }

  entries.sort((a, b) => {
    if (b.sitelinks !== a.sitelinks) return b.sitelinks - a.sitelinks;
    return a.label.localeCompare(b.label, 'hu');
  });

  const total = entries.length;
  return entries.map((entry, idx) => ({
    label: entry.label,
    aliases: entry.aliases,
    shortAliases: entry.shortAliases,
    sitelinks: entry.sitelinks,
    tier: sitelinksToTier(entry.sitelinks, idx, total)
  }));
}

function mergeStructuredItems(lists) {
  const byKey = new Map();
  for (const list of lists) {
    if (!Array.isArray(list)) continue;
    for (const item of list) {
      if (!item || !isCleanStructuredLabel(item.label)) continue;
      const key = normalizeLabelKey(item.label);
      const existing = byKey.get(key);
      if (!existing) {
        byKey.set(key, {
          item: key,
          huLabel: item.label.trim(),
          enLabel: '',
          localLabel: '',
          extraAliases: Array.isArray(item.aliases) ? item.aliases.slice() : [],
          codes: Array.isArray(item.shortAliases) ? item.shortAliases.slice() : [],
          sitelinks: Number(item.sitelinks) || 0
        });
      } else {
        if ((Number(item.sitelinks) || 0) > existing.sitelinks) {
          existing.sitelinks = Number(item.sitelinks) || 0;
        }
        if (Array.isArray(item.aliases)) {
          existing.extraAliases.push(...item.aliases);
        }
        if (Array.isArray(item.shortAliases)) {
          existing.codes.push(...item.shortAliases);
        }
      }
    }
  }
  return buildItemsFromMap(byKey);
}

export async function queryWikidataSparql(sparql, fetchImpl = fetch, options = {}) {
  if (typeof fetchImpl !== 'function' || !sparql) return [];
  const timeoutMs = Number(options.timeoutMs) > 0 ? Number(options.timeoutMs) : WDQS_TIMEOUT_MS;
  const skipDelay = options.skipDelay !== undefined ? Boolean(options.skipDelay) : fetchImpl !== fetch;
  const url = `${WDQS_ENDPOINT}?format=json&query=${encodeURIComponent(sparql)}`;
  const maxAttempts = 2;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = controller
      ? setTimeout(() => {
          try {
            controller.abort();
          } catch (_) {}
        }, timeoutMs)
      : null;

    let shouldRetry = false;
    try {
      const res = await fetchImpl(url, {
        headers: {
          'User-Agent': USER_AGENT,
          Accept: 'application/sparql-results+json'
        },
        signal: controller ? controller.signal : undefined
      });
      if (!res || !res.ok) {
        const status = res ? res.status : 0;
        if (attempt < maxAttempts && RETRYABLE_WDQS_STATUS.has(status)) {
          shouldRetry = true;
          if (!options.quiet) {
            console.warn(`[lexicon-sources] WDQS HTTP ${status}, retrying (${attempt}/${maxAttempts})...`);
          }
        } else {
          if (!options.quiet) {
            console.warn(`[lexicon-sources] WDQS HTTP ${status || 'no-response'}`);
          }
          return [];
        }
      } else {
        const data = await res.json();
        // Silently return [] for non-SPARQL payloads (e.g. generic mock fetch in tests)
        if (!data || !data.results || !Array.isArray(data.results.bindings)) {
          return [];
        }

        const byItem = new Map();
        for (const row of data.results.bindings) {
          if (!row || !row.item || typeof row.item.value !== 'string') continue;
          const itemId = row.item.value;
          const sl = row.sitelinks ? Number(row.sitelinks.value) || 0 : 0;
          const hu = row.huLabel && typeof row.huLabel.value === 'string' ? row.huLabel.value.trim() : '';
          const en = row.enLabel && typeof row.enLabel.value === 'string' ? row.enLabel.value.trim() : '';
          const local = row.localLabel && typeof row.localLabel.value === 'string' ? row.localLabel.value.trim() : '';
          const code = row.code && typeof row.code.value === 'string' ? row.code.value.trim() : '';

          let rec = byItem.get(itemId);
          if (!rec) {
            rec = {
              item: itemId,
              huLabel: '',
              enLabel: '',
              localLabel: '',
              extraAliases: [],
              codes: [],
              sitelinks: sl
            };
            byItem.set(itemId, rec);
          }
          if (sl > rec.sitelinks) rec.sitelinks = sl;
          if (hu && isCleanStructuredLabel(hu)) {
            if (!rec.huLabel) rec.huLabel = hu;
            else if (normalizeLabelKey(hu) !== normalizeLabelKey(rec.huLabel)) rec.extraAliases.push(hu);
          }
          if (en && isCleanStructuredLabel(en)) {
            if (!rec.enLabel) rec.enLabel = en;
            else if (normalizeLabelKey(en) !== normalizeLabelKey(rec.enLabel)) rec.extraAliases.push(en);
          }
          if (local && isCleanStructuredLabel(local)) {
            if (!rec.localLabel) rec.localLabel = local;
            else if (normalizeLabelKey(local) !== normalizeLabelKey(rec.localLabel)) rec.extraAliases.push(local);
          }
          if (code) {
            rec.codes.push(code);
          }
        }

        return buildItemsFromMap(byItem);
      }
    } catch (err) {
      const msg = err && err.message ? err.message : String(err);
      const isAbortOrTimeout =
        (err && err.name === 'AbortError') || /abort|timeout|timed out|ECONNRESET|fetch failed/i.test(msg);
      if (attempt < maxAttempts && isAbortOrTimeout) {
        shouldRetry = true;
        if (!options.quiet) {
          console.warn(`[lexicon-sources] WDQS error (${msg}), retrying (${attempt}/${maxAttempts})...`);
        }
      } else {
        if (!options.quiet) {
          console.warn(`[lexicon-sources] WDQS error: ${msg}`);
        }
        return [];
      }
    } finally {
      if (timer) clearTimeout(timer);
    }

    if (shouldRetry && !skipDelay) {
      await sleep(WDQS_RETRY_BACKOFF_MS);
    }
  }
  return [];
}

function sanitizeQidList(rawList) {
  if (!Array.isArray(rawList)) return [];
  const out = [];
  const seen = new Set();
  for (const q of rawList) {
    const s = String(q || '').trim().toUpperCase();
    if (/^Q\d+$/.test(s) && !seen.has(s)) {
      seen.add(s);
      out.push(s);
    }
  }
  return out;
}

function sanitizeQid(raw) {
  const s = String(raw || '').trim().toUpperCase();
  return /^Q\d+$/.test(s) ? s : '';
}

function sanitizeProp(raw) {
  const s = String(raw || '').trim().toUpperCase();
  return /^P\d+$/.test(s) ? s : '';
}

export function compileWdTemplate(spec) {
  if (!spec || typeof spec !== 'object' || !spec.template) return null;
  const tpl = String(spec.template);
  const limit = Math.max(10, Math.min(1200, Number(spec.limit) || 600));
  const codeProp = sanitizeProp(spec.codeProp);
  const codeSelect = codeProp ? ' ?code' : '';
  const codeOptional = codeProp ? `\n  OPTIONAL { ?item wdt:${codeProp} ?code . }` : '';
  const labelsBlock =
    `\n  OPTIONAL { ?item rdfs:label ?huLabel . FILTER(LANG(?huLabel) = "hu") }` +
    `\n  OPTIONAL { ?item rdfs:label ?enLabel . FILTER(LANG(?enLabel) = "en") }`;

  const wrap = (whereBody, minSl) =>
    `SELECT ?item ?huLabel ?enLabel${codeSelect} ?sitelinks WHERE {\n${whereBody}\n  FILTER(?sitelinks >= ${minSl})${codeOptional}${labelsBlock}\n}\nORDER BY DESC(?sitelinks)\nLIMIT ${limit}`;

  if (tpl === 'instance') {
    const qids = sanitizeQidList(spec.qids);
    if (!qids.length) return null;
    const minSl = Number.isFinite(Number(spec.minSitelinks)) ? Math.max(0, Number(spec.minSitelinks)) : 5;
    const country = sanitizeQid(spec.country);
    const values = `  VALUES ?t { ${qids.map(q => `wd:${q}`).join(' ')} }`;
    const countryLine = country ? `\n  ?item wdt:P17 wd:${country} .` : '';
    return wrap(`${values}\n  ?item wdt:P31 ?t ;${countryLine ? '\n        wikibase:sitelinks ?sitelinks .' : '\n        wikibase:sitelinks ?sitelinks .'}${countryLine}`, minSl);
  }

  if (tpl === 'subclass_instance') {
    const qids = sanitizeQidList(spec.qids);
    if (!qids.length) return null;
    const minSl = Number.isFinite(Number(spec.minSitelinks)) ? Math.max(0, Number(spec.minSitelinks)) : 10;
    const country = sanitizeQid(spec.country);
    const values = `  VALUES ?t { ${qids.map(q => `wd:${q}`).join(' ')} }`;
    const countryLine = country ? `\n  ?item wdt:P17 wd:${country} .` : '';
    return wrap(`${values}\n  ?item wdt:P31/wdt:P279? ?t ;\n        wikibase:sitelinks ?sitelinks .${countryLine}`, minSl);
  }

  if (tpl === 'occupation') {
    const qids = sanitizeQidList(spec.qids);
    if (!qids.length) return null;
    const minSl = Number.isFinite(Number(spec.minSitelinks)) ? Math.max(0, Number(spec.minSitelinks)) : 5;
    const citizenship = sanitizeQid(spec.citizenship);
    const values = `  VALUES ?occ { ${qids.map(q => `wd:${q}`).join(' ')} }`;
    const citLine = citizenship ? `\n  ?item wdt:P27 wd:${citizenship} .` : '';
    return wrap(`${values}\n  ?item wdt:P31 wd:Q5 ;\n        wdt:P106 ?occ ;\n        wikibase:sitelinks ?sitelinks .${citLine}`, minSl);
  }

  if (tpl === 'sport_person') {
    const sportQids = sanitizeQidList(spec.sportQids || spec.qids);
    if (!sportQids.length) return null;
    const minSl = Number.isFinite(Number(spec.minSitelinks)) ? Math.max(0, Number(spec.minSitelinks)) : 3;
    const citizenship = sanitizeQid(spec.citizenship);
    const values = `  VALUES ?sp { ${sportQids.map(q => `wd:${q}`).join(' ')} }`;
    const citLine = citizenship ? `\n  ?item wdt:P27 wd:${citizenship} .` : '';
    return wrap(`${values}\n  ?item wdt:P31 wd:Q5 ;\n        wdt:P641 ?sp ;\n        wikibase:sitelinks ?sitelinks .${citLine}`, minSl);
  }

  if (tpl === 'award') {
    const qids = sanitizeQidList(spec.qids);
    if (!qids.length) return null;
    const minSl = Number.isFinite(Number(spec.minSitelinks)) ? Math.max(0, Number(spec.minSitelinks)) : 3;
    const citizenship = sanitizeQid(spec.citizenship);
    const values = `  VALUES ?aw { ${qids.map(q => `wd:${q}`).join(' ')} }`;
    const citLine = citizenship ? `\n  ?item wdt:P27 wd:${citizenship} .` : '';
    return wrap(`${values}\n  ?item wdt:P166 ?aw ;\n        wikibase:sitelinks ?sitelinks .${citLine}`, minSl);
  }

  if (tpl === 'part_of') {
    const prop = sanitizeProp(spec.prop);
    const targets = sanitizeQidList(spec.targets || spec.qids);
    if (!prop || !ALLOWED_PART_OF_PROPS.has(prop) || !targets.length) return null;
    const minSl = Number.isFinite(Number(spec.minSitelinks)) ? Math.max(0, Number(spec.minSitelinks)) : 5;
    const typeQids = sanitizeQidList(spec.typeQids);
    const values = `  VALUES ?tg { ${targets.map(q => `wd:${q}`).join(' ')} }`;
    const typeBlock = typeQids.length
      ? `\n  VALUES ?tp { ${typeQids.map(q => `wd:${q}`).join(' ')} }\n  ?item wdt:P31 ?tp .`
      : '';
    return wrap(`${values}\n  ?item wdt:${prop} ?tg ;${typeBlock ? '\n        wikibase:sitelinks ?sitelinks .' : '\n        wikibase:sitelinks ?sitelinks .'}${typeBlock}`, minSl);
  }

  return null;
}

async function fetchJsonWithTimeout(url, fetchImpl, timeoutMs, quiet, label) {
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = controller
    ? setTimeout(() => {
        try {
          controller.abort();
        } catch (_) {}
      }, timeoutMs)
    : null;
  try {
    const res = await fetchImpl(url, {
      headers: {
        'User-Agent': USER_AGENT,
        Accept: 'application/json'
      },
      signal: controller ? controller.signal : undefined
    });
    if (!res || !res.ok) {
      if (!quiet) {
        console.warn(`[lexicon-sources] ${label} HTTP ${res ? res.status : 'no-response'}`);
      }
      return null;
    }
    return await res.json();
  } catch (err) {
    if (!quiet) {
      console.warn(`[lexicon-sources] ${label} error: ${err && err.message ? err.message : err}`);
    }
    return null;
  } finally {
    if (timer) clearTimeout(timer);
  }
}

function shouldKeepCandidateTitle(title, excludeRe, includeRe, person) {
  if (!isCleanStructuredLabel(title)) return false;
  const clean = title.trim();
  if (excludeRe && excludeRe.test(clean)) return false;
  if (includeRe && !includeRe.test(clean)) return false;
  if (person && NON_PERSON_TITLE_RE.test(clean)) return false;
  return true;
}

async function fetchCategoryMemberPage(apiBase, catTitle, cmnamespace, fetchImpl, options) {
  const collected = [];
  let cmcontinue = '';
  const maxItems = Math.max(1, Number(options.maxItems) || WIKI_DEFAULT_MAX_ITEMS);
  const timeoutMs = Number(options.timeoutMs) > 0 ? Number(options.timeoutMs) : API_TIMEOUT_MS;
  const skipDelay = Boolean(options.skipDelay);

  for (let page = 0; page < 5 && collected.length < maxItems; page++) {
    const cmlimit = Math.min(500, maxItems - collected.length + 25);
    let url =
      `${apiBase}?action=query&list=categorymembers&cmtitle=${encodeURIComponent(catTitle)}` +
      `&cmnamespace=${cmnamespace}&cmlimit=${Math.min(500, Math.max(10, cmlimit))}&format=json`;
    if (cmcontinue) {
      url += `&cmcontinue=${encodeURIComponent(cmcontinue)}`;
    }
    if (page > 0 && !skipDelay) {
      await sleep(WIKI_POLITE_DELAY_MS);
    }
    const data = await fetchJsonWithTimeout(url, fetchImpl, timeoutMs, options.quiet, `cm(${catTitle})`);
    const members = data && data.query && Array.isArray(data.query.categorymembers)
      ? data.query.categorymembers
      : [];
    if (members.length === 0) break;
    for (const m of members) {
      if (m && typeof m.title === 'string') {
        collected.push(m.title.trim());
      }
    }
    cmcontinue = data && data.continue && typeof data.continue.cmcontinue === 'string'
      ? data.continue.cmcontinue
      : '';
    if (!cmcontinue) break;
  }

  return collected;
}

export async function fetchWikiCategoryMembers(spec, fetchImpl = fetch, options = {}) {
  if (typeof fetchImpl !== 'function' || !spec || !spec.cat) return [];
  const lang = spec.lang === 'en' ? 'en' : 'hu';
  const apiBase = `https://${lang}.wikipedia.org/w/api.php`;
  const catTitle = String(spec.cat).trim();
  if (!catTitle || !/^(?:Kategória|Category):/i.test(catTitle)) return [];
  if (isForbiddenMetaCategory(catTitle)) return [];

  const maxItems = Math.max(10, Math.min(1000, Number(spec.maxItems) || WIKI_DEFAULT_MAX_ITEMS));
  const depth = Number(spec.depth) === 2 ? 2 : 1;
  const skipDelay = options.skipDelay !== undefined ? Boolean(options.skipDelay) : fetchImpl !== fetch;
  const timeoutMs = Number(options.timeoutMs) > 0 ? Number(options.timeoutMs) : API_TIMEOUT_MS;
  const excludeRe = compileSafeRegex(spec.excludeRegex || options.excludeRegex);
  const includeRe = compileSafeRegex(spec.includeRegex || options.includeRegex);
  const person = Boolean(spec.person || options.person);

  const rawTitles = [];
  const seenTitle = new Set();
  const pushTitle = (t) => {
    if (rawTitles.length >= maxItems) return;
    if (!shouldKeepCandidateTitle(t, excludeRe, includeRe, person)) return;
    const key = normalizeLabelKey(t);
    if (!key || seenTitle.has(key)) return;
    seenTitle.add(key);
    rawTitles.push(t.trim());
  };

  const rootPages = await fetchCategoryMemberPage(apiBase, catTitle, 0, fetchImpl, {
    maxItems,
    timeoutMs,
    skipDelay,
    quiet: options.quiet
  });
  for (const t of rootPages) pushTitle(t);

  if (depth === 2 && rawTitles.length < maxItems) {
    if (!skipDelay) await sleep(WIKI_POLITE_DELAY_MS);
    const subcatTitles = await fetchCategoryMemberPage(apiBase, catTitle, 14, fetchImpl, {
      maxItems: 80,
      timeoutMs,
      skipDelay,
      quiet: options.quiet
    });
    const safeSubcats = subcatTitles
      .filter(sc => {
        const bare = sc.replace(/^(?:Kategória|Category):\s*/i, '');
        return !FORBIDDEN_SUBCAT_RE.test(bare) && !isForbiddenMetaCategory(sc);
      })
      .slice(0, WIKI_MAX_SUBCATS);

    for (const sc of safeSubcats) {
      if (rawTitles.length >= maxItems) break;
      if (!skipDelay) await sleep(WIKI_POLITE_DELAY_MS);
      const pages = await fetchCategoryMemberPage(apiBase, sc, 0, fetchImpl, {
        maxItems: maxItems - rawTitles.length,
        timeoutMs,
        skipDelay,
        quiet: options.quiet
      });
      for (const t of pages) pushTitle(t);
    }
  }

  if (rawTitles.length === 0) return [];

  // Optional Wikidata enrichment (sitelinks + bilingual hu/en labels) for up to 400 titles
  const toEnrich = rawTitles.slice(0, WIKI_ENRICH_MAX_TITLES);
  const titleToQid = new Map();
  if (options.enrich !== false) {
    for (let i = 0; i < toEnrich.length; i += WIKI_BATCH_SIZE) {
      if (i > 0 && !skipDelay) await sleep(WIKI_POLITE_DELAY_MS);
      const batch = toEnrich.slice(i, i + WIKI_BATCH_SIZE);
      const url =
        `${apiBase}?action=query&prop=pageprops&ppprop=wikibase_item&redirects=1&format=json&titles=` +
        encodeURIComponent(batch.join('|'));
      const data = await fetchJsonWithTimeout(url, fetchImpl, timeoutMs, true, 'pageprops');
      if (!data || !data.query || !data.query.pages) continue;
      const redirectsMap = new Map();
      if (Array.isArray(data.query.redirects)) {
        for (const r of data.query.redirects) {
          if (r && r.from && r.to) redirectsMap.set(r.from, r.to);
        }
      }
      const normMap = new Map();
      if (Array.isArray(data.query.normalized)) {
        for (const n of data.query.normalized) {
          if (n && n.from && n.to) normMap.set(n.from, n.to);
        }
      }
      const pagesByTitle = new Map();
      for (const p of Object.values(data.query.pages)) {
        if (!p || !p.title) continue;
        const qid = p.pageprops && typeof p.pageprops.wikibase_item === 'string'
          ? p.pageprops.wikibase_item.trim()
          : '';
        if (qid) pagesByTitle.set(p.title, qid);
      }
      for (const orig of batch) {
        let cur = orig;
        if (normMap.has(cur)) cur = normMap.get(cur);
        if (redirectsMap.has(cur)) cur = redirectsMap.get(cur);
        const qid = pagesByTitle.get(cur) || pagesByTitle.get(orig);
        if (qid) titleToQid.set(orig, qid);
      }
    }
  }

  const uniqueQids = [...new Set(titleToQid.values())];
  const entityByQid = new Map();
  if (uniqueQids.length > 0) {
    for (let i = 0; i < uniqueQids.length; i += WIKI_BATCH_SIZE) {
      if (i > 0 && !skipDelay) await sleep(WIKI_POLITE_DELAY_MS);
      const batch = uniqueQids.slice(i, i + WIKI_BATCH_SIZE);
      const url =
        `${WIKIDATA_API_ENDPOINT}?action=wbgetentities&ids=${encodeURIComponent(batch.join('|'))}` +
        `&props=sitelinks|labels&languages=hu|en&format=json`;
      const data = await fetchJsonWithTimeout(url, fetchImpl, timeoutMs, true, 'wbgetentities');
      if (!data || !data.entities || typeof data.entities !== 'object') continue;
      for (const [qid, ent] of Object.entries(data.entities)) {
        if (!ent || typeof ent !== 'object' || ent.missing !== undefined) continue;
        const sitelinks = ent.sitelinks && typeof ent.sitelinks === 'object'
          ? Object.keys(ent.sitelinks).length
          : 0;
        const huLabel = ent.labels && ent.labels.hu && typeof ent.labels.hu.value === 'string'
          ? ent.labels.hu.value.trim()
          : '';
        const enLabel = ent.labels && ent.labels.en && typeof ent.labels.en.value === 'string'
          ? ent.labels.en.value.trim()
          : '';
        entityByQid.set(qid, { sitelinks, huLabel, enLabel });
      }
    }
  }

  const enrichedMap = new Map();
  const unenrichedItems = [];
  const seenUnenriched = new Set();

  for (const title of rawTitles) {
    const qid = titleToQid.get(title);
    const ent = qid ? entityByQid.get(qid) : null;
    if (ent && ent.sitelinks > 0) {
      const rec = {
        item: qid,
        huLabel: isCleanStructuredLabel(ent.huLabel) ? ent.huLabel : (lang === 'hu' ? title : ''),
        enLabel: isCleanStructuredLabel(ent.enLabel) ? ent.enLabel : (lang === 'en' ? title : ''),
        localLabel: lang === 'hu' ? title : '',
        extraAliases: [],
        codes: [],
        sitelinks: ent.sitelinks
      };
      if (rec.huLabel && normalizeLabelKey(rec.huLabel) !== normalizeLabelKey(title) && isCleanStructuredLabel(title)) {
        rec.extraAliases.push(title);
      }
      if (!enrichedMap.has(qid)) {
        enrichedMap.set(qid, rec);
      }
    } else {
      const k = normalizeLabelKey(title);
      if (!seenUnenriched.has(k)) {
        seenUnenriched.add(k);
        unenrichedItems.push({
          label: title,
          aliases: [],
          shortAliases: [],
          sitelinks: 0,
          tier: 5
        });
      }
    }
  }

  const enrichedItems = buildItemsFromMap(enrichedMap);
  const enrichedKeys = new Set();
  for (const it of enrichedItems) {
    enrichedKeys.add(normalizeLabelKey(it.label));
    for (const a of it.aliases || []) enrichedKeys.add(normalizeLabelKey(a));
  }

  const combined = [...enrichedItems];
  for (const it of unenrichedItems) {
    if (!enrichedKeys.has(normalizeLabelKey(it.label))) {
      combined.push(it);
    }
  }
  return combined.slice(0, maxItems);
}

export async function fetchWiktionaryCategoryMembers(spec, fetchImpl = fetch, options = {}) {
  if (typeof fetchImpl !== 'function' || !spec || !spec.cat) return [];
  const lang = spec.lang === 'en' ? 'en' : 'hu';
  const apiBase = `https://${lang}.wiktionary.org/w/api.php`;
  const catTitle = String(spec.cat).trim();
  if (!catTitle || !/^(?:Kategória|Category):/i.test(catTitle)) return [];
  if (isForbiddenMetaCategory(catTitle)) return [];

  const maxItems = Math.max(10, Math.min(800, Number(spec.maxItems) || 300));
  const skipDelay = options.skipDelay !== undefined ? Boolean(options.skipDelay) : fetchImpl !== fetch;
  const timeoutMs = Number(options.timeoutMs) > 0 ? Number(options.timeoutMs) : API_TIMEOUT_MS;
  const excludeRe = compileSafeRegex(spec.excludeRegex || options.excludeRegex);
  const includeRe = compileSafeRegex(spec.includeRegex || options.includeRegex);

  const titles = await fetchCategoryMemberPage(apiBase, catTitle, 0, fetchImpl, {
    maxItems,
    timeoutMs,
    skipDelay,
    quiet: options.quiet
  });

  const seen = new Set();
  const out = [];
  for (const t of titles) {
    if (out.length >= maxItems) break;
    if (!shouldKeepCandidateTitle(t, excludeRe, includeRe, false)) continue;
    const key = normalizeLabelKey(t);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    out.push({
      label: t.trim(),
      aliases: [],
      shortAliases: [],
      sitelinks: 0,
      tier: 5
    });
  }
  return out;
}

export async function fetchJolpicaF1Drivers(fetchImpl = fetch, options = {}) {
  if (typeof fetchImpl !== 'function') return [];
  const cache = options.cache instanceof Map ? options.cache : null;
  const cacheKey = 'jolpica:f1:drivers';
  if (cache && cache.has(cacheKey)) return cache.get(cacheKey);

  const skipDelay = options.skipDelay !== undefined ? Boolean(options.skipDelay) : fetchImpl !== fetch;
  const timeoutMs = Number(options.timeoutMs) > 0 ? Number(options.timeoutMs) : API_TIMEOUT_MS;
  const seen = new Set();
  const items = [];

  for (let page = 0; page < JOLPICA_MAX_PAGES; page++) {
    const offset = page * JOLPICA_PAGE_LIMIT;
    const url = `${JOLPICA_F1_BASE}/drivers.json?limit=${JOLPICA_PAGE_LIMIT}&offset=${offset}`;
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = controller
      ? setTimeout(() => {
          try {
            controller.abort();
          } catch (_) {}
        }, timeoutMs)
      : null;

    let stop = false;
    try {
      const res = await fetchImpl(url, {
        headers: {
          'User-Agent': USER_AGENT,
          Accept: 'application/json'
        },
        signal: controller ? controller.signal : undefined
      });
      if (!res || !res.ok) {
        if (!options.quiet) {
          console.warn(`[lexicon-sources] Jolpica F1 HTTP ${res ? res.status : 'no-response'} (offset=${offset})`);
        }
        break;
      }
      const data = await res.json();
      const mr = data && data.MRData;
      const drivers = mr && mr.DriverTable && Array.isArray(mr.DriverTable.Drivers)
        ? mr.DriverTable.Drivers
        : [];
      if (drivers.length === 0) break;

      for (const d of drivers) {
        if (!d) continue;
        const label = `${d.givenName || ''} ${d.familyName || ''}`.trim();
        if (!isCleanStructuredLabel(label)) continue;
        const key = normalizeLabelKey(label);
        if (seen.has(key)) continue;
        seen.add(key);
        const dob = typeof d.dateOfBirth === 'string' ? d.dateOfBirth : '';
        const tier = dob >= '1975-01-01' ? 5 : 6;
        items.push({
          label,
          aliases: [],
          shortAliases: [],
          sitelinks: 0,
          tier
        });
      }

      const total = mr ? Number(mr.total) || 0 : 0;
      if (total > 0 && offset + drivers.length >= total) {
        stop = true;
      }
    } catch (err) {
      if (!options.quiet) {
        console.warn(`[lexicon-sources] Jolpica F1 error: ${err && err.message ? err.message : err}`);
      }
      break;
    } finally {
      if (timer) clearTimeout(timer);
    }

    if (stop) break;
    if (!skipDelay && page + 1 < JOLPICA_MAX_PAGES) {
      await sleep(100);
    }
  }

  if (cache && items.length > 0) {
    cache.set(cacheKey, items);
  }
  return items;
}

function wdqsSingle(sparql, cacheKey = null) {
  return { kind: 'wdqs', queries: [sparql], cacheKey };
}

function wdqsMulti(queries, cacheKey = null) {
  return { kind: 'wdqs', queries, cacheKey };
}

const HU_CASTLES_SPEC = wdqsSingle(`
SELECT ?item ?huLabel ?enLabel ?sitelinks WHERE {
  VALUES ?t { wd:Q23413 wd:Q16560 wd:Q160742 }
  ?item wdt:P31 ?t ;
        wdt:P17 wd:Q28 ;
        wikibase:sitelinks ?sitelinks .
  FILTER(?sitelinks >= 2)
  OPTIONAL { ?item rdfs:label ?huLabel . FILTER(LANG(?huLabel) = "hu") }
  OPTIONAL { ?item rdfs:label ?enLabel . FILTER(LANG(?enLabel) = "en") }
}
ORDER BY DESC(?sitelinks)
LIMIT 800`, 'wdqs:hu_castles');

const HU_WATER_SPEC = wdqsSingle(`
SELECT ?item ?huLabel ?enLabel ?sitelinks WHERE {
  VALUES ?t { wd:Q4022 wd:Q23397 }
  ?item wdt:P31 ?t ;
        wdt:P17 wd:Q28 ;
        wikibase:sitelinks ?sitelinks .
  FILTER(?sitelinks >= 2)
  OPTIONAL { ?item rdfs:label ?huLabel . FILTER(LANG(?huLabel) = "hu") }
  OPTIONAL { ?item rdfs:label ?enLabel . FILTER(LANG(?enLabel) = "en") }
}
ORDER BY DESC(?sitelinks)
LIMIT 800`, 'wdqs:hu_water');

const HU_DIRECTORS_SPEC = wdqsSingle(`
SELECT ?item ?huLabel ?enLabel ?sitelinks WHERE {
  ?item wdt:P31 wd:Q5 ;
        wdt:P27 wd:Q28 ;
        wdt:P106 wd:Q2526255 ;
        wikibase:sitelinks ?sitelinks .
  FILTER(?sitelinks >= 2)
  OPTIONAL { ?item rdfs:label ?huLabel . FILTER(LANG(?huLabel) = "hu") }
  OPTIONAL { ?item rdfs:label ?enLabel . FILTER(LANG(?enLabel) = "en") }
}
ORDER BY DESC(?sitelinks)
LIMIT 800`, 'wdqs:hu_directors');

const HU_OLYMPIANS_SPEC = wdqsSingle(`
SELECT ?item ?huLabel ?enLabel ?sitelinks WHERE {
  ?item wdt:P31 wd:Q5 ;
        wdt:P27 wd:Q28 ;
        wdt:P166 wd:Q15243387 ;
        wikibase:sitelinks ?sitelinks .
  FILTER(?sitelinks >= 2)
  OPTIONAL { ?item rdfs:label ?huLabel . FILTER(LANG(?huLabel) = "hu") }
  OPTIONAL { ?item rdfs:label ?enLabel . FILTER(LANG(?enLabel) = "en") }
}
ORDER BY DESC(?sitelinks)
LIMIT 600`, 'wdqs:hu_olympians');

const EU_RIVERS_SPEC = wdqsSingle(`
SELECT ?item ?huLabel ?enLabel ?sitelinks WHERE {
  ?item wdt:P31 wd:Q4022 ;
        wdt:P30 wd:Q46 ;
        wikibase:sitelinks ?sitelinks .
  FILTER(?sitelinks >= 10)
  OPTIONAL { ?item rdfs:label ?huLabel . FILTER(LANG(?huLabel) = "hu") }
  OPTIONAL { ?item rdfs:label ?enLabel . FILTER(LANG(?enLabel) = "en") }
}
ORDER BY DESC(?sitelinks)
LIMIT 800`, 'wdqs:eu_rivers');

const SEAS_STRAITS_SPEC = wdqsSingle(`
SELECT ?item ?huLabel ?enLabel ?sitelinks WHERE {
  VALUES ?t { wd:Q165 wd:Q37901 wd:Q1322134 }
  ?item wdt:P31 ?t ;
        wikibase:sitelinks ?sitelinks .
  FILTER(?sitelinks >= 10)
  OPTIONAL { ?item rdfs:label ?huLabel . FILTER(LANG(?huLabel) = "hu") }
  OPTIONAL { ?item rdfs:label ?enLabel . FILTER(LANG(?enLabel) = "en") }
}
ORDER BY DESC(?sitelinks)
LIMIT 800`, 'wdqs:seas_straits');

const CAR_BRANDS_SPEC = wdqsSingle(`
SELECT ?item ?huLabel ?enLabel ?sitelinks WHERE {
  ?item wdt:P31 wd:Q786820 ;
        wikibase:sitelinks ?sitelinks .
  FILTER(?sitelinks >= 10)
  OPTIONAL { ?item rdfs:label ?huLabel . FILTER(LANG(?huLabel) = "hu") }
  OPTIONAL { ?item rdfs:label ?enLabel . FILTER(LANG(?enLabel) = "en") }
}
ORDER BY DESC(?sitelinks)
LIMIT 600`, 'wdqs:car_brands');

const INSTRUMENTS_SPEC = wdqsSingle(`
SELECT ?item ?huLabel ?enLabel ?sitelinks WHERE {
  ?item wdt:P31 wd:Q34379 ;
        wikibase:sitelinks ?sitelinks .
  FILTER(?sitelinks >= 10)
  OPTIONAL { ?item rdfs:label ?huLabel . FILTER(LANG(?huLabel) = "hu") }
  OPTIONAL { ?item rdfs:label ?enLabel . FILTER(LANG(?enLabel) = "en") }
}
ORDER BY DESC(?sitelinks)
LIMIT 600`, 'wdqs:instruments');

export const CATEGORY_SOURCE_SPECS = {
  wiki_alpok_karpatok: wdqsMulti([
    `
SELECT ?item ?huLabel ?enLabel ?localLabel ?sitelinks WHERE {
  VALUES ?root { wd:Q1286 wd:Q1288 wd:Q192599 wd:Q1283 }
  ?subRange wdt:P361* ?root .
  ?item wdt:P4552 ?subRange ;
        wdt:P31 wd:Q8502 ;
        wikibase:sitelinks ?sitelinks .
  FILTER(?sitelinks >= 2)
  OPTIONAL { ?item rdfs:label ?huLabel . FILTER(LANG(?huLabel) = "hu") }
  OPTIONAL { ?item rdfs:label ?enLabel . FILTER(LANG(?enLabel) = "en") }
  OPTIONAL { ?item rdfs:label ?localLabel . FILTER(LANG(?localLabel) = "de") }
}
ORDER BY DESC(?sitelinks)
LIMIT 1200`,
    `
SELECT ?item ?huLabel ?enLabel ?localLabel ?sitelinks WHERE {
  VALUES ?root { wd:Q1286 wd:Q1288 }
  {
    ?subRange wdt:P4552 ?root .
    ?item wdt:P4552 ?subRange .
  } UNION {
    ?item wdt:P4552 ?root .
  }
  ?item wdt:P31 wd:Q8502 ;
        wikibase:sitelinks ?sitelinks .
  FILTER(?sitelinks >= 2)
  OPTIONAL { ?item rdfs:label ?huLabel . FILTER(LANG(?huLabel) = "hu") }
  OPTIONAL { ?item rdfs:label ?enLabel . FILTER(LANG(?enLabel) = "en") }
  OPTIONAL { ?item rdfs:label ?localLabel . FILTER(LANG(?localLabel) = "de") }
}
ORDER BY DESC(?sitelinks)
LIMIT 600`
  ], 'wdqs:alps_carpathians'),

  wiki_hu_barlang_hegy: wdqsMulti([
    `
SELECT ?item ?huLabel ?enLabel ?sitelinks WHERE {
  ?item wdt:P31 wd:Q8502 ;
        wdt:P17 wd:Q28 ;
        wikibase:sitelinks ?sitelinks .
  FILTER(?sitelinks >= 1)
  OPTIONAL { ?item rdfs:label ?huLabel . FILTER(LANG(?huLabel) = "hu") }
  OPTIONAL { ?item rdfs:label ?enLabel . FILTER(LANG(?enLabel) = "en") }
}
ORDER BY DESC(?sitelinks)
LIMIT 600`,
    `
SELECT ?item ?huLabel ?enLabel ?sitelinks WHERE {
  ?item wdt:P31 wd:Q35509 ;
        wdt:P17 wd:Q28 ;
        wikibase:sitelinks ?sitelinks .
  FILTER(?sitelinks >= 1)
  OPTIONAL { ?item rdfs:label ?huLabel . FILTER(LANG(?huLabel) = "hu") }
  OPTIONAL { ?item rdfs:label ?enLabel . FILTER(LANG(?enLabel) = "en") }
}
ORDER BY DESC(?sitelinks)
LIMIT 600`
  ], 'wdqs:hu_caves_mountains'),

  wiki_hu_epitesz: wdqsSingle(`
SELECT ?item ?huLabel ?enLabel ?sitelinks WHERE {
  {
    SELECT DISTINCT ?item ?sitelinks WHERE {
      VALUES ?occ { wd:Q42973 wd:Q1281618 }
      ?item wdt:P31 wd:Q5 ;
            wdt:P27 wd:Q28 ;
            wdt:P106 ?occ ;
            wikibase:sitelinks ?sitelinks .
      FILTER(?sitelinks >= 2)
    }
    ORDER BY DESC(?sitelinks)
    LIMIT 800
  }
  OPTIONAL { ?item rdfs:label ?huLabel . FILTER(LANG(?huLabel) = "hu") }
  OPTIONAL { ?item rdfs:label ?enLabel . FILTER(LANG(?enLabel) = "en") }
}`, 'wdqs:hu_architects_sculptors'),

  wiki_hu_festo: wdqsSingle(`
SELECT ?item ?huLabel ?enLabel ?sitelinks WHERE {
  ?item wdt:P31 wd:Q5 ;
        wdt:P27 wd:Q28 ;
        wdt:P106 wd:Q1028181 ;
        wikibase:sitelinks ?sitelinks .
  FILTER(?sitelinks >= 2)
  OPTIONAL { ?item rdfs:label ?huLabel . FILTER(LANG(?huLabel) = "hu") }
  OPTIONAL { ?item rdfs:label ?enLabel . FILTER(LANG(?enLabel) = "en") }
}
ORDER BY DESC(?sitelinks)
LIMIT 800`, 'wdqs:hu_painters'),

  wiki_hu_zeneszerzo: wdqsSingle(`
SELECT ?item ?huLabel ?enLabel ?sitelinks WHERE {
  ?item wdt:P31 wd:Q5 ;
        wdt:P27 wd:Q28 ;
        wdt:P106 wd:Q36834 ;
        wikibase:sitelinks ?sitelinks .
  FILTER(?sitelinks >= 2)
  OPTIONAL { ?item rdfs:label ?huLabel . FILTER(LANG(?huLabel) = "hu") }
  OPTIONAL { ?item rdfs:label ?enLabel . FILTER(LANG(?enLabel) = "en") }
}
ORDER BY DESC(?sitelinks)
LIMIT 800`, 'wdqs:hu_composers'),

  wiki_hu_filmrendezo: HU_DIRECTORS_SPEC,
  kr2_hu_filmrendezo: HU_DIRECTORS_SPEC,

  wiki_hu_feltalalo_tudos: wdqsSingle(`
SELECT ?item ?huLabel ?enLabel ?sitelinks WHERE {
  VALUES ?occ { wd:Q205375 wd:Q169470 wd:Q593644 wd:Q170790 wd:Q901 }
  ?item wdt:P31 wd:Q5 ;
        wdt:P27 wd:Q28 ;
        wdt:P106 ?occ ;
        wikibase:sitelinks ?sitelinks .
  FILTER(?sitelinks >= 3)
  OPTIONAL { ?item rdfs:label ?huLabel . FILTER(LANG(?huLabel) = "hu") }
  OPTIONAL { ?item rdfs:label ?enLabel . FILTER(LANG(?enLabel) = "en") }
}
ORDER BY DESC(?sitelinks)
LIMIT 800`, 'wdqs:hu_inventors_scientists'),

  wiki_hu_19sz_iro: wdqsSingle(`
SELECT ?item ?huLabel ?enLabel ?sitelinks WHERE {
  VALUES ?occ { wd:Q36180 wd:Q49757 }
  ?item wdt:P31 wd:Q5 ;
        wdt:P27 wd:Q28 ;
        wdt:P106 ?occ ;
        wdt:P569 ?dob ;
        wikibase:sitelinks ?sitelinks .
  FILTER(YEAR(?dob) >= 1780 && YEAR(?dob) <= 1885 && ?sitelinks >= 2)
  OPTIONAL { ?item rdfs:label ?huLabel . FILTER(LANG(?huLabel) = "hu") }
  OPTIONAL { ?item rdfs:label ?enLabel . FILTER(LANG(?enLabel) = "en") }
}
ORDER BY DESC(?sitelinks)
LIMIT 600`, 'wdqs:hu_19c_writers'),

  wiki_hu_olimpikon: HU_OLYMPIANS_SPEC,
  hu_sportolo: HU_OLYMPIANS_SPEC,

  wiki_hu_kastely_var: HU_CASTLES_SPEC,
  hu_var_hegy: HU_CASTLES_SPEC,

  wiki_hu_folyoviz: HU_WATER_SPEC,
  hu_folyo_to: HU_WATER_SPEC,

  hu_varos: wdqsSingle(`
SELECT ?item ?huLabel ?enLabel ?sitelinks WHERE {
  VALUES ?t { wd:Q13218690 wd:Q515 }
  ?item wdt:P31 ?t ;
        wdt:P17 wd:Q28 ;
        wikibase:sitelinks ?sitelinks .
  FILTER(?sitelinks >= 3)
  OPTIONAL { ?item rdfs:label ?huLabel . FILTER(LANG(?huLabel) = "hu") }
  OPTIONAL { ?item rdfs:label ?enLabel . FILTER(LANG(?enLabel) = "en") }
}
ORDER BY DESC(?sitelinks)
LIMIT 500`, 'wdqs:hu_cities'),

  kr3_kviz_europai_sziget: wdqsMulti([
    `
SELECT ?item ?huLabel ?enLabel ?sitelinks WHERE {
  ?item wdt:P31 wd:Q23442 ;
        wdt:P30 wd:Q46 ;
        wikibase:sitelinks ?sitelinks .
  FILTER(?sitelinks >= 4)
  OPTIONAL { ?item rdfs:label ?huLabel . FILTER(LANG(?huLabel) = "hu") }
  OPTIONAL { ?item rdfs:label ?enLabel . FILTER(LANG(?enLabel) = "en") }
}
ORDER BY DESC(?sitelinks)
LIMIT 500`,
    `
SELECT ?item ?huLabel ?enLabel ?sitelinks WHERE {
  ?item wdt:P31 wd:Q23442 ;
        wdt:P17 ?country .
  ?country wdt:P30 wd:Q46 .
  ?item wikibase:sitelinks ?sitelinks .
  FILTER(?sitelinks >= 12)
  OPTIONAL { ?item rdfs:label ?huLabel . FILTER(LANG(?huLabel) = "hu") }
  OPTIONAL { ?item rdfs:label ?enLabel . FILTER(LANG(?enLabel) = "en") }
}
ORDER BY DESC(?sitelinks)
LIMIT 800`
  ], 'wdqs:eu_islands'),

  wiki_vilag_sziget: wdqsSingle(`
SELECT ?item ?huLabel ?enLabel ?sitelinks WHERE {
  VALUES ?c { wd:Q48 wd:Q15 wd:Q49 wd:Q18 wd:Q538 }
  ?item wdt:P31 wd:Q23442 ;
        wdt:P30 ?c ;
        wikibase:sitelinks ?sitelinks .
  FILTER(?sitelinks >= 10)
  OPTIONAL { ?item rdfs:label ?huLabel . FILTER(LANG(?huLabel) = "hu") }
  OPTIONAL { ?item rdfs:label ?enLabel . FILTER(LANG(?enLabel) = "en") }
}
ORDER BY DESC(?sitelinks)
LIMIT 800`, 'wdqs:non_eu_islands'),

  wiki_vulkan_fold: wdqsSingle(`
SELECT ?item ?huLabel ?enLabel ?sitelinks WHERE {
  ?item wdt:P31 wd:Q8072 ;
        wikibase:sitelinks ?sitelinks .
  FILTER(?sitelinks >= 10)
  OPTIONAL { ?item rdfs:label ?huLabel . FILTER(LANG(?huLabel) = "hu") }
  OPTIONAL { ?item rdfs:label ?enLabel . FILTER(LANG(?enLabel) = "en") }
}
ORDER BY DESC(?sitelinks)
LIMIT 800`, 'wdqs:volcanoes'),

  wiki_eu_folyo: EU_RIVERS_SPEC,
  alt_eu_folyo: EU_RIVERS_SPEC,

  wiki_tenger_ocean: SEAS_STRAITS_SPEC,
  alt_tenger_szoros: SEAS_STRAITS_SPEC,

  wiki_nemzeti_park_vilag: wdqsSingle(`
SELECT ?item ?huLabel ?enLabel ?sitelinks WHERE {
  ?item wdt:P31 wd:Q46169 ;
        wikibase:sitelinks ?sitelinks .
  FILTER(?sitelinks >= 12)
  OPTIONAL { ?item rdfs:label ?huLabel . FILTER(LANG(?huLabel) = "hu") }
  OPTIONAL { ?item rdfs:label ?enLabel . FILTER(LANG(?enLabel) = "en") }
}
ORDER BY DESC(?sitelinks)
LIMIT 800`, 'wdqs:national_parks'),

  wiki_unesco_eu: wdqsSingle(`
SELECT ?item ?huLabel ?enLabel ?sitelinks WHERE {
  ?item wdt:P1435 wd:Q9259 ;
        wdt:P17 ?c .
  ?c wdt:P30 wd:Q46 .
  ?item wikibase:sitelinks ?sitelinks .
  FILTER(?sitelinks >= 8)
  OPTIONAL { ?item rdfs:label ?huLabel . FILTER(LANG(?huLabel) = "hu") }
  OPTIONAL { ?item rdfs:label ?enLabel . FILTER(LANG(?enLabel) = "en") }
}
ORDER BY DESC(?sitelinks)
LIMIT 800`, 'wdqs:unesco_eu'),

  wiki_afrika_orszag: wdqsSingle(`
SELECT ?item ?huLabel ?enLabel ?sitelinks WHERE {
  ?item wdt:P31 wd:Q6256 ;
        wdt:P30 wd:Q15 ;
        wikibase:sitelinks ?sitelinks .
  OPTIONAL { ?item rdfs:label ?huLabel . FILTER(LANG(?huLabel) = "hu") }
  OPTIONAL { ?item rdfs:label ?enLabel . FILTER(LANG(?enLabel) = "en") }
}
ORDER BY DESC(?sitelinks)
LIMIT 100`, 'wdqs:african_countries'),

  alt_eu_fovaros: wdqsSingle(`
SELECT ?item ?huLabel ?enLabel ?sitelinks WHERE {
  ?c wdt:P31 wd:Q6256 ;
     wdt:P30 wd:Q46 ;
     wdt:P36 ?item .
  ?item wikibase:sitelinks ?sitelinks .
  OPTIONAL { ?item rdfs:label ?huLabel . FILTER(LANG(?huLabel) = "hu") }
  OPTIONAL { ?item rdfs:label ?enLabel . FILTER(LANG(?enLabel) = "en") }
}
ORDER BY DESC(?sitelinks)
LIMIT 100`, 'wdqs:eu_capitals'),

  wiki_fovaros_vilag: wdqsSingle(`
SELECT ?item ?huLabel ?enLabel ?sitelinks WHERE {
  ?c wdt:P31 wd:Q6256 ;
     wdt:P36 ?item .
  FILTER NOT EXISTS { ?c wdt:P30 wd:Q46 }
  ?item wikibase:sitelinks ?sitelinks .
  FILTER(?sitelinks >= 15)
  OPTIONAL { ?item rdfs:label ?huLabel . FILTER(LANG(?huLabel) = "hu") }
  OPTIONAL { ?item rdfs:label ?enLabel . FILTER(LANG(?enLabel) = "en") }
}
ORDER BY DESC(?sitelinks)
LIMIT 300`, 'wdqs:non_eu_capitals'),

  kr2_kviz_europai_varos: wdqsSingle(`
SELECT ?item ?huLabel ?enLabel ?sitelinks WHERE {
  ?c wdt:P31 wd:Q6256 ;
     wdt:P30 wd:Q46 .
  ?item wdt:P31 wd:Q515 ;
        wdt:P17 ?c ;
        wikibase:sitelinks ?sitelinks .
  FILTER(?sitelinks >= 30)
  OPTIONAL { ?item rdfs:label ?huLabel . FILTER(LANG(?huLabel) = "hu") }
  OPTIONAL { ?item rdfs:label ?enLabel . FILTER(LANG(?enLabel) = "en") }
}
ORDER BY DESC(?sitelinks)
LIMIT 900`, 'wdqs:eu_cities'),

  wiki_del_amerika_varos: wdqsSingle(`
SELECT ?item ?huLabel ?enLabel ?sitelinks WHERE {
  VALUES ?r { wd:Q18 wd:Q27611 }
  ?c wdt:P30 ?r .
  ?item wdt:P31 wd:Q515 ;
        wdt:P17 ?c ;
        wikibase:sitelinks ?sitelinks .
  FILTER(?sitelinks >= 12)
  OPTIONAL { ?item rdfs:label ?huLabel . FILTER(LANG(?huLabel) = "hu") }
  OPTIONAL { ?item rdfs:label ?enLabel . FILTER(LANG(?enLabel) = "en") }
}
ORDER BY DESC(?sitelinks)
LIMIT 800`, 'wdqs:latam_cities'),

  wiki_nobel_termeszet: wdqsSingle(`
SELECT ?item ?huLabel ?enLabel ?sitelinks WHERE {
  {
    SELECT DISTINCT ?item ?sitelinks WHERE {
      VALUES ?award { wd:Q38104 wd:Q44585 }
      ?item wdt:P31 wd:Q5 ;
            wdt:P166 ?award ;
            wikibase:sitelinks ?sitelinks .
    }
    ORDER BY DESC(?sitelinks)
    LIMIT 600
  }
  OPTIONAL { ?item rdfs:label ?huLabel . FILTER(LANG(?huLabel) = "hu") }
  OPTIONAL { ?item rdfs:label ?enLabel . FILTER(LANG(?enLabel) = "en") }
}`, 'wdqs:nobel_phys_chem'),

  wiki_reneszansz_muvesz: wdqsSingle(`
SELECT ?item ?huLabel ?enLabel ?sitelinks WHERE {
  VALUES ?m { wd:Q4692 wd:Q37853 wd:Q1474884 }
  ?item wdt:P31 wd:Q5 ;
        wdt:P135 ?m ;
        wikibase:sitelinks ?sitelinks .
  FILTER(?sitelinks >= 10)
  OPTIONAL { ?item rdfs:label ?huLabel . FILTER(LANG(?huLabel) = "hu") }
  OPTIONAL { ?item rdfs:label ?enLabel . FILTER(LANG(?enLabel) = "en") }
}
ORDER BY DESC(?sitelinks)
LIMIT 800`, 'wdqs:renaissance_baroque_artists'),

  wiki_romai_csaszar: wdqsSingle(`
SELECT ?item ?huLabel ?enLabel ?sitelinks WHERE {
  ?item wdt:P39 wd:Q842606 ;
        wikibase:sitelinks ?sitelinks .
  OPTIONAL { ?item rdfs:label ?huLabel . FILTER(LANG(?huLabel) = "hu") }
  OPTIONAL { ?item rdfs:label ?enLabel . FILTER(LANG(?enLabel) = "en") }
}
ORDER BY DESC(?sitelinks)
LIMIT 300`, 'wdqs:roman_emperors'),

  wiki_filozofus: wdqsSingle(`
SELECT ?item ?huLabel ?enLabel ?sitelinks WHERE {
  ?item wdt:P31 wd:Q5 ;
        wdt:P106 wd:Q4964182 ;
        wikibase:sitelinks ?sitelinks .
  FILTER(?sitelinks >= 25)
  OPTIONAL { ?item rdfs:label ?huLabel . FILTER(LANG(?huLabel) = "hu") }
  OPTIONAL { ?item rdfs:label ?enLabel . FILTER(LANG(?enLabel) = "en") }
}
ORDER BY DESC(?sitelinks)
LIMIT 800`, 'wdqs:philosophers'),

  wiki_felfedezo: wdqsSingle(`
SELECT ?item ?huLabel ?enLabel ?sitelinks WHERE {
  ?item wdt:P31 wd:Q5 ;
        wdt:P106 wd:Q11900058 ;
        wikibase:sitelinks ?sitelinks .
  FILTER(?sitelinks >= 15)
  OPTIONAL { ?item rdfs:label ?huLabel . FILTER(LANG(?huLabel) = "hu") }
  OPTIONAL { ?item rdfs:label ?enLabel . FILTER(LANG(?enLabel) = "en") }
}
ORDER BY DESC(?sitelinks)
LIMIT 800`, 'wdqs:explorers'),

  wiki_f1_sport: {
    kind: 'f1',
    cacheKey: 'f1:drivers',
    fallbackQuery: `
SELECT ?item ?huLabel ?enLabel ?sitelinks WHERE {
  ?item wdt:P31 wd:Q5 ;
        wdt:P106 wd:Q10841764 ;
        wikibase:sitelinks ?sitelinks .
  FILTER(?sitelinks >= 10)
  OPTIONAL { ?item rdfs:label ?huLabel . FILTER(LANG(?huLabel) = "hu") }
  OPTIONAL { ?item rdfs:label ?enLabel . FILTER(LANG(?enLabel) = "en") }
}
ORDER BY DESC(?sitelinks)
LIMIT 800`
  },

  wiki_penznem: wdqsSingle(`
SELECT ?item ?huLabel ?enLabel ?code ?sitelinks WHERE {
  ?item wdt:P31 wd:Q8142 ;
        wikibase:sitelinks ?sitelinks .
  FILTER(?sitelinks >= 8)
  OPTIONAL { ?item wdt:P498 ?code }
  OPTIONAL { ?item rdfs:label ?huLabel . FILTER(LANG(?huLabel) = "hu") }
  OPTIONAL { ?item rdfs:label ?enLabel . FILTER(LANG(?enLabel) = "en") }
}
ORDER BY DESC(?sitelinks)
LIMIT 600`, 'wdqs:currencies'),

  wiki_kemiai_elem: wdqsSingle(`
SELECT ?item ?huLabel ?enLabel ?code ?sitelinks WHERE {
  ?item wdt:P31 wd:Q11344 ;
        wikibase:sitelinks ?sitelinks .
  OPTIONAL { ?item wdt:P246 ?code }
  OPTIONAL { ?item rdfs:label ?huLabel . FILTER(LANG(?huLabel) = "hu") }
  OPTIONAL { ?item rdfs:label ?enLabel . FILTER(LANG(?enLabel) = "en") }
}
ORDER BY DESC(?sitelinks)
LIMIT 150`, 'wdqs:chemical_elements'),

  wiki_kutyafajta: wdqsSingle(`
SELECT ?item ?huLabel ?enLabel ?sitelinks WHERE {
  ?item wdt:P31 wd:Q39367 ;
        wikibase:sitelinks ?sitelinks .
  FILTER(?sitelinks >= 5)
  OPTIONAL { ?item rdfs:label ?huLabel . FILTER(LANG(?huLabel) = "hu") }
  OPTIONAL { ?item rdfs:label ?enLabel . FILTER(LANG(?enLabel) = "en") }
}
ORDER BY DESC(?sitelinks)
LIMIT 600`, 'wdqs:dog_breeds'),

  wiki_automarka: CAR_BRANDS_SPEC,
  alt_automarka: CAR_BRANDS_SPEC,

  wiki_fociklub_eu: wdqsSingle(`
SELECT ?item ?huLabel ?enLabel ?sitelinks WHERE {
  ?c wdt:P31 wd:Q6256 ;
     wdt:P30 wd:Q46 .
  ?item wdt:P31 wd:Q476028 ;
        wdt:P17 ?c ;
        wikibase:sitelinks ?sitelinks .
  FILTER(?sitelinks >= 25)
  OPTIONAL { ?item rdfs:label ?huLabel . FILTER(LANG(?huLabel) = "hu") }
  OPTIONAL { ?item rdfs:label ?enLabel . FILTER(LANG(?enLabel) = "en") }
}
ORDER BY DESC(?sitelinks)
LIMIT 800`, 'wdqs:eu_football_clubs'),

  wiki_rock_metal: wdqsSingle(`
SELECT ?item ?huLabel ?enLabel ?sitelinks WHERE {
  VALUES ?g { wd:Q11399 wd:Q38848 wd:Q83270 wd:Q3071 }
  ?item wdt:P31 wd:Q215380 ;
        wdt:P136 ?g ;
        wikibase:sitelinks ?sitelinks .
  FILTER(?sitelinks >= 25)
  OPTIONAL { ?item rdfs:label ?huLabel . FILTER(LANG(?huLabel) = "hu") }
  OPTIONAL { ?item rdfs:label ?enLabel . FILTER(LANG(?enLabel) = "en") }
}
ORDER BY DESC(?sitelinks)
LIMIT 800`, 'wdqs:rock_metal_bands'),

  wiki_olimpiai_sport: wdqsSingle(`
SELECT ?item ?huLabel ?enLabel ?sitelinks WHERE {
  ?item wdt:P31 wd:Q212434 ;
        wikibase:sitelinks ?sitelinks .
  FILTER(?sitelinks >= 8)
  OPTIONAL { ?item rdfs:label ?huLabel . FILTER(LANG(?huLabel) = "hu") }
  OPTIONAL { ?item rdfs:label ?enLabel . FILTER(LANG(?enLabel) = "en") }
}
ORDER BY DESC(?sitelinks)
LIMIT 300`, 'wdqs:olympic_sports'),

  wiki_nyelv_vilag: wdqsSingle(`
SELECT ?item ?huLabel ?enLabel ?sitelinks WHERE {
  ?item wdt:P31 wd:Q34770 ;
        wikibase:sitelinks ?sitelinks .
  FILTER(?sitelinks >= 25)
  OPTIONAL { ?item rdfs:label ?huLabel . FILTER(LANG(?huLabel) = "hu") }
  OPTIONAL { ?item rdfs:label ?enLabel . FILTER(LANG(?enLabel) = "en") }
}
ORDER BY DESC(?sitelinks)
LIMIT 700`, 'wdqs:languages'),

  wiki_urmisszio: wdqsSingle(`
SELECT ?item ?huLabel ?enLabel ?sitelinks WHERE {
  VALUES ?t { wd:Q2133344 wd:Q40218 wd:Q25956 }
  ?item wdt:P31 ?t ;
        wikibase:sitelinks ?sitelinks .
  FILTER(?sitelinks >= 10)
  OPTIONAL { ?item rdfs:label ?huLabel . FILTER(LANG(?huLabel) = "hu") }
  OPTIONAL { ?item rdfs:label ?enLabel . FILTER(LANG(?enLabel) = "en") }
}
ORDER BY DESC(?sitelinks)
LIMIT 600`, 'wdqs:space_missions'),

  wiki_asvany_kozet: wdqsSingle(`
SELECT ?item ?huLabel ?enLabel ?sitelinks WHERE {
  VALUES ?t { wd:Q7946 wd:Q83437 }
  ?item wdt:P31 ?t ;
        wikibase:sitelinks ?sitelinks .
  FILTER(?sitelinks >= 12)
  OPTIONAL { ?item rdfs:label ?huLabel . FILTER(LANG(?huLabel) = "hu") }
  OPTIONAL { ?item rdfs:label ?enLabel . FILTER(LANG(?enLabel) = "en") }
}
ORDER BY DESC(?sitelinks)
LIMIT 700`, 'wdqs:minerals_rocks'),

  wiki_csata_haboru: wdqsSingle(`
SELECT ?item ?huLabel ?enLabel ?sitelinks WHERE {
  ?item wdt:P31 wd:Q178561 ;
        wikibase:sitelinks ?sitelinks .
  FILTER(?sitelinks >= 20)
  OPTIONAL { ?item rdfs:label ?huLabel . FILTER(LANG(?huLabel) = "hu") }
  OPTIONAL { ?item rdfs:label ?enLabel . FILTER(LANG(?enLabel) = "en") }
}
ORDER BY DESC(?sitelinks)
LIMIT 800`, 'wdqs:battles'),

  wiki_birodalom_allam: wdqsSingle(`
SELECT ?item ?huLabel ?enLabel ?sitelinks WHERE {
  VALUES ?t { wd:Q3024240 wd:Q48349 }
  ?item wdt:P31 ?t ;
        wikibase:sitelinks ?sitelinks .
  FILTER(?sitelinks >= 25)
  OPTIONAL { ?item rdfs:label ?huLabel . FILTER(LANG(?huLabel) = "hu") }
  OPTIONAL { ?item rdfs:label ?enLabel . FILTER(LANG(?enLabel) = "en") }
}
ORDER BY DESC(?sitelinks)
LIMIT 800`, 'wdqs:historical_states'),

  wiki_hangszer_vilag: INSTRUMENTS_SPEC,
  alt_hangszer: INSTRUMENTS_SPEC,

  wiki_oscar_dij: wdqsSingle(`
SELECT ?item ?huLabel ?enLabel ?sitelinks WHERE {
  VALUES ?a { wd:Q102427 wd:Q103360 }
  ?item wdt:P166 ?a ;
        wikibase:sitelinks ?sitelinks .
  OPTIONAL { ?item rdfs:label ?huLabel . FILTER(LANG(?huLabel) = "hu") }
  OPTIONAL { ?item rdfs:label ?enLabel . FILTER(LANG(?enLabel) = "en") }
}
ORDER BY DESC(?sitelinks)
LIMIT 400`, 'wdqs:oscar_winners'),

  wiki_videojatek_klasszikus: wdqsSingle(`
SELECT ?item ?huLabel ?enLabel ?sitelinks WHERE {
  ?item wdt:P31 wd:Q7889 ;
        wikibase:sitelinks ?sitelinks .
  FILTER(?sitelinks >= 25)
  OPTIONAL { ?item rdfs:label ?huLabel . FILTER(LANG(?huLabel) = "hu") }
  OPTIONAL { ?item rdfs:label ?enLabel . FILTER(LANG(?enLabel) = "en") }
}
ORDER BY DESC(?sitelinks)
LIMIT 800`, 'wdqs:video_games')
};

export function hasStructuredSource(catId) {
  if (typeof catId !== 'string' || !catId) return false;
  if (Object.prototype.hasOwnProperty.call(CATEGORY_SOURCE_SPECS, catId)) return true;
  const entry = Object.prototype.hasOwnProperty.call(LEXICON_CATALOG, catId) ? LEXICON_CATALOG[catId] : null;
  return Boolean(entry && entry.mode === 'structured' && Array.isArray(entry.sources) && entry.sources.length > 0);
}

function mergeStructuredItemsPreserveFallbackTier(lists) {
  const byKey = new Map();
  for (const list of lists) {
    if (!Array.isArray(list)) continue;
    for (const item of list) {
      if (!item || !isCleanStructuredLabel(item.label)) continue;
      const key = normalizeLabelKey(item.label);
      const sl = Number(item.sitelinks) || 0;
      const existing = byKey.get(key);
      if (!existing) {
        byKey.set(key, {
          label: item.label.trim(),
          aliases: Array.isArray(item.aliases) ? item.aliases.slice() : [],
          shortAliases: Array.isArray(item.shortAliases) ? item.shortAliases.slice() : [],
          sitelinks: sl,
          tier: Math.max(1, Math.min(7, Number(item.tier) || 5))
        });
      } else {
        if (sl > existing.sitelinks) {
          existing.sitelinks = sl;
          existing.tier = Math.max(1, Math.min(7, Number(item.tier) || existing.tier));
        }
        if (Array.isArray(item.aliases)) existing.aliases.push(...item.aliases);
        if (Array.isArray(item.shortAliases)) existing.shortAliases.push(...item.shortAliases);
      }
    }
  }

  const withSitelinks = [];
  const withoutSitelinks = [];
  for (const rec of byKey.values()) {
    const labelKey = normalizeLabelKey(rec.label);
    const seenAlias = new Set([labelKey]);
    const aliases = [];
    for (const a of rec.aliases) {
      if (!isCleanStructuredLabel(a)) continue;
      const k = normalizeLabelKey(a);
      if (!k || seenAlias.has(k)) continue;
      seenAlias.add(k);
      aliases.push(a.trim());
    }
    const seenShort = new Set([labelKey]);
    const shortAliases = [];
    for (const c of rec.shortAliases) {
      const s = String(c || '').trim();
      if (!/^[A-Za-z0-9]{1,3}$/.test(s)) continue;
      const ck = s.toLowerCase();
      if (seenShort.has(ck) || seenAlias.has(ck)) continue;
      seenShort.add(ck);
      shortAliases.push(s);
    }
    const normalized = {
      label: rec.label,
      aliases,
      shortAliases,
      sitelinks: rec.sitelinks,
      tier: rec.tier
    };
    if (rec.sitelinks > 0) withSitelinks.push(normalized);
    else withoutSitelinks.push(normalized);
  }

  withSitelinks.sort((a, b) => {
    if (b.sitelinks !== a.sitelinks) return b.sitelinks - a.sitelinks;
    return a.label.localeCompare(b.label, 'hu');
  });
  const total = withSitelinks.length;
  const ranked = withSitelinks.map((entry, idx) => ({
    label: entry.label,
    aliases: entry.aliases,
    shortAliases: entry.shortAliases,
    sitelinks: entry.sitelinks,
    tier: sitelinksToTier(entry.sitelinks, idx, total)
  }));

  return [...ranked, ...withoutSitelinks];
}

export async function fetchStructuredCategoryItems(catId, options = {}) {
  const catalogEntry = options.catalogEntry && typeof options.catalogEntry === 'object'
    ? options.catalogEntry
    : null;
  const hasHandTuned = !catalogEntry && typeof catId === 'string' && Object.prototype.hasOwnProperty.call(CATEGORY_SOURCE_SPECS, catId);
  const resolvedEntry = catalogEntry || (
    !hasHandTuned && typeof catId === 'string' && Object.prototype.hasOwnProperty.call(LEXICON_CATALOG, catId)
      ? LEXICON_CATALOG[catId]
      : null
  );

  if (!hasHandTuned && (!resolvedEntry || resolvedEntry.mode !== 'structured' || !Array.isArray(resolvedEntry.sources) || resolvedEntry.sources.length === 0)) {
    return [];
  }

  const fetchImpl = options.fetch || fetch;
  const cache = options.cache instanceof Map ? options.cache : null;
  const skipDelay = options.skipDelay !== undefined ? Boolean(options.skipDelay) : fetchImpl !== fetch;

  if (hasHandTuned) {
    const spec = CATEGORY_SOURCE_SPECS[catId];
    const cacheKey = spec.cacheKey || `cat:${catId}`;
    if (cache && cache.has(cacheKey)) {
      return cache.get(cacheKey);
    }

    let items = [];
    if (spec.kind === 'f1') {
      items = await fetchJolpicaF1Drivers(fetchImpl, {
        cache,
        skipDelay,
        timeoutMs: options.timeoutMs,
        quiet: options.quiet
      });
      if (items.length === 0 && spec.fallbackQuery) {
        items = await queryWikidataSparql(spec.fallbackQuery, fetchImpl, {
          timeoutMs: options.timeoutMs,
          skipDelay,
          quiet: options.quiet
        });
      }
    } else if (spec.kind === 'wdqs' && Array.isArray(spec.queries)) {
      if (spec.queries.length === 1) {
        items = await queryWikidataSparql(spec.queries[0], fetchImpl, {
          timeoutMs: options.timeoutMs,
          skipDelay,
          quiet: options.quiet
        });
      } else {
        const lists = [];
        for (let i = 0; i < spec.queries.length; i++) {
          if (i > 0 && !skipDelay) await sleep(POLITE_DELAY_MS);
          const list = await queryWikidataSparql(spec.queries[i], fetchImpl, {
            timeoutMs: options.timeoutMs,
            skipDelay,
            quiet: options.quiet
          });
          if (list.length > 0) lists.push(list);
        }
        items = mergeStructuredItems(lists);
      }
    }

    if (cache) cache.set(cacheKey, items);
    return items;
  }

  // Catalog-driven structured entry
  const cacheKey = !catalogEntry ? `catalog:${catId}` : null;
  if (cache && cacheKey && cache.has(cacheKey)) {
    return cache.get(cacheKey);
  }

  const maxItems = Math.max(10, Math.min(1200, Number(resolvedEntry.maxItems) || WIKI_DEFAULT_MAX_ITEMS));
  const excludeRe = compileSafeRegex(resolvedEntry.excludeRegex);
  const includeRe = compileSafeRegex(resolvedEntry.includeRegex);
  const person = Boolean(resolvedEntry.person);

  const lists = [];
  for (let i = 0; i < resolvedEntry.sources.length; i++) {
    const src = resolvedEntry.sources[i];
    if (!src || typeof src !== 'object') continue;
    if (i > 0 && !skipDelay) await sleep(POLITE_DELAY_MS);

    let list = [];
    if (src.type === 'wikiCat') {
      list = await fetchWikiCategoryMembers(
        {
          ...src,
          maxItems: src.maxItems || maxItems,
          excludeRegex: resolvedEntry.excludeRegex,
          includeRegex: resolvedEntry.includeRegex,
          person
        },
        fetchImpl,
        {
          skipDelay,
          timeoutMs: options.timeoutMs,
          quiet: options.quiet,
          enrich: options.enrich
        }
      );
    } else if (src.type === 'wiktionaryCat') {
      list = await fetchWiktionaryCategoryMembers(
        {
          ...src,
          maxItems: src.maxItems || maxItems,
          excludeRegex: resolvedEntry.excludeRegex,
          includeRegex: resolvedEntry.includeRegex
        },
        fetchImpl,
        {
          skipDelay,
          timeoutMs: options.timeoutMs,
          quiet: options.quiet
        }
      );
    } else if (src.type === 'wdTemplate') {
      const sparql = compileWdTemplate(src);
      if (sparql) {
        list = await queryWikidataSparql(sparql, fetchImpl, {
          skipDelay,
          timeoutMs: options.timeoutMs,
          quiet: options.quiet
        });
      }
    }
    if (list.length > 0) lists.push(list);
  }

  let items = lists.length === 1 && !excludeRe && !includeRe && !person
    ? lists[0]
    : mergeStructuredItemsPreserveFallbackTier(lists);

  if (excludeRe || includeRe || person) {
    items = items.filter(it => shouldKeepCandidateTitle(it.label, excludeRe, includeRe, person));
  }
  items = items.slice(0, maxItems);

  if (cache && cacheKey) cache.set(cacheKey, items);
  return items;
}
