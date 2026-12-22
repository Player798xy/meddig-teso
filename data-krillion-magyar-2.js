window.MEDDIG_CATEGORIES = window.MEDDIG_CATEGORIES || [];
window.MEDDIG_CATEGORIES.push(
  {
    id: 'kr2_hu_boraszat',
    group: 'magyarorszag',
    topicTag: 'Borászat',
    prompt: 'Nevezz meg egy ismert magyar borászatot vagy pincészetet!',
    hint: 'Villány, Tokaj, Eger, Szekszárd vagy Badacsony pincészetei.',
    person: false,
    wikiHints: ['magyar borászat', 'pincészet', 'tokaji', 'villányi'],
    enWikiHints: ['Hungarian winery', 'Tokaj winery'],
    tiers: {
      1: 'Bock|Gere Attila|Vylyan|Sauska|Bolyki|Disznókő|Oremus|Tokaj-Oremus|Heimann|Takler',
      2: 'Tiffán|Jammertal|Weninger|Etyeki Kúria|Kreinbacher|Hilltop|Frittmann|Koch|Laposa|Bujdosó',
      3: 'St. Andrea|Thummerer|Gál Tibor|Dúzsi|Sebestyén|Bodri|Esztike|Vesztergombi|Günzer Tamás|Günzer Zoltán',
      4: 'Konyári|Légli|Ikon|Pannonhalmi Főapátság|Rokusfalvy|Haraszthy|Hernyák|Tornai|Somlói Vándor|Fekete Pince',
      5: 'Szepsy|Demeter Zoltán|Barta|Holdvölgy|Patricius|Derészla|Grand Tokaj|Chateau Pajzos|Degenfeld|Áts Károly',
      6: 'Balassa|Zsirai|Mád Wine|Királyudvar|Bott Pince|Erzsébet Pince|Kardos|Majoros|Bussay|Cezar Winery',
      7: 'Borbély|Istvándy|Villa Tolnay|Gilvesy|Szászi|Büttner|Folly|Sabar|Varga|Törley'
    },
    aliases: { 'Gere': 'Gere Attila', 'Oremus': 'Oremus', 'Szent Andrea': 'St. Andrea', 'Torley': 'Törley' }
  },
  {
    id: 'kr2_hu_barlang',
    group: 'magyarorszag',
    topicTag: 'Barlang',
    prompt: 'Nevezz meg egy magyarországi barlangot!',
    hint: 'Aggtelek, Budapest, Mecsek vagy a Bükk barlangjai.',
    person: false,
    wikiHints: ['magyarországi barlang', 'Aggtelek', 'Pál-völgyi', 'Szemlő-hegyi'],
    enWikiHints: ['cave in Hungary', 'Baradla'],
    tiers: {
      1: 'Baradla-barlang|Pál-völgyi-barlang|Szemlő-hegyi-barlang|Tapolcai-tavasbarlang|Abaligeti-barlang|Szent István-barlang|Anna-barlang|Lóczy-barlang|Vass Imre-barlang|Rákóczi-barlang',
      2: 'Béke-barlang|Kossuth-barlang|Szabadság-barlang|Meteor-barlang|Rejtek-barlang|Csodabogyós-barlang|Tündérhegyi-barlang|Mátyás-hegyi-barlang|József-hegyi-barlang|Ferenc-hegyi-barlang',
      3: 'Molnár János-barlang|Gellérthegyi-barlang|Sátorkőpusztai-barlang|Legény-barlang|Leány-barlang|Ariádne-barlangrendszer|Alba Regia-barlang|Fekete-barlang|Bátori-barlang|Solymári-ördöglyuk',
      4: 'Remete-barlang|Remete-hegyi-kőfülke|Hajnóczy-barlang|Suba-lyuk|Istállós-kői-barlang|Szeleta-barlang|Balla-barlang|Pes-kő-barlang|Lambrecht Kálmán-barlang|Kecske-lyuk',
      5: 'Büdös-pest|Kő-lyuk|Három-kúti-barlang|Jávor-kúti-barlang|Bolhási-Jávorkúti-barlangrendszer|Fekete-barlang (Bükk)|Csévi-szirtek barlangjai|Szelim-barlang|Jankovich-barlang|Pilis-barlang',
      6: 'Vecsembükki-zsomboly|Almásy-zsomboly|Kiskőháti-zsomboly|Széki-zsomboly|Gerecse-barlang|Kessler Hubert-barlang|Róka-hegyi-barlang|Hévízi-forrásbarlang|Orfűi-Vízfő-barlang|Tettyei-mésztufabarlang',
      7: 'Buda-vár-barlang|Vár-barlang|Király-barlang|Mánfai-kőlyuk|Szálka-barlang|Nagy-Piaf-barlang|Kőszegi-barlang|Büdös-barlang|Tüzes-barlang|Ördög-árok'
    },
    aliases: { 'Baradla': 'Baradla-barlang', 'Palvolgyi': 'Pál-völgyi-barlang', 'Szemlohegyi': 'Szemlő-hegyi-barlang', 'Tapolcai tavasbarlang': 'Tapolcai-tavasbarlang' }
  },
  {
    id: 'kr2_hu_kastely',
    group: 'magyarorszag',
    topicTag: 'Kastély',
    prompt: 'Nevezz meg egy magyarországi kastélyt vagy palotát!',
    hint: 'Történelmi főúri rezidenciák és fővárosi paloták.',
    person: false,
    wikiHints: ['magyar kastély', 'palota', 'Festetics', 'Esterházy'],
    enWikiHints: ['Hungarian castle', 'palace in Hungary'],
    tiers: {
      1: 'Budavári Palota|Gödöllői Királyi Kastély|Festetics-kastély (Keszthely)|Esterházy-kastély (Fertőd)|Nádasdy-kastély (Nádasdladány)|Brunszvik-kastély (Martonvásár)|Almásy-kastély (Gyula)|Károlyi-kastély (Fehérvárcsurgó)|Wenckheim-kastély (Szabadkígyós)|Bory-vár',
      2: 'L’Huillier–Coburg-kastély (Edelény)|Andrássy-kastély (Tiszadob)|Károlyi-kastély (Füzérradvány)|Grassalkovich-kastély (Hatvan)|Széchenyi-kastély (Nagycenk)|Zichy-kastély (Óbuda)|Podmaniczky–Vigadó|Sándor-palota|Gresham-palota|Wenckheim-palota',
      3: 'Károlyi-palota|Festetics-palota|Vajda-kastély|Schossberger-kastély (Tura)|Forgách-kastély (Szécsény)|Podmaniczky-kastély (Aszód)|Prónay-kastély (Alsópetény)|Ráday-kastély (Pécel)|Savoyai-kastély (Ráckeve)|Esterházy-kastély (Tata)',
      4: 'Esterházy-kastély (Csákvár)|Esterházy-kastély (Pápa)|Bajzai-kastély|Batthyány-kastély (Körmend)|Batthyány-kastély (Bicske)|Szapáry-kastély (Albertirsa)|Szentgyörgyi-Horváth-kastély|Zichy-kastély (Zsámbék)|Apponyi-kastély (Hőgyész)|Andrássy-kastély (Betlér)',
      5: 'Dég-kastély|Festetics-kastély (Dég)|Jankovich-kastély (Rácalmás)|Károlyi-kastély (Nagymágocs)|Teleki-kastély (Gyömrő)|Beleznay-kastély|Vay-kastély (Golop)|Lónyay-kastély (Tuzsér)|Rákóczi-kastély (Szerencs)|Bánffy-kastély (Bonchida)',
      6: 'Majki kamalduli remeteség|Füzérradványi kastély|Szabadkígyósi kastély|Hédervári kastély|Nagykörűi kastély|Kislángi kastély|Zalaegerszegi kastély|Bátaszéki kastély|Tiszafüredi kastély|Kunszentmártoni kastély',
      7: 'Buzsáki kastély|Csongrádi kastély|Békési kastély|Miskolci palota|Győri püspöki palota|Veszprémi érseki palota|Egri érseki palota|Kalocsai érseki palota|Szombathelyi püspöki palota|Pécsi püspöki palota'
    },
    aliases: { 'Budavari Palota': 'Budavári Palota', 'Godolloi kastely': 'Gödöllői Királyi Kastély', 'Fertodi kastely': 'Esterházy-kastély (Fertőd)', 'Sandor palota': 'Sándor-palota' }
  },
  {
    id: 'kr2_hu_stadion',
    group: 'magyarorszag',
    topicTag: 'Stadion',
    prompt: 'Nevezz meg egy magyarországi stadiont vagy sportcsarnokot!',
    hint: 'Fővárosi és vidéki sportarénák, stadionok.',
    person: false,
    wikiHints: ['magyar stadion', 'sportcsarnok', 'Puskás Aréna', 'Groupama'],
    enWikiHints: ['stadium in Hungary', 'sports arena Hungary'],
    tiers: {
      1: 'Puskás Aréna|Groupama Aréna|MVM Dome|Papp László Budapest Sportaréna|Hidegkuti Nándor Stadion|Nagyerdei Stadion|Pancho Aréna|Bozsik Aréna|Szusza Ferenc Stadion|ETO Park',
      2: 'DVTK Stadion|MOL Aréna Sóstó|Haladás Sportkomplexum|Illovszky Rudolf Stadion|Főnix Aréna|Veszprém Aréna|Pick Aréna|Szent Gellért Fórum|Duna Aréna|SYMA Csarnok',
      3: 'Tüskecsarnok|Fáy utcai stadion|Megyeri úti stadion|Üllői úti stadion|Népstadion|ZTE Aréna|Ménfői úti stadion|Kaposvári Rákóczi Stadion|Budaörsi stadion|Paksi FC stadion',
      4: 'Városi Stadion (Nyíregyháza)|Sóstói Stadion|Grosics Gyula Stadion|Káposztás utcai stadion|Rohonci úti stadion|Perutz Stadion|Tiszaligeti Stadion|Alcufer Stadion|Várkerti Stadion|Buzánszky Jenő Stadion',
      5: 'Dunaújvárosi Stadion|Pápa Stadion|Mezőkövesd Városi Stadion|Budafoki Stadion|Soroksári Stadion|Csákvári Stadion|Ajkai Stadion|Kozármislenyi Stadion|Békéscsabai Stadion|Gyirmóti Stadion',
      6: 'Kórház utcai stadion|Oláh Gábor utcai stadion|Csepeli stadion|BVSC Stadion|REAC Stadion|Pénzügyőr Stadion|III. Kerületi Stadion|Máv-pálya|Latorca utcai stadion|Fehérvári úti stadion',
      7: 'Budaörsi Városi Stadion|Siófoki Stadion|Balmazújvárosi Stadion|Kisteleki Stadion|Hódmezővásárhelyi Stadion|Szolnoki Stadion|Salgótarjáni Stadion|Ózdi Stadion|Kazincbarcikai Stadion|Tatabányai Stadion'
    },
    aliases: { 'Puskas Arena': 'Puskás Aréna', 'Groupama': 'Groupama Aréna', 'Nepstadion': 'Népstadion', 'Duna Arena': 'Duna Aréna' }
  },
  {
    id: 'kr2_hu_ujsag_folyoirat',
    group: 'magyarorszag',
    topicTag: 'Sajtó',
    prompt: 'Nevezz meg egy magyar újságot, magazint vagy folyóiratot!',
    hint: 'Történelmi és mai napilapok, hetilapok, irodalmi lapok.',
    person: false,
    wikiHints: ['magyar újság', 'folyóirat', 'napilap', 'hetilap'],
    enWikiHints: ['Hungarian newspaper', 'Hungarian magazine'],
    tiers: {
      1: 'Blikk|Nemzeti Sport|Magyar Nemzet|Népszava|HVG|Magyar Hírlap|Képes Sport|Nők Lapja|Story|Best',
      2: 'Nyugat|Pesti Hírlap|Az Est|Új Idők|Tolnai Világlapja|Hét|Élet és Irodalom|Magyar Narancs|Mandiner|Figyelő',
      3: 'Kortárs|Alföld|Jelenkor|Holmi|Mozgó Világ|Valóság|Századok|Rubicon|National Geographic Magyarország|Természet Világa',
      4: 'Kisalföld|Délmagyarország|Hajdú-bihari Napló|Észak-Magyarország|Zalai Hírlap|Vas Népe|Somogyi Hírlap|Tolnai Népújság|Békés Megyei Hírlap|Heves Megyei Hírlap',
      5: 'Fejér Megyei Hírlap|Petőfi Népe|Szoljon|Új Néplap|Kelet-Magyarország|Bors|Metropol|Világgazdaság|Napi Gazdaság|Piac és Profit',
      6: 'Magyar Konyha|Kreatív|Médiapiac|Autó Magazin|Autó Motor|PC Guru|GameStar|576 KByte|Chip|Computerworld',
      7: 'Magyar Demokrata|Hetek|Reform|Kurír|Pesti Napló|Magyarország|Új Magyarország|Szabad Nép|Esti Hírlap|Füles'
    },
    aliases: { 'ES': 'Élet és Irodalom', 'Magyar Narancs': 'Magyar Narancs', 'Nepszava': 'Népszava', 'Nok Lapja': 'Nők Lapja' }
  },
  {
    id: 'kr2_hu_radio_tv_csatorna',
    group: 'magyarorszag',
    topicTag: 'Média',
    prompt: 'Nevezz meg egy magyar tévé- vagy rádiócsatornát!',
    hint: 'Közszolgálati és kereskedelmi csatornák, régi és új adók.',
    person: false,
    wikiHints: ['magyar tévécsatorna', 'rádiócsatorna', 'RTL', 'TV2'],
    enWikiHints: ['Hungarian television channel', 'radio station Hungary'],
    tiers: {
      1: 'RTL|TV2|M1|M2|Duna|Duna World|M4 Sport|Petőfi Rádió|Kossuth Rádió|Bartók Rádió',
      2: 'Hír TV|ATV|Sláger Rádió|Danubius Rádió|Class FM|Rádió 1|Retro Rádió|Sláger FM|Klubrádió|InfoRádió',
      3: 'SuperTV2|Cool TV|Film+|RTL Kettő|RTL Három|Mozi+|Jocky TV|Izaura TV|Zenebutik|Fem3',
      4: 'Spektrum|TV Paprika|Minimax|M2 Petőfi|M5|Duna TV|Echo TV|Karc FM|Hír FM|Tilos Rádió',
      5: 'Jazzy Rádió|Lánchíd Rádió|Magyar Katolikus Rádió|Trend FM|Base FM|Rádió Café|Juventus Rádió|Best FM|Rádió Antritt|Sztár FM',
      6: 'Viasat 3|Viasat 6|Viasat 2|AXN|Story4|Story5|Galaxy4|Match4|Spíler1|Spíler2',
      7: 'Sport1|Sport2|Digi Sport|SportM|Sorozat+|RTL Gold|Moziverzum|Prime|LiChi TV|Kossuth'
    },
    aliases: { 'RTL Klub': 'RTL', 'Petofi Radio': 'Petőfi Rádió', 'Kossuth Radio': 'Kossuth Rádió', 'InfoRadio': 'InfoRádió' }
  },
  {
    id: 'kr2_hu_uszo',
    group: 'magyarorszag',
    topicTag: 'Úszás',
    prompt: 'Nevezz meg egy ismert magyar úszót!',
    hint: 'Olimpiai és világbajnok úszók a múltból és a jelenből.',
    person: true,
    wikiHints: ['magyar úszó', 'Egerszegi', 'Hosszú Katinka', 'Milák'],
    enWikiHints: ['Hungarian swimmer', 'Olympic swimmer Hungary'],
    tiers: {
      1: 'Hosszú Katinka|Egerszegi Krisztina|Milák Kristóf|Darnyi Tamás|Gyurta Dániel|Kós Hubert|Cseh László|Risztov Éva|Kapás Boglárka|Rasovszky Kristóf',
      2: 'Kovács Ágnes|Rózsa Norbi|Széchy Tamás|Hajós Alfréd|Czene Attila|Güttler Károly|Boulsevicz Beatrix|Jakabos Zsuzsanna|Verrasztó Evelyn|Verrasztó Dávid',
      3: 'Betlehem Dávid|Németh Nándor|Szabó Szebasztián|Telegdy Ádám|Kenderesi Tamás|Kozma Dominik|Bernek Péter|Takács Krisztián|Hargitay András|Verrasztó Zoltán',
      4: 'Wladár Sándor|Gyarmati Andrea|Székely Éva|Novák Éva|Novák Ilona|Temes Judit|Csik Ferenc|Halmay Zoltán|Bárány István|Tarpay Ferenc',
      5: 'Kárpáti György|Csordás György|Tumpek György|Nyéki Imre|Kádas Géza|Szilágyi Zoltán|Zubor Attila|Bodrogi Viktor|Kerékjártó Tamás|Gergely István',
      6: 'Ábrahám Minna|Pádár Nikolett|Ugrai Panna|Senánszky Petra|Sebestyén Dalma|Burián Katalin|Fábián Bettina|Olasz Anna|Rohács Réka|Gyurta Gergely',
      7: 'Márton Richárd|Holló Balázs|Zombori Gábor|Jászó Ádám|Kovács Benedek|Telegdy-Kapás Boglárka|Hosszú Ádám|Sós Csaba|Turi György|Szabó József'
    },
    aliases: { 'Iron Lady': 'Hosszú Katinka', 'Eger': 'Egerszegi Krisztina', 'Milak': 'Milák Kristóf', 'Kos Hubert': 'Kós Hubert' }
  },
  {
    id: 'kr2_hu_vizilabdas',
    group: 'magyarorszag',
    topicTag: 'Vízilabda',
    prompt: 'Nevezz meg egy ismert magyar vízilabdázót!',
    hint: 'A magyar vízilabda-válogatott legendái és mai játékosai.',
    person: true,
    wikiHints: ['magyar vízilabdázó', 'vízilabda', 'Benedek Tibor', 'Kásás'],
    enWikiHints: ['Hungarian water polo player'],
    tiers: {
      1: 'Benedek Tibor|Kásás Tamás|Biros Péter|Kiss Gergely|Szécsi Zoltán|Varga Dénes|Varga Dániel|Faragó Tamás|Gyarmati Dezső|Kemény Dénes',
      2: 'Kárpáti György|Szivós István|Szivós Márton|Molnár Tamás|Steinmetz Barnabás|Steinmetz Ádám|Märcz Tamás|Fodor Rajmund|Madaras Norbert|Vári Attila',
      3: 'Hosnyánszky Norbert|Hárai Balázs|Vámos Márton|Zalánki Gergő|Manhercz Krisztián|Jansik Szilárd|Vogel Soma|Nagy Viktor|Bátori Bence|Erdélyi Balázs',
      4: 'Angyal Dániel|Mezei Tamás|Vigvári Vendel|Vigvári Vince|Fekete Gergő|Nagy Ádám|Pohl Zoltán|Keszthelyi Rita|Garda Krisztina|Gurisatti Gréta',
      5: 'Magyari Alda|Leimeter Dóra|Szilágyi Dorottya|Rybanska Natasa|Vályi Vanda|Parkes Rebecca|Gangl Edina|Bujka Barbara|Antal Dóra|Kisteleki Dóra',
      6: 'Bródy György|Homonnai Márton|Németh János|Halassy Olivér|Bozsi Mihály|Csapó Gábor|Sudár Attila|Gerendás György|Horkai György|Kenéz György',
      7: 'Bíró Attila|Cseh Sándor|Varga Zsolt|Tóth Gábor|Tóth László|Tóth Frank|Gór-Nagy Miklós|Kovács Róbert|Kovács István|Kis Gábor'
    },
    aliases: { 'Benedek': 'Benedek Tibor', 'Kasas': 'Kásás Tamás', 'Varga Denes': 'Varga Dénes', 'Kemeny Denes': 'Kemény Dénes' }
  },
  {
    id: 'kr2_hu_kezilabdas',
    group: 'magyarorszag',
    topicTag: 'Kézilabda',
    prompt: 'Nevezz meg egy ismert magyar kézilabdázót!',
    hint: 'Válogatott férfi és női kézilabdázók.',
    person: true,
    wikiHints: ['magyar kézilabdázó', 'kézilabda', 'Nagy László', 'Görbicz'],
    enWikiHints: ['Hungarian handball player'],
    tiers: {
      1: 'Nagy László|Görbicz Anita|Klujber Katrin|Mikler Roland|Lékai Máté|Bánhidi Bence|Pálinger Katalin|Farkas Ágnes|Kovács Péter|Imre Bence',
      2: 'Kovács László|Iváncsik Gergő|Iváncsik Tamás|Császár Gábor|Ilyés Ferenc|Mocsai Lajos|Mocsai Tamás|Kovacsics Anikó|Tomori Zsuzsanna|Szucsánszki Zita',
      3: 'Vámos Petra|Simon Petra|Kuczora Csenge|Győri-Lukács Viktória|Márton Gréta|Böde-Bíró Blanka|Szemerey Zsófi|Albek Anna|Schatzl Nadine|Fodor Csenge',
      4: 'Rosta Miklós|Bodó Richárd|Sipos Adrián|Ligetvári Patrik|Ancsin Gábor|Szita Zoltán|Fazekas Gergő|Bartucz László|Palasics Kristóf|Ilic Zoran',
      5: 'Fazekas Nándor|Puljezevics Nenad|Szathmári János|Éles József|Pásztor István|Perez Carlos|Harsányi Gergely|Zubai Szabolcs|Gulyás Péter|Putics Barna',
      6: 'Sterbinszky Amália|Gódorné Nagy Mariann|Radulovics Bojana|Siti Beáta|Pigniczki Krisztina|Kulcsár Anita|Mekszová|Tóth Tímea|Vérten Orsolya|Herr Orsolya',
      7: 'Kiss Éva|Szekeres Klára|Planéta Szimonetta|Háfra Noémi|Hársfalvi Júlia|Faluvégi Dorottya|Debreczeni-Klivinyi Kinga|Tóth Gabriella|Bordás Réka|Papp Nikoletta'
    },
    aliases: { 'Gorbicz': 'Görbicz Anita', 'Nagy Laszlo': 'Nagy László', 'Banhidi': 'Bánhidi Bence', 'Klujber': 'Klujber Katrin' }
  },
  {
    id: 'kr2_hu_kajak_kenu',
    group: 'magyarorszag',
    topicTag: 'Kajak-kenu',
    prompt: 'Nevezz meg egy ismert magyar kajakozót vagy kenust!',
    hint: 'Olimpiai és világbajnok kajakosaink és kenusaink.',
    person: true,
    wikiHints: ['magyar kajakozó', 'magyar kenus', 'Kozák Danuta', 'Kammerer'],
    enWikiHints: ['Hungarian canoeist', 'Hungarian kayaker'],
    tiers: {
      1: 'Kozák Danuta|Kovács Katalin|Janics Natasa|Kammerer Zoltán|Vajda Attila|Kolonics György|Kopasz Bálint|Csipes Tamara|Varga Ádám|Tótka Sándor',
      2: 'Storcz Botond|Vereckei Ákos|Horváth Gábor|Fábián László|Szabó Gabriella|Douchev-Janics Natasa|Pulai Imre|Novák Ferenc|Gyulay Zsolt|Kőbán Rita',
      3: 'Csipes Ferenc|Hüttner Csaba|Nádas Bence|Tóth Dávid|Kulifai Tamás|Pauman Dániel|Kuli István|Béke Kornél|Csizmadia Kolos|Gazsó Alida Dóra',
      4: 'Pupp Noémi|Fojt Sára|Kőhalmi Emese|Lucz Anna|Kiss Blanka|Bodonyi Dóra|Kárász Anna|Csay Renáta|Medveczky Erika|Takács Kincső',
      5: 'Balla Virág|Kiss Ágnes|Nagy Bianka|Bragato Giada|Adolf Balázs|Fejes Dániel|Hajdu Jonatán|Korom Péter|Korisánszky Dávid|Varga Dávid',
      6: 'Wichmann Tamás|Tatai Tibor|Sarusi Kis János|Foltán László|Vaskuti István|Hesz Mihály|Csapó Géza|Szabó István|Fidel László|Ábrahám Attila',
      7: 'Czigány Kinga|Dónusz Éva|Mészáros Erika|Bóta Kinga|Fazekas-Zur Krisztina|Paksy Tímea|Benedek Dalma|Szilágyi Anett|Kovács Ágnes|Sári Nándor'
    },
    aliases: { 'Kozak Danuta': 'Kozák Danuta', 'Kopasz Balint': 'Kopasz Bálint', 'Kovacs Katalin': 'Kovács Katalin', 'Csipes Tamara': 'Csipes Tamara' }
  },
  {
    id: 'kr2_hu_epitesz',
    group: 'magyarorszag',
    topicTag: 'Építészet',
    prompt: 'Nevezz meg egy ismert magyar építészt!',
    hint: 'A magyar építészet nagy mesterei a historizmustól napjainkig.',
    person: true,
    wikiHints: ['magyar építész', 'Ybl Miklós', 'Steindl Imre', 'Makovecz'],
    enWikiHints: ['Hungarian architect'],
    tiers: {
      1: 'Ybl Miklós|Steindl Imre|Lechner Ödön|Makovecz Imre|Hild József|Pollack Mihály|Schulek Frigyes|Hauszmann Alajos|Kós Károly|Finta József',
      2: 'Alpár Ignác|Feszl Frigyes|Lajta Béla|Breuer Marcell|Korb Flóris|Giergl Kálmán|Pecz Samu|Bálint Zoltán|Jámbor Lajos|Málnai Béla',
      3: 'Kallina Mór|Fellner Sándor|Vágó József|Vágó László|Komor Marcell|Jakab Dezső|Quittner Zsigmond|Török Ferenc|Ekler Dezső|Fekete Antal',
      4: 'Kotsis Iván|Árkay Aladár|Árkay Bertalan|Weichinger Károly|Rimanóczy Gyula|Kelemen László|Kereszty Gábor|Janáky István|Nagy Tamás|Gunther Zsolt',
      5: 'Sugár Péter|Kalmár László|Cságoly Ferenc|Bachman Gábor|Dévényi Sándor|Kampis Miklós|Csete György|Vadász György|Zalaváry Lajos|Fekete György',
      6: 'Skardelli György|Bánáti Béla|Kovács Csaba|Földes László|Golda János|Puhl Antal|Ferencz István|Kálmán Ernő|Balázs Mihály|Marosi Miklós',
      7: 'Molnár Farkas|Kozma Lajos|Fischer József|Bierbauer Virgil|Major Máté|Preisich Gábor|Körner József|Gulyás Zoltán|Szrogh György|Páricsy Zoltán'
    },
    aliases: { 'Ybl': 'Ybl Miklós', 'Lechner': 'Lechner Ödön', 'Makovecz': 'Makovecz Imre', 'Steindl': 'Steindl Imre' }
  },
  {
    id: 'kr2_hu_festo',
    group: 'magyarorszag',
    topicTag: 'Festészet',
    prompt: 'Nevezz meg egy ismert magyar festőművészt!',
    hint: 'Klasszikus és modern magyar festők.',
    person: true,
    wikiHints: ['magyar festő', 'Munkácsy', 'Csontváry', 'Szinyei'],
    enWikiHints: ['Hungarian painter'],
    tiers: {
      1: 'Munkácsy Mihály|Csontváry Kosztka Tivadar|Szinyei Merse Pál|Rippl-Rónai József|Benczúr Gyula|Lotz Károly|Gulácsy Lajos|Barabás Miklós|Moholy-Nagy László|Victor Vasarely',
      2: 'Kassák Lajos|Egry József|Szőnyi István|Aba-Novák Vilmos|Mednyánszky László|Ferenczy Károly|Hollósy Simon|Iványi-Grünwald Béla|Fényes Adolf|Glatz Oszkár',
      3: 'Kmetty János|Tihanyi Lajos|Czigány Dezső|Berény Róbert|Czóbel Béla|Pór Bertalan|Orbán Dezső|Kernstok Károly|Márffy Ödön|Vaszary János',
      4: 'Bernáth Aurél|Kondor Béla|Derkovits Gyula|Ámos Imre|Anna Margit|Vajda Lajos|Bálint Endre|Korniss Dezső|Gedő Ilka|Ország Lili',
      5: 'Maurer Dóra|Nádler István|Bak Imre|Fajó János|Hencze Tamás|Keserü Ilona|Csernus Tibor|Lakner László|Méhes László|Tót Endre',
      6: 'Mészöly Géza|Paál László|Zichy Mihály|Madarász Viktor|Székely Bertalan|Liezen-Mayer Sándor|Than Mór|Wagner Sándor|Jankó János|Bihari Sándor',
      7: 'Borsos Miklós|Hincz Gyula|Barcsay Jenő|Kádár Béla|Scheiber Hugó|Mattis-Teutsch János|Boromisza Tibor|Rét István|Thorma János|Koszta József'
    },
    aliases: { 'Munkacsy': 'Munkácsy Mihály', 'Csontvary': 'Csontváry Kosztka Tivadar', 'Vasarely': 'Victor Vasarely', 'Rippl-Ronai': 'Rippl-Rónai József' }
  },
  {
    id: 'kr2_hu_szobrasz',
    group: 'magyarorszag',
    topicTag: 'Szobrászat',
    prompt: 'Nevezz meg egy ismert magyar szobrászművészt!',
    hint: 'Köztéri szobrok és múzeumi alkotások mesterei.',
    person: true,
    wikiHints: ['magyar szobrász', 'Kisfaludi Strobl', 'Varga Imre', 'Medgyessy'],
    enWikiHints: ['Hungarian sculptor'],
    tiers: {
      1: 'Kisfaludi Strobl Zsigmond|Varga Imre|Medgyessy Ferenc|Ferenczy Béni|Melocco Miklós|Fadrusz János|Zala György|Stróbl Alajos|Borsos Miklós|Amerigo Tot',
      2: 'Pátzay Pál|Kerényi Jenő|Somogyi József|Vilt Tibor|Schaár Erzsébet|Bokros Birman Dezső|Beck Ö. Fülöp|Izsó Miklós|Donáth Gyula|Róna József',
      3: 'Kallós Ede|Telcs Ede|Ligeti Miklós|Vastagh György|Tóth István|Horvay János|Sidló Ferenc|Pásztor János|Mészáros László|Kovács Margit',
      4: 'Gádor István|Martsa István|Varga Géza|Sződy Szilárd|Grantner Jenő|Kocsis András|Miklós Gusztáv|Csáky József|Szabó Iván|Bozóky Mária',
      5: 'Párkányi Raab Péter|Szőke Gábor Miklós|Kligl Sándor|Lapis András|Varga Gábor Farkas|Kolodko Mihály|Kő Pál|Rátonyi József|Farkas Pál|Győrfi Lajos',
      6: 'Miksa Károly|Holló Barnabás|Bory Jenő|Maróti Géza|Fülöp Elemér|Berán Lajos|Lányi Dezső|Ráth-Végh|Huszár Adolf|Engel József',
      7: 'Budahelyi Tibor|Fusz György|Gulyás Gyula|Harasztÿ István|Jovánovics György|Kelemen Károly|Pauer Gyula|Segesdi György|Szervátiusz Tibor|Várnagy Ildikó'
    },
    aliases: { 'Kolodko': 'Kolodko Mihály', 'Melocco': 'Melocco Miklós', 'Kovacs Margit': 'Kovács Margit', 'Fadrusz': 'Fadrusz János' }
  },
  {
    id: 'kr2_hu_filmrendezo',
    group: 'magyarorszag',
    topicTag: 'Filmrendezés',
    prompt: 'Nevezz meg egy ismert magyar filmrendezőt!',
    hint: 'Oscar-díjasok, kultrendezők és klasszikusok.',
    person: true,
    wikiHints: ['magyar filmrendező', 'Szabó István', 'Jancsó Miklós', 'Mészáros Márta'],
    enWikiHints: ['Hungarian film director'],
    tiers: {
      1: 'Szabó István|Jancsó Miklós|Mészáros Márta|Tarr Béla|Nemes Jeles László|Enyedi Ildikó|Deák Kristóf|Makk Károly|Fábri Zoltán|Kertész Mihály',
      2: 'Korda Sándor|Koltai Róbert|Koltai Lajos|Gothár Péter|Bereményi Géza|Tímár Péter|Sándor Pál|Bacsó Péter|Rózsa János|Gárdos Péter',
      3: 'Pálfi György|Mundruczó Kornél|Fliegauf Bence|Hajdu Szabolcs|Kocsis Ágnes|Reisz Gábor|Török Ferenc|Herendi Gábor|Antal Nimród|Goda Krisztina',
      4: 'Sas Tamás|Szász János|Szomjas György|Xantus János|Bódy Gábor|Erdély Miklós|Dárday István|Kardos Ferenc|Sára Sándor|Gaál István',
      5: 'Kovács András|Keleti Márton|Várkonyi Zoltán|Révész György|Ranódy László|Máriássy Félix|Fehér Imre|Banovich Tamás|Herskó János|Hintsch György',
      6: 'Radó Gyula|Szőts István|Radványi Géza|Székely István|Bán Frigyes|Csermely Gyula|Jankovics Marcell|Nepp József|Ternovszky Béla|Dargay Attila',
      7: 'M. Tóth Géza|Kárpáti György Mór|Horvát Lili|Zomborácz Virág|Szilágyi Zsófia|Csuja László|Szeleczki Rozália|Moldovai Katalin|Nagy Dénes|Breier Ádám'
    },
    aliases: { 'Szabo Istvan': 'Szabó István', 'Tarr Bela': 'Tarr Béla', 'Jancso': 'Jancsó Miklós', 'Michael Curtiz': 'Kertész Mihály' }
  },
  {
    id: 'kr2_hu_rockzenekar',
    group: 'magyarorszag',
    topicTag: 'Rockzene',
    prompt: 'Nevezz meg egy magyar rock-, metál- vagy punkzenekart!',
    hint: 'A magyar rock- és metálzene legendái és mai bandái.',
    person: false,
    wikiHints: ['magyar rockzenekar', 'metálzenekar', 'Tankcsapda', 'Omega'],
    enWikiHints: ['Hungarian rock band', 'Hungarian metal band'],
    tiers: {
      1: 'Omega|P. Mobil|LGT|Edda Művek|Tankcsapda|Bikini|Kispál és a Borz|Republic|Pokolgép|Ossian',
      2: 'Beatrice|Piramis|Skorpió|Karthago|Hobo Blues Band|Illés|Metro|Neoton Família|Lord|Mobilmánia',
      3: 'Kiscsillag|Quimby|30Y|Vad Fruttik|Hiperkarma|Csaknekedkislány|Esti Kornél|Ivan & The Parazol|AWS|Leander Kills',
      4: 'Road|Alvin és a Mókusok|Depresszió|Apey & the Pea|Lazarvs|Thy Catafalque|Dalriada|Subscribe|Ektomorf|Moby Dick',
      5: 'Auróra|CPg|Vágtázó Halottkémek|Európa Kiadó|Trabant|Balaton|Kontroll Csoport|Neurotic|Kex|Syrius',
      6: 'Mini|Taurus|P. Box|Dinamit|East|Solaris|After Crying|KFT|Első Emelet|Pa-Dö-Dő',
      7: 'Kalapács|Wisdom|Omen|Akela|Kárpátia|Ismerős Arcok|Bëlga|Rózsaszín Pitbull|HétköznaPICSAlódások|Prosectura'
    },
    aliases: { 'Edda': 'Edda Művek', 'P Mobil': 'P. Mobil', 'HBB': 'Hobo Blues Band', 'Kispal': 'Kispál és a Borz' }
  },
  {
    id: 'kr2_hu_tavesorozat',
    group: 'magyarorszag',
    topicTag: 'Sorozat',
    prompt: 'Nevezz meg egy magyar televíziós sorozatot!',
    hint: 'Régi és mai magyar szappanoperák, drámák, vígjátékok.',
    person: false,
    wikiHints: ['magyar sorozat', 'Szomszédok', 'Barátok közt', 'Aranyélet'],
    enWikiHints: ['Hungarian television series'],
    tiers: {
      1: 'Szomszédok|Barátok közt|Aranyélet|A mi kis falunk|Drága örökösök|Mellékhatás|Jóban Rosszban|A Tanár|Válótársak|Terápia',
      2: 'Linda|A Tenkes kapitánya|Angyalbőrben|Kisváros|Família Kft.|Pasik!|Beugró|Munkaügyek|Társas játék|Csak színház és más semmi',
      3: 'Tóth János|Korhatáros szerelem|Alvilág|A besúgó|A király|Apatigris|Keresztanyu|Bátrak földje|Doktor Balaton|Mintaapák',
      4: 'Pepe|Gólkirályság|Brigi és Brúnó|Keresztapu|Hazatalálsz|Szia Életem!|Hotel Margaret|Oltári csajok|200 első randi|Ízig-vérig',
      5: 'Bors|Rózsa Sándor|Abigél|Egy szerelem három éjszakája|Princ, a katona|Kántor|Keménykalap és krumpliorr|Utánam, srácok!|Öregberény|Patika',
      6: 'Szerencsi, vagy amit akartok|Tea|Életképek|Tűzvonalban|Hacktion|Fapad|Kossuthkifli|Válaszcsapás|Egynyári kaland|Holnap tali!',
      7: 'Tomi|Kincskereső kisködmön|Fekete város|Sztálinváros|Zsaruvér és csigavér|Szabadság, szerelem|Tündérkert|Hunyadi|S.E.R.E.G.|Majdnem menyasszony'
    },
    aliases: { 'Szomszedok': 'Szomszédok', 'Baratok kozt': 'Barátok közt', 'Aranyelet': 'Aranyélet', 'A besugo': 'A besúgó' }
  },
  {
    id: 'kr2_hu_park_liget',
    group: 'magyarorszag',
    topicTag: 'Park',
    prompt: 'Nevezz meg egy budapesti parkot, ligetet vagy zöldterületet!',
    hint: 'Városliget, Margitsziget és kevésbé ismert budapesti parkok.',
    person: false,
    wikiHints: ['budapesti park', 'Városliget', 'Normafa', 'Népliget'],
    enWikiHints: ['park in Budapest'],
    tiers: {
      1: 'Városliget|Margitsziget|Népliget|Normafa|Gellért-hegy|Kopaszi-gát|Városmajor|Millenáris|Károlyi-kert|Erzsébet tér',
      2: 'Orczy-park|Vérmező|Tabán|Hűvösvölgy|Kamaraerdei park|Hajógyári-sziget|Római-part|Paskál|József nádor tér|Szabadság tér',
      3: 'Horváth-kert|Feneketlen-tó parkja|Móricz Zsigmond körtér park|Bikás park|Kispesti Templom tér|Pesterzsébeti Duna-part|Csepeli Kis-Duna part|Csillebérc|János-hegy|Svábhegy',
      4: 'Hármashatár-hegy|Sas-hegy|Rupp-hegy|Farkas-rét|Makkosmária|Zugliget|Vérhalom|Rózsadomb|Pál-völgy|Naplás-tó környéke',
      5: 'Merzse-mocsár|Soroksári Botanikus Kert|Füvészkert|Budai Arborétum|Gellért-hegyi Jubileumi Park|Filozófusok kertje|Szent István park|Jászai Mari tér park|Kossuth tér park|Olimpia park',
      6: 'Nehru-part|Haller park|Golgota tér|Teleki tér|Mátyás tér|Kálvária tér|Téglagyári park|Szilas-patak menti park|Újpesti Duna-part|Káposztásmegyeri erdő',
      7: 'Óbudai-sziget|Népsziget|Palotai-sziget|Molnár-sziget|Tétényi-fennsík|Nagytétényi Duna-part|Békásmegyeri park|Rákos-patak park|Rákoskeresztúri erdő|Ferihegyi park'
    },
    aliases: { 'Varosliget': 'Városliget', 'Nepliget': 'Népliget', 'Kopaszi gat': 'Kopaszi-gát', 'Fuveszkert': 'Füvészkert' }
  },
  {
    id: 'kr2_hu_kilato',
    group: 'magyarorszag',
    topicTag: 'Kilátó',
    prompt: 'Nevezz meg egy magyarországi kilátót!',
    hint: 'Hegytetőkre, dombokra és vízpartokra épült kilátók.',
    person: false,
    wikiHints: ['magyar kilátó', 'Erzsébet-kilátó', 'Galyatető', 'Balaton'],
    enWikiHints: ['lookout tower in Hungary'],
    tiers: {
      1: 'Erzsébet-kilátó (János-hegy)|Galyatető-kilátó|Kékestetői tévétorony|Sástói kilátó|Prédikálószéki kilátó|Várhegy-kilátó (Fonyód)|Gömbkilátó (Balatonboglár)|Csóványosi kilátó|Bél-kő kilátó|Szépkilátó (Balatongyörök)',
      2: 'Árpád-kilátó|Kaán Károly-kilátó|Makovecz-kilátó (Kis-Hárs-hegy)|Nagy-Hárs-hegyi kilátó|Károly-kilátó (Sopron)|Sörházdombi kilátó|Írott-kői kilátó|Kisfaludy-kilátó (Badacsony)|Csere-hegyi kilátó|Jókai-kilátó (Balatonfüred)',
      3: 'Soós-hegyi kilátó|Tamás-hegyi kilátó|Csákány-hegyi kilátó|Julianus-kilátó|Vörös-kő kilátó|Millenniumi kilátó (Szilvásvárad)|Kalapat-hegyi kilátó|Zengő-kilátó|Pécsi tévétorony|Misina-kilátó',
      4: 'Tv-torony (Kékestető)|Kozmáry-kilátó|Törökmező kilátó|Boldog Özséb-kilátó|Dévényi Antal-kilátó|Csergezán Pál-kilátó|Sas-hegyi kilátó|Guckler Károly-kilátó|Hideg-hegyi kilátó|Lombkorona-sétány (Nyírmártonfalva)',
      5: 'Bence-hegyi kilátó|Fekete-hegyi kilátó|Kő-hegyi kilátó|Balatonakarattyai kilátó|Somlyó-hegyi kilátó|Őrtorony-kilátó (Tihany)|Apáti-hegyi kilátó|Varga-hegyi kilátó|Óvár-kilátó|Fehér-kő kilátó',
      6: 'Vár-hegyi kilátó (Kőszeg)|Óház-kilátó|Bánkúti kilátó|Lillafüredi kilátó|Büdös-kút kilátó|Szarvaskői kilátó|Szalajka-völgyi kilátó|Nagy-Szál kilátó|Király-hegyi kilátó|Sasbérci kilátó',
      7: 'Budaörsi Kő-hegy kilátó|Róka-hegyi kilátó|Várdombi kilátó|Magyar-hegyi kilátó|Kápolna-dombi kilátó|Szent Orbán-kilátó|Kakas-hegyi kilátó|Vonyarcvashegyi kilátó|Siófoki Víztorony|Tisza-tavi Ökocentrum kilátó'
    },
    aliases: { 'Erzsebet kilato': 'Erzsébet-kilátó (János-hegy)', 'Gombkilato': 'Gömbkilátó (Balatonboglár)', 'Galyateto': 'Galyatető-kilátó', 'Karoly kilato': 'Károly-kilátó (Sopron)' }
  },
  {
    id: 'kr2_hu_hegycsucs',
    group: 'magyarorszag',
    topicTag: 'Hegycsúcs',
    prompt: 'Nevezz meg egy magyarországi hegycsúcsot!',
    hint: 'Mátra, Bükk, Pilis, Börzsöny, Zemplén, Mecsek vagy Kőszegi-hegység.',
    person: false,
    wikiHints: ['magyar hegycsúcs', 'Kékes', 'Dobogókő', 'Írott-kő'],
    enWikiHints: ['mountain peak in Hungary'],
    tiers: {
      1: 'Kékes|Galyatető|Írott-kő|Csóványos|Dobogókő|Badacsony|Zengő|Pilis|Kabis-hegy|Nagy-Milic',
      2: 'Pej-kő|Szilvási-kő|Istállós-kő|Bálvány|Tar-kő|Bél-kő|Nagy-Kopasz|János-hegy|Gellért-hegy|Nagy-Szénás',
      3: 'Hármashatár-hegy|Prédikálószék|Pilis-tető|Kevély|Nagy-Kevély|Kő-hegy|Nagy-Hideg-hegy|Magas-Tax|Szép-bérc|Kő-szirt',
      4: 'Jakab-hegy|Misina|Tubes|Szársomlyó|Tenkes|Fonyód-hegy|Somló|Ság-hegy|Csobánc|Szent György-hegy',
      5: 'Szőlő-hegy|Gulács|Tóti-hegy|Hegyes-tű|Ágasvár|Muzsla|Sas-bérc|Tepke|Karancs|Medves',
      6: 'Fekete-hegy|Büdös-kő|Odvas-kő|Körös-bérc|Pes-kő|Cserepes-kő|Három-kő|Vörös-kő|Örvény-kő|Kakas-hegy',
      7: 'Kis-Galyatető|Mátrabérc|Szarvas-kő|Kis-Milic|Banyik-hegy|Fekete-hegy (Zemplén)|Sátor-hegy|Kopasz-hegy (Tokaj)|Csókakő|Meleg-hegy'
    },
    aliases: { 'Kekesteto': 'Kékes', 'Irottko': 'Írott-kő', 'Dobogoko': 'Dobogókő', 'Csovanyos': 'Csóványos' }
  },
  {
    id: 'kr2_hu_szolo_fajta',
    group: 'magyarorszag',
    topicTag: 'Szőlőfajta',
    prompt: 'Nevezz meg egy Magyarországon termesztett szőlőfajtát!',
    hint: 'Fehér és vörös borszőlők, csemegeszőlők.',
    person: false,
    wikiHints: ['szőlőfajta', 'Furmint', 'Kékfrankos', 'Olaszrizling'],
    enWikiHints: ['Hungarian grape variety'],
    tiers: {
      1: 'Furmint|Hárslevelű|Kékfrankos|Olaszrizling|Kadarka|Cserszegi fűszeres|Irsai Olivér|Szürkebarát|Sárgamuskotály|Rajnai rizling',
      2: 'Tramini|Juhfark|Kéknyelű|Zöld veltelini|Sauvignon Blanc|Chardonnay|Cabernet Sauvignon|Cabernet Franc|Merlot|Pinot Noir',
      3: 'Syrah|Portugieser|Zweigelt|Királyleányka|Leányka|Ezerjó|Kövérszőlő|Zéta|Zenit|Zengő',
      4: 'Zeusz|Blauburger|Medina|Turán|Kékoporto|Bíborkadarka|Duna gyöngye|Csókaszőlő|Fekete leányka|Fehér gohér',
      5: 'Budai zöld|Táltos|Szürkebarát (Pinot Gris)|Oportó|Veltelini|Pintes|Kabar|Kövidinka|Izsáki sárfehér|Pozsonyi fehér',
      6: 'Generosa|Rizlingszilváni|Menoire|Néró|Fanny|Palatina|Teréz|Pölöskei muskotály|Zalagyöngye|Bianca',
      7: 'Bátori|Korai piros veltelini|Ezerfürtű|Karát|Viktória gyöngye|Sárga csabagyöngye|Csabagyöngye|Othello|Concord|Izabella'
    },
    aliases: { 'Kekfrankos': 'Kékfrankos', 'Harslevelu': 'Hárslevelű', 'Cserszegi': 'Cserszegi fűszeres', 'Irsai': 'Irsai Olivér' }
  },
  {
    id: 'kr2_hu_nepdal',
    group: 'magyarorszag',
    topicTag: 'Népdal',
    prompt: 'Nevezz meg egy ismert magyar népdalt!',
    hint: 'Iskolából, néptáncból és népzenéből ismert dalok.',
    person: false,
    wikiHints: ['magyar népdal', 'Tavaszi szél', 'A csitári hegyek alatt', 'népzene'],
    enWikiHints: ['Hungarian folk song'],
    tiers: {
      1: 'Tavaszi szél vizet áraszt|A csitári hegyek alatt|Bújj, bújj, zöld ág|Csillagok, csillagok|A part alatt|Erdő, erdő, erdő|Hej, Dunáról fúj a szél|Hull a szilva a fáról|Kossuth Lajos azt üzente|Szánt a babám',
      2: 'A jó lovas katonának|Érik a szőlő|Felszállott a páva|Hej, Vargáné káposztát főz|Kinek nincs szeretője|Lányok ülnek a toronyban|Már minálunk, babám|Megyen már a hajnalcsillag|Nagykarácsony éjszakáján|Sárga csikó, csengő rajta',
      3: 'Tavaszi szél|Zöld erdőben a tücsök|A bundának nincs gallérja|A hajnali csillag ragyog|A kis kacsa fürdik|A szegedi halastóban|Békesség óhajtás|Csíkországból jöttem|Édesanyám rózsafája|Elindultam szép hazámból',
      4: 'Esik eső, ázik a heveder|Esti dal|Fehér liliomszál|Gólya, gólya, gilice|Házasodik a tücsök|Hej, tulipán, tulipán|Hopp, Juliska, hopp, Mariska|Járom az új váromat|Kiszáradt a diófa|Körbe-körbe járok',
      5: 'Láttál-e már valaha|Leesett a makk a fáról|Mély a Tiszának a széle|Mennyből az angyal|Most múlik pontosan (népdal)|Nagybánya felől|Nem messze van ide Margitta|Öregember|Pál, Kata, Péter|Páros élet',
      6: 'Röpülj, páva, röpülj|Serkenj fel, kegyes nép|Siralmas énnékem|Szabad péntek, szabad szombat|Széles a Duna|Szélről legeljetek|Szól a kakas már|Tiszán innen, Dunán túl|Üres a kiskert|Vetettem violát',
      7: 'Vígan, vígan, vígan|Zöld erdőben|Zúg az erdő|Az egri ménes|Bárcsak engem|Csak egy kislány van a világon|Debrecenbe kéne menni|Én elmentem a vásárba|Fáj a kutyám lába|Fű, fű, fű'
    },
    aliases: { 'Tavaszi szel': 'Tavaszi szél vizet áraszt', 'Csitari hegyek': 'A csitári hegyek alatt', 'Bujj bujj': 'Bújj, bújj, zöld ág', 'Kossuth Lajos': 'Kossuth Lajos azt üzente' }
  },
  {
    id: 'kr2_hu_magyar_unnep',
    group: 'magyarorszag',
    topicTag: 'Ünnep',
    prompt: 'Nevezz meg egy magyar ünnepet, emléknapot vagy jeles napot!',
    hint: 'Állami, egyházi és néphagyományhoz kötődő napok.',
    person: false,
    wikiHints: ['magyar ünnep', 'emléknap', 'jeles nap', 'néphagyomány'],
    enWikiHints: ['public holiday in Hungary'],
    tiers: {
      1: 'Március 15.|Augusztus 20.|Október 23.|Karácsony|Húsvét|Pünkösd|Újév|Mindenszentek|Halottak napja|Mikulás',
      2: 'Május 1.|Anyák napja|Gyermeknap|Nőnap|Valentin-nap|Farsang|Advent|Szilveszter|Vízkereszt|Gyümölcsoltó Boldogasszony',
      3: 'Magyar kultúra napja|Magyar költészet napja|Magyar tudomány ünnepe|Magyar sport napja|A magyar nyelv napja|A nemzeti összetartozás napja|Az aradi vértanúk emléknapja|A kommunizmus áldozatainak emléknapja|A holokauszt áldozatainak emléknapja|Büszkeség és szabadság napja',
      4: 'Szent István napja|Szent László napja|Szent Márton napja|Márton-nap|Luca-nap|Gergely-járás|Balázs-járás|Gyertyaszentelő Boldogasszony|Hamvazószerda|Nagyböjt',
      5: 'Virágvasárnap|Nagycsütörtök|Nagypéntek|Nagyszombat|Áldozócsütörtök|Úrnapja|Nagyboldogasszony|Kisboldogasszony|Szent Mihály napja|Katalin-nap',
      6: 'András-nap|Pál-forduló|József-nap|Sándor, József, Benedek|Medárd-nap|Péter-Pál|Lőrinc-nap|Bertalan-nap|Orsolya-nap|Erzsébet-nap',
      7: 'Magyar szabadság napja|A honvédelem napja|A magyar film napja|A magyar népmese napja|A magyar dal napja|A magyar festészet napja|A magyar zene napja|A magyar dráma napja|A magyar parasztság napja|Föld napja'
    },
    aliases: { 'Marcius 15': 'Március 15.', 'Augusztus 20': 'Augusztus 20.', 'Oktober 23': 'Október 23.', 'Trianon napja': 'A nemzeti összetartozás napja' }
  }
);

window.MEDDIG_CATEGORIES.push(
  {
    id: 'kr2_hu_1848_1849',
    group: 'magyarorszag',
    topicTag: '1848–49',
    prompt: 'Nevezz meg egy szereplőt az 1848–49-es forradalom és szabadságharcból!',
    hint: 'Márciusi ifjak, tábornokok, politikusok és aradi vértanúk.',
    person: true,
    wikiHints: ['1848-49', 'aradi vértanúk', 'Kossuth', 'Görgei'],
    enWikiHints: ['Hungarian Revolution of 1848'],
    tiers: {
      1: 'Kossuth Lajos|Petőfi Sándor|Széchenyi István|Batthyány Lajos|Görgei Artúr|Bem József|Damjanich János|Jókai Mór|Vasvári Pál|Deák Ferenc',
      2: 'Klapka György|Kmety György|Aulich Lajos|Dessewffy Arisztid|Kiss Ernő|Knezić Károly|Láhner György|Lázár Vilmos|Leiningen-Westerburg Károly|Nagysándor József',
      3: 'Poeltenberg Ernő|Schweidel József|Török Ignác|Vécsey Károly|Irányi Dániel|Táncsics Mihály|Vörösmarty Mihály|Arany János|Eötvös József|Szemere Bertalan',
      4: 'Mészáros Lázár|Klauzál Gábor|Királyi Pál|Madarász József|Perczel Mór|Gál Sándor|Guyon Richárd|Kazinczy Lajos|Lenkey János|Ormai Norbert',
      5: 'Bercsényi Miklós|Csányi László|Perényi Zsigmond|Rózsa Sándor|Vukovics Sebő|Horváth Mihály|Pulszky Ferenc|Teleki László|Vetter Antal|Dembinszky Henrik',
      6: 'Móga János|Beöthy Ödön|Jellasics Josip|Windisch-Grätz|Haynau Julius|Paskevics Ivan|Ferenc József|Latour Tivadar|Hentzi Heinrich|Báró Eötvös',
      7: 'Sükei Károly|Bulyovszky Gyula|Degré Alajos|Vajda János|Sárváry Pál|Gyulai Pál|Sükei|Korányi|Kossuth Zsuzsanna|Teleki Blanka'
    },
    aliases: { 'Kossuth': 'Kossuth Lajos', 'Petofi': 'Petőfi Sándor', 'Gorgei': 'Görgei Artúr', 'Bem apo': 'Bem József' }
  },
  {
    id: 'kr2_hu_var_erod',
    group: 'magyarorszag',
    topicTag: 'Vár és erőd',
    prompt: 'Nevezz meg egy magyarországi várat vagy erődítményt!',
    hint: 'Középkori várak, végvárak és újkori erődök.',
    person: false,
    wikiHints: ['magyar vár', 'végvár', 'erőd', 'Egri vár'],
    enWikiHints: ['castle in Hungary', 'fortress Hungary'],
    tiers: {
      1: 'Egri vár|Visegrádi fellegvár|Sümegi vár|Siklósi vár|Gyulai vár|Diósgyőri vár|Sárospataki vár|Boldogkői vár|Füzéri vár|Hollókői vár',
      2: 'Cseszneki vár|Várgesztes|Tata vára|Kőszegi vár|Sárvári vár|Esztergomi vár|Budai vár|Citadella|Komáromi erődrendszer|Monostori erőd',
      3: 'Csillag-erőd|Igmándi erőd|Székesfehérvári vár|Várpalotai vár|Thury-vár|Nagyvázsonyi vár|Kinizsi-vár|Szigligeti vár|Rezi vár|Tátika vára',
      4: 'Somlói vár|Döbröntei vár|Szarvaskői vár|Siroki vár|Kisnána vára|Regéci vár|Szerencsi vár|Kisvárdai vár|Nyírbátori vár|Simontornyai vár',
      5: 'Ozorai vár|Máré-vára|Szászvári vár|Pécsváradi vár|Százhalombattai földvár|Solymári vár|Pilisszentkereszti vár|Zsámbéki vár|Drégely vára|Nógrádi vár',
      6: 'Salgói vár|Somoskői vár|Szanda vára|Bujáki vár|Ecsegi vár|Csővári vár|Pécs vára|Dunaföldvári csonkatorony|Budaörsi kővár|Pannonhalmi erőd',
      7: 'Bátori vár|Csobánci vár|Hegyesdi vár|Kereki vár|Fehérkői vár|Kövesdi vár|Dörgicsei vár|Káptalantóti vár|Vállusi vár|Szent György-hegyi vár'
    },
    aliases: { 'Egri var': 'Egri vár', 'Sumegi var': 'Sümegi vár', 'Diósgyőr': 'Diósgyőri vár', 'Monostori erod': 'Monostori erőd' }
  },
  {
    id: 'kr2_hu_forras_to',
    group: 'magyarorszag',
    topicTag: 'Tó és forrás',
    prompt: 'Nevezz meg egy magyarországi tavat, víztározót vagy forrást!',
    hint: 'Természetes és mesterséges tavak, halastavak, források.',
    person: false,
    wikiHints: ['magyar tó', 'víztározó', 'forrás', 'Tisza-tó'],
    enWikiHints: ['lake in Hungary', 'spring in Hungary'],
    tiers: {
      1: 'Balaton|Tisza-tó|Velencei-tó|Fertő tó|Hévízi-tó|Szelidi-tó|Orfűi-tavak|Tata Öreg-tó|Mályi-tó|Hámori-tó',
      2: 'Vadása-tó|Deseda|Fehér-tó (Szeged)|Kolon-tó|Bánk-tó|Körös-tó|Tőserdő|Búbánatvölgyi tavak|Palatinus-tó|Sóstó (Nyíregyháza)',
      3: 'Abaligeti-tó|Pécsi-tó|Kovácsszénájai-tó|Sásdi-tó|Gellért-hegyi forrás|Rudas-forrás|Margit-forrás|Király-forrás|Anna-forrás|Szalajka-forrás',
      4: 'Fátyol-vízesés|Szikla-forrás|Szinva-forrás|Miskolctapolcai forrás|Kék-kút|Hévízi-forrás|Tapolcai Malom-tó|Keszthelyi-öböl|Kis-Balaton|Ságvári-tó',
      5: 'Naplás-tó|Kavicsos-tó|Omszk-tó|Lupa-tó|Rukkel-tó|Délegyházi-tavak|Dorogi-tó|Bokodi-tó|Vértesszőlősi tó|Pátyi tó',
      6: 'Gubacsi-tó|Feneketlen-tó|Városligeti-tó|Bikás-tó|Kőbányai-tó|Tarnócai-tó|Kiskörei-víztározó|Alibánfai-tó|Zalakarosi termáltó|Gellénházi-tó',
      7: 'Cser-tó|Farkas-tó|Király-tó|Sárkány-tó|Zöld-tó|Fekete-tó|Károly-tó|Bánhorváti-tó|Rakacai-víztározó|Lázbérci-víztározó'
    },
    aliases: { 'Tisza to': 'Tisza-tó', 'Velencei to': 'Velencei-tó', 'Ferto to': 'Fertő tó', 'Hevizi to': 'Hévízi-tó' }
  },
  {
    id: 'kr2_hu_magyar_film',
    group: 'magyarorszag',
    topicTag: 'Magyar film',
    prompt: 'Nevezz meg egy ismert magyar mozifilmet!',
    hint: 'Klasszikus és kortárs magyar filmalkotások.',
    person: false,
    wikiHints: ['magyar film', 'Mephisto', 'Saul fia', 'A tanú'],
    enWikiHints: ['Hungarian film'],
    tiers: {
      1: 'A tanú|Mephisto|Saul fia|Testről és lélekről|Indul a bakterház|Csinibaba|Üvegtigris|Valami Amerika|Kincsem|Macskafogó',
      2: 'Hyppolit, a lakáj|Meseautó|Körhinta|Szegénylegények|Csillagosok, katonák|Szerelem|A tizedes meg a többiek|Egri csillagok|Kőszívű ember fiai|A Pál utcai fiúk',
      3: 'Eldorádó|Moszkva tér|Kontroll|Magyar vándor|Csak szex és más semmi|Szabadság, szerelem|Liza, a rókatündér|Fehér isten|VAN valami furcsa és megmagyarázhatatlan|Rossz versek',
      4: 'A Viszkis|BÚÉK|Drakulics elvtárs|Toxikoma|Nagykarácsony|Blokád|Hadik|Semmelweis|Most vagy soha!|Fekete pont',
      5: 'Sátántangó|Werckmeister harmóniák|A torinói ló|Taxidermia|Hukkle|Iszka utazása|Magyarázat mindenre|Felkészülés meghatározatlan ideig tartó együttlétre|Külön falka|Zanox',
      6: 'Roncsfilm|Zimmer Feri|Sose halunk meg|A miniszter félrelép|Tímár Péter: Csinibaba|Állítsátok meg Terézanyut!|Lora|Isteni műszak|Kút|1945',
      7: 'Bacsó: A tanú|Jancsó: Szegénylegények|Fábri: Ötödik pecsét|Az ötödik pecsét|Makk: Szerelem|Redl ezredes|Hanussen|Napfény íze|Bizalom|Csajok'
    },
    aliases: { 'A tanu': 'A tanú', 'Uvegtigris': 'Üvegtigris', 'Satantango': 'Sátántangó', 'Testrol es lelekrol': 'Testről és lélekről' }
  },
  {
    id: 'kr2_hu_hiphop_pop',
    group: 'magyarorszag',
    topicTag: 'Pop & Hiphop',
    prompt: 'Nevezz meg egy magyar pop-, hiphop- vagy elektronikus előadót!',
    hint: 'A hazai könnyűzene, rap és elektronikus színtér előadói.',
    person: false,
    wikiHints: ['magyar pop', 'magyar rapper', 'Azahriah', 'Majka'],
    enWikiHints: ['Hungarian pop singer', 'Hungarian rapper'],
    tiers: {
      1: 'Azahriah|Majka|Pogány Induló|Halott Pénz|Wellhello|Carson Coma|Follow The Flow|Margaret Island|Bagossy Brothers Company|Rúzsa Magdi',
      2: 'Tóth Gabi|Tóth Vera|ByeAlex|Caramel|Király Viktor|Kállay-Saunders András|Dzsúdló|Beton.Hofi|Krúbi|Desh',
      3: 'Punnany Massif|Irie Maffia|Animal Cannibals|Ganxsta Zolee|Dopeman|Sub Bass Monster|Akkezdet Phiai|Hősök|Siska Finuccsi|Essemm',
      4: 'T. Danny|KKevin|Bruno x Spacc|ValMar|Manuel|Mehringer|G.w.M|Bogi|Péterfy Bori|Zanzibar',
      5: 'NOx|Groovehouse|Kozmix|UFO|Kerozin|Ámokfutók|FLM|Fresh|Baby Sisters|Soho Party',
      6: 'Yonderboi|Anima Sound System|Neo|Compact Disco|Belga|Brains|Carbonfools|Kelemen Kabátban|Marge|Sena',
      7: 'Bónus|Palotai|Chriss Ronson|Andro|Jay Lumen|Budai|Newik|Sterbinszky|Bárány Attila|Metzker Viktória'
    },
    aliases: { 'Azi': 'Azahriah', 'Pogany Indulo': 'Pogány Induló', 'Halott Penz': 'Halott Pénz', 'Beton Hofi': 'Beton.Hofi' }
  },
  {
    id: 'kr2_hu_magyar_vers',
    group: 'magyarorszag',
    topicTag: 'Magyar vers',
    prompt: 'Nevezz meg egy híres magyar verset!',
    hint: 'Klasszikus és modern magyar költemények.',
    person: false,
    wikiHints: ['magyar vers', 'Himnusz', 'Szózat', 'Toldi'],
    enWikiHints: ['Hungarian poem'],
    tiers: {
      1: 'Himnusz|Szózat|Nemzeti dal|Toldi|János vitéz|A walesi bárdok|Mama|Tiszta szívvel|Nem tudhatom|Szeptember végén',
      2: 'Családi kör|Anyám tyúkja|Falu végén kurta kocsma|Föltámadott a tenger|A Tisza|Itt van az ősz|Száll a világ|A Dunánál|Altató|Külvárosi éj',
      3: 'Kései sirató|Óda|Születésnapomra|Karóval jöttél|Góg és Magóg fia vagyok én|A magyar Ugaron|Héja-nász az avaron|Lédával a bálban|Őrizem a szemed|Párisban járt az ősz',
      4: 'A közelítő tél|Esti kérdés|Hajnali részegség|Halotti beszéd|Júlia-dalok|A szépnek dicsérete|Fohász|Vén cigány|Gondolatok a könyvtárban|A magyarokhoz',
      5: 'Bájoló|Tétova óda|Levél a hitveshez|A hetedik|Erőltetett menet|Razglednicák|Téli vers|Ének a semmiről|Kocsi-út az éjszakában|A város peremén',
      6: 'Füveskönyv|Szép nyári nap|Köd előttem, köd utánam|Az Alföld|Bátraké a szerencse|A csikós|Csonka-torony|Vándor|Éjjel|Reggel',
      7: 'A halász|A vén tölgyfa|Búcsú|Haza|Szerelem|A szabadság|Őszi napsütés|Tavaszi zápor|Téli éjszaka|Nyári este'
    },
    aliases: { 'Szozat': 'Szózat', 'Janos vitez': 'János vitéz', 'A walesi bardok': 'A walesi bárdok', 'Tiszta szivvel': 'Tiszta szívvel' }
  },
  {
    id: 'kr2_hu_magyar_drama',
    group: 'magyarorszag',
    topicTag: 'Dráma & Opera',
    prompt: 'Nevezz meg egy magyar színdarabot, drámát vagy operát!',
    hint: 'Klasszikus és modern magyar színpadi művek.',
    person: false,
    wikiHints: ['magyar dráma', 'magyar opera', 'Az ember tragédiája', 'Bánk bán'],
    enWikiHints: ['Hungarian play', 'Hungarian opera'],
    tiers: {
      1: 'Az ember tragédiája|Bánk bán|Csongor és Tünde|A kékszakállú herceg vára|Hunyadi László|Háry János|Csárdáskirálynő|Marica grófnő|Mágnás Miska|Liliom',
      2: 'A hattyú|Játék a kastélyban|Az ördög|A Pál utcai fiúk (musical)|Valahol Európában|István, a király|A dzsungel könyve|Padlás|Tóték|Macskajáték',
      3: 'Pisti a vérzivatarban|Csirkefej|Fekete Péter|Hippolyt, a lakáj|Hyppolit|Sybill|A bajadér|Luxemburg grófja|Víg özvegy|Cirkuszhercegnő',
      4: 'Kárpáthy Zoltán|Az arany ember|Buda halála|Zách Klára|Dózsa György|Szigeti veszedelem|Úri muri|Rokonok|Légy jó mindhalálig|Két lány az utcán',
      5: 'A jóember|Sárga csikó|A falu rossza|A peleskei nótárius|Borsószem hercegkisasszony|A kőszívű ember fiai|A Noszty fiú esete|Állomások|Kaland|Végjáték',
      6: 'Magyar Elektra|A csodálatos mandarin|A fából faragott királyfi|Székely fonó|A székely menyecske|Az éjféli harang|A vén gazember|Bálvány|Éjjeli zene|Farsang',
      7: 'Buda vára|A koronázás|Szent István|Attila|A huszár|Szegény legény|A bolondok háza|Koldusopera (magyar)|A hetedik szoba|Kőműves Kelemen'
    },
    aliases: { 'Bank ban': 'Bánk bán', 'Csongor es Tunde': 'Csongor és Tünde', 'Kekszakallu': 'A kékszakállú herceg vára', 'Istvan a kiraly': 'István, a király' }
  },
  {
    id: 'kr2_hu_magyar_etel_leves',
    group: 'magyarorszag',
    topicTag: 'Leves & Főzelék',
    prompt: 'Nevezz meg egy magyar levest, főzeléket vagy egytálételt!',
    hint: 'Hagyományos magyar kanalaznivalók és egytálételek.',
    person: false,
    wikiHints: ['magyar leves', 'főzelék', 'gulyás', 'halászlé'],
    enWikiHints: ['Hungarian soup', 'Hungarian stew'],
    tiers: {
      1: 'Gulyásleves|Halászlé|Jókai bableves|Újházi tyúkhúsleves|Palócleves|Korhelyleves|Lencseleves|Borsóleves|Babgulyás|Tárkonyos raguleves',
      2: 'Krumplileves|Paradicsomleves|Zöldségleves|Gombaleves|Húsleves|Meggyleves|Gyümölcsleves|Frankfurti leves|Köménymagos leves|Rántott leves',
      3: 'Borsófőzelék|Lencsefőzelék|Spenótfőzelék|Sóskafőzelék|Tökfőzelék|Krumplifőzelék|Babfőzelék|Kelkáposzta-főzelék|Zöldbabfőzelék|Káposztafőzelék',
      4: 'Finomfőzelék|Paradicsomos káposzta|Répa főzelék|Brokkolifőzelék|Lecsó|Slambuc|Rakott krumpli|Rakott káposzta|Töltött káposzta|Töltött paprika',
      5: 'Paprikás krumpli|Pásztortarhonya|Tarhonyás hús|Csirkepaprikás|Marhapörkölt|Sertéspörkölt|Vörösboros marhapörkölt|Pacalpörkölt|Körömpörkölt|Zúzapörkölt',
      6: 'Bácskai rizseshús|Székelykáposzta|Toros káposzta|Kolozsvári rakott káposzta|Hortobágyi húsos palacsinta|Vadas marha|Szalontüdő|Lebbencsleves|Bableves|Gulyás',
      7: 'Csorba|Cibere|Hámos|Böjti leves|Kovászos uborkaleves|Kukoricaleves|Sütőtökkrémleves|Kaporleves|Májgombócleves|Grízgaluskaleves'
    },
    aliases: { 'Gulyas': 'Gulyásleves', 'Halaszle': 'Halászlé', 'Jokai bableves': 'Jókai bableves', 'Lecso': 'Lecsó' }
  },
  {
    id: 'kr2_hu_magyar_sutemeny',
    group: 'magyarorszag',
    topicTag: 'Sütemény',
    prompt: 'Nevezz meg egy magyar süteményt, tortát vagy édességet!',
    hint: 'Cukrászdai klasszikusok és házi sütemények.',
    person: false,
    wikiHints: ['magyar sütemény', 'Dobos torta', 'Krémes', 'Somlói'],
    enWikiHints: ['Hungarian dessert', 'Hungarian cake'],
    tiers: {
      1: 'Dobos torta|Eszterházy-torta|Rigó Jancsi|Somlói galuska|Krémes|Gundel-palacsinta|Flódni|Bejgli|Zserbó|Kürtőskalács',
      2: 'Lúdláb|Rákóczi-túrós|Almás pite|Mákos guba|Aranygaluska|Túrógombóc|Szilvás gombóc|Csörögefánk|Szalagos fánk|Piskótatekercs',
      3: 'Francia krémes|Képviselőfánk|Isler|Linzer|Pozsonyi kifli|Diós bejgli|Mákos bejgli|Gesztenyepüré|Madártej|Vargabéles',
      4: 'Rétes|Mákos rétes|Túrós rétes|Meggyes rétes|Almás rétes|Káposztás rétes|Diós rétes|Cseresznyés rétes|Puncs torta|Sacher-torta',
      5: 'Kókuszgolyó|Kókuszkocka|Mézes krémes|Hatoska|Hatlapos|Lajcsi-szelet|Márki-szelet|Károly-szelet|Női szeszély|Képviselő',
      6: 'Kürtős|Pampuska|Lángos|Tepertős pogácsa|Sajtos pogácsa|Töpörtyűs pogácsa|Krumplis pogácsa|Burgonyás pogácsa|Vajas pogácsa|Túrós bukta',
      7: 'Lekváros bukta|Csokoládés bukta|Diós csiga|Kakaós csiga|Fahéjas csiga|Darázsfészek|Perec|Fonott kalács|Húsvéti kalács|Kuglóf'
    },
    aliases: { 'Dobos': 'Dobos torta', 'Somloi': 'Somlói galuska', 'Zserbo': 'Zserbó', 'Kurtoskalacs': 'Kürtőskalács' }
  },
  {
    id: 'kr2_hu_magyar_hus_kolbasz',
    group: 'magyarorszag',
    topicTag: 'Hús & Kolbász',
    prompt: 'Nevezz meg egy magyar húsételt, kolbászt vagy felvágottat!',
    hint: 'Szalámik, kolbászok, hurkák és klasszikus húsételek.',
    person: false,
    wikiHints: ['magyar kolbász', 'Pick szalámi', 'hurka', 'húsétel'],
    enWikiHints: ['Hungarian sausage', 'Hungarian meat dish'],
    tiers: {
      1: 'Pick téliszalámi|Csabai kolbász|Gyulai kolbász|Debreceni páros|Májas hurka|Véres hurka|Szalonna|Mangalica|Tepertő|Disznósajt',
      2: 'Kocsonya|Abált szalonna|Kolozsvári szalonna|Erdélyi szalonna|Füstölt csülök|Csülök Pékné módra|Brassói aprópecsenye|Cigánypecsenye|Rántott hús|Bécsi szelet',
      3: 'Kijevi csirkemell|Cordon bleu|Vadas marha|Tafelspitz|Marhapörkölt|Borjúpaprikás|Sertéspörkölt|Birkapörkölt|Kakas pörkölt|Kacsa sült',
      4: 'Libamáj|Libacomb|Sült kacsacomb|Töltött csirke|Rántott csirke|Rántott sertésmáj|Resztelt máj|Vese-velő|Velős pirítós|Pacal',
      5: 'Köröm|Párizsi|Krúger|Virsli|Selyemsonka|Füstölt sonka|Húsvéti sonka|Tarja|Oldalas|Karaj',
      6: 'Műjás|Kenőmájas|Húspástétom|Szalámi|Paprikás szalámi|Csípős kolbász|Csemege kolbász|Stifolder|Keszthelyi kolbász|Békési kolbász',
      7: 'Szegedi szalámi|Bajai kolbász|Pákozd kolbász|Kunsági kolbász|Somogyi kolbász|Zalai kolbász|Vasvári kolbász|Soproni kolbász|Miskolci kolbász|Tokaji kolbász'
    },
    aliases: { 'Teliszalami': 'Pick téliszalámi', 'Csabai': 'Csabai kolbász', 'Gyulai': 'Gyulai kolbász', 'Brassoi': 'Brassói aprópecsenye' }
  },
  {
    id: 'kr2_hu_magyar_sor_bor_ital',
    group: 'magyarorszag',
    topicTag: 'Ital',
    prompt: 'Nevezz meg egy magyar sört, pálinkát vagy szeszes italt!',
    hint: 'Hazai sörgyárak, pálinkák, likőrök és pezsgők.',
    person: false,
    wikiHints: ['magyar sör', 'pálinka', 'Unicum', 'Törley'],
    enWikiHints: ['Hungarian beer', 'palinka', 'Hungarian spirit'],
    tiers: {
      1: 'Unicum|Dreher|Soproni|Borsodi|Arany Ászok|Kőbányai|Pécsi Sör|Törley|Zwack|Vilmos',
      2: 'Fütyülős|Békési Szilvapálinka|Szabolcsi Almapálinka|Kecskeméti Barackpálinka|Gönczi Barackpálinka|Szatmári Szilvapálinka|Birs pálinka|Málna pálinka|Cseresznye pálinka|Meggy pálinka',
      3: 'Agárdi Pálinka|Bolyhos|Márkházi|Rézangyal|Panyolai|Zsindelyes|Bestillo|Brill|Kunsági|Sárréti',
      4: 'Tokaji Aszú|Egri Bikavér|Szekszárdi Bikavér|Badacsonyi Szürkebarát|Kéknyelű|Cserszegi|Irsai Olivér|Kadarka|Hungaria pezsgő|BB pezsgő',
      5: 'Szent András Sörfőzde|Mad Scientist|First Craft Beer|Horizont|MONYO|Hübris|Reketye|Hedon|Fehér Nyúl|Ugar',
      6: 'Zip’s|Rizmajer|Legenda|RothBeer|Hop Top|Békésszentandrási|Csíki Sör|Igazi Csíki|Kőszegi Sör|Kapucinus',
      7: 'Balatoni Sör|Guri|Szent János|Mecénás|Király|Bükk|Zemplén|Eger|Soproni 1895|Dreher Bak'
    },
    aliases: { 'Kobanyai': 'Kőbányai', 'Arany Aszok': 'Arany Ászok', 'Pecsi Sor': 'Pécsi Sör', 'Torley': 'Törley' }
  },
  {
    id: 'kr2_hu_bp_utca_ter',
    group: 'magyarorszag',
    topicTag: 'BP utca & tér',
    prompt: 'Nevezz meg egy ismert budapesti utcát, körutat, sugárutat vagy teret!',
    hint: 'A belvárosi és külső városrészek híres közterületei.',
    person: false,
    wikiHints: ['budapesti utca', 'budapesti tér', 'Andrássy út', 'Váci utca'],
    enWikiHints: ['street in Budapest', 'square in Budapest'],
    tiers: {
      1: 'Andrássy út|Váci utca|Kossuth Lajos tér|Hősök tere|Deák Ferenc tér|Oktogon|Blaha Lujza tér|Széll Kálmán tér|Astoria|Kálvin tér',
      2: 'Rákóczi út|Üllői út|Váci út|Nagykörút|Kiskörút|Erzsébet körút|Teréz körút|József körút|Ferenc körút|Szent István körút',
      3: 'Bajcsy-Zsilinszky út|Dózsa György út|Hungária körút|Könyves Kálmán körút|Róbert Károly körút|Fehérvári út|Bartók Béla út|Alkotás utca|Budaörsi út|Kerepesi út',
      4: 'Boráros tér|Móricz Zsigmond körtér|Batthyány tér|Clark Ádám tér|Szentháromság tér|Dísz tér|Szent György tér|Vigadó tér|Vörösmarty tér|Erzsébet tér',
      5: 'Ferenciek tere|Fővám tér|Szent Gellért tér|Kosztolányi Dezső tér|Flórián tér|Örs vezér tere|Lehel tér|Nyugati tér|Keleti pályaudvar tér|Baross tér',
      6: 'Jászai Mari tér|Kodály körönd|Döbrentei tér|Március 15. tér|Rózsák tere|II. János Pál pápa tér|Teleki László tér|Mátyás tér|Bakáts tér|Ráday utca',
      7: 'Pozsonyi út|Falk Miksa utca|Király utca|Kazinczy utca|Dob utca|Wesselényi utca|Akácfa utca|Dohány utca|Múzeum körút|Kossuth Lajos utca'
    },
    aliases: { 'Andrassy ut': 'Andrássy út', 'Vaci utca': 'Váci utca', 'Hosok tere': 'Hősök tere', 'Moszkva ter': 'Széll Kálmán tér' }
  },
  {
    id: 'kr2_hu_bp_nevezetesseg',
    group: 'magyarorszag',
    topicTag: 'BP látnivaló',
    prompt: 'Nevezz meg egy budapesti nevezetességet vagy műemléket!',
    hint: 'Ikonikus épületek, szobrok, fürdők és kilátópontok Budapesten.',
    person: false,
    wikiHints: ['budapesti nevezetesség', 'Országház', 'Halászbástya', 'Lánchíd'],
    enWikiHints: ['landmark in Budapest'],
    tiers: {
      1: 'Országház|Budavári Palota|Halászbástya|Mátyás-templom|Lánchíd|Hősök tere|Szent István-bazilika|Citadella|Szabadság-szobor|Operaház',
      2: 'Gellért Gyógyfürdő|Széchenyi Gyógyfürdő|Rudas Gyógyfürdő|Nagyvásárcsarnok|Vajdahunyad vára|Dohány utcai zsinagóga|Terror Háza|Nemzeti Múzeum|Szépművészeti Múzeum|Műcsarnok',
      3: 'Magyar Zene Háza|Néprajzi Múzeum|Pesti Vigadó|Gresham-palota|New York Kávéház|Párisi Udvar|Sándor-palota|Márvány-terem|Sikló|Budavári Sikló',
      4: 'Libegő|Gyermekvasút|Erzsébet-kilátó|Fővárosi Állat- és Növénykert|Fővárosi Nagycirkusz|Művészetek Palotája|Nemzeti Színház|Bálna|Központi Vásárcsarnok|Corvin-köz',
      5: 'Cipők a Duna-parton|Kossuth-szobor|Rákóczi-szobor|Szent Gellért-szobor|Turul-szobor|Millenniumi emlékmű|Anonymus-szobor|Károlyi-kert|Rózsák tere templom|Belvárosi plébániatemplom',
      6: 'Kiskirálylány|Columbo-szobor|Rejtő-szobor|József Attila-szobor|Nagy Imre-szobor|Pesti Broadway|Gozsdu-udvar|Klauzál téri csarnok|Fény utcai piac|Lehel csarnok',
      7: 'Óbudai Zsinagóga|Aquincumi Múzeum|Római-part|Gellérthegyi barlang|Szemlő-hegyi-barlang|Pál-völgyi-barlang|Török kori Gül Baba türbéje|Gül Baba türbéje|Király Gyógyfürdő|Lukács Gyógyfürdő'
    },
    aliases: { 'Parlament': 'Országház', 'Halaszbastya': 'Halászbástya', 'Matyas templom': 'Mátyás-templom', 'Szabadsag szobor': 'Szabadság-szobor' }
  },
  {
    id: 'kr2_hu_videki_varos_latnivalo',
    group: 'magyarorszag',
    topicTag: 'Vidéki látnivaló',
    prompt: 'Nevezz meg egy vidéki magyar város híres nevezetességét!',
    hint: 'Debrecen, Szeged, Pécs, Győr, Eger, Sopron és más városok ikonikus helyei.',
    person: false,
    wikiHints: ['vidéki nevezetesség', 'Debreceni Nagytemplom', 'Szegedi Dóm', 'Egri Minaret'],
    enWikiHints: ['landmark in Hungary'],
    tiers: {
      1: 'Debreceni Református Nagytemplom|Szegedi Fogadalmi Templom|Pécsi Székesegyház|Egri Minaret|Esztergomi Bazilika|Pannonhalmi Főapátság|Tihanyi Bencés Apátság|Soproni Tűztorony|Győri Városháza|Kecskeméti Cifrapalota',
      2: 'Hévízi-tó|Lillafüredi Palotaszálló|Sátoraljaújhelyi Zemplén Kalandpark|Aggteleki-karszt|Hollókői Ófalu|Szentendrei Skanzen|Pécsi Ókeresztény Sírkamrák|Zsolnay Kulturális Negyed|Pécsi dzsámi|Gázi Kászim pasa dzsámija',
      3: 'Keszthelyi Festetics-kastély|Fertődi Esterházy-kastély|Gödöllői Királyi Kastély|Sárospataki Rákóczi-vár|Gyulai Almásy-kastély|Visegrádi Fellegvár|Tata Öreg-tó|Sümegi vár|Siklósi vár|Szombathelyi Iseum',
      4: 'Győri Bazilika|Veszprémi Vár|Székesfehérvári Bory-vár|Országalma|Miskolctapolcai Barlangfürdő|Egerszalóki sódomb|Hajdúszoboszlói Hungarospa|Nyíregyházi Állatpark|Veszprémi Állatkert|Szegedi Vadaspark',
      5: 'Kecskeméti Nagytemplom|Szolnoki RepTár|Békéscsabai Munkácsy Múzeum|Kalocsai Érseki Kastély|Paksi Atomerőmű|Balatonfüredi Tagore-sétány|Siófoki Víztorony|Kőszegi Jurisics-vár|Sárvári Nádasdy-vár|Zalaegerszegi TV-torony',
      6: 'Soproni Kecske-templom|Bélapátfalvai apátság|Jáki templom|Lébényi templom|Zsámbéki romtemplom|Ópusztaszeri Emlékpark|Feszty-körkép|Szilvásváradi Szalajka-völgy|Hortobágyi Kilenclyukú híd|Tisza-tavi Ökocentrum',
      7: 'Miskolci Avasi kilátó|Debreceni Nagyerdei Víztorony|Szegedi Víztorony|Pécsi TV-torony|Győri Káptalandomb|Esztergomi Mária Valéria híd|Komáromi Monostori erőd|Tatabányai Turul-emlékmű|Eger: Dobó tér|Dobó tér'
    },
    aliases: { 'Szegedi Dom': 'Szegedi Fogadalmi Templom', 'Tuztorony': 'Soproni Tűztorony', 'Cifrapalota': 'Kecskeméti Cifrapalota', 'Feszty korkep': 'Feszty-körkép' }
  },
  {
    id: 'kr2_hu_kozepiskola',
    group: 'magyarorszag',
    topicTag: 'Középiskola',
    prompt: 'Nevezz meg egy híres magyar középiskolát vagy gimnáziumot!',
    hint: 'Budapesti és vidéki patinás gimnáziumok, kollégiumok.',
    person: false,
    wikiHints: ['magyar gimnázium', 'Fazekas', 'Sárospataki Kollégium', 'Pannonhalmi'],
    enWikiHints: ['high school in Hungary'],
    tiers: {
      1: 'Fazekas Mihály Gimnázium|ELTE Apáczai Csere János Gyakorló Gimnázium|ELTE Radnóti Miklós Gyakorló Gimnázium|Eötvös József Gimnázium|Szent István Gimnázium|Piarista Gimnázium|Berzsenyi Dániel Gimnázium|Pannonhalmi Bencés Gimnázium|Debreceni Református Kollégium|Sárospataki Református Kollégium',
      2: 'Kölcsey Ferenc Gimnázium|Veres Pálné Gimnázium|Madách Imre Gimnázium|Toldy Ferenc Gimnázium|Vörösmarty Mihály Gimnázium|Baár–Madas Református Gimnázium|Deák Téri Evangélikus Gimnázium|Fasori Evangélikus Gimnázium|Szent Margit Gimnázium|Szent László Gimnázium',
      3: 'Árpád Gimnázium|Táncsics Mihály Gimnázium|Petőfi Sándor Gimnázium|II. Rákóczi Ferenc Gimnázium|Budaörsi Illyés Gyula Gimnázium|Miskolci Földes Ferenc Gimnázium|Herman Ottó Gimnázium|Debreceni Tóth Árpád Gimnázium|Szegedi Radnóti Miklós Kísérleti Gimnázium|Ságvári Endre Gyakorló Gimnázium',
      4: 'Pécsi Leőwey Klára Gimnázium|Ciszterci Rend Nagy Lajos Gimnáziuma|Győri Révai Miklós Gimnázium|Czuczor Gergely Bencés Gimnázium|Soproni Széchenyi István Gimnázium|Szombathelyi Nagy Lajos Gimnázium|Bolyai János Gyakorló Gimnázium|Veszprémi Lovassy László Gimnázium|Székesfehérvári Teleki Blanka Gimnázium|Ciszterci Szent István Gimnázium',
      5: 'Kecskeméti Katona József Gimnázium|Bolyai János Gimnázium (Kecskemét)|Egri Dobó István Gimnázium|Gárdonyi Géza Ciszterci Gimnázium|Szolnoki Verseghy Ferenc Gimnázium|Nyíregyházi Kölcsey Ferenc Gimnázium|Kossuth Lajos Evangélikus Gimnázium|Békéscsabai Andrássy Gyula Gimnázium|Zalaegerszegi Zrínyi Miklós Gimnázium|Kaposvári Táncsics Mihály Gimnázium',
      6: 'Pápai Református Kollégium|Kiskunhalasi Református Kollégium|Nagykőrösi Arany János Református Gimnázium|Tata: Eötvös József Gimnázium|Esztergomi Temesvári Pelbárt Ferences Gimnázium|Váci Piarista Gimnázium|Gödöllői Premontrei Gimnázium|Keszthelyi Vajda János Gimnázium|Kőszegi Jurisich Miklós Gimnázium|Bajai III. Béla Gimnázium',
      7: 'Óbudai Gimnázium|Karinthy Frigyes Gimnázium|Szentendrei Ferences Gimnázium|Pesti Barnabás|Németh László Gimnázium|Zrínyi Miklós Gimnázium|Bálint Márton|Kodály Zoltán Magyar Kórusiskola|Bartók Béla Konzervatórium|Képző- és Iparművészeti Szakgimnázium'
    },
    aliases: { 'Fazekas': 'Fazekas Mihály Gimnázium', 'Apaczai': 'ELTE Apáczai Csere János Gyakorló Gimnázium', 'Radnoti': 'ELTE Radnóti Miklós Gyakorló Gimnázium', 'Eotvos': 'Eötvös József Gimnázium' }
  },
  {
    id: 'kr2_hu_konyvkiado',
    group: 'magyarorszag',
    topicTag: 'Könyvkiadó',
    prompt: 'Nevezz meg egy magyar könyvkiadót vagy nyomdát!',
    hint: 'Klasszikus és modern magyar kiadók.',
    person: false,
    wikiHints: ['magyar könyvkiadó', 'Libri', 'Európa Kiadó', 'Magvető'],
    enWikiHints: ['Hungarian publisher'],
    tiers: {
      1: 'Libri|Európa Könyvkiadó|Magvető Könyvkiadó|Móra Könyvkiadó|Helikon Kiadó|Alexandra|Jelenkor|Corvina|Athenaeum|Animus',
      2: 'Kossuth Kiadó|Gondolat|Akadémiai Kiadó|Osiris|Kalligram|L’Harmattan|Scolar|Agave Könyvek|GABO|Fumax',
      3: 'Pagony|Pozsonyi Pagony|Csimota|Manó Könyvek|Kolibri|Könyvmolyképző|Pionír|Maxim|Álmos|Álomgyár',
      4: 'Typotex|Szépirodalmi Könyvkiadó|Szukits|Delta Vision|Századvég|Kairosz|Szent István Társulat|Kálvin Kiadó|Luther Kiadó|Új Ember',
      5: 'Prae.hu|Cser Kiadó|Park Könyvkiadó|HVG Könyvek|Open Books|21. Század Kiadó|Tea Kiadó|Partvonal|General Press|Ulpius-ház',
      6: 'Magyar Helikon|Franklin Társulat|Révai Testvérek|Nyugat Kiadó|Dante Kiadó|Kner Nyomda|Pallas|Stílus|Szabó Kiadó|Bíbor',
      7: 'Tinta Könyvkiadó|Vince Kiadó|Geopen|Műszaki Könyvkiadó|Nemzedékek Tudása|OFI|Mozaik|Apáczai|Ciceró|Édesvíz'
    },
    aliases: { 'Magveto': 'Magvető Könyvkiadó', 'Mora': 'Móra Könyvkiadó', 'Europa': 'Európa Könyvkiadó', 'Akademiai': 'Akadémiai Kiadó' }
  },
  {
    id: 'kr2_hu_tudomany_intezmeny',
    group: 'magyarorszag',
    topicTag: 'Tudomány & Könyvtár',
    prompt: 'Nevezz meg egy magyar tudományos intézetet, könyvtárat vagy levéltárat!',
    hint: 'MTA, OSZK, kutatóközpontok és nagy könyvtárak.',
    person: false,
    wikiHints: ['MTA', 'OSZK', 'Magyar Nemzeti Levéltár', 'könyvtár'],
    enWikiHints: ['Hungarian Academy of Sciences', 'library in Hungary'],
    tiers: {
      1: 'Magyar Tudományos Akadémia|Országos Széchényi Könyvtár|Fővárosi Szabó Ervin Könyvtár|Magyar Nemzeti Levéltár|ELTE Egyetemi Könyvtár|BME Országos Műszaki Információs Központ|Debreceni Egyetem Egyetemi és Nemzeti Könyvtár|Szegedi Tudományegyetem Klebelsberg Könyvtár|Pannonhalmi Főapátsági Könyvtár|Keszthelyi Helikon Könyvtár',
      2: 'MTA Könyvtár és Információs Központ|Központi Statisztikai Hivatal|Országos Onkológiai Intézet|Országos Meteorológiai Szolgálat|HungaroMet|Wigner Fizikai Kutatóközpont|ATOMKI|Szegedi Biológiai Kutatóközpont|Kísérleti Orvostudományi Kutatóintézet|HUN-REN',
      3: 'Bölcsészettudományi Kutatóközpont|Társadalomtudományi Kutatóközpont|Nyelvtudományi Kutatóközpont|Közgazdaság- és Regionális Tudományi Kutatóközpont|Természettudományi Kutatóközpont|Csillagászati és Földtudományi Kutatóközpont|Ökológiai Kutatóközpont|Rényi Alfréd Matematikai Kutatóintézet|SZTAKI|Agrártudományi Kutatóközpont',
      4: 'Balassi Intézet|Liszt Intézet|Magyar Művészeti Akadémia|Hadtörténeti Intézet és Múzeum|Budapest Főváros Levéltára|Országgyűlési Könyvtár|Pázmány Péter Katolikus Egyetem Könyvtár|Corvinus Egyetemi Könyvtár|Sárospataki Református Kollégium Tudományos Gyűjteményei|Debreceni Református Kollégium Nagykönyvtára',
      5: 'Pécsi Egyetemi Könyvtár|Miskolci Egyetem Könyvtár|Győri Dr. Kovács Pál Könyvtár|Veszprémi Eötvös Károly Megyei Könyvtár|Kecskeméti Katona József Könyvtár|Szolnoki Verseghy Ferenc Könyvtár|Békés Megyei Könyvtár|Hajdú-Bihar Vármegyei Levéltár|Csongrád-Csanád Vármegyei Levéltár|Baranya Vármegyei Levéltár',
      6: 'Konkoly Thege Miklós Csillagászati Intézet|Piszkéstetői Obszervatórium|Svábhegyi Csillagvizsgáló|Gothard Asztrofizikai Obszervatórium|Zselici Csillagpark|Geológiai és Geofizikai Intézet|Nemzeti Népegészségügyi Központ|Nemzeti Élelmiszerlánc-biztonsági Hivatal|Magyar Állami Eötvös Loránd Geofizikai Intézet|Állatorvostudományi Kutatóintézet',
      7: 'Magyar Nyelvstratégiai Intézet|Magyarságkutató Intézet|Nemzeti Emlékezet Bizottsága|Veritas Történetkutató Intézet|Közép-európai Egyetem Könyvtár|Szellemi Tulajdon Nemzeti Hivatala|Magyar Nemzeti Digitális Archívum|Magyar Filmarchívum|Országos Pedagógiai Könyvtár|Országos Idegennyelvű Könyvtár'
    },
    aliases: { 'MTA': 'Magyar Tudományos Akadémia', 'OSZK': 'Országos Széchényi Könyvtár', 'FSZEK': 'Fővárosi Szabó Ervin Könyvtár', 'SZBK': 'Szegedi Biológiai Kutatóközpont' }
  },
  {
    id: 'kr2_hu_penzerme_bankjegy',
    group: 'magyarorszag',
    topicTag: 'Pénz & Érme',
    prompt: 'Nevezz meg egy magyar fizetőeszközt, bankjegyet vagy történelmi érmét!',
    hint: 'Forinttól a pengőn, koronán és talléron át az aranyforintig.',
    person: false,
    wikiHints: ['magyar fizetőeszköz', 'forint', 'pengő', 'korona'],
    enWikiHints: ['Hungarian currency', 'forint', 'pengo'],
    tiers: {
      1: 'Forint|Fillér|Pengő|Korona|Tallér|Dukát|Dénár|Aranyforint|Krajcár|Kossuth-bankó',
      2: '500 forintos|1000 forintos|2000 forintos|5000 forintos|10 000 forintos|20 000 forintos|5 forintos|10 forintos|20 forintos|50 forintos',
      3: '100 forintos|200 forintos|1 forintos|2 forintos|10 filléres|20 filléres|50 filléres|Milpengő|B.-pengő|Adópengő',
      4: 'Osztrák-magyar korona|Magyar korona|Magyar pengő|Garastallér|Garas|Obulus|Pénz|Ezüstforint|Húszfilléres|Kétfilléres',
      5: 'Szent István aranyforint|Körmöci aranyforint|Mátyás-aranyforint|Bethlen-tallér|Rákóczi-tallér|Libertás|Poltura|Magyar tallér|Félkrajcár|Kétkrajcár',
      6: 'Négykrajcár|Tízkrajcár|Húszkrajcár|Egyforintos|Kétforintos|Tízforintos|Húszforintos|Ötvenforintos|Százforintos|Kétszázforintos',
      7: 'Százmillió pengő|Egymillió pengő|Százmilliárd pengő|Tízmillió pengő|Egymilliárd pengő|Százbilliárd pengő|Százezer pengő|Tízezer pengő|Ezer pengő|Száz pengő'
    },
    aliases: { 'Pengo': 'Pengő', 'Filler': 'Fillér', 'Dukat': 'Dukát', 'Kossuth banko': 'Kossuth-bankó' }
  },
  {
    id: 'kr2_hu_magyar_keresztnev',
    group: 'magyarorszag',
    topicTag: 'Keresztnév',
    prompt: 'Nevezz meg egy gyakori vagy hagyományos magyar keresztnevet!',
    hint: 'Klasszikus és mai népszerű férfi és női nevek.',
    person: false,
    wikiHints: ['magyar keresztnév', 'László', 'Anna', 'István'],
    enWikiHints: ['Hungarian given name'],
    tiers: {
      1: 'László|István|József|János|Zoltán|Sándor|Gábor|Ferenc|Attila|Péter',
      2: 'Anna|Mária|Erzsébet|Katalin|Éva|Ilona|Zsuzsanna|Judit|Krisztina|Andrea',
      3: 'Bence|Máté|Dominik|Levente|Marcell|Ádám|Dániel|Balázs|Bálint|Márk',
      4: 'Hanna|Lili|Zsófia|Emma|Luca|Léna|Bogár|Zoé|Nóra|Sára',
      5: 'Tamás|Tibor|Imre|Csaba|András|György|Károly|Miklós|Mihály|Gyula',
      6: 'Eszter|Petra|Réka|Viktória|Dóra|Boglárka|Fanni|Orsolya|Lilla|Kinga',
      7: 'Botond|Nimród|Ábel|Álmos|Bendegúz|Csongor|Zétény|Zalán|Hunor|Keve'
    },
    aliases: { 'Laszlo': 'László', 'Istvan': 'István', 'Jozsef': 'József', 'Zsofia': 'Zsófia' }
  },
  {
    id: 'kr2_hu_magyar_vezeteknev',
    group: 'magyarorszag',
    topicTag: 'Vezetéknév',
    prompt: 'Nevezz meg egy gyakori magyar családnevet!',
    hint: 'A leggyakoribb magyar vezetéknevek.',
    person: false,
    wikiHints: ['magyar vezetéknév', 'Nagy', 'Kovács', 'Tóth'],
    enWikiHints: ['Hungarian surname'],
    tiers: {
      1: 'Nagy|Kovács|Tóth|Szabó|Horváth|Varga|Kiss|Molnár|Németh|Farkas',
      2: 'Balogh|Papp|Takács|Juhász|Lakatos|Mészáros|Oláh|Simon|Rácz|Fekete',
      3: 'Szilágyi|Török|Fehér|Balázs|Gál|Kis|Szűcs|Kocsis|Orsós|Pintér',
      4: 'Fodor|Szalai|Sipos|Magyar|Lukács|Gulyás|Bíró|Király|László|Katona',
      5: 'Jakab|Bogdán|Balog|Sándor|Boros|Fazekas|Kelemen|Váradi|Antal|Somogyi',
      6: 'Orosz|Fülöp|Veres|Vincze|Hegedűs|Budai|Deák|Pap|Bálint|Pál',
      7: 'Illés|Vass|Szőke|Vörös|Bognár|Fábián|Lengyel|Bodnár|Szekeres|Hajdu'
    },
    aliases: { 'Kovacs': 'Kovács', 'Toth': 'Tóth', 'Szabo': 'Szabó', 'Horvath': 'Horváth' }
  },
  {
    id: 'kr2_hu_magyar_vivosportolo',
    group: 'magyarorszag',
    topicTag: 'Vívás & Küzdősport',
    prompt: 'Nevezz meg egy ismert magyar vívót, birkózót vagy tornászt!',
    hint: 'A magyar sport nagy hagyományú egyéni sportágainak bajnokai.',
    person: true,
    wikiHints: ['magyar vívó', 'magyar birkózó', 'magyar tornász', 'Szilágyi Áron'],
    enWikiHints: ['Hungarian fencer', 'Hungarian wrestler', 'Hungarian gymnast'],
    tiers: {
      1: 'Szilágyi Áron|Szász Emese|Imre Géza|Nagy Tímea|Gerevich Aladár|Kárpáti Rudolf|Kovács Pál|Kulcsár Győző|Szatmári András|Siklósi Gergely',
      2: 'Koch Máté|Andrásfi Tibor|Nagy Dávid|Márton Anna|Pusztai Liza|Battai Sugár|Szűcs Luca|Pézsa Tibor|Berczelly Tibor|Kabos Endre',
      3: 'Kamuti Jenő|Rejtő Ildikó|Tordasi Ildikó|Schmitt Pál|Nébald György|Bujdosó Imre|Köves Csaba|Szabó Bence|Mohamed Aida|Knapek Edina',
      4: 'Keleti Ágnes|Magyar Zoltán|Borkai Zsolt|Ónodi Henrietta|Csollány Szilveszter|Berki Krisztián|Kovács Zsófia|Mészáros Krisztofer|Vecsernyés Dávid|Magyar',
      5: 'Polyák Imre|Kozma István|Hegedűs Csaba|Kocsis Ferenc|Növényi Norbert|Majoros István|Lőrincz Tamás|Lőrincz Viktor|Muszukajev Iszmail|Losonczi Dávid',
      6: 'Farkas Péter|Repka Attila|Komáromi Tibor|Bárdosi Sándor|Ritter Árpád|Hatos Gábor|Veréb István|Sastin Marianna|Barka Emese|Németh Zsanett',
      7: 'Tóth Krisztián|Ungvári Miklós|Csernoviczki Éva|Karakas Hedvig|Kovács Antal|Csák József|Hajtós Bertalan|Papp László|Erdei Zsolt|Balzsay Károly'
    },
    aliases: { 'Szilagyi Aron': 'Szilágyi Áron', 'Keleti Agnes': 'Keleti Ágnes', 'Berki': 'Berki Krisztián', 'Papp Laci': 'Papp László' }
  },
  {
    id: 'kr2_hu_magyar_komikus',
    group: 'magyarorszag',
    topicTag: 'Humor & Stand-up',
    prompt: 'Nevezz meg egy ismert magyar humoristát, kabarészínészt vagy stand-up előadót!',
    hint: 'A klasszikus pesti kabarétól a Dumaszínházig.',
    person: true,
    wikiHints: ['magyar humorista', 'Dumaszínház', 'Hofi', 'Bödőcs'],
    enWikiHints: ['Hungarian comedian'],
    tiers: {
      1: 'Hofi Géza|Bödőcs Tibor|Kőhalmi Zoltán|Kovács András Péter|Kiss Ádám|Aranyosi Péter|Hadházi László|Litkai Gergely|Dombóvári István|Kabaré',
      2: 'Alföldi|Markos György|Nádas György|Boncz Géza|Gálvölgyi János|Sas József|Bajor Imre|Farkasházy Tivadar|Verebes István|Selmeczi Tibor',
      3: 'Kabornay|Kabarécsütörtök|Badár Sándor|Bruti|Beliczai Balázs|Mogács Dániel|Janklovics Péter|Ceglédi Zoltán|Magyar Attila|Fábry Sándor',
      4: 'Kabos Gyula|Latabár Kálmán|Feleki Kamill|Kibédi Ervin|Kazal László|Alfonzó|Salamon Béla|Kovács Kati|Lorán Lenke|Csala Zsuzsa',
      5: 'Hacsek és Sajó|Rejtő Jenő|Karinthy Frigyes|Kellér Dezső|Darvas Szilárd|Gárdonyi|Szenes Iván|Hegedűs|Szilágyi György|Rátonyi Róbert',
      6: 'Ráskó Eszter|Pottyondy Edina|Ács Fruzsina|Noémi|Musimbe Dávid Dennis|Benk Dénes|Tóth Edu|Felméri Péter|Trabarna|Szomszédnéni Produkciós Iroda',
      7: 'Bálint Ferenc|Tóth Szabolcs|Kormos Anett|Lakatos László|Galla Miklós|Laár András|Dolák-Saly Róbert|Pethő Zsolt|Szászi Móni|Nacsa Olivér'
    },
    aliases: { 'Hofi': 'Hofi Géza', 'Bodocs': 'Bödőcs Tibor', 'KAP': 'Kovács András Péter', 'Fabry': 'Fábry Sándor' }
  }
);
