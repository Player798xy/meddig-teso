window.MEDDIG_CATEGORIES = window.MEDDIG_CATEGORIES || [];
window.MEDDIG_CATEGORIES.push(
  {
    id: 'kr2_jat_sajtfajta',
    group: 'jatekos',
    topicTag: 'Gasztronómia',
    prompt: 'Sajtfajta (magyar vagy nemzetközi)',
    hint: 'Trappista, mozzarella, parmezán, brie és társaik',
    person: false,
    wikiHints: ['sajt', 'sajtfajta', 'tejtermék', 'gasztronómia'],
    enWikiHints: ['cheese', 'types of cheese'],
    tiers: {
      1: 'Trappista|Mozzarella|Parmezán|Cheddar|Gouda|Camembert|Brie|Feta|Mascarpone|Ricotta',
      2: 'Eidami|Emmentáli|Gorgonzola|Roquefort|Ementáli|Pannónia|Óvári|Lajta|Karaván|Anikó|Tihanyi',
      3: 'Edámi|Maasdam|Gruyère|Halloumi|Burrata|Pecorino|Provolone|Fontina|Asiago|Havarti|Monterey Jack',
      4: 'Comté|Raclette|Stilton|Manchego|Mimolette|Boursin|Taleggio|Scamorza|Caciocavallo|Kasseri|Mizithra',
      5: 'Reblochon|Époisses|Beaufort|Appenzeller|Tête de Moine|Sbrinz|Valençay|Crottin|Münster|Pont-l’Évêque',
      6: 'Cabrales|Idiazabal|Tetilla|Mahón|Zamorano|Garrotxa|Tomme de Savoie|Brie de Meaux|Cantal|Saint-Nectaire',
      7: 'Vacherin|Pule|Bitto|Casu Marzu|Oscypek|Bryndza|Korbácsika|Parenica|Freiburger|Morbier|Limburger'
    },
    aliases: {
      'parmigiano': 'Parmezán',
      'parmigiano reggiano': 'Parmezán',
      'gruyere': 'Gruyère',
      'comte': 'Comté',
      'epoisses': 'Époisses',
      'munster': 'Münster',
      'mahon': 'Mahón',
      'edami': 'Edámi',
      'ementali': 'Ementáli'
    }
  },
  {
    id: 'kr2_jat_gyorsetterem',
    group: 'jatekos',
    topicTag: 'Gyorsétel',
    prompt: 'Gyorséttermi étel vagy street food fogás',
    hint: 'Hamburger, hot dog, girosz, taco és társai',
    person: false,
    wikiHints: ['gyorsétel', 'street food', 'hamburger', 'gasztronómia'],
    enWikiHints: ['fast food', 'street food'],
    tiers: {
      1: 'Hamburger|Sajtburger|Hot dog|Girosz|Kebab|Pizza|Sült krumpli|Csirkefalat|Wrap|Taco',
      2: 'Burrito|Quesadilla|Nachos|Falafel|Döner|Shawarma|Lángos|Lepény|Hamburger menü|Hagymakarika|Csirkeszárny',
      3: 'Cheeseburger|Dupla sajtburger|Whopper|Big Mac|Nuggets|Strip|Tenders|Rántott sajt|Panini|Bagel|Szendvics',
      4: 'Pulled pork|Brisket|Corn dog|Poutine|Banh mi|Bao|Gyoza|Ramen|Pad thai|Samosa|Empanada',
      5: 'Arepas|Pupusa|Elote|Churro|Focaccia|Calzone|Arancini|Suppli|Takoyaki|Okonomiyaki|Onigiri',
      6: 'Burek|Ćevapi|Pljeskavica|Mici|Kürtőskalács|Pirog|Cseburék|Khachapuri|Pide|Lahmacun|Simit',
      7: 'Börek|Sujok|Anticucho|Choripán|Torta|Sope|Tostada|Flauta|Tamale|Huarache|Pambazo'
    },
    aliases: {
      'gyros': 'Girosz',
      'hotdog': 'Hot dog',
      'sultkrumpli': 'Sült krumpli',
      'doner': 'Döner',
      'cevapi': 'Ćevapi',
      'choripan': 'Choripán',
      'kurtoskalacs': 'Kürtőskalács'
    }
  },
  {
    id: 'kr2_jat_mobiljatek',
    group: 'jatekos',
    topicTag: 'Videójáték',
    prompt: 'Ismert mobiljáték',
    hint: 'Angry Birds, Clash of Clans, Subway Surfers és társaik',
    person: false,
    wikiHints: ['mobiljáték', 'okostelefon', 'játék', 'app'],
    enWikiHints: ['mobile game', 'ios game', 'android game'],
    tiers: {
      1: 'Angry Birds|Subway Surfers|Candy Crush Saga|Clash of Clans|Clash Royale|Brawl Stars|Pokémon GO|Roblox|Minecraft|Among Us',
      2: 'Temple Run|Fruit Ninja|Flappy Bird|Cut the Rope|Plants vs. Zombies|Jetpack Joyride|Doodle Jump|Hill Climb Racing|8 Ball Pool|Hay Day',
      3: 'Monument Valley|Genshin Impact|PUBG Mobile|Call of Duty Mobile|Free Fire|Honor of Kings|Mobile Legends|Homescapes|Gardenscapes|Royal Match',
      4: 'Coin Master|Monopoly GO|Archero|Soul Knight|Vampire Survivors|Slay the Spire|Balatro|Balloons TD|Plague Inc.|Geometry Dash|Shadow Fight',
      5: 'AFK Arena|Raid: Shadow Legends|Summoners War|Fate/Grand Order|Arknights|Blue Archive|Honkai: Star Rail|Zenless Zone Zero|Marvel Snap|Hearthstone',
      6: 'Badland|Alto’s Adventure|Limbo|Inside|Downwell|Mini Metro|Stardew Valley|Terraria|Dead Cells|Gris|Oxenfree',
      7: 'Crossy Road|Smash Hit|Two Dots|Threes|2048|Wordle|Flow Free|Brain Out|Stack|Helix Jump|Paper.io'
    },
    aliases: {
      'candy crush': 'Candy Crush Saga',
      'pokemon go': 'Pokémon GO',
      'clash': 'Clash of Clans',
      'pvz': 'Plants vs. Zombies',
      'plague inc': 'Plague Inc.',
      'honkai': 'Honkai: Star Rail'
    }
  },
  {
    id: 'kr2_jat_esport_jatek',
    group: 'jatekos',
    topicTag: 'E-sport',
    prompt: 'E-sport vagy kompetitív videójáték',
    hint: 'League of Legends, Counter-Strike, Dota 2 és társaik',
    person: false,
    wikiHints: ['e-sport', 'kompetitív játék', 'torna', 'videójáték'],
    enWikiHints: ['esports', 'competitive video game'],
    tiers: {
      1: 'League of Legends|Counter-Strike 2|Dota 2|Valorant|Fortnite|Rocket League|Overwatch 2|FIFA|EA FC|Apex Legends',
      2: 'StarCraft II|Rainbow Six Siege|Hearthstone|Call of Duty|PUBG|Street Fighter 6|Tekken 8|Super Smash Bros.|Teamfight Tactics|World of Warcraft',
      3: 'Halo Infinite|Heroes of the Storm|Smite|Paladins|Dead by Daylight|Stumble Guys|Trackmania|Assetto Corsa|iRacing|F1 24',
      4: 'Mortal Kombat 1|Guilty Gear Strive|Dragon Ball FighterZ|King of Fighters|Brawlhalla|Multiversus|Quake Champions|Unreal Tournament|TF2|Magic: The Gathering Arena',
      5: 'StarCraft: Brood War|Warcraft III|Age of Empires II|Age of Empires IV|Company of Heroes|World of Tanks|War Thunder|Escape from Tarkov|Hunt: Showdown|Naraka: Bladepoint',
      6: 'Dota Auto Chess|Artifact|Gwent|Legends of Runeterra|Marvel Rivals|The Finals|XDefiant|Splitgate|Krunker|Diabotical|Battlerite',
      7: 'Vainglory|Mobile Legends|Arena of Valor|Honor of Kings|Wild Rift|Pokemon Unite|Clash Royale|Brawl Stars|Free Fire|Critical Ops'
    },
    aliases: {
      'lol': 'League of Legends',
      'cs2': 'Counter-Strike 2',
      'csgo': 'Counter-Strike 2',
      'r6': 'Rainbow Six Siege',
      'tft': 'Teamfight Tactics',
      'wow': 'World of Warcraft',
      'aoe2': 'Age of Empires II',
      'wc3': 'Warcraft III'
    }
  },
  {
    id: 'kr2_jat_scifi_film',
    group: 'jatekos',
    topicTag: 'Film',
    prompt: 'Sci-fi mozifilm',
    hint: 'Mátrix, Csillagok között, Dűne, Blade Runner és társaik',
    person: false,
    wikiHints: ['sci-fi film', 'tudományos-fantasztikus', 'mozi', 'film'],
    enWikiHints: ['science fiction film', 'sci-fi movie'],
    tiers: {
      1: 'Mátrix|Csillagok között|Dűne|Eredet|Avatar|Star Wars|Terminátor 2|Vissza a jövőbe|Alien|E.T.',
      2: 'Szárnyas fejvadász|2001: Űrodüsszeia|A bolygók neve|Mentőexpedíció|Érkezés|Gravitáció|Ex Machina|District 9|Szellem a kagylóban|Az ötödik elem',
      3: 'Különvélemény|Truman Show|Hold|A dolog|A bolygó neve: Halál|Ragadozó|Robotzsaru|Total Recall|12 majom|A gép',
      4: 'Blade Runner 2049|Dűne: Második rész|Minden, mindenhol, mindenkor|Tenet|Looper|Forráskód|A holnap határa|Hógép|Oblivion|Elysium',
      5: 'Gattaca|A nő|Egy makulátlan elme örök ragyogása|Donnie Darko|Coherence|Primer|Holdkór|Solaris|Sztalker|Metropolis',
      6: 'Brazil|A majmok bolygója|Dark City|eXistenZ|Cube|A szakadék|Kapcsolat|Akira|Paprika|A fészek',
      7: 'Alphaville|THX 1138|Soylent Green|Zardoz|Néma futás|Logan futása|A gömb|Pandorum|Moonfall|Aniara'
    },
    aliases: {
      'matrix': 'Mátrix',
      'interstellar': 'Csillagok között',
      'dune': 'Dűne',
      'inception': 'Eredet',
      'blade runner': 'Szárnyas fejvadász',
      'arrival': 'Érkezés',
      'the martian': 'Mentőexpedíció',
      'gravity': 'Gravitáció',
      'terminator 2': 'Terminátor 2'
    }
  },
  {
    id: 'kr2_jat_vigjatek_film',
    group: 'jatekos',
    topicTag: 'Film',
    prompt: 'Ismert vígjáték mozifilm',
    hint: 'Másnaposok, Reszkessetek, betörők!, Borat és társaik',
    person: false,
    wikiHints: ['vígjáték', 'komédia', 'film', 'mozi'],
    enWikiHints: ['comedy film', 'comedy movie'],
    tiers: {
      1: 'Másnaposok|Reszkessetek, betörők!|Borat|Dumb és Dumber|A Maszk|Trópusi vihar|Csupasz pisztoly|Rendőrakadémia|Ace Ventura|Üvegtigris',
      2: 'Amerikai pite|Szellemirtók|A nagy Lebowski|A diktátor|Csajok bosszúja|Űrgolyhók|A bárányok hallgatnak helyett|Gyalog galopp|Brian élete|Superbad',
      3: 'Kalandférgek|Péntek|Tök alsó|A minden6ó|Feketék fehéren|Apádra ütök|Koszorúslányok|Hivatali patkányok|A híres Ron Burgundy|Zoolander',
      4: 'Step Brothers|21 Jump Street|22 Jump Street|A kém|Halálos iramban helyett|Vaskabátok|Haláli hullák hajnala|Scott Pilgrim|Grand Budapest Hotel|Holdfény királyság',
      5: 'A jó, a rossz és a csúf helyett|Bambán állva|Csak egy csók|Kutyám, Jerry Lee|Bíborban|Tudom, mit tettél tavaly nyáron helyett|A kábelbarát|Öregfiúk|Mindenki tudja|A nagy dobás',
      6: 'Palm Springs|Game Night|Blockers|Booksmart|Good Boys|No Hard Feelings|Free Guy|Barbie|Meggyőződés|A pankrátor helyett',
      7: 'Black Dynamite|MacGruber|Popstar|Hot Rod|Walk Hard|Airplane!|Top Secret!|Blazing Saddles|Young Frankenstein|Clue'
    },
    aliases: {
      'home alone': 'Reszkessetek, betörők!',
      'the hangover': 'Másnaposok',
      'ghostbusters': 'Szellemirtók',
      'the mask': 'A Maszk',
      'monty python': 'Gyalog galopp',
      'shaun of the dead': 'Haláli hullák hajnala',
      'hot fuzz': 'Vaskabátok'
    }
  },
  {
    id: 'kr2_jat_sitcom',
    group: 'jatekos',
    topicTag: 'Sorozat',
    prompt: 'Sitcom vagy vígjátéksorozat',
    hint: 'Jóbarátok, Agymenők, Így jártam anyátokkal és társaik',
    person: false,
    wikiHints: ['sitcom', 'vígjátéksorozat', 'tévésorozat', 'komédia'],
    enWikiHints: ['sitcom', 'television comedy'],
    tiers: {
      1: 'Jóbarátok|Agymenők|Így jártam anyátokkal|A hivatal|Két pasi – meg egy kicsi|Modern család|Dokik|Brooklyn 99|A Simpson család|South Park',
      2: 'Seinfeld|Már megint Malcolm|A dadus|Rém rendes család|Egy rém rendes család|Azok a 70-es évek show|Community|Városfejlesztési osztály|Ted Lasso|Rick és Morty',
      3: 'Az ítélet: család|Szilícium-völgy|Veep|Fleabag|Derry Girls|Schitt’s Creek|A jó hely|Új csaj|Bír-lak|Kaliforniába jöttem',
      4: 'Fawlty Towers|Blackadder|Fekete könyvek|A brit hivatal|Az informatikusok|Peep Show|Extras|Curb Your Enthusiasm|It’s Always Sunny|Atlanta',
      5: 'Barry|What We Do in the Shadows|Abbott Elementary|Ghosts|A mi kis falunk|Bezzegszülők|Szeretünk, Raymond|Férjek gyöngye|Frasier|Cheers',
      6: 'M*A*S*H|Roseanne|Golden Girls|Will és Grace|Született feleségek helyett|Glee|30 Rock|Flight of the Conchords|Louie|Master of None',
      7: 'Spaced|Green Wing|The Inbetweeners|Deregulation|Gavin & Stacey|Thick of It|Garth Marenghi|Father Ted|Red Dwarf|Black Books'
    },
    aliases: {
      'friends': 'Jóbarátok',
      'himym': 'Így jártam anyátokkal',
      'the office': 'A hivatal',
      'big bang theory': 'Agymenők',
      'b99': 'Brooklyn 99',
      'parks and rec': 'Városfejlesztési osztály',
      'modern family': 'Modern család'
    }
  },
  {
    id: 'kr2_jat_valosagshow',
    group: 'jatekos',
    topicTag: 'Tévé',
    prompt: 'Valóságshow vagy tehetségkutató műsor',
    hint: 'ValóVilág, X-Faktor, Survivor, Sztárban Sztár és társaik',
    person: false,
    wikiHints: ['valóságshow', 'tehetségkutató', 'tévéműsor', 'reality'],
    enWikiHints: ['reality television', 'talent show'],
    tiers: {
      1: 'ValóVilág|X-Faktor|Megasztár|Survivor|Sztárban Sztár|A Nagy Ő|Csillag Születik|Dancing with the Stars|Konyhafőnök|Exatlon',
      2: 'The Voice|Britain’s Got Talent|America’s Got Talent|American Idol|Big Brother|Love Island|Házasság első látásra|Nyerő Páros|Ázsia Expressz|Farm VIP',
      3: 'A Dal|Cápák között|Séfek séfe|Éjjel-Nappal Budapest|Szerelem a láthatáron|Too Hot to Handle|The Circle|Queer Eye|RuPaul’s Drag Race|MasterChef',
      4: 'Hell’s Kitchen|Top Chef|Bake Off|The Apprentice|Project Runway|Next Top Model|Keeping Up with the Kardashians|Jersey Shore|Geordie Shore|Real Housewives',
      5: 'The Bachelor|The Bachelorette|Bachelor in Paradise|90 Day Fiancé|Married at First Sight|Temptation Island|Are You the One|The Challenge|Fear Factor|Wipeout',
      6: 'The Amazing Race|Alone|Naked and Afraid|Dual Survival|Deadliest Catch|Pawn Stars|Storage Wars|Ink Master|Pimp My Ride|Catfish',
      7: 'Physical: 100|The Devil’s Plan|Single’s Inferno|Terrace House|Produce 101|I-LAND|Masked Singer|Eurovíziós válogató|Brazzers helyett|Selling Sunset'
    },
    aliases: {
      'vv': 'ValóVilág',
      'x faktor': 'X-Faktor',
      'sztarban sztar': 'Sztárban Sztár',
      'konyhafonok': 'Konyhafőnök',
      'azsia expressz': 'Ázsia Expressz',
      'capa': 'Cápák között',
      'nyero paros': 'Nyerő Páros'
    }
  },
  {
    id: 'kr2_jat_rendezok',
    group: 'jatekos',
    topicTag: 'Film',
    prompt: 'Világhírű filmrendező',
    hint: 'Steven Spielberg, Christopher Nolan, Quentin Tarantino és társaik',
    person: true,
    wikiHints: ['filmrendező', 'rendező', 'mozi', 'Oscar'],
    enWikiHints: ['film director', 'academy award for best director'],
    tiers: {
      1: 'Steven Spielberg|Christopher Nolan|Quentin Tarantino|James Cameron|Martin Scorsese|Alfred Hitchcock|Stanley Kubrick|Peter Jackson|Ridley Scott|Tim Burton',
      2: 'Francis Ford Coppola|George Lucas|David Fincher|Denis Villeneuve|Wes Anderson|Guillermo del Toro|Greta Gerwig|Damien Chazelle|Bong Joon-ho|Hayao Miyazaki',
      3: 'Clint Eastwood|Akira Kurosawa|Sergio Leone|Roman Polanski|Miloš Forman|Coen testvérek|Paul Thomas Anderson|Darren Aronofsky|Edgar Wright|Jordan Peele',
      4: 'David Lynch|Federico Fellini|Ingmar Bergman|Andrej Tarkovszkij|Jean-Luc Godard|François Truffaut|Pedro Almodóvar|Wong Kar-wai|Park Chan-wook|Yorgos Lanthimos',
      5: 'Terrence Malick|Michael Haneke|Lars von Trier|Gaspar Noé|Robert Eggers|Ari Aster|Sofia Coppola|Kathryn Bigelow|Jane Campion|Agnès Varda',
      6: 'Billy Wilder|Orson Welles|John Ford|Frank Capra|Howard Hawks|Ernst Lubitsch|Fritz Lang|F. W. Murnau|Szergej Eisenstein|Vittorio De Sica',
      7: 'Buster Keaton|Charlie Chaplin|D. W. Griffith|Georges Méliès|Yasujiro Ozu|Kenji Mizoguchi|Satyajit Ray|Abbas Kiarostami|Béla Tarr|Miklós Jancsó'
    },
    aliases: {
      'spielberg': 'Steven Spielberg',
      'nolan': 'Christopher Nolan',
      'tarantino': 'Quentin Tarantino',
      'scorsese': 'Martin Scorsese',
      'kubrick': 'Stanley Kubrick',
      'hitchcock': 'Alfred Hitchcock',
      'villeneuve': 'Denis Villeneuve',
      'tarr bela': 'Béla Tarr',
      'jancso miklos': 'Miklós Jancsó'
    }
  },
  {
    id: 'kr2_jat_szineszno',
    group: 'jatekos',
    topicTag: 'Film',
    prompt: 'Világhírű külföldi színésznő',
    hint: 'Meryl Streep, Scarlett Johansson, Margot Robbie és társaik',
    person: true,
    wikiHints: ['színésznő', 'Hollywood', 'film', 'Oscar'],
    enWikiHints: ['actress', 'american actress', 'british actress'],
    tiers: {
      1: 'Meryl Streep|Scarlett Johansson|Margot Robbie|Emma Stone|Jennifer Lawrence|Angelina Jolie|Julia Roberts|Nicole Kidman|Anne Hathaway|Natalie Portman',
      2: 'Cate Blanchett|Charlize Theron|Sandra Bullock|Reese Witherspoon|Kate Winslet|Emma Watson|Zendaya|Florence Pugh|Emily Blunt|Gal Gadot',
      3: 'Amy Adams|Viola Davis|Halle Berry|Salma Hayek|Penélope Cruz|Keira Knightley|Marion Cotillard|Jessica Chastain|Tilda Swinton|Helena Bonham Carter',
      4: 'Audrey Hepburn|Marilyn Monroe|Grace Kelly|Elizabeth Taylor|Ingrid Bergman|Katharine Hepburn|Jodie Foster|Sigourney Weaver|Susan Sarandon|Jamie Lee Curtis',
      5: 'Saoirse Ronan|Anya Taylor-Joy|Sydney Sweeney|Jenna Ortega|Millie Bobby Brown|Carey Mulligan|Kirsten Dunst|Rachel McAdams|Amanda Seyfried|Mila Kunis',
      6: 'Frances McDormand|Julianne Moore|Laura Dern|Michelle Yeoh|Lupita Nyong’o|Awkwafina|Zoe Saldana|Elizabeth Olsen|Brie Larson|Karen Gillan',
      7: 'Isabelle Huppert|Léa Seydoux|Diane Kruger|Eva Green|Monica Bellucci|Sophia Loren|Brigitte Bardot|Catherine Deneuve|Liv Ullmann|Bibi Andersson'
    },
    aliases: {
      'meryl': 'Meryl Streep',
      'scarlett': 'Scarlett Johansson',
      'jlaw': 'Jennifer Lawrence',
      'emma': 'Emma Stone',
      'penelope cruz': 'Penélope Cruz',
      'lea seydoux': 'Léa Seydoux'
    }
  },
  {
    id: 'kr2_jat_zenekozpont_app',
    group: 'jatekos',
    topicTag: 'Technológia',
    prompt: 'Zenei, filmes vagy szórakoztató alkalmazás',
    hint: 'Spotify, Netflix, YouTube, Disney+ és társaik',
    person: false,
    wikiHints: ['alkalmazás', 'streaming', 'zene', 'film'],
    enWikiHints: ['streaming service', 'mobile app'],
    tiers: {
      1: 'YouTube|Spotify|Netflix|Disney+|HBO Max|Max|Apple Music|Twitch|SoundCloud|TikTok',
      2: 'Amazon Prime Video|Hulu|Apple TV+|Deezer|Tidal|Shazam|Vimeo|Crunchyroll|SkyShowtime|RTL+',
      3: 'TV2 Play|Videa|Indavideó|Letterboxd|IMDb|Rotten Tomatoes|Goodreads|Bandcamp|Audible|Pocket Casts',
      4: 'Paramount+|Peacock|MUBI|Criterion Channel|Kanopy|Plex|Kodi|VLC|Jellyfin|Stremio',
      5: 'Qobuz|Pandora|Last.fm|Genius|Ultimate Guitar|Musixmatch|Mixer|Kick|Rumble|Dailymotion',
      6: 'Bilibili|NicoNico|Abema|Viki|WeTV|iQIYI|Funimation|HIDIVE|VRV|Rooster Teeth',
      7: 'Acast|Overcast|Castro|Stitcher|TuneIn|iHeartRadio|SiriusXM|Slacker|Napster|Grooveshark'
    },
    aliases: {
      'prime video': 'Amazon Prime Video',
      'disney plus': 'Disney+',
      'apple tv': 'Apple TV+',
      'indavideo': 'Indavideó',
      'imdb': 'IMDb',
      'vlc': 'VLC'
    }
  },
  {
    id: 'kr2_jat_kozossegi_platform',
    group: 'jatekos',
    topicTag: 'Internet',
    prompt: 'Közösségi média platform vagy üzenetküldő app',
    hint: 'Facebook, Instagram, Discord, WhatsApp és társaik',
    person: false,
    wikiHints: ['közösségi média', 'alkalmazás', 'üzenetküldő', 'internet'],
    enWikiHints: ['social media', 'messaging app'],
    tiers: {
      1: 'Facebook|Instagram|TikTok|YouTube|WhatsApp|Messenger|Snapchat|X|Twitter|Discord',
      2: 'Telegram|Viber|LinkedIn|Pinterest|Reddit|Threads|BeReal|Skype|Signal|WeChat',
      3: 'Tumblr|Quora|Twitch|Bluesky|Mastodon|Line|KakaoTalk|QQ|VK|Weibo',
      4: 'MySpace|iWiW|Hi5|Orkut|Vine|Musical.ly|Clubhouse|Yik Yak|Ask.fm|Friendster',
      5: 'Element|Matrix|Session|Threema|Wickr|Wire|Zalo|Bigo Live|Douyin|Xiaohongshu',
      6: 'Flickr|500px|DeviantArt|Behance|Dribbble|Medium|Substack|Patreon|OnlyFans|Ko-fi',
      7: 'Strava|Untappd|Letterboxd|Ravelry|Nextdoor|MeWe|Gab|Truth Social|Parler|Lemmy'
    },
    aliases: {
      'fb': 'Facebook',
      'insta': 'Instagram',
      'ig': 'Instagram',
      'wa': 'WhatsApp',
      'dc': 'Discord',
      'iwiw': 'iWiW',
      'tg': 'Telegram'
    }
  },
  {
    id: 'kr2_jat_udito_marka',
    group: 'jatekos',
    topicTag: 'Ital',
    prompt: 'Üdítőital-, energiaital- vagy ásványvízmárka',
    hint: 'Coca-Cola, Pepsi, Fanta, Red Bull, Hell és társaik',
    person: false,
    wikiHints: ['üdítőital', 'energiaital', 'ásványvíz', 'márka'],
    enWikiHints: ['soft drink', 'energy drink', 'water brand'],
    tiers: {
      1: 'Coca-Cola|Pepsi|Fanta|Sprite|Red Bull|Hell|Monster|Szentkirályi|Theodora|Kinley',
      2: '7Up|Schweppes|Mirinda|Mountain Dew|Dr Pepper|Lipton|Nestea|Fuze Tea|Cappy|Sió',
      3: 'Happy Day|Rauch|Toma|Hohes C|Topjoy|Márka|Traubisoda|Bambi|Jaffa|Kőbányai? nem',
      4: 'Rockstar|Burn|Bomber|Kobra|Prime|Gatorade|Powerade|Aquarius|Vitaminwater|Evian',
      5: 'San Pellegrino|Perrier|Voss|Fiji|Acqua Panna|Gerolsteiner|Vittel|Volvic|Apenta|Mizse',
      6: 'Canada Dry|Ginger Ale|Root Beer|A&W|Irn-Bru|Club-Mate|Fritz-Kola|Afri-Cola|Kofola|Almdudler',
      7: 'Jarritos|Orangina|Sanbittèr|Crodino|Chinotto|Lurisia|Badoit|Buxton|Highland Spring|Tönissteiner'
    },
    aliases: {
      'coca cola': 'Coca-Cola',
      'cola': 'Coca-Cola',
      'marka': 'Márka',
      'sio': 'Sió',
      'szentkiralyi': 'Szentkirályi',
      'sanbitter': 'Sanbittèr'
    }
  },
  {
    id: 'kr2_jat_fagylalt_iz',
    group: 'jatekos',
    topicTag: 'Édesség',
    prompt: 'Fagylalt- vagy jégkrémíz',
    hint: 'Vanília, csokoládé, eper, pisztácia és társaik',
    person: false,
    wikiHints: ['fagylalt', 'jégkrém', 'íz', 'desszert'],
    enWikiHints: ['ice cream flavor', 'gelato'],
    tiers: {
      1: 'Vanília|Csokoládé|Eper|Pisztácia|Citrom|Karamell|Málna|Kókusz|Mogyoró|Stracciatella',
      2: 'Puncs|Rum-mazsola|Dió|Kávé|Menta-csoki|Áfonya|Meggy|Barack|Banán|Sós karamell',
      3: 'Tiramisu|Oreó|Keksz|Sajtkrém|Sajttorta|Mango|Maracuja|Zöld alma|Dinnye|Gesztenye',
      4: 'Pisztácia-fehércsoki|Túró Rudi|Zserbó|Somlói|Dobos|Fekete erdő|Raffaello|Ferrero|Kinder|Nutella',
      5: 'Matcha|Fekete szezám|Levendula|Rózsa|Bazsalikom|Rozmaring|Chili-csoki|Sütőtök|Fahéj|Gyömbér',
      6: 'Yuzu|Licsi|Kaktuszfüge|Gránátalma|Sárkánygyümölcs|Guava|Papaya|Szeder|Ribizli|Bodza',
      7: 'Mascarpone-füge|Gorgonzola|Olívaolaj|Szárított paradicsom|Balsamico|Sör|Pepszi|Rágógumi|Hupikék törpikék|Tejföl'
    },
    aliases: {
      'csoki': 'Csokoládé',
      'vanilia': 'Vanília',
      'pisztacia': 'Pisztácia',
      'rum mazsola': 'Rum-mazsola',
      'oreo': 'Oreó',
      'turo rudi': 'Túró Rudi'
    }
  },
  {
    id: 'kr2_jat_olimpiai_szam',
    group: 'jatekos',
    topicTag: 'Sport',
    prompt: 'Olimpiai versenyszám (nyári vagy téli)',
    hint: '100 méteres síkfutás, műkorcsolya, gerelyhajítás és társaik',
    person: false,
    wikiHints: ['olimpia', 'versenyszám', 'sport', 'nyári olimpia'],
    enWikiHints: ['olympic sport', 'olympic event'],
    tiers: {
      1: '100 méteres síkfutás|Úszás|Maraton|Távolugrás|Magasugrás|Gerelyhajítás|Súlylökés|Műkorcsolya|Síugrás|Vívás',
      2: '200 méteres síkfutás|400 méteres síkfutás|Gátfutás|Rúdugrás|Diszkoszvetés|Kalapácsvetés|Tízpróba|Hétpróba|Műugrás|Vízilabda',
      3: 'Torna|Talajtorna|Lólengés|Korlát|Nyújtó|Gyűrű|Gerenda|Ritmikus gimnasztika|Kajak-kenu|Evezés',
      4: 'Kerékpár|Országúti kerékpár|Pályakerékpár|BMX|Hegyi kerékpár|Súlyemelés|Birkózás|Cselgáncs|Taekwondo|Ökölvívás',
      5: 'Íjászat|Sportlövészet|Öttusa|Triatlon|Lovaglás|Díjlovaglás|Díjugratás|Szinkronúszás|Tollaslabda|Asztalitenisz',
      6: 'Lesiklás|Óriás-műlesiklás|Műlesiklás|Szuper-G|Sífutás|Biatlon|Bob|Szánkó|Skeleton|Curling',
      7: 'Gyorskorcsolya|Rövidpályás gyorskorcsolya|Hódeszka|Szabadstílusú sí|Északi összetett|Breaktánc|Sportmászás|Gördeszka|Szörf|Hétfős rögbi'
    },
    aliases: {
      '100m': '100 méteres síkfutás',
      '200m': '200 méteres síkfutás',
      '400m': '400 méteres síkfutás',
      'judo': 'Cselgáncs',
      'box': 'Ökölvívás',
      'snowboard': 'Hódeszka'
    }
  },
  {
    id: 'kr2_jat_sporteszkoz',
    group: 'jatekos',
    topicTag: 'Sport',
    prompt: 'Sporteszköz vagy sportfelszerelés',
    hint: 'Teniszütő, síléc, súlyzó, bója és társaik',
    person: false,
    wikiHints: ['sporteszköz', 'felszerelés', 'sport', 'edzés'],
    enWikiHints: ['sports equipment', 'fitness equipment'],
    tiers: {
      1: 'Focilabda|Kosárlabda|Teniszütő|Síléc|Korcsolya|Kerékpár|Súlyzó|Ugrálókötél|Jógaszőnyeg|Úszószemüveg',
      2: 'Röplabda|Kézilabda|Tollasütő|Pingpongütő|Golfütő|Baseballütő|Hokiütő|Síbot|Bója|Síp',
      3: 'Kettőbell|Kettlebell|Húzódzkodórúd|Fekvenyomó pad|Futópad|Szobabicikli|Evezőpad|Elliptikus tréner|Medicinelabda|Fitneszlabda',
      4: 'Gerely|Diszkosz|Kalapács|Súlylökő golyó|Rúd|Gát|Rajtgép|Dárdavédő|Kard|Tőr',
      5: 'Párbajtőr|Íj|Nyílvessző|Tegez|Bokszkesztyű|Bokszzsák|Fogvédő|Símaszk|Síbakancs|Snowboard',
      6: 'Kajak|Kenu|Evezőlapát|Mentőmellény|Szörfdeszka|Paddleboard|Gördeszka|Görkorcsolya|Longboard|Rollerek',
      7: 'Curlingkő|Seprű|Krikettütő|Lacrosse-ütő|Poloütő|Tekegolyó|Bowlinggolyó|Dákó|Dartsnyíl|Frisbee'
    },
    aliases: {
      'focilabda': 'Focilabda',
      'labda': 'Focilabda',
      'pingpong uto': 'Pingpongütő',
      'silec': 'Síléc',
      'yogaszonyeg': 'Jógaszőnyeg'
    }
  },
  {
    id: 'kr2_jat_konyha_eszkoz',
    group: 'jatekos',
    topicTag: 'Háztartás',
    prompt: 'Konyhai gép vagy főzőeszköz',
    hint: 'Serpenyő, lábas, turmixgép, vízforraló és társaik',
    person: false,
    wikiHints: ['konyhai eszköz', 'háztartási gép', 'főzés', 'konyha'],
    enWikiHints: ['kitchen appliance', 'cookware'],
    tiers: {
      1: 'Serpenyő|Lábas|Fazék|Vízforraló|Mikrohullámú sütő|Turmixgép|Kávéfőző|Kenyérpirító|Sütő|Hűtőszekrény',
      2: 'Mosogatógép|Botmixer|Kézi mixer|Robotgép|Air fryer|Gofrisütő|Szendvicssütő|Aprító|Mérleg|Vágódeszka',
      3: 'Merőkanál|Szűrő|Reszelő|Hámozó|Konzervnyitó|Dugóhúzó|Fokhagymaprés|Sodrófa|Habverő|Spatula',
      4: 'Wok|Grillserpenyő|Kukta|Párolóedény|Rizsfőző|Lassúfőző|Tésztafőző|Palacsintasütő|Tepsi|Muffinsütő',
      5: 'Mandolin|Konyhai csipesz|Tésztagép|Húsdaráló|Gyümölcscentrifuga|Aszalógép|Vákuumfóliázó|Fagylaltgép|Kenyérsütő|Tejhabosító',
      6: 'Szuvidáló|Sütőhőmérő|Húshőmérő|Konyhai időzítő|Habzsák|Szifon|Szakácsfáklya|Možsár|Fűszerdaráló|Tortaforma',
      7: 'Bain-marie|Tajine|Ramekin|Chafing dish|Sauté serpenyő|Brazier|Dutch oven|Zester|Corer|Tamis'
    },
    aliases: {
      'mikro': 'Mikrohullámú sütő',
      'huto': 'Hűtőszekrény',
      'forrolevegos suto': 'Air fryer',
      'vizforralo': 'Vízforraló',
      'kavefozo': 'Kávéfőző',
      'mozsar': 'Možsár'
    }
  },
  {
    id: 'kr2_jat_autos_marka',
    group: 'jatekos',
    topicTag: 'Autók',
    prompt: 'Autómárka (világszerte ismert)',
    hint: 'Volkswagen, Toyota, BMW, Audi, Mercedes és társaik',
    person: false,
    wikiHints: ['autómárka', 'autógyártó', 'gépkocsi', 'jármű'],
    enWikiHints: ['car brand', 'automaker'],
    tiers: {
      1: 'Toyota|Volkswagen|BMW|Mercedes-Benz|Audi|Ford|Honda|Hyundai|Kia|Opel',
      2: 'Skoda|Suzuki|Renault|Peugeot|Citroën|Fiat|Nissan|Mazda|Volvo|Tesla',
      3: 'Seat|Cupra|Dacia|Rivian|Porsche|Ferrari|Lamborghini|Maserati|Alfa Romeo|Jaguar',
      4: 'Land Rover|Jeep|Dodge|Chevrolet|Chrysler|Cadillac|Buick|GMC|Lincoln|Subaru',
      5: 'Mitsubishi|Lexus|Infiniti|Acura|Genesis|Mini|Smart|MG|BYD|Nio',
      6: 'Bentley|Rolls-Royce|Aston Martin|McLaren|Bugatti|Pagani|Koenigsegg|Lotus|Alpine|Polestar',
      7: 'Saab|Lancia|Abarth|SsangYong|Isuzu|Daihatsu|Lada|Trabant|Wartburg|Zastava'
    },
    aliases: {
      'vw': 'Volkswagen',
      'mercedes': 'Mercedes-Benz',
      'merc': 'Mercedes-Benz',
      'citroen': 'Citroën',
      'alfa': 'Alfa Romeo',
      'rolls royce': 'Rolls-Royce',
      'aston': 'Aston Martin'
    }
  }
);
window.MEDDIG_CATEGORIES.push(
  {
    id: 'kr2_jat_tech_marka',
    group: 'jatekos',
    topicTag: 'Technológia',
    prompt: 'Technológiai vagy elektronikai márka',
    hint: 'Apple, Samsung, Sony, LG, Xiaomi és társaik',
    person: false,
    wikiHints: ['technológia', 'elektronika', 'márka', 'gyártó'],
    enWikiHints: ['technology company', 'electronics brand'],
    tiers: {
      1: 'Apple|Samsung|Sony|Microsoft|Google|LG|Xiaomi|Huawei|Lenovo|HP',
      2: 'Dell|Asus|Acer|Intel|AMD|Nvidia|Philips|Panasonic|Bosch|Siemens',
      3: 'Canon|Nikon|Fujifilm|GoPro|JBL|Bose|Sennheiser|Logitech|Razer|Corsair',
      4: 'OnePlus|Oppo|Vivo|Motorola|Nokia|Realme|Nothing|Honor|Garmin|Fitbit',
      5: 'Dyson|Braun|Electrolux|Whirlpool|Miele|Gorenje|Sharp|Toshiba|Hitachi|Epson',
      6: 'MSI|Gigabyte|ASRock|SteelSeries|HyperX|Western Digital|Seagate|Kingston|Crucial|SanDisk',
      7: 'Bang & Olufsen|Marshall|Sonos|Audio-Technica|Shure|Yamaha|Roland|Korg|Casio|Polaroid'
    },
    aliases: {
      'wd': 'Western Digital',
      'b&o': 'Bang & Olufsen',
      'audio technica': 'Audio-Technica'
    }
  },
  {
    id: 'kr2_jat_gamer_periferia',
    group: 'jatekos',
    topicTag: 'Gaming',
    prompt: 'Számítógép- vagy gamer periféria',
    hint: 'Billentyűzet, egér, fejhallgató, monitor és társaik',
    person: false,
    wikiHints: ['számítógép', 'periféria', 'gaming', 'hardver'],
    enWikiHints: ['computer peripheral', 'gaming hardware'],
    tiers: {
      1: 'Billentyűzet|Egér|Monitor|Fejhallgató|Mikrofon|Hangszóró|Webkamera|Egérpad|Kontroller|Joystick',
      2: 'Gamer szék|Mechanikus billentyűzet|Vezeték nélküli egér|Kormánykerék|VR-szemüveg|Nyomtató|Szkenner|Pendrive|Külső merevlemez|Dokkoló',
      3: 'Elgato Stream Deck|Capture card|Mikrofonkar|Pop-filter|DAC|Fejhallgató-erősítő|USB hub|Kártyaolvasó|KVM switch|Kábelrendező',
      4: 'Touchpad|Grafikus tábla|Digitális toll|Presenter|Képernyőkalibrátor|RGB világítás|Csuklótámasz|Keycap|Switch|Lábfpedál',
      5: 'Flight stick|Hotas|Button box|Sim racing cockpit|Váltó|Kézifék|Bass shaker|Eye tracker|Head tracker|Haptikus mellény',
      6: 'Maus bungee|Egértalp|Wrist rest|Hangszigetelő panel|Ring light|Zöld háttér|Teleprompter|Keverőpult|Audio interfész|MIDI kontroller',
      7: 'Trackball|Ergonomikus egér|Vertikális egér|Split billentyűzet|Ortholinear billentyűzet|Makrópad|Macro pad|Num pad|Kézi szkenner|Plotter'
    },
    aliases: {
      'headset': 'Fejhallgató',
      'mousepad': 'Egérpad',
      'gamepad': 'Kontroller',
      'vr': 'VR-szemüveg'
    }
  },
  {
    id: 'kr2_jat_zenei_album',
    group: 'jatekos',
    topicTag: 'Zene',
    prompt: 'Világhírű zenei album',
    hint: 'Thriller, Abbey Road, Nevermind, Dark Side of the Moon és társaik',
    person: false,
    wikiHints: ['zenei album', 'stúdióalbum', 'lemez', 'zene'],
    enWikiHints: ['music album', 'best-selling album'],
    tiers: {
      1: 'Thriller|Abbey Road|Nevermind|The Dark Side of the Moon|Back in Black|Rumours|21|1989|Master of Puppets|The Wall',
      2: 'Sgt. Pepper’s Lonely Hearts Club Band|Purple Rain|OK Computer|Hybrid Theory|American Idiot|Random Access Memories|Future Nostalgia|Brat|Midnights|Lemonade',
      3: 'Kind of Blue|Pet Sounds|Exile on Main St.|Led Zeppelin IV|Appetite for Destruction|Ten|Dookie|Californication|In Utero|Discovery',
      4: 'The Eminem Show|The Marshall Mathers LP|Good Kid, M.A.A.D City|To Pimp a Butterfly|My Beautiful Dark Twisted Fantasy|Graduation|IGOR|Blonde|Channel Orange|Astroworld',
      5: 'AM|Whatever People Say I Am|Is This It|In Rainbows|Kid A|The Bends|A Night at the Opera|Born to Run|Hunky Dory|Ziggy Stardust',
      6: 'Blue|Tapestry|Songs in the Key of Life|What’s Going On|London Calling|Disintegration|Violator|Dummy|Mezzanine|Selected Ambient Works',
      7: 'Loveless|In the Aeroplane Over the Sea|Illmatic|36 Chambers|Liquid Swords|Madvillainy|Endtroducing.....|Since I Left You|Homogenic|Vespertine'
    },
    aliases: {
      'dark side of the moon': 'The Dark Side of the Moon',
      'ram': 'Random Access Memories',
      'tpab': 'To Pimp a Butterfly',
      'gkmc': 'Good Kid, M.A.A.D City',
      'mbdtf': 'My Beautiful Dark Twisted Fantasy'
    }
  },
  {
    id: 'kr2_jat_rock_zenekar',
    group: 'jatekos',
    topicTag: 'Zene',
    prompt: 'Rock- vagy metálzenekar',
    hint: 'Queen, Metallica, Nirvana, AC/DC, Linkin Park és társaik',
    person: false,
    wikiHints: ['rockzenekar', 'metálzenekar', 'együttes', 'zene'],
    enWikiHints: ['rock band', 'metal band'],
    tiers: {
      1: 'Queen|Metallica|Nirvana|AC/DC|Linkin Park|Red Hot Chili Peppers|Guns N’ Roses|Iron Maiden|Pink Floyd|Led Zeppelin',
      2: 'The Rolling Stones|The Beatles|Black Sabbath|Deep Purple|Green Day|Foo Fighters|System of a Down|Rammstein|Slipknot|Bon Jovi',
      3: 'Muse|Arctic Monkeys|Radiohead|Pearl Jam|Soundgarden|Alice in Chains|Rage Against the Machine|Blink-182|The Offspring|Paramore',
      4: 'Megadeth|Slayer|Anthrax|Pantera|Judas Priest|Motörhead|Korn|Limp Bizkit|Deftones|Tool',
      5: 'Bring Me the Horizon|Avenged Sevenfold|Nightwish|Within Temptation|Sabaton|Powerwolf|Gojira|Opeth|Dream Theater|Ghost',
      6: 'The Strokes|The Killers|Queens of the Stone Age|Royal Blood|IDLES|Fontaines D.C.|Turnstile|My Chemical Romance|Fall Out Boy|Panic! at the Disco',
      7: 'Mastodon|Meshuggah|Behemoth|Dimmu Borgir|Blind Guardian|Helloween|Stratovarius|Epica|Trivium|Arch Enemy'
    },
    aliases: {
      'rhcp': 'Red Hot Chili Peppers',
      'gnr': 'Guns N’ Roses',
      'soad': 'System of a Down',
      'ratm': 'Rage Against the Machine',
      'qotsa': 'Queens of the Stone Age',
      'mcr': 'My Chemical Romance',
      'motorhead': 'Motörhead'
    }
  },
  {
    id: 'kr2_jat_rapper',
    group: 'jatekos',
    topicTag: 'Zene',
    prompt: 'Világhírű rapper vagy hip-hop előadó',
    hint: 'Eminem, Drake, Kendrick Lamar, Kanye West és társaik',
    person: true,
    wikiHints: ['rapper', 'hip-hop', 'előadó', 'zene'],
    enWikiHints: ['rapper', 'hip hop artist'],
    tiers: {
      1: 'Eminem|Drake|Kendrick Lamar|Kanye West|Snoop Dogg|50 Cent|Jay-Z|Travis Scott|Tupac Shakur|The Notorious B.I.G.',
      2: 'Dr. Dre|Ice Cube|Nicki Minaj|Cardi B|Post Malone|J. Cole|Future|Lil Wayne|Wiz Khalifa|A$AP Rocky',
      3: 'Tyler, the Creator|21 Savage|Metro Boomin|Playboi Carti|Lil Uzi Vert|Juice WRLD|XXXTentacion|Doja Cat|Megan Thee Stallion|Ice Spice',
      4: 'Nas|Method Man|Redman|Busta Rhymes|Missy Elliott|Lauryn Hill|André 3000|Big Boi|T.I.|Ludacris',
      5: 'Mac Miller|Kid Cudi|Pusha T|Denzel Curry|JID|Freddie Gibbs|Danny Brown|Vince Staples|Earl Sweatshirt|Joey Bada$$',
      6: 'MF DOOM|Rakim|KRS-One|Q-Tip|Common|Mos Def|Talib Kweli|Black Thought|Ghostface Killah|Raekwon',
      7: 'Skepta|Stormzy|Central Cee|Dave|Little Simz|Loyle Carner|Slowthai|AJ Tracey|Giggs|Kano'
    },
    aliases: {
      '2pac': 'Tupac Shakur',
      'biggie': 'The Notorious B.I.G.',
      'ye': 'Kanye West',
      'kdot': 'Kendrick Lamar',
      'em': 'Eminem',
      'andre 3000': 'André 3000'
    }
  },
  {
    id: 'kr2_jat_jatek_mufaj',
    group: 'jatekos',
    topicTag: 'Gaming',
    prompt: 'Videójáték-műfaj vagy játéktípus',
    hint: 'RPG, FPS, stratégiai játék, platformer és társaik',
    person: false,
    wikiHints: ['videójáték-műfaj', 'játéktípus', 'gaming', 'műfaj'],
    enWikiHints: ['video game genre'],
    tiers: {
      1: 'Akciójáték|Szerepjáték|Stratégiai játék|Lövöldözős játék|Sportjáték|Versenyjáték|Kalandjáték|Szimulátor|Horrorjáték|Logikai játék',
      2: 'FPS|TPS|RPG|MMORPG|MOBA|RTS|Battle Royale|Platformer|Túlélőjáték|Nyílt világú játék',
      3: 'Roguelike|Roguelite|Metroidvania|Soulslike|Lopós játék|Verekedős játék|Ritmusjáték|Kártyajáték|Körökre osztott stratégia|Toronyvédős játék',
      4: 'JRPG|ARPG|CRPG|Hack and slash|Beat ’em up|Shoot ’em up|Bullet hell|Dungeon crawler|Sandbox|Városépítő',
      5: 'Visual novel|Dating sim|Életszimulátor|Farmolós játék|Kattintós játék|Idle játék|Gacha|Auto battler|Party játék|Co-op játék',
      6: 'Immersive sim|Extraction shooter|Hero shooter|Taktikai shooter|Boomer shooter|Looter shooter|Grand strategy|4X|Menedzserjáték|Építőjáték',
      7: 'Sokoban|Walking simulator|Interactive fiction|MUD|Text adventure|Light gun shooter|Rail shooter|Rhythm heaven|Kart racer|Mech játék'
    },
    aliases: {
      'rpg': 'Szerepjáték',
      'rts': 'RTS',
      'moba': 'MOBA',
      'open world': 'Nyílt világú játék',
      'survival': 'Túlélőjáték',
      'stealth': 'Lopós játék'
    }
  },
  {
    id: 'kr2_jat_konzol_jatek',
    group: 'jatekos',
    topicTag: 'Gaming',
    prompt: 'Klasszikus vagy konzol-exkluzív videójáték',
    hint: 'The Last of Us, God of War, Zelda, Mario Kart és társaik',
    person: false,
    wikiHints: ['videójáték', 'konzol', 'exkluzív', 'gaming'],
    enWikiHints: ['console exclusive', 'classic video game'],
    tiers: {
      1: 'The Last of Us|God of War|Super Mario Bros.|Mario Kart|The Legend of Zelda|Spider-Man|Horizon Zero Dawn|Uncharted|Halo|Gears of War',
      2: 'Bloodborne|Ghost of Tsushima|Gran Turismo|Forza Horizon|Super Smash Bros.|Animal Crossing|Pokémon Scarlet|Splatoon|Metroid Dread|Luigi’s Mansion',
      3: 'Ratchet & Clank|Jak and Daxter|Sly Cooper|Infamous|Returnal|Demon’s Souls|Shadow of the Colossus|Ico|The Last Guardian|Journey',
      4: 'Banjo-Kazooie|Donkey Kong Country|Star Fox|F-Zero|Pikmin|Fire Emblem|Xenoblade Chronicles|Bayonetta|Astral Chain|Kirby',
      5: 'Fable|Alan Wake|Quantum Break|Sunset Overdrive|Sea of Thieves|Ori|State of Decay|Crackdown|Viva Piñata|Killer Instinct',
      6: 'Persona 5|Shin Megami Tensei|Yakuza|Gravity Rush|Nioh|Knack|Days Gone|Detroit: Become Human|Heavy Rain|Until Dawn',
      7: 'Eternal Darkness|EarthBound|Chrono Trigger|Super Metroid|Castlevania|GoldenEye 007|Perfect Dark|Conker|Shenmue|Panzer Dragoon'
    },
    aliases: {
      'tlou': 'The Last of Us',
      'gow': 'God of War',
      'zelda': 'The Legend of Zelda',
      'tsushima': 'Ghost of Tsushima',
      'smash': 'Super Smash Bros.'
    }
  },
  {
    id: 'kr2_jat_szuperhos_csapat',
    group: 'jatekos',
    topicTag: 'Képregény',
    prompt: 'Képregényes szuperhőscsapat vagy kitalált helyszín',
    hint: 'Bosszúállók, X-Men, Gotham City, Wakanda és társaik',
    person: false,
    wikiHints: ['képregény', 'szuperhős', 'Marvel', 'DC'],
    enWikiHints: ['superhero team', 'comic book location'],
    tiers: {
      1: 'Bosszúállók|X-Men|Igazság Ligája|A galaxis őrzői|Fantasztikus Négyes|Gotham City|Metropolis|Asgard|Wakanda|Atlantisz',
      2: 'S.H.I.E.L.D.|Hydra|Öngyilkos osztag|Tini Titánok|Defenders|Eternals|Inhumans|Kripton|Themyscira|Batcave',
      3: 'Stark-torony|Xavier-intézet|Sanctum Sanctorum|Knowhere|Sakaar|Vormir|Oa|Csillagváros|Central City|Smallville',
      4: 'Arkham Elmegyógyintézet|Watchmen|The Boys|Seven|Thunderbolts|Young Avengers|New Mutants|X-Force|Alpha Flight|Sinister Six',
      5: 'Apokolips|New Genesis|Kamar-Taj|Latveria|Genosha|Madripoor|Sokovia|Talokan|Quantum Realm|Multiverzum',
      6: 'Doom Patrol|Birds of Prey|Justice League Dark|Legion of Super-Heroes|Green Lantern Corps|Red Lanterns|Nova Corps|Ravagers|Black Order|Hellfire Club',
      7: 'Savage Land|Negative Zone|Phantom Zone|Microverse|K’un-Lun|Attilan|Bialya|Kahndaq|Markov|Corto Maltese'
    },
    aliases: {
      'avengers': 'Bosszúállók',
      'justice league': 'Igazság Ligája',
      'guardians of the galaxy': 'A galaxis őrzői',
      'fantastic four': 'Fantasztikus Négyes',
      'arkham': 'Arkham Elmegyógyintézet',
      'suicide squad': 'Öngyilkos osztag'
    }
  },
  {
    id: 'kr2_jat_pokemon',
    group: 'jatekos',
    topicTag: 'Gaming',
    prompt: 'Ismert Pokémon',
    hint: 'Pikachu, Charizard, Bulbasaur, Mewtwo és társaik',
    person: false,
    wikiHints: ['Pokémon', 'anime', 'játék', 'karakter'],
    enWikiHints: ['Pokemon', 'list of Pokemon'],
    tiers: {
      1: 'Pikachu|Charizard|Bulbasaur|Squirtle|Charmander|Eevee|Mewtwo|Gengar|Snorlax|Jigglypuff',
      2: 'Meowth|Psyduck|Lucario|Gardevoir|Greninja|Gyarados|Dragonite|Mew|Lugia|Rayquaza',
      3: 'Blastoise|Venusaur|Raichu|Arcanine|Alakazam|Machamp|Lapras|Ditto|Magikarp|Vaporeon',
      4: 'Jolteon|Flareon|Umbreon|Espeon|Sylveon|Tyranitar|Garchomp|Mimikyu|Rowlet|Cinderace',
      5: 'Scizor|Metagross|Salamence|Blaziken|Sceptile|Swampert|Infernape|Zoroark|Chandelure|Dragapult',
      6: 'Cyndaquil|Totodile|Chikorita|Mudkip|Torchic|Treecko|Piplup|Chimchar|Turtwig|Oshawott',
      7: 'Tinkaton|Sprigatito|Fuecoco|Quaxly|Koraidon|Miraidon|Arceus|Giratina|Dialga|Palkia'
    },
    aliases: {
      'pika': 'Pikachu',
      'char': 'Charizard',
      'zard': 'Charizard'
    }
  },
  {
    id: 'kr2_jat_anime_karakter',
    group: 'jatekos',
    topicTag: 'Anime',
    prompt: 'Ismert anime karakter',
    hint: 'Goku, Naruto, Luffy, Light Yagami, Levi és társaik',
    person: false,
    wikiHints: ['anime', 'manga', 'karakter', 'japán'],
    enWikiHints: ['anime character', 'manga character'],
    tiers: {
      1: 'Goku|Naruto Uzumaki|Monkey D. Luffy|Saitama|Light Yagami|Eren Yeager|Vegeta|Sasuke Uchiha|Ichigo Kurosaki|Tanjiro Kamado',
      2: 'Levi Ackerman|Kakashi Hatake|Roronoa Zoro|Gojo Satoru|L|Edward Elric|Spike Spiegel|Mikasa Ackerman|Nezuko Kamado|Itachi Uchiha',
      3: 'Gohan|Piccolo|Frieza|Killua Zoldyck|Gon Freecss|Hisoka|Sanji|Nami|Yuji Itadori|Sukuna',
      4: 'Izuku Midoriya|Katsuki Bakugo|All Might|Shoto Todoroki|Jotaro Kujo|Dio Brando|Gintoki Sakata|Guts|Griffith|Lelouch',
      5: 'Shanks|Ace|Madara Uchiha|Pain|Jiraiya|Roy Mustang|Alphonse Elric|Shinji Ikari|Asuka Langley|Rei Ayanami',
      6: 'Denji|Power|Makima|Anya Forger|Loid Forger|Yor Forger|Mob|Reigen|Rimuru|Thorfinn',
      7: 'Kaneki Ken|Violet Evergarden|Frieren|Himmel|Maomao|Aizen|Byakuya|Yami|Asta|Sora'
    },
    aliases: {
      'naruto': 'Naruto Uzumaki',
      'luffy': 'Monkey D. Luffy',
      'eren': 'Eren Yeager',
      'sasuke': 'Sasuke Uchiha',
      'zoro': 'Roronoa Zoro',
      'gojo': 'Gojo Satoru',
      'deku': 'Izuku Midoriya',
      'tanjiro': 'Tanjiro Kamado'
    }
  },
  {
    id: 'kr2_jat_levesfajta',
    group: 'jatekos',
    topicTag: 'Gasztronómia',
    prompt: 'Magyar vagy nemzetközi levesfajta',
    hint: 'Gulyásleves, húsleves, halászlé, ramen és társaik',
    person: false,
    wikiHints: ['leves', 'gasztronómia', 'magyar konyha', 'étel'],
    enWikiHints: ['soup', 'types of soup'],
    tiers: {
      1: 'Húsleves|Gulyásleves|Halászlé|Bableves|Paradicsomleves|Zöldségleves|Gombaleves|Gyümölcsleves|Ramen|Tárkonyos raguleves',
      2: 'Borsóleves|Lencseleves|Krumplileves|Karfiolleves|Brokkolikrémleves|Sütőtökkrémleves|Hagymaleves|Fokhagymakrémleves|Újházi tyúkhúsleves|Meggyleves',
      3: 'Palócleves|Jókai bableves|Korhelyleves|Orjaleves|Frankfurti leves|Zöldbabfőzelék helyett|Köménymagleves|Tojásleves|Lebbeleves|Káposztaleves',
      4: 'Minestrone|Pho|Tom Yum|Miso|Gazpacho|Borscs|Szoljanka|Csorba|Bouillabaisse|Vichyssoise',
      5: 'Clam chowder|Gumbo|Laksa|Tom Kha Gai|Mulligatawny|Pozole|Menudo|Ajiaco|Caldo verde|Avgolemono',
      6: 'Ribollita|Stracciatella leves|Zuppa toscana|Matzo ball|Consommé|Bisque|Velouté|Pot-au-feu|Pappa al pomodoro|Ramen tonkotsu',
      7: 'Samgyetang|Yukgaejang|Doenjang jjigae|Soto ayam|Bakso|Sinigang|Tinola|Mohinga|Shchi|Okroshka'
    },
    aliases: {
      'gulyas': 'Gulyásleves',
      'halaszle': 'Halászlé',
      'husleves': 'Húsleves',
      'borszcz': 'Borscs',
      'jokai bableves': 'Jókai bableves',
      'palocleves': 'Palócleves'
    }
  },
  {
    id: 'kr2_jat_sutemeny_torta',
    group: 'jatekos',
    topicTag: 'Desszert',
    prompt: 'Sütemény vagy tortafajta',
    hint: 'Dobos torta, zserbó, tiramisu, somlói galuska és társaik',
    person: false,
    wikiHints: ['sütemény', 'torta', 'desszert', 'cukrászat'],
    enWikiHints: ['cake', 'pastry', 'dessert'],
    tiers: {
      1: 'Dobos torta|Zserbó|Somlói galuska|Tiramisu|Sajttorta|Brownie|Muffin|Palacsinta|Almás pite|Rétes',
      2: 'Esterházy torta|Fekete-erdő torta|Oroszkrém torta|Sacher torta|Rákóczi túrós|Krémes|Rigó Jancsi|Isler|Linzer|Bejgli',
      3: 'Mézeskalács|Gesztenyepüré|Gundel-palacsinta|Vargabéles|Aranygaluska|Kürtőskalács|Piskóta|Pavlova|Macaron|Éclair',
      4: 'Profiterol|Cannoli|Panna cotta|Crème brûlée|Mille-feuille|Tarte Tatin|Churros|Baklava|Knafeh|Donut',
      5: 'Red velvet|Carrot cake|Banoffi pite|Key lime pie|Boston cream pie|Lemon meringue|Opera torta|Saint-Honoré|Paris-Brest|Madeleine',
      6: 'Canelé|Financier|Kouign-amann|Babka|Panettone|Stollen|Linzer torta|Schwarzwälder|Kugelhopf|Buchteln',
      7: 'Mille crêpes|Castella|Dorayaki|Taiyaki|Mochi|Dango|Galette des Rois|Clafoutis|Far Breton|Pasteis de Nata'
    },
    aliases: {
      'zserbo': 'Zserbó',
      'somloi': 'Somlói galuska',
      'rakoczi turos': 'Rákóczi túrós',
      'creme brulee': 'Crème brûlée',
      'esterhazy torta': 'Esterházy torta'
    }
  },
  {
    id: 'kr2_jat_reggeli_etel',
    group: 'jatekos',
    topicTag: 'Gasztronómia',
    prompt: 'Reggeli étel vagy péksütemény',
    hint: 'Croissant, bundáskenyér, zabkása, rántotta és társaik',
    person: false,
    wikiHints: ['reggeli', 'péksütemény', 'étel', 'gasztronómia'],
    enWikiHints: ['breakfast food', 'pastry'],
    tiers: {
      1: 'Croissant|Zabkása|Bundáskenyér|Pirítós|Vajas kifli|Zsemle|Müzli|Joghurt|Kakaós csiga|Túros batyu',
      2: 'Granola|Pánkó|Palacsinta|Gofri|Bagel|Briós|Kalács|Fánk|Túrós kifli|Angol reggeli',
      3: 'Rántotta|Tükörtojás|Omlett|Eggs Benedict|Avokádós pirítós|Sajtos pogácsa|Tepertős pogácsa|Túrós táska|Lekváros bukta|Csigás péksütemény',
      4: 'Shakshuka|Acai tál|Chia puding|Smoothie bowl|French toast|Kürtőskalács|Kakaós tekercs|Fahéjas csiga|Piskótatekercs|Diós csiga',
      5: 'Burek|Sajtos rúd|Sós perec|Bajor perec|Ciabatta|Focaccia|Bagett|Rozskenyér|Kovászos kenyér|Graham kenyér',
      6: 'Full Irish|Huevos rancheros|Chilaquiles|Dim sum|Congee|Tamagoyaki|Onigiri|Miso leves|Ful medames|Menemen',
      7: 'Pain au chocolat|Pain aux raisins|Kouign-amann|Cardamom bun|Semla|Pan con tomate|Ensaimada|Syrniki|Blini|Poffertjes'
    },
    aliases: {
      'bundaskenyer': 'Bundáskenyér',
      'piritos': 'Pirítós',
      'kakaos csiga': 'Kakaós csiga',
      'turos batyu': 'Túros batyu',
      'tukortojas': 'Tükörtojás'
    }
  },
  {
    id: 'kr2_jat_alkohol_marka',
    group: 'jatekos',
    topicTag: 'Ital',
    prompt: 'Sör-, bor- vagy rövidital-márka',
    hint: 'Soproni, Dreher, Heineken, Jägermeister, Jack Daniel’s és társaik',
    person: false,
    wikiHints: ['sör', 'rövidital', 'márka', 'ital'],
    enWikiHints: ['beer brand', 'spirits brand'],
    tiers: {
      1: 'Soproni|Dreher|Borsodi|Arany Ászok|Heineken|Carlsberg|Jägermeister|Jack Daniel’s|Jameson|Unicum',
      2: 'Kőbányai|Pécsi Sör|Staropramen|Pilsner Urquell|Corona|Guinness|Budweiser|Stella Artois|Gösser|Edelweiss',
      3: 'Absolut|Smirnoff|Grey Goose|Belvedere|Finlandia|Bacardi|Captain Morgan|Havana Club|Tequila Jose Cuervo|Patrón',
      4: 'Johnnie Walker|Chivas Regal|Ballantine’s|Glenfiddich|Macallan|Jim Beam|Maker’s Mark|Baileys|Aperol|Campari',
      5: 'Beefeater|Bombay Sapphire|Tanqueray|Hendrick’s|Gordon’s|Martini|Cinzano|Moët & Chandon|Dom Pérignon|Törley',
      6: 'Kozel|Krušovice|Gambrinus|Paulaner|Erdinger|Franziskaner|Hoegaarden|Leffe|Chimay|Duvel',
      7: 'Szent András|Mad Scientist|First|Monyo|Horizont|Etyeki Kúria|Gere|Vylyan|Bock|Sauska'
    },
    aliases: {
      'jager': 'Jägermeister',
      'jagermeister': 'Jägermeister',
      'jack daniels': 'Jack Daniel’s',
      'cobanyai': 'Kőbányai',
      'moet': 'Moët & Chandon',
      'dom perignon': 'Dom Pérignon'
    }
  },
  {
    id: 'kr2_jat_furdoszoba_targy',
    group: 'jatekos',
    topicTag: 'Háztartás',
    prompt: 'Fürdőszobai tárgy vagy higiéniai eszköz',
    hint: 'Fogkefe, törölköző, szappan, sampon, hajszárító és társaik',
    person: false,
    wikiHints: ['fürdőszoba', 'higiénia', 'eszköz', 'háztartás'],
    enWikiHints: ['bathroom item', 'toiletries'],
    tiers: {
      1: 'Fogkefe|Fogkrém|Szappan|Sampon|Tusfürdő|Törölköző|WC-papír|Tükör|Fésű|Hajszárító',
      2: 'Hajbalzsam|Borotva|Borotvahab|Fogselyem|Szájvíz|Dezodor|Parfüm|Kézkrém|Testápoló|Körömcsipesz',
      3: 'Körömreszelő|Csipesz|Vattakorong|Fültisztító pálcika|Szivacs|Luffa|Fürdőköpeny|Fürdőszobai mérleg|Mosdókagyló|Zuhanyfüggöny',
      4: 'Hajvasaló|Hajsütővas|Hajkefe|Hajgumi|Hajcsat|Elektromos fogkefe|Szájzuhany|Epilátor|Hajnyíró|Szakállvágó',
      5: 'Bőrradír|Arclemosó|Tonik|Arcmaszk|Szérum|Fényvédő|Ajakbalzsam|Hintőpor|Fürdősó|Fürdőbomba',
      6: 'WC-kefe|Pumpás adagoló|Szappantartó|Fogkefetartó|Sminktükör|Szennyestartó|Fürdőszobai szőnyeg|Bidé|Kapaszkodó|Zuhanyfej',
      7: 'Habkő|Borotvapamacs|Borotválkozó tál|Timol|Afteszév|Bikini trimmelő|Pórustisztító|Gua sha|Jade roller|Konjac szivacs'
    },
    aliases: {
      'wc papir': 'WC-papír',
      'torolkozo': 'Törölköző',
      'hajszarito': 'Hajszárító',
      'koromcsipesz': 'Körömcsipesz'
    }
  },
  {
    id: 'kr2_jat_irodai_targy',
    group: 'jatekos',
    topicTag: 'Mindennapok',
    prompt: 'Irodai eszköz vagy kellék',
    hint: 'Golyóstoll, tűzőgép, fénymásoló, iratrendező és társaik',
    person: false,
    wikiHints: ['iroda', 'irodaszer', 'eszköz', 'munkahely'],
    enWikiHints: ['office supplies', 'stationery'],
    tiers: {
      1: 'Golyóstoll|Ceruza|Radír|Tűzőgép|Lyukasztó|Olló|Ragasztó|Szövegkiemelő|Jegyzettömb|Iratrendező',
      2: 'Gémkapocs|Tűzőkapocs|Post-it|Mappa|Gyorsfűző|Fóliatasak|Nyomtató|Fénymásoló|Számológép',
      3: 'Kihúzó|Hibajavító|Tinta|Töltőtoll|Zseléstoll|Filctoll|Táblafilc|Flipchart|Whiteboard|Névjegykártya',
      4: 'Iratmegsemmisítő|Lamináló|Spirálfűző|Papírvágó|Vonalzó|Körző|Ragasztószalag|Kétoldalas ragasztó|Címke|Bélyegző',
      5: 'Bélyegzőpárna|Pénzkazetta|Irattálca|Iratpapucs|Tollartó|Asztali naptár|Határidőnapló|Naptár|Binder csipesz|Rajzszög',
      6: 'Térképtű|Gumiszalag|Levélbontó|Címkézőgép|Kártyatartó|Nyakpánt|Konferencia mappa|Prezentációs mappa|Archiváló doboz|Csomagolószalag',
      7: 'Indigópapír|Milliméterpapír|Pauszpapír|Másolópapír|Fotópapír|Toner|Patron|Dobegység|Tintapatron|Hőpapír'
    },
    aliases: {
      'toll': 'Golyóstoll',
      'post it': 'Post-it',
      'tuzogep': 'Tűzőgép',
      'iratrendezo': 'Iratrendező'
    }
  },
  {
    id: 'kr2_jat_kerteszeti_eszkoz',
    group: 'jatekos',
    topicTag: 'Háztartás',
    prompt: 'Kerti szerszám vagy kertészeti eszköz',
    hint: 'Ásó, kapa, gereblye, fűnyíró, metszőolló és társaik',
    person: false,
    wikiHints: ['kerti szerszám', 'kertészet', 'szerszám', 'kert'],
    enWikiHints: ['garden tool', 'gardening equipment'],
    tiers: {
      1: 'Ásó|Kapa|Gereblye|Fűnyíró|Metszőolló|Locsolókanna|Slag|Talicska|Lapát|Vödör',
      2: 'Ágvágó|Sövényvágó|Fűkasza|Szegélynyíró|Lombseprű|Permetező|Kerti kesztyű|Ültetőlapát|Gyomláló|Vasvilla',
      3: 'Rotációs kapa|Láncfűrész|Bozótírtó|Lombfúvó|Lombporszívó|Kerti olló|Szórófej|Öntözőrendszer|Komposztáló|Kerti szék',
      4: 'Magvető|Henger|Gyeplazító|Gyepszellőztető|Talajfúró|Fűrészkocsi|Kézi fűrész|Balta|Fejsze|Ék',
      5: 'Karmantyú|Térdvédő|Kötöződrót|Növénytámasz|Karó|Fóliasátor|Melegágy|Vetőmagtálca|Cserép|Láda',
      6: 'Talajmérő|Esőmérő|Páramérő|Virágcserép|Önöntöző ládácska|Fűnyíró traktor|Robotfűnyíró|Ágaprító|Szivattyú|Esővízgyűjtő',
      7: 'Bozótolló|Kacorkés|Oltókés|Szemzőkés|Csákány|Csákányfej|Sarló|Kaszakő|Kaszanyél|Fűnyíró zsinór'
    },
    aliases: {
      'aso': 'Ásó',
      'funyiro': 'Fűnyíró',
      'metszoollo': 'Metszőolló',
      'locsolokanna': 'Locsolókanna'
    }
  },
  {
    id: 'kr2_jat_utazasi_targy',
    group: 'jatekos',
    topicTag: 'Utazás',
    prompt: 'Utazáshoz vagy nyaraláshoz használt dolog',
    hint: 'Bőrönd, útlevél, repülőjegy, napszemüveg, powerbank és társaik',
    person: false,
    wikiHints: ['utazás', 'nyaralás', 'poggyász', 'turizmus'],
    enWikiHints: ['travel essentials', 'luggage'],
    tiers: {
      1: 'Bőrönd|Hátizsák|Útlevél|Személyi igazolvány|Repülőjegy|Pénztárca|Napszemüveg|Töltő|Powerbank|Fényképezőgép',
      2: 'Kézipoggyász|Nyakpárna|Szemfedő|Füldugó|Térkép|Útikönyv|Adapter|Utasbiztosítás|Bankkártya|Kulacs',
      3: 'Kültéri zár|Lakat|Bőröndmérleg|Címke|Párnahuzat|Sál|Kényelmes cipő|Papucs|Esőkabát|Esernyő',
      4: 'Neszeszer|Utazó palack|Mini sampon|Nedves törlőkendő|Kézfertőtlenítő|Elsősegélycsomag|Gyógyszer|Szúnyogriasztó|Naptej|Aftersun',
      5: 'Páramentesítő|Selfie bot|Állvány|E-könyv olvasó|Tablet|Fejhallgató|Zajszűrős fejhallgató|Távcső|Iránytű|Zseblámpa',
      6: 'Vákumzsák|Ruharendező kocka|Szennyeszsák|Övtáska|Pénzöv|Kártyavédő|Hordozható Wi-Fi|eSIM|Városi kártya|Foglalási visszaigazolás',
      7: 'Carabiner|Szárítókötél|Utazó vasaló|Víztisztító kulacs|Szűrőpalack|Tű-cérna készlet|Mini olló|Síp|Fényvisszaverő|Vízálló tok'
    },
    aliases: {
      'borond': 'Bőrönd',
      'utlevel': 'Útlevél',
      'repulojegy': 'Repülőjegy',
      'napszemuveg': 'Napszemüveg',
      'esernyo': 'Esernyő'
    }
  }
);
