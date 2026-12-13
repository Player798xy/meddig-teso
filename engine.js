(function (root) {
  const EPOCH_UTC = Date.UTC(2026, 10, 1); // 2026-11-01 (Nap #1)

  const GROUPS = {
    magyarorszag: { id: 'magyarorszag', label: 'Magyarország', icon: 'magyarorszag' },
    altalanos: { id: 'altalanos', label: 'Általános', icon: 'altalanos' },
    jatekos: { id: 'jatekos', label: 'Játékos', icon: 'jatekos' },
    kviz: { id: 'kviz', label: 'Kvíz', icon: 'kviz' }
  };

  const TIERS = {
    0: {
      tier: 0,
      km: 0,
      name: 'Dugó az M0-son',
      alts: ['Dugó az M0-son', 'MÁV felsővezeték-szakadás', 'Útépítés az M7-esen'],
      icon: '0',
      emoji: '0',
      color: '#71717a',
      badgeText: '0 km'
    },
    1: {
      tier: 1,
      km: 12,
      name: 'Gyalog',
      icon: '1',
      emoji: '1',
      color: '#78716c',
      range: [28.0, 54.0]
    },
    2: {
      tier: 2,
      km: 30,
      name: 'MOL Bubi',
      icon: '2',
      emoji: '2',
      color: '#65a30d',
      range: [15.0, 27.9]
    },
    3: {
      tier: 3,
      km: 54,
      name: 'MÁV',
      icon: '3',
      emoji: '3',
      color: '#005ca9',
      range: [8.0, 14.9]
    },
    4: {
      tier: 4,
      km: 84,
      name: 'Ikarus / Volánbusz',
      icon: '4',
      emoji: '4',
      color: '#d97706',
      range: [4.0, 7.9]
    },
    5: {
      tier: 5,
      km: 120,
      name: 'Villogó fehér furgon',
      icon: '5',
      emoji: '5',
      color: '#ea580c',
      range: [1.8, 3.9]
    },
    6: {
      tier: 6,
      km: 150,
      name: 'Wizz Air',
      icon: '6',
      emoji: '6',
      color: '#c6007e',
      range: [0.7, 1.7]
    },
    7: {
      tier: 7,
      km: 220,
      name: 'Orbán magángépe',
      icon: '7',
      emoji: '7',
      color: '#0f766e',
      range: [0.1, 0.6]
    }
  };

  // Safe localStorage wrapper with memory fallback
  const memoryStore = Object.create(null);
  const SafeStorage = {
    getItem(key) {
      try {
        if (typeof localStorage !== 'undefined') {
          return localStorage.getItem(key);
        }
      } catch (_) {}
      return Object.prototype.hasOwnProperty.call(memoryStore, key) ? memoryStore[key] : null;
    },
    setItem(key, val) {
      memoryStore[key] = String(val);
      try {
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem(key, String(val));
        }
      } catch (_) {}
    },
    removeItem(key) {
      delete memoryStore[key];
      try {
        if (typeof localStorage !== 'undefined') {
          localStorage.removeItem(key);
        }
      } catch (_) {}
    },
    getJSON(key, fallback) {
      const raw = this.getItem(key);
      if (!raw) return fallback;
      try {
        return JSON.parse(raw);
      } catch (_) {
        return fallback;
      }
    },
    setJSON(key, val) {
      try {
        this.setItem(key, JSON.stringify(val));
      } catch (_) {}
    }
  };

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

  function levenshtein(a, b) {
    if (a === b) return 0;
    const al = a.length;
    const bl = b.length;
    if (al === 0) return bl;
    if (bl === 0) return al;
    if (Math.abs(al - bl) > 5) return Math.abs(al - bl);

    let prev = new Array(bl + 1);
    let curr = new Array(bl + 1);
    for (let j = 0; j <= bl; j++) prev[j] = j;

    for (let i = 1; i <= al; i++) {
      curr[0] = i;
      const ca = a.charCodeAt(i - 1);
      for (let j = 1; j <= bl; j++) {
        const cost = ca === b.charCodeAt(j - 1) ? 0 : 1;
        const del = prev[j] + 1;
        const ins = curr[j - 1] + 1;
        const sub = prev[j - 1] + cost;
        curr[j] = del < ins ? (del < sub ? del : sub) : (ins < sub ? ins : sub);
      }
      const tmp = prev;
      prev = curr;
      curr = tmp;
    }
    return prev[bl];
  }

  function damerauLevenshtein(a, b) {
    if (a === b) return 0;
    const al = a.length;
    const bl = b.length;
    if (al === 0) return bl;
    if (bl === 0) return al;
    if (Math.abs(al - bl) > 5) return Math.abs(al - bl);

    let prevPrev = new Array(bl + 1);
    let prev = new Array(bl + 1);
    let curr = new Array(bl + 1);
    for (let j = 0; j <= bl; j++) prev[j] = j;

    for (let i = 1; i <= al; i++) {
      curr[0] = i;
      const ca = a.charCodeAt(i - 1);
      for (let j = 1; j <= bl; j++) {
        const cb = b.charCodeAt(j - 1);
        const cost = ca === cb ? 0 : 1;
        let d = prev[j] + 1;
        const ins = curr[j - 1] + 1;
        const sub = prev[j - 1] + cost;
        if (ins < d) d = ins;
        if (sub < d) d = sub;
        if (i > 1 && j > 1 && ca === b.charCodeAt(j - 2) && a.charCodeAt(i - 2) === cb) {
          const trans = prevPrev[j - 2] + cost;
          if (trans < d) d = trans;
        }
        curr[j] = d;
      }
      const tmp = prevPrev;
      prevPrev = prev;
      prev = curr;
      curr = tmp || new Array(bl + 1);
    }
    return prev[bl];
  }

  const STOP_SURNAMES = new Set([
    'szent', 'ifj', 'id', 'dr', 'i', 'ii', 'iii', 'iv', 'v', 'kiraly', 'fejedelem',
    'elvtars', 'ur', 'bacsi', 'nover', 'kapitany', 'prof', 'professzor', 'jr', 'sr',
    'testverek', 'fiverek', 'anya', 'lama', 'de', 'da', 'van', 'von', 'del', 'la', 'el', 'al',
    'vezer', 'barat', 'herceg', 'grof', 'nagy', 'kis'
  ]);

  const COMMON_GIVEN_NAMES = new Set([
    'janos', 'istvan', 'jozsef', 'ferenc', 'laszlo', 'bela', 'zoltan', 'attila', 'miklos',
    'gyorgy', 'imre', 'endre', 'mihaly', 'dezso', 'kalman', 'geza', 'peter', 'gabor', 'tamas',
    'andras', 'adam', 'bence', 'mate', 'david', 'daniel', 'balazs', 'mark', 'kristof', 'dominik',
    'viktor', 'karoly', 'pal', 'albert', 'ernest', 'erno', 'gyula', 'jeno', 'lajos', 'elek',
    'aron', 'benedek', 'sandor', 'tibor', 'zsolt', 'csaba', 'norbert', 'levente', 'botond',
    'akos', 'roland', 'szabolcs', 'armin', 'mor', 'moritz', 'szilard', 'marton', 'artur',
    'katalin', 'maria', 'eva', 'anna', 'zsuzsa', 'zsuzsanna', 'eszter', 'krisztina', 'judit',
    'ilona', 'margit', 'agnes', 'klara', 'erzsebet', 'mari', 'julianna', 'magdolna', 'dora',
    'reka', 'zsofia', 'petra', 'noemi', 'nora', 'emese', 'ildiko', 'csilla', 'monika', 'veronika',
    'john', 'paul', 'george', 'james', 'robert', 'william', 'richard', 'charles', 'henry',
    'edward', 'thomas', 'michael', 'joseph', 'louis', 'pierre', 'jean', 'henri', 'claude',
    'francois', 'pablo', 'diego', 'antonio', 'giuseppe', 'leonardo', 'michelangelo', 'johann',
    'wolfgang', 'ludwig', 'franz', 'karl', 'friedrich', 'wilhelm', 'heinrich', 'georg',
    'sergei', 'szergej', 'pavel', 'ivan', 'alexander', 'aleksandr', 'marco', 'giovanni',
    'vincent', 'salvador', 'martin', 'stephen', 'isaac', 'alan', 'niels', 'max', 'werner',
    'nikola', 'marie', 'ada', 'grace', 'barbara', 'elizabeth', 'simone', 'hannah', 'clara',
    'rosa', 'virginia', 'frida', 'alfred', 'ernst', 'edgar', 'walter', 'arthur', 'samuel'
  ]);

  const indexCache = new WeakMap();

  function buildCategoryIndex(cat) {
    if (indexCache.has(cat)) return indexCache.get(cat);

    const exactMap = new Map(); // norm -> { canonical, tier }
    const canonicalTierMap = new Map(); // norm(canonical) -> { canonical, tier }
    const allItems = []; // [{ canonical, norm, tier }]
    const aliasEntries = []; // [{ norm, canonical, tier }]

    for (let t = 1; t <= 7; t++) {
      const raw = (cat.tiers && cat.tiers[t]) || '';
      const parts = raw.split('|').map(s => s.trim()).filter(Boolean);
      for (const canonical of parts) {
        const n = normalizeText(canonical, true);
        if (!n) continue;
        if (!exactMap.has(n)) {
          const entry = { canonical, tier: t };
          exactMap.set(n, entry);
          canonicalTierMap.set(n, entry);
          allItems.push({ canonical, norm: n, tier: t });
        }
        // Also store without article stripping if different
        const nRaw = normalizeText(canonical, false);
        if (nRaw && nRaw !== n && !exactMap.has(nRaw)) {
          exactMap.set(nRaw, { canonical, tier: t });
        }
      }
    }

    // Explicit aliases
    if (cat.aliases) {
      for (const [aliasKey, targetName] of Object.entries(cat.aliases)) {
        const normKey = normalizeText(aliasKey, true);
        const normTarget = normalizeText(targetName, true);
        const found = canonicalTierMap.get(normTarget);
        if (normKey && !exactMap.has(normKey)) {
          const entry = found
            ? { canonical: found.canonical, tier: found.tier }
            : { canonical: targetName, tier: 4 };
          exactMap.set(normKey, entry);
          aliasEntries.push({ norm: normKey, canonical: entry.canonical, tier: entry.tier });
        }
      }
    }

    // Person name support: reversed 2-word names & unambiguous surname extraction
    if (cat.person) {
      const surnameCandidates = new Map(); // token -> Array<{ canonical, tier }>
      for (const item of allItems) {
        const words = item.norm.split(' ').filter(Boolean);
        if (words.length >= 2) {
          // Swapped order for 2-word names ("Sandor Petofi" -> "Petőfi Sándor")
          if (words.length === 2) {
            const swapped = words[1] + ' ' + words[0];
            if (!exactMap.has(swapped)) {
              exactMap.set(swapped, { canonical: item.canonical, tier: item.tier });
            }
          }
          // Surname token candidate:
          // Hungarian order uses first word for hu_* or when trailing token is clearly a given name (e.g. "Bartók Béla", "Karikó Katalin").
          const isHuGroup = cat.group === 'magyarorszag';
          const first = words[0];
          const last = words[words.length - 1];
          let candidate = isHuGroup ? first : last;
          if (!isHuGroup && COMMON_GIVEN_NAMES.has(last) && !COMMON_GIVEN_NAMES.has(first) && !STOP_SURNAMES.has(first)) {
            candidate = first;
          }
          if (candidate.length >= 4 && !STOP_SURNAMES.has(candidate) && !COMMON_GIVEN_NAMES.has(candidate)) {
            if (!surnameCandidates.has(candidate)) surnameCandidates.set(candidate, []);
            surnameCandidates.get(candidate).push({ canonical: item.canonical, tier: item.tier });
          }
        }
      }
      for (const [token, list] of surnameCandidates.entries()) {
        if (list.length === 1 && !exactMap.has(token)) {
          exactMap.set(token, list[0]);
          aliasEntries.push({ norm: token, canonical: list[0].canonical, tier: list[0].tier });
        }
      }
    }

    const built = { exactMap, allItems, aliasEntries };
    indexCache.set(cat, built);
    return built;
  }

  function fuzzyThreshold(len) {
    if (len <= 4) return 0;
    if (len <= 8) return 1;
    if (len <= 13) return 2;
    return 3;
  }

  function checkConstraint(canonical, constraint) {
    if (!constraint) return { ok: true };
    const norm = normalizeText(canonical, true);
    if (constraint.type === 'startsWith') {
      const target = normalizeText(constraint.letter || '', true);
      const expectedChar = target ? target[0] : '';
      if (!norm || !expectedChar || norm[0] !== expectedChar) {
        return {
          ok: false,
          msg: 'A válasznak „' + constraint.letter + '” betűvel kell kezdődnie!'
        };
      }
      return { ok: true };
    }
    if (constraint.type === 'minLength') {
      const min = Number(constraint.min) || 0;
      const compactLen = norm.replace(/\s+/g, '').length;
      if (compactLen < min) {
        return {
          ok: false,
          msg: 'Legalább ' + min + ' betűs választ adj!'
        };
      }
      return { ok: true };
    }
    if (constraint.type === 'exclude') {
      const banned = Array.isArray(constraint.banned) ? constraint.banned : [];
      const isBanned = banned.some(b => normalizeText(b, true) === norm);
      if (isBanned) {
        return {
          ok: false,
          msg: 'A(z) „' + canonical + '” most tiltólistán van — gondolj ritkábbra!'
        };
      }
      return { ok: true };
    }
    return { ok: true };
  }

  function evaluateAnswer(cat, rawInput, customWordsForCat) {
    const trimmed = String(rawInput || '').trim();
    const norm = normalizeText(trimmed, true);
    const normNoStrip = normalizeText(trimmed, false);

    if (!norm || norm.length < 1) {
      return { ok: false, reason: 'empty', suggestion: null, canAddCustom: false };
    }

    const idx = buildCategoryIndex(cat);

    // 1. Exact built-in / alias match
    const exact = idx.exactMap.get(norm) || idx.exactMap.get(normNoStrip);
    if (exact) {
      const cCheck = checkConstraint(exact.canonical, cat.constraint);
      if (!cCheck.ok) {
        return {
          ok: false,
          reason: 'constraint_failed',
          constraintMsg: cCheck.msg,
          canonical: exact.canonical,
          suggestion: null,
          canAddCustom: false
        };
      }
      const sameCase = normalizeText(exact.canonical, false) === normNoStrip;
      return {
        ok: true,
        canonical: exact.canonical,
        tier: exact.tier,
        matchType: 'exact',
        isCustom: false,
        note: sameCase ? null : 'Elfogadva'
      };
    }

    // 2. Check player's local custom dictionary for this category
    if (Array.isArray(customWordsForCat) && customWordsForCat.length > 0) {
      for (const word of customWordsForCat) {
        if (normalizeText(word, true) === norm) {
          const cCheck = checkConstraint(word, cat.constraint);
          if (!cCheck.ok) {
            return {
              ok: false,
              reason: 'constraint_failed',
              constraintMsg: cCheck.msg,
              canonical: word,
              suggestion: null,
              canAddCustom: false
            };
          }
          return {
            ok: true,
            canonical: word,
            tier: 3,
            matchType: 'custom',
            isCustom: true,
            note: 'Saját szótárból elfogadva'
          };
        }
      }
    }

    // 3. Fuzzy Damerau-Levenshtein match against built-in items and aliases
    const maxDist = fuzzyThreshold(norm.length);
    if (maxDist > 0) {
      let best = null;
      const pool = idx.allItems.concat(idx.aliasEntries);
      for (const item of pool) {
        if (Math.abs(item.norm.length - norm.length) > maxDist) continue;
        // Require first-character / transposition anchor for short/medium words
        if (
          norm.length <= 8 &&
          item.norm[0] !== norm[0] &&
          item.norm[1] !== norm[0] &&
          item.norm[0] !== norm[1]
        ) {
          continue;
        }
        const d = damerauLevenshtein(norm, item.norm);
        const maxLen = Math.max(norm.length, item.norm.length);
        if (d <= maxDist && (1 - d / maxLen) >= 0.75) {
          const passesConstraint = checkConstraint(item.canonical, cat.constraint).ok;
          if (
            !best ||
            d < best.dist ||
            (d === best.dist && passesConstraint && !best.passesConstraint) ||
            (d === best.dist && passesConstraint === best.passesConstraint && item.tier < best.tier)
          ) {
            best = { canonical: item.canonical, tier: item.tier, dist: d, passesConstraint };
          }
        }
      }
      if (best) {
        const cCheck = checkConstraint(best.canonical, cat.constraint);
        if (!cCheck.ok) {
          return {
            ok: false,
            reason: 'constraint_failed',
            constraintMsg: cCheck.msg,
            canonical: best.canonical,
            suggestion: null,
            canAddCustom: false
          };
        }
        return {
          ok: true,
          canonical: best.canonical,
          tier: best.tier,
          matchType: 'fuzzy',
          isCustom: false,
          note: 'Elfogadva: ' + best.canonical
        };
      }
    }

    // 4. Strict near-miss suggestion ("Erre gondoltál?") — rejects gibberish & tiny words
    let suggestion = null;
    let bestSuggestScore = 999;
    let bestSuggestTier = 99;
    if (norm.length >= 4) {
      const hasVowel = /[aeiouy]/.test(norm);
      for (const item of idx.allItems) {
        if (item.norm.length < 4) continue;
        if (cat.constraint && !checkConstraint(item.canonical, cat.constraint).ok) continue;

        const minLen = Math.min(norm.length, item.norm.length);
        const maxLen = Math.max(norm.length, item.norm.length);

        const isPrefix =
          item.norm.startsWith(norm) ||
          (norm.startsWith(item.norm) && norm.length - item.norm.length <= 2);
        if (isPrefix && minLen / maxLen >= 0.55) {
          const score = 0.1 + (Math.abs(item.norm.length - norm.length) / maxLen) * 0.2;
          if (
            score < bestSuggestScore - 1e-9 ||
            (Math.abs(score - bestSuggestScore) <= 1e-9 && item.tier < bestSuggestTier)
          ) {
            bestSuggestScore = score;
            bestSuggestTier = item.tier;
            suggestion = item.canonical;
          }
          continue;
        }

        if (Math.abs(item.norm.length - norm.length) > 3) continue;

        let isSkeletonMatch = false;
        if (
          !hasVowel &&
          norm.length >= 6 &&
          norm.length === item.norm.length &&
          norm[0] === item.norm[0] &&
          norm[norm.length - 1] === item.norm[item.norm.length - 1]
        ) {
          let samePos = 0;
          for (let k = 0; k < norm.length; k++) {
            if (norm[k] === item.norm[k]) samePos += 1;
          }
          if (samePos / maxLen >= 0.6) {
            isSkeletonMatch = true;
          }
        }

        if (!hasVowel && !isSkeletonMatch) continue;

        const d = damerauLevenshtein(norm, item.norm);
        const sim = 1 - d / maxLen;
        const firstExactOrTrans =
          norm[0] === item.norm[0] ||
          (norm.length > 1 && item.norm.length > 1 && norm[0] === item.norm[1] && norm[1] === item.norm[0]);
        const firstAnchor =
          firstExactOrTrans ||
          (norm.length >= 6 && (norm[1] === item.norm[0] || norm[0] === item.norm[1]));

        let matched = false;
        if (maxLen <= 5) {
          matched = hasVowel && d === 1 && firstExactOrTrans;
        } else if (maxLen <= 8) {
          matched = (hasVowel && d <= 2 && sim >= 0.67 && firstAnchor) || (isSkeletonMatch && d <= 3);
        } else {
          matched = hasVowel && d <= 3 && sim >= 0.68 && firstAnchor;
        }

        if (matched) {
          const score = d / maxLen;
          if (
            score < bestSuggestScore - 1e-9 ||
            (Math.abs(score - bestSuggestScore) <= 1e-9 && item.tier < bestSuggestTier)
          ) {
            bestSuggestScore = score;
            bestSuggestTier = item.tier;
            suggestion = item.canonical;
          }
        }
      }
    }

    return {
      ok: false,
      reason: 'not_found',
      suggestion,
      canAddCustom: trimmed.length >= 2 && /[a-zA-Z\u00C0-\u024F]/.test(trimmed)
    };
  }

  function hashString(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      let t = (a += 0x6d2b79f5);
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function seededShuffle(arr, rng) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function computeRarityPercent(categoryId, canonical, tier) {
    if (tier === 0) return 0;
    const tInfo = TIERS[tier] || TIERS[4];
    const [minP, maxP] = tInfo.range;
    const h = hashString(categoryId + '::' + normalizeText(canonical, true));
    const ratio = (h % 1000) / 1000;
    const val = minP + ratio * (maxP - minP);
    return Number(val.toFixed(1));
  }

  function getSpeedInfo(activeElapsedSec) {
    const t = Math.max(0, Number(activeElapsedSec) || 0);
    if (t <= 5.0) {
      return { mult: 1.3, label: 'Villámgyors', icon: 'bolt', short: '×1,3' };
    }
    if (t <= 12.0) {
      return { mult: 1.15, label: 'Gyors', icon: 'wind', short: '×1,15' };
    }
    if (t <= 20.0) {
      return { mult: 1.0, label: 'Normál', icon: 'clock', short: '×1,0' };
    }
    return { mult: 0.9, label: 'Lassú', icon: 'snail', short: '×0,9' };
  }

  function formatHuDecimal(num) {
    return String(num).replace('.', ',');
  }

  function formatHuDate(date) {
    const d = date instanceof Date ? date : new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}. ${m}. ${day}.`;
  }

  function getDateFromDayNumber(dayNum) {
    const ms = EPOCH_UTC + (Math.max(1, dayNum) - 1) * 86400000;
    const utc = new Date(ms);
    return new Date(utc.getUTCFullYear(), utc.getUTCMonth(), utc.getUTCDate());
  }

  function getDayNumber(date) {
    const d = date instanceof Date ? date : new Date();
    const localMidnightUtc = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
    const diff = Math.floor((localMidnightUtc - EPOCH_UTC) / 86400000) + 1;
    return Math.max(1, diff);
  }

  function getCategoriesByGroup() {
    const cats = root.MEDDIG_CATEGORIES || [];
    const byGroup = {
      magyarorszag: [],
      altalanos: [],
      jatekos: [],
      kviz: []
    };
    for (const c of cats) {
      if (byGroup[c.group]) byGroup[c.group].push(c);
    }
    return byGroup;
  }

  const HARD_CATEGORY_IDS = new Set([
    'hu_varmegye', 'hu_szinesz', 'hu_tortenelem', 'hu_iro', 'hu_talalmany', 'hu_bor', 'hu_var_hegy',
    'hu_kiraly_hadvezer', 'hu_muemlek', 'hu_irodalmi_mu', 'hu_hataron_tul',
    'alt_del_amerika', 'alt_eu_hegy_sziget', 'alt_olasz_varos', 'alt_afrika_azsia', 'alt_hangszer', 'alt_fa_virag',
    'alt_eu_folyo', 'alt_vilag_varos', 'alt_tenger_szoros', 'alt_vilagorokseg',
    'jat_vilag_zenekar', 'jat_nemzeti_park', 'jat_tarsas', 'jat_fuszer',
    'jat_oscar_film', 'jat_sorozat', 'jat_vilagirodalom', 'jat_fociklub',
    'kviz_csata', 'kviz_muveszet', 'kviz_kemia', 'kviz_egitest', 'kviz_istenseg', 'kviz_festo',
    'kviz_zeneszerzo', 'kviz_tudos', 'kviz_nobel', 'kviz_nyelv', 'kviz_penznem', 'kviz_asvany',
    'kviz_birodalom', 'kviz_urkutatas', 'kviz_felfedezo', 'kviz_filozofus'
  ]);

  let externalDailyData = null;

  function registerExternalDailyData(data) {
    if (data && typeof data === 'object') {
      externalDailyData = data;
    } else {
      externalDailyData = null;
    }
    return externalDailyData;
  }

  function getExternalDailyData() {
    return externalDailyData;
  }

  function appendExternalEntries(byTier, seen, source, defaultTier) {
    if (!source) return 0;
    let added = 0;

    function tryAdd(rawWord, tierNum) {
      if (added >= 120 || typeof rawWord !== 'string') return;
      const clean = rawWord.replace(/\|/g, ' ').trim();
      if (!clean || clean.length < 2) return;
      const norm = normalizeText(clean, true);
      if (!norm || seen.has(norm)) return;
      if (norm.includes('egyertelmusito') || norm.endsWith(' listaja') || norm.endsWith(' listai')) return;
      seen.add(norm);
      const t = tierNum >= 1 && tierNum <= 7 ? Math.floor(tierNum) : (defaultTier || 5);
      byTier[t].push(clean);
      added += 1;
    }

    if (Array.isArray(source)) {
      for (const item of source) {
        if (typeof item === 'string') {
          tryAdd(item, defaultTier);
        } else if (item && typeof item === 'object' && typeof item.title === 'string') {
          tryAdd(item.title, Number(item.tier) || defaultTier);
        }
        if (added >= 120) break;
      }
    } else if (typeof source === 'object') {
      for (let t = 1; t <= 7; t++) {
        const list = source[String(t)] || source[t];
        if (!Array.isArray(list)) continue;
        for (const w of list) {
          tryAdd(w, t);
          if (added >= 120) break;
        }
        if (added >= 120) break;
      }
    }

    return added;
  }

  function mergeExternalWordsIntoCategory(cat, poolSource, dayBonusSource, externalNote) {
    const hasPool = Boolean(
      (Array.isArray(poolSource) && poolSource.length > 0) ||
      (poolSource && typeof poolSource === 'object' && !Array.isArray(poolSource) && Object.keys(poolSource).length > 0)
    );
    const hasBonus = Boolean(
      (Array.isArray(dayBonusSource) && dayBonusSource.length > 0) ||
      (dayBonusSource && typeof dayBonusSource === 'object' && !Array.isArray(dayBonusSource) && Object.keys(dayBonusSource).length > 0)
    );
    if (!hasPool && !hasBonus && !externalNote) return cat;

    const cloned = {
      ...cat,
      tiers: { ...(cat.tiers || {}) }
    };
    if (externalNote) {
      cloned.externalNote = String(externalNote);
    }

    if (hasPool || hasBonus) {
      const idx = buildCategoryIndex(cat);
      const seen = new Set(idx.allItems.map(it => it.norm));
      const byTier = { 1: [], 2: [], 3: [], 4: [], 5: [], 6: [], 7: [] };
      appendExternalEntries(byTier, seen, poolSource, 6);
      appendExternalEntries(byTier, seen, dayBonusSource, 5);

      for (let t = 1; t <= 7; t++) {
        if (byTier[t].length > 0) {
          const existing = cloned.tiers[t] ? cloned.tiers[t] + '|' : '';
          cloned.tiers[t] = existing + byTier[t].join('|');
        }
      }
    }
    return cloned;
  }

  function applyHardConstraint(cat, rng) {
    const rand = typeof rng === 'function' ? rng : Math.random;
    const idx = buildCategoryIndex(cat);
    const allItems = idx.allItems;

    const gemItems = allItems.filter(it => it.tier === 7 || it.tier === 6);
    const fallbackGemItems = gemItems.length > 0 ? gemItems : allItems;

    const options = [];

    // Option A ('startsWith'): letters with >= 8 distinct valid items (and at least 1 gem candidate)
    const byLetter = new Map();
    for (const it of allItems) {
      if (!it.norm) continue;
      const ch = it.norm[0];
      if (ch < 'a' || ch > 'z') continue;
      const upper = ch.toUpperCase();
      if (!byLetter.has(upper)) byLetter.set(upper, { count: 0, hasGem: false });
      const rec = byLetter.get(upper);
      rec.count += 1;
      if (it.tier === 7 || it.tier === 6) rec.hasGem = true;
    }
    const validLetters = [];
    for (const [letter, rec] of byLetter.entries()) {
      if (rec.count >= 8 && (rec.hasGem || gemItems.length === 0)) {
        validLetters.push(letter);
      }
    }
    validLetters.sort();
    if (validLetters.length > 0) {
      options.push(() => {
        const letter = validLetters[Math.floor(rand() * validLetters.length)];
        return {
          type: 'startsWith',
          letter,
          label: 'Nehezítés: „' + letter + '” betűvel kezdődjön!'
        };
      });
    }

    // Option B ('minLength'): >= 10 items with >= 9 letters (min=10 if >= 12 items with >= 10 letters)
    const lenOf = it => it.norm.replace(/\s+/g, '').length;
    const ge9 = allItems.filter(it => lenOf(it) >= 9);
    const ge10 = allItems.filter(it => lenOf(it) >= 10);
    const hasGem9 = fallbackGemItems.some(it => lenOf(it) >= 9);
    const hasGem10 = fallbackGemItems.some(it => lenOf(it) >= 10);
    if ((ge10.length >= 12 && hasGem10) || (ge9.length >= 10 && hasGem9)) {
      options.push(() => {
        const min = (ge10.length >= 12 && hasGem10) ? 10 : 9;
        return {
          type: 'minLength',
          min,
          label: 'Nehezítés: Legalább ' + min + ' betűs legyen!'
        };
      });
    }

    // Option C ('exclude'): up to 3-4 Tier 1 items
    const t1Raw = ((cat.tiers && cat.tiers[1]) || '').split('|').map(s => s.trim()).filter(Boolean);
    const t1Seen = new Set();
    const t1Unique = [];
    for (const item of t1Raw) {
      const n = normalizeText(item, true);
      if (n && !t1Seen.has(n)) {
        t1Seen.add(n);
        t1Unique.push(item);
      }
    }
    if (t1Unique.length > 0) {
      options.push(() => {
        const take = t1Unique.length >= 5 ? 4 : Math.min(3, t1Unique.length);
        const banned = seededShuffle(t1Unique, rand).slice(0, take);
        return {
          type: 'exclude',
          banned,
          label: 'Tiltólista: ' + banned.join(', ') + ' most nem játszik!'
        };
      });
    }

    if (options.length === 0) {
      return { ...cat };
    }

    const buildConstraint = options[Math.floor(rand() * options.length)];
    const constraint = buildConstraint();
    return {
      ...cat,
      hard: true,
      constraint
    };
  }

  function pickGemForCategory(cat, seedInt) {
    let t7 = ((cat.tiers && cat.tiers[7]) || '').split('|').map(s => s.trim()).filter(Boolean);
    let t6 = ((cat.tiers && cat.tiers[6]) || '').split('|').map(s => s.trim()).filter(Boolean);
    if (cat.constraint) {
      t7 = t7.filter(item => checkConstraint(item, cat.constraint).ok);
      t6 = t6.filter(item => checkConstraint(item, cat.constraint).ok);
    }
    const pool = t7.length > 0 ? t7 : t6;
    if (pool.length === 0) {
      for (let t = 5; t >= 1; t--) {
        const fallbackPool = ((cat.tiers && cat.tiers[t]) || '')
          .split('|')
          .map(s => s.trim())
          .filter(Boolean)
          .filter(item => !cat.constraint || checkConstraint(item, cat.constraint).ok);
        if (fallbackPool.length > 0) {
          const rng = mulberry32(hashString(cat.id + ':' + seedInt));
          return {
            prompt: cat.prompt,
            answer: fallbackPool[Math.floor(rng() * fallbackPool.length)],
            tier: t
          };
        }
      }
      return null;
    }
    const rng = mulberry32(hashString(cat.id + ':' + seedInt));
    const chosen = pool[Math.floor(rng() * pool.length)];
    return {
      prompt: cat.prompt,
      answer: chosen,
      tier: t7.length > 0 ? 7 : 6
    };
  }

  function enforceBasicCap(picked, byGroup, rng, maxBasic = 1) {
    const basicIndices = [];
    for (let i = 0; i < picked.length; i++) {
      if (picked[i] && picked[i].basic) basicIndices.push(i);
    }
    if (basicIndices.length <= maxBasic) return picked;

    const shuffledBasicIdx = seededShuffle(basicIndices, rng);
    const keepIdxSet = new Set(shuffledBasicIdx.slice(0, maxBasic));
    const usedIds = new Set(picked.map(c => c.id));
    const result = picked.slice();

    for (const idx of shuffledBasicIdx) {
      if (keepIdxSet.has(idx)) continue;
      const gKey = result[idx].group;
      const groupPool = seededShuffle((byGroup[gKey] || []).filter(c => !c.basic && !usedIds.has(c.id)), rng);
      if (groupPool.length > 0) {
        const replacement = groupPool[0];
        usedIds.delete(result[idx].id);
        usedIds.add(replacement.id);
        result[idx] = replacement;
      }
    }
    return result;
  }

  function injectDynamicWikiTopics(picked, dynamicTopics, desiredCount, preferredTopicIds, rng) {
    if (!Array.isArray(dynamicTopics) || dynamicTopics.length === 0 || desiredCount <= 0) {
      return picked;
    }

    const byId = new Map();
    for (const t of dynamicTopics) {
      if (t && t.id && t.group && t.tiers) byId.set(t.id, t);
    }

    const selected = [];
    const usedTopicIds = new Set();
    const usedGroups = new Set();

    if (Array.isArray(preferredTopicIds)) {
      for (const tid of preferredTopicIds) {
        const topic = byId.get(tid);
        if (topic && !usedTopicIds.has(topic.id)) {
          selected.push(topic);
          usedTopicIds.add(topic.id);
          usedGroups.add(topic.group);
          if (selected.length >= desiredCount) break;
        }
      }
    }

    if (selected.length < desiredCount) {
      const shuffled = seededShuffle(dynamicTopics, rng);
      for (const topic of shuffled) {
        if (!topic || !topic.id || usedTopicIds.has(topic.id) || usedGroups.has(topic.group)) continue;
        selected.push(topic);
        usedTopicIds.add(topic.id);
        usedGroups.add(topic.group);
        if (selected.length >= desiredCount) break;
      }
    }

    if (selected.length === 0) return picked;

    const result = picked.slice();
    for (const rawTopic of selected) {
      const topic = { ...rawTopic, isWikiTopic: true, basic: false, harder: true };
      let replaceIdx = result.findIndex(c => c.group === topic.group && !c.isWikiTopic && c.basic);
      if (replaceIdx === -1) {
        // Prefer replacing the second slot in that group that isn't already a wiki topic
        for (let i = result.length - 1; i >= 0; i--) {
          if (result[i].group === topic.group && !result[i].isWikiTopic) {
            replaceIdx = i;
            break;
          }
        }
      }
      if (replaceIdx !== -1) {
        result[replaceIdx] = topic;
      }
    }

    return result;
  }

  function selectConstraintIndices(ordered, count, rng) {
    const baseIndices = [];
    const wikiIndices = [];
    for (let i = 0; i < ordered.length; i++) {
      if (ordered[i] && ordered[i].isWikiTopic) wikiIndices.push(i);
      else baseIndices.push(i);
    }
    const chosen = seededShuffle(baseIndices, rng).slice(0, count);
    if (chosen.length < count) {
      const needed = count - chosen.length;
      chosen.push(...seededShuffle(wikiIndices, rng).slice(0, needed));
    }
    return new Set(chosen);
  }

  function getDailyPuzzle(dayNum) {
    const byGroup = getCategoriesByGroup();
    const d = Math.max(1, Math.floor(dayNum));
    const groupSize = (byGroup.magyarorszag && byGroup.magyarorszag.length) || 20;
    const slotsPerCycle = Math.max(1, Math.floor(groupSize / 2));
    const cycle = Math.floor((d - 1) / slotsPerCycle);
    const slot = (d - 1) % slotsPerCycle;

    let picked = [];
    const groupOrder = ['magyarorszag', 'altalanos', 'jatekos', 'kviz'];
    groupOrder.forEach((gKey, gIdx) => {
      const list = byGroup[gKey];
      const rng = mulberry32(hashString(`cycle:${cycle}:group:${gKey}:v3`) ^ (gIdx * 2654435761));
      const shuffled = seededShuffle(list, rng);
      const start = (slot * 2) % shuffled.length;
      picked.push(shuffled[start], shuffled[(start + 1) % shuffled.length]);
    });

    const dayRng = mulberry32(hashString(`dayorder:${d}:meddigteso:v3`));
    picked = enforceBasicCap(picked, byGroup, dayRng, 1);

    const dayExt = externalDailyData && externalDailyData.days
      ? externalDailyData.days[String(d)] || null
      : null;

    if (externalDailyData && Array.isArray(externalDailyData.dynamicTopics) && externalDailyData.dynamicTopics.length > 0) {
      const desiredTopics = (d % 2 === 0) ? 3 : 2;
      const prefIds = dayExt && Array.isArray(dayExt.dynamicTopicIds) ? dayExt.dynamicTopicIds : null;
      const wikiRng = mulberry32(hashString(`wikitopics:${d}:v3`));
      picked = injectDynamicWikiTopics(picked, externalDailyData.dynamicTopics, desiredTopics, prefIds, wikiRng);
    }

    const ordered = seededShuffle(picked, dayRng);

    const hardRng = mulberry32(hashString(`hard:${d}:meddigteso`));
    const hardIndices = selectConstraintIndices(ordered, 3, hardRng);

    const constrainedCats = ordered.map((cat, idx) => {
      if (hardIndices.has(idx)) {
        return applyHardConstraint(cat, mulberry32(hashString(`hard:${d}:cat:${cat.id}`)));
      }
      return cat;
    });

    const gems = constrainedCats.map(cat => pickGemForCategory(cat, d));

    const finalCategories = constrainedCats.map((cat) => {
      if (!externalDailyData) return cat;
      const poolSource = externalDailyData.wikiPools && externalDailyData.wikiPools[cat.id];
      const dayBonus = dayExt && dayExt.bonusWords && dayExt.bonusWords[cat.id];
      const note = dayExt && dayExt.promptNotes && dayExt.promptNotes[cat.id];
      return mergeExternalWordsIntoCategory(cat, poolSource, dayBonus, note);
    });

    return {
      dayNum: d,
      dateLabel: formatHuDate(getDateFromDayNumber(d)),
      categories: finalCategories,
      gems,
      featuredNote: (dayExt && (dayExt.featuredNote || dayExt.bonusNote || dayExt.note || dayExt.featuredTheme || dayExt.theme)) ||
        (externalDailyData && (externalDailyData.featuredNote || externalDailyData.bonusNote)) ||
        null,
      externalData: dayExt
    };
  }

  function getPracticePuzzle(difficulty = 'normal') {
    const diff = difficulty === 'hard' ? 'hard' : 'normal';
    const byGroup = getCategoriesByGroup();
    let picked = [];
    const rng = mulberry32((Date.now() ^ Math.floor(Math.random() * 1e9)) >>> 0);

    for (const gKey of ['magyarorszag', 'altalanos', 'jatekos', 'kviz']) {
      const list = byGroup[gKey];
      if (diff === 'hard') {
        const harderList = list.filter(c => !c.basic && (c.harder || HARD_CATEGORY_IDS.has(c.id)));
        const otherNonBasic = list.filter(c => !c.basic && !c.harder && !HARD_CATEGORY_IDS.has(c.id));
        const basicList = list.filter(c => c.basic);
        const weightedHard = [];
        for (const c of harderList) {
          weightedHard.push(c);
          if (c.harder) weightedHard.push(c);
        }
        const pool = seededShuffle(weightedHard, rng)
          .concat(seededShuffle(otherNonBasic, rng))
          .concat(seededShuffle(basicList, rng));
        const chosenForGroup = [];
        const seenGroupIds = new Set();
        for (const c of pool) {
          if (!seenGroupIds.has(c.id)) {
            seenGroupIds.add(c.id);
            chosenForGroup.push(c);
            if (chosenForGroup.length === 2) break;
          }
        }
        picked.push(...chosenForGroup);
      } else {
        const shuffled = seededShuffle(list, rng);
        picked.push(shuffled[0], shuffled[1]);
      }
    }

    if (diff === 'normal') {
      picked = enforceBasicCap(picked, byGroup, rng, 1);
    }

    if (externalDailyData && Array.isArray(externalDailyData.dynamicTopics) && externalDailyData.dynamicTopics.length > 0) {
      const desiredTopics = rng() < 0.5 ? 1 : 2;
      picked = injectDynamicWikiTopics(picked, externalDailyData.dynamicTopics, desiredTopics, null, rng);
    }

    const ordered = seededShuffle(picked, rng);
    const constraintCount = diff === 'hard' ? 5 : 2;
    const hardIndices = selectConstraintIndices(ordered, constraintCount, rng);

    const constrainedCats = ordered.map((cat, idx) => {
      if (hardIndices.has(idx)) {
        return applyHardConstraint(cat, rng);
      }
      return cat;
    });

    const seed = Math.floor(rng() * 100000);
    const gems = constrainedCats.map(cat => pickGemForCategory(cat, seed));

    const finalCategories = constrainedCats.map((cat) => {
      if (!externalDailyData || !externalDailyData.wikiPools) return cat;
      return mergeExternalWordsIntoCategory(cat, externalDailyData.wikiPools[cat.id], null, null);
    });

    return {
      dayNum: null,
      difficulty: diff,
      dateLabel: diff === 'hard' ? 'Nehéz gyakorló menet' : 'Gyakorló menet',
      categories: finalCategories,
      gems
    };
  }

  // Persistence Keys
  const KEYS = {
    CUSTOM_DICT: 'meddig_custom_dict_v1',
    STATS: 'meddig_stats_v1',
    DAILY_HISTORY: 'meddig_daily_history_v1',
    THEME: 'meddig_theme_v1',
    MUTED: 'meddig_muted_v1',
    WIKI_ENABLED: 'meddig_wiki_enabled_v1'
  };

  function getCustomDict() {
    const d = SafeStorage.getJSON(KEYS.CUSTOM_DICT, {});
    return d && typeof d === 'object' ? d : {};
  }

  function getCustomWordsForCategory(categoryId) {
    const dict = getCustomDict();
    const list = dict[categoryId];
    return Array.isArray(list) ? list : [];
  }

  function getTotalCustomWordCount() {
    const dict = getCustomDict();
    let total = 0;
    for (const list of Object.values(dict)) {
      if (Array.isArray(list)) total += list.length;
    }
    return total;
  }

  function addCustomWord(categoryId, rawWord) {
    const word = String(rawWord || '').trim();
    if (word.length < 2) return false;
    const dict = getCustomDict();
    const list = Array.isArray(dict[categoryId]) ? dict[categoryId].slice() : [];
    const norm = normalizeText(word, true);
    if (!norm) return false;
    if (!list.some(w => normalizeText(w, true) === norm)) {
      list.push(word);
      dict[categoryId] = list;
      SafeStorage.setJSON(KEYS.CUSTOM_DICT, dict);
      return true;
    }
    return false;
  }

  function removeCustomWord(categoryId, word) {
    const dict = getCustomDict();
    if (!Array.isArray(dict[categoryId])) return;
    const norm = normalizeText(word, true);
    dict[categoryId] = dict[categoryId].filter(w => normalizeText(w, true) !== norm);
    if (dict[categoryId].length === 0) delete dict[categoryId];
    SafeStorage.setJSON(KEYS.CUSTOM_DICT, dict);
  }

  function clearCustomDict() {
    SafeStorage.removeItem(KEYS.CUSTOM_DICT);
  }

  function getDefaultStats() {
    return {
      played: 0,
      sopronCount: 0,
      totalKmSum: 0,
      bestKm: 0,
      bestDay: null,
      currentStreak: 0,
      bestStreak: 0,
      lastDailyDay: null,
      tierCounts: { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0 }
    };
  }

  function getStats() {
    const raw = SafeStorage.getJSON(KEYS.STATS, null);
    const def = getDefaultStats();
    if (!raw || typeof raw !== 'object') return def;
    return {
      ...def,
      ...raw,
      tierCounts: { ...def.tierCounts, ...(raw.tierCounts || {}) }
    };
  }

  function getDailyHistory() {
    const h = SafeStorage.getJSON(KEYS.DAILY_HISTORY, {});
    return h && typeof h === 'object' ? h : {};
  }

  function getDailyResult(dayNum) {
    const h = getDailyHistory();
    return h[String(dayNum)] || null;
  }

  function recordDailyResult(dayNum, totalKm, rounds, stopName, isLiveToday) {
    const history = getDailyHistory();
    const key = String(dayNum);
    const alreadyPlayed = Boolean(history[key]);

    if (!alreadyPlayed) {
      history[key] = {
        dayNum,
        totalKm,
        stopName,
        rounds: rounds.map(r => ({
          catId: r.catId,
          prompt: r.prompt,
          answer: r.answer,
          userInput: r.userInput,
          tier: r.tier,
          km: r.km,
          baseKm: r.baseKm,
          mult: r.mult,
          rarity: r.rarity,
          isCustom: Boolean(r.isCustom),
          isWiki: Boolean(r.isWiki),
          isWikiTopic: Boolean(r.isWikiTopic),
          wikiLang: r.wikiLang || null,
          wikiViews: typeof r.wikiViews === 'number' ? r.wikiViews : null,
          wikiUrl: r.wikiUrl || null,
          wikiExtract: r.wikiExtract || null,
          hard: Boolean(r.hard),
          constraintLabel: r.constraintLabel || null
        })),
        savedAt: Date.now()
      };
      SafeStorage.setJSON(KEYS.DAILY_HISTORY, history);

      // Update stats only on first completion of that day
      const stats = getStats();
      stats.played += 1;
      stats.totalKmSum += totalKm;
      if (totalKm >= 1200) stats.sopronCount += 1;
      if (totalKm >= stats.bestKm) {
        stats.bestKm = totalKm;
        stats.bestDay = dayNum;
      }
      if (isLiveToday) {
        if (stats.lastDailyDay === dayNum - 1) {
          stats.currentStreak += 1;
        } else if (stats.lastDailyDay !== dayNum) {
          stats.currentStreak = 1;
        }
        stats.lastDailyDay = dayNum;
        if (stats.currentStreak > stats.bestStreak) {
          stats.bestStreak = stats.currentStreak;
        }
      }
      for (const r of rounds) {
        const t = r.tier || 0;
        stats.tierCounts[t] = (stats.tierCounts[t] || 0) + 1;
      }
      SafeStorage.setJSON(KEYS.STATS, stats);
    }

    return history[key];
  }

  function generateShareText(modeLabel, totalKm, stopName, rounds) {
    const header = `Meddig, tesó? ${modeLabel} · ${totalKm} km (${stopName})`;
    const marks = rounds.map(r => (r.tier > 0 ? String(r.tier) : '-')).join(' ');
    const maxKm = 1200;
    const filledBlocks = Math.max(0, Math.min(10, Math.round((totalKm / maxKm) * 10)));
    const bar = '[' + '#'.repeat(filledBlocks) + '.'.repeat(10 - filledBlocks) + ']';
    return `${header}\nSzintek: ${marks}\nZáhony ${bar} Sopron (${totalKm}/1200 km)`;
  }

  root.MeddigEngine = {
    GROUPS,
    TIERS,
    KEYS,
    SafeStorage,
    normalizeText,
    levenshtein,
    damerauLevenshtein,
    buildCategoryIndex,
    checkConstraint,
    applyHardConstraint,
    evaluateAnswer,
    computeRarityPercent,
    getSpeedInfo,
    formatHuDecimal,
    formatHuDate,
    getDateFromDayNumber,
    getDayNumber,
    getCategoriesByGroup,
    getDailyPuzzle,
    getPracticePuzzle,
    registerExternalDailyData,
    getExternalDailyData,
    getCustomDict,
    getCustomWordsForCategory,
    getTotalCustomWordCount,
    addCustomWord,
    removeCustomWord,
    clearCustomDict,
    getStats,
    getDailyHistory,
    getDailyResult,
    recordDailyResult,
    generateShareText
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);
