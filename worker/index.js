const EPOCH_UTC = Date.UTC(2026, 10, 1); // 2026-11-01 (Day #1)
const PRIOR_WEIGHT = 20;
const WIKIMEDIA_UA = 'MeddigTeso/2.0 (https://github.com/Player798xy/meddig-teso)';

export const SECURITY_HEADERS = {
  'Content-Security-Policy':
    "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self' https://hu.wikipedia.org https://en.wikipedia.org https://www.wikidata.org https://wikimedia.org; frame-ancestors 'none'; base-uri 'self';",
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), interest-cohort=()'
};

export function getCurrentBudapestDayNum(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Budapest',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).formatToParts(now);
  const map = Object.fromEntries(parts.map(p => [p.type, p.value]));
  const midnightUtc = Date.UTC(Number(map.year), Number(map.month) - 1, Number(map.day));
  return Math.max(1, Math.floor((midnightUtc - EPOCH_UTC) / 86400000) + 1);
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

export function computeBayesianRarity(hits, totalSubmissions, priorPct, priorWeight = PRIOR_WEIGHT) {
  const h = Math.max(0, Number(hits) || 0);
  const total = Math.max(0, Number(totalSubmissions) || 0);
  const prior = Math.max(0.1, Math.min(100, Number(priorPct) || 5.0));
  const w = Math.max(1, Number(priorWeight) || PRIOR_WEIGHT);
  const pct = ((h + w * (prior / 100)) / (total + w)) * 100;
  return Number(Math.max(0.1, Math.min(99.9, pct)).toFixed(1));
}

export function mapRarityPctToTier(pct) {
  const p = Number(pct);
  if (!Number.isFinite(p) || p <= 0) return 0;
  if (p <= 0.6) return 7;
  if (p <= 1.7) return 6;
  if (p <= 3.9) return 5;
  if (p <= 7.9) return 4;
  if (p <= 14.9) return 3;
  if (p <= 27.9) return 2;
  return 1;
}

export function validateSubmitPayload(body, currentDayNum) {
  if (!body || typeof body !== 'object') {
    return { ok: false, error: 'invalid_json' };
  }
  const dayNum = Number(body.dayNum);
  if (!Number.isInteger(dayNum) || dayNum < 1) {
    return { ok: false, error: 'invalid_day_num' };
  }
  const refDay = Number.isInteger(currentDayNum) ? currentDayNum : getCurrentBudapestDayNum();
  if (Math.abs(dayNum - refDay) > 1) {
    return { ok: false, error: 'day_out_of_window' };
  }

  const categoryId = typeof body.categoryId === 'string' ? body.categoryId.trim() : '';
  if (!categoryId || categoryId.length > 80 || !/^[a-z0-9_]+$/i.test(categoryId)) {
    return { ok: false, error: 'invalid_category_id' };
  }

  const canonicalKey = typeof body.canonicalKey === 'string' ? body.canonicalKey.trim() : '';
  if (!canonicalKey || canonicalKey.length > 120) {
    return { ok: false, error: 'invalid_canonical_key' };
  }

  const displayLabel = typeof body.displayLabel === 'string' ? body.displayLabel.trim() : '';
  if (!displayLabel || displayLabel.length > 120) {
    return { ok: false, error: 'invalid_display_label' };
  }

  const rawPrior = body.priorPct === undefined ? 5.0 : Number(body.priorPct);
  const priorPct = Number.isFinite(rawPrior) ? Math.max(0.1, Math.min(100, rawPrior)) : 5.0;

  return {
    ok: true,
    value: { dayNum, categoryId, canonicalKey, displayLabel, priorPct }
  };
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
  // GDPR: strictly structured logs with zero IP addresses, zero User-Agent, zero personal identifiers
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

async function handleWikiProxy(request, ctx, fetchImpl = fetch) {
  if (request.method !== 'GET') {
    return jsonResponse({ ok: false, error: 'method_not_allowed' }, 405, { Allow: 'GET' });
  }

  const reqUrl = new URL(request.url);
  const targetRaw = reqUrl.searchParams.get('url') || '';
  if (!isAllowedWikimediaUrl(targetRaw)) {
    return jsonResponse({ ok: false, error: 'invalid_target_url' }, 400);
  }

  const normalizedTarget = new URL(targetRaw).toString();
  const edgeCache = typeof caches !== 'undefined' && caches && caches.default ? caches.default : null;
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
      'Cache-Control': upstream.ok ? 'public, max-age=86400' : 'no-store',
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

async function handleRaritySubmit(request, env, now = new Date()) {
  if (request.method !== 'POST') {
    return jsonResponse({ ok: false, error: 'method_not_allowed' }, 405, { Allow: 'POST' });
  }
  if (!env || !env.DB) {
    return jsonResponse({ ok: false, error: 'db_unavailable' }, 503);
  }

  const contentLength = Number(request.headers.get('content-length') || '0');
  if (contentLength > 4096) {
    return jsonResponse({ ok: false, error: 'payload_too_large' }, 413);
  }

  let body;
  try {
    body = await request.json();
  } catch (_) {
    return jsonResponse({ ok: false, error: 'invalid_json' }, 400);
  }

  const validation = validateSubmitPayload(body, getCurrentBudapestDayNum(now));
  if (!validation.ok) {
    return jsonResponse({ ok: false, error: validation.error }, 400);
  }

  const { dayNum, categoryId, canonicalKey, displayLabel, priorPct } = validation.value;

  try {
    const results = await env.DB.batch([
      env.DB.prepare(
        'INSERT INTO daily_answers (day_num, category_id, canonical_key, display_label, hits) VALUES (?, ?, ?, ?, 1) ON CONFLICT(day_num, category_id, canonical_key) DO UPDATE SET hits = hits + 1'
      ).bind(dayNum, categoryId, canonicalKey, displayLabel),
      env.DB.prepare(
        'INSERT INTO daily_category_totals (day_num, category_id, total_submissions) VALUES (?, ?, 1) ON CONFLICT(day_num, category_id) DO UPDATE SET total_submissions = total_submissions + 1'
      ).bind(dayNum, categoryId),
      env.DB.prepare(
        'SELECT hits FROM daily_answers WHERE day_num = ? AND category_id = ? AND canonical_key = ?'
      ).bind(dayNum, categoryId, canonicalKey),
      env.DB.prepare(
        'SELECT total_submissions FROM daily_category_totals WHERE day_num = ? AND category_id = ?'
      ).bind(dayNum, categoryId)
    ]);

    const hitsRow = results && results[2] && Array.isArray(results[2].results) ? results[2].results[0] : null;
    const totalRow = results && results[3] && Array.isArray(results[3].results) ? results[3].results[0] : null;
    const hits = Number((hitsRow && hitsRow.hits) || 1);
    const totalSubmissions = Number((totalRow && totalRow.total_submissions) || 1);
    const effectivePct = computeBayesianRarity(hits, totalSubmissions, priorPct, PRIOR_WEIGHT);
    const communityTier = mapRarityPctToTier(effectivePct);

    return jsonResponse({
      ok: true,
      dayNum,
      categoryId,
      canonicalKey,
      hits,
      totalSubmissions,
      priorPct,
      effectivePct,
      communityTier
    }, 200, { 'Cache-Control': 'no-store' });
  } catch (err) {
    logEvent('error', {
      event: 'rarity_submit_db_error',
      error: err instanceof Error ? err.message : String(err)
    });
    return jsonResponse({ ok: false, error: 'db_error' }, 500);
  }
}

async function handleRarityStats(request, env) {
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
    const totalsStmt = categoryId
      ? env.DB.prepare('SELECT category_id, total_submissions FROM daily_category_totals WHERE day_num = ? AND category_id = ?').bind(dayNum, categoryId)
      : env.DB.prepare('SELECT category_id, total_submissions FROM daily_category_totals WHERE day_num = ?').bind(dayNum);

    const answersStmt = categoryId
      ? env.DB.prepare('SELECT category_id, canonical_key, display_label, hits FROM daily_answers WHERE day_num = ? AND category_id = ? ORDER BY hits DESC LIMIT 100').bind(dayNum, categoryId)
      : env.DB.prepare('SELECT category_id, canonical_key, display_label, hits FROM daily_answers WHERE day_num = ? ORDER BY category_id ASC, hits DESC LIMIT 250').bind(dayNum);

    const [totalsRes, answersRes] = await env.DB.batch([totalsStmt, answersStmt]);

    return jsonResponse({
      ok: true,
      dayNum,
      totals: (totalsRes && totalsRes.results) || [],
      answers: (answersRes && answersRes.results) || []
    }, 200, { 'Cache-Control': 'public, max-age=30' });
  } catch (err) {
    logEvent('error', {
      event: 'rarity_stats_db_error',
      error: err instanceof Error ? err.message : String(err)
    });
    return jsonResponse({ ok: false, error: 'db_error' }, 500);
  }
}

export function validateAiPayload(body) {
  if (!body || typeof body !== 'object') {
    return { ok: false, error: 'invalid_json' };
  }
  const categoryId = typeof body.categoryId === 'string' ? body.categoryId.trim() : '';
  if (!categoryId || categoryId.length > 80 || !/^[a-z0-9_]+$/i.test(categoryId)) {
    return { ok: false, error: 'invalid_category_id' };
  }
  const prompt = typeof body.prompt === 'string' ? body.prompt.trim() : '';
  if (!prompt || prompt.length > 200) {
    return { ok: false, error: 'invalid_prompt' };
  }
  const hint = typeof body.hint === 'string' ? body.hint.trim().slice(0, 240) : '';
  const constraintLabel = typeof body.constraintLabel === 'string' ? body.constraintLabel.trim().slice(0, 160) : '';
  const answer = typeof body.answer === 'string' ? body.answer.trim() : '';
  if (!answer || answer.length > 120) {
    return { ok: false, error: 'invalid_answer' };
  }
  return {
    ok: true,
    value: { categoryId, prompt, hint, constraintLabel, answer }
  };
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
      ? parsed.canonical.trim().slice(0, 120)
      : fallbackAnswer;
    const tierNum = Number(parsed.tier);
    const tier = Number.isFinite(tierNum) ? Math.max(1, Math.min(7, Math.round(tierNum))) : 4;
    const reason = typeof parsed.reason === 'string' ? parsed.reason.trim().slice(0, 160) : '';
    return { valid: parsed.valid, canonical, tier, reason };
  } catch (_) {
    return null;
  }
}

async function handleAiValidate(request, env, ctx) {
  if (request.method !== 'POST') {
    return jsonResponse({ ok: false, error: 'method_not_allowed' }, 405, { Allow: 'POST' });
  }
  if (!env || !env.AI || typeof env.AI.run !== 'function') {
    return jsonResponse({ ok: false, error: 'ai_unavailable' }, 503);
  }

  const contentLength = Number(request.headers.get('content-length') || '0');
  if (contentLength > 4096) {
    return jsonResponse({ ok: false, error: 'payload_too_large' }, 413);
  }

  let body;
  try {
    body = await request.json();
  } catch (_) {
    return jsonResponse({ ok: false, error: 'invalid_json' }, 400);
  }

  const validation = validateAiPayload(body);
  if (!validation.ok) {
    return jsonResponse({ ok: false, error: validation.error }, 400);
  }

  const { categoryId, prompt, hint, constraintLabel, answer } = validation.value;
  const normKey = (categoryId + '::' + answer.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ').trim() + '::' + constraintLabel.toLowerCase()).slice(0, 240);
  const edgeCache = typeof caches !== 'undefined' && caches && caches.default ? caches.default : null;
  const cacheReq = new Request('https://meddig-teso.invalid/api/validate-cache/' + encodeURIComponent(normKey), { method: 'GET' });

  if (edgeCache) {
    try {
      const cached = await edgeCache.match(cacheReq);
      if (cached) {
        const hitHeaders = new Headers(cached.headers);
        for (const [k, v] of Object.entries(SECURITY_HEADERS)) hitHeaders.set(k, v);
        hitHeaders.set('X-Validate-Cache', 'HIT');
        return new Response(cached.body, { status: cached.status, headers: hitHeaders });
      }
    } catch (_) {}
  }

  const systemPrompt =
    'You are a strict Hungarian trivia quiz judge. ' +
    'Decide if the player answer factually belongs to the given category and satisfies every constraint (entity type, century/decade, country/region, exclusion). ' +
    'Accept minor typos, missing Hungarian accents, or everyday colloquial forms of genuinely valid answers. ' +
    'STRICTLY REJECT wrong entity types (e.g., football clubs for cities, 17th-century people for 19th-century categories, EU members for non-EU countries, paprika dishes for paprika-free categories) and gibberish. ' +
    'Respond ONLY with raw JSON: {"valid":boolean,"canonical":"proper Hungarian name","tier":1-7,"reason":"short reason"} where tier 1=very common, 7=very obscure.';

  const userPrompt =
    'Category: ' + prompt +
    (hint ? '\nHint: ' + hint : '') +
    (constraintLabel ? '\nExtra constraint: ' + constraintLabel : '') +
    '\nPlayer answer: ' + answer;

  try {
    const aiOut = await env.AI.run('@cf/meta/llama-3.1-8b-instruct', {
      temperature: 0,
      max_tokens: 120,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ]
    });

    const rawText = typeof aiOut === 'string' ? aiOut : (aiOut && (aiOut.response || aiOut.result || ''));
    const verdict = parseAiVerdict(rawText, answer);
    if (!verdict) {
      return jsonResponse({ ok: false, error: 'ai_parse_failed' }, 502);
    }

    const resp = jsonResponse(
      { ok: true, ...verdict },
      200,
      { 'Cache-Control': 'public, max-age=604800', 'X-Validate-Cache': 'MISS' }
    );

    if (edgeCache && ctx && typeof ctx.waitUntil === 'function') {
      ctx.waitUntil(edgeCache.put(cacheReq, resp.clone()));
    }

    return resp;
  } catch (err) {
    logEvent('error', {
      event: 'ai_validate_error',
      error: err instanceof Error ? err.message : String(err)
    });
    return jsonResponse({ ok: false, error: 'ai_error' }, 502);
  }
}

export async function handleRequest(request, env, ctx, deps = {}) {
  const startedAt = Date.now();
  const url = new URL(request.url);
  const pathname = url.pathname;
  const fetchImpl = deps.fetch || fetch;
  const now = deps.now || new Date();

  let response;
  if (pathname === '/api/wiki-proxy') {
    response = await handleWikiProxy(request, ctx, fetchImpl);
  } else if (pathname === '/api/rarity/submit') {
    response = await handleRaritySubmit(request, env, now);
  } else if (pathname === '/api/rarity/stats') {
    response = await handleRarityStats(request, env);
  } else if (pathname === '/api/validate') {
    response = await handleAiValidate(request, env, ctx);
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
  }
};
