(function (root) {
  root.MEDDIG_CATEGORIES = root.MEDDIG_CATEGORIES || [];
  root.MEDDIG_CATEGORIES.push(
    {
      id: 'hu_dunantul_varos',
      group: 'magyarorszag',
      topicTag: 'city',
      harder: true,
      prompt: 'Dunántúli város',
      hint: 'Pl. a Dunától nyugatra fekvő magyar város',
      person: false,
      tiers: {
        1: 'Pécs|Győr|Székesfehérvár|Szombathely|Sopron',
        2: 'Veszprém|Kaposvár|Zalaegerszeg|Tatabánya|Siófok|Esztergom',
        3: 'Szekszárd|Nagykanizsa|Dunaújváros|Keszthely|Mosonmagyaróvár|Pápa',
        4: 'Kőszeg|Balatonfüred|Tata|Ajka|Hévíz|Komárom|Sárvár',
        5: 'Tapolca|Paks|Bicske|Dombóvár|Mohács|Siklós|Bonyhád|Zirc',
        6: 'Zalakaros|Celldömölk|Körmend|Lenti|Barcs|Marcali|Csorna|Kapuvár|Sümeg',
        7: 'Őriszentpéter|Villány|Bátaszék|Kisbér|Herend|Badacsonytomaj|Letenye|Sásd|Mágocs|Pécsvárad|Tamási|Simontornya|Zalaszentgrót|Várpalota|Oroszlány|Dorog|Lábatlan|Pannonhalma|Balatonalmádi|Balatonboglár|Fonyód|Balatonlelle'
      },
      aliases: {
        'fehervar': 'Székesfehérvár',
        'kanizsa': 'Nagykanizsa',
        'movar': 'Mosonmagyaróvár',
        'fured': 'Balatonfüred'
      }
    },
    {
      id: 'hu_alfold_telepules',
      group: 'magyarorszag',
      topicTag: 'city',
      harder: true,
      prompt: 'Alföldi település',
      hint: 'Pl. város vagy község a Nagyalföldön (Duna–Tisza köze, Tiszántúl)',
      person: false,
      tiers: {
        1: 'Debrecen|Szeged|Kecskemét|Nyíregyháza|Szolnok',
        2: 'Békéscsaba|Hódmezővásárhely|Baja|Cegléd|Gyula|Hajdúszoboszló',
        3: 'Kiskunfélegyháza|Orosháza|Makó|Kalocsa|Jászberény|Szentes|Kiskunhalas',
        4: 'Hajdúböszörmény|Szarvas|Karcag|Mezőtúr|Nagykőrös|Kiskőrös|Tiszafüred',
        5: 'Berettyóújfalu|Kisvárda|Mátészalka|Csongrád|Békés|Gyomaendrőd|Tiszakécske|Abony',
        6: 'Hajdúnánás|Balmazújváros|Püspökladány|Nádudvar|Kisújszállás|Túrkeve|Kunszentmiklós|Kunszentmárton|Kistelek|Mórahalom',
        7: 'Hortobágy|Bugac|Ópusztaszer|Abádszalók|Tiszavasvári|Vásárosnamény|Fehérgyarmat|Csenger|Battonya|Mezőhegyes|Sarkad|Tótkomlós|Mezőkovácsháza|Dévaványa|Füzesgyarmat|Bácsalmás|Jánoshalma|Soltvadkert|Izsák|Lajosmizse|Mindszent|Sándorfalva'
      },
      aliases: {
        'vasarhely': 'Hódmezővásárhely',
        'szoboszlo': 'Hajdúszoboszló',
        'kecso': 'Kecskemét'
      }
    },
    {
      id: 'hu_furdovaros',
      group: 'magyarorszag',
      topicTag: 'spa',
      harder: true,
      prompt: 'Magyar fürdő- vagy gyógyfürdőváros',
      hint: 'Pl. híres termál- vagy gyógyfürdővel rendelkező hazai település',
      person: false,
      tiers: {
        1: 'Hévíz|Hajdúszoboszló|Budapest|Gyula|Eger',
        2: 'Zalakaros|Sárvár|Bükfürdő|Miskolctapolca|Harkány|Makó',
        3: 'Egerszalók|Demjén|Mezőkövesd|Debrecen|Szeged|Győr|Siófok',
        4: 'Cserkeszőlő|Berekfürdő|Mórahalom|Kiskunmajsa|Kehidakustány|Lenti|Tapolca',
        5: 'Igal|Tamási|Pápa|Komárom|Mosonmagyaróvár|Lipót|Kaposvár|Szigetvár|Orosháza',
        6: 'Bük|Zsóry-fürdő|Bogács|Tiszaújváros|Nyíregyháza|Sóstógyógyfürdő|Tiszakécske|Cegléd|Ráckeve|Velence',
        7: 'Balf|Hegykő|Celldömölk|Mesteri|Borgáta|Szentgotthárd|Zalaszentgrót|Csisztafürdő|Buzsák|Gunarasfürdő|Dombóvár|Magyarhertelend|Siklós|Szentes|Algyő|Gyopárosfürdő|Tótkomlós|Füzesgyarmat|Püspökladány|Nádudvar|Kaba|Hajdúnánás|Kisvárda|Vásárosnamény'
      },
      aliases: {
        'buk': 'Bükfürdő',
        'sosto': 'Sóstógyógyfürdő',
        'zsory': 'Zsóry-fürdő',
        'gyoparos': 'Gyopárosfürdő'
      }
    },
    {
      id: 'hu_etel_paprika_nelkul',
      group: 'magyarorszag',
      topicTag: 'food',
      harder: true,
      prompt: 'Magyar étel paprika nélkül',
      hint: 'Pl. klasszikus hazai fogás vagy sütemény, amibe nem kerül pirospaprika',
      person: false,
      tiers: {
        1: 'Lángos|Palacsinta|Húsleves|Rántott hús|Túrós csusza',
        2: 'Kürtőskalács|Dobostorta|Somlói galuska|Mákos guba|Bejgli|Pogácsa',
        3: 'Krémes|Rétes|Tökfőzelék|Vadas|Kovászos uborka|Túrógombóc|Madártej',
        4: 'Zserbó|Eszterházy torta|Aranygaluska|Gundel palacsinta|Sztrapacska|Tojásos nokedli|Grízes tészta',
        5: 'Káposztás tészta|Dödölle|Tócsni|Kocsonya|Sárgatúró|Flódni|Rákóczi túrós|Rigó Jancsi',
        6: 'Pozsonyi kifli|Barátfüle|Derelye|Vargabéles|Máglyarakás|Puliszka|Csöröge fánk|Képviselőfánk|Piskótatekercs',
        7: 'Borsófőzelék|Sóskamártás|Spenótfőzelék|Krumplifőzelék|Tárkonyos raguleves|Hideg meggyleves|Almaleves|Köménymagos leves|Tojásleves|Fokhagymakrémleves|Kukoricamálé|Prósza|Görhe|Sterc|Hókifli|Kossuth kifli|Lúdláb torta|Stefánia vagdalt|Óvári szelet|Gánica'
      },
      aliases: {
        'koviubi': 'Kovászos uborka',
        'somloi': 'Somlói galuska',
        'dobos': 'Dobostorta',
        'meggyleves': 'Hideg meggyleves'
      }
    },
    {
      id: 'hu_19sz_szemely',
      group: 'magyarorszag',
      topicTag: 'history_person',
      harder: true,
      person: true,
      prompt: 'Magyar történelmi személy a 19. századból',
      hint: 'Pl. reformkori politikus, 1848-as hős, tudós vagy művész az 1800-as évekből',
      person: true,
      tiers: {
        1: 'Kossuth Lajos|Széchenyi István|Petőfi Sándor|Deák Ferenc|Batthyány Lajos',
        2: 'Arany János|Jókai Mór|Görgei Artúr|Semmelweis Ignác|Liszt Ferenc|Vörösmarty Mihály',
        3: 'Kölcsey Ferenc|Bem József|Damjanich János|Klapka György|Munkácsy Mihály|Erkel Ferenc|Ybl Miklós',
        4: 'Andrássy Gyula|Eötvös József|Wesselényi Miklós|Táncsics Mihály|Vasvári Pál|Irinyi János|Jedlik Ányos',
        5: 'Bolyai János|Eötvös Loránd|Puskás Tivadar|Kandó Kálmán|Madách Imre|Mikszáth Kálmán|Tisza Kálmán|Szinyei Merse Pál',
        6: 'Aulich Lajos|Kiss Ernő|Knézich Károly|Lázár Vilmos|Leiningen-Westerburg Károly|Nagysándor József|Poeltenberg Ernő|Schweidel József|Török Ignác|Vécsey Károly',
        7: 'Láhner György|Dessewffy Arisztid|Szemere Bertalan|Klauzál Gábor|Mészáros Lázár|Perczel Mór|Guyon Richárd|Kazinczy Lajos|Teleki Blanka|Brunszvik Teréz|Zichy Mihály|Steindl Imre|Schulek Frigyes|Lechner Ödön|Bánki Donát|Csonka János'
      },
      aliases: {
        'kossuth': 'Kossuth Lajos',
        'szechenyi': 'Széchenyi István',
        'deak': 'Deák Ferenc',
        'gorgei': 'Görgei Artúr',
        'semmelweis': 'Semmelweis Ignác',
        'batthyany': 'Batthyány Lajos'
      }
    },
    {
      id: 'hu_hid_ter',
      group: 'magyarorszag',
      topicTag: 'budapest',
      harder: true,
      prompt: 'Budapesti híd, tér vagy sugárút',
      hint: 'Pl. ikonikus fővárosi Duna-híd, központi tér vagy híres sugárút',
      person: false,
      tiers: {
        1: 'Lánchíd|Hősök tere|Andrássy út|Erzsébet híd|Margit híd',
        2: 'Szabadság híd|Deák Ferenc tér|Blaha Lujza tér|Nyugati tér|Váci utca|Kossuth Lajos tér',
        3: 'Petőfi híd|Árpád híd|Rákóczi híd|Oktogon|Széll Kálmán tér|Kálvin tér|Vörösmarty tér',
        4: 'Megyeri híd|Örs vezér tere|Astoria|Ferenciek tere|Kodály körönd|Boráros tér|Móricz Zsigmond körtér',
        5: 'Batthyány tér|Clark Ádám tér|Szent Gellért tér|Szabadság tér|Erzsébet tér|Nagykörút|Kiskörút|Rákóczi út',
        6: 'Üllői út|Váci út|Bajcsy-Zsilinszky út|Bartók Béla út|Alkotás utca|Fő utca|Király utca|Kazinczy utca|Falk Miksa utca',
        7: 'Gubacsi híd|Kvassay híd|Újpesti vasúti híd|Összekötő vasúti híd|K-híd|Jászai Mari tér|Vigadó tér|Fővám tér|Bakáts tér|Mikszáth Kálmán tér|Rózsák tere|Kálvária tér|Bosnyák tér|Flórián tér|Kolosy tér|Kosztolányi Dezső tér|Szent István körút|Teréz körút|Erzsébet körút|József körút|Ferenc körút'
      },
      aliases: {
        'szechenyi lanchid': 'Lánchíd',
        'moszkva ter': 'Széll Kálmán tér',
        'deak ter': 'Deák Ferenc tér',
        'blaha': 'Blaha Lujza tér',
        'ors vezer ter': 'Örs vezér tere',
        'moricz': 'Móricz Zsigmond körtér'
      }
    },
    {
      id: 'hu_hegyseg_barlang',
      group: 'magyarorszag',
      topicTag: 'nature',
      harder: true,
      prompt: 'Magyar hegység, barlang vagy szurdok',
      hint: 'Pl. hazai középhegység, cseppkőbarlang vagy híres túraszurdok',
      person: false,
      tiers: {
        1: 'Mátra|Bükk|Bakony|Mecsek|Pilis',
        2: 'Baradla-barlang|Visegrádi-hegység|Zempléni-hegység|Börzsöny|Budai-hegység|Rám-szakadék',
        3: 'Aggteleki-karszt|Cserhát|Vértes|Gerecse|Kőszegi-hegység|Villányi-hegység|Tapolcai-tavasbarlang',
        4: 'Szemlő-hegyi-barlang|Pál-völgyi-barlang|Abaligeti-barlang|Anna-barlang|Szent István-barlang|Szalajka-völgy|Cuha-völgy',
        5: 'Velencei-hegység|Soproni-hegység|Keszthelyi-hegység|Karancs|Medves|Cserehát|Szelim-lyuk|Lóczy-barlang',
        6: 'Csodabogyós-barlang|Bátori-barlang|Jankovich-barlang|Szeleta-barlang|Istállós-kői-barlang|Holdvilág-árok|Dera-szurdok|Gaja-szurdok|Római-fürdő',
        7: 'Béke-barlang|Vass Imre-barlang|Kossuth-barlang|Meteor-barlang|Mátyás-hegyi-barlang|Ferenc-hegyi-barlang|Molnár János-barlang|Tavasbarlang|Lillafüredi-barlang|Bükk-fennsík|Upponyi-szoros|Tar-kő|Csóványos|Írott-kő|Zengő|Dobogó-kő|Prédikálószék|Párizsi-völgy'
      },
      aliases: {
        'aggteleki cseppkobarlang': 'Baradla-barlang',
        'baradla': 'Baradla-barlang',
        'ram szakadek': 'Rám-szakadék',
        'tavasbarlang': 'Tapolcai-tavasbarlang'
      }
    },
    {
      id: 'hu_hungarikum',
      group: 'magyarorszag',
      topicTag: 'tradition',
      harder: true,
      prompt: 'Hungarikum vagy magyar népi hagyomány',
      hint: 'Pl. hivatalos hungarikum, népművészet, kézműves érték vagy népszokás',
      person: false,
      tiers: {
        1: 'Tokaji aszú|Pálinka|Gulyásleves|Kalocsai hímzés|Matyó hímzés',
        2: 'Busójárás|Herendi porcelán|Zsolnay porcelán|Halasi csipke|Kürtőskalács|Pick téliszalámi',
        3: 'Szegedi paprika|Kalocsai paprika|Makói hagyma|Csabai kolbász|Gyulai kolbász|Unicum|Törley pezsgő',
        4: 'Karcagi birkapörkölt|Bajai halászlé|Tiszai halászlé|Dobostorta|Kékfestés|Táncház módszer|Kodály-módszer',
        5: 'Hévízi gyógytó|Hollókő|Hortobágy|Pannonhalmi Főapátság|Solymászat|Cimbalom|Kassai lovasíjászat|Magyar szürke szarvasmarha',
        6: 'Fröccs|Szódavíz|Béres Csepp|Egri bikavér|Torockói hímzés|Höveji csipke|Békési szilvapálinka|Gönczi kajszibarack|Szatmári szilvalekvár',
        7: 'Gömöri csomós hímzés|Kunsági birkapörkölt|Kőszegi szőlő jövésének könyve|Mohácsi sokac bab|Pálinkafőzés|Sárközi népművészet|Kalotaszegi varrottas|Zempléni fazekasság|Nádudvari fekete kerámia|Mezőtúri fazekasság|Magyar nóta|Magyar operett|Székelykapu|Kopjafa|Betlehemezés|Locsolkodás|Regölés|Kiszehajtás'
      },
      aliases: {
        'teliszalami': 'Pick téliszalámi',
        'herendi': 'Herendi porcelán',
        'zsolnay': 'Zsolnay porcelán',
        'szurkemarha': 'Magyar szürke szarvasmarha'
      }
    },
    {
      id: 'hu_nepdal_opera',
      group: 'magyarorszag',
      topicTag: 'music',
      harder: true,
      prompt: 'Magyar népdal, sláger vagy opera',
      hint: 'Pl. közismert népdal, klasszikus magyar opera, operett vagy örökzöld dal',
      person: false,
      tiers: {
        1: 'Tavaszi szél vizet áraszt|Gyöngyhajú lány|Bánk bán|Csárdáskirálynő|A csitári hegyek alatt',
        2: 'A kékszakállú herceg vára|Háry János|Hunyadi László|Erdő, erdő, erdő|Hull a szilva a fáról|Szállj el kismadár',
        3: 'Marica grófnő|János vitéz|István, a király|Az a szép|Kossuth Lajos azt üzente|A börtön ablakában|8 óra munka',
        4: 'Szomorú vasárnap|Meseautó|Villa Negra|Régi nyár|Petróleumlámpa|Ha én rózsa volnék|Európa|Királylány',
        5: 'A jó lovas katonának|Felszállott a páva|Megismerni a kanászt|Kiskacsa fürdik|Bújj, bújj, zöld ág|Süss fel, nap|Cifra palota',
        6: 'Elindultam szép hazámból|Széles a Duna|Csínom Palkó|Rákóczi-induló|Magyar rapszódiák|Galántai táncok|Marosszéki táncok|Psalmus Hungaricus',
        7: 'Párizsban járt az ősz|Szép város Kolozsvár|Homokóra|Különös szilveszter|Kinek mondjam el vétkeimet|Fekete vonat|Indulj el egy úton|Este a székelyeknél|Csodálatos mandarin|A fából faragott királyfi|Székely fonó|Gül Baba|Mágnás Miska|Sybill|Bob herceg|Leányvásár'
      },
      aliases: {
        'tavaszi szel': 'Tavaszi szél vizet áraszt',
        'kekszakallu': 'A kékszakállú herceg vára',
        'istvan a kiraly': 'István, a király',
        'csitari hegyek': 'A csitári hegyek alatt'
      }
    },
    {
      id: 'hu_szinhaz_muzeum',
      group: 'magyarorszag',
      topicTag: 'institution',
      harder: true,
      prompt: 'Magyar színház, múzeum vagy egyetem',
      hint: 'Pl. hazai felsőoktatási intézmény, neves színház vagy múzeum',
      person: false,
      tiers: {
        1: 'ELTE|Magyar Nemzeti Múzeum|Szépművészeti Múzeum|Nemzeti Színház|Magyar Állami Operaház',
        2: 'BME|Corvinus|Semmelweis Egyetem|Vígszínház|Terror Háza|Magyar Nemzeti Galéria',
        3: 'Szegedi Tudományegyetem|Debreceni Egyetem|Pécsi Tudományegyetem|Madách Színház|Katona József Színház|Néprajzi Múzeum|Műcsarnok',
        4: 'Zeneakadémia|Müpa|Operettszínház|Örkény Színház|Radnóti Színház|Ludwig Múzeum|Természettudományi Múzeum',
        5: 'Miskolci Egyetem|Széchenyi István Egyetem|Pannon Egyetem|Pázmány Péter Katolikus Egyetem|Károli Gáspár Református Egyetem|MOME|SZFE',
        6: 'József Attila Színház|Thália Színház|Centrál Színház|Átrium|Trafó|Petőfi Irodalmi Múzeum|Iparművészeti Múzeum|Közlekedési Múzeum|Mezőgazdasági Múzeum',
        7: 'Óbudai Egyetem|Soproni Egyetem|Eszterházy Károly Katolikus Egyetem|Nyíregyházi Egyetem|Magyar Agrár- és Élettudományi Egyetem|Csokonai Színház|Csiky Gergely Színház|Weöres Sándor Színház|Gárdonyi Géza Színház|Szentendrei Skanzen|Aquincumi Múzeum|Hadtörténeti Múzeum|Magyar Zene Háza|Vasarely Múzeum|Kiscelli Múzeum'
      },
      aliases: {
        'operahaz': 'Magyar Állami Operaház',
        'nemzeti muzeum': 'Magyar Nemzeti Múzeum',
        'szte': 'Szegedi Tudományegyetem',
        'pte': 'Pécsi Tudományegyetem',
        'de': 'Debreceni Egyetem',
        'sote': 'Semmelweis Egyetem',
        'skanzen': 'Szentendrei Skanzen'
      }
    },
    {
      id: 'hu_autopalya_jarat',
      group: 'magyarorszag',
      topicTag: 'transport',
      harder: true,
      prompt: 'Magyar autópálya, főút vagy budapesti járat',
      hint: 'Pl. M-es autópálya, főút, budapesti metróvonal, villamos vagy HÉV',
      person: false,
      tiers: {
        1: 'M0|M1|M3|M5|M7',
        2: 'M2|M4|M6|4-es metró|2-es metró|3-as metró|1-es metró',
        3: '4-6-os villamos|2-es villamos|1-es villamos|M30|M35|M43|M85',
        4: 'M86|M70|M60|M44|M25|M31|H5-ös HÉV|H8-as HÉV',
        5: '7-es busz|100E|200E|19-es villamos|47-es villamos|49-es villamos|Fogaskerekű|Libegő|Sikló',
        6: 'Gyermekvasút|H6-os HÉV|H7-es HÉV|H9-es HÉV|1-es főút|2-es főút|3-as főút|4-es főút|6-os főút|7-es főút',
        7: 'M15|M19|M51|M80|M8|M9|8-as főút|10-es főút|11-es főút|21-es főút|33-as főút|44-es főút|55-ös főút|66-os főút|71-es főút|82-es főút|84-es főút|86-os főút|70-es troli|72-es troli|74-es troli|80-as troli|14-es villamos|56-os villamos|61-es villamos'
      },
      aliases: {
        'm0-s': 'M0',
        'm1-es': 'M1',
        'm3-as': 'M3',
        'm5-os': 'M5',
        'm7-es': 'M7',
        'kisfoldalatti': '1-es metró',
        '4-6': '4-6-os villamos',
        'szentendrei hev': 'H5-ös HÉV',
        'godolloi hev': 'H8-as HÉV'
      }
    },
    {
      id: 'hu_ital_asvanyviz',
      group: 'magyarorszag',
      topicTag: 'drink',
      harder: true,
      prompt: 'Magyar ital, ásványvíz vagy szőlőfajta',
      hint: 'Pl. hazai ásványvíz, üdítő, sör, rövidital vagy borászati szőlőfajta',
      person: false,
      tiers: {
        1: 'Unicum|Pálinka|Tokaji aszú|Szentkirályi|Traubisoda',
        2: 'Dreher|Soproni|Borsodi|Furmint|Kékfrankos|Egri bikavér|Theodora',
        3: 'Márka|Bambi|Apenta|NaturAqua|Mizse|Olaszrizling|Kadarka|Irsai Olivér',
        4: 'Hárslevelű|Cserszegi fűszeres|Kéknyelű|Juhfark|Szürkebarát|Kőbányai|Arany Ászok|Pécsi Sör',
        5: 'Törley|Hungaria pezsgő|Hubertus|Mátyás keserű|Fröccs|Kékkúti|Parádi|Balfi|Veritas',
        6: 'Királyleányka|Leányka|Ezerjó|Zengő|Zenit|Kövidinka|Sárgamuskotály|Pátria|Szent András Sör|Mad Scientist|Fehér Nyúl',
        7: 'Mohai Ágnes|Mira gyógyvíz|Salvusz|Ferenc József keserűvíz|Hunyadi János keserűvíz|Visegrádi ásványvíz|Lajosmizsei|Fonyódi|Káli|Csókaszőlő|Bakator|Mézes fehér|Kabar|Zéta|Blauburger|Turán|Néró|Kármin|Alibernet|Pannónia|Zala gyöngye'
      },
      aliases: {
        'traubi': 'Traubisoda',
        'bikaver': 'Egri bikavér',
        'szentkiralyi': 'Szentkirályi',
        'kobanyai': 'Kőbányai'
      }
    },
    {
      id: 'hu_festo_epitesz',
      group: 'magyarorszag',
      topicTag: 'art',
      harder: true,
      person: true,
      prompt: 'Magyar festő, szobrász vagy építész',
      hint: 'Pl. klasszikus vagy modern magyar képzőművész, szobrász vagy építész',
      person: true,
      tiers: {
        1: 'Munkácsy Mihály|Csontváry Kosztka Tivadar|Ybl Miklós|Szinyei Merse Pál|Makovecz Imre',
        2: 'Rippl-Rónai József|Victor Vasarely|Steindl Imre|Lechner Ödön|Barabás Miklós|Székely Bertalan',
        3: 'Benczúr Gyula|Lotz Károly|Mednyánszky László|Ferenczy Károly|Schulek Frigyes|Pollack Mihály|Hild József',
        4: 'Aba-Novák Vilmos|Gulácsy Lajos|Moholy-Nagy László|Kassák Lajos|Vajda Lajos|Borsos Miklós|Kisfaludi Strobl Zsigmond',
        5: 'Fadrusz János|Zala György|Stróbl Alajos|Melocco Miklós|Varga Imre|Hauszmann Alajos|Feszl Frigyes|Kós Károly',
        6: 'Czóbel Béla|Berény Róbert|Kernstok Károly|Tihanyi Lajos|Egry József|Derkovits Gyula|Farkas István|Kondor Béla|Amerigo Tot|Breuer Marcell',
        7: 'Mányoki Ádám|Markó Károly|Brocky Károly|Madarász Viktor|Than Mór|Paál László|Mészöly Géza|Hollósy Simon|Iványi-Grünwald Béla|Réti István|Thorma János|Ámos Imre|Anna Margit|Bálint Endre|Hantai Simon|Nádler István|Bak Imre|Finta József|Kévés György'
      },
      aliases: {
        'csontvary': 'Csontváry Kosztka Tivadar',
        'munkacsy': 'Munkácsy Mihály',
        'vasarely': 'Victor Vasarely',
        'makovecz': 'Makovecz Imre',
        'szinyei': 'Szinyei Merse Pál',
        'rippl ronai': 'Rippl-Rónai József'
      }
    },
    {
      id: 'hu_hazai_marka',
      group: 'magyarorszag',
      topicTag: 'brand',
      harder: true,
      prompt: 'Ismert magyar márka vagy gyártó',
      hint: 'Pl. hazai élelmiszer-, ipari, szoftver- vagy designmárka',
      person: false,
      tiers: {
        1: 'Pick|Zwack|Herendi|Zsolnay|Túró Rudi',
        2: 'Richter Gedeon|OTP|MOL|Tisza Cipő|Prezi|Graphisoft|Győri Keksz',
        3: 'Szamos|Stühmer|Szerencsi|Balaton szelet|Sport szelet|Piros Arany|Erős Pista|Univer',
        4: 'Boci|Mizo|Pöttyös|Herz|Gyulai|Csabai|Nógrádi Ropi|Chio|Kubu|Sió',
        5: 'Nanushka|LogMeIn|NNG|Ustream|Tungsram|Ganz|Orion|Videoton|Csepel|Rába',
        6: 'Dorko|Retro Jeans|Saxoo|Helia-D|Caola|Baba|Fabulon|Bárány|Globus|Hajdú|Lehel|Szatmári',
        7: 'Bonyhádi Zománc|Ajka Kristály|Hollóházi Porcelán|Alföldi Porcelán|Kunsági Éden|Duna-Dráva Cement|BorsodChem|Nitrogénművek|Graboplast|Pickwick|Kométa|Pápai Hús|Nádudvari|Kőröstej|Cerbona|Márka|Detki|Pilóta keksz|Negro|Francia drazsé'
      },
      aliases: {
        'pottyos': 'Pöttyös',
        'tisza': 'Tisza Cipő',
        'richter': 'Richter Gedeon',
        'pilota': 'Pilóta keksz'
      }
    },
    {
      id: 'hu_focista',
      group: 'magyarorszag',
      topicTag: 'football',
      harder: true,
      person: true,
      prompt: 'Magyar labdarúgó vagy szövetségi kapitány',
      hint: 'Pl. Aranycsapat-legenda, válogatott játékos vagy kapitány',
      person: true,
      tiers: {
        1: 'Puskás Ferenc|Szoboszlai Dominik|Albert Flórián|Kocsis Sándor|Hidegkuti Nándor',
        2: 'Grosics Gyula|Bozsik József|Dzsudzsák Balázs|Király Gábor|Gera Zoltán|Marco Rossi',
        3: 'Czibor Zoltán|Nyilasi Tibor|Törőcsik András|Détári Lajos|Fazekas László|Gulácsi Péter|Sallai Roland',
        4: 'Willi Orbán|Kerkez Milos|Schäfer András|Varga Barnabás|Dibusz Dénes|Szalai Ádám|Bene Ferenc|Farkas János',
        5: 'Sebes Gusztáv|Baróti Lajos|Mészöly Kálmán|Buzánszky Jenő|Lóránt Gyula|Lantos Mihály|Zakariás József|Budai László|Juhász Roland|Huszti Szabolcs',
        6: 'Schlosser Imre|Orth György|Sárosi György|Zsengellér Gyula|Deák Ferenc|Kiprich József|Esterházy Márton|Fehér Miklós|Lisztes Krisztián|Halmai Gábor|Illés Béla|Böde Dániel',
        7: 'Tóth Mihály|Máchos Ferenc|Tichy Lajos|Göröcs János|Sándor Károly|Mátrai Sándor|Sipos Ferenc|Mészöly Géza|Kovács Kálmán|Disztl Péter|Garaba Imre|Nagy Antal|Bognár György|Petry Zsolt|Koman Vladimir|Fiola Attila|Nagy Ádám|Kleinheisler László|Gazdag Dániel|Nego Loïc|Styles Callum'
      },
      aliases: {
        'puskas': 'Puskás Ferenc',
        'szoboszlai': 'Szoboszlai Dominik',
        'albert florian': 'Albert Flórián',
        'dzsudzsak': 'Dzsudzsák Balázs',
        'kiraly gabor': 'Király Gábor',
        'gera': 'Gera Zoltán',
        'rossi': 'Marco Rossi'
      }
    },
    {
      id: 'hu_esemeny_korszak',
      group: 'magyarorszag',
      topicTag: 'history_event',
      harder: true,
      prompt: 'Magyar történelmi esemény vagy korszak',
      hint: 'Pl. sorsfordító magyar csata, forradalom, béke vagy történelmi korszak',
      person: false,
      tiers: {
        1: 'Honfoglalás|Államalapítás|Tatárjárás|Mohácsi csata|1848–49-es forradalom és szabadságharc|1956-os forradalom',
        2: 'Trianoni béke|Kiegyezés|Rendszerváltás|Rákóczi-szabadságharc|Aranybulla|Reformkor',
        3: 'Nándorfehérvári diadal|Eger ostroma|Szigetvár ostroma|Buda visszafoglalása|Pozsonyi csata|Muhi csata|Horthy-korszak',
        4: 'Kádár-korszak|Dualizmus|Török hódoltság|Árpád-kor|Anjou-kor|Hunyadiak kora|Dózsa György-féle parasztháború',
        5: 'Őszirózsás forradalom|Tanácsköztársaság|Pákozdi csata|Tavaszi hadjárat|Világosi fegyverletétel|Aradi vértanúk|Szatmári béke',
        6: 'Kalandozások|Augsburgi csata|Visegrádi királytalálkozó|Pragmatica Sanctio|Mária Terézia kora|Bach-korszak|Páneurópai piknik|Nagy Imre újratemetése',
        7: 'Békéscsabai|Kenyérmezei csata|Rigómezei csata|Várnai csata|Szentgotthárdi csata|Zentai csata|Trencséni csata|Kápolnai csata|Isaszegi csata|Segesvári csata|Temesvári csata|Ménfői csata|Rozgonyi csata|Posadai csata|Kassai program|Debreceni országgyűlés|Ónodi országgyűlés|Szécsényi országgyűlés'
      },
      aliases: {
        'trianon': 'Trianoni béke',
        '1848': '1848–49-es forradalom és szabadságharc',
        '1956': '1956-os forradalom',
        'forradalom': '1848–49-es forradalom és szabadságharc',
        'honfoglalas': 'Honfoglalás'
      }
    },
    {
      id: 'hu_oshonos_allat',
      group: 'magyarorszag',
      topicTag: 'animal',
      harder: true,
      prompt: 'Őshonos magyar állat- vagy kutyafajta',
      hint: 'Pl. hagyományos magyar háziállatfajta vagy a 9 magyar kutyafajta egyike',
      person: false,
      tiers: {
        1: 'Puli|Magyar vizsla|Komondor|Kuvasz|Mangalica',
        2: 'Magyar szürke szarvasmarha|Pumi|Mudi|Racka juh|Magyar agár',
        3: 'Erdélyi kopó|Drótszőrű magyar vizsla|Nonius|Lipicai|Shagya-arab|Gidrán',
        4: 'Kisbéri félvér|Furioso-North Star|Hucul|Muraközi ló|Cikta juh|Cigája|Házi bivaly',
        5: 'Erdélyi kopasznyakú tyúk|Sárga magyar tyúk|Fehér magyar tyúk|Kendermagos magyar tyúk|Fodrostollú magyar lúd|Rézpulyka|Bronzpulyka',
        6: 'Magyar tarka|Magyar óriás nyúl|Magyar parlagi kecske|Magyar parlagi szamár|Magyar kacsa|Magyar gyöngytyúk|Magyar pávagalamb',
        7: 'Kárpáti borzderes|Szőke mangalica|Fecskehasú mangalica|Vörös mangalica|Hortobágyi racka|Gyimesi racka|Fekete racka|Fehér racka|Budapesti magasröptű keringő|Szegedi magasröptű keringő|Debreceni pergő|Kiskunfélegyházi keringő|Komáromi bukó|Magyar begyes|Magyar csirkegalamb'
      },
      aliases: {
        'vizsla': 'Magyar vizsla',
        'szurkemarha': 'Magyar szürke szarvasmarha',
        'racka': 'Racka juh',
        'agar': 'Magyar agár',
        'kopo': 'Erdélyi kopó',
        'kopasznyaku tyuk': 'Erdélyi kopasznyakú tyúk'
      }
    },
    {
      id: 'hu_eszak_dunakanyar',
      group: 'magyarorszag',
      topicTag: 'region',
      harder: true,
      prompt: 'Észak-magyarországi vagy Dunakanyar-beli hely',
      hint: 'Pl. település vagy kirándulóhely a Dunakanyarban, Nógrádban, Hevesben vagy Borsodban',
      person: false,
      tiers: {
        1: 'Eger|Miskolc|Visegrád|Szentendre|Esztergom',
        2: 'Vác|Hollókő|Lillafüred|Tokaj|Sárospatak|Salgótarján',
        3: 'Nagymaros|Zebegény|Kismaros|Verőce|Dunabogdány|Leányfalu|Dobogókő|Aggtelek',
        4: 'Szilvásvárad|Kazincbarcika|Ózd|Gyöngyös|Hatvan|Balassagyarmat|Mezőkövesd|Szerencs|Mátrafüred|Mátraháza',
        5: 'Kékestető|Parád|Recsk|Sirok|Noszvaj|Bogács|Egerszalók|Füzér|Boldogkőváralja|Regéc|Tállya|Mád',
        6: 'Tahitótfalu|Pócsmegyer|Kisoroszi|Pilismarót|Dömös|Szob|Kemence|Királyrét|Bánhorváti|Edelény|Putnok|Encs|Gönc|Pálháza',
        7: 'Bélapátfalva|Felsőtárkány|Mónosbél|Bükkszentkereszt|Répáshuta|Ómassa|Jósvafő|Tornanádaska|Szendrő|Rudabánya|Abaújszántó|Erdőbénye|Bodrogkeresztúr|Sátoraljaújhely|Pásztó|Bátonyterenye|Rétság|Szécsény|Ipolytarnóc|Kazár|Somoskőújfalu|Bánk'
      },
      aliases: {
        'kekes': 'Kékestető',
        'boldogko': 'Boldogkőváralja'
      }
    },
    {
      id: 'hu_cukraszda_pekaru',
      group: 'magyarorszag',
      topicTag: 'dessert',
      harder: true,
      prompt: 'Magyar pékáru, tésztaféle vagy sütemény',
      hint: 'Pl. péksütemény, cukrászsütemény, fánk vagy hagyományos magyar tészta',
      person: false,
      tiers: {
        1: 'Pogácsa|Kürtőskalács|Bejgli|Dobostorta|Krémes',
        2: 'Rétes|Somlói galuska|Zserbó|Kakaós csiga|Kifli|Zsemle|Lángos',
        3: 'Eszterházy torta|Rákóczi túrós|Rigó Jancsi|Képviselőfánk|Aranygaluska|Mákos guba|Túrós batyu|Fánk',
        4: 'Bukták|Bukta|Kalács|Fonott kalács|Piskótatekercs|Linzer|Isler|Mézeskalács|Flódni|Pozsonyi kifli',
        5: 'Hókifli|Csöröge fánk|Kossuth kifli|Lúdláb torta|Sajtos rúd|Sajtos roló|Mézes krémes|Hatlapos|Kókuszgolyó|Kókusztekercs',
        6: 'Vargabéles|Máglyarakás|Barátfüle|Derelye|Nokedli|Tarhonya|Csigatészta|Kenyérlángos|Töki pompos|Kuglóf|Gesztenyepüré',
        7: 'Bőgős rétes|Lakodalmas kalács|Molnárkalács|Ostyasütés|Diós tekercs|Mákos tekercs|Almás pite|Meggyes pite|Túróstáska|Lekváros bukta|Káposztás hasé|Tepertős pogácsa|Krumplis pogácsa|Sajtos pogácsa|Kenyér|Cipó|Vekni|Perecpogácsa|Sós perec|Püspökkenyér|Gesztenyeszív|Puncstorta|Oroszkrémtorta|Sacher torta'
      },
      aliases: {
        'csiga': 'Kakaós csiga',
        'kakaoscsiga': 'Kakaós csiga',
        'turostaska': 'Túrós batyu',
        'fank': 'Fánk'
      }
    },
    {
      id: 'hu_20sz_iro',
      group: 'magyarorszag',
      topicTag: 'literature',
      harder: true,
      person: true,
      prompt: '20. századi magyar író vagy költő',
      hint: 'Pl. a Nyugat nemzedékei vagy a 20. század meghatározó hazai szerzői',
      person: true,
      tiers: {
        1: 'Ady Endre|József Attila|Radnóti Miklós|Kosztolányi Dezső|Móricz Zsigmond',
        2: 'Babits Mihály|Karinthy Frigyes|Krúdy Gyula|Weöres Sándor|Pilinszky János|Szabó Magda',
        3: 'Örkény István|Márai Sándor|Molnár Ferenc|Rejtő Jenő|Kertész Imre|Esterházy Péter|Ottlik Géza',
        4: 'Tóth Árpád|Juhász Gyula|Nagy László|Nemes Nagy Ágnes|Kányádi Sándor|Illyés Gyula|Wass Albert|Fekete István',
        5: 'Szerb Antal|Gárdonyi Géza|Kassák Lajos|Déry Tibor|Mészöly Miklós|Nádas Péter|Krasznahorkai László|Sütő András',
        6: 'Tamási Áron|Nyirő József|Csáth Géza|Cholnoky Viktor|Heltai Jenő|Szép Ernő|Tersánszky Józsi Jenő|Füst Milán|Vas István|Zelk Zoltán|Lázár Ervin',
        7: 'Hamvas Béla|Szentkuthy Miklós|Lengyel Péter|Hajnóczy Péter|Tandori Dezső|Petri György|Oravecz Imre|Csoóri Sándor|Juhász Ferenc|Bodor Ádám|Spiró György|Závada Pál|Borbély Szilárd|Tar Sándor|Kálnoky László|Somlyó György|Rónay György|Gelléri Andor Endre|Pap Károly|Szabó Lőrinc'
      },
      aliases: {
        'ady': 'Ady Endre',
        'jozsef attila': 'József Attila',
        'radnoti': 'Radnóti Miklós',
        'kosztolanyi': 'Kosztolányi Dezső',
        'moricz': 'Móricz Zsigmond',
        'karinthy': 'Karinthy Frigyes',
        'rejto': 'Rejtő Jenő',
        'marai': 'Márai Sándor'
      }
    },
    {
      id: 'hu_barokk_templom',
      group: 'magyarorszag',
      topicTag: 'monument',
      harder: true,
      prompt: 'Magyar bazilika, apátság vagy zsinagóga',
      hint: 'Pl. híres hazai templom, székesegyház, kolostor vagy zsinagóga',
      person: false,
      tiers: {
        1: 'Szent István-bazilika|Esztergomi bazilika|Mátyás-templom|Pannonhalmi Főapátság|Dohány utcai zsinagóga',
        2: 'Tihanyi apátság|Egri bazilika|Pécsi székesegyház|Szegedi dóm|Debreceni Nagytemplom',
        3: 'Jáki templom|Zirci apátság|Szegedi új zsinagóga|Bélapátfalvi apátság|Gázi Kászim pasa dzsámija|Váci székesegyház',
        4: 'Győri bazilika|Kalocsai főszékesegyház|Veszprémi székesegyház|Székesfehérvári bazilika|Szombathelyi székesegyház|Kaposvári székesegyház',
        5: 'Lébényi templom|Ócsai református templom|Csarodai templom|Tákosi templom|Rumbach utcai zsinagóga|Kazinczy utcai zsinagóga|Máriapócsi kegytemplom',
        6: 'Máriagyűdi kegytemplom|Mátraverebély-Szentkút|Pannonhalma|Zsámbéki romtemplom|Csempeszkopácsi templom|Veleméri templom|Karcsai templom|Baktalórántházi templom',
        7: 'Bátaapáti|Somogyvári apátság|Pétermonostora|Vértesszentkereszti apátság|Majki kamalduli remeteség|Kőröshegyi templom|Felsőörsi prépostsági templom|Szeged-alsóvárosi ferences templom|Nyírbátori református templom|Tiszacsécsei templom|Szabadkai zsinagóga|Soproni ózsinagóga|Miskolci zsinagóga|Győri zsinagóga|Bonyhádi zsinagóga|Pápai zsinagóga|Mád zsinagóga|Tokaji zsinagóga'
      },
      aliases: {
        'bazilika': 'Szent István-bazilika',
        'nagytemplom': 'Debreceni Nagytemplom',
        'fogadalmi templom': 'Szegedi dóm',
        'zsambeki templom': 'Zsámbéki romtemplom'
      }
    },
    {
      id: 'hu_magyar_zeneszerzo',
      group: 'magyarorszag',
      topicTag: 'classical_music',
      harder: true,
      person: true,
      prompt: 'Magyar zeneszerző, karmester vagy előadóművész',
      hint: 'Pl. magyar klasszikus zeneszerző, világhírű karmester vagy hangszeres művész',
      person: true,
      tiers: {
        1: 'Bartók Béla|Kodály Zoltán|Liszt Ferenc|Erkel Ferenc|Kálmán Imre',
        2: 'Lehár Ferenc|Ligeti György|Kurtág György|Fischer Iván|Kocsis Zoltán|Schiff András',
        3: 'Solti György|Eötvös Péter|Dohnányi Ernő|Weiner Leó|Cziffra György|Ránki Dezső|Fischer Ádám',
        4: 'Vásáry Tamás|Perényi Miklós|Rost Andrea|Marton Éva|Szörényi Levente|Presser Gábor|Sebestyén Márta|Muzsikás',
        5: 'Goldmark Károly|Hubay Jenő|Joachim József|Szigeti József|Starker János|Doráti Antal|Ormándy Jenő|Reiner Frigyes|Széll György',
        6: 'Ferencsik János|Lajtha László|Bárdos Lajos|Petrovics Emil|Szokolay Sándor|Farkas Ferenc|Kadosa Pál|Huszka Jenő|Ábrahám Pál|Jacobi Viktor',
        7: 'Bihari János|Lavotta János|Csermák Antal|Mosonyi Mihály|Volkmann Róbert|Mihálovich Ödön|Ábrányi Kornél|Veress Sándor|Járdányi Pál|Szervánszky Endre|Bozay Attila|Durkó Zsolt|Sáry László|Vidovszky László|Jeney Zoltán|Vajda János|Keller András|Kelemen Barnabás|Baráti Kristóf|Várdai István|Bogányi Gergely'
      },
      aliases: {
        'bartok': 'Bartók Béla',
        'kodaly': 'Kodály Zoltán',
        'liszt': 'Liszt Ferenc',
        'erkel': 'Erkel Ferenc',
        'ligeti': 'Ligeti György',
        'kurtag': 'Kurtág György',
        'solti': 'Solti György'
      }
    },
    {
      id: 'hu_bolt_lanc',
      group: 'magyarorszag',
      topicTag: 'shop',
      basic: true,
      prompt: 'Magyarországi bolt, szupermarket vagy drogéria',
      hint: 'Pl. élelmiszerbolt, diszkontlánc, drogéria vagy műszaki áruház',
      person: false,
      tiers: {
        1: 'Lidl|Aldi|Tesco|Spar|Penny|CBA',
        2: 'Auchan|Coop|Reál|Rossmann|DM|IKEA|Obi|MediaMarkt',
        3: 'Interspar|Príma|Müller|Decathlon|Praktiker|Bauhaus|JYSK|Pepco|Kik|H&M',
        4: 'Mömax|XXXLutz|Euronics|Alza|Libri|Líra|Hálózati Diszkont|EcoFamily|Hervis|Intersport|Deichmann|CCC',
        5: 'G-Roby|Kifli|Wolt Market|Roni ABC|Manna ABC|Plus Market|Sinsay|Reserved|Cropp|House|New Yorker|C&A|Zara|Pull&Bear',
        6: 'Bershka|Stradivarius|Orsay|Takko|Ernsting\'s Family|Tedi|Action|Fressnapf|Diego|RS Bútor|Kika|Ofotért|Vision Express|Bookline|Alexandra',
        7: 'Benu|Alma Gyógyszertár|Pingvin Patika|Lipóti Pékség|Albán pékség|Zebra ABC|Duna Market|Míves Bolt|Pátria Papír|Régió Játék|Galaxy Játék|Müller Drogéria|Marionnaud|Douglas|Notino|About You|Zalando|eMAG|Aqua|PCX|iStyle|iCentre|Playersroom|Foot Locker|Sizeer|Heavy Tools|Budmil|Devergo'
      },
      aliases: {
        'penny market': 'Penny',
        'dm drogerie': 'DM',
        'media markt': 'MediaMarkt',
        'ecofamily': 'EcoFamily',
        'xxxlutz': 'XXXLutz',
        'kifli hu': 'Kifli',
        'lipoti': 'Lipóti Pékség',
        'emag': 'eMAG'
      }
    },
    {
      id: 'hu_gyorsetterem_cukraszda',
      group: 'magyarorszag',
      topicTag: 'fastfood_hu',
      basic: true,
      prompt: 'Magyarországon ismert gyorsétterem, kávézó vagy pékséglánc',
      hint: 'Pl. burgeres, pizzéria, pékség vagy kávézólánc',
      person: false,
      tiers: {
        1: 'McDonald\'s|Burger King|KFC|Subway|Starbucks|Pizza Hut',
        2: 'Fornetti|Lipóti Pékség|Costa Coffee|Café Frei|Don Pepe|Bellozzo|Vapiano',
        3: 'Pek-Snack|Zing Burger|Simon\'s Burger|Bamba Marha|Pizza Me|Trófea|Döner|Gyros',
        4: 'Nordsee|TGI Fridays|Wok To Box|Padthai Wokbar|Noodle Box|California Coffee Company|Cinnabon|Dunkin\' Donuts|Pizza King|Forte Pizza',
        5: 'Il Treno|Pizzeria Da Vinci|Kaja.hu|Black Cab Burger|Tuning Burger|Paneer|Ramenka|Bors GasztroBár|Tökmag|VegaCity|Cserpes Tejivó',
        6: 'Pekárna|Feledi|Szamos|Gerbeaud|Ruszwurm|Auguszt|Daubner|Józsi Bácsi|Sarki Fűszeres|Pékpont|Princesa Pékség|Párisi Udvar|New York Kávéház|Centrál Kávéház',
        7: 'Bíró Lajos|Séf Asztala|Boci Kávézó|MyLittleMelbourne|Espresso Embassy|Madal|Kontakt|Fekete|Kaffeine|Cubes|Montázs Art Café|Kelet Kávézó|Hauer|Művész Kávéház|Zsolnay Kávéház|Hadik|Hadik Kávéház|Alabárdos|Kádár étkezde|Frici Papa|Kisharang|Ildikó Konyhája'
      },
      aliases: {
        'meki': 'McDonald\'s',
        'mcdonalds': 'McDonald\'s',
        'bk': 'Burger King',
        'freicafe': 'Café Frei',
        'cafe frei': 'Café Frei',
        'costa': 'Costa Coffee',
        'lipoti': 'Lipóti Pékség',
        'bamba': 'Bamba Marha',
        'zing': 'Zing Burger',
        'simons': 'Simon\'s Burger',
        'padthai': 'Padthai Wokbar'
      }
    },
    {
      id: 'hu_tv_musor',
      group: 'magyarorszag',
      topicTag: 'tv_hu',
      prompt: 'Magyar tévéműsor, vetélkedő vagy sorozat',
      hint: 'Pl. népszerű vetélkedő, tehetségkutató, szappanopera vagy tévésorozat',
      person: false,
      tiers: {
        1: 'X-Faktor|Sztárbox|A Mi Kis Falunk|Barátok közt|Szomszédok|Nyerő Páros|Legyen Ön is milliomos',
        2: 'ValóVilág|Sztárban Sztár|Megasztár|Csillag születik|Konyhafőnök|Séfek Séfe|Ázsia Expressz|Dancing with the Stars',
        3: 'Maradj talpon|Szerencsekerék|Heti Hetes|Mónika show|Balázs show|Drága örökösök|Keresztanyu|Gólkirályság|Mellékhatás|Aranyélet',
        4: 'Jóban Rosszban|Oltári csajok|Válótársak|Társas játék|Terápia|Egynyári kaland|Besúgó|Tündérkert|Hunyadi|Párharc',
        5: 'Showder Klub|Rádiókabaré|Esti Showder|Fábry|Activity|Széf|Áll az alku|Pókerarc|Kvízió|Vágó István|Kész átverés|Gáspárékkal',
        6: 'Linda|Angyalbőrben|Família Kft.|Pasik!|Beugró|Kalandra fal|Celeb vagyok ments ki innen|Survivor|Exatlon|Farm VIP|Házasság első látásra|A Nagy Ő',
        7: 'Tenkes kapitánya|Abigél|Egy óra múlva itt vagyok|Kántor|Keménykalap és krumpliorr|Kisváros|Patika|Privát kopó|Szeszélyes évszakok|Uborka|Friderikusz Show|Kapcsoltam|Zsákbamacska|Bumeráng|Tűzvonalban|Szabadság tér|Munkaügyek|Fapad|Válaszcsapás|Alvilág|A Tanár|Szentjánosbogár'
      },
      aliases: {
        'vv': 'ValóVilág',
        'valovilag': 'ValóVilág',
        'bk': 'Barátok közt',
        'mi kis falunk': 'A Mi Kis Falunk',
        'milliomos': 'Legyen Ön is milliomos',
        'dwts': 'Dancing with the Stars',
        'xfaktor': 'X-Faktor',
        'azsia expressz': 'Ázsia Expressz',
        'familia kft': 'Família Kft.'
      }
    },
    {
      id: 'hu_youtube_streamer',
      group: 'magyarorszag',
      topicTag: 'creator_hu',
      prompt: 'Ismert magyar youtuber, streamer vagy csatorna',
      hint: 'Pl. videós, gamer streamer, podcast vagy népszerű magyar csatorna',
      person: true,
      tiers: {
        1: 'TheVR|Pamkutya|Dancsó Péter|Nessaj|Zsozéatya|JustVidman|Szirmai Gergely',
        2: 'Fókuszcsoport|Jólvanezígy|Partizán|Telex|24.hu|Videómánia|LuckeY|Sirius|Barni|Abosi Barni',
        3: 'Csobot Adél|CsChannel|Radics Peti|Bíró Dávid|Magyarósi Csaba|Pisti|Jani|Weisz Fanni|Henry Kettner|Csecse Attila',
        4: 'WhisperTon|Forstner Csenge|Tóth Bettina|Szabó Kristóf|Polla|Beniipowa|Ruben|Krisi|ICEBLUEBIRD|James|Bandi|Sajó',
        5: 'Handras|Tech2|Speedzone|Totalcar|Karotta|Winkler Róbert|Márkó és Barna|Kocsis Gergő|Pottyondy Edina|Ádám|Bálint|Megyeri Csilla',
        6: 'Tanulom Magam|Attis|Zsákos|Cringelord|Tomi|Kodok|Unfield|GoodLike|Herby|Owen|Kőváry Anett|Pumped Gabo|Gáspár Laci|Mészáros Marci',
        7: 'Retroshock|Filmbarátok|Könyves Magazin|Büfés|Street Kitchen|Fördős Zé|Szoky konyhája|Magyar Ízek|Mókus|Borsos|Kitti|Ábel|Nándi|Szabyest|Tóth Marci|Dávid|Gergely|Csetneki|Zoli|Varga Viktor|Rácz Jenő|Sárközi Ákos|Bácsi|Szakcsi'
      },
      aliases: {
        'thevr': 'TheVR',
        'dancso': 'Dancsó Péter',
        'zsoze': 'Zsozéatya',
        'vidman': 'JustVidman',
        'szirmai': 'Szirmai Gergely',
        'pottyondy': 'Pottyondy Edina',
        'radics': 'Radics Peti',
        'magyarosi': 'Magyarósi Csaba',
        'streetkitchen': 'Street Kitchen',
        'fordos ze': 'Fördős Zé',
        'benii': 'Beniipowa'
      }
    },
    {
      id: 'hu_fesztival_rendezveny',
      group: 'magyarorszag',
      topicTag: 'festival_hu',
      prompt: 'Magyar fesztivál, vásár vagy hagyományos rendezvény',
      hint: 'Pl. nyári zenei fesztivál, gasztrofesztivál, népszokás vagy városi rendezvény',
      person: false,
      tiers: {
        1: 'Sziget|Balaton Sound|VOLT|Strand Fesztivál|EFOTT|Busójárás|Debreceni Virágkarnevál',
        2: 'Campus Fesztivál|FEZEN|Fishing on Orfű|Művészetek Völgye|SZIN|Bankito|Kolorádó|Ozora',
        3: 'VeszprémFest|Paloznaki Jazzpiknik|Budapest Pride|Borbál|Egri Bikavér Ünnep|Szegedi Szabadtéri Játékok|Miskolci Kocsonyafesztivál',
        4: 'Békéscsabai Kolbászfesztivál|Bajai Halfőző Fesztivál|Tokaji Szüreti Napok|Hollókői Húsvét|Matyóföldi Népművészeti Fesztivál|Tihanyi Levendula Fesztivál|Gyulai Várszínház',
        5: 'Savaria Történelmi Karnevál|Pécsi Zsolnay Fényfesztivál|Szentendrei Nyár|Visegrádi Palotajátékok|Kőszegi Ostromnapok|Baji Szüreti Napok|Soproni Ünnepi Hetek|Kaposvári Mézesfesztivál',
        6: 'Szent György-napi kihajtás|Hortobágyi Hídivásár|Csángó Fesztivál|Fekete Zaj|UbikEklektik|Gombaszög|Tusványos|Double Rise|Méra|Ördögkatlan',
        7: 'Bátaszéki Bornapok|Kiskőrösi Szüreti Napok|Kunsági Borfesztivál|Hajós Pincefesztivál|Villányi Rozé Fesztivál|Szekszárdi Szüreti Napok|Badacsonyi Borhetek|Balatonfüredi Anna-bál|Anna-bál|Mohácsi Sokác|Budapesti Tavaszi Fesztivál|CAFe Budapest|Design Hét|Könyvhét|Könyvfesztivál|Múzeumok Éjszakája|Kutatók Éjszakája|Állatkertek Éjszakája|Csokoládé Fesztivál|Szilvanapok|Tökfesztivál|Gesztenyefesztivál|Mézeskalács Fesztivál'
      },
      aliases: {
        'sziget fesztival': 'Sziget',
        'volt fesztival': 'VOLT',
        'strand': 'Strand Fesztivál',
        'campus': 'Campus Fesztivál',
        'szin': 'SZIN',
        'fishing': 'Fishing on Orfű',
        'kapolcs': 'Művészetek Völgye',
        'kolbaszfesztival': 'Békéscsabai Kolbászfesztivál',
        'kocsonyafesztival': 'Miskolci Kocsonyafesztivál',
        'viragkarneval': 'Debreceni Virágkarnevál',
        'bánkitó': 'Bankito',
        'bankito fesztival': 'Bankito'
      }
    },
    {
      id: 'hu_magyar_csoki_nasi',
      group: 'magyarorszag',
      topicTag: 'sweet_hu',
      basic: true,
      prompt: 'Klasszikus magyar édesség, csoki vagy nasi',
      hint: 'Pl. bolti csoki, keksz, cukorka, nápolyi vagy sós rágcsa',
      person: false,
      tiers: {
        1: 'Túró Rudi|Balaton szelet|Sport szelet|Pilóta keksz|Negro|Boci csoki|Dunakavics',
        2: 'Tibi csoki|Duna szelet|Szamba|Mogyi|Pöttyös|Kakas nyalóka|Zizis|Francia drazsé|Pöttyös Guru',
        3: 'Melba|Párizsi kocka|Bohóc szelet|Kapucíner|Epres|Százszorszép|Mignon|Vadgesztenye|Nugát|Győri Édes|Albert keksz|Háztartási keksz',
        4: 'Macskanyelv|Konyakmeggy|Krakeler|Dianás cukor|Selyemcukor|Vajkaramella|Törökméz|Medvecukor|Frutti|Zselés szaloncukor|Szaloncukor|Télifagyi',
        5: 'Vaníliás karika|Tévedés|Néró|Isler|Zizi|Crunchy|Chio|Ropi|Nógrádi ropi|Sajtos tallér|Sós pálcika|Perec|Puffasztott rizs',
        6: 'Mese sajt|Kojak nyalóka|Maci kávé|Bambusz|Stühmer|Szamos marcipán|Rózsa marcipán|Szerencsi csoki|Melódia|Vadász csoki|Pillecukor|Lúdláb',
        7: 'Dénes|Eszkimó|Gesztenye Marci|Csokis banán|Limonádé cukor|Málnás cukor|Fodros|Rózsa keksz|Korona ostya|Nápolyi|Kókuszgolyó|Kókuszrúd|Raffaello|Pez|Sport|Balaton Bumm|Piros Mogyorós|Eti|Cica csoki|Katicabogár csoki|Sztár ostya|Zebra keksz'
      },
      aliases: {
        'turo rudi': 'Túró Rudi',
        'balaton': 'Balaton szelet',
        'sport': 'Sport szelet',
        'pilota': 'Pilóta keksz',
        'boci': 'Boci csoki',
        'tibi': 'Tibi csoki',
        'gyori edes': 'Győri Édes',
        'piros mogyoros': 'Piros Mogyorós',
        'nogradi ropi': 'Nógrádi ropi',
        'francia drazse': 'Francia drazsé',
        'telifagyi': 'Télifagyi'
      }
    },
    {
      id: 'hu_nepszeru_kirandulohely',
      group: 'magyarorszag',
      topicTag: 'trip_hu',
      prompt: 'Népszerű magyar kirándulóhely vagy látnivaló',
      hint: 'Pl. kilátó, szurdok, állatkert, Arborétum, vár vagy kedvelt hétvégi célpont',
      person: false,
      tiers: {
        1: 'Normafa|Margit-sziget|Lillafüred|Tihany|Aggtelek|Hortobágy|Visegrád|Szentendre',
        2: 'Dobogókő|Rám-szakadék|Prédikálószék|Szilvásvárad|Kékes|Bánk|Gellért-hegy|Városliget|Zebra-park',
        3: 'Fővárosi Állatkert|Nyíregyházi Állatpark|Veszprémi Állatkert|Szegedi Vadaspark|Szarvasi Arborétum|Vácrátóti Arborétum|Alcsúti Arborétum|Zirci Arborétum',
        4: 'Bory-vár|Miskolctapolcai Barlangfürdő|Egerszalók|Demjén|Gödöllői Kastély|Fertődi Kastély|Keszthelyi Festetics-kastély|Pannonhalmi Főapátság|Ópusztaszer',
        5: 'Füzéri vár|Boldogkő vára|Somló|Badacsony|Tapolcai-tavasbarlang|Szigliget|Káptalantóti piac|Hegyestű|Kő-hegy|Holdvilág-árok|Cuha-völgy|Zselic',
        6: 'Nagyvillám|Zengő|Írott-kő|Abaligeti-barlang|Orfű|Mecsextrém|Szekszárdi kilátó|Paks|Bikszád|Tata Angolpark|Fényes tanösvény|Csóványos|Nagy-Hideg-hegy',
        7: 'Dera-szurdok|Gaja-szurdok|Tés|Szápár|Bél-kő|Bélapátfalva|Siroki vár|Bükkzsérc|Noszvaj|Síkfőkút|Szajki-tavak|Őrségi Népi Műemlékegyüttes|Kőszegi Óház|Hétvezér-forrás|Kálvária-domb|Ördög-árok|Tátika|Rezi vár|Sárvári Arborétum|Jeli Arborétum|Kámoni Arborétum|Pécsi TV-torony'
      },
      aliases: {
        'ram szakadek': 'Rám-szakadék',
        'szilvasvarad': 'Szilvásvárad',
        'festetics kastely': 'Keszthelyi Festetics-kastély',
        'barlangfurdo': 'Miskolctapolcai Barlangfürdő',
        'tavasbarlang': 'Tapolcai-tavasbarlang',
        'margitsziget': 'Margit-sziget',
        'varosliget': 'Városliget',
        'sosto zoo': 'Nyíregyházi Állatpark',
        'allatkert': 'Fővárosi Állatkert'
      }
    },
    {
      id: 'hu_falu_kistelepules',
      group: 'magyarorszag',
      topicTag: 'village_hu',
      prompt: 'Magyar falu vagy kistelepülés',
      hint: 'Pl. híres vagy szép magyar község, nagyközség, üdülőfalu',
      person: false,
      tiers: {
        1: 'Hollókő|Szigliget|Tihany|Hortobágy|Noszvaj|Zebegény|Kismaros|Nagymaros',
        2: 'Lillafüred|Szilvásvárad|Aggtelek|Orfű|Salföld|Kővágóörs|Palkonya|Egerszalók|Demjén',
        3: 'Telki|Budajenő|Nagykovácsi|Solymár|Üröm|Pilisborosjenő|Leányfalu|Tahitótfalu|Valkó|Isaszeg',
        4: 'Buják|Mátraszentimre|Mátraszentistván|Parád|Recsk|Bükkszék|Tardona|Jósvafő|Pácin|Tolcsva|Tállya|Mád',
        5: 'Erdőbénye|Bodrogkeresztúr|Tarcal|Hercegkút|Makkoshotyka|Regéc|Füzér|Telkibánya|Vizsoly|Göncruszka|Kaposmérő|Szenna',
        6: 'Magyarpolány|Csesznek|Bakonybél|Döbrönte|Farkasgyepű|Pákozd|Sukoró|Gánt|Vérteskozma|Majk|Környe|Szomód',
        7: 'Őrimagyarósd|Magyarszombatfa|Szalafő|Velem|Bozsok|Káld|Rád|Penc|Csővár|Kóspallag|Kemence|Bernecebaráti|Perőcsény|Tésa|Szendehely|Bánk|Felsőtárkány|Mónosbél|Nagyvisnyó|Cserépfalu|Bogács|Kács|Köröm|Sajólád|Dévaványa|Békésszentandrás|Körösladány|Szabadkígyós|Kiszombor|Makófalva|Móra|Bordány|Ruzsa|Ásotthalom|Pusztamérges'
      },
      aliases: {
        'holloko': 'Hollókő',
        'szilvasvarad': 'Szilvásvárad',
        'josvafo': 'Jósvafő',
        'matraszentimre': 'Mátraszentimre',
        'bakonybel': 'Bakonybél',
        'szalafo': 'Szalafő'
      }
    }
  );
})(typeof globalThis !== 'undefined' ? globalThis : window);
