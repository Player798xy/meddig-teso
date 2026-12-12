import dns from 'node:dns';
import fs from 'node:fs';
import net from 'node:net';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

dns.setDefaultResultOrder('ipv4first');
if (typeof net.setDefaultAutoSelectFamilyAttemptTimeout === 'function') {
  net.setDefaultAutoSelectFamilyAttemptTimeout(500);
}

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const OUT_FILE = path.join(ROOT_DIR, 'daily-questions.json');

const USER_AGENT = 'MeddigTesoBot/1.0 (https://github.com/meddig-teso)';
const WIKI_API = 'https://hu.wikipedia.org/w/api.php';
const EPOCH_UTC = Date.UTC(2026, 10, 1); // 2026-11-01 (Nap #1)
const SCHEDULE_DAYS = 14;
const REQUEST_TIMEOUT_MS = 6000;

const POOL_SPECS = [
  {
    id: 'hu_varos',
    label: 'Magyar városok',
    sources: [
      { category: 'Kategória:Magyarország városai', cmtype: 'page', limit: 120 }
    ],
    excludeExact: ['Magyarország városai'],
    fallback: [
      'Abádszalók', 'Abony', 'Adony', 'Albertirsa', 'Bácsalmás', 'Balassagyarmat',
      'Balatonalmádi', 'Balatonboglár', 'Balatonföldvár', 'Balatonlelle', 'Békésszentandrás',
      'Berettyóújfalu', 'Biatorbágy', 'Bicske', 'Bonyhád', 'Csongrád', 'Csorna',
      'Dombóvár', 'Dorog', 'Dunaföldvár', 'Dunaharaszti', 'Dunavarsány', 'Edelény',
      'Encs', 'Enying', 'Fonyód', 'Füzesabony', 'Gárdony', 'Göd', 'Gyöngyös',
      'Hajdúböszörmény', 'Hajdúdorog', 'Hajdúhadház', 'Hajdúsámson', 'Harkány', 'Heves',
      'Isaszeg', 'Jánoshalma', 'Jászapáti', 'Jászárokszállás', 'Kaba', 'Kadarkút',
      'Kapuvár', 'Kerepes', 'Kiskunmajsa', 'Kisvárda', 'Komló', 'Kunszentmárton'
    ]
  },
  {
    id: 'hu_folyo_to',
    label: 'Magyar folyók és tavak',
    sources: [
      { category: 'Kategória:Magyarország folyóvizei', cmtype: 'page', limit: 80 },
      { category: 'Kategória:Magyarország tavai', cmtype: 'page', limit: 40 }
    ],
    excludeExact: ['Magyarország legbővizűbb folyóinak listája', 'Magyarország tavainak listája'],
    fallback: [
      'Alsó-Válicka', 'Által-ér', 'Batár-patak', 'Belső-tó', 'Berettyó', 'Bittva',
      'Bodrog', 'Bódva', 'Cuhai-Bakony-ér', 'Duna', 'Dráva', 'Eger-patak', 'Galga',
      'Hernád', 'Ipoly', 'Kapos', 'Kettős-Körös', 'Kraszna', 'Lajta', 'Marcal',
      'Maros', 'Mura', 'Rába', 'Rábca', 'Sajó', 'Sárvíz', 'Sebes-Körös', 'Sió',
      'Szamos', 'Szinva', 'Tarna', 'Tisza', 'Túr', 'Zagyva', 'Zala'
    ]
  },
  {
    id: 'hu_iro',
    label: 'Magyar költők és írók',
    sources: [
      { category: 'Kategória:Magyar költők', cmtype: 'page', limit: 120 }
    ],
    excludeExact: ['Magyar költők, írók listája'],
    fallback: [
      'Ady Endre', 'Arany János', 'Babits Mihály', 'Balassi Bálint', 'Berzsenyi Dániel',
      'Csokonai Vitéz Mihály', 'Dsida Jenő', 'József Attila', 'Juhász Gyula', 'Karinthy Frigyes',
      'Kassák Lajos', 'Kosztolányi Dezső', 'Kölcsey Ferenc', 'Nagy László', 'Nemes Nagy Ágnes',
      'Petőfi Sándor', 'Pilinszky János', 'Radnóti Miklós', 'Szabó Lőrinc', 'Tóth Árpád',
      'Vajda János', 'Vörösmarty Mihály', 'Weöres Sándor', 'Zrínyi Miklós'
    ]
  },
  {
    id: 'hu_szinesz',
    label: 'Magyar színészek',
    sources: [
      { category: 'Kategória:Magyar színészek', cmtype: 'page', limit: 120 }
    ],
    excludeExact: [],
    fallback: [
      'Agárdy Gábor', 'Alföldi Róbert', 'Bessenyei Ferenc', 'Bodrogi Gyula', 'Csányi Sándor',
      'Cserhalmi György', 'Darvas Iván', 'Gálvölgyi János', 'Garas Dezső', 'Haumann Péter',
      'Jávor Pál', 'Kabos Gyula', 'Kállai Ferenc', 'Kern András', 'Koltai Róbert',
      'Kulka János', 'Latinovits Zoltán', 'Márkus László', 'Mucsi Zoltán', 'Nagy Ervin',
      'Páger Antal', 'Reviczky Gábor', 'Rudolf Péter', 'Scherer Péter', 'Sinkovits Imre',
      'Stohl András', 'Sztankay István', 'Thuróczy Szabolcs', 'Tordy Géza'
    ]
  },
  {
    id: 'alt_eu_fovaros',
    label: 'Európai fővárosok',
    sources: [
      { category: 'Kategória:Európai fővárosok', cmtype: 'page', limit: 60 }
    ],
    excludeExact: [],
    fallback: [
      'Amszterdam', 'Andorra la Vella', 'Athén', 'Bécs', 'Belgrád', 'Berlin', 'Bern',
      'Budapest', 'Bukarest', 'Chişinău', 'Dublin', 'Helsinki', 'Kijev', 'Koppenhága',
      'Lisszabon', 'Ljubljana', 'London', 'Luxemburg', 'Madrid', 'Oslo', 'Párizs',
      'Podgorica', 'Prága', 'Reykjavík', 'Riga', 'Róma', 'Szarajevó', 'Stockholm',
      'Szófia', 'Tallinn', 'Tirana', 'Vaduz', 'Valletta', 'Varsó', 'Vilnius', 'Zágráb'
    ]
  },
  {
    id: 'kviz_kemia',
    label: 'Kémiai elemek',
    sources: [
      { category: 'Kategória:Fémes elemek', cmtype: 'page', limit: 30 },
      { category: 'Kategória:Nemfémek', cmtype: 'page', limit: 20 },
      { category: 'Kategória:Félfémek', cmtype: 'page', limit: 20 },
      { category: 'Kategória:Nemesgázok', cmtype: 'page', limit: 20 },
      { category: 'Kategória:Halogének', cmtype: 'page', limit: 20 }
    ],
    excludeExact: [
      'Fémes elemek', 'Fémek', 'Nemfémek', 'Félfémek', 'Nemesgázok', 'Halogének',
      'Fémes hidrogén', 'Másodfajú fémek', 'Nehézfém', 'Az s-mező fémei',
      'Interhalogének', 'Polihalogén-ionok', 'Nemesgázvegyületek', 'Kémiai elem'
    ],
    fallback: [
      'Alumínium', 'Antimon', 'Argon', 'Arzén', 'Asztácium', 'Bizmut', 'Bór', 'Bróm',
      'Fluor', 'Foszfor', 'Gallium', 'Germánium', 'Hélium', 'Hidrogén', 'Indium',
      'Jód', 'Kén', 'Klór', 'Kripton', 'Neon', 'Nitrogén', 'Ólom', 'Ón', 'Oxigén',
      'Polónium', 'Radon', 'Szén', 'Szilícium', 'Tallium', 'Tellúr', 'Tenesszium', 'Xenon'
    ]
  },
  {
    id: 'jat_nemzeti_park',
    label: 'Magyar nemzeti parkok és tájegységek',
    sources: [
      { category: 'Kategória:Magyar nemzeti parkok', cmtype: 'subcat', limit: 20 },
      { category: 'Kategória:Magyarország tájegységei', cmtype: 'page', limit: 50 }
    ],
    excludeExact: ['Magyar Nemzeti Parkok Hete'],
    fallback: [
      'Aggteleki Nemzeti Park', 'Balaton-felvidéki Nemzeti Park', 'Bükki Nemzeti Park',
      'Duna–Dráva Nemzeti Park', 'Duna–Ipoly Nemzeti Park', 'Fertő–Hanság Nemzeti Park',
      'Hortobágyi Nemzeti Park', 'Kiskunsági Nemzeti Park', 'Körös–Maros Nemzeti Park',
      'Őrségi Nemzeti Park', 'Bácska', 'Bodrogzug', 'Duna–Tisza köze', 'Kiskunság',
      'Matyóföld', 'Nagykunság', 'Szamoshát', 'Tiszahát', 'Tiszántúl', 'Viharsarok'
    ]
  },
  {
    id: 'kviz_csata',
    label: 'Történelmi csaták',
    sources: [
      { category: 'Kategória:Középkori csaták', cmtype: 'page', limit: 50 },
      { category: 'Kategória:Újkori csaták', cmtype: 'page', limit: 50 },
      { category: 'Kategória:Ókori csaták', cmtype: 'page', limit: 20 }
    ],
    excludeExact: ['Az ókor nagy csatái', 'Magh Ithe'],
    fallback: [
      'Ajn Dzsálút-i csata', 'Ankarai csata', 'Augsburgi csata', 'Austerlitzi csata',
      'Bolia menti csata', 'Borogyinói csata', 'Custozzai csata', 'Doberdói csata',
      'Eger ostroma', 'Isonzói csaták', 'Kenyérmezei csata', 'Königgrätzi csata',
      'Marathóni csata', 'Mohácsi csata', 'Muhi csata', 'Nándorfehérvári diadal',
      'Pákozdi csata', 'Pozsonyi csata', 'Rigómezei csata', 'Szigetvár ostroma',
      'Thermopülai csata', 'Waterlooi csata'
    ]
  },
  {
    id: 'hu_bor',
    label: 'Magyar borvidékek',
    sources: [
      { category: 'Kategória:Magyar borvidékek', cmtype: 'page', limit: 40 }
    ],
    excludeExact: ['Magyarország borrégióinak listája', 'Hegyközségek listája'],
    fallback: [
      'Badacsonyi borvidék', 'Balaton-felvidéki borvidék', 'Balatonboglári borvidék',
      'Balatonfüred–Csopaki borvidék', 'Bükki borvidék', 'Csongrádi borvidék',
      'Egri borvidék', 'Etyek–Budai borvidék', 'Hajós–Bajai borvidék',
      'Kunsági borvidék', 'Mátrai borvidék', 'Móri borvidék', 'Neszmélyi borvidék',
      'Pannonhalmi borvidék', 'Pécsi borvidék', 'Somlói borvidék', 'Soproni borvidék',
      'Szekszárdi borvidék', 'Tokaji borvidék', 'Villányi borvidék'
    ]
  },
  {
    id: 'hu_var_hegy',
    label: 'Magyar várak',
    sources: [
      { category: 'Kategória:Magyarország várai', cmtype: 'page', limit: 80 }
    ],
    excludeExact: [
      'Magyarországi várak listája',
      'Nemzeti Kastélyprogram és Nemzeti Várprogram'
    ],
    fallback: [
      'Boldogkő vára', 'Buda vára', 'Cseszneki vár', 'Diósgyőri vár', 'Drégely vára',
      'Egri vár', 'Esztergomi vár', 'Füzéri vár', 'Gyulai vár', 'Hollókői vár',
      'Kisnána vára', 'Kőszegi vár', 'Nagyvázsonyi vár', 'Nógrádi vár', 'Regéci vár',
      'Sárospataki vár', 'Sárvári vár', 'Siklósi vár', 'Simontornyai vár',
      'Siroki vár', 'Somlói vár', 'Sümegi vár', 'Szigetvári vár', 'Tata vára',
      'Visegrádi fellegvár'
    ]
  }
];

function normalizeKey(str) {
  return String(str || '')
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ');
}

function cleanWikiTitle(rawTitle, isSubcat, excludeSet) {
  if (!rawTitle || typeof rawTitle !== 'string') return null;
  let title = rawTitle.trim();
  if (isSubcat) {
    title = title.replace(/^Kategória:/i, '').trim();
  }
  if (!title) return null;

  // Skip meta / namespace / list / disambiguation articles
  if (/^(Kategória|Sablon|Portál|Wikipédia|Fájl|Vita|Speciális):/i.test(title)) {
    return null;
  }
  if (/(listája|egyértelműsítő lap|kategóriái|sablonjai|navigációs)/i.test(title)) {
    return null;
  }
  if (excludeSet.has(normalizeKey(title))) {
    return null;
  }

  // Remove parenthetical disambiguation e.g. "Aba (Magyarország)" -> "Aba"
  const stripped = title.replace(/\s*\([^)]+\)\s*$/, '').trim();
  if (!stripped || stripped.length < 2) return null;
  if (excludeSet.has(normalizeKey(stripped))) {
    return null;
  }

  // Skip overly descriptive sentence-like titles or numeric list titles
  if (/\d{4}\/\d{4}|\bM\.\s*E\.\s*számú\b/i.test(stripped)) {
    return null;
  }
  if (stripped.split(/\s+/).length > 5) {
    return null;
  }

  return stripped;
}

async function fetchCategoryMembers(category, cmtype, limit) {
  const ns = cmtype === 'subcat' ? '14' : '0';
  const params = new URLSearchParams({
    action: 'query',
    list: 'categorymembers',
    cmtitle: category,
    cmlimit: String(limit),
    cmnamespace: ns,
    cmtype,
    format: 'json'
  });
  const url = `${WIKI_API}?${params.toString()}`;
  const res = await fetch(url, {
    headers: {
      'User-Agent': USER_AGENT,
      Accept: 'application/json'
    },
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS)
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} for ${category}`);
  }
  const data = await res.json();
  return (data?.query?.categorymembers || []).map(item => item.title).filter(Boolean);
}

function getBudapestDateParts(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Budapest',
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

function getDayNumberBudapest(date = new Date()) {
  const { year, month, day } = getBudapestDateParts(date);
  const midnightUtc = Date.UTC(year, month - 1, day);
  return Math.max(1, Math.floor((midnightUtc - EPOCH_UTC) / 86400000) + 1);
}

function getDateMetaFromDayNumber(dayNum) {
  const ms = EPOCH_UTC + (Math.max(1, dayNum) - 1) * 86400000;
  const d = new Date(ms);
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  return {
    iso: `${y}-${m}-${day}`,
    hu: `${y}. ${m}. ${day}.`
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

function pickDeterministic(items, count, seedStr) {
  if (!Array.isArray(items) || items.length === 0) return [];
  const copy = items.slice();
  const rng = mulberry32(hashString(seedStr));
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, Math.min(count, copy.length));
}

async function buildPools() {
  const wikiPools = {};
  const poolMeta = {};
  let livePoolCount = 0;

  for (const spec of POOL_SPECS) {
    const excludeSet = new Set((spec.excludeExact || []).map(normalizeKey));
    const seen = new Set();
    const collected = [];
    let fetchedAnyLive = false;

    for (const src of spec.sources) {
      try {
        const rawTitles = await fetchCategoryMembers(src.category, src.cmtype, src.limit);
        for (const raw of rawTitles) {
          const clean = cleanWikiTitle(raw, src.cmtype === 'subcat', excludeSet);
          if (!clean) continue;
          const norm = normalizeKey(clean);
          if (seen.has(norm)) continue;
          seen.add(norm);
          collected.push(clean);
        }
        if (rawTitles.length > 0) fetchedAnyLive = true;
      } catch (err) {
        console.warn(`[generate-daily] Offline/hiba (${spec.id} / ${src.category}): ${err.message}`);
      }
    }

    let usedFallback = false;
    if (collected.length < 8) {
      usedFallback = true;
      for (const fb of spec.fallback) {
        const norm = normalizeKey(fb);
        if (!seen.has(norm)) {
          seen.add(norm);
          collected.push(fb);
        }
      }
    }

    if (fetchedAnyLive && !usedFallback) {
      livePoolCount += 1;
    }

    const finalPool = collected.slice(0, 80);
    wikiPools[spec.id] = finalPool;
    poolMeta[spec.id] = {
      label: spec.label,
      count: finalPool.length,
      live: fetchedAnyLive && !usedFallback
    };
  }

  let source = 'offline-fallback';
  if (livePoolCount === POOL_SPECS.length) {
    source = 'hu.wikipedia.org';
  } else if (livePoolCount > 0) {
    source = 'hu.wikipedia.org+fallback';
  }

  return { wikiPools, poolMeta, source, livePoolCount };
}

function buildSchedule(wikiPools, startDayNum) {
  const days = {};
  const poolIds = Object.keys(wikiPools);

  for (let offset = 0; offset < SCHEDULE_DAYS; offset++) {
    const dayNum = startDayNum + offset;
    const dateMeta = getDateMetaFromDayNumber(dayNum);
    const featuredIds = pickDeterministic(poolIds, 3, `daily-featured:${dayNum}`);
    const bonusWords = {};
    for (const pid of featuredIds) {
      bonusWords[pid] = pickDeterministic(wikiPools[pid], 12, `daily-bonus:${dayNum}:${pid}`);
    }

    const featuredLabels = featuredIds
      .map(id => POOL_SPECS.find(s => s.id === id)?.label || id);

    days[String(dayNum)] = {
      dayNum,
      date: dateMeta.iso,
      dateLabel: dateMeta.hu,
      featuredCategories: featuredIds,
      featuredTheme: featuredLabels.join(' · '),
      bonusNote: `Napi Wikipédia-merítés (${dateMeta.hu}): ${featuredLabels.join(', ')}`,
      bonusWords
    };
  }

  return days;
}

async function main() {
  const startDay = getDayNumberBudapest();
  const { wikiPools, poolMeta, source, livePoolCount } = await buildPools();
  const days = buildSchedule(wikiPools, startDay);

  const payload = {
    version: 2,
    generatedAt: new Date().toISOString(),
    source,
    startDayNum: startDay,
    scheduleDays: SCHEDULE_DAYS,
    poolMeta,
    wikiPools,
    days
  };

  fs.writeFileSync(OUT_FILE, JSON.stringify(payload, null, 2) + '\n', 'utf8');

  const totalItems = Object.values(wikiPools).reduce((acc, list) => acc + list.length, 0);
  console.log(
    `[generate-daily] Kész: ${OUT_FILE}\n` +
    `  Forrás: ${source} (${livePoolCount}/${POOL_SPECS.length} élő Wikipédia kategória)\n` +
    `  Kategóriák: ${POOL_SPECS.length}, összesített tételek: ${totalItems}\n` +
    `  Ütemezett napok: #${startDay}..#${startDay + SCHEDULE_DAYS - 1}`
  );
}

main().catch(err => {
  console.error('[generate-daily] Váratlan hiba:', err);
  process.exitCode = 1;
});
