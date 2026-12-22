window.MEDDIG_CATEGORIES = window.MEDDIG_CATEGORIES || [];
window.MEDDIG_CATEGORIES.push(
  {
    id: 'kr3_hu_magyar_mese_konyv',
    group: 'magyarorszag',
    topicTag: 'Irodalom',
    prompt: 'Magyar mesekönyv, gyerekkönyv vagy ifjúsági regény',
    hint: 'Pl. A Pál utcai fiúk, Vuk, Négyszögletű Kerek Erdő',
    person: false,
    wikiHints: ['magyar gyerekkönyvek', 'magyar ifjúsági regények', 'magyar mesekönyvek', 'meseregény'],
    enWikiHints: ['Hungarian children\'s literature', 'The Paul Street Boys', 'Vuk'],
    tiers: {
      1: 'A Pál utcai fiúk|Vuk|Négyszögletű Kerek Erdő|Bogyó és Babóca|Mazsola és Tádé|Tüskevár|Kincskereső kisködmön|Süsü, a sárkány|Misi Mókus kalandjai|Pom Pom meséi',
      2: 'A két Lotti|Ábel a rengetegben|Téli berek|A kis vakond|Rumini|Bors néni|Boribon|Kuflik|A nagy ho-ho-ho-horgász|Fekete István: Vuk',
      3: 'Kippkopp|Ida regénye|Abigél|A kőszívű ember fiai|Gőgös Gúnár Gedeon|Ablak-Zsiráf|A brémai muzsikusok|Magyar népmesék|Tündér Lala|A csúnya kislány',
      4: 'Bogáncs|Kele|Lutra|Hú|Csi|Vuk és Karak|Mirr-Murr kandúr|Frakk, a macskák réme|Kockásfülű nyúl|Pöttyös Panni',
      5: 'A padlás|A három nyúl|Az emberke tragédiája|Ördögfióka|Szegény Dzsoni és Árnika|Mindenki táncol|A hetedik|A rút kiskacsa|Bóbita|Tarka-barka',
      6: 'Mese a zöld lóról|A kíváncsi királylány|Csipike, az óriás törpe|Zokni és a varázsló|Gézengúzok|Két bors ökröcske|A kiskakas gyémánt félkrajcárja|Fehérlófia|Sárkányölő Sebestyén|Kacor király',
      7: 'Történetek a kiscsacsiról|A láthatatlan ember|Cirkusz|Tündérország|Királykisasszony|A varázslatos utazás|Bátor János|Az aranyalmafa|A kis békakirály|Pannónia meséi'
    }
  },
  {
    id: 'kr3_hu_magyar_kotelezo_olvasmany',
    group: 'magyarorszag',
    topicTag: 'Irodalom',
    prompt: 'Magyar iskolai kötelező olvasmány vagy klasszikus regény',
    hint: 'Pl. Egri csillagok, Kincskereső kisködmön',
    person: false,
    wikiHints: ['kötelező olvasmány', 'magyar regények', 'magyar irodalom', 'klasszikus magyar regény'],
    enWikiHints: ['Eclipse of the Crescent Moon', 'Hungarian novels', 'mandatory reading Hungary'],
    tiers: {
      1: 'Egri csillagok|Kincskereső kisködmön|A Pál utcai fiúk|A kőszívű ember fiai|Az arany ember|Tüskevár|Abigél|Légy jó mindhalálig|Az ember tragédiája|Bánk bán',
      2: 'Különös házasság|Szent Péter esernyője|Beszterce ostroma|A fekete város|Úri muri|Rokonok|Édes Anna|Pacsirta|Esti Kornél|Aranysárkány',
      3: 'A láthatatlan ember|Isten rabjai|Ábel a rengetegben|Téli berek|Fekete gyémántok|Egy magyar nábob|Kárpáthy Zoltán|Szegény gazdagok|Rab Ráby|A lőcsei fehér asszony',
      4: 'Iskola a határon|A Pendragon legenda|Utas és holdvilág|Az ajtó|Sorstalanság|Tóték|Árvácska|Koldus és királyfi|Csongor és Tünde|János vitéz',
      5: 'Toldi|Toldi estéje|Toldi szerelme|Szigeti veszedelem|A falu jegyzője|A karthauzi|Magyarország 1514-ben|A nagyidai cigányok|Bolond Istók|Hunyadi Mátyás',
      6: 'A tót atyafiak|A jó palócok|A Noszty fiú esete Tóth Marival|Gavroche|A vörös postakocsi|Szindbád|Kele|Sárga rózsa|A névtelen vár|Bálványosvár',
      7: 'A mi kis városunk|Kísértet Lublón|A két Trenk|Az új földesúr|A huszonötödik óra|Purgatórium|A fehér ember|Kőmíves Kelemen|Zöldfa|Farkasverem'
    }
  },
  {
    id: 'kr3_hu_magyar_irodalmi_lap',
    group: 'magyarorszag',
    topicTag: 'Irodalom',
    prompt: 'Magyar irodalmi, kulturális vagy tudományos folyóirat',
    hint: 'Pl. Nyugat, Élet és Irodalom, Rubicon',
    person: false,
    wikiHints: ['magyar folyóirat', 'irodalmi folyóirat', 'Nyugat', 'kulturális lap'],
    enWikiHints: ['Nyugat', 'Hungarian literary magazine', 'Hungarian periodicals'],
    tiers: {
      1: 'Nyugat|Élet és Irodalom|Rubicon|Jelenkor|Kortárs|Magyar Narancs|HVG|Múlt-kor|National Geographic Magyarország|Természet Világa',
      2: 'Hitel|Alföld|Tiszatáj|Forrás|Mozgó Világ|Beszélő|Holmi|Új Írás|Nagyvilág|Magyar Szemle',
      3: 'A Hét|Huszadik Század|Válasz|Magyar Csillag|Diárium|Kalligram|2000|Parnasszus|Bárka|Praesens',
      4: 'Eső|Látó|Erdélyi Helikon|Korunk|Irodalmi Jelen|Új Forrás|Palócföld|Várhely|Műhely|Pannon Tükör',
      5: 'Athenaeum|Koszorú|Tudományos Gyűjtemény|Hölgyfutár|Vasárnapi Ujság|Pesti Napló|Auróra|Életképek|Századok|Irodalomtörténet',
      6: 'Literatura|Helikon|Vigilia|Pannonhalmi Szemle|Keresztény Élet|Filmvilág|Metropolis|Színház|Muzsika|Új Művészet',
      7: 'Balkon|Enigma|Replika|Magyar Lettre Internationale|Szkholion|Tiszatájonline|Drót|Irodalmi Szemle|Híd|Symposion'
    }
  },
  {
    id: 'kr3_hu_magyar_grafikus_fotografus',
    group: 'magyarorszag',
    topicTag: 'Művészet',
    prompt: 'Magyar fotóművész, grafikus vagy karikaturista',
    hint: 'Pl. Robert Capa, Moholy-Nagy László, Sajdik Ferenc',
    person: true,
    wikiHints: ['magyar fotóművész', 'magyar grafikus', 'karikaturista', 'Robert Capa'],
    enWikiHints: ['Robert Capa', 'László Moholy-Nagy', 'Hungarian photographers'],
    tiers: {
      1: 'Robert Capa|Moholy-Nagy László|Sajdik Ferenc|Brassaï|André Kertész|Martin Munkácsi|Korniss Péter|Hegedűs István|Kaján Tibor|Brenner György',
      2: 'Kepes György|Cornell Capa|Kass János|Würtz Ádám|Réber László|Heinzelmann Emma|Szűr Szabó József|Toner|Balázs-Piri Balázs|Pályi Zsófia',
      3: 'Benkő Imre|Tóth István|Escher Károly|Rónai Dénes|Pécsi József|Balla Demeter|Keleti Éva|Móser Zoltán|Hemző Károly|Féner Tamás',
      4: 'Gyulai Líviusz|Orosz István|Rofusz Ferenc|Dargay Attila|Macskássy Gyula|Nepp József|Ternovszky Béla|Jankovics Marcell|Kovásznai György|Reisenbüchler Sándor',
      5: 'Borsos Miklós|Károlyi Gáspár|Gábori György|Hincz Gyula|Szőnyi István|Kondor Béla|Gross Arnold|Rékassy Csaba|Somogyi Győző|Kovács Tamás',
      6: 'Magyar Róbert|Stalter György|Eifert János|Vancsó Zoltán|Sopronyi Gyula|Szebeni András|Bánkuti András|Bácsi Róbert László|Móricz-Sabján Simon|Dömötör Csaba',
      7: 'Balla András|Csigó László|Deim Pál|Fekete András|Gyarmathy Tihamér|Korniss Dezső|Kassák Lajos|Tihanyi Lajos|Uitz Béla|Bortnyik Sándor'
    }
  },
  {
    id: 'kr3_hu_magyar_divattervezo',
    group: 'magyarorszag',
    topicTag: 'Művészet',
    prompt: 'Magyar divattervező, iparművész vagy ruhamárka',
    hint: 'Pl. Nanushka, Tomcsányi, Sándor Szandra',
    person: false,
    wikiHints: ['magyar divattervező', 'magyar divatmárka', 'Nanushka', 'iparművész'],
    enWikiHints: ['Hungarian fashion designers', 'Nanushka', 'Budapest fashion'],
    tiers: {
      1: 'Nanushka|Tomcsányi|Sándor Szandra|Zoób Kati|Náray Tamás|Makány Márta|Benes Anita|Daalarna|Aeron|Tisza Cipő',
      2: 'Katti Zoób|Nubu|Je Suis Belle|Use Unused|Abodi|Abodi Dóra|Elysian|Sentiments|Romani Design|Varga Erika',
      3: 'Dóra Abodi|Zsigmond Dóra|Méro|Celeni|Anda Emília|Annaeva|Garam Judit|Kovács Adél|Papp Janó|Lakatos Márk',
      4: 'Schiffer Miklós|Hajas László|Zólyomi Zsolt|Király Tamás|Rotschild Klára|Kremmer|Fehér Anna|Bódis Boglárka|Vágó Réka|Rekavago',
      5: 'Prieszol|Makai|Kovács Nóra|Szegedi Kata|Borbély|Cako|Dora Mojzes|Mojzes Dóra|Gabor Kerek|Lázár',
      6: 'Anna Daubner|Viktorian|Nora Sarman|Sármán Nóra|Lábas Viki|Dalia|Mármarosi|Sütő Enikő|Epres Panni|Zója',
      7: 'Buda|Frey|Gárdos|Károlyi|Lőrincz|Márton|Németh|Pál|Rózsa|Szabó'
    }
  },
  {
    id: 'kr3_hu_magyar_porcelan_keramia',
    group: 'magyarorszag',
    topicTag: 'Művészet',
    prompt: 'Híres magyar porcelán-, kerámia- vagy kézműves műhely, stílus',
    hint: 'Pl. Herendi, Zsolnay, Hollóházi',
    person: false,
    wikiHints: ['Herendi porcelán', 'Zsolnay', 'Hollóházi', 'magyar kerámia'],
    enWikiHints: ['Herend Porcelain', 'Zsolnay', 'Hollóháza Porcelain'],
    tiers: {
      1: 'Herendi|Zsolnay|Hollóházi|Alföldi|Aquincum|Hódmezővásárhelyi|Nádudvari|Mezőtúri|Karcagi|Tiszafüredi',
      2: 'Kalocsai porcelán|Pécsi kerámia|Gorka|Gorka Géza|Kovács Margit|Eozin|Pirogránit|Viktória minta|Rotschild minta|Apponyi minta',
      3: 'Kék hagymaminta|Haban|Habán kerámia|Miska kancsó|Jászberényi|Győri|Miskolci|Sárospataki|Szentendrei|Őriszentpéteri',
      4: 'Telkibányai|Bélapátfalvi|Városlődi|Csákvári|Móri|Kiskunhalasi|Bonyhádi|Tatai fajansz|Holicsi fajansz|Pozsonyi',
      5: 'Békéscsabai|Debreceni|Szegedi|Siklósi|Villányi|Magyaróvári|Kőszegi|Soproni|Veszprémi|Balatonfüredi',
      6: 'Gádor István|Schrammel Imre|Kovács Júlia|Nemesnépi|Papp|Szelényi|Csekovszky Árpád|Lázár|Füzesi|Bíró',
      7: 'Óbudai|Budai|Pesti|Király|Fischer|Hüttl|Jankó|Klein|Mérő|Steiner'
    }
  },
  {
    id: 'kr3_hu_magyar_himzes_nepmuveszet',
    group: 'magyarorszag',
    topicTag: 'Hagyomány',
    prompt: 'Magyar hímzésminta, népi viselet vagy népművészeti tájegység',
    hint: 'Pl. Kalocsai, matyó, busójárás',
    person: false,
    wikiHints: ['magyar hímzés', 'népművészet', 'matyó', 'kalocsai'],
    enWikiHints: ['Hungarian embroidery', 'Matyó embroidery', 'Kalocsa folk art'],
    tiers: {
      1: 'Kalocsai|Matyó|Busójárás|Kalotaszegi|Palóc|Kiskunhalasi csipke|Hollókői|Sárközi|Mezőkövesdi|Székely',
      2: 'Buzsáki|Rábaközi|Tardosi|Sióagárdi|Höveji csipke|Csetneki csipke|Hódmezővásárhelyi|Úrihímzés|Szűcshímzés|Suba',
      3: 'Szűr|Ködmön|Párta|Bujáki|Rimóci|Boldogi|Turi|Csángó|Torockói|Felsőberecki',
      4: 'Kőrösfői|Galgamenti|Nyírségi|Hortobágyi|Kunsági|Nagykunsági|Kiskunsági|Jászsági|Baranyai|Ormánsági',
      5: 'Somogyi|Zalai|Vasi|Őrségi|Göcseji|Hetési|Bakonyi|Balaton-felvidéki|Mezőföldi|Szigetközi',
      6: 'Bodrogközi|Zempléni|Borsodi|Hevesi|Mátraaljai|Cserháti|Börzsönyi|Taktaközi|Rétközi|Szatmári',
      7: 'Bereg-vidéki|Hajdúsági|Bihari|Békési|Csongrádi|Bácskai|Dél-alföldi|Tolnai|Fejér|Veszprémi'
    }
  },
  {
    id: 'kr3_hu_magyar_kiralyne',
    group: 'magyarorszag',
    topicTag: 'Történelem',
    prompt: 'Magyar királyné, fejedelemasszony vagy történelmi nőalak',
    hint: 'Pl. Gizella, Mária Terézia, Szilágyi Erzsébet',
    person: true,
    wikiHints: ['magyar királyné', 'fejedelemasszony', 'Gizella', 'Mária Terézia'],
    enWikiHints: ['Queen of Hungary', 'Gisela of Hungary', 'Maria Theresa'],
    tiers: {
      1: 'Gizella|Mária Terézia|Szilágyi Erzsébet|Sissi|Erzsébet királyné|Szent Erzsébet|Szent Margit|Beatrix|Aragóniai Beatrix|Zrínyi Ilona',
      2: 'Lorántffy Zsuzsanna|Báthory Erzsébet|Emese|Sarolt|Piroska|Ilona|Szerbiai Ilona|Laszkarisz Mária|Kun Erzsébet|Árpád-házi Jolán',
      3: 'Łokietek Erzsébet|Anjou Mária|Luxemburgi Erzsébet|Cillei Borbála|Podjebrád Katalin|Habsburg Anna|Mária királynő|Szapolyai Izabella|Izabella királyné|Jagelló Anna',
      4: 'Habsburg Mária|Báthory Anna|Károlyi Zsuzsanna|Bethlen Kata|Rákóczi Julianna|Branyiszkói|Teleki Blanka|Brunszvik Teréz|Szendrey Júlia|Kossuth Zsuzsanna',
      5: 'Karolina Auguszta|Mária Anna|Zita királyné|Horthy Magdolna|Mária Ludovika|Mária Terézia királynő|Anjou Hedvig|Szent Kinga|Árpád-házi Boldog Jolán|Árpád-házi Margit',
      6: 'Merániai Gertrúd|Eufrozina|Châtillon Anna|Richeza|Adelheid|Zófia|Synadene|Felicia|Bors|Döbröntei',
      7: 'Mária Dorottya|Stefánia|Klotild|Jozefin|Amália|Krisztina|Eszterházy|Batthyány|Wesselényi|Nádasdy'
    }
  },
  {
    id: 'kr3_hu_magyar_kozepkori_esemeny',
    group: 'magyarorszag',
    topicTag: 'Történelem',
    prompt: 'Középkori magyar történelmi esemény, csata vagy törvény',
    hint: 'Pl. Aranybulla, muhi csata, nándorfehérvári diadal',
    person: false,
    wikiHints: ['középkori Magyarország', 'Aranybulla', 'muhi csata', 'nándorfehérvári diadal'],
    enWikiHints: ['Golden Bull of 1222', 'Battle of Mohi', 'Siege of Belgrade 1456'],
    tiers: {
      1: 'Aranybulla|Muhi csata|Nándorfehérvári diadal|Mohácsi csata|Pozsonyi csata|Honfoglalás|Vérszerződés|Árpád-ház kihalása|Mátyás megválasztása|Dózsa-féle parasztháború',
      2: 'Augsburgi csata|Merseburgi csata|Ménfői csata|Mogyoródi csata|Kenyérmezei csata|Kaposvári|Szávaszentdemeteri|Rigómezei csata|Várnai csata|Bélai',
      3: 'Visegrádi királytalálkozó|Ősiség törvénye|Kilenced bevezetése|Hármaskönyv|Tripartitum|Fekete sereg megalakítása|Corvina könyvtár|Buda elfoglalása|István megkoronázása|Szent László törvényei',
      4: 'Könyves Kálmán törvényei|III. Béla kancelláriája|II. András keresztes hadjárata|Tatárjárás|Második honalapítás|Rozgonyi csata|Károly Róbert gazdasági reformjai|Nagy Lajos nápolyi hadjáratai|Zsigmond trónra lépése|Budai Nagy Antal felkelése',
      5: 'Kapolnai unió|Hunyadi János kormányzósága|Pozsonyi béke|Bécs elfoglalása|Várad ostroma|Eger ostroma|Temesvári csata|Lajta menti csata|Duna-parti|Drávai',
      6: 'Magyar Anonymus|Képes Krónika|Kézai Simon krónikája|Buda váralapítás|Esztergomi zsinat|Tarcali zsinat|Szabolcsi zsinat|Gyulafehérvári|Pécsi egyetem alapítása|Óbudai egyetem',
      7: 'Cserhalmi ütközet|Kerlesi csata|Zimonyi csata|Nikápolyi csata|Galambóci csata|Hosszú hadjárat|Szegedi béke|Pásztói|Tállyai|Bodrogkeresztúri'
    }
  },
  {
    id: 'kr3_hu_magyar_habsburg_korszak',
    group: 'magyarorszag',
    topicTag: 'Történelem',
    prompt: 'A Habsburg- és reformkor magyar eseménye vagy intézménye',
    hint: 'Pl. Kiegyezés, Lánchíd építése, MTA alapítása',
    person: false,
    wikiHints: ['reformkor', 'kiegyezés', 'Habsburg-korszak', '1848-49-es forradalom'],
    enWikiHints: ['Austro-Hungarian Compromise of 1867', 'Hungarian Reform Era', 'Hungarian Revolution of 1848'],
    tiers: {
      1: 'Kiegyezés|Lánchíd építése|MTA alapítása|1848-as forradalom|Áprilisi törvények|Világosi fegyverletétel|Aradi vértanúk|Pákozdi csata|Tavaszi hadjárat|Nemzeti Múzeum alapítása',
      2: 'Rákóczi-szabadságharc|Szatmári béke|Pragmatica Sanctio|Ratio Educationis|Türelmi rendelet|Jobbágyrendelet|Országgyűlés Pozsonyban|Nemzeti Színház megnyitása|Védegylet|Ellenzéki Nyilatkozat',
      3: 'Millenniumi ünnepségek|Földalatti megnyitása|Országház építése|Hősök tere kialakítása|Buda-Pest egyesítése|MÁV alapítása|Köztelek|Gazdasági Egyesület|Gőzhajózás a Dunán|Első magyar vasút',
      4: 'Tisza szabályozása|Balatoni gőzhajózás|Pesti Hírlap|Kossuth-bankó|Debreceni trónfosztás|Isaszegi csata|Nagysallói csata|Buda visszavétele|Kápolnai csata|Ozorai csata',
      5: 'Branyiszkói csata|Komárom ostroma|Temesvári csata|Segesvári csata|Mór csata|Schwechati csata|Bach-korszak|Provizórium|Októberi Diploma|Februári Pátens',
      6: 'Közös ügyek|Horvát-magyar kiegyezés|Nemzetiségi törvény|Népiskolai törvény|Dualizmus kora|Kulturkampf|Polgári házasság|Kossuth temetése|Őszirózsás|Magyar Földhitelintézet',
      7: 'Ónodi országgyűlés|Szécsényi országgyűlés|Trencséni csata|Romhányi csata|Zsibói csata|Szentgotthárdi csata|Vasvári béke|Karlócai béke|Pozsareváci béke|Belgrádi béke'
    }
  },
  {
    id: 'kr3_hu_magyar_20sz_esemeny',
    group: 'magyarorszag',
    topicTag: 'Történelem',
    prompt: '20. századi magyar történelmi esemény vagy korszak',
    hint: 'Pl. 1956-os forradalom, rendszerváltás, Trianon',
    person: false,
    wikiHints: ['20. századi magyar történelem', 'Trianon', '1956-os forradalom', 'rendszerváltás'],
    enWikiHints: ['Treaty of Trianon', 'Hungarian Revolution of 1956', 'End of communism in Hungary'],
    tiers: {
      1: '1956-os forradalom|Rendszerváltás|Trianon|Trianoni békeszerződés|Második világháború|Első világháború|Tanácsköztársaság|Őszirózsás forradalom|Kádár-korszak|Rákosi-korszak',
      2: 'Horthy-korszak|Budapest ostroma|Don-kanyar|Magyar holokauszt|Málenkij robot|Nyilas uralom|Kékcédulás választások|Páneurópai piknik|Nagy Imre újratemetése|Szovjet csapatok kivonulása',
      3: 'Új gazdasági mechanizmus|Gulyáskommunizmus|Legvidámabb barakk|Bős-Nagymaros|Taxisblokád|Bokros-csomag|EU-csatlakozás|NATO-csatlakozás|Első szabad választások|Médiaháború',
      4: 'Első bécsi döntés|Második bécsi döntés|Kárpátalja visszacsatolása|Délvidék visszacsatolása|Párizsi békeszerződés|Kitelepítések|Svábok kitelepítése|Csehszlovák-magyar lakosságcsere|Államosítás|Téeszesítés',
      5: 'Konceptuális perek|Rajk-per|Mindszenty-per|Forint bevezetése|Hiperinfláció|Pengő|B-lista|Munkaverseny|Sztálin-szobor ledöntése|Sortűz a Kossuth téren',
      6: 'Miskolci|Mosonmagyaróvári|Salgótarjáni|Kőbányai|Szolnoki|Magyar Rádió ostroma|Corvin köz harcai|Széna tér|Kilián laktanya|József körút',
      7: 'Budaörsi csata|Soproni népszavazás|Nyugat-magyarországi felkelés|Numerus clausus|Bethleni konszolidáció|Pengő bevezetése|Győri program|Teleki Pál öngyilkossága|Kiugrási kísérlet|Magyarország német megszállása'
    }
  },
  {
    id: 'kr3_hu_magyar_miniszterelnok',
    group: 'magyarorszag',
    topicTag: 'Történelem',
    prompt: 'Magyar miniszterelnök vagy államfő a történelemből',
    hint: 'Pl. Batthyány Lajos, Bethlen István, Antall József',
    person: true,
    wikiHints: ['Magyarország miniszterelnöke', 'magyar államfő', 'Batthyány Lajos', 'Bethlen István'],
    enWikiHints: ['Prime Minister of Hungary', 'List of prime ministers of Hungary', 'President of Hungary'],
    tiers: {
      1: 'Batthyány Lajos|Bethlen István|Antall József|Nagy Imre|Kádár János|Horthy Miklós|Rákosi Mátyás|Orbán Viktor|Gyurcsány Ferenc|Horn Gyula',
      2: 'Kossuth Lajos|Andrássy Gyula|Tisza Kálmán|Tisza István|Wekerle Sándor|Teleki Pál|Boross Péter|Medgyessy Péter|Bajnai Gordon|Göncz Árpád',
      3: 'Károlyi Mihály|Károlyi Gyula|Gömbös Gyula|Darányi Kálmán|Imrédy Béla|Bárdossy László|Kállay Miklós|Sztójay Döme|Lakatos Géza|Szálasi Ferenc',
      4: 'Dinnyés Lajos|Dobi István|Hegedüs András|Kállai Gyula|Fock Jenő|Lázár György|Grósz Károly|Németh Miklós|Mádl Ferenc|Sólyom László',
      5: 'Schmitt Pál|Áder János|Novák Katalin|Sulyok Tamás|Szemere Bertalan|Lónyay Menyhért|Szlávy József|Bittó István|Wenckheim Béla|Szapáry Gyula',
      6: 'Bánffy Dezső|Széll Kálmán|Khuen-Héderváry Károly|Fejérváry Géza|Lukács László|Esterházy Móric|Huszár Károly|Simonyi-Semadam Sándor|Friedrich István|Peidl Gyula',
      7: 'Berinkey Dénes|Garbai Sándor|Hadik János|Miklós Béla|Tildy Zoltán|Nagy Ferenc|Rónai Sándor|Münnich Ferenc|Losonczi Pál|Straub F. Brunó'
    }
  },
  {
    id: 'kr3_hu_magyar_forradalmar_1956',
    group: 'magyarorszag',
    topicTag: 'Történelem',
    prompt: 'Az 1956-os forradalomhoz kapcsolódó személy vagy helyszín',
    hint: 'Pl. Nagy Imre, Corvin köz, Pongrátz Gergely',
    person: false,
    wikiHints: ['1956-os forradalom', 'Corvin köz', 'Nagy Imre', 'pesti srácok'],
    enWikiHints: ['Hungarian Revolution of 1956', 'Imre Nagy', 'Corvin Passage'],
    tiers: {
      1: 'Nagy Imre|Corvin köz|Pongrátz Gergely|Maléter Pál|Kossuth tér|Magyar Rádió|Széna tér|Kilián laktanya|Sztálin-szobor|Mansfeld Péter',
      2: 'Tóth Ilona|Angyal István|Szabó János|Bibó István|Losonczy Géza|Gimes Miklós|Szilágyi József|Donáth Ferenc|Kopácsi Sándor|Király Béla',
      3: 'Wittner Mária|Mécs Imre|Göncz Árpád|Dózsa György út|Bem tér|Műegyetem|Rádió utca|Bródy Sándor utca|Baross utca|Üllői út',
      4: 'József körút|Móricz Zsigmond körtér|Blaha Lujza tér|Köztársaság tér|Pártközpont|Parlament|Fiumei úti sírkert|301-es parcella|Rákoskeresztúri új köztemető|Kisfogház',
      5: 'Tűzoltó utca|Péterfy Sándor utcai kórház|Sztálinváros|Miskolc|Debrecen|Győr|Mosonmagyaróvár|Salgótarján|Tiszakécske|Eger',
      6: 'Nickelsburg László|Iván Kovács László|Szívós|Pesti srácok|Kovács István|Fónay Jenő|Rácz Sándor|Bali Sándor|Kéthly Anna|Tildy Zoltán',
      7: 'Budaörs|Csepel|Újpest|Ferencváros|Józsefváros|Kőbánya|Zugló|Óbuda|Budafok|Soroksár'
    }
  },
  {
    id: 'kr3_hu_magyar_rend_szerzetes',
    group: 'magyarorszag',
    topicTag: 'Vallás',
    prompt: 'Magyarországi szerzetesrend, egyházmegye vagy vallási közösség',
    hint: 'Pl. Bencések, Pannonhalmi Főapátság, pálosok',
    person: false,
    wikiHints: ['szerzetesrendek Magyarországon', 'egyházmegye', 'bencések', 'pálosok'],
    enWikiHints: ['Pannonhalma Archabbey', 'Order of Saint Paul the First Hermit', 'Catholic Church in Hungary'],
    tiers: {
      1: 'Bencések|Pannonhalmi Főapátság|Pálosok|Ferencesek|Jezsuiták|Piaristák|Ciszterciek|Domonkosok|Karmeliták|Esztergom-Budapesti főegyházmegye',
      2: 'Tihanyi apátság|Zirci apátság|Bakonybéli monostor|Ják|Lébény|Győri egyházmegye|Veszprémi főegyházmegye|Pécsi egyházmegye|Egri főegyházmegye|Kalocsa-Kecskeméti főegyházmegye',
      3: 'Szeged-Csanádi egyházmegye|Debrecen-Nyíregyházi egyházmegye|Váci egyházmegye|Székesfehérvári egyházmegye|Szombathelyi egyházmegye|Kaposvári egyházmegye|Hajdúdorogi főegyházmegye|Premontreiek|Szaléziak|Irgalmasrend',
      4: 'Minorita rend|Kapucinusok|Orsolyiták|Angolkisasszonyok|Szent Ferenc Kisnővérei|Magyarországi Református Egyház|Magyarországi Evangélikus Egyház|Magyarországi Zsidó Hitközségek Szövetsége|Mazsihisz|Hit Gyülekezete',
      5: 'Magyar Görögkatolikus Egyház|Magyarországi Baptista Egyház|Magyarországi Metodista Egyház|Hetednapi Adventista Egyház|Magyarországi Unitárius Egyház|Szerb Ortodox Egyház|Román Ortodox Egyház|Magyarországi Krisna-tudatú Hívők Közössége|Evangéliumi Pünkösdi Közösség|Bárka Közösség',
      6: 'Boldog Özséb|Mária-nővérek|Szociális Testvérek|Szent Kereszt Nővérei|Isteni Megváltóról Nevezett Nővérek|Jó Pásztor Nővérek|Kamilliánusok|Verbita rend|Ágoston-rendiek|Szerviták',
      7: 'Kartauziak|Karthauziak|Trinitáriusok|Szent János Lovagrend|Máltai Lovagrend|Német Lovagrend|Templomosok|Klarisszák|Sarutlan karmeliták|Redemptoristák'
    }
  },
  {
    id: 'kr3_hu_magyar_szent_boldog',
    group: 'magyarorszag',
    topicTag: 'Vallás',
    prompt: 'Magyar szent, boldog vagy egyházi személyiség',
    hint: 'Pl. Szent István, Szent Erzsébet, Szent Gellért',
    person: true,
    wikiHints: ['magyar szentek', 'boldogok', 'Szent István', 'Szent Erzsébet'],
    enWikiHints: ['Hungarian saints', 'Stephen I of Hungary', 'Elizabeth of Hungary'],
    tiers: {
      1: 'Szent István|Szent Erzsébet|Szent Gellért|Szent László|Szent Imre|Szent Margit|Szent Márton|Mindszenty József|Batthyány-Strattmann László|Boldog Özséb',
      2: 'Árpád-házi Szent Kinga|Árpád-házi Boldog Jolán|Árpád-házi Szent Piroska|Szent Hedvig|Szent Asztrik|Szent Zoerard|Szent Benedek|Boldog Gizella|Boldog Salkaházi Sára|Boldog Apor Vilmos',
      3: 'Boldog Romzsa Tódor|Boldog Meszlényi Zoltán|Boldog Bogdánffy Szilárd|Boldog Scheffler János|Boldog Brenner János|Kapisztrán Szent János|Pázmány Péter|Lékai László|Paskai László|Erdő Péter',
      4: 'Prohászka Ottokár|Szentkirályi|Márton Áron|Ravasz László|Ordass Lajos|Szent Kvirin|Szent Adalbert|Szent Mór|Boldog Mór|Boldog Bánfi',
      5: 'Szent Pál|Szent Anna|Szent Gábor|Kálvin János|Luther Márton|Károlyi Gáspár|Heltai Gáspár|Méliusz Juhász Péter|Dévai Bíró Mátyás|Sztárai Mihály',
      6: 'Boldog Ilona|Boldog Gertrúd|Boldog Ágnes|Boldog Margit|Boldog Erzsébet|Szent Rókus|Szent Sebestyén|Szent Flórián|Szent Vendel|Szent Orbán',
      7: 'Szent Kozma|Szent Damján|Szent Borbála|Szent Katalin|Szent Ágota|Szent Lúcia|Szent György|Szent Mihály|Szent József|Szent Rafael'
    }
  },
  {
    id: 'kr3_hu_magyar_zsinagoga_templom',
    group: 'magyarorszag',
    topicTag: 'Építészet',
    prompt: 'Magyarországi nevezetes templom, kápolna vagy zsinagóga',
    hint: 'Pl. Dohány utcai zsinagóga, Mátyás-templom',
    person: false,
    wikiHints: ['magyarországi templomok', 'zsinagóga', 'Mátyás-templom', 'bazilika'],
    enWikiHints: ['Dohány Street Synagogue', 'Matthias Church', 'St. Stephen\'s Basilica'],
    tiers: {
      1: 'Dohány utcai zsinagóga|Mátyás-templom|Szent István-bazilika|Esztergomi bazilika|Egri bazilika|Szegedi dóm|Debreceni Nagytemplom|Pécsi székesegyház|Jáki templom|Tihanyi apátsági templom',
      2: 'Belvárosi plébániatemplom|Rumbach Sebestyén utcai zsinagóga|Kazinczy utcai zsinagóga|Pannonhalmi bazilika|Lébényi templom|Bélapátfalvi templom|Zsámbéki romtemplom|Gellért-hegyi Sziklatemplom|Óbudai zsinagóga|Új zsinagóga Szeged',
      3: 'Veszprémi székesegyház|Győri bazilika|Váci székesegyház|Kalocsai székesegyház|Szombathelyi székesegyház|Székesfehérvári bazilika|Kaposvári székesegyház|Nyíregyházi társszékesegyház|Miskolci deszkatemplom|Miskolci minorita templom',
      4: 'Ciszterci templom Zirc|Szent Anna-templom|Újlaki templom|Ferenciek temploma|Pálos templom|Árpád-házi Szent Erzsébet-templom|Lehel téri templom|Kálvin téri református templom|Deák téri evangélikus templom|Bakáts téri templom',
      5: 'Szentendre Belgrád-székesegyház|Máriagyűdi kegytemplom|Máriapócsi kegytemplom|Pannonhalmi|Tarpai templom|Cégénydányádi|Csarodai templom|Tákosi templom|Ráckevei szerb templom|Ópusztaszeri',
      6: 'Soproni Kecske-templom|Kőszegi Jézus Szíve-templom|Sárospataki bazilika|Sárospataki vártemplom|Nagykőrösi református templom|Kecskeméti Nagytemplom|Békéscsabai evangélikus nagytemplom|Bajai|Keszthelyi|Balatonfüredi Kerektemplom',
      7: 'Ócsai református templom|Vörösvári|Csobánkai|Pilisborosjenői|Budakalászi|Dunakeszi|Gödöllői|Visegrádi|Szentlőrinci|Egerszóláti'
    }
  },
  {
    id: 'kr3_hu_magyar_torony_basty',
    group: 'magyarorszag',
    topicTag: 'Építészet',
    prompt: 'Magyarországi torony, bástya, kapu vagy várfalrészlet',
    hint: 'Pl. Halászbástya, Tűztorony, Vaskapu',
    person: false,
    wikiHints: ['Halászbástya', 'Tűztorony', 'bástya', 'várfal'],
    enWikiHints: ['Fisherman\'s Bastion', 'Firewatch Tower Sopron', 'Hungarian towers'],
    tiers: {
      1: 'Halászbástya|Tűztorony|Bécsi kapu|Fehérvári rondella|Esze Tamás|Salamon-torony|Csonka-torony|Kőszegi Hősök tornya|Pécsi Barbakán|Szegedi Dömötör-torony',
      2: 'Körbástya|Nagy-rondella|Karthauzi bástya|Anjou bástya|Esze bástya|Várfal|Buzogány-torony|Vaskapu|Öregtorony|Vörös-torony',
      3: 'Hídfő|Dobó-bástya|Gergely-bástya|Föld-bástya|Varkocs-kapu|Felső-kapu|Alsó-kapu|Török-kapu|Szent Mihály-kapu|Magyar-kapu',
      4: 'Hosszú-bástya|Szabók bástyája|Tímárok bástyája|Kovácsok bástyája|Takácsok bástyája|Csizmadiák bástyája|Hentesek bástyája|Kádárok bástyája|Ácsok bástyája|Lakatosok bástyája',
      5: 'Szent István-torony|Szent László-torony|Mátyás-torony|Zsigmond-torony|Gábor-torony|Király-torony|Öreg-bástya|Új-bástya|Kerek-bástya|Szögletes-bástya',
      6: 'Vízitorony|Margitszigeti víztorony|Siófoki víztorony|Szegedi víztorony|Debreceni víztorony|Győri víztorony|Pécsi tévétorony|Kékestetői kilátó|Erzsébet-kilátó|Gellért-hegyi Citadella',
      7: 'Budaörsi|Csókakői|Cseszneki|Sümegi|Szántódpusztai|Tatai|Várpalotai|Veszprémi|Sárospataki|Füzéri'
    }
  },
  {
    id: 'kr3_hu_magyar_szobor_emlekmu',
    group: 'magyarorszag',
    topicTag: 'Építészet',
    prompt: 'Híres magyarországi szobor, emlékmű vagy díszkút',
    hint: 'Pl. Szabadság-szobor, Millenniumi emlékmű',
    person: false,
    wikiHints: ['magyarországi szobrok', 'emlékmű', 'Szabadság-szobor', 'Millenniumi emlékmű'],
    enWikiHints: ['Liberty Statue Budapest', 'Millennium Monument', 'Shoes on the Danube Bank'],
    tiers: {
      1: 'Szabadság-szobor|Millenniumi emlékmű|Cipők a Duna-parton|Kiskirálylány|Mátyás-kút|Anonymus szobor|Szent István-szobor|Gellért-szobor|Kossuth-emlékmű|Rákóczi-szobor',
      2: 'Columbo szobor|A Pál utcai fiúk szobor|Gárdonyi-szobor|Petőfi-szobor|József Attila-szobor|Ady-szobor|Vörösmarty-szobor|Arany János-szobor|Kölcsey-szobor|Széchenyi-szobor',
      3: 'Bástya-szobor|Csodaszarvas|Turul-szobor|Tatabányai Turul|Mohácsi Történelmi Emlékhely|Pákozdi obeliszk|Aradi vértanúk emlékműve|Nemzeti Összetartozás Emlékműve|1956-os emlékmű|Holokauszt-emlékmű',
      4: 'Megszállási emlékmű|Szabadság téri emlékmű|Nagy Imre-szobor|Szent Imre-szobor|Szent László-szobor|Szent Erzsébet-szobor|Szent Margit-szobor|Károlyi Mihály-szobor|Horthy-szobor|Andrássy-szobor',
      5: 'Danubius-kút|Tritón-kút|Zenélő kút|Zsolnay-kút|Pécsi Zsolnay-kút|Szegedi Anna-kút|Debreceni|Győri|Miskolci|Soproni Hűség-kút',
      6: 'Római katona|Búcsúzás|Anya gyermekével|Ülő nő|Fekvő nő|Táncosnő|Huszár-szobor|Bányász-emlékmű|Hősök emlékműve|Világháborús emlékmű',
      7: 'Ópusztaszeri emlékmű|Kenyérmezei|Szatmári|Nagysallói|Isaszegi|Várnai|Nándorfehérvári|Kőszegi|Egri|Szigetvári'
    }
  },
  {
    id: 'kr3_hu_magyar_palota_villa',
    group: 'magyarorszag',
    topicTag: 'Építészet',
    prompt: 'Magyarországi történelmi palota, villa vagy kúria',
    hint: 'Pl. Sándor-palota, Grassalkovich-kastély',
    person: false,
    wikiHints: ['magyarországi paloták', 'Sándor-palota', 'kastély', 'villa'],
    enWikiHints: ['Sándor Palace', 'Royal Palace of Gödöllő', 'Hungarian palaces'],
    tiers: {
      1: 'Sándor-palota|Grassalkovich-kastély|Budavári Palota|Gresham-palota|Wenckheim-palota|Festetics-kastély|Esterházy-kastély|Nádasdy-kastély|Brunszvik-kastély|Károlyi-palota',
      2: 'Karmelita kolostor|New York-palota|Párisi Udvar|Drezdner-palota|Andrássy-palota|Almásy-palota|Zichy-palota|Batthyány-palota|Széchenyi-kastély|Ráday-kastély',
      3: 'Halász-kastély|Podmaniczky-kastély|Bory-vár|Márffy-villa|Herczeg Ferenc-villa|Jókai-villa|Ráth György-villa|Klebelsberg-kastély|Csákvári kastély|Martonvásári kastély',
      4: 'Fehérvárcsurgói kastély|Dégi kastély|Ozora|Simontornya|L\'Huillier–Coburg-kastély|Edelényi kastély|Szabadkígyósi kastély|Wenckheim-kastély|Gyulai Almásy-kastély|Bajai',
      5: 'Nagytétényi kastély|Gödöllői kastély|Hatvani|Aszódi|Vácrátóti|Szentendrei|Dunakeszi|Bicskei|Tatai Esterházy-kastély|Keszthelyi Festetics-kastély',
      6: 'Kőszegi|Soproni|Fertődi|Sárvári|Körmendi|Kaposvári|Szekszárdi|Pécsi püspöki palota|Egri érseki palota|Kalocsai érseki palota',
      7: 'Veszprémi érseki palota|Győri püspöki palota|Váci püspöki palota|Szombathelyi püspöki palota|Székesfehérvári püspöki palota|Kaposvári püspöki palota|Szegedi püspöki palota|Debreceni|Miskolci|Nyíregyházi'
    }
  },
  {
    id: 'kr3_hu_magyar_epiteszeti_stilus_hely',
    group: 'magyarorszag',
    topicTag: 'Építészet',
    prompt: 'Magyarországi szecessziós vagy klasszicista épület',
    hint: 'Pl. Iparművészeti Múzeum, Cifrapalota',
    person: false,
    wikiHints: ['magyar szecesszió', 'klasszicista építészet', 'Lechner Ödön', 'Cifrapalota'],
    enWikiHints: ['Museum of Applied Arts Budapest', 'Cifra Palace', 'Ödön Lechner'],
    tiers: {
      1: 'Iparművészeti Múzeum|Cifrapalota|Magyar Állami Földtani Intézet|Postatakarékpénztár|Gresham-palota|Nemzeti Múzeum|Esztergomi bazilika|Debreceni Nagytemplom|Sándor-palota|Lánchíd',
      2: 'Reök-palota|Kecskeméti városháza|Kiskunfélegyházi városháza|Magyar Szecesszió Háza|Bedő-ház|Lindenbaum-ház|Szenes-ház|Török Bankház|Párisi Nagy Áruház|Műcsarnok',
      3: 'Szépművészeti Múzeum|Pesti Vigadó|Fővárosi Nagycirkusz|Károlyi-palota|Festetics-kastély|Szent István-bazilika|Egri bazilika|Magyar Tudományos Akadémia|Magyar Nemzeti Galéria|Pesti Vármegyeháza',
      4: 'Lázár-palota|Unger-ház|Szabó Ervin Könyvtár|Kiscelli Múzeum|Óbudai zsinagóga|Szent Anna-templom|Kálvin téri templom|Deák téri templom|Piarista gimnázium|Fasori gimnázium',
      5: 'Szent László-templom|Kőbányai Szent László|Újpesti városháza|Kispesti Wekerletelep|Mária Valéria-telep|Török-udvar|Anker-palota|Zeneakadémia|Liszt Ferenc Zeneművészeti Egyetem|Magyar Állami Operaház',
      6: 'Miskolci városháza|Pécsi városháza|Győri városháza|Szegedi városháza|Szabadkai városháza|Marosvásárhelyi Kultúrpalota|Kassai|Kolozsvári|Nagyváradi|Aradi',
      7: 'Békéscsabai városháza|Hódmezővásárhelyi városháza|Makói Hagymaház|Szentesi|Orosházi|Gyulai|Szarvasi|Ceglédi|Nagykőrösi|Szolnoki'
    }
  },
  {
    id: 'kr3_hu_magyar_koztep_latnivalo',
    group: 'magyarorszag',
    topicTag: 'Budapest',
    prompt: 'Budapesti metró-, HÉV- vagy villamosvonal, illetve járat',
    hint: 'Pl. M1-es földalatti, 4-es 6-os villamos',
    person: false,
    wikiHints: ['budapesti metró', 'budapesti villamos', 'HÉV', 'BKK'],
    enWikiHints: ['Budapest Metro', 'Trams in Budapest', 'BHÉV'],
    tiers: {
      1: 'M1-es földalatti|M2-es metró|M3-as metró|M4-es metró|4-es 6-os villamos|2-es villamos|1-es villamos|H5-ös HÉV|H8-as HÉV|H7-es HÉV',
      2: '19-es villamos|41-es villamos|47-es villamos|49-es villamos|61-es villamos|56-os villamos|17-es villamos|14-es villamos|3-as villamos|H6-os HÉV',
      3: 'H9-es HÉV|24-es villamos|28-as villamos|37-es villamos|42-es villamos|50-es villamos|51-es villamos|52-es villamos|59-es villamos|60-as villamos',
      4: '62-es villamos|69-es villamos|12-es villamos|23-as villamos|2B villamos|7-es busz|100E reptéri busz|200E busz|5-ös busz|9-es busz',
      5: '70-es troli|72-es troli|73-as troli|74-es troli|75-ös troli|76-os troli|77-es troli|78-as troli|79-es troli|80-as troli',
      6: '81-es troli|82-es troli|83-as troli|Fogaskerekű|Budavári Sikló|Libegő|Gyermekvasút|Nosztalgiavillamos|D14-es hajó|D11-es hajó',
      7: '11-es busz|16-os busz|21-es busz|27-es busz|29-es busz|32-es busz|34-es busz|40-es busz|86-os busz|105-ös busz'
    }
  }
);
window.MEDDIG_CATEGORIES.push(
  {
    id: 'kr3_hu_budapesti_emlekhely',
    group: 'magyarorszag',
    topicTag: 'Budapest',
    prompt: 'Budapesti emlékház, temető vagy történeti helyszín',
    hint: 'Pl. Fiumei úti sírkert, Terror Háza',
    person: false,
    wikiHints: ['Fiumei úti sírkert', 'Terror Háza', 'budapesti emlékház', 'történeti helyszín'],
    enWikiHints: ['House of Terror', 'Fiumei Road Cemetery', 'Budapest memorials'],
    tiers: {
      1: 'Fiumei úti sírkert|Terror Háza|Holokauszt Emlékközpont|Farkasréti temető|Rákoskeresztúri új köztemető|301-es parcella|Sziklakórház|Memento Park|Aquincumi Múzeum|Cipők a Duna-parton',
      2: 'Kerepesi temető|Bartók Béla Emlékház|Kodály Zoltán Emlékmúzeum|Liszt Ferenc Emlékmúzeum|Petőfi Irodalmi Múzeum|József Attila Emlékház|Ady Endre Emlékmúzeum|Babits Mihály Emlékház|Ráth György-villa|Kiscelli Múzeum',
      3: 'Semmelweis Orvostörténeti Múzeum|Hadtörténeti Múzeum|Nagytétényi Kastélymúzeum|Óbudai zsidó temető|Salgótarjáni utcai zsidó temető|Kozma utcai izraelita temető|Csepeli temető|Kispesti temető|Óbudai temető|Pesterzsébeti temető',
      4: 'Budaörsi katonai temető|Szovjet hősi emlékmű|Gellért-hegyi Citadella|Műegyetem rakpart|Corvin köz|Széna tér|Kilián laktanya|Magyar Rádió|Kossuth tér|Bem tér',
      5: 'Duna-parti|Tabán|Várkert Bazár|Sándor-palota|Budavári Labirintus|Karmelita kolostor|Magyar Nemzeti Levéltár|Király fürdő|Rudas fürdő|Gellért fürdő',
      6: 'Veli bej fürdő|Gül Baba türbéje|Római-part|Óbudai Fő tér|Pál-völgyi-barlang|Szemlő-hegyi-barlang|Hűvösvölgy|Normafa|Zugliget|Csillebérc',
      7: 'Máriaremete|Pesthidegkút|Békásmegyer|Rómaifürdő|Káposztásmegyer|Rákospalota|Pestújhely|Rákosmente|Pestszentlőrinc|Soroksár'
    }
  },
  {
    id: 'kr3_hu_budapesti_hid_alagut',
    group: 'magyarorszag',
    topicTag: 'Budapest',
    prompt: 'Budapesti híd, alagút, rakpart vagy dunai kikötő',
    hint: 'Pl. Margit híd, Budai Vár-alagút',
    person: false,
    wikiHints: ['budapesti hidak', 'Margit híd', 'Budai Vár-alagút', 'rakpart'],
    enWikiHints: ['Bridges of Budapest', 'Margaret Bridge', 'Chain Bridge Budapest'],
    tiers: {
      1: 'Széchenyi lánchíd|Margit híd|Erzsébet híd|Szabadság híd|Petőfi híd|Rákóczi híd|Árpád híd|Megyeri híd|Budai Vár-alagút|Belgrád rakpart',
      2: 'Újpesti vasúti híd|Összekötő vasúti híd|K-híd|Hajógyári-szigeti híd|Kvassay híd|Gubacsi híd|Csepeli kikötő|Vigadó téri hajóállomás|Batthyány téri kikötő|Jane Haining rakpart',
      3: 'Carl Lutz rakpart|Id. Antall József rakpart|Salkaházi Sára rakpart|Friedrich Born rakpart|Sztehlo Gábor rakpart|Angelo Rotta rakpart|Raoul Wallenberg rakpart|Slachta Margit rakpart|Pázmány Péter rakpart|Műegyetem rakpart',
      4: 'Kossuth téri hajóállomás|Jászai Mari téri hajóállomás|Margitszigeti kikötő|Kopaszi-gáti kikötő|Római-parti kikötő|Újpesti rakpart|Budaörsi aluljáró|Clark Ádám téri aluljáró|Blaha Lujza téri aluljáró|Astoria aluljáró',
      5: 'Nyugati téri felüljáró|Keleti téri|Déli pályaudvari|Népligeti felüljáró|Hegyalja úti|Budaörsi úti|M0-s híd|Deák Ferenc híd|Hárosi híd|Lágymányosi híd',
      6: 'Duna-part|Pesti alsó rakpart|Budai alsó rakpart|Bem rakpart|Fő utca|Sztehlo rakpart|Árpád fejedelem útja|Soroksári út|Váci út|Kerepesi út',
      7: 'Óbudai-szigeti gyalogoshíd|Csillaghegyi|Békásmegyeri|Budakalászi|Szentendrei|Váci|Dunakeszi|Ráckevei|Tököli|Szigetszentmiklósi'
    }
  },
  {
    id: 'kr3_hu_budapesti_ter_csomopont',
    group: 'magyarorszag',
    topicTag: 'Budapest',
    prompt: 'Budapesti tér, körút vagy fontos közlekedési csomópont',
    hint: 'Pl. Deák Ferenc tér, Blaha Lujza tér',
    person: false,
    wikiHints: ['budapesti terek', 'Deák Ferenc tér', 'Blaha Lujza tér', 'körút'],
    enWikiHints: ['Deák Ferenc tér', 'Blaha Lujza tér', 'Squares in Budapest'],
    tiers: {
      1: 'Deák Ferenc tér|Blaha Lujza tér|Hősök tere|Kossuth Lajos tér|Széll Kálmán tér|Oktogon|Nyugati tér|Keleti pályaudvar|Batthyány tér|Astoria',
      2: 'Kálvin tér|Ferenciek tere|Móricz Zsigmond körtér|Boráros tér|Jászai Mari tér|Kodály körönd|Vörösmarty tér|Erzsébet tér|Clark Ádám tér|Szabadság tér',
      3: 'Örs vezér tere|Kelenföld|Déli pályaudvar|Népliget|Corvin-negyed|Lehel tér|Göncz Árpád városközpont|Bosnyák tér|Mexikói út|Kőbánya-Kispest',
      4: 'Nagykörút|Kiskörút|Hungária körút|Andrássy út|Rákóczi út|Üllői út|Váci út|Bajcsy-Zsilinszky út|Teréz körút|Erzsébet körút',
      5: 'József körút|Ferenc körút|Szent István körút|Margit körút|Könyves Kálmán körút|Róbert Károly körút|Károly körút|Múzeum körút|Vámház körút|Alkotas utca',
      6: 'Bah-csomópont|Flórián tér|Szentlélek tér|Kolosy tér|Bem tér|Fővám tér|Március 15. tér|Egyetem tér|Szervita tér|Szent István tér',
      7: 'II. János Pál pápa tér|Rákóczi tér|Teleki László tér|Klauzál tér|Károlyi-kert|Bakáts tér|Haller tér|Gellért tér|Kosztolányi Dezső tér|Bocskai út'
    }
  },
  {
    id: 'kr3_hu_budapesti_domb_sziget',
    group: 'magyarorszag',
    topicTag: 'Budapest',
    prompt: 'Budapesti hegy, domb, sziget vagy kilátópont',
    hint: 'Pl. Gellért-hegy, Margitsziget, Sas-hegy',
    person: false,
    wikiHints: ['Gellért-hegy', 'Margitsziget', 'budai hegyek', 'kilátó Budapest'],
    enWikiHints: ['Gellért Hill', 'Margaret Island', 'Buda Hills'],
    tiers: {
      1: 'Gellért-hegy|Margitsziget|Sas-hegy|János-hegy|Hármashatár-hegy|Óbudai-sziget|Hajógyári-sziget|Normafa|Erzsébet-kilátó|Citadella',
      2: 'Rózsadomb|Várhegy|Svábhegy|Széchenyi-hegy|Kőbánya|Csepel-sziget|Szentendrei-sziget|Népsziget|Molnár-sziget|Kopaszi-gát',
      3: 'Árpád-kilátó|Guckler Károly-kilátó|Kaán Károly-kilátó|Makovecz Imre-kilátó|Nagy-Hárs-hegy|Kis-Hárs-hegy|Csúcs-hegy|Tábor-hegy|Rupp-hegy|Széchenyi-kilátó',
      4: 'Apáthy-szikla|Gellért-szikla|Tündér-szikla|Ördög-orom|Naplás-tó|Róka-hegy|Fekete-fej|Nagy-Kevély|Hűvösvölgy|Zugliget',
      5: 'Remete-hegy|Remete-szurdok|Csíki-hegyek|Odvas-hegy|Pál-völgy|Szemlő-hegy|Látó-hegy|Mátyás-hegy|Gugger-hegy|Vérhalom',
      6: 'Ferenc-hegy|József-hegy|Nap-hegy|Szemlőhegy|Újlaki-hegy|Vihar-hegy|Kálvária-hegy|Budaörsi-hegy|Kő-hegy|Szarvas-hegy',
      7: 'Óbuda-hegy|Péter-hegy|Csillag-hegy|Római-part|Lupa-sziget|Palotai-sziget|Hárosi-sziget|Víziváros|Tabán|Krisztinaváros'
    }
  },
  {
    id: 'kr3_hu_magyar_vasutvonal',
    group: 'magyarorszag',
    topicTag: 'Közlekedés',
    prompt: 'Magyarországi vasútvonal, kisvasút vagy fővonal',
    hint: 'Pl. Gyermekvasút, Lillafüredi Állami Erdei Vasút',
    person: false,
    wikiHints: ['magyarországi vasútvonalak', 'kisvasút', 'Gyermekvasút', 'MÁV'],
    enWikiHints: ['Children\'s Railway Budapest', 'Lillafüred Forest Train', 'Rail transport in Hungary'],
    tiers: {
      1: 'Gyermekvasút|Lillafüredi Állami Erdei Vasút|Szilvásváradi Erdei Vasút|Királyréti Erdei Vasút|Csömödéri Állami Erdei Vasút|Mátravasút|Debreceni Zsuzsi-vasút|Balatonfenyvesi Gazdasági Vasút|Budapest–Győr–Hegyeshalom|Budapest–Szeged',
      2: 'Budapest–Debrecen–Nyíregyháza|Budapest–Miskolc–Sátoraljaújhely|Budapest–Pécs|Budapest–Szombathely|Budapest–Székesfehérvár–Nagykanizsa|Budapest–Hatvan|Budapest–Vác–Szob|Budapest–Cegléd–Szolnok|Gemenci Állami Erdei Vasút|Almamelléki Állami Erdei Vasút',
      3: 'Mesztegnyői Állami Erdei Vasút|Pálházi Állami Erdei Vasút|Nagybörzsönyi Erdei Vasút|Kemencei Erdei Múzeumvasút|Felsőtárkányi Állami Erdei Vasút|Hortobágy-halastavi Kisvasút|Tiszakécskei Kisvasút|Szigetbecsei|Fogaskerekű|Vál-völgyi Kisvasút',
      4: 'Győr–Sopron|Szombathely–Kőszeg|Szombathely–Szentgotthárd|Zalaegerszeg–Őriszentpéter|Dombóvár–Kaposvár–Gyékényes|Pécs–Mohács|Szeged–Békéscsaba|Békéscsaba–Lőkösháza|Debrecen–Füzesabony|Miskolc–Hidasnémeti',
      5: 'Hatvan–Somoskőújfalu|Vámosgyörk–Gyöngyös|Aszód–Balassagyarmat|Vác–Balassagyarmat|Székesfehérvár–Komárom|Székesfehérvár–Tapolca|Balatonszentgyörgy–Tapolca|Celldömölk–Tapolca|Győr–Veszprém|Győr–Celldömölk',
      6: 'Nyíregyháza–Záhony|Debrecen–Mátészalka|Mátészalka–Záhony|Szolnok–Békéscsaba|Szolnok–Lajosmizse|Budapest–Lajosmizse|Budapest–Újszász–Szolnok|Budapest–Esztergom|Budapest–Veresegyház–Vác|Budapest–Pusztaszabolcs',
      7: 'Pusztaszabolcs–Paks|Kiskunhalas–Baja|Bátaszék–Kiskunhalas|Szeged–Röszke|Mezőhegyes–Battonya|Orosháza–Mezőhegyes|Karcag–Tiszafüred|Füzesabony–Eger|Eger–Putnok|Szerencs–Sátoraljaújhely'
    }
  },
  {
    id: 'kr3_hu_magyar_komp_hajozas',
    group: 'magyarorszag',
    topicTag: 'Közlekedés',
    prompt: 'Magyarországi komp, rév vagy hajózási útvonal',
    hint: 'Pl. Tihany–Szántód komp, Mohácsi komp',
    person: false,
    wikiHints: ['Tihany–Szántód komp', 'dunai komp', 'hajózás Magyarországon', 'Balatoni Hajózási Zrt'],
    enWikiHints: ['Balaton ferry', 'Danube ferry Hungary', 'BAHART'],
    tiers: {
      1: 'Tihany–Szántód komp|Mohácsi komp|Visegrád–Nagymaros komp|Szentendre–Szigetmonostor komp|Dunakeszi–Horány komp|Vác–Tahitótfalu komp|Esztergom–Párkány komp|Balatoni hajózás|Dunai hajózás|Siófok–Balatonfüred hajójárat',
      2: 'Keszthely–Badacsony hajójárat|Badacsony–Fonyód hajójárat|Balatonfüred–Tihany hajójárat|Révfülöp–Balatonboglár hajójárat|Siófok–Tihany hajójárat|Baja–Pörböly|Paks–Géderlak|Dunaföldvár|Solt|Adony–Lórév komp',
      3: 'Ercsi–Szigetújfalu komp|Százhalombatta–Tököl|Csepel–Ráckeve|Tass–Makád|Szob–Pilismarót komp|Zebegény–Pilismarót|Basaharc–Szob|Neszmély|Almásfüzitő|Komárom–Révkomárom',
      4: 'Tokaj–Rakamaz komp|Tiszacsege–Ároktő komp|Tiszadorogma–Egyek komp|Tiszalök–Tiszatardos komp|Tiszabercel–Paszab|Vencsellő–Balsa|Záhony|Mindszent–Baks komp|Csongrád–Csépa komp|Tiszakécske',
      5: 'Szeged–Újszentiván|Tisza-tavi hajózás|Abádszalók–Tiszafüred|Poroszló–Sarud|Velencei-tavi hajózás|Agárd–Pákozd|Fertő tavi hajózás|Fertőrákos|Baja–Dunaújváros|Budapest–Visegrád–Esztergom szárnyashajó',
      6: 'Budapest–Szentendre hajójárat|Budapest–Bécs szárnyashajó|Budapest–Pozsony hajójárat|Dunaújváros–Szalkszentmárton|Kalocsa–Paks|Gerjen–Kalocsa|Dombori–Fadd|Óbudai–Margitszigeti|BKK hajójárat|D14-es komp',
      7: 'Csepel–Soroksár komp|Molnár-sziget komp|Szigetszentmiklós–Csepel|Tahitótfalu–Vác|Leányfalu–Pócsmegyer|Surány–Felsőgöd|Göd–Szigetmonostor|Kisoroszi–Pócsmegyer|Dunabogdány|Kismaros'
    }
  },
  {
    id: 'kr3_hu_magyar_autout_sztrada',
    group: 'magyarorszag',
    topicTag: 'Közlekedés',
    prompt: 'Magyarországi autópálya, autóút vagy főútvonal',
    hint: 'Pl. M1, M3, M7, 4-es főút',
    person: false,
    wikiHints: ['magyarországi autópályák', 'M1', 'M3', 'M7', 'főútvonalak'],
    enWikiHints: ['Motorways in Hungary', 'M1 motorway Hungary', 'M7 motorway Hungary'],
    tiers: {
      1: 'M0|M1|M2|M3|M4|M5|M6|M7|1-es főút|4-es főút',
      2: 'M15|M19|M25|M30|M31|M35|M43|M44|M51|M60',
      3: 'M70|M76|M85|M86|2-es főút|3-as főút|5-ös főút|6-os főút|7-es főút|8-as főút',
      4: '10-es főút|11-es főút|12-es főút|13-as főút|14-es főút|15-ös főút|21-es főút|22-es főút|23-as főút|24-es főút',
      5: '25-ös főút|26-os főút|31-es főút|32-es főút|33-as főút|34-es főút|35-ös főút|36-os főút|37-es főút|38-as főút',
      6: '41-es főút|42-es főút|43-as főút|44-es főút|45-ös főút|46-os főút|47-es főút|48-as főút|49-es főút|51-es főút',
      7: '52-es főút|53-as főút|54-es főút|55-ös főút|56-os főút|57-es főút|58-as főút|61-es főút|62-es főút|63-as főút'
    }
  },
  {
    id: 'kr3_hu_magyar_hataratkelo',
    group: 'magyarorszag',
    topicTag: 'Közlekedés',
    prompt: 'Magyarországi határátkelő vagy határ menti város',
    hint: 'Pl. Hegyeshalom, Röszke, Záhony',
    person: false,
    wikiHints: ['határátkelő', 'Hegyeshalom', 'Röszke', 'Záhony'],
    enWikiHints: ['Border crossings of Hungary', 'Hegyeshalom', 'Röszke'],
    tiers: {
      1: 'Hegyeshalom|Röszke|Záhony|Sopron|Gyula|Nagylak|Ártánd|Rajka|Komárom|Esztergom',
      2: 'Kőszeg|Szentgotthárd|Rédics|Letenye|Barcs|Drávaszabolcs|Udvar|Tompa|Hercegszántó|Tiszasziget',
      3: 'Csanádpalota|Kiszombor|Battonya|Méhkerék|Biharkeresztes|Csengersima|Vállaj|Tiszabecs|Beregsurány|Barabás',
      4: 'Lónya|Tornyosnémeti|Sátoraljaújhely|Bánréve|Somoskőújfalu|Salgótarján|Balassagyarmat|Parassapuszta|Vámosszabadi|Mosonmagyaróvár',
      5: 'Kópháza|Bucsu|Rábafüzes|Bajánsenye|Őriszentpéter|Berzence|Nagyatád|Szigetvár|Mohács|Baja',
      6: 'Ásotthalom|Mórahalom|Bácsalmás|Katymár|Bácsszentgyörgy|Kelebia|Szeged|Makó|Orosháza|Sarkad',
      7: 'Nyírbátor|Mátészalka|Fehérgyarmat|Vásárosnamény|Kisvárda|Cigánd|Ózd|Putnok|Aggtelek|Encs'
    }
  },
  {
    id: 'kr3_hu_magyar_repter_legibazis',
    group: 'magyarorszag',
    topicTag: 'Közlekedés',
    prompt: 'Magyarországi repülőtér, sportrepülőtér vagy légibázis',
    hint: 'Pl. Liszt Ferenc Repülőtér, Debreceni Repülőtér',
    person: false,
    wikiHints: ['magyarországi repülőterek', 'Liszt Ferenc Repülőtér', 'Debreceni Repülőtér', 'légibázis'],
    enWikiHints: ['List of airports in Hungary', 'Budapest Ferenc Liszt International Airport', 'Debrecen Airport'],
    tiers: {
      1: 'Liszt Ferenc Repülőtér|Debreceni Repülőtér|Hévíz–Balaton Airport|Sármellék|Győr-Pér Repülőtér|Pécs-Pogány Repülőtér|Kecskeméti légibázis|Szolnoki légibázis|Pápai légibázis|Tököli repülőtér',
      2: 'Budaörsi repülőtér|Farkashegyi repülőtér|Dunakeszi repülőtér|Hármashatárhegyi repülőtér|Gödi repülőtér|Szentkirályszabadja|Békéscsabai repülőtér|Szegedi repülőtér|Nyíregyházi repülőtér|Miskolci repülőtér',
      3: 'Esztergomi repülőtér|Kaposújlaki repülőtér|Szombathelyi repülőtér|Fertőszentmiklósi repülőtér|Siófok-Kiliti repülőtér|Dunaújvárosi repülőtér|Matkópusztai repülőtér|Jakabszállási repülőtér|Szatymazi repülőtér|Hajdúszoboszlói repülőtér',
      4: 'Eger-Szarvaskő|Gyöngyös-Pipishegy|Hatvani repülőtér|Ceglédi repülőtér|Szentesi repülőtér|Makói repülőtér|Kiskunfélegyházi repülőtér|Kiskunhalasi repülőtér|Bajai repülőtér|Mohácsi repülőtér',
      5: 'Bonyhádi repülőtér|Szekszárdi repülőtér|Őcsényi repülőtér|Kaposvári repülőtér|Nagykanizsai repülőtér|Zalaegerszegi repülőtér|Körmendi repülőtér|Sárvári repülőtér|Büki repülőtér|Csorna repülőtér',
      6: 'Tatai repülőtér|Komáromi repülőtér|Oroszlányi repülőtér|Tatabányai repülőtér|Székesfehérvári repülőtér|Börgöndi repülőtér|Gödöllői repülőtér|Veresegyházi repülőtér|Váci repülőtér|Balassagyarmati repülőtér',
      7: 'Salgótarjáni repülőtér|Kazincbarcikai repülőtér|Sárospataki repülőtér|Szerencsi repülőtér|Tiszaújvárosi repülőtér|Karcagi repülőtér|Szolnok-Szandaszőlős|Mezőtúri repülőtér|Szarvasi repülőtér|Gyulai repülőtér'
    }
  },
  {
    id: 'kr3_hu_magyar_atletika_sportolo',
    group: 'magyarorszag',
    topicTag: 'Sport',
    prompt: 'Ismert magyar atléta, futó vagy dobósportoló',
    hint: 'Pl. Halász Bence, Kozák Luca, Pars Krisztián',
    person: true,
    wikiHints: ['magyar atléták', 'Halász Bence', 'Kozák Luca', 'Pars Krisztián'],
    enWikiHints: ['Hungarian athletes', 'Bence Halász', 'Krisztián Pars'],
    tiers: {
      1: 'Halász Bence|Kozák Luca|Pars Krisztián|Márton Anita|Kővágó Zoltán|Baji Balázs|Krizsán Xénia|Szűcs Szabina|Takács Boglárka|Molnár Attila',
      2: 'Gyurátz Réka|Rába Dániel|Németh Miklós|Zsivótzky Gyula|Kiss Balázs|Gécsek Tibor|Annus Adrián|Fazekas Róbert|Varga Donát|Kazi Tamás',
      3: 'Klekner Hanga|Bánhidi-Farkas Petra|Lesti Diána|Szikszai Róbert|Huszák János|Helebrandt Máté|Venyercsán Bence|Madarász Viktória|Kovács Barbara|Wagner-Gyürkés Viktória',
      4: 'Tóth Lili Anna|Varga Gréta|Bartha-Kéri Bianka|Vindics Balázs|Szögi István|Palkovits István|Hullán Dániel|Takács Gergő|Illovszky Dominik|Pap Kristóf',
      5: 'Bánhalmi|Csáki|Dócs|Kálmán|Nagy László|Iharos Sándor|Rózsavölgyi István|Tábori László|Kovács József|Csányi György',
      6: 'Zarándi László|Varasdi Géza|Goldoványi Béla|Kulcsár Gergely|Varjú Vilmos|Fejér Géza|Eckschmiedt Sándor|Kovács Gyula|Szabó Zoltán|Kocsis László',
      7: 'Bálint Zoltán|Deák Ferenc|Fekete József|Gál Sándor|Horváth Ferenc|Józsa Gábor|Kovács Gábor|László András|Máté János|Németh Zsolt'
    }
  },
  {
    id: 'kr3_hu_magyar_kerekparos_autosport',
    group: 'magyarorszag',
    topicTag: 'Sport',
    prompt: 'Ismert magyar kerékpáros, autó- vagy motorversenyző',
    hint: 'Pl. Valter Attila, Michelisz Norbert, Talmácsi Gábor',
    person: true,
    wikiHints: ['Valter Attila', 'Michelisz Norbert', 'Talmácsi Gábor', 'magyar autóversenyző'],
    enWikiHints: ['Attila Valter', 'Norbert Michelisz', 'Gábor Talmácsi'],
    tiers: {
      1: 'Valter Attila|Michelisz Norbert|Talmácsi Gábor|Baumgartner Zsolt|Kiss Norbert|Vas Blanka|Fetter Erik|Dina Márton|Peák Barnabás|Kesjár Csaba',
      2: 'Kovács Nándor|Sebestyén Péter|Tóth Imre|Bódis Róbert|Kovács Bálint|Herczig Norbert|Vincze Ferenc|Turán Frigyes|Ifj. Érdi Tibor|Szabó Krisztián',
      3: 'Tassi Attila|Nagy Dániel|Szabó Zsolt|Ficza Ferenc|Boldizs Bence|Bús Edina|Bácsi|Kőrösi|Varga Ádám|Filutás Viktor',
      4: 'Pelenczei Péter|Dina Dániel|Kusz Mátyás|Dina|Lovassy Krisztián|Kusztor Péter|Rózsa Balázs|Bodrogi László|Szekeres Csaba|Szilágyi',
      5: 'Dér Zsolt|Ivanics Gergely|Csomor Erika|Sárközi|Vörös|Kárpáti|Benkő|Török|Fekete|Gál',
      6: 'Kovács Zoltán|Szilágyi Péter|Mészáros|Ferenczi|Kovács Tamás|Szabó Balázs|Németh|Tóth|Varga|Molnár',
      7: 'Bíró|Balogh|Takács|Farkas|Lakatos|Papp|Simon|Oláh|Rácz|Juhász'
    }
  },
  {
    id: 'kr3_hu_magyar_telisportolo',
    group: 'magyarorszag',
    topicTag: 'Sport',
    prompt: 'Ismert magyar téli sportoló, korcsolyázó vagy síelő',
    hint: 'Pl. Liu Shaolin Sándor, Miklós Edit',
    person: true,
    wikiHints: ['Liu Shaolin Sándor', 'Liu Shaoang', 'Miklós Edit', 'magyar gyorskorcsolyázó'],
    enWikiHints: ['Shaolin Sándor Liu', 'Shaoang Liu', 'Edit Miklós'],
    tiers: {
      1: 'Liu Shaolin Sándor|Liu Shaoang|Miklós Edit|Jászapáti Petra|Kónya Zsófia|Krueger John-Henry|Burján Csaba|Knoch Viktor|Kónya|Tóth Ivett',
      2: 'Sebestyén Júlia|Regőczy Krisztina|Sallay András|Kronberger Lily|Nagy Marianna|Nagy László|Hoffmann Nóra|Zavozin Makszim|Pavuk Viktória|Kékesi Márton',
      3: 'Kónya Ádám|Pónya Sára|Tóth Zita|Samsal Dalibor|Szőllős Benjamin|Szőllős Noa|Úry Bálint|Láng Júlia|Schermann Regina|Böröcz Máté',
      4: 'Varjú Alex|Nógrádi Bence|Moon Wonjun|Talabos Attila|Bácskai Sára Luca|Sziliczei-Német Rebeka|Somodi Maja|Végi Diána Laura|Szabó Attila|Jászapáti Péter',
      5: 'Darázs Rózsa|Heidum Bernadett|Lajtos Szandra|Keszler Andrea|Huszár Erika|Kovács|Békési|Kárpáti|Sárközi|Vörös',
      6: 'Magyar Márk|Csermák|Pavlova Maria|Sviatchenko Alexei|Ignateva Mariia|Szemko Danijil|Dévai|Fehér|Gál|Horváth',
      7: 'Bíró|Balogh|Takács|Farkas|Papp|Simon|Oláh|Rácz|Juhász|Szalai'
    }
  },
  {
    id: 'kr3_hu_magyar_teniszezo_asztalitenisz',
    group: 'magyarorszag',
    topicTag: 'Sport',
    prompt: 'Ismert magyar teniszező vagy asztaliteniszező',
    hint: 'Pl. Fucsovics Márton, Babos Tímea, Klampár Tibor',
    person: true,
    wikiHints: ['Fucsovics Márton', 'Babos Tímea', 'Klampár Tibor', 'magyar teniszező'],
    enWikiHints: ['Márton Fucsovics', 'Tímea Babos', 'Tibor Klampár'],
    tiers: {
      1: 'Fucsovics Márton|Babos Tímea|Klampár Tibor|Jónyer István|Gergely Gábor|Marozsán Fábián|Bondár Anna|Udvardy Panna|Gálfi Dalma|Szávay Ágnes',
      2: 'Taróczy Balázs|Temesvári Andrea|Stollár Fanny|Piros Zsombor|Balázs Attila|Noszály Sándor|Sávolt Attila|Krocskó József|Mandula Petra|Arn Gréta',
      3: 'Czink Melinda|Nagy Adrienn|Tóth Amarissa|Valkusz Máté|Fajta Péter|Madarász Dóra|Póta Georgina|Fazekas Mária|Bálint Bernadett|Majoros Bence',
      4: 'Lakatos Tamás|Szudi Ádám|Ecseki Nándor|András Csaba|Juhász Patrik|Both Olivér|Pergel Szandra|Tóth Krisztina|Bátorfi Csilla|Wirth Gabriella',
      5: 'Barna Viktor|Szabados Miklós|Kóczián József|Sidó Ferenc|Farkas Gizella|Kóczián Éva|Berczik Zoltán|Papp|Gulyás István|Asbóth József',
      6: 'Körmöczy Zsuzsa|Szabó Éva|Kálmán|Benyik|Machán|Kiss|Varga|Tóth|Kovács|Nagy',
      7: 'Bíró|Balogh|Takács|Farkas|Simon|Oláh|Rácz|Juhász|Szalai|Molnár'
    }
  },
  {
    id: 'kr3_hu_magyar_kosarlabdas',
    group: 'magyarorszag',
    topicTag: 'Sport',
    prompt: 'Ismert magyar kosárlabdázó vagy röplabdázó',
    hint: 'Pl. Hanga Ádám, Rátgéber László',
    person: true,
    wikiHints: ['Hanga Ádám', 'magyar kosárlabdázó', 'Rátgéber László', 'magyar röplabdázó'],
    enWikiHints: ['Ádám Hanga', 'Hungarian basketball players', 'László Rátgéber'],
    tiers: {
      1: 'Hanga Ádám|Rátgéber László|Dávid Kornél|Vojvoda Dávid|Perl Zoltán|Eilingsfeld János|Keller Ákos|Golomán György|Határ Bernadett|Juhász Dorka',
      2: 'Studer Ágnes|Lelik Réka|Dubei Debóra|Goree Cyesha|Turner Yvonne|Kiss Virág|Fegyverneky Zsófia|Iványi Dalma|Németh Bernadett|Raksányi Krisztina',
      3: 'Vajda Anna|Krivacsevics Tijana|Báder Márton|Gulyás Róbert|Kálmán László|Németh István|Dénes Gábor|Tóth Norbert|Szabó Zsolt|Wittmann Krisztián',
      4: 'Ferencz Csaba|Benke Szilárd|Somogyi Ádám|Váradi Benedek|Pongó Marcell|Allen Rosco|Hopkins Mikael|Mócsán Bálint|Filipovity Márkó|Karádi',
      5: 'Dékány Bernadett|Tálas Zsuzsanna|Sándor Renáta|Liliom Rita|Szakmáry Gréta|Németh Anett|Török Kata|Kiss Gréta|Papp Orsolya|Gyimes Zsófia',
      6: 'Gergácz|Baróti Árpád|Padar Krisztián|Szabó Alpár|Nagy Péter|Gergye Roland|Dávid Csanád|Kovács Zoltán|Pádár|Veres Péter',
      7: 'Mészáros Dömötör|Koch Róbert|Kántor Sándor|Tomanóczy Tibor|Schildkraut Krisztián|Bíró|Balogh|Takács|Farkas|Simon'
    }
  },
  {
    id: 'kr3_hu_magyar_okolvivo_kuzdosport',
    group: 'magyarorszag',
    topicTag: 'Sport',
    prompt: 'Ismert magyar ökölvívó, cselgáncsozó vagy MMA-harcos',
    hint: 'Pl. Papp László, Kovács István, Csernoviczki Éva',
    person: true,
    wikiHints: ['Papp László', 'Kovács István', 'Csernoviczki Éva', 'magyar ökölvívó'],
    enWikiHints: ['László Papp', 'István Kovács boxer', 'Éva Csernoviczki'],
    tiers: {
      1: 'Papp László|Kovács István|Csernoviczki Éva|Kokó|Erdei Zsolt|Madár|Balzsay Károly|Bacskai Balázs|Hámori Luca|Kovács Antal',
      2: 'Ungvári Miklós|Tóth Krisztián|Karakas Hedvig|Joó Abigél|Pupp Réka|Özbas Szofi|Csoknyai László|Bor Barna|Cirjenics Miklós|Vég Zsombor',
      3: 'Boráros Gábor|Végh Attila|Németh Gábor|Bárdosi Sándor|Farkas|Majoros István|Lőrincz Tamás|Lőrincz Viktor|Kozák István|Bácsi Péter',
      4: 'Losonczi Dávid|Muszukajev Iszmail|Nagy Balázs|Szőke Alex|Takács István|Korpási Bálint|Vitez|Kocsis Ferenc|Növényi Norbert|Hegedűs Csaba',
      5: 'Farkas Péter|Komáromi Tibor|Repka Attila|Farkas József|Tóth Gábor|Gedó György|Kocsis Antal|Énekes István|Harangi Imre|Kovács Pál',
      6: 'Alvics Gyula|Füzesi Zoltán|Mizsei György|Béres Zoltán|Nagy Zsolt|Káté Gyula|Varga Miklós|Harcsa Zoltán|Gálos Roland|Kovács Richárd',
      7: 'Bíró|Balogh|Takács|Simon|Oláh|Rácz|Juhász|Szalai|Molnár|Varga'
    }
  },
  {
    id: 'kr3_hu_magyar_sportedzo',
    group: 'magyarorszag',
    topicTag: 'Sport',
    prompt: 'Ismert magyar edző vagy szövetségi kapitány',
    hint: 'Pl. Kemény Dénes, Marco Rossi, Shane Tusup',
    person: true,
    wikiHints: ['Kemény Dénes', 'Marco Rossi', 'magyar edző', 'szövetségi kapitány'],
    enWikiHints: ['Dénes Kemény', 'Marco Rossi manager', 'Hungarian coaches'],
    tiers: {
      1: 'Kemény Dénes|Marco Rossi|Shane Tusup|Sebes Gusztáv|Guttmann Béla|Mocsai Lajos|Benedek Tibor|Varga Zsolt|Golovin Vlagyimir|Chema Rodríguez',
      2: 'Storck Bernd|Dárdai Pál|Egervári Sándor|Lothar Matthäus|Bozsik Péter|Várhidi Péter|Mezey György|Bicskei Bertalan|Verebes József|Gellei Imre',
      3: 'Märcz Tamás|Bíró Attila|Mihók Attila|Cseh Sándor|Faragó Tamás|Széchy Tamás|Kiss László|Turi György|Sós Csaba|Plagányi Zsolt',
      4: 'Hargitay András|Szabó József|Nagy József|Kovácshegyi Ferenc|Pálóczi|Fábián László|Martinek János|Balczó András|Rátgéber László|Ivkovic Stojan',
      5: 'Gasper Okorn|Ambros Martín|Per Johansson|Juan Carlos Pastor|Ljubomir Vranjes|Xavi Sabaté|Xavier Pascual|Momir Ilić|Danyi Gábor|Elek Gábor',
      6: 'Németh András|Zdravko Zovko|Skaliczki László|Csoknyai István|Sinka|Pálmai|Kárpáti György|Gyarmati Dezső|Rajki Béla|Laky Károly',
      7: 'Mészöly Kálmán|Lakat Károly|Illovszky Rudolf|Baróti Lajos|Bukovi Márton|Mándi Gyula|Kalocsay Géza|Solti|Czeizler|Kovács István'
    }
  },
  {
    id: 'kr3_hu_magyar_sportesemeny',
    group: 'magyarorszag',
    topicTag: 'Sport',
    prompt: 'Magyarországon megrendezett nagy sportesemény vagy bajnokság',
    hint: 'Pl. Magyar Nagydíj, Ultrabalaton, NB I',
    person: false,
    wikiHints: ['Magyar Nagydíj', 'Ultrabalaton', 'NB I', 'sportesemény Magyarországon'],
    enWikiHints: ['Hungarian Grand Prix', 'Nemzeti Bajnokság I', '2023 World Athletics Championships'],
    tiers: {
      1: 'Magyar Nagydíj|Ultrabalaton|NB I|Tour de Hongrie|Kékszalag|Budapest Maraton|Magyar Kupa|2023-as atlétikai világbajnokság|2022-es vizes világbajnokság|2017-es vizes világbajnokság',
      2: 'Vivicittá|Balaton-átúszás|Kézilabda Eb 2022|Gyulai István Memorial|Fehérvár AV19|OB I|TippmixPro|Magyar Derby|Kincsem Park|Bábolna',
      3: 'Supermoto|Kamion Eb|Hungaroring Classic|Magyar Rali|Mecsek Rallye|Eger Rallye|Miskolc Rallye|Salgó Rallye|Veszprém Rallye|Balatonfüredi vitorlás hét',
      4: 'Fehér Szalag|Pünkösd Kupa|Balaton Maraton|Félmaraton|Wizz Air Budapest Félmaraton|Spar Budapest Maraton|Kinizsi Százas|Gerecse 50|Mátrabérc|Piros 85',
      5: 'Börzsöny 50|Kéktúra|Országos Kéktúra|Balaton-felvidéki|Sárközi|Hortobágyi|Tiszai|Dunai|Siófoki|Szegedi',
      6: 'Magyar Asztalitenisz Open|Magyar Tollaslabda Open|Magyar Vívó Világkupa|Gerevich-Kovács-Kárpáti|WestEnd Grand Prix|Szolnoki|Debreceni|Pécsi|Győri|Miskolci',
      7: 'Magyar Tenisz Bajnokság|Magyar Úszó Bajnokság|Magyar Atlétikai Bajnokság|Magyar Torna Bajnokság|Magyar Birkózó Bajnokság|Magyar Cselgáncs Bajnokság|Magyar Ökölvívó Bajnokság|Magyar Súlyemelő Bajnokság|Magyar Kajak-Kenu Bajnokság|Magyar Evezős Bajnokság'
    }
  },
  {
    id: 'kr3_hu_magyar_olimpiai_helyszin',
    group: 'magyarorszag',
    topicTag: 'Sport',
    prompt: 'Magyarországi sportcsarnok, uszoda vagy versenypálya',
    hint: 'Pl. Duna Aréna, Hungaroring, MVM Dome',
    person: false,
    wikiHints: ['Duna Aréna', 'Hungaroring', 'MVM Dome', 'Puskás Aréna'],
    enWikiHints: ['Duna Aréna', 'Hungaroring', 'Puskás Aréna'],
    tiers: {
      1: 'Duna Aréna|Hungaroring|MVM Dome|Puskás Aréna|Papp László Budapest Sportaréna|Groupama Aréna|Nemzeti Atlétikai Központ|Hajós Alfréd Nemzeti Sportuszoda|SYMA csarnok|BOK csarnok',
      2: 'Pick Aréna|Veszprém Aréna|Audi Aréna Győr|Főnix Aréna|Debreceni Főnix|Nagyerdei Stadion|MOL Aréna Sóstó|Pancho Aréna|DVTK Stadion|Hidegkuti Nándor Stadion',
      3: 'Szusza Ferenc Stadion|Bozsik Aréna|Illovszky Rudolf Stadion|ETO Park|Szent Gellért Fórum|Haladás Sportkomplexum|ZTE Aréna|Balatonfüredi|Szegedi Tiszavirág|Hódmezővásárhelyi uszoda',
      4: 'Komjádi Béla Sportuszoda|Császár-Komjádi|BVSC uszoda|Tüskeuszoda|Tüskecsarnok|Ludovika Aréna|Magyar Kézilabda|Budaörsi|Érd Aréna|Tatabányai Multifunkcionális',
      5: 'Kaposvár Aréna|Pécsi Lauber Dezső|Soproni Aréna|Szombathelyi Aréna Savaria|Kőszegi|Békéscsabai|Kecskeméti Messzi István|Szolnoki Tiszaligeti|Nyíregyházi Continental|Miskolci DVTK Aréna',
      6: 'Gellért-hegyi|Margitszigeti Atlétikai Centrum|Kincsem Park|Nemzeti Lovarda|Máriapócsi Rabócsiring|Kakucsring|Euroring|Pannónia-ring|Szilvásváradi Lipicai Lovasközpont|Bábolnai',
      7: 'Balaton Park Circuit|Maty-éri evezőspálya|Velencei-tavi|Sukorói|Győri Olimpiai Sportpark|Debreceni Sportuszoda|Egri Bitskey Aladár|Miskolci Kemény Dénes|Pécsi Hullámfürdő|Szegedi Sportuszoda'
    }
  },
  {
    id: 'kr3_hu_magyar_bajnok_csapat',
    group: 'magyarorszag',
    topicTag: 'Sport',
    prompt: 'Magyar kézilabda-, vízilabda- vagy kosárlabdacsapat',
    hint: 'Pl. Győri Audi ETO, Szeged, FTC-Telekom',
    person: false,
    wikiHints: ['Győri Audi ETO KC', 'OTP Bank-Pick Szeged', 'FTC-Telekom', 'Veszprém'],
    enWikiHints: ['Győri Audi ETO KC', 'SC Pick Szeged', 'Veszprém KC'],
    tiers: {
      1: 'Győri Audi ETO|OTP Bank-Pick Szeged|FTC-Telekom|Telekom Veszprém|Falco KC Szombathely|Sopron Basket|DVTK Hun-Therm|DVSC Schaeffler|Tatabánya|Balatonfüred',
      2: 'VasasPlaket|Szolnoki Dózsa|OSC Újbuda|UVSE|Eger|BVSC-Zugló|Honvéd|Debrecen|Szekszárd|Pécs',
      3: 'KSC Szekszárd|PEAC-Pécs|TFSE-MTK|UNI Győr|BKG|Szolnoki Olajbányász|Alba Fehérvár|Atomerőmű SE|Körmend|ZTE KK',
      4: 'Soproni KC|DEAC|Kaposvári KK|NKA Universitas Pécs|Kecskemét|Oroszlány|Honvéd Kosárlabda|Szeged-Csanád|Csurgói KK|Komlói Bányász',
      5: 'Gyöngyösi KK|Budakalász|NEKA|Dabas|Eger SBS|Mezőkövesd|Váci NKSE|Mosonmagyaróvár|Kisvárda|Budaörs',
      6: 'Alba Fehérvár KC|Békéscsabai Előre|Siófok KC|MTK Budapest|Vasas SC|Érd|Dunaújvárosi Kohász|Szombathelyi KKA|Kozármisleny|Cegléd',
      7: 'Ózdi KC|Borsod|Szigetszentmiklós|Vecsés|Veszprémi KKFT|Győri ETO-UNI|Tata|Révfülöp|Szentgotthárd|Sárvár'
    }
  },
  {
    id: 'kr3_hu_magyar_focista_aranycsapat',
    group: 'magyarorszag',
    topicTag: 'Sport',
    prompt: 'Az Aranycsapat tagja vagy klasszikus magyar labdarúgó',
    hint: 'Pl. Puskás Ferenc, Hidegkuti Nándor, Kocsis Sándor',
    person: true,
    wikiHints: ['Aranycsapat', 'Puskás Ferenc', 'Hidegkuti Nándor', 'Kocsis Sándor'],
    enWikiHints: ['Golden Team', 'Ferenc Puskás', 'Sándor Kocsis'],
    tiers: {
      1: 'Puskás Ferenc|Hidegkuti Nándor|Kocsis Sándor|Czibor Zoltán|Bozsik József|Grosics Gyula|Albert Flórián|Buzánszky Jenő|Lóránt Gyula|Lantos Mihály',
      2: 'Zakariás József|Budai László|Tóth Mihály|Palotás Péter|Tóth József|Czibor|Gellér Sándor|Kárpáti Béla|Szojka Ferenc|Kovács Imre',
      3: 'Kubala László|Tichy Lajos|Farkas János|Bene Ferenc|Mészöly Kálmán|Göröcs János|Sándor Károly|Csikar|Nyilasi Tibor|Törőcsik András',
      4: 'Détári Lajos|Kiprich József|Esterházy Márton|Kovács Kálmán|Garaba Imre|Kardos József|Nagy Antal|Bognár György|Sallai Sándor|Varga József',
      5: 'Kiprich|Fazekas László|Kozma István|Kű Lajos|Páncsics Miklós|Szűcs Lajos|Rákosi Gyula|Varga Zoltán|Szentmihályi Antal|Mátrai Sándor',
      6: 'Sárosi György|Zsengellér Gyula|Titkos Pál|Schlosser Imre|Orth György|Szabó Gábor|Kohut Vilmos|Toldi Géza|Sárosi Béla|Lázár Gyula',
      7: 'Bíró Sándor|Korányi Lajos|Szűcs György|Turay József|Szabó|Vincze Jenő|Bíró|Kovács|Mészáros|Takács'
    }
  },
  {
    id: 'kr3_hu_magyar_mai_focista',
    group: 'magyarorszag',
    topicTag: 'Sport',
    prompt: 'Napjaink ismert magyar válogatott labdarúgója',
    hint: 'Pl. Szoboszlai Dominik, Sallai Roland, Orbán Willi',
    person: true,
    wikiHints: ['magyar labdarúgó-válogatott', 'Szoboszlai Dominik', 'Sallai Roland', 'Orbán Willi'],
    enWikiHints: ['Dominik Szoboszlai', 'Roland Sallai', 'Hungary national football team'],
    tiers: {
      1: 'Szoboszlai Dominik|Sallai Roland|Orbán Willi|Gulácsi Péter|Dibusz Dénes|Varga Barnabás|Kerkez Milos|Schäfer András|Nagy Ádám|Szalai Attila',
      2: 'Ádám Martin|Gazdag Dániel|Nego Loïc|Bolla Bendegúz|Fiola Attila|Lang Ádám|Botka Endre|Styles Callum|Kleinheisler László|Csoboth Kevin',
      3: 'Dárdai Márton|Balogh Botond|Nagy Zsolt|Szappanos Péter|Tóth Balázs|Kata Mihály|Nikitscher Tamás|Horváth Krisztofer|Vancsa Zalán|Lisztes Krisztián',
      4: 'Tóth Alex|Dárdai Bence|Szűcs Kornél|Gera Dániel|Schön Szabolcs|Mocsi Attila|Osváth Attila|Csongvai Áron|Baráth Péter|Vécsei Bálint',
      5: 'Kalmár Zsolt|Szalai Ádám|Nikolics Nemanja|Dzsudzsák Balázs|Király Gábor|Gera Zoltán|Juhász Roland|Kádár Tamás|Elek Ákos|Lovrencsics Gergő',
      6: 'Böde Dániel|Priskin Tamás|Stieber Zoltán|Pátkai Máté|Holender Filip|Hahn János|Németh Krisztián|Bese Barnabás|Korpás|Sallói Dániel',
      7: 'Varga Kevin|Sigér Dávid|Hangya Szilveszter|Kecskés Ákos|Tamás Márk|Bogdán Ádám|Kovácsik Ádám|Megh|Bódog|Pintér'
    }
  }
);
