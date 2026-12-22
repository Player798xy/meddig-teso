window.MEDDIG_CATEGORIES = window.MEDDIG_CATEGORIES || [];
window.MEDDIG_CATEGORIES.push(
  {
    id: 'kr3_jat_extrem_sport',
    group: 'jatekos',
    topicTag: 'Sport',
    prompt: 'Extrém vagy utcai sportág',
    hint: 'Pl. Gördeszkázás, szörfözés, sziklamászás, parkour',
    person: false,
    wikiHints: ['Extrém sport', 'Extrémsportok listája', 'Utcai sportok', 'X Games sportágak'],
    enWikiHints: ['Extreme sport', 'Street sports', 'Action sports'],
    tiers: {
      1: 'gördeszkázás|szörfözés|sziklamászás|parkour|bmx|snowboard|ejtőernyőzés|bungee jumping|fal mászás|roller',
      2: 'windszörf|kiteszörf|wakeboard|siklóernyőzés|búvárkodás|vadvízi evezés|hegyi kerékpározás|downhill|freestyle sí|bouldering',
      3: 'görkorcsolyázás|longboard|slackline|freerunning|sziklaugrás|barlangászat|jégmászás|base jumping|szárnyasruhás repülés|kajakozás',
      4: 'street workout|calisthenics|freestyle foci|freestyle kosár|pumptrack|dirt jump|motokrossz|triál|szupermoto|quad',
      5: 'bodyboard|skimsboard|stand up paddle|sup|wakeskate|flyboard|jet ski|szánkózás|bob|szkeleton',
      6: 'sandboarding|hegyi gördeszka|mountainboard|streetluge|hegyi rollerezés|via ferrata|canyoning|szurdoktúra|tájfutás|terepfutás',
      7: 'highlining|buildering|urban exploration|drifting|airsoft|paintball|lézerharc|eszközös síakrobatika|big air|slopestyle'
    }
  },
  {
    id: 'kr3_jat_sport_esemeny_vilag',
    group: 'jatekos',
    topicTag: 'Sport',
    prompt: 'Világhírű nemzetközi sportesemény vagy versenysorozat',
    hint: 'Pl. Tour de France, Super Bowl, Wimbledon',
    person: false,
    wikiHints: ['Nemzetközi sportesemények', 'Világbajnokságok', 'Grand Slam tenisztornák', 'Olimpiai játékok'],
    enWikiHints: ['International sports events', 'World championship', 'Major sporting events'],
    tiers: {
      1: 'Tour de France|Super Bowl|Wimbledon|Olimpia|Labdarúgó-világbajnokság|Bajnokok Ligája|Forma-1|NBA|Roland Garros|US Open',
      2: 'Australian Open|Európa-bajnokság|Európa-liga|Giro d’Italia|Vuelta a España|Téli olimpia|Paralimpia|Copa América|Stanley-kupa|World Series',
      3: 'Masters|The Open|PGA Championship|Ryder-kupa|Davis-kupa|Six Nations|Rugby Világkupa|MotoGP|Le Mans 24 órás|Dakar-rali',
      4: 'X Games|Ironman|Boston Marathon|New York Marathon|Diamond League|Vizes világbajnokság|Atlétikai világbajnokság|Kézilabda-világbajnokság|Kosárlabda-világbajnokság|Jégkorong-világbajnokság',
      5: 'Indianapolis 500|Daytona 500|Monaco Nagydíj|Négysáncverseny|Hármasugrás Gála|UFC|WrestleMania|Kentucky Derby|Ascot|Boat Race',
      6: 'America’s Cup|Volvo Ocean Race|Red Bull Air Race|Red Bull Cliff Diving|Párizs-Roubaix|Milánó-Sanremo|Tour of Flanders|La Vuelta|ATP Finals|WTA Finals',
      7: 'Commonwealth Games|Ázsia Játékok|Pánamerikai Játékok|Universiade|Invictus Games|World Games|Spartan Race|Ultra-Trail du Mont-Blanc|Vendée Globe|Badminton World Championships'
    }
  },
  {
    id: 'kr3_jat_edzoterem_gep',
    group: 'jatekos',
    topicTag: 'Sport',
    prompt: 'Edzőtermi gép vagy fitneszfelszerelés',
    hint: 'Pl. Futópad, fekvenyomó pad, kettlebell, csigás gép',
    person: false,
    wikiHints: ['Edzőtermi eszközök', 'Fitneszfelszerelés', 'Súlyzós edzés', 'Kardiógépek'],
    enWikiHints: ['Exercise equipment', 'Gym machine', 'Weight training'],
    tiers: {
      1: 'futópad|fekvenyomó pad|kettlebell|csigás gép|súlyzó|kézisúlyzó|szobakerékpár|elliptikus tréner|evezőpad|lábtológép',
      2: 'húzódzkodó rúd|tolódzkodó állvány|smith-gép|leg press|mellgép|tárogatógép|hátlehúzó|combhajlító gép|combfeszítő gép|vádligép',
      3: 'tárcsa|súlyzórúd|francia rúd|gimnasztikai labda|fitball|bosu labda|gumiszalag|trx|ugrálókötél|haspad',
      4: 'taposógép|lépcsőzőgép|airbike|assault bike|spinbike|kézi ergométer|sledge|edzőszán|farmer’s walk fogantyú|medicinlabda',
      5: 'plio box|ugródoboz|kézilabda állvány|hiperextenziós pad|scott-pad|guggolóállvány|power rack|cable crossover|peck deck|evezőgép',
      6: 'foam roller|henger|masszázspisztoly|edzőheveder|csuklószorító|térdbandázs|súlyemelő öv|kréta|magnézia|bicepszpad',
      7: 'landmine|trap bar|hex bar|battle rope|edzőkötél|paraletek|gyűrű|tolószán|ab wheel|hasgörgő'
    }
  },
  {
    id: 'kr3_jat_fitness_stilus',
    group: 'jatekos',
    topicTag: 'Sport',
    prompt: 'Csoportos fitnesz- vagy mozgásóra típus',
    hint: 'Pl. Pilates, spinning, zumba, crossfit, jóga',
    person: false,
    wikiHints: ['Csoportos órák', 'Fitnesz stílusok', 'Aerobik', 'Jóga típusok'],
    enWikiHints: ['Group fitness', 'Exercise class', 'Aerobics'],
    tiers: {
      1: 'pilates|spinning|zumba|crossfit|jóga|aerobik|kangoo|step aerobik|alakformáló|zsírégető',
      2: 'hiit|tabata|body pump|body combat|body balance|trx|köredzés|funkcionális edzés|gerinctorna|nyújtás',
      3: 'stretching|hatha jóga|vinyasa jóga|hot jóga|bikram jóga|power jóga|yin jóga|callanetics|aquafitnesz|vízi aerobik',
      4: 'kick-box aerobik|tae-bo|boxfit|dance aerobik|hip-hop fitnesz|latin aerobik|reggaeton fitnesz|rúdtánc|légtorna|aerial jóga',
      5: 'barre|balett fitnesz|port de bras|deepwork|iron body|strong by zumba|pound|bungee fitnesz|jumping fitnesz|trambulin edzés',
      6: 'boot camp|spartan edzés|calisthenics|mobility|fascia tréning|smr óra|medencefenék torna|kismama torna|szülés utáni torna|szenior torna',
      7: 'les mills|cxworx|grit|rpm|sh’bam|bodyattack|bodystep|bodyjam|core training|cardio kick'
    }
  },
  {
    id: 'kr3_jat_pop_dal_slager',
    group: 'jatekos',
    topicTag: 'Zene',
    prompt: 'Világhírű popdal vagy örökzöld sláger',
    hint: 'Pl. Bohemian Rhapsody, Shape of You, Thriller',
    person: false,
    wikiHints: ['Popslágerek', 'Örökzöld dalok', 'Billboard Hot 100', 'Popzene története'],
    enWikiHints: ['List of best-selling singles', 'Pop song', 'Hit single'],
    tiers: {
      1: 'Bohemian Rhapsody|Shape of You|Thriller|Billie Jean|Rolling in the Deep|Bad Guy|Blinding Lights|Despacito|Uptown Funk|Shake It Off',
      2: 'I Will Always Love You|My Heart Will Go On|Yesterday|Imagine|Let It Be|Hey Jude|Beat It|Smooth Criminal|Like a Virgin|Material Girl',
      3: 'Single Ladies|Halo|Crazy in Love|Poker Face|Bad Romance|Shallow|Firework|Roar|Teenage Dream|Dark Horse',
      4: 'Toxic|Baby One More Time|Oops I Did It Again|Blank Space|Anti-Hero|Cruel Summer|Levitating|Don’t Start Now|As It Was|Watermelon Sugar',
      5: 'Flowers|Wrecking Ball|Party in the USA|Sorry|Love Yourself|Baby|Call Me Maybe|Gangnam Style|Macarena|Mambo No 5',
      6: 'Dancing Queen|Mamma Mia|Take On Me|Wake Me Up|Levels|Titanium|We Found Love|Umbrella|Diamonds|Rehab',
      7: 'Stayin Alive|I Gotta Feeling|Happy|Can’t Stop the Feeling|Closer|Something Just Like This|Counting Stars|Viva La Vida|Clocks|Yellow'
    }
  },
  {
    id: 'kr3_jat_rock_dal_himnusz',
    group: 'jatekos',
    topicTag: 'Zene',
    prompt: 'Világhírű rock- vagy metálsláger',
    hint: 'Pl. Smoke on the Water, Smells Like Teen Spirit',
    person: false,
    wikiHints: ['Rockdalok', 'Metálhimnuszok', 'Klasszikus rock', 'Hard rock slágerek'],
    enWikiHints: ['Rock anthem', 'Hard rock songs', 'Heavy metal songs'],
    tiers: {
      1: 'Smoke on the Water|Smells Like Teen Spirit|Stairway to Heaven|Hotel California|Sweet Child O’ Mine|Enter Sandman|Nothing Else Matters|Back in Black|Highway to Hell|We Will Rock You',
      2: 'We Are the Champions|Another Brick in the Wall|Comfortably Numb|Wish You Were Here|Paranoid|Iron Man|Master of Puppets|One|Paint It Black|Satisfaction',
      3: 'Livin’ on a Prayer|It’s My Life|You Give Love a Bad Name|Welcome to the Jungle|November Rain|Paradise City|Thunderstruck|T.N.T.|Whole Lotta Love|Black Dog',
      4: 'Eye of the Tiger|Jump|Final Countdown|Rock You Like a Hurricane|Wind of Change|Numb|In the End|Crawling|Chop Suey|Toxicity',
      5: 'Killing in the Name|Seven Nation Army|Creep|Karma Police|Wonderwall|Don’t Look Back in Anger|Basket Case|Boulevard of Broken Dreams|Mr Brightside|Somebody Told Me',
      6: 'Du Hast|Sonne|Ich Will|Fear of the Dark|Run to the Hills|The Trooper|Raining Blood|Angel of Death|Walk|Cowboys from Hell',
      7: 'Everlong|The Pretender|Learn to Fly|Come As You Are|Lithium|Black Hole Sun|Schism|Lateralus|Crazy Train|Ace of Spades'
    }
  },
  {
    id: 'kr3_jat_elektronikus_dj',
    group: 'jatekos',
    topicTag: 'Zene',
    prompt: 'Ismert elektronikus zenei előadó vagy DJ',
    hint: 'Pl. David Guetta, Avicii, Daft Punk, Calvin Harris',
    person: false,
    wikiHints: ['DJ-k listája', 'Elektronikus zenei előadók', 'EDM előadók', 'House és techno DJ-k'],
    enWikiHints: ['List of DJs', 'Electronic music artists', 'EDM producers'],
    tiers: {
      1: 'David Guetta|Avicii|Daft Punk|Calvin Harris|Tiësto|Martin Garrix|Armin van Buuren|Skrillex|Marshmello|Kygo',
      2: 'Alan Walker|The Chainsmokers|Diplo|Major Lazer|Zedd|Hardwell|Dimitri Vegas|Like Mike|Afrojack|Steve Aoki',
      3: 'Deadmau5|Swedish House Mafia|Alesso|Axwell|Sebastian Ingrosso|Steve Angello|Nicky Romero|Don Diablo|Oliver Heldens|R3hab',
      4: 'Paul van Dyk|Ferry Corsten|Above & Beyond|ATB|Scooter|Bob Sinclar|Martin Solveig|Robin Schulz|Lost Frequencies|Sigala',
      5: 'Carl Cox|Richie Hawtin|Nina Kraviz|Charlotte de Witte|Amelie Lens|Boris Brejcha|Solomun|Fisher|Peggy Gou|Fred again',
      6: 'Disclosure|Flume|Rüfüs Du Sol|Odesza|Porter Robinson|Madeon|Illenium|Slander|Excision|Subtronics',
      7: 'The Prodigy|Chemical Brothers|Fatboy Slim|Moby|Jean-Michel Jarre|Vangelis|Kraftwerk|Aphex Twin|Boards of Canada|Bicep'
    }
  },
  {
    id: 'kr3_jat_boyband_girlband',
    group: 'jatekos',
    topicTag: 'Zene',
    prompt: 'Ismert popcsapat, fiú- vagy lányegyüttes',
    hint: 'Pl. BTS, Spice Girls, Backstreet Boys, ABBA',
    person: false,
    wikiHints: ['Fiúegyüttesek', 'Lányegyüttesek', 'Popcsapatok', 'K-pop bandák'],
    enWikiHints: ['Boy band', 'Girl group', 'Pop group'],
    tiers: {
      1: 'BTS|Spice Girls|Backstreet Boys|ABBA|One Direction|Blackpink|NSYNC|Destiny’s Child|Take That|Westlife',
      2: 'Pussycat Dolls|Little Mix|Fifth Harmony|Jonas Brothers|Big Time Rush|Boyzone|Blue|New Kids on the Block|TLC|Sugababes',
      3: 'Atomic Kitten|Girls Aloud|All Saints|S Club 7|Vengaboys|Aqua|Ace of Base|Boney M|Village People|Modern Talking',
      4: 'Twice|Red Velvet|EXO|Stray Kids|Seventeen|NewJeans|IVE|Aespa|TXT|Enhypen',
      5: 'The Wanted|5 Seconds of Summer|Why Don’t We|PrettyMuch|Now United|No Angels|Monrose|Las Ketchup|t.A.T.u.|Icona Pop',
      6: 'Haim|First Aid Kit|Bananarama|Wilson Phillips|En Vogue|Salt-N-Pepa|SWV|Cheetah Girls|Danity Kane|Dream',
      7: 'Boyz II Men|Jodeci|112|O-Town|98 Degrees|Hanson|Busted|McFly|East 17|Five'
    }
  },
  {
    id: 'kr3_jat_indie_alt_zenekar',
    group: 'jatekos',
    topicTag: 'Zene',
    prompt: 'Ismert indie, alternatív vagy pop-rock zenekar',
    hint: 'Pl. Arctic Monkeys, Coldplay, Imagine Dragons',
    person: false,
    wikiHints: ['Indie rock zenekarok', 'Alternatív rock', 'Pop-rock bandák', 'Britpop együttesek'],
    enWikiHints: ['Indie rock bands', 'Alternative rock bands', 'Pop rock bands'],
    tiers: {
      1: 'Arctic Monkeys|Coldplay|Imagine Dragons|OneRepublic|Maroon 5|Twenty One Pilots|The Killers|Radiohead|Oasis|Blur',
      2: 'Muse|Franz Ferdinand|The Strokes|The 1975|Tame Impala|Foster the People|Bastille|Kaleo|Kodaline|The Lumineers',
      3: 'Florence + the Machine|The xx|Alt-J|Glass Animals|Cage the Elephant|Vampire Weekend|MGMT|Phoenix|Two Door Cinema Club|Foals',
      4: 'Mumford & Sons|Of Monsters and Men|Vance Joy|Hozier|The Neighbourhood|Cigarettes After Sex|Beach House|Tears for Fears|The Cure|The Smiths',
      5: 'Arcade Fire|Interpol|Yeah Yeah Yeahs|Death Cab for Cutie|Modest Mouse|The Shins|Bon Iver|Fleet Foxes|Grizzly Bear|LCD Soundsystem',
      6: 'Mac DeMarco|Rex Orange County|Boy Pablo|Clairo|Wallows|Coin|Lany|Lauv|Bleachers|Walk the Moon',
      7: 'Pulp|Suede|The Libertines|Kasabian|Kaiser Chiefs|Editors|White Lies|Keane|Snow Patrol|Travis'
    }
  },
  {
    id: 'kr3_jat_zenei_esemeny_dij',
    group: 'jatekos',
    topicTag: 'Zene',
    prompt: 'Híres nemzetközi zenei díj vagy fesztiválhelyszín',
    hint: 'Pl. Grammy-díj, Coachella, Glastonbury',
    person: false,
    wikiHints: ['Zenei díjak', 'Zenei fesztiválok', 'Nemzetközi fesztiválok', 'Díjátadók'],
    enWikiHints: ['Music awards', 'Music festivals', 'Major concerts'],
    tiers: {
      1: 'Grammy-díj|Coachella|Glastonbury|Sziget Fesztivál|Tomorrowland|Eurovíziós Dalfesztivál|MTV VMA|Billboard Music Awards|American Music Awards|Brit Awards',
      2: 'Lollapalooza|Rock am Ring|Rock im Park|Wacken Open Air|Reading Festival|Leeds Festival|Burning Man|Ultra Music Festival|Woodstock|Sanremo',
      3: 'MTV EMA|Latin Grammy|Mercury Prize|Polar Music Prize|Ivor Novello|Juno Awards|ARIA Awards|Echo|Fonogram-díj|VOLT Fesztivál',
      4: 'Balaton Sound|EFOTT|Strand Fesztivál|Fishing on Orfű|Művészetek Völgye|Campus Fesztivál|Fezen|SZIN|Sziget|Exit Festival',
      5: 'Roskilde|Primavera Sound|Sonar|Open’er|Rock Werchter|Download Festival|Hellfest|Pukkelpop|Creamfields|EDC',
      6: 'Summer Sonic|Fuji Rock|SXSW|Austin City Limits|Bonnaroo|Governors Ball|Electric Forest|Mysteryland|Awakenings|Time Warp',
      7: 'Montreux Jazz Festival|Newport Folk Festival|Salzburgi Ünnepi Játékok|BBC Proms|Royal Albert Hall|Madison Square Garden|Red Rocks|O2 Arena|Wembley Stadion|Carnegie Hall'
    }
  },
  {
    id: 'kr3_jat_zenei_hangzas_elem',
    group: 'jatekos',
    topicTag: 'Zene',
    prompt: 'Könnyűzenei vagy stúdiós fogalom',
    hint: 'Pl. Refrén, szóló, remix, beat, akkord',
    person: false,
    wikiHints: ['Zenei fogalmak', 'Hangszerelés', 'Stúdiótechnika', 'Dal szerkezete'],
    enWikiHints: ['Musical terminology', 'Audio engineering', 'Song structure'],
    tiers: {
      1: 'refrén|szóló|remix|beat|akkord|ritmus|dallam|tempó|basszus|verze',
      2: 'intro|outro|bridge|híd|hangnem|hangszín|dinamika|bpm|drop|loop',
      3: 'sample|szintetizátor|effekt|torzító|reverb|echo|delay|autotune|vokál|háttérvokál',
      4: 'keverés|mixing|mastering|ekvalizer|eq|kompresszor|limiter|fade out|fade in|panoráma',
      5: 'akusztika|mikrofon|keverőpult|fejhallgató|hangkártya|daw|midi|szekvenszer|sampler|doBgép',
      6: 'arpeggio|ostinato|syncopa|szinkópa|triola|poliritmia|harmónia|disszonancia|moduláció|kadencia',
      7: 'sidechain|gain|clipping|headroom|phase|fázis|bitráta|mintavételi frekvencia|sztereó|monó'
    }
  },
  {
    id: 'kr3_jat_tanc_modern',
    group: 'jatekos',
    topicTag: 'Zene',
    prompt: 'Modern táncstílus vagy társastánc',
    hint: 'Pl. Hip-hop, salsa, tangó, breakdance, keringő',
    person: false,
    wikiHints: ['Táncstílusok', 'Társastáncok', 'Utcai táncok', 'Latin táncok'],
    enWikiHints: ['List of dance styles', 'Ballroom dance', 'Street dance'],
    tiers: {
      1: 'hip-hop|salsa|tangó|breakdance|keringő|bécsi keringő|angolkeringő|cha-cha-cha|rumba|samba',
      2: 'bachata|kizomba|jive|pasodoble|foxtrott|quickstep|slowfox|rock and roll|boogie-woogie|swing',
      3: 'lindy hop|charleston|twist|disco|house|locking|popping|krumping|waacking|vogue',
      4: 'kortárs tánc|modern balett|jazz tánc|showtánc|rúdtánc|flamenco|hastánc|bollywood|k-pop tánc|twerk',
      5: 'shuffle|cutting shapes|tektok|electro dance|tutting|freezing|powermove|b-boying|b-girling|toprock',
      6: 'merengue|mambo|reggeaton|dembow|zouk|forró|lambada|cumbia|polka|csárdás',
      7: 'tap dance|sztepptánc|ír sztepp|kánkán|menuett|mazurka|gavotte|bourrée|sarabande|capoeira'
    }
  },
  {
    id: 'kr3_jat_divatmarka_luxus',
    group: 'jatekos',
    topicTag: 'Divat',
    prompt: 'Világhírű luxus divatház vagy parfümmárka',
    hint: 'Pl. Gucci, Prada, Louis Vuitton, Chanel',
    person: false,
    wikiHints: ['Luxusmárkák', 'Divatházak', 'Parfümmárkák', 'Haute couture'],
    enWikiHints: ['Luxury fashion house', 'Haute couture', 'Perfume brands'],
    tiers: {
      1: 'Gucci|Prada|Louis Vuitton|Chanel|Dior|Versace|Armani|Dolce & Gabbana|Burberry|Balenciaga',
      2: 'Saint Laurent|YSL|Fendi|Givenchy|Hermès|Valentino|Calvin Klein|Tommy Hilfiger|Ralph Lauren|Hugo Boss',
      3: 'Michael Kors|Coach|Kate Spade|Marc Jacobs|Tom Ford|Alexander McQueen|Bottega Veneta|Celine|Loewe|Miu Miu',
      4: 'BVLGARI|Cartier|Tiffany & Co|Van Cleef & Arpels|Jimmy Choo|Christian Louboutin|Manolo Blahnik|Salvatore Ferragamo|Tod’s|Moschino',
      5: 'Off-White|Jacquemus|Kenzo|Issey Miyake|Yohji Yamamoto|Comme des Garçons|Maison Margiela|Rick Owens|Acne Studios|Balmain',
      6: 'Guerlain|Jo Malone|Creed|Byredo|Diptyque|Maison Francis Kurkdjian|Jean Paul Gaultier|Paco Rabanne|Carolina Herrera|Lancôme',
      7: 'Brunello Cucinelli|Loro Piana|Zegna|Brioni|Max Mara|Etro|Missoni|Dsquared2|Roberto Cavalli|Moncler'
    }
  },
  {
    id: 'kr3_jat_sportmarka',
    group: 'jatekos',
    topicTag: 'Divat',
    prompt: 'Ismert sportruha- vagy sportcipőmárka',
    hint: 'Pl. Nike, Adidas, Puma, New Balance, Under Armour',
    person: false,
    wikiHints: ['Sportmárkák', 'Sportcipő márkák', 'Sportszergyártók', 'Utcai ruházat'],
    enWikiHints: ['Sportswear brands', 'Athletic shoe brands', 'Sports equipment manufacturers'],
    tiers: {
      1: 'Nike|Adidas|Puma|New Balance|Under Armour|Reebok|Asics|Converse|Vans|Jordan',
      2: 'Fila|Kappa|Umbro|Lotto|Diadora|Champion|Ellesse|Hummel|Joma|Mizuno',
      3: 'The North Face|Patagonia|Columbia|Salomon|Helly Hansen|Jack Wolfskin|Mammut|Arc’teryx|Merrell|Timberland',
      4: 'Skechers|Crocs|Saucony|Brooks|Hoka|On Running|Altra|La Sportiva|Scarpa|Lowa',
      5: 'Lululemon|Gymshark|Fabletics|Alo Yoga|MyProtein|Everlast|Venum|Rival|Title|Fairtex',
      6: 'Speedo|Arena|Tyr|Billabong|Quiksilver|Roxy|Rip Curl|O’Neill|Volcom|Hurley',
      7: 'Wilson|Head|Babolat|Yonex|Butterfly|Rossignol|Atomic|Head Ski|Fischer|Burton'
    }
  },
  {
    id: 'kr3_jat_ora_ekszer_marka',
    group: 'jatekos',
    topicTag: 'Divat',
    prompt: 'Híres karóra- vagy ékszermárka',
    hint: 'Pl. Rolex, Casio, Omega, Tiffany, Swarovski',
    person: false,
    wikiHints: ['Óramárkák', 'Svájci óragyártók', 'Ékszermárkák', 'Luxusórák'],
    enWikiHints: ['Watch brands', 'Swiss watchmakers', 'Jewelry brands'],
    tiers: {
      1: 'Rolex|Casio|Omega|Tiffany|Swarovski|Pandora|Seiko|Cartier|Tag Heuer|Tissot',
      2: 'Patek Philippe|Audemars Piguet|Breitling|Longines|Swatch|Fossil|Michael Kors|Daniel Wellington|Citizen|Orient',
      3: 'Hublot|IWC|Jaeger-LeCoultre|Vacheron Constantin|Blancpain|Zenith|Tudor|Panerai|Chopard|Piaget',
      4: 'G-Shock|Garmin|Apple Watch|Samsung Watch|Suunto|Polar|Timex|Bulova|Hamilton|Rado',
      5: 'Mido|Certina|Oris|Nomos|Junghans|Grand Seiko|Frederique Constant|Maurice Lacroix|Baume & Mercier|Bell & Ross',
      6: 'Bvlgari|Van Cleef & Arpels|Harry Winston|Graff|Buccellati|Mikimoto|Chaumet|Boucheron|Messika|APM Monaco',
      7: 'Thomas Sabo|Tous|Frey Wille|David Yurman|Mejuri|Gorjana|Kendra Scott|Alex and Ani|Breguet|Doxa'
    }
  },
  {
    id: 'kr3_jat_auto_szuperauto',
    group: 'jatekos',
    topicTag: 'Autók',
    prompt: 'Ismert sportkocsi-, luxus- vagy szuperautómárka',
    hint: 'Pl. Ferrari, Lamborghini, Porsche, Bugatti',
    person: false,
    wikiHints: ['Sportautómárkák', 'Szuperautók', 'Luxusautók', 'Autógyártók listája'],
    enWikiHints: ['Supercar manufacturers', 'Luxury car brands', 'Sports car brands'],
    tiers: {
      1: 'Ferrari|Lamborghini|Porsche|Bugatti|Aston Martin|Maserati|McLaren|Rolls-Royce|Bentley|Mercedes-AMG',
      2: 'BMW M|Audi RS|Jaguar|Lotus|Alfa Romeo|Corvette|Mustang|Dodge|Pagani|Koenigsegg',
      3: 'Maybach|Tesla|Lucid|Rimac|Polestar|Genesis|Lexus|Infiniti|Acura|Cadillac',
      4: 'Alpine|Abarth|Cupra|Brabus|Mansory|Ruf|Singer|Hennessey|SSC|Zenvo',
      5: 'W Motors|De Tomaso|TVR|Caterham|Morgan|Ariel|Ginetta|Spyker|Wiesmann|Donkervoort',
      6: 'Saleen|Noble|Gumpert|Apollo|Czinger|Gordon Murray|Pininfarina|Italdesign|Zagato|Touring Superleggera',
      7: 'Dallara|Radical|KTM X-Bow|BAC|Karma|Fisker|Rivan|VinFast|Nio|Xpeng'
    }
  },
  {
    id: 'kr3_jat_motor_marka',
    group: 'jatekos',
    topicTag: 'Autók',
    prompt: 'Ismert motorkerékpár-márka',
    hint: 'Pl. Harley-Davidson, Yamaha, Ducati, Kawasaki',
    person: false,
    wikiHints: ['Motorkerékpár-márkák', 'Motorgyártók', 'Robogómárkák', 'Chopper márkák'],
    enWikiHints: ['Motorcycle manufacturers', 'List of motorcycle brands', 'Scooter brands'],
    tiers: {
      1: 'Harley-Davidson|Yamaha|Ducati|Kawasaki|Honda|Suzuki|BMW Motorrad|KTM|Aprilia|Triumph',
      2: 'Vespa|Piaggio|Husqvarna|Royal Enfield|Indian|MV Agusta|Moto Guzzi|Beta|GasGas|Bajaj',
      3: 'Kymco|SYM|CFMOTO|Benelli|Bimota|Energica|Zero Motorcycles|Can-Am|Polaris|Ural',
      4: 'Simson|Jawa|MZ|Pannónia|Romet|Danuvia|Csepel|Babetta|Rigás|Verhovina',
      5: 'Sherco|TM Racing|Fantic|SWM|Rieju|Derbi|Gilera|Malaguti|MBK|Italjet',
      6: 'Norton|BSA|Brough Superior|Vincent|Matchless|AJS|Buell|Boss Hoss|Victory|Arch',
      7: 'MTT|Confederate|Curtiss|LiveWire|Damon|Cake|Sur-Ron|Talaria|NIU|Super Soco'
    }
  },
  {
    id: 'kr3_jat_tech_termek',
    group: 'jatekos',
    topicTag: 'Tech',
    prompt: 'Ismert tech kütyü, okoseszköz vagy termékvonal',
    hint: 'Pl. iPhone, PlayStation, Kindle, AirPods',
    person: false,
    wikiHints: ['Okoseszközök', 'Szórakoztatóelektronika', 'Okostelefonok', 'Játékkonzolok'],
    enWikiHints: ['Consumer electronics', 'Smart device', 'Product line'],
    tiers: {
      1: 'iPhone|PlayStation|Kindle|AirPods|iPad|MacBook|Apple Watch|Xbox|Nintendo Switch|Galaxy',
      2: 'Pixel|Surface|GoPro|Roomba|Alexa|Echo|Chromecast|Fire TV|Steam Deck|Meta Quest',
      3: 'HomePod|AirTag|Apple TV|Galaxy Watch|Galaxy Buds|Pixel Watch|Pixel Buds|Sonos|Bose|JBL',
      4: 'Oculus|PlayStation VR|Raspberry Pi|Arduino|DJI Mavic|DJI Mini|Insta360|Garmin|Fitbit|Whoop',
      5: 'ReMarkable|Kobo|PocketBook|Oura Ring|Ray-Ban Meta|Vision Pro|Galaxy Fold|Galaxy Flip|ThinkPad|Dell XPS',
      6: 'ROG Ally|Legion Go|Analogue Pocket|Flipper Zero|Framework|Fairphone|Nothing Phone|OnePlus|Xiaomi|Huawei',
      7: 'Elgato Stream Deck|YubiKey|Ledger|Trezor|Tile|SmartTag|Philips Hue|Nanoleaf|Ring|Nest'
    }
  },
  {
    id: 'kr3_jat_szoftver_program',
    group: 'jatekos',
    topicTag: 'Tech',
    prompt: 'Ismert számítógépes szoftver vagy böngésző',
    hint: 'Pl. Photoshop, Excel, Chrome, Discord, Spotify',
    person: false,
    wikiHints: ['Számítógépes programok', 'Webböngészők', 'Irodai szoftverek', 'Képszerkesztők'],
    enWikiHints: ['List of software', 'Web browser', 'Productivity software'],
    tiers: {
      1: 'Photoshop|Excel|Chrome|Discord|Spotify|Word|PowerPoint|Firefox|Safari|Edge',
      2: 'Illustrator|Premiere Pro|After Effects|VLC|WinRAR|7-Zip|Zoom|Teams|Slack|Skype',
      3: 'Notepad++|VS Code|Sublime Text|GIMP|Blender|Audacity|OBS Studio|Steam|Epic Games|Torrent',
      4: 'AutoCAD|SolidWorks|Figma|Canva|Notion|Trello|Evernote|OneNote|Outlook|Thunderbird',
      5: 'Opera|Brave|Vivaldi|Tor Browser|DuckDuckGo|Lightroom|InDesign|DaVinci Resolve|Sony Vegas|FL Studio',
      6: 'Ableton Live|Logic Pro|Pro Tools|Reaper|CorelDRAW|Inkscape|Krita|Unity|Unreal Engine|Godot',
      7: 'Git|Docker|Postman|Wireshark|PuTTY|FileZilla|TeamViewer|AnyDesk|VirtualBox|VMware'
    }
  },
  {
    id: 'kr3_jat_operacios_rendszer',
    group: 'jatekos',
    topicTag: 'Tech',
    prompt: 'Operációs rendszer, felhőszolgáltatás vagy platform',
    hint: 'Pl. Windows, Android, Linux, iOS, iCloud',
    person: false,
    wikiHints: ['Operációs rendszerek', 'Felhőszolgáltatások', 'Linux disztribúciók', 'Mobilplatformok'],
    enWikiHints: ['Operating system', 'Cloud storage', 'Computing platform'],
    tiers: {
      1: 'Windows|Android|Linux|iOS|iCloud|macOS|Google Drive|Dropbox|OneDrive|ChromeOS',
      2: 'Ubuntu|Debian|Fedora|iPadOS|watchOS|tvOS|Windows 10|Windows 11|Windows XP|Windows 7',
      3: 'Arch Linux|Linux Mint|Kali Linux|CentOS|Red Hat|openSUSE|AWS|Azure|Google Cloud|Firebase',
      4: 'Symbian|BlackBerry OS|Windows Phone|HarmonyOS|HyperOS|One UI|OxygenOS|MIUI|FreeBSD|Unix',
      5: 'DOS|MS-DOS|Solaris|AIX|Haiku|ReactOS|Tails|Pop!_OS|Manjaro|Zorin OS',
      6: 'Oracle Cloud|IBM Cloud|DigitalOcean|Heroku|Vercel|Netlify|Cloudflare|Box|Mega|pCloud',
      7: 'Nextcloud|OwnCloud|Backblaze|Wasabi|Synology|Qnap|Proxmox|ESXi|Kubernetes|OpenShift'
    }
  },
  {
    id: 'kr3_jat_emoji_kategoria',
    group: 'jatekos',
    topicTag: 'Internet',
    prompt: 'Ismert internetes tartalomtípus vagy formátum',
    hint: 'Pl. Mém, GIF, Reels, podcast, vlog',
    person: false,
    wikiHints: ['Internetes kultúra', 'Tartalomformátumok', 'Közösségi média formátumok', 'Mémek'],
    enWikiHints: ['Internet meme', 'Digital content', 'Online media format'],
    tiers: {
      1: 'mém|GIF|Reels|podcast|vlog|blog|stream|Shorts|TikTok|sztori',
      2: 'story|poszt|bejegyzés|komment|videó|livestream|élő adás|hírlevél|infografika|kvíz',
      3: 'tutorial|oktatóvideó|unboxing|reakcióvideó|prank|kihívás|challenge|haul|q&a|interjú',
      4: 'review|teszt|kritika|tier list|top 10|összefoglaló|dokumentumfilm|videóesszé|gameplay|walkthrough',
      5: 'let’s play|speedrun|asmr|mukbang|grwm|get ready with me|pov|skit|paródia|mashup',
      6: 'copypasta|greentext|thread|szál|ama|ask me anything|wiki|fórum|szavazás|poll',
      7: 'carousel|karusszel|boomerang|duet|stitch|live|premiere|trailers|teaser|bts'
    }
  }
);
window.MEDDIG_CATEGORIES.push(
  {
    id: 'kr3_jat_social_media_fogalom',
    group: 'jatekos',
    topicTag: 'Internet',
    prompt: 'Közösségi médiás kifejezés vagy funkció',
    hint: 'Pl. Hashtag, like, történet, algoritmus, követő',
    person: false,
    wikiHints: ['Közösségi média', 'Internetes szleng', 'Online közösségek', 'Influencer kultúra'],
    enWikiHints: ['Social media', 'Social networking', 'Internet slang'],
    tiers: {
      1: 'hashtag|like|történet|algoritmus|követő|lájk|megosztás|komment|profil|üzenet',
      2: 'dm|privát üzenet|feed|hírfolyam|bio|avatár|profilkép|tag|jelölés|követés',
      3: 'unfollow|kikövetés|tiltás|block|jelentés|report|mentés|bookmark|repost|retweet',
      4: 'virális|trending|felkapott|fyp|for you page|reach|elérés|engagement|elköteleződés|impression',
      5: 'shadowban|cringe|cancel culture|troll|bot|kamuprofil|fake news|clickbait|kattintásvadászat|spoiler',
      6: 'influencer|tartalomgyártó|szponzoráció|affiliált|merch|collab|együttműködés|ratio|doxxing|phishing',
      7: 'ghosting|catfish|finsta|lurker|mutual|stan|simp|clout|fomo|doomscrolling'
    }
  },
  {
    id: 'kr3_jat_youtube_mufaj',
    group: 'jatekos',
    topicTag: 'Internet',
    prompt: 'Népszerű YouTube- vagy TikTok-videóműfaj',
    hint: 'Pl. Unboxing, reakcióvideó, vlog, tutorial',
    person: false,
    wikiHints: ['YouTube műfajok', 'TikTok trendek', 'Videós formátumok', 'Tartalomgyártás'],
    enWikiHints: ['YouTube genres', 'Video blogging', 'Online video format'],
    tiers: {
      1: 'unboxing|reakcióvideó|vlog|tutorial|gameplay|prank|kihívás|top 10|teszt|főzős videó',
      2: 'sminkes videó|haul|routine|reggeli rutin|esti rutin|q&a|interjú|podcast|videóklip|paródia',
      3: 'asmr|mukbang|grwm|storytime|day in the life|egy napom|szobatúra|room tour|lakástúra|house tour',
      4: 'what i eat in a day|diy|barkácsolás|felújítás|átalakítás|makeover|life hack|trükkök|kísérlet|tudományos videó',
      5: 'utazós vlog|travel vlog|booktube|könyves videó|filmajánló|kritika|elemzés|videóesszé|true crime|rejtély',
      6: 'speedrun|let’s play|livestream|összefoglaló|compilation|válogatás|fail videó|tier list|reakció|duet',
      7: 'study with me|clean with me|pack with me|shop with me|lookbook|outfit check|ootd|blind test|tier ranking|iceberg'
    }
  },
  {
    id: 'kr3_jat_webshop_szolgaltatas',
    group: 'jatekos',
    topicTag: 'Internet',
    prompt: 'Ismert nemzetközi webshop vagy digitális áruház',
    hint: 'Pl. Amazon, eBay, AliExpress, Steam, Zalando',
    person: false,
    wikiHints: ['Webáruházak', 'E-kereskedelem', 'Digitális áruházak', 'Online piacterek'],
    enWikiHints: ['Online marketplace', 'E-commerce website', 'Digital distribution'],
    tiers: {
      1: 'Amazon|eBay|AliExpress|Steam|Zalando|Shein|Temu|Alza|eMAG|Apple App Store',
      2: 'Google Play|PlayStation Store|Xbox Store|Nintendo eShop|Epic Games Store|Wish|About You|Asos|Etsy|Vinted',
      3: 'Shopify|IKEA|Decathlon|MediaMarkt|Notino|Douglas|Sephora|Zooplus|Book Depository|Libri',
      4: 'Best Buy|Walmart|Target|Alibaba|Taobao|Rakuten|Mercado Libre|Allegro|Otto|Shopee',
      5: 'GOG|Humble Bundle|Itch.io|Origin|EA App|Ubisoft Connect|Battle.net|Rockstar Store|Fanatical|Green Man Gaming',
      6: 'StockX|GOAT|Farfetch|Net-a-Porter|SSENSE|Yoox|Vestiaire Collective|Depop|Poshmark|Mercari',
      7: 'Bandcamp|Beatsport|iTunes|Kindle Store|Audible|Kobo Store|Gumroad|Patreon|Fiverr|Upwork'
    }
  },
  {
    id: 'kr3_jat_szalloda_utazas_app',
    group: 'jatekos',
    topicTag: 'Utazás',
    prompt: 'Utazással vagy szállással kapcsolatos márka, app',
    hint: 'Pl. Booking, Airbnb, Ryanair, Wizz Air, Google Maps',
    person: false,
    wikiHints: ['Utazási alkalmazások', 'Légitársaságok', 'Szállásfoglaló oldalak', 'Navigációs appok'],
    enWikiHints: ['Travel website', 'Online travel agency', 'Navigation app'],
    tiers: {
      1: 'Booking|Airbnb|Ryanair|Wizz Air|Google Maps|Waze|Uber|Bolt|TripAdvisor|Skyscanner',
      2: 'Expedia|Hotels.com|Trivago|Agoda|Szallas.hu|EasyJet|Lufthansa|KLM|Air France|Emirates',
      3: 'Qatar Airways|Turkish Airlines|British Airways|Delta|United|FlixBus|BlaBlaCar|InterRail|Eurail|Rome2Rio',
      4: 'Google Flights|Kayak|Momondo|Kiwi|Flightradar24|FlightAware|Apple Maps|Here WeGo|Maps.me|Sygic',
      5: 'Marriott|Hilton|Hyatt|Accor|Ibis|Novotel|Four Seasons|Ritz-Carlton|Sheraton|Radisson',
      6: 'Hostelworld|Couchsurfing|Vrbo|HomeAway|GetYourGuide|Viator|Klook|Tiqets|Headout|Polarsteps',
      7: 'Revolut|Wise|Splitwise|PackPoint|TripIt|LoungeBuddy|Priority Pass|XE Currency|AllTrails|Komoot'
    }
  },
  {
    id: 'kr3_jat_gyorsetterem_lanc',
    group: 'jatekos',
    topicTag: 'Étel',
    prompt: 'Világhírű gyorsétterem- vagy kávézólánc',
    hint: 'Pl. McDonald\'s, KFC, Starbucks, Subway, Burger King',
    person: false,
    wikiHints: ['Gyorsétteremláncok', 'Kávézóláncok', 'Amerikai étteremláncok', 'Nemzetközi vendéglátás'],
    enWikiHints: ['Fast food restaurant', 'Coffeehouse chain', 'Restaurant chain'],
    tiers: {
      1: "McDonald's|KFC|Starbucks|Subway|Burger King|Pizza Hut|Domino's|Wendy's|Taco Bell|Dunkin' Donuts",
      2: 'Costa Coffee|Papa John’s|Popeyes|Five Guys|Chipotle|Panda Express|In-N-Out|Shake Shack|Hardee’s|Carl’s Jr',
      3: 'Krispy Kreme|Baskin-Robbins|Dairy Queen|Arby’s|Sonic|Jack in the Box|Little Caesars|Nando’s|Qdoba|Nordsee',
      4: 'Tim Hortons|Pret A Manger|Caffé Nero|Coffeeheaven|Vapiano|Bellozzo|Padthai Wokbar|Zing Burger|Simon’s Burger|Bamba Marha',
      5: 'Wagamama|Yoshinoya|Jollibee|Sbarro|Auntie Anne’s|Cinnabon|Jamba Juice|Smoothie King|Cold Stone|Ben & Jerry’s',
      6: 'Panera Bread|White Castle|Checkers|Rally’s|Wingstop|Buffalo Wild Wings|Hooters|TGI Fridays|Applebee’s|Chili’s',
      7: 'Greggs|Leon|Itsu|Gail’s|Paul|Brioche Dorée|Quick|Hesburger|Max Burgers|Supermac’s'
    }
  },
  {
    id: 'kr3_jat_csoki_edesseg_marka',
    group: 'jatekos',
    topicTag: 'Étel',
    prompt: 'Nemzetközi csokoládé- vagy édességmárka',
    hint: 'Pl. Milka, Snickers, Haribo, Oreo, Kinder',
    person: false,
    wikiHints: ['Csokoládémárkák', 'Édességgyártók', 'Cukorkamárkák', 'Kekszmárkák'],
    enWikiHints: ['Chocolate brands', 'Confectionery brands', 'Candy brands'],
    tiers: {
      1: 'Milka|Snickers|Haribo|Oreo|Kinder|Mars|Twix|KitKat|M&M’s|Lindt',
      2: 'Ferrero Rocher|Raffaello|Toblerone|Bounty|Skittles|Mentos|Tic Tac|Chupa Chups|Trolli|Ritter Sport',
      3: 'Cadbury|Hershey’s|Reese’s|Nutella|Balaton|Sport szelet|Túró Rudi|Boci|Tibi|Negro',
      4: 'Pilóta|Győri Édes|Duna Kavics|Francia Drazsé|Macskanyelv|Szamos|Stühmer|Merci|Toffifee|Hanuta',
      5: 'Knoppers|Duplo|Maltesers|Smarties|Lion|Aero|Crunch|Butterfinger|Baby Ruth|PayDay',
      6: 'Starburst|Jolly Rancher|Sour Patch Kids|Swedish Fish|Nerds|Airheads|Pezz|Gushers|Fruit Roll-Ups|Jelly Belly',
      7: 'Ghirardelli|Godiva|Neuhaus|Guylian|Valrhona|Cote d’Or|Fazer|Marabou|Freia|Anthon Berg'
    }
  },
  {
    id: 'kr3_jat_gabonapehely_reggeli',
    group: 'jatekos',
    topicTag: 'Étel',
    prompt: 'Reggeli étel, péksütemény vagy édes kenhető krém',
    hint: 'Pl. Palacsinta, gofri, croissant, Nutella',
    person: false,
    wikiHints: ['Reggeli ételek', 'Péksütemények', 'Gabonapelyhek', 'Édes reggelik'],
    enWikiHints: ['Breakfast foods', 'Pastry', 'Breakfast cereal'],
    tiers: {
      1: 'palacsinta|gofri|croissant|Nutella|zabkása|müzli|gabonapehely|kakaós csiga|kalács|lekvár',
      2: 'fánk|muffin|briós|bagel|pirítós|bundás kenyér|tejbegríz|tejberizs|granola|méz',
      3: 'amerikai palacsinta|pain au chocolat|fahéjas csiga|túrós batyu|almás pite|dióscsiga|mákos tekercs|kuglóf|szuflé|francia pirítós',
      4: 'mogyoróvaj|pisztáciakrém|lotus biscoff krém|marmalade|almaszósz|juharszirup|karamellszósz|túrógombóc|császármorzsa|smarni',
      5: 'churros|beignet|scone|crumpet|english muffin|hash brown|kukoricapehely|cornflakes|choco krispies|nesquik',
      6: 'smoothie bowl|acai bowl|chia puding|overnight oats|joghurttál|gyümölcssaláta|túrós palacsinta|szalagos fánk|kürtőskalács|perec',
      7: 'shakshuka|eggs benedict|omlett|rántotta|tükörtojás|krémsajt|ricotta|mascarpone|kakaóvaj|datolyaszirup'
    }
  },
  {
    id: 'kr3_jat_koktel_klasszikus',
    group: 'jatekos',
    topicTag: 'Ital',
    prompt: 'Ismert koktél vagy mocktail',
    hint: 'Pl. Mojito, Aperol Spritz, Piña Colada, Margarita',
    person: false,
    wikiHints: ['Koktélok listája', 'IBA hivatalos koktélok', 'Mocktailok', 'Báritalok'],
    enWikiHints: ['List of cocktails', 'Mocktail', 'Mixed drink'],
    tiers: {
      1: 'Mojito|Aperol Spritz|Piña Colada|Margarita|Cosmopolitan|Sex on the Beach|Long Island Iced Tea|Cuba Libre|Gin-tonic|Bloody Mary',
      2: 'Daiquiri|Caipirinha|Tequila Sunrise|Mai Tai|Espresso Martini|Negroni|Old Fashioned|Manhattan|Whiskey Sour|Moscow Mule',
      3: 'Mimosa|Bellini|Kir Royale|Hugó|Pimms Cup|Dark ’n’ Stormy|Tom Collins|John Collins|French 75|Dry Martini',
      4: 'Vodka Martini|Dirty Martini|White Russian|Black Russian|B-52|Irish Coffee|Blue Lagoon|Blue Hawaii|Hurricane|Zombie',
      5: 'Pornstar Martini|Amaretto Sour|Paloma|Mezcalita|Boulevardier|Sazerac|Mint Julep|Singapore Sling|Sidecar|Aviation',
      6: 'Virgin Mojito|Shirley Temple|Arnold Palmer|Roy Rogers|Virgin Mary|Nojito|Safe Sex on the Beach|Bora Bora|Cinderella|Agua Fresca',
      7: 'Vesper|Corpse Reviver|Paper Plane|Last Word|Naked and Famous|Clover Club|Penicillin|Bee’s Knees|Bramble|Painkiller'
    }
  },
  {
    id: 'kr3_jat_tea_kave_ital',
    group: 'jatekos',
    topicTag: 'Ital',
    prompt: 'Kávékülönlegesség vagy hideg kávés, teás ital',
    hint: 'Pl. Espresso, cappuccino, matcha, jegeskávé',
    person: false,
    wikiHints: ['Kávéitalok', 'Tea típusok', 'Jeges italok', 'Barista italok'],
    enWikiHints: ['List of coffee drinks', 'Tea types', 'Iced coffee'],
    tiers: {
      1: 'espresso|cappuccino|matcha|jegeskávé|latte|americano|macchiato|chai|jegestea|kakaó',
      2: 'flat white|cortado|ristretto|lungo|mocha|frappuccino|cold brew|iced latte|zöld tea|fekete tea',
      3: 'affogato|irish coffee|melange|bécsi kávé|török kávé|görög frappé|dalgona|matcha latte|chai latte|bubble tea',
      4: 'boba tea|earl grey|kamillatea|borsmentatea|csipkebogyótea|gyümölcstea|fehér tea|oolong tea|pu-erh tea|rooibos',
      5: 'yerba mate|hibiszkusztea|jázkmin tea|darjeeling|assam|ceylon|sencha|gyokuro|genmaicha|hojicha',
      6: 'nitro cold brew|espresso tonic|dirty chai|golden milk|kurkuma latte|cékla latte|pumpkin spice latte|peppermint mocha|caramel macchiato|viennoise',
      7: 'doppio|caffè crema|caffè breve|red eye|black eye|mazagran|café au lait|café con leche|bica|galão'
    }
  },
  {
    id: 'kr3_jat_kulfoldi_desszert',
    group: 'jatekos',
    topicTag: 'Étel',
    prompt: 'Híres külföldi desszert vagy édesség',
    hint: 'Pl. Tiramisu, baklava, churros, crème brûlée',
    person: false,
    wikiHints: ['Desszertek listája', 'Híres sütemények', 'Olasz desszertek', 'Francia cukrászat'],
    enWikiHints: ['List of desserts', 'French pastry', 'Italian dessert'],
    tiers: {
      1: 'tiramisu|baklava|churros|crème brûlée|panna cotta|macaron|brownie|cheesecake|muffin|donut',
      2: 'profiterol|éclair|mille-feuille|tarte tatin|cannoli|gelato|pavlova|trifle|crumble|strudel',
      3: 'sachertorte|feketeerdő torta|red velvet|banoffee pie|key lime pie|pecan pie|pumpkin pie|apple pie|cinnamon roll|kulfi',
      4: 'mochi|dorayaki|taiyaki|dango|gulab jamun|jalebi|rasgulla|lokum|halva|knafeh',
      5: 'pastéis de nata|tres leches|flan|dulce de leche|alfajores|brigadeiro|beijinho|malasada|lamington|nanaimo bar',
      6: 'soufflé|clafoutis|madeleine|financier|canelé|paris-brest|st honoré|opera torta|mont blanc|galette des rois',
      7: 'cassata|zabaglione|semifreddo|affogato|zeppole|sfogliatella|panettone|pandoro|colomba|crostata'
    }
  },
  {
    id: 'kr3_jat_sushi_azsiai_etel',
    group: 'jatekos',
    topicTag: 'Étel',
    prompt: 'Népszerű ázsiai étel vagy fogás',
    hint: 'Pl. Sushi, ramen, pad thai, pho, gyoza',
    person: false,
    wikiHints: ['Ázsiai konyha', 'Japán ételek', 'Thai ételek', 'Kínai ételek'],
    enWikiHints: ['Asian cuisine', 'Japanese cuisine', 'Thai cuisine'],
    tiers: {
      1: 'sushi|ramen|pad thai|pho|gyoza|tavaszi tekercs|maki|nigiri|sashimi|curry',
      2: 'udon|soba|tempura|teriyaki|bibimbap|kimchi|fried rice|sült tészta|wonton|dim sum',
      3: 'bao|banh mi|tom yum|tom kha|green curry|red curry|massaman|satay|nasi goreng|mie goreng',
      4: 'tikka masala|butter chicken|biryani|naan|samosa|pakora|tandoori|dal|paneer|korma',
      5: 'takoyaki|okonomiyaki|katsu|tonkatsu|donburi|onigiri|yakitori|sukiyaki|shabu-shabu|miso leves',
      6: 'tteokbokki|bulgogi|samgyeopsal|japchae|jajangmyeon|kimbap|hot pot|pekingi kacsa|kung pao|mapo tofu',
      7: 'char siu|chow mein|lo mein|laksa|rendang|hainanese chicken|gimbap|omurice|yaki udon|edamame'
    }
  },
  {
    id: 'kr3_jat_mexikoi_etel',
    group: 'jatekos',
    topicTag: 'Étel',
    prompt: 'Mexikói vagy dél-amerikai étel, fogás',
    hint: 'Pl. Taco, burrito, quesadilla, guacamole, nachos',
    person: false,
    wikiHints: ['Mexikói konyha', 'Dél-amerikai ételek', 'Tex-Mex', 'Latin-amerikai fogások'],
    enWikiHints: ['Mexican cuisine', 'Tex-Mex', 'South American cuisine'],
    tiers: {
      1: 'taco|burrito|quesadilla|guacamole|nachos|fajita|enchilada|salsa|churros|tortilla',
      2: 'chili con carne|empanada|tamale|ceviche|chimichanga|tostada|elote|pico de gallo|flauta|taquito',
      3: 'pozole|menudo|mole|carnitas|al pastor|barbacoa|carne asada|huevos rancheros|chilaquiles|birria',
      4: 'arepa|feijoada|pão de queijo|asado|chimichurri|coxinha|moqueca|lomo saltado|papas rellenas|anticucho',
      5: 'gordita|sope|huarache|tlacoyo|tlayuda|cochinita pibil|aguachile|michelada|horchata|agua fresca',
      6: 'pabellón criollo|cachapa|tequeño|salteña|humita|locro|milanesa|choripán|alfajor|dulce de leche',
      7: 'chile relleno|esquites|nopales|frijoles charros|arroz rojo|taco al carbón|taco de pescado|pupusa|baleada|gallo pinto'
    }
  },
  {
    id: 'kr3_jat_olasz_etel',
    group: 'jatekos',
    topicTag: 'Étel',
    prompt: 'Olasz étel, előétel vagy fogás',
    hint: 'Pl. Lasagna, rizottó, bruschetta, tiramisu, carbonara',
    person: false,
    wikiHints: ['Olasz konyha', 'Tésztaételek', 'Olasz előételek', 'Pizza fajták'],
    enWikiHints: ['Italian cuisine', 'List of Italian dishes', 'Pasta'],
    tiers: {
      1: 'lasagna|rizottó|bruschetta|tiramisu|carbonara|pizza|bolognai|spagetti|gnocchi|ravioli',
      2: 'tortellini|tagliatelle|fettuccine|penne|focaccia|caprese|prosciutto|carpaccio|minestrone|pesto',
      3: 'arrabbiata|amatriciana|cacio e pepe|aglio e olio|puttanesca|alfredo|margherita|quattro formaggi|diavola|calzone',
      4: 'arancini|supplì|vitello tonnato|bresaola|burrata|stracciatella|osso buco|saltimbocca|piccata|parmigiana',
      5: 'polenta|frittata|insalata mista|panini|piadina|grissini|taralli|ciabatta|panna cotta|cannoli',
      6: 'ribollita|pappa al pomodoro|panzanella|bagna cauda|caponata|scampi|fritto misto|cozze|vongole|bistecca alla fiorentina',
      7: 'orecchiette|trofie|pappardelle|bucatini|paccheri|rigatoni|farfalle|fusilli|orzo|maltagliati'
    }
  },
  {
    id: 'kr3_jat_grill_bbq_etel',
    group: 'jatekos',
    topicTag: 'Étel',
    prompt: 'Grillezett vagy kerti sütögetős étel, kellék',
    hint: 'Pl. Hamburger, hot dog, saslik, grillkolbász',
    person: false,
    wikiHints: ['Grillezés', 'Barbecue', 'Kerti sütögetés', 'Grillételek'],
    enWikiHints: ['Barbecue', 'Grilling', 'Cookout'],
    tiers: {
      1: 'hamburger|hot dog|saslik|grillkolbász|steak|tarja|csirkeszárny|csirkemell|nyárs|szalonna',
      2: 'fasírt|burgerpogácsa|oldalas|borda|pulykamell|halfilé|lazac|rák|kukorica|cukkini',
      3: 'padlizsán|paprika|hagyma|gomba|camembert|halloumi|sajt|grillsajt|tofu|seitan',
      4: 'grillzöldség|héjában sült krumpli|fóliás burgonya|kenyér|bagett|pita|tortilla|bruschetta|bbq szósz|ketchup',
      5: 'mustár|majonéz|chimichurri|fűszervaj|pác|faszén|brikett|gyújtós|grillrács|fogó',
      6: 'hőmérő|ecset|kötény|alufólia|nyársrúd|grilltálca|füstölőfa|kéménygyújtó|gázgrill|faszenes grill',
      7: 'pulled pork|brisket|szegy|burnt ends|coleslaw|káposztasaláta|mac and cheese|cornbread|kukoricakenyér|baked beans'
    }
  },
  {
    id: 'kr3_jat_party_snack',
    group: 'jatekos',
    topicTag: 'Étel',
    prompt: 'Házibulis nasi vagy mártogatós fogás',
    hint: 'Pl. Nachos, popcorn, ropi, olívabogyó, sajttál',
    person: false,
    wikiHints: ['Rágcsálnivalók', 'Mártogatósok', 'Partifalatkák', 'Finger food'],
    enWikiHints: ['Snack food', 'Dip (food)', 'Hors d’oeuvre'],
    tiers: {
      1: 'nachos|popcorn|ropi|olívabogyó|sajttál|chips|perec|mogyoró|pisztácia|kréker',
      2: 'guacamole|salsa|hummusz|tzatziki|sajtszósz|tejfölös mártogatós|sonkás tekercs|szendvics|mini pizza|pogácsa',
      3: 'sajtos rúd|sajtos tallér|puffasztott rizs|kukorica chips|taco|tortilla|kaviárkrém|padlizsánkrém|körözött|tojáskrém',
      4: 'tonhalkrém|avokádókrém|fokhagymás mártogatós|zöldfűszeres krém|cheddar szósz|baba ghanoush|pesto|tapenade|kesudió|mandula',
      5: 'dió|tökmag|napraforgómag|szotyi|pörkölt kukorica|wasabis borsó|chilis mogyoró|aszalt áfonya|mazsola|szőlő',
      6: 'mozarella golyó|mini fasírt|csirkefalat|nuggets|hagymakarika|sajtrudacska|jalapeño poppers|bruschetta|crostini|grissini',
      7: 'antipasti|felvágott tál|prosciutto|szalámi|kolbászkarika|savanyú uborka|gyöngyhagyma|pepperóni|kapribogyó|articsóka'
    }
  },
  {
    id: 'kr3_jat_fagylalt_tipus',
    group: 'jatekos',
    topicTag: 'Étel',
    prompt: 'Fagylalt- vagy édességkülönlegesség típusa',
    hint: 'Pl. Gelato, szorbet, parfé, fagylaltkehely',
    person: false,
    wikiHints: ['Fagylalt fajták', 'Jeges desszertek', 'Jégkrémek', 'Olasz fagylalt'],
    enWikiHints: ['Ice cream varieties', 'Frozen dessert', 'Gelato'],
    tiers: {
      1: 'gelato|szorbet|parfé|fagylaltkehely|tölcséres fagyi|pálcikás jégkrém|csavaros fagyi|gombócos fagyi|jégkrém|fagyitorta',
      2: 'frozen yogurt|froyo|banana split|sundae|milkshake|turmix|affogato|granita|jégkása|magnum',
      3: 'cornetto|kaktusz jégkrém|twister|calippo|solero|ben & jerry’s|häagen-dazs|carte d’or|szendvics jégkrém|csokibevonatos',
      4: 'semifreddo|cassata|spagettifagyi|tekert fagyi|rolled ice cream|taiyaki fagyi|mochi fagyi|macaron fagyi|profiterol fagyi|soft serve',
      5: 'kulfi|dondurma|halo-halo|bingsu|shaved ice|snow cone|kakigori|baobing|falooda|bastani',
      6: 'bombe glacée|baked alaska|vacherin|dame blanche|peach melba|poire belle hélène|spumoni|tartufo|zuccotto|granita al caffè',
      7: 'fagylaltszódás|ice cream float|root beer float|coke float|custard|frozen custard|vegan gelato|cukormentes fagyi|protein fagyi|nitrogen fagyi'
    }
  },
  {
    id: 'kr3_jat_halloween_elem',
    group: 'jatekos',
    topicTag: 'Ünnep',
    prompt: 'Halloweenhez vagy farsanghoz kapcsolódó dolog, jelmez',
    hint: 'Pl. Tök lámpás, vámpír, szellem, boszorkány',
    person: false,
    wikiHints: ['Halloween', 'Farsang', 'Jelmezek', 'Halloween szimbólumok'],
    enWikiHints: ['Halloween', 'Halloween costume', 'Jack-o’-lantern'],
    tiers: {
      1: 'töklámpás|vámpír|szellem|boszorkány|csontváz|zombi|múmia|ördög|denevér|fekete macska',
      2: 'pókháló|pók|koponya|kaszás|szuperhős|kalóz|hercegnő|tündér|bohóc|maszk',
      3: 'seprű|üst|varázspálca|köpeny|művér|cukorka|csoki|trick or treat|csokit vagy csalunk|kísértetház',
      4: 'farkasember|frankenstein|drakula|fantom|gótikus|álarc|paróka|smink|jelmezbál|busójárás',
      5: 'busó|fánk|konfetti|szerpentin|kiszebáb|téltemetés|karnevál|velencei álarc|dominó|harlekin',
      6: 'pierrot|columbina|madárijesztő|sírkövek|sír|temető|telihold|bagoly|holló|varjú',
      7: 'samhain|mindenszentek|halottak napja|día de los muertos|cukorkoponya|baba vudu|szellemidézés|ouija tábla|tarot kártya|kristálygömb'
    }
  },
  {
    id: 'kr3_jat_karacsony_szokas',
    group: 'jatekos',
    topicTag: 'Ünnep',
    prompt: 'Karácsonyi szimbólum, hagyomány vagy dísz',
    hint: 'Pl. Fenyőfa, angyal, hógömb, adventi koszorú',
    person: false,
    wikiHints: ['Karácsony', 'Karácsonyi szokások', 'Adventi hagyományok', 'Karácsonyfadíszek'],
    enWikiHints: ['Christmas traditions', 'Christmas decoration', 'Advent'],
    tiers: {
      1: 'fenyőfa|angyal|hógömb|adventi koszorú|karácsonyfa|mikulás|télapó|rénszarvas|szánkó|ajándék',
      2: 'gömbdísz|csillagszóró|girland|boadísz|csúcsdísz|betlehem|hóember|harang|gyertya|koszorú',
      3: 'szaloncukor|mézeskalács|bejgli|halászlé|töltött káposzta|forralt bor|fagyöngy|magyal|karácsonyi pulóver|kandalló',
      4: 'zokni|adventi naptár|luca széke|lucázás|betlehemezés|regölés|pásztorjáték|éjféli mise|szenteste|karácsonyi vásár',
      5: 'karácsonyi dal|csendes éj|mennyből az angyal|kiskarácsony|diótörő|hópelyhek|jégcsap|égősor|fényfüzér|szalag',
      6: 'csomagolópapír|masni|kártya|üdvözlőlap|jászol|háromkirályok|bárány|szamár|csillag|krampusz',
      7: 'vízkereszt|szilveszter|újév|angyalka|jézuskavárás|ostya|fokhagyma|dió|alma|máktészta'
    }
  },
  {
    id: 'kr3_jat_szuletesnap_elem',
    group: 'jatekos',
    topicTag: 'Ünnep',
    prompt: 'Születésnapi vagy házibuli kellék',
    hint: 'Pl. Lufi, konfetti, torta, gyertya, ajándék',
    person: false,
    wikiHints: ['Születésnap', 'Partikellékek', 'Házibuli', 'Dekoráció'],
    enWikiHints: ['Birthday party', 'Party supplies', 'Celebration'],
    tiers: {
      1: 'lufi|konfetti|torta|gyertya|ajándék|csákó|szerpentin|pezsgő|pohár|tányér',
      2: 'szalvéta|masni|csomagolópapír|üdvözlőlap|virág|zászlófüzér|girland|héliumos lufi|piñata|csillagszóró',
      3: 'meghívó|tűzijáték|tortatűzijáték|party sip|duda|maszk|szemüveg|fotósarok|polaroid|zene',
      4: 'hangszóró|dj pult|diszkógömb|fényfüzér|neonfény|jégkocka|jégvödör|shaker|szívószál|papírpohár',
      5: 'keverőpálca|italadagoló|sörpong|partyjáték|kártya|társasjáték|karaoke|mikrofon|ajándéktasak|címke',
      6: 'tortavágó|tortakés|tortalapát|tortaállvány|muffintartó|terítő|futó|székmasni|LED gyertya|konfettiágyú',
      7: 'bubbles|buborékfújó|glow stick|világító karkötő|party popper|tortadísz|cukorgyöngy|marcipán|számgyertya|tortatál'
    }
  },
  {
    id: 'kr3_jat_vidampark_elem',
    group: 'jatekos',
    topicTag: 'Szórakozás',
    prompt: 'Vidámparki attrakció vagy fesztiválélmény',
    hint: 'Pl. Hullámvasút, óriáskerék, dodzsem, céllövölde',
    person: false,
    wikiHints: ['Vidámpark', 'Hullámvasút', 'Vidámparki játékok', 'Vurstli'],
    enWikiHints: ['Amusement park', 'Roller coaster', 'Fairground ride'],
    tiers: {
      1: 'hullámvasút|óriáskerék|dodzsem|céllövölde|körhinta|szellemvasút|vattacukor|elvarázsolt kastély|tükörlabirintus|trambulin',
      2: 'szabadesés torony|ringlispíl|breakdance|kalózhajó|hintahajó|kacsahorgászat|erőmérő|dobálós játék|lufipukkasztás|búcsú',
      3: 'vizes hullámvasút|log flume|rapids|rafting|kísértetház|horrorház|4d mozi|szimulátor|vr élmény|gokart',
      4: 'fényshow|tűzijáték|lézershow|cirkusz|artista|zsonglőr|bohóc|bűvész|kötéltáncos|mutatványos',
      5: 'kültéri koncert|nagyszínpad|party sátor|kemping|food truck|kürtőskalács|lángos|fánk|popcorn|perec',
      6: 'sétálóutca|vásár|szuvenírbolt|fotópont|sminksarok|henna|csillámtetkó|hajfonás|karszalag|belépő',
      7: 'gyorsítópálya|fast pass|invertált hullámvasút|fa hullámvasút|dark ride|spinning coaster|bungee|katapult|slingshot|zip line'
    }
  },
  {
    id: 'kr3_jat_szabaduloszoba_tema',
    group: 'jatekos',
    topicTag: 'Szórakozás',
    prompt: 'Népszerű szabadulószoba- vagy nyomozós téma',
    hint: 'Pl. Bankrablás, kísértetház, börtönszökés, kalózhajó',
    person: false,
    wikiHints: ['Szabadulószoba', 'Logikai játékok', 'Nyomozós játékok', 'Témák'],
    enWikiHints: ['Escape room', 'Mystery game', 'Puzzle room'],
    tiers: {
      1: 'bankrablás|kísértetház|börtönszökés|kalózhajó|gyilkosság|zombi apokalipszis|bomba hatástalanítás|titkos labor|varázslóiskola|egyiptomi piramis',
      2: 'elátkozott kastély|őrült tudós|pszichiátria|kórház|bunker|tengeralattjáró|űrhajó|űrállomás|időutazás|dzsungel',
      3: 'kincskeresés|múzeumrablás|műkincstolvaj|maffia|speakeasy|detektíviroda|sherlock holmes|kémjátszma|hidegháború|csernobil',
      4: 'vámpírvadászat|vérfarkas|boszorkánykunyhó|szellemváros|elmegyógyintézet|metró|vonat|orient expressz|repülőgép|hajótörés',
      5: 'cyberpunk|hacker|mátrix|virtuális valóság|alvilág|pokol|tündérvilág|csodaország|alice|jumanji',
      6: 'sarkvidéki bázis|barlang|bánya|vulkanikus sziget|atlantisz|maja templom|azték arany|szamuráj|ninja|vikingsír',
      7: 'voodoo|sámán|alkimista|szabadkőműves|illuminátus|templomos lovagok|da vinci kód|középkori várbörtön|kínzókamra|harci zóna'
    }
  }
);
