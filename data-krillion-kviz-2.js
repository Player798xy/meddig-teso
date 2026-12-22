window.MEDDIG_CATEGORIES = window.MEDDIG_CATEGORIES || [];
window.MEDDIG_CATEGORIES.push(
  {
    id: 'kr2_kviz_szoros_csatorna',
    group: 'kviz',
    topicTag: 'Tengerszoros és csatorna',
    prompt: 'Tengerszoros vagy híres hajózási csatorna',
    hint: 'Tengereket, óceánokat összekötő szorosok és csatornák',
    person: false,
    wikiHints: ['tengerszoros', 'csatorna', 'hajózási út', 'szoros'],
    enWikiHints: ['strait', 'canal', 'channel', 'waterway'],
    tiers: {
      1: 'Szuezi-csatorna|Panama-csatorna|Gibraltári-szoros|Boszporusz|La Manche-csatorna|Dardanellák|Bering-szoros|Hormuzi-szoros|Magellán-szoros',
      2: 'Malaccai-szoros|Doveri-szoros|Dán-szoros|Kieli-csatorna|Korinthoszi-csatorna|Messinai-szoros|Szunda-szoros|Bab-el-Mandeb|Tajvani-szoros',
      3: 'Koreai-szoros|Jukatáni-szoros|Floridai-szoros|Mozambiki-szoros|Torres-szoros|Bass-szoros|Cook-szoros|Otrantói-szoros|Kercsi-szoros',
      4: 'Skagerrak|Kattegat|Öresund|Szent Lőrinc-csatorna|Erie-csatorna|Volga–Don-csatorna|Fehér-tenger–Balti-csatorna|Márvány-tengeri szoros|Davis-szoros',
      5: 'Hudson-szoros|Drake-átjáró|Cabot-szoros|Mona-szoros|Szél felőli átjáró|Bonifaciói-szoros|Makassari-szoros|Lomboki-szoros|Luzoni-szoros',
      6: 'Tatároszoros|La Pérouse-szoros|Cugaru-szoros|Palk-szoros|Balti-tengeri csatorna|Götacsatorna|Rhône–Rajna-csatorna|Duna–Fekete-tenger-csatorna|Duna–Majna–Rajna-csatorna',
      7: 'Cumberland-szoros|Baffin-szoros|Nares-szoros|McClure-szoros|Lancaster-szoros|Bellot-szoros|Karimata-szoros|Ombai-szoros|Wetar-szoros|Sape-szoros|Sulu-szoros|Balabac-szoros'
    },
    aliases: {
      'szuezi csatorna': 'Szuezi-csatorna',
      'panama csatorna': 'Panama-csatorna',
      'gibraltari szoros': 'Gibraltári-szoros',
      'la manche': 'La Manche-csatorna',
      'bering szoros': 'Bering-szoros',
      'hormuzi szoros': 'Hormuzi-szoros',
      'magellan szoros': 'Magellán-szoros',
      'korinthoszi csatorna': 'Korinthoszi-csatorna'
    }
  },
  {
    id: 'kr2_kviz_vulkan_vilag',
    group: 'kviz',
    topicTag: 'Vulkánok',
    prompt: 'Híres vulkán a világból',
    hint: 'Aktív, szunnyadó vagy történelmi kitörésükről ismert tűzhányók',
    person: false,
    wikiHints: ['vulkán', 'tűzhányó', 'kitörés', 'kaldera'],
    enWikiHints: ['volcano', 'stratovolcano', 'caldera', 'eruption'],
    tiers: {
      1: 'Vezúv|Etna|Fudzsi|Krakatau|Mount St. Helens|Stromboli|Kilimandzsáró|Teide|Eyjafjallajökull',
      2: 'Mauna Loa|Mauna Kea|Kilauea|Popocatépetl|Cotopaxi|Pinatubo|Merapi|Szent Ilona-hegy|Hekla',
      3: 'Chimborazo|Ararát|Elbrusz|Aconcagua|Ojos del Salado|Fuego|Arenal|Masaya|Bromo',
      4: 'Tambora|Toba|Yellowstone|Katla|Askja|Surtsey|Villarrica|Calbuco|Osorno',
      5: 'Nyiragongo|Erta Ale|Ol Doinyo Lengai|Kamerun-hegy|Piton de la Fournaise|Soufrière Hills|Mount Rainier|Mount Hood|Mount Shasta',
      6: 'Lassen Peak|Crater Lake|Novarupta|Redoubt|Pavlof|Shishaldin|Kljucsevszkaja|Bezimyanny|Sivelucs',
      7: 'Tolbacsik|Szakuradzsima|Unzen|Aszo|Tatejama|Ontake|Mayon|Taal|Kanlaon|Rinjani|Agung|Semeru'
    },
    aliases: {
      'vezuv': 'Vezúv',
      'kilimandzsaro': 'Kilimandzsáró',
      'popocatepetl': 'Popocatépetl',
      'ararat': 'Ararát',
      'fudzsi hegy': 'Fudzsi',
      'krakatoa': 'Krakatau',
      'st helens': 'Mount St. Helens',
      'szent helena': 'Szent Ilona-hegy'
    }
  },
  {
    id: 'kr2_kviz_sivatag_vilag',
    group: 'kviz',
    topicTag: 'Sivatagok',
    prompt: 'Sivatag vagy félsivatag a világból',
    hint: 'Forró és hideg sivatagok a Föld minden kontinenséről',
    person: false,
    wikiHints: ['sivatag', 'félsivatag', 'dűne', 'oázis'],
    enWikiHints: ['desert', 'arid', 'dunes', 'semi-arid'],
    tiers: {
      1: 'Szahara|Góbi|Kalahári|Atacama|Arab-sivatag|Namib-sivatag|Mojave-sivatag|Sonora-sivatag|Negev-sivatag',
      2: 'Karakum|Kizilkum|Takla-Makán|Rub el-Háli|Szíriai-sivatag|Thar-sivatag|Simpson-sivatag|Gibson-sivatag|Nagy-Viktória-sivatag',
      3: 'Nagy-homoksivatag|Tanami-sivatag|Chihuahua-sivatag|Colorado-fennsík|Nagy-medence|Patagóniai-sivatag|Sechura-sivatag|Líbiai-sivatag|Núbiai-sivatag',
      4: 'Keleti-sivatag|Nyugati-sivatag|Ténéré|Erg Chebbi|Dasht-e Kavir|Dasht-e Lut|Nefud-sivatag|Dahna-sivatag|Júdeai-sivatag',
      5: 'Sínai-sivatag|Danakil-sivatag|Chalbi-sivatag|Karoo|Ogaden|Kyzylkum|Betpak-Dala|Ustyurt-fennsík|Lop-sivatag',
      6: 'Ordosz-sivatag|Badain Jaran|Tengger-sivatag|Kumtag-sivatag|Dzungária|Gurbantünggüt|Alashan|Salar de Uyuni|Puna de Atacama',
      7: 'Monte-sivatag|Owyhee-sivatag|Black Rock-sivatag|Yuma-sivatag|Anza-Borrego|Painted Desert|Red Desert|Kaokoveld|Richtersveld|Sturt Stony|Strzelecki-sivatag|Tirari-sivatag'
    },
    aliases: {
      'gobi': 'Góbi',
      'kalahari': 'Kalahári',
      'arab sivatag': 'Arab-sivatag',
      'namib sivatag': 'Namib-sivatag',
      'mojave sivatag': 'Mojave-sivatag',
      'negev': 'Negev-sivatag',
      'thar': 'Thar-sivatag',
      'taklamakan': 'Takla-Makán'
    }
  },
  {
    id: 'kr2_kviz_sziget_vilag',
    group: 'kviz',
    topicTag: 'Szigetek',
    prompt: 'Híres sziget vagy szigetcsoport a világból',
    hint: 'Óceánok és tengerek ismert szigetei és szigetvilágai',
    person: false,
    wikiHints: ['sziget', 'szigetcsoport', 'szigetvilág', 'atoll'],
    enWikiHints: ['island', 'archipelago', 'atoll', 'isle'],
    tiers: {
      1: 'Grönland|Madagaszkár|Izland|Szicília|Korzika|Szardínia|Kréta|Mallorca|Ibiza|Bali',
      2: 'Kuba|Jamaica|Puerto Rico|Hispaniola|Borneó|Szumátra|Jáva|Honshu|Hokkaido|Új-Guinea',
      3: 'Kanári-szigetek|Azori-szigetek|Madeira|Baleár-szigetek|Rodosz|Szantorini|Míkonosz|Korfu|Ciprus|Málta',
      4: 'Havaí|Tahiti|Bora Bora|Fidzsi|Szamoa|Galápagos-szigetek|Húsvét-sziget|Tasmania|Új-Kaledónia|Zanzibár',
      5: 'Seychelle-szigetek|Mauritius|Réunion|Maldív-szigetek|Srí Lanka|Andamán-szigetek|Nikobár-szigetek|Szahalin|Kurile-szigetek|Aleut-szigetek',
      6: 'Feröer-szigetek|Shetland-szigetek|Orkney-szigetek|Hebridák|Man-sziget|Wight-sziget|Jersey|Guernsey|Gotland|Åland',
      7: 'Okinava|Tajvan|Luzon|Mindanao|Sulawesi|Timor|Flores|Komodo|Lombok|Sumbawa|Baffin-sziget|Victoria-sziget|Ellesmere-sziget|Falkland-szigetek'
    },
    aliases: {
      'gronland': 'Grönland',
      'madagaszkar': 'Madagaszkár',
      'szicilia': 'Szicília',
      'szardinia': 'Szardínia',
      'kreta': 'Kréta',
      'hawaii': 'Havaí',
      'galapagos': 'Galápagos-szigetek',
      'husvet sziget': 'Húsvét-sziget'
    }
  },
  {
    id: 'kr2_kviz_tenger_obol',
    group: 'kviz',
    topicTag: 'Tengerek és öblök',
    prompt: 'Tenger vagy tengeröböl a világból',
    hint: 'Óceánok peremtengerei, beltengerei és nagy öblei',
    person: false,
    wikiHints: ['tenger', 'tengeröböl', 'öböl', 'beltenger'],
    enWikiHints: ['sea', 'gulf', 'bay', 'ocean basin'],
    tiers: {
      1: 'Földközi-tenger|Fekete-tenger|Vörös-tenger|Balti-tenger|Északi-tenger|Adriai-tenger|Égei-tenger|Karib-tenger|Mexikói-öböl|Perzsa-öböl',
      2: 'Kaszpi-tenger|Holt-tenger|Tirrén-tenger|Jón-tenger|Márvány-tenger|Azovi-tenger|Dél-kínai-tenger|Kelet-kínai-tenger|Sárga-tenger|Japán-tenger',
      3: 'Bering-tenger|Ohotszki-tenger|Arab-tenger|Bengáli-öböl|Ománi-öböl|Ádeni-öböl|Guineai-öböl|Hudson-öböl|Alaszka-öböl|Baffin-öböl',
      4: 'Barents-tenger|Kara-tenger|Laptyev-tenger|Kelet-szibériai-tenger|Csukcs-tenger|Beaufort-tenger|Norvég-tenger|Grönlandi-tenger|Sargasso-tenger|Tasman-tenger',
      5: 'Korall-tenger|Fülöp-tenger|Jáva-tenger|Celebesz-tenger|Sulu-tenger|Banda-tenger|Timor-tenger|Arafura-tenger|Andamán-tenger|Ross-tenger',
      6: 'Weddell-tenger|Bellingshausen-tenger|Amundsen-tenger|Scotia-tenger|Kelta-tenger|Ír-tenger|Ligur-tenger|Alborán-tenger|Balear-tenger|Kréta-tenger',
      7: 'Vizcaya-öböl|Botteni-öböl|Finn-öböl|Rigai-öböl|Szent Lőrinc-öböl|Kaliforniai-öböl|Carpentaria-öböl|Nagy-Ausztrál-öböl|Szidra-öböl|Tuniszi-öböl|Thermaikoszi-öböl|Korinthoszi-öböl'
    },
    aliases: {
      'foldkozi tenger': 'Földközi-tenger',
      'fekete tenger': 'Fekete-tenger',
      'voros tenger': 'Vörös-tenger',
      'balti tenger': 'Balti-tenger',
      'eszaki tenger': 'Északi-tenger',
      'adriai tenger': 'Adriai-tenger',
      'egei tenger': 'Égei-tenger',
      'mexikoi obol': 'Mexikói-öböl'
    }
  },
  {
    id: 'kr2_kviz_europai_varos',
    group: 'kviz',
    topicTag: 'Európai nagyvárosok',
    prompt: 'Európai nagyváros',
    hint: 'Ismert fővárosok és jelentős európai nagyvárosok',
    person: false,
    wikiHints: ['európai város', 'nagyváros', 'főváros', 'Európa'],
    enWikiHints: ['European city', 'metropolis', 'capital', 'Europe'],
    tiers: {
      1: 'London|Párizs|Berlin|Róma|Madrid|Bécs|Prága|Budapest|Amszterdam|Barcelona',
      2: 'München|Milánó|Velence|Firenze|Nápoly|Sevilla|Valencia|Lisszabon|Porto|Zürich',
      3: 'Genf|Brüsszel|Antwerpen|Rotterdam|Hamburg|Frankfurt|Köln|Stuttgart|Drezda|Lipcse',
      4: 'Krakkó|Varsó|Gdansk|Wroclaw|Poznan|Brno|Pozsony|Kassa|Zágráb|Split',
      5: 'Belgrád|Szófia|Bukarest|Kolozsvár|Temesvár|Isztambul|Athén|Szaloniki|Koppenhága|Stockholm',
      6: 'Oslo|Helsinki|Dublin|Edinburgh|Manchester|Liverpool|Birmingham|Glasgow|Lyon|Marseille',
      7: 'Toulouse|Nizza|Bordeaux|Strasbourg|Lille|Torino|Bologna|Palermo|Genova|Verona|Malaga|Bilbao|Zaragoza|Graz|Salzburg|Innsbruck'
    },
    aliases: {
      'parizs': 'Párizs',
      'roma': 'Róma',
      'becs': 'Bécs',
      'praga': 'Prága',
      'munchen': 'München',
      'milano': 'Milánó',
      'napoly': 'Nápoly',
      'zurich': 'Zürich'
    }
  },
  {
    id: 'kr2_kviz_azsiai_varos',
    group: 'kviz',
    topicTag: 'Ázsiai nagyvárosok',
    prompt: 'Ázsiai nagyváros',
    hint: 'Ázsia hatalmas metropolisza és híres városai',
    person: false,
    wikiHints: ['ázsiai város', 'nagyváros', 'Ázsia', 'metropolisz'],
    enWikiHints: ['Asian city', 'Asia', 'metropolis', 'urban'],
    tiers: {
      1: 'Tokió|Peking|Sanghaj|Szöul|Bangkok|Szingapúr|Hongkong|Dubaj|Mumbai|Újdelhi',
      2: 'Oszaka|Kiotó|Tajpej|Kuala Lumpur|Jakarta|Manila|Hanoi|Ho Si Minh-város|Kalkutta|Csennai',
      3: 'Bengaluru|Haidarábád|Ahmadábád|Karacsi|Lahor|Iszlámábád|Dakha|Katmandu|Colombo|Teherán',
      4: 'Rijád|Dzsidda|Doha|Abu-Dzabi|Kuvaitváros|Maszkat|Ammán|Jeruzsálem|Tel-Aviv|Bejrút',
      5: 'Damaszkusz|Bagdad|Ankara|Izmir|Baku|Tbiliszi|Jereván|Taskent|Almati|Asztana',
      6: 'Kanton|Sencsen|Csungking|Tiencsin|Nanking|Vuhan|Csengdu|Hszian|Hangcsou|Jokohama',
      7: 'Nagoja|Szapporo|Fukuoka|Kóbe|Puszan|Incshon|Tegu|Cebu|Davao|Surabaya|Bandung|Medan|Pattaya|Phuket'
    },
    aliases: {
      'tokio': 'Tokió',
      'szoul': 'Szöul',
      'szingapur': 'Szingapúr',
      'ujdelhi': 'Újdelhi',
      'osaka': 'Oszaka',
      'kioto': 'Kiotó',
      'dubai': 'Dubaj',
      'ho si minh varos': 'Ho Si Minh-város'
    }
  },
  {
    id: 'kr2_kviz_afrikai_varos',
    group: 'kviz',
    topicTag: 'Afrikai nagyvárosok',
    prompt: 'Afrikai nagyváros',
    hint: 'Afrika legnépesebb és legismertebb városai',
    person: false,
    wikiHints: ['afrikai város', 'nagyváros', 'Afrika', 'metropolisz'],
    enWikiHints: ['African city', 'Africa', 'metropolis', 'urban'],
    tiers: {
      1: 'Kairó|Lagos|Johannesburg|Fokváros|Casablanca|Marrákes|Nairobi|Addisz-Abeba|Tunisz|Algír',
      2: 'Alexandria|Gíza|Luxor|Asszuán|Durban|Pretoria|Accra|Dakar|Dar es-Salaam|Kampala',
      3: 'Kinshasa|Brazzaville|Luanda|Maputo|Harare|Lusaka|Gaborone|Windhoek|Kigali|Mogadishu',
      4: 'Kartúm|Tripoli|Bengázi|Rabat|Fesz|Tanger|Orán|Abidjan|Bamako|Ouagadougou',
      5: 'Niamey|Conakry|Freetown|Monrovia|Lomé|Cotonou|Yaoundé|Douala|Libreville|Bangui',
      6: 'N’Djamena|Dzsibuti|Aszmara|Bujumbura|Lilongwe|Blantyre|Antananarivo|Port Louis|Victoria|Moroni',
      7: 'Ibadan|Kano|Abuja|Port Harcourt|Mombasa|Kisumu|Arusha|Zanzibárváros|Bulawayo|Port Elizabeth|Bloemfontein|Kimberley'
    },
    aliases: {
      'kairo': 'Kairó',
      'fokvaros': 'Fokváros',
      'marrakes': 'Marrákes',
      'addisz abeba': 'Addisz-Abeba',
      'algir': 'Algír',
      'giza': 'Gíza',
      'kartum': 'Kartúm',
      'benghazi': 'Bengázi'
    }
  },
  {
    id: 'kr2_kviz_hid_vilag',
    group: 'kviz',
    topicTag: 'Híres hidak',
    prompt: 'Híres híd a világból',
    hint: 'Ikonikus függőhidak, kőhidak és viaduktok világszerte',
    person: false,
    wikiHints: ['híd', 'függőhíd', 'viadukt', 'átkelő'],
    enWikiHints: ['bridge', 'suspension bridge', 'viaduct', 'arch bridge'],
    tiers: {
      1: 'Golden Gate híd|Tower Bridge|Lánchíd|Brooklyn híd|Rialto-híd|Ponte Vecchio|Károly-híd|Sóhajok hídja|Sydney Harbour Bridge',
      2: 'Millau-viadukt|Akasi Kaikjó híd|Bosphorus-híd|Szabadság híd|Erzsébet híd|Margit híd|Vasco da Gama híd|25 de Abril híd|Westminster híd',
      3: 'London Bridge|Pont Neuf|Pont Alexandre III|Glenfinnan-viadukt|Forth Bridge|Öresund-híd|Nagy-Bælt-híd|Verrazzano-Narrows híd|George Washington híd',
      4: 'Manhattan híd|Queensboro híd|Bixby Creek híd|Mackinac híd|Chesapeake Bay Bridge|Clifton Suspension Bridge|Humber híd|Árpád híd|Petőfi híd',
      5: 'Rákóczi híd|Megyeri híd|Tiszavirág híd|Kőröshegyi völgyhíd|Mária Valéria híd|Khadki híd|Howrah híd|Bandrát–Worli tengeri híd|Pamban híd',
      6: 'Danyang–Kunshan híd|Hong Kong–Zhuhai–Macao híd|Jiaozhou-öböl híd|Csinma híd|Nandzsingi Jangce híd|Szeto-nagyhíd|Kintai híd|Incheon híd|Penang híd',
      7: 'Chapel Bridge|Stari Most|Puente Nuevo|Roman Bridge|Ponte Sant’Angelo|Ponte Fabricio|Pont du Gard|Aqueduct of Segovia|Vauxhall híd|Waterloo híd|Albert híd|Blackfriars híd'
    },
    aliases: {
      'golden gate': 'Golden Gate híd',
      'lanchid': 'Lánchíd',
      'brooklyn hid': 'Brooklyn híd',
      'karoly hid': 'Károly-híd',
      'sohajok hidja': 'Sóhajok hídja',
      'szabadsag hid': 'Szabadság híd',
      'erzsebet hid': 'Erzsébet híd',
      'margit hid': 'Margit híd'
    }
  },
  {
    id: 'kr2_kviz_var_kastely_vilag',
    group: 'kviz',
    topicTag: 'Várak és kastélyok',
    prompt: 'Híres külföldi vár, kastély vagy palota',
    hint: 'Európa és a világ nevezetes királyi palotái és középkori várai',
    person: false,
    wikiHints: ['vár', 'kastély', 'palota', 'erőd'],
    enWikiHints: ['castle', 'palace', 'fortress', 'chateau'],
    tiers: {
      1: 'Versailles-i kastély|Neuschwanstein kastély|Buckingham-palota|Windsori kastély|Alhambra|Schönbrunni kastély|Prágai vár|Tower of London|Törcsvári kastély',
      2: 'Belvedere-palota|Hofburg|Chambord-i kastély|Chenonceau-i kastély|Loire-menti kastélyok|Mont-Saint-Michel|Peleș-kastély|Vajda-Hunyad vára|Krakkói Wawel',
      3: 'Malbork vára|Hohenzollern-vár|Heidelbergi kastély|Wartburg vára|Eltz vára|Sanssouci-palota|Nymphenburg-palota|Zwinger|Dózse-palota',
      4: 'Vatikáni Apostoli Palota|Pitti-palota|Quirinale-palota|Királyi Palota Madrid|El Escorial|Alcázar de Segovia|Sintra-palota|Pena-palota|Edinburgh-i vár',
      5: 'Stirlingi vár|Cardiffi vár|Blarney-vár|Dublin-vár|Kronborg-vár|Frederiksborg-kastély|Drottningholm-palota|Stockholm királyi palota|Moszkvai Kreml',
      6: 'Téli Palota|Peterhof-palota|Katalin-palota|Topkapi-palota|Dolmabahçe-palota|Tiltott Város|Potala-palota|Himedzsi vár|Oszakai vár',
      7: 'Amber-erőd|Vörös Erőd|Mysore-palota|Udaipur Városi Palota|Hawa Mahal|Spisi vár|Árva vára|Bojnicei kastély|Bled vára|Predjamai vár|Rovinj vár|Buda-kastély'
    },
    aliases: {
      'versailles': 'Versailles-i kastély',
      'neuschwanstein': 'Neuschwanstein kastély',
      'buckingham palota': 'Buckingham-palota',
      'windsor': 'Windsori kastély',
      'schonbrunn': 'Schönbrunni kastély',
      'pragai var': 'Prágai vár',
      'torcsvari kastely': 'Törcsvári kastély',
      'drakula kastely': 'Törcsvári kastély'
    }
  },
  {
    id: 'kr2_kviz_to_vilag',
    group: 'kviz',
    topicTag: 'Tavak',
    prompt: 'Híres tó a világból',
    hint: 'Édesvizű és sós tavak a világ minden tájáról',
    person: false,
    wikiHints: ['tó', 'tengerszem', 'víztározó', 'édesvíz'],
    enWikiHints: ['lake', 'lagoon', 'freshwater', 'reservoir'],
    tiers: {
      1: 'Balaton|Bajkál-tó|Viktória-tó|Tanganyika-tó|Felső-tó|Michigan-tó|Huron-tó|Erie-tó|Ontario-tó|Titicaca-tó',
      2: 'Genfi-tó|Boden-tó|Comói-tó|Garda-tó|Lago Maggiore|Loch Ness|Bled-tó|Fertő-tó|Velencei-tó|Tisza-tó',
      3: 'Aral-tó|Balkas-tó|Iszik-köl|Urmia-tó|Van-tó|Tuz-tó|Malawi-tó|Csád-tó|Turkana-tó|Albert-tó',
      4: 'Edward-tó|Kivu-tó|Kariba-tó|Nasser-tó|Volta-tó|Nagy-Medve-tó|Nagy-Rabszolga-tó|Athabasca-tó|Winnipeg-tó|Reindeer-tó',
      5: 'Great Salt Lake|Tahoe-tó|Crater-tó|Yellowstone-tó|Mono-tó|Okeechobee-tó|Champlain-tó|Mead-tó|Powell-tó|Plitvicei-tavak',
      6: 'Ohridi-tó|Preszpa-tó|Shkodrai-tó|Szent Anna-tó|Gyilkos-tó|Medve-tó|Ladoga-tó|Onyega-tó|Peipus-tó|Saimaa-tó',
      7: 'Vänern|Vättern|Mälaren|Mjøsa|Inari-tó|Lough Neagh|Loch Lomond|Windermere|Lugano-tó|Iseo-tó|Trasimeno-tó|Bolsena-tó'
    },
    aliases: {
      'bajkal to': 'Bajkál-tó',
      'viktoria to': 'Viktória-tó',
      'felso to': 'Felső-tó',
      'titicaca to': 'Titicaca-tó',
      'genfi to': 'Genfi-tó',
      'comoi to': 'Comói-tó',
      'garda to': 'Garda-tó',
      'ferto to': 'Fertő-tó'
    }
  },
  {
    id: 'kr2_kviz_emberi_szerv',
    group: 'kviz',
    topicTag: 'Emberi szervek',
    prompt: 'Emberi szerv, mirigy vagy testrész',
    hint: 'Belső szervek, érzékszervek, mirigyek és külső testrészek',
    person: false,
    wikiHints: ['szerv', 'mirigy', 'testrész', 'anatómia'],
    enWikiHints: ['organ', 'gland', 'body part', 'anatomy'],
    tiers: {
      1: 'Szív|Agy|Tüdő|Máj|Vese|Gyomor|Lép|Hasnyálmirigy|Bőr|Szem',
      2: 'Fül|Orr|Száj|Nyelv|Fog|Torok|Gége|Légcső|Nyelőcső|Vékonybél',
      3: 'Vastagbél|Végbél|Vakbél|Féregnyúlvány|Epehólyag|Húgyhólyag|Húgycső|Húgyvezeték|Pajzsmirigy|Mellékvese',
      4: 'Agyalapi mirigy|Tobozmirigy|Csecsemőmirigy|Nyálmirigy|Fültőmirigy|Verejtékmirigy|Faggyúmirigy|Könnymirigy|Emlőmirigy|Prosztata',
      5: 'Méh|Petefészek|Petevezeték|Hüvely|Here|Mellékhere|Ondóvezeték|Méhlepény|Mellkas|Hasfal',
      6: 'Rekeszizom|Gerincvelő|Kisagy|Nagyagy|Agytörzs|Hipotalamusz|Talamusz|Hippocampus|Mandula|Szaruhártya',
      7: 'Retina|Látóideg|Szivárványhártya|Szemlencse|Dohányhártya|Csiga|Félkörös ívjáratok|Bélboholy|Alveolus|Nefron|Mellékpajzsmirigy|Patkóbél'
    },
    aliases: {
      'sziv': 'Szív',
      'tudo': 'Tüdő',
      'maj': 'Máj',
      'lep': 'Lép',
      'bor': 'Bőr',
      'ful': 'Fül',
      'hasnyalmirigy': 'Hasnyálmirigy',
      'pajzsmirigy': 'Pajzsmirigy'
    }
  },
  {
    id: 'kr2_kviz_mitologiai_leny',
    group: 'kviz',
    topicTag: 'Mitológiai lények',
    prompt: 'Mitológiai lény vagy szörny',
    hint: 'Ókori és népi mitológiák mesés lényei, szörnyei és hibridjei',
    person: false,
    wikiHints: ['mitológiai lény', 'szörny', 'monda', 'mitológia'],
    enWikiHints: ['mythical creature', 'monster', 'folklore', 'mythology'],
    tiers: {
      1: 'Sárkány|Egyszarvú|Főnix|Pegazus|Kentaur|Minótaurusz|Szirén|Szfinx|Griff|Sellő',
      2: 'Küklopsz|Hidra|Kiméra|Kerberosz|Medúza|Gorgó|Hárpia|Mantikor|Baziliszkusz|Vérfarkas',
      3: 'Vámpír|Gólem|Tündér|Manó|Kobold|Troll|Ogre|Óriás|Nimfa|Szatír',
      4: 'Faun|Pán|Valkűr|Fenrir|Jörmungandr|Sleipnir|Kraken|Leviatán|Behemót|Kappá',
      5: 'Kitsune|Tengu|Oni|Qilin|Banshee|Kelpie|Selkie|Brownie|Leprechaun|Dryád',
      6: 'Naiád|Oread|Tríton|Echidna|Tüphón|Szkülla|Kharübdisz|Orthrosz|Nemeai oroszlán|Arachné',
      7: 'Baku|Nue|Kirin|Garuda|Nága|Raksasa|Aszura|Ifrit|Dzsinn|Roc|Simurgh|Ammit'
    },
    aliases: {
      'sarkany': 'Sárkány',
      'unikornis': 'Egyszarvú',
      'fonix': 'Főnix',
      'minotaurusz': 'Minótaurusz',
      'sziren': 'Szirén',
      'sello': 'Sellő',
      'kuklopsz': 'Küklopsz',
      'kimera': 'Kiméra'
    }
  },
  {
    id: 'kr2_kviz_vilagirodalom_mu',
    group: 'kviz',
    topicTag: 'Világirodalmi művek',
    prompt: 'Világirodalmi klasszikus regény vagy mű',
    hint: 'Ismert regények, eposzok és drámák a világirodalomból',
    person: false,
    wikiHints: ['világirodalom', 'regény', 'klasszikus', 'eposz'],
    enWikiHints: ['classic novel', 'world literature', 'epic', 'masterpiece'],
    tiers: {
      1: 'Háború és béke|Bűn és bűnhődés|A nagy Gatsby|1984|Állatfarm|Szép új világ|Don Quijote|Odüsszeia|Íliász|Isteni színjáték',
      2: 'Anna Karenina|A Karamazov testvérek|Moby Dick|Twist Olivér|Karácsonyi ének|Büszkeség és balítélet|Jane Eyre|Üvöltő szelek|A nyomorultak|Monte Cristo grófja',
      3: 'A három testőr|Frankenstein|Drakula|Dorian Gray arcképe|A kis herceg|A Mester és Margarita|Száz év magány|Az öreg halász és a tenger|Zabhegyező|A Pál utcai fiúk',
      4: 'Az ember tragédiája|Egri csillagok|A kőszívű ember fiai|Candide|Gulliver utazásai|Robinson Crusoe|Tom Sawyer kalandjai|Huckleberry Finn kalandjai|Kincses sziget|Az időgép',
      5: 'A láthatatlan ember|Világok harca|20 000 mérföld a tenger alatt|Nyolcvan nap alatt a Föld körül|Utazás a Föld középpontja felé|Fahrenheit 451|A legyek ura|Ne bántsátok a feketerigót!|A szív szava|Elfújta a szél',
      6: 'Doktor Zsivágó|Lolita|Ulysses|A per|A kastély|Az átváltozás|A varázshegy|Buddenbrook ház|Halál Velencében|A vörös és a fekete',
      7: 'Bovaryné|Goriot apó|Germinal|A Notre-Dame-i toronyőr|A rózsa neve|A bádogdob|Az idegen|A pestis|Szerelem a kolera idején|Pedro Páramo'
    },
    aliases: {
      'haboru es beke': 'Háború és béke',
      'bun es bunhodes': 'Bűn és bűnhődés',
      'allatfarm': 'Állatfarm',
      'szep uj vilag': 'Szép új világ',
      'odusszeia': 'Odüsszeia',
      'iliasz': 'Íliász',
      'isteni szinjatek': 'Isteni színjáték',
      'a kis herceg': 'A kis herceg'
    }
  },
  {
    id: 'kr2_kviz_opera_vilag',
    group: 'kviz',
    topicTag: 'Operák és operettek',
    prompt: 'Híres opera vagy operett',
    hint: 'Klasszikus színpadi zeneművek nagy zeneszerzőktől',
    person: false,
    wikiHints: ['opera', 'operett', 'ária', 'zeneszínház'],
    enWikiHints: ['opera', 'operetta', 'aria', 'opera house'],
    tiers: {
      1: 'Varázsfuvola|Carmen|Aida|Traviata|Rigoletto|Bohémélet|Pillangókisasszony|Turandot|Figaro házassága|Don Giovanni',
      2: 'A sevillai borbély|Nabucco|A trubadúr|Tosca|Bánk bán|Hunyadi László|A kékszakállú herceg vára|A denevér|Csárdáskirálynő|A víg özvegy',
      3: 'Marica grófnő|Cirkuszhercegnő|János vitéz|Háry János|Mária főhadnagy|Bob herceg|Leányvásár|Mágnás Miska|Orfeusz az alvilágban|Hoffmann meséi',
      4: 'Faust|Rómeó és Júlia|Pelléas és Mélisande|Salome|Elektra|A rózsalovag|Lohengrin|Tannhäuser|Trisztán és Izolda|A bolygó hollandi',
      5: 'A nibelung gyűrűje|Parsifal|Fidelio|A bűvös vadász|Borisz Godunov|Anyegin|A pikk dáma|Igor herceg|Ruszlán és Ludmilla|Víg asszonyok Windsorban',
      6: 'Otello|Falstaff|Álarcosbál|Don Carlos|Simon Boccanegra|Macbeth|Norma|Lammermoori Lucia|Szerelmi bájital|Don Pasquale',
      7: 'Parasztbecsület|Bajazzók|Manon Lescaut|Gianni Schicchi|A köpeny|Angelica nővér|Porgy és Bess|Wozzeck|Peter Grimes|Lulu'
    },
    aliases: {
      'varazsfuvola': 'Varázsfuvola',
      'bohemelet': 'Bohémélet',
      'pillangokisasszony': 'Pillangókisasszony',
      'figaro hazassaga': 'Figaro házassága',
      'bank ban': 'Bánk bán',
      'csardaskiralyno': 'Csárdáskirálynő',
      'a denever': 'A denevér',
      'janos vitez': 'János vitéz'
    }
  },
  {
    id: 'kr2_kviz_irasrendszer',
    group: 'kviz',
    topicTag: 'Írásrendszerek',
    prompt: 'Írásrendszer, ábécé vagy ősi írás',
    hint: 'Modern és ókori írásmódok, ábécék és rovásírások',
    person: false,
    wikiHints: ['írásrendszer', 'ábécé', 'írás', 'betű'],
    enWikiHints: ['writing system', 'alphabet', 'script', 'calligraphy'],
    tiers: {
      1: 'Latin ábécé|Cirill ábécé|Görög ábécé|Arab ábécé|Héber ábécé|Kínai írás|Japán kandzsi|Egyiptomi hieroglifák|Ékírás|Rovásírás',
      2: 'Magyar rovásírás|Hangul|Hiragana|Katakana|Dévanágari|Thai írás|Örmény ábécé|Grúz ábécé|Rúnaírás|Braille-írás',
      3: 'Morze-ábécé|Kopt ábécé|Föníciai ábécé|Arámi ábécé|Szír ábécé|Perzsa ékírás|Maja írás|Azték írás|Inka kipu|Lineáris B',
      4: 'Lineáris A|Glagolita írás|Gót ábécé|Ogham|Etűzk írás|Hettita írás|Lúviai hieroglifák|Ugariti ábécé|Meroitikus írás|Szamaritánus ábécé',
      5: 'Bengáli írás|Tamil írás|Telugu írás|Kannada írás|Malajálam írás|Gudzsarati írás|Gurmukhi|Orisza írás|Szingaléz írás|Tibeti írás',
      6: 'Burmai írás|Khmer írás|Lao írás|Jávai írás|Balinéz írás|Batak írás|Baybayin|Mongol írás|Mandzsu írás|Ujgur írás',
      7: 'Cseroki szótagírás|Inuktitut írás|Geéz írás|Tifinagh|N’Ko|Adlam|Ol Chiki|Phags-pa írás|Tangut írás|Khitán írás|Sumer képírás|Babiloni ékírás'
    },
    aliases: {
      'latin abece': 'Latin ábécé',
      'cirill abece': 'Cirill ábécé',
      'gorog abece': 'Görög ábécé',
      'arab abece': 'Arab ábécé',
      'heber abece': 'Héber ábécé',
      'kinai iras': 'Kínai írás',
      'rovasiras': 'Rovásírás',
      'ekiras': 'Ékírás'
    }
  }
);
window.MEDDIG_CATEGORIES.push(
  {
    id: 'kr2_kviz_fertozo_betegseg',
    group: 'kviz',
    topicTag: 'Fertőző betegségek',
    prompt: 'Fertőző betegség vagy járvány',
    hint: 'Vírusok, baktériumok és paraziták okozta ismert betegségek',
    person: false,
    wikiHints: ['fertőző betegség', 'járvány', 'vírus', 'baktérium'],
    enWikiHints: ['infectious disease', 'epidemic', 'virus', 'bacteria'],
    tiers: {
      1: 'Influenza|Nátha|Bárányhimlő|Kanyaró|Mumpsz|Rubeola|Skarlát|Tuberkulózis|Pestis|Kolera',
      2: 'Malária|Tífusz|Sárgaláz|Dengue-láz|Ebola|Fekete himlő|Gyermekbénulás|Veszettség|Tetanusz|Diftéria',
      3: 'Szamárköhögés|Hepatitis A|Hepatitis B|Hepatitis C|HIV|AIDS|Herpesz|Övsömör|HPV|Mononukleózis',
      4: 'COVID-19|SARS|MERS|Madárinfluenza|Sertésinfluenza|Zika-vírus|Chikungunya|Lyme-kór|Kullancsencephalitis|Agyhártyagyulladás',
      5: 'Tüdőgyulladás|Torokgyík|Orbánc|Lepra|Szifilisz|Gonorrhea|Chlamydia|Legionárius betegség|Botulizmus|Lépfene',
      6: 'Brucellózis|Tularemia|Q-láz|Pszittakózis|Toxoplazmózis|Giardiázis|Amőbiázis|Schistosomiasis|Álomkór|Chagas-kór',
      7: 'Leishmaniasis|Elefantiázis|Onchocerciasis|Trachoma|Marburg-vírus|Lassa-láz|Nyugat-nílusi láz|Krími-kongói vérzéses láz|Nipah-vírus|Hantavírus|Rótavírus|Norovírus'
    },
    aliases: {
      'natha': 'Nátha',
      'baranyhimlo': 'Bárányhimlő',
      'kanyaro': 'Kanyaró',
      'skarlat': 'Skarlát',
      'tuberkulozis': 'Tuberkulózis',
      'malaria': 'Malária',
      'tifusz': 'Tífusz',
      'sargalaz': 'Sárgaláz'
    }
  },
  {
    id: 'kr2_kviz_madarfaj_vilag',
    group: 'kviz',
    topicTag: 'Madárfajok',
    prompt: 'Madárfaj a világból',
    hint: 'Hazai és egzotikus madarak az énekesmadaraktól a ragadozókig',
    person: false,
    wikiHints: ['madár', 'madárfaj', 'ragadozómadár', 'énekesmadár'],
    enWikiHints: ['bird', 'species', 'raptor', 'songbird'],
    tiers: {
      1: 'Veréb|Galamb|Feketerigó|Szarka|Varjú|Holló|Fecske|Gólya|Hattyú|Kacsa',
      2: 'Liba|Sas|Sólyom|Héja|Bagoly|Uhu|Kakukk|Harkály|Fácán|Fürj',
      3: 'Páva|Flamingó|Pelikán|Kormorán|Gém|Kócsag|Pingvin|Strucc|Emu|Kivi',
      4: 'Papagáj|Ara|Kakadu|Törpepapagáj|Tukán|Kolibri|Jégmadár|Gyurgyalag|Búbos banka|Sárgarigó',
      5: 'Vörösbegy|Cinke|Pinty|Seregély|Csóka|Szajkó|Balkáni gerle|Vízityúk|Szárcsa|Sirály',
      6: 'Albatrosz|Fregattmadár|Lunda|Szula|Rétihéja|Ölyv|Vérenc|Kerecsensólyom|Rétisas|Keselyű',
      7: 'Kondor|Karvaly|Békászó sas|Vércse|Fekete gólya|Bölömbika|Darú|Túzok|Haris|Sárszalonka|Csüllő|Füsti fecske'
    },
    aliases: {
      'vereb': 'Veréb',
      'varju': 'Varjú',
      'hollo': 'Holló',
      'golya': 'Gólya',
      'hattyu': 'Hattyú',
      'solyom': 'Sólyom',
      'heja': 'Héja',
      'pava': 'Páva'
    }
  },
  {
    id: 'kr2_kviz_emlosfaj_vilag',
    group: 'kviz',
    topicTag: 'Emlősfajok',
    prompt: 'Emlősfaj a világból',
    hint: 'Szárazföldi, vízi és repülő emlősállatok világszerte',
    person: false,
    wikiHints: ['emlős', 'emlősfaj', 'vadállat', 'gerinces'],
    enWikiHints: ['mammal', 'species', 'wildlife', 'vertebrate'],
    tiers: {
      1: 'Oroszlán|Tigris|Elefánt|Zsiráf|Zebra|Víziló|Orrszarvú|Medve|Farkas|Róka',
      2: 'Kutya|Macska|Ló|Tehén|Sertés|Juh|Kecske|Nyúl|Mókus|Sün',
      3: 'Szarvas|Őz|Vaddisznó|Borz|Vidra|Hód|Denevér|Csimpánz|Gorilla|Orángután',
      4: 'Pávián|Makákó|Lemur|Kenguru|Koala|Wombat|Kacsacsőrű emlős|Hangyász|Lajhár|Tatu',
      5: 'Bálna|Delfin|Fóka|Rozmár|Orka|Jegesmedve|Panda|Leopárd|Jaguár|Puma',
      6: 'Gepárd|Hiúz|Párduc|Hiéna|Sakál|Kojot|Bölény|Bivaly|Antilop|Gazella',
      7: 'Gnu|Okapi|Tapír|Kapibara|Csincsilla|Hörcsög|Tengerimalac|Peccary|Mungó|Szurikáta|Kígyász|Kudu'
    },
    aliases: {
      'oroszlan': 'Oroszlán',
      'elefant': 'Elefánt',
      'zsiraf': 'Zsiráf',
      'vizilo': 'Víziló',
      'orrszarvu': 'Orrszarvú',
      'roka': 'Róka',
      'mokus': 'Mókus',
      'sun': 'Sün'
    }
  },
  {
    id: 'kr2_kviz_rovarfaj_vilag',
    group: 'kviz',
    topicTag: 'Rovarok és pókok',
    prompt: 'Rovar- vagy pókszabású faj',
    hint: 'Bogarak, lepkék, hangyák, méhek, pókok és más ízeltlábúak',
    person: false,
    wikiHints: ['rovar', 'bogár', 'pók', 'ízeltlábú'],
    enWikiHints: ['insect', 'beetle', 'spider', 'arthropod'],
    tiers: {
      1: 'Méh|Darázs|Hangya|Légy|Szúnyog|Pillangó|Katicabogár|Szitakötő|Tücsök|Szöcske',
      2: 'Csótány|Bolha|Tetű|Poloska|Moly|Szarvasbogár|Orszarvúbogár|Cserebogár|Szentjánosbogár|Kullancs',
      3: 'Skorpió|Keresztespók|Madárpók|Fekete özvegy|Tarantula|Kaszaszúnyog|Bögöly|Zengőlégy|Dongó|Lódarázs',
      4: 'Poszméh|Termesz|Imádkozó sáska|Vándorsáska|Botsáska|Levélrovar|Fülbemászó|Ezüstös pikkelyke|Gryllotalpa|Lótetű',
      5: 'Atalanta-lepke|Nappali pávaszem|Citromlepke|Káposztalepke|Halálfejes lepke|Selyemlepke|Búvárpók|Ugrópók|Vadászpók|Kaszáspók',
      6: 'Skarabeusz|Ganajtúró bogár|Futrinka|Pattanóbogár|Cincér|Bársonyatka|Poratka|Csíkbogár|Vízipoloska|Molnárka',
      7: 'Színjátszólepke|Fecskefarkú lepke|Királylepke|Cikáda|Székelybogár|Kőrisbogár|Krumplibogár|Gabonazsizsik|Lisztbogár|Márványos poloska|Pajzstetű|Levéltetű'
    },
    aliases: {
      'meh': 'Méh',
      'darazs': 'Darázs',
      'legy': 'Légy',
      'szunyog': 'Szúnyog',
      'pillango': 'Pillangó',
      'szitakoto': 'Szitakötő',
      'tucsok': 'Tücsök',
      'szocske': 'Szöcske'
    }
  },
  {
    id: 'kr2_kviz_virag_faj',
    group: 'kviz',
    topicTag: 'Virágok',
    prompt: 'Virág vagy dísznövény',
    hint: 'Kerti, mezei és egzotikus virágos növények',
    person: false,
    wikiHints: ['virág', 'dísznövény', 'növény', 'szirmok'],
    enWikiHints: ['flower', 'ornamental plant', 'blossom', 'flora'],
    tiers: {
      1: 'Rózsa|Tulipán|Napraforgó|Liliom|Orchidea|Szegfű|Pitypang|Pipacs|Hóvirág|Ibolya',
      2: 'Nárcisz|Jácint|Krókusz|Orgona|Levendula|Muskátli|Begónia|Petúnia|Dália|Krizantém',
      3: 'Bazsarózsa|Kála|Frézia|Írisz|Nőszirom|Margitvirág|Százszorszép|Kamilla|Búzavirág|Körömvirág',
      4: 'Hajnalka|Clematisz|Liliomfa|Magnólia|Kamélia|Hortenzia|Azálea|Rododendron|Hibiszkusz|Leander',
      5: 'Balkáni szegfű|Büdöske|Őszirózsa|Estike|Sarkantyúka|Pipitér|Kankalin|Gyöngyvirág|Nefelejcs|Török szegfű',
      6: 'Lótusz|Tavirózsa|Kardvirág|Gladiólusz|Amaryllis|Csilla|Gyöngyike|Hársfavirág|Papsapka|Szellőrózsa',
      7: 'Boglárka|Hérics|Szentjánosfű|Kökörcsin|Tárnics|Mocsári gólyahír|Őszi kikerics|Fekete nadálytő|Sárga nőszirom|Tavaszi hérics|Vérfű|Mezei zsálya'
    },
    aliases: {
      'rozsa': 'Rózsa',
      'tulipan': 'Tulipán',
      'napraforgo': 'Napraforgó',
      'szegfu': 'Szegfű',
      'hovirag': 'Hóvirág',
      'narcisz': 'Nárcisz',
      'jacint': 'Jácint',
      'muskatli': 'Muskátli'
    }
  },
  {
    id: 'kr2_kviz_fa_cserje',
    group: 'kviz',
    topicTag: 'Fák és cserjék',
    prompt: 'Fa- vagy cserjefaj',
    hint: 'Lombhullató, örökzöld, gyümölcs- és díszfák, valamint cserjék',
    person: false,
    wikiHints: ['fa', 'cserje', 'lombhullató', 'örökzöld'],
    enWikiHints: ['tree', 'shrub', 'conifer', 'broadleaf'],
    tiers: {
      1: 'Tölgy|Bükk|Fenyő|Nyír|Juhar|Fűz|Hárs|Gesztenye|Dió|Cseresznye',
      2: 'Almafa|Körtefa|Szilvafa|Barackfa|Meggyfa|Akác|Nyár|Kőris|Éger|Gyertyán',
      3: 'Szil|Ciprus|Cédrus|Vörösfenyő|Lucfenyő|Erdeifenyő|Fekete fenyő|Tuja|Boróka|Tiszafa',
      4: 'Platán|Szelídgesztenye|Vadgesztenye|Háromtövisű lepényfa|Császárfa|Eperfa|Olajfa|Pálma|Bambusz|Eukaliptusz',
      5: 'Mamutfenyő|Baobab|Mahagóni|Ébenfa|Teakfa|Csermelyciprus|Bodza|Galagonya|Kökény|Csipkebogyó',
      6: 'Som|Mogyoró|Bangita|Kecskerágó|Fagyal|Aranyvessző|Borbálafű|Jázmin|Forsythia|Buxus',
      7: 'Lonc|Szömörce|Homoktövis|Ezüstfa|Ginkgo|Páfrányfenyő|Szivarfafa|Cédrát|Cipruska|Kenderpálma|Vadalma|Vadkörte'
    },
    aliases: {
      'tolgy': 'Tölgy',
      'bukk': 'Bükk',
      'fenyo': 'Fenyő',
      'nyir': 'Nyír',
      'fuz': 'Fűz',
      'hars': 'Hárs',
      'dio': 'Dió',
      'akac': 'Akác'
    }
  },
  {
    id: 'kr2_kviz_gomba_faj',
    group: 'kviz',
    topicTag: 'Gombafajok',
    prompt: 'Gombafaj (ehető, mérgező vagy gyógygomba)',
    hint: 'Ismert erdei, mezei és termesztett gombák',
    person: false,
    wikiHints: ['gomba', 'gombafaj', 'vargánya', 'csiperke'],
    enWikiHints: ['mushroom', 'fungus', 'bolete', 'edible mushroom'],
    tiers: {
      1: 'Csiperke|Vargánya|Rókagomba|Légyölő galóca|Gyilkos galóca|Őzlábgomba|Laskagomba|Szarvasgomba|Pöfeteg|Shiitake',
      2: 'Tinóru|Rizike|Kucsmagomba|Pókhálósgomba|Fülőke|Tölcsérgomba|Galambgomba|Tejelőgomba|Susulyka|Körtefagomba',
      3: 'Kígyógomba|Fenyőtinóru|Barna tinóru|Érdestinóru|Vörös érdestinóru|Sárga rókagomba|Trombitagomba|Fekete trombitagomba|Süngomba|Reishi',
      4: 'Pecsétviaszgomba|Júdásfüle|Taplógomba|Bükkfatapló|Kénvirággomba|Tuskógomba|Sátoros tuskógomba|Szegfűgomba|Mezei szegfűgomba|Kerti csiperke',
      5: 'Erdei csiperke|Nagy őzlábgomba|Karcsú őzlábgomba|Párducgalóca|Hegyeskalapú galóca|Fehér galóca|Sárga galóca|Császárgalóca|Piramisgalóca|Satan-tinóru',
      6: 'Változékony tinóru|Bíbor tinóru|Királytinóru|Gyűrűstinóru|Baracktinóru|Közönséges pöfeteg|Óriáspöfeteg|Csillaggomba|Szömörcsög|Erdei szömörcsög',
      7: 'Bükk-kucsmagomba|Ízletes kucsmagomba|Hegyes kucsmagomba|Papsapkagomba|Tavaszi papsapkagomba|Fehér szarvasgomba|Nyári szarvasgomba|Perigordi szarvasgomba|Cordyceps|Chaga|Maitake|Enoki'
    },
    aliases: {
      'varganya': 'Vargánya',
      'rokagomba': 'Rókagomba',
      'legyolo galoca': 'Légyölő galóca',
      'gyilkos galoca': 'Gyilkos galóca',
      'ozlabgomba': 'Őzlábgomba',
      'pofeteg': 'Pöfeteg',
      'tinoru': 'Tinóru',
      'kucsmagomba': 'Kucsmagomba'
    }
  },
  {
    id: 'kr2_kviz_csillagaszati_eszkoz',
    group: 'kviz',
    topicTag: 'Űrkutatási fogalmak',
    prompt: 'Űrkutatási fogalom, teleszkóp vagy kifejezés',
    hint: 'Csillagászati műszerek, űrhajózási fogalmak és jelenségek',
    person: false,
    wikiHints: ['űrkutatás', 'teleszkóp', 'pálya', 'űrhajózás'],
    enWikiHints: ['space exploration', 'telescope', 'orbit', 'spacecraft'],
    tiers: {
      1: 'Hubble űrteleszkóp|James Webb űrteleszkóp|Nemzetközi Űrállomás|Súlytalanság|Űrruha|Pályára állás|Kilövés|Visszatérés|Dokkolás|Fekete lyuk',
      2: 'Keringési pálya|Szökési sebesség|Napvitorla|Űrséta|Űrszemét|Holdjáró|Marsjáró|Műhold|Geostacionárius pálya|Gravitációs parittya',
      3: 'Kapszula|Leszállóegység|Hordozórakéta|Fokozatleválás|Ionhajtómű|Rakétahajtómű|Indítóállás|Irányítóközpont|Telemetria|Spektroszkópia',
      4: 'Rádióteleszkóp|Refraktor|Reflektor|Interferométer|Exobolygó|Vöröseltolódás|Fényév|Csillagászati egység|Parszek|Nagy Bumm',
      5: 'Sötét anyag|Sötét energia|Eseményhorizont|Szingularitás|Neutroncsillag|Pulzár|Kvazár|Szupernóva|Vörös óriás|Fehér törpe',
      6: 'Kuiper-öv|Oort-felhő|Lagrange-pont|Roche-határ|Coriolis-erő|Van Allen-öv|Magnetoszféra|Helioszféra|Napszél|Koronakidobódás',
      7: 'Hohmann-pálya|Apogeum|Perigeum|Apoaszisz|Periaszisz|Inklináció|Excentricitás|Zenit|Nadír|Deklináció|Rektaszcenzió|Sziderikus idő'
    },
    aliases: {
      'hubble': 'Hubble űrteleszkóp',
      'james webb': 'James Webb űrteleszkóp',
      'iss': 'Nemzetközi Űrállomás',
      'sulytalansag': 'Súlytalanság',
      'urruha': 'Űrruha',
      'urseta': 'Űrséta',
      'urszemet': 'Űrszemét',
      'muhold': 'Műhold'
    }
  },
  {
    id: 'kr2_kviz_tortenelmi_forradalom',
    group: 'kviz',
    topicTag: 'Forradalmak és felkelések',
    prompt: 'Történelmi forradalom, felkelés vagy polgárháború',
    hint: 'A világtörténelem fordulópontot jelentő forradalmai és polgárháborúi',
    person: false,
    wikiHints: ['forradalom', 'felkelés', 'polgárháború', 'szabadságharc'],
    enWikiHints: ['revolution', 'uprising', 'rebellion', 'civil war'],
    tiers: {
      1: 'Francia forradalom|Amerikai függetlenségi háború|1848-as magyar forradalom|1956-os magyar forradalom|Októberi forradalom|Amerikai polgárháború|Spanyol polgárháború|Rákóczi-szabadságharc',
      2: 'Ipari forradalom|Dózsa-féle parasztháború|Bársonyos forradalom|Rózsák forradalma|Narancsos forradalom|Jázminos forradalom|Kínai kulturális forradalom|Iráni forradalom',
      3: 'Kubai forradalom|Mexikói forradalom|Angol polgárháború|Orosz polgárháború|Kínai polgárháború|Görög szabadságharc|Haiti forradalom|Szegfűs forradalom',
      4: 'Párizsi Kommün|Spartacus-felkelés|Zsidó háború|Német parasztháború|Bocskai-felkelés|Thököly-felkelés|Kuruci felkelés|1848-as bécsi forradalom',
      5: '1848-as itáliai forradalmak|1848-as francia forradalom|Júliusi forradalom|Decembri felkelés|Januári felkelés|Koszciuszko-felkelés|Szepojlázadás|Boxerlázadás',
      6: 'Tajping-felkelés|Taishō-forradalom|Xinhai-forradalom|Ifjútörök forradalom|Fehér forradalom|Kék forradalom|Romániai forradalom|Prágai tavasz',
      7: 'Majdani forradalom|Arab tavasz|Zapatista felkelés|Mau Mau felkelés|Pueblo felkelés|Whiskey-lázadás|Shays-felkelés|Wat Tyler-felkelés|Jacquerie|Husita háborúk|Báb-felkelés|Satsuma-lázadás'
    },
    aliases: {
      '1848 as forradalom': '1848-as magyar forradalom',
      '1956 os forradalom': '1956-os magyar forradalom',
      'rakoczi szabadsagharc': 'Rákóczi-szabadságharc',
      'dozsa fele paraszthaboru': 'Dózsa-féle parasztháború',
      'barsonyos forradalom': 'Bársonyos forradalom',
      'parizsi kommun': 'Párizsi Kommün',
      'spartacus felkeles': 'Spartacus-felkelés',
      'szegfus forradalom': 'Szegfűs forradalom'
    }
  },
  {
    id: 'kr2_kviz_tortenelem_korszak',
    group: 'kviz',
    topicTag: 'Történelmi korszakok',
    prompt: 'Történelmi korszak, éra vagy mozgalom',
    hint: 'Az őskortól a modern korig tartó főbb korszakok és érák',
    person: false,
    wikiHints: ['korszak', 'éra', 'történelmi kor', 'korszakhatár'],
    enWikiHints: ['historical era', 'period', 'age', 'epoch'],
    tiers: {
      1: 'Őskor|Ókor|Középkor|Újkor|Legújabb kor|Reneszánsz|Reformáció|Felvilágosodás|Kőkorszak|Bronzkor',
      2: 'Vaskor|Rézkor|Paleolitikum|Neolitikum|Hellenizmus|Népvándorlás kora|Kora középkor|Érett középkor|Késő középkor|Humanizmus',
      3: 'Ellenreformáció|Abszolutizmus|Ipari forradalom kora|Gyarmatosítás kora|Felfedezések kora|Hidegháború|Űrkorszak|Információs kor|Viktoriánus kor|Belle Époque',
      4: 'Reformkor|Dualizmus|Horthy-korszak|Kádár-korszak|Rákosi-korszak|Honfoglalás kora|Árpád-kor|Anjou-kor|Hunyadi-kor|Habsburg-kor',
      5: 'Aranykor|Ezüstkor|Sötét középkor|Viking kor|Szengoku-korszak|Edo-korszak|Meidzsi-kor|Tudományos forradalom|Romantika kora|Jazz-korszak',
      6: 'Nagy gazdasági világválság|Interbellum|Restauráció|Direktórium|Konzulátus|Második birodalom|Weimari köztársaság|Tudósok kora|Birodalomépítés kora|Szezonális kor',
      7: 'Mesolitikum|Eneolitikum|La Tène-kor|Hallstatt-kor|Archaikus kor|Klasszikus kor|Késő ókor|Római köztársaság|Római császárkor|Bizánci kor|Meiji-restauráció|Shōwa-kor'
    },
    aliases: {
      'oskor': 'Őskor',
      'okor': 'Ókor',
      'kozepkor': 'Középkor',
      'ujkor': 'Újkor',
      'reneszansz': 'Reneszánsz',
      'reformacio': 'Reformáció',
      'felvilagosodas': 'Felvilágosodás',
      'kokorszak': 'Kőkorszak'
    }
  },
  {
    id: 'kr2_kviz_hangszer_vilag',
    group: 'kviz',
    topicTag: 'Hangszerek',
    prompt: 'Hangszer a világból',
    hint: 'Vonós, pengetős, fúvós, billentyűs és ütőhangszerek',
    person: false,
    wikiHints: ['hangszer', 'zene', 'vonós', 'fúvós'],
    enWikiHints: ['musical instrument', 'strings', 'brass', 'woodwind'],
    tiers: {
      1: 'Zongora|Gitár|Hegedű|Fuvola|Dob|Trombita|Szaxofon|Harmonika|Hárfa|Cselló',
      2: 'Brácsa|Nagybőgő|Klarinét|Oboa|Fagott|Kürt|Harsona|Tuba|Orgona|Csembaló',
      3: 'Ukulele|Mandolin|Bendzsó|Citera|Cimbalom|Tekerőlant|Koboz|Lant|Szitár|Balalajka',
      4: 'Pánsíp|Furulya|Tárogató|Okarina|Didgeridoo|Skót duda|Timpani|Xilofon|Vibrafon|Marimba',
      5: 'Harangjáték|Cintányér|Pergődob|Nagydob|Bongó|Konga|Djembe|Tamburin|Kasztanyetta|Triangulum',
      6: 'Gong|Tam-tam|Kalimba|Acéldob|Szintetizátor|Elektromos gitár|Basszusgitár|Keytar|Melodika|Pianínó',
      7: 'Baryton|Viola da gamba|Theorba|Oud|Buzuki|Baglama|Shamisen|Koto|Erhu|Shakuhachi|Szarod|Tablá'
    },
    aliases: {
      'gitar': 'Gitár',
      'hegedu': 'Hegedű',
      'harfa': 'Hárfa',
      'csello': 'Cselló',
      'bracsa': 'Brácsa',
      'nagybogo': 'Nagybőgő',
      'klarinet': 'Klarinét',
      'kurt': 'Kürt'
    }
  },
  {
    id: 'kr2_kviz_tanc_vilag',
    group: 'kviz',
    topicTag: 'Táncok',
    prompt: 'Táncstílus vagy néptánc a világból',
    hint: 'Klasszikus, társastáncok, modern irányzatok és néptáncok',
    person: false,
    wikiHints: ['tánc', 'néptánc', 'társastánc', 'koreográfia'],
    enWikiHints: ['dance', 'folk dance', 'ballroom dance', 'choreography'],
    tiers: {
      1: 'Balett|Keringő|Tangó|Salsa|Szamba|Rumba|Csárdás|Hip-hop|Breaktánc|Rock and roll',
      2: 'Bécsi keringő|Angol keringő|Cha-cha-cha|Jive|Paso doble|Swing|Twist|Polka|Mazurka|Flamenco',
      3: 'Hastánc|Sztepptánc|Kortárs tánc|Jazz tánc|Bachata|Merengue|Mambo|Foxtrott|Quickstep|Charleston',
      4: 'Lindy hop|Boogie-woogie|Sirtaki|Kazacsok|Kolo|Hóra|Tarantella|Fandango|Bolero|Kánkán',
      5: 'Verbunkos|Ugrós|Legényes|Körtánc|Palotás|Botos tánc|Kanásztánc|Karikázó|Ír tánc|Skót kard tánc',
      6: 'Krakowiak|Oberek|Kujawiak|Fado-tánc|Zouk|Kizomba|Reggaeton|Vogue|Krumping|Popping',
      7: 'Locking|Waacking|Capoeira|Kathak|Bharatanatyam|Odissi|Kabuki-tánc|Hula|Haka|Céilí|Schuhplattler|Bourrée'
    },
    aliases: {
      'keringo': 'Keringő',
      'tango': 'Tangó',
      'csardas': 'Csárdás',
      'breaktanc': 'Breaktánc',
      'becsi keringo': 'Bécsi keringő',
      'hastanc': 'Hastánc',
      'sztepptanc': 'Sztepptánc',
      'kankan': 'Kánkán'
    }
  },
  {
    id: 'kr2_kviz_fuszernoveny',
    group: 'kviz',
    topicTag: 'Fűszer- és gyógynövények',
    prompt: 'Fűszernövény vagy gyógynövény',
    hint: 'A konyhában és a népi gyógyászatban használt növények',
    person: false,
    wikiHints: ['fűszernövény', 'gyógynövény', 'fűszer', 'tea'],
    enWikiHints: ['herb', 'spice', 'medicinal plant', 'seasoning'],
    tiers: {
      1: 'Bors|Paprika|Só|Fahéj|Vanília|Gyömbér|Fokhagyma|Petrezselyem|Kapor|Bazsalikom',
      2: 'Oregánó|Rozmaring|Kakukkfű|Majoránna|Babérlevél|Kömény|Koriander|Szegfűszeg|Szerecsendió|Kurkuma',
      3: 'Sáfrány|Kardamom|Csillagánizs|Ánizs|Édeskömény|Zöldfűszer|Zsálya|Menta|Borsmenta|Citromfű',
      4: 'Kamilla|Hársfa|Csipkebogyó|Bodza|Csalán|Pitypang|Körömvirág|Orvosi zsálya|Levendula|Orbáncfű',
      5: 'Cickafark|Mezei zsurló|Fehér üröm|Tárkony|Turbolya|Metélőhagyma|Borsikafű|Csombor|Lestyán|Mustármag',
      6: 'Borsmustár|Torma|Wasabi|Chili|Cayenne-bors|Szumák|Zaatar|Római kömény|Görögszéna|Nigella',
      7: 'Bíbor kasvirág|Ginzeng|Aloe vera|Ginkgo biloba|Valeriána|Macskagyökér|Bujtorján|Vadkakukkfű|Verbena|Pemetefű|Orvosi ziliz|Fekete nadálytő'
    },
    aliases: {
      'fahej': 'Fahéj',
      'vanilia': 'Vanília',
      'gyomber': 'Gyömbér',
      'oregano': 'Oregánó',
      'kakukkfu': 'Kakukkfű',
      'majoranna': 'Majoránna',
      'baberlevel': 'Babérlevél',
      'komeny': 'Kömény'
    }
  },
  {
    id: 'kr2_kviz_szovetes_anyag',
    group: 'kviz',
    topicTag: 'Textíliák és anyagok',
    prompt: 'Textília, szövet vagy természetes alapanyag',
    hint: 'Ruházati, lakástextil és kézműves alapanyagok',
    person: false,
    wikiHints: ['textília', 'szövet', 'anyag', 'szál'],
    enWikiHints: ['textile', 'fabric', 'fiber', 'material'],
    tiers: {
      1: 'Pamut|Gyapjú|Selyem|Len|Bőr|Bársony|Farmer|Csipke|Poliészter|Nejlon',
      2: 'Kasmír|Moher|Angóra|Alpakka|Kender|Juta|Szizál|Raffia|Filc|Nemez',
      3: 'Szatén|Taft|Tüll|Sifon|Organza|Krepdesin|Kordbársony|Flanel|Géz|Frottír',
      4: 'Damaszt|Brokát|Jacquard|Tweed|Kasmírszövet|Gabardin|Poplin|Batiiszt|Vászon|Zsákvászon',
      5: 'Viszkóz|Modál|Lyocell|Akril|Elasztán|Lycra|Spandex|Mikroszál|Polár|Softshell',
      6: 'Gore-Tex|Neoprén|Latex|Műbőr|Velúr|Irha|Nappa|Szőrme|Szarvasbőr|Búza-selyem',
      7: 'Bambuszrost|Kókuszrost|Ramie|Kapok|Vikunya|Mérinó|Szérű|Buklé|Kalamanka|Plüss|Zsenília|Muszlin'
    },
    aliases: {
      'gyapju': 'Gyapjú',
      'bor': 'Bőr',
      'barsony': 'Bársony',
      'polieszter': 'Poliészter',
      'kasmir': 'Kasmír',
      'angora': 'Angóra',
      'szaten': 'Szatén',
      'frottir': 'Frottír'
    }
  },
  {
    id: 'kr2_kviz_jogi_fogalom',
    group: 'kviz',
    topicTag: 'Jogi fogalmak',
    prompt: 'Jogi, alkotmányos vagy államszervezési fogalom',
    hint: 'A jog, az igazságszolgáltatás és a politika alapfogalmai',
    person: false,
    wikiHints: ['jog', 'alkotmány', 'törvény', 'bíróság'],
    enWikiHints: ['law', 'constitution', 'statute', 'court'],
    tiers: {
      1: 'Alkotmány|Törvény|Bíróság|Ügyvéd|Bíró|Ügyész|Esküdt|Választás|Népszavazás|Parlament',
      2: 'Kormány|Miniszterelnök|Köztársasági elnök|Magyar Közlöny|Rendelet|Vétó|Kegyelem|Amnesztia|Per|Fellebbezés',
      3: 'Ítélet|Végzés|Vádirat|Kereset|Szerződés|Tulajdonjog|Öröklés|Haszonélvezet|Zálogjog|Kötbér',
      4: 'Elévülés|Büntetőjog|Polgári jog|Közigazgatási jog|Munkajog|Nemzetközi jog|Alapjog|Sólásjog|Sajtószabadság|Ártatlanság vélelme',
      5: 'Jogállam|Hatalmi ágak szétválasztása|Képviseleti demokrácia|Közvetlen demokrácia|Koalíció|Ellenzék|Frakció|Mandátum|Mentelmi jog|Alkotmánybíróság',
      6: 'Kúria|Legfőbb Ügyészség|Ombudsman|Közjegyző|Végrehajtó|Békéltető testület|Mediáció|Választottbíróság|Jogforrás|Joghézag',
      7: 'Szokásjog|Precedens|Codex|Novella|Inkompatibilitás|Impeachment|Referendum|Plebiscitum|Kollíziós norma|Diszpozitív szabály|Kógens szabály|Kegyelmi jog'
    },
    aliases: {
      'alkotmany': 'Alkotmány',
      'torveny': 'Törvény',
      'birosag': 'Bíróság',
      'ugyved': 'Ügyvéd',
      'biro': 'Bíró',
      'ugyesz': 'Ügyész',
      'valasztas': 'Választás',
      'nepszavazas': 'Népszavazás'
    }
  },
  {
    id: 'kr2_kviz_oktatasi_fogalom',
    group: 'kviz',
    topicTag: 'Oktatás és tudomány',
    prompt: 'Oktatási, tudományos vagy könyvtári fogalom',
    hint: 'Iskolai, egyetemi, kutatási és könyvtári kifejezések',
    person: false,
    wikiHints: ['oktatás', 'egyetem', 'kutatás', 'könyvtár'],
    enWikiHints: ['education', 'university', 'research', 'library'],
    tiers: {
      1: 'Óvoda|Általános iskola|Gimnázium|Egyetem|Főiskola|Érettségi|Diploma|Vizsga|Órarend|Könyvtár',
      2: 'Osztályzat|Bizonyítvány|Tantárgy|Tananyag|Tankönyv|Házifeladat|Dolgozat|Szóbeli vizsga|Írásbeli vizsga|Szakdolgozat',
      3: 'Disszertáció|Doktorátus|PhD|Alapképzés|Mesterképzés|Kredit|Neptun|Szemeszter|Félév|Szorgalmi időszak',
      4: 'Vizsgaidőszak|Előadás|Szeminárium|Gyakorlat|Laboratórium|Kutatás|Publikáció|Szakfolyóirat|Hivatkozás|Bibliográfia',
      5: 'Katalógus|Kölcsönzés|Olvasójegy|Levélkönyvtár|Levéltár|Ösztöndíj|Erasmus|Habilitáció|Docens|Professzor',
      6: 'Dékán|Rektor|Kancellár|Szenátus|Tanszék|Intézet|Doktori iskola|Szakkollégium|Kollégium|Diákönkormányzat',
      7: 'Tudományos diákkör|OTDK|Impaktfaktor|H-index|Peer review|Preprint|Open access|Kollokvium|Rigorózum|Abszolutórium|Bolognai rendszer|Tanterv'
    },
    aliases: {
      'ovoda': 'Óvoda',
      'altalanos iskola': 'Általános iskola',
      'gimnazium': 'Gimnázium',
      'foiskola': 'Főiskola',
      'erettsegi': 'Érettségi',
      'orarend': 'Órarend',
      'konyvtar': 'Könyvtár',
      'osztondij': 'Ösztöndíj'
    }
  }
);
