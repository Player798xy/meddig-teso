window.MEDDIG_CATEGORIES = window.MEDDIG_CATEGORIES || [];
window.MEDDIG_CATEGORIES.push(
  {
    id: 'kr3_jat_varosnezes_latnivalo',
    group: 'jatekos',
    topicTag: 'Utazás',
    prompt: 'Tipikus turista program vagy látnivalótípus',
    hint: 'Pl. Városnéző busz, múzeumlátogatás, szuvenírbolt',
    person: false,
    wikiHints: ['turizmus', 'városnézés', 'látnivaló', 'utazás'],
    enWikiHints: ['tourism', 'sightseeing', 'tourist attraction'],
    tiers: {
      1: 'városnéző busz|múzeumlátogatás|szuvenírbolt|kilátó|főtér|kastély|vár|szobor|szökőkút|bazilika|katedrális',
      2: 'gyalogtúra|hajókirándulás|állatkert|vidámpark|piac|séta|étterem|kávézó|fényképezés|térkép|idegenvezető',
      3: 'kiállítás|galéria|operaház|színház|botanikus kert|akvárium|planetárium|skanzen|barlangtúra|libegő|sikló',
      4: 'gasztrotúra|borkóstoló|sörkóstoló|utcazenész|helyi piac|antikvárium|kézműves vásár|szelfipont|panorámaút|híd',
      5: 'éjszakai városnézés|szabadulószoba|hajókázás a folyón|biciklitúra|segway túra|szabadtéri koncert|fesztivál|tűzijáték|pincejárat|romkocsma',
      6: 'helikopteres városnézés|hőlégballonozás|főzőtanfolyam|kerámiaműhely|titkos alagút|katakomba|világítótorony|sípálya|termálfürdő|vadaspark',
      7: 'urban exploration|szellemjárás|tetőterasz-túra|fotószafari|madármegfigyelés|geocaching|csillagnéző túra|történelmi újrajátszás|archívum-látogatás|gyárlátogatás'
    }
  },
  {
    id: 'kr3_jat_hobbi_gyujto',
    group: 'jatekos',
    topicTag: 'Hobbi',
    prompt: 'Kreatív vagy otthoni szabadidős elfoglaltság',
    hint: 'Pl. Kötés, makettezés, festés, sütés, kertészkedés',
    person: false,
    wikiHints: ['hobbi', 'kézművesség', 'szabadidő', 'kreativitás'],
    enWikiHints: ['hobby', 'handicraft', 'DIY'],
    tiers: {
      1: 'kötés|horgolás|festés|rajzolás|sütés|főzés|kertészkedés|olvasás|zenehallgatás|fotózás|varrás',
      2: 'makettezés|kerámiázás|agyagozás|hímzés|gyöngyfűzés|origami|kirakózás|színezés|bélyeggyűjtés|érmegyűjtés|faesztergálás',
      3: 'kalligráfia|akvarellfestés|olajfestés|szobrászat|fametszés|üvegfestés|bőrművesség|szappankészítés|gyertyakészítés|barkácsolás|restaurálás',
      4: 'szövés|nemezelés|decoupage|scrapbooking|naplóírás|versírás|történetírás|kártyavárépítés|legozás|terráriumkészítés|bonsainevelés',
      5: 'digitális rajzolás|videóvágás|podcastkészítés|zeneírás|kódolás|robotika|drónozás|csillagászat|madárles|gombászás|sajtkészítés',
      6: 'sörfőzés|borkészítés|fermentálás|kovászolás|csipkeverés|gépírás|könyvkötészet|miniatűrfestés|cosplay-készítés|hangszerkészítés|órajavítás',
      7: 'quilling|macramé|pyrográfia|linómetszés|kintsugi|batikolás|selyemfestés|gyapjúfonás|ólomüveg-készítés|parfümkeverés|építőkockázás'
    }
  },
  {
    id: 'kr3_jat_zenei_kulcsszo',
    group: 'jatekos',
    topicTag: 'Zene',
    prompt: 'Dolog, ami egy koncerten vagy fesztiválon megtalálható',
    hint: 'Pl. Színpad, karszalag, fülhallgató, sátor, mikrofon',
    person: false,
    wikiHints: ['koncert', 'fesztivál', 'élőzene', 'színpad'],
    enWikiHints: ['concert', 'music festival', 'stage'],
    tiers: {
      1: 'színpad|karszalag|mikrofon|hangszóró|sátor|fényshow|tömeg|gitár|dob|jegy|belépő',
      2: 'fülhallgató|erősítő|keverőpult|biztonsági őr|bárpult|ételstand|toitoi|hálózsák|polifoam|plakát|fülvédő',
      3: 'kordon|backstage|reflektor|füstgép|kivetítő|villogó|merch stand|póló|pohár|re-pohár|szelfi',
      4: 'színpadmester|technikus|hangpróba|előzenekar|headliner|ráadás|pogó|crowd surfing|világító karkötő|konfetti|lángcsóva',
      5: 'monitorláda|mikrofonállvány|gitárpengető|dobverő|kábel|generátor|tűzoltó|mentősátor|információs pult|töltőállomás|térkép',
      6: 'pirotechnika|lézerfény|vízpára|pihenőzóna|csomagmegőrző|kerékpártároló|sátortábor|zuhanyzó|értékmegőrző|kempingszék|árnyékoló',
      7: 'in-ear monitor|di-box|fénytechnikus|szettlista|VIP-páholy|press-zinger|line-up|afterparty|silent disco|szponzorlogó|biztosítótű'
    }
  },
  {
    id: 'kr3_jat_tarsas_mechanika',
    group: 'jatekos',
    topicTag: 'Játék',
    prompt: 'Társasjáték-mechanika vagy játékos kifejezés',
    hint: 'Pl. Blöffölés, dobókocka, licitálás, kooperatív',
    person: false,
    wikiHints: ['társasjáték', 'játékmechanika', 'stratégia', 'kártyajáték'],
    enWikiHints: ['board game', 'game mechanics', 'tabletop game'],
    tiers: {
      1: 'dobókocka|blöffölés|licitálás|kooperatív|stratégia|szerencse|kör|lépés|kártyahúzás|győzelem|vereség',
      2: 'bábu|tábla|játékpénz|pontszám|időmérő|homokóra|szabálykönyv|csere|kereskedés|szövetség|árulás',
      3: 'pakliépítés|munkáslehelyezés|területfoglalás|erőforrás-kezelés|nyersanyag|szavazás|dedukció|memória|asszociáció|gyorsaság|reflex',
      4: 'laptulajdonság|kártyakeverés|kézkezelés|dobópakli|húzópakli|akciópont|fejlesztés|tech-fa|küldetés|eseménykártya|szerepkártya',
      5: 'draftolás|szettgyűjtés|útvonalépítés|lapkalerakás|kockalehelyezés|titkos szerep|félkooperatív|szóló mód|kampány|legacy|újrajátszhatóság',
      6: 'motorépítés|láncreakció|kockadobás-újradobás|push your luck|aukció|vaklicit|aszimmetrikus|egyensúly|hullámvasút|kieséses|pontsaláta',
      7: 'area control|engine building|worker placement|deck building|hidden movement|roll and write|tableau building|action selection|rondell|maniscalco|kingmaking'
    }
  },
  {
    id: 'kr3_jat_retro_jatekok',
    group: 'jatekos',
    topicTag: 'Gaming',
    prompt: 'Klasszikus retró vagy árkád videójáték',
    hint: 'Pl. Pac-Man, Tetris, Super Mario Bros., Doom',
    person: false,
    wikiHints: ['videójáték', 'árkádjáték', 'retró játék', 'klasszikus'],
    enWikiHints: ['arcade game', 'retro gaming', 'classic video game'],
    tiers: {
      1: 'Pac-Man|Tetris|Super Mario Bros.|Doom|Snake|Space Invaders|Pong|Sonic|Street Fighter|Mortal Kombat|Donkey Kong',
      2: 'Asteroids|Galaga|Frogger|Q*bert|Centipede|Dig Dug|Bomberman|Mega Man|Castlevania|Metroid|Zelda',
      3: 'Contra|Metal Slug|Double Dragon|Golden Axe|Streets of Rage|Final Fight|Tekken|Soulcalibur|Virtua Fighter|King of Fighters|Fatal Fury',
      4: 'Wolfenstein 3D|Quake|Duke Nukem 3D|Half-Life|Unreal|Prince of Persia|Lemmings|Worms|SimCity|Civilization|Age of Empires',
      5: 'Diablo|StarCraft|Warcraft|Command & Conquer|Dune II|Heroes of Might and Magic|Baldur\'s Gate|Fallout|System Shock|Deus Ex|Thief',
      6: 'Defender|Joust|Robotron|Missile Command|Tempest|Marble Madness|Paperboy|OutRun|After Burner|Hang-On|Virtua Racing',
      7: 'Gauntlet|Bubble Bobble|R-Type|Gradius|Ikaruga|Dodonpachi|Shinobi|Altered Beast|Ghouls\'n Ghosts|Strider|Pang'
    }
  },
  {
    id: 'kr3_jat_horror_karakter',
    group: 'jatekos',
    topicTag: 'Film',
    prompt: 'Ismert horrorfilm-figura vagy rémséges szereplő',
    hint: 'Pl. Freddy Krueger, Jason Voorhees, Pennywise, Chucky',
    person: false,
    wikiHints: ['horrorfilm', 'szereplő', 'rémség', 'gonosztevő'],
    enWikiHints: ['horror film', 'slasher', 'monster'],
    tiers: {
      1: 'Freddy Krueger|Jason Voorhees|Pennywise|Chucky|Michael Myers|Drakula|Frankenstein szörnye|Szellem|Zombi|Vérfarkas|Múmia',
      2: 'Ghostface|Leatherface|Jigsaw|Annabelle|Hannibal Lecter|Norman Bates|Pinhead|Sadako|Samara|Carrie|Beetlejuice',
      3: 'Xenomorph|Predator|Krampusz|Babadook|Slender Man|Siren Head|Art the Clown|Candyman|Leprechaun|Gremlin|Pókember',
      4: 'Regan MacNeil|Pazuzu|Valak|La Llorona|Jack Torrance|Damien|Kayako|Toshio|Mary Shaw|M3GAN|Pearl',
      5: 'Mothman|Wendigo|Banshee|Démon|Ördög|Kísértet|Poltergeist|Vámpír|Ghouls|Lich|Szirén',
      6: 'Vecna|Demogorgon|Mind Flayer|Pyramid Head|Nemesis|Mr. X|Lady Dimitrescu|Springtrap|Freddy Fazbear|Huggy Wuggy|Poppy',
      7: 'Cthulhu|Nyarlathotep|Baphomet|Asmodeus|Belzebub|Nosferatu|Carmilla|Golem|Szellemíró|Dullahan|Kappa'
    }
  },
  {
    id: 'kr3_jat_rajzfilm_kutya_allat',
    group: 'jatekos',
    topicTag: 'Film',
    prompt: 'Kitalált állatfigura mesékből vagy rajzfilmekből',
    hint: 'Pl. Scooby-Doo, Tom és Jerry, Garfield, Snoopy',
    person: false,
    wikiHints: ['rajzfilm', 'állatfigura', 'mese', 'karakter'],
    enWikiHints: ['cartoon animal', 'animated character', 'mascot'],
    tiers: {
      1: 'Scooby-Doo|Tom|Jerry|Garfield|Snoopy|Mickey egér|Donald kacsa|Tapsi Hapsi|Micimackó|Goofy|Pluto',
      2: 'Dodó kacsa|Szilveszter|Csőrike|Pumukli|Süsü|Gombóc Artúr|Bambi|Simba|Timon|Pumbaa|Dumbo',
      3: 'Nemo|Szenilla|Shrek|Szamár|Csizmás Kandúr|Kung Fu Panda|Po|Alex|Marty|Gloria|Melman',
      4: 'Bátor a gyáva kutya|Brian Griffin|Perry a kacsacsőrű emlős|Jake a kutya|Gumball|Darwin|SpongeBob|Csillag Patrik|Rák úr|Tintás Tunyacsáp|Szandi',
      5: 'Woody Woodpecker|Pink Panther|Yogi medve|Boo-Boo|Frédi|Béni|Dino|Droopy|Scrappy-Doo|Odie|Heathcliff',
      6: 'Balu|Bagira|Sir Kán|Zsazsu|Mushu|Pegasus|Olaf|Sven|Stitch|Totoro|Pikachu',
      7: 'Kermit|Miss Röfi|Muppets|Paddington|Peter Rabbit|Winnie|Malacka|Tigris|Füles|Nyuszi|Bagoly'
    }
  },
  {
    id: 'kr3_jat_kitalalt_robot_ai',
    group: 'jatekos',
    topicTag: 'Sci-fi',
    prompt: 'Híres kitalált robot vagy mesterséges intelligencia',
    hint: 'Pl. R2-D2, Wall-E, Terminátor, C-3PO, HAL 9000',
    person: false,
    wikiHints: ['sci-fi', 'robot', 'mesterséges intelligencia', 'android'],
    enWikiHints: ['fictional robot', 'artificial intelligence', 'android'],
    tiers: {
      1: 'R2-D2|C-3PO|Wall-E|Terminátor|HAL 9000|Optimus Prime|Bumblebee|RoboCop|Iron Giant|BB-8|Data',
      2: 'EVA|Jarvis|Ultron|Vision|Cortana|GLaDOS|Skynet|Agent Smith|Megatron|Starscream|Bender',
      3: 'Baymax|Sonny|Chappie|Ava|T-1000|T-800|K-2SO|IG-11|General Grievous|Bishop|Ash',
      4: 'Johnny 5|Marvin|Samantha|M3GAN|VIKI|Roy Batty|Pris|Rachael|TARS|CASE|KIPP',
      5: 'Wheatley|Claptrap|BT-7274|Bastion|Zenyatta|Orisa|Echo|Ramattra|HK-47|EDI|Legion',
      6: 'Astro Boy|Gundam|Eva-01|Doraemon|Voltron|Mazinger Z|Chobits|Alita|Motoko Kusanagi|Tachikoma|Canti',
      7: 'R. Daneel Olivaw|Multivac|SHODAN|AM|Durandal|Sovereign|Harbinger|Auto|GERTY|Mother|Joi'
    }
  },
  {
    id: 'kr3_jat_kitalalt_szuperero',
    group: 'jatekos',
    topicTag: 'Fantasy',
    prompt: 'Szuperképesség vagy varázserő történetekből',
    hint: 'Pl. Láthatatlanság, repülés, telepátia, időutazás',
    person: false,
    wikiHints: ['szupererő', 'varázserő', 'fantasy', 'képregény'],
    enWikiHints: ['superpower', 'magic', 'ability'],
    tiers: {
      1: 'láthatatlanság|repülés|telepátia|időutazás|szupererő|gyorsaság|teleportálás|olvasás a gondolatokban|tűzmanipuláció|jégmanipuláció|villámkeltés',
      2: 'alakváltás|regeneráció|halhatatlanság|erőtér|telekinézis|lézerszem|vízlégzés|időmegállítás|gyógyítás|érzékélesítés|árnyékjárás',
      3: 'gravitáció-manipuláció|hangmanipuláció|fénymanipuláció|növényirányítás|állatokkal beszélés|időjárás-irányítás|mágnesesség|rugalmasság|méretváltoztatás|átjárás falakon|duplikáció',
      4: 'valóságmanipuláció|álomirányítás|emlékezetkitörlés|illúziókeltés|lélekátvitel|energianyelés|méregtermelés|savköpés|robbantás|fémbőr|kőbőr',
      5: 'jövőbelátás|múltbelátás|pszi-pajzs|empátia|félelmetkeltés|nyelvtehetség|számítógép-irányítás|elemi mágia|nekromancia|transzmutáció|bűbáj',
      6: 'sötét energia|plazma-sugár|dimenzióugrás|zsebuniverzum|klónozás|feromonok|hanghullám|ultrahang|infravörös látás|röntgenlátás|termikus látás',
      7: 'entrópia-manipuláció|okság-manipuláció|kvantum-teleportáció|chronokinezis|pirokinezis|kriokinezis|hidrokinezis|geokinezis|aerokinezis|elektrokinezis|umbrakinezis'
    }
  },
  {
    id: 'kr3_jat_film_mufaj',
    group: 'jatekos',
    topicTag: 'Film',
    prompt: 'Filmműfaj vagy sorozatstílus',
    hint: 'Pl. Vígjáték, western, noir, thriller, dokumentumfilm',
    person: false,
    wikiHints: ['filmműfaj', 'mozi', 'sorozat', 'stílus'],
    enWikiHints: ['film genre', 'cinema', 'movie style'],
    tiers: {
      1: 'vígjáték|dráma|akció|horror|thriller|sci-fi|fantasy|dokumentumfilm|animáció|krimi|romantikus',
      2: 'western|noir|musical|kalandfilm|háborús|történelmi|katasztrófafilm|életrajzi|családi|misztikus|paródia',
      3: 'pszichothriller|slasher|found footage|mockumentary|sitcom|szappanopera|telenovella|kvízműsor|reality|talkshow|természetfilm',
      4: 'neo-noir|spaghetti western|cyberpunk|steampunk|posztapokaliptikus|dystópia|űropera|harcművészeti|wuxia|szuperhősfilm|zombifilm',
      5: 'kamaradráma|road movie|coming-of-age|buddy cop|heist film|jogi dráma|orvosi dráma|politikithriller|kémtörténet|melodráma|szatíra',
      6: 'feketekomédia|romcom|dramedy|anthológia|minisorozat|rövidfilm|művészfilm|kísérleti film|némafilm|b-film|trashfilm',
      7: 'giallo|kaiju|tokusatsu|mecha|isekai|slice of life|mumblecore|dogma 95|cinema verité|magikus realizmus|szürrealista'
    }
  },
  {
    id: 'kr3_jat_szinesz_duok',
    group: 'jatekos',
    topicTag: 'Film',
    prompt: 'Híres filmbeli páros vagy baráti társaság',
    hint: 'Pl. Batman és Robin, Shrek és Szamár, Sherlock és Watson',
    person: false,
    wikiHints: ['filmbeli páros', 'duó', 'barátság', 'társak'],
    enWikiHints: ['movie duo', 'iconic pair', 'dynamic duo'],
    tiers: {
      1: 'Batman és Robin|Shrek és Szamár|Sherlock és Watson|Tom és Jerry|Woody és Buzz|Han Solo és Csubakka|Timon és Pumbaa|Stan és Pan|Bud Spencer és Terence Hill|Frodo és Samu|Harry Ron és Hermione',
      2: 'Marty és Doki|Neo és Trinity|Mike és Sulley|Wallace és Gromit|R2-D2 és C-3PO|Asterix és Obelix|Spongebob és Patrik|Beavis és Butt-Head|Rick és Morty|Finn és Jake|Phineas és Ferb',
      3: 'Thelma és Louise|Bonnie és Clyde|Jay és Néma Bob|Wayne és Garth|Vincent Vega és Jules Winnfield|Riggs és Murtaugh|Agent J és Agent K|Maverick és Goose|Stark és Banner|Steve Rogers és Bucky|Thor és Loki',
      4: 'Mulder és Scully|Jesse és Walter|Joey és Chandler|Turk és J.D.|Troy és Abed|Michael és Dwight|Jake és Boyle|Sam és Dean Winchester|Arya és A Kutya|Tyrion és Bronn|Joel és Ellie',
      5: 'Don Quijote és Sancho Panza|Jekyll és Hyde|Drakula és Renfield|Frankenstein és Igor|Lilo és Stitch|Moana és Maui|Zootopia Judy és Nick|Ralph és Vanellope|Elsa és Anna|Hicks és Ripley|Kirk és Spock',
      6: 'Bill és Ted|Harry és Lloyd|Harold és Kumar|Dante és Randal|Tango és Cash|Turner és Hooch|Starsky és Hutch|Crockett és Tubbs|Nick és Nora|Fred és Ginger|Katharine és Spencer',
      7: 'Rosencrantz és Guildenstern|Abbott és Costello|Martin és Lewis|Burns és Allen|Key és Peele|Cheech és Chong|Simon és Garfunkel|Penn és Teller|Siskel és Ebert|Pulp és Fiction|Elwood és Jake'
    }
  },
  {
    id: 'kr3_jat_sajto_popkultura',
    group: 'jatekos',
    topicTag: 'Kultúra',
    prompt: 'Ismert külföldi szórakoztatóipari cég vagy stúdió',
    hint: 'Pl. Disney, Pixar, Warner Bros., Netflix, Sony',
    person: false,
    wikiHints: ['stúdió', 'filmstúdió', 'szórakoztatóipar', 'cég'],
    enWikiHints: ['entertainment company', 'film studio', 'streaming service'],
    tiers: {
      1: 'Disney|Pixar|Warner Bros.|Netflix|Sony|Universal|Paramount|DreamWorks|Marvel|DC|HBO',
      2: '20th Century Studios|Columbia Pictures|Lionsgate|MGM|A24|Amazon Prime|Apple TV+|Hulu|YouTube|Spotify|Nintendo',
      3: 'Studio Ghibli|Lucasfilm|New Line Cinema|Miramax|Blumhouse|Focus Features|Searchlight|Touchstone|TriStar|Legendary|Illumination',
      4: 'Blue Sky|Laika|Aardman|Toei Animation|Madhouse|MAPPA|Kyoto Animation|Production I.G|Bones|Ufotable|Crunchyroll',
      5: 'BBC|ITV|CBS|NBC|ABC|FOX|Showtime|Starz|FX|AMC|Syfy',
      6: 'Epic Games|Electronic Arts|Ubisoft|Activision|Blizzard|Valve|Rockstar|CD Projekt|Capcom|Square Enix|Bandai Namco',
      7: 'Canal+|Arte|ZDF|ARD|Gaumont|Pathé|Canal|Neon|MUBI|Shudder|Criterion'
    }
  },
  {
    id: 'kr3_jat_jatek_konzol_gyarto',
    group: 'jatekos',
    topicTag: 'Gaming',
    prompt: 'Játékkonzol-modell vagy kézikonzol',
    hint: 'Pl. PlayStation 5, Nintendo Switch, Xbox, Game Boy',
    person: false,
    wikiHints: ['játékkonzol', 'kézikonzol', 'gaming', 'hardver'],
    enWikiHints: ['video game console', 'handheld console', 'gaming hardware'],
    tiers: {
      1: 'PlayStation 5|PlayStation 4|PlayStation 3|PlayStation 2|PlayStation 1|Nintendo Switch|Xbox|Xbox 360|Xbox One|Game Boy|Wii',
      2: 'Xbox Series X|Xbox Series S|Nintendo DS|Nintendo 3DS|PSP|PlayStation Vita|NES|SNES|Nintendo 64|GameCube|Wii U',
      3: 'Steam Deck|Sega Mega Drive|Sega Genesis|Sega Saturn|Sega Dreamcast|Game Boy Advance|Game Boy Color|Atari 2600|ROG Ally|Lenovo Legion Go|Nintendo Switch Lite',
      4: 'Nintendo Switch OLED|PlayStation Portal|Atari 5200|Atari 7800|Sega Master System|Sega Game Gear|Neo Geo|TurboGrafx-16|3DO|Phillips CD-i|Jaguar',
      5: 'Analogue Pocket|Playdate|Ouya|Virtual Boy|Intellivision|ColecoVision|Commodore 64|Amiga CD32|Magnavox Odyssey|WonderSwan|Lynx',
      6: 'PS4 Pro|PS5 Slim|PS5 Pro|Xbox One X|Xbox One S|New Nintendo 3DS|DSi|DS Lite|Game Boy Micro|Game Boy Pocket|PSP Go',
      7: 'Neo Geo Pocket|PC Engine|FM Towns Marty|Pippin|N-Gage|GP2X|Pandora|Evercade|Retroid Pocket|Anbernic|MiSTer'
    }
  },
  {
    id: 'kr3_jat_esport_csapat',
    group: 'jatekos',
    topicTag: 'Gaming',
    prompt: 'Ismert e-sport csapat vagy versenytorna',
    hint: 'Pl. FaZe Clan, Fnatic, NAVI, The International',
    person: false,
    wikiHints: ['e-sport', 'csapat', 'torna', 'gaming'],
    enWikiHints: ['esports team', 'esports tournament', 'competitive gaming'],
    tiers: {
      1: 'FaZe Clan|Fnatic|NAVI|The International|T1|G2 Esports|Team Liquid|Cloud9|Astralis|Vitality|Worlds',
      2: 'OG|Team Spirit|NIP|MOUZ|HEROIC|ENCE|Virtus.pro|BIG|OG Esports|Furia|Complexity',
      3: 'Gen.G|DRX|KT Rolster|Dplus KIA|EDward Gaming|JD Gaming|Bilibili Gaming|Top Esports|Weibo Gaming|RNG|Invictus Gaming',
      4: 'Sentinels|Paper Rex|LOUD|NRG|100 Thieves|Evil Geniuses|TSM|OpTic Gaming|XSET|Leviatán|Karmine Corp',
      5: 'IEM Katowice|IEM Cologne|ESL Pro League|BLAST Premier|VCT Champions|EVO|DreamHack|MSI|PGL Major|Six Invitational|RLCS',
      6: 'Team Secret|Alliance|Nigma Galaxy|Tundra Esports|LGD Gaming|Azure Ray|Gaimin Gladiators|BetBoom|9Pandas|Entity|Talon',
      7: 'Misfits|Rogue|MAD Lions|Team BDS|SK Gaming|Excel|Heretics|GiantX|Koi|Apeks|Monte'
    }
  },
  {
    id: 'kr3_jat_kartya_gyujtogetos',
    group: 'jatekos',
    topicTag: 'Játék',
    prompt: 'Gyűjtögetős kártyajáték vagy fantasy figurás játék',
    hint: 'Pl. Magic: The Gathering, Pokémon TCG, Yu-Gi-Oh!',
    person: false,
    wikiHints: ['kártyajáték', 'gyűjtögetős', 'fantasy', 'miniatűr'],
    enWikiHints: ['collectible card game', 'TCG', 'tabletop wargame'],
    tiers: {
      1: 'Magic: The Gathering|Pokémon TCG|Yu-Gi-Oh!|Hearthstone|Warhammer 40,000|Dungeons & Dragons|Gwent|Marvel Snap|Disney Lorcana|One Piece TCG|Flesh and Blood',
      2: 'Warhammer Age of Sigmar|Star Wars: Unlimited|Digimon Card Game|Cardfight!! Vanguard|Dragon Ball Super TCG|Shadowverse|Legends of Runeterra|Teamfight Tactics|Slay the Spire|KeyForge|Netrunner',
      3: 'Pathfinder|Star Wars: Legion|X-Wing Miniatures|Kill Team|Necromunda|Blood Bowl|Middle-earth SBG|Bolt Action|Flames of War|Infinity|Malifaux',
      4: 'Weiss Schwarz|Force of Will|Final Fantasy TCG|Bakugan|Duel Masters|Chaotic|Munchkin|Dominion|Ascension|Star Realms|Hero Realms',
      5: 'Android: Netrunner|Legend of the Five Rings|Vampire: The Eternal Struggle|A Game of Thrones LCG|Arkham Horror LCG|Marvel Champions|Lord of the Rings LCG|Warmachine|Hordes|Conquest',
      6: 'Horus Heresy|Adeptus Titanicus|Warcry|Underworlds|Frostgrave|Gaslands|Mordheim|Battletech|Heroclix|Clix|Skylanders',
      7: 'Sorcery: Contested Realm|Altered|Grand Archive|Elestrals|MetaZoo|Akora|Kryptik|Nostalgix|Chrono Clash|Universus|My Little Pony CCG'
    }
  },
  {
    id: 'kr3_jat_otthoni_partikaj',
    group: 'jatekos',
    topicTag: 'Étel',
    prompt: 'Kényeztető „comfort food” vagy késő esti nasi',
    hint: 'Pl. Pizza, melegszendvics, tészta, sült krumpli',
    person: false,
    wikiHints: ['étel', 'nasi', 'gyorskaja', 'kényeztető étel'],
    enWikiHints: ['comfort food', 'snack', 'late night food'],
    tiers: {
      1: 'pizza|melegszendvics|sült krumpli|hamburger|chips|popcorn|tészta|gyros|kebab|hot dog|palacsinta',
      2: 'nuggets|nachos|szendvics|pirítós|bundás kenyér|rámén|instant tészta|sajtos makaróni|túrós tészta|lángos|goffri',
      3: 'csirkeszárny|hagymakarika|mozzarella rúd|quesadilla|taco|burrito|lasagna|spagetti|carbonara|bolognai|pizza tekercs',
      4: 'sült sajt|csípős csirke|majonézes krumpli|fokhagymás kenyér|bruschetta|spring roll|dumpling|bao|sushi|pad thai|fűszeres rizs',
      5: 'gofri|fánk|brownie|jégkrém|csokoládé|gumicukor|keksz|mogyoróvaj|nutellás kenyér|sütinyalóka|túrós gombóc',
      6: 'poutine|corn dog|grilled cheese|mac and cheese|pulled pork|slider|philly cheesesteak|sloppy joe|chili con carne|fondü|raclette',
      7: 'okonomiyaki|takoyaki|katsu sando|bibimbap|tteokbokki|kimchi fried rice|samosa|pakora|falafel wrap|shakshuka|pita chips'
    }
  },
  {
    id: 'kr3_jat_jeges_ital',
    group: 'jatekos',
    topicTag: 'Ital',
    prompt: 'Frissítő nyári ital vagy jéghideg koktél',
    hint: 'Pl. Limonádé, jegestea, fröccs, milkshake',
    person: false,
    wikiHints: ['ital', 'nyári ital', 'koktél', 'frissítő'],
    enWikiHints: ['summer drink', 'cocktail', 'iced beverage'],
    tiers: {
      1: 'limonádé|jegestea|fröccs|milkshake|jegeskávé|mojito|kóla|ásványvíz|gyümölcslé|smoothie|sör',
      2: 'aperol spritz|pina colada|gin tonic|margarita|daiquiri|caipirinha|sex on the beach|tequila sunrise|hugo|cuba libre|spritz',
      3: 'uborkás limonádé|epres limonádé|málnás limonádé|bodzaszörp|dinnyeturmix|banánturmix|frappé|cold brew|iced latte|bubble tea|matcha latte',
      4: 'kombucha|kefír|ayran|lassi|sangria|bellini|mimosa|paloma|mai tai|zombie|blue lagoon',
      5: 'negroni|campari spritz|espresso martini|cosmopolitan|long island iced tea|bloody mary|whiskey sour|old fashioned|manhattan|french 75|tom collins',
      6: 'kókuszvíz|aloe vera ital|tonik|gyömbérsör|root beer|cider|radler|almásfröccs|rozéfröccs|nagyfröccs|kisfröccs',
      7: 'horchata|agua fresca|mate|terere|shrub|switchel|tepache|chicha|kvas|amaro tonic|spumoni'
    }
  },
  {
    id: 'kr3_jat_sutik_edes_kavezo',
    group: 'jatekos',
    topicTag: 'Étel',
    prompt: 'Kávézóban kapható édesség vagy sütemény',
    hint: 'Pl. Muffin, brownie, sajttorta, macaron, fánk',
    person: false,
    wikiHints: ['sütemény', 'kávézó', 'édesség', 'desszert'],
    enWikiHints: ['cafe dessert', 'pastry', 'cake'],
    tiers: {
      1: 'muffin|brownie|sajttorta|macaron|fánk|croissant|tiramisu|csokitorta|almás pite|répatorta|cookie',
      2: 'cupcake|blondie|pavlova|éclairs|profiterol|cannoli|tarte|palacsinta|gofri|fahéjas csiga|kakaós csiga',
      3: 'túrós batyu|szilvás papucs|mákos bejgli|diós bejgli|dobostorta|eszterházy torta|zserbó|krémes|rigó jancsi|somlói galuska|máglyarakás',
      4: 'banánkenyér|citromos pite|gyümölcstorta|erdei gyümölcsös torta|málnás habcsók|pisztáciás süti|kókuszgolyó|puncstorta|sacher torta|feketeerdő torta|oroszkrém torta',
      5: 'opera torta|mille-feuille|madeleine|financier|canelé|kouign-amann|babka|brioche|pain au chocolat|scone|biscotti',
      6: 'panna cotta|crème brûlée|mousse|churros|baklava|knafeh|mochi|dorayaki|taiyaki|castella|red velvet',
      7: 'saint-honoré|paris-brest|religieuse|vacherin|clafoutis|galette|bostock|sfogliatella|torta caprese|pastel de nata|tres leches'
    }
  },
  {
    id: 'kr3_jat_bolti_udito_iz',
    group: 'jatekos',
    topicTag: 'Ital',
    prompt: 'Népszerű üdítő- vagy energiaital-íz',
    hint: 'Pl. Kóla, citrom, málna, narancs, gyömbér',
    person: false,
    wikiHints: ['üdítő', 'energiaital', 'íz', 'ital'],
    enWikiHints: ['soda flavor', 'energy drink flavor', 'soft drink'],
    tiers: {
      1: 'kóla|citrom|narancs|málna|gyömbér|alma|barack|eper|mangó|ananász|lime',
      2: 'meggy|cseresznye|szőlő|görögdinnye|sárgadinnye|áfonya|szeder|maracuja|kiwi|grapefruit|körtés',
      3: 'tutti-frutti|bodza|menta|vanília|karamell|kókusz|fekete áfonya|vörös áfonya|gránátalma|vérnarancs|mandarin',
      4: 'zöld tea|fekete tea|fehér tea|citromfű|hibiszkusz|levendula|uborka|aloe vera|kaktuszfüge|guava|licsi',
      5: 'szilva|ribizli|egres|csipkebogyó|fűszeres alma|fahéj|tonik|keserű citrom|zöldalma|vörös tea|mojito',
      6: 'sárkánygyümölcs|yuzu|papaja|starfruit|pomelo|bergamott|gyömbér-lime|dinnye-menta|eper-lime|barack-mangó|piña colada',
      7: 'sarsaparilla|root beer|birch beer|cream soda|kóla-vanília|kóla-cseresznye|szeder-zsálya|bazsalikom-citrom|rozmaring-grapefruit|tonka|tamarind'
    }
  },
  {
    id: 'kr3_jat_smink_ruha_trend',
    group: 'jatekos',
    topicTag: 'Divat',
    prompt: 'Divatstílus vagy öltözködési irányzat',
    hint: 'Pl. Streetwear, vintage, minimalista, sportos, bohém',
    person: false,
    wikiHints: ['divat', 'stílus', 'öltözködés', 'irányzat'],
    enWikiHints: ['fashion style', 'clothing trend', 'aesthetic'],
    tiers: {
      1: 'streetwear|vintage|minimalista|sportos|bohém|elegáns|klasszikus|gót|punk|rocker|casual',
      2: 'retro|hipster|preppy|grunge|hippi|romantikus|üzleti|smart casual|oversized|glamour|avantgárd',
      3: 'y2k|techwear|gorpcore|athleisure|cottagecore|dark academia|light academia|coastal|skandi|francia sikk|military',
      4: 'indie|emo|scene|skater|surfer|western|country|folk|népies|artsy|eklektikus',
      5: 'monokróm|colorblock|normcore|quiet luxury|old money|clean girl|coquette|balletcore|barbiecore|mermaidcore|fairycore',
      6: 'cyberpunk|steampunk|rockabilly|pin-up|mod|disco|new wave|glam rock|metalhead|raver|harajuku',
      7: 'lolita|visual kei|decora|gyaru|mori kei|wabi-sabi|dekonstruktivista|futurista|neogótikus|boho-chic|athflow'
    }
  },
  {
    id: 'kr3_jat_frizura_tipus',
    group: 'jatekos',
    topicTag: 'Divat',
    prompt: 'Frizuratípus vagy hajstílus',
    hint: 'Pl. Bob, copf, konty, frufru, raszta',
    person: false,
    wikiHints: ['frizura', 'hajstílus', 'hajvágás', 'divat'],
    enWikiHints: ['hairstyle', 'haircut', 'hair'],
    tiers: {
      1: 'bob|copf|konty|frufru|raszta|fonat|afro|undercut|fade|tupír|hullámos',
      2: 'lob|pixie|mullet|pompadour|buzz cut|crew cut|oldalválaszték|középválaszték|lófarok|bubi|dreadlock',
      3: 'francia fonat|holland fonat|halszálka fonat|parkettafonás|box braids|cornrows|twist|bantu knots|space buns|half-up|chignon',
      4: 'shag|wolf cut|butterfly cut|layered|feathered|curtain bangs|blunt cut|asymmetry|mohawk|faux hawk|flat top',
      5: 'quiff|slick back|side part|taper|high fade|low fade|skin fade|crop|caesar|bowl cut|curtains',
      6: 'perm|dauer|balayage|ombre|melír|szőkítés|wet look|beach waves|finger waves|victory rolls|pin curls',
      7: 'hime cut|jheri curl|hi-top fade|dovetail|rattail|skullet|comb over|ducktail|bouffant|beehive|pageboy'
    }
  },
  {
    id: 'kr3_jat_ekszer_fajta',
    group: 'jatekos',
    topicTag: 'Divat',
    prompt: 'Ékszertípus vagy divatos kiegészítő',
    hint: 'Pl. Nyaklánc, fülbevaló, karkötő, óra, napszemüveg',
    person: false,
    wikiHints: ['ékszer', 'kiegészítő', 'divat', 'óra'],
    enWikiHints: ['jewelry', 'fashion accessory', 'watch'],
    tiers: {
      1: 'nyaklánc|fülbevaló|karkötő|gyűrű|óra|napszemüveg|öv|sál|sapka|kalap|táska',
      2: 'bross|medál|choker|bokalánc|mandzsettagomb|nyakkendőtű|hajcsat|hajpánt|fejpánt|karika fülbevaló|gyöngysor',
      3: 'karperec|pecsétgyűrű|jeggyűrű|eljegyzési gyűrű|zsebóra|okosóra|pénztárca|kártyatartó|kesztyű|kendő|stóla',
      4: 'szemüveglánc|fülgyűrű|piercing|nyakék|karkötő-charm|kamelónia|hajtű|hajgumi|scrunchie|csokornyakkendő|nyakkendő',
      5: 'diadém|tiara|korona|karkötő-óra|kitűző|kulcstartó|táskadísz|pénzcsipesz|cigarettatárca|legyező|napernyő',
      6: 'cuff|signet|solitaire|eternity ring|tennis bracelet|locket|pendant|cameo|torc|armlet|ear cuff',
      7: 'chatelaine|fob chain|memento mori|filigrán|parure|demi-parure|rivière|sautoir|negligee|lavaliere|aigrette'
    }
  },
  {
    id: 'kr3_jat_tattoo_piercing',
    group: 'jatekos',
    topicTag: 'Divat',
    prompt: 'Népszerű tetoválásmotívum vagy szimbólum',
    hint: 'Pl. Iránytű, rózsa, farkas, horgony, hold',
    person: false,
    wikiHints: ['tetoválás', 'motívum', 'szimbólum', 'bőrművészet'],
    enWikiHints: ['tattoo motif', 'tattoo symbol', 'body art'],
    tiers: {
      1: 'rózsa|farkas|iránytű|horgony|hold|csillag|nap|szív|pillangó|koponya|sárkány',
      2: 'oroszlán|tigris|sas|bagoly|főnix|kígyó|korona|kereszt|angyalszárny|toll|végtelen jel',
      3: 'mandala|lótusz|álomfogó|homokóra|óra|fa|hegy|hullám|fenyő|szarvas|róka',
      4: 'medúza|polip|bálna|cápa|delfin|koi ponty|szamuráj|geisa|tőr|kard|pajzs',
      5: 'villám|szem|láng|gyémánt|kulcs|lakat|levél|gomb|gólya|fecske|kolibri',
      6: 'triskelion|ouroboros|valknut|yggdrasil|ankh|hamsa|yin-yang|om|fleur-de-lis|moth|beetle',
      7: 'memento mori|semicolon|unálome|ensó|torii|kintsugi|dagaz|vegvísir|triquetra|caduceus|hermész'
    }
  },
  {
    id: 'kr3_jat_utazasi_bakancslista',
    group: 'jatekos',
    topicTag: 'Utazás',
    prompt: 'Népszerű turisztikai úti cél vagy város',
    hint: 'Pl. Párizs, Tokió, New York, Bali, Róma',
    person: false,
    wikiHints: ['úti cél', 'város', 'turizmus', 'utazás'],
    enWikiHints: ['travel destination', 'tourist city', 'bucket list'],
    tiers: {
      1: 'Párizs|Tokió|New York|Róma|London|Barcelona|Budapest|Prága|Bécs|Amszterdam|Bali',
      2: 'Athén|Velence|Firenze|Milánó|Madrid|Lisszabon|Berlin|München|Isztambul|Dubaj|Bangkok',
      3: 'Sydney|Melbourne|Los Angeles|San Francisco|Las Vegas|Miami|Chicago|Rio de Janeiro|Buenos Aires|Mexikóváros|Kairó',
      4: 'Szingapúr|Hongkong|Szöul|Kiotó|Oszaka|Tajpej|Peking|Sanghaj|Mumbai|Delhi|Fokváros',
      5: 'Santorini|Mykonos|Málta|Dubrovnik|Split|Zürich|Genf|Stockholm|Koppenhága|Oslo|Reykjavík',
      6: 'Machu Picchu|Petra|Maldív-szigetek|Seychelle-szigetek|Bora Bora|Tahiti|Phuket|Krabi|Zanzibár|Mauritius|Tenerife',
      7: 'Svalbard|Patagónia|Lappföld|Azori-szigetek|Madeira|Faroe-szigetek|Socotra|Bhután|Ulaanbaatar|Tbiliszi|Szamarkand'
    }
  },
  {
    id: 'kr3_jat_strand_jatek',
    group: 'jatekos',
    topicTag: 'Szórakozás',
    prompt: 'Strandjáték vagy vízparti elfoglaltság',
    hint: 'Pl. Strandröplabda, frizbi, búvárkodás, homokvárépítés',
    person: false,
    wikiHints: ['strand', 'vízpart', 'nyár', 'játék'],
    enWikiHints: ['beach game', 'water activity', 'summer'],
    tiers: {
      1: 'strandröplabda|frizbi|homokvárépítés|úszás|napozás|búvárkodás|sznorkelezés|strandfoci|vízipisztoly|gumimatrac|tollaslabda',
      2: 'SUP|kajakozás|kenuzás|vízibicikli|szörfözés|kitesurf|jetski|vitorlázás|banánozás|vízilabda|strandtenisz',
      3: 'kagylógyűjtés|kődobálás|kacsaúsztatás|elásás a homokban|naplementenézés|piknik|olvasás|keresztrejtvény|kártyázás|zenehallgatás|labdázás',
      4: 'skimboard|bodyboard|wakeboard|parasailing|windsurf|evezés|horgászat|halászat|ugrálás hullámokon|víz alatti úszás|szaltó',
      5: 'petanque|bocsa|frescobol|spikeball|cornhole|kubb|kötélhúzás|futóverseny|akadálypálya|buborékfújás|sárkányeregetés',
      6: 'slackline|jóga a parton|futás a homokban|sziklaugrás|barlangúszás|bálnales|delfinles|katamarán|csónakázás|tutajozás|vízisí',
      7: 'foiling|wing foiling|e-foil|coasteering|apnoe|szabadmerülés|strandbirkózás|strandkézilabda|frisbee golf|mölkky|crossboccia'
    }
  },
  {
    id: 'kr3_jat_kerti_party',
    group: 'jatekos',
    topicTag: 'Szórakozás',
    prompt: 'Dolog, ami egy kerti sütögetésen vagy grillpartin van',
    hint: 'Pl. Faszenes grill, fáklya, nyugágy, hűtőtáska',
    person: false,
    wikiHints: ['kerti party', 'grill', 'sütögetés', 'nyár'],
    enWikiHints: ['garden party', 'barbecue', 'backyard'],
    tiers: {
      1: 'faszenes grill|grillrács|hűtőtáska|nyugágy|fáklya|bográcsozás|kolbász|steak|saláta|sör|limonádé',
      2: 'faszén|gyújtós|fogó|ecset|kötény|kerti asztal|kerti szék|napernyő|lampión|fényfüzér|hangszóró',
      3: 'jégkocka|pohár|tányér|evőeszköz|szalvéta|szemeteszsák|papírtörlő|szúnyogriasztó|pléd|párna|függőágy',
      4: 'nyárs|alufólia|fűszer|pác|ketchup|mustár|majonéz|BBQ szósz|kenyér|savanyúság|uborkasaláta',
      5: 'smoker|gázgrill|tűzrakó hely|székelygulyás|csirkeszárny|hamburgerhús|grill sajt|kukorica|cukkini|padlizsán|paprika',
      6: 'medence|trambulin|tollaslabda|frizbi|kártya|társasjáték|hintaszék|pavilon|teraszfűtő|jégvödör|csapos hordó',
      7: 'kamado grill|pellet grill|hőmérő|füstölőfa|gyújtókémény|szénkiszedő|drótkefe|sörpad|kültéri bár|citronella gyertya|párakapu'
    }
  },
  {
    id: 'kr3_jat_teli_szorakozas',
    group: 'jatekos',
    topicTag: 'Szórakozás',
    prompt: 'Téli szabadidős program vagy szórakozás',
    hint: 'Pl. Korcsolyázás, szánkózás, síelés, forralt borozás',
    person: false,
    wikiHints: ['tél', 'szabadidő', 'sport', 'havas program'],
    enWikiHints: ['winter activity', 'winter sports', 'snow'],
    tiers: {
      1: 'korcsolyázás|szánkózás|síelés|snowboardozás|hóemberépítés|hógolyózás|forralt borozás|szaunázás|termálfürdő|társasozás|filmest',
      2: 'jégkorong|sífutás|bobozás|hótalpazás|karácsonyi vásár|sütés|forró csoki|teázás|kandalló melletti olvasás|színház|mozi',
      3: 'jégfalmászás|síoktatás|műkorcsolya|curling|hómobilozás|kutyaszánozás|jégbarlang|sarkifény-nézés|jeges fürdőzés|téli túra|fotózás',
      4: 'szánkóverseny|hóangyal|igluépítés|hókunyhó|fáklyás felvonulás|adventi koszorúkészítés|mézeskalács-sütés|karácsonyfa-állítás|szilveszteri buli|tűzijáték|bowling',
      5: 'darts|biliárd|escape room|múzeumlátogatás|koncert|stand-up|kvízest|borbár|kézműves söröző|wellness hétvége|masszázs',
      6: 'sítúra|freeride|szánkópálya|jégdiszkó|téli horgászat|lékhorgászat|siklóernyőzés|lovasszán|forró fürdő|dézsafürdő|gőzfürdő',
      7: 'biatlon|síugrás|északi összetett|skeleton|szánkószám|speed skiing|snowkiting|ice cross|jégvitorlázás|fagyos szauna|téli kemping'
    }
  },
  {
    id: 'kr3_jat_esti_program',
    group: 'jatekos',
    topicTag: 'Szórakozás',
    prompt: 'Tipikus péntek esti kikapcsolódási forma',
    hint: 'Pl. Mozi, koncert, társasozás, vacsora, séta',
    person: false,
    wikiHints: ['este', 'program', 'szórakozás', 'kikapcsolódás'],
    enWikiHints: ['evening activity', 'night out', 'weekend plan'],
    tiers: {
      1: 'mozi|koncert|társasozás|vacsora|séta|buli|bár|kocsma|sorozatnézés|játékest|olvasás',
      2: 'színház|stand-up|bowling|biliárd|darts|karaoke|kvízest|étterem|borkóstoló|pizzázás|főzés',
      3: 'kiállítás|operaház|jazz klub|romkocsma|szabadulószoba|lézerharc|gokart|éjszakai fürdő|szauna|masszázs|edzés',
      4: 'hajókázás|kilátó|csillagnézés|tűzrakás|piknik|autózás|kávézás|cukrászda|kézműves sörözés|koktélozás|tánc',
      5: 'videójátékozás|LAN-party|pókerest|kártyázás|sakkozás|podcast-hallgatás|zenehallgatás|festés|rajzolás|barkácsolás|naplóírás',
      6: 'kültéri mozi|csendes diszkó|slam poetry|felolvasóest|könyvklub|improvizációs színház|cirkusz|varieté|kabaré|kaszinó|lótársaság',
      7: 'éjszakai túra|urban exploration|szellemvasút|detektívjáték|gyertyafényes vacsora|tetőbár|speakeasy|afterwork|gaming bár|retro árkád|flipper'
    }
  },
  {
    id: 'kr3_jat_szerepjatek_kaszt',
    group: 'jatekos',
    topicTag: 'Gaming',
    prompt: 'Klasszikus fantasy szerepjáték-kaszt vagy hőstípus',
    hint: 'Pl. Harcos, mágus, tolvaj, íjász, pap',
    person: false,
    wikiHints: ['szerepjáték', 'kaszt', 'fantasy', 'RPG'],
    enWikiHints: ['RPG class', 'fantasy archetype', 'character class'],
    tiers: {
      1: 'harcos|mágus|tolvaj|íjász|pap|paladin|bárd|druida|barbár|lovag|orgyilkos',
      2: 'varázsló|nekromanta|vándor|szerzetes|boszorkány|sámán|boszorkánymester|gladiátor|kalóz|kósza|gyógyító',
      3: 'alkimista|idéző|illuzionista|bájoló|tűzmágus|jégmágus|villámmágus|kardmester|szamuráj|nindzsa|zsoldos',
      4: 'lándzsás|pajzshordozó|berzerker|vérmágus|árnyéktáncos|csatamágus|inquisitor|templar|crusader|ranger|hunter',
      5: 'sorcerer|warlock|wizard|cleric|priest|monk|rogue|thief|assassin|minstrel|druid',
      6: 'artificer|mechanikus|mérnök|runemaster|geomancer|chronomancer|telepata|alakváltó|démonvadász|vámpírvadász|sárkánylovas',
      7: 'spellsword|battlemage|eldritch knight|arcane trickster|swashbuckler|cavalier|gunbreaker|dragoon|dark knight|red mage|blue mage'
    }
  },
  {
    id: 'kr3_jat_szuperhos_kellek',
    group: 'jatekos',
    topicTag: 'Képregény',
    prompt: 'Szuperhősök jellegzetes felszerelése vagy fegyvere',
    hint: 'Pl. Pajzs, pöröly, ostor, köpeny, páncél',
    person: false,
    wikiHints: ['szuperhős', 'fegyver', 'felszerelés', 'képregény'],
    enWikiHints: ['superhero gear', 'weapon', 'comic gadget'],
    tiers: {
      1: 'pajzs|pöröly|köpeny|páncél|ostor|íj|nyílvessző|karom|szigony|gyűrű|maszk',
      2: 'lasszó|bumeráng|fénykard|hálóvető|batarang|öv|csizma|kesztyű|szemüveg|sisak|sugárvető',
      3: 'ark-reaktor|repülő öltözet|láthatatlan repülő|batmobil|pókfonál|katana|kard|tőr|lándzsa|balta|pálca',
      4: 'vibránium pajzs|mjölnir|stormbreaker|igazság lasszója|zöld lámpás gyűrű|végtelen kesztyű|szérum|jetpack|szárnyak|robotkar|pajzsgenerátor',
      5: 'emp-gránát|füstgránát|csáklyapisztoly|hálópatron|lézerágyú|plazmapisztoly|gravitációs csizma|térkép|kommunikátor|nyomkövető|sisakrostély',
      6: 'kriptonit|nunchaku|bo-bot|sai|shuriken|tonfa|lánckorbács|kétélű kard|energiafegyver|nanotech ruha|szimbióta',
      7: 'cosmic rod|mother box|eye of agamotto|sling ring|cloak of levitation|necro-sword|ultimate nullifier|cosmic cube|soulsword|ebony blade|tactigon'
    }
  },
  {
    id: 'kr3_jat_vilagsztar_csapat',
    group: 'jatekos',
    topicTag: 'Zene',
    prompt: 'Híres zenei együttműködés vagy szólóelőadó kiegészítő műfaja',
    hint: 'Pl. Queen, Beatles, Metallica, Pink Floyd',
    person: false,
    wikiHints: ['zenekar', 'együttes', 'rock', 'pop'],
    enWikiHints: ['music band', 'rock band', 'group'],
    tiers: {
      1: 'Queen|The Beatles|Metallica|Pink Floyd|ABBA|AC/DC|Nirvana|Rolling Stones|Led Zeppelin|U2|Coldplay',
      2: 'Guns N\' Roses|Linkin Park|Red Hot Chili Peppers|Green Day|Blink-182|Foo Fighters|Radiohead|Muse|Arctic Monkeys|Imagine Dragons|Maroon 5',
      3: 'Black Sabbath|Iron Maiden|Megadeth|Slayer|System of a Down|Slipknot|Rammstein|Scorpions|Bon Jovi|Aerosmith|Van Halen',
      4: 'Depeche Mode|The Cure|The Smiths|Joy Division|New Order|Daft Punk|The Prodigy|Chemical Brothers|Gorillaz|Oasis|Blur',
      5: 'Deep Purple|The Who|The Doors|Fleetwood Mac|Eagles|Bee Gees|Boney M.|Modern Talking|Roxette|A-ha|Duran Duran',
      6: 'BTS|Blackpink|Twice|EXO|Stray Kids|Paramore|My Chemical Romance|Fall Out Boy|Panic! at the Disco|Twenty One Pilots|The Killers',
      7: 'Kraftwerk|Tame Impala|King Crimson|Yes|Genesis|Rush|Tool|Mastodon|Gojira|Opeth|Nightwish'
    }
  },
  {
    id: 'kr3_jat_karaoke_slager',
    group: 'jatekos',
    topicTag: 'Zene',
    prompt: 'Ismert karaoke-kedvenc dal',
    hint: 'Pl. Sweet Caroline, Mr. Brightside, Let It Go',
    person: false,
    wikiHints: ['karaoke', 'sláger', 'dal', 'zene'],
    enWikiHints: ['karaoke song', 'sing along', 'hit song'],
    tiers: {
      1: 'Sweet Caroline|Mr. Brightside|Let It Go|Bohemian Rhapsody|Don\'t Stop Believin\'|I Will Survive|Dancing Queen|Mamma Mia|My Way|Livin\' on a Prayer|Wannabe',
      2: 'Smells Like Teen Spirit|Wonderwall|Sweet Child O\' Mine|Eye of the Tiger|Total Eclipse of the Heart|Take On Me|Billie Jean|Thriller|Shake It Off|Bad Romance|Poker Face',
      3: 'I Want It That Way|Bye Bye Bye|Toxic|Baby One More Time|Umbrella|Single Ladies|Rolling in the Deep|Someone Like You|Shallow|Believer|Shape of You',
      4: 'Hey Jude|Imagine|Hotel California|Stairway to Heaven|Highway to Hell|Back in Black|Nothing Else Matters|Enter Sandman|Zombie|Creep|Seven Nation Army',
      5: 'YMCA|Macarena|Gangnam Style|Despacito|Call Me Maybe|Party Rock Anthem|Uptown Funk|Can\'t Stop the Feeling|Happy|Get Lucky|Blinding Lights',
      6: 'Africa|Hold the Line|Tainted Love|Girls Just Want to Have Fun|Time After Time|Sweet Dreams|Every Breath You Take|Careless Whisper|Wake Me Up Before You Go-Go|Freedom|Faith',
      7: 'Tequila|Summer Nights|Greased Lightnin\'|Defying Gravity|A Whole New World|Hakuna Matata|Be Prepared|Under the Sea|I Just Can\'t Wait to Be King|Reflection|How Far I\'ll Go'
    }
  },
  {
    id: 'kr3_jat_tv_reality_tipus',
    group: 'jatekos',
    topicTag: 'Sorozat',
    prompt: 'Tévéműsor- vagy szórakoztatóműsor-típus',
    hint: 'Pl. Kvízműsor, főzőshow, tehetségkutató, talkshow',
    person: false,
    wikiHints: ['tévéműsor', 'reality', 'tehetségkutató', 'show'],
    enWikiHints: ['TV show format', 'reality TV', 'game show'],
    tiers: {
      1: 'kvízműsor|főzőshow|tehetségkutató|talkshow|valóságshow|híradó|sportközvetítés|időjárás-jelentés|játékshow|zenei műsor|reggeli műsor',
      2: 'túlélőshow|társkereső műsor|átalakító show|kibeszélőshow|szatíra|kabaré|stand-up est|dokumentumsorozat|természetfilm|utazási műsor|életrajzi műsor',
      3: 'énekes verseny|táncos verseny|sütőverseny|divatshow|ingatlanos műsor|autós műsor|tudományos műsor|történelmi műsor|kulturális magazin|filmajánló|fogyókúrás show',
      4: 'szappanopera|sitcom|antológia|minisorozat|drámasorozat|krimi sorozat|orvosi sorozat|jogi sorozat|rendőrös sorozat|sci-fi sorozat|rajzfilmsorozat',
      5: 'rejtett kamerás show|kandidátus show|párkereső reality|celebrity reality|kalandreality|összeköltözős show|szigetes reality|hegymászós reality|kihívás show|szócsata|licitműsor',
      6: 'late night show|panelshow|roast|mockumentary|docudrama|webshow|podcast-műsor|élő közvetítés|gálaműsor|díjátadó|jótékonysági műsor',
      7: 'slow TV|variety show|infomercial|telethon|sketch show|puppet show|clip show|behind the scenes|making of|reunion|aftershow'
    }
  },
  {
    id: 'kr3_jat_reklammaskara_karakter',
    group: 'jatekos',
    topicTag: 'Kultúra',
    prompt: 'Ismert márka-kabalafigura vagy reklámarc',
    hint: 'Pl. Michelin-baba, Duracell-nyuszi, Tony a tigris',
    person: false,
    wikiHints: ['kabalafigura', 'reklám', 'márka', 'karakter'],
    enWikiHints: ['brand mascot', 'advertising character', 'icon'],
    tiers: {
      1: 'Michelin-baba|Duracell-nyuszi|Tony a tigris|Ronald McDonald|M&M\'s figurák|Nesquik-nyuszi|Haribo aranymaci|Hello Kitty|Pikachu|Mario|Sonic',
      2: 'Mr. Clean|KFC ezredes|Pringles bácsi|Chester Cheetah|Toucan Sam|Snap Crackle Pop|Kool-Aid Man|Pillsbury Doughboy|Jolly Green Giant|Mr. Peanut|Energizer-nyuszi',
      3: 'Geico gekkó|Aflac kacsa|Flo|Jake from State Farm|Red Bull rajzfilmfigurák|Milka lila tehén|Kinder tojás figura|Túró Rudi|Tibi csoki|Boci csoki|Pöttyös',
      4: 'Alza űrlény|Euronics figura|MediaMarkt figura|Vodafone figura|Telekom figura|OTP figura|K&H figura|SPAR figura|Lidl figura|Aldi figura|TESCO figura',
      5: 'Starbucks szirén|Lacoste krokodil|Polo ló|Ferrari ló|Jaguar|Puma|WWF panda|Twitter madár|Duolingo bagoly|Reddit űrlény|Discord Wumpus',
      6: 'Pepsiman|Noid|Grimace|Hamburglar|Birdie|Cap\'n Crunch|Count Chocula|Franken Berry|Boo Berry|Lucky a kobold|Sonny a madár',
      7: 'Clippy|Tux|Android robot|Octocat|Bison|Firefox róka|Chrome labda|Snuggly|Brawny|Vlasic gólya|Planters'
    }
  },
  {
    id: 'kr3_jat_buvesz_trukk',
    group: 'jatekos',
    topicTag: 'Szórakozás',
    prompt: 'Bűvész- vagy cirkuszi kellék, mutatvány',
    hint: 'Pl. Varázspálca, cilinder, kártyatrükk, akrobata',
    person: false,
    wikiHints: ['bűvész', 'cirkusz', 'mutatvány', 'trükk'],
    enWikiHints: ['magic trick', 'circus act', 'prop'],
    tiers: {
      1: 'varázspálca|cilinder|kártyatrükk|akrobata|zsonglőr|bohóc|nyúl a kalapból|kendő|kötéltáncos|légtornász|erőember',
      2: 'érmetrükk|kötéltrükk|kardnyelő|tűznyelő|tűzfújó|bűvészdoboz|tükör|kettéfűrészelés|levitáció|eltűnés|hipnózis',
      3: 'kártyapakli|dobókocka|pohár és golyó|karika|karikatrükk|galamb|kendőhúzás|buborék|bábu|hasbeszélő|gólyaláb',
      4: 'szabadulóművész|bilincs|lánc|széf|víztartály|guillotine|trambulin|trapéz|rúd|egyensúlyozás|monocikli',
      5: 'késdobáló|céltábla|gumiember|kígyóbűvölő|fáklya|buzogány|diabolo|poi|kristálygömb|szellem|mentalista',
      6: 'gondolatolvasás|kézügyesség|close-up magic|színpadi bűvészet|illúzió|árnyművészet|homokanimáció|lézershow|fényshow|ágyúember|halálgömb',
      7: 'palming|false shuffle|double lift|forced card|misdirection|thumb tip|flash paper|invisible thread|svengali deck|gimmick|escapology'
    }
  },
  {
    id: 'kr3_jat_fotel_gaming_setup',
    group: 'jatekos',
    topicTag: 'Gaming',
    prompt: 'Dolog, ami egy gamer asztalon vagy szobában van',
    hint: 'Pl. Mechanikus billentyűzet, LED-szalag, gamer szék',
    person: false,
    wikiHints: ['gaming', 'setup', 'gamer szoba', 'periféria'],
    enWikiHints: ['gaming setup', 'desk setup', 'PC peripherals'],
    tiers: {
      1: 'mechanikus billentyűzet|gamer egér|egérpad|monitor|fejhallgató|gamer szék|LED-szalag|mikrofon|kontroller|PC ház|hangszóró',
      2: 'második monitor|monitorállvány|webkamera|stream deck|bungee|fejtámla|lábtartó|asztali lámpa|pohártartó|fejhallgató-állvány|RGB ventilátor',
      3: 'játékplakát|figura|Funko Pop|polc|kábelrendező|hosszabbító|UPS|router|ethernet kábel|SSD|pendrive',
      4: 'VR-szemüveg|kormánykerék|pedál|joystick|flight stick|macro pad|DAC|erősítő|hangkártya|zöld háttér|ring light',
      5: 'energiaital|kávésbögre|vizespalack|szemcsepp|törlőkendő|sűrített levegő|csuklótámasz|szemüveg|sapka|pulóver|pléd',
      6: 'dupla monitor kar|állítható asztal|akusztikai panel|neon felirat|lávalámpa|nanoleaf|óra|naptár|szobanövény|jegyzetfüzet|toll',
      7: 'custom keycaps|coil cable|desk mat|audio interface|boom arm|pop filter|shock mount|capture card|kvm switch|usb hub|docking station'
    }
  },
  {
    id: 'kr3_jat_mobil_app_funkcio',
    group: 'jatekos',
    topicTag: 'Tech',
    prompt: 'Okostelefon-funkció vagy alkalmazástípus',
    hint: 'Pl. Zseblámpa, ébresztő, navigáció, kamera',
    person: false,
    wikiHints: ['okostelefon', 'app', 'funkció', 'technológia'],
    enWikiHints: ['smartphone feature', 'mobile app', 'utility'],
    tiers: {
      1: 'zseblámpa|ébresztő|navigáció|kamera|számológép|naptár|üzenetek|telefonálás|böngésző|zenelejátszó|időjárás',
      2: 'jegyzetek|hangrögzítő|fényképgaléria|térkép|stopper|időzítő|iránytű|e-mail|fájlkezelő|beállítások|alkalmazásbolt',
      3: 'közösségi média|banki app|ételfutár|jegyvásárlás|fordító|szótár|fitness app|lépésszámláló|alvásfigyelő|podcast|e-könyv olvasó',
      4: 'jelszókezelő|hitelesítő|VPN|QR-kód olvasó|dokumentumszkenner|távol-elérés|felhőtárhely|videóvágó|képszerkesztő|jegyzetelő|szokáskövető',
      5: 'NFC|Bluetooth|Wi-Fi hotspot|AirDrop|képernyőfelvétel|képernyőkép|sötét mód|ne zavarj|energiatakarékos mód|repülőgép mód|rezgés',
      6: 'arcfelismerés|ujjlenyomat-olvasó|hangasszisztens|okosotthon-vezérlő|kocsi-kulcs|digitális pénztárca|tömegközlekedési app|parkoló app|időpontfoglaló|receptapp|játék',
      7: 'vízmérték|mérőszalag|AR-mérés|OCR|eSIM|UWB|satellite SOS|emergency alert|screen time|focus mode|automation'
    }
  },
  {
    id: 'kr3_jat_social_media_kihivas',
    group: 'jatekos',
    topicTag: 'Internet',
    prompt: 'Internetes trend vagy közösségi médiás jelenség',
    hint: 'Pl. Viral videó, unboxing, lip-sync, timelapse',
    person: false,
    wikiHints: ['internet', 'közösségi média', 'trend', 'kihívás'],
    enWikiHints: ['internet trend', 'social media challenge', 'viral'],
    tiers: {
      1: 'viral videó|unboxing|lip-sync|timelapse|mém|kihívás|reakcióvideó|vlog|podcast|élő adás|prank',
      2: 'ASMR|haul|GRWM|OOTD|POV|tutorial|DIY|review|Q&A|storytime|mukbang',
      3: 'szelfi|boomeráng|GIF|matrica|filter|duett|stitch|remix|hashtag|szponzorált poszt|giveaway',
      4: 'mannequin challenge|ice bucket challenge|harlem shake|gangnam style|rickroll|flossing|bottle flip|dabbing|planking|cinnamon challenge|tánc-kihívás',
      5: 'transition videó|glow up|before and after|day in the life|room tour|house tour|what\'s in my bag|blind test|tier list|speedrun|paródia',
      6: 'clickbait|cancel culture|doomscrolling|shadowban|algorithm|influencer|content creator|micro-influencer|meme template|copypasta|ragebait',
      7: 'shitposting|lore|deep dive|iceberg chart|video essay|greenscreen|faceless channel|brainrot|npc stream|subway surfers gameplay|deinfluencing'
    }
  },
  {
    id: 'kr3_jat_film_dij',
    group: 'jatekos',
    topicTag: 'Film',
    prompt: 'Nemzetközi filmes díj vagy filmfesztivál',
    hint: 'Pl. Oscar-díj, Golden Globe, Cannes, Velence',
    person: false,
    wikiHints: ['filmdíj', 'filmfesztivál', 'mozi', 'díj'],
    enWikiHints: ['film award', 'film festival', 'cinema award'],
    tiers: {
      1: 'Oscar-díj|Golden Globe|Cannes-i filmfesztivál|Velencei filmfesztivál|BAFTA|Berlinalé|Emmy-díj|Arany Pálma|Arany Oroszlán|Arany Medve|Arany Málna',
      2: 'Sundance|Toronto|Karlovy Vary|Locarno|San Sebastián|SAG-díj|Critics\' Choice|Szaturnusz-díj|César-díj|Goya-díj|Európai Filmdíj',
      3: 'Grammy-díj|Tony-díj|Annie-díj|Independent Spirit|MTV Movie Award|People\'s Choice|Teen Choice|Kids\' Choice|Palm Springs|Tribeca|Telluride',
      4: 'Magyar Filmdíj|Kossuth-díj|Balázs Béla-díj|Róma|Pusan|Tokió|Sanghaj|Kairó|Mar del Plata|Tallinn|Szófia',
      5: 'Ezüst Medve|Ezüst Oroszlán|Zsűri díja|FIPRESCI|Camera d\'Or|Un Certain Regard|Grand Prix|Volpi Kupa|Arany Kagyló|Arany Leopárd|Kristály Glóbusz',
      6: 'David di Donatello|Lola|Bodil|Guldbagge|Robert|Amanda|Jussi|Ifta|AACTA|Genie|Canadian Screen',
      7: 'Ariel|Platino|Fénix|Sur|Kikito|Toulouse|Annecy|Sitges|Fantasia|Fantastic Fest|Rotterdam'
    }
  },
  {
    id: 'kr3_jat_fantasy_varazsleny',
    group: 'jatekos',
    topicTag: 'Fantasy',
    prompt: 'Fantasy könyvekben vagy játékokban szereplő lény',
    hint: 'Pl. Sárkány, tünde, törpe, ork, griff',
    person: false,
    wikiHints: ['fantasy', 'lény', 'szörny', 'mitológia'],
    enWikiHints: ['fantasy creature', 'mythical beast', 'monster'],
    tiers: {
      1: 'sárkány|tünde|törpe|ork|griff|egyszarvú|kentaur|sellő|tündér|troll|óriás',
      2: 'goblin|manó|kobold|főnix|pegazus|minotaurusz|medúza|küklópsz|szfinx|vámpír|vérfarkas',
      3: 'gnóm|hobbit|ent|lidérc|démon|angyal|golem|baziliszkusz|hidra|chiméra|manticore',
      4: 'kraken|leviathán|szirén|hárpia|gorgó|faun|szatír|nimfa|driád|szalamandra|baziliskusz',
      5: 'lich|ghoul|wraith|banshee|dullahan|kelpie|selkie|wendigo|kitsune|tengu|kappa',
      6: 'behemoth|tarrasque|mimic|beholder|mind flayer|owlbear|displacer beast|gelatinous cube|hobgoblin|bugbear|gnoll',
      7: 'cockatrice|wyvern|drake|lindworm|jabberwocky|bandersnatch|púka|brownie|boggart|nuckelavee|roc'
    }
  },
  {
    id: 'kr3_jat_asztali_szerepjatek_elem',
    group: 'jatekos',
    topicTag: 'Játék',
    prompt: 'Dolog, ami egy asztali szerepjátékhoz (pl. D&D) kell',
    hint: 'Pl. Dobókocka, hőslap, térkép, paraván',
    person: false,
    wikiHints: ['asztali szerepjáték', 'D&D', 'dobókocka', 'játék'],
    enWikiHints: ['tabletop RPG', 'D&D', 'RPG supplies'],
    tiers: {
      1: 'dobókocka|hőslap|térkép|paraván|ceruza|radír|szabálykönyv|jegyzetfüzet|miniatűr|bábu|tábla',
      2: 'd20|d6|d4|d8|d10|d12|százalékos kocka|kockatálca|kockatorony|kockazsák|filctoll',
      3: 'játékosok kézikönyve|kalandmester könyve|szörnyek könyve|kalandmodul|rácstérkép|hatszögletű térkép|jelölő|korong|kártya|varázslatkártya|tárgykártya',
      4: 'háttérzene|hangulatfény|gyertya|történet|karakterkép|előzménytörténet|világleírás|naptár|időmérő|homokóra|vázlatfüzet',
      5: 'chip|nasi|pizza|üdítő|kávé|tea|pohár|tányér|törlőkendő|mérőszalag|vonalzó',
      6: 'terep|vár|fa|fal|ajtó|láda|bútordarab|festék|ecset|ragasztó|alapzat',
      7: 'initiative tracker|condition ring|spell template|dry erase mat|binder|folder|index card|stat block|handout|prop|dice jail'
    }
  }
);
