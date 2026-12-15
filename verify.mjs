import assert from 'node:assert/strict';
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
  'data-extra.js'
];

const CORE_FILES = [
  ...DATA_FILES,
  'icons.js',
  'map-svg.js',
  'map-3d.js',
  'audio.js',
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
// 1. Category & Data Integrity Tests (80 categories: 20 per group)
// ---------------------------------------------------------------------------
console.log('1. Checking 80 categories, TIERS[7], & data integrity...');

assert.equal(engine.TIERS[7].name, 'Orbán magángépe', 'TIERS[7].name must be Orbán magángépe');
assert.equal(engine.TIERS[7].km, 220, 'TIERS[7].km must be 220');
assert.equal(engine.TIERS[7].icon, '7', 'TIERS[7].icon must be 7');

assert.equal(categories.length, 80, `Expected 80 categories, got ${categories.length}`);

const expectedGroups = {
  magyarorszag: 20,
  altalanos: 20,
  jatekos: 20,
  kviz: 20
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
  assert.equal(typeof cat.person, 'boolean', `person flag must be boolean on ${cat.id}`);
  assert.ok(cat.tiers && typeof cat.tiers === 'object', `Missing tiers on ${cat.id}`);

  const normToTier = new Map();
  for (let tier = 1; tier <= 7; tier++) {
    const raw = cat.tiers[tier];
    assert.equal(typeof raw, 'string', `Tier ${tier} must be a string in ${cat.id}`);
    const items = raw.split('|').map(s => s.trim()).filter(Boolean);
    assert.ok(items.length > 0, `Tier ${tier} in ${cat.id} must have non-empty items`);

    for (const item of items) {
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
}

for (const [grp, expected] of Object.entries(expectedGroups)) {
  assert.equal(groupCounts[grp], expected, `Group ${grp} expected ${expected} categories, got ${groupCounts[grp]}`);
}
console.log('   OK: 80 categories (20 per group), TIERS[7] = Orbán magángépe, unique IDs, all 7 tiers populated, 0 duplicates.');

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

// 2b. Fuzzy typo auto-accept
{
  const catVaros = byId.get('hu_varos');
  const res = engine.evaluateAnswer(catVaros, 'Budapset', []);
  assert.equal(res.ok, true);
  assert.equal(res.canonical, 'Budapest');
  assert.equal(res.tier, 1);
  assert.equal(res.matchType, 'fuzzy');
}

// 2c. Person surname & swapped order (including new hu_szinesz category)
{
  const catIro = byId.get('hu_iro');
  const rPetofi = engine.evaluateAnswer(catIro, 'Petőfi', []);
  assert.equal(rPetofi.ok, true);
  assert.equal(rPetofi.canonical, 'Petőfi Sándor');

  const rPetofiSwapped = engine.evaluateAnswer(catIro, 'Sándor Petőfi', []);
  assert.equal(rPetofiSwapped.ok, true);
  assert.equal(rPetofiSwapped.canonical, 'Petőfi Sándor');

  const rKolcsey = engine.evaluateAnswer(catIro, 'Kölcsey', []);
  assert.equal(rKolcsey.ok, true);
  assert.equal(rKolcsey.canonical, 'Kölcsey Ferenc');

  const catZeneszerzo = byId.get('kviz_zeneszerzo');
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

  const catNobel = byId.get('kviz_nobel');
  const rKariko = engine.evaluateAnswer(catNobel, 'Karikó', []);
  assert.equal(rKariko.ok, true);
  assert.equal(rKariko.canonical, 'Karikó Katalin');

  const catFilozofus = byId.get('kviz_filozofus');
  const rKornai = engine.evaluateAnswer(catFilozofus, 'Kornai', []);
  assert.equal(rKornai.ok, true);
  assert.equal(rKornai.canonical, 'Kornai János');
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

  const gibberishInputs = ['bdol', 'sgags', 'qwert', 'asdf', 'zxcv', 'blabla', 'kjsdf', 'fghj', 'poiu', 'xyz', 'aaaa'];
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

// 2h. Daily puzzle rotation, basic category cap (<=1/day), & harder constrained rounds satisfiability
{
  for (let day = 1; day <= 30; day++) {
    const puzzle = engine.getDailyPuzzle(day);
    assert.equal(puzzle.dayNum, day);
    assert.equal(puzzle.categories.length, 8, `Day ${day} should have 8 categories`);
    assert.equal(puzzle.gems.length, 8, `Day ${day} should have 8 gems`);

    const dayGroupCounts = { magyarorszag: 0, altalanos: 0, jatekos: 0, kviz: 0 };
    const dayIds = new Set();
    let hardCount = 0;
    let basicCount = 0;

    for (let i = 0; i < puzzle.categories.length; i++) {
      const c = puzzle.categories[i];
      dayGroupCounts[c.group] += 1;
      if (c.basic) basicCount += 1;
      assert.ok(!dayIds.has(c.id), `Duplicate category ${c.id} within day ${day}`);
      dayIds.add(c.id);
      assert.ok(puzzle.gems[i] && puzzle.gems[i].answer, `Missing gem for ${c.id} on day ${day}`);

      if (c.hard || c.constraint) {
        hardCount += 1;
        assert.ok(c.constraint && c.constraint.type && c.constraint.label, `Invalid constraint on ${c.id} day ${day}`);
        assert.equal(
          engine.checkConstraint(puzzle.gems[i].answer, c.constraint).ok,
          true,
          `Gem "${puzzle.gems[i].answer}" violates constraint on ${c.id} day ${day}`
        );
        const idx = engine.buildCategoryIndex(c);
        const validCount = idx.allItems.filter(it => engine.checkConstraint(it.canonical, c.constraint).ok).length;
        assert.ok(validCount >= 5, `Constrained ${c.id} on day ${day} only has ${validCount} valid items`);
      }
    }

    assert.ok(basicCount <= 1, `Day ${day} expected at most 1 basic category, got ${basicCount}`);
    assert.equal(hardCount, 3, `Day ${day} expected 3 constrained rounds, got ${hardCount}`);
    for (const grp of Object.keys(dayGroupCounts)) {
      assert.equal(dayGroupCounts[grp], 2, `Day ${day} group ${grp} expected 2 categories`);
    }
  }
}

// 2i. Practice puzzle normal vs hard
{
  const normalPractice = engine.getPracticePuzzle('normal');
  assert.equal(normalPractice.difficulty, 'normal');
  assert.equal(normalPractice.categories.length, 8);
  assert.equal(normalPractice.categories.filter(c => c.hard && c.constraint).length, 2);

  const hardPractice = engine.getPracticePuzzle('hard');
  assert.equal(hardPractice.difficulty, 'hard');
  assert.equal(hardPractice.categories.length, 8);
  const hardConstrained = hardPractice.categories.filter(c => c.hard && c.constraint);
  assert.equal(hardConstrained.length, 5);
  for (let i = 0; i < hardPractice.categories.length; i++) {
    const c = hardPractice.categories[i];
    const gem = hardPractice.gems[i];
    assert.ok(gem && gem.answer, `Missing gem in hard practice for ${c.id}`);
    if (c.constraint) {
      assert.equal(
        engine.checkConstraint(gem.answer, c.constraint).ok,
        true,
        `Practice hard gem "${gem.answer}" violates constraint on ${c.id}`
      );
    }
  }
}

// 2j. External daily-questions.json v3 integration (pools + dynamic Wikipedia topics)
{
  const dailyJsonPath = path.join(__dirname, 'daily-questions.json');
  if (fs.existsSync(dailyJsonPath)) {
    const dailyJson = JSON.parse(fs.readFileSync(dailyJsonPath, 'utf8'));
    assert.equal(dailyJson.version, 3, 'daily-questions.json must be version 3');
    assert.ok(dailyJson.wikiPools && Object.keys(dailyJson.wikiPools).length >= 30, 'daily-questions.json must have >= 30 wikiPools');
    assert.ok(Array.isArray(dailyJson.dynamicTopics) && dailyJson.dynamicTopics.length >= 16, 'daily-questions.json must have >= 16 dynamicTopics');
    assert.ok(dailyJson.days && Object.keys(dailyJson.days).length >= 14, 'daily-questions.json must have >= 14 scheduled days');

    engine.registerExternalDailyData(dailyJson);
    assert.equal(engine.getExternalDailyData(), dailyJson);
    const sampleDay = Number(Object.keys(dailyJson.days)[0]);
    const extPuzzle = engine.getDailyPuzzle(sampleDay);
    assert.ok(extPuzzle.featuredNote && extPuzzle.featuredNote.length > 0, 'External daily puzzle should surface featuredNote');
    const topicCount = extPuzzle.categories.filter(c => c.isWikiTopic).length;
    assert.ok(topicCount >= 2 && topicCount <= 3, `Daily puzzle expected 2-3 dynamic Wikipedia topics, got ${topicCount}`);
    assert.ok(extPuzzle.categories.filter(c => c.basic).length <= 1, 'Daily puzzle must cap basic categories at <= 1');

    const pNorm = engine.getPracticePuzzle('normal');
    const pHard = engine.getPracticePuzzle('hard');
    const normTopics = pNorm.categories.filter(c => c.isWikiTopic).length;
    const hardTopics = pHard.categories.filter(c => c.isWikiTopic).length;
    assert.ok(normTopics >= 1 && normTopics <= 2, `Normal practice expected 1-2 Wikipedia topics, got ${normTopics}`);
    assert.ok(hardTopics >= 1 && hardTopics <= 2, `Hard practice expected 1-2 Wikipedia topics, got ${hardTopics}`);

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
assert.ok(alpokStatus.milestoneQuip.includes('magángép'), 'Alpok milestone quip should reference Orbán magángépe');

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
// 4. MeddigWiki Tests (80-category hints, HU + EN fallback, wrong_category)
// ---------------------------------------------------------------------------
console.log('4. Running MeddigWiki tests...');

assert.ok(wiki.WIKI_CATEGORY_HINTS && typeof wiki.WIKI_CATEGORY_HINTS === 'object');
const hintKeys = Object.keys(wiki.WIKI_CATEGORY_HINTS);
assert.equal(hintKeys.length, 80, `Expected 80 WIKI_CATEGORY_HINTS entries, got ${hintKeys.length}`);

for (const cat of categories) {
  const hints = wiki.WIKI_CATEGORY_HINTS[cat.id];
  assert.ok(Array.isArray(hints) && hints.length >= 4, `Missing or too few WIKI_CATEGORY_HINTS for ${cat.id}`);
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

  const enHit = await mockSandbox.MeddigWiki.lookupAnswer(byId.get('jat_oscar_film'), 'Moonlight');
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

  const offlineSandbox = createSandbox({
    fetch: async () => {
      throw new Error('Network offline');
    }
  });
  const offRes = await offlineSandbox.MeddigWiki.lookupAnswer(catVaros, 'Abádszalók');
  assert.equal(offRes.ok, false);
  assert.equal(offRes.reason, 'offline');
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

// Zero emojis across project files (plus legacy-reference regression guard)
{
  const repoFilesToCheck = [
    'README.md',
    'index.html',
    'styles.css',
    'icons.js',
    'app.js',
    'engine.js',
    'map-svg.js',
    'map-3d.js',
    'manifest.webmanifest',
    'scripts/generate-daily.mjs',
    'daily-questions.json'
  ];
  const anyEmojiRe = /\p{Extended_Pictographic}|\u200d|\ufe0f/u;
  const legacyRefRe = new RegExp('do' + 'kle', 'i');
  for (const rel of repoFilesToCheck) {
    const content = fs.readFileSync(path.join(__dirname, rel), 'utf8');
    assert.equal(legacyRefRe.test(content), false, `${rel} must not contain external game clone references`);
    assert.equal(anyEmojiRe.test(content), false, `${rel} must not contain emoji characters`);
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
console.log('\nALL VERIFY.MJS CHECKS PASSED!');
