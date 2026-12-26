(function (root) {
  'use strict';

  const PRIOR_WEIGHT = 20;
  const HISTORY_MIN_SUBMISSIONS = 20;
  const HISTORY_SMOOTH_WEIGHT = 5;

  const TIER_RANGES = {
    1: [28.0, 54.0],
    2: [15.0, 27.9],
    3: [8.0, 14.9],
    4: [4.0, 7.9],
    5: [1.8, 3.9],
    6: [0.7, 1.7],
    7: [0.1, 0.6]
  };

  const TIER_PRIOR_MIDPOINTS = {
    1: 40.0,
    2: 21.0,
    3: 11.0,
    4: 5.5,
    5: 2.7,
    6: 1.1,
    7: 0.35
  };

  function stripParens(str) {
    return String(str || '').replace(/\s*\([^)]*\)\s*$/, '').trim();
  }

  function normalizeText(str, stripArticle = true) {
    if (!str) return '';
    let s = String(str)
      .trim()
      .toLowerCase()
      .replace(/\+/g, ' plus ')
      .replace(/#/g, ' sharp ')
      .replace(/ß/g, 'ss')
      .replace(/ł/g, 'l')
      .replace(/đ/g, 'd')
      .replace(/ø/g, 'o')
      .replace(/æ/g, 'ae')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/['’`".,!?;:()[\]{}\/\\–—-]+/g, ' ')
      .replace(/[^a-z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (stripArticle) {
      const words = s.split(' ');
      if (words.length > 1 && (words[0] === 'a' || words[0] === 'az')) {
        s = words.slice(1).join(' ');
      }
    }
    return s;
  }

  function huPhoneticKey(str) {
    const norm = normalizeText(str, true);
    if (!norm) return '';
    return norm
      .split(' ')
      .filter(Boolean)
      .map(word => {
        let w = word
          .replace(/cz/g, '\u0001')
          .replace(/cs/g, '\u0002')
          .replace(/sz/g, '\u0003')
          .replace(/zs/g, '\u0004');
        w = w
          .replace(/cc(?=[ie])/g, '\u0002')
          .replace(/ch/g, '\u0002')
          .replace(/sh/g, 's')
          .replace(/th/g, 't')
          .replace(/ph/g, 'f')
          .replace(/qu/g, 'kv')
          .replace(/ck/g, 'k')
          .replace(/c(?=[aou])/g, 'k')
          .replace(/w/g, 'v')
          .replace(/y/g, 'i')
          .replace(/x/g, 'ksz');
        w = w.replace(/([a-z\u0001-\u0004])\1+/g, '$1');
        w = w
          .replace(/\u0001/g, 'c')
          .replace(/\u0002/g, 'cs')
          .replace(/\u0003/g, 'sz')
          .replace(/\u0004/g, 'zs');
        w = w
          .replace(/ssz/g, 'sz')
          .replace(/ccs/g, 'cs')
          .replace(/zzs/g, 'zs')
          .replace(/tty/g, 'ty')
          .replace(/ggy/g, 'gy')
          .replace(/nny/g, 'ny')
          .replace(/lly/g, 'ly')
          .replace(/([a-z])\1+/g, '$1');
        return w;
      })
      .join(' ');
  }

  function getCanonicalKey(catId, canonical, wikidataId) {
    if (wikidataId && /^Q\d+$/i.test(String(wikidataId).trim())) {
      return 'wd:' + String(wikidataId).trim().toUpperCase();
    }
    const clean = stripParens(canonical) || String(canonical || '');
    const norm = normalizeText(clean, true) || normalizeText(clean, false);
    return 'norm:' + (norm || String(catId || 'unknown'));
  }

  function hashString(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function computeRarityPercent(categoryId, canonical, tier) {
    if (tier === 0) return 0;
    const range = TIER_RANGES[tier] || TIER_RANGES[4];
    const [minP, maxP] = range;
    const h = hashString(categoryId + '::' + normalizeText(canonical, true));
    const ratio = (h % 1000) / 1000;
    const val = minP + ratio * (maxP - minP);
    return Number(val.toFixed(1));
  }

  function computeBayesianRarity(hits, totalSubmissions, priorPct, priorWeight = PRIOR_WEIGHT) {
    const h = Math.max(0, Number(hits) || 0);
    const total = Math.max(0, Number(totalSubmissions) || 0);
    const prior = Math.max(0.1, Math.min(100, Number(priorPct) || 5.0));
    const w = Math.max(1, Number(priorWeight) || PRIOR_WEIGHT);
    const pct = ((h + w * (prior / 100)) / (total + w)) * 100;
    return Number(Math.max(0.1, Math.min(99.9, pct)).toFixed(1));
  }

  function getTierPriorPct(tier) {
    const t = Math.round(Number(tier));
    if (Object.prototype.hasOwnProperty.call(TIER_PRIOR_MIDPOINTS, t)) {
      return TIER_PRIOR_MIDPOINTS[t];
    }
    if (t <= 1) return TIER_PRIOR_MIDPOINTS[1];
    if (t >= 7) return TIER_PRIOR_MIDPOINTS[7];
    return TIER_PRIOR_MIDPOINTS[4];
  }

  function resolvePriorPct(opts) {
    const o = opts && typeof opts === 'object' ? opts : {};
    const tier = Number(o.tier) || 4;
    const historyHits = Math.max(0, Number(o.historyHits) || 0);
    const historyTotal = Math.max(0, Number(o.historyTotal) || 0);
    const tierPriorPct = getTierPriorPct(tier);

    if (historyTotal >= HISTORY_MIN_SUBMISSIONS) {
      const pct = ((historyHits + HISTORY_SMOOTH_WEIGHT * (tierPriorPct / 100)) / (historyTotal + HISTORY_SMOOTH_WEIGHT)) * 100;
      const clamped = Number(Math.max(0.1, Math.min(99.9, pct)).toFixed(1));
      return {
        priorPct: clamped,
        priorSource: 'history',
        historyHits,
        historyTotal
      };
    }

    return {
      priorPct: tierPriorPct,
      priorSource: 'tier',
      historyHits,
      historyTotal
    };
  }

  function computeEffectiveRarity(opts) {
    const o = opts && typeof opts === 'object' ? opts : {};
    const todayHits = Math.max(0, Number(o.todayHits) || 0);
    const todayTotal = Math.max(0, Number(o.todayTotal) || 0);
    const tier = Math.max(1, Math.min(7, Math.round(Number(o.tier) || 4)));
    const historyHits = Math.max(0, Number(o.historyHits) || 0);
    const historyTotal = Math.max(0, Number(o.historyTotal) || 0);
    const priorWeight = Math.max(1, Number(o.priorWeight) || PRIOR_WEIGHT);

    const prior = resolvePriorPct({ tier, historyHits, historyTotal });

    if (todayTotal <= 0) {
      const pct = prior.priorPct;
      const resolvedTier = prior.priorSource === 'history'
        ? (mapRarityPctToTier(pct) || tier)
        : tier;
      return {
        pct,
        tier: resolvedTier,
        priorPct: prior.priorPct,
        priorSource: prior.priorSource,
        isEstimated: true,
        todayHits,
        todayTotal,
        historyHits,
        historyTotal
      };
    }

    const pct = computeBayesianRarity(todayHits, todayTotal, prior.priorPct, priorWeight);
    const resolvedTier = mapRarityPctToTier(pct) || tier;
    return {
      pct,
      tier: resolvedTier,
      priorPct: prior.priorPct,
      priorSource: prior.priorSource,
      isEstimated: todayTotal < priorWeight,
      todayHits,
      todayTotal,
      historyHits,
      historyTotal
    };
  }

  function mapRarityPctToTier(pct) {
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

  const api = {
    PRIOR_WEIGHT,
    HISTORY_MIN_SUBMISSIONS,
    HISTORY_SMOOTH_WEIGHT,
    TIER_RANGES,
    TIER_PRIOR_MIDPOINTS,
    stripParens,
    normalizeText,
    huPhoneticKey,
    getCanonicalKey,
    hashString,
    computeRarityPercent,
    computeBayesianRarity,
    getTierPriorPct,
    resolvePriorPct,
    computeEffectiveRarity,
    mapRarityPctToTier
  };

  root.MeddigShared = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
