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
    wiki_reneszansz_muvesz: ['zeneszerzo', 'barokk zene', 'komponista', 'orgonamuvesz', 'karmester', 'zenemuvesz']
  };
  const EXTRA_EN_HINTS = {
    wiki_reneszansz_muvesz: ['baroque composer', 'composer', 'classical composer', 'organist']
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
  let wikiProxyAvailable = null; // null = auto, true = use /api/wiki-proxy, false = direct
  let rarityApiAvailable = null; // null = auto, true = available, false = unavailable
  let lastRarityError = null;
  let aiValidateAvailable = null; // null = auto, true = use /api/validate, false = unavailable

  function getLastRarityError() {
    return lastRarityError;
  }

  function clearCache() {
    lookupCache.clear();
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

    function cacheAndReturn(result) {
      if (result && result.reason !== 'offline' && result.reason !== 'disabled') {
        if (lookupCache.size > 200) lookupCache.clear();
        lookupCache.set(cacheKey, result);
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
