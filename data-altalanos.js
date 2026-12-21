(function (root) {
  root.MEDDIG_CATEGORIES = root.MEDDIG_CATEGORIES || [];
  root.MEDDIG_CATEGORIES.push(
    {
      id: 'alt_eu_fovaros',
      group: 'altalanos',
      topicTag: 'capital',
      prompt: 'Európai főváros',
      hint: 'Pl. egy szomszédos vagy távolabbi európai ország fővárosa',
      person: false,
      tiers: {
        1: 'Budapest|Bécs|Párizs|London|Berlin|Róma|Madrid',
        2: 'Prága|Pozsony|Varsó|Bukarest|Belgrád|Zágráb|Amszterdam|Brüsszel|Athén|Lisszabon',
        3: 'Ljubljana|Szófia|Kijev|Stockholm|Oslo|Koppenhága|Helsinki|Dublin|Bern|Moszkva',
        4: 'Vilnius|Riga|Tallinn|Luxembourg|Reykjavík|Szarajevó|Szkopje|Podgorica|Tirana|Chisinau|Kisinyov',
        5: 'Valletta|Nicosia|Andorra la Vella|Monaco|San Marino|Vaduz|Minszk|Pristina|Vatikán',
        6: 'Tbiliszi|Jereván|Baku|Ankara|Nur-Szultán',
        7: 'Tórshavn|Nuuk|Mariehamn|Douglas|Saint Helier|Saint Peter Port|Gibraltár|Longyearbyen'
      },
      aliases: {
        'vienna': 'Bécs',
        'paris': 'Párizs',
        'rome': 'Róma',
        'prague': 'Prága',
        'bratislava': 'Pozsony',
        'warsaw': 'Varsó',
        'bucharest': 'Bukarest',
        'belgrade': 'Belgrád',
        'zagreb': 'Zágráb',
        'brussels': 'Brüsszel',
        'athens': 'Athén',
        'lisbon': 'Lisszabon',
        'sofia': 'Szófia',
        'kyiv': 'Kijev',
        'kiev': 'Kijev',
        'copenhagen': 'Koppenhága',
        'moscow': 'Moszkva',
        'reykjavik': 'Reykjavík',
        'sarajevo': 'Szarajevó',
        'skopje': 'Szkopje',
        'kisinyov': 'Kisinyov',
        'vatikanvaros': 'Vatikán',
        'luxemburg': 'Luxembourg'
      }
    },
    {
      id: 'alt_allat',
      group: 'altalanos',
      topicTag: 'animal',
      basic: true,
      prompt: 'Állatfaj',
      hint: 'Pl. emlős, hüllő, tengeri élőlény vagy rovar',
      person: false,
      tiers: {
        1: 'Kutya|Macska|Oroszlán|Tigris|Elefánt|Ló|Medve',
        2: 'Farkas|Róka|Zsiráf|Zebra|Majom|Kenguru|Panda|Delfin|Cápa|Bálna|Kígyó|Béka|Nyúl|Szarvas',
        3: 'Leopárd|Gepárd|Párduc|Jaguár|Víziló|Orrszarvú|Krokodil|Teknős|Pillangó|Csiga|Sün|Mókus|Borz|Őz|Vaddisznó|Bölény|Teve|Láma|Koala|Jegesmedve|Pingvin|Fóka',
        4: 'Gorilla|Csimpánz|Orángután|Pávián|Hiéna|Sakál|Hiúz|Vidra|Hód|Görény|Menyét|Nyest|Mosómedve|Vörös panda|Tapír|Hangyász|Lajhár|Tatu|Sül|Kacsacsőrű emlős|Polip|Tintahal|Rák|Medúza',
        5: 'Okapi|Szurikáta|Kapibara|Csincsilla|Tengerimalac|Hörcsög|Patkány|Egér|Vakond|Denevér|Kaméleon|Leguán|Gekkó|Varánusz|Komodói sárkány|Aligátor|Szalamandra|Gőte|Axolotl|Rája|Kardhal|Lazac|Harcsa|Ponty|Csuka',
        6: 'Rozsomák|Pézsmatulok|Szajga|Kőszáli kecske|Zerge|Muflon|Dámszarvas|Jávorszarvas|Rénszarvas|Karibu|Alpaka|Vikunya|Puma|Ocelot|Szervál|Karakál|Fossa|Lemur|Makimajom|Gibbon|Mandrill|Pók|Skorpió|Szarvasbogár|Imádkozó sáska|Szitakötő|Méh|Darázs|Hangya|Katica',
        7: 'Tarsier|Aye-aye|Kinkaju|Binturong|Nyílméregbéka|Narvál|Beluga|Lamantin|Dugong|Tengeri tehén|Tengeri vidra|Kardszárnyú delfin|Kék bálna|Bálnacápa|Pörölycápa|Manta rája|Tűzhal|Bohóchal|Csikóhal|Tengeri csillag|Tengeri sün|Korall|Kékgyűrűs polip|Nautilus|Tőrfarkú rák|Sügér|Keszeg|Fogas|Süllő|Kecsege|Viza|Angolna|Muréna|Kobra|Mamba|Csörgőkígyó|Anakonda|Pitón|Vipera|Sikló'
      },
      aliases: {
        'cica': 'Macska',
        'eb': 'Kutya',
        'kameleon': 'Kaméleon',
        'vizilo': 'Víziló',
        'orrszarvu': 'Orrszarvú',
        'rinocerosz': 'Orrszarvú',
        'gepard': 'Gepárd',
        'orka': 'Kardszárnyú delfin',
        'kardszarnyu delfin': 'Kardszárnyú delfin',
        'komodoi varanusz': 'Komodói sárkány',
        'kenguru': 'Kenguru',
        'csiga': 'Csiga',
        'lepke': 'Pillangó',
        'pillango': 'Pillangó'
      }
    },
    {
      id: 'alt_gyumolcs_zoldseg',
      group: 'altalanos',
      topicTag: 'produce',
      basic: true,
      prompt: 'Gyümölcs vagy zöldség',
      hint: 'Pl. gyümölcs, bogyós, hüvelyes vagy zöldségféle',
      person: false,
      tiers: {
        1: 'Alma|Banán|Narancs|Eper|Paradicsom|Krumpli|Burgonya|Répa|Sárgarépa',
        2: 'Körte|Szőlő|Barack|Őszibarack|Sárgabarack|Cseresznye|Meggy|Citrom|Görögdinnye|Sárgadinnye|Uborka|Paprika|Hagyma|Vöröshagyma|Fokhagyma',
        3: 'Málna|Szeder|Áfonya|Ribizli|Szilva|Ananász|Kivi|Mangó|Mandarin|Grépfrút|Káposzta|Saláta|Brokkoli|Karfiol|Borsó|Zöldborsó|Bab|Kukorica|Tök|Cukkini',
        4: 'Spenót|Sóska|Retek|Zeller|Petrezselyem|Karalábé|Padlizsán|Cékla|Édesburgonya|Gomba|Póréhagyma|Lilahagyma|Metélőhagyma|Snidling|Kelbimbó|Kelkáposzta|Spárga|Avokádó|Gránátalma|Datolya|Füge',
        5: 'Egres|Köszméte|Fekete ribizli|Vörös áfonya|Földiszeder|Nektarin|Birs|Birsalma|Naspolya|Som|Galagonya|Csipkebogyó|Papaja|Maracuja|Passiógyümölcs|Licsi|Kókusz|Pomelo|Lime',
        6: 'Sütőtök|Patisszon|Csillagtök|Rukkola|Madársaláta|Endívia|Radicchio|Cikória|Fekete retek|Jégcsapretek|Paszternák|Torma|Édeskömény|Rebarbara|Articsóka|Mángold|Pak choi|Csicseriborsó|Lencse|Vöröslencse|Szójabab|Zöldbab',
        7: 'Kumquat|Kaki|Datolyaszilva|Hurma|Sárkánygyümölcs|Pitaja|Karambola|Csillaggyümölcs|Durián|Mangosztán|Rambután|Guava|Cserimoja|Kiwano|Fügekaktusz|Jujuba|Fanyarka|Homoktövis|Berkenye|Fekete berkenye|Kökény|Bodza|Zöldspárga|Fehér répa|Tarlórépa|Csicsóka|Vízitorma|Bambuszrügy|Okra|Bámia|Batáta|Manióka|Táró|Jamszgyökér'
      },
      aliases: {
        'krumpli': 'Burgonya',
        'repa': 'Sárgarépa',
        'hagyma': 'Vöröshagyma',
        'barack': 'Őszibarack',
        'dinnye': 'Görögdinnye',
        'grapefruit': 'Grépfrút',
        'kaki': 'Datolyaszilva',
        'batata': 'Édesburgonya',
        'edeskrumpli': 'Édesburgonya',
        'snidling': 'Metélőhagyma',
        'koszmete': 'Egres'
      }
    },
    {
      id: 'alt_hangszer',
      group: 'altalanos',
      topicTag: 'instrument',
      prompt: 'Hangszer',
      hint: 'Pl. vonós, fúvós, ütős vagy billentyűs hangszer',
      person: false,
      tiers: {
        1: 'Zongora|Gitár|Hegedű|Dob|Furulya',
        2: 'Fuvola|Trombita|Szaxofon|Cselló|Gordonka|Harmonika|Tangóharmonika|Klarinét|Elektromos gitár|Basszusgitár|Szintetizátor',
        3: 'Hárfa|Oboa|Fagott|Harsona|Kürt|Tuba|Brácsa|Mélyhegedű|Nagybőgő|Bőgő|Cimbalom|Orgona|Pianínó|Ukulele|Bendzsó|Mandolin',
        4: 'Xilofon|Marimba|Vibrafon|Üstdob|Timpani|Cin|Cintányér|Triangulum|Csörgődob|Tamburin|Konga|Bongó|Djembé|Kasznyetta|Kasztanyetta|Tárogató|Citera|Tekenyő|Tekerőlant',
        5: 'Duda|Skót duda|Pánsíp|Okarina|Szájharmonika|Csembaló|Klavikord|Spinét|Lant|Balalajka|Szitár|Didgeridoo|Kalimba|Mbira|Koto|Erhu|Buzuki|Trombitakagyló|Angolkürt|Pikoló',
        6: 'Basszusklarinét|Szopránszaxofon|Altszaxofon|Tenorszaxofon|Baritonszaxofon|Szárnykürt|Kornett|Eufónium|Helikon|Sousaphone|Harangjáték|Glockenspiel|Tubuláris harang|Gong|Tam-tam|Kajón|Cajon|Tabla|Darbuka|Bodorán|Bodhrán',
        7: 'Teremin|Theremin|Martenot-hullámok|Üvegharmonika|Nyckelharpa|Hurdy-gurdy|Kora|Oud|Úd|Saz|Baglama|Domra|Gusli|Zither|Autoharp|Aeolhárfa|Viola da gamba|Líra|Kitara|Aulosz|Szarvkürt|Alpi kürt|Vuvuzela|Kazoo|Doromb|Ütőgardon|Gardon|Koboz|Kantele|Bayan|Bandoneon|Hang|Handpan|Steelpan|Vihuela|Theorba'
      },
      aliases: {
        'szintetizator': 'Szintetizátor',
        'szinti': 'Szintetizátor',
        'szaxofon': 'Szaxofon',
        'szaxi': 'Szaxofon',
        'elektromos gitar': 'Elektromos gitár',
        'villanygitar': 'Elektromos gitár',
        'basszus': 'Basszusgitár',
        'gordonka': 'Cselló',
        'nagybogo': 'Nagybőgő',
        'bogo': 'Nagybőgő',
        'bracsa': 'Brácsa',
        'szajharmonika': 'Szájharmonika',
        'tekerolant': 'Tekerőlant',
        'cajon': 'Kajón',
        'djembe': 'Djembé'
      }
    },
    {
      id: 'alt_szakma',
      group: 'altalanos',
      topicTag: 'job',
      basic: true,
      prompt: 'Szakma vagy foglalkozás',
      hint: 'Pl. kézműves, irodai, egészségügyi vagy műszaki hivatás',
      person: false,
      tiers: {
        1: 'Orvos|Tanár|Rendőr|Tűzoltó|Ügyvéd|Mérnök|Programozó',
        2: 'Szakács|Séf|Pincér|Pék|Hentes|Asztalos|Villanyszerelő|Vízvezeték-szerelő|Ács|Kőműves|Sofőr|Pilóta|Ápoló|Nővér|Fogorvos|Gyógyszerész',
        3: 'Könyvelő|Újságíró|Fotós|Színész|Énekes|Zenész|Festő|Fodrász|Kozmetikus|Autószerelő|Építész|Bíró|Katona|Postás|Eladó|Pénztáros|Ügyfélszolgálatos|Titkárnő|Asszisztens',
        4: 'Állatorvos|Sebész|Pszichológus|Pszichiáter|Fizioterapeuta|Logopédus|Óvónő|Pedagógus|Egyetemi tanár|Kutató|Biológus|Kémikus|Fizikus|Matematikus|Csillagász|Geológus|Régész|Történész|Levélttáros|Könyvtáros',
        5: 'Lakatos|Eszerályos|Esztergályos|Hegesztő|Bádogos|Tetőfedő|Burkoló|Szobafestő|Mázoló|Kertész|Erdész|Vadász|Halász|Mezőgazdász|Borász|Méhész|Cukrász|Pultos|Bártender|Barista|Sommelier|Polgármester',
        6: 'Stewardess|Légiutas-kísérő|Mozdonyvezető|Kalauz|Jegyző|Közjegyző|Végrehajtó|Adótanácsadó|Könyvvizsgáló|Bróker|Befektetési bankár|Projektmenedzser|Rendszergazda|Kiberbiztonsági szakértő|Grafikus|UX tervező|Operatőr|Vágó|Hangmérnök|Rendező|Dramaturg',
        7: 'Órás|Aranyműves|Ötvös|Kovács|Patkolókovács|Bognár|Kádár|Fazekas|Szűcs|Takács|Tímár|Üvegfúvó|Restaurátor|Hangszerkészítő|Lantkészítő|Kéményseprő|Bányász|Tűzszerész|Búvár|Légiforgalmi irányító|Hajóskapitány|Tengerész|Karmester|Koreográfus|Szinkronszínész|Kaszkadőr|Detektív|Magánnyomozó|Aktuárius|Statisztikus|Bioinformatikus|Epidemiológus|Radiológus|Aneszteziológus|Patológus|Szülész|Bába'
      },
      aliases: {
        'doktor': 'Orvos',
        'fejleszto': 'Programozó',
        'informatikus': 'Programozó',
        'szoftverfejleszto': 'Programozó',
        'nover': 'Ápoló',
        'polgarmester': 'Polgármester',
        'ovono': 'Óvónő',
        'sef': 'Szakács',
        'fodrasz': 'Fodrász',
        'stewardess': 'Légiutas-kísérő',
        'legiforgalmi iranyito': 'Légiforgalmi irányító'
      }
    },
    {
      id: 'alt_sportag',
      group: 'altalanos',
      topicTag: 'sport',
      prompt: 'Sportág',
      hint: 'Pl. labdajáték, küzdősport, vízisport vagy téli sport',
      person: false,
      tiers: {
        1: 'Labdarúgás|Foci|Kosárlabda|Tenisz|Úszás|Kézilabda|Vízilabda',
        2: 'Röplabda|Atlétika|Kajak-kenu|Vívás|Torna|Box|Ökölvívás|Kerékpározás|Jégkorong|Hoki|Asztalitenisz|Pingpong|Forma-1|Autóversenyzés',
        3: 'Birkózás|Dzsiudzsicu|Cselgáncs|Judo|Karate|Taekwondo|Kajak|Kenu|Evezés|Vitorlázás|Síelés|Műkorcsolya|Gyorskorcsolya|Golf|Tollaslabda|Fallabda|Squash|Rögbi|Amerikai futball|Baseball',
        4: 'Öttusa|Triatlon|Maraton|Súlylökés|Gerelyhajítás|Magasugrás|Távolugrás|Rúdugrás|Súlyemelés|Sportlövészet|Íjászat|Lovaglás|Díjlovaglás|Díjugratás|Szinkronúszás|Műugrás|Hosszútávúszás|Biatlon|Sífutás|Síugrás|Snowboard',
        5: 'Floorball|Gyeplabda|Jéglabda|Curling|Bob|Szánkó|Szkeleton|Bobszánkó|Rövidpályás gyorskorcsolya|Korcsolyázás|Görkorcsolya|Gördeszkázás|BMX|Mountain bike|Országúti kerékpár|Pályakerékpár|Crossfit|Kettőspáros evezés|Sárkányhajózás|Kitesurf|Szörf|Hullámlovaglás',
        6: 'Krikett|Lacrosse|Póló|Lovaspóló|Snooker|Biliárd|Darts|Bowling|Teke|Petanque|Bocsa|Korfball|Strandfoci|Strandröplabda|Strandkézilabda|Ritmikus gimnasztika|Trambulin|Falmaszás|Sportmászás|Bouldering|Tájfutás|Kempo|Kick-box|Muay thai|MMA|Szumó',
        7: 'Sepak takraw|Kabaddi|Pelota|Hurling|Gael futball|Padel|Pickleball|Párbajtőr|Tőr|Kardvívás|Kétkezes evezés|Légiakrobatika|Siklóernyőzés|Vitorlázórepülés|Műrepülés|Rally|Motokrossz|Enduro|Speedway|Salakmotor|Vízisí|Wakeboard|Búvárkodás|Szabadtüdős merülés|Hőlégballonozás|Északi összetett|Jégtánc|Sziklamászás|Kötélhúzás|Célbalövés|Skeet|Trap'
      },
      aliases: {
        'foci': 'Labdarúgás',
        'pingpong': 'Asztalitenisz',
        'hoki': 'Jégkorong',
        'box': 'Ökölvívás',
        'boksz': 'Ökölvívás',
        'judo': 'Cselgáncs',
        'kosar': 'Kosárlabda',
        'kezi': 'Kézilabda',
        'vizipolo': 'Vízilabda',
        'squash': 'Fallabda',
        'f1': 'Forma-1',
        'falmaszas': 'Sportmászás'
      }
    },
    {
      id: 'alt_automarka',
      group: 'altalanos',
      topicTag: 'car',
      prompt: 'Autómárka',
      hint: 'Pl. európai, japán, amerikai vagy koreai gyártó',
      person: false,
      tiers: {
        1: 'Volkswagen|BMW|Mercedes|Audi|Ford|Opel|Toyota|Suzuki',
        2: 'Skoda|Renault|Peugeot|Fiat|Honda|Mazda|Nissan|Hyundai|Kia|Volvo|Tesla',
        3: 'Citroen|Seat|Dacia|Mitsubishi|Subaru|Lexus|Porsche|Ferrari|Lamborghini|Jeep|Land Rover|Chevrolet|Mini|Smart',
        4: 'Alfa Romeo|Lancia|Maserati|Jaguar|Bentley|Rolls-Royce|Aston Martin|Bugatti|McLaren|Chrysler|Dodge|Cadillac|Lincoln|Buick|GMC|Infiniti|Acura|Saab|Cupra|DS',
        5: 'BYD|MG|Polestar|Rivian|Lucid|Nio|Geely|Chery|SsangYong|KGM|Isuzu|Daihatsu|Lada|Trabant|Wartburg|Zastava|Moszkvics|Datsun|Pontiac|Oldsmobile|Plymouth|Hummer|Ram',
        6: 'Koenigsegg|Pagani|Lotus|Caterham|Morgan|TVR|Alpine|Abarth|Pininfarina|DeLorean|Fisker|Karma|Genesis|Maybach|Brabus|Alpina|Tatra|Praga|ARO|Oltcit|Ikarus|Rába|Csepel',
        7: 'Spyker|Wiesmann|Gumpert|Apollo|Rimac|Donkervoort|Ginetta|Noble|Ariel|BAC|Radical|Hennessey|Saleen|Vector|Tucker|Studebaker|Packard|Hudson|Nash|Panhard|Delahaye|Talbot|Simca|Matra|Rover|MG Rover|Austin|Morris|Triumph|Vauxhall|Holden|Perodua|Proton|Tata|Mahindra|Hindustan|VinFast|Togg|Xpeng|Li Auto|Zeekr|Hongqi'
      },
      aliases: {
        'vw': 'Volkswagen',
        'merci': 'Mercedes',
        'mercedes-benz': 'Mercedes',
        'skoda': 'Skoda',
        'škoda': 'Skoda',
        'citroen': 'Citroen',
        'citroën': 'Citroen',
        'lambo': 'Lamborghini',
        'alfa': 'Alfa Romeo',
        'trabi': 'Trabant',
        'zsiga': 'Lada',
        'ziguli': 'Lada',
        'chevy': 'Chevrolet',
        'landrover': 'Land Rover',
        'rolls': 'Rolls-Royce'
      }
    },
    {
      id: 'alt_olasz_varos',
      group: 'altalanos',
      topicTag: 'city',
      prompt: 'Olasz város',
      hint: 'Pl. nagyváros, kikötőváros vagy történelmi kisváros',
      person: false,
      tiers: {
        1: 'Róma|Milánó|Velence|Nápoly|Firenze',
        2: 'Torino|Bologna|Verona|Pisa|Genova|Palermo|Bari',
        3: 'Catania|Padova|Trieszt|Rimini|Siena|Perugia|Párma|Modena|Bergamo|Brescia|Cagliari',
        4: 'Lucca|Ravenna|Ferrara|Mantova|Vicenza|Treviso|Udine|Trento|Bolzano|Como|Sanremo|La Spezia|Livorno|Ancona|Pescara|Salerno|Pompeji|Sorrento|Amalfi|Taormina|Messina|Siracusa',
        5: 'Lecce|Brindisi|Taranto|Reggio Calabria|Catanzaro|Cosenza|Potenza|Matera|Foggia|L’Aquila|Terni|Arezzo|Pistoia|Prato|Grosseto|Viterbo|Civitavecchia|Tivoli|Ostia|Anzio|Caserta|Benevento|Avellino|Olbia|Sassari|Alghero',
        6: 'Assisi|Orvieto|Gubbio|Spoleto|Urbino|Pesaro|Fano|Ascoli Piceno|Macerata|Reggio Emilia|Piacenza|Cremona|Pavia|Varese|Lecco|Monza|Sondrio|Aosta|Novara|Asti|Alba|Cuneo|Alessandria|Biella|Savona|Imperia|Portofino|Rapallo|Viareggio|Carrara|Pietrasanta|San Gimignano|Volterra|Cortona|Montepulciano|Montalcino',
        7: 'Cortina d’Ampezzo|Merano|Bressanone|Belluno|Gorizia|Pordenone|Chioggia|Murano|Burano|Rovereto|Riva del Garda|Sirmione|Desenzano|Bellagio|Varenna|Stresa|Ivrea|Saluzzo|Ventimiglia|Alassio|Finale Ligure|Sestri Levante|Riomaggiore|Monterosso|Vernazza|Manarola|Corniglia|Pienza|Chiusi|Pitigliano|Todi|Norcia|Bevagna|Montefalco|Sulmona|Vasto|Termoli|Vieste|Otranto|Gallipoli|Alberobello|Ostuni|Polignano a Mare|Trani|Tropea|Scilla|Cefalù|Agrigento|Noto|Ragusa|Modica|Erice|Marsala|Trapani|Carloforte|Orgosolo'
      },
      aliases: {
        'roma': 'Róma',
        'milano': 'Milánó',
        'venezia': 'Velence',
        'napoli': 'Nápoly',
        'florence': 'Firenze',
        'trieste': 'Trieszt',
        'turin': 'Torino',
        'pompei': 'Pompeji',
        'laquila': 'L’Aquila',
        'syruacusa': 'Siracusa',
        'syracuse': 'Siracusa'
      }
    },
    {
      id: 'alt_madar',
      group: 'altalanos',
      topicTag: 'bird',
      prompt: 'Madárfaj',
      hint: 'Pl. énekesmadár, ragadozó, vízimadár vagy egzotikus madár',
      person: false,
      tiers: {
        1: 'Galamb|Veréb|Sas|Gólya|Hattyú|Bagoly|Kacsa|Varjú',
        2: 'Fecske|Rigó|Fekete rigó|Cinke|Széncinke|Harkály|Fácán|Páva|Papagáj|Pingvin|Sirály|Strucc|Flamingó|Pulyka|Tyúk|Kakas|Liba',
        3: 'Sólyom|Vércse|Héja|Karvaly|Ölyv|Keselyű|Holló|Szarka|Csóka|Szajkó|Seregély|Pacsirta|Fülemüle|Vörösbegy|Kakukk|Búbos banka|Jégmadár|Gém|Szürke gém|Kócsag|Kormorán|Pelikán|Gödény|Daru',
        4: 'Szirti sas|Rétisas|Parlagi sas|Vándorsólyom|Kerecsensólyom|Uhu|Gyöngybagoly|Macskabagoly|Fülesbagoly|Kuvik|Túzok|Fogoly|Fürj|Bíbic|Szalonka|Gólyatöcs|Gulipán|Lile|Búbos vöcsök|Kárókatona|Tőkés réce|Nyári lúd|Albatrosz|Fregattmadár',
        5: 'Tukán|Kolibri|Ara|Kakadu|Hullámos papagáj|Nimfapapagáj|Kanári|Pinty|Zöldike|Tengelic|Süvöltő|Csíz|Ökörszem|Királyka|Csuszka|Fakusz|Barázdabillegető|Rozsdafarkú|Kerti rozsdafarkú|Sárgarigó|Csonttollú|Gyurgyalag|Lappantyú|Sarlósfecske',
        6: 'Emu|Kazuár|Nandu|Kivi|Kakapó|Kea|Lunda|Hoacin|Kígyászkeselyű|Titkármadár|Királypingvin|Császárpingvin|Marabu|Íbisz|Kanálcsőrű gém|Bölömbika|Haris|Vízirigó|Zöld küllő|Fekete harkály|Nagy fakopáncs|Búbos pacsirta|Mezei pacsirta|Kék vércse',
        7: 'Billegető|Bajszos sármány|Citromsármány|Kenderike|Keresztcsőrű|Meggyvágó|Léprigó|Énekes rigó|Fenyőrigó|Kék cinege|Fenyvescinege|Barátcinege|Őszapó|Függőcinege|Barkóscinege|Kerti poszáta|Barátposzáta|Nádirigó|Foltos nádiposzáta|Csilpcsalpfüzike|Fitiszfüzike|Tövisszúró gébics|Nagy őrgébics|Kék begymadár|Kékbegy|Kőforgató|Piroscsőrű csóka|Kék csóka|Vörös kánya|Barna kánya|Halászsas|Kígyászölyv|Békászó sas|Darázsölyv|Rétihéja|Fehér gólya|Fekete gólya|Dankasirály|Küszvágó csér|Kis csér|Füsti fecske|Molnárfecske|Partifecske|Sarki lúd|Vörösnyakú lúd|Cigányréce|Üstökösréce'
      },
      aliases: {
        'csirke': 'Tyúk',
        'bubosbanka': 'Búbos banka',
        'jegmadar': 'Jégmadár',
        'sargargo': 'Sárgarigó',
        'kakapo': 'Kakapó',
        'tokes rece': 'Tőkés réce',
        'szencinke': 'Széncinke',
        'fusti fecske': 'Füsti fecske'
      }
    },
    {
      id: 'alt_fa_virag',
      group: 'altalanos',
      topicTag: 'plant',
      prompt: 'Fa vagy virág',
      hint: 'Pl. lombhullató fa, fenyő, kerti vagy vadvirág',
      person: false,
      tiers: {
        1: 'Tölgy|Tölgyfa|Fenyő|Fenyőfa|Rózsa|Tulipán|Napraforgó',
        2: 'Nyírfa|Bükk|Bükkfa|Hárs|Hársfa|Fűzfa|Szomorúfűz|Akác|Hóvirág|Ibolya|Liliom|Szegfű|Margaréta|Pipacs|Pitypang|Gyermekláncfű',
        3: 'Juhar|Juharfa|Gesztenye|Vadgesztenye|Diófa|Almafa|Cseresznyefa|Meggyfa|Barackfa|Szilvafa|Körtefa|Kőris|Éger|Nyárfa|Pálma|Orchidea|Nárcisz|Jácint|Krizantém|Levendula|Muskátli|Kaktusz',
        4: 'Ciprus|Cédrus|Lucfenyő|Erdeifenyő|Feketefenyő|Vörösfenyő|Tiszafa|Tuja|Platán|Eperfa|Fügefa|Olajfa|Mandulafa|Magnólia|Liliomfa|Orgona|Jázmin|Forsythia|Aranyeső|Bazsarózsa|Pünkösdi rózsa|Kamilla|Körömvirág|Búzavirág|Kéknefelejcs|Nefelejcs|Gyöngyvirág',
        5: 'Begónia|Petúnia|Dália|Kardvirág|Gladiólusz|Írisz|Nőszirom|Sáfrány|Krókusz|Kankalin|Szellőrózsa|Hérics|Tavaszi hérics|Kövirózsa|Aloe vera|Lótusz|Tavirózsa|Hibiszkusz|Leander|Rododendron|Hortenzia|Klemátisz|Borostyán|Fagyöngy',
        6: 'Bonsai|Mamutfenyő|Ginkgo|Páfrányfenyő|Baobab|Majomkenyérfa|Eukaliptusz|Bambusz|Mahagóni|Ébenfa|Teakfa|Szekvoja|Szilfa|Gyertyán|Som|Galagonya|Kökény|Bodza|Zelkova|Katalpa|Szivarfa|Császárfa|Paulownia|Fehér nyár|Rezgő nyár|Berkenye|Madárberkenye',
        7: 'Boglárka|Csillagvirág|Keltike|Odvas keltike|Tőzike|Kakukkfű|Orbáncfű|Zsálya|Rozmaring|Cickafark|Papsajt|Mályva|Mocsári gólyahír|Gólyahír|Sárga nőszirom|Békakonty|Kosbor|Boldogasszony papucsa|Leánykökörcsin|Kökörcsin|Magyar kikerics|Őszi kikerics|Szarvasgyökér|Tátika|Szarkaláb|Bársonyvirág|Büdöske|Pompás kúpvirág|Kúpvirág|Echinacea|Bíbor kasvirág|Pompás őszirózsa|Őszirózsa|Harangvirág|Pimpó|Zuzmó|Csarab|Hangafű|Havasi gyopár|Árvácska|Törökszegfű|Csillagfürt|Szentjánoskenyérfa|Tamariszkusz|Oleander|Banyánfa|Mangrove|Jukkapálma|Agávé'
      },
      aliases: {
        'tolgy': 'Tölgyfa',
        'bukk': 'Bükkfa',
        'nyir': 'Nyírfa',
        'hars': 'Hársfa',
        'fuz': 'Fűzfa',
        'fenyo': 'Fenyőfa',
        'pitypang': 'Gyermekláncfű',
        'punkosdi rozsa': 'Bazsarózsa',
        'aranyeso': 'Aranyeső',
        'gladiolus': 'Kardvirág',
        'oleander': 'Leander',
        'gyongyvirag': 'Gyöngyvirág'
      }
    },
    {
      id: 'alt_testresz',
      group: 'altalanos',
      topicTag: 'body',
      basic: true,
      prompt: 'Testrész vagy belső szerv',
      hint: 'Pl. végtag, csont, érzékszerv vagy belső szerv',
      person: false,
      tiers: {
        1: 'Fej|Kéz|Láb|Szív|Szem|Fül|Orr|Száj',
        2: 'Kar|Ujj|Térd|Könyök|Váll|Hát|Has|Nyak|Fog|Nyelv|Tüdő|Máj|Vese|Gyomor|Agy|Bőr',
        3: 'Boka|Csukló|Comb|Lábszár|Vádli|Talp|Sarok|Lábujj|Hüvelykujj|Tenyér|Kézfej|Köröm|Haj|Szemöldök|Szempilla|Orca|Áll|Homlok|Mellkas|Csípő|Derék|Bél|Vakbél|Lép|Hasnyálmirigy',
        4: 'Koponya|Gerinc|Csigolya|Borda|Szegycsont|Kulcscsont|Lapocka|Medence|Combcsont|Sípcsont|Szárkapocscsont|Orsócsont|Singcsont|Felkarcsont|Térdkalács|Achilles-ín|Rekeszizom|Nyelőcső|Légcső|Gége|Garat|Mandula|Pajzsmirigy|Epehólyag|Húgyhólyag|Méh',
        5: 'Kisagy|Agytörzs|Hipotalamusz|Hipofízis|Agyalapi mirigy|Tobozmirigy|Mellékvese|Csecsemőmirigy|Nyirokcsomó|Hörgő|Hörgőcske|Tüdőhólyagocska|Szívkamra|Szívpitvar|Aorta|Ütőér|Véna|Hajszálér|Vékonybél|Vastagbél|Patkóbél|Végbél|Mellhártya|Hashártya',
        6: 'Szaruhártya|Szivárványhártya|Pupilla|Szemlencse|Recehártya|Retina|Látóideg|Dobhártya|Hallójárat|Hallócsontocska|Kalapács|Üllő|Kengyel|Csiga|Félkörös ívjárat|Ízlelőbimbó|Hangszál|Porc|Ínszalag|Bicepsz|Tricepsz|Négyfejű combizom|Farizom|Hasizom|Szívizom|Írisz',
        7: 'Fülcimpa|Orrsövény|Orrmelléküreg|Homloküreg|Arcüreg|Járomcsont|Állkapocs|Állcsont|Felső állcsont|Keresztcsont|Farokcsont|Kéztőcsont|Kézközépcsont|Ujjperc|Lábtőcsont|Sarokcsont|Ugrócsont|Meniszkusz|Porckorong|Gerincvelő|Csontvelő|Vörös csontvelő|Májkapuér|Koszorúér|Nyaki verőér|Vagus ideg|Bolygóideg|Ülőideg|Szaglóhám|Nyálmirigy|Fültőmirigy|Húgyvezeték|Húgycső|Petefészek|Prosztata|Felhám|Irha|Bőralja|Csuklyásizom|Szabóizom|Kengyelcsont|Üllőcsont'
      },
      aliases: {
        'agyvelo': 'Agy',
        'terdkalacs': 'Térdkalács',
        'retikula': 'Retina',
        'retina': 'Recehártya',
        'irisz': 'Szivárványhártya',
        'hipofizis': 'Agyalapi mirigy',
        'szarukesztyu': 'Szaruhártya',
        'hallójárat': 'Hallójárat',
        'vadli': 'Lábszár'
      }
    },
    {
      id: 'alt_afrika_azsia',
      group: 'altalanos',
      topicTag: 'country',
      prompt: 'Ország Afrikában vagy Ázsiában',
      hint: 'Pl. közel-keleti, távol-keleti vagy afrikai állam',
      person: false,
      tiers: {
        1: 'Kína|Japán|India|Egyiptom|Dél-Afrika|Thaiföld|Törökország',
        2: 'Dél-Korea|Vietnám|Indonézia|Marokkó|Tunézia|Kenya|Nigéria|Izrael|Szaúd-Arábia|Irán|Irak',
        3: 'Fülöp-szigetek|Malajzia|Szingapúr|Pakisztán|Banglades|Srí Lanka|Nepál|Mongólia|Kazahsztán|Algéria|Etiópia|Ghána|Tanzánia|Madagaszkár|Egyesült Arab Emírségek',
        4: 'Észak-Korea|Tajvan|Mianmar|Kambodzsa|Laosz|Üzbegisztán|Katar|Kuvait|Jordánia|Libanon|Szíria|Omán|Jemen|Szudán|Líbia|Szenegál|Elefántcsontpart|Kamerun|Kongó|Angola|Namíbia|Botswana|Zimbabwe|Zambia|Mozambik',
        5: 'Örményország|Grúzia|Azerbajdzsán|Türkmenisztán|Kirgizisztán|Tádzsikisztán|Afganisztán|Bhután|Maldív-szigetek|Brunei|Kelet-Timor|Bahrein|Uganda|Ruanda|Mali|Niger|Csád|Mauritánia|Szomália|Eritrea|Dzsibuti|Malawi|Gabon|Togo|Benin',
        6: 'Kongói Demokratikus Köztársaság|Kongói Köztársaság|Közép-afrikai Köztársaság|Dél-Szudán|Burkina Faso|Guinea|Sierra Leone|Libéria|Gambia|Bissau-Guinea|Zöld-foki Köztársaság|Mauritius|Seychelle-szigetek|Comore-szigetek|Szváziföld|Eswatini|Lesotho|Burundi|Egyenlítői-Guinea',
        7: 'São Tomé és Príncipe|Nyugat-Szahara|Palesztina|Ceylon|Rhodézia|Burma|Sziám'
      },
      aliases: {
        'emirsegek': 'Egyesült Arab Emírségek',
        'eae': 'Egyesült Arab Emírségek',
        'uae': 'Egyesült Arab Emírségek',
        'del afrika': 'Dél-Afrika',
        'del-afrikai koztarsasag': 'Dél-Afrika',
        'del korea': 'Dél-Korea',
        'eszak korea': 'Észak-Korea',
        'fulop szigetek': 'Fülöp-szigetek',
        'sri lanka': 'Srí Lanka',
        'vietnam': 'Vietnám',
        'georgia': 'Grúzia',
        'eswatini': 'Eswatini',
        'burma': 'Mianmar',
        'zold-foki szigetek': 'Zöld-foki Köztársaság'
      }
    },
    {
      id: 'alt_konyha',
      group: 'altalanos',
      topicTag: 'kitchen',
      basic: true,
      prompt: 'Konyhai eszköz vagy gép',
      hint: 'Pl. evőeszköz, edény, sütőipari eszköz vagy kisgép',
      person: false,
      tiers: {
        1: 'Kés|Villa|Kanál|Serpenyő|Fazék|Lábas|Hűtő|Mikró|Sütő',
        2: 'Tányér|Pohár|Bögre|Vágódeszka|Tepsi|Botmixer|Turmixgép|Kávéfőző|Vízforraló|Kenyérpirító|Mosogatógép|Tűzhely',
        3: 'Merőkanál|Fakanál|Habverő|Reszelő|Zöldséghámozó|Hámozó|Konzervnyitó|Dugóhúzó|Sodrófa|Szűrő|Tésztaszűrő|Konyhamérleg|Krumplinyomó|Fokhagymaprés|Kukta|Wok|Air fryer|Forrólevegős sütő',
        4: 'Kávédaráló|Húsdaráló|Konyhai robotgép|Szendvicssütő|Gofri-sütő|Gofrisütő|Palacsintasütő|Pizzavágó|Olló|Konyhai olló|Fűszertartó|Mérőpohár|Kancsó|Teáskanna|Kotyogós|Kotyogós kávéfőző|Kézi mixer|Páraelszívó|Fagyasztó',
        5: 'Habzsák|Süteményes forma|Muffinformák|Muffinforma|Kuglófforma|Tortaforma|Ecset|Szilikonecset|Spatula|Húsklopfoló|Klopfoló|Húsvilla|Sajtreszelő|Szerecsendió-reszelő|Citromfacsaró|Gyümölcscentrifuga|Tojásszeletelő|Almacsutkázó|Krumplihámozó|Vajazókés',
        6: 'Sous-vide gép|Lassúfőző|Rizsfőző|Kenyérsütő|Párologtató|Párolóedény|Jénai|Római tál|Bogrács|Szódaszifon|Habverőgép|Habcső|Habkártya|Mandolin|Szeletelőgép|Vákumfóliázó|Vákuumozó|Aszalógép|Füstölő|Konyhai hőmérő|Húshőmérő|Időzítő',
        7: 'Flambírozó pisztoly|Szalamander|Krumplitörő|Mákdaráló|Diódaráló|Nokedliszaggató|Galuskaszaggató|Tésztagép|Gnocchi deszka|Szifon|Borsdaráló|Mozsár|Törő|Pattogatott kukorica készítő|Fagylaltgép|Fagyiadagoló|Dinnyevájó|Karalábévájó|Szűrőkanál|Habzsírszedő|Zúzó|Szakácsfáklya|Pácolótű|Osztrigakés|Sajtgyalu|Truffelgyalu|Halpucoló|Káposztagyalu|Tésztavágó'
      },
      aliases: {
        'mikrohullamu suto': 'Mikró',
        'hutoszekreny': 'Hűtő',
        'airfryer': 'Air fryer',
        'forrolevegos suto': 'Air fryer',
        'kotyogos': 'Kotyogós kávéfőző',
        'kiskanal': 'Kanál',
        'teaskanal': 'Kanál',
        'leveseskanal': 'Kanál',
        'galuskaszaggato': 'Nokedliszaggató',
        'husklopfolo': 'Húsklopfoló',
        'jenai tal': 'Jénai'
      }
    },
    {
      id: 'alt_ruha',
      group: 'altalanos',
      topicTag: 'clothing',
      basic: true,
      prompt: 'Ruhadarab vagy kiegészítő',
      hint: 'Pl. felső, alsó, lábbeli, fejfedő vagy táska',
      person: false,
      tiers: {
        1: 'Póló|Nadrág|Cipő|Kabát|Sapka|Zokni|Pulóver|Ing',
        2: 'Szoknya|Ruha|Farmer|Rövidnadrág|Dzseki|Csizma|Szandál|Papucs|Sál|Kesztyű|Öv|Táska|Szemüveg|Napszemüveg',
        3: 'Zakó|Blézer|Öltöny|Nyakkendő|Csokornyakkendő|Mellény|Kardigán|Kapucnis pulóver|Melegítő|Alsónadrág|Bugyi|Melltartó|Harisnya|Harisnyanadrág|Magassarkú|Sportcipő|Bakancs|Kalap|Hátizsák|Kézitáska',
        4: 'Blúz|Tunika|Top|Trikó|Pizsama|Hálóing|Köntös|Fürdőköpeny|Fürdőruha|Bikini|Úszónadrág|Esőkabát|Széldzseki|Bőrdzseki|Bőrkabát|Balerinacipő|Mokaszin|Körömcipő|Csizmácska|Gumicsizma|Óra|Karóra|Fülbevaló|Nyaklánc|Karkötő|Gyűrű',
        5: 'Body|Overál|Kezzelő|Kantáros nadrág|Kertésznadrág|Leggings|Jeggings|Chino|Kordbársony nadrág|Sort|Melegítőalsó|Tornacipő|Edzőcipő|Bőrcipő|Flip-flop|Klumpa|Svájcisapka|Baret|Barell|Baseballsapka|Baseball sapka|Kötött sapka|Usánka|Kendő|Selyemsál',
        6: 'Bross|Mandzsettagomb|Nyakkendőtű|Hajpánt|Hajcsat|Hajgumi|Pántlika|Pénztárca|Övtáska|Hasitasi|Bőrönd|Aktatáska|Tornazsák|Neszesszer|Esernyő|Ujjatlan kesztyű|Félkesztyű|Hótaposó|Túra-bakancs|Túrabakancs|Kamásli|Lábszárvédő|Tollkabát|Pufidzseki|Parka',
        7: 'Frakk|Szmoking|Zsakett|Bocskai|Atilla|Mente|Dolmány|Kacagány|Pártázott|Párta|Kötény|Bőrkötény|Suba|Szűr|Ködmön|Bunda|Pelerin|Stóla|Kasmírsál|Cilinder|Keménykalap|Szalmakalap|Panamakalap|Sombrero|Fez|Turbán|Sátras|Tóga|Kimonó|Szári|Kilt|Dirndl|Lederhose|Fűző|Míder|Kombinezón|Kombiné|Alsószoknya|Krínolin|Hózentróger|Nadrágtartó|Mandzsetta|Gallér|Fátyol'
      },
      aliases: {
        'pulcsi': 'Pulóver',
        'polo': 'Póló',
        'short': 'Rövidnadrág',
        'hoodie': 'Kapucnis pulóver',
        'kapucnis': 'Kapucnis pulóver',
        'hasitasi': 'Övtáska',
        'csokornyakkendo': 'Csokornyakkendő',
        'hozentroger': 'Nadrágtartó',
        'edzocipo': 'Sportcipő',
        'bakancs': 'Bakancs',
        'kalap': 'Kalap'
      }
    }
  );
})(typeof globalThis !== 'undefined' ? globalThis : window);
