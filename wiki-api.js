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
      'a tisza mellekfolyoja', 'tavai', 'folyoi', 'patakjai', 'viztarozoi',
      'mesterseges to', 'banyato', 'halasto', 'csatorna', 'tengerszem'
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
    hu_dunantul_varos: ['dunantul', 'gyor-moson-sopron varmegye telepulesei', 'vas varmegye telepulesei', 'zala varmegye telepulesei', 'veszprem varmegye telepulesei', 'somogy varmegye telepulesei', 'baranya varmegye telepulesei', 'tolna varmegye telepulesei', 'fejer varmegye telepulesei', 'komarom-esztergom varmegye telepulesei', 'magyarorszag varosai'],
    hu_alfold_telepules: ['alfold', 'tiszantul', 'szabolcs-szatmar-bereg varmegye telepulesei', 'hajdu-bihar varmegye telepulesei', 'bekes varmegye telepulesei', 'csongrad-csanad varmegye telepulesei', 'jasz-nagykun-szolnok varmegye telepulesei', 'bacs-kiskun varmegye telepulesei', 'magyarorszag telepulesei', 'magyarorszag varosai'],
    hu_furdovaros: ['gyogyfurdo', 'termalfurdo', 'gyogyviz', 'gyogyhely', 'furdovaros', 'termalviz'],
    hu_etel_paprika_nelkul: ['magyar konyha', 'etel', 'sutemeny', 'desszert', 'leves', 'foetel'],
    hu_19sz_szemely: ['19. szazadi magyar', 'magyar politikus', 'magyar kolto', 'magyar iro', '1848', 'reformkor', 'szabadsagharc', 'magyar zeneszerzo', 'magyar festo', 'magyar szinesz'],
    hu_hid_ter: ['budapest hidjai', 'budapest terei', 'budapest utcai', 'budapest kozteruletei', 'duna-hid', 'hid budapesten', 'ter budapesten'],
    hu_hegyseg_barlang: ['magyarorszag barlangjai', 'magyarorszag hegysegei', 'barlang', 'hegyseg', 'szurdok'],
    hu_hungarikum: ['hungarikum', 'hungarikumok', 'magyar nepmuveszet', 'magyar nepszokas', 'magyar hagyomany', 'magyar porcelan', 'magyar himzes'],
    hu_nepdal_opera: ['magyar nepdal', 'magyar opera', 'operett', 'dal', 'slager', 'magyar zene'],
    hu_szinhaz_muzeum: ['magyarorszag egyetemei', 'budapest muzeumai', 'magyarorszag szinhazai', 'egyetem', 'muzeum', 'szinhaz'],
    hu_autopalya_jarat: ['magyarorszag autopalyai', 'autopalya', 'fout', 'budapest metro', 'villamos', 'hev'],
    hu_ital_asvanyviz: ['asvanyviz', 'magyar bor', 'szolofajta', 'magyar sor', 'udito', 'palinka', 'ital'],
    hu_festo_epitesz: ['magyar festo', 'magyar szobrasz', 'magyar epitesz', 'festomuvesz', 'epiteszet'],
    hu_hazai_marka: ['magyar vallalat', 'magyar marka', 'gyarto', 'magyarorszag gazdasaga', 'elelmiszeripar'],
    hu_focista: ['magyar labdarugo', 'szovetsegi kapitany', 'aranycsapat', 'magyar valogatott', 'labdarugo'],
    hu_esemeny_korszak: ['magyar tortenelem', 'csata', 'forradalom', 'szabadsagharc', 'bekeszerzodes', 'korszak'],
    hu_oshonos_allat: ['magyar kutyafajta', 'oshonos', 'magyar szurke', 'mangalica', 'magyar lofajta', 'racka', 'hungarikum'],
    hu_eszak_dunakanyar: ['dunakanyar', 'eszak-magyarorszag', 'borsod-abauj-zemplen varmegye telepulesei', 'heves varmegye telepulesei', 'nograd varmegye telepulesei', 'pest varmegye telepulesei'],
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
      'del-amerika orszagai', 'kozep-amerika orszagai', 'del-amerika varosai',
      'brazilia varosai', 'argentina varosai', 'mexiko varosai', 'kolumbia varosai',
      'peru varosai', 'chile varosai', 'del-amerikai orszag', 'kozep-amerikai orszag',
      'varos braziliaban', 'varos argentinaban', 'varos mexikoban'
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
    alt_nem_eu_orszag: ['europa orszagai', 'szuveren allam europaban', 'europai orszag', 'orszag europaban'],
    alt_szigetorszag: ['szigetallam', 'szigetorszag', 'szigetcsoport orszag', 'szigetallamok'],
    alt_labda_nelkul_sport: ['olimpiai sportag', 'sportag', 'atletika', 'uszas', 'kuzdosport', 'teli sport'],
    alt_nemzetkozi_etel: ['gasztronomia', 'konyha', 'etel', 'fogas', 'leves', 'desszert'],
    alt_sajtfajta: ['sajt', 'sajtok', 'tejtermek', 'francia sajtok', 'olasz sajtok'],
    alt_nemet_varos: ['nemetorszag varosai', 'ausztria varosai', 'nemet varos', 'osztrak varos', 'varos nemetorszagban', 'varos ausztriaban'],
    alt_francia_spanyol_varos: ['franciaorszag varosai', 'spanyolorszag varosai', 'franciaorszag kozsegei', 'spanyolorszag kozsegei', 'francia varos', 'spanyol varos', 'varos franciaorszagban', 'varos spanyolorszagban'],
    alt_tengeri_eloleny: ['tengeri halak', 'tengeri emlos', 'tengeri eloleny', 'capak', 'balnak', 'puhatestu', 'tengeri rak'],
    alt_rovar_pok: ['rovar', 'rovarok', 'pok', 'pokok', 'pokszabasu', 'izeltlabu', 'bogar', 'lepke', 'rakok', 'crustacea', 'szazlabu', 'ezerlabu'],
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
    alt_usa_allam: ['egyesult allamok tagallamai', 'az amerikai egyesult allamok tagallama', 'szovetsegi allam', 'tagallam'],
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
    jat_90es_film: ['film', 'jatekfilm', 'amerikai film', 'mozifilm', 'filmdrama'],
    jat_2000es_film: ['film', 'jatekfilm', 'amerikai film', 'mozifilm', 'filmdrama'],
    jat_animacios_film: ['animacios film', 'rajzfilm', 'pixar', 'disney', 'ghibli', 'dreamworks'],
    jat_scifi_fantasy: ['sci-fi', 'fantasy', 'franchise', 'regeny', 'filmsorozat', 'videojatek'],
    jat_kave_koktel: ['kave', 'koktel', 'koktelok', 'eszpresszo', 'likor'],
    jat_teszta_pizza: ['olasz konyha', 'olasz teszta', 'tesztafele', 'pizza', 'olasz etelek'],
    jat_macskafajta: ['macskafajta', 'macskafajtak', 'macskafelek', 'nagymacska', 'hazi macska'],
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
    jat_80as_film: ['film', 'jatekfilm', 'amerikai film', 'mozifilm', 'filmdrama'],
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
    kviz_feltalalo_mernok: ['matematikus', 'informatikus', 'mernok', 'feltalalo', 'tudos', 'fizikus'],
    // New fun & approachable categories (Magyarorszag +8)
    hu_bolt_lanc: ['szupermarket', 'hipermarket', 'diszkont', 'drogeria', 'uzletlanc', 'kiskereskedelmi', 'aruhazlanc', 'bolt'],
    hu_gyorsetterem_cukraszda: ['gyorsetterem', 'etteremlanc', 'kavezolanc', 'pekseg', 'cukraszda', 'etel', 'kavezo'],
    hu_tv_musor: ['televizios musor', 'televizios sorozat', 'vetelkedo', 'valosagshow', 'magyar televizio', 'tevesorozat', 'szorakoztato musor'],
    hu_youtube_streamer: ['youtuber', 'videoblogger', 'tartalomgyarto', 'streamer', 'twitch', 'magyar youtuber', 'internetes szemelyiseg'],
    hu_fesztival_rendezveny: ['fesztival', 'zenei fesztival', 'magyarorszag fesztivaljai', 'vasar', 'rendezveny', 'karneval', 'napok'],
    hu_magyar_csoki_nasi: ['edesseg', 'csokolade', 'nasi', 'keksz', 'chips', 'cukorka', 'magyar marka', 'desszert', 'szelet'],
    hu_nepszeru_kirandulohely: ['kirandulohely', 'latnivalo', 'turizmus', 'kilato', 'to', 'szurdok', 'var', 'park', 'termeszetvedelmi', 'magyarorszag turizmusa'],
    hu_falu_kistelepules: ['kozseg', 'falu', 'kistelepules', 'varmegye telepulesei', 'megye telepulesei', 'magyarorszag telepulesei', 'nagykozseg'],
    // New fun & approachable categories (Altalanos +8)
    alt_app_weboldal: ['mobilalkalmazas', 'kozossegi halozat', 'weboldal', 'alkalmazas', 'szoftver', 'platform', 'uzenetkuldo', 'streaming'],
    alt_gyorsetel_streetfood: ['gyorsetel', 'street food', 'etel', 'szendvics', 'hamburger', 'pizza', 'konyha', 'fogas'],
    alt_telefon_tech: ['okostelefon', 'elektronikai', 'gyarto', 'technologiai', 'szamitastechnika', 'marka', 'mobiltelefon', 'hardver'],
    alt_udito_energiaital: ['uditoital', 'udito', 'energiaital', 'jegestea', 'ital', 'marka', 'kola', 'limonade'],
    alt_utazas_borond: ['utazas', 'poggyasz', 'borond', 'ruhadarab', 'utlevel', 'felszereles', 'turizmus', 'kozlekedes'],
    alt_haziallat_haszonallat: ['haziallat', 'haszonallat', 'emlos', 'allatfaj', 'madarfaj', 'kutyafajta', 'macskafajta', 'baromfi'],
    alt_kertes_udvar: ['kert', 'kerteszetes', 'kerti', 'noveny', 'szerszam', 'udvar', 'fa', 'bokor'],
    alt_epulet_hely_varosban: ['epulet', 'kozepulet', 'intezmeny', 'uzlet', 'varos', 'park', 'konyvtar', 'korhaz', 'iskola'],
    // New fun & approachable categories (Jatekos +8)
    jat_gaming_vilag: ['videojatek', 'kitalalt szereplo', 'videojatek-sorozat', 'szamitogepes jatek', 'gaming', 'esport', 'szerepjatek'],
    jat_anime_manga: ['anime', 'manga', 'japan animacio', 'mangasorozat', 'animesorozat', 'kitalalt szereplo'],
    jat_meme_szleng: ['internetmem', 'szleng', 'kifejezes', 'kozossegi media', 'internetes kultura', 'humor'],
    jat_rajzfilm_gyerekkor: ['rajzfilmsorozat', 'animacios sorozat', 'rajzfilm', 'mese', 'mesefigura', 'kitalalt szereplo', 'disney', 'cartoon network'],
    jat_foci_vilagsztar: ['labdarugo', 'labdarugoedzo', 'szovetsegi kapitany', 'aranylabda', 'vilagbajnok', 'futballista'],
    jat_szupermarket_termek: ['elelmiszer', 'tejtermek', 'pekaru', 'zoldseg', 'gyumolcs', 'ital', 'haztartasi', 'konzerv'],
    jat_udvari_partijatek: ['gyermekjatek', 'partijatek', 'tarsasjatek', 'labdajatek', 'jatek', 'udvari jatek', 'kartyajatek'],
    jat_auto_modell: ['szemelygepkocsi', 'automodell', 'sportauto', 'autogyarto', 'jarmu', 'gepkocsi', 'terepjaro'],
    // New fun & approachable categories (Kviz +12)
    kviz_vilag_latnivalo: ['latnivalo', 'turizmus', 'muemlek', 'epulet', 'vilagorokseg', 'torony', 'szobor', 'hid', 'palota', 'nemzeti park'],
    kviz_foldresz_terulet: ['foldresz', 'kontinens', 'felsziget', 'regio', 'tajegyseg', 'foldrajz', 'szigetcsoport'],
    kviz_allat_rekorder: ['allatfaj', 'mergezo', 'ragadozo', 'hullo', 'emlos', 'rovar', 'halak', 'pok', 'kigyo', 'vadallat'],
    kviz_tortenelmi_szemely_vilag: ['allamferfi', 'uralkodo', 'hadvezer', 'feltalalo', 'tudos', 'aktivista', 'politikus', 'tortenelem', 'csaszar', 'kiraly'],
    kviz_talalmany_mindennapi: ['talalmany', 'eszkoz', 'technologia', 'gep', 'muszaki', 'elektronika', 'haztartasi gep'],
    kviz_termeszeti_jelenseg: ['termeszeti jelenseg', 'meteorologia', 'foldrenges', 'vulkan', 'vihar', 'termeszeti katasztrofa', 'foldrajz'],
    kviz_szin_arnyalat: ['szin', 'szinek', 'arnyalat', 'pigment', 'szinoptika', 'lathato feny'],
    kviz_testmozgas_edzes: ['edzes', 'sport', 'fitness', 'torna', 'testmozgas', 'gyakorlat', 'atletika', 'erosites'],
    kviz_vilag_orszag: ['szuveren allam', 'orszag', 'koztarsasag', 'kiralysag', 'szigetallam', 'allam'],
    kviz_vilag_fovaros: ['fovaros', 'orszag fovarosa', 'allam fovarosa', 'nagyvaros', 'metropolisz'],
    kviz_unnep_vilag: ['unnep', 'unnepnap', 'vilagnap', 'nepszokas', 'karneval', 'fesztival', 'egyhazi unnep', 'hagyomany'],
    kviz_erzes_tulajdonsag: ['erzelem', 'pszichologia', 'erzes', 'hangulat', 'tulajdonsag', 'szemelyiseg', 'magatartas'],
    // 44 curated factual / Wikipedia-list categories (data-listak.js)
    hu_megyeszekhely: ['megyeszekhely', 'megyei jogu varos', 'magyarorszag varosai', 'varos magyarorszagon'],
    hu_olimpiai_arany: ['olimpiai bajnok', 'magyar olimpiai bajnok', 'olimpikon', 'aranyermes'],
    hu_nobel_dijas: ['nobel-dijas', 'nobel dijas', 'magyar nobel', 'tudos'],
    hu_nb1_bajnok: ['labdarugoklub', 'magyar labdarugo', 'nb i', 'bajnok'],
    hu_budapesti_kerulet: ['budapest kerulet', 'budapest varosresz', 'kerulete', 'budapesti'],
    hu_balaton_telepules: ['balaton', 'balatoni', 'telepules', 'magyarorszag telepulesei'],
    hu_borvidek_22: ['borvidek', 'magyar bor', 'magyarorszag borvidekei', 'boraszat'],
    hu_nemzeti_park_vilagorokseg: ['nemzeti park', 'vilagorokseg', 'unesco', 'termeszetvedelmi'],
    hu_eurovizio_eloado: ['eurovizio', 'magyar enekes', 'magyar egyuttes', 'dal'],
    hu_metromegallo: ['metroallomas', 'budapesti metro', 'metro', 'allomas'],
    hu_egyetem: ['egyetem', 'foiskola', 'magyarorszag egyetemei', 'felsooktatas'],
    alt_eu_tagallam: ['europai unio', 'tagallam', 'szuveren allam', 'orszag'],
    alt_eurozona: ['eurozona', 'euro', 'europai unio', 'orszag'],
    alt_tengerpartos_eu: ['europa orszagai', 'szuveren allam', 'tenger', 'orszag'],
    alt_tengerpart_nelkuli: ['szuveren allam', 'orszag', 'tengerpart nelkuli', 'koztarsasag'],
    alt_schengen: ['schengeni', 'europai orszag', 'szuveren allam', 'orszag'],
    alt_nato_tag: ['nato', 'tagallam', 'szuveren allam', 'orszag'],
    alt_baloldali_kozlekedes: ['orszag', 'szuveren allam', 'koztarsasag', 'kiralysag'],
    alt_spanyol_nyelvu: ['spanyol', 'szuveren allam', 'orszag', 'koztarsasag'],
    alt_monarchia: ['monarchia', 'kiralysag', 'szuveren allam', 'csaszarsag'],
    alt_100m_lakosu: ['szuveren allam', 'orszag', 'koztarsasag', 'nepesseg'],
    alt_tobb_idozonas: ['szuveren allam', 'orszag', 'idozona', 'koztarsasag'],
    jat_vb_2026_orszag: ['labdarugo-valogatott', 'vilagbajnoksag', 'szuveren allam', 'orszag'],
    jat_eurovizio_gyoztes: ['eurovizio', 'orszag', 'szuveren allam', 'dalfesztival'],
    jat_bl_gyoztes: ['labdarugoklub', 'bajnokok ligaja', 'futballklub', 'sportklub'],
    jat_f1_vilagbajnok: ['formula-1', 'forma-1', 'autoversenyzo', 'vilagbajnok'],
    jat_olimpia_varos: ['olimpia', 'varos', 'fovaros', 'nagyvaros'],
    jat_foci_vb_rendezo: ['vilagbajnoksag', 'orszag', 'szuveren allam', 'labdarugas'],
    jat_grand_slam_bajnok: ['teniszezo', 'grand slam', 'wimbledon', 'roland garros', 'us open', 'australian open'],
    jat_pixar_film: ['pixar', 'animacios film', 'mozifilm', 'amerikai film'],
    jat_nba_csapat: ['nba', 'kosarlabdacsapat', 'kosarlabda', 'csapat'],
    jat_premier_league_klub: ['premier league', 'angol labdarugoklub', 'labdarugoklub', 'futballklub'],
    jat_disney_mese: ['disney', 'animacios film', 'rajzfilm', 'mozifilm'],
    kviz_naprendszer_hold: ['bolygo', 'torpebolygo', 'holdja', 'naprendszer', 'egitest', 'csillagaszat'],
    kviz_usa_elnok: ['egyesult allamok elnoke', 'amerikai politikus', 'elnok', 'allamferfi'],
    kviz_fem_elem: ['kemiai elem', 'fem', 'atomen', 'periodusos'],
    kviz_dinasztia: ['dinasztia', 'uralkodohaz', 'kiralyi haz', 'csalad'],
    kviz_afrika_fovaros: ['fovaros', 'afrika', 'orszag fovarosa', 'nagyvaros'],
    kviz_azsia_fovaros: ['fovaros', 'azsia', 'orszag fovarosa', 'nagyvaros'],
    kviz_amerikai_fovaros: ['fovaros', 'amerika', 'orszag fovarosa', 'nagyvaros'],
    kviz_88_csillagkep: ['csillagkep', 'csillagaszat', 'egbolt', 'csillag'],
    kviz_oscar_legjobb_film: ['oscar-dijas', 'legjobb film', 'jatekfilm', 'film'],
    kviz_shakespeare_mu: ['shakespeare', 'szinmu', 'tragedia', 'vigjatek', 'drama'],
    kviz_nobel_tudomany: ['nobel-dijas', 'fizikus', 'kemikus', 'orvos', 'biologus', 'tudos']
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
    alt_olasz_varos: ['cities and towns in italy', 'comuni of', 'comune in', 'italian city', 'city in italy', 'town in italy'],
    alt_madar: ['bird', 'birds', 'avian', 'passerine', 'raptor', 'waterfowl'],
    alt_fa_virag: ['tree', 'flower', 'plant', 'botanical', 'shrub', 'conifer', 'deciduous'],
    alt_testresz: ['anatomy', 'organ', 'bone', 'muscle', 'human body', 'nerve', 'artery'],
    alt_afrika_azsia: ['country in africa', 'country in asia', 'sovereign state', 'republic', 'kingdom'],
    alt_konyha: ['kitchen utensil', 'cookware', 'kitchen appliance', 'cutlery', 'cooking'],
    alt_ruha: ['clothing', 'garment', 'footwear', 'headgear', 'fashion accessory', 'apparel'],
    alt_del_amerika: ['countries in south america', 'countries in central america', 'cities in brazil', 'cities in argentina', 'cities in mexico', 'city in brazil', 'city in argentina', 'city in mexico', 'city in colombia', 'city in peru', 'city in chile'],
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
    alt_nem_eu_orszag: ['countries in europe', 'country in europe', 'sovereign state in europe'],
    alt_szigetorszag: ['island country', 'island countries', 'archipelagic state'],
    alt_labda_nelkul_sport: ['olympic sport', 'athletics', 'swimming', 'martial art', 'winter sport'],
    alt_nemzetkozi_etel: ['dish', 'cuisine', 'food', 'soup', 'dessert'],
    alt_sajtfajta: ['cheese', 'cheeses', 'dairy'],
    alt_nemet_varos: ['cities in germany', 'cities in austria', 'towns in germany', 'city in germany', 'city in austria', 'town in germany', 'municipality in austria'],
    alt_francia_spanyol_varos: ['communes of', 'commune in', 'cities in spain', 'municipalities in', 'city in spain', 'municipality in spain', 'city in france', 'town in france', 'town in spain'],
    alt_tengeri_eloleny: ['marine mammal', 'marine fish', 'sea creature', 'shark', 'whale', 'dolphin', 'mollusc', 'crustacean', 'coral'],
    alt_rovar_pok: ['insect', 'spider', 'beetle', 'butterfly', 'arthropod', 'crustacean', 'arachnid', 'centipede', 'millipede'],
    alt_sivatag_vulkan: ['desert', 'volcano', 'stratovolcano', 'caldera'],
    alt_to_vizeses: ['lake', 'waterfall', 'lakes of', 'waterfalls of'],
    alt_teli_sport: ['winter sport', 'skiing', 'skating', 'ice hockey'],
    alt_gyogynoveny: ['medicinal plant', 'herb', 'tea', 'botanical'],
    alt_textil_anyag: ['textile', 'fabric', 'fiber', 'cloth', 'leather'],
    alt_szerszam: ['tool', 'hand tool', 'power tool', 'measuring instrument'],
    alt_idojaras: ['weather', 'meteorology', 'wind', 'storm', 'precipitation'],
    alt_legitarsasag_repter: ['airline', 'airport', 'aviation'],
    alt_skandinav_balti: ['cities in sweden', 'cities in norway', 'cities in denmark', 'cities in finland', 'cities in estonia', 'cities in latvia', 'cities in lithuania', 'city in sweden', 'city in norway', 'city in denmark', 'city in finland', 'city in estonia', 'city in latvia', 'city in lithuania'],
    alt_vizisport_hajo: ['water sport', 'ship', 'boat', 'vessel', 'sailing'],
    alt_usa_allam: ['u.s. state', 'states of the united states', 'state of the united states'],
    alt_balkani_varos: ['cities in croatia', 'cities in serbia', 'cities in romania', 'cities in poland', 'cities in the czech republic', 'cities in slovakia', 'cities in bulgaria', 'cities in greece', 'city in croatia', 'city in serbia', 'city in romania', 'city in poland', 'city in the czech republic', 'city in slovakia', 'city in bulgaria', 'city in greece'],
    alt_hegyseg_vilag: ['mountain', 'mountain range', 'himalayas', 'andes', 'rocky mountains'],
    jat_90es_film: ['1990s film', '1990s films', 'feature film', 'film'],
    jat_2000es_film: ['2000s film', '2000s films', 'feature film', 'film'],
    jat_animacios_film: ['animated film', 'pixar', 'disney', 'studio ghibli'],
    jat_scifi_fantasy: ['science fiction', 'fantasy', 'franchise', 'media franchise'],
    jat_kave_koktel: ['coffee', 'cocktail', 'cocktails', 'espresso'],
    jat_teszta_pizza: ['pasta', 'pizza', 'italian pasta', 'italian dish'],
    jat_macskafajta: ['cat breed', 'cat breeds', 'felidae', 'big cat', 'feline'],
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
    jat_80as_film: ['1980s film', '1980s films', 'feature film', 'film'],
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
    kviz_feltalalo_mernok: ['mathematician', 'computer scientist', 'engineer', 'inventor'],
    // New fun & approachable categories (EN fallback hints for non-hu_ IDs)
    alt_app_weboldal: ['mobile app', 'social networking', 'website', 'web application', 'software', 'messaging app', 'streaming service'],
    alt_gyorsetel_streetfood: ['fast food', 'street food', 'sandwich', 'hamburger', 'dish', 'cuisine', 'snack'],
    alt_telefon_tech: ['smartphone', 'consumer electronics', 'technology company', 'electronics company', 'hardware'],
    alt_udito_energiaital: ['soft drink', 'energy drink', 'iced tea', 'cola', 'beverage', 'soda'],
    alt_utazas_borond: ['travel', 'luggage', 'baggage', 'clothing', 'passport', 'accessory', 'toiletries'],
    alt_haziallat_haszonallat: ['pet', 'domesticated animal', 'livestock', 'mammal', 'bird', 'breed', 'poultry'],
    alt_kertes_udvar: ['garden', 'gardening', 'tool', 'plant', 'shrub', 'tree', 'lawn', 'backyard'],
    alt_epulet_hely_varosban: ['building', 'public building', 'institution', 'facility', 'shop', 'library', 'hospital', 'school', 'park'],
    jat_gaming_vilag: ['video game', 'fictional character', 'video game series', 'esports', 'role-playing game'],
    jat_anime_manga: ['anime', 'manga', 'japanese animation', 'manga series', 'anime series'],
    jat_meme_szleng: ['internet meme', 'slang', 'catchphrase', 'internet culture'],
    jat_rajzfilm_gyerekkor: ['animated television series', 'cartoon', 'animated series', 'fictional character', 'disney'],
    jat_foci_vilagsztar: ['footballer', 'soccer player', 'football manager', 'association football'],
    jat_szupermarket_termek: ['food', 'grocery', 'dairy', 'vegetable', 'fruit', 'beverage', 'baked goods'],
    jat_udvari_partijatek: ['party game', "children's game", 'card game', 'board game', 'tag game', 'playground game'],
    jat_auto_modell: ['automobile', 'car model', 'sports car', 'suv', 'sedan', 'hatchback', 'passenger car'],
    kviz_vilag_latnivalo: ['tourist attraction', 'landmark', 'monument', 'world heritage site', 'tower', 'statue', 'palace', 'bridge'],
    kviz_foldresz_terulet: ['continent', 'peninsula', 'region', 'geographical region', 'subcontinent', 'archipelago'],
    kviz_allat_rekorder: ['venomous', 'species', 'predator', 'mammal', 'reptile', 'insect', 'arachnid', 'fish', 'snake'],
    kviz_tortenelmi_szemely_vilag: ['monarch', 'statesman', 'general', 'scientist', 'inventor', 'activist', 'politician', 'emperor', 'king'],
    kviz_talalmany_mindennapi: ['invention', 'device', 'technology', 'appliance', 'machine', 'everyday object'],
    kviz_termeszeti_jelenseg: ['natural phenomenon', 'weather', 'earthquake', 'volcano', 'storm', 'natural disaster', 'meteorology'],
    kviz_szin_arnyalat: ['color', 'colour', 'shade', 'pigment', 'hue', 'tint'],
    kviz_testmozgas_edzes: ['exercise', 'physical fitness', 'strength training', 'workout', 'aerobics', 'sport'],
    kviz_vilag_orszag: ['sovereign state', 'country', 'republic', 'kingdom', 'island country'],
    kviz_vilag_fovaros: ['capital city', 'capital of', 'metropolis'],
    kviz_unnep_vilag: ['holiday', 'festival', 'observance', 'carnival', 'celebration', 'tradition'],
    kviz_erzes_tulajdonsag: ['emotion', 'feeling', 'mood', 'personality trait', 'psychology', 'affect'],
    alt_eu_tagallam: ['european union', 'member state', 'country in europe'],
    alt_eurozona: ['eurozone', 'euro', 'member state'],
    alt_tengerpartos_eu: ['country in europe', 'sovereign state', 'coastline'],
    alt_tengerpart_nelkuli: ['landlocked country', 'sovereign state'],
    alt_schengen: ['schengen', 'country in europe'],
    alt_nato_tag: ['nato', 'member state'],
    alt_baloldali_kozlekedes: ['sovereign state', 'country'],
    alt_spanyol_nyelvu: ['spanish-speaking', 'sovereign state', 'country'],
    alt_monarchia: ['monarchy', 'kingdom', 'sovereign state'],
    alt_100m_lakosu: ['sovereign state', 'country'],
    alt_tobb_idozonas: ['sovereign state', 'country', 'time zone'],
    jat_vb_2026_orszag: ['national football team', 'world cup', 'sovereign state'],
    jat_eurovizio_gyoztes: ['eurovision', 'sovereign state', 'country'],
    jat_bl_gyoztes: ['football club', 'champions league'],
    jat_f1_vilagbajnok: ['formula one', 'racing driver', 'world champion'],
    jat_olimpia_varos: ['olympic games', 'city'],
    jat_foci_vb_rendezo: ['fifa world cup', 'sovereign state', 'country'],
    jat_grand_slam_bajnok: ['tennis player', 'grand slam', 'wimbledon', 'french open', 'us open', 'australian open'],
    jat_pixar_film: ['pixar', 'animated film'],
    jat_nba_csapat: ['nba', 'basketball team'],
    jat_premier_league_klub: ['premier league', 'english football club', 'football club'],
    jat_disney_mese: ['walt disney', 'animated film'],
    kviz_naprendszer_hold: ['planet', 'dwarf planet', 'natural satellite', 'moon of', 'solar system'],
    kviz_usa_elnok: ['president of the united states'],
    kviz_fem_elem: ['chemical element', 'metal'],
    kviz_dinasztia: ['dynasty', 'royal house', 'noble family'],
    kviz_afrika_fovaros: ['capital city', 'capital of', 'africa'],
    kviz_azsia_fovaros: ['capital city', 'capital of', 'asia'],
    kviz_amerikai_fovaros: ['capital city', 'capital of', 'americas'],
    kviz_88_csillagkep: ['constellation'],
    kviz_oscar_legjobb_film: ['academy award', 'best picture', 'film'],
    kviz_shakespeare_mu: ['william shakespeare', 'play by'],
    kviz_nobel_tudomany: ['nobel prize', 'physicist', 'chemist', 'biologist', 'scientist', 'laureate']
  };

  const WIKI_SEARCH_QUALIFIERS = {
    jat_ruhamarka: { hu: 'ruhamárka', en: 'clothing brand' },
    alt_szakma: { hu: 'foglalkozás', en: 'occupation' },
    alt_automarka: { hu: 'autómárka', en: 'car manufacturer' },
    jat_videojatek: { hu: 'videójáték', en: 'video game' },
    jat_gaming_vilag: { hu: 'videójáték', en: 'video game' },
    jat_sorozat: { hu: 'televíziós sorozat', en: 'television series' },
    jat_ital: { hu: 'ital', en: 'drink' },
    alt_udito_energiaital: { hu: 'üdítőital', en: 'soft drink' },
    alt_sportag: { hu: 'sportág', en: 'sport' },
    alt_app_weboldal: { hu: 'alkalmazás', en: 'app software' },
    alt_telefon_tech: { hu: 'technológiai vállalat', en: 'electronics company' },
    jat_auto_modell: { hu: 'autó', en: 'car automobile' },
    jat_edesseg: { hu: 'édesség', en: 'confectionery' },
    alt_allat: { hu: 'állat', en: 'animal species' },
    alt_madar: { hu: 'madár', en: 'bird species' },
    alt_hangszer: { hu: 'hangszer', en: 'musical instrument' },
    alt_ruha: { hu: 'ruhadarab', en: 'clothing garment' },
    hu_bolt_lanc: { hu: 'áruházlánc', en: '' },
    hu_gyorsetterem_cukraszda: { hu: 'étteremlánc', en: '' },
    hu_film: { hu: 'magyar film', en: '' },
    hu_zene: { hu: 'magyar együttes', en: '' },
    jat_vilag_zenekar: { hu: 'zenekar', en: 'band musician' },
    jat_szuperhos: { hu: 'szuperhős', en: 'superhero' },
    jat_tarsas: { hu: 'társasjáték', en: 'board game' },
    jat_kutya: { hu: 'kutyafajta', en: 'dog breed' },
    kviz_nobel_tudomany: { hu: 'Nobel-díjas', en: 'Nobel Prize' },
    jat_grand_slam_bajnok: { hu: 'teniszező', en: 'tennis player' },
    kviz_naprendszer_hold: { hu: 'hold bolygó', en: 'moon planet' },
    hu_egyetem: { hu: 'egyetem', en: '' },
    hu_olimpiai_arany: { hu: 'olimpiai bajnok', en: '' }
  };

  const CORPORATE_SUFFIX_TOKENS = new Set([
    'plc', 'inc', 'ltd', 'llc', 'corp', 'corporation', 'gmbh', 'ag',
    'sa', 'nv', 'bv', 'ab', 'oy', 'zrt', 'nyrt', 'kft', 'bt',
    'group', 'company', 'co', 'clothing', 'fashion', 'brand', 'holdings', 'international'
  ]);

  function stripCorporateSuffixes(normStr) {
    if (!normStr) return '';
    const words = String(normStr).split(' ').filter(Boolean);
    if (words.length < 2) return '';
    let end = words.length;
    while (end > 1 && CORPORATE_SUFFIX_TOKENS.has(words[end - 1])) {
      end -= 1;
    }
    if (end === words.length) return '';
    const stem = words.slice(0, end).join(' ');
    return stem.length >= 2 ? stem : '';
  }

  const EN_DISALLOWED_IDS = new Set(['jat_nemzeti_park', 'jat_keresztnev']);

  const PERSON_STOP_TOKENS = new Set([
    'szent', 'ifj', 'id', 'dr', 'kiraly', 'fejedelem', 'nagy', 'kis',
    'elvtars', 'ur', 'bacsi', 'nover', 'kapitany', 'prof', 'professzor',
    'jr', 'sr', 'de', 'da', 'van', 'von', 'del', 'la', 'el', 'al'
  ]);

  const PLACE_CATEGORIES = new Set([
    'hu_varos', 'hu_balaton', 'hu_bp_varosresz', 'hu_hataron_tul',
    'hu_dunantul_varos', 'hu_alfold_telepules', 'hu_furdovaros',
    'hu_eszak_dunakanyar', 'hu_varmegye', 'hu_folyo_to', 'hu_falu_kistelepules',
    'alt_eu_fovaros', 'alt_olasz_varos', 'alt_nemet_varos',
    'alt_francia_spanyol_varos', 'alt_skandinav_balti', 'alt_balkani_varos',
    'alt_del_amerika', 'alt_afrika_azsia', 'alt_vilag_varos',
    'alt_nem_eu_orszag', 'alt_szigetorszag', 'alt_usa_allam',
    'alt_eu_folyo', 'alt_tenger_szoros', 'alt_eu_hegy_sziget',
    'alt_sivatag_vulkan', 'alt_to_vizeses', 'alt_hegyseg_vilag',
    'jat_nemzeti_park', 'kviz_okori_varos',
    'kviz_vilag_orszag', 'kviz_vilag_fovaros', 'kviz_foldresz_terulet'
  ]);

  const ACRONYM_ALLOWED_CATS = new Set([
    'kviz_tech', 'kviz_nemzetkozi_szerv', 'kviz_kemia', 'jat_fociklub',
    'alt_legitarsasag_repter', 'jat_videojatek', 'jat_tarsas',
    'hu_autopalya_jarat', 'jat_konzol_sorozat'
  ]);

  const EU_27_QIDS = new Set([
    'Q40', 'Q31', 'Q219', 'Q229', 'Q213', 'Q35', 'Q191', 'Q33', 'Q142',
    'Q41', 'Q224', 'Q27', 'Q38', 'Q211', 'Q37', 'Q32', 'Q28', 'Q233',
    'Q183', 'Q55', 'Q36', 'Q45', 'Q218', 'Q29', 'Q34', 'Q214', 'Q215'
  ]);

  const EU_27_NAMES = new Set([
    'ausztria', 'austria', 'belgium', 'bulgaria', 'ciprus', 'cyprus',
    'csehorszag', 'czech republic', 'czechia', 'dania', 'denmark',
    'esztorszag', 'estonia', 'finnorszag', 'finland', 'franciaorszag', 'france',
    'gorogorszag', 'greece', 'hollandia', 'netherlands', 'horvatorszag', 'croatia',
    'irorszag', 'ireland', 'lengyelorszag', 'poland', 'lettorszag', 'latvia',
    'litvania', 'lithuania', 'luxemburg', 'luxembourg', 'magyarorszag', 'hungary',
    'malta', 'nemetorszag', 'germany', 'olaszorszag', 'italy', 'portugalia', 'portugal',
    'romania', 'spanyolorszag', 'spain', 'svedorszag', 'sweden',
    'szlovakia', 'slovakia', 'szlovenia', 'slovenia'
  ]);

  const EUROPEAN_COUNTRY_QIDS = new Set([
    ...EU_27_QIDS,
    'Q145', 'Q39', 'Q20', 'Q189', 'Q212', 'Q403', 'Q225', 'Q236', 'Q222',
    'Q221', 'Q217', 'Q184', 'Q159', 'Q228', 'Q235', 'Q238', 'Q347', 'Q237'
  ]);

  const NON_GEO_P31 = new Set([
    'Q476028', 'Q847017', 'Q12973014', 'Q6979593', // football/sports clubs & teams
    'Q5', // human
    'Q11424', 'Q24869', 'Q202866', 'Q5398426', 'Q15416', // film / TV
    'Q482994', 'Q7366', 'Q215380', 'Q5741069', // music album / song / band
    'Q7889', 'Q7058673', // video game
    'Q4830453', 'Q783794', 'Q6881511', // business / company / enterprise
    'Q14350', 'Q1616075', // radio / TV station
    'Q55488', 'Q1248784', 'Q483110', // railway station / airport / stadium
    'Q746549', 'Q2095' // dish / food
  ]);

  const NOBEL_AWARD_QIDS = new Set([
    'Q7191', 'Q38104', 'Q44585', 'Q80061', 'Q37922', 'Q35637', 'Q47170'
  ]);

  const CATEGORY_RULES = {
    hu_19sz_szemely: {
      domain: 'person',
      lifespan: { minDeath: 1805, maxBirth: 1888, fallbackKeywords: ['19 szazad', '1848', 'reformkor'] }
    },
    wiki_reneszansz_muvesz: {
      domain: 'person',
      lifespan: { minDeath: 1300, maxBirth: 1760, fallbackKeywords: ['reneszansz', 'barokk', '16 szazad', '17 szazad', '18 szazad'] }
    },
    hu_20sz_iro: {
      domain: 'person',
      lifespan: { minDeath: 1905, maxBirth: 1985, fallbackKeywords: ['20 szazad', 'nyugat'] },
      requireAnyText: ['iro', 'kolto', 'regenyiro', 'dramairo', 'irodalom']
    },
    jat_80as_film: { domain: 'film', yearRange: [1980, 1989] },
    jat_90es_film: { domain: 'film', yearRange: [1990, 1999] },
    jat_2000es_film: { domain: 'film', yearRange: [2000, 2009] },
    kviz_nobel: {
      domain: 'person',
      requireAwardQids: NOBEL_AWARD_QIDS,
      requireTextIfNoEntity: ['nobel']
    },
    alt_francia_spanyol_varos: {
      domain: 'settlement',
      countries: ['Q142', 'Q29'],
      countryText: ['franciaorszag', 'francia', 'spanyolorszag', 'spanyol', 'france', 'french', 'spain', 'spanish']
    },
    alt_olasz_varos: {
      domain: 'settlement',
      countries: ['Q38'],
      countryText: ['olaszorszag', 'olasz', 'italy', 'italian']
    },
    alt_nemet_varos: {
      domain: 'settlement',
      countries: ['Q183', 'Q40'],
      countryText: ['nemetorszag', 'nemet', 'ausztria', 'osztrak', 'germany', 'german', 'austria', 'austrian']
    },
    alt_skandinav_balti: {
      domain: 'settlement',
      countries: ['Q34', 'Q20', 'Q35', 'Q33', 'Q189', 'Q191', 'Q211', 'Q37']
    },
    alt_balkani_varos: {
      domain: 'settlement',
      countries: ['Q224', 'Q403', 'Q218', 'Q36', 'Q213', 'Q214', 'Q219', 'Q41', 'Q215', 'Q225', 'Q236', 'Q222', 'Q221']
    },
    hu_varos: {
      domain: 'settlement',
      countries: ['Q28']
    },
    hu_falu_kistelepules: {
      domain: 'settlement',
      countries: ['Q28']
    },
    hu_folyo_to: {
      domain: 'geo',
      countries: ['Q28'],
      countryText: [
        'magyarorszag', 'magyar', 'budapest', 'varmegye', 'megye', 'dunantul',
        'alfold', 'balaton', 'duna', 'tisza', 'matra', 'bukk', 'bakony',
        'mecsek', 'zemplen', 'pilis', 'borzsony', 'velence', 'orseg', 'ujbuda',
        'szentimrevaros'
      ]
    },
    kviz_vilag_fovaros: {
      domain: 'settlement',
      excludeCountries: EUROPEAN_COUNTRY_QIDS
    },
    hu_dunantul_varos: {
      domain: 'settlement',
      countries: ['Q28'],
      requireAnyText: ['dunantul', 'gyor moson sopron', 'vas varmegye', 'vas megye', 'zala', 'veszprem', 'somogy', 'baranya', 'tolna', 'fejer', 'komarom esztergom'],
      excludeText: ['szabolcs', 'hajdu bihar', 'bekes varmegye', 'bekes megye', 'csongrad', 'jasz nagykun', 'bacs kiskun', 'borsod', 'heves varmegye', 'heves megye', 'nograd']
    },
    hu_alfold_telepules: {
      domain: 'settlement',
      countries: ['Q28'],
      requireAnyText: ['alfold', 'tiszantul', 'szabolcs', 'hajdu bihar', 'bekes varmegye', 'bekes megye', 'csongrad', 'jasz nagykun', 'bacs kiskun', 'pest varmegye', 'pest megye'],
      excludeText: ['gyor moson sopron', 'vas varmegye', 'vas megye', 'zala varmegye', 'zala megye', 'veszprem varmegye', 'veszprem megye', 'somogy varmegye', 'somogy megye', 'baranya varmegye', 'baranya megye', 'tolna varmegye', 'tolna megye', 'komarom esztergom']
    },
    hu_furdovaros: {
      domain: 'settlement',
      countries: ['Q28'],
      requireAnyText: ['gyogyfurdo', 'termalfurdo', 'gyogyviz', 'gyogyhely', 'furdo']
    },
    hu_hataron_tul: {
      domain: 'settlement',
      excludeCountries: new Set(['Q28']),
      excludeText: ['magyarorszag varosai']
    },
    alt_vilag_varos: {
      domain: 'settlement',
      excludeCountries: EUROPEAN_COUNTRY_QIDS,
      excludeText: [
        'magyarorszag varosai', 'nemetorszag varosai', 'franciaorszag varosai',
        'olaszorszag varosai', 'spanyolorszag varosai', 'cities in france',
        'cities in germany', 'cities in italy', 'cities in spain', 'cities in the united kingdom'
      ]
    },
    alt_nem_eu_orszag: {
      domain: 'country',
      excludeQids: EU_27_QIDS,
      excludeTitleNorms: EU_27_NAMES
    },
    alt_szigetorszag: {
      domain: 'country',
      requireAnyText: ['szigetallam', 'szigetorszag', 'szigetcsoport', 'island country', 'island nation', 'archipelagic']
    },
    alt_usa_allam: {
      domain: 'us_state'
    },
    alt_hegyseg_vilag: {
      domain: 'geo',
      excludeText: ['alpok', 'karpatok', 'pireneusok', 'apenninek', 'magyarorszag hegysegei', 'europa hegysegei', 'mountains of europe']
    },
    alt_labda_nelkul_sport: {
      excludeText: [
        'labdarugas', 'kosarlabda', 'kezilabda', 'roplabda', 'vizilabda',
        'tenisz', 'asztalitenisz', 'golf', 'baseball', 'rogbi', 'krikett',
        'football', 'soccer', 'basketball', 'handball', 'volleyball',
        'water polo', 'tennis', 'rugby', 'cricket'
      ]
    },
    hu_etel_paprika_nelkul: {
      excludeText: ['paprikas', 'porkolt', 'gulyas', 'lecso', 'halaszle', 'tokany']
    }
  };

  const EXTRA_HU_HINTS = {
    "hu_easy_budapesti_metro_vagy_villamosmeg": ["budapest metroallomasai","budapest villamosvonalai","budapesti csomopont","bkk megallo","foldalatti allomas","budapest terei"],
    "hu_easy_budapesti_metromegallo_aminek_a": ["budapest metroallomasai","budapest terei","foldalatti allomas","m1 metro","m2 metro","m3 metro"],
    "hu_easy_budapesti_nevezetesseg_amit_a_tu": ["budapest latnivaloi","vilagorokseg budapesten","budapesti muemlek","orszaghaz","budai var","operahaz"],
    "hu_easy_budapesti_varosresz_a_duna_pesti": ["budapest varosreszei","pest varosresz","budapesti kerulet","lakotelep","belvaros","duna bal part"],
    "hu_easy_dolog_ami_a_magyar_csaladi_ebed": ["csaladi ebed","magyar vendeglatas","etkezesi szokas","asztali tarsalgas","sutemeny kinalas","hazigazda"],
    "hu_easy_dolog_ami_a_magyar_koronazasi_je": ["magyar koronazasi jelvenyek","szent korona","orszagalma","jogar","koronazasi palast","parlament kupolacsarnok"],
    "hu_easy_dolog_ami_a_postan_vagy_ugyintez": ["ugyintezes","sorban allas","varakozas","postahivatal","nyitvatartas","sorszamhuzas"],
    "hu_easy_dolog_ami_egy_lakotelepi_lakasba": ["panelhaz","lakotelep","tarsashaz","epuletresz","erkely","kaputelefon"],
    "hu_easy_dolog_ami_egy_magyar_fesztivalon": ["zenei fesztival","sziget fesztival","koncertelmeny","fesztivalozas","kempingezes","nyari fesztival"],
    "hu_easy_dolog_ami_egy_magyar_piacon_mind": ["zoldseg","gyumolcs","piaci termek","tejtermek","friss aru","vasarcsarnok"],
    "hu_easy_dolog_ami_egy_tipikus_balatoni_s": ["balatoni strand","strandetel","vizieszkoz","strandfelszereles","langos","hekk"],
    "hu_easy_dolog_ami_nelkul_nincs_vasarnapi": ["magyar konyha","vasarnapi ebed","husleves","rantott hus","porkolt","hagyomanyos fogas"],
    "hu_easy_dolog_amit_szinte_mindenki_eszik": ["karacsonyi etel","halaszle","toltott kaposzta","bejgli","unnepi fogas","magyar karacsony"],
    "hu_easy_dolog_amit_szuleink_vagy_nagyszu": ["haztartasi targy","ujrahasznositas","csomagolas","befottesuveg","nejlonzacsko","tarolo doboz"],
    "hu_easy_dolog_vagy_hely_ami_egy_balatoni": ["balaton","balatoni varos","strandetel","balatoni nyaralas","hekk","langos"],
    "hu_easy_edesseg_amit_a_kisboltban_vagy_b": ["edesseg","csokoladeszelet","turo rudi","cukorka","nasi","bufe kinalat"],
    "hu_easy_hely_budapesten_ahol_nyaron_kiul": ["budapest parkjai","budapest terei","rakpart","szorakozohely budapesten","talalkozopont","nyari kiulos hely"],
    "hu_easy_hires_magyar_labdarugo_a_multbol": ["magyar labdarugok","magyar valogatott labdarugo","aranycsapat","aranylabdas","labdarugo legenda","kozepcsatar"],
    "hu_easy_hires_magyar_meseiro_vagy_rajzfi": ["magyar meseiro","rajzfilmrendezo","animacios rendezo","gyermekirodalom","magyar irok","pannonia filmstudio"],
    "hu_easy_hires_magyar_sportolo_akit_kulfo": ["magyar sportolok","magyar olimpiai bajnokok","magyar uszok","magyar labdarugok","magyar okolvivok","vilagbajnok sportolo"],
    "hu_easy_iskolai_menzarol_ismeros_etel_va": ["fozelek","menzaetel","magyar konyha","tesztaetel","leves","iskolai etkezes"],
    "hu_easy_ismert_magyar_tiktok_os_vagy_inf": ["magyar influenszer","tiktokker","tartalomgyarto","kozossegi media","magyar videoblogger","youtuber"],
    "hu_easy_karacsonyi_vasarban_kaphato_etel": ["karacsonyi vasar","forralt bor","kurtoskalacs","mezeskalacs","utcai etel","teli ital"],
    "hu_easy_klasszikus_magyar_sutemeny_amit": ["magyar sutemeny","desszert","tepsis suti","cukraszsutemeny","pite","kalacs"],
    "hu_easy_magyar_csokolade_vagy_napolyifaj": ["magyar edessegek","csokoladeszelet","napolyi","marcipan","edesipar","csokolademarka"],
    "hu_easy_magyar_dal_amit_mindenki_ismer_a": ["magyar slager","bulizene","popdal","klasszikus magyar dal","hazibuli zene","konnyuzene"],
    "hu_easy_magyar_ettermi_vagy_bufe_ital": ["ital","froccs","palinka","kaveital","udito","vendeglatohely"],
    "hu_easy_magyar_focicsapat_az_elvonalbol": ["magyar labdarugocsapatok","nb i csapat","budapesti focicsapat","videki klub","labdarugo klub","bajnokcsapat"],
    "hu_easy_magyar_fozelek_amit_az_iskolai_m": ["fozelek","magyar konyha","zoldsegetel","rantas","habaras","menzaetel"],
    "hu_easy_magyar_gyermekmusor_vagy_meseelo": ["magyar gyermekmusor","esti mese","babfilm","rajzfilmsorozat","magyar televizio","gyerekmusor"],
    "hu_easy_magyar_haztartasban_hasznalt_kla": ["tisztitoszer","mosogatoszer","mosopor","haztartasi vegyiaru","fertotlenito","oblitoszer"],
    "hu_easy_magyar_hegyseg_ahova_osszel_tura": ["magyarorszag hegysegei","eszaki kozephegyseg","dunantuli kozephegyseg","turazasi celpont","hegyseg","termeszetjaras"],
    "hu_easy_magyar_internetes_mem_vagy_vicce": ["internetes mem","magyar szleng","szalloige","viralis video","popkultura","vicces idezet"],
    "hu_easy_magyar_kiraly_akirol_szinte_mind": ["magyarorszag kiralya","arpad haz","magyar uralkodok","kozepkori magyarorszag","koronazott kiraly","hadi vezeto"],
    "hu_easy_magyar_konyhai_eszkoz_vagy_fusze": ["konyhai eszkoz","fuszer","magyar konyha","fokhagymanyomo","pirospaprika","fakanal"],
    "hu_easy_magyar_nemzeti_jelkep_vagy_unnep": ["magyarorszag nemzeti jelkepei","allami jelkep","kokarda","magyar zaszlo","magyar cimer","koronazasi palast"],
    "hu_easy_magyar_nepdal_vagy_kozismert_dal": ["magyar nepdalok","nepzene","nepdalgyujtes","kodaly zoltan","bartok bela","hagyomanyos dallam"],
    "hu_easy_magyar_peksegben_kaphato_sos_pek": ["peksutemeny","pogacsa","sos sutemeny","kelt teszta","magyar pekseg","kifli"],
    "hu_easy_magyar_pop_vagy_mulatosslager_am": ["magyar slager","mulatos zene","popdal","lakodalmas zene","konnyuzene","magyar dal"],
    "hu_easy_magyar_radios_vagy_teves_reklams": ["reklamszlogen","marketing","televizios reklam","radios reklam","szlogen","markakommunikacio"],
    "hu_easy_magyar_rajzfilmfigura_akinek_vic": ["magyar rajzfilmek","mesefigura","pannonia filmstudio","animacios film","babfilm","magyar mesehos"],
    "hu_easy_magyar_rapper_vagy_hiphop_eloado": ["magyar rapperek","magyar hiphopeloadok","rap eloado","trap zene","hiphop egyuttes","magyar konnyuzene"],
    "hu_easy_magyar_sorozat_amit_a_teveben_ad": ["magyar televizios sorozatok","magyar telenovella","magyar vigjateksorozat","tevesorozat","napi sorozat","magyar dramai sorozat"],
    "hu_easy_magyar_sportcsarnok_vagy_ismert": ["magyarorszag stadionjai","magyarorszagi sportcsarnokok","arena","labdarugo stadion","budapesti sportletesitmeny","kezilabda csarnok"],
    "hu_easy_magyar_szineszno_vagy_komika": ["magyar szinesznok","szinmuvesz","kossuth dijas szineszno","nemzet szinesze","szinhazi szineszno","magyar komika"],
    "hu_easy_magyar_szo_amit_nehez_lenne_lefo": ["magyar nyelv","szokincs","kifejezes","magyar konyha","erzelem","nyelveszeti sajatossag"],
    "hu_easy_magyar_telepules_aminek_vicces_v": ["magyarorszag kozsegei","magyarorszag varosai","magyar telepules","szokatlan helynev","magyar falu","varmegyei kozseg"],
    "hu_easy_magyar_televizios_musorvezeto_va": ["magyar musorvezetok","televizios riporter","magyar ujsagiro","hiradomusorvezeto","szorakoztato musorvezeto","teves szemelyiseg"],
    "hu_easy_magyar_to_a_balatonon_kivul": ["magyarorszagi to","alloviz","mesto","banyato","szikes to","holtag"],
    "hu_easy_magyar_tortenelmi_alak_aki_penze": ["magyar kiraly","erdelyi fejedelem","allamferfi","szabadsagharcos","forint bankjegy","magyar kolto"],
    "hu_easy_magyar_tortenelmi_esemeny_amit_m": ["magyarorszag tortenelme","honfoglalas","allamalapitas","szabadsagharc","rendszervaltas","tortenelmi evszam"],
    "hu_easy_magyar_tortenelmi_szemely_akirol": ["magyar tortenelmi szemely","szabadsagharc","magyar koltok","magyar irok","hadvezer","utcanev"],
    "hu_easy_magyar_valosagshow_vagy_tehetseg": ["magyar valosagshow","tehetsegkutato musor","magyar televizios musor","enekes verseny","reality show","szorakoztato musor"],
    "hu_easy_magyar_var_amit_az_iskolai_kiran": ["magyarorszag varai","magyar var","kozepkori var","vegvar","fellegvar","eroditmeny"],
    "hu_easy_magyar_vigjatek_amit_mindenki_id": ["magyar vigjatek","magyar filmvigjatek","kultuszfilm","szalloige","magyar mozifilm","filmklasszikus"],
    "hu_easy_magyarorszagi_domb_hegy_vagy_kil": ["magyarorszag hegyei","hegyseg","hegycsucs","dombsag","kilato","magaslat"],
    "hu_easy_magyarorszagi_egyetemi_varos": ["magyarorszag varosai","megyei jogu varos","egyetemvaros","felsooktatas magyarorszagon","egyetem","magyar varos"],
    "hu_easy_magyarorszagi_megyeszekhely": ["megyeszekhely","megyei jogu varos","varmegye szekhelye","magyarorszag varosai","kozigazgatasi kozpont"],
    "hu_easy_magyarorszagi_varos_ahol_hires_f": ["magyarorszag varosai","fesztivalvaros","kulturalis esemeny","busojaras","szegedi szabadteri","magyar varos"],
    "hu_easy_magyarorszagon_athalado_autopaly": ["magyarorszag autopalyai","gyorsforgalmi ut","autopalya","korgyuru","kozuti halozat","m jelzesu ut"],
    "hu_easy_magyarorszagon_nepszeru_kavehazi": ["jeges kave","jeges tea","hideg ital","kaveital","frappe","nyari frissito"],
    "hu_easy_magyarorszagon_nepszeru_sor_vagy": ["sortipus","lager sor","vilagos sor","barna sor","buzasor","kezmuves sor"],
    "hu_easy_nasi_amit_szivesen_viszel_vonatr": ["sos ragcsalnivalo","nasi","chips","gumicukor","aszalt gyumolcs","utikaja"],
    "hu_easy_sportesemeny_amit_magyarorszagon": ["magyarorszagi sportesemeny","nemzetkozi verseny","futoverseny","uszas","forma 1 magyar nagydij","balaton atuszas"],
    "hu_easy_strandkaja_a_balatonon_vagy_a_st": ["strandetel","gyorsetel","utcai etel","langos","hekk","bufeetel"],
    "hu_easy_tipikus_magyar_kifogas_ha_kesel": ["forgalmi dugo","tomegkozlekedes keses","kifogas kesesre","kozlekedesi baleset","busz keses","metro keses"],
    "hu_easy_tipikus_magyar_reggeli_vagy_szen": ["reggeli etel","szendvicsfeltet","tejtermek","felvagott","tojasetel","magyar reggeli"],
    "hu_easy_tipikus_szilveszteri_dolog_vagy": ["szilveszter","ujevi etel","lencsefozelek","virsli","unnepi szokas","tuzijatek"],
    "hu_easy_valami_amit_a_mav_rol_vagy_buszo": ["magyar allamvasutak","vasuti kozlekedes","vonatkeses","kalauz","szemelyvagon","tomegkozlekedes"],
    "kr2_alt_auto_alkatresz": ["gepjarmu","autoalkatresz","gepkocsi","jarmutechnika","belso egesu motor","karosszeria"],
    "kr2_alt_butor": ["butor","lakberendezes","ulobutor","asztal","szekreny","belsoter"],
    "kr2_alt_ekszer": ["ekszer","divatkiegeszito","nemesfem","otvosmuveszet","testekeszites","dragako"],
    "kr2_alt_erzelem_hangulat": ["erzelem","hangulat","pszichologia","lelekallapot","affektus","emberi erzes"],
    "kr2_alt_furdoszoba": ["furdoszoba","higienia","szaniter","testapolas","tisztalkodas","furdes"],
    "kr2_alt_iskolai_irodai": ["iroszer","irodai eszkoz","iskolai eszkoz","rajzeszkoz","papiripar","iroda"],
    "kr2_alt_kave_tea_tipus": ["kave","kaveital","forro ital","tea","kavehaz","eszpresszo"],
    "kr2_alt_kemping_felszereles": ["kemping","turazas","turafelszereles","satorozas","hegymaszas","szabadidosport"],
    "kr2_alt_konyha_fuszernoveny": ["fuszer","fuszernoveny","izesito","gasztronomia","gyogynoveny","etelizesites"],
    "kr2_alt_labbeli": ["labbeli","cipofajta","csizma","ruhazat","szandal","cipokeszites"],
    "kr2_alt_lakas_helyiseg": ["helyiseg","epuletresz","lakas","lakoepulet","belsoepiteszet","szoba"],
    "kr2_alt_penznem": ["penznem","penz","valuta","fizetoeszkoz","bankjegy","erme"],
    "kr2_alt_repulo_eszkoz": ["legijarmu","repules","repulogep","helikopter","legiballonsport","pilota nelkuli"],
    "kr2_alt_strand_kellek": ["strand","furdozes","uszoda","vizisport","furdoruha","nyari udules"],
    "kr2_alt_szinarnyalat": ["szin","szinarnyalat","pigment","szintan","alapszin","szinspektrum"],
    "kr2_alt_unnep_kellek": ["karacsony","karacsonyi disz","unnep","husvet","szilveszter","nepszokas"],
    "kr2_hu_hiphop_pop": ["magyar popenekesek","magyar rapperek","magyar hiphopeloadok","magyar konnyuzene","magyar enekesek","magyar zenei egyuttesek"],
    "kr2_hu_magyar_film": ["magyar filmek","magyar jatekfilm","magyar filmtortenet","oscar dijas magyar film","magyar mozi","magyar filmrendezes"],
    "kr2_hu_magyar_keresztnev": ["magyar keresztnevek","noi keresztnev","ferfi keresztnev","utonev","magyar utonevek","nevunnep"],
    "kr2_hu_magyar_komikus": ["magyar humoristak","stand up komikus","dumaszinhaz","pesti kabare","kabarista","komedias"],
    "kr2_hu_magyar_sor_bor_ital": ["magyar sorok","magyar palinkak","magyar likorok","szeszes ital","magyar sorgyarak","magyar pezsgok"],
    "kr2_hu_magyar_unnep": ["magyarorszagi unnepek","nemzeti unnep","munkaszuneti nap","emleknap magyarorszagon","jeles nap","nephagyomanyi unnep"],
    "kr2_hu_magyar_vezeteknev": ["magyar vezeteknevek","csaladnev","magyar csaladnev","leggyakoribb vezeteknevek","vezeteknev"],
    "kr2_hu_park_liget": ["budapest parkjai","budapest zoldteruletei","kozpark budapesten","varosliget","margitsziget","budapesti liget"],
    "kr2_hu_radio_tv_csatorna": ["magyarorszagi televizioadok","magyarorszagi radioadok","kereskedelmi televizio","kozszolgalati radio","televiziocsatorna","radioallomas"],
    "kr2_hu_rockzenekar": ["magyar rockegyuttesek","magyar metalegyuttesek","rockzenekar","hard rock egyuttes","magyar zenekarok","beatzenekar"],
    "kr2_jat_fagylalt_iz": ["fagylalt","edesseg","jegkrem","fagylaltiz","gyumolcsfagylalt","desszert"],
    "kr2_jat_kerteszeti_eszkoz": ["kerti szerszam","kerteszeti eszkoz","kerteszet","mezogazdasagi eszkoz","talajmuveles","szerszam"],
    "kr2_jat_kozossegi_platform": ["kozossegi halozat","kozossegi media","csevego alkalmazas","uzenetkuldo","online platform"],
    "kr2_jat_levesfajta": ["leves","levesek","magyar konyha","foetel","gasztronomia","etel"],
    "kr2_jat_mobiljatek": ["mobiljatek","okostelefon jatek","android jatek","ios jatek","alkalmazas","videojatek"],
    "kr2_jat_rock_zenekar": ["rockzenekar","metalzenekar","hard rock egyuttes","gitarzenekar","rockegyuttes","zenei egyuttes"],
    "kr2_jat_sajtfajta": ["sajt","sajtfajta","tejtermek","erlelt sajt","tejipar","gasztronomia"],
    "kr2_jat_scifi_film": ["sci-fi film","tudomanyos-fantasztikus film","urhajos film","disztopikus film","cyberpunk","mozifilm"],
    "kr2_jat_sitcom": ["szituacios komedia","sitcom","vigjateksorozat","tevesorozat","amerikai sorozat"],
    "kr2_jat_sporteszkoz": ["sporteszkoz","labda","sportfelszereles","edzoeszkoz","sulyzo","utes"],
    "kr2_jat_tech_marka": ["elektronikai vallalat","technologiai ceg","szamitogepgyarto","szorakoztato elektronika","mobilgyarto"],
    "kr2_jat_valosagshow": ["valosagshow","tehetsegkutato","televizios musor","vetelkedo","teve show"],
    "kr2_jat_vigjatek_film": ["vigjatek film","filmvigjatek","szatira","parodia film","humorfilm","mozivigjatek"],
    "kr2_jat_zenekozpont_app": ["streaming szolgaltatas","zenei alkalmazas","videomegoszto","streaming platform","online video"],
    "kr2_kviz_europai_varos": ["europai fovaros","europai nagyvaros","metropolisz","tortenelmi varos","turisztikai celpont","varosi agglomeracio"],
    "kr2_kviz_tanc_vilag": ["tanc","tancstilus","tarsastanc","neptanc","balett","tancmuveszet"],
    "kr3_alt_afrikai_allat": ["afrika faunaja","szavanna","emlosfaj","vadallat","nagymacska","foemlos"],
    "kr3_alt_ajandek_otlet": ["ajandek","szuletesnap","unnep","konyv","parfum","hasznalati targy"],
    "kr3_alt_allati_hang": ["allathang","hangadas","bioakusztika","hangutanzo szo","allati kommunikacio","allatvilag"],
    "kr3_alt_bogyos_gyumolcs": ["bogyos gyumolcs","gyumolcs","bogyo","kerti noveny","termes","cserje"],
    "kr3_alt_bolti_reszleg": ["kereskedelem","szupermarket","elelmiszer","aruhaz","kiskereskedelem","aruosztaly"],
    "kr3_alt_citrus_egzotikus_gyumolcs": ["citrusfele","tropusi gyumolcs","deligyumolcs","egzotikus gyumolcs","gyumolcs","novenyfaj"],
    "kr3_alt_csaladi_rokonsag": ["rokonsag","csalad","rokonsagi fok","hazassag","leszarmazas","csaladi kapcsolat"],
    "kr3_alt_edeny_fajta": ["fozoedeny","sutoedeny","konyhaeszkoz","fazek","serpenyo","konyhatechnika"],
    "kr3_alt_edzes_kellek": ["sporteszkoz","edzes","fitnesz","eroedzes","konditerem","torna"],
    "kr3_alt_egeszsegugyi_tunet": ["tunet","orvostudomany","betegseg","kormeghatarozas","fajdalom","korallapot"],
    "kr3_alt_elektromos_haztartasi_gep": ["haztartasi gep","konyhai gep","villamos keszulek","mosogep","hutoszekreny","elektrotechnika"],
    "kr3_alt_elobaszoba_targy": ["eloszoba","butor","lakberendezes","tarolo","szekreny","fogas"],
    "kr3_alt_elsosegely_kellek": ["elsosegely","kotszer","fertotlenites","gyogyaszati eszkoz","orvosi eszkoz","sebellatas"],
    "kr3_alt_erdo_elovilag_elem": ["erdo","novenyzet","fa","gomba","tajkep","termeszet"],
    "kr3_alt_esti_rutin": ["mindennapi elet","alvas","higienia","hazimunka","szokas","pihenes"],
    "kr3_alt_eveszkoz_talalas": ["evoeszkoz","teritek","asztali edeny","ivoeszkoz","ivopohar","talalas"],
    "kr3_alt_farm_targy": ["mezogazdasagi gep","mezogazdasag","allattartas","gazdasagi epulet","tanya","novenytermesztes"],
    "kr3_alt_fogapolas_termek": ["szajhigienia","fogapolas","fogkefe","fogaszat","higienia","fogkrem"],
    "kr3_alt_gyerek_jatekszer": ["jatek","gyerekjatek","jatekszer","tarsasjatek","epitokocka","kartyajatek"],
    "kr3_alt_gyokerzoldseg": ["gyokerzoldseg","gumos noveny","zoldsegfele","hagymafele","kaposztafele","eheto noveny"],
    "kr3_alt_gyujtemeny_targy": ["gyujto","gyujtes","numizmatika","filatelia","hobbi","emlektargy"],
    "kr3_alt_gyumolcsle_iz": ["gyumolcs","gyumolcsle","uditoital","limonade","ital","gyumolcstea"],
    "kr3_alt_hajapolas_termek": ["hajapolas","fodraszat","sampon","hajformazas","kozmetika","higienia"],
    "kr3_alt_haloszoba_targy": ["haloszoba","agynemu","butor","alvas","matrac","textilia"],
    "kr3_alt_hegyvidek_elem": ["hegyseg","hegymaszas","sisport","alpesi","szikla","gleccser"],
    "kr3_alt_irasi_eszkoz": ["iroeszkoz","rajzeszkoz","iroszer","toll","ceruza","festeszet"],
    "kr3_alt_iskolai_helyiseg": ["iskola","oktatas","tanterem","kozneveles","helyiseg","iskolaepulet"],
    "kr3_alt_jatszoter_elem": ["jatszoter","gyerekjatek","szabadidoszer","hinta","csuszda","kozterulet"],
    "kr3_alt_kenyertipus": ["kenyer","pekaru","sutemeny","pekszakma","kovasz","tesztafele"],
    "kr3_alt_kozlekedesi_tabla": ["kozuti jelzes","kresz","kozlekedesi tabla","forgalomiranyitas","utburkolati jel","kozuti kozlekedes"],
    "kr3_alt_kozmetikai_termek": ["kozmetika","smink","szepsegapolas","borapolas","kozmetikum","arckrem"],
    "kr3_alt_meroeszkoz": ["meroeszkoz","muszer","merestechnika","merleg","homero","idomerorendszer"],
    "kr3_alt_nappali_program": ["hobbi","szabadido","tarsasjatek","olvasas","videojatek","kezimuves"],
    "kr3_alt_nappali_targy": ["nappali","ulobutor","lakberendezes","karpitozas","kanape","fotel"],
    "kr3_alt_noveny_resze": ["novenytan","noveny reszei","virag","botanika","novenyi anatomia","gyoker"],
    "kr3_alt_nyar_kellek": ["nyar","hutes","klimaberendezes","fagylalt","fenyvedelem","strand"],
    "kr3_alt_nyaralasi_tevekenyseg": ["turizmus","szabadido","nyaralas","vizisport","udules","varosnezes"],
    "kr3_alt_nyari_ruha": ["nyari ruhazat","ruhadarab","ing","nadrag","ruhazat","papucs"],
    "kr3_alt_olajos_mag": ["olajos mag","diofele","mak","mag","termes","eheto mag"],
    "kr3_alt_reggeli_rutin": ["mindennapi elet","higienia","reggeli","kave","szokas","szemelyes higienia"],
    "kr3_alt_salata_osszetevok": ["zoldseg","leveleszoldseg","salata","salatanoveny","etelalapanyag","gasztronomia"],
    "kr3_alt_sator_kellek": ["kemping","satorozas","turazas","piknik","outdoor","sator"],
    "kr3_alt_sportruhazat": ["sportruhazat","sportfelszereles","ruhazat","vedofelszereles","atletika","labbeli"],
    "kr3_alt_szabadidos_hely": ["szorakozas","kulturalis intezmeny","muzeum","szinhaz","mozi","kozmuvelodes"],
    "kr3_alt_szarnyas_baromfi": ["baromfi","haziasitott madar","madarfaj","tyukalak","ludfele","baromfitenyesztes"],
    "kr3_alt_szemelyes_iratok": ["okmany","szemelyazonosito","igazolvany","kartya","hatosagi igazolvany","kozigazgatas"],
    "kr3_alt_taska_tipus": ["taska","borond","poggyasz","divatkiegeszito","hatizsak","tarolo"],
    "kr3_alt_tel_kellek": ["tel","ho","futes","teli sport","telieszkoz","jeg"],
    "kr3_alt_teli_ruha": ["teli ruhazat","ruhadarab","felsoruhazat","ruhazat","kabat","kotes"],
    "kr3_alt_tengerpart_elem": ["tengerpart","partvidek","tengeri allat","kagylo","homok","ocean"],
    "kr3_alt_utazas_jarmu_elem": ["jarmutechnika","gepjarmu","vasuti kocsi","biztonsagi eszkoz","utaster","kozlekedes"],
    "kr3_alt_utca_elem": ["kozterulet","utcabutor","varosrendezes","kozvilagitas","utca","infrastruktura"],
    "kr3_alt_uzlet_tipus": ["kereskedelem","kiskereskedelem","uzlet","bolt","szolgaltatas","vendeglatas"],
    "kr3_alt_vadallat_eu": ["emlosfaj","europa faunaja","vadallat","vadvilag","szarvasfele","ragadozo"],
    "kr3_alt_viragcsokor_elem": ["disznoveny","virag","vagott virag","novenyfaj","kerti noveny","lagyszaru"],
    "kr3_hu_budapesti_domb_sziget": ["budapest hegyei","budapest szigetei","budai hegyseg","dunai sziget","varosresz budapesten","termeszetvedelmi terulet"],
    "kr3_hu_budapesti_hid_alagut": ["budapest hidjai","dunai hid budapesten","vasuti hid budapesten","kozuti hid budapesten","duna atkelohid","fovarosi hid"],
    "kr3_hu_budapesti_villamos_busz": ["budapest metroallomasai","budapest terei","budapesti csomopont","bkk megallo","budapesti villamos","budapest kozlekedese"],
    "kr3_hu_dunai_telepules": ["duna menti telepulesek","magyarorszag varosai","magyarorszag kozsegei","pest varmegye","duna parti varos","magyar telepules"],
    "kr3_hu_magyar_alkoholmentes_ital": ["magyar asvanyvizek","uditoital","energiaital","alkoholmentes ital","italmarka","szensavas udito"],
    "kr3_hu_magyar_bank_biztosito": ["magyarorszag bankjai","magyarorszagi biztositok","penzintezet","kereskedelmi bank","biztositotarsasag","penzugyi szolgaltato"],
    "kr3_hu_magyar_bevasarlokozpont": ["budapest bevasarlokozpontjai","magyarorszagi bevasarlokozpontok","plaza","vasarcsarnok","uzletkozpont","bevasarlokozpont"],
    "kr3_hu_magyar_focista_aranycsapat": ["aranycsapat","magyar labdarugok","olimpiai bajnok labdarugo","magyar valogatott","vb ezustermes","klasszikus focista"],
    "kr3_hu_magyar_gyerekdal": ["magyar gyerekdalok","mondoka","gyermekdal","magyar nepdal","ovodas dal","nepi gyermekjatek"],
    "kr3_hu_magyar_jatekos_vetelkedo": ["magyar vetelkedok","kvizmusor","televizios vetelkedo","jatekmusor","magyar televizios musor","szorakoztato musor"],
    "kr3_hu_magyar_koret_martas": ["magyar konyha","koret","savanyusag","martas","salata","magyar etel"],
    "kr3_hu_magyar_mai_focista": ["magyar labdarugok","magyar valogatott labdarugo","nb i jatekos","europa bajnoksag","labdarugo","kozeppalyas"],
    "kr3_hu_magyar_mernok_feltalalo": ["magyar feltalalok","magyar mernokok","talalmany","muszaki feltalalo","magyar tudos","gepeszmernok"],
    "kr3_hu_magyar_mese_konyv": ["magyar gyermekirodalom","magyar mesekonyv","ifjusagi regeny","magyar regenyek","meseiro","mesekonyv"],
    "kr3_hu_magyar_olimpiai_helyszin": ["magyarorszag stadionjai","magyarorszagi sportcsarnokok","versenypalya","sportletesitmeny","budapesti stadion","arena magyarorszagon"],
    "kr3_hu_magyar_online_portal": ["magyar hirportalok","online ujsag","magyar weboldalak","internetes media","hirszolgaltato","magyar sajto"],
    "kr3_hu_magyar_radios_musorvezeto": ["magyar musorvezetok","magyar televizio","magyar radiosok","televizios szemelyiseg","talkshow musorvezeto","riporter"],
    "kr3_hu_magyar_sajt_tejtermek": ["magyar sajtok","tejtermek","sajtfajta","hungarikum","turo keszitmeny","magyar tejipar"],
    "kr3_hu_magyar_tea_kave_szorp": ["kavemarka","teamarka","szorpmarka","italmarka","gyumolcsszorp","magyar elelmiszeripar"],
    "kr3_jat_auto_szuperauto": ["sportauto","szuperauto","luxusautogyarto","olasz sportauto","nemet autogyarto"],
    "kr3_jat_bolti_udito_iz": ["uditoital","energiaital","szensavas ital","gyumolcsiz","italizesito","izvilag"],
    "kr3_jat_csoki_edesseg_marka": ["csokolade marka","edessegipari vallalat","cukorka","kekszmarka","edessegmarka"],
    "kr3_jat_divatmarka_luxus": ["luxusmarka","divathaz","parfummarka","haute couture","olasz divatmarka","francia divathaz"],
    "kr3_jat_fantasy_varazsleny": ["mitikus leny","sarkany","tunde","torpe","fantasy irodalom","mesealak"],
    "kr3_jat_film_mufaj": ["filmmufaj","thriller","film noir","westernfilm","dokumentumfilm","dramafilm"],
    "kr3_jat_foci_bajnoksag": ["labdarugo-bajnoksag","labdarugokupa","elso osztalyu bajnoksag","europai kupa","futballbajnoksag"],
    "kr3_jat_fotel_gaming_setup": ["billentyuzet","szamitogepes eger","monitor","periferia","videojatek tartozek","asztali berendezes"],
    "kr3_jat_gyorsetterem_lanc": ["gyorsetterem","etteremlanc","kavezolanc","hamburger etterem","franchise halozat"],
    "kr3_jat_jatek_konzol_gyarto": ["jatekkonzol","kezigep","otthoni konzol","videojatek-rendszer","konzolgyarto"],
    "kr3_jat_karacsony_szokas": ["karacsonyi disz","karacsonyi szimbolum","adventi szokas","karacsonyfa","unnepi dekoracio"],
    "kr3_jat_kartyajatek_klasszikus": ["kartyajatek","franciakartya","magyarkartya","poker","szerencsejatek","asztali jatek"],
    "kr3_jat_kerti_party": ["grillezes","faszenes grill","kerti butor","hutotaska","szabadteri sutes","faszen"],
    "kr3_jat_kitalalt_szuperero": ["szuperkepesseg","szuperhos kepesseg","lathatatlansag","telepatia","idoutazas","kepregeny"],
    "kr3_jat_koktel_klasszikus": ["koktel","alkoholos ital","kevert ital","mocktail","rumos koktel","barital"],
    "kr3_jat_mexikoi_etel": ["mexikoi konyha","del-amerikai etel","tortilla","babos etel","chili","latin-amerikai konyha"],
    "kr3_jat_minecraft_elem": ["minecraft","sandbox videojatek","jatekbeli targy","pixeljatek","mojang","fiktiv leny"],
    "kr3_jat_motor_marka": ["motorkerekpar-gyarto","motorkerekpar","robogo","japan motormarka","olasz motormarka"],
    "kr3_jat_mozi_kellek": ["filmszinhaz","mozijegy","pattogatott kukorica","mozibufe","vetitoterem","haromdimenzios szemuveg"],
    "kr3_jat_party_snack": ["sos ragcsalnivalo","nasi","chips","pattogatott kukorica","martogatos","sajt"],
    "kr3_jat_sportmarka": ["sportruhazat","sportcipo gyarto","sportmarka","atletikai felszereles","edzoruha"],
    "kr3_jat_strand_jatek": ["strandjatek","vizisport","strandroplabda","frizbi","kajakozas","buvarkodas"],
    "kr3_jat_sushi_azsiai_etel": ["japan etel","azsiai konyha","tesztaetel","rizses etel","leves","street food"],
    "kr3_jat_szuletesnap_elem": ["szuletesnapi unnep","leggiomb","konfetti","torta","unnepi kellek","ajandek"],
    "kr3_jat_zenei_kulcsszo": ["koncert","zenei fesztival","hangositas","szinpad","mikrofon","erosito"],
    "kr3_kviz_amerikai_varos": ["egyesult allamokbeli varos","amerikai nagyvaros","eszak-amerika","del-amerika","metropolisz","varos"],
    "kr3_kviz_energiatermeles_mod": ["energiaforras","megujulo energia","eromu","villamosenergia-termeles","fosszilis energiahordozo","napenergia"],
    "kr3_kviz_epiteszeti_anyag_korszak": ["epitoanyag","epiteszet","korszeru epitoanyag","termesko","kovezet","femipar"],
    "kr3_kviz_europai_sziget": ["europai sziget","foldkozi-tengeri sziget","szigetorszag","tengeri sziget","szigetcsoport","foldrajzi hely"],
    "kr3_kviz_irodalmi_mufaj": ["irodalmi mufaj","epika","lira","drama","szepirodalom","versforma"],
    "kr3_kviz_noveny_orvosi_hasznalat": ["gyogynoveny","fitoterapia","gyogytea","illoolaj","novenyi hatoanyag","gyogyszernoveny"],
    "kr3_kviz_romai_birodalom_elem": ["romai birodalom","okori roma","romai szenatus","gladiator","legio","romai allam"],
    "kr3_kviz_vilag_fovaros_eu_szomszed": ["europai nagyvaros","regionalis kozpont","tartomanyi szekhely","kikotovaros","ipari kozpont","tortenelmi varos"],
    "kr3_kviz_vilag_zaszlo_szin": ["nemzeti zaszlo","trikolor","piros feher kek","szuveren allam","allami jelkep","vexillologia"],
    "kr_alt_csipo_allat": ["fullank","hartyasszarnyuak","csiporovar","mergezo allat","csalansejt","rovar"],
    "kr_alt_halevo_allat": ["ragadozo emlos","vizimadar","ragadozo hal","ragadozo madar","halevo","tengeri emlos"],
    "kr_alt_haziallat_kellek": ["kutyatartas","macskatartas","allattartas","haziallat","poraz","nyakorv"],
    "kr_alt_legfuvo_eszkoz": ["legtechnika","szellozes","futes","haztartasi gep","ventilator","legaramlas"],
    "kr_alt_lencses_targy": ["optikai eszkoz","lencse","optika","szemuveg","fenykepezogep","tavcso"],
    "kr_alt_mosas_kellek": ["mosas","mososzer","tisztitoszer","haztartasi vegyi aru","haztartasi gep","ruhatisztitas"],
    "kr_alt_okostelefon_kivaltott": ["meroeszkoz","irodai eszkoz","hirkozlesi eszkoz","szorakoztato elektronika","nyomtatott kiadvany","idomerorendszer"],
    "kr_alt_szivas_eszkoz": ["vakuum","haztartasi gep","szivattyu","fejlabu","tapadokorong","szivoeszkoz"],
    "kr_hu_gyogyfurdo": ["magyarorszag furdoi","budapest gyogyfurdoi","gyogyfurdo","termalfurdo","strandfurdo","barlangfurdo"],
    "kr_hu_hid_orszagos": ["magyarorszag hidjai","budapest hidjai","dunai hid","tiszai hid","kozuti hid","vasuti hid"],
    "kr_jat_chips_snack_marka": ["burgonyachips","ropogtatnivalo","snack marka","nachos","sos sutemeny","elesztes nelkuli nas"],
    "kr_jat_csipos_etel": ["csipos etel","chilis fogas","halaszle","paprikas etel","curry","koreai etel"],
    "kr_jat_japan_marka": ["japan vallalat","japan autogyarto","japan elektronikai gyarto","japan marka","tokioi szekhely"],
    "kr_jat_jatekmarka": ["jatekgyarto","epitojatek","jatekbaba","gyerekjatek","jatekmarka","akciofigura"],
    "kr_jat_nemzetkozi_uzletlanc": ["ruhazati uzletlanc","divatmarka","kiskereskedelmi lanc","cipobolt","fast fashion","aruhazlanc"],
    "kr_jat_sport_rugas": ["labdarugas","kuzdosport","kick-box","rogbi","harcmuveszet","labdajatek"],
    "kr_jat_szosz_martas": ["martas","szosz","salataontet","martogatos","fuszerszosz","paradicsomszosz"],
    "kr_jat_tojas_etel": ["tojasetel","rantotta","omlett","tukortojas","frittata","posirozott tojas"],
    "kr_jat_zold_termeny": ["zoldsegfelek","gyumolcsfelek","kaposztafelek","uborka","brokkoli","levelzoldseg"],
    "krn_alt_a_gyuruk_ura_egyik_szereploje": ["a gyuruk ura szereploi","kozepfolde szereploi","tolkien szereplok","hobbitok","tundek","fantasy szereplo"],
    "krn_alt_a_piros_egy_arnyalata": ["szin","piros arnyalat","voros","szinarnyalat","festeszet","pigment"],
    "krn_alt_ajtotipus": ["ajto","epiteszet","nyilaszaro","bejarati ajto","belsoepiteszet"],
    "krn_alt_allat_amelyik_csapatban_vagy_fal": ["emlosallatok","falka","csorda","tarsas allat","ragadozo emlos","vandorlas"],
    "krn_alt_allat_amelyik_ejszaka_aktiv": ["ejszakai allat","bagolyfele","denever","ragadozo","emlos","nocturnal"],
    "krn_alt_allat_amelyik_ket_labon_jar_de_n": ["ropkeptelen madar","foemlos","erszenyes","ketlabu","futomadar","emlos"],
    "krn_alt_allat_amelyik_teli_almot_alszik": ["teli alom","hibernacio","ragcsalo","medvefele","emlos","denever"],
    "krn_alt_allat_ami_foleg_rovarokat_eszik": ["rovarevo","ragadozo allat","keteltu","hullo","pokszabasu","rovarfogyaszto"],
    "krn_alt_allat_ami_gyorsabban_fut_egy_emb": ["emlos","ragadozo","novenyevo","futomadar","nagyvad","szarazfoldi allat"],
    "krn_alt_allat_ami_nagyobb_vagy_nehezebb": ["nagytestu emlos","emlosfajok","patasok","ragadozo emlos","elefantfelek","medvefelek"],
    "krn_alt_allat_aminek_szarva_vagy_agancsa": ["kerodzo","szarvasfele","tolkosszarvu","parosujju patas","agancs","emlos"],
    "krn_alt_allat_amivel_a_dzsungelben_talal": ["esoerdo","tropusi allat","emlos","majomfele","nagymacska","dzsungel"],
    "krn_alt_allva_hasznalt_kozlekedesi_vagy": ["jarmu","roller","gordeszka","silec","sporteszkoz","elektromos jarmu"],
    "krn_alt_almafajta": ["almafajta","alma","gyumolcsfajta","nemesitett alma","gyumolcstermesztes"],
    "krn_alt_app_ahol_rovid_videokat_porgetsz": ["kozossegi media platform","videomegoszto szolgaltatas","rovid video alkalmazas","mobilalkalmazas","tartalommegoszto","elo kozvetites"],
    "krn_alt_app_amin_videohivast_lehet_indit": ["azonnali uzenetkuldo","videotelefon alkalmazas","kommunikacios szoftver","konferencia szoftver","voip szolgaltatas","chat alkalmazas"],
    "krn_alt_app_vagy_oldal_ahol_szallast_jeg": ["weboldal","mobilalkalmazas","szallasfoglalas","online utazasi iroda","legitarsasag","turizmus"],
    "krn_alt_apple_kutyu_vagy_szolgaltatas": ["apple termekek","apple szolgaltatasok","apple inc","ios eszkoz","macintosh","okostelefon apple"],
    "krn_alt_asasra_hasznalt_szerszam": ["kezi szerszamok","kerti szerszam","foldmunkagep","epitoipari eszkoz","aso es lapat","mezogazdasagi eszkoz"],
    "krn_alt_asztaltipus_a_lakasban": ["butor","asztal","lakberendezes","belteri butor","asztalosipar"],
    "krn_alt_atlatszo_szintelen_ital": ["ivoviz","asvanyviz","edesitoszer nelkuli udito","szeszital","parlatok","szintelen italok"],
    "krn_alt_biztonsagi_eszkoz_a_lakasban": ["biztonsagtechnika","erzekelo","tuzvedelem","riasztorendszer","zar","lakasbiztonsag"],
    "krn_alt_bo_olajban_sult_etel": ["olajban sult","rantott etel","sutott etel","magyar konyha","gyorsetel","street food"],
    "krn_alt_bongeszo_amit_netezeshez_hasznal": ["webbongeszo","bongeszo","internetes szoftver","bongeszomotor","szoftver"],
    "krn_alt_cipofajta": ["labbeli","cipo","sportcipo","bakancs","csizma","divat"],
    "krn_alt_citrusfele": ["citrusfele","gyumolcs","deligyumolcs","rutafele","citrus","noveny"],
    "krn_alt_csokimarka_amit_biztosan_ettel_m": ["csokolade","csokimarka","edesipar","edesseg","bonbon","tablas csokolade"],
    "krn_alt_csokiszelet_a_kassza_mellol": ["csokoladeszeletek","edessegmarkak","csokolade termek","karamellas csoki","ostyas csoki","mars termek"],
    "krn_alt_deszkaval_vegzett_sport_a_tarsas": ["deszkas sport","vizisport","telisport","gordeszkazas","extremsport","szorf"],
    "krn_alt_dieta_vagy_etrend_tipus": ["etrend","dieta","vegetarianizmus","veganizmus","bojt","taplalkozas"],
    "krn_alt_dinoszauruszfaj": ["dinoszaurusz","dinoszaurusznem","krata kori","jura kori","theropoda","kihalt hullo"],
    "krn_alt_disney_gonosz": ["disney gonosztevok","disney karakterek","antagonista szereplo","animacios film gonosz","rajzfilm szereplo","tundermese gonosz"],
    "krn_alt_disney_hercegno": ["disney hercegnok","disney karakterek","animacios film szereplo","mesehosnok","disney franchise","rajzfilm szereplo"],
    "krn_alt_dolog_a_termeszetben_ami_alapbol": ["termeszet","kek szin","virag","madar","egbolt","ocean"],
    "krn_alt_dolog_ami_elolvad_ha_kint_hagyod": ["olvadas","fagylalt","jeg","viasz","szilard anyag","csokolade"],
    "krn_alt_dolog_ami_konnyen_osszegabalyodi": ["fulhallgato","kabel","zsinor","karacsonyfaego","poraz","karkoto"],
    "krn_alt_dolog_ami_megduzzad_vagy_megno_v": ["szivacs","gabona","peksutemeny","huvelyes","nedvszivo","elelmiszer"],
    "krn_alt_dolog_ami_megved_a_naptol": ["fenyvedelem","naptej","napszemuveg","arnyekolo","kalap","uv vedelem"],
    "krn_alt_dolog_ami_ragados_vagy_maszatol": ["ragasztoanyag","szennyezodes","suru folyadek","konyhai hozzavalo","etelmaradek","ragados anyag"],
    "krn_alt_dolog_ami_rajta_van_az_elelmisze": ["tapanyag","elelmiszer jeloles","szenhidrat es zsir","kaloriatartalom","taplalkozasi adat","zsirsavak"],
    "krn_alt_dolog_ami_zajt_ad_amikor_elindul": ["gep","jarmu","haztartasi gep","szerszamgep","motoros eszkoz","elektromos eszkoz"],
    "krn_alt_dolog_amiben_valamilyen_szuro_va": ["szuroberendezes","haztartasi gepek","autoalkatresz","szuresi technologia","kavefozo","porszivo"],
    "krn_alt_dolog_amihez_elem_vagy_tolto_kel": ["akkumulator","szarazelem","taviranyito","elektronikai eszkoz","hordozhato keszulek","okoseszkoz"],
    "krn_alt_dolog_aminek_fogantyuja_van": ["edeny","bogre","borond","esernyo","taska","fogantyu"],
    "krn_alt_dolog_aminek_kellemetlen_a_hangj": ["akusztikai jelenseg","surlodas","hangkeltes","iskolai felszereles","jatekter eszkoz","zajforras"],
    "krn_alt_dolog_amire_az_idojaras_jelentes": ["veszelyes idojarasi jelenseg","meteorologiai riasztas","viharok","csapadekformak","szelvihar","extreme idojaras"],
    "krn_alt_dolog_amit_a_borodre_ragasztasz": ["gyogyaszati tapasz","sebellatas","ragtapasz","borapolasi tapasz","elsosegely eszkoz","transzdermalis tapasz"],
    "krn_alt_dolog_amit_a_legtobb_iskolai_tas": ["taneszkozok","iroda es iskolaszer","konyvek es fuzetek","papiraru","vagoeszkoz","iskolai felszereles"],
    "krn_alt_dolog_amit_az_auto_kesztyutartoj": ["gepjarmu okmany","kozuti biztonsag","autos kiegeszito","kotelezo felszereles","autos tartozek","forgalmi engedely"],
    "krn_alt_dolog_amit_gyufaval_vagy_ongyujt": ["tuzgyujtas","vilagitotest","futesberendezes","tabori tuz","gyertyak","kandallok"],
    "krn_alt_dolog_amit_ha_leejtesz_nagy_valo": ["uveg","keramia","porcelan","edeny","torekeny targy","optikai eszkoz"],
    "krn_alt_dolog_amit_hasznalat_elott_fel_k": ["folyadek","szuszpenzio","gyumolcsle","aeroszol","szosz","emulzio"],
    "krn_alt_dolog_amit_spray_bol_fujnak_ki": ["aeroszolos termek","testapolasi szer","rovarriaszto","kozmetikai spray","illatszer","permetezheto anyag"],
    "krn_alt_dolog_amit_tilos_felvinni_a_repu": ["repulesbiztonsag","vagoszerszamok","tiltott targyak","kezifegyver","veszelyes anyag","kezi poggyasz"],
    "krn_alt_dolog_amivel_edesiteni_lehet_a_k": ["edesitoszer","cukor","szirup","mez","elelmiszer adalek","kave"],
    "krn_alt_edesvizi_hal": ["edesvizi hal","csontos halak","pontyfelek","harcsafelek","horgaszhal","folyami hal"],
    "krn_alt_edzotermi_gyakorlat": ["eroedzes","sulyzos edzes","testepites gyakorlat","fitness gyakorlat","konditermi gyakorlat","sajat testsulyos gyakorlat"],
    "krn_alt_egy_cipo_resze": ["labbeli alkatresze","cipo resze","cipotalp","cipofuzo","felsoresz","cipok","labbelik"],
    "krn_alt_egy_ing_vagy_polo_resze": ["ruhazati resz","ruhadarab","textilipar","galleros","szabas","oltozkodes"],
    "krn_alt_egy_repulogep_resze_kivul_vagy_b": ["repulogep","repules","legijarmu","hajtomu","szarny","futomu"],
    "krn_alt_eheto_gombafajta": ["eheto gombak","gombafajok","kalapos gomba","erdogomba","termesztett gomba","gombaszat"],
    "krn_alt_elegans_ruhadarab_eskuvore_vagy": ["alkalmi ruhazat","estelyi ruha","ferfi oltony","unnepi viselet","baliruha","formalis oltozek"],
    "krn_alt_elektromos_barkacsgep": ["szerszamgep","barkacsgep","furogep","furesz","csiszologep","elektromos szerszam"],
    "krn_alt_elnevezes_egy_allat_lakhelyere": ["allati lakhely","feszek","odu","barlang","istallo","allattartas"],
    "krn_alt_elo_szinpadi_musor_vagy_eloadas": ["eloadomuveszet","szinhazi mufaj","zenei rendezveny","szinpadi musor","szorakoztatoipar","komedia eloadas"],
    "krn_alt_engedely_amit_egy_app_elkerhet_a": ["mobil operacios rendszer","adatvedelem","okostelefon funkcio","alkalmazas engedely","kamera es mikrofon","rendszerjogosultsag"],
    "krn_alt_erjesztett_etel_vagy_ital": ["erjesztett elelmiszer","savanyitott etel","tejtermek erjesztes","fermentalas","joghurt es kefir","koreai konyha"],
    "krn_alt_eszkoz_ami_a_sutemenysuteshez_ke": ["sutemenysutes","konyhai eszkozok","cukraszeszkoz","haztartasi kisgep","sutoforma","konyhatechnika"],
    "krn_alt_eszkoz_ami_kozelebb_hozza_vagy_f": ["optikai eszkoz","lencse","tavcso","mikroszkop","latcso","nagyito"],
    "krn_alt_eszkoz_amivel_meriteni_lehet_val": ["konyhai eszkozok","talaloeszkoz","folyadekmerito","haztartasi edeny","merokanal","vodor es tal"],
    "krn_alt_etel_ami_hidegen_es_melegen_is_f": ["magyar konyha","foetel","tesztaetel","palacsinta","rakott etel","pizza"],
    "krn_alt_etel_amit_eves_elott_meg_kell_to": ["hejas gyumolcs","olajos magvak","tropusi gyumolcs","rakfelek","kagylok","pucolando etel"],
    "krn_alt_etel_amit_sokan_kezzel_esznek": ["gyorsetel","street food","szendvics","pizza","snack","sult hus"],
    "krn_alt_etel_vagy_hozzavalo_amit_reszeln": ["etelalapanyag","sajt","zoldseg","gyumolcs","konyhaeszkoz","gasztronomia"],
    "krn_alt_etelizesito_amit_az_asztalra_tes": ["etelizesito","fuszer","szosz","so","ecet","gasztronomia"],
    "krn_alt_extra_amiert_a_fapados_legitarsa": ["legikozlekedes","fapados legitarsasag","poggyaszszabaly","utasfelvetel","repuloteri szolgaltatas","beszallokartya"],
    "krn_alt_extrem_sport": ["extremsport","ejtoernyozes","adrenalinsport","szabadidosport","legisport","vizisport"],
    "krn_alt_fafajta_amit_az_erdoben_vagy_par": ["lombhullato fak","fak","hazai fafajok","erdeszeti noveny","orokzold fak","parkfak"],
    "krn_alt_fank_vagy_peksutemeny_fajta": ["peksutemeny","fank","edes teszta","pekseg","sutemeny","kelt teszta"],
    "krn_alt_feherjedus_etel_vagy_alapanyag": ["feherjeforras","huvelyesek","husfelek","olajos magvak","taplalkozas","sporttaplalkozas"],
    "krn_alt_fejfedo_vagy_sapkafajta": ["fejfedo","kalap","sapka","ruhadarab","viselet","baret"],
    "krn_alt_fotoszerkeszto_alkalmazas": ["kepszerkeszto szoftver","grafikai szoftver","fotoszerkesztes","mobilalkalmazas","adobe termek","digitalis kepfeldolgozas"],
    "krn_alt_frizura_vagy_hajviselet": ["hajviseletek","frizurak","hajstilus","hajfonas","hajvagas","hajformazas"],
    "krn_alt_funkcio_vagy_elem_az_instagramon": ["instagram szolgaltatas","kozossegi media funkcio","meta platforms","kepmegoszto alkalmazas","rovid video","kozvetites"],
    "krn_alt_funkcio_vagy_gomb_a_youtube_on": ["youtube szolgaltatas","videolejatszo funkcio","felhasznaloi felulet","hangvezerles","multimedia lejatszas","online video"],
    "krn_alt_google_szolgaltatas_vagy_termek": ["google szolgaltatasok","google termekek","alphabet inc","webes alkalmazas","okostelefon szoftver","felhoszolgaltatas"],
    "krn_alt_gozzel_mukodo_dolog_vagy_gep": ["gozgep","gozmozdony","vasalo","goztisztito","gozfurdo","vizgoz"],
    "krn_alt_gyakori_fobia_vagy_felelem": ["fobia","szorongasos zavar","felelem","pszichologia","mentalis zavar"],
    "krn_alt_gyogyszerforma_tablettan_kivul_i": ["gyogyszerforma","gyogyszereszet","tabletta","kapszula","szirup","kenocs"],
    "krn_alt_gyorsetteremlanc": ["gyorsetteremlancok","vendeglato lanc","amerikai gyorsetterem","hamburger lanc","nemzetkozi etterem","franchise rendszer"],
    "krn_alt_gyumolcs_aminek_szoros_erdes_vag": ["gyumolcsok","egzotikus gyumolcs","tropusi gyumolcs","csonthajas gyumolcs","bogyos gyumolcs","szoros heju gyumolcs"],
    "krn_alt_gyumolcs_amit_altalaban_hejastol": ["gyumolcs","almatarmesu","csonthajas","bogyogyumolcs","kerti gyumolcs","gyumolcsfa"],
    "krn_alt_gyumolcs_vagy_zoldseg_ami_belul": ["gyumolcsok","zoldsegek","gyokerzoldseg","almafajtak","fokhagyma es hagyma","novenyi termek"],
    "krn_alt_hagymanal_kisebb_zoldseg": ["zoldseg","huvelyes","gyokerzoldseg","konyhakerti noveny","eheto noveny","gumos zoldseg"],
    "krn_alt_halfajta_akar_a_tanyeron_akar_a": ["halfaj","edesvizi hal","tengeri hal","csontos hal","horgaszhal","halfele"],
    "krn_alt_hang_amit_reggel_hallasz_ha_kiny": ["madarhang","varosi zaj","kozlekedesi zaj","villamos","vonat","funyiro"],
    "krn_alt_harcmuveszet": ["harcmuveszetek","kuzdosportok","japan harcmuveszet","brazil harcmuveszet","onvedelmi sport","birkozo es utos sport"],
    "krn_alt_harry_potter_szereplo": ["harry potter szereplok","roxfort szereplok","varazslo szereplo","j k rowling szereploi","fantasy irodalom","mardekar es griffendel"],
    "krn_alt_haztaji_allat": ["haziallatok","haszonallatok","baromfi","gazdasagi allat","allattenyesztes","parosujju patas"],
    "krn_alt_hires_hajo_a_valosagbol_vagy_fil": ["hajo","oceanjaro","hadihajo","kalozhajo","tortenelmi hajo","fikcionalis hajo"],
    "krn_alt_horrorfilm_sorozat": ["horrorfilm","filmsorozat","slasher","filmfranchise","amerikai horror"],
    "krn_alt_hullofaj_ami_ma_is_el": ["hullok","kigyofajok","gyikfajok","teknosfajok","krokodilfelek","allatfajok"],
    "krn_alt_igazolvany_vagy_engedely_amire_s": ["okmany","igazolvany","engedely","bankkartya","hivatalos irat","szemelyazonossag"],
    "krn_alt_ismert_gyorsettermi_szendvics_va": ["gyorsetterem","hamburger","szendvics","gyorsetel","mcdonalds","burger king"],
    "krn_alt_ismert_tancmozdulat_vagy_stilus": ["tanc","tancstilus","tarsastanc","neptanc","tancmozdulat","koreografia"],
    "krn_alt_ismert_to_itthon_vagy_kulfoldon": ["magyarorszag tavai","europa tavai","alloviz","termeszetes to","mesterseges to","viztarozo"],
    "krn_alt_jarmu_vagy_mod_amivel_vizen_lehe": ["vizi jarmuvek","hajok","csonakok","vizisport eszkoz","vitorlashajo","motorcsonak"],
    "krn_alt_jegkrem_vagy_fagylaltmarka": ["jegkrem","fagylalt","fagylaltmarka","desszert","fagyasztott edesseg","unilever"],
    "krn_alt_jegyzetelesre_vagy_irasra_valo_a": ["jegyzetelo alkalmazas","irodai szoftver","szovegszerkeszto","produktivitas szoftver","mobilalkalmazas","felho alapu jegyzet"],
    "krn_alt_kapcsolo_vagy_beallitas_a_telefo": ["okostelefon","vezetek nelkuli","beallitas","adatkapcsolat","mobiltelefon","funkcio"],
    "krn_alt_karamellas_csoki_vagy_edesseg": ["karamell","csokoladeszelet","edesseg","cukorka","mars","mondelez"],
    "krn_alt_kardioedzes_vagy_mozgasforma": ["kardio","aerob edzes","fitnesz","futas","kerekparozas","testmozgas"],
    "krn_alt_kartya_ami_a_penztarcadban_lehet": ["bankkartyak","szemelyi okmanyok","fizetoeszkoz","elektronikus fizetes","hitelkartya","azonosito kartya"],
    "krn_alt_kavezolanc": ["kavezolanc","kavezo","etteremlanc","franchise","kaveuzlet"],
    "krn_alt_kefe_vagy_ecsettipus": ["kefe","ecset","tisztitoeszkoz","szepsegapolas","festoeszkoz","higieniai eszkoz"],
    "krn_alt_kerekek_nelkuli_jarmu": ["vizi jarmuvek","legi jarmuvek","hajok es csonakok","helikopterek","legparnas jarmu","kozlekedesi eszkoz"],
    "krn_alt_kezmuves_hobbi_amivel_ajandekot": ["kezimunka","kezmuvesseg","nepmuveszet","textilmuveszet","keramiamuveszet","hobbi es alkotas"],
    "krn_alt_kihalt_allat_dino_vagy_barmi_mas": ["kihalt allat","dinoszaurusz","kihalt gerinces","ostorteneti allat","fosszilis faj","kihalt faj"],
    "krn_alt_kisallat_kellek_vagy_finomsag_a": ["kisallat","haziallat","allattartas","kutyakellek","macskakellek","jutalomfalat"],
    "krn_alt_klasszikus_mese_amit_minden_gyer": ["nepmesek","tundermesek","grimm testverek mesei","gyermekirodalom","klasszikus mese","allatmese"],
    "krn_alt_koktel_amit_egy_barban_kikerhets": ["koktelok","kevert italok","alkoholos ital","iba hivatalos koktel","barital","rum alapu koktel"],
    "krn_alt_konyhai_eszkoz_amihez_nem_kell_a": ["konyhai eszkozok","evoeszkozok","sutoeszkoz","konyhai felszereles","kezi szerszamok","elokeszito eszkoz"],
    "krn_alt_konyhai_fozesi_vagy_sutesi_mod": ["konyhai eljaras","gasztronomia","etelkeszites","sutes","fozes","hokozles"],
    "krn_alt_kozlekedesi_szabalyszeges_amiert": ["kozlekedes","kresz","szabalysertes","buntetes","gyorshajtas","jarmuvezetes"],
    "krn_alt_kresz_tabla_amit_mindenki_felism": ["kozuti jelzotablak","kresz jelzes","elsobbsegi tabla","tilalmi tabla","tajekoztato tabla","kozlekedesi szabaly"],
    "krn_alt_krumplibol_keszult_koret_vagy_et": ["burgonya","koret","burgonyas etel","sult krumpli","gasztronomia","magyar konyha"],
    "krn_alt_kup_alaku_targy_vagy_etel": ["kup","mertani test","hasznalati targy","fagylalt","kozuti eszkoz","novenytermes"],
    "krn_alt_kutyu_amiben_van_beepitett_mikro": ["elektronika","hangrogzites","mikrofon","infokommunikacio","szorakoztato elektronika","okoseszkoz"],
    "krn_alt_labdajatek_ahol_labbal_is_beleer": ["labdarugas valtozatok","labdajatekok","teremfoci","csapatsportok","strandfoci","futsal"],
    "krn_alt_lapos_kenyer_vagy_palacsintafele": ["laposkenyer","palacsintafele","tesztaetel","kenyerfele","lepenykenyer","nemzetkozi konyha"],
    "krn_alt_laptopmarka": ["szamitogepgyarto","laptop","elektronikai ceg","informatikai ceg","hardvergyarto"],
    "krn_alt_legitarsasag": ["legitarsasag","repules","fapados legitarsasag","legiforgalom","polgari repules"],
    "krn_alt_lofajta": ["lofajta","lo","teliver","poni","allattenyesztes","hazilo"],
    "krn_alt_madar_ami_nagyobb_egy_tyuknal": ["madarfaj","ragadozo madar","vizimadar","futomadar","nagymadar","madarak"],
    "krn_alt_marka_aminek_allat_van_a_logojab": ["marka","vallalat","autoipar","ruhazati marka","logo","italmarka"],
    "krn_alt_marvel_film": ["marvel filmek","marvel moziuniverzum","szuperhos filmek","kepregeny adaptacio","bosszuallok","akciofilm sorozat"],
    "krn_alt_mergezo_allat": ["mergezo allat","mergeskigyo","vipera","kobra","skorpio","mergetermelo"],
    "krn_alt_microsoft_program_vagy_app": ["microsoft szoftver","alkalmazas","irodai szoftver","operacios rendszer","felhoszolgaltatas","fejlesztoeszkoz"],
    "krn_alt_minta_vagy_print_egy_ruhan": ["textilminta","szovetminta","divatminta","ruhaminta","geometriai minta","allatminta"],
    "krn_alt_mitologiai_vagy_mesebeli_leny": ["mitologiai leny","mesebeli leny","legendas leny","folklor","gorog mitologia","fantasy leny"],
    "krn_alt_mod_ahogyan_tojast_el_lehet_kesz": ["tojasetelek","reggeli etel","konyhatechnologia","sutott tojas","fott tojas","hidegkonyhai etel"],
    "krn_alt_munka_ahol_egyenruhat_hordanak": ["rendvedelmi szervek","egeszsegugyi szakma","egyenruhas foglalkozas","tuzoltosag","rendorseg","vamugy"],
    "krn_alt_nagyobb_testu_kutyafajta": ["kutyafajta","juhaszkutya","munkakutya","szanhuzokutya","orias kutya","ebtenyesztes"],
    "krn_alt_nepszeru_netflix_sorozat": ["netflix sorozatok","televizios sorozatok","streaming sorozat","drama sorozat","thriller sorozat","amerikai sorozat"],
    "krn_alt_nintendo_jateksorozat": ["nintendo videojatek","nintendo franchise","videojatek-sorozatok","konzoljatek","platformjatek","nintendo karakterek"],
    "krn_alt_okostelefon_marka": ["okostelefon gyarto","mobiltelefon marka","okostelefonok","mobiltelefon","elektronikai gyarto"],
    "krn_alt_olyan_gyumolcs_amit_nyersen_es_s": ["gyumolcsok","sutemeny alapanyag","gyumolcsleves","csonthajas gyumolcs","hazai gyumolcs","termofak gyumolcse"],
    "krn_alt_online_fizetesre_vagy_utalasra_h": ["fizetesi rendszer","fintech","mobilalkalmazas","online fizetes","banki alkalmazas","penzugy"],
    "krn_alt_oriasi_elo_allat_ami_egy_autonal": ["tengeri emlos","balnafele","elefantfele","szilascet","porcos hal","nagymeretu emlos"],
    "krn_alt_ostya_vagy_keksz_van_benne_csoki": ["csokoladeszeletek","ostyas edesseg","kekszes csokolade","edessegmarkak","nestle termekek","mondelez termekek"],
    "krn_alt_papagajfajta": ["papagajfele","madarfaj","diszmadar","tropusi madar","kalitkamadar"],
    "krn_alt_papirfajta_amivel_talalkozol_a_h": ["papir","papirtermek","higieniai papir","csomagolopapir","iroszer","celluloz"],
    "krn_alt_parfummarka": ["parfum","divathaz","illatszer","kozmetikai marka","luxusmarka","francia divathaz"],
    "krn_alt_pizzafeltet": ["pizzafeltet","olasz konyha","sajt","felvagott","zoldseg","elelmiszer"],
    "krn_alt_platform_ahol_zenet_hallgatsz": ["zenei streaming","hangstreaming szolgaltatas","zenelejatszo alkalmazas","online zenehallgatas","streaming szolgaltato","zenei platform"],
    "krn_alt_por_allagu_dolog_a_konyhaban_vag": ["fuszer","elelmiszer alapanyag","tisztitoszer","kozmetikum","por allagu","konyhai alapanyag"],
    "krn_alt_poszt_a_focipalyan": ["labdarugas jatekosposztok","labdarugo poszt","csapatfelallas","tamado poszt","vedo poszt","kozeppalyas"],
    "krn_alt_programozasi_nyelv": ["programozasi nyelv","informatika","szoftverfejlesztes","objektumorientalt","szkriptnyelv"],
    "krn_alt_rantott_vagy_sult_csirkes_etel": ["baromfietelek","csirkehus etel","rantott etel","sult csirke","gyorsetel","husetel"],
    "krn_alt_reggelizopehely_marka": ["reggelizopelyhek","gabonapelyhek","muzlimarka","elelmiszermarka","nestle termek","kelloggs termek"],
    "krn_alt_regi_arkadjatek": ["arkadjatekok","klasszikus videojatek","retro jatek","jatekgep","akciojatek","nyolcvanas evek jatek"],
    "krn_alt_regi_kutyu_amit_ma_mar_kivalt_a": ["elektronikai eszkoz","fenykepezogep","ora","navigacio","hanghordozo","muszaki eszkoz"],
    "krn_alt_resz_vagy_zona_egy_repuloteren": ["repuloter","legikozlekedes","terminal","hatarellenorzes","repuloallas","utaster"],
    "krn_alt_rizses_etel": ["rizsetelek","toltott etelek","olasz konyha","magyaros etel","koret es foetel","gabonaetel"],
    "krn_alt_ruhaanyag_vagy_textilia": ["textiliak","termeszetes szal","szovetek","szintetikus szal","kelmeanyag","gyapju es pamut"],
    "krn_alt_ruhamarka_amit_a_plazaban_is_meg": ["ruhazati markak","divatmarkak","kiskereskedelmi lanc","sportmarkak","fast fashion","cipomarka"],
    "krn_alt_salatatipus": ["salatak","salataetelek","hidegkonyha","zoldsegsalata","majonezes salata","koretetel"],
    "krn_alt_sampon_vagy_tusfurdomarka": ["sampon","tusfurdo","kozmetikai marka","hajapolas","testapolas","drogeria"],
    "krn_alt_shrek_szereplo": ["shrek szereplo","shrek filmek","dreamworks karakter","animacios szereplo","mesefigura"],
    "krn_alt_sorozat_vagy_tevemufaj": ["televizios mufajok","filmmufajok","szituacios komedia","dokumentumfilm","valosagshow","drama mufaj"],
    "krn_alt_sport_ahol_el_kell_kapni_a_labda": ["labdajatekok","csapatsportok","kezilabda es kosar","amerikai sport","elkapos sport","palyasport"],
    "krn_alt_sport_ahol_kesztyut_viselnek": ["kuzdosport","okolvivas","sportag","labdajatek","kesztyu","sulyemeles"],
    "krn_alt_sport_ahol_van_kapus": ["csapatsportagak","labdajatekok","kapus poszt","olimpiai csapatsport","golszerzo sport","vizilabda es kezi"],
    "krn_alt_sport_amit_altalaban_fuvon_jatsz": ["csapatsport","labdajatek","labdarugas","gyeplabda","krikett","golf"],
    "krn_alt_sport_amit_egyedul_is_lehet_vers": ["egyeni sportagak","olimpiai sportagak","uszosport","atletika","triatlon","allokepessegi sport"],
    "krn_alt_sport_amit_halo_folott_jatszanak": ["utos sport","roplabda","tenisz","labdajatek","halos sportag","padel"],
    "krn_alt_sport_amit_utovel_vagy_bottal_ja": ["utos sportagak","labdajatekok","olimpiai sportagak","utok es botok","asztalitenisz","gyeplabda"],
    "krn_alt_sport_vagy_jatek_amit_egyszerre": ["biliard","snooker","labdajatek","asztali jatek","golyosport","ugyessegi jatek"],
    "krn_alt_sportag_ahol_sisakot_hordanak": ["sportag","kerekparsport","jegkorong","lovassport","extremsport","vedofelszereles"],
    "krn_alt_sportag_ahol_szabad_rugni_az_ell": ["kuzdosportok","harcmuveszetek","teljes kontaktus sport","kickbox","thaibox","rugos harcmuveszet"],
    "krn_alt_sportag_ahol_szaltoznak_vagy_buk": ["torna sport","akrobatika","muugras","olimpiai sportag","extremsport","tornasz"],
    "krn_alt_star_wars_szereplo": ["star wars szereplo","csillagok haboruja","jedi lovag","sith","droid","galaktikus birodalom"],
    "krn_alt_szakma_ahol_elromlott_dolgokat_j": ["szakma","mesterember","javitas","karbantartas","technikus","kisipar"],
    "krn_alt_szakma_ahol_gyerekekkel_foglalko": ["pedagogus szakma","oktatasi foglalkozas","gyermekorvoslas","fejlesztopedagogia","logopedia","gyermekneveles"],
    "krn_alt_szakma_ahol_sokat_kell_rajzolni": ["tervezo szakma","epiteszet","grafikai tervezes","animacios szakma","vizualis muveszet","muveszeti oktatas"],
    "krn_alt_szallodalanc": ["szallodalancok","nemzetkozi szallodacsoport","vendeglatoipar","szallodaipar","hotelmarka","turizmus"],
    "krn_alt_szektipus": ["ulobutorok","szekek","irodai butor","lakberendezes","fotelek","uloke"],
    "krn_alt_szendvicstipus": ["szendvics","gyorsetel","hidegkonyha","kenyer","etel","peksutemeny"],
    "krn_alt_szosz_az_azsiai_konyhabol": ["azsiai szoszok","kinai konyha","japan konyha","etelizesitok","szojaszosz","pasztak es szoszok"],
    "krn_alt_targy_ami_vilagit_de_nem_lampa": ["fenyforras","gyertya","kijelzo","projektor","vilagitotest","fenykibocsatas"],
    "krn_alt_targy_amin_van_cipzar": ["ruhazati kiegeszito","felsoruhazat","taskak es borondok","cipzaros ruha","divatcikk","utazotaska"],
    "krn_alt_targy_amit_a_zsebedben_hordasz": ["mindennapi targyak","szemelyes targy","kommunikacios eszkoz","zar es kulcs","penztarca tartalom","elektronikai eszkoz"],
    "krn_alt_targy_amit_ket_kezzel_erdemes_fo": ["hangszerek","jarmu iranyitas","kormanykerek","huros hangszer","konyhai edeny","kezben tartott targy"],
    "krn_alt_targy_amit_szinte_mindenki_elves": ["mindennapi targy","kulcs","telefon","szemuveg","taviranyito","fulhallgato"],
    "krn_alt_targy_vagy_butor_ami_osszecsukha": ["osszecsukhato","butor","kemping","esernyo","laptop","kempingszek"],
    "krn_alt_taskafajta": ["taska","hatizsak","borond","poggyasz","kiegeszito","hordtaska"],
    "krn_alt_teafajta": ["tea","teafajta","gyogytea","ital","kinai tea","tea noveny"],
    "krn_alt_tejalapu_ital": ["tejalapu ital","kaveital","meleg ital","tejtermek","ital","turmix"],
    "krn_alt_tejfajta_vagy_novenyi_tej": ["tejtermekek","allati tej","novenyi italok","tejhelyettesito","laktozmentes termek","gabonatej"],
    "krn_alt_tekercsben_arult_mindennapi_dolo": ["papirtermek","ragasztoszalag","csomagoloanyag","higieniai papir","tekercs","kotszer"],
    "krn_alt_telefontartozek_vagy_kiegeszito": ["telefontartozek","telefontok","okostelefon kiegeszito","tolto","memoriakartya","autos tarto"],
    "krn_alt_termeszetes_dolog_amit_az_egen_l": ["egitestek","csillagaszati objektum","legkori jelenseg","meteorologia","csapadek","sarkfeny"],
    "krn_alt_termeszetesen_kek_lila_vagy_piro": ["viragos novenyek","disznovenyek","vadviragok","kerti virag","lagy szaru noveny","egysziku novenyek"],
    "krn_alt_testresz_a_derek_alatt": ["emberi anatomia","also vegtag","csontok es izuletek","testreszek","labfej anatomia","comb es terd"],
    "krn_alt_testresz_amivel_egy_allat_vedeke": ["allati anatomia","karom","szarv","fullank","mereg","vedekezes"],
    "krn_alt_testresz_derek_folott_a_fejet_ki": ["emberi testresz","anatomia","torzs","felso vegtag","izom","csontvaz"],
    "krn_alt_tesztaforma": ["szarazteszta","olasz teszta","tesztaforma","olasz konyha","elelmiszer"],
    "krn_alt_tesztas_etel_spagettitol_a_lasag": ["tesztaetel","olasz konyha","szarazteszta","fott teszta","ragu","gasztronomia"],
    "krn_alt_tipikus_megfazasos_tunet": ["tunet","megfazas","influenza","leguti fertozes","natha","betegseg"],
    "krn_alt_tipikus_reggeli_etel_vagy_ital": ["reggeli etel","tojasetel","pekaru","meleg ital","reggeli fogas","italok"],
    "krn_alt_toltott_etel_vagy_sutemeny": ["toltott etel","sutemeny","olasz teszta","magyar konyha","desszert","foetel"],
    "krn_alt_tubusban_kaphato_termek": ["fogapolas","kozmetikai szer","etelizesito","ragasztoanyag","csomagolastechnika","borapolasi szer"],
    "krn_alt_unnep_vagy_szertartas_egy_fontos": ["szertartas","unnep","eskuvo","hagyomany","vallasi szertartas","csaladi unnep"],
    "krn_alt_uszohartyas_labu_allat": ["vizimadar","ludfele","keteltu","uszohartyas","vizi allat","emlos"],
    "krn_alt_vadmacska_vagy_vadkutya_fele": ["macskafelek","kutyafelek","nagymacskak","ragadozo emlosok","vadon elo ragadozo","emlosfajok"],
    "krn_alt_valami_ami_nedvesen_jobb_mint_sz": ["szivacs","takaritoeszkoz","nedves","homok","felmoso","kozet"],
    "krn_alt_valami_aminek_jo_ha_van_rajta_ku": ["csomagoloeszkoz","palackok es uveg","kupakos flakon","furdoszobai szer","konyhai flakon","muanyag palack"],
    "krn_alt_valami_amire_varni_kell_mire_elk": ["fozes","leves","porkolt","sult hus","peksutemeny","kovasz"],
    "krn_alt_valami_amit_csukott_szemmel_is_f": ["illat","fuszer","virag","uzemanyag","kave","aroma"],
    "krn_alt_valami_amit_kinyitsz_amikor_haza": ["ajtok es zarak","bejarati ajto","hutoszekreny","csaptelep","lakasberendezes","haztartasi targy"],
    "krn_alt_valami_amit_megnyomsz_es_torteni": ["elektromos kapcsolok","vezerloeszkoz","billentyuzet","szamitogep periferia","haztartasi kapcsolo","hangjelzo eszkoz"],
    "krn_alt_valami_amit_osszehajtogatsz_miel": ["ruhadarab","textilia","agynemu","papirtermek","oltozkodes","hajtogatas"],
    "krn_alt_valami_amit_telen_soznak_szornak": ["teli utkarbantartas","csuszagmentesites","hoszallas","ho eltakaritas","jagmentesites","utfelulet"],
    "krn_alt_vedofelszereles_amit_nem_veszel": ["vedofelszereles","munkavedelem","sportvedofelszereles","vedosisak","katonai felszereles","biztonsagi eszkoz"],
    "krn_alt_versenysport_ahol_a_leggyorsabb": ["versenysport","atletika","sikfutas","uszas","sifutas","idoeredmeny"],
    "krn_alt_vilaghiru_youtuber_vagy_tartalom": ["youtuber","tartalomgyarto","internet szemelyiseg","streamer","vlogger","youtube csatorna"],
    "krn_alt_vitamin_vagy_asvanyi_anyag": ["vitaminok","asvanyi anyagok","taplalkozastudomany","mikrotapanyag","kemiai elem","nyomelem"],
    "krn_alt_weboldal_vagy_app_ahol_ertekelni": ["weboldal","mobilalkalmazas","ertekelo oldal","adatbazis","turizmus","filmadatbazis"],
    "krn_alt_weboldal_vagy_app_tanulashoz": ["oktatasi platform","e-learning","nyelvtanulas","mobilalkalmazas","online oktatas","weboldal"],
    "krn_hu_asvanyvizmarka_a_boltok_polcairo": ["asvanyvizmarka","asvanyviz","szensavas viz","szensavmentes viz","forrasviz","italmarka"],
    "krn_hu_benzinkuthalozat_magyarorszagon": ["benzinkuthalozat","uzemanyag","olajipar","toltoallomas","magyarorszagi vallalat","energetika"],
    "krn_hu_futar_vagy_etelszallito_ceg_magy": ["futarszolgalat","etelkiszallitas","csomagkiszallitas","logisztikai vallalat","online etelrendeles","szallitoceg"],
    "krn_hu_kolbasz_vagy_felvagottfele": ["felvagott","kolbasz","szalami","hustermek","hungarikum","csemegepult"],
    "krn_hu_mobilszolgaltato_magyarorszagon": ["tavkozlesi vallalat","mobilszolgaltato","mobiltelefon halozat","europai szolgaltato","tavkozles magyarorszagon","mobiloperator"],
    "krn_jat_allat_ami_kepes_vilagitani_a_sot": ["biolumineszcencia","biolumineszcens allat","melytengeri hal","szentjanosbogar","csalanozok","vilagito szervezet"],
    "krn_jat_allat_ami_remekul_alcazza_magat": ["mimikri","rejtoszinezes","alcazas","kameleonfelek","labasfeju","rovarfaj"],
    "krn_jat_allat_aminek_a_neve_ket_masik_al": ["osszetett allatnev","emlos","ragcsalo","rovar","pokszabasu","capafaj"],
    "krn_jat_allat_aminek_a_neveben_nincs_a_b": ["haziallat","emlosallat","patas allat","ragcsalo","rovarevo","lo"],
    "krn_jat_app_ami_alapbol_rajta_van_az_uj": ["mobilalkalmazas","operacios rendszer","naptar","uzenetek","alkalmazasbolt","gyari app"],
    "krn_jat_arcszorzet_stilus": ["arcszorzet","szakall","bajusz","borosta","korszakall","frizura es szakall"],
    "krn_jat_battle_royale_videojatek": ["battle royale","tobbjatekos jatek","tulelojatek","online videojatek","lovoldozos jatek","esport"],
    "krn_jat_beallitas_amit_egy_videojatek_me": ["felhasznaloi felulet","hangero","grafikai beallitas","nehezsegi szint","billentyukiosztas","opcio"],
    "krn_jat_belso_nezetes_lovoldozos_jatek_f": ["belso nezetes lovoldozos jatek","fps videojatek","akciojatek","tobbjatekos lovoldozos","taktikai lovoldozos","videojatek-sorozat"],
    "krn_jat_csikos_emlosallat": ["emlosallatok","zebra","tigris","hiena","macskafelek","csikos mintazat"],
    "krn_jat_dolog_amit_a_telefonod_fotoszerk": ["kepszerkesztes","digitalis fenykepezes","kepmanipulacio","szuro","kontraszt","korrekcio"],
    "krn_jat_dolog_amit_almunkban_gyakran_elf": ["kulcs","mobiltelefon","vizsga","hazifeladat","busz","mindennapi targy"],
    "krn_jat_dolog_amit_levegovel_kell_felfuj": ["felfujhato targy","gumimatrac","gumicsonak","legballon","sporteszkoz","strandjatek"],
    "krn_jat_dolog_amit_szivesen_csinalsz_ha": ["szabadidos tevekenyseg","idotoltes","zenehallgatas","mobilalkalmazas","olvasas","kozossegi media"],
    "krn_jat_egyszavas_etel_vagy_ital_ami_o_r": ["magyar etel","italok","lecso","kakao","burrito","fott etel"],
    "krn_jat_europai_foci_topcsapat_aminek_va": ["labdarugoklub","angol labdarugoklub","spanyol labdarugoklub","nemet labdarugoklub","europai topklub"],
    "krn_jat_fegyver_amit_eldobnak_vagy_kilon": ["tavfegyver","dobofegyver","ijaszat","gerely","szamszerij","kozepkori fegyver"],
    "krn_jat_fekete_feher_allat": ["emlosallat","szinezet","medvefelek","lofelek","pingvinfelek","delfinfelek"],
    "krn_jat_felnotteknek_szolo_rajzfilmsoroz": ["felnott animacio","rajzfilmsorozat","animacios szitkom","amerikai sorozat","televizios sorozat","szatira"],
    "krn_jat_film_amiben_beszelo_allat_a_fosz": ["animacios film","csaladi film","beszelo allat","allatos film","rajzfilm","disney-film"],
    "krn_jat_film_vagy_sorozatzsaner_amire_mi": ["filmmufaj","televizios mufaj","vigjatek","thriller","sci-fi","dokumentumfilm"],
    "krn_jat_filmes_karakter_akit_tobb_szines": ["filmszereplo","kitalalt szereplo","szuperhos","titkosugynok","konyvadaptacio","filmsorozat"],
    "krn_jat_filmsorozat_legalabb_harom_ressz": ["filmtrilogia","filmsorozat","mozifilmsorozat","franchise","folytatasos film"],
    "krn_jat_funkcio_vagy_gomb_a_tiktokon": ["tiktok","mobilalkalmazas funkcio","kozossegi funkcio","megosztas","kedveles","uzenet"],
    "krn_jat_gyumolcs_vagy_zoldseg_ami_maganh": ["gyumolcs","zoldseg","haszonnoveny","novenyfaj","kerteszeti noveny","deligyumolcs"],
    "krn_jat_halmazallapot_vagy_fizikai_allap": ["halmazallapot","anyagallapot","szilard","folyekony","gazallapot","plazmaallapot"],
    "krn_jat_hazimunka_amit_sokan_halogatnak": ["hazimunka","takaritas","vasalas","mosogatas","porszivozas","haztartasi feladat"],
    "krn_jat_hely_ahol_keszpenzt_szoktak_tart": ["penztarca","bankintezet","szef","penztargep","trezor","taroloeszkoz"],
    "krn_jat_helyszin_a_harry_potter_vilagabo": ["harry potter-helyszin","roxfort","varazsvilag","kitalalt iskola","kitalalt helyszin","fantasy epulet"],
    "krn_jat_hires_konyves_foszereplo": ["irodalmi szereplo","regenyalak","kitalalt nyomozo","gyerekkonyv hos","konyvszereplo"],
    "krn_jat_hires_robot_filmbol_vagy_mesebol": ["kitalalt robot","android","kiborg","droid","sci-fi szereplo","mesterseges intelligencia"],
    "krn_jat_horrorfilm_amin_tenyleg_felnek_a": ["horrorfilm","slasher film","termeszetfeletti horror","remiszto film","thriller"],
    "krn_jat_idoutazasrol_szolo_film": ["idoutazasos film","sci-fi film","idohurok","paradoxon","amerikai sci-fi","filmsorozat"],
    "krn_jat_ismerkedos_app": ["tarskereso alkalmazas","online tarskereso","mobilalkalmazas","kozossegi alkalmazas","randiapp","internetes szolgaltatas"],
    "krn_jat_ismert_anime_sorozat": ["animesorozat","manga adaptacio","japan animacio","shonen anime","rajzfilmsorozat"],
    "krn_jat_ismert_rajzfilmdal_disney_pixar": ["filmzene","disney-dal","animacios filmdal","betetdal","oscar-dijas dal","musicaldal"],
    "krn_jat_ismert_videojatek_konzolra_vagy": ["konzoljatek","szamitogepes jatek","akcio-kalandjatek","videojatek-sorozat","tobbplatformos jatek","nyilt vilagu jatek"],
    "krn_jat_jatszhato_karakter_lol_valorant": ["league of legends","valorant","overwatch","moba karakter","videojatek hos"],
    "krn_jat_kerekeken_gurulo_dolog_ami_nem_j": ["borond","irodai szek","gorkorcsolya","porszivo","zsurkocsi","kerek"],
    "krn_jat_ketjegyu_massalhangzot_vagy_kett": ["magyar konyha","etelfajta","sutemeny","husos etel","leves","szendvics"],
    "krn_jat_kitalalt_fegyver_filmbol_vagy_vi": ["kitalalt fegyver","fenykard","kalapacs","fantasy fegyver","sci-fi fegyver"],
    "krn_jat_kitalalt_helyszin_star_wars_gyur": ["kitalalt helyszin","kozepfolde","star wars bolygo","disney-helyszin","kitalalt orszag","videojatek-helyszin"],
    "krn_jat_kitalalt_utazasi_mod_vagy_jarmu": ["kitalalt jarmu","idoutazas","urhajo","teleportacio","sci-fi technologia","fantasy kozlekedes"],
    "krn_jat_kitalalt_vampir_verfarkas_vagy_s": ["vampir","verfarkas","szellem","horror szereplo","mitologiai leny","gothikus irodalom"],
    "krn_jat_klasszikus_film_ami_2010_elott_j": ["amerikai filmdrama","klasszikus mozifilm","oscar-dijas film","kultfilm","filmklasszikus","mozifilm"],
    "krn_jat_konnyed_romantikus_vigjatek": ["romantikus vigjatek","romkom","szerelmes film","vigjatek","mozifilm"],
    "krn_jat_konyv_amibol_hires_film_keszult": ["regeny","konyvadaptacio","filmadaptacio","fantasy regeny","sci-fi regeny"],
    "krn_jat_kozepkori_vagy_kozelharci_fegyve": ["kozelharci fegyver","kozepkori fegyver","hidegfegyver","szurofegyver","vagofegyver","utofegyver"],
    "krn_jat_legalabb_7_betus_allatnev": ["emlosallatok","nagymacska","foemlos","madarfaj","elefant","jegesmedve"],
    "krn_jat_logia_vegzodesu_tudomanyag": ["tudomanyag","termeszettudomany","tarsadalomtudomany","orvostudomany","biologia","pszichologia"],
    "krn_jat_mar_elhunyt_zenesz_akit_ma_is_re": ["enekes","zenesz","rockzenesz","popzenesz","dalszerzo","zenei legenda"],
    "krn_jat_maszkot_viselo_filmes_vagy_meseb": ["szuperhos","maszkos karakter","kepregenyhos","horrorikon","gonosztevo"],
    "krn_jat_muvelet_amit_billentyukombinacio": ["billentyukombinacio","gyorsbillentyu","vagolap","szovegszerkesztes","informatikai muvelet","parancs"],
    "krn_jat_nagyon_gyors_allat": ["ragadozo allat","gepard","solyom","antilop","gazella","gyors futas"],
    "krn_jat_olyan_sport_ahol_sipot_hasznal_a": ["csapatsport","labdajatek","jatekvezeto","kuzdosport","olimpiai sportag","sportag"],
    "krn_jat_orszag_aminek_a_neveben_nincs_a": ["orszagok listaja","allam","europai orszag","afrikai orszag","szigetorszag","kozep-amerika"],
    "krn_jat_orszag_vagy_ia_vegzodesu_orszag": ["szuveren allam","europai orszag","azsiai orszag","orszagnev","allam","koztarsasag"],
    "krn_jat_palcikara_tuzott_etel_vagy_edess": ["nyars","edesseg","jegkrem","street food","japan konyha","grillezett etel"],
    "krn_jat_pancelos_vagy_hazas_allat": ["teknosok","csigak","rakok","pancel","kulso vaz","tatufelek"],
    "krn_jat_pixar_mese_szereploje": ["pixar-szereplo","animacios filmszereplo","toy story","verdak","szorny rt","kitalalt szereplo"],
    "krn_jat_regi_vagy_uj_mese_a_cartoon_netw": ["rajzfilmsorozat","cartoon network","disney channel","gyermekmusor","animacios sorozat","televizios mese"],
    "krn_jat_sarga_gyumolcs_vagy_zoldseg": ["citrusfelek","gyumolcs","banan","citrom","mango","zoldseg"],
    "krn_jat_sorozat_ami_legalabb_ot_evadot_m": ["televizios sorozat","dramasorozat","animacios sorozat","amerikai tevesorozat","streamingsorozat"],
    "krn_jat_sport_ahol_valami_lyukba_kosarba": ["csapatsport","labdajatek","kosarlabda","labdarugas","sznuker","gyeplabda"],
    "krn_jat_super_mario_szereplo": ["mario szereplo","nintendo karakter","videojatek szereplo","platformjatek","gomba kiralysag"],
    "krn_jat_szereplo_a_verdak_mesebol": ["verdak","pixar szereplo","animacios auto","disney pixar","mesealak"],
    "krn_jat_szo_egy_allat_kicsinyere": ["allatkolyok","allatnevek","haziallat","emlos utod","madarfioka","vadallat"],
    "krn_jat_szuperero_ami_supermannek_is_meg": ["superman","dc comics","szuperkepesseg","repules","szuperero","holatas"],
    "krn_jat_szuperhos_aki_tud_repulni": ["marvel-szuperhos","dc-szuperhos","kepregenyszereplo","szuperero","repulo hos","bosszuallok"],
    "krn_jat_tarsas_vagy_kartyajatek_amit_ket": ["tarsasjatek","tablas jatek","kartyajatek","logikai jatek","ketjatekos jatek","strategiai jatek"],
    "krn_jat_testresz_ami_allatoknak_van_embe": ["allati anatomia","farok","szarny","karom","agancs","testresz"],
    "krn_jat_testresz_amibol_kettonel_tobb_va": ["emberi anatomia","testresz","csontvaz","csigolya","izomzat","szervrendszer"],
    "krn_jat_testresz_amibol_pontosan_ketto_v": ["emberi anatomia","erzekszerv","vegtag","paros szerv","tudo","emberi test"],
    "krn_jat_valami_ami_csak_sotetben_igazan": ["fenyjelenseg","tuzijatek","sarki feny","csillagaszati jelenseg","neonfeny","ibolyantuli sugarzas"],
    "krn_jat_valami_ami_kerek_es_nem_labda": ["kerek targy","kor alaku","gomb alaku","jarmualkatresz","egitest","pektermek"],
    "krn_jat_valami_ami_repul_de_nincs_szarny": ["legjarmu","raketa","holegballon","leghajo","lovedek","repules"],
    "krn_jat_valami_amibe_erdemes_beleugrani": ["uszomedence","tengerpart","furdo","jakuzzi","termeszetes viz","ho"],
    "krn_jat_valami_aminek_pisztoly_van_a_nev": ["ragasztopisztoly","vizipisztoly","szerszam","jatekeszkoz","mero eszkoz","barkacs"],
    "krn_jat_valami_amit_a_gyerekek_szeretnek": ["gyermekrajz","rajztema","hetkoznapi targy","noveny","haztartasi allat","egitest"],
    "krn_jat_valami_amit_a_legtobben_rosszul": ["helyesirasi hiba","nyelvhelyesseg","idegen szo","jovevenyszo","koznev","kiejtes"],
    "krn_jat_valami_amit_egy_szallodai_szobab": ["szallodai szoba","furdoszobai kellek","pipere","torolkozo","sampon","teafilter"],
    "krn_jat_videojatek_kiado_vagy_fejleszto": ["videojatek-fejleszto","videojatek-kiado","jatekstudio","szoftverceg","japan vallalat","amerikai vallalat"],
    "krn_jat_videojatek_mufaj": ["videojatek-mufaj","akciojatek","szerepjatek","strategiai jatek","kalandjatek","platformjatek"],
    "krn_kviz_a_vilag_het_csodajanak_egyike_re": ["vilagcsoda","okori het vilagcsoda","uj het vilagcsoda","okori epitmeny","epiteszeti remekmu","emlekmu"],
    "krn_kviz_allat_ami_a_nemzeti_jelkepe_vagy": ["nemzeti allat","cimerallat","nemzeti jelkep","heraldika","szimbolikus allat","orszagcimer"],
    "krn_kviz_barmelyik_orszag_fovarosa": ["fovaros","kormanyzati szekhely","nemzeti fovaros","orszag fovarosa","politikai kozpont","nagyvaros"],
    "krn_kviz_bolygo_a_naprendszerben": ["naprendszer","bolygo","torpebolygo","kozetbolygo","gazbolygo","egitest"],
    "krn_kviz_csont_vagy_izulet_a_testedben": ["csont","izulet","emberi csontvaz","mozgasszervrendszer","anatomia","csontszovet"],
    "krn_kviz_eghajlati_ovezet_vagy_foldresz": ["eghajlati ovezet","kontinens","foldresz","tropusi eghajlat","mersekelt ov","eghajlat"],
    "krn_kviz_egitest_ami_nagyobb_a_holdnal": ["egitest","bolygo","csillag","hold","naprendszer","csillagaszati objektum"],
    "krn_kviz_egtaj_bolygo_vagy_csillagkep": ["egtaj","bolygo","csillagkep","csillagaszat","tajekozodas","egbolt"],
    "krn_kviz_energiafajta": ["energiaforma","mozgasi energia","helyzeti energia","kemiai energia","nuklearis energia","fizikai fogalom"],
    "krn_kviz_europai_orszag_amelyiknek_nincs": ["tengerpart nelkuli orszag","szarazfoldi allam","europai allam","belso allam","europai orszag","kozep-europa"],
    "krn_kviz_fovaros_aminek_a_neve_ugyanaz_mi": ["fovaros","varosallam","szuveren allam","orszag fovarosa","nevrokonsag","allamnev"],
    "krn_kviz_fovaros_amit_egy_nagy_folyo_szel": ["folyo menti fovaros","fovaros","nagy folyo","hidak","europai fovaros","folyami kikoto"],
    "krn_kviz_hegyseg_a_vilagon": ["hegyseg","lanchegyseg","kozephegyseg","magashegyseg","hegylanc","domborzat"],
    "krn_kviz_hires_festo_akit_szinte_mindenki": ["festomuvesz","kepzomuvesz","muveszettortenet","festmenyek","impresszionizmus","reneszansz festo"],
    "krn_kviz_hires_okori_vagy_kozepkori_epitm": ["okori epitmeny","kozepkori epitmeny","muemlek","vilagorokseg","eroditmeny","templom"],
    "krn_kviz_hosszu_folyo_europaban_vagy_a_na": ["folyo","folyam","vizgyujto terulet","europai folyo","torkolat","vizrajz"],
    "krn_kviz_hosszu_nevu_orszag": ["szuveren allam","hivatalos allamnev","osszetett orszagnev","koztarsasag","szovetsegi allam","orszag"],
    "krn_kviz_jel_vagy_forma_ami_gyakran_szere": ["zaszloelem","heraldikai jelkep","vexillologia","szimbolum","nemzeti zaszlo","mertani forma"],
    "krn_kviz_kemiai_elem_ami_az_emberi_testbe": ["kemiai elem","periodusos rendszer","makroelem","nyomelem","biogen elem","emberi szervezet"],
    "krn_kviz_lakott_sziget_barhol_a_vilagon": ["lakott sziget","tengeri sziget","szigetcsoport","foldrajzi sziget","ocean","tenger"],
    "krn_kviz_madar_amelyik_nem_tud_repulni": ["ropkeptelen madar","futomadar","pingvinfelek","struccfelek","madarfaj","uszo madar"],
    "krn_kviz_mertekegyseg_amit_a_mindennapokb": ["mertekegyseg","si-egyseg","hosszusagmertek","tomegmertek","idomertek","urtartalom"],
    "krn_kviz_mitologiai_isten_gorog_romai_esz": ["mitologiai isten","gorog mitologia","romai mitologia","eszaki mitologia","egyiptomi mitologia","istenseg"],
    "krn_kviz_nyelv_ami_nem_latin_betukkel_ir": ["irasrendszer","cirill abece","arab iras","gorog abece","kinai irasjegyek","heber abece"],
    "krn_kviz_nyelv_amit_tobb_millioan_beszeln": ["europai nyelv","indoeuropai nyelvcsalad","hivatalos nyelv","nyelveszet","anyanyelv","beszelt nyelv"],
    "krn_kviz_olyan_orszag_ami_nem_tartozik_az": ["europai orszag","nem eu-tagallam","szuveren allam","nyugat-europa","kelet-europa","balkan"],
    "krn_kviz_orszag_ahol_meg_ma_is_kiralysag": ["kiralysag","alkotmanyos monarchia","abszolut monarchia","monarchia","uralkodohaz","allamforma"],
    "krn_kviz_orszag_ahol_vadon_elnek_elefanto": ["afrikai orszag","azsiai orszag","elefant","nemzeti park","szavanna","vadvilag"],
    "krn_kviz_orszag_amelyik_ket_kontinensen_f": ["transzkontinentalis orszag","eurazsia","kozel-kelet","eszak-afrika","hatarorszag","szuveren allam"],
    "krn_kviz_orszag_ami_delebbre_van_magyaror": ["del-europa","balkan-felsziget","mediterran orszag","afrikai orszag","deli orszag","szuveren allam"],
    "krn_kviz_orszag_ami_regen_letezett_de_ma": ["egykori orszag","megszunt allam","tortenelmi allam","felbomlott allam","birodalom","kozepkori kiralysag"],
    "krn_kviz_orszag_aminek_allat_van_a_zaszla": ["nemzeti zaszlo","cimerallat","heraldika","zaszlon szereplo allat","allami jelkep","szuveren allam"],
    "krn_kviz_orszag_aminek_csikos_a_zaszlaja": ["nemzeti zaszlo","savos zaszlo","trikolor","vizszintes sav","fuggoleges sav","vexillologia"],
    "krn_kviz_sarkvideki_allat": ["sarkvideki allat","arktiszi fauna","antarktiszi fauna","jegesmedve","tundra","hidegovezet"],
    "krn_kviz_sivatag_a_foldon": ["sivatag","szarazfoldi sivatag","homoksivatag","kosivatag","hidegsivatag","sivatagi eghajlat"],
    "krn_kviz_tenger_neve": ["tenger","beltenger","peremtenger","foldkozi-tenger","sostenger","vizrajz"],
    "krn_kviz_tenger_vagy_to_ami_tobb_orszagga": ["hatarto","tenger","beltenger","edesvizu to","sosto","vizrajzi hatar"],
    "krn_kviz_tengerparti_nyaraloorszag_europa": ["mediterran orszag","tengerpart","turizmus","udulotelep","nyaraloorszag","szigetorszag"],
    "krn_kviz_tortenelmi_birodalom_amirol_mind": ["tortenelmi birodalom","okori birodalom","kozepkori birodalom","vilagbirodalom","gyarmatbirodalom","monarchia"],
    "krn_kviz_varos_vagy_telepules_egy_szigete": ["szigetvaros","kikotovaros","szigeten fekvo varos","tengerparti varos","telepules","metropolisz"],
    "krn_kviz_vilagvaros_ahol_van_metro": ["metrohalozat","foldalatti vasut","tomegkozlekedes","vilagvaros","varosi vasut","metropolisz"],
    "krn_kviz_vilagvaros_azsiaban": ["azsiai nagyvaros","vilagvaros","metropolisz","megavaros","azsiai fovaros","gazdasagi kozpont"],
    "wiki_reneszansz_muvesz": ["zeneszerzo","barokk zene","komponista","orgonamuvesz","karmester","zenemuvesz"]
  };
  const EXTRA_EN_HINTS = {
    "hu_easy_budapesti_metro_vagy_villamosmeg": ["budapest metro stations","budapest tram stop","public transport in budapest","city square"],
    "hu_easy_budapesti_metromegallo_aminek_a": ["budapest metro stations","square in budapest","underground station","subway stop"],
    "hu_easy_budapesti_nevezetesseg_amit_a_tu": ["tourist attractions in budapest","budapest landmark","world heritage site","historic building"],
    "hu_easy_budapesti_varosresz_a_duna_pesti": ["neighborhoods of budapest","pest side","districts of budapest","budapest area"],
    "hu_easy_dolog_ami_a_magyar_csaladi_ebed": ["family meal","hungarian hospitality","dining custom","dinner table phrase"],
    "hu_easy_dolog_ami_a_magyar_koronazasi_je": ["crown jewels of hungary","holy crown of hungary","royal regalia","globus cruciger","coronation mantle"],
    "hu_easy_dolog_ami_a_postan_vagy_ugyintez": ["post office","waiting in line","customer service","bureaucracy","opening hours"],
    "hu_easy_dolog_ami_egy_lakotelepi_lakasba": ["panel housing","housing estate","apartment building","balcony","elevator"],
    "hu_easy_dolog_ami_egy_magyar_fesztivalon": ["music festival","sziget festival","live concert","festival camping","outdoor event"],
    "hu_easy_dolog_ami_egy_magyar_piacon_mind": ["farmers market","fresh vegetable","fresh fruit","dairy product","market stall"],
    "hu_easy_dolog_ami_egy_tipikus_balatoni_s": ["beach equipment","lake balaton","beach food","swimming float","summer beach"],
    "hu_easy_dolog_ami_nelkul_nincs_vasarnapi": ["hungarian cuisine","sunday dinner","meat soup","breaded cutlet","traditional dish"],
    "hu_easy_dolog_amit_szinte_mindenki_eszik": ["christmas food","fisherman soup","stuffed cabbage","walnut roll","holiday dish"],
    "hu_easy_dolog_amit_szuleink_vagy_nagyszu": ["household item","storage container","reuse","plastic bag","glass jar"],
    "hu_easy_dolog_vagy_hely_ami_egy_balatoni": ["lake balaton","balaton town","hungarian summer resort","beach food","lakeside tourism"],
    "hu_easy_edesseg_amit_a_kisboltban_vagy_b": ["confectionery","chocolate bar","snack food","candy","sweet treat"],
    "hu_easy_hely_budapesten_ahol_nyaron_kiul": ["parks in budapest","squares in budapest","nightlife in budapest","danube embankment","hangout spot"],
    "hu_easy_hires_magyar_labdarugo_a_multbol": ["hungarian footballers","hungary international footballer","golden team","ballon dor"],
    "hu_easy_hires_magyar_meseiro_vagy_rajzfi": ["hungarian childrens writer","animation director","hungarian animator","fairy tale author"],
    "hu_easy_hires_magyar_sportolo_akit_kulfo": ["hungarian athletes","hungarian olympic champion","hungarian swimmer","hungarian footballer","hungarian boxer"],
    "hu_easy_iskolai_menzarol_ismeros_etel_va": ["school meal","hungarian dish","vegetable stew","pasta dish","canteen food"],
    "hu_easy_ismert_magyar_tiktok_os_vagy_inf": ["hungarian influencer","tiktok creator","social media personality","content creator","youtuber"],
    "hu_easy_karacsonyi_vasarban_kaphato_etel": ["christmas market","mulled wine","chimney cake","gingerbread","winter street food"],
    "hu_easy_klasszikus_magyar_sutemeny_amit": ["hungarian dessert","baked pastry","sheet cake","sweet pie","traditional cake"],
    "hu_easy_magyar_csokolade_vagy_napolyifaj": ["hungarian confectionery","chocolate bar","wafer biscuit","marzipan","hungarian sweet"],
    "hu_easy_magyar_dal_amit_mindenki_ismer_a": ["hungarian pop song","party song","hungarian hit","dance music"],
    "hu_easy_magyar_ettermi_vagy_bufe_ital": ["beverage","spritzer","hungarian drink","espresso","fruit brandy"],
    "hu_easy_magyar_focicsapat_az_elvonalbol": ["football clubs in hungary","hungarian football team","nb i club","association football club"],
    "hu_easy_magyar_fozelek_amit_az_iskolai_m": ["fozelek","hungarian vegetable stew","hungarian cuisine","thickened stew"],
    "hu_easy_magyar_gyermekmusor_vagy_meseelo": ["hungarian childrens television","bedtime story","puppet show","animated series"],
    "hu_easy_magyar_haztartasban_hasznalt_kla": ["cleaning product","detergent brand","dishwashing liquid","laundry detergent","household chemical"],
    "hu_easy_magyar_hegyseg_ahova_osszel_tura": ["mountain ranges of hungary","hungarian mountains","hiking area","north hungarian mountains"],
    "hu_easy_magyar_internetes_mem_vagy_vicce": ["internet meme","viral video","hungarian slang","catchphrase","online humor"],
    "hu_easy_magyar_kiraly_akirol_szinte_mind": ["king of hungary","arpad dynasty","hungarian monarch","medieval ruler"],
    "hu_easy_magyar_konyhai_eszkoz_vagy_fusze": ["kitchen utensil","hungarian spice","paprika","cooking tool","seasoning"],
    "hu_easy_magyar_nemzeti_jelkep_vagy_unnep": ["national symbols of hungary","flag of hungary","coat of arms of hungary","state symbol"],
    "hu_easy_magyar_nepdal_vagy_kozismert_dal": ["hungarian folk songs","traditional song","hungarian folk music","well-known melody"],
    "hu_easy_magyar_peksegben_kaphato_sos_pek": ["hungarian pastry","savory baked good","pogacsa","bread roll","bakery product"],
    "hu_easy_magyar_pop_vagy_mulatosslager_am": ["hungarian pop song","wedding music","hungarian hit song","folk-pop"],
    "hu_easy_magyar_radios_vagy_teves_reklams": ["advertising slogan","tv commercial","radio advertisement","catchphrase","brand tagline"],
    "hu_easy_magyar_rajzfilmfigura_akinek_vic": ["hungarian animated character","cartoon character","hungarian animation","childrens television character"],
    "hu_easy_magyar_rapper_vagy_hiphop_eloado": ["hungarian rappers","hungarian hip hop","trap musician","rap group"],
    "hu_easy_magyar_sorozat_amit_a_teveben_ad": ["hungarian television series","hungarian soap opera","hungarian drama series","tv series from hungary"],
    "hu_easy_magyar_sportcsarnok_vagy_ismert": ["stadiums in hungary","indoor arenas in hungary","football stadium","sports venue","budapest venue"],
    "hu_easy_magyar_szineszno_vagy_komika": ["hungarian actresses","stage actress","film actress","hungarian comedian"],
    "hu_easy_magyar_szo_amit_nehez_lenne_lefo": ["hungarian language","untranslatable word","hungarian expression","idiom","hungarian vocabulary"],
    "hu_easy_magyar_telepules_aminek_vicces_v": ["villages in hungary","towns in hungary","unusual place name","hungarian municipality"],
    "hu_easy_magyar_televizios_musorvezeto_va": ["hungarian television presenters","hungarian journalist","tv host","news anchor","reporter"],
    "hu_easy_magyar_to_a_balatonon_kivul": ["lake in hungary","lakes of hungary","reservoir in hungary","oxbow lake","soda lake"],
    "hu_easy_magyar_tortenelmi_alak_aki_penze": ["king of hungary","prince of transylvania","hungarian statesman","hungarian banknote","forint banknote"],
    "hu_easy_magyar_tortenelmi_esemeny_amit_m": ["history of hungary","hungarian revolution","historical event in hungary","treaty","state foundation"],
    "hu_easy_magyar_tortenelmi_szemely_akirol": ["hungarian historical figure","hungarian poet","hungarian writer","military leader","street namesake"],
    "hu_easy_magyar_valosagshow_vagy_tehetseg": ["hungarian reality television","talent show","singing competition","reality tv series"],
    "hu_easy_magyar_var_amit_az_iskolai_kiran": ["castle in hungary","castles in hungary","medieval fortress","citadel in hungary","fortification"],
    "hu_easy_magyar_vigjatek_amit_mindenki_id": ["hungarian comedy film","cult film","classic comedy","hungarian movie"],
    "hu_easy_magyarorszagi_domb_hegy_vagy_kil": ["mountain in hungary","hill in hungary","observation tower","mountain range in hungary","peak in hungary"],
    "hu_easy_magyarorszagi_egyetemi_varos": ["cities in hungary","university town","higher education in hungary","county seat"],
    "hu_easy_magyarorszagi_megyeszekhely": ["county seat in hungary","city with county rights","hungarian county capital","municipalities of hungary"],
    "hu_easy_magyarorszagi_varos_ahol_hires_f": ["cities in hungary","festival city","cultural festival","hungarian town"],
    "hu_easy_magyarorszagon_athalado_autopaly": ["motorways in hungary","expressway","controlled-access highway","ring road","hungarian highway"],
    "hu_easy_magyarorszagon_nepszeru_kavehazi": ["iced coffee","iced tea","cold beverage","coffee drink","cold brew"],
    "hu_easy_magyarorszagon_nepszeru_sor_vagy": ["beer style","lager","pale ale","wheat beer","craft beer","cider"],
    "hu_easy_nasi_amit_szivesen_viszel_vonatr": ["snack food","salty snack","candy","travel snack","dried fruit"],
    "hu_easy_sportesemeny_amit_magyarorszagon": ["sports events in hungary","hungarian grand prix","running race","swimming event","annual competition"],
    "hu_easy_strandkaja_a_balatonon_vagy_a_st": ["street food","beach snack","fast food","fried dough","hungarian street food"],
    "hu_easy_tipikus_magyar_kifogas_ha_kesel": ["traffic jam","public transit delay","lateness excuse","commute delay","road accident"],
    "hu_easy_tipikus_magyar_reggeli_vagy_szen": ["breakfast food","sandwich topping","hungarian breakfast","cold cut","egg dish"],
    "hu_easy_tipikus_szilveszteri_dolog_vagy": ["new year eve","new year food","lentil stew","sausage","holiday custom"],
    "hu_easy_valami_amit_a_mav_rol_vagy_buszo": ["hungarian state railways","rail transport in hungary","train delay","ticket inspector","passenger car"],
    "kr2_alt_auto_alkatresz": ["automotive part","automobile","car part","vehicle component","auto parts"],
    "kr2_alt_butor": ["furniture","home furnishing","interior design","table","chair"],
    "kr2_alt_ekszer": ["jewellery","fashion accessory","goldsmithing","gemstone","personal adornment"],
    "kr2_alt_erzelem_hangulat": ["emotion","emotions","mood","psychology","feeling"],
    "kr2_alt_furdoszoba": ["bathroom","personal hygiene","bathing","toiletries","plumbing fixture"],
    "kr2_alt_iskolai_irodai": ["stationery","office supplies","school supplies","writing implement","drawing instrument"],
    "kr2_alt_kave_tea_tipus": ["coffee drink","coffee","hot beverage","espresso","tea beverage"],
    "kr2_alt_kemping_felszereles": ["camping equipment","hiking equipment","outdoor recreation","camping","mountaineering"],
    "kr2_alt_konyha_fuszernoveny": ["spice","spices","culinary herb","seasoning","condiment"],
    "kr2_alt_labbeli": ["footwear","types of shoes","boots","clothing","shoe"],
    "kr2_alt_lakas_helyiseg": ["room","rooms","residential building","interior space","part of a house"],
    "kr2_alt_penznem": ["currency","currencies","legal tender","monetary unit","banknote"],
    "kr2_alt_repulo_eszkoz": ["aircraft","aviation","rotorcraft","aerostat","unmanned aerial vehicle"],
    "kr2_alt_strand_kellek": ["beach","swimwear","swimming equipment","water recreation","summer recreation"],
    "kr2_alt_szinarnyalat": ["color","shade of color","hue","pigment","color term"],
    "kr2_alt_unnep_kellek": ["christmas decoration","holiday","christmas","easter","festive ornament"],
    "kr2_hu_hiphop_pop": ["hungarian pop singers","hungarian rappers","hungarian hip hop","hungarian musicians","hungarian singers"],
    "kr2_hu_magyar_film": ["hungarian films","hungarian cinema","feature film from hungary","hungarian movie","academy award"],
    "kr2_hu_magyar_keresztnev": ["hungarian given names","masculine given name","feminine given name","hungarian name","first name"],
    "kr2_hu_magyar_komikus": ["hungarian comedians","stand-up comedian","cabaret performer","humorist","comedy"],
    "kr2_hu_magyar_sor_bor_ital": ["hungarian beer","hungarian spirits","palinka","hungarian liqueur","alcoholic beverage"],
    "kr2_hu_magyar_unnep": ["public holidays in hungary","national holiday","hungarian holiday","observance in hungary","memorial day"],
    "kr2_hu_magyar_vezeteknev": ["hungarian surnames","hungarian family name","hungarian-language surnames","surname"],
    "kr2_hu_park_liget": ["parks in budapest","urban park","green space in budapest","public park","gardens in budapest"],
    "kr2_hu_radio_tv_csatorna": ["television channels in hungary","radio stations in hungary","hungarian broadcaster","commercial television","public broadcasting"],
    "kr2_hu_rockzenekar": ["hungarian rock music groups","rock band","hungarian metal band","hard rock","hungarian band"],
    "kr2_jat_fagylalt_iz": ["ice cream","ice cream flavor","gelato","sorbet","frozen dessert"],
    "kr2_jat_kerteszeti_eszkoz": ["garden tool","gardening equipment","horticulture","hand tool","landscaping tool"],
    "kr2_jat_kozossegi_platform": ["social networking service","social media","instant messaging","messaging app","online platform"],
    "kr2_jat_levesfajta": ["soup","soups","broth","stew","culinary dish"],
    "kr2_jat_mobiljatek": ["mobile game","ios game","android game","casual game","video game"],
    "kr2_jat_rock_zenekar": ["rock band","heavy metal band","hard rock","alternative rock","music group"],
    "kr2_jat_sajtfajta": ["cheese","cheeses","dairy product","type of cheese","aged cheese"],
    "kr2_jat_scifi_film": ["science fiction film","sci-fi movie","cyberpunk film","dystopian film","space opera"],
    "kr2_jat_sitcom": ["sitcom","television comedy","situation comedy","american sitcom","comedy series"],
    "kr2_jat_sporteszkoz": ["sports equipment","ball","fitness equipment","racket","training gear"],
    "kr2_jat_tech_marka": ["electronics company","technology company","consumer electronics","computer hardware","tech brand"],
    "kr2_jat_valosagshow": ["reality television","talent show","reality show","singing competition","game show"],
    "kr2_jat_vigjatek_film": ["comedy film","parody film","slapstick comedy","buddy comedy","satirical film"],
    "kr2_jat_zenekozpont_app": ["streaming service","music streaming","video on demand","media platform","mobile app"],
    "kr2_kviz_europai_varos": ["european capital","city in europe","metropolis","urban area","cultural center"],
    "kr2_kviz_tanc_vilag": ["dance","dance style","ballroom dance","folk dance","performing arts"],
    "kr3_alt_afrikai_allat": ["fauna of africa","african mammal","savanna wildlife","mammal of africa","primate"],
    "kr3_alt_ajandek_otlet": ["gift","birthday gift","present","consumer good","perfume"],
    "kr3_alt_allati_hang": ["animal communication","animal sound","vocalization","onomatopoeia","bioacoustics"],
    "kr3_alt_bogyos_gyumolcs": ["berry","berries","edible berry","soft fruit","fruit"],
    "kr3_alt_bolti_reszleg": ["supermarket","grocery store","retail department","food product","retail"],
    "kr3_alt_citrus_egzotikus_gyumolcs": ["tropical fruit","citrus","exotic fruit","edible fruit","subtropical fruit"],
    "kr3_alt_csaladi_rokonsag": ["kinship","family member","relative","family relationship","genealogy"],
    "kr3_alt_edeny_fajta": ["cookware","bakeware","kitchen utensil","cooking pot","frying pan"],
    "kr3_alt_edzes_kellek": ["exercise equipment","fitness equipment","strength training","gym equipment","sport equipment"],
    "kr3_alt_egeszsegugyi_tunet": ["medical sign","symptom","disease symptom","clinical finding","medical condition"],
    "kr3_alt_elektromos_haztartasi_gep": ["home appliance","household appliance","kitchen appliance","electrical appliance","major appliance"],
    "kr3_alt_elobaszoba_targy": ["furniture","hallway","foyer","storage furniture","coat rack"],
    "kr3_alt_elsosegely_kellek": ["first aid","bandage","medical dressing","antiseptic","emergency medicine"],
    "kr3_alt_erdo_elovilag_elem": ["forest","woodland","plant","flora","forest ecology"],
    "kr3_alt_esti_rutin": ["bedtime routine","sleep hygiene","daily routine","personal care","evening habit"],
    "kr3_alt_eveszkoz_talalas": ["cutlery","tableware","drinkware","glassware","utensil"],
    "kr3_alt_farm_targy": ["agricultural machinery","farm building","agriculture","farming equipment","livestock"],
    "kr3_alt_fogapolas_termek": ["oral hygiene","dental care","toothbrush","dentistry","toothpaste"],
    "kr3_alt_gyerek_jatekszer": ["toy","toys","children's game","board game","plaything"],
    "kr3_alt_gyokerzoldseg": ["root vegetable","tuber","vegetable","bulb vegetable","edible root"],
    "kr3_alt_gyujtemeny_targy": ["collectible","collecting","numismatics","philately","hobby"],
    "kr3_alt_gyumolcsle_iz": ["fruit juice","fruit","soft drink","beverage","flavor"],
    "kr3_alt_hajapolas_termek": ["hair care","hairstyling tool","hair product","hairdressing","shampoo"],
    "kr3_alt_haloszoba_targy": ["bedding","bedroom furniture","bed","sleep","bedroom"],
    "kr3_alt_hegyvidek_elem": ["mountain","alpine","skiing","mountaineering","glacier","landform"],
    "kr3_alt_irasi_eszkoz": ["writing implement","drawing implement","stationery","pen","pencil"],
    "kr3_alt_iskolai_helyiseg": ["school","classroom","educational building","room","school facility"],
    "kr3_alt_jatszoter_elem": ["playground","playground equipment","children's recreation","swing","slide"],
    "kr3_alt_kenyertipus": ["bread","breads","bakery product","baked goods","flatbread","pastry"],
    "kr3_alt_kozlekedesi_tabla": ["road sign","traffic sign","road marking","traffic control","highway code"],
    "kr3_alt_kozmetikai_termek": ["cosmetics","makeup","skin care","beauty product","personal care"],
    "kr3_alt_meroeszkoz": ["measuring instrument","measurement","gauge","scientific instrument","meter"],
    "kr3_alt_nappali_program": ["hobby","indoor activity","leisure activity","pastime","game"],
    "kr3_alt_nappali_targy": ["living room","seating furniture","upholstery","home decor","couch"],
    "kr3_alt_noveny_resze": ["plant anatomy","plant morphology","botany","flower part","plant organ"],
    "kr3_alt_nyar_kellek": ["summer","cooling device","sunscreen","heat wave","frozen dessert"],
    "kr3_alt_nyaralasi_tevekenyseg": ["tourism","leisure activity","recreation","water sport","vacation"],
    "kr3_alt_nyari_ruha": ["summer clothing","casual wear","clothing","footwear","swimwear"],
    "kr3_alt_olajos_mag": ["edible nut","nut","oilseed","edible seed","culinary nut"],
    "kr3_alt_reggeli_rutin": ["daily routine","morning routine","personal hygiene","breakfast","habit"],
    "kr3_alt_salata_osszetevok": ["salad","leaf vegetable","vegetable","salad ingredient","culinary vegetable"],
    "kr3_alt_sator_kellek": ["camping gear","tent camping","picnic equipment","outdoor gear","sleeping bag"],
    "kr3_alt_sportruhazat": ["sportswear","athletic apparel","sports equipment","protective gear","running shoe"],
    "kr3_alt_szabadidos_hely": ["entertainment venue","cultural institution","leisure venue","performing arts venue","museum"],
    "kr3_alt_szarnyas_baromfi": ["poultry","domesticated bird","galliformes","waterfowl","fowl"],
    "kr3_alt_szemelyes_iratok": ["identity document","official document","driver's license","identification card","smart card"],
    "kr3_alt_taska_tipus": ["bag","bags","luggage","fashion accessory","backpack","handbag"],
    "kr3_alt_tel_kellek": ["winter equipment","snow removal","winter","cold weather","heating"],
    "kr3_alt_teli_ruha": ["winter clothing","outerwear","clothing","cold weather gear","accessory"],
    "kr3_alt_tengerpart_elem": ["coast","beach","shoreline","marine life","seashore"],
    "kr3_alt_utazas_jarmu_elem": ["vehicle safety","automotive interior","railroad car","vehicle component","transport"],
    "kr3_alt_utca_elem": ["street furniture","urban infrastructure","street lighting","public space","sidewalk"],
    "kr3_alt_uzlet_tipus": ["retail store","shop","store type","retail business","specialty store"],
    "kr3_alt_vadallat_eu": ["mammal of europe","wildlife of europe","european fauna","deer","carnivore"],
    "kr3_alt_viragcsokor_elem": ["cut flower","ornamental plant","garden flower","flowering plant","bouquet"],
    "kr3_hu_budapesti_domb_sziget": ["hills of budapest","islands of budapest","buda hills","danube island","budapest landmark"],
    "kr3_hu_budapesti_hid_alagut": ["bridges in budapest","danube river crossing","hungarian bridge","railway bridge","road bridge"],
    "kr3_hu_budapesti_villamos_busz": ["budapest metro stations","squares in budapest","transit hub in budapest","tram stop in budapest","bus terminus"],
    "kr3_hu_dunai_telepules": ["populated places along the danube","cities in hungary","towns in hungary","danube river town","hungarian municipality"],
    "kr3_hu_magyar_alkoholmentes_ital": ["mineral water","soft drink","energy drink","hungarian drink","non-alcoholic beverage"],
    "kr3_hu_magyar_bank_biztosito": ["banks of hungary","insurance companies of hungary","financial services","commercial bank","hungarian bank"],
    "kr3_hu_magyar_bevasarlokozpont": ["shopping malls in hungary","shopping malls in budapest","market hall","retail center","shopping center"],
    "kr3_hu_magyar_focista_aranycsapat": ["golden team","hungarian footballers","hungary international footballer","olympic football champion","1954 world cup"],
    "kr3_hu_magyar_gyerekdal": ["hungarian childrens songs","nursery rhyme","childrens song","folk song","traditional rhyme"],
    "kr3_hu_magyar_jatekos_vetelkedo": ["hungarian game shows","television quiz show","game show","hungarian tv series","trivia show"],
    "kr3_hu_magyar_koret_martas": ["hungarian cuisine","side dish","pickled vegetable","hungarian dish","condiment"],
    "kr3_hu_magyar_mai_focista": ["hungarian footballers","hungary international footballer","association football player","uefa euro squad"],
    "kr3_hu_magyar_mernok_feltalalo": ["hungarian inventors","hungarian engineers","inventor","engineering pioneer","hungarian scientist"],
    "kr3_hu_magyar_mese_konyv": ["hungarian children literature","hungarian novel","childrens book","youth novel","hungarian fiction"],
    "kr3_hu_magyar_olimpiai_helyszin": ["sports venues in hungary","stadiums in hungary","indoor arena","motorsport venue","budapest arena"],
    "kr3_hu_magyar_online_portal": ["hungarian news websites","online newspaper","hungarian website","digital media","news portal"],
    "kr3_hu_magyar_radios_musorvezeto": ["hungarian television presenters","hungarian radio presenters","television host","hungarian media personality"],
    "kr3_hu_magyar_sajt_tejtermek": ["hungarian cheeses","dairy product","hungarian cuisine","curd snack","cheese variety"],
    "kr3_hu_magyar_tea_kave_szorp": ["coffee brand","tea brand","fruit syrup","beverage brand","hungarian brand"],
    "kr3_jat_auto_szuperauto": ["sports car","supercar","luxury car manufacturer","automotive brand","grand tourer"],
    "kr3_jat_bolti_udito_iz": ["soft drink","energy drink","soda flavor","citrus flavor","carbonated beverage"],
    "kr3_jat_csoki_edesseg_marka": ["chocolate brand","confectionery brand","candy","chocolate bar","sweet brand"],
    "kr3_jat_divatmarka_luxus": ["luxury brand","fashion house","haute couture","perfume house","designer brand"],
    "kr3_jat_fantasy_varazsleny": ["legendary creature","dragon","elf","dwarf","fantasy race","mythology"],
    "kr3_jat_film_mufaj": ["film genre","thriller film","film noir","western genre","documentary film"],
    "kr3_jat_foci_bajnoksag": ["football league","association football competition","domestic cup","champions league","top division"],
    "kr3_jat_fotel_gaming_setup": ["mechanical keyboard","computer mouse","computer monitor","gaming chair","computer peripheral"],
    "kr3_jat_gyorsetterem_lanc": ["fast food chain","restaurant chain","coffeehouse chain","fast food restaurant","franchise"],
    "kr3_jat_jatek_konzol_gyarto": ["video game console","handheld game console","home console","playstation","xbox"],
    "kr3_jat_karacsony_szokas": ["christmas ornament","christmas symbol","christmas tree","holiday decoration","advent"],
    "kr3_jat_kartyajatek_klasszikus": ["card game","trick-taking game","poker","playing card","classic card game"],
    "kr3_jat_kerti_party": ["barbecue","charcoal grill","outdoor cooking","cooler","patio furniture"],
    "kr3_jat_kitalalt_szuperero": ["superpower","invisibility","telepathy","shapeshifting","superhuman ability"],
    "kr3_jat_koktel_klasszikus": ["cocktail","mixed drink","alcoholic drink","mocktail","iba official cocktail"],
    "kr3_jat_mexikoi_etel": ["mexican cuisine","latin american cuisine","tortilla dish","tex-mex","street food"],
    "kr3_jat_minecraft_elem": ["minecraft","sandbox game","mojang","video game item","video game creature"],
    "kr3_jat_motor_marka": ["motorcycle manufacturer","motorcycle brand","scooter","motor vehicle","powersports"],
    "kr3_jat_mozi_kellek": ["movie theater","popcorn","cinema ticket","3d glasses","concession stand"],
    "kr3_jat_party_snack": ["snack food","savory snack","finger food","party food","dip"],
    "kr3_jat_sportmarka": ["sportswear manufacturer","athletic shoe","sporting goods","sports apparel","footwear brand"],
    "kr3_jat_strand_jatek": ["beach game","water sport","beach volleyball","frisbee","kayaking"],
    "kr3_jat_sushi_azsiai_etel": ["asian cuisine","japanese dish","noodle dish","sushi","southeast asian food"],
    "kr3_jat_szuletesnap_elem": ["birthday party","balloon","confetti","birthday cake","party supply"],
    "kr3_jat_zenei_kulcsszo": ["music festival","concert","stage equipment","audio equipment","wristband"],
    "kr3_kviz_amerikai_varos": ["city in the united states","american city","major city","metropolis","urban center"],
    "kr3_kviz_energiatermeles_mod": ["energy source","renewable energy","power generation","power station","fossil fuel"],
    "kr3_kviz_epiteszeti_anyag_korszak": ["building material","construction material","architecture","structural material","masonry"],
    "kr3_kviz_europai_sziget": ["island in europe","mediterranean island","european island","archipelago","island"],
    "kr3_kviz_irodalmi_mufaj": ["literary genre","fiction","poetry","narrative form","dramatic genre"],
    "kr3_kviz_noveny_orvosi_hasznalat": ["medicinal plant","herb","herbal medicine","essential oil","botanical remedy"],
    "kr3_kviz_romai_birodalom_elem": ["roman empire","ancient rome","roman senate","gladiator","roman legion"],
    "kr3_kviz_vilag_fovaros_eu_szomszed": ["european city","major city","port city","regional capital","metropolitan area"],
    "kr3_kviz_vilag_zaszlo_szin": ["red white and blue flag","national flag","tricolor flag","sovereign state","vexillology"],
    "kr_alt_csipo_allat": ["stinging insect","venomous animal","hymenoptera","biting insect","cnidaria"],
    "kr_alt_halevo_allat": ["piscivore","fish-eating bird","carnivorous mammal","predatory fish","seabird","marine mammal"],
    "kr_alt_haziallat_kellek": ["pet equipment","dog equipment","cat equipment","pet care","pet accessory"],
    "kr_alt_legfuvo_eszkoz": ["ventilation","air blower","fan","hvac","electric appliance"],
    "kr_alt_lencses_targy": ["optical instrument","optical device","eyewear","optical lens","camera","telescope"],
    "kr_alt_mosas_kellek": ["laundry","laundry detergent","cleaning agent","washing machine","household chemical"],
    "kr_alt_okostelefon_kivaltott": ["consumer electronics","timekeeping","measuring instrument","handheld device","office equipment"],
    "kr_alt_szivas_eszkoz": ["suction","vacuum device","cephalopod","pump","cleaning tool"],
    "kr_hu_gyogyfurdo": ["thermal baths in hungary","spas in budapest","medicinal bath","thermal spring","hungarian spa"],
    "kr_hu_hid_orszagos": ["bridges in hungary","bridges in budapest","danube bridge","tisza bridge","hungarian bridge"],
    "kr_jat_chips_snack_marka": ["potato chip","snack food","snack brand","tortilla chip","pretzel"],
    "kr_jat_csipos_etel": ["spicy dish","chili pepper","curry","spicy soup","hot sauce"],
    "kr_jat_japan_marka": ["japanese brand","japanese company","japanese automobile manufacturer","japanese electronics company"],
    "kr_jat_jatekmarka": ["toy brand","construction toy","fashion doll","toy manufacturer","action figure"],
    "kr_jat_nemzetkozi_uzletlanc": ["clothing retailer","fashion retailer","retail chain","fast fashion","apparel brand"],
    "kr_jat_sport_rugas": ["association football","combat sport","kickboxing","rugby","martial art"],
    "kr_jat_szosz_martas": ["sauce","condiment","dipping sauce","salad dressing","tomato sauce"],
    "kr_jat_tojas_etel": ["egg dish","scrambled eggs","omelette","frittata","shakshuka"],
    "kr_jat_zold_termeny": ["green vegetable","green fruit","cruciferous vegetable","leafy vegetable","cucumber"],
    "krn_alt_a_gyuruk_ura_egyik_szereploje": ["middle-earth characters","the lord of the rings characters","tolkien characters","hobbits","elves in middle-earth"],
    "krn_alt_a_piros_egy_arnyalata": ["shades of red","red pigment","color","crimson","hue"],
    "krn_alt_ajtotipus": ["door","architectural element","entryway","sliding door","revolving door"],
    "krn_alt_allat_amelyik_csapatban_vagy_fal": ["pack animal","herd animal","social mammal","social animals","carnivore"],
    "krn_alt_allat_amelyik_ejszaka_aktiv": ["nocturnal animal","owl","bat","nocturnal mammal","night active"],
    "krn_alt_allat_amelyik_ket_labon_jar_de_n": ["flightless bird","primate","marsupial","bipedal","ratite"],
    "krn_alt_allat_amelyik_teli_almot_alszik": ["hibernation","hibernating mammal","rodent","bear","dormouse"],
    "krn_alt_allat_ami_foleg_rovarokat_eszik": ["insectivore","insectivorous","feeds on insects","amphibian","reptile"],
    "krn_alt_allat_ami_gyorsabban_fut_egy_emb": ["fast mammal","carnivore","herbivore","flightless bird","land animal"],
    "krn_alt_allat_ami_nagyobb_vagy_nehezebb": ["large mammals","megafauna","ungulates","bear species","elephant species"],
    "krn_alt_allat_aminek_szarva_vagy_agancsa": ["ruminant","deer","bovid","antler","horned mammal"],
    "krn_alt_allat_amivel_a_dzsungelben_talal": ["rainforest animal","tropical fauna","primate","big cat","jungle animal"],
    "krn_alt_allva_hasznalt_kozlekedesi_vagy": ["personal transporter","scooter","skateboard","ski","snowboard"],
    "krn_alt_almafajta": ["apple cultivar","malus domestica","apple variety","fruit cultivar","orchard"],
    "krn_alt_app_ahol_rovid_videokat_porgetsz": ["short-form video apps","social networking service","video sharing platform","live streaming app","mobile social app"],
    "krn_alt_app_amin_videohivast_lehet_indit": ["videotelephony software","instant messaging app","web conferencing","voip service","communication app"],
    "krn_alt_app_vagy_oldal_ahol_szallast_jeg": ["online travel agency","booking website","mobile app","hospitality service","airline"],
    "krn_alt_apple_kutyu_vagy_szolgaltatas": ["apple inc. products","apple services","apple hardware","ios devices","macintosh computers"],
    "krn_alt_asasra_hasznalt_szerszam": ["digging tools","hand tools","gardening tools","earthmoving equipment","agricultural implement"],
    "krn_alt_asztaltipus_a_lakasban": ["table furniture","furniture","desk","dining table","interior furniture"],
    "krn_alt_atlatszo_szintelen_ital": ["drinking water","mineral water","clear spirits","distilled beverage","clear soft drink"],
    "krn_alt_biztonsagi_eszkoz_a_lakasban": ["safety device","smoke detector","carbon monoxide detector","home security","alarm"],
    "krn_alt_bo_olajban_sult_etel": ["deep-fried food","fried food","breaded dish","fast food","fried dough"],
    "krn_alt_bongeszo_amit_netezeshez_hasznal": ["web browser","internet browser","browser engine","cross-platform software"],
    "krn_alt_cipofajta": ["footwear","shoe","boot","sneaker","athletic shoe"],
    "krn_alt_citrusfele": ["citrus fruit","citrus","rutaceae","tropical fruit","hybrid citrus"],
    "krn_alt_csokimarka_amit_biztosan_ettel_m": ["chocolate brand","confectionery","chocolate bar","candy brand","sweets"],
    "krn_alt_csokiszelet_a_kassza_mellol": ["chocolate bars","candy bar brand","confectionery product","milk chocolate bar","snack bar"],
    "krn_alt_deszkaval_vegzett_sport_a_tarsas": ["board sport","skateboarding","snowboarding","surfing","watersport"],
    "krn_alt_dieta_vagy_etrend_tipus": ["diet","nutrition","vegetarianism","veganism","intermittent fasting","mediterranean diet"],
    "krn_alt_dinoszauruszfaj": ["dinosaur","genus of dinosaur","theropod","cretaceous","jurassic"],
    "krn_alt_disney_gonosz": ["disney villains","fictional antagonists","disney animated characters","fairy tale villain","comic antagonist"],
    "krn_alt_disney_hercegno": ["disney princess","disney animated characters","fictional princess","fairy tale character","walt disney animation"],
    "krn_alt_dolog_a_termeszetben_ami_alapbol": ["blue pigment","nature","sky","ocean","blue flower"],
    "krn_alt_dolog_ami_elolvad_ha_kint_hagyod": ["melting","ice cream","ice","margarine","wax","frozen dessert"],
    "krn_alt_dolog_ami_konnyen_osszegabalyodi": ["headphones","electrical cable","string lights","leash","knot"],
    "krn_alt_dolog_ami_megduzzad_vagy_megno_v": ["sponge","absorbent material","grain","legume","baked good"],
    "krn_alt_dolog_ami_megved_a_naptol": ["sun protection","sunscreen","sunglasses","shade structure","sun hat"],
    "krn_alt_dolog_ami_ragados_vagy_maszatol": ["adhesive","viscous substance","sticky food","condiment","modeling clay"],
    "krn_alt_dolog_ami_rajta_van_az_elelmisze": ["nutrition facts label","macronutrients","food energy","dietary fat","food labeling"],
    "krn_alt_dolog_ami_zajt_ad_amikor_elindul": ["machine","power tool","motor vehicle","home appliance","engine"],
    "krn_alt_dolog_amiben_valamilyen_szuro_va": ["mechanical filter","household appliance","automotive filter","air filtration","coffee maker"],
    "krn_alt_dolog_amihez_elem_vagy_tolto_kel": ["battery powered","rechargeable battery","remote control","portable device","electronic device"],
    "krn_alt_dolog_aminek_fogantyuja_van": ["handle","drinkware","luggage","umbrella","cookware"],
    "krn_alt_dolog_aminek_kellemetlen_a_hangj": ["friction noise","chalkboard","school equipment","playground equipment","footwear sole"],
    "krn_alt_dolog_amire_az_idojaras_jelentes": ["severe weather","meteorological phenomenon","weather warning","precipitation","windstorm"],
    "krn_alt_dolog_amit_a_borodre_ragasztasz": ["adhesive bandage","transdermal patch","first aid supply","medical plaster","wound dressing"],
    "krn_alt_dolog_amit_a_legtobb_iskolai_tas": ["stationery","school supplies","notebooks and textbooks","writing supplies","everyday items"],
    "krn_alt_dolog_amit_az_auto_kesztyutartoj": ["glove compartment","vehicle registration","road safety gear","car accessories","emergency kit"],
    "krn_alt_dolog_amit_gyufaval_vagy_ongyujt": ["fire lighting","candle","campfire","fireplace","wood-burning stove"],
    "krn_alt_dolog_amit_ha_leejtesz_nagy_valo": ["glassware","ceramic","porcelain","tableware","fragile object"],
    "krn_alt_dolog_amit_hasznalat_elott_fel_k": ["suspension","aerosol spray","fruit juice","condiment","emulsion"],
    "krn_alt_dolog_amit_spray_bol_fujnak_ki": ["aerosol spray","personal care product","insect repellent","fragrance","deodorant"],
    "krn_alt_dolog_amit_tilos_felvinni_a_repu": ["aviation security","prohibited items","bladed weapons","sharp tools","hazardous material"],
    "krn_alt_dolog_amivel_edesiteni_lehet_a_k": ["sweetener","sugar","syrup","honey","sugar substitute"],
    "krn_alt_edesvizi_hal": ["freshwater fish","cyprinidae","carp","catfish","game fish"],
    "krn_alt_edzotermi_gyakorlat": ["weight training exercise","strength training","resistance training","bodybuilding exercise","calisthenics"],
    "krn_alt_egy_cipo_resze": ["parts of a shoe","shoe component","footwear anatomy","shoemaking","shoe sole"],
    "krn_alt_egy_ing_vagy_polo_resze": ["part of a shirt","garment","clothing component","collar","sleeve"],
    "krn_alt_egy_repulogep_resze_kivul_vagy_b": ["aircraft component","aviation","wing","jet engine","fuselage"],
    "krn_alt_eheto_gombafajta": ["edible mushrooms","fungi species","culinary mushrooms","wild mushroom","agaricales"],
    "krn_alt_elegans_ruhadarab_eskuvore_vagy": ["formal wear","evening gown","suit","black tie","dress code","ceremonial dress"],
    "krn_alt_elektromos_barkacsgep": ["power tool","electric drill","circular saw","sander","handheld tool"],
    "krn_alt_elnevezes_egy_allat_lakhelyere": ["animal habitat","bird nest","burrow","animal shelter","kennel"],
    "krn_alt_elo_szinpadi_musor_vagy_eloadas": ["performing arts","stage performance","live music event","theatrical genre","comedy show"],
    "krn_alt_engedely_amit_egy_app_elkerhet_a": ["mobile app permissions","smartphone hardware","privacy settings","operating system security","mobile sensors"],
    "krn_alt_erjesztett_etel_vagy_ital": ["fermented foods","fermented beverages","cultured dairy","pickled food","probiotic food"],
    "krn_alt_eszkoz_ami_a_sutemenysuteshez_ke": ["baking tools","kitchen utensils","pastry equipment","bakeware","kitchen appliance"],
    "krn_alt_eszkoz_ami_kozelebb_hozza_vagy_f": ["optical instrument","telescope","microscope","magnifying","binoculars"],
    "krn_alt_eszkoz_amivel_meriteni_lehet_val": ["kitchen utensils","serving spoon","ladle","bucket and container","scooping tool"],
    "krn_alt_etel_ami_hidegen_es_melegen_is_f": ["main dish","savory dish","crepe","casserole","pizza"],
    "krn_alt_etel_amit_eves_elott_meg_kell_to": ["edible nuts","peelable fruit","shellfish","crustaceans","eggs as food"],
    "krn_alt_etel_amit_sokan_kezzel_esznek": ["finger food","fast food","street food","snack food","handheld food"],
    "krn_alt_etel_vagy_hozzavalo_amit_reszeln": ["food ingredient","cheese","vegetable","grating","culinary ingredient"],
    "krn_alt_etelizesito_amit_az_asztalra_tes": ["condiment","table sauce","spice","seasoning","hot sauce"],
    "krn_alt_extra_amiert_a_fapados_legitarsa": ["low-cost carrier","airline baggage","airport check-in","ancillary revenue","airline service"],
    "krn_alt_extrem_sport": ["extreme sport","skydiving","bungee jumping","action sport","adventure sport"],
    "krn_alt_fafajta_amit_az_erdoben_vagy_par": ["deciduous trees","tree species","european forest trees","hardwood trees","broadleaf tree"],
    "krn_alt_fank_vagy_peksutemeny_fajta": ["pastry","doughnut","baked good","yeast dough","bakery product"],
    "krn_alt_feherjedus_etel_vagy_alapanyag": ["high-protein food","legumes","meat and poultry","protein source","edible seeds"],
    "krn_alt_fejfedo_vagy_sapkafajta": ["headgear","hat","cap","beret","baseball cap","panama hat"],
    "krn_alt_fotoszerkeszto_alkalmazas": ["image editing software","photo editor app","graphics software","raster graphics editor","mobile photo app"],
    "krn_alt_frizura_vagy_hajviselet": ["hairstyles","hairdressing","haircut","braided hairstyle","updo"],
    "krn_alt_funkcio_vagy_elem_az_instagramon": ["instagram features","social media features","meta platforms","photo sharing app","short-form video"],
    "krn_alt_funkcio_vagy_gomb_a_youtube_on": ["youtube features","video player controls","user interface elements","media playback","audio controls"],
    "krn_alt_google_szolgaltatas_vagy_termek": ["google services","google products","google software","alphabet inc.","cloud service"],
    "krn_alt_gozzel_mukodo_dolog_vagy_gep": ["steam engine","steam locomotive","clothes iron","steam cleaner","humidifier"],
    "krn_alt_gyakori_fobia_vagy_felelem": ["phobia","anxiety disorder","specific phobia","irrational fear","clinical psychology"],
    "krn_alt_gyogyszerforma_tablettan_kivul_i": ["dosage form","pharmaceutical","tablet","capsule","suspension"],
    "krn_alt_gyorsetteremlanc": ["fast food chains","quick service restaurant","hamburger restaurant","international franchise","food chain"],
    "krn_alt_gyumolcs_aminek_szoros_erdes_vag": ["tropical fruits","edible fruits","berry fruits","drupe fruit","exotic fruit"],
    "krn_alt_gyumolcs_amit_altalaban_hejastol": ["edible fruit","drupe","pome fruit","berry","orchard fruit"],
    "krn_alt_gyumolcs_vagy_zoldseg_ami_belul": ["edible plants","root vegetables","pome fruits","white-fleshed fruit","culinary vegetables"],
    "krn_alt_hagymanal_kisebb_zoldseg": ["vegetable","legume","edible plant","root vegetable","culinary vegetable"],
    "krn_alt_halfajta_akar_a_tanyeron_akar_a": ["species of fish","freshwater fish","marine fish","ray-finned fish","edible fish"],
    "krn_alt_hang_amit_reggel_hallasz_ha_kiny": ["birdsong","ambient noise","traffic noise","tram","lawn mower"],
    "krn_alt_harcmuveszet": ["martial arts","japanese martial arts","combat sport","grappling art","self-defense system"],
    "krn_alt_harry_potter_szereplo": ["harry potter characters","hogwarts students","wizarding world characters","fictional wizards","j. k. rowling characters"],
    "krn_alt_haztaji_allat": ["domesticated animals","livestock","poultry","farm animal","animal husbandry"],
    "krn_alt_hires_hajo_a_valosagbol_vagy_fil": ["famous ship","ocean liner","warship","fictional ship","sailing ship"],
    "krn_alt_horrorfilm_sorozat": ["horror film series","film franchise","slasher film","supernatural horror","horror franchise"],
    "krn_alt_hullofaj_ami_ma_is_el": ["reptiles","extant reptiles","snakes","lizards","crocodilians"],
    "krn_alt_igazolvany_vagy_engedely_amire_s": ["identity document","official document","license","permit","payment card"],
    "krn_alt_ismert_gyorsettermi_szendvics_va": ["fast food","hamburger","sandwich","fast food restaurant","menu item"],
    "krn_alt_ismert_tancmozdulat_vagy_stilus": ["dance style","ballroom dance","folk dance","street dance","dance move"],
    "krn_alt_ismert_to_itthon_vagy_kulfoldon": ["lake","lakes of hungary","lakes of europe","freshwater lake","glacial lake"],
    "krn_alt_jarmu_vagy_mod_amivel_vizen_lehe": ["watercraft","boats and ships","water transport","personal watercraft","water sports"],
    "krn_alt_jegkrem_vagy_fagylaltmarka": ["ice cream brand","frozen dessert","ice cream","gelato","popsicle"],
    "krn_alt_jegyzetelesre_vagy_irasra_valo_a": ["note-taking software","productivity app","word processor","knowledge management app","cloud notes"],
    "krn_alt_kapcsolo_vagy_beallitas_a_telefo": ["smartphone setting","wireless protocol","bluetooth","wi-fi","device setting"],
    "krn_alt_karamellas_csoki_vagy_edesseg": ["caramel","chocolate bar","candy bar","confectionery","toffee"],
    "krn_alt_kardioedzes_vagy_mozgasforma": ["aerobic exercise","cardio","physical fitness","running","interval training"],
    "krn_alt_kartya_ami_a_penztarcadban_lehet": ["payment cards","identity document","debit card","credit card","smart card"],
    "krn_alt_kavezolanc": ["coffeehouse chain","coffee shop","restaurant chain","franchise","cafe chain"],
    "krn_alt_kefe_vagy_ecsettipus": ["brush","paintbrush","cleaning tool","grooming tool","cosmetic tool"],
    "krn_alt_kerekek_nelkuli_jarmu": ["aircraft","watercraft","rotorcraft","hovercraft","wheel-less vehicle"],
    "krn_alt_kezmuves_hobbi_amivel_ajandekot": ["handicrafts","fiber arts","textile crafts","pottery and ceramics","needlework"],
    "krn_alt_kihalt_allat_dino_vagy_barmi_mas": ["extinct animal","extinct species","prehistoric animal","dinosaur","extinct vertebrate"],
    "krn_alt_kisallat_kellek_vagy_finomsag_a": ["pet supply","pet food","dog equipment","cat equipment","pet care"],
    "krn_alt_klasszikus_mese_amit_minden_gyer": ["fairy tales","grimm fairy tales","folktale","classic children story","literary fairy tale"],
    "krn_alt_koktel_amit_egy_barban_kikerhets": ["cocktails","mixed drinks","iba official cocktail","alcoholic beverage","classic cocktail"],
    "krn_alt_konyhai_eszkoz_amihez_nem_kell_a": ["kitchen utensils","cutlery","manual kitchen tool","cookware tool","food preparation"],
    "krn_alt_konyhai_fozesi_vagy_sutesi_mod": ["cooking technique","culinary technique","baking","boiling","steaming"],
    "krn_alt_kozlekedesi_szabalyszeges_amiert": ["traffic violation","traffic law","speeding","road safety","moving violation"],
    "krn_alt_kresz_tabla_amit_mindenki_felism": ["road signs","traffic sign","regulatory sign","priority road sign","stop sign"],
    "krn_alt_krumplibol_keszult_koret_vagy_et": ["potato dish","side dish","french fries","mashed potatoes","fried potato"],
    "krn_alt_kup_alaku_targy_vagy_etel": ["cone","conical shape","geometry","ice cream cone","traffic cone"],
    "krn_alt_kutyu_amiben_van_beepitett_mikro": ["microphone","consumer electronics","audio device","smart device","mobile device"],
    "krn_alt_labdajatek_ahol_labbal_is_beleer": ["association football variants","ball games","indoor football","team sports","beach soccer"],
    "krn_alt_lapos_kenyer_vagy_palacsintafele": ["flatbread","unleavened bread","pancake","crepe","tortilla","traditional bread"],
    "krn_alt_laptopmarka": ["computer manufacturer","laptop brand","technology company","personal computer","hardware brand"],
    "krn_alt_legitarsasag": ["airline","low-cost carrier","aviation company","flag carrier","commercial airline"],
    "krn_alt_lofajta": ["horse breed","equine","thoroughbred","warmblood","pony breed"],
    "krn_alt_madar_ami_nagyobb_egy_tyuknal": ["large bird","bird of prey","waterbird","ratite","species of bird"],
    "krn_alt_marka_aminek_allat_van_a_logojab": ["brand","company logo","clothing brand","automobile manufacturer","trademark"],
    "krn_alt_marvel_film": ["marvel cinematic universe","superhero films","marvel studios","comic book adaptation","avengers films"],
    "krn_alt_mergezo_allat": ["venomous animal","venomous snake","viper","cobra","poisonous animal"],
    "krn_alt_microsoft_program_vagy_app": ["microsoft software","microsoft office","software application","cloud service","microsoft"],
    "krn_alt_minta_vagy_print_egy_ruhan": ["textile pattern","fabric pattern","geometric pattern","animal print","floral pattern"],
    "krn_alt_mitologiai_vagy_mesebeli_leny": ["mythological creature","legendary creature","folklore","fantasy creature","mythical beast"],
    "krn_alt_mod_ahogyan_tojast_el_lehet_kesz": ["egg dishes","breakfast food","scrambled eggs","poached egg","egg preparation"],
    "krn_alt_munka_ahol_egyenruhat_hordanak": ["uniformed services","law enforcement occupation","healthcare profession","emergency services","civil service"],
    "krn_alt_nagyobb_testu_kutyafajta": ["dog breed","large dog breed","working dog","herding dog","sled dog"],
    "krn_alt_nepszeru_netflix_sorozat": ["netflix original series","television series","streaming television","drama series","sci-fi series"],
    "krn_alt_nintendo_jateksorozat": ["nintendo franchises","nintendo video games","video game series","platform game series","action-adventure game"],
    "krn_alt_okostelefon_marka": ["smartphone manufacturer","mobile phone brand","smartphone","consumer electronics company"],
    "krn_alt_olyan_gyumolcs_amit_nyersen_es_s": ["culinary fruits","orchard fruit","stone fruit","pome fruit","baking fruit"],
    "krn_alt_online_fizetesre_vagy_utalasra_h": ["payment system","mobile payment","fintech","digital wallet","online banking"],
    "krn_alt_oriasi_elo_allat_ami_egy_autonal": ["marine mammal","whale","elephant","megafauna","largest animal"],
    "krn_alt_ostya_vagy_keksz_van_benne_csoki": ["chocolate bars","wafer confectionery","biscuit chocolate","candy brand","snack food"],
    "krn_alt_papagajfajta": ["parrot","species of parrot","psittaciformes","cockatiel","macaw"],
    "krn_alt_papirfajta_amivel_talalkozol_a_h": ["paper product","tissue paper","parchment paper","wrapping paper","paper"],
    "krn_alt_parfummarka": ["perfume brand","fashion house","fragrance","luxury brand","cosmetics company"],
    "krn_alt_pizzafeltet": ["pizza topping","italian cuisine","cheese","cured meat","condiment"],
    "krn_alt_platform_ahol_zenet_hallgatsz": ["music streaming service","audio streaming","music platform","digital music service","music discovery app"],
    "krn_alt_por_allagu_dolog_a_konyhaban_vag": ["powder","spice","baking ingredient","cosmetic","cleaning agent"],
    "krn_alt_poszt_a_focipalyan": ["association football positions","football defender","midfielder","forward position","goalkeeper"],
    "krn_alt_programozasi_nyelv": ["programming language","computer science","object-oriented","scripting language","compiled language"],
    "krn_alt_rantott_vagy_sult_csirkes_etel": ["chicken dishes","fried chicken","poultry dish","breaded meat","fast food chicken"],
    "krn_alt_reggelizopehely_marka": ["breakfast cereals","cereal brand","corn flakes","oatmeal brand","granola"],
    "krn_alt_regi_arkadjatek": ["arcade video games","golden age of arcade games","classic video game","coin-operated game","retro gaming"],
    "krn_alt_regi_kutyu_amit_ma_mar_kivalt_a": ["consumer electronics","camera","navigation device","alarm clock","legacy device"],
    "krn_alt_resz_vagy_zona_egy_repuloteren": ["airport","airport terminal","aviation infrastructure","border control","airport lounge"],
    "krn_alt_rizses_etel": ["rice dishes","italian rice dish","stuffed vegetables","grain-based dish","savory rice"],
    "krn_alt_ruhaanyag_vagy_textilia": ["textiles","natural fibers","woven fabric","synthetic fiber","clothing material"],
    "krn_alt_ruhamarka_amit_a_plazaban_is_meg": ["clothing brands","fast fashion retailer","apparel company","footwear brand","sportswear brand"],
    "krn_alt_salatatipus": ["salads","vegetable salad","cold dish","salad dish","dressing salad"],
    "krn_alt_sampon_vagy_tusfurdomarka": ["shampoo","shower gel","cosmetics brand","hair care","personal care brand"],
    "krn_alt_shrek_szereplo": ["shrek character","shrek franchise","dreamworks animation","fictional ogre","animated character"],
    "krn_alt_sorozat_vagy_tevemufaj": ["television genres","film genres","sitcom","reality television","documentary format"],
    "krn_alt_sport_ahol_el_kell_kapni_a_labda": ["ball games","team sports","catching sports","handball variants","bat-and-ball sports"],
    "krn_alt_sport_ahol_kesztyut_viselnek": ["combat sport","boxing","martial art","ball sport","sports glove"],
    "krn_alt_sport_ahol_van_kapus": ["team sports","ball games","goalkeeper position","invasion games","goal-based sport"],
    "krn_alt_sport_amit_altalaban_fuvon_jatsz": ["field sport","ball game","association football","cricket","field hockey"],
    "krn_alt_sport_amit_egyedul_is_lehet_vers": ["individual sports","olympic sports","swimming events","track and field","multisport race"],
    "krn_alt_sport_amit_halo_folott_jatszanak": ["net sport","racket sport","volleyball","tennis","pickleball"],
    "krn_alt_sport_amit_utovel_vagy_bottal_ja": ["racket sports","bat-and-ball games","stick sports","ball games","olympic sports"],
    "krn_alt_sport_vagy_jatek_amit_egyszerre": ["cue sport","billiards","snooker","bowling","ball game"],
    "krn_alt_sportag_ahol_sisakot_hordanak": ["sport","cycling","ice hockey","equestrian","motorsport"],
    "krn_alt_sportag_ahol_szabad_rugni_az_ell": ["combat sports","striking martial arts","kickboxing","full-contact sport","martial arts"],
    "krn_alt_sportag_ahol_szaltoznak_vagy_buk": ["gymnastics","acrobatics","diving sport","olympic sport","tumbling"],
    "krn_alt_star_wars_szereplo": ["star wars character","jedi","sith","droid","galactic empire","rebel alliance"],
    "krn_alt_szakma_ahol_elromlott_dolgokat_j": ["mechanic","technician","repairman","skilled trade","occupation"],
    "krn_alt_szakma_ahol_gyerekekkel_foglalko": ["education professions","teaching occupation","child psychology","speech therapy","pediatric care"],
    "krn_alt_szakma_ahol_sokat_kell_rajzolni": ["design professions","architectural design","graphic design","animation industry","visual arts occupation"],
    "krn_alt_szallodalanc": ["hotel chains","hospitality company","international hotels","lodging brand","resort chain"],
    "krn_alt_szektipus": ["chairs","seating furniture","office chair","ergonomic furniture","lounge chair"],
    "krn_alt_szendvicstipus": ["sandwich","open sandwich","submarine sandwich","fast food","grilled sandwich"],
    "krn_alt_szosz_az_azsiai_konyhabol": ["asian sauces","chinese cuisine","japanese condiments","soy sauce","fermented paste"],
    "krn_alt_targy_ami_vilagit_de_nem_lampa": ["light source","candle","display device","projector","luminescence"],
    "krn_alt_targy_amin_van_cipzar": ["zipper","outerwear","bags and luggage","fastened clothing","handbag"],
    "krn_alt_targy_amit_a_zsebedben_hordasz": ["everyday carry","personal item","mobile device","keys and locks","identity card"],
    "krn_alt_targy_amit_ket_kezzel_erdemes_fo": ["string instruments","steering controls","handlebars","kitchenware","two-handed tool"],
    "krn_alt_targy_amit_szinte_mindenki_elves": ["everyday object","key","remote control","eyeglasses","headphones"],
    "krn_alt_targy_vagy_butor_ami_osszecsukha": ["folding furniture","collapsible","camping chair","umbrella","laptop"],
    "krn_alt_taskafajta": ["bag","luggage","backpack","handbag","suitcase"],
    "krn_alt_teafajta": ["tea","green tea","black tea","herbal tea","oolong"],
    "krn_alt_tejalapu_ital": ["milk drink","coffee beverage","dairy beverage","hot beverage","espresso drink"],
    "krn_alt_tejfajta_vagy_novenyi_tej": ["types of milk","plant milk","dairy milk","milk substitute","lactose-free milk"],
    "krn_alt_tekercsben_arult_mindennapi_dolo": ["paper product","adhesive tape","bandage","wrapping material","floor covering"],
    "krn_alt_telefontartozek_vagy_kiegeszito": ["mobile phone accessory","phone case","battery charger","wireless charger","memory card"],
    "krn_alt_termeszetes_dolog_amit_az_egen_l": ["astronomical objects","atmospheric phenomenon","weather events","celestial body","optical phenomenon"],
    "krn_alt_termeszetesen_kek_lila_vagy_piro": ["flowering plants","ornamental flowers","wildflowers","garden plants","herbaceous plants"],
    "krn_alt_testresz_a_derek_alatt": ["human lower limb","human anatomy","leg anatomy","foot anatomy","skeletal muscles"],
    "krn_alt_testresz_amivel_egy_allat_vedeke": ["animal anatomy","claw","horn anatomy","stinger","fang"],
    "krn_alt_testresz_derek_folott_a_fejet_ki": ["human anatomy","upper body","torso","upper limb","muscle"],
    "krn_alt_tesztaforma": ["pasta shape","italian pasta","dry pasta","noodle","macaroni"],
    "krn_alt_tesztas_etel_spagettitol_a_lasag": ["pasta dish","italian cuisine","noodle dish","spaghetti","stuffed pasta"],
    "krn_alt_tipikus_megfazasos_tunet": ["symptom","common cold","upper respiratory infection","influenza","nasal congestion"],
    "krn_alt_tipikus_reggeli_etel_vagy_ital": ["breakfast food","breakfast dish","egg dish","morning beverage","pancake"],
    "krn_alt_toltott_etel_vagy_sutemeny": ["stuffed dish","filled pastry","dumpling","stuffed pasta","dessert"],
    "krn_alt_tubusban_kaphato_termek": ["squeeze tube","oral hygiene","skin care cream","condiment tube","contact adhesive"],
    "krn_alt_unnep_vagy_szertartas_egy_fontos": ["ceremony","rite of passage","wedding","baptism","celebration"],
    "krn_alt_uszohartyas_labu_allat": ["waterfowl","webbed feet","aquatic bird","amphibian","semiaquatic"],
    "krn_alt_vadmacska_vagy_vadkutya_fele": ["felidae","canidae","big cats","wild carnivores","mammalian predators"],
    "krn_alt_valami_ami_nedvesen_jobb_mint_sz": ["sponge","cleaning tool","mop","wet material","sand"],
    "krn_alt_valami_aminek_jo_ha_van_rajta_ku": ["bottle cap","packaging container","plastic bottle","toiletry bottle","food container"],
    "krn_alt_valami_amire_varni_kell_mire_elk": ["slow-cooked dish","stew","soup","sourdough","braised dish"],
    "krn_alt_valami_amit_csukott_szemmel_is_f": ["aroma","fragrance","spice","essential oil","coffee"],
    "krn_alt_valami_amit_kinyitsz_amikor_haza": ["doors and locks","home entrance","refrigerator","faucet","household fixture"],
    "krn_alt_valami_amit_megnyomsz_es_torteni": ["electrical switches","push-button","input device","computer peripheral","control pedal"],
    "krn_alt_valami_amit_osszehajtogatsz_miel": ["garment","clothing","bedding","textile","paper sheet"],
    "krn_alt_valami_amit_telen_soznak_szornak": ["snow removal","de-icing","road salt","winter road maintenance","asphalt surface"],
    "krn_alt_vedofelszereles_amit_nem_veszel": ["personal protective equipment","safety helmet","body armor","sports protective gear","safety footwear"],
    "krn_alt_versenysport_ahol_a_leggyorsabb": ["racing sport","sprint","swimming","track and field","time trial"],
    "krn_alt_vilaghiru_youtuber_vagy_tartalom": ["youtuber","internet personality","content creator","live streamer","vlogger"],
    "krn_alt_vitamin_vagy_asvanyi_anyag": ["vitamins","dietary minerals","essential nutrients","micronutrient","biochemistry"],
    "krn_alt_weboldal_vagy_app_ahol_ertekelni": ["review website","rating website","online database","mobile app","web mapping"],
    "krn_alt_weboldal_vagy_app_tanulashoz": ["educational platform","online learning","language learning","educational software","e-learning"],
    "krn_hu_asvanyvizmarka_a_boltok_polcairo": ["mineral water brand","bottled water","sparkling water","spring water","still water"],
    "krn_hu_benzinkuthalozat_magyarorszagon": ["filling station","petrol station chain","oil company","fuel retailer","gas station"],
    "krn_hu_futar_vagy_etelszallito_ceg_magy": ["courier service","food delivery","parcel delivery","logistics company","delivery platform"],
    "krn_hu_kolbasz_vagy_felvagottfele": ["sausage","cold cut","salami","cured meat","hungarian meat product"],
    "krn_hu_mobilszolgaltato_magyarorszagon": ["mobile network operator","telecommunications company","hungarian telecom","cellular carrier"],
    "krn_jat_allat_ami_kepes_vilagitani_a_sot": ["bioluminescence","bioluminescent organism","deep-sea fish","firefly","jellyfish"],
    "krn_jat_allat_ami_remekul_alcazza_magat": ["camouflage","crypsis","mimicry","chameleon","cephalopod"],
    "krn_jat_allat_aminek_a_neve_ket_masik_al": ["compound animal name","guinea pig","polar bear","shark","wolf spider"],
    "krn_jat_allat_aminek_a_neveben_nincs_a_b": ["mammal","domestic animal","rodent","hedgehog","equine"],
    "krn_jat_app_ami_alapbol_rajta_van_az_uj": ["mobile app","pre-installed app","operating system app","calendar app","app store"],
    "krn_jat_arcszorzet_stilus": ["facial hair","beard style","mustache","goatee","stubble"],
    "krn_jat_battle_royale_videojatek": ["battle royale game","multiplayer video game","last man standing","online shooter","survival game"],
    "krn_jat_beallitas_amit_egy_videojatek_me": ["video game setting","audio option","difficulty level","mouse sensitivity","graphics setting"],
    "krn_jat_belso_nezetes_lovoldozos_jatek_f": ["first-person shooter","fps game","tactical shooter","action video game","multiplayer shooter"],
    "krn_jat_csikos_emlosallat": ["striped mammal","zebra","tiger","hyena","dolphin"],
    "krn_jat_dolog_amit_a_telefonod_fotoszerk": ["image editing","photo manipulation","cropping","color balance","digital photography"],
    "krn_jat_dolog_amit_almunkban_gyakran_elf": ["keys","mobile phone","examination","homework","bus"],
    "krn_jat_dolog_amit_levegovel_kell_felfuj": ["inflatable","balloon","inflatable boat","air mattress","bouncy castle"],
    "krn_jat_dolog_amit_szivesen_csinalsz_ha": ["leisure activity","pastime","commuting","mobile gaming","podcast"],
    "krn_jat_egyszavas_etel_vagy_ital_ami_o_r": ["dish","beverage","food item","hungarian dish","italian sauce"],
    "krn_jat_europai_foci_topcsapat_aminek_va": ["football club","premier league club","la liga club","bundesliga club","european soccer club"],
    "krn_jat_fegyver_amit_eldobnak_vagy_kilon": ["ranged weapon","throwing weapon","bow and arrow","crossbow","spear"],
    "krn_jat_fekete_feher_allat": ["black and white animal","mammal","countershading","penguin","cetacean"],
    "krn_jat_felnotteknek_szolo_rajzfilmsoroz": ["adult animation","animated sitcom","animated television series","satirical comedy","prime time animation"],
    "krn_jat_film_amiben_beszelo_allat_a_fosz": ["talking animal film","animated film","family film","animal protagonist","anthropomorphic animal"],
    "krn_jat_film_vagy_sorozatzsaner_amire_mi": ["film genre","television genre","comedy","science fiction","documentary"],
    "krn_jat_filmes_karakter_akit_tobb_szines": ["film character","fictional character","superhero","secret agent","media franchise"],
    "krn_jat_filmsorozat_legalabb_harom_ressz": ["film series","film trilogy","movie franchise","sequel series","blockbuster franchise"],
    "krn_jat_funkcio_vagy_gomb_a_tiktokon": ["tiktok","social media feature","like button","share button","bookmark"],
    "krn_jat_gyumolcs_vagy_zoldseg_ami_maganh": ["fruit","vegetable","edible plant","botanical fruit","produce"],
    "krn_jat_halmazallapot_vagy_fizikai_allap": ["state of matter","phase of matter","solid state","liquid state","plasma physics"],
    "krn_jat_hazimunka_amit_sokan_halogatnak": ["housekeeping","household chore","cleaning","ironing","dishwashing"],
    "krn_jat_hely_ahol_keszpenzt_szoktak_tart": ["cash storage","wallet","safe","bank vault","cash register"],
    "krn_jat_helyszin_a_harry_potter_vilagabo": ["harry potter location","hogwarts","wizarding world","fictional school","magical setting"],
    "krn_jat_hires_konyves_foszereplo": ["literary character","fictional detective","novel protagonist","book character","fictional character"],
    "krn_jat_hires_robot_filmbol_vagy_mesebol": ["fictional robot","android","cyborg","droid","science fiction character"],
    "krn_jat_horrorfilm_amin_tenyleg_felnek_a": ["horror film","slasher film","supernatural horror","psychological horror","scary movie"],
    "krn_jat_idoutazasrol_szolo_film": ["time travel film","science fiction film","time loop","temporal paradox","sci-fi franchise"],
    "krn_jat_ismerkedos_app": ["dating app","online dating service","mobile app","social networking","matchmaking"],
    "krn_jat_ismert_anime_sorozat": ["anime series","shonen manga","japanese animation","manga adaptation","anime television series"],
    "krn_jat_ismert_rajzfilmdal_disney_pixar": ["disney song","animated film song","soundtrack song","academy award song","show tune"],
    "krn_jat_ismert_videojatek_konzolra_vagy": ["console game","pc game","action-adventure game","open world game","video game series"],
    "krn_jat_jatszhato_karakter_lol_valorant": ["league of legends champion","valorant agent","overwatch hero","playable character","moba"],
    "krn_jat_kerekeken_gurulo_dolog_ami_nem_j": ["suitcase","office chair","roller skates","vacuum cleaner","trolley"],
    "krn_jat_ketjegyu_massalhangzot_vagy_kett": ["hungarian cuisine","dish","food item","meat dish","pastry"],
    "krn_jat_kitalalt_fegyver_filmbol_vagy_vi": ["fictional weapon","lightsaber","mjolnir","video game weapon","fantasy weapon"],
    "krn_jat_kitalalt_helyszin_star_wars_gyur": ["fictional location","middle-earth","star wars planet","fictional kingdom","fantasy setting"],
    "krn_jat_kitalalt_utazasi_mod_vagy_jarmu": ["fictional vehicle","time machine","spacecraft","teleportation","science fiction technology"],
    "krn_jat_kitalalt_vampir_verfarkas_vagy_s": ["fictional vampire","werewolf","ghost","horror character","undead"],
    "krn_jat_klasszikus_film_ami_2010_elott_j": ["classic film","academy award winner","cult film","american drama film","feature film"],
    "krn_jat_konnyed_romantikus_vigjatek": ["romantic comedy","rom-com","romance film","comedy drama","love story film"],
    "krn_jat_konyv_amibol_hires_film_keszult": ["novel","film adaptation","book series","adapted into film","bestseller"],
    "krn_jat_kozepkori_vagy_kozelharci_fegyve": ["melee weapon","medieval weapon","bladed weapon","polearm","sword"],
    "krn_jat_legalabb_7_betus_allatnev": ["mammal","big cat","primate","bird species","wildlife"],
    "krn_jat_logia_vegzodesu_tudomanyag": ["scientific discipline","biology","psychology","academic discipline","branch of science"],
    "krn_jat_mar_elhunyt_zenesz_akit_ma_is_re": ["singer","musician","songwriter","rock musician","pop singer"],
    "krn_jat_maszkot_viselo_filmes_vagy_meseb": ["masked character","superhero","comic book character","slasher villain","disguise"],
    "krn_jat_muvelet_amit_billentyukombinacio": ["keyboard shortcut","clipboard","copy and paste","text editing","hotkey"],
    "krn_jat_nagyon_gyors_allat": ["fastest animals","cheetah","peregrine falcon","antelope","gazelle"],
    "krn_jat_olyan_sport_ahol_sipot_hasznal_a": ["team sport","referee","ball game","whistle","olympic sport"],
    "krn_jat_orszag_aminek_a_neveben_nincs_a": ["sovereign state","european country","island country","nation","country"],
    "krn_jat_orszag_vagy_ia_vegzodesu_orszag": ["sovereign state","country name","european country","republic","nation"],
    "krn_jat_palcikara_tuzott_etel_vagy_edess": ["food on a stick","skewer","ice pop","lollipop","street food"],
    "krn_jat_pancelos_vagy_hazas_allat": ["shelled animal","turtle","gastropod","crustacean","exoskeleton"],
    "krn_jat_pixar_mese_szereploje": ["pixar character","animated film character","toy story","computer-animated film","fictional character"],
    "krn_jat_regi_vagy_uj_mese_a_cartoon_netw": ["animated series","cartoon network series","disney channel series","children's television","cartoon"],
    "krn_jat_sarga_gyumolcs_vagy_zoldseg": ["yellow fruit","yellow vegetable","banana","citrus fruit","mango"],
    "krn_jat_sorozat_ami_legalabb_ot_evadot_m": ["television series","drama series","animated sitcom","long-running series","streaming series"],
    "krn_jat_sport_ahol_valami_lyukba_kosarba": ["ball game","team sport","basketball","cue sport","field hockey"],
    "krn_jat_super_mario_szereplo": ["mario character","nintendo character","mushroom kingdom","video game character","platformer"],
    "krn_jat_szereplo_a_verdak_mesebol": ["cars franchise","pixar character","animated vehicle","lightning mcqueen","disney pixar"],
    "krn_jat_szo_egy_allat_kicsinyere": ["juvenile animal","animal young","offspring","foal","cub"],
    "krn_jat_szuperero_ami_supermannek_is_meg": ["superman","dc comics","superhuman strength","flight","heat vision"],
    "krn_jat_szuperhos_aki_tud_repulni": ["superhero","marvel comics character","dc comics character","flight superpower","comic book character"],
    "krn_jat_tarsas_vagy_kartyajatek_amit_ket": ["two-player game","board game","abstract strategy game","card game","tabletop game"],
    "krn_jat_testresz_ami_allatoknak_van_embe": ["animal anatomy","tail","wing","claw","antler","hoof"],
    "krn_jat_testresz_amibol_kettonel_tobb_va": ["human anatomy","body part","skeleton","vertebra","muscle"],
    "krn_jat_testresz_amibol_pontosan_ketto_v": ["human anatomy","paired organ","sensory organ","limb","human body"],
    "krn_jat_valami_ami_csak_sotetben_igazan": ["light phenomenon","fireworks","aurora","night sky","fluorescence"],
    "krn_jat_valami_ami_kerek_es_nem_labda": ["round object","circular shape","spherical object","wheel","celestial body"],
    "krn_jat_valami_ami_repul_de_nincs_szarny": ["aircraft","rocket","hot air balloon","airship","projectile"],
    "krn_jat_valami_amibe_erdemes_beleugrani": ["swimming pool","ocean","hot tub","bathtub","snow"],
    "krn_jat_valami_aminek_pisztoly_van_a_nev": ["water gun","hot glue gun","infrared thermometer","bubble gun","hand tool"],
    "krn_jat_valami_amit_a_gyerekek_szeretnek": ["children's drawing","everyday object","simple shape","flower","domestic animal"],
    "krn_jat_valami_amit_a_legtobben_rosszul": ["misspelling","commonly misspelled word","loanword","pronunciation error","orthography"],
    "krn_jat_valami_amit_egy_szallodai_szobab": ["hotel amenity","toiletries","towel","tea bag","hotel room"],
    "krn_jat_videojatek_kiado_vagy_fejleszto": ["video game developer","video game publisher","game studio","software company","entertainment company"],
    "krn_jat_videojatek_mufaj": ["video game genre","action game","role-playing game","strategy game","adventure game"],
    "krn_kviz_a_vilag_het_csodajanak_egyike_re": ["wonders of the world","seven wonders","ancient monument","architectural landmark","world heritage site"],
    "krn_kviz_allat_ami_a_nemzeti_jelkepe_vagy": ["national animal","heraldic animal","coat of arms","national emblem","symbol"],
    "krn_kviz_barmelyik_orszag_fovarosa": ["capital city","national capital","seat of government","administrative center","metropolis"],
    "krn_kviz_bolygo_a_naprendszerben": ["solar system","planet","dwarf planet","gas giant","terrestrial planet"],
    "krn_kviz_csont_vagy_izulet_a_testedben": ["human bone","joint","skeleton","musculoskeletal system","anatomy"],
    "krn_kviz_eghajlati_ovezet_vagy_foldresz": ["climate zone","continent","koppen climate","tropical climate","temperate zone"],
    "krn_kviz_egitest_ami_nagyobb_a_holdnal": ["astronomical object","celestial body","planet","star","natural satellite"],
    "krn_kviz_egtaj_bolygo_vagy_csillagkep": ["cardinal direction","planet","constellation","astronomy","celestial sphere"],
    "krn_kviz_energiafajta": ["form of energy","kinetic energy","potential energy","chemical energy","nuclear energy"],
    "krn_kviz_europai_orszag_amelyiknek_nincs": ["landlocked country","european country","sovereign state","inland nation","central europe"],
    "krn_kviz_fovaros_aminek_a_neve_ugyanaz_mi": ["capital city","city-state","eponymous capital","sovereign state","national capital"],
    "krn_kviz_fovaros_amit_egy_nagy_folyo_szel": ["capital on a river","river city","national capital","major river","urban waterway"],
    "krn_kviz_hegyseg_a_vilagon": ["mountain range","mountain chain","alpine range","highlands","orogeny"],
    "krn_kviz_hires_festo_akit_szinte_mindenki": ["painter","visual artist","fine art","art history","oil painting"],
    "krn_kviz_hires_okori_vagy_kozepkori_epitm": ["ancient architecture","medieval architecture","historic monument","world heritage site","fortification"],
    "krn_kviz_hosszu_folyo_europaban_vagy_a_na": ["river","major river","drainage basin","waterway","river system"],
    "krn_kviz_hosszu_nevu_orszag": ["official country name","sovereign state","long-form name","republic","federation"],
    "krn_kviz_jel_vagy_forma_ami_gyakran_szere": ["flag symbol","vexillology","heraldic charge","emblem","geometric shape"],
    "krn_kviz_kemiai_elem_ami_az_emberi_testbe": ["chemical element","periodic table","trace element","essential mineral","human body composition"],
    "krn_kviz_lakott_sziget_barhol_a_vilagon": ["inhabited island","island","archipelago","populated island","island geography"],
    "krn_kviz_madar_amelyik_nem_tud_repulni": ["flightless bird","ratite","penguin","ostrich","avian species"],
    "krn_kviz_mertekegyseg_amit_a_mindennapokb": ["unit of measurement","si unit","metric system","unit of length","unit of mass"],
    "krn_kviz_mitologiai_isten_gorog_romai_esz": ["deity","greek mythology","roman mythology","norse mythology","egyptian mythology"],
    "krn_kviz_nyelv_ami_nem_latin_betukkel_ir": ["writing system","cyrillic script","arabic script","greek alphabet","logographic script"],
    "krn_kviz_nyelv_amit_tobb_millioan_beszeln": ["european language","official language","indo-european language","linguistics","spoken language"],
    "krn_kviz_olyan_orszag_ami_nem_tartozik_az": ["non-eu european country","european state","sovereign nation","european geography","efta member"],
    "krn_kviz_orszag_ahol_meg_ma_is_kiralysag": ["monarchy","constitutional monarchy","kingdom","absolute monarchy","royal family"],
    "krn_kviz_orszag_ahol_vadon_elnek_elefanto": ["african country","asian country","elephant habitat","wildlife reserve","savanna"],
    "krn_kviz_orszag_amelyik_ket_kontinensen_f": ["transcontinental country","eurasia","cross-continental state","middle east","north africa"],
    "krn_kviz_orszag_ami_delebbre_van_magyaror": ["southern europe","balkans","mediterranean country","african country","southern hemisphere"],
    "krn_kviz_orszag_ami_regen_letezett_de_ma": ["former country","historical state","defunct state","dissolved country","former empire"],
    "krn_kviz_orszag_aminek_allat_van_a_zaszla": ["flag with animal","coat of arms","heraldic animal","national symbol","vexillology"],
    "krn_kviz_orszag_aminek_csikos_a_zaszlaja": ["striped flag","tricolor","horizontal stripes","vertical stripes","national flag"],
    "krn_kviz_sarkvideki_allat": ["arctic fauna","polar wildlife","antarctic fauna","tundra animal","cold climate"],
    "krn_kviz_sivatag_a_foldon": ["desert","arid region","sand desert","polar desert","desert geography"],
    "krn_kviz_tenger_neve": ["sea","marginal sea","inland sea","body of water","oceanography"],
    "krn_kviz_tenger_vagy_to_ami_tobb_orszagga": ["international lake","border lake","sea","drainage basin","body of water"],
    "krn_kviz_tengerparti_nyaraloorszag_europa": ["coastal country","mediterranean destination","beach resort","european tourism","island nation"],
    "krn_kviz_tortenelmi_birodalom_amirol_mind": ["historical empire","ancient empire","world empire","colonial empire","dynasty"],
    "krn_kviz_varos_vagy_telepules_egy_szigete": ["island city","port city","coastal city","municipality","island capital"],
    "krn_kviz_vilagvaros_ahol_van_metro": ["rapid transit","metro system","subway","underground rail","global city"],
    "krn_kviz_vilagvaros_azsiaban": ["asian city","megacity","global city","metropolis","capital in asia"],
    "wiki_reneszansz_muvesz": ["baroque composer","composer","classical composer","organist"]
  };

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

  function sanitizeHints(list) {
    if (!Array.isArray(list)) return [];
    const out = [];
    for (const raw of list) {
      const s = String(raw || '').trim();
      if (!s || s.length > 40 || /[.!?]/.test(s)) continue;
      out.push(s);
    }
    return out;
  }

  function matchesHint(haystack, rawHint) {
    const nh = normText(rawHint, false);
    if (!nh) return false;
    if (nh.length <= 3) {
      return (' ' + haystack + ' ').includes(' ' + nh + ' ');
    }
    return (' ' + haystack).includes(' ' + nh);
  }

  const SCOPE_MOUNTAIN_RANGES = {
    alps: {
      re: /\balpok\b|\balpesi\b/,
      keywords: [
        'alpok', 'alpesi', 'alps', 'alpine', 'dolomit', 'mont blanc',
        'juliai alpok', 'otztali', 'zillertali', 'berni alpok', 'pennini alpok',
        'karavankak', 'graubunden', 'tirol', 'savoyai', 'vorarlberg',
        'schneeberg', 'hohe tauern', 'bernina'
      ],
      qids: ['Q1286', 'Q1283']
    },
    carpathians: {
      re: /\bkarpatok\b|\bkarpati\b/,
      keywords: [
        'karpatok', 'karpati', 'carpathian', 'tatra', 'tatras', 'fagaras',
        'fogaras', 'hargita', 'matra', 'bukk', 'zemplen', 'borzsony', 'pilis',
        'radnai', 'kelemen', 'maramaros', 'beszkidek', 'fatra', 'bucsecs',
        'retezat', 'parang', 'erdelyi szigethegyseg', 'kiralysag'
      ],
      qids: ['Q1288', 'Q170454', 'Q163759', 'Q107428']
    },
    tatras: {
      re: /\btatra\b|\btatraban\b/,
      keywords: ['tatra', 'tatras', 'magas tatra', 'alacsony tatra'],
      qids: ['Q170454', 'Q163759', 'Q107428']
    },
    himalayas: {
      re: /\bhimalaja\w*\b/,
      keywords: ['himalaja', 'himalaya', 'karakoram', 'nepal', 'tibet'],
      qids: ['Q5451']
    },
    andes: {
      re: /\bandok\b/,
      keywords: ['andok', 'andes', 'andean'],
      qids: ['Q5456']
    },
    rockies: {
      re: /\bsziklas hegyseg\b/,
      keywords: ['sziklas hegyseg', 'rocky mountains', 'rockies'],
      qids: ['Q5463']
    },
    pyrenees: {
      re: /\bpireneusok\b/,
      keywords: ['pireneusok', 'pyrenees'],
      qids: ['Q12867']
    },
    apennines: {
      re: /\bappenninek\b/,
      keywords: ['appenninek', 'apennines'],
      qids: ['Q1287']
    },
    caucasus: {
      re: /\bkaukazus\w*\b/,
      keywords: ['kaukazus', 'caucasus'],
      qids: ['Q5477']
    }
  };

  const SCOPE_HUNGARY_KEYWORDS = [
    'magyar', 'magyarorszag', 'budapest', 'balaton', 'dunantul', 'alfold',
    'tiszantul', 'varmegye', 'megye', 'hungary', 'hungarian', 'karpat medence',
    'hungarikum', 'szekely', 'erdely'
  ];

  const SCOPE_REGIONS = {
    europe: {
      re: /\beuropai?\b|\beuropaban\b/,
      keywords: [
        'europa', 'europai', 'europe', 'european', 'foldkozi tenger', 'mediterranean',
        'adriai', 'adriatic', 'egei', 'aegean', 'balti', 'baltic', 'eszaki tenger',
        'north sea', 'alpok', 'alps', 'karpatok', 'carpathian', 'olaszorszag', 'italy',
        'italian', 'franciaorszag', 'france', 'french', 'spanyolorszag', 'spain', 'spanish',
        'nemetorszag', 'germany', 'german', 'ausztria', 'austria', 'austrian',
        'magyarorszag', 'hungary', 'hungarian', 'horvatorszag', 'croatia', 'croatian',
        'gorogorszag', 'greece', 'greek', 'szlovakia', 'slovakia', 'csehorszag', 'czech',
        'lengyelorszag', 'poland', 'romania', 'portugalia', 'portugal', 'hollandia',
        'netherlands', 'dutch', 'belgium', 'belgian', 'svajc', 'switzerland', 'swiss',
        'svedorszag', 'sweden', 'swedish', 'norvegia', 'norway', 'norwegian', 'dania',
        'denmark', 'danish', 'finnorszag', 'finland', 'finnish', 'izland', 'iceland',
        'icelandic', 'irorszag', 'ireland', 'irish', 'egyesult kiralysag', 'brit', 'anglia',
        'england', 'scotland', 'skocia', 'wales', 'united kingdom', 'szicilia', 'sicily',
        'korzika', 'corsica', 'kreta', 'crete', 'szardinia', 'sardinia', 'mallorca',
        'ibiza', 'malta', 'ciprus', 'cyprus', 'rodosz', 'rhodes', 'korfu', 'corfu',
        'ukrajna', 'ukraine', 'szerbia', 'serbia', 'szlovenia', 'slovenia', 'bulgaria',
        'albania', 'esztorszag', 'estonia', 'lettorszag', 'latvia', 'litvania', 'lithuania',
        'luxemburg', 'luxembourg', 'feheroroszorszag', 'belarus', 'moldova', 'montenegro',
        'bosznia', 'macedonia', 'koszovo', 'svalbard', 'feroer', 'faroe', 'balear',
        'kanari', 'canary', 'azori', 'azores'
      ],
      qids: [...EUROPEAN_COUNTRY_QIDS, 'Q46']
    },
    africa: {
      re: /\bafrika\w*\b/,
      keywords: [
        'afrika', 'afrikai', 'africa', 'african', 'szahara', 'sahara', 'kongoi', 'congo',
        'kenya', 'tanzania', 'namibia', 'botswana', 'nigeria', 'etiopia', 'ethiopia',
        'egyiptom', 'egypt', 'marokko', 'morocco', 'madagaszkar', 'madagascar',
        'del afrika', 'south africa', 'uganda', 'ruanda', 'rwanda', 'szenegal', 'senegal',
        'szudan', 'sudan', 'szomalia', 'somalia', 'ghana', 'algeria', 'tunezia', 'libia',
        'angola', 'zambia', 'zimbabwe', 'mozambik', 'kamerun', 'cameroon', 'elefantcsontpart',
        'mali', 'niger', 'csad', 'gabon', 'szavanna', 'savanna'
      ],
      qids: ['Q15']
    },
    asia: {
      re: /\bazsia\w*\b/,
      keywords: [
        'azsia', 'azsiai', 'asia', 'asian', 'kina', 'china', 'chinese', 'japan', 'india',
        'indian', 'korea', 'vietnam', 'indonezia', 'indonesia', 'thaifold', 'thailand',
        'malajzia', 'malaysia', 'fulop szigetek', 'philippines', 'pakisztan', 'iran',
        'irak', 'iraq', 'szaud arabia', 'saudi', 'torokorszag', 'turkey', 'izrael',
        'israel', 'sziria', 'syria', 'jordania', 'libanon', 'mongolia', 'kazahsztan',
        'uzbegisztan', 'nepal', 'tibet', 'burma', 'mianmar', 'kambodzsa', 'laosz',
        'sri lanka', 'banglades', 'afganisztan', 'tajvan', 'taiwan', 'szingapur', 'singapore'
      ],
      qids: ['Q48']
    },
    south_america: {
      re: /\bdel amerika\w*\b/,
      keywords: [
        'del amerika', 'del amerikai', 'south america', 'south american', 'brazil',
        'argentin', 'chile', 'peru', 'kolumbia', 'colombia', 'ecuador', 'bolivia',
        'venezuela', 'paraguay', 'uruguay', 'guyana', 'suriname', 'amazonas'
      ],
      qids: ['Q18', 'Q155', 'Q414', 'Q298', 'Q419', 'Q739', 'Q736', 'Q750', 'Q717', 'Q733', 'Q77']
    },
    central_america: {
      re: /\bkozep amerika\w*\b/,
      keywords: [
        'kozep amerika', 'central america', 'mexik', 'guatemala', 'belize', 'honduras',
        'salvador', 'nicaragua', 'costa rica', 'panama', 'kuba', 'cuba', 'jamaika',
        'haiti', 'dominika', 'karib'
      ],
      qids: ['Q27611', 'Q96', 'Q774', 'Q242', 'Q783', 'Q792', 'Q811', 'Q800', 'Q804']
    },
    north_america: {
      re: /\beszak amerika\w*\b/,
      keywords: [
        'eszak amerika', 'north america', 'egyesult allamok', 'united states', 'usa',
        'kanada', 'canada', 'mexik'
      ],
      qids: ['Q49', 'Q30', 'Q16', 'Q96']
    },
    italy: {
      re: /\bolasz\w*\b/,
      keywords: ['olasz', 'olaszorszag', 'italy', 'italian', 'toszkana', 'szicilia', 'lombardia', 'velence', 'roma', 'napol'],
      qids: ['Q38']
    },
    germany: {
      re: /\bnemet\w*\b/,
      keywords: ['nemet', 'nemetorszag', 'germany', 'german', 'bajororszag', 'bavaria', 'szaszorszag'],
      qids: ['Q183']
    },
    austria: {
      re: /\bosztrak\w*\b|\bausztria\w*\b/,
      keywords: ['osztrak', 'ausztria', 'austria', 'austrian', 'becs', 'vienna', 'tirol', 'stajerorszag'],
      qids: ['Q40']
    },
    france: {
      re: /\bfrancia\w*\b/,
      keywords: ['francia', 'franciaorszag', 'france', 'french', 'parizs', 'paris', 'provence'],
      qids: ['Q142']
    },
    spain: {
      re: /\bspanyol\w*\b/,
      keywords: ['spanyol', 'spanyolorszag', 'spain', 'spanish', 'katalonia', 'andaluzia', 'madrid'],
      qids: ['Q29']
    },
    scandinavia: {
      re: /\bskandinav\w*\b/,
      keywords: [
        'skandinav', 'scandinav', 'svedorszag', 'sweden', 'swedish', 'norvegia', 'norway',
        'norwegian', 'dania', 'denmark', 'danish', 'finnorszag', 'finland', 'izland',
        'iceland', 'eszaki mitologia', 'viking', 'norse'
      ],
      qids: ['Q34', 'Q20', 'Q35', 'Q33', 'Q189']
    },
    baltics: {
      re: /\bbalti\b/,
      keywords: ['balti', 'baltic', 'esztorszag', 'estonia', 'lettorszag', 'latvia', 'litvania', 'lithuania'],
      qids: ['Q191', 'Q211', 'Q37']
    },
    balkans: {
      re: /\bbalkan\w*\b/,
      keywords: [
        'balkan', 'horvatorszag', 'croatia', 'szerbia', 'serbia', 'szlovenia', 'slovenia',
        'bulgaria', 'romania', 'gorogorszag', 'greece', 'albania', 'bosznia', 'montenegro',
        'macedonia', 'koszovo'
      ],
      qids: ['Q224', 'Q403', 'Q215', 'Q219', 'Q218', 'Q41', 'Q222', 'Q225', 'Q236', 'Q221']
    },
    uk: {
      re: /\bbrit\b|\bangol\w*\b/,
      keywords: ['brit', 'angol', 'anglia', 'england', 'english', 'british', 'united kingdom', 'egyesult kiralysag', 'skocia', 'scotland', 'wales'],
      qids: ['Q145', 'Q21', 'Q22', 'Q25']
    },
    japan: {
      re: /\bjapan\w*\b/,
      keywords: ['japan', 'japanese', 'tokio', 'tokyo', 'nippon'],
      qids: ['Q17']
    },
    china: {
      re: /\bkina\w*\b/,
      keywords: ['kina', 'kinai', 'china', 'chinese'],
      qids: ['Q148']
    },
    russia: {
      re: /\borosz\w*\b/,
      keywords: ['orosz', 'oroszorszag', 'russia', 'russian', 'szovjet', 'soviet'],
      qids: ['Q159']
    },
    greece: {
      re: /\bgorog\w*\b/,
      keywords: ['gorog', 'gorogorszag', 'greece', 'greek', 'hellen', 'olimposz', 'olymp'],
      qids: ['Q41', 'Q11772']
    },
    rome: {
      re: /\bromai\b/,
      keywords: ['romai', 'roman', 'okori roma', 'ancient rome', 'roma', 'rome', 'csaszar'],
      qids: ['Q2277', 'Q1747689']
    },
    egypt: {
      re: /\begyiptom\w*\b/,
      keywords: ['egyiptom', 'egyiptomi', 'egypt', 'egyptian', 'farao', 'pharaoh'],
      qids: ['Q79', 'Q11768']
    },
    australia: {
      re: /\bausztral\w*\b/,
      keywords: ['ausztral', 'ausztralia', 'australia', 'australian'],
      qids: ['Q408']
    },
    hungary: {
      re: /\b(?:magyar|magyarorszag\w*|hazai)\b/,
      keywords: SCOPE_HUNGARY_KEYWORDS,
      qids: ['Q28']
    }
  };

  function extractCategoryScope(cat) {
    const scope = {
      ranges: [],
      requireHungary: false,
      excludeHungary: false,
      includeRegions: [],
      excludeRegions: [],
      requireF1: false,
      decadeRange: null,
      centuryRange: null,
      hasScope: false
    };
    if (!cat || typeof cat !== 'object') return scope;
    const catId = String(cat.id || '');
    const normPrompt = normText(cat.prompt || '', false);

    // 1. Mountain range scope
    for (const [key, spec] of Object.entries(SCOPE_MOUNTAIN_RANGES)) {
      if (key === 'tatras' && scope.ranges.includes('carpathians')) continue;
      if (spec.re.test(normPrompt)) scope.ranges.push(key);
    }

    // 2. Hungarian / Domestic scope
    const isMixedOrUnscopedHu =
      /(?:vagy\s+kulfoldi|kulfoldi\s+vagy|hataron\s+tul|magyarorszagon\s+ismert|europaban\s+vagy\s+magyarorszagon|europai\s+vagy\s+magyar)/.test(normPrompt);
    const hasHuSignal =
      catId.startsWith('hu_') ||
      catId.startsWith('wiki_hu_') ||
      catId.includes('_hu_') ||
      /\b(?:magyar|magyarorszag\w*|hazai)\b/.test(normPrompt);
    if (hasHuSignal && !isMixedOrUnscopedHu && catId !== 'hu_hataron_tul') {
      scope.requireHungary = true;
    }

    // 3. Foreign-only scope
    if (/\bkulfoldi\b/.test(normPrompt) && !/(?:magyar\s+vagy\s+kulfoldi|hazai\s+vagy\s+kulfoldi)/.test(normPrompt)) {
      scope.excludeHungary = true;
    }

    // 4. Regional / Continental / Country / Cultural union scope
    let positivePrompt = normPrompt;
    if (/europan\s+kivul\w*|nem\s+europai/.test(normPrompt)) {
      scope.excludeRegions.push('europe');
      positivePrompt = positivePrompt.replace(/europan\s+kivul\w*|nem\s+europai/g, ' ');
    }
    positivePrompt = positivePrompt.replace(/nem\s+eu\b/g, ' ');

    const hasUnscopedRegionFallback = /(?:vagy\s+nemzetkozi|vagy\s+vilaghiru|vagy\s+kulfoldi|vagy\s+mas)\b/.test(normPrompt);
    const skipRegionInclude = catId === 'hu_hataron_tul' || catId === 'alt_labda_nelkul_sport';
    if (!hasUnscopedRegionFallback && !skipRegionInclude) {
      const detected = [];
      for (const [key, spec] of Object.entries(SCOPE_REGIONS)) {
        if (key === 'hungary') continue;
        if (spec.re.test(positivePrompt)) detected.push(key);
      }
      if (detected.length > 0) {
        scope.includeRegions = detected;
        if (/\b(?:magyar|magyarorszag\w*|hazai)\b/.test(positivePrompt) && !scope.requireHungary && !scope.excludeHungary) {
          scope.includeRegions.push('hungary');
        }
      }
    }

    // 5. Formula-1 scope
    if (/\b(?:formula\s*1|forma\s*1|f1)\b/.test(normPrompt) && !/vagy\s+(?:raliversenyzo|motogp|egyeb)/.test(normPrompt)) {
      scope.requireF1 = true;
    }

    // 6. Decade / Century scope (only when unambiguous single branch)
    const hasOpenVagy = /\bvagy\b/.test(normPrompt);
    if (!hasOpenVagy) {
      const mDec = normPrompt.match(/\b(60|70|80|90|2000)\s*(?:as|es)\s+evek/);
      if (mDec) {
        const y = mDec[1] === '2000' ? 2000 : (1900 + Number(mDec[1]));
        scope.decadeRange = [y, y + 9];
      }
      const mCent = normPrompt.match(/\b(18|19|20)\s+szazad/);
      if (mCent) {
        const c = Number(mCent[1]);
        scope.centuryRange = [(c - 1) * 100, c * 100];
      }
    }

    scope.hasScope = Boolean(
      scope.ranges.length > 0 ||
      scope.requireHungary ||
      scope.excludeHungary ||
      scope.includeRegions.length > 0 ||
      scope.excludeRegions.length > 0 ||
      scope.requireF1 ||
      scope.decadeRange ||
      scope.centuryRange
    );
    return scope;
  }

  function entityHasAnyClaimQid(entity, propIds, allowedQidSet) {
    if (!entity || !entity.claims) return false;
    for (const pid of propIds) {
      const vals = extractClaimQids(entity, pid);
      if (vals.some(q => allowedQidSet.has(q))) return true;
    }
    return false;
  }

  function passesCategoryScope(cat, page, catText, introNorm, entity, lang) {
    const scope = extractCategoryScope(cat);
    if (!scope.hasScope) return true;
    const combined = (String(catText || '') + ' ' + String(introNorm || '')).trim();
    const firstSentenceNorm = normText(extractFirstSentence(stripWikiHatnotes((page && page.extract) || '', lang), lang), false);

    // 1. Mountain range check
    if (scope.ranges.length > 0) {
      const rangeOk = scope.ranges.some((rk) => {
        const spec = SCOPE_MOUNTAIN_RANGES[rk];
        if (!spec) return false;
        if (spec.keywords.some(kw => matchesHint(combined, kw))) return true;
        if (entity && entityHasAnyClaimQid(entity, ['P4552'], new Set(spec.qids))) return true;
        return false;
      });
      if (!rangeOk) return false;
    }

    // 2. Hungary-only check
    if (scope.requireHungary) {
      const huKwOk = SCOPE_HUNGARY_KEYWORDS.some(kw => matchesHint(combined, kw));
      const huWdOk = entity && entityHasAnyClaimQid(entity, ['P17', 'P27', 'P495'], new Set(['Q28']));
      if (!huKwOk && !huWdOk) return false;
    }

    // 3. Foreign-only check
    if (scope.excludeHungary) {
      const explicitHuBio = [
        'magyar rockegyuttes', 'magyar egyuttes', 'magyar zenekar',
        'magyar tevesorozat', 'magyar televizio', 'magyar film',
        'magyar szinesz', 'magyar iro', 'magyar kolto'
      ];
      const checkText = (String(catText || '') + ' ' + firstSentenceNorm).trim();
      if (explicitHuBio.some(p => checkText.includes(p))) return false;
      if (entity && entity.claims) {
        const p495 = extractClaimQids(entity, 'P495');
        const p17 = extractClaimQids(entity, 'P17');
        if (p495.length > 0 && p495.every(q => q === 'Q28')) return false;
        if (p17.length > 0 && p17.every(q => q === 'Q28')) return false;
      }
    }

    // 4. Excluded regions check
    if (scope.excludeRegions.length > 0) {
      for (const rk of scope.excludeRegions) {
        const spec = SCOPE_REGIONS[rk];
        if (!spec) continue;
        if (entity && entityHasAnyClaimQid(entity, ['P17', 'P27', 'P30'], new Set(spec.qids))) return false;
      }
    }

    // 5. Included regions union check
    if (scope.includeRegions.length > 0) {
      const regionOk = scope.includeRegions.some((rk) => {
        const spec = SCOPE_REGIONS[rk];
        if (!spec) return false;
        if (spec.keywords.some(kw => matchesHint(combined, kw))) return true;
        if (entity && entityHasAnyClaimQid(entity, ['P17', 'P27', 'P30'], new Set(spec.qids))) return true;
        return false;
      });
      if (!regionOk) return false;
    }

    // 6. Formula-1 check
    if (scope.requireF1) {
      if (!['formula 1', 'forma 1', 'formula one', 'f1'].some(kw => matchesHint(combined, kw))) {
        return false;
      }
    }

    // 7. Decade check (only when a release year can be extracted)
    if (scope.decadeRange) {
      const yr = extractReleaseYear(entity, page && page.extract ? String(page.extract) : '', catText);
      if (yr !== null && (yr < scope.decadeRange[0] || yr > scope.decadeRange[1])) {
        return false;
      }
    }

    // 8. Century check (only when a lifespan can be extracted)
    if (scope.centuryRange && cat.person) {
      const { birthYear, deathYear } = extractPersonLifespan(entity, page && page.extract ? String(page.extract) : '', catText);
      if (birthYear !== null || deathYear !== null) {
        const [minY, maxY] = scope.centuryRange;
        if (deathYear !== null && deathYear < minY) return false;
        if (birthYear !== null && birthYear > maxY) return false;
      }
    }

    return true;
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

  const HU_HATNOTE_PARA_RE = /^(?:ez a szocikk|ha a(?:z)?\b|lasd meg\b|hasonlo cimmel|nem tevesztendo ossze|tovabbi jelentesei|a(?:z)?\s+.{1,60}\s+egyeb jelentesei|az alabbi szocikk|a\s+[a-z0-9-]+\s+rovidites)/i;
  const EN_HATNOTE_PARA_RE = /^(?:this article is about|for other uses|for the\b|not to be confused with|see also:|["“].+["”]\s+redirects here|.+?\s+redirects here)/i;
  const HU_HATNOTE_SENTENCE_RE = /^(?:ez a szocikk[^.!?]*[.!?]\s*|a\s+[a-z0-9-]+\s+rovidites[^.!?]*[.!?]\s*|ha a(?:z)?\s+[^.!?]*[.!?]\s*|lasd meg\s*[:][^.!?\n]*[.!?]?\s*|nem tevesztendo ossze[^.!?]*[.!?]\s*)/i;
  const EN_HATNOTE_SENTENCE_RE = /^(?:this article is about[^.!?]*[.!?]\s*|for other uses[^.!?]*[.!?]\s*|for the\s+[^.!?]*[.!?]\s*|not to be confused with[^.!?]*[.!?]\s*)/i;

  function stripLeadingHatnoteSentences(rawText, sentRe) {
    let cur = String(rawText || '').trim();
    for (let i = 0; i < 4 && cur; i++) {
      const m = cur.match(/^([^.!?]+[.!?])(?:\s+|$)/);
      if (!m) break;
      const normSent = normText(m[1], false) + '.';
      if (sentRe.test(normSent)) {
        cur = cur.slice(m[0].length).trim();
      } else {
        break;
      }
    }
    return cur;
  }

  function stripWikiHatnotes(rawExtract, lang) {
    const raw = String(rawExtract || '').trim();
    if (!raw) return '';
    const isEn = lang === 'en';
    const paraRe = isEn ? EN_HATNOTE_PARA_RE : HU_HATNOTE_PARA_RE;
    const sentRe = isEn ? EN_HATNOTE_SENTENCE_RE : HU_HATNOTE_SENTENCE_RE;

    const paragraphs = raw.split(/\n+/).map(p => p.trim()).filter(Boolean);
    let idx = 0;
    while (idx < paragraphs.length) {
      const pNorm = normText(paragraphs[idx], false);
      if (paraRe.test(pNorm)) {
        const remainder = stripLeadingHatnoteSentences(paragraphs[idx], sentRe);
        if (remainder && remainder !== paragraphs[idx] && !paraRe.test(normText(remainder, false))) {
          paragraphs[idx] = remainder;
          break;
        }
        idx += 1;
      } else {
        break;
      }
    }
    const kept = paragraphs.slice(idx);
    if (kept.length === 0) return '';
    kept[0] = stripLeadingHatnoteSentences(kept[0], sentRe);
    return kept.filter(Boolean).join('\n').trim();
  }

  function extractFirstSentence(rawExtract, lang) {
    const stripped = stripWikiHatnotes(rawExtract, lang);
    const text = String(stripped || '').trim().replace(/\s+/g, ' ');
    if (!text) return '';
    // Walk through periods/exclamation/question marks, skipping common abbreviations & dates
    const abbrevRe = /\b(?:dr|st|mr|mrs|ms|prof|ifj|id|pl|kb|sz|kr|u\.s|i|ii|iii|iv|v|vi|vii|viii|ix|x|jan|febr|marc|apr|maj|jun|jul|aug|szept|okt|nov|dec|\d{1,4})\.$/i;
    let parenDepth = 0;
    for (let i = 0; i < text.length && i < 320; i++) {
      const ch = text[i];
      if (ch === '(') parenDepth += 1;
      else if (ch === ')' && parenDepth > 0) parenDepth -= 1;
      else if (parenDepth === 0 && (ch === '.' || ch === '!' || ch === '?')) {
        const next = text[i + 1];
        if (!next || next === ' ') {
          const prefix = text.slice(0, i + 1);
          if (ch === '.' && abbrevRe.test(prefix)) continue;
          if (i >= 24) return prefix.trim();
        }
      }
    }
    return text.slice(0, 260).trim();
  }

  function isAllCapsShortAcronym(cat, pageTitle, rawInput) {
    const cleanInput = String(rawInput || '').trim();
    if (!cleanInput || cleanInput.length > 5) return false;
    // If user explicitly typed ALL CAPS (e.g. "NATO", "FIFA"), allow acronyms
    if (cleanInput === cleanInput.toUpperCase() && /[A-Z]/.test(cleanInput)) return false;
    if (ACRONYM_ALLOWED_CATS.has(cat.id)) return false;
    const base = stripTitleParens(pageTitle);
    return /^[A-Z0-9-]{2,6}$/.test(base);
  }

  function parseWikidataYear(entity, propId) {
    const list = entity && entity.claims && Array.isArray(entity.claims[propId])
      ? entity.claims[propId]
      : [];
    for (const stmt of list) {
      const timeStr = stmt && stmt.mainsnak && stmt.mainsnak.datavalue && stmt.mainsnak.datavalue.value && stmt.mainsnak.datavalue.value.time;
      if (typeof timeStr === 'string') {
        const m = timeStr.match(/^([+-]?)(\d{1,4})-/);
        if (m) {
          const yr = Number(m[2]);
          return m[1] === '-' ? -yr : yr;
        }
      }
    }
    return null;
  }

  function extractPersonLifespan(entity, rawExtract, catText) {
    let birthYear = entity ? parseWikidataYear(entity, 'P569') : null;
    let deathYear = entity ? parseWikidataYear(entity, 'P570') : null;

    if (birthYear === null && catText) {
      const mHuB = catText.match(/\b(\d{3,4}) (?:ban|ben) szuletett/);
      const mEnB = catText.match(/\b(\d{3,4}) births\b/);
      if (mHuB) birthYear = Number(mHuB[1]);
      else if (mEnB) birthYear = Number(mEnB[1]);
    }
    if (deathYear === null && catText) {
      const mHuD = catText.match(/\b(\d{3,4}) (?:ban|ben) elhunyt/);
      const mEnD = catText.match(/\b(\d{3,4}) deaths\b/);
      if (mHuD) deathYear = Number(mHuD[1]);
      else if (mEnD) deathYear = Number(mEnD[1]);
    }

    if ((birthYear === null || deathYear === null) && rawExtract) {
      const head = String(rawExtract).slice(0, 260);
      const mRange = head.match(/\b([1-2]\d{3})\b[^0-9]{0,45}[–—-][^0-9]{0,45}\b([1-2]\d{3})\b/);
      if (mRange) {
        const y1 = Number(mRange[1]);
        const y2 = Number(mRange[2]);
        if (y1 <= y2 && y2 - y1 <= 120) {
          if (birthYear === null) birthYear = y1;
          if (deathYear === null) deathYear = y2;
        }
      } else if (birthYear === null) {
        const mSingle = head.match(/\([^)]{0,60}\b([1-2]\d{3})\b[^)]{0,60}\)/);
        if (mSingle) birthYear = Number(mSingle[1]);
      }
    }

    return { birthYear, deathYear };
  }

  function extractReleaseYear(entity, rawExtract, catText) {
    const wdYear = entity ? parseWikidataYear(entity, 'P577') : null;
    if (wdYear !== null) return wdYear;
    if (catText) {
      const mCat = catText.match(/\b(19\d{2}|20\d{2}) (?:es|as|os|ben bemutatott|films|film)\b/);
      if (mCat) return Number(mCat[1]);
    }
    if (rawExtract) {
      const head = extractFirstSentence(rawExtract);
      const mHead = head.match(/\b(19\d{2}|20\d{2})\b/);
      if (mHead) return Number(mHead[1]);
    }
    return null;
  }

  function isWrongEntityType(cat, page, catText, firstSentenceNorm, lang) {
    const combined = catText + ' ' + firstSentenceNorm;
    const isPersonBio = lang === 'en'
      ? (catText.includes('living people') || catText.includes(' deaths') || catText.includes(' births'))
      : (catText.includes('elo szemelyek') || catText.includes('elhunyt szemelyek') || catText.includes('szuletett szemelyek'));

    if (!cat.person && !PERSON_ALLOWED_NON_PERSON_CATS.has(cat.id)) {
      if (isPersonBio) return true;
    }

    // Reject radio/TV stations across all non-media categories
    if (
      cat.id !== 'jat_sorozat' &&
      (catText.includes('radio stations') ||
        catText.includes('radioado') ||
        catText.includes('televizioado') ||
        combined.includes('is a radio station'))
    ) {
      return true;
    }

    if (PLACE_CATEGORIES.has(cat.id)) {
      if (
        catText.includes('vasutallomas') ||
        catText.includes('vasutvonal') ||
        catText.includes('labdarugocsapat') ||
        catText.includes('futballklub') ||
        catText.includes('sportegyesulet') ||
        catText.includes('zenei album') ||
        catText.includes('kislemez') ||
        catText.includes('egyuttes') ||
        catText.includes('zenekar') ||
        catText.includes('filmek') ||
        catText.includes('televizios sorozat') ||
        catText.includes('videojatek') ||
        catText.includes('repuloter') ||
        catText.includes('stadion') ||
        catText.includes('autogyarto') ||
        catText.includes('etelek') ||
        catText.includes('italok') ||
        catText.includes('railway stations') ||
        catText.includes('football clubs') ||
        catText.includes('soccer clubs') ||
        catText.includes('sports clubs') ||
        catText.includes('basketball teams') ||
        catText.includes('ice hockey teams') ||
        catText.includes('albums') ||
        catText.includes('musical groups') ||
        catText.includes('television series') ||
        catText.includes('video games') ||
        catText.includes('airports') ||
        catText.includes('stadiums') ||
        catText.includes('manufacturers') ||
        catText.includes('companies') ||
        catText.includes('dishes') ||
        catText.includes('cuisine') ||
        combined.includes('egy vasutallomas') ||
        combined.includes('association football club') ||
        combined.includes('football club') ||
        combined.includes('club de futbol') ||
        combined.includes('labdarugocsapat') ||
        combined.includes('sportegyesulet')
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

  const STRICT_WIKIDATA_TOPIC_TAGS = new Set([
    'currency', 'country', 'world_country', 'language', 'chemistry', 'nobel', 'dog'
  ]);

  function wikidataEntityVeto(cat, entity) {
    if (!cat || !entity || !entity.claims) return false;
    const rule = CATEGORY_RULES[cat.id] || null;
    const p31 = extractClaimQids(entity, 'P31');
    const p17 = extractClaimQids(entity, 'P17');

    // Domain-level P31 veto (only when entity actually has P31 claims)
    if (p31.length > 0) {
      if (PLACE_CATEGORIES.has(cat.id) || (rule && (rule.domain === 'settlement' || rule.domain === 'country' || rule.domain === 'us_state' || rule.domain === 'geo'))) {
        if (p31.some(q => NON_GEO_P31.has(q))) return true;
      }
      if (!cat.person && !PERSON_ALLOWED_NON_PERSON_CATS.has(cat.id) && p31.includes('Q5')) {
        return true;
      }
      if (rule && rule.domain === 'us_state' && !p31.includes('Q35657')) {
        return true;
      }
      if (rule && rule.domain === 'film' && !p31.some(q => q === 'Q11424' || q === 'Q24869' || q === 'Q202866')) {
        return true;
      }
      if (p31.includes('Q14350') || p31.includes('Q13406463') || p31.includes('Q4167410')) {
        return true;
      }
      if (
        cat.topicTag &&
        STRICT_WIKIDATA_TOPIC_TAGS.has(cat.topicTag) &&
        !wikidataClaimsMatchCategory(cat, entity)
      ) {
        return true;
      }
    }

    if (rule) {
      if (rule.excludeQids && entity.id && rule.excludeQids.has(entity.id)) {
        return true;
      }
      if (Array.isArray(rule.countries) && rule.countries.length > 0 && p17.length > 0) {
        if (!p17.some(c => rule.countries.includes(c))) return true;
      }
      if (rule.excludeCountries && p17.length > 0) {
        if (p17.some(c => rule.excludeCountries.has(c))) return true;
      }
      if (rule.requireAwardQids) {
        const p166 = extractClaimQids(entity, 'P166');
        if (p166.length > 0 && !p166.some(a => rule.requireAwardQids.has(a))) {
          return true;
        }
      }
    }

    return false;
  }

  function failsCategoryRules(cat, page, catText, firstSentenceNorm, entity) {
    if (!cat) return false;
    if (entity && wikidataEntityVeto(cat, entity)) return true;

    const rule = CATEGORY_RULES[cat.id];
    if (!rule) return false;

    const titleNorm = normText(stripTitleParens(page && page.title ? page.title : ''), true);
    const combined = (catText + ' ' + firstSentenceNorm).trim();
    const rawExtract = page && page.extract ? String(page.extract) : '';

    if (rule.excludeTitleNorms && titleNorm && rule.excludeTitleNorms.has(titleNorm)) {
      return true;
    }

    if (Array.isArray(rule.excludeText) && rule.excludeText.length > 0) {
      if (rule.excludeText.some(t => matchesHint(combined, t) || matchesHint(titleNorm, t))) {
        return true;
      }
    }

    if (Array.isArray(rule.requireAnyText) && rule.requireAnyText.length > 0) {
      if (!rule.requireAnyText.some(t => matchesHint(combined, t))) {
        return true;
      }
    }

    if (Array.isArray(rule.countryText) && rule.countryText.length > 0) {
      const p17 = entity ? extractClaimQids(entity, 'P17') : [];
      const hasValidP17 = p17.length > 0 && Array.isArray(rule.countries) && p17.some(c => rule.countries.includes(c));
      if (!hasValidP17 && !rule.countryText.some(t => matchesHint(combined, t))) {
        return true;
      }
    }

    if (rule.requireAwardQids) {
      const p166 = entity ? extractClaimQids(entity, 'P166') : [];
      const hasAward = p166.some(a => rule.requireAwardQids.has(a));
      const hasText = Array.isArray(rule.requireTextIfNoEntity) && rule.requireTextIfNoEntity.some(t => matchesHint(combined, t));
      if (!hasAward && !hasText) return true;
    }

    if (rule.lifespan) {
      const { birthYear, deathYear } = extractPersonLifespan(entity, rawExtract, catText);
      const { minDeath, maxBirth, fallbackKeywords } = rule.lifespan;
      if (birthYear !== null || deathYear !== null) {
        if (deathYear !== null && deathYear < minDeath) return true;
        if (birthYear !== null && birthYear > maxBirth) return true;
        if (deathYear === null && birthYear !== null && birthYear < minDeath - 105) return true;
      } else {
        const hasFallback = Array.isArray(fallbackKeywords) && fallbackKeywords.some(k => matchesHint(combined, k));
        if (!hasFallback) return true;
      }
    }

    if (Array.isArray(rule.yearRange) && rule.yearRange.length === 2) {
      const yr = extractReleaseYear(entity, rawExtract, catText);
      if (yr === null || yr < rule.yearRange[0] || yr > rule.yearRange[1]) {
        return true;
      }
    }

    return false;
  }

  const WIKIDATA_TOPIC_CLAIMS = {
    city: { p31: ['Q515', 'Q1549591', 'Q486972', 'Q3957', 'Q532', 'Q15284', 'Q5119', 'Q2590631', 'Q13218690', 'Q2039348'], p17Hu: true },
    village_hu: { p31: ['Q532', 'Q486972', 'Q2590631', 'Q3957', 'Q15284'], p17Hu: true },
    capital: { p31: ['Q5119', 'Q515', 'Q1549591'] },
    world_capital: { p31: ['Q5119', 'Q515', 'Q1549591'] },
    country: { p31: ['Q6256', 'Q3624078', 'Q7275'] },
    world_country: { p31: ['Q6256', 'Q3624078', 'Q7275'] },
    island: { p31: ['Q23442', 'Q33837', 'Q112099'] },
    water: { p31: ['Q4022', 'Q23397', 'Q355304', 'Q47521', 'Q34038', 'Q3253281', 'Q131681', 'Q12717679', 'Q15324', 'Q55659167', 'Q12284', 'Q204324', 'Q187223', 'Q17018380', 'Q10695331'], p17Hu: true },
    sea: { p31: ['Q165', 'Q9430', 'Q37901', 'Q1322134', 'Q39594'] },
    mountain: { p31: ['Q8502', 'Q46831', 'Q8072', 'Q54050', 'Q207326', 'Q35509', 'Q150784'] },
    landform: { p31: ['Q8072', 'Q8514', 'Q8502', 'Q46831', 'Q35509', 'Q39816'] },
    film: { p31: ['Q11424', 'Q24869', 'Q202866'] },
    animation: { p31: ['Q202866', 'Q11424', 'Q1107', 'Q21198342'] },
    series: { p31: ['Q5398426', 'Q15416', 'Q581714', 'Q117467246'] },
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
    nobel: { p31: ['Q5'], p166: ['Q7191', 'Q38104', 'Q44585', 'Q80061', 'Q37922', 'Q35637', 'Q47170'] },
    philosopher: { p31: ['Q5'], p106: ['Q4964182', 'Q188094'] },
    art: { p31: ['Q5'], p106: ['Q1028181', 'Q1281618', 'Q42973'] },
    royalty: { p31: ['Q5'], p106: ['Q116', 'Q82955', 'Q189290'] },
    history_person: { p31: ['Q5'], p106: ['Q82955', 'Q116', 'Q189290', 'Q36180', 'Q36834', 'Q639669', 'Q1028181', 'Q1281618'] },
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
    currency: { p31: ['Q8142', 'Q41429', 'Q13479982', 'Q41207', 'Q47433', 'Q11105360', 'Q2586431', 'Q60965524', 'Q1643989', 'Q1368'] },
    boardgame: { p31: ['Q131436', 'Q11410'] }
  };

  const lookupCache = new Map();
  const PERSISTENT_WIKI_CACHE_KEY = 'meddig_wiki_cache_v1';
  const PERSISTENT_WIKI_CACHE_MAX = 400;
  const PERSISTENT_WIKI_CACHE_TTL_MS = 14 * 86400 * 1000;
  let persistentWikiCache = null;
  let wikiProxyAvailable = null; // null = auto, true = use /api/wiki-proxy, false = direct
  let rarityApiAvailable = null; // null = auto, true = available, false = unavailable
  let lastRarityError = null;
  let aiValidateAvailable = null; // null = auto, true = use /api/validate, false = unavailable

  function loadPersistentWikiCache() {
    if (persistentWikiCache !== null) return persistentWikiCache;
    persistentWikiCache = new Map();
    try {
      if (typeof root.localStorage === 'undefined' || !root.localStorage) return persistentWikiCache;
      const raw = root.localStorage.getItem(PERSISTENT_WIKI_CACHE_KEY);
      if (!raw) return persistentWikiCache;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return persistentWikiCache;
      const now = Date.now();
      const entries = Object.entries(parsed)
        .filter(([, entry]) => entry && typeof entry === 'object' && entry.v && Number(entry.t) > now - PERSISTENT_WIKI_CACHE_TTL_MS)
        .sort((a, b) => (Number(a[1].t) || 0) - (Number(b[1].t) || 0))
        .slice(-PERSISTENT_WIKI_CACHE_MAX);
      for (const [k, entry] of entries) {
        persistentWikiCache.set(k, entry);
      }
    } catch (_) {}
    return persistentWikiCache;
  }

  function savePersistentWikiCache() {
    if (!persistentWikiCache) return;
    try {
      if (typeof root.localStorage === 'undefined' || !root.localStorage) return;
      const obj = {};
      for (const [k, entry] of persistentWikiCache.entries()) {
        obj[k] = entry;
      }
      root.localStorage.setItem(PERSISTENT_WIKI_CACHE_KEY, JSON.stringify(obj));
    } catch (_) {}
  }

  function getPersistentWikiEntry(key) {
    const map = loadPersistentWikiCache();
    const entry = map.get(key);
    if (!entry) return null;
    if ((Number(entry.t) || 0) <= Date.now() - PERSISTENT_WIKI_CACHE_TTL_MS) {
      map.delete(key);
      return null;
    }
    // Refresh LRU order
    entry.t = Date.now();
    map.delete(key);
    map.set(key, entry);
    return entry.v;
  }

  function setPersistentWikiEntry(key, result) {
    if (!result || typeof result !== 'object') return;
    const isPersistable = result.ok === true || result.reason === 'wrong_category' || result.reason === 'ai_rejected';
    if (!isPersistable) return;
    const map = loadPersistentWikiCache();
    if (map.has(key)) map.delete(key);
    while (map.size >= PERSISTENT_WIKI_CACHE_MAX) {
      const oldestKey = map.keys().next().value;
      if (oldestKey === undefined) break;
      map.delete(oldestKey);
    }
    map.set(key, { t: Date.now(), v: result });
    savePersistentWikiCache();
  }

  function getLastRarityError() {
    return lastRarityError;
  }

  function clearCache() {
    lookupCache.clear();
    persistentWikiCache = new Map();
    try {
      if (typeof root.localStorage !== 'undefined' && root.localStorage) {
        root.localStorage.removeItem(PERSISTENT_WIKI_CACHE_KEY);
      }
    } catch (_) {}
  }

  function resetApiAvailability() {
    wikiProxyAvailable = null;
    rarityApiAvailable = null;
    lastRarityError = null;
    aiValidateAvailable = null;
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

    const corpStem = stripCorporateSuffixes(normBase);
    if (corpStem && (corpStem === normInput || normalizeTitleNumerals(corpStem) === numInput)) {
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
      const maxD = maxLen >= 12 ? 2 : 1;
      const minSim = d === 2 ? 0.80 : 0.75;
      const firstAnchor =
        normBase[0] === normInput[0] ||
        normBase[1] === normInput[0] ||
        normBase[0] === normInput[1];
      if (d <= maxD && (1 - d / maxLen) >= minSim && firstAnchor) {
        return 1;
      }
    }

    // Safe 4-to-5-char fuzzy match (e.g. "keks" -> "Keksz")
    if (normInput.length === 4 && normBase.length === 5 && normBase[0] === normInput[0] && /[aeiouy]/.test(normInput)) {
      if (editDistance(normBase, normInput) === 1) {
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

    if (Array.isArray(rule.p166) && rule.p166.length > 0) {
      const p166 = extractClaimQids(entity, 'P166');
      if (p166.some(q => rule.p166.includes(q))) return true;
      return false;
    }

    if (Array.isArray(rule.p106) && rule.p106.length > 0) {
      if (p106.some(q => rule.p106.includes(q))) return true;
    }
    // Reneszánsz/barokk művész: a korabeli zeneszerzők (Bach, Vivaldi, Händel, Mozart) is művészek
    if (cat.id === 'wiki_reneszansz_muvesz') {
      const birth = parseWikidataYear(entity, 'P569');
      if (p106.some(q => ['Q36834', 'Q158852', 'Q639669', 'Q486748', 'Q855091'].includes(q)) && birth !== null && birth <= 1760) {
        return true;
      }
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
      if (isAllCapsShortAcronym(cat, page.title, trimmed)) continue;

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
      const cleanExtract = stripWikiHatnotes(page.extract || '', lang);
      const firstSentenceNorm = normText(extractFirstSentence(cleanExtract, lang), false);
      const introNorm = normText(String(cleanExtract).slice(0, 600), false);
      const combinedHintText = (catText + ' ' + introNorm).trim();

      const wrongType = isWrongEntityType(cat, page, catText, firstSentenceNorm, lang);
      const ruleFailed = failsCategoryRules(cat, page, catText, firstSentenceNorm, opts.wikidataEntity || null);
      const scopeFailed = !passesCategoryScope(cat, page, catText, introNorm, opts.wikidataEntity || null, lang);
      const hintMatch = hints.length === 0 || hints.some(h => matchesHint(combinedHintText, h));
      const claimConfirmed = Boolean(opts.wikidataEntity && wikidataClaimsMatchCategory(cat, opts.wikidataEntity));

      if (wrongType || ruleFailed || scopeFailed || (!hintMatch && !claimConfirmed)) {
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
        best = {
          page,
          priorityScore,
          lang,
          wikidataId: qid,
          wikidataEntity: opts.wikidataEntity || null,
          catText,
          firstSentenceNorm
        };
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

  function buildRelaxedMultiWordQuery(trimmed) {
    const rawTokens = String(trimmed || '').trim().split(/\s+/).filter(Boolean);
    if (rawTokens.length < 2) return null;
    const cleaned = rawTokens
      .map((t, idx) => ({
        word: t.replace(/[^\p{L}\p{N}]/gu, ''),
        idx
      }))
      .filter(item => item.word.length > 0);
    if (cleaned.length < 2) return null;

    if (cleaned.length >= 3) {
      const topTwo = cleaned
        .slice()
        .sort((a, b) => (b.word.length - a.word.length) || (b.idx - a.idx))
        .slice(0, 2)
        .sort((a, b) => a.idx - b.idx)
        .map(item => item.word);
      const q = topTwo.join(' ');
      if (q.length >= 6 && q.toLowerCase() !== String(trimmed || '').trim().toLowerCase()) {
        return q;
      }
      return null;
    }

    // Exactly 2 words: apply CirrusSearch fuzzy operator (~) on the first word when both are >= 4 chars
    if (cleaned[0].word.length >= 4 && cleaned[1].word.length >= 4) {
      return cleaned[0].word + '~ ' + cleaned[1].word;
    }
    return null;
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

    // 2b. Hungarian compound-word join lookup ("busz vezető" -> "buszvezető")
    if (lang === 'hu' && !bestCandidate) {
      const words = trimmed.split(/\s+/).filter(Boolean);
      if (words.length >= 2 && words.length <= 3) {
        const joined = words.join('');
        if (joined.length >= 6 && joined.toLowerCase() !== trimmed.toLowerCase()) {
          const joinUrl =
            baseApi +
            '?action=query&titles=' +
            encodeURIComponent(joined) +
            '&redirects=1&prop=categories|extracts|info|pageprops&ppprop=wikibase_item|disambiguation&exintro=1&explaintext=1&exsentences=4&clshow=!hidden&cllimit=50&format=json&origin=*';
          const joinResp = await fetchWikimediaJson(joinUrl, 2000);
          if (joinResp.ok && joinResp.data) {
            networkOk = true;
            const evalJoin = evaluateWikiPages(lang, cat, trimmed, hints, joinResp.data, true);
            if (evalJoin.best) {
              bestCandidate = evalJoin.best;
              rejectedTitle = null;
              rejectedPage = null;
            }
          }
        }
      }
    }

    // 2c. Category-context disambiguation search (runs EVEN if a wrong-category page matched, e.g. "Next" -> "Next plc")
    if (!bestCandidate) {
      const qualSpec = WIKI_SEARCH_QUALIFIERS[cat.id];
      const qual = qualSpec
        ? (lang === 'en' ? qualSpec.en : qualSpec.hu)
        : (Array.isArray(hints) && hints.length > 0 && String(hints[0]).length <= 24 ? String(hints[0]) : '');
      if (qual) {
        const ctxQuery = trimmed + ' ' + qual;
        const ctxUrl =
          baseApi +
          '?action=query&generator=search&gsrsearch=' +
          encodeURIComponent(ctxQuery) +
          '&gsrlimit=6&prop=categories|extracts|info|pageprops&ppprop=wikibase_item|disambiguation&exintro=1&explaintext=1&exsentences=4&clshow=!hidden&cllimit=50&format=json&origin=*';
        const ctxResp = await fetchWikimediaJson(ctxUrl, 2200);
        if (ctxResp.ok && ctxResp.data) {
          networkOk = true;
          const evalCtx = evaluateWikiPages(lang, cat, trimmed, hints, ctxResp.data, false);
          if (evalCtx.best) {
            bestCandidate = evalCtx.best;
            rejectedTitle = null;
            rejectedPage = null;
          }
        }
      }
    }

    // 3. Multi-word typo-tolerant fallback search (only when steps 1 & 2 found nothing at all)
    if (!bestCandidate && !rejectedTitle) {
      const relaxedQuery = buildRelaxedMultiWordQuery(trimmed);
      if (relaxedQuery) {
        const relaxedUrl =
          baseApi +
          '?action=query&generator=search&gsrsearch=' +
          encodeURIComponent(relaxedQuery) +
          '&gsrlimit=6&prop=categories|extracts|info|pageprops&ppprop=wikibase_item|disambiguation&exintro=1&explaintext=1&exsentences=4&clshow=!hidden&cllimit=50&format=json&origin=*';
        const relaxedResp = await fetchWikimediaJson(relaxedUrl, 2400);
        if (relaxedResp.ok && relaxedResp.data) {
          networkOk = true;
          const evalRelaxed = evaluateWikiPages(lang, cat, trimmed, hints, relaxedResp.data, false);
          if (evalRelaxed.best) {
            bestCandidate = evalRelaxed.best;
          } else if (!rejectedTitle && evalRelaxed.rejectedTitle) {
            rejectedTitle = evalRelaxed.rejectedTitle;
            rejectedPage = evalRelaxed.rejectedPage;
          }
        }
      }
    }

    return { networkOk, bestCandidate, rejectedTitle, rejectedPage };
  }

  function wikidataItemMatchesInput(item, trimmed, cat) {
    const normIn = normText(trimmed, true);
    const numIn = normalizeTitleNumerals(normIn);
    const compactIn = normIn.replace(/\s+/g, '');
    if (!normIn) return false;

    const engine = getEngine();
    const canStrip = Boolean(engine && typeof engine.stripCategorySuffixes === 'function');
    const strippedIn = canStrip ? engine.stripCategorySuffixes(normIn, cat) : [];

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
      if (canStrip) {
        if (strippedIn.includes(nc)) return true;
        const strippedCand = engine.stripCategorySuffixes(nc, cat);
        if (strippedCand.includes(normIn) || strippedCand.includes(numIn)) return true;
      }
      if (normIn.length >= 6 && Math.abs(nc.length - normIn.length) <= 2) {
        const maxD = normIn.length >= 10 ? 2 : 1;
        const d = editDistance(nc, normIn);
        const maxLen = Math.max(nc.length, normIn.length);
        if (d <= maxD && (1 - d / maxLen) >= 0.80 && (nc[0] === normIn[0] || nc[1] === normIn[0])) {
          return true;
        }
      }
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
        if (wikidataItemMatchesInput(item, trimmed, cat)) {
          seenQids.add(item.id);
          matchedQids.push(item.id);
        }
      }
      if (matchedQids.length > 0) break;
    }

    if (matchedQids.length === 0) {
      return { networkOk, bestCandidate: null, rejectedTitle };
    }

    const entRes = await fetchWikidataEntities(matchedQids.slice(0, 5));
    if (entRes.networkOk) networkOk = true;

    const topQids = matchedQids.slice(0, 5);

    // Prefer Hungarian Wikipedia articles across all matched QIDs before falling back to English
    for (const qid of topQids) {
      const entity = entRes.entities && entRes.entities[qid];
      if (!entity) continue;
      const huTitle = entity.sitelinks && entity.sitelinks.huwiki && entity.sitelinks.huwiki.title;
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
    }

    if (allowEn && enHints.length > 0) {
      for (const qid of topQids) {
        const entity = entRes.entities && entRes.entities[qid];
        if (!entity) continue;
        const enTitle = entity.sitelinks && entity.sitelinks.enwiki && entity.sitelinks.enwiki.title;
        if (enTitle) {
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
    }

    return { networkOk, bestCandidate: null, rejectedTitle };
  }

  function preferSingularDisplayTitle(cat, lang, cleanTitle, rawInput) {
    if (!cat || cat.person || lang !== 'hu' || !cleanTitle || !rawInput) {
      return cleanTitle;
    }
    const trimmedIn = String(rawInput).trim();
    const normIn = normText(trimmedIn, true);
    const normTitle = normText(cleanTitle, true);
    if (!normIn || !normTitle || normIn === normTitle || normIn.length < 3 || normTitle.length <= normIn.length) {
      return cleanTitle;
    }

    const engine = getEngine();
    if (!engine || typeof engine.stripCategorySuffixes !== 'function') {
      return cleanTitle;
    }
    const strippedTitle = engine.stripCategorySuffixes(normTitle, cat);
    if (!strippedTitle.includes(normIn)) {
      return cleanTitle;
    }

    if (/[^\x00-\x7F]/.test(trimmedIn) && normText(trimmedIn, true) === normIn) {
      return trimmedIn.charAt(0).toUpperCase() + trimmedIn.slice(1);
    }

    if (/(?:ok|ek|ök|ak)$/i.test(cleanTitle) && normText(cleanTitle.slice(0, -2), true) === normIn) {
      return cleanTitle.slice(0, -2);
    }
    if (/ák$/i.test(cleanTitle) && normText(cleanTitle.slice(0, -1), true) === normIn) {
      return cleanTitle.slice(0, -2) + 'a';
    }
    if (/ék$/i.test(cleanTitle) && normText(cleanTitle.slice(0, -1), true) === normIn) {
      return cleanTitle.slice(0, -2) + 'e';
    }
    if (/k$/i.test(cleanTitle) && normText(cleanTitle.slice(0, -1), true) === normIn) {
      return cleanTitle.slice(0, -1);
    }

    return cleanTitle;
  }

  async function resolveMatchedWikiPage(cat, match, rawInput) {
    const page = match.page;
    const lang = match.lang || 'hu';
    const engine = getEngine();
    const rawTitle = String(page.title || '').trim();
    const cleanTitle = stripTitleParens(rawTitle) || rawTitle;
    const displayTitle = preferSingularDisplayTitle(cat, lang, cleanTitle, rawInput);
    const wikidataId = match.wikidataId || (page.pageprops && page.pageprops.wikibase_item) || null;

    if (engine && typeof engine.checkConstraint === 'function' && cat.constraint) {
      const cCheck = engine.checkConstraint(displayTitle, cat.constraint);
      if (!cCheck.ok) {
        return {
          ok: false,
          reason: 'constraint_failed',
          constraintMsg: cCheck.msg,
          canonical: displayTitle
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
      ? engine.getCanonicalKey(cat.id, displayTitle, wikidataId)
      : (wikidataId ? 'wd:' + String(wikidataId).toUpperCase() : 'norm:' + normText(displayTitle, true));

    return {
      ok: true,
      canonical: displayTitle,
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

  async function verifyCandidateWithWikidata(cat, candidate) {
    if (!candidate || !candidate.page) return { ok: false, networkOk: false };
    const qid = candidate.wikidataId || (candidate.page.pageprops && candidate.page.pageprops.wikibase_item) || null;
    if (!qid || candidate.wikidataEntity) {
      return { ok: true, networkOk: false };
    }
    const scopeInfo = extractCategoryScope(cat);
    if (
      !CATEGORY_RULES[cat.id] &&
      !PLACE_CATEGORIES.has(cat.id) &&
      !cat.isWikiTopic &&
      !scopeInfo.hasScope &&
      !(cat.topicTag && STRICT_WIKIDATA_TOPIC_TAGS.has(cat.topicTag))
    ) {
      return { ok: true, networkOk: false };
    }
    const entRes = await fetchWikidataEntities([qid]);
    const entity = entRes.entities && entRes.entities[qid];
    if (!entity) {
      return { ok: true, networkOk: entRes.networkOk };
    }
    const catText = candidate.catText || '';
    const cleanExt = stripWikiHatnotes(candidate.page.extract || '', candidate.lang);
    const firstSentenceNorm = candidate.firstSentenceNorm || normText(extractFirstSentence(cleanExt, candidate.lang), false);
    const introNorm = normText(String(cleanExt).slice(0, 600), false);
    if (
      failsCategoryRules(cat, candidate.page, catText, firstSentenceNorm, entity) ||
      !passesCategoryScope(cat, candidate.page, catText, introNorm, entity, candidate.lang)
    ) {
      return { ok: false, networkOk: entRes.networkOk, rejectedTitle: candidate.page.title };
    }
    candidate.wikidataEntity = entity;
    return { ok: true, networkOk: entRes.networkOk };
  }

  async function validateWithWorkerAi(cat, trimmed, options) {
    if (!isHttpOriginContext() || aiValidateAvailable === false || typeof fetch !== 'function') {
      return null;
    }
    const opts = options || {};
    const dayNum = Number.isInteger(opts.dayNum) && opts.dayNum >= 1 ? opts.dayNum : null;
    if (!dayNum) {
      return null;
    }
    try {
      const resp = await fetchWithTimeout('/api/validate', 9500, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          dayNum,
          categoryId: String(cat.id || ''),
          answer: trimmed
        })
      });
      const ct = (resp && resp.headers && typeof resp.headers.get === 'function')
        ? String(resp.headers.get('content-type') || '')
        : 'application/json';
      if (resp && resp.ok && ct.toLowerCase().includes('json')) {
        aiValidateAvailable = true;
        const data = await resp.json();
        const cacheHdr = (resp.headers && typeof resp.headers.get === 'function')
          ? String(resp.headers.get('X-Validate-Cache') || '').toLowerCase()
          : '';
        if (data && data.ok && (cacheHdr === 'hit' || cacheHdr === 'd1-hit')) {
          data.cached = true;
        }
        return data && data.ok ? data : null;
      }
      if (resp && resp.status === 429) {
        return null;
      }
      if (resp && resp.status === 403) {
        return null;
      }
      if (!resp || resp.status === 404 || resp.status === 405 || resp.status === 501 || resp.status === 503 || !ct.toLowerCase().includes('json')) {
        aiValidateAvailable = false;
      }
      return null;
    } catch (_) {
      return null;
    }
  }

  function buildAiAcceptedResult(cat, aiRes, trimmed) {
    const engine = getEngine();
    const cleanCanonical = stripTitleParens(aiRes.canonical || trimmed) || trimmed;
    const tier = Math.max(1, Math.min(7, Number(aiRes.tier) || 4));
    const canonicalKey = (typeof aiRes.canonicalKey === 'string' && aiRes.canonicalKey.trim())
      ? aiRes.canonicalKey.trim()
      : ((engine && typeof engine.getCanonicalKey === 'function')
        ? engine.getCanonicalKey(cat.id, cleanCanonical, null)
        : 'norm:' + normText(cleanCanonical, true));
    return {
      ok: true,
      canonical: cleanCanonical,
      canonicalKey,
      wikidataId: null,
      tier,
      matchType: 'ai',
      isAi: true,
      aiProvider: (typeof aiRes.provider === 'string' && aiRes.provider.trim()) ? aiRes.provider.trim() : 'ai',
      aiModel: (typeof aiRes.model === 'string' && aiRes.model.trim()) ? aiRes.model.trim() : '',
      aiCached: Boolean(aiRes.cached),
      note: aiRes.closedMatch ? 'Elfogadva (kiegészítő egyeztetés)' : 'Szemantikus ellenőrzés alapján elfogadva'
    };
  }

  async function lookupAnswer(cat, rawInput, options) {
    if (!isEnabled() || typeof fetch !== 'function') {
      return { ok: false, reason: 'disabled' };
    }
    const trimmed = String(rawInput || '').trim();
    if (!trimmed) {
      return { ok: false, reason: 'not_found' };
    }

    const opts = options || {};
    const canUseAi = Boolean(
      opts.allowAi === true ||
      (opts.mode === 'daily' && Number.isInteger(opts.dayNum) && opts.dayNum >= 1)
    );
    const modeTag = canUseAi ? ('d:' + String(opts.dayNum || 'ai')) : 'p';

    const cacheKey =
      String(cat.id || '') + '::' +
      normText(trimmed, true) + '::' +
      modeTag +
      (cat.constraint ? '::' + JSON.stringify(cat.constraint) : '');
    if (lookupCache.has(cacheKey)) {
      return lookupCache.get(cacheKey);
    }
    const persisted = getPersistentWikiEntry(cacheKey);
    if (persisted) {
      if (lookupCache.size > 200) lookupCache.clear();
      lookupCache.set(cacheKey, persisted);
      return persisted;
    }

    function cacheAndReturn(result) {
      if (result && result.reason !== 'offline' && result.reason !== 'disabled' && result.reason !== 'ai_unavailable') {
        if (lookupCache.size > 200) lookupCache.clear();
        lookupCache.set(cacheKey, result);
        setPersistentWikiEntry(cacheKey, result);
      }
      return result;
    }

    // Closed-set factual lists: NEVER accept open Wikipedia pages outside the official set.
    // In Daily mode, allow server-trusted AI solely to map typos/synonyms/translations onto the official list.
    if (cat.closedSet === true) {
      if (canUseAi) {
        const aiRes = await validateWithWorkerAi(cat, trimmed, opts);
        if (aiRes) {
          if (aiRes.valid) {
            return cacheAndReturn(buildAiAcceptedResult(cat, aiRes, trimmed));
          }
          return cacheAndReturn({ ok: false, reason: 'not_found' });
        }
      }
      return cacheAndReturn({ ok: false, reason: 'not_found' });
    }

    // Pre-built static Daily Lexicon fast path (< 1 ms, 0 /api/wiki-proxy calls)
    if (opts.mode === 'daily' && Number.isInteger(opts.dayNum) && opts.dayNum >= 1) {
      const engine = getEngine();
      if (engine && typeof engine.lookupDailyLexicon === 'function') {
        if (
          typeof engine.hasDailyLexiconLoaded === 'function' &&
          !engine.hasDailyLexiconLoaded(opts.dayNum) &&
          typeof engine.loadDailyLexicon === 'function' &&
          typeof fetch === 'function'
        ) {
          let lexTimer = null;
          try {
            await Promise.race([
              engine.loadDailyLexicon(opts.dayNum),
              new Promise(resolve => { lexTimer = setTimeout(resolve, 350); })
            ]);
          } catch (_) {}
          if (lexTimer) clearTimeout(lexTimer);
        }
        const lexHit = engine.lookupDailyLexicon(opts.dayNum, cat, trimmed);
        if (lexHit && lexHit.ok) {
          return cacheAndReturn(lexHit);
        }
      }
    }

    // Lazy-loaded CDN Practice Lexicon fast path (< 1 ms, 0 /api/wiki-proxy calls)
    {
      const engine = getEngine();
      if (engine && typeof engine.lookupPracticeLexicon === 'function') {
        if (
          typeof engine.hasPracticeLexiconLoaded === 'function' &&
          !engine.hasPracticeLexiconLoaded(cat.id) &&
          typeof engine.loadPracticeLexiconForCategories === 'function' &&
          typeof fetch === 'function' &&
          opts.mode === 'practice'
        ) {
          let pLexTimer = null;
          try {
            await Promise.race([
              engine.loadPracticeLexiconForCategories([cat.id]),
              new Promise(resolve => { pLexTimer = setTimeout(resolve, 350); })
            ]);
          } catch (_) {}
          if (pLexTimer) clearTimeout(pLexTimer);
        }
        const pLexHit = engine.lookupPracticeLexicon(cat, trimmed);
        if (pLexHit && pLexHit.ok) {
          return cacheAndReturn(pLexHit);
        }
      }
    }

    try {
      const huHints = sanitizeHints((Array.isArray(cat.wikiHints)
        ? cat.wikiHints
        : (WIKI_CATEGORY_HINTS[cat.id] || [])).concat(EXTRA_HU_HINTS[cat.id] || []));

      let anyNetworkOk = false;
      let rejectedTitle = null;

      const huRes = await queryWikipediaLang('hu', cat, trimmed, huHints);
      if (huRes.networkOk) anyNetworkOk = true;
      if (huRes.bestCandidate) {
        const vetoCheck = await verifyCandidateWithWikidata(cat, huRes.bestCandidate);
        if (vetoCheck.networkOk) anyNetworkOk = true;
        if (vetoCheck.ok) {
          return cacheAndReturn(await resolveMatchedWikiPage(cat, huRes.bestCandidate, trimmed));
        }
        if (vetoCheck.rejectedTitle) rejectedTitle = vetoCheck.rejectedTitle;
      }
      if (!rejectedTitle && huRes.rejectedTitle) rejectedTitle = huRes.rejectedTitle;

      const allowEn =
        !String(cat.id || '').startsWith('hu_') &&
        !EN_DISALLOWED_IDS.has(cat.id) &&
        cat.allowEnWiki !== false;
      const enHints = sanitizeHints((Array.isArray(cat.enWikiHints)
        ? cat.enWikiHints
        : (WIKI_EN_HINTS[cat.id] || [])).concat(EXTRA_EN_HINTS[cat.id] || []));

      // Secondary confirmation via Wikidata claims if HU page matched on title and has a QID
      if (huRes.rejectedPage && huRes.rejectedPage.pageprops && huRes.rejectedPage.pageprops.wikibase_item) {
        const qid = huRes.rejectedPage.pageprops.wikibase_item;
        const entRes = await fetchWikidataEntities([qid]);
        if (entRes.networkOk) anyNetworkOk = true;
        const entity = entRes.entities && entRes.entities[qid];
        if (entity) {
          const rawCatText = (Array.isArray(huRes.rejectedPage.categories) ? huRes.rejectedPage.categories : [])
            .map(c => (c && c.title ? String(c.title).replace(/^Kategória:/i, '') : ''))
            .join(' ');
          const catText = normText(rawCatText, false);
          const cleanExtract = stripWikiHatnotes(huRes.rejectedPage.extract || '', 'hu');
          const firstSentenceNorm = normText(extractFirstSentence(cleanExtract, 'hu'), false);
          const introNorm = normText(String(cleanExtract).slice(0, 600), false);
          const combinedHintText = (catText + ' ' + introNorm).trim();
          const wrongType = isWrongEntityType(cat, huRes.rejectedPage, catText, firstSentenceNorm, 'hu');
          const ruleFailed = failsCategoryRules(cat, huRes.rejectedPage, catText, firstSentenceNorm, entity);
          const scopeFailed = !passesCategoryScope(cat, huRes.rejectedPage, catText, introNorm, entity, 'hu');
          const hintMatch = huHints.length === 0 || huHints.some(h => matchesHint(combinedHintText, h));
          if (!wrongType && !ruleFailed && !scopeFailed && (wikidataClaimsMatchCategory(cat, entity) || hintMatch)) {
            return cacheAndReturn(await resolveMatchedWikiPage(cat, {
              page: huRes.rejectedPage,
              lang: 'hu',
              wikidataId: qid
            }, trimmed));
          }
        }
      }

      // Wikidata alias/label hybrid search (handles "István király", "Fradi", "Pókember" etc.)
      const wdRes = await queryWikidataHybrid(cat, trimmed, huHints, enHints, allowEn);
      if (wdRes.networkOk) anyNetworkOk = true;
      if (wdRes.bestCandidate) {
        return cacheAndReturn(await resolveMatchedWikiPage(cat, wdRes.bestCandidate, trimmed));
      }
      if (!rejectedTitle && wdRes.rejectedTitle) {
        rejectedTitle = wdRes.rejectedTitle;
      }

      if (allowEn && enHints.length > 0) {
        const enRes = await queryWikipediaLang('en', cat, trimmed, enHints);
        if (enRes.networkOk) anyNetworkOk = true;
        if (enRes.bestCandidate) {
          const vetoCheck = await verifyCandidateWithWikidata(cat, enRes.bestCandidate);
          if (vetoCheck.networkOk) anyNetworkOk = true;
          if (vetoCheck.ok) {
            return cacheAndReturn(await resolveMatchedWikiPage(cat, enRes.bestCandidate, trimmed));
          }
          if (!rejectedTitle && vetoCheck.rejectedTitle) rejectedTitle = vetoCheck.rejectedTitle;
        }
        if (!rejectedTitle && enRes.rejectedTitle) {
          rejectedTitle = enRes.rejectedTitle;
        }
      }

      // Daily-only D1-cached Gemini + Cloudflare Workers AI semantic judge fallback.
      // Runs EVEN if Wikipedia returned a wrong-category candidate (e.g. "Next" film vs clothing brand).
      if (canUseAi) {
        const aiRes = await validateWithWorkerAi(cat, trimmed, opts);
        if (aiRes) {
          anyNetworkOk = true;
          if (aiRes.valid) {
            return cacheAndReturn(buildAiAcceptedResult(cat, aiRes, trimmed));
          }
          if (aiRes.reason) {
            return cacheAndReturn({
              ok: false,
              reason: 'ai_rejected',
              foundTitle: null,
              rejectMsg: aiRes.reason,
              aiProvider: (typeof aiRes.provider === 'string' && aiRes.provider.trim()) ? aiRes.provider.trim() : 'ai',
              aiModel: (typeof aiRes.model === 'string' && aiRes.model.trim()) ? aiRes.model.trim() : '',
              aiCached: Boolean(aiRes.cached)
            });
          }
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
      if (
        !resp ||
        resp.status === 404 ||
        resp.status === 405 ||
        resp.status === 410 ||
        resp.status === 501 ||
        resp.status === 503 ||
        !ct.toLowerCase().includes('json')
      ) {
        rarityApiAvailable = false;
      }
      return null;
    } catch (_) {
      rarityApiAvailable = false;
      return null;
    }
  }

  async function fetchDailyRaritySnapshot(dayNum, timeoutMs) {
    if (
      !isHttpOriginContext() ||
      root.MEDDIG_SINGLE_BUNDLE === true ||
      rarityApiAvailable === false ||
      typeof fetch !== 'function'
    ) {
      if (!lastRarityError) {
        lastRarityError = { status: 0, reason: rarityApiAvailable === false ? 'unavailable' : 'offline' };
      }
      return null;
    }
    try {
      const resp = await fetchWithTimeout(
        '/api/rarity/snapshot?day=' + encodeURIComponent(String(dayNum)),
        timeoutMs || 1500
      );
      const ct = (resp && resp.headers && typeof resp.headers.get === 'function')
        ? String(resp.headers.get('content-type') || '')
        : 'application/json';
      const isJson = ct.toLowerCase().includes('json');
      if (resp && resp.ok && isJson) {
        rarityApiAvailable = true;
        lastRarityError = null;
        const data = await resp.json();
        return data && data.ok && data.categories ? data : null;
      }
      if (resp && (resp.status === 429 || resp.status === 503)) {
        lastRarityError = { status: resp.status, reason: 'quota' };
        return null;
      }
      if (resp && resp.status >= 500) {
        lastRarityError = { status: resp.status, reason: 'server' };
        return null;
      }
      if (
        !resp ||
        resp.status === 404 ||
        resp.status === 405 ||
        resp.status === 501 ||
        !isJson
      ) {
        rarityApiAvailable = false;
        lastRarityError = { status: resp ? resp.status : 0, reason: 'unavailable' };
        return null;
      }
      lastRarityError = { status: resp.status, reason: 'unavailable' };
      return null;
    } catch (_) {
      lastRarityError = { status: 0, reason: 'offline' };
      return null;
    }
  }

  async function submitDailyRarityBatch(payload, timeoutMs) {
    if (
      !isHttpOriginContext() ||
      root.MEDDIG_SINGLE_BUNDLE === true ||
      typeof fetch !== 'function'
    ) {
      return { ok: false, status: 0, error: 'offline', retryable: false };
    }
    try {
      const resp = await fetchWithTimeout('/api/rarity/submit-batch', timeoutMs || 5000, {
        method: 'POST',
        keepalive: true,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!resp) {
        return { ok: false, status: 0, error: 'network_error', retryable: true };
      }
      const ct = (resp.headers && typeof resp.headers.get === 'function')
        ? String(resp.headers.get('content-type') || '')
        : '';
      const data = ct.toLowerCase().includes('json')
        ? await resp.json().catch(() => null)
        : null;
      if (resp.ok && data && data.ok) {
        rarityApiAvailable = true;
        return { ok: true, status: resp.status, data };
      }
      const retryable = resp.status === 429 || resp.status >= 500;
      return {
        ok: false,
        status: resp.status,
        error: (data && data.error) || 'submit_failed',
        retryable
      };
    } catch (_) {
      return { ok: false, status: 0, error: 'network_error', retryable: true };
    }
  }

  async function fetchDailyRarityFinal(dayNum, timeoutMs) {
    if (
      !isHttpOriginContext() ||
      root.MEDDIG_SINGLE_BUNDLE === true ||
      rarityApiAvailable === false ||
      typeof fetch !== 'function'
    ) {
      return null;
    }
    try {
      const resp = await fetchWithTimeout(
        '/api/rarity/final?day=' + encodeURIComponent(String(dayNum)),
        timeoutMs || 2000
      );
      const ct = (resp && resp.headers && typeof resp.headers.get === 'function')
        ? String(resp.headers.get('content-type') || '')
        : 'application/json';
      const isJson = ct.toLowerCase().includes('json');
      if (resp && resp.ok && isJson) {
        rarityApiAvailable = true;
        const data = await resp.json();
        return data && data.ok && data.categories ? data : null;
      }
      if (resp && resp.status === 404) {
        return null;
      }
      if (!resp || resp.status === 405 || resp.status === 501 || resp.status === 503 || !isJson) {
        rarityApiAvailable = false;
      }
      return null;
    } catch (_) {
      return null;
    }
  }

  async function fetchDailyRarityStats(dayNum, timeoutMs) {
    if (!isHttpOriginContext() || rarityApiAvailable === false || typeof fetch !== 'function') {
      return null;
    }
    try {
      const resp = await fetchWithTimeout(
        '/api/rarity/stats?day=' + encodeURIComponent(String(dayNum)),
        timeoutMs || 1000,
        { cache: 'no-store' }
      );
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
    stripWikiHatnotes,
    extractCategoryScope,
    passesCategoryScope,
    clearCache,
    resetApiAvailability,
    getLastRarityError,
    submitCommunityRarity,
    fetchDailyRaritySnapshot,
    submitDailyRarityBatch,
    fetchDailyRarityFinal,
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
