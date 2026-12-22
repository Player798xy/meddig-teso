window.MEDDIG_CATEGORIES = window.MEDDIG_CATEGORIES || [];
window.MEDDIG_CATEGORIES.push(
  {
    id: 'kr3_alt_jatszoter_elem',
    group: 'altalanos',
    topicTag: 'Város',
    prompt: 'Játszótéri játék vagy szabadtéri eszköz',
    hint: 'Pl. Hinta, csúszda, homokozó, mászóka',
    person: false,
    wikiHints: ['Játszótér', 'Hinta', 'Csúszda', 'Homokozó', 'Mászóka', 'Körhinta'],
    enWikiHints: ['Playground', 'Swing', 'Slide'],
    tiers: {
      1: 'hinta|csúszda|homokozó|mászóka|mérleghinta|körhinta|libikóka|fészekhinta|babahinta|trambulin',
      2: 'mászófal|kötélpálya|drótkötélpálya|vár|játékvár|hajó|kiskocsi|gumilap|pad|ivókút',
      3: 'rugós játék|rugós ló|rugós motor|egyensúlyozó|gerenda|alagút|mászóháló|piramis|kötélháló|létra',
      4: 'szélmalom|periszkóp|beszélőcső|hangcső|számláló|labirintus|távcső|kormánykerék|harang|xilofon',
      5: 'mezítlábas ösvény|sárkonyha|vizes játék|pumpa|csatorna|zsilip|homokmalom|vödör|lapát|gereblye',
      6: 'slackline|parkour elem|fitneszpark|húzódzkodó|tolódzkodó|bordásfal|lépcső|rámpa|híd|függőhíd',
      7: 'forgószék|bölcsőhinta|csigaház|kupola|fészek|pókháló|bambuszerdő|totemoszlop|napóra|krétatábla'
    }
  },
  {
    id: 'kr3_alt_park_elem',
    group: 'altalanos',
    topicTag: 'Természet',
    prompt: 'Dolog, ami egy városi parkban található',
    hint: 'Pl. Szökőkút, sétány, virágágyás, madáretető',
    person: false,
    wikiHints: ['Közpark', 'Szökőkút', 'Sétány', 'Virágágyás', 'Madáretető', 'Pavilon'],
    enWikiHints: ['Urban park', 'Fountain', 'Gazebo'],
    tiers: {
      1: 'pad|fa|bokor|gyep|pázsit|sétány|szökőkút|virágágyás|szemetes|lámpa',
      2: 'kandeláber|madáretető|madárodú|szobor|emlékmű|játszótér|kutyafuttató|tó|híd|stég',
      3: 'pavilon|filagória|pergola|lugas|sövény|fűzfa|nyárfa|platán|gesztenyefa|tulipán',
      4: 'kerékpárút|futópálya|fitneszpark|ivókút|információs tábla|térkép|zászlórúd|óra|virágóra|kerítés',
      5: 'kőpad|piknikasztal|sakkasztal|zenepavilon|színpad|amfiteátrum|lépcső|támfal|kavicsos út|mulcs',
      6: 'vízmedence|csobogó|kacsák|hattyúk|mókus|galamb|varjú|kőoroszlán|mellszobor|emléktábla',
      7: 'esőkert|méhlegelő|rovarszálló|komposztáló|öntözőrendszer|szórófej|szolárlámpa|napelem|beléptető|kapu'
    }
  },
  {
    id: 'kr3_alt_erdo_elovilag_elem',
    group: 'altalanos',
    topicTag: 'Természet',
    prompt: 'Dolog, amit egy erdőben találhatsz vagy láthatsz',
    hint: 'Pl. Gomba, moha, toboz, farönk, patak',
    person: false,
    wikiHints: ['Erdő', 'Gomba', 'Moha', 'Toboz', 'Patak', 'Páfrány'],
    enWikiHints: ['Forest', 'Mushroom', 'Moss'],
    tiers: {
      1: 'fa|bokor|levél|avar|gomba|moha|toboz|ág|gally|farönk',
      2: 'fatuskó|gyökér|patak|forrás|szikla|kő|ösvény|tisztás|fészek|odú',
      3: 'páfrány|borostyán|zuzmó|gyanta|kéreg|makk|gesztenye|csipkebogyó|galagonya|szeder',
      4: 'málna|vadepre|csiga|hangyaboly|pókháló|toll|agancs|lábnyom|vaddisznó|őz',
      5: 'róka|borz|mókus|sün|béka|szalamandra|harkály|bagoly|kakukk|szajkó',
      6: 'les|vadles|etető|sózó|turistajelzés|forrásház|esőbeálló|szénégető|favágás|farakás',
      7: 'humusz|tőzeg|gyöngyvirág|medvehagyma|hóvirág|kankalin|harangvirág|gyűszűvirág|szarvasgomba|taplógomba'
    }
  },
  {
    id: 'kr3_alt_tengerpart_elem',
    group: 'altalanos',
    topicTag: 'Természet',
    prompt: 'Dolog, amit a tengerparton látsz vagy találsz',
    hint: 'Pl. Kagyló, homokvár, hullám, napernyő',
    person: false,
    wikiHints: ['Tengerpart', 'Kagyló', 'Homokvár', 'Hullám', 'Napernyő', 'Világítótorony'],
    enWikiHints: ['Beach', 'Seashell', 'Sandcastle'],
    tiers: {
      1: 'homok|víz|hullám|kagyló|napernyő|törölköző|napozóágy|homokvár|kavics|szikla',
      2: 'csiga|rák|tengericsillag|medúza|hínár|alga|sirály|naptej|napszemüveg|szalmakalap',
      3: 'uszadékfa|csónak|vitorlás|jacht|hajó|móló|világítótorony|mentőöv|mentőcsónak|bója',
      4: 'szélzsák|zászló|zuhanyzó|öltöző|bár|sétány|pálmafa|dűne|öböl|fok',
      5: 'lagúna|korall|szivacs|tengerisün|polip|delfin|fóka|bálna|szemüveg|búvárszemüveg',
      6: 'pipa|uszony|szörfdeszka|vitorla|jet ski|banánhajó|vízibicikli|gumimatrac|strandlabda|frizbi',
      7: 'tajték|apály|dagály|sókristály|borostyán|palackposta|kagylóhéj|csigaház|halászháló|horgászbot'
    }
  },
  {
    id: 'kr3_alt_hegyvidek_elem',
    group: 'altalanos',
    topicTag: 'Természet',
    prompt: 'Dolog, amit a hegyekben látsz vagy használsz',
    hint: 'Pl. Sílift, hütté, szikla, menedékház',
    person: false,
    wikiHints: ['Hegység', 'Sílift', 'Hütte', 'Szikla', 'Menedékház', 'Gleccser'],
    enWikiHints: ['Mountain', 'Ski lift', 'Glacier'],
    tiers: {
      1: 'szikla|csúcs|hó|fenyő|sílift|sípálya|menedékház|hütte|ösvény|völgy',
      2: 'síléc|síbot|snowboard|bakancs|hátizsák|túrabot|távcső|iránytű|térkép|kulacs',
      3: 'gleccser|lavina|vízesés|patak|hegyi tó|szakadék|szurdok|barlang|gerinc|nyereg',
      4: 'felvonó|kabinos felvonó|üléses lift|hóágyú|hókotró|ratrak|zermatt|kereszt|kilátó|kőhalom',
      5: 'zergék|mormota|sas|havasi gyopár|tárnics|boróka|törpefenyő|alpesi rét|legelő|tehenek',
      6: 'kolomp|karabiner|kötél|hágóvas|jégcsákány|sisak|hálózsák|sátor|főző|termosz',
      7: 'morena|karr|dolina|zsomboly|karszt|mészkő|gránit|bazalt|vulkáni kráter|gejzír'
    }
  },
  {
    id: 'kr3_alt_farm_targy',
    group: 'altalanos',
    topicTag: 'Vidék',
    prompt: 'Dolog vagy gép, ami egy tanyán vagy farmon van',
    hint: 'Pl. Traktor, istálló, szalmabála, itató',
    person: false,
    wikiHints: ['Tanya', 'Traktor', 'Istálló', 'Szalmabála', 'Itató', 'Siló'],
    enWikiHints: ['Farm', 'Tractor', 'Barn'],
    tiers: {
      1: 'traktor|istálló|szalmabála|széna|pajta|ól|kerítés|kút|itató|vályú',
      2: 'pótkocsi|kombájn|eke|borona|kasza|villa|ásó|kapa|lapát|talicska',
      3: 'siló|magtár|csűr|góré|tyúkól|kacsaúsztató|karám|legelő|villanypásztor|kapu',
      4: 'fejőgép|tejeskanna|szita|daráló|morzsoló|szecskavágó|bálázó|vetőgép|permetező|műtrágyaszóró',
      5: 'lószerszám|nyereg|kantár|patkó|hám|szekér|kocsi|taliga|köszörűkő|fűrészbak',
      6: 'méhkas|kaptár|füstölő|pergető|keltetőgép|etetőautomata|szénaboglya|kazal|trágyadomb|komposztáló',
      7: 'szivattyú|szélkerék|aggregátor|láncfűrész|fűkasza|metszőolló|kötözőmadzag|zsák|mérleg|mázsa'
    }
  },
  {
    id: 'kr3_alt_noveny_resze',
    group: 'altalanos',
    topicTag: 'Természet',
    prompt: 'Növény vagy virág része',
    hint: 'Pl. Gyökér, szár, levél, szirom, bimbó',
    person: false,
    wikiHints: ['Növény', 'Virág', 'Gyökér', 'Szár', 'Levél', 'Szirom'],
    enWikiHints: ['Plant', 'Flower', 'Root'],
    tiers: {
      1: 'gyökér|szár|levél|virág|szirom|bimbó|mag|termés|ág|törzs',
      2: 'porzó|bibe|csészelevél|virágpor|nektár|kacs|tüske|tövis|gyümölcs|kéreg',
      3: 'hagyma|gumó|rizóma|indák|gyökértörzs|hajszálgyökér|főgyökér|oldalgyökér|levélnyél|levéllemez',
      4: 'levélerezet|főér|mellékér|gázcserenyílás|kutikula|epidermisz|bél|háncs|kambium|évgyűrű',
      5: 'maghéj|sziklevél|csíra|gyököcske|rügy|csúcsrügy|oldalrügy|virágrügy|levélrügy|hónaljrügy',
      6: 'virágzat|fürt|ernyő|kalász|torzsa|fészek|bogernyő|füzér|buga|fellevelek',
      7: 'magház|petefészek|bibeszál|bibefeje|portok|porzószál|takarólevél|lepel|kocsány|virágágy'
    }
  },
  {
    id: 'kr3_alt_fa_resze_tipus',
    group: 'altalanos',
    topicTag: 'Természet',
    prompt: 'Fa része vagy fafajta faanyagként',
    hint: 'Pl. Kéreg, lomb, tölgy, bükk, fenyő',
    person: false,
    wikiHints: ['Fa', 'Kéreg', 'Lomb', 'Tölgy', 'Bükk', 'Fenyő'],
    enWikiHints: ['Tree', 'Bark', 'Oak'],
    tiers: {
      1: 'törzs|ág|lomb|kéreg|gyökér|levél|tölgy|bükk|fenyő|nyír',
      2: 'dió|cseresznye|akác|juhar|kőris|hárs|fűz|nyár|szil|gesztenye',
      3: 'lucfenyő|erdeifenyő|feketefenyő|vörösfenyő|cédrus|mahagóni|ében|tikfa|bambusz|parafa',
      4: 'gyertyán|éger|platán|nyárfa|rezgőnyár|szomorúfűz|berkenye|galagonya|mogyoró|mandula',
      5: 'korona|gally|hajtás|rügy|tuskó|évgyűrű|bél|szíjács|geszt|gyanta',
      6: 'toboz|makk|barka|tűlevél|kambium|háncs|fűrészáru|deszka|gerenda|palló',
      7: 'furnér|rétegelt lemez|farostlemez|forgatácslemez|parketta|zsindely|balsa|szantál|rózsafa|pálma'
    }
  },
  {
    id: 'kr3_alt_noveny_apolas',
    group: 'altalanos',
    topicTag: 'Otthon',
    prompt: 'Kertészkedési vagy növényápolási tevékenység',
    hint: 'Pl. Öntözés, metszés, ültetés, gyomlálás',
    person: false,
    wikiHints: ['Kertészet', 'Öntözés', 'Metszés', 'Ültetés', 'Gyomlálás', 'Komposztálás'],
    enWikiHints: ['Gardening', 'Pruning', 'Watering'],
    tiers: {
      1: 'öntözés|locsolás|ültetés|metszés|gyomlálás|kapálás|gereblyézés|fűnyírás|permetezés|trágyázás',
      2: 'átültetés|palántázás|vetés|tápozás|mulcsozás|komposztálás|ásás|szántás|betakarítás|szedés',
      3: 'szellőztetés|gyepszellőztetés|gallyazás|ritkítás|csípés|kötözés|karózás|támrendszer építés|oltás|szemzés',
      4: 'dugványozás|bujtás|tőosztás|maggyűjtés|csíráztatás|edzés|teleltetés|fagyvédelem|árnyékolás|takarás',
      5: 'talajlazítás|rotálás|sziklakert építés|térkövezés|szegélynyírás|sövénynyírás|lombseprés|levegőztetés|párásítás|tisztítás',
      6: 'távolítás|elhalt részek levágása|kártevőirtás|csigairtás|gombairtás|talajvizsgálat|ph-mérés|vízelvezetés|csepegtető öntözés|esővízgyűjtés',
      7: 'zöldmetszés|téli metszés|alakító metszés|ifjító metszés|termésritkítás|porzás|beporzás|fényigény vizsgálat|öntözőrendszer állítás|komposztforgatás'
    }
  },
  {
    id: 'kr3_alt_emlos_testresz',
    group: 'altalanos',
    topicTag: 'Természet',
    prompt: 'Állati testrész vagy külső jellemző',
    hint: 'Pl. Paták, szarv, mancs, pikkely, toll',
    person: false,
    wikiHints: ['Anatómia', 'Pata', 'Szarv', 'Mancs', 'Pikkely', 'Toll'],
    enWikiHints: ['Animal', 'Hoof', 'Feather'],
    tiers: {
      1: 'mancs|karom|farok|fül|szőr|bunda|toll|szárny|csőr|pata',
      2: 'szarv|agancs|agyar|bajusz|sörény|púp|ormány|uszony|kopoltyú|pikkely',
      3: 'páncél|tüske|sörte|gyapjú|pehely|uszonyok|tapogató|csáp|fullánk|méregfog',
      4: 'pofazacskó|taréj|lebernyeg|torokzacskó|erszény|tőgy|búb|sarkantyú|úszóhártya|ragasztóujj',
      5: 'tépőfog|metszőfog|őrlőfog|szájszerv|pödörnyelv|kagyló|orrlyuk|szaruhártya|tapadókorong|szőrzet',
      6: 'bőrredő|faroktoll|evezőtoll|takarótoll|bálaszila|zsírréteg|szalonna|faggyúmirigy|illatmirigy|szemhéj',
      7: 'pislogóhártya|bőrlebeny|pikkelypáncél|csontlemez|hólyag|úszóhólyag|szívókorong|selyemszemölcs|fülkagyló|szájpadlás'
    }
  },
  {
    id: 'kr3_alt_allati_hang',
    group: 'altalanos',
    topicTag: 'Természet',
    prompt: 'Állati hang vagy hangutánzó ige',
    hint: 'Pl. Ugatás, nyávogás, csiripelés, bőgés',
    person: false,
    wikiHints: ['Hangutánzó szó', 'Ugatás', 'Nyávogás', 'Csiripelés', 'Bőgés', 'Üvöltés'],
    enWikiHints: ['Animal sound', 'Bark', 'Meow'],
    tiers: {
      1: 'ugatás|nyávogás|csiripelés|bőgés|üvöltés|ordítás|nyihogás|röfögés|bégetés|mekegés',
      2: 'gágogás|hápogás|kotkodácsolás|kukorékolás|csipogás|búgás|károgás|huhogás|brekegés|sziszegés',
      3: 'dorombolás|morgás|vakkantás|vinnyogás|vonítás|csaholás|nyüszítés|prüszkölés|horkantás|visítás',
      4: 'zümmögés|ciripelés|berregés|zsongás|döngés|csicsergés|fütyülés|trillázás|kattogás|csattogás',
      5: 'búgó hang|trombitálás|makogás|vijjogás|rikoltás|rikácsolás|gurgulázás|klattyogás|kelepelés|kopácsolás',
      6: 'cincogás|sípolás|nyekergés|búbú|kár|vau|miau|nyihaha|muu|bee',
      7: 'vicsorgás|háp|gágá|csip|kukurikú|brekeke|kwa|szisszenés|mormogás|dünnyögés'
    }
  },
  {
    id: 'kr3_alt_allat_lakhely',
    group: 'altalanos',
    topicTag: 'Természet',
    prompt: 'Állat élőhelye vagy épített búvóhelye',
    hint: 'Pl. Fészek, odú, kaptár, akvárium, ól',
    person: false,
    wikiHints: ['Élőhely', 'Fészek', 'Odú', 'Kaptár', 'Akvárium', 'Istálló'],
    enWikiHints: ['Habitat', 'Nest', 'Beehive'],
    tiers: {
      1: 'fészek|odú|kaptár|méhkas|akvárium|ól|istálló|kutyaól|barlang|üreg',
      2: 'terrárium|kalitka|ketrec|karám|legelő|madárház|tyúkól|kacsaház|sertésól|akol',
      3: 'hangyaboly|darázsfészek|termésfészek|vár|hódvár|pókháló|gubó|báb|kagylóhéj|csigaház',
      4: 'rókalyuk|borzvár|vakondtúrás|pocoklyuk|egérlyuk|vackol|vackot|menedék|odva|sziklahasadék',
      5: 'volier|madárodú|denevérodú|rovarszálló|süngarázs|halastó|medence|delfinárium|állatkert|rezervátum',
      6: 'kifutó|karantén|ellőbox|keltető|csibenevelő|szállítóbox|hordozó|bölcső|sziklakert|mocsár',
      7: 'szavanna|dzsungel|tajga|tundra|puszta|sztyepp|sivatag|oázis|korallzátony|mangrove'
    }
  },
  {
    id: 'kr3_alt_szarnyas_baromfi',
    group: 'altalanos',
    topicTag: 'Természet',
    prompt: 'Baromfi vagy házi szárnyas fajta',
    hint: 'Pl. Tyúk, kacsa, liba, pulyka, fürj',
    person: false,
    wikiHints: ['Baromfi', 'Tyúk', 'Kacsa', 'Liba', 'Pulyka', 'Fürj'],
    enWikiHints: ['Poultry', 'Chicken', 'Duck'],
    tiers: {
      1: 'tyúk|kakas|csirke|kacsa|liba|lúd|pulyka|gyöngytyúk|fürj|galamb',
      2: 'páva|strucc|emu|fácán|fogoly|néma kacsa|pézsma kacsa|pekingi kacsa|magyar kacsa|kendermagos',
      3: 'brahma|cochin|orpington|rhode island|leghorn|plymouth|sussex|australorp|bantam|selyemtyúk',
      4: 'erdélyi kopasznyakú|magyar tyúk|magyar sárga|magyar fehér|magyar lúd|fodros lúd|toulouse-i lúd|emdeni lúd|landesi lúd|indiai futókacsa',
      5: 'törpekakas|törpetyúk|búbos tyúk|szakállas tyúk|nandu|kivi|kagú|húsliba|tojólúd|tojótyúk',
      6: 'broyler|húscsirke|kappan|jérce|gácsér|gúnár|tojó|puli|pulykakakas|gyöngyös',
      7: 'karvalygalamb|postagalamb|díszgalamb|keringő|pávagalamb|budapesti magasröptű|szegedi magasszálló|egri kék|mondain|king'
    }
  },
  {
    id: 'kr3_alt_edesvizi_hal',
    group: 'altalanos',
    topicTag: 'Természet',
    prompt: 'Európában vagy Magyarországon ismert édesvízi hal',
    hint: 'Pl. Ponty, harcsa, csuka, süllő, pisztráng',
    person: false,
    wikiHints: ['Ponty', 'Harcsa', 'Csuka', 'Süllő', 'Pisztráng', 'Keszeg'],
    enWikiHints: ['Freshwater fish', 'Carp', 'Pike'],
    tiers: {
      1: 'ponty|harcsa|csuka|süllő|pisztráng|keszeg|kárász|amur|busa|angolna',
      2: 'márna|compó|garda|balin|domolykó|paduc|küsz|bodorka|veresszárnyú|sügér',
      3: 'törpeharcsa|tok|viza|kecsege|sőregtok|vágótok|sebes pisztráng|szivárványos pisztráng|pénzes pér|galóca',
      4: 'kősüllő|széles kárász|ezüstkárász|dévérkeszeg|laposkeszeg|bagolykeszeg|karikakeszeg|szilvaorrú|jászkeszeg|vörösszárnyú',
      5: 'fürge cselle|szivárványos ökle|vágócsík|réti csík|kövicsík|sárga géc|botos kölönte|magyar bucó|német bucó|lápi póc',
      6: 'naphal|feketesügér|pisztrángsügér|szürkeharcsa|afrikai harcsa|menyhal|géb|tarka géb|kessler-géb|folyami géb',
      7: 'aranyhal|koi ponty|guppi|szifó|molli|neonhal|vitorláshal|diszkoszhal|szivárványhal|szívhal'
    }
  },
  {
    id: 'kr3_alt_vadallat_eu',
    group: 'altalanos',
    topicTag: 'Természet',
    prompt: 'Európában élő vadon élő emlősállat',
    hint: 'Pl. Szarvas, vaddisznó, róka, őz, borz',
    person: false,
    wikiHints: ['Európa faunája', 'Gímszarvas', 'Vaddisznó', 'Vörös róka', 'Őz', 'Borz'],
    enWikiHints: ['Wildlife of Europe', 'Red deer', 'Wild boar'],
    tiers: {
      1: 'szarvas|őz|vaddisznó|róka|farkas|medve|nyúl|mókus|sün|borz',
      2: 'hiúz|vadmacska|vidra|hód|menyét|nyest|nyuszt|görény|denevér|vakond',
      3: 'dámszarvas|jávorszarvas|rénszarvas|muflon|zergék|kőszáli kecske|mormota|ürge|hörcsög|pelé',
      4: 'aranysakál|rozsomák|sarki róka|fóka|bölény|európai bölény|tarpan|przewalski-ló|vadnyúl|üregi nyúl',
      5: 'cickány|erdei cickány|mezei pocok|vízipocok|erdei egér|vándorpatkány|házi egér|pézsmacickány|pézsmapocok|nutria',
      6: 'törpeegér|szöcskeegér|mogyorós pele|nagy pele|erdei pele|kerti pele|nyestkutya|mosómedve|hermin|nyérc',
      7: 'ibériai hiúz|európai nyérc|alpesi mormota|szibériai mókus|kaukázusi medve|skandináv farkas|vadászgörény|bölénytehén|őzgida|szarvasbika'
    }
  },
  {
    id: 'kr3_alt_afrikai_allat',
    group: 'altalanos',
    topicTag: 'Természet',
    prompt: 'Afrikában őshonos vadállat',
    hint: 'Pl. Oroszlán, zsiráf, elefánt, víziló, zebra',
    person: false,
    wikiHints: ['Afrika faunája', 'Oroszlán', 'Zsiráf', 'Elefánt', 'Víziló', 'Zebra'],
    enWikiHints: ['Wildlife of Africa', 'Lion', 'Giraffe'],
    tiers: {
      1: 'oroszlán|zsiráf|elefánt|víziló|orrszarvú|zebra|leopárd|gepárd|hiéna|gorilla',
      2: 'csimpánz|pávián|makákó|krokodil|strucc|flamingo|szurikáta|antilop|gnú|gazella',
      3: 'kafferbivaly|varacskos disznó|sakál|karakál|szervál|vadkutya|okapi|bonobó|maki|gyűrűsfarkú maki',
      4: 'impala|kudu|nyala|elands|oryx|gemsbok|hartebeest|topi|víziantilop|bozótantilop',
      5: 'fossa|fenek|sivatagi róka|földimalac|tobzán|szirtiborz|galágó|lajhármaki|mandrill|dril',
      6: 'törpe víziló|afrikai elefánt|fekete orrszarvú|szélesszájú orrszarvú|szavannavarágy|nílusi krokodil|fekete mamba|zöld mamba|köpködő kobra|marabu',
      7: 'társas szövőmadár|titkármadár|papucscsőrű madár|góliátbéka|kaméleon|varánusz|gekkó|bóbitás gyöngytyúk|sörényes farkas|hegyi gorilla'
    }
  },
  {
    id: 'kr3_alt_ausztral_allat',
    group: 'altalanos',
    topicTag: 'Természet',
    prompt: 'Ausztráliában vagy Ázsiában élő jellegzetes állat',
    hint: 'Pl. Kenguru, koala, panda, tigris, tapír',
    person: false,
    wikiHints: ['Ausztrália faunája', 'Kenguru', 'Koala', 'Óriáspanda', 'Tigris', 'Tapír'],
    enWikiHints: ['Wildlife of Australia', 'Kangaroo', 'Giant panda'],
    tiers: {
      1: 'kenguru|koala|panda|óriáspanda|tigris|orangután|kacsacsőrű emlős|emu|vombat|dingó',
      2: 'tasman ördög|hangyászsün|oposszum|wallaby|vörös panda|indiai elefánt|hópárduc|jávai orrszarvú|komodói varánusz|páva',
      3: 'kivi|kazuar|lira-madár|kookaburra|kiskakadu|sziamang|gibbon|nagyorrú majom|kóbormaki|tarsier',
      4: 'tapír|maláj tapír|jak|góral|takín|saiga|przewalski-ló|ázsiai vadlófaj|baktriai teve|kasmír kecske',
      5: 'quokka|numbat|bilby|erszényes farkas|cukormókus|szürke kenguru|fa-kenguru|füles kenguru|echidna|tüskés hangyász',
      6: 'sós vízi krokodil|szivárványlóri|hullámos papagáj|nimfa papagáj|kékgyűrűs polip|kockamedúza|tajpán|tigriskígyó|barnakígyó|vöröshátú pók',
      7: 'bengáli tigris|szibériai tigris|szumátrai tigris|maláj tigris|indokínai tigris|déli-kínai tigris|indiai orrszarvú|szumátrai orrszarvú|babirussza|anóa'
    }
  },
  {
    id: 'kr3_alt_taj_formatipus',
    group: 'altalanos',
    topicTag: 'Földrajz',
    prompt: 'Földrajzi tájforma vagy felszínalakzat',
    hint: 'Pl. Völgy, fennsík, félsziget, delta, szurdok',
    person: false,
    wikiHints: ['Felszínalakzat', 'Völgy', 'Fennsík', 'Félsziget', 'Delta', 'Szurdok'],
    enWikiHints: ['Landform', 'Valley', 'Plateau'],
    tiers: {
      1: 'hegy|völgy|síkság|domb|dombság|sziget|félsziget|fennsík|sivatag|szoros',
      2: 'kanyon|szurdok|öböl|fok|delta|torkolat|lagúna|atoll|zátony|korallzátony',
      3: 'dűne|oázis|sztyepp|puszta|szavanna|tajga|tundra|dzsungel|esőerdő|mocsár',
      4: 'láp|hágó|nyereg|gerinc|hegycsúcs|kráter|kaldera|medence|árok|hasadék',
      5: 'fjord|riasz|part|meredek part|lösszfal|szikla|sziklatű|tanúhegy|bazaltorgona|karszt',
      6: 'dolina|polje|zsomboly|cseppkőbarlang|morena|gleccser|firn|karr|homokpad|szikes',
      7: 'fjordvidék|szigettenger|szirt|sziklaszirt|terasz|hordalékkúp|zátonysor|földnyelv|turzás|isthmus'
    }
  },
  {
    id: 'kr3_alt_viz_tipus',
    group: 'altalanos',
    topicTag: 'Földrajz',
    prompt: 'Vízfolyás vagy állóvíz típusa',
    hint: 'Pl. Patak, forrás, lagúna, gleccser, mocsár',
    person: false,
    wikiHints: ['Vízrajz', 'Patak', 'Forrás', 'Lagúna', 'Gleccser', 'Mocsár'],
    enWikiHints: ['Body of water', 'River', 'Lake'],
    tiers: {
      1: 'tenger|óceán|folyó|tó|patak|forrás|vízesés|mocsár|láp|tengerszem',
      2: 'folyam|ér|csermely|zúgó|csatorna|lagúna|öböl|szoros|holtág|mellékág',
      3: 'gleccser|jéghegy|hómező|gejzír|hévíz|termálvíz|gyógyvíz|szikes tó|krátertó|hegyi tó',
      4: 'víztározó|duzzasztó|halastó|horgásztó|bányató|szökőkút|artézi kút|árapály|apály|dagály',
      5: 'zuhogó|vízlépcső|katarakta|szurdokpatak|időszakos vízfolyás|wadi|búvópatak|karsztforrás|hideg forrás|meleg forrás',
      6: 'morotva|kubikgödör|lapály|fertő|berek|zsombékos|ingovány|sár|posvány|pocsolya',
      7: 'torkolat|esztuárium|delta|limán|fjord|szigetköz|vízválasztó|talajvíz|rétegvíz|felszín alatti víz'
    }
  },
  {
    id: 'kr3_alt_idoszak_napszak',
    group: 'altalanos',
    topicTag: 'Idő',
    prompt: 'Időegység, napszak vagy évszak-kifejezés',
    hint: 'Pl. Hajnal, alkonyat, éjfél, szökőév',
    person: false,
    wikiHints: ['Idő', 'Napszak', 'Hajnal', 'Alkonyat', 'Éjfél', 'Szökőév'],
    enWikiHints: ['Time', 'Dawn', 'Midnight'],
    tiers: {
      1: 'másodperc|perc|óra|nap|hét|hónap|év|évtized|évszázad|évezred',
      2: 'hajnal|reggel|délelőtt|dél|délután|este|alkonyat|éjszaka|éjfél|pitymallat',
      3: 'tavasz|nyár|ősz|tél|szökőév|félév|negyedév|szemeszter|trimeszter|szezon',
      4: 'pillanat|szekundum|ezredmásodperc|nanoszekundum|mikroszekundum|millennium|eón|korszak|éra|ciklus',
      5: 'szürkület|szürkülettől|napkelte|napnyugta|alkony|derengés|virradat|kora reggel|késő este|nappal',
      6: 'hétköznap|hétvége|munkanap|pihenőnap|ünnepnap|szökőnap|napforduló|napéjegyenlőség|nyári időszámítás|téli időszámítás',
      7: 'lustrum|olimpiász|indikció|baktun|századforduló|ezredforduló|évforduló|délidő|ebédidő|tavaszi napéjegyenlőség'
    }
  },
  {
    id: 'kr3_alt_honap_unnep_jelleg',
    group: 'altalanos',
    topicTag: 'Idő',
    prompt: 'Időjárásra vagy évszakra jellemző tulajdonság, állapot',
    hint: 'Pl. Párás, fagyos, szeles, fülledt, napos',
    person: false,
    wikiHints: ['Időjárás', 'Párás', 'Fagyos', 'Szeles', 'Fülledt', 'Napos'],
    enWikiHints: ['Weather', 'Humid', 'Frosty'],
    tiers: {
      1: 'napos|esős|havas|szeles|felhős|ködös|fagyos|meleg|hideg|forró',
      2: 'párás|fülledt|száraz|nedves|nyirkos|csapadékos|viharos|derült|borús|szélsőséges',
      3: 'hűvös|langyos|enyhe|kellemes|tikkasztó|rekkenő|csípős|metsző|fagyoskodó|didergős',
      4: 'jeges|ónos|latyakos|sáros|szitáló|záporos|zivataros|villámlásos|jégesős|hófúvásos',
      5: 'szélcsendes|huzatos|zord|széllökéses|orkánerejű|gyenge szeles|élénk szeles|vékony felhőzetes|gomolyfelhős|bárányfelhős',
      6: 'tavaszi|nyári|őszi|téli|kánikulai|trópusi|mediterrán|szubtrópusi|sarkvidéki|alpesi',
      7: 'inverziós|frontos|melegfrontos|hidegfrontos|anticiklonális|ciklonális|szárazságos|aszályos|árvizes|párával telített'
    }
  },
);
window.MEDDIG_CATEGORIES.push(
  {
    id: 'kr3_alt_anyag_tipus',
    group: 'altalanos',
    topicTag: 'Mindennapok',
    prompt: 'Mindennapi alapanyag, amiből tárgyak készülnek',
    hint: 'Pl. Fa, üveg, műanyag, kerámia, gumi',
    person: false,
    wikiHints: ['Alapanyag', 'Fa', 'Üveg', 'Műanyag', 'Kerámia', 'Gumi'],
    enWikiHints: ['Material', 'Glass', 'Ceramic'],
    tiers: {
      1: 'fa|üveg|műanyag|fém|vas|acél|papír|karton|szövet|bőr',
      2: 'kerámia|porcelán|gumi|szilikon|alumínium|réz|arany|ezüst|kő|beton',
      3: 'tégla|márvány|gránit|agyag|gipsz|parafa|bambusz|pamut|gyapjú|selyem',
      4: 'vászon|len|kender|farmer|bársony|csipke|filc|nejlon|poliészter|akril',
      5: 'plasztik|plexi|polikarbonát|szénszál|karbon|üvegszál|titán|bronz|sárgaréz|ón',
      6: 'cink|ólom|nikkel|króm|platina|homok|kavics|kátrány|aszfalt|bitumen',
      7: 'zselatin|viasz|paraffin|gyanta|sellak|lakk|festék|kazein|cellulóz|latex'
    }
  },
  {
    id: 'kr3_alt_felulet_minta',
    group: 'altalanos',
    topicTag: 'Design',
    prompt: 'Minta, textúra vagy felületi megjelenés',
    hint: 'Pl. Csíkos, pöttyös, kockás, matt, fényes',
    person: false,
    wikiHints: ['Textúra', 'Minta', 'Csíkos', 'Pöttyös', 'Kockás', 'Matt'],
    enWikiHints: ['Pattern', 'Texture', 'Polka dot'],
    tiers: {
      1: 'csíkos|pöttyös|kockás|virágos|egyszínű|matt|fényes|sima|érdes|puha',
      2: 'kemény|hullámos|ráncos|bordázott|szemcsés|lyukacsos|áttetsző|átlátszó|tükrös|fémes',
      3: 'gyöngyházfényű|szatén|bársonyos|selymes|bolyhos|szőrös|rugalmas|merev|ragadós|csúszós',
      4: 'pikkelyes|hálós|rácsos|szálas|rostos|márványos|gránitos|faerezetű|terepmintás|állatmintás',
      5: 'leopárdmintás|zebramintás|tigrismintás|pepitás|tyúkláb|halszálka|gyémántmintás|sakktábla|paisley|batikolt',
      6: 'geometrikus|absztrakt|mozaikos|foltos|pettyes|csillagos|szívecskés|bőrhatású|kőhatású|rozsdás',
      7: 'szálcsiszolt|homokfúvott|kalapált|dombornyomott|perforált|steppelt|pliszírozott|fodrozott|bordás|recés'
    }
  },
  {
    id: 'kr3_alt_alakzat_forma',
    group: 'altalanos',
    topicTag: 'Design',
    prompt: 'Mértani vagy mindennapi forma, alakzat',
    hint: 'Pl. Kör, négyzet, spirál, ovális, henger',
    person: false,
    wikiHints: ['Alakzat', 'Kör', 'Négyzet', 'Spirál', 'Ovális', 'Henger'],
    enWikiHints: ['Geometric shape', 'Circle', 'Spiral'],
    tiers: {
      1: 'kör|négyzet|háromszög|téglalap|ovális|gömb|kocka|henger|kúp|piramis',
      2: 'csillag|szív|rombusz|trapéz|paralelogramma|ötszög|hatszög|nyolcszög|spirál|ellipszis',
      3: 'félkör|negyedkör|gyűrű|karika|ív|cikkely|csepp|hold|sarló|kereszt',
      4: 'hasáb|téglatest|gúla|prizma|tórusz|félgömb|kupola|boltív|lépcső|hullám',
      5: 'cikkcakk|kígyóvonal|nyíl|gömbhéj|ellipszoid|paraboloid|hiperboloid|tetraéder|oktaéder|dodekaéder',
      6: 'ikozaéder|ötszögletű csillag|pentagramma|hexagramma|fraktál|möbius-szalag|klein-palack|hétszög|kilencszög|tízszög',
      7: 'tizenkétszög|deltoid|konkáv|konvex|szabályos sokszög|ciklois|kardioid|lemniszkáta|szinuszhullám|kocka-háló'
    }
  },
  {
    id: 'kr3_alt_mozgas_ige',
    group: 'altalanos',
    topicTag: 'Mindennapok',
    prompt: 'Testmozgással vagy helyváltoztatással kapcsolatos cselekvés',
    hint: 'Pl. Futás, ugrás, kúszás, mászás, hajolás',
    person: false,
    wikiHints: ['Mozgás', 'Futás', 'Ugrás', 'Kúszás', 'Mászás', 'Hajolás'],
    enWikiHints: ['Physical exercise', 'Running', 'Jumping'],
    tiers: {
      1: 'futás|járás|séta|ugrás|szökdelés|kúszás|mászás|úszás|hajolás|guggolás',
      2: 'gördülés|gurulás|bukfenc|fordulás|forgás|pörgés|csavarás|nyújtás|emelés|tolás',
      3: 'húzás|dobás|elkapás|rúgás|ütés|ereszkedés|lépés|sántikálás|bicegés|toporgás',
      4: 'kocogás|sprintelés|vágtázás|ügetés|poroszkálás|surranás|osonás|lopakodás|kúszás-mászás|vergődés',
      5: 'csúszás|korcsolyázás|síelés|evezés|pedálozás|biciklizés|lovaglás|hinta|lengés|hintázás',
      6: 'táncolás|ugrándozás|szökkenés|szaltó|kézenállás|fejenállás|spárga|híd|fekvőtámasz|húzódzkodás',
      7: 'felülés|plank|térdhúzás|sarokemelés|karlendítés|törzskörzés|csípőkörzés|vállkörzés|fejkörzés|lebegés'
    }
  },
  {
    id: 'kr3_alt_hang_zaj',
    group: 'altalanos',
    topicTag: 'Mindennapok',
    prompt: 'Mindennapi hang vagy zajforrás',
    hint: 'Pl. Csengetés, kopogás, sziréna, mennydörgés',
    person: false,
    wikiHints: ['Hang', 'Zaj', 'Csengetés', 'Kopogás', 'Sziréna', 'Mennydörgés'],
    enWikiHints: ['Sound', 'Noise', 'Siren'],
    tiers: {
      1: 'csengetés|kopogás|sziréna|mennydörgés|taps|nevetés|sírás|kiabálás|suttogás|fütyülés',
      2: 'dudálás|zörgés|zümmögés|kattogás|ketyegés|csörgés|berregés|duruzsolás|morajlás|robaj',
      3: 'csattanás|puffanás|bumm|dörrenés|robbanás|sziszegés|füttyentés|süvítés|susogás|zizegés',
      4: 'recsegés|ropogás|nyikorgás|nyekergés|csikorgás|sikítás|visítás|harsogás|zengés|kongás',
      5: 'harangszó|búgás|dübörgés|zuhogás|csobogás|csöpögés|loccsanás|fröccsenés|pukkanás|pattogás',
      6: 'sóhaj|ásítás|tüsszentés|köhögés|csuklás|böfögés|horkolás|fogcsikorgatás|cuppogás|szürcsölés',
      7: 'visszhang|rezonancia|búgó hang|sípolás|csilingelés|zsongás|zsivaj|lárma|zűrzavar|zajongás'
    }
  },
  {
    id: 'kr3_alt_feny_forras',
    group: 'altalanos',
    topicTag: 'Mindennapok',
    prompt: 'Fényforrás vagy világítási mód',
    hint: 'Pl. Gyertya, zseblámpa, reflektor, napfény',
    person: false,
    wikiHints: ['Fényforrás', 'Gyertya', 'Zseblámpa', 'Reflektor', 'Napfény', 'Villám'],
    enWikiHints: ['Light source', 'Candle', 'Flashlight'],
    tiers: {
      1: 'nap|napfény|hold|holdfény|csillag|lámpa|gyertya|zseblámpa|tűz|villám',
      2: 'reflektor|fényszóró|neoncső|led|izzó|villanykörte|csillár|álló lámpa|olvasólámpa|asztali lámpa',
      3: 'mécses|fáklya|lámpás|petróleumlámpa|gázlámpa|olajlámpa|szikra|parázs|láng|kandalló',
      4: 'közvilágítás|kandeláber|utcai lámpa|stroboszkóp|lézer|uv-lámpa|infralámpa|szolárlámpa|fejlámpa|jelzőfény',
      5: 'sarki fény|szentjánosbogár|biolumineszcencia|fénycső|halogén|xenon|energiatakarékos izzó|karácsonyi égősor|lampion|kínai lámpás',
      6: 'fényjáték|tűzijáték|csillagszóró|bengáli tűz|jelzőrakéta|világítótorony|vaku|projektor|képernyő|monitor',
      7: 'glória|szivárvány|délibáb|csóva|üstökös|meteor|hullócsillag|napsugár|ellenfény|szórt fény'
    }
  },
  {
    id: 'kr3_alt_elektromos_haztartasi_gep',
    group: 'altalanos',
    topicTag: 'Otthon',
    prompt: 'Nagy vagy kis elektromos háztartási gép',
    hint: 'Pl. Mosógép, porszívó, hajszárító, mikró',
    person: false,
    wikiHints: ['Háztartási gép', 'Mosógép', 'Porszívó', 'Hajszárító', 'Mikrohullámú sütő', 'Hűtőszekrény'],
    enWikiHints: ['Home appliance', 'Washing machine', 'Vacuum cleaner'],
    tiers: {
      1: 'mosógép|hűtőszekrény|hűtő|fagyasztó|porszívó|hajszárító|mikró|mikrohullámú sütő|vasaló|mosogatógép',
      2: 'szárítógép|sütő|tűzhely|főzőlap|páraelszívó|szagelszívó|kávéfőző|vízforraló|kenyérpirító|botmixer',
      3: 'robotgép|turmixgép|gyümölcscentrifuga|szendvicssütő|gofrisütő|palacsintasütő|forrólevegős sütő|air fryer|rizsfőző|pároló',
      4: 'légkondi|klíma|ventilátor|párásító|párátlanító|légtisztító|hősugárzó|olajradiátor|bojlerek|bojler',
      5: 'robotporszívó|ablaktisztító|gőztisztító|gőzvasaló|gőzállomás|varrógép|hajvasaló|hajsütővas|borotva|epilátor',
      6: 'elektromos fogkefe|szájzuhany|mérleg|személymérleg|konyhai mérleg|szeletelő|húsdaráló|aszalógép|jégkockakészítő|fagylaltgép',
      7: 'borhűtő|minibár|táplálékpároló|lassúfőző|sous-vide|vákuumfóliázó|tojásfőző|popcornkészítő|vattacukorgép|kenyérsütő'
    }
  },
  {
    id: 'kr3_alt_kertes_disztargy',
    group: 'altalanos',
    topicTag: 'Otthon',
    prompt: 'Kerti bútor, dísz vagy szabadidős eszköz',
    hint: 'Pl. Függőágy, kerti pad, szolárlámpa, medence',
    person: false,
    wikiHints: ['Kerti bútor', 'Függőágy', 'Medence', 'Szolárlámpa', 'Grill', 'Pavilon'],
    enWikiHints: ['Garden furniture', 'Hammock', 'Swimming pool'],
    tiers: {
      1: 'függőágy|kerti pad|napozóágy|napernyő|grill|kerti asztal|kerti szék|medence|trambulin|hintáágy',
      2: 'szolárlámpa|pavilon|filagória|pergola|lugas|kerti tó|szökőkút|virágláda|virágcserép|öntözőkanna',
      3: 'kerti törpe|madáretető|madáritató|madárodú|szélcsengő|szélkakas|napóra|tűzrakó hely|szalonnasütő|bográcsozó',
      4: 'jakuzzi|dézsa|szauna|kerti zuhany|függőfotel|tojásfotel|babzsák|rattan bútor|raklap bútor|sörpad',
      5: 'rovarcsapda|szúnyogháló|napvitorla|belátásgátló|rács|támasz|lépőkövek|kerti híd|patak|csobogó',
      6: 'füstölő|kemence|pizza sütő|kerti konyha|bárpult|jégvödör|italadagoló|kerti bár|teraszmelegítő|szélfogó',
      7: 'rovarszálló|méhlegelő|kerti szobor|kőgömb|szélforgó|kerti lámpás|fáklya|lampion|kerti szőnyeg|díszpárna'
    }
  },
  {
    id: 'kr3_alt_konyhai_hulladek_szelektiv',
    group: 'altalanos',
    topicTag: 'Környezet',
    prompt: 'Szelektív hulladékgyűjtésbe kerülő tárgy vagy anyag',
    hint: 'Pl. PET-palack, karton, aludoboz, befőttesüveg',
    person: false,
    wikiHints: ['Szelektív hulladékgyűjtés', 'PET-palack', 'Kartonpapír', 'Alumínium doboz', 'Befőttesüveg', 'Komposzt'],
    enWikiHints: ['Recycling', 'PET bottle', 'Cardboard'],
    tiers: {
      1: 'pet-palack|műanyag palack|karton|kartonpapír|újságpapír|aludoboz|alumínium doboz|konzervdoboz|befőttesüveg|borosüveg',
      2: 'sörösüveg|tejerdoboz|tejesdoboz|gyümölcsleves doboz|tetra pak|flakon|samponos flakon|mosószeres flakon|tojástartó|wc-papír guriga',
      3: 'joghurtos pohár|tejföls doboz|margarinos doboz|nejlonzacskó|fólia|buborékfólia|szórólap|prospektus|füzet|könyv',
      4: 'fémkupak|műanyag kupak|befőttesüveg tető|sörösdoboz|üdítősdoboz|parfümös üveg|gyógyszeres üveg|törött üveg|ablaküveg|cserép',
      5: 'kávékapszula|alufólia|csokipapír|chipseszacskó|kenyeres zacskó|papírzacskó|számla|boríték|naptár|poszter',
      6: 'konyhai zöldhulladék|kávézacc|teafilter|tojáshéj|gyümölcshéj|zöldséghéj|száraz levél|ág|fűnyesedék|fűrészpor',
      7: 'használt étolaj|elem|akkumulátor|villanykörte|neoncső|elektronikai hulladék|gyógyszerhulladék|festékes doboz|olajos flakon|autógumi'
    }
  },
  {
    id: 'kr3_alt_irodai_tevekenyseg',
    group: 'altalanos',
    topicTag: 'Munka',
    prompt: 'Irodai munkafolyamat vagy napi feladat',
    hint: 'Pl. Értekezlet, e-mailezés, nyomtatás, prezentáció',
    person: false,
    wikiHints: ['Iroda', 'Értekezlet', 'E-mail', 'Nyomtatás', 'Prezentáció', 'Archiválás'],
    enWikiHints: ['Office', 'Meeting', 'Presentation'],
    tiers: {
      1: 'értekezlet|meeting|e-mailezés|telefonálás|nyomtatás|fénymásolás|szkennelés|prezentáció|tárgyalás|adminisztráció',
      2: 'jegyzőkönyv írás|beszámoló|riportolás|adatbevitel|iktatás|archiválás|irattárazás|fűzés|laminálás|bélyegzés',
      3: 'időpontegyeztetés|naptárkezelés|utazásszervezés|postázás|futárrendelés|számlázás|könyvelés|bérszámfejtés|szerződéskötés|ajánlatkérés',
      4: 'brainstorming|ötletelés|workshop|tréning|oktatás|onboarding|interjúztatás|toborzás|teljesítményértékelés|visszajelzés',
      5: 'kódolás|tesztelés|dokumentálás|tervezés|kutatás|elemzés|költségvetés tervezés|pályázatírás|projektmenedzsment|határidőkövetés',
      6: 'videókonferencia|hívás|chatelés|slackelés|feladatkezelés|priorizálás|delegálás|jóváhagyás|aláírás|ellenőrzés',
      7: 'rendszerezés|tisztázás|kávészünet|ebédszünet|csapatépítés|mentoring|coaching|standup|retrospektív|számlakönyvelés'
    }
  },
  {
    id: 'kr3_alt_szakmai_eszkoz',
    group: 'altalanos',
    topicTag: 'Munka',
    prompt: 'Egy adott szakmára jellemző munkaeszköz',
    hint: 'Pl. Sztetoszkóp, ecset, mérőszalag, hegesztőpajzs',
    person: false,
    wikiHints: ['Szerszám', 'Sztetoszkóp', 'Ecset', 'Mérőszalag', 'Hegesztőpajzs', 'Mikroszkóp'],
    enWikiHints: ['Tool', 'Stethoscope', 'Microscope'],
    tiers: {
      1: 'sztetoszkóp|ecset|mérőszalag|kalapács|csavarhúzó|olló|fűrész|hegesztőpajzs|mikroszkóp|teleszkóp',
      2: 'vakolókanál|simító|vízmérték|fúró|csavarbehajtó|flex|sarokcsiszoló|harapófogó|kombinált fogó|villáskulcs',
      3: 'injekciós tű|fecskendő|szike|csipesz|vérnyomásmérő|lázmérő|fülvizsgáló|tükör|fogászati fúró|röntgen',
      4: 'fényképezőgép|objektív|állvány|vaku|mikrofon|keverőpult|kamera|csapó|fénymérő|hangfal',
      5: 'kémcső|lombik|pipetta|bunsen-égő|petri-csésze|centrifuga|mérleg|titráló|ph-mérő|spektrométer',
      6: 'kés|bárd|habverő|sodrófa|konyhai mérleg|hőmérő|keverőtál|szűrő|reszelő|nyeles serpenyő',
      7: 'teodolit|szintező|drón|multiméter|oszcilloszkóp|forrasztópáka|crimp fogó|szállítópálca|fázisceruza|szigetelőszalag'
    }
  },
  {
    id: 'kr3_alt_iskolai_helyiseg',
    group: 'altalanos',
    topicTag: 'Oktatás',
    prompt: 'Helyiség vagy részleg egy iskolában',
    hint: 'Pl. Tornaterem, tanári szoba, ebédlő, könyvtár',
    person: false,
    wikiHints: ['Iskola', 'Tornaterem', 'Tanári szoba', 'Ebédlő', 'Könyvtár', 'Tanterem'],
    enWikiHints: ['School', 'Gymnasium', 'Library'],
    tiers: {
      1: 'tanterem|osztályterem|tornaterem|ebédlő|menza|könyvtár|tanári szoba|folyosó|udvar|mosdó',
      2: 'öltöző|zuhanyzó|portásfülke|büfé|igazgatói iroda|titkárság|orvosi szoba|informatika terem|fizika labor|kémia labor',
      3: 'biológia szertár|énekterem|rajzterem|műhely|technika terem|díszterem|aula|előadóterem|sportpálya|kert',
      4: 'irattár|raktár|gépészet|kazánház|takarítószertár|stúdió|iskolarádió|klubszoba|tanulószoba|napközi',
      5: 'számítógépterem|nyelvi labor|szakkör terem|fejlesztőszoba|logopédus szoba|pszichológus szoba|szülői szoba|váró|lépcsőház|pince',
      6: 'padlás|biciklitároló|parkoló|kuka tároló|játszótér|homokozó|futópálya|kosárpálya|focipálya|szabadtéri kondipark',
      7: 'laboratórium|szertár|kabinet|híradástechnikai szoba|fénymásoló|szerverszoba|büféraktár|konyha|mosogató|tálaló'
    }
  },
  {
    id: 'kr3_alt_iskolai_tevekenyseg',
    group: 'altalanos',
    topicTag: 'Oktatás',
    prompt: 'Iskolai program, esemény vagy feladat',
    hint: 'Pl. Dolgozat, kirándulás, ballagás, szülői értekezlet',
    person: false,
    wikiHints: ['Iskola', 'Dolgozat', 'Kirándulás', 'Ballagás', 'Szülői értekezlet', 'Érettségi'],
    enWikiHints: ['School', 'Exam', 'Graduation'],
    tiers: {
      1: 'dolgozat|felelés|kirándulás|ballagás|szülői értekezlet|évnyitó|évzáró|érettségi|szalagavató|gólyatábor',
      2: 'házifeladat|házi feladat|beadandó|prezentáció|kiselőadás|teszt|vizsga|röpdolgozat|témazáró|tábor',
      3: 'sportnap|gyermeknap|farsang|mikulás|karácsonyi ünnepség|farsangi bál|szakkör|edzés|korrepetálás|felkészítő',
      4: 'tanulmányi verseny|sportverseny|szavalóverseny|rajzverseny|nyílt nap|beiratkozás|pályaválasztás|fogadóóra|osztályfőnöki óra|helyettesítés',
      5: 'tanmenet|projektmunka|csoportmunka|kísérlet|laboratóriumi gyakorlat|színházlátogatás|múzeumlátogatás|erdei iskola|külföldi út|csereprogram',
      6: 'diákönkormányzat|választás|gyűlés|fegyelmi|dicséret|megrovás|bizonyítványosztás|szokás|ünnepély|koszorúzás',
      7: 'papírgyűjtés|bolhapiac|jótékonysági vásár|egészségnap|környezetvédelmi nap|pályaorientációs nap|kompetenciamérés|országos mérés|osztálykép készítés|tablófotózás'
    }
  },
  {
    id: 'kr3_alt_bolti_reszleg',
    group: 'altalanos',
    topicTag: 'Vásárlás',
    prompt: 'Részleg vagy polcsor egy nagy szupermarketben',
    hint: 'Pl. Pékáru, tejtermék, zöldség-gyümölcs, vegyi áru',
    person: false,
    wikiHints: ['Szupermarket', 'Pékáru', 'Tejtermék', 'Zöldség', 'Gyümölcs', 'Vegyi áru'],
    enWikiHints: ['Supermarket', 'Bakery', 'Dairy'],
    tiers: {
      1: 'pékáru|tejtermék|zöldség-gyümölcs|húspult|hentesáru|felvágott|vegyi áru|italok|édesség|fagyasztott áru',
      2: 'szárazáru|tészta|konzerv|fűszerek|kávé|tea|reggeliző|chips|sós rágcsálnivaló|alkohol',
      3: 'bor|sör|szeszes ital|ásványvíz|üdítő|gyümölcslé|babatermék|pelenka|kozmetika|illatszer',
      4: 'tisztítószer|mosószer|papíráru|állateledel|kertészeti részleg|barkács|autós részleg|irodaszer|könyv|újság',
      5: 'ruha|cipő|konyhai eszközök|edények|játék|sport|elektronika|szórakoztató elektronika|szezonális|karácsonyi',
      6: 'bio részleg|mentes részleg|vegán|gluténmentes|laktózmentes|diabetikus|nemzetközi konyha|ázsiai|olasz|mexikói',
      7: 'halpult|sajtpult|salátabár|pékség|csemegepult|pénztár|önkiszolgáló pénztár|vevőszolgálat|csomagmegőrző|gyógyszertár'
    }
  },
  {
    id: 'kr3_alt_fizetesi_mod',
    group: 'altalanos',
    topicTag: 'Vásárlás',
    prompt: 'Fizetési mód vagy pénzügyi eszköz a boltban',
    hint: 'Pl. Bankkártya, készpénz, SZÉP-kártya, kupon',
    person: false,
    wikiHints: ['Fizetési mód', 'Bankkártya', 'Készpénz', 'SZÉP-kártya', 'Kupon', 'Utalvány'],
    enWikiHints: ['Payment method', 'Credit card', 'Cash'],
    tiers: {
      1: 'bankkártya|készpénz|szép-kártya|kupon|ajándékkártya|utalvány|átutalás|hitelkártya|betéti kártya|aprópénz',
      2: 'bankjegy|érme|érintésmentes fizetés|paypass|apple pay|google pay|mobilfizetés|okosóra|pontgyűjtő|hűségkártya',
      3: 'qvik|qr-kódos fizetés|csekk|sárga csekk|fehér csekk|váltó|részletfizetés|áruhitel|utánvét|előre utalás',
      4: 'erzsébet-utalvány|étkezési utalvány|egészségpénztári kártya|vásárlási utalvány|bón|visszaváltási blokk|palackvisszaváltás|deviza|valuta|euró',
      5: 'dollár|font|frank|paypal|revolut|wise|barion|simplepay|kriptovaluta|bitcoin',
      6: 'céges kártya|üzemanyagkártya|közlekedési kártya|parkolókártya|díjbekérő|számla|proforma számla|jóváírás|visszatérítés|cashback',
      7: 'akreditív|inkasszó|csoportos beszedés|állandó átutalás|széchenyi pihenőkártya|kulturális utalvány|sportutalvány|könyvutalvány|gyógyszerutalvány|kedvezménykártya'
    }
  },
  {
    id: 'kr3_alt_uzlet_tipus',
    group: 'altalanos',
    topicTag: 'Vásárlás',
    prompt: 'Bolt- vagy szolgáltatóüzlet típus',
    hint: 'Pl. Pékség, gyógyszertár, könyvesbolt, virágbolt',
    person: false,
    wikiHints: ['Üzlet', 'Pékség', 'Gyógyszertár', 'Könyvesbolt', 'Virágbolt', 'Szupermarket'],
    enWikiHints: ['Shop', 'Bakery', 'Pharmacy'],
    tiers: {
      1: 'pékség|gyógyszertár|patika|könyvesbolt|virágbolt|szupermarket|hipermarket|élelmiszerbolt|ruhabolt|cipőbolt',
      2: 'drogéria|parfüméria|játékbolt|sportbolt|ékszerbolt|órásszaküzlet|elektronikai bolt|műszaki bolt|bútorbolt|lakberendezés',
      3: 'barkácsbolt|kertészet|állateledel bolt|kisállatkereskedés|hentes|zöldséges|fűszerbolt|kávézó|cukrászda|fagylaltozó',
      4: 'szeszesital bolt|borbolt|dohánybolt|trafik|újságos|papír-írószer|művészellátó|hangszerbolt|kerékpárbolt|autósbolt',
      5: 'optika|szemüvegbolt|hallókészülék bolt|gyógyászati segédeszköz|szexshop|használtcikk bolt|turkáló|antikvárium|régiségbolt|bizományi',
      6: 'éjjel-nappali|kisbolt|abc|delikátesz|biobolt|reformbolt|kulcsmásoló|cipész|szabóság|varroda',
      7: 'fodrászat|kozmetika|körömszalon|szolárium|masszázsszalon|tetováló szalon|piercing szalon|állatorvosi rendelő|kutyakozmetika|fotólabor'
    }
  },
  {
    id: 'kr3_alt_szolgaltatas_tipus',
    group: 'altalanos',
    topicTag: 'Vásárlás',
    prompt: 'Mindennapi szolgáltatás, amit igénybe szoktunk venni',
    hint: 'Pl. Fodrászat, autómosó, szabóság, szerviz',
    person: false,
    wikiHints: ['Szolgáltatás', 'Fodrászat', 'Autómosó', 'Szabóság', 'Szerviz', 'Futárszolgálat'],
    enWikiHints: ['Service', 'Hairdresser', 'Car wash'],
    tiers: {
      1: 'fodrászat|kozmetika|autómosó|autószerviz|szabóság|cipész|kulcsmásolás|mosoda|tisztító|takarítás',
      2: 'futárszolgálat|postai szolgáltatás|költöztetés|kutyakozmetika|kutyapanzió|állatorvos|masszázs|manikűr|pedikűr|szolárium',
      3: 'könyvelés|adótanácsadás|ügyvéd|közjegyző|biztosítás|banki szolgáltatás|ingatlanközvetítés|hitelügyintézés|fordítás|tolmácsolás',
      4: 'nyomtatás|fénymásolás|kötészet|laminálás|fotózás|videózás|rendezvényszervezés|esküvőszervezés|catering|ételrendelés',
      5: 'vízvezeték-szerelés|villanyszerelés|gázszerelés|duguláselhárítás|fűtésszerelés|klímaszerelés|festés|mázolás|burkolás|parkettázás',
      6: 'ablaktisztítás|szőnyegtisztítás|kárpittisztítás|lomtalanítás|sittszállítás|kerti munka|favágás|hóeltakarítás|őrzés-védelem|riasztó szerelés',
      7: 'telefon szerviz|számítógép javítás|webfejlesztés|grafikai tervezés|marketing|pr|coaching|pszichológiai tanácsadás|magántanítás|nyelvoktatás'
    }
  },
  {
    id: 'kr3_alt_munkakor_vendeglatas',
    group: 'altalanos',
    topicTag: 'Munka',
    prompt: 'Vendéglátóipari vagy szállodai munkakör',
    hint: 'Pl. Pincér, szakács, barista, recepciós',
    person: false,
    wikiHints: ['Vendéglátás', 'Pincér', 'Szakács', 'Barista', 'Recepciós', 'Séf'],
    enWikiHints: ['Hospitality', 'Waiter', 'Chef'],
    tiers: {
      1: 'pincér|szakács|séf|barista|recepciós|mixer|bármixer|pultos|mosogató|cukrász',
      2: 'pék|sommelier|borszakértő|hostess|szobaasszony|hordár|londiner|üzletvezető|étteremvezető|szállodaigazgató',
      3: 'konyhai kisegítő|előkészítő|grillszakács|pizzaszakács|szusiséf|salátás|tálaló|büfés|fagylaltos|kiszállító',
      4: 'futár|rendelésfelvevő|felszolgáló|főpincér|éttermi menedzser|rendezvényszervező|bankett menedzser|animátor|idegenvezető|túrafelelős',
      5: 'főszakács|sous-chef|konyhafőnök|pastry chef|garde manger|saucier|rotisseur|poissonnier|entremétier|commis',
      6: 'éjszakai recepciós|portás|concierge|karbantartó|biztonsági őr|fürdőmester|masszőr|szaunamester|úszómester|kávépörkölő',
      7: 'teamester|italmenedzser|food and beverage manager|front office manager|housekeeping manager|foglalási ügynök|szobaszerviz|csomaghordó|parkolóőr|garázsmester'
    }
  },
  {
    id: 'kr3_alt_munkakor_epitoipar',
    group: 'altalanos',
    topicTag: 'Munka',
    prompt: 'Építőipari vagy szakmunkás foglalkozás',
    hint: 'Pl. Kőműves, villanyszerelő, ács, festő',
    person: false,
    wikiHints: ['Építőipar', 'Kőműves', 'Villanyszerelő', 'Ács', 'Szobafestő', 'Burkoló'],
    enWikiHints: ['Construction', 'Bricklayer', 'Electrician'],
    tiers: {
      1: 'kőműves|villanyszerelő|ács|festő|szobafestő|mázoló|burkoló|vízvezeték-szerelő|gázszerelő|lakatos',
      2: 'bádogos|tetőfedő|asztalos|parkettás|gipszkartonos|szigetelő|hegesztő|fűtésszerelő|klímaszerelő|üveges',
      3: 'kárpitos|tapétázó|vakoló|betonozó|vasbeton szerelő|acél szerkezet szerelő|daru kezelő|daruvezető|markolós|földmunkagép-kezelő',
      4: 'targonca vezető|úthengeres|aszfaltozó|térkövező|kertépítő|építésvezető|műszaki ellenőr|tervező|építész|statikus',
      5: 'geodéta|földmérő|kéményseprő|redőnyös|árnyékolástechnikus|nyílászáró beépítő|konyhabútor szerelő|zárjavító|riasztószerelő|kameraszerelő',
      6: 'állványozó|kőfaragó|műkőkészítő|cserépkályhás|kandallóépítő|medenceépítő|szaunaépítő|fúrómester|robbantómester|alagútépítő',
      7: 'hídépítő|vasútépítő|útépítő|csatornaépítő|kútásó|sziklamászó ipari alpinista|homlokzati hőszigetelő|szárazépítő|légtechnikus|felvonószerelő'
    }
  },
  {
    id: 'kr3_alt_munkakor_egeszsegugy',
    group: 'altalanos',
    topicTag: 'Munka',
    prompt: 'Egészségügyi vagy szociális területen végzett szakma',
    hint: 'Pl. Orvos, ápoló, gyógytornász, mentős',
    person: false,
    wikiHints: ['Egészségügy', 'Orvos', 'Ápoló', 'Gyógytornász', 'Mentős', 'Gyógyszerész'],
    enWikiHints: ['Healthcare', 'Physician', 'Nurse'],
    tiers: {
      1: 'orvos|háziorvos|ápoló|nővér|gyógytornász|mentős|gyógyszerész|fogorvos|sebész|védőnő',
      2: 'szülésznő|bába|szemész|fül-orr-gégész|bőrgyógyász|kardiológus|neurológus|pszichiáter|pszichológus|radiológus',
      3: 'altatóorvos|aneszteziológus|belgyógyász|gyermekorvos|nőgyógyász|urológus|ortopédus|traumatológus|onkológus|endokrinológus',
      4: 'reumatológus|pulmonológus|gasztroenterológus|hematológus|infektológus|patológus|igazságügyi orvosszakértő|állatorvos|dietetikus|logopédus',
      5: 'műtős|műtőssegéd|betegszállító|recepciós|egészségügyi asszisztens|fogászati asszisztens|dentálhigiénikus|optometrista|látszerész|audiológus',
      6: 'gyógymasszőr|ergoterapeuta|szociális munkás|gondozó|idősgondozó|családgondozó|gyermekfelügyelő|dajka|gyógypedagógus|konduktor',
      7: 'laborasszisztens|radiográfus|ct-operátor|mr-operátor|mentőtiszt|mentőgépkocsi-vezető|szakápoló|intenzíves nővér|kardiotechnikus|perfuzionista'
    }
  },
  {
    id: 'kr3_alt_munkakor_kreativ',
    group: 'altalanos',
    topicTag: 'Munka',
    prompt: 'Kreatív, művészeti vagy médiabeli foglalkozás',
    hint: 'Pl. Fotós, grafikus, újságíró, zenész',
    person: false,
    wikiHints: ['Művészet', 'Fotográfus', 'Grafikus', 'Újságíró', 'Zenész', 'Színész'],
    enWikiHints: ['Creative profession', 'Graphic designer', 'Journalist'],
    tiers: {
      1: 'fotós|fényképész|grafikus|újságíró|zenész|színész|festő|szobrász|rendező|író',
      2: 'költő|operatőr|vágó|hangmérnök|énekes|táncos|koreográfus|divattervező|belsőépítész|illusztrátor',
      3: 'animátor|szerkesztő|műsorvezető|riporter|rádiós|dj|lemezlovas|producer|forgatókönyvíró|dramaturg',
      4: 'jelmeztervező|díszlettervező|sminkes|maszkmester|stylist|art director|kreatív igazgató|szövegíró|copywriter|blogger',
      5: 'vlogger|influencer|podcaster|keramikus|ötvös|üvegműves|textilműves|bőrműves|asztalos iparművész|bábművész',
      6: 'karikaturista|képregényrajzoló|tipográfus|webdesigner|ux designer|ui designer|3d művész|concept artist|zeneszerző|karmester',
      7: 'hangszerkészítő|restaurátor|kurátor|művészettörténész|kritikus|irodalomszervező|impresszárió|szinkronszínész|kaszkadőr|látványtervező'
    }
  },
);
