window.MEDDIG_CATEGORIES = window.MEDDIG_CATEGORIES || [];
window.MEDDIG_CATEGORIES.push(
  {
    id: 'kr3_hu_termeszetvedelmi_terulet',
    group: 'magyarorszag',
    topicTag: 'Földrajz',
    prompt: 'Magyarországi tájvédelmi körzet vagy természetvédelmi terület',
    hint: 'Pl. Tihanyi-félsziget, Zempléni TK',
    person: false,
    wikiHints: [
      'Magyarországi tájvédelmi körzetek listája',
      'Magyarország nemzeti parkjai',
      'Természetvédelmi terület Magyarországon',
      'Védett természeti értékek Magyarországon'
    ],
    enWikiHints: [
      'Protected areas of Hungary',
      'Landscape protection areas of Hungary',
      'National parks of Hungary'
    ],
    tiers: {
      1: 'Tihanyi-félsziget|Zempléni Tájvédelmi Körzet|Pilis|Hortobágy|Badacsony|Káli-medence|Szentgyörgy-hegy|Normafa|Gellért-hegy|Sas-hegy',
      2: 'Mátrai Tájvédelmi Körzet|Börzsöny|Budai Tájvédelmi Körzet|Mecsek|Kelet-Mecsek|Nyugat-Mecsek|Pannonhalmi Tájvédelmi Körzet|Szigetközi Tájvédelmi Körzet|Őrség|Somló',
      3: 'Dél-Mezőföldi Tájvédelmi Körzet|Kiskunság|Kiskunsági Tájvédelmi Körzet|Hajdúsági Tájvédelmi Körzet|Borsodi Mezőség|Körösvölgy|Gerecse|Vértes|Velencei-tó|Kis-Balaton',
      4: 'Borosjenői-erdő|Jósvafő|Aggteleki-karszt|Szatmár-Beregi Tájvédelmi Körzet|Bereg|Gemenci-erdő|Zselici Tájvédelmi Körzet|Villányi-hegység|Szarsomlyó|Tatai Öreg-tó',
      5: 'Karancs-Medves|Cserhát|Hollókői Tájvédelmi Körzet|Ócsai Tájvédelmi Körzet|Tápió-Hajta Vidéke|Gönyűi-homokvidék|Fertő-Hanság|Hanság|Sződligeti-láprét|Fóti-Somlyó',
      6: 'Mártélyi Tájvédelmi Körzet|Körös-éri Tájvédelmi Körzet|Pusztaszeri Tájvédelmi Körzet|Kardoskúti Fehértó|Biharugrai-halastavak|Dévaványai-Ecsegi puszták|Cikola-sziget|Lázbérci Tájvédelmi Körzet|Putnoki-dombság|Hevesi Füves Puszták',
      7: 'Bükk-fennsík|Bél-kő|Csővári-szirt|Nagy-Szénás|Jókai-kert|Pál-völgyi-barlang|Szemlő-hegyi-barlang|Ság-hegy|Boronka-melléki Tájvédelmi Körzet|Maros-ártér'
    }
  },
  {
    id: 'kr3_hu_budapesti_villamos_busz',
    group: 'magyarorszag',
    topicTag: 'Közlekedés',
    prompt: 'Budapesti villamos-, busz-, troli- vagy HÉV-megálló',
    hint: 'Pl. Moszkva tér, Astoria, Batthyány tér',
    person: false,
    wikiHints: [
      'Budapest villamoshálózata',
      'Budapesti HÉV-vonalak',
      'Budapest tömegközlekedése',
      'Budapest trolibuszhálózata'
    ],
    enWikiHints: [
      'Public transport in Budapest',
      'Trams in Budapest',
      'Budapest HÉV'
    ],
    tiers: {
      1: 'Moszkva tér|Astoria|Batthyány tér|Blaha Lujza tér|Deák Ferenc tér|Nyugati pályaudvar|Keleti pályaudvar|Déli pályaudvar|Széll Kálmán tér|Oktogon',
      2: 'Boráros tér|Móricz Zsigmond körtér|Kálvin tér|Ferenciek tere|Corvin-negyed|Jászai Mari tér|Margit híd|Óbuda|Újpest-központ|Kőbánya-Kispest',
      3: 'Örs vezér tere|Puskás Ferenc Stadion|Hősök tere|Kodály körönd|Bajcsy-Zsilinszky út|Rákóczi tér|Szent Gellért tér|Kosztolányi Dezső tér|Újbuda-központ|Bocskai út',
      4: 'Fővám tér|Petőfi híd|Közvágóhíd|Csillaghegy|Békásmegyer|Csepel|Gödöllő|Szentendre|Ráckeve|Kálmán Imre utca',
      5: 'Bosnyák tér|Mexikói út|Zugló|Kőbánya alsó|Kelenföld vasútállomás|Bikás park|Etele tér|Fehérvári út|Savoya Park|Nagytétény',
      6: 'Mester utca|Haller utca|Vágóhíd|Népliget|Ecseri út|Pöttyös utca|Határ út|Szent István körút|Mechwart liget|Széna tér',
      7: 'Budaörsi út|Apor Vilmos tér|Bah-csomópont|Hűvösvölgy|Budagyöngye|Zuhatag sor|Csörsz utca|Mom Park|Árpád híd|Göncz Árpád városközpont'
    }
  },
  {
    id: 'kr3_hu_balatoni_strand',
    group: 'magyarorszag',
    topicTag: 'Turizmus',
    prompt: 'Balatoni strand, kikötő vagy parti sétány',
    hint: 'Pl. Tagore sétány, Siófoki Nagystrand',
    person: false,
    wikiHints: [
      'Balatoni strandok',
      'Balatoni kikötők',
      'Balaton turizmusa',
      'Balaton-part sétányai'
    ],
    enWikiHints: [
      'Lake Balaton',
      'Beaches of Lake Balaton',
      'Ports of Lake Balaton'
    ],
    tiers: {
      1: 'Tagore sétány|Siófoki Nagystrand|Balatonfüredi kikötő|Tihanyi rév|Keszthelyi Városi Strand|Balatonlellei Napfény strand|Fonyódi kikötő|Zamárdi szabadstrand|Balatonalmádi Wesselényi strand|Alsóörsi strand',
      2: 'Csopaki strand|Révfülöpi kikötő|Badacsonyi kikötő|Balatonboglári Platán strand|Balatonföldvári kikötő|Siófoki kikötő|Keszthelyi kikötő|Balatonkenesei Vak Bottyán strand|Balatonakali strand|Zánkai strand',
      3: 'Esterházy strand|Kisfaludy strand|Aranypart|Ezüstpart|Kvassay sétány|Szent István sétány|Gyenesdiási Játékstrand|Vonyarcvashegyi Lido strand|Balatongyöröki strand|Keszthelyi Helikon strand',
      4: 'Balatonszárszói strand|Balatonszemesi élményfürdő|Szántódi rév|Tihanyi Gödrösi szabadstrand|Tihanyi Sajkodi strand|Szigligeti strand|Ábrahámhegyi strand|Balatonrendesi strand|Balatonszepezdi strand|Fövenyesi strand',
      5: 'Balatonudvari strand|Örvényesi szabadstrand|Paloznaki strand|Balatonfűzfői Fövenyfürdő|Tobruk strand|Balatonvilágosi strand|Siófoki Újhelyi strand|Balatonszabadi strand|Kőröshegyi kikötő|Balatonfenyvesi Nagy Strand',
      6: 'Balatonmáriafürdői központi strand|Balatonberényi strand|Fenékpuszta|Balatonszentgyörgy|Keszthelyi Libás strand|Vonyarcvashegyi kikötő|Balatongyöröki kikötő|Badacsonytomaji strand|Badacsonyörsi strand|Révfülöpi Császtai strand',
      7: 'Balatonboglári kikötő|Balatonlellei kikötő|Balatonföldvári Keleti strand|Balatonföldvári Nyugati strand|Zamárdi Bácskai utcai strand|Siófoki Sóstói strand|Balatonfüredi Brázay strand|Tihanyi Napsugár strand|Csopaki kikötő|Alsóörsi kikötő'
    }
  },
  {
    id: 'kr3_hu_dunai_telepules',
    group: 'magyarorszag',
    topicTag: 'Földrajz',
    prompt: 'A Duna magyarországi szakaszán fekvő település',
    hint: 'Pl. Szentendre, Esztergom, Baja',
    person: false,
    wikiHints: [
      'A Duna magyarországi szakasza',
      'Dunakanyar települései',
      'Duna menti városok Magyarországon',
      'Szigetköz települései'
    ],
    enWikiHints: [
      'Danube in Hungary',
      'Danube Bend',
      'Towns along the Danube in Hungary'
    ],
    tiers: {
      1: 'Budapest|Szentendre|Esztergom|Baja|Visegrád|Vác|Mohács|Komárom|Győr|Dunaújváros',
      2: 'Dunakeszi|Szigetszentmiklós|Paks|Kalocsa|Dunaföldvár|Nagymaros|Zebegény|Kisoroszi|Tahitótfalu|Leányfalu',
      3: 'Százhalombatta|Érd|Ráckeve|Szigetbecse|Szob|Göd|Dunabogdány|Pilismarót|Lábatlan|Nyergesújfalu',
      4: 'Gönyű|Ács|Almásfüzitő|Dunaszentmiklós|Süttő|Tát|Tokod|Dunakiliti|Rajka|Mosonmagyaróvár',
      5: 'Bátaszék|Báta|Dunaszekcső|Bár|Harta|Solt|Apostag|Dunaegyháza|Kunszentmiklós|Tass',
      6: 'Szigetújfalu|Makád|Lórév|Adony|Ercsi|Kulcs|Rácalmás|Baracs|Kisapostag|Bölcske',
      7: 'Madocsa|Fadd|Tolna|Őcsény|Sárpilis|Verőce|Sződliget|Pócsmegyer|Szigetmonostor|Horány'
    }
  },
  {
    id: 'kr3_hu_tiszai_telepules',
    group: 'magyarorszag',
    topicTag: 'Földrajz',
    prompt: 'A Tisza mentén fekvő magyarországi település',
    hint: 'Pl. Tokaj, Szolnok, Csongrád',
    person: false,
    wikiHints: [
      'A Tisza magyarországi szakasza',
      'Tisza menti városok',
      'Tisza-tó települései',
      'Felső-Tisza települései'
    ],
    enWikiHints: [
      'Tisza River',
      'Lake Tisza',
      'Towns along the Tisza'
    ],
    tiers: {
      1: 'Szeged|Szolnok|Tokaj|Csongrád|Tiszafüred|Tiszakécske|Szentes|Vásárosnamény|Záhony|Algyő',
      2: 'Kisköre|Abádszalók|Poroszló|Sarud|Tiszanána|Tiszakeszi|Tiszacsege|Tiszalök|Rakamaz|Tiszavasvári',
      3: 'Tiszabecs|Milota|Tiszakóród|Tarpai|Gergelyiugornya|Jánd|Cigánd|Tiszakarád|Bodrogkeresztúr|Bodrogkisfalud',
      4: 'Tiszaladány|Tiszatardos|Tiszapalkonya|Tiszaujváros|Tiszadob|Tiszadada|Tiszabura|Tiszaderzs|Tiszaföldvár|Martfű',
      5: 'Mindszent|Mámas|Ópusztaszer|Tömörkény|Csanytelek|Felgyő|Tiszasas|Tiszaug|Tiszajenő|Vezseny',
      6: 'Tiszavárkony|Rákóczifalva|Rákócziújfalu|Kengyel|Nagykörű|Kőtelek|Hunyadfalva|Pély|Tiszasüly|Fegyvernek',
      7: 'Tiszabercel|Balsa|Gávavencsellő|Paszab|Ibrány|Nagyhalász|Dombrád|Tiszatelek|Tuzsér|Mándok'
    }
  },
  {
    id: 'kr3_hu_nyugat_dunantuli_hely',
    group: 'magyarorszag',
    topicTag: 'Földrajz',
    prompt: 'Nyugat-dunántúli város, falu vagy nevezetes hely',
    hint: 'Pl. Sopron, Kőszeg, Őrség',
    person: false,
    wikiHints: [
      'Nyugat-Dunántúl települései',
      'Győr-Moson-Sopron vármegye',
      'Vas vármegye',
      'Zala vármegye'
    ],
    enWikiHints: [
      'Western Transdanubia',
      'Sopron',
      'Kőszeg'
    ],
    tiers: {
      1: 'Sopron|Győr|Szombathely|Kőszeg|Zalaegerszeg|Keszthely|Mosonmagyaróvár|Hévíz|Sárvár|Bük',
      2: 'Őrség|Fertőd|Nagycenk|Celldömölk|Szentgotthárd|Körmend|Lenti|Nagykanizsa|Kapuvár|Csorna',
      3: 'Pannonhalma|Tét|Jánossomorja|Hegyeshalom|Fertőrákos|Balf|Velem|Bozsok|Kőszegdoroszló|Őriszentpéter',
      4: 'Pankasz|Szalafő|Kercaszomor|Magyarszombatfa|Gödörháza|Velemér|Zalakaros|Kehidakustány|Letenye|Lendva',
      5: 'Vasvár|Répcelak|Csepreg|Vép|Ják|Rábafüzes|Ikervár|Szeleste|Sitke|Zalaszentgrót',
      6: 'Pacsa|Gelse|Becsehely|Zalalövő|Csesztreg|Dobronhegy|Lébény|Győrszemere|Győrújbarát|Gönyű',
      7: 'Bőny|Abda|Öttevény|Hédervár|Halászi|Dunakiliti|Rajka|Bezenye|Fertőszentmiklós|Pinnye'
    }
  },
  {
    id: 'kr3_hu_del_dunantuli_hely',
    group: 'magyarorszag',
    topicTag: 'Földrajz',
    prompt: 'Dél-dunántúli város, falu vagy nevezetes hely',
    hint: 'Pl. Pécs, Kaposvár, Villány',
    person: false,
    wikiHints: [
      'Dél-Dunántúl települései',
      'Baranya vármegye',
      'Somogy vármegye',
      'Tolna vármegye'
    ],
    enWikiHints: [
      'Southern Transdanubia',
      'Pécs',
      'Baranya County'
    ],
    tiers: {
      1: 'Pécs|Kaposvár|Szekszárd|Villány|Siófok|Harkány|Siklós|Orfű|Abaliget|Mohács',
      2: 'Komló|Bonyhád|Dombóvár|Paks|Tolna|Tamási|Marcali|Barcs|Nagyatád|Szigetvár',
      3: 'Pécsvárad|Bóly|Máriagyűd|Nagyharsány|Szarsomlyó|Óbánya|Kisújbánya|Zengővárkony|Hosszúhetény|Mecseknádasd',
      4: 'Bikal|Magyaregregy|Mánfa|Kővágószőlős|Szentlőrinc|Sellye|Bükkösd|Drávaszabolcs|Gordisa|Kisharsány',
      5: 'Villánykövesd|Palkonya|Kórós|Vajszló|Csurgó|Fonyód|Balatonboglár|Balatonlelle|Zamárdi|Tab',
      6: 'Lengyeltóti|Kadarkút|Igal|Böhönye|Segesd|Somogyszob|Kaposmérő|Taszár|Dunaföldvár|Simontornya',
      7: 'Bátaszék|Báta|Sárpilis|Decs|Őcsény|Várdomb|Alsónyék|Kakasd|Hőgyész|Gyarok'
    }
  },
  {
    id: 'kr3_hu_eszak_alfoldi_hely',
    group: 'magyarorszag',
    topicTag: 'Földrajz',
    prompt: 'Észak-alföldi város, falu vagy nevezetes hely',
    hint: 'Pl. Debrecen, Nyíregyháza, Hortobágy',
    person: false,
    wikiHints: [
      'Észak-Alföld települései',
      'Hajdú-Bihar vármegye',
      'Szabolcs-Szatmár-Bereg vármegye',
      'Jász-Nagykun-Szolnok vármegye'
    ],
    enWikiHints: [
      'Northern Great Plain',
      'Debrecen',
      'Hortobágy'
    ],
    tiers: {
      1: 'Debrecen|Nyíregyháza|Szolnok|Hortobágy|Hajdúszoboszló|Mátészalka|Kisvárda|Karcag|Jászberény|Tiszafüred',
      2: 'Hajdúböszörmény|Hajdúnánás|Balmazújváros|Berettyóújfalu|Püspökladány|Nádudvar|Törökszentmiklós|Mezőtúr|Kisújszállás|Kunhegyes',
      3: 'Nyírbátor|Fehérgyarmat|Vásárosnamény|Záhony|Tiszavasvári|Nagykálló|Ibrány|Újfehértó|Tiszalök|Rakamaz',
      4: 'Hajdúdorog|Hajdúhadház|Téglás|Derecske|Létavértes|Komádi|Polgár|Kaba|Biharkeresztes|Nyíradony',
      5: 'Jászapáti|Jászárokszállás|Jászfényszaru|Újszász|Szajol|Fegyvernek|Tiszaföldvár|Martfű|Kunszentmárton|Kenderes',
      6: 'Mándok|Baktalórántháza|Csenger|Tiszabecs|Tarpa|Szatmárcseke|Túristvándi|Kölcse|Tákos|Csaroda',
      7: 'Beregdaróc|Lónya|Jánd|Gergelyiugornya|Milota|Panyola|Nagyecsed|Tyukod|Porcsalma|Csengersima'
    }
  },
  {
    id: 'kr3_hu_del_alfoldi_hely',
    group: 'magyarorszag',
    topicTag: 'Földrajz',
    prompt: 'Dél-alföldi város, falu vagy nevezetes hely',
    hint: 'Pl. Szeged, Kecskemét, Békéscsaba',
    person: false,
    wikiHints: [
      'Dél-Alföld települései',
      'Csongrád-Csanád vármegye',
      'Bács-Kiskun vármegye',
      'Békés vármegye'
    ],
    enWikiHints: [
      'Southern Great Plain',
      'Szeged',
      'Kecskemét'
    ],
    tiers: {
      1: 'Szeged|Kecskemét|Békéscsaba|Gyula|Hódmezővásárhely|Makó|Orosháza|Szentes|Baja|Kalocsa',
      2: 'Kiskunfélegyháza|Kiskunhalas|Kiskőrös|Kiskunmajsa|Lajosmizse|Tiszakécske|Csongrád|Ópusztaszer|Szarvas|Békés',
      3: 'Mezőkovácsháza|Battonya|Mezőberény|Gyomaendrőd|Sarkad|Szeghalom|Vésztő|Dévaványa|Mórahalom|Röszke',
      4: 'Algyő|Mindszent|Kistelek|Sándorfalva|Deszk|Szőreg|Újszeged|Kiszombor|Földeák|Apátfalva',
      5: 'Soltvadkert|Kecel|Jánoshalma|Bácsalmás|Izsák|Bugac|Jakabszállás|Orgovány|Fülöpszállás|Szabadszállás',
      6: 'Kunszentmiklós|Dunavecse|Solt|Harta|Hajós|Császártöltés|Vaskút|Gara|Bátmonostor|Hercegszántó',
      7: 'Tótkomlós|Csorvás|Kondoros|Kardoskút|Pusztaföldvár|Medgyesegyháza|Elek|Kétegyháza|Doboz|Békésszentandrás'
    }
  },
  {
    id: 'kr3_hu_buda_hegyek_hely',
    group: 'magyarorszag',
    topicTag: 'Földrajz',
    prompt: 'A Budai-hegységben vagy Pilisben található hely, csúcs vagy kirándulóhely',
    hint: 'Pl. Normafa, Dobogókő, Hármashatár-hegy',
    person: false,
    wikiHints: [
      'Budai-hegység',
      'Pilis hegység',
      'Budapesti kirándulóhelyek',
      'Visegrádi-hegység'
    ],
    enWikiHints: [
      'Buda Hills',
      'Pilis Mountains',
      'Normafa'
    ],
    tiers: {
      1: 'Normafa|Dobogókő|Hármashatár-hegy|János-hegy|Erzsébet-kilátó|Gellért-hegy|Sas-hegy|Rám-szakadék|Prédikálószék|Zugliget',
      2: 'Csillebérc|Makkosmária|Hűvösvölgy|Széchenyi-hegy|Svábhegy|Gugger-hegy|Ferenc-hegy|Kiscelli-fennsík|Pilis-tető|Nagy-Szénás',
      3: 'Kevély-nyereg|Nagy-Kevély|Pilisszentkereszt|Pilisszentlászló|Pilisszántó|Pilisszentiván|Pilisvörösvár|Solymár|Nagykovácsi|Budakeszi',
      4: 'Telki|Páty|Biatorbágy|Budaörs|Törökbálint|Csobánka|Pomáz|Üröm|Budakalász|Szentendre',
      5: 'Dömös|Visegrád|Vadálló-kövek|Apátkúti-völgy|Ördögmalom-vízesés|Holdvilág-árok|Lajosforrás|Dera-szurdok|Szurdok-völgy|Oszoly-csúcs',
      6: 'Árpád-kilátó|Kaán Károly-kilátó|Makovecz Imre-kilátó|Csergezán Pál-kilátó|Nagy-Kopasz|Nagy-Hárs-hegy|Kis-Hárs-hegy|Hárs-hegyi-körút|Fenyőgyöngye|Guckler Károly-út',
      7: 'Tündér-szikla|Bátori-barlang|Ördög-árok|Remete-szurdok|Remete-barlang|Kossuth-kilátó|Boldog Özséb-kilátó|Klastrompuszta|Sztaravoda|Pilis-nyereg'
    }
  },
  {
    id: 'kr3_hu_matra_bukk_hely',
    group: 'magyarorszag',
    topicTag: 'Földrajz',
    prompt: 'A Mátrában vagy a Bükkben található hely vagy település',
    hint: 'Pl. Kékestető, Lillafüred, Mátrafüred',
    person: false,
    wikiHints: [
      'Mátra',
      'Bükk-hegység',
      'Bükki Nemzeti Park',
      'Mátrai települések'
    ],
    enWikiHints: [
      'Mátra',
      'Bükk Mountains',
      'Lillafüred'
    ],
    tiers: {
      1: 'Kékestető|Lillafüred|Mátrafüred|Mátraháza|Galyatető|Szilvásvárad|Szalajka-völgy|Bánkút|Miskolctapolca|Eger',
      2: 'Parád|Parádsasvár|Parádfürdő|Recsk|Sirok|Gyöngyös|Pásztó|Szentdomonkos|Bélapátfalva|Felsőtárkány',
      3: 'Noszvaj|Bükkzsérc|Cserépfalu|Bükkszentkereszt|Répáshuta|Ómassa|Hámori-tó|Szinva-vízesés|Fátyol-vízesés|Istállós-kő',
      4: 'Bél-kő|Bükk-fennsík|Nagy-Mező|Tar-kő|Cserepes-kő|Olasz-kapu|Szarvaskő|Egerszalók|Demjén|Bogács',
      5: 'Kács|Bükkábrány|Sály|Tard|Mátraszentimre|Mátraszentistván|Mátraszentlászló|Fallóskút|Bagolyirtás|Sástó',
      6: 'Kozárd|Sámsonháza|Tar|Mátraverebély|Szentkút|Bátonyterenye|Kisnána|Domoszló|Markaz|Abasár',
      7: 'Visonta|Tarnaörs|Bükkszék|Pétervására|Erdőkövesd|Váraszó|Istenmezeje|Mátraderecske|Bodony|Kisfüzes'
    }
  },
  {
    id: 'kr3_hu_mecsek_bakony_hely',
    group: 'magyarorszag',
    topicTag: 'Földrajz',
    prompt: 'A Mecsekben vagy a Bakonyban található hely vagy település',
    hint: 'Pl. Zirc, Csesznek, Orfű',
    person: false,
    wikiHints: [
      'Mecsek',
      'Bakony',
      'Kelet-Mecsek',
      'Magas-Bakony'
    ],
    enWikiHints: [
      'Mecsek',
      'Bakony',
      'Zirc'
    ],
    tiers: {
      1: 'Zirc|Csesznek|Orfű|Pécs|Abaliget|Zengő|Misina|Veszprém|Bakonybél|Tapolca',
      2: 'Cuha-völgy|Vinyé|Eplény|Pannonhalma|Herend|Ajka|Pápa|Sümeg|Nagyvázsony|Várpalota',
      3: 'Hosszúhetény|Mecseknádasd|Óbánya|Kisújbánya|Zengővárkony|Pécsvárad|Mánfa|Magyaregregy|Máré-vár|Zobákpuszta',
      4: 'Kárász|Vékény|Komló|Sikonda|Kővágószőlős|Jakab-hegy|Babás-szerkövek|Éger-völgy|Tubes|TV-torony',
      5: 'Dömörkapu|Tettye|Mandulás|Remeterét|Árpádtető|Lapis|Farkasgyepű|Városlőd|Szentgál|Úrkút',
      6: 'Kislőd|Sobri Jóska|Borzavár|Porva|Olaszfalu|Lókút|Hárskút|Bánd|Márkó|Csetény',
      7: 'Bakonycsernye|Bakonyszentlászló|Bakonyszentkirály|Bakonykoppány|Bakonyszombathely|Bakonynána|Dudari|Tés|Jásd|Isztimér'
    }
  },
  {
    id: 'kr3_hu_magyar_korhaz',
    group: 'magyarorszag',
    topicTag: 'Intézmény',
    prompt: 'Magyarországi kórház, klinika vagy egészségügyi intézmény',
    hint: 'Pl. Semmelweis Klinika, Szent János Kórház',
    person: false,
    wikiHints: [
      'Magyarországi kórházak listája',
      'Budapesti kórházak',
      'Semmelweis Egyetem klinikái',
      'Egészségügyi intézmények Magyarországon'
    ],
    enWikiHints: [
      'Hospitals in Hungary',
      'Semmelweis University',
      'Healthcare in Hungary'
    ],
    tiers: {
      1: 'Semmelweis Klinika|Szent János Kórház|Szent Imre Kórház|Honvédkórház|Heim Pál Gyermekkórház|Bethesda Gyermekkórház|Országos Onkológiai Intézet|Szent László Kórház|Szent István Kórház|Péterfy Sándor Utcai Kórház',
      2: 'Uzsoki Utcai Kórház|Jahn Ferenc Dél-pesti Kórház|Bajcsy-Zsilinszky Kórház|Károlyi Sándor Kórház|Országos Korányi Pulmonológiai Intézet|Országos Kardiológiai Intézet|Országos Reumatológiai és Fizioterápiás Intézet|Nyírő Gyula Kórház|Flór Ferenc Kórház|Budaörsi Egészségügyi Központ',
      3: 'Magyar Honvédség Egészségügyi Központ|Budai Irgalmasrendi Kórház|MÁV Kórház|Kútvölgyi Klinikai Tömb|Tűzoltó utcai Gyermekklinika|Bókay utcai Gyermekklinika|Városmajori Szív- és Érgyógyászati Klinika|Rókus Kórház|Szent Margit Kórház|Budapesti Dr. Manninger Jenő Baleseti Központ',
      4: 'Debreceni Egyetem Klinikai Központ|Szegedi Tudományegyetem Klinikai Központ|Pécsi Tudományegyetem Klinikai Központ|Borsod-Abaúj-Zemplén Vármegyei Központi Kórház|Győr-Moson-Sopron Vármegyei Petz Aladár Egyetemi Oktató Kórház|Fejér Vármegyei Szent György Egyetemi Oktató Kórház|Veszprém Vármegyei Csolnoky Ferenc Kórház|Somogy Vármegyei Kaposi Mór Oktató Kórház|Zala Vármegyei Szent Rafael Kórház|Bács-Kiskun Vármegyei Oktatókórház',
      5: 'Békés Vármegyei Központi Kórház|Szabolcs-Szatmár-Bereg Vármegyei Oktatókórház|Jász-Nagykun-Szolnok Vármegyei Hetényi Géza Kórház|Heves Vármegyei Markhot Ferenc Oktatókórház|Nógrád Vármegyei Szent Lázár Kórház|Tolna Vármegyei Balassa János Kórház|Vas Vármegyei Markusovszky Egyetemi Oktatókórház|Komárom-Esztergom Vármegyei Szent Borbála Kórház|Soproni Gyógyközpont|Kanizsai Dorottya Kórház',
      6: 'Bajai Szent Rókus Kórház|Kiskunhalasi Semmelweis Kórház|Szentesi Dr. Bugyi István Kórház|Orosházi Dr. László Elek Kórház|Gyulai Pándy Kálmán Kórház|Miskolci Semmelweis Kórház|Ózdi Almási Balogh Pál Kórház|Hatvani Albert Schweitzer Kórház|Váci Jávorszky Ödön Kórház|Ceglédi Toldy Ferenc Kórház',
      7: 'Budai Egészségközpont|Duna Medical Center|TritonLife|Medicover Kórház|Dr. Rose Magánkórház|Saint James Szemészeti Központ|Országos Idegtudományi Intézet|Országos Pszichiátriai és Addiktológiai Intézet|Országos Sportegészségügyi Intézet|Miskolci Szent Ferenc Kórház'
    }
  },
  {
    id: 'kr3_hu_magyar_bank_biztosito',
    group: 'magyarorszag',
    topicTag: 'Gazdaság',
    prompt: 'Magyarországon működő bank, biztosító vagy pénzintézet',
    hint: 'Pl. OTP Bank, K&H, Erste',
    person: false,
    wikiHints: [
      'Magyarországi bankok listája',
      'Magyarországon működő biztosítók',
      'Pénzintézetek Magyarországon',
      'Magyar Nemzeti Bank'
    ],
    enWikiHints: [
      'Banks in Hungary',
      'OTP Bank',
      'Banking in Hungary'
    ],
    tiers: {
      1: 'OTP Bank|K&H Bank|Erste Bank|Raiffeisen Bank|UniCredit Bank|CIB Bank|MBH Bank|Magyar Nemzeti Bank|Allianz Hungária|Generali',
      2: 'AXA|Groupama|Alfa Biztosító|Union Biztosító|Signal Iduna|Magyar Államkincstár|Eximbank|Magyar Fejlesztési Bank|Gránit Bank|Magnet Bank',
      3: 'Revolut|Wise|Cetelem|Cofidis|Provident|KDB Bank|Oberbank|Duna Takarék|Takarékbank|Budapest Bank',
      4: 'MKB Bank|Sberbank|Citibank|BNP Paribas|ING Bank|Deutsche Bank|Commerzbank|NN Biztosító|MetLife|Cig Pannónia',
      5: 'Wáberer Hungária|Központi Elszámolóház|Garantiqa|Magyar Posta Biztosító|Postabank|FHB Bank|Fundamenta|OTP Lakástakarék|Erste Lakástakarék|Aegon',
      6: 'Magyar Cetelem|Porsche Bank|Mercedes-Benz Financial|Sovereign Bank|Vitas|QBE|Colonnade|Chubb|Mapfre|Atradius',
      7: 'Polgári Bank|Dél-Dunántúli Takarék|B3 Takarék|Fókusz Takarék|Kinizsi Bank|Szigetvári Takarék|Mohácsi Takarék|Zala Takarék|Giro Zrt.|Keler'
    }
  },
  {
    id: 'kr3_hu_magyar_ceg_nagyvallalat',
    group: 'magyarorszag',
    topicTag: 'Gazdaság',
    prompt: 'Ismert magyar nagyvállalat vagy ipari cég',
    hint: 'Pl. MOL, Richter Gedeon, Zwack',
    person: false,
    wikiHints: [
      'Magyarország legnagyobb vállalatai',
      'BUX-index',
      'Magyar gyógyszergyárak',
      'Magyar ipari vállalatok'
    ],
    enWikiHints: [
      'List of largest companies in Hungary',
      'MOL Group',
      'Gedeon Richter'
    ],
    tiers: {
      1: 'MOL|Richter Gedeon|Zwack Unicum|Magyar Telekom|Pick Szeged|Wizz Air|MÁV|Magyar Posta|MVM|OTP',
      2: 'Rába|Ikarus|Egis|Béres Gyógyszergyár|Chinoin|Herendi Porcelánmanufaktúra|Zsolnay|Hollóházi Porcelán|Tungsram|Ganz',
      3: 'Dunaferr|TVK|BorsodChem|Nitrogénművek|Hell Energy|Dreher Sörgyárak|Borsodi Sörgyár|Soproni Sörgyár|Stühmer|Szerencsi Csokoládé',
      4: 'Győri Keksz|Bonafarm|Sole-Mizo|Alföldi Tej|Pannontej|Magyar Cukor|Kite|Mezőgép|Vajda-Papír|Szentkirályi',
      5: 'Graphisoft|Prezi|Ustream|LogMeIn|NNG|Tresorit|Shapr3D|Bitrise|Seon|Magyar Suzuki',
      6: 'Audi Hungaria|Mercedes-Benz Manufacturing Hungary|Opel Szentgotthárd|Bosch Magyarország|Continental Magyarország|Hankook Magyarország|Orion|Videoton|Mom|Gamma',
      7: 'Csepel Művek|Diősgyőri Acélművek|Ózdi Kohászati Üzemek|Miskolci Hűtőipari|Gyulai Húskombinát|Herz|Kometa|Sága|Gallicoop|Master Good'
    }
  },
  {
    id: 'kr3_hu_magyar_bevasarlokozpont',
    group: 'magyarorszag',
    topicTag: 'Budapest',
    prompt: 'Magyarországi bevásárlóközpont, pláza vagy nagy piac',
    hint: 'Pl. Westend, Arena Mall, Nagyvásárcsarnok',
    person: false,
    wikiHints: [
      'Budapesti bevásárlóközpontok listája',
      'Magyarországi piacok',
      'Vásárcsarnokok Budapesten',
      'Vidéki plázák Magyarországon'
    ],
    enWikiHints: [
      'Shopping malls in Budapest',
      'Central Market Hall, Budapest',
      'WestEnd City Center'
    ],
    tiers: {
      1: 'Westend|Arena Mall|Nagyvásárcsarnok|Allee|Mammut|MOM Park|Corvin Plaza|Duna Plaza|Árkád|Pólus Center',
      2: 'Campona|Savoya Park|KÖKI Terminál|Etele Plaza|Lurdy Ház|Europark|Shopmark|Sugár|Fény utcai piac|Lehel Csarnok',
      3: 'Rákóczi téri vásárcsarnok|Klauzál téri vásárcsarnok|Hunyadi téri vásárcsarnok|Hold utcai piac|Ecseri piac|Kínaipiac|Józsefvárosi piac|Budaörsi Outlet|Premier Outlet|Biatorbágy Outlet',
      4: 'Győr Árkád|Szeged Árkád|Pécs Árkád|Debrecen Fórum|Debrecen Plaza|Nyíregyháza Korzó|Miskolc Plaza|Székesfehérvár Alba Plaza|Veszprém Balaton Plaza|Sopron Plaza',
      5: 'Kecskemét Malom Központ|Szolnok Plaza|Békéscsaba Csaba Center|Kaposvár Plaza|Zala Plaza|Nagykanizsa Kanizsa Centrum|Eger Agria Park|Salgótarján Plaza|Tatabánya Vértes Center|Érd Stop Shop',
      6: 'Gobuda Mall|AsiaCenter|Eleven Center|Hegyvidék Központ|Buda Center|Pólus|Récsei Center|Új Udvar|Csepel Plaza|Szigetszentmiklós Auchan',
      7: 'Váci utcai sétálóutca|Csarnok tér|Bosnyák téri piac|Újpesti piac|Kispesti piac|Csepeli piac|Soroksári piac|Pestszentlőrinci piac|Kelenföldi piac|Római-parti piac'
    }
  },
  {
    id: 'kr3_hu_magyar_konyvtar_leveltar',
    group: 'magyarorszag',
    topicTag: 'Kultúra',
    prompt: 'Magyarországi könyvtár, olvasóterem vagy művelődési központ',
    hint: 'Pl. Szabó Ervin Könyvtár, OSZK',
    person: false,
    wikiHints: [
      'Magyarországi könyvtárak listája',
      'Országos Széchényi Könyvtár',
      'Fővárosi Szabó Ervin Könyvtár',
      'Művelődési központok Magyarországon'
    ],
    enWikiHints: [
      'Libraries in Hungary',
      'National Széchényi Library',
      'Metropolitan Ervin Szabó Library'
    ],
    tiers: {
      1: 'Szabó Ervin Könyvtár|Országos Széchényi Könyvtár|Magyar Nemzeti Levéltár|Művészetek Palotája|Puskás Aréna|Vigadó|Uránia|Klebelsberg Kultúrkúria|MOM Kulturális Központ|ELTE Egyetemi Könyvtár',
      2: 'MTA Könyvtár|Pannonhalmi Főapátsági Könyvtár|Károlyi-Csekonics Palota|Országgyűlési Könyvtár|Központi Statisztikai Hivatal Könyvtár|Országos Idegennyelvű Könyvtár|Országos Pedagógiai Könyvtár|Budapest Főváros Levéltára|Debreceni Egyetem Egyetemi és Nemzeti Könyvtár|Somogyi Károly Városi és Megyei Könyvtár',
      3: 'Csorba Győző Könyvtár|Dr. Kovács Pál Könyvtár|Berzsenyi Dániel Könyvtár|Katona József Könyvtár|Bródy Sándor Megyei és Városi Könyvtár|II. Rákóczi Ferenc Megyei és Városi Könyvtár|Verseghy Ferenc Könyvtár|József Attila Megyei és Városi Könyvtár|Eötvös Károly Megyei Könyvtár|Deák Ferenc Megyei és Városi Könyvtár',
      4: 'Balassi Bálint Megyei Könyvtár|Békés Megyei Könyvtár|Móricz Zsigmond Megyei és Városi Könyvtár|Takáts Gyula Megyei és Városi Könyvtár|Vörösmarty Mihály Könyvtár|Illyés Gyula Megyei Könyvtár|Helikon Kastélymúzeum Könyvtár|Zirci Ciszterci Apátsági Könyvtár|Sárospataki Református Kollégium Könyvtára|Debreceni Református Kollégium Nagykönyvtára',
      5: 'Kalmár-villa|Hagyományok Háza|Marczi|Marczibányi Téri Művelődési Központ|Angyalföldi József Attila Művelődési Központ|KMO Kispesti Munkásotthon|Erzsébetligeti Színház|Csili Művelődési Központ|Szentendrei Ferences Könyvtár|Váci Egyházmegyei Könyvtár',
      6: 'Kiskunhalasi Thorma János Múzeum és Könyvtár|Békéscsabai Csabagyöngye Kulturális Központ|Győri Dr. Kovács Pál|Szegedi Szent-Györgyi Albert Agóra|Pécsi Tudásközpont|Miskolci Művészetek Háza|Debreceni Kölcsey Központ|Veszprémi Hangvilla|Zalaegerszegi Keresztury Dezső VMK|Kaposvári Együd Árpád Kulturális Központ',
      7: 'Óbudai Kulturális Központ|Békásmegyeri Közösségi Ház|Pestszentimrei Közösségi Ház|Rákosmenti Közösségi Ház|Lőrinci Nagykönyvtár|Sashalmi Könyvtár|Kőbányai Könyvtár|Zuglói Cserepesház|Pesterzsébeti Csili|Újbudai Kulturális Intézet'
    }
  },
  {
    id: 'kr3_hu_magyar_tanosveny',
    group: 'magyarorszag',
    topicTag: 'Természet',
    prompt: 'Magyarországi tanösvény vagy túraútvonal',
    hint: 'Pl. Országos Kéktúra, Rám-szakadék',
    person: false,
    wikiHints: [
      'Országos Kéktúra',
      'Magyarországi tanösvények listája',
      'Alföldi Kéktúra',
      'Rockenbauer Pál Dél-dunántúli Kéktúra'
    ],
    enWikiHints: [
      'National Blue Trail',
      'Nature trails in Hungary',
      'Hiking in Hungary'
    ],
    tiers: {
      1: 'Országos Kéktúra|Rám-szakadék|Alföldi Kéktúra|Dél-dunántúli Kéktúra|Szalajka-völgyi tanösvény|Cuha-völgyi tanösvény|Tihanyi Gejzír-mező|Badacsonyi tanösvény|Sas-hegyi tanösvény|Tatai Fényes Tanösvény',
      2: 'Prédikálószék-túra|Vadálló-kövek|Dera-szurdok|Holdvilág-árok|Lajosforrás-túra|Bél-kői tanösvény|Szentgyörgy-hegyi tanösvény|Hévízi Véderdő tanösvény|Kis-Balaton tanösvény|Hortobágyi tanösvény',
      3: 'Aggteleki Baradla tanösvény|Jósvafői tanösvény|Bükk-fennsíki tanösvény|Szilvásváradi Millenniumi tanösvény|Kékestetői túra|Mátrai gerinctúra|Pilisi zöld út|Gerecse-kör|Vértes-túra|Mecsek-túra',
      4: 'Borostyán-túra|Szent Jakab-út|Mária-út|Gyöngyök útja|Zempléni-hegység túra|Börzsönyi körtúra|Csóványos-túra|Nagy-Hideg-hegy túra|Katalinpusztai tanösvény|Naszály tanösvény',
      5: 'Szarvaskői geológiai tanösvény|Kő-hegyi tanösvény|Bódva-völgyi tanösvény|Zselici Csillagpark tanösvény|Abaligeti denevértanösvény|Villányi templomhegyi tanösvény|Szarsomlyói tanösvény|Gemenci ártéri tanösvény|Ásotthalmi tanösvény|Ócsai tanösvény',
      6: 'Tápió-vidék tanösvény|Gödöllői dombság túra|Vácrátóti sétaút|Szigetközi ártéri tanösvény|Fertő-tavi kerékpárút|Balaton-felvidéki Kéktúra|Káli-medencei körtúra|Csongrádi ártéri tanösvény|Tisza-tavi Ökocentrum tanösvény|Poroszlói vízi sétány',
      7: 'Tiszacsegei tanösvény|Kardoskúti tanösvény|Biharugrai madárles|Dévaványai túzokles|Kőrösvölgyi állatparki séta|Őrségi Pityerszer tanösvény|Sárvári arborétum tanösvény|Kőszegi Chernel-kert|Soproni Ciklámen tanösvény|Lővér-körút'
    }
  },
  {
    id: 'kr3_hu_magyar_arboretum',
    group: 'magyarorszag',
    topicTag: 'Természet',
    prompt: 'Magyarországi arborétum, botanikus kert vagy állatkert',
    hint: 'Pl. Vácrátóti Arborétum, Nyíregyházi Állatpark',
    person: false,
    wikiHints: [
      'Magyarországi arborétumok listája',
      'Magyarországi állatkertek listája',
      'Botanikus kertek Magyarországon',
      'Füvészkert'
    ],
    enWikiHints: [
      'Zoos in Hungary',
      'Botanical gardens in Hungary',
      'Budapest Zoo and Botanical Garden'
    ],
    tiers: {
      1: 'Fővárosi Állat- és Növénykert|Vácrátóti Arborétum|Nyíregyházi Állatpark|Füvészkert|Veszprémi Állatkert|Pécsi Állatkert|Szegedi Vadaspark|Debreceni Állatkert|Győri Állatkert|Miskolci Állatkert',
      2: 'Alcsúti Arborétum|Szarvasi Arborétum|Jeli Arborétum|Folly Arborétum|Zirci Arborétum|Badacsonyörsi Folly|Kámoni Arborétum|Erdőtelki Arborétum|Gödöllői Arborétum|Budai Arborétum',
      3: 'Agostyáni Arborétum|Bábolnai Arborétum|Pannonhalmi Arborétum|Szegedi Füvészkert|Debreceni Botanikus Kert|Pécsi Botanikus Kert|Soroksári Botanikus Kert|Budakeszi Vadaspark|Veresegyházi Medveotthon|Sóstó Zoo',
      4: 'Kőrösvölgyi Állatpark|Hortobágyi Vadaspark|Tisza-tavi Ökocentrum|Tropicarium|Kecskeméti Vadaskert|Jászberényi Állatkert|Gyöngyösi Állatkert|Pécsváradi Vadaspark|Balatonedericsi Afrika Múzeum|Xantus János Állatkert',
      5: 'Kittenberger Kálmán Növény- és Vadaspark|Sárvári Arborétum|Kőszegi Chernel-kert|Soproni Botanikus Kert|Miskolci Növénykert|Tuzson János Botanikus Kert|Keszthelyi Kastélypark|Bajai Gemenci Vadaspark|Kiskunhalasi Sóstói Park|Békéscsabai CsabaPark',
      6: 'Kiskunsági Madárvárta|Kápolnapusztai Bivalyrezervátum|Körös-Maros Nemzeti Park Bivalyrezervátum|Szarvasi Mini Magyarország|Tiszakürti Arborétum|Bátaapáti Arborétum|Lengyeli Arborétum|Sellyei Arborétum|Diószegi Arborétum|Kaposvári Virágfürdő Park',
      7: 'Cserhátsurányi Arborétum|Püspökladányi Arborétum|Gárdonyi Arborétum|Velencei-tavi Madárrezervátum|Kőszegszerdahelyi Park|Bozsoki Sibrik-kastélypark|Nagycenki Kastélypark|Fertődi Kastélypark|Esterházy-park|Tata Angolkert'
    }
  },
  {
    id: 'kr3_hu_magyar_zoldseg_gyumolcs_fajta',
    group: 'magyarorszag',
    topicTag: 'Gasztronómia',
    prompt: 'Magyarországon termesztett hagyományos zöldség- vagy gyümölcsfajta',
    hint: 'Pl. Makói hagyma, Szabolcsi alma',
    person: false,
    wikiHints: [
      'Hungarikum gyümölcsök és zöldségek',
      'Magyar almafajták',
      'Magyar paprikafajták',
      'Földrajzi árujelzővel védett magyar termékek'
    ],
    enWikiHints: [
      'Hungarian cuisine ingredients',
      'Makó onion',
      'Szeged paprika'
    ],
    tiers: {
      1: 'Makói hagyma|Szabolcsi alma|Szegedi paprika|Kalocsai paprika|Gönci kajszibarack|Kecsői meggy|Újfehértói fürtös meggy|Besztercei szilva|Szatmári szilva|Hevesi dinnye',
      2: 'Csányi dinnye|Vecsési savanyú káposzta|Nagykőrösi meggy|Ceglédi óriás kajszi|Budatétényi cseresznye|Germersdorfi cseresznye|Érdi bőtermő meggy|Jonathan alma|Idared alma|Vilmos körte',
      3: 'Bosc kobak körte|Szentendrei őszibarack|Alföldi paradicsom|Bogyiszlói paprika|Almapaprika|Fehérözön paprika|Cseresznyepaprika|Kosszarvú paprika|Pritaminpaprika|Kápia paprika',
      4: 'Hegyes erős paprika|Törtői hagyma|Makói bronz hagyma|Győri lila hagyma|Sárgaborsó|Tarka bab|Zöldborsó|Karalábé|Petrezselyem|Zeller',
      5: 'Cékla|Paszternák|Torma|Hajdúsági torma|Debreceni torma|Rebarbara|Sóska|Spenót|Fokhagyma|Makói fokhagyma',
      6: 'Magyar kajszi|Piroska meggy|Debreceni bőtermő|Körösi szilva|Cacanska lepotica|Téli aranyparmen|Húsvéti rozmaring|Batul alma|Pónyik alma|Szabadkai alma',
      7: 'Budaörsi őszibarack|Pécsi fekete cseresznye|Solymári cseresznye|Jászsági görögdinnye|Medgyesegyházi dinnye|Csávolyi dinnye|Pázmándi krumpli|Kisvárdai burgonya|Balatoni mandula|Diósdi dió'
    }
  },
  {
    id: 'kr3_hu_magyar_sajt_tejtermek',
    group: 'magyarorszag',
    topicTag: 'Gasztronómia',
    prompt: 'Magyar tejtermék, túró- vagy sajtfajta, illetve márka',
    hint: 'Pl. Pálpusztai, Túró Rudi, Magyar Vaj',
    person: false,
    wikiHints: [
      'Magyar sajtfajták',
      'Túró Rudi',
      'Magyar tejipari márkák',
      'Tejtermékek Magyarországon'
    ],
    enWikiHints: [
      'Hungarian cheeses',
      'Túró Rudi',
      'Pálpusztai'
    ],
    tiers: {
      1: 'Pálpusztai|Túró Rudi|Magyar Vaj|Trappista|Pannónia|Karaván|Óvári|Medve sajt|Mackó sajt|Camping sajt',
      2: 'Körözött|Orda|Parenyica|Gomolya|Tehéntúró|Juhtúró|Tejföl|Kefir|Joghurt|Aludttej',
      3: 'Pöttyös|Milli|Mizo|Alföldi Tej|Riska|Kockás|Tolnatej|Tihany Camembert|Tihany Válogatás|Bakony',
      4: 'Balaton sajt|Lajta sajt|Anikó sajt|Ilona sajt|Füzesgyarmati sajt|Edelweiss|Magyar Tejföl|Magyar Túró|Magyar Sajt|Csíki sajt',
      5: 'Pásztortúró|Zsendice|Író|Savó|Ízesített joghurt|Danone|Activia|Danonino|Kinder Tejszelet|Zott',
      6: 'Füstölt karaván|Füstölt parenyica|Sajttallér|Krémsajt|Mascarpone|Ricotta|Túrókrém|Krémtúró|Vaníliás túrókrém|Magyar Tej',
      7: 'Cserpes|Cserpes Trudi|Naszálytej|Bábolnai tej|Nádudvari|Kőröstej|Hajdu sajt|Szarvasi mozzarella|Kiskunfélegyházi sajt|Váczi sajt'
    }
  }
);
window.MEDDIG_CATEGORIES.push(
  {
    id: 'kr3_hu_magyar_koret_martas',
    group: 'magyarorszag',
    topicTag: 'Gasztronómia',
    prompt: 'Magyar köret, savanyúság vagy házi mártás',
    hint: 'Pl. Nokedli, uborkasaláta, sóskamártás',
    person: false,
    wikiHints: [
      'Magyar köretek',
      'Magyar mártások',
      'Savanyúságok a magyar konyhában',
      'Magyar konyhaművészet'
    ],
    enWikiHints: [
      'Hungarian cuisine',
      'Nokedli',
      'Side dishes of Hungary'
    ],
    tiers: {
      1: 'Nokedli|Uborkasaláta|Sóskamártás|Galuska|Tarhonya|Rizi-bizi|Burgonyapüré|Csemegeuborka|Káposztasaláta|Paradicsommártás',
      2: 'Kovászos uborka|Ecetes cékla|Almapaprika|Csalamádé|Krumplisaláta|Tejfölös uborkasaláta|Tormamártás|Kapormártás|Spenótmártás|Meggymártás',
      3: 'Krumplis tészta|Sült krumpli|Petrezselymes krumpli|Hagymás krumpli|Dödölle|Gánica|Prósza|Sztrapacska|Knédli|Zsemlegombóc',
      4: 'Párolt káposzta|Párolt lila káposzta|Savanyú káposzta|Fokhagymamártás|Tejfölös mártás|Gombamártás|Vadas mártás|Zöldborsó főzelék|Lencsefőzelék|Tökfőzelék',
      5: 'Almamártás|Birs-mártás|Egresmártás|Ribizlimártás|Cseresznyemártás|Paradicsomsaláta|Káposztás tészta|Túrós csusza|Juhtúrós galuska|Tojásos nokedli',
      6: 'Ecetes paprika|Csípős almapaprika|Hordós uborka|Ecetes gyöngyhagyma|Savanyított dinnye|Ecetes uborka|Sós krumpli|Tört krumpli|Tepsis krumpli|Krokett',
      7: 'Lecsós rizs|Párolt rizs|Barna rizs|Köles|Hajdina|Búzadara|Árpagyöngy|Gersli|Puliszka|Málé'
    }
  },
  {
    id: 'kr3_hu_magyar_reggeli_hidegtal',
    group: 'magyarorszag',
    topicTag: 'Gasztronómia',
    prompt: 'Magyar reggeli étel, szendvicskrém vagy hidegtál-elem',
    hint: 'Pl. Körözött, zsíros kenyér, lecsós tojás',
    person: false,
    wikiHints: [
      'Magyar reggeli ételek',
      'Magyar hidegtál',
      'Szendvicskrémek',
      'Liptauer és körözött'
    ],
    enWikiHints: [
      'Liptauer',
      'Hungarian breakfast',
      'Bundás kenyér'
    ],
    tiers: {
      1: 'Körözött|Zsíros kenyér|Lecsós tojás|Bundás kenyér|Rántotta|Tükörtojás|Tojásrántotta|Májas|Kenőmájas|Szalámi',
      2: 'Kaviár|Téliszalámi|Kolbász|Szalonna|Tepertő|Tepertőkrém|Tojáskrém|Tonhalkrém|Padlizsánkrém|Zakuszka',
      3: 'Franciasaláta|Majonézes krumplisaláta|Kaszínótojás|Sonkatekercs|Tormakrémes sonkatekercs|Sajttál|Hideg sült|Fasírtgolyó|Kocsonya|Disznósajt',
      4: 'Virsli|Debreceni|Kolbászos rántotta|Szalonnás rántotta|Hagymás tojás|Vajas kenyér|Lekváros kenyér|Mézes kenyér|Tejbegríz|Tejberizs',
      5: 'Kakaós csiga|Túrós batyu|Pogácsa|Kifli|Zsemle|Briós|Kalács|Fonott kalács|Pásztortarhonya|Piritós',
      6: 'Vesevelő|Velős pirítós|Libazsír|Kacsazsír|Mangalica zsír|Füstölt szalonna|Húsos szalonna|Erdélyi szalonna|Kolozsvári szalonna|Hurka',
      7: 'Abált szalonna|Gömbölyű sajt|Sajtroló|Pástétom|Libamáj|Kacsamáj|Szarvas szalámi|Csabai kolbász|Gyulai kolbász|Paprikás szalámi'
    }
  },
  {
    id: 'kr3_hu_magyar_tea_kave_szorp',
    group: 'magyarorszag',
    topicTag: 'Gasztronómia',
    prompt: 'Magyarországon népszerű kávé-, tea- vagy szörpmárka',
    hint: 'Pl. Omnia, Piroska szörp, Pickwick',
    person: false,
    wikiHints: [
      'Omnia kávé',
      'Piroska szörp',
      'Magyar szörpmárkák',
      'Teázás Magyarországon'
    ],
    enWikiHints: [
      'Hungarian beverages',
      'Pickwick tea',
      'Coffee brands in Hungary'
    ],
    tiers: {
      1: 'Omnia|Piroska szörp|Pickwick|Nescafé|Tchibo|Eduscho|Jacobs|Lavazza|Lipton|Teekanne',
      2: 'Douwe Egberts|Segafredo|Illy|Bravos|Karaván kávé|Mocca|Maci kávé|Cikória kávé|Pótkávé|Karamellás tej',
      3: 'Ági szörp|Szobi szörp|Pölöskei szörp|Mayer szörp|Bitter|Málnaszörp|Bodzaszörp|Eperszörp|Meggyszörp|Csipkebogyó szörp',
      4: 'Gyömbérszörp|Citromfű szörp|Levendula szörp|Mentaszörp|Akácvirág szörp|Gárdonyi Teaház|Herbária|Mecsek Tea|UKKO|Naturland',
      5: 'Filteres tea|Zöld tea|Fekete tea|Gyümölcstea|Kamillatea|Hársfatea|Csipkebogyótea|Borsmentatea|Rooibos|Hibiszkusztea',
      6: 'Twinings|Dilmah|Ahmad Tea|Sir Morton|Saga|Milford|Lord Nelson|Bellarom|Cafetino|Mantaro',
      7: 'Cserpes kakaó|Nesquik|Benco|Ovomaltine|Szerencsi kakaó|Frezio|Kubu|Topjoy|Sió|Hohes C'
    }
  },
  {
    id: 'kr3_hu_magyar_alkoholmentes_ital',
    group: 'magyarorszag',
    topicTag: 'Gasztronómia',
    prompt: 'Magyar ásványvíz-, üdítő- vagy energiaital-márka',
    hint: 'Pl. Szentkirályi, Traubisoda, Hell',
    person: false,
    wikiHints: [
      'Magyar ásványvizek listája',
      'Hell Energy',
      'Szentkirályi ásványvíz',
      'Traubisoda'
    ],
    enWikiHints: [
      'Hell Energy',
      'Szentkirályi',
      'Traubisoda'
    ],
    tiers: {
      1: 'Szentkirályi|Traubisoda|Hell|Márka|Bambi|Apenta|Theodora|Kékkúti|Naturaqua|Veritas',
      2: 'Mizse|Emese|Fonyódi|Jana|Balfi|Harmatvíz|Parádi|Bükki|Csillagviz|Margitszigeti',
      3: 'Xixo|Bomb|Bomba|Adrenaline|Watt|Burn|Monster|Red Bull|Kobayashi|Tiger',
      4: 'Sió|Hohes C|Rauch|Cappy|Happy Day|Toma|Hey-Ho|Kubu|Topjoy|Olympos',
      5: 'Star|Queen|Szobi|Tibi|Pepsi|Coca-Cola|Fanta|Sprite|Schweppes|Kinley',
      6: 'Gyömbér|Tonik|Almalé|Narancslé|Őszibaracklé|Szőlőlé|Fekete ribizli|Limonádé|Bodzalimonádé|Fröccs',
      7: 'Szent András|Csíki Sör alkoholmentes|Soproni 0.0|Borsodi Friss|Dreher 24|Gösser NaturZitrone|Visegrádi|Tapolcai|Kerekegyházi|Lillafüredi'
    }
  },
  {
    id: 'kr3_hu_magyar_fuszernoveny_ize',
    group: 'magyarorszag',
    topicTag: 'Gasztronómia',
    prompt: 'Magyar konyhában gyakran használt fűszer vagy ízesítő',
    hint: 'Pl. Szegedi paprika, majoránna, kömény',
    person: false,
    wikiHints: [
      'Magyar konyha fűszerei',
      'Fűszerpaprika',
      'Fűszernövények listája',
      'Magyar ételízesítők'
    ],
    enWikiHints: [
      'Hungarian paprika',
      'Spices in Hungarian cuisine',
      'Erős Pista'
    ],
    tiers: {
      1: 'Szegedi paprika|Majoránna|Kömény|Fűszerpaprika|Fekete bors|Só|Fokhagyma|Vöröshagyma|Petrezselyem|Kapor',
      2: 'Babérlevél|Kakukkfű|Rozmaring|Bazsalikom|Oregánó|Lestyán|Tárkony|Csombor|Borsikafű|Sáfrányos szeklice',
      3: 'Erős Pista|Piros Arany|Gulyáskrém|Pörköltkrém|Édes Anna|Haragos Pista|Mustár|Torma|Ecet|Almaecet',
      4: 'Fűszerkömény|Római kömény|Szegfűbors|Szegfűszeg|Fahéj|Szerecsendió|Vanília|Citromhéj|Narancshéj|Gyömbér',
      5: 'Turbolya|Zsálya|Koriander|Kurkuma|Curry|Chili|Cayenne-bors|Fehér bors|Zöld bors|Rózsabors',
      6: 'Menta|Borsmenta|Citromfű|Levendula|Snidling|Metélőhagyma|Medvehagyma|Salottahagyma|Póréhagyma|Zellerzöld',
      7: 'Borbón vanília|Kardamom|Csillagánizs|Ánizs|Édeskömény|Mustármag|Borókabogyó|Kapribogyó|Szódabikarbóna|Ételízesítő'
    }
  },
  {
    id: 'kr3_hu_magyar_konyhai_szokas',
    group: 'magyarorszag',
    topicTag: 'Hagyomány',
    prompt: 'Hagyományos magyar konyhai vagy disznótoros fogalom, étel',
    hint: 'Pl. Tepertő, hurka, kocsonya',
    person: false,
    wikiHints: [
      'Disznótor',
      'Magyar disznótoros ételek',
      'Hagyományos magyar konyha',
      'Népi táplálkozás Magyarországon'
    ],
    enWikiHints: [
      'Pig slaughter in Hungary',
      'Hurka',
      'Tepertő'
    ],
    tiers: {
      1: 'Tepertő|Hurka|Kocsonya|Kolbász|Véres hurka|Májas hurka|Disznósajt|Toroskáposzta|Orjaleves|Sült vér',
      2: 'Hagymás vér|Oldalas|Pecsenye|Abált szalonna|Füstölt szalonna|Zsír|Sertészsír|Töpörtyű|Töltött káposzta|Húsleves',
      3: 'Kásás hurka|Tüdős hurka|Sült kolbász|Füstölt kolbász|Szalámi|Sonka|Füstölt csülök|Pörkölt|Gulyás|Paprikás',
      4: 'Disznóvágás|Pörzsölés|Bontás|Füstölés|Pácolás|Sózás|Töltés|Darált hús|Bél|Gyomor',
      5: 'Böllér|Böllérmáj|Pecsenyesütés|Szúrás|Forrázás|Szedő|Késtartó|Húsdaráló|Kolbásztöltő|Bödön',
      6: 'Zsírosbödön|Tepertős pogácsa|Káposztás cvekedli|Szalonnázás|Bográcsozás|Bográcsparty|Kenyérlángos|Langalló|Kürtőskalács|Lángos',
      7: 'Dödölle|Sztrapacska|Puliszka|Málé|Kukoricakása|Cibere|Kovász|Kelesztés|Dagasztás|Sütőkemence'
    }
  },
  {
    id: 'kr3_hu_magyar_karacsonyi_etel',
    group: 'magyarorszag',
    topicTag: 'Hagyomány',
    prompt: 'Hagyományos magyar karácsonyi vagy húsvéti étel',
    hint: 'Pl. Bejgli, halászlé, sonka',
    person: false,
    wikiHints: [
      'Magyar karácsonyi ételek',
      'Magyar húsvéti ételek',
      'Bejgli',
      'Halászlé'
    ],
    enWikiHints: [
      'Bejgli',
      'Halászlé',
      'Hungarian Christmas traditions'
    ],
    tiers: {
      1: 'Bejgli|Halászlé|Főtt sonka|Töltött káposzta|Rántott ponty|Mákos guba|Fonott kalács|Torma|Főtt tojás|Diós bejgli',
      2: 'Mákos bejgli|Gesztenyés bejgli|Rántott hal|Húsleves|Lencseleves|Kocsonya|Sült liba|Töltött pulyka|Báránysült|Kalács',
      3: 'Zserbó|Mézeskalács|Hókifli|Linzer|Pozsonyi kifli|Isler|Rákóczi túrós|Sacher-torta|Gesztenyepüré|Flódni',
      4: 'Pászka|Sárgatúró|Tojásfestés|Füstölt tarja|Csülök|Kenyérkalács|Mákos tészta|Diós tészta|Aszalt gyümölcs|Dió',
      5: 'Alma|Fokhagyma|Méz|Bor|Forralt bor|Puncs|Krumplisaláta|Majonézes saláta|Franciasaláta|Sült alma',
      6: 'Bajai halászlé|Szegedi halászlé|Tisza-tavi halászlé|Pontypatkó|Harcsapaprikás|Sült kacsa|Párolt káposzta|Fűszeres bor|Tojáslikőr|Krampampuli',
      7: 'Székelykáposzta|Csülkös bableves|Káposztaleves|Korhelyleves|Bableves|Rántott gomba|Rántott sajt|Töltött dagadó|Sült csirke|Madártej'
    }
  },
  {
    id: 'kr3_hu_magyar_vendeglatohely',
    group: 'magyarorszag',
    topicTag: 'Kultúra',
    prompt: 'Híres magyar kávéház, étterem vagy cukrászda',
    hint: 'Pl. New York Kávéház, Gerbeaud, Gundel',
    person: false,
    wikiHints: [
      'Budapesti kávéházak listája',
      'Híres magyar cukrászdák',
      'Magyar éttermek',
      'New York Kávéház'
    ],
    enWikiHints: [
      'New York Café, Budapest',
      'Café Gerbeaud',
      'Gundel'
    ],
    tiers: {
      1: 'New York Kávéház|Gerbeaud|Gundel|Ruszwurm|Centrál Kávéház|Auguszt|Szamos|Daubner|Művész Kávéház|Hauer',
      2: 'Café Parisi|Lukács Cukrászda|Zserbó|Onyx|Costes|Stand|Babel|Salt|Borkonyha|Stand25',
      3: 'Kárpátia|Rosenstein|Menza|Bock Bisztró|Kéhli|Kispiac|Mák|Alabárdos|Arany Kaviár|Robinson',
      4: 'Platán|Anyukám Mondta|IKON|Tiszavirág|Kistücsök|Pajta|Sauska 48|Viator|Apátsági Rege|Bergmann',
      5: 'Karczma|Százéves Étterem|Mátyás Pince|Apostolok|Fakanál|Vörös Postakocsi|Búsuló Juhász|Halászbástya Étterem|Pest-Buda|Fórum',
      6: 'Zeller Bistro|Kiosk|Mazel Tov|Szimpla Kert|Dobrumba|Pingrumba|Cirkusz|Á table|Pékműhely|Kino Café',
      7: 'Bambi Eszpresszó|Műcsarnok Kávézó|Kelet Kávézó|Hadik Kávéház|Szatyor Bár|Jedermann|Madal|Espresso Embassy|Fekete|Kontakt'
    }
  },
  {
    id: 'kr3_hu_magyar_operett_musical',
    group: 'magyarorszag',
    topicTag: 'Kultúra',
    prompt: 'Magyar operett, musical vagy zenés színpadi mű',
    hint: 'Pl. Csárdáskirálynő, István a király',
    person: false,
    wikiHints: [
      'Magyar operettek listája',
      'Magyar musicalek',
      'Kálmán Imre művei',
      'Lehár Ferenc operettjei'
    ],
    enWikiHints: [
      'Hungarian operetta',
      'The Csárdás Princess',
      'István, a király'
    ],
    tiers: {
      1: 'Csárdáskirálynő|István a király|A víg özvegy|Marica grófnő|János vitéz|A padlás|Mágnás Miska|Dzsungel könyve|Valahol Európában|Pál utcai fiúk',
      2: 'Bob herceg|A mosoly országa|Cigányszerelem|A bajadér|Cirkuszhercegnő|Viktória|Bál a Savoyban|Mária főhadnagy|Lili bárónő|Sybill',
      3: 'Képzelt riport egy amerikai popfesztiválról|Harmincéves vagyok|Sztárcsinálók|Kőműves Kelemen|Vértestvérek|Atilla – Isten kardja|Itt élned, halnod kell|Trianon|Tizedes meg a többiek|Abigél',
      4: 'A vörös malom|Csókos asszony|Hyppolit, a lakáj|Meseautó|Egy bolond százat csinál|A denevér|Luxembourg grófja|Giuditta|Paganini|A montmartre-i ibolya',
      5: 'A chicagói hercegnő|Ördöglovas|Szép Heléna|Maya|Hawaii rózsája|Bástyasétány 77|Fekete Péter|Koldusopera|Csongor és Tünde|Ludas Matyi',
      6: 'Álom, álom|Táncoló évek|Hegedűs a háztetőn|A szépség és a szörnyeteg|Rómeó és Júlia|Mozart!|Elisabeth|Rudolf|Rebecca|Elfújta a szél',
      7: 'Túl a Maszat-hegyen|Vuk|Pom Pom|Macskafogó|Süsü, a sárkány|Misi mókus|Kincskereső kisködmön|Légy jó mindhalálig|Két Lotti|Tüskevár'
    }
  },
  {
    id: 'kr3_hu_magyar_neptanc_egyuttes',
    group: 'magyarorszag',
    topicTag: 'Kultúra',
    prompt: 'Magyar néptáncstílus, táncegyüttes vagy népzenei fogalom',
    hint: 'Pl. Csárdás,verbunkos, Muzsikás',
    person: false,
    wikiHints: [
      'Magyar néptáncok listája',
      'Magyar néptáncegyüttesek',
      'Magyar népzene',
      'Táncházmozgalom'
    ],
    enWikiHints: [
      'Hungarian folk dance',
      'Csárdás',
      'Muzsikás'
    ],
    tiers: {
      1: 'Csárdás|Verbunkos|Muzsikás|Magyar Állami Népi Együttes|Duna Művészegyüttes|Honvéd Együttes|Táncház|Legényes|Ugrós|Körtánc',
      2: 'Bottánc|Kanásztánc|Karikázó|Sarkantyús|Palotás|Békési csárdás|Szatmári verbunk|Kalotaszegi legényes|Mezőségi tánc|Széki csárdás',
      3: 'Csík zenekar|Ghymes|Besh o droM|Kerekes Band|Fölszállott a páva|Téka|Téka együttes|Jánosi együttes|Ökrös együttes|Dűvő',
      4: 'Cimbalom|Tekerőlant|Duda|Furulya|Citera|Koboza|Gardon|Kontra|Brácsa|Bőgő',
      5: 'Bartók Táncegyüttes|Közgáz Néptáncegyüttes|Bihari János Táncegyüttes|Corvinus Közgáz|Vadrózsák|Forrás|Alba Regia|Mecsek Táncegyüttes|Jászság|Szinvavölgyi',
      6: 'Fono|Hagyományok Háza|Népzenei találkozó|Táncháztalálkozó|Kalotaszeg|Mezőség|Szék|Gyimes|Moldva|Felvidék',
      7: 'Dél-Alföld|Dunántúl|Rábaköz|Sárköz|Palócföld|Nyírség|Hajdúság|Bodrogköz|Sallai verbunk|Somogyi ugrós'
    }
  },
  {
    id: 'kr3_hu_magyar_jazz_komolyzene',
    group: 'magyarorszag',
    topicTag: 'Zene',
    prompt: 'Magyar dzsesszzenész, komolyzenei együttes vagy kórus',
    hint: 'Pl. Budapesti Fesztiválzenekar, Vukán György',
    person: true,
    wikiHints: [
      'Magyar dzsesszzenészek listája',
      'Magyar komolyzenei együttesek',
      'Budapesti Fesztiválzenekar',
      'Magyar kórusok'
    ],
    enWikiHints: [
      'Budapest Festival Orchestra',
      'Hungarian jazz musicians',
      'Classical music in Hungary'
    ],
    tiers: {
      1: 'Budapesti Fesztiválzenekar|Vukán György|Fischer Iván|Nemzeti Filharmonikus Zenekar|Magyar Rádió Szimfonikus Zenekara|Kocsis Zoltán|Schiff András|Ránki Dezső|Pege Aladár|Szakcsi Lakatos Béla',
      2: 'Keller Quartett|Takács Quartett|Bartók Vonósnégyes|Liszt Ferenc Kamarazenekar|Óbudai Danubia Zenekar|Concerto Budapest|Pannon Filharmonikusok|Miskolci Szimfonikus Zenekar|Győri Filharmonikus Zenekar|Debreceni Kodály Kórus',
      3: 'Honvéd Férfikar|Nemzeti Énekkar|Cantemus Kórus|Magyar Állami Operaház Zenekara|Savaria Szimfonikus Zenekar|Alba Regia Szimfonikus Zenekar|Dohnányi Zenekar|Máv Szimfonikus Zenekar|Capella Savaria|Orfeo Zenekar',
      4: 'Purcell Kórus|Vashegyi György|Keller András|Medveczky Ádám|Kobayashi Ken-Ichiro|Kesselyák Gergely|Eötvös Péter|Kurtág György|Ligeti György|Vásáry Tamás',
      5: 'Borbély Mihály|Dresch Mihály|Lantos Zoltán|Babos Gyula|László Attila|Fekete-Kovács Kornél|Modern Art Orchestra|Budapest Jazz Orchestra|Balázs Elemér|Sárik Péter',
      6: 'Winand Gábor|Berki Tamás|Gonda János|Deső Csaba|Benkó Dixieland Band|Benkó Sándor|St. Martin|Harcsa Veronika|Gyémánt Bálint|Lukács Miklós',
      7: 'Cimbaliband|Fekete-Kovács|Olán Csaba|Binder Károly|Szabó Gábor|Zoller Attila|Garai Attila|Tomsits Rudolf|Friedrich Károly|Muck Ferenc'
    }
  },
  {
    id: 'kr3_hu_magyar_enekesno',
    group: 'magyarorszag',
    topicTag: 'Zene',
    prompt: 'Ismert magyar női énekes vagy előadó',
    hint: 'Pl. Koncz Zsuzsa, Rúzsa Magdi, Kovács Kati',
    person: true,
    wikiHints: [
      'Magyar énekesnők listája',
      'Koncz Zsuzsa',
      'Rúzsa Magdi',
      'Kovács Kati'
    ],
    enWikiHints: [
      'Hungarian female singers',
      'Zsuzsa Koncz',
      'Magdi Rúzsa'
    ],
    tiers: {
      1: 'Koncz Zsuzsa|Rúzsa Magdi|Kovács Kati|Zalatnay Sarolta|Cserháti Zsuzsa|Szűcs Judith|Tóth Gabi|Tóth Vera|Radics Gigi|Dér Heni',
      2: 'Keresztes Ildikó|Janza Kata|Péter Szabó Szilvia|Szekeres Adrien|Nótár Mary|Bangó Margit|Karády Katalin|Psota Irén|Kovács Erzsi|Zoltán Erika',
      3: 'Keresztesi|Zséda|Gáspár Laci|Szandi|Csepregi Éva|Váradi Roma Café|Lábas Viki|Schoblocher Barbara|Kollányi Zsuzsi|Veres Mónika',
      4: 'Nika|Biga|Tóth Andi|Nagy Adri|Opitz Barbi|Király Linda|Hien|Muri Enikő|Kocsis Paulina|Szőcs Renáta',
      5: 'Bódi Margó|Karda Beáta|Szulák Andrea|Malek Andrea|Bíró Eszter|Palya Bea|Sebestyén Márta|Herczku Ágnes|Pál Eszter|Bognár Szilvia',
      6: 'Lovasi|Harcsa Veronika|Sena|Diaz|Beton.Hofi|Dzsúdló|Cserpes Laura|Keresztes|Völgyesi Gabi|Király',
      7: 'Judy|Gájer Bálint|Megyeri Csilla|Kováts Vera|Singh Viki|Fehérvári Gábor Alfréd|Bencsik Tamara|Csipa|Csondor Kata|Sárosi'
    }
  },
  {
    id: 'kr3_hu_magyar_ferfi_enekes',
    group: 'magyarorszag',
    topicTag: 'Zene',
    prompt: 'Ismert magyar férfi énekes vagy frontember',
    hint: 'Pl. Demjén Ferenc, Majka, Ákos',
    person: true,
    wikiHints: [
      'Magyar énekesek listája',
      'Demjén Ferenc',
      'Kovács Ákos',
      'Magyar rockénekesek'
    ],
    enWikiHints: [
      'Hungarian male singers',
      'Ákos',
      'Ferenc Demjén'
    ],
    tiers: {
      1: 'Demjén Ferenc|Majka|Ákos|Presser Gábor|Nagy Feró|Vikidál Gyula|Pataky Attila|Horváth Charlie|Zorán|Bródy János',
      2: 'Kóbor János|Balázs Fecó|Cseh Tamás|Tunyogi Péter|Kalapács József|Deák Bill Gyula|Fenyő Miklós|Szikora Róbert|Máté Péter|Szécsi Pál',
      3: 'Korda György|Soltész Rezső|Aradszky László|Komár László|Ihász Gábor|Varga Miklós|Révész Sándor|Somló Tamás|Sztevanovity Zorán|Cserháti',
      4: 'Caramel|Király Viktor|Vastag Csaba|Vastag Tomi|Bereczki Zoltán|Dolhai Attila|Pintér Tibor|Miller Zoltán|Kocsis Tibor|Puskás Peti',
      5: 'Fluor Tomi|SP|ByeAlex|Curtis|T. Danny|Azahriah|Desh|Krúbi|Beton.Hofi|Dzsúdló',
      6: 'Lovasi András|Kispál|Kiss Tibi|Lukács László|Sidi|Gáspár Laci|Molnár Ferenc|Takács Nikolas|Fehérvári Gábor Alfréd|Kökény Attila',
      7: 'Bebe|Varga Viktor|Kállay-Saunders András|Szabó Ádám|Veréb Tamás|Kelemen Kabátban|Pixa|Lotfi Begi|Wellhello|Diaz'
    }
  },
  {
    id: 'kr3_hu_magyar_gyerekdal',
    group: 'magyarorszag',
    topicTag: 'Zene',
    prompt: 'Ismert magyar gyerekdal vagy mondóka címe',
    hint: 'Pl. Bóbita, Süss fel nap, Micimackó',
    person: false,
    wikiHints: [
      'Magyar gyerekdalok listája',
      'Magyar mondókák',
      'Gryllus Vilmos dalai',
      'Halász Judit dalai'
    ],
    enWikiHints: [
      'Hungarian nursery rhymes',
      'Children\'s songs of Hungary',
      'Judit Halász'
    ],
    tiers: {
      1: 'Bóbita|Süss fel nap|Micimackó|Csiga-biga|Boci, boci tarka|Kiskacsa fürdik|Aki nem lép egyszerre|Én elmentem a vásárba|Katalinka, szállj el|Hopp, Juliska',
      2: 'Körtéfa|Bújj, bújj, zöld ág|Csip, csip csóka|Ecc, pecc, kimehetsz|A part alatt|Hull a pelyhes fehér hó|Mennyből az angyal|Télapó itt van|Fehér liliomszál|Süti, süti pogácsát',
      3: 'Kerekecske, gombocska|Hüvelykujjam almafa|Ciróka-maróka|Zipp, zapp|Szitál, szitál|Kiszámoló|Kő, papír, olló|Egyedem-begyedem|Tente, baba, tente|Csicsíja, babája',
      4: 'Alma a fa alatt|Mókuska, mókuska|A róka és a holló|Kiskarácsony, nagykarácsony|Itt a farsang|Áll a bál|Gryllus|Borsószem hercegkisasszony|Mazsola|Vuk dala',
      5: 'Pom Pom dala|Süsü dala|Misi mókus dala|Kukori és Kotkoda|Frakk dala|Vízipók dala|Kockásfülű nyúl|Pitypang|A kisgömböc|A kiskakas gyémánt félkrajcárja',
      6: 'Boldog születésnapot|Jó estét|Hejhó|Megy a gőzös|Érik a szőlő|Tavaszi szél|Zöld erdőben|Szállj, szállj|Kis kece lányom|Bújj, bújj, medve',
      7: 'Esik az eső|Fúj a szél|Süt a nap|Kiskutya, nagykutya|Cirmos cica, haj|Mackó, mackó|Ugorj ki a bokorból|Zene-bona|Dörmögő Dömötör|KerekMese'
    }
  },
  {
    id: 'kr3_hu_magyar_radios_musorvezeto',
    group: 'magyarorszag',
    topicTag: 'Média',
    prompt: 'Ismert magyar rádiós vagy tévés műsorvezető, riporter',
    hint: 'Pl. Friderikusz Sándor, Sebestyén Balázs',
    person: true,
    wikiHints: [
      'Magyar műsorvezetők listája',
      'Magyar rádiós műsorvezetők',
      'Friderikusz Sándor',
      'Sebestyén Balázs'
    ],
    enWikiHints: [
      'Hungarian television presenters',
      'Sándor Friderikusz',
      'Balázs Sebestyén'
    ],
    tiers: {
      1: 'Friderikusz Sándor|Sebestyén Balázs|Vágó István|Vitray Tamás|Kudlik Júlia|Rózsa György|Gundel Takács Gábor|Istenes Bence|Lilu|Ördög Nóra',
      2: 'Tilla|Till Attila|Jakupcsek Gabriella|Stahl Judit|Sváby András|Bochkor Gábor|Boros Lajos|Vadon Jani|Rákóczi Feri|Kovács Kokó István',
      3: 'D. Tóth Kriszta|Máté Kriszta|Erős Antónia|Szellő István|Marsai Anikó|Gáspár Győző|Ábel Anita|Liptai Claudia|Kasza Tibi|Majka',
      4: 'Kárász Róbert|Pachmann Péter|Rónai Egon|Krizsó Szilvia|Báthory|Kálmán Olga|Krug Emília|Szabó G. László|Bárdos András|Havas Henrik',
      5: 'Puzsér Róbert|Kovács András Péter|Bödőcs Tibor|Hadházi László|Kőhalmi Zoltán|Dombóvári István|Aranyosi Péter|Kormos Anett|Janklovics Péter|Kovács Ákos',
      6: 'Mádai Vivien|Iszak Eszter|Puskás Peti|Kiss Ramóna|Lékai-Kiss Ramóna|Miller Dávid|Sárosi|Szujó Zoltán|Wéber Gábor|Hajdú B. István',
      7: 'Bálint Antónia|Köllő Babett|Tóth Gabi|Stohl András|Járai Máté|Kovács Patrícia|Kamarás Iván|Nagy Ervin|Árpa Attila|Szabó Győző'
    }
  },
  {
    id: 'kr3_hu_magyar_hirado_ujsagiro',
    group: 'magyarorszag',
    topicTag: 'Média',
    prompt: 'Ismert magyar újságíró, publicista vagy híradós',
    hint: 'Pl. Vágó István, Bombera Krisztina',
    person: true,
    wikiHints: [
      'Magyar újságírók listája',
      'Magyar híradósok',
      'Magyar publicisták',
      'Oknyomozó újságírók Magyarországon'
    ],
    enWikiHints: [
      'Hungarian journalists',
      'Media of Hungary',
      'Television in Hungary'
    ],
    tiers: {
      1: 'Vágó István|Bombera Krisztina|Erős Antónia|Szellő István|Sváby András|Rónai Egon|Kálmán Olga|Havas Henrik|Bárdos András|Máté Kriszta',
      2: 'Krizsó Szilvia|D. Tóth Kriszta|Mártonffy|Bayer Zsolt|Hont András|Ceglédi Zoltán|Puzsér Róbert|Schiffer András|Tóta W. Árpád|Uj Péter',
      3: 'Bede Márton|Sarkadi Zsolt|Dezső András|Pethő András|Vorák Anita|Ács Dániel|Fábián Tamás|Kaufmann Balázs|Szilli Nóra|Nádori Péter',
      4: 'Krug Emília|Pachmann Péter|Kárász Róbert|Marsai Anikó|Gáspár|Bálint|Mészáros|Váradi|Gulyás Balázs|Kéri László',
      5: 'Bolla Zsolt|Rákay Philip|Szentesi Éva|Borsi|Lévai Balázs|Al Ghaoui Hesna|Vujity Tvrtko|Kepes András|Frei Tamás|Juszt László',
      6: 'Vitray Tamás|Kudlik Júlia|Endrei Judit|Pálffy István|Szalay Ádám|Gundel Takács Gábor|Hajdú B. István|Knézy Jenő|Faragó Richard|Méhes Gábor',
      7: 'Botos Tamás|Bánáti Anna|Bíró Marianna|Cseke Balázs|Dull Szabolcs|Főző|Herczeg Márk|Joób Sándor|Magyari Péter|Panyi Szabolcs'
    }
  },
  {
    id: 'kr3_hu_magyar_szinkronszinesz',
    group: 'magyarorszag',
    topicTag: 'Média',
    prompt: 'Ismert magyar szinkronszínész',
    hint: 'Pl. Kránitz Lajos, Für Anikó, Sinkovits-Vitay András',
    person: true,
    wikiHints: [
      'Magyar szinkronszínészek listája',
      'Magyar szinkron',
      'Kránitz Lajos',
      'Für Anikó'
    ],
    enWikiHints: [
      'Voice acting in Hungary',
      'Hungarian voice actors',
      'Dubbing in Hungary'
    ],
    tiers: {
      1: 'Kránitz Lajos|Für Anikó|Sinkovits-Vitay András|Kautzky Armand|Csankó Zoltán|Szacsvay László|Kálid Artúr|Gesztesi Károly|Stohl András|Lippai László',
      2: 'Hujber Ferenc|Csőre Gábor|Kőszegi Ákos|Rékasi Károly|Fekete Ernő|Nagy Ervin|Kálmánchelyi Zoltán|Széles Tamás|Varga Gábor|Dörner György',
      3: 'Vass Gábor|Kovács Nóra|Kisfalvi Krisztina|Németh Borbála|Pikali Gerda|Solecki Janka|Zsigmond Tamara|Bognár Anna|Bogdányi Titanilla|Kossuth Gábor',
      4: 'Rosta Sándor|Forgács Péter|Józsa Imre|Kerekes József|Reviczky Gábor|Harsányi Gábor|Csuja Imre|Márton András|Koroknay Géza|Varga Tamás',
      5: 'Bolla Róbert|Kassai Károly|Gáspár Sándor|Gáspár Tibor|Kamarás Iván|Miller Zoltán|Szabó Sipos Barnabás|Selmeczi Roland|Király Attila|Bozsó Péter',
      6: 'Magyar Bálint|Markovics Tamás|Szabó Máté|Fekete Zoltán|Pálfai Péter|Koncz István|Breyer Zoltán|Seder Gábor|Kajtár Róbert|Kardos Gábor',
      7: 'Tóth Enikő|Kerekes Viktória|Balázsovits Edit|Málnai Zsuzsa|Tímár Éva|Kovács Vanda|Kéri Kitty|Szávai Viktória|Peller Anna|Peller Mariann'
    }
  },
  {
    id: 'kr3_hu_magyar_szinmuveszno',
    group: 'magyarorszag',
    topicTag: 'Kultúra',
    prompt: 'Ismert magyar színésznő',
    hint: 'Pl. Törőcsik Mari, Udvaros Dorottya, Eszenyi Enikő',
    person: true,
    wikiHints: [
      'Magyar színésznők listája',
      'Kossuth-díjas színésznők',
      'Törőcsik Mari',
      'Udvaros Dorottya'
    ],
    enWikiHints: [
      'Hungarian actresses',
      'Mari Törőcsik',
      'Dorottya Udvaros'
    ],
    tiers: {
      1: 'Törőcsik Mari|Udvaros Dorottya|Eszenyi Enikő|Básti Juli|Pogány Judit|Molnár Piroska|Hernádi Judit|Halász Judit|Kovács Patrícia|Ónodi Eszter',
      2: 'Kerekes Éva|Borbély Alexandra|Nagy Katica|Szávai Viktória|Trokán Nóra|Gryllus Dorka|Schell Judit|Balsai Móni|Pálmai Anna|Szamosi Zsófia',
      3: 'Psota Irén|Ruttkai Éva|Tolnay Klári|Gobbi Hilda|Dayka Margit|Karády Katalin|Kiss Manyi|Domján Edit|Bulla Elma|Sulyok Mária',
      4: 'Hámori Gabriella|Kováts Adél|Fesztbaum Béla|Für Anikó|Kovács Nóra|Kútvölgyi Erzsébet|Igó Eva|Pap Vera|Piros Ildikó|Almási Éva',
      5: 'Bodor Böbe|Bodrogi Enikő|Csákányi Eszter|Fullajtár Andrea|Rezes Judit|Jordán Adél|Péterfy Bori|Liptai Claudia|Ábel Anita|Pokorny Lia',
      6: 'Tóth Ildikó|Tóth Auguszta|Szirtes Ági|Nagy-Kálózy Eszter|Kéri Kitty|Varga Mária|Vári Éva|Szilágyi Enikő|Kerekes Viktória|Tenki Réka',
      7: 'Dobó Kata|Gubás Gabi|Oroszlán Szonja|Tompos Kátya|Gálvölgyi|Mészáros Blanka|Kovács Dorottya|Rujder Vivien|Mentes Júlia|Walters Lili'
    }
  },
  {
    id: 'kr3_hu_magyar_ferfi_szinesz',
    group: 'magyarorszag',
    topicTag: 'Kultúra',
    prompt: 'Ismert magyar férfi színész',
    hint: 'Pl. Latinovits Zoltán, Sinkovits Imre, Csányi Sándor',
    person: true,
    wikiHints: [
      'Magyar színészek listája',
      'A Nemzet Színészei',
      'Latinovits Zoltán',
      'Sinkovits Imre'
    ],
    enWikiHints: [
      'Hungarian actors',
      'Zoltán Latinovits',
      'Imre Sinkovits'
    ],
    tiers: {
      1: 'Latinovits Zoltán|Sinkovits Imre|Csányi Sándor|Kern András|Koltai Róbert|Gálvölgyi János|Bodrogi Gyula|Reviczky Gábor|Eperjes Károly|Nagy Ervin',
      2: 'Kulka János|Csuja Imre|Máté Gábor|Kaszás Attila|Stohl András|Kamarás Iván|Fenyő Iván|Szabó Győző|Mucsi Zoltán|Scherer Péter',
      3: 'Bujtor István|Bessenyei Ferenc|Páger Antal|Jávor Pál|Kabaré|Kabos Gyula|Latabár Kálmán|Ráday Imre|Garas Dezső|Haumann Péter',
      4: 'Tahi Tóth László|Kállai Ferenc|Agárdy Gábor|Avar István|Szabó Gyula|Darvas Iván|Mensáros László|Kőműves Sándor|Major Tamás|Pálos György',
      5: 'Thuróczy Szabolcs|Trill Zsolt|Kocsis Gergely|Elek Ferenc|Keresztes Tamás|Fekete Ernő|Mészáros Béla|Nagy Zsolt|Lengyel Tamás|Kovács Krisztián',
      6: 'Polgár Csaba|Mácsai Pál|Bálint András|Cserhalmi György|Lukács Sándor|Blaskó Péter|Tordy Géza|Benedek Miklós|Sztankay István|Huszti Péter',
      7: 'Orosz Ákos|Wunderlich József|Brasch Bence|Ember Márk|Király Dániel|Tasnádi Bence|Bányai Kelemen Barna|Józsa Imre|Rékasi Károly|Kautzky Armand'
    }
  },
  {
    id: 'kr3_hu_magyar_kortars_iro',
    group: 'magyarorszag',
    topicTag: 'Irodalom',
    prompt: 'Kortárs vagy 21. századi magyar író vagy költő',
    hint: 'Pl. Krasznahorkai László, Nádas Péter, Dragomán György',
    person: true,
    wikiHints: [
      'Kortárs magyar írók listája',
      'Kortárs magyar költők',
      'Krasznahorkai László',
      'Nádas Péter'
    ],
    enWikiHints: [
      'Contemporary Hungarian writers',
      'László Krasznahorkai',
      'Péter Nádas'
    ],
    tiers: {
      1: 'Krasznahorkai László|Nádas Péter|Dragomán György|Esterházy Péter|Kertész Imre|Spiró György|Závada Pál|Tóth Krisztina|Grecsó Krisztián|Háy János',
      2: 'Rakovszky Zsuzsa|Szabó T. Anna|Varró Dániel|Lackfi János|Kemény István|Térey János|Borbély Szilárd|Kukorelly Endre|Garaczi László|Bereményi Géza',
      3: 'Darvasi László|Bodor Ádám|Parti Nagy Lajos|Kovács András Ferenc|Oravecz Imre|Tandori Dezső|Kárpáti Péter|Bartis Attila|Bán Zsófia|Tompa Andrea',
      4: 'Cserna-Szabó András|Barnás Ferenc|Pál Dániel Levente|Erdős Virág|Krusovszky Dénes|Németh Gábor|Márton László|Temesi Ferenc|Vámos Miklós|Békés Pál',
      5: 'Szvoren Edina|Potozky László|Fehér Béla|Mán-Várhegyi Réka|Závada Péter|Simon Márton|Pion István|Fekete Vince|Láng Zsolt|Keresztury Tibor',
      6: 'Karafiáth Orsolya|Kiss Noémi|Selyem Zsuzsa|Szécsi Noémi|Ugron Zsolna|Bán Mór|Kondor Vilmos|Böszörményi Gyula|Nyáry Krisztián|Romsics Ignác',
      7: 'Bíró Szabolcs|Gárdos Péter|Kovács Kristóf|Mészöly Ágnes|Péterfy Gergely|Péterfy-Novák Éva|Szlavicsek Judit|Tóth Gábor Ákos|Varga Bálint|Vízkelety'
    }
  },
  {
    id: 'kr3_hu_magyar_gyerek_iro',
    group: 'magyarorszag',
    topicTag: 'Irodalom',
    prompt: 'Ismert magyar meseíró vagy ifjúsági szerző',
    hint: 'Pl. Lázár Ervin, Fekete István, Janikovszky Éva',
    person: true,
    wikiHints: [
      'Magyar meseírók listája',
      'Magyar ifjúsági írók',
      'Lázár Ervin',
      'Janikovszky Éva'
    ],
    enWikiHints: [
      'Hungarian children\'s writers',
      'Ervin Lázár',
      'Éva Janikovszky'
    ],
    tiers: {
      1: 'Lázár Ervin|Fekete István|Janikovszky Éva|Csukás István|Bálint Ágnes|Marék Veronika|Kormos István|Nemes Nagy Ágnes|Weöres Sándor|Zelk Zoltán',
      2: 'Tamkó Sirató Károly|Gazdag Erzsi|Móra Ferenc|Gárdonyi Géza|Molnár Ferenc|Benedek Elek|Illyés Gyula|Jankovics Marcell|Dargay Attila|Romhányi József',
      3: 'Kányádi Sándor|Varga Katalin|Fésűs Éva|Tarbay Ede|Szepes Mária|Thury Zsuzsa|Gál Sándor|Dénes György|Tóth Eszter|Simai Mihály',
      4: 'Berg Judit|Bosnyák Viktória|Finni|Finny|Finny Petra|Lackfi János|Varró Dániel|Kovács András Ferenc|Tóth Krisztina|Szabó T. Anna',
      5: 'Dániel András|Wéber Anikó|Kertész Erzsi|Mészöly Ágnes|Vadadi Adrienn|Pásztohy Panka|Harcos Bálint|Bartos Erika|Böszörményi Gyula|Kalmár Ágnes',
      6: 'Boldizsár Ildikó|Tasnádi István|Nógrádi Gábor|Békés Pál|Böszörményi|Rónaszegi Miklós|Török Sándor|Kovács Klára|Kovács Barbara|Kollár Árpád',
      7: 'Gévai Csilla|Gimesi Dóra|Győri Hanna|Háy János|Kádár Annamária|Majoros Nóra|May Szilvia|Molnár T. Eszter|Nyulász Péter|Szegedi Katalin'
    }
  }
);
