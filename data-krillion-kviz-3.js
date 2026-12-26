window.MEDDIG_CATEGORIES = window.MEDDIG_CATEGORIES || [];
window.MEDDIG_CATEGORIES.push(
  {
    id: 'kr3_kviz_gorog_mitologia',
    group: 'kviz',
    topicTag: 'Mitológia',
    prompt: 'Görög mitológiai isten, hős vagy helyszín',
    hint: 'Pl. Zeusz, Poszeidón, Olümposz, Akhilleusz',
    person: false,
    wikiHints: ['görög mitológia', 'görög istenek', 'görög hősök', 'Olümposz'],
    enWikiHints: ['Greek mythology', 'Twelve Olympians', 'Greek heroes'],
    tiers: {
      1: 'Zeusz|Poszeidón|Hádész|Athéné|Apollón|Héra|Aphrodité|Árész|Hermész|Héphaisztosz',
      2: 'Artemisz|Dionüszosz|Démétér|Hesztiá|Olümposz|Akhilleusz|Odüsszeusz|Héraklész|Perszeusz|Thészeusz',
      3: 'Prométheusz|Pandóra|Medúsza|Minótaurosz|Pegazus|Kerberosz|Orpheusz|Ikarosz|Mídász|Trója',
      4: 'Hektór|Parisz|Helené|Agamemnón|Meneláosz|Pénelopé|Kirké|Kalüpszó|Kasszandra|Sztüx',
      5: 'Alvilág|Elízium|Tartarosz|Delphoi|Mükéné|Knósszosz|Kréta|Ithaka|Szkülla|Kharübdisz',
      6: 'Kentaur|Szirén|Küklopsz|Hidra|Kiméra|Főnix|Múzsák|Párkák|Gráciák|Fúriák',
      7: 'Kronosz|Rheia|Uránosz|Gaia|Nüx|Erebosz|Thanatosz|Hüpnosz|Morpheusz|Erisz'
    }
  },
  {
    id: 'kr3_kviz_romai_mitologia',
    group: 'kviz',
    topicTag: 'Mitológia',
    prompt: 'Római mitológiai isten vagy mondai alak',
    hint: 'Pl. Jupiter, Mars, Venus, Romulus',
    person: false,
    wikiHints: ['római mitológia', 'római istenek', 'Romulus és Remus', 'Aeneas'],
    enWikiHints: ['Roman mythology', 'List of Roman deities'],
    tiers: {
      1: 'Jupiter|Juno|Mars|Venus|Neptunus|Pluto|Minerva|Apollo|Diana|Mercurius',
      2: 'Vulcanus|Vesta|Ceres|Bacchus|Cupido|Saturnus|Janus|Romulus|Remus|Aeneas',
      3: 'Amor|Fortuna|Justitia|Victoria|Pax|Concordia|Flora|Faunus|Silvanus|Proserpina',
      4: 'Hercules|Ulysses|Juturna|Quirinus|Bellona|Sol|Luna|Tellus|Orcus|Dis Pater',
      5: 'Fides|Pietas|Honos|Virtus|Libertas|Salus|Spes|Clementia|Aequitas|Pudicitia',
      6: 'Numa Pompilius|Lavinia|Turnus|Evander|Anchises|Ascanius|Dido|Sibylla|Vesta-szüzek|Lárok',
      7: 'Penátok|Lemurok|Manok|Terminus|Robigo|Consus|Ops|Pales|Feronia|Egeria'
    }
  },
  {
    id: 'kr3_kviz_eszaki_mitologia',
    group: 'kviz',
    topicTag: 'Mitológia',
    prompt: 'Északi (skandináv) mitológiai isten, lény vagy helyszín',
    hint: 'Pl. Odin, Thor, Loki, Asgard, Valhala',
    person: false,
    wikiHints: ['északi mitológia', 'skandináv mitológia', 'ásza istenek', 'Ragnarök'],
    enWikiHints: ['Norse mythology', 'Aesir', 'Nine Worlds'],
    tiers: {
      1: 'Odin|Thor|Loki|Freya|Freyr|Frigg|Baldur|Asgard|Valhala|Midgard',
      2: 'Heimdall|Tyr|Hel|Ragnarök|Yggdrasil|Mjölnir|Valkűr|Bifrost|Jötunheim|Niflheim',
      3: 'Fenrir|Jörmungandr|Sleipnir|Hugin|Munin|Mimir|Idunn|Bragi|Skadi|Njord',
      4: 'Surtur|Ymir|Muspelheim|Alfheim|Svartalfheim|Vanaheim|Helheim|Nidavellir|Einherjar|Fafnir',
      5: 'Sif|Ullr|Vidar|Vali|Forseti|Hod|Nanna|Sigyn|Angrboda|Garm',
      6: 'Ratatoskr|Nidhogg|Hræsvelgr|Skoll|Hati|Geri|Freki|Gullinbursti|Tanngrisnir|Tanngnjóstr',
      7: 'Gungnir|Draupnir|Gjallarhorn|Gleipnir|Naglfar|Folkwang|Bilskirnir|Gladsheim|Hlidskjalf|Urd-kút'
    }
  },
  {
    id: 'kr3_kviz_egyiptomi_mitologia',
    group: 'kviz',
    topicTag: 'Mitológia',
    prompt: 'Ókori egyiptomi isten, fáraó vagy fogalom',
    hint: 'Pl. Ré, Ozirisz, Anubisz, Tutanhamon',
    person: false,
    wikiHints: ['egyiptomi mitológia', 'ókori egyiptomi istenek', 'fáraó', 'halottak könyve'],
    enWikiHints: ['Ancient Egyptian deities', 'Pharaoh', 'Egyptian mythology'],
    tiers: {
      1: 'Ré|Ozirisz|Ízisz|Hórusz|Anubisz|Széth|Tutanhamon|Kleopátra|II. Ramszesz|Hatszepszut',
      2: 'Ámon|Thot|Hathor|Basztet|Szobek|Ptah|Múmia|Piramis|Szfinx|Fáraó',
      3: 'Aton|Ehnaton|Nofertiti|Kheopsz|Khefrén|Münkerinosz|Dzsószer|Imhotep|Maat|Apophisz',
      4: 'Szahmet|Mut|Honszu|Geb|Nut|Su|Tefnut|Nephtüsz|Knum|Min',
      5: 'Ankh|Skarabeusz|Kánópusz edény|Duat|Halottak könyve|Bárka|Obeliszk|Kártus|Hieroglifa|Papirusz',
      6: 'Heprí|Hnum|Atum|Montu|Neith|Selket|Taweret|Besz|Hapi|Wadzsit',
      7: 'Ammit|Uraeus|Dzsed|Ba|Ka|Akh|Szet-nefer|Karnak|Luxor|Abu Szimbel'
    }
  },
  {
    id: 'kr3_kviz_okori_gorog_varos',
    group: 'kviz',
    topicTag: 'Történelem',
    prompt: 'Ókori görög városállam vagy történelmi helyszín',
    hint: 'Pl. Athén, Spárta, Delphoi, Trója, Théba',
    person: false,
    wikiHints: ['ókori Görögország', 'polisz', 'görög városállamok', 'Delphoi'],
    enWikiHints: ['Ancient Greece', 'Polis', 'Greek city-states'],
    tiers: {
      1: 'Athén|Spárta|Delphoi|Trója|Théba|Korinthosz|Olümpia|Mükéné|Knósszosz|Milétosz',
      2: 'Epheszosz|Rodosz|Szürakuszai|Argosz|Megara|Marathón|Thermopülai|Szalamisz|Akropolisz|Agóra',
      3: 'Parthenón|Epidaurosz|Pergamon|Halikarnasszosz|Szamosz|Delosz|Kréta|Leszbosz|Makedónia|Pella',
      4: 'Thesszaloniki|Chalkisz|Eretria|Phókaia|Kolophón|Szmürna|Abdera|Sztagira|Naxosz|Párosz',
      5: 'Plateia|Leuktra|Khairóneia|Mantineia|Amphipolisz|Potidaia|Olinthosz|Larissza|Pülosz|Messzéné',
      6: 'Sziküón|Phleiusz|Tégea|Elisz|Naupaktosz|Korküra|Aigina|Boiótia|Attika|Peloponnészosz',
      7: 'Lakedaimón|Dódóna|Eleuszisz|Braurón|Szúnion|Laurion|Pireusz|Phaleron|Aulusz|Tirynsz'
    }
  },
  {
    id: 'kr3_kviz_romai_birodalom_elem',
    group: 'kviz',
    topicTag: 'Történelem',
    prompt: 'A Római Birodalomhoz kapcsolódó személy, tisztség vagy fogalom',
    hint: 'Pl. Szenátus, gladiátor, légió, Julius Caesar',
    person: false,
    wikiHints: ['Római Birodalom', 'római tisztségek', 'római légió', 'római jog'],
    enWikiHints: ['Roman Empire', 'Roman Republic', 'Roman legion'],
    tiers: {
      1: 'Szenátus|Gladiátor|Légió|Julius Caesar|Augustus|Nero|Colosseum|Császár|Konzul|Tóga',
      2: 'Patrícius|Plebejus|Tribunus|Centurio|Diktátor|Forum Romanum|Aquaeductus|Amfiteátrum|Pantheon|Triumvirátus',
      3: 'Praetor|Censor|Quaestor|Aedilis|Pontifex Maximus|Prokonzul|Legatus|Legatus Legionis|Pretoriánus|Vesta-szüzek',
      4: 'Szenátor|Lovagrend|Rabszolga|Libertas|Imperium|Pax Romana|SPQR|Curia|Rostra|Baths',
      5: 'Traianus|Hadrianus|Marcus Aurelius|Constantinus|Diocletianus|Caligula|Claudius|Tiberius|Vespasianus|Titus',
      6: 'Scipio Africanus|Hannibál|Cicero|Pompeius|Crassus|Marcus Antonius|Brutus|Cassius|Catilina|Sulla',
      7: 'Marius|Gracchus|Cato|Sallustius|Tacitus|Livius|Vergilius|Horatius|Ovidius|Seneca'
    }
  },
  {
    id: 'kr3_kviz_kozepkori_fogalom',
    group: 'kviz',
    topicTag: 'Történelem',
    prompt: 'Középkori történelmi fogalom, tisztség vagy építmény',
    hint: 'Pl. Lovag, hűbérúr, céh, várárok, keresztes háború',
    person: false,
    wikiHints: ['középkor', 'feudalizmus', 'lovagkor', 'keresztes háborúk'],
    enWikiHints: ['Middle Ages', 'Feudalism', 'Medieval architecture'],
    tiers: {
      1: 'Lovag|Hűbérúr|Céh|Várárok|Keresztes háború|Vár|Jobbágy|Pápa|Apát|Inkvizíció',
      2: 'Feudalizmus|Hűbéres|Hűbérbirtok|Donjon|Bástya|Felvonóhíd|Torony|Katedrális|Kolostor|Páncél',
      3: 'Címer|Pajzs|Dárdaharc|Lovagi torna|Squire|Báró|Gróf|Herceg|Őrgróf|Városfal',
      4: 'Piactér|Városháza|Céhmester|Inas|Legény|Mesterremek|Tized|Robot|Kilenced|Pallósjog',
      5: 'Aranybulla|Hanza|Teuton lovagrend|Templomosok|Johanniták|Bencések|Ferencesek|Domonkosok|Karmeliták|Ciszterciek',
      6: 'Skolasztika|Kódex|Illuminátor|Szkriptórium|Minnesänger|Trubadúr|Sámán|Boszorkányüldözés|Pestises|Pestisdoktor',
      7: 'Allódium|Benefícium|Kommendáció|Invesztitúra|Bannum|Városjog|Királyi vármegye|Várjobbágy|Várnép|Szabad királyi város'
    }
  },
  {
    id: 'kr3_kviz_reneszansz_szemely',
    group: 'kviz',
    topicTag: 'Művészet',
    prompt: 'A reneszánsz kor híres alakja vagy művészeti alkotása',
    hint: 'Pl. Leonardo da Vinci, Michelangelo, Botticelli',
    person: true,
    wikiHints: ['reneszánsz', 'reneszánsz művészet', 'Leonardo da Vinci', 'Michelangelo', 'reneszánsz zeneszerző'],
    enWikiHints: ['Renaissance', 'Renaissance art', 'High Renaissance', 'Renaissance composer'],
    tiers: {
      1: 'Leonardo da Vinci|Michelangelo|Botticelli|Raffaello|Donatello|Tiziano|Mona Lisa|Utolsó vacsora|Dávid-szobor|Sixtus-kápolna',
      2: 'Vénusz születése|Brunelleschi|Masaccio|Giotto|Dürer|Jan van Eyck|Bosch|Bruegel|El Greco|Tintoretto',
      3: 'Veronese|Giorgione|Bellini|Mantegna|Piero della Francesca|Fra Angelico|Ghiberti|Cellini|Bramante|Palladio',
      4: 'Vasari|Machiavelli|Petrarca|Boccaccio|Dante|Erasmus|Morus Tamás|Shakespeare|Cervantes|Rabelais',
      5: 'Montaigne|Ariosto|Tasso|Gutenberg|Kopernikusz|Galileo Galilei|Kepler|Vesalius|Paracelsus|Bruno|Palestrina|Monteverdi',
      6: 'Pietà|Athéni iskola|Tavasz|Ádám teremtése|Utolsó ítélet|Vitruvius-tanulmány|Gattamelata|Condottiero|Arnolfini házaspár|Földi gyönyörök kertje',
      7: 'Sandro Botticelli|Filippo Brunelleschi|Leon Battista Alberti|Sofonisba Anguissola|Artemisia Gentileschi|Holbein|Cranach|Altdorfer|Grünewald|Titian|Orlando di Lasso|Josquin des Prez'
    }
  },
  {
    id: 'kr3_kviz_nagy_foldrajzi_felfedezes',
    group: 'kviz',
    topicTag: 'Történelem',
    prompt: 'A nagy földrajzi felfedezésekhez kapcsolódó utazó vagy hely',
    hint: 'Pl. Kolumbusz, Magellán, Vasco da Gama',
    person: true,
    wikiHints: ['nagy földrajzi felfedezések', 'felfedezők', 'Kolumbusz Kristóf', 'Magellán'],
    enWikiHints: ['Age of Discovery', 'Explorers', 'Circumnavigation'],
    tiers: {
      1: 'Kolumbusz Kristóf|Magellán|Vasco da Gama|Amerigo Vespucci|Bartolomeu Dias|James Cook|Hernán Cortés|Francisco Pizarro|Marco Polo|Francis Drake',
      2: 'Jóreménység foka|Újvilág|India|Amerika|Fűszer-szigetek|Magellán-szoros|Csendes-óceán|Atlanti-óceán|Kuba|Hispaniola',
      3: 'Cabot|Cartier|Champlain|Hudson|Tasman|Bering|Cabral|Balboa|Ponce de León|De Soto',
      4: 'Coronado|Orellana|Frobisher|Raleigh|Baffin|Davis|Mendana|Quiros|Bougainville|La Pérouse',
      5: 'Tordesillasi szerződés|Karavella|Asztrolábium|Iránytű|Sextáns|Portolán|Konkvisztádor|Fűszerkereskedelem|Selyemút|El Dorado',
      6: 'Tenochtitlán|Inka Birodalom|Azték Birodalom|Cuzco|Machu Picchu|Goa|Malakka|Makaó|Zöld-foki-szigetek|Azori-szigetek',
      7: 'Tengerész Henrik|Zaragoza szerződés|Vasco Núñez de Balboa|Alfonso de Albuquerque|Lope de Aguirre|Cabeza de Vaca|Giovanni da Verrazzano|Jacques Cartier|Willem Barentsz|Abel Tasman'
    }
  },
  {
    id: 'kr3_kviz_vilaghaboru_fogalom',
    group: 'kviz',
    topicTag: 'Történelem',
    prompt: 'Az első vagy második világháború eseménye, helyszíne vagy fogalma',
    hint: 'Pl. Normandia, Sztálingrád, lövészárok, D-nap',
    person: false,
    wikiHints: ['első világháború', 'második világháború', 'világháborús csaták', 'D-nap'],
    enWikiHints: ['World War I', 'World War II', 'Battles of World War II'],
    tiers: {
      1: 'Normandia|Sztálingrád|Lövészárok|D-nap|Pearl Harbor|Hirosima|Nagaszaki|Auschwitz|Verdun|Somme',
      2: 'Midway|Kurszk|El-Alamein|Dunkerque|Ardennek|Berlin|Leningrád|Varsó|Iwo Jima|Okinawa',
      3: 'Gallipoli|Ypres|Isonzó|Caporetto|Tannenberg|Jütland|Marne|Doerdó|Breszt-Litovszk|Szarajevó',
      4: 'Blitzkrieg|Maginot-vonal|Atlanti fal|Központi hatalmak|Antant|Tengelyhatalmak|Szövetségesek|Partizán|Ghetto|Holokauszt',
      5: 'Enigma|Radar|V2-rakéta|T-34|Tigris tank|Spitfire|Messerschmitt|Mustang|Kamikaze|U-boot',
      6: 'Molotov-Ribbentrop paktum|Müncheni egyezmény|Jalta|Potsdam|Teherán|Nürnbergi per|Trianon|Versailles|Saint-Germain|Sèvres',
      7: 'Operáció Barbarossa|Operáció Market Garden|Operáció Overlord|Operáció Bagration|Dieppe|Monte Cassino|Tobruk|Guadalcanal|Leyte|Bataan'
    }
  },
  {
    id: 'kr3_kviz_hideghaboru_elem',
    group: 'kviz',
    topicTag: 'Történelem',
    prompt: 'A hidegháború eseménye, személye vagy jelképe',
    hint: 'Pl. Berlini fal, kubai rakétaválság, űrverseny',
    person: false,
    wikiHints: ['hidegháború', 'berlini fal', 'kubai rakétaválság', 'űrverseny'],
    enWikiHints: ['Cold War', 'Berlin Wall', 'Space Race'],
    tiers: {
      1: 'Berlini fal|Kubai rakétaválság|Űrverseny|Vasfüggöny|NATO|Varsói Szerződés|Szputnyik|Apollo 11|Gorbacsov|Reagan',
      2: 'Kennedy|Hruscsov|Sztálin|Churchill|Brezsnyev|Castro|Mao Ce-tung|Koreai háború|Vietnámi háború|Afganisztán',
      3: 'Marshall-terv|Truman-doktrína|Berlini légihíd|Prágai tavasz|1956-os forradalom|Szolidaritás|Glasznoszty|Peresztrojka|SALT|START',
      4: 'KGB|CIA|Stasi|Checkpoint Charlie|Fekete-erdő|Csernobil|Csillagháborús terv|U-2 incidens|Disznó-öböl|Domino-elmélet',
      5: 'McCarthyizmus|Kémjátszma|Atomfegyverkezés|Hidrogénbomba|ICBMs|Szovjetunió|NDK|NSZK|Kétpólusú világ|Enyhülés',
      6: 'Helsinki záróokmány|Camp David|Ostpolitik|Willy Brandt|Helmut Kohl|Margaret Thatcher|Richard Nixon|Lyndon Johnson|Jimmy Carter|Andropov',
      7: 'Csernyenko|Détente|Brezsnyev-doktrína|Máltai csúcs|Reykjavíki csúcs|INF-szerződés|Koreai demilitarizált övezet|Ho Si Minh|Vörös khmerek|Szolidaritás mozgalom'
    }
  },
  {
    id: 'kr3_kviz_vilag_tortenelem_dokumentum',
    group: 'kviz',
    topicTag: 'Történelem',
    prompt: 'Híres történelmi dokumentum, kiáltvány vagy szerződés',
    hint: 'Pl. Magna Charta, Függetlenségi Nyilatkozat',
    person: false,
    wikiHints: ['történelmi dokumentum', 'nemzetközi szerződés', 'alkotmány', 'kiáltvány'],
    enWikiHints: ['Historical documents', 'List of treaties'],
    tiers: {
      1: 'Magna Charta|Függetlenségi Nyilatkozat|Aranybulla|Trianoni békeszerződés|Versailles-i békeszerződés|Emberi és Polgári Jogok Nyilatkozata|Emberi Jogok Egyetemes Nyilatkozata|Kommunista Kiáltvány|USA Alkotmány|Genfi egyezmény',
      2: 'Vesztfáliai béke|Utrechti béke|Bécsi kongresszus|Párizsi békeszerződés|Március 15-i 12 pont|Kiegyezés|Tordesillasi szerződés|Római szerződés|Maastrichti szerződés|Schengeni egyezmény',
      3: 'Hammurapi törvénykönyve|Tizenkét táblás törvények|Corpus Juris Civilis|Nantes-i ediktum|Augsburgi vallásbéke|Wormsi konkordátum|Brest-litovszki béke|Müncheni egyezmény|Molotov-Ribbentrop paktum|Jaltai megállapodás',
      4: 'Potsdami megállapodás|Helsinki záróokmány|Kiotói jegyzőkönyv|Párizsi klímaegyezmény|ENSZ Alapokmány|Észak-atlanti szerződés|Varsói Szerződés|Lisszaboni szerződés|Nizzai szerződés|Amszterdami szerződés',
      5: 'Bill of Rights|Habeas Corpus|Gettysburgi beszéd|Emancipációs nyilatkozat|Balfour-nyilatkozat|Szovjet alkotmány|Szathmári béke|Karlócai béke|Vasvári béke|Pozsony béke',
      6: 'Kassa kiváltságlevél|Tripartitum|Pragmatica Sanctio|Áprilisi törvények|Októberi diploma|Februári pátens|Döntés|Fiume corpus separatum|Buda-pesti egyezmény|Rákosi-féle törvény',
      7: 'Tizennégy pont|Atlanti Charta|San Franciscó-i szerződés|Daytoni béke|Oslói megállapodás|Good Friday Agreement|Start-szerződés|Salt-szerződés|INF-szerződés|NPT-szerződés'
    }
  },
  {
    id: 'kr3_kviz_europai_uralkodo',
    group: 'kviz',
    topicTag: 'Történelem',
    prompt: 'Híres európai király, királynő vagy császár',
    hint: 'Pl. I. Erzsébet, XIV. Lajos, Napóleon, Nagy Péter',
    person: true,
    wikiHints: ['európai uralkodók', 'királyok', 'császárok', 'királynők'],
    enWikiHints: ['European monarchs', 'List of monarchs'],
    tiers: {
      1: 'I. Erzsébet|XIV. Lajos|Napóleon|Nagy Péter|Viktória királynő|Mária Terézia|Nagy Katalin|VIII. Henrik|Nagy Károly|II. Erzsébet',
      2: 'Mátyás király|Szent István|Nagy Lajos|Könyves Kálmán|Ferenc József|Erzsébet királyné|XVI. Lajos|Marie Antoinette|Nagy Frigyes|V. Károly',
      3: 'II. Fülöp|I. Ferenc|IV. Henrik|XIII. Lajos|XV. Lajos|I. Sándor|II. Miklós|Rettegett Iván|I. Károly|II. Károly',
      4: 'I. Vilmos|II. Vilmos|I. György|III. György|VII. Edward|VIII. Edward|VI. György|III. Richárd|Oroszlánszívű Richárd|Földnélküli János',
      5: 'II. Frigyes|I. Miklós|II. Sándor|III. Sándor|I. Pál|III. Károly|I. Lipót|II. József|I. Ferdinánd|II. Rudolf',
      6: 'IV. Béla|Szent László|I. András|I. Géza|II. András|III. Béla|Károly Róbert|Zsigmond|Hunyadi János|II. Lajos',
      7: 'Szulejmán|I. Károly spanyol király|XII. Károly|Gusztáv Adolf|Krisztina svéd királynő|IV. Keresztély|II. Fülöp Ágost|IX. Lajos|I. Ottó|Barbarossa Frigyes'
    }
  },
  {
    id: 'kr3_kviz_politikai_rendszer',
    group: 'kviz',
    topicTag: 'Társadalom',
    prompt: 'Államforma, politikai irányzat vagy kormányzati fogalom',
    hint: 'Pl. Demokrácia, köztársaság, parlament, alkotmány',
    person: false,
    wikiHints: ['államforma', 'politikai rendszer', 'politikai ideológia', 'kormányzás'],
    enWikiHints: ['Forms of government', 'Political ideologies'],
    tiers: {
      1: 'Demokrácia|Köztársaság|Monarchia|Parlament|Alkotmány|Diktatúra|Szocializmus|Kapitalizmus|Liberalizmus|Konzervativizmus',
      2: 'Kormány|Ellenzék|Választás|Népszavazás|Párt|Miniszterelnök|Köztársasági elnök|Képviselő|Törvény|Közhatalom',
      3: 'Köztársasági|Parlamentáris|Elnöki rendszer|Alkotmányos monarchia|Abszolút monarchia|Totalitarizmus|Föderáció|Konföderáció|Központosított állam|Anarchia',
      4: 'Kommunizmus|Fasizmus|Nácizmus|Nacionalizmus|Szociáldemokrácia|Zöld politika|Libertarianizmus|Populizmus|Progresszivizmus|Feminizmus',
      5: 'Hatalmi ágak szétválasztása|Végrehajtó hatalom|Törvényhozó hatalom|Bírói hatalom|Fékek és ellensúlyok|Jogállam|Vétójog|Koalíció|Frakció|Képviselőcsoport',
      6: 'Képviseleti demokrácia|Közvetlen demokrácia|Oligarchia|Teokrácia|Meritokrácia|Technokrácia|Kleptokrácia|Plutokrácia|Autokrácia|Junta',
      7: 'Szubszidiaritás|Kettős hatalom|Közjogi méltóság|Alkotmánybíróság|Ombudsman|Számvevőszék|Közigazgatás|Önkormányzat|Lobby|Bürokrácia'
    }
  },
  {
    id: 'kr3_kviz_nemzetkozi_konfliktus',
    group: 'kviz',
    topicTag: 'Történelem',
    prompt: 'Híres történelmi háború vagy békekötés',
    hint: 'Pl. Százéves háború, vesztfáliai béke, polgárháború',
    person: false,
    wikiHints: ['történelmi háború', 'békekötés', 'fegyveres konfliktus', 'csata'],
    enWikiHints: ['List of wars', 'List of treaties'],
    tiers: {
      1: 'Százéves háború|Vesztfáliai béke|Amerikai polgárháború|Harmincéves háború|Rózsák háborúja|Első világháború|Második világháború|Hidegháború|Koreai háború|Vietnámi háború',
      2: 'Napóleoni háborúk|Spanyol örökösödési háború|Osztrák örökösödési háború|Hétéves háború|Krími háború|Búr háború|Spanyol polgárháború|Orosz polgárháború|Öbölháború|Jugoszláv háborúk',
      3: 'Trójai háború|Peloponnészoszi háború|Görög-perzsa háborúk|Pun háborúk|Huszita háborúk|Tizenöt éves háború|Rákóczi-szabadságharc|1848-as szabadságharc|Porosz-francia háború|Orosz-japán háború',
      4: 'Trianoni béke|Versailles-i béke|Párizsi béke|Bécsi kongresszus|Utrechti béke|Karlócai béke|Szathmári béke|Pozsonyi béke|Tilsiti béke|Breszt-litovszki béke',
      5: 'Keresztes háborúk|Hugenotta háborúk|Angol polgárháború|Amerikai függetlenségi háború|Mexikói-amerikai háború|Spanyol-amerikai háború|Kínai polgárháború|Falklandi háború|Iraki háború|Afganisztáni háború',
      6: 'Északi háború|Lengyel örökösödési háború|Bajor örökösödési háború|Szkíták elleni háború|Galli háború|Zsidó háború|Dák háborúk|Balkán-háborúk|Kínai-japán háború|Olasz-török háború',
      7: 'Vasvári béke|Zsitvatoroki béke|Kainardzsai béke|San Stefanó-i béke|Berlini kongresszus|Bukaresti béke|Neuillyi béke|Saint-Germain-i béke|Sèvres-i béke|Lausanne-i béke'
    }
  },
  {
    id: 'kr3_kviz_amerikai_varos',
    group: 'kviz',
    topicTag: 'Földrajz',
    prompt: 'Észak- vagy Dél-Amerikai nagyváros',
    hint: 'Pl. New York, Chicago, Toronto, Rio de Janeiro',
    person: false,
    wikiHints: ['Amerika nagyvárosai', 'Észak-Amerika városai', 'Dél-Amerika városai', 'metropolisz'],
    enWikiHints: ['Largest cities in the Americas', 'List of cities in North America'],
    tiers: {
      1: 'New York|Los Angeles|Chicago|Toronto|Rio de Janeiro|Buenos Aires|São Paulo|Mexikóváros|Miami|San Francisco',
      2: 'Washington|Boston|Las Vegas|Houston|Dallas|Seattle|Philadelphia|Montreal|Vancouver|Lima',
      3: 'Bogotá|Santiago|Caracas|Havanna|Atlanta|Phoenix|Denver|Detroit|New Orleans|Orlando',
      4: 'Ottawa|Calgary|Edmonton|Guadalajara|Monterrey|Belo Horizonte|Brasília|Salvador|Fortaleza|Curitiba',
      5: 'Montevideo|Asunción|La Paz|Quito|Guayaquil|Medellín|Cali|Panamaváros|San José|Santo Domingo',
      6: 'Minneapolis|Portland|San Diego|Austin|Nashville|Charlotte|Baltimore|Pittsburgh|Cleveland|St. Louis',
      7: 'Recife|Porto Alegre|Manaus|Córdoba|Rosario|Valparaíso|Arequipa|Cusco|Barranquilla|Cartagena'
    }
  },
  {
    id: 'kr3_kviz_ausztral_oceania_hely',
    group: 'kviz',
    topicTag: 'Földrajz',
    prompt: 'Ausztráliai vagy óceániai ország, város vagy sziget',
    hint: 'Pl. Sydney, Auckland, Új-Zéland, Fidzsi',
    person: false,
    wikiHints: ['Óceánia', 'Ausztrália városai', 'Új-Zéland', 'Csendes-óceán szigetei'],
    enWikiHints: ['Oceania', 'Australia', 'New Zealand'],
    tiers: {
      1: 'Sydney|Melbourne|Auckland|Új-Zéland|Ausztrália|Fidzsi|Tahiti|Szamoa|Tonga|Canberra',
      2: 'Brisbane|Perth|Adelaide|Wellington|Christchurch|Pápua Új-Guinea|Bora Bora|Vanuatu|Salamon-szigetek|Hawaii',
      3: 'Hobart|Darwin|Gold Coast|Cairns|Queenstown|Hamilton|Dunedin|Kiribati|Tuvalu|Nauru',
      4: 'Palau|Marshall-szigetek|Mikronézia|Új-Kaledónia|Francia Polinézia|Cook-szigetek|Niue|Guam|Északi-Mariana-szigetek|Amerikai Szamoa',
      5: 'Port Moresby|Suva|Apia|Nukuʻalofa|Port Vila|Honiara|Nouméa|Papeete|Tarawa|Funafuti',
      6: 'Tasmania|Északi-sziget|Déli-sziget|Nagy-korallzátony|Uluru|Kenguru-sziget|Whitsunday-szigetek|Fiji-szigetek|Marquises-szigetek|Húsvét-sziget',
      7: 'Rarotonga|Alofi|Majuro|Palikir|Ngerulmud|Yaren|Geelong|Wollongong|Newcastle|Townsville'
    }
  },
  {
    id: 'kr3_kviz_alpok_hegyseg_hely',
    group: 'kviz',
    topicTag: 'Földrajz',
    prompt: 'Az Alpokban található hegycsúcs, hágó vagy síparadicsom',
    hint: 'Pl. Mont Blanc, Matterhorn, Brenner-hágó',
    person: false,
    wikiHints: ['Alpok', 'alpesi hegycsúcsok', 'alpesi hágók', 'alpesi síparadicsomok'],
    enWikiHints: ['Alps', 'Mountains of the Alps', 'Alpine passes'],
    tiers: {
      1: 'Mont Blanc|Matterhorn|Brenner-hágó|Chamonix|St. Moritz|Zermatt|Innsbruck|Cortina d’Ampezzo|Kitzbühel|Schladming',
      2: 'Grossglockner|Eiger|Jungfrau|Mönch|Dufourspitze|Monte Rosa|Sankt Anton|Ischgl|Verbier|Davos',
      3: 'Val d’Isère|Courchevel|Sölden|Zell am See|Saalbach|Garmisch-Partenkirchen|Zugspitze|Szent Gotthárd-hágó|Nagy Szent Bernát-hágó|Simplon-hágó',
      4: 'Stelvio-hágó|Dolomitok|Marmolada|Tre Cime|Val Gardena|Madonna di Campiglio|Livigno|Bormio|Sestriere|Alpe d’Huez',
      5: 'Les Deux Alpes|Tignes|Méribel|La Plagne|Avoriaz|Gstaad|Arosa|Engelberg|Grindelwald|Wengen',
      6: 'Bernina|Piz Bernina|Ortler|Gran Paradiso|Weisshorn|Dom|Lyskamm|Dent Blanche|Monte Viso|Triglav',
      7: 'Grossvenediger|Wildspitze|Hochkönig|Dachstein|Rax|Semmering|Schneeberg|Furka-hágó|Grimsel-hágó|Susten-hágó'
    }
  },
  {
    id: 'kr3_kviz_europai_sziget',
    group: 'kviz',
    topicTag: 'Földrajz',
    prompt: 'Európai sziget vagy szigetcsoport',
    hint: 'Pl. Szicília, Korzika, Kréta, Ibiza, Izland',
    person: false,
    wikiHints: ['európai szigetek', 'Földközi-tenger szigetei', 'szigetcsoportok', 'sziget'],
    enWikiHints: ['List of islands of Europe', 'Mediterranean islands'],
    tiers: {
      1: 'Szicília|Korzika|Kréta|Ibiza|Izland|Szardínia|Mallorca|Málta|Ciprus|Rodosz',
      2: 'Nagy-Britannia|Írország|Menorca|Santorini|Míkonosz|Korfu|Madeira|Kanári-szigetek|Azori-szigetek|Baleár-szigetek',
      3: 'Krk|Hvar|Korčula|Brač|Cres|Pag|Rab|Szantorini|Kefalónia|Zákinthosz',
      4: 'Elba|Capri|Ischia|Stromboli|Lipari-szigetek|Lampedusa|Gozo|Dodekanészosz|Kükládok|Jón-szigetek',
      5: 'Man-sziget|Wight-sziget|Jersey|Guernsey|Orkney-szigetek|Shetland-szigetek|Hebridák|Feröer-szigetek|Gotland|Öland',
      6: 'Bornholm|Rügen|Usedom|Sylt|Aland-szigetek|Saaremaa|Hiiumaa|Lofoten|Svalbard|Jan Mayen',
      7: 'Formentera|Cabrera|Leszbosz|Khiosz|Számosz|Naxosz|Párosz|Mílosz|Kárpáthosz|Kósz'
    }
  },
  {
    id: 'kr3_kviz_europai_tengerpart_regio',
    group: 'kviz',
    topicTag: 'Földrajz',
    prompt: 'Híres európai tengerpart vagy üdülőrégió',
    hint: 'Pl. Costa del Sol, Riviéra, Dalmácia, Amalfi',
    person: false,
    wikiHints: ['európai tengerpart', 'üdülőrégió', 'Costa del Sol', 'Amalfi-part'],
    enWikiHints: ['European coastlines', 'Mediterranean resorts'],
    tiers: {
      1: 'Costa del Sol|Francia Riviéra|Côte d’Azur|Dalmácia|Amalfi-part|Costa Brava|Algarve|Olasz Riviéra|Isztria|Cinque Terre',
      2: 'Costa Blanca|Costa Dorada|Ligur-tengerpart|Toszkána|Puglia|Szicíliai part|Kvarner-öböl|Makarska Riviéra|Fekete-tengeri part|Aranyhomok',
      3: 'Napospart|Smaragdpart|Costa Smeralda|Rimini|Bibione|Lido di Jesolo|Caorle|Trogir|Dubrovnik|Split',
      4: 'Nice|Cannes|Saint-Tropez|Monaco|Menton|Sanremo|Portofino|Sorrento|Positano|Ravello',
      5: 'Halkidiki|Peloponnészosz|Korfui Riviéra|Olimposzi Riviéra|Attika|Baskföld|Galicia|Bretagne|Normandia|Biarrtiz',
      6: 'Brighton|Cornwall|Devon|Ostend|Scheveningen|Zandvoort|Sopot|Jurmal|Pärnu|Rügen',
      7: 'Costa de la Luz|Costa Tropical|Costa Calida|Costa Verde|Costa del Azahar|Rías Baixas|Cilento|Salento|Gargano|Versilia'
    }
  },
  {
    id: 'kr3_kviz_foldrajzi_fok_felsziget',
    group: 'kviz',
    topicTag: 'Földrajz',
    prompt: 'Félsziget, fok vagy szoros a világból',
    hint: 'Pl. Jóreménység foka, Ibériai-félsziget, Gibraltár',
    person: false,
    wikiHints: ['félsziget', 'fok', 'szoros', 'földrajzi alakzat'],
    enWikiHints: ['Peninsulas', 'Capes', 'Straits'],
    tiers: {
      1: 'Jóreménység foka|Ibériai-félsziget|Gibraltári-szoros|Balkán-félsziget|Appennini-félsziget|Skandináv-félsziget|Arab-félsziget|Boszporusz|Dardanellák|Bering-szoros',
      2: 'Horn-fok|Északi-fok|Fok-félsziget|Szuez|Hormuzi-szoros|Malakkai-szoros|Magellán-szoros|Doveri-szoros|La Manche|Florida-félsziget',
      3: 'Yucatán-félsziget|Kaliforniai-félsziget|Alaszka-félsziget|Korea-félsziget|Indokínai-félsziget|Maláj-félsziget|Kamcsatka|Krím-félsziget|Jütland-félsziget|Kola-félsziget',
      4: 'Kis-Ázsia|Sínai-félsziget|Isztria-félsziget|Peloponnészosz|Bretagne|Cornwall|Messinai-szoros|Otrantói-szoros|Kattegat|Skagerrak',
      5: 'Báb-el-Mandeb|Tajvani-szoros|Koreai-szoros|Cook-szoros|Bass-szoros|Torres-szoros|Davis-szoros|Hudson-szoros|Drake-átjáró|Kercsi-szoros',
      6: 'Kappal-fok|Agulhas-fok|Roca-fok|Szent Vince-fok|Finisterre-fok|Canaveral-fok|Hatteras-fok|Guardafui-fok|Comorin-fok|Sámán-fok',
      7: 'Baja California|Delmarva|Gaspesie|Ungava|Labrador|Szomáli-félsziget|Katar-félsziget|Szaúd-Arábia|Deccan|Szakalin'
    }
  },
  {
    id: 'kr3_kviz_vilag_folyo_azsia_afrika',
    group: 'kviz',
    topicTag: 'Földrajz',
    prompt: 'Ázsiai vagy afrikai nagy folyó',
    hint: 'Pl. Nílus, Gangesz, Jangce, Kongó, Tigris',
    person: false,
    wikiHints: ['Ázsia folyói', 'Afrika folyói', 'Nílus', 'Jangce'],
    enWikiHints: ['Rivers of Asia', 'Rivers of Africa'],
    tiers: {
      1: 'Nílus|Gangesz|Jangce|Kongó|Tigris|Eufrátesz|Sárga-folyó|Mekong|Indus|Niger',
      2: 'Zambézi|Limpopo|Oranje|Brahmaputra|Ob|Jenyiszej|Léna|Amur|Iravádi|Jordán',
      3: 'Kék-Nílus|Fehér-Nílus|Volga|Ural|Amu-darja|Szir-darja|Helmand|Szatledzs|Jamuna|Godavari',
      4: 'Krisna|Káveri|Narmada|Mahanadi|Gyöngy-folyó|Chao Phraya|Salween|Vörös-folyó|Szang-folyó|Yalu',
      5: 'Senegal|Gambia|Volta|Benue|Ubangi|Kasai|Kwanza|Ruvuma|Tana|Jubba',
      6: 'Shabelle|Omo|Awash|Atbara|Sobat|Okavango|Kunene|Rufiji|Pangani|Shatt al-Arab',
      7: 'Angara|Irtis|Kolima|Indigirka|Pecsora|Mezén|Tunguszka|Usszuri|Han|Nakdong'
    }
  },
  {
    id: 'kr3_kviz_vilag_folyo_amerika',
    group: 'kviz',
    topicTag: 'Földrajz',
    prompt: 'Észak- vagy dél-amerikai nagy folyó',
    hint: 'Pl. Amazonas, Mississippi, Colorado, Rio Grande',
    person: false,
    wikiHints: ['Észak-Amerika folyói', 'Dél-Amerika folyói', 'Amazonas', 'Mississippi'],
    enWikiHints: ['Rivers of North America', 'Rivers of South America'],
    tiers: {
      1: 'Amazonas|Mississippi|Missouri|Colorado|Rio Grande|Orinoco|Paraná|Szent Lőrinc|Yukon|Mackenzie',
      2: 'Hudson|Columbia|Ohio|Tennessee|Arkansas|Rio Negro|Madeira|Tapajós|São Francisco|Uruguay',
      3: 'Paraguay|Magdalena|Cauca|Brazos|Sacramento|San Joaquin|Snake|Platte|Red River|Balsas',
      4: 'Fraser|Nelson|Saskatchewan|Churchill|Ottawa|Potomac|Delaware|Susquehanna|Savannah|Chattahoochee',
      5: 'Tocantins|Araguaia|Xingu|Purus|Juruá|Japurá|Putumayo|Marañón|Ucayali|Beni',
      6: 'Mamoré|Pilcomayo|Bermejo|Salado|Chubut|Desaguadero|Essequibo|Suriname|Maroni|Oyapock',
      7: 'Pecos|Gila|Salt|Green|Yellowstone|Wabash|Cumberland|Kuskokwim|Copper|Peace'
    }
  },
  {
    id: 'kr3_kviz_vizeses_vilag',
    group: 'kviz',
    topicTag: 'Földrajz',
    prompt: 'Világhírű vízesés vagy kanyon',
    hint: 'Pl. Niagara-vízesés, Victoria-vízesés, Grand Canyon',
    person: false,
    wikiHints: ['vízesés', 'kanyon', 'Niagara-vízesés', 'Grand Canyon'],
    enWikiHints: ['List of waterfalls', 'List of canyons'],
    tiers: {
      1: 'Niagara-vízesés|Victoria-vízesés|Iguazú-vízesés|Angel-vízesés|Grand Canyon|Antelope Canyon|Bryce Canyon|Zion Canyon|Plitvicei-tavak|Gullfoss',
      2: 'Yosemite-vízesés|Tugela-vízesés|Skógafoss|Dettifoss|Seljalandsfoss|Krimml-vízesés|Rajna-vízesés|Colca Canyon|Copper Canyon|Fish River Canyon',
      3: 'Ban Gioc-vízesés|Kaieteur-vízesés|Gocta-vízesés|Jog-vízesés|Dudhsagar-vízesés|Shoshone-vízesés|Multnomah-vízesés|Havasu-vízesés|Verdon-kanyon|Tara-kanyon',
      4: 'Blyde River Canyon|Waimea Canyon|Glen Canyon|Kings Canyon|Black Canyon|Canyon de Chelly|Red Rock Canyon|Matka-kanyon|Vintgar-szurdok|Samaria-szurdok',
      5: 'Ouzoud-vízesés|Kalandula-vízesés|Blue Nile Falls|Epupa-vízesés|Livingstone-vízesés|Boyoma-vízesés|Paulo Afonso|Salto del Laja|Vøringsfossen|Låtefossen',
      6: 'Seven Sisters|Staubbach-vízesés|Trümmelbach-vízesés|Giessbach|Mardalsfossen|Langfoss|Kjosfossen|Sutherland-vízesés|Huka-vízesés|MacKenzie Falls',
      7: 'Cumberland Falls|Burney Falls|Tahquamenon Falls|Pissing Mare|Montmorency|Athabasca Falls|Takakkaw Falls|Helmcken Falls|Della Falls|Kegon-vízesés'
    }
  },
  {
    id: 'kr3_kviz_vilag_zaszlo_szin',
    group: 'kviz',
    topicTag: 'Földrajz',
    prompt: 'Ország, amelynek zászlajában piros-fehér-kék szín van',
    hint: 'Pl. Franciaország, USA, Egyesült Királyság',
    person: false,
    wikiHints: ['piros-fehér-kék zászló', 'zászlók', 'nemzeti zászlók', 'zászlótan'],
    enWikiHints: ['Flags with red, white, and blue'],
    tiers: {
      1: 'Franciaország|Amerikai Egyesült Államok|Egyesült Királyság|Oroszország|Hollandia|Csehország|Szlovákia|Horvátország|Szerbia|Szlovénia',
      2: 'Norvégia|Izland|Ausztrália|Új-Zéland|Kuba|Chile|Paraguay|Costa Rica|Panama|Thaiföld',
      3: 'Dél-Korea|Észak-Korea|Tajvan|Fülöp-szigetek|Kambodzsa|Laosz|Nepál|Luxemburg|Egyesült Arab Emírségek|Libéria',
      4: 'Puerto Rico|Dominikai Köztársaság|Haiti|Belize|Szamoa|Fidzsi|Tuvalu|Cook-szigetek|Pápua Új-Guinea|Szingapúr',
      5: 'Dél-afrikai Köztársaság|Namíbia|Zöld-foki Köztársaság|Kongói Demokratikus Köztársaság|Észak-Macedónia|Bosznia-Hercegovina|Moldova|Románia|Andorra|Montenegró',
      6: 'Feröer-szigetek|Grönland|Sint Maarten|Curaçao|Aruba|Montserrat|Kajmán-szigetek|Bermuda|Falkland-szigetek|Brit Virgin-szigetek',
      7: 'Amerikai Szamoa|Guam|Északi-Mariana-szigetek|Niue|Tokelau|Wallis és Futuna|Francia Polinézia|Saint-Pierre és Miquelon|Bonaire|Saba'
    }
  },
  {
    id: 'kr3_kviz_eghajlati_ov',
    group: 'kviz',
    topicTag: 'Földrajz',
    prompt: 'Éghajlati öv, szélrendszer vagy éghajlati jelenség',
    hint: 'Pl. Trópusi, mediterrán, monszun, El Niño',
    person: false,
    wikiHints: ['éghajlat', 'éghajlati övezet', 'szélrendszer', 'monszun'],
    enWikiHints: ['Climate classification', 'Wind', 'El Niño'],
    tiers: {
      1: 'Trópusi|Mediterrán|Monszun|El Niño|La Niña|Mérsékelt öv|Sarkvidéki öv|Forró öv|Sivatagi éghajlat|Kontinentális',
      2: 'Óceáni éghajlat|Szavanna|Esőerdő|Tundra|Tajga|Sztyepp|Passzátszél|Nyugati szél|Sarki szél|Főn',
      3: 'Bóra|Mistral|Scirocco|Harmattan|Chinook|Santa Ana|Kamszin|Zonda|Pampero|Mistral szél',
      4: 'Hurrikán|Tájfun|Ciklon|Anticiklon|Tornádó|Homokvihar|Hóvihar|Szökőár|Árvíz|Aszály',
      5: 'Üvegházhatás|Globális felmelegedés|Ózonlyuk|Savas eső|Hősziget|Albedó|Coriolis-erő|Hadley-cella|Ferrel-cella|Poláris cella',
      6: 'Jet stream|Futóáramlás|Egyenlítői szélcsend|Szubtrópusi magas nyomás|Intertrópusi konvergencia zóna|Köppen-osztályozás|Szubarktikus|Szubtrópusi|Hegyvidéki|Félsivatagi',
      7: 'Madden-Julian oszcilláció|Észak-atlanti oszcilláció|Indiai-óceáni dipólus|Walker-cirkuláció|Sztratoszférikus felmelegedés|Poláris örvény|Gőzköd|Zuzmara|Ónos eső|Légköri nyomás'
    }
  },
  {
    id: 'kr3_kviz_terkepeszeti_fogalom',
    group: 'kviz',
    topicTag: 'Földrajz',
    prompt: 'Térképészeti vagy csillagászati helymeghatározó fogalom',
    hint: 'Pl. Egyenlítő, délkör, szélességi kör, térkép',
    person: false,
    wikiHints: ['térképészet', 'földrajzi koordináta', 'egyenlítő', 'délkör'],
    enWikiHints: ['Cartography', 'Geographic coordinate system'],
    tiers: {
      1: 'Egyenlítő|Délkör|Szélességi kör|Hosszúsági kör|Térkép|Földgömb|Iránytű|GPS|Északi-sark|Déli-sark',
      2: 'Meridián|Ráktérítő|Baktérítő|Greenwichi délkör|Méretarány|Jelmagyarázat|Szintvonal|Domborzat|Atlasz|Koordináta',
      3: 'Északi szélesség|Déli szélesség|Keleti hosszúság|Nyugati hosszúság|Dátumválasztó vonal|Időzóna|Égbolt|Égi egyenlítő|Zenit|Nadír',
      4: 'Azimut|Irányszög|Tájolás|Tengerszint feletti magasság|Vetület|Mercator-vetület|Gnomonikus vetület|Hengervetület|Kúpvetület|Síkvetület',
      5: 'Geodézia|Topográfia|Tematikus térkép|Domborzati térkép|Közigazgatási térkép|Tengerészeti térkép|Izohipszák|Izobár|Izoterma|Izohiéta',
      6: 'Mágneses észak|Földrajzi észak|Deklináció|Inklináció|Loxodroma|Ortodroma|Geoid|Referencia-ellipszoid|WGS84|UTM',
      7: 'Rektaszcenzió|Deklinációs szög|Ekliptika|Tavaszi pont|Őszi pont|Napforduló|Napéjegyenlőség|Sextáns|Teodolit|Tachiméter'
    }
  },
  {
    id: 'kr3_kviz_naprendszer_tulajdonsag',
    group: 'kviz',
    topicTag: 'Csillagászat',
    prompt: 'A Naprendszerhez kapcsolódó objektum vagy jelenség',
    hint: 'Pl. Nap, aszteroidaöv, üstökös, napfogyatkozás',
    person: false,
    wikiHints: ['Naprendszer', 'bolygók', 'aszteroidaöv', 'napfogyatkozás'],
    enWikiHints: ['Solar System', 'Planetary science'],
    tiers: {
      1: 'Nap|Hold|Aszteroidaöv|Üstökös|Napfogyatkozás|Holdfogyatkozás|Meteor|Meteorit|Merkúr|Vénusz',
      2: 'Föld|Mars|Jupiter|Szaturnusz|Uránusz|Neptunusz|Plútó|Törpebolygó|Gyűrűrendszer|Napkitörés',
      3: 'Kuiper-öv|Oort-felhő|Ceres|Eris|Haumea|Makemake|Charon|Europa|Ganümédész|Titán',
      4: 'Io|Callisto|Enceladus|Phobos|Deimos|Triton|Oberon|Miranda|Szoláris szél|Mágneses tér',
      5: 'Napfolt|Protuberancia|Korona|Kromoszféra|Fotoszféra|Perihelium|Aphélium|Félhold|Telihold|Újhold',
      6: 'Fényév|Csillagászati egység|Szökőév|Ekliptika|Keringési pálya|Tengelyforgás|Árapály|Kötött keringés|Vörös folt|Halley-üstökös',
      7: 'Lagrange-pont|Helioszféra|Heliopauza|Van Allen-öv|Zodiákus fény|Napközelség|Naptávolság|Bolid|Meteorraj|Perszeidák'
    }
  },
  {
    id: 'kr3_kviz_galaxis_csillag',
    group: 'kviz',
    topicTag: 'Csillagászat',
    prompt: 'Ismert csillag, galaxis vagy csillagközi köd',
    hint: 'Pl. Tejút, Androméda, Sarkcsillag, Szíriusz',
    person: false,
    wikiHints: ['galaxis', 'csillagok', 'Tejút', 'csillagközi köd'],
    enWikiHints: ['List of galaxies', 'Brightest stars', 'Nebula'],
    tiers: {
      1: 'Tejút|Androméda|Sarkcsillag|Szíriusz|Betelgeuse|Rigel|Vega|Alpha Centauri|Proxima Centauri|Orion-köd',
      2: 'Nap|Aldebaran|Antares|Arcturus|Capella|Procyon|Altair|Deneb|Spica|Pollux',
      3: 'Castor|Regulus|Fomalhaut|Bellatrix|Canopus|Achernar|Hadar|Acrux|Mizar|Alcor',
      4: 'Rák-köd|Sas-köd|Gyűrűs-köd|Lófej-köd|Lagúna-köd|Carina-köd|Triangulum-galaxis|Nagy Magellán-felhő|Kis Magellán-felhő|Sombrero-galaxis',
      5: 'Örvény-galaxis|Kerék-galaxis|Centaurus A|Messier 87|Szivar-galaxis|Fekete-szem-galaxis|Bode-galaxis|Szikrázó-galaxis|Pillangó-köd|Csigaköd',
      6: 'Helix-köd|Rosetta-köd|Trifid-köd|Észak-Amerika-köd|Fátyol-köd|Taranula-köd|Barnard-csillag|Wolf 359|Epsilon Eridani|Tau Ceti',
      7: 'UY Scuti|VY Canis Majoris|Eta Carinae|P Cygni|Mira|Algol|Beta Lyrae|Delta Cephei|WR 104|Stephenson 2-18'
    }
  },
  {
    id: 'kr3_kviz_urmisszio_program',
    group: 'kviz',
    topicTag: 'Csillagászat',
    prompt: 'Űrkutatási program, űrállomás vagy rakétatípus',
    hint: 'Pl. Apollo-program, Nemzetközi Űrállomás, Voyager',
    person: false,
    wikiHints: ['űrkutatás', 'űrprogram', 'űrállomás', 'hordozórakéta'],
    enWikiHints: ['Spaceflight', 'Space stations', 'Launch vehicles'],
    tiers: {
      1: 'Apollo-program|Nemzetközi Űrállomás|Voyager|Szputnyik|Artemis-program|Falcon 9|Space Shuttle|Hubble|James Webb|Mir',
      2: 'Vosztok|Voszhod|Szojuz|Gemini-program|Mercury-program|Skylab|Tiangong|Starship|Saturn V|Ariane 5',
      3: 'Pioneer|Mariner|Viking|Cassini|New Horizons|Juno|Curiosity|Perseverance|Opportunity|Spirit',
      4: 'Ingenuity|InSight|OSIRIS-REx|Hayabusa|Rosetta|BepiColombo|Parker Solar Probe|Kepler|TESS|Gaia',
      5: 'Salyut|Progressz|Dragon|Crew Dragon|Starliner|Cygnus|Electron|Atlas V|Delta IV|SLS',
      6: 'Falcon Heavy|Proton|Zenit|Energia|Buran|Long March|GSLV|H-IIA|Vega|Soyuz-2',
      7: 'Ranger|Surveyor|Lunar Orbiter|Venera|Zond|Luna|Clementine|LCROSS|LADEE|LRO'
    }
  },
  {
    id: 'kr3_kviz_fizika_terulet',
    group: 'kviz',
    topicTag: 'Fizika',
    prompt: 'A fizika egy ága, jelensége vagy alapfogalma',
    hint: 'Pl. Gravitáció, mágnesesség, optika, entrópia',
    person: false,
    wikiHints: ['fizika', 'fizikai fogalmak', 'fizika ágai', 'termodinamika'],
    enWikiHints: ['Branches of physics', 'Physics concepts'],
    tiers: {
      1: 'Gravitáció|Mágnesesség|Optika|Entrópia|Erő|Energia|Sebesség|Gyorsulás|Tömeg|Idő',
      2: 'Mechanika|Termodinamika|Elektromosság|Akusztika|Kvantumfizika|Relativitáselmélet|Atomfizika|Magfizika|Mozgási energia|Helyzeti energia',
      3: 'Lendület|Impulzus|Munka|Teljesítmény|Nyomás|Sűrűség|Hőmérséklet|Hőmennyiség|Hővezetés|Hősugárzás',
      4: 'Hőáramlás|Súrlódás|Tehetetlenség|Rezgés|Hullám|Frekvencia|Hullámhossz|Amplitúdó|Fázis|Interferencia',
      5: 'Elhajlás|Fénytörés|Fényvisszaverődés|Polarizáció|Diszperzió|Fotoeffektus|Szuperpozíció|Összefonódás|Alagúteffektus|Félrevezető',
      6: 'Fázisátalakulás|Bozon|Fermion|Kvark|Lepton|Gluon|Foton|Neutrínó|Antianyag|Sötét anyag',
      7: 'Sötét energia|Húr-elmélet|M-elmélet|Lorentz-transzformáció|Doppler-effektus|Coriolis-erő|Bernoulli-elv|Pascal-törvény|Arkhimédész-törvény|Boyle-Mariotte-törvény'
    }
  },
  {
    id: 'kr3_kviz_elektromossag_fogalom',
    group: 'kviz',
    topicTag: 'Fizika',
    prompt: 'Elektromossággal vagy elektronikával kapcsolatos fogalom',
    hint: 'Pl. Feszültség, áramerősség, ellenállás, dióda',
    person: false,
    wikiHints: ['elektromosság', 'elektronika', 'áramkör', 'félvezető'],
    enWikiHints: ['Electricity', 'Electronics', 'Electronic components'],
    tiers: {
      1: 'Feszültség|Áramerősség|Ellenállás|Dióda|Tranzisztor|Kondenzátor|Tekercs|Áramkör|Akkumulátor|Elem',
      2: 'Váltakozó áram|Egyenáram|Ohm-törvény|Watt|Volt|Amper|Ohm|Földelés|Biztosíték|Kapcsoló',
      3: 'Vezető|Szigetelő|Félvezető|Szilícium|LED|Transzformátor|Generátor|Villanymotor|Induktivitás|Kapacitás',
      4: 'Impedancia|Reaktancia|Rövidzárlat|Túltöltés|Mágneses indukció|Lorentz-erő|Faraday-törvény|Kirchhoff-törvény|Párhuzamos kapcsolás|Soros kapcsolás',
      5: 'Nyomtatott áramkör|Mikrochip|Processzor|Integrált áramkör|Logikai kapu|Oszcilloszkóp|Multiméter|Relé|Potenciométer|Termisztor',
      6: 'Fotodióda|Zener-dióda|Tirisztor|Triak|MOSFET|Bipoláris tranzisztor|Műveleti erősítő|Szűrő|Egyenirányító|Inverter',
      7: 'Dielektrikum|Piezoelektromosság|Szupravezetés|Hall-effektus|Coulomb-törvény|Gauss-törvény|Maxwell-egyenletek|Poynting-vektor|Bőréffektus|Fázistolás'
    }
  },
  {
    id: 'kr3_kviz_hullam_sugarzas',
    group: 'kviz',
    topicTag: 'Fizika',
    prompt: 'Hullám-, hang- vagy sugárzásfajta',
    hint: 'Pl. Ultrahang, röntgen, infravörös, rádióhullám',
    person: false,
    wikiHints: ['elektromágneses sugárzás', 'hullámok', 'hanghullám', 'radioaktivitás'],
    enWikiHints: ['Electromagnetic spectrum', 'Waves', 'Radiation'],
    tiers: {
      1: 'Ultrahang|Röntgen|Infravörös|Rádióhullám|Mikrohullám|Ultraibolya|Gamma-sugárzás|Látható fény|Hanghullám|Lézer',
      2: 'Alfa-sugárzás|Béta-sugárzás|Szónikus|Infraharmónia|Transzverzális hullám|Longitudinális hullám|Állóhullám|Lökéshullám|Gravitációs hullám|Fényhullám',
      3: 'Kosmikus sugárzás|Hősugárzás|Fékezési sugárzás|Szinkrotron sugárzás|Cherenkov-sugárzás|Rádióaktivitás|Háttérsugárzás|Kozmikus háttérsugárzás|Radarhullám|Wi-Fi hullám',
      4: 'Bluetooth jel|Infrahang|Ultrahangos|Visszhang|Rezonancia|Hangrobbanás|Zaj|Zenei hang|Felhang|Alaphang',
      5: 'Szeizmikus hullám|P-hullám|S-hullám|Felületi hullám|Vízihullám|Árapályhullám|Szökőár|Cunami|Plazmahullám|Mágneses hullám',
      6: 'AM-hullám|FM-hullám|Rövidhullám|Középhullám|Hosszúhullám|UHF|VHF|Terahertz-sugárzás|Feketetes-sugárzás|Ionizáló sugárzás',
      7: 'Nem ionizáló sugárzás|Elektromágneses impulzus|EMP|Soliton|De Broglie-hullám|Anyaghullám|Kvantumhullám|Diffrakciós hullám|Polarizált fény|Koherens fény'
    }
  },
  {
    id: 'kr3_kviz_kemiai_reakcio',
    group: 'kviz',
    topicTag: 'Kémia',
    prompt: 'Kémiai reakciótípus, folyamat vagy laborfogalom',
    hint: 'Pl. Oxidáció, desztilláció, katalizátor, sav',
    person: false,
    wikiHints: ['kémiai reakció', 'kémiai folyamat', 'oxidáció', 'katalizátor'],
    enWikiHints: ['Chemical reaction', 'Laboratory techniques'],
    tiers: {
      1: 'Oxidáció|Redukció|Desztilláció|Katalizátor|Sav|Bázis|Semlegesítés|Égés|Rozsdásodás|Oldódás',
      2: 'Kicsapódás|Szűrés|Kristályosítás|Bepárlás|Sublimáció|Kondenzáció|Párolgás|Olvadás|Fagyás|Forrás',
      3: 'Redoxireakció|Sav-bázis reakció|Észterezés|Hidrolízis|Polimerizáció|Szintézis|Bomlás|Helyettesítés|Addíció|Elimináció',
      4: 'Exoterm|Endoterm|Egyensúly|Reakciósebesség|Aktiválási energia|Inhibitor|Enzim|Titrálás|Indikátor|pH-érték',
      5: 'Elektrolízis|Galvanizálás|Korrózió|Fermentáció|Erjedés|Saponifikáció|Elszappanosítás|Kromatofráfia|Centrifugálás|Extrakció',
      6: 'Dekompozíció|Izomerizáció|Kondenzációs reakció|Szubsztitúció|Savaanyagság|Lúgosság|Pufferoldat|Moláris tömeg|Avogadro-szám|Sztöchiometria',
      7: 'Diszproporcionálás|Komplexképzés|Radiokémiai reakció|Fotokémiai reakció|Termokémia|Kémiai potenciál|Entalpia|Gibbs-energia|Reakciómechanizmus|Átmeneti állapot'
    }
  },
  {
    id: 'kr3_kviz_labor_eszkoz',
    group: 'kviz',
    topicTag: 'Kémia',
    prompt: 'Laboratóriumi eszköz vagy mérőműszer',
    hint: 'Pl. Kémcső, mikroszkóp, lombik, pipetta, mérleg',
    person: false,
    wikiHints: ['laboratóriumi eszköz', 'mérőműszer', 'kémiai labor', 'üvegeszköz'],
    enWikiHints: ['Laboratory equipment', 'Laboratory glassware'],
    tiers: {
      1: 'Kémcső|Mikroszkóp|Lombik|Pipetta|Mérleg|Főzőpohár|Tölcsér|Bunsen-égő|Hőmérő|Stopperóra',
      2: 'Erlenmeyer-lombik|Gömblombik|Mérőhenger|Büretta|Petri-csésze|Óraüveg|Spatula|Csipesz|Kémcsőállvány|Kémcsőfogó',
      3: 'Mozsár|Törő|Védőszemüveg|Laborköpeny|Gumikesztyű|Lombikmelegítő|Mágneses keverő|Centrifuga|pH-mérő|Spektrofotométer',
      4: 'Hűtő|Liebig-hűtő|Desztilláló készülék|Exszikkátor|Porcelántégely|Tégelyfogó|Drótháló|Háromláb|Állvány|Üvegbot',
      5: 'Választótölcsér|Gázfejlesztő készülék|Kipp-készülék|Mérőlombik|Szűrőpapír|Büchner-tölcsér|Vákuumszivattyú|Autokláv|Inkubátor|Fülke',
      6: 'Refraktométer|Polariméter|Kaloriméter|Kromatográf|Tömegspektrométer|Elektronmikroszkóp|Oszcilloszkóp|Voltmérő|Ampermérő|Fényképezőgép',
      7: 'Soxhlet-készülék|Vigreux-oszlop|Allihn-hűtő|Graham-hűtő|Schlenk-lombik|Cuvette|Mikropipetta|Burettatartó|Termosztát|Szárítószekrény'
    }
  },
  {
    id: 'kr3_kviz_nemfem_gaz_elem',
    group: 'kviz',
    topicTag: 'Kémia',
    prompt: 'A periódusos rendszer nemfém eleme vagy nemesgáza',
    hint: 'Pl. Oxigén, hidrogén, szén, nitrogén, hélium',
    person: false,
    wikiHints: ['nemfém', 'nemesgáz', 'periódusos rendszer', 'kémiai elem'],
    enWikiHints: ['Nonmetal', 'Noble gas', 'Periodic table'],
    tiers: {
      1: 'Oxigén|Hidrogén|Szén|Nitrogén|Hélium|Neon|Argon|Klór|Fluor|Kén',
      2: 'Foszfor|Jód|Bróm|Kripton|Xenon|Radon|Szilícium|Bór|Szelén|Arzén',
      3: 'Oganesson|Asztácium|Tellúr|Germánium|Antimon|Ózon|Hidrogén-gáz|Nitrogén-gáz|Oxigén-gáz|Gyémánt',
      4: 'Grafit|Fullerén|Grafén|Fehér foszfor|Vörös foszfor|Fekete foszfor|Rombos kén|Monoklin kén|Deutérium|Trícium',
      5: 'Protium|Szén-12|Szén-14|Oxigén-16|Oxigén-18|Hélium-3|Hélium-4|Argon-40|Nitrogén-14|Nitrogén-15',
      6: 'Fluorid|Klorid|Bromid|Jodid|Szulfid|Oxid|Nitrid|Karbid|Foszfid|Szelénid',
      7: 'Halogén|Kalkogén|Pniktogén|Széncsoport|Bórcsoport|Szilícium-dioxid|Szén-dioxid|Kén-dioxid|Ammónia|Metán'
    }
  },
  {
    id: 'kr3_kviz_muanyag_anyag',
    group: 'kviz',
    topicTag: 'Kémia',
    prompt: 'Műanyag, polimer vagy szintetikus anyag',
    hint: 'Pl. Nylon, teflon, polisztirol, szilikon, PVC',
    person: false,
    wikiHints: ['műanyag', 'polimer', 'szintetikus anyag', 'PVC'],
    enWikiHints: ['Plastic', 'Polymer', 'Synthetic fiber'],
    tiers: {
      1: 'Nylon|Teflon|Polisztirol|Szilikon|PVC|Polietilén|Polipropilén|PET|Poliészter|Plexi',
      2: 'Akril|Kevlár|Polikarbonát|Poliuretán|Epoxigyanta|Bakelit|Celluloid|Neoprén|Spandex|Elasztán',
      3: 'Lycra|Gore-Tex|Fleece|Poliamid|Polivinil-klorid|Politetrafluor-etilén|ABS|PMMA|PLA|HDPE',
      4: 'LDPE|PP|PS|PE|PU|PTFE|PA|PC|EPS|XPS',
      5: 'Melamin|Formika|Kazein|Viszkóz|Rayon|Modal|Tencel|Polilaktid|Bio-műanyag|Kompozit',
      6: 'Üvegszál|Szénszál|Aramid|Karbon|Szintetikus gumi|Butilgumi|Sztirol-butadién|Polibutadién|Nitrilgumi|Etilén-propilén',
      7: 'PEEK|PI|Poliimid|Sziloxán|Poliszulfon|Poliacetál|POM|PVDF|EVA|Kopolimer'
    }
  },
  {
    id: 'kr3_kviz_emberi_erzekszerv',
    group: 'kviz',
    topicTag: 'Biológia',
    prompt: 'Érzékszervhez vagy idegrendszerhez kapcsolódó fogalom',
    hint: 'Pl. Retina, neuron, szinapszis, dobhártya, szaglás',
    person: false,
    wikiHints: ['érzékszerv', 'idegrendszer', 'neuron', 'retina'],
    enWikiHints: ['Sensory system', 'Nervous system'],
    tiers: {
      1: 'Retina|Neuron|Szinapszis|Dobhártya|Szaglás|Látás|Hallás|Ízlelés|Tapintás|Szemlencse',
      2: 'Pupilla|Írisz|Szaruhártya|Látóideg|Csiga|Hallóideg|Ízlelőbimbó|Nyelv|Bőr|Agy',
      3: 'Gerincvelő|Kisagy|Nagyagy|Axon|Dendrit|Idegszövet|Reflex|Receptor|Inger|Ingerület',
      4: 'Csapok|Pálcikák|Sárgafolt|Vakfolt|Üvegtest|Hallócsontocskák|Kalapács|Üllő|Kengyel|Fülkürt',
      5: 'Félkörös ívjáratok|Egyensúlyérzék|Szaglóhám|Szaglóideg|Szaglóhagyma|Dopamin|Szerotonin|Adrenalin|Acetilkolin|Mielinhüvely',
      6: 'Neurotranszmitter|Akciós potenciál|Szimpatikus idegrendszer|Paraszimpatikus idegrendszer|Központi idegrendszer|Perifériás idegrendszer|Agykéreg|Thalamusz|Hipotalamusz|Amygdala',
      7: 'Hippocampus|Agyhártya|Ranvier-befűződés|Schwann-sejt|Gliasejt|Asztrocita|Oligodendrocita|Mikroglia|Fájdalomreceptor|Termoreceptor'
    }
  },
  {
    id: 'kr3_kviz_genetika_fogalom',
    group: 'kviz',
    topicTag: 'Biológia',
    prompt: 'Genetikai vagy molekuláris biológiai fogalom',
    hint: 'Pl. DNS, kromoszóma, gén, mutáció, RNS',
    person: false,
    wikiHints: ['genetika', 'molekuláris biológia', 'DNS', 'kromoszóma'],
    enWikiHints: ['Genetics', 'Molecular biology'],
    tiers: {
      1: 'DNS|Kromoszóma|Gén|Mutáció|RNS|Sejtmag|Öröklődés|Allél|Genotípus|Fenotípus',
      2: 'Domináns|Recesszív|Homozigóta|Heterozigóta|Kettős hélix|Nukleotid|Adenin|Timin|Guanin|Citozin',
      3: 'Uracil|mRNS|tRNS|rRNS|Riboszóma|Fehérjeszintézis|Aminosav|Replikáció|Transzkripció|Transzláció',
      4: 'Mitózis|Meiózis|Kromatid|Centromer|Telomer|X-kromoszóma|Y-kromoszóma|Autoszóma|Kariotípus|Genom',
      5: 'CRISPR|Géntechnológia|Klónozás|Plazmid|PCR|Génexpresszió|Promoter|Intron|Exon|Epigenetika',
      6: 'Bázispár|Kodon|Antikodon|Startkodon|Stopkodon|Kereszteződés|Polimorfizmus|SNP|Mutagén|Transzpozon',
      7: 'Metiláció|Hiszton|Kromatin|Operon|Rekombináció|Splicing|Reverse transzkriptáz|DNS-polimeráz|RNS-polimeráz|Helikáz'
    }
  },
  {
    id: 'kr3_kviz_evolucio_fogalom',
    group: 'kviz',
    topicTag: 'Biológia',
    prompt: 'Evolúcióbiológiai vagy ökológiai fogalom',
    hint: 'Pl. Természetes szelekció, alkalmazkodás, tápláléklánc',
    person: false,
    wikiHints: ['evolúció', 'ökológia', 'természetes szelekció', 'tápláléklánc'],
    enWikiHints: ['Evolution', 'Ecology'],
    tiers: {
      1: 'Természetes szelekció|Alkalmazkodás|Tápláléklánc|Ökoszisztéma|Élőhely|Faj|Kihalás|Biodiverzitás|Szimbiózis|Parazitizmus',
      2: 'Charles Darwin|Fajképződés|Koevolúció|Mutáció|Génállomány|Populáció|Életközösség|Bioszféra|Táplálékhálózat|Ragadozó',
      3: 'Zsákmány|Termelő|Fogyasztó|Lebontó|Mutualizmus|Kommenzalizmus|Versengés|Mimikri|Álcázás|Konvergens evolúció',
      4: 'Divergens evolúció|Homológ szerv|Analóg szerv|Csökevényes szerv|Ősmaradvány|Fosszília|Átmeneti forma|Genetikai sodródás|Palacknyak-hatás|Alapító hatás',
      5: 'Szexuális szelekció|Kulturális evolúció|Ökológiai fülke|Niche|Szukcesszió|Klimax közösség|Ökológiai lábnyom|Fenntarthatóság|Túlélési verseny|Rátermettség',
      6: 'Fitness|Génáramlás|Izoláció|Allopatrikus|Szimpatrikus|Endemikus faj|Invazív faj|Kulcsfaj|Indikátorfaj|Biom',
      7: 'Szénszint|Trofikus szint|Biomagnifikáció|Bioakkumuláció|Hordozóképesség|Környezeti ellenállás|Szaprofiton|Detritivor|Altruizmus|Ro-szelekció'
    }
  },
  {
    id: 'kr3_kviz_mikroorganizmus',
    group: 'kviz',
    topicTag: 'Biológia',
    prompt: 'Baktérium-, vírus-, gomba- vagy egysejtű-csoport',
    hint: 'Pl. Papucsállatka, élesztőgomba, amőba, vírus',
    person: false,
    wikiHints: ['mikroorganizmus', 'baktérium', 'vírus', 'egysejtű'],
    enWikiHints: ['Microorganism', 'Bacteria', 'Virus'],
    tiers: {
      1: 'Papucsállatka|Élesztőgomba|Amőba|Vírus|Baktérium|Penészgomba|Zöld szemesostoros|Tejsavbaktérium|Influenzavírus|Koronavírus',
      2: 'E. coli|Szalmonella|Staphylococcus|Streptococcus|Bakteriofág|HIV|Herpeszvírus|Kovamoszat|Ostort viselő|Csillós',
      3: 'Archaea|Cianobaktérium|Kékmoszat|Nitrifikáló baktérium|Nitrogénkötő baktérium|Fagocita|Candida|Aspergillus|Penicillium|Sörélesztő',
      4: 'Borélesztő|Rickettsia|Chlamydia|Mycoplasma|Bacillus|Clostridium|Vibrio|Pseudomonas|Helicobacter|Borrelia',
      5: 'Plasmodium|Trypanosoma|Toxoplasma|Giardia|Trichomonas|Entamoeba|Leishmania|Naegleria|Vorticella|Stentor',
      6: 'Retrovírus|Adenovírus|Papillómavírus|Ebolavírus|Marburg-vírus|Zikavírus|Dengue-vírus|Rotavírus|Norovírus|Prion',
      7: 'Viroid|Halofil|Termofil|Acidofil|Metanogén|Kemoszintetizáló|Spóraképző|Anaerob|Aerob|Fakultatív anaerob'
    }
  },
  {
    id: 'kr3_kviz_novenytani_fogalom',
    group: 'kviz',
    topicTag: 'Biológia',
    prompt: 'Növénytani fogalom vagy folyamat',
    hint: 'Pl. Fotoszintézis, beporzás, klorofill, csírázás',
    person: false,
    wikiHints: ['növénytan', 'botanika', 'fotoszintézis', 'beporzás'],
    enWikiHints: ['Botany', 'Plant physiology'],
    tiers: {
      1: 'Fotoszintézis|Beporzás|Klorofill|Csírázás|Gyökér|Szár|Levél|Virág|Termés|Mag',
      2: 'Kloroplasztisz|Gázcsere|Párologtatás|Transzspiráció|Szállítószövet|Farész|Háncsész|Porzó|Bibe|Sziromlevél',
      3: 'Csészelevél|Nektár|Virágpor|Megtermékenyítés|Gyökérnyomás|Sejtfal|Cellulóz|Keményítő|Sziklevél|Rügy',
      4: 'Hagyma|Gumó|Gyöktörzs|Inda|Spóra|Haraszt|Moha|Nyitvatermő|Zárvatermő|Egyszikű',
      5: 'Kétszikű|Gázcserenyílás|Sztóma|Kutikula|Epidermisz|Kambium|Évgyűrű|Kéreg|Hájcsap|Gyökérszőr',
      6: 'Gyökércsúcs|Fototropizmus|Geotropizmus|Hidrotropizmus|Tigmotropizmus|Auxin|Gibberellin|Etilén|Fényigény|Árnyéktűrő',
      7: 'Calvin-ciklus|Fényszakasz|Sötétszakasz|Szén-dioxid megkötés|Endoszpermium|Mikropíle|Magház|Termőlevél|Füzér|Közös virágzat'
    }
  }
);
