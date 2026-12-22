import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const ROOT_DIR = path.resolve(__dirname, '..');
export const DAYS_DIR = path.join(ROOT_DIR, 'days');
export const INDEX_FILE = path.join(DAYS_DIR, 'index.json');
export const DAILY_QUESTIONS_FILE = path.join(ROOT_DIR, 'daily-questions.json');
export const SCHEMA_VERSION = 1;
export const HORIZON_FUTURE_DAYS = 14;
const EPOCH_UTC = Date.UTC(2026, 10, 1); // 2026-11-01 (Nap #1)
const BUDAPEST_TZ = 'Europe/Budapest';

export function getBudapestDateParts(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: BUDAPEST_TZ,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).formatToParts(date);
  const map = Object.fromEntries(parts.map(p => [p.type, p.value]));
  return {
    year: Number(map.year),
    month: Number(map.month),
    day: Number(map.day)
  };
}

export function getCurrentBudapestDayNum(date = new Date()) {
  const { year, month, day } = getBudapestDateParts(date);
  const midnightUtc = Date.UTC(year, month - 1, day);
  return Math.max(1, Math.floor((midnightUtc - EPOCH_UTC) / 86400000) + 1);
}

export function getImmutableCutoffDay(date = new Date()) {
  return getCurrentBudapestDayNum(date) + 1;
}

const DATA_FILES = [
  'data-magyarorszag.js',
  'data-magyarorszag-2.js',
  'data-altalanos.js',
  'data-altalanos-2.js',
  'data-jatekos.js',
  'data-jatekos-2.js',
  'data-kviz.js',
  'data-kviz-2.js',
  'data-extra.js',
  'data-listak.js',
  'data-krillion-altalanos.js',
  'data-krillion-jatekos.js',
  'data-krillion-kviz.js',
  'data-krillion-magyar.js',
  'data-krillion-altalanos-2.js',
  'data-krillion-jatekos-2.js',
  'data-krillion-kviz-2.js',
  'data-krillion-magyar-2.js',
  'data-krillion-altalanos-3.js',
  'data-krillion-altalanos-4.js',
  'data-krillion-altalanos-5.js',
  'data-krillion-jatekos-3.js',
  'data-krillion-jatekos-4.js',
  'data-krillion-jatekos-5.js',
  'data-krillion-kviz-3.js',
  'data-krillion-kviz-4.js',
  'data-krillion-kviz-5.js',
  'data-krillion-magyar-3.js',
  'data-krillion-magyar-4.js',
  'data-krillion-magyar-5.js',
  'data-boost.js'
];

export function loadEngineInSandbox(extraCategories = null) {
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
    localStorage: localStorageMock
  };
  sandbox.globalThis = sandbox;
  sandbox.window = sandbox;
  vm.createContext(sandbox);

  for (const file of DATA_FILES) {
    const fullPath = path.join(ROOT_DIR, file);
    vm.runInContext(fs.readFileSync(fullPath, 'utf8'), sandbox, { filename: fullPath });
  }

  if (Array.isArray(extraCategories) && extraCategories.length > 0 && Array.isArray(sandbox.MEDDIG_CATEGORIES)) {
    for (const extra of extraCategories) {
      sandbox.MEDDIG_CATEGORIES.push(extra);
    }
  }

  const sharedPath = path.join(ROOT_DIR, 'rarity-shared.js');
  vm.runInContext(fs.readFileSync(sharedPath, 'utf8'), sandbox, { filename: sharedPath });

  const enginePath = path.join(ROOT_DIR, 'engine.js');
  vm.runInContext(fs.readFileSync(enginePath, 'utf8'), sandbox, { filename: enginePath });

  return {
    sandbox,
    engine: sandbox.MeddigEngine,
    categories: sandbox.MEDDIG_CATEGORIES
  };
}

export function getBudapestIsoDateFromDayNumber(dayNum) {
  const d = Math.max(1, Math.floor(Number(dayNum) || 1));
  const ms = EPOCH_UTC + (d - 1) * 86400000;
  const dt = new Date(ms);
  const y = dt.getUTCFullYear();
  const m = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const day = String(dt.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function computeContentHash(payloadWithoutHash) {
  const raw = JSON.stringify(payloadWithoutHash);
  return 'sha256:' + crypto.createHash('sha256').update(raw, 'utf8').digest('hex');
}

function sortPlainObject(obj) {
  const out = {};
  if (!obj || typeof obj !== 'object') return out;
  for (const key of Object.keys(obj).sort()) {
    out[key] = obj[key];
  }
  return out;
}

export function buildCanonicalKeysMap(engine, cat) {
  const idx = engine.buildCategoryIndex(cat);
  const map = new Map();

  for (const item of idx.allItems) {
    if (!engine.checkConstraint(item.canonical, cat.constraint).ok) continue;
    const key = engine.getCanonicalKey(cat.id, item.canonical, null);
    if (!map.has(key)) {
      map.set(key, item.tier);
    }
  }

  for (const alias of idx.aliasEntries) {
    if (!engine.checkConstraint(alias.canonical, cat.constraint).ok) continue;
    const key = engine.getCanonicalKey(cat.id, alias.canonical, null);
    if (!map.has(key)) {
      map.set(key, alias.tier);
    }
  }

  const out = {};
  for (const key of [...map.keys()].sort()) {
    out[key] = map.get(key);
  }
  return out;
}

export function serializeCategoryForDayFile(engine, cat) {
  const tiers = {};
  for (let t = 1; t <= 7; t++) {
    const val = cat.tiers && (cat.tiers[String(t)] !== undefined ? cat.tiers[String(t)] : cat.tiers[t]);
    tiers[String(t)] = typeof val === 'string' ? val : '';
  }

  const serialized = {
    id: cat.id,
    group: cat.group,
    topicTag: cat.topicTag || null,
    prompt: cat.prompt,
    hint: cat.hint || '',
    person: Boolean(cat.person),
    basic: Boolean(cat.basic),
    harder: Boolean(cat.harder),
    hard: Boolean(cat.hard && cat.constraint),
    isWikiTopic: Boolean(cat.isWikiTopic),
    constraint: cat.constraint ? { ...cat.constraint } : null
  };

  if (cat.closedSet) {
    serialized.closedSet = true;
  }
  if (cat.externalNote) {
    serialized.externalNote = String(cat.externalNote);
  }
  if (Array.isArray(cat.wikiHints)) {
    serialized.wikiHints = cat.wikiHints.slice();
  }
  if (Array.isArray(cat.enWikiHints)) {
    serialized.enWikiHints = cat.enWikiHints.slice();
  }

  serialized.tiers = tiers;
  serialized.aliases = sortPlainObject(cat.aliases || {});
  serialized.canonicalKeys = buildCanonicalKeysMap(engine, cat);

  return serialized;
}

export function buildDayPayloadFromPuzzle(engine, puzzle) {
  const dayNum = Math.max(1, Math.floor(Number(puzzle.dayNum)));
  const payloadWithoutHash = {
    schemaVersion: SCHEMA_VERSION,
    dayNum,
    date: getBudapestIsoDateFromDayNumber(dayNum),
    dateLabel: puzzle.dateLabel,
    featuredNote: puzzle.featuredNote || null,
    categories: puzzle.categories.map(cat => serializeCategoryForDayFile(engine, cat)),
    gems: puzzle.gems.map(g => (g ? { prompt: g.prompt, answer: g.answer, tier: g.tier } : null))
  };
  const contentHash = computeContentHash(payloadWithoutHash);
  return {
    ...payloadWithoutHash,
    contentHash
  };
}

export function readExistingDays(daysDir = DAYS_DIR) {
  const existing = new Map();
  if (!fs.existsSync(daysDir)) return existing;
  const entries = fs.readdirSync(daysDir);
  for (const name of entries) {
    const m = name.match(/^(\d+)\.json$/);
    if (!m) continue;
    const dayNum = Number(m[1]);
    if (!Number.isInteger(dayNum) || dayNum < 1) continue;
    const fullPath = path.join(daysDir, name);
    const parsed = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
    existing.set(dayNum, parsed);
  }
  return existing;
}

export function buildIndexObject(existingDaysMap) {
  const dayNums = [...existingDaysMap.keys()].sort((a, b) => a - b);
  const days = dayNums.map((dayNum) => {
    const item = existingDaysMap.get(dayNum);
    return {
      dayNum,
      date: item.date,
      contentHash: item.contentHash
    };
  });
  return {
    schemaVersion: SCHEMA_VERSION,
    latestDayNum: dayNums.length > 0 ? dayNums[dayNums.length - 1] : 0,
    count: dayNums.length,
    days
  };
}

export function generateImmutableDays(options = {}) {
  const daysDir = options.daysDir || DAYS_DIR;
  const indexFile = path.join(daysDir, 'index.json');
  const { engine } = loadEngineInSandbox(options.extraCategories || null);

  let dailyData = options.dailyData;
  if (dailyData === undefined) {
    if (fs.existsSync(DAILY_QUESTIONS_FILE)) {
      dailyData = JSON.parse(fs.readFileSync(DAILY_QUESTIONS_FILE, 'utf8'));
    } else {
      dailyData = null;
    }
  }

  const today = options.today ? Math.max(1, Math.floor(options.today)) : getCurrentBudapestDayNum(options.now || new Date());
  const immutableCutoff = options.immutableCutoff !== undefined && options.immutableCutoff !== null
    ? Math.max(1, Math.floor(options.immutableCutoff))
    : (today + 1);
  const regenerateFuture = Boolean(options.regenerateFuture);

  fs.mkdirSync(daysDir, { recursive: true });
  const existingDays = readExistingDays(daysDir);

  const isBackfill = Boolean(options.backfill) || existingDays.size === 0;
  const startDay = isBackfill ? 1 : (options.startDay ? Math.max(1, Math.floor(options.startDay)) : today);
  const endDay = options.endDay ? Math.max(startDay, Math.floor(options.endDay)) : (today + HORIZON_FUTURE_DAYS);

  engine.registerExternalDailyData(dailyData);

  const createdDays = [];
  const regeneratedDays = [];
  const unchangedFutureDays = [];
  for (let d = startDay; d <= endDay; d++) {
    const hasExisting = existingDays.has(d);
    if (hasExisting && (!regenerateFuture || d <= immutableCutoff)) {
      continue;
    }

    // Seed anti-repeat history ONLY from existing day files strictly before day d
    const prevDays = [];
    for (const [dayKey, dayObj] of existingDays.entries()) {
      if (dayKey < d) prevDays.push(dayObj);
    }
    engine.seedDailyPlanHistory(prevDays, d - 1);

    const puzzle = engine.getDailyPuzzle(d);
    const dayPayload = buildDayPayloadFromPuzzle(engine, puzzle);
    const outPath = path.join(daysDir, `${d}.json`);

    if (hasExisting) {
      const prevObj = existingDays.get(d);
      if (prevObj && prevObj.contentHash === dayPayload.contentHash) {
        unchangedFutureDays.push(d);
        continue;
      }
      fs.writeFileSync(outPath, JSON.stringify(dayPayload) + '\n', { encoding: 'utf8' });
      existingDays.set(d, dayPayload);
      regeneratedDays.push(d);
    } else {
      fs.writeFileSync(outPath, JSON.stringify(dayPayload) + '\n', { flag: 'wx', encoding: 'utf8' });
      existingDays.set(d, dayPayload);
      createdDays.push(d);
    }
  }

  const indexObj = buildIndexObject(existingDays);
  if (createdDays.length > 0 || regeneratedDays.length > 0 || !fs.existsSync(indexFile)) {
    fs.writeFileSync(indexFile, JSON.stringify(indexObj, null, 2) + '\n', 'utf8');
  }

  return {
    daysDir,
    indexFile,
    today,
    immutableCutoff,
    startDay,
    endDay,
    createdDays,
    regeneratedDays,
    unchangedFutureDays,
    totalDays: existingDays.size,
    latestDayNum: indexObj.latestDayNum
  };
}

export function validateImmutabilityDiff({ diffLines, baseIndex, currentIndex, maxImmutableDay }) {
  const dayFileRe = /^days\/(\d+)\.json$/;
  const cutoff = (typeof maxImmutableDay === 'number' && Number.isFinite(maxImmutableDay))
    ? Math.floor(maxImmutableDay)
    : getImmutableCutoffDay();
  const lines = Array.isArray(diffLines) ? diffLines : [];

  for (const rawLine of lines) {
    const line = String(rawLine || '').trim();
    if (!line) continue;
    const parts = line.split('\t');
    const status = (parts[0] || '').trim();
    const paths = parts.slice(1).map(p => p.replace(/\\/g, '/').trim()).filter(Boolean);
    for (const p of paths) {
      const m = p.match(dayFileRe);
      if (!m) continue;
      const dayNum = Number(m[1]);
      if (status === 'D') {
        throw new Error(`Immutable daily file violation (deleted day #${dayNum}, status=${status}): ${paths.join(' -> ')}`);
      }
      if (dayNum <= cutoff && status !== 'A') {
        throw new Error(`Immutable daily file violation (day #${dayNum} <= cutoff #${cutoff}, status=${status}): ${paths.join(' -> ')}`);
      }
    }
  }

  if (baseIndex && Array.isArray(baseIndex.days)) {
    const currentByDay = new Map();
    if (currentIndex && Array.isArray(currentIndex.days)) {
      for (const entry of currentIndex.days) {
        currentByDay.set(Number(entry.dayNum), entry);
      }
    }
    for (const prev of baseIndex.days) {
      const d = Number(prev.dayNum);
      if (d > cutoff) continue;
      const cur = currentByDay.get(d);
      if (!cur) {
        throw new Error(`Immutable daily index violation: day #${d} (<= cutoff #${cutoff}) was removed from days/index.json`);
      }
      if (cur.date !== prev.date) {
        throw new Error(`Immutable daily index violation: day #${d} date changed (${prev.date} -> ${cur.date})`);
      }
      if (cur.contentHash !== prev.contentHash) {
        throw new Error(`Immutable daily index violation: day #${d} contentHash changed (${prev.contentHash} -> ${cur.contentHash})`);
      }
    }
  }

  return true;
}

function tryGit(repoDir, args) {
  try {
    return execFileSync('git', args, {
      cwd: repoDir,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe']
    });
  } catch (_) {
    return null;
  }
}

export function checkGitDaysImmutability({ repoDir = ROOT_DIR, baseRef = 'HEAD', headRef = null, maxImmutableDay = null, now = null } = {}) {
  const baseExists = tryGit(repoDir, ['rev-parse', '--verify', `${baseRef}^{commit}`]) !== null;
  if (!baseExists) {
    return { ok: true, skipped: true, reason: `Base ref not found: ${baseRef}` };
  }

  const cutoff = (typeof maxImmutableDay === 'number' && Number.isFinite(maxImmutableDay))
    ? Math.floor(maxImmutableDay)
    : getImmutableCutoffDay(now || new Date());

  const diffArgs = headRef
    ? ['diff', '--name-status', `${baseRef}..${headRef}`, '--', 'days']
    : ['diff', '--name-status', baseRef, '--', 'days'];
  const diffRaw = tryGit(repoDir, diffArgs);
  if (diffRaw === null) {
    throw new Error(`Failed to execute git ${diffArgs.join(' ')}`);
  }
  const diffLines = diffRaw.split(/\r?\n/).map(l => l.trim()).filter(Boolean);

  let baseIndex = null;
  const baseIndexRaw = tryGit(repoDir, ['show', `${baseRef}:days/index.json`]);
  if (baseIndexRaw) {
    baseIndex = JSON.parse(baseIndexRaw);
  }

  let currentIndex = null;
  if (headRef) {
    const headIndexRaw = tryGit(repoDir, ['show', `${headRef}:days/index.json`]);
    if (headIndexRaw) currentIndex = JSON.parse(headIndexRaw);
  } else {
    const diskIndex = path.join(repoDir, 'days', 'index.json');
    if (fs.existsSync(diskIndex)) {
      currentIndex = JSON.parse(fs.readFileSync(diskIndex, 'utf8'));
    }
  }

  validateImmutabilityDiff({ diffLines, baseIndex, currentIndex, maxImmutableDay: cutoff });
  return {
    ok: true,
    skipped: false,
    maxImmutableDay: cutoff,
    diffLineCount: diffLines.length,
    baseDayCount: baseIndex && Array.isArray(baseIndex.days) ? baseIndex.days.length : 0
  };
}

function parseCliArgs(argv) {
  const opts = {
    backfill: false,
    regenerateFuture: false,
    checkImmutability: false,
    baseRef: 'HEAD',
    headRef: null
  };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--backfill') {
      opts.backfill = true;
    } else if (arg === '--regenerate-future') {
      opts.regenerateFuture = true;
    } else if (arg === '--check-immutability') {
      opts.checkImmutability = true;
    } else if (arg === '--base') {
      opts.baseRef = argv[++i] || 'HEAD';
    } else if (arg.startsWith('--base=')) {
      opts.baseRef = arg.slice('--base='.length) || 'HEAD';
    } else if (arg === '--head') {
      opts.headRef = argv[++i] || null;
    } else if (arg.startsWith('--head=')) {
      opts.headRef = arg.slice('--head='.length) || null;
    } else if (arg === '--help' || arg === '-h') {
      console.log('Usage: node scripts/generate-days.mjs [--backfill] [--regenerate-future] [--check-immutability [--base <ref>] [--head <ref>]]');
      process.exit(0);
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }
  return opts;
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const opts = parseCliArgs(process.argv.slice(2));
  if (opts.checkImmutability) {
    const res = checkGitDaysImmutability({
      repoDir: ROOT_DIR,
      baseRef: opts.baseRef,
      headRef: opts.headRef
    });
    if (res.skipped) {
      console.log(`[generate-days] Immutability check skipped: ${res.reason}`);
    } else {
      console.log(
        `[generate-days] Immutability OK (cutoff #${res.maxImmutableDay}, ${res.baseDayCount} base days checked, ${res.diffLineCount} diff entries).`
      );
    }
  } else {
    const res = generateImmutableDays({ backfill: opts.backfill, regenerateFuture: opts.regenerateFuture });
    console.log(
      `[generate-days] Kész: ${res.daysDir}\n` +
      `  Tartomány: #${res.startDay}..#${res.endDay} (ma: #${res.today}, változatlan határ: <= #${res.immutableCutoff})\n` +
      `  Új napi fájlok: ${res.createdDays.length}${res.createdDays.length > 0 ? ' (#' + res.createdDays[0] + '..#' + res.createdDays[res.createdDays.length - 1] + ')' : ''}\n` +
      (opts.regenerateFuture
        ? `  Újragenerált jövőbeli napok: ${res.regeneratedDays.length}${res.regeneratedDays.length > 0 ? ' (#' + res.regeneratedDays.join(', #') + ')' : ''}\n` +
          `  Változatlan jövőbeli napok: ${res.unchangedFutureDays.length}\n`
        : '') +
      `  Összes elérhető nap: ${res.totalDays} (utolsó: #${res.latestDayNum})`
    );
  }
}
