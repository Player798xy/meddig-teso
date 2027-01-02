import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const DATA_FILES = [
  'data-magyarorszag.js',
  'data-altalanos.js',
  'data-jatekos.js',
  'data-kviz.js',
  'data-boost.js'
];

const CORE_FILES = [
  ...DATA_FILES,
  'icons.js',
  'map-svg.js',
  'map-3d.js',
  'audio.js',
  'rarity-shared.js',
  'engine.js',
  'wiki-api.js'
];

function createSandbox(extraGlobals = {}) {
  const storageMap = new Map();
  const localStorageMock = {
    getItem(k) {
      return storageMap.has(String(k)) ? storageMap.get(String(k)) : null;
    },
    setItem(k, v) {
      storageMap.set(String(k), String(v));
    },
    removeItem(k) {
      storageMap.delete(String(k));
    },
    clear() {
      storageMap.clear();
    }
  };

  const sandbox = {
    console,
    Date,
    Math,
    Set,
    Map,
    WeakMap,
    Array,
    Object,
    Number,
    String,
    Boolean,
    RegExp,
    JSON,
    Error,
    Promise,
    AbortController,
    setTimeout,
    clearTimeout,
    localStorage: localStorageMock,
    ...extraGlobals
  };
  sandbox.globalThis = sandbox;
  sandbox.window = sandbox;
  vm.createContext(sandbox);

  for (const file of CORE_FILES) {
    const fullPath = path.join(__dirname, file);
    const code = fs.readFileSync(fullPath, 'utf8');
    vm.runInContext(code, sandbox, { filename: fullPath });
  }

  return sandbox;
}

const sandbox = createSandbox();
const categories = sandbox.MEDDIG_CATEGORIES;
const engine = sandbox.MeddigEngine;
const map = sandbox.MeddigMap;
const audio = sandbox.MeddigAudio;
const wiki = sandbox.MeddigWiki;

assert.ok(Array.isArray(categories), 'MEDDIG_CATEGORIES must be an array');
assert.ok(engine && typeof engine === 'object', 'MeddigEngine must be defined');
assert.ok(map && typeof map === 'object', 'MeddigMap must be defined');
assert.ok(audio && typeof audio === 'object', 'MeddigAudio must be defined');
assert.ok(wiki && typeof wiki === 'object', 'MeddigWiki must be defined');

// ---------------------------------------------------------------------------
// 1. Category & Data Integrity Tests (665 active categories)
// ---------------------------------------------------------------------------
console.log('1. Checking 665 active categories, trademark-free TIERS, & data integrity...');

assert.equal(engine.TIERS[0].name, 'Dugó az M0-son');
assert.equal(engine.TIERS[1].name, 'Gyalog');
assert.equal(engine.TIERS[2].name, 'Városi bringa');
assert.equal(engine.TIERS[3].name, 'Személyvonat');
assert.equal(engine.TIERS[4].name, 'Távolsági busz');
assert.equal(engine.TIERS[5].name, 'Villogó fehér furgon');
assert.equal(engine.TIERS[6].name, 'Fapados repülő');
assert.equal(engine.TIERS[7].name, 'VIP magánjet', 'TIERS[7].name must be VIP magánjet');
assert.equal(engine.TIERS[7].km, 220, 'TIERS[7].km must be 220');
assert.equal(engine.TIERS[7].icon, '7', 'TIERS[7].icon must be 7');

assert.ok(categories.length >= 200, `Expected >= 200 categories, got ${categories.length}`);
assert.equal(categories.length, 665, `Expected 665 categories, got ${categories.length}`);
assert.equal(categories.filter(c => c.retired).length, 0, 'All 665 static categories must be active (0 retired)');

const expectedGroups = {
  magyarorszag: 120,
  altalanos: 341,
  jatekos: 147,
  kviz: 57
};

const groupCounts = {
  magyarorszag: 0,
  altalanos: 0,
  jatekos: 0,
  kviz: 0
};

const seenIds = new Set();

for (const cat of categories) {
  assert.ok(cat.id && typeof cat.id === 'string', 'Category must have string id');
  assert.ok(!seenIds.has(cat.id), `Duplicate category id: ${cat.id}`);
  seenIds.add(cat.id);

  assert.ok(
    Object.prototype.hasOwnProperty.call(expectedGroups, cat.group),
    `Unexpected group "${cat.group}" on category ${cat.id}`
  );
  groupCounts[cat.group] += 1;

  assert.ok(cat.prompt && typeof cat.prompt === 'string', `Missing prompt on ${cat.id}`);
  assert.ok(cat.hint && typeof cat.hint === 'string', `Missing hint on ${cat.id}`);
  assert.ok(cat.topicTag && typeof cat.topicTag === 'string', `Missing topicTag on ${cat.id}`);
  assert.equal(typeof cat.person, 'boolean', `person flag must be boolean on ${cat.id}`);
  assert.ok(cat.tiers && typeof cat.tiers === 'object', `Missing tiers on ${cat.id}`);

  const normToTier = new Map();
  const validAnswerStrings = new Set();
  for (let tier = 1; tier <= 7; tier++) {
    const raw = cat.tiers[tier];
    assert.equal(typeof raw, 'string', `Tier ${tier} must be a string in ${cat.id}`);
    const items = raw.split('|').map(s => s.trim()).filter(Boolean);
    assert.ok(items.length > 0, `Tier ${tier} in ${cat.id} must have non-empty items`);

    for (const item of items) {
      validAnswerStrings.add(item);
      const norm = engine.normalizeText(item, true);
      assert.ok(norm.length > 0, `Normalized item empty for "${item}" in ${cat.id} tier ${tier}`);
      if (normToTier.has(norm)) {
        const prev = normToTier.get(norm);
        assert.fail(
          `Normalized duplicate "${norm}" (${prev.tier}: "${prev.item}" vs ${tier}: "${item}") in category ${cat.id}`
        );
      } else {
        normToTier.set(norm, { tier, item });
      }
    }
  }

  if (cat.aliases && typeof cat.aliases === 'object') {
    for (const [aliasKey, target] of Object.entries(cat.aliases)) {
      assert.ok(
        validAnswerStrings.has(target),
        `Broken alias target in ${cat.id}: "${aliasKey}" -> "${target}" not found in tiers[1..7]`
      );
    }
  }
}

for (const [grp, expected] of Object.entries(expectedGroups)) {
  assert.equal(groupCounts[grp], expected, `Group ${grp} expected ${expected} categories, got ${groupCounts[grp]}`);
}
console.log('   OK: 665 categories (120/341/147/57, all 665 active), trademark-free TIERS[7] = VIP magánjet, topicTags, unique IDs, all 7 tiers populated, 0 duplicates.');

// ---------------------------------------------------------------------------
// 2. MeddigEngine Tests (Evaluation, Constraints, Daily, Practice)
// ---------------------------------------------------------------------------
console.log('2. Running MeddigEngine tests...');

const byId = new Map(categories.map(c => [c.id, c]));

// 2a. Accent folding
{
  const catVaros = byId.get('hu_varos');
  const res1 = engine.evaluateAnswer(catVaros, 'szekesfehervar', []);
  assert.equal(res1.ok, true);
  assert.equal(res1.canonical, 'Székesfehérvár');
  assert.equal(res1.tier, 2);

  const res2 = engine.evaluateAnswer(catVaros, 'nyiregyhaza', []);
  assert.equal(res2.ok, true);
  assert.equal(res2.canonical, 'Nyíregyháza');
  assert.equal(res2.tier, 2);
}

// 2b. Fuzzy typo auto-accept & jat_edesseg everyday words + 4->5 char typo
{
  const catVaros = byId.get('hu_varos');
  const res = engine.evaluateAnswer(catVaros, 'Budapset', []);
  assert.equal(res.ok, true);
  assert.equal(res.canonical, 'Budapest');
  assert.equal(res.tier, 1);
  assert.equal(res.matchType, 'fuzzy');

  const catEdes = byId.get('jat_edesseg');
  const keksPlain = engine.evaluateAnswer(catEdes, 'keks', []);
  assert.equal(keksPlain.ok, true, '"keks" must be accepted in jat_edesseg');
  assert.equal(keksPlain.canonical, 'Keksz');

  const keksConstrained = engine.evaluateAnswer(
    { ...catEdes, hard: true, constraint: { type: 'startsWith', letter: 'K' } },
    'keks',
    []
  );
  assert.equal(keksConstrained.ok, true, '"keks" must be accepted under startsWith K');
  assert.equal(keksConstrained.canonical, 'Keksz');

  for (const [inp, expected] of [['keksz', 'Keksz'], ['csoki', 'Csokoládé'], ['fagyi', 'Fagylalt'], ['cukorka', 'Cukorka']]) {
    const r = engine.evaluateAnswer(catEdes, inp, []);
    assert.equal(r.ok, true, `"${inp}" must be accepted in jat_edesseg`);
    assert.equal(r.canonical, expected);
  }
}

// 2c. Person surname & swapped order (using kept person categories + inline fixtures)
{
  const catIro = {
    id: 'test_person_iro',
    person: true,
    tiers: { 1: 'Petőfi Sándor|Arany János|Kölcsey Ferenc' }
  };
  const rPetofi = engine.evaluateAnswer(catIro, 'Petőfi', []);
  assert.equal(rPetofi.ok, true);
  assert.equal(rPetofi.canonical, 'Petőfi Sándor');

  const rPetofiSwapped = engine.evaluateAnswer(catIro, 'Sándor Petőfi', []);
  assert.equal(rPetofiSwapped.ok, true);
  assert.equal(rPetofiSwapped.canonical, 'Petőfi Sándor');

  const rKolcsey = engine.evaluateAnswer(catIro, 'Kölcsey', []);
  assert.equal(rKolcsey.ok, true);
  assert.equal(rKolcsey.canonical, 'Kölcsey Ferenc');

  const catZeneszerzo = {
    id: 'test_person_zeneszerzo',
    person: true,
    tiers: { 1: 'Bartók Béla|Kodály Zoltán|Liszt Ferenc' }
  };
  const rBartok = engine.evaluateAnswer(catZeneszerzo, 'Bartók', []);
  assert.equal(rBartok.ok, true);
  assert.equal(rBartok.canonical, 'Bartók Béla');

  const rBartokSwapped = engine.evaluateAnswer(catZeneszerzo, 'Béla Bartók', []);
  assert.equal(rBartokSwapped.ok, true);
  assert.equal(rBartokSwapped.canonical, 'Bartók Béla');

  const catTudos = byId.get('kviz_tudos');
  const rEinstein = engine.evaluateAnswer(catTudos, 'Einstein', []);
  assert.equal(rEinstein.ok, true);
  assert.equal(rEinstein.canonical, 'Albert Einstein');

  const rEinsteinSwapped = engine.evaluateAnswer(catTudos, 'Einstein Albert', []);
  assert.equal(rEinsteinSwapped.ok, true);
  assert.equal(rEinsteinSwapped.canonical, 'Albert Einstein');

  const catSzinesz = byId.get('hu_szinesz');
  const rLatinovits = engine.evaluateAnswer(catSzinesz, 'Latinovits', []);
  assert.equal(rLatinovits.ok, true);
  assert.equal(rLatinovits.canonical, 'Latinovits Zoltán');
}

// 2d. Near-miss suggestion + strict anti-gibberish protection
{
  const catVaros = byId.get('hu_varos');
  const res = engine.evaluateAnswer(catVaros, 'Debrec', []);
  assert.equal(res.ok, false);
  assert.equal(res.reason, 'not_found');
  assert.equal(res.suggestion, 'Debrecen');

  const res2 = engine.evaluateAnswer(catVaros, 'Szombath', []);
  assert.equal(res2.ok, false);
  assert.equal(res2.reason, 'not_found');
  assert.equal(res2.suggestion, 'Szombathely');

  const res3 = engine.evaluateAnswer(catVaros, 'Bxdxpxst', []);
  assert.equal(res3.ok, false);
  assert.equal(res3.reason, 'not_found');
  assert.equal(res3.suggestion, 'Budapest');

  const gibberishInputs = ['bdol', 'sgags', 'qwzxv', 'asdf', 'zxcv', 'blxqkz', 'kjsdf', 'fghj', 'poiu', 'xyz', 'aaaa'];
  for (const cat of categories) {
    for (const bad of gibberishInputs) {
      const rBad = engine.evaluateAnswer(cat, bad, []);
      assert.equal(rBad.ok, false, `Gibberish "${bad}" must not be accepted in ${cat.id}`);
      assert.equal(rBad.suggestion, null, `Gibberish "${bad}" must not trigger false suggestion ("${rBad.suggestion}") in ${cat.id}`);
    }
  }
}

// 2e. Custom dictionary add / evaluate / remove
{
  engine.clearCustomDict();
  const catVaros = byId.get('hu_varos');
  const customWord = 'Mucsaröcsöge';

  const before = engine.evaluateAnswer(catVaros, customWord, engine.getCustomWordsForCategory('hu_varos'));
  assert.equal(before.ok, false);
  assert.equal(before.canAddCustom, true);

  assert.equal(engine.addCustomWord('hu_varos', customWord), true);
  assert.equal(engine.addCustomWord('hu_varos', 'mucsarocsoge'), false, 'Normalized duplicate custom word should be ignored');
  assert.equal(engine.getTotalCustomWordCount(), 1);

  const after = engine.evaluateAnswer(catVaros, 'mucsarocsoge', engine.getCustomWordsForCategory('hu_varos'));
  assert.equal(after.ok, true);
  assert.equal(after.canonical, customWord);
  assert.equal(after.isCustom, true);
  assert.equal(after.matchType, 'custom');
  assert.equal(after.tier, 3);

  engine.removeCustomWord('hu_varos', customWord);
  assert.equal(engine.getTotalCustomWordCount(), 0);
  assert.deepEqual(Array.from(engine.getCustomWordsForCategory('hu_varos')), []);

  const afterRemove = engine.evaluateAnswer(catVaros, customWord, engine.getCustomWordsForCategory('hu_varos'));
  assert.equal(afterRemove.ok, false);
}

// 2f. Speed multiplier boundaries (0s, 5s, 12s, 20s, 24s)
{
  assert.equal(engine.getSpeedInfo(0).mult, 1.3);
  assert.equal(engine.getSpeedInfo(5).mult, 1.3);
  assert.equal(engine.getSpeedInfo(5.01).mult, 1.15);
  assert.equal(engine.getSpeedInfo(12).mult, 1.15);
  assert.equal(engine.getSpeedInfo(12.01).mult, 1.0);
  assert.equal(engine.getSpeedInfo(20).mult, 1.0);
  assert.equal(engine.getSpeedInfo(20.01).mult, 0.9);
  assert.equal(engine.getSpeedInfo(24).mult, 0.9);
}

// 2g. checkConstraint unit tests & evaluateAnswer constraint enforcement
{
  assert.equal(engine.checkConstraint('Budapest', null).ok, true);

  const sw = { type: 'startsWith', letter: 'B' };
  assert.equal(engine.checkConstraint('Budapest', sw).ok, true);
  const swFail = engine.checkConstraint('Debrecen', sw);
  assert.equal(swFail.ok, false);
  assert.ok(swFail.msg.includes('B'));

  const ml = { type: 'minLength', min: 9 };
  assert.equal(engine.checkConstraint('Székesfehérvár', ml).ok, true);
  const mlFail = engine.checkConstraint('Eger', ml);
  assert.equal(mlFail.ok, false);
  assert.ok(mlFail.msg.includes('9'));

  const ex = { type: 'exclude', banned: ['Budapest', 'Debrecen'] };
  assert.equal(engine.checkConstraint('Szeged', ex).ok, true);
  const exFail = engine.checkConstraint('budapest', ex);
  assert.equal(exFail.ok, false);
  assert.ok(exFail.msg.includes('tiltólistán'));

  const catVaros = byId.get('hu_varos');
  const constrainedCat = { ...catVaros, hard: true, constraint: sw };
  const rej = engine.evaluateAnswer(constrainedCat, 'Debrecen', []);
  assert.equal(rej.ok, false);
  assert.equal(rej.reason, 'constraint_failed');
  assert.equal(rej.canAddCustom, false);
  const acc = engine.evaluateAnswer(constrainedCat, 'Budapest', []);
  assert.equal(acc.ok, true);
  assert.equal(acc.canonical, 'Budapest');
}

// 2g2. Hungarian morphology, compact spacing, numerals, & canonicalKey
{
  const catEtel = byId.get('hu_etel');
  const rCompact = engine.evaluateAnswer(catEtel, 'rakottkrumpli', []);
  assert.equal(rCompact.ok, true);
  assert.equal(rCompact.canonical, 'Rakott krumpli');
  assert.equal(rCompact.canonicalKey, 'norm:rakott krumpli');

  const catFoci = byId.get('jat_fociklub');
  const rFociSpace = engine.evaluateAnswer(catFoci, 'ferenc varos', []);
  assert.equal(rFociSpace.ok, true);
  const rFociSuffix = engine.evaluateAnswer(catFoci, 'Ferencváros FC', []);
  assert.equal(rFociSuffix.ok, true);
  assert.equal(rFociSpace.canonicalKey, rFociSuffix.canonicalKey);

  const catVarmegye = {
    id: 'test_varmegye_suffix',
    person: false,
    tiers: { 1: 'Pest|Baranya|Bács-Kiskun' }
  };
  const rMegye = engine.evaluateAnswer(catVarmegye, 'Pest vármegye', []);
  assert.equal(rMegye.ok, true);
  assert.equal(rMegye.canonical, 'Pest');

  const catFolyo = byId.get('hu_folyo_to');
  const rFolyo = engine.evaluateAnswer(catFolyo, 'Duna folyó', []);
  assert.equal(rFolyo.ok, true);
  assert.equal(rFolyo.canonical, 'Duna');

  const catGyumolcs = byId.get('alt_gyumolcs_zoldseg');
  const rPlural1 = engine.evaluateAnswer(catGyumolcs, 'almák', []);
  assert.equal(rPlural1.ok, true);
  assert.equal(rPlural1.canonical, 'Alma');

  const catAllat = byId.get('alt_allat');
  const rPlural2 = engine.evaluateAnswer(catAllat, 'tigrisek', []);
  assert.equal(rPlural2.ok, true);
  assert.equal(rPlural2.canonical, 'Tigris');

  const catKiraly = {
    id: 'test_roman_numerals',
    person: true,
    tiers: { 1: 'II. Rákóczi Ferenc|IV. Béla|I. István' }
  };
  const rRoman1 = engine.evaluateAnswer(catKiraly, '2. Rákóczi Ferenc', []);
  assert.equal(rRoman1.ok, true);
  assert.equal(rRoman1.canonical, 'II. Rákóczi Ferenc');

  const rRoman2 = engine.evaluateAnswer(catKiraly, '4. Béla', []);
  assert.equal(rRoman2.ok, true);
  assert.equal(rRoman2.canonical, 'IV. Béla');

  const catUr = {
    id: 'test_apollo_dash',
    person: false,
    tiers: { 1: 'Apollo–11|Voyager–1|Szputnyik–1' }
  };
  const rApollo = engine.evaluateAnswer(catUr, 'Apollo 11', []);
  assert.equal(rApollo.ok, true);
  assert.equal(rApollo.canonical, 'Apollo–11');

  // stripParens defense in checkConstraint
  assert.equal(engine.checkConstraint('Mór (település)', { type: 'minLength', min: 9 }).ok, false);
  assert.equal(engine.checkConstraint('Székesfehérvár (település)', { type: 'minLength', min: 9 }).ok, true);
}

// 2h. Daily puzzle 20-day anti-repeat, topicTag uniqueness, basic cap (<=2/day), no retired, & 0 constraints
{
  const lastSeenDay = new Map();
  for (let day = 1; day <= 60; day++) {
    const puzzle = engine.getDailyPuzzle(day);
    assert.equal(puzzle.dayNum, day);
    assert.equal(puzzle.categories.length, 8, `Day ${day} should have 8 categories`);
    assert.equal(puzzle.gems.length, 8, `Day ${day} should have 8 gems`);

    const dayGroupCounts = { magyarorszag: 0, altalanos: 0, jatekos: 0, kviz: 0 };
    const dayIds = new Set();
    const dayTags = new Set();
    let hardCount = 0;
    let basicCount = 0;

    for (let i = 0; i < puzzle.categories.length; i++) {
      const c = puzzle.categories[i];
      assert.ok(!c.retired, `Retired category ${c.id} must never be picked on day ${day}`);
      dayGroupCounts[c.group] += 1;
      if (c.basic) basicCount += 1;
      assert.ok(!dayIds.has(c.id), `Duplicate category ${c.id} within day ${day}`);
      dayIds.add(c.id);
      if (c.topicTag) {
        assert.ok(!dayTags.has(c.topicTag), `Duplicate topicTag "${c.topicTag}" within day ${day}`);
        dayTags.add(c.topicTag);
      }
      if (lastSeenDay.has(c.id)) {
        const gap = day - lastSeenDay.get(c.id);
        assert.ok(gap >= 20, `Category ${c.id} repeated too soon on day ${day} (gap=${gap}, expected >= 20)`);
      }
      lastSeenDay.set(c.id, day);
      assert.ok(puzzle.gems[i] && puzzle.gems[i].answer, `Missing gem for ${c.id} on day ${day}`);

      if (c.hard || c.constraint) {
        hardCount += 1;
      }
    }

    assert.equal(hardCount, 0, `Day ${day} expected 0 constrained rounds, got ${hardCount}`);
    assert.ok(dayGroupCounts.altalanos + dayGroupCounts.jatekos >= 5 && dayGroupCounts.altalanos + dayGroupCounts.jatekos <= 6, `Day ${day} expected 5-6 altalanos+jatekos, got ${dayGroupCounts.altalanos + dayGroupCounts.jatekos}`);
    assert.ok(dayGroupCounts.magyarorszag >= 1 && dayGroupCounts.magyarorszag <= 2, `Day ${day} expected 1-2 magyarorszag, got ${dayGroupCounts.magyarorszag}`);
    assert.ok(dayGroupCounts.kviz >= 0 && dayGroupCounts.kviz <= 1, `Day ${day} expected 0-1 kviz, got ${dayGroupCounts.kviz}`);
    assert.equal(puzzle.categories.filter(c => c.isWikiTopic).length, 0, `Day ${day} expected 0 forced wiki topics`);
  }
}

// 2i. Practice puzzle (constraint-free, no retired) + anti-repeat ring buffer + Hungarian lakes dictionary
{
  const catFolyo = byId.get('hu_folyo_to');
  for (const lakeInput of ['feneketlen to', 'Feneketlen-tó', 'naplas to', 'lupa to', 'bokodi to']) {
    const lakeRes = engine.evaluateAnswer(catFolyo, lakeInput, []);
    assert.equal(lakeRes.ok, true, `hu_folyo_to must accept "${lakeInput}" from local dictionary`);
  }

  engine.SafeStorage.removeItem(engine.KEYS.RECENT_PRACTICE);
  const normalPractice = engine.getPracticePuzzle('normal');
  assert.equal(normalPractice.difficulty, 'normal');
  assert.equal(normalPractice.categories.length, 8);
  assert.equal(normalPractice.categories.filter(c => c.hard || c.constraint).length, 0);
  assert.equal(normalPractice.categories.filter(c => c.retired).length, 0);
  const recentAfter1 = engine.SafeStorage.getJSON(engine.KEYS.RECENT_PRACTICE, []);
  assert.equal(recentAfter1.length, 8, 'Practice ring buffer should record 8 category IDs');

  const normalPractice2 = engine.getPracticePuzzle('normal');
  const set1 = new Set(normalPractice.categories.map(c => c.id));
  const overlap = normalPractice2.categories.filter(c => set1.has(c.id));
  assert.equal(overlap.length, 0, 'Consecutive practice puzzles must not repeat categories while fresh pool exists');

  const hardPractice = engine.getPracticePuzzle('hard');
  assert.equal(hardPractice.categories.length, 8);
  assert.equal(hardPractice.categories.filter(c => c.hard || c.constraint).length, 0, 'Practice must never apply constraints even if invoked with hard');
  assert.equal(hardPractice.categories.filter(c => c.retired).length, 0, 'Practice must never pick retired categories');
  for (let i = 0; i < hardPractice.categories.length; i++) {
    const c = hardPractice.categories[i];
    const gem = hardPractice.gems[i];
    assert.ok(gem && gem.answer, `Missing gem in practice for ${c.id}`);
  }
}

// 2j. External daily-questions.json v3 integration (pools + 56 dynamic Wikipedia topics + 20-day anti-repeat)
{
  const dailyJsonPath = path.join(__dirname, 'daily-questions.json');
  if (fs.existsSync(dailyJsonPath)) {
    const dailyJson = JSON.parse(fs.readFileSync(dailyJsonPath, 'utf8'));
    assert.ok(dailyJson.version >= 3, `daily-questions.json must be version >= 3, got ${dailyJson.version}`);
    assert.ok(dailyJson.wikiPools && Object.keys(dailyJson.wikiPools).length >= 30, 'daily-questions.json must have >= 30 wikiPools');
    assert.ok(Array.isArray(dailyJson.dynamicTopics) && dailyJson.dynamicTopics.length >= 48, `daily-questions.json must have >= 48 dynamicTopics, got ${dailyJson.dynamicTopics && dailyJson.dynamicTopics.length}`);
    assert.ok(dailyJson.days && Object.keys(dailyJson.days).length >= 14, 'daily-questions.json must have >= 14 scheduled days');

    engine.registerExternalDailyData(dailyJson);
    assert.equal(engine.getExternalDailyData(), dailyJson);
    const sampleDay = Number(Object.keys(dailyJson.days)[0]);
    const extPuzzle = engine.getDailyPuzzle(sampleDay);
    assert.ok(extPuzzle.featuredNote && extPuzzle.featuredNote.length > 0, 'External daily puzzle should surface featuredNote');
    const topicCount = extPuzzle.categories.filter(c => c.isWikiTopic).length;
    assert.equal(topicCount, 0, `Daily puzzle expected 0 forced dynamic Wikipedia topics, got ${topicCount}`);

    // Verify 20-day anti-repeat WITH external data loaded across 45 days
    const extLastSeen = new Map();
    for (let d = 1; d <= 45; d++) {
      const p = engine.getDailyPuzzle(d);
      for (const c of p.categories) {
        if (extLastSeen.has(c.id)) {
          const gap = d - extLastSeen.get(c.id);
          assert.ok(gap >= 20, `With external data, ${c.id} repeated on day ${d} (gap=${gap}, expected >= 20)`);
        }
        extLastSeen.set(c.id, d);
      }
    }

    const pNorm = engine.getPracticePuzzle('normal');
    const pHard = engine.getPracticePuzzle('hard');
    assert.equal(pNorm.categories.filter(c => c.isWikiTopic).length, 0, 'Normal practice expected 0 forced Wikipedia topics');
    assert.equal(pHard.categories.filter(c => c.isWikiTopic).length, 0, 'Hard practice expected 0 forced Wikipedia topics');

    engine.registerExternalDailyData(null);
  }
}

console.log('   OK: All MeddigEngine v2 assertions passed.');

// ---------------------------------------------------------------------------
// 3. MeddigMap Tests
// ---------------------------------------------------------------------------
console.log('3. Running MeddigMap tests...');

assert.equal(map.MAP_W, 680);
assert.equal(map.MAP_H, 420);
assert.equal(map.STOPS.length, 15, 'Expected 15 map stops');
assert.equal(map.STOPS[0].name, 'Záhony');
assert.equal(map.STOPS[0].km, 0);
assert.equal(map.STOPS[map.STOPS.length - 1].name, 'Sopron');
assert.equal(map.STOPS[map.STOPS.length - 1].km, 1200);

for (let i = 0; i < map.STOPS.length; i++) {
  const s = map.STOPS[i];
  assert.ok(s.x > 0 && s.x < 680, `Stop ${s.name} x=${s.x} out of viewBox width 0..680`);
  assert.ok(s.y > 0 && s.y < 420, `Stop ${s.name} y=${s.y} out of viewBox height 0..420`);
  const [px, py] = map.project(s.lat, s.lon);
  assert.equal(s.x, px, `Stop ${s.name} x mismatch`);
  assert.equal(s.y, py, `Stop ${s.name} y mismatch`);
  if (i > 0) {
    assert.ok(
      s.km > map.STOPS[i - 1].km,
      `Stop km not strictly monotonic at ${s.name} (${s.km} <= ${map.STOPS[i - 1].km})`
    );
  }
}

const p0 = map.getPointAtKm(0);
assert.equal(p0.x, map.STOPS[0].x);
assert.equal(p0.y, map.STOPS[0].y);
assert.equal(p0.stopIndex, 0);

for (let i = 0; i < map.STOPS.length - 1; i++) {
  const a = map.STOPS[i];
  const b = map.STOPS[i + 1];
  const midKm = (a.km + b.km) / 2;
  const pMid = map.getPointAtKm(midKm);
  assert.equal(pMid.stopIndex, i);
  assert.ok(Math.abs(pMid.x - (a.x + b.x) / 2) <= 0.15, `Midpoint x mismatch between ${a.name} and ${b.name}`);
  assert.ok(Math.abs(pMid.y - (a.y + b.y) / 2) <= 0.15, `Midpoint y mismatch between ${a.name} and ${b.name}`);
}

const pEnd = map.getPointAtKm(1200);
const sopron = map.STOPS[map.STOPS.length - 1];
assert.equal(pEnd.x, sopron.x);
assert.equal(pEnd.y, sopron.y);
assert.equal(pEnd.stopIndex, 14);

const p1350 = map.getPointAtKm(1350);
const p1500 = map.getPointAtKm(1500);
assert.equal(p1350.stopIndex, 14);
assert.equal(p1500.stopIndex, 14);
assert.ok(p1350.x < sopron.x && p1350.y < sopron.y, 'km > 1200 should extend NW from Sopron');
assert.ok(p1500.x < p1350.x && p1500.y < p1350.y, 'km 1500 should extend further NW than km 1350');
assert.ok(p1500.x > 0 && p1500.y > 0, 'Extended pin at 1500 km must stay inside viewBox');

const alpokStatus = map.getStopStatusForKm(1500);
assert.ok(alpokStatus.milestoneQuip.includes('magánjet'), 'Alpok milestone quip should reference VIP magánjet');

const svgSample = map.renderMapSvg(500, { vehicleEmoji: '7', idPrefix: 'test' });
assert.ok(svgSample.includes('viewBox="0 0 680 420"'));
assert.ok(svgSample.includes('>7<'));

console.log('   OK: All MeddigMap assertions passed.');

// ---------------------------------------------------------------------------
// 3b. MeddigMap3D Tests
// ---------------------------------------------------------------------------
console.log('3b. Running MeddigMap3D tests...');

const map3d = sandbox.MeddigMap3D;
assert.ok(map3d && typeof map3d === 'object', 'MeddigMap3D must be defined');

{
  const up0 = map3d.getUpcomingStops(0, 3);
  assert.equal(up0.length, 3);
  assert.equal(up0[0].name, 'Nyíregyháza');
  assert.equal(up0[0].remainingKm, 70);
  assert.equal(up0[1].name, 'Debrecen');
  assert.equal(up0[1].remainingKm, 140);
  assert.equal(up0[2].name, 'Eger');
  assert.equal(up0[2].remainingKm, 240);

  const up156 = map3d.getUpcomingStops(156, 3);
  assert.equal(up156.length, 3);
  assert.equal(up156[0].name, 'Eger');
  assert.equal(up156[0].remainingKm, 84);
  assert.equal(up156[1].name, 'Szolnok');
  assert.equal(up156[1].remainingKm, 184);
  assert.equal(up156[2].name, 'Szeged');
  assert.equal(up156[2].remainingKm, 284);

  const zWorld = map3d.latLonToWorld(map.STOPS[0].lat, map.STOPS[0].lon);
  const s0 = map3d.getSplinePointAtKm(0);
  assert.equal(s0.wx, zWorld[0]);
  assert.equal(s0.wy, zWorld[1]);

  const sopStop = map.STOPS[map.STOPS.length - 1];
  const sopWorld = map3d.latLonToWorld(sopStop.lat, sopStop.lon);
  const s1200 = map3d.getSplinePointAtKm(1200);
  assert.equal(s1200.wx, sopWorld[0]);
  assert.equal(s1200.wy, sopWorld[1]);

  const s1450 = map3d.getSplinePointAtKm(1450);
  assert.ok(s1450.wx < sopWorld[0] && s1450.wy < sopWorld[1], 'Spline past 1200 km must extend NW from Sopron');

  const proj = map3d.project3D(0, 0, 14, { tx: 0, ty: 0, dist: 500, pitch: 0.7, yaw: 0, focal: 600 }, 800, 500);
  assert.ok(Number.isFinite(proj.sx) && Number.isFinite(proj.sy) && Number.isFinite(proj.scale), 'project3D coordinates must be finite');
  assert.ok(proj.depth > 0, 'project3D depth must be positive');
}

console.log('   OK: All MeddigMap3D assertions passed.');

// ---------------------------------------------------------------------------
// 4. MeddigWiki Tests (248-category hints, Wikidata hybrid, clshow=!hidden, stripParens)
// ---------------------------------------------------------------------------
console.log('4. Running MeddigWiki tests...');

assert.ok(wiki.WIKI_CATEGORY_HINTS && typeof wiki.WIKI_CATEGORY_HINTS === 'object');
const hintKeys = Object.keys(wiki.WIKI_CATEGORY_HINTS);
assert.ok(hintKeys.length >= 248, `Expected >= 248 WIKI_CATEGORY_HINTS entries, got ${hintKeys.length}`);

for (const cat of categories) {
  const hints = wiki.WIKI_CATEGORY_HINTS[cat.id] || cat.wikiHints;
  assert.ok(Array.isArray(hints) && hints.length >= 4, `Missing or too few WIKI_CATEGORY_HINTS / inline wikiHints for ${cat.id}`);
  for (const h of hints) {
    assert.ok(typeof h === 'string' && h.trim().length > 0, `Empty hint string in ${cat.id}`);
  }
}

assert.equal(wiki.isEnabled(), true);
assert.equal(wiki.setEnabled(false), false);
assert.equal(wiki.isEnabled(), false);
assert.equal(wiki.toggleEnabled(), true);
assert.equal(wiki.isEnabled(), true);

assert.equal(wiki.mapViewsToTier(15000), 1);
assert.equal(wiki.mapViewsToTier(6000), 2);
assert.equal(wiki.mapViewsToTier(2500), 3);
assert.equal(wiki.mapViewsToTier(1000), 4);
assert.equal(wiki.mapViewsToTier(400), 5);
assert.equal(wiki.mapViewsToTier(150), 6);
assert.equal(wiki.mapViewsToTier(80), 7);

assert.equal(wiki.mapEnViewsToTier(300000), 1);
assert.equal(wiki.mapEnViewsToTier(120000), 2);
assert.equal(wiki.mapEnViewsToTier(50000), 3);
assert.equal(wiki.mapEnViewsToTier(20000), 4);
assert.equal(wiki.mapEnViewsToTier(7000), 5);
assert.equal(wiki.mapEnViewsToTier(2000), 6);
assert.equal(wiki.mapEnViewsToTier(500), 7);

// Async lookup tests (disabled, offline, HU hit + constraint, wrong_category, EN fallback)
{
  wiki.setEnabled(false);
  const disabledRes = await wiki.lookupAnswer(byId.get('hu_varos'), 'Abádszalók');
  assert.equal(disabledRes.ok, false);
  assert.equal(disabledRes.reason, 'disabled');
  wiki.setEnabled(true);

  const mockSandbox = createSandbox({
    fetch: async (url) => {
      const sUrl = String(url);
      if (sUrl.includes('hu.wikipedia.org/w/api.php')) {
        if (sUrl.includes('Pizza')) {
          return {
            ok: true,
            async json() {
              return {
                query: {
                  pages: {
                    '999': {
                      pageid: 999,
                      ns: 0,
                      index: 1,
                      title: 'Pizza',
                      length: 9000,
                      extract: 'A pizza olasz eredetű kelt tésztás étel.',
                      categories: [{ title: 'Kategória:Olasz ételek' }]
                    }
                  }
                }
              };
            }
          };
        }
        if (sUrl.includes('Moonlight')) {
          return { ok: true, async json() { return { query: { pages: { '-1': { ns: 0, title: 'Moonlight', missing: '' } } } }; } };
        }
        return {
          ok: true,
          async json() {
            return {
              query: {
                pages: {
                  '19582': {
                    pageid: 19582,
                    ns: 0,
                    index: 1,
                    title: 'Abádszalók',
                    length: 12000,
                    extract: 'Abádszalók város Jász-Nagykun-Szolnok vármegyében, a Kunhegyesi járásban.',
                    categories: [{ title: 'Kategória:Magyarország városai' }]
                  }
                }
              }
            };
          }
        };
      }
      if (sUrl.includes('en.wikipedia.org/w/api.php')) {
        if (sUrl.includes('Pizza')) {
          return {
            ok: true,
            async json() {
              return {
                query: {
                  pages: {
                    '24768': {
                      pageid: 24768,
                      ns: 0,
                      index: 1,
                      title: 'Pizza',
                      length: 40000,
                      extract: 'Pizza is an Italian dish.',
                      categories: [{ title: 'Category:Italian cuisine' }]
                    }
                  }
                }
              };
            }
          };
        }
        return {
          ok: true,
          async json() {
            return {
              query: {
                pages: {
                  '64415111': {
                    pageid: 64415111,
                    ns: 0,
                    index: 1,
                    title: 'Moonlight',
                    length: 45000,
                    extract: 'Moonlight is a 2016 American coming-of-age drama film directed by Barry Jenkins.',
                    categories: [{ title: 'Category:Best Picture Academy Award winners' }]
                  }
                }
              }
            };
          }
        };
      }
      if (sUrl.includes('wikimedia.org/api/rest_v1/metrics/pageviews/')) {
        if (sUrl.includes('en.wikipedia')) {
          return { ok: true, async json() { return { items: [{ views: 45000 }] }; } };
        }
        return {
          ok: true,
          async json() {
            return { items: [{ views: 110 }] };
          }
        };
      }
      throw new Error('Unexpected fetch url: ' + url);
    }
  });

  const catVaros = byId.get('hu_varos');
  const hit = await mockSandbox.MeddigWiki.lookupAnswer(catVaros, 'Abádszalók');
  assert.equal(hit.ok, true);
  assert.equal(hit.canonical, 'Abádszalók');
  assert.equal(hit.tier, 7);
  assert.equal(hit.isWiki, true);
  assert.equal(hit.wikiLang, 'hu');
  assert.equal(hit.wikiViews, 110);
  assert.ok(hit.wikiUrl.startsWith('https://hu.wikipedia.org/wiki/'));

  const wrongCatRes = await mockSandbox.MeddigWiki.lookupAnswer(byId.get('alt_eu_fovaros'), 'Pizza');
  assert.equal(wrongCatRes.ok, false);
  assert.equal(wrongCatRes.reason, 'wrong_category');
  assert.equal(wrongCatRes.foundTitle, 'Pizza');
  assert.ok(wrongCatRes.rejectMsg && wrongCatRes.rejectMsg.includes('Pizza'));

  const enHit = await mockSandbox.MeddigWiki.lookupAnswer({ id: 'jat_oscar_film', group: 'jatekos', prompt: 'Oscar-díjas film', person: false, wikiHints: ['oscar-dijas', 'film'], enWikiHints: ['academy award', 'best picture', 'film'] }, 'Moonlight');
  assert.equal(enHit.ok, true);
  assert.equal(enHit.wikiLang, 'en');
  assert.equal(enHit.tier, 3);
  assert.ok(enHit.wikiUrl.startsWith('https://en.wikipedia.org/wiki/'));

  const blocked = await mockSandbox.MeddigWiki.lookupAnswer(
    { ...catVaros, hard: true, constraint: { type: 'startsWith', letter: 'Z' } },
    'Abádszalók'
  );
  assert.equal(blocked.ok, false);
  assert.equal(blocked.reason, 'constraint_failed');

  // New v4 Wiki tests: clshow=!hidden, stripParens before checkConstraint, Wikidata alias hit, session cache
  let seenClShowHidden = false;
  let fetchCalls = 0;
  const hybridSandbox = createSandbox({
    fetch: async (url) => {
      fetchCalls += 1;
      const sUrl = String(url);
      if (sUrl.includes('hu.wikipedia.org/w/api.php')) {
        assert.ok(sUrl.includes('clshow=!hidden'), 'Wikipedia query must include clshow=!hidden');
        seenClShowHidden = true;
        if (sUrl.includes('M%C3%B3r')) {
          return {
            ok: true,
            async json() {
              return {
                query: {
                  pages: {
                    '777': {
                      pageid: 777,
                      ns: 0,
                      index: 1,
                      title: 'Mór (település)',
                      length: 9500,
                      pageprops: { wikibase_item: 'Q854994' },
                      extract: 'Mór város Fejér vármegyében.',
                      categories: [{ title: 'Kategória:Magyarország városai' }]
                    }
                  }
                }
              };
            }
          };
        }
        if (sUrl.includes('Ferencv%C3%A1rosi')) {
          return {
            ok: true,
            async json() {
              return {
                query: {
                  pages: {
                    '888': {
                      pageid: 888,
                      ns: 0,
                      index: 1,
                      title: 'Ferencvárosi TC',
                      length: 25000,
                      pageprops: { wikibase_item: 'Q208396' },
                      extract: 'A Ferencvárosi Torna Club magyar sportegyesület és futballklub.',
                      categories: [{ title: 'Kategória:Magyar labdarúgócsapatok' }]
                    }
                  }
                }
              };
            }
          };
        }
        return { ok: true, async json() { return { query: { pages: { '-1': { ns: 0, title: 'x', missing: '' } } } }; } };
      }
      if (sUrl.includes('www.wikidata.org/w/api.php')) {
        if (sUrl.includes('wbsearchentities')) {
          return {
            ok: true,
            async json() {
              return {
                search: [{ id: 'Q208396', label: 'Ferencvárosi TC', aliases: ['Fradi', 'FTC'] }]
              };
            }
          };
        }
        if (sUrl.includes('wbgetentities')) {
          return {
            ok: true,
            async json() {
              return {
                entities: {
                  Q208396: {
                    id: 'Q208396',
                    sitelinks: { huwiki: { title: 'Ferencvárosi TC' } },
                    claims: {
                      P31: [{ mainsnak: { datavalue: { value: { id: 'Q476028' } } } }]
                    }
                  }
                }
              };
            }
          };
        }
      }
      if (sUrl.includes('wikimedia.org/api/rest_v1/metrics/pageviews/')) {
        return { ok: true, async json() { return { items: [{ views: 900 }] }; } };
      }
      throw new Error('Unexpected hybrid fetch url: ' + url);
    }
  });

  // stripParens before minLength constraint ("Mór (település)" -> "Mór", 3 chars < 9!)
  const morBlocked = await hybridSandbox.MeddigWiki.lookupAnswer(
    { ...catVaros, hard: true, constraint: { type: 'minLength', min: 9 } },
    'Mór'
  );
  assert.equal(morBlocked.ok, false, 'Mór (település) must fail minLength: 9 after stripping parens');
  assert.equal(morBlocked.reason, 'constraint_failed');
  assert.equal(morBlocked.canonical, 'Mór');

  const morOk = await hybridSandbox.MeddigWiki.lookupAnswer(catVaros, 'Mór');
  assert.equal(morOk.ok, true);
  assert.equal(morOk.canonical, 'Mór');
  assert.equal(morOk.canonicalKey, 'wd:Q854994');
  assert.equal(seenClShowHidden, true);

  // Wikidata alias match ("Fradi" -> Q208396 -> "Ferencvárosi TC")
  const fradiRes = await hybridSandbox.MeddigWiki.lookupAnswer(byId.get('jat_fociklub'), 'Fradi');
  assert.equal(fradiRes.ok, true, 'Wikidata alias "Fradi" should resolve to Ferencvárosi TC');
  assert.equal(fradiRes.canonical, 'Ferencvárosi TC');
  assert.equal(fradiRes.canonicalKey, 'wd:Q208396');

  // Session cache check: second call must not trigger any fetch
  const callsBeforeCache = fetchCalls;
  const fradiCached = await hybridSandbox.MeddigWiki.lookupAnswer(byId.get('jat_fociklub'), 'Fradi');
  assert.equal(fradiCached.canonical, 'Ferencvárosi TC');
  assert.equal(fetchCalls, callsBeforeCache, 'Cached lookup must not make network calls');

  // Regression test: Feneketlen-tó must be accepted via Kategória:Budapest tavai + multi-sentence intro + Wikidata Q3253281
  const fenekSandbox = createSandbox({
    fetch: async (url) => {
      if (url.includes('hu.wikipedia.org/w/api.php')) {
        return {
          ok: true,
          async json() {
            return {
              batchcomplete: true,
              query: {
                pages: {
                  '485631': {
                    pageid: 485631,
                    ns: 0,
                    index: 1,
                    title: 'Feneketlen-tó',
                    length: 5400,
                    categories: [
                      { ns: 14, title: 'Kategória:Budapest XI. kerülete' },
                      { ns: 14, title: 'Kategória:Budapest tavai' }
                    ],
                    extract: 'A Feneketlen-tó Budapest XI. kerületében található, Újbuda belvárosában, Szentimrevárosban. A Villányi út és a Kosztolányi Dezső tér között elhelyezkedő mesterséges állóvíz felülnézetből elnyújtott formájú.',
                    pageprops: { wikibase_item: 'Q736408' }
                  }
                }
              }
            };
          }
        };
      }
      if (url.includes('www.wikidata.org/w/api.php') && url.includes('wbgetentities')) {
        return {
          ok: true,
          async json() {
            return {
              entities: {
                Q736408: {
                  id: 'Q736408',
                  claims: {
                    P31: [{ mainsnak: { datavalue: { value: { id: 'Q3253281' } } } }],
                    P17: [{ mainsnak: { datavalue: { value: { id: 'Q28' } } } }]
                  }
                }
              }
            };
          }
        };
      }
      if (url.includes('wikimedia.org/api/rest_v1/metrics/pageviews')) {
        return {
          ok: true,
          async json() {
            return { items: [{ views: 1400 }] };
          }
        };
      }
      return { ok: false, async json() { return {}; } };
    }
  });
  const fenekRes = await fenekSandbox.MeddigWiki.lookupAnswer(byId.get('hu_folyo_to'), 'feneketlen to');
  assert.equal(fenekRes.ok, true, 'Feneketlen-tó must be accepted by live Wikipedia + Wikidata validation');
  assert.equal(fenekRes.canonical, 'Feneketlen-tó');
  assert.equal(fenekRes.canonicalKey, 'wd:Q736408');

  const offlineSandbox = createSandbox({
    fetch: async () => {
      throw new Error('Network offline');
    }
  });
  const offRes = await offlineSandbox.MeddigWiki.lookupAnswer(catVaros, 'Abádszalók');
  assert.equal(offRes.ok, false);
  assert.equal(offRes.reason, 'offline');

  // Strict entity-type, century, country, exclusion & acronym regression tests
  const strictSandbox = createSandbox({
    fetch: async (url) => {
      const sUrl = String(url);
      if (sUrl.includes('en.wikipedia.org/w/api.php')) {
        if (sUrl.includes('Real%20Madrid')) {
          return {
            ok: true,
            async json() {
              return {
                query: {
                  pages: {
                    '26413': {
                      pageid: 26413,
                      ns: 0,
                      index: 1,
                      title: 'Real Madrid CF',
                      length: 120000,
                      pageprops: { wikibase_item: 'Q8682' },
                      extract: 'Real Madrid Club de Fútbol is a Spanish professional association football club based in Madrid.',
                      categories: [{ title: 'Category:Football clubs in Spain' }]
                    }
                  }
                }
              };
            }
          };
        }
        if (sUrl.includes('Valencia')) {
          return {
            ok: true,
            async json() {
              return {
                query: {
                  pages: {
                    '32651': {
                      pageid: 32651,
                      ns: 0,
                      index: 1,
                      title: 'Valencia',
                      length: 80000,
                      pageprops: { wikibase_item: 'Q8818' },
                      extract: 'Valencia is the capital of the autonomous community of Valencia and the third-most populated city in Spain.',
                      categories: [{ title: 'Category:Cities in Spain' }]
                    }
                  }
                }
              };
            }
          };
        }
        if (sUrl.includes('Ferrari')) {
          return {
            ok: true,
            async json() {
              return {
                query: {
                  pages: {
                    '11223': {
                      pageid: 11223,
                      ns: 0,
                      index: 1,
                      title: 'Ferrari',
                      length: 65000,
                      pageprops: { wikibase_item: 'Q27586' },
                      extract: 'Ferrari S.p.A. is an Italian luxury sports car manufacturer based in Maranello, Italy.',
                      categories: [{ title: 'Category:Car manufacturers of Italy' }]
                    }
                  }
                }
              };
            }
          };
        }
        if (sUrl.includes('keks')) {
          return {
            ok: true,
            async json() {
              return {
                query: {
                  pages: {
                    '55123': {
                      pageid: 55123,
                      ns: 0,
                      index: 1,
                      title: 'KEKS',
                      length: 4000,
                      pageprops: { wikibase_item: 'Q6328056' },
                      extract: 'KEKS is a radio station licensed to Olpe, Kansas.',
                      categories: [{ title: 'Category:Radio stations in Kansas' }]
                    }
                  }
                }
              };
            }
          };
        }
        return { ok: true, async json() { return { query: { pages: { '-1': { ns: 0, title: 'x', missing: '' } } } }; } };
      }
      if (sUrl.includes('hu.wikipedia.org/w/api.php')) {
        if (sUrl.includes('Zr%C3%ADnyi')) {
          return {
            ok: true,
            async json() {
              return {
                query: {
                  pages: {
                    '1001': {
                      pageid: 1001,
                      ns: 0,
                      index: 1,
                      title: 'Zrínyi Miklós',
                      length: 30000,
                      pageprops: { wikibase_item: 'Q227494' },
                      extract: 'Gróf Zrínyi Miklós (Csáktornya, 1620. május 3. – Zrínyifalva, 1664. november 18.) horvát bán, magyar költő és hadvezér.',
                      categories: [
                        { title: 'Kategória:Magyar költők' },
                        { title: 'Kategória:1620-ban született személyek' },
                        { title: 'Kategória:1664-ben elhunyt személyek' }
                      ]
                    }
                  }
                }
              };
            }
          };
        }
        if (sUrl.includes('Sz%C3%A9chenyi')) {
          return {
            ok: true,
            async json() {
              return {
                query: {
                  pages: {
                    '1002': {
                      pageid: 1002,
                      ns: 0,
                      index: 1,
                      title: 'Széchenyi István',
                      length: 45000,
                      pageprops: { wikibase_item: 'Q215763' },
                      extract: 'Gróf sárvár-felsővidéki Széchenyi István (Bécs, 1791. szeptember 21. – Döbling, 1860. április 8.) magyar politikus, író, a reformkor kiemelkedő alakja.',
                      categories: [
                        { title: 'Kategória:19. századi magyar politikusok' },
                        { title: 'Kategória:1791-ben született személyek' },
                        { title: 'Kategória:1860-ban elhunyt személyek' }
                      ]
                    }
                  }
                }
              };
            }
          };
        }
        if (sUrl.includes('Pet%C5%91fi')) {
          return {
            ok: true,
            async json() {
              return {
                query: {
                  pages: {
                    '1003': {
                      pageid: 1003,
                      ns: 0,
                      index: 1,
                      title: 'Petőfi Sándor',
                      length: 50000,
                      pageprops: { wikibase_item: 'Q165656' },
                      extract: 'Petőfi Sándor (1823. január 1. – 1849. július 31.) magyar költő, forradalmár.',
                      categories: [
                        { title: 'Kategória:Magyar költők' },
                        { title: 'Kategória:1823-ban született személyek' },
                        { title: 'Kategória:1849-ben elhunyt személyek' }
                      ]
                    }
                  }
                }
              };
            }
          };
        }
        if (sUrl.includes('Pilinszky')) {
          return {
            ok: true,
            async json() {
              return {
                query: {
                  pages: {
                    '1004': {
                      pageid: 1004,
                      ns: 0,
                      index: 1,
                      title: 'Pilinszky János',
                      length: 25000,
                      pageprops: { wikibase_item: 'Q319877' },
                      extract: 'Pilinszky János (Budapest, 1921. november 27. – Budapest, 1981. május 27.) magyar költő.',
                      categories: [
                        { title: 'Kategória:20. századi magyar költők' },
                        { title: 'Kategória:1921-ben született személyek' },
                        { title: 'Kategória:1981-ben elhunyt személyek' }
                      ]
                    }
                  }
                }
              };
            }
          };
        }
        if (sUrl.includes('Franciaorsz%C3%A1g')) {
          return {
            ok: true,
            async json() {
              return {
                query: {
                  pages: {
                    '1005': {
                      pageid: 1005,
                      ns: 0,
                      index: 1,
                      title: 'Franciaország',
                      length: 90000,
                      pageprops: { wikibase_item: 'Q142' },
                      extract: 'Franciaország nyugat-európai ország.',
                      categories: [{ title: 'Kategória:Európa országai' }]
                    }
                  }
                }
              };
            }
          };
        }
        if (sUrl.includes('Norv%C3%A9gia')) {
          return {
            ok: true,
            async json() {
              return {
                query: {
                  pages: {
                    '1006': {
                      pageid: 1006,
                      ns: 0,
                      index: 1,
                      title: 'Norvégia',
                      length: 70000,
                      pageprops: { wikibase_item: 'Q20' },
                      extract: 'Norvégia észak-európai szuverén állam Európában.',
                      categories: [{ title: 'Kategória:Európa országai' }]
                    }
                  }
                }
              };
            }
          };
        }
        if (sUrl.includes('Paprik%C3%A1s')) {
          return {
            ok: true,
            async json() {
              return {
                query: {
                  pages: {
                    '1007': {
                      pageid: 1007,
                      ns: 0,
                      index: 1,
                      title: 'Paprikás csirke',
                      length: 8000,
                      extract: 'A paprikás csirke hagyományos magyar étel.',
                      categories: [{ title: 'Kategória:Magyar konyha' }]
                    }
                  }
                }
              };
            }
          };
        }
        if (sUrl.includes('Kos%C3%A1rlabda')) {
          return {
            ok: true,
            async json() {
              return {
                query: {
                  pages: {
                    '1008': {
                      pageid: 1008,
                      ns: 0,
                      index: 1,
                      title: 'Kosárlabda',
                      length: 25000,
                      extract: 'A kosárlabda olimpiai sportág és labdajáték.',
                      categories: [{ title: 'Kategória:Olimpiai sportágak' }]
                    }
                  }
                }
              };
            }
          };
        }
        return { ok: true, async json() { return { query: { pages: { '-1': { ns: 0, title: 'x', missing: '' } } } }; } };
      }
      if (sUrl.includes('www.wikidata.org/w/api.php')) {
        if (sUrl.includes('wbsearchentities')) {
          return { ok: true, async json() { return { search: [] }; } };
        }
        if (sUrl.includes('wbgetentities')) {
          return {
            ok: true,
            async json() {
              return {
                entities: {
                  Q8682: { id: 'Q8682', claims: { P31: [{ mainsnak: { datavalue: { value: { id: 'Q476028' } } } }], P17: [{ mainsnak: { datavalue: { value: { id: 'Q29' } } } }] } },
                  Q8818: { id: 'Q8818', claims: { P31: [{ mainsnak: { datavalue: { value: { id: 'Q515' } } } }], P17: [{ mainsnak: { datavalue: { value: { id: 'Q29' } } } }] } },
                  Q27586: { id: 'Q27586', claims: { P31: [{ mainsnak: { datavalue: { value: { id: 'Q4830453' } } } }], P17: [{ mainsnak: { datavalue: { value: { id: 'Q38' } } } }] } },
                  Q227494: { id: 'Q227494', claims: { P31: [{ mainsnak: { datavalue: { value: { id: 'Q5' } } } }], P569: [{ mainsnak: { datavalue: { value: { time: '+1620-05-03T00:00:00Z' } } } }], P570: [{ mainsnak: { datavalue: { value: { time: '+1664-11-18T00:00:00Z' } } } }] } },
                  Q215763: { id: 'Q215763', claims: { P31: [{ mainsnak: { datavalue: { value: { id: 'Q5' } } } }], P569: [{ mainsnak: { datavalue: { value: { time: '+1791-09-21T00:00:00Z' } } } }], P570: [{ mainsnak: { datavalue: { value: { time: '+1860-04-08T00:00:00Z' } } } }] } },
                  Q165656: { id: 'Q165656', claims: { P31: [{ mainsnak: { datavalue: { value: { id: 'Q5' } } } }], P569: [{ mainsnak: { datavalue: { value: { time: '+1823-01-01T00:00:00Z' } } } }], P570: [{ mainsnak: { datavalue: { value: { time: '+1849-07-31T00:00:00Z' } } } }] } },
                  Q319877: { id: 'Q319877', claims: { P31: [{ mainsnak: { datavalue: { value: { id: 'Q5' } } } }], P569: [{ mainsnak: { datavalue: { value: { time: '+1921-11-27T00:00:00Z' } } } }], P570: [{ mainsnak: { datavalue: { value: { time: '+1981-05-27T00:00:00Z' } } } }] } },
                  Q142: { id: 'Q142', claims: { P31: [{ mainsnak: { datavalue: { value: { id: 'Q6256' } } } }] } },
                  Q20: { id: 'Q20', claims: { P31: [{ mainsnak: { datavalue: { value: { id: 'Q6256' } } } }] } }
                }
              };
            }
          };
        }
      }
      if (sUrl.includes('wikimedia.org/api/rest_v1/metrics/pageviews/')) {
        return { ok: true, async json() { return { items: [{ views: 5000 }] }; } };
      }
      throw new Error('Unexpected strict fetch url: ' + url);
    }
  });

  const frEspCat = { id: 'alt_francia_spanyol_varos', group: 'altalanos', prompt: 'Francia vagy spanyol város', person: false, wikiHints: ['franciaorszag', 'spanyolorszag', 'varos'], enWikiHints: ['france', 'spain', 'city'] };
  const realMadridRes = await strictSandbox.MeddigWiki.lookupAnswer(frEspCat, 'Real Madrid CF');
  assert.equal(realMadridRes.ok, false, 'Real Madrid CF must be REJECTED for alt_francia_spanyol_varos');
  assert.equal(realMadridRes.reason, 'wrong_category');

  const valenciaRes = await strictSandbox.MeddigWiki.lookupAnswer(frEspCat, 'Valencia');
  assert.equal(valenciaRes.ok, true, 'Valencia must be ACCEPTED for alt_francia_spanyol_varos');

  const ferrariRes = await strictSandbox.MeddigWiki.lookupAnswer(byId.get('alt_olasz_varos'), 'Ferrari');
  assert.equal(ferrariRes.ok, false, 'Ferrari must be REJECTED for alt_olasz_varos');

  const hu19Cat = { id: 'hu_19sz_szemely', group: 'magyarorszag', prompt: '19. századi magyar személy', person: true, wikiHints: ['magyar', '19. szazad'], enWikiHints: [] };
  const zrinyiRes = await strictSandbox.MeddigWiki.lookupAnswer(hu19Cat, 'Zrínyi Miklós');
  assert.equal(zrinyiRes.ok, false, 'Zrínyi Miklós (1620-1664) must be REJECTED for hu_19sz_szemely');
  assert.equal(zrinyiRes.reason, 'wrong_category');

  const szechenyiRes = await strictSandbox.MeddigWiki.lookupAnswer(hu19Cat, 'Széchenyi István');
  assert.equal(szechenyiRes.ok, true, 'Széchenyi István (1791-1860) must be ACCEPTED for hu_19sz_szemely');

  const hu20IroCat = { id: 'hu_20sz_iro', group: 'magyarorszag', prompt: '20. századi magyar író', person: true, wikiHints: ['magyar iro', 'magyar kolto', '20. szazad'], enWikiHints: [] };
  const petofi20Res = await strictSandbox.MeddigWiki.lookupAnswer(hu20IroCat, 'Petőfi Sándor');
  assert.equal(petofi20Res.ok, false, 'Petőfi Sándor (1823-1849) must be REJECTED for hu_20sz_iro');

  const pilinszky20Res = await strictSandbox.MeddigWiki.lookupAnswer(hu20IroCat, 'Pilinszky János');
  assert.equal(pilinszky20Res.ok, true, 'Pilinszky János (1921-1981) must be ACCEPTED for hu_20sz_iro');

  const nonEuCat = { id: 'alt_nem_eu_orszag', group: 'altalanos', prompt: 'Európai ország az EU-n kívül', person: false, wikiHints: ['orszag', 'europa'], enWikiHints: [] };
  const frNonEuRes = await strictSandbox.MeddigWiki.lookupAnswer(nonEuCat, 'Franciaország');
  assert.equal(frNonEuRes.ok, false, 'Franciaország (EU member) must be REJECTED for alt_nem_eu_orszag');

  const noNonEuRes = await strictSandbox.MeddigWiki.lookupAnswer(nonEuCat, 'Norvégia');
  assert.equal(noNonEuRes.ok, true, 'Norvégia (non-EU) must be ACCEPTED for alt_nem_eu_orszag');

  const paprikasRes = await strictSandbox.MeddigWiki.lookupAnswer(byId.get('hu_etel_paprika_nelkul'), 'Paprikás csirke');
  assert.equal(paprikasRes.ok, false, 'Paprikás csirke must be REJECTED for hu_etel_paprika_nelkul');

  const kosarRes = await strictSandbox.MeddigWiki.lookupAnswer(byId.get('alt_labda_nelkul_sport'), 'Kosárlabda');
  assert.equal(kosarRes.ok, false, 'Kosárlabda must be REJECTED for alt_labda_nelkul_sport');

  const keksAcronymRes = await strictSandbox.MeddigWiki.lookupAnswer(byId.get('jat_edesseg'), 'keks');
  assert.equal(keksAcronymRes.ok, false);
  assert.notEqual(keksAcronymRes.foundTitle, 'KEKS', 'Lowercase "keks" must not emit wrong_category for ALL-CAPS KEKS radio station');

  // Local dictionary coverage for alt_rovar_pok (pok/pók, rak/rák, plural forms)
  const rovarCat = byId.get('alt_rovar_pok');
  for (const [inp, expCanon, expTier] of [
    ['pok', 'Pók', 1],
    ['pók', 'Pók', 1],
    ['pokok', 'Pók', 1],
    ['rak', 'Rák', 2],
    ['rák', 'Rák', 2],
    ['rakok', 'Rák', 2]
  ]) {
    const r = engine.evaluateAnswer(rovarCat, inp, []);
    assert.equal(r.ok, true, `alt_rovar_pok must accept "${inp}" locally`);
    assert.equal(r.canonical, expCanon);
    assert.equal(r.tier, expTier);
  }

  // Dynamic topic static-parent inheritance: Day 46 wiki_videojatek_klasszikus accepts "Sper mario odyssey" locally, rejects character-only "Lara Croft"
  const dailyJsonPath = path.join(__dirname, 'daily-questions.json');
  if (fs.existsSync(dailyJsonPath)) {
    const dailyData = JSON.parse(fs.readFileSync(dailyJsonPath, 'utf8'));
    const dynSandbox = createSandbox();
    dynSandbox.MeddigEngine.registerExternalDailyData(dailyData);
    const day46 = dynSandbox.MeddigEngine.getDailyPuzzle(46);
    const vidCat = day46.categories.find(c => c.id === 'wiki_videojatek_klasszikus');
    if (vidCat) {
      const marioTypo = dynSandbox.MeddigEngine.evaluateAnswer(vidCat, 'Sper mario odyssey', []);
      assert.equal(marioTypo.ok, true, 'wiki_videojatek_klasszikus must accept "Sper mario odyssey" via inherited jat_videojatek fuzzy match');
      assert.equal(marioTypo.canonical, 'Super Mario Odyssey');
      const charOnly = dynSandbox.MeddigEngine.evaluateAnswer(vidCat, 'Lara Croft', []);
      assert.equal(charOnly.ok, false, 'wiki_videojatek_klasszikus must not inherit character-only "Lara Croft"');
    }
  }

  // Wikidata plural/diacritic matching + singular display + multi-word typo-tolerant Wikipedia search fallback
  const smartWikiSandbox = createSandbox({
    fetch: async (url) => {
      const sUrl = String(url);
      if (sUrl.includes('www.wikidata.org/w/api.php')) {
        if (sUrl.includes('wbsearchentities')) {
          if (sUrl.includes('search=pok&')) {
            return {
              ok: true,
              async json() {
                return { search: [{ id: 'Q1357', label: 'pókok', match: { text: 'pókok' } }] };
              }
            };
          }
          if (sUrl.includes('search=rak&')) {
            return {
              ok: true,
              async json() {
                return {
                  search: [
                    { id: 'Q12078', label: 'rák', match: { text: 'rák' } },
                    { id: 'Q8849', label: 'Rák', match: { text: 'Rák' } },
                    { id: 'Q25364', label: 'rákok', match: { text: 'rákok' } }
                  ]
                };
              }
            };
          }
          return { ok: true, async json() { return { search: [] }; } };
        }
        if (sUrl.includes('wbgetentities')) {
          return {
            ok: true,
            async json() {
              return {
                entities: {
                  Q1357: { id: 'Q1357', sitelinks: { huwiki: { title: 'Pókok' } }, claims: { P31: [{ mainsnak: { datavalue: { value: { id: 'Q16521' } } } }] } },
                  Q12078: { id: 'Q12078', sitelinks: { huwiki: { title: 'Rák (betegség)' } }, claims: { P31: [{ mainsnak: { datavalue: { value: { id: 'Q12136' } } } }] } },
                  Q8849: { id: 'Q8849', sitelinks: { huwiki: { title: 'Rák csillagkép' } }, claims: { P31: [{ mainsnak: { datavalue: { value: { id: 'Q8928' } } } }] } },
                  Q25364: { id: 'Q25364', sitelinks: { huwiki: { title: 'Rákok' } }, claims: { P31: [{ mainsnak: { datavalue: { value: { id: 'Q16521' } } } }] } }
                }
              };
            }
          };
        }
      }
      if (sUrl.includes('hu.wikipedia.org/w/api.php')) {
        if (sUrl.includes('titles=P%C3%B3kok')) {
          return {
            ok: true,
            async json() {
              return {
                query: {
                  pages: {
                    '9001': {
                      pageid: 9001,
                      ns: 0,
                      index: 1,
                      title: 'Pókok',
                      length: 18000,
                      pageprops: { wikibase_item: 'Q1357' },
                      extract: 'A pókok (Araneae) az ízeltlábúak törzsébe tartozó pókszabásúak.',
                      categories: [{ title: 'Kategória:Pókok' }]
                    }
                  }
                }
              };
            }
          };
        }
        if (sUrl.includes('titles=R%C3%A1kok')) {
          return {
            ok: true,
            async json() {
              return {
                query: {
                  pages: {
                    '9002': {
                      pageid: 9002,
                      ns: 0,
                      index: 1,
                      title: 'Rákok',
                      length: 12000,
                      pageprops: { wikibase_item: 'Q25364' },
                      extract: 'A rákok (Crustacea) az ízeltlábúak törzsébe tartozó állatok.',
                      categories: [{ title: 'Kategória:Rákok' }]
                    }
                  }
                }
              };
            }
          };
        }
        if (sUrl.includes('titles=R%C3%A1k%20(betegs%C3%A9g)')) {
          return {
            ok: true,
            async json() {
              return {
                query: {
                  pages: {
                    '9003': {
                      pageid: 9003,
                      ns: 0,
                      index: 1,
                      title: 'Rák (betegség)',
                      length: 25000,
                      pageprops: { wikibase_item: 'Q12078' },
                      extract: 'A rák rosszindulatú daganatos megbetegedés.',
                      categories: [{ title: 'Kategória:Onkológia' }]
                    }
                  }
                }
              };
            }
          };
        }
        if (sUrl.includes('titles=R%C3%A1k%20csillagk%C3%A9p')) {
          return {
            ok: true,
            async json() {
              return {
                query: {
                  pages: {
                    '9004': {
                      pageid: 9004,
                      ns: 0,
                      index: 1,
                      title: 'Rák csillagkép',
                      length: 9000,
                      pageprops: { wikibase_item: 'Q8849' },
                      extract: 'A Rák egy állatövi csillagkép.',
                      categories: [{ title: 'Kategória:Csillagképek' }]
                    }
                  }
                }
              };
            }
          };
        }
        if (sUrl.includes('hangya')) {
          return {
            ok: true,
            async json() {
              return {
                query: {
                  pages: {
                    '9005': {
                      pageid: 9005,
                      ns: 0,
                      index: 1,
                      title: 'Hangyák',
                      length: 22000,
                      pageprops: { wikibase_item: 'Q7386' },
                      extract: 'A hangyák (Formicidae) a rovarok osztályába tartozó társas rovarok.',
                      categories: [{ title: 'Kategória:Rovarok' }]
                    }
                  }
                }
              };
            }
          };
        }
        return { ok: true, async json() { return { query: { pages: { '-1': { ns: 0, title: 'x', missing: '' } } } }; } };
      }
      if (sUrl.includes('en.wikipedia.org/w/api.php')) {
        if (sUrl.includes('gsrsearch=mario%20sunshine')) {
          return {
            ok: true,
            async json() {
              return {
                query: {
                  pages: {
                    '9010': {
                      pageid: 9010,
                      ns: 0,
                      index: 1,
                      title: 'Super Mario Sunshine',
                      length: 55000,
                      pageprops: { wikibase_item: 'Q639377' },
                      extract: 'Super Mario Sunshine is a 2002 platform video game developed and published by Nintendo.',
                      categories: [{ title: 'Category:2002 video games' }]
                    },
                    '9011': {
                      pageid: 9011,
                      ns: 0,
                      index: 2,
                      title: 'Mario Kart',
                      length: 48000,
                      pageprops: { wikibase_item: 'Q11168' },
                      extract: 'Mario Kart is a series of kart racing video games developed by Nintendo.',
                      categories: [{ title: 'Category:Video game franchises' }]
                    }
                  }
                }
              };
            }
          };
        }
        if (sUrl.includes('gsrsearch=mario%20unrelated')) {
          return {
            ok: true,
            async json() {
              return {
                query: {
                  pages: {
                    '9011': {
                      pageid: 9011,
                      ns: 0,
                      index: 1,
                      title: 'Mario Kart',
                      length: 48000,
                      pageprops: { wikibase_item: 'Q11168' },
                      extract: 'Mario Kart is a series of kart racing video games developed by Nintendo.',
                      categories: [{ title: 'Category:Video game franchises' }]
                    }
                  }
                }
              };
            }
          };
        }
        return { ok: true, async json() { return { query: { pages: { '-1': { ns: 0, title: 'x', missing: '' } } } }; } };
      }
      if (sUrl.includes('wikimedia.org/api/rest_v1/metrics/pageviews/')) {
        return { ok: true, async json() { return { items: [{ views: 1200 }] }; } };
      }
      throw new Error('Unexpected smartWikiSandbox fetch url: ' + url);
    }
  });

  const wdPokRes = await smartWikiSandbox.MeddigWiki.lookupAnswer(rovarCat, 'pok');
  assert.equal(wdPokRes.ok, true, 'Unaccented "pok" must resolve via Wikidata "pókok"');
  assert.equal(wdPokRes.canonical, 'Pók', 'Singular display must turn "Pókok" into "Pók"');
  assert.equal(wdPokRes.canonicalKey, 'wd:Q1357');
  assert.ok(wdPokRes.wikiUrl.endsWith('P%C3%B3kok'), 'wikiUrl must still point to original article title');

  const wdRakRes = await smartWikiSandbox.MeddigWiki.lookupAnswer(rovarCat, 'rak');
  assert.equal(wdRakRes.ok, true, 'Unaccented "rak" must resolve via Wikidata "rákok"');
  assert.equal(wdRakRes.canonical, 'Rák', 'Singular display must turn "Rákok" into "Rák"');
  assert.equal(wdRakRes.canonicalKey, 'wd:Q25364');

  const hangyaSingularRes = await smartWikiSandbox.MeddigWiki.lookupAnswer(rovarCat, 'hangya');
  assert.equal(hangyaSingularRes.ok, true);
  assert.equal(hangyaSingularRes.canonical, 'Hangya', '"Hangyák" must display as "Hangya" for input "hangya"');

  const relaxedHit = await smartWikiSandbox.MeddigWiki.lookupAnswer(byId.get('jat_videojatek'), 'Sper mario sunshine');
  assert.equal(relaxedHit.ok, true, 'Multi-word typo "Sper mario sunshine" must resolve via relaxed Wikipedia search');
  assert.equal(relaxedHit.canonical, 'Super Mario Sunshine');

  const relaxedReject = await smartWikiSandbox.MeddigWiki.lookupAnswer(byId.get('jat_videojatek'), 'Zzz mario unrelated');
  assert.equal(relaxedReject.ok, false, 'Unrelated title from relaxed query must still be rejected by scoreTitleMatch');
}

console.log('   OK: All MeddigWiki assertions passed.');

// ---------------------------------------------------------------------------
// 5. Pure SVG Artwork, Icons, No-Flag Shell, & Audio Unlock Tests
// ---------------------------------------------------------------------------
console.log('5. Checking pure-SVG artwork, MeddigIcons, shell markup, & MeddigAudio...');

const assetsDir = path.join(__dirname, 'assets');
assert.equal(fs.existsSync(assetsDir), false, 'AI raster assets/ directory must not exist');

const icons = sandbox.MeddigIcons;
const assets = sandbox.MeddigAssets;
assert.ok(icons && typeof icons === 'object', 'MeddigIcons must be defined');
assert.ok(assets && typeof assets === 'object', 'MeddigAssets must be defined');
assert.ok(assets.getAssetUrl('logo').startsWith('data:image/svg+xml'), 'logo asset URL must be data:image/svg+xml');
assert.ok(assets.getAssetUrl('trophy').startsWith('data:image/svg+xml'), 'trophy asset URL must be data:image/svg+xml');
assert.ok(
  decodeURIComponent(assets.getAssetUrl('logo')).includes('width="128" height="128"'),
  'SVG data URIs must declare explicit square width/height for canvas drawImage'
);
for (let t = 0; t <= 7; t++) {
  const dataUri = assets.getTierImgUrl(t);
  assert.ok(dataUri.startsWith('data:image/svg+xml'), `getTierImgUrl(${t}) must return data:image/svg+xml`);
  const svgBadge = icons.vehicleImg(t);
  assert.ok(svgBadge.includes('<svg') && svgBadge.includes('viewBox="0 0 64 64"'), `vehicleImg(${t}) must render inline 64x64 SVG`);
  assert.ok(!/\.(?:webp|png|jpe?g)/i.test(svgBadge), `vehicleImg(${t}) must not reference raster image files`);
}
const logoSvg = icons.logoImg();
const trophySvg = icons.trophyImg();
assert.ok(logoSvg.includes('<svg') && logoSvg.includes('viewBox="0 0 64 64"'));
assert.ok(trophySvg.includes('<svg') && trophySvg.includes('viewBox="0 0 64 64"'));
for (const key of ['soundOn', 'soundOff', 'wiki', 'sun', 'moon', 'flame', 'map', 'bolt', 'wind', 'clock', 'snail', 'warning', 'check', 'flag', 'pin', 'route']) {
  const svgHtml = icons.icon(key);
  assert.ok(svgHtml.includes('<svg') && svgHtml.includes('ui-icon-' + key), `Missing SVG icon for "${key}"`);
}

const indexHtml = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
assert.ok(!indexHtml.includes('tricolor-ribbon'), 'index.html must not contain tricolor-ribbon flag bar');
assert.ok(indexHtml.includes('<svg class="brand-logo-img"'), 'index.html must contain inline road-sign brand SVG');
assert.ok(!/\.(?:webp|png|jpe?g)/i.test(indexHtml), 'index.html must not reference raster images');
const uiEmojiRe = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{1F1E6}-\u{1F1FF}]/u;
assert.equal(uiEmojiRe.test(indexHtml), false, 'index.html must not contain raw UI emojis');

const svgWithImg = map.renderMapSvg(640, { vehicleImg: assets.getTierImgUrl(4), idPrefix: 'imgtest' });
assert.ok(svgWithImg.includes('<image') && svgWithImg.includes('data:image/svg+xml'), 'renderMapSvg should render <image with SVG data URI');
const svgWithTier = map.renderMapSvg(640, { vehicleTier: 7, idPrefix: 'tiertest' });
assert.ok(svgWithTier.includes('class="pin-svg-icon"'), 'renderMapSvg with vehicleTier should render inline SVG icon pin');

// Zero emojis across project files (plus legacy-reference & trademark regression guards)
{
  const repoFilesToCheck = [
    'README.md',
    'PRIVACY.md',
    'LICENSE',
    'index.html',
    'styles.css',
    'icons.js',
    'app.js',
    'engine.js',
    'rarity-shared.js',
    'wiki-api.js',
    'map-svg.js',
    'map-3d.js',
    'manifest.webmanifest',
    ...DATA_FILES,
    'worker/index.js',
    'worker/package.json',
    'migrations/0001_init.sql',
    'migrations/0002_optimize_rarity.sql',
    'wrangler.jsonc',
    'scripts/generate-daily.mjs',
    'scripts/generate-days.mjs',
    'scripts/dynamic-topics-extra.mjs',
    'scripts/build-cf.mjs',
    'daily-questions.json'
  ];
  const anyEmojiRe = /\p{Extended_Pictographic}|\u200d|\ufe0f/u;
  const legacyRefRe = new RegExp('do' + 'kle', 'i');
  for (const rel of repoFilesToCheck) {
    const content = fs.readFileSync(path.join(__dirname, rel), 'utf8');
    assert.equal(legacyRefRe.test(content), false, `${rel} must not contain external game clone references`);
    assert.equal(anyEmojiRe.test(content), false, `${rel} must not contain emoji characters`);
  }

  const trademarkFreeFiles = ['engine.js', 'app.js', 'map-svg.js', 'icons.js', 'README.md', 'PRIVACY.md', 'LICENSE'];
  const bannedTermsRe = /MOL Bubi|\bMÁV\b|Ikarus|Volánbusz|Wizz Air|Orbán magángép/i;
  for (const rel of trademarkFreeFiles) {
    const content = fs.readFileSync(path.join(__dirname, rel), 'utf8');
    assert.equal(bannedTermsRe.test(content), false, `${rel} must not contain trademarked or political vehicle names`);
  }
}

// Audio unlock, sustain envelope, async resume, & WAV fallback tests
{
  let oscCreated = 0;
  let oscStarted = 0;
  let resumeCalls = 0;
  let linearRamps = 0;

  class MockAudioContext {
    constructor() {
      this.state = 'suspended';
      this.currentTime = 1.25;
      this.destination = { kind: 'destination' };
    }
    createGain() {
      return {
        gain: {
          value: 1,
          setValueAtTime() {},
          linearRampToValueAtTime() { linearRamps += 1; },
          exponentialRampToValueAtTime() {}
        },
        connect() {}
      };
    }
    createDynamicsCompressor() {
      return {
        threshold: { value: 0 },
        knee: { value: 0 },
        ratio: { value: 0 },
        attack: { value: 0 },
        release: { value: 0 },
        connect() {}
      };
    }
    createBuffer(ch, len, sr) {
      return { ch, len, sr };
    }
    createBufferSource() {
      return { buffer: null, connect() {}, start() {} };
    }
    createOscillator() {
      oscCreated += 1;
      return {
        type: 'sine',
        frequency: { setValueAtTime() {}, exponentialRampToValueAtTime() {} },
        connect() {},
        start() {
          assert.equal(this.state || 'running', 'running');
          oscStarted += 1;
        },
        stop() {}
      };
    }
    async resume() {
      resumeCalls += 1;
      this.state = 'running';
    }
  }

  const audioSandbox = createSandbox({ AudioContext: MockAudioContext });
  audioSandbox.MeddigAudio.init();
  audioSandbox.MeddigAudio.playTravel(7);
  await audioSandbox.MeddigAudio.unlock();
  assert.ok(resumeCalls >= 1, 'MeddigAudio should resume suspended AudioContext');
  assert.ok(oscCreated >= 4 && oscStarted >= 4, `Expected Tier 7 fanfare oscillators to start after resume, got ${oscStarted}/${oscCreated}`);
  assert.ok(linearRamps >= 4, 'Expected sustain linearRampToValueAtTime envelope calls');

  const beforeUnmute = oscStarted;
  audioSandbox.MeddigAudio.playUnmute();
  assert.ok(oscStarted > beforeUnmute, 'playUnmute should schedule oscillators');
  const beforeInvalid = oscStarted;
  audioSandbox.MeddigAudio.playInvalid();
  assert.ok(oscStarted > beforeInvalid, 'playInvalid should schedule oscillators');
  const testRes = audioSandbox.MeddigAudio.playTest();
  assert.equal(testRes.ok, true);
  assert.equal(audioSandbox.MeddigAudio.getStatus().state, 'running');

  // Pure-JS WAV <audio> fallback when AudioContext is unavailable
  const playedWavUris = [];
  class MockHtmlAudio {
    constructor(src) {
      this.src = src;
      this.volume = 1;
    }
    play() {
      playedWavUris.push(this.src);
      return Promise.resolve();
    }
  }
  const wavSandbox = createSandbox({
    btoa: (str) => Buffer.from(str, 'binary').toString('base64'),
    Audio: MockHtmlAudio
  });
  wavSandbox.MeddigAudio.init();
  const wavEngine = wavSandbox.MeddigAudio.playTest();
  assert.equal(wavEngine.ok, true);
  assert.equal(wavEngine.engine, 'wav');
  assert.equal(playedWavUris.length, 1);
  assert.ok(playedWavUris[0].startsWith('data:audio/wav;base64,'), 'Fallback must emit data:audio/wav;base64 URI');
  const wavBytes = Buffer.from(playedWavUris[0].slice('data:audio/wav;base64,'.length), 'base64');
  assert.equal(wavBytes.slice(0, 4).toString('ascii'), 'RIFF');
  assert.equal(wavBytes.slice(8, 12).toString('ascii'), 'WAVE');
  assert.ok(wavBytes.length > 1000, 'Synthesized WAV must contain PCM audio samples');
}

console.log('   OK: Artwork assets, MeddigIcons, no-flag shell, & MeddigAudio assertions passed.');

// ---------------------------------------------------------------------------
// 6. Cloudflare Worker (worker/index.js) & EU D1 SQL Schema Tests
// ---------------------------------------------------------------------------
console.log('6. Running Cloudflare Worker & EU D1 schema tests...');
{
  const sqlContent = fs.readFileSync(path.join(__dirname, 'migrations', '0001_init.sql'), 'utf8');
  assert.ok(sqlContent.includes('daily_answers'), '0001_init.sql must define daily_answers');
  assert.ok(sqlContent.includes('daily_category_totals'), '0001_init.sql must define daily_category_totals');
  assert.ok(!/ip_address|user_agent/i.test(sqlContent), '0001_init.sql must not store PII columns');

  const workerMod = await import('./worker/index.js');
  assert.equal(workerMod.isAllowedWikimediaUrl('https://hu.wikipedia.org/w/api.php?action=query'), true);
  assert.equal(workerMod.isAllowedWikimediaUrl('https://en.wikipedia.org/w/api.php?action=query'), true);
  assert.equal(workerMod.isAllowedWikimediaUrl('https://www.wikidata.org/w/api.php?action=wbsearchentities'), true);
  assert.equal(workerMod.isAllowedWikimediaUrl('https://wikimedia.org/api/rest_v1/metrics/pageviews/per-article/hu.wikipedia/all-access/user/Test/monthly/20261101/20261130'), true);
  assert.equal(workerMod.isAllowedWikimediaUrl('https://evil.example.com/w/api.php'), false);
  assert.equal(workerMod.isAllowedWikimediaUrl('http://hu.wikipedia.org/w/api.php'), false);
  assert.equal(workerMod.isAllowedWikimediaUrl('https://wikimedia.org/api/rest_v1/metrics/pageviews/../../secret'), false);

  // Bayesian smoothing math check
  const bayes1 = workerMod.computeBayesianRarity(1, 1, 5.0, 20);
  assert.equal(bayes1, 9.5); // (1 + 20*0.05) / (1 + 20) * 100 = 2 / 21 * 100 = 9.52 -> 9.5
  const bayesHigh = workerMod.computeBayesianRarity(50, 100, 5.0, 20);
  assert.equal(bayesHigh, 42.5); // (50 + 1) / 120 * 100 = 42.5

  // Mock /api/wiki-proxy: verify UA sent and CF-Connecting-IP NOT forwarded
  let forwardedHeaders = null;
  const proxyReq = new Request(
    'https://meddig-teso.workers.dev/api/wiki-proxy?url=' + encodeURIComponent('https://hu.wikipedia.org/w/api.php?action=query&format=json'),
    { headers: { 'CF-Connecting-IP': '203.0.113.42', 'X-Forwarded-For': '203.0.113.42' } }
  );
  const proxyResp = await workerMod.handleRequest(proxyReq, {}, { waitUntil() {} }, {
    fetch: async (_url, opts) => {
      forwardedHeaders = opts && opts.headers;
      return new Response(JSON.stringify({ query: { ok: true } }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      });
    }
  });
  assert.equal(proxyResp.status, 200);
  assert.ok(forwardedHeaders && forwardedHeaders['User-Agent'] && forwardedHeaders['User-Agent'].includes('MeddigTeso'));
  assert.equal(forwardedHeaders['CF-Connecting-IP'], undefined, 'Worker must never forward CF-Connecting-IP');
  assert.equal(forwardedHeaders['X-Forwarded-For'], undefined, 'Worker must never forward X-Forwarded-For');

  const badProxyResp = await workerMod.handleRequest(
    new Request('https://meddig-teso.workers.dev/api/wiki-proxy?url=' + encodeURIComponent('https://evil.example/foo')),
    {},
    { waitUntil() {} }
  );
  assert.equal(badProxyResp.status, 400);

  // Mock EU D1 binding for Phase 3 endpoints (/api/rarity/submit -> 410, snapshot, stats, submit-batch)
  const day50Raw = fs.readFileSync(path.join(__dirname, 'days', '50.json'), 'utf8');
  const day50Json = JSON.parse(day50Raw);
  const mockAssets = {
    async fetch(req) {
      const u = new URL(req.url);
      if (u.pathname === '/days/50.json') {
        return new Response(day50Raw, { status: 200, headers: { 'Content-Type': 'application/json' } });
      }
      if (u.pathname === '/days/49.json') {
        const d49Raw = fs.readFileSync(path.join(__dirname, 'days', '49.json'), 'utf8');
        return new Response(d49Raw, { status: 200, headers: { 'Content-Type': 'application/json' } });
      }
      return new Response('not found', { status: 404 });
    }
  };

  // Shared module parity: engine.js === MeddigShared === worker/index.js
  assert.equal(engine.normalizeText, sandbox.MeddigShared.normalizeText, 'engine must reuse MeddigShared.normalizeText');
  assert.equal(engine.getCanonicalKey, sandbox.MeddigShared.getCanonicalKey, 'engine must reuse MeddigShared.getCanonicalKey');
  assert.equal(engine.computeRarityPercent, sandbox.MeddigShared.computeRarityPercent, 'engine must reuse MeddigShared.computeRarityPercent');
  assert.equal(engine.computeBayesianRarity, sandbox.MeddigShared.computeBayesianRarity, 'engine must reuse MeddigShared.computeBayesianRarity');
  assert.equal(engine.mapRarityPctToTier, sandbox.MeddigShared.mapRarityPctToTier, 'engine must reuse MeddigShared.mapRarityPctToTier');
  for (const sample of ['Az Aranyember', 'Budapest (főváros)', 'II. Rákóczi Ferenc', 'Pókember']) {
    assert.equal(workerMod.normalizeText(sample), engine.normalizeText(sample), `Shared normalizeText mismatch for "${sample}"`);
    assert.equal(workerMod.getCanonicalKey('hu_varos', sample, null), engine.getCanonicalKey('hu_varos', sample, null));
  }
  assert.equal(workerMod.computeRarityPercent('hu_varos', 'Budapest', 1), engine.computeRarityPercent('hu_varos', 'Budapest', 1));
  assert.equal(workerMod.mapRarityPctToTier(0.6), engine.mapRarityPctToTier(0.6));
  assert.equal(workerMod.mapRarityPctToTier(15.0), engine.mapRarityPctToTier(15.0));

  // Verify migration 0002_optimize_rarity.sql preserves existing rows, drops redundant index, uses WITHOUT ROWID
  const sql0002 = fs.readFileSync(path.join(__dirname, 'migrations', '0002_optimize_rarity.sql'), 'utf8');
  assert.ok(sql0002.includes('DROP INDEX IF EXISTS idx_daily_answers_day_cat'), '0002 must drop redundant index');
  assert.ok(sql0002.includes('WITHOUT ROWID'), '0002 must use WITHOUT ROWID');
  assert.ok(sql0002.includes('pending_answers'), '0002 must create pending_answers');
  assert.ok(!/ip_address|user_agent|turnstile_token/i.test(sql0002), '0002 must not store PII columns');

  {
    const { DatabaseSync } = await import('node:sqlite');
    const memDb = new DatabaseSync(':memory:');
    memDb.exec(sqlContent);
    memDb.prepare(
      'INSERT INTO daily_answers (day_num, category_id, canonical_key, display_label, hits) VALUES (?, ?, ?, ?, ?)'
    ).run(50, 'hu_furdovaros', 'norm:heviz', 'Hévíz', 7);
    memDb.exec(sql0002);

    const preserved = memDb.prepare('SELECT day_num, category_id, canonical_key, display_label, hits FROM daily_answers').all();
    assert.equal(preserved.length, 1, '0002 migration must preserve existing daily_answers rows');
    assert.equal(preserved[0].hits, 7);
    assert.equal(preserved[0].display_label, 'Hévíz');

    const indexes = memDb.prepare("SELECT name FROM sqlite_master WHERE type = 'index' AND name = 'idx_daily_answers_day_cat'").all();
    assert.equal(indexes.length, 0, 'idx_daily_answers_day_cat must be dropped by 0002');

    const dailyMeta = memDb.prepare("SELECT sql FROM sqlite_master WHERE type = 'table' AND name = 'daily_answers'").get();
    assert.ok(dailyMeta && /WITHOUT\s+ROWID/i.test(dailyMeta.sql), 'daily_answers must be WITHOUT ROWID after 0002');
    const pendingMeta = memDb.prepare("SELECT sql FROM sqlite_master WHERE type = 'table' AND name = 'pending_answers'").get();
    assert.ok(pendingMeta && /WITHOUT\s+ROWID/i.test(pendingMeta.sql), 'pending_answers must be WITHOUT ROWID');

    memDb.prepare(
      'INSERT INTO pending_answers (day_num, category_id, canonical_key, raw_label, hits) VALUES (?, ?, ?, ?, 1) ON CONFLICT(day_num, category_id, canonical_key) DO UPDATE SET hits = hits + 1'
    ).run(50, 'hu_furdovaros', 'wd:Q12345', 'Ismeretlen');
    memDb.prepare(
      'INSERT INTO pending_answers (day_num, category_id, canonical_key, raw_label, hits) VALUES (?, ?, ?, ?, 1) ON CONFLICT(day_num, category_id, canonical_key) DO UPDATE SET hits = hits + 1'
    ).run(50, 'hu_furdovaros', 'wd:Q12345', 'Ismeretlen');
    const pendingRow = memDb.prepare('SELECT hits FROM pending_answers WHERE day_num = 50').get();
    assert.equal(pendingRow.hits, 2);
    memDb.close();
  }

  // Mock D1 + Edge Cache for Worker Phase 3 route tests
  const answerCounts = new Map();
  const pendingCounts = new Map();
  let d1Reads = 0;
  let totalTableWrites = 0;

  // Seed one bogus/injected row in D1 to verify snapshot/stats filter it out!
  answerCounts.set('50|hu_furdovaros|norm:injected_bad_key', {
    day_num: 50,
    category_id: 'hu_furdovaros',
    canonical_key: 'norm:injected_bad_key',
    display_label: 'BAD_INJECTED_TEXT',
    hits: 99
  });

  const makeMockCache = () => {
    const store = new Map();
    return {
      async match(req) {
        const hit = store.get(req.url);
        return hit ? hit.clone() : undefined;
      },
      async put(req, resp) {
        store.set(req.url, resp.clone());
      }
    };
  };
  const mockCache = makeMockCache();

  const mockDb = {
    prepare(sql) {
      const stmt = {
        sql,
        args: [],
        bind(...args) {
          this.args = args;
          return this;
        },
        async all() {
          if (sql.includes('FROM daily_answers WHERE day_num = ?')) {
            d1Reads += 1;
            const [d] = this.args;
            return { results: [...answerCounts.values()].filter(r => r.day_num === d) };
          }
          return { results: [] };
        }
      };
      return stmt;
    },
    async batch(stmts) {
      const out = [];
      for (const st of stmts) {
        if (st.sql.startsWith('INSERT INTO daily_answers')) {
          const [d, cat, key, label] = st.args;
          const k = `${d}|${cat}|${key}`;
          const prev = answerCounts.get(k) || { day_num: d, category_id: cat, canonical_key: key, display_label: label, hits: 0 };
          prev.hits += 1;
          answerCounts.set(k, prev);
          out.push({ results: [] });
        } else if (st.sql.startsWith('INSERT INTO pending_answers')) {
          const [d, cat, key, rawLabel] = st.args;
          const k = `${d}|${cat}|${key}`;
          const prev = pendingCounts.get(k) || { day_num: d, category_id: cat, canonical_key: key, raw_label: rawLabel, hits: 0 };
          prev.hits += 1;
          pendingCounts.set(k, prev);
          out.push({ results: [] });
        } else if (st.sql.startsWith('SELECT category_id, canonical_key, hits FROM daily_answers')) {
          d1Reads += 1;
          const [d] = st.args;
          out.push({ results: [...answerCounts.values()].filter(r => r.day_num === d) });
        } else if (st.sql.includes('daily_category_totals')) {
          totalTableWrites += 1;
          out.push({ results: [] });
        } else {
          out.push({ results: [] });
        }
      }
      return out;
    }
  };

  workerMod.clearDayLookupCache();
  const baseEnv = {
    DB: mockDb,
    ASSETS: mockAssets,
    TURNSTILE_SECRET_KEY: 'test-secret-key',
    TURNSTILE_HOSTNAMES: 'meddig-teso.workers.dev'
  };

  // Legacy /api/rarity/submit must return 410 Gone
  const goneResp = await workerMod.handleRequest(
    new Request('https://meddig-teso.workers.dev/api/rarity/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ dayNum: 50, categoryId: 'hu_furdovaros', canonicalKey: 'norm:heviz', displayLabel: 'Hévíz' })
    }),
    baseEnv,
    { waitUntil() {} }
  );
  assert.equal(goneResp.status, 410, 'Legacy /api/rarity/submit must return 410 Gone');

  // Verify old client falls back cleanly to prior on 410
  const oldClientSandbox = createSandbox({
    location: { protocol: 'https:', origin: 'https://meddig-teso.workers.dev' },
    fetch: async () => new Response(JSON.stringify({ ok: false, error: 'endpoint_gone' }), {
      status: 410,
      headers: { 'Content-Type': 'application/json' }
    })
  });
  const oldSubmitRes = await oldClientSandbox.MeddigWiki.submitCommunityRarity({
    dayNum: 50, categoryId: 'hu_furdovaros', canonicalKey: 'norm:heviz', displayLabel: 'Hévíz', priorPct: 20
  });
  assert.equal(oldSubmitRes, null, 'Old client must return null on 410 and fall back to prior');

  const day50NoonUtc = new Date('2026-12-20T11:00:00Z'); // Day 50 12:00 CET
  const day50GraceUtc = new Date('2026-12-19T23:15:00Z'); // Day 50 00:15 CET (yesterday #49 allowed!)
  const day50PostGraceUtc = new Date('2026-12-19T23:31:00Z'); // Day 50 00:31 CET (yesterday #49 rejected!)

  const mockTurnstileOk = async (url, opts) => {
    assert.equal(String(url), 'https://challenges.cloudflare.com/turnstile/v0/siteverify');
    const bodyParams = opts.body;
    const tok = bodyParams.get('response');
    if (tok === 'good-token') {
      return new Response(JSON.stringify({ success: true, action: 'daily_submit', hostname: 'meddig-teso.workers.dev' }), { status: 200 });
    }
    if (tok === 'wrong-action-token') {
      return new Response(JSON.stringify({ success: true, action: 'other_action', hostname: 'meddig-teso.workers.dev' }), { status: 200 });
    }
    if (tok === 'wrong-host-token') {
      return new Response(JSON.stringify({ success: true, action: 'daily_submit', hostname: 'evil.example' }), { status: 200 });
    }
    return new Response(JSON.stringify({ success: false, 'error-codes': ['invalid-input-response'] }), { status: 200 });
  };

  // Happy path submit-batch: known key -> daily_answers (server label!), unknown/Wiki key -> pending_answers
  const batchOkResp = await workerMod.handleRequest(
    new Request('https://meddig-teso.workers.dev/api/rarity/submit-batch', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        dayNum: 50,
        turnstileToken: 'good-token',
        answers: [
          { categoryId: 'hu_furdovaros', canonicalKey: 'norm:heviz', pendingLabel: 'SPOOFED_LABEL' },
          { categoryId: 'wiki_dinoszaurusz', canonicalKey: 'wd:Q1357', pendingLabel: 'Pók'.padEnd(100, 'x') }
        ]
      })
    }),
    baseEnv,
    { waitUntil() {} },
    { now: day50NoonUtc, fetch: mockTurnstileOk }
  );
  assert.equal(batchOkResp.status, 200);
  const batchOkJson = await batchOkResp.json();
  assert.equal(batchOkJson.ok, true);
  assert.equal(batchOkJson.acceptedKnown, 1);
  assert.equal(batchOkJson.acceptedPending, 1);
  assert.equal(totalTableWrites, 0, 'submit-batch must never write to daily_category_totals');
  assert.equal(answerCounts.get('50|hu_furdovaros|norm:heviz').display_label, 'Hévíz', 'display_label must come from day file, never client');
  assert.equal(answerCounts.has('50|wiki_dinoszaurusz|wd:Q1357'), false, 'Unknown/Wiki key must not enter public daily_answers');
  assert.equal(pendingCounts.get('50|wiki_dinoszaurusz|wd:Q1357').raw_label.length, 80, 'pending raw_label must be truncated to 80 chars');

  // Grace window tests for yesterday (#49)
  const day49FirstCat = JSON.parse(fs.readFileSync(path.join(__dirname, 'days', '49.json'), 'utf8')).categories[0];
  const day49KnownKey = Object.keys(day49FirstCat.canonicalKeys)[0];
  const graceOkResp = await workerMod.handleRequest(
    new Request('https://meddig-teso.workers.dev/api/rarity/submit-batch', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        dayNum: 49,
        turnstileToken: 'good-token',
        answers: [{ categoryId: day49FirstCat.id, canonicalKey: day49KnownKey }]
      })
    }),
    baseEnv,
    { waitUntil() {} },
    { now: day50GraceUtc, fetch: mockTurnstileOk }
  );
  assert.equal(graceOkResp.status, 200, 'Yesterday dayNum must be accepted within 30 min after Budapest midnight');

  const graceExpiredResp = await workerMod.handleRequest(
    new Request('https://meddig-teso.workers.dev/api/rarity/submit-batch', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        dayNum: 49,
        turnstileToken: 'good-token',
        answers: [{ categoryId: day49FirstCat.id, canonicalKey: day49KnownKey }]
      })
    }),
    baseEnv,
    { waitUntil() {} },
    { now: day50PostGraceUtc, fetch: mockTurnstileOk }
  );
  assert.equal(graceExpiredResp.status, 400, 'Yesterday dayNum must be rejected after 00:30 Budapest');

  // Rejection branches for submit-batch
  const rejectCases = [
    {
      name: 'wrong day (future)',
      body: { dayNum: 51, turnstileToken: 'good-token', answers: [{ categoryId: 'hu_furdovaros', canonicalKey: 'norm:heviz' }] },
      expectedStatus: 400,
      expectedError: 'day_out_of_window'
    },
    {
      name: 'wrong day (too old)',
      body: { dayNum: 48, turnstileToken: 'good-token', answers: [{ categoryId: 'hu_furdovaros', canonicalKey: 'norm:heviz' }] },
      expectedStatus: 400,
      expectedError: 'day_out_of_window'
    },
    {
      name: 'foreign categoryId',
      body: { dayNum: 50, turnstileToken: 'good-token', answers: [{ categoryId: 'hu_not_in_day50', canonicalKey: 'norm:heviz' }] },
      expectedStatus: 400,
      expectedError: 'unknown_category_id'
    },
    {
      name: 'duplicate categoryId',
      body: {
        dayNum: 50,
        turnstileToken: 'good-token',
        answers: [
          { categoryId: 'hu_furdovaros', canonicalKey: 'norm:heviz' },
          { categoryId: 'hu_furdovaros', canonicalKey: 'norm:eger' }
        ]
      },
      expectedStatus: 400,
      expectedError: 'duplicate_category_id'
    },
    {
      name: 'missing Turnstile token',
      body: { dayNum: 50, answers: [{ categoryId: 'hu_furdovaros', canonicalKey: 'norm:heviz' }] },
      expectedStatus: 403,
      expectedError: 'missing_turnstile_token'
    },
    {
      name: 'fake Turnstile token',
      body: { dayNum: 50, turnstileToken: 'fake-token', answers: [{ categoryId: 'hu_furdovaros', canonicalKey: 'norm:heviz' }] },
      expectedStatus: 403,
      expectedError: 'turnstile_failed'
    },
    {
      name: 'wrong Turnstile action',
      body: { dayNum: 50, turnstileToken: 'wrong-action-token', answers: [{ categoryId: 'hu_furdovaros', canonicalKey: 'norm:heviz' }] },
      expectedStatus: 403,
      expectedError: 'turnstile_failed'
    },
    {
      name: 'wrong Turnstile hostname',
      body: { dayNum: 50, turnstileToken: 'wrong-host-token', answers: [{ categoryId: 'hu_furdovaros', canonicalKey: 'norm:heviz' }] },
      expectedStatus: 403,
      expectedError: 'turnstile_failed'
    }
  ];
  for (const rc of rejectCases) {
    const r = await workerMod.handleRequest(
      new Request('https://meddig-teso.workers.dev/api/rarity/submit-batch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(rc.body)
      }),
      baseEnv,
      { waitUntil() {} },
      { now: day50NoonUtc, fetch: mockTurnstileOk }
    );
    assert.equal(r.status, rc.expectedStatus, `Rejection case "${rc.name}" expected HTTP ${rc.expectedStatus}, got ${r.status}`);
    const j = await r.json();
    assert.equal(j.error, rc.expectedError, `Rejection case "${rc.name}" expected error ${rc.expectedError}, got ${j.error}`);
  }

  // Unknown key alone returns acceptedKnown=0, acceptedPending=1 and never enters daily_answers
  const unkOnlyResp = await workerMod.handleRequest(
    new Request('https://meddig-teso.workers.dev/api/rarity/submit-batch', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        dayNum: 50,
        turnstileToken: 'good-token',
        answers: [{ categoryId: 'hu_furdovaros', canonicalKey: 'norm:totally_unknown_item', pendingLabel: 'Ismeretlen hely' }]
      })
    }),
    baseEnv,
    { waitUntil() {} },
    { now: day50NoonUtc, fetch: mockTurnstileOk }
  );
  assert.equal(unkOnlyResp.status, 200);
  const unkOnlyJson = await unkOnlyResp.json();
  assert.equal(unkOnlyJson.acceptedKnown, 0);
  assert.equal(unkOnlyJson.acceptedPending, 1);
  assert.equal(answerCounts.has('50|hu_furdovaros|norm:totally_unknown_item'), false);

  // Payload too large (without Content-Length header AND with Content-Length header)
  const hugeBody = JSON.stringify({
    dayNum: 50,
    turnstileToken: 'x'.repeat(9000),
    answers: [{ categoryId: 'hu_furdovaros', canonicalKey: 'norm:heviz' }]
  });
  const hugeResp = await workerMod.handleRequest(
    new Request('https://meddig-teso.workers.dev/api/rarity/submit-batch', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: hugeBody
    }),
    baseEnv,
    { waitUntil() {} },
    { now: day50NoonUtc, fetch: mockTurnstileOk }
  );
  assert.equal(hugeResp.status, 413, 'Oversized payload must return 413');

  const hugeHeaderResp = await workerMod.handleRequest(
    new Request('https://meddig-teso.workers.dev/api/rarity/submit-batch', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Content-Length': '99999' },
      body: '{}'
    }),
    baseEnv,
    { waitUntil() {} },
    { now: day50NoonUtc, fetch: mockTurnstileOk }
  );
  assert.equal(hugeHeaderResp.status, 413, 'Oversized Content-Length must return 413');

  // Rate limiter binding exceeded -> 429
  const rlResp = await workerMod.handleRequest(
    new Request('https://meddig-teso.workers.dev/api/rarity/submit-batch', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'CF-Connecting-IP': '198.51.100.10' },
      body: JSON.stringify({
        dayNum: 50,
        turnstileToken: 'good-token',
        answers: [{ categoryId: 'hu_furdovaros', canonicalKey: 'norm:heviz' }]
      })
    }),
    { ...baseEnv, SUBMIT_RATE_LIMITER: { async limit() { return { success: false }; } } },
    { waitUntil() {} },
    { now: day50NoonUtc, fetch: mockTurnstileOk }
  );
  assert.equal(rlResp.status, 429, 'Rate-limited request must return 429');

  // Snapshot & Stats Edge Cache + profanity/injection filtering
  const waitPromises = [];
  const mockCtx = { waitUntil(p) { waitPromises.push(p); } };
  const readsBeforeSnap1 = d1Reads;
  const snap1 = await workerMod.handleRequest(
    new Request('https://meddig-teso.workers.dev/api/rarity/snapshot?day=50'),
    baseEnv,
    mockCtx,
    { cache: mockCache }
  );
  await Promise.all(waitPromises);
  assert.equal(snap1.status, 200);
  assert.equal(snap1.headers.get('X-Rarity-Cache'), 'MISS');
  assert.ok((snap1.headers.get('Cache-Control') || '').includes('max-age=60'));
  assert.equal(d1Reads - readsBeforeSnap1, 1);
  const snap1Json = await snap1.json();
  assert.equal(snap1Json.ok, true);
  assert.equal(Object.keys(snap1Json.categories).length, 8);
  assert.equal(snap1Json.categories.hu_furdovaros.total, 1, 'Injected D1 row must be excluded from snapshot total');
  assert.equal(snap1Json.categories.hu_furdovaros.counts['norm:heviz'], 1);
  assert.equal(snap1Json.categories.hu_furdovaros.labels['norm:heviz'], 'Hévíz');
  assert.equal(snap1Json.categories.hu_furdovaros.counts['norm:injected_bad_key'], undefined);
  assert.equal(snap1Json.categories.wiki_dinoszaurusz.total, 0, 'Pending answers must not appear in snapshot');

  // Second call hits Edge Cache -> zero extra D1 reads!
  const snap2 = await workerMod.handleRequest(
    new Request('https://meddig-teso.workers.dev/api/rarity/snapshot?day=50'),
    baseEnv,
    mockCtx,
    { cache: mockCache }
  );
  assert.equal(snap2.status, 200);
  assert.equal(snap2.headers.get('X-Rarity-Cache'), 'HIT');
  assert.equal(d1Reads, readsBeforeSnap1 + 1, 'Cached snapshot must not trigger extra D1 reads');

  // /api/rarity/stats reuses cached snapshot and exposes only verified labels
  const statsResp = await workerMod.handleRequest(
    new Request('https://meddig-teso.workers.dev/api/rarity/stats?day=50'),
    baseEnv,
    mockCtx,
    { cache: mockCache }
  );
  assert.equal(statsResp.status, 200);
  assert.equal(statsResp.headers.get('X-Rarity-Cache'), 'HIT');
  assert.equal(d1Reads, readsBeforeSnap1 + 1, 'Stats endpoint must reuse cached snapshot without D1 read');
  const statsJson = await statsResp.json();
  assert.equal(statsJson.ok, true);
  assert.equal(statsJson.totals.length, 1);
  assert.equal(statsJson.totals[0].total_submissions, 1);
  assert.equal(statsJson.answers.length, 1);
  assert.equal(statsJson.answers[0].display_label, 'Hévíz');

  // Ensure client wiki-api snapshot/batch helpers and app.js invariants
  const clientApiSandbox = createSandbox({
    location: { protocol: 'https:', origin: 'https://meddig-teso.workers.dev' },
    fetch: async (url) => {
      const sUrl = String(url);
      if (sUrl.includes('/api/rarity/snapshot?day=50')) {
        return new Response(JSON.stringify(snap1Json), { status: 200, headers: { 'Content-Type': 'application/json' } });
      }
      if (sUrl.includes('/api/rarity/submit-batch')) {
        return new Response(JSON.stringify({ ok: true, acceptedKnown: 1, acceptedPending: 0 }), { status: 200, headers: { 'Content-Type': 'application/json' } });
      }
      return new Response('err', { status: 500 });
    }
  });
  const cSnap = await clientApiSandbox.MeddigWiki.fetchDailyRaritySnapshot(50);
  assert.equal(cSnap.ok, true);
  assert.equal(cSnap.categories.hu_furdovaros.counts['norm:heviz'], 1);
  const cBatch = await clientApiSandbox.MeddigWiki.submitDailyRarityBatch({ dayNum: 50, turnstileToken: 't', answers: [] });
  assert.equal(cBatch.ok, true);

  const appJsPhase3 = fs.readFileSync(path.join(__dirname, 'app.js'), 'utf8');
  assert.equal(appJsPhase3.includes('submitCommunityRarity('), false, 'app.js must not call legacy per-round submitCommunityRarity');
  assert.ok(appJsPhase3.includes('loadStaticPriors') && appJsPhase3.includes('buildStaticPriorsSnapshot'), 'app.js must use 0-request static priors at start of daily game');
  assert.ok(appJsPhase3.includes('submitDailyRarityBatch'), 'app.js must submit batch at end of daily game');
  assert.ok(appJsPhase3.includes('r.isCustom || !r.catId || !r.canonicalKey'), 'app.js must exclude custom dictionary answers from batch submit');
  assert.ok(day50Json.categories.length === 8);

  // Worker /api/validate (server-trusted Daily-only Gemini + Workers AI semantic judge) tests
  const mockValidateDayObj = {
    schemaVersion: 1,
    dayNum: 50,
    date: '2026-12-20',
    categories: [
      {
        id: 'jat_edesseg',
        group: 'jatekos',
        prompt: 'Édesség',
        hint: 'Magyar vagy nemzetközi édesség',
        tiers: { 1: 'Csokoládé', 2: 'Keksz', 3: 'Cukorka', 4: 'Nyalóka', 5: 'Marcipán', 6: 'Bonbon', 7: 'Törökméz' },
        aliases: {},
        canonicalKeys: { 'norm:csokolade': 1, 'norm:keksz': 2 }
      }
    ]
  };
  const mockValidateAssets = {
    async fetch(req) {
      const u = new URL(req.url);
      if (u.pathname === '/days/50.json') {
        return new Response(JSON.stringify(mockValidateDayObj), { status: 200, headers: { 'Content-Type': 'application/json' } });
      }
      return new Response('not found', { status: 404 });
    }
  };
  const activeValidateNow = new Date('2026-12-20T12:00:00Z');
  workerMod.clearDayLookupCache();

  const aiUnavailableResp = await workerMod.handleRequest(
    new Request('https://meddig-teso.workers.dev/api/validate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ dayNum: 50, categoryId: 'jat_edesseg', answer: 'keks' })
    }),
    { ASSETS: mockValidateAssets },
    { waitUntil() {} },
    { now: activeValidateNow }
  );
  assert.equal(aiUnavailableResp.status, 503);

  const mockAi = {
    async run() {
      return { response: '{"valid":true,"canonical":"Keksz","tier":2,"reason":"valid sweet"}' };
    }
  };
  const aiBadPayloadResp = await workerMod.handleRequest(
    new Request('https://meddig-teso.workers.dev/api/validate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ dayNum: 50, categoryId: 'bad id!!', answer: 'keks' })
    }),
    { AI: mockAi, ASSETS: mockValidateAssets },
    { waitUntil() {} },
    { now: activeValidateNow }
  );
  assert.equal(aiBadPayloadResp.status, 400);

  const aiOkResp = await workerMod.handleRequest(
    new Request('https://meddig-teso.workers.dev/api/validate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ dayNum: 50, categoryId: 'jat_edesseg', answer: 'keks' })
    }),
    { AI: mockAi, ASSETS: mockValidateAssets },
    { waitUntil() {} },
    { now: activeValidateNow }
  );
  assert.equal(aiOkResp.status, 200);
  const aiOkJson = await aiOkResp.json();
  assert.equal(aiOkJson.ok, true);
  assert.equal(aiOkJson.valid, true);
  assert.equal(aiOkJson.canonical, 'Keksz');
  assert.equal(aiOkJson.tier, 2);
  workerMod.clearDayLookupCache();

  // Budapest timezone parity across CET/CEST midnight & non-Budapest host TZ
  const tzCases = [
    { iso: '2026-12-19T22:59:59Z', expectedDay: 49 }, // 23:59:59 CET
    { iso: '2026-12-19T23:00:00Z', expectedDay: 50 }, // 00:00:00 CET
    { iso: '2026-12-19T23:30:00Z', expectedDay: 50 }, // 00:30:00 CET
    { iso: '2027-07-15T21:59:59Z', expectedDay: 257 }, // 23:59:59 CEST
    { iso: '2027-07-15T22:00:00Z', expectedDay: 258 }  // 00:00:00 CEST
  ];
  for (const tc of tzCases) {
    const dt = new Date(tc.iso);
    const workerDay = workerMod.getCurrentBudapestDayNum(dt);
    const engineDay = engine.getDayNumber(dt);
    assert.equal(workerDay, tc.expectedDay, `Worker Budapest day mismatch at ${tc.iso}`);
    assert.equal(engineDay, workerDay, `Engine vs Worker Budapest day mismatch at ${tc.iso}`);
  }
  assert.equal(engine.getMsUntilNextBudapestMidnight(new Date('2026-12-19T22:59:30Z')), 30000);
  assert.equal(engine.getMsUntilNextBudapestMidnight(new Date('2026-12-19T23:00:01Z')), 86399000);
  assert.equal(engine.getMsUntilNextBudapestMidnight(new Date('2026-03-28T23:00:00Z')), 23 * 3600 * 1000); // spring DST day (23h)
  assert.equal(engine.getMsUntilNextBudapestMidnight(new Date('2026-10-24T22:00:00Z')), 25 * 3600 * 1000); // fall DST day (25h)

  for (const fakeTz of ['America/New_York', 'Asia/Tokyo']) {
    const childCode = `
      const fs = require('node:fs');
      const vm = require('node:vm');
      const sandbox = { console, Date, Math, Intl, Set, Map, JSON, Object, Array, Number, String, Boolean, RegExp, Error, Promise };
      sandbox.globalThis = sandbox;
      sandbox.window = sandbox;
      vm.runInNewContext(fs.readFileSync(${JSON.stringify(path.join(__dirname, 'rarity-shared.js'))}, 'utf8'), sandbox, { filename: 'rarity-shared.js' });
      vm.runInNewContext(fs.readFileSync(${JSON.stringify(path.join(__dirname, 'engine.js'))}, 'utf8'), sandbox, { filename: 'engine.js' });
      const e = sandbox.MeddigEngine;
      const dt = new Date('2026-12-19T23:30:00Z');
      console.log(JSON.stringify({
        day: e.getDayNumber(dt),
        roundtrip: e.getDayNumber(e.getDateFromDayNumber(50)),
        formatted: e.formatHuDate(e.getDateFromDayNumber(50)),
        formattedInstant: e.formatHuDate(dt),
        msLeft: e.getMsUntilNextBudapestMidnight(new Date('2026-12-19T22:59:30Z'))
      }));
    `;
    const out = execFileSync(process.execPath, ['-e', childCode], {
      env: { ...process.env, TZ: fakeTz },
      encoding: 'utf8'
    }).trim();
    const res = JSON.parse(out);
    assert.equal(res.day, 50, `TZ=${fakeTz}: getDayNumber at 2026-12-19T23:30:00Z must be 50`);
    assert.equal(res.roundtrip, 50, `TZ=${fakeTz}: getDayNumber(getDateFromDayNumber(50)) must be 50`);
    assert.equal(res.formatted, '2026. 12. 20.', `TZ=${fakeTz}: formatHuDate(day 50) mismatch`);
    assert.equal(res.formattedInstant, '2026. 12. 20.', `TZ=${fakeTz}: formatHuDate(instant) mismatch`);
    assert.equal(res.msLeft, 30000, `TZ=${fakeTz}: getMsUntilNextBudapestMidnight mismatch`);
  }

  // Security headers parity between public/_headers and worker/index.js + dist check
  const headersRaw = fs.readFileSync(path.join(__dirname, 'public', '_headers'), 'utf8');
  const rootHeaderBlockMatch = headersRaw.match(/^\/\*[ \t]*\r?\n((?:[ \t]+.+\r?\n?)*)/m);
  assert.ok(rootHeaderBlockMatch, 'public/_headers must define a /* rule block');
  const parsedRootHeaders = {};
  for (const line of rootHeaderBlockMatch[1].split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const colonIdx = trimmed.indexOf(':');
    assert.ok(colonIdx > 0, `Invalid header line in public/_headers: ${trimmed}`);
    parsedRootHeaders[trimmed.slice(0, colonIdx).trim()] = trimmed.slice(colonIdx + 1).trim();
  }
  const workerHeaderKeys = Object.keys(workerMod.SECURITY_HEADERS).sort();
  assert.deepEqual(
    Object.keys(parsedRootHeaders).sort(),
    workerHeaderKeys,
    'public/_headers /* security header keys must match worker SECURITY_HEADERS'
  );
  for (const k of workerHeaderKeys) {
    assert.equal(parsedRootHeaders[k], workerMod.SECURITY_HEADERS[k], `Header mismatch for ${k}`);
  }

  const { buildCloudflareDist } = await import('./scripts/build-cf.mjs');
  const distInfo = buildCloudflareDist();
  const distHeadersRaw = fs.readFileSync(path.join(distInfo.distDir, '_headers'), 'utf8');
  assert.equal(distHeadersRaw, headersRaw, 'dist/_headers must match public/_headers');
  assert.ok(/\/assets\/\*[\s\S]*?Cache-Control:\s*public,\s*max-age=31536000,\s*immutable/.test(headersRaw), 'public/_headers must mark /assets/* immutable');
  assert.ok(/\/index\.html[\s\S]*?Cache-Control:\s*no-cache/.test(headersRaw), 'public/_headers must mark /index.html no-cache');
  assert.ok(/https:\/\/challenges\.cloudflare\.com/.test(workerMod.SECURITY_HEADERS['Content-Security-Policy']), 'CSP must allow Turnstile origin');
  assert.ok(/script-src[^;]*https:\/\/static\.cloudflareinsights\.com/.test(workerMod.SECURITY_HEADERS['Content-Security-Policy']), 'CSP script-src must allow Cloudflare Web Analytics beacon');
  assert.ok(/connect-src[^;]*https:\/\/cloudflareinsights\.com/.test(workerMod.SECURITY_HEADERS['Content-Security-Policy']), 'CSP connect-src must allow Cloudflare Web Analytics ingest');
  assert.ok(distInfo.assetMap && Object.keys(distInfo.assetMap).length === 3, 'buildCloudflareDist must emit 3 minified hashed bundles (styles, app, practice-data)');
  const distIndexHtml = fs.readFileSync(path.join(distInfo.distDir, 'index.html'), 'utf8');
  for (const [origFile, hashedPath] of Object.entries(distInfo.assetMap)) {
    assert.ok(/^assets\/.+\.[0-9a-f]{8}\.(?:js|css)$/.test(hashedPath), `Bad hashed path for ${origFile}: ${hashedPath}`);
    assert.ok(fs.existsSync(path.join(distInfo.distDir, hashedPath)), `Missing hashed asset on disk: ${hashedPath}`);
  }
  assert.ok(distIndexHtml.includes(distInfo.assetMap['styles.css']), 'dist/index.html must reference minified styles bundle');
  const distScriptTags = distIndexHtml.match(/<script\b[^>]*\bsrc=["'][^"']+["'][^>]*>\s*<\/script\s*>/gi) || [];
  assert.equal(distScriptTags.length, 2, `dist/index.html must have exactly 2 <script src> tags (app bundle + CF Web Analytics), got ${distScriptTags.length}`);
  assert.ok(distScriptTags[0].includes(distInfo.assetMap['app.js']), 'dist/index.html first script must reference hashed app bundle');
  assert.ok(
    distScriptTags[1].includes("src='https://static.cloudflareinsights.com/beacon.min.js'") &&
    distScriptTags[1].includes("type='module'") &&
    distScriptTags[1].includes('b92eda59dbc14294b920e1b5ffff1a9a'),
    'dist/index.html second script must be the Cloudflare Web Analytics beacon'
  );
  assert.equal(indexHtml.includes('cloudflareinsights.com'), false, 'Source index.html must remain offline without Cloudflare Web Analytics');
  assert.equal(/data-[a-z0-9-]+\.js/i.test(distIndexHtml), false, 'dist/index.html must not eagerly load data-*.js');
  assert.ok(
    distIndexHtml.includes(`<meta name="meddig-practice-bundle" content="${distInfo.assetMap['practice-data.js']}">`),
    'dist/index.html must expose lazy practice-data bundle via meta tag'
  );
  const gscVerifyPath = path.join(distInfo.distDir, 'google16c3c4d5b70c79b1.html');
  assert.ok(fs.existsSync(gscVerifyPath), 'dist/google16c3c4d5b70c79b1.html must exist');
  assert.equal(
    fs.readFileSync(gscVerifyPath, 'utf8'),
    'google-site-verification: google16c3c4d5b70c79b1.html',
    'dist/google16c3c4d5b70c79b1.html must have exact Google verification text'
  );
  const robotsPath = path.join(distInfo.distDir, 'robots.txt');
  assert.ok(fs.existsSync(robotsPath), 'dist/robots.txt must exist');
  const robotsTxt = fs.readFileSync(robotsPath, 'utf8');
  assert.ok(robotsTxt.includes('Allow: /'), 'dist/robots.txt must allow root');
  assert.ok(robotsTxt.includes('Disallow: /api/'), 'dist/robots.txt must disallow /api/');
  assert.ok(
    robotsTxt.includes('Sitemap: https://meddig-teso.meddigteso.workers.dev/sitemap.xml'),
    'dist/robots.txt must reference sitemap.xml'
  );
  const sitemapPath = path.join(distInfo.distDir, 'sitemap.xml');
  assert.ok(fs.existsSync(sitemapPath), 'dist/sitemap.xml must exist');
  const sitemapXml = fs.readFileSync(sitemapPath, 'utf8');
  assert.ok(
    sitemapXml.includes('<loc>https://meddig-teso.meddigteso.workers.dev/</loc>'),
    'dist/sitemap.xml must include canonical root URL'
  );
  assert.ok(/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/.test(sitemapXml), 'dist/sitemap.xml must include YYYY-MM-DD lastmod');
  assert.ok(
    distIndexHtml.includes('<link rel="canonical" href="https://meddig-teso.meddigteso.workers.dev/">'),
    'dist/index.html must include canonical link'
  );
  assert.ok(distIndexHtml.includes('property="og:locale" content="hu_HU"'), 'dist/index.html must include hu_HU og:locale');
  assert.ok(distIndexHtml.includes('<noscript>'), 'dist/index.html must include <noscript> SEO fallback');
  const ldJsonMatch = distIndexHtml.match(/<script\s+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script\s*>/i);
  assert.ok(ldJsonMatch, 'dist/index.html must include JSON-LD script block');
  const ldJsonObj = JSON.parse(ldJsonMatch[1]);
  assert.ok(Array.isArray(ldJsonObj['@graph']), 'JSON-LD must use @graph array');
  const webSiteNode = ldJsonObj['@graph'].find(n => n && n['@type'] === 'WebSite');
  const webAppNode = ldJsonObj['@graph'].find(n => n && n['@type'] === 'WebApplication');
  assert.ok(webSiteNode, 'JSON-LD @graph must include WebSite node');
  assert.equal(webSiteNode.name, 'Meddig, tesó?', 'WebSite name must match brand');
  assert.equal(webSiteNode.alternateName, 'Meddig tesó', 'WebSite alternateName must match');
  assert.equal(webSiteNode.url, 'https://meddig-teso.meddigteso.workers.dev/', 'WebSite url must match canonical site URL');
  assert.ok(webAppNode, 'JSON-LD @graph must include WebApplication node');
  assert.equal(webAppNode.url, 'https://meddig-teso.meddigteso.workers.dev/', 'WebApplication url must match canonical site URL');
  const faviconSvgPath = path.join(distInfo.distDir, 'favicon.svg');
  assert.ok(fs.existsSync(faviconSvgPath), 'dist/favicon.svg must exist');
  const faviconSvg = fs.readFileSync(faviconSvgPath, 'utf8');
  assert.ok(faviconSvg.includes('<svg') && faviconSvg.includes('viewBox="0 0 64 64"'), 'dist/favicon.svg must be valid 64x64 SVG');
  const faviconPngPath = path.join(distInfo.distDir, 'favicon.png');
  assert.ok(fs.existsSync(faviconPngPath), 'dist/favicon.png must exist');
  const faviconPngBuf = fs.readFileSync(faviconPngPath);
  assert.deepEqual(
    [...faviconPngBuf.subarray(0, 8)],
    [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a],
    'dist/favicon.png must have valid PNG magic bytes'
  );
  assert.equal(faviconPngBuf.readUInt32BE(16), 192, 'dist/favicon.png width must be 192');
  assert.equal(faviconPngBuf.readUInt32BE(20), 192, 'dist/favicon.png height must be 192');
  const faviconIcoPath = path.join(distInfo.distDir, 'favicon.ico');
  assert.ok(fs.existsSync(faviconIcoPath), 'dist/favicon.ico must exist');
  const faviconIcoBuf = fs.readFileSync(faviconIcoPath);
  assert.deepEqual(
    [...faviconIcoBuf.subarray(0, 4)],
    [0x00, 0x00, 0x01, 0x00],
    'dist/favicon.ico must have valid ICO header'
  );
  assert.equal(faviconIcoBuf.readUInt16LE(4), 3, 'dist/favicon.ico must contain exactly 3 icon sizes');
  const icoSizes = [0, 1, 2].map(i => `${faviconIcoBuf[6 + i * 16]}x${faviconIcoBuf[7 + i * 16]}`).sort();
  assert.deepEqual(icoSizes, ['16x16', '32x32', '48x48'], 'dist/favicon.ico must contain 16x16, 32x32, and 48x48');
  assert.ok(distIndexHtml.includes('<link rel="icon" href="/favicon.ico" sizes="any">'), 'dist/index.html must link /favicon.ico');
  assert.ok(distIndexHtml.includes('<link rel="icon" type="image/svg+xml" href="/favicon.svg">'), 'dist/index.html must link /favicon.svg');
  assert.ok(distIndexHtml.includes('<link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png">'), 'dist/index.html must link /icon-192.png 192x192');
  assert.ok(distIndexHtml.includes('rel="apple-touch-icon"'), 'dist/index.html must include apple-touch-icon');
  assert.equal(
    distIndexHtml.includes('<link rel="icon" type="image/svg+xml" href="data:image/svg+xml'),
    false,
    'dist/index.html must replace inline SVG data URI favicon'
  );
  assert.ok(indexHtml.includes('data:image/svg+xml'), 'Source index.html must retain inline SVG data URI favicon');
  assert.equal(indexHtml.includes('workers.dev'), false, 'Source index.html must remain offline without workers.dev URL');
  assert.equal(indexHtml.includes('application/ld+json'), false, 'Source index.html must remain offline without JSON-LD');
  assert.ok(headersRaw.includes('/robots.txt'), 'public/_headers must include /robots.txt');
  assert.ok(headersRaw.includes('/sitemap.xml'), 'public/_headers must include /sitemap.xml');
  assert.ok(headersRaw.includes('/google16c3c4d5b70c79b1.html'), 'public/_headers must include /google16c3c4d5b70c79b1.html');
  assert.ok(headersRaw.includes('/favicon.ico'), 'public/_headers must include /favicon.ico');
  assert.ok(headersRaw.includes('/favicon.svg'), 'public/_headers must include /favicon.svg');
  assert.ok(headersRaw.includes('/favicon.png'), 'public/_headers must include /favicon.png');
  const minAppCode = fs.readFileSync(path.join(distInfo.distDir, distInfo.assetMap['app.js']), 'utf8');
  new vm.Script(minAppCode, { filename: distInfo.assetMap['app.js'] });
  const minPracticeCode = fs.readFileSync(path.join(distInfo.distDir, distInfo.assetMap['practice-data.js']), 'utf8');
  const practiceBox = { window: null, globalThis: null };
  practiceBox.window = practiceBox;
  practiceBox.globalThis = practiceBox;
  vm.createContext(practiceBox);
  vm.runInContext(minPracticeCode, practiceBox, { filename: distInfo.assetMap['practice-data.js'] });
  assert.equal(practiceBox.MEDDIG_CATEGORIES.length, 665, 'Minified practice-data bundle must populate all 665 categories');
  assert.ok(distInfo.bundleStats.css.minBytes < distInfo.bundleStats.css.rawBytes, 'CSS bundle must be smaller after minification');
  assert.ok(distInfo.bundleStats.coreJs.minBytes < distInfo.bundleStats.coreJs.rawBytes, 'Core JS bundle must be smaller after minification');
  assert.ok(distInfo.bundleStats.practiceDataJs.minBytes < distInfo.bundleStats.practiceDataJs.rawBytes, 'Practice data JS bundle must be smaller after minification');
  assert.equal(fs.existsSync(path.join(__dirname, 'netlify.toml')), false, 'netlify.toml must be removed');
  assert.equal(fs.existsSync(path.join(__dirname, 'vercel.json')), false, 'vercel.json must be removed');
}
console.log('   OK: Cloudflare Worker & EU D1 schema assertions passed.');

// ---------------------------------------------------------------------------
// 7. Immutable Daily Files (days/*.json), Parity, Guard & Fallback Tests
// ---------------------------------------------------------------------------
console.log('7. Checking immutable days/*.json, schema, 20-day anti-repeat, Day 50 parity, immutability guard, & fallback...');
{
  const genDaysMod = await import('./scripts/generate-days.mjs');
  const daysDir = path.join(__dirname, 'days');
  const indexPath = path.join(daysDir, 'index.json');
  assert.ok(fs.existsSync(indexPath), 'days/index.json must exist');

  const indexObj = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
  assert.equal(indexObj.schemaVersion, 1, 'days/index.json schemaVersion must be 1');
  assert.ok(Array.isArray(indexObj.days) && indexObj.days.length > 0, 'days/index.json days array must be non-empty');
  assert.equal(indexObj.count, indexObj.days.length, 'days/index.json count must match days.length');

  const diskDayFiles = fs.readdirSync(daysDir).filter(f => /^\d+\.json$/.test(f)).map(f => Number(f.slice(0, -5))).sort((a, b) => a - b);
  assert.deepEqual(
    indexObj.days.map(d => d.dayNum),
    diskDayFiles,
    'days/index.json entries must match days/<n>.json files 1-to-1 and be sorted ascending'
  );
  const maxDay = diskDayFiles[diskDayFiles.length - 1];
  assert.equal(indexObj.latestDayNum, maxDay, 'days/index.json latestDayNum must equal max day file');
  for (let i = 0; i < diskDayFiles.length; i++) {
    assert.equal(diskDayFiles[i], i + 1, `days/ sequence must be contiguous starting at 1 (missing #${i + 1})`);
  }
  const todayNum = engine.getDayNumber(new Date());
  assert.ok(maxDay >= todayNum + 13, `days/ must include at least 14 days ahead from today (#${todayNum}), got max #${maxDay}`);

  const anyEmojiRe = /\p{Extended_Pictographic}|\u200d|\ufe0f/u;
  const lastSeenByCat = new Map();
  const loadedDaysMap = new Map();

  for (const idxEntry of indexObj.days) {
    const filePath = path.join(daysDir, `${idxEntry.dayNum}.json`);
    const rawStr = fs.readFileSync(filePath, 'utf8');
    assert.equal(anyEmojiRe.test(rawStr), false, `days/${idxEntry.dayNum}.json must not contain emojis`);

    const dayObj = JSON.parse(rawStr);
    loadedDaysMap.set(idxEntry.dayNum, dayObj);

    assert.equal(dayObj.schemaVersion, 1, `days/${idxEntry.dayNum}.json schemaVersion must be 1`);
    assert.equal(dayObj.dayNum, idxEntry.dayNum, `days/${idxEntry.dayNum}.json dayNum mismatch`);
    const expectedIso = genDaysMod.getBudapestIsoDateFromDayNumber(idxEntry.dayNum);
    assert.equal(dayObj.date, expectedIso, `days/${idxEntry.dayNum}.json date mismatch`);
    assert.equal(idxEntry.date, expectedIso, `days/index.json date mismatch for #${idxEntry.dayNum}`);
    assert.ok(dayObj.dateLabel && typeof dayObj.dateLabel === 'string', `days/${idxEntry.dayNum}.json missing dateLabel`);

    const { contentHash, ...withoutHash } = dayObj;
    assert.ok(typeof contentHash === 'string' && contentHash.startsWith('sha256:'), `days/${idxEntry.dayNum}.json missing sha256 contentHash`);
    const recomputedHash = genDaysMod.computeContentHash(withoutHash);
    assert.equal(contentHash, recomputedHash, `days/${idxEntry.dayNum}.json contentHash mismatch`);
    assert.equal(idxEntry.contentHash, contentHash, `days/index.json contentHash mismatch for #${idxEntry.dayNum}`);

    assert.ok(Array.isArray(dayObj.categories) && dayObj.categories.length === 8, `days/${idxEntry.dayNum}.json must have 8 categories`);
    assert.ok(Array.isArray(dayObj.gems) && dayObj.gems.length === 8, `days/${idxEntry.dayNum}.json must have 8 gems`);

    const grpCounts = { magyarorszag: 0, altalanos: 0, jatekos: 0, kviz: 0 };
    const seenCatIds = new Set();
    const seenTags = new Set();
    let hardCount = 0;

    for (let i = 0; i < dayObj.categories.length; i++) {
      const c = dayObj.categories[i];
      assert.ok(c.id && c.group && c.prompt, `Invalid category in days/${idxEntry.dayNum}.json`);
      assert.ok(!seenCatIds.has(c.id), `Duplicate category ${c.id} in days/${idxEntry.dayNum}.json`);
      seenCatIds.add(c.id);
      if (c.topicTag) {
        assert.ok(!seenTags.has(c.topicTag), `Duplicate topicTag "${c.topicTag}" in days/${idxEntry.dayNum}.json`);
        seenTags.add(c.topicTag);
      }
      grpCounts[c.group] += 1;

      if (lastSeenByCat.has(c.id)) {
        const gap = idxEntry.dayNum - lastSeenByCat.get(c.id);
        assert.ok(gap >= 20, `days/*.json 20-day anti-repeat violated for ${c.id} on day #${idxEntry.dayNum} (gap=${gap})`);
      }
      lastSeenByCat.set(c.id, idxEntry.dayNum);

      if (c.hard || c.constraint) {
        hardCount += 1;
        assert.ok(c.constraint && c.constraint.type && c.constraint.label, `Invalid constraint on ${c.id} day #${idxEntry.dayNum}`);
      }

      const gem = dayObj.gems[i];
      assert.ok(gem && gem.answer, `Missing gem for ${c.id} on day #${idxEntry.dayNum}`);
      assert.equal(
        engine.checkConstraint(gem.answer, c.constraint).ok,
        true,
        `Gem "${gem.answer}" violates constraint on ${c.id} day #${idxEntry.dayNum}`
      );

      assert.ok(c.canonicalKeys && typeof c.canonicalKeys === 'object', `Missing canonicalKeys on ${c.id} day #${idxEntry.dayNum}`);
      const expectedKeys = genDaysMod.buildCanonicalKeysMap(engine, c);
      assert.ok(Object.keys(c.canonicalKeys).length > 0, `Empty canonicalKeys on ${c.id} day #${idxEntry.dayNum}`);
      assert.deepEqual(c.canonicalKeys, expectedKeys, `canonicalKeys mismatch on ${c.id} day #${idxEntry.dayNum}`);
    }

    if (idxEntry.dayNum <= 52) {
      assert.equal(hardCount, 3, `Legacy frozen days/${idxEntry.dayNum}.json must keep 3 constrained rounds`);
    } else {
      assert.equal(hardCount, 0, `Future days/${idxEntry.dayNum}.json must have 0 constrained rounds`);
    }
    if (idxEntry.dayNum <= 63) {
      for (const grp of Object.keys(grpCounts)) {
        assert.equal(grpCounts[grp], 2, `Legacy frozen days/${idxEntry.dayNum}.json group ${grp} must have 2 categories`);
      }
    } else {
      assert.ok(grpCounts.altalanos + grpCounts.jatekos >= 5 && grpCounts.altalanos + grpCounts.jatekos <= 6, `days/${idxEntry.dayNum}.json expected 5-6 altalanos+jatekos`);
      assert.ok(grpCounts.magyarorszag >= 1 && grpCounts.magyarorszag <= 2, `days/${idxEntry.dayNum}.json expected 1-2 magyarorszag`);
      assert.ok(grpCounts.kviz >= 0 && grpCounts.kviz <= 1, `days/${idxEntry.dayNum}.json expected 0-1 kviz`);
      assert.equal(dayObj.categories.filter(c => c.isWikiTopic).length, 0, `days/${idxEntry.dayNum}.json expected 0 forced wiki topics`);
    }
  }

  // Day 50 live parity proof against current client engine + daily-questions.json
  const dailyJsonPath = path.join(__dirname, 'daily-questions.json');
  if (fs.existsSync(dailyJsonPath)) {
    const dailyJson = JSON.parse(fs.readFileSync(dailyJsonPath, 'utf8'));
    const paritySandbox = createSandbox();
    paritySandbox.MeddigEngine.registerExternalDailyData(dailyJson);

    // Generic round-trip test for dailyJson.startDayNum
    const sampleDayNum = Number(dailyJson.startDayNum);
    const samplePuzzle = paritySandbox.MeddigEngine.getDailyPuzzle(sampleDayNum);
    const roundTripPayload = genDaysMod.buildDayPayloadFromPuzzle(paritySandbox.MeddigEngine, samplePuzzle);
    assert.equal(roundTripPayload.dayNum, sampleDayNum);
    assert.equal(roundTripPayload.categories.length, 8);
    assert.equal(roundTripPayload.gems.length, 8);

    // Exact parity check for the first regenerated future day (today + 2, Day 52) or Day 50 if pre-Phase-4
    const todayBudapest = paritySandbox.MeddigEngine.getDayNumber(new Date());
    const parityDay = (sampleDayNum === 50 && loadedDaysMap.has(52) && dailyJson.version >= 4)
      ? 52
      : (sampleDayNum === 50 && loadedDaysMap.has(50) ? 50 : null);
    if (parityDay !== null && dailyJson.version < 4) {
      const live50 = paritySandbox.MeddigEngine.getDailyPuzzle(50);
      const file50 = loadedDaysMap.get(50);
      const clonePlain = (v) => JSON.parse(JSON.stringify(v));
      assert.equal(file50.dateLabel, live50.dateLabel, 'Day 50 dateLabel parity mismatch');
      assert.equal(file50.featuredNote, live50.featuredNote || null, 'Day 50 featuredNote parity mismatch');
      assert.deepEqual(
        file50.gems,
        clonePlain(live50.gems.map(g => (g ? { prompt: g.prompt, answer: g.answer, tier: g.tier } : null))),
        'Day 50 gems parity mismatch'
      );
      for (let i = 0; i < 8; i++) {
        const lc = live50.categories[i];
        const fc = file50.categories[i];
        assert.equal(fc.id, lc.id, `Day 50 slot ${i} id mismatch`);
        assert.equal(fc.group, lc.group, `Day 50 slot ${i} group mismatch`);
        assert.equal(fc.prompt, lc.prompt, `Day 50 slot ${i} prompt mismatch`);
        assert.equal(fc.hint, lc.hint || '', `Day 50 slot ${i} hint mismatch`);
        assert.equal(fc.person, Boolean(lc.person), `Day 50 slot ${i} person mismatch`);
        assert.equal(fc.isWikiTopic, Boolean(lc.isWikiTopic), `Day 50 slot ${i} isWikiTopic mismatch`);
        assert.equal(fc.hard, Boolean(lc.hard && lc.constraint), `Day 50 slot ${i} hard mismatch`);
        assert.deepEqual(fc.constraint, lc.constraint ? clonePlain(lc.constraint) : null, `Day 50 slot ${i} constraint mismatch`);
        assert.deepEqual(fc.aliases, clonePlain(Object.fromEntries(Object.entries(lc.aliases || {}).sort())), `Day 50 slot ${i} aliases mismatch`);
        for (let t = 1; t <= 7; t++) {
          assert.equal(fc.tiers[String(t)], lc.tiers[t] || lc.tiers[String(t)] || '', `Day 50 slot ${i} tier ${t} mismatch`);
        }
        // Verify evaluateAnswer matches identically for gem answer
        const gemAns = file50.gems[i].answer;
        const evalLive = paritySandbox.MeddigEngine.evaluateAnswer(lc, gemAns, []);
        const evalFile = paritySandbox.MeddigEngine.evaluateAnswer(fc, gemAns, []);
        assert.equal(evalFile.ok, true, `Day 50 slot ${i} file category must accept its gem`);
        assert.equal(evalFile.canonical, evalLive.canonical);
        assert.equal(evalFile.canonicalKey, evalLive.canonicalKey);
        assert.equal(evalFile.tier, evalLive.tier);
      }
    } else if (loadedDaysMap.has(todayBudapest)) {
      // Frozen day must still accept every one of its own gems cleanly
      const frozenToday = loadedDaysMap.get(todayBudapest);
      for (let i = 0; i < 8; i++) {
        const fc = frozenToday.categories[i];
        const gemAns = frozenToday.gems[i].answer;
        const evalFile = paritySandbox.MeddigEngine.evaluateAnswer(fc, gemAns, []);
        assert.equal(evalFile.ok, true, `Frozen day #${todayBudapest} slot ${i} must accept its gem`);
      }
    }
  }

  // History seeding test: adding a synthetic 169th category and generating day 51 must NOT repeat days 32..50
  {
    const syntheticCat = {
      id: 'hu_synthetic_test_169',
      group: 'magyarorszag',
      topicTag: 'synthetic_169',
      harder: true,
      prompt: 'Teszt szintetikus kategória',
      hint: 'Teszt',
      person: false,
      tiers: {
        1: 'TesztEgy',
        2: 'TesztKetto',
        3: 'TesztHarom',
        4: 'TesztNegy',
        5: 'TesztOt',
        6: 'TesztHat',
        7: 'TesztHet'
      },
      aliases: {}
    };
    const { engine: seedEngine } = genDaysMod.loadEngineInSandbox([syntheticCat]);
    if (fs.existsSync(dailyJsonPath)) {
      seedEngine.registerExternalDailyData(JSON.parse(fs.readFileSync(dailyJsonPath, 'utf8')));
    }
    const first50 = [];
    for (let d = 1; d <= 50; d++) {
      first50.push(loadedDaysMap.get(d));
    }
    seedEngine.seedDailyPlanHistory(first50, 50);
    const recent32to50 = new Set();
    for (let d = 32; d <= 50; d++) {
      for (const c of loadedDaysMap.get(d).categories) {
        recent32to50.add(c.id);
      }
    }
    const day51 = seedEngine.getDailyPuzzle(51);
    assert.equal(day51.categories.length, 8);
    for (const c of day51.categories) {
      assert.equal(recent32to50.has(c.id), false, `Seeded Day 51 must not repeat ${c.id} from Days 32..50`);
    }
  }

  // Immutability guard tests (real git check + ma+1 cutoff boundary checks)
  {
    const gitCheck = genDaysMod.checkGitDaysImmutability();
    assert.equal(gitCheck.ok, true, 'Real git immutability check must pass');

    assert.throws(
      () => genDaysMod.validateImmutabilityDiff({ diffLines: ['M\tdays/50.json'], maxImmutableDay: 51 }),
      /Immutable daily file violation/
    );
    assert.throws(
      () => genDaysMod.validateImmutabilityDiff({ diffLines: ['M\tdays/51.json'], maxImmutableDay: 51 }),
      /Immutable daily file violation/
    );
    assert.equal(
      genDaysMod.validateImmutabilityDiff({ diffLines: ['M\tdays/52.json'], maxImmutableDay: 51 }),
      true,
      'Modifying day > ma+1 must be allowed with explicit regeneration'
    );
    assert.throws(
      () => genDaysMod.validateImmutabilityDiff({ diffLines: ['D\tdays/55.json'], maxImmutableDay: 51 }),
      /Immutable daily file violation/
    );
    assert.throws(
      () => genDaysMod.validateImmutabilityDiff({ diffLines: ['D\tdays/12.json'], maxImmutableDay: 51 }),
      /Immutable daily file violation/
    );
    assert.throws(
      () => genDaysMod.validateImmutabilityDiff({
        diffLines: ['M\tdays/index.json'],
        maxImmutableDay: 51,
        baseIndex: { days: [{ dayNum: 51, date: '2026-12-21', contentHash: 'sha256:aaa' }] },
        currentIndex: { days: [{ dayNum: 51, date: '2026-12-21', contentHash: 'sha256:bbb' }] }
      }),
      /contentHash changed/
    );
    assert.throws(
      () => genDaysMod.validateImmutabilityDiff({
        diffLines: ['M\tdays/index.json'],
        maxImmutableDay: 51,
        baseIndex: { days: [{ dayNum: 50, date: '2026-12-20', contentHash: 'sha256:aaa' }] },
        currentIndex: { days: [] }
      }),
      /was removed/
    );
    assert.equal(
      genDaysMod.validateImmutabilityDiff({
        diffLines: ['A\tdays/99.json', 'M\tdays/52.json', 'M\tdays/index.json'],
        maxImmutableDay: 51,
        baseIndex: {
          days: [
            { dayNum: 51, date: '2026-12-21', contentHash: 'sha256:aaa' },
            { dayNum: 52, date: '2026-12-22', contentHash: 'sha256:old' }
          ]
        },
        currentIndex: {
          days: [
            { dayNum: 51, date: '2026-12-21', contentHash: 'sha256:aaa' },
            { dayNum: 52, date: '2026-12-22', contentHash: 'sha256:new' },
            { dayNum: 99, date: '2027-02-07', contentHash: 'sha256:ccc' }
          ]
        }
      }),
      true
    );
  }

  // Client official loader + offline/single-bundle fallback tests
  {
    const day50Payload = loadedDaysMap.get(50);
    const officialSandbox = createSandbox({
      fetch: async (url) => {
        if (String(url) === './days/50.json') {
          return { ok: true, async json() { return day50Payload; } };
        }
        return { ok: false, status: 404 };
      }
    });
    const loaded50 = await officialSandbox.MeddigEngine.loadOfficialDailyPuzzle(50);
    assert.equal(loaded50.isOfficial, true, 'loadOfficialDailyPuzzle(50) must return isOfficial=true');
    assert.equal(officialSandbox.MeddigEngine.getDailyPuzzle(50).isOfficial, true, 'getDailyPuzzle(50) must return cached official puzzle');

    const failSandbox = createSandbox({
      fetch: async () => ({ ok: false, status: 404 })
    });
    const fallback50 = await failSandbox.MeddigEngine.loadOfficialDailyPuzzle(50);
    assert.equal(fallback50.isOfficial, false, '404 fallback must return isOfficial=false');
    assert.equal(fallback50.categories.length, 8);

    const bundleSandbox = createSandbox({
      MEDDIG_SINGLE_BUNDLE: true,
      fetch: async () => { throw new Error('Single bundle must not fetch ./days/*.json'); }
    });
    const bundle50 = await bundleSandbox.MeddigEngine.loadOfficialDailyPuzzle(50);
    assert.equal(bundle50.isOfficial, false, 'MEDDIG_SINGLE_BUNDLE must use local fallback with isOfficial=false');
    assert.equal(bundle50.categories.length, 8);

    const appJsSrc = fs.readFileSync(path.join(__dirname, 'app.js'), 'utf8');
    assert.ok(appJsSrc.includes('gameState.puzzle.isOfficial === true'), 'app.js must require isOfficial === true before submitting community rarity');
    assert.ok(appJsSrc.includes('Nem hivatalos'), 'app.js must display Hungarian unofficial notice');
  }

  // dist/days/ & public/_headers cache policy checks
  {
    const headersRaw = fs.readFileSync(path.join(__dirname, 'public', '_headers'), 'utf8');
    assert.ok(/\/days\/\*[\s\S]*?Cache-Control:\s*public,\s*max-age=31536000,\s*immutable/.test(headersRaw), 'public/_headers must mark /days/* immutable');
    assert.ok(/\/days\/index\.json[\s\S]*?!\s*Cache-Control[\s\S]*?Cache-Control:\s*public,\s*max-age=300/.test(headersRaw), 'public/_headers must detach Cache-Control and set short max-age for /days/index.json');

    const { buildCloudflareDist } = await import('./scripts/build-cf.mjs');
    const distInfo = buildCloudflareDist();
    assert.ok(fs.existsSync(path.join(distInfo.distDir, 'days', 'index.json')), 'dist/days/index.json must exist');
    for (const d of diskDayFiles) {
      assert.ok(fs.existsSync(path.join(distInfo.distDir, 'days', `${d}.json`)), `dist/days/${d}.json must exist`);
    }
  }
}
console.log('   OK: Immutable days/*.json, parity, guard, fallback, & cache header assertions passed.');

// 14. Phase 4 checks: hierarchical priors, percentile wikiPools, HMAC rate limit, migration 0003,
//     idempotent finalization & cron, /api/rarity/final, client final km recalc, & UI invariants
console.log('14. Running Phase 4 checks (priors, percentiles, HMAC, cron finalize, final km recalc, UI)...');
{
  const workerMod = await import('./worker/index.js');
  const genDailyMod = await import('./scripts/generate-daily.mjs');
  const genDaysMod = await import('./scripts/generate-days.mjs');
  const anyEmojiRe = /\p{Extended_Pictographic}|\u200d|\ufe0f/u;

  // 14a. Migration 0003 checks (zero emoji, zero PII, WITHOUT ROWID)
  const sql0001 = fs.readFileSync(path.join(__dirname, 'migrations', '0001_init.sql'), 'utf8');
  const sql0002 = fs.readFileSync(path.join(__dirname, 'migrations', '0002_optimize_rarity.sql'), 'utf8');
  const sql0003 = fs.readFileSync(path.join(__dirname, 'migrations', '0003_history_and_final.sql'), 'utf8');
  assert.equal(anyEmojiRe.test(sql0003), false, 'migrations/0003_history_and_final.sql must not contain emojis');
  assert.ok(!/ip_address|user_agent|turnstile_token|rate_limit_salt/i.test(sql0003), '0003 must not store PII');
  assert.ok(sql0003.includes('category_history') && sql0003.includes('category_history_totals') && sql0003.includes('daily_final'));

  // 14b. wrangler.jsonc rate limit 60/60s + Cron Trigger
  const wranglerRaw = fs.readFileSync(path.join(__dirname, 'wrangler.jsonc'), 'utf8');
  assert.ok(/"limit":\s*60/.test(wranglerRaw), 'wrangler.jsonc must raise SUBMIT_RATE_LIMITER to 60/60s');
  assert.ok(/"crons":\s*\[\s*"35 23 \* \* \*"\s*\]/.test(wranglerRaw), 'wrangler.jsonc must configure daily cron 35 23 * * *');

  // 14c. Shared prior hierarchy parity & math
  assert.equal(engine.resolvePriorPct, sandbox.MeddigShared.resolvePriorPct, 'engine must reuse MeddigShared.resolvePriorPct');
  assert.equal(engine.computeEffectiveRarity, sandbox.MeddigShared.computeEffectiveRarity, 'engine must reuse MeddigShared.computeEffectiveRarity');
  assert.deepEqual(
    JSON.parse(JSON.stringify(workerMod.resolvePriorPct({ tier: 2, historyHits: 10, historyTotal: 50 }))),
    JSON.parse(JSON.stringify(engine.resolvePriorPct({ tier: 2, historyHits: 10, historyTotal: 50 }))),
    'worker resolvePriorPct must match MeddigShared/engine'
  );
  assert.deepEqual(
    JSON.parse(JSON.stringify(workerMod.computeEffectiveRarity({ todayHits: 3, todayTotal: 15, tier: 3, historyHits: 10, historyTotal: 50 }))),
    JSON.parse(JSON.stringify(engine.computeEffectiveRarity({ todayHits: 3, todayTotal: 15, tier: 3, historyHits: 10, historyTotal: 50 }))),
    'worker computeEffectiveRarity must match MeddigShared/engine'
  );

  const tierOnlyPrior = engine.resolvePriorPct({ tier: 1, historyHits: 3, historyTotal: 10 });
  assert.equal(tierOnlyPrior.priorSource, 'tier', 'historyTotal < 20 must fall back to tier prior');
  assert.equal(tierOnlyPrior.priorPct, 40.0);

  const histPrior = engine.resolvePriorPct({ tier: 1, historyHits: 10, historyTotal: 100 });
  assert.equal(histPrior.priorSource, 'history', 'historyTotal >= 20 must use historical prior');
  assert.ok(histPrior.priorPct > 8 && histPrior.priorPct < 14, `Unexpected historical prior: ${histPrior.priorPct}`);

  const effZero = engine.computeEffectiveRarity({ todayHits: 0, todayTotal: 0, tier: 4 });
  assert.equal(effZero.isEstimated, true, 'Zero live votes must be marked estimated');
  assert.equal(effZero.tier, 4);

  const effLow = engine.computeEffectiveRarity({ todayHits: 2, todayTotal: 5, tier: 4 });
  assert.equal(effLow.isEstimated, true, 'todayTotal < PRIOR_WEIGHT must be marked estimated');

  const effHigh = engine.computeEffectiveRarity({ todayHits: 40, todayTotal: 100, tier: 4 });
  assert.equal(effHigh.isEstimated, false, 'todayTotal >= PRIOR_WEIGHT must not be marked estimated');
  assert.equal(effHigh.tier, 1, '40% live ratio should resolve to tier 1');

  // 14d. HMAC salted rate limit key
  const reqIp1 = new Request('https://meddig-teso.workers.dev/api/rarity/submit-batch', {
    headers: { 'CF-Connecting-IP': '198.51.100.42' }
  });
  const rkSaltA1 = await workerMod.computeEphemeralRateKey(reqIp1, { RATE_LIMIT_SALT: 'salt-A' });
  const rkSaltA2 = await workerMod.computeEphemeralRateKey(reqIp1, { RATE_LIMIT_SALT: 'salt-A' });
  const rkSaltB = await workerMod.computeEphemeralRateKey(reqIp1, { RATE_LIMIT_SALT: 'salt-B' });
  const rkFallback = await workerMod.computeEphemeralRateKey(reqIp1, {});
  assert.equal(rkSaltA1, rkSaltA2, 'HMAC key must be deterministic for same salt + IP');
  assert.notEqual(rkSaltA1, rkSaltB, 'Different salts must produce different HMAC keys');
  assert.notEqual(rkSaltA1, rkFallback, 'Ephemeral fallback must not equal static salt key');
  assert.equal(rkSaltA1.includes('198.51.100.42'), false, 'HMAC key must never expose raw IP');

  // 14e. Percentile wikiPools unit test + live regenerated hu_varos check
  const synthCities = [];
  for (let i = 0; i < 100; i++) {
    synthCities.push({ clean: `Város${i}`, pageviews: (100 - i) * 100, sitelinks: 100 - i, bytes: 10000 });
  }
  const synthRes = genDailyMod.classifyByPopularityPercentiles(synthCities, { maxItems: 100 });
  assert.ok(synthRes.tiered[1].includes('Város0'), 'Top-ranked item must be in Tier 1');
  assert.ok(synthRes.tiered[7].includes('Város99'), 'Bottom-ranked item must be in Tier 7');

  const dailyJsonPath = path.join(__dirname, 'daily-questions.json');
  const dailyJsonP4 = JSON.parse(fs.readFileSync(dailyJsonPath, 'utf8'));
  const huVarosPool = dailyJsonP4.wikiPools && dailyJsonP4.wikiPools.hu_varos;
  assert.ok(huVarosPool, 'daily-questions.json must contain hu_varos pool');
  assert.ok(dailyJsonP4.poolMeta.hu_varos.count >= 250, `hu_varos must not be truncated at 75 (got ${dailyJsonP4.poolMeta.hu_varos.count})`);
  assert.ok(huVarosPool[1].includes('Budapest'), 'Budapest must be in hu_varos Tier 1');
  assert.ok(huVarosPool[1].includes('Debrecen'), 'Debrecen must be in hu_varos Tier 1');
  assert.ok(huVarosPool[1].includes('Szeged'), 'Szeged must be in hu_varos Tier 1');
  const highTierCities = [].concat(huVarosPool[5] || [], huVarosPool[6] || [], huVarosPool[7] || []);
  const tier7Small = huVarosPool[7] || [];
  assert.ok(tier7Small.length >= 10, `hu_varos Tier 7 must contain small towns (got ${tier7Small.length})`);
  assert.ok(
    highTierCities.some(c => ['Pálháza', 'Gönc', 'Pacsa', 'Igal', 'Zalakaros', 'Őriszentpéter', 'Visegrád', 'Badacsonytomaj', 'Hajdúdorog', 'Balkány'].includes(c)),
    'hu_varos high tiers (>=5) must include small towns rather than Budapest/Debrecen/Szeged'
  );

  // 14f. Temp-dir --regenerate-future test: <= cutoff untouched, > cutoff regenerated
  {
    const osMod = await import('node:os');
    const tmpDir = fs.mkdtempSync(path.join(osMod.tmpdir(), 'meddig-regen-'));
    try {
      const sentinel50 = path.join(tmpDir, '50.json');
      const sentinel51 = path.join(tmpDir, '51.json');
      const sentinel52 = path.join(tmpDir, '52.json');
      fs.copyFileSync(path.join(__dirname, 'days', '50.json'), sentinel50);
      fs.copyFileSync(path.join(__dirname, 'days', '51.json'), sentinel51);
      const stale52 = JSON.parse(fs.readFileSync(path.join(__dirname, 'days', '52.json'), 'utf8'));
      stale52.contentHash = 'sha256:stale_old_hash';
      fs.writeFileSync(sentinel52, JSON.stringify(stale52) + '\n', 'utf8');

      const raw50Before = fs.readFileSync(sentinel50, 'utf8');
      const raw51Before = fs.readFileSync(sentinel51, 'utf8');

      const regenRes = genDaysMod.generateImmutableDays({
        daysDir: tmpDir,
        dailyData: dailyJsonP4,
        today: 50,
        startDay: 50,
        endDay: 52,
        immutableCutoff: 51,
        regenerateFuture: true
      });
      assert.equal(fs.readFileSync(sentinel50, 'utf8'), raw50Before, 'Day 50 (<= cutoff) must stay byte-identical');
      assert.equal(fs.readFileSync(sentinel51, 'utf8'), raw51Before, 'Day 51 (<= cutoff) must stay byte-identical');
      assert.deepEqual(regenRes.regeneratedDays, [52], 'Day 52 (> cutoff) must be regenerated');
      const after52 = JSON.parse(fs.readFileSync(sentinel52, 'utf8'));
      assert.notEqual(after52.contentHash, 'sha256:stale_old_hash');
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  }

  // 14g. Real node:sqlite test for migrations 0001 -> 0002 -> 0003, idempotent finalizeDay,
  //      handleScheduled, /api/rarity/final caching, and snapshot historical priors
  {
    const { DatabaseSync } = await import('node:sqlite');
    const db = new DatabaseSync(':memory:');
    db.exec(sql0001);
    db.exec(sql0002);
    db.exec(sql0003);

    const day50Raw = fs.readFileSync(path.join(__dirname, 'days', '50.json'), 'utf8');
    const day50Obj = JSON.parse(day50Raw);
    const catId = 'hu_furdovaros';
    const realKeys = Object.keys(day50Obj.categories.find(c => c.id === catId).canonicalKeys);
    const key1 = realKeys[0];
    const key2 = realKeys[1];

    db.prepare(
      'INSERT INTO daily_answers (day_num, category_id, canonical_key, display_label, hits) VALUES (?, ?, ?, ?, ?)'
    ).run(50, catId, key1, 'Test1', 25);
    db.prepare(
      'INSERT INTO daily_answers (day_num, category_id, canonical_key, display_label, hits) VALUES (?, ?, ?, ?, ?)'
    ).run(50, catId, key2, 'Test2', 5);
    // Injected key must be filtered out during finalization
    db.prepare(
      'INSERT INTO daily_answers (day_num, category_id, canonical_key, display_label, hits) VALUES (?, ?, ?, ?, ?)'
    ).run(50, catId, 'norm:bad_injected', 'BAD', 99);

    let finalDbReads = 0;
    const sqliteD1Adapter = {
      prepare(sql) {
        return {
          sql,
          args: [],
          bind(...args) { this.args = args; return this; },
          async all() {
            if (sql.includes('FROM daily_final WHERE day_num = ?')) finalDbReads += 1;
            const rows = db.prepare(sql).all(...this.args);
            return { results: rows };
          }
        };
      },
      async batch(stmts) {
        db.exec('BEGIN');
        try {
          const out = [];
          for (const st of stmts) {
            if (/^\s*SELECT\b/i.test(st.sql)) {
              out.push({ results: db.prepare(st.sql).all(...st.args) });
            } else {
              db.prepare(st.sql).run(...st.args);
              out.push({ results: [] });
            }
          }
          db.exec('COMMIT');
          return out;
        } catch (err) {
          db.exec('ROLLBACK');
          throw err;
        }
      }
    };

    const mockAssetsP4 = {
      async fetch(req) {
        const u = new URL(req.url);
        const fp = path.join(__dirname, u.pathname.replace(/^\//, ''));
        if (fs.existsSync(fp)) {
          return new Response(fs.readFileSync(fp, 'utf8'), { status: 200, headers: { 'Content-Type': 'application/json' } });
        }
        return new Response('not found', { status: 404 });
      }
    };

    workerMod.clearDayLookupCache();
    const envP4 = { DB: sqliteD1Adapter, ASSETS: mockAssetsP4 };

    // First finalization
    const fin1 = await workerMod.finalizeDay(50, envP4, { now: new Date('2026-12-21T00:35:00Z') });
    assert.equal(fin1.ok, true);
    assert.equal(fin1.alreadyFinalized, false);
    assert.equal(fin1.rowsWritten, 4, 'Expected 1 daily_final + 1 category_history_totals + 2 category_history rows');

    // Second & third runs must be strictly idempotent (zero double-count!)
    const fin2 = await workerMod.finalizeDay(50, envP4, { now: new Date('2026-12-21T00:40:00Z') });
    assert.equal(fin2.ok, true);
    assert.equal(fin2.alreadyFinalized, true);
    assert.equal(fin2.rowsWritten, 0);

    // handleScheduled must also be idempotent on Day 50 when run on Day 51 morning
    const schedRes = await workerMod.handleScheduled(
      { scheduledTime: Date.parse('2026-12-21T00:35:00Z') },
      envP4,
      { waitUntil() {} },
      { now: new Date('2026-12-21T00:35:00Z') }
    );
    const day50Sched = schedRes.find(r => r.dayNum === 50);
    assert.ok(day50Sched && day50Sched.alreadyFinalized === true, 'Cron rerun must not double-finalize Day 50');

    const histTotalRow = db.prepare('SELECT total_submissions, days_counted FROM category_history_totals WHERE category_id = ?').get(catId);
    assert.equal(histTotalRow.total_submissions, 30, 'History total must equal 25+5=30 (excluding injected row and no double-count)');
    assert.equal(histTotalRow.days_counted, 1);
    const histKey1 = db.prepare('SELECT hits FROM category_history WHERE category_id = ? AND canonical_key = ?').get(catId, key1);
    assert.equal(histKey1.hits, 25);

    // Snapshot for Day 50 must include historyTotal and historyCounts in the same response
    const snapCacheStore = new Map();
    const snapCacheMock = {
      async match(req) { const r = snapCacheStore.get(req.url); return r ? r.clone() : undefined; },
      async put(req, resp) { snapCacheStore.set(req.url, resp.clone()); }
    };
    const snapWait = [];
    const snapWithHist = await workerMod.handleRequest(
      new Request('https://meddig-teso.workers.dev/api/rarity/snapshot?day=50'),
      envP4,
      { waitUntil(p) { snapWait.push(p); } },
      { cache: snapCacheMock }
    );
    await Promise.all(snapWait);
    const snapWithHistJson = await snapWithHist.json();
    assert.equal(snapWithHistJson.categories[catId].historyTotal, 30);
    assert.equal(snapWithHistJson.categories[catId].historyCounts[key1], 25);

    // /api/rarity/final endpoint: 200 immutable + Edge Cache HIT + 404 for unfinalized day
    const finalWait = [];
    const f1 = await workerMod.handleRequest(
      new Request('https://meddig-teso.workers.dev/api/rarity/final?day=50'),
      envP4,
      { waitUntil(p) { finalWait.push(p); } },
      { cache: snapCacheMock }
    );
    await Promise.all(finalWait);
    assert.equal(f1.status, 200);
    assert.ok((f1.headers.get('Cache-Control') || '').includes('immutable'));
    assert.equal(f1.headers.get('X-Rarity-Final-Cache'), 'MISS');
    const readsAfterF1 = finalDbReads;

    const f2 = await workerMod.handleRequest(
      new Request('https://meddig-teso.workers.dev/api/rarity/final?day=50'),
      envP4,
      { waitUntil() {} },
      { cache: snapCacheMock }
    );
    assert.equal(f2.status, 200);
    assert.equal(f2.headers.get('X-Rarity-Final-Cache'), 'HIT');
    assert.equal(finalDbReads, readsAfterF1, 'Cached /api/rarity/final must not hit D1');

    const fMiss = await workerMod.handleRequest(
      new Request('https://meddig-teso.workers.dev/api/rarity/final?day=55'),
      envP4,
      { waitUntil() {} },
      { cache: snapCacheMock }
    );
    assert.equal(fMiss.status, 404);
    db.close();
  }

  // 14h. Client finalized km recalculation (preserving custom & unknown Wiki rounds, idempotent)
  {
    const recalcSandbox = createSandbox();
    const eng = recalcSandbox.MeddigEngine;
    const rounds = [
      {
        catId: 'hu_furdovaros',
        prompt: 'Magyar fürdőváros',
        answer: 'Hévíz',
        canonicalKey: 'norm:heviz',
        tier: 1,
        priorTier: 1,
        baseKm: 12,
        km: 16,
        mult: 1.3,
        rarity: 40,
        isKnownKey: true,
        isEstimated: true
      },
      {
        catId: 'hu_furdovaros',
        prompt: 'Egyedi',
        answer: 'SajátSzó',
        canonicalKey: 'norm:sajatszo',
        tier: 3,
        priorTier: 3,
        baseKm: 54,
        km: 54,
        mult: 1.0,
        rarity: 11,
        isCustom: true,
        isKnownKey: false
      },
      {
        catId: 'wiki_dinoszaurusz',
        prompt: 'Dinoszaurusz',
        answer: 'Raptor',
        canonicalKey: 'wd:Q999999',
        tier: 4,
        priorTier: 4,
        baseKm: 84,
        km: 84,
        mult: 1.0,
        rarity: 5.5,
        isWiki: true,
        isKnownKey: false
      }
    ];
    eng.recordDailyResult(50, 154, rounds, 'Nyíregyháza', true, { isOfficial: true });
    const statsBefore = eng.getStats();
    assert.equal(statsBefore.totalKmSum, 154);

    // Final day has 100 submissions in hu_furdovaros, norm:heviz picked once.
    // With priorTier=1 (40%) and PRIOR_WEIGHT=20: (1 + 8) / 120 = 7.5% -> Tier 4 (84 km * 1.3 = 109 km).
    // Custom (54) and unknown Wiki (84) stay unchanged -> 109 + 54 + 84 = 247 km.
    const finalPayload = {
      ok: true,
      dayNum: 50,
      finalizedAt: '2026-12-21T00:35:00Z',
      categories: {
        hu_furdovaros: {
          total: 100,
          counts: { 'norm:heviz': 1 },
          labels: { 'norm:heviz': 'Hévíz' },
          historyTotal: 0,
          historyCounts: {}
        },
        wiki_dinoszaurusz: {
          total: 100,
          counts: {},
          labels: {},
          historyTotal: 0,
          historyCounts: {}
        }
      }
    };
    const applied1 = eng.applyFinalizedDailyResult(50, finalPayload, (km) => km >= 200 ? 'Szolnok' : 'Debrecen');
    assert.equal(applied1.updated, true);
    assert.equal(applied1.provisionalKm, 154);
    assert.equal(applied1.finalKm, 247, `Expected exact recalculated finalKm=247, got ${applied1.finalKm}`);
    assert.equal(applied1.record.stopName, 'Szolnok');
    assert.equal(applied1.record.rounds[0].tier, 4);
    assert.equal(applied1.record.rounds[0].km, 109);
    // Custom (54) and unknown Wiki (84) rounds stay unchanged
    assert.equal(applied1.record.rounds[1].km, 54);
    assert.equal(applied1.record.rounds[2].km, 84);
    const statsAfter = eng.getStats();
    assert.equal(statsAfter.totalKmSum, applied1.finalKm);
    assert.equal(statsAfter.bestKm, applied1.finalKm);
    assert.equal(statsAfter.currentStreak, 1);

    // Second apply must be idempotent
    const applied2 = eng.applyFinalizedDailyResult(50, finalPayload, () => 'X');
    assert.equal(applied2.updated, false);
    assert.equal(applied2.reason, 'already_finalized');
  }

  // 14i. Client UI invariants (Turnstile prewarm on Round 8, becsült/ideiglenes, distribution, rarest)
  const appJsP4 = fs.readFileSync(path.join(__dirname, 'app.js'), 'utf8');
  assert.ok(appJsP4.includes('startTurnstilePrewarm'), 'app.js must prewarm Turnstile on Round 8');
  assert.ok(appJsP4.includes('TURNSTILE_TOKEN_TTL_MS'), 'app.js must refresh expired Turnstile tokens');
  assert.ok(appJsP4.includes('becsült'), 'app.js must label prior-dominated rarity as becsült');
  assert.ok(appJsP4.includes('ideiglenes'), 'app.js must label live daily score as ideiglenes');
  assert.ok(appJsP4.includes('Tegnapi végeredményed:'), 'app.js must show yesterday finalized score notice');
  assert.ok(appJsP4.includes('Te és még '), 'app.js must show peer count wording');
  assert.ok(appJsP4.includes('Nap legritkábbja:'), 'app.js must show rarest answer per category in summary');
  assert.ok(appJsP4.includes('HMAC-SHA-256'), 'app.js legal modal must disclose salted HMAC rate limit handling');
}
console.log('   OK: Phase 4 checks passed.');

// ---------------------------------------------------------------------------
// 15. Phase 5 Checks (Minimalist Topbar, Lazy Practice Bundle, Quota Fallback)
// ---------------------------------------------------------------------------
console.log('15. Running Phase 5 checks (topbar, settings, lazy data, noLocalFallback, quota fallback)...');
{
  // 15a. Desktop topbar reduced to <= 5 buttons with Settings menu consolidating tools
  const topbarMatch = indexHtml.match(/<nav\s+class="topbar-actions"[\s\S]*?<\/nav>/i);
  assert.ok(topbarMatch, 'index.html must contain desktop .topbar-actions nav');
  const topbarHtml = topbarMatch[0];
  const topbarButtons = topbarHtml.match(/<button\b/gi) || [];
  assert.equal(topbarButtons.length, 5, `Desktop .topbar-actions must have 5 buttons, got ${topbarButtons.length}`);
  assert.ok(topbarHtml.includes('id="btn-settings"'), 'Desktop topbar must include #btn-settings');
  for (const removedId of ['btn-wiki-toggle', 'btn-legal', 'btn-custom-dict', 'btn-theme']) {
    assert.equal(topbarHtml.includes(`id="${removedId}"`), false, `Desktop topbar must not include #${removedId}`);
  }

  const appJsP5 = fs.readFileSync(path.join(__dirname, 'app.js'), 'utf8');
  assert.equal(appJsP5.includes('practice-diff-row'), false, 'app.js must no longer render practice-diff-row');
  assert.equal(appJsP5.includes('data-diff="hard"'), false, 'app.js must no longer render data-diff="hard"');
  assert.ok(appJsP5.includes('id="setting-open-custom-dict"'), 'Settings modal must include Saját szótáram entry');
  assert.ok(appJsP5.includes('function ensurePracticeDataLoaded('), 'app.js must implement ensurePracticeDataLoaded');
  assert.ok(appJsP5.includes('async function loadDailyPuzzleSafe('), 'app.js must implement loadDailyPuzzleSafe');
  assert.ok(appJsP5.includes('function buildCommunityFallbackBannerHtml('), 'app.js must implement buildCommunityFallbackBannerHtml');
  assert.ok(appJsP5.includes('Nagy forgalom miatt a közösségi statisztika most szünetel'), 'app.js must explain quota fallback in Hungarian');

  const renderHomeMatch = appJsP5.match(/function renderHome\(\)\s*\{[\s\S]*?\n  \}/);
  assert.ok(renderHomeMatch, 'app.js must define renderHome()');
  assert.equal(renderHomeMatch[0].includes('getDailyPuzzle('), false, 'renderHome() must not call getDailyPuzzle() eagerly');

  // 15b. engine.loadOfficialDailyPuzzle({ noLocalFallback: true }) returns null on failure
  const emptyCatSandbox = createSandbox({
    location: { protocol: 'https:', host: 'meddig-teso.workers.dev' },
    fetch: async () => new Response('Not found', { status: 404 })
  });
  emptyCatSandbox.MEDDIG_CATEGORIES = [];
  const noFallbackPuzzle = await emptyCatSandbox.MeddigEngine.loadOfficialDailyPuzzle(999, { noLocalFallback: true });
  assert.equal(noFallbackPuzzle, null, 'loadOfficialDailyPuzzle with noLocalFallback must return null on 404');
  const dateLabelNoCats = emptyCatSandbox.MeddigEngine.formatHuDate(emptyCatSandbox.MeddigEngine.getDateFromDayNumber(50));
  assert.ok(typeof dateLabelNoCats === 'string' && dateLabelNoCats.length >= 8, 'formatHuDate/getDateFromDayNumber must work without MEDDIG_CATEGORIES');

  // 15c. wiki.getLastRarityError() reports 429 quota without permanently disabling API
  let snapCall = 0;
  const quotaSandbox = createSandbox({
    location: { protocol: 'https:', host: 'meddig-teso.workers.dev' },
    fetch: async () => {
      snapCall += 1;
      if (snapCall === 1) {
        return new Response(JSON.stringify({ ok: false, error: 'rate_limited' }), {
          status: 429,
          headers: { 'Content-Type': 'application/json' }
        });
      }
      return new Response(JSON.stringify({ ok: true, dayNum: 50, categories: {} }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      });
    }
  });
  const q1 = await quotaSandbox.MeddigWiki.fetchDailyRaritySnapshot(50, 1000);
  assert.equal(q1, null, '429 snapshot response must return null');
  assert.deepEqual(
    JSON.parse(JSON.stringify(quotaSandbox.MeddigWiki.getLastRarityError())),
    { status: 429, reason: 'quota' },
    '429 snapshot must record quota error reason'
  );
  const q2 = await quotaSandbox.MeddigWiki.fetchDailyRaritySnapshot(50, 1000);
  assert.ok(q2 && q2.ok === true, '429 must not permanently disable rarityApiAvailable');
  assert.equal(quotaSandbox.MeddigWiki.getLastRarityError(), null, 'Successful snapshot must clear lastRarityError');

  // 15d. Version & build-stamp visibility across index.html, app.js, headers, and dist/
  const pkgJson = JSON.parse(fs.readFileSync(path.join(__dirname, 'package.json'), 'utf8'));
  assert.ok(pkgJson && typeof pkgJson.version === 'string' && pkgJson.version.length > 0, 'package.json must define version');
  assert.ok(indexHtml.includes('<meta name="meddig-version"'), 'index.html must include meddig-version meta tag');
  assert.equal(indexHtml.includes('id="brand-version"'), false, 'index.html must not display #brand-version in topbar');
  assert.equal(appJsP5.includes('home-version-badge'), false, 'app.js must not display version badge on home screen');
  for (const marker of ['getAppVersionInfo', 'settings-version-foot']) {
    assert.ok(appJsP5.includes(marker), `app.js must include ${marker}`);
  }
  const headersForVer = fs.readFileSync(path.join(__dirname, 'public', '_headers'), 'utf8');
  assert.ok(
    /\/version\.json[\s\S]*?Cache-Control:\s*no-cache/.test(headersForVer),
    'public/_headers must mark /version.json no-cache'
  );
  const { buildCloudflareDist: buildCfForVer } = await import('./scripts/build-cf.mjs');
  const distForVer = buildCfForVer();
  const distIndexForVer = fs.readFileSync(path.join(distForVer.distDir, 'index.html'), 'utf8');
  assert.ok(
    distIndexForVer.includes(`<meta name="meddig-version" content="v${pkgJson.version}`),
    'dist/index.html must stamp meddig-version matching package.json'
  );
  assert.ok(
    distIndexForVer.includes('<meta name="meddig-build-time"'),
    'dist/index.html must stamp meddig-build-time'
  );
  const verJsonPath = path.join(distForVer.distDir, 'version.json');
  assert.ok(fs.existsSync(verJsonPath), 'dist/version.json must exist');
  const verObj = JSON.parse(fs.readFileSync(verJsonPath, 'utf8'));
  assert.equal(verObj.version, pkgJson.version, 'dist/version.json version must match package.json');
  assert.ok(verObj.label.startsWith(`v${pkgJson.version}`), 'dist/version.json label must start with v<version>');

  // 15e. Frozen legacy day #51 must have ALL constraints disabled in engine, worker & UI
  const day51Obj = JSON.parse(fs.readFileSync(path.join(__dirname, 'days', '51.json'), 'utf8'));
  const unlockSandbox = createSandbox();
  const registered51 = unlockSandbox.MeddigEngine.registerOfficialDailyPuzzle(day51Obj);
  assert.ok(registered51 && registered51.isOfficial === true, 'registerOfficialDailyPuzzle(51) must succeed');
  for (const c of registered51.categories) {
    assert.equal(c.hard, false, `Unlocked day #51 category ${c.id} must have hard=false`);
    assert.equal(c.constraint, null, `Unlocked day #51 category ${c.id} must have constraint=null`);
  }
  const cat51Folyo = registered51.categories.find(c => c.id === 'hu_folyo_to');
  const cat51Auto = registered51.categories.find(c => c.id === 'alt_automarka');
  const cat51Iro = registered51.categories.find(c => c.id === 'hu_irodalmi_mu');
  assert.ok(cat51Folyo && cat51Auto && cat51Iro, 'Day #51 must include hu_folyo_to, alt_automarka, hu_irodalmi_mu');
  assert.equal(unlockSandbox.MeddigEngine.evaluateAnswer(cat51Folyo, 'Duna', []).ok, true, 'Day #51 hu_folyo_to must accept "Duna"');
  assert.equal(unlockSandbox.MeddigEngine.evaluateAnswer(cat51Auto, 'BMW', []).ok, true, 'Day #51 alt_automarka must accept "BMW"');
  assert.equal(unlockSandbox.MeddigEngine.evaluateAnswer(cat51Iro, 'Toldi', []).ok, true, 'Day #51 hu_irodalmi_mu must accept "Toldi"');
  assert.ok(Object.prototype.hasOwnProperty.call(cat51Folyo.canonicalKeys, 'norm:duna'), 'Unlocked day #51 hu_folyo_to canonicalKeys must include norm:duna');
  assert.ok(Object.prototype.hasOwnProperty.call(cat51Auto.canonicalKeys, 'norm:bmw'), 'Unlocked day #51 alt_automarka canonicalKeys must include norm:bmw');
  assert.ok(Object.prototype.hasOwnProperty.call(cat51Iro.canonicalKeys, 'norm:toldi'), 'Unlocked day #51 hu_irodalmi_mu canonicalKeys must include norm:toldi');

  const workerMod15 = await import('./worker/index.js');
  const day51Lookup = workerMod15.buildDayLookup(day51Obj);
  assert.ok(day51Lookup, 'worker.buildDayLookup(day51Obj) must return lookup');
  assert.equal(day51Lookup.byCategoryId.get('hu_folyo_to').keyToInfo.get('norm:duna')?.displayLabel, 'Duna', 'Worker lookup must allow norm:duna on frozen day #51');
  assert.equal(day51Lookup.byCategoryId.get('alt_automarka').keyToInfo.get('norm:bmw')?.displayLabel, 'BMW', 'Worker lookup must allow norm:bmw on frozen day #51');
  assert.equal(day51Lookup.byCategoryId.get('hu_irodalmi_mu').keyToInfo.get('norm:toldi')?.displayLabel, 'Toldi', 'Worker lookup must allow norm:toldi on frozen day #51');
  assert.equal(day51Lookup.byCategoryId.get('hu_folyo_to').keyToInfo.has('norm:injected_bad_key'), false, 'Worker lookup must still reject injected keys');

  for (const forbiddenUi of ['hard-badge', 'constraint-banner', 'Gyakorló · Nehéz']) {
    assert.equal(appJsP5.includes(forbiddenUi), false, `app.js must not include "${forbiddenUi}"`);
  }

  // 15f. Pre-game 5s rarity intro screen, Skip button, 3s read-in lock, Home rule strip, compact map, mobile tiers dropdown, persistent run map stage
  for (const introMarker of ['INTRO_DURATION_MS = 5000', 'READIN_MS = 3000', 'renderPreGameIntro', 'btn-intro-skip', 'btn-home-rules', 'btn-toggle-tiers', 'home-tiers-wrap', 'ensureRunStage', 'run-map-stage', 'play-sheet-wrap', 'is-readin-locked']) {
    assert.ok(appJsP5.includes(introMarker), `app.js must include ${introMarker}`);
  }
  assert.equal(appJsP5.includes('intro-kicker'), false, 'app.js must not include removed intro-kicker pill');
  const startGameMatch = appJsP5.match(/function startGame\([^)]*\)\s*\{[\s\S]*?\n  \}/);
  assert.ok(
    startGameMatch && startGameMatch[0].includes('renderPreGameIntro();'),
    'startGame() must route through renderPreGameIntro()'
  );
  const stylesCssForIntro = fs.readFileSync(path.join(__dirname, 'styles.css'), 'utf8');
  assert.ok(stylesCssForIntro.includes('.view-intro'), 'styles.css must include .view-intro');
  assert.ok(stylesCssForIntro.includes('.intro-skip-btn'), 'styles.css must include .intro-skip-btn');
  const map3dSrc = fs.readFileSync(path.join(__dirname, 'map-3d.js'), 'utf8');
  assert.ok(map3dSrc.includes('MAJOR_STOP_NAMES'), 'map-3d.js must define MAJOR_STOP_NAMES');
  assert.ok(map3dSrc.includes('isCompactMap'), 'map-3d.js must compute isCompactMap');
}
console.log('   OK: Phase 5 checks passed.');

// ---------------------------------------------------------------------------
// 16. v2.2.0 Hybrid Expansion, Compound Matching, Wiki Disambiguation & Daily AI
// ---------------------------------------------------------------------------
console.log('16. Testing v2.2.0 expansion (Next, busz vezető, 44 new lists, Wiki context, Gemini+CF AI, D1 cache)...');
{
  // 16a. Local dictionary + Hungarian compound fuzzy matching
  const catRuha = byId.get('jat_ruhamarka');
  assert.equal(engine.evaluateAnswer(catRuha, 'Next', []).ok, true, 'jat_ruhamarka must accept "Next" locally');
  assert.equal(engine.evaluateAnswer(catRuha, 'C&A', []).ok, true, 'jat_ruhamarka must accept "C&A" locally');
  assert.equal(engine.evaluateAnswer(catRuha, 'Pepco', []).ok, true, 'jat_ruhamarka must accept "Pepco" locally');
  assert.equal(engine.evaluateAnswer(catRuha, 'Tisza', []).canonical, 'Tisza Cipő');

  const catSzakma = byId.get('alt_szakma');
  assert.equal(engine.evaluateAnswer(catSzakma, 'busz vezető', []).canonical, 'Buszvezető');
  assert.equal(engine.evaluateAnswer(catSzakma, 'buszvezető', []).canonical, 'Buszvezető');
  assert.equal(engine.evaluateAnswer(catSzakma, 'busz vezetto', []).canonical, 'Buszvezető', 'Fuzzy compound match must accept "busz vezetto" -> "Buszvezető"');
  assert.equal(engine.evaluateAnswer(catSzakma, 'taxis', []).canonical, 'Taxisofőr');

  // 16b. 44 curated factual / Wikipedia-list categories
  const countItems = (cat) => {
    let n = 0;
    for (let t = 1; t <= 7; t++) n += (cat.tiers[t] || '').split('|').filter(Boolean).length;
    return n;
  };
  assert.equal(countItems(byId.get('alt_eu_tagallam')), 27);
  assert.ok(byId.get('jat_bl_gyoztes'), 'jat_bl_gyoztes must exist');
  assert.equal(engine.evaluateAnswer(byId.get('jat_bl_gyoztes'), 'PSG', []).canonical, 'Paris Saint-Germain');

  // 16c. Migration 0004 & wrangler.jsonc AI + VALIDATE_RATE_LIMITER
  const sql0004 = fs.readFileSync(path.join(__dirname, 'migrations', '0004_ai_verdict_cache.sql'), 'utf8');
  assert.ok(sql0004.includes('ai_verdict_cache') && sql0004.includes('idx_ai_verdict_canonical'));
  const wrangler16 = fs.readFileSync(path.join(__dirname, 'wrangler.jsonc'), 'utf8');
  assert.ok(wrangler16.includes('"binding": "AI"'), 'wrangler.jsonc must bind Workers AI');
  assert.ok(wrangler16.includes('"name": "VALIDATE_RATE_LIMITER"'), 'wrangler.jsonc must define VALIDATE_RATE_LIMITER');

  // 16d. wiki-api.js contextual disambiguation ("Next" -> "Next plc") & closedSet skipping open Wiki
  let wikiFetchCalls = 0;
  const ctxWikiSandbox = createSandbox({
    fetch: async (rawUrl) => {
      wikiFetchCalls += 1;
      const u = String(rawUrl);
      if (u.includes('en.wikipedia.org/w/api.php') && u.includes('gsrsearch=Next%20clothing%20brand')) {
        return {
          ok: true,
          status: 200,
          headers: { get: () => 'application/json' },
          json: async () => ({
            query: {
              pages: {
                1001: {
                  pageid: 1001,
                  ns: 0,
                  index: 1,
                  title: 'Next plc',
                  length: 25000,
                  extract: 'Next plc is a British multinational clothing, footwear and home products retailer.',
                  categories: [{ title: 'Category:Clothing brands of the United Kingdom' }],
                  pageprops: { wikibase_item: 'Q246655' }
                }
              }
            }
          })
        };
      }
      if (u.includes('en.wikipedia.org/w/api.php') && u.includes('titles=Next')) {
        return {
          ok: true,
          status: 200,
          headers: { get: () => 'application/json' },
          json: async () => ({
            query: {
              pages: {
                999: {
                  pageid: 999,
                  ns: 0,
                  index: 1,
                  title: 'Next (2007 film)',
                  length: 12000,
                  extract: 'Next is a 2007 American science fiction action thriller film.',
                  categories: [{ title: 'Category:2007 films' }],
                  pageprops: { wikibase_item: 'Q834955' }
                }
              }
            }
          })
        };
      }
      if (u.includes('wikidata.org')) {
        return { ok: true, status: 200, headers: { get: () => 'application/json' }, json: async () => ({ search: [], entities: {} }) };
      }
      if (u.includes('wikimedia.org/api/rest_v1/metrics/pageviews')) {
        return { ok: true, status: 200, headers: { get: () => 'application/json' }, json: async () => ({ items: [{ views: 50000 }] }) };
      }
      return { ok: true, status: 200, headers: { get: () => 'application/json' }, json: async () => ({ query: { pages: {} } }) };
    }
  });
  const ctxRes = await ctxWikiSandbox.MeddigWiki.lookupAnswer(
    { id: 'jat_ruhamarka', prompt: 'Ismert ruhamárka', person: false, allowEnWiki: true },
    'Next',
    { mode: 'practice' }
  );
  assert.equal(ctxRes.ok, true, 'Contextual EN Wiki search + corporate suffix stripping must accept "Next" -> "Next plc"');
  assert.equal(ctxRes.canonical, 'Next plc');

  const closedCallsBefore = wikiFetchCalls;
  const closedPracticeRes = await ctxWikiSandbox.MeddigWiki.lookupAnswer(
    { id: 'alt_eu_tagallam', prompt: 'EU tagállam', closedSet: true, person: false },
    'Norvégia',
    { mode: 'practice' }
  );
  assert.equal(closedPracticeRes.ok, false);
  assert.equal(wikiFetchCalls, closedCallsBefore, 'closedSet category must not query open Wikipedia in practice mode');

  // 16e. Worker /api/validate: Gemini primary, CF fallback, D1 cache, closedSet anti-hallucination, rarity integration
  const workerMod16 = await import('./worker/index.js');
  workerMod16.clearDayLookupCache();

  const day55Mock = {
    schemaVersion: 1,
    dayNum: 55,
    date: '2026-12-25',
    categories: [
      {
        id: 'jat_ruhamarka',
        group: 'jatekos',
        prompt: 'Ruhamárka',
        hint: 'Ismert ruhamárka vagy cipőmárka',
        tiers: { 1: 'Nike', 2: 'Adidas', 3: 'Puma', 4: 'Zara', 5: 'H&M', 6: 'Vans', 7: 'Dior' },
        aliases: {},
        canonicalKeys: { 'norm:nike': 1, 'norm:adidas': 2 }
      },
      {
        id: 'alt_eu_tagallam',
        group: 'altalanos',
        prompt: 'EU-tagállam',
        hint: 'A 27 tagország',
        closedSet: true,
        tiers: { 1: 'Magyarország', 2: 'Németország', 3: 'Ausztria', 4: 'Dánia', 5: 'Szlovénia', 6: 'Ciprus', 7: 'Málta' },
        aliases: {},
        canonicalKeys: { 'norm:magyarorszag': 1, 'norm:nemetorszag': 2 }
      }
    ]
  };
  const assets55 = {
    async fetch(req) {
      if (new URL(req.url).pathname === '/days/55.json') {
        return new Response(JSON.stringify(day55Mock), { status: 200, headers: { 'Content-Type': 'application/json' } });
      }
      return new Response('missing', { status: 404 });
    }
  };
  const aiCacheStore = new Map();
  const dailyAnswersStore = new Map();
  const db16 = {
    prepare(sql) {
      return {
        _sql: sql,
        _args: [],
        bind(...args) { this._args = args; return this; },
        async all() {
          if (sql.includes('FROM ai_verdict_cache WHERE category_id = ? AND norm_answer = ?')) {
            const row = aiCacheStore.get(this._args[0] + '::' + this._args[1]);
            return { results: row ? [row] : [] };
          }
          if (sql.includes('FROM ai_verdict_cache WHERE valid = 1 AND (')) {
            const matched = [];
            for (let i = 0; i < this._args.length; i += 2) {
              const cid = this._args[i];
              const ckey = this._args[i + 1];
              for (const row of aiCacheStore.values()) {
                if (row.valid === 1 && row.category_id === cid && row.canonical_key === ckey) {
                  matched.push(row);
                  break;
                }
              }
            }
            return { results: matched };
          }
          if (sql.includes('FROM ai_verdict_cache WHERE category_id = ? AND canonical_key = ?')) {
            for (const row of aiCacheStore.values()) {
              if (row.valid === 1 && row.category_id === this._args[0] && row.canonical_key === this._args[1]) {
                return { results: [row] };
              }
            }
            return { results: [] };
          }
          if (sql.includes('FROM ai_verdict_cache WHERE valid = 1 AND category_id IN')) {
            const ids = new Set(this._args);
            return { results: [...aiCacheStore.values()].filter(r => r.valid === 1 && ids.has(r.category_id)) };
          }
          if (sql.includes('FROM daily_answers WHERE day_num = ?')) {
            const out = [];
            for (const [k, hits] of dailyAnswersStore.entries()) {
              const [dn, cid, ck] = k.split('|');
              if (Number(dn) === this._args[0]) out.push({ category_id: cid, canonical_key: ck, hits });
            }
            return { results: out };
          }
          return { results: [] };
        },
        async run() {
          if (sql.includes('INSERT OR REPLACE INTO ai_verdict_cache')) {
            const [category_id, norm_answer, valid, canonical_key, canonical_label, tier, reason, provider] = this._args;
            aiCacheStore.set(category_id + '::' + norm_answer, {
              category_id, norm_answer, valid, canonical_key, canonical_label, tier, reason, provider
            });
          }
          if (sql.includes('INSERT INTO daily_answers')) {
            const [dn, cid, ck] = this._args;
            const k = `${dn}|${cid}|${ck}`;
            dailyAnswersStore.set(k, (dailyAnswersStore.get(k) || 0) + 1);
          }
          return { success: true };
        }
      };
    },
    async batch(stmts) {
      const results = [];
      for (const s of stmts) {
        if (s._sql.trim().startsWith('SELECT')) results.push(await s.all());
        else { await s.run(); results.push({ success: true }); }
      }
      return results;
    }
  };

  let geminiCalls = 0;
  let cfCalls = 0;
  const now55 = new Date('2026-12-25T12:00:00Z');
  const mockGeminiFetch = async (url, init) => {
    const uStr = String(url);
    if (!uStr.includes('generativelanguage.googleapis.com')) {
      return new Response('{}', { status: 200, headers: { 'Content-Type': 'application/json' } });
    }
    geminiCalls += 1;
    assert.ok(uStr.includes('gemini-3.5-flash-lite'), 'Primary judge must call gemini-3.5-flash-lite');
    assert.equal(init.headers['x-goog-api-key'], 'test-gem-key', 'Gemini key must be passed in x-goog-api-key header');
    const bodyText = String(init.body || '');
    const isClosed = bodyText.includes('Hivatalos lista:');
    if (!isClosed) {
      assert.ok(bodyText.includes('Ritkasági referencia'), 'Open category AI prompt must include rarity calibration reference');
      assert.ok(bodyText.includes('1 (~40%): Nike'), 'AI prompt must include tier 1 example');
      assert.ok(bodyText.includes('7 (~0,35%): Dior'), 'AI prompt must include tier 7 example');
    }
    const respJson = isClosed
      ? '{"valid":true,"canonical":"Norvégia","tier":3,"reason":"hallucinated"}'
      : '{"valid":true,"canonical":"Weekday","tier":5,"reason":"svéd divatmárka"}';
    return new Response(JSON.stringify({
      candidates: [{
        content: {
          parts: [
            { thought: true, text: 'reasoning...' },
            { text: respJson }
          ]
        }
      }]
    }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  };
  const mockCfAi = {
    async run() {
      cfCalls += 1;
      return { response: '{"valid":true,"canonical":"Carhartt WIP","tier":6,"reason":"ok"}' };
    }
  };
  const env16 = {
    DB: db16,
    ASSETS: assets55,
    GEMINI_API_KEY: 'test-gem-key',
    AI: mockCfAi,
    TURNSTILE_SECRET_KEY: 'ts-secret'
  };

  // Archive day rejects fresh AI call with 403
  const archiveResp = await workerMod16.handleRequest(
    new Request('https://meddig-teso.workers.dev/api/validate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ dayNum: 55, categoryId: 'jat_ruhamarka', answer: 'Weekday' })
    }),
    env16,
    { waitUntil() {} },
    { now: new Date('2026-12-27T12:00:00Z'), fetch: mockGeminiFetch, cache: null }
  );
  assert.equal(archiveResp.status, 403);
  assert.equal(geminiCalls, 0);

  // Fresh active daily call hits Gemini & caches in D1
  const gemResp = await workerMod16.handleRequest(
    new Request('https://meddig-teso.workers.dev/api/validate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ dayNum: 55, categoryId: 'jat_ruhamarka', answer: 'Weekday' })
    }),
    env16,
    { waitUntil() {} },
    { now: now55, fetch: mockGeminiFetch, cache: null }
  );
  assert.equal(gemResp.status, 200);
  const gemJson = await gemResp.json();
  assert.equal(gemJson.valid, true);
  assert.equal(gemJson.canonical, 'Weekday');
  assert.equal(gemJson.provider, 'gemini');
  assert.equal(gemJson.model, 'gemini-3.5-flash-lite');
  assert.equal(geminiCalls, 1);

  // Second call hits D1 cache directly without calling Gemini again
  const cachedResp = await workerMod16.handleRequest(
    new Request('https://meddig-teso.workers.dev/api/validate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ dayNum: 55, categoryId: 'jat_ruhamarka', answer: 'weekday' })
    }),
    env16,
    { waitUntil() {} },
    { now: now55, fetch: mockGeminiFetch, cache: null }
  );
  assert.equal(cachedResp.status, 200);
  assert.equal(cachedResp.headers.get('X-Validate-Cache'), 'D1-HIT');
  assert.equal(geminiCalls, 1, 'D1 cache hit must skip Gemini');

  // closedSet anti-hallucination guard forces valid=false for non-list item
  const closedAiResp = await workerMod16.handleRequest(
    new Request('https://meddig-teso.workers.dev/api/validate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ dayNum: 55, categoryId: 'alt_eu_tagallam', answer: 'Norvégia' })
    }),
    env16,
    { waitUntil() {} },
    { now: now55, fetch: mockGeminiFetch, cache: null }
  );
  const closedAiJson = await closedAiResp.json();
  assert.equal(closedAiJson.valid, false, 'closedSet must reject hallucinated AI item outside official list');

  // Gemini failure falls back to Cloudflare Workers AI
  const failGeminiFetch = async () => new Response('quota exceeded', { status: 429 });
  const fbResp = await workerMod16.handleRequest(
    new Request('https://meddig-teso.workers.dev/api/validate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ dayNum: 55, categoryId: 'jat_ruhamarka', answer: 'Carhartt WIP' })
    }),
    env16,
    { waitUntil() {} },
    { now: now55, fetch: failGeminiFetch, cache: null }
  );
  const fbJson = await fbResp.json();
  assert.equal(fbJson.valid, true);
  assert.equal(fbJson.canonical, 'Carhartt WIP');
  assert.equal(fbJson.provider, 'cf_mistral');
  assert.equal(fbJson.model, '@cf/mistralai/mistral-small-3.1-24b-instruct');
  assert.equal(cfCalls, 1);

  // Workers AI fallback: OpenAI choices[0].message.content extraction (Granite)
  let graniteCalls = 0;
  const env16Granite = {
    ...env16,
    AI: {
      async run(model) {
        graniteCalls += 1;
        if (model === '@cf/mistralai/mistral-small-3.1-24b-instruct') {
          throw new Error('transient');
        }
        assert.equal(model, '@cf/ibm-granite/granite-4.0-h-micro');
        return { choices: [{ message: { content: '{"valid":true,"canonical":"Stussy","tier":6,"reason":"ok"}' } }] };
      }
    }
  };
  const graniteResp = await workerMod16.handleRequest(
    new Request('https://meddig-teso.workers.dev/api/validate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ dayNum: 55, categoryId: 'jat_ruhamarka', answer: 'Stussy' })
    }),
    env16Granite,
    { waitUntil() {} },
    { now: now55, fetch: failGeminiFetch, cache: null }
  );
  const graniteJson = await graniteResp.json();
  assert.equal(graniteJson.valid, true);
  assert.equal(graniteJson.canonical, 'Stussy');
  assert.equal(graniteJson.provider, 'cf_granite');
  assert.equal(graniteJson.model, '@cf/ibm-granite/granite-4.0-h-micro');
  assert.equal(graniteCalls, 2);

  // Off-dictionary tier floor guard: AI tier 2 must be clamped to >= 4 (4)
  const overCommonGeminiFetch = async () => new Response(JSON.stringify({
    candidates: [{ content: { parts: [{ text: '{"valid":true,"canonical":"Traktorvezető","tier":2,"reason":"ok"}' }] } }]
  }), { status: 200, headers: { 'Content-Type': 'application/json' } });
  const floorResp = await workerMod16.handleRequest(
    new Request('https://meddig-teso.workers.dev/api/validate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ dayNum: 55, categoryId: 'jat_ruhamarka', answer: 'Traktorvezető' })
    }),
    env16,
    { waitUntil() {} },
    { now: now55, fetch: overCommonGeminiFetch, cache: null }
  );
  const floorJson = await floorResp.json();
  assert.equal(floorJson.valid, true);
  assert.equal(floorJson.tier, 4, 'Off-dictionary AI answer must never stay at Tier 1-3');

  // Known dictionary typo snapped onto "Nike" keeps official Tier 1
  const nikeTypoFetch = async () => new Response(JSON.stringify({
    candidates: [{ content: { parts: [{ text: '{"valid":true,"canonical":"Nike","tier":5,"reason":"ok"}' }] } }]
  }), { status: 200, headers: { 'Content-Type': 'application/json' } });
  const nikeTypoResp = await workerMod16.handleRequest(
    new Request('https://meddig-teso.workers.dev/api/validate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ dayNum: 55, categoryId: 'jat_ruhamarka', answer: 'Naik' })
    }),
    env16,
    { waitUntil() {} },
    { now: now55, fetch: nikeTypoFetch, cache: null }
  );
  const nikeTypoJson = await nikeTypoResp.json();
  assert.equal(nikeTypoJson.valid, true);
  assert.equal(nikeTypoJson.canonical, 'Nike');
  assert.equal(nikeTypoJson.tier, 1, 'Matched dictionary item must snap to its official tier');

  // /api/rarity/submit-batch & /api/rarity/snapshot recognize D1-verified AI answer ("Weekday") as known!
  const mockTsFetch = async () => new Response(JSON.stringify({
    success: true,
    hostname: 'meddig-teso.workers.dev',
    action: 'daily_submit'
  }), { status: 200, headers: { 'Content-Type': 'application/json' } });

  const submitAiBatchResp = await workerMod16.handleRequest(
    new Request('https://meddig-teso.workers.dev/api/rarity/submit-batch', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        dayNum: 55,
        turnstileToken: 'tok-valid-1234567890',
        answers: [
          { categoryId: 'jat_ruhamarka', canonicalKey: 'norm:weekday', pendingLabel: 'Weekday' }
        ]
      })
    }),
    env16,
    { waitUntil() {} },
    { now: now55, fetch: mockTsFetch }
  );
  assert.equal(submitAiBatchResp.status, 200);
  const submitAiBatchJson = await submitAiBatchResp.json();
  assert.equal(submitAiBatchJson.acceptedKnown, 1, 'D1-verified AI answer must be counted in daily_answers');
  assert.equal(submitAiBatchJson.acceptedPending, 0);

  const snapAiResp = await workerMod16.handleRequest(
    new Request('https://meddig-teso.workers.dev/api/rarity/snapshot?day=55'),
    env16,
    { waitUntil() {} },
    { now: now55, cache: null }
  );
  assert.equal(snapAiResp.status, 200);
  const snapAiJson = await snapAiResp.json();
  assert.equal(snapAiJson.categories.jat_ruhamarka.counts['norm:weekday'], 1);
  assert.equal(snapAiJson.categories.jat_ruhamarka.labels['norm:weekday'], 'Weekday');

  // Turnstile siteverify HTTP 400 with error-codes JSON body must reject cleanly with 403 turnstile_failed
  const ts400Fetch = async () => new Response(JSON.stringify({
    success: false,
    'error-codes': ['invalid-input-secret']
  }), { status: 400, headers: { 'Content-Type': 'application/json' } });
  const ts400Resp = await workerMod16.handleRequest(
    new Request('https://meddig-teso.workers.dev/api/rarity/submit-batch', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        dayNum: 55,
        turnstileToken: 'tok-valid-1234567890',
        answers: [{ categoryId: 'jat_ruhamarka', canonicalKey: 'norm:weekday', pendingLabel: 'Weekday' }]
      })
    }),
    env16,
    { waitUntil() {} },
    { now: now55, fetch: ts400Fetch }
  );
  assert.equal(ts400Resp.status, 403);
  const ts400Json = await ts400Resp.json();
  assert.equal(ts400Json.error, 'turnstile_failed');

  // wiki-api.js preserves aiProvider, aiModel, and aiCached (including X-Validate-Cache: HIT)
  const aiMetaSandbox = createSandbox({
    location: { protocol: 'https:', origin: 'https://meddig-teso.workers.dev' },
    fetch: async (rawUrl) => {
      const u = String(rawUrl);
      if (u.includes('/api/validate')) {
        if (u.endsWith('/api/validate')) {
          return new Response(JSON.stringify({
            ok: true,
            valid: true,
            canonical: 'Traktorvezető',
            canonicalKey: 'norm:traktorvezeto',
            tier: 5,
            reason: '',
            provider: 'cf_mistral',
            model: '@cf/mistralai/mistral-small-3.1-24b-instruct'
          }), {
            status: 200,
            headers: { 'Content-Type': 'application/json', 'X-Validate-Cache': 'HIT' }
          });
        }
      }
      if (u.includes('wikidata.org')) {
        return { ok: true, status: 200, headers: { get: () => 'application/json' }, json: async () => ({ search: [], entities: {} }) };
      }
      return { ok: true, status: 200, headers: { get: () => 'application/json' }, json: async () => ({ query: { pages: {} } }) };
    }
  });
  const aiAccRes = await aiMetaSandbox.MeddigWiki.lookupAnswer(
    { id: 'alt_szakma', prompt: 'Szakma', closedSet: false, person: false },
    'traktor vezeto',
    { mode: 'daily', dayNum: 55 }
  );
  assert.equal(aiAccRes.ok, true);
  assert.equal(aiAccRes.isAi, true);
  assert.equal(aiAccRes.aiProvider, 'cf_mistral');
  assert.equal(aiAccRes.aiModel, '@cf/mistralai/mistral-small-3.1-24b-instruct');
  assert.equal(aiAccRes.aiCached, true, 'X-Validate-Cache: HIT must set aiCached=true');

  const aiRejSandbox = createSandbox({
    location: { protocol: 'https:', origin: 'https://meddig-teso.workers.dev' },
    fetch: async (rawUrl) => {
      const u = String(rawUrl);
      if (u.endsWith('/api/validate')) {
        return new Response(JSON.stringify({
          ok: true,
          valid: false,
          canonical: 'Asztal',
          canonicalKey: 'norm:asztal',
          tier: 4,
          reason: 'Nem szakma.',
          provider: 'gemini',
          model: 'gemini-3.5-flash-lite',
          cached: false
        }), { status: 200, headers: { 'Content-Type': 'application/json', 'X-Validate-Cache': 'MISS' } });
      }
      if (u.includes('wikidata.org')) {
        return { ok: true, status: 200, headers: { get: () => 'application/json' }, json: async () => ({ search: [], entities: {} }) };
      }
      return { ok: true, status: 200, headers: { get: () => 'application/json' }, json: async () => ({ query: { pages: {} } }) };
    }
  });
  const aiRejRes = await aiRejSandbox.MeddigWiki.lookupAnswer(
    { id: 'alt_szakma', prompt: 'Szakma', closedSet: false, person: false },
    'Asztal',
    { mode: 'daily', dayNum: 55 }
  );
  assert.equal(aiRejRes.ok, false);
  assert.equal(aiRejRes.reason, 'ai_rejected');
  assert.equal(aiRejRes.aiProvider, 'gemini');
  assert.equal(aiRejRes.aiModel, 'gemini-3.5-flash-lite');
  assert.equal(aiRejRes.aiCached, false);

  // app.js includes AI provider badge formatting and Turnstile error recovery
  const appJsSrc16 = fs.readFileSync(path.join(__dirname, 'app.js'), 'utf8');
  assert.ok(appJsSrc16.includes('function formatAiProviderLabel('), 'app.js must define formatAiProviderLabel');
  assert.ok(appJsSrc16.includes('ai-badge'), 'app.js must render ai-badge');
  assert.ok(appJsSrc16.includes('activeTs.errored'), 'app.js must recover Turnstile widget after error-callback');

  workerMod16.clearDayLookupCache();
}
console.log('   OK: v2.3.2 checks passed.');

// System sans-serif font hygiene (no custom bundled or external fonts)
{
  const cssForFonts = fs.readFileSync(path.join(__dirname, 'styles.css'), 'utf8');
  assert.ok(cssForFonts.includes('--font-sans:'), 'styles.css must define --font-sans');
  for (const forbidden of ['@font-face', 'FFF Magyar Nemzet', 'Playwrite HU', '--font-display', '--font-hand', 'fonts.googleapis.com']) {
    assert.equal(cssForFonts.includes(forbidden), false, `styles.css must not contain ${forbidden}`);
  }
  assert.equal(fs.existsSync(path.join(__dirname, 'fonts')), false, 'fonts/ directory must not exist');
  const { buildCloudflareDist: buildCfForFonts } = await import('./scripts/build-cf.mjs');
  const distForFonts = buildCfForFonts();
  assert.equal(fs.existsSync(path.join(distForFonts.distDir, 'assets', 'fonts')), false, 'dist/assets/fonts/ must not exist');
}
console.log('   OK: System sans-serif font hygiene passed.');

// wiki_reneszansz_muvesz: composers/musicians count as artists (offline supplement, Wiki/Wikidata, Worker AI cache v2)
{
  const day56Raw = JSON.parse(fs.readFileSync(path.join(__dirname, 'days', '56.json'), 'utf8'));
  const day56ArtistCat = day56Raw.categories.find(c => c.id === 'wiki_reneszansz_muvesz');
  assert.ok(day56ArtistCat, 'days/56.json must contain wiki_reneszansz_muvesz');

  // 1. Offline/static engine evaluation on immutable days/56.json via RUNTIME_CATEGORY_SUPPLEMENTS
  const expectedOffline = [
    ['Mozart', 'Wolfgang Amadeus Mozart'],
    ['Bach', 'Johann Sebastian Bach'],
    ['Vivaldi', 'Antonio Vivaldi'],
    ['Händel', 'Georg Friedrich Händel']
  ];
  for (const [input, expectedCanonical] of expectedOffline) {
    const res = engine.evaluateAnswer(day56ArtistCat, input, []);
    assert.equal(res.ok, true, `Offline days/56.json must accept "${input}" for wiki_reneszansz_muvesz`);
    assert.equal(res.canonical, expectedCanonical, `"${input}" must map to "${expectedCanonical}"`);
  }

  // 2. Mock MeddigWiki lookup on a stripped wiki_reneszansz_muvesz (no static composers)
  const strippedArtistCat = {
    id: 'wiki_reneszansz_muvesz',
    topicTag: 'art',
    person: true,
    isWikiTopic: true,
    prompt: 'Reneszánsz vagy barokk művész',
    hint: 'Wikipédia-téma: a reneszánsz vagy a barokk kor olasz, németalföldi, spanyol vagy német mestere',
    wikiHints: ['reneszansz festo', 'barokk festo', 'festo', 'szobrasz'],
    enWikiHints: ['renaissance painter', 'baroque painter', 'sculptor'],
    tiers: { 1: 'Leonardo da Vinci' }
  };
  const composerWikiSandbox = createSandbox({
    fetch: async (url) => {
      const sUrl = String(url);
      if (sUrl.includes('wikidata.org/w/api.php')) {
        if (sUrl.includes('wbsearchentities')) {
          if (sUrl.includes('Mozart') || sUrl.toLowerCase().includes('mozart')) {
            return { ok: true, async json() { return { search: [{ id: 'Q254', label: 'Wolfgang Amadeus Mozart', match: { text: 'Wolfgang Amadeus Mozart' } }] }; } };
          }
          if (sUrl.includes('Bach') || sUrl.toLowerCase().includes('bach')) {
            return { ok: true, async json() { return { search: [{ id: 'Q1339', label: 'Johann Sebastian Bach', match: { text: 'Johann Sebastian Bach' } }] }; } };
          }
          if (sUrl.includes('Beethoven') || sUrl.toLowerCase().includes('beethoven')) {
            return { ok: true, async json() { return { search: [{ id: 'Q255', label: 'Ludwig van Beethoven', match: { text: 'Ludwig van Beethoven' } }] }; } };
          }
          return { ok: true, async json() { return { search: [] }; } };
        }
        if (sUrl.includes('wbgetentities')) {
          return {
            ok: true,
            async json() {
              return {
                entities: {
                  Q254: {
                    id: 'Q254',
                    sitelinks: { huwiki: { title: 'Wolfgang Amadeus Mozart' } },
                    labels: { hu: { value: 'Wolfgang Amadeus Mozart' } },
                    claims: {
                      P31: [{ mainsnak: { datavalue: { value: { id: 'Q5' } } } }],
                      P106: [{ mainsnak: { datavalue: { value: { id: 'Q36834' } } } }],
                      P569: [{ mainsnak: { datavalue: { value: { time: '+1756-01-27T00:00:00Z' } } } }],
                      P570: [{ mainsnak: { datavalue: { value: { time: '+1791-12-05T00:00:00Z' } } } }]
                    }
                  },
                  Q1339: {
                    id: 'Q1339',
                    sitelinks: { huwiki: { title: 'Johann Sebastian Bach' } },
                    labels: { hu: { value: 'Johann Sebastian Bach' } },
                    claims: {
                      P31: [{ mainsnak: { datavalue: { value: { id: 'Q5' } } } }],
                      P106: [{ mainsnak: { datavalue: { value: { id: 'Q36834' } } } }],
                      P569: [{ mainsnak: { datavalue: { value: { time: '+1685-03-31T00:00:00Z' } } } }],
                      P570: [{ mainsnak: { datavalue: { value: { time: '+1750-07-28T00:00:00Z' } } } }]
                    }
                  },
                  Q255: {
                    id: 'Q255',
                    sitelinks: { huwiki: { title: 'Ludwig van Beethoven' } },
                    labels: { hu: { value: 'Ludwig van Beethoven' } },
                    claims: {
                      P31: [{ mainsnak: { datavalue: { value: { id: 'Q5' } } } }],
                      P106: [{ mainsnak: { datavalue: { value: { id: 'Q36834' } } } }],
                      P569: [{ mainsnak: { datavalue: { value: { time: '+1770-12-16T00:00:00Z' } } } }],
                      P570: [{ mainsnak: { datavalue: { value: { time: '+1827-03-26T00:00:00Z' } } } }]
                    }
                  }
                }
              };
            }
          };
        }
      }
      if (sUrl.includes('hu.wikipedia.org/w/api.php')) {
        if (sUrl.includes('Mozart') || sUrl.toLowerCase().includes('mozart')) {
          return {
            ok: true,
            async json() {
              return {
                query: {
                  pages: {
                    '7101': {
                      pageid: 7101,
                      ns: 0,
                      index: 1,
                      title: 'Wolfgang Amadeus Mozart',
                      length: 60000,
                      pageprops: { wikibase_item: 'Q254' },
                      extract: 'Wolfgang Amadeus Mozart (1756–1791) osztrák zeneszerző, a bécsi klasszicizmus kiemelkedő alakja.',
                      categories: [{ title: 'Kategória:Osztrák zeneszerzők' }]
                    }
                  }
                }
              };
            }
          };
        }
        if (sUrl.includes('Bach') || sUrl.toLowerCase().includes('bach')) {
          return {
            ok: true,
            async json() {
              return {
                query: {
                  pages: {
                    '7102': {
                      pageid: 7102,
                      ns: 0,
                      index: 1,
                      title: 'Johann Sebastian Bach',
                      length: 75000,
                      pageprops: { wikibase_item: 'Q1339' },
                      extract: 'Johann Sebastian Bach (1685–1750) a barokk kor egyik legnagyobb német zeneszerzője és orgonaművésze.',
                      categories: [{ title: 'Kategória:Barokk zeneszerzők' }]
                    }
                  }
                }
              };
            }
          };
        }
        if (sUrl.includes('Beethoven') || sUrl.toLowerCase().includes('beethoven')) {
          return {
            ok: true,
            async json() {
              return {
                query: {
                  pages: {
                    '7103': {
                      pageid: 7103,
                      ns: 0,
                      index: 1,
                      title: 'Ludwig van Beethoven',
                      length: 70000,
                      pageprops: { wikibase_item: 'Q255' },
                      extract: 'Ludwig van Beethoven (1770–1827) német zeneszerző, a bécsi klasszicizmus és a romantika átmeneti alakja.',
                      categories: [{ title: 'Kategória:Német zeneszerzők' }]
                    }
                  }
                }
              };
            }
          };
        }
        return { ok: true, async json() { return { query: { pages: { '-1': { ns: 0, title: 'x', missing: '' } } } }; } };
      }
      if (sUrl.includes('en.wikipedia.org/w/api.php')) {
        return { ok: true, async json() { return { query: { pages: { '-1': { ns: 0, title: 'x', missing: '' } } } }; } };
      }
      if (sUrl.includes('wikimedia.org/api/rest_v1/metrics/pageviews/')) {
        return { ok: true, async json() { return { items: [{ views: 5000 }] }; } };
      }
      throw new Error('Unexpected composerWikiSandbox fetch url: ' + sUrl);
    }
  });

  const mozartWikiRes = await composerWikiSandbox.MeddigWiki.lookupAnswer(strippedArtistCat, 'Mozart');
  assert.equal(mozartWikiRes.ok, true, 'Mock Wiki/Wikidata must accept Mozart (1756, Q36834) for wiki_reneszansz_muvesz');
  const bachWikiRes = await composerWikiSandbox.MeddigWiki.lookupAnswer(strippedArtistCat, 'Bach');
  assert.equal(bachWikiRes.ok, true, 'Mock Wiki/Wikidata must accept Bach (1685, Q36834) for wiki_reneszansz_muvesz');
  const beethovenWikiRes = await composerWikiSandbox.MeddigWiki.lookupAnswer(strippedArtistCat, 'Beethoven');
  assert.equal(beethovenWikiRes.ok, false, 'Mock Wiki/Wikidata must reject Beethoven (1770 > 1760) for wiki_reneszansz_muvesz');

  // 3. Worker /api/validate uses cache key wiki_reneszansz_muvesz:v2 and mentions composers in prompt
  const workerModArtist = await import('./worker/index.js');
  workerModArtist.clearDayLookupCache();
  const capturedSqlBinds = [];
  let capturedAiPrompt = '';
  const artistEnv = {
    GEMINI_API_KEY: 'test-gemini-key',
    ASSETS: {
      fetch: async (req) => {
        const u = new URL(req.url);
        if (u.pathname === '/days/56.json') {
          return new Response(JSON.stringify(day56Raw), { status: 200, headers: { 'Content-Type': 'application/json' } });
        }
        return new Response('Not found', { status: 404 });
      }
    },
    DB: {
      prepare: (sql) => ({
        bind: (...args) => {
          capturedSqlBinds.push({ sql, args });
          return {
            all: async () => ({ results: [] }),
            run: async () => ({ success: true })
          };
        }
      })
    }
  };
  const artistAiFetch = async (_url, init) => {
    capturedAiPrompt = String(init && init.body ? init.body : '');
    return new Response(JSON.stringify({
      candidates: [{
        content: {
          parts: [{
            text: JSON.stringify({
              valid: true,
              canonical: 'Wolfgang Amadeus Mozart',
              tier: 4,
              reason: '1756-ban született zeneszerző.'
            })
          }]
        }
      }]
    }), { status: 200, headers: { 'Content-Type': 'application/json' } });
  };
  const now56 = new Date('2026-12-26T12:00:00Z');
  const artistValResp = await workerModArtist.handleRequest(
    new Request('https://meddig-teso.workers.dev/api/validate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ dayNum: 56, categoryId: 'wiki_reneszansz_muvesz', answer: 'Mozart' })
    }),
    artistEnv,
    { waitUntil() {} },
    { now: now56, cache: null, fetch: artistAiFetch }
  );
  assert.equal(artistValResp.status, 200, 'Worker /api/validate must return 200 for wiki_reneszansz_muvesz');
  const artistValJson = await artistValResp.json();
  assert.equal(artistValJson.ok, true);
  assert.equal(artistValJson.valid, true);
  const selectBind = capturedSqlBinds.find(b => b.sql.includes('SELECT') && b.sql.includes('ai_verdict_cache'));
  const insertBind = capturedSqlBinds.find(b => b.sql.includes('INSERT') && b.sql.includes('ai_verdict_cache'));
  assert.ok(selectBind && selectBind.args[0] === 'wiki_reneszansz_muvesz:v2', 'D1 SELECT must use versioned cache key wiki_reneszansz_muvesz:v2');
  assert.ok(insertBind && insertBind.args[0] === 'wiki_reneszansz_muvesz:v2', 'D1 INSERT must use versioned cache key wiki_reneszansz_muvesz:v2');
  assert.ok(capturedAiPrompt.includes('Mozart') && capturedAiPrompt.includes('Bach'), 'AI judge prompt must explicitly mention Mozart and Bach as valid artists');
  workerModArtist.clearDayLookupCache();
}
console.log('   OK: wiki_reneszansz_muvesz composer/artist tests passed.');

// Task 2: Category audit linter, Hungarian inflection & phonetic matching, and static Daily Lexicon
{
  const { auditAllCategories } = await import('./scripts/audit-categories.mjs');
  const auditRes = auditAllCategories(__dirname);
  assert.equal(
    auditRes.ok,
    true,
    'audit-categories must pass with 0 issues: ' + auditRes.issues.map(i => i.message).join('; ')
  );

  // Hungarian morphological inflection matching (exact stem only)
  const folyoCat = byId.get('hu_folyo_to');
  const varosCat = byId.get('hu_varos');
  const iroCat = { id: 'test_iro_morph', person: true, tiers: { 1: 'Petőfi Sándor|Arany János' } };
  assert.ok(folyoCat && varosCat && iroCat, 'Core Hungarian categories must exist');

  for (const [inp, expected] of [['Balatont', 'Balaton'], ['Dunával', 'Duna'], ['balatoni', 'Balaton']]) {
    const r = engine.evaluateAnswer(folyoCat, inp, []);
    assert.equal(r.ok, true, `hu_folyo_to must accept inflected "${inp}"`);
    assert.equal(r.canonical, expected, `"${inp}" must resolve to "${expected}"`);
  }
  for (const [inp, expected] of [['egri', 'Eger'], ['Budapesten', 'Budapest']]) {
    const r = engine.evaluateAnswer(varosCat, inp, []);
    assert.equal(r.ok, true, `hu_varos must accept inflected "${inp}"`);
    assert.equal(r.canonical, expected, `"${inp}" must resolve to "${expected}"`);
  }
  // Negative tests: no -i stripping for person categories, no bogus match on closedSet
  assert.equal(
    engine.stripHungarianInflections('petofisandori', iroCat).includes('petofisandor'),
    false,
    'Person category must not strip adjectival -i suffix'
  );
  const personNeg = engine.evaluateAnswer(iroCat, 'petofisandori', []);
  assert.notEqual(personNeg.matchType, 'inflection', 'Person category must not match via -i inflection stripping');
  const closedTestCat = {
    id: 'test_closed_morph',
    closedSet: true,
    person: false,
    tiers: { 1: 'Alfa|Béta|Gamma|Delta|Eger' }
  };
  assert.equal(engine.evaluateAnswer(closedTestCat, 'egri', []).ok, false, 'Closed-set category must not apply adjectival -i stripping');
  assert.equal(engine.evaluateAnswer(closedTestCat, 'krixkrax', []).ok, false, 'Closed-set category must reject unrelated word');

  // Phonetic matching (huPhoneticKey)
  assert.equal(engine.huPhoneticKey('Cappuccino'), engine.huPhoneticKey('kapucsínó'), 'Cappuccino == kapucsínó');
  assert.equal(engine.huPhoneticKey('Kossuth'), engine.huPhoneticKey('Kossut'), 'Kossuth == Kossut');
  assert.equal(engine.huPhoneticKey('Széchenyi'), engine.huPhoneticKey('Szecsenyi'), 'Széchenyi == Szecsenyi');
  assert.notEqual(engine.huPhoneticKey('kat'), engine.huPhoneticKey('kút'), 'Short unrelated words must differ');

  const coffeeCat = {
    id: 'test_coffee_phonetic',
    person: false,
    tiers: { 1: 'Cappuccino|Espresso|Latte' }
  };
  const capRes = engine.evaluateAnswer(coffeeCat, 'kapucsínó', []);
  assert.equal(capRes.ok, true, 'Phonetic match must accept "kapucsínó" for "Cappuccino"');
  assert.equal(capRes.canonical, 'Cappuccino');
  assert.equal(capRes.matchType, 'phonetic');

  const histCat = { id: 'test_hist_phonetic', person: true, tiers: { 1: 'Kossuth Lajos|Széchenyi István' } };
  const kossuthRes = engine.evaluateAnswer(histCat, 'Kossut', []);
  assert.equal(kossuthRes.ok, true, 'Phonetic/alias match must accept "Kossut"');
  assert.equal(kossuthRes.canonical, 'Kossuth Lajos');
  const szechenyiRes = engine.evaluateAnswer(histCat, 'Szecsenyi', []);
  assert.equal(szechenyiRes.ok, true, 'Phonetic/alias match must accept "Szecsenyi"');
  assert.equal(szechenyiRes.canonical, 'Széchenyi István');

  // Negative phonetic test: ambiguous collision must NOT falsely match
  const ambigCat = {
    id: 'test_phonetic_ambig',
    person: false,
    tiers: { 1: 'Kossuth|Kossut' }
  };
  const ambigIdx = engine.buildCategoryIndex(ambigCat);
  assert.equal(ambigIdx.phoneticMap.get(engine.huPhoneticKey('Kossuth')), null, 'Ambiguous phonetic key must be disabled (null)');
  assert.equal(engine.evaluateAnswer(ambigCat, 'Kosut', []).ok, true, 'Note: fuzzy may still match real typo, phoneticMap itself is nulled');
  assert.equal(engine.evaluateAnswer({ id: 'test_short_neg', person: false, tiers: { 1: 'kút|ház|nap' } }, 'kat', []).ok, false, 'Short unrelated "kat" must not match "kút"');

  // Static Daily Lexicon builder & client fast-path (0 network fetch calls)
  const { buildDayLexicon } = await import('./scripts/generate-lexicon.mjs');
  const mockDayForLex = {
    dayNum: 999,
    categories: [
      {
        id: 'hu_varos',
        closedSet: false,
        person: false,
        tiers: { 1: 'Budapest|Debrecen' },
        aliases: {}
      }
    ]
  };
  const builtLex = await buildDayLexicon(mockDayForLex, {
    offline: false,
    now: new Date('2026-12-26T12:00:00Z'),
    dailyData: {
      dynamicTopics: [
        { id: 'hu_varos', tiers: { 5: 'Százhalombatta' } }
      ]
    },
    fetch: async () => ({
      ok: true,
      async json() {
        return {
          query: {
            pages: {
              '1': {
                title: 'Budapest',
                redirects: [{ title: 'Pest-Buda' }, { title: 'Főváros (egyértelműsítő lap)' }]
              }
            }
          }
        };
      }
    })
  });
  assert.equal(builtLex.schemaVersion, 1);
  assert.ok(builtLex.categories.hu_varos, 'Lexicon must include hu_varos');
  assert.ok(builtLex.categories.hu_varos.entries['szazhalombatta'], 'Lexicon must include dynamicTopics entry');
  assert.equal(builtLex.categories.hu_varos.redirects['pest buda'], 'budapest', 'Lexicon must include cleaned redirect');
  assert.equal(builtLex.categories.hu_varos.redirects['fovaros'], undefined, 'Disambiguation redirect must be skipped');

  let lexFetchCalls = 0;
  const lexSandbox = createSandbox({
    location: { protocol: 'https:', origin: 'https://meddig-teso.workers.dev' },
    fetch: async () => {
      lexFetchCalls += 1;
      return { ok: true, status: 200, json: async () => ({ query: { pages: {} } }) };
    }
  });
  lexSandbox.MeddigEngine.registerDailyLexicon(999, builtLex);
  const lexEntryHit = await lexSandbox.MeddigWiki.lookupAnswer(
    mockDayForLex.categories[0],
    'Százhalombatta',
    { mode: 'daily', dayNum: 999 }
  );
  assert.equal(lexEntryHit.ok, true, 'Lexicon entry must resolve cleanly');
  assert.equal(lexEntryHit.isLexicon, true);
  assert.equal(lexEntryHit.canonical, 'Százhalombatta');
  const lexRedirHit = await lexSandbox.MeddigWiki.lookupAnswer(
    mockDayForLex.categories[0],
    'Pest-Buda',
    { mode: 'daily', dayNum: 999 }
  );
  assert.equal(lexRedirHit.ok, true, 'Lexicon redirect must resolve cleanly');
  assert.equal(lexRedirHit.isLexicon, true);
  assert.equal(lexRedirHit.canonical, 'Budapest');
  assert.equal(lexFetchCalls, 0, 'Lexicon fast-path must perform 0 network fetch calls');

  // Missing lexicon (404) falls back cleanly to live Wiki without throwing
  let fallbackFetchCalls = 0;
  const missLexSandbox = createSandbox({
    location: { protocol: 'https:', origin: 'https://meddig-teso.workers.dev' },
    fetch: async (url) => {
      fallbackFetchCalls += 1;
      const sUrl = String(url);
      if (sUrl.includes('-lexicon.json')) {
        return { ok: false, status: 404, async json() { return {}; } };
      }
      if (sUrl.includes('wikidata.org')) {
        return { ok: true, async json() { return { search: [], entities: {} }; } };
      }
      return { ok: true, async json() { return { query: { pages: { '-1': { ns: 0, title: 'x', missing: '' } } } }; } };
    }
  });
  const missRes = await missLexSandbox.MeddigWiki.lookupAnswer(
    mockDayForLex.categories[0],
    'IsmeretlenHely999',
    { mode: 'daily', dayNum: 998 }
  );
  assert.equal(missRes.ok, false);
  assert.ok(fallbackFetchCalls >= 1, 'Missing lexicon must fall back cleanly to live Wiki path');
}
console.log('   OK: Category audit, Hungarian inflection/phonetic, & static Daily Lexicon tests passed.');

// Structured Daily Lexicon sources (Wikidata SPARQL + Jolpica F1) — preserving live Wiki & AI
{
  const {
    sitelinksToTier,
    isCleanStructuredLabel,
    hasStructuredSource
  } = await import('./scripts/lexicon-sources.mjs');
  const { buildDayLexicon } = await import('./scripts/generate-lexicon.mjs');

  // Helper monotonicity & label hygiene
  assert.ok(sitelinksToTier(120, 0, 200) <= 2, 'High sitelinks must map to tier 1-2');
  assert.ok(sitelinksToTier(3, 195, 200) >= 6, 'Low sitelinks must map to tier 6-7');
  assert.ok(sitelinksToTier(120, 0, 200) < sitelinksToTier(40, 25, 200));
  assert.ok(sitelinksToTier(40, 25, 200) < sitelinksToTier(12, 100, 200));
  assert.ok(sitelinksToTier(12, 100, 200) < sitelinksToTier(3, 195, 200));

  assert.equal(isCleanStructuredLabel('Q12345'), false);
  assert.equal(isCleanStructuredLabel('Foo (egyértelműsítő lap)'), false);
  assert.equal(isCleanStructuredLabel('Magyarország hegyeinek listája'), false);
  assert.equal(isCleanStructuredLabel('Kategória:Hegyek'), false);
  assert.equal(isCleanStructuredLabel('Mont Blanc'), true);
  assert.equal(isCleanStructuredLabel('Gerlachfalvi-csúcs'), true);
  assert.equal(isCleanStructuredLabel('Großglockner'), true);

  assert.equal(hasStructuredSource('wiki_alpok_karpatok'), true);
  assert.equal(hasStructuredSource('wiki_f1_sport'), true);
  assert.equal(hasStructuredSource('wiki_penznem'), true);
  assert.equal(hasStructuredSource('non_existent_cat_xyz'), false);

  const mockStructuredDay = {
    dayNum: 1001,
    categories: [
      {
        id: 'wiki_alpok_karpatok',
        prompt: 'Az Alpok vagy a Kárpátok hegycsúcsa',
        closedSet: false,
        person: false,
        tiers: { 1: 'Mont Blanc|Matterhorn' },
        aliases: {}
      },
      {
        id: 'wiki_f1_sport',
        prompt: 'Formula–1-es világbajnok vagy pilóta',
        closedSet: false,
        person: true,
        tiers: { 1: 'Lewis Hamilton|Michael Schumacher' },
        aliases: {}
      },
      {
        id: 'wiki_penznem',
        prompt: 'Mai vagy történelmi pénznem',
        closedSet: false,
        person: false,
        tiers: { 1: 'Forint|Euró' },
        aliases: {}
      }
    ]
  };

  const builtStructuredLex = await buildDayLexicon(mockStructuredDay, {
    offline: false,
    skipDelay: true,
    now: new Date('2026-12-29T12:00:00Z'),
    dailyData: { dynamicTopics: [] },
    learnedData: { categories: {} },
    fetch: async (url) => {
      const sUrl = String(url);
      if (sUrl.includes('query.wikidata.org/sparql')) {
        if (sUrl.includes('Q8502')) {
          return {
            ok: true,
            status: 200,
            async json() {
              return {
                results: {
                  bindings: [
                    {
                      item: { value: 'http://www.wikidata.org/entity/Q1' },
                      huLabel: { value: 'Piz Bernina' },
                      enLabel: { value: 'Piz Bernina' },
                      sitelinks: { value: '42' }
                    },
                    {
                      item: { value: 'http://www.wikidata.org/entity/Q2' },
                      huLabel: { value: 'Grossglockner' },
                      localLabel: { value: 'Großglockner' },
                      sitelinks: { value: '63' }
                    },
                    {
                      item: { value: 'http://www.wikidata.org/entity/Q3' },
                      huLabel: { value: 'Lomnici-csúcs' },
                      enLabel: { value: 'Lomnický štít' },
                      sitelinks: { value: '48' }
                    },
                    {
                      item: { value: 'http://www.wikidata.org/entity/Q99999' },
                      huLabel: { value: 'Q99999' },
                      sitelinks: { value: '50' }
                    }
                  ]
                }
              };
            }
          };
        }
        if (sUrl.includes('Q8142')) {
          return {
            ok: true,
            status: 200,
            async json() {
              return {
                results: {
                  bindings: [
                    {
                      item: { value: 'http://www.wikidata.org/entity/Q1104069' },
                      huLabel: { value: 'Kanadai dollár' },
                      enLabel: { value: 'Canadian dollar' },
                      code: { value: 'CAD' },
                      sitelinks: { value: '95' }
                    }
                  ]
                }
              };
            }
          };
        }
      }
      if (sUrl.includes('api.jolpi.ca/ergast/f1/drivers.json')) {
        if (sUrl.includes('offset=0')) {
          return {
            ok: true,
            status: 200,
            async json() {
              return {
                MRData: {
                  total: '101',
                  DriverTable: {
                    Drivers: [
                      { givenName: 'Carlo', familyName: 'Abate', dateOfBirth: '1932-07-10' },
                      { givenName: 'Valtteri', familyName: 'Bottas', dateOfBirth: '1989-08-28' }
                    ]
                  }
                }
              };
            }
          };
        }
        return {
          ok: true,
          status: 200,
          async json() {
            return {
              MRData: {
                total: '101',
                DriverTable: {
                  Drivers: [
                    { givenName: 'Zsolt', familyName: 'Baumgartner', dateOfBirth: '1981-01-01' }
                  ]
                }
              }
            };
          }
        };
      }
      return { ok: true, status: 200, async json() { return { query: { pages: {} } }; } };
    }
  });

  assert.ok(builtStructuredLex.categories.wiki_alpok_karpatok.entries['piz bernina'], 'WDQS peak must be added');
  assert.ok(builtStructuredLex.categories.wiki_alpok_karpatok.entries['grossglockner'], 'WDQS peak Grossglockner must be added');
  assert.equal(builtStructuredLex.categories.wiki_alpok_karpatok.entries['q99999'], undefined, 'Raw QID label must be skipped');
  assert.equal(builtStructuredLex.categories.wiki_alpok_karpatok.redirects['lomnicky stit'], 'lomnici csucs', 'Multilingual redirect must map to canonical HU peak');
  assert.ok(builtStructuredLex.categories.wiki_f1_sport.entries['carlo abate'], 'Jolpica F1 page 1 driver must be added');
  assert.ok(builtStructuredLex.categories.wiki_f1_sport.entries['zsolt baumgartner'], 'Jolpica F1 page 2 driver must be added');
  assert.equal(builtStructuredLex.categories.wiki_f1_sport.entries['carlo abate'][1], 6, 'Pre-1975 F1 driver should be tier 6');
  assert.equal(builtStructuredLex.categories.wiki_f1_sport.entries['valtteri bottas'][1], 5, 'Post-1975 F1 driver should be tier 5');
  assert.equal(builtStructuredLex.categories.wiki_penznem.redirects['cad'], 'kanadai dollar', 'ISO-4217 code must redirect to canonical currency');
  assert.ok(builtStructuredLex._meta.structuredEntries >= 6);

  // Fail-safe: WDQS HTTP 500 must not throw
  const failSafeLex = await buildDayLexicon(
    {
      dayNum: 1002,
      categories: [mockStructuredDay.categories[0]]
    },
    {
      offline: false,
      skipDelay: true,
      quiet: true,
      now: new Date('2026-12-29T12:00:00Z'),
      dailyData: { dynamicTopics: [] },
      learnedData: { categories: {} },
      fetch: async (url) => {
        if (String(url).includes('query.wikidata.org/sparql')) {
          return { ok: false, status: 500, async json() { return {}; } };
        }
        return { ok: true, status: 200, async json() { return { query: { pages: {} } }; } };
      }
    }
  );
  assert.equal(failSafeLex.schemaVersion, 1);

  // 0-network client resolution from structured entries & multilingual redirects, while unlisted falls through to live Wiki
  let structFetchCalls = 0;
  const structSandbox = createSandbox({
    location: { protocol: 'https:', origin: 'https://meddig-teso.workers.dev' },
    fetch: async (url) => {
      structFetchCalls += 1;
      const sUrl = String(url);
      if (sUrl.includes('wikidata.org')) {
        return { ok: true, status: 200, async json() { return { search: [], entities: {} }; } };
      }
      return { ok: true, status: 200, async json() { return { query: { pages: { '-1': { ns: 0, title: 'x', missing: '' } } } }; } };
    }
  });
  structSandbox.MeddigEngine.registerDailyLexicon(1001, builtStructuredLex);

  const berninaHit = await structSandbox.MeddigWiki.lookupAnswer(
    mockStructuredDay.categories[0],
    'Piz Bernina',
    { mode: 'daily', dayNum: 1001 }
  );
  assert.equal(berninaHit.ok, true);
  assert.equal(berninaHit.isLexicon, true);
  assert.equal(berninaHit.canonical, 'Piz Bernina');

  const lomnicHit = await structSandbox.MeddigWiki.lookupAnswer(
    mockStructuredDay.categories[0],
    'Lomnický štít',
    { mode: 'daily', dayNum: 1001 }
  );
  assert.equal(lomnicHit.ok, true);
  assert.equal(lomnicHit.isLexicon, true);
  assert.equal(lomnicHit.canonical, 'Lomnici-csúcs');

  const cadHit = await structSandbox.MeddigWiki.lookupAnswer(
    mockStructuredDay.categories[2],
    'CAD',
    { mode: 'daily', dayNum: 1001 }
  );
  assert.equal(cadHit.ok, true);
  assert.equal(cadHit.isLexicon, true);
  assert.equal(cadHit.canonical, 'Kanadai dollár');
  assert.equal(structFetchCalls, 0, 'Structured lexicon hits must make 0 live network calls');

  const unlistedPeak = await structSandbox.MeddigWiki.lookupAnswer(
    mockStructuredDay.categories[0],
    'IsmeretlenCsucs9999',
    { mode: 'daily', dayNum: 1001 }
  );
  assert.equal(unlistedPeak.ok, false);
  assert.ok(structFetchCalls >= 1, 'Unlisted peak must still fall through to live Wiki lookup');
}
console.log('   OK: Structured Daily Lexicon sources (WDQS + Jolpica F1) tests passed.');

// Task 3: $0/mo Cloudflare Free scaling (migration 0005 compact D1 counters, 0-request priors, self-learning flywheel)
{
  const { DatabaseSync } = await import('node:sqlite');
  const db5 = new DatabaseSync(':memory:');
  for (const mig of [
    '0001_init.sql',
    '0002_optimize_rarity.sql',
    '0003_history_and_final.sql',
    '0004_ai_verdict_cache.sql',
    '0005_compact_daily_counters.sql'
  ]) {
    db5.exec(fs.readFileSync(path.join(__dirname, 'migrations', mig), 'utf8'));
  }

  // Wrap node:sqlite DatabaseSync into D1-compatible async interface
  const d1Compact = {
    prepare(sql) {
      const compiled = db5.prepare(sql);
      return {
        sql,
        args: [],
        bind(...args) {
          this.args = args;
          return this;
        },
        async all() {
          return { results: compiled.all(...this.args) };
        },
        async run() {
          const meta = compiled.run(...this.args);
          return { success: true, meta };
        }
      };
    },
    async batch(stmts) {
      const out = [];
      for (const st of stmts) {
        if (/^\s*SELECT\b/i.test(st.sql)) {
          out.push({ results: db5.prepare(st.sql).all(...st.args) });
        } else {
          const meta = db5.prepare(st.sql).run(...st.args);
          out.push({ results: [], meta });
        }
      }
      return out;
    }
  };

  const day56Obj = JSON.parse(fs.readFileSync(path.join(__dirname, 'days', '56.json'), 'utf8'));
  const cat0 = day56Obj.categories[0];
  const cat1 = day56Obj.categories[1];
  const key0 = Object.keys(cat0.canonicalKeys)[0];
  const key1 = Object.keys(cat1.canonicalKeys)[0];

  const workerScale = await import('./worker/index.js');
  workerScale.clearDayLookupCache();
  workerScale.clearCompactCounterState();

  const scaleEnv = {
    DB: d1Compact,
    TURNSTILE_SECRET_KEY: 'test-secret',
    TURNSTILE_EXPECTED_HOSTNAMES: 'meddig-teso.workers.dev',
    ASSETS: {
      fetch: async (req) => {
        const u = new URL(req.url);
        if (u.pathname === '/days/56.json') {
          return new Response(JSON.stringify(day56Obj), { status: 200, headers: { 'Content-Type': 'application/json' } });
        }
        return new Response('Not found', { status: 404 });
      }
    }
  };
  const scaleTsFetch = async () => new Response(JSON.stringify({
    success: true,
    hostname: 'meddig-teso.workers.dev',
    action: 'daily_submit'
  }), { status: 200, headers: { 'Content-Type': 'application/json' } });
  const now56 = new Date('2026-12-26T12:00:00Z');
  const waitPromises = [];
  const scaleCtx = { waitUntil(p) { waitPromises.push(p); } };

  // Submit 3 batches with coalescing buffer enabled (never flush immediately)
  for (let i = 0; i < 3; i++) {
    const resp = await workerScale.handleRequest(
      new Request('https://meddig-teso.workers.dev/api/rarity/submit-batch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          dayNum: 56,
          turnstileToken: 'tok-scale-' + i + '-123456',
          answers: [
            { categoryId: cat0.id, canonicalKey: key0, pendingLabel: '' },
            { categoryId: cat1.id, canonicalKey: key1, pendingLabel: '' }
          ]
        })
      }),
      scaleEnv,
      scaleCtx,
      { now: now56, cache: null, fetch: scaleTsFetch, flushImmediately: false }
    );
    assert.equal(resp.status, 200, `submit-batch #${i + 1} must succeed`);
    const json = await resp.json();
    assert.equal(json.ok, true);
    assert.equal(json.acceptedKnown, 2);
    assert.ok(json.snapshot && json.snapshot.ok === true, 'submit-batch must return fresh snapshot');
    assert.equal(json.snapshot.categories[cat0.id].counts[key0], i + 1, 'Live snapshot must include coalesced buffered counts');
  }

  // Explicitly flush buffered deltas -> MUST write exactly 1 compact row, 0 legacy daily_answers rows
  const flushRes = await workerScale.flushCompactBufferForDay(56, scaleEnv, now56);
  assert.equal(flushRes.flushed, true);
  assert.equal(flushRes.rowsWritten, 1, '3 players x 2 categories must coalesce into 1 single D1 compact write');
  assert.equal(db5.prepare('SELECT COUNT(*) AS c FROM daily_compact_counts').get().c, 1, 'daily_compact_counts must contain exactly 1 row');
  assert.equal(db5.prepare('SELECT COUNT(*) AS c FROM daily_answers').get().c, 0, 'Legacy daily_answers must remain untouched');
  const savedCompact = JSON.parse(db5.prepare('SELECT counts_json FROM daily_compact_counts WHERE day_num = 56').get().counts_json);
  assert.equal(savedCompact[cat0.id][key0], 3);
  assert.equal(savedCompact[cat1.id][key1], 3);

  // Add one more buffered vote and verify finalizeDay flushes it into daily_final & category_history
  await workerScale.handleRequest(
    new Request('https://meddig-teso.workers.dev/api/rarity/submit-batch', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        dayNum: 56,
        turnstileToken: 'tok-scale-final-123456',
        answers: [{ categoryId: cat0.id, canonicalKey: key0, pendingLabel: '' }]
      })
    }),
    scaleEnv,
    scaleCtx,
    { now: now56, cache: null, fetch: scaleTsFetch, flushImmediately: false }
  );
  const finRes = await workerScale.finalizeDay(56, scaleEnv, { now: now56 });
  assert.equal(finRes.ok, true);
  assert.equal(finRes.alreadyFinalized, false);
  const finalSnap = JSON.parse(db5.prepare('SELECT snapshot_json FROM daily_final WHERE day_num = 56').get().snapshot_json);
  assert.equal(finalSnap.categories[cat0.id].counts[key0], 4, 'finalizeDay must flush buffered compact vote before freezing');
  const histRow = db5.prepare('SELECT hits FROM category_history WHERE category_id = ? AND canonical_key = ?').get(cat0.id, key0);
  assert.equal(histRow && histRow.hits, 4, 'category_history must receive flushed compact vote total');

  workerScale.clearCompactCounterState();
  workerScale.clearDayLookupCache();

  // Static priors (0 Worker requests at startup)
  const testPriors = {
    schemaVersion: 1,
    updatedAt: '2026-12-26T00:00:00.000Z',
    categories: {
      [cat0.id]: { historyTotal: 42, historyCounts: { [key0]: 12 } }
    }
  };
  engine.registerStaticPriors(testPriors);
  const staticSnap = engine.buildStaticPriorsSnapshot(day56Obj);
  assert.equal(staticSnap.ok, true);
  assert.equal(staticSnap.isStaticPriors, true);
  assert.equal(staticSnap.categories[cat0.id].historyTotal, 42);
  assert.equal(staticSnap.categories[cat0.id].historyCounts[key0], 12);
  assert.equal(staticSnap.categories[cat1.id].historyTotal, 0);

  // Self-learning pending_answers flywheel
  const { processPendingRows, buildPriorsFromHistory } = await import('./scripts/learn-pending-answers.mjs');
  const learnRes = await processPendingRows(
    [
      { category_id: 'hu_varos', raw_label: 'Ritkaváros', total_hits: 2 },
      { category_id: 'hu_varos', raw_label: 'Budaörs', total_hits: 5 },
      { category_id: 'alt_usa_allam', raw_label: 'Kamustan', total_hits: 10 },
      { category_id: 'hu_varos', raw_label: 'Százhalombatta', total_hits: 4 }
    ],
    {
      minHits: 3,
      offline: false,
      now: new Date('2026-12-26T12:00:00Z'),
      existingLearned: { schemaVersion: 1, categories: {} },
      categoryMetaById: new Map([
        ['hu_varos', { id: 'hu_varos', closedSet: false, baseNorms: new Set(['budapest']) }],
        ['alt_usa_allam', { id: 'alt_usa_allam', closedSet: true, baseNorms: new Set(['texas']) }]
      ]),
      fetchImpl: async (url) => {
        const s = decodeURIComponent(String(url));
        if (s.includes('Százhalombatta')) {
          return { ok: true, async json() { return { query: { pages: { '1': { ns: 0, title: 'Százhalombatta' } } } }; } };
        }
        return { ok: true, async json() { return { query: { pages: { '-1': { ns: 0, missing: '' } } } }; } };
      }
    }
  );
  assert.equal(learnRes.acceptedCount, 1, 'Only hits>=3, open-set, Wiki-verified item must be accepted');
  assert.deepEqual(learnRes.learned.categories.hu_varos.entries.szazhalombatta, ['Százhalombatta', 5]);

  const builtPriors = buildPriorsFromHistory(
    [{ category_id: 'hu_varos', total_submissions: 50 }, { category_id: 'hu_iro', total_submissions: 5 }],
    [{ category_id: 'hu_varos', canonical_key: 'norm:budapest', hits: 20 }],
    new Date('2026-12-26T12:00:00Z')
  );
  assert.equal(builtPriors.schemaVersion, 1);
  assert.equal(builtPriors.categories.hu_varos.historyTotal, 50);
  assert.equal(builtPriors.categories.hu_varos.historyCounts['norm:budapest'], 20);
  assert.equal(builtPriors.categories.hu_iro, undefined, 'Categories below MIN_HISTORY_TOTAL must be excluded');
}
console.log('   OK: Task 3 scaling tests (migration 0005, compact batching, priors, flywheel) passed.');

// Cooperative touch map interaction on Summary screen (desktop drag/wheel + mobile 1-finger pan-y scroll & 2-finger pan/zoom)
{
  const map3dSrc = fs.readFileSync(path.join(__dirname, 'map-3d.js'), 'utf8');
  assert.ok(map3dSrc.includes('cooperativeTouch'), 'map-3d.js must support cooperativeTouch option');
  assert.ok(map3dSrc.includes("cooperativeTouch ? 'pan-y' : 'none'"), 'map-3d.js must set touch-action: pan-y in cooperativeTouch mode');
  assert.ok(map3dSrc.includes('touchScrollOnly'), 'map-3d.js must allow 1-finger native scroll in cooperativeTouch mode');
  const appCoopSrc = fs.readFileSync(path.join(__dirname, 'app.js'), 'utf8');
  assert.ok(
    /mountMap3DIn\(mainView\.querySelector\('\.summary-map-wrap'\),\s*\{[^}]*interactive:\s*true[^}]*cooperativeTouch:\s*true/s.test(appCoopSrc),
    'app.js must mount Summary map with interactive: true and cooperativeTouch: true'
  );
  assert.ok(
    /renderMap3DShellHtml\(\{\s*idPrefix:\s*'summary',[^}]*isStatic:\s*false/s.test(appCoopSrc),
    'app.js must render Summary map shell with isStatic: false'
  );
}
console.log('   OK: Cooperative touch map assertions passed.');

// AI judge anti-spoiler sanitization unit & integration tests (days/58.json, kr2_hu_vizilabdas)
{
  const workerSpoiler = await import('./worker/index.js');
  const day58Raw = fs.readFileSync(path.join(__dirname, 'days', '58.json'), 'utf8');
  const day58Obj = JSON.parse(day58Raw);
  const day58Lookup = workerSpoiler.buildDayLookup(day58Obj);
  assert.ok(day58Lookup, 'days/58.json must build a valid lookup');
  const wpCat = day58Lookup.byCategoryId.get('kr2_hu_vizilabdas');
  assert.ok(wpCat, 'days/58.json must contain kr2_hu_vizilabdas');
  assert.equal(wpCat.person, true, 'kr2_hu_vizilabdas lookup must preserve person: true');

  // Unit tests for sanitizeAiRejectionReason
  const rawSpoiler = 'A név önmagában túl pontatlan, nem azonosítható egyértelműen egy adott vízilabdázóval (pl. Bíró Attila teljes névvel lenne érvényes).';
  const cleanedSpoiler = workerSpoiler.sanitizeAiRejectionReason(rawSpoiler, wpCat, 'biro');
  assert.equal(cleanedSpoiler, 'A megadott név önmagában túl pontatlan, adj meg teljes nevet.');
  assert.ok(!/Bíró|Attila|\bpl\./i.test(cleanedSpoiler), 'Spoiler reason must not leak Bíró Attila or pl.');

  const fakeClosedCat = {
    id: 'alt_eu_tagallam',
    closedSet: true,
    person: false,
    keyToInfo: new Map([
      ['norm:magyarorszag', { displayLabel: 'Magyarország', tier: 1 }],
      ['norm:ausztria', { displayLabel: 'Ausztria', tier: 1 }]
    ])
  };
  assert.equal(
    workerSpoiler.sanitizeAiRejectionReason('Nincs a listán, Magyarország és Ausztria szerepel rajta.', fakeClosedCat, 'norvegia'),
    'Ez a válasz nem szerepel a kategória hivatalos listájában.'
  );

  const inflectedLeak = workerSpoiler.sanitizeAiRejectionReason('Ez nem vízilabdázó, Kásás Tamást elfogadnám.', wpCat, 'valami');
  assert.ok(!/Kásás/i.test(inflectedLeak), 'Inflected dictionary answer leak must be stripped');

  const offDictCompletion = workerSpoiler.sanitizeAiRejectionReason('A Bíró Péter alakot írd be.', wpCat, 'biro');
  assert.ok(!/Péter/i.test(offDictCompletion), 'Off-dictionary partial-name completion must be stripped');

  // Safe non-spoiler reasons preserved verbatim
  assert.equal(
    workerSpoiler.sanitizeAiRejectionReason('Ez nem magyar vízilabdázó, hanem labdarúgó.', wpCat, 'messi'),
    'Ez nem magyar vízilabdázó, hanem labdarúgó.'
  );
  assert.equal(
    workerSpoiler.sanitizeAiRejectionReason('Norvégia nem tagja az Európai Uniónak.', fakeClosedCat, 'norvegia'),
    'Norvégia nem tagja az Európai Uniónak.'
  );
  assert.equal(
    workerSpoiler.sanitizeAiRejectionReason('A „Bíró” vezetéknév önmagában nem azonosítható egyértelműen.', wpCat, 'biro'),
    'A „Bíró” vezetéknév önmagában nem azonosítható egyértelműen.'
  );

  // Integration tests via handleRequest on POST /api/validate (days/58.json)
  workerSpoiler.clearDayLookupCache();
  const assets58 = {
    async fetch(req) {
      if (new URL(req.url).pathname === '/days/58.json') {
        return new Response(day58Raw, { status: 200, headers: { 'Content-Type': 'application/json' } });
      }
      return new Response('not found', { status: 404 });
    }
  };
  const now58 = new Date('2026-12-28T12:00:00Z');
  let capturedPromptText = '';
  let insertedReason = null;
  let staleCacheRow = null;

  const mockDb58 = {
    prepare(sql) {
      return {
        _sql: sql,
        _args: [],
        bind(...args) {
          this._args = args;
          return this;
        },
        async all() {
          if (this._sql.includes('SELECT') && this._sql.includes('ai_verdict_cache') && staleCacheRow) {
            return { results: [staleCacheRow] };
          }
          return { results: [] };
        },
        async run() {
          if (this._sql.includes('INSERT OR REPLACE INTO ai_verdict_cache')) {
            insertedReason = this._args[6];
          }
          return { success: true };
        }
      };
    },
    async batch(stmts) {
      const out = [];
      for (const s of stmts) out.push(await s.all());
      return out;
    }
  };

  const env58 = { DB: mockDb58, ASSETS: assets58, GEMINI_API_KEY: 'test-key' };
  const mockSpoilerGemini = async (_url, init) => {
    const reqBody = JSON.parse(init.body);
    capturedPromptText = reqBody.system_instruction.parts.map(p => p.text).join('\n');
    return new Response(JSON.stringify({
      candidates: [{
        content: {
          parts: [{
            text: JSON.stringify({
              valid: false,
              canonical: 'biro',
              tier: 4,
              reason: rawSpoiler
            })
          }]
        }
      }]
    }), { status: 200, headers: { 'Content-Type': 'application/json' } });
  };

  // Fresh verdict: prompt contains ANTI-SPOILER rule, response & D1 insert are sanitized
  const freshResp58 = await workerSpoiler.handleRequest(
    new Request('https://meddig-teso.workers.dev/api/validate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ dayNum: 58, categoryId: 'kr2_hu_vizilabdas', answer: 'biro' })
    }),
    env58,
    { waitUntil() {} },
    { now: now58, fetch: mockSpoilerGemini, cache: null }
  );
  assert.equal(freshResp58.status, 200);
  const freshJson58 = await freshResp58.json();
  assert.equal(freshJson58.valid, false);
  assert.ok(capturedPromptText.includes('ANTI-SPOILER'), 'Gemini system prompt must include ANTI-SPOILER rule');
  assert.ok(!/Bíró|Attila|\bpl\./i.test(freshJson58.reason), 'Fresh /api/validate JSON reason must not leak Bíró Attila');
  assert.equal(freshJson58.reason, 'A megadott név önmagában túl pontatlan, adj meg teljes nevet.');
  assert.equal(insertedReason, freshJson58.reason, 'Sanitized reason must be stored in D1 ai_verdict_cache');

  // Pre-existing stale D1 spoiler row: sanitized on read at D1-HIT
  staleCacheRow = {
    valid: 0,
    canonical_key: 'norm:biro',
    canonical_label: 'biro',
    tier: 4,
    reason: rawSpoiler,
    provider: 'gemini'
  };
  const d1HitResp58 = await workerSpoiler.handleRequest(
    new Request('https://meddig-teso.workers.dev/api/validate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ dayNum: 58, categoryId: 'kr2_hu_vizilabdas', answer: 'biro' })
    }),
    env58,
    { waitUntil() {} },
    { now: now58, fetch: mockSpoilerGemini, cache: null }
  );
  assert.equal(d1HitResp58.status, 200);
  assert.equal(d1HitResp58.headers.get('X-Validate-Cache'), 'D1-HIT');
  const d1HitJson58 = await d1HitResp58.json();
  assert.equal(d1HitJson58.valid, false);
  assert.ok(!/Bíró|Attila|\bpl\./i.test(d1HitJson58.reason), 'D1-HIT response must sanitize stale spoiler reason');
  assert.equal(d1HitJson58.reason, 'A megadott név önmagában túl pontatlan, adj meg teljes nevet.');
}
console.log('   OK: AI judge anti-spoiler sanitization tests passed.');

// Community votes regression tests (Turnstile lifecycle, live snapshot unwrap, no-store stats, adaptive flush & cache refresh)
{
  const appVotesSrc = fs.readFileSync(path.join(__dirname, 'app.js'), 'utf8');
  const clearEffectsMatch = appVotesSrc.match(/function clearActiveEffects\s*\([^)]*\)\s*\{[\s\S]*?\n  \}/);
  assert.ok(clearEffectsMatch, 'app.js must define clearActiveEffects()');
  assert.ok(
    !clearEffectsMatch[0].includes('removeTurnstileWidget('),
    'clearActiveEffects() must NOT destroy the Turnstile widget mid-submission'
  );
  assert.ok(
    appVotesSrc.includes('res.data && res.data.snapshot'),
    'app.js must unwrap snapshot from res.data.snapshot returned by submitDailyRarityBatch'
  );
  assert.ok(
    appVotesSrc.includes('markDailyCommunitySubmitted'),
    'app.js must mark daily run communitySubmitted=true after submit-batch succeeds'
  );

  const wikiVotesSrc = fs.readFileSync(path.join(__dirname, 'wiki-api.js'), 'utf8');
  const statsFnMatch = wikiVotesSrc.match(/async function fetchDailyRarityStats\s*\([^)]*\)\s*\{[\s\S]*?\n  \}/);
  assert.ok(statsFnMatch, 'wiki-api.js must define fetchDailyRarityStats()');
  assert.ok(
    statsFnMatch[0].includes("cache: 'no-store'"),
    "fetchDailyRarityStats() must pass cache: 'no-store' so updated votes are never masked by HTTP cache"
  );

  // Engine communitySubmitted lifecycle (sandboxed in-memory storage)
  const recSaved = engine.recordDailyResult(9999, 400, [], 'Szolnok', false, {
    isOfficial: true,
    communitySubmitted: false
  });
  assert.equal(recSaved.communitySubmitted, false, 'recordDailyResult must persist communitySubmitted: false');
  assert.equal(engine.markDailyCommunitySubmitted(9999), true, 'markDailyCommunitySubmitted must return true for saved day');
  assert.equal(engine.getDailyResult(9999).communitySubmitted, true, 'communitySubmitted must flip to true');
  assert.equal(engine.markDailyCommunitySubmitted(9998), false, 'markDailyCommunitySubmitted must return false for unsaved day');

  // Worker adaptive immediate flush + Edge Cache refresh + 5s burst coalescing
  const { DatabaseSync } = await import('node:sqlite');
  const dbVotes = new DatabaseSync(':memory:');
  for (const mig of [
    '0001_init.sql',
    '0002_optimize_rarity.sql',
    '0003_history_and_final.sql',
    '0004_ai_verdict_cache.sql',
    '0005_compact_daily_counters.sql'
  ]) {
    dbVotes.exec(fs.readFileSync(path.join(__dirname, 'migrations', mig), 'utf8'));
  }
  const makeD1VotesAdapter = (sqliteDb) => {
    const mkStmt = (sql, boundArgs = []) => ({
      _sql: sql,
      _args: boundArgs,
      bind(...args) { return mkStmt(sql, args); },
      async all() { return { results: sqliteDb.prepare(sql).all(...boundArgs) }; },
      async run() { return { success: true, meta: sqliteDb.prepare(sql).run(...boundArgs) }; }
    });
    return {
      prepare(sql) { return mkStmt(sql); },
      async batch(stmts) {
        const out = [];
        for (const s of stmts) {
          if (/^\s*SELECT/i.test(s._sql)) {
            out.push({ results: sqliteDb.prepare(s._sql).all(...s._args) });
          } else {
            out.push({ success: true, meta: sqliteDb.prepare(s._sql).run(...s._args) });
          }
        }
        return out;
      }
    };
  };

  const day56VotesRaw = fs.readFileSync(path.join(__dirname, 'days', '56.json'), 'utf8');
  const day56VotesObj = JSON.parse(day56VotesRaw);
  const vCat0 = day56VotesObj.categories[0];
  const vKey0 = Object.keys(vCat0.canonicalKeys)[0];
  // Seed 1 existing vote in D1 compact row
  dbVotes.prepare('INSERT INTO daily_compact_counts (day_num, counts_json, updated_at) VALUES (?, ?, ?)').run(
    56,
    JSON.stringify({ [vCat0.id]: { [vKey0]: 1 } }),
    '2026-12-26T10:00:00.000Z'
  );

  const workerVotes = await import('./worker/index.js');
  workerVotes.clearDayLookupCache();
  workerVotes.clearCompactCounterState();

  const edgeStore = new Map();
  const mockVotesCache = {
    async match(req) {
      const hit = edgeStore.get(typeof req === 'string' ? req : req.url);
      return hit ? hit.clone() : undefined;
    },
    async put(req, resp) {
      edgeStore.set(typeof req === 'string' ? req : req.url, resp.clone());
    }
  };
  // Pre-populate stale 1-vote Edge Cache snapshot
  edgeStore.set(
    'https://meddig-teso.invalid/api/rarity/snapshot?day=56',
    new Response(JSON.stringify({
      ok: true,
      dayNum: 56,
      categories: { [vCat0.id]: { total: 1, counts: { [vKey0]: 1 }, labels: { [vKey0]: 'Stale' }, historyTotal: 0, historyCounts: {} } }
    }), { status: 200, headers: { 'Content-Type': 'application/json' } })
  );

  const votesEnv = {
    DB: makeD1VotesAdapter(dbVotes),
    TURNSTILE_SECRET_KEY: 'test-secret',
    TURNSTILE_EXPECTED_HOSTNAMES: 'meddig-teso.workers.dev',
    ASSETS: {
      async fetch(req) {
        if (new URL(req.url).pathname === '/days/56.json') {
          return new Response(day56VotesRaw, { status: 200, headers: { 'Content-Type': 'application/json' } });
        }
        return new Response('not found', { status: 404 });
      }
    }
  };
  const votesTsFetch = async () => new Response(JSON.stringify({
    success: true,
    hostname: 'meddig-teso.workers.dev',
    action: 'daily_submit'
  }), { status: 200, headers: { 'Content-Type': 'application/json' } });
  const votesWaitPromises = [];
  const votesCtx = { waitUntil(p) { votesWaitPromises.push(p); } };

  // Player #2 submits on idle interval -> must flush immediately & overwrite stale Edge Cache
  const sub2Resp = await workerVotes.handleRequest(
    new Request('https://meddig-teso.workers.dev/api/rarity/submit-batch', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        dayNum: 56,
        turnstileToken: 'tok-v2-123456',
        answers: [{ categoryId: vCat0.id, canonicalKey: vKey0, pendingLabel: '' }]
      })
    }),
    votesEnv,
    votesCtx,
    { now: new Date('2026-12-26T12:00:00Z'), cache: mockVotesCache, fetch: votesTsFetch, flushDelayMs: 5000 }
  );
  assert.equal(sub2Resp.status, 200);
  const sub2Json = await sub2Resp.json();
  assert.equal(sub2Json.snapshot.categories[vCat0.id].counts[vKey0], 2, 'submit-batch snapshot must bypass stale Edge Cache');
  const d1After2 = JSON.parse(dbVotes.prepare('SELECT counts_json FROM daily_compact_counts WHERE day_num = 56').get().counts_json);
  assert.equal(d1After2[vCat0.id][vKey0], 2, 'Idle submit-batch must flush immediately to D1');

  // Wait only for Edge Cache put (not the 5s timer since idle flush did not schedule one)
  await Promise.all(votesWaitPromises);
  const statsAfter2Resp = await workerVotes.handleRequest(
    new Request('https://meddig-teso.workers.dev/api/rarity/stats?day=56'),
    votesEnv,
    { waitUntil() {} },
    { cache: mockVotesCache }
  );
  assert.equal(statsAfter2Resp.headers.get('X-Rarity-Cache'), 'HIT', 'Stats must hit refreshed Edge Cache');
  const statsAfter2Json = await statsAfter2Resp.json();
  assert.equal(statsAfter2Json.totals.find(t => t.category_id === vCat0.id).total_submissions, 2, 'Refreshed Edge Cache stats must show 2 votes');

  // Player #3 submits 1s later (within 5s burst window) -> coalesces in buffer, D1 stays 2 until flush, snapshot shows 3
  const sub3Resp = await workerVotes.handleRequest(
    new Request('https://meddig-teso.workers.dev/api/rarity/submit-batch', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        dayNum: 56,
        turnstileToken: 'tok-v3-123456',
        answers: [{ categoryId: vCat0.id, canonicalKey: vKey0, pendingLabel: '' }]
      })
    }),
    votesEnv,
    { waitUntil() {} },
    { now: new Date('2026-12-26T12:00:01Z'), cache: mockVotesCache, fetch: votesTsFetch, flushDelayMs: 5000 }
  );
  assert.equal(sub3Resp.status, 200);
  const sub3Json = await sub3Resp.json();
  assert.equal(sub3Json.snapshot.categories[vCat0.id].counts[vKey0], 3, 'Burst snapshot must include live buffered count (3)');
  const d1DuringBurst = JSON.parse(dbVotes.prepare('SELECT counts_json FROM daily_compact_counts WHERE day_num = 56').get().counts_json);
  assert.equal(d1DuringBurst[vCat0.id][vKey0], 2, 'Burst submission within 5s window must coalesce in memory before flush');

  await workerVotes.flushCompactBufferForDay(56, votesEnv, new Date('2026-12-26T12:00:06Z'));
  const d1AfterFlush = JSON.parse(dbVotes.prepare('SELECT counts_json FROM daily_compact_counts WHERE day_num = 56').get().counts_json);
  assert.equal(d1AfterFlush[vCat0.id][vKey0], 3, 'D1 must show 3 votes after burst flush');

  workerVotes.clearCompactCounterState();
  workerVotes.clearDayLookupCache();
}
console.log('   OK: Community votes regression tests passed.');

// Day #58 audit regression tests: hatnote stripping, CAD currency, Wikidata server verification, CAS flush, cache versioning, headers, learn script
{
  const wikiModPath = path.join(__dirname, 'wiki-api.js');
  const makeWikiSandbox = (fetchFn) => {
    const sb = {
      console,
      Date,
      Math,
      Intl,
      Set,
      Map,
      WeakMap,
      Array,
      Object,
      Number,
      String,
      Boolean,
      RegExp,
      JSON,
      Error,
      Promise,
      URL,
      encodeURIComponent,
      decodeURIComponent,
      setTimeout,
      clearTimeout,
      fetch: fetchFn,
      localStorage: { getItem: () => null, setItem() {}, removeItem() {} },
      MeddigShared: sandbox.MeddigShared,
      MeddigEngine: engine,
      location: { protocol: 'file:' }
    };
    sb.globalThis = sb;
    sb.window = sb;
    vm.createContext(sb);
    vm.runInContext(fs.readFileSync(wikiModPath, 'utf8'), sb, { filename: wikiModPath });
    return sb;
  };

  // 1. stripWikiHatnotes exact HU Computer-aided design + EN hatnote
  const auditSb = makeWikiSandbox(async () => new Response('{}', { status: 200 }));
  const cadExtractHu = 'Ez a szócikk a tervezési munkafolyamatról szól. A CAD rövidítés egyben a Kanadai dollár valutakódja.\n\nComputer-aided design (CAD) rendszer alatt több, számítógépen alapuló eszközt értünk.';
  const strippedHu = auditSb.MeddigWiki.stripWikiHatnotes(cadExtractHu, 'hu');
  assert.ok(!/valutakódja/i.test(strippedHu), 'HU hatnote mentioning valutakódja must be stripped');
  assert.ok(strippedHu.startsWith('Computer-aided design'), 'Article body must be preserved after hatnote strip');

  const enHatnote = 'This article is about the software. For other uses, see CAD (disambiguation).\n\nComputer-aided design is the use of computers in design.';
  const strippedEn = auditSb.MeddigWiki.stripWikiHatnotes(enHatnote, 'en');
  assert.ok(!/For other uses/i.test(strippedEn), 'EN hatnote must be stripped');
  assert.ok(strippedEn.startsWith('Computer-aided design'), 'EN article body must be preserved');

  // 2. Engine instant alias match for CAD on wiki_penznem
  const day58Obj = JSON.parse(fs.readFileSync(path.join(__dirname, 'days', '58.json'), 'utf8'));
  const penznemCat = day58Obj.categories.find(c => c.id === 'wiki_penznem');
  assert.ok(penznemCat, 'days/58.json must contain wiki_penznem');
  const cadEval = engine.evaluateAnswer(penznemCat, 'cad', []);
  assert.equal(cadEval.ok, true, 'cad must match locally via RUNTIME_CATEGORY_SUPPLEMENTS');
  assert.equal(cadEval.canonical, 'Kanadai dollár');

  // 3. lookupAnswer on wiki_penznem (without aliases) must reject Computer-aided design (Q184793) and accept Kanadai dollár (Q1104069)
  const penznemNoAliases = { ...penznemCat, aliases: {} };
  const cadWikiSb = makeWikiSandbox(async (rawUrl) => {
    const u = String(rawUrl);
    if (u.includes('hu.wikipedia.org/w/api.php') && u.includes('titles=')) {
      if (decodeURIComponent(u).includes('titles=cad')) {
        return new Response(JSON.stringify({
          query: {
            redirects: [{ from: 'cad', to: 'Computer-aided design' }],
            pages: {
              '57910': {
                pageid: 57910, ns: 0, title: 'Computer-aided design',
                categories: [{ ns: 14, title: 'Kategória:CAD' }, { ns: 14, title: 'Kategória:Szoftverek' }],
                extract: cadExtractHu,
                pageprops: { wikibase_item: 'Q184793' }
              }
            }
          }
        }), { status: 200, headers: { 'Content-Type': 'application/json' } });
      }
      if (decodeURIComponent(u).includes('Kanadai dollár')) {
        return new Response(JSON.stringify({
          query: {
            pages: {
              '20001': {
                pageid: 20001, ns: 0, title: 'Kanadai dollár',
                categories: [{ ns: 14, title: 'Kategória:Pénznemek' }],
                extract: 'A kanadai dollár Kanada hivatalos pénzneme.',
                pageprops: { wikibase_item: 'Q1104069' }
              }
            }
          }
        }), { status: 200, headers: { 'Content-Type': 'application/json' } });
      }
    }
    if (u.includes('www.wikidata.org/w/api.php') && u.includes('wbsearchentities')) {
      return new Response(JSON.stringify({
        search: [
          { id: 'Q184793', label: 'computer-aided design', match: { text: 'CAD' }, aliases: ['CAD'] },
          { id: 'Q1104069', label: 'kanadai dollár', match: { text: 'CAD' }, aliases: ['CAD'] }
        ]
      }), { status: 200, headers: { 'Content-Type': 'application/json' } });
    }
    if (u.includes('www.wikidata.org/w/api.php') && u.includes('wbgetentities')) {
      return new Response(JSON.stringify({
        entities: {
          Q184793: {
            id: 'Q184793',
            labels: { hu: { value: 'computer-aided design' } },
            sitelinks: { huwiki: { title: 'Computer-aided design' } },
            claims: { P31: [{ mainsnak: { datavalue: { value: { id: 'Q1047113' } } } }] }
          },
          Q1104069: {
            id: 'Q1104069',
            labels: { hu: { value: 'kanadai dollár' } },
            sitelinks: { huwiki: { title: 'Kanadai dollár' } },
            claims: { P31: [{ mainsnak: { datavalue: { value: { id: 'Q8142' } } } }] }
          }
        }
      }), { status: 200, headers: { 'Content-Type': 'application/json' } });
    }
    return new Response(JSON.stringify({ query: { pages: {} } }), { status: 200, headers: { 'Content-Type': 'application/json' } });
  });
  const cadWikiRes = await cadWikiSb.MeddigWiki.lookupAnswer(penznemNoAliases, 'cad');
  assert.equal(cadWikiRes.ok, true, 'Wikidata hybrid lookup must resolve CAD to Kanadai dollár');
  assert.equal(cadWikiRes.canonical, 'Kanadai dollár', 'CAD must NOT resolve to Computer-aided design');
  assert.equal(cadWikiRes.canonicalKey, 'wd:Q1104069');

  // 4. Worker submit-batch server-side Wikidata verification + CAS retry + AI_CACHE_CATEGORY_VERSION consistency
  const { DatabaseSync } = await import('node:sqlite');
  const dbAudit = new DatabaseSync(':memory:');
  for (const mig of [
    '0001_init.sql',
    '0002_optimize_rarity.sql',
    '0003_history_and_final.sql',
    '0004_ai_verdict_cache.sql',
    '0005_compact_daily_counters.sql'
  ]) {
    dbAudit.exec(fs.readFileSync(path.join(__dirname, 'migrations', mig), 'utf8'));
  }

  let injectCasRaceOnce = false;
  const makeAuditD1 = () => {
    const mkStmt = (sql, args = []) => ({
      _sql: sql,
      _args: args,
      bind(...a) { return mkStmt(sql, a); },
      async all() { return { results: dbAudit.prepare(sql).all(...args) }; },
      async run() {
        if (injectCasRaceOnce && /^\s*UPDATE daily_compact_counts SET counts_json/i.test(sql)) {
          injectCasRaceOnce = false;
          // Simulate concurrent writer mutating updated_at and incrementing a competing vote
          const cur = dbAudit.prepare('SELECT counts_json FROM daily_compact_counts WHERE day_num = ?').get(args[2]);
          const obj = JSON.parse(cur.counts_json);
          obj.kr2_alt_vilagitotest = obj.kr2_alt_vilagitotest || {};
          obj.kr2_alt_vilagitotest['norm:lampa'] = (obj.kr2_alt_vilagitotest['norm:lampa'] || 0) + 1;
          dbAudit.prepare('UPDATE daily_compact_counts SET counts_json = ?, updated_at = ? WHERE day_num = ?').run(
            JSON.stringify(obj),
            'concurrent-writer-ts',
            args[2]
          );
        }
        return { success: true, meta: dbAudit.prepare(sql).run(...args) };
      }
    });
    return {
      prepare(sql) { return mkStmt(sql); },
      async batch(stmts) {
        const out = [];
        for (const s of stmts) {
          if (/^\s*SELECT/i.test(s._sql)) out.push({ results: dbAudit.prepare(s._sql).all(...s._args) });
          else out.push(await s.run());
        }
        return out;
      }
    };
  };

  const day58Raw = fs.readFileSync(path.join(__dirname, 'days', '58.json'), 'utf8');
  const day56RawAudit = fs.readFileSync(path.join(__dirname, 'days', '56.json'), 'utf8');
  const workerAudit = await import('./worker/index.js');
  workerAudit.clearDayLookupCache();
  workerAudit.clearCompactCounterState();

  const auditEdge = new Map();
  const auditCache = {
    async match(req) {
      const h = auditEdge.get(typeof req === 'string' ? req : req.url);
      return h ? h.clone() : undefined;
    },
    async put(req, resp) {
      auditEdge.set(typeof req === 'string' ? req : req.url, resp.clone());
    }
  };
  const auditEnv = {
    DB: makeAuditD1(),
    TURNSTILE_SECRET_KEY: 'test-secret',
    TURNSTILE_EXPECTED_HOSTNAMES: 'meddig-teso.workers.dev',
    GEMINI_API_KEY: 'test-key',
    ASSETS: {
      async fetch(req) {
        const p = new URL(req.url).pathname;
        if (p === '/days/58.json') return new Response(day58Raw, { status: 200, headers: { 'Content-Type': 'application/json' } });
        if (p === '/days/56.json') return new Response(day56RawAudit, { status: 200, headers: { 'Content-Type': 'application/json' } });
        return new Response('not found', { status: 404 });
      }
    }
  };
  const auditFetch = async (rawUrl) => {
    const u = String(rawUrl);
    if (u.includes('siteverify')) {
      return new Response(JSON.stringify({ success: true, hostname: 'meddig-teso.workers.dev', action: 'daily_submit' }), { status: 200, headers: { 'Content-Type': 'application/json' } });
    }
    if (u.includes('www.wikidata.org/w/api.php')) {
      return new Response(JSON.stringify({
        entities: {
          Q25504: {
            id: 'Q25504',
            labels: { hu: { value: 'világító dióda' } },
            sitelinks: { huwiki: { title: 'Világító dióda' } },
            claims: { P31: [{ mainsnak: { datavalue: { value: { id: 'Q125517960' } } } }] }
          },
          Q632672: {
            id: 'Q632672',
            labels: { hu: { value: 'Star Wars: A klónok háborúja' } },
            sitelinks: { huwiki: { title: 'Star Wars: A klónok háborúja (televíziós sorozat)' } },
            claims: { P31: [{ mainsnak: { datavalue: { value: { id: 'Q117467246' } } } }] }
          },
          Q184793: {
            id: 'Q184793',
            labels: { hu: { value: 'computer-aided design' } },
            sitelinks: { huwiki: { title: 'Computer-aided design' } },
            claims: { P31: [{ mainsnak: { datavalue: { value: { id: 'Q1047113' } } } }] }
          },
          Q1104069: {
            id: 'Q1104069',
            labels: { hu: { value: 'kanadai dollár' } },
            sitelinks: { huwiki: { title: 'Kanadai dollár' } },
            claims: { P31: [{ mainsnak: { datavalue: { value: { id: 'Q8142' } } } }] }
          }
        }
      }), { status: 200, headers: { 'Content-Type': 'application/json' } });
    }
    if (u.includes('generativelanguage.googleapis.com')) {
      return new Response(JSON.stringify({
        candidates: [{ content: { parts: [{ text: JSON.stringify({ valid: true, canonical: 'Arcangelo Corelli', tier: 5, reason: '' }) }] } }]
      }), { status: 200, headers: { 'Content-Type': 'application/json' } });
    }
    return new Response('{}', { status: 404 });
  };

  const wdSub1 = await workerAudit.handleRequest(
    new Request('https://meddig-teso.workers.dev/api/rarity/submit-batch', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        dayNum: 58,
        turnstileToken: 'tok-wd-1-123456',
        answers: [
          { categoryId: 'kr2_alt_vilagitotest', canonicalKey: 'wd:Q25504', pendingLabel: 'SPOOF1' },
          { categoryId: 'kr3_jat_fantasy_scifi_sorozat', canonicalKey: 'wd:Q632672', pendingLabel: 'SPOOF2' },
          { categoryId: 'wiki_penznem', canonicalKey: 'wd:Q184793', pendingLabel: 'Computer-aided design' }
        ]
      })
    }),
    auditEnv,
    { waitUntil() {} },
    { now: new Date('2026-12-28T15:00:00Z'), cache: auditCache, fetch: auditFetch }
  );
  assert.equal(wdSub1.status, 200);
  const wdSub1Json = await wdSub1.json();
  assert.equal(wdSub1Json.acceptedKnown, 2, 'Q25504 and Q632672 must be server-verified');
  assert.equal(wdSub1Json.acceptedPending, 1, 'Q184793 must be rejected from public currency counts');

  const wdSub1b = await workerAudit.handleRequest(
    new Request('https://meddig-teso.workers.dev/api/rarity/submit-batch', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        dayNum: 58,
        turnstileToken: 'tok-wd-1b-123456',
        answers: [
          { categoryId: 'wiki_penznem', canonicalKey: 'wd:Q1104069', pendingLabel: 'SPOOF_CAD' }
        ]
      })
    }),
    auditEnv,
    { waitUntil() {} },
    { now: new Date('2026-12-28T15:00:05Z'), cache: auditCache, fetch: auditFetch }
  );
  assert.equal(wdSub1b.status, 200);
  const wdSub1bJson = await wdSub1b.json();
  assert.equal(wdSub1bJson.acceptedKnown, 1, 'Q1104069 must be server-verified and snapped');
  await workerAudit.flushCompactBufferForDay(58, auditEnv, new Date('2026-12-28T15:00:06Z'));

  const compact58 = JSON.parse(dbAudit.prepare('SELECT counts_json FROM daily_compact_counts WHERE day_num = 58').get().counts_json);
  assert.equal(compact58.kr2_alt_vilagitotest['wd:Q25504'], 1);
  assert.equal(compact58.kr3_jat_fantasy_scifi_sorozat['wd:Q632672'], 1);
  assert.equal(compact58.wiki_penznem['norm:kanadai dollar'], 1, 'Q1104069 must snap to dictionary norm:kanadai dollar');
  assert.equal(compact58.wiki_penznem['wd:Q184793'], undefined, 'Q184793 must NOT enter daily_compact_counts');

  // Second vote on Q25504 uses ai_verdict_cache and updates stats to 2 votes with server label
  const wdSub2 = await workerAudit.handleRequest(
    new Request('https://meddig-teso.workers.dev/api/rarity/submit-batch', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        dayNum: 58,
        turnstileToken: 'tok-wd-2-123456',
        answers: [{ categoryId: 'kr2_alt_vilagitotest', canonicalKey: 'wd:Q25504', pendingLabel: 'SPOOF3' }]
      })
    }),
    auditEnv,
    { waitUntil() {} },
    { now: new Date('2026-12-28T15:01:00Z'), cache: auditCache, fetch: auditFetch }
  );
  assert.equal(wdSub2.status, 200);
  const stats58Resp = await workerAudit.handleRequest(
    new Request('https://meddig-teso.workers.dev/api/rarity/stats?day=58'),
    auditEnv,
    { waitUntil() {} },
    { cache: auditCache }
  );
  const stats58Json = await stats58Resp.json();
  const ledAns = stats58Json.answers.find(a => a.category_id === 'kr2_alt_vilagitotest' && a.canonical_key === 'wd:Q25504');
  assert.ok(ledAns && ledAns.hits === 2 && ledAns.display_label === 'Világító dióda', 'Server-verified Q25504 must show 2 votes with server label');

  // 5. CAS retry preserves BOTH concurrent writer vote and buffered vote
  injectCasRaceOnce = true;
  const casSub = await workerAudit.handleRequest(
    new Request('https://meddig-teso.workers.dev/api/rarity/submit-batch', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        dayNum: 58,
        turnstileToken: 'tok-cas-123456',
        answers: [{ categoryId: 'kr2_alt_vilagitotest', canonicalKey: 'norm:csillar', pendingLabel: '' }]
      })
    }),
    auditEnv,
    { waitUntil() {} },
    { now: new Date('2026-12-28T15:05:00Z'), cache: auditCache, fetch: auditFetch }
  );
  assert.equal(casSub.status, 200);
  const compactAfterCas = JSON.parse(dbAudit.prepare('SELECT counts_json FROM daily_compact_counts WHERE day_num = 58').get().counts_json);
  assert.equal(compactAfterCas.kr2_alt_vilagitotest['norm:lampa'], 1, 'CAS retry must preserve concurrent writer vote');
  assert.equal(compactAfterCas.kr2_alt_vilagitotest['norm:csillar'], 1, 'CAS retry must commit buffered vote');

  // 6. AI_CACHE_CATEGORY_VERSION consistency (wiki_reneszansz_muvesz:v2) across validate -> submit-batch -> stats
  const ai56Val = await workerAudit.handleRequest(
    new Request('https://meddig-teso.workers.dev/api/validate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ dayNum: 56, categoryId: 'wiki_reneszansz_muvesz', answer: 'Corelli' })
    }),
    auditEnv,
    { waitUntil() {} },
    { now: new Date('2026-12-26T12:00:00Z'), cache: null, fetch: auditFetch }
  );
  assert.equal(ai56Val.status, 200);
  const ai56Json = await ai56Val.json();
  assert.equal(ai56Json.valid, true);
  dbAudit.prepare('INSERT INTO daily_compact_counts (day_num, counts_json, updated_at) VALUES (?, ?, ?)').run(
    56,
    JSON.stringify({ wiki_reneszansz_muvesz: { 'norm:arcangelo corelli': 1 } }),
    '2026-12-26T12:00:00Z'
  );
  const stats56Ver = await workerAudit.handleRequest(
    new Request('https://meddig-teso.workers.dev/api/rarity/stats?day=56'),
    auditEnv,
    { waitUntil() {} },
    { cache: null }
  );
  const stats56VerJson = await stats56Ver.json();
  const corelliRow = stats56VerJson.answers.find(a => a.category_id === 'wiki_reneszansz_muvesz' && a.canonical_key === 'norm:arcangelo corelli');
  assert.ok(corelliRow && corelliRow.display_label === 'Arcangelo Corelli', 'querySnapshotBundle must resolve versioned wiki_reneszansz_muvesz:v2 AI cache labels');

  workerAudit.clearCompactCounterState();
  workerAudit.clearDayLookupCache();

  // 7. Static invariants: headers override for priors.json, no rarityWidth in app.js, byte-length check in handleAiValidate
  const headersContent = fs.readFileSync(path.join(__dirname, 'public', '_headers'), 'utf8');
  assert.ok(/\/days\/priors\.json[\s\S]*?!\s*Cache-Control[\s\S]*?max-age=3600/i.test(headersContent), 'public/_headers must override /days/priors.json Cache-Control');
  const appCheckSrc = fs.readFileSync(path.join(__dirname, 'app.js'), 'utf8');
  assert.equal(/\brarityWidth\b/.test(appCheckSrc), false, 'app.js must not contain dead undefined rarityWidth reference');
  const workerCheckSrc = fs.readFileSync(path.join(__dirname, 'worker', 'index.js'), 'utf8');
  const aiValFn = workerCheckSrc.match(/async function handleAiValidate[\s\S]*?validateAiPayload\(body\)/);
  assert.ok(aiValFn && aiValFn[0].includes('byteLength > 4096'), 'handleAiValidate must enforce actual UTF-8 byte length <= 4096');

  // 8. learn-pending-answers rejects Computer-aided design for wiki_penznem
  const { processPendingRows } = await import('./scripts/learn-pending-answers.mjs');
  const metaMap = new Map([['wiki_penznem', { id: 'wiki_penznem', closedSet: false, person: false, wikiHints: ['penznem', 'valuta'], baseNorms: new Set(['forint']) }]]);
  const learnRes = await processPendingRows(
    [{ category_id: 'wiki_penznem', raw_label: 'Computer-aided design', total_hits: 5 }],
    {
      minHits: 3,
      categoryMetaById: metaMap,
      fetchImpl: async () => new Response(JSON.stringify({
        query: {
          pages: {
            '57910': {
              ns: 0, title: 'Computer-aided design',
              categories: [{ title: 'Kategória:Szoftverek' }],
              extract: cadExtractHu,
              pageprops: {}
            }
          }
        }
      }), { status: 200, headers: { 'Content-Type': 'application/json' } })
    }
  );
  assert.equal(learnRes.acceptedCount, 0, 'learn-pending-answers must reject Computer-aided design for wiki_penznem');
}
console.log('   OK: Day #58 audit regression tests passed.');

// Universal prompt-scope engine & Wikimedia-grounded strict AI judge tests
{
  const wikiModPath = path.join(__dirname, 'wiki-api.js');
  const makeScopeWiki = (fetchFn) => {
    const sb = {
      console, Date, Math, Intl, Set, Map, WeakMap, Array, Object, Number, String, Boolean, RegExp, JSON, Error, Promise,
      URL, encodeURIComponent, decodeURIComponent, setTimeout, clearTimeout,
      fetch: fetchFn,
      localStorage: { getItem: () => null, setItem() {}, removeItem() {} },
      MeddigShared: sandbox.MeddigShared,
      MeddigEngine: engine,
      location: { protocol: 'file:' }
    };
    sb.globalThis = sb;
    sb.window = sb;
    vm.createContext(sb);
    vm.runInContext(fs.readFileSync(wikiModPath, 'utf8'), sb, { filename: wikiModPath });
    return sb.MeddigWiki;
  };

  const day59Raw = fs.readFileSync(path.join(__dirname, 'days', '59.json'), 'utf8');
  const day59Obj = JSON.parse(day59Raw);
  const alpokCat = day59Obj.categories.find(c => c.id === 'wiki_alpok_karpatok');
  const euIslandCat = day59Obj.categories.find(c => c.id === 'kr3_kviz_europai_sziget');
  const huArchCat = day59Obj.categories.find(c => c.id === 'wiki_hu_epitesz');
  const afrAnimalCat = byId.get('kr3_alt_afrikai_allat');
  const mythCat = {
    id: 'wiki_mitologia',
    group: 'kviz',
    topicTag: 'mythology',
    isWikiTopic: true,
    prompt: 'Görög vagy skandináv mitológiai alak',
    wikiHints: ['mitologia', 'isten', 'istenno'],
    enWikiHints: ['mythology', 'deity', 'god', 'goddess']
  };
  const f1Cat = {
    id: 'wiki_f1_sport',
    group: 'jatekos',
    topicTag: 'motorsport',
    isWikiTopic: true,
    person: true,
    prompt: 'Formula–1-es világbajnok vagy pilóta',
    wikiHints: ['formula-1', 'autoversenyzo', 'vilagbajnok', 'nagydij'],
    enWikiHints: ['formula one driver', 'formula one world champion', 'racing driver']
  };

  const wScope = makeScopeWiki(async () => new Response('{}', { status: 200 }));

  // Mountain ranges: Sljeme (Medvednica, Croatia) & Everest (Himalayas) rejected; Mont Blanc & Gerlachfalvi-csúcs accepted
  assert.equal(wScope.passesCategoryScope(alpokCat, { extract: 'Sljeme is the highest summit of Medvednica mountain in Croatia, elevation 1033 m.' }, 'mountains of croatia summit', 'sljeme is the highest summit of medvednica mountain in croatia elevation 1033 m', null, 'en'), false, 'Sljeme must fail Alps/Carpathians scope');
  assert.equal(wScope.passesCategoryScope(alpokCat, { extract: 'Mount Everest is the highest mountain in the Himalayas on the border of Nepal and Tibet.' }, 'himalayas', 'mount everest is in the himalayas nepal tibet', null, 'en'), false, 'Mount Everest must fail Alps/Carpathians scope');
  assert.equal(wScope.passesCategoryScope(alpokCat, { extract: 'A Mont Blanc az Alpok legmagasabb hegycsúcsa.' }, 'az alpok hegyei', 'a mont blanc az alpok legmagasabb hegycsucsa', null, 'hu'), true, 'Mont Blanc must pass Alps/Carpathians scope');
  assert.equal(wScope.passesCategoryScope(alpokCat, { extract: 'A Gerlachfalvi-csúcs a Magas-Tátra és a Kárpátok legmagasabb csúcsa.' }, 'a karpatok hegyei', 'a gerlachfalvi csucs a magas tatra es a karpatok legmagasabb csucsa', null, 'hu'), true, 'Gerlachfalvi-csúcs must pass Alps/Carpathians scope');

  // European island: Hawaii rejected; Szicília accepted
  assert.equal(wScope.passesCategoryScope(euIslandCat, { extract: 'Hawaii egy szigetcsoport a Csendes-óceánon, az Egyesült Államok tagállama.' }, 'szigetek egyesult allamok', 'hawaii egy szigetcsoport a csendes oceanon', null, 'hu'), false, 'Hawaii must fail European island scope');
  assert.equal(wScope.passesCategoryScope(euIslandCat, { extract: 'Szicília a Földközi-tenger legnagyobb szigete, Olaszország autonóm régiója.' }, 'olaszorszag szigetei', 'szicilia a foldkozi tenger legnagyobb szigete olaszorszag', null, 'hu'), true, 'Szicília must pass European island scope');

  // Hungarian architect/sculptor: Michelangelo rejected; Ybl Miklós accepted
  assert.equal(wScope.passesCategoryScope(huArchCat, { extract: 'Michelangelo Buonarroti itáliai reneszánsz szobrász, festő és építész.' }, 'olasz szobraszok olasz epiteszek', 'michelangelo italiai reneszansz szobrasz epitesz', null, 'hu'), false, 'Michelangelo must fail Hungarian architect/sculptor scope');
  assert.equal(wScope.passesCategoryScope(huArchCat, { extract: 'Ybl Miklós magyar építész, a 19. századi historizmus mestere.' }, 'magyar epiteszek', 'ybl miklos magyar epitesz', null, 'hu'), true, 'Ybl Miklós must pass Hungarian architect/sculptor scope');

  // African animal: Kenguru rejected; Okapi accepted
  if (afrAnimalCat) {
    assert.equal(wScope.passesCategoryScope(afrAnimalCat, { extract: 'A kenguru Ausztrália jellegzetes erszényes emlőse.' }, 'ausztralia faunaja emlosok', 'a kenguru ausztralia jellegzetes erszenyes emlose', null, 'hu'), false, 'Kenguru must fail African animal scope');
    assert.equal(wScope.passesCategoryScope(afrAnimalCat, { extract: 'Az okapi Közép-Afrikában, a Kongói Demokratikus Köztársaság őserdeiben élő emlős.' }, 'afrika faunaja', 'az okapi kozep afrikaban a kongoi demokratikus koztarsasag oserdeiben elo emlos', null, 'hu'), true, 'Okapi must pass African animal scope');
  }

  // Greek or Norse mythology: Anubisz rejected; Odin accepted
  assert.equal(wScope.passesCategoryScope(mythCat, { extract: 'Anubisz az ókori egyiptomi mitológia sakálfejű istene.' }, 'egyiptomi istenek', 'anubisz az okori egyiptomi mitologia istene', null, 'hu'), false, 'Anubisz must fail Greek/Norse mythology scope');
  assert.equal(wScope.passesCategoryScope(mythCat, { extract: 'Odin a skandináv mitológia főistene.' }, 'skandinav mitologia istenek', 'odin a skandinav mitologia foistene', null, 'hu'), true, 'Odin must pass Greek/Norse mythology scope');

  // Formula-1 driver: Swimming world champion rejected; F1 driver accepted
  assert.equal(wScope.passesCategoryScope(f1Cat, { extract: 'Világbajnok és olimpiai bajnok úszó.' }, 'uszas vilagbajnokok', 'vilagbajnok es olimpiai bajnok uszo', null, 'hu'), false, 'Non-F1 world champion must fail F1 scope');
  assert.equal(wScope.passesCategoryScope(f1Cat, { extract: 'Hétszeres Formula–1-es világbajnok autóversenyző.' }, 'formula 1 es versenyzok', 'hetszeres formula 1 es vilagbajnok autoversenyzo', null, 'hu'), true, 'F1 driver must pass F1 scope');

  // Server-side /api/validate: Wikimedia grounding + thinkingLevel: 'low' + v4 Edge Cache + wiki_alpok_karpatok:v2
  const workerGround = await import('./worker/index.js');
  workerGround.clearDayLookupCache();
  let capturedReqBody = null;
  let storedCacheCatId = null;
  const mockGroundDb = {
    prepare(sql) {
      return {
        _sql: sql,
        _args: [],
        bind(...a) { this._args = a; return this; },
        async all() { return { results: [] }; },
        async run() {
          if (this._sql.includes('INSERT OR REPLACE INTO ai_verdict_cache')) {
            storedCacheCatId = this._args[0];
          }
          return { success: true };
        }
      };
    },
    async batch(stmts) {
      const out = [];
      for (const s of stmts) out.push(await s.all());
      return out;
    }
  };
  const mockGroundEnv = {
    DB: mockGroundDb,
    GEMINI_API_KEY: 'test-key',
    ASSETS: {
      async fetch(req) {
        if (new URL(req.url).pathname === '/days/59.json') {
          return new Response(day59Raw, { status: 200, headers: { 'Content-Type': 'application/json' } });
        }
        return new Response('not found', { status: 404 });
      }
    }
  };
  const mockGroundFetch = async (rawUrl, init) => {
    const u = String(rawUrl);
    if (u.includes('hu.wikipedia.org/w/api.php')) {
      return new Response(JSON.stringify({ query: { pages: { '-1': { ns: 0, title: 'Hohkopf', missing: '' } } } }), { status: 200, headers: { 'Content-Type': 'application/json' } });
    }
    if (u.includes('www.wikidata.org/w/api.php')) {
      return new Response(JSON.stringify({
        search: [
          { id: 'Q124323311', label: 'Hohkopf', description: 'subpeak of Ursersberg in the foothills of the Allgäu Alps in the mountain chain Adelegg in Baden-Württemberg, Germany' }
        ]
      }), { status: 200, headers: { 'Content-Type': 'application/json' } });
    }
    if (u.includes('generativelanguage.googleapis.com')) {
      capturedReqBody = JSON.parse(init.body);
      return new Response(JSON.stringify({
        candidates: [{ content: { parts: [{ text: JSON.stringify({ valid: false, canonical: 'Hohkopf', tier: 6, reason: 'Ez csak egy jelentéktelen előhegységi mellékcsúcs.' }) }] } }]
      }), { status: 200, headers: { 'Content-Type': 'application/json' } });
    }
    return new Response('{}', { status: 404 });
  };
  const hohResp = await workerGround.handleRequest(
    new Request('https://meddig-teso.workers.dev/api/validate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ dayNum: 59, categoryId: 'wiki_alpok_karpatok', answer: 'Hohkopf' })
    }),
    mockGroundEnv,
    { waitUntil() {} },
    { now: new Date('2026-12-29T10:15:00Z'), fetch: mockGroundFetch, cache: null }
  );
  assert.equal(hohResp.status, 200);
  const hohJson = await hohResp.json();
  assert.equal(hohJson.valid, false);
  assert.ok(capturedReqBody, 'Gemini must be called for uncached Hohkopf');
  assert.equal(capturedReqBody.generationConfig.thinkingConfig.thinkingLevel, 'low', 'Gemini 3 thinkingLevel must be low');
  const sysText = capturedReqBody.system_instruction.parts.map(p => p.text).join('\n');
  const usrText = capturedReqBody.contents[0].parts.map(p => p.text).join('\n');
  assert.ok(sysText.includes('MINDEN feltételnek maradéktalanul teljesülnie kell'), 'System prompt must enforce all category constraints');
  assert.ok(sysText.includes('ANTI-SPOILER'), 'System prompt must preserve ANTI-SPOILER rule');
  assert.ok(usrText.includes('Külső enciklopédia-tények') && usrText.includes('subpeak of Ursersberg'), 'User prompt must include Wikimedia grounding snippet');
  assert.equal(storedCacheCatId, 'wiki_alpok_karpatok:v2', 'D1 cache must use bumped wiki_alpok_karpatok:v2 key');

  const workerSrcV4 = fs.readFileSync(path.join(__dirname, 'worker', 'index.js'), 'utf8');
  assert.ok(workerSrcV4.includes('/api/validate-cache/v4/'), 'Edge cache prefix must be bumped to v4');
  workerGround.clearDayLookupCache();
}
console.log('   OK: Universal scope engine & Wikimedia-grounded AI judge tests passed.');

// ── Full 1056-entry lexicon catalog & expanded lexicon-sources engine tests ──
{
  const {
    LEXICON_CATALOG,
    CATEGORY_SOURCE_SPECS,
    compileWdTemplate,
    fetchWikiCategoryMembers,
    fetchWiktionaryCategoryMembers,
    fetchStructuredCategoryItems,
    isForbiddenMetaCategory,
    queryWikidataSparql
  } = await import('./scripts/lexicon-sources.mjs');
  const { EXTRA_DYNAMIC_TOPIC_SPECS } = await import('./scripts/dynamic-topics-extra.mjs');

  // 1. Complete 1000 static + 56 dynamic + hand-tuned catalog coverage & schema
  const sbCat = createSandbox();
  const staticIds = (sbCat.MEDDIG_CATEGORIES || []).map(c => c.id);
  const gdSrc = fs.readFileSync(path.join(__dirname, 'scripts', 'generate-daily.mjs'), 'utf8');
  const gdStart = gdSrc.indexOf('const BASE_DYNAMIC_TOPIC_SPECS');
  const gdEnd = gdSrc.indexOf('const BASE_DYNAMIC_TOPIC_TAGS');
  const gdCtx = { export_specs: null };
  vm.createContext(gdCtx);
  vm.runInContext(gdSrc.slice(gdStart, gdEnd) + '\nexport_specs = BASE_DYNAMIC_TOPIC_SPECS;', gdCtx);
  const dynIds = [...new Set([...(gdCtx.export_specs || []), ...EXTRA_DYNAMIC_TOPIC_SPECS].map(s => s && s.id).filter(Boolean))];
  const allExpectedIds = new Set([...staticIds, ...dynIds, ...Object.keys(CATEGORY_SOURCE_SPECS)]);

  assert.ok(staticIds.length === 665, `Expected 665 static categories, got ${staticIds.length}`);
  assert.ok(Object.keys(LEXICON_CATALOG).length >= 665, 'lexicon-catalog.json must cover all categories');

  const catalogRaw = fs.readFileSync(path.join(__dirname, 'scripts', 'lexicon-catalog.json'), 'utf8');
  assert.ok(!/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(catalogRaw), 'lexicon-catalog.json must contain zero emojis');

  const validModes = new Set(['handtuned', 'closed', 'redirect_only', 'structured']);
  for (const id of allExpectedIds) {
    assert.ok(Object.prototype.hasOwnProperty.call(LEXICON_CATALOG, id), `Catalog missing expected ID: ${id}`);
  }
  for (const [id, entry] of Object.entries(LEXICON_CATALOG)) {
    assert.ok(allExpectedIds.has(id), `Catalog has unexpected orphan ID: ${id}`);
    assert.ok(entry && validModes.has(entry.mode), `Invalid catalog mode for ${id}`);
    if (entry.mode === 'structured') {
      assert.ok(Array.isArray(entry.sources) && entry.sources.length > 0, `Empty sources for ${id}`);
      for (const src of entry.sources) {
        if (src.type === 'wikiCat' || src.type === 'wiktionaryCat') {
          assert.equal(isForbiddenMetaCategory(src.cat), false, `Forbidden meta category in ${id}: ${src.cat}`);
        } else if (src.type === 'wdTemplate') {
          const sparql = compileWdTemplate(src);
          assert.ok(sparql && sparql.includes('SELECT ?item'), `Failed to compile wdTemplate in ${id}`);
        } else {
          assert.fail(`Unknown source type in ${id}: ${src.type}`);
        }
      }
    }
  }

  // Verify meta-category guard anchors exact roots but allows specific subcategories
  assert.equal(isForbiddenMetaCategory('Kategória:Élő személyek'), true);
  assert.equal(isForbiddenMetaCategory('Kategória:Sport'), true);
  assert.equal(isForbiddenMetaCategory('Kategória:Művészet'), true);
  assert.equal(isForbiddenMetaCategory('Kategória:1990-ben született személyek'), true);
  assert.equal(isForbiddenMetaCategory('Kategória:Művészeti stílusok'), false);
  assert.equal(isForbiddenMetaCategory('Kategória:Sportágak'), false);

  // Verify surgical spot-test fixes persisted
  assert.ok(
    LEXICON_CATALOG.wiki_anime_manga.sources.every(s => !/videójáték/i.test(s.cat || '')),
    'wiki_anime_manga must not include video games'
  );

  // 2. Mocked wikiCat depth=2 with meta-subcat filtering, person filter, excludeRegex, wbgetentities enrichment
  const mockWikiFetch = async (rawUrl) => {
    const u = String(rawUrl);
    if (u.includes('list=categorymembers') && u.includes('cmnamespace=0') && u.includes(encodeURIComponent('Kategória:Teszt csúcsok'))) {
      return new Response(JSON.stringify({
        query: {
          categorymembers: [
            { title: 'Kossuth Lajos' },
            { title: 'Magyarország története' },
            { title: 'Dinoszauruszok evolúciója' }
          ]
        }
      }), { status: 200, headers: { 'Content-Type': 'application/json' } });
    }
    if (u.includes('list=categorymembers') && u.includes('cmnamespace=14')) {
      return new Response(JSON.stringify({
        query: {
          categorymembers: [
            { title: 'Kategória:Csonkok (történelem)' },
            { title: 'Kategória:1950-ben született személyek' },
            { title: 'Kategória:Reformkori államférfiak' }
          ]
        }
      }), { status: 200, headers: { 'Content-Type': 'application/json' } });
    }
    if (u.includes('list=categorymembers') && u.includes('cmnamespace=0') && u.includes(encodeURIComponent('Kategória:Reformkori államférfiak'))) {
      return new Response(JSON.stringify({
        query: { categorymembers: [{ title: 'Széchenyi István' }] }
      }), { status: 200, headers: { 'Content-Type': 'application/json' } });
    }
    if (u.includes('prop=pageprops')) {
      return new Response(JSON.stringify({
        query: {
          pages: {
            1: { title: 'Kossuth Lajos', pageprops: { wikibase_item: 'Q215763' } },
            2: { title: 'Széchenyi István', pageprops: { wikibase_item: 'Q154424' } }
          }
        }
      }), { status: 200, headers: { 'Content-Type': 'application/json' } });
    }
    if (u.includes('action=wbgetentities')) {
      return new Response(JSON.stringify({
        entities: {
          Q215763: {
            sitelinks: Object.fromEntries(Array.from({ length: 60 }, (_, i) => [`w${i}`, {}])),
            labels: { hu: { value: 'Kossuth Lajos' }, en: { value: 'Lajos Kossuth' } }
          },
          Q154424: {
            sitelinks: Object.fromEntries(Array.from({ length: 25 }, (_, i) => [`w${i}`, {}])),
            labels: { hu: { value: 'Széchenyi István' }, en: { value: 'István Széchenyi' } }
          }
        }
      }), { status: 200, headers: { 'Content-Type': 'application/json' } });
    }
    return new Response('{}', { status: 404 });
  };
  const wikiDepth2Items = await fetchWikiCategoryMembers(
    { lang: 'hu', cat: 'Kategória:Teszt csúcsok', depth: 2, maxItems: 50, person: true, excludeRegex: 'evolúciója' },
    mockWikiFetch,
    { skipDelay: true, quiet: true }
  );
  assert.equal(wikiDepth2Items.length, 2, 'Must keep only Kossuth Lajos and Széchenyi István');
  assert.equal(wikiDepth2Items[0].label, 'Kossuth Lajos');
  assert.ok(wikiDepth2Items[0].aliases.includes('Lajos Kossuth'), 'Must include bilingual en alias');
  assert.equal(wikiDepth2Items[0].tier, 2, '60 sitelinks -> tier 2');
  assert.equal(wikiDepth2Items[1].label, 'Széchenyi István');
  assert.equal(wikiDepth2Items[1].tier, 4, '25 sitelinks -> tier 4');

  // Fallback tier-5 when wbgetentities unavailable
  const wikiFallbackItems = await fetchWikiCategoryMembers(
    { lang: 'hu', cat: 'Kategória:Teszt csúcsok', depth: 1, maxItems: 50 },
    async (u) => {
      if (String(u).includes('list=categorymembers')) {
        return new Response(JSON.stringify({ query: { categorymembers: [{ title: 'Példa elem' }] } }), { status: 200 });
      }
      return new Response('{}', { status: 500 });
    },
    { skipDelay: true, quiet: true }
  );
  assert.equal(wikiFallbackItems.length, 1);
  assert.equal(wikiFallbackItems[0].tier, 5, 'Unenriched fallback must keep tier 5');

  // 3. Mocked wiktionaryCat fetch
  const wiktItems = await fetchWiktionaryCategoryMembers(
    { lang: 'hu', cat: 'Kategória:hu:Gyümölcsök', maxItems: 20 },
    async () => new Response(JSON.stringify({
      query: { categorymembers: [{ title: 'alma' }, { title: 'Sablon:valami' }, { title: 'körte' }] }
    }), { status: 200 }),
    { skipDelay: true, quiet: true }
  );
  assert.deepEqual(wiktItems.map(x => x.label), ['alma', 'körte']);
  assert.equal(wiktItems[0].tier, 5);

  // 4. wdTemplate compilation & execution
  const qChem = compileWdTemplate({ template: 'instance', qids: ['Q11344'], codeProp: 'P246', minSitelinks: 5, limit: 200 });
  assert.ok(qChem.includes('wdt:P246 ?code') && qChem.includes('wd:Q11344'));
  const qOcc = compileWdTemplate({ template: 'occupation', qids: ['Q36180'], citizenship: 'Q28', minSitelinks: 5 });
  assert.ok(qOcc.includes('wdt:P106 ?occ') && qOcc.includes('wdt:P27 wd:Q28'));
  const qSport = compileWdTemplate({ template: 'sport_person', sportQids: ['Q2736'], citizenship: 'Q28' });
  assert.ok(qSport.includes('wdt:P641 ?sp') && qSport.includes('wdt:P27 wd:Q28'));
  const qPart = compileWdTemplate({ template: 'part_of', prop: 'P361', targets: ['Q264327'], typeQids: ['Q746549'] });
  assert.ok(qPart.includes('wdt:P361 ?tg') && qPart.includes('wd:Q746549'));
  assert.equal(compileWdTemplate({ template: 'part_of', prop: 'P999', targets: ['Q1'] }), null, 'Disallow arbitrary prop');

  const tplExecItems = await fetchStructuredCategoryItems('__mock_chem__', {
    catalogEntry: { mode: 'structured', sources: [{ type: 'wdTemplate', template: 'instance', qids: ['Q11344'], codeProp: 'P246' }] },
    skipDelay: true,
    quiet: true,
    fetch: async () => new Response(JSON.stringify({
      results: {
        bindings: [{
          item: { value: 'http://www.wikidata.org/entity/Q556' },
          huLabel: { value: 'hidrogén' },
          enLabel: { value: 'hydrogen' },
          code: { value: 'H' },
          sitelinks: { value: '200' }
        }]
      }
    }), { status: 200 })
  });
  assert.equal(tplExecItems.length, 1);
  assert.equal(tplExecItems[0].label, 'hidrogén');
  assert.ok(tplExecItems[0].shortAliases.includes('H'));

  // 5. queryWikidataSparql 1x automatic retry after initial HTTP 502
  let wdAttempts = 0;
  const retryItems = await queryWikidataSparql(
    'SELECT ?item ?huLabel ?sitelinks WHERE { ?item wdt:P31 wd:Q1 } LIMIT 1',
    async () => {
      wdAttempts += 1;
      if (wdAttempts === 1) return new Response('Bad Gateway', { status: 502 });
      return new Response(JSON.stringify({
        results: {
          bindings: [{
            item: { value: 'http://www.wikidata.org/entity/Q42' },
            huLabel: { value: 'Douglas Adams' },
            sitelinks: { value: '120' }
          }]
        }
      }), { status: 200 });
    },
    { skipDelay: true, quiet: true }
  );
  assert.equal(wdAttempts, 2, 'WDQS must retry exactly once on HTTP 502');
  assert.equal(retryItems.length, 1);
  assert.equal(retryItems[0].label, 'Douglas Adams');
}
console.log('   OK: Full 1056-entry lexicon catalog & expanded sources tests passed.');

// High-traffic scaling, 3-layer cache, Practice CDN lexicons, 665 hints & PWA checks
{
  const workerScaling = await import('./worker/index.js');

  // 1. canonicalizeWikimediaUrl sorts query params deterministically
  const u1 = workerScaling.canonicalizeWikimediaUrl('https://hu.wikipedia.org/w/api.php?titles=Alma&action=query&format=json');
  const u2 = workerScaling.canonicalizeWikimediaUrl('https://hu.wikipedia.org/w/api.php?format=json&titles=Alma&action=query');
  assert.equal(u1, u2, 'canonicalizeWikimediaUrl must normalize query parameter ordering');

  // 2. /api/wiki-proxy returns 7-day Cache-Control and serves HIT on reordered params
  const mockEdgeStore = new Map();
  const mockEdgeCache = {
    async match(req) {
      const hit = mockEdgeStore.get(typeof req === 'string' ? req : req.url);
      return hit ? hit.clone() : null;
    },
    async put(req, resp) {
      mockEdgeStore.set(typeof req === 'string' ? req : req.url, resp.clone());
    }
  };
  let upstreamCalls = 0;
  const mockWikiProxyFetch = async () => {
    upstreamCalls += 1;
    return new Response(JSON.stringify({ ok: true, batchcomplete: '' }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  };
  const pendingWait = [];
  const mockCtx = { waitUntil(p) { pendingWait.push(p); } };
  const wp1 = await workerScaling.handleRequest(
    new Request('https://meddig-teso.test/api/wiki-proxy?url=' + encodeURIComponent('https://hu.wikipedia.org/w/api.php?titles=Alma&action=query&format=json')),
    {},
    mockCtx,
    { fetch: mockWikiProxyFetch, cache: mockEdgeCache }
  );
  await Promise.all(pendingWait);
  assert.equal(wp1.status, 200);
  assert.equal(wp1.headers.get('X-Wiki-Cache'), 'MISS');
  assert.ok(String(wp1.headers.get('Cache-Control')).includes('max-age=604800'), '/api/wiki-proxy must cache 7 days');
  const wp2 = await workerScaling.handleRequest(
    new Request('https://meddig-teso.test/api/wiki-proxy?url=' + encodeURIComponent('https://hu.wikipedia.org/w/api.php?format=json&titles=Alma&action=query')),
    {},
    mockCtx,
    { fetch: mockWikiProxyFetch, cache: mockEdgeCache }
  );
  assert.equal(wp2.headers.get('X-Wiki-Cache'), 'HIT', 'Reordered wiki-proxy URL must hit Edge Cache');
  assert.equal(upstreamCalls, 1, 'Upstream must be called only once');

  // 3. /api/validate checks Edge Cache BEFORE D1, and D1 hit backfills Edge Cache
  const valEdgeStore = new Map();
  const valEdgeCache = {
    async match(req) {
      const hit = valEdgeStore.get(typeof req === 'string' ? req : req.url);
      return hit ? hit.clone() : null;
    },
    async put(req, resp) {
      valEdgeStore.set(typeof req === 'string' ? req : req.url, resp.clone());
    }
  };
  const day56 = JSON.parse(fs.readFileSync(path.join(__dirname, 'days', '56.json'), 'utf8'));
  const valCatId = day56.categories[0].id;
  workerScaling.clearDayLookupCache();
  let d1SelectCount = 0;
  const valEnv = {
    ASSETS: {
      async fetch() {
        return new Response(JSON.stringify(day56), { status: 200, headers: { 'Content-Type': 'application/json' } });
      }
    },
    DB: {
      prepare() {
        return {
          bind() {
            return {
              async all() {
                d1SelectCount += 1;
                return {
                  results: [{
                    valid: 1,
                    canonical_key: 'norm:tesztvalasz',
                    canonical_label: 'Tesztválasz',
                    tier: 5,
                    reason: '',
                    provider: 'gemini'
                  }]
                };
              }
            };
          }
        };
      }
    }
  };
  const valWait = [];
  const valCtx = { waitUntil(p) { valWait.push(p); } };
  const makeValReq = () => new Request('https://meddig-teso.test/api/validate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ dayNum: 56, categoryId: valCatId, answer: 'tesztvalasz' })
  });
  const vr1 = await workerScaling.handleRequest(makeValReq(), valEnv, valCtx, { cache: valEdgeCache });
  await Promise.all(valWait);
  assert.equal(vr1.status, 200);
  assert.equal(vr1.headers.get('X-Validate-Cache'), 'D1-HIT', 'First call hits D1');
  assert.equal(d1SelectCount, 1);
  const vr2 = await workerScaling.handleRequest(makeValReq(), valEnv, valCtx, { cache: valEdgeCache });
  assert.equal(vr2.status, 200);
  assert.equal(vr2.headers.get('X-Validate-Cache'), 'EDGE-HIT', 'Second call must hit backfilled Edge Cache before D1');
  assert.equal(d1SelectCount, 1, 'Edge Cache hit must perform 0 D1 reads');
  workerScaling.clearDayLookupCache();

  // 4. engine.js Practice CDN lexicon helpers
  engine.registerPracticeLexiconManifest({ schemaVersion: 1, bucketCount: 32, catToBucket: { __prac_test__: 'bucket-00.abcd1234.json' } });
  engine.registerPracticeLexiconBucket('bucket-00.abcd1234.json', {
    schemaVersion: 1,
    bucket: 0,
    categories: {
      __prac_test__: {
        entries: { kossuthlajos: ['Kossuth Lajos', 3] },
        redirects: { lajoskossuth: 'kossuthlajos' }
      }
    }
  });
  assert.equal(engine.hasPracticeLexiconLoaded('__prac_test__'), true);
  const pHit = engine.lookupPracticeLexicon({ id: '__prac_test__', closedSet: false }, 'lajoskossuth');
  assert.ok(pHit && pHit.ok && pHit.canonical === 'Kossuth Lajos' && pHit.tier === 3, 'Practice lexicon redirect lookup must succeed');

  // 5. All 665 static categories have HU hints in wiki-api.js
  const wikiFull = createSandbox().MeddigWiki;
  const srcWiki = fs.readFileSync(path.join(__dirname, 'wiki-api.js'), 'utf8');
  let staticTotal = 0;
  let staticHintCovered = 0;
  for (const f of ['data-magyarorszag.js', 'data-altalanos.js', 'data-jatekos.js', 'data-kviz.js']) {
    const sb = createSandbox();
    vm.runInContext(fs.readFileSync(path.join(__dirname, f), 'utf8'), sb, { filename: f });
    for (const val of Object.values(sb)) {
      if (Array.isArray(val) && val[0] && val[0].tiers) {
        for (const c of val) {
          staticTotal += 1;
          if ((wikiFull.WIKI_CATEGORY_HINTS[c.id] && wikiFull.WIKI_CATEGORY_HINTS[c.id].length > 0) || srcWiki.includes(`"${c.id}": [`)) {
            staticHintCovered += 1;
          }
        }
      }
    }
  }
  assert.equal(staticHintCovered, staticTotal, `All ${staticTotal} static categories must have wiki-api.js hints (found ${staticHintCovered})`);

  // 6. PWA manifest, PNG icons, OG card, _headers, and built dist/sw.js
  const manifest = JSON.parse(fs.readFileSync(path.join(__dirname, 'manifest.webmanifest'), 'utf8'));
  assert.equal(manifest.name, 'Meddig, tesó?', 'manifest.webmanifest must be clean UTF-8');
  assert.ok(manifest.icons.some(i => i.src === '/icon-192.png' && i.sizes === '192x192'));
  assert.ok(manifest.icons.some(i => i.src === '/icon-512.png' && i.sizes === '512x512'));
  assert.ok(manifest.icons.some(i => i.src === '/icon-maskable-512.png' && i.purpose === 'maskable'));
  for (const f of ['icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'og-card.png']) {
    assert.ok(fs.existsSync(path.join(__dirname, 'public', f)), `public/${f} must exist`);
  }
  const headersRaw = fs.readFileSync(path.join(__dirname, 'public', '_headers'), 'utf8');
  assert.ok(headersRaw.includes('/sw.js') && headersRaw.includes('/lexicons/*'), '_headers must configure /sw.js and /lexicons/*');
  const { buildCloudflareDist: buildCfPwa } = await import('./scripts/build-cf.mjs');
  const distPwa = buildCfPwa();
  assert.ok(fs.existsSync(path.join(distPwa.distDir, 'sw.js')), 'dist/sw.js must be generated');
  assert.ok(fs.existsSync(path.join(distPwa.distDir, 'og-card.png')), 'dist/og-card.png must be copied');
  const distHtml = fs.readFileSync(path.join(distPwa.distDir, 'index.html'), 'utf8');
  assert.ok(distHtml.includes('og:image') && distHtml.includes('og-card.png'), 'dist/index.html must include og:image meta');
  const distLexManifestPath = path.join(distPwa.distDir, 'lexicons', 'manifest.json');
  assert.ok(fs.existsSync(distLexManifestPath), 'dist/lexicons/manifest.json must exist');
  const distLexManifest = JSON.parse(fs.readFileSync(distLexManifestPath, 'utf8'));
  assert.ok(distLexManifest.categoryCount >= 200, `Practice lexicons must cover >= 200 categories (got ${distLexManifest.categoryCount})`);
  assert.ok(distLexManifest.totalEntries >= 15000, `Practice lexicons must contain >= 15000 entries (got ${distLexManifest.totalEntries})`);

  // 7. Share Progress Card button & PNG generator
  const appJsShareSrc = fs.readFileSync(path.join(__dirname, 'app.js'), 'utf8');
  assert.ok(appJsShareSrc.includes('id="btn-share-card"'), 'app.js must render #btn-share-card on summary screen');
  assert.ok(appJsShareSrc.includes('function renderProgressShareCardCanvas('), 'app.js must define renderProgressShareCardCanvas');
  assert.ok(appJsShareSrc.includes('async function shareProgressCard('), 'app.js must define shareProgressCard');
  assert.equal(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(appJsShareSrc.slice(appJsShareSrc.indexOf('function renderProgressShareCardCanvas('))), false, 'Share card code must contain zero emojis');
  const distAppBundle = fs.readFileSync(path.join(distPwa.distDir, distPwa.assetMap['app.js']), 'utf8');
  assert.ok(distAppBundle.includes('btn-share-card'), 'dist app bundle must include btn-share-card');
}
console.log('   OK: Scaling, 3-layer cache, Practice lexicons, 665 hints & PWA checks passed.');
console.log('\nALL VERIFY.MJS CHECKS PASSED!');
