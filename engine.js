(function (root) {
  const shared = root.MeddigShared;
  if (!shared) {
    throw new Error('MeddigShared (rarity-shared.js) must be loaded before engine.js');
  }
  const {
    HISTORY_MIN_SUBMISSIONS,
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
  } = shared;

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
      alts: ['Dugó az M0-son', 'Felsővezeték-szakadás', 'Terelés az M7-esen'],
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
      name: 'Városi bringa',
      icon: '2',
      emoji: '2',
      color: '#65a30d',
      range: [15.0, 27.9]
    },
    3: {
      tier: 3,
      km: 54,
      name: 'Személyvonat',
      icon: '3',
      emoji: '3',
      color: '#005ca9',
      range: [8.0, 14.9]
    },
    4: {
      tier: 4,
      km: 84,
      name: 'Távolsági busz',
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
      name: 'Fapados repülő',
      icon: '6',
      emoji: '6',
      color: '#c6007e',
      range: [0.7, 1.7]
    },
    7: {
      tier: 7,
      km: 220,
      name: 'VIP magánjet',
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

  const ROMAN_TO_ARABIC = {
    i: '1', ii: '2', iii: '3', iv: '4', v: '5',
    vi: '6', vii: '7', viii: '8', ix: '9', x: '10',
    xi: '11', xii: '12', xiii: '13', xiv: '14', xv: '15',
    xvi: '16', xvii: '17', xviii: '18', xix: '19', xx: '20'
  };

  function normalizeNumerals(normStr) {
    if (!normStr) return '';
    const words = String(normStr).split(' ').filter(Boolean);
    if (words.length < 2) return normStr;
    let changed = false;
    const mapped = words.map((w, idx) => {
      if ((idx === 0 || idx === words.length - 1) && Object.prototype.hasOwnProperty.call(ROMAN_TO_ARABIC, w)) {
        changed = true;
        return ROMAN_TO_ARABIC[w];
      }
      return w;
    });
    return changed ? mapped.join(' ') : normStr;
  }

  function stripLeadingRegnal(normStr) {
    if (!normStr) return '';
    const words = String(normStr).split(' ').filter(Boolean);
    if (words.length < 2) return '';
    const first = words[0];
    if (Object.prototype.hasOwnProperty.call(ROMAN_TO_ARABIC, first) || /^(?:[1-9]|1[0-9]|20)$/.test(first)) {
      return words.slice(1).join(' ');
    }
    return '';
  }

  const GEO_MULTI_SUFFIXES = ['nemzeti park'];
  const GEO_WORD_SUFFIXES = [
    'varmegye', 'megye', 'varosa', 'varos', 'kozseg', 'telepules',
    'folyo', 'patak', 'hegyseg', 'hegycsucs', 'szigetek', 'sziget',
    'tava', 'to', 'borvidek', 'vara', 'var', 'kastely', 'apatsag',
    'szoros', 'tenger', 'ocean', 'obol'
  ];
  const GEO_COMPOUND_SUFFIXES = [
    'varmegye', 'megye', 'varosa', 'varos', 'kozseg', 'folyo',
    'patak', 'hegyseg', 'szigetek', 'sziget', 'borvidek', 'kastely', 'apatsag'
  ];
  const CULTURE_WORD_SUFFIXES = [
    'kiraly', 'fejedelem', 'herceg', 'csaszar', 'csataja', 'csata',
    'ostroma', 'ostrom', 'diadal', 'utkozet', 'egyuttes', 'zenekar',
    'band', 'fc', 'sc', 'tc', 'se', 'ac', 'fk', 'cf', 'afc', 'sk', 'vsc'
  ];

  function stripCategorySuffixes(normStr, cat) {
    if (!normStr) return [];
    const out = [];
    const seen = new Set([normStr]);
    function pushCandidate(s) {
      const clean = String(s || '').trim();
      if (clean.length >= 2 && !seen.has(clean)) {
        seen.add(clean);
        out.push(clean);
      }
    }

    const words = normStr.split(' ').filter(Boolean);

    // 1. Multi-word suffixes (e.g. "aggteleki nemzeti park" -> "aggteleki")
    for (const ms of GEO_MULTI_SUFFIXES) {
      if (normStr.endsWith(' ' + ms)) {
        const stem = normStr.slice(0, -(ms.length + 1)).trim();
        if (stem.length >= 3) pushCandidate(stem);
      }
    }

    // 2. Trailing word suffixes (geography & history/culture/sport)
    if (words.length >= 2) {
      const last = words[words.length - 1];
      const rest = words.slice(0, -1).join(' ');
      if (rest.length >= 3 && (GEO_WORD_SUFFIXES.includes(last) || CULTURE_WORD_SUFFIXES.includes(last))) {
        pushCandidate(rest);
        // Also try stripping regnal numeral from remaining person/monarch stem
        const noRegnal = stripLeadingRegnal(rest);
        if (noRegnal && noRegnal.length >= 3) pushCandidate(noRegnal);
      }
      // Leading regnal numeral strip ("2 rakoczi ferenc" -> "rakoczi ferenc")
      const noReg = stripLeadingRegnal(normStr);
      if (noReg && noReg.length >= 3) pushCandidate(noReg);
    }

    // 3. Compound attached geography suffixes ("pestvarmegye" -> "pest", "dunafolyo" -> "duna")
    const lastWord = words[words.length - 1];
    const prefix = words.length > 1 ? words.slice(0, -1).join(' ') + ' ' : '';
    for (const cs of GEO_COMPOUND_SUFFIXES) {
      if (lastWord.length > cs.length + 2 && lastWord.endsWith(cs)) {
        const stem = (prefix + lastWord.slice(0, -cs.length)).trim();
        if (stem.length >= 3) pushCandidate(stem);
      }
    }
    if (lastWord.length >= 6 && lastWord.endsWith('to')) {
      const stem = (prefix + lastWord.slice(0, -2)).trim();
      if (stem.length >= 4) pushCandidate(stem);
    }

    // 4. Careful Hungarian plural de-inflection for non-person categories
    if (!cat || !cat.person) {
      const pluralEndings = ['ok', 'ek', 'ak', 'k'];
      for (const end of pluralEndings) {
        if (lastWord.length >= end.length + 3 && lastWord.endsWith(end)) {
          const stemWord = lastWord.slice(0, -end.length);
          const candidate = (prefix + stemWord).trim();
          if (candidate.length >= 3) pushCandidate(candidate);
        }
      }
    }

    return out;
  }

  const HU_CASE_ENDINGS = [
    'ban', 'ben', 'val', 'vel', 'bol', 'nak', 'nek', 'rol', 'tol',
    'nal', 'nel', 'hoz', 'hez', 'ra', 're', 'ba', 'be', 'on', 'en',
    'ot', 'et', 'at', 't'
  ];
  const HU_VOWEL_CHARS = new Set(['a', 'e', 'i', 'o', 'u']);

  // Safe Hungarian morphological inflection stripping (EXACT stem lookup only, never fuzzy)
  function stripHungarianInflections(normStr, cat) {
    if (!normStr) return [];
    const words = String(normStr).split(' ').filter(Boolean);
    if (words.length === 0) return [];
    const lastWord = words[words.length - 1];
    const prefix = words.length > 1 ? words.slice(0, -1).join(' ') + ' ' : '';
    const minStem = (cat && cat.closedSet) ? 4 : 3;
    const isPerson = Boolean(cat && cat.person);
    const isClosed = Boolean(cat && cat.closedSet);
    const out = [];
    const seen = new Set([normStr]);

    function push(wordStem) {
      if (!wordStem || wordStem.length < minStem) return;
      const cand = (prefix + wordStem).trim();
      if (cand.length >= minStem && !seen.has(cand)) {
        seen.add(cand);
        out.push(cand);
      }
    }

    // 1. Standard case/noun endings (longest first)
    for (const end of HU_CASE_ENDINGS) {
      if (lastWord.length >= end.length + minStem && lastWord.endsWith(end)) {
        push(lastWord.slice(0, -end.length));
      }
    }

    // 2. Assimilated -val/-vel ending (e.g. "balatonnal" -> "balaton", "tiszaval" already handled above)
    if (lastWord.length >= minStem + 3 && (lastWord.endsWith('al') || lastWord.endsWith('el'))) {
      const before = lastWord.slice(0, -2);
      const len = before.length;
      if (len >= minStem + 1 && before[len - 1] === before[len - 2] && !HU_VOWEL_CHARS.has(before[len - 1])) {
        push(before.slice(0, -1));
      }
    }

    // 3. Adjectival -i suffix (only for non-closed, non-person categories)
    if (!isClosed && !isPerson && lastWord.length >= 4 && lastWord.endsWith('i')) {
      const stem = lastWord.slice(0, -1);
      push(stem);
      // Fleeting-vowel restoration (e.g. "egri" -> "egr" -> "eger")
      if (stem.length >= 3) {
        const c1 = stem[stem.length - 2];
        const c2 = stem[stem.length - 1];
        if (!HU_VOWEL_CHARS.has(c1) && !HU_VOWEL_CHARS.has(c2)) {
          const head = stem.slice(0, -1);
          push(head + 'e' + c2);
          push(head + 'o' + c2);
          push(head + 'a' + c2);
        }
      }
    }

    return out;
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

  const RUNTIME_CATEGORY_SUPPLEMENTS = {
    wiki_reneszansz_muvesz: {
      tiers: {
        1: 'Johann Sebastian Bach|Wolfgang Amadeus Mozart',
        2: 'Antonio Vivaldi|Georg Friedrich Händel',
        3: 'Claudio Monteverdi|Henry Purcell',
        4: 'Giovanni Pierluigi da Palestrina|Georg Philipp Telemann|Domenico Scarlatti',
        5: 'Arcangelo Corelli|Christoph Willibald Gluck|Jean-Baptiste Lully',
        6: 'Orlando di Lasso|Jean-Philippe Rameau|Tomaso Albinoni',
        7: 'Josquin des Prez|Heinrich Schütz|Dietrich Buxtehude'
      },
      aliases: {
        'bach': 'Johann Sebastian Bach',
        'j. s. bach': 'Johann Sebastian Bach',
        'mozart': 'Wolfgang Amadeus Mozart',
        'vivaldi': 'Antonio Vivaldi',
        'handel': 'Georg Friedrich Händel',
        'haendel': 'Georg Friedrich Händel',
        'monteverdi': 'Claudio Monteverdi',
        'purcell': 'Henry Purcell',
        'palestrina': 'Giovanni Pierluigi da Palestrina',
        'telemann': 'Georg Philipp Telemann',
        'scarlatti': 'Domenico Scarlatti',
        'corelli': 'Arcangelo Corelli',
        'gluck': 'Christoph Willibald Gluck'
      }
    },
    wiki_penznem: {
      aliases: {
        'cad': 'Kanadai dollár',
        'aud': 'Ausztrál dollár',
        'nzd': 'Új-zélandi dollár',
        'sek': 'Svéd korona',
        'nok': 'Norvég korona',
        'dkk': 'Dán korona',
        'isk': 'Izlandi korona',
        'try': 'Török líra',
        'brl': 'Brazil reál',
        'mxn': 'Mexikói peso',
        'ars': 'Argentin peso',
        'inr': 'Rúpia',
        'krw': 'Won',
        'cny': 'Jüan',
        'rmb': 'Renminbi',
        'rub': 'Rubel',
        'zar': 'Dél-afrikai rand',
        'ils': 'Izraeli sékel',
        'thb': 'Baht',
        'sgd': 'Szingapúri dollár',
        'hkd': 'Hongkongi dollár',
        'myr': 'Maláj ringgit',
        'idr': 'Indonéz rúpia',
        'php': 'Fülöp-szigeteki peso',
        'vnd': 'Vietnámi dong',
        'sar': 'Szaúdi riál',
        'aed': 'Dirham',
        'egp': 'Egyiptomi font',
        'kzt': 'Kazah tenge',
        'gel': 'Grúz lari',
        'amd': 'Örmény dram',
        'azn': 'Azeri manat',
        'mdl': 'Moldáv lej',
        'byn': 'Fehérorosz rubel',
        'all': 'Albán lek',
        'mkd': 'Észak-macedón dénár',
        'eth': 'Ethereum',
        'ltc': 'Litecoin',
        'sol': 'Solana',
        'doge': 'Dogecoin',
        'xmr': 'Monero'
      }
    }
  };

  const indexCache = new WeakMap();

  function buildCategoryIndex(cat) {
    if (indexCache.has(cat)) return indexCache.get(cat);

    const exactMap = new Map(); // norm -> { canonical, tier }
    const numeralMap = new Map(); // normalizeNumerals(norm) -> { canonical, tier }
    const compactMap = new Map(); // norm.replace(/\s+/g,'') -> { canonical, tier }
    const canonicalTierMap = new Map(); // norm(canonical) -> { canonical, tier }
    const allItems = []; // [{ canonical, norm, tier }]
    const aliasEntries = []; // [{ norm, canonical, tier }]

    function registerKey(key, entry) {
      if (!key) return;
      if (!exactMap.has(key)) exactMap.set(key, entry);
      const numKey = normalizeNumerals(key);
      if (numKey && !numeralMap.has(numKey)) numeralMap.set(numKey, entry);
      const compactKey = key.replace(/\s+/g, '');
      if (compactKey.length >= 4 && !compactMap.has(compactKey)) {
        compactMap.set(compactKey, entry);
      }
      if (numKey && numKey !== key) {
        const compactNum = numKey.replace(/\s+/g, '');
        if (compactNum.length >= 4 && !compactMap.has(compactNum)) {
          compactMap.set(compactNum, entry);
        }
      }
    }

    for (let t = 1; t <= 7; t++) {
      const raw = (cat.tiers && cat.tiers[t]) || '';
      const parts = raw.split('|').map(s => s.trim()).filter(Boolean);
      for (const canonical of parts) {
        const n = normalizeText(canonical, true);
        if (!n) continue;
        if (!canonicalTierMap.has(n)) {
          const entry = { canonical, tier: t };
          registerKey(n, entry);
          canonicalTierMap.set(n, entry);
          allItems.push({ canonical, norm: n, tier: t });
        }
        // Also store without article stripping if different
        const nRaw = normalizeText(canonical, false);
        if (nRaw && nRaw !== n) {
          registerKey(nRaw, { canonical, tier: t });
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
          registerKey(normKey, entry);
          aliasEntries.push({ norm: normKey, canonical: entry.canonical, tier: entry.tier });
        }
      }
    }

    // Runtime supplements for immutable active days without editing days/*.json
    // Kept out of allItems/aliasEntries so buildCanonicalKeysMap stays strictly identical to immutable days/*.json
    const supplementItems = [];
    const supplement = (cat && cat.id && Object.prototype.hasOwnProperty.call(RUNTIME_CATEGORY_SUPPLEMENTS, cat.id))
      ? RUNTIME_CATEGORY_SUPPLEMENTS[cat.id]
      : null;
    if (supplement) {
      if (supplement.tiers) {
        for (let t = 1; t <= 7; t++) {
          const raw = supplement.tiers[t] || '';
          const parts = raw.split('|').map(s => s.trim()).filter(Boolean);
          for (const canonical of parts) {
            const n = normalizeText(canonical, true);
            if (!n) continue;
            if (!canonicalTierMap.has(n)) {
              const entry = { canonical, tier: t };
              registerKey(n, entry);
              canonicalTierMap.set(n, entry);
              supplementItems.push({ canonical, norm: n, tier: t });
            }
            const nRaw = normalizeText(canonical, false);
            if (nRaw && nRaw !== n) {
              registerKey(nRaw, { canonical, tier: t });
            }
          }
        }
      }
      if (supplement.aliases) {
        for (const [aliasKey, targetName] of Object.entries(supplement.aliases)) {
          const normKey = normalizeText(aliasKey, true);
          const normTarget = normalizeText(targetName, true);
          const found = canonicalTierMap.get(normTarget);
          if (normKey && !exactMap.has(normKey)) {
            const entry = found
              ? { canonical: found.canonical, tier: found.tier }
              : { canonical: targetName, tier: 4 };
            registerKey(normKey, entry);
            supplementItems.push({ norm: normKey, canonical: entry.canonical, tier: entry.tier });
          }
        }
      }
    }

    // Person name support: reversed 2-word names, regnal-stripped names & unambiguous surname extraction
    if (cat.person) {
      const surnameCandidates = new Map(); // token -> Array<{ canonical, tier }>
      const regnalCandidates = new Map(); // stripped -> Array<{ canonical, tier }>
      for (const item of allItems) {
        const noReg = stripLeadingRegnal(item.norm);
        if (noReg && noReg.length >= 4) {
          if (!regnalCandidates.has(noReg)) regnalCandidates.set(noReg, []);
          regnalCandidates.get(noReg).push({ canonical: item.canonical, tier: item.tier });
        }

        const words = item.norm.split(' ').filter(Boolean);
        if (words.length >= 2) {
          // Swapped order for 2-word names ("Sandor Petofi" -> "Petőfi Sándor")
          if (words.length === 2) {
            const swapped = words[1] + ' ' + words[0];
            registerKey(swapped, { canonical: item.canonical, tier: item.tier });
          }
          // Surname token candidate:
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
          registerKey(token, list[0]);
          aliasEntries.push({ norm: token, canonical: list[0].canonical, tier: list[0].tier });
        }
      }
      for (const [stripped, list] of regnalCandidates.entries()) {
        if (list.length === 1 && !exactMap.has(stripped)) {
          registerKey(stripped, list[0]);
          aliasEntries.push({ norm: stripped, canonical: list[0].canonical, tier: list[0].tier });
        }
      }
    }

    const phoneticMap = new Map(); // huPhoneticKey -> { canonical, tier, sourceNorm } | null (ambiguous)
    function registerPhonetic(normKey, entry) {
      if (!normKey) return;
      const pk = huPhoneticKey(normKey);
      if (!pk || pk.length < 5) return;
      if (!phoneticMap.has(pk)) {
        phoneticMap.set(pk, { canonical: entry.canonical, tier: entry.tier, sourceNorm: normKey });
      } else {
        const existing = phoneticMap.get(pk);
        if (existing && existing.canonical !== entry.canonical) {
          phoneticMap.set(pk, null);
        }
      }
    }
    for (const item of allItems) {
      registerPhonetic(item.norm, item);
    }
    for (const alias of aliasEntries) {
      registerPhonetic(alias.norm, alias);
    }
    for (const sup of supplementItems) {
      registerPhonetic(sup.norm, sup);
    }

    const built = { exactMap, numeralMap, compactMap, allItems, aliasEntries, supplementItems, phoneticMap };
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
    const clean = stripParens(canonical) || String(canonical || '');
    const norm = normalizeText(clean, true);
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
      const isBanned = banned.some(b => normalizeText(stripParens(b), true) === norm);
      if (isBanned) {
        return {
          ok: false,
          msg: 'A(z) „' + clean + '” most tiltólistán van, gondolj ritkábbra!'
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
    const numNorm = normalizeNumerals(norm);
    const compactNorm = norm.replace(/\s+/g, '');
    const compactNumNorm = numNorm.replace(/\s+/g, '');

    if (!norm || norm.length < 1) {
      return { ok: false, reason: 'empty', suggestion: null, canAddCustom: false };
    }

    const idx = buildCategoryIndex(cat);

    function acceptMatched(entry, matchType, noteOverride) {
      const cCheck = checkConstraint(entry.canonical, cat.constraint);
      if (!cCheck.ok) {
        return {
          ok: false,
          reason: 'constraint_failed',
          constraintMsg: cCheck.msg,
          canonical: entry.canonical,
          suggestion: null,
          canAddCustom: false
        };
      }
      const sameCase = normalizeText(entry.canonical, false) === normNoStrip;
      return {
        ok: true,
        canonical: entry.canonical,
        canonicalKey: getCanonicalKey(cat.id, entry.canonical, null),
        tier: entry.tier,
        matchType: matchType || 'exact',
        isCustom: false,
        note: noteOverride !== undefined ? noteOverride : (sameCase ? null : 'Elfogadva')
      };
    }

    // 1. Exact built-in / alias / numeral / compact match
    const exact =
      idx.exactMap.get(norm) ||
      idx.exactMap.get(normNoStrip) ||
      idx.numeralMap.get(numNorm) ||
      (compactNorm.length >= 4 ? idx.compactMap.get(compactNorm) : null) ||
      (compactNumNorm.length >= 4 ? idx.compactMap.get(compactNumNorm) : null);
    if (exact) {
      return acceptMatched(exact, 'exact');
    }

    // 1b. Category-aware Hungarian suffix stripping & careful plural de-inflection (exact stem hit only)
    const strippedCandidates = stripCategorySuffixes(norm, cat);
    for (const cand of strippedCandidates) {
      const candNum = normalizeNumerals(cand);
      const candCompact = cand.replace(/\s+/g, '');
      const hit =
        idx.exactMap.get(cand) ||
        idx.numeralMap.get(candNum) ||
        (candCompact.length >= 4 ? idx.compactMap.get(candCompact) : null);
      if (hit) {
        return acceptMatched(hit, 'morphology', 'Elfogadva: ' + hit.canonical);
      }
    }

    // 1c. Safe Hungarian case/adjectival inflection stripping (exact stem hit only)
    const inflectedCandidates = stripHungarianInflections(norm, cat);
    for (const cand of inflectedCandidates) {
      const hit = idx.exactMap.get(cand);
      if (hit) {
        return acceptMatched(hit, 'inflection', 'Elfogadva: ' + hit.canonical);
      }
    }

    // 1d. Unambiguous Hungarian phonetic skeleton match (before fuzzy Levenshtein)
    if (idx.phoneticMap && typeof huPhoneticKey === 'function') {
      const pk = huPhoneticKey(norm);
      const minPhoneticLen = (cat && cat.closedSet) ? 6 : 5;
      if (pk && pk.length >= minPhoneticLen) {
        const pEntry = idx.phoneticMap.get(pk);
        if (pEntry) {
          const refNorm = pEntry.sourceNorm || normalizeText(pEntry.canonical, true);
          const dist = damerauLevenshtein(norm, refNorm);
          if (dist <= Math.max(3, Math.ceil(norm.length * 0.45))) {
            return acceptMatched(pEntry, 'phonetic', 'Elfogadva: ' + pEntry.canonical);
          }
        }
      }
    }

    // 2. Check player's local custom dictionary for this category
    if (Array.isArray(customWordsForCat) && customWordsForCat.length > 0) {
      for (const word of customWordsForCat) {
        const wNorm = normalizeText(word, true);
        if (wNorm === norm || (compactNorm.length >= 4 && wNorm.replace(/\s+/g, '') === compactNorm)) {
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
            canonicalKey: getCanonicalKey(cat.id, word, null),
            tier: 3,
            matchType: 'custom',
            isCustom: true,
            note: 'Saját szótárból elfogadva'
          };
        }
      }
    }

    // 3. Fuzzy Damerau-Levenshtein match against built-in items and aliases (including Hungarian compound space-insensitive match)
    const maxDist = fuzzyThreshold(norm.length);
    const allowStrict4To5 = norm.length === 4 && /[aeiouy]/.test(norm) && !/^(.)\1+$/.test(norm);
    if (maxDist > 0 || allowStrict4To5) {
      let best = null;
      const pool = idx.allItems.concat(idx.aliasEntries, idx.supplementItems || []);
      const effMaxDist = maxDist > 0 ? maxDist : 1;
      for (const item of pool) {
        const itemCompact = item.norm.replace(/\s+/g, '');
        let d = Infinity;
        let maxLen = Math.max(norm.length, item.norm.length);

        if (maxDist === 0) {
          // Strict 4-char typo rule: only 4->5 char match with exact first letter (sim === 0.80)
          if (item.norm.length === 5 && item.norm[0] === norm[0]) {
            d = damerauLevenshtein(norm, item.norm);
          }
        } else {
          const directLenOk = Math.abs(item.norm.length - norm.length) <= maxDist;
          const directAnchorOk =
            norm.length > 8 ||
            item.norm[0] === norm[0] ||
            item.norm[1] === norm[0] ||
            item.norm[0] === norm[1];
          if (directLenOk && directAnchorOk) {
            d = damerauLevenshtein(norm, item.norm);
          }

          if (compactNorm.length >= 5 && itemCompact.length >= 5 && (item.norm !== itemCompact || norm !== compactNorm)) {
            const cMaxDist = fuzzyThreshold(compactNorm.length);
            if (cMaxDist > 0 && Math.abs(itemCompact.length - compactNorm.length) <= cMaxDist) {
              const cAnchorOk =
                compactNorm.length > 8 ||
                itemCompact[0] === compactNorm[0] ||
                itemCompact[1] === compactNorm[0] ||
                itemCompact[0] === compactNorm[1];
              if (cAnchorOk) {
                const cd = damerauLevenshtein(compactNorm, itemCompact);
                const cLen = Math.max(compactNorm.length, itemCompact.length);
                if (cd <= cMaxDist && (1 - cd / cLen) >= 0.75 && cd < d) {
                  d = cd;
                  maxLen = cLen;
                }
              }
            }
          }
        }
        if (d <= effMaxDist && (1 - d / maxLen) >= 0.75) {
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
        return acceptMatched(best, 'fuzzy', 'Elfogadva: ' + best.canonical);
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

  const BUDAPEST_TZ = 'Europe/Budapest';

  function getBudapestDateTimeParts(date) {
    const d = date instanceof Date ? date : new Date();
    try {
      const parts = new Intl.DateTimeFormat('en-CA', {
        timeZone: BUDAPEST_TZ,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hourCycle: 'h23'
      }).formatToParts(d);
      const map = Object.create(null);
      for (const p of parts) map[p.type] = p.value;
      const rawHour = Number(map.hour);
      return {
        year: Number(map.year),
        month: Number(map.month),
        day: Number(map.day),
        hour: rawHour === 24 ? 0 : rawHour,
        minute: Number(map.minute),
        second: Number(map.second)
      };
    } catch (_) {
      return {
        year: d.getUTCFullYear(),
        month: d.getUTCMonth() + 1,
        day: d.getUTCDate(),
        hour: d.getUTCHours(),
        minute: d.getUTCMinutes(),
        second: d.getUTCSeconds()
      };
    }
  }

  function getBudapestMidnightUtcMs(year, month, day) {
    const targetUtc = Date.UTC(year, month - 1, day, 0, 0, 0);
    const offsetAt = (ms) => {
      const p = getBudapestDateTimeParts(new Date(ms));
      return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - ms;
    };
    const guess1 = targetUtc - offsetAt(targetUtc);
    return targetUtc - offsetAt(guess1);
  }

  function formatHuDate(date) {
    const p = getBudapestDateTimeParts(date);
    const m = String(p.month).padStart(2, '0');
    const day = String(p.day).padStart(2, '0');
    return `${p.year}. ${m}. ${day}.`;
  }

  function getDateFromDayNumber(dayNum) {
    const ms = EPOCH_UTC + (Math.max(1, Math.floor(dayNum)) - 1) * 86400000;
    const utc = new Date(ms);
    return new Date(getBudapestMidnightUtcMs(utc.getUTCFullYear(), utc.getUTCMonth() + 1, utc.getUTCDate()));
  }

  function getDayNumber(date) {
    const p = getBudapestDateTimeParts(date);
    const budapestMidnightUtc = Date.UTC(p.year, p.month - 1, p.day);
    const diff = Math.floor((budapestMidnightUtc - EPOCH_UTC) / 86400000) + 1;
    return Math.max(1, diff);
  }

  function getMsUntilNextBudapestMidnight(now) {
    const d = now instanceof Date ? now : new Date();
    const p = getBudapestDateTimeParts(d);
    const nextCal = new Date(Date.UTC(p.year, p.month - 1, p.day + 1));
    const nextMidnightMs = getBudapestMidnightUtcMs(
      nextCal.getUTCFullYear(),
      nextCal.getUTCMonth() + 1,
      nextCal.getUTCDate()
    );
    return Math.max(0, nextMidnightMs - d.getTime());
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
      if (c && c.retired) continue;
      if (byGroup[c.group]) byGroup[c.group].push(c);
    }
    return byGroup;
  }

  const RETIRED_DYNAMIC_IDS = new Set([
    'wiki_filozofus',
    'wiki_felfedezo',
    'wiki_hu_zeneszerzo',
    'wiki_hu_festo',
    'wiki_epiteszet_stilus',
    'wiki_kemiai_elem',
    'wiki_asvany_kozet',
    'wiki_birodalom_allam'
  ]);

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
  const officialDailyPuzzles = new Map(); // dayNum -> normalized official puzzle
  let dailyPlanCache = {
    extRef: null,
    catCount: 0,
    maxDay: 0,
    plans: new Map(), // dayNum -> Array<category>
    lastUsedDay: new Map() // catId -> dayNum
  };

  function resetDailyPlanCache() {
    dailyPlanCache = {
      extRef: externalDailyData,
      catCount: (root.MEDDIG_CATEGORIES || []).length,
      maxDay: 0,
      plans: new Map(),
      lastUsedDay: new Map()
    };
  }

  function seedDailyPlanHistory(existingDays, upToDay) {
    resetDailyPlanCache();
    const list = Array.isArray(existingDays)
      ? existingDays
          .filter(d => d && typeof d.dayNum === 'number' && Array.isArray(d.categories))
          .slice()
          .sort((a, b) => a.dayNum - b.dayNum)
      : [];
    let maxSeededDay = 0;
    for (const day of list) {
      const d = Math.max(1, Math.floor(day.dayNum));
      dailyPlanCache.plans.set(d, day.categories);
      for (const cat of day.categories) {
        if (cat && cat.id) {
          dailyPlanCache.lastUsedDay.set(cat.id, d);
        }
      }
      if (d > maxSeededDay) maxSeededDay = d;
    }
    dailyPlanCache.maxDay = typeof upToDay === 'number'
      ? Math.max(0, Math.floor(upToDay))
      : maxSeededDay;
    return dailyPlanCache.maxDay;
  }

  function isValidOfficialDayData(data, expectedDayNum) {
    if (!data || typeof data !== 'object') return false;
    if (data.schemaVersion !== 1) return false;
    const d = Number(data.dayNum);
    if (!Number.isInteger(d) || d < 1) return false;
    if (expectedDayNum !== undefined && expectedDayNum !== null && d !== Math.max(1, Math.floor(expectedDayNum))) {
      return false;
    }
    if (!Array.isArray(data.categories) || data.categories.length !== 8) return false;
    if (!Array.isArray(data.gems) || data.gems.length !== 8) return false;
    for (const c of data.categories) {
      if (!c || typeof c !== 'object') return false;
      if (typeof c.id !== 'string' || !c.id) return false;
      if (typeof c.group !== 'string' || !c.group) return false;
      if (typeof c.prompt !== 'string' || !c.prompt) return false;
      if (!c.tiers || typeof c.tiers !== 'object') return false;
    }
    return true;
  }

  function expandCanonicalKeysForUnlockedCategory(cat) {
    const merged = { ...(cat.canonicalKeys && typeof cat.canonicalKeys === 'object' ? cat.canonicalKeys : {}) };
    const canonicalTierByNorm = new Map();
    if (cat.tiers && typeof cat.tiers === 'object') {
      for (let t = 1; t <= 7; t++) {
        const raw = cat.tiers[String(t)] !== undefined ? cat.tiers[String(t)] : cat.tiers[t];
        if (typeof raw !== 'string' || !raw) continue;
        const parts = raw.split('|').map(s => s.trim()).filter(Boolean);
        for (const item of parts) {
          const n = normalizeText(item, true);
          if (n && !canonicalTierByNorm.has(n)) {
            canonicalTierByNorm.set(n, t);
          }
          const key = getCanonicalKey(cat.id, item, null);
          if (key && !Object.prototype.hasOwnProperty.call(merged, key)) {
            merged[key] = t;
          }
        }
      }
    }
    if (cat.aliases && typeof cat.aliases === 'object') {
      for (const aliasTarget of Object.values(cat.aliases)) {
        if (typeof aliasTarget !== 'string' || !aliasTarget.trim()) continue;
        const target = aliasTarget.trim();
        const key = getCanonicalKey(cat.id, target, null);
        if (key && !Object.prototype.hasOwnProperty.call(merged, key)) {
          const nTarget = normalizeText(target, true);
          merged[key] = canonicalTierByNorm.has(nTarget) ? canonicalTierByNorm.get(nTarget) : 4;
        }
      }
    }
    return merged;
  }

  function registerOfficialDailyPuzzle(data) {
    if (!isValidOfficialDayData(data)) return null;
    const d = Math.floor(Number(data.dayNum));
    const unlockedCategories = data.categories.map((c) => {
      const hadConstraint = Boolean(c && (c.hard || c.constraint));
      const base = {
        ...c,
        hard: false,
        constraint: null
      };
      if (hadConstraint) {
        base.canonicalKeys = expandCanonicalKeysForUnlockedCategory(c);
      }
      return base;
    });
    const normalized = {
      schemaVersion: data.schemaVersion,
      dayNum: d,
      date: data.date || null,
      dateLabel: data.dateLabel || formatHuDate(getDateFromDayNumber(d)),
      featuredNote: data.featuredNote || null,
      categories: unlockedCategories,
      gems: data.gems,
      contentHash: data.contentHash || null,
      isOfficial: true,
      source: 'official',
      externalData: null
    };
    officialDailyPuzzles.set(d, normalized);
    return normalized;
  }

  function getOfficialDailyPuzzle(dayNum) {
    const d = Math.max(1, Math.floor(dayNum));
    return officialDailyPuzzles.get(d) || null;
  }

  function clearOfficialDailyPuzzles() {
    officialDailyPuzzles.clear();
  }

  async function loadOfficialDailyPuzzle(dayNum, options) {
    const d = Math.max(1, Math.floor(dayNum));
    const cached = officialDailyPuzzles.get(d);
    if (cached) return cached;

    const noLocalFallback = Boolean(options && options.noLocalFallback === true);
    const fallbackResult = () => (noLocalFallback ? null : getDailyPuzzle(d));

    if (
      root.MEDDIG_SINGLE_BUNDLE === true ||
      typeof fetch !== 'function' ||
      (root.location && root.location.protocol === 'file:')
    ) {
      return fallbackResult();
    }

    const timeoutMs = (options && Number(options.timeoutMs)) || 3000;
    let timer = null;
    try {
      const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
      if (controller) {
        timer = setTimeout(() => {
          try { controller.abort(); } catch (_) {}
        }, timeoutMs);
      }
      const res = await fetch('./days/' + d + '.json', controller ? { signal: controller.signal } : undefined);
      if (!res || !res.ok) {
        return fallbackResult();
      }
      const json = await res.json();
      if (!isValidOfficialDayData(json, d)) {
        return fallbackResult();
      }
      if (typeof loadDailyLexicon === 'function') {
        loadDailyLexicon(d).catch(() => null);
      }
      return registerOfficialDailyPuzzle(json) || fallbackResult();
    } catch (_) {
      return fallbackResult();
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  const dailyLexiconCache = new Map(); // dayNum -> lexiconObj | null
  const dailyLexiconPromises = new Map();

  function registerDailyLexicon(dayNum, lexiconObj) {
    const d = Math.max(1, Math.floor(Number(dayNum) || 0));
    if (!d) return null;
    if (!lexiconObj || lexiconObj.schemaVersion !== 1 || !lexiconObj.categories || typeof lexiconObj.categories !== 'object') {
      dailyLexiconCache.set(d, null);
      return null;
    }
    dailyLexiconCache.set(d, lexiconObj);
    return lexiconObj;
  }

  function hasDailyLexiconLoaded(dayNum) {
    const d = Math.max(1, Math.floor(Number(dayNum) || 0));
    return dailyLexiconCache.has(d);
  }

  async function loadDailyLexicon(dayNum, options) {
    const d = Math.max(1, Math.floor(Number(dayNum) || 0));
    if (!d) return null;
    if (dailyLexiconCache.has(d)) return dailyLexiconCache.get(d);
    if (dailyLexiconPromises.has(d)) return dailyLexiconPromises.get(d);
    if (
      root.MEDDIG_SINGLE_BUNDLE === true ||
      typeof fetch !== 'function' ||
      (root.location && root.location.protocol === 'file:')
    ) {
      dailyLexiconCache.set(d, null);
      return null;
    }
    const timeoutMs = (options && Number(options.timeoutMs)) || 2000;
    const p = (async () => {
      let timer = null;
      try {
        const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
        if (controller) {
          timer = setTimeout(() => {
            try { controller.abort(); } catch (_) {}
          }, timeoutMs);
        }
        const res = await fetch('./days/' + d + '-lexicon.json', controller ? { signal: controller.signal } : undefined);
        if (!res || !res.ok) {
          dailyLexiconCache.set(d, null);
          return null;
        }
        const json = await res.json();
        return registerDailyLexicon(d, json);
      } catch (_) {
        dailyLexiconCache.set(d, null);
        return null;
      } finally {
        if (timer) clearTimeout(timer);
        dailyLexiconPromises.delete(d);
      }
    })();
    dailyLexiconPromises.set(d, p);
    return p;
  }

  function lookupLexiconCategory(catLex, cat, rawInput, sourceNote) {
    if (!catLex || typeof catLex !== 'object' || !cat || !cat.id || cat.closedSet === true) return null;

    const entries = catLex.entries && typeof catLex.entries === 'object' ? catLex.entries : null;
    const redirects = catLex.redirects && typeof catLex.redirects === 'object' ? catLex.redirects : null;
    if (!entries && !redirects) return null;

    const norm = normalizeText(rawInput, true);
    if (!norm) return null;
    const candidates = [norm, ...stripHungarianInflections(norm, cat)];

    let found = null;
    for (const key of candidates) {
      if (entries && Object.prototype.hasOwnProperty.call(entries, key)) {
        found = entries[key];
        break;
      }
      if (redirects && Object.prototype.hasOwnProperty.call(redirects, key)) {
        const targetKey = redirects[key];
        if (entries && Object.prototype.hasOwnProperty.call(entries, targetKey)) {
          found = entries[targetKey];
          break;
        }
      }
    }

    if (!found && typeof huPhoneticKey === 'function') {
      const pk = huPhoneticKey(norm);
      if (pk && pk.length >= 5) {
        let phoneticHit = null;
        let ambiguous = false;
        const consider = (key, entryVal) => {
          if (huPhoneticKey(key) !== pk) return;
          if (!phoneticHit) {
            phoneticHit = entryVal;
          } else if (phoneticHit[0] !== entryVal[0]) {
            ambiguous = true;
          }
        };
        if (entries) {
          for (const [k, val] of Object.entries(entries)) {
            consider(k, val);
            if (ambiguous) break;
          }
        }
        if (!ambiguous && redirects && entries) {
          for (const [k, targetKey] of Object.entries(redirects)) {
            if (Object.prototype.hasOwnProperty.call(entries, targetKey)) {
              consider(k, entries[targetKey]);
              if (ambiguous) break;
            }
          }
        }
        if (!ambiguous && phoneticHit) {
          found = phoneticHit;
        }
      }
    }

    if (!Array.isArray(found) || !found[0]) return null;
    const canonical = String(found[0]);
    const tier = Math.max(1, Math.min(7, Number(found[1]) || 4));
    const cCheck = checkConstraint(canonical, cat.constraint);
    if (!cCheck.ok) {
      return {
        ok: false,
        reason: 'constraint_failed',
        constraintMsg: cCheck.msg,
        canonical
      };
    }
    return {
      ok: true,
      canonical,
      canonicalKey: getCanonicalKey(cat.id, canonical, null),
      tier,
      matchType: 'lexicon',
      isLexicon: true,
      note: sourceNote || 'Napi lexikonból elfogadva'
    };
  }

  function lookupDailyLexicon(dayNum, cat, rawInput) {
    const d = Math.max(1, Math.floor(Number(dayNum) || 0));
    if (!d || !cat || !cat.id || cat.closedSet === true) return null;
    const lex = dailyLexiconCache.get(d);
    if (!lex || !lex.categories) return null;
    return lookupLexiconCategory(lex.categories[cat.id], cat, rawInput, 'Napi lexikonból elfogadva');
  }

  let practiceLexiconManifest = undefined; // undefined = not loaded, null = unavailable, object = loaded
  let practiceLexiconManifestPromise = null;
  const practiceLexiconBuckets = new Map(); // bucketFile -> categories map | null
  const practiceLexiconBucketPromises = new Map();
  const practiceLexiconCategoryMap = new Map(); // catId -> catLex

  function registerPracticeLexiconManifest(manifestObj) {
    if (!manifestObj || manifestObj.schemaVersion !== 1 || !manifestObj.catToBucket || typeof manifestObj.catToBucket !== 'object') {
      practiceLexiconManifest = null;
      return null;
    }
    practiceLexiconManifest = manifestObj;
    return manifestObj;
  }

  function registerPracticeLexiconBucket(bucketFile, bucketObj) {
    if (!bucketFile || typeof bucketFile !== 'string') return null;
    const cats = (bucketObj && bucketObj.categories && typeof bucketObj.categories === 'object')
      ? bucketObj.categories
      : (bucketObj && typeof bucketObj === 'object' ? bucketObj : null);
    if (!cats) {
      practiceLexiconBuckets.set(bucketFile, null);
      return null;
    }
    practiceLexiconBuckets.set(bucketFile, cats);
    for (const [catId, catLex] of Object.entries(cats)) {
      if (catLex && typeof catLex === 'object') {
        practiceLexiconCategoryMap.set(catId, catLex);
      }
    }
    return cats;
  }

  async function loadPracticeLexiconManifest(options) {
    if (practiceLexiconManifest !== undefined) return practiceLexiconManifest;
    if (practiceLexiconManifestPromise) return practiceLexiconManifestPromise;
    if (
      root.MEDDIG_SINGLE_BUNDLE === true ||
      typeof fetch !== 'function' ||
      (root.location && root.location.protocol === 'file:')
    ) {
      practiceLexiconManifest = null;
      return null;
    }
    const timeoutMs = (options && Number(options.timeoutMs)) || 2000;
    practiceLexiconManifestPromise = (async () => {
      let timer = null;
      try {
        const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
        if (controller) {
          timer = setTimeout(() => {
            try { controller.abort(); } catch (_) {}
          }, timeoutMs);
        }
        const res = await fetch('./lexicons/manifest.json', controller ? { signal: controller.signal } : undefined);
        if (!res || !res.ok) {
          practiceLexiconManifest = null;
          return null;
        }
        const json = await res.json();
        return registerPracticeLexiconManifest(json);
      } catch (_) {
        practiceLexiconManifest = null;
        return null;
      } finally {
        if (timer) clearTimeout(timer);
        practiceLexiconManifestPromise = null;
      }
    })();
    return practiceLexiconManifestPromise;
  }

  async function loadPracticeLexiconBucket(bucketFile, options) {
    if (!bucketFile || typeof bucketFile !== 'string') return null;
    if (practiceLexiconBuckets.has(bucketFile)) return practiceLexiconBuckets.get(bucketFile);
    if (practiceLexiconBucketPromises.has(bucketFile)) return practiceLexiconBucketPromises.get(bucketFile);
    if (
      root.MEDDIG_SINGLE_BUNDLE === true ||
      typeof fetch !== 'function' ||
      (root.location && root.location.protocol === 'file:')
    ) {
      practiceLexiconBuckets.set(bucketFile, null);
      return null;
    }
    const timeoutMs = (options && Number(options.timeoutMs)) || 3000;
    const p = (async () => {
      let timer = null;
      try {
        const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
        if (controller) {
          timer = setTimeout(() => {
            try { controller.abort(); } catch (_) {}
          }, timeoutMs);
        }
        const res = await fetch('./lexicons/' + encodeURIComponent(bucketFile), controller ? { signal: controller.signal } : undefined);
        if (!res || !res.ok) {
          practiceLexiconBuckets.set(bucketFile, null);
          return null;
        }
        const json = await res.json();
        return registerPracticeLexiconBucket(bucketFile, json);
      } catch (_) {
        practiceLexiconBuckets.set(bucketFile, null);
        return null;
      } finally {
        if (timer) clearTimeout(timer);
        practiceLexiconBucketPromises.delete(bucketFile);
      }
    })();
    practiceLexiconBucketPromises.set(bucketFile, p);
    return p;
  }

  async function loadPracticeLexiconForCategories(catIds, options) {
    if (!Array.isArray(catIds) || catIds.length === 0) return false;
    const manifest = await loadPracticeLexiconManifest(options);
    if (!manifest || !manifest.catToBucket) return false;
    const buckets = new Set();
    for (const id of catIds) {
      if (!id || practiceLexiconCategoryMap.has(id)) continue;
      const bf = manifest.catToBucket[id];
      if (bf && !practiceLexiconBuckets.has(bf)) buckets.add(bf);
    }
    if (buckets.size === 0) return true;
    await Promise.all([...buckets].map(bf => loadPracticeLexiconBucket(bf, options)));
    return true;
  }

  function hasPracticeLexiconLoaded(catId) {
    if (!catId) return false;
    if (practiceLexiconCategoryMap.has(catId)) return true;
    if (practiceLexiconManifest === null) return true; // Unavailable -> do not block waiting
    if (practiceLexiconManifest && practiceLexiconManifest.catToBucket) {
      const bf = practiceLexiconManifest.catToBucket[catId];
      if (!bf) return true;
      return practiceLexiconBuckets.has(bf);
    }
    return false;
  }

  function lookupPracticeLexicon(cat, rawInput) {
    if (!cat || !cat.id || cat.closedSet === true) return null;
    const catLex = practiceLexiconCategoryMap.get(cat.id);
    if (!catLex) return null;
    return lookupLexiconCategory(catLex, cat, rawInput, 'Gyakorló lexikonból elfogadva');
  }

  let staticPriorsCache = undefined; // undefined = not loaded, null = unavailable, object = loaded
  let staticPriorsPromise = null;

  function registerStaticPriors(priorsObj) {
    if (!priorsObj || priorsObj.schemaVersion !== 1 || !priorsObj.categories || typeof priorsObj.categories !== 'object') {
      staticPriorsCache = null;
      return null;
    }
    staticPriorsCache = priorsObj;
    return priorsObj;
  }

  async function loadStaticPriors(options) {
    if (staticPriorsCache !== undefined) return staticPriorsCache;
    if (staticPriorsPromise) return staticPriorsPromise;
    if (
      root.MEDDIG_SINGLE_BUNDLE === true ||
      typeof fetch !== 'function' ||
      (root.location && root.location.protocol === 'file:')
    ) {
      staticPriorsCache = null;
      return null;
    }
    const timeoutMs = (options && Number(options.timeoutMs)) || 2000;
    staticPriorsPromise = (async () => {
      let timer = null;
      try {
        const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
        if (controller) {
          timer = setTimeout(() => {
            try { controller.abort(); } catch (_) {}
          }, timeoutMs);
        }
        const res = await fetch('./days/priors.json', controller ? { signal: controller.signal } : undefined);
        if (!res || !res.ok) {
          staticPriorsCache = null;
          return null;
        }
        const json = await res.json();
        return registerStaticPriors(json);
      } catch (_) {
        staticPriorsCache = null;
        return null;
      } finally {
        if (timer) clearTimeout(timer);
        staticPriorsPromise = null;
      }
    })();
    return staticPriorsPromise;
  }

  function buildStaticPriorsSnapshot(puzzle) {
    if (!puzzle || !Array.isArray(puzzle.categories)) return null;
    const globalCats = (staticPriorsCache && staticPriorsCache.categories) ? staticPriorsCache.categories : {};
    const categories = Object.create(null);
    for (const cat of puzzle.categories) {
      if (!cat || !cat.id) continue;
      const src = (cat.historyPriors && typeof cat.historyPriors === 'object')
        ? cat.historyPriors
        : (Object.prototype.hasOwnProperty.call(globalCats, cat.id) ? globalCats[cat.id] : null);
      const historyTotal = src ? Math.max(0, Math.floor(Number(src.historyTotal) || 0)) : 0;
      const historyCounts = (src && src.historyCounts && typeof src.historyCounts === 'object')
        ? { ...src.historyCounts }
        : Object.create(null);
      categories[cat.id] = {
        total: 0,
        counts: Object.create(null),
        labels: Object.create(null),
        historyTotal,
        historyCounts
      };
    }
    return {
      ok: true,
      dayNum: Number(puzzle.dayNum) || 0,
      isStaticPriors: true,
      categories
    };
  }

  function registerExternalDailyData(data) {
    if (data && typeof data === 'object') {
      externalDailyData = data;
    } else {
      externalDailyData = null;
    }
    resetDailyPlanCache();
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

  const DYNAMIC_TO_STATIC_PARENTS = {
    wiki_hu_barlang_hegy: { parents: ['hu_hegyseg_barlang'] },
    wiki_hu_nemzeti_park: { parents: ['jat_nemzeti_park'] },
    wiki_hu_zeneszerzo: { parents: ['hu_magyar_zeneszerzo'] },
    wiki_hu_folyoviz: { parents: ['hu_folyo_to'] },
    wiki_hu_muzeum_szinhaz: { parents: ['hu_szinhaz_muzeum'] },
    wiki_hu_rock_pop: { parents: ['hu_zene'] },
    wiki_eu_folyo: { parents: ['alt_eu_folyo'] },
    wiki_tenger_ocean: { parents: ['alt_tenger_szoros'] },
    wiki_madarfaj: { parents: ['alt_madar'] },
    wiki_hangszer_vilag: { parents: ['alt_hangszer'] },
    wiki_automarka: { parents: ['alt_automarka'] },
    wiki_fa_noveny: { parents: ['alt_fa_virag'] },
    wiki_videojatek_klasszikus: {
      parents: ['jat_videojatek'],
      excludeNorms: [
        'mario', 'pikachu', 'geralt', 'kratos', 'joel', 'ellie', 'link',
        'gordon freeman', 'ezio', 'sans', 'commander shepard', 'solid snake',
        'leon kennedy', 'lara croft', 'nathan drake', 'aloy', 'garrett',
        'guybrush threepwood', 'sephiroth', 'cloud strife', '2b', 'samus aran'
      ]
    },
    wiki_tv_sorozat: { parents: ['jat_sorozat'] },
    wiki_szuperhos_kepregeny: { parents: ['jat_szuperhos'] },
    wiki_tarsasjatek: { parents: ['jat_tarsas'] },
    wiki_vilagirodalom_regeny: { parents: ['jat_vilagirodalom'] },
    wiki_kutyafajta: { parents: ['jat_kutya'] },
    wiki_f1_sport: { parents: ['jat_f1_versenyzo'] },
    wiki_olimpiai_sport: { parents: ['alt_sportag'] },
    wiki_kemiai_elem: { parents: ['kviz_kemia'] },
    wiki_dinoszaurusz: { parents: ['kviz_dino'] },
    wiki_filozofus: { parents: ['kviz_filozofus'] },
    wiki_felfedezo: { parents: ['kviz_felfedezo'] },
    wiki_birodalom_allam: { parents: ['kviz_birodalom'] },
    wiki_nyelv_vilag: { parents: ['kviz_nyelv'] },
    wiki_penznem: { parents: ['kviz_penznem'] },
    wiki_asvany_kozet: { parents: ['kviz_asvany'] },
    wiki_csata_haboru: { parents: ['kviz_csata'] }
  };

  function mergeStaticParentsIntoDynamicTopic(cat) {
    if (!cat || !cat.id || !Object.prototype.hasOwnProperty.call(DYNAMIC_TO_STATIC_PARENTS, cat.id)) {
      return cat;
    }
    const spec = DYNAMIC_TO_STATIC_PARENTS[cat.id];
    const parentIds = Array.isArray(spec) ? spec : (spec && Array.isArray(spec.parents) ? spec.parents : []);
    if (parentIds.length === 0) return cat;

    const excludeSet = new Set(
      (spec && Array.isArray(spec.excludeNorms) ? spec.excludeNorms : []).map(x => normalizeText(x, true))
    );

    const staticById = new Map((root.MEDDIG_CATEGORIES || []).map(c => [c.id, c]));
    const cloned = {
      ...cat,
      tiers: { ...(cat.tiers || {}) },
      aliases: { ...(cat.aliases || {}) }
    };

    const idx = buildCategoryIndex(cat);
    const seen = new Set(idx.allItems.map(it => it.norm));
    const existingAliasNorms = new Set(Object.keys(cloned.aliases).map(k => normalizeText(k, true)));

    for (const parentId of parentIds) {
      const parent = staticById.get(parentId);
      if (!parent || !parent.tiers) continue;

      for (let t = 1; t <= 7; t++) {
        const raw = parent.tiers[t] || '';
        const parts = raw.split('|').map(s => s.trim()).filter(Boolean);
        const toAdd = [];
        for (const item of parts) {
          const n = normalizeText(item, true);
          if (!n || seen.has(n) || excludeSet.has(n)) continue;
          seen.add(n);
          toAdd.push(item);
        }
        if (toAdd.length > 0) {
          const existing = cloned.tiers[t] ? cloned.tiers[t] + '|' : '';
          cloned.tiers[t] = existing + toAdd.join('|');
        }
      }

      if (parent.aliases) {
        for (const [aliasKey, targetName] of Object.entries(parent.aliases)) {
          const nKey = normalizeText(aliasKey, true);
          const nTarget = normalizeText(targetName, true);
          if (!nKey || existingAliasNorms.has(nKey) || excludeSet.has(nTarget)) continue;
          existingAliasNorms.add(nKey);
          cloned.aliases[aliasKey] = targetName;
        }
      }
    }

    return cloned;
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

  const ANTI_REPEAT_DAYS = 20;

  function pickWeightedLruCandidate(candidates, lastUsedDay, dayNum, rng) {
    if (!candidates || candidates.length === 0) return null;
    if (candidates.length === 1) return candidates[0];

    // Sort oldest-used first so we never starve any item, with deterministic randomness among the stalest candidates
    const scored = candidates.map((c) => {
      const prev = lastUsedDay.has(c.id) ? lastUsedDay.get(c.id) : -9999;
      return { cat: c, prev, tie: rng() };
    });
    scored.sort((a, b) => {
      // Bucketize by staleness: never-used (-9999) vs age >= 24 vs age 20..23
      const ageA = a.prev < 0 ? 1000 : (dayNum - a.prev);
      const ageB = b.prev < 0 ? 1000 : (dayNum - b.prev);
      const bucketA = ageA >= 24 ? 2 : (ageA >= ANTI_REPEAT_DAYS ? 1 : 0);
      const bucketB = ageB >= 24 ? 2 : (ageB >= ANTI_REPEAT_DAYS ? 1 : 0);
      if (bucketA !== bucketB) return bucketB - bucketA;
      if (bucketA === 1 && a.prev !== b.prev) return a.prev - b.prev;
      return a.tie - b.tie;
    });
    return scored[0].cat;
  }

  function ensureDailyPlanUpTo(targetDay) {
    const catCount = (root.MEDDIG_CATEGORIES || []).length;
    if (dailyPlanCache.extRef !== externalDailyData || dailyPlanCache.catCount !== catCount) {
      resetDailyPlanCache();
    }
    if (dailyPlanCache.maxDay >= targetDay) return;

    const byGroup = getCategoriesByGroup();
    const dynamicTopics = (externalDailyData && Array.isArray(externalDailyData.dynamicTopics))
      ? externalDailyData.dynamicTopics.filter(t => t && t.id && t.group && t.tiers && !RETIRED_DYNAMIC_IDS.has(t.id))
      : [];
    const dynamicById = new Map(dynamicTopics.map(t => [t.id, t]));
    const lastUsedDay = dailyPlanCache.lastUsedDay;
    const groupOrder = ['altalanos', 'jatekos', 'magyarorszag', 'kviz'];

    for (let d = dailyPlanCache.maxDay + 1; d <= targetDay; d++) {
      const dayRng = mulberry32(hashString(`daily-plan-v5:${d}:meddigteso`));
      const isEligible = (id) => {
        const prev = lastUsedDay.get(id);
        return prev === undefined || (d - prev) >= ANTI_REPEAT_DAYS;
      };

      const picked = [];
      const usedIds = new Set();
      const usedTags = new Set();
      const groupCount = { magyarorszag: 0, altalanos: 0, jatekos: 0, kviz: 0 };
      let creativeCount = 0;
      let concreteCount = 0;

      // Agreed easier 8-round mix: 0 forced wiki_* topics, 0 basic cap
      const kvizQuota = (d % 3 === 0) ? 0 : 1;
      const huQuota = kvizQuota === 0 ? 2 : ((d % 2 === 0) ? 2 : 1);
      const jatQuota = 2;
      const altQuota = 8 - huQuota - kvizQuota - jatQuota;
      const groupQuota = {
        magyarorszag: huQuota,
        kviz: kvizQuota,
        jatekos: jatQuota,
        altalanos: altQuota
      };

      const pickStyleMatches = (c) => {
        const st = c.style === 'creative' ? 'creative' : 'concrete';
        if (concreteCount >= 5 && st !== 'creative') return false;
        if (creativeCount >= 5 && st !== 'concrete') return false;
        return true;
      };

      // Fill slots per group strictly from 20-day-eligible static pool (with soft creative/concrete balance)
      for (const gKey of groupOrder) {
        const list = byGroup[gKey] || [];
        const target = groupQuota[gKey] || 0;
        while (groupCount[gKey] < target) {
          const baseEligible = list.filter(c => !usedIds.has(c.id) && isEligible(c.id));
          let pool = baseEligible.filter(c =>
            (!c.topicTag || !usedTags.has(c.topicTag)) &&
            pickStyleMatches(c)
          );
          if (pool.length === 0) {
            pool = baseEligible.filter(c => !c.topicTag || !usedTags.has(c.topicTag));
          }
          if (pool.length === 0) {
            pool = baseEligible;
          }
          if (pool.length === 0) {
            // Extreme fallback only if category pool itself has < 40 items
            pool = list.filter(c => !usedIds.has(c.id));
          }
          const chosen = pickWeightedLruCandidate(pool, lastUsedDay, d, dayRng);
          if (!chosen) break;
          picked.push(chosen);
          usedIds.add(chosen.id);
          groupCount[gKey] += 1;
          if (chosen.style === 'creative') creativeCount += 1;
          else concreteCount += 1;
          if (chosen.topicTag) usedTags.add(chosen.topicTag);
        }
      }

      // Record final 8 IDs in anti-repeat history
      for (const c of picked) {
        lastUsedDay.set(c.id, d);
      }
      dailyPlanCache.plans.set(d, picked);
    }

    dailyPlanCache.maxDay = targetDay;
  }

  function getDailyPuzzle(dayNum) {
    const d = Math.max(1, Math.floor(dayNum));
    const official = officialDailyPuzzles.get(d);
    if (official) return official;

    ensureDailyPlanUpTo(d);
    const picked = (dailyPlanCache.plans.get(d) || []).slice();

    const dayRng = mulberry32(hashString(`dayorder:${d}:meddigteso:v4`));
    const dayExt = externalDailyData && externalDailyData.days
      ? externalDailyData.days[String(d)] || null
      : null;

    const ordered = seededShuffle(picked, dayRng);

    // Constraints (starting letter, min length, ban list) disabled — keep all rounds open & fun
    const constrainedCats = ordered;

    const gems = constrainedCats.map(cat => pickGemForCategory(cat, d));

    const finalCategories = constrainedCats.map((cat) => {
      const enriched = mergeStaticParentsIntoDynamicTopic(cat);
      if (!externalDailyData) return enriched;
      const poolSource = externalDailyData.wikiPools && externalDailyData.wikiPools[enriched.id];
      const dayBonus = dayExt && dayExt.bonusWords && dayExt.bonusWords[enriched.id];
      const note = dayExt && dayExt.promptNotes && dayExt.promptNotes[enriched.id];
      return mergeExternalWordsIntoCategory(enriched, poolSource, dayBonus, note);
    });

    return {
      dayNum: d,
      dateLabel: formatHuDate(getDateFromDayNumber(d)),
      categories: finalCategories,
      gems,
      featuredNote: (dayExt && (dayExt.featuredNote || dayExt.bonusNote || dayExt.note || dayExt.featuredTheme || dayExt.theme)) ||
        (externalDailyData && (externalDailyData.featuredNote || externalDailyData.bonusNote)) ||
        null,
      externalData: dayExt,
      isOfficial: false,
      source: 'local-fallback'
    };
  }

  const PRACTICE_RING_LIMIT = 56;

  function getPracticePuzzle(difficulty = 'normal') {
    const diff = difficulty === 'hard' ? 'hard' : 'normal';
    const byGroup = getCategoriesByGroup();
    const rng = mulberry32((Date.now() ^ Math.floor(Math.random() * 1e9)) >>> 0);

    const rawRecent = SafeStorage.getJSON(KEYS.RECENT_PRACTICE, []);
    const recentList = Array.isArray(rawRecent) ? rawRecent.filter(id => typeof id === 'string') : [];
    const recentSet = new Set(recentList);
    const recentOrder = new Map();
    recentList.forEach((id, idx) => recentOrder.set(id, idx));

    const picked = [];
    const usedIds = new Set();
    const usedTags = new Set();
    const groupCount = { magyarorszag: 0, altalanos: 0, jatekos: 0, kviz: 0 };
    let creativeCount = 0;
    let concreteCount = 0;

    // Agreed easier 8-round mix: 0 forced wiki_* topics, 0 basic cap
    const kvizQuota = rng() < 0.67 ? 1 : 0;
    const huQuota = kvizQuota === 0 ? 2 : (rng() < 0.5 ? 1 : 2);
    const jatQuota = 2;
    const altQuota = 8 - huQuota - kvizQuota - jatQuota;
    const groupQuota = {
      magyarorszag: huQuota,
      kviz: kvizQuota,
      jatekos: jatQuota,
      altalanos: altQuota
    };

    const pickStyleMatches = (c) => {
      const st = c.style === 'creative' ? 'creative' : 'concrete';
      if (concreteCount >= 5 && st !== 'creative') return false;
      if (creativeCount >= 5 && st !== 'concrete') return false;
      return true;
    };

    // Fill slots per group (preferring not in recentSet, unique topicTag, and soft creative/concrete balance)
    for (const gKey of ['altalanos', 'jatekos', 'magyarorszag', 'kviz']) {
      const list = byGroup[gKey] || [];
      const target = groupQuota[gKey] || 0;
      while (groupCount[gKey] < target) {
        const remaining = list.filter(c => !usedIds.has(c.id));
        const fresh = remaining.filter(c => !recentSet.has(c.id));
        const stale = remaining
          .filter(c => recentSet.has(c.id))
          .sort((a, b) => (recentOrder.get(a.id) || 0) - (recentOrder.get(b.id) || 0));

        const orderedCandidates = seededShuffle(fresh, rng).concat(stale);

        let chosen = orderedCandidates.find(c =>
          (!c.topicTag || !usedTags.has(c.topicTag)) &&
          pickStyleMatches(c)
        );
        if (!chosen) {
          chosen = orderedCandidates.find(c => !c.topicTag || !usedTags.has(c.topicTag));
        }
        if (!chosen) {
          chosen = orderedCandidates[0];
        }
        if (!chosen) break;

        picked.push(chosen);
        usedIds.add(chosen.id);
        groupCount[gKey] += 1;
        if (chosen.style === 'creative') creativeCount += 1;
        else concreteCount += 1;
        if (chosen.topicTag) usedTags.add(chosen.topicTag);
      }
    }

    const ordered = seededShuffle(picked, rng);
    // Constraints disabled in practice mode as well
    const constrainedCats = ordered;

    const seed = Math.floor(rng() * 100000);
    const gems = constrainedCats.map(cat => pickGemForCategory(cat, seed));

    const finalCategories = constrainedCats.map((cat) => {
      const enriched = mergeStaticParentsIntoDynamicTopic(cat);
      if (!externalDailyData || !externalDailyData.wikiPools) return enriched;
      return mergeExternalWordsIntoCategory(enriched, externalDailyData.wikiPools[enriched.id], null, null);
    });

    // Update ring buffer of recent practice category IDs
    const nextRecent = recentList.concat(finalCategories.map(c => c.id)).slice(-PRACTICE_RING_LIMIT);
    SafeStorage.setJSON(KEYS.RECENT_PRACTICE, nextRecent);

    return {
      dayNum: null,
      difficulty: 'normal',
      dateLabel: 'Gyakorló menet',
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
    WIKI_ENABLED: 'meddig_wiki_enabled_v1',
    RECENT_PRACTICE: 'meddig_recent_practice_cats_v1',
    DAILY_CACHE: 'meddig_daily_cache_v1'
  };

  function clearAllLocalData() {
    for (const k of Object.values(KEYS)) {
      SafeStorage.removeItem(k);
    }
    try {
      if (typeof localStorage !== 'undefined' && typeof localStorage.length === 'number') {
        const toDelete = [];
        for (let i = 0; i < localStorage.length; i++) {
          const key = localStorage.key(i);
          if (key && key.startsWith('meddig_')) toDelete.push(key);
        }
        for (const k of toDelete) {
          localStorage.removeItem(k);
        }
      }
    } catch (_) {}
    for (const k of Object.keys(memoryStore)) {
      if (k.startsWith('meddig_')) delete memoryStore[k];
    }
  }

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

  function recordDailyResult(dayNum, totalKm, rounds, stopName, isLiveToday, meta) {
    const history = getDailyHistory();
    const key = String(dayNum);
    const alreadyPlayed = Boolean(history[key]);
    const safeMeta = meta && typeof meta === 'object' ? meta : {};

    if (!alreadyPlayed) {
      history[key] = {
        dayNum,
        totalKm,
        provisionalKm: totalKm,
        finalKm: safeMeta.isFinalized ? totalKm : null,
        isFinalized: Boolean(safeMeta.isFinalized),
        finalizedAt: safeMeta.finalizedAt || null,
        isOfficial: Boolean(safeMeta.isOfficial),
        ...(typeof safeMeta.communitySubmitted === 'boolean' ? { communitySubmitted: safeMeta.communitySubmitted } : {}),
        stopName,
        rounds: rounds.map(r => ({
          catId: r.catId,
          prompt: r.prompt,
          answer: r.answer,
          canonicalKey: r.canonicalKey || null,
          userInput: r.userInput,
          tier: r.tier,
          priorTier: r.priorTier || r.tier,
          km: r.km,
          baseKm: r.baseKm,
          mult: r.mult,
          rarity: r.rarity,
          isKnownKey: Boolean(r.isKnownKey),
          isEstimated: Boolean(r.isEstimated),
          priorSource: r.priorSource || null,
          isCustom: Boolean(r.isCustom),
          isWiki: Boolean(r.isWiki),
          isWikiTopic: Boolean(r.isWikiTopic),
          isAi: Boolean(r.isAi),
          aiProvider: r.aiProvider || null,
          aiModel: r.aiModel || null,
          aiCached: Boolean(r.aiCached),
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

  function markDailyCommunitySubmitted(dayNum) {
    const history = getDailyHistory();
    const key = String(dayNum);
    if (!history || !Object.prototype.hasOwnProperty.call(history, key) || !history[key]) {
      return false;
    }
    history[key].communitySubmitted = true;
    SafeStorage.setJSON(KEYS.DAILY_HISTORY, history);
    return true;
  }

  function recalculateFinalDailyResult(savedRecord, finalPayload, resolveStopName) {
    if (!savedRecord || typeof savedRecord !== 'object' || !Array.isArray(savedRecord.rounds)) {
      return null;
    }
    const cats = (finalPayload && finalPayload.categories && typeof finalPayload.categories === 'object')
      ? finalPayload.categories
      : {};
    const provisionalKm = typeof savedRecord.provisionalKm === 'number'
      ? savedRecord.provisionalKm
      : (Number(savedRecord.totalKm) || 0);

    let finalKm = 0;
    const updatedRounds = savedRecord.rounds.map((r) => {
      if (!r || r.tier <= 0 || r.isCustom || !r.canonicalKey) {
        const keepKm = Math.max(0, Number(r && r.km) || 0);
        finalKm += keepKm;
        return { ...r };
      }

      const catFinal = Object.prototype.hasOwnProperty.call(cats, r.catId) ? cats[r.catId] : null;
      const catTotal = catFinal ? Math.max(0, Number(catFinal.total) || 0) : 0;
      const counts = (catFinal && catFinal.counts && typeof catFinal.counts === 'object') ? catFinal.counts : {};
      const hasInCounts = Object.prototype.hasOwnProperty.call(counts, r.canonicalKey);
      const canRecalc = catTotal > 0 && (r.isKnownKey === true || (!r.isWiki && hasInCounts) || hasInCounts);

      if (!canRecalc) {
        finalKm += Math.max(0, Number(r.km) || 0);
        return { ...r };
      }

      const todayHits = Math.max(0, Number(counts[r.canonicalKey]) || 0);
      const historyCounts = (catFinal.historyCounts && typeof catFinal.historyCounts === 'object')
        ? catFinal.historyCounts
        : {};
      const historyHits = Math.max(0, Number(historyCounts[r.canonicalKey]) || 0);
      const historyTotal = Math.max(0, Number(catFinal.historyTotal) || 0);
      const baseTier = Number(r.priorTier) || Number(r.tier) || 4;

      const eff = computeEffectiveRarity({
        todayHits,
        todayTotal: catTotal,
        tier: baseTier,
        historyHits,
        historyTotal
      });
      const newTier = eff.tier;
      const newBaseKm = TIERS[newTier] ? TIERS[newTier].km : (Number(r.baseKm) || 0);
      const mult = Number(r.mult) || 1;
      const newKm = Math.round(newBaseKm * mult);
      finalKm += newKm;

      return {
        ...r,
        tier: newTier,
        priorTier: baseTier,
        baseKm: newBaseKm,
        km: newKm,
        rarity: eff.pct,
        isEstimated: eff.isEstimated,
        priorSource: eff.priorSource,
        isCommunityRarity: true,
        communityHits: todayHits,
        communitySubmissions: catTotal
      };
    });

    const stopName = typeof resolveStopName === 'function'
      ? resolveStopName(finalKm)
      : savedRecord.stopName;

    return {
      provisionalKm,
      finalKm,
      stopName,
      rounds: updatedRounds
    };
  }

  function applyFinalizedDailyResult(dayNum, finalPayload, resolveStopName) {
    const history = getDailyHistory();
    const key = String(dayNum);
    const saved = history[key];
    if (!saved) {
      return { updated: false, reason: 'missing', record: null };
    }
    if (saved.isFinalized === true) {
      return {
        updated: false,
        reason: 'already_finalized',
        record: saved,
        provisionalKm: typeof saved.provisionalKm === 'number' ? saved.provisionalKm : saved.totalKm,
        finalKm: typeof saved.finalKm === 'number' ? saved.finalKm : saved.totalKm
      };
    }

    const recalc = recalculateFinalDailyResult(saved, finalPayload, resolveStopName);
    if (!recalc) {
      return { updated: false, reason: 'invalid', record: saved };
    }

    const oldTotalKm = Number(saved.totalKm) || 0;
    const oldRounds = Array.isArray(saved.rounds) ? saved.rounds : [];

    const updatedRecord = {
      ...saved,
      provisionalKm: recalc.provisionalKm,
      totalKm: recalc.finalKm,
      finalKm: recalc.finalKm,
      stopName: recalc.stopName,
      rounds: recalc.rounds,
      isFinalized: true,
      finalizedAt: (finalPayload && finalPayload.finalizedAt) || new Date().toISOString()
    };
    history[key] = updatedRecord;
    SafeStorage.setJSON(KEYS.DAILY_HISTORY, history);

    // Update aggregate stats cleanly using finalized totals & tiers
    const stats = getStats();
    stats.totalKmSum = Math.max(0, (Number(stats.totalKmSum) || 0) - oldTotalKm + recalc.finalKm);
    if (oldTotalKm >= 1200 && recalc.finalKm < 1200) {
      stats.sopronCount = Math.max(0, (Number(stats.sopronCount) || 0) - 1);
    } else if (oldTotalKm < 1200 && recalc.finalKm >= 1200) {
      stats.sopronCount = (Number(stats.sopronCount) || 0) + 1;
    }
    for (const r of oldRounds) {
      const t = (r && r.tier) || 0;
      stats.tierCounts[t] = Math.max(0, (Number(stats.tierCounts[t]) || 0) - 1);
    }
    for (const r of recalc.rounds) {
      const t = (r && r.tier) || 0;
      stats.tierCounts[t] = (Number(stats.tierCounts[t]) || 0) + 1;
    }

    let bestKm = 0;
    let bestDay = null;
    for (const entry of Object.values(history)) {
      if (!entry || typeof entry !== 'object') continue;
      const km = Number(entry.totalKm) || 0;
      if (km >= bestKm) {
        bestKm = km;
        bestDay = Number(entry.dayNum) || bestDay;
      }
    }
    stats.bestKm = bestKm;
    stats.bestDay = bestDay;
    SafeStorage.setJSON(KEYS.STATS, stats);

    return {
      updated: true,
      record: updatedRecord,
      provisionalKm: recalc.provisionalKm,
      finalKm: recalc.finalKm
    };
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
    stripParens,
    normalizeNumerals,
    stripCategorySuffixes,
    stripHungarianInflections,
    huPhoneticKey,
    getCanonicalKey,
    normalizeText,
    levenshtein,
    damerauLevenshtein,
    buildCategoryIndex,
    checkConstraint,
    applyHardConstraint,
    evaluateAnswer,
    HISTORY_MIN_SUBMISSIONS,
    computeRarityPercent,
    computeBayesianRarity,
    getTierPriorPct,
    resolvePriorPct,
    computeEffectiveRarity,
    mapRarityPctToTier,
    getSpeedInfo,
    formatHuDecimal,
    formatHuDate,
    getDateFromDayNumber,
    getDayNumber,
    getMsUntilNextBudapestMidnight,
    getCategoriesByGroup,
    seedDailyPlanHistory,
    registerOfficialDailyPuzzle,
    getOfficialDailyPuzzle,
    clearOfficialDailyPuzzles,
    loadOfficialDailyPuzzle,
    registerDailyLexicon,
    hasDailyLexiconLoaded,
    loadDailyLexicon,
    lookupDailyLexicon,
    registerPracticeLexiconManifest,
    registerPracticeLexiconBucket,
    loadPracticeLexiconManifest,
    loadPracticeLexiconForCategories,
    hasPracticeLexiconLoaded,
    lookupPracticeLexicon,
    registerStaticPriors,
    loadStaticPriors,
    buildStaticPriorsSnapshot,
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
    clearAllLocalData,
    getStats,
    getDailyHistory,
    getDailyResult,
    recordDailyResult,
    markDailyCommunitySubmitted,
    recalculateFinalDailyResult,
    applyFinalizedDailyResult,
    generateShareText
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);
