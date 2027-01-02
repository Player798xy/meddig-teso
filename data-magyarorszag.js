(function (root) {
  root.MEDDIG_CATEGORIES = root.MEDDIG_CATEGORIES || [];
  root.MEDDIG_CATEGORIES.push(
    {
      "id": "hu_varos",
      "group": "magyarorszag",
      "topicTag": "city",
      "style": "concrete",
      "prompt": "Magyar város",
      "hint": "Pl. egy megyeszékhely vagy kisváros",
      "person": false,
      "wikiHints": [
        "magyarorszag varosai",
        "megye telepulesei",
        "varmegye telepulesei",
        "magyarorszag telepulesei",
        "megyei jogu varos",
        "jarasi szekhely",
        "jaras szekhelye",
        "megyeszekhely",
        "varos magyarorszagon",
        "magyar varos"
      ],
      "tiers": {
        "1": "Budapest|Debrecen|Szeged|Pécs|Győr|Miskolc",
        "2": "Nyíregyháza|Kecskemét|Székesfehérvár|Szombathely|Eger|Sopron|Szolnok",
        "3": "Veszprém|Kaposvár|Tatabánya|Békéscsaba|Zalaegerszeg|Siófok|Esztergom|Hódmezővásárhely|Dunaújváros|Érd",
        "4": "Baja|Salgótarján|Szekszárd|Nagykanizsa|Mosonmagyaróvár|Vác|Gödöllő|Szentendre|Gyula|Pápa|Kazincbarcika|Ózd|Cegléd|Keszthely",
        "5": "Kőszeg|Tokaj|Visegrád|Tapolca|Balatonfüred|Hajdúszoboszló|Sárospatak|Makó|Kalocsa|Mohács|Kiskunfélegyháza|Orosháza|Jászberény|Ajka|Budaörs",
        "6": "Zalakaros|Tiszafüred|Sárvár|Hévíz|Tata|Komárom|Bicske|Dabas|Monor|Szigetszentmiklós|Dunakeszi|Szarvas|Mezőkövesd|Szerencs|Hatvan|Paks|Kiskőrös|Kiskunhalas|Barcs|Marcali",
        "7": "Őriszentpéter|Pálháza|Gönc|Abaújszántó|Szendrő|Rudabánya|Villány|Siklós|Bátaszék|Kisbér|Zirc|Herend|Badacsonytomaj|Celldömölk|Körmend|Lenti|Letenye|Csenger|Mátészalka|Vásárosnamény|Fehérgyarmat|Tiszavasvári|Mezőtúr|Túrkeve|Karcag|Kisújszállás|Gyomaendrőd|Békés|Battonya|Kistelek|Mórahalom|Sásd|Mágocs|Pécsvárad|Tamási|Simontornya|Velence|Martonvásár|Zalaszentgrót|Hajdúnánás|Balmazújváros|Nádudvar|Kunszentmiklós|Tiszakécske|Ráckeve|Pomáz|Veresegyház|Aszód|Pásztó|Bátonyterenye|Rétság|Bélapátfalva|Pétervására|Putnok|Cigánd|Balatonboglár|Balatonlelle|Fonyód|Kerepes|Vecsés|Gyömrő|Maglód|Szigethalom|Tököl|Piliscsaba|Budakalász|Sajószentpéter|Tiszaújváros|Hajdúböszörmény|Bonyhád|Tolna|Kapuvár|Csorna|Oroszlány|Dorog"
      },
      "aliases": {
        "bp": "Budapest",
        "pest": "Budapest",
        "buda": "Budapest",
        "fehervar": "Székesfehérvár",
        "szekesfehervar": "Székesfehérvár",
        "vasarhely": "Hódmezővásárhely",
        "kanizsa": "Nagykanizsa",
        "movar": "Mosonmagyaróvár",
        "szoboszló": "Hajdúszoboszló",
        "fured": "Balatonfüred",
        "badacsony": "Badacsonytomaj",
        "tarjan": "Salgótarján",
        "szigetszentmiklos": "Szigetszentmiklós",
        "barcika": "Kazincbarcika",
        "kecso": "Kecskemét"
      }
    },
    {
      "id": "hu_folyo_to",
      "group": "magyarorszag",
      "topicTag": "water",
      "style": "concrete",
      "prompt": "Magyar folyó vagy tó",
      "hint": "Pl. egy nagy folyó, patak vagy állóvíz",
      "person": false,
      "wikiHints": [
        "magyarorszag folyo",
        "magyarorszag tavai",
        "folyoviz",
        "folyo magyarorszagon",
        "to magyarorszagon",
        "patak",
        "holtag",
        "viztarozo",
        "vizfolyas",
        "mellekfolyo",
        "csatorna magyarorszagon",
        "alloviz",
        "a duna mellekfolyoja",
        "a tisza mellekfolyoja",
        "tavai",
        "folyoi",
        "patakjai",
        "viztarozoi",
        "mesterseges to",
        "banyato",
        "halasto",
        "csatorna",
        "tengerszem"
      ],
      "tiers": {
        "1": "Duna|Tisza|Balaton",
        "2": "Velencei-tó|Fertő tó|Dráva|Rába|Bodrog|Körös|Feneketlen-tó|Városligeti-tó",
        "3": "Tiszafüredi-holtág|Tisza-tó|Zagyva|Sajó|Hernád|Maros|Ipoly|Zala|Sió|Hévízi-tó|Öreg-tó|Lupa-tó|Naplás-tó",
        "4": "Kettős-Körös|Hármas-Körös|Sebes-Körös|Berettyó|Szamos|Kraszna|Túr|Lajta|Rábca|Kapos|Sárvíz|Bokodi-tó|Hámori-tó|Sástó|Omszki-tó|Délegyházi-tavak|Belső-tó|Külső-tó",
        "5": "Deseda|Szelidi-tó|Orfűi-tó|Vadása-tó|Bánki-tó|Palatinus-tó|Ráckevei-Duna|Mosoni-Duna|Szentendrei-Duna|Kiskörei-víztározó|Fekete-Körös|Fehér-Körös|Tarpa-tó|Bódva|Takta|Rukkel-tó|Malom-tó|Cseke-tó|Abaligeti-tó|Gébárti-tó|Mályi-tó|Gyékényesi-tó|Kavicsos-tó|Királyréti-tó|Kis-Balaton",
        "6": "Galga|Tápió|Rákos-patak|Bükkös-patak|Eger-patak|Tarna|Laskó|Zagyva-holtág|Hortobágy-Berettyó|Kállai-főfolyás|Keleti-főcsatorna|Nyugati-főcsatorna|Pinka|Gyöngyös-patak|Répce|Marcal|Kerka|Principális-csatorna|Mura|Koppány|Fehérvárcsurgói-víztározó|Lázbérci-víztározó|Rakaca-víztározó|Zámolyi-víztározó|Pátkai-víztározó|Tiszalöki-víztározó|Búvár-tó|Séd|Ikva|Lendva|Dera-patak|Lepence-patak|Duna–Tisza-csatorna",
        "7": "Bükkösdi-víz|Pécsi-víz|Fekete-víz|Karasica|Völgységi-patak|Gaja-patak|Cuha-patak|Gerence|Torna-patak|Tapolca-patak|Morgó-patak|Kemence-patak|Börzsöny-patak|Hangony|Szinva|Garadna|Bán-patak|Kék-Kálló|Cserő-tó|Fehér-tó|Kolon-tó|Kunfehértó|Csónakázó-tó|Megyer-hegyi tengerszem|Arlói-tó|Háromfa-tó|Sóstói-tó|Szálkai-tó|Pécsi-tó|Kardoskúti Fehér-tó|Szegedi Fehér-tó|Kakas-tó|Bárányfoki-tó|Háros-öböl|Kopaszi-gát|Ráckeresztúri-tó|Vértesi-tó|Tómalom|Kéthalmi-tó|Tiszavirág-holtág|Borostyán-tó|Pölöskei-tó|Lankóci-tó|Hód-tó|Atkai-holtág|Mártélyi-holtág|Fadd-Dombori holtág|Szelestei-tó|Döröskei-tó|Gersekaráti-tó|Rábatótfalui-tó|Apátistvánfalvi-tó|Hársas-tó|Pisztrángos-tó|Ötvenhatos-tó|Maconkai-víztározó|Markazi-víztározó|Siroki-tó|Tiszadobi-holtág|Szajki-tavak"
      },
      "aliases": {
        "balcsi": "Balaton",
        "velence": "Velencei-tó",
        "ferto": "Fertő tó",
        "tiszato": "Tisza-tó",
        "oreg-to": "Öreg-tó",
        "tata oreg-to": "Öreg-tó",
        "heviz": "Hévízi-tó",
        "tengerszem": "Megyer-hegyi tengerszem",
        "kisbalaton": "Kis-Balaton",
        "korosok": "Körös",
        "sajo": "Sajó",
        "feneketlen to": "Feneketlen-tó",
        "feneketlen": "Feneketlen-tó",
        "varosligeti to": "Városligeti-tó",
        "naplas to": "Naplás-tó",
        "lupa to": "Lupa-tó",
        "bokodi to": "Bokodi-tó",
        "hamori to": "Hámori-tó",
        "sasto": "Sástó",
        "omszki to": "Omszki-tó",
        "omski to": "Omszki-tó",
        "delegyhazi to": "Délegyházi-tavak",
        "delegyhazi tavak": "Délegyházi-tavak",
        "rukkel to": "Rukkel-tó",
        "belso to": "Belső-tó",
        "kulso to": "Külső-tó",
        "deseda to": "Deseda",
        "szelidi to": "Szelidi-tó",
        "orfui to": "Orfűi-tó",
        "vadasa to": "Vadása-tó",
        "banki to": "Bánki-tó",
        "palatinus to": "Palatinus-tó",
        "cseke to": "Cseke-tó",
        "malom to": "Malom-tó",
        "malyi to": "Mályi-tó",
        "gebarti to": "Gébárti-tó",
        "gyekenyesi to": "Gyékényesi-tó",
        "maconkai to": "Maconkai-víztározó",
        "markazi to": "Markazi-víztározó",
        "kis duna": "Ráckevei-Duna"
      }
    },
    {
      "id": "hu_balaton",
      "group": "magyarorszag",
      "topicTag": "balaton",
      "style": "concrete",
      "prompt": "Balaton-parti település",
      "hint": "Pl. északi vagy déli parti város, község vagy üdülőhely",
      "person": false,
      "wikiHints": [
        "balaton",
        "balatoni",
        "balatonfelvidek",
        "veszprem megye telepulesei",
        "somogy megye telepulesei",
        "zala megye telepulesei",
        "veszprem varmegye telepulesei",
        "somogy varmegye telepulesei",
        "zala varmegye telepulesei"
      ],
      "tiers": {
        "1": "Siófok|Balatonfüred|Tihany|Keszthely",
        "2": "Zamárdi|Balatonlelle|Balatonboglár|Fonyód|Balatonalmádi|Badacsony|Badacsonytomaj",
        "3": "Balatonföldvár|Balatonfenyves|Balatonkenese|Csopak|Révfülöp|Szigliget|Balatonvilágos|Alsóörs",
        "4": "Balatonszárszó|Balatonszemes|Balatonberény|Balatonmáriafürdő|Balatonkeresztúr|Gyenesdiás|Vonyarcvashegy|Balatongyörök|Balatonederics|Zánka|Balatonakali|Örvényes|Balatonudvari|Aszófő",
        "5": "Balatonakarattya|Balatonfűzfő|Felsőörs|Lovas|Paloznak|Balatonrendes|Ábrahámhegy|Badacsonytördemic|Badacsonyörs|Balatonőszöd|Szántód|Balatonszéplak|Sóstó",
        "6": "Balatonszepezd|Pálköve|Kővágóörs|Balatonfüred-Arács|Tihany-Sajkod|Fövenyes|Kiliántelep|Balatonlelle-felső|Szántódpuszta|Vörs|Balatonszentgyörgy|Fenékpuszta",
        "7": "Siófok-Kiliti|Siófok-Töreki|Balatonbozsok|Felsőnyék|Lesenceistvánd|Nemesvita|Hegymagas|Raposka|Káptalantóti|Köveskál|Mindszentkálla|Salföld|Kékkút|Balatoncsicsó|Szentantalfa|Tagyon|Dörgicse|Vászoly|Pécsely|Balatonszőlős|Barnag"
      },
      "aliases": {
        "fured": "Balatonfüred",
        "almadi": "Balatonalmádi",
        "lelle": "Balatonlelle",
        "boglar": "Balatonboglár",
        "foldvar": "Balatonföldvár",
        "fenyves": "Balatonfenyves",
        "kenese": "Balatonkenese",
        "vilagos": "Balatonvilágos",
        "szarszo": "Balatonszárszó",
        "szemes": "Balatonszemes",
        "bereny": "Balatonberény",
        "mariafurdo": "Balatonmáriafürdő",
        "keresztur": "Balatonkeresztúr",
        "gyenes": "Gyenesdiás",
        "vonyarc": "Vonyarcvashegy",
        "gyorok": "Balatongyörök",
        "ederics": "Balatonederics",
        "akali": "Balatonakali",
        "akarattya": "Balatonakarattya",
        "fuzfo": "Balatonfűzfő",
        "szepezd": "Balatonszepezd",
        "oszod": "Balatonőszöd"
      }
    },
    {
      "id": "hu_etel_paprika_nelkul",
      "group": "magyarorszag",
      "topicTag": "food",
      "style": "creative",
      "prompt": "Magyar étel, amiben nincs paprika",
      "hint": "Pl. klasszikus hazai fogás vagy sütemény, amibe nem kerül pirospaprika",
      "person": false,
      "harder": true,
      "wikiHints": [
        "magyar konyha",
        "etel",
        "sutemeny",
        "desszert",
        "leves",
        "foetel"
      ],
      "tiers": {
        "1": "Lángos|Palacsinta|Húsleves|Rántott hús|Túrós csusza",
        "2": "Kürtőskalács|Dobostorta|Somlói galuska|Mákos guba|Bejgli|Pogácsa",
        "3": "Krémes|Rétes|Tökfőzelék|Vadas|Kovászos uborka|Túrógombóc|Madártej",
        "4": "Zserbó|Eszterházy torta|Aranygaluska|Gundel palacsinta|Sztrapacska|Tojásos nokedli|Grízes tészta",
        "5": "Káposztás tészta|Dödölle|Tócsni|Kocsonya|Sárgatúró|Flódni|Rákóczi túrós|Rigó Jancsi",
        "6": "Pozsonyi kifli|Barátfüle|Derelye|Vargabéles|Máglyarakás|Puliszka|Csöröge fánk|Képviselőfánk|Piskótatekercs",
        "7": "Borsófőzelék|Sóskamártás|Spenótfőzelék|Krumplifőzelék|Tárkonyos raguleves|Hideg meggyleves|Almaleves|Köménymagos leves|Tojásleves|Fokhagymakrémleves|Kukoricamálé|Prósza|Görhe|Sterc|Hókifli|Kossuth kifli|Lúdláb torta|Stefánia vagdalt|Óvári szelet|Gánica"
      },
      "aliases": {
        "koviubi": "Kovászos uborka",
        "somloi": "Somlói galuska",
        "dobos": "Dobostorta",
        "meggyleves": "Hideg meggyleves"
      }
    },
    {
      "id": "hu_hazai_marka",
      "group": "magyarorszag",
      "topicTag": "brand",
      "style": "concrete",
      "prompt": "Magyar márka",
      "hint": "Pl. hazai élelmiszer-, ipari, szoftver- vagy designmárka",
      "person": false,
      "harder": true,
      "wikiHints": [
        "magyar vallalat",
        "magyar marka",
        "gyarto",
        "magyarorszag gazdasaga",
        "elelmiszeripar"
      ],
      "tiers": {
        "1": "Pick|Zwack|Herendi|Zsolnay|Túró Rudi",
        "2": "Richter Gedeon|OTP|MOL|Tisza Cipő|Prezi|Graphisoft|Győri Keksz",
        "3": "Szamos|Stühmer|Szerencsi|Balaton szelet|Sport szelet|Piros Arany|Erős Pista|Univer",
        "4": "Boci|Mizo|Pöttyös|Herz|Gyulai|Csabai|Nógrádi Ropi|Chio|Kubu|Sió",
        "5": "Nanushka|LogMeIn|NNG|Ustream|Tungsram|Ganz|Orion|Videoton|Csepel|Rába",
        "6": "Dorko|Retro Jeans|Saxoo|Helia-D|Caola|Baba|Fabulon|Bárány|Globus|Hajdú|Lehel|Szatmári",
        "7": "Bonyhádi Zománc|Ajka Kristály|Hollóházi Porcelán|Alföldi Porcelán|Kunsági Éden|Duna-Dráva Cement|BorsodChem|Nitrogénművek|Graboplast|Pickwick|Kométa|Pápai Hús|Nádudvari|Kőröstej|Cerbona|Márka|Detki|Pilóta keksz|Negro|Francia drazsé"
      },
      "aliases": {
        "pottyos": "Pöttyös",
        "tisza": "Tisza Cipő",
        "richter": "Richter Gedeon",
        "pilota": "Pilóta keksz"
      }
    },
    {
      "id": "hu_gyorsetterem_cukraszda",
      "group": "magyarorszag",
      "topicTag": "fastfood_hu",
      "style": "concrete",
      "prompt": "Gyorsétterem vagy kávézólánc Magyarországon",
      "hint": "Pl. burgeres, pizzéria, pékség vagy kávézólánc",
      "person": false,
      "basic": true,
      "wikiHints": [
        "gyorsetterem",
        "etteremlanc",
        "kavezolanc",
        "pekseg",
        "cukraszda",
        "etel",
        "kavezo"
      ],
      "tiers": {
        "1": "McDonald's|Burger King|KFC|Subway|Starbucks|Pizza Hut",
        "2": "Fornetti|Lipóti Pékség|Costa Coffee|Café Frei|Don Pepe|Bellozzo|Vapiano",
        "3": "Pek-Snack|Zing Burger|Simon's Burger|Bamba Marha|Pizza Me|Trófea|Döner|Gyros",
        "4": "Nordsee|TGI Fridays|Wok To Box|Padthai Wokbar|Noodle Box|California Coffee Company|Cinnabon|Dunkin' Donuts|Pizza King|Forte Pizza",
        "5": "Il Treno|Pizzeria Da Vinci|Kaja.hu|Black Cab Burger|Tuning Burger|Paneer|Ramenka|Bors GasztroBár|Tökmag|VegaCity|Cserpes Tejivó",
        "6": "Pekárna|Feledi|Szamos|Gerbeaud|Ruszwurm|Auguszt|Daubner|Józsi Bácsi|Sarki Fűszeres|Pékpont|Princesa Pékség|Párisi Udvar|New York Kávéház|Centrál Kávéház",
        "7": "Bíró Lajos|Séf Asztala|Boci Kávézó|MyLittleMelbourne|Espresso Embassy|Madal|Kontakt|Fekete|Kaffeine|Cubes|Montázs Art Café|Kelet Kávézó|Hauer|Művész Kávéház|Zsolnay Kávéház|Hadik|Hadik Kávéház|Alabárdos|Kádár étkezde|Frici Papa|Kisharang|Ildikó Konyhája"
      },
      "aliases": {
        "meki": "McDonald's",
        "mcdonalds": "McDonald's",
        "bk": "Burger King",
        "freicafe": "Café Frei",
        "cafe frei": "Café Frei",
        "costa": "Costa Coffee",
        "lipoti": "Lipóti Pékség",
        "bamba": "Bamba Marha",
        "zing": "Zing Burger",
        "simons": "Simon's Burger",
        "padthai": "Padthai Wokbar"
      }
    },
    {
      "id": "hu_nepszeru_kirandulohely",
      "group": "magyarorszag",
      "topicTag": "trip_hu",
      "style": "concrete",
      "prompt": "Népszerű magyar kirándulóhely",
      "hint": "Pl. kilátó, szurdok, állatkert, Arborétum, vár vagy kedvelt hétvégi célpont",
      "person": false,
      "wikiHints": [
        "kirandulohely",
        "latnivalo",
        "turizmus",
        "kilato",
        "to",
        "szurdok",
        "var",
        "park",
        "termeszetvedelmi",
        "magyarorszag turizmusa"
      ],
      "tiers": {
        "1": "Normafa|Margit-sziget|Lillafüred|Tihany|Aggtelek|Hortobágy|Visegrád|Szentendre",
        "2": "Dobogókő|Rám-szakadék|Prédikálószék|Szilvásvárad|Kékes|Bánk|Gellért-hegy|Városliget|Zebra-park",
        "3": "Fővárosi Állatkert|Nyíregyházi Állatpark|Veszprémi Állatkert|Szegedi Vadaspark|Szarvasi Arborétum|Vácrátóti Arborétum|Alcsúti Arborétum|Zirci Arborétum",
        "4": "Bory-vár|Miskolctapolcai Barlangfürdő|Egerszalók|Demjén|Gödöllői Kastély|Fertődi Kastély|Keszthelyi Festetics-kastély|Pannonhalmi Főapátság|Ópusztaszer",
        "5": "Füzéri vár|Boldogkő vára|Somló|Badacsony|Tapolcai-tavasbarlang|Szigliget|Káptalantóti piac|Hegyestű|Kő-hegy|Holdvilág-árok|Cuha-völgy|Zselic",
        "6": "Nagyvillám|Zengő|Írott-kő|Abaligeti-barlang|Orfű|Mecsextrém|Szekszárdi kilátó|Paks|Bikszád|Tata Angolpark|Fényes tanösvény|Csóványos|Nagy-Hideg-hegy",
        "7": "Dera-szurdok|Gaja-szurdok|Tés|Szápár|Bél-kő|Bélapátfalva|Siroki vár|Bükkzsérc|Noszvaj|Síkfőkút|Szajki-tavak|Őrségi Népi Műemlékegyüttes|Kőszegi Óház|Hétvezér-forrás|Kálvária-domb|Ördög-árok|Tátika|Rezi vár|Sárvári Arborétum|Jeli Arborétum|Kámoni Arborétum|Pécsi TV-torony"
      },
      "aliases": {
        "ram szakadek": "Rám-szakadék",
        "szilvasvarad": "Szilvásvárad",
        "festetics kastely": "Keszthelyi Festetics-kastély",
        "barlangfurdo": "Miskolctapolcai Barlangfürdő",
        "tavasbarlang": "Tapolcai-tavasbarlang",
        "margitsziget": "Margit-sziget",
        "varosliget": "Városliget",
        "sosto zoo": "Nyíregyházi Állatpark",
        "allatkert": "Fővárosi Állatkert"
      }
    },
    {
      "id": "hu_szinesz",
      "group": "magyarorszag",
      "topicTag": "actor",
      "style": "concrete",
      "prompt": "Magyar színész vagy színésznő",
      "hint": "Pl. legendás magyar film- vagy színházi színész, színésznő",
      "person": true,
      "harder": true,
      "wikiHints": [
        "magyar szinesz",
        "szineszno",
        "szinmuvesz",
        "jaszai mari-dijas",
        "jaszai mari dijas",
        "kossuth-dijas",
        "szinkronszinesz",
        "filmszinesz"
      ],
      "tiers": {
        "1": "Latinovits Zoltán|Sinkovits Imre|Törőcsik Mari|Kern András|Rudolf Péter|Csányi Sándor|Nagy Ervin|Gálvölgyi János",
        "2": "Mucsi Zoltán|Scherer Péter|Udvaros Dorottya|Pogány Judit|Molnár Piroska|Bodrogi Gyula|Garas Dezső|Karády Katalin|Kabos Gyula|Jávor Pál|Ruttkai Éva",
        "3": "Blaha Lujza|Jászai Mari|Bessenyei Ferenc|Páger Antal|Darvas Iván|Kulka János|Alföldi Róbert|Thuróczy Szabolcs|Ónodi Eszter|Hernádi Judit|Básti Juli|Eszenyi Enikő|Stohl András|Koltai Róbert",
        "4": "Szervét Tibor|Reviczky Gábor|Haumann Péter|Cserhalmi György|Kállai Ferenc|Tolnay Klári|Gobbi Hilda|Psota Irén|Dayka Margit|Honthy Hanna|Márkus László|Sztankay István|Tenki Réka|Kovács Patrícia|Lengyel Tamás",
        "5": "Agárdy Gábor|Huszti Péter|Tordy Géza|Szirtes Ági|Für Anikó|Balsai Móni|Borbély Alexandra|Trokán Nóra|Rujder Vivien|Ember Márk|Vecsei H. Miklós|Bálint András|Lukács Sándor|Szacsvay László|Eperjes Károly",
        "6": "Gálffi László|Bezerédi Zoltán|Mácsai Pál|Máté Gábor|Kaszás Attila|Bubik István|Szabó Gyula|Major Tamás|Básti Lajos|Gábor Miklós|Váradi Hédi|Kiss Manyi|Mezey Mária|Krencsey Marianne|Somlay Artúr|Tábori Nóra",
        "7": "Fedák Sári|Csortos Gyula|Rátkai Márton|Gózon Gyula|Bulla Elma|Sulyok Mária|Tímár József|Ungváry László|Rajz János|Bilicsi Tivadar|Alfonzó|Kibédi Ervin|Kazal László|Feleki Kamill|Avar István|Kálmán György|Mensáros László|Venczel Vera|Kováts Adél|Szabó Kimmel Tamás"
      },
      "aliases": {
        "kapa": "Mucsi Zoltán",
        "pepe": "Scherer Péter",
        "szinészkirály": "Latinovits Zoltán",
        "szineszkiraly": "Latinovits Zoltán",
        "torocsik": "Törőcsik Mari",
        "latinovits": "Latinovits Zoltán",
        "sinkovits": "Sinkovits Imre",
        "galvolgyi": "Gálvölgyi János",
        "ruttkai": "Ruttkai Éva",
        "karady": "Karády Katalin",
        "alfoldi": "Alföldi Róbert",
        "thuroczy": "Thuróczy Szabolcs",
        "csanyi": "Csányi Sándor",
        "bessenyei": "Bessenyei Ferenc",
        "udvaros": "Udvaros Dorottya",
        "pogany": "Pogány Judit",
        "markos": "Márkus László",
        "alfonzo": "Alfonzó",
        "kimmel": "Szabó Kimmel Tamás"
      }
    },
    {
      "id": "kr_hu_hid_orszagos",
      "group": "magyarorszag",
      "topicTag": "hu_bridge",
      "style": "concrete",
      "prompt": "Magyar híd",
      "hint": "Pl. Lánchíd, Erzsébet híd, Megyeri híd, Mária Valéria híd vagy vidéki híd",
      "person": false,
      "wikiHints": [
        "hid",
        "duna",
        "tisza",
        "kozlekedes",
        "magyarorszag"
      ],
      "enWikiHints": [],
      "tiers": {
        "1": "Széchenyi lánchíd|Erzsébet híd|Szabadság híd|Margit híd|Petőfi híd|Árpád híd|Rákóczi híd|Megyeri híd",
        "2": "Mária Valéria híd|Deák Ferenc híd|Kőröshegyi völgyhíd|Kilenclyukú híd|Monostori híd|Tiszavirág híd|Szent István híd|Tomori Pál híd",
        "3": "Erzsébet híd Komárom|Dunaföldvári Beszédes József híd|Pentele híd|Szent László híd|Türr István híd|M0 északi híd|M0 déli híd|Déli összekötő vasúti híd|Újpesti vasúti híd",
        "4": "Kossuth híd Győr|Petőfi híd Győr|Jedlik Ányos híd|Rába híd|Kunszentmártoni híd|Szolnoki Tisza-híd|Tiszafüredi híd|Tokaji Erzsébet királyné híd|Belvárosi híd Szeged|Bertalan híd Szeged|Móra Ferenc híd",
        "5": "Algyői Tisza-híd|Mindszenti híd|Csongrádi híd|Tiszakécskei híd|Kiskörei híd|Tiszacsegei híd|Polgári híd|Tiszalöki híd|Balsai híd|Záhonyi híd|Vásárosnaményi híd|Csapi híd|Tuzséri híd",
        "6": "Bócsai híd|Miskolci híd|Sajó-híd|Hernád-híd|Bodrog-híd|Zagyva-híd|Ipoly-híd|Balassagyarmati híd|Dráva-híd|Barcsi híd|Szentlőrinci híd|Mura-híd|Letenyei híd|Zala-híd|Kapos-híd",
        "7": "Budaörsi völgyhíd|Veszprémi Szent István völgyhíd|Biatorbágyi viadukt|Nagymarosi híd|Szentendrei híd|Váci híd|Gödöllői híd|Hatvani híd|Eger-patak híd|Kőszegi híd|Szombathelyi híd|Soproni híd|Pécsi híd|Kaposvári híd|Szekszárdi híd|Bajai híd|Mohácsi híd|Kalocsai híd|Paksi híd|Dunaujvárosi híd|Ráckevei híd|Kvassay híd|Gubacsi híd|Csepeli híd|Soroksári híd|Szigetszentmiklósi híd|Baja-Bátaszék híd|Tiszabecsi híd|Beregdaróci híd|Miskolci vasúti híd|Győri vasúti híd|Komáromi vasúti híd|Szolnoki vasúti híd|Szegedi vasúti híd|Tokaji vasúti híd|Kiskunfélegyházi híd|Kecskeméti híd|Debreceni híd|Nyíregyházi híd|Békéscsabai híd|Gyulai híd"
      },
      "aliases": {
        "lanchid": "Széchenyi lánchíd",
        "erzsebet hid": "Erzsébet híd",
        "szabadsag hid": "Szabadság híd",
        "margit hid": "Margit híd",
        "petofi hid": "Petőfi híd",
        "arpad hid": "Árpád híd",
        "rakoczi hid": "Rákóczi híd",
        "megyeri hid": "Megyeri híd",
        "lagymanyosi hid": "Rákóczi híd",
        "koroshegyi": "Kőröshegyi völgyhíd",
        "kilenclyuku": "Kilenclyukú híd",
        "maria valeria": "Mária Valéria híd",
        "tiszavirag": "Tiszavirág híd"
      }
    },
    {
      "id": "kr2_hu_park_liget",
      "group": "magyarorszag",
      "topicTag": "park",
      "style": "concrete",
      "prompt": "Budapesti park vagy zöldterület",
      "hint": "Városliget, Margitsziget és kevésbé ismert budapesti parkok.",
      "person": false,
      "wikiHints": [
        "budapesti park",
        "városliget",
        "normafa",
        "népliget"
      ],
      "enWikiHints": [
        "park in budapest"
      ],
      "tiers": {
        "1": "Városliget|Margitsziget|Népliget|Normafa|Gellért-hegy|Kopaszi-gát|Városmajor|Millenáris|Károlyi-kert|Erzsébet tér",
        "2": "Orczy-park|Vérmező|Tabán|Hűvösvölgy|Kamaraerdei park|Hajógyári-sziget|Római-part|Paskál|József nádor tér|Szabadság tér",
        "3": "Horváth-kert|Feneketlen-tó parkja|Móricz Zsigmond körtér park|Bikás park|Kispesti Templom tér|Pesterzsébeti Duna-part|Csepeli Kis-Duna part|Csillebérc|János-hegy|Svábhegy",
        "4": "Hármashatár-hegy|Sas-hegy|Rupp-hegy|Farkas-rét|Makkosmária|Zugliget|Vérhalom|Rózsadomb|Pál-völgy|Naplás-tó környéke",
        "5": "Merzse-mocsár|Soroksári Botanikus Kert|Füvészkert|Budai Arborétum|Gellért-hegyi Jubileumi Park|Filozófusok kertje|Szent István park|Jászai Mari tér park|Kossuth tér park|Olimpia park",
        "6": "Nehru-part|Haller park|Golgota tér|Teleki tér|Mátyás tér|Kálvária tér|Téglagyári park|Szilas-patak menti park|Újpesti Duna-part|Káposztásmegyeri erdő",
        "7": "Óbudai-sziget|Népsziget|Palotai-sziget|Molnár-sziget|Tétényi-fennsík|Nagytétényi Duna-part|Békásmegyeri park|Rákos-patak park|Rákoskeresztúri erdő|Ferihegyi park"
      },
      "aliases": {
        "varosliget": "Városliget",
        "nepliget": "Népliget",
        "kopaszi gat": "Kopaszi-gát",
        "fuveszkert": "Füvészkert"
      }
    },
    {
      "id": "kr2_hu_magyar_unnep",
      "group": "magyarorszag",
      "topicTag": "_nnep",
      "style": "concrete",
      "prompt": "Magyar ünnep vagy jeles nap",
      "hint": "Állami, egyházi és néphagyományhoz kötődő napok.",
      "person": false,
      "wikiHints": [
        "magyar ünnep",
        "emléknap",
        "jeles nap",
        "néphagyomány"
      ],
      "enWikiHints": [
        "public holiday in hungary"
      ],
      "tiers": {
        "1": "Március 15.|Augusztus 20.|Október 23.|Karácsony|Húsvét|Pünkösd|Újév|Mindenszentek|Halottak napja|Mikulás",
        "2": "Május 1.|Anyák napja|Gyermeknap|Nőnap|Valentin-nap|Farsang|Advent|Szilveszter|Vízkereszt|Gyümölcsoltó Boldogasszony",
        "3": "Magyar kultúra napja|Magyar költészet napja|Magyar tudomány ünnepe|Magyar sport napja|A magyar nyelv napja|A nemzeti összetartozás napja|Az aradi vértanúk emléknapja|A kommunizmus áldozatainak emléknapja|A holokauszt áldozatainak emléknapja|Büszkeség és szabadság napja",
        "4": "Szent István napja|Szent László napja|Szent Márton napja|Márton-nap|Luca-nap|Gergely-járás|Balázs-járás|Gyertyaszentelő Boldogasszony|Hamvazószerda|Nagyböjt",
        "5": "Virágvasárnap|Nagycsütörtök|Nagypéntek|Nagyszombat|Áldozócsütörtök|Úrnapja|Nagyboldogasszony|Kisboldogasszony|Szent Mihály napja|Katalin-nap",
        "6": "András-nap|Pál-forduló|József-nap|Sándor, József, Benedek|Medárd-nap|Péter-Pál|Lőrinc-nap|Bertalan-nap|Orsolya-nap|Erzsébet-nap",
        "7": "Magyar szabadság napja|A honvédelem napja|A magyar film napja|A magyar népmese napja|A magyar dal napja|A magyar festészet napja|A magyar zene napja|A magyar dráma napja|A magyar parasztság napja|Föld napja"
      },
      "aliases": {
        "marcius 15": "Március 15.",
        "augusztus 20": "Augusztus 20.",
        "oktober 23": "Október 23.",
        "trianon napja": "A nemzeti összetartozás napja"
      }
    },
    {
      "id": "kr2_hu_hiphop_pop",
      "group": "magyarorszag",
      "topicTag": "pop_hiphop",
      "style": "concrete",
      "prompt": "Magyar pop- vagy hip-hop előadó",
      "hint": "A hazai könnyűzene, rap és elektronikus színtér előadói.",
      "person": false,
      "wikiHints": [
        "magyar pop",
        "magyar rapper",
        "azahriah",
        "majka"
      ],
      "enWikiHints": [
        "hungarian pop singer",
        "hungarian rapper"
      ],
      "tiers": {
        "1": "Azahriah|Majka|Pogány Induló|Halott Pénz|Wellhello|Carson Coma|Follow The Flow|Margaret Island|Bagossy Brothers Company|Rúzsa Magdi",
        "2": "Tóth Gabi|Tóth Vera|ByeAlex|Caramel|Király Viktor|Kállay-Saunders András|Dzsúdló|Beton.Hofi|Krúbi|Desh",
        "3": "Punnany Massif|Irie Maffia|Animal Cannibals|Ganxsta Zolee|Dopeman|Sub Bass Monster|Akkezdet Phiai|Hősök|Siska Finuccsi|Essemm",
        "4": "T. Danny|KKevin|Bruno x Spacc|ValMar|Manuel|Mehringer|G.w.M|Bogi|Péterfy Bori|Zanzibar",
        "5": "NOx|Groovehouse|Kozmix|UFO|Kerozin|Ámokfutók|FLM|Fresh|Baby Sisters|Soho Party",
        "6": "Yonderboi|Anima Sound System|Neo|Compact Disco|Belga|Brains|Carbonfools|Kelemen Kabátban|Marge|Sena",
        "7": "Bónus|Palotai|Chriss Ronson|Andro|Jay Lumen|Budai|Newik|Sterbinszky|Bárány Attila|Metzker Viktória"
      },
      "aliases": {
        "azi": "Azahriah",
        "pogany indulo": "Pogány Induló",
        "halott penz": "Halott Pénz",
        "beton hofi": "Beton.Hofi"
      }
    },
    {
      "id": "kr2_hu_magyar_sor_bor_ital",
      "group": "magyarorszag",
      "topicTag": "ital",
      "style": "concrete",
      "prompt": "Magyar sör vagy szeszes ital",
      "hint": "Hazai sörgyárak, pálinkák, likőrök és pezsgők.",
      "person": false,
      "wikiHints": [
        "magyar sör",
        "pálinka",
        "unicum",
        "törley"
      ],
      "enWikiHints": [
        "hungarian beer",
        "palinka",
        "hungarian spirit"
      ],
      "tiers": {
        "1": "Unicum|Dreher|Soproni|Borsodi|Arany Ászok|Kőbányai|Pécsi Sör|Törley|Zwack|Vilmos",
        "2": "Fütyülős|Békési Szilvapálinka|Szabolcsi Almapálinka|Kecskeméti Barackpálinka|Gönczi Barackpálinka|Szatmári Szilvapálinka|Birs pálinka|Málna pálinka|Cseresznye pálinka|Meggy pálinka",
        "3": "Agárdi Pálinka|Bolyhos|Márkházi|Rézangyal|Panyolai|Zsindelyes|Bestillo|Brill|Kunsági|Sárréti",
        "4": "Tokaji Aszú|Egri Bikavér|Szekszárdi Bikavér|Badacsonyi Szürkebarát|Kéknyelű|Cserszegi|Irsai Olivér|Kadarka|Hungaria pezsgő|BB pezsgő",
        "5": "Szent András Sörfőzde|Mad Scientist|First Craft Beer|Horizont|MONYO|Hübris|Reketye|Hedon|Fehér Nyúl|Ugar",
        "6": "Zip’s|Rizmajer|Legenda|RothBeer|Hop Top|Békésszentandrási|Csíki Sör|Igazi Csíki|Kőszegi Sör|Kapucinus",
        "7": "Balatoni Sör|Guri|Szent János|Mecénás|Király|Bükk|Zemplén|Eger|Soproni 1895|Dreher Bak"
      },
      "aliases": {
        "kobanyai": "Kőbányai",
        "arany aszok": "Arany Ászok",
        "pecsi sor": "Pécsi Sör",
        "torley": "Törley"
      }
    },
    {
      "id": "kr2_hu_magyar_keresztnev",
      "group": "magyarorszag",
      "topicTag": "keresztn_v",
      "style": "concrete",
      "prompt": "Gyakori magyar keresztnév",
      "hint": "Klasszikus és mai népszerű férfi és női nevek.",
      "person": false,
      "wikiHints": [
        "magyar keresztnév",
        "lászló",
        "anna",
        "istván"
      ],
      "enWikiHints": [
        "hungarian given name"
      ],
      "tiers": {
        "1": "László|István|József|János|Zoltán|Sándor|Gábor|Ferenc|Attila|Péter",
        "2": "Anna|Mária|Erzsébet|Katalin|Éva|Ilona|Zsuzsanna|Judit|Krisztina|Andrea",
        "3": "Bence|Máté|Dominik|Levente|Marcell|Ádám|Dániel|Balázs|Bálint|Márk",
        "4": "Hanna|Lili|Zsófia|Emma|Luca|Léna|Bogár|Zoé|Nóra|Sára",
        "5": "Tamás|Tibor|Imre|Csaba|András|György|Károly|Miklós|Mihály|Gyula",
        "6": "Eszter|Petra|Réka|Viktória|Dóra|Boglárka|Fanni|Orsolya|Lilla|Kinga",
        "7": "Botond|Nimród|Ábel|Álmos|Bendegúz|Csongor|Zétény|Zalán|Hunor|Keve"
      },
      "aliases": {
        "laszlo": "László",
        "istvan": "István",
        "jozsef": "József",
        "zsofia": "Zsófia"
      }
    },
    {
      "id": "kr2_hu_magyar_vezeteknev",
      "group": "magyarorszag",
      "topicTag": "vezet_kn_v",
      "style": "concrete",
      "prompt": "Gyakori magyar vezetéknév",
      "hint": "A leggyakoribb magyar vezetéknevek.",
      "person": false,
      "wikiHints": [
        "magyar vezetéknév",
        "nagy",
        "kovács",
        "tóth"
      ],
      "enWikiHints": [
        "hungarian surname"
      ],
      "tiers": {
        "1": "Nagy|Kovács|Tóth|Szabó|Horváth|Varga|Kiss|Molnár|Németh|Farkas",
        "2": "Balogh|Papp|Takács|Juhász|Lakatos|Mészáros|Oláh|Simon|Rácz|Fekete",
        "3": "Szilágyi|Török|Fehér|Balázs|Gál|Kis|Szűcs|Kocsis|Orsós|Pintér",
        "4": "Fodor|Szalai|Sipos|Magyar|Lukács|Gulyás|Bíró|Király|László|Katona",
        "5": "Jakab|Bogdán|Balog|Sándor|Boros|Fazekas|Kelemen|Váradi|Antal|Somogyi",
        "6": "Orosz|Fülöp|Veres|Vincze|Hegedűs|Budai|Deák|Pap|Bálint|Pál",
        "7": "Illés|Vass|Szőke|Vörös|Bognár|Fábián|Lengyel|Bodnár|Szekeres|Hajdu"
      },
      "aliases": {
        "kovacs": "Kovács",
        "toth": "Tóth",
        "szabo": "Szabó",
        "horvath": "Horváth"
      }
    },
    {
      "id": "kr3_hu_budapesti_villamos_busz",
      "group": "magyarorszag",
      "topicTag": "k_zleked_s",
      "style": "concrete",
      "prompt": "Budapesti megálló",
      "hint": "Pl. Moszkva tér, Astoria, Batthyány tér",
      "person": false,
      "wikiHints": [
        "budapest villamoshálózata",
        "budapesti hév-vonalak",
        "budapest tömegközlekedése",
        "budapest trolibuszhálózata"
      ],
      "enWikiHints": [
        "public transport in budapest",
        "trams in budapest",
        "budapest hév"
      ],
      "tiers": {
        "1": "Moszkva tér|Astoria|Batthyány tér|Blaha Lujza tér|Deák Ferenc tér|Nyugati pályaudvar|Keleti pályaudvar|Déli pályaudvar|Széll Kálmán tér|Oktogon",
        "2": "Boráros tér|Móricz Zsigmond körtér|Kálvin tér|Ferenciek tere|Corvin-negyed|Jászai Mari tér|Margit híd|Óbuda|Újpest-központ|Kőbánya-Kispest",
        "3": "Örs vezér tere|Puskás Ferenc Stadion|Hősök tere|Kodály körönd|Bajcsy-Zsilinszky út|Rákóczi tér|Szent Gellért tér|Kosztolányi Dezső tér|Újbuda-központ|Bocskai út",
        "4": "Fővám tér|Petőfi híd|Közvágóhíd|Csillaghegy|Békásmegyer|Csepel|Gödöllő|Szentendre|Ráckeve|Kálmán Imre utca",
        "5": "Bosnyák tér|Mexikói út|Zugló|Kőbánya alsó|Kelenföld vasútállomás|Bikás park|Etele tér|Fehérvári út|Savoya Park|Nagytétény",
        "6": "Mester utca|Haller utca|Vágóhíd|Népliget|Ecseri út|Pöttyös utca|Határ út|Szent István körút|Mechwart liget|Széna tér",
        "7": "Budaörsi út|Apor Vilmos tér|Bah-csomópont|Hűvösvölgy|Budagyöngye|Zuhatag sor|Csörsz utca|Mom Park|Árpád híd|Göncz Árpád városközpont"
      }
    },
    {
      "id": "kr3_hu_dunai_telepules",
      "group": "magyarorszag",
      "topicTag": "f_ldrajz",
      "style": "concrete",
      "prompt": "Duna menti magyar település",
      "hint": "Pl. Szentendre, Esztergom, Baja",
      "person": false,
      "wikiHints": [
        "a duna magyarországi szakasza",
        "dunakanyar települései",
        "duna menti városok magyarországon",
        "szigetköz települései"
      ],
      "enWikiHints": [
        "danube in hungary",
        "danube bend",
        "towns along the danube in hungary"
      ],
      "tiers": {
        "1": "Budapest|Szentendre|Esztergom|Baja|Visegrád|Vác|Mohács|Komárom|Győr|Dunaújváros",
        "2": "Dunakeszi|Szigetszentmiklós|Paks|Kalocsa|Dunaföldvár|Nagymaros|Zebegény|Kisoroszi|Tahitótfalu|Leányfalu",
        "3": "Százhalombatta|Érd|Ráckeve|Szigetbecse|Szob|Göd|Dunabogdány|Pilismarót|Lábatlan|Nyergesújfalu",
        "4": "Gönyű|Ács|Almásfüzitő|Dunaszentmiklós|Süttő|Tát|Tokod|Dunakiliti|Rajka|Mosonmagyaróvár",
        "5": "Bátaszék|Báta|Dunaszekcső|Bár|Harta|Solt|Apostag|Dunaegyháza|Kunszentmiklós|Tass",
        "6": "Szigetújfalu|Makád|Lórév|Adony|Ercsi|Kulcs|Rácalmás|Baracs|Kisapostag|Bölcske",
        "7": "Madocsa|Fadd|Tolna|Őcsény|Sárpilis|Verőce|Sződliget|Pócsmegyer|Szigetmonostor|Horány"
      }
    },
    {
      "id": "kr3_hu_magyar_bank_biztosito",
      "group": "magyarorszag",
      "topicTag": "gazdas_g",
      "style": "concrete",
      "prompt": "Magyarországon működő bank vagy biztosító",
      "hint": "Pl. OTP Bank, K&H, Erste",
      "person": false,
      "wikiHints": [
        "magyarországi bankok listája",
        "magyarországon működő biztosítók",
        "pénzintézetek magyarországon",
        "magyar nemzeti bank"
      ],
      "enWikiHints": [
        "banks in hungary",
        "otp bank",
        "banking in hungary"
      ],
      "tiers": {
        "1": "OTP Bank|K&H Bank|Erste Bank|Raiffeisen Bank|UniCredit Bank|CIB Bank|MBH Bank|Magyar Nemzeti Bank|Allianz Hungária|Generali",
        "2": "AXA|Groupama|Alfa Biztosító|Union Biztosító|Signal Iduna|Magyar Államkincstár|Eximbank|Magyar Fejlesztési Bank|Gránit Bank|Magnet Bank",
        "3": "Revolut|Wise|Cetelem|Cofidis|Provident|KDB Bank|Oberbank|Duna Takarék|Takarékbank|Budapest Bank",
        "4": "MKB Bank|Sberbank|Citibank|BNP Paribas|ING Bank|Deutsche Bank|Commerzbank|NN Biztosító|MetLife|Cig Pannónia",
        "5": "Wáberer Hungária|Központi Elszámolóház|Garantiqa|Magyar Posta Biztosító|Postabank|FHB Bank|Fundamenta|OTP Lakástakarék|Erste Lakástakarék|Aegon",
        "6": "Magyar Cetelem|Porsche Bank|Mercedes-Benz Financial|Sovereign Bank|Vitas|QBE|Colonnade|Chubb|Mapfre|Atradius",
        "7": "Polgári Bank|Dél-Dunántúli Takarék|B3 Takarék|Fókusz Takarék|Kinizsi Bank|Szigetvári Takarék|Mohácsi Takarék|Zala Takarék|Giro Zrt.|Keler"
      }
    },
    {
      "id": "kr3_hu_magyar_sajt_tejtermek",
      "group": "magyarorszag",
      "topicTag": "gasztron_mia",
      "style": "concrete",
      "prompt": "Magyar tejtermék vagy sajtfajta",
      "hint": "Pl. Pálpusztai, Túró Rudi, Magyar Vaj",
      "person": false,
      "wikiHints": [
        "magyar sajtfajták",
        "túró rudi",
        "magyar tejipari márkák",
        "tejtermékek magyarországon"
      ],
      "enWikiHints": [
        "hungarian cheeses",
        "túró rudi",
        "pálpusztai"
      ],
      "tiers": {
        "1": "Pálpusztai|Túró Rudi|Magyar Vaj|Trappista|Pannónia|Karaván|Óvári|Medve sajt|Mackó sajt|Camping sajt",
        "2": "Körözött|Orda|Parenyica|Gomolya|Tehéntúró|Juhtúró|Tejföl|Kefir|Joghurt|Aludttej",
        "3": "Pöttyös|Milli|Mizo|Alföldi Tej|Riska|Kockás|Tolnatej|Tihany Camembert|Tihany Válogatás|Bakony",
        "4": "Balaton sajt|Lajta sajt|Anikó sajt|Ilona sajt|Füzesgyarmati sajt|Edelweiss|Magyar Tejföl|Magyar Túró|Magyar Sajt|Csíki sajt",
        "5": "Pásztortúró|Zsendice|Író|Savó|Ízesített joghurt|Danone|Activia|Danonino|Kinder Tejszelet|Zott",
        "6": "Füstölt karaván|Füstölt parenyica|Sajttallér|Krémsajt|Mascarpone|Ricotta|Túrókrém|Krémtúró|Vaníliás túrókrém|Magyar Tej",
        "7": "Cserpes|Cserpes Trudi|Naszálytej|Bábolnai tej|Nádudvari|Kőröstej|Hajdu sajt|Szarvasi mozzarella|Kiskunfélegyházi sajt|Váczi sajt"
      }
    },
    {
      "id": "kr3_hu_magyar_koret_martas",
      "group": "magyarorszag",
      "topicTag": "gasztron_mia",
      "style": "concrete",
      "prompt": "Magyar köret vagy savanyúság",
      "hint": "Pl. Nokedli, uborkasaláta, sóskamártás",
      "person": false,
      "wikiHints": [
        "magyar köretek",
        "magyar mártások",
        "savanyúságok a magyar konyhában",
        "magyar konyhaművészet"
      ],
      "enWikiHints": [
        "hungarian cuisine",
        "nokedli",
        "side dishes of hungary"
      ],
      "tiers": {
        "1": "Nokedli|Uborkasaláta|Sóskamártás|Galuska|Tarhonya|Rizi-bizi|Burgonyapüré|Csemegeuborka|Káposztasaláta|Paradicsommártás",
        "2": "Kovászos uborka|Ecetes cékla|Almapaprika|Csalamádé|Krumplisaláta|Tejfölös uborkasaláta|Tormamártás|Kapormártás|Spenótmártás|Meggymártás",
        "3": "Krumplis tészta|Sült krumpli|Petrezselymes krumpli|Hagymás krumpli|Dödölle|Gánica|Prósza|Sztrapacska|Knédli|Zsemlegombóc",
        "4": "Párolt káposzta|Párolt lila káposzta|Savanyú káposzta|Fokhagymamártás|Tejfölös mártás|Gombamártás|Vadas mártás|Zöldborsó főzelék|Lencsefőzelék|Tökfőzelék",
        "5": "Almamártás|Birs-mártás|Egresmártás|Ribizlimártás|Cseresznyemártás|Paradicsomsaláta|Káposztás tészta|Túrós csusza|Juhtúrós galuska|Tojásos nokedli",
        "6": "Ecetes paprika|Csípős almapaprika|Hordós uborka|Ecetes gyöngyhagyma|Savanyított dinnye|Ecetes uborka|Sós krumpli|Tört krumpli|Tepsis krumpli|Krokett",
        "7": "Lecsós rizs|Párolt rizs|Barna rizs|Köles|Hajdina|Búzadara|Árpagyöngy|Gersli|Puliszka|Málé"
      }
    },
    {
      "id": "kr3_hu_magyar_tea_kave_szorp",
      "group": "magyarorszag",
      "topicTag": "gasztron_mia",
      "style": "concrete",
      "prompt": "Magyarországon népszerű kávé-, tea- vagy szörpmárka",
      "hint": "Pl. Omnia, Piroska szörp, Pickwick",
      "person": false,
      "wikiHints": [
        "omnia kávé",
        "piroska szörp",
        "magyar szörpmárkák",
        "teázás magyarországon"
      ],
      "enWikiHints": [
        "hungarian beverages",
        "pickwick tea",
        "coffee brands in hungary"
      ],
      "tiers": {
        "1": "Omnia|Piroska szörp|Pickwick|Nescafé|Tchibo|Eduscho|Jacobs|Lavazza|Lipton|Teekanne",
        "2": "Douwe Egberts|Segafredo|Illy|Bravos|Karaván kávé|Mocca|Maci kávé|Cikória kávé|Pótkávé|Karamellás tej",
        "3": "Ági szörp|Szobi szörp|Pölöskei szörp|Mayer szörp|Bitter|Málnaszörp|Bodzaszörp|Eperszörp|Meggyszörp|Csipkebogyó szörp",
        "4": "Gyömbérszörp|Citromfű szörp|Levendula szörp|Mentaszörp|Akácvirág szörp|Gárdonyi Teaház|Herbária|Mecsek Tea|UKKO|Naturland",
        "5": "Filteres tea|Zöld tea|Fekete tea|Gyümölcstea|Kamillatea|Hársfatea|Csipkebogyótea|Borsmentatea|Rooibos|Hibiszkusztea",
        "6": "Twinings|Dilmah|Ahmad Tea|Sir Morton|Saga|Milford|Lord Nelson|Bellarom|Cafetino|Mantaro",
        "7": "Cserpes kakaó|Nesquik|Benco|Ovomaltine|Szerencsi kakaó|Frezio|Kubu|Topjoy|Sió|Hohes C"
      }
    },
    {
      "id": "kr3_hu_magyar_alkoholmentes_ital",
      "group": "magyarorszag",
      "topicTag": "gasztron_mia",
      "style": "concrete",
      "prompt": "Magyar ásványvíz-, üdítő- vagy energiaitalmárka",
      "hint": "Pl. Szentkirályi, Traubisoda, Hell",
      "person": false,
      "wikiHints": [
        "magyar ásványvizek listája",
        "hell energy",
        "szentkirályi ásványvíz",
        "traubisoda"
      ],
      "enWikiHints": [
        "hell energy",
        "szentkirályi",
        "traubisoda"
      ],
      "tiers": {
        "1": "Szentkirályi|Traubisoda|Hell|Márka|Bambi|Apenta|Theodora|Kékkúti|Naturaqua|Veritas",
        "2": "Mizse|Emese|Fonyódi|Jana|Balfi|Harmatvíz|Parádi|Bükki|Csillagviz|Margitszigeti",
        "3": "Xixo|Bomb|Bomba|Adrenaline|Watt|Burn|Monster|Red Bull|Kobayashi|Tiger",
        "4": "Sió|Hohes C|Rauch|Cappy|Happy Day|Toma|Hey-Ho|Kubu|Topjoy|Olympos",
        "5": "Star|Queen|Szobi|Tibi|Pepsi|Coca-Cola|Fanta|Sprite|Schweppes|Kinley",
        "6": "Gyömbér|Tonik|Almalé|Narancslé|Őszibaracklé|Szőlőlé|Fekete ribizli|Limonádé|Bodzalimonádé|Fröccs",
        "7": "Szent András|Csíki Sör alkoholmentes|Soproni 0.0|Borsodi Friss|Dreher 24|Gösser NaturZitrone|Visegrádi|Tapolcai|Kerekegyházi|Lillafüredi"
      }
    },
    {
      "id": "kr3_hu_magyar_radios_musorvezeto",
      "group": "magyarorszag",
      "topicTag": "m_dia",
      "style": "concrete",
      "prompt": "Ismert magyar műsorvezető",
      "hint": "Pl. Friderikusz Sándor, Sebestyén Balázs",
      "person": true,
      "wikiHints": [
        "magyar műsorvezetők listája",
        "magyar rádiós műsorvezetők",
        "friderikusz sándor",
        "sebestyén balázs"
      ],
      "enWikiHints": [
        "hungarian television presenters",
        "sándor friderikusz",
        "balázs sebestyén"
      ],
      "tiers": {
        "1": "Friderikusz Sándor|Sebestyén Balázs|Vágó István|Vitray Tamás|Kudlik Júlia|Rózsa György|Gundel Takács Gábor|Istenes Bence|Lilu|Ördög Nóra",
        "2": "Tilla|Till Attila|Jakupcsek Gabriella|Stahl Judit|Sváby András|Bochkor Gábor|Boros Lajos|Vadon Jani|Rákóczi Feri|Kovács Kokó István",
        "3": "D. Tóth Kriszta|Máté Kriszta|Erős Antónia|Szellő István|Marsai Anikó|Gáspár Győző|Ábel Anita|Liptai Claudia|Kasza Tibi|Majka",
        "4": "Kárász Róbert|Pachmann Péter|Rónai Egon|Krizsó Szilvia|Báthory|Kálmán Olga|Krug Emília|Szabó G. László|Bárdos András|Havas Henrik",
        "5": "Puzsér Róbert|Kovács András Péter|Bödőcs Tibor|Hadházi László|Kőhalmi Zoltán|Dombóvári István|Aranyosi Péter|Kormos Anett|Janklovics Péter|Kovács Ákos",
        "6": "Mádai Vivien|Iszak Eszter|Puskás Peti|Kiss Ramóna|Lékai-Kiss Ramóna|Miller Dávid|Sárosi|Szujó Zoltán|Wéber Gábor|Hajdú B. István",
        "7": "Bálint Antónia|Köllő Babett|Tóth Gabi|Stohl András|Járai Máté|Kovács Patrícia|Kamarás Iván|Nagy Ervin|Árpa Attila|Szabó Győző"
      }
    },
    {
      "id": "kr3_hu_magyar_mese_konyv",
      "group": "magyarorszag",
      "topicTag": "irodalom",
      "style": "concrete",
      "prompt": "Magyar mesekönyv vagy gyerekkönyv",
      "hint": "Pl. A Pál utcai fiúk, Vuk, Négyszögletű Kerek Erdő",
      "person": false,
      "wikiHints": [
        "magyar gyerekkönyvek",
        "magyar ifjúsági regények",
        "magyar mesekönyvek",
        "meseregény"
      ],
      "enWikiHints": [
        "hungarian children's literature",
        "the paul street boys",
        "vuk"
      ],
      "tiers": {
        "1": "A Pál utcai fiúk|Vuk|Négyszögletű Kerek Erdő|Bogyó és Babóca|Mazsola és Tádé|Tüskevár|Kincskereső kisködmön|Süsü, a sárkány|Misi Mókus kalandjai|Pom Pom meséi",
        "2": "A két Lotti|Ábel a rengetegben|Téli berek|A kis vakond|Rumini|Bors néni|Boribon|Kuflik|A nagy ho-ho-ho-horgász|Fekete István: Vuk",
        "3": "Kippkopp|Ida regénye|Abigél|A kőszívű ember fiai|Gőgös Gúnár Gedeon|Ablak-Zsiráf|A brémai muzsikusok|Magyar népmesék|Tündér Lala|A csúnya kislány",
        "4": "Bogáncs|Kele|Lutra|Hú|Csi|Vuk és Karak|Mirr-Murr kandúr|Frakk, a macskák réme|Kockásfülű nyúl|Pöttyös Panni",
        "5": "A padlás|A három nyúl|Az emberke tragédiája|Ördögfióka|Szegény Dzsoni és Árnika|Mindenki táncol|A hetedik|A rút kiskacsa|Bóbita|Tarka-barka",
        "6": "Mese a zöld lóról|A kíváncsi királylány|Csipike, az óriás törpe|Zokni és a varázsló|Gézengúzok|Két bors ökröcske|A kiskakas gyémánt félkrajcárja|Fehérlófia|Sárkányölő Sebestyén|Kacor király",
        "7": "Történetek a kiscsacsiról|A láthatatlan ember|Cirkusz|Tündérország|Királykisasszony|A varázslatos utazás|Bátor János|Az aranyalmafa|A kis békakirály|Pannónia meséi"
      }
    },
    {
      "id": "kr3_hu_budapesti_domb_sziget",
      "group": "magyarorszag",
      "topicTag": "budapest",
      "style": "concrete",
      "prompt": "Budapesti hegy, domb vagy sziget",
      "hint": "Pl. Gellért-hegy, Margitsziget, Sas-hegy",
      "person": false,
      "wikiHints": [
        "gellért-hegy",
        "margitsziget",
        "budai hegyek",
        "kilátó budapest"
      ],
      "enWikiHints": [
        "gellért hill",
        "margaret island",
        "buda hills"
      ],
      "tiers": {
        "1": "Gellért-hegy|Margitsziget|Sas-hegy|János-hegy|Hármashatár-hegy|Óbudai-sziget|Hajógyári-sziget|Normafa|Erzsébet-kilátó|Citadella",
        "2": "Rózsadomb|Várhegy|Svábhegy|Széchenyi-hegy|Kőbánya|Csepel-sziget|Szentendrei-sziget|Népsziget|Molnár-sziget|Kopaszi-gát",
        "3": "Árpád-kilátó|Guckler Károly-kilátó|Kaán Károly-kilátó|Makovecz Imre-kilátó|Nagy-Hárs-hegy|Kis-Hárs-hegy|Csúcs-hegy|Tábor-hegy|Rupp-hegy|Széchenyi-kilátó",
        "4": "Apáthy-szikla|Gellért-szikla|Tündér-szikla|Ördög-orom|Naplás-tó|Róka-hegy|Fekete-fej|Nagy-Kevély|Hűvösvölgy|Zugliget",
        "5": "Remete-hegy|Remete-szurdok|Csíki-hegyek|Odvas-hegy|Pál-völgy|Szemlő-hegy|Látó-hegy|Mátyás-hegy|Gugger-hegy|Vérhalom",
        "6": "Ferenc-hegy|József-hegy|Nap-hegy|Szemlőhegy|Újlaki-hegy|Vihar-hegy|Kálvária-hegy|Budaörsi-hegy|Kő-hegy|Szarvas-hegy",
        "7": "Óbuda-hegy|Péter-hegy|Csillag-hegy|Római-part|Lupa-sziget|Palotai-sziget|Hárosi-sziget|Víziváros|Tabán|Krisztinaváros"
      }
    },
    {
      "id": "kr3_hu_magyar_olimpiai_helyszin",
      "group": "magyarorszag",
      "topicTag": "sport",
      "style": "concrete",
      "prompt": "Magyar sportcsarnok, stadion vagy pálya",
      "hint": "Pl. Duna Aréna, Hungaroring, MVM Dome",
      "person": false,
      "wikiHints": [
        "duna aréna",
        "hungaroring",
        "mvm dome",
        "puskás aréna"
      ],
      "enWikiHints": [
        "duna aréna",
        "hungaroring",
        "puskás aréna"
      ],
      "tiers": {
        "1": "Duna Aréna|Hungaroring|MVM Dome|Puskás Aréna|Papp László Budapest Sportaréna|Groupama Aréna|Nemzeti Atlétikai Központ|Hajós Alfréd Nemzeti Sportuszoda|SYMA csarnok|BOK csarnok",
        "2": "Pick Aréna|Veszprém Aréna|Audi Aréna Győr|Főnix Aréna|Debreceni Főnix|Nagyerdei Stadion|MOL Aréna Sóstó|Pancho Aréna|DVTK Stadion|Hidegkuti Nándor Stadion",
        "3": "Szusza Ferenc Stadion|Bozsik Aréna|Illovszky Rudolf Stadion|ETO Park|Szent Gellért Fórum|Haladás Sportkomplexum|ZTE Aréna|Balatonfüredi|Szegedi Tiszavirág|Hódmezővásárhelyi uszoda",
        "4": "Komjádi Béla Sportuszoda|Császár-Komjádi|BVSC uszoda|Tüskeuszoda|Tüskecsarnok|Ludovika Aréna|Magyar Kézilabda|Budaörsi|Érd Aréna|Tatabányai Multifunkcionális",
        "5": "Kaposvár Aréna|Pécsi Lauber Dezső|Soproni Aréna|Szombathelyi Aréna Savaria|Kőszegi|Békéscsabai|Kecskeméti Messzi István|Szolnoki Tiszaligeti|Nyíregyházi Continental|Miskolci DVTK Aréna",
        "6": "Gellért-hegyi|Margitszigeti Atlétikai Centrum|Kincsem Park|Nemzeti Lovarda|Máriapócsi Rabócsiring|Kakucsring|Euroring|Pannónia-ring|Szilvásváradi Lipicai Lovasközpont|Bábolnai",
        "7": "Balaton Park Circuit|Maty-éri evezőspálya|Velencei-tavi|Sukorói|Győri Olimpiai Sportpark|Debreceni Sportuszoda|Egri Bitskey Aladár|Miskolci Kemény Dénes|Pécsi Hullámfürdő|Szegedi Sportuszoda"
      }
    },
    {
      "id": "kr3_hu_magyar_focista_aranycsapat",
      "group": "magyarorszag",
      "topicTag": "sport",
      "style": "concrete",
      "prompt": "Az Aranycsapat tagja vagy klasszikus magyar focista",
      "hint": "Pl. Puskás Ferenc, Hidegkuti Nándor, Kocsis Sándor",
      "person": true,
      "wikiHints": [
        "aranycsapat",
        "puskás ferenc",
        "hidegkuti nándor",
        "kocsis sándor"
      ],
      "enWikiHints": [
        "golden team",
        "ferenc puskás",
        "sándor kocsis"
      ],
      "tiers": {
        "1": "Puskás Ferenc|Hidegkuti Nándor|Kocsis Sándor|Czibor Zoltán|Bozsik József|Grosics Gyula|Albert Flórián|Buzánszky Jenő|Lóránt Gyula|Lantos Mihály",
        "2": "Zakariás József|Budai László|Tóth Mihály|Palotás Péter|Tóth József|Czibor|Gellér Sándor|Kárpáti Béla|Szojka Ferenc|Kovács Imre",
        "3": "Kubala László|Tichy Lajos|Farkas János|Bene Ferenc|Mészöly Kálmán|Göröcs János|Sándor Károly|Csikar|Nyilasi Tibor|Törőcsik András",
        "4": "Détári Lajos|Kiprich József|Esterházy Márton|Kovács Kálmán|Garaba Imre|Kardos József|Nagy Antal|Bognár György|Sallai Sándor|Varga József",
        "5": "Kiprich|Fazekas László|Kozma István|Kű Lajos|Páncsics Miklós|Szűcs Lajos|Rákosi Gyula|Varga Zoltán|Szentmihályi Antal|Mátrai Sándor",
        "6": "Sárosi György|Zsengellér Gyula|Titkos Pál|Schlosser Imre|Orth György|Szabó Gábor|Kohut Vilmos|Toldi Géza|Sárosi Béla|Lázár Gyula",
        "7": "Bíró Sándor|Korányi Lajos|Szűcs György|Turay József|Szabó|Vincze Jenő|Bíró|Kovács|Mészáros|Takács"
      }
    },
    {
      "id": "kr3_hu_magyar_mai_focista",
      "group": "magyarorszag",
      "topicTag": "sport",
      "style": "concrete",
      "prompt": "Ismert magyar válogatott focista",
      "hint": "Pl. Szoboszlai Dominik, Sallai Roland, Orbán Willi",
      "person": true,
      "wikiHints": [
        "magyar labdarúgó-válogatott",
        "szoboszlai dominik",
        "sallai roland",
        "orbán willi"
      ],
      "enWikiHints": [
        "dominik szoboszlai",
        "roland sallai",
        "hungary national football team"
      ],
      "tiers": {
        "1": "Szoboszlai Dominik|Sallai Roland|Orbán Willi|Gulácsi Péter|Dibusz Dénes|Varga Barnabás|Kerkez Milos|Schäfer András|Nagy Ádám|Szalai Attila",
        "2": "Ádám Martin|Gazdag Dániel|Nego Loïc|Bolla Bendegúz|Fiola Attila|Lang Ádám|Botka Endre|Styles Callum|Kleinheisler László|Csoboth Kevin",
        "3": "Dárdai Márton|Balogh Botond|Nagy Zsolt|Szappanos Péter|Tóth Balázs|Kata Mihály|Nikitscher Tamás|Horváth Krisztofer|Vancsa Zalán|Lisztes Krisztián",
        "4": "Tóth Alex|Dárdai Bence|Szűcs Kornél|Gera Dániel|Schön Szabolcs|Mocsi Attila|Osváth Attila|Csongvai Áron|Baráth Péter|Vécsei Bálint",
        "5": "Kalmár Zsolt|Szalai Ádám|Nikolics Nemanja|Dzsudzsák Balázs|Király Gábor|Gera Zoltán|Juhász Roland|Kádár Tamás|Elek Ákos|Lovrencsics Gergő",
        "6": "Böde Dániel|Priskin Tamás|Stieber Zoltán|Pátkai Máté|Holender Filip|Hahn János|Németh Krisztián|Bese Barnabás|Korpás|Sallói Dániel",
        "7": "Varga Kevin|Sigér Dávid|Hangya Szilveszter|Kecskés Ákos|Tamás Márk|Bogdán Ádám|Kovácsik Ádám|Megh|Bódog|Pintér"
      }
    },
    {
      "id": "kr3_hu_magyar_online_portal",
      "group": "magyarorszag",
      "topicTag": "m_dia",
      "style": "concrete",
      "prompt": "Ismert magyar hírportál vagy weboldal",
      "hint": "Pl. Telex, Index, 24.hu, Port.hu",
      "person": false,
      "wikiHints": [
        "a magyar internet legismertebb hírportáljai, gazdasági oldalai, életmód-magazinjai és közösségi platformjai.",
        "a sport, a kultúra, a tech és a receptek világának is megvannak a meghatározó hazai weboldalai.",
        "gondolj régebbi és újabb portálokra, oknyomozó oldalakra, apróhirdetési és időjárási webhelyekre!",
        "akár a napi híreket, akár a filmprogramot vagy a használtautó-hirdetéseket keresed, mindnek van hazai oldala."
      ],
      "enWikiHints": [
        "well-known hungarian news portals, websites, and online magazines.",
        "includes telex, index, 24.hu, 444, portfolio, and port.hu.",
        "covers tech, lifestyle, sports, weather, and recipe sites."
      ],
      "tiers": {
        "1": "Telex|Index|24.hu|444|Origo|HVG|Port.hu|Nemzeti Sport Online|Portfolio|Mandiner",
        "2": "Magyar Nemzet Online|Magyar Hang|Válasz Online|Átlátszó|Direkt36|Pénzcentrum|Napi.hu|Világgazdaság|Mfor|G7",
        "3": "HWSW|Prohardver|ITcafe|Player.hu|IGN Hungary|GS|PC Guru|Nosalty|Mindmegette|Femina",
        "4": "Wmn|Nlc|Cosmopolitan.hu|Marieclaire.hu|Elle.hu|Dívány|Joy.hu|Kiskegyed.hu|Blikk.hu|Borsonline",
        "5": "Időkép|Köpönyeg|Met.hu|Jófogás|Használtautó.hu|Ingatlan.com|Vatera|Árukereső|Jegy.hu|Moly.hu",
        "6": "Totalcar|Vezess.hu|Autónavigátor|Player|Refresher|Noizz|Szeretlek Magyarország|CsodalatosMagyarorszag|Turistamagazin|We Love Budapest",
        "7": "Qubit|Élet és Tudomány Online|Mérce|Kreatív|Média1|Sorozatjunkie|Filmtekercs|Kultúra.hu|Literatura.hu|Librarius"
      }
    },
    {
      "id": "kr3_hu_magyar_jatekos_vetelkedo",
      "group": "magyarorszag",
      "topicTag": "m_dia",
      "style": "concrete",
      "prompt": "Magyar tévés vetélkedő vagy kvízműsor",
      "hint": "Pl. Legyen Ön is Milliomos, Honfoglaló, Játék határok nélkül",
      "person": false,
      "wikiHints": [
        "a magyar televíziózás klasszikus és modern kvízműsorai, ügyességi vetélkedői és családi gameshow-i.",
        "vágó istván, gundel takács gábor, egri jános és rózsa györgy nevéhez számos ikonikus műsor fűződik.",
        "gondolj a királyi tévé retró vetélkedőire, a kereskedelmi csatornák nagy show-műsoraira és az online kvízekre!",
        "a milliós nyereményekért folyó kvízek és a sztáros csapatjátékok évtizedek óta népszerűek."
      ],
      "enWikiHints": [
        "hungarian tv quiz shows, game shows, and competitions.",
        "includes legyen ön is milliomos, honfoglaló, játék határok nélkül, and maradj talpon!.",
        "covers classic retro shows and modern commercial tv formats."
      ],
      "tiers": {
        "1": "Legyen Ön is Milliomos|Honfoglaló|Játék határok nélkül|Maradj talpon!|Szerencsekerék|Áll az alku|Kész átverés|Mindent vagy semmit|Pókerarc|A Széf",
        "2": "Kérdezz! Felelek|Múltidéző|Kapcsoltam|Zsákbamacska|Egy perc és nyersz!|Gyertek át!|Fölszállott a páva|Ki mit tud?|Riporter kerestetik|Játék az élet",
        "3": "Kalandorok|A Fal|50 milliós játszma|100 milliós játszma|Drágám, add az életed!|Nyerő Páros|Sztárbox|Farm VIP|Exatlon Hungary|Ninja Warrior Hungary",
        "4": "A kód|Pénz vagy élet|Bumm!|Vigyázat, gyerekkel vagyok!|Vigyázat, szülőkkel vagyok!|Tippelj és nyerj!|Kvízparádé|Családi tűzfészek|Activity|Kalandra fal!",
        "5": "Van benne valami|Különös szilveszter|Kettős látás|Láncszem|Párbaj|Nyelvművelő vetélkedő|Szórakoztató tudomány|Kicsi Óriások|Kicsi az esély|Nagy durranás",
        "6": "Álarcos Énekes|Sztárban Sztár|Dancing with the Stars|A Konyhafőnök|Séfek Séfe|Cápák között|Gázolás|Az ének iskolája|Megasztár|X-Faktor",
        "7": "Való Világ|Big Brother|Survivor|Éden Hotel|Kőgazdag Fiatalok|Házasság első látásra|A Nagy Ő|Totem|Ázsia Expressz|Bár"
      }
    },
    {
      "id": "kr3_hu_magyar_mernok_feltalalo",
      "group": "magyarorszag",
      "topicTag": "tudom_ny",
      "style": "concrete",
      "prompt": "Híres magyar feltaláló",
      "hint": "Pl. Rubik Ernő, Puskás Tivadar, Bánki Donát",
      "person": true,
      "wikiHints": [
        "a magyar mérnökök és feltalálók a golyóstolltól a bűvös kockán át a transzformátorig rengeteg mindent alkottak.",
        "a karburátor, a telefonközpont, a dinamó és a helikopter fejlesztésében is meghatározó szerepük volt.",
        "a xx. századi autógyártás és repülőgép-tervezés több híres konstruktőre is magyarországról indult.",
        "gondolj hídépítőkre, vasútmérnökökre, informatikusokra és fényképészeti találmányok alkotóira!"
      ],
      "enWikiHints": [
        "famous hungarian engineers, inventors, and designers.",
        "includes ernő rubik, tivadar puskás, lászló bíró, and donát bánki.",
        "covers automotive pioneers, aviation designers, and electrical engineers."
      ],
      "tiers": {
        "1": "Rubik Ernő|Puskás Tivadar|Bánki Donát|Bíró László József|Kandó Kálmán|Irinyi János|Déri Miksa|Bláthy Ottó Titusz|Zipernowsky Károly|Csonka János",
        "2": "Galgóczy Árpád|Galamb József|Barényi Béla|Asbóth Oszkár|Pavlics Ferenc|Farkas Bertalan|Fonó Albert|Goldmark Péter Károly|Kemény János|Gábor Dénes",
        "3": "Járay Pál|Petzval József|Mihály Dénes|Tihanyi Kálmán|Schwarz Dávid|Hell Miksa|Segner János András|Kempelen Farkas|Magyar Elemér|Károlyi Ferenc",
        "4": "Farkas Ferenc|Heller László|Forgó László|Bánáti János|Csermely Zoltán|Kármán Tódor|Puskás Ferenc mérnök|Szentkirályi Zsigmond|Szabó József|Zsolnay Vilmos",
        "5": "Bódogh János|Kovács Gábor|Körner József|Láng László|Márkus Sándor|Rátz László|Székely Árpád|Tarján Rezső|Vásárhelyi Pál|Zielinski Szilárd",
        "6": "Fehér László|Hajnóczi Gyula|Kelemen János|Lengyel József|Mátrai Gyula|Nádas Péter mérnök|Páll Gábor|Sávolt Kálmán|Szőke Béla|Tóth Lajos",
        "7": "Bátori György|Csécsy Imre|Darányi Ignác mérnök|Farkas Gyula|Havas Jenő|Kálmán György|Lónyai Menyhért mérnök|Mészáros Béla|Péterfy Jenő|Szigeti György"
      }
    },
    {
      "id": "kr2_hu_magyar_komikus",
      "group": "magyarorszag",
      "topicTag": "humor_stand_up",
      "style": "concrete",
      "prompt": "Magyar humorista vagy stand-upos",
      "hint": "A klasszikus pesti kabarétól a Dumaszínházig.",
      "person": true,
      "wikiHints": [
        "magyar humorista",
        "dumaszínház",
        "hofi",
        "bödőcs"
      ],
      "enWikiHints": [
        "hungarian comedian"
      ],
      "tiers": {
        "1": "Hofi Géza|Bödőcs Tibor|Kőhalmi Zoltán|Kovács András Péter|Kiss Ádám|Aranyosi Péter|Hadházi László|Litkai Gergely|Dombóvári István|Kabaré",
        "2": "Alföldi|Markos György|Nádas György|Boncz Géza|Gálvölgyi János|Sas József|Bajor Imre|Farkasházy Tivadar|Verebes István|Selmeczi Tibor",
        "3": "Kabornay|Kabarécsütörtök|Badár Sándor|Bruti|Beliczai Balázs|Mogács Dániel|Janklovics Péter|Ceglédi Zoltán|Magyar Attila|Fábry Sándor",
        "4": "Kabos Gyula|Latabár Kálmán|Feleki Kamill|Kibédi Ervin|Kazal László|Alfonzó|Salamon Béla|Kovács Kati|Lorán Lenke|Csala Zsuzsa",
        "5": "Hacsek és Sajó|Rejtő Jenő|Karinthy Frigyes|Kellér Dezső|Darvas Szilárd|Gárdonyi|Szenes Iván|Hegedűs|Szilágyi György|Rátonyi Róbert",
        "6": "Ráskó Eszter|Pottyondy Edina|Ács Fruzsina|Noémi|Musimbe Dávid Dennis|Benk Dénes|Tóth Edu|Felméri Péter|Trabarna|Szomszédnéni Produkciós Iroda",
        "7": "Bálint Ferenc|Tóth Szabolcs|Kormos Anett|Lakatos László|Galla Miklós|Laár András|Dolák-Saly Róbert|Pethő Zsolt|Szászi Móni|Nacsa Olivér"
      },
      "aliases": {
        "hofi": "Hofi Géza",
        "bodocs": "Bödőcs Tibor",
        "kap": "Kovács András Péter",
        "fabry": "Fábry Sándor"
      }
    },
    {
      "id": "kr3_hu_magyar_gyerekdal",
      "group": "magyarorszag",
      "topicTag": "zene",
      "style": "concrete",
      "prompt": "Magyar gyerekdal vagy mondóka",
      "hint": "Pl. Bóbita, Süss fel nap, Micimackó",
      "person": false,
      "wikiHints": [
        "magyar gyerekdalok listája",
        "magyar mondókák",
        "gryllus vilmos dalai",
        "halász judit dalai"
      ],
      "enWikiHints": [
        "hungarian nursery rhymes",
        "children's songs of hungary",
        "judit halász"
      ],
      "tiers": {
        "1": "Bóbita|Süss fel nap|Micimackó|Csiga-biga|Boci, boci tarka|Kiskacsa fürdik|Aki nem lép egyszerre|Én elmentem a vásárba|Katalinka, szállj el|Hopp, Juliska",
        "2": "Körtéfa|Bújj, bújj, zöld ág|Csip, csip csóka|Ecc, pecc, kimehetsz|A part alatt|Hull a pelyhes fehér hó|Mennyből az angyal|Télapó itt van|Fehér liliomszál|Süti, süti pogácsát",
        "3": "Kerekecske, gombocska|Hüvelykujjam almafa|Ciróka-maróka|Zipp, zapp|Szitál, szitál|Kiszámoló|Kő, papír, olló|Egyedem-begyedem|Tente, baba, tente|Csicsíja, babája",
        "4": "Alma a fa alatt|Mókuska, mókuska|A róka és a holló|Kiskarácsony, nagykarácsony|Itt a farsang|Áll a bál|Gryllus|Borsószem hercegkisasszony|Mazsola|Vuk dala",
        "5": "Pom Pom dala|Süsü dala|Misi mókus dala|Kukori és Kotkoda|Frakk dala|Vízipók dala|Kockásfülű nyúl|Pitypang|A kisgömböc|A kiskakas gyémánt félkrajcárja",
        "6": "Boldog születésnapot|Jó estét|Hejhó|Megy a gőzös|Érik a szőlő|Tavaszi szél|Zöld erdőben|Szállj, szállj|Kis kece lányom|Bújj, bújj, medve",
        "7": "Esik az eső|Fúj a szél|Süt a nap|Kiskutya, nagykutya|Cirmos cica, haj|Mackó, mackó|Ugorj ki a bokorból|Zene-bona|Dörmögő Dömötör|KerekMese"
      }
    },
    {
      "id": "hu_fesztival_rendezveny",
      "group": "magyarorszag",
      "topicTag": "festival_hu",
      "style": "concrete",
      "prompt": "Magyar fesztivál",
      "hint": "Pl. nyári zenei fesztivál, gasztrofesztivál, népszokás vagy városi rendezvény",
      "person": false,
      "wikiHints": [
        "fesztival",
        "zenei fesztival",
        "magyarorszag fesztivaljai",
        "vasar",
        "rendezveny",
        "karneval",
        "napok"
      ],
      "tiers": {
        "1": "Sziget|Balaton Sound|VOLT|Strand Fesztivál|EFOTT|Busójárás|Debreceni Virágkarnevál",
        "2": "Campus Fesztivál|FEZEN|Fishing on Orfű|Művészetek Völgye|SZIN|Bankito|Kolorádó|Ozora",
        "3": "VeszprémFest|Paloznaki Jazzpiknik|Budapest Pride|Borbál|Egri Bikavér Ünnep|Szegedi Szabadtéri Játékok|Miskolci Kocsonyafesztivál",
        "4": "Békéscsabai Kolbászfesztivál|Bajai Halfőző Fesztivál|Tokaji Szüreti Napok|Hollókői Húsvét|Matyóföldi Népművészeti Fesztivál|Tihanyi Levendula Fesztivál|Gyulai Várszínház",
        "5": "Savaria Történelmi Karnevál|Pécsi Zsolnay Fényfesztivál|Szentendrei Nyár|Visegrádi Palotajátékok|Kőszegi Ostromnapok|Baji Szüreti Napok|Soproni Ünnepi Hetek|Kaposvári Mézesfesztivál",
        "6": "Szent György-napi kihajtás|Hortobágyi Hídivásár|Csángó Fesztivál|Fekete Zaj|UbikEklektik|Gombaszög|Tusványos|Double Rise|Méra|Ördögkatlan",
        "7": "Bátaszéki Bornapok|Kiskőrösi Szüreti Napok|Kunsági Borfesztivál|Hajós Pincefesztivál|Villányi Rozé Fesztivál|Szekszárdi Szüreti Napok|Badacsonyi Borhetek|Balatonfüredi Anna-bál|Anna-bál|Mohácsi Sokác|Budapesti Tavaszi Fesztivál|CAFe Budapest|Design Hét|Könyvhét|Könyvfesztivál|Múzeumok Éjszakája|Kutatók Éjszakája|Állatkertek Éjszakája|Csokoládé Fesztivál|Szilvanapok|Tökfesztivál|Gesztenyefesztivál|Mézeskalács Fesztivál"
      },
      "aliases": {
        "sziget fesztival": "Sziget",
        "volt fesztival": "VOLT",
        "strand": "Strand Fesztivál",
        "campus": "Campus Fesztivál",
        "szin": "SZIN",
        "fishing": "Fishing on Orfű",
        "kapolcs": "Művészetek Völgye",
        "kolbaszfesztival": "Békéscsabai Kolbászfesztivál",
        "kocsonyafesztival": "Miskolci Kocsonyafesztivál",
        "viragkarneval": "Debreceni Virágkarnevál",
        "bánkitó": "Bankito",
        "bankito fesztival": "Bankito"
      }
    },
    {
      "id": "kr3_hu_budapesti_hid_alagut",
      "group": "magyarorszag",
      "topicTag": "budapest",
      "style": "concrete",
      "prompt": "Budapesti híd",
      "hint": "Pl. Margit híd, Budai Vár-alagút",
      "person": false,
      "wikiHints": [
        "budapesti hidak",
        "margit híd",
        "budai vár-alagút",
        "rakpart"
      ],
      "enWikiHints": [
        "bridges of budapest",
        "margaret bridge",
        "chain bridge budapest"
      ],
      "tiers": {
        "1": "Széchenyi lánchíd|Margit híd|Erzsébet híd|Szabadság híd|Petőfi híd|Rákóczi híd|Árpád híd|Megyeri híd|Budai Vár-alagút|Belgrád rakpart",
        "2": "Újpesti vasúti híd|Összekötő vasúti híd|K-híd|Hajógyári-szigeti híd|Kvassay híd|Gubacsi híd|Csepeli kikötő|Vigadó téri hajóállomás|Batthyány téri kikötő|Jane Haining rakpart",
        "3": "Carl Lutz rakpart|Id. Antall József rakpart|Salkaházi Sára rakpart|Friedrich Born rakpart|Sztehlo Gábor rakpart|Angelo Rotta rakpart|Raoul Wallenberg rakpart|Slachta Margit rakpart|Pázmány Péter rakpart|Műegyetem rakpart",
        "4": "Kossuth téri hajóállomás|Jászai Mari téri hajóállomás|Margitszigeti kikötő|Kopaszi-gáti kikötő|Római-parti kikötő|Újpesti rakpart|Budaörsi aluljáró|Clark Ádám téri aluljáró|Blaha Lujza téri aluljáró|Astoria aluljáró",
        "5": "Nyugati téri felüljáró|Keleti téri|Déli pályaudvari|Népligeti felüljáró|Hegyalja úti|Budaörsi úti|M0-s híd|Deák Ferenc híd|Hárosi híd|Lágymányosi híd",
        "6": "Duna-part|Pesti alsó rakpart|Budai alsó rakpart|Bem rakpart|Fő utca|Sztehlo rakpart|Árpád fejedelem útja|Soroksári út|Váci út|Kerepesi út",
        "7": "Óbudai-szigeti gyalogoshíd|Csillaghegyi|Békásmegyeri|Budakalászi|Szentendrei|Váci|Dunakeszi|Ráckevei|Tököli|Szigetszentmiklósi"
      }
    },
    {
      "id": "kr2_hu_rockzenekar",
      "group": "magyarorszag",
      "topicTag": "rockzene",
      "style": "concrete",
      "prompt": "Magyar rockzenekar",
      "hint": "A magyar rock- és metálzene legendái és mai bandái.",
      "person": false,
      "wikiHints": [
        "magyar rockzenekar",
        "metálzenekar",
        "tankcsapda",
        "omega"
      ],
      "enWikiHints": [
        "hungarian rock band",
        "hungarian metal band"
      ],
      "tiers": {
        "1": "Omega|P. Mobil|LGT|Edda Művek|Tankcsapda|Bikini|Kispál és a Borz|Republic|Pokolgép|Ossian",
        "2": "Beatrice|Piramis|Skorpió|Karthago|Hobo Blues Band|Illés|Metro|Neoton Família|Lord|Mobilmánia",
        "3": "Kiscsillag|Quimby|30Y|Vad Fruttik|Hiperkarma|Csaknekedkislány|Esti Kornél|Ivan & The Parazol|AWS|Leander Kills",
        "4": "Road|Alvin és a Mókusok|Depresszió|Apey & the Pea|Lazarvs|Thy Catafalque|Dalriada|Subscribe|Ektomorf|Moby Dick",
        "5": "Auróra|CPg|Vágtázó Halottkémek|Európa Kiadó|Trabant|Balaton|Kontroll Csoport|Neurotic|Kex|Syrius",
        "6": "Mini|Taurus|P. Box|Dinamit|East|Solaris|After Crying|KFT|Első Emelet|Pa-Dö-Dő",
        "7": "Kalapács|Wisdom|Omen|Akela|Kárpátia|Ismerős Arcok|Bëlga|Rózsaszín Pitbull|HétköznaPICSAlódások|Prosectura"
      },
      "aliases": {
        "edda": "Edda Művek",
        "p mobil": "P. Mobil",
        "hbb": "Hobo Blues Band",
        "kispal": "Kispál és a Borz"
      }
    },
    {
      "id": "hu_sportolo",
      "group": "magyarorszag",
      "topicTag": "sport",
      "style": "concrete",
      "prompt": "Magyar sportoló",
      "hint": "Pl. olimpiai bajnok, focista vagy világbajnok",
      "person": true,
      "wikiHints": [
        "magyar sport",
        "olimpiai bajnok",
        "magyar olimpikon",
        "vilagbajnok",
        "europa-bajnok",
        "magyar labdarugo",
        "magyar uszo",
        "magyar vivo",
        "magyar kajak",
        "magyar kenu",
        "magyar atleta",
        "magyar valogatott",
        "sportolo"
      ],
      "tiers": {
        "1": "Puskás Ferenc|Hosszú Katinka|Szoboszlai Dominik|Egerszegi Krisztina|Milák Kristóf",
        "2": "Dzsudzsák Balázs|Gera Zoltán|Király Gábor|Cseh László|Gyurta Dániel|Liu Shaolin Sándor|Liu Shaoang|Szilágyi Áron|Kovács Kokó István",
        "3": "Papp László|Hidegkuti Nándor|Kocsis Sándor|Bozsik József|Albert Flórián|Nyilasi Tibor|Törőcsik András|Détári Lajos|Darnyi Tamás|Kovács Ágnes|Kemény Dénes|Benedek Tibor|Kásás Tamás|Görbicz Anita|Nagy László",
        "4": "Keleti Ágnes|Berczik Zoltán|Kárpáti Rudolf|Gerevich Aladár|Balczó András|Török Ferenc|Polgár Judit|Portisch Lajos|Talmácsi Gábor|Michelisz Norbert|Babos Tímea|Fucsovics Márton|Marozsán Fábián|Gulácsi Péter|Orbán Willi|Sallai Roland|Varga Barnabás|Kerkez Milos",
        "5": "Kozák Danuta|Janics Natasa|Kovács Katalin|Kammerer Zoltán|Storcz Botond|Vajda Attila|Kőbán Rita|Varga Ádám|Kopasz Bálint|Rasovszky Kristóf|Kós Hubert|Risztov Éva|Kapás Boglárka|Verrasztó Evelyn|Berki Krisztián|Csollány Szilveszter|Magyar Zoltán|Ónodi Henrietta|Nagy Tímea|Szász Emese",
        "6": "Siklósi Gergely|Koch Máté|Andrásfi Tibor|Márton Viviana|Gulyás Michelle|Major Veronika|Pars Krisztián|Halász Bence|Németh Miklós|Kulcsár Győző|Fenyvesi Csaba|Schmitt Pál|Rejtő Ildikó|Tordasi Ildikó|Növényi Norbert|Farkas Péter|Majoros István|Lőrincz Tamás|Lőrincz Viktor|Bácsi Péter|Kalmár Jenő|Czibor Zoltán|Grosics Gyula|Buzánszky Jenő",
        "7": "Hajós Alfréd|Mező Ferenc|Csik Ferenc|Bárány István|Elek Ilona|Kabos Endre|Petschauer Attila|Fuchs Jenő|Jekelfalussy Piller György|Németh Angéla|Balogh Gábor|Mizsér Attila|Fábián László|Martinek János|Király Ede|Regőczy Krisztina|Sallay András|Sebestyén Júlia|Kovács Pál|Berczelly Tibor|Kárpáti György|Gyarmati Dezső|Faragó Tamás|Szívós István|Varga Dénes|Varga Dániel|Kiss Gergely|Biros Péter|Szécsi Zoltán|Pálinger Katalin|Siti Beáta|Radulovics Bojana|Klujber Katrin|Fazekas Nándor|Mikler Roland|Bánhidi Bence"
      },
      "aliases": {
        "puskas": "Puskás Ferenc",
        "ocsi": "Puskás Ferenc",
        "hosszu katinka": "Hosszú Katinka",
        "szoboszlai": "Szoboszlai Dominik",
        "egerszegi": "Egerszegi Krisztina",
        "milak": "Milák Kristóf",
        "koko": "Kovács Kokó István",
        "kovacs istvan": "Kovács Kokó István",
        "polgar judit": "Polgár Judit",
        "talma": "Talmácsi Gábor",
        "kasas": "Kásás Tamás",
        "benedek": "Benedek Tibor",
        "szilagyi aron": "Szilágyi Áron",
        "dzsudzsak": "Dzsudzsák Balázs"
      }
    },
    {
      "id": "kr2_hu_radio_tv_csatorna",
      "group": "magyarorszag",
      "topicTag": "m_dia",
      "style": "concrete",
      "prompt": "Magyar tévé- vagy rádiócsatorna",
      "hint": "Közszolgálati és kereskedelmi csatornák, régi és új adók.",
      "person": false,
      "wikiHints": [
        "magyar tévécsatorna",
        "rádiócsatorna",
        "rtl",
        "tv2"
      ],
      "enWikiHints": [
        "hungarian television channel",
        "radio station hungary"
      ],
      "tiers": {
        "1": "RTL|TV2|M1|M2|Duna|Duna World|M4 Sport|Petőfi Rádió|Kossuth Rádió|Bartók Rádió",
        "2": "Hír TV|ATV|Sláger Rádió|Danubius Rádió|Class FM|Rádió 1|Retro Rádió|Sláger FM|Klubrádió|InfoRádió",
        "3": "SuperTV2|Cool TV|Film+|RTL Kettő|RTL Három|Mozi+|Jocky TV|Izaura TV|Zenebutik|Fem3",
        "4": "Spektrum|TV Paprika|Minimax|M2 Petőfi|M5|Duna TV|Echo TV|Karc FM|Hír FM|Tilos Rádió",
        "5": "Jazzy Rádió|Lánchíd Rádió|Magyar Katolikus Rádió|Trend FM|Base FM|Rádió Café|Juventus Rádió|Best FM|Rádió Antritt|Sztár FM",
        "6": "Viasat 3|Viasat 6|Viasat 2|AXN|Story4|Story5|Galaxy4|Match4|Spíler1|Spíler2",
        "7": "Sport1|Sport2|Digi Sport|SportM|Sorozat+|RTL Gold|Moziverzum|Prime|LiChi TV|Kossuth"
      },
      "aliases": {
        "rtl klub": "RTL",
        "petofi radio": "Petőfi Rádió",
        "kossuth radio": "Kossuth Rádió",
        "inforadio": "InfoRádió"
      }
    },
    {
      "id": "kr_hu_gyogyfurdo",
      "group": "magyarorszag",
      "topicTag": "hu_thermal_bath",
      "style": "concrete",
      "prompt": "Magyar gyógyfürdő vagy strand",
      "hint": "Pl. Széchenyi fürdő, Gellért, Rudas, Hévízi-tó, Hungarospa vagy Barlangfürdő",
      "person": false,
      "wikiHints": [
        "gyogyfurdo",
        "furdo",
        "strand",
        "elmenyfurdo",
        "magyarorszag"
      ],
      "enWikiHints": [],
      "tiers": {
        "1": "Széchenyi gyógyfürdő|Gellért gyógyfürdő|Rudas gyógyfürdő|Lukács gyógyfürdő|Hévízi gyógyfürdő|Hungarospa Hajdúszoboszló|Miskolctapolcai Barlangfürdő|Egerszalóki Sódomb",
        "2": "Király gyógyfürdő|Dandár gyógyfürdő|Paskál gyógyfürdő|Dagály strandfürdő|Palatinus strandfürdő|Aquaworld Budapest|Római strandfürdő|Sárvári Gyógy- és Wellnessfürdő|Zalakarosi Fürdő|Bükfürdő Thermal",
        "3": "Gyulai Várfürdő|Harkányi Gyógyfürdő|Demjéni Termál Völgy|Zsóry Gyógyfürdő|Egri Termálfürdő|Orosháza-Gyopárosfürdő|Makói Hagymatikum|Napfényfürdő Aquapolis Szeged|Aquaticum Debrecen|Rába Quelle Győr",
        "4": "Kehida Termál|Lenti Termálfürdő|Igal Gyógyfürdő|Csiszta Fürdő|Cserkeszőlői Fürdő|Berekfürdői Gyógyfürdő|Szelestei Fürdő|Mesteri Termál|Pápai Várkertfürdő|Komáromi Brigetio Gyógyfürdő",
        "5": "Tatai Fényes Fürdő|Leányfalui Termálfürdő|Visegrádi Lepence|Gödöllői Strand|Kiskőrösi Rónaszéki Fürdő|Tiszakécskei Barack Thermal|Kiskunmajsai Jonathermál|Szentesi Fürdő|Békéscsabai Árpád Fürdő|Gyomaendrődi Liget Fürdő",
        "6": "Szarvasi Szent Klára Gyógyfürdő|Karcagi Akácliget|Mezőtúri Városi Strand|Tiszafüredi Termálfürdő|Kisvárdai Várfürdő|Vásárosnaményi Szilva Termál|Nyíregyháza-Sóstó Aquarius|Mátészalkai Strand|Fehérgyarmati Fürdő|Hajdúnánási Gyógyfürdő",
        "7": "Balmazújvárosi Kamilla Gyógyfürdő|Hajdúböszörményi Bocskai Fürdő|Nádudvari Fürdő|Püspökladányi Sárrét Kincse|Berettyóújfalui Bihar Termál|Kaba Fürdő|Szolnoki Liget Termál|Martfűi Termál|Bősi Fürdő|Békés Strand|Szeghalmi Fürdő|Tóalmási Szent András|Ceglédi Gyógyfürdő|Nagykőrösi Strand|Ráckevei Aqua Land|Pesterzsébeti Gyógyfürdő|Csillaghegyi Árpád Forrásfürdő|Csepeli Strand|Újpesti Uszoda|Kőbányai Uszoda|Törökbálinti Strand|Gárdonyi Agárdi Gyógyfürdő|Velence Spa|Székesfehérvári Árpád Fürdő|Kaposvári Virágfürdő|Szigetvári Gyógyfürdő|Pécsi Hullámfürdő|Siklósi Thermal Spa|Bonyhádi Strand|Tamási Termálfürdő|Dombóvár-Gunaras|Celldömölki Vulkán Gyógyfürdő|Szombathelyi Fedett Uszoda|Kőszegi Strand|Soproni Tómalom|Balfi Gyógyfürdő|Hegykői Termálfürdő|Mosonmagyaróvári Flexum Thermal|Kapuvári Flóra Termál|Csornai Termál|Zalagerszegi AquaCity|Bázakerettyei Strand|Nagykanizsai Uszoda"
      },
      "aliases": {
        "szechenyi": "Széchenyi gyógyfürdő",
        "gellert": "Gellért gyógyfürdő",
        "rudas": "Rudas gyógyfürdő",
        "lukacs": "Lukács gyógyfürdő",
        "palatinus": "Palatinus strandfürdő",
        "hungarospa": "Hungarospa Hajdúszoboszló",
        "barlangfurdo": "Miskolctapolcai Barlangfürdő",
        "hagymatikum": "Makói Hagymatikum",
        "aquapolis": "Napfényfürdő Aquapolis Szeged",
        "aquaticum": "Aquaticum Debrecen",
        "bukfurdo": "Bükfürdő Thermal"
      }
    },
    {
      "id": "hu_mese",
      "group": "magyarorszag",
      "topicTag": "cartoon",
      "style": "concrete",
      "prompt": "Magyar rajzfilm vagy mesefigura",
      "hint": "Pl. klasszikus magyar mese, bábfigura vagy rajzfilmhős",
      "person": false,
      "wikiHints": [
        "magyar rajzfilm",
        "babszinhaz",
        "babfilm",
        "mesefigura",
        "mesehos",
        "gyermekmusor",
        "rajzfilmsorozat",
        "animacios sorozat",
        "magyar nepmese",
        "kitalalt szereplo"
      ],
      "tiers": {
        "1": "Vuk|Pom Pom|Süsü|Magyar népmesék|Mézga család|Dr. Bubó|Kockásfülű nyúl",
        "2": "Frakk|Mazsola|Tádé|Vízipók|Mirr-Murr|Futrinka utca|Mekk Elek|A nagy ho-ho-horgász|Macskafogó|Grabowski",
        "3": "Picur|Gombóc Artúr|Radírpok|Festéktüsszentő Hapci Benő|Órabér|Kukori|Kotkoda|Sebaj Tóbiás|Lúdas Matyi|Szaffi|János vitéz|Kérem a következőt!|Mézga Aladár|Blöki|Mz/x",
        "4": "Bóbita|Tévé Maci|Zsebtévé|Hakapeszi Maki|Móka Miki|Cicavízió|Oriza-Triznyák|Csukás|Bálint|Misi Mókus|Kippkopp|Bogyó és Babóca|Lengemesék|Világszép Nádszálkisasszony|Fehérlófia|Döbrögi",
        "5": "Karak|Tás|Cili|Márton|Lukk|Lukrécia|Szerénke|Károly bácsi|Kriszta|Paula|Géza|Máris szomszéd|Hufnágel Pisti|Ursula nővér|Ternovszky|Safranek|Teufel|Lusta Dick|Főnök|Torzonborz|Sárkány",
        "6": "Zizi|Boribon|Maszat|Panni|Babóca|Bogyó|Füles|Trombi|Gusztáv|Kíváncsi Fáncsi|Dömötör|Tóbiás|Balambér|Csiribiri|A legkisebb ugrifüles|Ugrifüles|Tüskehátú|Mikrobi|Pityke őrmester|Leo és Fred|Vili, a veréb|Daliás idők|Nyócker|Kojot négy lelke",
        "7": "Bim-Bam|Cimbi|Varjúdombi mesék|Az erdő kapitánya|Zéro|Dínó|Kicsi gesztenye|Pannónia|Makk Marci|Trombi és a Tűzmanó|Öreg néne őzikéje|A kiskakas gyémánt félkrajcárja|Kiskakas|Király kis Miklós|Piroska|Fanyűvő|Vasgyúró|Kőmorzsoló|Hétszűnyű Kapanyányimonyók|Hétfejű sárkány|Csipike|Pöttyös Panni|Manógyár|Királyfi|Kék egér|Zöld egér|Békakirály|Róka koma|Mese a pórul járt rókáról|Varázsceruza"
      },
      "aliases": {
        "mezga": "Mézga család",
        "bubo": "Dr. Bubó",
        "kockasfulu": "Kockásfülű nyúl",
        "hohohoho": "A nagy ho-ho-horgász",
        "nagy ho-ho-horgasz": "A nagy ho-ho-horgász",
        "gomboc artur": "Gombóc Artúr",
        "tv maci": "Tévé Maci",
        "vizipok": "Vízipók",
        "vizipok csodapok": "Vízipók",
        "ludas matyi": "Lúdas Matyi",
        "bogyo es baboca": "Bogyó és Babóca",
        "susu": "Süsü",
        "susu a sarkany": "Süsü",
        "frakk a macskak reme": "Frakk",
        "mzx": "Mz/x",
        "misi mokus": "Misi Mókus",
        "ugrifules": "A legkisebb ugrifüles",
        "pityke": "Pityke őrmester"
      }
    },
    {
      "id": "kr3_hu_magyar_bevasarlokozpont",
      "group": "magyarorszag",
      "topicTag": "budapest",
      "style": "concrete",
      "prompt": "Magyarországi pláza vagy bevásárlóközpont",
      "hint": "Pl. Westend, Arena Mall, Nagyvásárcsarnok",
      "person": false,
      "wikiHints": [
        "budapesti bevásárlóközpontok listája",
        "magyarországi piacok",
        "vásárcsarnokok budapesten",
        "vidéki plázák magyarországon"
      ],
      "enWikiHints": [
        "shopping malls in budapest",
        "central market hall, budapest",
        "westend city center"
      ],
      "tiers": {
        "1": "Westend|Arena Mall|Nagyvásárcsarnok|Allee|Mammut|MOM Park|Corvin Plaza|Duna Plaza|Árkád|Pólus Center",
        "2": "Campona|Savoya Park|KÖKI Terminál|Etele Plaza|Lurdy Ház|Europark|Shopmark|Sugár|Fény utcai piac|Lehel Csarnok",
        "3": "Rákóczi téri vásárcsarnok|Klauzál téri vásárcsarnok|Hunyadi téri vásárcsarnok|Hold utcai piac|Ecseri piac|Kínaipiac|Józsefvárosi piac|Budaörsi Outlet|Premier Outlet|Biatorbágy Outlet",
        "4": "Győr Árkád|Szeged Árkád|Pécs Árkád|Debrecen Fórum|Debrecen Plaza|Nyíregyháza Korzó|Miskolc Plaza|Székesfehérvár Alba Plaza|Veszprém Balaton Plaza|Sopron Plaza",
        "5": "Kecskemét Malom Központ|Szolnok Plaza|Békéscsaba Csaba Center|Kaposvár Plaza|Zala Plaza|Nagykanizsa Kanizsa Centrum|Eger Agria Park|Salgótarján Plaza|Tatabánya Vértes Center|Érd Stop Shop",
        "6": "Gobuda Mall|AsiaCenter|Eleven Center|Hegyvidék Központ|Buda Center|Pólus|Récsei Center|Új Udvar|Csepel Plaza|Szigetszentmiklós Auchan",
        "7": "Váci utcai sétálóutca|Csarnok tér|Bosnyák téri piac|Újpesti piac|Kispesti piac|Csepeli piac|Soroksári piac|Pestszentlőrinci piac|Kelenföldi piac|Római-parti piac"
      }
    },
    {
      "id": "hu_oshonos_allat",
      "group": "magyarorszag",
      "topicTag": "animal",
      "style": "concrete",
      "prompt": "Magyar kutyafajta vagy őshonos állat",
      "hint": "Pl. hagyományos magyar háziállatfajta vagy a 9 magyar kutyafajta egyike",
      "person": false,
      "harder": true,
      "wikiHints": [
        "magyar kutyafajta",
        "oshonos",
        "magyar szurke",
        "mangalica",
        "magyar lofajta",
        "racka",
        "hungarikum"
      ],
      "tiers": {
        "1": "Puli|Magyar vizsla|Komondor|Kuvasz|Mangalica",
        "2": "Magyar szürke szarvasmarha|Pumi|Mudi|Racka juh|Magyar agár",
        "3": "Erdélyi kopó|Drótszőrű magyar vizsla|Nonius|Lipicai|Shagya-arab|Gidrán",
        "4": "Kisbéri félvér|Furioso-North Star|Hucul|Muraközi ló|Cikta juh|Cigája|Házi bivaly",
        "5": "Erdélyi kopasznyakú tyúk|Sárga magyar tyúk|Fehér magyar tyúk|Kendermagos magyar tyúk|Fodrostollú magyar lúd|Rézpulyka|Bronzpulyka",
        "6": "Magyar tarka|Magyar óriás nyúl|Magyar parlagi kecske|Magyar parlagi szamár|Magyar kacsa|Magyar gyöngytyúk|Magyar pávagalamb",
        "7": "Kárpáti borzderes|Szőke mangalica|Fecskehasú mangalica|Vörös mangalica|Hortobágyi racka|Gyimesi racka|Fekete racka|Fehér racka|Budapesti magasröptű keringő|Szegedi magasröptű keringő|Debreceni pergő|Kiskunfélegyházi keringő|Komáromi bukó|Magyar begyes|Magyar csirkegalamb"
      },
      "aliases": {
        "vizsla": "Magyar vizsla",
        "szurkemarha": "Magyar szürke szarvasmarha",
        "racka": "Racka juh",
        "agar": "Magyar agár",
        "kopo": "Erdélyi kopó",
        "kopasznyaku tyuk": "Erdélyi kopasznyakú tyúk"
      }
    },
    {
      "id": "hu_magyar_csoki_nasi",
      "group": "magyarorszag",
      "topicTag": "sweet_hu",
      "style": "concrete",
      "prompt": "Klasszikus magyar csoki vagy nasi",
      "hint": "Pl. bolti csoki, keksz, cukorka, nápolyi vagy sós rágcsa",
      "person": false,
      "basic": true,
      "wikiHints": [
        "edesseg",
        "csokolade",
        "nasi",
        "keksz",
        "chips",
        "cukorka",
        "magyar marka",
        "desszert",
        "szelet"
      ],
      "tiers": {
        "1": "Túró Rudi|Balaton szelet|Sport szelet|Pilóta keksz|Negro|Boci csoki|Dunakavics",
        "2": "Tibi csoki|Duna szelet|Szamba|Mogyi|Pöttyös|Kakas nyalóka|Zizis|Francia drazsé|Pöttyös Guru",
        "3": "Melba|Párizsi kocka|Bohóc szelet|Kapucíner|Epres|Százszorszép|Mignon|Vadgesztenye|Nugát|Győri Édes|Albert keksz|Háztartási keksz",
        "4": "Macskanyelv|Konyakmeggy|Krakeler|Dianás cukor|Selyemcukor|Vajkaramella|Törökméz|Medvecukor|Frutti|Zselés szaloncukor|Szaloncukor|Télifagyi",
        "5": "Vaníliás karika|Tévedés|Néró|Isler|Zizi|Crunchy|Chio|Ropi|Nógrádi ropi|Sajtos tallér|Sós pálcika|Perec|Puffasztott rizs",
        "6": "Mese sajt|Kojak nyalóka|Maci kávé|Bambusz|Stühmer|Szamos marcipán|Rózsa marcipán|Szerencsi csoki|Melódia|Vadász csoki|Pillecukor|Lúdláb",
        "7": "Dénes|Eszkimó|Gesztenye Marci|Csokis banán|Limonádé cukor|Málnás cukor|Fodros|Rózsa keksz|Korona ostya|Nápolyi|Kókuszgolyó|Kókuszrúd|Raffaello|Pez|Sport|Balaton Bumm|Piros Mogyorós|Eti|Cica csoki|Katicabogár csoki|Sztár ostya|Zebra keksz"
      },
      "aliases": {
        "turo rudi": "Túró Rudi",
        "balaton": "Balaton szelet",
        "sport": "Sport szelet",
        "pilota": "Pilóta keksz",
        "boci": "Boci csoki",
        "tibi": "Tibi csoki",
        "gyori edes": "Győri Édes",
        "piros mogyoros": "Piros Mogyorós",
        "nogradi ropi": "Nógrádi ropi",
        "francia drazse": "Francia drazsé",
        "telifagyi": "Télifagyi"
      }
    },
    {
      "id": "hu_etel",
      "group": "magyarorszag",
      "topicTag": "food",
      "style": "concrete",
      "prompt": "Magyar étel vagy sütemény",
      "hint": "Pl. egy klasszikus leves, főétel vagy desszert",
      "person": false,
      "wikiHints": [
        "magyar konyha",
        "etel",
        "etelek",
        "sutemeny",
        "desszert",
        "leves",
        "foetel",
        "gasztronomia",
        "teszta",
        "torta",
        "pekaru",
        "hungarikum"
      ],
      "tiers": {
        "1": "Gulyásleves|Lángos|Töltött káposzta|Paprikás csirke|Pörkölt|Palacsinta|Halászlé",
        "2": "Túrós csusza|Lecsó|Rántott hús|Kürtőskalács|Dobostorta|Somlói galuska|Húsleves|Babgulyás",
        "3": "Töltött paprika|Rakott krumpli|Krumplis tészta|Hortobágyi palacsinta|Székelykáposzta|Pogácsa|Mákos guba|Bejgli|Krémes|Rétes|Tökfőzelék|Bableves",
        "4": "Brassói aprópecsenye|Csirkepaprikás|Vadas|Főzelék|Kovászos uborka|Gundel palacsinta|Eszterházy torta|Zserbó|Aranygaluska|Madártej|Túrógombóc|Slambuc|Harcsapaprikás|Újházy tyúkhúsleves|Jókai bableves",
        "5": "Tojásos nokedli|Sztrapacska|Töltött tojás|Kocsonya|Hurka|Kolbász|Fasírt|Rákóczi túrós|Rigó Jancsi|Képviselőfánk|Piskótatekercs|Laskaleves|Palócleves|Korhelyleves|Tárkonyos raguleves",
        "6": "Cigánypecsenye|Bakonyi sertésborda|Óvári szelet|Mátrai borzaska|Tűzdelt vaddisznó|Káposztás tészta|Grízes tészta|Dödölle|Prósza|Tócsni|Lángolt kolbász|Tepertő|Disznótoros|Pozsonyi kifli|Flódni|Mézes krémes|Hókifli|Barátfüle|Derelye",
        "7": "Öhöm|Hajdinakása|Káposztás cvekedli|Gánica|Kukoricamálé|Görhe|Sterc|Puliszka|Vargabéles|Bőgős rétes|Máglyarakás|Csöröge fánk|Kossuth kifli|Sacher torta|Lúdláb torta|Isler|Linzer|Sajtos roló|Stefánia vagdalt|Svédgomba|Sárgatúró|Lakodalmas kalács|Bácskai rizseshús|Tarhonyás hús|Körömpörkölt|Pacalpörkölt|Velős pirítós|Zúzapörkölt|Köménymagos leves|Tojásleves|Rántott sajt|Szilvás gombóc|Túró Rudi|Pöttyös|Tejbegríz|Rakott kel|Paprikás krumpli|Túrós palacsinta|Lekváros bukta|Kakaós csiga"
      },
      "aliases": {
        "gulyas": "Gulyásleves",
        "csirkepaprikas": "Paprikás csirke",
        "hortobagyi": "Hortobágyi palacsinta",
        "somloi": "Somlói galuska",
        "dobos": "Dobostorta",
        "koviubi": "Kovászos uborka",
        "rakottkrumpli": "Rakott krumpli",
        "rantotthus": "Rántott hús",
        "rantott sajt": "Rántott sajt",
        "brassoi": "Brassói aprópecsenye",
        "kremes": "Krémes",
        "ludlab": "Lúdláb torta",
        "cvekedli": "Káposztás cvekedli",
        "szilvasgomboc": "Szilvás gombóc",
        "macok": "Tócsni",
        "lapcsanka": "Tócsni"
      }
    },
    {
      "id": "kr2_hu_magyar_film",
      "group": "magyarorszag",
      "topicTag": "magyar_film",
      "style": "concrete",
      "prompt": "Ismert magyar film",
      "hint": "Klasszikus és kortárs magyar filmalkotások.",
      "person": false,
      "wikiHints": [
        "magyar film",
        "mephisto",
        "saul fia",
        "a tanú"
      ],
      "enWikiHints": [
        "hungarian film"
      ],
      "tiers": {
        "1": "A tanú|Mephisto|Saul fia|Testről és lélekről|Indul a bakterház|Csinibaba|Üvegtigris|Valami Amerika|Kincsem|Macskafogó",
        "2": "Hyppolit, a lakáj|Meseautó|Körhinta|Szegénylegények|Csillagosok, katonák|Szerelem|A tizedes meg a többiek|Egri csillagok|Kőszívű ember fiai|A Pál utcai fiúk",
        "3": "Eldorádó|Moszkva tér|Kontroll|Magyar vándor|Csak szex és más semmi|Szabadság, szerelem|Liza, a rókatündér|Fehér isten|VAN valami furcsa és megmagyarázhatatlan|Rossz versek",
        "4": "A Viszkis|BÚÉK|Drakulics elvtárs|Toxikoma|Nagykarácsony|Blokád|Hadik|Semmelweis|Most vagy soha!|Fekete pont",
        "5": "Sátántangó|Werckmeister harmóniák|A torinói ló|Taxidermia|Hukkle|Iszka utazása|Magyarázat mindenre|Felkészülés meghatározatlan ideig tartó együttlétre|Külön falka|Zanox",
        "6": "Roncsfilm|Zimmer Feri|Sose halunk meg|A miniszter félrelép|Tímár Péter: Csinibaba|Állítsátok meg Terézanyut!|Lora|Isteni műszak|Kút|1945",
        "7": "Bacsó: A tanú|Jancsó: Szegénylegények|Fábri: Ötödik pecsét|Az ötödik pecsét|Makk: Szerelem|Redl ezredes|Hanussen|Napfény íze|Bizalom|Csajok"
      },
      "aliases": {
        "a tanu": "A tanú",
        "uvegtigris": "Üvegtigris",
        "satantango": "Sátántangó",
        "testrol es lelekrol": "Testről és lélekről"
      }
    },
    {
      "id": "hu_bolt_lanc",
      "group": "magyarorszag",
      "topicTag": "shop",
      "style": "concrete",
      "prompt": "Magyarországi bolt vagy drogéria",
      "hint": "Pl. élelmiszerbolt, diszkontlánc, drogéria vagy műszaki áruház",
      "person": false,
      "basic": true,
      "wikiHints": [
        "szupermarket",
        "hipermarket",
        "diszkont",
        "drogeria",
        "uzletlanc",
        "kiskereskedelmi",
        "aruhazlanc",
        "bolt"
      ],
      "tiers": {
        "1": "Lidl|Aldi|Tesco|Spar|Penny|CBA",
        "2": "Auchan|Coop|Reál|Rossmann|DM|IKEA|Obi|MediaMarkt",
        "3": "Interspar|Príma|Müller|Decathlon|Praktiker|Bauhaus|JYSK|Pepco|Kik|H&M",
        "4": "Mömax|XXXLutz|Euronics|Alza|Libri|Líra|Hálózati Diszkont|EcoFamily|Hervis|Intersport|Deichmann|CCC",
        "5": "G-Roby|Kifli|Wolt Market|Roni ABC|Manna ABC|Plus Market|Sinsay|Reserved|Cropp|House|New Yorker|C&A|Zara|Pull&Bear",
        "6": "Bershka|Stradivarius|Orsay|Takko|Ernsting's Family|Tedi|Action|Fressnapf|Diego|RS Bútor|Kika|Ofotért|Vision Express|Bookline|Alexandra",
        "7": "Benu|Alma Gyógyszertár|Pingvin Patika|Lipóti Pékség|Albán pékség|Zebra ABC|Duna Market|Míves Bolt|Pátria Papír|Régió Játék|Galaxy Játék|Müller Drogéria|Marionnaud|Douglas|Notino|About You|Zalando|eMAG|Aqua|PCX|iStyle|iCentre|Playersroom|Foot Locker|Sizeer|Heavy Tools|Budmil|Devergo"
      },
      "aliases": {
        "penny market": "Penny",
        "dm drogerie": "DM",
        "media markt": "MediaMarkt",
        "ecofamily": "EcoFamily",
        "xxxlutz": "XXXLutz",
        "kifli hu": "Kifli",
        "lipoti": "Lipóti Pékség",
        "emag": "eMAG"
      }
    },
    {
      "id": "hu_easy_tipikus_magyar_reggeli_vagy_szen",
      "group": "magyarorszag",
      "topicTag": "food",
      "style": "concrete",
      "prompt": "Tipikus magyar reggeli vagy szendvicsfeltét",
      "hint": "Pl. olyan feltét vagy reggeli, amit szinte minden magyar hűtőben megtalálsz",
      "person": false,
      "wikiHints": [
        "magyar reggeli",
        "szendvicsfeltet",
        "felvagott",
        "kenyer",
        "vaj",
        "szalami"
      ],
      "enWikiHints": [],
      "tiers": {
        "1": "vaj|sajt|sonka|szalámi|kolbász|májkrém|tojásrántotta",
        "2": "parizer|tükörtojás|lekvár|méz|túró|kenőmájas|virsli",
        "3": "bundáskenyér|tepertőkrém|körözött|csabai kolbász|gyulai kolbász|téliszalámi|főtt tojás",
        "4": "lángos|kakaós csiga|túrós batyu|tejföl|töpörtyű|szalonna|hagymás tojás",
        "5": "zsíros kenyér|párizsi|disznósajt|hurka|lecsó|paprika|paradicsom|újhagyma",
        "6": "libazsír|kacsazsír|sajtkrém|tojáskrém|tonhalkrém|májgombóckrém|túró rudi|kifli",
        "7": "vadász|zalai felvágott|olasz felvágott|füstölt karaj|mangalicaszalonna|padlizsánkrém|ajvár|húskenyér"
      },
      "aliases": {
        "rántotta": "tojásrántotta",
        "bundás kenyér": "bundáskenyér",
        "zsíroskenyér": "zsíros kenyér",
        "tepertő": "töpörtyű",
        "téliszal": "téliszalámi"
      }
    },
    {
      "id": "hu_easy_tipikus_magyar_kifogas_ha_kesel",
      "group": "magyarorszag",
      "topicTag": "wordplay",
      "style": "creative",
      "prompt": "Tipikus magyar kifogás, ha késel",
      "hint": "Pl. klasszikus mondat, amit a forgalomra, a tömegközlekedésre vagy az időre fogsz",
      "person": false,
      "wikiHints": [
        "kifogas",
        "keses",
        "forgalom",
        "dugo",
        "bkk",
        "mav"
      ],
      "enWikiHints": [],
      "tiers": {
        "1": "dugó volt|késett a busz|késett a vonat|elaludtam|nem csörgött az ébresztő|lekéstem a buszt",
        "2": "lassú volt a forgalom|baleset volt az úton|lekéstem a villamost|elromlott a kocsi|defektet kaptam|nem volt parkolóhely",
        "3": "késett a metró|leállt a metró|útépítés volt|elterelés volt|hosszú volt a sor|beszorultam a liftbe",
        "4": "rosszul lettem|esett az eső|lefagyott a szélvédő|el kellett ugranom a boltba|elvesztettem a kulcsomat|nem találtam a cipőmet",
        "5": "késett a HÉV|nem indult az autó|lemerült a telefonom|elfelejtettem|eltévedtem|félreértettem az időpontot",
        "6": "beállt a körút|sztrájk volt|lekéstem a csatlakozást|lassú volt előttem a traktor|eltörött a cipőm sarka|ráöntöttem a kávét a pólómra",
        "7": "késve adták le a csomagot|szülői értekezlet volt|sorompót kaptam|áramkimaradás volt|a szomszéd feltartott|vissza kellett fordulnom a pénztárcámért"
      },
      "aliases": {
        "dugó": "dugó volt",
        "elkéstem a buszról": "lekéstem a buszt",
        "nincs parkoló": "nem volt parkolóhely",
        "rossz volt a kocsi": "elromlott a kocsi"
      }
    },
    {
      "id": "hu_easy_magyar_sorozat_amit_a_teveben_ad",
      "group": "magyarorszag",
      "topicTag": "film",
      "style": "concrete",
      "prompt": "Magyar sorozat, amit a tévében adnak vagy adtak",
      "hint": "Pl. régi vagy új magyar tévésorozat, amit szinte mindenki ismer",
      "person": false,
      "wikiHints": [
        "magyar sorozat",
        "tevesorozat",
        "baratok kozt",
        "szomszedok",
        "mi kis falunk",
        "aranyelet"
      ],
      "enWikiHints": [],
      "tiers": {
        "1": "Barátok közt|Szomszédok|A mi kis falunk|Jóban Rosszban|Aranyélet|Drága örökösök",
        "2": "Munkaügyek|Linda|Angyalbőrben|Família Kft.|Válótársak|Terápia",
        "3": "Mellékhatás|Keresztanyu|Korhatáros szerelem|Tóth János|A besúgó|A király",
        "4": "Tűzvonalban|Kisváros|Patika|Gálvölgyi Show|Fapad|Hacktion",
        "5": "Társas játék|Egynyári kaland|200 első randi|Oltári csajok|Mintaapák|Hotel Margaret",
        "6": "Szabadság tér 56|Bátrak földje|Doktor Balaton|Keresztapa|Pokoli rokonok|Sztárbox",
        "7": "Abigél|A Tenkes kapitánya|Kántor|Öregberény|Rizikó|Pasik|Tea|Csak színház és más semmi"
      },
      "aliases": {
        "mi kis falunk": "A mi kis falunk",
        "familia kft": "Família Kft.",
        "besúgó": "A besúgó",
        "tenkes kapitánya": "A Tenkes kapitánya"
      }
    },
    {
      "id": "hu_easy_dolog_vagy_hely_ami_egy_balatoni",
      "group": "magyarorszag",
      "topicTag": "travel",
      "style": "creative",
      "prompt": "Dolog vagy hely, ami egy balatoni nyaraláson kihagyhatatlan",
      "hint": "Pl. étel, tárgy, város vagy program a magyar tengernél",
      "person": false,
      "wikiHints": [
        "balaton",
        "nyaralas",
        "strand",
        "langos",
        "siofok",
        "tihany"
      ],
      "enWikiHints": [],
      "tiers": {
        "1": "lángos|strand|fagyi|Siófok|Tihany|naptej|fürdőruha",
        "2": "Balatonfüred|sült hekk|főtt kukorica|napozóágy|törölköző|vízibicikli|napszemüveg",
        "3": "Badacsony|Keszthely|komp|vitorlázás|gumimatrac|papucs|fröccs",
        "4": "Zamárdi|Balatonlelle|Révfülöp|Boglár|szúnyogriasztó|napernyő|büfé",
        "5": "Balaton Sound|Strand Fesztivál|Hévízi-tó|Szigliget|Tagore sétány|borospince|úszógumi",
        "6": "Tihanyi Apátság|Festetics-kastély|Balatonszemes|Balatonalmádi|Fonyód|Káli-medence|sup",
        "7": "Gömbkilátó|Bella Állatpark|Csobánc|Kis-Balaton|Balaton-felvidék|móló|stég|palacsinta"
      },
      "aliases": {
        "hekk": "sült hekk",
        "kukorica": "főtt kukorica",
        "füred": "Balatonfüred",
        "lelle": "Balatonlelle",
        "boglár": "Boglár"
      }
    },
    {
      "id": "hu_easy_hires_magyar_sportolo_akit_kulfo",
      "group": "magyarorszag",
      "topicTag": "sport",
      "style": "creative",
      "prompt": "Híres magyar sportoló, akit külföldön is ismernek",
      "hint": "Pl. világhírű magyar focista, úszó, kajakos vagy vívó",
      "person": true,
      "wikiHints": [
        "magyar sportolo",
        "puskas",
        "hosszu katinka",
        "szoboszlai",
        "egerszegi",
        "olimpiai bajnok"
      ],
      "enWikiHints": [
        "hungarian athlete",
        "puskas",
        "szoboszlai",
        "hosszu",
        "egerszegi"
      ],
      "tiers": {
        "1": "Puskás Ferenc|Hosszú Katinka|Szoboszlai Dominik|Egerszegi Krisztina|Milák Kristóf|Szilágyi Áron",
        "2": "Cseh László|Gyurta Dániel|Kásás Tamás|Benedek Tibor|Kovács Katalin|Kozák Danuta",
        "3": "Papp László|Darnyi Tamás|Kocsis Sándor|Hidegkuti Nándor|Gera Zoltán|Király Gábor",
        "4": "Kemény Dénes|Nagy László|Görbicz Anita|Balczó András|Kőbán Rita|Janics Natasa",
        "5": "Liu Shaolin Sándor|Liu Shaoang|Kopasz Bálint|Rasovszky Kristóf|Kós Hubert|Gulácsi Péter",
        "6": "Albert Flórián|Détári Lajos|Talmácsi Gábor|Michelisz Norbert|Fucsovics Márton|Babos Tímea",
        "7": "Polgár Judit|Czibor Zoltán|Bozsik József|Grosics Gyula|Keleti Ágnes|Kulcsár Győző|Kovács Ágnes"
      },
      "aliases": {
        "puskás": "Puskás Ferenc",
        "szoboszlai": "Szoboszlai Dominik",
        "egerszegi": "Egerszegi Krisztina",
        "iron lady": "Hosszú Katinka",
        "milák": "Milák Kristóf"
      }
    },
    {
      "id": "hu_easy_dolog_ami_a_magyar_csaladi_ebed",
      "group": "magyarorszag",
      "topicTag": "wordplay",
      "style": "creative",
      "prompt": "Dolog, ami a magyar családi ebéd után mindig elhangzik",
      "hint": "Pl. klasszikus mondat, amit a mama, apa vagy a vendég biztosan kimond ebéd után",
      "person": false,
      "wikiHints": [
        "magyar csaladi ebed",
        "vasarnapi ebed",
        "mama",
        "sutemeny",
        "kave"
      ],
      "enWikiHints": [],
      "tiers": {
        "1": "egyél még|kérsz még|finom volt|jóllaktam|csomagolok egy kicsit|lesz kávé",
        "2": "kértek sütit|szaladni kell a konyhába|majd elmosogatok|üres a poharad|egy kis pálinka|lepihenek egy kicsit",
        "3": "ez isteni lett|a mama ezt jobban csinálja|nagyon sokat főztem|mi legyen holnap|hol a távirányító|elindulunk lassan",
        "4": "aludj egyet|maradjatok még|nincs már hely|fáj a hasam|kicsit sós lett|a leves tökéletes volt",
        "5": "hozzál még egy tányért|tedd be a hűtőbe|hol a szalvéta|ne segíts elpakolni|majd a gyerekek elviszik|igyunk egyet",
        "6": "ki volt ma a soros|kapcsold be a meccset|ne siessetek|nézd meg az unokát|kicsit meleg van itt|nyisd ki az ablakot",
        "7": "ebbe se raktam sok sót|a receptet add meg|máskor is jöhettek|vigyetek a süteményből|a hús vajpuha|jó ez a bor"
      },
      "aliases": {
        "finom": "finom volt",
        "tele vagyok": "jóllaktam",
        "csomagolok": "csomagolok egy kicsit",
        "lesz kave": "lesz kávé"
      }
    },
    {
      "id": "hu_easy_budapesti_metro_vagy_villamosmeg",
      "group": "magyarorszag",
      "topicTag": "geo_city",
      "style": "concrete",
      "prompt": "Budapesti metró- vagy villamosmegálló",
      "hint": "Pl. ismert csomópont vagy megálló a fővárosi metró- vagy villamoshálózaton",
      "person": false,
      "wikiHints": [
        "budapest",
        "metroallomas",
        "villamosmegallo",
        "deak ter",
        "blaha",
        "nyugati"
      ],
      "enWikiHints": [],
      "tiers": {
        "1": "Deák Ferenc tér|Blaha Lujza tér|Nyugati pályaudvar|Keleti pályaudvar|Széll Kálmán tér|Oktogon|Kálvin tér",
        "2": "Astoria|Corvin-negyed|Kossuth Lajos tér|Ferenciek tere|Móricz Zsigmond körtér|Boráros tér|Jászai Mari tér",
        "3": "Batthyány tér|Déli pályaudvar|Örs vezér tere|Kőbánya-Kispest|Újpest-központ|Hősök tere|Kodály körönd",
        "4": "Arany János utca|Klinikák|Nagyvárad tér|Népliget|Határ út|Árpád híd|Lehel tér",
        "5": "Bajcsy-Zsilinszky út|Opera|Vörösmarty utca|Bajza utca|Széchenyi fürdő|Mexikói út|Bikás park",
        "6": "Szent Gellért tér|Fővám tér|Rákóczi tér|II. János Pál pápa tér|Kelenföld vasútállomás|Pillangó utca|Puskás Ferenc Stadion",
        "7": "Wesselényi utca|Király utca|Mester utca|Petőfi híd budai hídfő|Margit híd budai hídfő|Dózsa György út|Forgách utca"
      },
      "aliases": {
        "deák": "Deák Ferenc tér",
        "blaha": "Blaha Lujza tér",
        "nyugati": "Nyugati pályaudvar",
        "keleti": "Keleti pályaudvar",
        "moszkva tér": "Széll Kálmán tér",
        "móricz": "Móricz Zsigmond körtér"
      }
    },
    {
      "id": "hu_easy_magyar_csokolade_vagy_napolyifaj",
      "group": "magyarorszag",
      "topicTag": "food",
      "style": "concrete",
      "prompt": "Magyar csokoládé- vagy nápolyifajta",
      "hint": "Pl. klasszikus magyar édesség, szelet vagy nápolyi a boltok polcairól",
      "person": false,
      "wikiHints": [
        "magyar csokolade",
        "napolyi",
        "sport szelet",
        "balaton szelet",
        "pilota",
        "boci"
      ],
      "enWikiHints": [],
      "tiers": {
        "1": "Sport szelet|Balaton szelet|Túró Rudi|Boci csoki|Piros Mogyorós|Pilóta keksz|Ziegler ostya",
        "2": "Kakaós Balaton|Vadász|Szamba|Kapucíner|Bohóc|Epres Balaton|Stühmer",
        "3": "Szamos marcipán|Szerencsi|Dunakavics|Francia drazsé|Negrole|Dianás cukorka|Pöttyös",
        "4": "Macskanyelv|Melódia|Bámusz|Konyakmeggy|Zizi|Tibi csoki|Bambino",
        "5": "Párizsi kocka|Sissy|Málnaízű nápolyi|Kávés nápolyi|Mogyorós nápolyi|Citromos nápolyi|Lajcsi",
        "6": "Színes drazsé|Málnás|Kakaós nápolyi|Karamellás nápolyi|Vaníliás nápolyi|Epres nápolyi|Kókuszkocka",
        "7": "Gesztenyeszív|Tejcsoki|Étcsoki|Mogyorókrémes szelet|Ropogós ostya|Praliné|Szaloncukor"
      },
      "aliases": {
        "sport": "Sport szelet",
        "balaton": "Balaton szelet",
        "boci": "Boci csoki",
        "tibi": "Tibi csoki",
        "pilóta": "Pilóta keksz"
      }
    },
    {
      "id": "hu_easy_edesseg_amit_a_kisboltban_vagy_b",
      "group": "magyarorszag",
      "topicTag": "food",
      "style": "creative",
      "prompt": "Édesség, amit a kisboltban vagy büfében veszünk",
      "hint": "Pl. csokiszelet, cukorka vagy klasszikus magyar nasi a pult mellől",
      "person": false,
      "wikiHints": [
        "edesseg",
        "csokolade",
        "cukorka",
        "nasi",
        "bufe",
        "magyar",
        "desszert"
      ],
      "enWikiHints": [
        "candy",
        "chocolate bar",
        "confectionery",
        "snack",
        "hungarian"
      ],
      "tiers": {
        "1": "Túró Rudi|Balaton szelet|Sport szelet|Mars|Snickers|Twix|Bounty|Milka csoki",
        "2": "Boci csoki|Piros Mogyorós|Kinder Bueno|Kinder tojás|Haribo gumicukor|Raffaello|Ferrero Rocher",
        "3": "M&M's|KitKat|Lion|Skittles|Tic Tac|Chupa Chups|Dunakavics|Francia drazsé",
        "4": "Tibi csoki|Vadász csoki|Kapucíner|Bohóc|Epres Balaton|Kókuszgolyó|Pillecukor|Mentos",
        "5": "Negro|Mamba|Maoam|Toffifee|Merci|Knoppers|Hanuta|Duplo|Sajtos ropi",
        "6": "Melba kocka|Párizsi kocka|Szamba|Lottó szelet|Zserbó szelet|Dörmögő|Csemege|Krumplicukor",
        "7": "Zizi|Negró mézes|Dianás cukorka|Boci étcsoki|Vattacukor|Krémtúró|Törökméz|Selyemcukor"
      },
      "aliases": {
        "rudi": "Túró Rudi",
        "balaton": "Balaton szelet",
        "sport": "Sport szelet",
        "milka": "Milka csoki",
        "boci": "Boci csoki",
        "gumicukor": "Haribo gumicukor",
        "bueno": "Kinder Bueno"
      }
    },
    {
      "id": "hu_easy_dolog_ami_a_postan_vagy_ugyintez",
      "group": "magyarorszag",
      "topicTag": "wordplay",
      "style": "creative",
      "prompt": "Dolog, ami a postán vagy ügyintézésnél bosszant",
      "hint": "Pl. hosszú várakozás, hiányzó papír vagy lassú sorszámhúzás",
      "person": false,
      "wikiHints": [
        "posta",
        "ugyintezes",
        "sorbanallas",
        "burokracia",
        "varakozas",
        "hivatal"
      ],
      "enWikiHints": [
        "post office",
        "bureaucracy",
        "waiting line",
        "customer service"
      ],
      "tiers": {
        "1": "Sorban állás|Hosszú várakozás|Sorszámhúzás|Hiányzó irat|Bürokrácia|Lassú ügyintézés|Csak egy ablak működik",
        "2": "Nyitvatartási idő|Ebédszünet|Rossz nyomtatvány|Nincs toll|Aláírás hiánya|Kártyás fizetés nem működik|Sárga csekk",
        "3": "Parkolóhely hiánya|Modortalan ügyintéző|Átirányítás másik ablakhoz|Téves tájékoztatás|Rossz sorszám|Lebomló blokk|Bélyeg hiánya",
        "4": "Lassú számítógép|Lefagyott rendszer|Karbantartás|Drága postaköltség|Elveszett csomag|Késői kézbesítés|Értesítő cetli",
        "5": "Helyben nem lehet fizetni|Készpénz hiánya|Fénymásolat hiánya|Rossz helyre mentem|Zaj a váróteremben|Kényelmetlen székek|Meleg a teremben",
        "6": "Túl hosszú telefonos menü|Zene a telefonban|Foglalt vonal|Nem veszik fel a telefont|Számla másolat kérése|Meghatalmazás hiánya",
        "7": "Két tanú aláírása|Körpecsét hiánya|Dátumbélyegző|Elírás a névben|Hétfő reggeli tömeg|Külön ablak csomagra"
      },
      "aliases": {
        "sor": "Sorban állás",
        "varakozas": "Hosszú várakozás",
        "sorszam": "Sorszámhúzás",
        "csekk": "Sárga csekk",
        "cetli": "Értesítő cetli"
      }
    },
    {
      "id": "hu_easy_magyar_rajzfilmfigura_akinek_vic",
      "group": "magyarorszag",
      "topicTag": "film",
      "style": "creative",
      "prompt": "Magyar rajzfilmfigura, akinek vicces a neve",
      "hint": "Pl. klasszikus magyar mesehős furcsa vagy mókás hangzású névvel",
      "person": false,
      "wikiHints": [
        "magyar",
        "rajzfilm",
        "mese",
        "figura",
        "animacio",
        "klasszikus"
      ],
      "enWikiHints": [],
      "tiers": {
        "1": "Gombóc Artúr|Pom Pom|Vuk|Süsü|Mézga Géza|Frakk|Mekk Elek|Dr. Bubó",
        "2": "Kukori|Kotkoda|Mazsola|Tádé|Kockásfülű nyúl|Mirr-Murr|Ho-ho-ho-horgász|Főkukac",
        "3": "Paff a bűvös sárkány|Gézengúz|Bőregér|Pityke őrmester|Marcipán cica|Ursula nővér|Mézga Aladár|Blöki",
        "4": "Mézga Kriszta|MZ/X|Hufnágel Pisti|Karak|Tás|Csőrike|Bagaméri|Radír",
        "5": "Picur|Misi mókus|Kormos|Tivadar|Lúdanyó|Dömdödöm|Mikkamakka|Ló Szerafin",
        "6": "Szörnyeteg Lajos|Aromó|Bruckner Szigfrid|Vacskamati|Nagy Ho-ho-ho|Fityfiritty|Sündisznó|Kutykurutty",
        "7": "Ödönke|Márton|Zsazsa|Hókuszpók|Törpapa|Ügyifogyi|Félnótás|Krapek"
      },
      "aliases": {
        "gomboc": "Gombóc Artúr",
        "mekk elek": "Mekk Elek",
        "bubo": "Dr. Bubó",
        "horgasz": "Ho-ho-ho-horgász",
        "pityke": "Pityke őrmester",
        "mzx": "MZ/X"
      }
    },
    {
      "id": "hu_easy_magyar_telepules_aminek_vicces_v",
      "group": "magyarorszag",
      "topicTag": "geo_city",
      "style": "creative",
      "prompt": "Magyar település, aminek vicces vagy fura a neve",
      "hint": "Pl. valós magyar falu vagy város furcsa, vicces névvel",
      "person": false,
      "wikiHints": [
        "magyar",
        "telepules",
        "falu",
        "varos",
        "vicces",
        "nev",
        "kozseg"
      ],
      "enWikiHints": [],
      "tiers": {
        "1": "Bugyi|Pornóapáti|Szalonna|Heréd|Mogyoród|Felsőcsatár|Bátya|Kakasd",
        "2": "Kétpó|Nagybörzsöny|Pócspetri|Büdöskút|Csapód|Cikó|Buják|Ásotthalom",
        "3": "Mérges|Szúpatak|Kutyafalva|Tyukod|Babócsa|Füzesgyarmat|Hencida|Boncida",
        "4": "Kaposfő|Vácegres|Püspökladány|Békéssámson|Csömör|Pilisborosjenő|Rém|Szakáld",
        "5": "Bódvaszilas|Röszke|Zalaegerszeg|Szentbékkálla|Kiskunfélegyháza|Fonyód|Berettyóújfalu|Tök",
        "6": "Bükkös|Csóka|Köröm|Sárkeresztes|Nagycsepely|Magyarpolány|Pálfa|Kenderes",
        "7": "Alattyán|Kóny|Csorvás|Böde|Szászvár|Döbrököz|Fehérvárcsurgó|Újlengyel"
      },
      "aliases": {
        "pornoapati": "Pornóapáti",
        "hered": "Heréd",
        "mogyorod": "Mogyoród",
        "csomor": "Csömör",
        "rem": "Rém",
        "tok": "Tök"
      }
    },
    {
      "id": "hu_easy_magyar_tortenelmi_esemeny_amit_m",
      "group": "magyarorszag",
      "topicTag": "history",
      "style": "creative",
      "prompt": "Magyar történelmi esemény, amit mindenki évszámmal tud",
      "hint": "Pl. 895, 1000, 1848 vagy 1956 körüli sorsfordító évszám",
      "person": false,
      "wikiHints": [
        "magyar",
        "tortenelem",
        "evszam",
        "csata",
        "forradalom",
        "kiralysag"
      ],
      "enWikiHints": [
        "hungarian history",
        "revolution",
        "battle",
        "treaty",
        "coronation"
      ],
      "tiers": {
        "1": "Honfoglalás (895)|Államalapítás (1000)|Mohácsi csata (1526)|1848-as forradalom|1956-os forradalom|Trianoni béke (1920)",
        "2": "Rendszerváltás (1989)|Magyarország EU-csatlakozása (2004)|Aranybulla (1222)|Tatárjárás (1241)|Egri csata (1552)",
        "3": "Kiegyezés (1867)|Rákóczi-szabadságharc (1703)|Buda visszafoglalása (1686)|Nándorfehérvári diadal (1456)|Tanácsköztársaság (1919)|Áprilisi törvények (1848)|Nagyszentmiklósi kincs|Békés-szatmári felkelés",
        "4": "Mátyás királlyá választása (1458)|Pozsonyi csata (907)|Őszirózsás forradalom (1918)|NATO-csatlakozás (1999)|Muhi csata (1241)|II. András keresztes hadjárata (1217)|Kenyérmezei csata (1479)|Bécsi döntések (1938)",
        "5": "Világosi fegyverletétel (1849)|Aradi vértanúk kivégzése (1849)|Dózsa-féle parasztháború (1514)|Buda elfoglalása (1541)|Szigetvári csata (1566)|Vasvári béke (1664)|Karlócai béke (1699)|Magyar Királyság kikiáltása (1920)",
        "6": "Visegrádi királytalálkozó (1335)|Szatmári béke (1711)|Magyar Jakobinusok (1794)|Millenniumi ünnepségek (1896)|Magyarországi holokauszt (1944)",
        "7": "Szent István halála (1038)|Károly Róbert koronázása (1308)|Békési parasztfelkelés|Wesselényi-összeesküvés (1671)|Magyarország felszabadulása (1945)"
      },
      "aliases": {
        "honfoglalas": "Honfoglalás (895)",
        "allamalapitas": "Államalapítás (1000)",
        "mohacs": "Mohácsi csata (1526)",
        "trianon": "Trianoni béke (1920)",
        "aranybulla": "Aranybulla (1222)",
        "kiegyezes": "Kiegyezés (1867)"
      }
    },
    {
      "id": "krn_hu_benzinkuthalozat_magyarorszagon",
      "group": "magyarorszag",
      "topicTag": "brand",
      "style": "concrete",
      "prompt": "Benzinkúthálózat Magyarországon",
      "hint": "Pl. MOL, OMV, Shell vagy más ismert magyarországi kút",
      "person": false,
      "wikiHints": [
        "benzinkut",
        "uzemanyag",
        "magyarorszag",
        "mol",
        "omv",
        "shell"
      ],
      "enWikiHints": [
        "gas station",
        "petrol station",
        "hungary",
        "fuel",
        "brand"
      ],
      "tiers": {
        "1": "MOL|OMV|Shell|Orlen|Lukoil|AVIA|Auchan kút",
        "2": "M.Petrol|Oil!|Ecoil|Envi|Mobil Petrol|Edo|Green Petrol",
        "3": "Agip|Total|Esso|BP|Jet|Aral|Slovnaft",
        "4": "Kőolaj|Beni|Kút|Transpetrol|M.P.|M-Oil|Trio",
        "5": "Fresh Corner|V-Power|MaxxMotion|EVO|Diesel|Benzin|LPG",
        "6": "Agip Eni|Eni|Petrol|INA|OMV Viva|MOL Plugee|Shell Recharge",
        "7": "Lukoil Express|AVIA Express|Envi Automata|Auchan Automata|Tesco kút"
      },
      "aliases": {
        "eni": "Agip",
        "plugee": "MOL Plugee",
        "vpower": "V-Power",
        "maxxmotion": "MaxxMotion",
        "auchan": "Auchan kút"
      }
    },
    {
      "id": "hu_easy_magyar_szo_amit_nehez_lenne_lefo",
      "group": "magyarorszag",
      "topicTag": "wordplay",
      "style": "creative",
      "prompt": "Magyar szó, amit nehéz lenne lefordítani angolra",
      "hint": "Pl. olyan magyar kifejezés, amire nincs pontos egyszavas angol megfelelő",
      "person": false,
      "wikiHints": [
        "magyar",
        "nyelv",
        "szo",
        "forditas",
        "kifejezes",
        "hungarikum"
      ],
      "enWikiHints": [],
      "tiers": {
        "1": "Káröröm|Büszke|Hiányzik|Sírva vigad|Becéz|Túró|Pörkölt|Pálinka",
        "2": "Lecsó|Sztrapacska|Dínom-dánom|Huzat|Bambusz|Különben|Igazából|Bátorság",
        "3": "Tepertő|Pogácsa|Kürtőskalács|Fröccs|Kocsma|Csárdás|Betyár",
        "4": "Tanya|Puszta|Búskomor|Nyugodt|Álmélkodik|Bájcseveg|Cifra|Fanyalog",
        "5": "Giccses|Hóbortos|Kényes|Körülbelül|Magázódik|Tegeződik|Népzene|Ócsárol",
        "6": "Pimasz|Rezgő|Selypít|Suttyó|Szánalmas|Szélhámos|Tátott szájjal|Tüskés",
        "7": "Ugyan|Vágyódik|Vacakol|Zagyvál|Állítólag|Bízik|Feszeng|Huncut"
      },
      "aliases": {
        "karorom": "Káröröm",
        "kurtos": "Kürtőskalács",
        "froccs": "Fröccs",
        "magazodas": "Magázódik",
        "tegezodes": "Tegeződik"
      }
    },
    {
      "id": "hu_easy_dolog_amit_szuleink_vagy_nagyszu",
      "group": "magyarorszag",
      "topicTag": "home",
      "style": "creative",
      "prompt": "Dolog, amit szüleink vagy nagyszüleink mindig spórolnak vagy eltesznek",
      "hint": "Pl. nejlonzacskó, befőttesüveg, fagyis doboz vagy csomagolópapír",
      "person": false,
      "wikiHints": [
        "sporolas",
        "haztartas",
        "nagyszulo",
        "szulo",
        "ujrahasznositas",
        "tarolas"
      ],
      "enWikiHints": [],
      "tiers": {
        "1": "Nejlonzacskó|Befőttesüveg|Fagyis doboz|Csomagolópapír|Dísztáska|Kartondoboz|Befőttes gumi|Műanyag edény",
        "2": "Tejfölös doboz|Sajtos doboz|Vajas doboz|Újságpapír|Kenyérhéj|Száraz kenyér|Spárga|Madzag",
        "3": "Gomb|Szalag|Masni|Sütőpapír|Alufólia|Befőző gumi|Gépcsavar|Szög",
        "4": "Régi ruha|Rongy|Póló törlőrongynak|Borosüveg|Befőttes fedő|Műanyag palack|Üdítős üveg|Teásdoboz",
        "5": "Fémdoboz|Kekszes doboz|Varrókészlet doboz|Cipősdoboz|Képeslap|Bélyeg|Régi újság|Naptár",
        "6": "Zsírosbödön|Tejeskanna|Régi szőnyeg|Törölköző|Levelezőlap|Karton|Zacskózáró csipesz|Kupak",
        "7": "Használt szappan|Cipőfűző|Kesztyűpár|Zoknipár|Törött tárgy|Csat|Tűzifa"
      },
      "aliases": {
        "zacsko": "Nejlonzacskó",
        "uveg": "Befőttesüveg",
        "fagyis": "Fagyis doboz",
        "tejfolos": "Tejfölös doboz",
        "gumi": "Befőttes gumi"
      }
    },
    {
      "id": "hu_easy_magyarorszagi_egyetemi_varos",
      "group": "magyarorszag",
      "topicTag": "geo_city",
      "style": "concrete",
      "prompt": "Magyarországi egyetemi város",
      "hint": "Pl. Budapest, Szeged, Debrecen, Pécs vagy Győr",
      "person": false,
      "wikiHints": [
        "egyetem",
        "varos",
        "magyarorszag",
        "felsooktatas",
        "diak",
        "campus"
      ],
      "enWikiHints": [],
      "tiers": {
        "1": "Budapest|Szeged|Debrecen|Pécs|Győr|Miskolc|Veszprém|Sopron",
        "2": "Eger|Székesfehérvár|Gödöllő|Szombathely|Kaposvár|Nyíregyháza|Kecskemét|Dunaújváros",
        "3": "Szolnok|Békéscsaba|Zalaegerszeg|Szekszárd|Keszthely|Mosonmagyaróvár|Esztergom|Pilisvörösvár",
        "4": "Baja|Sárospatak|Gyöngyös|Kőszeg|Nagykanizsa|Salgótarján|Tatabánya|Szarvas",
        "5": "Hódmezővásárhely|Miskolctapolca|Pápa|Jászberény|Vác|Szentendre|Cegléd|Kalocsa",
        "6": "Tapolca|Karcag|Mezőtúr|Orosháza|Kiskunfélegyháza|Siófok|Kiskunhalas|Mohács",
        "7": "Ajka|Kazincbarcika|Ózd|Mátészalka|Fonyód|Balatonfüred|Tata"
      },
      "aliases": {
        "bp": "Budapest",
        "fehervar": "Székesfehérvár",
        "szombat": "Szombathely",
        "nyiregy": "Nyíregyháza",
        "movar": "Mosonmagyaróvár"
      }
    },
    {
      "id": "hu_easy_dolog_ami_nelkul_nincs_vasarnapi",
      "group": "magyarorszag",
      "topicTag": "food",
      "style": "creative",
      "prompt": "Dolog, ami nélkül nincs vasárnapi ebéd",
      "hint": "Pl. klasszikus magyar leves, húsétel vagy családi szokás",
      "person": false,
      "wikiHints": [
        "vasarnapi ebed",
        "husleves",
        "rantott hus",
        "magyar konyha",
        "csaladi ebed",
        "palacsinta"
      ],
      "enWikiHints": [],
      "tiers": {
        "1": "Húsleves|Rántott hús|Uborkasaláta|Krumplipüré|Családi asztal|Tészta|Savanyúság",
        "2": "Pörkölt|Rántott sajt|Rizs|Sütemény|Palacsinta|Nokedli|Csemegeuborka",
        "3": "Sült csirke|Májgaluska|Cérnametélt|Kompót|Kovászos uborka|Rizibizi|Pácolt hús|Meggyszósz",
        "4": "Töltött káposzta|Rakott krumpli|Petrezselymes krumpli|Somlói galuska|Káposztasaláta|Paradicsomsaláta|Kávé|Zserbó",
        "5": "Gulyásleves|Piskóta|Almás pite|Sült krumpli|Túrós csusza|Lecsó|Szalvéta|Terítő",
        "6": "Újházy-tyúkhúsleves|Tarkaborsó|Szénsavas üdítő|Meggyleves|Körözött|Krumplisaláta|Tejföl|Szósz",
        "7": "Vasárnapi pihenő|Kajaszünet|Délutáni szundítás|Nagymama főztje|Porcelán tányér|Ezüst evőeszköz|Csatos üveg|Maradék"
      },
      "aliases": {
        "rantott hus": "Rántott hús",
        "husleves": "Húsleves",
        "nokedli": "Nokedli",
        "ubisali": "Uborkasaláta",
        "kovaszos uborka": "Kovászos uborka",
        "krumplipure": "Krumplipüré"
      }
    },
    {
      "id": "hu_easy_magyar_haztartasban_hasznalt_kla",
      "group": "magyarorszag",
      "topicTag": "brand",
      "style": "concrete",
      "prompt": "Magyar háztartásban használt klasszikus tisztítószer-márka",
      "hint": "Pl. ismert mosogatószer, vízkőoldó vagy súrolószer márka",
      "person": false,
      "wikiHints": [
        "tisztitoszer",
        "mosogatoszer",
        "suroloszer",
        "vizkooldo",
        "haztartas",
        "marka"
      ],
      "enWikiHints": [],
      "tiers": {
        "1": "Domestos|Jar|Cif|Flóraszept|Pur|Vanish|Ariel",
        "2": "Persil|Tide|Savo|Ajax|Clin|Duck|Silan",
        "3": "Lenor|Bref|Frosch|Coccolino|Perwoll|Tomi|Biopon|Ultra",
        "4": "Cillit Bang|Mr. Proper|Finish|Calgon|Somatt|Sani|Wu2|Sana",
        "5": "Rex|Bonux|Pronto|Swiffer|Vileda|Dr. Beckmann|Heitmann|Sidol",
        "6": "Bril|Kalyon|Sano|Yplon|Dalli|Omo|Persil Color|Bref Power",
        "7": "Hipo|Szódabikarbóna|Ecet|Citromsav|Trisal|Ultra Derm|Szívszappanos víz|Flóra"
      },
      "aliases": {
        "domestos": "Domestos",
        "jar": "Jar",
        "cif": "Cif",
        "floraszept": "Flóraszept",
        "savo": "Savo",
        "cillit": "Cillit Bang"
      }
    },
    {
      "id": "hu_easy_ismert_magyar_tiktok_os_vagy_inf",
      "group": "magyarorszag",
      "topicTag": "person",
      "style": "concrete",
      "prompt": "Ismert magyar TikTok-os vagy influenszer",
      "hint": "Pl. népszerű magyar videós, tartalomgyártó vagy tiktoker",
      "person": true,
      "wikiHints": [
        "magyar influenszer",
        "tiktoker",
        "tartalomgyarto",
        "magyar youtuber",
        "kozossegi media",
        "videos"
      ],
      "enWikiHints": [],
      "tiers": {
        "1": "WhisperTon|Marics Peti|Halmosi Viki|Baukó Éva|Dancsó Péter|TheVR|Forstner Csenge",
        "2": "Rubint Réka|Schobert Norbert|Kajdi Csaba|Cyla|Balogh Levente|Viszkok Fruzsi|Szabó Hédi",
        "3": "Kovácsovics Fruzsina|Pamkutya|Radics Peti|JustVidman|Nessaj|Henry Kettner|Magyar Barbi|Sápi Vivi",
        "4": "Stumpf Patrik|Borbély Alexandra|Hédinke|Kollár Dea|Bíró Ica|Németh Kristóf|Istenes Bence|Sebestyén Balázs",
        "5": "Valkusz Milán|T. Danny|Azahriah|Desh|G.w.M|Kulcsár Edina|Vasvári Vivien|Hódi Pamela",
        "6": "Csecse Attila|Unfield|LuckeY|Zsozeatya|Sajó Dávid|Beniipowa|Abosi Barna|Szabyest",
        "7": "Károlyi-Bíró Zsófi|Tóth Katica|Mónus Ági|Berta Zoltán|Kocsis Alex|Széphalmi Juliska|Fehérváry Zsófi|Pribelszki Norbert"
      },
      "aliases": {
        "whisperton": "WhisperTon",
        "dancso": "Dancsó Péter",
        "thevr": "TheVR",
        "cyla": "Kajdi Csaba",
        "pamkutya": "Pamkutya",
        "zsozeatya": "Zsozeatya"
      }
    },
    {
      "id": "hu_easy_budapesti_varosresz_a_duna_pesti",
      "group": "magyarorszag",
      "topicTag": "geo_city",
      "style": "concrete",
      "prompt": "Budapesti városrész a Duna pesti oldalán",
      "hint": "Pl. pesti kerület, lakótelep vagy ismert városrész",
      "person": false,
      "wikiHints": [
        "budapest",
        "pest",
        "varosresz",
        "kerulet",
        "duna",
        "magyarorszag"
      ],
      "enWikiHints": [],
      "tiers": {
        "1": "Belváros|Angyalföld|Újpest|Zugló|Józsefváros|Terézváros|Erzsébetváros",
        "2": "Ferencváros|Kőbánya|Kispest|Csepel|Pesterzsébet|Rákospalota|Újlipótváros",
        "3": "Rákoskeresztúr|Békásmegyer|Pestlőrinc|Lipótváros|Káposztásmegyer|Vizafogó|Kelenföld|Soroksár",
        "4": "Palotanegyed|Belső-Erzsébetváros|Belső-Ferencváros|Pestszentlőrinc|Pestszentimre|Újpalota|Wekerletelep|Sashalom",
        "5": "Mátyásföld|Rákosszentmihály|Cinkota|Árpádföld|Rákoshegy|Rákoscsaba|Rákosliget|Törökőr",
        "6": "Herminamező|Istvánmező|Alsórákos|Kerepesdűlő|Kőbánya-Kertváros|Óhegy|Újhegy|Pacsirtatelep",
        "7": "Gubacsipuszta|Kossuthfalva|Századosnegyed|Magdolnanegyed|Csarnoknegyed|Tisztviselőtelep|József Attila-lakótelep|Gyárdűlő"
      },
      "aliases": {
        "ujlipot": "Újlipótváros",
        "angyalfold": "Angyalföld",
        "jozsefvaros": "Józsefváros",
        "erzsebetvaros": "Erzsébetváros",
        "kobanya": "Kőbánya",
        "wekerle": "Wekerletelep"
      }
    },
    {
      "id": "hu_easy_magyar_nemzeti_jelkep_vagy_unnep",
      "group": "magyarorszag",
      "topicTag": "history",
      "style": "concrete",
      "prompt": "Magyar nemzeti jelkép vagy ünnep",
      "hint": "Pl. zászló, címer, himnusz vagy piros betűs ünnep",
      "person": false,
      "wikiHints": [
        "magyarorszag",
        "nemzeti jelkep",
        "nemzeti unnep",
        "cimer",
        "himnusz",
        "zaszlo"
      ],
      "enWikiHints": [],
      "tiers": {
        "1": "Magyar zászló|Magyar címer|Himnusz|Szent Korona|Március 15.|Augusztus 20.|Október 23.",
        "2": "Kokárda|Szózat|Turul|Tűzijáték|Országház|Kossuth-címer|Nemzeti dal",
        "3": "Koronázási palást|Szent Jobb|Puskás|Magyar trikolór|Országalma|Jogar|Kard|Államalapítás",
        "4": "Búzakalász|Kenyérszegés|Árpád-sávos zászló|Hősök tere|Lánchíd|Fehér ló|Csodaszarvas|Vadászat",
        "5": "Mindenszentek|Karácsony|Húsvét|Pünkösd|Május 1.|Január 1.|Halottak napja|Mikulás",
        "6": "Kettős kereszt|Hármashalom|Négy ezüst sáv|Magyar nyelv|Hungarikum|Csárda|Puszta|Hortobágy",
        "7": "Buzogány|Rákóczi-induló|Magyar ének|Honfoglalás|Vörös-fehér-zöld|Millennium|Szent István-nap|Forradalom emléknapja"
      },
      "aliases": {
        "kokarda": "Kokárda",
        "szent korona": "Szent Korona",
        "marcius 15": "Március 15.",
        "augusztus 20": "Augusztus 20.",
        "oktober 23": "Október 23.",
        "parlament": "Országház"
      }
    },
    {
      "id": "krn_hu_mobilszolgaltato_magyarorszagon",
      "group": "magyarorszag",
      "topicTag": "brand",
      "style": "concrete",
      "prompt": "Mobilszolgáltató Magyarországon vagy Európában",
      "hint": "Pl. Telekom, Yettel, Vodafone, One vagy nagy európai szolgáltatók",
      "person": false,
      "wikiHints": [
        "mobilszolgaltato",
        "telekom",
        "yettel",
        "vodafone",
        "magyarorszag",
        "europa"
      ],
      "enWikiHints": [
        "mobile carrier",
        "telecom",
        "vodafone",
        "orange",
        "telekom"
      ],
      "tiers": {
        "1": "Telekom|Yettel|Vodafone|One|Digi|Telenor|T-Mobile",
        "2": "Orange|O2|Movistar|TIM|Three|Swisscom|A1",
        "3": "Pannon GSM|Westel|UPC|Voda|Magyar Telekom|Netfone|Blue Mobile",
        "4": "Lycamobile|Lebara|Aldi Talk|Freenet|KPN|Telia|Elisa|Telenor Norge",
        "5": "Proximus|SFR|Bouygues Telecom|Free Mobile|WindTre|Iliad|Voda Italia|Claro",
        "6": "DNA|Tele2|Play|Plus|Polkomtel|Kyivstar|MTS|MegaFon",
        "7": "Digi Mobil|Zain|Cosmote|Nova|M1|Salt|Sunrise|T-Com"
      },
      "aliases": {
        "t-mobile": "T-Mobile",
        "voda": "Vodafone",
        "pannon": "Pannon GSM",
        "westel": "Westel",
        "digi": "Digi",
        "yettel": "Yettel"
      }
    },
    {
      "id": "hu_easy_dolog_ami_egy_tipikus_balatoni_s",
      "group": "magyarorszag",
      "topicTag": "holiday",
      "style": "creative",
      "prompt": "Dolog, ami egy tipikus balatoni strandon biztosan van",
      "hint": "Pl. lángos, hekk, vízibicikli, törölköző vagy napszemüveg",
      "person": false,
      "wikiHints": [
        "balaton",
        "strand",
        "langos",
        "hekk",
        "vizibicikli",
        "nyar"
      ],
      "enWikiHints": [],
      "tiers": {
        "1": "Lángos|Hekk|Vízibicikli|Törölköző|Naptej|Fagyi|Főttkukorica",
        "2": "Gumimatrac|Úszógumi|Napernyő|Palacsinta|Napszemüveg|Strandpapucs|Büfé",
        "3": "Sör|Fröccs|Kovászos uborka|Gofri|Jégkása|Szörp|Strandröplabda pálya|Stég",
        "4": "Lépcső a vízbe|Játszótér|Zuha|Öltöző|Mosdó|Szemetes|Napozóágy|Pléd",
        "5": "Úszómester|Vízimentő|Kishajó|SUP|Kajak|Vízi csúszda|Érmés szekrény|Kőpart",
        "6": "Sirály|Kacsa|Hattyú|Nádas|Hínár|Szúnyog|Darázs|Viharjelző",
        "7": "Készpénz|Keresztrejtvény|Kártyajáték|Tollaslabda|Frizbi|Strandtáska|Kalap|Békaember-szemüveg"
      },
      "aliases": {
        "langos": "Lángos",
        "hekk": "Hekk",
        "vizibicikli": "Vízibicikli",
        "fagyi": "Fagyi",
        "kukorica": "Főttkukorica",
        "froccs": "Fröccs"
      }
    },
    {
      "id": "hu_easy_magyar_televizios_musorvezeto_va",
      "group": "magyarorszag",
      "topicTag": "person",
      "style": "concrete",
      "prompt": "Magyar televíziós műsorvezető vagy riporter",
      "hint": "Pl. Sebestyén Balázs, Till Attila, Majka vagy Szellő István",
      "person": true,
      "wikiHints": [
        "magyar musorvezeto",
        "riporter",
        "televizio",
        "tv",
        "ujsagiro",
        "media"
      ],
      "enWikiHints": [],
      "tiers": {
        "1": "Sebestyén Balázs|Till Attila|Majka|Szellő István|Erős Antónia|Gundel Takács Gábor|Istenes Bence",
        "2": "Rákóczi Ferenc|Vadon Jani|Kovács Áron|Liptai Claudia|Ördög Nóra|Stohl András|Vágó István",
        "3": "Friderikusz Sándor|Dombóvári István|Kasza Tibi|Kamarás Iván|Miller Dávid|Puskás-Dallos Peti|Szujó Zoltán|Marsi Anikó",
        "4": "Gönczi Gábor|Pachmann Péter|Várkonyi Andrea|Rózsa György|Egri János|Vitray Tamás|Kudlik Júlia|Endrei Judit",
        "5": "Stahl Judit|Jakupcsek Gabriella|Al Ghaoui Hesna|Bomba Gábor|Sváby András|Kadarkai Endre|Veiszer Alinda|D. Tóth Kriszta",
        "6": "Krizsó Szilvia|Havas Henrik|Kálmán Olga|Mészáros Antónia|Rónai Egon|Krug Emília|Szabó Gábor|Palik László",
        "7": "Hajdú Péter|Pápai Joci|Bochkor Gábor|Boros Lajos|Voga János|Somogyi Zoltán|Kocsis Tibor|Csonka András"
      },
      "aliases": {
        "balazs": "Sebestyén Balázs",
        "tilla": "Till Attila",
        "majka": "Majka",
        "vago istvan": "Vágó István",
        "gundel": "Gundel Takács Gábor",
        "ordog nora": "Ördög Nóra"
      }
    },
    {
      "id": "hu_easy_dolog_ami_egy_lakotelepi_lakasba",
      "group": "magyarorszag",
      "topicTag": "home",
      "style": "creative",
      "prompt": "Dolog, ami egy lakótelepi lakásban vagy panelban tipikus",
      "hint": "Pl. lift, erkély, radiátor, linóleum, panelprogram vagy kis konyha",
      "person": false,
      "wikiHints": [
        "lakotelep",
        "panel",
        "lakas",
        "lift",
        "erkely",
        "radiator"
      ],
      "enWikiHints": [],
      "tiers": {
        "1": "Lift|Erkély|Radiátor|Linóleum|Kicsi fürdőszoba|Távfűtés|Lépcsőház",
        "2": "Kaputelefon|Vékony fal|Szemétledobó|Parketta|Függöny|Kád|Beépített szekrény",
        "3": "Ablakpárkány|Műanyag ablak|Redőny|Ruhaszárító|Közös tároló|Biciklitároló|Postaláda|Szomszéd",
        "4": "Konyhai elszívó|Gáztűzhely|Kádparaván|Cső|Vízóra|Fűtésmérő|Közös képviselő|Faliújság",
        "5": "Halk kopogás|Zaj a fenti szomszédtól|Légkondi|Szúnyogháló|Páralecsapódás|Kuka|Kukásautó|Parkolóház",
        "6": "Kétszárnyú ajtó|Biztonsági ajtó|Rács|Kamra|Gárdrób|Szárítókötél|Teregetés|Lábtörlő",
        "7": "Bádogpárkány|Hőszigetelés|Panelprogram|Kéményseprő|Vízcső|Rúgós ajtóbehúzó|Lépcsőházi ablak|Rádió- és tévéantenna"
      },
      "aliases": {
        "lift": "Lift",
        "erkely": "Erkély",
        "radiator": "Radiátor",
        "kaputelefon": "Kaputelefon",
        "tavfutes": "Távfűtés",
        "linoleum": "Linóleum"
      }
    },
    {
      "id": "hu_easy_strandkaja_a_balatonon_vagy_a_st",
      "group": "magyarorszag",
      "topicTag": "food",
      "style": "concrete",
      "prompt": "Strandkaja a Balatonon vagy a strandon",
      "hint": "Pl. büfés klasszikus, amit törülközőn vagy napozóágyon eszel",
      "person": false,
      "wikiHints": [
        "strandkaja",
        "balaton",
        "langos",
        "hekk",
        "palacsinta",
        "fagylalt",
        "buffet"
      ],
      "enWikiHints": [
        "beach food",
        "langos",
        "street food",
        "hungarian cuisine"
      ],
      "tiers": {
        "1": "Lángos|Hekk|Főtt kukorica|Palacsinta|Fagylalt|Hot dog|Hamburger",
        "2": "Gyros|Gofri|Jégkrém|Dinnye|Kenyérlángos|Kürtőskalács|Sült krumpli",
        "3": "Sajtos-tejfölös lángos|Fánk|Nachos|Pizzás szelet|Csavart fagyi|Kakaós csiga|Szendvics",
        "4": "Halászlé|Rántott sajt|Rántott csirkemell|Csevapcsicsa|Kolbász|Hurka|Tócsni",
        "5": "Lepény|Pogácsa|Focaccia|Quesadilla|Burrito|Wrap|Csirke nugget",
        "6": "Kagyló|Ráknyárs|Kalamári|Sült paprika|Kovászos uborka|Lecsó|Szőlő",
        "7": "Málnaszörpös jégkása|Kókuszgolyó|Csörögefánk|Burek|Pita|Falafel|Krumplis lángos"
      },
      "aliases": {
        "sajtos tejfolos langos": "Sajtos-tejfölös lángos",
        "hotdog": "Hot dog",
        "fagyi": "Fagylalt",
        "sultkrumpli": "Sült krumpli",
        "kukorica": "Főtt kukorica"
      }
    },
    {
      "id": "hu_easy_nasi_amit_szivesen_viszel_vonatr",
      "group": "magyarorszag",
      "topicTag": "food",
      "style": "creative",
      "prompt": "Nasi, amit szívesen viszel vonatra vagy kirándulásra",
      "hint": "Pl. könnyen csomagolható, nem olvad el gyorsan útközben",
      "person": false,
      "wikiHints": [
        "nasi",
        "keksz",
        "chips",
        "csokolade",
        "ropi",
        "kirandulas"
      ],
      "enWikiHints": [
        "snack",
        "trail mix",
        "biscuit",
        "chips"
      ],
      "tiers": {
        "1": "Ropi|Chips|Keksz|Alma|Banán|Müzliszelet|Csoki",
        "2": "Gumicukor|Perecszem|Sós mogyoró|Diákcsemege|Nápolyi|Pillecukor|Popcorn",
        "3": "Aszalt gyümölcs|Dióbél|Kesudió|Mandula|Pisztácia|Rizstallér|Kenyérpálcika",
        "4": "Zabkeksz|Korponás keksz|Csokis keksz|Puffasztott rizs|Túró Rudi|Pöttyös szelet|Balaton szelet",
        "5": "Sportszelet|Szalámi|Szendvics|Mini kolbász|Sajtfalat|Aszalt szilva|Aszalt áfonya",
        "6": "Kókuszchip|Banánchips|Almachips|Tökmag|Napraforgómag|Sajtkrémes keksz|Mazsola",
        "7": "Biltong|Aszalt mangó|Granola szelet|Rákchips|Wasabis mogyoró|Szezámmagos rúd|Tökmagos pogácsa"
      },
      "aliases": {
        "turo rudi": "Túró Rudi",
        "muzli": "Müzliszelet",
        "diakcsemege": "Diákcsemege",
        "mogyoro": "Sós mogyoró"
      }
    },
    {
      "id": "hu_easy_magyar_internetes_mem_vagy_vicce",
      "group": "magyarorszag",
      "topicTag": "wordplay",
      "style": "creative",
      "prompt": "Magyar internetes mém vagy vicces kifejezés",
      "hint": "Pl. netes szállóige, videós idézet vagy vicces szleng",
      "person": false,
      "wikiHints": [
        "magyar",
        "mem",
        "szalloige",
        "internet",
        "vicces",
        "szleng"
      ],
      "enWikiHints": [],
      "tiers": {
        "1": "Hát ez nem sikerült|Nem hiszem el|Tesó|Szia uram|Mi van veled|Kész vagyok|Ez komoly",
        "2": "Belehalok|Na ne már|Hagyjál már|Ez nagyon durva|Megáll az ész|Cringe|Trolling",
        "3": "Hide the Pain Harold|Kakaós csiga mém|Mávos késés mém|Bojler eladó|Nemzeti sport|Pálinka|Fekete Pákó",
        "4": "Ilyen nincs|Szállj le rólam|Add ide a didit|Buziság|Csicska|Bástya|Pacek",
        "5": "Nem hagyjuk magunkat|Mi a fasz|Király vagy|Haver|Gáz|Menő|Cuki",
        "6": "Nincs semmi baj|Hogy a viharba|Ejnye bejnye|Azt a mindenit|Úristen|Szar ügy|Húha",
        "7": "Bársony|Kiskapu|Full extrás|Csak semmi pánik|Ez van|Röhej|Értem én"
      },
      "aliases": {
        "szia uram": "Szia uram",
        "bojler elado": "Bojler eladó",
        "teso": "Tesó",
        "harold": "Hide the Pain Harold"
      }
    },
    {
      "id": "hu_easy_magyar_hegyseg_ahova_osszel_tura",
      "group": "magyarorszag",
      "topicTag": "nature",
      "style": "creative",
      "prompt": "Magyar hegység, ahová ősszel túrázni megyünk",
      "hint": "Pl. ismert kirándulóhely a Mátrától a Mecsekig",
      "person": false,
      "wikiHints": [
        "magyar",
        "hegyseg",
        "tura",
        "matra",
        "bukk",
        "pilis",
        "mecsek"
      ],
      "enWikiHints": [
        "mountains of hungary",
        "matra",
        "bukk",
        "mecsek"
      ],
      "tiers": {
        "1": "Mátra|Bükk|Pilis|Mecsek|Bakony|Visegrádi-hegység|Börzsöny",
        "2": "Zempléni-hegység|Budai-hegység|Gerecse|Vértes|Velencei-hegység|Kőszegi-hegység|Soproni-hegység",
        "3": "Cserhát|Karancs|Medves|Aggteleki-karszt|Villányi-hegység|Keszthelyi-hegység|Balaton-felvidék",
        "4": "Cserehát|Tokaji-hegység|Naszály|Hármashatár-hegy|Normafa|Dobogókő|Kékes",
        "5": "Galyatető|Badacsony|Szent György-hegy|Somló|Tátika|Kab-hegy|Írott-kő",
        "6": "Bél-kő|Csóványos|Nagy-Milic|Ság-hegy|Szársomlyó|Jakab-hegy|Zengő",
        "7": "Pilis-tető|Prédikálószék|Rám-szakadék|Váralja|Fátyol-vízesés környéke|Szalajka-völgy|Apátkúti-völgy"
      },
      "aliases": {
        "matra": "Mátra",
        "bukk": "Bükk",
        "visegradi hegyseg": "Visegrádi-hegység",
        "zemplen": "Zempléni-hegység",
        "borzsony": "Börzsöny"
      }
    },
    {
      "id": "hu_easy_dolog_ami_a_magyar_koronazasi_je",
      "group": "magyarorszag",
      "topicTag": "history",
      "style": "concrete",
      "prompt": "Dolog, ami a magyar koronázási jelvények közé tartozik",
      "hint": "Pl. a Parlament kupolacsarnokában őrzött történelmi tárgyak",
      "person": false,
      "wikiHints": [
        "szent korona",
        "koronazasi jelvenyek",
        "jogar",
        "orszagalma",
        "palast",
        "kard"
      ],
      "enWikiHints": [
        "holy crown of hungary",
        "coronation regalia",
        "sceptre",
        "globus cruciger"
      ],
      "tiers": {
        "1": "Szent Korona|Országalma|Jogar|Koronázási kard|Koronázási palást|Kereszt a korona tetején",
        "2": "Pánt|Abroncs|Képek|Zománcképek|Keresztpánt|Gyöngysor",
        "3": "Igazgyöngy|Zafír|Rubin|Almandin|Hegyikristály|Csüngő",
        "4": "Aranypánt|Ezüstbúza|Bársony bélés|Vászonszalag|Selyembélés|Aranyhímzés",
        "5": "Hüvely|Markolat|Penge|Keresztvas|Markolatgomb|Kristálygömb",
        "6": "Kereszt|Oroszlánmotívum|Pantokrátor-kép|Apostolkép|Prófétaalak|Angyalalak",
        "7": "Vaspánt|Szent István-féle palást|Gizella királyné hímzése|Koronázási láda|Selyemzsinór|Koronázási zászló"
      },
      "aliases": {
        "korona": "Szent Korona",
        "kard": "Koronázási kard",
        "palast": "Koronázási palást",
        "orszagalma": "Országalma"
      }
    },
    {
      "id": "krn_hu_futar_vagy_etelszallito_ceg_magy",
      "group": "magyarorszag",
      "topicTag": "brand",
      "style": "concrete",
      "prompt": "Futár- vagy ételszállító cég Magyarországon",
      "hint": "Pl. csomag- vagy ételkiszállításért felelős szolgáltatók itthon",
      "person": false,
      "wikiHints": [
        "futar",
        "etelszallito",
        "magyarorszag",
        "wolt",
        "foodora",
        "gls",
        "mpl"
      ],
      "enWikiHints": [
        "courier",
        "food delivery",
        "hungary",
        "wolt",
        "gls",
        "dpd"
      ],
      "tiers": {
        "1": "Wolt|Foodora|GLS|DPD|MPL|Foxpost|UPS",
        "2": "DHL|FedEx|Packeta|TNT|Express One|Sameday|Kifli.hu",
        "3": "Pizzafutár|Netpincér|Foodpanda|Bolt Food|Pizzaking|Don Pepe|Interfood",
        "4": "Teletál|Cityfood|Egészségkonyha|Fittfood|Magyar Posta|Easybox|Alzabox",
        "5": "Hajdufutár|Hajdú Expressz|Bringafutár|Gépifutár|PannonXP|Royal Futár|Becsületfutár",
        "6": "Furgon.hu|Kiszállítjuk|ViddL|Yolo|Gourmetkonyha|Gastal|Jófalat",
        "7": "E-food|Frissfood|Gastroyal|Bistro|Kajafutár|Pizzarendelés|Csomagpiac"
      },
      "aliases": {
        "netpincer": "Netpincér",
        "posta": "Magyar Posta",
        "kifli": "Kifli.hu",
        "dhl express": "DHL"
      }
    },
    {
      "id": "hu_easy_valami_amit_a_mav_rol_vagy_buszo",
      "group": "magyarorszag",
      "topicTag": "travel",
      "style": "creative",
      "prompt": "Valami, amit a MÁV-ról vagy buszozásról mindenki ismer",
      "hint": "Pl. tipikus élmények, hangok és kifejezések a magyar tömegközlekedésből",
      "person": false,
      "wikiHints": [
        "mav",
        "busz",
        "keses",
        "kalauz",
        "jegy",
        "berlet",
        "volan"
      ],
      "enWikiHints": [
        "hungarian railways",
        "delay",
        "conductor",
        "ticket",
        "public transport"
      ],
      "tiers": {
        "1": "Késés|Kalauz|Jegy|Bérlet|Tömeg|Állóhely|Ablak mellé ülés",
        "2": "Fülke|Klíma hiánya|Késő vonat|Pótlóbusz|Volánbusz|IC|Személyvonat",
        "3": "Vagon|Büfékocsi|Pótjegy|Helyjegy|Leszállásjelző|Hangosbemondó|Sín",
        "4": "Csatlakozás lekésése|Közlemény|Szakaszjegy|Gyorsvonat|Zónázó|Elővétel|Büntetés",
        "5": "Jegypénztár|Jegyautomata|MÁV app|Késésigazolás|Váróterem|Aluljáró|Vágány",
        "6": "Kocsiszám|Késő csatlakozás|Felsővezeték-szakadás|Biztosítóberendezés-hiba|Szag|Nyári hőség|Téli hideg",
        "7": "Bérletbélyeg|Karszalag|Fékezés|Puffanás|Átszállás|Gyűjtőjegy|Kiegészítő jegy"
      },
      "aliases": {
        "keses": "Késés",
        "volan": "Volánbusz",
        "intercity": "IC",
        "mav": "MÁV app"
      }
    },
    {
      "id": "hu_easy_magyar_radios_vagy_teves_reklams",
      "group": "magyarorszag",
      "topicTag": "wordplay",
      "style": "creative",
      "prompt": "Magyar rádiós vagy tévés reklámszlogen, amit mindenki ismer",
      "hint": "Pl. fülbemászó mondatok, amiket gyerekkorunk óta hallunk",
      "person": false,
      "wikiHints": [
        "reklamszlogen",
        "magyar",
        "teve",
        "radio",
        "szlogen"
      ],
      "enWikiHints": [],
      "tiers": {
        "1": "Csak egy kicsit|Ezt nézd meg|Mert megérdemlem|Többet adunk|Ne hagyja ki|Irány a piac|Megéri",
        "2": "Mindig van megoldás|Jó áron|A legjobb választás|Tudod, mi a jó|Hazaérni jó|Minden napra|Gondolj rá",
        "3": "Válassz okosan|Ne feledd|Hívd most|Rendeld meg még ma|Különleges ajánlat|Csak ma|Részletek a boltban",
        "4": "Ne csak nézd, vedd is|Érezd a különbséget|Az élet szép|Új íz, új élmény|Így is lehet|Bízz bennünk|Szenvedéllyel",
        "5": "Gondoskodunk rólad|Mindenkinek jár|Légy résen|Változz velünk|Több mint gondolnád|Élj a mának|Neked készült",
        "6": "Különbség, amit érzel|Kiváló minőség|Tradíció és innováció|Együtt könnyebb|Az otthon melege|Jöjjön el|Várjuk szeretettel",
        "7": "Megbízható partner|Minőség elérhető áron|Biztonságban|Frissesség minden nap|Stílus és kényelem|Gondtalan élet|Siker együtt"
      },
      "aliases": {
        "mert megerdemlem": "Mert megérdemlem",
        "megéri": "Megéri",
        "csak ma": "Csak ma"
      }
    },
    {
      "id": "hu_easy_magyar_sportcsarnok_vagy_ismert",
      "group": "magyarorszag",
      "topicTag": "sport",
      "style": "concrete",
      "prompt": "Magyar sportcsarnok vagy ismert meccshelyszín",
      "hint": "Pl. nagy stadionok, arénák és sportcsarnokok itthon",
      "person": false,
      "wikiHints": [
        "sportcsarnok",
        "stadion",
        "magyarorszag",
        "puskas arena",
        "groupama",
        "mvm dome"
      ],
      "enWikiHints": [
        "stadium in hungary",
        "puskas arena",
        "mvm dome",
        "groupama arena"
      ],
      "tiers": {
        "1": "Puskás Aréna|MVM Dome|Groupama Aréna|Papp László Sportaréna|DVTK Stadion|Nagyerdei Stadion|MOL Aréna Sóstó",
        "2": "Hidegkuti Nándor Stadion|Illovszky Rudolf Stadion|Bozsik Aréna|Főnix Aréna|Veszprém Aréna|Audi Aréna Győr|Pick Aréna",
        "3": "Tüskecsarnok|SYMA Csarnok|BOK Csarnok|Bányász Stadion|ZTE Aréna|Haladás Sportkomplexum|Duna Aréna",
        "4": "Komjádi uszoda|Alfréd Hajós Sportuszoda|Margitszigeti uszoda|Hungaroring|Balaton Park Circuit|Pannónia-Ring|Városligeti Műjégpálya",
        "5": "Kincsem Park|Megyeri úti stadion|Szusza Ferenc Stadion|ETO Park|Sóstói Stadion|Pancho Aréna|Diósgyőri Stadion",
        "6": "Kaposvár Aréna|Messzi István Sportcsarnok|Kodály Zoltán Sportcsarnok|Lauber Dezső Sportcsarnok|Tiszavirág Sportuszoda|Csík Ferenc Uszoda|Debreceni Jégcsarnok",
        "7": "Rákosmenti Sportcsarnok|MOM Sport|Vasas Folyondár|BVSC Stadion|Újpest Stadion|Kispest Stadion|Nyíregyháza Városi Stadion"
      },
      "aliases": {
        "puskas": "Puskás Aréna",
        "groupama": "Groupama Aréna",
        "papp laszlo": "Papp László Sportaréna",
        "boc": "BOK Csarnok"
      }
    },
    {
      "id": "hu_easy_magyar_peksegben_kaphato_sos_pek",
      "group": "magyarorszag",
      "topicTag": "food",
      "style": "concrete",
      "prompt": "Magyar pékségben kapható sós péksütemény",
      "hint": "Pl. klasszikus sós nasi vagy reggeli a helyi pékségből",
      "person": false,
      "wikiHints": [
        "magyar pekseg",
        "sos peksutemeny",
        "pogacsa",
        "kifli",
        "perec",
        "sajtrolo",
        "magyar gasztronomia"
      ],
      "enWikiHints": [],
      "tiers": {
        "1": "Sajtos pogácsa|Kifli|Zsemle|Perec|Pizzás csiga|Sajtos stangli|Virsli leveles tésztában",
        "2": "Tepertős pogácsa|Túrós pogácsa|Sajtos kifli|Magvas zsemle|Sajtos perec|Baconös csiga|Krumplis pogácsa",
        "3": "Császárzsemle|Köményes kifli|Sós kifli|Szezámmagos perec|Sajtroló|Sonkás-sajtos táska|Vajaskifli",
        "4": "Mákos kifli|Rozskifli|Tönköly zsemle|Fokhagymás stangli|Juhtúrós pogácsa|Tökmagos pogácsa|Káposztás kocka",
        "5": "Húsvéti fonott kalács|Lángos|Lepény|Pizzás táska|Gombás táska|Spenótos-fetás táska|Hagymás pogácsa",
        "6": "Tökmagos stangli|Chilis-sajtos csiga|Medvehagymás pogácsa|Szilvalekváros helyett túrós táska|Csavart sajtos rúd|Burgonyás kifli",
        "7": "Kovászos bagett|Cheddaros-jalapenós csiga|Köményes rúd|Rostélyos kifli|Szódás pogácsa|Töpörtyűs tekercs"
      },
      "aliases": {
        "pogacsa": "Sajtos pogácsa",
        "pizzas csiga": "Pizzás csiga",
        "tepertos": "Tepertős pogácsa",
        "sajtos kifli": "Sajtos kifli",
        "virsli tesztaban": "Virsli leveles tésztában",
        "sajtrolo": "Sajtroló"
      }
    },
    {
      "id": "hu_easy_magyarorszagon_nepszeru_kavehazi",
      "group": "magyarorszag",
      "topicTag": "drink",
      "style": "concrete",
      "prompt": "Magyarországon népszerű kávéházi vagy bolti jeges ital",
      "hint": "Pl. hűsítő kávé, tea vagy édes ital nyárra",
      "person": false,
      "wikiHints": [
        "jeges kave",
        "jeges tea",
        "kavehaz",
        "uditoital",
        "limonade",
        "jegkasa"
      ],
      "enWikiHints": [
        "iced coffee",
        "iced tea",
        "frappe",
        "lemonade",
        "cold brew"
      ],
      "tiers": {
        "1": "Jeges kávé|Jeges tea|Limonádé|Kóla jéggel|Narancslé|Szörp|Jeges csoki",
        "2": "Frappé|Jeges latte|Citromos jeges tea|Barackos jeges tea|Bodzás limonádé|Málnás limonádé|Jeges kakaó",
        "3": "Cold brew|Espresso tonic|Matcha latte jéggel|Epres limonádé|Mojito limonádé|Jeges americano|Jégkása",
        "4": "Karamellás jeges latte|Vaníliás frappé|Zöld tea jéggel|Mangós limonádé|Uborkás limonádé|Jeges cappuccino|Fehér csokis frappé",
        "5": "Nitro cold brew|Kókuszos jeges kávé|Gyömbéres limonádé|Levandulás limonádé|Hibiszkuszos jeges tea|Affogato|Jeges chai latte",
        "6": "Mogyorós jeges latte|Passiógyümölcsös jeges tea|Görögdinnyés limonádé|Tonic espresso narancs|Jeges macchiato|Barackos smoothie",
        "7": "Sós karamellás cold brew|Yuzu limonádé|Kurkumás jeges latte|Kávés tonic bodzával|Borsmentás jeges tea|Fekete szeder limonádé"
      },
      "aliases": {
        "jegeskave": "Jeges kávé",
        "jegestea": "Jeges tea",
        "frappe": "Frappé",
        "limonade": "Limonádé",
        "ice tea": "Jeges tea",
        "jegkasa": "Jégkása"
      }
    },
    {
      "id": "hu_easy_magyar_gyermekmusor_vagy_meseelo",
      "group": "magyarorszag",
      "topicTag": "film",
      "style": "concrete",
      "prompt": "Magyar gyermekműsor vagy meseelőadás a tévéből",
      "hint": "Pl. esti mese vagy gyerekműsor, amin generációk nőttek fel",
      "person": false,
      "wikiHints": [
        "magyar gyermekmusor",
        "esti mese",
        "rajzfilm",
        "babszinhaz",
        "tv maci",
        "pom pom"
      ],
      "enWikiHints": [],
      "tiers": {
        "1": "TV Maci|Esti mese|Mazsola és Tádé|Süsü, a sárkány|Magyar népmesék|A nagy ho-ho-horgász|Frakk, a macskák réme",
        "2": "Pom Pom meséi|A kockásfülű nyúl|Dr. Bubó|Vuk|Vízipók-csodapók|Kukori és Kotkoda|Mézga család",
        "3": "Mekk Elek|Mirr-Murr kandúr|Futrinka utca|Zsebtévé|Kölyökidő|Bóbita|Csimpi",
        "4": "Bogyó és Babóca|Kuflik|Misi Mókus|Pumukli|Lolka és Bolka|Kisvakond|Gombóc Artúr",
        "5": "Kíváncsi Fáncsi|Trombi és a Tűzmanó|Varjúdombi mesék|Krisztián, a horgász|Mesék Mátyás királyról|Magyarország kis mesevilága",
        "6": "Tévé-Maci esti meséje|Állatok az erdőben|Süni és barátai|KerekMese|Csodakút|Hupikék törpikék",
        "7": "Manó és a kerek erdő|Százszorszép|Táltosfiú|Huncutka|Csillagszemű|A kiskakas gyémánt félkrajcárja"
      },
      "aliases": {
        "tv maci": "TV Maci",
        "susu": "Süsü, a sárkány",
        "frakk": "Frakk, a macskák réme",
        "mazsola es tade": "Mazsola és Tádé",
        "kockasfulu nyul": "A kockásfülű nyúl",
        "pom pom": "Pom Pom meséi"
      }
    },
    {
      "id": "hu_easy_magyarorszagon_athalado_autopaly",
      "group": "magyarorszag",
      "topicTag": "travel",
      "style": "concrete",
      "prompt": "Magyarországon áthaladó autópálya",
      "hint": "Pl. M-jelű gyorsforgalmi út vagy körgyűrű",
      "person": false,
      "wikiHints": [
        "magyarorszag autopalya",
        "m1 autopalya",
        "m3 autopalya",
        "m7 autopalya",
        "m0 korgyuru",
        "m5 autopalya"
      ],
      "enWikiHints": [],
      "tiers": {
        "1": "M0|M1|M3|M5|M6|M7",
        "2": "M2|M4|M30|M31|M35|M43",
        "3": "M15|M19|M44|M51|M60|M70",
        "4": "M85|M86|M8|M9|M25|M34",
        "5": "M49|M76|M80|M100|M87|M3-as bevezető",
        "6": "M0 keleti szektor|M0 déli szektor|M0 északi szektor|M1-M7 közös szakasz|M30 Miskolc–Tornyosnémeti",
        "7": "M44 Békéscsaba felé|M60 Pécs felé|M43 Szeged–Nagylak|M35 Debrecen felé|M70 Letenye–Tornyiszentmiklós"
      },
      "aliases": {
        "m1-es": "M1",
        "m3-as": "M3",
        "m5-os": "M5",
        "m7-es": "M7",
        "m0-as": "M0",
        "korgyuru": "M0"
      }
    },
    {
      "id": "hu_easy_hires_magyar_labdarugo_a_multbol",
      "group": "magyarorszag",
      "topicTag": "person",
      "style": "concrete",
      "prompt": "Híres magyar labdarúgó a múltból vagy jelenből",
      "hint": "Pl. aranycsapatbeli legenda vagy mai válogatott sztár",
      "person": true,
      "wikiHints": [
        "magyar labdarugo",
        "puskas ferenc",
        "szoboszlai dominik",
        "aranycsapat",
        "kubala laszlo",
        "albert florian"
      ],
      "enWikiHints": [
        "hungarian footballer",
        "ferenc puskas",
        "dominik szoboszlai",
        "golden team",
        "florian albert"
      ],
      "tiers": {
        "1": "Puskás Ferenc|Szoboszlai Dominik|Király Gábor|Dzsudzsák Balázs|Gera Zoltán|Kocsis Sándor|Hidegkuti Nándor",
        "2": "Albert Flórián|Grosics Gyula|Bozsik József|Czibor Zoltán|Kubala László|Szalai Ádám|Gulácsi Péter",
        "3": "Willi Orbán|Sallai Roland|Nyilasi Tibor|Törőcsik András|Détári Lajos|Kiprich József|Juhász Roland",
        "4": "Bene Ferenc|Farkas János|Mészöly Kálmán|Schlosser Imre|Sárosi György|Zsengellér Gyula|Buzánszky Jenő",
        "5": "Lóránt Gyula|Zakariás József|Budai László|Puskás Öcsi|Kerkez Milos|Varga Barnabás|Nego Loic",
        "6": "Dibusz Dénes|Lang Ádám|Fiola Attila|Kleinheisler László|Nagy Ádám|Gazdag Dániel|Schäfer András",
        "7": "Sándor Károly|Pál Tibor|Kovács Kálmán|Bognár György|Disztl Péter|Kardos József|Esterházy Márton"
      },
      "aliases": {
        "puskas": "Puskás Ferenc",
        "szoboszlai": "Szoboszlai Dominik",
        "kiraly gabor": "Király Gábor",
        "dzsudzsak": "Dzsudzsák Balázs",
        "gera": "Gera Zoltán",
        "albert florian": "Albert Flórián"
      }
    },
    {
      "id": "krn_hu_asvanyvizmarka_a_boltok_polcairo",
      "group": "magyarorszag",
      "topicTag": "drink",
      "style": "concrete",
      "prompt": "Ásványvízmárka a boltok polcairól",
      "hint": "Pl. magyar vagy ismert külföldi ásványvíz",
      "person": false,
      "wikiHints": [
        "asvanyviz",
        "szentkiralyi",
        "theodora",
        "apenta",
        "mizse",
        "natur aqua",
        "jana"
      ],
      "enWikiHints": [
        "mineral water",
        "evian",
        "san pellegrino",
        "perrier",
        "voss",
        "fiji"
      ],
      "tiers": {
        "1": "Szentkirályi|NaturAqua|Theodora|Apenta|Mizse|Jana|Evian",
        "2": "Veritas|Ave|Fonyódi|Kékkúti|Margitszigeti|Visegrádi|San Pellegrino",
        "3": "Perrier|Voss|Fiji|Balfi|Parádi|Bükki|Zala",
        "4": "Szent András|Tiszakécskei|Alföldi|Vichy|Volvic|Contrex|Badoit",
        "5": "Römerquelle|Vöslauer|Rajec|Mattoni|Magnesia|Borsec|Tusnád",
        "6": "Aquarius|Acqua Panna|Lete|Gerolsteiner|Rhens|Apollinaris|Radenska",
        "7": "Saratoga|Panna|Ferrarelle|Lurisia|Buxton|Highland Spring"
      },
      "aliases": {
        "szentkiralyi": "Szentkirályi",
        "naturaqua": "NaturAqua",
        "theodora": "Theodora",
        "apenta": "Apenta",
        "mizse": "Mizse",
        "pellegrino": "San Pellegrino"
      }
    },
    {
      "id": "hu_easy_magyar_konyhai_eszkoz_vagy_fusze",
      "group": "magyarorszag",
      "topicTag": "kitchen",
      "style": "creative",
      "prompt": "Magyar konyhai eszköz vagy fűszer, ami szinte minden háztartásban ott van",
      "hint": "Pl. fakanál, pirospaprika, fokhagymanyomó vagy kömény",
      "person": false,
      "wikiHints": [
        "magyar konyha",
        "fakanal",
        "pirospaprika",
        "bors",
        "so",
        "fokhagymanyomo",
        "komeny"
      ],
      "enWikiHints": [],
      "tiers": {
        "1": "Fakanál|Pirospaprika|Só|Bors|Vágódeszka|Kés|Kömény",
        "2": "Fokhagymanyomó|Krumplinyomó|Kávéfőző|Kotyogós|Lábos|Merőkanál|Reszelő",
        "3": "Majoranna|Babérlevél|Delikát|Vegeta|Gulyáskrém|Erős Pista|Piros Arany",
        "4": "Klopfoló|Habverő|Tésztaszűrő|Keverőtál|Tepsi|Nyújtófa|Szódásszifon",
        "5": "Köménymag|Csípős paprika|Fűszerpaprika|Zeller|Petrezselyem|Kapor|Ecet",
        "6": "Tölcsér|Mérleg|Sajtreszelő|Kukta|Palacsintasütő|Fazék|Szitáló",
        "7": "Szaftkanál|Kötözőzsinór|Zsírosbödön|Borsőrlő|Sóőrlő|Káposztagyalu"
      },
      "aliases": {
        "fakanal": "Fakanál",
        "paprika": "Pirospaprika",
        "kotyogos": "Kotyogós",
        "eros pista": "Erős Pista",
        "piros arany": "Piros Arany",
        "delikat": "Delikát"
      }
    },
    {
      "id": "hu_easy_iskolai_menzarol_ismeros_etel_va",
      "group": "magyarorszag",
      "topicTag": "food",
      "style": "creative",
      "prompt": "Iskolai menzáról ismerős étel vagy desszert",
      "hint": "Pl. klasszikus menzakaja: főzelék, grízes tészta vagy piskóta csokiöntettel",
      "person": false,
      "wikiHints": [
        "iskolai menza",
        "finomfozelek",
        "grizes teszta",
        "paradicsomleves",
        "mákos teszta",
        "tejbegríz"
      ],
      "enWikiHints": [],
      "tiers": {
        "1": "Grízes tészta|Paradicsomleves|Mákos tészta|Tejbegríz|Finomfőzelék|Spagetti|Piskóta csokiöntettel",
        "2": "Krumplifőzelék|Borsófőzelék|Tökfőzelék|Spenótfőzelék|Lencsefőzelék|Csirkepörkölt|Rántott sajt",
        "3": "Piskótatekercs|Aranygaluska|Somlói galuska|Mákos guba|Túrógombóc|Diós tészta|Krumplistészta",
        "4": "Gyümölcsleves|Borsóleves|Májgombócleves|Csontleves|Zöldbableves|Frankfurti leves|Babgulyás",
        "5": "Fasírt|Stefánia vagdalt|Rántott csirke|Vadas marha|Rizskoch|Palacsinta|Alma kompót",
        "6": "Káposztás tészta|Lecsó|Székelykáposzta|Brassói aprópecsenye|Túrós csusza|Milánói makaróni",
        "7": "Párizsi szelet|Májrizottó|Sárgaborsó-főzelék|Sóskafőzelék|Zsemlegombóc|Kakaós csiga"
      },
      "aliases": {
        "grizes teszta": "Grízes tészta",
        "tejbegríz": "Tejbegríz",
        "tejbegriz": "Tejbegríz",
        "finomfozelek": "Finomfőzelék",
        "krumplisteszta": "Krumplistészta",
        "makos guba": "Mákos guba"
      }
    },
    {
      "id": "hu_easy_magyar_pop_vagy_mulatosslager_am",
      "group": "magyarorszag",
      "topicTag": "music",
      "style": "creative",
      "prompt": "Magyar pop- vagy mulatóssláger, amit minden esküvőn leadnak",
      "hint": "Pl. klasszikus magyar bulizene, amit mindenki ismer a lakodalomban",
      "person": false,
      "wikiHints": [
        "magyar slager",
        "mulatos",
        "eskuvo",
        "lakodalom",
        "pocsolyaba leptem",
        "neoton"
      ],
      "enWikiHints": [],
      "tiers": {
        "1": "Nézz az ég felé|Pocsolyába léptem|Aranyeső|Szállj el kismadár|220 felett|Száz év|Repülj, madár",
        "2": "Kétforintos dal|Szomorú vasárnap|Csavard fel a szőnyeget|Nélküled|Csókkirály|Holnap hajnalig|Santa Maria",
        "3": "Micsoda nő ez a férfi|Fekete vonat|Azt mondtad|Szerelemvonat|Egy asszony miatt|Királylány|Hosszú fekete haj",
        "4": "Nem leszek a játékszered|Keresem a lányt|Valami Amerika|Várj, míg felkel majd a nap|Apu vedd meg|Úristen",
        "5": "Házibuli|Csillagok|Szabadnak születtem|Táncolj még|Elpattant egy húr|Mindenkinek van egy álma",
        "6": "Kislány a zongoránál|Árva fiú|Zene nélkül mit érek én|Néma szerelem|Csak a szívemet adom",
        "7": "Gyöngyhajú lány|Kérek egy puszit|Szép város Kolozsvár|Akácos út|Látod, édesanyám"
      },
      "aliases": {
        "220 felett": "220 felett",
        "aranyeso": "Aranyeső",
        "pocsolyaba leptem": "Pocsolyába léptem",
        "szallj el kismadar": "Szállj el kismadár",
        "holnap hajnalig": "Holnap hajnalig",
        "uristen": "Úristen"
      }
    },
    {
      "id": "hu_easy_magyar_fozelek_amit_az_iskolai_m",
      "group": "magyarorszag",
      "topicTag": "food",
      "style": "concrete",
      "prompt": "Magyar főzelék, amit az iskolai menzán adnak",
      "hint": "Pl. klasszikus menzai főzelék, amit rántással vagy habarással sűrítenek",
      "person": false,
      "wikiHints": [
        "fozelek",
        "magyar konyha",
        "menza",
        "borsofoizelek",
        "spenot",
        "tokfozelek"
      ],
      "enWikiHints": [],
      "tiers": {
        "1": "Borsófőzelék|Lencsefőzelék|Spenót|Babfőzelék|Krumplifőzelék|Tökfőzelék|Káposztafőzelék",
        "2": "Zöldbabfőzelék|Finomfőzelék|Kelkáposzta-főzelék|Sóskafőzelék|Sárgarépafőzelék|Burgonyafőzelék",
        "3": "Zöldborsófőzelék|Paradicsomos káposzta|Savanyú káposzta főzelék|Karalábéfőzelék|Cukkinifőzelék|Brokkolifőzelék",
        "4": "Karfiolfőzelék|Vöröslencse-főzelék|Sárgaborsó-főzelék|Fejtettbab-főzelék|Gombafőzelék|Padlizsánfőzelék",
        "5": "Sütőtökfőzelék|Céklafőzelék|Kelbimbófőzelék|Csicseriborsó-főzelék|Édesburgonya-főzelék|Zellerfőzelék",
        "6": "Kínai kel főzelék|Mángoldfőzelék|Csalánfőzelék|Póréhagyma-főzelék|Spárgafőzelék|Rebarbarafőzelék",
        "7": "Paszternákfőzelék|Feketegyökér-főzelék|Csicsókafőzelék|Tavaszi zöldségfőzelék|Articsókafőzelék|Patiszonfőzelék"
      },
      "aliases": {
        "paraj": "Spenót",
        "krumpli fozelek": "Krumplifőzelék",
        "zoldborso": "Zöldborsófőzelék",
        "kelkaposzta fozelek": "Kelkáposzta-főzelék",
        "sargaborso": "Sárgaborsó-főzelék",
        "soska": "Sóskafőzelék"
      }
    },
    {
      "id": "hu_easy_magyar_rapper_vagy_hiphop_eloado",
      "group": "magyarorszag",
      "topicTag": "music",
      "style": "concrete",
      "prompt": "Magyar rapper vagy hiphop előadó",
      "hint": "Pl. ismert magyar rapper, trap előadó vagy hiphop formáció tagja",
      "person": true,
      "wikiHints": [
        "magyar rapper",
        "magyar hiphop",
        "konnyuzene",
        "trap",
        "eloado",
        "zene"
      ],
      "enWikiHints": [],
      "tiers": {
        "1": "Majka|Azahriah|Krúbi|Beton.Hofi|Curtis|Dopeman|Ganxsta Zolee",
        "2": "Sub Bass Monster|Punnany Massif|Halott Pénz|BSW|AK26|Desh|Kkevin",
        "3": "Pogány Induló|T. Danny|Manuel|Missh|Essemm|Siska Finuccsi|Funktasztikus",
        "4": "Mikee Mykanic|Tirpa|Bankos|NKS|Killakikitt|Bobafett|Eckü",
        "5": "Hősök|Bëlga|Animal Cannibals|Kowalsky|Mr. Busta|Rico|Miss Mood",
        "6": "Krazy|Sör és Fű|Gege|Bongor|6363|Co Lee|Lil Frakk",
        "7": "Dzsúdló|Miller David|Kubo|Ekhoe|Gyuris|Szalai|Franko"
      },
      "aliases": {
        "ganxta": "Ganxsta Zolee",
        "sub bass": "Sub Bass Monster",
        "beton hofi": "Beton.Hofi",
        "tdanny": "T. Danny",
        "pogany indulo": "Pogány Induló",
        "halott penz": "Halott Pénz"
      }
    },
    {
      "id": "hu_easy_dolog_ami_egy_magyar_fesztivalon",
      "group": "magyarorszag",
      "topicTag": "holiday",
      "style": "creative",
      "prompt": "Dolog, ami egy magyar fesztiválon mindig történik",
      "hint": "Pl. tipikus élmény, tárgy vagy helyzet Szigeten, Balaton Soundon vagy vidéki fesztiválon",
      "person": false,
      "wikiHints": [
        "fesztival",
        "sziget fesztival",
        "koncert",
        "kemping",
        "nyar",
        "magyarorszag"
      ],
      "enWikiHints": [],
      "tiers": {
        "1": "Koncert|Sörözés|Táncolás|Sorban állás|Por|Karszalag|Sátorozás",
        "2": "Sár|Elveszett telefon|Drága lángos|Hangos zene|Napszemüveg|Éjszakai buli",
        "3": "Toi-toi WC|Ismerkedés|Szelfizés|Tűzijáték|Zuhanyzásért sorban állás|Légmatrac",
        "4": "Kimerültség|Berekedt hang|Feltört láb|Repohár|Gyorskaja|Késés a színpadnál",
        "5": "Szieszta a fűben|Napelemes töltő|Kalap viselés|Esőkabát vásárlás|Napégés|Házibuli a kempingben",
        "6": "Meglepetés fellépő|Főnök nélküli szabadság|Hajnalig tartó beszélgetés|Elhagyott sátorhely|Zajos szomszéd",
        "7": "Szivárvány a vihar után|Búcsúzás a kapuban|Másnapos reggeli|Karszalag levágás|Festékszórás|Pólócsere"
      },
      "aliases": {
        "sor": "Sörözés",
        "tanc": "Táncolás",
        "toitoi": "Toi-toi WC",
        "repohar": "Repohár",
        "sator": "Sátorozás",
        "esokabat": "Esőkabát vásárlás"
      }
    },
    {
      "id": "hu_easy_hely_budapesten_ahol_nyaron_kiul",
      "group": "magyarorszag",
      "topicTag": "geo_city",
      "style": "creative",
      "prompt": "Hely Budapesten, ahol nyáron kiülnek a fiatalok",
      "hint": "Pl. kedvelt budapesti park, tér, rakpart vagy romkocsma nyári estéken",
      "person": false,
      "wikiHints": [
        "budapest",
        "margit sziget",
        "deak ter",
        "romkocsma",
        "duna part",
        "park"
      ],
      "enWikiHints": [],
      "tiers": {
        "1": "Margitsziget|Deák tér|Szabadság híd|Kopaszi-gát|Római-part|Gozsdu udvar|Városliget",
        "2": "Erzsébet tér|Akvárium|Budapest Park|Szimpla Kert|Gellért-hegy|Dunakorzó|Normafa",
        "3": "Nehru-part|Bálna|Kálvin tér|Madách tér|Szent István tér|Lánchíd|Fővám tér",
        "4": "Károlyi-kert|Múzeumkert|Batthyány tér|Vigadó tér|Jászai Mari tér|Szentendrei HÉV-part",
        "5": "Filozófusok kertje|Óbudai-sziget|Hűvösvölgy|Kossuth tér|Millenáris|Feneketlen-tó",
        "6": "Naplás-tó|Orczy-kert|Szentlélek tér|Bakáts tér|Mikszáth tér|Gellért rakpart",
        "7": "Dürer Kert|Kobuci Kert|A38 Hajó|Zsiráf|Ponyvaregény|Élesztőház"
      },
      "aliases": {
        "margit sziget": "Margitsziget",
        "deak": "Deák tér",
        "szabihid": "Szabadság híd",
        "szimpla": "Szimpla Kert",
        "bp park": "Budapest Park",
        "romai part": "Római-part"
      }
    },
    {
      "id": "hu_easy_magyar_tortenelmi_szemely_akirol",
      "group": "magyarorszag",
      "topicTag": "person",
      "style": "creative",
      "prompt": "Magyar történelmi személy, akiről utca vagy tér van elnevezve",
      "hint": "Pl. király, szabadságharcos, író, költő vagy tudós, akinek nevét gyakran látod utcatáblán",
      "person": true,
      "wikiHints": [
        "magyar tortenelem",
        "utca",
        "ter",
        "petofi",
        "kossuth",
        "szechenyi"
      ],
      "enWikiHints": [],
      "tiers": {
        "1": "Kossuth Lajos|Petőfi Sándor|Széchenyi István|Rákóczi Ferenc|Szent István|Mátyás király|Ady Endre",
        "2": "József Attila|Arany János|Deák Ferenc|Batthyány Lajos|Bartók Béla|Kodály Zoltán|Bem József",
        "3": "Hunyadi János|Zrínyi Miklós|Dobó István|Semmelweis Ignác|Bolyai János|Eötvös Loránd|Erkel Ferenc",
        "4": "Móricz Zsigmond|Jókai Mór|Mikszáth Kálmán|Vörösmarty Mihály|Kölcsey Ferenc|Bajcsy-Zsilinszky Endre",
        "5": "Wesselényi Miklós|Andrássy Gyula|Bethlen Gábor|Bocskai István|Thököly Imre|Nagy Imre",
        "6": "Károlyi Mihály|Görgei Artúr|Damjanich János|Klapka György|Táncsics Mihály|Liszt Ferenc",
        "7": "Munkácsy Mihály|Csontváry Kosztka Tivadar|Jedlik Ányos|Puskás Ferenc|Blaha Lujza|Gárdonyi Géza"
      },
      "aliases": {
        "kossuth": "Kossuth Lajos",
        "petofi": "Petőfi Sándor",
        "szechenyi": "Széchenyi István",
        "rakoczi": "Rákóczi Ferenc",
        "matyas": "Mátyás király",
        "ady": "Ady Endre"
      }
    },
    {
      "id": "hu_easy_tipikus_szilveszteri_dolog_vagy",
      "group": "magyarorszag",
      "topicTag": "holiday",
      "style": "creative",
      "prompt": "Tipikus szilveszteri dolog vagy étel Magyarországon",
      "hint": "Pl. hagyományos újévi étel, ital vagy szórakozás Magyarországon",
      "person": false,
      "wikiHints": [
        "szilveszter",
        "ujev",
        "lencse",
        "virsli",
        "pezsgo",
        "tuzijatek"
      ],
      "enWikiHints": [],
      "tiers": {
        "1": "Lencsefőzelék|Virsli|Pezsgő|Tűzijáték|Malacsült|Kocsonya|Petárda",
        "2": "Trombita|Konfetti|Szerencsepénz|Malacpersely|Négylevelű lóhere|Kéményseprő|Visszaszámlálás",
        "3": "Buli|Házibuli|Másnaposság|Korhelyleves|Pogácsa|Korsós sör|Himnusz",
        "4": "Újévi fogadalom|Csók éjfélkor|Ölelés|Koccintás|Boldog új évet|Zászló|Papírcsákó",
        "5": "Maszk|Álarc|Csillagszóró|Szerpentin|Lufi|Kocsmázás|Éjszakai séta",
        "6": "Kocsonyás disznó|Mustár|Torma|Friss kenyér|Pezsgőspohár|Királyi bál",
        "7": "Újévi koncert|Szekszárdi vörösbor|Különleges koktél|Sós aprósütemény|Zenehajtás|Szembenézés az új évvel"
      },
      "aliases": {
        "lencse": "Lencsefőzelék",
        "tuzijatek": "Tűzijáték",
        "pezsgo": "Pezsgő",
        "malac": "Malacsült",
        "buék": "Boldog új évet"
      }
    },
    {
      "id": "hu_easy_dolog_ami_egy_magyar_piacon_mind",
      "group": "magyarorszag",
      "topicTag": "food",
      "style": "creative",
      "prompt": "Dolog, ami egy magyar piacon mindig kapható",
      "hint": "Pl. friss zöldség, gyümölcs, tejtermék vagy péksütemény a piaci kofáktól",
      "person": false,
      "wikiHints": [
        "piac",
        "zoldseg",
        "gyumolcs",
        "langos",
        "tojas",
        "savanyusag"
      ],
      "enWikiHints": [],
      "tiers": {
        "1": "Paradicsom|Paprika|Krumpli|Hagyma|Alma|Tojás|Méz",
        "2": "Lángos|Tejföl|Túró|Sajt|Savanyúság|Kolbász|Virág",
        "3": "Sárgarépa|Zeller|Petrezselyem|Uborka|Cukkini|Körte|Szilva",
        "4": "Őszibarack|Eper|Cseresznye|Szőlő|Dinnye|Káposzta|Karfiol",
        "5": "Brokkoli|Fokhagyma|Tepertő|Szalonna|Füstölt sonka|Lekvár|Szörp",
        "6": "Friss kenyér|Kalács|Csirkehús|Libamáj|Dió|Mák|Fűszerpaprika",
        "7": "Szárazvirág|Kovászos uborka|Csalamádé|Kovászos kenyér|Gomba|Csili paprika"
      },
      "aliases": {
        "burgonya": "Krumpli",
        "savanyu": "Savanyúság",
        "gorogdinnye": "Dinnye",
        "voroshagyma": "Hagyma",
        "pirospaprika": "Fűszerpaprika"
      }
    },
    {
      "id": "hu_easy_magyarorszagi_varos_ahol_hires_f",
      "group": "magyarorszag",
      "topicTag": "geo_city",
      "style": "creative",
      "prompt": "Magyarországi város, ahol híres fesztivál vagy esemény van",
      "hint": "Pl. város, amely híres zenei, gasztronómiai vagy kulturális fesztiváljairól",
      "person": false,
      "wikiHints": [
        "magyarorszag",
        "varos",
        "fesztival",
        "szeged",
        "debrecen",
        "sopron"
      ],
      "enWikiHints": [],
      "tiers": {
        "1": "Budapest|Szeged|Debrecen|Sopron|Pécs|Eger|Veszprém",
        "2": "Győr|Miskolc|Zamárdi|Tokaj|Balatonfüred|Kecskemét|Székesfehérvár",
        "3": "Mohács|Baja|Siófok|Kapolcs|Orfű|Gyula|Szentendre",
        "4": "Balatonboglár|Villány|Balatonszemes|Velence|Bükfürdő|Hajdúszoboszló|Esztergom",
        "5": "Kaposvár|Nyíregyháza|Szombathely|Zalaegerszeg|Nagykanizsa|Szekszárd|Békéscsaba",
        "6": "Keszthely|Tihany|Badacsony|Sárvár|Gyöngyös|Mór|Sárospatak",
        "7": "Tatabánya|Salgótarján|Szolnok|Dunakeszi|Gödöllő|Szigetmonostor"
      },
      "aliases": {
        "bp": "Budapest",
        "fured": "Balatonfüred",
        "szekesfehervar": "Székesfehérvár",
        "hajduszoboszlo": "Hajdúszoboszló",
        "nyiregy": "Nyíregyháza"
      }
    },
    {
      "id": "hu_easy_klasszikus_magyar_sutemeny_amit",
      "group": "magyarorszag",
      "topicTag": "food",
      "style": "concrete",
      "prompt": "Klasszikus magyar sütemény, amit tepsiben sütnek",
      "hint": "Pl. réteges vagy kevert tésztájú süti, amit tepsiben sütve szeletelnek",
      "person": false,
      "wikiHints": [
        "magyar sutemeny",
        "cukraszat",
        "tepsis sutemeny",
        "edesseg",
        "desszert",
        "hazias sutemeny"
      ],
      "enWikiHints": [],
      "tiers": {
        "1": "zserbó|almás pite|mézes krémes|piskótatekercs|linzer|túrós pite|pogácsa",
        "2": "hatlapos|kakaós csiga|szilvás pite|meggyes pite|diós pite|aranygaluska|rakott piskóta",
        "3": "rákóczi túrós|fanta szelet|mákos guba|kókuszgolyó|püspökkenyér|bécsi szelet helyett mákos pite|boci szelet",
        "4": "mézeskalács|hókifli|vaníliás kifli|isleri|néró|habos mákos|túrós batyu|tepertős pogácsa",
        "5": "sajtos rúd|kókuszkocka|sport szelet|mirinda szelet|puncs szelet|képviselőfánk|lúdláb|krémes",
        "6": "marlenka|rigó jancsi|dobos torta|eszterházy torta|kossuth-kifli|pozsonyi kifli|varga béles|kürtőskalács",
        "7": "királyok szelete|női szeszély|túró rudi torta|békebeli diós|almás-mákos rácsos|sárgabarackos pite|mákos bejgli|diós bejgli"
      },
      "aliases": {
        "zserbo": "zserbó",
        "almas pite": "almás pite",
        "mezes kremes": "mézes krémes",
        "pogacsa": "pogácsa",
        "rakoczi turos": "rákóczi túrós",
        "turos pite": "túrós pite"
      }
    },
    {
      "id": "hu_easy_magyar_dal_amit_mindenki_ismer_a",
      "group": "magyarorszag",
      "topicTag": "music",
      "style": "creative",
      "prompt": "Magyar dal, amit mindenki ismer a házibuliból",
      "hint": "Pl. sláger, amit éjfél után az egész társaság együtt üvölt",
      "person": false,
      "wikiHints": [
        "magyar dal",
        "hazibuli",
        "slager",
        "popzene",
        "magyar rock",
        "bulidal"
      ],
      "enWikiHints": [],
      "tiers": {
        "1": "Nézését meg a járását|Repülj madár|Az a szép|Pocsolyába léptem|Csavard fel a szőnyeget|Szállj el kismadár|8 óra munka",
        "2": "Afrika|Nagyon fáj|Százszor ölelj még|Úgy szeretném meghálálni|Mindhalálig mellettem|Pálinka dal|Fekete vonat",
        "3": "Induljon a banzáj|Ezek a fiatalok|Valami Amerika|Csak a zene van|Részegen ki visz majd haza|Elpattant egy húr|Ajjajjaj",
        "4": "Királylány|Bárcsak tudnám|Húzd rá cigány|Bulibáró|Még nem veszíthetek|Kicsi gesztenye|Szerelemre születtem",
        "5": "Álmodtam egy világot|A csitári hegyek alatt|Hajolj bele a hajamba|Elfelejtett dal|Nem csak a húszéveseké a világ|Tavaszi szél vizet áraszt|Valahol Európában",
        "6": "Bikini - Közeli helyeken|Edda - Kör|Omega - Gyöngyhajú lány|Republic - 67-es út|Neoton - Santa Maria|Tankcsapda - Mennyország tourist|Quimby - Most múlik pontosan",
        "7": "Kispál - Ha az életben|Halott Pénz - Valami van a levegőben|Wellhello - Apuveddmeg|Azahriah - Rampapapam|Majka - Belehalok|Follow The Flow - Nem tudja senki|Margaret Island - Eső"
      },
      "aliases": {
        "szallj el kismadar": "Szállj el kismadár",
        "gyongyhaju lany": "Omega - Gyöngyhajú lány",
        "most mulik pontosan": "Quimby - Most múlik pontosan",
        "8 ora munka": "8 óra munka",
        "mennyorszag tourist": "Tankcsapda - Mennyország tourist",
        "csavard fel a szonyeget": "Csavard fel a szőnyeget"
      }
    },
    {
      "id": "hu_easy_budapesti_nevezetesseg_amit_a_tu",
      "group": "magyarorszag",
      "topicTag": "geo_city",
      "style": "creative",
      "prompt": "Budapesti nevezetesség, amit a turisták mindig lefotóznak",
      "hint": "Pl. híres épület, híd vagy tér a fővárosban",
      "person": false,
      "wikiHints": [
        "budapest",
        "nevezetesseg",
        "latnivalo",
        "turizmus",
        "emlekmu",
        "duna part"
      ],
      "enWikiHints": [
        "budapest",
        "landmark",
        "tourist attraction",
        "hungary"
      ],
      "tiers": {
        "1": "Parlament|Lánchíd|Halászbástya|Hősök tere|Budai Vár|Mátyás-templom|Citadella",
        "2": "Széchenyi gyógyfürdő|Gellért-hegy|Szent István-bazilika|Vajdahunyad vára|Margit-sziget|Szabadság híd|Országház",
        "3": "Operaház|Dohány utcai zsinagóga|Andrássy út|Váci utca|Nagycsarnok|Gellért Szálló|Erzsébet híd",
        "4": "Cipők a Duna-parton|Várkert Bazár|Szabadság-szobor|Kopaszi-gát|Fővárosi Állatkert|Millenáris|Néprajzi Múzeum",
        "5": "Magyar Zene Háza|Műcsarnok|Szépművészeti Múzeum|Keleti pályaudvar|Nyugati pályaudvar|Libegő|Sikhló",
        "6": "New York Kávéház|Gresham-palota|Rudas gyógyfürdő|Király fürdő|Terror Háza|Nemzeti Múzeum|Művészetek Palotája",
        "7": "Puskás Aréna|Bálna|Corvin negyed|Kerepesi temető|Gül Baba türbéje|Erzsébet-kilátó|Pálvölgyi-barlang"
      },
      "aliases": {
        "lanchid": "Lánchíd",
        "halaszbastya": "Halászbástya",
        "hosok tere": "Hősök tere",
        "budai var": "Budai Vár",
        "szechenyi furdo": "Széchenyi gyógyfürdő",
        "margitsziget": "Margit-sziget"
      }
    },
    {
      "id": "hu_easy_magyar_kiraly_akirol_szinte_mind",
      "group": "magyarorszag",
      "topicTag": "history",
      "style": "creative",
      "prompt": "Magyar király, akiről szinte mindenki tanult suliban",
      "hint": "Pl. Árpád-házi vagy későbbi uralkodó a történelemkönyvekből",
      "person": true,
      "wikiHints": [
        "magyar kiraly",
        "uralkodo",
        "arpad haz",
        "magyar tortenelem",
        "kozepkor"
      ],
      "enWikiHints": [
        "king of hungary",
        "hungarian monarch",
        "arpad dynasty",
        "history of hungary"
      ],
      "tiers": {
        "1": "Szent István|Mátyás király|Szent László|Könyves Kálmán|IV. Béla|Nagy Lajos|I. Károly Róbert",
        "2": "II. András|I. Géza|III. Béla|Salamon|Aba Sámuel|Orseolo Péter|Zsigmond",
        "3": "I. András|I. Béla|II. Béla|II. Géza|III. István|IV. László|III. András",
        "4": "I. Ulászló|II. Ulászló|II. Lajos|Szapolyai János|I. Ferdinánd|Mária Terézia|II. József",
        "5": "Ferenc József|IV. Károly|I. Lipót|III. Károly|V. István|Imre|II. László",
        "6": "I. Mátyás|Hunyadi Mátyás|V. László|Albert|Luxemburgi Zsigmond|Anjou Lajos|Kun László",
        "7": "III. András az utolsó Árpád-házi|II. István|IV. István|I. József|II. Ferenc|V. Ferdinánd|Miksa"
      },
      "aliases": {
        "szent istvan": "Szent István",
        "matyas kiraly": "Mátyás király",
        "szent laszlo": "Szent László",
        "konyves kalman": "Könyves Kálmán",
        "karoly robert": "I. Károly Róbert",
        "ferenc jozsef": "Ferenc József"
      }
    },
    {
      "id": "hu_easy_sportesemeny_amit_magyarorszagon",
      "group": "magyarorszag",
      "topicTag": "sport",
      "style": "concrete",
      "prompt": "Sportesemény, amit Magyarországon szoktak megrendezni",
      "hint": "Pl. évente vagy rendszeresen hazánkban tartott verseny",
      "person": false,
      "wikiHints": [
        "sportesemeny",
        "magyarorszag",
        "bajnoksag",
        "verseny",
        "budapest sport"
      ],
      "enWikiHints": [
        "hungary sport",
        "sporting event",
        "hungarian grand prix",
        "budapest"
      ],
      "tiers": {
        "1": "Forma-1 Magyar Nagydíj|Balaton-átúszás|Budapest Maraton|Magyar Kupa|NB I|Tour de Hongrie|Kékszalag",
        "2": "Vivicittá|Ultrabalaton|Wizz Air Budapest Félmaraton|Fehérvár AV19 meccs|Veszprém kézilabda rangadó|Fradi-Újpest derbi|Magyar Bajnokság",
        "3": "MotoGP Magyar Nagydíj|Gyulai István Memorial|Budapest Honvéd meccs|Duna Aréna úszó világkupa|Magyar Tenisz Bajnokság|Bükki Hegyi Maraton|Balatonman",
        "4": "Kinizsi Százas|Gerecse 50|Mátrabérc|Szarvasmarha futam|Velencei-tó kerülés|Tisza-tó kerülés|Fertő-tó kerülés",
        "5": "Magyar Rally Bajnokság|Mecsek Rallye|Eger Rallye|Salgó Rallye|Budapest Urban Games|Extreme Man Nagyatád|Ironman Budapest",
        "6": "Szilvásváradi Lipicai Derby|Nemzeti Vágta|Hortobágyi Lovasnapok|Csömör MTB|Eplényi downhill|Kékes csúcsfutás|Bátor Tábor futás",
        "7": "Puskás-Suzuki Kupa|Duna-parti sakkverseny|Magyar Vívó Bajnokság|Országos Íjász Bajnokság|Sárkányhajó Magyar Bajnokság|Balatoni Vitorlás Hét|Siófoki félmaraton"
      },
      "aliases": {
        "f1 magyar nagydij": "Forma-1 Magyar Nagydíj",
        "balaton atuszas": "Balaton-átúszás",
        "kekszalag": "Kékszalag",
        "nb1": "NB I",
        "vivicitta": "Vivicittá",
        "nemzeti vagta": "Nemzeti Vágta"
      }
    },
    {
      "id": "krn_hu_kolbasz_vagy_felvagottfele",
      "group": "magyarorszag",
      "topicTag": "food",
      "style": "concrete",
      "prompt": "Kolbász- vagy felvágottféle",
      "hint": "Pl. csemegepultban kapható szalámi, sonka vagy kolbász",
      "person": false,
      "wikiHints": [
        "kolbasz",
        "felvagott",
        "szalami",
        "husaru",
        "magyar konyha",
        "hentes"
      ],
      "enWikiHints": [
        "sausage",
        "cold cuts",
        "salami",
        "hungarian cuisine"
      ],
      "tiers": {
        "1": "téliszalámi|párizsi|gyulai kolbász|csabai kolbász|sonka|szalámi|májas",
        "2": "szafaládé|virsli|krinolin|debreceni|szalonna|bacon|löncshús",
        "3": "zala felvágott|olasz felvágott|fokhagymás felvágott|pulykamell sonka|csirkemell sonka|mortadella|prosciutto",
        "4": "chorizo|paprikás szalámi|csemege kolbász|csípős kolbász|disznósajt|véres hurka|májas hurka",
        "5": "sajtos párizsi|fokhagymás szalámi|kolozsvári szalonna|erdélyi szalonna|feketeerdő sonka|parmai sonka|serrano sonka",
        "6": "bresaola|salami milano|soproni felvágott|pick szalámi|herz szalámi|lecsókolbász|lángolt kolbász",
        "7": "szárazkolbász|füstölt kolbász|vadászkolbász|bajor kolbász|frankfurti virsli|sütőkolbász|mangalica kolbász"
      },
      "aliases": {
        "teliszalami": "téliszalámi",
        "parizsi": "párizsi",
        "gyulai": "gyulai kolbász",
        "csabai": "csabai kolbász",
        "szalami": "szalámi",
        "debreceni": "debreceni"
      }
    },
    {
      "id": "hu_easy_magyar_nepdal_vagy_kozismert_dal",
      "group": "magyarorszag",
      "topicTag": "music",
      "style": "concrete",
      "prompt": "Magyar népdal vagy közismert dallam",
      "hint": "Pl. énekórán vagy családi eseményeken ismert magyar népdal",
      "person": false,
      "wikiHints": [
        "magyar nepdal",
        "nepzene",
        "dallam",
        "enek",
        "hagyomany",
        "kodaly"
      ],
      "enWikiHints": [],
      "tiers": {
        "1": "Tavaszi szél vizet áraszt|A csitári hegyek alatt|Szép vagy, gyönyörű vagy Magyarország|Boci, boci tarka|Süss fel nap|Csiga-biga gyere ki|Én elmentem a vásárba",
        "2": "Hull a pelyhes fehér hó|Hull a szilva a fáról|Erdő, erdő, erdő|Kössük össze|Tavaszi szél|A horgosi csárda|Hejh, Rákóczi, Bercsényi",
        "3": "Kossuth Lajos azt üzente|Gábor Áron rézágyúja|A jó lovas katonának|Házasodik a tücsök|Csipkefa bimbója|Azért varrom a subát|Kis kece lányom",
        "4": "Bújj, bújj, zöld ág|Adj király katonát|Hejh, de szép a pávaműhely|Jaj, de szépen muzsikálnak|Debrecenbe kéne menni|Által mennék én a Tiszán|Fehér liliomszál",
        "5": "Hej, Dunáról fúj a szél|Az a szép, az a szép|Kék a szemed|Megismerni a kanászt|Kiszáradt a diófa|Zöld erdőben jártam|Érik a szőlő",
        "6": "Túl a vízen egy kosár|Kimentem a szőlőbe|Elvesztettem zsebkendőmet|Katalinka szállj el|Széles a Duna|Csillagok, csillagok|Százados úr",
        "7": "Madárka, madárka|Két szál pünkösdrózsa|A faluban nincsen kislány|Gyere ki, te gyöngyvirág|Repülj madár, repülj|Felszállott a páva|A búza már zöldell"
      },
      "aliases": {
        "tavaszi szel": "Tavaszi szél vizet áraszt",
        "boci boci tarka": "Boci, boci tarka",
        "suss fel nap": "Süss fel nap",
        "kossuth lajos": "Kossuth Lajos azt üzente",
        "erik a szolo": "Érik a szőlő",
        "csitari hegyek": "A csitári hegyek alatt"
      }
    },
    {
      "id": "hu_easy_magyar_ettermi_vagy_bufe_ital",
      "group": "magyarorszag",
      "topicTag": "drink",
      "style": "concrete",
      "prompt": "Magyar éttermi vagy büfé-ital",
      "hint": "Pl. ital, amit szinte minden hazai vendéglőben vagy büfében kérhetsz",
      "person": false,
      "wikiHints": [
        "magyar ital",
        "etterem",
        "bufe",
        "froccs",
        "palinka",
        "kave"
      ],
      "enWikiHints": [],
      "tiers": {
        "1": "fröccs|pálinka|Unicum|sör|kóla|limonádé|szóda",
        "2": "kávé|eszpresszó|hosszúkávé|cappuccino|ásványvíz|rostos üdítő|traubisoda",
        "3": "Márka szőlő|Bambi|nagyfröccs|kisfröccs|hosszúlépés|házmester|viceházmester",
        "4": "sportfröccs|vadász|bor|rosé|forralt bor|tea|forró csoki",
        "5": "jegestea|bodzaszörp|málnaszörp|gyömbér|tonik|fanta|sprite",
        "6": "barackpálinka|szilvapálinka|körtepálinka|cseresznyepálinka|Törley pezsgő|Tokaji aszú|Egri bikavér",
        "7": "Szentkirályi víz|Theodora|Kőbányai sör|Soproni sör|Dreher|Borsodi|Hubertus"
      },
      "aliases": {
        "froccs": "fröccs",
        "palinka": "pálinka",
        "unicum": "Unicum",
        "nagyfroccs": "nagyfröccs",
        "hosszulepes": "hosszúlépés",
        "egri bikaver": "Egri bikavér"
      }
    },
    {
      "id": "hu_easy_dolog_amit_szinte_mindenki_eszik",
      "group": "magyarorszag",
      "topicTag": "holiday",
      "style": "creative",
      "prompt": "Dolog, amit szinte mindenki eszik karácsonykor Magyarországon",
      "hint": "Pl. klasszikus hazai ünnepi fogás vagy édesség",
      "person": false,
      "wikiHints": [
        "karacsony",
        "magyar karacsony",
        "halaszle",
        "bejgli",
        "toltott kaposzta",
        "unnepi etel"
      ],
      "enWikiHints": [],
      "tiers": {
        "1": "halászlé|töltött káposzta|bejgli|szaloncukor|rántott hal|mákos guba|mézeskalács",
        "2": "diós bejgli|mákos bejgli|rántott ponty|kocsonya|korhelyleves|franciasaláta|zserbó",
        "3": "pulyka|kacsa|liba|majonézes krumplisaláta|húsleves|gesztenyés bejgli|almás pite",
        "4": "lencsefőzelék|sült gesztenye|narancs|mandarin|dió|mogyoró|forralt bor",
        "5": "hókifli|vaníliás kifli|linzer|kókuszgolyó|mézes krémes|töltött pulyka|kacsacomb",
        "6": "párnacska|székelykáposzta|sült ponty|rántott harcsa|lazac|rántott hús|fasírt",
        "7": "királyi halászlé|szegedi halászlé|bajai halászlé|pozsonyi kifli|képviselőfánk|sajtos rúd|pogácsa"
      },
      "aliases": {
        "halaszle": "halászlé",
        "toltott kaposzta": "töltött káposzta",
        "bejgli": "bejgli",
        "szaloncukor": "szaloncukor",
        "rantott hal": "rántott hal",
        "makos guba": "mákos guba"
      }
    },
    {
      "id": "hu_easy_magyarorszagon_nepszeru_sor_vagy",
      "group": "magyarorszag",
      "topicTag": "drink",
      "style": "concrete",
      "prompt": "Magyarországon népszerű sör- vagy cidertípus",
      "hint": "Pl. világos láger, barna sör, búzasör vagy ízesített cider",
      "person": false,
      "wikiHints": [
        "sor",
        "cider",
        "lager",
        "buzasor",
        "barnasor",
        "ipa"
      ],
      "enWikiHints": [
        "beer",
        "cider",
        "lager",
        "wheat beer",
        "pale ale"
      ],
      "tiers": {
        "1": "világos sör|láger|barna sör|búzasör|alkoholmentes sör|radler|almás cider",
        "2": "IPA|APA|pilseni|félbarna sör|gyümölcsös sör|meggyes sör|körte cider",
        "3": "kézműves sör|szűretlen sör|csapolt sör|dobozos sör|üveges sör|bak sör|bock",
        "4": "stout|porter|pale ale|amber ale|belga búzasör|witbier|criek|bogyós gyümölcsös cider",
        "5": "dupla IPA|NEIPA|session IPA|vörös sör|fekete sör|füstölt sör|száraz cider",
        "6": "savanyú sör|sour ale|gose|saison|tripel|dubbel|quadrupel|gyömbéres cider",
        "7": "lambic|gueuze|kellerbier|märzen|helles|dunkel|schwarzbier|barleywine|eper cider"
      },
      "aliases": {
        "lager": "láger",
        "ipa": "IPA",
        "apa": "APA",
        "neipa": "NEIPA",
        "pils": "pilseni",
        "almas cider": "almás cider"
      }
    },
    {
      "id": "hu_easy_magyar_valosagshow_vagy_tehetseg",
      "group": "magyarorszag",
      "topicTag": "film",
      "style": "concrete",
      "prompt": "Magyar valóságshow vagy tehetségkutató műsor",
      "hint": "Pl. énekes, főzős vagy beköltözős magyar tévéműsor",
      "person": false,
      "wikiHints": [
        "valosagshow",
        "tehetsegkutato",
        "televizio",
        "magyar",
        "musor",
        "rtl"
      ],
      "enWikiHints": [],
      "tiers": {
        "1": "Való Világ|Megasztár|X-Faktor|Dancing with the Stars|Sztárban Sztár|A Dal|Nyerő Páros",
        "2": "Survivor|Ázsia Expressz|Farm VIP|Konyhafőnök|Séfek Séfe|Cápák között|Exatlon Hungary",
        "3": "Csillag Születik|The Voice|Házasodna a gazda|A Nagy Ő|Párharc|Totem|Kalandra fal",
        "4": "Big Brother|Bár|Házasság első látásra|Az Árulók|Sztárbox|Gyertek át|Drágám, add az életed",
        "5": "Kísértés|Money or Love|Éden Hotel|Celeb vagyok, ments ki innen|Ninja Warrior Hungary|Kincsvadászok|Álarcos Énekes",
        "6": "A Nagy Duett|Szombat Esti Láz|MasterChef VIP|Love Island|Hatalom|A Konyhafőnök VIP|Mestercukrász",
        "7": "Szerelem a láthatáron|A Belső Kör|Csak show és más semmi|A Társulat|Popstars|Kismenők|Sztárban Sztár leszek"
      },
      "aliases": {
        "vv": "Való Világ",
        "xfaktor": "X-Faktor",
        "dwts": "Dancing with the Stars",
        "exatlon": "Exatlon Hungary",
        "azsia expressz": "Ázsia Expressz",
        "konyhafonok": "Konyhafőnök"
      }
    },
    {
      "id": "hu_easy_budapesti_metromegallo_aminek_a",
      "group": "magyarorszag",
      "topicTag": "geo_city",
      "style": "creative",
      "prompt": "Budapesti metrómegálló, aminek a nevében tér szerepel",
      "hint": "Pl. Deák Ferenc tér, Blaha Lujza tér, Kálvin tér",
      "person": false,
      "wikiHints": [
        "budapest",
        "metro",
        "megallo",
        "ter",
        "allomas",
        "bkk"
      ],
      "enWikiHints": [
        "budapest metro",
        "metro station",
        "square",
        "hungary"
      ],
      "tiers": {
        "1": "Deák Ferenc tér|Blaha Lujza tér|Kálvin tér|Nyugati pályaudvar|Keleti pályaudvar|Széll Kálmán tér|Batthyány tér|Astoria",
        "2": "Kossuth Lajos tér|Oktogon|Corvin-negyed|Hősök tere|II. János Pál pápa tér|Rákóczi tér|Fővám tér|Móricz Zsigmond körtér",
        "3": "Klinikák|Kodály körönd|Bajza utca|Vörösmarty tér|Ferenciek tere|Pillangó utca|Örs vezér tere|Lehel tér",
        "4": "Nagyvárad tér|Ecseri út|Határ út|Kőbánya-Kispest|Arany János utca|Gyöngyösi utca|Újpest-központ|Forgách utca",
        "5": "Szent Gellért tér|Újbuda-központ|Bikás park|Kelenföld vasútállomás|Bajcsy-Zsilinszky út|Opera|Puskás Ferenc Stadion|Dózsa György út",
        "6": "Vörösmarty utca|Mexikói út|Széchenyi fürdő|Klinikák-SOTE|Göncz Árpád városközpont|Kálvin tér M3|Kálvin tér M4",
        "7": "Deák Ferenc tér M1|Deák Ferenc tér M2|Deák Ferenc tér M3|Keleti pályaudvar M2|Keleti pályaudvar M4|Batthyány tér H5"
      },
      "aliases": {
        "deak ter": "Deák Ferenc tér",
        "blaha": "Blaha Lujza tér",
        "kalvin": "Kálvin tér",
        "szell kalman": "Széll Kálmán tér",
        "moricz": "Móricz Zsigmond körtér",
        "ors": "Örs vezér tere"
      }
    },
    {
      "id": "hu_easy_magyar_focicsapat_az_elvonalbol",
      "group": "magyarorszag",
      "topicTag": "sport",
      "style": "concrete",
      "prompt": "Magyar focicsapat az élvonalból vagy a múltból",
      "hint": "Pl. Fradi, Újpest, Honvéd, Debrecen, Videoton",
      "person": false,
      "wikiHints": [
        "magyar",
        "labdarugas",
        "focicsapat",
        "nb1",
        "bajnoksag",
        "klub"
      ],
      "enWikiHints": [
        "hungarian football",
        "nemzeti bajnoksag",
        "ferencvaros",
        "ujpest"
      ],
      "tiers": {
        "1": "Ferencváros|Újpest|Budapest Honvéd|MTK Budapest|Vasas|DVSC|Fehérvár FC",
        "2": "Győri ETO|Puskás Akadémia|Paksi FC|Diósgyőr|Zalaegerszeg|Kecskeméti TE|Nyíregyháza Spartacus",
        "3": "Kisvárda|Mezőkövesd|Haladás|Békéscsaba|Pécsi MFC|Kaposvári Rákóczi|Lombard Pápa",
        "4": "Budaörs|Soroksár|Ajka|Gyirmót|Budafoki MTE|Tatabánya|Siófok",
        "5": "Csepel|Dorog|Salgótarján|Dunaújváros|Vác|Sopron|Balatonfüred",
        "6": "Szeged-Csanád|Kazincbarcika|Kozármisleny|Csákvár|Mosonmagyaróvár|Tiszakécske|Szentlőrinc",
        "7": "III. Kerületi TVE|BVSC-Zugló|REAC|Erzsébeti SMTK|Komlói Bányász|Ózdi Kohász|Miskolci VSC"
      },
      "aliases": {
        "fradi": "Ferencváros",
        "ftc": "Ferencváros",
        "honved": "Budapest Honvéd",
        "mtk": "MTK Budapest",
        "dvsc": "DVSC",
        "vidi": "Fehérvár FC",
        "dvtk": "Diósgyőr",
        "zte": "Zalaegerszeg"
      }
    },
    {
      "id": "hu_easy_magyar_szineszno_vagy_komika",
      "group": "magyarorszag",
      "topicTag": "person",
      "style": "concrete",
      "prompt": "Magyar színésznő vagy komika",
      "hint": "Pl. Törőcsik Mari, Pogány Judit, Eszenyi Enikő, Hernádi Judit, Oroszlán Szonja",
      "person": true,
      "wikiHints": [
        "magyar",
        "szineszno",
        "komika",
        "szinhaz",
        "film",
        "kossuth-dij"
      ],
      "enWikiHints": [],
      "tiers": {
        "1": "Törőcsik Mari|Pogány Judit|Eszenyi Enikő|Hernádi Judit|Oroszlán Szonja|Gryllus Dorka|Liptai Claudia",
        "2": "Kovács Patrícia|Schell Judit|Balsai Móni|Ónodi Eszter|Borbély Alexandra|Tenki Réka|Trokán Nóra",
        "3": "Csákányi Eszter|Molnár Piroska|Udvaros Dorottya|Bánsági Ildikó|Piros Ildikó|Ruttkai Éva|Gobbi Hilda",
        "4": "Dayka Margit|Karády Katalin|Tolnay Klári|Psota Irén|Bodrogi Gyula|Hámori Gabriella|Kerekes Vica",
        "5": "Dobó Kata|Gubás Gabi|Pikali Gerda|Xantus Barbara|Szulák Andrea|Janza Kata|Polyák Lilla",
        "6": "Tóth Ildikó|Fullajtár Andrea|Básti Juli|Kútvölgyi Erzsébet|Földessy Margit|Kőszegi Ákos|Szinetár Dóra",
        "7": "Péterfy Bori|Czakó Julianna|Waskovics Andrea|Sztarenki Dóra|Lovas Rozi|Mészáros Blanka|Walters Lili"
      },
      "aliases": {
        "torocsik mari": "Törőcsik Mari",
        "pogany judit": "Pogány Judit",
        "hernadi judit": "Hernádi Judit",
        "oroszlanszonja": "Oroszlán Szonja",
        "dobo kata": "Dobó Kata"
      }
    },
    {
      "id": "hu_easy_hires_magyar_meseiro_vagy_rajzfi",
      "group": "magyarorszag",
      "topicTag": "person",
      "style": "concrete",
      "prompt": "Híres magyar meseíró vagy rajzfilmalkotó",
      "hint": "Pl. Csukás István, Dargay Attila, Lázár Ervin, Benedek Elek, Janikovszky Éva",
      "person": true,
      "wikiHints": [
        "magyar",
        "meseiro",
        "rajzfilm",
        "animacio",
        "gyerekkonyv",
        "csukas"
      ],
      "enWikiHints": [],
      "tiers": {
        "1": "Csukás István|Dargay Attila|Lázár Ervin|Benedek Elek|Janikovszky Éva|Marék Veronika|Nepp József",
        "2": "Romhányi József|Fekete István|Móra Ferenc|Varró Dániel|Berg Judit|Bartos Erika|Gulyás Géza",
        "3": "Jankovics Marcell|Ternovszky Béla|Fokyt|Sajdik Ferenc|Reich Károly|Réber László|Varga Csaba",
        "4": "Bálint Ágnes|Zelk Zoltán|Weöres Sándor|Nemes Nagy Ágnes|Tamkó Sirató Károly|Kányádi Sándor|Boldizsár Ildikó",
        "5": "Lackfi János|Kollár Árpád|Bosnyák Viktória|Finny Petra|Tóth Krisztina|Dániel András|Böszörményi Gyula",
        "6": "Macskássy Gyula|Kovásznai György|Cakó Ferenc|Rofusz Ferenc|M. Tóth Géza|Orosz István|Richly Zsolt",
        "7": "Pálfi György|Hauzinger György|Fokiy|Mata János|Szoboszlay Péter|Kovács Gábor|Bicskei Zoltán"
      },
      "aliases": {
        "csukas istvan": "Csukás István",
        "dargay attila": "Dargay Attila",
        "lazar ervin": "Lázár Ervin",
        "benedek elek": "Benedek Elek",
        "janikovszky eva": "Janikovszky Éva"
      }
    },
    {
      "id": "hu_easy_karacsonyi_vasarban_kaphato_etel",
      "group": "magyarorszag",
      "topicTag": "food",
      "style": "concrete",
      "prompt": "Karácsonyi vásárban kapható étel vagy ital",
      "hint": "Pl. forró ital vagy utcai finomság, amit télen egy bögréből vagy papírtálcáról eszel",
      "person": false,
      "wikiHints": [
        "karacsony",
        "vasar",
        "forralt bor",
        "kurtoskalacs",
        "langos",
        "magyar etelek",
        "advent"
      ],
      "enWikiHints": [],
      "tiers": {
        "1": "Forralt bor|Kürtőskalács|Lángos|Sült gesztenye|Tea|Forró csoki|Kolbász",
        "2": "Puncs|Mézeskalács|Töltött káposzta|Sült kolbász|Hurka|Kenyérlángos|Tócsni|Gesztenyepüré",
        "3": "Pálinka|Krampampuli|Gulyásleves|Pörkölt|Sült hús|Csülök|Bejgli|Flódni|Grill sajt",
        "4": "Almás rétes|Túrós rétes|Mákos bejgli|Diós bejgli|Cukrozott mandula|Pörkölt mogyoró|Krumplilángos|Tepertő|Savanyú káposzta",
        "5": "Téli fagyi|Vattacukor|Csokiba mártott gyümölcs|Mákos guba|Aranygaluska|Zserbó|Szaloncukor|Gyümölcspuncs|Rumos tea",
        "6": "Töpörtyűs pogácsa|Sajtos pogácsa|Lecsó|Halászlé|Paprikás krumpli|Túrógombóc|Szilvás gombóc|Almapuncs|Gyömbéres tea",
        "7": "Sült alma|Fűszeres almalé|Diós kalács|Kókuszgolyó|Csokis banán|Karácsonyi puncs|Főtt kukorica|Pereckalács|Torta"
      },
      "aliases": {
        "kurtos": "Kürtőskalács",
        "forraltbor": "Forralt bor",
        "forrocsoki": "Forró csoki",
        "gesztenye": "Sült gesztenye",
        "langos": "Lángos",
        "mezes": "Mézeskalács"
      }
    },
    {
      "id": "hu_easy_magyar_vigjatek_amit_mindenki_id",
      "group": "magyarorszag",
      "topicTag": "film",
      "style": "creative",
      "prompt": "Magyar vígjáték, amit mindenki idéz",
      "hint": "Pl. klasszikus magyar mozifilm, amiből egy-egy poén szállóigévé vált",
      "person": false,
      "wikiHints": [
        "magyar vigjatek",
        "film",
        "klasszikus",
        "indula bakterhaz",
        "tanu",
        "macskafogo",
        "uvegtigris"
      ],
      "enWikiHints": [],
      "tiers": {
        "1": "Üvegtigris|Indul a bakterház|Macskafogó|A tanú|Valami Amerika|Hyppolit, a lakáj|Meseautó",
        "2": "Csinibaba|Képzelt riport|Sose halunk meg|Csak szex és más semmi|Argo|Kontroll|Zimmer Feri|Csocsó",
        "3": "Magyar vándor|Liza, a rókatündér|BÚÉK|A miniszter félrelép|Tibor vagyok, de hódítani akarok|Egy szoknya, egy nadrág|A tizedes meg a többiek",
        "4": "Keménykalap és krumpliorr|Égigérő fű|Egészséges erotika|Roncsfilm|Szamba|A pogány Madonna|Csak semmi pánik|Az elvarázsolt dollár",
        "5": "Hamis a baba|Szeleburdi család|Kojak Budapesten|A kenguru|Ripacsok|Állami Áruház|2x2 néha 5|Csínom Palkó",
        "6": "Tűzoltó utca 25.|Sztracsatella|Csapd le csacsi!|Ámbár tanár úr|Patika|Valami Amerika 2|Üvegtigris 2|Argo 2",
        "7": "Sztálinváros|Pappa Pia|Vademberek|Konyec|Csak a szél|Poligamy|Megdönteni Hajnal Tímeát|Fehér tenyér"
      },
      "aliases": {
        "uvegtigris": "Üvegtigris",
        "bakterhaz": "Indul a bakterház",
        "a tanu": "A tanú",
        "macskafogo": "Macskafogó",
        "hyppolit": "Hyppolit, a lakáj",
        "valami amerika": "Valami Amerika"
      }
    },
    {
      "id": "hu_easy_magyar_to_a_balatonon_kivul",
      "group": "magyarorszag",
      "topicTag": "nature",
      "style": "concrete",
      "prompt": "Magyar tó a Balatonon kívül",
      "hint": "Pl. ismert magyarországi állóvíz, fürdőhely vagy természeti tó",
      "person": false,
      "wikiHints": [
        "magyarorszag",
        "to",
        "velencei to",
        "tisza to",
        "ferto to",
        "heviz",
        "orfui to"
      ],
      "enWikiHints": [],
      "tiers": {
        "1": "Velencei-tó|Tisza-tó|Fertő-tó|Hévízi-tó|Szelidi-tó|Orfűi-tó",
        "2": "Tata Öreg-tó|Palatinus-tó|Bánki-tó|Deseda-tó|Fehér-tó|Vadkerti-tó|Tatai Cseke-tó",
        "3": "Gyalogos-tó|Sóstó|Szentkirályi-tó|Kunfehér-tó|Bokodi-tó|Lupa-tó|Rukkel-tó|Omszki-tó",
        "4": "Naplás-tó|Városligeti-tó|Feneketlen-tó|Malom-tó|Körös-tó|Kiskörei-tó|Megyeri-tó|Csónakázó-tó",
        "5": "Hámori-tó|Síkfőkúti-tó|Tarnóca-tó|Kálvária-tó|Balatonfenyvesi-tó|Pécsi-tó|Herman Ottó-tó|Kovácsszénájai-tó",
        "6": "Tőserdei-tó|Öreg-tó|Szálkai-tó|Faddi-Holt-Duna|Tolnai-Holt-Duna|Bölcskei-tó|Gércei-tó|Szelestei-tó",
        "7": "Kácsfű-tó|Békési-tó|Szentendrei-tó|Vértesi-tó|Dunaújvárosi-tó|Abaligeti-tó|Keszthelyi-tó|Szombathelyi-tó"
      },
      "aliases": {
        "velencei to": "Velencei-tó",
        "tisza to": "Tisza-tó",
        "ferto to": "Fertő-tó",
        "heviz": "Hévízi-tó",
        "bokodi to": "Bokodi-tó",
        "lupa to": "Lupa-tó"
      }
    },
    {
      "id": "hu_easy_magyar_tortenelmi_alak_aki_penze",
      "group": "magyarorszag",
      "topicTag": "history",
      "style": "creative",
      "prompt": "Magyar történelmi alak, aki pénzen is szerepel",
      "hint": "Pl. király, szabadságharcos vagy államférfi, akinek az arcképe bankjegyen van",
      "person": true,
      "wikiHints": [
        "forint",
        "bankjegy",
        "magyar tortenelem",
        "szent istvan",
        "matyas kiraly",
        "rakoczi",
        "szechenyi"
      ],
      "enWikiHints": [],
      "tiers": {
        "1": "Szent István|Mátyás király|Széchenyi István|II. Rákóczi Ferenc|Deák Ferenc|Bethlen Gábor",
        "2": "Kossuth Lajos|Petőfi Sándor|Ady Endre|Bartók Béla|Károly Róbert|Kinizsi Pál",
        "3": "Zrínyi Miklós|Dózsa György|Bocskai István|Hunyadi János|Bem József|Görgei Artúr",
        "4": "Kölcsey Ferenc|Jókai Mór|Arany János|Móra Ferenc|Kodály Zoltán|Munkácsy Mihály",
        "5": "III. Béla|IV. Béla|Szent László|Kálmán király|II. András|I. Lajos",
        "6": "Toldi Miklós|Wesselényi Miklós|Batthyány Lajos|Táncsics Mihály|Szilágyi Erzsébet|Kossuth Zsuzsanna",
        "7": "Apáczai Csere János|Berzsenyi Dániel|Vörösmarty Mihály|Liszt Ferenc|Semmelweis Ignác|Eötvös Loránd"
      },
      "aliases": {
        "szent istvan": "Szent István",
        "matyas": "Mátyás király",
        "rakoczi": "II. Rákóczi Ferenc",
        "szechenyi": "Széchenyi István",
        "deak": "Deák Ferenc",
        "kossuth": "Kossuth Lajos"
      }
    },
    {
      "id": "hu_easy_magyar_var_amit_az_iskolai_kiran",
      "group": "magyarorszag",
      "topicTag": "history",
      "style": "creative",
      "prompt": "Magyar vár, amit az iskolai kiránduláson megnézünk",
      "hint": "Pl. híres magyar vár vagy erőd, ahova osztálykirándulások mennek",
      "person": false,
      "wikiHints": [
        "magyar var",
        "egri var",
        "visegradi var",
        "sumegi var",
        "diosgyori var",
        "gyulai var"
      ],
      "enWikiHints": [],
      "tiers": {
        "1": "Egri vár|Visegrádi fellegvár|Sümegi vár|Diósgyőri vár|Sárospataki vár|Gyulai vár",
        "2": "Buda vára|Szigetvári vár|Siklósi vár|Kőszegi vár|Boldogkői vár|Füzéri vár",
        "3": "Siroki vár|Hollókői vár|Várpalotai vár|Esztergomi vár|Tatai vár|Komáromi erőd",
        "4": "Nádasdy-vár|Sárvári vár|Cseszneki vár|Somlói vár|Nagyvázsonyi vár|Szolnoki vár",
        "5": "Kisnána vára|Regéci vár|Drégely vára|Nógrádi vár|Salgó vára|Somosköi vár",
        "6": "Bory-vár|Vajdahunyad vára|Simontornyai vár|Ozorai vár|Pécskői vár|Szigligeti vár",
        "7": "Kereki vár|Rezi vár|Tátika vára|Tapolcai vár|Tihanyi apátság|Bátorkő vára"
      },
      "aliases": {
        "egri var": "Egri vár",
        "visegrad": "Visegrádi fellegvár",
        "sumeg": "Sümegi vár",
        "diosgyor": "Diósgyőri vár",
        "gyula": "Gyulai vár",
        "szigliget": "Szigligeti vár"
      }
    },
    {
      "id": "hu_easy_magyarorszagi_megyeszekhely",
      "group": "magyarorszag",
      "topicTag": "geo_city",
      "style": "concrete",
      "prompt": "Magyarországi megyeszékhely",
      "hint": "Pl. a 19 magyar vármegye központjának valamelyike",
      "person": false,
      "wikiHints": [
        "megyeszekhely",
        "varmegye",
        "debrecen",
        "szeged",
        "miskolc",
        "pecs",
        "gyor"
      ],
      "enWikiHints": [],
      "tiers": {
        "1": "Debrecen|Szeged|Miskolc|Pécs|Győr|Nyíregyháza|Kecskemét",
        "2": "Székesfehérvár|Szombathely|Szolnok|Tatabánya|Kaposvár|Eger|Veszprém",
        "3": "Békéscsaba|Zalaegerszeg|Szekszárd|Salgótarján|Budapest",
        "4": "Hódmezővásárhely|Sopron|Dunaújváros|Érd",
        "5": "Esztergom|Baja|Nagykanizsa|Cegléd",
        "6": "Gyöngyös|Kazincbarcika|Ajka|Ózd",
        "7": "Vác|Pápa|Orosháza|Gödöllő"
      },
      "aliases": {
        "fehervar": "Székesfehérvár",
        "eger": "Eger",
        "pecs": "Pécs",
        "gyor": "Győr",
        "szeged": "Szeged",
        "miskolc": "Miskolc"
      }
    },
    {
      "id": "hu_easy_magyarorszagi_domb_hegy_vagy_kil",
      "group": "magyarorszag",
      "topicTag": "nature",
      "style": "concrete",
      "prompt": "Magyarországi domb, hegy vagy kilátó",
      "hint": "Pl. ismert magyar csúcs, hegység vagy kilátóhely",
      "person": false,
      "wikiHints": [
        "magyarorszag",
        "hegy",
        "domb",
        "kilato",
        "kekes",
        "gellert hegy",
        "matra"
      ],
      "enWikiHints": [],
      "tiers": {
        "1": "Kékes|Gellért-hegy|János-hegy|Mátra|Bükk|Pilis|Bakony",
        "2": "Erzsébet-kilátó|Dobogókő|Badacsony|Mecsek|Börzsöny|Zemplén|Vértes",
        "3": "Kőszegi-hegység|Írott-kő|Csóványos|Károly-kilátó|Kós Károly-kilátó|Ság-hegy|Somló",
        "4": "Tihanyi-félsziget|Fonyódi-hegy|Hármashatár-hegy|Sas-hegy|Normafa|Citadella|Bél-kő",
        "5": "Galyatető|Péter-hegy|Kő-hegy|Visegrádi-hegység|Csákberény|Velencei-hegység|Gerecse",
        "6": "Kovács-hegy|Prédikálószék|Rám-szakadék|Zsíros-hegy|Nagy-Hideg-hegy|Zengő|Jakab-hegy",
        "7": "Misina|TV-torony kilátó|Dőry-kilátó|Kő-hegyi kilátó|Kisfaludy-kilátó|Bence-hegyi kilátó|Julianus-kilátó"
      },
      "aliases": {
        "kekesteto": "Kékes",
        "gellert": "Gellért-hegy",
        "janos hegy": "János-hegy",
        "dobogoko": "Dobogókő",
        "badacsony": "Badacsony",
        "matra": "Mátra"
      }
    }
  );
})(typeof window !== 'undefined' ? window : globalThis);
