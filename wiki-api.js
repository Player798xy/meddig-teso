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
    ]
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
    kviz_filozofus: ['philosopher', 'economist', 'philosophy', 'economics', 'thinker', 'logician']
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

  function scoreTitleMatch(pageTitle, rawInput, isPerson, wasRedirected) {
    const normInput = normText(rawInput, true);
    const normTitle = normText(pageTitle, true);
    const baseTitle = String(pageTitle || '').replace(/\s*\([^)]*\)\s*$/, '').trim();
    const normBase = normText(baseTitle, true);

    if (!normInput || !normBase) return 0;

    if (normTitle === normInput || normBase === normInput) {
      return 3;
    }

    if (wasRedirected) {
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

  function evaluateWikiPages(lang, cat, trimmed, hints, data, isDirectQuery) {
    const pagesObj = data && data.query && data.query.pages;
    if (!pagesObj || typeof pagesObj !== 'object') {
      return { best: null, rejectedTitle: null };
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
    const catPrefixRe = lang === 'en' ? /^Category:/i : /^Kategória:/i;

    for (const page of pages) {
      if (isDisambiguationOrList(page, lang)) continue;

      const wasRedirected = isDirectQuery && redirectedTargets.has(page.title);
      const titleScore = scoreTitleMatch(page.title, trimmed, Boolean(cat.person), wasRedirected);
      if (titleScore <= 0) continue;

      const rawCatText = (Array.isArray(page.categories) ? page.categories : [])
        .map(c => (c && c.title ? String(c.title).replace(catPrefixRe, '') : ''))
        .join(' ');
      const catText = normText(rawCatText, false);
      const extractText = normText(page.extract || '', false);
      const combinedText = (catText + ' ' + extractText).trim();

      const wrongType = isWrongEntityType(cat, page, catText, extractText, lang);
      const hintMatch = hints.length === 0 || hints.some(h => matchesHint(combinedText, h));

      if (wrongType || !hintMatch) {
        if (!rejectedTitle) rejectedTitle = page.title;
        continue;
      }

      const priorityScore = titleScore + (isDirectQuery ? 0.5 : 0);
      if (
        !best ||
        priorityScore > best.priorityScore ||
        (priorityScore === best.priorityScore && (page.index || 99) < (best.page.index || 99))
      ) {
        best = { page, priorityScore, lang };
      }
    }

    return { best, rejectedTitle };
  }

  async function queryWikipediaLang(lang, cat, trimmed, hints) {
    const baseApi = 'https://' + lang + '.wikipedia.org/w/api.php';
    const directUrl =
      baseApi +
      '?action=query&titles=' +
      encodeURIComponent(trimmed) +
      '&redirects=1&prop=categories|extracts|info|pageprops&exintro=1&explaintext=1&exsentences=2&cllimit=50&format=json&origin=*';
    const searchUrl =
      baseApi +
      '?action=query&generator=search&gsrsearch=' +
      encodeURIComponent(trimmed) +
      '&gsrlimit=6&prop=categories|extracts|info|pageprops&exintro=1&explaintext=1&exsentences=2&cllimit=50&format=json&origin=*';

    let networkOk = false;
    let bestCandidate = null;
    let rejectedTitle = null;

    // 1. Direct lookup with redirects
    try {
      const directResp = await fetchWithTimeout(directUrl, 2200);
      if (directResp && directResp.ok) {
        networkOk = true;
        const directData = await directResp.json();
        const evalDirect = evaluateWikiPages(lang, cat, trimmed, hints, directData, true);
        if (evalDirect.best) {
          bestCandidate = evalDirect.best;
        } else if (evalDirect.rejectedTitle) {
          rejectedTitle = evalDirect.rejectedTitle;
        }
      }
    } catch (_) {}

    // 2. Fallback to generator=search when direct lookup didn't find an accepted hit
    if (!bestCandidate) {
      try {
        const searchResp = await fetchWithTimeout(searchUrl, 2400);
        if (searchResp && searchResp.ok) {
          networkOk = true;
          const searchData = await searchResp.json();
          const evalSearch = evaluateWikiPages(lang, cat, trimmed, hints, searchData, false);
          if (evalSearch.best) {
            bestCandidate = evalSearch.best;
          } else if (!rejectedTitle && evalSearch.rejectedTitle) {
            rejectedTitle = evalSearch.rejectedTitle;
          }
        }
      } catch (_) {}
    }

    return { networkOk, bestCandidate, rejectedTitle };
  }

  async function resolveMatchedWikiPage(cat, match) {
    const page = match.page;
    const lang = match.lang || 'hu';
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
      const pvResp = await fetchWithTimeout(pvUrl, 1300);
      if (pvResp && pvResp.ok) {
        const pvData = await pvResp.json();
        const items = pvData && Array.isArray(pvData.items) ? pvData.items : [];
        if (items.length > 0 && typeof items[0].views === 'number') {
          wikiViews = items.reduce((sum, it) => sum + (Number(it.views) || 0), 0);
          tier = lang === 'en' ? mapEnViewsToTier(wikiViews) : mapViewsToTier(wikiViews);
        }
      }
    } catch (_) {}

    if (tier === null) {
      tier = lang === 'en' ? mapEnLengthToTier(page.length || 0) : mapLengthToTier(page.length || 0);
    }

    return {
      ok: true,
      canonical: page.title,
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

    try {
      const huHints = Array.isArray(cat.wikiHints)
        ? cat.wikiHints
        : (WIKI_CATEGORY_HINTS[cat.id] || []);

      const huRes = await queryWikipediaLang('hu', cat, trimmed, huHints);
      if (huRes.bestCandidate) {
        return await resolveMatchedWikiPage(cat, huRes.bestCandidate);
      }

      let anyNetworkOk = huRes.networkOk;
      let rejectedTitle = huRes.rejectedTitle;

      const allowEn =
        !String(cat.id || '').startsWith('hu_') &&
        !EN_DISALLOWED_IDS.has(cat.id) &&
        cat.allowEnWiki !== false;
      const enHints = Array.isArray(cat.enWikiHints)
        ? cat.enWikiHints
        : (WIKI_EN_HINTS[cat.id] || []);

      if (allowEn && enHints.length > 0) {
        const enRes = await queryWikipediaLang('en', cat, trimmed, enHints);
        if (enRes.networkOk) anyNetworkOk = true;
        if (enRes.bestCandidate) {
          return await resolveMatchedWikiPage(cat, enRes.bestCandidate);
        }
        if (!rejectedTitle && enRes.rejectedTitle) {
          rejectedTitle = enRes.rejectedTitle;
        }
      }

      if (!anyNetworkOk) {
        return { ok: false, reason: 'offline' };
      }

      if (rejectedTitle) {
        return {
          ok: false,
          reason: 'wrong_category',
          foundTitle: rejectedTitle,
          rejectMsg: 'A Wikipédián megtaláltuk („' + rejectedTitle + '”), de nem illik ebbe a kategóriába.'
        };
      }

      return { ok: false, reason: 'not_found' };
    } catch (_) {
      return { ok: false, reason: 'offline' };
    }
  }

  const MeddigWiki = {
    isEnabled,
    setEnabled,
    toggleEnabled,
    WIKI_CATEGORY_HINTS,
    WIKI_EN_HINTS,
    lookupAnswer,
    mapViewsToTier,
    mapEnViewsToTier,
    mapLengthToTier
  };

  root.MeddigWiki = MeddigWiki;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = MeddigWiki;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
