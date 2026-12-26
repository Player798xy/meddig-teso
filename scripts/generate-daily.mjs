import dns from 'node:dns';
import fs from 'node:fs';
import net from 'node:net';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { EXTRA_DYNAMIC_TOPIC_SPECS } from './dynamic-topics-extra.mjs';
import { generateImmutableDays, readExistingDays, HORIZON_FUTURE_DAYS } from './generate-days.mjs';

dns.setDefaultResultOrder('ipv4first');
if (typeof net.setDefaultAutoSelectFamilyAttemptTimeout === 'function') {
  net.setDefaultAutoSelectFamilyAttemptTimeout(500);
}

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const OUT_FILE = path.join(ROOT_DIR, 'daily-questions.json');

const USER_AGENT = 'MeddigTesoBot/2.0 (https://github.com/Player798xy/meddig-teso)';
const WIKI_API = 'https://hu.wikipedia.org/w/api.php';
const WIKIDATA_API = 'https://www.wikidata.org/w/api.php';
const EPOCH_UTC = Date.UTC(2026, 10, 1); // 2026-11-01 (Nap #1)
const SCHEDULE_DAYS = 15;
const REQUEST_TIMEOUT_MS = 10000;
const API_CONCURRENCY = 2;
const API_DELAY_MS = 140;
const WIKI_BATCH_SIZE = 25;
const MAX_MEMBERS_PER_SOURCE = 600;
const MAX_DYNAMIC_MEMBERS_PER_SOURCE = 200;
const MAX_POOL_ITEMS = 400;
const MAX_DYNAMIC_LIVE_ITEMS = 90;
const PAGEVIEW_DAYS = 14;
const SITELINK_SCORE_MULT = 15;

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

const POOL_SPECS = [
  // Magyarorszag (14)
  {
    id: 'hu_varos',
    label: 'Magyar városok',
    sources: [
      { category: 'Kategória:Magyarország megyei jogú városai', cmtype: 'page' },
      { category: 'Kategória:Magyarország városai', cmtype: 'page' }
    ],
    excludeExact: ['Magyarország városai'],
    fallback: ['Abádszalók', 'Abony', 'Adony', 'Albertirsa', 'Bácsalmás', 'Balassagyarmat', 'Berettyóújfalu', 'Biatorbágy', 'Bicske', 'Bonyhád', 'Csongrád', 'Csorna', 'Dombóvár', 'Dorog', 'Dunaföldvár', 'Gárdony', 'Hajdúböszörmény', 'Heves', 'Kisvárda', 'Komló']
  },
  {
    id: 'hu_folyo_to',
    label: 'Magyar folyók és tavak',
    sources: [
      { category: 'Kategória:Magyarország folyóvizei', cmtype: 'page', limit: 120 },
      { category: 'Kategória:Magyarország folyói', cmtype: 'page', limit: 120 },
      { category: 'Kategória:Magyarország tavai', cmtype: 'page', limit: 120 },
      { category: 'Kategória:Budapest tavai', cmtype: 'page', limit: 60 },
      { category: 'Kategória:Magyarország patakjai', cmtype: 'page', limit: 100 },
      { category: 'Kategória:Magyarország víztározói', cmtype: 'page', limit: 60 }
    ],
    excludeExact: ['Magyarország legbővizűbb folyóinak listája', 'Magyarország tavainak listája'],
    fallback: ['Által-ér', 'Berettyó', 'Bodrog', 'Bódva', 'Bokodi-tó', 'Dráva', 'Duna', 'Feneketlen-tó', 'Galga', 'Hámori-tó', 'Hernád', 'Ipoly', 'Kapos', 'Körös', 'Kraszna', 'Lajta', 'Lupa-tó', 'Marcal', 'Maros', 'Mura', 'Naplás-tó', 'Rába', 'Sajó', 'Sió', 'Szamos', 'Tarna', 'Tisza', 'Túr', 'Városligeti-tó', 'Zagyva', 'Zala']
  },
  {
    id: 'hu_iro',
    label: 'Magyar költők és írók',
    sources: [{ category: 'Kategória:Magyar költők', cmtype: 'page', limit: 120 }],
    excludeExact: ['Magyar költők, írók listája'],
    fallback: ['Ady Endre', 'Arany János', 'Babits Mihály', 'Balassi Bálint', 'Berzsenyi Dániel', 'Csokonai Vitéz Mihály', 'József Attila', 'Juhász Gyula', 'Karinthy Frigyes', 'Kosztolányi Dezső', 'Kölcsey Ferenc', 'Petőfi Sándor', 'Pilinszky János', 'Radnóti Miklós', 'Weöres Sándor']
  },
  {
    id: 'hu_szinesz',
    label: 'Magyar színészek',
    sources: [{ category: 'Kategória:Magyar színészek', cmtype: 'page', limit: 120 }],
    excludeExact: [],
    fallback: ['Agárdy Gábor', 'Alföldi Róbert', 'Bessenyei Ferenc', 'Bodrogi Gyula', 'Csányi Sándor', 'Cserhalmi György', 'Darvas Iván', 'Garas Dezső', 'Haumann Péter', 'Kern András', 'Kulka János', 'Latinovits Zoltán', 'Mucsi Zoltán', 'Sinkovits Imre', 'Törőcsik Mari']
  },
  {
    id: 'hu_bor',
    label: 'Magyar borvidékek',
    sources: [{ category: 'Kategória:Magyar borvidékek', cmtype: 'page', limit: 40 }],
    excludeExact: ['Magyarország borrégióinak listája', 'Hegyközségek listája'],
    fallback: ['Badacsonyi borvidék', 'Bükki borvidék', 'Csongrádi borvidék', 'Egri borvidék', 'Etyek–Budai borvidék', 'Hajós–Bajai borvidék', 'Kunsági borvidék', 'Mátrai borvidék', 'Móri borvidék', 'Pannonhalmi borvidék', 'Pécsi borvidék', 'Somlói borvidék', 'Soproni borvidék', 'Szekszárdi borvidék', 'Tokaji borvidék', 'Villányi borvidék']
  },
  {
    id: 'hu_var_hegy',
    label: 'Magyar várak',
    sources: [{ category: 'Kategória:Magyarország várai', cmtype: 'page', limit: 80 }],
    excludeExact: ['Magyarországi várak listája', 'Nemzeti Kastélyprogram és Nemzeti Várprogram'],
    fallback: ['Boldogkő vára', 'Buda vára', 'Cseszneki vár', 'Diósgyőri vár', 'Drégely vára', 'Egri vár', 'Esztergomi vár', 'Füzéri vár', 'Gyulai vár', 'Hollókői vár', 'Kőszegi vár', 'Regéci vár', 'Sárospataki vár', 'Sümegi vár', 'Szigetvári vár', 'Visegrádi fellegvár']
  },
  {
    id: 'hu_kiraly_hadvezer',
    label: 'Magyar uralkodók és hadvezérek',
    sources: [{ category: 'Kategória:Magyarország királyai', cmtype: 'page', limit: 60 }],
    excludeExact: ['Magyarország uralkodóinak listája'],
    fallback: ['Szent István', 'Szent László', 'Könyves Kálmán', 'IV. Béla', 'Károly Róbert', 'Nagy Lajos', 'Hunyadi Mátyás', 'Hunyadi János', 'II. Rákóczi Ferenc', 'Görgei Artúr', 'Bethlen Gábor', 'Bocskai István']
  },
  {
    id: 'hu_muemlek',
    label: 'Magyar műemlékek és világörökség',
    sources: [{ category: 'Kategória:Magyarország világörökségi helyszínei', cmtype: 'page', limit: 40 }],
    excludeExact: ['Magyarország világörökségi helyszínei'],
    fallback: ['Pannonhalmi Főapátság', 'Hollókő', 'Hortobágyi Nemzeti Park', 'Tokaji borvidék', 'Fertő-táj', 'Országház', 'Mátyás-templom', 'Esztergomi bazilika', 'Jáki templom']
  },
  {
    id: 'hu_irodalmi_mu',
    label: 'Magyar irodalmi művek',
    sources: [{ category: 'Kategória:Magyar regények', cmtype: 'page', limit: 80 }],
    excludeExact: ['Magyar regények listája'],
    fallback: ['Egri csillagok', 'A Pál utcai fiúk', 'Az aranyember', 'A kőszívű ember fiai', 'Édes Anna', 'Ábel a rengetegben', 'Sorstalanság', 'Utas és holdvilág', 'Sátántangó', 'Iskola a határon']
  },
  {
    id: 'hu_hataron_tul',
    label: 'Határon túli városok',
    sources: [
      { category: 'Kategória:Erdély városai', cmtype: 'page', limit: 50 },
      { category: 'Kategória:Kárpátalja városai', cmtype: 'page', limit: 30 }
    ],
    excludeExact: [],
    fallback: ['Kolozsvár', 'Nagyvárad', 'Brassó', 'Marosvásárhely', 'Csíkszereda', 'Sepsiszentgyörgy', 'Székelyudvarhely', 'Temesvár', 'Arad', 'Kassa', 'Pozsony', 'Szabadka', 'Ungvár', 'Munkács']
  },
  {
    id: 'hu_varmegye',
    label: 'Magyar vármegyék',
    sources: [{ category: 'Kategória:Magyarország vármegyéi', cmtype: 'page', limit: 30 }],
    excludeExact: ['Magyarország vármegyéi'],
    fallback: ['Pest', 'Baranya', 'Bács-Kiskun', 'Békés', 'Fejér', 'Heves', 'Nógrád', 'Somogy', 'Tolna', 'Vas', 'Veszprém', 'Zala']
  },
  {
    id: 'hu_sportolo',
    label: 'Magyar sportolók',
    sources: [{ category: 'Kategória:Magyar olimpiai bajnokok', cmtype: 'page', limit: 100 }],
    excludeExact: ['Magyar olimpiai bajnokok listája'],
    fallback: ['Puskás Ferenc', 'Egerszegi Krisztina', 'Hosszú Katinka', 'Darnyi Tamás', 'Gyurta Dániel', 'Milák Kristóf', 'Papp László', 'Kárpáti Rudolf', 'Gerevich Aladár', 'Kovács Katalin', 'Janics Natasa', 'Liu Shaolin Sándor']
  },
  {
    id: 'hu_film',
    label: 'Magyar filmek',
    sources: [{ category: 'Kategória:Magyar filmek', cmtype: 'page', limit: 100 }],
    excludeExact: ['Magyar filmek listája'],
    fallback: ['A tanú', 'Indul a bakterház', 'Üvegtigris', 'Macskafogó', 'Csinibaba', 'Kincsem', 'Saul fia', 'Mephisto', 'Szindbád', 'Sátántangó', 'Kontroll', 'Moszkva tér']
  },
  {
    id: 'hu_zene',
    label: 'Magyar zenekarok',
    sources: [{ category: 'Kategória:Magyar rockegyüttesek', cmtype: 'page', limit: 80 }],
    excludeExact: [],
    fallback: ['Omega', 'LGT', 'Illés', 'Tankcsapda', 'Quimby', 'Kispál és a Borz', 'P. Mobil', 'Edda Művek', 'Republic', 'Bikini', 'Beatrice', 'Carson Coma']
  },

  // Altalanos (11)
  {
    id: 'alt_eu_fovaros',
    label: 'Európai fővárosok',
    sources: [{ category: 'Kategória:Európai fővárosok', cmtype: 'page', limit: 60 }],
    excludeExact: [],
    fallback: ['Amszterdam', 'Athén', 'Bécs', 'Belgrád', 'Berlin', 'Bern', 'Budapest', 'Bukarest', 'Dublin', 'Helsinki', 'Kijev', 'Koppenhága', 'Lisszabon', 'Ljubljana', 'London', 'Madrid', 'Oslo', 'Párizs', 'Prága', 'Róma', 'Stockholm', 'Varsó', 'Zágráb']
  },
  {
    id: 'alt_olasz_varos',
    label: 'Olasz városok',
    sources: [{ category: 'Kategória:Olaszország városai', cmtype: 'page', limit: 80 }],
    excludeExact: ['Olaszország városai'],
    fallback: ['Róma', 'Milánó', 'Nápoly', 'Torino', 'Palermo', 'Genova', 'Bologna', 'Firenze', 'Velence', 'Verona', 'Bari', 'Padova', 'Trieszt', 'Parma', 'Modena', 'Pisa', 'Siena', 'Lucca']
  },
  {
    id: 'alt_eu_folyo',
    label: 'Európai folyók',
    sources: [
      { category: 'Kategória:Németország folyói', cmtype: 'page', limit: 40 },
      { category: 'Kategória:Franciaország folyói', cmtype: 'page', limit: 40 }
    ],
    excludeExact: [],
    fallback: ['Duna', 'Rajna', 'Elba', 'Szajna', 'Loire', 'Rhône', 'Temze', 'Pó', 'Tiberis', 'Volga', 'Visztula', 'Odera', 'Dnyeper', 'Majna', 'Mosel', 'Inn']
  },
  {
    id: 'alt_vilag_varos',
    label: 'Európán kívüli nagyvárosok',
    sources: [
      { category: 'Kategória:Japán városai', cmtype: 'page', limit: 40 },
      { category: 'Kategória:Az Amerikai Egyesült Államok nagyvárosai', cmtype: 'page', limit: 40 }
    ],
    excludeExact: [],
    fallback: ['New York', 'Los Angeles', 'Chicago', 'Tokió', 'Oszaka', 'Kiotó', 'Peking', 'Sanghaj', 'Szöul', 'Bangkok', 'Szingapúr', 'Kairó', 'Sydney', 'Melbourne', 'Toronto']
  },
  {
    id: 'alt_tenger_szoros',
    label: 'Tengerek és szorosok',
    sources: [
      { category: 'Kategória:Tengerek', cmtype: 'page', limit: 50 },
      { category: 'Kategória:Tengerszorosok', cmtype: 'page', limit: 40 }
    ],
    excludeExact: [],
    fallback: ['Földközi-tenger', 'Adriai-tenger', 'Fekete-tenger', 'Északi-tenger', 'Balti-tenger', 'Égei-tenger', 'Vörös-tenger', 'Gibraltári-szoros', 'Boszporusz', 'Bering-szoros', 'Magellán-szoros']
  },
  {
    id: 'alt_vilagorokseg',
    label: 'UNESCO világörökségi helyszínek',
    sources: [{ category: 'Kategória:Európa világörökségi helyszínei', cmtype: 'page', limit: 60 }],
    excludeExact: [],
    fallback: ['Colosseum', 'Akropolisz', 'Pompeji', 'Alhambra', 'Versailles', 'Hallstatt', 'Mont-Saint-Michel', 'Stonehenge', 'Machu Picchu', 'Petra', 'Tádzs Mahal']
  },
  {
    id: 'alt_eu_hegy_sziget',
    label: 'Európai hegységek és szigetek',
    sources: [
      { category: 'Kategória:Európa hegységei', cmtype: 'page', limit: 40 },
      { category: 'Kategória:Európa szigetei', cmtype: 'page', limit: 40 }
    ],
    excludeExact: [],
    fallback: ['Alpok', 'Kárpátok', 'Pireneusok', 'Appenninek', 'Tátra', 'Dolomitok', 'Szicília', 'Korzika', 'Szardínia', 'Kréta', 'Izland', 'Mallorca', 'Rodosz', 'Korfu']
  },
  {
    id: 'alt_afrika_azsia',
    label: 'Afrikai és ázsiai országok',
    sources: [
      { category: 'Kategória:Afrika országai', cmtype: 'page', limit: 60 },
      { category: 'Kategória:Ázsia országai', cmtype: 'page', limit: 60 }
    ],
    excludeExact: [],
    fallback: ['Kína', 'Japán', 'India', 'Dél-Korea', 'Vietnám', 'Indonézia', 'Egyiptom', 'Marokkó', 'Kenya', 'Nigéria', 'Dél-Afrika', 'Etiópia', 'Szaúd-Arábia', 'Thaiföld']
  },
  {
    id: 'alt_del_amerika',
    label: 'Dél- és közép-amerikai országok',
    sources: [
      { category: 'Kategória:Dél-Amerika országai', cmtype: 'page', limit: 30 },
      { category: 'Kategória:Közép-Amerika országai', cmtype: 'page', limit: 30 }
    ],
    excludeExact: [],
    fallback: ['Brazília', 'Argentína', 'Mexikó', 'Chile', 'Peru', 'Kolumbia', 'Ecuador', 'Uruguay', 'Paraguay', 'Bolívia', 'Venezuela', 'Kuba', 'Costa Rica', 'Panama']
  },
  {
    id: 'alt_hangszer',
    label: 'Hangszerek',
    sources: [
      { category: 'Kategória:Vonós hangszerek', cmtype: 'page', limit: 30 },
      { category: 'Kategória:Fúvós hangszerek', cmtype: 'page', limit: 30 },
      { category: 'Kategória:Ütőhangszerek', cmtype: 'page', limit: 30 }
    ],
    excludeExact: [],
    fallback: ['Zongora', 'Gitár', 'Hegedű', 'Cselló', 'Brácsa', 'Nagybőgő', 'Fuvola', 'Oboa', 'Klarinét', 'Fagott', 'Trombita', 'Harsona', 'Cimbalom', 'Hárfa']
  },
  {
    id: 'alt_automarka',
    label: 'Autómárkák',
    sources: [{ category: 'Kategória:Autómárkák', cmtype: 'page', limit: 80 }],
    excludeExact: ['Autómárkák listája'],
    fallback: ['Toyota', 'Volkswagen', 'BMW', 'Mercedes-Benz', 'Audi', 'Ford', 'Opel', 'Suzuki', 'Škoda', 'Peugeot', 'Renault', 'Ferrari', 'Porsche', 'Volvo']
  },

  // Jatekos (7)
  {
    id: 'jat_nemzeti_park',
    label: 'Magyar nemzeti parkok és tájegységek',
    sources: [
      { category: 'Kategória:Magyar nemzeti parkok', cmtype: 'subcat', limit: 20 },
      { category: 'Kategória:Magyarország tájegységei', cmtype: 'page', limit: 50 }
    ],
    excludeExact: ['Magyar Nemzeti Parkok Hete'],
    fallback: ['Aggteleki Nemzeti Park', 'Balaton-felvidéki Nemzeti Park', 'Bükki Nemzeti Park', 'Duna–Dráva Nemzeti Park', 'Duna–Ipoly Nemzeti Park', 'Fertő–Hanság Nemzeti Park', 'Hortobágyi Nemzeti Park', 'Kiskunsági Nemzeti Park', 'Körös–Maros Nemzeti Park', 'Őrségi Nemzeti Park', 'Matyóföld', 'Nagykunság', 'Viharsarok']
  },
  {
    id: 'jat_oscar_film',
    label: 'Oscar-díjas és klasszikus filmek',
    sources: [{ category: 'Kategória:Oscar-díjas filmek', cmtype: 'page', limit: 80 }],
    excludeExact: [],
    fallback: ['Titanic', 'A Keresztapa', 'Gladiátor', 'Forrest Gump', 'Schindler listája', 'Casablanca', 'Élősködők', 'Oppenheimer', 'A bárányok hallgatnak', 'A víz érintése']
  },
  {
    id: 'jat_sorozat',
    label: 'Külföldi tévésorozatok',
    sources: [
      { category: 'Kategória:Amerikai televíziós sorozatok', cmtype: 'page', limit: 60 },
      { category: 'Kategória:Brit televíziós sorozatok', cmtype: 'page', limit: 40 }
    ],
    excludeExact: [],
    fallback: ['Trónok harca', 'Breaking Bad', 'Stranger Things', 'Jóbarátok', 'Sherlock', 'Dr. House', 'Maffiózók', 'Fargo', 'Csernobil', 'Black Mirror']
  },
  {
    id: 'jat_vilagirodalom',
    label: 'Világirodalmi regények',
    sources: [
      { category: 'Kategória:Angol nyelvű regények', cmtype: 'page', limit: 40 },
      { category: 'Kategória:Orosz nyelvű regények', cmtype: 'page', limit: 40 }
    ],
    excludeExact: [],
    fallback: ['1984', 'Bűn és bűnhődés', 'Háború és béke', 'Anna Karenina', 'A nagy Gatsby', 'Büszkeség és balítélet', 'Száz év magány', 'A Mester és Margarita', 'Don Quijote']
  },
  {
    id: 'jat_fociklub',
    label: 'Futballklubok',
    sources: [
      { category: 'Kategória:Angol labdarúgócsapatok', cmtype: 'page', limit: 40 },
      { category: 'Kategória:Spanyol labdarúgócsapatok', cmtype: 'page', limit: 30 },
      { category: 'Kategória:Magyar labdarúgócsapatok', cmtype: 'page', limit: 30 }
    ],
    excludeExact: [],
    fallback: ['Real Madrid', 'FC Barcelona', 'Manchester United', 'Liverpool', 'Arsenal', 'Chelsea', 'Bayern München', 'Juventus', 'AC Milan', 'Ferencváros', 'Újpest', 'Debreceni VSC']
  },
  {
    id: 'jat_videojatek',
    label: 'Videójátékok',
    sources: [{ category: 'Kategória:Videójátékok', cmtype: 'page', limit: 80 }],
    excludeExact: ['Videójátékok listája'],
    fallback: ['Minecraft', 'Grand Theft Auto V', 'The Witcher 3', 'Red Dead Redemption 2', 'Cyberpunk 2077', 'Elden Ring', 'Skyrim', 'Half-Life 2', 'Portal 2', 'Tetris']
  },
  {
    id: 'jat_tarsas',
    label: 'Társasjátékok',
    sources: [{ category: 'Kategória:Társasjátékok', cmtype: 'page', limit: 70 }],
    excludeExact: [],
    fallback: ['Sakk', 'Monopoly', 'Catan telepesei', 'Carcassonne', 'Dixit', 'Azul', 'Ticket to Ride', 'Pandemic', 'Terraforming Mars', 'Scrabble']
  },

  // Kviz (10)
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
    excludeExact: ['Fémes elemek', 'Fémek', 'Nemfémek', 'Félfémek', 'Nemesgázok', 'Halogének', 'Fémes hidrogén', 'Másodfajú fémek', 'Nehézfém', 'Az s-mező fémei', 'Interhalogének', 'Polihalogén-ionok', 'Nemesgázvegyületek', 'Kémiai elem'],
    fallback: ['Alumínium', 'Antimon', 'Argon', 'Arzén', 'Bizmut', 'Bór', 'Bróm', 'Fluor', 'Foszfor', 'Gallium', 'Hélium', 'Hidrogén', 'Jód', 'Kén', 'Klór', 'Kripton', 'Neon', 'Nitrogén', 'Ólom', 'Ón', 'Oxigén', 'Radon', 'Szén', 'Szilícium', 'Xenon']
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
    fallback: ['Mohácsi csata', 'Muhi csata', 'Nándorfehérvári diadal', 'Eger ostroma', 'Szigetvár ostroma', 'Pákozdi csata', 'Waterlooi csata', 'Austerlitzi csata', 'Marathóni csata', 'Thermopülai csata']
  },
  {
    id: 'kviz_birodalom',
    label: 'Történelmi birodalmak',
    sources: [
      { category: 'Kategória:Megszűnt történelmi államok', cmtype: 'page', limit: 60 },
      { category: 'Kategória:Ókori birodalmak', cmtype: 'page', limit: 40 }
    ],
    excludeExact: [],
    fallback: ['Római Birodalom', 'Bizánci Birodalom', 'Oszmán Birodalom', 'Mongol Birodalom', 'Osztrák–Magyar Monarchia', 'Perzsa Birodalom', 'Inka Birodalom', 'Azték Birodalom', 'Asszíria', 'Karthágó']
  },
  {
    id: 'kviz_urkutatas',
    label: 'Űrkutatás és űrszondák',
    sources: [
      { category: 'Kategória:Űrszondák', cmtype: 'page', limit: 50 },
      { category: 'Kategória:Emberes űrrepülések', cmtype: 'page', limit: 40 }
    ],
    excludeExact: [],
    fallback: ['Apollo–11', 'Voyager–1', 'Voyager–2', 'Cassini', 'New Horizons', 'Hubble', 'James Webb', 'Farkas Bertalan', 'Jurij Gagarin', 'Neil Armstrong', 'Szputnyik–1']
  },
  {
    id: 'kviz_felfedezo',
    label: 'Felfedezők és utazók',
    sources: [{ category: 'Kategória:Földrajzi felfedezők', cmtype: 'page', limit: 70 }],
    excludeExact: [],
    fallback: ['Kolumbusz Kristóf', 'Marco Polo', 'Vasco da Gama', 'Magellán', 'James Cook', 'Roald Amundsen', 'Hernán Cortés', 'Kőrösi Csoma Sándor', 'Vámbéry Ármin', 'Almásy László']
  },
  {
    id: 'kviz_filozofus',
    label: 'Filozófusok és gondolkodók',
    sources: [
      { category: 'Kategória:Ókori görög filozófusok', cmtype: 'page', limit: 40 },
      { category: 'Kategória:Német filozófusok', cmtype: 'page', limit: 40 }
    ],
    excludeExact: [],
    fallback: ['Szókratész', 'Platón', 'Arisztotelész', 'Immanuel Kant', 'Friedrich Nietzsche', 'Arthur Schopenhauer', 'René Descartes', 'John Locke', 'David Hume', 'Baruch Spinoza']
  },
  {
    id: 'kviz_nobel',
    label: 'Nobel-díjasok',
    sources: [
      { category: 'Kategória:Fizikai Nobel-díjasok', cmtype: 'page', limit: 50 },
      { category: 'Kategória:Irodalmi Nobel-díjasok', cmtype: 'page', limit: 40 }
    ],
    excludeExact: [],
    fallback: ['Albert Einstein', 'Marie Curie', 'Karikó Katalin', 'Krausz Ferenc', 'Kertész Imre', 'Szent-Györgyi Albert', 'Wigner Jenő', 'Gábor Dénes', 'Richard Feynman']
  },
  {
    id: 'kviz_festo',
    label: 'Festők és képzőművészek',
    sources: [
      { category: 'Kategória:Reneszánsz festők', cmtype: 'page', limit: 40 },
      { category: 'Kategória:Impresszionista festők', cmtype: 'page', limit: 40 }
    ],
    excludeExact: [],
    fallback: ['Leonardo da Vinci', 'Michelangelo', 'Vincent van Gogh', 'Pablo Picasso', 'Claude Monet', 'Rembrandt', 'Munkácsy Mihály', 'Csontváry Kosztka Tivadar', 'Szinyei Merse Pál']
  },
  {
    id: 'kviz_zeneszerzo',
    label: 'Klasszikus zeneszerzők',
    sources: [
      { category: 'Kategória:Német zeneszerzők', cmtype: 'page', limit: 40 },
      { category: 'Kategória:Magyar zeneszerzők', cmtype: 'page', limit: 40 }
    ],
    excludeExact: [],
    fallback: ['Wolfgang Amadeus Mozart', 'Ludwig van Beethoven', 'Johann Sebastian Bach', 'Bartók Béla', 'Kodály Zoltán', 'Liszt Ferenc', 'Frédéric Chopin', 'Antonio Vivaldi', 'Pjotr Iljics Csajkovszkij']
  },
  {
    id: 'kviz_egitest',
    label: 'Égitestek és csillagok',
    sources: [
      { category: 'Kategória:A Naprendszer holdjai', cmtype: 'page', limit: 40 },
      { category: 'Kategória:Csillagok', cmtype: 'page', limit: 40 }
    ],
    excludeExact: [],
    fallback: ['Merkúr', 'Vénusz', 'Mars', 'Jupiter', 'Szaturnusz', 'Uránusz', 'Neptunusz', 'Plútó', 'Titán', 'Europa', 'Io', 'Szíriusz', 'Betelgeuze']
  }
];

// 56 mixed knowledge + modern dynamic Wikipedia Special Topics (14 per group)
const BASE_DYNAMIC_TOPIC_SPECS = [
  // Magyarorszag (4)
  {
    id: 'wiki_hu_olimpikon',
    group: 'magyarorszag',
    isWikiTopic: true,
    harder: true,
    person: true,
    prompt: 'Magyar olimpiai bajnok',
    hint: 'Wikipédia-téma: bármely magyar nyári vagy téli olimpiai aranyérmes sportoló',
    wikiHints: ['magyar olimpiai bajnok', 'olimpiai bajnok', 'magyar sportolo', 'uszo', 'vivo', 'kajak', 'vizilabdazo', 'tornasz', 'birkozo'],
    enWikiHints: [],
    sources: [{ category: 'Kategória:Magyar olimpiai bajnokok', cmtype: 'page', limit: 120 }],
    excludeExact: ['Magyar olimpiai bajnokok listája'],
    tiers: {
      1: 'Egerszegi Krisztina|Hosszú Katinka|Milák Kristóf|Papp László|Gerevich Aladár|Hajós Alfréd',
      2: 'Darnyi Tamás|Kovács Katalin|Janics Natasa|Gyurta Dániel|Szilágyi Áron|Keleti Ágnes|Kárpáti Rudolf',
      3: 'Kozák Danuta|Kammerer Zoltán|Storcz Botond|Balczó András|Németh Miklós|Kulcsár Győző|Kovács Pál|Bárány István|Csik Ferenc',
      4: 'Fenyvesi Csaba|Rejtő Ildikó|Tordasi Ildikó|Nagy Tímea|Szász Emese|Kovács Antal|Varga Zoltán|Magyar Zoltán|Borkai Zsolt|Ónodi Henrietta',
      5: 'Berki Krisztián|Pars Krisztián|Risztov Éva|Vajda Attila|Kőbán Rita|Szabó Bence|Nébald György|Gedó György|Török Ferenc|Török Gyula',
      6: 'Liu Shaolin Sándor|Liu Shaoang|Burján Csaba|Knoch Viktor|Lőrincz Tamás|Tótka Sándor|Kopasz Bálint|Rasovszky Kristóf|Kós Hubert|Márton Viviana',
      7: 'Kabos Endre|Petschauer Attila|Rády József|Fülöp Mihály|Elek Ilona|Csák Ibolya|Bozsik József|Grosics Gyula|Hidegkuti Nándor|Kocsis Sándor|Czibor Zoltán|Sándor Károly|Zombori Ödön|Lőrincz Márton|Kárpáti Károly|Hódos Imre|Kozma István'
    },
    aliases: { 'egerszegi': 'Egerszegi Krisztina', 'hosszu': 'Hosszú Katinka', 'milak': 'Milák Kristóf', 'gerevich': 'Gerevich Aladár', 'szilagyi aron': 'Szilágyi Áron', 'kopasz': 'Kopasz Bálint' }
  },
  {
    id: 'wiki_hu_19sz_iro',
    group: 'magyarorszag',
    isWikiTopic: true,
    harder: true,
    person: true,
    prompt: 'XIX. századi magyar író vagy költő',
    hint: 'Wikipédia-téma: a magyar reformkor és a 19. század neves költője vagy írója',
    wikiHints: ['magyar kolto', 'magyar iro', '19. szazadi magyar', 'irodalom', 'regenyiro', 'dramairo'],
    enWikiHints: [],
    sources: [{ category: 'Kategória:19. századi magyar költők, írók', cmtype: 'page', limit: 100 }],
    excludeExact: [],
    tiers: {
      1: 'Petőfi Sándor|Arany János|Jókai Mór|Vörösmarty Mihály|Kölcsey Ferenc',
      2: 'Mikszáth Kálmán|Madách Imre|Katona József|Berzsenyi Dániel|Bajza József|Toldy Ferenc',
      3: 'Vajda János|Tompa Mihály|Reviczky Gyula|Komjáthy Jenő|Eötvös József|Kemény Zsigmond|Csiky Gergely',
      4: 'Garay János|Czuczor Gergely|Fáy András|Jósika Miklós|Kisfaludy Károly|Kisfaludy Sándor|Vachott Sándor|Szigligeti Ede',
      5: 'Pálffy Albert|Vas Gereben|Gáspár János|Liszkay József|Tóth Kálmán|Szász Károly|Gyulai Pál|Lévay József|Arany László',
      6: 'Petelei István|Gojdu Elek|Szana Tamás|Baksay Sándor|Kuthy Lajos|Nagy Ignác|Petrichevich Horváth Lázár|Czakó Zsigmond|Obernyik Károly',
      7: 'Sárosy Gyula|Kertbeny Károly|Kriza János|Erdélyi János|Tárkányi Béla|Riedl Frigyes|Beöthy Zsolt|Kőváry László|Kazinczy Gábor|Gaal József'
    },
    aliases: { 'petofi': 'Petőfi Sándor', 'arany': 'Arany János', 'jokai': 'Jókai Mór', 'vorosmarty': 'Vörösmarty Mihály', 'kolcsey': 'Kölcsey Ferenc', 'mikszath': 'Mikszáth Kálmán', 'madach': 'Madách Imre' }
  },
  {
    id: 'wiki_hu_feltalalo_tudos',
    group: 'magyarorszag',
    isWikiTopic: true,
    harder: true,
    person: true,
    prompt: 'Magyar tudós, feltaláló vagy Nobel-díjas',
    hint: 'Wikipédia-téma: magyar származású kutató, matematikus, orvos vagy feltaláló',
    wikiHints: ['magyar feltalalo', 'magyar fizikus', 'magyar kemikus', 'magyar matematikus', 'magyar mernok', 'magyar orvos', 'nobel-dijas'],
    enWikiHints: [],
    sources: [
      { category: 'Kategória:Magyar feltalálók', cmtype: 'page', limit: 60 },
      { category: 'Kategória:Magyar fizikusok', cmtype: 'page', limit: 60 }
    ],
    excludeExact: [],
    tiers: {
      1: 'Semmelweis Ignác|Szent-Györgyi Albert|Rubik Ernő|Neumann János|Teller Ede|Bíró László József',
      2: 'Jedlik Ányos|Puskás Tivadar|Karikó Katalin|Krausz Ferenc|Szilárd Leó|Wigner Jenő|Bolyai János',
      3: 'Eötvös Loránd|Kandó Kálmán|Bánki Donát|Csonka János|Gábor Dénes|Oláh György|Békésy György|Harsányi János',
      4: 'Irinyi János|Déri Miksa|Bláthy Ottó Titusz|Zipernowsky Károly|Galamb József|Asbóth Oszkár|Fonó Albert|Kármán Tódor|Erdős Pál',
      5: 'Bolyai Farkas|Kempelen Farkas|Hell József Károly|Segner János András|Riesz Frigyes|Fejér Lipót|Haar Alfréd|Lovász László|Szemerédi Endre',
      6: 'Bay Zoltán|Simonyi Károly|Telkes Mária|Pavlics Ferenc|Richter Gedeon|Bródy Imre|Mihály Dénes|Tihanyi Kálmán|Polányi Mihály',
      7: 'Pattantyús-Ábrahám Géza|Rátz László|Kőnig Gyula|Rédei László|Turán Pál|Rényi Alfréd|Marx György|Lánczos Kornél|Szentágothai János|Korányi Sándor'
    },
    aliases: { 'semmelweis': 'Semmelweis Ignác', 'rubik': 'Rubik Ernő', 'neumann': 'Neumann János', 'teller': 'Teller Ede', 'jedlik': 'Jedlik Ányos', 'kariko': 'Karikó Katalin', 'krausz': 'Krausz Ferenc', 'erdos': 'Erdős Pál' }
  },
  {
    id: 'wiki_hu_kastely_var',
    group: 'magyarorszag',
    isWikiTopic: true,
    harder: true,
    person: false,
    prompt: 'Magyarországi vár, kastély vagy apátság',
    hint: 'Wikipédia-téma: hazai főúri kastély, középkori vár vagy bencés/ciszterci apátság',
    wikiHints: ['magyarorszag kastelyai', 'magyarorszag varai', 'apatsag', 'kastely', 'var', 'kolostor', 'muemlek'],
    enWikiHints: [],
    sources: [
      { category: 'Kategória:Magyarország kastélyai', cmtype: 'page', limit: 60 },
      { category: 'Kategória:Magyarország várai', cmtype: 'page', limit: 50 }
    ],
    excludeExact: ['Magyarország kastélyainak listája', 'Magyarországi várak listája'],
    tiers: {
      1: 'Budavári Palota|Egri vár|Pannonhalmi Főapátság|Esztergomi vár|Gödöllői Királyi Kastély',
      2: 'Visegrádi fellegvár|Diósgyőri vár|Festetics-kastély|Eszterházy-kastély|Tihanyi apátság|Sümegi vár',
      3: 'Boldogkő vára|Füzéri vár|Sárospataki vár|Szigetvári vár|Kőszegi vár|Gyulai vár|Brunszvik-kastély|Bory-vár',
      4: 'Cseszneki vár|Hollókői vár|Siklósi vár|Sárvári vár|Tata vára|Nádasdy-kastély|Wenckheim-kastély|Károlyi-kastély|Jáki apátság',
      5: 'Regéci vár|Drégely vára|Siroki vár|Somlói vár|Kisnána vára|Zirci apátság|Bélapátfalvi apátság|Pannonhalma|Grassalkovich-kastély',
      6: 'Simontornyai vár|Nógrádi vár|Szádvár|Márévár|Csobánc vára|Szigligeti vár|Forgách-kastély|Andrássy-kastély|Almássy-kastély|L’Huillier–Coburg-kastély',
      7: 'Dégi Festetics-kastély|Tóalmási Andrássy-kastély|Fehérvárcsurgói Károlyi-kastély|Szabadkígyósi Wenckheim-kastély|Pákozd|Bánffy-kastély|Kőszegvár|Várgesztesi vár|Vitányvár|Ozorai várkastély'
    },
    aliases: { 'godolloi kastely': 'Gödöllői Királyi Kastély', 'fertodi kastely': 'Eszterházy-kastély', 'keszthelyi kastely': 'Festetics-kastély', 'tihany': 'Tihanyi apátság', 'pannonhalma': 'Pannonhalmi Főapátság' }
  },

  // Altalanos (4)
  {
    id: 'wiki_unesco_eu',
    group: 'altalanos',
    isWikiTopic: true,
    harder: true,
    person: false,
    prompt: 'UNESCO világörökségi helyszín Európában',
    hint: 'Wikipédia-téma: európai műemlék, történelmi városközpont vagy természeti világörökség',
    wikiHints: ['vilagorokseg', 'unesco', 'europai', 'muemlek', 'varoskozpont', 'katedralis', 'nemzeti park'],
    enWikiHints: ['world heritage site', 'unesco', 'historic centre', 'cathedral', 'palace'],
    sources: [{ category: 'Kategória:Európa világörökségi helyszínei', cmtype: 'page', limit: 90 }],
    excludeExact: [],
    tiers: {
      1: 'Akropolisz|Colosseum|Eiffel-torony|Versailles|Sagrada Família|Pompeji|Velence',
      2: 'Alhambra|Stonehenge|Dubrovnik|Prága|Krakkó|Auschwitz|Hallstatt|Schönbrunn|Pisa',
      3: 'Mont-Saint-Michel|Notre-Dame|Kölni dóm|Tower of London|Firenze|Róma|Toledo|Delphi|Kappadókia',
      4: 'Carcassonne|Pont du Gard|Segovia|Sintra|Plitvice|Kotor|Meteora|Knósszosz|Mükéné|Pannonhalmi Főapátság|Hollókő',
      5: 'Český Krumlov|Kutná Hora|Szepesi vár|Wieliczka|Aacheni dóm|Bamberg|Quedlinburg|Wartburg|Santiago de Compostela|Bath',
      6: 'Brú na Bóinne|Newgrange|Skara Brae|Évora|Chambord|Fontainebleau|Speyeri dóm|Telč|Ohrid|Rila kolostor|Hortobágy',
      7: 'Völklingeni vasmű|Zollverein|Dortmundi|Kroměříž|Lednice|Třebíč|Sighişoara|Segesvár|Kizsi|Szolovki|Struve földmérő vonal|Alta sziklarajzai|Thingvellir|Surtsey'
    },
    aliases: { 'eiffel': 'Eiffel-torony', 'kolni dom': 'Kölni dóm', 'szepesi var': 'Szepesi vár', 'plitvice': 'Plitvice', 'cesky krumlov': 'Český Krumlov' }
  },
  {
    id: 'wiki_alpok_karpatok',
    group: 'altalanos',
    isWikiTopic: true,
    harder: true,
    person: false,
    prompt: 'Az Alpok vagy a Kárpátok hegycsúcsa',
    hint: 'Wikipédia-téma: magashegyi csúcs az Alpokban, a Tátrában vagy a Kárpátokban',
    wikiHints: ['alpok', 'karpatok', 'tatra', 'hegycsucs', 'hegy', 'hegyseg', 'magassaga', 'm magas'],
    enWikiHints: ['mountain in the alps', 'carpathians', 'tatras', 'summit', 'elevation'],
    sources: [
      { category: 'Kategória:Az Alpok hegyei', cmtype: 'page', limit: 60 },
      { category: 'Kategória:A Kárpátok hegyei', cmtype: 'page', limit: 60 }
    ],
    excludeExact: [],
    tiers: {
      1: 'Mont Blanc|Matterhorn|Gerlachfalvi-csúcs|Kékes|Magas-Tátra',
      2: 'Grossglockner|Eiger|Jungfrau|Lomnici-csúcs|Rysy|Moldoveanu|Zugspitze',
      3: 'Dufourspitze|Monte Rosa|Gran Paradiso|Mönch|Bernina|Piz Bernina|Negoiu|Hargita|Kriváň',
      4: 'Finsteraarhorn|Weisshorn|Dom|Grand Combin|Marmolada|Dachstein|Wildspitze|Ortler|Sátán|Jég-völgyi-csúcs',
      5: 'Aiguille du Midi|Marmolata|Piz Palü|Grivola|Triglav|Pietrosu|Nagy-Pietrosz|Omu|Hoverla|Babia Góra|Gyömbér',
      6: 'Weissmies|Lagginhorn|Nadelhorn|Liskamm|Grandes Jorasses|Monte Viso|Viso|Watzmann|Schneeberg|Rax|Vörös-torony|Király-kő',
      7: 'Täschhorn|Dent Blanche|Zinalrothorn|Obergabelhorn|Alphubel|Allalinhorn|Aletschhorn|Schreckhorn|Wetterhorn|Fiescherhorn|Cevedale|Monte Adamello|Presanella|Tofana di Mezzo|Civetta|Pelmo|Antelao'
    },
    aliases: { 'gerlach': 'Gerlachfalvi-csúcs', 'lomnici': 'Lomnici-csúcs', 'kekesteto': 'Kékes', 'montblanc': 'Mont Blanc', 'krivan': 'Kriváň' }
  },
  {
    id: 'wiki_vilag_sziget',
    group: 'altalanos',
    isWikiTopic: true,
    harder: true,
    person: false,
    prompt: 'Európán kívüli sziget vagy szigetcsoport',
    hint: 'Wikipédia-téma: óceániai, ázsiai, amerikai vagy afrikai sziget',
    wikiHints: ['sziget', 'szigetcsoport', 'szigetallam', 'azsia szigetei', 'amerika szigetei', 'oceania szigetei', 'afrika szigetei', 'karib', 'csendes-ocean'],
    enWikiHints: ['island', 'archipelago', 'islands of', 'caribbean', 'pacific ocean', 'indian ocean'],
    sources: [
      { category: 'Kategória:Ázsia szigetei', cmtype: 'page', limit: 40 },
      { category: 'Kategória:Amerika szigetei', cmtype: 'page', limit: 40 },
      { category: 'Kategória:Óceánia szigetei', cmtype: 'page', limit: 40 }
    ],
    excludeExact: [],
    tiers: {
      1: 'Grönland|Kuba|Madagaszkár|Tajvan|Srí Lanka|Hawaii|Bali',
      2: 'Szumátra|Jáva|Borneó|Honsú|Hokkaidó|Jamaica|Bahamák|Fidzsi|Tahiti',
      3: 'Új-Guinea|Tasmánia|Kjúsú|Sikoku|Puerto Rico|Hispaniola|Galápagos-szigetek|Húsvét-sziget|Bora Bora|Maldív-szigetek',
      4: 'Szahalin|Okinava|Celebesz|Szulavézi|Luzon|Mindanao|Hainan|Tenerife|Gran Canaria|Zanzibár|Mauritius|Réunion',
      5: 'Baffin-sziget|Ellesmere-sziget|Viktória-sziget|Vancouver-sziget|Új-Fundland|Tűzföld|Falkland-szigetek|Déli-Georgia|Barbados|Aruba|Curaçao|Trinidad',
      6: 'Szokotra|Komodo|Lombok|Timor|Flores|Halmahera|Oahu|Maui|Kauai|Guam|Szamoa|Tonga|Vanuatu|Új-Kaledónia|Palau',
      7: 'Kerguelen-szigetek|Szent Ilona|Ascension|Tristan da Cunha|Sable-sziget|Chiloé|Juan Fernández-szigetek|Marajó|Novaja Zemlja|Vrangel-sziget|Kommandeur-szigetek|Kuril-szigetek|Rjukju-szigetek|Palawan|Negros|Panay|Cebu'
    },
    aliases: { 'zanzibár': 'Zanzibár', 'tuzfold': 'Tűzföld', 'galapagos': 'Galápagos-szigetek', 'husvet-sziget': 'Húsvét-sziget', 'gronland': 'Grönland' }
  },
  {
    id: 'wiki_nemzeti_park_vilag',
    group: 'altalanos',
    isWikiTopic: true,
    harder: true,
    person: false,
    prompt: 'Híres nemzeti park a világból',
    hint: 'Wikipédia-téma: nemzeti park Észak-/Dél-Amerikából, Afrikából, Ázsiából vagy Európából',
    wikiHints: ['nemzeti park', 'nemzeti parkja', 'termeszetvedelmi', 'vilagorokseg', 'rezervatum'],
    enWikiHints: ['national park', 'wildlife reserve', 'unesco world heritage'],
    sources: [
      { category: 'Kategória:Az Amerikai Egyesült Államok nemzeti parkjai', cmtype: 'page', limit: 50 },
      { category: 'Kategória:Afrika nemzeti parkjai', cmtype: 'page', limit: 40 }
    ],
    excludeExact: [],
    tiers: {
      1: 'Yellowstone|Grand Canyon|Serengeti|Yosemite|Kruger Nemzeti Park',
      2: 'Banff|Plitvicei-tavak|Zion|Grand Teton|Glacier|Everglades|Hortobágyi Nemzeti Park|Bükki Nemzeti Park',
      3: 'Kilimandzsáró|Ngorongoro|Masai Mara|Etosha|Chobe|Torres del Paine|Iguazú|Tierra del Fuego|Jasper|Sequoia',
      4: 'Bryce Canyon|Arches|Joshua Tree|Death Valley|Denali|Acadia|Olympic|Rocky Mountain|Kakadu|Fiordland',
      5: 'Amboseli|Tsavo|Queen Elizabeth|Bwindi|Virunga|Kalahári|Namib-Naukluft|Okavango|Corcovado|Arenal',
      6: 'Komodo Nemzeti Park|Jim Corbett|Kaziranga|Ranthambore|Sagarmatha|Chitwan|Jiuzhaigou|Zhangjiajie|Triglav|Gran Paradiso',
      7: 'Canyonlands|Capitol Reef|Mesa Verde|Carlsbad Caverns|Big Bend|Shenandoah|Great Smoky Mountains|Crater Lake|Redwood|Lassen Volcanic|Haleakalā|Sarek|Abisko|Padjelanta|Jostedalsbreen|Hardangervidda'
    },
    aliases: { 'yellowstone': 'Yellowstone', 'yosemite': 'Yosemite', 'serengeti': 'Serengeti', 'kruger': 'Kruger Nemzeti Park', 'plitvice': 'Plitvicei-tavak', 'banff': 'Banff' }
  },

  // Jatekos (4)
  {
    id: 'wiki_rock_metal',
    group: 'jatekos',
    isWikiTopic: true,
    harder: true,
    person: false,
    prompt: 'Legendás külföldi rock- vagy metalzenekar',
    hint: 'Wikipédia-téma: klasszikus vagy modern rock-, punk-, grunge- vagy metalegyüttes',
    wikiHints: ['rockegyuttes', 'metalegyuttes', 'metalzenekar', 'hard rock', 'heavy metal', 'punk', 'grunge', 'brit rock', 'amerikai rock'],
    enWikiHints: ['rock band', 'heavy metal band', 'hard rock', 'alternative rock', 'punk rock'],
    sources: [
      { category: 'Kategória:Brit rockegyüttesek', cmtype: 'page', limit: 60 },
      { category: 'Kategória:Amerikai rockegyüttesek', cmtype: 'page', limit: 60 }
    ],
    excludeExact: [],
    tiers: {
      1: 'Queen|The Beatles|The Rolling Stones|Pink Floyd|Led Zeppelin|Metallica|AC/DC|Nirvana',
      2: 'Guns N’ Roses|Iron Maiden|Black Sabbath|Deep Purple|Linkin Park|Red Hot Chili Peppers|Green Day|U2',
      3: 'Rammstein|System of a Down|Slipknot|Korn|Foo Fighters|Pearl Jam|Soundgarden|The Doors|The Who|Kiss|Aerosmith',
      4: 'Megadeth|Slayer|Anthrax|Pantera|Judas Priest|Motörhead|Scorpions|Bon Jovi|Def Leppard|Rage Against the Machine|Muse|Radiohead',
      5: 'Tool|Alice in Chains|Smashing Pumpkins|Nine Inch Nails|Audioslave|Dream Theater|Nightwish|Sabaton|Powerwolf|Bring Me the Horizon|Arctic Monkeys|Oasis',
      6: 'Rush|Yes|Genesis|King Crimson|Jethro Tull|The Cure|Depeche Mode|Joy Division|The Smiths|Pixies|Sonic Youth|Deftones|Mastodon|Gojira|Opeth',
      7: 'Meshuggah|Death|Sepultura|Helloween|Blind Guardian|Stratovarius|Symphony X|Porcupine Tree|Steven Wilson|Kyuss|Queens of the Stone Age|Them Crooked Vultures|Thin Lizzy|Rainbow|Uriah Heep|Kinks|Cream|T. Rex|Roxy Music|Television|Talking Heads'
    },
    aliases: { 'beatles': 'The Beatles', 'stones': 'The Rolling Stones', 'rolling stones': 'The Rolling Stones', 'gnr': 'Guns N’ Roses', 'rhcp': 'Red Hot Chili Peppers', 'soad': 'System of a Down', 'ratm': 'Rage Against the Machine', 'acdc': 'AC/DC' }
  },
  {
    id: 'wiki_oscar_dij',
    group: 'jatekos',
    isWikiTopic: true,
    harder: true,
    person: false,
    prompt: 'Oscar-díjas film vagy rendező',
    hint: 'Wikipédia-téma: legjobb film vagy más kategória Oscar-díjas alkotása/rendezője',
    wikiHints: ['oscar-dijas', 'oscar dijas', 'legjobb film', 'filmrendezo', 'akademia dija'],
    enWikiHints: ['academy award', 'best picture', 'film director', 'oscar'],
    sources: [{ category: 'Kategória:Oscar-díjas filmek', cmtype: 'page', limit: 100 }],
    excludeExact: [],
    tiers: {
      1: 'Titanic|A Gyűrűk Ura: A király visszatér|Forrest Gump|Gladiátor|Oppenheimer|Steven Spielberg',
      2: 'Schindler listája|A bárányok hallgatnak|Casablanca|A Keresztapa|Élősködők|Martin Scorsese|James Cameron',
      3: 'La La Land|Zöld könyv|Holdfény|Birdman|A király beszéde|Gettómilliomos|A tégla|Christopher Nolan|Peter Jackson',
      4: '12 év rabszolgaság|Nem vénnek való vidék|Amerikai szépség|Az élet szép|A zongorista|Amadeus|Esőember|Francis Ford Coppola|Quentin Tarantino',
      5: 'A víz érintése|Nomádok földje|Minden, mindenhol, mindenkor|CODA|Spotlight|A bombák földjén|Száll a kakukk fészkére|Billy Wilder|Clint Eastwood',
      6: 'Gandhi|Tűzszekerek|A szarvasvadász|Annie Hall|Kramer kontra Kramer|Francia kapcsolat|A nagy balhé|Miloš Forman|Alfonso Cuarón|Bong Joon-ho',
      7: 'Az éjféli cowboy|In the Heat of the Night|Forró éjszakában|A híd a Kwai folyón|Arábiai Lawrence|Ben-Hur|Spartacus|Patton|A muzsika hangja|My Fair Lady|West Side Story|Legénylakás|Mindent Éváról|Elfújta a szél|Az elveszett hétvége|Rebecca'
    },
    aliases: { 'spielberg': 'Steven Spielberg', 'nolan': 'Christopher Nolan', 'scorsese': 'Martin Scorsese', 'tarantino': 'Quentin Tarantino', 'parasite': 'Élősködők' }
  },
  {
    id: 'wiki_anime_manga',
    group: 'jatekos',
    isWikiTopic: true,
    harder: true,
    person: false,
    prompt: 'Híres anime, manga vagy japán videójáték',
    hint: 'Wikipédia-téma: kultikus anime/manga sorozat, Ghibli-film vagy japán játékklasszikus',
    wikiHints: ['anime', 'manga', 'animesorozat', 'japán videojatek', 'japan videojatek', 'studio ghibli', 'nintendo', 'sonen'],
    enWikiHints: ['anime', 'manga', 'studio ghibli', 'japanese video game', 'shonen'],
    sources: [
      { category: 'Kategória:Animesorozatok', cmtype: 'page', limit: 60 },
      { category: 'Kategória:Japán videójátékok', cmtype: 'page', limit: 60 }
    ],
    excludeExact: [],
    tiers: {
      1: 'Pokémon|Naruto|Dragon Ball|Super Mario|The Legend of Zelda|One Piece|Attack on Titan',
      2: 'Death Note|Chihiro Szellemországban|Demon Slayer|My Hero Academia|Final Fantasy|Elden Ring|Sonic the Hedgehog',
      3: 'Fullmetal Alchemist|Bleach|Jujutsu Kaisen|Chainsaw Man|Totoro|A vándorló palota|Dark Souls|Metal Gear Solid|Resident Evil',
      4: 'Cowboy Bebop|Neon Genesis Evangelion|Hunter x Hunter|Tokyo Ghoul|Spy x Family|Akira|Silent Hill|Persona 5|Bloodborne|Sekiro',
      5: 'Steins;Gate|Code Geass|Mob Psycho 100|One-Punch Man|Haikyuu!!|Vinland Saga|Monster|Nauszika|A vadon hercegnője|Chrono Trigger',
      6: 'Berserk|Vagabond|Gintama|JoJo’s Bizarre Adventure|Yu Yu Hakusho|Rurouni Kenshin|Gurren Lagann|Madoka Magica|Yakuza|Nier: Automata',
      7: 'Serial Experiments Lain|Mushishi|Baccano!|Paranoia Agent|Paprika|Perfect Blue|Ghost in the Shell|Páncélba zárt szellem|Made in Abyss|Ping Pong the Animation|Legend of the Galactic Heroes|Tatami Galaxy|Dorohedoro|Ico|Shadow of the Colossus|Okami|Xenogears'
    },
    aliases: { 'pokemon': 'Pokémon', 'zelda': 'The Legend of Zelda', 'mario': 'Super Mario', 'aot': 'Attack on Titan', 'chihiro': 'Chihiro Szellemországban', 'evangelion': 'Neon Genesis Evangelion', 'fma': 'Fullmetal Alchemist', 'jjk': 'Jujutsu Kaisen', 'jojo': 'JoJo’s Bizarre Adventure' }
  },
  {
    id: 'wiki_klasszikus_mu',
    group: 'jatekos',
    isWikiTopic: true,
    harder: true,
    person: false,
    prompt: 'Híres opera, szimfónia vagy balett',
    hint: 'Wikipédia-téma: világhírű klasszikus zenei mű, opera, szimfónia, balett vagy oratórium',
    wikiHints: ['opera', 'szimfonia', 'balett', 'oratorium', 'zongoraverseny', 'hegeduverseny', 'zenemu', 'mozart', 'beethoven', 'verdi'],
    enWikiHints: ['opera', 'symphony', 'ballet', 'oratorio', 'concerto', 'classical composition'],
    sources: [
      { category: 'Kategória:Operák', cmtype: 'page', limit: 60 },
      { category: 'Kategória:Szimfóniák', cmtype: 'page', limit: 40 }
    ],
    excludeExact: [],
    tiers: {
      1: 'A varázsfuvola|A diótörő|Hattyúk tava|Carmen|Aida|Négy évszak|9. szimfónia',
      2: 'Bánk bán|Hunyadi László|A kékszakállú herceg vára|Háry János|Traviata|Bohémélet|Tosca|Rigoletto|Figaro házassága',
      3: 'Don Giovanni|A sevillai borbély|Nabucco|Pillangókisasszony|Turandot|Bolero|Carmina Burana|5. szimfónia|Újvilág-szimfónia|Peer Gynt',
      4: 'A bolygó hollandi|Lohengrin|Tannhäuser|Trisztán és Izolda|A walkür|A nibelung gyűrűje|Csipkerózsika|Giselle|Tűzmadár|Tavaszi áldozat',
      5: 'Máté-passió|János-passió|Messiás|Teremtés|Jupiter-szimfónia|Eroica|Pasztorál-szimfónia|Befejezetlen szimfónia|Fantasztikus szimfónia|Moldva',
      6: 'A csodálatos mandarin|A fából faragott királyfi|Concerto|Psalmus Hungaricus|Kállai kettős|Orfeusz és Euridiké|Fidelio|Rózsalovag|Salome|Elektra|Wozzeck',
      7: 'Così fan tutte|Idomeneo|Pelleas és Melisande|Borisz Godunov|Anyegin|Jevgenyij Anyegin|Pikk dáma|Karmelita nővérek|Porgy és Bess|Peter Grimes|Lulu|L’Orfeo|A bajadér|Coppélia|Spartacus|Daphnisz és Chloé|Egy faun délutánja'
    },
    aliases: { 'varazsfuvola': 'A varázsfuvola', 'diotoro': 'A diótörő', 'hattyuk tava': 'Hattyúk tava', 'kekszakallu': 'A kékszakállú herceg vára', 'figaro': 'Figaro házassága', 'sevillai borbely': 'A sevillai borbély', 'csodalatos mandarin': 'A csodálatos mandarin' }
  },

  // Kviz (4)
  {
    id: 'wiki_romai_csaszar',
    group: 'kviz',
    isWikiTopic: true,
    harder: true,
    person: true,
    prompt: 'Római császár vagy ókori uralkodó',
    hint: 'Wikipédia-téma: római császár, fáraó, perzsa király vagy ókori uralkodó',
    wikiHints: ['romai csaszar', 'romai birodalom', 'farao', 'uralkodo', 'csaszar', 'okori', 'hellenisztikus'],
    enWikiHints: ['roman emperor', 'pharaoh', 'ancient monarch', 'roman empire', 'king of'],
    sources: [{ category: 'Kategória:Római császárok', cmtype: 'page', limit: 90 }],
    excludeExact: ['Római császárok listája'],
    tiers: {
      1: 'Julius Caesar|Augustus|Nero|Caligula|Marcus Aurelius|Kleopátra|Nagy Sándor',
      2: 'Traianus|Hadrianus|Nagy Konstantin|Constantinus|Tiberius|Claudius|Vespasianus|Tutanhamon',
      3: 'Titus|Domitianus|Diocletianus|Justinianus|II. Ramszesz|Hammurapi|I. Dareiosz|Xerxész|Kürosz',
      4: 'Antoninus Pius|Commodus|Septimius Severus|Caracalla|Aurelianus|Theodosius|Julianus Apostata|Hatsepszut|Ehnaton|Nofertiti',
      5: 'Nerva|Lucius Verus|Pertinax|Elagabalus|Alexander Severus|Maximinus Thrax|Gallienus|Probus|Constantius Chlorus|II. Nabukodonozor|Asóka',
      6: 'Galba|Otho|Vitellius|Macrinus|Decius|Valerianus|Claudius Gothicus|Tacitus császár|Carus|Galerius|Licinius|Honorius|Romulus Augustulus',
      7: 'Didius Julianus|Geta|Philippus Arabs|Trebonianus Gallus|Aemilianus|Quintillus|Florianus|Numerianus|Maxentius|Constans|Jovianus|Valentinianus|Valens|Gratianus|Majorianus|I. Ptolemaiosz|Mithridatész|Tigranész|Assurbanapi'
    },
    aliases: { 'caesar': 'Julius Caesar', 'augustus': 'Augustus', 'konstantin': 'Nagy Konstantin', 'ramszesz': 'II. Ramszesz', 'tutanhamon': 'Tutanhamon', 'dareiosz': 'I. Dareiosz' }
  },
  {
    id: 'wiki_nobel_termeszet',
    group: 'kviz',
    isWikiTopic: true,
    harder: true,
    person: true,
    prompt: 'Fizikai vagy kémiai Nobel-díjas tudós',
    hint: 'Wikipédia-téma: Nobel-díjjal kitüntetett fizikus vagy kémikus',
    wikiHints: ['fizikai nobel-dijas', 'kemiai nobel-dijas', 'nobel-dijas', 'fizikus', 'kemikus'],
    enWikiHints: ['nobel laureate in physics', 'nobel laureate in chemistry', 'physicist', 'chemist'],
    sources: [
      { category: 'Kategória:Fizikai Nobel-díjasok', cmtype: 'page', limit: 60 },
      { category: 'Kategória:Kémiai Nobel-díjasok', cmtype: 'page', limit: 60 }
    ],
    excludeExact: [],
    tiers: {
      1: 'Albert Einstein|Marie Curie|Max Planck|Niels Bohr|Richard Feynman',
      2: 'Wilhelm Röntgen|Pierre Curie|Ernest Rutherford|Werner Heisenberg|Erwin Schrödinger|Krausz Ferenc|Oláh György',
      3: 'Wigner Jenő|Gábor Dénes|Lénárd Fülöp|Hevesy György|Polányi János|Zsigmondy Richárd|Paul Dirac|Enrico Fermi',
      4: 'Hendrik Lorentz|Pieter Zeeman|Henri Becquerel|J. J. Thomson|Guglielmo Marconi|Max von Laue|Robert Millikan|Arthur Compton|Wolfgang Pauli',
      5: 'Fritz Haber|Walther Nernst|Linus Pauling|Irène Joliot-Curie|Frédéric Joliot-Curie|Murray Gell-Mann|Peter Higgs|François Englert|John Bardeen|Roger Penrose',
      6: 'Louis de Broglie|C. V. Raman|James Chadwick|Hideki Jukava|Sin-Itiro Tomonaga|Julian Schwinger|Lev Landau|Pjotr Kapica|Abdus Salam|Steven Weinberg|Sheldon Glashow|Kip Thorne',
      7: 'Heike Kamerlingh Onnes|Johannes Diderik van der Waals|Gabriel Lippmann|Albert Abraham Michelson|Gustaf Dalén|Charles Édouard Guillaume|Otto Stern|Isidor Isaac Rabi|Felix Bloch|Edward Purcell|Polykarposz Kusch|Willis Lamb|Emilio Segrè|Owen Chamberlain|Donald Glaser|Rudolf Mössbauer|Ahmed Zewail|Jennifer Doudna|Emmanuelle Charpentier'
    },
    aliases: { 'einstein': 'Albert Einstein', 'curie': 'Marie Curie', 'planck': 'Max Planck', 'bohr': 'Niels Bohr', 'feynman': 'Richard Feynman', 'krausz': 'Krausz Ferenc', 'wigner': 'Wigner Jenő', 'olah': 'Oláh György' }
  },
  {
    id: 'wiki_reneszansz_muvesz',
    group: 'kviz',
    isWikiTopic: true,
    harder: true,
    person: true,
    prompt: 'Reneszánsz vagy barokk művész',
    hint: 'Wikipédia-téma: a reneszánsz vagy a barokk kor festője, szobrásza vagy zeneszerzője (pl. Bach, Vivaldi, Mozart)',
    wikiHints: ['reneszansz festo', 'barokk festo', 'reneszansz szobrasz', 'barokk szobrasz', 'festo', 'szobrasz', 'olasz muvesz', 'zeneszerzo', 'barokk zene', 'komponista'],
    enWikiHints: ['renaissance painter', 'baroque painter', 'sculptor', 'italian renaissance', 'dutch golden age', 'baroque composer', 'composer'],
    sources: [
      { category: 'Kategória:Reneszánsz festők', cmtype: 'page', limit: 60 },
      { category: 'Kategória:Barokk festők', cmtype: 'page', limit: 60 },
      { category: 'Kategória:Barokk zeneszerzők', cmtype: 'page', limit: 60 }
    ],
    excludeExact: [],
    tiers: {
      1: 'Leonardo da Vinci|Michelangelo|Raffaello|Rembrandt|Peter Paul Rubens|Caravaggio|Johann Sebastian Bach|Wolfgang Amadeus Mozart',
      2: 'Sandro Botticelli|Tiziano|Donatello|Albrecht Dürer|Johannes Vermeer|Diego Velázquez|El Greco|Antonio Vivaldi|Georg Friedrich Händel',
      3: 'Giotto|Hieronymus Bosch|Idősebb Pieter Bruegel|Jan van Eyck|Gian Lorenzo Bernini|Tintoretto|Paolo Veronese|Fra Angelico|Claudio Monteverdi|Henry Purcell',
      4: 'Masaccio|Filippo Brunelleschi|Lorenzo Ghiberti|Andrea Mantegna|Giovanni Bellini|Giorgione|Correggio|Lucas Cranach|Hans Holbein|Giovanni Pierluigi da Palestrina|Georg Philipp Telemann|Domenico Scarlatti',
      5: 'Piero della Francesca|Paolo Uccello|Andrea del Verrocchio|Benvenuto Cellini|Artemisia Gentileschi|Anthony van Dyck|Frans Hals|Bartolomé Esteban Murillo|Arcangelo Corelli|Christoph Willibald Gluck|Jean-Baptiste Lully',
      6: 'Cimabue|Duccio|Simone Martini|Antonello da Messina|Parmigianino|Bronzino|Jacopo Pontormo|Giorgio Vasari|Guido Reni|Annibale Carracci|Nicolas Poussin|Claude Lorrain|Orlando di Lasso|Jean-Philippe Rameau|Tomaso Albinoni',
      7: 'Ghirlandaio|Perugino|Signorelli|Carpaccio|Dosso Dossi|Guercino|Domenichino|Pietro da Cortona|Luca Giordano|Georges de La Tour|Jacob van Ruisdael|Meindert Hobbema|Pieter de Hooch|Jan Steen|Willem Claesz Heda|Mányoki Ádám|Josquin des Prez|Heinrich Schütz|Dietrich Buxtehude'
    },
    aliases: {
      'leonardo': 'Leonardo da Vinci', 'da vinci': 'Leonardo da Vinci', 'michelangelo': 'Michelangelo',
      'raffaello': 'Raffaello', 'rembrandt': 'Rembrandt', 'rubens': 'Peter Paul Rubens',
      'botticelli': 'Sandro Botticelli', 'durer': 'Albrecht Dürer', 'vermeer': 'Johannes Vermeer',
      'velazquez': 'Diego Velázquez', 'bernini': 'Gian Lorenzo Bernini',
      'bach': 'Johann Sebastian Bach', 'j. s. bach': 'Johann Sebastian Bach',
      'mozart': 'Wolfgang Amadeus Mozart', 'vivaldi': 'Antonio Vivaldi',
      'handel': 'Georg Friedrich Händel', 'haendel': 'Georg Friedrich Händel',
      'monteverdi': 'Claudio Monteverdi', 'purcell': 'Henry Purcell',
      'palestrina': 'Giovanni Pierluigi da Palestrina', 'telemann': 'Georg Philipp Telemann',
      'scarlatti': 'Domenico Scarlatti', 'corelli': 'Arcangelo Corelli', 'gluck': 'Christoph Willibald Gluck'
    }
  },
  {
    id: 'wiki_urmisszio',
    group: 'kviz',
    isWikiTopic: true,
    harder: true,
    person: false,
    prompt: 'Űrmisszió, űrszonda vagy űrállomás',
    hint: 'Wikipédia-téma: konkrét űrprogram, holdraszállás, űrszonda, Mars-járó vagy űrteleszkóp',
    wikiHints: ['urszonda', 'urallomas', 'urrepules', 'urprogram', 'apollo', 'marsjaro', 'urteleszkop', 'nasa', 'esa', 'szojuz'],
    enWikiHints: ['space probe', 'spacecraft', 'space station', 'spaceflight', 'rover', 'space telescope'],
    sources: [
      { category: 'Kategória:Űrszondák', cmtype: 'page', limit: 60 },
      { category: 'Kategória:Emberes űrrepülések', cmtype: 'page', limit: 60 }
    ],
    excludeExact: [],
    tiers: {
      1: 'Apollo–11|Szputnyik–1|Nemzetközi Űrállomás|Voyager–1|Hubble|James Webb',
      2: 'Apollo–13|Voyager–2|Mir|Curiosity|Perseverance|Szojuz|Vosztok–1',
      3: 'Cassini|New Horizons|Galileo|Juno|Rosetta|Pioneer–10|Apollo–8|Skylab|Artemis I|Gemini',
      4: 'Huygens|Philae|Opportunity|Spirit|Sojourner|Ingenuity|Pathfinder|Viking–1|Parker Solar Probe|Kepler|Tiangong',
      5: 'Apollo–17|Apollo–10|Pioneer–11|Mariner–4|Mariner–10|Venera–7|Lunohod–1|Hayabusa|Hayabusa2|OSIRIS-REx|DART|Chandrayaan–3',
      6: 'TESS|Spitzer|Chandra|Gaia|Euclid|Planck|Herschel|SOHO|BepiColombo|Juice|Dawn|Stardust|Magellan|Ulysses|Messenger',
      7: 'Szaljut–1|Szaljut–7|Shenzhou–5|Chang’e–4|Tianwen–1|Lucy|Psyche|Europa Clipper|Vera Rubin|Akatsuki|Vega–1|Giotto|Smart–1|Mars Express|Venus Express|ExoMars|Buran|Szojuz–36'
    },
    aliases: { 'iss': 'Nemzetközi Űrállomás', 'apollo 11': 'Apollo–11', 'apollo 13': 'Apollo–13', 'szputnyik': 'Szputnyik–1', 'jwst': 'James Webb', 'voyager': 'Voyager–1' }
  }
];

const BASE_DYNAMIC_TOPIC_TAGS = {
  wiki_hu_olimpikon: 'sport',
  wiki_hu_19sz_iro: 'literature',
  wiki_hu_feltalalo_tudos: 'scientist',
  wiki_hu_kastely_var: 'castle',
  wiki_unesco_eu: 'monument',
  wiki_alpok_karpatok: 'mountain',
  wiki_vilag_sziget: 'island',
  wiki_nemzeti_park_vilag: 'park',
  wiki_rock_metal: 'music',
  wiki_oscar_dij: 'film',
  wiki_anime_manga: 'animation',
  wiki_klasszikus_mu: 'classical_music',
  wiki_romai_csaszar: 'royalty',
  wiki_nobel_termeszet: 'nobel',
  wiki_reneszansz_muvesz: 'art',
  wiki_urmisszio: 'space'
};

const DYNAMIC_TOPIC_SPECS = BASE_DYNAMIC_TOPIC_SPECS
  .map(spec => ({ ...spec, topicTag: spec.topicTag || BASE_DYNAMIC_TOPIC_TAGS[spec.id] || spec.id }))
  .concat(EXTRA_DYNAMIC_TOPIC_SPECS);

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

  if (/^(Kategória|Sablon|Portál|Wikipédia|Fájl|Vita|Speciális):/i.test(title)) {
    return null;
  }
  if (/(listája|listái|egyértelműsítő lap|kategóriái|sablonjai|navigációs)/i.test(title)) {
    return null;
  }
  if (excludeSet.has(normalizeKey(title))) {
    return null;
  }

  const stripped = title.replace(/\s*\([^)]+\)\s*$/, '').trim();
  if (!stripped || stripped.length < 2) return null;
  if (excludeSet.has(normalizeKey(stripped))) {
    return null;
  }

  if (/\d{4}\/\d{4}|\bM\.\s*E\.\s*számú\b/i.test(stripped)) {
    return null;
  }
  if (stripped.split(/\s+/).length > 5) {
    return null;
  }

  return stripped;
}

function mapViewsToTier(views) {
  const v = Number(views) || 0;
  if (v >= 15000) return 1;
  if (v >= 6000) return 2;
  if (v >= 2500) return 3;
  if (v >= 1000) return 4;
  if (v >= 400) return 5;
  if (v >= 150) return 6;
  return 7;
}

function mapLengthToTier(bytes) {
  const len = Number(bytes) || 0;
  if (len >= 60000) return 1;
  if (len >= 30000) return 2;
  if (len >= 16000) return 3;
  if (len >= 8000) return 4;
  if (len >= 4000) return 5;
  if (len >= 1800) return 6;
  return 7;
}

function getPreviousMonthRange() {
  const now = new Date();
  const curYear = now.getUTCFullYear();
  const curMonth = now.getUTCMonth();
  const prevYear = curMonth === 0 ? curYear - 1 : curYear;
  const prevMonth = curMonth === 0 ? 11 : curMonth - 1;
  const lastDay = new Date(Date.UTC(prevYear, prevMonth + 1, 0)).getUTCDate();
  const mm = String(prevMonth + 1).padStart(2, '0');
  const dd = String(lastDay).padStart(2, '0');
  return {
    startStr: `${prevYear}${mm}01`,
    endStr: `${prevYear}${mm}${dd}`
  };
}

const categoryFetchCache = new Map();
const titleMetricsCache = new Map();
const sitelinkCountCache = new Map();

async function fetchJsonWithRetry(url, label, fetchOpts = null) {
  let lastErr = null;
  for (let attempt = 0; attempt < 3; attempt++) {
    await sleep(API_DELAY_MS * (attempt + 1));
    try {
      const reqInit = {
        method: (fetchOpts && fetchOpts.method) || 'GET',
        headers: {
          'User-Agent': USER_AGENT,
          Accept: 'application/json',
          ...((fetchOpts && fetchOpts.headers) || {})
        },
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS)
      };
      if (fetchOpts && fetchOpts.body !== undefined) {
        reqInit.body = fetchOpts.body;
      }
      const res = await fetch(url, reqInit);
      if (res.status === 429 || res.status >= 500) {
        const retrySec = Number(res.headers.get('retry-after')) || 0;
        const waitMs = Math.max(1500 * Math.pow(2, attempt), Math.min(12000, retrySec * 1000));
        lastErr = new Error(`HTTP ${res.status} for ${label}`);
        if (attempt < 2) {
          await sleep(waitMs);
          continue;
        }
        throw lastErr;
      }
      if (!res.ok) {
        throw new Error(`HTTP ${res.status} for ${label}`);
      }
      return await res.json();
    } catch (err) {
      lastErr = err;
      if (attempt < 2) await sleep(1200 * Math.pow(2, attempt));
    }
  }
  throw lastErr || new Error(`Failed for ${label}`);
}

export async function fetchAllCategoryMembers(category, cmtype, maxItems = MAX_MEMBERS_PER_SOURCE) {
  const cap = Math.max(1, Math.min(MAX_MEMBERS_PER_SOURCE, Number(maxItems) || MAX_MEMBERS_PER_SOURCE));
  const cacheKey = `${category}|${cmtype}|${cap}`;
  if (categoryFetchCache.has(cacheKey)) {
    return categoryFetchCache.get(cacheKey);
  }

  const ns = cmtype === 'subcat' ? '14' : '0';
  const collected = [];
  const seenTitles = new Set();
  let cmcontinue = null;

  for (let pageIdx = 0; pageIdx < 10 && collected.length < cap; pageIdx++) {
    const remaining = cap - collected.length;
    const params = new URLSearchParams({
      action: 'query',
      list: 'categorymembers',
      cmtitle: category,
      cmnamespace: ns,
      cmtype: cmtype,
      cmlimit: String(Math.min(500, remaining)),
      format: 'json'
    });
    if (cmcontinue) {
      params.set('cmcontinue', cmcontinue);
    }

    const data = await fetchJsonWithRetry(`${WIKI_API}?${params.toString()}`, category);
    const cms = Array.isArray(data?.query?.categorymembers) ? data.query.categorymembers : [];
    for (const cm of cms) {
      if (!cm || typeof cm.title !== 'string' || !cm.title.trim()) continue;
      if (seenTitles.has(cm.title)) continue;
      seenTitles.add(cm.title);
      collected.push({ title: cm.title, length: 0 });
      if (collected.length >= cap) break;
    }

    cmcontinue = data?.continue?.cmcontinue || null;
    if (!cmcontinue || cms.length === 0) break;
  }

  categoryFetchCache.set(cacheKey, collected);
  return collected;
}

function sumPageviews(pvObj) {
  if (!pvObj || typeof pvObj !== 'object') return { hasData: false, sum: 0 };
  let hasData = false;
  let sum = 0;
  for (const val of Object.values(pvObj)) {
    if (typeof val === 'number' && Number.isFinite(val)) {
      hasData = true;
      sum += val;
    }
  }
  return { hasData, sum };
}

export async function fetchBatchedPageviewsAndProps(rawTitles, cache = titleMetricsCache) {
  const unique = [];
  const seen = new Set();
  for (const t of (rawTitles || [])) {
    if (typeof t !== 'string' || !t.trim()) continue;
    if (seen.has(t) || cache.has(t)) continue;
    seen.add(t);
    unique.push(t);
  }

  const batches = [];
  for (let i = 0; i < unique.length; i += WIKI_BATCH_SIZE) {
    batches.push(unique.slice(i, i + WIKI_BATCH_SIZE));
  }

  for (let i = 0; i < batches.length; i += API_CONCURRENCY) {
    const group = batches.slice(i, i + API_CONCURRENCY);
    await Promise.all(
      group.map(async (batch) => {
        try {
          const params = new URLSearchParams({
            action: 'query',
            titles: batch.join('|'),
            prop: 'pageviews|info|pageprops',
            pvipdays: String(PAGEVIEW_DAYS),
            ppprop: 'wikibase_item',
            redirects: '1',
            format: 'json'
          });
          let data = await fetchJsonWithRetry(WIKI_API, `pageviews(${batch.length})`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: params.toString()
          });

          const pageById = new Map();
          const normMap = new Map();
          const redirMap = new Map();

          const mergeResponse = (respData) => {
            for (const n of (respData?.query?.normalized || [])) {
              normMap.set(n.from, n.to);
            }
            for (const r of (respData?.query?.redirects || [])) {
              redirMap.set(r.from, r.to);
            }
            for (const p of Object.values(respData?.query?.pages || {})) {
              if (!p || !p.title) continue;
              const prev = pageById.get(p.title) || { title: p.title, length: 0, qid: null, pvHasData: false, pvSum: 0, missing: false };
              if (p.missing !== undefined) prev.missing = true;
              if (typeof p.length === 'number') prev.length = p.length;
              if (p.pageprops && typeof p.pageprops.wikibase_item === 'string') {
                prev.qid = p.pageprops.wikibase_item;
              }
              const pv = sumPageviews(p.pageviews);
              if (pv.hasData) {
                prev.pvHasData = true;
                prev.pvSum += pv.sum;
              }
              pageById.set(p.title, prev);
            }
          };

          mergeResponse(data);

          let contCount = 0;
          while (data?.continue?.pvipcontinue && contCount < 6) {
            contCount += 1;
            const contParams = new URLSearchParams(params);
            contParams.set('pvipcontinue', data.continue.pvipcontinue);
            if (data.continue.continue) contParams.set('continue', data.continue.continue);
            data = await fetchJsonWithRetry(WIKI_API, `pageviews-cont(${batch.length})`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
              body: contParams.toString()
            });
            mergeResponse(data);
          }

          const resolveTarget = (orig) => {
            let cur = orig;
            for (let step = 0; step < 5; step++) {
              if (normMap.has(cur)) {
                cur = normMap.get(cur);
                continue;
              }
              if (redirMap.has(cur)) {
                cur = redirMap.get(cur);
                continue;
              }
              break;
            }
            return cur;
          };

          for (const origTitle of batch) {
            const target = resolveTarget(origTitle);
            const info = pageById.get(target) || pageById.get(origTitle) || null;
            if (!info || info.missing) {
              cache.set(origTitle, {
                pageviews: null,
                bytes: 0,
                qid: null,
                signal: 'bytes_fallback'
              });
            } else {
              cache.set(origTitle, {
                pageviews: info.pvHasData ? info.pvSum : null,
                bytes: info.length || 0,
                qid: info.qid || null,
                signal: info.pvHasData ? 'pageviews' : 'pending'
              });
            }
          }
        } catch (err) {
          console.warn(`[generate-daily] pageviews batch hiba (${batch.length} cím): ${err.message}`);
          for (const origTitle of batch) {
            if (!cache.has(origTitle)) {
              cache.set(origTitle, { pageviews: null, bytes: 0, qid: null, signal: 'bytes_fallback' });
            }
          }
        }
      })
    );
  }

  return cache;
}

export async function fetchBatchedWikidataSitelinks(qids, cache = sitelinkCountCache) {
  const unique = [];
  const seen = new Set();
  for (const q of (qids || [])) {
    if (typeof q !== 'string' || !/^Q\d+$/i.test(q)) continue;
    const uq = q.toUpperCase();
    if (seen.has(uq) || cache.has(uq)) continue;
    seen.add(uq);
    unique.push(uq);
  }

  const batches = [];
  for (let i = 0; i < unique.length; i += WIKI_BATCH_SIZE) {
    batches.push(unique.slice(i, i + WIKI_BATCH_SIZE));
  }

  for (let i = 0; i < batches.length; i += API_CONCURRENCY) {
    const group = batches.slice(i, i + API_CONCURRENCY);
    await Promise.all(
      group.map(async (batch) => {
        try {
          const params = new URLSearchParams({
            action: 'wbgetentities',
            ids: batch.join('|'),
            props: 'sitelinks',
            format: 'json'
          });
          const data = await fetchJsonWithRetry(`${WIKIDATA_API}?${params.toString()}`, `wikidata-sitelinks(${batch.length})`);
          const entities = data?.entities || {};
          for (const qid of batch) {
            const ent = entities[qid];
            const count = (ent && ent.sitelinks && typeof ent.sitelinks === 'object')
              ? Object.keys(ent.sitelinks).length
              : 0;
            cache.set(qid, count);
          }
        } catch (err) {
          console.warn(`[generate-daily] Wikidata sitelinks batch hiba (${batch.length} QID): ${err.message}`);
          for (const qid of batch) {
            if (!cache.has(qid)) cache.set(qid, null);
          }
        }
      })
    );
  }

  return cache;
}

export function classifyByPopularityPercentiles(items, options = {}) {
  const maxItems = Number(options.maxItems) || MAX_POOL_ITEMS;
  const list = Array.isArray(items) ? items.slice() : [];
  const tiered = { 1: [], 2: [], 3: [], 4: [], 5: [], 6: [], 7: [] };
  const signalCounts = { pageviews: 0, sitelinks: 0, bytes_fallback: 0 };

  if (list.length === 0) {
    return { tiered, signalCounts, usedBytesFallback: false, total: 0 };
  }

  // Group priority: pageviews (measured) -> sitelinks (secondary) -> bytes_fallback (last resort)
  const enriched = list.map((it) => {
    const hasPv = typeof it.pageviews === 'number' && Number.isFinite(it.pageviews) && it.pageviews >= 0;
    const hasSl = typeof it.sitelinks === 'number' && Number.isFinite(it.sitelinks) && it.sitelinks > 0;
    let signal = 'bytes_fallback';
    let score = Number(it.bytes) || 0;
    let rankGroup = 2;
    if (hasPv) {
      signal = 'pageviews';
      score = it.pageviews;
      rankGroup = 0;
    } else if (hasSl) {
      signal = 'sitelinks';
      score = it.sitelinks * SITELINK_SCORE_MULT;
      rankGroup = 1;
    }
    return {
      clean: it.clean,
      signal,
      rankGroup,
      score,
      sitelinks: hasSl ? it.sitelinks : 0,
      bytes: Number(it.bytes) || 0
    };
  });

  // Assign percentiles independently per signal group (pageviews / sitelinks / bytes_fallback)
  // so a major entity that fell back to sitelinks still ranks near the top of its cohort.
  const assignTierForPercentile = (idx, groupSize) => {
    if (groupSize <= 1) return 1;
    const p = idx / groupSize;
    if (p < 0.05) return 1;
    if (p < 0.15) return 2;
    if (p < 0.30) return 3;
    if (p < 0.50) return 4;
    if (p < 0.70) return 5;
    if (p < 0.88) return 6;
    return 7;
  };

  const groups = [0, 1, 2].map(rg =>
    enriched
      .filter(it => it.rankGroup === rg)
      .sort((a, b) => {
        if (b.score !== a.score) return b.score - a.score;
        if (b.sitelinks !== a.sitelinks) return b.sitelinks - a.sitelinks;
        if (b.bytes !== a.bytes) return b.bytes - a.bytes;
        return String(a.clean).localeCompare(String(b.clean), 'hu');
      })
  );

  let selected = [];
  for (const grp of groups) {
    const gLen = grp.length;
    for (let i = 0; i < gLen; i++) {
      selected.push({ ...grp[i], tier: assignTierForPercentile(i, gLen) });
    }
  }

  // If pool exceeds maxItems, stratify evenly across tiers so every tier keeps its distribution
  if (selected.length > maxItems) {
    const byT = { 1: [], 2: [], 3: [], 4: [], 5: [], 6: [], 7: [] };
    for (const s of selected) byT[s.tier].push(s);
    const ratios = { 1: 0.05, 2: 0.10, 3: 0.15, 4: 0.20, 5: 0.20, 6: 0.18, 7: 0.12 };
    const picked = [];
    for (let t = 1; t <= 7; t++) {
      const bucket = byT[t];
      const quota = Math.max(1, Math.round(maxItems * ratios[t]));
      if (bucket.length <= quota) {
        picked.push(...bucket);
      } else {
        const step = bucket.length / quota;
        for (let k = 0; k < quota; k++) {
          picked.push(bucket[Math.min(bucket.length - 1, Math.floor(k * step))]);
        }
      }
    }
    selected = picked.slice(0, maxItems);
  }

  for (const item of selected) {
    tiered[item.tier].push(item.clean);
    signalCounts[item.signal] = (signalCounts[item.signal] || 0) + 1;
  }

  return {
    tiered,
    signalCounts,
    usedBytesFallback: signalCounts.bytes_fallback > 0,
    total: selected.length
  };
}

async function classifyEntriesWithLiveMetrics(entries, maxItems = MAX_POOL_ITEMS) {
  const rawTitles = entries.map(e => e.rawTitle || e.clean);
  await fetchBatchedPageviewsAndProps(rawTitles, titleMetricsCache);

  const missingPvQids = [];
  for (const e of entries) {
    const m = titleMetricsCache.get(e.rawTitle || e.clean);
    if (m && m.pageviews === null && m.qid) {
      missingPvQids.push(m.qid);
    }
  }
  if (missingPvQids.length > 0) {
    await fetchBatchedWikidataSitelinks(missingPvQids, sitelinkCountCache);
  }

  const measured = entries.map((e) => {
    const m = titleMetricsCache.get(e.rawTitle || e.clean) || {};
    const qid = m.qid ? m.qid.toUpperCase() : null;
    const sitelinks = (qid && sitelinkCountCache.has(qid)) ? sitelinkCountCache.get(qid) : null;
    return {
      clean: e.clean,
      pageviews: typeof m.pageviews === 'number' ? m.pageviews : null,
      sitelinks: typeof sitelinks === 'number' ? sitelinks : null,
      bytes: typeof m.bytes === 'number' && m.bytes > 0 ? m.bytes : (Number(e.bytes) || 0)
    };
  });

  return classifyByPopularityPercentiles(measured, { maxItems });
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

async function collectSpecEntries(spec, maxPerSource = MAX_MEMBERS_PER_SOURCE) {
  const excludeSet = new Set((spec.excludeExact || []).map(normalizeKey));
  const seen = new Set();
  const entries = [];
  let fetchedAnyLive = false;

  for (const src of spec.sources) {
    try {
      const members = await fetchAllCategoryMembers(src.category, src.cmtype, maxPerSource);
      for (const m of members) {
        const clean = cleanWikiTitle(m.title, src.cmtype === 'subcat', excludeSet);
        if (!clean) continue;
        const norm = normalizeKey(clean);
        if (seen.has(norm)) continue;
        seen.add(norm);
        entries.push({ clean, rawTitle: src.cmtype === 'subcat' ? clean : m.title, bytes: m.length || 0 });
      }
      if (members.length > 0) fetchedAnyLive = true;
    } catch (err) {
      console.warn(`[generate-daily] Offline/hiba (${spec.id} / ${src.category}): ${err.message}`);
    }
  }

  return { entries, seen, fetchedAnyLive };
}

async function buildPools() {
  const wikiPools = {};
  const poolMeta = {};
  let livePoolCount = 0;

  for (let pi = 0; pi < POOL_SPECS.length; pi++) {
    const spec = POOL_SPECS[pi];
    if (pi === 0 || (pi + 1) % 10 === 0 || pi + 1 === POOL_SPECS.length) {
      console.log(`[generate-daily] Pools: ${pi + 1}/${POOL_SPECS.length} (${spec.id})...`);
    }
    const { entries, seen, fetchedAnyLive } = await collectSpecEntries(spec, MAX_MEMBERS_PER_SOURCE);
    let usedFallback = false;

    if (entries.length < 8) {
      usedFallback = true;
      for (const fb of spec.fallback) {
        const norm = normalizeKey(fb);
        if (!seen.has(norm)) {
          seen.add(norm);
          entries.push({ clean: fb, rawTitle: fb, bytes: 4000 });
        }
      }
    }

    if (fetchedAnyLive && !usedFallback) {
      livePoolCount += 1;
    }

    const result = usedFallback
      ? classifyByPopularityPercentiles(entries, { maxItems: MAX_POOL_ITEMS })
      : await classifyEntriesWithLiveMetrics(entries, MAX_POOL_ITEMS);

    wikiPools[spec.id] = result.tiered;
    poolMeta[spec.id] = {
      label: spec.label,
      count: result.total,
      rawCount: entries.length,
      live: fetchedAnyLive && !usedFallback,
      ranking: 'percentile',
      signalCounts: result.signalCounts,
      usedBytesFallback: usedFallback || result.usedBytesFallback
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

async function buildDynamicTopics() {
  const dynamicTopics = [];
  let liveTopics = 0;

  for (let ti = 0; ti < DYNAMIC_TOPIC_SPECS.length; ti++) {
    const spec = DYNAMIC_TOPIC_SPECS[ti];
    if (ti === 0 || (ti + 1) % 15 === 0 || ti + 1 === DYNAMIC_TOPIC_SPECS.length) {
      console.log(`[generate-daily] Dynamic topics: ${ti + 1}/${DYNAMIC_TOPIC_SPECS.length} (${spec.id})...`);
    }
    const { entries, fetchedAnyLive } = await collectSpecEntries(spec, MAX_DYNAMIC_MEMBERS_PER_SOURCE);
    if (fetchedAnyLive && entries.length >= 12) liveTopics += 1;

    // Seed with curated 7-tier baseline, then merge live Wikipedia members ranked by percentiles
    const seen = new Set();
    const byTier = { 1: [], 2: [], 3: [], 4: [], 5: [], 6: [], 7: [] };

    for (let t = 1; t <= 7; t++) {
      const items = (spec.tiers[t] || '').split('|').map(s => s.trim()).filter(Boolean);
      for (const item of items) {
        const nk = normalizeKey(item);
        if (!nk || seen.has(nk)) continue;
        seen.add(nk);
        byTier[t].push(item);
      }
    }

    if (entries.length > 0) {
      const liveUnique = [];
      for (const e of entries) {
        const nk = normalizeKey(e.clean);
        if (!nk || seen.has(nk)) continue;
        seen.add(nk);
        liveUnique.push(e);
      }
      if (liveUnique.length > 0) {
        const rankedLive = await classifyEntriesWithLiveMetrics(liveUnique, MAX_DYNAMIC_LIVE_ITEMS);
        for (let t = 1; t <= 7; t++) {
          for (const title of rankedLive.tiered[t]) {
            byTier[t].push(title);
          }
        }
      }
    }

    const tiersStrings = {};
    for (let t = 1; t <= 7; t++) {
      tiersStrings[t] = byTier[t].join('|');
    }

    dynamicTopics.push({
      id: spec.id,
      group: spec.group,
      topicTag: spec.topicTag || spec.id,
      isWikiTopic: true,
      harder: true,
      person: spec.person,
      prompt: spec.prompt,
      hint: spec.hint,
      wikiHints: spec.wikiHints,
      enWikiHints: spec.enWikiHints,
      tiers: tiersStrings,
      aliases: spec.aliases || {}
    });
  }

  return { dynamicTopics, liveTopics };
}

function pickTieredSubsetFromPool(tieredPool, count, seedStr) {
  const flat = [];
  for (let t = 1; t <= 7; t++) {
    const arr = tieredPool && Array.isArray(tieredPool[t]) ? tieredPool[t] : [];
    for (const title of arr) {
      flat.push({ title, tier: t });
    }
  }
  const picked = pickDeterministic(flat, count, seedStr);
  const out = {};
  for (const item of picked) {
    if (!out[item.tier]) out[item.tier] = [];
    out[item.tier].push(item.title);
  }
  return out;
}

function buildSchedule(wikiPools, dynamicTopics, startDayNum, existingDays) {
  const days = {};
  const poolIds = Object.keys(wikiPools);
  const lastUsedTopicDay = new Map();

  if (existingDays instanceof Map && existingDays.size > 0) {
    const sortedDayNums = [...existingDays.keys()].sort((a, b) => a - b);
    for (const d of sortedDayNums) {
      if (d >= startDayNum) continue;
      const dayObj = existingDays.get(d);
      if (!dayObj || !Array.isArray(dayObj.categories)) continue;
      for (const cat of dayObj.categories) {
        if (cat && cat.id && cat.isWikiTopic) {
          lastUsedTopicDay.set(cat.id, d);
        }
      }
    }
  }

  for (let offset = 0; offset < SCHEDULE_DAYS; offset++) {
    const dayNum = startDayNum + offset;
    const dateMeta = getDateMetaFromDayNumber(dayNum);

    const desiredDynamicCount = (dayNum % 2 === 0) ? 3 : 2;
    const shuffledTopics = pickDeterministic(dynamicTopics, dynamicTopics.length, `daily-topics:${dayNum}`);
    const eligibleTopics = shuffledTopics.filter(t => {
      const prev = lastUsedTopicDay.get(t.id);
      return prev === undefined || (dayNum - prev) >= 20;
    });
    const candidateTopics = eligibleTopics.length >= desiredDynamicCount ? eligibleTopics : shuffledTopics;
    const chosenTopics = [];
    const usedTopicGroups = new Set();
    const usedTopicTags = new Set();
    for (const t of candidateTopics) {
      if (usedTopicGroups.has(t.group)) continue;
      if (t.topicTag && usedTopicTags.has(t.topicTag)) continue;
      usedTopicGroups.add(t.group);
      if (t.topicTag) usedTopicTags.add(t.topicTag);
      chosenTopics.push(t);
      lastUsedTopicDay.set(t.id, dayNum);
      if (chosenTopics.length >= desiredDynamicCount) break;
    }
    const dynamicTopicIds = chosenTopics.map(t => t.id);

    const featuredIds = pickDeterministic(poolIds, 4, `daily-featured:${dayNum}`);
    const bonusWords = {};
    for (const pid of featuredIds) {
      bonusWords[pid] = pickTieredSubsetFromPool(wikiPools[pid], 14, `daily-bonus:${dayNum}:${pid}`);
    }

    const topicLabels = chosenTopics.map(t => t.prompt);
    const featuredLabels = featuredIds.map(id => POOL_SPECS.find(s => s.id === id)?.label || id);

    days[String(dayNum)] = {
      dayNum,
      date: dateMeta.iso,
      dateLabel: dateMeta.hu,
      dynamicTopicIds,
      featuredCategories: featuredIds,
      featuredTheme: topicLabels.join(' · '),
      bonusNote: `Napi Wikipédia-témák (${dateMeta.hu}): ${topicLabels.join(', ')} · Bővített témák: ${featuredLabels.join(', ')}`,
      bonusWords
    };
  }

  return days;
}

export { POOL_SPECS, DYNAMIC_TOPIC_SPECS };

async function main() {
  const args = process.argv.slice(2);
  const regenerateFuture = args.includes('--regenerate-future');
  const startDay = getDayNumberBudapest();

  const existingDays = readExistingDays();
  const { wikiPools, poolMeta, source, livePoolCount } = await buildPools();
  const { dynamicTopics, liveTopics } = await buildDynamicTopics();
  const days = buildSchedule(wikiPools, dynamicTopics, startDay, existingDays);

  const payload = {
    version: 4,
    generatedAt: new Date().toISOString(),
    source,
    ranking: 'pageviews-percentile-v1',
    startDayNum: startDay,
    scheduleDays: SCHEDULE_DAYS,
    poolMeta,
    wikiPools,
    dynamicTopics,
    days
  };

  fs.writeFileSync(OUT_FILE, JSON.stringify(payload, null, 2) + '\n', 'utf8');

  const dayResult = generateImmutableDays({
    dailyData: payload,
    startDay,
    endDay: startDay + HORIZON_FUTURE_DAYS,
    regenerateFuture
  });

  const totalItems = Object.values(poolMeta).reduce((acc, m) => acc + (m.count || 0), 0);
  const fallbackPools = Object.entries(poolMeta).filter(([, m]) => m.usedBytesFallback).map(([id]) => id);
  console.log(
    `[generate-daily] Kész: ${OUT_FILE}\n` +
    `  Forrás: ${source} (${livePoolCount}/${POOL_SPECS.length} élő pool, ${liveTopics}/${DYNAMIC_TOPIC_SPECS.length} élő dinamikus téma)\n` +
    `  Pool kategóriák: ${POOL_SPECS.length}, összesített tételek: ${totalItems} (bájtméret tartalékos poolok: ${fallbackPools.length})\n` +
    `  Dinamikus Wikipédia-témák: ${dynamicTopics.length}\n` +
    `  Ütemezett napok: #${startDay}..#${startDay + SCHEDULE_DAYS - 1}\n` +
    `  Változatlan határ: <= #${dayResult.immutableCutoff}\n` +
    `  Új napi fájlok (days/*.json): ${dayResult.createdDays.length} (összes: ${dayResult.totalDays}, utolsó: #${dayResult.latestDayNum})` +
    (regenerateFuture
      ? `\n  Újragenerált jövőbeli napok: ${dayResult.regeneratedDays.length}${dayResult.regeneratedDays.length > 0 ? ' (#' + dayResult.regeneratedDays.join(', #') + ')' : ''}`
      : '')
  );
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  main().catch(err => {
    console.error('[generate-daily] Váratlan hiba:', err);
    process.exitCode = 1;
  });
}
