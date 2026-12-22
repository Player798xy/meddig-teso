window.MEDDIG_CATEGORIES = window.MEDDIG_CATEGORIES || [];
window.MEDDIG_CATEGORIES.push(
  {
    id: 'kr3_jat_akciofilm',
    group: 'jatekos',
    topicTag: 'Film',
    prompt: 'Ismert akciófilm vagy thriller mozifilm',
    hint: 'Pl. Die Hard, John Wick, A sötét lovag',
    person: false,
    wikiHints: ['akciófilmek', 'thriller filmek', 'hollywoodi akciófilm', 'kémfilmek'],
    enWikiHints: ['action films', 'thriller films', 'espionage films'],
    tiers: {
      1: 'Die Hard|John Wick|A sötét lovag|Terminátor|Rambo|Mátrix|Top Gun|Mission: Impossible|Halálos iramban|Gladiátor|A Bourne-rejtély',
      2: 'Halálos fegyver|Féktelenül|Mad Max|Kill Bill|Elrabolva|Skyfall|Casino Royale|A tégla|Hetedik|A bárányok hallgatnak|Ponyvaregény',
      3: 'Leon, a profi|Szemtől szemben|Sziget|Szikla|Con Air|Ál/Arc|Függetlenség napja|Múmia|A Karib-tenger kalózai|Zombieland|Eredet',
      4: 'A védelmező|Baby Driver|Kingsman|Atomic Blonde|Nobody|Extraction|Szárnyas fejvadász|Emlékmás|A szökevény|Az utolsó cserkész|Végveszélyben',
      5: 'Dunkirk|1917|Sicario|Drive|Collateral|A múlt fogságában|Viharsziget|Holtodiglan|Fogságban|A játszma|Zodiákus',
      6: 'Oldboy|A rajtaütés|Ip Man|Crouching Tiger, Hidden Dragon|Hard Boiled|Infernal Affairs|A kém|Tinker Tailor Soldier Spy|Ronin|Közönséges bűnözők|Mementó',
      7: 'Heat|Thief|Sorcerer|Bullitt|Francia kapcsolat|A sakál napja|Három napig a Keselyű|Blow Out|A magánbeszélgetés|Manhunter|Rififi'
    }
  },
  {
    id: 'kr3_jat_kaland_fantasy_film',
    group: 'jatekos',
    topicTag: 'Film',
    prompt: 'Kalandfilm vagy fantasy mozifilm',
    hint: 'Pl. A Gyűrűk Ura, Indiana Jones, Narnia',
    person: false,
    wikiHints: ['kalandfilmek', 'fantasy filmek', 'epikus fantasy', 'mesefilm'],
    enWikiHints: ['adventure films', 'fantasy films', 'epic fantasy films'],
    tiers: {
      1: 'A Gyűrűk Ura|A hobbit|Indiana Jones|Narnia|Harry Potter|Jumanji|Avatar|A Karib-tenger kalózai|Csillagok háborúja|Jurassic Park|King Kong',
      2: 'A múmia|A nemzet aranya|A végtelen történet|Labirintus|A herceg menyasszonya|Csillagpor|Az arany iránytű|Eragon|Percy Jackson|Alice Csodaországban|Óz, a nagy varázsló',
      3: 'Shrek|Így neveld a sárkányodat|A faun labirintusa|Kardok és varázslatok|Conan, a barbár|Willow|Legend|Hook|Peter Pan|Robin Hood|A három testőr',
      4: 'Zorro álarca|Monte Cristo grófja|Kincses sziget|Utazás a Föld középpontja felé|80 nap alatt a Föld körül|Dóra és az elveszett aranyváros|Uncharted|Tomb Raider|A dzsungel könyve|Pi élete|A visszatérő',
      5: 'Dűne|Warcraft|Dungeons & Dragons|A zöld lovag|Excalibur|Arthur király|Az utolsó boszorkányvadász|Van Helsing|Bábel|A nagy fal|Mortal Engines',
      6: 'Dark Crystal|Krull|Ladyhawke|Sárkányszív|Highlander|A tizedik királyság|Változó világ|Münchhausen báró kalandjai|Időbanditák|Brazil|A hetedik pecsét',
      7: 'A tolvaj bagdadi|Jason és az argonauták|Szinbád hetedik utazása|A sárkányölő|Kull, a hódító|Vörös Szonja|Hegylakó|Túlvilági történet|A király visszatér animáció|A fekete üst|Tűz és jég'
    }
  },
  {
    id: 'kr3_jat_drama_film',
    group: 'jatekos',
    topicTag: 'Film',
    prompt: 'Híres drámai mozifilm vagy életrajzi film',
    hint: 'Pl. A remény rabjai, Forrest Gump, Oppenheimer',
    person: false,
    wikiHints: ['drámafilmek', 'életrajzi filmek', 'oscar-díjas filmek', 'filmdráma'],
    enWikiHints: ['drama films', 'biographical films', 'best picture winners'],
    tiers: {
      1: 'A remény rabjai|Forrest Gump|Oppenheimer|Titanic|A keresztapa|Schindler listája|Halálsoron|Egy csodálatos elme|Esőember|Good Will Hunting|Gladiátor',
      2: 'A zongorista|Életrevalók|A király beszéde|12 év rabszolgaság|Spotlight|Viharsziget|Harcosok klubja|Amerikai szépség|A bárányok hallgatnak|Taxisofőr|Róma',
      3: 'A Wall Street farkasa|Csodálatos fiú|A dán lány|A mindenség elmélete|Kódjátszma|A közösségi háló|Ford v Ferrari|Bohém rapszódia|Elvis|A sötét óra|Lincoln',
      4: 'Parazita|Nomádok földje|Holdfény|Zöld könyv|A víz érintése|Birdman|Whiplash|Manchester by the Sea|A szoba|Becstelen brigantyk|Vérző olaj',
      5: 'A jó, a rossz és a csúf|Volt egyszer egy Amerika|Raging Bull|Nagymenők|A szakasz|Apokalipszis most|A szarvasvadász|Száll a kakukk fészkére|Tizenkét dühös ember|Casablanca|Aranypolgár',
      6: 'Requiem egy álomért|A forrás|Bábel|Amores perros|Az élet szép|Cinema Paradiso|A mások élete|Saul fia|Testről és lélekről|Az apa|A feleség',
      7: 'Barry Lyndon|Tokiói történet|A hét szamuráj|Persona|Tükör|Sztalker|Fanny és Alexander|A szabadság fantomja|La Dolce Vita|8 és fél|Mephisto'
    }
  },
  {
    id: 'kr3_jat_karacsonyi_film',
    group: 'jatekos',
    topicTag: 'Film',
    prompt: 'Ismert karácsonyi vagy ünnepi film',
    hint: 'Pl. Reszkessetek, betörők!, Igazából szerelem',
    person: false,
    wikiHints: ['karácsonyi filmek', 'ünnepi filmek', 'téli filmek', 'családi film'],
    enWikiHints: ['Christmas films', 'holiday films', 'Christmas comedy'],
    tiers: {
      1: 'Reszkessetek, betörők!|Igazából szerelem|A Grincs|Karácsonyi ének|Télapu|Mi a manó|Holiday|Polar Expressz|Karácsonyi krónikák|Csoda a 34. utcában|Hull a pelyhes',
      2: 'Reszkessetek, betörők! 2.|Aludj csak, én álmodom|Kőkemény család|Karácsonyi vakáció|Négy karácsony|Rossz anyák karácsonya|Hivatali karácsony|Klaus|Arthur karácsonya|Karácsonyi lidércnyomás|Az élet csodaszép',
      3: 'Tapló télapó|Fekete karácsony|Télapó mentőakció|Múlt karácsony|A karácsonyi herceg|Jégvarázs|Narnia|Harry Potter és a bölcsek köve|Die Hard|Gremlins|Ollókezű Edward',
      4: 'A fiú, akit Karácsonynak hívnak|Jingle Jangle|Tüskés szívű|Karácsonyra hazatérek|Egy hercegnő karácsonyra|Már megint karácsony|A szomszéd nője mindig zöldebb|Télapó 2.|Télapó 3.|Péter és a farkas|Karácsonyi ének (Disney)',
      5: 'Fehér karácsony|Karácsonyi történet|Scrooge|Karácsonyi ének (Muppet)|A diótörő és a négy birodalom|A négy testvér|Túlélve a karácsonyt|Boldog karácsonyt|Joyeux Noel|A püspök felesége|Bolondos dallamok karácsonya',
      6: 'Karácsonyi meglepetés|A kék madár|Egy karácsonyi csoda|Karácsonyi levél|A télapó felesége|Karácsony Artúrral|Karácsonyi ajándék|A csodálatos télapó|Karácsony New Yorkban|Szenteste|Ünnepi csere',
      7: 'Bolti eladó a sarkon|Karácsony Connecticutban|Stalag 17|Tiszta szívvel|A királyi esküvő|Csengőszó|Késő karácsony|Édes November|Karácsonyi vacsora|Téli mese|Hóember'
    }
  },
  {
    id: 'kr3_jat_zenei_film_musical',
    group: 'jatekos',
    topicTag: 'Film',
    prompt: 'Zenés film vagy mozis musical',
    hint: 'Pl. Mamma Mia!, La La Land, Bohemian Rhapsody',
    person: false,
    wikiHints: ['musicalfilmek', 'zenés filmek', 'táncos filmek', 'rockopera'],
    enWikiHints: ['musical films', 'jukebox musical', 'music biopics'],
    tiers: {
      1: 'Mamma Mia!|La La Land|Bohemian Rhapsody|Grease|A legnagyobb showman|Dirty Dancing|Csillag születik|Chicago|A nyomorultak|Moulin Rouge!|Az Operaház Fantomja',
      2: 'A muzsika hangja|West Side Story|Ének az esőben|Mary Poppins|Blues Brothers|Footloose|Rocketman|Elvis|8 mérföld|A zongorista|Pitch Perfect',
      3: 'Hair|Jézus Krisztus Szupersztár|Rocky Horror Picture Show|Sweeney Todd|Hajlakk|Dreamgirls|Egyiptom hercege|Encanto|Coco|Vaiana|Jégvarázs',
      4: 'Tick, Tick... Boom!|In the Heights|Wicked|Wonka|A király és én|My Fair Lady|Cabaret|All That Jazz|Fame|Flashdance|Saturday Night Fever',
      5: 'A nyolcvanas évek rockere|School of Rock|Whiplash|Once|Sing Street|Begin Again|A szív húrjai|Ray|Straight Outta Compton|Respect|Judy',
      6: 'Régi idők focija|István, a király|A padlás|Valahol Európában|Macskák|Rent|Hedwig and the Angry Inch|Little Shop of Horrors|Tommy|Pink Floyd: A fal|Yellow Submarine',
      7: 'Cherbourgi esernyők|A rochefort-i kisasszonyok|A varázsfuvola|Karamazov fivérek musical|Dancer in the Dark|Across the Universe|Velvet Goldmine|Amadeus|A zene ereje|Táncolj velünk|Annette'
    }
  },
  {
    id: 'kr3_jat_dokumentumfilm',
    group: 'jatekos',
    topicTag: 'Film',
    prompt: 'Ismert dokumentumfilm vagy természetfilm-sorozat',
    hint: 'Pl. Bolygónk, a Föld, Free Solo, Social Dilemma',
    person: false,
    wikiHints: ['dokumentumfilmek', 'természetfilmek', 'netflix dokumentumfilm', 'oknyomozó film'],
    enWikiHints: ['documentary films', 'nature documentaries', 'docuseries'],
    tiers: {
      1: 'Bolygónk, a Föld|Free Solo|The Social Dilemma|My Octopus Teacher|Tiger King|The Last Dance|Drive to Survive|Kék bolygó|A mi bolygónk|A Föld éjszaka|Szenna',
      2: 'Kóla, puska, sültkrumpli|Fahrenheit 9/11|Super Size Me|Kellemetlen igazság|A cápa támadása|Blackfish|Fyre|Ikarosz|Tinder-csaló|Making a Murderer|Don\'t F**k with Cats',
      3: 'A hegy|A kötél|A delfin-öböl|Searching for Sugar Man|Amy|Diego Maradona|Beckham|Michael Jordan|Jiro Dreams of Sushi|Citizenfour|Inside Job',
      4: 'Koyaanisqatsi|Samsara|Baraka|A pingvinek vándorlása|Grizzly Man|Encounters at the End of the World|Cave of Forgotten Dreams|The Act of Killing|Bowling for Columbine|Sicko|Fog of War',
      5: 'A Föld hősei|David Attenborough: Egy élet a bolygónkon|Chasing Coral|Seaspiracy|Cowspiracy|Game Changers|What the Health|Minimalism|Fyre Fraud|Wild Wild Country|The Staircase',
      6: 'Hoops Dreams|Crumb|Thin Blue Line|Paris Is Burning|Grey Gardens|Salesman|Gimme Shelter|Woodstock|Stop Making Sense|Buena Vista Social Club|Pina',
      7: 'Az ember a kamerával|Nanook, az eszkimó|Éjszaka és köd|Chronique d\'un été|Harlan County, USA|Sherman\'s March|Gates of Heaven|Titicut Follies|Sans Soleil|Kojak|Mekong'
    }
  },
  {
    id: 'kr3_jat_krimi_sorozat',
    group: 'jatekos',
    topicTag: 'Sorozat',
    prompt: 'Krimi-, nyomozós vagy thriller tévésorozat',
    hint: 'Pl. Sherlock, True Detective, Dexter',
    person: false,
    wikiHints: ['krimisorozatok', 'nyomozós sorozatok', 'thriller sorozat', 'detektívsorozat'],
    enWikiHints: ['crime drama series', 'detective television series', 'police procedural'],
    tiers: {
      1: 'Sherlock|True Detective|Dexter|Columbo|CSI|NCIS|Gyilkos elmék|Dr. Csont|A mentalista|Mindhunter|Fargo',
      2: 'Luther|Broadchurch|Peaky Blinders|Narcos|Ozark|A híd|Gyilkos a házban|Castle|Monk|Poirot|Miss Marple',
      3: 'Helyszínelők|Esküdt ellenségek|A zöld íjász|A nagy pénzrablás|A viszony|Az útvesztő|24|Homeland|Jack Ryan|Reacher|A testőr',
      4: 'Mare of Easttown|The Killing|Top of the Lake|Happy Valley|Line of Duty|The Fall|Hannibal|Bates Motel|Mr. Robot|Severance|Barry',
      5: 'Drót|Maffiózók|A pajzs|Justified|Bosch|Goliath|The Night Of|Sharp Objects|Defending Jacob|Black Bird|Presumed Innocent',
      6: 'Tetthely|Derrick|Kobra 11|Rex felügyelő|A hegyi doktor|Waking the Dead|Silent Witness|Vera|Shetland|Endeavour|Morse felügyelő',
      7: 'Twin Peaks|A sötétség határán|Prime Suspect|Cracker|The Singing Detective|Homicide: Life on the Street|Hill Street Blues|NYPD Blue|Kojak|Petrocelli|Magnum'
    }
  },
  {
    id: 'kr3_jat_fantasy_scifi_sorozat',
    group: 'jatekos',
    topicTag: 'Sorozat',
    prompt: 'Sci-fi vagy fantasy tévésorozat',
    hint: 'Pl. Trónok harca, Stranger Things, Black Mirror',
    person: false,
    wikiHints: ['sci-fi sorozatok', 'fantasy sorozatok', 'tévésorozat', 'streaming sorozat'],
    enWikiHints: ['science fiction television series', 'fantasy television series'],
    tiers: {
      1: 'Trónok harca|Stranger Things|Black Mirror|The Witcher|The Mandalorian|Star Trek|Doctor Who|X-akták|Lost|Sárkányok háza|The Last of Us',
      2: 'Westworld|Dark|The Boys|Loki|WandaVision|Andor|Ahsoka|Boba Fett könyve|A Gyűrűk Ura: A hatalom gyűrűi|Az Idő Kereke|Shadow and Bone',
      3: 'Csillagkapu|Battlestar Galactica|The Expanse|Firefly|Supernatural|Buffy, a vámpírok réme|Vámpírnaplók|Merlin|Once Upon a Time|His Dark Materials|Sandman',
      4: 'Alapítvány|Siló|Severance|For All Mankind|Fallout|3 Body Problem|Arcane|Invincible|Sweet Tooth|Lucifer|Good Omens',
      5: 'Fringe|Person of Interest|Altered Carbon|Travelers|12 Monkeys|Orphan Black|Sense8|Heroes|Smallville|Flash|Arrow',
      6: 'Babylon 5|Farscape|Red Dwarf|Quantum Leap|Sliders|Stargate Atlantis|Eureka|Warehouse 13|Haven|Grimm|Being Human',
      7: 'Alkonyzóna|The Outer Limits|Végtelen határok|A hetedik utazás|Space: 1999|Blake\'s 7|Lexx|Andromeda|Terra Nova|Falling Skies|Raised by Wolves'
    }
  },
  {
    id: 'kr3_jat_drama_sorozat',
    group: 'jatekos',
    topicTag: 'Sorozat',
    prompt: 'Ismert drámasorozat',
    hint: 'Pl. Totál szívás, A korona, Eufória',
    person: false,
    wikiHints: ['drámasorozatok', 'prémium sorozat', 'hbo sorozat', 'netflix dráma'],
    enWikiHints: ['television drama series', 'prestige television', 'HBO dramas'],
    tiers: {
      1: 'Totál szívás|A korona|Eufória|Succession|Better Call Saul|Maffiózók|Drót|Mad Men|Downton Abbey|A szolgálólány meséje|A vezércsel',
      2: 'Yellowstone|A fehér lótusz|A mackó|Rólunk szól|Grey\'s Anatomy|Vészhelyzet|Doktor House|Az elnök emberei|Kártyavár|A jó hely|Szex és New York',
      3: 'Született feleségek|Szívek szállodája|Gossip Girl|A narancsvidék|Tuti gimi|Beverly Hills 90210|Dallas|Dinasztia|Különös kegyetlenséggel|A nagy pénzrablás|A nyert ügy',
      4: 'Normal People|Fleabag|Ted Lasso|Shogun|A királyi udvar|Bridgerton|Outlander|Vikings|The Last Kingdom|A nagy|Csernobil',
      5: 'Boardwalk Empire|Six Feet Under|Deadwood|Carnivale|Rome|Tudors|Borgias|Medici|Babylon Berlin|Gomorrah|Suburra',
      6: 'The Americans|Halt and Catch Fire|Rectify|The Leftovers|Watchmen|Pachinko|Beef|Atlanta|Reservation Dogs|The Marvelous Mrs. Maisel|Transparent',
      7: 'I, Claudius|Brideshead Revisited|The Singing Detective|My So-Called Life|Freaks and Geeks|Friday Night Lights|Parenthood|Brothers & Sisters|Party of Five|Dawson és a haverok|Felicity'
    }
  },
  {
    id: 'kr3_jat_animacios_sorozat',
    group: 'jatekos',
    topicTag: 'Sorozat',
    prompt: 'Külföldi rajzfilm- vagy animációs sorozat',
    hint: 'Pl. A Simpson család, Rick és Morty, SpongyaBob',
    person: false,
    wikiHints: ['rajzfilmsorozatok', 'animációs sorozat', 'anime sorozat', 'felnőtt animáció'],
    enWikiHints: ['animated television series', 'adult animation', 'anime series'],
    tiers: {
      1: 'A Simpson család|Rick és Morty|SpongyaBob|Family Guy|South Park|Futurama|Scooby-Doo|Tom és Jerry|Frédi és Béni|Pokémon|Dragon Ball',
      2: 'Avatar: Az utolsó léghajlító|Adventure Time|Gravity Falls|BoJack Horseman|Archer|Bob\'s Burgers|Phineas és Ferb|Pindúr pandúrok|Dexter laboratóriuma|Bátor, a gyáva kutya|A rózsaszín párduc',
      3: 'Naruto|One Piece|Attack on Titan|Death Note|Fullmetal Alchemist|Demon Slayer|Jujutsu Kaisen|My Hero Academia|Arcane|Invincible|Castlevania',
      4: 'Tini Nindzsa Teknőcök|Hupikék törpikék|Gumball csodálatos világa|Steven Universe|Regular Show|Az osztálytársam egy majom|Ed, Edd és Eddy|Johnny Bravo|Samurai Jack|Kim Possible|Totál Dráma',
      5: 'Big Mouth|Disenchantment|Inside Job|Solar Opposites|F is for Family|Smiling Friends|Primal|Love, Death & Robots|Cyberpunk: Edgerunners|Bluey|Peppa malac',
      6: 'Mancs őrjárat|Dóra, a felfedező|Szezám utca|Muppets|Garfield és barátai|Kacsamesék|Chip és Dale|Balu kapitány|Gumimacik|Darkwing Duck|Gargoyles',
      7: 'Cowboy Bebop|Neon Genesis Evangelion|Ghost in the Shell|Trigun|Samurai Champloo|Hunter x Hunter|Steins;Gate|Mob Psycho 100|Over the Garden Wall|Infinity Train|The Venture Bros.'
    }
  },
  {
    id: 'kr3_jat_filmkarakter_gonosz',
    group: 'jatekos',
    topicTag: 'Film',
    prompt: 'Ismert filmbeli vagy sorozatbeli gonosztevő',
    hint: 'Pl. Darth Vader, Joker, Voldemort',
    person: false,
    wikiHints: ['gonosztevők', 'antagonisták', 'filmes főgonosz', 'negatív hős'],
    enWikiHints: ['film villains', 'fictional villains', 'antagonists'],
    tiers: {
      1: 'Darth Vader|Joker|Voldemort|Thanos|Szauron|Hannibal Lecter|Freddy Krueger|Michael Myers|Jason Voorhees|Pennywise|Palpatine',
      2: 'Loki|Magneto|Zöld Manó|Bane|Kétarc|Pingvin|Szörnyella de Frász|Demóna|Zordon|Jafar|Ursula',
      3: 'Terminátor|T-1000|Hans Gruber|Anton Chigurh|Norman Bates|Jack Torrance|Chucky|Ghostface|Jigsaw|Pinhead|Leatherface',
      4: 'Saruman|Gollam|Smaug|Bellatrix Lestrange|Piton|Draco Malfoy|Kylo Ren|Darth Maul|Boba Fett|General Grievous|Dooku gróf',
      5: 'Homelander|Gustavo Fring|Negan|Ramsay Bolton|Joffrey Baratheon|Cersei Lannister|Éjkirály|Demogorgon|Vecna|A Doomsday|Lex Luthor',
      6: 'Davy Jones|Hector Barbossa|Mr. Smith|Ultron|Hela|Killmonger|Zemo|Doktor Octopus|Venom|Mysterio|Homokember',
      7: 'Keyser Söze|Frank Booth|Alex DeLarge|Noah Cross|Amon Göth|Hans Landa|Calvin Candie|Nurse Ratched|Annie Wilkes|Biff Tannen|Skeletor'
    }
  },
  {
    id: 'kr3_jat_film_helyszin',
    group: 'jatekos',
    topicTag: 'Film',
    prompt: 'Kitalált helyszín, világ vagy bolygó filmekből, könyvekből',
    hint: 'Pl. Roxfort, Mordor, Gotham City, Tatooine',
    person: false,
    wikiHints: ['kitalált helyszínek', 'kitalált bolygók', 'fantasy világ', 'sci-fi világ'],
    enWikiHints: ['fictional locations', 'fictional planets', 'fantasy worlds'],
    tiers: {
      1: 'Roxfort|Mordor|Gotham City|Tatooine|Megye|Középfölde|Narnia|Metropolis|Pandora|Wakanda|Asgard',
      2: 'Halálcsillag|Coruscant|Hoth|Endor|Naboo|Dagobah|Kripton|Atlantisz|Sohaország|Csodaország|Óz',
      3: 'Királyvár|Deres|A Fal|Braavos|Völgyzugoly|Gondor|Rohan|Isengard|Mória|Végzet Hegye|Minas Tirith',
      4: 'Abszol út|Roxmorts|Azkaban|Privet Drive|Minisztérium|Sziget|Arrakis|Káladan|Tarsos|Tűzföld|Eldorádó',
      5: 'Mos Eisley|Kamino|Geonosis|Mustafar|Jakku|Bespin|Alderaan|Yavin|Yavin 4|Batuu|Mandalore',
      6: 'Aranyváros|Emerald City|Bikini Fenék|Springfield|Quahog|South Park|Buffyváros|Sunnydale|Mystic Falls|Beacon Hills|Hawkins',
      7: 'Ankh-Morpork|Korongvilág|Tír na nÓg|Avalon|Lilliput|Brobdingnag|Utopia|Shangri-La|Xanadu|R\'lyeh|Carcosa'
    }
  },
  {
    id: 'kr3_jat_disney_karakter',
    group: 'jatekos',
    topicTag: 'Film',
    prompt: 'Disney- vagy Pixar-film szereplője',
    hint: 'Pl. Szimba, Woody, Elsa, Buzz Lightyear',
    person: false,
    wikiHints: ['disney szereplők', 'pixar karakterek', 'mesehősök', 'disney hercegnők'],
    enWikiHints: ['Disney characters', 'Pixar characters', 'Disney princesses'],
    tiers: {
      1: 'Szimba|Woody|Elsa|Buzz Lightyear|Mickey egér|Donald kacsa|Minnie egér|Goofy|Plútó|Hamupipőke|Hófehérke',
      2: 'Anna|Olaf|Ariel|Belle|Jázmin|Mulan|Pocahontas|Aranyhaj|Merida|Vaiana|Tiana',
      3: 'Aladdin|Dzsini|Szörnyeteg|Pán Péter|Csingiling|Pinokkió|Dumbo|Bambi|Maugli|Balu|Pumbaa',
      4: 'Timon|Zordon|Mufasa|Nala|Némó|Dory|Marlin|Villám McQueen|Matuka|Sully|Mike Wazowski',
      5: 'Mr. Irdatlan|Nyúlányka|Illana|Frédi|Remy|WALL-E|EVE|Carl Fredricksen|Russell|Joy|Szomorúság',
      6: 'Stich|Lilo|Baymax|Hiro|Miguel|Hector|Mirabel|Bruno|Judy Hopps|Nick Wilde|Ralph',
      7: 'Hercules|Hádész|Megara|Quasimodo|Esmeralda|Tarzan|Jane|Kuzco|Yzma|Kronk|Pacha'
    }
  },
  {
    id: 'kr3_jat_marvel_karakter',
    group: 'jatekos',
    topicTag: 'Képregény',
    prompt: 'Marvel-univerzum szereplője vagy szuperhőse',
    hint: 'Pl. Vasember, Pókember, Thor, Fekete Özvegy',
    person: false,
    wikiHints: ['marvel szuperhősök', 'bosszúállók', 'x-men', 'marvel univerzum'],
    enWikiHints: ['Marvel Comics superheroes', 'Avengers', 'X-Men'],
    tiers: {
      1: 'Vasember|Pókember|Thor|Fekete Özvegy|Amerika Kapitány|Hulk|Sólyomszem|Fekete Párduc|Doctor Strange|Deadpool|Rozsomák',
      2: 'Loki|Thanos|Skarlát Boszorkány|Vízió|Hangya|Darázs|Marvel Kapitány|Őrlord|Groot|Mordály|Gamora',
      3: 'Drax|Nebula|Mantis|Tél Katonája|Sólyom|Hadigép|Nick Fury|Venom|Fenegyerek|Megtorló|Szellemlovas',
      4: 'Küklopsz|Jean Grey|Vihar|Magneto|X professzor|Bestia|Vadóc|Gambit|Árnyék|Jégember|Kolosszus',
      5: 'Mr. Fantastic|Láthatatlan Nő|Fáklya|Lény|Ezüst Utazó|Galactus|Doctor Doom|Zöld Manó|Doktor Octopus|Mysterio|Homokember',
      6: 'Shang-Chi|Holdlovag|Ms. Marvel|She-Hulk|Blade|Miles Morales|Ghost-Spider|Gwen Stacy|Mary Jane|Aunt May|Wong',
      7: 'Adam Warlock|Nova|Sentry|Hyperion|Namor|Fekete Villám|Medúza|Karnak|Taskmaster|Mephisto|Kang'
    }
  },
  {
    id: 'kr3_jat_dc_karakter',
    group: 'jatekos',
    topicTag: 'Képregény',
    prompt: 'DC-univerzum szereplője vagy gonosztevője',
    hint: 'Pl. Batman, Superman, Wonder Woman, Harley Quinn',
    person: false,
    wikiHints: ['dc szuperhősök', 'igazság ligája', 'gotham', 'dc univerzum'],
    enWikiHints: ['DC Comics superheroes', 'Justice League', 'Batman villains'],
    tiers: {
      1: 'Batman|Superman|Wonder Woman|Harley Quinn|Joker|Aquaman|Flash|Zöld Lámpás|Robin|Catwoman|Cyborg',
      2: 'Lex Luthor|Bane|Kétarc|Pingvin|Rébusz|Méregcsók|Madárijesztő|Mr. Fagy|Nightwing|Batgirl|Supergirl',
      3: 'Shazam|Black Adam|Zöld Íjász|Fekete Kanári|Martian Manhunter|Sólyomember|Sólyomnő|Zatanna|Constantine|Swamp Thing|Rorschach',
      4: 'Dr. Manhattan|Darkseid|Doomsday|Brainiac|Zod tábornok|Sinestro|Deathstroke|Ra\'s al Ghul|Talia al Ghul|Alfred|Gordon felügyelő',
      5: 'Peacemaker|Bloodsport|Killer Croc|Agyagpofa|Zszasz|Hush|Vörös Sisak|Damian Wayne|Tim Drake|Stephanie Brown|Oracle',
      6: 'Blue Beetle|Booster Gold|Atom|Firestorm|Vixen|Hawkgirl|Plastic Man|Metamorpho|Mister Miracle|Big Barda|Starfire',
      7: 'Raven|Beast Boy|Cyborg Superman|Reverse-Flash|Bizarro|Mxyzptlk|Lobo|Etrigan|Spectre|Phantom Stranger|Morpheus'
    }
  },
  {
    id: 'kr3_jat_star_wars_karakter',
    group: 'jatekos',
    topicTag: 'Sci-fi',
    prompt: 'Star Wars-univerzum szereplője, fajtája vagy helyszíne',
    hint: 'Pl. Luke Skywalker, Yoda, Chewbacca, Halálcsillag',
    person: false,
    wikiHints: ['star wars', 'jedi', 'sith', 'csillagok háborúja'],
    enWikiHints: ['Star Wars characters', 'Star Wars planets', 'Star Wars species'],
    tiers: {
      1: 'Luke Skywalker|Yoda|Chewbacca|Halálcsillag|Darth Vader|Han Solo|Leia hercegnő|Obi-Wan Kenobi|R2-D2|C-3PO|Millennium Falcon',
      2: 'Palpatine|Anakin Skywalker|Padmé Amidala|Qui-Gon Jinn|Darth Maul|Mace Windu|Boba Fett|Jango Fett|Jabba|Lando Calrissian|Kylo Ren',
      3: 'Rey|Finn|Poe Dameron|BB-8|Ahsoka Tano|Grogu|Mandalóri|Tatooine|Coruscant|Hoth|Endor',
      4: 'Naboo|Dagobah|Mustafar|Kamino|Geonosis|Alderaan|Bespin|Jakku|Vuki|Ewok|Jawa',
      5: 'Twi\'lek|Togruta|Rodiai|Hutt|Rohamosztagos|Klónkatona|X-szárnyú|TIE-vadász|Csillagromboló|Fénykard|Dooku gróf',
      6: 'General Grievous|Cassian Andor|Jyn Erso|K-2SO|Bo-Katan|Moff Gideon|Thrawn főadmirális|Ezra Bridger|Kanan Jarrus|Sabine Wren|Hera Syndulla',
      7: 'Revan|Bane|Plagueis|Cad Bane|Asajj Ventress|Hondo Ohnaka|Bossk|IG-88|Wedge Antilles|Mon Mothma|Tarkin nagymoff'
    }
  },
  {
    id: 'kr3_jat_harry_potter_elem',
    group: 'jatekos',
    topicTag: 'Fantasy',
    prompt: 'Harry Potter-világ szereplője, varázslata vagy tárgya',
    hint: 'Pl. Dumbledore, kviddics, patrónus, Teszlek Süveg',
    person: false,
    wikiHints: ['harry potter', 'roxfort', 'varázslatok', 'bűbájok'],
    enWikiHints: ['Harry Potter characters', 'Harry Potter spells', 'Hogwarts'],
    tiers: {
      1: 'Dumbledore|kviddics|patrónus|Teszlek Süveg|Harry Potter|Hermione Granger|Ron Weasley|Voldemort|Roxfort|varázspálca|aranycikesz',
      2: 'Hagrid|Perselus Piton|Draco Malfoy|Sirius Black|Remus Lupin|Dobby|Hedvig|Bellatrix Lestrange|McGalagony|Neville Longbottom|Luna Lovegood',
      3: 'Ginny Weasley|Fred és George|Arthur Weasley|Molly Weasley|Lucius Malfoy|Umbridge|Mordon|Moody|Cedric Diggory|Cho Chang|Viktor Krum',
      4: 'Fleur Delacour|Krum|Abszol út|Roxmorts|Azkaban|Griffendél|Mardekár|Hollóhát|Hugrabug|Tűzvillám|Nimbusz 2000',
      5: 'Láthatatlanná tevő köpeny|Feltámadás köve|Bodzapálca|Tekergők Térképe|Merengő|Időnyerő|Bölcsek köve|Horcrux|Dementor|Mágiaügyi Minisztérium|Hopp-por',
      6: 'Lumos|Nox|Expelliarmus|Avada Kedavra|Crucio|Imperio|Wingardium Leviosa|Expecto Patronum|Alohomora|Accio|Stupefy',
      7: 'Vajsör|Csokibéka|Mindenízű drazsé|Félix Felicis|Százfűlé főzet|Amortentia|Bezoár|Hippogriff|Csikócsőr|Basiliszkusz|Fawkes'
    }
  },
  {
    id: 'kr3_jat_gyuruk_ura_elem',
    group: 'jatekos',
    topicTag: 'Fantasy',
    prompt: 'A Gyűrűk Ura szereplője, faja vagy helyszíne',
    hint: 'Pl. Gandalf, Frodo, Megye, Aragorn',
    person: false,
    wikiHints: ['gyűrűk ura', 'középfölde', 'tolkien', 'fantasy fajok'],
    enWikiHints: ['Lord of the Rings characters', 'Middle-earth', 'Tolkien races'],
    tiers: {
      1: 'Gandalf|Frodo|Megye|Aragorn|Legolas|Gimli|Szauron|Gollam|Samu|Mordor|Egy Gyűrű',
      2: 'Pippin|Trufa|Boromir|Faramir|Saruman|Elrond|Arwen|Galadriel|Éowyn|Éomer|Théoden',
      3: 'Bilbó|Smaug|Thorin|Völgyzugoly|Gondor|Rohan|Minas Tirith|Isengard|Mória|Végzet Hegye|Középfölde',
      4: 'hobbit|tünde|törp|ember|ork|uruk-hai|nazgul|ent|troll|balrog|sasok',
      5: 'Szilszakáll|Kígyónyelvű|Denethor|Celeborn|Haldir|Radagast|Szauron szája|Boszorkánykirály|Beregond|Kígyónyelvű Gríma|Bardi',
      6: 'Helm-szurdok|Osgiliath|Bree|Pajzsos fogadó|Lothlórien|Fangorn-erdő|Holt-mocsár|Cirith Ungol|Barad-dûr|Orthanc|Bakacsin-erdő',
      7: 'Glamdring|Fullánk|Andúril|Narsil|Mithril|Palantír|Lembas|Tolkien|Szilmarilok|Tom Bombadil|Beren és Lúthien'
    }
  },
  {
    id: 'kr3_jat_kepregeny_cime',
    group: 'jatekos',
    topicTag: 'Képregény',
    prompt: 'Ismert képregény, képregénysorozat vagy mangacím',
    hint: 'Pl. One Piece, Naruto, Garfield, Asterix',
    person: false,
    wikiHints: ['képregények', 'manga', 'európai képregény', 'képregénysorozat'],
    enWikiHints: ['comic book series', 'manga series', 'graphic novels'],
    tiers: {
      1: 'One Piece|Naruto|Garfield|Asterix|Batman|Pókember|Superman|Dragon Ball|Tintin|Snoopy|Kázmér és Huba',
      2: 'Attack on Titan|Death Note|Bleach|Demon Slayer|Jujutsu Kaisen|My Hero Academia|Sailor Moon|Pokémon|Talpraesett Tom|Hupikék törpikék|Lucky Luke',
      3: 'Watchmen|V mint Vérbosszú|Sandman|Sin City|Walking Dead|Hellboy|Spawn|Invincible|The Boys|X-Men|Bosszúállók',
      4: 'Fullmetal Alchemist|Hunter x Hunter|Berserk|Tokyo Ghoul|Chainsaw Man|Spy x Family|JoJo\'s Bizarre Adventure|Akira|Ghost in the Shell|Cowboy Bebop|Vagabond',
      5: 'Maus|Persepolis|Scott Pilgrim|Saga|Y: The Last Man|Preacher|Transmetropolitan|Fables|Locke & Key|Black Hammer|Paper Girls',
      6: 'Pif|Mozaik|Kockás|Képes Újság|Ludas Matyi|Rejtő képregények|Corto Maltese|Valérian|Blake és Mortimer|Marsupilami|Spirou',
      7: 'Lone Wolf and Cub|Monster|20th Century Boys|Nausicaä|Dorohedoro|Vinland Saga|Kingdom|Slam Dunk|Haikyuu|Gintama|Oyasumi Punpun'
    }
  },
  {
    id: 'kr3_jat_film_idezet_szlogen',
    group: 'jatekos',
    topicTag: 'Film',
    prompt: 'Híres filmes tárgy, jármű vagy fegyver',
    hint: 'Pl. Fénykard, Batmobil, DeLorean, Egy Gyűrű',
    person: false,
    wikiHints: ['filmes kellékek', 'ikonikus tárgyak', 'filmes járművek', 'varázstárgyak'],
    enWikiHints: ['movie props', 'fictional vehicles', 'iconic film weapons'],
    tiers: {
      1: 'Fénykard|Batmobil|DeLorean|Egy Gyűrű|Halálcsillag|Millennium Falcon|Varázspálca|Thor pörölye|Amerika Kapitány pajzsa|Aranycikesz|Teszlek Süveg',
      2: 'Láthatatlanná tevő köpeny|Ecto-1|Aston Martin DB5|KITT|Enterprise|TARDIS|Wilson labda|A Szív Óceánja|Aranyfrigyláda|Bölcsek köve|Excalibur',
      3: 'Vasember páncél|Pókember hálóvető|Vasököl|Vörös pirula|Kék pirula|Végtelen Kesztyű|Fluxuskondenzátor|Hódeszka|Nindzsa kard|Fullánk|Andúril',
      4: 'Glamdring|Mithril páncél|Palantír|Időnyerő|Tekergők Térképe|Tűzvillám|Nimbusz 2000|Mágikus lámpa|Repülő szőnyeg|Üvegcipellő|Mérgezett alma',
      5: 'Protoncsomag|Csillagromboló|X-szárnyú|TIE-vadász|Fekete Gyöngy|Bolygó Hollandi|Zöld Lámpás gyűrű|Igazság lasszója|Batarang|Madárka|Kryptonit',
      6: 'Revolver|Phaser|Tricorder|Neutralizáló|Pálca|Kockacukor|A gyűrűk|A sárkánytojás|Sárkányüveg|Valyriai acél|Vastrón',
      7: 'Rózsabimbó|Máltai sólyom|Liliom|Zsebkés|Bőrönd|Ponyvaregény táska|A Kockázat|Arany Pisztoly|Sárga tengeralattjáró|Chitty Chitty Bang Bang|Christine'
    }
  },
  {
    id: 'kr3_jat_mozi_kellek',
    group: 'jatekos',
    topicTag: 'Film',
    prompt: 'Dolog, amit a moziban látsz, veszel vagy csinálsz',
    hint: 'Pl. Popcorn, 3D-szemüveg, jegy, előzetes',
    person: false,
    wikiHints: ['mozi', 'filmszínház', 'mozizás', 'mozi büfé'],
    enWikiHints: ['movie theater', 'cinema snacks', 'cinema experience'],
    tiers: {
      1: 'Popcorn|3D-szemüveg|jegy|előzetes|vászon|kóla|nachos|szék|sötétség|reklám|vetítő',
      2: 'jegypénztár|büfé|üditő|szívószál|kartámasz|pohártartó|stáblista|felirat|szinkron|csend|taps',
      3: 'jegykezelő|sorszám|sor|sorozat|ülés|VIP páholy|babzsák|gumicukor|csoki|chips|sajtkrém',
      4: 'salsa szósz|hot-dog|perec|szénsavas víz|jégkása|kupak|szalvéta|szemétkosár|kijárat|vész kijárat|lámpa',
      5: 'hangszóró|Dolby Atmos|IMAX|4DX|projektor|fénycsóva|hangrendszer|plakát|standee|kartonfigura|katalógus',
      6: 'diákjegy|felnőttjegy|nyugdíjasjegy|kupon|bérlet|online foglalás|QR-kód|nyugta|blokk|törzsvásárlói kártya|borravaló',
      7: 'premier|előpremier|maraton|éjszakai vetítés|művészmozi|kertmozi|autósmozi|kritika|értékelés|spoiler|poszt-kredit jelenet'
    }
  },
  {
    id: 'kr3_jat_rpg_jatek',
    group: 'jatekos',
    topicTag: 'Gaming',
    prompt: 'Szerepjáték (RPG) vagy nyílt világú videójáték',
    hint: 'Pl. The Witcher 3, Skyrim, Baldur\'s Gate 3',
    person: false,
    wikiHints: ['szerepjáték videójáték', 'rpg játékok', 'nyílt világú játék', 'action rpg'],
    enWikiHints: ['role-playing video games', 'open-world video games', 'action RPG'],
    tiers: {
      1: 'The Witcher 3|Skyrim|Baldur\'s Gate 3|Elden Ring|Cyberpunk 2077|Fallout 4|Mass Effect|World of Warcraft|Diablo|Dark Souls|Zelda: Breath of the Wild',
      2: 'Final Fantasy|Dragon Age|Oblivion|Morrowind|Fallout: New Vegas|Fallout 3|Starfield|Red Dead Redemption 2|Ghost of Tsushima|Horizon Zero Dawn|God of War',
      3: 'Persona 5|Bloodborne|Sekiro|Demon\'s Souls|Assassin\'s Creed Odyssey|Assassin\'s Creed Valhalla|Kingdom Come: Deliverance|Divinity: Original Sin 2|Gothic|Neverwinter Nights|Star Wars: KOTOR',
      4: 'Dragon\'s Dogma|Monster Hunter World|Borderlands 2|Destiny 2|Genshin Impact|Honkai: Star Rail|Final Fantasy XIV|Guild Wars 2|Elder Scrolls Online|Path of Exile|Torchlight',
      5: 'Pillars of Eternity|Tyranny|Disco Elysium|Planescape: Torment|Icewind Dale|Chrono Trigger|Undertale|Nier: Automata|Kingdom Hearts|Octopath Traveler|Xenoblade Chronicles',
      6: 'Risen|Two Worlds|Fable|Jade Empire|Vampire: The Masquerade|Deus Ex|System Shock|S.T.A.L.K.E.R.|Metro Exodus|Dying Light|Outer Worlds',
      7: 'Ultima|Wizardry|Might and Magic|Baldur\'s Gate|Arcanum|Dungeon Siege|Sacred|Titan Quest|Grim Dawn|Kenshi|Mount & Blade'
    }
  },
  {
    id: 'kr3_jat_strategiai_jatek',
    group: 'jatekos',
    topicTag: 'Gaming',
    prompt: 'Stratégiai, szimulátor vagy városépítő videójáték',
    hint: 'Pl. Civilization, The Sims, Age of Empires',
    person: false,
    wikiHints: ['stratégiai játékok', 'városépítő játék', 'szimulátor játék', 'rts játék'],
    enWikiHints: ['strategy video games', 'city-building games', 'simulation video games'],
    tiers: {
      1: 'Civilization|The Sims|Age of Empires|StarCraft|Warcraft III|SimCity|Cities: Skylines|Heroes of Might and Magic|Total War|Command & Conquer|RollerCoaster Tycoon',
      2: 'Europa Universalis|Crusader Kings|Hearts of Iron|Stellaris|Red Alert|Anno|Frostpunk|RimWorld|Factorio|Satisfactory|Planet Zoo',
      3: 'Planet Coaster|Two Point Hospital|Zoo Tycoon|Theme Hospital|Dungeon Keeper|Black & White|Spore|Tropico|Banished|Manor Lords|Stronghold',
      4: 'XCOM|Company of Heroes|Dawn of War|Supreme Commander|Homeworld|Sins of a Solar Empire|Master of Orion|Endless Legend|Humankind|Old World|Northgard',
      5: 'Microsoft Flight Simulator|Euro Truck Simulator|Farming Simulator|Kerbal Space Program|Subnautica|Oxygen Not Included|Dwarf Fortress|Football Manager|Plague Inc.|Bad North|Into the Breach',
      6: 'Age of Mythology|Empire Earth|Rise of Nations|Cossacks|Wargame|Steel Division|Men of War|Blitzkrieg|Sudden Strike|Pharaoh|Caesar III',
      7: 'Zeus|Emperor|KnightShift|Populous|Syndicate|Theme Park|Railroad Tycoon|Transport Tycoon|OpenTTD|Master of Magic|Alpha Centauri'
    }
  },
  {
    id: 'kr3_jat_sport_verseny_jatek',
    group: 'jatekos',
    topicTag: 'Gaming',
    prompt: 'Sport- vagy autóversenyzős videójáték',
    hint: 'Pl. FIFA / EA FC, Gran Turismo, Mario Kart',
    person: false,
    wikiHints: ['sportjátékok', 'autóverseny játék', 'szimulátor verseny', 'focis játék'],
    enWikiHints: ['sports video games', 'racing video games', 'sim racing'],
    tiers: {
      1: 'FIFA|EA FC|Gran Turismo|Mario Kart|Need for Speed|Forza Horizon|F1|NBA 2K|PES|Rocket League|Tony Hawk\'s Pro Skater',
      2: 'Forza Motorsport|Assetto Corsa|Dirt Rally|Colin McRae Rally|Burnout|TrackMania|Madden NFL|NHL|WWE 2K|UFC|Mortal Kombat',
      3: 'iRacing|rFactor|Project CARS|Automobilista|WRC|F1 Manager|Football Manager|eFootball|TopSpin|Virtua Tennis|SSX',
      4: 'Steep|Riders Republic|Descenders|Trials|Skate|BMX|Wii Sports|Nintendo Switch Sports|Ring Fit Adventure|Punch-Out|Tekken',
      5: 'Street Fighter|Midnight Club|Driver|Test Drive Unlimited|FlatOut|Wreckfest|BeamNG.drive|Grid|V-Rally|Micro Machines|Crash Team Racing',
      6: 'Blur|Split/Second|MotorStorm|Driveclub|The Crew|Juiced|Sega Rally|OutRun|Daytona USA|Cruis\'n|F-Zero',
      7: 'Wave Race|Excitebike|1080° Snowboarding|Cool Boarders|Sensible Soccer|Kick Off|Championship Manager|International Superstar Soccer|Virtua Striker|Ridge Racer|Initial D'
    }
  },
  {
    id: 'kr3_jat_indie_jatek',
    group: 'jatekos',
    topicTag: 'Gaming',
    prompt: 'Ismert indie vagy platformer videójáték',
    hint: 'Pl. Hollow Knight, Celeste, Stardew Valley',
    person: false,
    wikiHints: ['indie játékok', 'platformer játékok', 'független videójáték', 'roguelike'],
    enWikiHints: ['indie video games', 'platform games', 'roguelike games'],
    tiers: {
      1: 'Hollow Knight|Celeste|Stardew Valley|Undertale|Cuphead|Hades|Terraria|Among Us|Subnautica|Minecraft|Shovel Knight',
      2: 'Dead Cells|Slay the Spire|Ori and the Blind Forest|Limbo|Inside|Little Nightmares|Cuphead DLC|Don\'t Starve|Vampire Survivors|Balatro|Dave the Diver',
      3: 'Braid|Super Meat Boy|Fez|Spelunky|The Binding of Isaac|Enter the Gungeon|Risk of Rain|FTL|Papers, Please|Return of the Obra Dinn|Outer Wilds',
      4: 'Hotline Miami|Katana Zero|My Friend Pedro|Stray|Untitled Goose Game|Fall Guys|A Short Hike|Gris|Journey|Firewatch|What Remains of Edith Finch',
      5: 'Tunic|Death\'s Door|Cult of the Lamb|Dredge|Inscription|Disco Elysium|Night in the Woods|Oxenfree|Spiritfarer|Slime Rancher|Forager',
      6: 'Cave Story|Bastion|Transistor|Pyre|Hyper Light Drifter|Axiom Verge|Blasphemous|Rain World|Noita|Teardown|Factorio',
      7: 'World of Goo|Machinarium|Samorost|VVVVVV|Thomas Was Alone|Antichamber|The Witness|The Stanley Parable|Gone Home|Her Story|Kenshi'
    }
  },
  {
    id: 'kr3_jat_minecraft_elem',
    group: 'jatekos',
    topicTag: 'Gaming',
    prompt: 'Minecraft-elem, tárgy, mob vagy biom',
    hint: 'Pl. Creeper, gyémántcsákány, Nether, Enderman',
    person: false,
    wikiHints: ['minecraft', 'minecraft mobok', 'minecraft biomok', 'minecraft tárgyak'],
    enWikiHints: ['Minecraft mobs', 'Minecraft biomes', 'Minecraft items'],
    tiers: {
      1: 'Creeper|gyémántcsákány|Nether|Enderman|Steve|Alex|zombi|csontváz|Ender sárkány|gyémánt|szén',
      2: 'vas|arany|smaragd|vöröskő|obszidián|fa|kő|föld|homok|üveg|TNT',
      3: 'pók|malac|tehén|bárány|csirke|farkas|macska|ló|falusi|vasgólem|boszorkány',
      4: 'ghast|blaze|piglin|witherskeleton|wither|warden|shulker|phantom|drowned|slime|magmakocka',
      5: 'End|Overworld|sivatag|dzsungel|tajga|mocsár|óceán|síkság|erdő|hegyek|savanna',
      6: 'netherite|lapis lazuli|kvarc|réz|ametiszt|kovakő|szalma|búza|répa|burgonya|dinnye',
      7: 'elytra|totem of undying|trident|beacon|conduit|shulker doboz|ender gyöngy|enchanting asztal|üllő|kohó|barkácsasztal'
    }
  },
  {
    id: 'kr3_jat_gta_jatek_elem',
    group: 'jatekos',
    topicTag: 'Gaming',
    prompt: 'Akció-kaland videójáték-sorozat vagy szereplője',
    hint: 'Pl. Grand Theft Auto, Assassin\'s Creed, Tomb Raider',
    person: false,
    wikiHints: ['akció-kaland játék', 'gta sorozat', 'assassin\'s creed', 'tomb raider'],
    enWikiHints: ['action-adventure games', 'Grand Theft Auto', 'video game protagonists'],
    tiers: {
      1: 'Grand Theft Auto|Assassin\'s Creed|Tomb Raider|Lara Croft|CJ|Trevor|Michael|Franklin|Ezio Auditore|Uncharted|Nathan Drake',
      2: 'Red Dead Redemption|Arthur Morgan|John Marston|The Last of Us|Joel|Ellie|God of War|Kratos|Batman: Arkham|Spider-Man|Watch Dogs',
      3: 'Far Cry|Vaas|Just Cause|Saints Row|Mafia|Sleeping Dogs|Max Payne|Hitman|Agent 47|Metal Gear Solid|Solid Snake',
      4: 'Splinter Cell|Sam Fisher|Resident Evil|Leon S. Kennedy|Jill Valentine|Silent Hill|Alan Wake|Control|Horizon|Aloy|Ghost of Tsushima',
      5: 'Jin Sakai|Prince of Persia|Dying Light|Dead Island|Prototype|Infamous|Batman|Arkham City|Bully|LA Noire|Tommy Vercetti',
      6: 'Niko Bellic|Altair|Connor|Edward Kenway|Kassandra|Eivor|Bayek|Aiden Pearce|Marcus Holloway|Vito Scaletta|Tommy Angelo',
      7: 'Big Boss|Raiden|Claire Redfield|Albert Wesker|Chris Redfield|Pyramid Head|James Sunderland|Faith Connors|Mirror\'s Edge|Dishonored|Corvo Attano'
    }
  },
  {
    id: 'kr3_jat_nintendo_karakter',
    group: 'jatekos',
    topicTag: 'Gaming',
    prompt: 'Nintendo-univerzum szereplője vagy játéka',
    hint: 'Pl. Mario, Link, Pikachu, Donkey Kong',
    person: false,
    wikiHints: ['nintendo szereplők', 'super mario', 'zelda', 'pokémon'],
    enWikiHints: ['Nintendo characters', 'Super Mario', 'The Legend of Zelda'],
    tiers: {
      1: 'Mario|Link|Pikachu|Donkey Kong|Luigi|Peach hercegnő|Bowser|Yoshi|Zelda|Kirby|Samus Aran',
      2: 'Toad|Wario|Waluigi|Daisy|Rosalina|Ganondorf|Charizard|Mewtwo|Eevee|Bulbasaur|Charmander',
      3: 'Squirtle|Jigglypuff|Snorlax|Gengar|Lucario|Fox McCloud|Falco|Captain Falcon|Ness|Marth|Ike',
      4: 'Isabelle|Tom Nook|Villager|Inkling|Diddy Kong|King K. Rool|Ridley|Meta Knight|King Dedede|Pit|Palutena',
      5: 'Olimar|Shulk|Pyra|Mythra|Sora|Banjo|Kazooie|Little Mac|Wii Fit Trainer|Mr. Game & Watch|R.O.B.',
      6: 'Super Mario Odyssey|Breath of the Wild|Tears of the Kingdom|Animal Crossing|Splatoon|Metroid Prime|Fire Emblem|Xenoblade|Pikmin|Luigi\'s Mansion|Paper Mario',
      7: 'Star Fox|F-Zero|EarthBound|Mother 3|Golden Sun|Advance Wars|Punch-Out|Kid Icarus|Eternal Darkness|Chibi-Robo|Rhythm Heaven'
    }
  },
  {
    id: 'kr3_jat_gamer_szleng',
    group: 'jatekos',
    topicTag: 'Gaming',
    prompt: 'Ismert gamer szleng vagy videójátékos kifejezés',
    hint: 'Pl. Respawn, boss, loot, AFK, GG',
    person: false,
    wikiHints: ['gamer szleng', 'videójáték kifejezések', 'esport szótár', 'multiplayer szleng'],
    enWikiHints: ['video game terminology', 'gaming slang', 'esports terms'],
    tiers: {
      1: 'Respawn|boss|loot|AFK|GG|noob|pro|lag|ping|XP|HP',
      2: 'NP|WP|GLHF|ez|camper|spawn|buff|nerf|OP|meta|grind',
      3: 'farm|gank|push|feed|tilt|carry|support|tank|healer|DPS|agro',
      4: 'cooldown|ult|ultimate|combo|crit|critical|dodge|parry|hitboxes|patch|DLC',
      5: 'mod|skin|cosmetic|battle pass|microtransaction|RNG|drop rate|craft|quest|side quest|NPC',
      6: 'speedrun|glitch|bug|exploit|cheese|smurf|elo|MMR|rank|ladder|clutch',
      7: 'ace|pentakill|backdoor|split push|shotcall|kiting|stutter step|frame data|i-frame|rubberbanding|desync'
    }
  },
  {
    id: 'kr3_jat_jatek_item_fogalom',
    group: 'jatekos',
    topicTag: 'Gaming',
    prompt: 'Videójátékos fegyver, varázstárgy vagy erőforrás',
    hint: 'Pl. Életerő-ital, pajzs, mana, XP',
    person: false,
    wikiHints: ['videójáték tárgyak', 'rpg fegyverek', 'erőforrások', 'power-up'],
    enWikiHints: ['video game items', 'RPG weapons', 'game resources'],
    tiers: {
      1: 'Életerő-ital|pajzs|mana|XP|kard|íj|nyíl|balta|pénz|arany|érme',
      2: 'mana-ital|gyógyfű|gyűrű|amulett|sisak|páncél|csizma|kesztyű|varázspálca|lándzsa|kalapács',
      3: 'tőr|számszeríj|puska|pisztoly|sörétes|gránát|lőszer|elsősegélycsomag|energia|stamina|pajzspont',
      4: 'varázskönyv|tekercs|kulcs|mesterkulcs|fáklya|iránytű|térkép|kötél|horog|bombák|élelem',
      5: 'rubin|smaragd|gyémánt|vas|acél|bőr|fa|kő|szén|kristály|rúna',
      6: 'életerő-kristály|varázspor|bájital|elixír|ellenméreg|láthatatlansági köpeny|gyorsaság ital|erő kesztyű|szent víz|főnixtoll|szív',
      7: 'ether|phoenix down|estus flask|bfg|master sword|portal gun|gravity gun|hidden blade|crowbar|batarang|blades of chaos'
    }
  },
  {
    id: 'kr3_jat_twitch_kategoria',
    group: 'jatekos',
    topicTag: 'Gaming',
    prompt: 'Online streaming- vagy tartalomkészítői fogalom',
    hint: 'Pl. Donate, subscriber, raid, VOD, chat',
    person: false,
    wikiHints: ['streaming', 'twitch', 'tartalomkészítés', 'élő közvetítés'],
    enWikiHints: ['live streaming', 'Twitch terminology', 'content creation'],
    tiers: {
      1: 'Donate|subscriber|raid|VOD|chat|stream|streamer|néző|követő|emote|moderátor',
      2: 'clip|highlight|overlay|alert|kamera|mikrofon|stream deck|zöld háttér|IRL|Just Chatting|bits',
      3: 'prime sub|gifted sub|hype train|poll|prediction|timeout|ban|slow mode|emote only|sub only|VIP',
      4: 'collab|co-stream|host|subathon|charity stream|marathon|giveaway|sponsor|merch|patreon|discord',
      5: 'bitrate|FPS|resolution|OBS|Streamlabs|encoding|dropped frames|latency|delay|chat bot|nightbot',
      6: 'lurker|backseat gamer|troll|stream sniper|parasocial|clipper|editor|thumbnail|clickbait|algorithm|monetization',
      7: 'DMCA|copyright strike|fair use|partner|affiliate|CPM|RPM|ad break|preroll|midroll|bounty'
    }
  },
  {
    id: 'kr3_jat_tarsasjatek_modern',
    group: 'jatekos',
    topicTag: 'Játék',
    prompt: 'Modern stratégiai vagy családi társasjáték',
    hint: 'Pl. Catan, Carcassonne, Azul, Ticket to Ride',
    person: false,
    wikiHints: ['társasjátékok', 'stratégiai társasjáték', 'családi társasjáték', 'eurogame'],
    enWikiHints: ['modern board games', 'Eurogames', 'strategy board games'],
    tiers: {
      1: 'Catan|Carcassonne|Azul|Ticket to Ride|Monopoly|Gazdálkodj okosan!|Rizikó|Cluedo|Scrabble|Torpedó|Sakk',
      2: '7 Wonders|Splendor|Pandemic|Dominion|Fesztáv|Mars terraformálása|Everdell|Cascadia|Patchwork|Kingdomino|Sagrada',
      3: 'Agricola|Puerto Rico|Codenames|Dixit|Bang!|Citadella|Small World|King of Tokyo|Blood Rage|Scythe|Root',
      4: 'Gloomhaven|Spirit Island|Brass: Birmingham|Ark Nova|Dune: Imperium|Lost Ruins of Arnak|Viticulture|Tzolk\'in|Terra Mystica|Gaia Project|Great Western Trail',
      5: 'Wingspan|Calico|Azul: Nyári pavilon|Splendor Duel|7 Wonders Duel|Jaipur|Hanabi|The Crew|Sushi Go!|Love Letter|Coup',
      6: 'Power Grid|El Grande|Castles of Burgundy|Orléans|Concordia|Grand Austria Hotel|Marco Polo|Quacks of Quedlinburg|Clank!|Nemesis|Eclipse',
      7: 'Twilight Imperium|War of the Ring|Star Wars: Rebellion|Food Chain Magnate|Age of Steam|1830|Pax Pamir|Oath|John Company|Hansa Teutonica|Caylus'
    }
  },
  {
    id: 'kr3_jat_partijatek_modern',
    group: 'jatekos',
    topicTag: 'Játék',
    prompt: 'Népszerű modern partijáték vagy asszociációs játék',
    hint: 'Pl. Fedőnevek, Activity, Dobble, Dixit',
    person: false,
    wikiHints: ['partijátékok', 'asszociációs játék', 'családi játék', 'társasjáték est'],
    enWikiHints: ['party games', 'word association games', 'social deduction games'],
    tiers: {
      1: 'Fedőnevek|Activity|Dobble|Dixit|Tabu|Alias|Twister|UNO|Jenga|Vérfarkas|Maffia',
      2: 'Csak egy|Képérzék|Telestrations|Concept|Mysterium|Aranyásók|Bang!|Coup|Avalon|Secret Hitler|Titkos küldetés',
      3: 'Robbanó cicák|Unicornisok|Kártyák az emberiség ellen|Igen, Sötét Nagyúr|Fekete történetek|Szócsapda|Bum-bum|Jungle Speed|Cortex|Timeline|Bűnügyi krónikák',
      4: 'Wavelength|Decrypto|So Clover|Trapwords|Medium|Pictures|Similo|Spyfall|One Night Ultimate Werewolf|Chameleon|Fake Artist',
      5: 'Cockroach Poker|Skull|Perudo|Liar\'s Dice|No Thanks!|For Sale|High Society|Startups|Taco Cica Kecske Sajt Pizza|Bananagrams|Scattergories',
      6: 'Pictionary|Balderdash|Apples to Apples|Trivial Pursuit|Honfoglaló|Quiz Up|Kvízmágus|Smart10|Hitster|Halli Galli|Ligretto',
      7: 'Funemployed|Monikers|Fishbowl|Time\'s Up|A Fake Artist Goes to New York|Insider|GoodCritters|Deception: Murder in Hong Kong|Blood on the Clocktower|Two Rooms and a Boom|Mascarade'
    }
  },
  {
    id: 'kr3_jat_kartyajatek_klasszikus',
    group: 'jatekos',
    topicTag: 'Játék',
    prompt: 'Klasszikus kártyajáték (francia vagy magyar kártyával)',
    hint: 'Pl. Póker, snapszer, römi, uno, zsírozás',
    person: false,
    wikiHints: ['kártyajátékok', 'magyar kártya', 'francia kártya', 'szerencsejáték'],
    enWikiHints: ['card games', 'trick-taking games', 'poker variants'],
    tiers: {
      1: 'Póker|snapszer|römi|uno|zsírozás|huszonegy|blackjack|pasziánsz|makaó|fekete péter|csacsi',
      2: 'ultizás|tarokk|bridzs|kanaszta|lórum|színcsere|háború|piros papucs|királylap|dzsóker|bubi',
      3: 'Texas Hold\'em|Omaha|Seven Card Stud|baccarat|piroska|szív|kör|káró|treff|pikk|makk',
      4: 'zöld|tök|piros|alsó|felső|király|ász|hetes|nyolcas|kilences|tízes',
      5: 'csapó|pár|drill|sor|flöss|full|négy azonos|színsor|royal flöss|kettő pár|magas lap',
      6: 'skruj|szkúb|szkát|dopplekopf|whist|hearts|spades|euchre|gin rummy|cribbage|pinochle',
      7: 'préférence|écarte|bezique|piquet|belote|klaberjass|jass|tressette|scopa|briscola|mus'
    }
  },
  {
    id: 'kr3_jat_jatek_kocka_elem',
    group: 'jatekos',
    topicTag: 'Játék',
    prompt: 'Hagyományos logikai vagy ügyességi játék',
    hint: 'Pl. Rubik-kocka, Jenga, domino, marokkó',
    person: false,
    wikiHints: ['logikai játékok', 'ügyességi játékok', 'klasszikus játékok', 'fejtörő'],
    enWikiHints: ['puzzle games', 'dexterity games', 'traditional games'],
    tiers: {
      1: 'Rubik-kocka|Jenga|domino|marokkó|malom|dáma|sakk|backgammon|puzzle|tangram|sudoku',
      2: 'keresztrejtvény|hanoi tornyai|kínai dáma|mastermind|torpedó|golyós játék|üveggolyó|jojó|búgócsiga|ugrókötél|hullámvasút',
      3: 'labirintus|golyólabirintus|ördöglakat|fémfejtörő|kígyó|pyraminx|megaminx|skewb|square-1|2x2 kocka|4x4 kocka',
      4: 'klondike|go|othello|reversi|connect four|négy egy sorban|tic-tac-toe|amőba|halma|mancala|kalaha',
      5: 'shogi|xiangqi|makruk|hnefatafl|senet|ur királyi játéka|nine men\'s morris|fox and geese|abalone|quoridor|quarto',
      6: 'rush hour|blokus|set|ricochet robots|tantrix|yinsh|tzaar|gipf|dvonn|zertz|punct',
      7: 'kubb|mölkky|petanque|bocsa|kroket|bowling|darts|csocsó|biliárd|snooker|gomoku'
    }
  },
  {
    id: 'kr3_jat_sport_csapat_usa',
    group: 'jatekos',
    topicTag: 'Sport',
    prompt: 'Ismert amerikai sportcsapat (NFL, NHL, MLB vagy NBA)',
    hint: 'Pl. Los Angeles Lakers, New York Yankees',
    person: false,
    wikiHints: ['nba csapatok', 'nfl csapatok', 'mlb csapatok', 'nhl csapatok'],
    enWikiHints: ['NBA teams', 'NFL teams', 'MLB teams', 'NHL teams'],
    tiers: {
      1: 'Los Angeles Lakers|New York Yankees|Chicago Bulls|Boston Celtics|Golden State Warriors|New England Patriots|Dallas Cowboys|Miami Heat|Toronto Raptors|New York Knicks|Chicago Blackhawks',
      2: 'San Antonio Spurs|Brooklyn Nets|Philadelphia 76ers|Houston Rockets|Denver Nuggets|Milwaukee Bucks|Phoenix Suns|Los Angeles Clippers|Cleveland Cavaliers|Pittsburgh Penguins|Detroit Red Wings',
      3: 'New York Rangers|Boston Bruins|Montreal Canadiens|Toronto Maple Leafs|Edmonton Oilers|Tampa Bay Lightning|Colorado Avalanche|Green Bay Packers|Kansas City Chiefs|San Francisco 49ers|Pittsburgh Steelers',
      4: 'Baltimore Ravens|Philadelphia Eagles|Miami Dolphins|Buffalo Bills|Seattle Seahawks|Denver Broncos|Las Vegas Raiders|Los Angeles Rams|Minnesota Vikings|Chicago Bears|New York Giants',
      5: 'Boston Red Sox|Los Angeles Dodgers|Chicago Cubs|San Francisco Giants|Atlanta Braves|Houston Astros|Philadelphia Phillies|St. Louis Cardinals|New York Mets|Washington Nationals|San Diego Padres',
      6: 'Utah Jazz|Portland Trail Blazers|Sacramento Kings|Oklahoma City Thunder|Dallas Mavericks|New Orleans Pelicans|Memphis Grizzlies|Atlanta Hawks|Charlotte Hornets|Orlando Magic|Indiana Pacers',
      7: 'Detroit Pistons|Minnesota Timberwolves|Washington Wizards|Calgary Flames|Vancouver Canucks|Winnipeg Jets|Ottawa Senators|Carolina Hurricanes|Florida Panthers|Vegas Golden Knights|Seattle Kraken'
    }
  },
  {
    id: 'kr3_jat_foci_bajnoksag',
    group: 'jatekos',
    topicTag: 'Sport',
    prompt: 'Európai vagy nemzetközi labdarúgó-bajnokság, kupa',
    hint: 'Pl. Premier League, La Liga, Bajnokok Ligája',
    person: false,
    wikiHints: ['labdarúgó-bajnokságok', 'bajnokok ligája', 'európai kupák', 'futball ligák'],
    enWikiHints: ['football leagues', 'UEFA competitions', 'association football cups'],
    tiers: {
      1: 'Premier League|La Liga|Bajnokok Ligája|Serie A|Bundesliga|Ligue 1|Európa-liga|Konferencia-liga|NB I|Világbajnokság|Európa-bajnokság',
      2: 'FA-kupa|Angol Ligakupa|Spanyol Kupa|Copa del Rey|Olasz Kupa|Coppa Italia|Német Kupa|DFB-Pokal|Francia Kupa|Magyar Kupa|Nemzetek Ligája',
      3: 'Eredivisie|Primeira Liga|Championship|Scottish Premiership|Belgian Pro League|Süper Lig|MLS|Copa América|Copa Libertadores|Klubvilágbajnokság|UEFA Szuperkupa',
      4: 'Serie B|2. Bundesliga|Segunda División|Ligue 2|NB II|Osztrák Bundesliga|Svájci Szuperliga|Cseh Liga|Lengyel Ekstraklasa|Horvát HNL|Szerb Szuperliga',
      5: 'Görög Szuperliga|Orosz Premier Liga|Ukrán Premier Liga|Dán Szuperliga|Norvég Eliteserien|Svéd Allsvenskan|Finn Veikkausliiga|Román Liga I|Szlovák Fortuna Liga|Szlovén PrvaLiga|Bolgár Liga',
      6: 'Ázsia-kupa|Afrika-kupa|Arany-kupa|Óceánia-kupa|Olimpiai labdarúgás|Női Bajnokok Ligája|Női Világbajnokság|Női Európa-bajnokság|Finalissima|Angol Szuperkupa|Spanyol Szuperkupa',
      7: 'Olasz Szuperkupa|Német Szuperkupa|Francia Szuperkupa|League One|League Two|Eerste Divisie|Liga Portugal 2|Brasileirao|Argentin Liga|Liga MX|J-League'
    }
  },
  {
    id: 'kr3_jat_foci_stadion',
    group: 'jatekos',
    topicTag: 'Sport',
    prompt: 'Világhírű futballstadion vagy aréna',
    hint: 'Pl. Camp Nou, Wembley, Old Trafford',
    person: false,
    wikiHints: ['futballstadionok', 'európai stadionok', 'világhírű stadion', 'labdarúgó aréna'],
    enWikiHints: ['famous football stadiums', 'UEFA Category 4 stadiums', 'soccer arenas'],
    tiers: {
      1: 'Camp Nou|Wembley|Old Trafford|Santiago Bernabéu|San Siro|Allianz Arena|Anfield|Parc des Princes|Puskás Aréna|Stamford Bridge|Emirates Stadion',
      2: 'Signal Iduna Park|Etihad Stadium|Maracana|La Bombonera|Estadio Azteca|Estádio da Luz|Estádio do Dragão|Johan Cruyff ArenA|Stadio Olimpico|Juventus Stadium|Allianz Stadium',
      3: 'Groupama Aréna|Tottenham Hotspur Stadium|Goodison Park|Villa Park|St James\' Park|Celtic Park|Ibrox|Mestalla|Ramon Sanchez Pizjuan|Wanda Metropolitano|Civitas Metropolitano',
      4: 'Vélodrome|Groupama Stadium|Parc Olympique Lyonnais|Stade de France|Red Bull Arena|Mercedes-Benz Arena|Volksparkstadion|BayArena|De Kuip|Philips Stadion|Jan Breydel Stadion',
      5: 'Estadio Monumental|Estadio Nacional|Estadio Centenario|Beira-Rio|Arena Corinthians|Stade Roi Baudouin|Ernst-Happel-Stadion|Letzigrund|Parken|Friends Arena|Ullevaal',
      6: 'Türk Telekom Arena|Şükrü Saracoğlu|Vodafone Park|Karaiskakis|Poljud|Maksimir|Rajko Mitić|Stadionul Național|Arena Națională|Tehelné pole|Letná',
      7: 'Nagyerdei Stadion|MOL Aréna Sóstó|Pancho Aréna|Diósgyőri Stadion|Hidegkuti Nándor Stadion|Bozsik Aréna|Illovszky Rudolf Stadion|Alcufer Stadion|ETO Park|Városi Stadion|Főnix Aréna'
    }
  },
  {
    id: 'kr3_jat_foci_poszt_fogalom',
    group: 'jatekos',
    topicTag: 'Sport',
    prompt: 'Labdarúgási szabály, poszt vagy kifejezés',
    hint: 'Pl. Les, szöglet, büntető, csatár, kapus',
    person: false,
    wikiHints: ['labdarúgás szabályok', 'futball posztok', 'játékvezetői jelzések', 'foci szótár'],
    enWikiHints: ['football rules', 'association football positions', 'soccer terminology'],
    tiers: {
      1: 'Les|szöglet|büntető|csatár|kapus|védő|középpályás|gól|sárga lap|piros lap|szabadrúgás',
      2: 'bedobás|kirúgás|kezezés|szabálytalanság|hosszabbítás|tizenegyes|öngól|mesterhármas|csel|passz|lövé',
      3: 'középhátvéd|balhátvéd|jobbhátvéd|védekező középpályás|irányító|szélső|beállós|center|csere|partjelző|játékvezető',
      4: 'VAR|gólvonal-technológia|sorfal|középkezdés|sarkazás|ollózás|fejes|kapufa|léc|tizenhatos|ötös',
      5: 'taktikai szabálytalanság|szimulálás|időhúzás|előnyszabály|letámadás|kontratámadás|labdabirtoklás|passzív les|aktív les|kiállítás|büntetőpárbaj',
      6: 'panenka|rabona|elastico|biciklicsel|kötény|keresztlabda|indítás|hátrapassz|kényszerítő|ziccerek|kapura lövés',
      7: 'catenaccio|total football|tiki-taka|gegenpressing|false nine|hamis kilences|invertált szélső|wing-back|sweeper|libero|box-to-box'
    }
  },
  {
    id: 'kr3_jat_kosarlabda_fogalom',
    group: 'jatekos',
    topicTag: 'Sport',
    prompt: 'Kosárlabdával kapcsolatos szabály, poszt vagy fogalom',
    hint: 'Pl. Hárompontos, zsákolás, palánk, irányító',
    person: false,
    wikiHints: ['kosárlabda szabályok', 'kosárlabda posztok', 'nba szótár', 'kosárlabda fogalmak'],
    enWikiHints: ['basketball rules', 'basketball positions', 'basketball terminology'],
    tiers: {
      1: 'Hárompontos|zsákolás|palánk|irányító|gyűrű|lepattanó|büntető|lépéshiba|dupla|időkérés|center',
      2: 'bedobó|erőcsatár|dobóhátvéd|blokk|sapka|szerelés|gólpassz|assziszt|labdavezetés|fault|személyi hiba',
      3: 'technikai hiba|sportszerűtlen hiba|kipontozódás|24 másodperces szabály|visszajátszás|tripla-dupla|dupla-dupla|alley-oop|zicer|tempódobás|horogdobás',
      4: 'hárompontos vonal|büntetővonal|palánk alatti terület|festék|korsó|középpálya|kezdőkör|feldobás|emberfogás|zónavédekezés|letámadás',
      5: 'elzárás-leválás|pick and roll|eurostep|fadeaway|step-back|buzzer beater|crossing|crossover|háttal a kosárnak|gyorsindítás|támadó hiba',
      6: 'védekező lepattanó|támadó lepattanó|labdaeladás|turnover|hatékonysági mutató|plusz-mínusz|kiegészítő ember|hatodik ember|rookie|újonc|draft',
      7: 'goaltending|travelling|carrying|double dribble|backcourt violation|five-second rule|eight-second rule|hack-a-shaq|garbage time|clutch|and-one'
    }
  },
  {
    id: 'kr3_jat_tenisz_fogalom',
    group: 'jatekos',
    topicTag: 'Sport',
    prompt: 'Teniszhez kapcsolódó szabály, ütés vagy fogalom',
    hint: 'Pl. Ász, szerva, tie-break, fonák, Grand Slam',
    person: false,
    wikiHints: ['tenisz szabályok', 'teniszütések', 'grand slam', 'tenisz szótár'],
    enWikiHints: ['tennis rules', 'tennis strokes', 'Grand Slam tennis'],
    tiers: {
      1: 'Ász|szerva|tie-break|fonák|Grand Slam|tenyeres|szett|játék|meccslabda|háló|ütő',
      2: 'röpte|lecsapás|ejtés|ám|kettős hiba|adogatás|fogadás|brék|bréklabda|előny|egyenlő',
      3: 'tizenöt|harminc|negyven|semmi|alapvonal|szervavonal|salak|fű|kemény pálya|fedett pálya|labdaszedő',
      4: 'székbíró|vonalbíró|sólyomszem|challenger|Wimbledon|Roland Garros|US Open|Australian Open|ATP|WTA|Davis-kupa',
      5: 'Billie Jean King-kupa|Fed-kupa|pörgetés|topspin|nyesés|slice|átütés|átemelés|lob|keresztütés|egyenes',
      6: 'első szerva|második szerva|recés|let|újra|befejező ütés|ki nem kényszerített hiba|nyerő ütés|minibrék|szuper tie-break|dupla',
      7: 'egykezes fonák|kétkezes fonák|tweener|dropshot|passing shot|approach shot|kick serve|flat serve|golden slam|career slam|bagel'
    }
  },
  {
    id: 'kr3_jat_kuzdosport_szabaly',
    group: 'jatekos',
    topicTag: 'Sport',
    prompt: 'Küzdősportág vagy harcművészet',
    hint: 'Pl. Karate, dzsúdó, boksz, taekwondo, BJJ',
    person: false,
    wikiHints: ['küzdősportok', 'harcművészetek', 'olimpiai küzdősport', 'japán harcművészet'],
    enWikiHints: ['combat sports', 'martial arts', 'Olympic combat sports'],
    tiers: {
      1: 'Karate|dzsúdó|boksz|taekwondo|BJJ|birkózás|kick-box|muay thai|MMA|kendo|aikido',
      2: 'vívás|kung-fu|szumó|capoeira|krav maga|jujitsu|savate|wing chun|tai chi|kempo|hapkido',
      3: 'szabadfogású birkózás|kötöttfogású birkózás|thai boksz|brazil jiu-jitsu|sambo|szanda|kyokushin|shotokan|goju-ryu|shito-ryu|wado-ryu',
      4: 'iaido|kyudo|naginata|bojutsu|arnis|eskrima|kali|silat|lethwei|pankráció|próba',
      5: 'sanda|wushu|xingyiquan|baguazhang|jeed kune do|systema|combat sambo|vale tudo|shooto|grappling|no-gi',
      6: 'hema|történelmi vívás|szablyavívás|tőrvívás|párbajtőrvívás|baranta|kun-birkózás|bokator|kalaripayattu|dambe|laamb',
      7: 'tang soo do|kuk sool won|taekkyon|ssireum|oil wrestling|yağlı güreş|glima|gouren|backhold|catch wrestling|luta livre'
    }
  }
);
