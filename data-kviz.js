(function (root) {
  root.MEDDIG_CATEGORIES = root.MEDDIG_CATEGORIES || [];
  root.MEDDIG_CATEGORIES.push(
    {
      "id": "alt_olasz_varos",
      "group": "kviz",
      "topicTag": "city",
      "style": "concrete",
      "prompt": "Olasz város",
      "hint": "Pl. nagyváros, kikötőváros vagy történelmi kisváros",
      "person": false,
      "wikiHints": [
        "olaszorszag varosai",
        "olaszorszag telepulesei",
        "olasz varos",
        "olaszorszag kozseg",
        "kozseg olaszorszagban",
        "regio szekhelye",
        "tartomany szekhelye"
      ],
      "tiers": {
        "1": "Róma|Milánó|Velence|Nápoly|Firenze",
        "2": "Torino|Bologna|Verona|Pisa|Genova|Palermo|Bari",
        "3": "Catania|Padova|Trieszt|Rimini|Siena|Perugia|Párma|Modena|Bergamo|Brescia|Cagliari",
        "4": "Lucca|Ravenna|Ferrara|Mantova|Vicenza|Treviso|Udine|Trento|Bolzano|Como|Sanremo|La Spezia|Livorno|Ancona|Pescara|Salerno|Pompeji|Sorrento|Amalfi|Taormina|Messina|Siracusa",
        "5": "Lecce|Brindisi|Taranto|Reggio Calabria|Catanzaro|Cosenza|Potenza|Matera|Foggia|L’Aquila|Terni|Arezzo|Pistoia|Prato|Grosseto|Viterbo|Civitavecchia|Tivoli|Ostia|Anzio|Caserta|Benevento|Avellino|Olbia|Sassari|Alghero",
        "6": "Assisi|Orvieto|Gubbio|Spoleto|Urbino|Pesaro|Fano|Ascoli Piceno|Macerata|Reggio Emilia|Piacenza|Cremona|Pavia|Varese|Lecco|Monza|Sondrio|Aosta|Novara|Asti|Alba|Cuneo|Alessandria|Biella|Savona|Imperia|Portofino|Rapallo|Viareggio|Carrara|Pietrasanta|San Gimignano|Volterra|Cortona|Montepulciano|Montalcino",
        "7": "Cortina d’Ampezzo|Merano|Bressanone|Belluno|Gorizia|Pordenone|Chioggia|Murano|Burano|Rovereto|Riva del Garda|Sirmione|Desenzano|Bellagio|Varenna|Stresa|Ivrea|Saluzzo|Ventimiglia|Alassio|Finale Ligure|Sestri Levante|Riomaggiore|Monterosso|Vernazza|Manarola|Corniglia|Pienza|Chiusi|Pitigliano|Todi|Norcia|Bevagna|Montefalco|Sulmona|Vasto|Termoli|Vieste|Otranto|Gallipoli|Alberobello|Ostuni|Polignano a Mare|Trani|Tropea|Scilla|Cefalù|Agrigento|Noto|Ragusa|Modica|Erice|Marsala|Trapani|Carloforte|Orgosolo"
      },
      "aliases": {
        "roma": "Róma",
        "milano": "Milánó",
        "venezia": "Velence",
        "napoli": "Nápoly",
        "florence": "Firenze",
        "trieste": "Trieszt",
        "turin": "Torino",
        "pompei": "Pompeji",
        "laquila": "L’Aquila",
        "syruacusa": "Siracusa",
        "syracuse": "Siracusa"
      }
    },
    {
      "id": "alt_eu_tagallam",
      "group": "kviz",
      "topicTag": "eu_member",
      "style": "concrete",
      "prompt": "Európai uniós tagállam",
      "hint": "A 27 jelenlegi EU-tagország egyike (az Egyesült Királyság már nem tag)",
      "person": false,
      "closedSet": true,
      "wikiHints": [
        "europai unio",
        "tagallam",
        "szuveren allam",
        "orszag"
      ],
      "tiers": {
        "1": "Magyarország|Németország|Franciaország|Olaszország|Spanyolország",
        "2": "Ausztria|Lengyelország|Hollandia|Görögország|Portugália",
        "3": "Svédország|Belgium|Csehország|Szlovákia|Horvátország",
        "4": "Románia|Bulgária|Dánia|Finnország|Írország",
        "5": "Szlovénia|Észtország|Lettország|Litvánia",
        "6": "Ciprus|Luxemburg",
        "7": "Málta"
      },
      "aliases": {
        "nemet": "Németország",
        "francia": "Franciaország",
        "olasz": "Olaszország",
        "spanyol": "Spanyolország",
        "gorog": "Görögország",
        "horvat": "Horvátország",
        "szlovak": "Szlovákia",
        "roman": "Románia",
        "cseh": "Csehország",
        "ir": "Írország"
      }
    },
    {
      "id": "jat_bl_gyoztes",
      "group": "kviz",
      "topicTag": "ucl_winner",
      "style": "concrete",
      "prompt": "Bajnokok Ligája-győztes fociklub",
      "hint": "Minden csapat, amely legalább egyszer elhódította a BL/BEK-trófeát",
      "person": false,
      "closedSet": true,
      "wikiHints": [
        "labdarugoklub",
        "bajnokok ligaja",
        "futballklub",
        "sportklub"
      ],
      "tiers": {
        "1": "Real Madrid|FC Barcelona|AC Milan|Liverpool FC|Bayern München",
        "2": "Manchester United|Chelsea|Juventus|Ajax|Inter Milan|Paris Saint-Germain",
        "3": "Manchester City|Borussia Dortmund|FC Porto|Benfica|Celtic",
        "4": "Nottingham Forest|Aston Villa|Olympique Marseille|Hamburger SV",
        "5": "Feyenoord|PSV Eindhoven",
        "6": "Steaua Bukarest",
        "7": "Crvena zvezda"
      },
      "aliases": {
        "real": "Real Madrid",
        "barca": "FC Barcelona",
        "barcelona": "FC Barcelona",
        "milan": "AC Milan",
        "liverpool": "Liverpool FC",
        "bayern": "Bayern München",
        "man utd": "Manchester United",
        "mu": "Manchester United",
        "juve": "Juventus",
        "inter": "Inter Milan",
        "psg": "Paris Saint-Germain",
        "man city": "Manchester City",
        "dortmund": "Borussia Dortmund",
        "bvb": "Borussia Dortmund",
        "porto": "FC Porto",
        "marseille": "Olympique Marseille",
        "om": "Olympique Marseille",
        "hamburg": "Hamburger SV",
        "hsv": "Hamburger SV",
        "psv": "PSV Eindhoven",
        "steaua": "Steaua Bukarest",
        "red star": "Crvena zvezda",
        "voros csillag": "Crvena zvezda"
      }
    },
    {
      "id": "kviz_nyelv",
      "group": "kviz",
      "topicTag": "language",
      "style": "concrete",
      "prompt": "Nyelv",
      "hint": "Pl. élő, holt vagy mesterséges nyelv",
      "person": false,
      "wikiHints": [
        "nyelv",
        "nyelvcsalad",
        "holt nyelv",
        "mesterseges nyelv",
        "hivatalos nyelv",
        "indoeuropai",
        "finnugor",
        "szlav",
        "roman nyelv",
        "nyelveszet"
      ],
      "tiers": {
        "1": "Magyar|Angol|Német|Francia|Spanyol|Olasz|Orosz|Kínai",
        "2": "Japán|Koreai|Portugál|Lengyel|Román|Horvát|Szerb|Szlovák|Cseh|Görög|Török|Arab|Hindi",
        "3": "Holland|Svéd|Norvég|Dán|Finn|Észt|Ukrán|Bolgár|Szlovén|Litván|Lett|Izlandi|Ír|Skót gael|Walesi|Katalán|Baszk|Héber|Perzsa|Fárszi|Vietnámi|Thai|Indonéz",
        "4": "Mandarin|Kantoni|Bengáli|Pandzsábi|Urdu|Tamil|Telugu|Maráthi|Gudzsaráti|Maláj|Tagalog|Filippínó|Jávai|Burmai|Khmer|Lao|Mongol|Kazah|Üzbég|Grúz|Örmény|Azeri|Albán|Macedón|Máltai|Latin|Ógörög|Szanszkrit",
        "5": "Szuahéli|Amhara|Joruba|Zulu|Xhosza|Afrikaans|Hausza|Igbo|Szomáli|Berber|Malagaszi|Maori|Hawaii|Samoai|Kecsua|Ajmara|Guaraní|Navahó|Nahuatl|Inuktitut|Cseroki|Jiddis|Kurdish|Kurd|Pastu|Szindhi|Nepáli|Szingaléz",
        "6": "Eszperantó|Klingon|Quenya|Sindarin|Dothraki|Valyrian|Interlingua|Volapük|Toki Pona|Lojban|Kopt|Arámi|Akkád|Sumer|Hettita|Főníciai|Egyiptomi|Óegyiptomi|Ószláv|Gót|Óangol|Ófelnémet|Óészaki|Ófrancia|Kaszub|Szorb|Ruszin|Vepsze|Karjalai|Lív|Vót|Manysi|Hanti",
        "7": "Komit|Komi|Udmurt|Mari|Mordvin|Erza|Moksa|Számi|Lapp|Szamojéd|Nyenyec|Enyec|Nganaszan|Szelkup|Korszikai|Szárd|Szicíliai|Occitán|Okcitán|Breton|Korni|Manx|Gall|Rétoromán|Romans|Furlán|Ladino|Galiciai|Asztúriai|Aragóniai|Luxemburgi|Fríz|Alnémet|Bajor|Svájci német|Feröeri|Grönlandi|Kalaallisut|Ainu|Rjúkjúi|Dzongkha|Tibeti|Ujgur|Tuvan|Jakut|Csuvas|Tatár|Baskír|Kalmük|Burját|Csecsen|Ingus|Avar|Lezg|Abház|Oszét|Svan|Mingrél|Laz|Tigrinya|Oromo|Tswana|Sesotho|Shona|Ndebele|Kinyarwanda|Kirundi|Lingala|Wolof|Fula|Bambara|Ewe|Twi|Akan|Luganda|Malajálam|Kannada|Odia|Asszámi|Konkani|Maithili|Szantáli|Mizo|Naga|Bodo|Kashmiri|Kasmíri|Szunda|Madurai|Cebuano|Ilokano|Hiligaynon|Bikol|Waray|Tetum|Fidzsi|Tahiti|Tongai|Rapanui|Naurui|Palaui|Marsalli|Csamorró|Bislama|Tok Pisin|Haiti kreol|Papiamento"
      },
      "aliases": {
        "farszi": "Perzsa",
        "farsi": "Perzsa",
        "kinai": "Kínai",
        "lapp": "Számi",
        "gael": "Skót gael",
        "arab": "Arab",
        "szuahili": "Szuahéli",
        "esperanto": "Eszperantó",
        "tunde": "Quenya"
      }
    },
    {
      "id": "kviz_vilag_orszag",
      "group": "kviz",
      "topicTag": "world_country",
      "style": "concrete",
      "prompt": "Ország a világból",
      "hint": "Pl. európai, ázsiai, amerikai, afrikai vagy óceániai állam",
      "person": false,
      "basic": true,
      "wikiHints": [
        "szuveren allam",
        "orszag",
        "koztarsasag",
        "kiralysag",
        "szigetallam",
        "allam"
      ],
      "tiers": {
        "1": "Magyarország|Németország|Franciaország|Olaszország|Spanyolország|Egyesült Államok|Egyesült Királyság|Japán|Kína|Oroszország",
        "2": "Ausztria|Svájc|Lengyelország|Románia|Horvátország|Görögország|Portugália|Hollandia|Belgium|Svédország|Norvégia|Kanada|Brazília|Ausztrália|Egyiptom",
        "3": "Dánia|Finnország|Izland|Írország|Csehország|Szlovákia|Szlovénia|Szerbia|Ukrajna|Bulgária|Törökország|India|Dél-Korea|Thaiföld|Mexikó|Argentína",
        "4": "Marokkó|Tunézia|Dél-Afrika|Kenya|Nigéria|Izrael|Szaúd-Arábia|Irán|Irak|Vietnám|Indonézia|Fülöp-szigetek|Malajzia|Új-Zéland|Chile|Kolumbia|Peru",
        "5": "Észtország|Lettország|Litvánia|Fehéroroszország|Moldova|Grúzia|Örményország|Azerbajdzsán|Kazahsztán|Pakisztán|Banglades|Nepál|Srí Lanka|Kuba|Jamaica|Costa Rica|Uruguay",
        "6": "Andorra|Monaco|San Marino|Liechtenstein|Vatikán|Málta|Ciprus|Luxemburg|Albánia|Észak-Macedónia|Montenegró|Bosznia-Hercegovina|Mianmar|Kambodzsa|Laosz|Mongólia|Üzbegisztán|Ghána|Etiópia|Tanzánia",
        "7": "Bhután|Brunei|Kelet-Timor|Maldív-szigetek|Seychelle-szigetek|Mauritius|Fidzsi|Szamoa|Tonga|Vanuatu|Palau|Nauru|Tuvalu|Kiribati|Suriname|Guyana|Belize|Paraguay|Bolívia|Ecuador|Panama|Guatemala|Honduras|Nicaragua|Barbados|Bahamák|Dominika|Haiti|Katar|Omán|Jordánia|Libanon|Kuvait|Bahrein|Botswana|Namíbia|Zambia|Zimbabwe|Madagaszkár|Szenegál|Elefántcsontpart|Algéria|Líbia|Kamerun|Szudán|Ruanda|Uganda|Egyesült Arab Emírségek"
      },
      "aliases": {
        "usa": "Egyesült Államok",
        "amerika": "Egyesült Államok",
        "uk": "Egyesült Királyság",
        "anglia": "Egyesült Királyság",
        "nagy britannia": "Egyesült Királyság",
        "costa rica": "Costa Rica",
        "korea": "Dél-Korea",
        "vietnam": "Vietnám",
        "uae": "Egyesült Arab Emírségek",
        "nemet": "Németország",
        "francia": "Franciaország",
        "olasz": "Olaszország",
        "spanyol": "Spanyolország"
      }
    },
    {
      "id": "kr3_kviz_romai_birodalom_elem",
      "group": "kviz",
      "topicTag": "t_rt_nelem",
      "style": "concrete",
      "prompt": "A Római Birodalomhoz kapcsolódó személy vagy fogalom",
      "hint": "Pl. Szenátus, gladiátor, légió, Julius Caesar",
      "person": false,
      "wikiHints": [
        "római birodalom",
        "római tisztségek",
        "római légió",
        "római jog"
      ],
      "enWikiHints": [
        "roman empire",
        "roman republic",
        "roman legion"
      ],
      "tiers": {
        "1": "Szenátus|Gladiátor|Légió|Julius Caesar|Augustus|Nero|Colosseum|Császár|Konzul|Tóga",
        "2": "Patrícius|Plebejus|Tribunus|Centurio|Diktátor|Forum Romanum|Aquaeductus|Amfiteátrum|Pantheon|Triumvirátus",
        "3": "Praetor|Censor|Quaestor|Aedilis|Pontifex Maximus|Prokonzul|Legatus|Legatus Legionis|Pretoriánus|Vesta-szüzek",
        "4": "Szenátor|Lovagrend|Rabszolga|Libertas|Imperium|Pax Romana|SPQR|Curia|Rostra|Baths",
        "5": "Traianus|Hadrianus|Marcus Aurelius|Constantinus|Diocletianus|Caligula|Claudius|Tiberius|Vespasianus|Titus",
        "6": "Scipio Africanus|Hannibál|Cicero|Pompeius|Crassus|Marcus Antonius|Brutus|Cassius|Catilina|Sulla",
        "7": "Marius|Gracchus|Cato|Sallustius|Tacitus|Livius|Vergilius|Horatius|Ovidius|Seneca"
      }
    },
    {
      "id": "kr3_kviz_amerikai_varos",
      "group": "kviz",
      "topicTag": "f_ldrajz",
      "style": "concrete",
      "prompt": "Amerikai nagyváros",
      "hint": "Pl. New York, Chicago, Toronto, Rio de Janeiro",
      "person": false,
      "wikiHints": [
        "amerika nagyvárosai",
        "észak-amerika városai",
        "dél-amerika városai",
        "metropolisz"
      ],
      "enWikiHints": [
        "largest cities in the americas",
        "list of cities in north america"
      ],
      "tiers": {
        "1": "New York|Los Angeles|Chicago|Toronto|Rio de Janeiro|Buenos Aires|São Paulo|Mexikóváros|Miami|San Francisco",
        "2": "Washington|Boston|Las Vegas|Houston|Dallas|Seattle|Philadelphia|Montreal|Vancouver|Lima",
        "3": "Bogotá|Santiago|Caracas|Havanna|Atlanta|Phoenix|Denver|Detroit|New Orleans|Orlando",
        "4": "Ottawa|Calgary|Edmonton|Guadalajara|Monterrey|Belo Horizonte|Brasília|Salvador|Fortaleza|Curitiba",
        "5": "Montevideo|Asunción|La Paz|Quito|Guayaquil|Medellín|Cali|Panamaváros|San José|Santo Domingo",
        "6": "Minneapolis|Portland|San Diego|Austin|Nashville|Charlotte|Baltimore|Pittsburgh|Cleveland|St. Louis",
        "7": "Recife|Porto Alegre|Manaus|Córdoba|Rosario|Valparaíso|Arequipa|Cusco|Barranquilla|Cartagena"
      }
    },
    {
      "id": "kr3_kviz_europai_sziget",
      "group": "kviz",
      "topicTag": "f_ldrajz",
      "style": "concrete",
      "prompt": "Európai sziget",
      "hint": "Pl. Szicília, Korzika, Kréta, Ibiza, Izland",
      "person": false,
      "wikiHints": [
        "európai szigetek",
        "földközi-tenger szigetei",
        "szigetcsoportok",
        "sziget"
      ],
      "enWikiHints": [
        "list of islands of europe",
        "mediterranean islands"
      ],
      "tiers": {
        "1": "Szicília|Korzika|Kréta|Ibiza|Izland|Szardínia|Mallorca|Málta|Ciprus|Rodosz",
        "2": "Nagy-Britannia|Írország|Menorca|Santorini|Míkonosz|Korfu|Madeira|Kanári-szigetek|Azori-szigetek|Baleár-szigetek",
        "3": "Krk|Hvar|Korčula|Brač|Cres|Pag|Rab|Szantorini|Kefalónia|Zákinthosz",
        "4": "Elba|Capri|Ischia|Stromboli|Lipari-szigetek|Lampedusa|Gozo|Dodekanészosz|Kükládok|Jón-szigetek",
        "5": "Man-sziget|Wight-sziget|Jersey|Guernsey|Orkney-szigetek|Shetland-szigetek|Hebridák|Feröer-szigetek|Gotland|Öland",
        "6": "Bornholm|Rügen|Usedom|Sylt|Aland-szigetek|Saaremaa|Hiiumaa|Lofoten|Svalbard|Jan Mayen",
        "7": "Formentera|Cabrera|Leszbosz|Khiosz|Számosz|Naxosz|Párosz|Mílosz|Kárpáthosz|Kósz"
      }
    },
    {
      "id": "kr3_kviz_vilag_zaszlo_szin",
      "group": "kviz",
      "topicTag": "f_ldrajz",
      "style": "creative",
      "prompt": "Ország piros-fehér-kék zászlóval",
      "hint": "Pl. Franciaország, USA, Egyesült Királyság",
      "person": false,
      "wikiHints": [
        "piros-fehér-kék zászló",
        "zászlók",
        "nemzeti zászlók",
        "zászlótan"
      ],
      "enWikiHints": [
        "flags with red, white, and blue"
      ],
      "tiers": {
        "1": "Franciaország|Amerikai Egyesült Államok|Egyesült Királyság|Oroszország|Hollandia|Csehország|Szlovákia|Horvátország|Szerbia|Szlovénia",
        "2": "Norvégia|Izland|Ausztrália|Új-Zéland|Kuba|Chile|Paraguay|Costa Rica|Panama|Thaiföld",
        "3": "Dél-Korea|Észak-Korea|Tajvan|Fülöp-szigetek|Kambodzsa|Laosz|Nepál|Luxemburg|Egyesült Arab Emírségek|Libéria",
        "4": "Puerto Rico|Dominikai Köztársaság|Haiti|Belize|Szamoa|Fidzsi|Tuvalu|Cook-szigetek|Pápua Új-Guinea|Szingapúr",
        "5": "Dél-afrikai Köztársaság|Namíbia|Zöld-foki Köztársaság|Kongói Demokratikus Köztársaság|Észak-Macedónia|Bosznia-Hercegovina|Moldova|Románia|Andorra|Montenegró",
        "6": "Feröer-szigetek|Grönland|Sint Maarten|Curaçao|Aruba|Montserrat|Kajmán-szigetek|Bermuda|Falkland-szigetek|Brit Virgin-szigetek",
        "7": "Amerikai Szamoa|Guam|Északi-Mariana-szigetek|Niue|Tokelau|Wallis és Futuna|Francia Polinézia|Saint-Pierre és Miquelon|Bonaire|Saba"
      }
    },
    {
      "id": "kr3_kviz_irodalmi_mufaj",
      "group": "kviz",
      "topicTag": "irodalom",
      "style": "concrete",
      "prompt": "Irodalmi műfaj",
      "hint": "Pl. Regény, novella, szonett, tragédia, eposz",
      "person": false,
      "wikiHints": [
        "irodalom",
        "műfaj",
        "versforma",
        "líra"
      ],
      "enWikiHints": [
        "literary genre",
        "poetic form",
        "literature"
      ],
      "tiers": {
        "1": "Regény|Novella|Szonett|Tragédia|Eposz|Dráma|Vígjáték|Elbeszélés|Mese|Ballada",
        "2": "Óda|Elégia|Epigramma|Himnusz|Dal|Anekdota|Monda|Legenda|Fábula|Parabola",
        "3": "Kisregény|Karcolat|Humoreszk|Pamflet|Esszé|Publicisztika|Napló|Levélregény|Önéletrajz|Életrajz",
        "4": "Haiku|Tanka|Rondó|Triolett|Villanella|Sestina|Gázela|Hexameter|Pentameter|Disztichon",
        "5": "Tragikomédia|Abszurd dráma|Bohózat|Kamaradráma|Monodráma|Krimiregény|Sci-fi|Fantasy|Kalandregény|Történelmi regény",
        "6": "Mítosz|Szága|Rege|Krónika|Geszta|Példázat|Allegória|Szatíra|Paródia|Groteszk",
        "7": "Ekloga|Idill|Ditirambus|Paeán|Threnos|Bujdosóének|Bordal|Kortárs próza|Posztmodern regény|Fejlődésregény"
      }
    },
    {
      "id": "kr3_kviz_energiatermeles_mod",
      "group": "kviz",
      "topicTag": "technika",
      "style": "concrete",
      "prompt": "Energiaforrás",
      "hint": "Pl. Napenergia, szélenergia, atomerőmű, vízerőmű",
      "person": false,
      "wikiHints": [
        "energia",
        "erőmű",
        "megújuló",
        "technika"
      ],
      "enWikiHints": [
        "energy source",
        "power generation",
        "renewable energy"
      ],
      "tiers": {
        "1": "Napenergia|Szélenergia|Atomerőmű|Vízerőmű|Szén|Kőolaj|Földgáz|Geotermikus energia|Biomassza|Napelem",
        "2": "Szélerőmű|Szélturbina|Árapály-energia|Hullámenergia|Biogáz|Bioetanol|Biodízel|Hidrogén|Üzemanyagcella|Akkumulátor",
        "3": "Hőerőmű|Gázturbina|Gőzturbina|Kogeneráció|Szivattyús tározós erőmű|Távfűtés|Hőszivattyú|Fúziós energia|Maghasadás|Nukleáris reaktor",
        "4": "Naperőmű|Parabolavályús erőmű|Napkollektor|Naptorony|Tengeri szélerőmű|Szárazföldi szélerőmű|Mikro-vízerőmű|Faelgázosítás|Pellet|Faapríték",
        "5": "Lítium-ion akkumulátor|Szilárdtest akkumulátor|Szuperkondenzátor|Lendkerék|Sűrített levegős tárolás|Zöld hidrogén|Kék hidrogén|Szürke hidrogén|Palagáz|Olajpala",
        "6": "Tokamak|Sztellarátor|Gyorsneutronos reaktor|Tóriumreaktor|Kis moduláris reaktor|SMR|Piezoelektromos|Termoelektromos|MHD-generátor|Ozmotikus erőmű",
        "7": "Brimstone-energia|Mesterséges fotoszintézis|Perovszkit napelem|Kvantumpontos napelem|Bórenergie|Mélygeotermikus|Földhőszonda|Hidrotermális|Anaerob emésztés|Pirolízis"
      }
    },
    {
      "id": "kr3_kviz_vilag_fovaros_eu_szomszed",
      "group": "kviz",
      "topicTag": "f_ldrajz",
      "style": "creative",
      "prompt": "Európai nagyváros, ami nem főváros",
      "hint": "Pl. Barcelona, München, Velence, Milánó, Zürich",
      "person": false,
      "wikiHints": [
        "európai városok",
        "nagyvárosok európában",
        "híres városok",
        "turisztikai célpontok"
      ],
      "enWikiHints": [
        "european city",
        "non-capital city",
        "famous city in europe"
      ],
      "tiers": {
        "1": "Barcelona|München|Velence|Milánó|Zürich|Firenze|Hamburg|Frankfurt|Manchester|Liverpool",
        "2": "Lyon|Marseille|Nizza|Salzburg|Innsbruck|Nápoly|Torino|Sevilla|Valencia|Bilbao",
        "3": "Köln|Stuttgart|Düsseldorf|Lipcse|Drezda|Genf|Bázel|Bologna|Verona|Pisa",
        "4": "Krakkó|Gdańsk|Wrocław|Brno|Kassa|Graz|Linz|Antwerpen|Brugge|Gent",
        "5": "Rotterdam|Eindhoven|Utrecht|Glasgow|Edinburgh|Birmingham|Bristol|Oxford|Cambridge|Toulouse",
        "6": "Bordeaux|Strasbourg|Lille|Porto|Málaga|Granada|Toledo|Cordoba|Göteborg|Malmö",
        "7": "Aarhus|Bergen|Trondheim|Tampere|Turku|Thesszaloniki|Dubrovnik|Split|Kolozsvár|Temesvár"
      }
    },
    {
      "id": "kr3_kviz_noveny_orvosi_hasznalat",
      "group": "kviz",
      "topicTag": "biol_gia",
      "style": "concrete",
      "prompt": "Ismert gyógynövény",
      "hint": "Pl. Kamilla, aloe vera, gyömbér, ginzeng, levendula",
      "person": false,
      "wikiHints": [
        "gyógynövények",
        "fitoterápia",
        "természetgyógyászat",
        "gyógyhatású növények"
      ],
      "enWikiHints": [
        "medicinal plant",
        "herbal medicine",
        "healing herb"
      ],
      "tiers": {
        "1": "kamilla|aloe vera|gyömbér|ginzeng|levendula|csalán|hársfa|menta|zsálya|körömvirág",
        "2": "fokhagyma|kurkuma|csipkebogyó|bodza|echinacea|orbáncfű|citromfű|macskagyökér|édesgyökér|ánizs",
        "3": "cickafark|pitypang|borsmenta|kakukkfű|rozmaring|bazsalikom|oregánó|fahéj|szegfűszeg|kömény",
        "4": "édeskömény|pásztortáska|lándzsás útifű|zsurló|diólevél|szederlevél|málnalevél|fekete áfonya|goji bogyó|homoktövis",
        "5": "máriatövis|ginkgo biloba|aranyvessző|kálmos|angelikagyökér|tárnics|üröm|fagyöngy|boróka|fűzfakéreg",
        "6": "ashwagandha|rhodiola|szúrós gyöngyajak|galagonya|vadgesztenye|árnika|fekete nadálytő|kőrisfakéreg|kutyabenge|szénafű",
        "7": "boswellia|szibériai ginzeng|astragalus|schisandra|gotu kola|bacopa|maca|spirulina|chlorella|reishi gomba"
      }
    },
    {
      "id": "kr2_kviz_europai_varos",
      "group": "kviz",
      "topicTag": "eur_pai_nagyv_rosok",
      "style": "concrete",
      "prompt": "Európai nagyváros",
      "hint": "Ismert fővárosok és jelentős európai nagyvárosok",
      "person": false,
      "wikiHints": [
        "európai város",
        "nagyváros",
        "főváros",
        "európa"
      ],
      "enWikiHints": [
        "european city",
        "metropolis",
        "capital",
        "europe"
      ],
      "tiers": {
        "1": "London|Párizs|Berlin|Róma|Madrid|Bécs|Prága|Budapest|Amszterdam|Barcelona",
        "2": "München|Milánó|Velence|Firenze|Nápoly|Sevilla|Valencia|Lisszabon|Porto|Zürich",
        "3": "Genf|Brüsszel|Antwerpen|Rotterdam|Hamburg|Frankfurt|Köln|Stuttgart|Drezda|Lipcse",
        "4": "Krakkó|Varsó|Gdansk|Wroclaw|Poznan|Brno|Pozsony|Kassa|Zágráb|Split",
        "5": "Belgrád|Szófia|Bukarest|Kolozsvár|Temesvár|Isztambul|Athén|Szaloniki|Koppenhága|Stockholm",
        "6": "Oslo|Helsinki|Dublin|Edinburgh|Manchester|Liverpool|Birmingham|Glasgow|Lyon|Marseille",
        "7": "Toulouse|Nizza|Bordeaux|Strasbourg|Lille|Torino|Bologna|Palermo|Genova|Verona|Malaga|Bilbao|Zaragoza|Graz|Salzburg|Innsbruck"
      },
      "aliases": {
        "parizs": "Párizs",
        "roma": "Róma",
        "becs": "Bécs",
        "praga": "Prága",
        "munchen": "München",
        "milano": "Milánó",
        "napoly": "Nápoly",
        "zurich": "Zürich"
      }
    },
    {
      "id": "kviz_tudos",
      "group": "kviz",
      "topicTag": "scientist",
      "style": "concrete",
      "prompt": "Világhírű tudós vagy feltaláló",
      "hint": "Pl. fizikus, kémikus, matematikus, biológus vagy mérnök",
      "person": true,
      "wikiHints": [
        "tudos",
        "feltalalo",
        "fizikus",
        "kemikus",
        "matematikus",
        "biologus",
        "csillagasz",
        "mernok",
        "kutato",
        "nobel-dijas",
        "nobel dijas"
      ],
      "tiers": {
        "1": "Albert Einstein|Isaac Newton|Nikola Tesla|Marie Curie|Thomas Edison|Galileo Galilei|Charles Darwin",
        "2": "Stephen Hawking|Alexander Graham Bell|Leonardo da Vinci|Arkhimédész|Püthagorasz|Louis Pasteur|Alexander Fleming|Alan Turing|Wright fivérek",
        "3": "Johannes Kepler|Kopernikusz|Nikolausz Kopernikusz|Michael Faraday|James Clerk Maxwell|Niels Bohr|Max Planck|Werner Heisenberg|Erwin Schrödinger|Richard Feynman|Carl Sagan|Gregor Mendel|Rosalind Franklin|James Watson|Francis Crick|Ada Lovelace|Tim Berners-Lee",
        "4": "Blaise Pascal|René Descartes|Carl Friedrich Gauss|Leonhard Euler|Pierre de Fermat|Euklidész|Antoine Lavoisier|Dmitrij Mengyelejev|Alfred Nobel|Wilhelm Röntgen|Heinrich Hertz|Georg Ohm|Alessandro Volta|André-Marie Ampère|James Watt|Robert Boyle|John Dalton|Robert Hooke|Antoni van Leeuwenhoek",
        "5": "J. Robert Oppenheimer|Enrico Fermi|Ernest Rutherford|J. J. Thomson|Paul Dirac|Wolfgang Pauli|Murray Gell-Mann|Peter Higgs|Edwin Hubble|Vera Rubin|Katherine Johnson|Grace Hopper|John von Neumann|Neumann János|Szent-Györgyi Albert|Semmelweis Ignác|Karikó Katalin|Bolyai János|Eötvös Loránd|Teller Ede|Wigner Jenő|Szilárd Leó",
        "6": "Johannes Gutenberg|Gottfried Wilhelm Leibniz|Tycho Brahe|Edmond Halley|William Herschel|Caroline Herschel|Hipparchosz|Eratoszthenész|Hippokratész|Galénosz|Avicenna|Ibn Színá|Al-Hvárizmi|Fibonacci|Évariste Galois|Bernhard Riemann|David Hilbert|Kurt Gödel|Georg Cantor|Srinivasa Ramanujan|Emmy Noether|Sofja Kovalevszkaja",
        "7": "Lise Meitner|Chien-Shiung Wu|Jocelyn Bell Burnell|Henrietta Swan Leavitt|Cecilia Payne-Gaposchkin|Rachel Carson|Jane Goodall|Dian Fossey|Konrad Lorenz|Ivan Pavlov|B. F. Skinner|Sigmund Freud|Carl Jung|Noam Chomsky|Claude Shannon|Marvin Minsky|John McCarthy|Dennis Ritchie|Ken Thompson|Linus Torvalds|Guido van Rossum|Vint Cerf|Robert Kahn|Hedy Lamarr|Niklaus Wirth|Donald Knuth|Bjarne Stroustrup|James Gosling|Niels Henrik Abel|Augustin-Louis Cauchy|Joseph Fourier|Pierre-Simon Laplace|Daniel Bernoulli|Humphry Davy|Linus Pauling|Fritz Haber|Carl Bosch|Robert Koch|Emil von Behring|Paul Ehrlich|Tu Youyou|Kary Mullis|Jennifer Doudna|Emmanuelle Charpentier"
      },
      "aliases": {
        "einstein": "Albert Einstein",
        "newton": "Isaac Newton",
        "tesla": "Nikola Tesla",
        "curie": "Marie Curie",
        "edison": "Thomas Edison",
        "galilei": "Galileo Galilei",
        "darwin": "Charles Darwin",
        "hawking": "Stephen Hawking",
        "turing": "Alan Turing",
        "mengyelejev": "Dmitrij Mengyelejev",
        "mendeleev": "Dmitrij Mengyelejev",
        "archimedes": "Arkhimédész",
        "pitagorasz": "Püthagorasz",
        "schrodinger": "Erwin Schrödinger",
        "feynman": "Richard Feynman",
        "pasteur": "Louis Pasteur",
        "oppenheimer": "J. Robert Oppenheimer"
      }
    },
    {
      "id": "krn_kviz_kemiai_elem_ami_az_emberi_testbe",
      "group": "kviz",
      "topicTag": "history",
      "style": "creative",
      "prompt": "Kémiai elem, ami az emberi testben is megtalálható",
      "hint": "Pl. alapvető kémiai elem a periódusos rendszerből, amire a szervezetnek szüksége van",
      "person": false,
      "wikiHints": [
        "kemiai elem",
        "emberi test",
        "oxigen",
        "szen",
        "vas",
        "kalcium"
      ],
      "enWikiHints": [
        "chemical element",
        "human body",
        "oxygen",
        "carbon",
        "iron",
        "calcium"
      ],
      "tiers": {
        "1": "oxigén|szén|hidrogén|nitrogén|vas|kalcium|nátrium",
        "2": "kálium|magnézium|foszfor|kén|klór|cink|jód",
        "3": "réz|szelén|mangán|fluor|króm|kobalt|molibdén",
        "4": "szilícium|bór|vanádium|alumínium|ón|nikkel|bróm",
        "5": "arzén|ólom|arany|ezüst|titán|kadmium|higany",
        "6": "stroncium|bárium|lítium|rubídium|cérium|urán|berillium",
        "7": "tungsten|bizmut|antimon|gallium|indium|tallium|szkandium"
      },
      "aliases": {
        "o2": "oxigén",
        "fe": "vas",
        "ca": "kalcium",
        "na": "nátrium",
        "mg": "magnézium"
      }
    },
    {
      "id": "krn_kviz_nyelv_ami_nem_latin_betukkel_ir",
      "group": "kviz",
      "topicTag": "wordplay",
      "style": "creative",
      "prompt": "Nyelv, ami nem latin betűkkel ír",
      "hint": "Pl. olyan nyelv, ami cirill, arab, görög, héber vagy ázsiai írásrendszert használ",
      "person": false,
      "wikiHints": [
        "irasrendszer",
        "cirill",
        "arab",
        "gorog",
        "kinai",
        "japan"
      ],
      "enWikiHints": [
        "non-latin script",
        "cyrillic",
        "arabic",
        "greek",
        "chinese",
        "japanese"
      ],
      "tiers": {
        "1": "orosz|kínai|japán|koreai|arab|görög|héber",
        "2": "ukrán|bolgár|szerb|hindi|thai|perzsa|grúz",
        "3": "örmény|belarusz|macedón|kazah|bengáli|tamil|telugu",
        "4": "urdu|nepáli|maráthi|gudzsarati|pandzsábi|burmai|khmer",
        "5": "lao|szinhala|tibeti|mongol|amhara|tigrinya|jiddis",
        "6": "márvadi|malajálam|kannada|odija|pashtu|szindhi|kasmíri",
        "7": "szanszkrit|cseroki|inuktitut|tatár|kirgiz|tádzsik|baskír"
      },
      "aliases": {
        "mandarin": "kínai",
        "fárszi": "perzsa",
        "fehérorosz": "belarusz",
        "görg": "görög"
      }
    },
    {
      "id": "krn_kviz_orszag_aminek_allat_van_a_zaszla",
      "group": "kviz",
      "topicTag": "geo_country",
      "style": "creative",
      "prompt": "Ország, aminek állat van a zászlaján",
      "hint": "Pl. olyan állam, amelynek zászlaján sas, oroszlán, sárkány vagy más állat szerepel",
      "person": false,
      "wikiHints": [
        "zaszlo",
        "allat",
        "mexiko",
        "wales",
        "albania",
        "srí lanka"
      ],
      "enWikiHints": [
        "flag with animal",
        "mexico",
        "albania",
        "sri lanka",
        "bhutan"
      ],
      "tiers": {
        "1": "Mexikó|Albánia|Srí Lanka|Bhután|Wales|Kazahsztán|Egyiptom",
        "2": "Spanyolország|Szerbia|Montenegró|Moldova|Horvátország|Zambia|Zimbabwe",
        "3": "Uganda|Pápua Új-Guinea|Guatemala|Ecuador|Peru|Bolívia|Paraguay",
        "4": "Dominika|Fidzsi|Kiribati|Málta|Andorra|Brunei|Omán",
        "5": "Szaúd-Arábia|Irán|Kambodzsa|Kenya|Angola|Malawi|Szváziföld",
        "6": "Belize|Ciprus|Falkland-szigetek|Gibraltár|Jersey|Guernsey|Man-sziget",
        "7": "Saint Helena|Szamoa|Amerikai Szamoa|Bermuda|Kajmán-szigetek|Turks- és Caicos-szigetek"
      },
      "aliases": {
        "sri lanka": "Srí Lanka",
        "bhutan": "Bhután",
        "egyiptom": "Egyiptom",
        "spanyol": "Spanyolország"
      }
    },
    {
      "id": "krn_kviz_a_vilag_het_csodajanak_egyike_re",
      "group": "kviz",
      "topicTag": "history",
      "style": "concrete",
      "prompt": "A világ hét csodájának egyike (régi vagy új)",
      "hint": "Pl. az ókori vagy az új hét világcsoda valamelyik híres építménye",
      "person": false,
      "wikiHints": [
        "het csoda",
        "vilagcsoda",
        "piramis",
        "kolosszeum",
        "taj mahal",
        "kinai nagy fal"
      ],
      "enWikiHints": [
        "wonders of the world",
        "giza pyramid",
        "colosseum",
        "taj mahal",
        "great wall of china"
      ],
      "tiers": {
        "1": "Gízai nagy piramis|Kínai nagy fal|Colosseum|Tádzs Mahal|Machu Picchu|Megváltó Krisztus szobra|Petra",
        "2": "Chichén Itzá|Babiloni függőkert|Rhodoszi kolosszus|Alexandriai világítótorony|Artemisz temploma|Olümpiai Zeusz-szobor|Halikarnasszoszi mauzóleum",
        "3": "Kheopsz-piramis|Pharoszi világítótorony|Riói Krisztus-szobor|Római Colosseum|Nagy fal|Zeusz-szobor|Mauzóleum",
        "4": "Agrai Tádzs Mahal|Eszközök|Nagy piramis|Efezusi Artemisz-templom|Babiloni kert|Khephren-piramis|Mükerinosz-piramis",
        "5": "Szfinx|Stonehenge|Eiffel-torony|Húsvét-szigeti szobrok|Acropolis|Sagrada Família|Angkorvat",
        "6": "Alhambra|Neuschwanstein|Hagia Sophia|Piramisok|Babilon|Szent Péter-bazilika|Kreml",
        "7": "Timbuktu|Kiyomizu-dera|Potala-palota|Borobudur|Sydney Operaház|Szabadság-szobor|Vezúv"
      },
      "aliases": {
        "tádzs mahal": "Tádzs Mahal",
        "colosseum": "Colosseum",
        "kheopsz": "Kheopsz-piramis",
        "kínai fal": "Kínai nagy fal",
        "nagy fal": "Kínai nagy fal"
      }
    },
    {
      "id": "krn_kviz_fovaros_aminek_a_neve_ugyanaz_mi",
      "group": "kviz",
      "topicTag": "geo_city",
      "style": "creative",
      "prompt": "Főváros, aminek a neve ugyanaz, mint az országé (vagy majdnem)",
      "hint": "Pl. olyan főváros, amely megegyezik vagy nagyon hasonlít az állam nevéhez",
      "person": false,
      "wikiHints": [
        "fovaros",
        "orszag",
        "azonos nev",
        "monaco",
        "szingapur",
        "luxembourg"
      ],
      "enWikiHints": [
        "capital city",
        "same name as country",
        "monaco",
        "singapore",
        "luxembourg"
      ],
      "tiers": {
        "1": "Monaco|Szingapúr|Luxemburg|Vatikán|Kuvaitváros|Mexikóváros|Tunisz",
        "2": "Algír|Dzsibuti|Andorra la Vella|San Marino|Panama|Guatemala|Brazíliaváros",
        "3": "Szöul|Baku|Tbilisi|Tokió|Belizeváros|Bissau|Szão Tomé",
        "4": "Nairobi|Kairó|Bagdad|Damaszkusz|Bejrút|Amman|Teherán",
        "5": "Lisszabon|Madrid|Róma|Párizs|Berlin|Bécs|Prága",
        "6": "Budapest|Pozsony|Varsó|Kijev|Bukarest|Szófia|Belgrád",
        "7": "Athén|Ankara|Moszkva|Peking|Újdelhi|Canberra|Ottawa"
      },
      "aliases": {
        "kuvait": "Kuvaitváros",
        "mexikó": "Mexikóváros",
        "brazília": "Brazíliaváros",
        "andorra": "Andorra la Vella"
      }
    },
    {
      "id": "krn_kviz_europai_orszag_amelyiknek_nincs",
      "group": "kviz",
      "topicTag": "geo_country",
      "style": "creative",
      "prompt": "Európai ország, amelyiknek nincs tengere",
      "hint": "Pl. olyan szárazföldi állam Európában, amelyik nem határos tengerrel",
      "person": false,
      "wikiHints": [
        "szarazfoldi orszag",
        "tenger nelkul",
        "europa",
        "magyarorszag",
        "ausztria",
        "svajc"
      ],
      "enWikiHints": [
        "landlocked country",
        "europe",
        "hungary",
        "austria",
        "switzerland"
      ],
      "tiers": {
        "1": "Magyarország|Ausztria|Svájc|Csehország|Szlovákia|Szerbia|Luxemburg",
        "2": "Fehéroroszország|Moldova|Észak-Macedónia|Koszovó|Andorra|Liechtenstein|San Marino",
        "3": "Vatikán|Örményország|Azerbajdzsán|Kazahsztán|Törökország|Oroszország|Ukrajna",
        "4": "Lengyelország|Románia|Bulgária|Horvátország|Szlovénia|Bosznia-Hercegovina|Montenegró",
        "5": "Albánia|Görögország|Olaszország|Franciaország|Spanyolország|Portugália|Németország",
        "6": "Hollandia|Belgium|Dánia|Svédország|Norvégia|Finnország|Egyesült Királyság",
        "7": "Írország|Izland|Észtország|Lettország|Litvánia|Málta|Ciprus"
      },
      "aliases": {
        "belarusz": "Fehéroroszország",
        "cseh": "Csehország",
        "macedónia": "Észak-Macedónia",
        "vatikánváros": "Vatikán"
      }
    },
    {
      "id": "krn_kviz_tenger_neve",
      "group": "kviz",
      "topicTag": "nature",
      "style": "concrete",
      "prompt": "Tenger neve",
      "hint": "Pl. Földközi-tenger, Adriai-tenger, Fekete-tenger vagy Vörös-tenger",
      "person": false,
      "wikiHints": [
        "tenger",
        "foldrajz",
        "viz",
        "ocean",
        "part",
        "terkep"
      ],
      "enWikiHints": [
        "sea",
        "mediterranean",
        "adriatic",
        "geography",
        "ocean"
      ],
      "tiers": {
        "1": "Földközi-tenger|Adriai-tenger|Fekete-tenger|Vörös-tenger|Északi-tenger|Balti-tenger|Égei-tenger|Karib-tenger",
        "2": "Holt-tenger|Kaszpi-tenger|Jón-tenger|Tirrén-tenger|Márvány-tenger|Norvég-tenger|Barents-tenger|Sárga-tenger",
        "3": "Kelet-kínai-tenger|Dél-kínai-tenger|Japán-tenger|Bering-tenger|Kelták tengere|Ír-tenger|Fehér-tenger|Azovi-tenger",
        "4": "Arab-tenger|Fülöp-tenger|Jávai-tenger|Korall-tenger|Tasman-tenger|Sargasso-tenger|Beaufort-tenger|Kara-tenger",
        "5": "Laptyev-tenger|Kelet-szibériai-tenger|Csukcs-tenger|Okhotszki-tenger|Ohotszki-tenger|Andamán-tenger|Celebesz-tenger|Sulu-tenger",
        "6": "Banda-tenger|Timor-tenger|Arafura-tenger|Ligur-tenger|Alborán-tenger|Balear-tenger|Kréta-tenger|Trák-tenger",
        "7": "Weddell-tenger|Ross-tenger|Amundsen-tenger|Bellingshausen-tenger|Labrador-tenger|Baffin-öböl|Scotia-tenger"
      },
      "aliases": {
        "adria": "Adriai-tenger",
        "foldkozi": "Földközi-tenger",
        "fekete": "Fekete-tenger",
        "voros": "Vörös-tenger",
        "egei": "Égei-tenger",
        "karib": "Karib-tenger"
      }
    },
    {
      "id": "krn_kviz_orszag_ahol_meg_ma_is_kiralysag",
      "group": "kviz",
      "topicTag": "geo_country",
      "style": "creative",
      "prompt": "Ország, ahol még ma is királyság van",
      "hint": "Pl. Egyesült Királyság, Spanyolország, Svédország vagy Japán",
      "person": false,
      "wikiHints": [
        "kiralysag",
        "orszag",
        "monarchia",
        "kiraly",
        "kiralynő",
        "allamforma"
      ],
      "enWikiHints": [
        "monarchy",
        "kingdom",
        "country",
        "king",
        "queen"
      ],
      "tiers": {
        "1": "Egyesült Királyság|Spanyolország|Svédország|Norvégia|Dánia|Hollandia|Belgium|Japán",
        "2": "Thaiföld|Szaúd-Arábia|Jordánia|Marokkó|Luxemburg|Monaco|Liechtenstein|Ausztrália",
        "3": "Kanada|Új-Zéland|Katar|Kuvait|Bahrein|Omán|Egyesült Arab Emírségek|Brunei",
        "4": "Kambodzsa|Malajzia|Bhután|Nepál|Tonga|Szamoa|Lesotho|Eswatini",
        "5": "Jamaica|Bahamák|Barbados|Belize|Pápua Új-Guinea|Salamon-szigetek|Tuvalu|Vatikán",
        "6": "Andorra|Antigua és Barbuda|Grenada|Saint Lucia|Saint Kitts és Nevis|Saint Vincent",
        "7": "Anglia|Skócia|Wales|Észak-Írország|Grönland|Curaçao|Aruba"
      },
      "aliases": {
        "uk": "Egyesült Királyság",
        "anglia": "Anglia",
        "eae": "Egyesült Arab Emírségek",
        "uae": "Egyesült Arab Emírségek",
        "szaud": "Szaúd-Arábia"
      }
    },
    {
      "id": "krn_kviz_hires_okori_vagy_kozepkori_epitm",
      "group": "kviz",
      "topicTag": "history",
      "style": "concrete",
      "prompt": "Híres ókori vagy középkori építmény a világon",
      "hint": "Pl. Kolosszeum, gízai piramisok, Kínai nagy fal vagy Angkorvat",
      "person": false,
      "wikiHints": [
        "epuletek",
        "okor",
        "kozepkor",
        "muemlek",
        "tortenelem",
        "vilagcsoda"
      ],
      "enWikiHints": [
        "ancient monument",
        "medieval building",
        "colosseum",
        "pyramid",
        "great wall"
      ],
      "tiers": {
        "1": "Gízai piramisok|Kolosszeum|Kínai nagy fal|Akropolisz|Parthenón|Stonehenge|Machu Picchu|Petra",
        "2": "Angkorvat|Chichén Itzá|Notre-Dame|Hagia Sophia|Tádzs Mahal|Pisa-i ferde torony|Pantheon|Szfinx",
        "3": "Mont-Saint-Michel|Alhambra|Neuschwanstein|Tower of London|Krak des Chevaliers|Várna|Buda vára|Visegrádi vár",
        "4": "Babiloni függőkertek|Alexandriai világítótorony|Epheszoszi Artemisz-templom|Rodoszi kolosszus|Zeusz-szobor|Halikarnasszoszi mauzóleum",
        "5": "Karnaki templom|Luxori templom|Abu Szimbel|Persepolis|Bámiján|Borobudur|Tikal|Teotihuacán",
        "6": "Carcassonne|Siena-i katedrális|Chartres-i katedrális|Kölni dóm|Szent Márk-bazilika|Dózse-palota|Kreml",
        "7": "San Gimignano|Pont du Gard|Himeji kastély|Tiltott Város|Kölner Dom|Károly híd|Hradzsin"
      },
      "aliases": {
        "piramisok": "Gízai piramisok",
        "nagy fal": "Kínai nagy fal",
        "pisa": "Pisa-i ferde torony",
        "taj mahal": "Tádzs Mahal",
        "notre dame": "Notre-Dame",
        "colosseum": "Kolosszeum"
      }
    },
    {
      "id": "krn_kviz_allat_ami_a_nemzeti_jelkepe_vagy",
      "group": "kviz",
      "topicTag": "animal",
      "style": "creative",
      "prompt": "Állat, ami a nemzeti jelképe vagy címerállata egy országnak",
      "hint": "Pl. sas, oroszlán, kenguru, panda vagy turul",
      "person": false,
      "wikiHints": [
        "cimerallat",
        "nemzeti jelkep",
        "allat",
        "orszag",
        "heraldika",
        "szimbolum"
      ],
      "enWikiHints": [
        "national animal",
        "coat of arms",
        "symbol",
        "eagle",
        "lion"
      ],
      "tiers": {
        "1": "Sas|Oroszlán|Fehérfejű rétisas|Kenguru|Panda|Kivi|Tigris|Elefánt",
        "2": "Turul|Medve|Barnamedve|Hód|Gólya|Bölény|Ló|Farkas",
        "3": "Páva|Sárkány|Egyszarvú|Bika|Kakas|Galli kakas|Láma|Kondorkeselyű",
        "4": "Emu|Koala|Tazmán ördög|Jegesmedve|Zebra|Zsiráf|Orrszarvú|Leopárd",
        "5": "Hópárduc|Jaguár|Puma|Tukan|Krokodil|Kígyó|Sólyom|Királykobra",
        "6": "Szalamandra|Vaddisznó|Szarvas|Rénszarvas|Jávorszarvas|Bivaly|Víziló|Antilop",
        "7": "Gepárd|Hárpia|Kék daru|Kvazál|Keczál|Arara|Komodói varánusz"
      },
      "aliases": {
        "retisas": "Fehérfejű rétisas",
        "unikornis": "Egyszarvú",
        "kondor": "Kondorkeselyű",
        "kakas": "Kakas",
        "medve": "Medve"
      }
    },
    {
      "id": "krn_kviz_barmelyik_orszag_fovarosa",
      "group": "kviz",
      "topicTag": "geo_city",
      "style": "concrete",
      "prompt": "Bármelyik ország fővárosa",
      "hint": "Pl. Budapest, Párizs, Tokió, Washington vagy más főváros",
      "person": false,
      "wikiHints": [
        "fovaros",
        "orszag",
        "europa",
        "azsia",
        "amerika",
        "varos"
      ],
      "enWikiHints": [
        "capital city",
        "capital",
        "world capitals",
        "city"
      ],
      "tiers": {
        "1": "Budapest|Párizs|London|Berlin|Róma|Madrid|Bécs",
        "2": "Prága|Pozsony|Varsó|Moszkva|Tokió|Peking|Washington",
        "3": "Amszterdam|Brüsszel|Lisszabon|Athén|Zürich|Stockholm|Oslo|Koppenhága",
        "4": "Helsinki|Dublin|Bukarest|Szófia|Belgrád|Zágráb|Ljubljana|Kijev",
        "5": "Kairó|Ankara|Teherán|Új-Delhi|Bangkok|Szöul|Canberra|Ottawa",
        "6": "Mexikóváros|Brazíliaváros|Buenos Aires|Santiago|Lima|Bogotá|Kuala Lumpur|Szingapúr",
        "7": "Reykjavík|Tallinn|Riga|Vilnius|Minszk|Tbiliszi|Jereván|Baku"
      },
      "aliases": {
        "parizs": "Párizs",
        "roma": "Róma",
        "becs": "Bécs",
        "praga": "Prága",
        "tokio": "Tokió",
        "varso": "Varsó"
      }
    },
    {
      "id": "krn_kviz_hosszu_nevu_orszag",
      "group": "kviz",
      "topicTag": "geo_country",
      "style": "creative",
      "prompt": "Hosszú nevű ország",
      "hint": "Pl. Bosznia-Hercegovina, Új-Zéland, Dél-Afrikai Köztársaság",
      "person": false,
      "wikiHints": [
        "orszag",
        "hosszu nev",
        "foldrajz",
        "allam",
        "vilag",
        "terkep"
      ],
      "enWikiHints": [
        "country name",
        "long name",
        "geography",
        "sovereign state"
      ],
      "tiers": {
        "1": "Bosznia-Hercegovina|Egyesült Királyság|Amerikai Egyesült Államok|Magyarország|Spanyolország|Németország|Franciaország",
        "2": "Olaszország|Görögország|Törökország|Svédország|Finnország|Dél-Afrikai Köztársaság|Szaúd-Arábia",
        "3": "Egyesült Arab Emírségek|Fülöp-szigetek|Dominikai Köztársaság|Csehország|Szlovákia|Horvátország|Lengyelország|Bulgária",
        "4": "Pápua Új-Guinea|Trinidad és Tobago|Antigua és Barbuda|Saint Vincent és a Grenadine-szigetek|São Tomé és Príncipe|Közép-afrikai Köztársaság|Egyenlítői-Guinea|Brazília",
        "5": "Svájci Államszövetség|Kínai Népköztársaság|Oroszországi Föderáció|Koreai Köztársaság|Koreai Népi Demokratikus Köztársaság|Vietnami Szocialista Köztársaság|Kongói Demokratikus Köztársaság|Sierra Leone",
        "6": "Burkina Faso|Madagaszkár|Kazahsztán|Üzbegisztán|Türkmenisztán|Tádzsikisztán|Kirgizisztán|Azerbajdzsán",
        "7": "Macedónia|Észak-Macedónia|Kelet-Timor|Brunei Darussalam|Marshall-szigetek|Salamon-szigetek|Mikronézia|Mauritius"
      },
      "aliases": {
        "usa": "Amerikai Egyesült Államok",
        "bosznia": "Bosznia-Hercegovina",
        "del-afrika": "Dél-Afrikai Köztársaság",
        "emiratusok": "Egyesült Arab Emírségek",
        "egyesult kiralysag": "Egyesült Királyság",
        "papua": "Pápua Új-Guinea"
      }
    },
    {
      "id": "krn_kviz_jel_vagy_forma_ami_gyakran_szere",
      "group": "kviz",
      "topicTag": "geo_country",
      "style": "creative",
      "prompt": "Jel vagy forma, ami gyakran szerepel zászlókon",
      "hint": "Pl. csillag, kereszt, félhold, nap, sáv vagy sas",
      "person": false,
      "wikiHints": [
        "zaszlo",
        "jelkep",
        "csillag",
        "kereszt",
        "felhold",
        "heraldika"
      ],
      "enWikiHints": [
        "flag symbol",
        "star",
        "cross",
        "crescent",
        "vexillology"
      ],
      "tiers": {
        "1": "Csillag|Kereszt|Félhold|Nap|Kör|Csík|Háromszög",
        "2": "Sas|Oroszlán|Korona|Címer|Vízszintes sáv|Függőleges sáv|Átlós sáv",
        "3": "Juharlevél|Sárkány|Pajzs|Kard|Horgony|Rombusz|Kocka|Pálmafa",
        "4": "Dávid-csillag|Skandináv kereszt|András-kereszt|Gyümölcsfa|Cédrusfa|Sas madár|Madár|Hal",
        "5": "Súly|Búzakalász|Olajág|Babérkoszorú|Sarló és kalapács|Tengerészcsomó|Földgömb|Térkép",
        "6": "Liliom|Keresztvágás|Háromlábú szimbólum|Vörös korong|Kék mező|Sakktábla|Napkerék|Szarvas",
        "7": "Szivárvány|Tűz|Hullám|Hegy|Szikla|Kígyó|Bölény|Vitorla"
      },
      "aliases": {
        "csillag": "Csillag",
        "kereszt": "Kereszt",
        "felhold": "Félhold",
        "juharlevel": "Juharlevél",
        "cimer": "Címer",
        "sas": "Sas"
      }
    },
    {
      "id": "krn_kviz_hegyseg_a_vilagon",
      "group": "kviz",
      "topicTag": "geo_country",
      "style": "concrete",
      "prompt": "Hegység a világon",
      "hint": "Pl. Alpok, Himalája, Kárpátok, Andok vagy Mátra",
      "person": false,
      "wikiHints": [
        "hegyseg",
        "alpok",
        "himalaja",
        "karpatok",
        "andok",
        "foldrajz"
      ],
      "enWikiHints": [
        "mountain range",
        "alps",
        "himalayas",
        "andes",
        "rockies"
      ],
      "tiers": {
        "1": "Alpok|Himalája|Kárpátok|Andok|Sziklás-hegység|Pireneusok|Mátra",
        "2": "Bükk|Börzsöny|Bakony|Mecsek|Pilis|Kaukázus|Urál",
        "3": "Appalache-hegység|Appenninek|Balkán-hegység|Atlasz-hegység|Tátra|Magas-Tátra|Alacsony-Tátra|Fogarasi-havasok",
        "4": "Zempléni-hegység|Mátraalja|Vértes|Gerecse|Budai-hegység|Visegrádi-hegység|Kőszegi-hegység|Soproni-hegység",
        "5": "Karakorum|Pamír|Tien-san|Kunlun|Hindukus|Zagrosz|Taurus|Altaj",
        "6": "Dolomitok|Jura|Fekete-erdő|Harz|Skandináv-hegység|Rodope|Rila|Pirin",
        "7": "Sierra Nevada|Kaszkádok|Sárkány-hegység|Nagy-Vízválasztó-hegység|Déli-Alpok|Kunlun-hegység|Cserhát|Velencei-hegység"
      },
      "aliases": {
        "alpok": "Alpok",
        "himalaja": "Himalája",
        "karpatok": "Kárpátok",
        "matra": "Mátra",
        "bukk": "Bükk",
        "tatra": "Tátra"
      }
    },
    {
      "id": "krn_kviz_tengerparti_nyaraloorszag_europa",
      "group": "kviz",
      "topicTag": "travel",
      "style": "creative",
      "prompt": "Tengerparti nyaralóország Európában",
      "hint": "Pl. Horvátország, Görögország, Olaszország, Spanyolország vagy Ciprus",
      "person": false,
      "wikiHints": [
        "tengerpart",
        "nyaralas",
        "europa",
        "horvatorszag",
        "gorogorszag",
        "spanyolorszag"
      ],
      "enWikiHints": [
        "european beach",
        "vacation country",
        "croatia",
        "greece",
        "spain"
      ],
      "tiers": {
        "1": "Horvátország|Görögország|Olaszország|Spanyolország|Portugália|Franciaország|Ciprus",
        "2": "Málta|Montenegró|Bulgária|Albánia|Törökország|Szlovénia|Hollandia",
        "3": "Németország|Lengyelország|Dánia|Svédország|Norvégia|Finnország|Írország|Egyesült Királyság",
        "4": "Belgium|Észtország|Lettország|Litvánia|Románia|Ukrajna|Oroszország|Monaco",
        "5": "Grúzia|Izland|Bosznia-Hercegovina|Málta szigete|Szardínia|Szicília|Kréta|Mallorca",
        "6": "Korszikai partok|Rodosz|Korfu|Ibiza|Kanári-szigetek|Azori-szigetek|Madeira|Dalmatia",
        "7": "Isztria|Amalfi-part|Costa Brava|Costa del Sol|Côte d’Azur|Algarve|Napospart|Sarti"
      },
      "aliases": {
        "horvatok": "Horvátország",
        "gorogok": "Görögország",
        "spanyolok": "Spanyolország",
        "olaszok": "Olaszország",
        "ciprus": "Ciprus",
        "malta": "Málta"
      }
    },
    {
      "id": "krn_kviz_hires_festo_akit_szinte_mindenki",
      "group": "kviz",
      "topicTag": "person",
      "style": "concrete",
      "prompt": "Híres festő, akit szinte mindenki ismer",
      "hint": "Pl. Leonardo da Vinci, Van Gogh, Picasso, Monet vagy Munkácsy",
      "person": true,
      "wikiHints": [
        "hires festo",
        "muveszet",
        "festmeny",
        "leonardo",
        "picasso",
        "van gogh"
      ],
      "enWikiHints": [
        "famous painter",
        "artist",
        "da vinci",
        "picasso",
        "van gogh"
      ],
      "tiers": {
        "1": "Leonardo da Vinci|Vincent van Gogh|Pablo Picasso|Claude Monet|Michelangelo|Rembrandt|Munkácsy Mihály",
        "2": "Salvador Dalí|Frida Kahlo|Edvard Munch|Gustav Klimt|Raffaello|Botticelli|Szinyei Merse Pál",
        "3": "Johannes Vermeer|Pierre-Auguste Renoir|Paul Cézanne|Edgar Degas|Édouard Manet|Henri Matisse|Csontváry Kosztka Tivadar|Rippl-Rónai József",
        "4": "Caravaggio|Peter Paul Rubens|Diego Velázquez|Francisco Goya|Albrecht Dürer|Hieronymus Bosch|Tiziano|Benczúr Gyula",
        "5": "Jackson Pollock|Andy Warhol|Wassily Kandinsky|Piet Mondrian|Marc Chagall|Paul Gauguin|Georges Seurat|Renoir",
        "6": "Kassák Lajos|Moholy-Nagy László|Vasarely|Lotz Károly|Mednyánszky László|Barabás Miklós|Paál László|Székely Bertalan",
        "7": "Rene Magritte|Egon Schiele|Amedeo Modigliani|J. M. W. Turner|Caspar David Friedrich|Edward Hopper|Grant Wood|Banksy"
      },
      "aliases": {
        "da vinci": "Leonardo da Vinci",
        "van gogh": "Vincent van Gogh",
        "picasso": "Pablo Picasso",
        "monet": "Claude Monet",
        "dali": "Salvador Dalí",
        "munkacsy": "Munkácsy Mihály"
      }
    },
    {
      "id": "krn_kviz_energiafajta",
      "group": "kviz",
      "topicTag": "school",
      "style": "concrete",
      "prompt": "Energiafajta",
      "hint": "Pl. fizikaóráról ismert energiaformák és megújuló források",
      "person": false,
      "wikiHints": [
        "energia",
        "energiafajta",
        "mozgasi",
        "helyzeti",
        "hoenergia",
        "napenergia"
      ],
      "enWikiHints": [
        "energy",
        "kinetic energy",
        "potential energy",
        "solar energy",
        "nuclear energy"
      ],
      "tiers": {
        "1": "Mozgási energia|Helyzeti energia|Hőenergia|Elektromos energia|Napenergia|Szélenergia|Vízenergia",
        "2": "Kémiai energia|Atomenergia|Fényenergia|Hangenergia|Mechanikai energia|Mágneses energia|Geotermikus energia",
        "3": "Nukleáris energia|Biomassza|Fosszilis energia|Rugalmas energia|Árapály-energia|Hullámenergia|Sugárzó energia",
        "4": "Belső energia|Kinetikus energia|Potenciális energia|Elektromágneses energia|Hidrogénenergia|Kötési energia|Zöld energia",
        "5": "Termikus energia|Gravitációs energia|Ionizációs energia|Aktiválási energia|Fúziós energia|Magenergia|Villamos energia",
        "6": "Nyugvási energia|Fermi-energia|Szabadenergia|Entalpia|Hőmérsékleti energia|Rotációs energia|Vibrációs energia",
        "7": "Sötét energia|Vákuumenergia|Nullponti energia|Plazmaenergia|Hőáramlási energia|Ozmózisenergia|Piezoelektromos energia"
      },
      "aliases": {
        "kinetikus": "Kinetikus energia",
        "potencialis": "Potenciális energia",
        "atom": "Atomenergia",
        "solar": "Napenergia"
      }
    },
    {
      "id": "krn_kviz_orszag_ami_delebbre_van_magyaror",
      "group": "kviz",
      "topicTag": "geo_country",
      "style": "creative",
      "prompt": "Ország, ami délebbre van Magyarországnál",
      "hint": "Pl. balkáni, mediterrán vagy távolabbi déli államok",
      "person": false,
      "wikiHints": [
        "orszag",
        "del",
        "gorogorszag",
        "olaszorszag",
        "spanyolorszag",
        "horvatorszag",
        "egyiptom"
      ],
      "enWikiHints": [
        "country south of hungary",
        "greece",
        "italy",
        "spain",
        "croatia",
        "egypt"
      ],
      "tiers": {
        "1": "Horvátország|Szerbia|Görögország|Olaszország|Spanyolország|Portugália|Törökország",
        "2": "Bulgária|Montenegró|Albánia|Észak-Macedónia|Bosznia-Hercegovina|Ciprus|Málta",
        "3": "Egyiptom|Tunézia|Marokkó|Algéria|Líbia|Izrael|Jordánia",
        "4": "Szaúd-Arábia|Egyesült Arab Emírségek|Katar|India|Thaiföld|Indonézia|Kína déli része",
        "5": "Brazília|Argentína|Dél-afrikai Köztársaság|Ausztrália|Új-Zéland|Kenya|Tanzánia",
        "6": "Mexikó|Kuba|Kolumbia|Peru|Chile|Malajzia|Vietnám",
        "7": "Szudán|Etiópia|Madagaszkár|Fülöp-szigetek|Szingapúr|Srí Lanka|Maldív-szigetek"
      },
      "aliases": {
        "gorog": "Görögország",
        "horvat": "Horvátország",
        "olasz": "Olaszország",
        "spanyol": "Spanyolország",
        "del-afrika": "Dél-afrikai Köztársaság"
      }
    },
    {
      "id": "krn_kviz_mertekegyseg_amit_a_mindennapokb",
      "group": "kviz",
      "topicTag": "school",
      "style": "concrete",
      "prompt": "Mértékegység, amit a mindennapokban használunk",
      "hint": "Pl. hosszúság, tömeg, idő, űrtartalom vagy hőmérséklet",
      "person": false,
      "wikiHints": [
        "mertekegyseg",
        "meter",
        "kilogramm",
        "liter",
        "ora",
        "perc",
        "celsius"
      ],
      "enWikiHints": [
        "unit of measurement",
        "meter",
        "kilogram",
        "liter",
        "second",
        "celsius"
      ],
      "tiers": {
        "1": "Méter|Centiméter|Kilométer|Kilogramm|Gramm|Liter|Másodperc",
        "2": "Perc|Óra|Nap|Celsius-fok|Milliméter|Deciliter|Tonna",
        "3": "Dekagramm|Milliliter|Kilométer per óra|Volt|Watt|Amper|Hertz",
        "4": "Kilowattóra|Kalória|Kilokalória|Százalék|Hektár|Négyzetméter|Köbméter",
        "5": "Bájt|Kilobájt|Megabájt|Gigabájt|Terabájt|Pixel|Decibel",
        "6": "Bar|Pascal|Lumen|Lóerő|Csomó|Mérföld|Láb",
        "7": "Hüvelyk|Uncia|Font|Fahrenheit|Kelvin|Joule|Newton"
      },
      "aliases": {
        "cm": "Centiméter",
        "km": "Kilométer",
        "kg": "Kilogramm",
        "dkg": "Dekagramm",
        "kcal": "Kilokalória",
        "gb": "Gigabájt"
      }
    },
    {
      "id": "krn_kviz_varos_vagy_telepules_egy_szigete",
      "group": "kviz",
      "topicTag": "geo_city",
      "style": "creative",
      "prompt": "Város vagy település egy szigeten",
      "hint": "Pl. nagyváros vagy üdülőhely, amely szigeten fekszik",
      "person": false,
      "wikiHints": [
        "sziget",
        "varos",
        "tokio",
        "london",
        "new york",
        "rejkjavik",
        "szingapur"
      ],
      "enWikiHints": [
        "island city",
        "tokyo",
        "london",
        "singapore",
        "reykjavik",
        "honolulu"
      ],
      "tiers": {
        "1": "London|Tokió|Szingapúr|New York|Dublin|Reykjavík|Palma de Mallorca",
        "2": "Hongkong|Tajpej|Manila|Jakarta|Honolulu|Nicosia|Valletta",
        "3": "Havanna|Santo Domingo|San Juan|Colombo|Auckland|Wellington|Belfast",
        "4": "Osaka|Okinava|Palermo|Catania|Cagliari|Ajaccio|Ibiza",
        "5": "Funchal|Las Palmas|Santa Cruz de Tenerife|Rodosz|Heraklion|Korfu|Zadar",
        "6": "Velence|Párizs (Île de la Cité)|Montréal|Stockholm|Koppenhága|Malé|Nassau",
        "7": "Honiara|Suva|Apia|Tórshavn|Nuuk|Victoria|Port Louis"
      },
      "aliases": {
        "tokyo": "Tokió",
        "reykjavik": "Reykjavík",
        "palma": "Palma de Mallorca",
        "hong kong": "Hongkong",
        "montreal": "Montréal",
        "male": "Malé"
      }
    },
    {
      "id": "krn_kviz_vilagvaros_azsiaban",
      "group": "kviz",
      "topicTag": "geo_city",
      "style": "concrete",
      "prompt": "Világváros Ázsiában",
      "hint": "Pl. milliós metropolisz vagy főváros Ázsiában",
      "person": false,
      "wikiHints": [
        "azsia",
        "vilagvaros",
        "tokio",
        "peking",
        "szoul",
        "bangkok",
        "sanghaj",
        "delhi"
      ],
      "enWikiHints": [
        "asian city",
        "tokyo",
        "beijing",
        "seoul",
        "bangkok",
        "shanghai"
      ],
      "tiers": {
        "1": "Tokió|Peking|Sanghaj|Szöul|Bangkok|Szingapúr|Mumbai",
        "2": "Delhi|Hongkong|Dubaj|Kuala Lumpur|Jakarta|Manila|Oszaka",
        "3": "Tajpej|Isztambul|Ho Si Minh-város|Hanoi|Rijád|Teherán|Kalkutta",
        "4": "Bengaluru|Karacsi|Dakka|Abu-Dzabi|Doha|Kuvaitváros|Taskent",
        "5": "Almati|Kanton|Sencsen|Csungking|Tiencsin|Nanking|Vuhan",
        "6": "Nagoya|Fukuoka|Kiotó|Puszan|Incheon|Csengdu|Hszian",
        "7": "Ulanbátor|Katmandu|Phnom Penh|Vientián|Rangun|Colombo|Iszlámábád"
      },
      "aliases": {
        "tokyo": "Tokió",
        "beijing": "Peking",
        "seoul": "Szöul",
        "shanghai": "Sanghaj",
        "dubai": "Dubaj",
        "saigon": "Ho Si Minh-város"
      }
    },
    {
      "id": "krn_kviz_egtaj_bolygo_vagy_csillagkep",
      "group": "kviz",
      "topicTag": "nature",
      "style": "concrete",
      "prompt": "Égtáj, bolygó vagy csillagkép",
      "hint": "Pl. észak, Mars, Jupiter vagy a Göncölszekér",
      "person": false,
      "wikiHints": [
        "egtaj",
        "bolygo",
        "csillagkep",
        "eszak",
        "mars",
        "jupiter",
        "orion"
      ],
      "enWikiHints": [
        "cardinal direction",
        "planet",
        "constellation",
        "north",
        "mars",
        "jupiter"
      ],
      "tiers": {
        "1": "Észak|Dél|Kelet|Nyugat|Föld|Mars|Jupiter",
        "2": "Merkúr|Vénusz|Szaturnusz|Uránusz|Neptunusz|Göncölszekér|Orion",
        "3": "Északkelet|Északnyugat|Délkelet|Délnyugat|Nagy Medve|Kis Medve|Kassziopeia",
        "4": "Kos|Bika|Ikrek|Rák|Oroszlán|Szűz|Mérleg",
        "5": "Skorpió|Nyilas|Bak|Vízöntő|Halak|Androméda|Hattyú",
        "6": "Lant|Sas|Pegazus|Perzeusz|Sárkány|Hercules|Kígyó",
        "7": "Vitorla|Hajógerinc|Dél Keresztje|Kentaur|Északi Korona|Páva"
      },
      "aliases": {
        "eszak": "Észak",
        "del": "Dél",
        "kelet": "Kelet",
        "nyugat": "Nyugat",
        "goncolszeker": "Göncölszekér",
        "fold": "Föld"
      }
    },
    {
      "id": "krn_kviz_tenger_vagy_to_ami_tobb_orszagga",
      "group": "kviz",
      "topicTag": "geo_water",
      "style": "creative",
      "prompt": "Tenger vagy tó, ami több országgal határos",
      "hint": "Pl. nagy tenger vagy határtó, amelynek partján több ország is osztozik",
      "person": false,
      "wikiHints": [
        "tenger",
        "to",
        "foldrajz",
        "hatar",
        "kozep europa",
        "vilag"
      ],
      "enWikiHints": [
        "sea",
        "lake",
        "border",
        "geography",
        "international water"
      ],
      "tiers": {
        "1": "Földközi-tenger|Fekete-tenger|Adriai-tenger|Balti-tenger|Északi-tenger|Vörös-tenger|Kaszpi-tenger",
        "2": "Fertő-tó|Genfi-tó|Boden-tó|Holt-tenger|Viktória-tó|Karib-tenger|Égei-tenger",
        "3": "Tanganyika-tó|Felső-tó|Huron-tó|Erie-tó|Ontario-tó|Titicaca-tó|Aral-tó",
        "4": "Csád-tó|Malawi-tó|Peipus-tó|Lugano-tó|Maggiore-tó|Körösök tava|Skodrai-tó",
        "5": "Ohridi-tó|Preszpa-tó|Bering-tenger|Dél-kínai-tenger|Japán-tenger|Arab-tenger|Jón-tenger",
        "6": "Tirrén-tenger|Ligur-tenger|Azovi-tenger|Márvány-tenger|Sárga-tenger|Kelet-kínai-tenger",
        "7": "Albert-tó|Edward-tó|Kivu-tó|Kariba-tó|Nasser-tó|Balkas-tó"
      },
      "aliases": {
        "foldkozi tenger": "Földközi-tenger",
        "adria": "Adriai-tenger",
        "fekete tenger": "Fekete-tenger",
        "ferto to": "Fertő-tó",
        "kaszpi tenger": "Kaszpi-tenger",
        "holt tenger": "Holt-tenger"
      }
    },
    {
      "id": "krn_kviz_olyan_orszag_ami_nem_tartozik_az",
      "group": "kviz",
      "topicTag": "geo_country",
      "style": "creative",
      "prompt": "Olyan ország, ami nem tartozik az Európai Unióhoz, de Európában van",
      "hint": "Pl. európai állam, amely nem EU-tagország",
      "person": false,
      "wikiHints": [
        "europa",
        "eu",
        "orszag",
        "svajc",
        "norvegia",
        "szerbia"
      ],
      "enWikiHints": [
        "non-eu european country",
        "europe",
        "switzerland",
        "norway",
        "uk"
      ],
      "tiers": {
        "1": "Svájc|Norvégia|Egyesült Királyság|Izland|Szerbia|Ukrajna|Oroszország",
        "2": "Törökország|Bosznia-Hercegovina|Albánia|Montenegró|Észak-Macedónia|Fehéroroszország|Moldova",
        "3": "Monaco|Vatikán|San Marino|Andorra|Liechtenstein|Koszovó|Anglia",
        "4": "Skócia|Wales|Észak-Írország|Grúzia|Örményország|Azerbajdzsán|Kazahsztán",
        "5": "Nagy-Britannia|Belarusz|Macedónia|Svájci Államszövetség|Norvég Királyság",
        "6": "Feröer-szigetek|Gibraltár|Man-sziget|Jersey|Guernsey|Svalbard",
        "7": "Transznisztria|Abházia|Dél-Oszétia|Észak-Ciprus|Vatikánváros"
      },
      "aliases": {
        "uk": "Egyesült Királyság",
        "svajc": "Svájc",
        "norvegia": "Norvégia",
        "bosznia": "Bosznia-Hercegovina",
        "macedonia": "Észak-Macedónia"
      }
    },
    {
      "id": "krn_kviz_lakott_sziget_barhol_a_vilagon",
      "group": "kviz",
      "topicTag": "geo_country",
      "style": "concrete",
      "prompt": "Lakott sziget bárhol a világon",
      "hint": "Pl. híres vagy nagy sziget, ahol emberek élnek",
      "person": false,
      "wikiHints": [
        "sziget",
        "lakott sziget",
        "foldrajz",
        "orszag",
        "tenger",
        "ocean"
      ],
      "enWikiHints": [
        "inhabited island",
        "geography",
        "island",
        "archipelago"
      ],
      "tiers": {
        "1": "Nagy-Britannia|Írország|Izland|Kuba|Jamaica|Madagaszkár|Kréta",
        "2": "Szicília|Szardínia|Korzika|Mallorca|Ibiza|Tenerife|Ciprus",
        "3": "Málta|Bali|Phuket|Hawaii|Honshu|Tajvan|Srí Lanka",
        "4": "Grönland|Új-Zéland Északi-sziget|Új-Zéland Déli-sziget|Tasmania|Puerto Rico|Dominikai Köztársaság|Haiti",
        "5": "Jáva|Szumátra|Borneó|Celebesz|Luzon|Mindanao|Fidzsi",
        "6": "Szantorini|Mükonosz|Rodosz|Korfu|Zakinthosz|Kefalonia|Krk",
        "7": "Madeira|Azori-szigetek|Menorca|Fuerteventura|Gran Canaria|Lanzarote|Tahiti"
      },
      "aliases": {
        "nagy britannia": "Nagy-Britannia",
        "irorszag": "Írország",
        "szicilia": "Szicília",
        "kreta": "Kréta",
        "madagaszkar": "Madagaszkár",
        "malta": "Málta"
      }
    },
    {
      "id": "krn_kviz_mitologiai_isten_gorog_romai_esz",
      "group": "kviz",
      "topicTag": "history",
      "style": "concrete",
      "prompt": "Mitológiai isten (görög, római, északi vagy egyiptomi)",
      "hint": "Pl. ókori vallások és mondavilágok ismert istensége",
      "person": false,
      "wikiHints": [
        "mitologia",
        "isten",
        "gorog mitologia",
        "romai mitologia",
        "eszaki mitologia",
        "egyiptomi mitologia"
      ],
      "enWikiHints": [
        "mythology",
        "deity",
        "greek god",
        "norse god",
        "egyptian god"
      ],
      "tiers": {
        "1": "Zeusz|Poszeidón|Hádész|Odin|Thor|Loki|Ré",
        "2": "Anubisz|Ozirisz|Ízisz|Jupiter|Mars|Vénusz|Aphrodité",
        "3": "Athéné|Apollón|Árész|Artemisz|Hermész|Dionüszosz|Héra",
        "4": "Héphaisztosz|Démétér|Freyja|Freyr|Tyr|Heimdall|Baldr",
        "5": "Hórusz|Széth|Thot|Bastet|Ptah|Neptunus|Plútó",
        "6": "Minerva|Diána|Mercurius|Bacchus|Vulcanus|Ceres|Juno",
        "7": "Frigg|Hel|Njörd|Skadi|Mimir|Amun|Hathor"
      },
      "aliases": {
        "zeusz": "Zeusz",
        "poszeidon": "Poszeidón",
        "hadesz": "Hádész",
        "athene": "Athéné",
        "anubisz": "Anubisz",
        "ra": "Ré"
      }
    },
    {
      "id": "krn_kviz_madar_amelyik_nem_tud_repulni",
      "group": "kviz",
      "topicTag": "animal",
      "style": "creative",
      "prompt": "Madár, amelyik nem tud repülni",
      "hint": "Pl. futómadár vagy úszó madár, amely a földön vagy vízben él",
      "person": false,
      "wikiHints": [
        "ropkeptelen madar",
        "madar",
        "strucc",
        "pingvin",
        "emu",
        "allatvilag"
      ],
      "enWikiHints": [
        "flightless bird",
        "ostrich",
        "penguin",
        "emu",
        "kiwi"
      ],
      "tiers": {
        "1": "strucc|pingvin|emu|kivi|kazuár|nandu|dodó",
        "2": "császárpingvin|királypingvin|adelie-pingvin|galápagosi pingvin|humbolt-pingvin|kakapó|takahe",
        "3": "moa|elefántmadár|nagy kazuár|déli kazuár|északi kazuár|barna kivi|nagy foltos kivi",
        "4": "kis kék pingvin|magellán-pingvin|sziklapingvin|aranytollú pingvin|szamárpingvin|falklandi gőzhajóréce|weka",
        "5": "óriás pingvin|pápaszemes pingvin|szíjpingvin|kis pingvin|kagú|aucklandi réce|campbelli réce",
        "6": "repülőtlen kormorán|inaccessible-szigeti guvat|guami guvat|lord howe-i guvat|szamoai vízityúk|hendersoni vízityúk|tristani vízityúk",
        "7": "szomáliai strucc|rövidcsőrű strucc|közönséges nandu|darwin-nandu|nagy alka|párducpingvin|kergueleni réce"
      },
      "aliases": {
        "dodo": "dodó",
        "kazuar": "kazuár",
        "kakapo": "kakapó",
        "csaszarpingvin": "császárpingvin",
        "kiwi": "kivi",
        "elefantmadar": "elefántmadár"
      }
    },
    {
      "id": "krn_kviz_orszag_ami_regen_letezett_de_ma",
      "group": "kviz",
      "topicTag": "history",
      "style": "creative",
      "prompt": "Ország, ami régen létezett, de ma már nincs",
      "hint": "Pl. felbomlott állam, birodalom vagy történelmi ország",
      "person": false,
      "wikiHints": [
        "tortenelem",
        "megszunt orszag",
        "birodalom",
        "allam",
        "szovjetunio",
        "jugoszlavia"
      ],
      "enWikiHints": [
        "former country",
        "historical state",
        "empire",
        "soviet union",
        "yugoslavia"
      ],
      "tiers": {
        "1": "Szovjetunió|Jugoszlávia|Csehszlovákia|Osztrák-Magyar Monarchia|NDK|NSZK|Római Birodalom",
        "2": "Oszmán Birodalom|Poroszország|Bizánci Birodalom|Keletrómai Birodalom|Nyugatrómai Birodalom|Harmadik Birodalom|Spanyol Birodalom",
        "3": "Brit Birodalom|Perzsa Birodalom|Mongol Birodalom|Inka Birodalom|Azték Birodalom|Maja Birodalom|Karthágó",
        "4": "Spárta|Athén|Macedónia|Egyesült Arab Köztársaság|Dél-Vietnám|Észak-Vietnám|Rhodesia",
        "5": "Zaire|Biafra|Texas Köztársaság|Kaliforniai Köztársaság|Hawaii Királyság|Velencei Köztársaság|Genovai Köztársaság",
        "6": "Burgundia|Navarra|Kasztília|Aragónia|Piemont|Nápolyi Királyság|Pápai Állam",
        "7": "Szászország|Bajorország|Hannoveri Királyság|Mandzsukuo|Tibet helyett Belső-Mongólia|Tanganyika|Zanzibár"
      },
      "aliases": {
        "szovjetunio": "Szovjetunió",
        "jugoszlavia": "Jugoszlávia",
        "csehszlovakia": "Csehszlovákia",
        "monarchia": "Osztrák-Magyar Monarchia",
        "ndk": "NDK",
        "nszk": "NSZK"
      }
    },
    {
      "id": "krn_kviz_fovaros_amit_egy_nagy_folyo_szel",
      "group": "kviz",
      "topicTag": "geo_city",
      "style": "creative",
      "prompt": "Főváros, amit egy nagy folyó szel ketté",
      "hint": "Pl. hídjaival is híres főváros egy nagy folyó két partján",
      "person": false,
      "wikiHints": [
        "fovaros",
        "folyo",
        "duna",
        "szajna",
        "temze",
        "varos"
      ],
      "enWikiHints": [
        "capital city",
        "river",
        "danube",
        "seine",
        "thames"
      ],
      "tiers": {
        "1": "Budapest|Bécs|Pozsony|Belgrád|Párizs|London|Róma",
        "2": "Prága|Varsó|Kijev|Moszkva|Berlin|Lisszabon|Kairó",
        "3": "Bangkok|Bagdad|Új-Delhi|Szöul|Tokió|Washington D.C.|Ottawa",
        "4": "Buenos Aires|Bern|Amszterdam|Dublin|Vilnius|Riga|Tallinn",
        "5": "Szarajevó|Szkopje|Tbiliszi|Jereván|Asztana|Khartúm|Brazzaville",
        "6": "Kinshasa|Phnom Penh|Vientián|Hanoi|Jakarta|Peking|Sanghaj helyett Nanking",
        "7": "Montevideo|Asunción|Ljubljana|Zágráb|Szófia|Bukarest|Minsk"
      },
      "aliases": {
        "budapest": "Budapest",
        "parizs": "Párizs",
        "becs": "Bécs",
        "praga": "Prága",
        "kairo": "Kairó",
        "szoul": "Szöul"
      }
    },
    {
      "id": "krn_kviz_orszag_ahol_vadon_elnek_elefanto",
      "group": "kviz",
      "topicTag": "geo_country",
      "style": "creative",
      "prompt": "Ország, ahol vadon élnek elefántok",
      "hint": "Pl. Kenya, Tanzánia, India, Thaiföld, Dél-Afrika",
      "person": false,
      "wikiHints": [
        "elefant",
        "vadon",
        "afrika",
        "azsia",
        "orszag",
        "nemzeti park"
      ],
      "enWikiHints": [
        "elephant",
        "wildlife",
        "africa",
        "asia",
        "national park"
      ],
      "tiers": {
        "1": "Kenya|Tanzánia|Dél-Afrika|India|Thaiföld|Botswana|Namíbia",
        "2": "Zimbabwe|Zambia|Srí Lanka|Mianmar|Indonézia|Malajzia|Nepál",
        "3": "Kambodzsa|Laosz|Vietnám|Kongói Demokratikus Köztársaság|Kongói Köztársaság|Kamerun|Gabon",
        "4": "Uganda|Ruanda|Mozambik|Angola|Malawi|Kína|Bhután",
        "5": "Banglades|Ghána|Elefántcsontpart|Nigéria|Csád|Közép-afrikai Köztársaság|Szudán",
        "6": "Dél-Szudán|Etiópia|Szomália|Eritrea|Mali|Niger|Burkina Faso",
        "7": "Benin|Togo|Guinea|Libéria|Sierra Leone|Szenegál|Egyenlítői-Guinea"
      },
      "aliases": {
        "del-afrika": "Dél-Afrika",
        "sri lanka": "Srí Lanka",
        "vietnam": "Vietnám",
        "kina": "Kína",
        "kdk": "Kongói Demokratikus Köztársaság"
      }
    },
    {
      "id": "krn_kviz_egitest_ami_nagyobb_a_holdnal",
      "group": "kviz",
      "topicTag": "nature",
      "style": "creative",
      "prompt": "Égitest, ami nagyobb a Holdnál",
      "hint": "Pl. Föld, Nap, Mars, Jupiter, Vénusz, Merkúr",
      "person": false,
      "wikiHints": [
        "egitest",
        "bolygo",
        "csillag",
        "hold",
        "naprendszer",
        "fold"
      ],
      "enWikiHints": [
        "celestial body",
        "planet",
        "star",
        "solar system",
        "earth"
      ],
      "tiers": {
        "1": "Nap|Föld|Mars|Vénusz|Jupiter|Szaturnusz|Uránusz|Neptunusz",
        "2": "Merkúr|Ganimédesz|Titán|Kallisztó|Io|Szíriusz|Betelgeuse",
        "3": "Sarkcsillag|Polaris|Alpha Centauri|Proxima Centauri|Vega|Rigel|Antares",
        "4": "Arcturus|Capella|Procyon|Altair|Deneb|Spica|Pollux",
        "5": "Aldebaran|Fomalhaut|Bellatrix|Canopus|Achernar|Hadar|Mimosa",
        "6": "UY Scuti|VY Canis Majoris|Stephenson 2-18|Mu Cephei|Westerlund 1-26|KW Sagittarii",
        "7": "Kepler-22b|Kepler-186f|TRAPPIST-1e|Gliese 581c|HD 209458 b|51 Pegasi b|PSR B1257+12 c"
      },
      "aliases": {
        "fold": "Föld",
        "merkur": "Merkúr",
        "venusz": "Vénusz",
        "szaturnusz": "Szaturnusz",
        "uranusz": "Uránusz",
        "neptunusz": "Neptunusz"
      }
    },
    {
      "id": "krn_kviz_vilagvaros_ahol_van_metro",
      "group": "kviz",
      "topicTag": "geo_city",
      "style": "creative",
      "prompt": "Világváros, ahol van metró",
      "hint": "Pl. London, Párizs, New York, Tokió, Budapest, Berlin",
      "person": false,
      "wikiHints": [
        "vilagvaros",
        "metro",
        "london",
        "parizs",
        "new york",
        "tokio"
      ],
      "enWikiHints": [
        "metro city",
        "subway",
        "london",
        "paris",
        "new york",
        "tokyo"
      ],
      "tiers": {
        "1": "London|Párizs|New York|Tokió|Budapest|Berlin|Róma|Madrid",
        "2": "Bécs|Prága|Moszkva|Peking|Sanghaj|Szöul|Hongkong|Szingapúr",
        "3": "Amszterdam|Brüsszel|München|Hamburg|Milánó|Barcelona|Lisszabon|Stockholm",
        "4": "Oslo|Koppenhága|Helsinki|Varsó|Bukarest|Szófia|Athén|Isztambul",
        "5": "Dubaj|Kairó|Johannesburg|Mexikóváros|Buenos Aires|São Paulo|Rio de Janeiro|Toronto",
        "6": "Montreal|Vancouver|Chicago|Boston|Washington|Los Angeles|San Francisco|Miami",
        "7": "Sydney|Melbourne|Új-Delhi|Mumbai|Bangkok|Tajpej|Oszaka|Kiotó"
      },
      "aliases": {
        "nyc": "New York",
        "la": "Los Angeles",
        "sf": "San Francisco",
        "parizs": "Párizs",
        "becs": "Bécs",
        "praga": "Prága"
      }
    },
    {
      "id": "krn_kviz_sivatag_a_foldon",
      "group": "kviz",
      "topicTag": "nature",
      "style": "concrete",
      "prompt": "Sivatag a Földön",
      "hint": "Pl. Szahara, Góbi, Atacama, Kalahári, Arab-sivatag, Antarktisz",
      "person": false,
      "wikiHints": [
        "sivatag",
        "szahara",
        "gobi",
        "atacama",
        "kalahari",
        "foldrajz"
      ],
      "enWikiHints": [
        "desert",
        "sahara",
        "gobi",
        "atacama",
        "kalahari"
      ],
      "tiers": {
        "1": "Szahara|Góbi|Atacama|Kalahári|Arab-sivatag|Antarktisz|Mojave",
        "2": "Namib|Sonora|Takla-Makán|Karakum|Kizilkum|Negev|Szír-sivatag",
        "3": "Victoria-sivatag|Gibson-sivatag|Simpson-sivatag|Thar-sivatag|Rub el-Háli|Chihuahua-sivatag|Great Basin",
        "4": "Arktisz|Júdeai-sivatag|Sínai-sivatag|Núbiai-sivatag|Líbiai-sivatag|Danakil|Patagónia-sivatag",
        "5": "Dasht-e Kavir|Dasht-e Lut|Kyzylkum|Ustyurt|Beto-sivatag|Altiplano|Colorado-fennsík",
        "6": "Teneré|Grand Erg Oriental|Grand Erg Occidental|Kattara-mélyföld|Sechura|Monte-sivatag|Sturt Stony",
        "7": "Sztanami|Tanami-sivatag|Great Sandy|Pedirka|Tirari|Strzelecki|Ordos"
      },
      "aliases": {
        "gobi": "Góbi",
        "kalahari": "Kalahári",
        "arab sivatag": "Arab-sivatag",
        "takla makan": "Takla-Makán",
        "negev": "Negev"
      }
    },
    {
      "id": "krn_kviz_orszag_amelyik_ket_kontinensen_f",
      "group": "kviz",
      "topicTag": "geo_country",
      "style": "creative",
      "prompt": "Ország, amelyik két kontinensen fekszik vagy szomszédos Európával",
      "hint": "Pl. Törökország, Oroszország, Egyiptom, Kazahsztán, Grúzia, Örményország",
      "person": false,
      "wikiHints": [
        "kontinens",
        "europa",
        "azsia",
        "afrika",
        "torokorszag",
        "oroszorszag"
      ],
      "enWikiHints": [
        "transcontinental country",
        "europe",
        "asia",
        "turkey",
        "russia"
      ],
      "tiers": {
        "1": "Törökország|Oroszország|Egyiptom|Kazahsztán|Grúzia|Azerbajdzsán|Örményország",
        "2": "Marokkó|Tunézia|Algéria|Líbia|Izrael|Libanon|Szíria",
        "3": "Ciprus|Málta|Spanyolország|Portugália|Franciaország|Egyesült Királyság|Dánia",
        "4": "Indonézia|Panama|Egyesült Államok|Chile|Kolumbia|Jordánia|Szaúd-Arábia",
        "5": "Irán|Irak|Görögország|Olaszország|Hollandia|Norvégia|Izland",
        "6": "Szudán|Kuvait|Katar|Bahrein|Egyesült Arab Emírségek|Omán|Jemen",
        "7": "Zöld-foki Köztársaság|Palesztina|Koszovó|Észak-Ciprus|Abházia|Dél-Oszétia|Gibraltár"
      },
      "aliases": {
        "torokorszag": "Törökország",
        "oroszorszag": "Oroszország",
        "usa": "Egyesült Államok",
        "uk": "Egyesült Királyság",
        "uae": "Egyesült Arab Emírségek"
      }
    },
    {
      "id": "krn_kviz_tortenelmi_birodalom_amirol_mind",
      "group": "kviz",
      "topicTag": "history",
      "style": "concrete",
      "prompt": "Történelmi birodalom, amiről mindenki tanult",
      "hint": "Pl. Római Birodalom, Oszmán Birodalom, Mongol Birodalom, Osztrák–Magyar Monarchia",
      "person": false,
      "wikiHints": [
        "birodalom",
        "tortenelem",
        "romai",
        "oszman",
        "mongol",
        "monarchia"
      ],
      "enWikiHints": [
        "historical empire",
        "roman empire",
        "ottoman empire",
        "mongol empire"
      ],
      "tiers": {
        "1": "Római Birodalom|Oszmán Birodalom|Mongol Birodalom|Osztrák–Magyar Monarchia|Brit Birodalom|Perzsa Birodalom|Bizánci Birodalom",
        "2": "Ókori Egyiptom|Görög Birodalom|Macedón Birodalom|Frank Birodalom|Német-római Birodalom|Habsburg Birodalom|Orosz Birodalom",
        "3": "Spanyol Birodalom|Portugál Birodalom|Francia Birodalom|Napóleoni Birodalom|Holland Birodalom|Japán Birodalom|Kínai Birodalom",
        "4": "Babilóniai Birodalom|Asszír Birodalom|Hettita Birodalom|Föníciaiak|Karthágó|Inka Birodalom|Azték Birodalom",
        "5": "Maja Birodalom|Cár-Oroszország|Szovjetunió|Olasz Gyarmatbirodalom|Német Császárság|Porosz Királyság|Svéd Birodalom",
        "6": "Szeldzsuk Birodalom|Timurida Birodalom|Mogul Birodalom|Sziámi Birodalom|Khmer Birodalom|Ming Birodalom|Csing Birodalom",
        "7": "Párthus Birodalom|Szászánida Birodalom|Abbászida Kalifátus|Omajjád Kalifátus|Kijevi Rusz|Arany Horda|Hun Birodalom"
      },
      "aliases": {
        "roma": "Római Birodalom",
        "oszman": "Oszmán Birodalom",
        "monarchia": "Osztrák–Magyar Monarchia",
        "bizanc": "Bizánci Birodalom",
        "szovjet": "Szovjetunió"
      }
    },
    {
      "id": "krn_kviz_csont_vagy_izulet_a_testedben",
      "group": "kviz",
      "topicTag": "body",
      "style": "concrete",
      "prompt": "Csont vagy ízület a testedben",
      "hint": "Pl. amit biológiaórán a csontvázon tanultál",
      "person": false,
      "wikiHints": [
        "csont",
        "izulet",
        "anatomia",
        "csontvaz",
        "gerinc",
        "koponya",
        "terd"
      ],
      "enWikiHints": [
        "human bone",
        "joint",
        "skeleton",
        "anatomy"
      ],
      "tiers": {
        "1": "Koponya|Gerinc|Borda|Combcsont|Térd|Könyök|Váll|Csukló|Boka",
        "2": "Medence|Kulcscsont|Lapocka|Felkarcsont|Orsócsont|Singcsont|Sípcsont|Szárkapocscsont|Állkapocs",
        "3": "Szegycsont|Csigolya|Térdkalács|Csípő|Ujjperec|Sarokcsont|Ugrócsont|Orrcsont|Járomcsont",
        "4": "Keresztcsont|Farokcsont|Kéztőcsont|Kézközépcsont|Lábtőcsont|Lábközépcsont|Homlokcsont|Falcsont|Nyakszirtcsont",
        "5": "Halántékcsont|Ékcsont|Rostacsont|Könnycsont|Ekecsont|Nyelvcsont|Szájpadcsont|Felső állcsont|Kengyel",
        "6": "Üllő|Kalapács|Atlasz|Axiss|Körömperc|Borsócsont|Sajkacsont|Holdascsont|Kocka csont",
        "7": "Köbcsont|Fejescsont|Horgascsont|Trapézcsont|Nyeregízület|Gömbiízület|Csuklóízület|Keresztcsont-csípőcsonti ízület|Rágóízület"
      },
      "aliases": {
        "terd": "Térd",
        "gerinc": "Gerinc",
        "combcsont": "Combcsont",
        "koponya": "Koponya",
        "kulcscsont": "Kulcscsont",
        "csuklo": "Csukló"
      }
    },
    {
      "id": "krn_kviz_hosszu_folyo_europaban_vagy_a_na",
      "group": "kviz",
      "topicTag": "geo_country",
      "style": "concrete",
      "prompt": "Hosszú folyó Európában vagy a nagyvilágban",
      "hint": "Pl. több országot is átszelő világhírű folyam",
      "person": false,
      "wikiHints": [
        "folyo",
        "duna",
        "nilus",
        "amazonas",
        "mississippi",
        "volga",
        "rajna"
      ],
      "enWikiHints": [
        "river",
        "longest rivers",
        "geography",
        "danube"
      ],
      "tiers": {
        "1": "Duna|Nílus|Amazonas|Mississippi|Volga|Rajna|Temze",
        "2": "Tisza|Szajna|Elba|Pó|Tiberis|Gangesz|Jangce|Sárga-folyó",
        "3": "Mekong|Kongó|Niger|Eufrátesz|Tigris|Indus|Dnyeper|Don",
        "4": "Dnyeszter|Visztula|Odera|Loire|Rhône|Ebro|Tajo|Douro",
        "5": "Zambézi|Orinoco|Paraná|Colorado|Missouri|Yukon|Szent Lőrinc-folyó|Mackenzie",
        "6": "Amur|Ob|Jenyiszej|Léna|Ural|Káma|Dráva|Száva",
        "7": "Irtis|Brahmaputra|Salween|Irrawaddy|Murray|Darling|Orange|Limpopo"
      },
      "aliases": {
        "duna": "Duna",
        "nilus": "Nílus",
        "amazonas": "Amazonas",
        "rajna": "Rajna",
        "jangce": "Jangce",
        "sarga folyo": "Sárga-folyó"
      }
    },
    {
      "id": "krn_kviz_orszag_aminek_csikos_a_zaszlaja",
      "group": "kviz",
      "topicTag": "geo_country",
      "style": "creative",
      "prompt": "Ország, aminek csíkos a zászlaja",
      "hint": "Pl. olyan állam, amelynek zászlaján vízszintes vagy függőleges sávok vannak",
      "person": false,
      "wikiHints": [
        "zaszlo",
        "csikos",
        "magyarorszag",
        "nemetorszag",
        "franciaorszag",
        "usa",
        "olaszorszag"
      ],
      "enWikiHints": [
        "striped flag",
        "country flag",
        "tricolor",
        "stripes"
      ],
      "tiers": {
        "1": "Magyarország|Németország|Franciaország|Olaszország|Egyesült Államok|Oroszország|Hollandia",
        "2": "Belgium|Spanyolország|Lengyelország|Ukrajna|Ausztria|Írország|Románia|Bulgária",
        "3": "Görögország|Kuba|Argentína|Kolumbia|India|Észtország|Lettország|Litvánia",
        "4": "Luxemburg|Thaiföld|Malajzia|Uruguay|Costa Rica|Botswana|Kenia|Nigéria",
        "5": "Szíria|Jemen|Egyiptom|Irán|Irak|Indonézia|Monaco|Szenegál",
        "6": "Mali|Guinea|Elefántcsontpart|Csád|Gabon|Kamerun|Peru|Bolívia",
        "7": "Sierra Leone|Örményország|Azerbajdzsán|Üzbegisztán|Gambia|Mauritius|Togo|Libéria"
      },
      "aliases": {
        "usa": "Egyesült Államok",
        "amerika": "Egyesült Államok",
        "mo": "Magyarország",
        "nemetek": "Németország",
        "olaszok": "Olaszország",
        "franciak": "Franciaország"
      }
    },
    {
      "id": "krn_kviz_sarkvideki_allat",
      "group": "kviz",
      "topicTag": "animal",
      "style": "concrete",
      "prompt": "Sarkvidéki állat",
      "hint": "Pl. jégen, hóban vagy fagyos tengerben élő élőlény",
      "person": false,
      "wikiHints": [
        "sarkvidek",
        "jegesmedve",
        "pingvin",
        "foka",
        "rozmar",
        "renszarvas",
        "sarki roka"
      ],
      "enWikiHints": [
        "arctic animal",
        "polar animal",
        "polar bear",
        "penguin"
      ],
      "tiers": {
        "1": "Jegesmedve|Pingvin|Fóka|Rozmár|Sarki róka|Rénszarvas",
        "2": "Sarki nyúl|Sarki farkas|Hóbagoly|Narvál|Beluga|Kardszárnyú delfin|Hóember",
        "3": "Császárpingvin|Adélie-pingvin|Pézsmatulok|Sarki lúd|Hófajd|Lemming|Grönlandi bálna",
        "4": "Kék bálna|Sarki csér|Albatrosz|Vándoralbatrosz|Jeges sirály|Sarki medve|Leopárdfóka",
        "5": "Elefántfóka|Weddell-fóka|Gyűrűsfóka|Sarki cickány|Sarki mókus|Sarki pisztráng|Grönlandi cápa",
        "6": "Tőkehal|Királypingvin|Szamárpingvin|Humboldt-pingvin|Sarki halfarkas|Hópetrel|Lunda",
        "7": "Sarki medúza|Jégcsiga|Jéghal|Sarki garnéla|Sarki rák|Rozmárfóka|Közönséges borjúfóka"
      },
      "aliases": {
        "jegesmedve": "Jegesmedve",
        "pingvin": "Pingvin",
        "foka": "Fóka",
        "rozmar": "Rozmár",
        "sarki roka": "Sarki róka",
        "renszarvas": "Rénszarvas"
      }
    },
    {
      "id": "krn_kviz_bolygo_a_naprendszerben",
      "group": "kviz",
      "topicTag": "nature",
      "style": "concrete",
      "prompt": "Bolygó a Naprendszerben",
      "hint": "Pl. a Nap körül keringő égitestek",
      "person": false,
      "wikiHints": [
        "bolygo",
        "naprendszer",
        "merkur",
        "venusz",
        "fold",
        "mars",
        "jupiter"
      ],
      "enWikiHints": [
        "planet",
        "solar system",
        "mars",
        "jupiter"
      ],
      "tiers": {
        "1": "Föld|Mars|Vénusz|Jupiter|Szaturnusz|Merkúr|Uránusz|Neptunusz",
        "2": "Plútó|Ceres|Eris|Haumea|Makemake",
        "3": "Sedna|Orcus|Quaoar|Gonggong|Charon",
        "4": "Vesta|Pallas|Hygiea|Ixion|Varuna",
        "5": "Salacia|Chaos|Huya|Varda|Dziewanna",
        "6": "Lempo|Sila-Nunam|Máni|Altjira|Teharonhiawako",
        "7": "Typhon|Aya|Chiminigagua|Rumina|Ritona"
      },
      "aliases": {
        "fold": "Föld",
        "mars": "Mars",
        "venusz": "Vénusz",
        "jupiter": "Jupiter",
        "szaturnusz": "Szaturnusz",
        "pluto": "Plútó"
      }
    },
    {
      "id": "krn_kviz_nyelv_amit_tobb_millioan_beszeln",
      "group": "kviz",
      "topicTag": "wordplay",
      "style": "concrete",
      "prompt": "Nyelv, amit több millióan beszélnek Európában",
      "hint": "Pl. olyan európai nyelv, aminek sok millió beszélője van",
      "person": false,
      "wikiHints": [
        "nyelv",
        "europa",
        "angol",
        "nemet",
        "francia",
        "spanyol",
        "olasz"
      ],
      "enWikiHints": [
        "european language",
        "spoken in europe",
        "german",
        "french"
      ],
      "tiers": {
        "1": "Angol|Német|Francia|Spanyol|Olasz|Orosz|Magyar",
        "2": "Lengyel|Ukrán|Román|Holland|Portugál|Görög|Cseh",
        "3": "Svéd|Dán|Norvég|Finn|Bolgár|Szerb|Horvát",
        "4": "Szlovák|Szlovén|Belarusz|Litván|Lett|Észt|Albán",
        "5": "Katalán|Baszk|Galíciai|Ír|Walesi|Skót|Izlandi",
        "6": "Török|Bosnyák|Macedón|Montenegrói|Máltai|Luxemburgi|Jiddis",
        "7": "Örmény|Grúz|Azeri|Kazah|Tatár|Cigány|Ruszin"
      },
      "aliases": {
        "angol": "Angol",
        "nemet": "Német",
        "francia": "Francia",
        "spanyol": "Spanyol",
        "olasz": "Olasz",
        "orosz": "Orosz"
      }
    },
    {
      "id": "krn_kviz_eghajlati_ovezet_vagy_foldresz",
      "group": "kviz",
      "topicTag": "geo_country",
      "style": "concrete",
      "prompt": "Éghajlati övezet vagy földrész",
      "hint": "Pl. földrajzórán tanult kontinens vagy éghajlati zóna",
      "person": false,
      "wikiHints": [
        "eghajlati ovezet",
        "foldresz",
        "kontinens",
        "europa",
        "azsia",
        "afrika",
        "mersekelt"
      ],
      "enWikiHints": [
        "climate zone",
        "continent",
        "europe",
        "tropics"
      ],
      "tiers": {
        "1": "Európa|Ázsia|Afrika|Észak-Amerika|Dél-Amerika|Ausztrália|Antarktisz",
        "2": "Trópusi|Mérsékelt|Sarkvidéki|Szubtrópusi|Szárazföldi|Óceáni|Mediterrán",
        "3": "Sivatagi|Szavanna|Egyenlítői|Tundra|Tajga|Monszun|Kontinentális",
        "4": "Hideg övezet|Forró övezet|Magashegységi|Arktisz|Óceánia|Amerika|Eurázsia",
        "5": "Félsivatagi|Szubarktikus|Szubantarktikus|Esőerdő|Sztyepp|Hegyi éghajlat|Partvidéki",
        "6": "Szubmediterrán|Mérhetetlen|Nedves kontinentális|Száraz kontinentális|Füves puszta|Lombhullató|Tűlevelű",
        "7": "Szubtrópusi monszun|Kínai éghajlat|Nyugat-európai|Észak-afrikai|Belső-ázsiai|Déli-sarkvidéki|Északi-sarkvidéki"
      },
      "aliases": {
        "europa": "Európa",
        "azsia": "Ázsia",
        "afrika": "Afrika",
        "tropusi": "Trópusi",
        "mersekelt": "Mérsékelt",
        "mediterran": "Mediterrán"
      }
    }
  );
})(typeof window !== 'undefined' ? window : globalThis);
