window.MEDDIG_CATEGORIES = window.MEDDIG_CATEGORIES || [];
window.MEDDIG_CATEGORIES.push(
  {
    id: 'kr3_kviz_modern_irodalom_dij',
    group: 'kviz',
    topicTag: 'Irodalom',
    prompt: 'Irodalmi díj vagy nevezetes könyvkiadási fogalom',
    hint: 'Pl. Booker-díj, Pulitzer-díj, bestseller, antológia',
    person: false,
    wikiHints: ['irodalmi díjak', 'könyvkiadás fogalmak', 'irodalomtudomány', 'világirodalmi díj'],
    enWikiHints: ['literary award', 'book publishing', 'literature prize'],
    tiers: {
      1: 'Nobel-díj|Booker-díj|Pulitzer-díj|bestseller|antológia|regény|könyv|kötet|kiadó|szerző',
      2: 'Kossuth-díj|József Attila-díj|Aegon-díj|monográfia|előszó|utószó|tartalomjegyzék|fülszöveg|borító|könyvesbolt',
      3: 'Goncourt-díj|Cervantes-díj|Kafka-díj|Hugo-díj|Nebula-díj|Edgar-díj|katalógus|bibliográfia|recenzió|kritika',
      4: 'Neustadt-díj|Aszteroida-díj|Margeret-díj|lektor|szerkesztő|korrektor|tördelő|nyomda|kötészet|példányszám',
      5: 'imprimátur|kolofon|errata|kiadói ív|szöveggondozás|ISBN|ISSN|kötelespéldány|előfizetés|antikvárium',
      6: 'ex libris|inkunábulum|ősnyomtatvány|fakszimile|marginália|apokrif|pseudonim|álnevű|szamizdat|index',
      7: 'palimpszeszt|kodikológia|paratextus|hipotextus|hipertextus|epikrizis|colophon|infolio|duodecimó|oktávó'
    }
  },
  {
    id: 'kr3_kviz_detektiv_krimi_iro',
    group: 'kviz',
    topicTag: 'Irodalom',
    prompt: 'Híres krimi-, kaland- vagy sci-fi író',
    hint: 'Pl. Arthur Conan Doyle, Jules Verne, Isaac Asimov',
    person: true,
    wikiHints: ['krimiírók', 'sci-fi írók', 'kalandregényírók', 'detektívregény szerző'],
    enWikiHints: ['crime fiction writer', 'science fiction author', 'adventure novelist'],
    tiers: {
      1: 'Arthur Conan Doyle|Agatha Christie|Jules Verne|Isaac Asimov|Edgar Allan Poe|George Orwell|Stephen King|Rejtő Jenő|Jo Nesbo|Dan Brown',
      2: 'Frank Herbert|Ray Bradbury|Arthur C. Clarke|Philip K. Dick|H. G. Wells|Georges Simenon|Raymond Chandler|Dashiell Hammett|Alexandre Dumas|Karl May',
      3: 'Stieg Larsson|Gillian Flynn|Lee Child|Michael Connelly|Harlan Coben|John Grisham|Ken Follett|Tom Clancy|Robert Ludlum|Ian Fleming',
      4: 'Stanislaw Lem|Robert A. Heinlein|Ursula K. Le Guin|William Gibson|Douglas Adams|Neil Gaiman|Terry Pratchett|Aldous Huxley|Jevgenyij Zamjatyin|Arkagyij Sztrugackij',
      5: 'Henning Mankell|Camilla Lackberg|Lars Kepler|Thomas Harris|Patricia Highsmith|Dorothy L. Sayers|G. K. Chesterton|John le Carré|Frederick Forsyth|Wilbur Smith',
      6: 'Rider Haggard|Jack London|Robert Louis Stevenson|Daniel Defoe|Jonathan Swift|Emilio Salgari|James Fenimore Cooper|Rafael Sabatini|Zane Grey|Ed McBain',
      7: 'Lawrence Block|Ross Macdonald|Cornell Woolrich|Jim Thompson|Chester Himes|Sjöwall és Wahlöö|Maj Sjöwall|Per Wahlöö|Fred Vargas|Jean-Christophe Grangé'
    }
  },
  {
    id: 'kr3_kviz_tortenelmi_epitesz_vilag',
    group: 'kviz',
    topicTag: 'Építészet',
    prompt: 'Világhírű építész',
    hint: 'Pl. Antoni Gaudí, Frank Lloyd Wright, Le Corbusier',
    person: true,
    wikiHints: ['híres építészek', 'építészettörténet', 'modern építészet', 'magyar építészek'],
    enWikiHints: ['famous architect', 'history of architecture', 'pritzker prize'],
    tiers: {
      1: 'Antoni Gaudí|Frank Lloyd Wright|Le Corbusier|Zaha Hadid|Norman Foster|Frank Gehry|Gustave Eiffel|Leonardo da Vinci|Michelangelo|Steindl Imre',
      2: 'Ybl Miklós|Lechner Ödön|Makovecz Imre|Ludwig Mies van der Rohe|Walter Gropius|Renzo Piano|Santiago Calatrava|I. M. Pei|Tadao Ando|Oscar Niemeyer',
      3: 'Filippo Brunelleschi|Andrea Palladio|Gian Lorenzo Bernini|Francesco Borromini|Christopher Wren|Alvar Aalto|Louis Sullivan|Kengo Kuma|Rem Koolhaas|Bjarke Ingels',
      4: 'Hauszmann Alajos|Schulek Frigyes|Alpár Ignác|Kós Károly|Breuer Marcell|László Moholy-Nagy|Fellini|Vitruvius|Apollodórosz|Imhotep',
      5: 'Jørn Utzon|Eero Saarinen|Richard Meier|Peter Zumthor|Herzog és de Meuron|Jean Nouvel|Toyo Ito|Shigeru Ban|Álvaro Siza|Rafael Moneo',
      6: 'Bramante|Leon Battista Alberti|Vignola|Jules Hardouin-Mansart|Charles Garnier|Eugène Viollet-le-Duc|Otto Wagner|Adolf Loos|Eliel Saarinen|Kenzo Tange',
      7: 'Balthasar Neumann|Karl Friedrich Schinkel|Gottfried Semper|Hector Guimard|Victor Horta|Peter Behrens|Hans Scharoun|Aldo Rossi|Ricardo Bofill|Kazuyo Sejima'
    }
  },
  {
    id: 'kr3_kviz_klasszikus_zeneszerzo_korszak',
    group: 'kviz',
    topicTag: 'Zene',
    prompt: 'Komolyzenei korszak vagy zenetörténeti stílus',
    hint: 'Pl. Barokk, klasszicizmus, romantika, reneszánsz',
    person: false,
    wikiHints: ['zenetörténet', 'komolyzenei korszakok', 'zenei stílusok', 'műzenetörténet'],
    enWikiHints: ['classical music era', 'music history', 'musical style'],
    tiers: {
      1: 'barokk|klasszicizmus|romantika|reneszánsz|középkor|impresszionizmus|expresszionizmus|modern|kortárs|ókor',
      2: 'rokokó|bécsi klasszika|késő romantika|újromantika|minimalizmus|dodekafónia|szerializmus|aleatorika|neoklasszicizmus|avantgárd',
      3: 'gregorián|ars antiqua|ars nova|polifónia|homofónia|monódia|operastílus|bel canto|verizmus|nemzeti iskola',
      4: 'mannheimi iskola|velencei iskola|németalföldi iskola|sturm und drang|szimfonizmus|programzene|abszolút zene|atonalitás|politonalitás|elektronikus zene',
      5: 'konkrét zene|spektrális zene|posztmodern|neoimpresszionizmus|neoromantika|szabad atonalitás|szeriális zene|mikrotonális zene|szonátaforma|kontrapunkt',
      6: 'ars subtilior|trecento|ballata|madrigál|chanson|motetta|fúga|kánon|toccata|ricercar',
      7: 'organum|discantus|clausula|conductus|isorritmia|fauxbourdon|frottola|villanella|canzona|passacaglia'
    }
  },
  {
    id: 'kr3_kviz_karmester_szolista',
    group: 'kviz',
    topicTag: 'Zene',
    prompt: 'Világhírű karmester, operaénekes vagy klasszikus szólista',
    hint: 'Pl. Luciano Pavarotti, Maria Callas, Lang Lang',
    person: true,
    wikiHints: ['világhírű karmesterek', 'operaénekesek', 'klasszikus szólisták', 'zongoraművészek'],
    enWikiHints: ['famous conductor', 'opera singer', 'classical soloist'],
    tiers: {
      1: 'Luciano Pavarotti|Maria Callas|Plácido Domingo|José Carreras|Andrea Bocelli|Lang Lang|Yo-Yo Ma|Yehudi Menuhin|Herbert von Karajan|Leonard Bernstein',
      2: 'Anna Netrebko|Jonas Kaufmann|Juan Diego Flórez|Montserrat Caballé|Joan Sutherland|Renée Fleming|Martha Argerich|Vladimir Horowitz|Arthur Rubinstein|Glenn Gould',
      3: 'Solti György|Fischer Iván|Fischer Ádám|Kocsis Zoltán|Rost Andrea|Miklósa Erika|Schiff András|Ránki Dezső|Vásáry Tamás|Kelemen Barnabás',
      4: 'Claudio Abbado|Riccardo Muti|Zubin Mehta|Daniel Barenboim|Gustavo Dudamel|Simon Rattle|Valerij Gergijev|Pierre Boulez|John Williams|Anne-Sophie Mutter',
      5: 'Itzhak Perlman|Jascha Heifetz|David Ojsztrah|Szvjatoszlav Richter|Emil Gilels|Claudio Arrau|Maurizio Pollini|Msztyiszlav Rosztropovics|Jacqueline du Pré|Pablo Casals',
      6: 'Enrico Caruso|Fjodor Saljapin|Beniamino Gigli|Tito Gobbi|Birgit Nilsson|Kirsten Flagstad|Elisabeth Schwarzkopf|Dietrich Fischer-Dieskau|Nicolai Gedda|Jussi Björling',
      7: 'Arturo Toscanini|Wilhelm Furtwängler|Bruno Walter|Otto Klemperer|Karl Böhm|Carlos Kleiber|Sergiu Celibidache|Jewgenyij Mravinszkij|Kyrill Kondrasin|Mariss Jansons'
    }
  },
  {
    id: 'kr3_kviz_tarsadalmi_mozgalom',
    group: 'kviz',
    topicTag: 'Történelem',
    prompt: 'Fontos társadalmi vagy kulturális mozgalom',
    hint: 'Pl. Szüfrazsett, polgárjogi mozgalom, ökológia',
    person: false,
    wikiHints: ['társadalmi mozgalmak', 'kulturális mozgalmak', 'polgárjogi mozgalom', 'történelmi mozgalmak'],
    enWikiHints: ['social movement', 'cultural movement', 'civil rights movement'],
    tiers: {
      1: 'szüfrazsett|polgárjogi mozgalom|feminizmus|környezetvédelem|hippi|pacifizmus|munkásmozgalom|humanizmus|reneszánsz|felvilágosodás',
      2: 'reformáció|ellenreformáció|abolíció|antiszemitizmus ellenes mozgalom|zöld mozgalom|beatnemzedék|punk|hiphop|szolidaritás|diákmozgalom',
      3: 'bauhaus|dadaizmus|szürrealizmus|futurizmus|impresszionizmus|expresszionizmus|szecesszió|romantika|klasszicizmus|naturalizmus',
      4: 'negritude|me too|black lives matter|arab tavasz|békemozgalom|nukleáris leszerelés|állatvédelem|veganizmus|fair trade|lassú mozgalom',
      5: 'chartizmus|luddizmus|szindikalizmus|anarchizmus|szövetkezeti mozgalom|esperantó mozgalom|temperancia mozgalom|szabadkőművesség|panszlávizmus|cionizmus',
      6: 'preraffaeliták|arts and crafts|de stijl|konstruktivizmus|szuprematizmus|fluxus|pop art|konceptuális művészet|land art|street art',
      7: 'sturm und drang|junges deutschland|vörös gárda|may 68|prágai tavasz|szamizdat mozgalom|zöldövezet mozgalom|anti-apartheid|szatjágraha|swadeshi'
    }
  },
  {
    id: 'kr3_kviz_emberi_jog_fogalom',
    group: 'kviz',
    topicTag: 'Jog',
    prompt: 'Emberi jogi vagy alkotmányos alapjog',
    hint: 'Pl. Szólásszabadság, vallásszabadság, választójog',
    person: false,
    wikiHints: ['emberi jogok', 'alkotmányos alapjogok', 'alapvető jogok', 'nemzetközi jog'],
    enWikiHints: ['human rights', 'constitutional right', 'fundamental freedom'],
    tiers: {
      1: 'szólásszabadság|vallásszabadság|választójog|élethez való jog|tulajdonjog|egyenlőség|magánszféra|szabad mozgás|gyülekezési jog|oktatáshoz való jog',
      2: 'sajtószabadság|lelkiismereti szabadság|egyesülési jog|sztrájkjog|munkához való jog|egészséghez való jog|társadalombiztosítás|tisztességes eljárás|menekültjog|petíciós jog',
      3: 'adatvédelem|információszabadság|véleménynyilvánítás|művészi szabadság|tudomány szabadsága|vállalkozás szabadsága|fogyasztóvédelem|gyermekjogok|női jogok|fogyatékosjogok',
      4: 'hátrányos megkülönböztetés tilalma|kínzás tilalma|rabszolgaság tilalma|halálbüntetés tilalma|visszaható hatály tilalma|ártatlanság vélelme|jogorvoslathoz való jog|védelemhez való jog|kétfokú eljárás|nemzeti kisebbségi jog',
      5: 'önrendelkezési jog|birtokjog|öröklési jog|családi élethez való jog|házasságkötési jog|szociális biztonság|pihenéshez való jog|tiszta környezethez való jog|fejlődéshez való jog|békéhez való jog',
      6: 'habeas corpus|ne bis in idem|nulla poena sine lege|pacta sunt servanda|audiatur et altera pars|jogbiztonság|jogállamiság|hatalommegosztás|alkotmányosság|népképviselet',
      7: 'univerzális joghatóság|non-refoulement|diplomáciai menedék|szupranacionális védelem|közérdekű adat|közhatalmi felelősség|szubszidiaritás|arányosság elve|szükségesség elve|lényeges tartalom garanciája'
    }
  },
  {
    id: 'kr3_kviz_bunteto_jogi_fogalom',
    group: 'kviz',
    topicTag: 'Jog',
    prompt: 'Büntetőjogi vagy bírósági fogalom',
    hint: 'Pl. Esküdtszék, fellebbezés, ítélet, védőügyvéd',
    person: false,
    wikiHints: ['büntetőjog', 'bírósági eljárás', 'büntetőeljárás', 'igazságszolgáltatás'],
    enWikiHints: ['criminal law', 'courtroom term', 'legal procedure'],
    tiers: {
      1: 'esküdtszék|fellebbezés|ítélet|védőügyvéd|ügyész|bíró|vádlott|tanú|börtön|büntetés',
      2: 'bizonyíték|vallomás|tárgyalás|letartóztatás|óvadék|felfüggesztett|életfogytiglan|pénzbírság|felmentés|bűncselekmény',
      3: 'vádirat|nyomozás|házkutatás|elfogatóparancs|szembesítés|szakértő|igazságügyi|kárpótlás|jogorvoslat|jogerő',
      4: 'elévülés|visszaeső|bűnrészesség|bujtatás|előre megfontolt|gondatlanság|szándékosság|jogos védelem|végszükség|kényszer',
      5: 'felbujtó|bűnsegéd|tettes|társtettes|kísérlet|előkészület|halmazat|folytatólagos|üzletszerű|kegyelem',
      6: 'amnesztia|perújítás|felülvizsgálat|előzetes letartóztatás|bűnügyi felügyelet|házi őrizet|közérdekű munka|foglalkozástól eltiltás|kitiltás|kiutasítás',
      7: 'imputabilitás|kóros elmeállapot|dolo éventuel|culpa|aberratio ictus|corpus delicti|alibi|perfelvétel|vádelejtés|pótmagánvád'
    }
  },
  {
    id: 'kr3_kviz_diplomacia_fogalom',
    group: 'kviz',
    topicTag: 'Társadalom',
    prompt: 'Diplomáciai vagy külpolitikai fogalom',
    hint: 'Pl. Nagykövetség, vízum, szankció, béketárgyalás',
    person: false,
    wikiHints: ['diplomácia', 'külpolitika', 'nemzetközi kapcsolatok', 'diplomáciai fogalmak'],
    enWikiHints: ['diplomacy', 'foreign policy', 'international relations'],
    tiers: {
      1: 'nagykövetség|vízum|szankció|béketárgyalás|konzulátus|nagykövet|útlevél|határ|szerződés|szövetség',
      2: 'csúcstalálkozó|konzul|attasé|diplomata|protokoll|mentelmi jog|embargó|ratifikáció|vétó|mediáció',
      3: 'détente|kompromisszum|ultimátum|hadüzenet|fegyverszünet|kapituláció|megbízólevél|akkreditáció|kiutasítás|persona non grata',
      4: 'bilaterális|multilaterális|szupranacionális|geopolitika|realpolitika|puha erő|kemény erő|elrettentés|semlegesség|el nem kötelezett',
      5: 'diplomáciai futár|diplomáciai postazsák|konzuli védelem|agrement|exequatur|note verbale|jegyzék|aide-mémoire|communiqué|deklaráció',
      6: 'extraterritorialitás|de facto|de jure|casus belli|status quo|modus vivendi|quid pro quo|rapprochement|entente|hegemonia',
      7: 'chargé d’affaires|pleni potentiarius|parafálás|deponálás|kollúzió|shuttle diplomacy|track two|ostpolitik|balance of power|thucydides trap'
    }
  },
  {
    id: 'kr3_kviz_penz_befektetes_fogalom',
    group: 'kviz',
    topicTag: 'Gazdaság',
    prompt: 'Pénzügyi vagy tőzsdei fogalom',
    hint: 'Pl. Részvény, kötvény, osztalék, infláció, árfolyam',
    person: false,
    wikiHints: ['pénzügy', 'tőzsde', 'befektetés', 'makrogazdaság'],
    enWikiHints: ['finance term', 'stock market', 'investment concept'],
    tiers: {
      1: 'részvény|kötvény|osztalék|infláció|árfolyam|kamat|hitel|bank|tőzsde|valuta',
      2: 'deviza|befektetési alap|ETF|index|hozam|kockázat|portfólió|likviditás|defláció|recesszió',
      3: 'GDP|bruttó|nettó|amortizáció|mérleg|cash flow|nyereség|veszteség|tőke|eszköz',
      4: 'forrás|opció|határidős ügylet|derivatíva|shortolás|tőkeáttétel|fedezet|bika piac|medve piac|volatilitás',
      5: 'dividend|IPO|blue chip|spekuláció|arbitrázs|hedging|diverzifikáció|kamatláb|alapkamat|monetáris politika',
      6: 'fiskális politika|államháztartás|hiány|többlet|adósság|kockázati tőke|angyalbefektető|insider trading|kapitalizáció|árbevétel',
      7: 'EBITDA|P/E mutató|ROE|ROA|diszkontráta|nettó jelenérték|belső megtérülési ráta|spread|yield curve|quantitatív lazítás'
    }
  },
  {
    id: 'kr3_kviz_kereskedelem_tortenet',
    group: 'kviz',
    topicTag: 'Történelem',
    prompt: 'Híres történelmi kereskedelmi útvonal vagy árucikk',
    hint: 'Pl. Selyemút, fűszerkereskedelem, Hanza-szövetség',
    person: false,
    wikiHints: ['kereskedelmi útvonalak', 'történelmi kereskedelem', 'gazdaságtörténet', 'hanza szövetség'],
    enWikiHints: ['trade route', 'history of trade', 'historical commodity'],
    tiers: {
      1: 'Selyemút|fűszerkereskedelem|Hanza-szövetség|borostyánút|selyem|bors|arany|ezüst|só|tea',
      2: 'háromszög-kereskedelem|karaván|rabszolga-kereskedelem|kávé|cukor|gyapot|porcelán|tömjén|szőrme|réz',
      3: 'föníciai kereskedelem|velencei kereskedelem|genovai kereskedelem|kelet-indiai társaság|nyugat-indiai társaság|tömjénút|teaút|sóút|borostyán|fahéj',
      4: 'szegfűszeg|szerecsendió|sáfrány|indigó|bíbor|elefántcsont|obszidián|ón|lapis lazuli|mirha',
      5: 'transzszaharai kereskedelem|fűszer-szigetek|szuez|malakka-szoros|hormuzi-szoros|gibraltár|boszporusz|dardanellák|panama-csatorna|balti-kereskedelem',
      6: 'manilla-galleon|szabad kikötő|kereskedelmi céh|vásár|szövetkezet|közvetítő kereskedelem|merkantilizmus|bullionizmus|szövet|damaszt',
      7: 'vásárjog|harmincadvám|számolás|váltólevél|szövetcéh|levantai kereskedelem|nyugati-szaharai|baktriai|szogd|varég-görög út'
    }
  },
  {
    id: 'kr3_kviz_vilag_fovaros_eu_szomszed',
    group: 'kviz',
    topicTag: 'Földrajz',
    prompt: 'Európai város, amely nem főváros, mégis világhírű',
    hint: 'Pl. Barcelona, München, Velence, Milánó, Zürich',
    person: false,
    wikiHints: ['európai városok', 'nagyvárosok európában', 'híres városok', 'turisztikai célpontok'],
    enWikiHints: ['european city', 'non-capital city', 'famous city in europe'],
    tiers: {
      1: 'Barcelona|München|Velence|Milánó|Zürich|Firenze|Hamburg|Frankfurt|Manchester|Liverpool',
      2: 'Lyon|Marseille|Nizza|Salzburg|Innsbruck|Nápoly|Torino|Sevilla|Valencia|Bilbao',
      3: 'Köln|Stuttgart|Düsseldorf|Lipcse|Drezda|Genf|Bázel|Bologna|Verona|Pisa',
      4: 'Krakkó|Gdańsk|Wrocław|Brno|Kassa|Graz|Linz|Antwerpen|Brugge|Gent',
      5: 'Rotterdam|Eindhoven|Utrecht|Glasgow|Edinburgh|Birmingham|Bristol|Oxford|Cambridge|Toulouse',
      6: 'Bordeaux|Strasbourg|Lille|Porto|Málaga|Granada|Toledo|Cordoba|Göteborg|Malmö',
      7: 'Aarhus|Bergen|Trondheim|Tampere|Turku|Thesszaloniki|Dubrovnik|Split|Kolozsvár|Temesvár'
    }
  },
  {
    id: 'kr3_kviz_foldrajzi_rekord',
    group: 'kviz',
    topicTag: 'Földrajz',
    prompt: 'Földrajzi rekordot tartó hely vagy jelenség',
    hint: 'Pl. Mount Everest, Mariana-árok, Bajkál-tó, Szahara',
    person: false,
    wikiHints: ['földrajzi rekordok', 'világrekord helyek', 'természeti rekordok', 'szélsőséges helyek'],
    enWikiHints: ['geographical record', 'extreme points of earth', 'world record place'],
    tiers: {
      1: 'Mount Everest|Mariana-árok|Bajkál-tó|Szahara|Nílus|Amazonas|Csendes-óceán|Holt-tenger|Angel-vízesés|Grönland',
      2: 'K2|Antarktisz|Halál-völgy|Atacama-sivatag|Góbi-sivatag|Viktória-vízesés|Niagara-vízesés|Kaszpi-tenger|Felső-tó|Titicaca-tó',
      3: 'Mauna Kea|Chimborazo|Challenger-mélység|Ojmjakon|Mawsynram|Cherrapunji|Atoll|Nagy-korallzátony|Grand Canyon|Andok',
      4: 'Himalája|Közép-atlanti hátság|Szunda-árok|Puerto Rico-árok|Danakil-mélyföld|Vostok-állomás|El Azizia|Tengiz-tó|Tanganyika-tó|Viktória-tó',
      5: 'Aconcagua|Denali|Kilimandzsáró|Elbrusz|Vinson Massif|Puncak Jaya|Kongó|Jangce|Mississippi|Duna',
      6: 'Dallol|Altiplano|Pamír|Tibet|Tibeti-fennsík|Bering-szoros|Drake-átjáró|Magellán-szoros|Bay of Fundy|Dover-i szoros',
      7: 'Ojos del Salado|Mount Lamlam|Lago Argentino|Lago O’Higgins|Salto del Ángel|Tugela|Krubera-barlang|Veryovkina-barlang|Mammoth Cave|Son Doong'
    }
  },
  {
    id: 'kr3_kviz_nemzeti_szimbolum_vilag',
    group: 'kviz',
    topicTag: 'Kultúra',
    prompt: 'Egy ország híres nemzeti szimbóluma vagy jelképe',
    hint: 'Pl. Juharlevél, kenguru, Eiffel-torony, tulipán',
    person: false,
    wikiHints: ['nemzeti szimbólumok', 'országok jelképei', 'nemzeti jelképek', 'állami szimbólumok'],
    enWikiHints: ['national symbol', 'country emblem', 'cultural icon'],
    tiers: {
      1: 'juharlevél|kenguru|Eiffel-torony|tulipán|fehérfejű rétisas|szabadság-szobor|big ben|kolosszeum|piramis|panda',
      2: 'fujijama|cseresznyevirág|lóhere|sárkány|lótusz|szélmalom|szfinx|parthenón|akropolisz|krisztus-szobor',
      3: 'kivi|koala|tölgyfa|rózsa|bogáncs|póréhagyma|liliom|sasmadár|oroszlán|bika',
      4: 'szarvas|medve|farkas|kecske|teve|elefánt|tigris|páva|hattyú|gólya',
      5: 'fából készült papucs|báró|korona|kettős kereszt|hárfa|ágaskodó ló|pajzs|nap|félhold|csillag',
      6: 'tánc|kard|zászló|pálmafa|cédrus|olajfa|bambusz|hibiszkusz|protea|orchidea',
      7: 'quipu|kondor|lláma|jaguár|emú|kacsacsőrű emlős|tapír|szumátrai tigris|komodói sárkány|garuda'
    }
  },
  {
    id: 'kr3_kviz_hagyomanyos_ruha_vilag',
    group: 'kviz',
    topicTag: 'Kultúra',
    prompt: 'Hagyományos nemzeti viselet a világból',
    hint: 'Pl. Kimonó, kilt, szári, dirndl, sombrero',
    person: false,
    wikiHints: ['nemzeti viseletek', 'hagyományos ruházat', 'népviselet', 'világ népeinek viselete'],
    enWikiHints: ['traditional clothing', 'national costume', 'folk dress'],
    tiers: {
      1: 'kimonó|kilt|szári|dirndl|sombrero|lederhosen|poncsó|uszánka|fez|turbán',
      2: 'csikós ruha|subák|ködmön|szűr|hanbok|qipao|cheongsam|kaftán|djellaba|burnusz',
      3: 'ao dai|sarong|batik|dashiki|kente|boubou|gúnya|agbada|babak|yukata',
      4: 'hakama|obi|toga|tunika|chiton|peplos|száricska|kurta|salwar kameez|dhoti',
      5: 'lungi|kandura|thobe|abaya|hijab|niqab|burka|csador|keffiyeh|shemagh',
      6: 'bavaria|tracht|bunad|gákti|huipil|rebozo|guayabera|pollera|traje de luces|mantilla',
      7: 'fustanella|opanak|szajn|kokosnik|szarafán|kaukázusi cserkeszka|papakha|deel|barong tagalog|kebaya'
    }
  },
  {
    id: 'kr3_kviz_hagyomanyos_hangszer_vilag',
    group: 'kviz',
    topicTag: 'Kultúra',
    prompt: 'Egy adott néphez vagy régióhoz kötődő hangszer',
    hint: 'Pl. Skótduda, szitár, didzseridu, balalajka',
    person: false,
    wikiHints: ['népi hangszerek', 'hagyományos hangszerek', 'világzenei hangszerek', 'magyar népi hangszerek'],
    enWikiHints: ['traditional instrument', 'folk instrument', 'world music instrument'],
    tiers: {
      1: 'skótduda|szitár|didzseridu|balalajka|citera|tekerőlant|tárogató|tilinkó|pánsíp|bandoneon',
      2: 'ukulele|bándzsó|mandolin|buzuki|ud|tablá|koto|samiszen|erhu|djembe',
      3: 'kalimba|marimba|xilofon|hang|gong|konga|bongó|kasztanyetta|harmonika|cimbalom',
      4: 'koboz|töröksíp|furulya|duda|doromb|kürt|bőgő|hegedű|brácsa|dob',
      5: 'biwa|shakuhachi|taiko|sitar|sarod|tanpura|bansuri|guzheng|pipa|dizi',
      6: 'kora|ngoni|balafon|mbira|berimbau|cuatro|charango|quena|zampoña|tumbi',
      7: 'nyckelharpa|hardingfele|kantele|gusle|gadulka|kaval|zurna|ney|baglama|saz'
    }
  },
  {
    id: 'kr3_kviz_okori_esemeny',
    group: 'kviz',
    topicTag: 'Történelem',
    prompt: 'Ókori történelmi esemény vagy korszak',
    hint: 'Pl. Pun háborúk, olimpiai játékok, piramisok építése',
    person: false,
    wikiHints: ['ókori történelem', 'ókori események', 'ókor korszakai', 'ókori háborúk'],
    enWikiHints: ['ancient history', 'ancient event', 'classical antiquity'],
    tiers: {
      1: 'pun háborúk|olimpiai játékok|piramisok építése|trójai háború|görög-perzsa háborúk|marathóni csata|thermopülai csata|pompeji pusztulása|róma alapítása|nyugatrómai birodalom bukása',
      2: 'peloponnészoszi háború|szalamiszi csata|cannaei csata|zámai csata|rubicon átlépése|caesar meggyilkolása|alexandriai könyvtár|hanno utazása|hellenizmus|római köztársaság',
      3: 'római császárkor|principátus|dominátus|pax romana|spartacus-felkelés|gall háborúk|actiumi csata|milviusi hídi csata|milánói ediktum|constantinopolis alapítása',
      4: 'szalami|babiloni fogság|perzsa birodalom|nagy sándor hadjárata|gaudamela|isszosz|granikosz|mükénéi kor|minószi kor|sötét kor',
      5: 'archaikus kor|klasszikus kor|óbirodalom|középbirodalom|újbirodalom|szummer kor|akkád birodalom|asszír birodalom|újbabiloni birodalom|római királyság',
      6: 'sulla diktatúrája|gracchusok reformja|első triumvirátus|második triumvirátus|teutoburgi csata|hadrianus fala|bar kochba felkelés|diocletianus reformja|hun invázió|hadrianopolisi csata',
      7: 'pó háborúk|diadokhoszok háborúja|lamiái háború|szamnisz háborúk|pürrhoszi háború|mithridatészi háborúk|szociális háború|catalaunumi csata|ravennai|alaliai csata'
    }
  },
  {
    id: 'kr3_kviz_kozepkori_felfedezes_talalmany',
    group: 'kviz',
    topicTag: 'Történelem',
    prompt: 'Középkori találmány vagy újítás',
    hint: 'Pl. Iránytű, lőpor, szemüveg, szélmalom, óra',
    person: false,
    wikiHints: ['középkori találmányok', 'technikatörténet', 'középkori tudomány', 'újítások a középkorban'],
    enWikiHints: ['medieval invention', 'history of technology', 'middle ages innovation'],
    tiers: {
      1: 'iránytű|lőpor|szemüveg|szélmalom|óra|nyomtatás|papír|kengyel|patkó|eke',
      2: 'könyvnyomtatás|vízimalom|hajtókar|fogaskerék|ágyú|puska|számszeríj|hosszúíj|karavella|kormányrúd',
      3: 'kémény|üvegablak|ólomüveg|tükör|kotta|hangjegyírás|egyetem|bank|váltó|tőzsde',
      4: 'szélkakas|homokóra|napóra|mechanikus óra|harang|szappan|alkohol|desztilláció|parfüm|kávé',
      5: 'rokkak|szövőszék|festék|zománc|porcelán|selyem|gyapjú|vászon|kender|len',
      6: 'gótika|támpillér|támív|keresztboltozat|rózsaablak|torony|csigalépcső|kút|csatorna|kőhíd',
      7: 'astrolábium|szextáns|oktáns|kvadráns|camber|trebuchet|onager|mangonel|ballista|sáncárok'
    }
  },
  {
    id: 'kr3_kviz_ipari_forradalom',
    group: 'kviz',
    topicTag: 'Történelem',
    prompt: 'Az ipari forradalom találmánya vagy fogalma',
    hint: 'Pl. Gőzgép, szövőszék, vasút, gyár, szénbányászat',
    person: false,
    wikiHints: ['ipari forradalom', 'technikai fejlődés', 'gőzgép', 'gyáripar'],
    enWikiHints: ['industrial revolution', 'steam engine', 'industrialization'],
    tiers: {
      1: 'gőzgép|szövőszék|vasút|gyár|szénbányászat|mozdony|távíró|gőzhajó|vas|acél',
      2: 'telefon|villanykörte|dinamó|generátor|motor|automobil|szalagmunka|urbanizáció|proletariátus|kapitalizmus',
      3: 'fonógép|spinning jenny|water frame|bessemer-eljárás|gázvilágítás|petróleum|kőolaj|aszfalt|beton|távbeszélő',
      4: 'gőzkalapács|hidraulikus prés|esztergapad|marógép|fúrógép|szivattyú|kazán|dugattyú|szelepek|lendkerék',
      5: 'csatornahálózat|kőszén|koksz|vasérc|nyersvas|hengerlés|öntöde|kohó|textilipar|bánya',
      6: 'luddizmus|munkáskérdés|szakszervezet|sztrájk|gyermekmunka|nyolcórás munkanap|tőke|beruházás|részvénytársaság|túltermelés',
      7: 'siemens-martin kemence|bessemer-acél|puddling|jacquard-szövőszék|watt-gőzgép|newcomen-gőzgép|morse-távíró|gramofon|fotográfia|mozgókép'
    }
  },
  {
    id: 'kr3_kviz_ur_technologia_eszkoz',
    group: 'kviz',
    topicTag: 'Csillagászat',
    prompt: 'Űrutazáshoz kapcsolódó jármű vagy eszköz',
    hint: 'Pl. Űrruha, holdkomp, műhold, marsjáró, hordozórakéta',
    person: false,
    wikiHints: ['űrtechnológia', 'űreszközök', 'űrhajózás', 'műholdak'],
    enWikiHints: ['spacecraft', 'space technology', 'space exploration tool'],
    tiers: {
      1: 'űrruha|holdkomp|műhold|marsjáró|hordozórakéta|űrállomás|űrsikló|űrhajó|rakéta|kapszula',
      2: 'űrtávcső|napelem|hőpajzs|ejtőernyő|dokkoló|szkafander|holdjáró|űrszonda|bolygójáró|parabolatükör',
      3: 'visszatérő egység|fokozat|hajtómű|üzemanyagtartály|giroszkóp|érzékelő|antenna|kamera|rádióadó|fedélzeti számítógép',
      4: 'zsilip|mentőkabin|katapult|manőverező fúvóka|ionhajtómű|napelemtábla|akkumulátor|hűtőrendszer|oxigéntartály|szűrőrendszer',
      5: 'lander|orbiter|rover|flyby szonda|impact szonda|CubeSat|kommunikációs műhold|meteorológiai műhold|felderítő műhold|navigációs műhold',
      6: 'kormányfúvóka|aerobrake|gravitációs parittya|hőszabályzó|mikrometeorit-pajzs|életfenntartó rendszer|széndioxid-elnyelő|vízvisszanyerő|űrkajüt|manipulátorkar',
      7: 'reaction wheel|star tracker|sun sensor|magnetorquer|bipropellant|monopropellant|solid booster|fairing|escape tower|heat pipe'
    }
  },
  {
    id: 'kr3_kviz_meteorologia_eszkoz',
    group: 'kviz',
    topicTag: 'Tudomány',
    prompt: 'Meteorológiai műszer vagy időjárási fogalom',
    hint: 'Pl. Barométer, szélzsák, csapadékmérő, front',
    person: false,
    wikiHints: ['meteorológia', 'időjárási fogalmak', 'meteorológiai műszerek', 'éghajlattan'],
    enWikiHints: ['meteorology instrument', 'weather concept', 'atmospheric science'],
    tiers: {
      1: 'barométer|szélzsák|csapadékmérő|front|hőmérő|szélirányjelző|páratartalom|légnyomás|felhő|szél',
      2: 'anemométer|higrométer|hidegfront|melegfront|ciklon|anticiklon|radar|műhold|előrejelzés|vihar',
      3: 'okkuziós front|izzobar|izoterma|széllökés|csapadék|köd|pára|dér|zúzmara|harmat',
      4: 'tornádó|hurrikán|tájfun|villám|mennydörgés|jégeső|havazás|szitálás|zápor|zivatar',
      5: 'rádiószonda|időjárási léggömb|műholdkép|doppler-radar|páraképződés|kondenzáció|inversió|szélnyírás|jet stream|monszun',
      6: 'passzát|nyugati szél|főn|bóra|misztrál|sirokkó|hőhullám|hideghullám|szárazság|aszály',
      7: 'pszichrométer|aktinométer|piranométer|szolárigráf|ceilométer|barográf|termográf|higrográf|ombrométer|pluviográf'
    }
  }
);
window.MEDDIG_CATEGORIES.push(
  {
    id: 'kr3_kviz_tengeri_okoszisztema',
    group: 'kviz',
    topicTag: 'Természet',
    prompt: 'Tengeri élőhely vagy óceáni jelenség',
    hint: 'Pl. Korallzátony, árapály, tengeráramlat, mélytenger',
    person: false,
    wikiHints: ['tengeri ökoszisztéma', 'óceánográfia', 'tengeri élőhelyek', 'óceáni jelenségek'],
    enWikiHints: ['marine ecosystem', 'ocean phenomenon', 'oceanography'],
    tiers: {
      1: 'korallzátony|árapály|tengeráramlat|mélytenger|tengerpart|sziget|öböl|szoros|lagúna|atoll',
      2: 'mangrove|hínárerdő|self|kontinentális lejtő|óceáni árok|tengerfenék|hullám|cunami|vihar|sósvíz',
      3: 'dagály|apály|golf-áramlat|humboldt-áramlat|kuroshio|el niño|la niña|plankton|nektón|bentosz',
      4: 'fótikus zóna|afótikus zóna|pelágikus zóna|abisszális zóna|hadális zóna|torkolat|delta|fjord|sziklazátony|homokpad',
      5: 'hidrotermális kürtő|fekete füstölő|hideg szivárgás|tengeri hó|biolumineszcencia|upwelling|downwelling|termoklin|haloklin|piknoklin',
      6: 'sargasso-tenger|korallfehéredés|vörös árapály|algavirágzás|oxigénminimum-zóna|holtzóna|savasodás|tengeri szikla|tengeri barlang|tengeri fű',
      7: 'ekman-spirál|coriolis-hatás|gyre|thermohalin keringés|szubdukciós árok|óceánközépi hátság|guyot|seamount|brine pool|methane hydrate'
    }
  },
  {
    id: 'kr3_kviz_noveny_orvosi_hasznalat',
    group: 'kviz',
    topicTag: 'Biológia',
    prompt: 'Ismert gyógynövény vagy természetgyógyászati alapanyag',
    hint: 'Pl. Kamilla, aloe vera, gyömbér, ginzeng, levendula',
    person: false,
    wikiHints: ['gyógynövények', 'fitoterápia', 'természetgyógyászat', 'gyógyhatású növények'],
    enWikiHints: ['medicinal plant', 'herbal medicine', 'healing herb'],
    tiers: {
      1: 'kamilla|aloe vera|gyömbér|ginzeng|levendula|csalán|hársfa|menta|zsálya|körömvirág',
      2: 'fokhagyma|kurkuma|csipkebogyó|bodza|echinacea|orbáncfű|citromfű|macskagyökér|édesgyökér|ánizs',
      3: 'cickafark|pitypang|borsmenta|kakukkfű|rozmaring|bazsalikom|oregánó|fahéj|szegfűszeg|kömény',
      4: 'édeskömény|pásztortáska|lándzsás útifű|zsurló|diólevél|szederlevél|málnalevél|fekete áfonya|goji bogyó|homoktövis',
      5: 'máriatövis|ginkgo biloba|aranyvessző|kálmos|angelikagyökér|tárnics|üröm|fagyöngy|boróka|fűzfakéreg',
      6: 'ashwagandha|rhodiola|szúrós gyöngyajak|galagonya|vadgesztenye|árnika|fekete nadálytő|kőrisfakéreg|kutyabenge|szénafű',
      7: 'boswellia|szibériai ginzeng|astragalus|schisandra|gotu kola|bacopa|maca|spirulina|chlorella|reishi gomba'
    }
  },
  {
    id: 'kr3_kviz_allati_vedekezes',
    group: 'kviz',
    topicTag: 'Biológia',
    prompt: 'Állatok védekezési vagy vadászati stratégiája',
    hint: 'Pl. Álcázás, mimikri, méreg, páncél, hibernálás',
    person: false,
    wikiHints: ['állati védekezés', 'álcázás', 'mimikri', 'ragadozás'],
    enWikiHints: ['animal defense mechanism', 'hunting strategy', 'camouflage'],
    tiers: {
      1: 'álcázás|mimikri|méreg|páncél|hibernálás|menekülés|harapás|karmolás|tüske|szarvak',
      2: 'rejtőszín|figyelmeztető szín|csoportosulás|rajzás|csapda|háló|lesből támadás|üldözés|echolokáció|bűzmirigy',
      3: 'tetszhalál|farokledobás|tintakilövellés|áramütés|felfújódás|összegömbölyödés|ásás|fára mászás|repülés|úszás',
      4: 'szagjelölés|hangadás|fénykibocsátás|biolumineszcencia|kémiai védekezés|mechanikai védekezés|viselkedéses védekezés|falkavadászat|együttműködés|parazitizmus',
      5: 'aposematizmus|kriptizmus|batesi mimikri|mülleri mimikri|autotomia|regeneráció|thanatosis|mobbing|distraction display|fészkelőhely-védés',
      6: 'esztiváció|torpor|téli álom|nyári álom|migratio|vándorlás|szimbiózis|kommentálizmus|mutualizmus|kleptoparazitizmus',
      7: 'countershading|disruptive coloration|masquerade|aggressive mimicry|drop-tail|venom spitting|bioacoustics|electrolocation|thermoreception|magnetoreception'
    }
  },
  {
    id: 'kr3_kviz_allat_szaporodas_fejlodes',
    group: 'kviz',
    topicTag: 'Biológia',
    prompt: 'Állattanhoz kapcsolódó fogalom vagy életciklus-szakasz',
    hint: 'Pl. Lárva, báb, vedlés, vándorlás, költés',
    person: false,
    wikiHints: ['állattan', 'egyedfejlődés', 'szaporodásbiológia', 'életciklus'],
    enWikiHints: ['zoology term', 'animal life cycle', 'animal reproduction'],
    tiers: {
      1: 'lárva|báb|vedlés|vándorlás|költés|tojás|ikra|fióka|kölyök|imágó',
      2: 'átalakulás|kikelés|szoptatás|párzás|udvarlás|fészekrakás|téli álom|násztánc|szaporodás|utódgondozás',
      3: 'ebihal|hernyó|gubó|nimfa|zigóta|embrió|magzat|ivarsejt|megtermékenyítés|petesejt',
      4: 'hímivarsejt|ovipar|vivipar|ovovivipar|kloáka|placenta|erszény|tejmirigy|fészekhagyó|fészeklakó',
      5: 'teljes átalakulás|átváltozás|kifejlés|szűznemzés|hermaphroditizmus|ivartalan szaporodás|ivaros szaporodás|osztódás|bimbózás|regeneráció',
      6: 'poligámia|monogámia|poliginia|poliandria|fajtárs|szexuális dimorfizmus|nászruha|dörzsölés|területjelölés|dominancia',
      7: 'neoténia|paedomorfózis|diapauza|metagenezis|alternáló nemzedék|amnióta|anamnióta|blastula|gastrula|organogenezis'
    }
  },
  {
    id: 'kr3_kviz_kornyezetvedelem_megoldas',
    group: 'kviz',
    topicTag: 'Környezet',
    prompt: 'Környezetvédelmi technológia vagy fenntartható megoldás',
    hint: 'Pl. Újrahasznosítás, komposztálás, elektromos autó',
    person: false,
    wikiHints: ['környezetvédelem', 'fenntarthatóság', 'megújuló energia', 'zöld technológia'],
    enWikiHints: ['environmental technology', 'sustainable solution', 'green tech'],
    tiers: {
      1: 'újrahasznosítás|komposztálás|elektromos autó|napelem|szélturbina|szelektív hulladékgyűjtés|kerékpározás|tömegközlekedés|víztisztítás|erdőtelepítés',
      2: 'hőszivattyú|szigetelés|LED világítás|biogáz|biomassza|vízerőmű|geotermikus energia|esővízgyűjtés|csepegtető öntözés|passzívház',
      3: 'hulladékcsökkentés|újrafelhasználás|javítás|zero waste|körforgásos gazdaság|zöldtető|vertikális kert|hidrogénautó|üzemanyagcella|bioüzemanyag',
      4: 'szén-dioxid megkötés|levegőtisztítás|katalizátor|részecskeszűrő|szennyvízkezelés|biológiai tisztítás|fitoremediáció|bioremediáció|talajvédelem|ökológiai gazdálkodás',
      5: 'okoshálózat|energiatárolás|akkumulátorpark|okosotthon|energiatanúsítvány|karbonsemlegesség|nettó zéró|fair trade|helyi termék|rövid ellátási lánc',
      6: 'permakultúra|agroerdészet|regeneratív mezőgazdaság|műanyagtilalom|lebomló csomagolás|visszaváltható palack|közösségi autó|telekocsi|távmunka|papírmentes iroda',
      7: 'life cycle assessment|cradle to cradle|carbon capture|direct air capture|agrivoltaics|tidal energy|wave energy|green hydrogen|circular design|eco-labeling'
    }
  },
  {
    id: 'kr3_kviz_klimavaltozas_fogalom',
    group: 'kviz',
    topicTag: 'Környezet',
    prompt: 'Klímaváltozással kapcsolatos tudományos fogalom',
    hint: 'Pl. Üvegházhatás, szénlábnyom, ózonréteg, gleccserolvadás',
    person: false,
    wikiHints: ['klímaváltozás', 'globális felmelegedés', 'üvegházhatás', 'éghajlatváltozás'],
    enWikiHints: ['climate change', 'global warming', 'climate science'],
    tiers: {
      1: 'üvegházhatás|szénlábnyom|ózonréteg|gleccserolvadás|globális felmelegedés|szén-dioxid|metán|aszály|tengerszint-emelkedés|hőhullám',
      2: 'üvegházhatású gáz|emisszió|kibocsátás|karbonsemlegesség|erdőtűz|elsivatagosodás|permafroszt|óceánsavasodás|korallfehéredés|extrém időjárás',
      3: 'albedó|kibocsátáskereskedelem|párizsi egyezmény|kioói jegyzőkönyv|IPCC|klímamodell|vízlábnyom|ökológiai lábnyom|erdőirtás|fosszilis tüzelőanyag',
      4: 'szénkivonás|karbonelnyelő|visszacsatolás|fordulópont|tipping point|éghajlati zóna|átlaghőmérséklet|anomália|szárazság|árvíz',
      5: 'metánkibocsátás|dinitrogén-oxid|fluorozott gázok|CFC|aeroszol|sugárzási kényszer|termikus tágulás|jégolvadás|sarkvidéki erősödés|jet stream lassulás',
      6: 'alkalmazkodás|mitigáció|klímaigazságosság|klímamenekült|zöld átmenet|dekarbonizáció|szénadó|kvóta|offset|nettó zéró',
      7: 'radiative forcing|equilibrium climate sensitivity|transient climate response|carbon budget|representative concentration pathway|shared socioeconomic pathway|cryosphere|paleoclimatology|proxy data|ice core'
    }
  },
  {
    id: 'kr3_kviz_epiteszeti_anyag_korszak',
    group: 'kviz',
    topicTag: 'Építészet',
    prompt: 'Hagyományos vagy modern építőanyag',
    hint: 'Pl. Beton, üveg, acél, tégla, vályog, márvány',
    person: false,
    wikiHints: ['építőanyagok', 'építészet', 'építőipar', 'hagyományos építőanyag'],
    enWikiHints: ['building material', 'construction material', 'architecture material'],
    tiers: {
      1: 'beton|üveg|acél|tégla|vályog|márvány|fa|kő|vas|gipszkarton',
      2: 'vasbeton|gránit|mészkő|homokkő|homok|kavics|cement|mész|habarcs|vakolat',
      3: 'alumínium|réz|cink|ólom|bádoglemez|cserép|pala|zsindely|nád|szalma',
      4: 'ytong|pórusbeton|bámusz|parafa|kenderbeton|üveggyapot|kőzetgyapot|polisztirol|nikecell|bitumen',
      5: 'terrazzo|travertin|bazalt|andezit|gneisz|porcelán|kerámia|grés|linóleum|vinil',
      6: 'epoxi|szilikon|poliuretán|polikarbonát|plexi|kompozit|karbonszál|üvegszál|laminátum|furnér',
      7: 'aerogél|transzparens beton|öntisztuló üveg|membrán|ETFE|cor-ten acél|glulam|CLT|cross-laminated timber|rammed earth'
    }
  },
  {
    id: 'kr3_kviz_szinhazi_fogalom',
    group: 'kviz',
    topicTag: 'Művészet',
    prompt: 'Színházi vagy előadóművészeti szakkifejezés',
    hint: 'Pl. Kulissza, súgó, monológ, főpróba, díszlet',
    person: false,
    wikiHints: ['színházi fogalmak', 'előadóművészet', 'színházművészet', 'dramaturgia'],
    enWikiHints: ['theatre term', 'performing arts', 'stage terminology'],
    tiers: {
      1: 'kulissza|súgó|monológ|főpróba|díszlet|színpad|függöny|színész|rendező|premier',
      2: 'dialógus|jelenet|felvonás|kellék|jelmez|smink|világítás|hangosítás|nézőtér|páholy',
      3: 'prológus|epilógus|dráma|tragédia|komédia|tragikomédia|opera|operett|musical|balett',
      4: 'statiszta|ügyelő|dramaturg|díszlettervező|jelmeztervező|koreográfus|karmester|színlap|repertoár|bérlet',
      5: 'rivalda|zsinórpadlás|süllyesztő|forgószínpad|zsöllye|karzat|előcsarnok|öltöző|olvasópróba|bejárópróba',
      6: 'improvizáció|pantomim|katarzis|expozíció|bonyodalom|tetőpont|kifejlet|félre|aparté|deus ex machina',
      7: 'proszcénium|orkesztra|szkéne|théatron|proszcéniumív|horizont|soffit|szpotlámpa|cyclorama|blockolás'
    }
  },
  {
    id: 'kr3_kviz_irodalom_alakok_okor',
    group: 'kviz',
    topicTag: 'Irodalom',
    prompt: 'Ókori szerző, filozófus vagy történész',
    hint: 'Pl. Homérosz, Szókratész, Platón, Arisztotelész, Hérodotosz',
    person: true,
    wikiHints: ['ókori filozófusok', 'ókori írók', 'ókori történészek', 'görög-római irodalom'],
    enWikiHints: ['ancient author', 'ancient philosopher', 'ancient historian'],
    tiers: {
      1: 'Homérosz|Szókratész|Platón|Arisztotelész|Hérodotosz|Szophoklész|Euripidész|Vergilius|Ovidius|Cicero',
      2: 'Aiszkhülosz|Arisztophanész|Thuküdidész|Xenophón|Plutarkhosz|Tacitus|Livius|Horatius|Seneca|Marcus Aurelius',
      3: 'Hésziodosz|Szapphó|Pindarosz|Diogenész|Epikurosz|Zénón|Püthagorasz|Hérakleitosz|Parmenidész|Démokritosz',
      4: 'Caesar|Suetonius|Sallustius|Catullus|Lucretius|Juvenalis|Martialis|Plautus|Terentius|Petronius',
      5: 'Polübiosz|Strabón|Pauszaniasz|Flavius Josephus|Euszebiosz|Ammianus Marcellinus|Appianosz|Arrianosz|Cassius Dio|Diodórosz',
      6: 'Anakreón|Alkaiosz|Arkhilokhosz|Menandrosz|Theokritosz|Kallimakhosz|Apollóniosz|Lükianosz|Plótinosz|Sextus Empiricus',
      7: 'Thalész|Anaximandrosz|Anaximenész|Empedoklész|Anaxagorasz|Gorgiasz|Prótagorasz|Iszokratész|Démoszthenész|Aiszkhinész'
    }
  },
  {
    id: 'kr3_kviz_logikai_hiba_fogalom',
    group: 'kviz',
    topicTag: 'Filozófia',
    prompt: 'Logikai vagy érvelési fogalom',
    hint: 'Pl. Paradoxon, szillogizmus, premissza, indukció',
    person: false,
    wikiHints: ['logika', 'érveléstechnika', 'logikai hibák', 'filozófiai fogalmak'],
    enWikiHints: ['logical fallacy', 'logic term', 'argumentation concept'],
    tiers: {
      1: 'paradoxon|szillogizmus|premissza|indukció|dedukció|következtetés|állítás|tagadás|ellentmondás|bizonyítás',
      2: 'axióma|tétel|hipotézis|dilemma|analógia|definíció|osztályozás|általánosítás|tautológia|cáfolat',
      3: 'ad hominem|szalmabáb|hamis dilemma|csúszós lejtő|körkörös érvelés|vörös hering|tekintélyre hivatkozás|többségre hivatkozás|tudatlanságra hivatkozás|személyeskedés',
      4: 'szükséges feltétel|elégséges feltétel|kontrapozíció|inverz|konverz|diszjunkció|konjunkció|implikáció|ekvivalencia|kvantor',
      5: 'abdukció|modus ponens|modus tollens|reductio ad absurdum|occam borotvája|hanlon borotvája|russell paradoxon|hazug paradoxon|szorités-paradoxon|zenón paradoxonjai',
      6: 'post hoc|cum hoc|non sequitur|petitio principii|tu quoque|ad baculum|ad misericordiam|ad populum|ad antiquitatem|ad novitatem',
      7: 'ignoratio elenchi|equivokáció|amfibolia|kompozíciós hiba|divíziós hiba|no true scotsman|moving the goalposts|begging the question|straw man|false equivalence'
    }
  },
  {
    id: 'kr3_kviz_tudos_szakterulet',
    group: 'kviz',
    topicTag: 'Tudomány',
    prompt: 'Tudományág vagy kutatási terület elnevezése',
    hint: 'Pl. Csillagászat, genetika, régészet, meteorológia',
    person: false,
    wikiHints: ['tudományágak', 'tudományterületek', 'természettudomány', 'társadalomtudomány'],
    enWikiHints: ['branch of science', 'scientific field', 'academic discipline'],
    tiers: {
      1: 'csillagászat|genetika|régészet|meteorológia|biológia|fizika|kémia|matematika|földrajz|történelem',
      2: 'pszichológia|szociológia|közgazdaságtan|jogtudomány|filozófia|nyelvészet|irodalomtudomány|orvostudomány|ökológia|geológia',
      3: 'botanika|zoológia|mikrobiológia|biokémia|biofizika|asztrofizika|kozmologia|kvantumfizika|informatika|statisztika',
      4: 'antropológia|etnológia|néprajz|pedagógia|politológia|pedológia|paleontológia|mineralógia|szeizmológia|vulkanológia',
      5: 'immunológia|virológia|neurológia|anatómia|élettan|szövettan|sejtbiológia|fejlődésbiológia|etológia|taxonónia',
      6: 'entomológia|ornitológia|ichtiológia|herpetológia|mikológia|limnológia|óceánográfia|hidrológia|klimatológia|speleológia',
      7: 'epistemológia|ontológia|hermeneutika|szemiotika|fenomenológia|esztétika|etika|numizmatika|heraldika|kodikológia'
    }
  },
  {
    id: 'kr3_kviz_labor_kiserlet_fogalom',
    group: 'kviz',
    topicTag: 'Tudomány',
    prompt: 'Tudományos módszertani vagy kísérleti fogalom',
    hint: 'Pl. Hipotézis, kísérlet, kontrollcsoport, megfigyelés',
    person: false,
    wikiHints: ['tudományos módszer', 'kísérleti fogalmak', 'kutatásmódszertan', 'laboratórium'],
    enWikiHints: ['scientific method', 'experimental design', 'research methodology'],
    tiers: {
      1: 'hipotézis|kísérlet|kontrollcsoport|megfigyelés|elmélet|bizonyíték|eredmény|következtetés|mérés|adat',
      2: 'változó|független változó|függő változó|minta|populáció|placebó|statisztika|átlag|korreláció|okság',
      3: 'kísérleti csoport|vak kísérlet|kettős vak|randomizáció|replikáció|validitás|megbízhatóság|hibahatár|szignifikancia|szórás',
      4: 'törvény|modell|szimuláció|elemzés|kiértékelés|publikáció|szakmai lektorálás|peer review|idézettség|plágium',
      5: 'kvalitatív|kvantitatív|induktív|deduktív|kérdőív|interjú|esettanulmány|meta-analízis|longitudinális|keresztmetszeti',
      6: 'falszifikálhatóság|paradigma|reprodukálhatóság|konfounding változó|torzítás|bias|szelekciós torzítás|publikációs torzítás|nullhipotézis|alternatív hipotézis',
      7: 'p-érték|konfidencia intervallum|t-próba|chi-négyzet|ANOVA|regresszió|bayesi statisztika|monte carlo szimuláció|bootstrapping|power analysis'
    }
  },
  {
    id: 'kr3_kviz_kemiai_allapot_valtozas',
    group: 'kviz',
    topicTag: 'Fizika',
    prompt: 'Halmazállapot-változás vagy termodinamikai folyamat',
    hint: 'Pl. Olvadás, párolgás, szublimáció, fagyás, forrás',
    person: false,
    wikiHints: ['halmazállapot-változás', 'termodinamika', 'hőtan', 'fázisátalakulás'],
    enWikiHints: ['phase transition', 'thermodynamic process', 'state of matter'],
    tiers: {
      1: 'olvadás|párolgás|szublimáció|fagyás|forrás|lecsapódás|kondenzáció|deszublimáció|melegítés|hűtés',
      2: 'fázisátalakulás|hővezetés|hőáramlás|hősugárzás|hőtágulás|összenyomás|tágulás|égetés|párologtatás|desztilláció',
      3: 'izoterm|izobár|izochor|adiabatikus|reverzibilis|irreverzibilis|entrópia|entalpia|belső energia|hőkapacitás',
      4: 'fagypont|forráspont|olvadáspont|hármaspont|kritikus pont|gőznyomás|telített gőz|túlhűtés|túlhevítés|diffúzió',
      5: 'kristályosodás|üvegesedés|ionizáció|rekombináció|exoterm|endoterm|spontán folyamat|termikus egyensúly|carnot-ciklus|rankine-ciklus',
      6: 'reaktor|kondenzer|expanzió|kompresszió|throttling|joule-thomson hatás|konvekció|kondukció|radiáció|effúzió',
      7: 'politropikus|kvázisztatikus|gibbs-energia|helmholtz-energia|clausius-clapeyron|szuperfolyékonyság|szupravezetés|bose-einstein kondenzátum|spinodális bomlás|eutektikum'
    }
  },
  {
    id: 'kr3_kviz_optika_jelenseg',
    group: 'kviz',
    topicTag: 'Fizika',
    prompt: 'Fénytani vagy optikai jelenség, eszköz',
    hint: 'Pl. Fénytörés, prizma, délibáb, szivárvány, lencse',
    person: false,
    wikiHints: ['optika', 'fénytan', 'optikai jelenségek', 'optikai eszközök'],
    enWikiHints: ['optical phenomenon', 'optics', 'optical device'],
    tiers: {
      1: 'fénytörés|prizma|délibáb|szivárvány|lencse|tükör|visszaverődés|árnyék|lézer|nagyító',
      2: 'távcső|mikroszkóp|fényképezőgép|szemüveg|kontaktlencse|periszkóp|kaleidoszkóp|szórás|fénytörő mutató|hullámhossz',
      3: 'interferencia|diffrakció|polarizáció|teljes visszaverődés|diszperzió|színhiba|homorú lencse|domború lencse|gyújtópont|képalkotás',
      4: 'fényáteresztés|fényelnyelés|fluoreszcencia|foszforeszcencia|halo|glória|sarki fény|szivárványfelhő|fata morgana|tükröződés',
      5: 'optikai szál|üvegszál|teleszkóp|refraktor|reflektor|spektrométer|interferométer|polarizátor|fényrekesz|záridő',
      6: 'snellius-törvény|brewster-szög|huygens-elv|fermat-elv|kettős törés|kerr-hatás|faraday-hatás|doppler-effektus|vöröseltolódás|kékeltolódás',
      7: 'rayleigh-szórás|mie-szórás|raman-szórás|compton-szórás|cherenkov-sugárzás|szuperpozíció|koherencia|birefringencia|holográfia|adaptív optika'
    }
  },
  {
    id: 'kr3_kviz_mechanika_fogalom',
    group: 'kviz',
    topicTag: 'Fizika',
    prompt: 'Klasszikus mechanikai fogalom vagy törvény',
    hint: 'Pl. Sebesség, gyorsulás, lendület, súrlódás, erő',
    person: false,
    wikiHints: ['klasszikus mechanika', 'fizikai fogalmak', 'newton törvényei', 'kinematika'],
    enWikiHints: ['classical mechanics', 'physics concept', 'mechanical law'],
    tiers: {
      1: 'sebesség|gyorsulás|lendület|súrlódás|erő|tömeg|súly|nyomás|munka|energia',
      2: 'teljesítmény|tehetetlenség|gravitáció|nehézségi erő|rugalmas erő|szögsebesség|forgónyomaték|közegellenállás|felhajtóerő|egyensúly',
      3: 'kinetikus energia|helyzeti energia|mechanikai energia|lendületmegmaradás|energiamegmaradás|erőkar|emelő|csiga|lejtő|ék',
      4: 'szabadesés|hajítás|körmozgás|rezgés|inga|centripetális erő|centrifugális erő|coriolis-erő|nyomaték|impulzus',
      5: 'newton első törvénye|newton második törvénye|newton harmadik törvénye|hooke-törvény|kepler-törvények|archimédész-törvény|pascal-törvény|bernoulli-törvény|tehetetlenségi nyomaték|perdület',
      6: 'súrlódási együttható|rugalmassági állandó|ütődés|rugalmas ütközés|rugalmatlan ütközés|harmonikus rezgés|rezonancia|csillapítás|precesszió|nutáció',
      7: 'lagrange-függvény|hamilton-elv|d’alembert-elv|kanonikus koordináta|fázistér|feszültségtenzor|nyúlás|nyírás|poisson-szám|young-modulus'
    }
  },
  {
    id: 'kr3_kviz_matematika_alakzat_3d',
    group: 'kviz',
    topicTag: 'Matematika',
    prompt: 'Síkidom vagy térbeli mértani test',
    hint: 'Pl. Kocka, gúla, kúp, henger, dodekaéder, trapéz',
    person: false,
    wikiHints: ['mértani testek', 'síkidomok', 'geometria', 'szabályos testek'],
    enWikiHints: ['geometric shape', '3d solid', 'polygon or polyhedron'],
    tiers: {
      1: 'kocka|gúla|kúp|henger|gömb|négyzet|téglalap|háromszög|kör|trapéz',
      2: 'téglatest|hasáb|rombusz|paralelogramma|deltoid|ötszög|hatszög|nyolcszög|ellipszis|ovális',
      3: 'dodekaéder|ikozaéder|oktaéder|tetraéder|prizma|piramis|csonkakúp|csonkagúla|tórusz|félgömb',
      4: 'szabályos háromszög|egyenlő szárú háromszög|derékszögű háromszög|hétszög|kilencszög|tízszög|tizenkétszög|körcikk|körszelet|körgyűrű',
      5: 'poliéder|sokszög|soklapú|szabályos ötszög|szabályos hatszög|kocka-oktaéder|romboéder|paralelepipedon|antiprizma|bipiramis',
      6: 'parabola|hiperbola|ciklois|spirál|ellipszoid|paraboloid|hiperboloid|hengerfelület|kúpfelület|gömbsüveg',
      7: 'möbius-szalag|klein-palack|fraktál|sierpiński-háromszög|koch-hópehely|menger-szivacs|tesszerakt|hipérkocka|szimplex|csonkolt ikozaéder'
    }
  },
  {
    id: 'kr3_kviz_nyelv_irodalom_dij',
    group: 'kviz',
    topicTag: 'Irodalom',
    prompt: 'Külföldi klasszikus mese vagy gyerekirodalmi mű',
    hint: 'Pl. Alice Csodaországban, Kis herceg, Micimackó',
    person: false,
    wikiHints: ['gyerekirodalom', 'klasszikus mesék', 'ifjúsági irodalom', 'világirodalmi mesék'],
    enWikiHints: ['classic children book', 'fairy tale', 'children literature'],
    tiers: {
      1: 'Alice Csodaországban|A kis herceg|Micimackó|Harry Potter|Pinokkió|Pán Péter|A dzsungel könyve|Harisnyás Pippi|Óz a nagy varázsló|Bambi',
      2: 'Hófehérke|Hamupipőke|Piroska és a farkas|Csipkerózsika|Jancsi és Juliska|A rút kiskacsa|A kis hableány|A három kismalac|Szépség és a Szörnyeteg|Aladdin',
      3: 'Narnia krónikái|A Gyűrűk Ura|A hobbit|Matilda|Charlie és a csokigyár|Mary Poppins|Gulliver utazásai|Robin Hood|Heidi|Anne otthonra talál',
      4: 'Szél fűzben|Péter nyúl|A rendíthetetlen ólomkatona|Hókirálynő|A kis gyufaáruslány|Csizmás kandúr|Rapunzel|Brémai muzsikusok|Békakirály|Rumpelstiltskin',
      5: 'A padlás|A végtelen történet|Momo|Tükörországban|A kincses sziget|Tom Sawyer kalandjai|Huckleberry Finn|Twist Olivér|Pollyanna|A kis hercegnő',
      6: 'Muminok|Kiki|Totoro|Csillagok|A kis vakond|Barátunk a kis vakond|Berenstain medvék|Paddington|Madeline|Babár',
      7: 'Varázsló a tengerentúlról|A vándorló palota|Földsziget|A titkos kert|Bűvös erdő|Fekete szépség|Lassie|Stuart Little|Charlotte hálója|A jó dinoszaurusz'
    }
  },
  {
    id: 'kr3_kviz_kozepkori_irodalom',
    group: 'kviz',
    topicTag: 'Irodalom',
    prompt: 'Híres vers, eposz vagy dráma a világirodalomból',
    hint: 'Pl. Isteni színjáték, Iliász, Odüsszeia, Faust',
    person: false,
    wikiHints: ['világirodalom', 'eposzok', 'drámairodalom', 'híres versek'],
    enWikiHints: ['epic poem', 'classic drama', 'famous poem'],
    tiers: {
      1: 'Isteni színjáték|Iliász|Odüsszeia|Faust|Rómeó és Júlia|Hamlet|Macbeth|Othello|A holló|Gilgames-eposz',
      2: 'Aeneis|Antigoné|Oidipusz király|Szentivánéji álom|Lear király|Tartuffe|Cid|Nibelung-ének|Beowulf|Kalevala',
      3: 'Elveszett paradicsom|Roland-ének|Mahábhárata|Rámájana|Vihar|Két veronai nemes|A fösvény|Képzelt beteg|Bánk bán|Az ember tragédiája',
      4: 'Don Juan|Anyegin|Sirály|Három nővér|Cseresznyéskert|A helység kalapácsa|János vitéz|Toldi|Kőműves Kelemen|Címszerep',
      5: 'Canterbury mesék|Dekameron|Szigeti veszedelem|Aeneisz|Metamorphoses|Georgica|Ódák|Szatírák|Medea|Elektra',
      6: 'Phédra|Andromaché|Csendes élet|Az aranygyapjú|Shahnameh|Ezeregyéjszaka|Gargantua|Pantagruel|A kis herceg|Szemiramisz',
      7: 'Poétika|Ars Poetica|De rerum natura|Theogónia|Munkák és napok|A békák|A madarak|A felhők|Lüszisztraté|Hekabé'
    }
  },
  {
    id: 'kr3_kviz_tortenelem_birodalom_fovaros',
    group: 'kviz',
    topicTag: 'Történelem',
    prompt: 'Egykori birodalom vagy állam fővárosa',
    hint: 'Pl. Róma, Konstantinápoly, Babilon, Tenochtitlán',
    person: false,
    wikiHints: ['történelmi fővárosok', 'egykori birodalmak', 'ókori fővárosok', 'középkori fővárosok'],
    enWikiHints: ['former capital', 'ancient empire capital', 'historical capital'],
    tiers: {
      1: 'Róma|Konstantinápoly|Babilon|Tenochtitlán|Athén|Spárta|Karthágó|Théba|Memphisz|Perszepolisz',
      2: 'Alexandria|Ninive|Ur|Cuzco|Karakorum|Samarkand|Bagdad|Damaszkusz|Kairó|Peking',
      3: 'Kijev|Novgorod|Velence|Firenze|Bécs|Prága|Krakkó|Buda|Székesfehérvár|Esztergom',
      4: 'Hattusa|Sardis|Szúza|Ekbatana|Antiochia|Palmyra|Petra|Akszúm|Meroé|Teotihuacan',
      5: 'Tikal|Palenque|Chichén Itzá|Angkor|Pagan|Ayutthaya|Nanking|Xi’an|Kiotó|Edo',
      6: 'Aachen|Ravenna|Mediolanum|Bizánc|Trebizond|Córdoba|Granada|Toledo|Timbuktu|Gao',
      7: 'Pataliputra|Taxila|Ujjain|Tanjore|Vijayanagara|Ktesziphón|Szeleukia|Pella|Mükéné|Knósszosz'
    }
  },
  {
    id: 'kr3_kviz_vilagorokseg_termeszet',
    group: 'kviz',
    topicTag: 'Földrajz',
    prompt: 'Természeti UNESCO világörökségi helyszín a világból',
    hint: 'Pl. Nagy-korallzátony, Galápagos-szigetek, Yellowstone',
    person: false,
    wikiHints: ['természeti világörökség', 'UNESCO világörökség', 'nemzeti parkok', 'természeti csodák'],
    enWikiHints: ['UNESCO natural site', 'world heritage nature', 'national park'],
    tiers: {
      1: 'Nagy-korallzátony|Galápagos-szigetek|Yellowstone|Grand Canyon|Yosemite|Iguazú-vízesés|Viktória-vízesés|Serengeti|Kilimandzsáró|Plitvicei-tavak',
      2: 'Aggteleki-karszt|Szlovák-karszt|Bajkál-tó|Ha Long-öböl|Uluru|Ayers Rock|Dolomitok|Svájci-Alpok|Fjordok|Geirangerfjord',
      3: 'Ngorongoro|Okavango-delta|Komodói Nemzeti Park|Banff|Jasper|Everglades|Mammoth Cave|Redwood|Zion|Glacier',
      4: 'Canaima|Angel-vízesés|Los Glaciares|Torres del Paine|Milford Sound|Fiordland|Tongariro|Kakadu|Daintree|Ningaloo',
      5: 'Sagarmatha|Mount Everest|Kaziranga|Sundarbans|Wulingyuan|Zhangjiajie|Jiuzhaigou|Huangshan|Jeju-sziget|Shirakami-Sanchi',
      6: 'Bialowieza|Durmitor|Szkocjan-barlang|Hortobágy|Fertő-tó|Duna-delta|Pirin|Rila|Mount Etna|Aeolian-szigetek',
      7: 'Kamcsatka vulkánjai|Wrangel-sziget|Putorana-fennsík|Aldabra-atoll|Tsingy de Bemaraha|Banc d’Arguin|Surtsey|Vattenriket|High Coast|Kvarken'
    }
  }
);
