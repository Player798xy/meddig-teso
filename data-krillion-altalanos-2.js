window.MEDDIG_CATEGORIES = window.MEDDIG_CATEGORIES || [];
window.MEDDIG_CATEGORIES.push(
  {
    id: 'kr2_alt_butor',
    group: 'altalanos',
    topicTag: 'Lakberendezés',
    prompt: 'Bútor vagy lakberendezési tárgy',
    hint: 'Gondolj a nappali, hálószoba vagy konyha berendezésére!',
    person: false,
    wikiHints: ['bútor', 'lakberendezés', 'otthon', 'szék', 'asztal', 'szekrény'],
    enWikiHints: ['furniture', 'home decor'],
    tiers: {
      1: 'Asztal|Szék|Ágy|Kanapé|Szekrény|Fotel|Polc|Íróasztal|Komód|Éjjeliszekrény',
      2: 'Kisasztal|Dohányzóasztal|Étkezőasztal|Könyvespolc|Ruhásszekrény|Bárpult|Bárszék|Heverő|Puff|Tükör',
      3: 'Szőnyeg|Függöny|Állólámpa|Falipolc|Vitrin|Tálaló|Pad|Sámli|Fogas|Cipősszekrény',
      4: 'Paraván|HINTASZÉK|Babzsákfotel|Fésülködőasztal|Tv-állvány|Kredenc|Előszobafal|Emeletes ágy|Franciaágy|Sarokkanapé',
      5: 'Bőröndtartó|Díszpárna|Ágytakaró|Faliszőnyeg|Állvány|Virágállvány|Zongoraszék|Gurigás szék|Írógépasztal|Konzolasztal',
      6: 'Sekreter|Ottomán|Sezlon|Kredencszekrény|Sublót|Láda|Kistükör|Képkeret|Váza|Dísztárgy',
      7: 'Büfészekrény|Konzol|Dívány|Trónus|Főúri szék|Katedra|Pamlag|Zsinórpadlás|Rácsos ágy|Mózeskosár'
    },
    aliases: {
      'hintaszek': 'HINTASZÉK',
      'Hintaszék': 'HINTASZÉK',
      'konyvespolc': 'Könyvespolc',
      'ejjeliszekreny': 'Éjjeliszekrény',
      'dohanyzoasztal': 'Dohányzóasztal'
    }
  },
  {
    id: 'kr2_alt_furdoszoba',
    group: 'altalanos',
    topicTag: 'Fürdőszoba',
    prompt: 'Fürdőszobai tárgy vagy kellék',
    hint: 'Gondolj arra, amit a mosdónál, zuhanyzónál vagy a kádnál használsz!',
    person: false,
    wikiHints: ['fürdőszoba', 'higiénia', 'tusoló', 'mosdó', 'törölköző'],
    enWikiHints: ['bathroom', 'hygiene'],
    tiers: {
      1: 'Törölköző|Fogkefe|Fogkrém|Szappan|Sampon|Zuhanyzó|Kád|Mosdó|WC-csésze|Tükör',
      2: 'WC-papír|Szivacs|Hajszárító|Fésű|Hajkefe|Tusfürdő|Balzsam|Fürdőköpeny|Fogmosópohár|Szappantartó',
      3: 'Zuhanyfüggöny|Fürdőszobaszőnyeg|Szennyestartó|Borotva|Borotvahab|Testápoló|Dezodor|Körömvágó olló|Fültisztító pálcika|Vattakorong',
      4: 'WC-kefe|Pumpás szappanadagoló|Fogkefetartó|Sminktükör|Mérleg|Bidé|Zuhanyfej|Csaptelep|Törölközőtartó|Papírzsebkendő',
      5: 'Fürdősó|Habfürdő|Arclemosó|Bőrradír|Kő|Habkő|Hajgumi|Hajcsat|Zuhanysapka|Kéztörlő',
      6: 'WC-ülőkefedél|Lefolyó|Szifon|Szellőzőventilátor|Páramentesítő|Fogpiszkáló|Fogselyem|Szájvíz|Villanyborotva|Epilátor',
      7: 'Lábáztató tál|Káddugó|Zuhanygégecső|Szappanreszelő|Borotvapamacs|Borotválkozó tál|Bidécsap|Kézszárító|Illatosító rúd|WC-ülőke'
    },
    aliases: {
      'torolkozo': 'Törölköző',
      'fogkefe': 'Fogkefe',
      'wc papir': 'WC-papír',
      'hajszarito': 'Hajszárító'
    }
  },
  {
    id: 'kr2_alt_ekszer',
    group: 'altalanos',
    topicTag: 'Ékszerek',
    prompt: 'Ékszer vagy divatkiegészítő',
    hint: 'Gondolj arra, amit a csuklón, nyakon, fülön vagy ujjadon viselsz!',
    person: false,
    wikiHints: ['ékszer', 'gyűrű', 'nyaklánc', 'fülbevaló', 'kiegészítő'],
    enWikiHints: ['jewelry', 'fashion accessory'],
    tiers: {
      1: 'Gyűrű|Nyaklánc|Fülbevaló|Karkötő|Karóra|Bross|Medál|Nyakék|Eljegyzési gyűrű|Jegygyűrű',
      2: 'Karperec|Lánc|Bokalánc|Pecsétgyűrű|Hajpánt|Fejpánt|Napszemüveg|Szemüveg|Nyakkendő|Csokornyakkendő',
      3: 'Öv|Sál|Kendő|Bőröv|Mandzsettagomb|Nyakkendőtű|Hajcsat|Hajtű|Kitűző|Diadém',
      4: 'Tiara|Korona|Choker|Függő|Klisé|Piercing|Orrkarika|Köldökpiercing|Karkötőóra|Zsebóra',
      5: 'Amulett|Talizmán|Kamea|Gyöngysor|Szemüveglánc|Brossű|Mellbross|Fülklipsz|Kufflink|Cipőcsat',
      6: 'Mellékfülbevaló|Szoliter gyűrű|Koktélgyűrű|Rózsafüzér|Karkötőmedál|Charm|Kulcstartó|Pénztárca|Retikül|Kuplungtáska',
      7: 'Locket|Parure|Karpánt|Lábszárék|Fejdísz|Párta|Csipkeszalag|Korsázs|Melltű|Szíjcsat'
    },
    aliases: {
      'gyuru': 'Gyűrű',
      'nyaklanc': 'Nyaklánc',
      'fulbevalo': 'Fülbevaló',
      'karkoto': 'Karkötő',
      'napszemuveg': 'Napszemüveg'
    }
  },
  {
    id: 'kr2_alt_dragako_asvany',
    group: 'altalanos',
    topicTag: 'Ásványok',
    prompt: 'Drágakő, féldrágakő vagy ásvány',
    hint: 'Gondolj a csillogó kövekre, kristályokra és földtani ásványokra!',
    person: false,
    wikiHints: ['drágakő', 'ásvány', 'kristály', 'kvarc', 'gyémánt'],
    enWikiHints: ['gemstone', 'mineral'],
    tiers: {
      1: 'Gyémánt|Rubin|Zafír|Smaragd|Ametiszt|Türkiz|Borostyán|Korall|Gyöngy|Kvarc',
      2: 'Opál|Topáz|Gránát|Jáde|Onix|Achát|Citrin|Akvamarin|Hegyikristály|Rózsakvarc',
      3: 'Lapis lazuli|Malachit|Tigrisszem|Holdkő|Napkő|Obszidián|Pirit|Hematit|Fluorit|Kalcit',
      4: 'Turmalin|Beryl|Cirkon|Rodokrozit|Rodonit|Azurit|Krizokolla|Krizopráz|Karneol|Jáspis',
      5: 'Kalcedon|Amazonit|Labradorit|Szodalit|Kianit|Peridot|Tanzanit|Kunzit|Morganit|Heliodor',
      6: 'Spinel|Almandin|Pirop|Andradit|Gipsz|Csillám|Földpát|Gneisz|Márvány|Gránit',
      7: 'Alexandrit|Bixbit|Taaffeit|Benitoit|Grandidierit|Painit|Jeremejevit|Charoit|Larimar|Moldavit'
    },
    aliases: {
      'gyemant': 'Gyémánt',
      'zafir': 'Zafír',
      'borostyan': 'Borostyán',
      'gyongy': 'Gyöngy',
      'opal': 'Opál'
    }
  },
  {
    id: 'kr2_alt_gombafaj',
    group: 'altalanos',
    topicTag: 'Gombák',
    prompt: 'Gombafaj (ehető vagy mérgező)',
    hint: 'Gondolj az erdőben vagy a boltban található gombákra!',
    person: false,
    wikiHints: ['gomba', 'ehető gomba', 'mérgező gomba', 'vargánya', 'csiroke'],
    enWikiHints: ['mushroom', 'fungi'],
    tiers: {
      1: 'Csiperke|Vargánya|Rókagomba|Őzlábgomba|Laskagomba|Légyölő galóca|Gyilkos galóca|Szarvasgomba|Shiitake|Fafülgomba',
      2: 'Tinóru|Rizike|Galambgomba|Pereszke|Pöfeteg|Kucsmagomba|Pecsétviaszgomba|Sötét trombitagomba|Késői laskagomba|Ízletes vargánya',
      3: 'Nagy őzlábgomba|Kerti csiperke|Mezei szegfűgomba|Tölcsérgomba|Párducgalóca|Susulyka|Gyilkos tölcsérgomba|Sárga kénvirággomba|Császárgalóca|Barna csiperke',
      4: 'Ízletes rizike|Vöröshagymaszagú szegfűgomba|Lila pereszke|Fakó pókhálósgomba|Kék pereszke|Királyvargánya|Sárga gévagomba|Júdásfülegomba|Portobello|Enoki',
      5: 'Bársonyostönkű fülőke|Tölgyfa tapló|Bükkfa tapló|Nyírfa tapló|Süvegkucsmagomba|Közönséges pöfeteg|Óriáspöfeteg|Gyapjas tintagomba|Kerti tintagomba|Fehér szarvasgomba',
      6: 'Fekete szarvasgomba|Fényes lakkostapló|Oroszlánsörény gomba|Sün-süveg|Maitake|Cordyceps|Chaga|Hízott tinóru|Barna tinóru|Arany tinóru',
      7: 'Májgomba|Páfránygomba|Kékülő tinóru|Változékony tinóru|Keserűgomba|Tejelőgomba|Nagy szegfűgomba|Fenyőalja pereszke|Sárga korallgomba|Bikagomba'
    },
    aliases: {
      'varganya': 'Vargánya',
      'rokagomba': 'Rókagomba',
      'ozlabgomba': 'Őzlábgomba',
      'legyolo galoca': 'Légyölő galóca',
      'gyilkos galoca': 'Gyilkos galóca'
    }
  },
  {
    id: 'kr2_alt_epiteszeti_elem',
    group: 'altalanos',
    topicTag: 'Építészet',
    prompt: 'Építészeti elem vagy épületrész',
    hint: 'Gondolj egy épület külső és belső szerkezeti részeire!',
    person: false,
    wikiHints: ['építészet', 'épületrész', 'oszlop', 'tető', 'boltív'],
    enWikiHints: ['architecture', 'building element'],
    tiers: {
      1: 'Tető|Fal|Ablak|Ajtó|Lépcső|Erkély|Oszlop|Kémény|Alap|Pince',
      2: 'Padlás|Eresz|Párkány|Boltív|Kupola|Torony|Veranda|Terasz|Korlát|Homlokzat',
      3: 'Pillér|Boltozat|Födém|Gerenda|Szarufa|Léc|Kapuzat|Timpano|Dór oszlop|Ión oszlop',
      4: 'Korinthoszi oszlop|Pilaszter|Konzol|Konstruktív ív|Átjáró|Árkád|Loggia|Galéria|Manzárdtető|Oromfal',
      5: 'Attika|Bástya|Bárcza|Balkon|Fríz|Metopé|Triglif|Balkonláda|Ablakkeret|Ajtófélfa',
      6: 'Küszöb|Lépcsőforduló|Mellvéd|Zárókő|Vállkő|Kariatida|Atlant|Gargouille|Vízköpő|Rózsaablak',
      7: 'Trifórium|Narthex|Apszis|Transzept|Pendentív|Cromlech|Fioritura|Székegyüttes|Keresztboltozat|Bordás boltozat'
    },
    aliases: {
      'teto': 'Tető',
      'lepcso': 'Lépcső',
      'erkely': 'Erkély',
      'kemeny': 'Kémény',
      'boltiv': 'Boltív'
    }
  },
  {
    id: 'kr2_alt_lakas_helyiseg',
    group: 'altalanos',
    topicTag: 'Lakás',
    prompt: 'Helyiség egy lakásban vagy épületben',
    hint: 'Gondolj a szobákra és a ház különböző részeire!',
    person: false,
    wikiHints: ['helyiség', 'szoba', 'lakás', 'konyha', 'fürdőszoba'],
    enWikiHints: ['room', 'house interior'],
    tiers: {
      1: 'Nappali|Hálószoba|Konyha|Fürdőszoba|WC|Előszoba|Ebédlő|Gyerekszoba|Dolgozószoba|Folyosó',
      2: 'Spájz|Kamra|Mosókonyha|Gardrób|Garázs|Pince|Padlás|Erkély|Terasz|Lépcsőház',
      3: 'Vendégszoba|Társalgó|Előtér|Veranda|Télikert|Szauna|Konditerem|Műhely|Raktár|Zuhanyzó',
      4: 'Lépcsőforduló|Galéria|Közlekedő|Hall|Szalon|Könyvtárszoba|Billiárdszoba|Moziszoba|Borospince|Kazánház',
      5: 'Beépített szekrény|Fülke|Alkóv|Pantry|Kiszolgáló helyiség|Mellékhelyiség|Zsilip|Sátortető|Teraszajtó|Gépészeti helyiség',
      6: 'Váróterem|Recepció|Titkárság|Tárgyaló|Iroda|Archívum|Öltöző|Kantin|Menza|Ebédlőcsarnok',
      7: 'Bálterem|Trónterem|Előcsarnok|Kripta|Kápolna|Műterem|Atrium|Loggia|Kloiszter|Refektórium'
    },
    aliases: {
      'haloszoba': 'Hálószoba',
      'furdoszoba': 'Fürdőszoba',
      'eloszoba': 'Előszoba',
      'ebedlo': 'Ebédlő',
      'spajz': 'Spájz'
    }
  },
  {
    id: 'kr2_alt_iskolai_irodai',
    group: 'altalanos',
    topicTag: 'Iroda/Iskola',
    prompt: 'Iskolai vagy irodai eszköz',
    hint: 'Gondolj a tolltartóban vagy az íróasztalon lévő dolgokra!',
    person: false,
    wikiHints: ['irodaszer', 'iskolaszer', 'toll', 'füzet', 'papír'],
    enWikiHints: ['stationery', 'office supplies'],
    tiers: {
      1: 'Toll|Ceruza|Radír|Hegyező|Vonalzó|Füzet|Könyv|Olló|Ragasztó|Papír',
      2: 'Körző|Szögmérő|Tolltartó|Mappa|Dosszié|Irattartó|Tűzőgép|Lyukasztó|Gémkapocs|Filctoll',
      3: 'Kiemelő|Színes ceruza|Zsírkréta|Kréta|Táblatörlő|Tinta|Tintapatron|Töltőtoll|Golyóstoll|Hibajavító',
      4: 'Boríték|Bélyeg|Post-it|Jegyzetfüzet|Határidőnapló|Naptár|Számológép|Tábla|Flipchart|Fólia',
      5: 'Genotherm|Gyűrűsmappa|Kapocskiszedő|Ragasztószalag|Vágókés|Vágólap|Stempel|Bélyegzőpárna|Tűzőkapocs|Iratrendező',
      6: 'Műszaki rajzlap|Pauszpapír|Milliméterpapír|Aquarellpapír|Pasztellkréta|Tus|Rajztábla|Sínvonalzó|Logarléc|Térkép',
      7: 'Nyomtatópapír|Toner|Patron|Laminálófólia|Spirálfűző|Iratszekrény|Iratmegsemmisítő|Projektor|Távirányító|Lézerpointer'
    },
    aliases: {
      'radir': 'Radír',
      'hegyezo': 'Hegyező',
      'vonalzo': 'Vonalzó',
      'fuzet': 'Füzet',
      'tuzogep': 'Tűzőgép'
    }
  },
  {
    id: 'kr2_alt_penznem',
    group: 'altalanos',
    topicTag: 'Pénznemek',
    prompt: 'Pénznem vagy valuta a világból',
    hint: 'Gondolj különböző országok hivatalos fizetőeszközeire!',
    person: false,
    wikiHints: ['pénznem', 'valuta', 'forint', 'euró', 'dollár'],
    enWikiHints: ['currency', 'money'],
    tiers: {
      1: 'Forint|Euró|Dollár|Font|Jen|Frank|Zloty|Korona|Rubel|Jüan',
      2: 'Peso|Rúpia|Líra|Dirham|Szekel|Dinár|Lej|Leva|Hrivnya|Won',
      3: 'Baht|Ringgit|Rupiáh|Real|Sol|Bolívar|Rand|Naira|Cedi|Shilling',
      4: 'Rial|Riyal|Tenge|Manat|Som|Dram|Lari|Tugrik|Kyat|Kip',
      5: 'Dong|Taka|Afghani|Ngultrum|Rufiyaa|Pataca|Kuna|Tolar|Márka|Peseta',
      6: 'Drachma|Escudo|Gulden|Líra olasz|Frank francia|Drahma|Márka német|Schilling osztrák|Súkr|Lek',
      7: 'Denár|Kwanza|Metical|Pula|Lilangeni|Loti|Nakfa|Birr|Ouguiya|Vatu'
    },
    aliases: {
      'euro': 'Euró',
      'dollar': 'Dollár',
      'rupia': 'Rúpia',
      'lira': 'Líra',
      'juan': 'Jüan'
    }
  },
  {
    id: 'kr2_alt_mertekegyseg',
    group: 'altalanos',
    topicTag: 'Mértékegységek',
    prompt: 'Mértékegység (hossz, súly, térfogat, idő, fizika)',
    hint: 'Gondolj a mindennapi és tudományos mértékegységekre!',
    person: false,
    wikiHints: ['mértékegység', 'SI', 'méter', 'kilogramm', 'liter'],
    enWikiHints: ['unit of measurement', 'SI units'],
    tiers: {
      1: 'Méter|Kilométer|Centiméter|Milliméter|Gramm|Kilogramm|Tonna|Liter|Másodperc|Perc',
      2: 'Óra|Nap|Hét|Hónap|Év|Celsius|Watt|Volt|Amper|Hertz',
      3: 'Dekagramm|Milligramm|Deciliter|Centiliter|Milliliter|Hektár|Négyzetméter|Köbméter|Kelvin|Fahrenheit',
      4: 'Joule|Newton|Pascal|Ohm|Coulomb|Farad|Tesla|Lumen|Lux|Decibel',
      5: 'Mérföld|Láb|Hüvelyk|Yard|Font|Uncia|Gallon|Pint|Tengeri mérföld|Csomó',
      6: 'Fényév|Csillagászati egység|Parszek|Kalória|Kilokalória|Lóerő|Bar|Atmoszféra|Becquerel|Sievert',
      7: 'Hektopascal|Kiloohm|Mikrométer|Nanométer|Pikométer|Angström|Barn|Weber|Henry|Siemens'
    },
    aliases: {
      'meter': 'Méter',
      'kilometer': 'Kilométer',
      'centimeter': 'Centiméter',
      'masodperc': 'Másodperc',
      'ora': 'Óra'
    }
  },
  {
    id: 'kr2_alt_szinarnyalat',
    group: 'altalanos',
    topicTag: 'Színek',
    prompt: 'Szín vagy színárnyalat',
    hint: 'Gondolj az alapszínekre és a különleges árnyalatokra is!',
    person: false,
    wikiHints: ['szín', 'árnyalat', 'piros', 'kék', 'zöld'],
    enWikiHints: ['color', 'shade'],
    tiers: {
      1: 'Piros|Kék|Zöld|Sárga|Fekete|Fehér|Szürke|Barna|Narancs|Lila',
      2: 'Rózsaszín|Türkiz|Bíbor|Bordó|Smaragdzöld|Olajzöld|Királykék|Égszínkék|Krém|Bézs',
      3: 'Arany|Ezüst|Bronz|Réz|Menta|Levendula|Ibolya|Kármin|Skarlát|Okker',
      4: 'Indigó|Kobaltkék|Azúr|Cián|Magenta|Fuxia|Lazac|Barack|Korall|Mályva',
      5: 'Antracit|Palaszürke|Grafitszürke|Elefántcsont|Pezsgő|Kávébarna|Csokoládébarna|Gesztenye|Mahagóni|Bükk',
      6: 'Sáfrány|Kurkuma|Mustár|Citromsárga|Napsárga|Pisztácia|Mohazöld|Fenyőzöld|Tengerkék|Búzavirágkék',
      7: 'Padlizsán|Szilva|Ciklámen|Burgundi|Terrakotta|Sziéna|Umbra|Sepia|Periwinkle|Chartreuse'
    },
    aliases: {
      'kek': 'Kék',
      'zold': 'Zöld',
      'sarga': 'Sárga',
      'feher': 'Fehér',
      'szurke': 'Szürke'
    }
  },
  {
    id: 'kr2_alt_hobbi_kezmuves',
    group: 'altalanos',
    topicTag: 'Hobbik',
    prompt: 'Hobbi vagy kézműves technika',
    hint: 'Gondolj arra, mivel töltik az emberek a szabadidejüket kreatívan!',
    person: false,
    wikiHints: ['hobbi', 'kézműves', 'kötés', 'horgolás', 'festés'],
    enWikiHints: ['hobby', 'craft'],
    tiers: {
      1: 'Festés|Rajzolás|Kötés|Horgolás|Varrás|Fotózás|Olvasás|Főzés|Sütés|Kertészkedés',
      2: 'Hímzés|Kerámia|Fazekasság|Bőrművesség|Fafaragás|Origami|Makramé|Decoupage|Gyöngyfűzés|Szappankészítés',
      3: 'Gyertyakészítés|Kosárfonás|Szövés|Kalligráfia|Scrapbooking|Bélyeggyűjtés|Érmegyűjtés|Modellezés|Puzzle|Sakkozás',
      4: 'Horgászat|Madármegfigyelés|Csillagászat|Túrázás|Kerékpározás|Tánc|Zenehallgatás|Kórus|Színjátszás|Írás',
      5: 'Quilling|Pirográfia|Zománckészítés|Üvegfestés|Mozaik|Batikolás|Nemezelés|Foltozás|Patchwork|Tűnemezelés',
      6: 'Bonsai|Terráriumkészítés|Könyvkötés|Márványozás|Linómetszet|Rézkarc|Fémöntés|Ötvösmunka|Gesztenyefaragás|Szalmafonás',
      7: 'Bőrdíszműves|Csipkeverés|Subázás|Keresztszemes hímzés|Gyurmaékszer|Resin öntés|Papírmasé|Sgraffito|Kintsugi|Amigurumi'
    },
    aliases: {
      'festes': 'Festés',
      'rajzolas': 'Rajzolás',
      'kotes': 'Kötés',
      'horgolas': 'Horgolás',
      'fotozas': 'Fotózás'
    }
  },
  {
    id: 'kr2_alt_erzelem_hangulat',
    group: 'altalanos',
    topicTag: 'Érzelmek',
    prompt: 'Érzelem vagy hangulat',
    hint: 'Gondolj az emberi érzésekre, jó és rossz hangulatokra egyaránt!',
    person: false,
    wikiHints: ['érzelem', 'hangulat', 'öröm', 'szomorúság', 'félelem'],
    enWikiHints: ['emotion', 'mood'],
    tiers: {
      1: 'Öröm|Szomorúság|Düh|Félelem|Szerelem|Boldogság|Harag|Bánat|Izgalom|Nyugalom',
      2: 'Unalom|Szégyen|Büszkeség|Féltékenység|Irigység|Hála|Meglepetés|Csalódás|Remény|Kétségbeesés',
      3: 'Szorongás|Pánik|Undor|Megvetés|Részvét|Empátia|Csodálat|Tisztelet|Kíváncsiság|Elégedettség',
      4: 'Bűntudat|Lelkiismeret-furdalás|Nosztalgia|Vágyakozás|Eufória|Melankólia|Apátia|Feszültség|Kimerültség|Zavarodottság',
      5: 'Káröröm|Megbánás|Bizonytalanság|Feszengés|Kényelmetlenség|Derű|Békesség|Rajongás|Elhivatottság|Hitetlenkedés',
      6: 'Mámor|Extázis|Depresszió|Frusztráció|Kudarcérzés|Kirekesztettség|Magány|Hontalanság|Vágy|Szenvedély',
      7: 'Ambiavalencia|Sérülékenység|Katarzis|Apathia|Spleen|Weltschmerz|Schadenfreude|Honi vágy|Keserűség|Döbbenet'
    },
    aliases: {
      'orom': 'Öröm',
      'szomorusag': 'Szomorúság',
      'felelem': 'Félelem',
      'boldogsag': 'Boldogság',
      'izgalom': 'Izgalom'
    }
  },
  {
    id: 'kr2_alt_szemelyiseg',
    group: 'altalanos',
    topicTag: 'Tulajdonságok',
    prompt: 'Személyiségjegy vagy belső tulajdonság',
    hint: 'Gondolj arra, hogyan jellemzel egy embert!',
    person: false,
    wikiHints: ['személyiség', 'tulajdonság', 'jellem', 'őszinte', 'bátor'],
    enWikiHints: ['personality trait', 'character'],
    tiers: {
      1: 'Kedves|Őszinte|Bátor|Okos|Lusta|Szorgalmas|Vidám|Komoly|Türelmes|Makacs',
      2: 'Hűséges|Becsületes|Igazságos|Önző|Nagyvonalú|Félénk|Magabiztos|Kíváncsi|Kreatív|Rendszerető',
      3: 'Megbízható|Pontos|Közvetlen|Zárkózott|Érzékeny|Kemény|Rugalmas|Határozott|Bizonytalan|Igényes',
      4: 'Empatikus|Toleráns|Előítéletes|Irigy|Bosszúálló|Megbocsátó|Segítőkész|Udvarias|Nyers|Finom',
      5: 'Ambiciózus|Alázatos|Arogáns|Szerény|Hiú|Gőgös|Bölcs|Naiv|Gyanakvó|Hispán',
      6: 'Karizmatikus|Diplomatikus|Taktikus|Impulzív|Megfontolt|Spontán|Analitikus|Pragmatikus|Idealista|Cinikus',
      7: 'Altruista|Egocentrikus|Stoikus|Hedonista|Melankolikus|Szangvinikus|Kolerikus|Flegmatikus|Perfekcionista|Excentrikus'
    },
    aliases: {
      'oszinte': 'Őszinte',
      'bator': 'Bátor',
      'turelmes': 'Türelmes',
      'huseges': 'Hűséges',
      'becsuletes': 'Becsületes'
    }
  },
  {
    id: 'kr2_alt_labbeli',
    group: 'altalanos',
    topicTag: 'Lábbelik',
    prompt: 'Lábbeli vagy cipőtípus',
    hint: 'Gondolj a mindennapi, sport-, téli és nyári lábbelikre!',
    person: false,
    wikiHints: ['lábbeli', 'cipő', 'csizma', 'szandál', 'papucs'],
    enWikiHints: ['footwear', 'shoes'],
    tiers: {
      1: 'Cipő|Csizma|Szandál|Papucs|Sportcipő|Bakancs|Tűsarkú|Balerinacipő|Tornacipő|Flip-flop',
      2: 'Bokacsizma|Gumicsizma|Mokaszin|Félcipő|Futócipő|Túrabakancs|Túraszandál|Mamusz|Körömcipő|Platformcipő',
      3: 'Lovaglócsizma|Munkavédelmi bakancs|Focicipő|Teniszcipő|Kosárlabdacipő|Korcsolya|Síbakancs|Görkorcsolya|Espadrilles|Klumpa',
      4: 'Oxford cipő|Derby cipő|Loafer|Chelsea csizma|Cowboy csizma|Ugg csizma|Sneaker|Deszkás cipő|Mászócipő|Úszócipő',
      5: 'Balerina|Magassarkú|Éktalpú|Törpesarkú|Slingback|Mule|Mary Jane|Gladiátor szandál|Sarus|Bőrcipő',
      6: 'Vízicipő|Balettcipő|Spicc-cipő|Szteppcipő|Tánccipő|Bowlingcipő|Golfcipő|Kerékpáros cipő|Mágnescipő|Búvártalp',
      7: 'Brogue|Monk strap|Chukka|Desert boot|Jodhpur|Wellington|Pumps|Sabot|Tabi|Huarache'
    },
    aliases: {
      'cipo': 'Cipő',
      'szandal': 'Szandál',
      'sportcipo': 'Sportcipő',
      'tusarku': 'Tűsarkú',
      'tornacipo': 'Tornacipő'
    }
  },
  {
    id: 'kr2_alt_kemping_felszereles',
    group: 'altalanos',
    topicTag: 'Kemping/Túra',
    prompt: 'Kempingezési vagy túrafelszerelés',
    hint: 'Gondolj arra, amit sátorozáshoz vagy erdei túrához viszel magaddal!',
    person: false,
    wikiHints: ['kemping', 'túra', 'sátor', 'hálózsák', 'hátizsák'],
    enWikiHints: ['camping gear', 'hiking'],
    tiers: {
      1: 'Sátor|Hálózsák|Hátizsák|Elemlámpa|Kulacs|Iránytű|Térkép|Bakancs|Derékalj|Zsebkés',
      2: 'Fejlámpa|Kempingfőző|Gázpalack|Öngyújtó|Gyufa|Termosz|Túrabot|Esőkabát|Szúnyogriasztó|Elsősegélycsomag',
      3: 'Függőágy|Kempingasztal|Kempingszék|Hűtőtáska|Bicska|Fejsze|Kötél|Karabiner|Cövek|Poncsó',
      4: 'Polifoam|Felfújható matrac|Vízszűrő|Edénykészlet|Csajka|Kanálgép|Bőrtok|Síp|Napkrém|Távcső',
      5: 'GPS|Powerbank|Napelemes töltő|Tűzgyújtó szikravető|Tábortűzrács|Ponyva|Sátorcövek|Feszítőzsinór|Víztartály|Lábszárvédő',
      6: 'Kamásli|Hómacska|Jégcsákány|Bivakzsák|Kempinglámpa|Szúnyogháló|Kéztörlő|Szárítókötél|Túraőrs|Multitool',
      7: 'Tárkonyos edény|Alkoholos főző|Hordozható WC|Zuhanyzsák|Szélfogó|Paracord|Túlélőfólia|Vízhatlan zsák|Rádió|Vízforraló kanna'
    },
    aliases: {
      'sator': 'Sátor',
      'halozsak': 'Hálózsák',
      'hatizsak': 'Hátizsák',
      'elemlampa': 'Elemlámpa',
      'iranytu': 'Iránytű'
    }
  },
  {
    id: 'kr2_alt_strand_kellek',
    group: 'altalanos',
    topicTag: 'Strand',
    prompt: 'Strandfelszerelés vagy nyári kiegészítő',
    hint: 'Gondolj arra, amit a strandra, vízpartra viszel!',
    person: false,
    wikiHints: ['strand', 'nyár', 'fürdőruha', 'napernyő', 'naptej'],
    enWikiHints: ['beach gear', 'summer'],
    tiers: {
      1: 'Fürdőruha|Törölköző|Naptej|Napernyő|Napszemüveg|Papucs|Szalmakalap|Strandlabda|Gumimatrac|Strandtáska',
      2: 'Úszógumi|Karúszó|Búvárszemüveg|Légzőcső|Búvártalp|Napozóágy|Pléd|Hűtőtáska|Kulacs|Vödör',
      3: 'Lapát|Homokozóforma|Frizbi|Tollasütő|Strandröplabda|Strandfoci|Napozósátor|Szélfogó|Karszalag|Ajakír',
      4: 'Napozás utáni krém|Sildes sapka|Baseball sapka|Vízicipő|Úszószemüveg|Úszósapka|Kártyapakli|Könyv|Magazin|Powerbank',
      5: 'Vízhatlan telefontok|Vízipisztoly|Vízicsúszda|Gumicsónak|SUP|Kajak|Evező|Búvármaszk|Orrclip|Füldugó',
      6: 'Felfújható fotel|Felfújható unikornis|Strandkendő|Pareo|Kaftán|Napozóolaj|Bronzosító|Önbarnító|Rovarriasztó|Legyező',
      7: 'Vízisí|Wakeboard|Szörfdeszka|Kite|Párna|Pvc táska|Homokszita|Kagylógyűjtő háló|Napellenző|Vízágy'
    },
    aliases: {
      'furdoruha': 'Fürdőruha',
      'napernyo': 'Napernyő',
      'napszemuveg': 'Napszemüveg',
      'uszozumi': 'Úszógumi',
      'buvarszemuveg': 'Búvárszemüveg'
    }
  },
  {
    id: 'kr2_alt_szarazfoldi_jarmu',
    group: 'altalanos',
    topicTag: 'Járművek',
    prompt: 'Szárazföldi jármű vagy közlekedési eszköz',
    hint: 'Gondolj mindenre, ami kerekeken vagy sínen gurul!',
    person: false,
    wikiHints: ['jármű', 'közlekedés', 'autó', 'vonat', 'kerékpár'],
    enWikiHints: ['land vehicle', 'transport'],
    tiers: {
      1: 'Autó|Busz|Vonat|Villamos|Metró|Kerékpár|Motor|Roller|Kamion|Teherautó',
      2: 'Trolibusz|Taxi|Mentőautó|Tűzoltóautó|Rendőrautó|Traktor|Robogó|Moped|Gokart|Gördeszka',
      3: 'Kisteherautó|Furgo|Kisbusz|Minibusz|Limuzin|Lakóautó|Lakókocsi|Utánfutó|Targoncza|Dózergép',
      4: 'Kotrógép|Úthenger|Betonkeverő|Daruskocsi|Kukásautó|Hóekés|Személygépkocsi|Sportautó|Terepjáró|Pickup',
      5: 'Lovaskocsi|Hintó|Szekér|Talicska|Riksa|Segway|Elektromos roller|Tricikli|Tandemkerékpár|Monocikli',
      6: 'Gőzmozdony|Villamosmozdony|HÉV|Fogaskerekű|Sikló|Monorail|Maglev|Drezina|Bányavonat|Metrószerelvény',
      7: 'Lánctalpas|Tank|Páncélozott jármű|Hómobil|Quad|Buggy|Hoverboard|Kerekesszék|Gyerekkocsi|Szánkó'
    },
    aliases: {
      'auto': 'Autó',
      'metro': 'Metró',
      'kerekpar': 'Kerékpár',
      'mentoauto': 'Mentőautó',
      'tuzoltoauto': 'Tűzoltóautó'
    }
  }
);
window.MEDDIG_CATEGORIES.push(
  {
    id: 'kr2_alt_repulo_eszkoz',
    group: 'altalanos',
    topicTag: 'Repülés',
    prompt: 'Légi jármű vagy repülő szerkezet',
    hint: 'Gondolj mindenre, ami az égen repül vagy lebeg!',
    person: false,
    wikiHints: ['légi jármű', 'repülőgép', 'helikopter', 'hőlégballon', 'drón'],
    enWikiHints: ['aircraft', 'aviation'],
    tiers: {
      1: 'Repülőgép|Helikopter|Hőlégballon|Drón|Vitorlázógép|Vadászgép|Rakéta|Űrhajó|Siklóernyő|Ejtőernyő',
      2: 'Utasszállító repülőgép|Teherszállító gép|Léghajó|Zeppelin|Hidroplán|Biplán|Kétfedelű repülő|Bombázó|Magángép|Katonai helikopter',
      3: 'Kvadrokopter|Sárkányrepülő|Motoros sárkány|Autógiro|Girokopter|Konvertiplán|Űrkomp|Holdkomp|Műhold|Űrállomás',
      4: 'Hőlégfúvó ballon|Meteorológiai ballon|Kísérleti repülőgép|Lopakodó|Sugárhajtású gép|Propelleres gép|Könnyűrepülő|Műrepülő|Mentőhelikopter|Tűzoltó repülő',
      5: 'Felderítőgép|Légi utántöltő|Drónrepülő|Pilóta nélküli gép|Kétszemélyes repülő|Sportrepülő|Képzőrepülő|Függőlegesen felszálló gép|Szuperszonikus gép|Vízirepülő',
      6: 'Ornitopter|Léghajó-gondola|Papírsárkány|Bumeráng|Repülő csészealj|Rakétahajtómű|Légpárnás|Légi jármű|Zeppelinek|Kötött ballon',
      7: 'Stratoliner|Hiperszonikus gép|Napelemes repülő|Elektromos repülő|Légitaxi|Ekranoplán|VTOL|Harrier|Concorde|Triplán'
    },
    aliases: {
      'repulogep': 'Repülőgép',
      'holegballon': 'Hőlégballon',
      'dron': 'Drón',
      'vitorlazogep': 'Vitorlázógép',
      'ejtoernyo': 'Ejtőernyő'
    }
  },
  {
    id: 'kr2_alt_vilagitotest',
    group: 'altalanos',
    topicTag: 'Világítás',
    prompt: 'Világítótest vagy lámpatípus',
    hint: 'Gondolj a lakásban, utcán vagy szabadban használt fényforrásokra!',
    person: false,
    wikiHints: ['lámpa', 'világítás', 'csillár', 'fényforrás', 'gyertya'],
    enWikiHints: ['lamp', 'lighting fixture'],
    tiers: {
      1: 'Lámpa|Csillár|Állólámpa|Asztali lámpa|Éjjeli lámpa|Falikar|Elemlámpa|Gyertya|Fáklya|Lámpás',
      2: 'Közvilágítási lámpa|Utcai lámpa|Fénycső|Neoncső|Spotlámpa|LED-szalag|Mennyezeti lámpa|Függeszték|Reflektor|Viharlámpa',
      3: 'Fejlámpa|Olvasólámpa|Íróasztali lámpa|Kerti lámpa|Napelemes lámpa|Lampion|Teamécses|Mécses|Petróleumlámpa|Olajlámpa',
      4: 'Gyertyatartó|Kandeláber|Menóra|Gázlámpa|Ívlámpa|Halogénlámpa|Energiatakarékos izzó|Izzó|Fényfüzér|Karácsonyi égősor',
      5: 'Bányászlámpa|Karbidlámpa|Sötétkamralámpa|UV-lámpa|Infralámpa|Só-lámpa|Lávalámpa|Diszkógömb|Stroboszkóp|Színpadi lámpa',
      6: 'Műtéti lámpa|Fogorvosi lámpa|Jelzőfény|Világítótorony-lámpa|Ködlámpa|Reflektorlámpa|Távfény|Tompított fény|Féklámpa|Indexlámpa',
      7: 'Tiffany-lámpa|Papiros lámpa|Búralámpa|Gömb lámpa|Sínlámpa|Süllyesztett lámpa|Kresz-lámpa|Vészvilágítás|Búvárlámpa|Fotóvaku'
    },
    aliases: {
      'lampa': 'Lámpa',
      'csillar': 'Csillár',
      'allolampa': 'Állólámpa',
      'elemlampa': 'Elemlámpa',
      'faklya': 'Fáklya'
    }
  },
  {
    id: 'kr2_alt_tetofedo_epitoanyag',
    group: 'altalanos',
    topicTag: 'Építőanyagok',
    prompt: 'Építőanyag vagy burkolóanyag',
    hint: 'Gondolj arra, miből épülnek a házak, falak és tetők!',
    person: false,
    wikiHints: ['építőanyag', 'tégla', 'beton', 'fa', 'cserép'],
    enWikiHints: ['building material', 'construction'],
    tiers: {
      1: 'Tégla|Beton|Fa|Kő|Cement|Homok|Kavics|Cserép|Üveg|Acél',
      2: 'Vakolat|Gipszkarton|Csempe|Járólap|Parketta|Laminált padló|Márvány|Gránit|Pala|Zsindely',
      3: 'Ytong|Vályog|Kőzetgyapot|Üveggyapot|Hungarocell|Habszivacs|Szilikon|Habarcs|Mész|Aszfalt',
      4: 'Vasbeton|Zsalukő|Bádog|Alumínium|Réz|Horganyzott lemez|Hullámlemez|Trapézlemez|Bitumen|Kátrány',
      5: 'Linóleum|PVC-padló|Padlószőnyeg|Műkő|Térkő|Bazaltkő|Terméskő|Mészkő|Homokkő|Andezit',
      6: 'OSB-lap|Farostlemez|Forgácslap|Rétegelt lemez|MDF|HDF|Para|Parafa|Bambusz|Nád',
      7: 'Polikarbonát|Plexi|Műgyanta|Epoksigyanta|Greslap|Klinker|Samott|Tűzálló tégla|Kültéri vakolat|Perlit'
    },
    aliases: {
      'tegla': 'Tégla',
      'cserép': 'Cserép',
      'cserep': 'Cserép',
      'uveg': 'Üveg',
      'jarolap': 'Járólap'
    }
  },
  {
    id: 'kr2_alt_fem_otvozet',
    group: 'altalanos',
    topicTag: 'Fémek',
    prompt: 'Fém vagy fémötvözet',
    hint: 'Gondolj a tiszta fémekre és az ismert ötvözetekre!',
    person: false,
    wikiHints: ['fém', 'ötvözet', 'vas', 'arany', 'ezüst', 'réz'],
    enWikiHints: ['metal', 'alloy'],
    tiers: {
      1: 'Vas|Arany|Ezüst|Réz|Alumínium|Acél|Bronz|Sárgaréz|Ón|Ólom',
      2: 'Cink|Nikkel|Króm|Titán|Platina|Higany|Rozsdamentes acél|Öntöttvas|Magnézium|Kálium',
      3: 'Nátrium|Kalcium|Urán|Volfrám|Mangán|Kobalt|Plutónium|Lítium|Bárium|Kadmium',
      4: 'Palládium|Ródium|Irídium|Ozmium|Rénium|Molibdén|Vanádium|Tantál|Nióbium|Zirkónium',
      5: 'Duralumínium|Alpakka|Inox|Kovácsoltvas|Szénacél|Szerszámacél|Fehérarany|Vörösarany|Rózsaarany|Újezüst',
      6: 'Babbitt|Pewter|Horgany|Berylium|Bizmut|Antimon|Gallium|Indium|Tallium|Ruténium',
      7: 'Cézium|Rubídium|Stroncium|Hafnium|Nitinol|Invar|Elinvar|Monel|Hastelloy|Konstantán'
    },
    aliases: {
      'ezust': 'Ezüst',
      'rez': 'Réz',
      'aluminium': 'Alumínium',
      'acel': 'Acél',
      'sargarez': 'Sárgaréz'
    }
  },
  {
    id: 'kr2_alt_bokor_cserje',
    group: 'altalanos',
    topicTag: 'Bokrok/Cserjék',
    prompt: 'Bokor, cserje vagy dísznövény',
    hint: 'Gondolj a kertben, parkban vagy erdőszélen növő bokrokra!',
    person: false,
    wikiHints: ['bokor', 'cserje', 'dísznövény', 'orgona', 'bodza'],
    enWikiHints: ['shrub', 'bush'],
    tiers: {
      1: 'Rózsa|Orgona|Bodza|Csipkebogyó|Galagonya|Kökény|Szeder|Málna|Ribizli|Egres',
      2: 'Levendula|Hortenzia|Jázmin|Aranyeső|Fagyal|Boróka|Tuja|Buxus|Puszpáng|Leander',
      3: 'Babér|Rozmaring|Zsálya|Csarab|Rhododendron|Azálea|Kamélia|Hibiszkusz|Bougainvillea|Fekete bodza',
      4: 'Gyertyán|Mogyoróbokor|Som|Húsos som|Veresgyűrű som|Szedermálna|Áfonya|Vörös áfonya|Fekete áfonya|Tőzegáfonya',
      5: 'Kecskerágó|Cserszömörce|Tűztövis|Madárbirs|Hólabda|Kányabangita|Jezsámen|Gyöngyvessző|Vérborbolya|Folyondár',
      6: 'Borostyán|Vadszőlő|Lilaakác|Trombitafolyondár|Ismert lonc|Mályvacserje|Császárfa-cserje|Fagyal cserje|Körtebokor|Csipkebokor',
      7: 'Tamariska|Olajfűz|Homoktövis|Sárgafa|Cserjés pimpó|Kerti gyöngyvessző|Japánbirs|Babérmeggy|Ezüstfa|Kúszó lonc'
    },
    aliases: {
      'rozsa': 'Rózsa',
      'csipkebogyo': 'Csipkebogyó',
      'malna': 'Málna',
      'jazmin': 'Jázmin',
      'aranyeso': 'Aranyeső'
    }
  },
  {
    id: 'kr2_alt_szobanoveny',
    group: 'altalanos',
    topicTag: 'Szobanövények',
    prompt: 'Szobanövény',
    hint: 'Gondolj a lakásban, cserépben tartott zöld és virágos növényekre!',
    person: false,
    wikiHints: ['szobanövény', 'kaktusz', 'fikusz', 'orchidea', 'pálma'],
    enWikiHints: ['houseplant', 'indoor plant'],
    tiers: {
      1: 'Kaktusz|Fikusz|Orchidea|Aloe vera|Anyósnyelv|Pálma|Pozsgás|Muskátli|Mikulásvirág|Borostyán',
      2: 'Könnyezőpálma|Monstera|Vitorlavirág|Békakonty|Fokföldi ibolya|Szobapáfrány|Agglegénypálma|Zöldike|Flamingóvirág|Buzogányvirág',
      3: 'Majomfa|Kövérke|Sárkányfa|Dracéna|Jukka|Kukoricalevél|Rákvirág|Szobafenyő|Kroton|Begónia',
      4: 'Ciklámen|Amaryllis|Kála|Jácint|Korallvirág|Hegyi pálma|Arekapálma|Lantlevelű fikusz|Gumifikusz|Csüngő fikusz',
      5: 'Futóka|Szobai futóka|Pothosz|Hoya|Viaszvirág|Lámpavirág|Zebralevél|Imádságos növény|Calathea|Maranta',
      6: 'Levendulafű|Elefántláb|Sivatagi rózsa|Karácsonyi kaktusz|Húsvéti kaktusz|Láncvirág|Szívlevél|Borsóka|Pénzlevelű|Pénzfa',
      7: 'Peperomia|Pilea|Tradescantia|Fittonia|Alokázia|Philodendron|Sansevieria|Zamioculcas|Strelitzia|Bromélia'
    },
    aliases: {
      'anyosnyelv': 'Anyósnyelv',
      'muskatli': 'Muskátli',
      'mikulasvirag': 'Mikulásvirág',
      'konnyezopalma': 'Könnyezőpálma',
      'vitorlavirag': 'Vitorlavirág'
    }
  },
  {
    id: 'kr2_alt_keteltu',
    group: 'altalanos',
    topicTag: 'Kétéltűek',
    prompt: 'Kétéltű állatfaj (béka, varangy, gőte, szalamandra)',
    hint: 'Gondolj a vízben és szárazföldön is élő gerincesekre!',
    person: false,
    wikiHints: ['kétéltű', 'béka', 'varangy', 'gőte', 'szalamandra'],
    enWikiHints: ['amphibian', 'frog', 'salamander'],
    tiers: {
      1: 'Béka|Varangy|Levelibéka|Kecskebéka|Foltos szalamandra|Gőte|Unka|Axolotl|Ebihal|Óriásbéka',
      2: 'Zöld levelibéka|Barna varangy|Zöld varangy|Vöröshasú unka|Sárgahasú unka|Tavi béka|Gyepi béka|Erdei béka|Mocsári béka|Pettyes gőte',
      3: 'Tarajos gőte|Alpesi gőte|Tűzszalamandra|Barlangi vakgőte|Ásóbéka|Barna ásóbéka|Ökörbéka|Karmantyús béka|Üvegbéka|Nyílméregbéka',
      4: 'Repülőbéka|Vörösszemű levelibéka|Goliatbéka|Afrikai karmosbéka|Surinami varangy|Tengeri varangy|Szarvasbéka|Paradicsombéka|Dajkabéka|Bíborbéka',
      5: 'Óriásszalamandra|Japán óriásszalamandra|Kínai óriásszalamandra|Pokolszalamandra|Tigris-szalamandra|Foltos gőte|Spanyol bordásgőte|Szíriai ásóbéka|Fekete szalamandra|Törpegőte',
      6: 'Kígyószalamandra|Lábatlan kétéltű|Féregkétéltű|Szőrbéka|Szivárványbéka|Aranybéka|Tejlevelibéka|Bohócbéka|Mohabéka|Kőbéka',
      7: 'Olm|Proteus|Siren|Amphiuma|Cryptobranchus|Necturus|Hellbender|Paedomorf gőte|Mocsári varangy|Kék nyílméregbéka'
    },
    aliases: {
      'beka': 'Béka',
      'levelibeka': 'Levelibéka',
      'kecskebeka': 'Kecskebéka',
      'gote': 'Gőte',
      'okorbeka': 'Ökörbéka'
    }
  },
  {
    id: 'kr2_alt_csiga_kagylo',
    group: 'altalanos',
    topicTag: 'Puhatestűek',
    prompt: 'Csiga, kagyló vagy puhatestű állat',
    hint: 'Gondolj a csigákra, kagylókra, polipokra és tintahalakra!',
    person: false,
    wikiHints: ['puhatestű', 'csiga', 'kagyló', 'polip', 'tintahal'],
    enWikiHints: ['mollusk', 'snail', 'clam', 'octopus'],
    tiers: {
      1: 'Csiga|Kagyló|Polip|Tintahal|Meztelencsiga|Osztriga|Fésűskagyló|Éti csiga|Kék kagyló|Kalmár',
      2: 'Spanyol csiga|Folyami kagyló|Tavi kagyló|Gyöngykagyló|Vénuszkagyló|Szent Jakab kagyló|Kékkagyló|Szépia|Nautilus|Változócsiga',
      3: 'Szőlőcsiga|Kerti csiga|Tányércsiga|Mocsáricsiga|Hengeres csiga|Kúpcsiga|Csőcsiga|Óriáskagyló|Vörös polip|Kékgyűrűs polip',
      4: 'Óriáskalmár|Vámpírtintahal|Dumpo polip|Káposztacsiga|Hosszúcsiga|Szivárványcsiga|Párducmeztelencsiga|Fehér szőlőcsiga|Zebra kagyló|Borsókagyló',
      5: 'Vörös abalon|Abalon|Fülkagyló|Lúdtalpkagyló|Szívkagyló|Borotvakagyló|Lapátkagyló|Trombitacsiga|Kürtcsiga|Koronacsiga',
      6: 'Tengeri angyal|Tengeri nyúl|Tengeri meztelencsiga|Csupasz kopoltyús csiga|Nudibranch|Argonauta|Tüskés kagyló|Pajzskagyló|Hídcsiga|Tornyos csiga',
      7: 'Bivalvia|Gastropoda|Cephalopoda|Chiton|Scaphopoda|Aplacophora|Monoplacophora|Teredo|Hajóférgecske|Szentpéter kagyló'
    },
    aliases: {
      'kagylo': 'Kagyló',
      'eti csiga': 'Éti csiga',
      'kalmar': 'Kalmár',
      'szolo csiga': 'Szőlőcsiga',
      'szepia': 'Szépia'
    }
  },
  {
    id: 'kr2_alt_ragcsalo',
    group: 'altalanos',
    topicTag: 'Rágcsálók',
    prompt: 'Rágcsálófaj',
    hint: 'Gondolj a kis- és nagyméretű rágcsálókra, mint egér, mókus, hód!',
    person: false,
    wikiHints: ['rágcsáló', 'egér', 'patkány', 'mókus', 'hód'],
    enWikiHints: ['rodent', 'mouse', 'squirrel', 'beaver'],
    tiers: {
      1: 'Egér|Patkány|Mókus|Hód|Hörcsög|Tengerimalac|Csincsilla|Mormota|Sül|Vízidisznó',
      2: 'Házi egér|Erdei egér|Mezei pocok|Vakondpatkány|Földikutya|Vándorpatkány|Házi patkány|Vörös mókus|Szürke mókus|Repülőmókus',
      3: 'Aranyhörcsög|Törpehörcsög|Szíriai hörcsög|Dzsungáriai hörcsög|Sztyeppei lemming|Lemming|Ürge|Európai ürge|Pézsmapocok|Nutria',
      4: 'Kanadai hód|Eurázsiai hód|Alpesi mormota|Amerikai mormota|Prérikutya|Degú|Mongol futóegér|Futóegér|Ugróegér|Jerboa',
      5: 'Pele|Nagy pele|Mogyorós pele|Kerti pele|Fáklyamókus|Csíkos mókus|Kárpáti mókus|Mókusmajom-pótló|Kúszósül|Fehérhátú sül',
      6: 'Mara|Paka|Aguti|Viszkacsa|Bambuszpatkány|Zsebpocok|Kengurupatkány|Hódpatkány|Vízicickány-pótló|Mezei egér',
      7: 'Capybara|Huti|Gundi|Anomalurus|Ctenodactylus|Spalax|Gopher|Bíborcsincsilla|Tundra pocok|Vörös hátú pocok'
    },
    aliases: {
      'eger': 'Egér',
      'patkany': 'Patkány',
      'mokus': 'Mókus',
      'hod': 'Hód',
      'horcsog': 'Hörcsög'
    }
  },
  {
    id: 'kr2_alt_ragadozomadar',
    group: 'altalanos',
    topicTag: 'Ragadozómadarak',
    prompt: 'Ragadozómadár vagy bagolyfaj',
    hint: 'Gondolj a sasokra, héjákra, sólymokra, keselyűkre és baglyokra!',
    person: false,
    wikiHints: ['ragadozómadár', 'sas', 'sólyom', 'bagoly', 'héja'],
    enWikiHints: ['bird of prey', 'raptor', 'owl'],
    tiers: {
      1: 'Sas|Sólyom|Bagoly|Héja|Karvaly|Ölyv|Keselyű|Kondor|Kerecsensólyom|Uhu',
      2: 'Rétisas|Szirti sas|Parlagi sas|Vándorsólyom|Vörös vércse|Egerészölyv|Gyöngybagoly|Erdei fülesbagoly|Macskabagoly|Kuvik',
      3: 'Barna kánya|Vörös kánya|Barna rétihéja|Hamvas rétihéja|Kékes rétihéja|Kígyászölyv|Halászsas|Békászó sas|Fakó keselyű|Barátkeselyű',
      4: 'Harpia|Fehérfejű rétisas|Fekete keselyű|Pápaszemes bagoly|Hóbagoly|Füleskuvik|Urálbagoly|Kacagóbagoly|Kék vércse|Fehérkarmú vércse',
      5: 'Kaba sólyom|Kis sólyom|Darázsölyv|Gatyás ölyv|Pusztai ölyv|Szirti bagoly|Törpekuvik|Gatyáskuvik|Rövidfülű bagoly|Tűzes bagoly',
      6: 'Királysas|Törpesas|Héjasas|Szavannasas|Kígyászkányák|Pulykakeselyű|Királykeselyű|Szakállas keselyű|Titkármadár|Kacagó sólyom',
      7: 'Bateleur|Caracara|Bazas|Goshawk|Osprey|Merlin|Kestrel|Peregrine|Vultur|Harpy'
    },
    aliases: {
      'solyom': 'Sólyom',
      'heja': 'Héja',
      'olyv': 'Ölyv',
      'keselyu': 'Keselyű',
      'retisas': 'Rétisas'
    }
  },
  {
    id: 'kr2_alt_unnep_kellek',
    group: 'altalanos',
    topicTag: 'Ünnepek',
    prompt: 'Ünnepi vagy karácsonyi kellék, dísz',
    hint: 'Gondolj a karácsonyfa-, húsvét- és szilveszteri díszekre!',
    person: false,
    wikiHints: ['karácsony', 'ünnep', 'dísz', 'fenyőfa', 'ajándék'],
    enWikiHints: ['holiday decoration', 'christmas'],
    tiers: {
      1: 'Karácsonyfa|Gömb|Fényfüzér|Csillagszóró|Adventi koszorú|Gyertya|Ajándék|Masni|Hóember|Girland',
      2: 'Szaloncukor|Csúcsdísz|Betlehem|Angyalka|Rénszarvas|Mikulás-sapka|Mikulás-csizma|Kandallódísz|Koszorú|Húsvéti tojás',
      3: 'Tojásfesték|Húsvéti nyúl|Bárányka|Konfetti|Szerpentin|Lufi|Tűzijáték|Pezsgő|Kalendárium|Adventi naptár',
      4: 'Fagyöngy|Magyal|Tobozdísz|Szalma dísz|Mézeskalács ház|Papírangyal|Csengő|Hógömb|Lampion|Üdvözlőlap',
      5: 'Csomagolópapír|Szalag|Névkártya|Bojtdísz|Fehér angyalhaj|Műhó|Csillag|Üstökös|Jászol|Szánkó dísz',
      6: 'Diótörő|Karácsonyi zokni|Ajtókoszorú|Asztali futó|Szalvéta|Gyertyatartó|Ünnepi terítő|Fenyőág|Mécsestartó|Fűzér',
      7: 'Krampusz-ág|Virgács|Búzaszem|Karácsonyi ostya|Kántálós csillag|Betlehemi csillag|Húsvéti sonka dísz|Locsolókölni|Busó álarc|Farsangi fánk dísz'
    },
    aliases: {
      'karacsonyfa': 'Karácsonyfa',
      'fenyfuzer': 'Fényfüzér',
      'csillagszoro': 'Csillagszóró',
      'ajandek': 'Ajándék',
      'hoember': 'Hóember'
    }
  },
  {
    id: 'kr2_alt_konyha_fuszernoveny',
    group: 'altalanos',
    topicTag: 'Fűszerek',
    prompt: 'Fűszer vagy konyhai ízesítő',
    hint: 'Gondolj a fűszertartóban lévő őrölt és szemes fűszerekre!',
    person: false,
    wikiHints: ['fűszer', 'ízesítő', 'bors', 'paprika', 'só', 'fahéj'],
    enWikiHints: ['spice', 'seasoning'],
    tiers: {
      1: 'Só|Bors|Fűszerpaprika|Fahéj|Vanília|Fokhagyma|Petrezselyem|Bazsalikom|Oregánó|Rozmaring',
      2: 'Kakukkfű|Majoránna|Kapor|Tárkony|Babérlevél|Szegfűszeg|Szerecsendió|Gyömbér|Kurkuma|Curry',
      3: 'Kömény|Római kömény|Koriander|Mustármag|Chili|Cayenne-bors|Sáfrány|Kardamom|Csillagánizs|Ánizs',
      4: 'Zellerlevél|Lestyán|Zsálya|Borsikafű|Menta|Borsmenta|Citromfű|Snidling|Metélőhagyma|Szegfűbors',
      5: 'Fehér bors|Zöld bors|Rózsabors|Szumák|Zaatar|Garam masala|Harissa|Ras el hanout|Ötfűszer-keverék|Fekete bors',
      6: 'Fűszerkömény|Édeskömény|Görögszéna|Kaporlevél|Borókabogyó|Tonkabab|Szurokfű|Körömvirág|Levendula|Wasabi',
      7: 'Szecsuáni bors|Hosszú bors|Galangal|Citromnád|Kaffir lime levél|Asafoetida|Fekete só|Tengeri só|Füstölt paprika|Sáfrányos szeklice'
    },
    aliases: {
      'so': 'Só',
      'fuszerpaprika': 'Fűszerpaprika',
      'fahej': 'Fahéj',
      'vanilia': 'Vanília',
      'oregano': 'Oregánó'
    }
  },
  {
    id: 'kr2_alt_izek_texturak',
    group: 'altalanos',
    topicTag: 'Ízek és állagok',
    prompt: 'Íz, állag vagy textúra',
    hint: 'Gondolj arra, hogyan írsz le egy ételt kóstolás közben!',
    person: false,
    wikiHints: ['íz', 'állag', 'textúra', 'édes', 'sós', 'ropogós'],
    enWikiHints: ['taste', 'texture'],
    tiers: {
      1: 'Édes|Sós|Savanyú|Keserű|Csípős|Ropogós|Puha|Kemény|Krémes|Lágy',
      2: 'Umami|Fanyar|Fűszeres|Szaftos|Száraz|Rágós|Porhanyós|Sima|Darabos|Sűrű',
      3: 'Híg|Vizes|Zsíros|Olajos|Szivacsos|Gumiszerű|Nyúlós|Ragadós|Omlós|Pelyhes',
      4: 'Kásás|Pürés|Habszerű|Levegős|Szemcsés|Durva|Finom|Rugalmas|Roppantós|Roppanós',
      5: 'Bársonyos|Selymes|Mély|Telt|Könnyű|Friss|Üde|Hűsítő|Kellemes|Kellemetlen',
      6: 'Állott|Dohos|Égésízű|Füstös|Karamellás|Virágos|Gyümölcsös|Fémes|Vajpuha|Szálas',
      7: 'Astringens|Összehúzó|Pezsgő|Csiklandós|Élesztős|Savanykás|Édeskés|Kesernyés|Kocsonyás|Zselés'
    },
    aliases: {
      'edes': 'Édes',
      'sos': 'Sós',
      'savanyu': 'Savanyú',
      'keseru': 'Keserű',
      'csipos': 'Csípős'
    }
  },
  {
    id: 'kr2_alt_illat_szag',
    group: 'altalanos',
    topicTag: 'Illatok/Szagok',
    prompt: 'Illat, szag vagy aromajegy',
    hint: 'Gondolj a parfümök, természet és mindennapi dolgok illataira!',
    person: false,
    wikiHints: ['illat', 'szag', 'aroma', 'parfüm', 'virágillat'],
    enWikiHints: ['scent', 'aroma', 'smell'],
    tiers: {
      1: 'Virágos|Gyümölcsös|Édes|Friss|Fűszeres|Fás|Citrusos|Vaníliás|Rózsaillat|Levendulaillat',
      2: 'Füstös|Dohos|Penészes|Állott|Savanyú|Büdös|Kellemes|Pézsmás|Bőrös|Fenyőillat',
      3: 'Esőszag|Fűszag|Frissen vágott fű|Tengeri szellő|Ózon|Kávéillat|Csokoládéillat|Fahéjillat|Mentolos|Eukaliptuszos',
      4: 'Púderes|Szappanos|Tiszta|Fémes|Kénes|Ammóniás|Ecetes|Alkoholszerű|Benzines|Égett',
      5: 'Balszamos|Gyantás|Ámbrás|Pacsulis|Szantálfás|Cédrusfás|Vetiveres|Bergamottos|Jázminos|Ylang-ylang',
      6: 'Karamellás|Mézes|Kókuszos|Mandulás|Narancsvirágos|Zöldteás|Herbális|Mohás|Földes|Sárgaréz-szagú',
      7: 'Petrichor|Gourmand|Chypre|Fougère|Aldehides|Akvatikus|Animális|Sós-tengeri|Oud|Tömjénes'
    },
    aliases: {
      'viragos': 'Virágos',
      'gyumolcsos': 'Gyümölcsös',
      'edes': 'Édes',
      'fustös': 'Füstös',
      'fustos': 'Füstös'
    }
  },
  {
    id: 'kr2_alt_kave_tea_tipus',
    group: 'altalanos',
    topicTag: 'Kávé és Tea',
    prompt: 'Kávé-, tea- vagy forróital-típus',
    hint: 'Gondolj a kávéházak és teázók itallapjára!',
    person: false,
    wikiHints: ['kávé', 'tea', 'eszpresszó', 'cappuccino', 'forró csoki'],
    enWikiHints: ['coffee', 'tea', 'hot drink'],
    tiers: {
      1: 'Eszpresszó|Cappuccino|Latte|Americano|Fekete tea|Zöld tea|Forró csokoládé|Kakaó|Gyümölcstea|Kamillatea',
      2: 'Tejeskávé|Melange|Latte macchiato|Ristretto|Lungo|Fehér tea|Fekete kávé|Jegeskávé|Jegestea|Csipkebogyótea',
      3: 'Flat white|Cortado|Mocha|Ír kávé|Török kávé|Matcha|Oolong tea|Rooibos|Mentatea|Hársfatea',
      4: 'Earl Grey|Angol reggeli tea|Chai latte|Puncstea|Forralt bor|Puncs|Grog|Mate|Darjeeling|Assam',
      5: 'Affogato|Doppio|Frappé|Cold brew|Macchiato|Hosszú kávé|Koffeinmentes kávé|Koffeinmentes tea|Citromfűtea|Borsmentatea',
      6: 'Pu-erh|Sencha|Genmaicha|Jasmine tea|Lapsang souchong|Karkadé|Hibiszkusztea|Zöldbabkávé|Cikóriakávé|Aranytej',
      7: 'Chemex|V60|AeroPress|Moka pot|Turmixkávé|Dalgona kávé|Bulletproof kávé|Hojicha|Gyokuro|Kombucha'
    },
    aliases: {
      'eszpresszo': 'Eszpresszó',
      'forro csokolade': 'Forró csokoládé',
      'tejeskave': 'Tejeskávé',
      'zold tea': 'Zöld tea',
      'ir kave': 'Ír kávé'
    }
  },
  {
    id: 'kr2_alt_auto_alkatresz',
    group: 'altalanos',
    topicTag: 'Autóalkatrészek',
    prompt: 'Autóalkatrész vagy járműfelszerelés',
    hint: 'Gondolj arra, mi van egy autó motorterében, belsejében vagy kívül!',
    person: false,
    wikiHints: ['autóalkatrész', 'autó', 'motor', 'fék', 'kerék'],
    enWikiHints: ['car part', 'automotive'],
    tiers: {
      1: 'Kerék|Gumiabroncs|Kormány|Fék|Motor|Akkumulátor|Kipufogó|Szélvédő|Ablaktörlő|Fényszóró',
      2: 'Visszapillantó tükör|Biztonsági öv|Légzsák|Kuplung|Sebességváltó|Gázpedál|Fékpedál|Ülés|Műszerfal|Rendszámtábla',
      3: 'Motorháztető|Csomagtartó|Lökhárító|Sárvédő|Ajtókilincs|Gyújtógyertya|Légszűrő|Olajszűrő|Hűtő|Generátor',
      4: 'Indítómotor|Vezérműszíj|Ékszíj|Féktárcsa|Fékbetét|Lengéscsillapító|Rugó|Felfüggesztés|Kormánymű|Duda',
      5: 'Katalizátor|Turbófeltöltő|Intercooler|Injektor|Üzemanyag-szivattyú|Vízhűtő|Termosztát|Kardántengely|Differenciálmű|Féltengely',
      6: 'Lambdaszonda|Légtömegmérő|Főtengely|Vezérműtengely|Dugattyú|Hengerfej|Szelep|Szíjtárcsa|Váltógomb|Kézifékkar',
      7: 'Brembo féknyereg|Kettőstömegű lendkerék|EGR-szelep|Részecskeszűrő|DPF|Vízpumpa|Olajpumpa|Különleges gyűrű|Toronycsapágy|Kormányoszlop'
    },
    aliases: {
      'kerek': 'Kerék',
      'kormany': 'Kormány',
      'fek': 'Fék',
      'szelvedo': 'Szélvédő',
      'fenyszoro': 'Fényszóró'
    }
  },
  {
    id: 'kr2_alt_kerekpar_resz',
    group: 'altalanos',
    topicTag: 'Kerékpár',
    prompt: 'Kerékpár-alkatrész vagy bringás felszerelés',
    hint: 'Gondolj a bicikli részeire és a kerékpáros kiegészítőkre!',
    person: false,
    wikiHints: ['kerékpár', 'bicikli', 'alkatrész', 'nyereg', 'kormány'],
    enWikiHints: ['bicycle part', 'cycling gear'],
    tiers: {
      1: 'Kormány|Nyereg|Pedál|Lánc|Kerék|Fék|Csengő|Lámpa|Gumiabroncs|Belső gumi',
      2: 'Küllő|Felni|Váz|Villa|Váltó|Fékkar|Markolat|Csomagtartó|Sárvédő|Kitámasztó',
      3: 'Bukósisak|Lakat|Pumpa|Kulacstartó|Kulacs|Kesztyű|Prizma|Hajtókar|Lánckerék|Fogaskoszorú',
      4: 'Tárcsafék|Fékbetét|Váltókar|Bovden|Kormánycsapágy|Nyeregcső|Nyeregcsőbilincs|Agy|Gyorszár|Fényvisszaverő mellény',
      5: 'Kilométeróra|GPS-komputer|Oldaltáska|Kormánytáska|Nyeregtáska|Gumileszedő|Folt|Defektjavító|Imbuszkulcs|Szerszámkészlet',
      6: 'Pedálszíj|Patentpedál|Stopli|Kormányszár|Stucni|Kosár|Gyerekülés|Teleszkóp|Rugóstag|Láncvédő',
      7: 'Lánckerekű agy|Hátsó váltó|Első váltó|Felsőcső|Alsócső|Támvilla|Láncvilla|Középcsapágy|Hajtáslánc|Küllőanya'
    },
    aliases: {
      'kormany': 'Kormány',
      'pedal': 'Pedál',
      'lanc': 'Lánc',
      'csengo': 'Csengő',
      'bukosisak': 'Bukósisak'
    }
  },
  {
    id: 'kr2_alt_takaritas_kellek',
    group: 'altalanos',
    topicTag: 'Takarítás',
    prompt: 'Takarítóeszköz vagy tisztítószer',
    hint: 'Gondolj arra, amit a lakás kitakarításához használsz!',
    person: false,
    wikiHints: ['takarítás', 'tisztítószer', 'porszívó', 'seprű', 'felmosó'],
    enWikiHints: ['cleaning supplies', 'housekeeping'],
    tiers: {
      1: 'Seprű|Lapát|Felmosó|Vödör|Porszívó|Szivacs|Törlőrongy|Ablaktisztító|Mosogatószer|WC-kefe',
      2: 'Porkefék|Partvis|Mikroszálas kendő|Gumikesztyű|Súrolószer|Vízkőoldó|Hypo|Fertőtlenítő|Konyharuha|Szemeteszsák',
      3: 'Kuka|Gőztisztító|Robotporszívó|Ablaklehúzó|Bútorápoló|Fapadló-tisztító|Szőnyegtisztító|Súrolókefe|Drótszivacs|Papírtörlő',
      4: 'Mosószóda|Szódabikarbóna|Ecet|Citromsav|Zsíroldó|Lefolyótisztító|Légfrissítő|Illatosító|Porzsák|Szöszhenger',
      5: 'Ablakmosó folyadék|Fényesítő|Kézimosó|Súrolópárna|Mop|Lapos felmosó|Vödörfacsaró|Teleszkópos nyél|Kefe|Kézi porszívó',
      6: 'Viasz|Padlóviasz|Bőrápoló|Ezüsttisztító|Fémtisztító|Tűzhelytisztító|Sütőtisztító|Klór|Oxigénes fehérítő|Textilfrissítő',
      7: 'Ablaktörlő robot|Magasnyomású mosó|Nedves-száraz porszívó|Hőszabályzós gőzölő|Kárpittisztító gép|Súrológép|Polírozógép|Szagsemlegesítő|Biológiai enzimtisztító|Ipari porszívó'
    },
    aliases: {
      'sepru': 'Seprű',
      'felmoso': 'Felmosó',
      'porszivo': 'Porszívó',
      'ablaktisztito': 'Ablaktisztító',
      'vizkooldo': 'Vízkőoldó'
    }
  }
);
