(function (root) {
  'use strict';

  const WIKI_STORAGE_FALLBACK_KEY = 'meddig_wiki_enabled_v1';

  const WIKI_CATEGORY_HINTS = {
    // Magyarorszag (20)
    hu_varos: [
      'magyarorszag varosai', 'megye telepulesei', 'varmegye telepulesei',
      'magyarorszag telepulesei', 'megyei jogu varos', 'jarasi szekhely',
      'jaras szekhelye', 'megyeszekhely', 'varos magyarorszagon', 'magyar varos'
    ],
    hu_etel: [
      'magyar konyha', 'etel', 'etelek', 'sutemeny', 'desszert', 'leves',
      'foetel', 'gasztronomia', 'teszta', 'torta', 'pekaru', 'hungarikum'
    ],
    hu_folyo_to: [
      'magyarorszag folyo', 'magyarorszag tavai', 'folyoviz', 'folyo magyarorszagon',
      'to magyarorszagon', 'patak', 'holtag', 'viztarozo', 'vizfolyas',
      'mellekfolyo', 'csatorna magyarorszagon', 'alloviz', 'a duna mellekfolyoja',
      'a tisza mellekfolyoja'
    ],
    hu_zene: [
      'magyar zene', 'magyar egyuttes', 'magyar rock', 'magyar pop', 'magyar rapper',
      'magyar enekes', 'magyar zenekar', 'konnyuzenei', 'magyar zenesz',
      'magyar dalszerzo', 'lemezlovas'
    ],
    hu_iro: [
      'magyar kolt', 'magyar iro', 'kolto', 'koltok', 'koltono', 'iro', 'irok',
      'irono', 'regenyiro', 'magyar irodalom', 'dramairo', 'mufordito', 'esszeista'
    ],
    hu_film: [
      'magyar film', 'jatekfilm', 'magyar filmsorozat', 'magyar televizio',
      'magyar rajzfilm', 'magyar animacios film', 'magyar vigjatek',
      'magyar dokumentumfilm', 'magyar filmek'
    ],
    hu_sportolo: [
      'magyar sport', 'olimpiai bajnok', 'magyar olimpikon', 'vilagbajnok',
      'europa-bajnok', 'magyar labdarugo', 'magyar uszo', 'magyar vivo',
      'magyar kajak', 'magyar kenu', 'magyar atleta', 'magyar valogatott', 'sportolo'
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
      'allamferfi', 'szabadsagharc', 'nador', 'arpad-haz', 'arpad haz',
      'honfoglalas', 'kiralyno', 'fospan', 'kancellar', 'forradalmar', 'vertanu'
    ],
    hu_mese: [
      'magyar rajzfilm', 'babszinhaz', 'babfilm', 'mesefigura',
      'mesehos', 'gyermekmusor', 'rajzfilmsorozat', 'animacios sorozat',
      'magyar nepmese', 'kitalalt szereplo'
    ],
    hu_talalmany: [
      'magyar feltalalo', 'feltalalo', 'talalmany', 'magyar fizikus', 'magyar kemikus',
      'magyar matematikus', 'magyar mernok', 'nobel-dijas', 'nobel dijas', 'szabadalom'
    ],
    hu_bor: [
      'borvidek', 'szolofajta', 'magyar bor', 'boraszat', 'borok',
      'feherbor', 'vorosbor', 'aszu', 'tokaji', 'magyarorszag borvidekei'
    ],
    hu_var_hegy: [
      'magyarorszag var', 'varak magyarorszagon', 'varrom', 'kastely magyarorszagon',
      'hegycsucs', 'hegyseg magyarorszagon', 'erdelyi var', 'magaslat',
      'kilato', 'kozepkori var'
    ],
    hu_varmegye: [
      'varmegye', 'megyeje', 'tortenelmi varmegye', 'magyar kiralyi varmegye',
      'kozigazgatasi egyseg', 'megyeszekhely', 'szekelyszek', 'magyarorszag megyei'
    ],
    hu_szinesz: [
      'magyar szinesz', 'szineszno', 'szinmuvesz', 'jaszai mari-dijas',
      'jaszai mari dijas', 'kossuth-dijas', 'szinkronszinesz', 'filmszinesz'
    ],
    hu_kiraly_hadvezer: [
      'magyar kiraly', 'magyarorszag uralkodo', 'erdelyi fejedelem', 'arpad-haz',
      'honfoglalas', 'hadvezer', 'nador', 'honvedtabornok', 'kuruc', 'vezer'
    ],
    hu_muemlek: [
      'muemlek', 'magyarorszag vilagorokseg', 'bazilika', 'szekesegyhaz',
      'apatsag', 'zsinagoga', 'templom', 'palota', 'kastely', 'emlekmu'
    ],
    hu_irodalmi_mu: [
      'magyar regeny', 'magyar drama', 'magyar irodalom', 'koltemeny', 'elbeszeles',
      'szinmu', 'eposz', 'tragedia', 'kotelezo olvasmany'
    ],
    hu_hataron_tul: [
      'erdely', 'szekelyfold', 'felvidek', 'vajdasag', 'karpatalja', 'partium',
      'muravidek', 'romania varosai', 'szlovakia varosai', 'szerbia telepulesei',
      'ukrajna telepulesei', 'tajegyseg'
    ],
    // Magyarorszag extra (22)
    hu_dunantul_varos: ['dunantul', 'magyarorszag varosai', 'megyei jogu varos', 'varos magyarorszagon', 'varmegye telepulesei'],
    hu_alfold_telepules: ['alfold', 'magyarorszag varosai', 'magyarorszag telepulesei', 'varmegye telepulesei', 'tiszantul'],
    hu_furdovaros: ['gyogyfurdo', 'termalfurdo', 'furdo', 'magyarorszag varosai', 'gyogyviz'],
    hu_etel_paprika_nelkul: ['magyar konyha', 'etel', 'sutemeny', 'desszert', 'leves', 'foetel'],
    hu_19sz_szemely: ['19. szazadi magyar', 'magyar politikus', 'magyar kolto', 'magyar iro', '1848', 'reformkor', 'szabadsagharc'],
    hu_hid_ter: ['budapest hidjai', 'budapest terei', 'budapest utcai', 'budapest', 'duna-hid'],
    hu_hegyseg_barlang: ['magyarorszag barlangjai', 'magyarorszag hegysegei', 'barlang', 'hegyseg', 'szurdok'],
    hu_hungarikum: ['hungarikum', 'nepmuveszet', 'hagyomany', 'magyar', 'porcelan', 'himzes'],
    hu_nepdal_opera: ['magyar nepdal', 'magyar opera', 'operett', 'dal', 'slager', 'magyar zene'],
    hu_szinhaz_muzeum: ['magyarorszag egyetemei', 'budapest muzeumai', 'magyarorszag szinhazai', 'egyetem', 'muzeum', 'szinhaz'],
    hu_autopalya_jarat: ['magyarorszag autopalyai', 'autopalya', 'fout', 'budapest metro', 'villamos', 'hev'],
    hu_ital_asvanyviz: ['asvanyviz', 'magyar bor', 'szolofajta', 'magyar sor', 'udito', 'palinka', 'ital'],
    hu_festo_epitesz: ['magyar festo', 'magyar szobrasz', 'magyar epitesz', 'festomuvesz', 'epiteszet'],
    hu_hazai_marka: ['magyar vallalat', 'magyar marka', 'gyarto', 'magyarorszag gazdasaga', 'elelmiszeripar'],
    hu_focista: ['magyar labdarugo', 'szovetsegi kapitany', 'aranycsapat', 'magyar valogatott', 'labdarugo'],
    hu_esemeny_korszak: ['magyar tortenelem', 'csata', 'forradalom', 'szabadsagharc', 'bekeszerzodes', 'korszak'],
    hu_oshonos_allat: ['magyar kutyafajta', 'oshonos', 'haziallat', 'magyar szurke', 'mangalica', 'lofajta'],
    hu_eszak_dunakanyar: ['dunakanyar', 'eszak-magyarorszag', 'borsod', 'heves', 'nograd', 'pest varmegye telepulesei'],
    hu_cukraszda_pekaru: ['sutemeny', 'pekaru', 'torta', 'fank', 'retes', 'magyar konyha', 'desszert'],
    hu_20sz_iro: ['20. szazadi magyar', 'magyar kolto', 'magyar iro', 'nyugat', 'irodalom'],
    hu_barokk_templom: ['bazilika', 'szekesegyhaz', 'apatsag', 'zsinagoga', 'templom', 'muemlek'],
    hu_magyar_zeneszerzo: ['magyar zeneszerzo', 'magyar karmester', 'magyar zongoramuvesz', 'magyar operaenekes', 'komolyzene'],

    // Altalanos (20)
    alt_eu_fovaros: [
      'europai orszagok fovarosai', 'fovaros', 'orszag fovarosa', 'allam fovarosa'
    ],
    alt_allat: [
      'allatfaj', 'emlos', 'hullo', 'hullok', 'keteltu', 'halak', 'rovar',
      'izeltlabu', 'puhatestu', 'gerinces', 'ragadozo', 'novenyevo',
      'madarfaj', 'allatvilag'
    ],
    alt_gyumolcs_zoldseg: [
      'gyumolcs', 'zoldseg', 'bogyos', 'citrus', 'novenyfaj', 'termesztes',
      'eheto', 'fuszernoveny', 'gumos', 'huvelyes', 'kaposzta'
    ],
    alt_hangszer: [
      'hangszer', 'vonos', 'fuvos', 'utos', 'pengetos', 'billentyus',
      'zenei eszkoz', 'elektrofon', 'aerofon', 'kordofon', 'membranofon', 'idiofon'
    ],
    alt_szakma: [
      'foglalkozas', 'szakma', 'hivatas', 'mesterseg', 'munkakor', 'iparag'
    ],
    alt_sportag: [
      'sportag', 'olimpiai sport', 'labdajatek', 'kuzdosport', 'vizisport',
      'teli sport', 'atletika', 'csapatsport', 'versenysport'
    ],
    alt_automarka: [
      'automarka', 'autogyarto', 'gepjarmugyarto', 'szemelygepkocsi',
      'autoipar', 'gepkocsigyarto', 'jarmugyarto', 'sportauto'
    ],
    alt_olasz_varos: [
      'olaszorszag varosai', 'olaszorszag telepulesei', 'olasz varos',
      'olaszorszag kozseg', 'kozseg olaszorszagban', 'regio szekhelye', 'tartomany szekhelye'
    ],
    alt_madar: [
      'madarfaj', 'madarak', 'madarfajok', 'enekesmadar', 'ragadozomadar',
      'vizimadar', 'verebalaku', 'galambfelek', 'solyomfelek', 'bagolyfelek', 'harkaly'
    ],
    alt_fa_virag: [
      'novenyfaj', 'viragos noveny', 'viragok', 'lombhullato', 'fenyofelek',
      'disznoveny', 'cserje', 'cserjek', 'fafaj', 'gyogynoveny', 'novenytan', 'lombos fa'
    ],
    alt_testresz: [
      'testresz', 'szerv', 'anatomia', 'csont', 'izom', 'ideg', 'verer',
      'emberi test', 'erzekszerv', 'emeszto', 'legzo', 'mirigy', 'szovet'
    ],
    alt_afrika_azsia: [
      'afrika orszagai', 'azsia orszagai', 'szuveren allam', 'kozel-kelet',
      'delkelet-azsia', 'kelet-azsia', 'allam afrikaban', 'allam azsiaban',
      'koztarsasag', 'kiralysag', 'szultanatus', 'szigetallam'
    ],
    alt_konyha: [
      'konyhai eszkoz', 'konyhaeszkoz', 'haztartasi gep', 'evoeszkoz',
      'fozoedeny', 'konyhatechnika', 'kisgep', 'kavefozo'
    ],
    alt_ruha: [
      'ruhadarab', 'ruhazat', 'viselet', 'oltozek', 'labbeli', 'fejfedo', 'ruhazas'
    ],
    alt_del_amerika: [
      'del-amerika', 'del amerika', 'kozep-amerika', 'kozep amerika',
      'latin-amerika', 'latin amerika', 'brazilia', 'argentina', 'mexiko',
      'kolumbia', 'peru', 'chile', 'venezuela', 'ecuador', 'bolivia',
      'paraguay', 'uruguay', 'kuba', 'guatemala', 'honduras', 'nicaragua',
      'costa rica', 'panama'
    ],
    alt_eu_hegy_sziget: [
      'hegyseg', 'hegycsucs', 'sziget', 'szigetek', 'alpok', 'karpatok',
      'vulkan', 'foldkozi-tenger', 'adriai-tenger', 'egei-tenger', 'jon-tenger', 'hegyvidek'
    ],
    alt_eu_folyo: [
      'europa folyo', 'folyo', 'folyoviz', 'vizfolyas', 'mellekfolyo',
      'folyam', 'torkollik', 'forrasa'
    ],
    alt_vilag_varos: [
      'egyesult allamok varosai', 'kanada varosai', 'japan varosai', 'kina varosai',
      'ausztralia varosai', 'india varosai', 'afrika varosai', 'azsia varosai',
      'nagyvaros', 'metropolisz', 'fovaros'
    ],
    alt_tenger_szoros: [
      'tenger', 'ocean', 'tengerszoros', 'szoros', 'tengerobol', 'beltenger',
      'csatorna', 'peremtenger', 'vizterulet'
    ],
    alt_vilagorokseg: [
      'vilagorokseg', 'unesco', 'muemlek', 'nemzeti park', 'okori varos',
      'romvaros', 'kulturterulet'
    ],
    // Altalanos extra (22)
    alt_nem_eu_orszag: ['europa orszagai', 'szuveren allam', 'koztarsasag', 'kiralysag', 'europa'],
    alt_szigetorszag: ['szigetallam', 'szigetorszag', 'szuveren allam', 'szigetcsoport', 'allam'],
    alt_labda_nelkul_sport: ['olimpiai sportag', 'sportag', 'atletika', 'uszas', 'kuzdosport', 'teli sport'],
    alt_nemzetkozi_etel: ['gasztronomia', 'konyha', 'etel', 'fogas', 'leves', 'desszert'],
    alt_sajtfajta: ['sajt', 'sajtok', 'tejtermek', 'francia sajtok', 'olasz sajtok'],
    alt_nemet_varos: ['nemetorszag varosai', 'ausztria varosai', 'nemet varos', 'osztrak varos', 'tartomany szekhelye'],
    alt_francia_spanyol_varos: ['franciaorszag varosai', 'spanyolorszag varosai', 'francia varos', 'spanyol varos', 'kozseg'],
    alt_tengeri_eloleny: ['halak', 'tengeri', 'emlos', 'puhatestu', 'rakok', 'capa', 'balna'],
    alt_rovar_pok: ['rovar', 'rovarok', 'pok', 'izeltlabu', 'bogar', 'lepke'],
    alt_sivatag_vulkan: ['sivatag', 'vulkan', 'tuzhany', 'kaldera', 'hegy'],
    alt_to_vizeses: ['to', 'tavai', 'vizeses', 'vizesesei', 'alloviz'],
    alt_teli_sport: ['teli sport', 'olimpiai sport', 'sieles', 'korcsolya', 'jegkorong'],
    alt_gyogynoveny: ['gyogynoveny', 'novenyfaj', 'tea', 'fuszernoveny', 'gyogytea'],
    alt_textil_anyag: ['textil', 'szovet', 'szal', 'ruhaipar', 'anyag', 'bor'],
    alt_szerszam: ['szerszam', 'keziszerszam', 'barkacs', 'gep', 'meroeszkoz'],
    alt_idojaras: ['meteorologia', 'idojaras', 'szel', 'csapadek', 'legkori jelenseg', 'vihar'],
    alt_legitarsasag_repter: ['legitarsasag', 'repuloter', 'legikozlekedes', 'repules'],
    alt_skandinav_balti: ['svedorszag varosai', 'norvegia varosai', 'dania varosai', 'finnorszag varosai', 'esztorszag varosai', 'lettorszag varosai', 'litvania varosai'],
    alt_vizisport_hajo: ['vizisport', 'hajo', 'hajotipus', 'vitorlas', 'evezes', 'vizi jarmu'],
    alt_usa_allam: ['egyesult allamok tagallamai', 'szovetsegi allam', 'amerikai egyesult allamok', 'tagallam'],
    alt_balkani_varos: ['horvatorszag varosai', 'szerbia varosai', 'romania varosai', 'csehorszag varosai', 'lengyelorszag varosai', 'szlovakia varosai', 'bulgaria varosai', 'gorogorszag varosai'],
    alt_hegyseg_vilag: ['hegyseg', 'hegycsucs', 'himalaja', 'andok', 'sziklas-hegyseg', 'hegy'],

    // Jatekos (20)
    jat_strand: [
      'strand', 'furdo', 'nyaralas', 'uszoda', 'vizisport', 'napozas',
      'kemping', 'naptej', 'torolkozo', 'gumimatrac', 'strandlabda'
    ],
    jat_huto: [
      'elelmiszer', 'tejtermek', 'felvagott', 'sajt', 'szosz',
      'izesito', 'zoldseg', 'gyumolcs', 'fustolt', 'konzerv', 'desszert'
    ],
    jat_keresztnev: [
      'utonev', 'keresztnev', 'ferfinev', 'noinev', 'noi utonev',
      'ferfi utonev', 'magyar nevnap', 'szemelynev'
    ],
    jat_videojatek: [
      'videojatek', 'szamitogepes jatek', 'konzoljatek', 'akciojatek',
      'szerepjatek', 'strategiai jatek', 'kalandjatek', 'szimulator',
      'videojatek-sorozat', 'platformer'
    ],
    jat_karakter: [
      'kitalalt szereplo', 'kitalalt karakter', 'kitalalt alak',
      'irodalmi alak', 'filmszereplo', 'regenyhos', 'sorozatszereplo',
      'fohos', 'kepregeny', 'szereplo'
    ],
    jat_tarsas: [
      'tarsasjatek', 'kartyajatek', 'tablas jatek', 'szerencsejatek',
      'partijatek', 'kooperativ jatek', 'strategiai jatek', 'sakk'
    ],
    jat_szuperhos: [
      'szuperhos', 'szupergonosz', 'kepregeny', 'marvel', 'dc comics',
      'kitalalt szereplo', 'kitalalt karakter', 'mutans', 'szuperero', 'gonosztevo'
    ],
    jat_fuszer: [
      'fuszer', 'fuszernoveny', 'etelizesito', 'gyogynoveny', 'aroma',
      'paprika', 'bors', 'illoolaj'
    ],
    jat_ital: [
      'ital', 'udito', 'koktel', 'szeszes', 'alkoholos', 'rovidital',
      'kave', 'tea', 'gyumolcsle', 'bor', 'sor', 'likor', 'pezsgo', 'palinka'
    ],
    jat_kozlekedes: [
      'kozlekedesi eszkoz', 'jarmu', 'kozlekedes', 'szallitoeszkoz',
      'repulogep', 'hajo', 'vasut', 'vonat', 'kerekpar', 'gepjarmu'
    ],
    jat_kutya: [
      'kutyafajta', 'kutyafajtak', 'kutya', 'pasztorkutya', 'vadaszkutya',
      'terrier', 'agar', 'juhaszkutya', 'kutyak'
    ],
    jat_unnep: [
      'unnep', 'unnepnap', 'emleknap', 'vilagnap', 'nemzeti unnep',
      'egyhazi unnep', 'nepszokas', 'kereszteny unnep', 'jeles nap'
    ],
    jat_edesseg: [
      'edesseg', 'csokolade', 'cukorka', 'sutemeny', 'desszert', 'nasi',
      'keksz', 'fagylalt', 'nyaloka', 'marcipan', 'bonbon'
    ],
    jat_hobbi: [
      'hobbi', 'szabadidos', 'gyujtes', 'kezimunka', 'barkacsolas', 'turazas', 'alkotas'
    ],
    jat_vilag_zenekar: [
      'zenekar', 'egyuttes', 'enekes', 'enekesno', 'rapper', 'zenesz',
      'rockegyuttes', 'popegyuttes', 'metalzenekar', 'jazz', 'hiphop',
      'elektronikus zene', 'lemezlovas', 'dalszerzo'
    ],
    jat_nemzeti_park: [
      'nemzeti park', 'tajegyseg', 'termeszetvedelmi', 'tajvedelmi',
      'magyarorszag tajai', 'magyarorszag foldrajz', 'nemzeti parkja'
    ],
    jat_oscar_film: [
      'film', 'jatekfilm', 'oscar-dijas', 'oscar dijas', 'mozifilm',
      'amerikai film', 'brit film', 'francia film', 'filmdrama', 'akciofilm'
    ],
    jat_sorozat: [
      'televizios sorozat', 'tevesorozat', 'minisorozat', 'websorozat',
      'szitkom', 'dramasorozat', 'animacios sorozat', 'netflix'
    ],
    jat_vilagirodalom: [
      'regeny', 'eposz', 'drama', 'szinmu', 'vilagirodalom',
      'elbeszeles', 'irodalmi mu', 'verseskotet', 'tragedia'
    ],
    jat_fociklub: [
      'labdarugocsapat', 'futballklub', 'sportegyesulet', 'labdarugo-szakosztaly',
      'fc', 'bajnokok ligaja', 'nb i', 'premier league', 'la liga', 'bundesliga', 'serie a'
    ],
    // Jatekos extra (22)
    jat_90es_film: ['film', 'jatekfilm', '199', 'amerikai film', 'mozifilm', 'filmdrama'],
    jat_2000es_film: ['film', 'jatekfilm', '200', 'amerikai film', 'mozifilm', 'filmdrama'],
    jat_animacios_film: ['animacios film', 'rajzfilm', 'pixar', 'disney', 'ghibli', 'dreamworks'],
    jat_scifi_fantasy: ['sci-fi', 'fantasy', 'franchise', 'regeny', 'filmsorozat', 'videojatek'],
    jat_kave_koktel: ['kave', 'koktel', 'ital', 'eszpresszo', 'likor'],
    jat_teszta_pizza: ['olasz konyha', 'teszta', 'pizza', 'etel', 'gasztronomia'],
    jat_macskafajta: ['macskafajta', 'macskafelek', 'nagymacska', 'ragadozo', 'macska'],
    jat_pop_enekes: ['enekes', 'enekesno', 'pop', 'rapper', 'zenesz', 'dalszerzo'],
    jat_f1_versenyzo: ['formula-1', 'autoversenyzo', 'versenypalya', 'konstruktor', 'nagydij'],
    jat_tenisz_kosar: ['teniszezo', 'kosarlabdazo', 'nba', 'grand slam', 'sportolo'],
    jat_szinesz_hollywood: ['amerikai szinesz', 'brit szinesz', 'szinesz', 'szineszno', 'oscar-dijas'],
    jat_sakk_kartya: ['kartyajatek', 'sakk', 'sakkbabu', 'poker', 'tarsasjatek'],
    jat_zenei_mufaj: ['zenei mufaj', 'tanc', 'tancstilus', 'zenei stilus', 'zene'],
    jat_ruhamarka: ['divatmarka', 'ruhazat', 'sportmarka', 'cipo', 'divathaz'],
    jat_tabor_tura: ['turazas', 'kemping', 'hegymaszas', 'felszereles', 'sator'],
    jat_iskola_targy: ['tantargy', 'oktatas', 'irodaszer', 'tanszer', 'iskola'],
    jat_butor_lakas: ['butor', 'lakberendezes', 'vilagitas', 'szoba', 'asztal', 'szek'],
    jat_mitikus_leny: ['mitologiai leny', 'kitalalt leny', 'mese', 'mitologia', 'sarkany'],
    jat_konzol_sorozat: ['jatekkonzol', 'videojatek-sorozat', 'videojatek', 'nintendo', 'playstation', 'xbox'],
    jat_vilag_fesztival: ['fesztival', 'zenei fesztival', 'filmfesztival', 'karneval', 'rendezveny'],
    jat_80as_film: ['film', 'jatekfilm', '198', 'amerikai film', 'mozifilm'],
    jat_konyvsorozat: ['regeny', 'konyvsorozat', 'kepregeny', 'irodalom', 'manga'],

    // Kviz (20)
    kviz_kemia: [
      'kemiai elem', 'periodusos rendszer', 'atomrendszam', 'vegyjel',
      'nemesgaz', 'alkalifem', 'halogen', 'atmenetifem', 'lantanoida', 'aktinoida'
    ],
    kviz_egitest: [
      'bolygo', 'torpebolygo', 'hold', 'holdja', 'csillag', 'csillagaszat',
      'naprendszer', 'ustokos', 'aszteroida', 'kisbolygo', 'galaxis',
      'exobolygo', 'szupernova', 'pulzar', 'fekete lyuk', 'egitest'
    ],
    kviz_istenseg: [
      'istenseg', 'isten', 'istenno', 'mitologia', 'gorog', 'romai',
      'egyiptomi', 'skandinav', 'german', 'mezopotamiai', 'kelta', 'mitikus', 'panteon'
    ],
    kviz_festo: [
      'festo', 'festomuvesz', 'szobrasz', 'grafikus', 'kepzomuvesz',
      'reneszansz', 'barokk', 'impresszionista', 'festmeny'
    ],
    kviz_zeneszerzo: [
      'zeneszerzo', 'komponista', 'karmester', 'klasszikus zene',
      'komolyzene', 'opera', 'szimfonia', 'barokk zene', 'romantikus zene'
    ],
    kviz_tudos: [
      'tudos', 'feltalalo', 'fizikus', 'kemikus', 'matematikus',
      'biologus', 'csillagasz', 'mernok', 'kutato', 'nobel-dijas', 'nobel dijas'
    ],
    kviz_dino: [
      'dinoszaurusz', 'oshullo', 'osleny', 'fosszilia', 'jura', 'kreta',
      'triasz', 'paleontologia', 'teropoda', 'szauropoda', 'pteroszaurusz', 'kihalt'
    ],
    kviz_rendezo: [
      'filmrendezo', 'rendezo', 'forgatokonyviro', 'producer',
      'oscar-dijas', 'oscar dijas', 'filmmuvesz'
    ],
    kviz_nobel: [
      'nobel-dij', 'nobel dij', 'nobel-dijas', 'nobel dijas',
      'fizikai nobel', 'kemiai nobel', 'orvosi nobel', 'irodalmi nobel', 'bekenobel'
    ],
    kviz_epulet: [
      'epulet', 'epiteszet', 'muemlek', 'felhokarcolo', 'templom',
      'katedralis', 'szekesegyhaz', 'bazilika', 'palota', 'kastely',
      'hid', 'torony', 'muzeum', 'piramis', 'vilagorokseg'
    ],
    kviz_nyelv: [
      'nyelv', 'nyelvcsalad', 'holt nyelv', 'mesterseges nyelv',
      'hivatalos nyelv', 'indoeuropai', 'finnugor', 'szlav', 'roman nyelv', 'nyelveszet'
    ],
    kviz_penznem: [
      'penznem', 'valuta', 'fizetoeszkoz', 'penzegyseg', 'tortenelmi penz',
      'erme', 'bankjegy', 'aranypenz', 'ezustpenz', 'kriptovaluta', 'iso 4217'
    ],
    kviz_asvany: [
      'asvany', 'kozet', 'dragako', 'feldragako', 'kristaly', 'vulkanikus',
      'uledekes', 'metamorf', 'szilikat', 'karbonat', 'oxid', 'geologia', 'asvanytan'
    ],
    kviz_tech: [
      'programozasi nyelv', 'informatika', 'szoftver', 'hardver',
      'technologiai', 'szamitastechnika', 'adatbazis', 'keretrendszer',
      'operacios rendszer', 'mesterseges intelligencia'
    ],
    kviz_csata: [
      'csata', 'haboru', 'ostrom', 'utkozet', 'szabadsagharc',
      'forradalom', 'katonai', 'hadjarat', 'hadtortenet'
    ],
    kviz_muveszet: [
      'muveszeti', 'iranyzat', 'korszak', 'stilus', 'irodalmi mufaj',
      'mufaj', 'esztetika', 'festeszet', 'versforma', 'izmus'
    ],
    kviz_birodalom: [
      'birodalom', 'torténelmi allam', 'tortenelmi allam', 'okori', 'civilizacio',
      'kiralysag', 'kalifatus', 'kaganatus', 'dinasztia', 'megszunt allamok'
    ],
    kviz_urkutatas: [
      'urhajozas', 'urhajos', 'asztronauta', 'urallomas', 'urszonda',
      'hordozoraketa', 'urrepules', 'urteleszkop', 'nasa', 'esa', 'holdraszallas'
    ],
    kviz_felfedezo: [
      'felfedezo', 'utazo', 'sarkkutato', 'tengeresz', 'expedicio',
      'hadvezer', 'foldrajzi felfedezes', 'vilagutazo'
    ],
    kviz_filozofus: [
      'filozofus', 'gondolkodo', 'kozgazdasz', 'filozofia', 'kozgazdasagtan',
      'etikaban', 'bolcselo', 'nobel-emlekdijas'
    ],
    // Kviz extra (22)
    kviz_orvostudomany: ['vitamin', 'orvostudomany', 'bakterium', 'virus', 'orvosi', 'betegseg'],
    kviz_matematika: ['matematika', 'geometria', 'tetel', 'szamelmelet', 'fuggveny', 'alakzat'],
    kviz_fizika_egyseg: ['mertekegyseg', 'fizika', 'si-egyseg', 'torveny', 'allando', 'elemi reszecske'],
    kviz_csillagkep: ['csillagkep', 'csillagaszat', 'galaxis', 'kod', 'fogyatkozas', 'csillag'],
    kviz_okori_varos: ['okori varos', 'romvaros', 'regeszeti', 'okor', 'vilagorokseg'],
    kviz_talalmany_vilag: ['talalmany', 'technika', 'feltalalas', 'eszkoz', 'gep', 'eljara'],
    kviz_hires_hajo: ['hajo', 'repulogep', 'csatahajo', 'vitorlas', 'hadihajo', 'utasgep'],
    kviz_klasszikus_iro: ['iro', 'kolto', 'dramairo', 'regenyiro', 'vilagirodalom', 'irodalom'],
    kviz_epiteszet_stilus: ['epiteszeti stilus', 'epitesz', 'epiteszet', 'korszak', 'muveszettortenet'],
    kviz_foldtani_kor: ['foldtani', 'geologiai', 'korszak', 'osleny', 'kihalt', 'paleontologia'],
    kviz_vallas_fogalom: ['vallas', 'szent konyv', 'egyhaz', 'keresztenyseg', 'iszlam', 'buddhizmus', 'teologia'],
    kviz_nemzetkozi_szerv: ['nemzetkozi szervezet', 'szerzodes', 'bekeszerzodes', 'ensz', 'egyezmeny', 'diplomacia'],
    kviz_hires_festmeny: ['festmeny', 'szobor', 'fresko', 'kepzomuveszet', 'muzeum'],
    kviz_zenei_fogalom: ['zeneelmelet', 'komolyzene', 'zenei fogalom', 'hangnem', 'opera', 'szimfonia'],
    kviz_biologia_sejt: ['biologia', 'sejt', 'genetika', 'hormon', 'enzim', 'biokemia'],
    kviz_foldrajzi_fogalom: ['foldrajz', 'tektonika', 'geologia', 'felszinforma', 'eghajlat', 'vizrajz'],
    kviz_kozepkori_uralkodo: ['csaszar', 'kiraly', 'uralkodo', 'hadvezer', 'kiralyno', 'dinasztia'],
    kviz_kemiai_vegyulet: ['kemiai vegyulet', 'sav', 'otvozet', 'vegyulet', 'molekula', 'kemia'],
    kviz_mitologiai_hos: ['mitologia', 'irodalmi alak', 'regenyhos', 'hos', 'eposz', 'kitalalt szereplo'],
    kviz_gazdasag_fogalom: ['kozgazdasagtan', 'penzugy', 'tozsde', 'gazdasag', 'bank', 'makrookonomia'],
    kviz_pszichologia: ['pszichologia', 'filozofia', 'iranyzat', 'szindroma', 'jelenseg', 'elmelet'],
    kviz_feltalalo_mernok: ['matematikus', 'informatikus', 'mernok', 'feltalalo', 'tudos', 'fizikus']
  };

  // English Wikipedia fallback category/extract hints (never used for hu_* or specifically Hungarian categories)
  const WIKI_EN_HINTS = {
    alt_eu_fovaros: ['capital', 'capitals in europe', 'capital city'],
    alt_allat: ['species', 'mammal', 'reptile', 'amphibian', 'animal', 'insect', 'carnivor'],
    alt_gyumolcs_zoldseg: ['fruit', 'vegetable', 'edible', 'cultivar', 'plant', 'berry', 'citrus'],
    alt_hangszer: ['musical instrument', 'percussion', 'string instrument', 'wind instrument', 'keyboard instrument'],
    alt_szakma: ['occupation', 'profession', 'job', 'craft', 'career'],
    alt_sportag: ['sport', 'olympic', 'athletics', 'martial art', 'team sport', 'watersport'],
    alt_automarka: ['automobile manufacturer', 'car manufacturer', 'automotive', 'motor vehicle', 'marque'],
    alt_olasz_varos: ['cities and towns in', 'comune', 'italy', 'italian city'],
    alt_madar: ['bird', 'birds', 'avian', 'passerine', 'raptor', 'waterfowl'],
    alt_fa_virag: ['tree', 'flower', 'plant', 'botanical', 'shrub', 'conifer', 'deciduous'],
    alt_testresz: ['anatomy', 'organ', 'bone', 'muscle', 'human body', 'nerve', 'artery'],
    alt_afrika_azsia: ['country in africa', 'country in asia', 'sovereign state', 'republic', 'kingdom'],
    alt_konyha: ['kitchen utensil', 'cookware', 'kitchen appliance', 'cutlery', 'cooking'],
    alt_ruha: ['clothing', 'garment', 'footwear', 'headgear', 'fashion accessory', 'apparel'],
    alt_del_amerika: ['south america', 'central america', 'latin america', 'brazil', 'argentina', 'mexico', 'colombia', 'peru', 'chile'],
    alt_eu_hegy_sziget: ['mountain', 'mountains of europe', 'island', 'islands of', 'alps', 'carpathians', 'volcano'],
    alt_eu_folyo: ['river in europe', 'rivers of', 'tributary', 'waterway'],
    alt_vilag_varos: ['city in', 'capital of', 'metropolitan area', 'municipality', 'cities in'],
    alt_tenger_szoros: ['sea', 'ocean', 'strait', 'gulf', 'bay', 'channel'],
    alt_vilagorokseg: ['world heritage site', 'unesco', 'ancient city', 'national park', 'monument'],
    jat_strand: ['beach', 'swimming', 'sunscreen', 'towel', 'inflatable', 'camping'],
    jat_huto: ['food', 'dairy', 'cheese', 'sauce', 'condiment', 'beverage', 'meat'],
    jat_videojatek: ['video game', 'action-adventure', 'role-playing', 'strategy game', 'platform game'],
    jat_karakter: ['fictional character', 'literary character', 'film character', 'protagonist', 'character'],
    jat_tarsas: ['board game', 'card game', 'tabletop game', 'strategy game', 'party game'],
    jat_szuperhos: ['superhero', 'supervillain', 'marvel comics', 'dc comics', 'comic book character'],
    jat_fuszer: ['spice', 'herb', 'seasoning', 'condiment', 'flavoring', 'chili'],
    jat_ital: ['drink', 'beverage', 'cocktail', 'alcoholic', 'beer', 'wine', 'tea', 'coffee', 'liqueur'],
    jat_kozlekedes: ['vehicle', 'transport', 'aircraft', 'ship', 'train', 'locomotive', 'bicycle'],
    jat_kutya: ['dog breed', 'dog breeds', 'hound', 'terrier', 'shepherd dog', 'companion dog'],
    jat_unnep: ['holiday', 'observance', 'festival', 'public holiday', 'celebration'],
    jat_edesseg: ['candy', 'chocolate', 'confectionery', 'dessert', 'biscuit', 'snack'],
    jat_hobbi: ['hobby', 'recreation', 'craft', 'leisure', 'collecting', 'outdoor activity'],
    jat_vilag_zenekar: ['band', 'musical group', 'singer', 'rapper', 'musician', 'songwriter', 'rock group'],
    jat_oscar_film: ['film', 'movie', 'academy award', 'directed by', 'cinema'],
    jat_sorozat: ['television series', 'tv series', 'sitcom', 'miniseries', 'animated series'],
    jat_vilagirodalom: ['novel', 'poem', 'play', 'tragedy', 'literature', 'epic'],
    jat_fociklub: ['football club', 'soccer club', 'fc', 'premier league', 'la liga', 'bundesliga', 'serie a'],
    kviz_kemia: ['chemical element', 'periodic table', 'atomic number', 'noble gas', 'alkali metal', 'halogen'],
    kviz_egitest: ['planet', 'dwarf planet', 'moon', 'star', 'galaxy', 'asteroid', 'comet', 'exoplanet'],
    kviz_istenseg: ['deity', 'god', 'goddess', 'mythology', 'greek', 'roman', 'egyptian', 'norse'],
    kviz_festo: ['painter', 'sculptor', 'artist', 'renaissance', 'baroque', 'impressionist'],
    kviz_zeneszerzo: ['composer', 'conductor', 'classical music', 'opera', 'symphony'],
    kviz_tudos: ['scientist', 'physicist', 'chemist', 'mathematician', 'inventor', 'biologist', 'astronomer'],
    kviz_dino: ['dinosaur', 'prehistoric', 'cretaceous', 'jurassic', 'triassic', 'paleontology', 'fossil'],
    kviz_rendezo: ['film director', 'filmmaker', 'screenwriter', 'academy award'],
    kviz_nobel: ['nobel laureate', 'nobel prize'],
    kviz_epulet: ['building', 'architecture', 'cathedral', 'skyscraper', 'palace', 'museum', 'bridge', 'tower'],
    kviz_nyelv: ['language', 'languages of', 'language family', 'extinct language', 'constructed language'],
    kviz_penznem: ['currency', 'currencies', 'coin', 'banknote', 'cryptocurrency', 'iso 4217'],
    kviz_asvany: ['mineral', 'rock', 'gemstone', 'crystal', 'igneous', 'metamorphic', 'geology'],
    kviz_tech: ['programming language', 'software', 'computing', 'operating system', 'database', 'technology company'],
    kviz_csata: ['battle of', 'siege of', 'war', 'military conflict', 'revolution'],
    kviz_muveszet: ['art movement', 'literary genre', 'architectural style', 'philosophy', 'aesthetic'],
    kviz_birodalom: ['empire', 'ancient civilization', 'former country', 'kingdom', 'dynasty', 'caliphate'],
    kviz_urkutatas: ['astronaut', 'cosmonaut', 'spacecraft', 'space mission', 'space probe', 'launch vehicle', 'space telescope'],
    kviz_felfedezo: ['explorer', 'navigator', 'polar exploration', 'voyager', 'military commander', 'general'],
    kviz_filozofus: ['philosopher', 'economist', 'philosophy', 'economics', 'thinker', 'logician'],
    // Extra EN hints
    alt_nem_eu_orszag: ['country in europe', 'sovereign state', 'republic', 'kingdom'],
    alt_szigetorszag: ['island country', 'sovereign state', 'archipelago'],
    alt_labda_nelkul_sport: ['olympic sport', 'athletics', 'swimming', 'martial art', 'winter sport'],
    alt_nemzetkozi_etel: ['dish', 'cuisine', 'food', 'soup', 'dessert'],
    alt_sajtfajta: ['cheese', 'cheeses', 'dairy'],
    alt_nemet_varos: ['city in germany', 'city in austria', 'town in germany', 'municipality in austria'],
    alt_francia_spanyol_varos: ['commune in france', 'city in spain', 'municipality in spain', 'france', 'spain'],
    alt_tengeri_eloleny: ['fish', 'marine', 'shark', 'whale', 'mollusc', 'crustacean'],
    alt_rovar_pok: ['insect', 'spider', 'beetle', 'butterfly', 'arthropod'],
    alt_sivatag_vulkan: ['desert', 'volcano', 'stratovolcano', 'caldera'],
    alt_to_vizeses: ['lake', 'waterfall', 'lakes of', 'waterfalls of'],
    alt_teli_sport: ['winter sport', 'skiing', 'skating', 'ice hockey'],
    alt_gyogynoveny: ['medicinal plant', 'herb', 'tea', 'botanical'],
    alt_textil_anyag: ['textile', 'fabric', 'fiber', 'cloth', 'leather'],
    alt_szerszam: ['tool', 'hand tool', 'power tool', 'measuring instrument'],
    alt_idojaras: ['weather', 'meteorology', 'wind', 'storm', 'precipitation'],
    alt_legitarsasag_repter: ['airline', 'airport', 'aviation'],
    alt_skandinav_balti: ['city in sweden', 'city in norway', 'city in denmark', 'city in finland', 'estonia', 'latvia', 'lithuania'],
    alt_vizisport_hajo: ['water sport', 'ship', 'boat', 'vessel', 'sailing'],
    alt_usa_allam: ['u.s. state', 'state of the united states', 'united states'],
    alt_balkani_varos: ['city in croatia', 'city in serbia', 'city in romania', 'city in poland', 'czech republic', 'slovakia', 'bulgaria', 'greece'],
    alt_hegyseg_vilag: ['mountain', 'mountain range', 'himalayas', 'andes', 'rocky mountains'],
    jat_90es_film: ['1990s film', 'film', 'directed by'],
    jat_2000es_film: ['2000s film', 'film', 'directed by'],
    jat_animacios_film: ['animated film', 'pixar', 'disney', 'studio ghibli'],
    jat_scifi_fantasy: ['science fiction', 'fantasy', 'franchise', 'media franchise'],
    jat_kave_koktel: ['coffee', 'cocktail', 'espresso', 'drink'],
    jat_teszta_pizza: ['pasta', 'pizza', 'italian cuisine'],
    jat_macskafajta: ['cat breed', 'felidae', 'big cat', 'feline'],
    jat_pop_enekes: ['singer', 'songwriter', 'musician', 'rapper', 'pop'],
    jat_f1_versenyzo: ['formula one', 'racing driver', 'constructor', 'circuit'],
    jat_tenisz_kosar: ['tennis player', 'basketball player', 'nba', 'grand slam'],
    jat_szinesz_hollywood: ['actor', 'actress', 'academy award', 'film'],
    jat_sakk_kartya: ['card game', 'chess', 'poker', 'chess piece'],
    jat_zenei_mufaj: ['music genre', 'dance', 'musical style'],
    jat_ruhamarka: ['clothing brand', 'fashion', 'footwear', 'sportswear'],
    jat_tabor_tura: ['camping', 'hiking', 'mountaineering', 'outdoor'],
    jat_iskola_targy: ['school subject', 'stationery', 'education'],
    jat_butor_lakas: ['furniture', 'interior', 'chair', 'table', 'lamp'],
    jat_mitikus_leny: ['mythical creature', 'legendary creature', 'folklore', 'mythology'],
    jat_konzol_sorozat: ['video game console', 'video game series', 'video game'],
    jat_vilag_fesztival: ['music festival', 'film festival', 'carnival', 'festival'],
    jat_80as_film: ['1980s film', 'film', 'directed by'],
    jat_konyvsorozat: ['book series', 'novel series', 'comic', 'manga'],
    kviz_orvostudomany: ['vitamin', 'medical', 'bacteria', 'virus', 'disease'],
    kviz_matematika: ['mathematics', 'geometry', 'theorem', 'number theory', 'shape'],
    kviz_fizika_egyseg: ['unit of measurement', 'si unit', 'physics', 'physical law', 'particle'],
    kviz_csillagkep: ['constellation', 'astronomy', 'galaxy', 'eclipse', 'nebula'],
    kviz_okori_varos: ['ancient city', 'archaeological site', 'ruins'],
    kviz_talalmany_vilag: ['invention', 'technology', 'device', 'machine'],
    kviz_hires_hajo: ['ship', 'aircraft', 'battleship', 'airliner', 'vessel'],
    kviz_klasszikus_iro: ['writer', 'novelist', 'poet', 'playwright', 'author'],
    kviz_epiteszet_stilus: ['architectural style', 'architect', 'architecture'],
    kviz_foldtani_kor: ['geological', 'period', 'era', 'prehistoric', 'extinct'],
    kviz_vallas_fogalom: ['religion', 'religious text', 'christianity', 'islam', 'buddhism', 'theology'],
    kviz_nemzetkozi_szerv: ['international organization', 'treaty', 'united nations', 'agreement'],
    kviz_hires_festmeny: ['painting', 'sculpture', 'fresco', 'artwork'],
    kviz_zenei_fogalom: ['music theory', 'classical music', 'musical term', 'opera', 'symphony'],
    kviz_biologia_sejt: ['biology', 'cell', 'genetics', 'hormone', 'enzyme', 'organelle'],
    kviz_foldrajzi_fogalom: ['geography', 'plate tectonics', 'landform', 'geology', 'climate'],
    kviz_kozepkori_uralkodo: ['emperor', 'king', 'queen', 'monarch', 'general'],
    kviz_kemiai_vegyulet: ['chemical compound', 'acid', 'alloy', 'molecule'],
    kviz_mitologiai_hos: ['mythological', 'literary character', 'hero', 'epic'],
    kviz_gazdasag_fogalom: ['economics', 'finance', 'stock market', 'macroeconomics'],
    kviz_pszichologia: ['psychology', 'philosophy', 'cognitive bias', 'syndrome'],
    kviz_feltalalo_mernok: ['mathematician', 'computer scientist', 'engineer', 'inventor']
  };

  const EN_DISALLOWED_IDS = new Set(['jat_nemzeti_park', 'jat_keresztnev']);

  const PERSON_STOP_TOKENS = new Set([
    'szent', 'ifj', 'id', 'dr', 'kiraly', 'fejedelem', 'nagy', 'kis',
    'elvtars', 'ur', 'bacsi', 'nover', 'kapitany', 'prof', 'professzor',
    'jr', 'sr', 'de', 'da', 'van', 'von', 'del', 'la', 'el', 'al'
  ]);

  const PLACE_CATEGORIES = new Set([
    'hu_varos', 'hu_balaton', 'hu_bp_varosresz', 'hu_hataron_tul',
    'alt_eu_fovaros', 'alt_olasz_varos', 'alt_del_amerika',
    'alt_afrika_azsia', 'alt_vilag_varos'
  ]);

  const PERSON_ALLOWED_NON_PERSON_CATS = new Set([
    'hu_zene', 'jat_vilag_zenekar', 'hu_mese', 'jat_karakter',
    'jat_szuperhos', 'jat_keresztnev', 'kviz_istenseg', 'kviz_urkutatas'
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
      if (words.length > 1 && (words[0] === 'a' || words[0] === 'az' || words[0] === 'the')) {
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
    if (engine && typeof engine.damerauLevenshtein === 'function') {
      return engine.damerauLevenshtein(a, b);
    }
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

  function mapEnViewsToTier(views) {
    const v = Number(views) || 0;
    if (v >= 250000) return 1;
    if (v >= 100000) return 2;
    if (v >= 40000) return 3;
    if (v >= 15000) return 4;
    if (v >= 5000) return 5;
    if (v >= 1500) return 6;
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

  function mapEnLengthToTier(bytes) {
    const len = Number(bytes) || 0;
    if (len >= 110000) return 1;
    if (len >= 65000) return 2;
    if (len >= 38000) return 3;
    if (len >= 20000) return 4;
    if (len >= 10000) return 5;
    if (len >= 4500) return 6;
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

  function isDisambiguationOrList(page, lang) {
    if (!page || page.ns !== 0 || Object.prototype.hasOwnProperty.call(page, 'missing')) return true;
    if (page.pageprops && Object.prototype.hasOwnProperty.call(page.pageprops, 'disambiguation')) {
      return true;
    }
    const titleNorm = normText(page.title || '', false);
    if (!titleNorm) return true;
    if (
      titleNorm.includes('egyertelmusito lap') ||
      titleNorm.endsWith(' listaja') ||
      titleNorm.endsWith(' listai') ||
      titleNorm.includes('disambiguation') ||
      titleNorm.startsWith('list of ') ||
      titleNorm.startsWith('lists of ')
    ) {
      return true;
    }
    const cats = Array.isArray(page.categories) ? page.categories : [];
    for (const c of cats) {
      const cNorm = normText(c && c.title ? c.title : '', false);
      if (
        cNorm.includes('egyertelmusito lap') ||
        cNorm.includes(' listak') ||
        cNorm.includes('disambiguation pages') ||
        cNorm.includes('lists of ')
      ) {
        return true;
      }
    }
    const extractNorm = normText(page.extract || '', false);
    if (
      extractNorm.includes('egyertelmusito lap') ||
      (lang === 'en' && extractNorm.includes('may refer to'))
    ) {
      return true;
    }
    return false;
  }

  function isWrongEntityType(cat, page, catText, extractText, lang) {
    const combined = catText + ' ' + extractText;
    const isPersonBio = lang === 'en'
      ? (catText.includes('living people') || catText.includes(' deaths') || catText.includes(' births'))
      : (catText.includes('elo szemelyek') || catText.includes('elhunyt szemelyek') || catText.includes('szuletett szemelyek'));

    if (!cat.person && !PERSON_ALLOWED_NON_PERSON_CATS.has(cat.id)) {
      if (isPersonBio) return true;
    }

    if (PLACE_CATEGORIES.has(cat.id)) {
      if (
        catText.includes('vasutallomas') ||
        catText.includes('vasutvonal') ||
        catText.includes('labdarugocsapat') ||
        catText.includes('zenei album') ||
        catText.includes('railway stations') ||
        catText.includes('football clubs') ||
        catText.includes('albums') ||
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

  const WIKIDATA_TOPIC_CLAIMS = {
    city: { p31: ['Q515', 'Q1549591', 'Q486972', 'Q3957', 'Q532', 'Q15284', 'Q5119'], p17Hu: true },
    capital: { p31: ['Q5119', 'Q515', 'Q1549591'] },
    country: { p31: ['Q6256', 'Q3624078', 'Q7275'] },
    island: { p31: ['Q23442', 'Q33837', 'Q112099'] },
    water: { p31: ['Q4022', 'Q23397', 'Q355304', 'Q47521', 'Q34038'] },
    sea: { p31: ['Q165', 'Q9430', 'Q37901', 'Q1322134', 'Q39594'] },
    mountain: { p31: ['Q8502', 'Q46831', 'Q8072'] },
    landform: { p31: ['Q8072', 'Q8514', 'Q8502', 'Q46831'] },
    film: { p31: ['Q11424', 'Q24869', 'Q202866'] },
    animation: { p31: ['Q202866', 'Q11424', 'Q1107', 'Q21198342'] },
    series: { p31: ['Q5398426', 'Q15416', 'Q581714'] },
    gaming: { p31: ['Q7889', 'Q7058673', 'Q8076'] },
    football: { p31: ['Q476028', 'Q847017', 'Q6979593'], p106: ['Q937857', 'Q628099'] },
    music: { p31: ['Q215380', 'Q5741069', 'Q5'], p106: ['Q177220', 'Q639669', 'Q36834'] },
    classical_music: { p31: ['Q5', 'Q1344', 'Q9734', 'Q105543609'], p106: ['Q36834', 'Q158852'] },
    literature: { p31: ['Q5'], p106: ['Q36180', 'Q49757', 'Q6625963', 'Q214917'] },
    book: { p31: ['Q7725634', 'Q571', 'Q8261', 'Q25379'] },
    actor: { p31: ['Q5'], p106: ['Q33999', 'Q10800557', 'Q2259451'] },
    director: { p31: ['Q5'], p106: ['Q2526255', 'Q3455803'] },
    sport: { p31: ['Q349', 'Q31629', 'Q5'], p106: ['Q2066131', 'Q10843402', 'Q10871364', 'Q10833314', 'Q3665646'] },
    scientist: { p31: ['Q5'], p106: ['Q901', 'Q169470', 'Q593644', 'Q170790', 'Q205375', 'Q81096'] },
    nobel: { p31: ['Q5'], p106: ['Q901', 'Q169470', 'Q593644', 'Q36180'] },
    philosopher: { p31: ['Q5'], p106: ['Q4964182', 'Q188094'] },
    art: { p31: ['Q5'], p106: ['Q1028181', 'Q1281618', 'Q42973'] },
    royalty: { p31: ['Q5'], p106: ['Q116', 'Q82955', 'Q189290'] },
    history_person: { p31: ['Q5'], p106: ['Q82955', 'Q116', 'Q189290', 'Q36180'] },
    explorer: { p31: ['Q5'], p106: ['Q11900058', 'Q189290'] },
    chemistry: { p31: ['Q11344', 'Q11173'] },
    food: { p31: ['Q746549', 'Q2095', 'Q19861951'] },
    superhero: { p31: ['Q1114461', 'Q15632617', 'Q95074'] },
    character: { p31: ['Q95074', 'Q15632617', 'Q15773317'] },
    castle: { p31: ['Q23413', 'Q751876', 'Q16560'] },
    monument: { p31: ['Q4989906', 'Q16970', 'Q23413', 'Q9259', 'Q16560'] },
    battle: { p31: ['Q178561', 'Q198', 'Q188055'] },
    empire: { p31: ['Q48349', 'Q3024240', 'Q417175'] },
    space: { p31: ['Q634', 'Q2537', 'Q523', 'Q40218', 'Q26529', 'Q8928'] },
    animal: { p31: ['Q16521'] },
    bird: { p31: ['Q16521'] },
    dog: { p31: ['Q39367'] },
    plant: { p31: ['Q16521'] },
    dino: { p31: ['Q16521', 'Q23038290'] },
    language: { p31: ['Q34770', 'Q33742', 'Q1288568', 'Q33215'] },
    currency: { p31: ['Q8142'] },
    boardgame: { p31: ['Q131436', 'Q11410'] }
  };

  const lookupCache = new Map();
  let wikiProxyAvailable = null; // null = auto, true = use /api/wiki-proxy, false = direct
  let rarityApiAvailable = null; // null = auto, true = available, false = unavailable

  function clearCache() {
    lookupCache.clear();
  }

  function resetApiAvailability() {
    wikiProxyAvailable = null;
    rarityApiAvailable = null;
  }

  function stripTitleParens(title) {
    const engine = getEngine();
    if (engine && typeof engine.stripParens === 'function') {
      return engine.stripParens(title);
    }
    return String(title || '').replace(/\s*\([^)]*\)\s*$/, '').trim();
  }

  function normalizeTitleNumerals(str) {
    const engine = getEngine();
    if (engine && typeof engine.normalizeNumerals === 'function') {
      return engine.normalizeNumerals(str);
    }
    return str;
  }

  function scoreTitleMatch(pageTitle, rawInput, isPerson, wasRedirected, matchedByAlias) {
    const normInput = normText(rawInput, true);
    const normTitle = normText(pageTitle, true);
    const baseTitle = stripTitleParens(pageTitle);
    const normBase = normText(baseTitle, true);

    if (!normInput || !normBase) return 0;

    if (matchedByAlias || wasRedirected) {
      return 3;
    }

    if (normTitle === normInput || normBase === normInput) {
      return 3;
    }

    const numInput = normalizeTitleNumerals(normInput);
    const numBase = normalizeTitleNumerals(normBase);
    if (numInput && numBase && numInput === numBase) {
      return 3;
    }

    const compactInput = normInput.replace(/\s+/g, '');
    const compactBase = normBase.replace(/\s+/g, '');
    if (compactInput.length >= 4 && compactInput === compactBase) {
      return 3;
    }

    const engine = getEngine();
    if (engine && typeof engine.stripCategorySuffixes === 'function') {
      const strippedIn = engine.stripCategorySuffixes(normInput, { person: isPerson });
      if (strippedIn.includes(normBase) || strippedIn.includes(numBase)) {
        return 3;
      }
      const strippedTitle = engine.stripCategorySuffixes(normBase, { person: isPerson });
      if (strippedTitle.includes(normInput) || strippedTitle.includes(numInput)) {
        return 3;
      }
    }

    const inputWords = normInput.split(' ').filter(Boolean);
    const titleWords = normBase.split(' ').filter(Boolean);

    if (isPerson) {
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

    // Multi-word token containment ("istvan kiraly" -> "i istvan magyar kiraly")
    if (inputWords.length >= 2 && titleWords.length >= inputWords.length) {
      const titleWordSet = new Set(titleWords);
      const sigWords = inputWords.filter(w => w.length >= 3);
      if (sigWords.length >= 2 && sigWords.every(w => titleWordSet.has(w))) {
        return 2;
      }
    }

    if (normInput.length >= 5 && Math.abs(normBase.length - normInput.length) <= 2) {
      const d = editDistance(normBase, normInput);
      const maxLen = Math.max(normBase.length, normInput.length);
      if (d <= 1 && (1 - d / maxLen) >= 0.75 && (normBase[0] === normInput[0] || normBase[1] === normInput[0])) {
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

  async function fetchWithTimeout(url, timeoutMs, fetchOpts) {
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
      const options = Object.assign({}, fetchOpts || {});
      if (controller) options.signal = controller.signal;
      const res = await fetch(url, options);
      return res;
    } finally {
      if (timer && typeof clearTimeout === 'function') {
        clearTimeout(timer);
      }
    }
  }

  function isHttpOriginContext() {
    return Boolean(
      typeof window !== 'undefined' &&
      window.location &&
      typeof window.location.protocol === 'string' &&
      /^https?:$/i.test(window.location.protocol)
    );
  }

  async function fetchWikimediaJson(targetUrl, timeoutMs) {
    // Prefer same-origin EU Cloudflare Worker proxy when running over HTTP(S), with automatic silent fallback
    if (isHttpOriginContext() && wikiProxyAvailable !== false) {
      const proxyUrl = '/api/wiki-proxy?url=' + encodeURIComponent(targetUrl);
      try {
        const pResp = await fetchWithTimeout(proxyUrl, Math.min(timeoutMs, 2000));
        const ct = (pResp && pResp.headers && typeof pResp.headers.get === 'function')
          ? String(pResp.headers.get('content-type') || '')
          : 'application/json';
        if (pResp && pResp.ok && ct.toLowerCase().includes('json')) {
          wikiProxyAvailable = true;
          const data = await pResp.json();
          return { ok: true, data, viaProxy: true };
        }
        if (!pResp || pResp.status === 404 || pResp.status === 405 || pResp.status === 501 || pResp.status === 503 || !ct.toLowerCase().includes('json')) {
          wikiProxyAvailable = false;
        }
      } catch (_) {
        wikiProxyAvailable = false;
      }
    }

    try {
      const directResp = await fetchWithTimeout(targetUrl, timeoutMs);
      if (directResp && directResp.ok) {
        const data = await directResp.json();
        return { ok: true, data, viaProxy: false };
      }
      return { ok: false, data: null, viaProxy: false };
    } catch (_) {
      return { ok: false, data: null, viaProxy: false };
    }
  }

  function extractClaimQids(entity, propId) {
    const out = [];
    const list = entity && entity.claims && Array.isArray(entity.claims[propId])
      ? entity.claims[propId]
      : [];
    for (const stmt of list) {
      const id = stmt && stmt.mainsnak && stmt.mainsnak.datavalue && stmt.mainsnak.datavalue.value && stmt.mainsnak.datavalue.value.id;
      if (typeof id === 'string') out.push(id);
    }
    return out;
  }

  function wikidataClaimsMatchCategory(cat, entity) {
    if (!cat || !entity || !entity.claims) return false;
    const rule = cat.topicTag ? WIKIDATA_TOPIC_CLAIMS[cat.topicTag] : null;
    if (!rule) return false;

    const p31 = extractClaimQids(entity, 'P31').concat(extractClaimQids(entity, 'P279'));
    const p17 = extractClaimQids(entity, 'P17');
    const p106 = extractClaimQids(entity, 'P106');

    if (String(cat.id || '').startsWith('hu_') && rule.p17Hu) {
      if (p17.length > 0 && !p17.includes('Q28')) return false;
    }

    if (Array.isArray(rule.p106) && rule.p106.length > 0) {
      if (p106.some(q => rule.p106.includes(q))) return true;
    }
    if (Array.isArray(rule.p31) && rule.p31.length > 0) {
      // For person categories that specify p106, require occupation match rather than bare Q5 (human)
      const p31Targets = (cat.person && Array.isArray(rule.p106) && rule.p106.length > 0)
        ? rule.p31.filter(q => q !== 'Q5')
        : rule.p31;
      if (p31Targets.some(q => p31.includes(q))) return true;
    }
    return false;
  }

  async function fetchWikidataEntities(qids) {
    const cleanIds = (Array.isArray(qids) ? qids : []).filter(q => /^Q\d+$/i.test(String(q || ''))).slice(0, 5);
    if (cleanIds.length === 0) return { networkOk: false, entities: {} };
    const url =
      'https://www.wikidata.org/w/api.php?action=wbgetentities&ids=' +
      encodeURIComponent(cleanIds.join('|')) +
      '&props=claims|sitelinks|labels|aliases&languages=hu|en&format=json&origin=*';
    const res = await fetchWikimediaJson(url, 2200);
    if (!res.ok || !res.data || !res.data.entities) {
      return { networkOk: res.ok, entities: {} };
    }
    return { networkOk: true, entities: res.data.entities };
  }

  function evaluateWikiPages(lang, cat, trimmed, hints, data, isDirectQuery, options) {
    const opts = options || {};
    const pagesObj = data && data.query && data.query.pages;
    if (!pagesObj || typeof pagesObj !== 'object') {
      return { best: null, rejectedTitle: null, rejectedPage: null };
    }

    const redirectedTargets = new Set();
    if (isDirectQuery && Array.isArray(data.query.redirects)) {
      for (const r of data.query.redirects) {
        if (r && r.to) redirectedTargets.add(r.to);
      }
    }

    const pages = Object.values(pagesObj).sort((a, b) => (a.index || 99) - (b.index || 99));
    let best = null;
    let rejectedTitle = null;
    let rejectedPage = null;
    const catPrefixRe = lang === 'en' ? /^Category:/i : /^Kategória:/i;

    for (const page of pages) {
      if (isDisambiguationOrList(page, lang)) continue;

      const wasRedirected = isDirectQuery && redirectedTargets.has(page.title);
      const titleScore = scoreTitleMatch(
        page.title,
        trimmed,
        Boolean(cat.person),
        wasRedirected,
        Boolean(opts.matchedByAlias)
      );
      if (titleScore <= 0) continue;

      const rawCatText = (Array.isArray(page.categories) ? page.categories : [])
        .map(c => (c && c.title ? String(c.title).replace(catPrefixRe, '') : ''))
        .join(' ');
      const catText = normText(rawCatText, false);
      const extractText = normText(page.extract || '', false);
      const combinedText = (catText + ' ' + extractText).trim();

      const wrongType = isWrongEntityType(cat, page, catText, extractText, lang);
      const hintMatch = hints.length === 0 || hints.some(h => matchesHint(combinedText, h));
      const claimConfirmed = Boolean(opts.wikidataEntity && wikidataClaimsMatchCategory(cat, opts.wikidataEntity));

      if (wrongType || (!hintMatch && !claimConfirmed)) {
        if (!rejectedTitle) {
          rejectedTitle = page.title;
          rejectedPage = page;
        }
        continue;
      }

      const qid = opts.wikidataId || (page.pageprops && page.pageprops.wikibase_item) || null;
      const priorityScore = titleScore + (isDirectQuery ? 0.5 : 0) + (claimConfirmed ? 0.25 : 0);
      if (
        !best ||
        priorityScore > best.priorityScore ||
        (priorityScore === best.priorityScore && (page.index || 99) < (best.page.index || 99))
      ) {
        best = { page, priorityScore, lang, wikidataId: qid };
      }
    }

    return { best, rejectedTitle, rejectedPage };
  }

  async function queryWikipediaByTitle(lang, cat, title, rawInput, hints, options) {
    const baseApi = 'https://' + lang + '.wikipedia.org/w/api.php';
    const url =
      baseApi +
      '?action=query&titles=' +
      encodeURIComponent(title) +
      '&redirects=1&prop=categories|extracts|info|pageprops&ppprop=wikibase_item|disambiguation&exintro=1&explaintext=1&exsentences=4&clshow=!hidden&cllimit=50&format=json&origin=*';
    const resp = await fetchWikimediaJson(url, 2200);
    if (!resp.ok || !resp.data) {
      return { networkOk: false, best: null, rejectedTitle: null, rejectedPage: null };
    }
    const evaluated = evaluateWikiPages(lang, cat, rawInput, hints, resp.data, true, options);
    return { networkOk: true, ...evaluated };
  }

  async function queryWikipediaLang(lang, cat, trimmed, hints) {
    const baseApi = 'https://' + lang + '.wikipedia.org/w/api.php';
    const directUrl =
      baseApi +
      '?action=query&titles=' +
      encodeURIComponent(trimmed) +
      '&redirects=1&prop=categories|extracts|info|pageprops&ppprop=wikibase_item|disambiguation&exintro=1&explaintext=1&exsentences=4&clshow=!hidden&cllimit=50&format=json&origin=*';
    const searchUrl =
      baseApi +
      '?action=query&generator=search&gsrsearch=' +
      encodeURIComponent(trimmed) +
      '&gsrlimit=6&prop=categories|extracts|info|pageprops&ppprop=wikibase_item|disambiguation&exintro=1&explaintext=1&exsentences=4&clshow=!hidden&cllimit=50&format=json&origin=*';

    let networkOk = false;
    let bestCandidate = null;
    let rejectedTitle = null;
    let rejectedPage = null;

    // 1. Direct lookup with redirects
    const directResp = await fetchWikimediaJson(directUrl, 2200);
    if (directResp.ok && directResp.data) {
      networkOk = true;
      const evalDirect = evaluateWikiPages(lang, cat, trimmed, hints, directResp.data, true);
      if (evalDirect.best) {
        bestCandidate = evalDirect.best;
      } else if (evalDirect.rejectedTitle) {
        rejectedTitle = evalDirect.rejectedTitle;
        rejectedPage = evalDirect.rejectedPage;
      }
    }

    // 2. Fallback to generator=search when direct lookup didn't find an accepted hit
    if (!bestCandidate) {
      const searchResp = await fetchWikimediaJson(searchUrl, 2400);
      if (searchResp.ok && searchResp.data) {
        networkOk = true;
        const evalSearch = evaluateWikiPages(lang, cat, trimmed, hints, searchResp.data, false);
        if (evalSearch.best) {
          bestCandidate = evalSearch.best;
        } else if (!rejectedTitle && evalSearch.rejectedTitle) {
          rejectedTitle = evalSearch.rejectedTitle;
          rejectedPage = evalSearch.rejectedPage;
        }
      }
    }

    return { networkOk, bestCandidate, rejectedTitle, rejectedPage };
  }

  function wikidataItemMatchesInput(item, trimmed) {
    const normIn = normText(trimmed, true);
    const numIn = normalizeTitleNumerals(normIn);
    const compactIn = normIn.replace(/\s+/g, '');
    if (!normIn) return false;

    const candidates = [];
    if (item && item.label) candidates.push(item.label);
    if (item && item.match && item.match.text) candidates.push(item.match.text);
    if (item && Array.isArray(item.aliases)) {
      for (const a of item.aliases) candidates.push(a);
    }

    for (const cand of candidates) {
      const nc = normText(stripTitleParens(cand), true);
      if (!nc) continue;
      if (nc === normIn) return true;
      if (normalizeTitleNumerals(nc) === numIn) return true;
      if (compactIn.length >= 4 && nc.replace(/\s+/g, '') === compactIn) return true;
    }
    return false;
  }

  async function queryWikidataHybrid(cat, trimmed, huHints, enHints, allowEn) {
    let networkOk = false;
    let rejectedTitle = null;

    const langsToTry = allowEn ? ['hu', 'en'] : ['hu'];
    const matchedQids = [];
    const seenQids = new Set();

    for (const wdLang of langsToTry) {
      const searchUrl =
        'https://www.wikidata.org/w/api.php?action=wbsearchentities&search=' +
        encodeURIComponent(trimmed) +
        '&language=' + wdLang +
        '&uselang=hu&limit=5&format=json&origin=*';
      const resp = await fetchWikimediaJson(searchUrl, 2000);
      if (!resp.ok || !resp.data) continue;
      networkOk = true;
      const list = Array.isArray(resp.data.search) ? resp.data.search : [];
      for (const item of list) {
        if (!item || !item.id || seenQids.has(item.id)) continue;
        if (wikidataItemMatchesInput(item, trimmed)) {
          seenQids.add(item.id);
          matchedQids.push(item.id);
        }
      }
      if (matchedQids.length > 0) break;
    }

    if (matchedQids.length === 0) {
      return { networkOk, bestCandidate: null, rejectedTitle };
    }

    const entRes = await fetchWikidataEntities(matchedQids.slice(0, 3));
    if (entRes.networkOk) networkOk = true;

    for (const qid of matchedQids.slice(0, 3)) {
      const entity = entRes.entities && entRes.entities[qid];
      if (!entity) continue;
      const huTitle = entity.sitelinks && entity.sitelinks.huwiki && entity.sitelinks.huwiki.title;
      const enTitle = allowEn && entity.sitelinks && entity.sitelinks.enwiki && entity.sitelinks.enwiki.title;

      if (huTitle) {
        const pageRes = await queryWikipediaByTitle('hu', cat, huTitle, trimmed, huHints, {
          matchedByAlias: true,
          wikidataId: qid,
          wikidataEntity: entity
        });
        if (pageRes.networkOk) networkOk = true;
        if (pageRes.best) {
          return { networkOk, bestCandidate: pageRes.best, rejectedTitle: null };
        }
        if (!rejectedTitle && pageRes.rejectedTitle) rejectedTitle = pageRes.rejectedTitle;
      }

      if (enTitle && enHints.length > 0) {
        const pageRes = await queryWikipediaByTitle('en', cat, enTitle, trimmed, enHints, {
          matchedByAlias: true,
          wikidataId: qid,
          wikidataEntity: entity
        });
        if (pageRes.networkOk) networkOk = true;
        if (pageRes.best) {
          return { networkOk, bestCandidate: pageRes.best, rejectedTitle: null };
        }
        if (!rejectedTitle && pageRes.rejectedTitle) rejectedTitle = pageRes.rejectedTitle;
      }
    }

    return { networkOk, bestCandidate: null, rejectedTitle };
  }

  async function resolveMatchedWikiPage(cat, match) {
    const page = match.page;
    const lang = match.lang || 'hu';
    const engine = getEngine();
    const rawTitle = String(page.title || '').trim();
    const cleanTitle = stripTitleParens(rawTitle) || rawTitle;
    const wikidataId = match.wikidataId || (page.pageprops && page.pageprops.wikibase_item) || null;

    if (engine && typeof engine.checkConstraint === 'function' && cat.constraint) {
      const cCheck = engine.checkConstraint(cleanTitle, cat.constraint);
      if (!cCheck.ok) {
        return {
          ok: false,
          reason: 'constraint_failed',
          constraintMsg: cCheck.msg,
          canonical: cleanTitle
        };
      }
    }

    const articleSlug = encodeURIComponent(rawTitle.replace(/ /g, '_'));
    const wikiUrl = 'https://' + lang + '.wikipedia.org/wiki/' + articleSlug;
    const wikiExtract = String(page.extract || '').trim().replace(/\s+/g, ' ');
    const projectHost = lang === 'en' ? 'en.wikipedia' : 'hu.wikipedia';

    let wikiViews = null;
    let tier = null;

    try {
      const range = getPreviousMonthRange();
      const pvUrl =
        'https://wikimedia.org/api/rest_v1/metrics/pageviews/per-article/' +
        projectHost +
        '/all-access/user/' +
        articleSlug +
        '/monthly/' +
        range.startStr +
        '/' +
        range.endStr;
      const pvRes = await fetchWikimediaJson(pvUrl, 1300);
      if (pvRes.ok && pvRes.data) {
        const items = Array.isArray(pvRes.data.items) ? pvRes.data.items : [];
        if (items.length > 0 && typeof items[0].views === 'number') {
          wikiViews = items.reduce((sum, it) => sum + (Number(it.views) || 0), 0);
          tier = lang === 'en' ? mapEnViewsToTier(wikiViews) : mapViewsToTier(wikiViews);
        }
      }
    } catch (_) {}

    if (tier === null) {
      tier = lang === 'en' ? mapEnLengthToTier(page.length || 0) : mapLengthToTier(page.length || 0);
    }

    const canonicalKey = (engine && typeof engine.getCanonicalKey === 'function')
      ? engine.getCanonicalKey(cat.id, cleanTitle, wikidataId)
      : (wikidataId ? 'wd:' + String(wikidataId).toUpperCase() : 'norm:' + normText(cleanTitle, true));

    return {
      ok: true,
      canonical: cleanTitle,
      canonicalKey,
      wikidataId,
      tier,
      matchType: 'wiki',
      isWiki: true,
      wikiLang: lang,
      wikiExtract,
      wikiViews,
      wikiUrl,
      note: lang === 'en' ? 'Angol Wikipédia alapján elfogadva' : 'Wikipédia alapján elfogadva'
    };
  }

  async function lookupAnswer(cat, rawInput) {
    if (!isEnabled() || typeof fetch !== 'function') {
      return { ok: false, reason: 'disabled' };
    }
    const trimmed = String(rawInput || '').trim();
    if (!trimmed) {
      return { ok: false, reason: 'not_found' };
    }

    const cacheKey =
      String(cat.id || '') + '::' +
      normText(trimmed, true) + '::' +
      (cat.constraint ? JSON.stringify(cat.constraint) : '');
    if (lookupCache.has(cacheKey)) {
      return lookupCache.get(cacheKey);
    }

    function cacheAndReturn(result) {
      if (result && result.reason !== 'offline' && result.reason !== 'disabled') {
        if (lookupCache.size > 200) lookupCache.clear();
        lookupCache.set(cacheKey, result);
      }
      return result;
    }

    try {
      const huHints = Array.isArray(cat.wikiHints)
        ? cat.wikiHints
        : (WIKI_CATEGORY_HINTS[cat.id] || []);

      const huRes = await queryWikipediaLang('hu', cat, trimmed, huHints);
      if (huRes.bestCandidate) {
        return cacheAndReturn(await resolveMatchedWikiPage(cat, huRes.bestCandidate));
      }

      let anyNetworkOk = huRes.networkOk;
      let rejectedTitle = huRes.rejectedTitle;
      const rejectedPages = [];
      if (huRes.rejectedPage) rejectedPages.push({ page: huRes.rejectedPage, lang: 'hu' });

      const allowEn =
        !String(cat.id || '').startsWith('hu_') &&
        !EN_DISALLOWED_IDS.has(cat.id) &&
        cat.allowEnWiki !== false;
      const enHints = Array.isArray(cat.enWikiHints)
        ? cat.enWikiHints
        : (WIKI_EN_HINTS[cat.id] || []);

      // Secondary confirmation via Wikidata claims if HU page matched on title and has a QID
      if (huRes.rejectedPage && huRes.rejectedPage.pageprops && huRes.rejectedPage.pageprops.wikibase_item) {
        const qid = huRes.rejectedPage.pageprops.wikibase_item;
        const entRes = await fetchWikidataEntities([qid]);
        if (entRes.networkOk) anyNetworkOk = true;
        const entity = entRes.entities && entRes.entities[qid];
        if (entity && wikidataClaimsMatchCategory(cat, entity)) {
          return cacheAndReturn(await resolveMatchedWikiPage(cat, {
            page: huRes.rejectedPage,
            lang: 'hu',
            wikidataId: qid
          }));
        }
      }

      // Wikidata alias/label hybrid search (handles "István király", "Fradi", "Pókember" etc.)
      const wdRes = await queryWikidataHybrid(cat, trimmed, huHints, enHints, allowEn);
      if (wdRes.networkOk) anyNetworkOk = true;
      if (wdRes.bestCandidate) {
        return cacheAndReturn(await resolveMatchedWikiPage(cat, wdRes.bestCandidate));
      }
      if (!rejectedTitle && wdRes.rejectedTitle) {
        rejectedTitle = wdRes.rejectedTitle;
      }

      if (allowEn && enHints.length > 0) {
        const enRes = await queryWikipediaLang('en', cat, trimmed, enHints);
        if (enRes.networkOk) anyNetworkOk = true;
        if (enRes.bestCandidate) {
          return cacheAndReturn(await resolveMatchedWikiPage(cat, enRes.bestCandidate));
        }
        if (!rejectedTitle && enRes.rejectedTitle) {
          rejectedTitle = enRes.rejectedTitle;
        }
      }

      if (!anyNetworkOk) {
        return { ok: false, reason: 'offline' };
      }

      if (rejectedTitle) {
        return cacheAndReturn({
          ok: false,
          reason: 'wrong_category',
          foundTitle: stripTitleParens(rejectedTitle) || rejectedTitle,
          rejectMsg: 'A Wikipédián megtaláltuk („' + (stripTitleParens(rejectedTitle) || rejectedTitle) + '”), de nem illik ebbe a kategóriába.'
        });
      }

      return cacheAndReturn({ ok: false, reason: 'not_found' });
    } catch (_) {
      return { ok: false, reason: 'offline' };
    }
  }

  async function submitCommunityRarity(payload, timeoutMs) {
    if (!isHttpOriginContext() || rarityApiAvailable === false || typeof fetch !== 'function') {
      return null;
    }
    try {
      const resp = await fetchWithTimeout('/api/rarity/submit', timeoutMs || 650, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const ct = (resp && resp.headers && typeof resp.headers.get === 'function')
        ? String(resp.headers.get('content-type') || '')
        : 'application/json';
      if (resp && resp.ok && ct.toLowerCase().includes('json')) {
        rarityApiAvailable = true;
        const data = await resp.json();
        return data && data.ok ? data : null;
      }
      if (!resp || resp.status === 404 || resp.status === 405 || resp.status === 501 || resp.status === 503 || !ct.toLowerCase().includes('json')) {
        rarityApiAvailable = false;
      }
      return null;
    } catch (_) {
      rarityApiAvailable = false;
      return null;
    }
  }

  async function fetchDailyRarityStats(dayNum, timeoutMs) {
    if (!isHttpOriginContext() || rarityApiAvailable === false || typeof fetch !== 'function') {
      return null;
    }
    try {
      const resp = await fetchWithTimeout('/api/rarity/stats?day=' + encodeURIComponent(String(dayNum)), timeoutMs || 1000);
      const ct = (resp && resp.headers && typeof resp.headers.get === 'function')
        ? String(resp.headers.get('content-type') || '')
        : 'application/json';
      if (resp && resp.ok && ct.toLowerCase().includes('json')) {
        rarityApiAvailable = true;
        const data = await resp.json();
        return data && data.ok ? data : null;
      }
      if (!resp || resp.status === 404 || resp.status === 405 || resp.status === 501 || resp.status === 503 || !ct.toLowerCase().includes('json')) {
        rarityApiAvailable = false;
      }
      return null;
    } catch (_) {
      rarityApiAvailable = false;
      return null;
    }
  }

  const MeddigWiki = {
    isEnabled,
    setEnabled,
    toggleEnabled,
    WIKI_CATEGORY_HINTS,
    WIKI_EN_HINTS,
    WIKIDATA_TOPIC_CLAIMS,
    lookupAnswer,
    clearCache,
    resetApiAvailability,
    submitCommunityRarity,
    fetchDailyRarityStats,
    mapViewsToTier,
    mapEnViewsToTier,
    mapLengthToTier
  };

  root.MeddigWiki = MeddigWiki;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = MeddigWiki;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
