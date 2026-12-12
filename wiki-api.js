(function (root) {
  'use strict';

  const WIKI_STORAGE_FALLBACK_KEY = 'meddig_wiki_enabled_v1';

  const WIKI_CATEGORY_HINTS = {
    // Magyarorszag (16)
    hu_varos: [
      'magyarorszag varosai', 'megye telepulesei', 'varmegye telepulesei',
      'magyarorszag telepulesei', 'megyei jogu varos', 'jarasi szekhely',
      'jaras szekhelye', 'megyeszekhely', 'varos magyarorszagon', 'magyar varos',
      'kozseg magyarorszagon', 'nagykozseg'
    ],
    hu_etel: [
      'magyar konyha', 'etel', 'etelek', 'sutemeny', 'desszert', 'leves',
      'foetel', 'gasztronomia', 'teszta', 'torta', 'pekaru', 'husos', 'hungarikum'
    ],
    hu_folyo_to: [
      'magyarorszag folyo', 'magyarorszag tavai', 'folyoviz', 'folyo', 'patak',
      'to', 'tavai', 'holtag', 'viztarozo', 'vizfolyas', 'mellekfolyo', 'csatorna',
      'alloviz', 'magyarorszagon'
    ],
    hu_zene: [
      'magyar zene', 'magyar egyuttes', 'magyar rock', 'magyar pop', 'magyar rapper',
      'magyar enekes', 'zenekar', 'egyuttes', 'enekes', 'zenesz', 'konnyuzenei',
      'dalszerzo', 'lemezlovas'
    ],
    hu_iro: [
      'magyar kolt', 'magyar iro', 'kolto', 'koltok', 'koltono', 'iro', 'irok',
      'irono', 'regenyiro', 'irodalom', 'dramairo', 'mufordito', 'esszeista'
    ],
    hu_film: [
      'magyar film', 'jatekfilm', 'filmsorozat', 'televizios sorozat',
      'televizios musor', 'rajzfilm', 'animacios film', 'mozifilm',
      'magyar vigjatek', 'dokumentumfilm', 'koprodukcios film'
    ],
    hu_sportolo: [
      'magyar sport', 'olimpiai bajnok', 'olimpikon', 'vilagbajnok',
      'europa-bajnok', 'labdarugo', 'uszo', 'vivo', 'kajak', 'kenu', 'atleta',
      'teniszez', 'kezilabdazo', 'vizilabdazo', 'tornasz', 'birkozo', 'okolvivo',
      'sportolo', 'valogatott', 'kerekparoz'
    ],
    hu_bp_varosresz: [
      'budapest varosresz', 'budapest kerulet', 'budapesti', 'kerulete',
      'varosresze', 'budapest egyik'
    ],
    hu_balaton: [
      'balaton', 'balatoni', 'balatonfelvidek', 'veszprem megye telepulesei',
      'somogy megye telepulesei', 'zala megye telepulesei',
      'veszprem varmegye telepulesei', 'somogy varmegye telepulesei',
      'zala varmegye telepulesei'
    ],
    hu_tortenelem: [
      'magyar tortenelem', 'magyar kiraly', 'erdelyi fejedelem', 'hadvezer',
      'allamferfi', 'politikus', 'szabadsagharc', 'nador', 'arpad-haz', 'arpad haz',
      'honfoglalas', 'kiralyno', 'fospan', 'kancellar', 'forradalmar', 'vertanu'
    ],
    hu_mese: [
      'magyar rajzfilm', 'babszinhaz', 'babfilm', 'mese', 'mesefigura',
      'mesehos', 'gyermekmusor', 'rajzfilmsorozat', 'animacios sorozat',
      'nepmese', 'kitalalt szereplo', 'kitalalt alak'
    ],
    hu_talalmany: [
      'magyar feltalalo', 'feltalalo', 'talalmany', 'fizikus', 'kemikus',
      'matematikus', 'mernok', 'tudomany', 'nobel-dijas', 'nobel dijas',
      'orvos', 'kutato', 'szabadalom'
    ],
    hu_bor: [
      'borvidek', 'szolofajta', 'magyar bor', 'szolo', 'boraszat', 'borok',
      'feherbor', 'vorosbor', 'aszu', 'bor', 'tokaji'
    ],
    hu_var_hegy: [
      'magyarorszag var', 'varak magyarorszagon', 'varrom', 'kastely',
      'hegycsucs', 'hegyseg', 'magyarorszag hegy', 'erdelyi var', 'magaslat',
      'kilato', 'kozepkori var', 'palota'
    ],
    hu_varmegye: [
      'varmegye', 'megyeje', 'tortenelmi varmegye', 'magyar kiralyi varmegye',
      'kozigazgatasi egyseg', 'megyeszekhely', 'szekelyszek', 'megye'
    ],
    hu_szinesz: [
      'magyar szinesz', 'szinesz', 'szineszno', 'szinmuvesz', 'szinhazi',
      'jaszai mari-dijas', 'jaszai mari dijas', 'kossuth-dijas', 'kossuth dijas',
      'szinkronszinesz', 'filmszinesz'
    ],

    // Altalanos (16)
    alt_eu_fovaros: [
      'fovaros', 'europai', 'europa', 'orszag fovarosa', 'allam fovarosa'
    ],
    alt_allat: [
      'allatfaj', 'emlos', 'hullo', 'hullok', 'keteltu', 'halak', 'rovar',
      'izeltlabu', 'puhatestu', 'gerinces', 'ragadozo', 'novenyevo',
      'madarfaj', 'madarak', 'allatvilag', 'allatok', 'eloleny'
    ],
    alt_gyumolcs_zoldseg: [
      'gyumolcs', 'zoldseg', 'bogyos', 'citrus', 'novenyfaj', 'termesztes',
      'eheto', 'fuszernoveny', 'gumos', 'huvelyes', 'kaposzta', 'retek',
      'salata', 'dinnye', 'alma', 'termes'
    ],
    alt_hangszer: [
      'hangszer', 'vonos', 'fuvos', 'utos', 'pengetos', 'billentyus',
      'zenei eszkoz', 'zeneeszkoz', 'elektrofon', 'aerofon', 'kordofon',
      'membranofon', 'idiofon'
    ],
    alt_szakma: [
      'foglalkozas', 'szakma', 'hivatas', 'mesterseg', 'munkakor',
      'tevekenyseg', 'iparag', 'egeszsegugyi', 'muszaki', 'kezmuves'
    ],
    alt_sportag: [
      'sportag', 'olimpiai sport', 'labdajatek', 'kuzdosport', 'vizisport',
      'teli sport', 'atletika', 'csapatsport', 'versenysport', 'sportok'
    ],
    alt_automarka: [
      'automarka', 'autogyarto', 'gepjarmu', 'szemelygepkocsi', 'autoipar',
      'gepkocsigyarto', 'jarmugyarto', 'sportauto', 'marka'
    ],
    alt_olasz_varos: [
      'olaszorszag varos', 'olasz varos', 'olaszorszag', 'kozseg olaszorszagban',
      'regio szekhelye', 'tartomany szekhelye', 'comune', 'olasz kikoto'
    ],
    alt_madar: [
      'madarfaj', 'madarak', 'madar', 'madarfajok', 'enekesmadar',
      'ragadozomadar', 'vizimadar', 'verebalaku', 'galamb', 'solyom',
      'bagoly', 'harkaly'
    ],
    alt_fa_virag: [
      'novenyfaj', 'virag', 'viragok', 'lombhullato', 'fenyo', 'fenyofelek',
      'disznoveny', 'cserje', 'cserjek', 'lombos', 'fafaj', 'viragos noveny',
      'gyogynoveny', 'novenyek', 'novenytan', 'fa'
    ],
    alt_testresz: [
      'testresz', 'szerv', 'anatomia', 'csont', 'izom', 'ideg', 'verer',
      'emberi test', 'erzekszerv', 'emeszto', 'legzo', 'keringes', 'mirigy',
      'szovet'
    ],
    alt_afrika_azsia: [
      'afrika orszag', 'azsia orszag', 'orszag afrika', 'orszag azsia',
      'kozel-kelet', 'delkelet-azsia', 'kelet-azsia', 'szuveren allam',
      'allam afrika', 'allam azsia', 'koztarsasag', 'kiralysag',
      'szultanatus', 'emirsegek', 'szigetallam'
    ],
    alt_konyha: [
      'konyhai eszkoz', 'konyhaeszkoz', 'haztartasi gep', 'evoeszkoz',
      'edeny', 'fozes', 'sutes', 'konyhatechnika', 'konyha', 'kisgep',
      'asztali eszkoz', 'kavefozo'
    ],
    alt_ruha: [
      'ruhadarab', 'ruhazat', 'viselet', 'oltozek', 'oltozkodes', 'labbeli',
      'fejfedo', 'kiegeszito', 'textil', 'nadrag', 'szoknya', 'kabat',
      'cipo', 'sapka'
    ],
    alt_del_amerika: [
      'del-amerika', 'del amerika', 'kozep-amerika', 'kozep amerika',
      'latin-amerika', 'latin amerika', 'brazilia', 'argentina', 'mexiko',
      'kolumbia', 'peru', 'chile', 'venezuela', 'ecuador', 'bolivia',
      'paraguay', 'uruguay', 'kuba', 'guatemala', 'honduras', 'nicaragua',
      'costa rica', 'panama', 'fovaros', 'varos', 'orszag'
    ],
    alt_eu_hegy_sziget: [
      'hegyseg', 'hegycsucs', 'sziget', 'szigetek', 'alpok', 'karpatok',
      'vulkan', 'hegy', 'foldkozi', 'adriai', 'egei', 'jon-tenger',
      'baltikum', 'skandinav', 'hegyvidek'
    ],

    // Jatekos (16)
    jat_strand: [
      'strand', 'furdo', 'nyaralas', 'uszoda', 'vizisport', 'napozas',
      'kemping', 'targy', 'eszkoz', 'ruhadarab', 'jatek', 'labda', 'viz',
      'ital', 'etel'
    ],
    jat_huto: [
      'elelmiszer', 'tejtermek', 'ital', 'felvagott', 'hus', 'etel', 'sajt',
      'szosz', 'izesito', 'zoldseg', 'gyumolcs', 'fustolt', 'konzerv',
      'desszert'
    ],
    jat_keresztnev: [
      'utonev', 'keresztnev', 'ferfinev', 'noinev', 'noi utonev',
      'ferfi utonev', 'magyar nevnap', 'nevnap', 'szemelynev'
    ],
    jat_videojatek: [
      'videojatek', 'szamitogepes jatek', 'konzoljatek', 'akciojatek',
      'szerepjatek', 'strategiai jatek', 'kalandjatek', 'szimulator',
      'jatekkarakter', 'videojatek-sorozat', 'jateksorozat', 'platformer'
    ],
    jat_karakter: [
      'kitalalt szereplo', 'kitalalt karakter', 'kitalalt alak',
      'irodalmi alak', 'filmszereplo', 'regenyhos', 'sorozatszereplo',
      'fohos', 'kepregeny', 'szereplo'
    ],
    jat_tarsas: [
      'tarsasjatek', 'kartyajatek', 'tablas jatek', 'szerencsejatek',
      'partijatek', 'kooperativ jatek', 'strategiai jatek', 'kartya', 'sakk'
    ],
    jat_szuperhos: [
      'szuperhos', 'szupergonosz', 'kepregeny', 'marvel', 'dc comics',
      'kitalalt szereplo', 'kitalalt karakter', 'mutans', 'szuperero',
      'gonosztevo'
    ],
    jat_fuszer: [
      'fuszer', 'fuszernoveny', 'izesito', 'gyogynoveny', 'aroma',
      'etelizesito', 'szosz', 'paprika', 'bors', 'csipos', 'illoolaj'
    ],
    jat_ital: [
      'ital', 'udito', 'koktel', 'szeszes', 'alkoholos', 'rovidital',
      'kave', 'tea', 'gyumolcsle', 'bor', 'sor', 'likor', 'pezsgo',
      'palinka', 'viz'
    ],
    jat_kozlekedes: [
      'kozlekedesi eszkoz', 'jarmu', 'kozlekedes', 'szallitoeszkoz',
      'repulogep', 'hajo', 'vasut', 'vonat', 'kerekpar', 'gepjarmu',
      'auto', 'busz', 'vizi jarmu', 'legi jarmu'
    ],
    jat_kutya: [
      'kutyafajta', 'kutyafajtak', 'kutya', 'pasztorkutya', 'vadaszkutya',
      'terrier', 'agar', 'juhaszkutya', 'haziallat', 'kutyak'
    ],
    jat_unnep: [
      'unnep', 'unnepnap', 'emleknap', 'vilagnap', 'nemzeti unnep',
      'egyhazi unnep', 'nepszokas', 'kereszteny unnep', 'fesztival',
      'jeles nap', 'munkaszuneti'
    ],
    jat_edesseg: [
      'edesseg', 'csokolade', 'cukorka', 'sutemeny', 'desszert', 'nasi',
      'snack', 'keksz', 'fagylalt', 'nyaloka', 'ragcsa', 'marcipan',
      'bonbon'
    ],
    jat_hobbi: [
      'hobbi', 'szabadidos', 'sport', 'gyujtes', 'muveszet', 'kezimunka',
      'barkacsolas', 'turazas', 'tevekenyseg', 'alkotas', 'szorakozas'
    ],
    jat_vilag_zenekar: [
      'zenekar', 'egyuttes', 'enekes', 'enekesno', 'rapper', 'zenesz',
      'rock', 'pop', 'metal', 'jazz', 'hiphop', 'elektronikus zene',
      'lemezlovas', 'dalszerzo', 'zenei'
    ],
    jat_nemzeti_park: [
      'nemzeti park', 'tajegyseg', 'termeszetvedelmi', 'tajvedelmi',
      'magyarorszag tajai', 'magyarorszag foldrajz', 'videk', 'hegyseg',
      'siksag', 'medence', 'dombsag', 'fennsik', 'nemzeti parkja'
    ],

    // Kviz (16)
    kviz_kemia: [
      'kemiai elem', 'periodusos rendszer', 'atomrendszam', 'vegyjel',
      'nemesgaz', 'alkalifem', 'halogen', 'atmenetifem', 'lantanoida',
      'aktinoida', 'radioaktiv', 'fem', 'nemfem'
    ],
    kviz_egitest: [
      'bolygo', 'torpebolygo', 'hold', 'holdja', 'csillag', 'csillagaszat',
      'naprendszer', 'ustokos', 'aszteroida', 'kisbolygo', 'galaxis',
      'exobolygo', 'szupernova', 'pulzar', 'fekete lyuk', 'egitest'
    ],
    kviz_istenseg: [
      'istenseg', 'isten', 'istenno', 'mitologia', 'gorog', 'romai',
      'egyiptomi', 'skandinav', 'german', 'mezopotamiai', 'kelta',
      'mitikus', 'alvilag', 'panteon'
    ],
    kviz_festo: [
      'festo', 'festomuvesz', 'szobrasz', 'grafikus', 'kepzomuvesz',
      'muvesz', 'reneszansz', 'barokk', 'impresszionista', 'festmeny',
      'szobor'
    ],
    kviz_zeneszerzo: [
      'zeneszerzo', 'komponista', 'karmester', 'klasszikus zene',
      'komolyzene', 'opera', 'szimfonia', 'barokk zene', 'romantikus zene',
      'zongoramuvesz', 'hegedumuvesz'
    ],
    kviz_tudos: [
      'tudos', 'feltalalo', 'fizikus', 'kemikus', 'matematikus',
      'biologus', 'csillagasz', 'mernok', 'orvos', 'kutato', 'filozofus',
      'tudomany', 'nobel-dijas', 'nobel dijas'
    ],
    kviz_dino: [
      'dinoszaurusz', 'oshullo', 'osleny', 'fosszilia', 'jura', 'kreta',
      'triasz', 'paleontologia', 'teropoda', 'szauropoda', 'pteroszaurusz',
      'kardfogu', 'mamut', 'kihalt'
    ],
    kviz_rendezo: [
      'filmrendezo', 'rendezo', 'forgatokonyviro', 'producer', 'filmes',
      'oscar-dijas', 'oscar dijas', 'filmmuvesz'
    ],
    kviz_nobel: [
      'nobel-dij', 'nobel dij', 'nobel-dijas', 'nobel dijas',
      'fizikai nobel', 'kemiai nobel', 'orvosi nobel', 'irodalmi nobel',
      'beke-nobel', 'bekenobel'
    ],
    kviz_epulet: [
      'epulet', 'epiteszet', 'muemlek', 'felhokarcolo', 'templom',
      'katedralis', 'szekesegyhaz', 'bazilika', 'palota', 'kastely',
      'var', 'hid', 'torony', 'muzeum', 'piramis', 'okori vilag',
      'vilagorokseg', 'emlekmu', 'latvanyossag'
    ],
    kviz_nyelv: [
      'nyelv', 'nyelvcsalad', 'holt nyelv', 'mesterseges nyelv',
      'hivatalos nyelv', 'indoeuropai', 'finnugor', 'szlav', 'roman nyelv',
      'german nyelv', 'nyelveszet', 'irasrendszer'
    ],
    kviz_penznem: [
      'penznem', 'valuta', 'fizetoeszkoz', 'penzegyseg', 'tortenelmi penz',
      'erme', 'bankjegy', 'aranypenz', 'ezustpenz', 'kriptovaluta',
      'iso 4217'
    ],
    kviz_asvany: [
      'asvany', 'kozet', 'dragako', 'feldragako', 'kristaly', 'vulkanikus',
      'uledekes', 'metamorf', 'szilikat', 'karbonat', 'oxid', 'geologia',
      'asvanytan', 'kozetfajta', 'erc'
    ],
    kviz_tech: [
      'programozasi nyelv', 'informatika', 'szoftver', 'hardver', 'tech',
      'technologiai', 'szamitastechnika', 'adatbazis', 'keretrendszer',
      'operacios rendszer', 'vallalat', 'elektronika',
      'mesterseges intelligencia'
    ],
    kviz_csata: [
      'csata', 'haboru', 'ostrom', 'utkozet', 'szabadsagharc',
      'forradalom', 'konfliktus', 'katonai', 'hadjarat', 'fegyverletetel',
      'diadal', 'hadtortenet'
    ],
    kviz_muveszet: [
      'muveszeti', 'iranyzat', 'korszak', 'stilus', 'irodalmi mufaj',
      'mufaj', 'filozofia', 'esztetika', 'festeszet', 'epiteszet',
      'irodalom', 'versforma', 'muveszet', 'izmus'
    ]
  };

  const PERSON_STOP_TOKENS = new Set([
    'szent', 'ifj', 'id', 'dr', 'kiraly', 'fejedelem', 'nagy', 'kis',
    'elvtars', 'ur', 'bacsi', 'nover', 'kapitany', 'prof', 'professzor',
    'jr', 'sr', 'de', 'da', 'van', 'von', 'del', 'la', 'el', 'al'
  ]);

  const PLACE_CATEGORIES = new Set([
    'hu_varos', 'hu_balaton', 'hu_bp_varosresz', 'alt_eu_fovaros',
    'alt_olasz_varos', 'alt_del_amerika', 'alt_afrika_azsia'
  ]);

  const PERSON_ALLOWED_NON_PERSON_CATS = new Set([
    'hu_zene', 'jat_vilag_zenekar', 'hu_mese', 'jat_karakter',
    'jat_szuperhos', 'jat_keresztnev', 'kviz_istenseg'
  ]);

  function getEngine() {
    return root.MeddigEngine || null;
  }

  function fallbackNormalize(str, stripArticle) {
    if (!str) return '';
    let s = String(str)
      .trim()
      .toLowerCase()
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
    if (stripArticle !== false) {
      const words = s.split(' ');
      if (words.length > 1 && (words[0] === 'a' || words[0] === 'az')) {
        s = words.slice(1).join(' ');
      }
    }
    return s;
  }

  function normText(str, stripArticle) {
    const engine = getEngine();
    if (engine && typeof engine.normalizeText === 'function') {
      return engine.normalizeText(str, stripArticle !== false);
    }
    return fallbackNormalize(str, stripArticle);
  }

  function editDistance(a, b) {
    const engine = getEngine();
    if (engine && typeof engine.levenshtein === 'function') {
      return engine.levenshtein(a, b);
    }
    if (a === b) return 0;
    const al = a.length;
    const bl = b.length;
    if (!al) return bl;
    if (!bl) return al;
    const prev = new Array(bl + 1);
    const curr = new Array(bl + 1);
    for (let j = 0; j <= bl; j++) prev[j] = j;
    for (let i = 1; i <= al; i++) {
      curr[0] = i;
      for (let j = 1; j <= bl; j++) {
        const cost = a.charCodeAt(i - 1) === b.charCodeAt(j - 1) ? 0 : 1;
        curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
      }
      for (let j = 0; j <= bl; j++) prev[j] = curr[j];
    }
    return prev[bl];
  }

  function getWikiKey() {
    const engine = getEngine();
    return (engine && engine.KEYS && engine.KEYS.WIKI_ENABLED) || WIKI_STORAGE_FALLBACK_KEY;
  }

  function isEnabled() {
    const engine = getEngine();
    if (engine && engine.SafeStorage && typeof engine.SafeStorage.getItem === 'function') {
      return engine.SafeStorage.getItem(getWikiKey()) !== '0';
    }
    try {
      if (typeof localStorage !== 'undefined') {
        return localStorage.getItem(getWikiKey()) !== '0';
      }
    } catch (_) {}
    return true;
  }

  function setEnabled(bool) {
    const enabled = Boolean(bool);
    const engine = getEngine();
    const val = enabled ? '1' : '0';
    if (engine && engine.SafeStorage && typeof engine.SafeStorage.setItem === 'function') {
      engine.SafeStorage.setItem(getWikiKey(), val);
    } else {
      try {
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem(getWikiKey(), val);
        }
      } catch (_) {}
    }
    return enabled;
  }

  function toggleEnabled() {
    return setEnabled(!isEnabled());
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

  function matchesHint(haystack, rawHint) {
    const nh = normText(rawHint, false);
    if (!nh) return false;
    if (nh.length <= 3) {
      return (' ' + haystack + ' ').includes(' ' + nh + ' ');
    }
    return haystack.includes(nh);
  }

  function isDisambiguationOrList(page) {
    if (!page || page.ns !== 0) return true;
    if (page.pageprops && Object.prototype.hasOwnProperty.call(page.pageprops, 'disambiguation')) {
      return true;
    }
    const titleNorm = normText(page.title || '', false);
    if (!titleNorm) return true;
    if (
      titleNorm.includes('egyertelmusito lap') ||
      titleNorm.endsWith(' listaja') ||
      titleNorm.endsWith(' listai')
    ) {
      return true;
    }
    const cats = Array.isArray(page.categories) ? page.categories : [];
    for (const c of cats) {
      const cNorm = normText(c && c.title ? c.title : '', false);
      if (cNorm.includes('egyertelmusito lap') || cNorm.includes(' listak')) {
        return true;
      }
    }
    const extractNorm = normText(page.extract || '', false);
    if (extractNorm.includes('egyertelmusito lap')) {
      return true;
    }
    return false;
  }

  function isWrongEntityType(cat, page, catText, extractText) {
    const combined = catText + ' ' + extractText;
    const isPersonBio =
      catText.includes('elo szemelyek') ||
      catText.includes('elhunyt szemelyek') ||
      catText.includes('szuletett szemelyek');

    if (!cat.person && !PERSON_ALLOWED_NON_PERSON_CATS.has(cat.id)) {
      if (isPersonBio) return true;
    }

    if (PLACE_CATEGORIES.has(cat.id)) {
      if (
        catText.includes('vasutallomas') ||
        catText.includes('vasutvonal') ||
        catText.includes('labdarugocsapat') ||
        catText.includes('zenei album') ||
        combined.includes('egy vasutallomas')
      ) {
        return true;
      }
    }

    if (cat.id === 'hu_varos') {
      const foreignHints = [
        'nemetorszag varosai', 'franciaorszag varosai', 'olaszorszag varosai',
        'spanyolorszag varosai', 'romania varosai', 'szlovakia varosai',
        'lengyelorszag varosai', 'ukrajna varosai', 'horvatorszag varosai',
        'ausztria varosai', 'amerikai egyesult allamok varosai'
      ];
      if (
        foreignHints.some(fh => catText.includes(fh)) &&
        !catText.includes('magyarorszag')
      ) {
        return true;
      }
    }

    return false;
  }

  function scoreTitleMatch(pageTitle, rawInput, isPerson) {
    const normInput = normText(rawInput, true);
    const normTitle = normText(pageTitle, true);
    const baseTitle = String(pageTitle || '').replace(/\s*\([^)]*\)\s*$/, '').trim();
    const normBase = normText(baseTitle, true);

    if (!normInput || !normBase) return 0;

    if (normTitle === normInput || normBase === normInput) {
      return 3;
    }

    if (isPerson) {
      const inputWords = normInput.split(' ').filter(Boolean);
      const titleWords = normBase.split(' ').filter(Boolean);
      if (
        inputWords.length === 2 &&
        titleWords.length === 2 &&
        inputWords[0] === titleWords[1] &&
        inputWords[1] === titleWords[0]
      ) {
        return 3;
      }
      if (inputWords.length === 1 && normInput.length >= 4 && !PERSON_STOP_TOKENS.has(normInput)) {
        if (titleWords[0] === normInput || titleWords[titleWords.length - 1] === normInput) {
          return 2;
        }
      }
    }

    if (normInput.length >= 5 && Math.abs(normBase.length - normInput.length) <= 2) {
      const d = editDistance(normBase, normInput);
      if (d <= 2 && (d <= 1 || normBase[0] === normInput[0] || normBase[1] === normInput[0])) {
        return 1;
      }
    }

    return 0;
  }

  function getPreviousMonthRange() {
    const now = new Date();
    const curYear = now.getUTCFullYear();
    const curMonth = now.getUTCMonth(); // 0..11
    const prevYear = curMonth === 0 ? curYear - 1 : curYear;
    const prevMonth = curMonth === 0 ? 11 : curMonth - 1;
    const lastDay = new Date(Date.UTC(prevYear, prevMonth + 1, 0)).getUTCDate();
    const mm = String(prevMonth + 1).padStart(2, '0');
    const dd = String(lastDay).padStart(2, '0');
    return {
      startStr: String(prevYear) + mm + '01',
      endStr: String(prevYear) + mm + dd
    };
  }

  async function fetchWithTimeout(url, timeoutMs) {
    const hasAbort = typeof AbortController === 'function';
    const controller = hasAbort ? new AbortController() : null;
    let timer = null;
    if (controller && typeof setTimeout === 'function') {
      timer = setTimeout(() => {
        try {
          controller.abort();
        } catch (_) {}
      }, timeoutMs);
    }
    try {
      const options = controller ? { signal: controller.signal } : {};
      const res = await fetch(url, options);
      return res;
    } finally {
      if (timer && typeof clearTimeout === 'function') {
        clearTimeout(timer);
      }
    }
  }

  async function lookupAnswer(cat, rawInput) {
    if (!isEnabled() || typeof fetch !== 'function') {
      return { ok: false, reason: 'disabled' };
    }
    const trimmed = String(rawInput || '').trim();
    if (!trimmed) {
      return { ok: false, reason: 'not_found' };
    }

    try {
      const searchUrl =
        'https://hu.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=' +
        encodeURIComponent(trimmed) +
        '&gsrlimit=4&prop=categories|extracts|info|pageprops&exintro=1&explaintext=1&exsentences=2&cllimit=30&format=json&origin=*';

      const searchResp = await fetchWithTimeout(searchUrl, 2400);
      if (!searchResp || !searchResp.ok) {
        return { ok: false, reason: 'offline' };
      }

      const data = await searchResp.json();
      const pagesObj = data && data.query && data.query.pages;
      if (!pagesObj || typeof pagesObj !== 'object') {
        return { ok: false, reason: 'not_found' };
      }

      const pages = Object.values(pagesObj).sort((a, b) => (a.index || 99) - (b.index || 99));
      const hints = WIKI_CATEGORY_HINTS[cat.id] || [];

      let bestCandidate = null;
      for (const page of pages) {
        if (isDisambiguationOrList(page)) continue;

        const titleScore = scoreTitleMatch(page.title, trimmed, Boolean(cat.person));
        if (titleScore <= 0) continue;

        const rawCatText = (Array.isArray(page.categories) ? page.categories : [])
          .map(c => (c && c.title ? String(c.title).replace(/^Kategória:/i, '') : ''))
          .join(' ');
        const catText = normText(rawCatText, false);
        const extractText = normText(page.extract || '', false);
        const combinedText = (catText + ' ' + extractText).trim();

        if (isWrongEntityType(cat, page, catText, extractText)) continue;

        const hintMatch = hints.length === 0 || hints.some(h => matchesHint(combinedText, h));
        if (!hintMatch) continue;

        if (
          !bestCandidate ||
          titleScore > bestCandidate.titleScore ||
          (titleScore === bestCandidate.titleScore && (page.index || 99) < (bestCandidate.page.index || 99))
        ) {
          bestCandidate = { page, titleScore };
        }
      }

      if (!bestCandidate) {
        return { ok: false, reason: 'not_found' };
      }

      const page = bestCandidate.page;
      const engine = getEngine();
      if (engine && typeof engine.checkConstraint === 'function' && cat.constraint) {
        const cCheck = engine.checkConstraint(page.title, cat.constraint);
        if (!cCheck.ok) {
          return {
            ok: false,
            reason: 'constraint_failed',
            constraintMsg: cCheck.msg,
            canonical: page.title
          };
        }
      }

      const articleSlug = encodeURIComponent(String(page.title).replace(/ /g, '_'));
      const wikiUrl = 'https://hu.wikipedia.org/wiki/' + articleSlug;
      const wikiExtract = String(page.extract || '').trim().replace(/\s+/g, ' ');

      let wikiViews = null;
      let tier = null;

      try {
        const range = getPreviousMonthRange();
        const pvUrl =
          'https://wikimedia.org/api/rest_v1/metrics/pageviews/per-article/hu.wikipedia/all-access/user/' +
          articleSlug +
          '/monthly/' +
          range.startStr +
          '/' +
          range.endStr;
        const pvResp = await fetchWithTimeout(pvUrl, 1200);
        if (pvResp && pvResp.ok) {
          const pvData = await pvResp.json();
          const items = pvData && Array.isArray(pvData.items) ? pvData.items : [];
          if (items.length > 0 && typeof items[0].views === 'number') {
            wikiViews = items.reduce((sum, it) => sum + (Number(it.views) || 0), 0);
            tier = mapViewsToTier(wikiViews);
          }
        }
      } catch (_) {}

      if (tier === null) {
        tier = mapLengthToTier(page.length || 0);
      }

      return {
        ok: true,
        canonical: page.title,
        tier,
        matchType: 'wiki',
        isWiki: true,
        wikiExtract,
        wikiViews,
        wikiUrl,
        note: 'Wikipédia alapján elfogadva'
      };
    } catch (_) {
      return { ok: false, reason: 'offline' };
    }
  }

  const MeddigWiki = {
    isEnabled,
    setEnabled,
    toggleEnabled,
    WIKI_CATEGORY_HINTS,
    lookupAnswer,
    mapViewsToTier,
    mapLengthToTier
  };

  root.MeddigWiki = MeddigWiki;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = MeddigWiki;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
