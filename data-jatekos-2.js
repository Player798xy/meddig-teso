(function (root) {
  root.MEDDIG_CATEGORIES = root.MEDDIG_CATEGORIES || [];
  root.MEDDIG_CATEGORIES.push(
    {
      id: 'jat_90es_film',
      group: 'jatekos',
      topicTag: 'film',
      harder: true,
      prompt: '90-es évekbeli film',
      hint: 'Pl. 1990 és 1999 között bemutatott nagyjátékfilm',
      person: false,
      tiers: {
        1: 'Titanic|Forrest Gump|Mátrix|Jurassic Park|Az oroszlánkirály',
        2: 'Ponyvaregény|A remény rabjai|Harcosok klubja|Reszkessetek, betörők!|Schindler listája|Hetedik',
        3: 'A bárányok hallgatnak|Terminátor 2|Ryan közlegény megmentése|A rettenthetetlen|Toy Story|Halálsoron|Good Will Hunting',
        4: 'Nagymenők|Fargo|A nagy Lebowski|Truman Show|Hatodik érzék|Amerikai szépség|Trainspotting|Közönséges bűnözők',
        5: 'A függetlenség napja|Men in Black|Ötödik elem|Szemtől szemben|Casino|12 majom|Aladdin|A szépség és a szörnyeteg|Mulan',
        6: 'Idétlen időkig|Sztárom a párom|Micsoda nő|Féktelenül|Szikla|Armageddon|Múmia|Sikoly|Amerikai pite|Kutyaszorítóban|Léon, a profi',
        7: 'Bajnokok reggelije|Magnólia|A John Malkovich-menet|Szigorúan bizalmas|Szemek tágra zárva|Vékony piros vonal|Az élet szép|Gattaca|Dark City|A lé meg a Lola|Három szín: Kék|Chungking Express|A vörös lámpás|A zongoralecke|Függöny fel|Kék bársony|Ed Wood|Barton Fink|Puszta formalitás|A gyűlölet'
      },
      aliases: {
        'matrix': 'Mátrix',
        'pulp fiction': 'Ponyvaregény',
        'fight club': 'Harcosok klubja',
        'home alone': 'Reszkessetek, betörők!',
        'shawshank': 'A remény rabjai',
        'se7en': 'Hetedik',
        'braveheart': 'A rettenthetetlen',
        'goodfellas': 'Nagymenők',
        'pretty woman': 'Micsoda nő',
        'leon': 'Léon, a profi'
      }
    },
    {
      id: 'jat_2000es_film',
      group: 'jatekos',
      topicTag: 'film',
      harder: true,
      prompt: '2000-es évekbeli film',
      hint: 'Pl. 2000 és 2009 között bemutatott népszerű film',
      person: false,
      tiers: {
        1: 'A Gyűrűk Ura|Avatar|A sötét lovag|Gladiátor|Shrek',
        2: 'Harry Potter és a bölcsek köve|A Karib-tenger kalózai|Némó nyomában|WALL-E|Fel|Becstelen brigantyk',
        3: 'A tégla|Nem vénnek való vidék|Vérző olaj|Rekviem egy álomért|Egy makulátlan elme örök ragyogása|A tökéletes trükk|Memento',
        4: 'Amélie csodálatos élete|Chihiro Szellemországban|A zongorista|Isten városa|Oldboy|A faun labirintusa|Gettómilliomos|Mások élete',
        5: 'Pókember|Vasember|Kill Bill|300|Sin City|V mint vérbosszú|Bourne-rejtély|Casino Royale|Ocean’s Eleven|Hihetetlen család|L’ecsó',
        6: 'Donnie Darko|Elveszett jelentés|Brokeback Mountain|Túl a barátságon|A bombák földjén|Gran Torino|Millió dolláros bébi|Egy csodálatos elme|Számkivetett|Kapj el, ha tudsz',
        7: 'Mulholland Drive|Szerelemre hangolva|Az ember gyermeke|Zodiákus|A pankrátor|Juno|A család kicsi kincse|Borat|Superbad|Másnaposok|District 9|Hold|Coraline|Persepolis|A fehér szalag|Bábel|Korcs szerelmek|Hegyek között|Kékszakáll|A néma gyilkos'
      },
      aliases: {
        'lotr': 'A Gyűrűk Ura',
        'dark knight': 'A sötét lovag',
        'harry potter': 'Harry Potter és a bölcsek köve',
        'amelie': 'Amélie csodálatos élete',
        'inglourious basterds': 'Becstelen brigantyk',
        'the departed': 'A tégla',
        'prestige': 'A tökéletes trükk',
        'iron man': 'Vasember',
        'spider man': 'Pókember'
      }
    },
    {
      id: 'jat_animacios_film',
      group: 'jatekos',
      topicTag: 'animation',
      harder: true,
      prompt: 'Külföldi animációs film',
      hint: 'Pl. Pixar, Disney, DreamWorks, Studio Ghibli vagy más külföldi rajzfilm',
      person: false,
      tiers: {
        1: 'Az oroszlánkirály|Shrek|Jégvarázs|Toy Story|Némó nyomában',
        2: 'Agymanók|Coco|WALL-E|Fel|Szörny Rt.|Verdák|Jégkorszak',
        3: 'Chihiro Szellemországban|L’ecsó|A hihetetlen család|Így neveld a sárkányodat|Kung Fu Panda|Madagaszkár|Gru|Zootropolis',
        4: 'Aladdin|A szépség és a szörnyeteg|Mulan|A kis hableány|Bambi|Hófehérke|Hamupipőke|Dzsungel könyve|Herkules|Tarzan',
        5: 'Totoro|A vándorló palota|A vadon hercegnője|Pókember: Irány a Pókverzum|Lelki ismeretek|Encanto|Vaiana|Aranyhaj|Merida|Rontó Ralph',
        6: 'Szenilla nyomában|A kincses bolygó|Atlantisz|Eszeveszett birodalom|Lilo és Stitch|Szuper haver|Coraline|Karácsonyi lidércnyomás|A halott menyasszony|Szentjánosbogarak sírja|Akira',
        7: 'Kubo és a varázshúrok|A tenger dala|Kells titka|Farkasok népe|Persepolis|A fantasztikus Róka úr|Kutyák szigete|Csibefutam|Wallace és Gromit|Klaus|A vörös teknős|Nauszika|Kiki|Porco Rosso|Ponyo|A neved|Paprika|Perfect Blue|Triplettek|Belleville randevú|Ernest és Celestine'
      },
      aliases: {
        'frozen': 'Jégvarázs',
        'inside out': 'Agymanók',
        'up': 'Fel',
        'ratatouille': 'L’ecsó',
        'zootopia': 'Zootropolis',
        'moana': 'Vaiana',
        'spirited away': 'Chihiro Szellemországban',
        'your name': 'A neved'
      }
    },
    {
      id: 'jat_scifi_fantasy',
      group: 'jatekos',
      topicTag: 'scifi',
      harder: true,
      prompt: 'Sci-fi vagy fantasy univerzum',
      hint: 'Pl. kultikus sci-fi vagy fantasy franchise, világ, könyv- vagy filmsorozat',
      person: false,
      tiers: {
        1: 'Star Wars|Harry Potter|A Gyűrűk Ura|Trónok harca|Marvel',
        2: 'Star Trek|Dűne|Mátrix|Avatar|Doctor Who|Vaják',
        3: 'Alien|Terminátor|Jurassic Park|Vissza a jövőbe|Szárnyas fejvadász|Éhezők viadala|Narnia',
        4: 'Warhammer 40000|Dungeons and Dragons|Fallout|Mass Effect|Halo|Cyberpunk|Stargate|Csillagkapu',
        5: 'Alapítvány|Galaxis útikalauz stopposoknak|A háromtest-probléma|The Expanse|Battlestar Galactica|Firefly|Babylon 5|Westworld|Stranger Things',
        6: 'Az Idő Kereke|Köd-sarjak|Viharfény-krónika|Korongvilág|Földtenger|Sötét Torony|Percy Jackson|Az Úr sötét anyagai|Gyalog galopp|Ender végjátéka',
        7: 'Hyperion|Neurománc|Kultúra|Szarvasmarha|Malazai Bukottak|Fekete Sereg|Királygyilkos krónika|Első Törvény|Gormenghast|Elric|Conan|Cthulhu-mítosz|Shadowrun|MechWarrior|Evangelion|Gundam|Akira|Ghost in the Shell|Metró 2033|Stalker|Solaris'
      },
      aliases: {
        'csillagok haboruja': 'Star Wars',
        'witcher': 'Vaják',
        'dune': 'Dűne',
        'blade runner': 'Szárnyas fejvadász',
        'warhammer': 'Warhammer 40000',
        'dnd': 'Dungeons and Dragons',
        'discworld': 'Korongvilág',
        'foundation': 'Alapítvány'
      }
    },
    {
      id: 'jat_kave_koktel',
      group: 'jatekos',
      topicTag: 'drink',
      harder: true,
      prompt: 'Kávéfajta vagy klasszikus koktél',
      hint: 'Pl. eszpresszó alapú kávéital vagy világszerte ismert koktél',
      person: false,
      tiers: {
        1: 'Eszpresszó|Cappuccino|Latte|Mojito|Aperol Spritz',
        2: 'Americano|Flat White|Macchiato|Piña Colada|Margarita|Cuba Libre|Gin Tonic',
        3: 'Ristretto|Lungo|Cortado|Ír kávé|Jegeskávé|Cosmopolitan|Daiquiri|Bloody Mary|Sex on the Beach',
        4: 'Cold Brew|Affogato|Melange|Mokka|Frappé|Negroni|Old Fashioned|Manhattan|Martini|Long Island Iced Tea',
        5: 'Török kávé|Filterkávé|Chemex|V60|Matcha latte|Caipirinha|Mai Tai|Tequila Sunrise|Moscow Mule|White Russian|Black Russian',
        6: 'Espresso Martini|Whiskey Sour|Amaretto Sour|Bellini|Mimosa|Hugo|Kir Royale|Sidecar|Sazerac|Paloma|Pisco Sour|Dark and Stormy',
        7: 'Doppio|Caffè corretto|Galão|Bica|Kopi Luwak|Civet kávé|Bulletproof|Dalgona|AeroPress|Syphon|French Press|Boulevardier|Aviation|Last Word|Vesper|Corpse Reviver|French 75|Singapore Sling|Zombie|Painkiller|Clover Club|Bramble|Gimlet|Tom Collins|Mint Julep|Caipiroska'
      },
      aliases: {
        'espresso': 'Eszpresszó',
        'pina colada': 'Piña Colada',
        'ir kave': 'Ír kávé',
        'gin-tonic': 'Gin Tonic',
        'latte macchiato': 'Macchiato',
        'long island': 'Long Island Iced Tea'
      }
    },
    {
      id: 'jat_teszta_pizza',
      group: 'jatekos',
      topicTag: 'food',
      harder: true,
      prompt: 'Olasz tésztaforma vagy pizzafajta',
      hint: 'Pl. olasz tésztaalak (spagetti, penne...) vagy klasszikus pizza',
      person: false,
      tiers: {
        1: 'Spagetti|Penne|Margherita|Hawaii|Lasagne',
        2: 'Makaróni|Fusilli|Tagliatelle|Ravioli|Tortellini|Quattro Formaggi|Pepperoni',
        3: 'Farfalle|Rigatoni|Gnocchi|Cannelloni|Fettuccine|Prosciutto|Diavola|Capricciosa|Quattro Stagioni',
        4: 'Linguine|Pappardelle|Bucatini|Orzo|Conchiglie|Marinara|Napoletana|Calzone|Funghi|Tonno',
        5: 'Orecchiette|Cavatappi|Maccheroni|Vermicelli|Capellini|Tagliolini|Bianca|Frutti di Mare|Boscaiola|Bismarck',
        6: 'Paccheri|Trofie|Strozzapreti|Pici|Bigoli|Garganelli|Cavatelli|Agnolotti|Mezzelune|Focaccia|Romana|Siciliana|Bufala',
        7: 'Busiate|Malloreddus|Culurgiones|Casoncelli|Tajarin|Pizzoccheri|Corzetti|Fregola|Radiatori|Gemelli|Casarecce|Mafaldine|Ziti|Ditalini|Stelline|Acini di pepe|Anellini|Pansoti|Testaroli|Sfincione|Pinsa|Scrocchiarella|Marinara Bianca|Ortolana|Parmigiana'
      },
      aliases: {
        'spaghetti': 'Spagetti',
        'negysajtos': 'Quattro Formaggi',
        'sonkas': 'Prosciutto',
        'gombas': 'Funghi',
        'negy evszak': 'Quattro Stagioni'
      }
    },
    {
      id: 'jat_macskafajta',
      group: 'jatekos',
      topicTag: 'animal',
      harder: true,
      prompt: 'Macskafajta vagy nagymacska',
      hint: 'Pl. házimacska fajta vagy vadon élő macskaféle',
      person: false,
      tiers: {
        1: 'Oroszlán|Tigris|Sziámi|Perzsa|Gepárd',
        2: 'Leopárd|Jaguár|Puma|Maine Coon|Brit rövidszőrű|Bengáli|Szfinx',
        3: 'Párduc|Hiúz|Hópárduc|Ragdoll|Skót lógófülű|Orosz kék|Norvég erdei macska',
        4: 'Ocelot|Szervál|Karakál|Abesszin|Burmai|Szibériai macska|Török angóra|Birman',
        5: 'Vadmacska|Pusztai macska|Manul|Ködfoltos párduc|Devon Rex|Cornish Rex|Keleti rövidszőrű|Savannah|Bombay|Karthauzi',
        6: 'Szomáli|Balinéz|Tonkinéz|Török van|Egyiptomi mau|Ocicat|Munchkin|Amerikai rövidszőrű|Amerikai görbefülű|Manx|Japán csonkafarkú|Singapura',
        7: 'Jaguarundi|Margay|Kodkod|Oncilla|Andoki macska|Pampamacska|Halászmacska|Laposfejű macska|Rozsdafoltos macska|Feketelábú macska|Homoki macska|Márványfoltos macska|Ázsiai aranymacska|Afrikai aranymacska|Borneói vörösmacska|Peterbald|Don Szfinx|Kuril-szigeteki bobtail|Selkirk Rex|LaPerm|Korat|Khao Manee|Havana Brown|Nebelung|Sokoke|Toyger|Lykoi'
      },
      aliases: {
        'siami': 'Sziámi',
        'szfinx macska': 'Szfinx',
        'brit': 'Brit rövidszőrű',
        'hoparduc': 'Hópárduc',
        'fekete parduc': 'Párduc'
      }
    },
    {
      id: 'jat_pop_enekes',
      group: 'jatekos',
      topicTag: 'music',
      harder: true,
      person: true,
      prompt: 'Világhírű szólóénekes vagy popikon',
      hint: 'Pl. külföldi pop-, rock-, soul-, R&B- vagy rap-előadó',
      person: true,
      tiers: {
        1: 'Michael Jackson|Madonna|Taylor Swift|Beyoncé|Elvis Presley',
        2: 'Freddie Mercury|Eminem|Rihanna|Lady Gaga|Adele|Ed Sheeran|Elton John',
        3: 'David Bowie|Prince|Whitney Houston|Céline Dion|Shakira|Justin Bieber|Bruno Mars|The Weeknd|Billie Eilish',
        4: 'Dua Lipa|Ariana Grande|Harry Styles|Katy Perry|Britney Spears|Justin Timberlake|Kanye West|Drake|Snoop Dogg|Tupac',
        5: 'Frank Sinatra|Bob Dylan|Bob Marley|Stevie Wonder|Aretha Franklin|Tina Turner|Cher|Sting|Phil Collins|George Michael|Robbie Williams',
        6: 'Amy Winehouse|Lana Del Rey|Sia|Miley Cyrus|Selena Gomez|Olivia Rodrigo|Post Malone|Kendrick Lamar|Jay-Z|50 Cent|Björk|Johnny Cash|Bruce Springsteen',
        7: 'Nina Simone|Ella Fitzgerald|Billie Holiday|Ray Charles|James Brown|Marvin Gaye|Otis Redding|Janis Joplin|Jimi Hendrix|Leonard Cohen|Nick Cave|Tom Waits|Kate Bush|Sade|Enya|Sinéad O’Connor|Tori Amos|Fiona Apple|Frank Ocean|Tyler, the Creator|Bad Bunny|Rosalía|Stromae|Edith Piaf|Charles Aznavour|Jacques Brel'
      },
      aliases: {
        'mj': 'Michael Jackson',
        'elvis': 'Elvis Presley',
        'beyonce': 'Beyoncé',
        'celine dion': 'Céline Dion',
        'bowie': 'David Bowie',
        'sinatra': 'Frank Sinatra',
        '2pac': 'Tupac',
        'ye': 'Kanye West'
      }
    },
    {
      id: 'jat_f1_versenyzo',
      group: 'jatekos',
      topicTag: 'motorsport',
      harder: true,
      prompt: 'Forma-1-es versenyző, csapat vagy pálya',
      hint: 'Pl. F1 pilóta, konstruktőr vagy nagydíjpálya',
      person: false,
      tiers: {
        1: 'Michael Schumacher|Lewis Hamilton|Max Verstappen|Ferrari|Hungaroring',
        2: 'Ayrton Senna|Red Bull|Mercedes|McLaren|Sebastian Vettel|Fernando Alonso|Monaco',
        3: 'Niki Lauda|Kimi Räikkönen|Charles Leclerc|Lando Norris|Monza|Silverstone|Spa-Francorchamps|Williams',
        4: 'Alain Prost|Mika Häkkinen|Jenson Button|Nico Rosberg|Daniel Ricciardo|Carlos Sainz|George Russell|Oscar Piastri|Aston Martin|Alpine',
        5: 'Juan Manuel Fangio|Jackie Stewart|Jim Clark|Nigel Mansell|Damon Hill|Jacques Villeneuve|Nelson Piquet|Emerson Fittipaldi|Suzuka|Interlagos|Imola',
        6: 'Gilles Villeneuve|Rubens Barrichello|Felipe Massa|David Coulthard|Mark Webber|Valtteri Bottas|Sergio Pérez|Pierre Gasly|Esteban Ocon|Haas|Sauber|Lotus|Brabham|Tyrrell|Benetton',
        7: 'Alberto Ascari|Stirling Moss|Graham Hill|Jochen Rindt|James Hunt|Mario Andretti|Jody Scheckter|Alan Jones|Keke Rosberg|Gerhard Berger|Jean Alesi|Juan Pablo Montoya|Robert Kubica|Baumgartner Zsolt|Zandvoort|Spielberg|Baku|Marina Bay|Yas Marina|COTA|Montreal|Melbourne|Sepang|Nürburgring|Hockenheim|Jordan|Minardi|Brawn GP|Force India'
      },
      aliases: {
        'schumi': 'Michael Schumacher',
        'schumacher': 'Michael Schumacher',
        'hamilton': 'Lewis Hamilton',
        'verstappen': 'Max Verstappen',
        'senna': 'Ayrton Senna',
        'vettel': 'Sebastian Vettel',
        'alonso': 'Fernando Alonso',
        'raikkonen': 'Kimi Räikkönen',
        'spa': 'Spa-Francorchamps',
        'red bull racing': 'Red Bull'
      }
    },
    {
      id: 'jat_tenisz_kosar',
      group: 'jatekos',
      topicTag: 'sport',
      harder: true,
      person: true,
      prompt: 'Világhírű teniszező vagy kosárlabdázó',
      hint: 'Pl. Grand Slam-bajnok teniszező vagy NBA / kosárlabda-legenda',
      person: true,
      tiers: {
        1: 'Michael Jordan|Roger Federer|Rafael Nadal|Novak Djokovic|LeBron James',
        2: 'Kobe Bryant|Serena Williams|Stephen Curry|Shaquille O’Neal|Magic Johnson|Larry Bird',
        3: 'Carlos Alcaraz|Jannik Sinner|Steffi Graf|Maria Sharapova|Andre Agassi|Pete Sampras|Kareem Abdul-Jabbar|Kevin Durant',
        4: 'Nikola Jokić|Luka Dončić|Giannis Antetokounmpo|Tim Duncan|Wilt Chamberlain|Bill Russell|Venus Williams|Andy Murray|Iga Świątek|Björn Borg',
        5: 'John McEnroe|Boris Becker|Ivan Lendl|Martina Navratilova|Chris Evert|Monica Seles|Martina Hingis|Stan Wawrinka|Dirk Nowitzki|Allen Iverson|Charles Barkley|Karl Malone',
        6: 'Hanga Ádám|Fucsovics Márton|Babos Tímea|Temesvári Andrea|Taróczy Balázs|Marozsán Fábián|Stefan Edberg|Mats Wilander|Jimmy Connors|Rod Laver|Justine Henin|Kim Clijsters|Hakeem Olajuwon|Scottie Pippen|Dennis Rodman|Dwyane Wade|Chris Paul|Kawhi Leonard',
        7: 'Goran Ivanišević|Gustavo Kuerten|Marat Safin|Lleyton Hewitt|Andy Roddick|Juan Martín del Potro|Dominic Thiem|Daniil Medvedev|Alexander Zverev|Stefanos Tsitsipas|Ashleigh Barty|Simona Halep|Naomi Osaka|Aryna Sabalenka|Coco Gauff|Oscar Robertson|Jerry West|Julius Erving|Isiah Thomas|John Stockton|Steve Nash|Jason Kidd|Ray Allen|Reggie Miller|Yao Ming|Pau Gasol|Tony Parker|Manu Ginóbili|Dražen Petrović|Arvydas Sabonis'
      },
      aliases: {
        'jordan': 'Michael Jordan',
        'federer': 'Roger Federer',
        'nadal': 'Rafael Nadal',
        'djokovic': 'Novak Djokovic',
        'lebron': 'LeBron James',
        'kobe': 'Kobe Bryant',
        'shaq': 'Shaquille O’Neal',
        'curry': 'Stephen Curry',
        'jokic': 'Nikola Jokić',
        'doncic': 'Luka Dončić'
      }
    },
    {
      id: 'jat_szinesz_hollywood',
      group: 'jatekos',
      topicTag: 'actor',
      harder: true,
      person: true,
      prompt: 'Világhírű külföldi színész',
      hint: 'Pl. hollywoodi vagy európai filmsztár, Oscar-díjas színész/színésznő',
      person: true,
      tiers: {
        1: 'Leonardo DiCaprio|Brad Pitt|Tom Hanks|Johnny Depp|Angelina Jolie',
        2: 'Robert De Niro|Al Pacino|Meryl Streep|Morgan Freeman|Tom Cruise|Keanu Reeves|Scarlett Johansson',
        3: 'Anthony Hopkins|Jack Nicholson|Denzel Washington|Robert Downey Jr.|Will Smith|Arnold Schwarzenegger|Sylvester Stallone|Julia Roberts|Natalie Portman',
        4: 'Christian Bale|Joaquin Phoenix|Cillian Murphy|Matt Damon|George Clooney|Samuel L. Jackson|Harrison Ford|Clint Eastwood|Emma Stone|Jennifer Lawrence|Cate Blanchett',
        5: 'Ryan Gosling|Jake Gyllenhaal|Heath Ledger|Gary Oldman|Daniel Day-Lewis|Robin Williams|Jim Carrey|Bruce Willis|Nicolas Cage|Nicole Kidman|Kate Winslet|Charlize Theron',
        6: 'Marlon Brando|Audrey Hepburn|Marilyn Monroe|Charlie Chaplin|Humphrey Bogart|Sean Connery|Liam Neeson|Hugh Jackman|Benedict Cumberbatch|Mads Mikkelsen|Jean Reno|Alain Delon|Sophia Loren|Penélope Cruz',
        7: 'Buster Keaton|James Stewart|Cary Grant|Gregory Peck|Paul Newman|Dustin Hoffman|Gene Hackman|Philip Seymour Hoffman|Willem Dafoe|Tilda Swinton|Frances McDormand|Julianne Moore|Viola Davis|Saoirse Ronan|Timothée Chalamet|Zendaya|Pedro Pascal|Javier Bardem|Christoph Waltz|Jean-Paul Belmondo|Marcello Mastroianni|Toshiro Mifune|Tony Leung|Song Kang-ho|Isabelle Huppert'
      },
      aliases: {
        'dicaprio': 'Leonardo DiCaprio',
        'de niro': 'Robert De Niro',
        'pacino': 'Al Pacino',
        'schwarzenegger': 'Arnold Schwarzenegger',
        'stallone': 'Sylvester Stallone',
        'rdj': 'Robert Downey Jr.',
        'chaplin': 'Charlie Chaplin'
      }
    },
    {
      id: 'jat_sakk_kartya',
      group: 'jatekos',
      topicTag: 'game',
      harder: true,
      prompt: 'Kártyajáték vagy sakkfogalom',
      hint: 'Pl. klasszikus kártyajáték, kártyalap, sakkfigura vagy sakklépés',
      person: false,
      tiers: {
        1: 'Póker|Ulti|Uno|Sakk-matt|Király|Bástya',
        2: 'Römi|Snapszer|Fekete Péter|Zsír|Bridzs|Huszár|Futó|Vezér|Gyalog',
        3: 'Blackjack|Baccarat|Makaó|Kanászta|Tarokk|Sánc|Patt|Sakk|Ász|Jolly Joker',
        4: 'Texas Hold’em|Huszonegy|Csapd le csacsi|Piros papucs|Pasziánsz|Kőr|Káró|Treff|Pikk|Makk|Tök',
        5: 'Királynő|Vezércsel|Szicíliai védelem|Spanyol megnyitás|Francia védelem|En passant|Ütés menet közben|Villa|Kötés|Felfedett sakk',
        6: 'Lórum|Ferbli|Preferánsz|Skat|Doppelkopf|Euchre|Cribbage|Whist|Durak|Gin Rummy|Omaha|Stud|Fianchetto|Zugzwang|Kényszerlépés|Gambit',
        7: 'Alsó|Felső|Királyi flöss|Színsor|Négy egyforma|Full house|Flöss|Sor|Drill|Két pár|Adu|Betli|Durchmars|Parti|Kontra|Rekontra|Szubkontra|Caro–Kann-védelem|Királyindiai védelem|Angol megnyitás|Szláv védelem|Olasz megnyitás|Skót megnyitás|Bástya-végjáték|Lépésismétlés|Fojtott matt|Bolondmatt|Susztermatt'
      },
      aliases: {
        'matt': 'Sakk-matt',
        'sakk matt': 'Sakk-matt',
        'lo': 'Huszár',
        'paraszt': 'Gyalog',
        '21': 'Huszonegy',
        'solitaire': 'Pasziánsz',
        'zsirozas': 'Zsír',
        'royal flush': 'Királyi flöss'
      }
    },
    {
      id: 'jat_zenei_mufaj',
      group: 'jatekos',
      topicTag: 'music_genre',
      harder: true,
      prompt: 'Zenei műfaj vagy táncstílus',
      hint: 'Pl. könnyű- vagy komolyzenei irányzat, társastánc vagy néptánc',
      person: false,
      tiers: {
        1: 'Rock|Pop|Jazz|Hip-hop|Keringő|Csárdás',
        2: 'Metal|Rap|Techno|Reggae|Blues|Tangó|Salsa|Balett',
        3: 'Punk|Funk|Soul|Country|Disco|House|R&B|Rumba|Samba|Cha-cha-cha',
        4: 'Opera|Operett|Klasszikus zene|Folk|Népzene|Indie|Grunge|Gospel|Flamenco|Polka|Foxtrott',
        5: 'Drum and Bass|Dubstep|Trance|Ambient|Lo-fi|Ska|Swing|Bossa Nova|Jive|Paso Doble|Quickstep|Breaktánc',
        6: 'Heavy Metal|Thrash Metal|Death Metal|Black Metal|Progresszív rock|Pszichedelikus rock|Post-punk|New Wave|Synthpop|Synthwave|Electro|Trap|Drill|Afrobeat|K-pop|J-pop|Verbunkos',
        7: 'Bebop|Cool jazz|Hard bop|Fusion|Ragtime|Dixieland|Bluegrass|Americana|Zydeco|Cajun|Fado|Rembetiko|Klezmer|Chanson|Schlager|Bhangra|Gamelan|Tuvan torokének|Shoegaze|Math rock|Post-rock|Stoner rock|Doom metal|Power metal|Djent|Grindcore|Hardstyle|Gabber|IDM|Trip-hop|Vaporwave|Lindy Hop|Charleston|Mazurka|Menüett|Gavotte|Tarantella|Sirtaki|Kalotaszegi legényes'
      },
      aliases: {
        'hiphop': 'Hip-hop',
        'rnb': 'R&B',
        'dnb': 'Drum and Bass',
        'break': 'Breaktánc',
        'kpop': 'K-pop'
      }
    },
    {
      id: 'jat_ruhamarka',
      group: 'jatekos',
      topicTag: 'brand',
      prompt: 'Ismert ruhamárka vagy cipőmárka',
      hint: 'Pl. sport-, utcai vagy luxus divatmárka',
      person: false,
      tiers: {
        1: 'Nike|Adidas|Puma|Zara|H&M',
        2: 'Gucci|Louis Vuitton|Chanel|Converse|Vans|New Balance|Levi’s|C&A|Pepco|Shein',
        3: 'Prada|Dior|Versace|Armani|Balenciaga|Reebok|Asics|Tommy Hilfiger|Calvin Klein|Ralph Lauren|Next|Sinsay|Deichmann|KiK|CCC|Retro Jeans|ASOS',
        4: 'Mango|Bershka|Pull&Bear|Stradivarius|Reserved|Uniqlo|Primark|Decathlon|The North Face|Columbia|Timberland|Dr. Martens|Cropp|House|Mohito|Humanic|Tisza Cipő|Devergo|Heavy Tools|Budmil|Mayo Chix|Lee|Wrangler|Benetton|Geox|Ecco',
        5: 'Under Armour|Fila|Kappa|Umbro|Lotto|Salomon|Skechers|Crocs|Birkenstock|Lacoste|Hugo Boss|Diesel|Guess|Gap|Massimo Dutti|COS|Oysho|Gant|S.Oliver|Esprit|Tom Tailor|Springfield|Superdry|O’Neill|Quiksilver|Billabong|Roxy|Jack & Jones|Vero Moda|Only|Desigual|Clarks|Rieker|Tamaris|Aldo|Ugg',
        6: 'Burberry|Hermès|Yves Saint Laurent|Givenchy|Valentino|Fendi|Dolce & Gabbana|Bottega Veneta|Off-White|Supreme|Stüssy|Carhartt|Patagonia|Arc’teryx|Fjällräven|Champion|Volcom|DC Shoes|Abercrombie & Fitch|Hollister|American Eagle|Banana Republic|Marks & Spencer|Steve Madden|Hunter|Le Coq Sportif|Hummel|Joma|Macron|New Era|Dickies|G-Star RAW|Pepe Jeans|Replay',
        7: 'Moncler|Canada Goose|Stone Island|C.P. Company|Acne Studios|Comme des Garçons|Yohji Yamamoto|Issey Miyake|Alexander McQueen|Vivienne Westwood|Stella McCartney|Kenzo|Marni|Loewe|Celine|Miu Miu|Rick Owens|Maison Margiela|Dries Van Noten|Barbour|Fred Perry|Ben Sherman|Ellesse|Diadora|Mizuno|Brooks|Hoka|On Running|Saucony|Merrell|Lowa|Mammut|Deuter|Ted Baker|Paul Smith|Sandro|Maje|K-Swiss|Erreà'
      },
      aliases: {
        'hm': 'H&M',
        'lv': 'Louis Vuitton',
        'levis': 'Levi’s',
        'ysl': 'Yves Saint Laurent',
        'north face': 'The North Face',
        'doc martens': 'Dr. Martens',
        'boss': 'Hugo Boss',
        'dg': 'Dolce & Gabbana',
        'm&s': 'Marks & Spencer',
        'abercrombie': 'Abercrombie & Fitch',
        'tisza': 'Tisza Cipő',
        'c and a': 'C&A',
        'ca': 'C&A',
        'soliver': 'S.Oliver',
        'retro': 'Retro Jeans',
        'oneill': 'O’Neill'
      }
    },
    {
      id: 'jat_tabor_tura',
      group: 'jatekos',
      topicTag: 'outdoor',
      prompt: 'Túrázáshoz vagy kempingezéshez való felszerelés',
      hint: 'Pl. sátorozáshoz, hegymászáshoz vagy kiránduláshoz vitt tárgy',
      person: false,
      tiers: {
        1: 'Sátor|Hálózsák|Hátizsák|Kulacs|Zseblámpa',
        2: 'Iránytű|Térkép|Bakancs|Fejlámpa|Bicska|Polifoam|Termosz',
        3: 'Túrabot|Esőkabát|Gyufa|Öngyújtó|Kempingszék|Gázfőző|Csajka|Szúnyogriasztó',
        4: 'Derékalj|Függőágy|Ponyva|Kötél|Karabiner|Elsősegélycsomag|Powerbank|Napszemüveg|Sapka|Kullancscsipesz',
        5: 'Túra GPS|Víztisztító|Szűrő|Bivakzsák|Izofólia|Síp|Fűrészhuzal|Kisbalta|Bogrács|Hűtőtáska|Sátorvas|Cövek',
        6: 'Kamásli|Hágóvas|Jégcsákány|Beülő|Sisak|Kréta|Via ferrata kantár|Hótalp|Lavina jeladó|Lavinaszonda|Lavinás lapát|Tűzgyújtó acél',
        7: 'Szikravető|Szárazzsák|Kompressziós zsák|Vízhatlan tok|Napelemes töltő|Viharlámpa|Spirituszfőző|Többüzemanyagú főző|Titán bögre|Spork|Hálózsák bélés|Sátoralátét|Feszítőzsinór|Paracord|Csomó|Machete|Távcső|Lépésszámláló|Magasságmérő|Barométer|Vízálló gyufa|Ételtermosz|Szárított élelmiszer'
      },
      aliases: {
        'turabakancs': 'Bakancs',
        'svajci bicska': 'Bicska',
        'elemlampa': 'Zseblámpa',
        'gps': 'Túra GPS',
        'elsosegely': 'Elsősegélycsomag'
      }
    },
    {
      id: 'jat_iskola_targy',
      group: 'jatekos',
      topicTag: 'school',
      prompt: 'Iskolai tantárgy vagy tanszer',
      hint: 'Pl. órarendi tantárgy vagy tolltartóban / iskolatáskában lévő eszköz',
      person: false,
      tiers: {
        1: 'Matematika|Történelem|Ceruza|Toll|Radír|Füzet',
        2: 'Magyar irodalom|Angol|Biológia|Földrajz|Fizika|Kémia|Vonalzó|Olló|Ragasztó',
        3: 'Testnevelés|Ének-zene|Rajz|Informatika|Német|Hegyező|Körző|Szögmérő|Tolltartó|Iskolatáska',
        4: 'Nyelvtan|Digitális kultúra|Technika|Etika|Hittan|Filozófia|Számológép|Színes ceruza|Filctoll|Vízfesték|Tempera|Ecset',
        5: 'Társadalomismeret|Állampolgári ismeretek|Művészettörténet|Dráma és színház|Hon- és népismeret|Latin|Francia|Spanyol|Olasz|Orosz|Kréta|Tábla|Szivacs',
        6: 'Közgazdaságtan|Pszichológia|Csillagászat|Környezetismeret|Természetismeret|Honvédelem|Füzetborító|Könyvjelző|Kockás füzet|Vonalas füzet|Sima füzet|Kottafüzet|Térképvázlat|Földgömb',
        7: 'Logika|Retorika|Média|Mozgóképkultúra|Könyvtárismeret|Gépírás|Gyorsírás|Ábrázoló geometria|Műszaki rajz|Töltőtoll|Tinta|Tintapatron|Hibajavító|Tipp-Ex|Kiemelő|Szövegkiemelő|Zsírkréta|Pasztellkréta|Tus|Rajzlap|Milliméterpapír|Pauszpapír|Gémkapocs|Tűzőgép|Lyukasztó|Mappa|Genotherm|Ellenőrző|Osztálynapló'
      },
      aliases: {
        'matek': 'Matematika',
        'tori': 'Történelem',
        'tesi': 'Testnevelés',
        'info': 'Informatika',
        'biosz': 'Biológia',
        'foldi': 'Földrajz',
        'irodalom': 'Magyar irodalom'
      }
    },
    {
      id: 'jat_butor_lakas',
      group: 'jatekos',
      topicTag: 'home',
      prompt: 'Bútordarab vagy lakberendezési tárgy',
      hint: 'Pl. szobabútor, világítótest vagy lakástextil',
      person: false,
      tiers: {
        1: 'Asztal|Szék|Ágy|Kanapé|Szekrény',
        2: 'Fotel|Íróasztal|Könyvespolc|Komód|Éjjeliszekrény|Szőnyeg|Függöny',
        3: 'Polc|Gardrób|Dohányzóasztal|Étkezőasztal|Bárszék|Állólámpa|Csillár|Tükör|Párna',
        4: 'Puff|Zsámoly|Sámli|Hokedli|Vitrin|Tálalószekrény|Cipősszekrény|Fogas|Előszobafal|Redőny|Reluxa',
        5: 'Babzsákfotel|Hintaszék|Függőfotel|Hevér|Heverő|Kinyitható kanapé|Franciaágy|Emeletes ágy|Galériaágy|Bölcső|Kiságy|Pelenkázó',
        6: 'Szekreter|Konzolasztal|Fésülködőasztal|Sminkasztal|Kisasztal|Kredenc|Sublót|Kaszni|Láda|Koffer|Paraván|Térelválasztó|Falikar|Spotlámpa',
        7: 'Biedermeier szekrény|Chippendale szék|Chesterfield kanapé|Chaise longue|Recamier|Ottomán|Sezlony|Dívány|Pamlag|Prics|Ágyrács|Matrac|Ágyneműtartó|Kisasztalka|Zsúrkocsi|Bárszekrény|Borállvány|Esernyőtartó|Kallantyú|Karnis|Sötétítő|Roló|Pliszé|Szalagfüggöny|Tapéta|Falióra|Állóóra|Váza|Kaspó'
      },
      aliases: {
        'uloke': 'Kanapé',
        'soffa': 'Kanapé',
        'gardrobszekreny': 'Gardrób',
        'ejjeli szekreny': 'Éjjeliszekrény'
      }
    },
    {
      id: 'jat_mitikus_leny',
      group: 'jatekos',
      topicTag: 'myth',
      harder: true,
      prompt: 'Mitikus lény vagy mesebeli teremtmény',
      hint: 'Pl. görög, skandináv, magyar vagy fantasy mondavilág lénye',
      person: false,
      tiers: {
        1: 'Sárkány|Egyszarvú|Vámpír|Sellő|Vérfarkas',
        2: 'Főnix|Pegazus|Kentaur|Minótaurosz|Tündér|Törpe|Tünde|Troll',
        3: 'Griff|Szfinx|Medúza|Küklopsz|Szirén|Kraken|Zombi|Szellem|Boszorkány|Óriás',
        4: 'Hidra|Kerberosz|Kiméra|Baziliszkusz|Mantikór|Gólem|Kobold|Manó|Goblin|Ork|Gargoyle',
        5: 'Csodaszarvas|Turul|Hétfejű sárkány|Griffmadár|Garabonciás|Lidérc|Mumus|Rézfaszú bagoly|Vasorrú bába|Kitsune|Jeti|Loch Ness-i szörny',
        6: 'Banshee|Leprechaun|Valkűr|Jörmungandr|Fenrir|Sleipnir|Naiád|Driád|Nimfa|Szatír|Faun|Hárpia|Gorgó|Pegasus|Kappá|Oni|Tengu|Raksasza',
        7: 'Leviatán|Behemót|Ziz|Wendigo|Chupacabra|Mothman|Jersey ördög|Kelpie|Selkie|Brownie|Pixie|Spriggan|Dullahan|Rusalka|Domovoj|Lesij|Baba Jaga|Kikimora|Tűzmadár|Szimurg|Roc|Anzu|Lamasszu|Dzsinn|Ifrit|Ghúl|Qilin|Baku|Tanuki|Amphisbaena|Cockatrice|Wyvern|Drake|Lich'
      },
      aliases: {
        'unikornis': 'Egyszarvú',
        'hableany': 'Sellő',
        'elf': 'Tünde',
        'cerberus': 'Kerberosz',
        'bigfoot': 'Jeti'
      }
    },
    {
      id: 'jat_konzol_sorozat',
      group: 'jatekos',
      topicTag: 'gaming',
      harder: true,
      prompt: 'Játékkonzol vagy videójáték-sorozat',
      hint: 'Pl. konzolgeneráció vagy több részes videójáték-széria',
      person: false,
      tiers: {
        1: 'PlayStation|Xbox|Nintendo Switch|Super Mario|Grand Theft Auto',
        2: 'Game Boy|FIFA|Call of Duty|The Legend of Zelda|Pokémon|Assassin’s Creed|The Sims',
        3: 'PlayStation 2|Nintendo Wii|Sega Mega Drive|Final Fantasy|Resident Evil|Need for Speed|Tomb Raider|Halo|God of War',
        4: 'Nintendo 64|NES|SNES|GameCube|Nintendo DS|PSP|Atari 2600|Commodore 64|Counter-Strike|Warcraft|Diablo|Fallout|Elder Scrolls',
        5: 'Dreamcast|Sega Saturn|PlayStation Vita|Steam Deck|Metal Gear|Silent Hill|Dark Souls|Half-Life|Portal|Mass Effect|Battlefield|Far Cry|Mortal Kombat',
        6: 'Street Fighter|Tekken|Gran Turismo|Forza|Civilization|Age of Empires|StarCraft|Doom|Quake|BioShock|Uncharted|The Last of Us|Red Dead|Horizon|Persona|Monster Hunter',
        7: 'Neo Geo|TurboGrafx-16|PC Engine|3DO|Atari Jaguar|ColecoVision|Intellivision|Magnavox Odyssey|ZX Spectrum|Amiga 500|MSX|Metroid|Castlevania|Mega Man|Sonic|Kirby|Donkey Kong|Fire Emblem|Xenoblade|Yakuza|Devil May Cry|Bayonetta|Splinter Cell|Hitman|Deus Ex|Thief|System Shock|Baldur’s Gate|Gothic|S.T.A.L.K.E.R.|Metro|Anno|Total War|Crusader Kings|Europa Universalis'
      },
      aliases: {
        'ps': 'PlayStation',
        'ps2': 'PlayStation 2',
        'switch': 'Nintendo Switch',
        'gta': 'Grand Theft Auto',
        'cod': 'Call of Duty',
        'zelda': 'The Legend of Zelda',
        'cs': 'Counter-Strike',
        'wow': 'Warcraft',
        'c64': 'Commodore 64'
      }
    },
    {
      id: 'jat_vilag_fesztival',
      group: 'jatekos',
      topicTag: 'festival',
      harder: true,
      prompt: 'Híres zenei vagy kulturális fesztivál',
      hint: 'Pl. magyar vagy nemzetközi zenei, film- vagy népművészeti fesztivál',
      person: false,
      tiers: {
        1: 'Sziget|Tomorrowland|Coachella|Oktoberfest|Cannes-i filmfesztivál',
        2: 'VOLT|Balaton Sound|EFOTT|Glastonbury|Woodstock|Riói karnevál|Velencei karnevál',
        3: 'Strand Fesztivál|Campus Fesztivál|Fishing on Orfű|Ozora|Művészetek Völgye|Burning Man|Exit|Wacken',
        4: 'SZIN|FEZEN|Rockmaraton|Kolorádó|Bánkitó|Fekete Zaj|Lollapalooza|Rock am Ring|Reading|Download|Velencei filmfesztivál|Berlinale',
        5: 'Sundance|Torontói filmfesztivál|Karlovy Vary|Sanremo|Eurovízió|Primavera Sound|Roskilde|Nova Rock|Hellfest|Rock in Rio',
        6: 'Untold|Electric Castle|Pohoda|Colours of Ostrava|Open’er|Ultra Music Festival|EDC|Sonar|Montreux Jazz Festival|Salzburgi Ünnepi Játékok|Bayreuthi Ünnepi Játékok',
        7: 'Edinburgh Fringe|Avignoni Fesztivál|La Tomatina|San Fermín|Diwali|Holi|Songkran|Gion Matsuri|Sapporo Hófesztivál|Harbin Jégfesztivál|Mardi Gras|Notting Hill Carnival|Bregenzi Ünnepi Játékok|Bálványosi Nyári Szabadegyetem|Double Rise|Vibe Fesztivál|Ördögkatlan|Kapolcs|VeszprémFest|Paloznaki Jazzpiknik|Miskolci Operafesztivál|Szegedi Szabadtéri Játékok'
      },
      aliases: {
        'sziget fesztival': 'Sziget',
        'cannes': 'Cannes-i filmfesztivál',
        'fishing': 'Fishing on Orfű',
        'kapolcs': 'Művészetek Völgye',
        'wacken open air': 'Wacken'
      }
    },
    {
      id: 'jat_80as_film',
      group: 'jatekos',
      topicTag: 'film',
      harder: true,
      prompt: '80-as évekbeli kultfilm',
      hint: 'Pl. 1980 és 1989 között bemutatott nagyjátékfilm',
      person: false,
      tiers: {
        1: 'Vissza a jövőbe|E.T.|Terminátor|Szellemirtók|Die Hard',
        2: 'A Birodalom visszavág|A Jedi visszatér|Indiana Jones és az elveszett frigyláda fosztogatói|Ragyogás|Top Gun|Dirty Dancing',
        3: 'A sebhelyesarcú|Szárnyas fejvadász|A bolygó neve: Halál|Holt költők társasága|Esőember|Amadeus|Predator|Robotzsaru',
        4: 'Gremlins|Kincsvadászok|Nulladik óra|Meglógtam a Ferrarival|Karate kölyök|Beverly Hills-i zsaru|Halálos fegyver|A légy|A dolog',
        5: 'Végtelen történet|A herceg menyasszonya|Fantasztikus labirintus|Beetlejuice|Batman|Rambo|Conan, a barbár|Hegylakó|Mad Max 2',
        6: 'Volt egyszer egy Amerika|A szakasz|Acéllövedék|Dühöngő bika|Elefántember|Gandhi|Tűzszekerek|A szarvasvadász|Kék bársony|Brazil|Akira|Totoro',
        7: 'Párizs, Texas|Berlin felett az ég|Cinema Paradiso|Fanny és Alexander|A tengeralattjáró|Das Boot|Fitzcarraldo|Ran|Kagemusha|A név rózsája|A rózsa neve|Veszélyes viszonyok|A kukorica gyermekei|Rémálom az Elm utcában|Péntek 13|Gonosz halott|A rendőrakadémia|Airplane!|Csupasz pisztoly|Űrgolyhók|Macskafogó|Mephisto'
      },
      aliases: {
        'back to the future': 'Vissza a jövőbe',
        'ghostbusters': 'Szellemirtók',
        'dragan add az eleted': 'Die Hard',
        'scarface': 'A sebhelyesarcú',
        'aliens': 'A bolygó neve: Halál',
        'the shining': 'Ragyogás',
        'the thing': 'A dolog',
        'full metal jacket': 'Acéllövedék'
      }
    },
    {
      id: 'jat_konyvsorozat',
      group: 'jatekos',
      topicTag: 'book',
      harder: true,
      prompt: 'Híres regény- vagy képregénysorozat',
      hint: 'Pl. többkötetes regénysorozat, ifjúsági széria vagy klasszikus képregény',
      person: false,
      tiers: {
        1: 'Harry Potter|A Gyűrűk Ura|A tűz és jég dala|Asterix|Tintin',
        2: 'Narnia krónikái|Az éhezők viadala|Alkonyat|Vaják|Sherlock Holmes|Dűne|Percy Jackson',
        3: 'Garfield|Peanuts|Lucky Luke|Hupikék törpikék|Tüskevár|Pöttyös Panni|Bogyó és Babóca|Szent Johanna Gimi',
        4: 'Alapítvány|Galaxis útikalauz|Korongvilág|Az Idő Kereke|A Sötét Torony|Millennium|Tetovált lány|Hercule Poirot|Miss Marple',
        5: 'A háromtest-probléma|Viharfény-krónika|Ködszerzet|Eragon|Örökség|Az Úr sötét anyagai|Útvesztő|A beavatott|Egy ropi naplója|Rumini',
        6: 'Winnetou|Pöttyös könyvek|Csíkos könyvek|Kockás|Mozaik|Kaland, Játék, Kockázat|Magus|Káosz|Watchmen|Sandman|Sin City|Maus|Persepolis|The Walking Dead',
        7: 'Bors néni|Tökmagok|A kis vakond|Gőgös Gúnár Gedeon|Túl a Maszat-hegyen|Időfutár|Bábel|Malazai Bukottak|Földtenger|Fekete Sereg|Királygyilkos krónika|Gormenghast|Rama|Hyperion|Dűne gyermekei|Vorkosigan|Ender|Rövid történetek|Corto Maltese|Blacksad|Valérian|Thorgal|Moebius|Akira|One Piece|Dragon Ball|Naruto|Berserk'
      },
      aliases: {
        'tronok harca': 'A tűz és jég dala',
        'twilight': 'Alkonyat',
        'torpik': 'Hupikék törpikék',
        'witcher': 'Vaják',
        'szjg': 'Szent Johanna Gimi',
        'ropi': 'Egy ropi naplója'
      }
    },
    {
      id: 'jat_gaming_vilag',
      group: 'jatekos',
      topicTag: 'gaming_term',
      basic: true,
      prompt: 'Ismert videójáték-karakter, tárgy vagy gaming kifejezés',
      hint: 'Pl. karakter, tárgy, fegyver vagy népszerű gaming kifejezés',
      person: false,
      tiers: {
        1: 'Mario|Pikachu|Creeper|Steve|Luigi|Sonic|Pac-Man|Master Chief|Kratos',
        2: 'Link|Zelda|Kirby|Yoshi|Bowser|Geralt|Lara Croft|CJ|Niko Bellic|Trevor|Ezio|Scorpion',
        3: 'Spawn|Respawn|Noob|Pro|Lag|Ping|FPS|NPC|Boss|Loot|Quest|XP|HP|Mana|Cooldown',
        4: 'Campelés|Nerf|Buff|Meta|DLC|Mod|Skin|Twitch|E-sport|Speedrun|Easter egg|Checkpoint|Save|Cheat|AFK|GG',
        5: 'Diamond|Redstone|Ender Dragon|Nether|Enderman|Pokéball|Charizard|Mewtwo|Triforce|Master Sword|Buster Sword|Portal Gun|Gravity Gun|Estus Flask',
        6: 'Hitbox|Framerate|Shader|Texture pack|Ray tracing|Crossplay|Permadeath|New Game Plus|Side quest|Grind|Farmolás|DPS|Tank|Healer|Support|Jungler|Carry',
        7: 'Bhop|Rocket jump|Air strafe|Strafe|Kite|Aggro|Wipe|Raid|Dungeon|Guild|Clan|Gank|Smurf|Tilt|Clutch|Ace|Eco round|Force buy|Save round|Wallbang|Quickscope|Noscope|Drop|Gacha|Lootbox|Microtransaction|Early access|Game over|Combo|Fatality|Headshot|One shot'
      },
      aliases: {
        'ggwp': 'GG',
        'pokeball': 'Pokéball',
        'carl johnson': 'CJ',
        'camper': 'Campelés',
        'camping': 'Campelés',
        'farming': 'Farmolás',
        'esport': 'E-sport',
        'easteregg': 'Easter egg',
        'hp bar': 'HP',
        'ng+': 'New Game Plus'
      }
    },
    {
      id: 'jat_anime_manga',
      group: 'jatekos',
      topicTag: 'anime',
      prompt: 'Ismert anime, manga vagy anime karakter',
      hint: 'Pl. népszerű japán animációs sorozat, manga vagy ismert szereplő',
      person: false,
      tiers: {
        1: 'Pokémon|Naruto|Dragon Ball|One Piece|Death Note|Attack on Titan|Demon Slayer',
        2: 'Goku|Vegeta|Luffy|Pikachu|Sasuke|Light Yagami|L|Eren Yeager|Levi|Totoro|Spirited Away',
        3: 'Sailor Moon|Yu-Gi-Oh|Digimon|Bleach|Hunter x Hunter|My Hero Academia|Jujutsu Kaisen|Chainsaw Man|Spy x Family|Tokyo Ghoul|One Punch Man',
        4: 'Fullmetal Alchemist|Cowboy Bebop|Neon Genesis Evangelion|Akira|Ghost in the Shell|Princess Mononoke|Howl\'s Moving Castle|Your Name|JoJo|Berserk',
        5: 'Haikyuu|Blue Lock|Kuroko no Basket|Slam Dunk|Inuyasha|Fairy Tail|Black Clover|Dr. Stone|Vinland Saga|Mob Psycho 100|Steins;Gate|Code Geass',
        6: 'Gojo Satoru|Tanjiro|Nezuko|Mikasa|Zoro|Sanji|Itachi|Kakashi|Saitama|Edward Elric|Shinji|Spike Spiegel|Kaneki|Anya Forger',
        7: 'Frieren|Violet Evergarden|Made in Abyss|Monster|Parasyte|Erased|Clannad|Angel Beats|Toradora|Kaguya-sama|Bocchi the Rock|Oshi no Ko|Solo Leveling|Dandadan|Sakamoto Days|Kaiju No. 8|Gintama|Samurai Champloo|Trigun|Hellsing|Trigun Stampede|Fate|Sword Art Online|Re:Zero|Konosuba|Overlord'
      },
      aliases: {
        'pokemon': 'Pokémon',
        'dbz': 'Dragon Ball',
        'aot': 'Attack on Titan',
        'jjk': 'Jujutsu Kaisen',
        'mha': 'My Hero Academia',
        'opm': 'One Punch Man',
        'fma': 'Fullmetal Alchemist',
        'evangelion': 'Neon Genesis Evangelion',
        'sao': 'Sword Art Online',
        'hxh': 'Hunter x Hunter',
        'chihiro': 'Spirited Away'
      }
    },
    {
      id: 'jat_meme_szleng',
      group: 'jatekos',
      topicTag: 'slang',
      basic: true,
      prompt: 'Ismert magyar vagy internetes szleng, mém-kifejezés',
      hint: 'Pl. fiatalok szlengje, netes rövidítés vagy ismert mém',
      person: false,
      tiers: {
        1: 'Cringe|Király|LOL|BRB|OMG|BTW|Chill|Vibe|Bro|Tesó',
        2: 'Flex|Ghosting|Hype|Spoiler|Troll|Viral|Meme|Ratio|Based|Sus|NPC',
        3: 'Rizz|Gyatt|Sigma|Alpha|Skibidi|Cap|No cap|Slay|Mid|Goated|GOAT|POV',
        4: 'Bármit|Kamu|Béna|Zsír|Állat|Brutál|Durva|Sirály|Kafa|Császár|Fain|Frankó',
        5: 'Lit|Dope|Fire|Bussin|Cook|Let him cook|Touch grass|Simp|Stan|Cope|Seethe|Ragebait|Clickbait',
        6: 'Brainrot|Aura|Delulu|Ate|Periodt|Tea|Spill the tea|Lowkey|Highkey|Valid|Bet|Fr|Ong|Tbh|Imo|Idk|Smh|Irl',
        7: 'Doge|Rickroll|Pepe|Gigachad|Stonks|This is fine|Hide the pain Harold|Arató András|Bojler eladó|Főnök|Bástya|Pacekos|Büfé|Sörhas|Tuti|Tutira|Zseniális|Gáz|Zsozsó|Lóvé|Zsé|Kajás|Kaja|Pia|Meló|Kégli|Verdás|Verda|Csaj|Pasi|Arc|Tag|Fazon|Patika|Zsíros'
      },
      aliases: {
        'harold': 'Hide the pain Harold',
        'arato': 'Arató András',
        'bojler': 'Bojler eladó',
        'goat': 'GOAT',
        'nocap': 'No cap',
        'bussin': 'Bussin',
        'rick roll': 'Rickroll',
        'teso': 'Tesó',
        'lové': 'Lóvé'
      }
    },
    {
      id: 'jat_rajzfilm_gyerekkor',
      group: 'jatekos',
      topicTag: 'cartoon',
      basic: true,
      prompt: 'Ismert külföldi rajzfilm vagy rajzfilmfigura',
      hint: 'Pl. klasszikus tévés rajzfilm, Disney-, Pixar- vagy Cartoon Network-karakter',
      person: false,
      tiers: {
        1: 'Tom és Jerry|SpongyaBob|Mickey egér|Donald kacsa|Scooby-Doo|Hupikék törpikék|Gyalogkakukk',
        2: 'Tapsi Hapsi|Garfield|Flinstones|Simpson család|South Park|Family Guy|Futurama|Rick és Morty|A kis vakond',
        3: 'Ben 10|Pindúr pandúrok|Dexter laboratóriuma|Bátor, a gyáva kutya|Kalandra fel|Gumball|Phineas és Ferb|Gravity Falls|Peppa malac|Mancs őrjárat',
        4: 'Bárány Shaun|Patrik|Tunyasáp|Rák úr|Plankton|Homér|Bart|Bütyök|Donald|Goofy|Plútó|Minnie|Chip és Dale',
        5: 'Micimackó|Malacka|Tigris|Füles|Pinokkió|Dumbo|Bambi|Pán Péter|Pochahontas|Mulan|Simba|Timon|Pumba|Aladdin|Dzsini',
        6: 'Kim Possible|Szamuráj Jack|Johnny Bravo|Cow és Chicken|Boci és Pipi|Ed Edd és Eddy|Fosterék háza|Csipet csapat|Gummimacik|Kacsamesék|Balu kapitány',
        7: 'Avatar|Aang|Zuko|Korra|Steven Universe|Regular Show|Parkműsor|Teen Titans|Tini titánok|Winx Club|Totally Spies|Született kémek|Brazíliai|Oggy|Larva|Pingu|Bob, a mester|Thomas, a gőzmozdony|Postás Pat|Pókember|Batman|X-Men|Hanna-Barbera|Lajka|Lúdas|Sziporka|Puszedli|Csuporka|Csőrike|Szilveszter|Prérifarkas'
      },
      aliases: {
        'spongyabob': 'SpongyaBob',
        'tom es jerry': 'Tom és Jerry',
        'simpson': 'Simpson család',
        'flintstones': 'Flinstones',
        'frédi és béni': 'Flinstones',
        'fredi es beni': 'Flinstones',
        'kisvakond': 'A kis vakond',
        'mickey': 'Mickey egér',
        'bugs bunny': 'Tapsi Hapsi',
        'kacsamesek': 'Kacsamesék',
        'parkmusor': 'Parkműsor',
        'scooby': 'Scooby-Doo'
      }
    },
    {
      id: 'jat_foci_vilagsztar',
      group: 'jatekos',
      topicTag: 'football_star',
      prompt: 'Világhírű focista vagy edző',
      hint: 'Pl. mai szupersztár, legenda, aranylabdás vagy sztáredző',
      person: true,
      tiers: {
        1: 'Lionel Messi|Cristiano Ronaldo|Neymar|Kylian Mbappé|Erling Haaland|Pelé|Diego Maradona|Ronaldinho',
        2: 'Zinedine Zidane|David Beckham|Ronaldo Nazário|Robert Lewandowski|Mohamed Salah|Karim Benzema|Luka Modrić|Vinícius Jr|Jude Bellingham|Lamine Yamal',
        3: 'Thierry Henry|Ibrahimović|Wayne Rooney|Steven Gerrard|Frank Lampard|Xavi|Andrés Iniesta|Sergio Ramos|Gerard Piqué|Manuel Neuer|Gianluigi Buffon|Iker Casillas',
        4: 'Franz Beckenbauer|Johan Cruyff|Marco van Basten|Ruud Gullit|Paulo Maldini|Alessandro Del Piero|Francesco Totti|Andrea Pirlo|Roberto Carlos|Cafu|Kaká|Rivaldo',
        5: 'Kevin De Bruyne|Harry Kane|Antoine Griezmann|Pedri|Gavi|Toni Kroos|N\'Golo Kanté|Sadio Mané|Son Heung-min|Virgil van Dijk|Alisson|Thibaut Courtois',
        6: 'Pep Guardiola|Jürgen Klopp|Carlo Ancelotti|José Mourinho|Alex Ferguson|Arsène Wenger|Diego Simeone|Zlatan|Didier Drogba|Samuel Eto\'o|Gareth Bale|Eden Hazard|Wesley Sneijder',
        7: 'George Best|Bobby Charlton|Eusébio|Gerd Müller|Michel Platini|Roberto Baggio|Gabriel Batistuta|Romário|Sócrates|Zico|Dino Zoff|Lev Jasin|Lothar Matthäus|Jürgen Klinsmann|Rudi Völler|Oliver Kahn|Philipp Lahm|Bastian Schweinsteiger|Cesc Fàbregas|David Villa|Fernando Torres|Raúl|Luis Suárez|Edinson Cavani|Diego Forlán|Ángel Di María|Sergio Agüero|Carlos Tévez|Robin van Persie|Arjen Robben|Franck Ribéry|Thomas Müller|Ilkay Gündogan|Bernardo Silva|Bruno Fernandes|Rúben Dias|Rodri|Bukayo Saka|Cole Palmer|Phil Foden'
      },
      aliases: {
        'messi': 'Lionel Messi',
        'ronaldo': 'Cristiano Ronaldo',
        'cr7': 'Cristiano Ronaldo',
        'mbappe': 'Kylian Mbappé',
        'haaland': 'Erling Haaland',
        'zidane': 'Zinedine Zidane',
        'zlatan': 'Ibrahimović',
        'ibra': 'Ibrahimović',
        'maradona': 'Diego Maradona',
        'guardiola': 'Pep Guardiola',
        'klopp': 'Jürgen Klopp',
        'mourinho': 'José Mourinho',
        'vini': 'Vinícius Jr',
        'modric': 'Luka Modrić',
        'lewa': 'Robert Lewandowski'
      }
    },
    {
      id: 'jat_szupermarket_termek',
      group: 'jatekos',
      topicTag: 'grocery',
      basic: true,
      prompt: 'Dolog, amit bevásárláskor a kosárba teszel',
      hint: 'Pl. tejtermék, pékáru, alapvető élelmiszer vagy háztartási cikk',
      person: false,
      tiers: {
        1: 'Kenyér|Tej|Tojás|Vaj|Sajt|Liszt|Cukor|Só|Olaj|WC-papír',
        2: 'Zsemle|Kifli|Joghurt|Tejföl|Túró|Kefír|Szalámi|Sonka|Csirkemell|Tészta|Rizs|Krumpli',
        3: 'Virsli|Kolbász|Bacon|Konzerv|Ketchup|Mustár|Majonéz|Ecet|Kávé|Tea|Ásványvíz|Üdítő',
        4: 'Bors|Fűszerpaprika|Margarin|Tejszín|Szalonna|Darálthús|Hal|Zöldség|Gyümölcs|Müzli|Zabpehely|Lekvár|Méz',
        5: 'Mosószer|Öblítő|Mosogatószer|Szivacs|Szemeteszsák|Alufólia|Sütőpapír|Folpack|Papírtörlő|Szappan|Fogkrém|Sampon',
        6: 'Sütőpor|Vaníliás cukor|Élesztő|Zsemlemorzsa|Kukoricapehely|Tortilla|Pesto|Paradicsomszósz|Szójaszósz|Olívaolaj|Kókusztej|Mandulatej|Zabtej',
        7: 'Buzakeményítő|Zselatin|Kakaópor|Darált dió|Darált mák|Csicseriborsó|Vöröslencse|Quinoa|Bulgur|Kuszkusz|Chia mag|Lenmag|Tökmag|Napraforgómag|Mazsola|Aszalt szilva|Szárított paradicsom|Kapribogyó|Olívabogyó|Savanyú káposzta|Csemegeuborka|Torma|Babkonzerv|Kukoricakonzerv|Tonhalkonzerv|Májkrém|Hummusz|Tojásmentes tészta|Vízkőoldó|Ablaktisztító|Fehérítő|Súrolószer'
      },
      aliases: {
        'wc papir': 'WC-papír',
        'etolaj': 'Olaj',
        'burgi': 'Krumpli',
        'burgonya': 'Krumpli',
        'kefir': 'Kefír',
        'csirke': 'Csirkemell',
        'parizer': 'Sonka',
        'tejfol': 'Tejföl',
        'turo': 'Túró',
        'mosogato': 'Mosogatószer',
        'kukazsak': 'Szemeteszsák'
      }
    },
    {
      id: 'jat_udvari_partijatek',
      group: 'jatekos',
      topicTag: 'party_game',
      basic: true,
      prompt: 'Klasszikus udvari, papíros vagy partijáték',
      hint: 'Pl. gyerekkori udvari játék, iskolai papíros játék vagy bulijáték',
      person: false,
      tiers: {
        1: 'Bújócska|Fogócska|Kidobós|Ország-város|Amőba|Kő-papír-olló|Felelsz vagy mersz',
        2: 'Activity|Tabu|Twister|Székfoglaló|Akasztófa|Torpedó|Barkochba|Adj király katonát|Ipi-apacs',
        3: 'Ugróiskola|Gumizás|Ugrálókötelezés|Pörgős|Súgójáték|Amerikából jöttem|Föld-víz-levegő|Szoborjáték|Körjáték|Gólya',
        4: 'Békaugrás|Zsákban futás|Tojásfutás|Kötélhúzás|Kacsa-kacsa-liba|Vakond|Szamár|Fekete Péter|Maffia|Vérfarkas|Kacsintós gyilkos',
        5: 'Kígyó|Stop|Tűz-víz-repülő|Városnév|Szólánc|Kérem a következőt|Soha nem még|Két igaz egy hamis|Ki vagyok én|Fejbeverős',
        6: 'Cápafogó|Keresztfogó|Mérgezett labda|Házmester|Kincsvadászat|Pantomim|Távbeszélő|Rajzolós|Titkos írás|Papírrepülő verseny|Körbe-körbe',
        7: 'Búgócsiga|Golyózás|Üveggolyó|Kacsa|Pálcikázás|Mikádó|Fekete-fehér igen-nem|Ne mondd ki|Ki nevet a végén|Színre színt|Guggolós fogó|Páros fogó|Láncfogó|Mentsd meg a királyt|Tízpróba|Pókfoci|Dekázás|Falazós|Kettősfogó|Kártyavár|Építőkocka|Sörpingpong|Flip cup|Kings cup|Charades|Heads Up'
      },
      aliases: {
        'bujocska': 'Bújócska',
        'fogocska': 'Fogócska',
        'kidobos': 'Kidobós',
        'orszag varos': 'Ország-város',
        'ko papir ollo': 'Kő-papír-olló',
        'amoeba': 'Amőba',
        'felelsz vagy mersz': 'Felelsz vagy mersz',
        'szekfoglalo': 'Székfoglaló',
        'werewolf': 'Vérfarkas',
        'beer pong': 'Sörpingpong',
        'beerpong': 'Sörpingpong'
      }
    },
    {
      id: 'jat_auto_modell',
      group: 'jatekos',
      topicTag: 'car_model',
      prompt: 'Ismert autómodell (konkrét típus)',
      hint: 'Pl. népszerű családi autó, magyar klasszikus vagy híres sportkocsi típus',
      person: false,
      tiers: {
        1: 'Volkswagen Golf|Suzuki Swift|Skoda Octavia|Ford Mustang|Toyota Corolla|BMW M3|Porsche 911',
        2: 'Volkswagen Passat|Volkswagen Polo|Opel Astra|Opel Corsa|Ford Focus|Toyota Yaris|Audi A4|Audi A3|Honda Civic|Lada Niva',
        3: 'Trabant 601|Wartburg 353|Lada 2105|Skoda Fabia|Skoda Superb|Suzuki Vitara|Dacia Duster|Renault Clio|Peugeot 206|Fiat 500|Mini Cooper',
        4: 'Ferrari F40|Ferrari Enzo|Lamborghini Aventador|Lamborghini Countach|Bugatti Veyron|Bugatti Chiron|McLaren F1|Nissan GT-R|Toyota Supra|Mazda MX-5|Mazda RX-7',
        5: 'Tesla Model 3|Tesla Model S|Tesla Model Y|Mercedes G-osztály|Mercedes S-osztály|Audi TT|Audi R8|BMW E30|BMW E46|BMW X5|Subaru Impreza|Mitsubishi Lancer Evolution',
        6: 'Volkswagen Bogár|Citroën 2CV|Renault 4|Ford T-modell|DeLorean DMC-12|Chevrolet Camaro|Chevrolet Corvette|Dodge Charger|Dodge Challenger|Jeep Wrangler|Land Rover Defender',
        7: 'Porsche Carrera GT|Porsche Taycan|Alfa Romeo Giulia|Alfa Romeo Giulietta|Lancia Delta|Lancia Stratos|Saab 900|Volvo 240|Volvo XC90|Lexus LFA|Honda NSX|Honda S2000|Nissan 350Z|Nissan Skyline|Mitsubishi Pajero|Toyota Land Cruiser|Toyota Prius|Hyundai i30|Kia Ceed|Seat Leon|Seat Ibiza|Dacia Logan|Dacia Sandero|Fiat Panda|Fiat Multipla|Peugeot 205|Renault Megane|Citroën DS|Jaguar E-Type|Aston Martin DB5|Maserati GranTurismo|Pagani Zonda|Koenigsegg Jesko'
      },
      aliases: {
        'golf': 'Volkswagen Golf',
        'vw golf': 'Volkswagen Golf',
        'passat': 'Volkswagen Passat',
        'swift': 'Suzuki Swift',
        'vitara': 'Suzuki Vitara',
        'octavia': 'Skoda Octavia',
        'astra': 'Opel Astra',
        'mustang': 'Ford Mustang',
        'bogar': 'Volkswagen Bogár',
        'beetle': 'Volkswagen Bogár',
        'trabant': 'Trabant 601',
        'wartburg': 'Wartburg 353',
        'gtr': 'Nissan GT-R',
        'supra': 'Toyota Supra',
        'mx5': 'Mazda MX-5',
        'miata': 'Mazda MX-5',
        'evo': 'Mitsubishi Lancer Evolution',
        'multipla': 'Fiat Multipla',
        'delorean': 'DeLorean DMC-12',
        'g wagon': 'Mercedes G-osztály',
        'model 3': 'Tesla Model 3',
        'model s': 'Tesla Model S'
      }
    }
  );
})(typeof globalThis !== 'undefined' ? globalThis : window);
