(function (root) {
  root.MEDDIG_CATEGORIES = root.MEDDIG_CATEGORIES || [];
  root.MEDDIG_CATEGORIES.push(
    {
      "id": "jat_huto",
      "group": "jatekos",
      "topicTag": "fridge",
      "style": "creative",
      "prompt": "Dolog, ami a hűtőben szokott lenni",
      "hint": "Pl. tejtermék, felvágott, szósz, ital vagy maradék",
      "person": false,
      "basic": true,
      "wikiHints": [
        "elelmiszer",
        "tejtermek",
        "felvagott",
        "sajt",
        "szosz",
        "izesito",
        "zoldseg",
        "gyumolcs",
        "fustolt",
        "konzerv",
        "desszert"
      ],
      "tiers": {
        "1": "Tej|Vaj|Sajt|Tojás|Sonka|Víz|Sör|Ketchup",
        "2": "Joghurt|Tejföl|Túró|Virsli|Szalámi|Kolbász|Margarin|Majonéz|Mustár|Uborka|Paradicsom|Paprika|Narancslé|Almalé",
        "3": "Kefir|Trappista|Mozzarella|Parmezán|Feta|Körözött|Májas|Májkrém|Párizsi|Bacon|Szalonna|Tejszín|Habtejszín|Vajkrém|Sajtkrém|Lekvár|Savanyú uborka|Kovászos uborka|Bor|Fehérbor",
        "4": "Torta|Sütemény|Maradék|Pörkölt|Húsleves|Lecsó|Rántott hús|Hal|Csirkemell|Darált hús|Tészta|Pizzamaradék|Torma|Erős Pista|Piros Arany|Gulyáskrém|Fokhagymakrém|Pesztó|Hummusz",
        "5": "Kombucha|Mandulatej|Zabtej|Szójatej|Tofu|Kókusztej|Pezsgő|Tonik|Kóla|Limonádé|Jeges tea|Energiaital|Szénsavas víz|Ásványvíz|Gyömbérsör|Prosecco|Rozé|Cidre|Cider|Kvasz",
        "6": "Kovász|Élesztő|Friss élesztő|Zselatin|Leveles tészta|Pizzatészta|Gnocchi|Tortellini|Ravioli|Miso paszta|Szójaszósz|Halolaj|Osztrigaszósz|Sriracha|Tabasco|Guacamole|Tzatziki|Kaviár|Füstölt lazac",
        "7": "Fekete fokhagyma|Kimchi|Káposztalé|Kefirgomba|Anyatej|Inzulin|Szemcsepp|Körömlakk|Arckrém|Szemtapasz|Maszk|Arcmaszk|Virágcsokor|Elem|Filmtekercs|Kókuszvíz|Céklalé|Búzafűlé|Bárányhús|Kacsazsír|Libazsír|Mangalica zsír|Töpörtyű|Sajtos tejföl|Kenyérkovász|Szárított paradicsom|Olívabogyó|Kapribogyó|Szardella"
      },
      "aliases": {
        "ketchup": "Ketchup",
        "eros pista": "Erős Pista",
        "piros arany": "Piros Arany",
        "koviubi": "Kovászos uborka",
        "kola": "Kóla",
        "cola": "Kóla",
        "parizer": "Párizsi",
        "pizzamaradek": "Pizzamaradék",
        "csirke": "Csirkemell",
        "tejfol": "Tejföl",
        "turo": "Túró",
        "tejszinhab": "Habtejszín"
      }
    },
    {
      "id": "jat_videojatek",
      "group": "jatekos",
      "topicTag": "gaming",
      "style": "concrete",
      "prompt": "Videójáték",
      "hint": "Pl. klasszikus cím, modern RPG vagy ikonikus hős",
      "person": false,
      "wikiHints": [
        "videojatek",
        "szamitogepes jatek",
        "konzoljatek",
        "akciojatek",
        "szerepjatek",
        "strategiai jatek",
        "kalandjatek",
        "szimulator",
        "videojatek-sorozat",
        "platformer"
      ],
      "tiers": {
        "1": "Minecraft|Fortnite|GTA|Grand Theft Auto|Mario|Super Mario|FIFA|Tetris|League of Legends",
        "2": "Counter-Strike|CS:GO|Call of Duty|The Sims|Pokémon|Pikachu|Roblox|Among Us|Valorant|World of Warcraft|Pac-Man|Sonic|Super Mario Odyssey|Mario Kart|The Legend of Zelda: Breath of the Wild",
        "3": "The Witcher|The Witcher 3|Geralt|Cyberpunk 2077|Red Dead Redemption|Red Dead Redemption 2|Elden Ring|God of War|Kratos|The Last of Us|Joel|Ellie|Zelda|Link|Skyrim|Fallout|Doom|Half-Life|Gordon Freeman|Portal|Overwatch|Super Mario 64|Super Mario Galaxy|Grand Theft Auto V|Grand Theft Auto: San Andreas",
        "4": "Assassin’s Creed|Ezio|Hogwarts Legacy|Baldur’s Gate|Baldur’s Gate 3|Hades|Stardew Valley|Terraria|Rocket League|Apex Legends|Dota 2|StarCraft|Diablo|Age of Empires|Civilization|SimCity|Need for Speed|Gran Turismo|Forza|Mortal Kombat|Street Fighter|Tekken|The Legend of Zelda: Tears of the Kingdom|Super Smash Bros.|Animal Crossing",
        "5": "Hollow Knight|Celeste|Undertale|Sans|Cuphead|Dead Cells|Subnautica|No Man’s Sky|Outer Wilds|Disco Elysium|Factorio|RimWorld|Cities: Skylines|Crusader Kings|Europa Universalis|Hearts of Iron|Total War|Mass Effect|Commander Shepard|Dragon Age|BioShock|Dishonored",
        "6": "Metal Gear Solid|Solid Snake|Silent Hill|Resident Evil|Leon Kennedy|Tomb Raider|Lara Croft|Uncharted|Nathan Drake|Dark Souls|Bloodborne|Sekiro|Ghost of Tsushima|Horizon Zero Dawn|Aloy|Death Stranding|Control|Alan Wake|Max Payne|Mafia|Kingdom Come: Deliverance|Imperium Galactica|Ecco the Dolphin",
        "7": "Planescape: Torment|Morrowind|Gothic|Risen|Arcanum|System Shock|Deus Ex|Thief|Garrett|Grim Fandango|Monkey Island|Guybrush Threepwood|Day of the Tentacle|Chrono Trigger|Final Fantasy VII|Sephiroth|Cloud Strife|Persona 5|Nier: Automata|2B|Xenoblade|Metroid|Samus Aran|Kirby|Crash Bandicoot|Spyro|Rayman|Sly Cooper|Ratchet & Clank|Jak and Daxter|Braid|Limbo|Inside|Journey|Ori|Slay the Spire|Balatro|Vampire Survivors|Dwarf Fortress|Kerbal Space Program|Return of the Obra Dinn|Baba Is You"
      },
      "aliases": {
        "lol": "League of Legends",
        "wow": "World of Warcraft",
        "csgo": "Counter-Strike",
        "cs2": "Counter-Strike",
        "cs": "Counter-Strike",
        "cod": "Call of Duty",
        "sims": "The Sims",
        "rdr2": "Red Dead Redemption",
        "tlou": "The Last of Us",
        "gow": "God of War",
        "ac": "Assassin’s Creed",
        "nfs": "Need for Speed",
        "aoe": "Age of Empires",
        "mk": "Mortal Kombat",
        "bg3": "Baldur’s Gate",
        "kcd": "Kingdom Come: Deliverance",
        "imperium galactica": "Imperium Galactica",
        "witcher": "The Witcher",
        "vaják": "The Witcher",
        "vajak": "The Witcher",
        "mario odyssey": "Super Mario Odyssey",
        "botw": "The Legend of Zelda: Breath of the Wild",
        "totk": "The Legend of Zelda: Tears of the Kingdom",
        "gta sa": "Grand Theft Auto: San Andreas",
        "gta 5": "Grand Theft Auto V",
        "gta v": "Grand Theft Auto V"
      }
    },
    {
      "id": "jat_tarsas",
      "group": "jatekos",
      "topicTag": "boardgame",
      "style": "concrete",
      "prompt": "Társasjáték vagy kártyajáték",
      "hint": "Pl. klasszikus táblás játék, parti játék vagy kártyajáték",
      "person": false,
      "wikiHints": [
        "tarsasjatek",
        "kartyajatek",
        "tablas jatek",
        "szerencsejatek",
        "partijatek",
        "kooperativ jatek",
        "strategiai jatek",
        "sakk"
      ],
      "tiers": {
        "1": "Monopoly|Sakk|UNO|Ki nevet a végén?|Activity|Gazdálkodj okosan!|Póker",
        "2": "Catan|Catan telepesei|Dixit|Fedőnevek|Codenames|Scrabble|Torpedó|Amőba|Dáma|Malom|Fekete Péter|Magyar kártya|Ulti|Zsír|Snapszer|Makaó",
        "3": "Ticket to Ride|Azul|Carcassonne|7 Csoda|7 Wonders|Bang!|Dobble|Jenga|Twister|Cluedo|Rizikó|Risk|Tabu|Alias|Pictionary|Honfoglaló|Römi|Bridzs|Kanászta|Snap",
        "4": "Pandemic|Splendor|Terraforming Mars|Mars terraformálása|Szárnyfesztáv|Wingspan|Everdell|Root|Scythe|Gloomhaven|Cascadia|Dominion|Citadella|Bohnanza|Saboteur|Vérfarkas|Maffia|Avalon|Titkos Hitler|Secret Hitler|Exploding Kittens|Robbanó cicák",
        "5": "Agricola|Puerto Rico|Power Grid|7 Wonders Duel|Patchwork|Jaipur|Hanabi|The Mind|Just One|Hullámhossz|Wavelength|Concept|Mysterium|Arnak elveszett romjai|Dűne: Impérium|Brass: Birmingham|Ark Nova|Spirit Island|Viticulture|Blood Rage|Twilight Imperium",
        "6": "Go|Backgammon|Othello|Mahjong|Shogi|Hnefatafl|Mankala|Kalah|Domino|Rummikub|Qwirkle|Sequence|Labyrinth|Scotland Yard|Halli Galli|Ligretto|Skip-Bo|Phase 10|Taco Cat Goat Cheese Pizza|Coup|Love Letter|Szerelmes levél|Sushi Go!",
        "7": "Ferbli|Tarokk|Lórum|Alsós|Pirospapucs|Huszonegy|Black Jack|Blackjack|Baccarat|Cribbage|Euchre|Whist|Skat|Doppelkopf|Pinochle|Hearts|Spades|Kribbidzs|Piszti|Körbejáró|Rablóulti|Kártyavár|Azul: Nyári pavilon|Kódtörő|Mastermind|Stratego|Abalone|Quoridor|Santorini|Hive|Tak|Onitama|Azul: Sintra|Concordia|Castles of Burgundy|Great Western Trail|Through the Ages|Eclipse|Mage Knight|Nemesis|Frosthaven"
      },
      "aliases": {
        "21": "Blackjack",
        "catan": "Catan telepesei",
        "gazdalkodj okosan": "Gazdálkodj okosan!",
        "ki nevet a vegen": "Ki nevet a végén?",
        "codenames": "Fedőnevek",
        "fedonevek": "Fedőnevek",
        "7 csoda": "7 Wonders",
        "mars terraformalasa": "Terraforming Mars",
        "szarnyfesztav": "Wingspan",
        "robbano cicak": "Exploding Kittens",
        "huszonegy": "Blackjack",
        "texas holdem": "Póker",
        "rommy": "Römi",
        "ludo": "Ki nevet a végén?"
      }
    },
    {
      "id": "jat_szuperhos",
      "group": "jatekos",
      "topicTag": "superhero",
      "style": "concrete",
      "prompt": "Szuperhős vagy gonosztevő",
      "hint": "Pl. Marvel-, DC- vagy egyéb képregénykarakter",
      "person": false,
      "wikiHints": [
        "szuperhos",
        "szupergonosz",
        "kepregeny",
        "marvel",
        "dc comics",
        "kitalalt szereplo",
        "kitalalt karakter",
        "mutans",
        "szuperero",
        "gonosztevo"
      ],
      "tiers": {
        "1": "Pókember|Batman|Superman|Vasember|Hulk|Thor|Amerika Kapitány|Joker",
        "2": "Fekete Özvegy|Fekete Párduc|Csodanő|Wonder Woman|Flash|Aquaman|Doctor Strange|Thanos|Loki|Deadpool|Rozsomák|Wolverine|Harley Quinn",
        "3": "Zöld Lámpás|Sólyomszem|Hawkeye|Hangya|Ant-Man|Darázs|Póklány|Venom|Zöld Manó|Pingvin|Rébusz|Macskanő|Catwoman|Kétarc|Bane|Lex Luthor|Magneto|X Professzor|Küklopsz|Vihar|Jean Grey",
        "4": "Skarlát Boszorkány|Vízió|Sólyom|Bucky Barnes|Tél Katonája|Űrlord|Star-Lord|Gamora|Groot|Mordály|Rocket|Drax|Hela|Ultron|Fátum Doktor|Doctor Doom|Galactus|Ezüst Utazó|Fenegyerek|Daredevil|Megtorló|Punisher|Penge|Blade",
        "5": "Szellemlovas|Ghost Rider|Holdlovag|Moon Knight|Vasököl|Luke Cage|Jessica Jones|Csillagtűz|Gézengúz|Robin|Éjszárny|Nightwing|Batgirl|Supergirl|Shazam|Fekete Ádám|Cyborg|Martian Manhunter|Méregcsók|Poison Ivy|Scarecrow|Madárijesztő|Mr. Fagy",
        "6": "Homokember|Doktor Polip|Octopus|Mysterio|Keselyű|Elektro|Kraven|Vérontó|Carnage|Kingpin|Bullseye|Vörös Koponya|Red Skull|Zemo báró|Killmonger|Gorr|Kang|Taskmaster|Valkűr|Heimdall|Nick Fury|Phil Coulson|Rorschach|Dr. Manhattan|Homelander|Omni-Man|Invincible",
        "7": "Spawn|Hellboy|Zöld Íjász|Green Arrow|Fekete Kanári|Kék Bogár|Booster Gold|Plasztikember|Zatanna|Constantine|Álom|Morpheus|Mocsárlény|Swamp Thing|Lobo|Deathstroke|Slade Wilson|Ra’s al Ghul|Talia al Ghul|Brainiac|Darkseid|Doomsday|Bizarro|Zod tábornok|Sinestro|Atrocitus|Gorilla Grodd|Reverse-Flash|Zoom|Professor X|Bestia|Árnyék|Nightcrawler|Gambit|Vadóc|Rogue|Kolosszus|Jégember|Emma Frost|Apokalipszis|Mr. Sinister|Psylocke|Kábel|Domino|Squirrel Girl|Mókuslány|Ms. Marvel|Nick Fury Jr."
      },
      "aliases": {
        "spiderman": "Pókember",
        "spider-man": "Pókember",
        "ironman": "Vasember",
        "iron man": "Vasember",
        "captain america": "Amerika Kapitány",
        "black widow": "Fekete Özvegy",
        "black panther": "Fekete Párduc",
        "scarlet witch": "Skarlát Boszorkány",
        "green lantern": "Zöld Lámpás",
        "green goblin": "Zöld Manó",
        "farkas": "Rozsomák",
        "doc ock": "Doktor Polip",
        "dr strange": "Doctor Strange",
        "two face": "Kétarc",
        "riddler": "Rébusz",
        "penguin": "Pingvin",
        "homelander": "Homelander"
      }
    },
    {
      "id": "jat_ital",
      "group": "jatekos",
      "topicTag": "drink",
      "style": "concrete",
      "prompt": "Ital",
      "hint": "Pl. üdítő, kávé, tea, koktél, bor vagy rövidital",
      "person": false,
      "basic": true,
      "wikiHints": [
        "ital",
        "udito",
        "koktel",
        "szeszes",
        "alkoholos",
        "rovidital",
        "kave",
        "tea",
        "gyumolcsle",
        "bor",
        "sor",
        "likor",
        "pezsgo",
        "palinka"
      ],
      "tiers": {
        "1": "Víz|Sör|Bor|Kávé|Tea|Kóla|Pálinka|Limonádé",
        "2": "Pezsgő|Vodka|Whisky|Rum|Gin|Tequila|Unicum|Fröccs|Narancslé|Almalé|Tej|Kakaó|Forró csoki|Energiaital|Ásványvíz",
        "3": "Eszpresszó|Capuccino|Cappuccino|Latte|Zöld tea|Fekete tea|Jeges tea|Tonik|Gyömbér|Szóda|Traubisoda|Márka|Kőbányai|Dreher|Soproni|Borsodi|Aperol Spritz|Mojito|Gin-tonik|Konyak|Likőr",
        "4": "Jägermeister|Baileys|Martini|Campari|Vermut|Tokaji Aszú|Egri Bikavér|Rozé|Prosecco|Cava|Sangria|Piña Colada|Margarita|Cosmopolitan|Long Island|Cuba Libre|Bloody Mary|Matcha|Chai latte|Turmix|Smoothie",
        "5": "Bourbon|Scotch|Single malt|Abszint|Ouzo|Raki|Rakija|Sake|Szaké|Soju|Grappa|Calvados|Amaretto|Sambuca|Limoncello|Becherovka|Tatratea|Hubertus|Vörösbor|Fehérbor|IPA|Búzasör|Barna sör|Cidre|Kombucha",
        "6": "Mezcal|Pisco|Cachaça|Caipirinha|Negroni|Old Fashioned|Manhattan|Whiskey Sour|Daiquiri|Espresso Martini|Moscow Mule|Dark ’n’ Stormy|Hugo|Bellini|Mimosa|Kefir|Író|Ayran|Lassi|Horchata|Mate|Yerba mate|Rooibos",
        "7": "Chartreuse|Bénédictine|Fernet Branca|Cynar|Averna|Suze|Aquavit|Akvavit|Genever|Mezcalito|Kvasz|Kwas|Kumisz|Tejkaramellás likőr|Mead|Mézsör|Portói|Sherry|Madeira|Marsala|Sauternes|Riesling|Pét-nat|Kékfrankos|Furmint|Tepache|Chicha|Pulque|Boba tea|Bubble tea|Kókuszvíz|Bambi|Almdudler|Kofola|Club-Mate"
      },
      "aliases": {
        "cola": "Kóla",
        "coca cola": "Kóla",
        "pepsi": "Kóla",
        "whiskey": "Whisky",
        "szoda": "Szóda",
        "szodaviz": "Szóda",
        "aperol": "Aperol Spritz",
        "gt": "Gin-tonik",
        "gintonic": "Gin-tonik",
        "jager": "Jägermeister",
        "jagermeister": "Jägermeister",
        "traubi": "Traubisoda",
        "csoki": "Forró csoki",
        "latte macchiato": "Latte",
        "pina colada": "Piña Colada",
        "szake": "Szaké",
        "mezsor": "Mézsör",
        "kávé": "Kávé"
      }
    },
    {
      "id": "jat_kozlekedes",
      "group": "jatekos",
      "topicTag": "transport",
      "style": "concrete",
      "prompt": "Közlekedési eszköz",
      "hint": "Pl. szárazföldi, vízi, légi vagy kötöttpályás jármű",
      "person": false,
      "wikiHints": [
        "kozlekedesi eszkoz",
        "jarmu",
        "kozlekedes",
        "szallitoeszkoz",
        "repulogep",
        "hajo",
        "vasut",
        "vonat",
        "kerekpar",
        "gepjarmu"
      ],
      "tiers": {
        "1": "Autó|Busz|Vonat|Bicikli|Repülő|Repülőgép|Metró|Villamos",
        "2": "Motor|Motorkerékpár|Roller|Elektromos roller|Hajó|Helikopter|Troli|Trolibusz|Taxi|Teherautó|Kamion|HÉV",
        "3": "Komp|Csónak|Kajak|Kenu|Vitorlás|Jacht|Tengeralattjáró|Hőlégballon|Sikló|Fogaskerekű|Libegő|Gördeszka|Görkorcsolya|Traktor|Robogó|Moped|Quad|Kisbusz|Furgon",
        "4": "Siklóernyő|Vitorlázórepülő|Léghajó|Zeppelin|Rakéta|Űrhajó|Űrsikló|Légpárnás|Katamarán|Gondola|Tutaj|Szörfdeszka|Jetski|Motorcsónak|Sétahajó|Tankhajó|Konténerhajó|Jégtörő|Gőzmozdony|Villanymozdony",
        "5": "Szán|Kutyaszán|Hószán|Motorosszán|Sílift|Kabinos felvonó|Drótkötélpálya|Riksa|Tuk-tuk|Lovaskocsi|Hintó|Szekér|Talicska|Segway|Egykerekű|Hoverboard|Tandem|Teherbicikli|Cargo bike",
        "6": "Monorail|Maglev|Shinkansen|TGV|Búvárhajó|Batiskáf|Fregatt|Repülőgéphordozó|Romboló|Korvett|Gálya|Vitorláshajó|Klipper|Karavella|Szárnyashajó|Vízi taxi|Hidroplán|Autogiró|Drón|Személyszállító drón",
        "7": "Bárka|Dereglye|Sajka|Ladík|Naszád|Uszály|Kétéltű jármű|Lánctalpas|Hókotró|Dömper|Markoló|Targonca|Golftaxi|Golfkocsi|Gokart|Buggy|Tricikli|Velocipéd|Drezina|Sínautó|Kézi hajtány|Lóvasút|Fiáker|Bérkocsi|Konflis|Diližánsz|Postakocsi|Trojka|Szánkó|Bob|Tevekaraván"
      },
      "aliases": {
        "kocsi": "Autó",
        "szemelyauto": "Autó",
        "bringa": "Bicikli",
        "kerekpar": "Bicikli",
        "bubi": "Bicikli",
        "e-roller": "Elektromos roller",
        "eroller": "Elektromos roller",
        "hev": "HÉV",
        "furgon": "Furgon",
        "tuktuk": "Tuk-tuk",
        "mav": "Vonat",
        "volan": "Busz",
        "villanyroller": "Elektromos roller",
        "zeppelin": "Léghajó",
        "fogas": "Fogaskerekű"
      }
    },
    {
      "id": "jat_unnep",
      "group": "jatekos",
      "topicTag": "holiday",
      "style": "concrete",
      "prompt": "Ünnep",
      "hint": "Pl. egyházi, állami, magyar nemzeti vagy népszokásos nap",
      "person": false,
      "basic": true,
      "wikiHints": [
        "unnep",
        "unnepnap",
        "emleknap",
        "vilagnap",
        "nemzeti unnep",
        "egyhazi unnep",
        "nepszokas",
        "kereszteny unnep",
        "jeles nap"
      ],
      "tiers": {
        "1": "Karácsony|Húsvét|Szilveszter|Újév|Mikulás|Születésnap|Valentin-nap",
        "2": "Március 15.|Augusztus 20.|Október 23.|Anyák napja|Gyereknap|Halloween|Mindenszentek|Pünkösd|Farsang|Nőnap",
        "3": "Szenteste|Karácsony másnapja|Nagypéntek|Nagyszombat|Húsvéthétfő|Halottak napja|Névnap|Ballagás|Érettségi|Házassági évforduló|Munka ünnepe|Május 1.|Pedagógusnap|Apák napja|Föld napja",
        "4": "Vízkereszt|Gyertyaszentelő|Hamvazószerda|Nagycsütörtök|Virágvasárnap|Áldozócsütörtök|Szent Iván éj|Szentivánéj|Márton-nap|Luca-nap|Busójárás|Torkos csütörtök|Katalin-nap|Erzsébet-nap|Miklós-nap|András-nap|Balázs-nap|Gergely-járás",
        "5": "Államalapítás ünnepe|Szent István ünnepe|Aradi vértanúk napja|Nemzeti összetartozás napja|Magyar kultúra napja|Magyar költészet napja|Zene világnapja|Víz világnapja|Környezetvédelmi világnap|Bolondok napja|Április 1.|Fekete péntek|Black Friday|Hálaadás",
        "6": "Hanuka|Pészah|Jom kippur|Rós hásáná|Ramadán|Íd al-fitr|Diváli|Holdújév|Kínai újév|Szent Patrik napja|Oktoberfest|Bastille-nap|Függetlenség napja|Midsommar|Walpurgis-éj|Advent|Várakozás|Böjt|Nagyböjt",
        "7": "Szent Orbán napja|Szent Medárd napja|Medárd-nap|Pálforduló|Pongrác-nap|Szervác-nap|Bonifác-nap|Fagyosszentek|Szent György napja|Szent Mihály napja|Dömötör-nap|Vendel-nap|Borbála-nap|Tamás-nap|Aprószentek|Betlehemezés|Regölés|Kiszehajtás|Villőzés|Pünkösdölés|Szent Korona ünnepe|Magyar tudomány napja|Magyar nyelv napja|Könyvek világnapja|Állatok világnapja|Békegalamb|Pi-nap|Star Wars-nap"
      },
      "aliases": {
        "marcius 15": "Március 15.",
        "augusztus 20": "Augusztus 20.",
        "oktober 23": "Október 23.",
        "majus 1": "Május 1.",
        "szulinap": "Születésnap",
        "szilveszter este": "Szilveszter",
        "husvet hetfo": "Húsvéthétfő",
        "szent miklos": "Mikulás",
        "telapo": "Mikulás",
        "allamalapitas": "Augusztus 20.",
        "triano": "Nemzeti összetartozás napja",
        "kolteszet napja": "Magyar költészet napja",
        "marton nap": "Márton-nap",
        "luca nap": "Luca-nap",
        "oktoberfest": "Oktoberfest"
      }
    },
    {
      "id": "jat_edesseg",
      "group": "jatekos",
      "topicTag": "candy",
      "style": "concrete",
      "prompt": "Édesség, csoki vagy nasi",
      "hint": "Pl. magyar klasszikus, szeletes csoki, keksz vagy sós rágcsa",
      "person": false,
      "basic": true,
      "wikiHints": [
        "edesseg",
        "csokolade",
        "cukorka",
        "sutemeny",
        "desszert",
        "nasi",
        "keksz",
        "fagylalt",
        "nyaloka",
        "marcipan",
        "bonbon"
      ],
      "tiers": {
        "1": "Túró Rudi|Milka|Kinder|Balaton szelet|Sport szelet|Chips|Pattogatott kukorica|Popcorn|Csokoládé|Keksz|Cukorka|Fagylalt",
        "2": "Boci csoki|Pilóta keksz|Győri Édes|Negro|Dunakavics|Francia drazsé|Pöttyös|Tibi csoki|Mars|Snickers|Twix|Bounty|KitKat|Raffaello|Ferrero Rocher|Haribo|Gumicukor|Nyalóka|Rágógumi|Sütemény|Bonbon|Torta",
        "3": "Szamos marcipán|Konyakmeggy|Macskanyelv|Melba kocka|Kajla|Bohóc|Szamba|Lottó|Kapucíner|Autós|Bambi|Nápolyi|Ostya|Vajas keksz|Albert keksz|Oreo|Ropi|Sós pálcika|Perecek|Perec|Pufi|Marcipán|Fánk|Gofri|Palacsinta|Muffin|Brownie|Piskóta",
        "4": "Kugler|Dianás cukor|Selyemcukor|Savanyúcukor|Zselés szaloncukor|Szaloncukor|Medvecukor|Törökméz|Grillázs|Habcsók|Vattacukor|Karamella|Tejkaramella|Toffifee|Merci|Lindt|Toblerone|M&M’s|Skittles|Tic Tac|Chupa Chups",
        "5": "Dörmi|Mogyi|Pisztácia|Kesudió|Mandula|Tortabevonó|Kakaós tejbevonó|Vaníliás karika|Néró|Kávés szelet|Diós szelet|Szelet|Műzliszelet|Cerbona|Nuttela|Nutella|Mogyorókrém|Krémtúró|Gesztenyepüré|Gesztenyeszív",
        "6": "Piskótatallér|Besszer|Zizi|Boci|Téli fagyi|Kojak nyalóka|Kakukktojás|Vadász csoki|Százszorszép|Eperke|Limonádépor|Pez|PEZ cukorka|Hubba Bubba|Orbit|Mentos|Chio|Lays|Lay’s|Pringles|Doritos|Nachos|Tuc",
        "7": "Böhme|Krumplicukor|Cukorpálca|Kandírozott gyümölcs|Marcipánkrumpli|Mozart-golyó|Királynő|Szultan|Halva|Lokum|Rahát|Baklava|Macaron|Madeleine|Cannoli|Tiramisu|Panna cotta|Crème brûlée|Mochi|Dango|Pocky|KitKat Matcha|Tim Tam|Reese’s|Hershey’s|Butterfinger|Nerds|Jelly Belly|Trolli|Katjes|Lakritz|Cukorborsó|Pörkölt mogyoró|Wasabi mogyoró|Szotyi|Napraforgómag|Tökmag|Kukoricapehely|Tortilla chips"
      },
      "aliases": {
        "turo rudi": "Túró Rudi",
        "pottyos": "Túró Rudi",
        "balaton": "Balaton szelet",
        "sport": "Sport szelet",
        "boci": "Boci csoki",
        "tibi": "Tibi csoki",
        "pilota": "Pilóta keksz",
        "francia drazse": "Francia drazsé",
        "popcorn": "Pattogatott kukorica",
        "kinder tojas": "Kinder",
        "kinder bueno": "Kinder",
        "kinder csoki": "Kinder",
        "mms": "M&M’s",
        "lays": "Lay’s",
        "teli fagyi": "Téli fagyi",
        "szaloncukor": "Szaloncukor",
        "vattacukor": "Vattacukor",
        "csoki": "Csokoládé",
        "etcsoki": "Csokoládé",
        "tejcsoki": "Csokoládé",
        "fehercsoki": "Csokoládé",
        "keks": "Keksz",
        "keksi": "Keksz",
        "cookie": "Keksz",
        "suti": "Sütemény",
        "fagyi": "Fagylalt",
        "jegkrem": "Fagylalt",
        "rago": "Rágógumi",
        "cukor": "Cukorka",
        "chipsz": "Chips",
        "csipsz": "Chips",
        "kit kat": "KitKat"
      }
    },
    {
      "id": "jat_hobbi",
      "group": "jatekos",
      "topicTag": "hobby",
      "style": "concrete",
      "prompt": "Hobbi",
      "hint": "Pl. kreatív elfoglaltság, gyűjtés, sportos vagy kinti hobbi",
      "person": false,
      "basic": true,
      "wikiHints": [
        "hobbi",
        "szabadidos",
        "gyujtes",
        "kezimunka",
        "barkacsolas",
        "turazas",
        "alkotas"
      ],
      "tiers": {
        "1": "Olvasás|Főzés|Sütés|Sportolás|Futás|Kirándulás|Túrázás|Zenehallgatás|Videójátékozás|Gaming",
        "2": "Fotózás|Fényképezés|Festés|Rajzolás|Kertészkedés|Horgászat|Kerékpározás|Biciklizés|Úszás|Tánc|Jóga|Utazás|Társasjátékozás|Kötés|Horgolás",
        "3": "Varrás|Hímzés|Barkácsolás|Fafaragás|Modellezés|Origami|Kalligráfia|Sakkozás|Sakk|Bélyeggyűjtés|Érmegyűjtés|Gombászás|Madarászás|Madármegfigyelés|Kempingezés|Vadászat|Lovaglás|Íjászat|Búvárkodás",
        "4": "Fazekasság|Kerámiázás|Gyöngyfűzés|Nemezelés|Szappankészítés|Gyertyakészítés|Sörfőzés|Borkóstolás|Pörkölés|Kenyérsütés|Kovászolás|Bonsai|Akvarisztika|Terrarisztika|Méhészkedés|Csillagászat|Távcsövezés|Geocaching",
        "5": "Képregénygyűjtés|Bakelitgyűjtés|Szerepjáték|D&D|Cosplay|Makettezés|LEGO építés|Puzzle|Kirakózás|Keresztrejtvény|Sudoku|Bűvészkedés|Zsonglőrködés|Stand-up|Színjátszás|Kóruséneklés|Zeneszerzés|DJ-zés|Podcastolás",
        "6": "Vitorlázás|Kajakozás|Sziklamászás|Falmaszás|Bouldering|Gördeszkázás|Siklóernyőzés|Drónozás|Fémkeresőzés|Ásványgyűjtés|Fosszíliagyűjtés|Herbárium készítés|Bútorkárpitozás|Restaurálás|Ékszerkészítés|Üvegfestés|Mozaikkészítés",
        "7": "Bonsai nevelés|Kintsugi|Ikebana|Tufting|Macramé|Makramé|Lino-metszés|Linómetszés|Rézkarc|Könyvkötészet|Papírmerítés|Hangszerkészítés|Óraszerelés|Rádióamatőrködés|Vadászkürtfújás|Solymászat|Kutyakiképzés|Agility|Vitorlázórepülés|Hőlégballonozás|Barlangászat|Kanyoning|Via ferrata|Terepfutás|Triatlon|Írás|Versírás|Blogolás|Nyelvtanulás|Genealógia|Családfakutatás|Speedcubing|Rubik-kockázás"
      },
      "aliases": {
        "gameles": "Gaming",
        "kocka": "Rubik-kockázás",
        "kirako": "Kirakózás",
        "dnd": "D&D",
        "dungeons and dragons": "D&D",
        "d d": "D&D",
        "lego": "LEGO építés",
        "makett": "Makettezés",
        "tura": "Túrázás",
        "horgaszas": "Horgászat",
        "pecazas": "Horgászat",
        "peca": "Horgászat",
        "foto": "Fotózás",
        "belyeggyujtes": "Bélyeggyűjtés",
        "csaladfazas": "Családfakutatás"
      }
    },
    {
      "id": "jat_animacios_film",
      "group": "jatekos",
      "topicTag": "animation",
      "style": "concrete",
      "prompt": "Animációs film",
      "hint": "Pl. Pixar, Disney, DreamWorks, Studio Ghibli vagy más külföldi rajzfilm",
      "person": false,
      "harder": true,
      "wikiHints": [
        "animacios film",
        "rajzfilm",
        "pixar",
        "disney",
        "ghibli",
        "dreamworks"
      ],
      "tiers": {
        "1": "Az oroszlánkirály|Shrek|Jégvarázs|Toy Story|Némó nyomában",
        "2": "Agymanók|Coco|WALL-E|Fel|Szörny Rt.|Verdák|Jégkorszak",
        "3": "Chihiro Szellemországban|L’ecsó|A hihetetlen család|Így neveld a sárkányodat|Kung Fu Panda|Madagaszkár|Gru|Zootropolis",
        "4": "Aladdin|A szépség és a szörnyeteg|Mulan|A kis hableány|Bambi|Hófehérke|Hamupipőke|Dzsungel könyve|Herkules|Tarzan",
        "5": "Totoro|A vándorló palota|A vadon hercegnője|Pókember: Irány a Pókverzum|Lelki ismeretek|Encanto|Vaiana|Aranyhaj|Merida|Rontó Ralph",
        "6": "Szenilla nyomában|A kincses bolygó|Atlantisz|Eszeveszett birodalom|Lilo és Stitch|Szuper haver|Coraline|Karácsonyi lidércnyomás|A halott menyasszony|Szentjánosbogarak sírja|Akira",
        "7": "Kubo és a varázshúrok|A tenger dala|Kells titka|Farkasok népe|Persepolis|A fantasztikus Róka úr|Kutyák szigete|Csibefutam|Wallace és Gromit|Klaus|A vörös teknős|Nauszika|Kiki|Porco Rosso|Ponyo|A neved|Paprika|Perfect Blue|Triplettek|Belleville randevú|Ernest és Celestine"
      },
      "aliases": {
        "frozen": "Jégvarázs",
        "inside out": "Agymanók",
        "up": "Fel",
        "ratatouille": "L’ecsó",
        "zootopia": "Zootropolis",
        "moana": "Vaiana",
        "spirited away": "Chihiro Szellemországban",
        "your name": "A neved"
      }
    },
    {
      "id": "jat_pop_enekes",
      "group": "jatekos",
      "topicTag": "music",
      "style": "concrete",
      "prompt": "Világhírű énekes vagy popikon",
      "hint": "Pl. külföldi pop-, rock-, soul-, R&B- vagy rap-előadó",
      "person": true,
      "harder": true,
      "wikiHints": [
        "enekes",
        "enekesno",
        "pop",
        "rapper",
        "zenesz",
        "dalszerzo"
      ],
      "tiers": {
        "1": "Michael Jackson|Madonna|Taylor Swift|Beyoncé|Elvis Presley",
        "2": "Freddie Mercury|Eminem|Rihanna|Lady Gaga|Adele|Ed Sheeran|Elton John",
        "3": "David Bowie|Prince|Whitney Houston|Céline Dion|Shakira|Justin Bieber|Bruno Mars|The Weeknd|Billie Eilish",
        "4": "Dua Lipa|Ariana Grande|Harry Styles|Katy Perry|Britney Spears|Justin Timberlake|Kanye West|Drake|Snoop Dogg|Tupac",
        "5": "Frank Sinatra|Bob Dylan|Bob Marley|Stevie Wonder|Aretha Franklin|Tina Turner|Cher|Sting|Phil Collins|George Michael|Robbie Williams",
        "6": "Amy Winehouse|Lana Del Rey|Sia|Miley Cyrus|Selena Gomez|Olivia Rodrigo|Post Malone|Kendrick Lamar|Jay-Z|50 Cent|Björk|Johnny Cash|Bruce Springsteen",
        "7": "Nina Simone|Ella Fitzgerald|Billie Holiday|Ray Charles|James Brown|Marvin Gaye|Otis Redding|Janis Joplin|Jimi Hendrix|Leonard Cohen|Nick Cave|Tom Waits|Kate Bush|Sade|Enya|Sinéad O’Connor|Tori Amos|Fiona Apple|Frank Ocean|Tyler, the Creator|Bad Bunny|Rosalía|Stromae|Edith Piaf|Charles Aznavour|Jacques Brel"
      },
      "aliases": {
        "mj": "Michael Jackson",
        "elvis": "Elvis Presley",
        "beyonce": "Beyoncé",
        "celine dion": "Céline Dion",
        "bowie": "David Bowie",
        "sinatra": "Frank Sinatra",
        "2pac": "Tupac",
        "ye": "Kanye West"
      }
    },
    {
      "id": "jat_szinesz_hollywood",
      "group": "jatekos",
      "topicTag": "actor",
      "style": "concrete",
      "prompt": "Külföldi filmszínész",
      "hint": "Pl. hollywoodi vagy európai filmsztár, Oscar-díjas színész/színésznő",
      "person": true,
      "harder": true,
      "wikiHints": [
        "amerikai szinesz",
        "brit szinesz",
        "szinesz",
        "szineszno",
        "oscar-dijas"
      ],
      "tiers": {
        "1": "Leonardo DiCaprio|Brad Pitt|Tom Hanks|Johnny Depp|Angelina Jolie",
        "2": "Robert De Niro|Al Pacino|Meryl Streep|Morgan Freeman|Tom Cruise|Keanu Reeves|Scarlett Johansson",
        "3": "Anthony Hopkins|Jack Nicholson|Denzel Washington|Robert Downey Jr.|Will Smith|Arnold Schwarzenegger|Sylvester Stallone|Julia Roberts|Natalie Portman",
        "4": "Christian Bale|Joaquin Phoenix|Cillian Murphy|Matt Damon|George Clooney|Samuel L. Jackson|Harrison Ford|Clint Eastwood|Emma Stone|Jennifer Lawrence|Cate Blanchett",
        "5": "Ryan Gosling|Jake Gyllenhaal|Heath Ledger|Gary Oldman|Daniel Day-Lewis|Robin Williams|Jim Carrey|Bruce Willis|Nicolas Cage|Nicole Kidman|Kate Winslet|Charlize Theron",
        "6": "Marlon Brando|Audrey Hepburn|Marilyn Monroe|Charlie Chaplin|Humphrey Bogart|Sean Connery|Liam Neeson|Hugh Jackman|Benedict Cumberbatch|Mads Mikkelsen|Jean Reno|Alain Delon|Sophia Loren|Penélope Cruz",
        "7": "Buster Keaton|James Stewart|Cary Grant|Gregory Peck|Paul Newman|Dustin Hoffman|Gene Hackman|Philip Seymour Hoffman|Willem Dafoe|Tilda Swinton|Frances McDormand|Julianne Moore|Viola Davis|Saoirse Ronan|Timothée Chalamet|Zendaya|Pedro Pascal|Javier Bardem|Christoph Waltz|Jean-Paul Belmondo|Marcello Mastroianni|Toshiro Mifune|Tony Leung|Song Kang-ho|Isabelle Huppert"
      },
      "aliases": {
        "dicaprio": "Leonardo DiCaprio",
        "de niro": "Robert De Niro",
        "pacino": "Al Pacino",
        "schwarzenegger": "Arnold Schwarzenegger",
        "stallone": "Sylvester Stallone",
        "rdj": "Robert Downey Jr.",
        "chaplin": "Charlie Chaplin"
      }
    },
    {
      "id": "jat_zenei_mufaj",
      "group": "jatekos",
      "topicTag": "music_genre",
      "style": "concrete",
      "prompt": "Zenei műfaj vagy táncstílus",
      "hint": "Pl. könnyű- vagy komolyzenei irányzat, társastánc vagy néptánc",
      "person": false,
      "harder": true,
      "wikiHints": [
        "zenei mufaj",
        "tanc",
        "tancstilus",
        "zenei stilus",
        "zene"
      ],
      "tiers": {
        "1": "Rock|Pop|Jazz|Hip-hop|Keringő|Csárdás",
        "2": "Metal|Rap|Techno|Reggae|Blues|Tangó|Salsa|Balett",
        "3": "Punk|Funk|Soul|Country|Disco|House|R&B|Rumba|Samba|Cha-cha-cha",
        "4": "Opera|Operett|Klasszikus zene|Folk|Népzene|Indie|Grunge|Gospel|Flamenco|Polka|Foxtrott",
        "5": "Drum and Bass|Dubstep|Trance|Ambient|Lo-fi|Ska|Swing|Bossa Nova|Jive|Paso Doble|Quickstep|Breaktánc",
        "6": "Heavy Metal|Thrash Metal|Death Metal|Black Metal|Progresszív rock|Pszichedelikus rock|Post-punk|New Wave|Synthpop|Synthwave|Electro|Trap|Drill|Afrobeat|K-pop|J-pop|Verbunkos",
        "7": "Bebop|Cool jazz|Hard bop|Fusion|Ragtime|Dixieland|Bluegrass|Americana|Zydeco|Cajun|Fado|Rembetiko|Klezmer|Chanson|Schlager|Bhangra|Gamelan|Tuvan torokének|Shoegaze|Math rock|Post-rock|Stoner rock|Doom metal|Power metal|Djent|Grindcore|Hardstyle|Gabber|IDM|Trip-hop|Vaporwave|Lindy Hop|Charleston|Mazurka|Menüett|Gavotte|Tarantella|Sirtaki|Kalotaszegi legényes"
      },
      "aliases": {
        "hiphop": "Hip-hop",
        "rnb": "R&B",
        "dnb": "Drum and Bass",
        "break": "Breaktánc",
        "kpop": "K-pop"
      }
    },
    {
      "id": "jat_ruhamarka",
      "group": "jatekos",
      "topicTag": "brand",
      "style": "concrete",
      "prompt": "Ruha- vagy cipőmárka",
      "hint": "Pl. sport-, utcai vagy luxus divatmárka",
      "person": false,
      "wikiHints": [
        "divatmarka",
        "ruhazat",
        "sportmarka",
        "cipo",
        "divathaz"
      ],
      "tiers": {
        "1": "Nike|Adidas|Puma|Zara|H&M",
        "2": "Gucci|Louis Vuitton|Chanel|Converse|Vans|New Balance|Levi’s|C&A|Pepco|Shein",
        "3": "Prada|Dior|Versace|Armani|Balenciaga|Reebok|Asics|Tommy Hilfiger|Calvin Klein|Ralph Lauren|Next|Sinsay|Deichmann|KiK|CCC|Retro Jeans|ASOS",
        "4": "Mango|Bershka|Pull&Bear|Stradivarius|Reserved|Uniqlo|Primark|Decathlon|The North Face|Columbia|Timberland|Dr. Martens|Cropp|House|Mohito|Humanic|Tisza Cipő|Devergo|Heavy Tools|Budmil|Mayo Chix|Lee|Wrangler|Benetton|Geox|Ecco",
        "5": "Under Armour|Fila|Kappa|Umbro|Lotto|Salomon|Skechers|Crocs|Birkenstock|Lacoste|Hugo Boss|Diesel|Guess|Gap|Massimo Dutti|COS|Oysho|Gant|S.Oliver|Esprit|Tom Tailor|Springfield|Superdry|O’Neill|Quiksilver|Billabong|Roxy|Jack & Jones|Vero Moda|Only|Desigual|Clarks|Rieker|Tamaris|Aldo|Ugg",
        "6": "Burberry|Hermès|Yves Saint Laurent|Givenchy|Valentino|Fendi|Dolce & Gabbana|Bottega Veneta|Off-White|Supreme|Stüssy|Carhartt|Patagonia|Arc’teryx|Fjällräven|Champion|Volcom|DC Shoes|Abercrombie & Fitch|Hollister|American Eagle|Banana Republic|Marks & Spencer|Steve Madden|Hunter|Le Coq Sportif|Hummel|Joma|Macron|New Era|Dickies|G-Star RAW|Pepe Jeans|Replay",
        "7": "Moncler|Canada Goose|Stone Island|C.P. Company|Acne Studios|Comme des Garçons|Yohji Yamamoto|Issey Miyake|Alexander McQueen|Vivienne Westwood|Stella McCartney|Kenzo|Marni|Loewe|Celine|Miu Miu|Rick Owens|Maison Margiela|Dries Van Noten|Barbour|Fred Perry|Ben Sherman|Ellesse|Diadora|Mizuno|Brooks|Hoka|On Running|Saucony|Merrell|Lowa|Mammut|Deuter|Ted Baker|Paul Smith|Sandro|Maje|K-Swiss|Erreà"
      },
      "aliases": {
        "hm": "H&M",
        "lv": "Louis Vuitton",
        "levis": "Levi’s",
        "ysl": "Yves Saint Laurent",
        "north face": "The North Face",
        "doc martens": "Dr. Martens",
        "boss": "Hugo Boss",
        "dg": "Dolce & Gabbana",
        "m&s": "Marks & Spencer",
        "abercrombie": "Abercrombie & Fitch",
        "tisza": "Tisza Cipő",
        "c and a": "C&A",
        "ca": "C&A",
        "soliver": "S.Oliver",
        "retro": "Retro Jeans",
        "oneill": "O’Neill"
      }
    },
    {
      "id": "jat_iskola_targy",
      "group": "jatekos",
      "topicTag": "school",
      "style": "concrete",
      "prompt": "Iskolai tantárgy vagy tanszer",
      "hint": "Pl. órarendi tantárgy vagy tolltartóban / iskolatáskában lévő eszköz",
      "person": false,
      "wikiHints": [
        "tantargy",
        "oktatas",
        "irodaszer",
        "tanszer",
        "iskola"
      ],
      "tiers": {
        "1": "Matematika|Történelem|Ceruza|Toll|Radír|Füzet",
        "2": "Magyar irodalom|Angol|Biológia|Földrajz|Fizika|Kémia|Vonalzó|Olló|Ragasztó",
        "3": "Testnevelés|Ének-zene|Rajz|Informatika|Német|Hegyező|Körző|Szögmérő|Tolltartó|Iskolatáska",
        "4": "Nyelvtan|Digitális kultúra|Technika|Etika|Hittan|Filozófia|Számológép|Színes ceruza|Filctoll|Vízfesték|Tempera|Ecset",
        "5": "Társadalomismeret|Állampolgári ismeretek|Művészettörténet|Dráma és színház|Hon- és népismeret|Latin|Francia|Spanyol|Olasz|Orosz|Kréta|Tábla|Szivacs",
        "6": "Közgazdaságtan|Pszichológia|Csillagászat|Környezetismeret|Természetismeret|Honvédelem|Füzetborító|Könyvjelző|Kockás füzet|Vonalas füzet|Sima füzet|Kottafüzet|Térképvázlat|Földgömb",
        "7": "Logika|Retorika|Média|Mozgóképkultúra|Könyvtárismeret|Gépírás|Gyorsírás|Ábrázoló geometria|Műszaki rajz|Töltőtoll|Tinta|Tintapatron|Hibajavító|Tipp-Ex|Kiemelő|Szövegkiemelő|Zsírkréta|Pasztellkréta|Tus|Rajzlap|Milliméterpapír|Pauszpapír|Gémkapocs|Tűzőgép|Lyukasztó|Mappa|Genotherm|Ellenőrző|Osztálynapló"
      },
      "aliases": {
        "matek": "Matematika",
        "tori": "Történelem",
        "tesi": "Testnevelés",
        "info": "Informatika",
        "biosz": "Biológia",
        "foldi": "Földrajz",
        "irodalom": "Magyar irodalom"
      }
    },
    {
      "id": "jat_foci_vilagsztar",
      "group": "jatekos",
      "topicTag": "football_star",
      "style": "concrete",
      "prompt": "Világhírű focista",
      "hint": "Pl. mai szupersztár, legenda, aranylabdás vagy sztáredző",
      "person": true,
      "wikiHints": [
        "labdarugo",
        "labdarugoedzo",
        "szovetsegi kapitany",
        "aranylabda",
        "vilagbajnok",
        "futballista"
      ],
      "tiers": {
        "1": "Lionel Messi|Cristiano Ronaldo|Neymar|Kylian Mbappé|Erling Haaland|Pelé|Diego Maradona|Ronaldinho",
        "2": "Zinedine Zidane|David Beckham|Ronaldo Nazário|Robert Lewandowski|Mohamed Salah|Karim Benzema|Luka Modrić|Vinícius Jr|Jude Bellingham|Lamine Yamal",
        "3": "Thierry Henry|Ibrahimović|Wayne Rooney|Steven Gerrard|Frank Lampard|Xavi|Andrés Iniesta|Sergio Ramos|Gerard Piqué|Manuel Neuer|Gianluigi Buffon|Iker Casillas",
        "4": "Franz Beckenbauer|Johan Cruyff|Marco van Basten|Ruud Gullit|Paulo Maldini|Alessandro Del Piero|Francesco Totti|Andrea Pirlo|Roberto Carlos|Cafu|Kaká|Rivaldo",
        "5": "Kevin De Bruyne|Harry Kane|Antoine Griezmann|Pedri|Gavi|Toni Kroos|N'Golo Kanté|Sadio Mané|Son Heung-min|Virgil van Dijk|Alisson|Thibaut Courtois",
        "6": "Pep Guardiola|Jürgen Klopp|Carlo Ancelotti|José Mourinho|Alex Ferguson|Arsène Wenger|Diego Simeone|Zlatan|Didier Drogba|Samuel Eto'o|Gareth Bale|Eden Hazard|Wesley Sneijder",
        "7": "George Best|Bobby Charlton|Eusébio|Gerd Müller|Michel Platini|Roberto Baggio|Gabriel Batistuta|Romário|Sócrates|Zico|Dino Zoff|Lev Jasin|Lothar Matthäus|Jürgen Klinsmann|Rudi Völler|Oliver Kahn|Philipp Lahm|Bastian Schweinsteiger|Cesc Fàbregas|David Villa|Fernando Torres|Raúl|Luis Suárez|Edinson Cavani|Diego Forlán|Ángel Di María|Sergio Agüero|Carlos Tévez|Robin van Persie|Arjen Robben|Franck Ribéry|Thomas Müller|Ilkay Gündogan|Bernardo Silva|Bruno Fernandes|Rúben Dias|Rodri|Bukayo Saka|Cole Palmer|Phil Foden"
      },
      "aliases": {
        "messi": "Lionel Messi",
        "ronaldo": "Cristiano Ronaldo",
        "cr7": "Cristiano Ronaldo",
        "mbappe": "Kylian Mbappé",
        "haaland": "Erling Haaland",
        "zidane": "Zinedine Zidane",
        "zlatan": "Ibrahimović",
        "ibra": "Ibrahimović",
        "maradona": "Diego Maradona",
        "guardiola": "Pep Guardiola",
        "klopp": "Jürgen Klopp",
        "mourinho": "José Mourinho",
        "vini": "Vinícius Jr",
        "modric": "Luka Modrić",
        "lewa": "Robert Lewandowski"
      }
    },
    {
      "id": "jat_vilag_zenekar",
      "group": "jatekos",
      "topicTag": "music",
      "style": "concrete",
      "prompt": "Külföldi zenekar vagy énekes",
      "hint": "Pl. klasszikus rockbanda, popsztár, rapper vagy elektronikus előadó",
      "person": false,
      "harder": true,
      "wikiHints": [
        "zenekar",
        "egyuttes",
        "enekes",
        "enekesno",
        "rapper",
        "zenesz",
        "rockegyuttes",
        "popegyuttes",
        "metalzenekar",
        "jazz",
        "hiphop",
        "elektronikus zene",
        "lemezlovas",
        "dalszerzo"
      ],
      "tiers": {
        "1": "Queen|The Beatles|Michael Jackson|Madonna|Metallica|Taylor Swift|Coldplay|Ed Sheeran",
        "2": "Rolling Stones|Pink Floyd|Nirvana|AC/DC|Linkin Park|Rammstein|Eminem|Rihanna|Beyoncé|Lady Gaga|Elvis Presley|Adele",
        "3": "U2|Depeche Mode|Red Hot Chili Peppers|Guns N’ Roses|Led Zeppelin|Deep Purple|Black Sabbath|Iron Maiden|Radiohead|Imagine Dragons|Maroon 5|Billie Eilish|Dua Lipa|Bruno Mars|Freddie Mercury",
        "4": "The Weeknd|Ariana Grande|Justin Bieber|Shakira|Bob Marley|David Bowie|Elton John|Whitney Houston|Celine Dion|Amy Winehouse|Green Day|Blink-182|Foo Fighters|Arctic Monkeys|Kurt Cobain",
        "5": "Oasis|Blur|Muse|Gorillaz|Daft Punk|The Cure|The Smiths|Joy Division|R.E.M.|Pearl Jam|System of a Down|Slipknot|Korn|Avenged Sevenfold",
        "6": "The Doors|Jimi Hendrix|Janis Joplin|Bob Dylan|Bruce Springsteen|Johnny Cash|Frank Sinatra|Stevie Wonder|Prince|Aretha Franklin|Lana Del Rey|Kendrick Lamar|Snoop Dogg|Kanye West|Florence + The Machine",
        "7": "Tool|Nine Inch Nails|Massive Attack|Portishead|Björk|Sigur Rós|Kraftwerk|Tame Impala|Arcade Fire|Vampire Weekend|The Strokes|Interpol|Pixies|Sonic Youth|King Crimson|Yes|Genesis|Rush|Fleetwood Mac|Talking Heads|The Velvet Underground|Ramones|The Clash|Sex Pistols|Bon Iver|Phoebe Bridgers|Mitski|Frank Ocean"
      },
      "aliases": {
        "beatles": "The Beatles",
        "the rolling stones": "Rolling Stones",
        "stones": "Rolling Stones",
        "rhcp": "Red Hot Chili Peppers",
        "gnr": "Guns N’ Roses",
        "guns n roses": "Guns N’ Roses",
        "soad": "System of a Down",
        "acdc": "AC/DC",
        "lp": "Linkin Park",
        "dm": "Depeche Mode",
        "rem": "R.E.M.",
        "mj": "Michael Jackson",
        "elvis": "Elvis Presley",
        "slim shady": "Eminem",
        "ye": "Kanye West",
        "freddie": "Freddie Mercury",
        "cobain": "Kurt Cobain",
        "florence and the machine": "Florence + The Machine",
        "nin": "Nine Inch Nails",
        "bjork": "Björk",
        "sigur ros": "Sigur Rós"
      }
    },
    {
      "id": "jat_fociklub",
      "group": "jatekos",
      "topicTag": "football",
      "style": "concrete",
      "prompt": "Ismert fociklub",
      "hint": "Pl. topligás óriásklub, magyar NB I-es vagy történelmi futballcsapat",
      "person": false,
      "harder": true,
      "wikiHints": [
        "labdarugocsapat",
        "futballklub",
        "sportegyesulet",
        "labdarugo-szakosztaly",
        "fc",
        "bajnokok ligaja",
        "nb i",
        "premier league",
        "la liga",
        "bundesliga",
        "serie a"
      ],
      "tiers": {
        "1": "Real Madrid|FC Barcelona|Manchester United|Liverpool|Bayern München|Ferencváros|Juventus",
        "2": "AC Milan|Inter|Chelsea|Arsenal|Manchester City|Paris Saint-Germain|PSG|Borussia Dortmund|Újpest|Budapest Honvéd",
        "3": "Atlético Madrid|Tottenham Hotspur|Napoli|AS Roma|Lazio|Ajax|PSV Eindhoven|Benfica|Porto|Celtic|Rangers|Fehérvár|Videoton|Debreceni VSC|MTK Budapest|Győri ETO",
        "4": "Sevilla|Valencia|Athletic Bilbao|Real Sociedad|Villarreal|Real Betis|Olympique Lyon|Olympique Marseille|AS Monaco|Lille|RB Leipzig|Bayer Leverkusen|Eintracht Frankfurt|Schalke 04|Hamburger SV|Werder Bremen|VfB Stuttgart|Puskás Akadémia|Paks|Diósgyőr",
        "5": "Fiorentina|Atalanta|Bologna|Torino|Aston Villa|Newcastle United|West Ham United|Everton|Leicester City|Leeds United|Nottingham Forest|Sporting CP|Feyenoord|Galatasaray|Fenerbahçe|Beşiktaş|Olympiakosz|Panathinaikosz|Vasas|Zalaegerszeg|Kisvárda",
        "6": "Dinamo Zagreb|Hajduk Split|Crvena zvezda|Partizan|Sparta Praha|Slavia Praha|Steaua București|FCSB|CFR Cluj|Legia Warszawa|Sahtar Doneck|Dinamo Kijev|Club Brugge|Anderlecht|Basel|Young Boys|Red Bull Salzburg|Rapid Wien|Austria Wien|Nyíregyháza|Kecskemét|Mezőkövesd",
        "7": "Brest|Lens|Rennes|Nice|Girona|Getafe|Celta Vigo|Osasuna|Rayo Vallecano|Deportivo La Coruña|Parma|Sampdoria|Genoa|Udinese|Cagliari|Wolverhampton|Brighton|Crystal Palace|Fulham|Brentford|Bournemouth|Borussia Mönchengladbach|1. FC Köln|SC Freiburg|Union Berlin|FC Sankt Pauli|Kaiserslautern|Honvéd|Szombathelyi Haladás|Tatabánya|Békéscsaba|Csepel|Siófok|Kaposvár|Pécsi MFC"
      },
      "aliases": {
        "barca": "FC Barcelona",
        "barcelona": "FC Barcelona",
        "real": "Real Madrid",
        "fradi": "Ferencváros",
        "ftc": "Ferencváros",
        "man utd": "Manchester United",
        "man city": "Manchester City",
        "bayern": "Bayern München",
        "juve": "Juventus",
        "milan": "AC Milan",
        "internazionale": "Inter",
        "atletico": "Atlético Madrid",
        "dortmund": "Borussia Dortmund",
        "bvb": "Borussia Dortmund",
        "dvsc": "Debreceni VSC",
        "loki": "Debreceni VSC",
        "vidi": "Videoton",
        "spurs": "Tottenham Hotspur",
        "psg": "Paris Saint-Germain"
      }
    },
    {
      "id": "kr_jat_nemzetkozi_uzletlanc",
      "group": "jatekos",
      "topicTag": "intl_retail_chain",
      "style": "concrete",
      "prompt": "Ruha- vagy divatüzletlánc",
      "hint": "Több országban jelen lévő ruházati, cipő- vagy divatüzletláncok (pl. H&M, Zara, Pepco, Reserved, Uniqlo).",
      "person": false,
      "wikiHints": [
        "uzletlanc",
        "ruhauzlet",
        "divatlanc",
        "fast fashion",
        "bevasarlokozpont"
      ],
      "enWikiHints": [
        "clothing retailer",
        "fashion chain",
        "fast fashion",
        "apparel store"
      ],
      "tiers": {
        "1": "H&M|Zara|Pepco|C&A|New Yorker|Bershka|Pull&Bear|Stradivarius|Reserved|Sinsay|Deichmann|CCC|Mango|Primark|KiK",
        "2": "Uniqlo|Next|Cropp|House|Mohito|Takko|Oysho|Springfield|Orsay|Promod|Tally Weijl|Gap|Old Navy|Benetton|Massimo Dutti",
        "3": "Humanic|Office Shoes|Foot Locker|JD Sports|Sports Direct|Decathlon|TK Maxx|Shein|Temu|Zalando|About You|HalfPrice|Esprit|s.Oliver|Tom Tailor",
        "4": "COS|Arket|Weekday|Monki|& Other Stories|Uterqüe|Lefties|Cortefiel|Women Secret|Calzedonia|Intimissimi|Tezenis|Victoria's Secret|Hunkemöller|Triumph",
        "5": "Abercrombie & Fitch|Hollister|American Eagle|Aerie|Aéropostale|Urban Outfitters|Anthropologie|Free People|Forever 21|Charlotte Russe|Banana Republic|J.Crew|Express|PacSun|Zumiez",
        "6": "Marks & Spencer|John Lewis|River Island|Topshop|Topman|New Look|ASOS|Boohoo|PrettyLittleThing|Missguided|Matalan|Peacocks|Dunnes Stores|Tu Clothing|George",
        "7": "Bimba y Lola|Desigual|Sandro|Maje|Claudie Pierlot|Ba&sh|Sezane|Zadig & Voltaire|Kiabi|La Halle|Celio|Jules|Cache Cache|Promod France|Etam"
      },
      "aliases": {
        "hm": "H&M",
        "h and m": "H&M",
        "ca": "C&A",
        "c and a": "C&A",
        "pull and bear": "Pull&Bear",
        "pull bear": "Pull&Bear",
        "ms": "Marks & Spencer",
        "marks and spencer": "Marks & Spencer",
        "victoria secret": "Victoria's Secret",
        "abercrombie": "Abercrombie & Fitch",
        "soliver": "s.Oliver",
        "tkmaxx": "TK Maxx",
        "kik": "KiK",
        "and other stories": "& Other Stories",
        "half price": "HalfPrice",
        "uterque": "Uterqüe",
        "aeropostale": "Aéropostale"
      }
    },
    {
      "id": "kr_jat_tojas_etel",
      "group": "jatekos",
      "topicTag": "egg_dish",
      "style": "creative",
      "prompt": "Tojásból készült étel",
      "hint": "Klasszikus reggelik, sütött, főtt, posírozott tojásételek és nemzetközi fogások (pl. rántotta, omlett, shakshuka).",
      "person": false,
      "wikiHints": [
        "tojas",
        "rantotta",
        "tukortojas",
        "omlett",
        "reggeli etel"
      ],
      "enWikiHints": [
        "egg dish",
        "omelette",
        "scrambled eggs",
        "poached egg"
      ],
      "tiers": {
        "1": "Rántotta|Tükörtojás|Főtt tojás|Lágytojás|Keménytojás|Omlett|Buggyantott tojás|Tojáskrém|Tojássaláta|Bundás kenyér|Töltött tojás|Tojásos nokedli|Tojásos lecsó|Kaszinótojás",
        "2": "Frittata|Shakshuka|Eggs Benedict|Tojásleves|Tojásfelfújt|Tojásmuffin|Krémes rántotta|Sajtos omlett|Sonkás omlett|Gombás omlett|Tojásropi|Főtt tojás majonézzel|Füstölt tojás|Tojásos rizs",
        "3": "Quiche Lorraine|Tortilla de patatas|Tamagoyaki|Omurice|Chawanmushi|Huevos rancheros|Croque madame|Eggs Florentine|Eggs Royale|Scotch egg|Deviled eggs|Tojásos szendvics|Tojáspörkölt|Tojásragu",
        "4": "Menemen|Çılbır|Stracciatella leves|Avgolemono|Egg drop soup|Century egg|Tea egg|Onsen tamago|Ajitsuke tamago|Oyakodon|Gyudon tojással|Katsu sando tojással|Banh mi tojással|Nasi goreng tojással",
        "5": "Zabaione|Sabayon|Meringue|Habcsók|Madártej|Crème brûlée|Tojáslikőr|Lemon curd|Hollandi mártás|Bearnaise mártás|Mayonnaise|Aioli|Pavlova|Soufflé",
        "6": "Brik|Ojja|Egg curry|Masala omelette|Egg bhurji|Anda paratha|Balut|Salted duck egg|Pidan|Fuyong dan|Steamed egg custard|Jidanbing|Gyeran-jjim|Gyeran-mari",
        "7": "Shirred eggs|Eggs cocotte|Oeufs en meurette|Oeufs à la neige|Clafoutis|Galette complète|Migas|Chilaquiles|Machacado con huevo|Egg hoppers|Kottu tojással|Ramen egg|Ajitama|Tamago kake gohan"
      },
      "aliases": {
        "rantotta": "Rántotta",
        "tukortojas": "Tükörtojás",
        "fott tojas": "Főtt tojás",
        "lagytojas": "Lágytojás",
        "kemenytojas": "Keménytojás",
        "buggyantott tojas": "Buggyantott tojás",
        "tojaskrem": "Tojáskrém",
        "tojassalata": "Tojássaláta",
        "bundas kenyer": "Bundás kenyér",
        "toltott tojas": "Töltött tojás",
        "kaszinotojas": "Kaszinótojás",
        "tojasos nokedli": "Tojásos nokedli",
        "tojasos lecso": "Tojásos lecsó",
        "creme brulee": "Crème brûlée",
        "cilbir": "Çılbır",
        "souffle": "Soufflé",
        "madartej": "Madártej",
        "habcsok": "Habcsók"
      }
    },
    {
      "id": "kr_jat_zold_termeny",
      "group": "jatekos",
      "topicTag": "green_produce",
      "style": "creative",
      "prompt": "Zöld gyümölcs vagy zöldség",
      "hint": "Minden olyan gyümölcs vagy zöldség, amelynek héja vagy húsa jellemzően zöld (pl. uborka, avokádó, brokkoli, kivi).",
      "person": false,
      "wikiHints": [
        "zoldseg",
        "gyumolcs",
        "zold",
        "leveleszoldseg",
        "salata"
      ],
      "enWikiHints": [
        "green vegetable",
        "green fruit",
        "leafy green",
        "produce"
      ],
      "tiers": {
        "1": "Uborka|Brokkoli|Spenót|Avokádó|Kivi|Zöldalma|Zöldborsó|Zöldbab|Cukkini|Zöldpaprika|Saláta|Fejes saláta|Jégsaláta|Lime|Zöldszőlő",
        "2": "Kelkáposzta|Fejes káposzta|Kelbimbó|Spárga|Póréhagyma|Újhagyma|Zeller|Petrezselyem|Rukkola|Sóska|Mángold|Articsóka|Zöld körte|Egres|Zöld paradicsom",
        "3": "Fodros kel|Pak choi|Kínai kel|Bazsalikom|Koriander|Menta|Kapor|Snidling|Tárkony|Zsálya|Rozmaring|Kakukkfű|Zöld chili|Jalapeño|Serrano paprika",
        "4": "Okra|Édeskömény|Endívia|Fehér répa zöldje|Zöld olívabogyó|Kapribogyó|Mézharmat dinnye|Zöld füge|Zöld mangó|Csillaggyümölcs|Feijoa|Chayote|Poblano paprika|Padron paprika|Edamame",
        "5": "Brokkolini|Romanesco|Mizuna|Tatszoi|Vízitorma|Gyermekláncfű levél|Pitypanglevél|Bambuszrügy|Tengeri spárga|Sziksófű|Nopál kaktusz|Zöld banán|Főzőbanán|Pandan|Guava zöld",
        "6": "Celtuce|Gai lan|Choy sum|Komatsuna|Shiso|Perilla|Amarántlevél|Malabár spenót|Moringa|Fodros endívia|Escarole|Lambs lettuce|Madársaláta|Kardamom hüvely|Kaffirlime",
        "7": "Bitter melon|Keserűtök|Luffa|Tindora|Chikoo zöld|Ambarella|Bael|Soursop|Szúrszop|Jackfruit zöld|Kenyérgyümölcs|Fehér ribizli zöldes|Pisztácia gyümölcs|Zöld mandula|Wasabi gyökér"
      },
      "aliases": {
        "uborka": "Uborka",
        "brokkoli": "Brokkoli",
        "spenot": "Spenót",
        "avokado": "Avokádó",
        "zoldalma": "Zöldalma",
        "zoldborso": "Zöldborsó",
        "zoldbab": "Zöldbab",
        "zoldpaprika": "Zöldpaprika",
        "zoldszolo": "Zöldszőlő",
        "fejes salata": "Fejes saláta",
        "jegsalata": "Jégsaláta",
        "kelkaposzta": "Kelkáposzta",
        "kelbimbo": "Kelbimbó",
        "sparga": "Spárga",
        "porehagyma": "Póréhagyma",
        "ujhagyma": "Újhagyma",
        "jalapeno": "Jalapeño",
        "zold olajbogyo": "Zöld olívabogyó",
        "zold olivabogyo": "Zöld olívabogyó",
        "bok choy": "Pak choi",
        "rucola": "Rukkola",
        "arugula": "Rukkola"
      }
    },
    {
      "id": "kr_jat_sport_rugas",
      "group": "jatekos",
      "topicTag": "kicking_sport",
      "style": "creative",
      "prompt": "Sport, ahol szabad rúgni",
      "hint": "Labdasportok vagy küzdősportok, amelyekben megengedett a labda vagy az ellenfél rúgása (pl. foci, kick-box, rögbi).",
      "person": false,
      "wikiHints": [
        "sportag",
        "rugas",
        "labdarugas",
        "kuzdosport",
        "harcműveszet"
      ],
      "enWikiHints": [
        "kicking sport",
        "martial arts",
        "football",
        "kickboxing"
      ],
      "tiers": {
        "1": "Labdarúgás|Foci|Futsal|Kick-box|Taekwondo|Karate|Muay Thai|MMA|Rögbi|Amerikai foci|Strandröplabda|Strandfoci|Lábtengó|Muaythai|K-1",
        "2": "Kempo|Kung-fu|Savate|Capoeira|Ausztrál foci|Gaelic football|Teremfoci|Minifoci|Hétfős rögbi|Tizenötös rögbi|Rögbiliga|Gyeplabda|Krav maga|Sambo|Kudo",
        "3": "Sepak takraw|Footvolley|Teqball|Sanda|Sanshou|Shotokan karate|Kyokushin karate|Wushu|Jeet Kune Do|Tang Soo Do|Hapkido|Shuai Jiao|Pencak silat|Lethwei|Savat",
        "4": "Kajukenbo|Kenpo|Nippon kempo|Vovinam|Bokator|Kun Khmer|Pradal serey|Arnis|Sikaran|Yaw-Yan|Choi Kwang-Do|Hwa Rang Do|Moo Duk Kwan|Shito-ryu|Goju-ryu",
        "5": "Footgolf|Bossaball|Jorkyball|Socca|Walking football|Blind football|Amputee football|Arena football|Indoor football|Flag football|Touch rugby|Tag rugby|Oztag|Canadian football|International rules football",
        "6": "Cuju|Kemari|Jianzi|Shuttlecock|Chinlon|Sipa|Chinlone|Buzkashi|Calcio storico|La Soule|Ba game|Shrovetide football|Hurling|Camogie|Korfball",
        "7": "Bando|Thaing|Naboot|Taekkyon|Subak|Bataireacht|Dambe|Glima|Engolo|Batuque|Moraingy|Pankration|Siu lim tao|Taolu|Bartitsu"
      },
      "aliases": {
        "football": "Labdarúgás",
        "labdarugas": "Labdarúgás",
        "soccer": "Labdarúgás",
        "kickbox": "Kick-box",
        "thai box": "Muay Thai",
        "thaibox": "Muay Thai",
        "rogbi": "Rögbi",
        "rugby": "Rögbi",
        "amerikai futball": "Amerikai foci",
        "labtengo": "Lábtengó",
        "kung fu": "Kung-fu",
        "aussie rules": "Ausztrál foci",
        "ausztral foci": "Ausztrál foci",
        "kyokushin": "Kyokushin karate",
        "shotokan": "Shotokan karate",
        "teq ball": "Teqball"
      }
    },
    {
      "id": "kr_jat_japan_marka",
      "group": "jatekos",
      "topicTag": "japanese_brand",
      "style": "creative",
      "prompt": "Japán márka",
      "hint": "Világszerte ismert japán autó-, tech-, divat-, étel- vagy egyéb márkák (pl. Sony, Toyota, Nintendo, Uniqlo, Yamaha).",
      "person": false,
      "wikiHints": [
        "japan marka",
        "japan ceg",
        "elektronika",
        "automarka",
        "tech marka"
      ],
      "enWikiHints": [
        "japanese brand",
        "japan company",
        "japanese manufacturer",
        "tokyo"
      ],
      "tiers": {
        "1": "Toyota|Honda|Sony|Nintendo|Nissan|Suzuki|Mazda|Yamaha|Subaru|Canon|Nikon|Panasonic|Uniqlo|Asics|Mitsubishi",
        "2": "Lexus|Casio|Seiko|Citizen|Sharp|Toshiba|Hitachi|Fujifilm|Fujitsu|PlayStation|Sega|Bandai|Kikkoman|Sapporo|Asahi",
        "3": "Kawasaki|Isuzu|Daihatsu|Infiniti|Acura|Bridgestone|Yokohama|Toyo Tires|Denso|Aisin|Makita|Hitachi Power Tools|Epson|Brother|Ricoh",
        "4": "Shiseido|SK-II|Muji|Onitsuka Tiger|Mizuno|Yakult|Kirin|Suntory|Nissin|Pocky|Glico|Meiji|Morinaga|Kewpie|Calbee",
        "5": "Audio-Technica|Roland|Korg|Ibanez|Pearl|Tamron|Sigma|Olympus|OM System|Pioneer|Kenwood|JVC|Denon|Marantz|Tascam",
        "6": "Bape|A Bathing Ape|Comme des Garçons|Yohji Yamamoto|Issey Miyake|Kenzo|Sacai|Neighborhood|Visvim|Undercover|Kapital|Evisu|Beams|Snow Peak|Porter-Yoshida",
        "7": "Toto|Zojirushi|Tiger Corporation|Hario|Kinto|Pilot|Pentel|Zebra|Uni-ball|Sakura|Tombow|Sanrio|Bandai Namco|Studio Ghibli|Toei"
      },
      "aliases": {
        "playstation": "PlayStation",
        "ps": "PlayStation",
        "bape": "A Bathing Ape",
        "comme des garcons": "Comme des Garçons",
        "toyo": "Toyo Tires",
        "audio technica": "Audio-Technica",
        "uniball": "Uni-ball",
        "skii": "SK-II",
        "sk2": "SK-II",
        "tiger": "Tiger Corporation"
      }
    },
    {
      "id": "kr_jat_szosz_martas",
      "group": "jatekos",
      "topicTag": "sauce_dip",
      "style": "concrete",
      "prompt": "Szósz, öntet vagy mártogatós",
      "hint": "Szószok, szószos ételekhez vagy nassokhoz való mártogatók, salátaöntetek (pl. bolognai, pesto, ketchup, tzatziki).",
      "person": false,
      "wikiHints": [
        "szosz",
        "martas",
        "tesztaszosz",
        "martogatos",
        "ontet"
      ],
      "enWikiHints": [
        "sauce",
        "pasta sauce",
        "dip",
        "dressing",
        "condiment"
      ],
      "tiers": {
        "1": "Ketchup|Majonéz|Mustár|Bolognai szósz|Pesto|Fokhagymás öntet|Tzatziki|Guacamole|Hummusz|BBQ szósz|Tartármártás|Paradicsomszósz|Tejszínes szósz|Csípős szósz|Szójaszósz",
        "2": "Arrabbiata|Marinara|Carbonara szósz|Sajtszósz|Cheddar szósz|Gombamártás|Besamelmártás|Kapormártás|Tormamártás|Mézes-mustáros öntet|Cézár öntet|Ezerezer sziget öntet|Ranch öntet|Salsa|Teriyaki szósz",
        "3": "Édes-savanyú szósz|Chiliszósz|Sriracha|Tabasco|Worcestershire szósz|Piri-piri|Ajvár|Zakuszka|Padlizsánkrém|Baba ganoush|Fokhagymás tejföl|Kék sajt öntet|Balzsamecet-krém|Vinaigrette|Olasz öntet",
        "4": "Aglio e olio|Puttanesca|Amatriciana|Ragu|Alfredo szósz|Vodka szósz|Genovai pesto|Piros pesto|Pesto rosso|Borsmártás|Zöldborsmártás|Vadasmártás|Meggyes mártás|Almaszósz|Krémes tormamártás",
        "5": "Hollandi mártás|Bearnaise mártás|Demi-glace|Velouté|Espagnole|Mornay-mártás|Remulád|Aioli|Gremolata|Chimichurri|Pebre|Mojo|Romesco|Muhammara|Labneh",
        "6": "Hoisin szósz|Osztrigaszósz|Halszósz|Mogyorószósz|Satay szósz|Gochujang|Miso szósz|Ponzu|Tonkatsu szósz|Katsu curry szósz|Tikka masala szósz|Raita|Tamarind szósz|Chutney|Harissa",
        "7": "Mole|Mole poblano|Nuoc cham|Sambal|Tahini öntet|Skordalia|Taramasalata|Bagna cauda|Salsa verde|Caponata|Bolognese bianco|Cacio e pepe szósz|Norma szósz|Nduja szósz|Yuzu kosho"
      },
      "aliases": {
        "majonez": "Majonéz",
        "mustar": "Mustár",
        "bolognai": "Bolognai szósz",
        "carbonara": "Carbonara szósz",
        "fokhagymas ontet": "Fokhagymás öntet",
        "tartarmartas": "Tartármártás",
        "tartar": "Tartármártás",
        "barbecue": "BBQ szósz",
        "paradicsomszosz": "Paradicsomszósz",
        "sojaszosz": "Szójaszósz",
        "besamel": "Besamelmártás",
        "cezar ontet": "Cézár öntet",
        "edes savanyu": "Édes-savanyú szósz",
        "ajvar": "Ajvár",
        "padlizsankrem": "Padlizsánkrém",
        "hollandi": "Hollandi mártás",
        "bearnaise": "Bearnaise mártás",
        "hummus": "Hummusz",
        "worcester": "Worcestershire szósz"
      }
    },
    {
      "id": "kr_jat_csipos_etel",
      "group": "jatekos",
      "topicTag": "spicy_food",
      "style": "creative",
      "prompt": "Csípős étel",
      "hint": "Magyar és nemzetközi csípős fogások, curryk, paprikás vagy chilis ételek (pl. halászlé, chilis bab, kimcsi, buffalo csirkeszárny).",
      "person": false,
      "wikiHints": [
        "csipos etel",
        "fuszeres etel",
        "chili",
        "paprika",
        "curry"
      ],
      "enWikiHints": [
        "spicy food",
        "chili dish",
        "curry",
        "hot peppers"
      ],
      "tiers": {
        "1": "Halászlé|Chilis bab|Chili con carne|Erős Pista|Csípős csirkeszárny|Buffalo csirkeszárny|Csípős pizza|Pizza Diavola|Penne all'arrabbiata|Kimcsi|Wasabi|Curry|Vindaloo|Csípős ramen|Csípős leves",
        "2": "Tom Yum leves|Pad Thai csípős|Szecsuáni csirke|Kung Pao csirke|Mapo tofu|Tteokbokki|Bibimbap|Buldak ramen|Jambalaya|Gumbo|Nachos jalapeñóval|Jalapeño poppers|Fajitas|Enchilada|Taco csípős szósszal",
        "3": "Paprikás csirke|Csirkepaprikás|Pörkölt erősen|Bográcsgulyás|Pacalpörkölt|Kolbászos lecsó|Harcsapaprikás|Töltött csípős paprika|Piri-piri csirke|Jerk chicken|Nashville hot chicken|Tikka masala|Jalfrezi|Madras curry|Rogan josh",
        "4": "Phaal curry|Laksa|Rendang|Nasi lemak|Sambal goreng|Banh bo hue|Bun bo hue|Pho csípősen|Som tam|Larb|Green curry|Red curry|Massaman curry|Panang curry|Dan dan tészta",
        "5": "Shakshuka csípős|Harissás csirke|Merguez|Doro wat|Berbere ragu|Ceviche csípős|Aguachile|Chilaquiles rojos|Mole rojo|Pozole rojo|Birria taco|Salsa macha|Szechuan hot pot|Chongqing hot pot|La zi ji",
        "6": "Cajun garnéla|Crawfish boil|Blackened fish|Deviled eggs csípős|Arrabbiata csirke|Calabrian chili pasta|Nduja pizza|Puttanesca csípős|Peri-peri garnéla|Biltong csípős|Boerewors|Chakalaka|Pepper soup|Jollof rice|Suya",
        "7": "Demae ramen|Tantanmen|Katsu curry csípős|Yakisoba csípős|Okonomiyaki wasabival|Karage csípős|Gochujang csirke|Kimchi jjigae|Sundubu jjigae|Yukgaejang|Dakgalbi|Samgyetang csípős|Ema datshi|Sikaru|Chilli crab"
      },
      "aliases": {
        "halaszle": "Halászlé",
        "csilis bab": "Chilis bab",
        "eros pista": "Erős Pista",
        "buffalo wings": "Buffalo csirkeszárny",
        "arrabbiata": "Penne all'arrabbiata",
        "kimchi": "Kimcsi",
        "tom yum": "Tom Yum leves",
        "kung pao": "Kung Pao csirke",
        "jalapeno poppers": "Jalapeño poppers",
        "paprikas csirke": "Paprikás csirke",
        "bogracsgulyas": "Bográcsgulyás",
        "pacalporkolt": "Pacalpörkölt",
        "piri piri": "Piri-piri csirke",
        "chili crab": "Chilli crab",
        "szecsuani csirke": "Szecsuáni csirke",
        "dan dan teszta": "Dan dan tészta",
        "csipos pizza": "Csípős pizza",
        "diavola": "Pizza Diavola"
      }
    },
    {
      "id": "kr_jat_jatekmarka",
      "group": "jatekos",
      "topicTag": "toy_brand",
      "style": "concrete",
      "prompt": "Játékmárka vagy gyerekjáték",
      "hint": "Ismert építőjátékok, babák, kisautók, akciófigurák és gyerekjáték-márkák (pl. LEGO, Barbie, Hot Wheels, Playmobil).",
      "person": false,
      "wikiHints": [
        "jatekmarka",
        "gyerekjatek",
        "lego",
        "barbie",
        "jatekgyarto"
      ],
      "enWikiHints": [
        "toy brand",
        "toy company",
        "lego",
        "mattel",
        "hasbro"
      ],
      "tiers": {
        "1": "LEGO|Barbie|Hot Wheels|Playmobil|Nerf|Fisher-Price|Matchbox|Mattel|Hasbro|Monopoly|UNO|Rubik|Play-Doh|My Little Pony|Transformers",
        "2": "Duplo|Technic|Ninjago|Bionicle|Star Wars LEGO|Sylvanian Families|Schleich|BRIO|Ravensburger|Clementoni|Mega Bloks|Cobi|Slime|Furby|Tamagotchi",
        "3": "LOL Surprise|Bratz|Monster High|Rainbow High|Polly Pocket|Baby Born|Barbie Dreamhouse|G.I. Joe|Action Man|Beyblade|Bakugan|Pokémon kártya|Funko Pop|Squishmallows|Beanie Babies",
        "4": "Thomas a gőzmozdony|Mancs Őrjárat|Peppa malac|Bogyó és Babóca|Carrera|Scalextric|Märklin|Revell|Tamiya|Airfix|Hape|Djeco|Janod|Melissa & Doug|VTech",
        "5": "K'Nex|Meccano|Erector|Magna-Tiles|Connetix|Gravitrax|Kapla|Geomag|Siku|Bruder|Majorette|Tomica|Greenlight|Johnny Lightning|Micro Machines",
        "6": "Cabbage Patch Kids|American Girl|Raggedy Ann|Care Bears|Trolls|Littlest Pet Shop|Shopkins|Hatchimals|Fingerlings|Fidget Spinner|Pop It|Kinetic Sand|Orbeez|AquaBeads|Hama gyöngy",
        "7": "Bop It|Simon|Etch A Sketch|Slinky|Frisbee|Hula hoop|Lite-Brite|View-Master|Easy-Bake Oven|Speak & Spell|Lincoln Logs|Tinkertoy|Mr. Potato Head|Weeble|Kindi Kids"
      },
      "aliases": {
        "playdoh": "Play-Doh",
        "fisher price": "Fisher-Price",
        "hotwheels": "Hot Wheels",
        "rubik kocka": "Rubik",
        "funko": "Funko Pop",
        "lego technic": "Technic",
        "lego duplo": "Duplo",
        "lol": "LOL Surprise",
        "g i joe": "G.I. Joe",
        "gi joe": "G.I. Joe",
        "paw patrol": "Mancs Őrjárat",
        "mancs orjarat": "Mancs Őrjárat",
        "bogyo es baboca": "Bogyó és Babóca",
        "melissa and doug": "Melissa & Doug",
        "knex": "K'Nex",
        "marklin": "Märklin",
        "pokemon kartya": "Pokémon kártya",
        "squishmallow": "Squishmallows"
      }
    },
    {
      "id": "kr_jat_chips_snack_marka",
      "group": "jatekos",
      "topicTag": "chips_snack_brand",
      "style": "concrete",
      "prompt": "Chips- vagy nasimárka",
      "hint": "Világhírű és itthon is ismert chips-, nachos-, perec- és ropogtatnivaló-márkák (pl. Lay's, Pringles, Chio, Doritos, Pom-Bär).",
      "person": false,
      "wikiHints": [
        "chips marka",
        "sos nasi",
        "ropogtatnivalo",
        "snack",
        "burgonyachips"
      ],
      "enWikiHints": [
        "chips brand",
        "crisps brand",
        "salty snacks",
        "potato chips"
      ],
      "tiers": {
        "1": "Lay's|Pringles|Chio|Doritos|Cheetos|Pom-Bär|TUC|Ruffles|Takis|Lorenz|Crunchips|Nógrádi|Monster Munch|Tostitos|Fritos",
        "2": "Kettle|Walkers|Tyrrells|Popchips|SunChips|Goldfish|Cheez-It|Ritz|Combo|Bugles|Funyuns|Smartfood|Terra|Snyder's|Sticksi",
        "3": "El Sabor|Santa Maria|Mogyi|Salinis|Saltletts|Nic Nac's|Kambly|Maretti|Kubeti|Bruschette|Bake Rolls|7Days Bake Rolls|Ropi|Házias Ízek|Salty",
        "4": "Bret's|Estrella|Taffel|OLW|Kims|Zweifel|Funny-Frisch|Ültje|Kelly's|Soletti|Intersnack|Chio Taccos|Chio Intense|Nuts|Chio Mikrós Popcorn",
        "5": "Stacy's|Pita Chips|Cape Cod|Utz|Wise|Herr's|Zapp's|Boulder Canyon|Late July|Siete|Hippeas|Bamba|Bisli|Hula Hoops|McCoy's",
        "6": "Sensations|Wotsits|Quavers|Skips|Nik Naks|Twiglets|Jacob's|Rye Crisps|Finn Crisp|Wasa|Ryvita|Krakus|Lajkonik|Wiejskie Ziemniaczki|Top Chips",
        "7": "Calbee|Koikeya|Tohato|Kameda|Haitai|Nongshim|Orion|Oishi|Jack 'n Jill|Balaji|Haldiram's|Kurkure|Bingo|Bikano|Taki"
      },
      "aliases": {
        "lays": "Lay's",
        "pombar": "Pom-Bär",
        "pom bar": "Pom-Bär",
        "nogradi": "Nógrádi",
        "nogradi ropi": "Nógrádi",
        "cheez it": "Cheez-It",
        "nic nacs": "Nic Nac's",
        "funny frisch": "Funny-Frisch",
        "bake rolls": "Bake Rolls",
        "kellys": "Kelly's",
        "mccoys": "McCoy's",
        "ultje": "Ültje",
        "zapps": "Zapp's",
        "herrs": "Herr's",
        "brets": "Bret's",
        "stacys": "Stacy's"
      }
    },
    {
      "id": "kr2_jat_mobiljatek",
      "group": "jatekos",
      "topicTag": "vide_j_t_k",
      "style": "concrete",
      "prompt": "Ismert mobiljáték",
      "hint": "Angry Birds, Clash of Clans, Subway Surfers és társaik",
      "person": false,
      "wikiHints": [
        "mobiljáték",
        "okostelefon",
        "játék",
        "app"
      ],
      "enWikiHints": [
        "mobile game",
        "ios game",
        "android game"
      ],
      "tiers": {
        "1": "Angry Birds|Subway Surfers|Candy Crush Saga|Clash of Clans|Clash Royale|Brawl Stars|Pokémon GO|Roblox|Minecraft|Among Us",
        "2": "Temple Run|Fruit Ninja|Flappy Bird|Cut the Rope|Plants vs. Zombies|Jetpack Joyride|Doodle Jump|Hill Climb Racing|8 Ball Pool|Hay Day",
        "3": "Monument Valley|Genshin Impact|PUBG Mobile|Call of Duty Mobile|Free Fire|Honor of Kings|Mobile Legends|Homescapes|Gardenscapes|Royal Match",
        "4": "Coin Master|Monopoly GO|Archero|Soul Knight|Vampire Survivors|Slay the Spire|Balatro|Balloons TD|Plague Inc.|Geometry Dash|Shadow Fight",
        "5": "AFK Arena|Raid: Shadow Legends|Summoners War|Fate/Grand Order|Arknights|Blue Archive|Honkai: Star Rail|Zenless Zone Zero|Marvel Snap|Hearthstone",
        "6": "Badland|Alto’s Adventure|Limbo|Inside|Downwell|Mini Metro|Stardew Valley|Terraria|Dead Cells|Gris|Oxenfree",
        "7": "Crossy Road|Smash Hit|Two Dots|Threes|2048|Wordle|Flow Free|Brain Out|Stack|Helix Jump|Paper.io"
      },
      "aliases": {
        "candy crush": "Candy Crush Saga",
        "pokemon go": "Pokémon GO",
        "clash": "Clash of Clans",
        "pvz": "Plants vs. Zombies",
        "plague inc": "Plague Inc.",
        "honkai": "Honkai: Star Rail"
      }
    },
    {
      "id": "kr2_jat_scifi_film",
      "group": "jatekos",
      "topicTag": "film",
      "style": "concrete",
      "prompt": "Sci-fi film",
      "hint": "Mátrix, Csillagok között, Dűne, Blade Runner és társaik",
      "person": false,
      "wikiHints": [
        "sci-fi film",
        "tudományos-fantasztikus",
        "mozi",
        "film"
      ],
      "enWikiHints": [
        "science fiction film",
        "sci-fi movie"
      ],
      "tiers": {
        "1": "Mátrix|Csillagok között|Dűne|Eredet|Avatar|Star Wars|Terminátor 2|Vissza a jövőbe|Alien|E.T.",
        "2": "Szárnyas fejvadász|2001: Űrodüsszeia|A bolygók neve|Mentőexpedíció|Érkezés|Gravitáció|Ex Machina|District 9|Szellem a kagylóban|Az ötödik elem",
        "3": "Különvélemény|Truman Show|Hold|A dolog|A bolygó neve: Halál|Ragadozó|Robotzsaru|Total Recall|12 majom|A gép",
        "4": "Blade Runner 2049|Dűne: Második rész|Minden, mindenhol, mindenkor|Tenet|Looper|Forráskód|A holnap határa|Hógép|Oblivion|Elysium",
        "5": "Gattaca|A nő|Egy makulátlan elme örök ragyogása|Donnie Darko|Coherence|Primer|Holdkór|Solaris|Sztalker|Metropolis",
        "6": "Brazil|A majmok bolygója|Dark City|eXistenZ|Cube|A szakadék|Kapcsolat|Akira|Paprika|A fészek",
        "7": "Alphaville|THX 1138|Soylent Green|Zardoz|Néma futás|Logan futása|A gömb|Pandorum|Moonfall|Aniara"
      },
      "aliases": {
        "matrix": "Mátrix",
        "interstellar": "Csillagok között",
        "dune": "Dűne",
        "inception": "Eredet",
        "blade runner": "Szárnyas fejvadász",
        "arrival": "Érkezés",
        "the martian": "Mentőexpedíció",
        "gravity": "Gravitáció",
        "terminator 2": "Terminátor 2"
      }
    },
    {
      "id": "kr2_jat_vigjatek_film",
      "group": "jatekos",
      "topicTag": "film",
      "style": "concrete",
      "prompt": "Vígjáték film",
      "hint": "Másnaposok, Reszkessetek, betörők!, Borat és társaik",
      "person": false,
      "wikiHints": [
        "vígjáték",
        "komédia",
        "film",
        "mozi"
      ],
      "enWikiHints": [
        "comedy film",
        "comedy movie"
      ],
      "tiers": {
        "1": "Másnaposok|Reszkessetek, betörők!|Borat|Dumb és Dumber|A Maszk|Trópusi vihar|Csupasz pisztoly|Rendőrakadémia|Ace Ventura|Üvegtigris",
        "2": "Amerikai pite|Szellemirtók|A nagy Lebowski|A diktátor|Csajok bosszúja|Űrgolyhók|A bárányok hallgatnak helyett|Gyalog galopp|Brian élete|Superbad",
        "3": "Kalandférgek|Péntek|Tök alsó|A minden6ó|Feketék fehéren|Apádra ütök|Koszorúslányok|Hivatali patkányok|A híres Ron Burgundy|Zoolander",
        "4": "Step Brothers|21 Jump Street|22 Jump Street|A kém|Halálos iramban helyett|Vaskabátok|Haláli hullák hajnala|Scott Pilgrim|Grand Budapest Hotel|Holdfény királyság",
        "5": "A jó, a rossz és a csúf helyett|Bambán állva|Csak egy csók|Kutyám, Jerry Lee|Bíborban|Tudom, mit tettél tavaly nyáron helyett|A kábelbarát|Öregfiúk|Mindenki tudja|A nagy dobás",
        "6": "Palm Springs|Game Night|Blockers|Booksmart|Good Boys|No Hard Feelings|Free Guy|Barbie|Meggyőződés|A pankrátor helyett",
        "7": "Black Dynamite|MacGruber|Popstar|Hot Rod|Walk Hard|Airplane!|Top Secret!|Blazing Saddles|Young Frankenstein|Clue"
      },
      "aliases": {
        "home alone": "Reszkessetek, betörők!",
        "the hangover": "Másnaposok",
        "ghostbusters": "Szellemirtók",
        "the mask": "A Maszk",
        "monty python": "Gyalog galopp",
        "shaun of the dead": "Haláli hullák hajnala",
        "hot fuzz": "Vaskabátok"
      }
    },
    {
      "id": "kr2_jat_sitcom",
      "group": "jatekos",
      "topicTag": "sorozat",
      "style": "concrete",
      "prompt": "Sitcom vagy vígjátéksorozat",
      "hint": "Jóbarátok, Agymenők, Így jártam anyátokkal és társaik",
      "person": false,
      "wikiHints": [
        "sitcom",
        "vígjátéksorozat",
        "tévésorozat",
        "komédia"
      ],
      "enWikiHints": [
        "sitcom",
        "television comedy"
      ],
      "tiers": {
        "1": "Jóbarátok|Agymenők|Így jártam anyátokkal|A hivatal|Két pasi – meg egy kicsi|Modern család|Dokik|Brooklyn 99|A Simpson család|South Park",
        "2": "Seinfeld|Már megint Malcolm|A dadus|Rém rendes család|Egy rém rendes család|Azok a 70-es évek show|Community|Városfejlesztési osztály|Ted Lasso|Rick és Morty",
        "3": "Az ítélet: család|Szilícium-völgy|Veep|Fleabag|Derry Girls|Schitt’s Creek|A jó hely|Új csaj|Bír-lak|Kaliforniába jöttem",
        "4": "Fawlty Towers|Blackadder|Fekete könyvek|A brit hivatal|Az informatikusok|Peep Show|Extras|Curb Your Enthusiasm|It’s Always Sunny|Atlanta",
        "5": "Barry|What We Do in the Shadows|Abbott Elementary|Ghosts|A mi kis falunk|Bezzegszülők|Szeretünk, Raymond|Férjek gyöngye|Frasier|Cheers",
        "6": "M*A*S*H|Roseanne|Golden Girls|Will és Grace|Született feleségek helyett|Glee|30 Rock|Flight of the Conchords|Louie|Master of None",
        "7": "Spaced|Green Wing|The Inbetweeners|Deregulation|Gavin & Stacey|Thick of It|Garth Marenghi|Father Ted|Red Dwarf|Black Books"
      },
      "aliases": {
        "friends": "Jóbarátok",
        "himym": "Így jártam anyátokkal",
        "the office": "A hivatal",
        "big bang theory": "Agymenők",
        "b99": "Brooklyn 99",
        "parks and rec": "Városfejlesztési osztály",
        "modern family": "Modern család"
      }
    },
    {
      "id": "kr2_jat_valosagshow",
      "group": "jatekos",
      "topicTag": "t_v_",
      "style": "concrete",
      "prompt": "Valóságshow vagy tehetségkutató",
      "hint": "ValóVilág, X-Faktor, Survivor, Sztárban Sztár és társaik",
      "person": false,
      "wikiHints": [
        "valóságshow",
        "tehetségkutató",
        "tévéműsor",
        "reality"
      ],
      "enWikiHints": [
        "reality television",
        "talent show"
      ],
      "tiers": {
        "1": "ValóVilág|X-Faktor|Megasztár|Survivor|Sztárban Sztár|A Nagy Ő|Csillag Születik|Dancing with the Stars|Konyhafőnök|Exatlon",
        "2": "The Voice|Britain’s Got Talent|America’s Got Talent|American Idol|Big Brother|Love Island|Házasság első látásra|Nyerő Páros|Ázsia Expressz|Farm VIP",
        "3": "A Dal|Cápák között|Séfek séfe|Éjjel-Nappal Budapest|Szerelem a láthatáron|Too Hot to Handle|The Circle|Queer Eye|RuPaul’s Drag Race|MasterChef",
        "4": "Hell’s Kitchen|Top Chef|Bake Off|The Apprentice|Project Runway|Next Top Model|Keeping Up with the Kardashians|Jersey Shore|Geordie Shore|Real Housewives",
        "5": "The Bachelor|The Bachelorette|Bachelor in Paradise|90 Day Fiancé|Married at First Sight|Temptation Island|Are You the One|The Challenge|Fear Factor|Wipeout",
        "6": "The Amazing Race|Alone|Naked and Afraid|Dual Survival|Deadliest Catch|Pawn Stars|Storage Wars|Ink Master|Pimp My Ride|Catfish",
        "7": "Physical: 100|The Devil’s Plan|Single’s Inferno|Terrace House|Produce 101|I-LAND|Masked Singer|Eurovíziós válogató|Brazzers helyett|Selling Sunset"
      },
      "aliases": {
        "vv": "ValóVilág",
        "x faktor": "X-Faktor",
        "sztarban sztar": "Sztárban Sztár",
        "konyhafonok": "Konyhafőnök",
        "azsia expressz": "Ázsia Expressz",
        "capa": "Cápák között",
        "nyero paros": "Nyerő Páros"
      }
    },
    {
      "id": "kr2_jat_zenekozpont_app",
      "group": "jatekos",
      "topicTag": "technol_gia",
      "style": "concrete",
      "prompt": "Zenei vagy filmes alkalmazás",
      "hint": "Spotify, Netflix, YouTube, Disney+ és társaik",
      "person": false,
      "wikiHints": [
        "alkalmazás",
        "streaming",
        "zene",
        "film"
      ],
      "enWikiHints": [
        "streaming service",
        "mobile app"
      ],
      "tiers": {
        "1": "YouTube|Spotify|Netflix|Disney+|HBO Max|Max|Apple Music|Twitch|SoundCloud|TikTok",
        "2": "Amazon Prime Video|Hulu|Apple TV+|Deezer|Tidal|Shazam|Vimeo|Crunchyroll|SkyShowtime|RTL+",
        "3": "TV2 Play|Videa|Indavideó|Letterboxd|IMDb|Rotten Tomatoes|Goodreads|Bandcamp|Audible|Pocket Casts",
        "4": "Paramount+|Peacock|MUBI|Criterion Channel|Kanopy|Plex|Kodi|VLC|Jellyfin|Stremio",
        "5": "Qobuz|Pandora|Last.fm|Genius|Ultimate Guitar|Musixmatch|Mixer|Kick|Rumble|Dailymotion",
        "6": "Bilibili|NicoNico|Abema|Viki|WeTV|iQIYI|Funimation|HIDIVE|VRV|Rooster Teeth",
        "7": "Acast|Overcast|Castro|Stitcher|TuneIn|iHeartRadio|SiriusXM|Slacker|Napster|Grooveshark"
      },
      "aliases": {
        "prime video": "Amazon Prime Video",
        "disney plus": "Disney+",
        "apple tv": "Apple TV+",
        "indavideo": "Indavideó",
        "imdb": "IMDb",
        "vlc": "VLC"
      }
    },
    {
      "id": "kr2_jat_kozossegi_platform",
      "group": "jatekos",
      "topicTag": "internet",
      "style": "concrete",
      "prompt": "Közösségi média vagy chat app",
      "hint": "Facebook, Instagram, Discord, WhatsApp és társaik",
      "person": false,
      "wikiHints": [
        "közösségi média",
        "alkalmazás",
        "üzenetküldő",
        "internet"
      ],
      "enWikiHints": [
        "social media",
        "messaging app"
      ],
      "tiers": {
        "1": "Facebook|Instagram|TikTok|YouTube|WhatsApp|Messenger|Snapchat|X|Twitter|Discord",
        "2": "Telegram|Viber|LinkedIn|Pinterest|Reddit|Threads|BeReal|Skype|Signal|WeChat",
        "3": "Tumblr|Quora|Twitch|Bluesky|Mastodon|Line|KakaoTalk|QQ|VK|Weibo",
        "4": "MySpace|iWiW|Hi5|Orkut|Vine|Musical.ly|Clubhouse|Yik Yak|Ask.fm|Friendster",
        "5": "Element|Matrix|Session|Threema|Wickr|Wire|Zalo|Bigo Live|Douyin|Xiaohongshu",
        "6": "Flickr|500px|DeviantArt|Behance|Dribbble|Medium|Substack|Patreon|OnlyFans|Ko-fi",
        "7": "Strava|Untappd|Letterboxd|Ravelry|Nextdoor|MeWe|Gab|Truth Social|Parler|Lemmy"
      },
      "aliases": {
        "fb": "Facebook",
        "insta": "Instagram",
        "ig": "Instagram",
        "wa": "WhatsApp",
        "dc": "Discord",
        "iwiw": "iWiW",
        "tg": "Telegram"
      }
    },
    {
      "id": "kr2_jat_fagylalt_iz",
      "group": "jatekos",
      "topicTag": "_dess_g",
      "style": "concrete",
      "prompt": "Fagylaltíz",
      "hint": "Vanília, csokoládé, eper, pisztácia és társaik",
      "person": false,
      "wikiHints": [
        "fagylalt",
        "jégkrém",
        "íz",
        "desszert"
      ],
      "enWikiHints": [
        "ice cream flavor",
        "gelato"
      ],
      "tiers": {
        "1": "Vanília|Csokoládé|Eper|Pisztácia|Citrom|Karamell|Málna|Kókusz|Mogyoró|Stracciatella",
        "2": "Puncs|Rum-mazsola|Dió|Kávé|Menta-csoki|Áfonya|Meggy|Barack|Banán|Sós karamell",
        "3": "Tiramisu|Oreó|Keksz|Sajtkrém|Sajttorta|Mango|Maracuja|Zöld alma|Dinnye|Gesztenye",
        "4": "Pisztácia-fehércsoki|Túró Rudi|Zserbó|Somlói|Dobos|Fekete erdő|Raffaello|Ferrero|Kinder|Nutella",
        "5": "Matcha|Fekete szezám|Levendula|Rózsa|Bazsalikom|Rozmaring|Chili-csoki|Sütőtök|Fahéj|Gyömbér",
        "6": "Yuzu|Licsi|Kaktuszfüge|Gránátalma|Sárkánygyümölcs|Guava|Papaya|Szeder|Ribizli|Bodza",
        "7": "Mascarpone-füge|Gorgonzola|Olívaolaj|Szárított paradicsom|Balsamico|Sör|Pepszi|Rágógumi|Hupikék törpikék|Tejföl"
      },
      "aliases": {
        "csoki": "Csokoládé",
        "vanilia": "Vanília",
        "pisztacia": "Pisztácia",
        "rum mazsola": "Rum-mazsola",
        "oreo": "Oreó",
        "turo rudi": "Túró Rudi"
      }
    },
    {
      "id": "kr2_jat_sporteszkoz",
      "group": "jatekos",
      "topicTag": "sport",
      "style": "concrete",
      "prompt": "Sporteszköz",
      "hint": "Teniszütő, síléc, súlyzó, bója és társaik",
      "person": false,
      "wikiHints": [
        "sporteszköz",
        "felszerelés",
        "sport",
        "edzés"
      ],
      "enWikiHints": [
        "sports equipment",
        "fitness equipment"
      ],
      "tiers": {
        "1": "Focilabda|Kosárlabda|Teniszütő|Síléc|Korcsolya|Kerékpár|Súlyzó|Ugrálókötél|Jógaszőnyeg|Úszószemüveg",
        "2": "Röplabda|Kézilabda|Tollasütő|Pingpongütő|Golfütő|Baseballütő|Hokiütő|Síbot|Bója|Síp",
        "3": "Kettőbell|Kettlebell|Húzódzkodórúd|Fekvenyomó pad|Futópad|Szobabicikli|Evezőpad|Elliptikus tréner|Medicinelabda|Fitneszlabda",
        "4": "Gerely|Diszkosz|Kalapács|Súlylökő golyó|Rúd|Gát|Rajtgép|Dárdavédő|Kard|Tőr",
        "5": "Párbajtőr|Íj|Nyílvessző|Tegez|Bokszkesztyű|Bokszzsák|Fogvédő|Símaszk|Síbakancs|Snowboard",
        "6": "Kajak|Kenu|Evezőlapát|Mentőmellény|Szörfdeszka|Paddleboard|Gördeszka|Görkorcsolya|Longboard|Rollerek",
        "7": "Curlingkő|Seprű|Krikettütő|Lacrosse-ütő|Poloütő|Tekegolyó|Bowlinggolyó|Dákó|Dartsnyíl|Frisbee"
      },
      "aliases": {
        "focilabda": "Focilabda",
        "labda": "Focilabda",
        "pingpong uto": "Pingpongütő",
        "silec": "Síléc",
        "yogaszonyeg": "Jógaszőnyeg"
      }
    },
    {
      "id": "kr2_jat_tech_marka",
      "group": "jatekos",
      "topicTag": "technol_gia",
      "style": "concrete",
      "prompt": "Tech vagy elektronikai márka",
      "hint": "Apple, Samsung, Sony, LG, Xiaomi és társaik",
      "person": false,
      "wikiHints": [
        "technológia",
        "elektronika",
        "márka",
        "gyártó"
      ],
      "enWikiHints": [
        "technology company",
        "electronics brand"
      ],
      "tiers": {
        "1": "Apple|Samsung|Sony|Microsoft|Google|LG|Xiaomi|Huawei|Lenovo|HP",
        "2": "Dell|Asus|Acer|Intel|AMD|Nvidia|Philips|Panasonic|Bosch|Siemens",
        "3": "Canon|Nikon|Fujifilm|GoPro|JBL|Bose|Sennheiser|Logitech|Razer|Corsair",
        "4": "OnePlus|Oppo|Vivo|Motorola|Nokia|Realme|Nothing|Honor|Garmin|Fitbit",
        "5": "Dyson|Braun|Electrolux|Whirlpool|Miele|Gorenje|Sharp|Toshiba|Hitachi|Epson",
        "6": "MSI|Gigabyte|ASRock|SteelSeries|HyperX|Western Digital|Seagate|Kingston|Crucial|SanDisk",
        "7": "Bang & Olufsen|Marshall|Sonos|Audio-Technica|Shure|Yamaha|Roland|Korg|Casio|Polaroid"
      },
      "aliases": {
        "wd": "Western Digital",
        "b&o": "Bang & Olufsen",
        "audio technica": "Audio-Technica"
      }
    },
    {
      "id": "kr2_jat_rock_zenekar",
      "group": "jatekos",
      "topicTag": "zene",
      "style": "concrete",
      "prompt": "Rock- vagy metálzenekar",
      "hint": "Queen, Metallica, Nirvana, AC/DC, Linkin Park és társaik",
      "person": false,
      "wikiHints": [
        "rockzenekar",
        "metálzenekar",
        "együttes",
        "zene"
      ],
      "enWikiHints": [
        "rock band",
        "metal band"
      ],
      "tiers": {
        "1": "Queen|Metallica|Nirvana|AC/DC|Linkin Park|Red Hot Chili Peppers|Guns N’ Roses|Iron Maiden|Pink Floyd|Led Zeppelin",
        "2": "The Rolling Stones|The Beatles|Black Sabbath|Deep Purple|Green Day|Foo Fighters|System of a Down|Rammstein|Slipknot|Bon Jovi",
        "3": "Muse|Arctic Monkeys|Radiohead|Pearl Jam|Soundgarden|Alice in Chains|Rage Against the Machine|Blink-182|The Offspring|Paramore",
        "4": "Megadeth|Slayer|Anthrax|Pantera|Judas Priest|Motörhead|Korn|Limp Bizkit|Deftones|Tool",
        "5": "Bring Me the Horizon|Avenged Sevenfold|Nightwish|Within Temptation|Sabaton|Powerwolf|Gojira|Opeth|Dream Theater|Ghost",
        "6": "The Strokes|The Killers|Queens of the Stone Age|Royal Blood|IDLES|Fontaines D.C.|Turnstile|My Chemical Romance|Fall Out Boy|Panic! at the Disco",
        "7": "Mastodon|Meshuggah|Behemoth|Dimmu Borgir|Blind Guardian|Helloween|Stratovarius|Epica|Trivium|Arch Enemy"
      },
      "aliases": {
        "rhcp": "Red Hot Chili Peppers",
        "gnr": "Guns N’ Roses",
        "soad": "System of a Down",
        "ratm": "Rage Against the Machine",
        "qotsa": "Queens of the Stone Age",
        "mcr": "My Chemical Romance",
        "motorhead": "Motörhead"
      }
    },
    {
      "id": "kr3_jat_mozi_kellek",
      "group": "jatekos",
      "topicTag": "film",
      "style": "creative",
      "prompt": "Dolog, amit a moziban veszel vagy látsz",
      "hint": "Pl. Popcorn, 3D-szemüveg, jegy, előzetes",
      "person": false,
      "wikiHints": [
        "mozi",
        "filmszínház",
        "mozizás",
        "mozi büfé"
      ],
      "enWikiHints": [
        "movie theater",
        "cinema snacks",
        "cinema experience"
      ],
      "tiers": {
        "1": "Popcorn|3D-szemüveg|jegy|előzetes|vászon|kóla|nachos|szék|sötétség|reklám|vetítő",
        "2": "jegypénztár|büfé|üditő|szívószál|kartámasz|pohártartó|stáblista|felirat|szinkron|csend|taps",
        "3": "jegykezelő|sorszám|sor|sorozat|ülés|VIP páholy|babzsák|gumicukor|csoki|chips|sajtkrém",
        "4": "salsa szósz|hot-dog|perec|szénsavas víz|jégkása|kupak|szalvéta|szemétkosár|kijárat|vész kijárat|lámpa",
        "5": "hangszóró|Dolby Atmos|IMAX|4DX|projektor|fénycsóva|hangrendszer|plakát|standee|kartonfigura|katalógus",
        "6": "diákjegy|felnőttjegy|nyugdíjasjegy|kupon|bérlet|online foglalás|QR-kód|nyugta|blokk|törzsvásárlói kártya|borravaló",
        "7": "premier|előpremier|maraton|éjszakai vetítés|művészmozi|kertmozi|autósmozi|kritika|értékelés|spoiler|poszt-kredit jelenet"
      }
    },
    {
      "id": "kr3_jat_minecraft_elem",
      "group": "jatekos",
      "topicTag": "gaming",
      "style": "concrete",
      "prompt": "Minecraft-tárgy, lény vagy helyszín",
      "hint": "Pl. Creeper, gyémántcsákány, Nether, Enderman",
      "person": false,
      "wikiHints": [
        "minecraft",
        "minecraft mobok",
        "minecraft biomok",
        "minecraft tárgyak"
      ],
      "enWikiHints": [
        "minecraft mobs",
        "minecraft biomes",
        "minecraft items"
      ],
      "tiers": {
        "1": "Creeper|gyémántcsákány|Nether|Enderman|Steve|Alex|zombi|csontváz|Ender sárkány|gyémánt|szén",
        "2": "vas|arany|smaragd|vöröskő|obszidián|fa|kő|föld|homok|üveg|TNT",
        "3": "pók|malac|tehén|bárány|csirke|farkas|macska|ló|falusi|vasgólem|boszorkány",
        "4": "ghast|blaze|piglin|witherskeleton|wither|warden|shulker|phantom|drowned|slime|magmakocka",
        "5": "End|Overworld|sivatag|dzsungel|tajga|mocsár|óceán|síkság|erdő|hegyek|savanna",
        "6": "netherite|lapis lazuli|kvarc|réz|ametiszt|kovakő|szalma|búza|répa|burgonya|dinnye",
        "7": "elytra|totem of undying|trident|beacon|conduit|shulker doboz|ender gyöngy|enchanting asztal|üllő|kohó|barkácsasztal"
      }
    },
    {
      "id": "kr3_jat_kartyajatek_klasszikus",
      "group": "jatekos",
      "topicTag": "j_t_k",
      "style": "concrete",
      "prompt": "Klasszikus kártyajáték",
      "hint": "Pl. Póker, snapszer, römi, uno, zsírozás",
      "person": false,
      "wikiHints": [
        "kártyajátékok",
        "magyar kártya",
        "francia kártya",
        "szerencsejáték"
      ],
      "enWikiHints": [
        "card games",
        "trick-taking games",
        "poker variants"
      ],
      "tiers": {
        "1": "Póker|snapszer|römi|uno|zsírozás|huszonegy|blackjack|pasziánsz|makaó|fekete péter|csacsi",
        "2": "ultizás|tarokk|bridzs|kanaszta|lórum|színcsere|háború|piros papucs|királylap|dzsóker|bubi",
        "3": "Texas Hold'em|Omaha|Seven Card Stud|baccarat|piroska|szív|kör|káró|treff|pikk|makk",
        "4": "zöld|tök|piros|alsó|felső|király|ász|hetes|nyolcas|kilences|tízes",
        "5": "csapó|pár|drill|sor|flöss|full|négy azonos|színsor|royal flöss|kettő pár|magas lap",
        "6": "skruj|szkúb|szkát|dopplekopf|whist|hearts|spades|euchre|gin rummy|cribbage|pinochle",
        "7": "préférence|écarte|bezique|piquet|belote|klaberjass|jass|tressette|scopa|briscola|mus"
      }
    },
    {
      "id": "kr3_jat_foci_bajnoksag",
      "group": "jatekos",
      "topicTag": "sport",
      "style": "concrete",
      "prompt": "Ismert focibajnokság vagy kupa",
      "hint": "Pl. Premier League, La Liga, Bajnokok Ligája",
      "person": false,
      "wikiHints": [
        "labdarúgó-bajnokságok",
        "bajnokok ligája",
        "európai kupák",
        "futball ligák"
      ],
      "enWikiHints": [
        "football leagues",
        "uefa competitions",
        "association football cups"
      ],
      "tiers": {
        "1": "Premier League|La Liga|Bajnokok Ligája|Serie A|Bundesliga|Ligue 1|Európa-liga|Konferencia-liga|NB I|Világbajnokság|Európa-bajnokság",
        "2": "FA-kupa|Angol Ligakupa|Spanyol Kupa|Copa del Rey|Olasz Kupa|Coppa Italia|Német Kupa|DFB-Pokal|Francia Kupa|Magyar Kupa|Nemzetek Ligája",
        "3": "Eredivisie|Primeira Liga|Championship|Scottish Premiership|Belgian Pro League|Süper Lig|MLS|Copa América|Copa Libertadores|Klubvilágbajnokság|UEFA Szuperkupa",
        "4": "Serie B|2. Bundesliga|Segunda División|Ligue 2|NB II|Osztrák Bundesliga|Svájci Szuperliga|Cseh Liga|Lengyel Ekstraklasa|Horvát HNL|Szerb Szuperliga",
        "5": "Görög Szuperliga|Orosz Premier Liga|Ukrán Premier Liga|Dán Szuperliga|Norvég Eliteserien|Svéd Allsvenskan|Finn Veikkausliiga|Román Liga I|Szlovák Fortuna Liga|Szlovén PrvaLiga|Bolgár Liga",
        "6": "Ázsia-kupa|Afrika-kupa|Arany-kupa|Óceánia-kupa|Olimpiai labdarúgás|Női Bajnokok Ligája|Női Világbajnokság|Női Európa-bajnokság|Finalissima|Angol Szuperkupa|Spanyol Szuperkupa",
        "7": "Olasz Szuperkupa|Német Szuperkupa|Francia Szuperkupa|League One|League Two|Eerste Divisie|Liga Portugal 2|Brasileirao|Argentin Liga|Liga MX|J-League"
      }
    },
    {
      "id": "kr3_jat_divatmarka_luxus",
      "group": "jatekos",
      "topicTag": "divat",
      "style": "concrete",
      "prompt": "Luxus divat- vagy parfümmárka",
      "hint": "Pl. Gucci, Prada, Louis Vuitton, Chanel",
      "person": false,
      "wikiHints": [
        "luxusmárkák",
        "divatházak",
        "parfümmárkák",
        "haute couture"
      ],
      "enWikiHints": [
        "luxury fashion house",
        "haute couture",
        "perfume brands"
      ],
      "tiers": {
        "1": "Gucci|Prada|Louis Vuitton|Chanel|Dior|Versace|Armani|Dolce & Gabbana|Burberry|Balenciaga",
        "2": "Saint Laurent|YSL|Fendi|Givenchy|Hermès|Valentino|Calvin Klein|Tommy Hilfiger|Ralph Lauren|Hugo Boss",
        "3": "Michael Kors|Coach|Kate Spade|Marc Jacobs|Tom Ford|Alexander McQueen|Bottega Veneta|Celine|Loewe|Miu Miu",
        "4": "BVLGARI|Cartier|Tiffany & Co|Van Cleef & Arpels|Jimmy Choo|Christian Louboutin|Manolo Blahnik|Salvatore Ferragamo|Tod’s|Moschino",
        "5": "Off-White|Jacquemus|Kenzo|Issey Miyake|Yohji Yamamoto|Comme des Garçons|Maison Margiela|Rick Owens|Acne Studios|Balmain",
        "6": "Guerlain|Jo Malone|Creed|Byredo|Diptyque|Maison Francis Kurkdjian|Jean Paul Gaultier|Paco Rabanne|Carolina Herrera|Lancôme",
        "7": "Brunello Cucinelli|Loro Piana|Zegna|Brioni|Max Mara|Etro|Missoni|Dsquared2|Roberto Cavalli|Moncler"
      }
    },
    {
      "id": "kr3_jat_sportmarka",
      "group": "jatekos",
      "topicTag": "divat",
      "style": "concrete",
      "prompt": "Sportruha- vagy sportcipőmárka",
      "hint": "Pl. Nike, Adidas, Puma, New Balance, Under Armour",
      "person": false,
      "wikiHints": [
        "sportmárkák",
        "sportcipő márkák",
        "sportszergyártók",
        "utcai ruházat"
      ],
      "enWikiHints": [
        "sportswear brands",
        "athletic shoe brands",
        "sports equipment manufacturers"
      ],
      "tiers": {
        "1": "Nike|Adidas|Puma|New Balance|Under Armour|Reebok|Asics|Converse|Vans|Jordan",
        "2": "Fila|Kappa|Umbro|Lotto|Diadora|Champion|Ellesse|Hummel|Joma|Mizuno",
        "3": "The North Face|Patagonia|Columbia|Salomon|Helly Hansen|Jack Wolfskin|Mammut|Arc’teryx|Merrell|Timberland",
        "4": "Skechers|Crocs|Saucony|Brooks|Hoka|On Running|Altra|La Sportiva|Scarpa|Lowa",
        "5": "Lululemon|Gymshark|Fabletics|Alo Yoga|MyProtein|Everlast|Venum|Rival|Title|Fairtex",
        "6": "Speedo|Arena|Tyr|Billabong|Quiksilver|Roxy|Rip Curl|O’Neill|Volcom|Hurley",
        "7": "Wilson|Head|Babolat|Yonex|Butterfly|Rossignol|Atomic|Head Ski|Fischer|Burton"
      }
    },
    {
      "id": "kr3_jat_auto_szuperauto",
      "group": "jatekos",
      "topicTag": "aut_k",
      "style": "concrete",
      "prompt": "Sportkocsi- vagy luxusautómárka",
      "hint": "Pl. Ferrari, Lamborghini, Porsche, Bugatti",
      "person": false,
      "wikiHints": [
        "sportautómárkák",
        "szuperautók",
        "luxusautók",
        "autógyártók listája"
      ],
      "enWikiHints": [
        "supercar manufacturers",
        "luxury car brands",
        "sports car brands"
      ],
      "tiers": {
        "1": "Ferrari|Lamborghini|Porsche|Bugatti|Aston Martin|Maserati|McLaren|Rolls-Royce|Bentley|Mercedes-AMG",
        "2": "BMW M|Audi RS|Jaguar|Lotus|Alfa Romeo|Corvette|Mustang|Dodge|Pagani|Koenigsegg",
        "3": "Maybach|Tesla|Lucid|Rimac|Polestar|Genesis|Lexus|Infiniti|Acura|Cadillac",
        "4": "Alpine|Abarth|Cupra|Brabus|Mansory|Ruf|Singer|Hennessey|SSC|Zenvo",
        "5": "W Motors|De Tomaso|TVR|Caterham|Morgan|Ariel|Ginetta|Spyker|Wiesmann|Donkervoort",
        "6": "Saleen|Noble|Gumpert|Apollo|Czinger|Gordon Murray|Pininfarina|Italdesign|Zagato|Touring Superleggera",
        "7": "Dallara|Radical|KTM X-Bow|BAC|Karma|Fisker|Rivan|VinFast|Nio|Xpeng"
      }
    },
    {
      "id": "kr3_jat_motor_marka",
      "group": "jatekos",
      "topicTag": "aut_k",
      "style": "concrete",
      "prompt": "Motorkerékpár-márka",
      "hint": "Pl. Harley-Davidson, Yamaha, Ducati, Kawasaki",
      "person": false,
      "wikiHints": [
        "motorkerékpár-márkák",
        "motorgyártók",
        "robogómárkák",
        "chopper márkák"
      ],
      "enWikiHints": [
        "motorcycle manufacturers",
        "list of motorcycle brands",
        "scooter brands"
      ],
      "tiers": {
        "1": "Harley-Davidson|Yamaha|Ducati|Kawasaki|Honda|Suzuki|BMW Motorrad|KTM|Aprilia|Triumph",
        "2": "Vespa|Piaggio|Husqvarna|Royal Enfield|Indian|MV Agusta|Moto Guzzi|Beta|GasGas|Bajaj",
        "3": "Kymco|SYM|CFMOTO|Benelli|Bimota|Energica|Zero Motorcycles|Can-Am|Polaris|Ural",
        "4": "Simson|Jawa|MZ|Pannónia|Romet|Danuvia|Csepel|Babetta|Rigás|Verhovina",
        "5": "Sherco|TM Racing|Fantic|SWM|Rieju|Derbi|Gilera|Malaguti|MBK|Italjet",
        "6": "Norton|BSA|Brough Superior|Vincent|Matchless|AJS|Buell|Boss Hoss|Victory|Arch",
        "7": "MTT|Confederate|Curtiss|LiveWire|Damon|Cake|Sur-Ron|Talaria|NIU|Super Soco"
      }
    },
    {
      "id": "kr3_jat_gyorsetterem_lanc",
      "group": "jatekos",
      "topicTag": "_tel",
      "style": "concrete",
      "prompt": "Világhírű gyorsétterem- vagy kávézólánc",
      "hint": "Pl. McDonald's, KFC, Starbucks, Subway, Burger King",
      "person": false,
      "wikiHints": [
        "gyorsétteremláncok",
        "kávézóláncok",
        "amerikai étteremláncok",
        "nemzetközi vendéglátás"
      ],
      "enWikiHints": [
        "fast food restaurant",
        "coffeehouse chain",
        "restaurant chain"
      ],
      "tiers": {
        "1": "McDonald's|KFC|Starbucks|Subway|Burger King|Pizza Hut|Domino's|Wendy's|Taco Bell|Dunkin' Donuts",
        "2": "Costa Coffee|Papa John’s|Popeyes|Five Guys|Chipotle|Panda Express|In-N-Out|Shake Shack|Hardee’s|Carl’s Jr",
        "3": "Krispy Kreme|Baskin-Robbins|Dairy Queen|Arby’s|Sonic|Jack in the Box|Little Caesars|Nando’s|Qdoba|Nordsee",
        "4": "Tim Hortons|Pret A Manger|Caffé Nero|Coffeeheaven|Vapiano|Bellozzo|Padthai Wokbar|Zing Burger|Simon’s Burger|Bamba Marha",
        "5": "Wagamama|Yoshinoya|Jollibee|Sbarro|Auntie Anne’s|Cinnabon|Jamba Juice|Smoothie King|Cold Stone|Ben & Jerry’s",
        "6": "Panera Bread|White Castle|Checkers|Rally’s|Wingstop|Buffalo Wild Wings|Hooters|TGI Fridays|Applebee’s|Chili’s",
        "7": "Greggs|Leon|Itsu|Gail’s|Paul|Brioche Dorée|Quick|Hesburger|Max Burgers|Supermac’s"
      }
    },
    {
      "id": "kr3_jat_csoki_edesseg_marka",
      "group": "jatekos",
      "topicTag": "_tel",
      "style": "concrete",
      "prompt": "Ismert csoki- vagy édességmárka",
      "hint": "Pl. Milka, Snickers, Haribo, Oreo, Kinder",
      "person": false,
      "wikiHints": [
        "csokoládémárkák",
        "édességgyártók",
        "cukorkamárkák",
        "kekszmárkák"
      ],
      "enWikiHints": [
        "chocolate brands",
        "confectionery brands",
        "candy brands"
      ],
      "tiers": {
        "1": "Milka|Snickers|Haribo|Oreo|Kinder|Mars|Twix|KitKat|M&M’s|Lindt",
        "2": "Ferrero Rocher|Raffaello|Toblerone|Bounty|Skittles|Mentos|Tic Tac|Chupa Chups|Trolli|Ritter Sport",
        "3": "Cadbury|Hershey’s|Reese’s|Nutella|Balaton|Sport szelet|Túró Rudi|Boci|Tibi|Negro",
        "4": "Pilóta|Győri Édes|Duna Kavics|Francia Drazsé|Macskanyelv|Szamos|Stühmer|Merci|Toffifee|Hanuta",
        "5": "Knoppers|Duplo|Maltesers|Smarties|Lion|Aero|Crunch|Butterfinger|Baby Ruth|PayDay",
        "6": "Starburst|Jolly Rancher|Sour Patch Kids|Swedish Fish|Nerds|Airheads|Pezz|Gushers|Fruit Roll-Ups|Jelly Belly",
        "7": "Ghirardelli|Godiva|Neuhaus|Guylian|Valrhona|Cote d’Or|Fazer|Marabou|Freia|Anthon Berg"
      }
    },
    {
      "id": "kr3_jat_koktel_klasszikus",
      "group": "jatekos",
      "topicTag": "ital",
      "style": "concrete",
      "prompt": "Ismert koktél vagy mocktail",
      "hint": "Pl. Mojito, Aperol Spritz, Piña Colada, Margarita",
      "person": false,
      "wikiHints": [
        "koktélok listája",
        "iba hivatalos koktélok",
        "mocktailok",
        "báritalok"
      ],
      "enWikiHints": [
        "list of cocktails",
        "mocktail",
        "mixed drink"
      ],
      "tiers": {
        "1": "Mojito|Aperol Spritz|Piña Colada|Margarita|Cosmopolitan|Sex on the Beach|Long Island Iced Tea|Cuba Libre|Gin-tonic|Bloody Mary",
        "2": "Daiquiri|Caipirinha|Tequila Sunrise|Mai Tai|Espresso Martini|Negroni|Old Fashioned|Manhattan|Whiskey Sour|Moscow Mule",
        "3": "Mimosa|Bellini|Kir Royale|Hugó|Pimms Cup|Dark ’n’ Stormy|Tom Collins|John Collins|French 75|Dry Martini",
        "4": "Vodka Martini|Dirty Martini|White Russian|Black Russian|B-52|Irish Coffee|Blue Lagoon|Blue Hawaii|Hurricane|Zombie",
        "5": "Pornstar Martini|Amaretto Sour|Paloma|Mezcalita|Boulevardier|Sazerac|Mint Julep|Singapore Sling|Sidecar|Aviation",
        "6": "Virgin Mojito|Shirley Temple|Arnold Palmer|Roy Rogers|Virgin Mary|Nojito|Safe Sex on the Beach|Bora Bora|Cinderella|Agua Fresca",
        "7": "Vesper|Corpse Reviver|Paper Plane|Last Word|Naked and Famous|Clover Club|Penicillin|Bee’s Knees|Bramble|Painkiller"
      }
    },
    {
      "id": "kr3_jat_sushi_azsiai_etel",
      "group": "jatekos",
      "topicTag": "_tel",
      "style": "concrete",
      "prompt": "Népszerű ázsiai étel",
      "hint": "Pl. Sushi, ramen, pad thai, pho, gyoza",
      "person": false,
      "wikiHints": [
        "ázsiai konyha",
        "japán ételek",
        "thai ételek",
        "kínai ételek"
      ],
      "enWikiHints": [
        "asian cuisine",
        "japanese cuisine",
        "thai cuisine"
      ],
      "tiers": {
        "1": "sushi|ramen|pad thai|pho|gyoza|tavaszi tekercs|maki|nigiri|sashimi|curry",
        "2": "udon|soba|tempura|teriyaki|bibimbap|kimchi|fried rice|sült tészta|wonton|dim sum",
        "3": "bao|banh mi|tom yum|tom kha|green curry|red curry|massaman|satay|nasi goreng|mie goreng",
        "4": "tikka masala|butter chicken|biryani|naan|samosa|pakora|tandoori|dal|paneer|korma",
        "5": "takoyaki|okonomiyaki|katsu|tonkatsu|donburi|onigiri|yakitori|sukiyaki|shabu-shabu|miso leves",
        "6": "tteokbokki|bulgogi|samgyeopsal|japchae|jajangmyeon|kimbap|hot pot|pekingi kacsa|kung pao|mapo tofu",
        "7": "char siu|chow mein|lo mein|laksa|rendang|hainanese chicken|gimbap|omurice|yaki udon|edamame"
      }
    },
    {
      "id": "kr3_jat_mexikoi_etel",
      "group": "jatekos",
      "topicTag": "_tel",
      "style": "concrete",
      "prompt": "Mexikói vagy dél-amerikai étel",
      "hint": "Pl. Taco, burrito, quesadilla, guacamole, nachos",
      "person": false,
      "wikiHints": [
        "mexikói konyha",
        "dél-amerikai ételek",
        "tex-mex",
        "latin-amerikai fogások"
      ],
      "enWikiHints": [
        "mexican cuisine",
        "tex-mex",
        "south american cuisine"
      ],
      "tiers": {
        "1": "taco|burrito|quesadilla|guacamole|nachos|fajita|enchilada|salsa|churros|tortilla",
        "2": "chili con carne|empanada|tamale|ceviche|chimichanga|tostada|elote|pico de gallo|flauta|taquito",
        "3": "pozole|menudo|mole|carnitas|al pastor|barbacoa|carne asada|huevos rancheros|chilaquiles|birria",
        "4": "arepa|feijoada|pão de queijo|asado|chimichurri|coxinha|moqueca|lomo saltado|papas rellenas|anticucho",
        "5": "gordita|sope|huarache|tlacoyo|tlayuda|cochinita pibil|aguachile|michelada|horchata|agua fresca",
        "6": "pabellón criollo|cachapa|tequeño|salteña|humita|locro|milanesa|choripán|alfajor|dulce de leche",
        "7": "chile relleno|esquites|nopales|frijoles charros|arroz rojo|taco al carbón|taco de pescado|pupusa|baleada|gallo pinto"
      }
    },
    {
      "id": "kr3_jat_party_snack",
      "group": "jatekos",
      "topicTag": "_tel",
      "style": "concrete",
      "prompt": "Házibulis nasi vagy sós rágcsa",
      "hint": "Pl. Nachos, popcorn, ropi, olívabogyó, sajttál",
      "person": false,
      "wikiHints": [
        "rágcsálnivalók",
        "mártogatósok",
        "partifalatkák",
        "finger food"
      ],
      "enWikiHints": [
        "snack food",
        "dip (food)",
        "hors d’oeuvre"
      ],
      "tiers": {
        "1": "nachos|popcorn|ropi|olívabogyó|sajttál|chips|perec|mogyoró|pisztácia|kréker",
        "2": "guacamole|salsa|hummusz|tzatziki|sajtszósz|tejfölös mártogatós|sonkás tekercs|szendvics|mini pizza|pogácsa",
        "3": "sajtos rúd|sajtos tallér|puffasztott rizs|kukorica chips|taco|tortilla|kaviárkrém|padlizsánkrém|körözött|tojáskrém",
        "4": "tonhalkrém|avokádókrém|fokhagymás mártogatós|zöldfűszeres krém|cheddar szósz|baba ghanoush|pesto|tapenade|kesudió|mandula",
        "5": "dió|tökmag|napraforgómag|szotyi|pörkölt kukorica|wasabis borsó|chilis mogyoró|aszalt áfonya|mazsola|szőlő",
        "6": "mozarella golyó|mini fasírt|csirkefalat|nuggets|hagymakarika|sajtrudacska|jalapeño poppers|bruschetta|crostini|grissini",
        "7": "antipasti|felvágott tál|prosciutto|szalámi|kolbászkarika|savanyú uborka|gyöngyhagyma|pepperóni|kapribogyó|articsóka"
      }
    },
    {
      "id": "kr3_jat_karacsony_szokas",
      "group": "jatekos",
      "topicTag": "_nnep",
      "style": "concrete",
      "prompt": "Karácsonyi szimbólum vagy dísz",
      "hint": "Pl. Fenyőfa, angyal, hógömb, adventi koszorú",
      "person": false,
      "wikiHints": [
        "karácsony",
        "karácsonyi szokások",
        "adventi hagyományok",
        "karácsonyfadíszek"
      ],
      "enWikiHints": [
        "christmas traditions",
        "christmas decoration",
        "advent"
      ],
      "tiers": {
        "1": "fenyőfa|angyal|hógömb|adventi koszorú|karácsonyfa|mikulás|télapó|rénszarvas|szánkó|ajándék",
        "2": "gömbdísz|csillagszóró|girland|boadísz|csúcsdísz|betlehem|hóember|harang|gyertya|koszorú",
        "3": "szaloncukor|mézeskalács|bejgli|halászlé|töltött káposzta|forralt bor|fagyöngy|magyal|karácsonyi pulóver|kandalló",
        "4": "zokni|adventi naptár|luca széke|lucázás|betlehemezés|regölés|pásztorjáték|éjféli mise|szenteste|karácsonyi vásár",
        "5": "karácsonyi dal|csendes éj|mennyből az angyal|kiskarácsony|diótörő|hópelyhek|jégcsap|égősor|fényfüzér|szalag",
        "6": "csomagolópapír|masni|kártya|üdvözlőlap|jászol|háromkirályok|bárány|szamár|csillag|krampusz",
        "7": "vízkereszt|szilveszter|újév|angyalka|jézuskavárás|ostya|fokhagyma|dió|alma|máktészta"
      }
    },
    {
      "id": "kr3_jat_szuletesnap_elem",
      "group": "jatekos",
      "topicTag": "_nnep",
      "style": "concrete",
      "prompt": "Születésnapi vagy bulikellék",
      "hint": "Pl. Lufi, konfetti, torta, gyertya, ajándék",
      "person": false,
      "wikiHints": [
        "születésnap",
        "partikellékek",
        "házibuli",
        "dekoráció"
      ],
      "enWikiHints": [
        "birthday party",
        "party supplies",
        "celebration"
      ],
      "tiers": {
        "1": "lufi|konfetti|torta|gyertya|ajándék|csákó|szerpentin|pezsgő|pohár|tányér",
        "2": "szalvéta|masni|csomagolópapír|üdvözlőlap|virág|zászlófüzér|girland|héliumos lufi|piñata|csillagszóró",
        "3": "meghívó|tűzijáték|tortatűzijáték|party sip|duda|maszk|szemüveg|fotósarok|polaroid|zene",
        "4": "hangszóró|dj pult|diszkógömb|fényfüzér|neonfény|jégkocka|jégvödör|shaker|szívószál|papírpohár",
        "5": "keverőpálca|italadagoló|sörpong|partyjáték|kártya|társasjáték|karaoke|mikrofon|ajándéktasak|címke",
        "6": "tortavágó|tortakés|tortalapát|tortaállvány|muffintartó|terítő|futó|székmasni|LED gyertya|konfettiágyú",
        "7": "bubbles|buborékfújó|glow stick|világító karkötő|party popper|tortadísz|cukorgyöngy|marcipán|számgyertya|tortatál"
      }
    },
    {
      "id": "kr3_jat_zenei_kulcsszo",
      "group": "jatekos",
      "topicTag": "zene",
      "style": "creative",
      "prompt": "Dolog egy koncerten vagy fesztiválon",
      "hint": "Pl. Színpad, karszalag, fülhallgató, sátor, mikrofon",
      "person": false,
      "wikiHints": [
        "koncert",
        "fesztivál",
        "élőzene",
        "színpad"
      ],
      "enWikiHints": [
        "concert",
        "music festival",
        "stage"
      ],
      "tiers": {
        "1": "színpad|karszalag|mikrofon|hangszóró|sátor|fényshow|tömeg|gitár|dob|jegy|belépő",
        "2": "fülhallgató|erősítő|keverőpult|biztonsági őr|bárpult|ételstand|toitoi|hálózsák|polifoam|plakát|fülvédő",
        "3": "kordon|backstage|reflektor|füstgép|kivetítő|villogó|merch stand|póló|pohár|re-pohár|szelfi",
        "4": "színpadmester|technikus|hangpróba|előzenekar|headliner|ráadás|pogó|crowd surfing|világító karkötő|konfetti|lángcsóva",
        "5": "monitorláda|mikrofonállvány|gitárpengető|dobverő|kábel|generátor|tűzoltó|mentősátor|információs pult|töltőállomás|térkép",
        "6": "pirotechnika|lézerfény|vízpára|pihenőzóna|csomagmegőrző|kerékpártároló|sátortábor|zuhanyzó|értékmegőrző|kempingszék|árnyékoló",
        "7": "in-ear monitor|di-box|fénytechnikus|szettlista|VIP-páholy|press-zinger|line-up|afterparty|silent disco|szponzorlogó|biztosítótű"
      }
    },
    {
      "id": "kr3_jat_kitalalt_szuperero",
      "group": "jatekos",
      "topicTag": "fantasy",
      "style": "concrete",
      "prompt": "Szuperképesség vagy varázserő",
      "hint": "Pl. Láthatatlanság, repülés, telepátia, időutazás",
      "person": false,
      "wikiHints": [
        "szupererő",
        "varázserő",
        "fantasy",
        "képregény"
      ],
      "enWikiHints": [
        "superpower",
        "magic",
        "ability"
      ],
      "tiers": {
        "1": "láthatatlanság|repülés|telepátia|időutazás|szupererő|gyorsaság|teleportálás|olvasás a gondolatokban|tűzmanipuláció|jégmanipuláció|villámkeltés",
        "2": "alakváltás|regeneráció|halhatatlanság|erőtér|telekinézis|lézerszem|vízlégzés|időmegállítás|gyógyítás|érzékélesítés|árnyékjárás",
        "3": "gravitáció-manipuláció|hangmanipuláció|fénymanipuláció|növényirányítás|állatokkal beszélés|időjárás-irányítás|mágnesesség|rugalmasság|méretváltoztatás|átjárás falakon|duplikáció",
        "4": "valóságmanipuláció|álomirányítás|emlékezetkitörlés|illúziókeltés|lélekátvitel|energianyelés|méregtermelés|savköpés|robbantás|fémbőr|kőbőr",
        "5": "jövőbelátás|múltbelátás|pszi-pajzs|empátia|félelmetkeltés|nyelvtehetség|számítógép-irányítás|elemi mágia|nekromancia|transzmutáció|bűbáj",
        "6": "sötét energia|plazma-sugár|dimenzióugrás|zsebuniverzum|klónozás|feromonok|hanghullám|ultrahang|infravörös látás|röntgenlátás|termikus látás",
        "7": "entrópia-manipuláció|okság-manipuláció|kvantum-teleportáció|chronokinezis|pirokinezis|kriokinezis|hidrokinezis|geokinezis|aerokinezis|elektrokinezis|umbrakinezis"
      }
    },
    {
      "id": "kr3_jat_film_mufaj",
      "group": "jatekos",
      "topicTag": "film",
      "style": "concrete",
      "prompt": "Filmműfaj vagy sorozatstílus",
      "hint": "Pl. Vígjáték, western, noir, thriller, dokumentumfilm",
      "person": false,
      "wikiHints": [
        "filmműfaj",
        "mozi",
        "sorozat",
        "stílus"
      ],
      "enWikiHints": [
        "film genre",
        "cinema",
        "movie style"
      ],
      "tiers": {
        "1": "vígjáték|dráma|akció|horror|thriller|sci-fi|fantasy|dokumentumfilm|animáció|krimi|romantikus",
        "2": "western|noir|musical|kalandfilm|háborús|történelmi|katasztrófafilm|életrajzi|családi|misztikus|paródia",
        "3": "pszichothriller|slasher|found footage|mockumentary|sitcom|szappanopera|telenovella|kvízműsor|reality|talkshow|természetfilm",
        "4": "neo-noir|spaghetti western|cyberpunk|steampunk|posztapokaliptikus|dystópia|űropera|harcművészeti|wuxia|szuperhősfilm|zombifilm",
        "5": "kamaradráma|road movie|coming-of-age|buddy cop|heist film|jogi dráma|orvosi dráma|politikithriller|kémtörténet|melodráma|szatíra",
        "6": "feketekomédia|romcom|dramedy|anthológia|minisorozat|rövidfilm|művészfilm|kísérleti film|némafilm|b-film|trashfilm",
        "7": "giallo|kaiju|tokusatsu|mecha|isekai|slice of life|mumblecore|dogma 95|cinema verité|magikus realizmus|szürrealista"
      }
    },
    {
      "id": "kr3_jat_bolti_udito_iz",
      "group": "jatekos",
      "topicTag": "ital",
      "style": "concrete",
      "prompt": "Üdítő- vagy energiaitalíz",
      "hint": "Pl. Kóla, citrom, málna, narancs, gyömbér",
      "person": false,
      "wikiHints": [
        "üdítő",
        "energiaital",
        "íz",
        "ital"
      ],
      "enWikiHints": [
        "soda flavor",
        "energy drink flavor",
        "soft drink"
      ],
      "tiers": {
        "1": "kóla|citrom|narancs|málna|gyömbér|alma|barack|eper|mangó|ananász|lime",
        "2": "meggy|cseresznye|szőlő|görögdinnye|sárgadinnye|áfonya|szeder|maracuja|kiwi|grapefruit|körtés",
        "3": "tutti-frutti|bodza|menta|vanília|karamell|kókusz|fekete áfonya|vörös áfonya|gránátalma|vérnarancs|mandarin",
        "4": "zöld tea|fekete tea|fehér tea|citromfű|hibiszkusz|levendula|uborka|aloe vera|kaktuszfüge|guava|licsi",
        "5": "szilva|ribizli|egres|csipkebogyó|fűszeres alma|fahéj|tonik|keserű citrom|zöldalma|vörös tea|mojito",
        "6": "sárkánygyümölcs|yuzu|papaja|starfruit|pomelo|bergamott|gyömbér-lime|dinnye-menta|eper-lime|barack-mangó|piña colada",
        "7": "sarsaparilla|root beer|birch beer|cream soda|kóla-vanília|kóla-cseresznye|szeder-zsálya|bazsalikom-citrom|rozmaring-grapefruit|tonka|tamarind"
      }
    },
    {
      "id": "kr3_jat_strand_jatek",
      "group": "jatekos",
      "topicTag": "sz_rakoz_s",
      "style": "concrete",
      "prompt": "Strandjáték vagy vízparti móka",
      "hint": "Pl. Strandröplabda, frizbi, búvárkodás, homokvárépítés",
      "person": false,
      "wikiHints": [
        "strand",
        "vízpart",
        "nyár",
        "játék"
      ],
      "enWikiHints": [
        "beach game",
        "water activity",
        "summer"
      ],
      "tiers": {
        "1": "strandröplabda|frizbi|homokvárépítés|úszás|napozás|búvárkodás|sznorkelezés|strandfoci|vízipisztoly|gumimatrac|tollaslabda",
        "2": "SUP|kajakozás|kenuzás|vízibicikli|szörfözés|kitesurf|jetski|vitorlázás|banánozás|vízilabda|strandtenisz",
        "3": "kagylógyűjtés|kődobálás|kacsaúsztatás|elásás a homokban|naplementenézés|piknik|olvasás|keresztrejtvény|kártyázás|zenehallgatás|labdázás",
        "4": "skimboard|bodyboard|wakeboard|parasailing|windsurf|evezés|horgászat|halászat|ugrálás hullámokon|víz alatti úszás|szaltó",
        "5": "petanque|bocsa|frescobol|spikeball|cornhole|kubb|kötélhúzás|futóverseny|akadálypálya|buborékfújás|sárkányeregetés",
        "6": "slackline|jóga a parton|futás a homokban|sziklaugrás|barlangúszás|bálnales|delfinles|katamarán|csónakázás|tutajozás|vízisí",
        "7": "foiling|wing foiling|e-foil|coasteering|apnoe|szabadmerülés|strandbirkózás|strandkézilabda|frisbee golf|mölkky|crossboccia"
      }
    },
    {
      "id": "kr3_jat_kerti_party",
      "group": "jatekos",
      "topicTag": "sz_rakoz_s",
      "style": "creative",
      "prompt": "Dolog egy kerti sütögetésen",
      "hint": "Pl. Faszenes grill, fáklya, nyugágy, hűtőtáska",
      "person": false,
      "wikiHints": [
        "kerti party",
        "grill",
        "sütögetés",
        "nyár"
      ],
      "enWikiHints": [
        "garden party",
        "barbecue",
        "backyard"
      ],
      "tiers": {
        "1": "faszenes grill|grillrács|hűtőtáska|nyugágy|fáklya|bográcsozás|kolbász|steak|saláta|sör|limonádé",
        "2": "faszén|gyújtós|fogó|ecset|kötény|kerti asztal|kerti szék|napernyő|lampión|fényfüzér|hangszóró",
        "3": "jégkocka|pohár|tányér|evőeszköz|szalvéta|szemeteszsák|papírtörlő|szúnyogriasztó|pléd|párna|függőágy",
        "4": "nyárs|alufólia|fűszer|pác|ketchup|mustár|majonéz|BBQ szósz|kenyér|savanyúság|uborkasaláta",
        "5": "smoker|gázgrill|tűzrakó hely|székelygulyás|csirkeszárny|hamburgerhús|grill sajt|kukorica|cukkini|padlizsán|paprika",
        "6": "medence|trambulin|tollaslabda|frizbi|kártya|társasjáték|hintaszék|pavilon|teraszfűtő|jégvödör|csapos hordó",
        "7": "kamado grill|pellet grill|hőmérő|füstölőfa|gyújtókémény|szénkiszedő|drótkefe|sörpad|kültéri bár|citronella gyertya|párakapu"
      }
    },
    {
      "id": "kr3_jat_fotel_gaming_setup",
      "group": "jatekos",
      "topicTag": "gaming",
      "style": "creative",
      "prompt": "Dolog egy gamer asztalon",
      "hint": "Pl. Mechanikus billentyűzet, LED-szalag, gamer szék",
      "person": false,
      "wikiHints": [
        "gaming",
        "setup",
        "gamer szoba",
        "periféria"
      ],
      "enWikiHints": [
        "gaming setup",
        "desk setup",
        "pc peripherals"
      ],
      "tiers": {
        "1": "mechanikus billentyűzet|gamer egér|egérpad|monitor|fejhallgató|gamer szék|LED-szalag|mikrofon|kontroller|PC ház|hangszóró",
        "2": "második monitor|monitorállvány|webkamera|stream deck|bungee|fejtámla|lábtartó|asztali lámpa|pohártartó|fejhallgató-állvány|RGB ventilátor",
        "3": "játékplakát|figura|Funko Pop|polc|kábelrendező|hosszabbító|UPS|router|ethernet kábel|SSD|pendrive",
        "4": "VR-szemüveg|kormánykerék|pedál|joystick|flight stick|macro pad|DAC|erősítő|hangkártya|zöld háttér|ring light",
        "5": "energiaital|kávésbögre|vizespalack|szemcsepp|törlőkendő|sűrített levegő|csuklótámasz|szemüveg|sapka|pulóver|pléd",
        "6": "dupla monitor kar|állítható asztal|akusztikai panel|neon felirat|lávalámpa|nanoleaf|óra|naptár|szobanövény|jegyzetfüzet|toll",
        "7": "custom keycaps|coil cable|desk mat|audio interface|boom arm|pop filter|shock mount|capture card|kvm switch|usb hub|docking station"
      }
    },
    {
      "id": "kr3_jat_fantasy_varazsleny",
      "group": "jatekos",
      "topicTag": "fantasy",
      "style": "concrete",
      "prompt": "Fantasy lény",
      "hint": "Pl. Sárkány, tünde, törpe, ork, griff",
      "person": false,
      "wikiHints": [
        "fantasy",
        "lény",
        "szörny",
        "mitológia"
      ],
      "enWikiHints": [
        "fantasy creature",
        "mythical beast",
        "monster"
      ],
      "tiers": {
        "1": "sárkány|tünde|törpe|ork|griff|egyszarvú|kentaur|sellő|tündér|troll|óriás",
        "2": "goblin|manó|kobold|főnix|pegazus|minotaurusz|medúza|küklópsz|szfinx|vámpír|vérfarkas",
        "3": "gnóm|hobbit|ent|lidérc|démon|angyal|golem|baziliszkusz|hidra|chiméra|manticore",
        "4": "kraken|leviathán|szirén|hárpia|gorgó|faun|szatír|nimfa|driád|szalamandra|baziliskusz",
        "5": "lich|ghoul|wraith|banshee|dullahan|kelpie|selkie|wendigo|kitsune|tengu|kappa",
        "6": "behemoth|tarrasque|mimic|beholder|mind flayer|owlbear|displacer beast|gelatinous cube|hobgoblin|bugbear|gnoll",
        "7": "cockatrice|wyvern|drake|lindworm|jabberwocky|bandersnatch|púka|brownie|boggart|nuckelavee|roc"
      }
    },
    {
      "id": "kr3_jat_jatek_konzol_gyarto",
      "group": "jatekos",
      "topicTag": "gaming",
      "style": "concrete",
      "prompt": "Játékkonzol",
      "hint": "Pl. PlayStation 5, Nintendo Switch, Xbox, Game Boy",
      "person": false,
      "wikiHints": [
        "játékkonzol",
        "kézikonzol",
        "gaming",
        "hardver"
      ],
      "enWikiHints": [
        "video game console",
        "handheld console",
        "gaming hardware"
      ],
      "tiers": {
        "1": "PlayStation 5|PlayStation 4|PlayStation 3|PlayStation 2|PlayStation 1|Nintendo Switch|Xbox|Xbox 360|Xbox One|Game Boy|Wii",
        "2": "Xbox Series X|Xbox Series S|Nintendo DS|Nintendo 3DS|PSP|PlayStation Vita|NES|SNES|Nintendo 64|GameCube|Wii U",
        "3": "Steam Deck|Sega Mega Drive|Sega Genesis|Sega Saturn|Sega Dreamcast|Game Boy Advance|Game Boy Color|Atari 2600|ROG Ally|Lenovo Legion Go|Nintendo Switch Lite",
        "4": "Nintendo Switch OLED|PlayStation Portal|Atari 5200|Atari 7800|Sega Master System|Sega Game Gear|Neo Geo|TurboGrafx-16|3DO|Phillips CD-i|Jaguar",
        "5": "Analogue Pocket|Playdate|Ouya|Virtual Boy|Intellivision|ColecoVision|Commodore 64|Amiga CD32|Magnavox Odyssey|WonderSwan|Lynx",
        "6": "PS4 Pro|PS5 Slim|PS5 Pro|Xbox One X|Xbox One S|New Nintendo 3DS|DSi|DS Lite|Game Boy Micro|Game Boy Pocket|PSP Go",
        "7": "Neo Geo Pocket|PC Engine|FM Towns Marty|Pippin|N-Gage|GP2X|Pandora|Evercade|Retroid Pocket|Anbernic|MiSTer"
      }
    },
    {
      "id": "jat_strand",
      "group": "jatekos",
      "topicTag": "beach",
      "style": "creative",
      "prompt": "Dolog, amit mindig magaddal viszel a strandra",
      "hint": "Pl. törölköző, naptej, játék vagy ennivaló",
      "person": false,
      "basic": true,
      "wikiHints": [
        "strand",
        "furdo",
        "nyaralas",
        "uszoda",
        "vizisport",
        "napozas",
        "kemping",
        "naptej",
        "torolkozo",
        "gumimatrac",
        "strandlabda"
      ],
      "tiers": {
        "1": "Törölköző|Naptej|Fürdőruha|Papucs|Napszemüveg|Víz|Napernyő",
        "2": "Lángos|Gumimatrac|Strandtáska|Szalmakalap|Baseballsapka|Vízilabda|Strandlabda|Úszógumi|Pénztárca|Telefon|Fülhallgató|Könyv",
        "3": "Hűtőtáska|Szendvics|Dinnye|Palackos víz|Sör|Úszószemüveg|Búvárszemüveg|Búvárpipa|Uszony|Karúszó|Pokróc|Pléd|Polifoam|Strandpapucs|Keresztrejtvény|Kártya",
        "4": "Powerbank|Külső akkumulátor|Napozás utáni krém|Ajakír|Hajgumi|Fésű|Váltóruha|Nedves törlőkendő|Papírzsebkendő|Vízipisztoly|Frizbi|Tollaslabda|Ütő|Hordozható hangszóró|Jégakku",
        "5": "Felfújható flamingó|Felfújható unikornis|Sup|SUP deszka|Vízálló tok|Füldugó|Orrdugó|Fejpánt|Úszósapka|Bikini|Úszónadrág|Párna|Felfújható párna|Sátor|Strandsátor|Ponyva|Kempingszék|Nyugágy",
        "6": "Hőmérő|Rovarriasztó|Szúnyogriasztó|Sebtapasz|Kéztörlő|Szövettáska|Kártyapakli|UNO|Búvármaszk|Vízisport cipő|Vízipipa|Gyümölcs|Szőlő|Barack|Kukorica|Főtt kukorica|Jégkrém|Hűsítő spray|Termálvizes spray",
        "7": "Bóják|Mentőmellény|Vízhatlan táska|Dry bag|Lábszivattyú|Kézi pumpa|Homokozó szett|Szappanbuborék|Vödör|Lapát|Vízi foci|Röplabda|Strandtenisz|Sakk|Mágneses sakk|E-könyv olvasó|Kindle|Polaroid kamera|Kulacs|Termosz|Jégkocka|Jeges tea|Hűtőspray|Szemcsepp|Napkalap|Kendő|Pareo|Strandkendő|Kaftán|Övtáska"
      },
      "aliases": {
        "torolkozo": "Törölköző",
        "torcsi": "Törölköző",
        "napolaj": "Naptej",
        "napvedo": "Naptej",
        "matrac": "Gumimatrac",
        "flamingo": "Felfújható flamingó",
        "bubi": "Szappanbuborék",
        "uno": "UNO",
        "telcsi": "Telefon",
        "mobil": "Telefon",
        "kaja": "Szendvics",
        "fles": "Palackos víz",
        "flipflop": "Strandpapucs",
        "vizhatlan tok": "Vízálló tok",
        "fustolo": "Szúnyogriasztó"
      }
    },
    {
      "id": "krn_jat_hires_konyves_foszereplo",
      "group": "jatekos",
      "topicTag": "film",
      "style": "concrete",
      "prompt": "Híres könyves főszereplő",
      "hint": "Pl. regényekből ismert karakter, aki köré az egész történet épül",
      "person": false,
      "wikiHints": [
        "konyv",
        "foszereplo",
        "regeny",
        "harry potter",
        "sherlock holmes",
        "irodalom"
      ],
      "enWikiHints": [
        "literary character",
        "protagonist",
        "novel",
        "fiction",
        "classic book"
      ],
      "tiers": {
        "1": "Harry Potter|Sherlock Holmes|Frodó|Kis herceg|Drakula|Micimackó",
        "2": "Hermione Granger|Ron Weasley|Bilbó|Matilda|Pippi Harisnyanadrág|Pán Péter",
        "3": "Don Quijote|Monte Cristo grófja|D'Artagnan|Oliver Twist|Robinson Crusoe|Gulliver",
        "4": "Elizabeth Bennet|Jane Eyre|Katniss Everdeen|Percy Jackson|Geralt|Frankenstein",
        "5": "Bűnös Raszkolnyikov|Anna Karenina|Jay Gatsby|Holden Caulfield|Jean Valjean|Javert",
        "6": "Nyilas Misi|Boka János|Nemecsek Ernő|Bornemissza Gergely|Tímár Mihály|Bánk bán",
        "7": "Jekyll doktor|Dorian Gray|Huckleberry Finn|Tom Sawyer|Mowgli|Alice|Aladdin|Pinokkió"
      },
      "aliases": {
        "harry": "Harry Potter",
        "sherlock": "Sherlock Holmes",
        "nemecsek": "Nemecsek Ernő",
        "a kis herceg": "Kis herceg",
        "bilbó zsákos": "Bilbó"
      }
    },
    {
      "id": "krn_jat_egyszavas_etel_vagy_ital_ami_o_r",
      "group": "jatekos",
      "topicTag": "wordplay",
      "style": "creative",
      "prompt": "Egyszavas étel vagy ital, ami O-ra vagy Ó-ra végződik",
      "hint": "Pl. olyan étel vagy ital, aminek az utolsó betűje O vagy Ó",
      "person": false,
      "wikiHints": [
        "etel",
        "ital",
        "szoveg",
        "o betu",
        "kakaó",
        "lecsó"
      ],
      "enWikiHints": [],
      "tiers": {
        "1": "kakaó|lecsó|fánkó|túró|rizottó|avokádó|mangó",
        "2": "pesto|burrito|taco|nacho|espresso|cappuccino|kóró",
        "3": "gulyásleves-gombóc|cordon|sajtkrém|tiramisu|dió|mogyoró|somlói",
        "4": "ketchup|saláta|marcipán|karfiol|fűszer|paprika|paradicsom",
        "5": "kakaópor|fűszerpaprika|kávé|spenót|padlizsán|brokkoli|zeller",
        "6": "krumplis|lángos|palacsinta|sztrapacska|tészta|pizza|hamburger",
        "7": "fokhagyma|vöröshagyma|uborka|cukkini|retek|cékla|szőlő"
      },
      "aliases": {
        "avokado": "avokádó",
        "mango": "mangó",
        "dio": "dió",
        "mogyoro": "mogyoró"
      }
    },
    {
      "id": "krn_jat_europai_foci_topcsapat_aminek_va",
      "group": "jatekos",
      "topicTag": "sport",
      "style": "creative",
      "prompt": "Európai foci topcsapat, aminek van piros a címerében",
      "hint": "Pl. nagy európai futballklub, amelynek logójában szerepel a piros szín",
      "person": false,
      "wikiHints": [
        "foci",
        "futballklub",
        "cimer",
        "liverpool",
        "bayern munchen",
        "arsenal",
        "barcelona"
      ],
      "enWikiHints": [
        "football club",
        "red crest",
        "liverpool",
        "bayern munich",
        "arsenal",
        "barcelona"
      ],
      "tiers": {
        "1": "Liverpool|Arsenal|Manchester United|Bayern München|FC Barcelona|AC Milan|Ajax",
        "2": "Atlético Madrid|PSV|Benfica|AS Roma|Sevilla|PSG|Bayer Leverkusen",
        "3": "RB Leipzig|Lyon|AS Monaco|Galatasaray|Feyenoord|Athletic Bilbao|Spartak Moszkva",
        "4": "Slavia Praha|Crvena zvezda|Olympiakosz|Nottingham Forest|Crystal Palace|Brentford|Bologna",
        "5": "Stuttgart|Mainz|Freiburg|Eintracht Frankfurt|AZ Alkmaar|Girona|Real Mallorca",
        "6": "Standard Liège|Basel|Young Boys|Salzburg|Braga|Sporting|CSZKA Moszkva",
        "7": "Osasuna|Rayo Vallecano|Getafe|Celta Vigo|Torino|Genoa|Southampton|Middlesbrough"
      },
      "aliases": {
        "barca": "FC Barcelona",
        "bayern": "Bayern München",
        "mu": "Manchester United",
        "man utd": "Manchester United",
        "atletico": "Atlético Madrid",
        "milan": "AC Milan"
      }
    },
    {
      "id": "krn_jat_testresz_ami_allatoknak_van_embe",
      "group": "jatekos",
      "topicTag": "body",
      "style": "creative",
      "prompt": "Testrész, ami állatoknak van, embernek nincs",
      "hint": "Pl. szárny, pata, uszony, szarv vagy más állati testrész",
      "person": false,
      "wikiHints": [
        "testresz",
        "allat",
        "farok",
        "szarny",
        "pata",
        "uszony"
      ],
      "enWikiHints": [
        "animal anatomy",
        "tail",
        "wing",
        "hoof",
        "fin",
        "antler"
      ],
      "tiers": {
        "1": "farok|szárny|pata|szarv|uszony|csőr|kopoltyú",
        "2": "mancs|karom|toll|pikkely|csáp|bajuszszál|ormány",
        "3": "agancs|púpok|taréj|páncél|tüske|sörény|úszóhártya",
        "4": "méregfog|fullánk|kopoltyúfedő|hólyag|oldalvonal|csörgő|szívókorong",
        "5": "kérődző gyomor|tojócső|pofazacskó|erszény|tapogató|páncéllemez|bőrvitorla",
        "6": "sarkantyú|faroktoll|melluszony|hátuszony|farokuszony|toka|csülök",
        "7": "rákolló|rostrum|baleen|szarucsőr|harmadik szemhéj|szagrés|bőrlebeny"
      },
      "aliases": {
        "púp": "púpok",
        "csőrös": "csőr",
        "uszonyok": "uszony",
        "karmok": "karom"
      }
    },
    {
      "id": "krn_jat_testresz_amibol_pontosan_ketto_v",
      "group": "jatekos",
      "topicTag": "body",
      "style": "creative",
      "prompt": "Testrész, amiből pontosan kettő van az embernek",
      "hint": "Pl. páros szerv vagy végtag az emberi testben",
      "person": false,
      "wikiHints": [
        "testresz",
        "paros szerv",
        "szem",
        "ful",
        "kez",
        "lab",
        "tudo"
      ],
      "enWikiHints": [
        "human body",
        "paired organs",
        "eye",
        "ear",
        "hand",
        "lung"
      ],
      "tiers": {
        "1": "szem|fül|kéz|láb|kar|térd|könyök",
        "2": "váll|tüdő|vese|mell|orrlyuk|szemöldök|arc",
        "3": "csukló|boka|csípő|hónalj|lapocka|kulcscsont|comb",
        "4": "vádli|sípcsont|tenyér|talp|sarok|szemhéj|ajkak",
        "5": "hallójárat|dobhártya|petefészek|here|mellbimbó|halánték|bicepsz",
        "6": "tricepsz|szemgolyó|szaruhártya|pupilla|retinája|fülcimpa|farizom",
        "7": "mellékvese|petevezeték|mandula|arcüreg|kulcslyuk|combcsont|felkarcsont"
      },
      "aliases": {
        "vesék": "vese",
        "tüdők": "tüdő",
        "szemek": "szem",
        "fülek": "fül",
        "kezek": "kéz"
      }
    },
    {
      "id": "krn_jat_super_mario_szereplo",
      "group": "jatekos",
      "topicTag": "game",
      "style": "concrete",
      "prompt": "Super Mario-szereplő",
      "hint": "Pl. ismert karakter a Nintendo Super Mario játékaiból",
      "person": false,
      "wikiHints": [
        "super mario",
        "szereplo",
        "mario",
        "luigi",
        "peach",
        "bowser",
        "yoshi"
      ],
      "enWikiHints": [
        "super mario",
        "mario",
        "luigi",
        "bowser",
        "princess peach",
        "yoshi"
      ],
      "tiers": {
        "1": "Mario|Luigi|Princess Peach|Bowser|Yoshi|Toad|Wario",
        "2": "Waluigi|Donkey Kong|Daisy|Rosalina|Bowser Jr.|Goomba|Koopa Troopa",
        "3": "Shy Guy|Boo|Toadette|Birdo|Lakitu|Bob-omb|Chain Chomp",
        "4": "Piranha Plant|Diddy Kong|Pauline|Kamek|Dry Bones|Bullet Bill|Thwomp",
        "5": "Hammer Bro|Wiggler|Blooper|Cheep Cheep|Magikoopa|King Boo|Petey Piranha",
        "6": "Geno|Mallow|Captain Toad|Nabbit|Monty Mole|Spike|Pokey",
        "7": "Cappy|Luma|Fawful|Professor E. Gadd|Tatanga|Wart|Birdo Jr."
      },
      "aliases": {
        "peach": "Princess Peach",
        "dk": "Donkey Kong",
        "koopa": "Koopa Troopa",
        "bowser junior": "Bowser Jr."
      }
    },
    {
      "id": "krn_jat_logia_vegzodesu_tudomanyag",
      "group": "jatekos",
      "topicTag": "wordplay",
      "style": "creative",
      "prompt": "-lógia végződésű tudományág",
      "hint": "Pl. biológia, pszichológia vagy bármilyen más -lógia végű tudomány",
      "person": false,
      "wikiHints": [
        "logia",
        "tudomanyag",
        "biologia",
        "pszichologia",
        "geologia",
        "szociologia"
      ],
      "enWikiHints": [
        "ology",
        "science",
        "biology",
        "psychology",
        "geology",
        "sociology"
      ],
      "tiers": {
        "1": "biológia|pszichológia|geológia|szociológia|technológia|ökológia|archeológia",
        "2": "kardiológia|neurológia|bőrgyógyászat|radiológia|urológia|onkológia|meteorológia",
        "3": "antropológia|mitológia|teológia|zoológia|kriminológia|pedagógia|fiziológia",
        "4": "immunológia|endokrinológia|gasztroenterológia|patológia|toxikológia|hematológia|reumatológia",
        "5": "kronológia|genealógia|etimológia|fonológia|morfológia|szemiológia|klimatológia",
        "6": "szeizmológia|vulkanológia|paleontológia|entomológia|ornitológia|ichtiológia|herpetológia",
        "7": "mikológia|bakteriológia|virológia|parazitológia|citológia|hisztológia|embriológia"
      },
      "aliases": {
        "archeologia": "archeológia",
        "biologia": "biológia",
        "pszichologia": "pszichológia",
        "geologia": "geológia"
      }
    },
    {
      "id": "krn_jat_valami_ami_repul_de_nincs_szarny",
      "group": "jatekos",
      "topicTag": "wordplay",
      "style": "creative",
      "prompt": "Valami, ami repül, de nincs szárnya",
      "hint": "Pl. léghajó, rakéta, labda vagy átvitt értelemben repülő dolog",
      "person": false,
      "wikiHints": [
        "repul",
        "szarny nelkul",
        "raketa",
        "hologgomb",
        "felho",
        "labda"
      ],
      "enWikiHints": [
        "flies without wings",
        "rocket",
        "balloon",
        "cloud",
        "helicopter",
        "boomerang"
      ],
      "tiers": {
        "1": "hőlégballon|rakéta|helikopter|léggömb|frizbi|bumeráng|felhő",
        "2": "labda|nyíl|golyó|kő|papírsárkány|repülő csészealj|szappanbuborék",
        "3": "idő|drón|léghajó|zeppelín|ejtőernyő|pitypang|levél",
        "4": "hópehely|esőcsepp|füst|por|szikra|tűzijáték|meteor",
        "5": "üstökös|műhold|űrhajó|szél|kacsa|falevél|szalmaszál",
        "6": "kés|villa|fakanál|párna|hógolyó|tányér|tükörtojás",
        "7": "gondolat|pletyka|hír|évek|pénz|időjárás|porszem"
      },
      "aliases": {
        "lufi": "léggömb",
        "ballon": "hőlégballon",
        "ufo": "repülő csészealj",
        "zeppelin": "zeppelín"
      }
    },
    {
      "id": "krn_jat_horrorfilm_amin_tenyleg_felnek_a",
      "group": "jatekos",
      "topicTag": "film",
      "style": "concrete",
      "prompt": "Horrorfilm, amin tényleg félnek az emberek",
      "hint": "Pl. híres rémisztő mozifilm vagy klasszikus horror",
      "person": false,
      "wikiHints": [
        "horrorfilm",
        "film",
        "felelem",
        "thriller",
        "mozi",
        "klasszikus"
      ],
      "enWikiHints": [
        "horror film",
        "scary movie",
        "thriller",
        "cinema"
      ],
      "tiers": {
        "1": "Az|Démonok között|A kör|Az ördögűző|Ragyogás|Sikoly|Fűrész|Halloween",
        "2": "Rémálom az Elm utcában|Atexasi láncfűrészes|Insidious|Paranormal Activity|Péntek 13.|Annabelle|Örökség",
        "3": "Fehér éjszakák|A csendes hely|Tűnj el!|Babadook|Sinister|Az apáca|Psycho|A nyolcadik utas: a Halál",
        "4": "A köd|Ideglelés|Fekete hattyú|Madarak|Poltergeist|Chucky|A sziklák szeme|Rec",
        "5": "Hívatlanok|A bárányok hallgatnak|A dolog|A légy|Más világ|A falu|Végállomás|Martyrs",
        "6": "Kísértetház|Tükrök|A sötétség|A rítus|Omen|Suspiria|Nosferatu|Midsommar",
        "7": "A boszorkány|Különös kegyetlenség|Kocka|Bőrömben élek|Széttörve|Mi|A világítótorony"
      },
      "aliases": {
        "it": "Az",
        "conjuring": "Démonok között",
        "the ring": "A kör",
        "exorcist": "Az ördögűző",
        "saw": "Fűrész",
        "scream": "Sikoly",
        "alien": "A nyolcadik utas: a Halál"
      }
    },
    {
      "id": "krn_jat_fegyver_amit_eldobnak_vagy_kilon",
      "group": "jatekos",
      "topicTag": "history",
      "style": "creative",
      "prompt": "Fegyver, amit eldobnak vagy kilőnek (de nem lőfegyver)",
      "hint": "Pl. íj, dárda, bumeráng vagy régi ostromfegyver",
      "person": false,
      "wikiHints": [
        "fegyver",
        "dobofegyver",
        "ij",
        "darda",
        "bumerang",
        "tortenelem"
      ],
      "enWikiHints": [
        "thrown weapon",
        "bow",
        "spear",
        "boomerang",
        "projectile weapon"
      ],
      "tiers": {
        "1": "Íj|Nyíl|Dárda|Bumeráng|Parittya|Csúzli|Dobókés|Dobócsillag",
        "2": "Gerely|Számszeríj|Szigony|Fúvócső|Tomahawk|Gránát|Katapult|Balliszta",
        "3": "Suriken|Bola|Dobóbalta|Dobódárda|Lándzsa|Hajítógép|Kézigránát|Molotov-koktél",
        "4": "Trebucset|Mangonel|Onager|Követ|Dobókorong|Harpun|Szigonyvető|Vessző",
        "5": "Buzogány dobó|Dobótőr|Fáklya|Füstgránát|Villanógránát|Könnygázgránát|Bozótvágó dobó",
        "6": "Pilum|Fransiska|Angon|Atlatl|Chakram|Kunai|Kézicsillag|Dobókések",
        "7": "Plumbata|Böjtös|Csúzligolyó|Ólomgolyó|Számszeríjvessző|Nyílvessző"
      },
      "aliases": {
        "shuriken": "Suriken",
        "nyil": "Nyíl",
        "szamszerij": "Számszeríj",
        "trebuchet": "Trebucset",
        "molotov": "Molotov-koktél"
      }
    },
    {
      "id": "krn_jat_legalabb_7_betus_allatnev",
      "group": "jatekos",
      "topicTag": "wordplay",
      "style": "creative",
      "prompt": "Legalább 7 betűs állatnév",
      "hint": "Pl. elefánt, oroszlán, krokodil vagy hosszabb állatnév",
      "person": false,
      "wikiHints": [
        "allat",
        "allatnev",
        "hosszu",
        "betu",
        "szokitalalos",
        "biologia"
      ],
      "enWikiHints": [
        "animal name",
        "long word",
        "zoology",
        "wildlife"
      ],
      "tiers": {
        "1": "Elefánt|Oroszlán|Krokodil|Orrszarvú|Vaddisznó|Sündisznó|Pingvin|Kenguru",
        "2": "Csimpánz|Flamingó|Kamelon|Kaméleon|Hódpatkány|Denevér|Gepárd|Leopárd",
        "3": "Jegesmedve|Barnamedve|Víziló|Gólya|Pelikán|Harkály|Szarvas",
        "4": "Tarantula|Skorpió|Szitakötő|Selyemhernyó|Fecskefarok|Katicabogár|Cserebogár|Sáska",
        "5": "Anakonda|Királykobra|Aligátor|Marmot|Hangyász|Tatu|Kacsacsőrű emlős|Tengerimalac",
        "6": "Tengericsillag|Polip|Medúza|Szarvasbogár|Imádkozósáska|Kék bálna|Bálnacápa|Kardszárnyú",
        "7": "Sivatagi róka|Sarki róka|Keresztespók|Fekete özvegy|Csörgőkígyó|Vörös panda|Óriáspanda"
      },
      "aliases": {
        "kameleon": "Kaméleon",
        "pelikan": "Pelikán",
        "katica": "Katicabogár",
        "panda": "Óriáspanda"
      }
    },
    {
      "id": "krn_jat_konyv_amibol_hires_film_keszult",
      "group": "jatekos",
      "topicTag": "film",
      "style": "creative",
      "prompt": "Könyv, amiből híres film készült",
      "hint": "Pl. Harry Potter, A Gyűrűk Ura, A Keresztapa vagy Egri csillagok",
      "person": false,
      "wikiHints": [
        "konyv",
        "film",
        "adaptacio",
        "regeny",
        "irodalom",
        "mozi"
      ],
      "enWikiHints": [
        "book to film",
        "novel adaptation",
        "movie",
        "literature"
      ],
      "tiers": {
        "1": "Harry Potter|A Gyűrűk Ura|A hobbit|A Keresztapa|Alkonyat|Az éhezők viadala|Egri csillagok|A Pál utcai fiúk",
        "2": "Dűne|Jurassic Park|A Da Vinci-kód|A bárányok hallgatnak|Forrest Gump|Ragyogás|Az|A remény rabjai",
        "3": "Harcosok klubja|A nagy Gatsby|Büszkeség és balítélet|Frankenstein|Drakula|Sherlock Holmes|James Bond",
        "4": "Narnia krónikái|Az útvesztő|A beavatott|Hét év Tibetben|A zongorista|A bolygó neve: Halál|Amerikai psycho",
        "5": "A kőszívű ember fiai|Az arany ember|Légy jó mindhalálig|Abigél|Tüskevár|Kincskereső kisködmön|A tizedes meg a többiek",
        "6": "Tűz és jég dala|A csillagainkban a hiba|Holtodiglan|A lány a vonaton|Szürke ötven árnyalata|A kód|A Marsi",
        "7": "Szárnyas fejvadász|Mechanikus narancs|Száll a kakukk fészkére|Vérző olaj|Nem vénnek való vidék|Viharsziget"
      },
      "aliases": {
        "lotr": "A Gyűrűk Ura",
        "gyuruk ura": "A Gyűrűk Ura",
        "pal utcai": "A Pál utcai fiúk",
        "godfather": "A Keresztapa",
        "fight club": "Harcosok klubja",
        "twilight": "Alkonyat"
      }
    },
    {
      "id": "krn_jat_ismert_anime_sorozat",
      "group": "jatekos",
      "topicTag": "film",
      "style": "concrete",
      "prompt": "Ismert anime-sorozat",
      "hint": "Pl. japán animációs sorozat, mint a Naruto vagy a Dragon Ball",
      "person": false,
      "wikiHints": [
        "anime",
        "manga",
        "japan",
        "sorozat",
        "animacio"
      ],
      "enWikiHints": [
        "anime",
        "manga",
        "japanese animation",
        "tv series"
      ],
      "tiers": {
        "1": "Naruto|Dragon Ball|One Piece|Pokémon|Death Note|Attack on Titan|Sailor Moon|Yu-Gi-Oh!",
        "2": "Demon Slayer|My Hero Academia|Jujutsu Kaisen|Fullmetal Alchemist|Bleach|Tokyo Ghoul|One Punch Man|Hunter x Hunter",
        "3": "Sword Art Online|Fairy Tail|JoJo's Bizarre Adventure|Neon Genesis Evangelion|Cowboy Bebop|Digimon|Inuyasha|Chainsaw Man",
        "4": "Spy x Family|Haikyuu!!|Steins;Gate|Code Geass|Mob Psycho 100|Black Clover|Vinland Saga|Tokyo Revengers",
        "5": "Dr. Stone|The Promised Neverland|Assassination Classroom|Akame ga Kill|Seven Deadly Sins|Kaguya-sama|Violet Evergarden",
        "6": "Berserk|Monster|Gintama|Samurai Champloo|Gurren Lagann|Toradora!|Clannad|Your Lie in April",
        "7": "Baki|Hajime no Ippo|Rurouni Kenshin|Parasyte|Erased|Made in Abyss|Frieren|Solo Leveling"
      },
      "aliases": {
        "dbz": "Dragon Ball",
        "aot": "Attack on Titan",
        "fma": "Fullmetal Alchemist",
        "opm": "One Punch Man",
        "sao": "Sword Art Online",
        "mha": "My Hero Academia"
      }
    },
    {
      "id": "krn_jat_beallitas_amit_egy_videojatek_me",
      "group": "jatekos",
      "topicTag": "game",
      "style": "creative",
      "prompt": "Beállítás, amit egy videójáték menüjében állítasz",
      "hint": "Pl. hangerő, nehézségi szint, felbontás vagy irányítás",
      "person": false,
      "wikiHints": [
        "videojatek",
        "menu",
        "beallitas",
        "grafika",
        "hangero",
        "iranyitas"
      ],
      "enWikiHints": [
        "video game settings",
        "graphics",
        "audio",
        "controls",
        "difficulty"
      ],
      "tiers": {
        "1": "Hangerő|Nehézségi szint|Felbontás|Grafika|Nyelv|Felirat|Fényerő|Irányítás",
        "2": "Egér érzékenység|Zene hangereje|Teljes képernyő|FPS limit|Billentyűzetkiosztás|Képarány|VSync|Némítás",
        "3": "Árnyékok minősége|Textúra minőség|Élsimítás|Színvak mód|Rezgés|Autómatikus mentés|Kontraszt|Gamma",
        "4": "Látószög|Kamera érzékenység|Y-tengely megfordítása|Célzássegítés|Effektek hangereje|Beszéd hangereje|HUD mérete",
        "5": "Ray tracing|DLSS|Motion blur|Mélységélesség|Részecskék minősége|Képernyőváltás|Szerverválasztás|Hangkimenet",
        "6": "Kontroller gombkiosztás|Holtzóna|Pufferelés|Hálózati beállítások|Keresztplatformos játék|Képfrissítés|Ablakos mód",
        "7": "Anizotróp szűrés|Környezeti elzáródás|Sugárkövetés|Képélesítés|Műfaj szűrő|Szülői felügyelet|Adatvédelem"
      },
      "aliases": {
        "hang": "Hangerő",
        "nehezseg": "Nehézségi szint",
        "fov": "Látószög",
        "sens": "Egér érzékenység",
        "aa": "Élsimítás",
        "fullscreen": "Teljes képernyő"
      }
    },
    {
      "id": "krn_jat_valami_aminek_pisztoly_van_a_nev",
      "group": "jatekos",
      "topicTag": "wordplay",
      "style": "creative",
      "prompt": "Valami, aminek 'pisztoly' van a nevében, de nem fegyver",
      "hint": "Pl. ragasztópisztoly, vízipisztoly vagy szögbelövő pisztoly",
      "person": false,
      "wikiHints": [
        "pisztoly",
        "szerszam",
        "jatek",
        "konyha",
        "szojatek",
        "nev"
      ],
      "enWikiHints": [
        "glue gun",
        "water gun",
        "hair dryer",
        "heat gun",
        "wordplay"
      ],
      "tiers": {
        "1": "Vízipisztoly|Ragasztópisztoly|Hőlégpisztoly|Festékszóró pisztoly|Szögbelövő pisztoly|Tankolópisztoly",
        "2": "Lázmérő pisztoly|Hőmérő pisztoly|Masszázspisztoly|Habpisztoly|Kinyomópisztoly|Szilikonpisztoly",
        "3": "Szappanhab pisztoly|Buborékpisztoly|Karamellizáló pisztoly|Légpisztoly|Fújtató pisztoly|Magasnyomású pisztoly",
        "4": "Tűzőpisztoly|Szegecselő pisztoly|Forrasztópisztoly|Fényképező pisztoly|Árcímkéző pisztoly|Címkéző pisztoly",
        "5": "Zacskózáró pisztoly|Homokfúvó pisztoly|Viaszpisztoly|Gőzpisztoly|Sűrített levegős pisztoly|Öntözőpisztoly",
        "6": "Tészta kinyomó pisztoly|Habkinyomó pisztoly|Krémpisztoly|Gyantapisztoly|Fűszerpisztoly|Zsírzópisztoly",
        "7": "Plazmapisztoly|Fúvópisztoly|Porpisztoly|Légfúvó pisztoly|Ütvefúró pisztoly|Tüzelőpisztoly"
      },
      "aliases": {
        "ragaszto": "Ragasztópisztoly",
        "vizipisztoly": "Vízipisztoly",
        "holeg": "Hőlégpisztoly",
        "festekszoro": "Festékszóró pisztoly",
        "szilikon": "Szilikonpisztoly"
      }
    },
    {
      "id": "krn_jat_orszag_aminek_a_neveben_nincs_a",
      "group": "jatekos",
      "topicTag": "wordplay",
      "style": "creative",
      "prompt": "Ország, aminek a nevében nincs A betű",
      "hint": "Pl. Örményország? Nem, abban van. Próbáld: Lengyelország? Nézz bele jól!",
      "person": false,
      "wikiHints": [
        "orszag",
        "szojatek",
        "betu",
        "foldrajz",
        "terkep"
      ],
      "enWikiHints": [
        "country",
        "wordplay",
        "letter",
        "geography"
      ],
      "tiers": {
        "1": "Görögország|Egyiptom|Mexikó|Peru|Chile|Fiji|Kuba|Törökország",
        "2": "Ciprus|Belize|Bhután|Brunei|Kongó",
        "3": "Csehország|Írország|Izrael|Kuvait? Nem|Lengyelország|Macedónia? Nem|Montenegró|Norvégia? Nem",
        "4": "Oroszország|Svédország|Svájc? Nem|Togo|Tuvalu|Üzbegisztán? Nem|Yemen|Jemen",
        "5": "Belorusz|Dzsibuti|Ecuador? Nem|Etiópia? Nem|Fülöp-szigetek|Közép-Afrika? Nem|Lesotho|Liechtenstein",
        "6": "Luxemburg|Mikronézia? Nem|Nauru|Niger|Omán? Nem|Pálau? Nem|Puerto Rico|Szingapúr? Nem",
        "7": "Szlovénia? Nem|Szomália? Nem|Szíria? Nem|Tádzsikisztán? Nem|Türkmenisztán? Nem|Új-Zéland? Nem|Uruguay? Nem"
      },
      "aliases": {
        "cseh": "Csehország",
        "gorog": "Görögország",
        "orosz": "Oroszország",
        "sved": "Svédország",
        "lengyel": "Lengyelország",
        "torok": "Törökország"
      }
    },
    {
      "id": "krn_jat_funkcio_vagy_gomb_a_tiktokon",
      "group": "jatekos",
      "topicTag": "tech",
      "style": "concrete",
      "prompt": "Funkció vagy gomb a TikTokon",
      "hint": "Pl. Like, Megosztás, Duett, Live vagy Követés gomb",
      "person": false,
      "wikiHints": [
        "tiktok",
        "funkcio",
        "gomb",
        "kozossegi media",
        "alkalmazas",
        "mobil"
      ],
      "enWikiHints": [
        "tiktok",
        "social media",
        "app feature",
        "button",
        "video app"
      ],
      "tiers": {
        "1": "Like|Megosztás|Komment|Követés|For You|Keresés|Feltöltés",
        "2": "Kedvencek|Könyvjelző|Live|Duett|Stitch|Hang|Profil",
        "3": "Bejövő üzenetek|Sztori|Filter|Effekt|Szöveg hozzáadása|Matrica|Időzítő|Sebesség",
        "4": "Újraküldés|Jelentés|Nem érdekel|Letöltés|Felirat|Hangalámondás|Zöld háttér|Vágás",
        "5": "Kijelölés|Lejátszási lista|Követsz|Ismerősök|Felfedezés|Értesítések|Beállítások|Sötét mód",
        "6": "Kamerafordítás|Vaku|Szépségfilter|Mérés|Válasz videóval|Kérdések és válaszok|Ajándékküldés|Érme",
        "7": "Képernyőidő-kezelés|Rövidített link|QR-kód|Előzmények|Piszkozat|Kép-a-képben|Automatikus görgetés|Témakörök"
      },
      "aliases": {
        "lajk": "Like",
        "like": "Like",
        "fyp": "For You",
        "follow": "Követés",
        "repost": "Újraküldés",
        "comment": "Komment"
      }
    },
    {
      "id": "krn_jat_allat_aminek_a_neve_ket_masik_al",
      "group": "jatekos",
      "topicTag": "wordplay",
      "style": "creative",
      "prompt": "Állat, aminek a neve két másik állatból vagy szóból áll",
      "hint": "Pl. lóhangya, tengerimalac, jegesmedve, vízibivaly",
      "person": false,
      "wikiHints": [
        "osszetett szo",
        "allatnev",
        "szokincs",
        "szovicc",
        "allat",
        "nyelv"
      ],
      "enWikiHints": [
        "compound word",
        "animal name",
        "wordplay",
        "portmanteau"
      ],
      "tiers": {
        "1": "Tengerimalac|Jegesmedve|Víziló|Orrszarvú|Csikóhal|Farkaskutya|Sündisznó",
        "2": "Lóhangya|Kutyacápa|Tigrispiton|Tigriscápa|Macskabagoly|Katicabogár|Sáskarák",
        "3": "Farkaspók|Vadmacska|Vadkan|Vaddisznó|Háziállat|Juhászkutya|Zsiráfnyakú gazella|Kenguru",
        "4": "Elefántfóka|Rozmár|Tengeriuborka|Tengericsillag|Fűrészes cápa|Kalapácscápa|Bikacápa|Rókacápa",
        "5": "Bivalybogár|Szarvasbogár|Orrszarvúbogár|Szitakötő|Pókmajom|Hangyászsün|Vízibivaly|Vízisikló",
        "6": "Krokodilcápa|Páviánmajom|Mókusmajom|Rókakutya|Farkasnyuszi|Szamárpingvin|Királypingvin|Kakasfácán",
        "7": "Gólyahír|Hattyú|Medvefóka|Leopárdfóka|Tigrisbálna|Kardhal|Repülőhal|Kőhal"
      },
      "aliases": {
        "vizilo": "Víziló",
        "orrszarvu": "Orrszarvú",
        "tengerimalac": "Tengerimalac",
        "jegesmedve": "Jegesmedve",
        "sundiszno": "Sündisznó",
        "csikohal": "Csikóhal"
      }
    },
    {
      "id": "krn_jat_nagyon_gyors_allat",
      "group": "jatekos",
      "topicTag": "animal",
      "style": "creative",
      "prompt": "Nagyon gyors állat",
      "hint": "Pl. gepárd, vándorsólyom, antilop, kardhal vagy ló",
      "person": false,
      "wikiHints": [
        "gyors allat",
        "gepard",
        "vandorsolyom",
        "antilop",
        "kardhal",
        "sebesseg"
      ],
      "enWikiHints": [
        "fastest animal",
        "cheetah",
        "peregrine falcon",
        "sailfish",
        "pronghorn"
      ],
      "tiers": {
        "1": "Gepárd|Vándorsólyom|Oroszlán|Tigris|Ló|Agár|Kardhal",
        "2": "Antilop|Gazella|Szirti sas|Fecske|Delfin|Farkas|Nyúl",
        "3": "Villásszarvú antilop|Vitorláshal|Kék cápa|Makócápa|Strucc|Emu|Kenguru|Zebra",
        "4": "Puma|Jaguár|Leopárd|Prérifarkas|Róka|Vaddisznó|Szarvas|Vadászkutya",
        "5": "Szitakötő|Méh|Kolibri|Sarlósfecske|Albatrosz|Fregattmadár|Fekete marlin|Kék tonhal",
        "6": "Kojot|Afrikai vadkutya|Wapiti|Gnú|Impala|Gepárdkölyök|Tengeri oroszlán|Gyilkos bálna",
        "7": "Vándorgalamb|Süvöltő|Mantis rák|Csótány|Ugróegér|Ugrópók|Vörös óriáskenguru|Párduc"
      },
      "aliases": {
        "gepard": "Gepárd",
        "solyom": "Vándorsólyom",
        "agar": "Agár",
        "strucc": "Strucc",
        "kardhal": "Kardhal",
        "kolibri": "Kolibri"
      }
    },
    {
      "id": "krn_jat_csikos_emlosallat",
      "group": "jatekos",
      "topicTag": "animal",
      "style": "creative",
      "prompt": "Csíkos emlősállat",
      "hint": "Pl. zebra, tigris, borz, mosómedve vagy bűzösborz",
      "person": false,
      "wikiHints": [
        "csikos allat",
        "emlos",
        "zebra",
        "tigris",
        "borz",
        "mosomedve"
      ],
      "enWikiHints": [
        "striped mammal",
        "zebra",
        "tiger",
        "badger",
        "chipmunk"
      ],
      "tiers": {
        "1": "Zebra|Tigris|Csíkos mókus|Borz|Bűzösborz|Mosómedve|Okapi",
        "2": "Csíkos hiéna|Csíkos macska|Tasmán tigris|Bongó|Kudu|Földimalac|Vadmalac",
        "3": "Csíkos delfin|Csíkos mongúz|Szibériai tigris|Bengáli tigris|Szumátrai tigris|Fehér tigris|Cirmos macska|Zebradolf",
        "4": "Csíkos görény|Csíkos egér|Csíkos hörcsög|Csíkos nyúl|Csíkos patkány|Csíkos pézsmapocok|Csíkos mókusmajom|Gyűrűsfarkú maki",
        "5": "Szirtiborz|Mézborz|Csíkos manguszta|Zebrakáka|Kafferbivaly|Sivatagi cickány|Szarvasmarha csíkos|Vaddisznó malac",
        "6": "Bütykös disznó|Kékduiker|Nyalá|Eland|Sávos manguszta|Sávos kutyahal|Fehér-csíkos delfin|Vörös panda",
        "7": "Kínai borz|Amerikai borz|Csíkos tenrek|Csíkos oposszum|Zebranyúl|Csíkos denevér|Csíkos bálna|Csíkos róka"
      },
      "aliases": {
        "zebra": "Zebra",
        "tigris": "Tigris",
        "borz": "Borz",
        "okapi": "Okapi",
        "maki": "Gyűrűsfarkú maki",
        "skunk": "Bűzösborz"
      }
    },
    {
      "id": "krn_jat_allat_aminek_a_neveben_nincs_a_b",
      "group": "jatekos",
      "topicTag": "wordplay",
      "style": "creative",
      "prompt": "Állat, aminek a nevében nincs A betű",
      "hint": "Pl. ló, nyúl, őz, süni, pók, méh, gyík vagy pulyka nélkül",
      "person": false,
      "wikiHints": [
        "szokincs",
        "allat",
        "betu",
        "szovicc",
        "emlos",
        "madar"
      ],
      "enWikiHints": [
        "wordplay",
        "animal",
        "no letter a",
        "vocabulary"
      ],
      "tiers": {
        "1": "Ló|Nyúl|Őz|Pók|Méh|Gyík|Delfin",
        "2": "Sün|Egér|Veréb|Görény|Tengeri sün|Tigris|Süllő",
        "3": "Ökör|Ürge|Törpehörcsög|Csikó|Gődény|Vöcsök|Sügér",
        "4": "Bölény|Hód|Hörcsög|Pinty|Szúnyog|Ponty|Keszeg",
        "5": "Teknős|Kígyó|Bőregér|Póni|Sikló|Víziló|Keselyű",
        "6": "Hering|Ölyv|Gőte|Vércse|Szöcske|Tücsök|Dögkeselyű",
        "7": "Süvöltő|Bögöly|Zebu|Emu|Vörösbegy|Csőrgőkígyó|Mókus"
      },
      "aliases": {
        "lo": "Ló",
        "nyul": "Nyúl",
        "pok": "Pók",
        "delfin": "Delfin",
        "eger": "Egér",
        "teknos": "Teknős"
      }
    },
    {
      "id": "krn_jat_valami_amibe_erdemes_beleugrani",
      "group": "jatekos",
      "topicTag": "hobby",
      "style": "creative",
      "prompt": "Valami, amibe érdemes beleugrani",
      "hint": "Pl. medence, tenger, Balaton, friss ágy vagy egy jó üzlet",
      "person": false,
      "wikiHints": [
        "ugras",
        "medence",
        "tenger",
        "balaton",
        "agy",
        "kaland"
      ],
      "enWikiHints": [
        "jump in",
        "pool",
        "ocean",
        "bed",
        "opportunity"
      ],
      "tiers": {
        "1": "Medence|Tenger|Balaton|Ágy|Tó|Szénakazal|Folyó",
        "2": "Jakuzzi|Kád|Trambulin|Gumi vár|Ugrálóvár|Puha ágy|Szivacsgödör",
        "3": "Hó|Hókupac|Avar|Levélkupac|Homok|Gumimatrac|Habfürdő|Párnahalom",
        "4": "Új projekt|Vállalkozás|Kaland|Kapcsolat|Autó|Busz|Vonat|Metró",
        "5": "Tőzsde|Befektetés|Kriptovaluta|Jó üzlet|Akció|Leárazás|Nadrág|Ruha",
        "6": "Cipő|Papucs|Szandál|Pizsama|Fürdőruha|Búvárruha|Munka|Tanulás",
        "7": "Ismeretlen|Mély víz|Kockázat|Álomba|Szauna|Merülőmedence|Széles ágy|Kényelmes fotel"
      },
      "aliases": {
        "balaton": "Balaton",
        "medence": "Medence",
        "jakuzzi": "Jakuzzi",
        "trambulin": "Trambulin",
        "tenger": "Tenger",
        "agy": "Ágy"
      }
    },
    {
      "id": "krn_jat_valami_amit_egy_szallodai_szobab",
      "group": "jatekos",
      "topicTag": "travel",
      "style": "creative",
      "prompt": "Valami, amit egy szállodai szobából sokan elvisznek",
      "hint": "Pl. sampon, tusfürdő, papucs, toll, jegyzettömb vagy kávékapszula",
      "person": false,
      "wikiHints": [
        "szalloda",
        "hotel",
        "szoba",
        "sampon",
        "papucs",
        "torolkozo"
      ],
      "enWikiHints": [
        "hotel room",
        "amenities",
        "shampoo",
        "slippers",
        "towel"
      ],
      "tiers": {
        "1": "Sampon|Tusfürdő|Szappan|Papucs|Toll|Jegyzettömb|Kávékapszula",
        "2": "Teafilter|Cukor|Tejszínpor|Testápoló|Fogkefe|Fogkrém|Zuhanyzó sapka",
        "3": "Törölköző|Fürdőköpeny|Kispárna|Fésű|Vattakorong|Fültisztító pálcika|Varrókészlet|Cipőtisztító szivacs",
        "4": "Cipőkanál|Szennyeszsák|Papírzsebkendő|WC-papír|Kávésbögre|Pohár|Kulcskártya|Ne zavarj tábla",
        "5": "Képeslap|Térkép|Prospektus|Elem|Távirányító elem|Izzó|Vállfa|Szemeteszsák",
        "6": "Kiskanalak|Szalvéta|Kéztörlő|Borotva|Borotvahab|Szájvíz|Kézikönyv|Biblia",
        "7": "Díszpárna|Takaró|Vízforraló|Hajszárító|Minibár üveg|Cipőkefe|Körömreszelő|Hajgumi"
      },
      "aliases": {
        "sampon": "Sampon",
        "tusfurdo": "Tusfürdő",
        "papucs": "Papucs",
        "torolkozo": "Törölköző",
        "kopeny": "Fürdőköpeny",
        "toll": "Toll"
      }
    },
    {
      "id": "krn_jat_filmsorozat_legalabb_harom_ressz",
      "group": "jatekos",
      "topicTag": "film",
      "style": "concrete",
      "prompt": "Filmsorozat legalább három résszel",
      "hint": "Pl. híres trilógia vagy több részes franchise a moziból",
      "person": false,
      "wikiHints": [
        "filmsorozat",
        "trilogia",
        "star wars",
        "harry potter",
        "gyuruk ura",
        "franchise"
      ],
      "enWikiHints": [
        "film series",
        "trilogy",
        "franchise",
        "star wars",
        "harry potter"
      ],
      "tiers": {
        "1": "Harry Potter|Star Wars|A Gyűrűk Ura|Halálos iramban|Bosszúállók|A Karib-tenger kalózai|James Bond",
        "2": "Batman|Pókember|Vasember|Jurassic Park|Mátrix|Indiana Jones|Mission: Impossible",
        "3": "Shrek|Toy Story|Jégkorszak|Madagaszkár|Verdák|Gru|Kung Fu Panda",
        "4": "Alkonyat|Az éhezők viadala|A hobbit|John Wick|Terminátor|Alien|Predator",
        "5": "Vissza a jövőbe|Keresztapa|Rocky|Rambo|Die Hard|Halálos fegyver|Csúcsformában",
        "6": "Másnaposok|Amerikai pite|Fűrész|Sikoly|Démonok között|Hotel Transylvania|Így neveld a sárkányodat",
        "7": "Bourne|Ocean's Eleven|A majmok bolygója|Szellemirtók|Sötét lovag|Narnia krónikái|Hulk"
      },
      "aliases": {
        "lotr": "A Gyűrűk Ura",
        "sw": "Star Wars",
        "hp": "Harry Potter",
        "mi": "Mission: Impossible",
        "avengers": "Bosszúállók"
      }
    },
    {
      "id": "krn_jat_konnyed_romantikus_vigjatek",
      "group": "jatekos",
      "topicTag": "film",
      "style": "concrete",
      "prompt": "Könnyed romantikus vígjáték",
      "hint": "Pl. klasszikus romkom szerelmi bonyodalmakkal és happy enddel",
      "person": false,
      "wikiHints": [
        "romantikus",
        "vigjatek",
        "romkom",
        "film",
        "szerelem"
      ],
      "enWikiHints": [
        "romantic comedy",
        "rom-com",
        "film",
        "love story"
      ],
      "tiers": {
        "1": "Igazából szerelem|Sztárom a párom|Micsoda nő!|Bridget Jones naplója|Hogyan veszítsünk el egy pasit 10 nap alatt|10 dolog, amit utálok benned|Holiday",
        "2": "A szerelem hálójában|Az 50 első randi|Nász-ajánlat|Oltári nő|Házassági ajánlat|Barátság extrákkal|Csak szexre kellesz",
        "3": "A csúf igazság|Őrült, dilis, szerelem.|A randiguru|Nem kellesz eléggé|Amélie csodálatos élete|Álljon meg a nászmenet|Valami Amerika",
        "4": "Mamma Mia!|Szerelem a végzeten|Édes november|Két hét múlva örökké|A pletykafészek|A szex és New York|A csajok bosszúja",
        "5": "Kőgazdag ázsiaiak|A fiúknak, akiket valaha szerettem|Csókos csajok|Minden végzet nehéz|Süti, nem süti|Bazi nagy görög lagzi|Csokoládé",
        "6": "Képtelen képregény|Római vakáció|Álom luxuskivitelben|Harry és Sally|Doktor Szöszi|Túl jó nő a csajom|Főnököm lánya",
        "7": "Szívtiprók|Különös varázs|Több mint szerelem|Mielőtt megismertelek|Szerelemre hangszerelve|Micsoda srác ez a lány!|Csak egy csók"
      },
      "aliases": {
        "love actually": "Igazából szerelem",
        "pretty woman": "Micsoda nő!",
        "notting hill": "Sztárom a párom",
        "bridget jones": "Bridget Jones naplója"
      }
    },
    {
      "id": "krn_jat_jatszhato_karakter_lol_valorant",
      "group": "jatekos",
      "topicTag": "game",
      "style": "concrete",
      "prompt": "Játszható karakter (LoL, Valorant, Overwatch vagy Apex)",
      "hint": "Pl. hős, bajnok vagy ügynök ezekből a népszerű lövöldözős és MOBA játékokból",
      "person": false,
      "wikiHints": [
        "league of legends",
        "valorant",
        "overwatch",
        "apex legends",
        "karakter",
        "hos"
      ],
      "enWikiHints": [
        "league of legends champion",
        "valorant agent",
        "overwatch hero",
        "apex legend"
      ],
      "tiers": {
        "1": "Jinx|Yasuo|Ahri|Tracer|Genji|Jett|Wraith",
        "2": "Lux|Lee Sin|Zed|Mercy|D.Va|Sage|Pathfinder",
        "3": "Teemo|Garen|Ezreal|Reaper|Widowmaker|Phoenix|Octane",
        "4": "Ashe|Darius|Vayne|Reinhardt|Hanzo|Omen|Lifeline",
        "5": "Thresh|Katarina|Kai'Sa|Soldier: 76|Sombra|Reyna|Bloodhound",
        "6": "Akali|Ekko|Miss Fortune|Winston|Mei|Cypher|Gibraltar",
        "7": "Riven|Jhin|Sylas|Zarya|Ana|Sova|Caustic"
      },
      "aliases": {
        "dva": "D.Va",
        "lee": "Lee Sin",
        "kaisa": "Kai'Sa",
        "s76": "Soldier: 76"
      }
    },
    {
      "id": "krn_jat_szereplo_a_verdak_mesebol",
      "group": "jatekos",
      "topicTag": "film",
      "style": "concrete",
      "prompt": "Szereplő a Verdák meséből",
      "hint": "Pl. Villám McQueen és Kipufogófürdő lakói",
      "person": false,
      "wikiHints": [
        "verdak",
        "pixar",
        "villam mcqueen",
        "matuka",
        "sally",
        "doktor hudson"
      ],
      "enWikiHints": [
        "cars pixar",
        "lightning mcqueen",
        "mater",
        "sally carrera"
      ],
      "tiers": {
        "1": "Villám McQueen|Matuka|Sally Carrera|Hudson doki|Luigi|Guido|Seriff",
        "2": "Ramone|Flo|Tőrmester|Őrmester|Filmore|Mack|Csibe",
        "3": "A Király|Cruz Ramirez|Vihar Jackson|Vörös|Lizzie|Finn McMissile|Holley Shiftwell",
        "4": "Miles Axlerod|Francesco Bernoulli|Zündapp professzor|Grem|Acer|Bessy|Smokey",
        "5": "Darrell Cartrip|Bob Cutlass|Tex Dinoco|Kovács Kálmán|Bátor|Száguldó|Róza",
        "6": "Miss Fritter|Sterling|Natalie Certain|Jeff Gorvette|Lewis Hamilton autó|Nigel Gearsley|Raoul ÇaRoule",
        "7": "Carla Veloso|Rip Clutchgoneski|Max Schnell|Shu Todoroki|Vittorio|Rod Redline|Siddeley"
      },
      "aliases": {
        "mcqueen": "Villám McQueen",
        "villam": "Villám McQueen",
        "sally": "Sally Carrera",
        "doki": "Hudson doki"
      }
    },
    {
      "id": "krn_jat_app_ami_alapbol_rajta_van_az_uj",
      "group": "jatekos",
      "topicTag": "tech",
      "style": "creative",
      "prompt": "App, ami alapból rajta van az új telefonodon",
      "hint": "Pl. gyári alkalmazások, amiket nem neked kell letölteni",
      "person": false,
      "wikiHints": [
        "alap app",
        "gyari",
        "telefon",
        "kamera",
        "beallitasok",
        "ora",
        "naptar"
      ],
      "enWikiHints": [
        "pre-installed app",
        "smartphone app",
        "settings",
        "calculator"
      ],
      "tiers": {
        "1": "Telefon|Üzenetek|Kamera|Galéria|Beállítások|Óra|Számológép",
        "2": "Naptár|Névjegyek|Böngésző|Térkép|Időjárás|Fájlok|App Store",
        "3": "Google Play Áruház|Jegyzetek|Hangrögzítő|E-mail|Zene|Fotók|Zseblámpa",
        "4": "Iránytű|Zseblámpa app|Gmail|Chrome|Safari|YouTube|Drive",
        "5": "Google Fotók|Egészség|Fitnesz|Pénztárca|Tippek|Fordító|Kereső",
        "6": "FM rádió|Diktafon|Szkenner|Kalkulátor|Óra widget|Rendszertisztító|Biztonsági központ",
        "7": "Mérő|Nagyító|Szinkronizálás|Eszközkereső|Készenlét|Könyvek|Podcastok"
      },
      "aliases": {
        "play store": "Google Play Áruház",
        "gps": "Térkép",
        "mail": "E-mail",
        "kalkulator": "Számológép"
      }
    },
    {
      "id": "krn_jat_sarga_gyumolcs_vagy_zoldseg",
      "group": "jatekos",
      "topicTag": "food",
      "style": "creative",
      "prompt": "Sárga gyümölcs vagy zöldség",
      "hint": "Pl. élénksárga vagy aranysárga termések a piacról",
      "person": false,
      "wikiHints": [
        "sarga",
        "gyumolcs",
        "zoldseg",
        "banan",
        "citrom",
        "ananas",
        "paprika"
      ],
      "enWikiHints": [
        "yellow fruit",
        "yellow vegetable",
        "banana",
        "lemon",
        "pineapple"
      ],
      "tiers": {
        "1": "Banán|Citrom|Ananász|Kukorica|Sárga paprika|Sárgadinnye|Sárgabarack",
        "2": "Mangó|Körte|Alma|Sárgacékla|Sárgarépa|Tök|Csillagtök",
        "3": "Sárga paradicsom|Sárga cukkini|Sárga burgonya|Mirabella|Birs|Birs-alma|Grapefruit",
        "4": "Sárga szilva|Papaja|Maracuja|Karambola|Pomelo|Kínai kel|Sárga hagyma",
        "5": "Földicseresznye|Physalis|Kumquat|Yuzu|Sárga ribizli|Sárga málna|Sárga eper",
        "6": "Sárga édesburgonya|Sárga tök|Sárga spárga|Sárga répafajta|Sárga chilibors|Lulo|Naranjilla",
        "7": "Sárga sárkánygyümölcs|Sárga mangosztán|Jackfruit|Durián|Sárga datolya|Sárga guava|Cantaloupe"
      },
      "aliases": {
        "barack": "Sárgabarack",
        "repa": "Sárgarépa",
        "sargapaprika": "Sárga paprika",
        "dinnye": "Sárgadinnye"
      }
    },
    {
      "id": "krn_jat_dolog_amit_almunkban_gyakran_elf",
      "group": "jatekos",
      "topicTag": "wordplay",
      "style": "creative",
      "prompt": "Dolog, amit álmunkban gyakran elfelejtünk vagy elvesztünk",
      "hint": "Pl. klasszikus rémálom- és álommotívumok, amikor nem találod...",
      "person": false,
      "wikiHints": [
        "alom",
        "elfelejt",
        "elveszt",
        "kulcs",
        "telefon",
        "ruha",
        "fog"
      ],
      "enWikiHints": [
        "dream",
        "losing things",
        "teeth falling out",
        "missing exam"
      ],
      "tiers": {
        "1": "Kulcs|Telefon|Pénztárca|Fog|Ruha|Cipő|Táska",
        "2": "Vizsga|Házifeladat|Szemüveg|Név|Arc|Út|Hazaút",
        "3": "Busz|Vonat|Repülő|Autó|Jegy|Útlevél|Iratok",
        "4": "Kézitáska|Szöveg|Jelszó|Cím|Telefonszám|Barát|Családtag",
        "5": "Gyűrű|Óra|Fülbevaló|Esernyő|Kabát|Bicikli|Hang",
        "6": "Egyensúly|Emlék|Időérzék|Cél|Szövegkönyv|Szerep|Személyi",
        "7": "Ébredés előtti részlet|Szín|Arcvonás|Zene|Dátum|Tájékozódás|Szökés iránya"
      },
      "aliases": {
        "penztarca": "Pénztárca",
        "mobil": "Telefon",
        "utlevel": "Útlevél",
        "hazi": "Házifeladat"
      }
    },
    {
      "id": "krn_jat_sorozat_ami_legalabb_ot_evadot_m",
      "group": "jatekos",
      "topicTag": "film",
      "style": "creative",
      "prompt": "Sorozat, ami legalább öt évadot megért",
      "hint": "Pl. ikonikus tévé- vagy streamingsorozat sok évaddal",
      "person": false,
      "wikiHints": [
        "sorozat",
        "tevesorozat",
        "jobaratok",
        "breaking bad",
        "tronok harca",
        "baratok kozt"
      ],
      "enWikiHints": [
        "tv series",
        "friends",
        "breaking bad",
        "game of thrones",
        "the office",
        "simpsons"
      ],
      "tiers": {
        "1": "Jóbarátok|Trónok harca|Breaking Bad|A Simpson család|Így jártam anyátokkal|Agymenők|Barátok közt",
        "2": "South Park|Family Guy|The Office|Dexter|Odaát|Doctor Who|A Grace klinika",
        "3": "Szívek szállodája|Két pasi – meg egy kicsi|Bűbájos boszorkák|Lost – Eltűntek|Maffiózók|Drót|Better Call Saul",
        "4": "The Walking Dead|Vikingek|Peaky Blinders|Modern család|Született feleségek|Doktor House|Mentalista",
        "5": "NCIS|CSI: Helyszínelők|Esküdt ellenségek|A szökés|Gossip Girl|Vámpírnaplók|A korona",
        "6": "Brooklyn 99|Városfejlesztési osztály|Futurama|Rick és Morty|Fargo|X-akták|Csillagkapu",
        "7": "Mad Men|Twin Peaks|Kész átverés|Buffy, a vámpírok réme|Monk|Columbo|Derrick"
      },
      "aliases": {
        "friends": "Jóbarátok",
        "got": "Trónok harca",
        "himym": "Így jártam anyátokkal",
        "simpsons": "A Simpson család",
        "bcs": "Better Call Saul",
        "house": "Doktor House"
      }
    },
    {
      "id": "krn_jat_kitalalt_fegyver_filmbol_vagy_vi",
      "group": "jatekos",
      "topicTag": "game",
      "style": "creative",
      "prompt": "Kitalált fegyver filmből vagy videójátékból",
      "hint": "Pl. sci-fi, fantasy vagy akcióhős híres fegyvere",
      "person": false,
      "wikiHints": [
        "fegyver",
        "fenykard",
        "mjolnir",
        "excalibur",
        "star wars",
        "marvel",
        "videojatek"
      ],
      "enWikiHints": [
        "fictional weapon",
        "lightsaber",
        "mjolnir",
        "excalibur",
        "bfg",
        "master sword"
      ],
      "tiers": {
        "1": "Fénykard|Mjölnir|Amerika Kapitány pajzsa|Excalibur|Portal Gun|Master Sword|Halálcsillag",
        "2": "Káosz pengéi|Buster Sword|BFG 9000|Needler|Energy Sword|Hidden Blade|Leviathan Axe",
        "3": "Stormbreaker|Andúril|Sting|Glamdring|Sauron buzogánya|Legolas íja|Katana (Deadpool)",
        "4": "Proton Pack|Noisy Cricket|Zapper|Keyblade|Lancer|Gravity Gun|Dubstep Gun",
        "5": "Wabbajack|Blades of Athena|Frostmourne|Ashbringer|Gjallarhorn|Hawkmoon|Diamond Sword",
        "6": "Netherite Sword|Ender Pearl|Sling (Zelda)|Whirligig Saw|Gunblade|Ray Gun|Wunderwaffe",
        "7": "Thunderfury|Doomhammer|Gorehowl|Soul Edge|Sparda|Yamato|Rebellion"
      },
      "aliases": {
        "fenykard": "Fénykard",
        "lightsaber": "Fénykard",
        "thor kalapacsa": "Mjölnir",
        "mjolnir": "Mjölnir",
        "excalibur": "Excalibur",
        "master sword": "Master Sword"
      }
    },
    {
      "id": "krn_jat_maszkot_viselo_filmes_vagy_meseb",
      "group": "jatekos",
      "topicTag": "film",
      "style": "creative",
      "prompt": "Maszkot viselő filmes vagy mesebeli szereplő",
      "hint": "Pl. szuperhős, gonosztevő vagy horrorikon",
      "person": false,
      "wikiHints": [
        "maszkos szereplo",
        "batman",
        "pokember",
        "darth vader",
        "zorro",
        "vasember",
        "deadpool"
      ],
      "enWikiHints": [
        "masked character",
        "batman",
        "spider-man",
        "darth vader",
        "zorro",
        "deadpool"
      ],
      "tiers": {
        "1": "Batman|Pókember|Darth Vader|Vasember|Deadpool|Zorro|Ghostface",
        "2": "Michael Myers|Jason Voorhees|Bane|V (V mint vérbosszú)|Fekete Párduc|Rozsomák (képregény)|Rorschach",
        "3": "Sztormtrooper|Mandalorian|Boba Fett|Kylo Ren|Predator|Pennywise|Jigsaw",
        "4": "Leatherface|Phantom of the Opera|Jim Carrey (A Maszk)|A Maszk|Scorpion|Sub-Zero|Noob Saibot",
        "5": "Sauron|Voldemort helyett Halálfaló|Dr. Doom|Magneto|Green Goblin|Mysterio|Scarecrow",
        "6": "Red Hood|Nightwing|Robin|Daredevil|Moon Knight|Shredder|Casey Jones",
        "7": "Vega|King|Kane|Rey Mysterio|Hush|Taskmaster|Crossbones"
      },
      "aliases": {
        "spider-man": "Pókember",
        "spiderman": "Pókember",
        "iron man": "Vasember",
        "vader": "Darth Vader",
        "mando": "Mandalorian",
        "maszk": "A Maszk"
      }
    },
    {
      "id": "krn_jat_sport_ahol_valami_lyukba_kosarba",
      "group": "jatekos",
      "topicTag": "sport",
      "style": "creative",
      "prompt": "Sport, ahol valami lyukba, kosárba vagy kapuba kell találni",
      "hint": "Pl. labdajáték, ütős sport vagy céllövészet",
      "person": false,
      "wikiHints": [
        "sport",
        "foci",
        "kosarlabda",
        "golf",
        "biliard",
        "jegkorong",
        "kezilabda"
      ],
      "enWikiHints": [
        "ball sport",
        "football",
        "basketball",
        "golf",
        "billiards",
        "hockey"
      ],
      "tiers": {
        "1": "Labdarúgás|Kosárlabda|Kézilabda|Golf|Vízilabda|Jégkorong|Biliárd",
        "2": "Sznúker|Gyeplabda|Teremlabdarúgás|Futsal|Strandfoci|Netball|Korfball",
        "3": "Lacrosse|Polo|Minigolf|Bocsa|Petanque|Curling|Bowling",
        "4": "Teke|Csocsó|Darts (célba)|Krikett|Baseball|Croquet|Floorball",
        "5": "Bandy|Hurling|Ír foci|Kajak-póló|Víz alatti hoki|Görhoki|Ringette",
        "6": "Footgolf|Disc golf|Frisbee golf|Skeeball|Cornhole|Bírósági póló",
        "7": "Sepak takraw|Kin-ball|Kabbadi|Broomball|Underwater rugby"
      },
      "aliases": {
        "foci": "Labdarúgás",
        "kosar": "Kosárlabda",
        "kezi": "Kézilabda",
        "vizilabda": "Vízilabda",
        "hoki": "Jégkorong",
        "snooker": "Sznúker"
      }
    },
    {
      "id": "krn_jat_szuperero_ami_supermannek_is_meg",
      "group": "jatekos",
      "topicTag": "film",
      "style": "creative",
      "prompt": "Szupererő, ami Supermannek is megvan",
      "hint": "Pl. képesség, amivel az Acélember bír",
      "person": false,
      "wikiHints": [
        "superman",
        "szuperero",
        "repules",
        "lezerlatas",
        "rontgenlatas",
        "sebezhetetlenseg"
      ],
      "enWikiHints": [
        "superman powers",
        "flight",
        "super strength",
        "heat vision",
        "x-ray vision"
      ],
      "tiers": {
        "1": "Repülés|Szupererő|Lézerlátás|Röntgenlátás|Szupergyorsaság|Sebezhetetlenség|Fagyasztó lehelet",
        "2": "Szuperhallás|Hőlátás|Szuperlégzés|Gyors regeneráció|Mikroszkopikus látás|Teleszkopikus látás|Infravörös látás",
        "3": "Szuperszívósság|Űrben túlélés|Oxigén nélküli létezés|Öregedés lassítása|Szuperintelligencia|Szupermemória|Energiatárolás",
        "4": "Napelemes töltődés|Szuper-ugrás|Elektromágneses látás|Szuper-szaglás|Szuper-egyensúly|Hanghullám-generálás|Fénysebesség közeli mozgás",
        "5": "Hőelnyelés|Sugárzás-ellenállás|Méreghatás-ellenállás|Villámgyors olvasás|Teljes immunitás betegségekre|Kémiai szimbiózis",
        "6": "Szuper-szellőzés|Szuper-türelem|Aura-kivetítés|Hőenergia-robbanás|Tökéletes célzás|Időérzékelés gyorsítása",
        "7": "Solar Flare|Bio-elektromos mező|Mentális pajzs|Kozmikus érzékelés|Tárgyak átvilágítása"
      },
      "aliases": {
        "repules": "Repülés",
        "lezerlatas": "Lézerlátás",
        "rontgenlatas": "Röntgenlátás",
        "sebezhetetlenseg": "Sebezhetetlenség",
        "szuperhallás": "Szuperhallás",
        "holatas": "Hőlátás"
      }
    },
    {
      "id": "krn_jat_kerekeken_gurulo_dolog_ami_nem_j",
      "group": "jatekos",
      "topicTag": "home",
      "style": "creative",
      "prompt": "Kerekeken guruló dolog, ami nem jármű",
      "hint": "Pl. bútor, csomag, bevásárló- vagy sporteszköz",
      "person": false,
      "wikiHints": [
        "kerekes",
        "borond",
        "gorosszek",
        "bevasarlokocsi",
        "kerekesszek",
        "gorideszka",
        "talicska"
      ],
      "enWikiHints": [
        "suitcase",
        "shopping cart",
        "office chair",
        "wheelchair",
        "wheelbarrow",
        "skateboard"
      ],
      "tiers": {
        "1": "Bőrönd|Irodai szék|Bevásárlókocsi|Kerekesszék|Talicska|Babakocsi|Gördeszka",
        "2": "Görkorcsolya|Porszívó|Kuka|Kisasztal|Szék|Ágy|Szekrény",
        "3": "Zsúrkocsi|Grill|Bárasztal|Tábla|Állvány|Számítógép-állvány|Műszerkocsi",
        "4": "Bőrönd-húzó|Kerti kocsi|Takarítókocsi|Szerszámkocsi|Gumis kocsi|Hordágy|Tolószék",
        "5": "Bőrönd-szállító|Széfkocsi|Mozgó virágtartó|Kerekes fűnyíró|Kerekes láda|Bőrönd-rendszerező|Kocsis szerszámosláda",
        "6": "Színpadi állvány|Kamerakocsi (dolly)|Konyhasziget|Kerekes polc|Kerekes szárító|Kerekes kosár",
        "7": "Kerekes dobogó|Kerekes ruhafogas|Kerekes iratszekrény|Kerekes játékdoboz|Kerekes grillkocsi"
      },
      "aliases": {
        "borond": "Bőrönd",
        "forgoszek": "Irodai szék",
        "kuka": "Kuka",
        "gorideszka": "Gördeszka",
        "gorikori": "Görkorcsolya",
        "porszivo": "Porszívó"
      }
    },
    {
      "id": "krn_jat_arcszorzet_stilus",
      "group": "jatekos",
      "topicTag": "body",
      "style": "concrete",
      "prompt": "Arcszőrzet-stílus",
      "hint": "Pl. szakáll-, bajusz- vagy pajeszfazon",
      "person": false,
      "wikiHints": [
        "szakall",
        "bajusz",
        "kecskeszakall",
        "borosta",
        "pajesz",
        "kor szakall"
      ],
      "enWikiHints": [
        "beard style",
        "mustache",
        "goatee",
        "stubble",
        "sideburns",
        "van dyke"
      ],
      "tiers": {
        "1": "Borosta|Körszakáll|Bajusz|Kecskeszakáll|Pajesz|Teljes szakáll|Császárszakáll",
        "2": "Kormányos bajusz|Huszárbajusz|Favágó szakáll|Van Dyke|Kefebajusz|Harcsabajusz|Garibaldi",
        "3": "Dali-bajusz|Fu Manchu|Ceruzabajusz|Horgony szakáll|Patkó bajusz|Kacsa farkú szakáll|Rövid szakáll",
        "4": "Balbo|Körbeérő szakáll|Állszakáll|Francia szakáll|Angol bajusz|Pirate szakáll|Viking szakáll",
        "5": "Habsburg-szakáll|Lincoln-szakáll|Kossuth-szakáll|Zappa|Soul patch|Szív alakú bajusz|Verdi",
        "6": "Tűs bajusz|Királyi szakáll|Szakállfonat|Kettős bajusz|Farkasszakáll|Oldalszakáll",
        "7": "Friendly mutton chops|Mutton chops|Shenandoah|Brekkes szakáll|Klingon szakáll"
      },
      "aliases": {
        "borosta": "Borosta",
        "korszakall": "Körszakáll",
        "kecskeszakall": "Kecskeszakáll",
        "bajusz": "Bajusz",
        "pajesz": "Pajesz",
        "teljes szakall": "Teljes szakáll"
      }
    },
    {
      "id": "krn_jat_allat_ami_kepes_vilagitani_a_sot",
      "group": "jatekos",
      "topicTag": "animal",
      "style": "creative",
      "prompt": "Állat, ami képes világítani a sötétben",
      "hint": "Pl. biolumineszcens rovar, medúza vagy mélytengeri hal",
      "person": false,
      "wikiHints": [
        "biolumineszcencia",
        "szentjanosbogar",
        "meduza",
        "melytengeri hal",
        "horgaszhal",
        "kalmar"
      ],
      "enWikiHints": [
        "bioluminescent animal",
        "firefly",
        "jellyfish",
        "anglerfish",
        "glowworm"
      ],
      "tiers": {
        "1": "Szentjánosbogár|Medúza|Horgászhal|Kalmár|Körösféreg|Világító rák|Fésűmedúza",
        "2": "Mélytengeri hal|Tűzbogár|Kristálymedúza|Csillagmedúza|Lámpáshal|Kék sárkány|Tengeri ostor",
        "3": "Világító békahal|Sötétben világító tintahal|Világító krill|Tengeri csillag|Tengeri uborka|Csíkos rák|Bójamedúza",
        "4": "Barlangi féreglárva|Glowworm|Fénybogár|Dinoflagelláta|Világító plankton|Hőscápa|Lámpás-cápa",
        "5": "Vampyroteuthis|Tűz-tintahal|Fénycsíkú hal|Korall (néhány)|Tengeri toll|Világító százlábú|Kattintóbogár",
        "6": "Tengeri rózsa|Mélytengeri angolna|Sárkányhal|Kardhal-közeli lámpás|Világító kagyló|Tengeri zsákállat",
        "7": "Pteropod|Ctenophora|Aequorea victoria|Atolla medúza|Phaedon|Latia csiga"
      },
      "aliases": {
        "szentjanosbogar": "Szentjánosbogár",
        "meduza": "Medúza",
        "horgaszhal": "Horgászhal",
        "kalmar": "Kalmár",
        "plankton": "Világító plankton",
        "tuzbogar": "Tűzbogár"
      }
    },
    {
      "id": "krn_jat_fekete_feher_allat",
      "group": "jatekos",
      "topicTag": "animal",
      "style": "creative",
      "prompt": "Fekete-fehér állat",
      "hint": "Pl. panda, zebra, pingvin, bűzös borz vagy kardszárnyú delfin",
      "person": false,
      "wikiHints": [
        "fekete-feher allat",
        "zebra",
        "panda",
        "pingvin",
        "buzos borz",
        "orka",
        "szarka"
      ],
      "enWikiHints": [
        "black and white animal",
        "zebra",
        "panda",
        "penguin",
        "skunk",
        "orca"
      ],
      "tiers": {
        "1": "Zebra|Óriáspanda|Pingvin|Bűzös borz|Kardszárnyú delfin|Szarka|Dalmata",
        "2": "Borz|Tehén|Lemur|Tapír|Fehérfejű rétisas|Gólya|Border collie",
        "3": "Panda|Gyűrűsfarkú maki|Szalagos csiga|Fekete-fehér majom|Párduc helyett fekete-fehér macska|Kormos lúd|Fehér gólya",
        "4": "Osztrigás|Búvármadár|Lunda|Fehérfarkú rétisas|Kardcsőrű|Fekete gólya|Csóka",
        "5": "Királypingvin|Császárpingvin|Adélie-pingvin|Szamárpingvin|Pápaszemes pingvin|Tüskés gömbhal|Bohóchal",
        "6": "Maláj tapír|Fekete-fehér gereza|Sarki róka (átmeneti)|Szibériai husky|Francia buldog|Boston terrier",
        "7": "Zebracápa|Zebrafinty|Pandahangya|Sávozott gyík|Fekete-fehér pillangó|Fekete-fehér kígyó"
      },
      "aliases": {
        "panda": "Óriáspanda",
        "orka": "Kardszárnyú delfin",
        "buzos borz": "Bűzös borz",
        "szarka": "Szarka",
        "dalmata": "Dalmata",
        "maki": "Gyűrűsfarkú maki"
      }
    },
    {
      "id": "krn_jat_allat_ami_remekul_alcazza_magat",
      "group": "jatekos",
      "topicTag": "animal",
      "style": "creative",
      "prompt": "Állat, ami remekül álcázza magát",
      "hint": "Pl. kaméleon, polip, botsáska vagy sarki róka",
      "person": false,
      "wikiHints": [
        "alcazas",
        "kameleon",
        "polip",
        "botsaska",
        "tintahal",
        "sarki roka",
        "bagoly"
      ],
      "enWikiHints": [
        "camouflage animal",
        "chameleon",
        "octopus",
        "stick insect",
        "cuttlefish",
        "arctic fox"
      ],
      "tiers": {
        "1": "Kaméleon|Polip|Botsáska|Tintahal|Sarki róka|Bagoly|Hófajd",
        "2": "Imádkozó sáska|Levelibéka|Gekko|Lepényhal|Tigris|Leopárd|Hópárduc",
        "3": "Puffogó vipera|Kígyó|Pók|Éjjeli lepke|Csikóhal|Kőhal|Skorpióhal",
        "4": "Tengeri sárkány|Sarki nyúl|Hermelin|Kafferbivaly helyett nyest|Fűsáska|Levélrovar|Kéregpók",
        "5": "Lappantyú|Szalonka|Gubó|Békahal|Angyalcápa|Párduckaméleon|Bütykös gekkó",
        "6": "Tengeri uborka|Rák|Homokhal|Kéregbagoly|Óriáskígyó|Közönséges tintahal",
        "7": "Mimikri polip|Levélfarkú gekkó|Orchidea sáska|Sárkánygyík|Bőrszínű lepke"
      },
      "aliases": {
        "kameleon": "Kaméleon",
        "polip": "Polip",
        "botsaska": "Botsáska",
        "tintahal": "Tintahal",
        "sarki roka": "Sarki róka",
        "kohal": "Kőhal"
      }
    },
    {
      "id": "krn_jat_kitalalt_helyszin_star_wars_gyur",
      "group": "jatekos",
      "topicTag": "film",
      "style": "concrete",
      "prompt": "Kitalált helyszín (Star Wars, Gyűrűk Ura, Disney, Fortnite)",
      "hint": "Pl. bolygó, királyság, sziget vagy erőd népszerű franchise-okból",
      "person": false,
      "wikiHints": [
        "star wars",
        "gyuruk ura",
        "disney",
        "fortnite",
        "tatuin",
        "mordor",
        "arendelle"
      ],
      "enWikiHints": [
        "fictional location",
        "tatooine",
        "mordor",
        "arendelle",
        "tilted towers",
        "coruscant"
      ],
      "tiers": {
        "1": "Tatuin|Mordor|Megye|Arendelle|Coruscant|Halálcsillag|Tilted Towers",
        "2": "Völgyzugoly|Gondor|Rohan|Naboo|Endor|Hoth|Alderaan",
        "3": "Pleasant Park|Retail Row|Salty Springs|Agrabah|Csodaország|Sohaország|Bikini-fenék",
        "4": "Dagobah|Mustafar|Kamino|Kashyyyk|Moria|Vasudvard|Lothlórien",
        "5": "Brí|Helm-szurdok|Barad-dûr|Végzet Hegye|Atlantisz|Pride Rock|Hét Törpe háza",
        "6": "Lazy Lake|Slurpy Swamp|Dusty Depot|Loot Lake|Yavin 4|Bespin|Jakku",
        "7": "Exegol|Gondolin|Númenor|Valinor|Kandor|Mandalore"
      },
      "aliases": {
        "tatooine": "Tatuin",
        "mordor": "Mordor",
        "shire": "Megye",
        "megye": "Megye",
        "rivendell": "Völgyzugoly",
        "isengard": "Vasudvard"
      }
    },
    {
      "id": "krn_jat_valami_amit_a_gyerekek_szeretnek",
      "group": "jatekos",
      "topicTag": "hobby",
      "style": "creative",
      "prompt": "Valami, amit a gyerekek szeretnek rajzolni",
      "hint": "Pl. klasszikus gyerekrajz-téma: ház, nap, virág vagy állat",
      "person": false,
      "wikiHints": [
        "gyerekrajz",
        "haz",
        "nap",
        "virag",
        "szivarvany",
        "fa",
        "auto"
      ],
      "enWikiHints": [
        "children drawing",
        "house",
        "sun",
        "flower",
        "rainbow",
        "tree"
      ],
      "tiers": {
        "1": "Ház|Nap|Virág|Fa|Szivárvány|Autó|Kutya",
        "2": "Macska|Szív|Csillag|Felhő|Ember|Pálcikaember|Pillangó",
        "3": "Madár|Hal|Hajó|Repülő|Vonat|Sárkány|Unikornis",
        "4": "Királylány|Lovag|Kastély|Dinoszaurusz|Robot|Rakéta|Hold",
        "5": "Hóember|Karácsonyfa|Gomba|Katica|Méhecske|Bárány|Ló",
        "6": "Kalózhajó|Szuperhős|Szörny|Fagyi|Torta|Lufi|Kiskacsa",
        "7": "Tűzoltóautó|Rendőrautó|Traktor|Malac|Bálna|Kígyó"
      },
      "aliases": {
        "haz": "Ház",
        "szivarvany": "Szivárvány",
        "virag": "Virág",
        "kutya": "Kutya",
        "cica": "Macska",
        "macska": "Macska"
      }
    },
    {
      "id": "krn_jat_film_vagy_sorozatzsaner_amire_mi",
      "group": "jatekos",
      "topicTag": "film",
      "style": "creative",
      "prompt": "Film- vagy sorozatzsáner, amire mindig kíváncsiak az emberek",
      "hint": "Pl. vígjáték, thriller, sci-fi, horror vagy dokumentumfilm",
      "person": false,
      "wikiHints": [
        "filmzsaner",
        "vigjatek",
        "akciofilm",
        "horror",
        "sci-fi",
        "thriller",
        "drama"
      ],
      "enWikiHints": [
        "film genre",
        "comedy",
        "action",
        "horror",
        "sci-fi",
        "thriller"
      ],
      "tiers": {
        "1": "Vígjáték|Akció|Horror|Sci-fi|Thriller|Dráma|Romantikus",
        "2": "Krimi|Fantasy|Kaland|Dokumentumfilm|Animáció|Western|Musical",
        "3": "Misztikus|Történelmi|Életrajzi|Háborús|Pszichológiai thriller|Romantikus vígjáték|Szuperhősös",
        "4": "Fekete komédia|Katasztrófafilm|Noir|Családi|Ifjúsági|Sportfilm|Zenei",
        "5": "True crime|Mockumentary|Sitcom|Telenovella|Szappanopera|Anime|Slasher",
        "6": "Disztópia|Cyberpunk|Steampunk|Kémfilm|Politikai thriller|Jogi dráma|Orvosi dráma",
        "7": "Found footage|Folk horror|Heist film|Road movie|Buddy cop|Spaghetti western"
      },
      "aliases": {
        "komedia": "Vígjáték",
        "vigjatek": "Vígjáték",
        "romcom": "Romantikus vígjáték",
        "doku": "Dokumentumfilm",
        "sci fi": "Sci-fi",
        "rajzfilm": "Animáció"
      }
    },
    {
      "id": "krn_jat_valami_ami_kerek_es_nem_labda",
      "group": "jatekos",
      "topicTag": "wordplay",
      "style": "creative",
      "prompt": "Valami, ami kerek és nem labda",
      "hint": "Pl. étel, tárgy, égitest vagy járműalkatrész",
      "person": false,
      "wikiHints": [
        "kerek",
        "kerek targy",
        "pizza",
        "ora",
        "penzerme",
        "tanyer"
      ],
      "enWikiHints": [
        "round object",
        "pizza",
        "clock",
        "wheel",
        "coin",
        "plate"
      ],
      "tiers": {
        "1": "Kerék|Pizza|Óra|Pénzérme|Tányér|Kormánykerék|Bolygó",
        "2": "Nap|Hold|Palacsinta|Fánk|Torta|CD|Bakelitlemez",
        "3": "Gomb|Gyűrű|Karperec|Gumiabroncs|Hulahopp-karika|Lufi|Alma",
        "4": "Narancs|Citrom|Sütemény|Pogácsa|Kifli helyett zsemle|Frizbi|Bögre teteje",
        "5": "Fedő|Serpenyő|Kuka teteje|Szemüveglencse|Lencse|Pajzs|Iránytű",
        "6": "Korong|Kerekasztal|Kerek tükör|Kupak|Gombóc|Pötty|Mandala",
        "7": "Patinás érem|Dob|Csengő|Csiga|Csapágygolyó|Lámpabúra"
      },
      "aliases": {
        "kerek": "Kerék",
        "penz": "Pénzérme",
        "erme": "Pénzérme",
        "kormany": "Kormánykerék",
        "tanyer": "Tányér",
        "bakelit": "Bakelitlemez"
      }
    },
    {
      "id": "krn_jat_ismert_rajzfilmdal_disney_pixar",
      "group": "jatekos",
      "topicTag": "music",
      "style": "concrete",
      "prompt": "Ismert rajzfilmdal (Disney, Pixar, DreamWorks)",
      "hint": "Pl. ikonikus dal mesefilmből magyarul vagy angolul",
      "person": false,
      "wikiHints": [
        "disney",
        "pixar",
        "dreamworks",
        "rajzfilmdal",
        "mesefilm",
        "zene"
      ],
      "enWikiHints": [
        "disney song",
        "pixar soundtrack",
        "animated film music",
        "soundtrack"
      ],
      "tiers": {
        "1": "Legyen hó|Hakuna Matata|Az élet körforgása|A szépség és a szörnyeteg|Mulan – Te legyél férfi|Aladdin – Egy új élmény",
        "2": "Hóembert építsünk|Ringató|Színek a szélben|Kék a tenger|Vár ránk a tenger|Emlékezz rám",
        "3": "Válassz egy utat|Bízzál bennem|Barátod vagyok|A király én leszek|Még ma este|Ég veled",
        "4": "All Star|Accidentally in Love|Happy|Can’t Stop the Feeling|Try Everything|How Far I’ll Go",
        "5": "Let It Go|Into the Unknown|We Don’t Talk About Bruno|Surface Pressure|Under the Sea|Part of Your World",
        "6": "A Whole New World|Colors of the Wind|I Just Can’t Wait to Be King|Be Prepared|Circle of Life|You’ve Got a Friend in Me",
        "7": "When You Wish Upon a Star|Bare Necessities|Go the Distance|I See the Light|Reflection|Almost There"
      },
      "aliases": {
        "let it go": "Legyen hó",
        "hakuna": "Hakuna Matata",
        "all star": "All Star",
        "remember me": "Emlékezz rám",
        "under the sea": "Under the Sea",
        "circle of life": "Az élet körforgása"
      }
    },
    {
      "id": "krn_jat_dolog_amit_levegovel_kell_felfuj",
      "group": "jatekos",
      "topicTag": "hobby",
      "style": "creative",
      "prompt": "Dolog, amit levegővel kell felfújni",
      "hint": "Pl. játék, sporteszköz vagy tárgy, amit szájjal vagy pumpával fújunk fel",
      "person": false,
      "wikiHints": [
        "felfujni",
        "levego",
        "lufi",
        "matrac",
        "labda",
        "pumpa"
      ],
      "enWikiHints": [
        "inflatable",
        "balloon",
        "air mattress",
        "ball",
        "pool float"
      ],
      "tiers": {
        "1": "Lufi|Gumimatrac|Strandlabda|Focilabda|Bicikligumi|Autógumi|Úszógumi",
        "2": "Gumicsónak|Ugrálóvár|Kosárlabda|Röplabda|Kézilabda|Karúszó|Párna",
        "3": "Fitneszlabda|Sátor-matrac|Mentőmellény|Buborékfújó|Légzsák|Buborék",
        "4": "Rágógumi|Felfújható medence|Vízifegyver-tartály|Bábszínházi bábu|Síp|Dudá",
        "5": "Felfújható fotel|Felfújható ágy|Zacskó|Léghajó|Hőlégballon|Vitorla",
        "6": "Kajak|SUP-deszka|Felfújható bálna|Reklámfigura|Bója|Jógalabda",
        "7": "Gumikacsa|Búvárpalack|Harmonika-fújtató|Sütőzacskó|Szájharmonika|Tűzijáték-papír"
      },
      "aliases": {
        "gumi": "Autógumi",
        "labda": "Focilabda",
        "matrac": "Gumimatrac",
        "sup": "SUP-deszka",
        "karuszo": "Karúszó"
      }
    },
    {
      "id": "krn_jat_pixar_mese_szereploje",
      "group": "jatekos",
      "topicTag": "film",
      "style": "concrete",
      "prompt": "Pixar-mese szereplője",
      "hint": "Pl. népszerű hős vagy mellékszereplő a Pixar animációs filmjeiből",
      "person": false,
      "wikiHints": [
        "pixar",
        "mese",
        "szereplo",
        "toy story",
        "verdak",
        "szorny rt"
      ],
      "enWikiHints": [
        "pixar character",
        "toy story",
        "cars",
        "monsters inc",
        "finding nemo"
      ],
      "tiers": {
        "1": "Woody|Buzz Lightyear|Villám McQueen|Némó|Szenilla|Sulley|Mike Wazowski",
        "2": "Wall-E|Eva|Remy|Mr. Irdatlan|Elasztika|Carl Fredricksen|Russell",
        "3": "Matuka|Sally|Derű|Bánat|Harag|Undor|Majré",
        "4": "Miguel|Héctor|Merida|Dory|Marlin|Szivárvány|Boo",
        "5": "Joy|Sadness|Dug|Arlo|Joe Gardner|Luca|Alberto",
        "6": "Mei|Parázs|Örvény|Flik|Hopper|Randall|Syndrome",
        "7": "Frédi|Sziszi|Károly|Bárányka|Jessie|Gumi|Emile"
      },
      "aliases": {
        "buzz": "Buzz Lightyear",
        "villam": "Villám McQueen",
        "nemo": "Némó",
        "walle": "Wall-E",
        "mike": "Mike Wazowski",
        "dori": "Dory"
      }
    },
    {
      "id": "krn_jat_halmazallapot_vagy_fizikai_allap",
      "group": "jatekos",
      "topicTag": "science",
      "style": "creative",
      "prompt": "Halmazállapot vagy fizikai állapot",
      "hint": "Pl. klasszikus vagy modern fizikai halmazállapot, illetve különleges anyagállapot",
      "person": false,
      "wikiHints": [
        "halmazallapot",
        "szilard",
        "folyekony",
        "gaz",
        "plazma",
        "fizika"
      ],
      "enWikiHints": [
        "state of matter",
        "solid",
        "liquid",
        "gas",
        "plasma"
      ],
      "tiers": {
        "1": "Szilárd|Folyékony|Gáz|Plazma|Gőz|Jég|Folyadék",
        "2": "Bose-Einstein-kondenzátum|Szuperfolyékony|Fermion-kondenzátum|Amorf|Kristályos|Kolloid|Gél",
        "3": "Hab|Aeroszol|Emulzió|Szuszpenzió|Szuperkritikus folyadék|Folyadékkristály",
        "4": "Rydberg-anyag|Kvark-gluon plazma|Degenerált anyag|Időkristály|Szuperionos jég|Neutronanyag|Furcsa anyag",
        "5": "Üveges állapot|Szupravezető|Mágneses állapot|Ferromágneses|Paramágneses|Diamágneses",
        "6": "Különleges plazma|Forró plazma|Hideg plazma|Szilárd oldat|Fémüveg",
        "7": "Topologikus szigetelő|Spin-jég|Spin-folyadék|Nagy sűrűségű gáz|Szilárd hélium"
      },
      "aliases": {
        "bec": "Bose-Einstein-kondenzátum",
        "kvark gluon": "Kvark-gluon plazma",
        "szuperkritikus": "Szuperkritikus folyadék",
        "gazhalmazallapot": "Gáz",
        "szilard allapot": "Szilárd"
      }
    },
    {
      "id": "krn_jat_valami_amit_a_legtobben_rosszul",
      "group": "jatekos",
      "topicTag": "wordplay",
      "style": "creative",
      "prompt": "Valami, amit a legtöbben rosszul mondanak ki vagy írnak le",
      "hint": "Pl. gyakran elírt magyar szó, helyesírási csapda vagy idegen eredetű kifejezés",
      "person": false,
      "wikiHints": [
        "helyesiras",
        "eliras",
        "nyelvtan",
        "magyar nyelv",
        "kifejezes",
        "szokincs"
      ],
      "enWikiHints": [
        "mispronounced words",
        "misspelled words",
        "grammar",
        "language"
      ],
      "tiers": {
        "1": "Muszáj|Egyelőre|Helyiség|Kölcsönös|Díj|Kíván|Látszani",
        "2": "Folyamatosan|Egyenlőre|Párhuzamos|Többség|Különbség|Szükséges|Sikerül",
        "3": "Espresso|Capuccino|Bruschetta|Croissant|Gnocchi|Quinoa|Mojito",
        "4": "Gyarapodó|Köszönet|Bármikor|Együtt|Külföld|Bársony|Késő",
        "5": "Lyukas|Jó|Helyes|Súlyos|Kívül|Búza|Púder",
        "6": "Szimpatikus|Autonómia|Probléma|Szituáció|Struktúra|Kategória",
        "7": "Aquarell|Balett|Környezet|Közlekedés|Hagyomány|Érdeklődés"
      },
      "aliases": {
        "muszaly": "Muszáj",
        "egyelore": "Egyelőre",
        "helyiseg": "Helyiség",
        "capuccino": "Capuccino",
        "kinoa": "Quinoa"
      }
    },
    {
      "id": "krn_jat_dolog_amit_szivesen_csinalsz_ha",
      "group": "jatekos",
      "topicTag": "travel",
      "style": "creative",
      "prompt": "Dolog, amit szívesen csinálsz, ha unatkozol a buszon",
      "hint": "Pl. időtöltés, játék vagy szokás hosszú busz- vagy vonatút alatt",
      "person": false,
      "wikiHints": [
        "busz",
        "unalom",
        "utazas",
        "zenehallgatas",
        "olvasas",
        "jatek"
      ],
      "enWikiHints": [
        "bus ride",
        "boredom",
        "music",
        "reading",
        "mobile games"
      ],
      "tiers": {
        "1": "Zenehallgatás|Telefonozás|Alvás|Olvasás|Ablakon bámulás|Podcast-hallgatás|Közösségi média pörgetés",
        "2": "Játék a telefonon|Chatelés|Emberek figyelése|Filmnézés|Videónézés|Álmodozás|Nasi evés",
        "3": "TikTokozás|Instázás|Szudoku|Keresztrejtvény|Tanulás|Kártyajáték|Rendszerezés a telefonon",
        "4": "Fényképek törlése|E-mail olvasás|Hírek böngészése|Jegyzettömb írás|Rajzolás|Hangoskönyv",
        "5": "Bevásárlólista írás|Utazás tervezés|Útvonalkövetés térképen|Zeneszöveg olvasás|Fejhallgatóba dúdolás|Szókártyák átnézése|Naptár rendezése",
        "6": "Párhuzamos történetek kitalálása|Rendszámtábla-olvasás|Lámpák számolása|Vásárlás online|Vágyálmodozás",
        "7": "Nyelvtanulás Duolingón|Kvízezés|Sakk a telefonon|Memóriajáték|Légzőgyakorlat|Nyújtózkodás"
      },
      "aliases": {
        "zene": "Zenehallgatás",
        "tiktok": "TikTokozás",
        "insta": "Instázás",
        "podcast": "Podcast-hallgatás",
        "alvás": "Alvás"
      }
    },
    {
      "id": "krn_jat_ketjegyu_massalhangzot_vagy_kett",
      "group": "jatekos",
      "topicTag": "wordplay",
      "style": "creative",
      "prompt": "Kétjegyű mássalhangzót vagy kettős betűt tartalmazó étel",
      "hint": "Pl. olyan étel, amelynek nevében sz, zs, gy, ny, ty, cs, ly, dz vagy kettős betű van",
      "person": false,
      "wikiHints": [
        "etel",
        "magyar abc",
        "ketjegyu massalhangzo",
        "kettos betu",
        "szojatek"
      ],
      "enWikiHints": [],
      "tiers": {
        "1": "szendvics|csirke|palacsinta|gulyás|pizza|tészta|kolbász",
        "2": "szalámi|sült krumpli|töltött káposzta|halászlé|csokoládé|mézeskalács|szőlő",
        "3": "pörkölt|nokedli|galuska|lángos|kürtőskalács|túrógombóc|rántott sajt",
        "4": "krumplis tészta|babgulyás|zöldborsófőzelék|gyümölcsleves|székelykáposzta|sajtos pogácsa|mákos guba",
        "5": "csuszatészta|kacsasült|nyúlpaprikás|szarvaspörkölt|cseresznyeleves|meggyes pite|spaghetti",
        "6": "lasagne|rizottó|mozzarella|cappuccino|krokett|bagett|briós",
        "7": "dzsem|zsemle|gyros|szusi|csipkebogyólekvár|nyársonsült|füstölt csülök"
      },
      "aliases": {
        "gulyas": "gulyás",
        "teszta": "tészta",
        "kolbasz": "kolbász",
        "halaszle": "halászlé",
        "csokolade": "csokoládé",
        "langos": "lángos"
      }
    },
    {
      "id": "krn_jat_videojatek_kiado_vagy_fejleszto",
      "group": "jatekos",
      "topicTag": "game",
      "style": "concrete",
      "prompt": "Videójáték-kiadó vagy fejlesztő cég",
      "hint": "Pl. ismert stúdió, amely népszerű játékokat készít vagy ad ki",
      "person": false,
      "wikiHints": [
        "videojatek",
        "kiado",
        "fejleszto",
        "studio",
        "gaming",
        "szamitogepes jatek"
      ],
      "enWikiHints": [
        "video game publisher",
        "video game developer",
        "gaming company",
        "studio"
      ],
      "tiers": {
        "1": "Nintendo|Sony|Microsoft|Ubisoft|Electronic Arts|Activision|Valve",
        "2": "Rockstar Games|Blizzard|Epic Games|Capcom|Sega|Konami|Bandai Namco",
        "3": "Square Enix|Bethesda|CD Projekt Red|Riot Games|Mojang|Naughty Dog|Supercell",
        "4": "FromSoftware|Bioware|Insomniac Games|Santa Monica Studio|Guerrilla Games|Remedy|Paradox Interactive",
        "5": "2K Games|Take-Two|THQ Nordic|Warner Bros. Games|Devolver Digital|Focus Entertainment|Sega Europe",
        "6": "id Software|Bungie|Respawn|DICE|Infinity Ward|Treyarch|Obsidian Entertainment",
        "7": "Larian Studios|Team Cherry|Innersloth|Coffee Stain|Kojima Productions|Crytek|NeocoreGames"
      },
      "aliases": {
        "ea": "Electronic Arts",
        "rockstar": "Rockstar Games",
        "epic": "Epic Games",
        "cdpr": "CD Projekt Red",
        "riot": "Riot Games",
        "kojima": "Kojima Productions"
      }
    },
    {
      "id": "krn_jat_battle_royale_videojatek",
      "group": "jatekos",
      "topicTag": "game",
      "style": "concrete",
      "prompt": "Battle royale videójáték",
      "hint": "Pl. olyan játék, ahol sokan ugranak be és csak egy marad talpon",
      "person": false,
      "wikiHints": [
        "battle royale",
        "videojatek",
        "tobbjatekos",
        "lovoldozos",
        "tulelo",
        "esport"
      ],
      "enWikiHints": [
        "battle royale game",
        "multiplayer",
        "shooter",
        "video game"
      ],
      "tiers": {
        "1": "Fortnite|PUBG|Apex Legends|Call of Duty: Warzone|Free Fire|Fall Guys|Brawl Stars",
        "2": "Tetris 99|Naraka: Bladepoint|Super Animal Royale|Realm Royale|Ring of Elysium|Escape from Tarkov|DayZ",
        "3": "H1Z1|Spellbreak|Vampire: The Masquerade - Bloodhunt|Super People|Scavengers|Darwin Project|Radical Heights",
        "4": "Rules of Survival|Knives Out|Cyber Hunter|Creative Destruction|ZombsRoyale.io|Surviv.io|Krunker.io",
        "5": "Pac-Man 99|F-Zero 99|Super Mario Bros. 35|Rumbleverse|Knockout City|Hyper Scape|Totally Accurate Battlegrounds",
        "6": "Firestorm|Blackout|Hazard Zone|CRSED: F.O.A.D.|Cuisine Royale|Fear the Wolves|Islands of Nyne",
        "7": "Bloodhunt|The Culling|Mavericks: Proving Grounds|Egress|Maelstrom|Last Tide|Population: One"
      },
      "aliases": {
        "warzone": "Call of Duty: Warzone",
        "apex": "Apex Legends",
        "pubg": "PUBG",
        "tabg": "Totally Accurate Battlegrounds",
        "bloodhunt": "Vampire: The Masquerade - Bloodhunt",
        "ff": "Free Fire"
      }
    },
    {
      "id": "krn_jat_kozepkori_vagy_kozelharci_fegyve",
      "group": "jatekos",
      "topicTag": "history",
      "style": "concrete",
      "prompt": "Középkori vagy közelharci fegyver",
      "hint": "Pl. kard, lándzsa vagy buzogány a lovagkorból",
      "person": false,
      "wikiHints": [
        "kozepkor",
        "fegyver",
        "kozelharci fegyver",
        "kard",
        "landzsa",
        "lovag"
      ],
      "enWikiHints": [
        "medieval weapon",
        "melee weapon",
        "sword",
        "polearm",
        "axe"
      ],
      "tiers": {
        "1": "kard|lándzsa|fejsze|balta|buzogány|tőr|kalapács",
        "2": "szablya|pallós|alabárd|fokos|kopja|bárd|pajzs",
        "3": "harci kalapács|csatabárd|kétkezes kard|rapír|tőrök helyett stilettó|katana|dárda",
        "4": "reggeli csillag|láncos buzogány|szigony|gerely|handzsár|szablyakard|pálca",
        "5": "gladius|claymore|flamberge|scimitar|wakizashi|naginata|nunchaku",
        "6": "bo bot|sai|kama|tonfa|kukri|machete|bicska",
        "7": "pallis|partizán|glaive|billhook|fauchard|cestus|boxer"
      },
      "aliases": {
        "kard": "kard",
        "landzsa": "lándzsa",
        "buzogany": "buzogány",
        "alabard": "alabárd",
        "csatabard": "csatabárd",
        "tor": "tőr"
      }
    },
    {
      "id": "krn_jat_szo_egy_allat_kicsinyere",
      "group": "jatekos",
      "topicTag": "animal",
      "style": "creative",
      "prompt": "Szó egy állat kicsinyére",
      "hint": "Pl. csikó, kiskutya, bocs vagy gidó",
      "person": false,
      "wikiHints": [
        "allatkicsiny",
        "allat",
        "szo",
        "nyelv",
        "bocs",
        "csiko"
      ],
      "enWikiHints": [
        "baby animal",
        "animal offspring",
        "cub",
        "foal",
        "calf"
      ],
      "tiers": {
        "1": "kölyök|csikó|borjú|malac|bárány|kiscica|kiskutya",
        "2": "bocs|gida|csibe|kiskacsa|kisliba|ebihal|fióka",
        "3": "kiscsibe|malacka|süldő|göböly|gidó|nyuszika|őzike",
        "4": "farkaskölyök|rókakölyök|oroszlánkölyök|medvebocs|kengurukölyök|pulyka csibe|gyerekfóka",
        "5": "heringivadék|ivadék|lárva|hernyó|báb|poronty|csemete",
        "6": "kiscsikó|kismalac|kiscápa|kisbéka|kispulyka|kiskecske|kisjuh",
        "7": "vadmalac|pőcsik|csődörcsikó|kancacsikó|üsző|tinó|bárányka"
      },
      "aliases": {
        "kolyok": "kölyök",
        "csiko": "csikó",
        "borju": "borjú",
        "barany": "bárány",
        "fioka": "fióka",
        "suldo": "süldő"
      }
    },
    {
      "id": "krn_jat_videojatek_mufaj",
      "group": "jatekos",
      "topicTag": "game",
      "style": "concrete",
      "prompt": "Videójáték-műfaj",
      "hint": "Pl. akció, szerepjáték, stratégia vagy platformer",
      "person": false,
      "wikiHints": [
        "videojatek mufaj",
        "gaming",
        "szerepjatek",
        "strategia",
        "fps",
        "platformer"
      ],
      "enWikiHints": [
        "video game genre",
        "rpg",
        "fps",
        "strategy",
        "platformer"
      ],
      "tiers": {
        "1": "akció|kaland|szerepjáték|stratégia|sport|verseny|szimulátor",
        "2": "FPS|TPS|battle royale|platformer|puzzle|horror|verekedős",
        "3": "MMORPG|MOBA|roguelike|sandbox|túlélő|lopakodós|ritmusjáték",
        "4": "RTS|körökre osztott stratégia|toronyvédő|vizuális regény|kártyajáték|táblás játék|party játék",
        "5": "metroidvania|soulslike|roguelite|open world|hack and slash|shoot 'em up|beat 'em up",
        "6": "point-and-click|interaktív film|szimuláció|városépítő|farmjáték|életszimulátor|mmo",
        "7": "autochess|deckbuilder|bullet hell|boomer shooter|walking simulator|dating sim|idle játék"
      },
      "aliases": {
        "rpg": "szerepjáték",
        "fps": "FPS",
        "tps": "TPS",
        "rts": "RTS",
        "moba": "MOBA",
        "mmorpg": "MMORPG"
      }
    },
    {
      "id": "krn_jat_palcikara_tuzott_etel_vagy_edess",
      "group": "jatekos",
      "topicTag": "food",
      "style": "creative",
      "prompt": "Pálcikára tűzött étel vagy édesség",
      "hint": "Pl. amit pálcán tartva eszünk, legyen sós vagy édes",
      "person": false,
      "wikiHints": [
        "palcika",
        "etel",
        "edesseg",
        "nyars",
        "jégkrém",
        "nyaloka"
      ],
      "enWikiHints": [
        "food on a stick",
        "skewer",
        "popsicle",
        "lollipop"
      ],
      "tiers": {
        "1": "nyalóka|jégkrém|vattacukor|saslik|rablóhús|cake pop|corndog",
        "2": "csirkenyárs|grillezett zöldségnyárs|mályvacukor|karamellás alma|csokis alma|gyümölcsnyárs|koktélcseresznye",
        "3": "yakitori|satay|kebab|souvlaki|kofta|mozzarella stick|sajtnyárs",
        "4": "csokis eper|csokis banán|fondü falat|kolbásznyárs|garnélanyárs|dango|tanghulu",
        "5": "kushiage|tako helyett takoyaki|spiral krumpli|tornado krumpli|pálcikás fagyi|pálcikás csoki|pálcikás karamell",
        "6": "churro helyett fánknyárs|hot-dog pálcikán|marshmallow|pálcikás szőlő|pálcikás dinnye|pálcikás sajt|olajbogyó pálcikán",
        "7": "kebab nyárs|báránynyárs|szalonnanyárs|gombanyárs|paprikanyárs|kukorica cső pálcikán|citrusnyárs"
      },
      "aliases": {
        "nyaloka": "nyalóka",
        "jegkrem": "jégkrém",
        "rablohus": "rablóhús",
        "corndog": "corndog",
        "cakepop": "cake pop",
        "malyvacukor": "mályvacukor"
      }
    },
    {
      "id": "krn_jat_olyan_sport_ahol_sipot_hasznal_a",
      "group": "jatekos",
      "topicTag": "sport",
      "style": "creative",
      "prompt": "Olyan sport, ahol sípot használ a bíró",
      "hint": "Pl. csapatsport vagy küzdősport, ahol a játékvezető síppal állítja meg a játékot",
      "person": false,
      "wikiHints": [
        "sport",
        "sip",
        "jatekvezeto",
        "biro",
        "foci",
        "kezilabda"
      ],
      "enWikiHints": [
        "referee whistle",
        "team sport",
        "football",
        "basketball",
        "hockey"
      ],
      "tiers": {
        "1": "labdarúgás|kosárlabda|kézilabda|röplabda|vízilabda|jégkorong|rögbi",
        "2": "futsal|strandröplabda|strandkézilabda|gyeplabda|amerikai foci|birkózás|ökölvívás",
        "3": "úszás|szinkronúszás|víz alatti rögbi|lacrosse|netball|korfball|floorball",
        "4": "görhoki|strandfoci|kajak-póló|súlylökés helyett futsal|pankráció|judo|karate",
        "5": "ausztrál foci|gael foci|hurling|shinty|bandy|görkorcsolya hoki|roller derby",
        "6": "kendo|taekwondo|muay thai|kick-box|szumó|gyaloglás helyett sprint indító|gerelyhajítás",
        "7": "krikett|baseball|softball|póló|lovaspóló|elefántpóló|szörf verseny"
      },
      "aliases": {
        "foci": "labdarúgás",
        "kosarlabda": "kosárlabda",
        "kezilabda": "kézilabda",
        "roplabda": "röplabda",
        "vizilabda": "vízilabda",
        "hoki": "jégkorong"
      }
    },
    {
      "id": "krn_jat_orszag_vagy_ia_vegzodesu_orszag",
      "group": "jatekos",
      "topicTag": "geo_country",
      "style": "creative",
      "prompt": "-ország vagy -ia végződésű ország",
      "hint": "Pl. Magyarország, Olaszország, Ausztrália, Románia",
      "person": false,
      "wikiHints": [
        "orszag",
        "allam",
        "foldrajz",
        "ia",
        "europa",
        "vilag"
      ],
      "enWikiHints": [
        "country",
        "nation",
        "geography",
        "europe",
        "world"
      ],
      "tiers": {
        "1": "Magyarország|Németország|Olaszország|Franciaország|Spanyolország|Lengyelország|Oroszország|Ausztria",
        "2": "Románia|Bulgária|Szerbia|Horvátország|Szlovákia|Szlovénia|Csehország|Görögország",
        "3": "Ausztrália|India|Indonézia|Malajzia|Mongólia|Arménia|Grúzia|Szíria",
        "4": "Nigéria|Algéria|Tunézia|Tanzánia|Zambia|Namíbia|Etiópia|Szomália",
        "5": "Bolívia|Kolumbia|Észtország|Lettország|Litvánia|Finnország|Svédország|Norvégia",
        "6": "Albánia|Macedónia|Bosznia-Hercegovina|Moldova|Örményország|Szaúd-Arábia|Jordánia|Kambodzsa",
        "7": "Mauritánia|Mikronézia|Saint Lucia|Gambia|Libéria|Szíriai Arab Köztársaság|Törökország|Írország"
      },
      "aliases": {
        "nemetorszag": "Németország",
        "olaszorszag": "Olaszország",
        "franciaorszag": "Franciaország",
        "spanyolorszag": "Spanyolország",
        "torokorszag": "Törökország",
        "irorszag": "Írország"
      }
    },
    {
      "id": "krn_jat_mar_elhunyt_zenesz_akit_ma_is_re",
      "group": "jatekos",
      "topicTag": "music",
      "style": "creative",
      "prompt": "Már elhunyt zenész, akit ma is rengetegen hallgatnak",
      "hint": "Pl. Freddie Mercury, Michael Jackson, Elvis Presley, Bob Marley",
      "person": true,
      "wikiHints": [
        "zenesz",
        "enekes",
        "elhunyt",
        "rock",
        "pop",
        "legenda"
      ],
      "enWikiHints": [
        "musician",
        "singer",
        "deceased",
        "legend",
        "rock star"
      ],
      "tiers": {
        "1": "Michael Jackson|Freddie Mercury|Elvis Presley|John Lennon|Bob Marley|David Bowie|Prince",
        "2": "Amy Winehouse|Whitney Houston|Tupac Shakur|Notorious B.I.G.|Kurt Cobain|Jimi Hendrix|Jim Morrison",
        "3": "Frank Sinatra|Johnny Cash|Aretha Franklin|Ray Charles|George Michael|Chester Bennington|Avicii",
        "4": "Mac Miller|Juice WRLD|XXXTentacion|Lil Peep|Pop Smoke|Nipsey Hussle|MF DOOM",
        "5": "Zámbó Jimmy|Somló Tamás|Cseh Tamás|Bódi László Cipő|Fábián Juli|Sikó|Tunió",
        "6": "Janis Joplin|Buddy Holly|Otis Redding|Marvin Gaye|Stevie Ray Vaughan|Lemmy Kilmister|Chris Cornell",
        "7": "Scott Weiland|Dolores O'Riordan|Sinéad O'Connor|Tina Turner|Liam Payne|Eddie Van Halen|Neil Peart"
      },
      "aliases": {
        "mj": "Michael Jackson",
        "freddie": "Freddie Mercury",
        "elvis": "Elvis Presley",
        "2pac": "Tupac Shakur",
        "biggie": "Notorious B.I.G.",
        "cipo": "Bódi László Cipő"
      }
    },
    {
      "id": "krn_jat_gyumolcs_vagy_zoldseg_ami_maganh",
      "group": "jatekos",
      "topicTag": "food",
      "style": "creative",
      "prompt": "Gyümölcs vagy zöldség, ami magánhangzóval kezdődik",
      "hint": "Pl. alma, ananász, eper, uborka, avokádó",
      "person": false,
      "wikiHints": [
        "gyumolcs",
        "zoldseg",
        "maganhangzo",
        "alma",
        "eper",
        "uborka"
      ],
      "enWikiHints": [
        "fruit",
        "vegetable",
        "apple",
        "strawberry",
        "cucumber"
      ],
      "tiers": {
        "1": "alma|eper|ananász|uborka|avokádó|egres|áfonya",
        "2": "almapaprika|aprószőlő|édesburgonya|édeskömény|olívabogyó|őszibarack|árpa",
        "3": "articsóka|endívia|acai bogyó|arónia|angol zeller|avokádókörte|áfonyabokor",
        "4": "édes paprika|édeskáposzta|őszibarack nektarin|asztalt szilva|asztalt szőlő|édesgyökér",
        "5": "acerola|ackee|ambarella|aloe vera|eperfa gyümölcse|édes szőlő|amaránt",
        "6": "aprikóz|amla|ugli gyümölcs|ube|ulluco|édes chili|édes borsó",
        "7": "aranyalma|aranygaluska tök|angolspárga|alakor|őszibarack lapos|édes mangó|édes körte"
      },
      "aliases": {
        "ananasz": "ananász",
        "avokado": "avokádó",
        "afonya": "áfonya",
        "oszibarack": "őszibarack",
        "edesburgonya": "édesburgonya"
      }
    },
    {
      "id": "krn_jat_kitalalt_utazasi_mod_vagy_jarmu",
      "group": "jatekos",
      "topicTag": "vehicle",
      "style": "creative",
      "prompt": "Kitalált utazási mód vagy jármű",
      "hint": "Pl. teleportálás, időgép, repülő szőnyeg, űrhajó, varázsseprű",
      "person": false,
      "wikiHints": [
        "sci-fi",
        "fantasy",
        "jarmu",
        "teleport",
        "idogep",
        "urhajo"
      ],
      "enWikiHints": [
        "fictional vehicle",
        "teleportation",
        "time machine",
        "spaceship",
        "broomstick"
      ],
      "tiers": {
        "1": "teleportálás|időgép|repülő szőnyeg|varázsseprű|repülő autó|űrhajó|Batmobil",
        "2": "Millennium Falcon|DeLorean|Enterprise|TARDIS|fénysebesség|hiperhajtómű|warp hajtómű",
        "3": "légdeszka|hoverboard|portálpisztoly|hoppanálás|Zsupszpor|Roxfort Expressz|sárkányháton",
        "4": "Nautilus|Halálcsillag|Tie Fighter|X-szárnyú|AT-AT|Sikló|Hétmérföldes csizma",
        "5": "Jetpack|féreglyuk|csillagkapu|szubspace|teleportkapu|krio-álom űrhajó|Fényciklus",
        "6": "Bifröszt|Pegazus|Griff|Légjáró|Gőzhajó az égen|Égi kalózhajó|Varázskocsi",
        "7": "Sandcrawler|Speeder Bike|Podracer|Jedi Starfighter|Serenity|Rocinante|Nostromo"
      },
      "aliases": {
        "teleport": "teleportálás",
        "idogep": "időgép",
        "sepruny": "varázsseprű",
        "x-wing": "X-szárnyú",
        "delorean": "DeLorean",
        "tardis": "TARDIS"
      }
    },
    {
      "id": "krn_jat_felnotteknek_szolo_rajzfilmsoroz",
      "group": "jatekos",
      "topicTag": "film",
      "style": "concrete",
      "prompt": "Felnőtteknek szóló rajzfilmsorozat",
      "hint": "Pl. South Park, Simpson család, Family Guy, Rick és Morty",
      "person": false,
      "wikiHints": [
        "rajzfilm",
        "animacio",
        "sorozat",
        "felnott",
        "humor",
        "szatira"
      ],
      "enWikiHints": [
        "adult animation",
        "cartoon",
        "south park",
        "simpsons",
        "family guy"
      ],
      "tiers": {
        "1": "South Park|Simpson család|Family Guy|Rick és Morty|Futurama|BoJack Horseman",
        "2": "Archer|Amerikai fater|Bob burgerfalodája|Beavis és Butt-head|King of the Hill|Daria",
        "3": "Big Mouth|Disenchantment|F is for Family|Solar Opposites|Close Enough|Tuca és Bertie",
        "4": "Invincible|Castlevania|Arcane|Hazbin Hotel|Helluva Boss|Love, Death & Robots|Cyberpunk: Edgerunners",
        "5": "Aqua Teen Hunger Force|Robot Chicken|The Venture Bros.|Metalocalypse|Harvey Birdman|Space Ghost Coast to Coast",
        "6": "Primal|Smiling Friends|Inside Job|Final Space|Paradise PD|Brickleberry|Hoops",
        "7": "Dr. Katz|Home Movies|Sealab 2021|Squidbillies|Superjail!|Mr. Pickles|King Star King"
      },
      "aliases": {
        "simpsons": "Simpson család",
        "rick and morty": "Rick és Morty",
        "american dad": "Amerikai fater",
        "bobs burgers": "Bob burgerfalodája",
        "bojack": "BoJack Horseman"
      }
    },
    {
      "id": "krn_jat_filmes_karakter_akit_tobb_szines",
      "group": "jatekos",
      "topicTag": "film",
      "style": "creative",
      "prompt": "Filmes karakter, akit több színész is eljátszott",
      "hint": "Pl. James Bond, Batman, Pókember, Joker, Superman, Sherlock Holmes",
      "person": false,
      "wikiHints": [
        "film",
        "karakter",
        "szinesz",
        "batman",
        "james bond",
        "joker"
      ],
      "enWikiHints": [
        "film character",
        "multiple actors",
        "batman",
        "james bond",
        "spider-man"
      ],
      "tiers": {
        "1": "James Bond|Batman|Pókember|Superman|Joker|Sherlock Holmes|Drakula",
        "2": "Hulk|Albus Dumbledore|Macskanő|Hannibal Lecter|Zorro|Tarzan|Frankenstein szörnye",
        "3": "Jack Ryan|Spock|Vérfarkas|Grinch|Willy Wonka|Robin Hood|D'Artagnan",
        "4": "Clarice Starling|Sarah Connor|Ellen Ripley|Lara Croft|Mad Max|Kétarc|Pingvin",
        "5": "Magneto|Charles Xavier|Jean Grey|Fantasztikus Négyes|Mr. Fantastic|Láthatatlan Lány|Lény",
        "6": "Dorian Gray|Jekyll és Hyde|Hercule Poirot|Miss Marple|Arsène Lupin|Múmia|King Kong",
        "7": "Godzilla|Szellem|Fantomas|Szupermenné|Pán Péter|Alíz|Király Artúr"
      },
      "aliases": {
        "bond": "James Bond",
        "spiderman": "Pókember",
        "dumbledore": "Albus Dumbledore",
        "sherlock": "Sherlock Holmes",
        "poirot": "Hercule Poirot"
      }
    },
    {
      "id": "krn_jat_dolog_amit_a_telefonod_fotoszerk",
      "group": "jatekos",
      "topicTag": "tech",
      "style": "creative",
      "prompt": "Dolog, amit a telefonod fotószerkesztőjében csinálhatsz egy képpel",
      "hint": "Pl. vágás, forgatás, szűrő, fényerő, kontraszt, szöveg",
      "person": false,
      "wikiHints": [
        "fotoszerkeszto",
        "telefon",
        "kep",
        "vagas",
        "szuro",
        "fenyero"
      ],
      "enWikiHints": [
        "photo editor",
        "crop",
        "filter",
        "brightness",
        "contrast"
      ],
      "tiers": {
        "1": "vágás|forgatás|szűrő|fényerő|kontraszt|szöveg hozzáadása|törlés",
        "2": "telítettség|élesítés|elhomályosítás|tükrözés|fekete-fehérre alakítás|matrica|rajzolás",
        "3": "árnyékok|csúcspontok|színhőmérséklet|fehéregyensúly|vignettálás|expozíció|kijelölés",
        "4": "háttér eltávolítása|objektum eltávolítása|vörös szem eltávolítása|kiegyenesítés|perspektíva|keret|kollázs",
        "5": "fényudvar|zajcsökkentés|textúra|tisztaság|színezet|fényesség|szaturáció",
        "6": "görbe állítása|színcsatorna|dupla expozíció|HDR|szétszedés|maszkolás|rétegezés",
        "7": "LUT alkalmazása|kromatikus aberráció|lencsetorzítás|szemcsésség|mozaik|pixelesítés|bokeh"
      },
      "aliases": {
        "crop": "vágás",
        "filter": "szűrő",
        "blur": "elhomályosítás",
        "ff": "fekete-fehérre alakítás",
        "matrica": "matrica"
      }
    },
    {
      "id": "krn_jat_tarsas_vagy_kartyajatek_amit_ket",
      "group": "jatekos",
      "topicTag": "game",
      "style": "creative",
      "prompt": "Társas- vagy kártyajáték, amit ketten a legjobb játszani",
      "hint": "Pl. sakk, dámajáték, malom, torpedó, 7 Csoda Párbaj",
      "person": false,
      "wikiHints": [
        "tarsasjatek",
        "kartyajatek",
        "ketfos",
        "sakk",
        "dama",
        "malom"
      ],
      "enWikiHints": [
        "two-player game",
        "board game",
        "card game",
        "chess",
        "checkers"
      ],
      "tiers": {
        "1": "sakk|dámajáték|malom|torpedó|UNO|snapszer|ultijáték",
        "2": "7 Csoda Párbaj|Patchwork|Jaipur|Carcassonne|Azul|Splendor Párbaj|Backgammon",
        "3": "Go|Othello|Connect 4|Mastermind|Találj ki|Róka és liba|Mancala",
        "4": "Hive|Onitama|Lost Cities|Hanamikoji|Schotten Totten|Star Realms|Hero Realms",
        "5": "Twilight Struggle|Watergate|Codenames Párbaj|Királydomino|Cascadia|Sagrada|Santorini",
        "6": "Kártya háború|Fekete Péter|Zsír|Huszonegy|Csapd le csacsi|Makk|Piros",
        "7": "Cribbage|Gin Rummy|Spades|Kribbidzs|Shogi|Xiangqi|Arimaa"
      },
      "aliases": {
        "dama": "dámajáték",
        "torpedo": "torpedó",
        "uno": "UNO",
        "7 csoda": "7 Csoda Párbaj",
        "connect4": "Connect 4"
      }
    },
    {
      "id": "krn_jat_hely_ahol_keszpenzt_szoktak_tart",
      "group": "jatekos",
      "topicTag": "home",
      "style": "creative",
      "prompt": "Hely, ahol készpénzt szoktak tartani",
      "hint": "Pl. pénztárca, kassza, bank, széf, malacpersely, fiók",
      "person": false,
      "wikiHints": [
        "keszpenz",
        "penztarca",
        "bank",
        "szef",
        "kassza",
        "malacpersely"
      ],
      "enWikiHints": [
        "cash storage",
        "wallet",
        "safe",
        "piggy bank",
        "register"
      ],
      "tiers": {
        "1": "pénztárca|bank|széf|kassza|malacpersely|pénztárgép|zseb",
        "2": "boríték|fiók|párna alatt|matrac alatt|táska|pénzszállító autó|ATM",
        "3": "trezor|bankfiók|szekrény|könyv között|befőttesüveg|bádogdoboz|pénzkazetta",
        "4": "pénzöv|övtáska|cipő|zokni|pénzcsipesz|pénzeszsák|kasszafiók",
        "5": "bőrönd|kesztyűtartó|konyhaszekrény|bútor rejtekhely|padló alatt|falba épített széf|pincérerszény",
        "6": "adománygyűjtő doboz|persely|templomi persely|pénzautomata|váltóiroda|zálogház",
        "7": "bőrerszény|bugyelláris|tárcsa|kincsesláda|kincstár|aranyraktár|páncélterem"
      },
      "aliases": {
        "penztarca": "pénztárca",
        "szef": "széf",
        "persely": "malacpersely",
        "atm": "ATM",
        "penzov": "pénzöv"
      }
    },
    {
      "id": "krn_jat_hazimunka_amit_sokan_halogatnak",
      "group": "jatekos",
      "topicTag": "home",
      "style": "creative",
      "prompt": "Házimunka, amit sokan halogatnak",
      "hint": "Pl. vasalás, ablakpucolás, porszívózás, mosogatás, vízkőtelenítés",
      "person": false,
      "wikiHints": [
        "hazimunka",
        "takaritas",
        "vasalas",
        "mosogatas",
        "porszivozas",
        "ablak"
      ],
      "enWikiHints": [
        "housework",
        "chores",
        "ironing",
        "dishes",
        "cleaning"
      ],
      "tiers": {
        "1": "vasalás|ablakpucolás|mosogatás|porszívózás|felmosás|portörlés|wc takarítás",
        "2": "sütőtisztítás|hűtőtakarítás|fürdőszoba takarítás|szemétlevitel|teregetés|ruhák összehajtogatása|ágyneműcsere",
        "3": "függönymosás|szőnyegtisztítás|vízkőtelenítés|lefolyótisztítás|fűnyírás|gyomlálás|lomtalanítás",
        "4": "mosógéptisztítás|mosogatógép kipakolása|cipőpucolás|pókhálózás|csillártisztítás|radiátor portalanítás|párkány letörlése",
        "5": "gardróbrendezés|kamratakarítás|garázstakarítás|erkélyseprés|teraszmosás|kuka kimosása|szagelszívó zsírtalanítás",
        "6": "konyhaszekrény rendszerezése|evőeszköztartó kimosása|fugatisztítás|ablakkeret lemosása|ajtófélfa letörlése|billentyűzet tisztítása",
        "7": "kültéri redőny mosása|ereszcsatorna tisztítása|kémény környéke|pincetakarítás|padlásrendezés|jégoldás a hűtőben"
      },
      "aliases": {
        "vasalas": "vasalás",
        "ablakpucolas": "ablakpucolás",
        "porszivozas": "porszívózás",
        "mosogatas": "mosogatás",
        "funyiras": "fűnyírás"
      }
    },
    {
      "id": "krn_jat_pancelos_vagy_hazas_allat",
      "group": "jatekos",
      "topicTag": "animal",
      "style": "creative",
      "prompt": "Páncélos vagy házas állat",
      "hint": "Pl. teknős, csiga, rák, homár, tatu, tobzoska",
      "person": false,
      "wikiHints": [
        "pancel",
        "haz",
        "teknos",
        "csiga",
        "rak",
        "tatu"
      ],
      "enWikiHints": [
        "armored animal",
        "shelled animal",
        "turtle",
        "snail",
        "crab"
      ],
      "tiers": {
        "1": "teknős|csiga|rák|homár|kagyló|tatu|sün",
        "2": "éti csiga|remeterák|tarisznyarák|osztriga|kagylóhéj|tobzoska|szarvasbogár",
        "3": "katicabogár|bogár|garnélarák|languszta|scampi|tengeri sün|tengeri csiga",
        "4": "édesvízi rák|folyami rák|mocsári teknős|görög teknős|ékszerteknős|sarkantyús teknős|óriásteknős",
        "5": "tűzcsiga|csíkostestű csiga|kúpcsiga|párduckagyló|szívkagyló|kékkagyló|sügér",
        "6": "tarantella bogár|orrszarvúbogár|cserebogár|kárminpiros rák|páncélos harcsa|páncélos csuka|tűzhal",
        "7": "nautilus|tengeri csillag páncélos|patkórák|evezőlábú rák|ászkarák|pincebogár|gömbászka"
      },
      "aliases": {
        "teknos": "teknős",
        "rak": "rák",
        "homar": "homár",
        "sun": "sün",
        "katica": "katicabogár"
      }
    },
    {
      "id": "krn_jat_hires_robot_filmbol_vagy_mesebol",
      "group": "jatekos",
      "topicTag": "film",
      "style": "concrete",
      "prompt": "Híres robot filmből vagy meséből",
      "hint": "Pl. R2-D2, C-3PO, WALL-E, Terminátor, Optimus Prime, Bender",
      "person": false,
      "wikiHints": [
        "robot",
        "film",
        "mese",
        "sci-fi",
        "r2-d2",
        "terminator"
      ],
      "enWikiHints": [
        "fictional robot",
        "sci-fi",
        "r2-d2",
        "terminator",
        "wall-e"
      ],
      "tiers": {
        "1": "R2-D2|C-3PO|WALL-E|Terminátor|Optimus Prime|Bumblebee|Bender",
        "2": "BB-8|Robotzsaru|Baymax|Vasóriás|Data|T-1000|EVE",
        "3": "Ultron|Vízió|K-2SO|Megatron|Starscream|Hal 9000|Chappie",
        "4": "Sonny|Jarvis|Friday|GLaDOS|Astro Boy|Doraemon|Rosie",
        "5": "Johnny 5|Marvin|Gort|Robby a robot|Maria|A.I. David|Ash",
        "6": "Bishop|TARS|CASE|IG-88|IG-11|General Grievous|Claptrap",
        "7": "KITT|Mechagodzilla|Voltron|Gundam|Mazinger Z|Nono|K9"
      },
      "aliases": {
        "r2d2": "R2-D2",
        "c3po": "C-3PO",
        "walle": "WALL-E",
        "terminator": "Terminátor",
        "robocop": "Robotzsaru"
      }
    },
    {
      "id": "krn_jat_valami_ami_csak_sotetben_igazan",
      "group": "jatekos",
      "topicTag": "nature",
      "style": "creative",
      "prompt": "Valami, ami csak sötétben igazán látványos",
      "hint": "Pl. csillagok, tűzijáték, sarki fény, szentjánosbogár, neonfény",
      "person": false,
      "wikiHints": [
        "sotet",
        "feny",
        "csillag",
        "tuzijatek",
        "sarki feny",
        "neon"
      ],
      "enWikiHints": [
        "glow in the dark",
        "fireworks",
        "aurora",
        "stars",
        "firefly"
      ],
      "tiers": {
        "1": "csillagok|tűzijáték|sarki fény|szentjánosbogár|neonfény|holdfény|gyertyafény",
        "2": "Tejút|csillaghullás|meteorraj|villámlás|tábortűz|szikraszórós|lampion",
        "3": "UV-fény|lézershow|fényshow|projektor|mozi|karácsonyfaégő|világítótorony",
        "4": "foszforeszkáló csillag|világító karkötő|glow stick|biolumineszcens algák|világító medúza|lávafolyam",
        "5": "városi fények|éjszakai látkép|reflektor|fényszóró|kivilágított híd|kivilágított épület|színes szökőkút",
        "6": "napfogyatkozás|holdfogyatkozás|üstökös|fáklya|csillagszóró|lámpás|gyertya",
        "7": "plazmagömb|száloptikás lámpa|lézerhárfa|fényfestés|mapping|neonreklám|vörös hold"
      },
      "aliases": {
        "tuzijatek": "tűzijáték",
        "aurora": "sarki fény",
        "tejút": "Tejút",
        "tabortuz": "tábortűz",
        "uv feny": "UV-fény"
      }
    },
    {
      "id": "krn_jat_belso_nezetes_lovoldozos_jatek_f",
      "group": "jatekos",
      "topicTag": "game",
      "style": "concrete",
      "prompt": "Belső nézetes lövöldözős játék (FPS)",
      "hint": "Pl. olyan videójáték, ahol a karakter szemével látod a fegyvert",
      "person": false,
      "wikiHints": [
        "fps",
        "lovoldozos",
        "videojatek",
        "counter strike",
        "call of duty",
        "doom",
        "valorant"
      ],
      "enWikiHints": [
        "first-person shooter",
        "fps game",
        "video game",
        "shooter"
      ],
      "tiers": {
        "1": "Counter-Strike|Call of Duty|Doom|Valorant|Overwatch|Halo|Battlefield",
        "2": "Apex Legends|Half-Life|Quake|Rainbow Six Siege|Far Cry|Destiny|Titanfall|Team Fortress 2",
        "3": "Wolfenstein|BioShock|Portal|Left 4 Dead|Borderlands|Metro|Crysis|Escape from Tarkov",
        "4": "Payday|PUBG|Rust|Arma|Unreal Tournament|Serious Sam|Duke Nukem|S.T.A.L.K.E.R.",
        "5": "Doom Eternal|Warface|CrossFire|Paladins|Hunt: Showdown|Insurgency|Hell Let Loose|Squad",
        "6": "Bulletstorm|Painkiller|GoldenEye 007|Medal of Honor|F.E.A.R.|Killzone|Resistance|Tribes",
        "7": "Ultrakill|Dusk|Prodeus|Splitgate|The Finals|Ready or Not|Six Days in Fallujah|Trepang2"
      },
      "aliases": {
        "cs": "Counter-Strike",
        "csgo": "Counter-Strike",
        "cs2": "Counter-Strike",
        "cod": "Call of Duty",
        "tf2": "Team Fortress 2",
        "r6": "Rainbow Six Siege"
      }
    },
    {
      "id": "krn_jat_kitalalt_vampir_verfarkas_vagy_s",
      "group": "jatekos",
      "topicTag": "film",
      "style": "creative",
      "prompt": "Kitalált vámpír, vérfarkas vagy szellem",
      "hint": "Pl. ismert horror-, mese- vagy fantasy-karakter",
      "person": false,
      "wikiHints": [
        "vampir",
        "verfarkas",
        "szellem",
        "drakula",
        "casper",
        "alkonyat",
        "karakter"
      ],
      "enWikiHints": [
        "fictional vampire",
        "werewolf",
        "ghost",
        "dracula"
      ],
      "tiers": {
        "1": "Drakula|Edward Cullen|Casper|Lestat|Jacob Black|Félicia|Szellemlovas",
        "2": "Blade|Selene|Alucard|Remus Lupin|Félig Fej nélküli Nick|Hógolyó|Mavis|Szelim",
        "3": "Damon Salvatore|Stefan Salvatore|Buffy|Angel|Spike|Nosferatu|Carmilla|Moaning Myrtle",
        "4": "Peeves|Beetlejuice|Slimer|Szürke Hölgy|Véres Báró|Kövér Barát|Szörnyella|Vérfarkas Fenrir",
        "5": "Marceline|Dio Brando|Seras Victoria|Morbius|Nandor|Laszlo|Nadja|Colin Robinson",
        "6": "Count Chocula|Ahok|Voldemort szelleme|Jacob Marley|A karácsony szelleme|Banquo szelleme|Hamlet apja|Samara",
        "7": "Viktor|Markus Corvinus|Lucian|Aro|Caius|Marcus|Barnabas Collins|Akasha"
      },
      "aliases": {
        "drakula": "Drakula",
        "edward": "Edward Cullen",
        "casper": "Casper",
        "lupin": "Remus Lupin",
        "damon": "Damon Salvatore",
        "stefan": "Stefan Salvatore"
      }
    },
    {
      "id": "krn_jat_klasszikus_film_ami_2010_elott_j",
      "group": "jatekos",
      "topicTag": "film",
      "style": "creative",
      "prompt": "Klasszikus film, ami 2010 előtt jelent meg",
      "hint": "Pl. olyan világhírű mozifilm, amit szinte mindenki látott",
      "person": false,
      "wikiHints": [
        "klasszikus film",
        "mozi",
        "titanic",
        "matrix",
        "keresztapa",
        "forrest gump",
        "star wars"
      ],
      "enWikiHints": [
        "classic film",
        "cinema",
        "movie",
        "academy award"
      ],
      "tiers": {
        "1": "Titanic|Forrest Gump|A keresztapa|Mátrix|Csillagok háborúja|A Gyűrűk Ura|Jurassic Park",
        "2": "Ponyvaregény|A remény rabjai|Harcosok klubja|Gladiátor|A sötét lovag|Vissza a jövőbe|Reszkessetek, betörők!",
        "3": "A zöld mérföld|A bárányok hallgatnak|Hetedik|Szellem|A majmok bolygója|Indiana Jones|Terminátor",
        "4": "E.T.|Cápa|Alien|Rambo|Rocky|Die Hard|A muzsika hangja|Az oroszlánkirály",
        "5": "Casablanca|Elfújta a szél|Aranypolgár|Psycho|Ragyogás|Mechanikus narancs|Taxi Driver|Nagymenők",
        "6": "Apokalipszis most|A sebhelyesarcú|Amerikai szépség|Donnie Darko|Memento|Amélie|Chihiro Szellemországban|A zongorista",
        "7": "Pán labirintusa|Becstelen brigantyk|Nem vénnek való vidék|Vérző olaj|A tégla|A presztízs|Zodiákus|Oldboy"
      },
      "aliases": {
        "gyuruk ura": "A Gyűrűk Ura",
        "keresztapa": "A keresztapa",
        "matrix": "Mátrix",
        "star wars": "Csillagok háborúja",
        "pulp fiction": "Ponyvaregény",
        "fight club": "Harcosok klubja"
      }
    },
    {
      "id": "krn_jat_film_amiben_beszelo_allat_a_fosz",
      "group": "jatekos",
      "topicTag": "film",
      "style": "creative",
      "prompt": "Film, amiben beszélő állat a főszereplő",
      "hint": "Pl. rajzfilm vagy családi film, ahol egy állat a történet központi alakja",
      "person": false,
      "wikiHints": [
        "beszelo allat",
        "rajzfilm",
        "animacio",
        "oroszlankiraly",
        "shrek",
        "zootropolis",
        "babe"
      ],
      "enWikiHints": [
        "talking animal film",
        "animated film",
        "disney",
        "dreamworks"
      ],
      "tiers": {
        "1": "Az oroszlánkirály|Némó nyomában|Shrek|Zootropolis|Madagaszkár|Jégkorszak|Kung Fu Panda",
        "2": "L'ecsó|Babe|Scooby-Doo|Garfield|Alvin és a mókusok|Ted|Stuart Little|A dzsungel könyve",
        "3": "Bambi|Dumbo|101 kiskutya|Macskarisztokraták|Susi és Tekergő|A kis kedvencek titkos élete|Énekelj!|Szenilla nyomában",
        "4": "Bambi 2|Mackótestvér|Csibefutam|Túl a sövényen|Vadkaland|Rango|Ferdinánd|Nyúl Péter",
        "5": "Dr. Dolittle|Beethoven|Balto|Spirit|A róka és a kutya|Mulan|Kuzco|Csipkerózsika",
        "6": "Kutyák és macskák|Padington|A kincses bolygó|A kis hableány|Pán Péter|Robin Hood|Oliver és társai|A hihetetlen család",
        "7": "Szellemirtók|Csizmás, a kandúr|A rosszfiúk|Kacsamesék|A majmok bolygója|Horton|Rio|Kémesítve"
      },
      "aliases": {
        "oroszlankiraly": "Az oroszlánkirály",
        "nemo": "Némó nyomában",
        "lecso": "L'ecsó",
        "ice age": "Jégkorszak",
        "ratatouille": "L'ecsó",
        "paddington": "Padington"
      }
    },
    {
      "id": "krn_jat_idoutazasrol_szolo_film",
      "group": "jatekos",
      "topicTag": "film",
      "style": "creative",
      "prompt": "Időutazásról szóló film",
      "hint": "Pl. olyan sci-fi vagy vígjáték, ahol a szereplők a múltba vagy a jövőbe ugranak",
      "person": false,
      "wikiHints": [
        "idoutazas",
        "sci-fi",
        "vissza a jovobe",
        "terminator",
        "tenet",
        "interstellar",
        "film"
      ],
      "enWikiHints": [
        "time travel film",
        "science fiction",
        "back to the future",
        "time loop"
      ],
      "tiers": {
        "1": "Vissza a jövőbe|Terminátor|Idétlen időkig|Tenet|Csillagok között|A holnap határa",
        "2": "Pillangó-hatás|Looper|12 majom|Donnie Darko|Az időutazó felesége|Időről időre|X-Men: Az eljövendő múlt napjai",
        "3": "Bosszúállók: Végjáték|Harry Potter és az azkabani fogoly|Déjà Vu|Forráskód|Predestination|A holnapután|Bill és Ted",
        "4": "Az időgép|Primer|Időhurok|Coherence|Palm Springs|Boldog halálnapot!|Az első ember|Projekt Almanac",
        "5": "A majmok bolygója|Időzsaru|A frekvencia|Pillangó-hatás 2|Különleges jelentés|A sziget|Fekete tükör|Az ötödik elem",
        "6": "Szilánkok|A jövő háborúja|Időbanditák|Szökés a jövőből|A lány, aki átugrotta az időt|A ház a tónál|Valahol időben|Kettős élet",
        "7": "Tudomány és varázslat|Időgép 2002|A múlt fogságában|A jövő nyomában|Az idő urai|Végső visszaszámlálás|Időzavar|Sötét város"
      },
      "aliases": {
        "back to the future": "Vissza a jövőbe",
        "terminator": "Terminátor",
        "interstellar": "Csillagok között",
        "edge of tomorrow": "A holnap határa",
        "groundhog day": "Idétlen időkig",
        "source code": "Forráskód"
      }
    },
    {
      "id": "krn_jat_ismert_videojatek_konzolra_vagy",
      "group": "jatekos",
      "topicTag": "game",
      "style": "concrete",
      "prompt": "Ismert videójáték konzolra vagy PC-re",
      "hint": "Pl. olyan népszerű játék, amivel sokan játszanak otthon",
      "person": false,
      "wikiHints": [
        "videojatek",
        "pc",
        "konzol",
        "minecraft",
        "gta",
        "fifa",
        "fortnite"
      ],
      "enWikiHints": [
        "video game",
        "pc game",
        "console game",
        "best selling games"
      ],
      "tiers": {
        "1": "Minecraft|GTA V|Fortnite|FIFA|The Witcher 3|Super Mario|League of Legends",
        "2": "Counter-Strike|Call of Duty|Red Dead Redemption 2|Skyrim|Cyberpunk 2077|God of War|The Last of Us|Valorant",
        "3": "Elden Ring|Assassin's Creed|World of Warcraft|The Sims|Roblox|Rocket League|Among Us|Portal",
        "4": "Dark Souls|Fallout|Resident Evil|Horizon Zero Dawn|Uncharted|Zelda|Pokémon|Stardew Valley",
        "5": "Baldur's Gate 3|Hades|Hollow Knight|Terraria|Need for Speed|Mortal Kombat|Street Fighter|Tekken",
        "6": "Half-Life|Mass Effect|BioShock|Doom|Far Cry|Tomb Raider|Spider-Man|Batman: Arkham",
        "7": "Dota 2|Overwatch|Apex Legends|Destiny 2|Diablo|StarCraft|Civilization|Total War"
      },
      "aliases": {
        "gta": "GTA V",
        "lol": "League of Legends",
        "wow": "World of Warcraft",
        "rdr2": "Red Dead Redemption 2",
        "witcher": "The Witcher 3",
        "bg3": "Baldur's Gate 3"
      }
    },
    {
      "id": "krn_jat_regi_vagy_uj_mese_a_cartoon_netw",
      "group": "jatekos",
      "topicTag": "film",
      "style": "concrete",
      "prompt": "Régi vagy új mese a Cartoon Networkről vagy Disney-ről",
      "hint": "Pl. tévés rajzfilmsorozat, amin felnőttél vagy ma nézik a gyerekek",
      "person": false,
      "wikiHints": [
        "cartoon network",
        "disney",
        "mese",
        "rajzfilm",
        "dexter",
        "tom es jerry",
        "pindur pandurok"
      ],
      "enWikiHints": [
        "cartoon network",
        "disney channel",
        "animated series",
        "cartoon"
      ],
      "tiers": {
        "1": "Tom és Jerry|Scooby-Doo|Pindur Pandúrok|Dexter laboratóriuma|Kalandra fel!|Phineas és Ferb|Boci és Pipi",
        "2": "Bátor, a gyáva kutya|Ben 10|Szamuráj Jack|Parkműsor|Gumball csodálatos világa|Rejtélyek városkája|Mickey egér klubháza",
        "3": "Ed, Edd és Eddy|Johnny Bravo|Én vagyok Menyét|Fosterék háza képzeletbeli barátoknak|Kémkölykök|Kim Possible|Lilo és Stitch",
        "4": "Tini Titánok|Steven Universe|Csillag kontra Gonosz Erők|A bagolyház|Kacsamesék|Csipet Csapat|Gumimacik",
        "5": "Pókember|Vasember|X-Men|Batman|Született kémek|Bakugan|Yu-Gi-Oh!|Flintstones",
        "6": "Frédi és Béni|A Jetson család|Bolyhoska|Kígyó|Bajnokok|Clarence|Medvetesók|Túl a kerítésen",
        "7": "Aladdin|Hercules|Timon és Pumbaa|Hétfő|Boci|Királyi akadémia|Szófia hercegnő|Milo Murphy törvénye"
      },
      "aliases": {
        "dexter": "Dexter laboratóriuma",
        "gumball": "Gumball csodálatos világa",
        "gravity falls": "Rejtélyek városkája",
        "adventure time": "Kalandra fel!",
        "regular show": "Parkműsor",
        "bator": "Bátor, a gyáva kutya"
      }
    },
    {
      "id": "krn_jat_szuperhos_aki_tud_repulni",
      "group": "jatekos",
      "topicTag": "film",
      "style": "creative",
      "prompt": "Szuperhős, aki tud repülni",
      "hint": "Pl. Marvel- vagy DC-hős, aki a levegőben közlekedik",
      "person": false,
      "wikiHints": [
        "szuperhos",
        "repules",
        "marvel",
        "dc",
        "superman",
        "vasember",
        "thor"
      ],
      "enWikiHints": [
        "superhero",
        "flight",
        "marvel",
        "dc comics"
      ],
      "tiers": {
        "1": "Superman|Vasember|Thor|Csodanő|Zöld Lámpás|Marvel Kapitány|Vízió",
        "2": "Skarlát Boszorkány|Doctor Strange|Sólyom|Shazam|Supergirl|Hadjárat|Silver Surfer",
        "3": "Fekete Villám|Hawkgirl|Hawkman|Nova|Adam Warlock|Sentry|Blue Beetle|Cyborg",
        "4": "Vihar|Főnix|Rogue|Jean Grey|Magneto|Starfire|Raven|Invincible",
        "5": "Homelander|Omni-Man|Valkűr|Wasp|Csillag-lord|Mantis|Kestrel|Booster Gold",
        "6": "Firestorm|Martian Manhunter|Miss Martian|Superboy|Power Girl|Bizarro|Mera|Namor",
        "7": "Ikaris|Sersi|Sunspot|Cannonball|Angel|Archangel|Banshee|Spectrum"
      },
      "aliases": {
        "iron man": "Vasember",
        "wonder woman": "Csodanő",
        "green lantern": "Zöld Lámpás",
        "captain marvel": "Marvel Kapitány",
        "storm": "Vihar",
        "falcon": "Sólyom"
      }
    },
    {
      "id": "krn_jat_ismerkedos_app",
      "group": "jatekos",
      "topicTag": "tech",
      "style": "concrete",
      "prompt": "Ismerkedős app",
      "hint": "Pl. olyan mobilalkalmazás, ahol párt vagy barátokat lehet keresni",
      "person": false,
      "wikiHints": [
        "ismerkedos app",
        "tinder",
        "bumble",
        "badoo",
        "hinge",
        "tarskereso",
        "randi"
      ],
      "enWikiHints": [
        "dating app",
        "tinder",
        "bumble",
        "online dating"
      ],
      "tiers": {
        "1": "Tinder|Bumble|Badoo|Hinge|OkCupid|Grindr",
        "2": "Randivonal|Pár.hu|Elittárs|Happn|Lovoo|Match",
        "3": "Facebook Társkereső|Coffee Meets Bagel|Boo|Plenty of Fish|Zoosk|Meetic",
        "4": "Raya|Feeld|HER|Taimi|Pure|Thursday",
        "5": "Wizz|Yubo|Breeze|Inner Circle|Luxy|eHarmony",
        "6": "Chispa|Muzz|JDate|SilverSingles|OurTime|Christian Mingle",
        "7": "Szív.hu|CsakRandi|Randi.hu|Párom.hu|Társkereső.hu|Be2"
      },
      "aliases": {
        "tinder": "Tinder",
        "bumble": "Bumble",
        "badoo": "Badoo",
        "hinge": "Hinge",
        "okcupid": "OkCupid",
        "fb dating": "Facebook Társkereső"
      }
    },
    {
      "id": "krn_jat_muvelet_amit_billentyukombinacio",
      "group": "jatekos",
      "topicTag": "tech",
      "style": "creative",
      "prompt": "Művelet, amit billentyűkombinációval szoktunk csinálni",
      "hint": "Pl. Ctrl+C vagy Ctrl+V, de lehet más gyorsparancs is",
      "person": false,
      "wikiHints": [
        "billentyukombinacio",
        "gyorsparancs",
        "ctrl c",
        "ctrl v",
        "masolas",
        "beillesztes",
        "mentes"
      ],
      "enWikiHints": [
        "keyboard shortcut",
        "copy paste",
        "undo",
        "save"
      ],
      "tiers": {
        "1": "Másolás|Beillesztés|Kivágás|Visszavonás|Mentés|Mind kijelölése|Nyomtatás",
        "2": "Újra csinálás|Keresés|Ablakváltás|Bezárás|Új lap megnyitása|Képernyőkép|Zárolás",
        "3": "Félkövér|Dőlt|Aláhúzás|Oldal frissítése|Új ablak|Nagyítás|Kicsinyítés",
        "4": "Feladatkezelő megnyitása|Csere|Letöltések|Előzmények|Könyvjelző|Bezárt lap visszahozása|Asztal megjelenítése",
        "5": "Kis- és nagybetű váltás|Kép mentése|Ablak minimalizálása|Ablak maximalizálása|Teljes képernyő|Kijelzők váltása|Hangnémítás",
        "6": "Törlés lomtár nélkül|Átnevezés|Mappa létrehozása|Fájlkezelő megnyitása|Futtatás|Emoji panel|Ragasztó tábla",
        "7": "Szöveg balra igazítása|Szöveg középre igazítása|Szöveg jobbra igazítása|Oldaltörés|Forráskód megtekintése|Fejlesztői eszközök|Kilépés"
      },
      "aliases": {
        "ctrl c": "Másolás",
        "ctrl v": "Beillesztés",
        "ctrl z": "Visszavonás",
        "ctrl s": "Mentés",
        "ctrl f": "Keresés",
        "alt tab": "Ablakváltás"
      }
    },
    {
      "id": "krn_jat_helyszin_a_harry_potter_vilagabo",
      "group": "jatekos",
      "topicTag": "film",
      "style": "concrete",
      "prompt": "Helyszín a Harry Potter világából",
      "hint": "Pl. iskola, utca, kocsma vagy mágikus épület a könyvekből/filmekből",
      "person": false,
      "wikiHints": [
        "harry potter",
        "roxmorts",
        "abszol ut",
        "azkaban",
        "roxmorts express",
        "grimmauld ter"
      ],
      "enWikiHints": [
        "harry potter location",
        "hogwarts",
        "diagon alley",
        "azkaban"
      ],
      "tiers": {
        "1": "Roxfort|Abszol út|Azkaban|Roxmorts|Gringotts|Mágiaügyi Minisztérium|King's Cross 9 és 3/4 vágány",
        "2": "Tiltott Rengeteg|Nagyterem|Griffendél klubhelyiség|Szükség Szobája|Titkok Kamrája|Három Seprű|Ollivander",
        "3": "Odú|Privet Drive 4.|Grimmauld tér 12.|Malfoy-kúria|Foltozott Üst|Szent Mungo|Tekergők térképe",
        "4": "Szellemszállás|Mardekár klubhelyiség|Hollóhát klubhelyiség|Hugrabug klubhelyiség|Gyengélkedő|Könyvtár|Hagrid kunyhója",
        "5": "Bagolyház|Csillagászati torony|Mágusbank|Szárnyas Vadkan|Zsebpiszok köz|Mézesfalás|Zonko",
        "6": "Godric's Hollow|Little Hangleton|Shell Cottage|Mungo Kórház|Nurmengard|Durmstrang|Beauxbatons",
        "7": "Rejtélyek Osztálya|Jóslattan terem|Bájitaltan terem|Sötét Varázslatok Kivédése terem|Szabad házimanó|Búbos Pálca|Kviddicsszálló"
      },
      "aliases": {
        "hogwarts": "Roxfort",
        "roxfort": "Roxfort",
        "abszol ut": "Abszol út",
        "azkaban": "Azkaban",
        "gringotts": "Gringotts",
        "odu": "Odú"
      }
    },
    {
      "id": "krn_jat_testresz_amibol_kettonel_tobb_va",
      "group": "jatekos",
      "topicTag": "body",
      "style": "creative",
      "prompt": "Testrész, amiből kettőnél több van az embernek",
      "hint": "Pl. olyan külső vagy belső rész, amiből legalább 3 található a testünkben",
      "person": false,
      "wikiHints": [
        "testresz",
        "ujj",
        "fog",
        "borda",
        "korom",
        "csigolya",
        "hajszal"
      ],
      "enWikiHints": [
        "human body part",
        "finger",
        "tooth",
        "rib"
      ],
      "tiers": {
        "1": "Ujj|Lábujj|Fog|Borda|Köröm|Hajszál|Szempilla",
        "2": "Csigolya|Szőrszál|Szemöldökszál|Porckorong|Ízület|Idegszál|Ér",
        "3": "Izom|Csont|In|Ínszalag|Mirigy|Nyirokcsomó|Vérsejt",
        "4": "Ujjperec|Tenyérvonal|Ízlelőbimbó|Pórus|Szemfog|Metszőfog|Őrlőfog",
        "5": "Tejfog|Bölcsességfog|Hörghurut|Hörgő|Légcsőgyűrű|Vese-piramis|Májlebeny",
        "6": "Tüdőlebeny|Szívbillentyű|Csípőcsont-ízület|Kéztőcsont|Lábtőcsont|Szájpadredő|Fülkagyló-porc",
        "7": "Alveolus|Nefron|Neuron|Szinapszis|Vérlemezke|Hajszálér|Artéria"
      },
      "aliases": {
        "ujj": "Ujj",
        "fog": "Fog",
        "borda": "Borda",
        "korom": "Köröm",
        "labujj": "Lábujj",
        "csigolya": "Csigolya"
      }
    }
  );
})(typeof window !== 'undefined' ? window : globalThis);
