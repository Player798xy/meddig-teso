window.MEDDIG_CATEGORIES = window.MEDDIG_CATEGORIES || [];
window.MEDDIG_CATEGORIES.push(
  {
    id: 'kr3_alt_elobaszoba_targy',
    group: 'altalanos',
    topicTag: 'Otthon',
    prompt: 'Tárgy vagy bútor, ami egy előszobában szokott lenni',
    hint: 'Pl. Fogas, cipősszekrény, tükör',
    person: false,
    wikiHints: ['előszoba', 'fogas', 'cipősszekrény', 'lábtörlő', 'esernyőtartó'],
    enWikiHints: ['hallway', 'coat rack', 'entryway'],
    tiers: {
      1: 'fogas|cipősszekrény|tükör|lábtörlő|pad|szekrény|ajtó|kilincs|kulcstartó|lámpa|villanykapcsoló',
      2: 'esernyőtartó|kabátfogas|cipőtartó|sámlik|cipőkanál|kulcsszekrény|szőnyeg|futószőnyeg|csengő|kaputelefon|villanyóra',
      3: 'előszobafal|fiókos komód|kalaptartó|falióra|képek|plakát|levéltartó|újságtartó|papucstartó|ülőke|puff|konzolasztal',
      4: 'cipőpucoló kefe|cipőkrém|impregnáló spray|ruhadarab|sálakasztó|törölközőtartó|szekrényajtó|tolóajtó|beépített szekrény|tárolódoboz|kosár',
      5: 'kültéri hőmérő|riasztóközpont|biztosítéktábla|gázóra|vízóra|szemetes|szennyestartó|levélnyílás|kémlelőnyílás|biztonsági lánc',
      6: 'esernyő|cipőszárító|cipőfűző|kapucsengő|névtábla|ajtótámasz|huzatfogó|szőnyegfogó|fali polc|dekortál|illatosító',
      7: 'vadászkalap-tartó|bőröndállvány|kalapdoboz|cipőnyújtó|sárkaparó|ajtócsengő|előtető-belső|viaszszobor|fali virágtartó|gardróbszekrény'
    }
  },
  {
    id: 'kr3_alt_haloszoba_targy',
    group: 'altalanos',
    topicTag: 'Otthon',
    prompt: 'Tárgy vagy textília, ami egy hálószobában található',
    hint: 'Pl. Párna, éjjeli szekrény, takaró',
    person: false,
    wikiHints: ['hálószoba', 'ágynemű', 'matrac', 'éjjeliszekrény', 'takaró'],
    enWikiHints: ['bedroom', 'pillow', 'mattress'],
    tiers: {
      1: 'ágy|párna|takaró|paplan|lepedő|matrac|éjjeliszekrény|szekrény|gardrób|lámpa|ébresztőóra',
      2: 'ágyneműhuzat|párnahuzat|paplanhuzat|pléd|ágytakaró|függöny|sötétítő|szőnyeg|tükör|komód|olvasólámpa',
      3: 'ágyrács|fejtámla|díványpárna|díszpárna|ruhaakasztó|szobainas|fésülködőasztal|puff|éjjeli lámpa|redőny|reluxa',
      4: 'gumis lepedő|matracvédő|fedőmatrac|párnaközép|szoptatós párna|szúnyogháló|szemmaszk|füldugó|ékszerdoboz|parfüm|tárolókosár',
      5: 'baldachin|ágyfiók|ágyneműtartó|bölcső|kiságy|szennyeskosár|párásító|légtisztító|éjjeli fény|hangulatlámpa|falikép',
      6: 'kispárna|nagy párna|selyempárna|memóriahabos párna|steppelt takaró|gyapjútakaró|pehelypaplan|kasmírpléd|szatinlepedő|flanellepedő|kárpitozott pad',
      7: 'fésülködőtükör|paraván|hálószobai vitrin|ágyszoknya|szélharang|álomfogó|illatgyertya|melegítőpárna|vízágy|támlás szék|könyvespolc'
    }
  },
  {
    id: 'kr3_alt_nappali_targy',
    group: 'altalanos',
    topicTag: 'Otthon',
    prompt: 'Tárgy vagy kiegészítő, ami egy nappaliban szokott lenni',
    hint: 'Pl. Kanapé, dohányzóasztal, szőnyeg',
    person: false,
    wikiHints: ['nappali', 'kanapé', 'dohányzóasztal', 'szőnyeg', 'könyvespolc'],
    enWikiHints: ['living room', 'sofa', 'coffee table'],
    tiers: {
      1: 'kanapé|fotel|dohányzóasztal|szőnyeg|tévé|televízió|távirányító|könyvespolc|lámpa|függöny|szekrénysor',
      2: 'díszpárna|pléd|tálalószekrény|komód|váza|szobanövény|virágcserép|állólámpa|falióra|festmény|fényképkeret',
      3: 'sarokkanapé|puff|ülőke|hintaszék|tévéállvány|hangszóró|házimozi|játékkonzol|kandalló|könyv|magazin',
      4: 'alátét|gyertya|gyertyatartó|illatgyertya|diffúzor|asóterítő|terítő|polc|vitrin|képkeret|poszter',
      5: 'lemezjátszó|bakelitlemez|sakk-készlet|társasjáték|díszkönyv|szobor|dísztárgy|fali tükör|függönyrúd|sötétítőfüggöny|kandallópiszkáló',
      6: 'bőrkanapé|szövetkanapé|recliner fotel|bárszekrény|italos kocsi|magazintartó|távirányítótartó|szőnyegcsík|falikárpit|gobelin|bonsai',
      7: 'akvárium|terrárium|kandallórács|könyvtámasz|távcső|földgömb|kristályváza|ezüst gyertyatartó|vintage rádió|szőnyegbojt|díszdoboz'
    }
  },
  {
    id: 'kr3_alt_konyhaszekreny_tartalom',
    group: 'altalanos',
    topicTag: 'Konyha',
    prompt: 'Dolog, ami általában egy konyhaszekrényben vagy kamrában van',
    hint: 'Pl. Liszt, tészta, konzerv, fűszertartó',
    person: false,
    wikiHints: ['kamra', 'liszt', 'fűszer', 'konzerv', 'tészta'],
    enWikiHints: ['pantry', 'kitchen cabinet', 'dry goods'],
    tiers: {
      1: 'liszt|cukor|só|bors|olaj|ecet|rizs|tészta|konzerv|tea|kávé',
      2: 'fűszertartó|fűszerpaprika|zsemlemorzsa|sütőpor|vaníliás cukor|szódabikarbóna|méz|lekvár|müzli|zabpehely|kakakópor',
      3: 'kakaó|étolaj|olívaolaj|balzsamecet|szójaszósz|paradicsomszósz|mustár|ketchup|majonéz|kukoricakonzerv|babkonzerv',
      4: 'lencse|csicseriborsó|bulgur|kuszkusz|köles|hajdina|tarhonya|lasagne lap|spagetti|makaróni|daraliszt',
      5: 'kukoricaliszt|tönkölyliszt|porcukor|barna cukor|fahéj|szerecsendió|oregánó|bazsalikom|kakukkfű|rozmaring|babérlevél',
      6: 'kardamom|kurkuma|gyömbérpor|currypor|chilitörés|zselatin|agar-agar|tápiókagyöngy|kókuszreszelék|mák|dió',
      7: 'vaníliarúd|sáfrány|szegfűszeg|szegfűbors|élesztőpehely|tahini|mogyoróvaj|kókusztej konzerv|szárított gomba|tengeri algák|szódapatron'
    }
  },
  {
    id: 'kr3_alt_fagyaszto_tartalom',
    group: 'altalanos',
    topicTag: 'Konyha',
    prompt: 'Élelmiszer, amit gyakran a fagyasztóban tárolnak',
    hint: 'Pl. Jégkrém, zöldborsó, jégkocka',
    person: false,
    wikiHints: ['fagyasztás', 'mélyhűtött élelmiszer', 'jégkrém', 'jégkocka', 'zöldségkeverék'],
    enWikiHints: ['freezer', 'frozen food', 'ice cream'],
    tiers: {
      1: 'jégkrém|fagylalt|zöldborsó|jégkocka|hasábburgonya|pizza|csirkemell|halrudacska|kukorica|eper|málna',
      2: 'zöldségkeverék|spenót|brokkoli|karfiol|zöldbab|gyümölcskeverék|áfonya|szilva|meggy|cseresznye|gesztenyepüré',
      3: 'rántott hús|rántott sajt|gombóc|derelye|nudli|lángos|leveles tészta|piskóta|tortaszelet|pörköltalap|húsleves',
      4: 'darált hús|sertéskaraj|marhalábszár|pulykamell|kacsamell|lazacfilé|garnélarák|tintahal|kagyló|szójakocka|tofu',
      5: 'waffles|palacsinta|töltött káposzta|halászlé|csontleves|bébiétel|szoptatós tej|fűszernövény|petrezselyem|kapor|bazsalikom',
      6: 'edamame|articsóka|kelbimbó|parajpüré|sütőtökpüré|mangókocka|ananászdarab|szeder|ribizli|fekete ribizli|egres',
      7: 'jégkrémtorta|sorbet|parfé|mákos tészta|kroket|röszti|gyros hús|kacsazsír|kombucha starter|jégakku|poharas víz'
    }
  },
  {
    id: 'kr3_alt_furesz_vago_szerszam',
    group: 'altalanos',
    topicTag: 'Szerszám',
    prompt: 'Vágásra, fűrészelésre vagy darabolásra használt eszköz',
    hint: 'Pl. Olló, fűrész, kés, sniccer',
    person: false,
    wikiHints: ['fűrész', 'olló', 'kés', 'balta', 'szerszám'],
    enWikiHints: ['saw', 'cutting tool', 'scissors'],
    tiers: {
      1: 'olló|fűrész|kés|sniccer|balta|fejsze|bárd|konyhakés|szikepenge|szike|láncfűrész',
      2: 'dekopírfűrész|körfűrész|fémfűrész|kézifűrész|metszőolló|ágvágó|sövényvágó|fűnyíró|fűkasza|kartonvágó|tapétavágó',
      3: 'kenyérkés|filézőkés|húsvágó bárd|pizzavágó|sajtvágó|konzervnyitó|hámozó|gyalu|véső|szegvágó|drótvágó',
      4: 'csípőfogó|oldalcsípő|lemezolló|csővágó|csempevágó|üvegvágó|bőrvágó|szabóolló|körömolló|bicska|zsebkés',
      5: 'szalagfűrész|gerincfűrész|lyukfűrész|kopaszfűrész|keretes fűrész|orrfűrész|kőművesfűrész|kardfűrész|fűrészkorong|flex|sarokcsiszoló',
      6: 'machete|sarló|kasza|törőbárd|fagyökérvágó|fúrószár|marófej|kábelvágó|lamináltvágó|szivacsvágó|habvágó',
      7: 'kézi gyalu|vonókés|bognárbárd|szalmakasza|csonkító|bőrvájó|szobrászvéső|metszőkés|bélyegvágó|papírvágó gép|giljotin'
    }
  },
  {
    id: 'kr3_alt_meroeszkoz',
    group: 'altalanos',
    topicTag: 'Eszköz',
    prompt: 'Mérésre használt műszer vagy eszköz a mindennapokban',
    hint: 'Pl. Mérőszalag, hőmérő, mérleg, stopper',
    person: false,
    wikiHints: ['mérőműszer', 'mérleg', 'hőmérő', 'mérőszalag', 'stopperóra'],
    enWikiHints: ['measuring instrument', 'thermometer', 'scale'],
    tiers: {
      1: 'mérőszalag|hőmérő|mérleg|stopper|óra|vonalzó|colstok|mérőpohár|konyhai mérleg|fürdőszobai mérleg|lázmérő',
      2: 'szögmérő|vízmérték|tolómérő|lépésszámláló|vérnyomásmérő|vércukormérő|időzítő|konyhai időzítő|homokóra|iránytű|barométer',
      3: 'higrométer|szélmérő|esőmérő|fénymérő|hangszintmérő|zajszintmérő|multiméter|feszültségmérő|árammérő|ellenállásmérő|km-óra',
      4: 'fordulatszámmérő|sebességmérő|üzemanyagszint-mérő|guminyomás-mérő|alkoholszonda|lézeres távolságmérő|mikrométer|hézagmérő|mérőkanál|mérőhenger|pipetta',
      5: 'pH-mérő|sósságmérő|cukorfokmérő|refraktométer|densitométer|nyomásmérő|manométer|vákuummérő|gázóra|villanyóra|vízóra',
      6: 'kaloriméter|spektrométer|oszcilloszkóp|geiger-müller-számláló|szeizmométer|szonár|radar|lidl-mérő|szintező|teodolit|goniométer',
      7: 'anemométer|piranométer|luxmérő|tenziométer|viszkoziméter|polariméter|planiméter|curviméter|szextáns|gnómon|astrolábium'
    }
  },
  {
    id: 'kr3_alt_ragaszto_rogzito',
    group: 'altalanos',
    topicTag: 'Műhely',
    prompt: 'Ragasztásra, rögzítésre vagy összekapcsolásra használt dolog',
    hint: 'Pl. Csavar, szög, ragasztószalag, bilincs',
    person: false,
    wikiHints: ['ragasztó', 'csavar', 'szög', 'tipli', 'ragasztószalag'],
    enWikiHints: ['adhesive', 'fastener', 'screw'],
    tiers: {
      1: 'csavar|szög|ragasztószalag|bilincs|pillanatragasztó|faragasztó|cellux|szigetelőszalag|tipli|anya|alátét',
      2: 'gyorskötöző|kábelkötegelő|gemkapocs|tűzőkapocs|rajzszeg|gombostű|biztosítótű|csipesz|karabiner|kötél|spárga',
      3: 'zsinór|madzag|drót|hegesztőpálca|forrasztóón|szilikon|akril tömítő|purhab|kétoldalas ragasztó|szalag|tépőzár',
      4: 'kapocs|szegecs|popszegecs|sasszeg|rugós alátét|hatlapfejű csavar|imbuszcsavar|facsavar|lemezcsavar|horog|szemcsavar',
      5: 'ék|ékcsap|retesz|kötőelem|sarokvas|összekötő lemez|feszítővas|lánc|pánt|zsanér|reteszzár',
      6: 'epoxigyanta|neoprén ragasztó|kontakt ragasztó|melegragasztó|dekupázs ragasztó|papírragasztó|textilragasztó|műgyanta|gyurma|blu-tack|csavarhúzóbit',
      7: 'fecskendős gyanta|kémiai dübel|menetes szár|távtartó|rugóscsapszeg|csappantyú|zárógyűrű|seeger-gyűrű|kengyel|drótkötélbilincs|szorító'
    }
  },
  {
    id: 'kr3_alt_irasi_eszkoz',
    group: 'altalanos',
    topicTag: 'Iroda',
    prompt: 'Írásra, rajzolásra vagy jelölésre használt eszköz',
    hint: 'Pl. Toll, ceruza, filctoll, zsírkréta',
    person: false,
    wikiHints: ['írószer', 'golyóstoll', 'ceruza', 'filctoll', 'töltőtoll'],
    enWikiHints: ['writing implement', 'pen', 'pencil'],
    tiers: {
      1: 'toll|ceruza|filctoll|zsírkréta|golyóstoll|töltőtoll|színes ceruza|grafitceruza|kréta|szövegkiemelő|ecset',
      2: 'táblafilc|lakkfilc|alkoholos filc|rotring|mechanikus ceruza|zseléstoll|tűfilc|kalligráfiai toll|pasztellkréta|szénceruza|szén',
      3: 'irón|ácssceruza|kőművesceruza|szabókréta|viaszkréta|vékonyfilc|ecsetfilc|tustoll|mártogatós toll|lúdtoll|fémhegy',
      4: 'szivacsecset|vonalzó-toll|korektor|hibajavító|javítószalag|bélyegző|szövegpecsét|párna|tintapárna|rajzszög|körző',
      5: 'tus|tinta|akvarell ceruza|olajpasztell|krétapasztell|színezőtoll|aranytoll|ezüsttoll|láthatatlan tinta|UV toll|fényképtoll',
      6: 'sztilus|érintőtoll|digitális toll|stylus|grafikus tábla toll|kőceruza|viaszceruza|üvegceruza|festékszóró|airbrush|bőrnyomó',
      7: 'nádtoll|fémíró|íróvessző|krónikástoll|színes kréta|hólyagtoll|csontíró|párhuzamvonalzó|stenciltoll|műszaki rajztoll|rapidográf'
    }
  },
  {
    id: 'kr3_alt_csomagoloanyag',
    group: 'altalanos',
    topicTag: 'Mindennapok',
    prompt: 'Csomagolásra, tárolásra vagy szállításra használt anyag vagy edény',
    hint: 'Pl. Kartondoboz, fólia, befőttesüveg, zacskó',
    person: false,
    wikiHints: ['csomagolás', 'kartondoboz', 'műanyag fólia', 'befőttesüveg', 'boríték'],
    enWikiHints: ['packaging', 'cardboard box', 'bubble wrap'],
    tiers: {
      1: 'kartondoboz|fólia|befőttesüveg|zacskó|szatyor|boríték|doboz|üveg|palack|flakon|táska',
      2: 'buborékfólia|légpárnás fólia|sztreccsfólia|alufólia|frissentartó fólia|zárható tasak|papírzacskó|csomagolópapír|krepp-papír|selyempapír|láda',
      3: 'kanna|vödör|hordó|kosár|rekesz|tárolódoboz|ételhordó|konzervdoboz|fémdoboz|zsák|háló',
      4: 'párnázott boríték|futártasak|hungarocell|habfólia|szivacs|kötözőzsineg|ragasztószalag|pántolószalag|raklap|konténer|zsákvászon',
      5: 'csomagolóhenger|poszterhenger|ajándékdoboz|ajándéktáska|szaténszalag|celofán|vákuumtasak|hűtőtáska|termosz|bádogdoboz|kerámiaedény',
      6: 'hullámkarton|kartonlemez|pergamen|zsírpapír|viaszpapír|biológiailag lebomló zacskó|textilzsák|jutazsák|vászonszatyor|szilikon tasak|üvegballon',
      7: 'fémrekesz|faláda|műanyag láda|gyékénykosár|vesszőkosár|bőröndtok|hangszertok|képkeretdoboz|szárított fű|tőzegcsomag|habosított polietilén'
    }
  },
  {
    id: 'kr3_alt_edeny_fajta',
    group: 'altalanos',
    topicTag: 'Konyha',
    prompt: 'Főzéshez, sütéshez vagy tálaláshoz használt edény',
    hint: 'Pl. Fazék, serpenyő, tepsi, tál',
    person: false,
    wikiHints: ['konyhai edény', 'fazék', 'serpenyő', 'tepsi', 'lábas'],
    enWikiHints: ['cookware', 'saucepan', 'frying pan'],
    tiers: {
      1: 'fazék|serpenyő|tepsi|tál|lábas|bogrács|wok|jéna|kuktak|keverőtál|tálca',
      2: 'palacsintasütő|grillserpenyő|püspökkenyér-forma|muffinsütő|tortaforma|piteforma|kuglófforma|salátástál|levesestál|mélytányér|lapostányér',
      3: 'mártásos edény|nyeles lábas|tejforraló|gőzölőedény|szűrőedény|tésztafőző|pörkölő|öntöttvas edény|római tál|cserépedény|kerámiatál',
      4: 'szufléforma|ramekin|sütőlap|tepsik|kacsaütő|húspároló|párolókosár|szószedény|öntőedény|kiöntő|tálalótál',
      5: 'kínálótál|tortatál|gyümölcstál|levesestál fedővel|pástétomforma|kávéfőző|mokka|ibrik|vízforraló|teáskanna|cukortartó',
      6: 'sauté serpenyő|paellasütő|tajine|kusz-kusz edény|fondüedény|raclette-sütő|szamovár|szódásszifon|vajtartó|szószkiöntő|fűszertartó',
      7: 'rézüst|vaslábas|bádogtál|fatál|teknő|köcsög|fazekas tál|porcelán tál|ezüsttálca|üvegbúra|kelesztőtál'
    }
  },
  {
    id: 'kr3_alt_eveszkoz_talalas',
    group: 'altalanos',
    topicTag: 'Konyha',
    prompt: 'Evőeszköz vagy asztali teríték-elem',
    hint: 'Pl. Villa, merőkanál, szalvéta, pohár',
    person: false,
    wikiHints: ['evőeszköz', 'teríték', 'villa', 'kanál', 'kés'],
    enWikiHints: ['cutlery', 'tableware', 'napkin'],
    tiers: {
      1: 'villa|kanál|kés|merőkanál|szalvéta|pohár|tányér|teáskanál|evőkanál|kiskanál|bögre',
      2: 'borospohár|pezsgőspohár|söröskorsó|vizespohár|csésze|csészealj|szalvétatartó|terítő|tányéralátét|poháralátét|desszertvilla',
      3: 'desszertkanál|kávéskanál|mokkáskanál|salátáskanál|salátásvilla|tálalókanál|tésztaszedő|tortaszedő|szedőkanál|habverő|sütőlapát',
      4: 'halvilla|halkés|steak kés|vajkés|sajtkés|csigavilla|osztrigavilla|evőpálcika|szívószál|keverőpálca|jéglapát',
      5: 'fűszerszóró|sószóró|borsszóró|ecettartó|olajtartó|fogpiszkáló|fogpiszkálótartó|szalvétaszorító|asztaldísz|gyertyatartó|névkártya',
      6: 'leveseskanál|főzőkanál|fakanál|szűrőkanál|mártásos kanál|jégcsipesz|cukorcsipesz|süticsipesz|kávékiöntő|teakiöntő|tejszínes kiöntő',
      7: 'abszintkanál|grapefruitkanál|kaviárkanál|velőkanál|gyümölcskés|tájkés|ezüst evőeszköz|kristálypohár|talpas pohár|kupica|dekantáló'
    }
  },
  {
    id: 'kr3_alt_fozesi_technika',
    group: 'altalanos',
    topicTag: 'Konyha',
    prompt: 'Főzési, sütési vagy ételkészítési eljárás',
    hint: 'Pl. Párolás, grillezés, rántás, füstölés',
    person: false,
    wikiHints: ['főzés', 'párolás', 'grillezés', 'füstölés', 'sütés'],
    enWikiHints: ['cooking technique', 'braising', 'poaching'],
    tiers: {
      1: 'főzés|sütés|párolás|grillezés|rántás|füstölés|forralás|pirítás|pác|pácolás|habarás',
      2: 'blansírozás|flambírozás|karamellizálás|konfitálás|buggyantás|szuvidálás|dinsztelés|rotyogtatás|sűrítés|redukálás|abálás',
      3: 'kelesztés|dagasztás|gyúrás|nyújtás|panírozás|sózás|fűszerezés|keverés|turmixolás|pürésítés|passzírozás',
      4: 'reszelés|szeletelés|kockázás|aprítás|filézés|csontozás|kloppfolás|tűzdelés|gőzölés|bő olajban sütés|lassú főzés',
      5: 'posírozás|braising|deglazírozás|emulgeálás|temperálás|zselésítés|kocsonyásítás|sütőben sütés|nyárson sütés|bográcsozás|kőlapos sütés',
      6: 'fermentálás|savanyítás|aszalás|szárítás|sóban pácolás|hideg füstölés|meleg füstölés|liofilizálás|hőkezelés|pasztőrözés|sterilizálás',
      7: 'julienne|brunoise|chiffonade|macerálás|infuzálás|habosítás|szférifikálás|szublimálás|tárcsán sütés|cserépben sütés|kemencében sütés'
    }
  },
  {
    id: 'kr3_alt_kenyertipus',
    group: 'altalanos',
    topicTag: 'Étel',
    prompt: 'Kenyérfajta vagy pékáru típus a világból',
    hint: 'Pl. Bagett, kovászos kenyér, kifli, pita',
    person: false,
    wikiHints: ['kenyér', 'bagett', 'kovász', 'pita', 'ciabatta'],
    enWikiHints: ['bread', 'sourdough', 'baguette'],
    tiers: {
      1: 'bagett|kovászos kenyér|kifli|pita|zsemle|fehér kenyér|barna kenyér|rozskenyér|félbarna kenyér|briós|kalács',
      2: 'ciabatta|focaccia|naan|tortilla|bagel|croissant|perec|teljes kiőrlésű kenyér|magvas kenyér|burgonyás kenyér|lángos',
      3: 'tönkölykenyér|kukoricakenyér|zsúrkenyér|szendvicskenyér|toast kenyér|pumpernickel|chapati|lavash|roti|paratha|panettone',
      4: 'szódás kenyér|ír szódakenyér|barhesz|challah|kürtőskalács|pogácsa|bukta|beigli|fonott kalács|cipó|vekni',
      5: 'fűszeres kenyér|hagymás kenyér|fokhagymás kenyér|olívaolajos kenyér|diós kenyér|tökmagos kenyér|lenmagos kenyér|köleskenyér|gluténmentes kenyér|zabkenyér|pizzatészta',
      6: 'macesz|pászka|blini|injera|arepa|empanada|piadina|grissini|crostini|bruschetta|panini',
      7: 'stollen|babka|knish|simit|burek|khachapuri|damper|bannock|anadama|mantou|bao'
    }
  },
  {
    id: 'kr3_alt_salata_osszetevok',
    group: 'altalanos',
    topicTag: 'Étel',
    prompt: 'Alapanyag, ami gyakran kerül salátába',
    hint: 'Pl. Uborka, paradicsom, feta, olívabogyó',
    person: false,
    wikiHints: ['saláta', 'uborka', 'paradicsom', 'feta', 'olívabogyó'],
    enWikiHints: ['salad', 'lettuce', 'vinaigrette'],
    tiers: {
      1: 'uborka|paradicsom|feta|olívabogyó|jégsaláta|fejes saláta|lilahagyma|paprika|kukorica|sárgarépa|retek',
      2: 'rukkola|madársaláta|spenót|bébispenót|mozzarella|parmezán|tonhal|csirkemell|avokádó|krúton|olívaolaj',
      3: 'cékla|káposzta|lila káposzta|kínai kel|újhagyma|póréhagyma|zeller|szárzeller|alma|körte|dió',
      4: 'koktélparadicsom|aszalt paradicsom|fokhagyma|balzsamecet|citromlé|mustár|méz|joghurt|tejföl|majonéz|kapribogyó',
      5: 'kígyóuborka|savanyú uborka|csicseriborsó|vörösbab|fehérbab|lencse|quinoa|bulgur|kuszkusz|tofu|főtt tojás',
      6: 'gránátalma|mangó|narancs|grapefruit|füge|szőlő|tökmag|napraforgómag|szezámmag|fenyőmag|kesudió',
      7: 'articsóka|spárga|édeskömény|cikória|endívia|radicchio|római saláta|lolli rosso|vizitorma|póréhagyma-csíra|retekcsíra'
    }
  },
  {
    id: 'kr3_alt_gyumolcsle_iz',
    group: 'altalanos',
    topicTag: 'Ital',
    prompt: 'Gyümölcslé-, smoothie- vagy limonádéíz',
    hint: 'Pl. Narancslé, almalé, mangó, bodza',
    person: false,
    wikiHints: ['gyümölcslé', 'smoothie', 'limonádé', 'narancslé', 'almalé'],
    enWikiHints: ['fruit juice', 'smoothie', 'lemonade'],
    tiers: {
      1: 'narancs|alma|mangó|bodza|citrom|eper|málna|barack|őszibarack|ananász|körte',
      2: 'meggy|cseresznye|szőlő|áfonya|szilva|sárgabarack|dinnye|görögdinnye|sárgadinnye|kivi|banán',
      3: 'gránátalma|grapefruit|lime|ribizli|fekete ribizli|szeder|maracuja|passiógyümölcs|licsi|papaja|guava',
      4: 'gyömbér|menta|levendula|uborka|zeller|spenót|cékla|sárgarépa|paradicsom|vörösáfonya|tőzegáfonya',
      5: 'kókusz|füge|kaktuszfüge|sárkánygyümölcs|pomelo|mandarin|vérnarancs|bergamott|rebarbara|egres|szamóca',
      6: 'homoktövis|acai|goji|csipkebogyó|galagonya|som|birs|naspolya|szeder-citrom|eper-menta|mangó-maracuja',
      7: 'yuzu|kumquat|tamarind|soursop|durian|mangosztán|karambola|lóhere|hibiszkusz|rózsa|kardamom'
    }
  },
  {
    id: 'kr3_alt_citrus_egzotikus_gyumolcs',
    group: 'altalanos',
    topicTag: 'Természet',
    prompt: 'Déli, trópusi vagy egzotikus gyümölcs',
    hint: 'Pl. Mangó, ananász, kivi, pomelo',
    person: false,
    wikiHints: ['déligyümölcs', 'citrusfélék', 'mangó', 'ananász', 'pomelo'],
    enWikiHints: ['tropical fruit', 'citrus', 'exotic fruit'],
    tiers: {
      1: 'narancs|citrom|banán|mangó|ananász|kivi|pomelo|mandarin|grapefruit|lime|kókuszdió',
      2: 'avokádó|gránátalma|papaja|maracuja|füge|datolya|licsi|sárkánygyümölcs|guava|vérnarancs|kumquat',
      3: 'klementin|tangerin|szatírgyümölcs|cédrátcitrom|kaki|datolyaszilva|kaktuszfüge|passiógyümölcs|csillaggyümölcs|karambola|rambután',
      4: 'mangosztán|durian|jackfruit|kenyérfa gyümölcse|cherimoya|annona|tamarillo|physalis|földicseresznye|longán|pitaya',
      5: 'yuzu|bergamott|kaffir lime|ugli|minneola|szatcuma|szapotilla|szapota|lulo|feijoa|brazil cseresznye',
      6: 'soursop|graviola|cupuacu|caimito|mamey|ackee|salak|kígyógyümölcs|kiwano|szarvasdinnye|jabuticaba',
      7: 'langsat|duku|santol|belimbi|ambarella|bael|noni|tamarind|marula|buddha keze|ujjcitrom'
    }
  },
  {
    id: 'kr3_alt_bogyos_gyumolcs',
    group: 'altalanos',
    topicTag: 'Természet',
    prompt: 'Bogyós vagy apró termésű gyümölcs',
    hint: 'Pl. Eper, málna, áfonya, ribizli',
    person: false,
    wikiHints: ['bogyótermés', 'eper', 'málna', 'áfonya', 'ribizli'],
    enWikiHints: ['berry', 'strawberry', 'blueberry'],
    tiers: {
      1: 'eper|málna|áfonya|ribizli|szeder|szőlő|meggy|cseresznye|egres|fekete ribizli|szamóca',
      2: 'piros ribizli|fehér ribizli|kék áfonya|vörös áfonya|tőzegáfonya|faeper|szederbogyó|köszméte|csipkebogyó|galagonya|bodza',
      3: 'homoktövis|goji|acai|som|kökény|berkenye|fekete szeder|josta|boysen-bogyó|logan-bogyó|arónia',
      4: 'fekete berkenye|vörös szamóca|erdei szamóca|erdei málna|sárga málna|fekete málna|kínai kúszómagnólia|schisandra|mézbogyó|kamcsatkai mézbogyó|ezüstfa',
      5: 'boróka|fagyöngy|mirtusz|mahónia|tiszafa|húsos som|veresgyűrű som|csarab|áfonya-mirtusz|málna-szeder|törpemálna',
      6: 'sarki szeder|mocsári szeder|mulberry|marionberry|tayberry|youngberry|olallieberry|salmonberry|thimbleberry|dewberry|cloudberry',
      7: 'huckleberry|lingonberry|bilberry|elderberry|gooseberry|currant|cranberry|chokeberry|serviceberry|juneberry|barberry'
    }
  },
  {
    id: 'kr3_alt_gyokerzoldseg',
    group: 'altalanos',
    topicTag: 'Természet',
    prompt: 'Gyökérzöldség vagy gumós növény',
    hint: 'Pl. Répa, cékla, burgonya, retek',
    person: false,
    wikiHints: ['gyökérzöldség', 'sárgarépa', 'cékla', 'burgonya', 'retek'],
    enWikiHints: ['root vegetable', 'carrot', 'beetroot'],
    tiers: {
      1: 'sárgarépa|répa|cékla|burgonya|krumpli|retek|zeller|petrezselyemgyökér|fehérrépa|édesburgonya|batáta',
      2: 'karalábé|paszternák|torma|hónapos retek|jégcsapretek|fekete retek|csicsóka|gyömbér|kurkuma|vöröshagyma|fokhagyma',
      3: 'lilahagyma|mogyoróhagyma|salottahagyma|feketegyökér|bakszakáll|tarlórépa|karórépa|yam|jamgyökér|manióka|kasszava',
      4: 'taró|édesgyökér|wasabi|galangal|daikon|nyílgyökér|vízigesztenye|lótuszgyökér|pitypanggyökér|bojtorjángyökér|gyökérpetrezselyem',
      5: 'mángoldgyökér|szibériai hagyma|kálmosgyökér|orvosi ziliz|angelikagyökér|édeskömény-gumó|maca|jicama|yacón|oca|ulluco',
      6: 'salsify|scorzonera|parsnip|turnip|rutabaga|swede|celeriac|arracacha|konjac|mashua|tapióka',
      7: 'skirret|pignut|crosne|kínai articsóka|kudzu|tigrisdió|chufa|búzafűgyökér|rebarbaragyökér|spárgagyökér|gumbógyökér'
    }
  },
  {
    id: 'kr3_alt_levelzoldseg',
    group: 'altalanos',
    topicTag: 'Természet',
    prompt: 'Leveles zöldség vagy káposztaféle',
    hint: 'Pl. Spenót, kelkáposzta, rukkola, jégsaláta',
    person: false,
    wikiHints: ['leveles zöldség', 'spenót', 'kelkáposzta', 'rukkola', 'káposzta'],
    enWikiHints: ['leaf vegetable', 'spinach', 'kale'],
    tiers: {
      1: 'spenót|kelkáposzta|rukkola|jégsaláta|fejes saláta|káposzta|fehér káposzta|lila káposzta|kínai kel|kelbimbó|brokkoli',
      2: 'karfiol|mángold|sóska|madársaláta|római saláta|tölgylevélsaláta|endívia|cikória|radicchio|fodros kel|kale',
      3: 'pak choi|bok choy|tatsoi|mizuna|mustárlevél|vizitorma|pitypanglevél|csalán|medvehagyma|snidling|metélőhagyma',
      4: 'petrezselyemzöld|kapor|bazsalikom|koriander|menta|tárkony|zsálya|rozmaring|kakukkfű|oregánó|majoránna',
      5: 'turbolya|lestyán|citromfű|zellerzöld|sárgarépazöld|reteklevél|céklalevél|karalábélevél|szőlőlevél|amarántlevél|quinoalevél',
      6: 'kínai brokkoli|gai lan|komatsuna|napa káposzta|savoyai káposzta|kohlrabi levél|escarole|frisée|lollo biondo|lollo rosso|batávia',
      7: 'vörös leveles kel|toszkán kel|cavolo nero|kardón|tengeri kel|kaporlevél|bambuszlevél|shiso|perilla|katuk|malabár spenót'
    }
  },
  {
    id: 'kr3_alt_olajos_mag',
    group: 'altalanos',
    topicTag: 'Étel',
    prompt: 'Dióféle, mag vagy olajos mag',
    hint: 'Pl. Dió, mandula, mogyoró, szezámmag',
    person: false,
    wikiHints: ['olajos magvak', 'dió', 'mandula', 'mogyoró', 'szezámmag'],
    enWikiHints: ['nut', 'seed', 'almond'],
    tiers: {
      1: 'dió|mandula|mogyoró|szezámmag|földimogyoró|tökmag|napraforgómag|kesudió|pisztácia|mák|lenmag',
      2: 'chiamag|pekándió|makadámdió|brazil dió|paradió|fenyőmag|gesztenye|szelídgesztenye|kókusz|kakaóbab|kávébab',
      3: 'törökmogyoró|bükkmakk|makk|sárgadinnyemag|görögdinnyemag|kendermag|mustármag|köménymag|ánizsmag|édesköménymag|koriandermag',
      4: 'szőlőmag|barackmag|sárgabarackmag|szilvamag|cseresznyemag|almamag|avokádómag|tönköly|repce|szójabab|csillagánizs',
      5: 'pili dió|szerecsendió|kólamag|bételpálmamag|tigrisdió|chufa|szentjánoskenyér-mag|lótuszmag|babassu|sheadió|argándió',
      6: 'sacha inchi|kenderdió|moringa-mag|pálmamag|gyapotmag|sáfrányos szeklice|nigella|fekete kömény|zsázsamag|kálmosmag|pitypangmag',
      7: 'kandúrdió|vajszínű dió|fekete dió|hikori dió|kenguru-dió|bunya-dió|mongongo|marula-mag|okari|pachira|vörös gesztenye'
    }
  }
);
window.MEDDIG_CATEGORIES.push(
  {
    id: 'kr3_alt_gabonafajta',
    group: 'altalanos',
    topicTag: 'Étel',
    prompt: 'Gabonafajta, lisztféle vagy kása-alapanyag',
    hint: 'Pl. Zab, hajdina, rizs, bulgur, köles',
    person: false,
    wikiHints: ['gabonafélék', 'búza', 'zab', 'rizs', 'hajdina'],
    enWikiHints: ['grain', 'cereal', 'wheat'],
    tiers: {
      1: 'búza|rozs|árpa|zab|rizs|kukorica|hajdina|bulgur|köles|kuszkusz|quinoa',
      2: 'tönkölybúza|durumbúza|zabpehely|búzadara|kukoricadara|polenta|tarhonya|rizsliszt|búzaliszt|rozsliszt|barnarizs',
      3: 'jázminrizs|basmati rizs|vadrizs|árpagyöngy|gersli|kamut|alakor|tönke|amaránt|cirok|teff',
      4: 'szójaliszt|csicseriborsó-liszt|mandulaliszt|kókuszliszt|gesztenyeliszt|hajdinaliszt|kölesliszt|tápióka|szágó|puliszka|dara',
      5: 'fonio|tritikálé|vörös rizs|fekete rizs|arborio rizs|sushi rizs|risotto rizs|tört zab|zabliszt|árpaliszt|tönkölydara',
      6: 'freekeh|farro|emmer|einkorn|spelt|sorghum|millet|buckwheat|korpás búza|búzacsíra|búzakorpa',
      7: 'zabkorpa|rizskorpa|kukoricakeményítő|burgonyakeményítő|nyílgyökérliszt|kasszavaliszt|banánliszt|dióliszt|mogyoróliszt|lenmagliszt|szezámliszt'
    }
  },
  {
    id: 'kr3_alt_huvelyes',
    group: 'altalanos',
    topicTag: 'Étel',
    prompt: 'Hüvelyes zöldség vagy babféle',
    hint: 'Pl. Lencse, csicseriborsó, bab, szója',
    person: false,
    wikiHints: ['hüvelyesek', 'lencse', 'csicseriborsó', 'bab', 'szója'],
    enWikiHints: ['legume', 'lentil', 'chickpea'],
    tiers: {
      1: 'lencse|csicseriborsó|bab|szója|borsó|zöldborsó|zöldbab|vörösbab|fehérbab|tarkabab|szójabab',
      2: 'vörös lencse|sárga lencse|barna lencse|fekete lencse|beluga lencse|mungóbab|feketebab|pintobab|vesebab|vajbab|lóbbab',
      3: 'csillagfürt|földimogyoró|szárazbab|szárazborsó|sárgaborsó|feles borsó|cukorborsó|velőborsó|ceruzabab|karóbab|törpebab',
      4: 'adzukibab|szemölcsös bab|gyöngybab|cannellini|borlotti|fava bab|edamame|szentjánoskenyér|karob|lucerna|lóhere',
      5: 'spárgabab|kígyóbab|török bab|limabab|holdbab|nővérbab|pinto|navy bean|great northern|black-eyed pea|tehénbab',
      6: 'uradbab|moth bab|galambborsó|csöves borsó|tamarindusz|roobios|édesgyökér|fűszerbab|bársonybab|kardbab|szárnyasbab',
      7: 'bambara földimogyoró|szójatej-bőr|tempeh|natto|miso|szójaszósz|szélesbab|laposbab|tarkaborsó|mezőborsó|pázsitborsó'
    }
  },
  {
    id: 'kr3_alt_mez_szirup_edesito',
    group: 'altalanos',
    topicTag: 'Étel',
    prompt: 'Édesítőszer, szirup vagy lekváríz',
    hint: 'Pl. Méz, juharszirup, baracklekvár, stevia',
    person: false,
    wikiHints: ['édesítőszer', 'méz', 'juharszirup', 'lekvár', 'stevia'],
    enWikiHints: ['sweetener', 'honey', 'maple syrup'],
    tiers: {
      1: 'méz|juharszirup|baracklekvár|stevia|cukor|barna cukor|porcukor|szamócalekvár|eperlekvár|málnalekvár|szilvalekvár',
      2: 'akácméz|virágméz|hársméz|repce-méz|gesztenyeméz|agávészirup|datolyaszirup|melasz|nádcukor|kókuszcukor|xilit',
      3: 'eritrit|nyírfacukor|mézpótló|meggylekvár|cseresznyelekvár|áfonyalekvár|ribizlilekvár|szederlekvár|narancslekvár|fügelekvár|birslekvár',
      4: 'szacharin|aszpartám|szukralóz|glükózszirup|fruktóz|maltóz|rizsszirup|árpamaláta-szirup|kókuszvirág-szirup|bodzaszirup|karamellszirup',
      5: 'csipkebogyólekvár|somlekvár|kökény-lekvár|sütőtöklekvár|paradicsomlekvár|rebarbaralekvár|maracujalekvár|mangólekvár|kiwi-lekvár|gránátalmaszirup|grenadin',
      6: 'manukaméz|erdei méz|fenyőméz|napraforgóméz|levendulaméz|hajdinaméz|rózsaméz|yacon szirup|csicsókaszirup|inulin|cikóriasűrítmény',
      7: 'monk fruit|szerzetesgyümölcs|taumatin|neotám|szorbit|mannit|izomalt|maltit|laktit|kókusznektár|jaggery'
    }
  },
  {
    id: 'kr3_alt_teli_ruha',
    group: 'altalanos',
    topicTag: 'Öltözködés',
    prompt: 'Hideg időben hordott ruhadarab vagy kiegészítő',
    hint: 'Pl. Sál, kesztyű, pufidzseki, sapka',
    person: false,
    wikiHints: ['téli ruházat', 'kabát', 'sál', 'kesztyű', 'csizma'],
    enWikiHints: ['winter clothing', 'coat', 'scarf'],
    tiers: {
      1: 'sál|kesztyű|pufidzseki|sapka|kabát|télikabát|csizma|pulóver|kötött sapka|bőrkesztyű|síkabát',
      2: 'sínadrág|overál|télioverál|hótaposó|gyapjúzokni|vastag zokni|garbó|kardigán|mellény|fülvédő|csősál',
      3: 'aláöltözet|thermo nadrág|thermo felső|polárpulóver|gyapjúkabát|szövetkabát|irhabunda|bunda|prémsapka|egyujjas kesztyű|szövetkesztyű',
      4: 'szőrmegallér|kötött sál|kasmír sál|nyakmelegítő|kézmelegítő|lábszármelegítő|símaszk|balaclava|síkesztyű|túrabakancs|bélelt bakancs',
      5: 'parka|anorák|pehelykabát|szélkabát|esőkabát|pelerin|poncsó|kötött mellény|gyapjúpulóver|norvégmintás pulóver|flaneling',
      6: 'kordbársony nadrág|gyapjúnadrág|hócsizma|gumicsizma béléssel|ugg csizma|bokacsizma|szőrmecsizma|kucsma|usánka|svájcisapka|baret',
      7: 'stóla|boá|köpeny|duffle coat|trench coat|peacoat|kötött fejpánt|termoszokni|ujjatlan kesztyű|karmelegítő|hónaljmelegítő'
    }
  },
  {
    id: 'kr3_alt_nyari_ruha',
    group: 'altalanos',
    topicTag: 'Öltözködés',
    prompt: 'Meleg időben hordott ruhadarab vagy kiegészítő',
    hint: 'Pl. Rövidnadrág, póló, szalmakalap, bikinifelső',
    person: false,
    wikiHints: ['nyári ruházat', 'rövidnadrág', 'szandál', 'szalmakalap', 'fürdőruha'],
    enWikiHints: ['summer clothing', 'shorts', 'sandals'],
    tiers: {
      1: 'rövidnadrág|póló|szalmakalap|bikinifelső|bikini|fürdőruha|fürdőnadrág|szandál|papucs|napszemüveg|atléta',
      2: 'strandpapucs|flip-flop|nyári ruha|strandruha|szoknya|miniszoknya|maxiruha|top|trikó|siltes sapka|baseballsapka',
      3: 'lénvászon ing|lénvászon nadrág|capri nadrág|bermuda|farmer rövidnadrág|egyberészes fürdőruha|tankini|sarong|pareo|kaftán|strandkalap',
      4: 'szandálcipő|espadrilles|vászoncipő|balerinacipő|crocs|vízicipő|úszószemüveg|úszósapka|napellenző|kendő|fejkendő',
      5: 'spagettipántos felső|crop top|pánt nélküli felső|overál|rövid overál|playsuit|jumpsuit|tunikaruha|ingruha|polo ing|galléros póló',
      6: 'panamakalap|fedorakalap|bucket hat|halászkalap|szövetsapka|háromszögkendő|szoknyanadrág|culotte|palazzo nadrág|tengerészpóló|hawaii ing',
      7: 'bordás top|halter top|bardot felső|kimonó|boleró|bőr szandál|római szandál|platform szandál|papucscipő|nyári sál|selyemkendő'
    }
  },
  {
    id: 'kr3_alt_sportruhazat',
    group: 'altalanos',
    topicTag: 'Öltözködés',
    prompt: 'Sportoláshoz viselt ruha vagy kiegészítő',
    hint: 'Pl. Melegítő, futócipő, sportszár, fejpánt',
    person: false,
    wikiHints: ['sportruházat', 'futócipő', 'melegítő', 'mez', 'leggings'],
    enWikiHints: ['sportswear', 'activewear', 'running shoes'],
    tiers: {
      1: 'melegítő|futócipő|sportszár|fejpánt|mez|sportmelltartó|leggings|sportcipő|edzőcipő|rövidnadrág|póló',
      2: 'csuklószorító|térdvédő|könyökvédő|sípcsontvédő|edzőkesztyű|kerékpáros kesztyű|kerékpáros nadrág|úszószemüveg|úszósapka|törölköző|szurkolói sál',
      3: 'futónadrág|futópóló|futómellény|kompressziós zokni|kompressziós nadrág|edzőnadrág|széldzseki|esődzseki|túracipő|stoplis cipő|teremcipő',
      4: 'kosárlabdacipő|teniszcipő|röplabdacipő|kerékpáros cipő|mászócipő|sícipő|korcsolya|síkabát|sínadrág|síszemüveg|sisak',
      5: 'bokszkesztyű|bandázs|fogvédő|gyorsasági öv|judo ruha|karate ruha|kimono|balettcipő|spicc-cipő|dressz|tornadressz',
      6: 'triatlon ruha|búvárruha|neoprén ruha|vívómaszk|vívóruha|lovaglócsizma|lovaglónadrág|kobak|golfkesztyű|golfcipő|szurkolói mez',
      7: 'evezős kesztyű|súlyemelő öv|súlyemelő cipő|gerelyhajító cipő|szöges cipő|spikec|futóöv|izotóniás mellény|lábsúly|csuklósúly|térdbandázs'
    }
  },
  {
    id: 'kr3_alt_alsonemu_haloruha',
    group: 'altalanos',
    topicTag: 'Öltözködés',
    prompt: 'Alváshoz vagy otthoni pihenéshez viselt ruhadarab',
    hint: 'Pl. Pizsama, köntös, papucs, póló',
    person: false,
    wikiHints: ['hálóruha', 'pizsama', 'köntös', 'hálóing', 'alsónemű'],
    enWikiHints: ['sleepwear', 'pajamas', 'bathrobe'],
    tiers: {
      1: 'pizsama|köntös|papucs|póló|hálóing|alsónadrág|bugyi|melltartó|zokni|fürdőköpeny|pizsamanadrág',
      2: 'hálósapka|mamusz|szobapapucs|boxer|bokszeralsó|fecske|tanga|kombiné|trikó|atléta|kapucnis pulóver',
      3: 'pizsamafelső|flanelpizsama|selyempizsama|szatén hálóing|neglizsé|babydoll|body|harisnya|harisnyanadrág|térdzokni|titokzokni',
      4: 'otthoni nadrág|melegítőnadrág|jogger|oversize póló|kötött zokni|bolyhos zokni|plüssköntös|szemmaszk|alvómaszk|füldugó|szoptatós hálóing',
      5: 'fűző|míderek|alsószoknya|harisnyakötő|combharisnya|pánt nélküli melltartó|sportmelltartó|push-up melltartó|brazil bugyi|francia bugyi|culotte bugyi',
      6: 'kismamapizsama|kismamahálóing|hálóköntös|kimonó köntös|frottír köntös|waffle köntös|bambusz pizsama|kasmír köntös|bársony köntös|gyapjúzokni|hálópóló',
      7: 'alsóing|jégeralsó|hosszú alsónadrág|unionsuit|kezeslábas pizsama|onesie|férfi hálóing|ingpizsama|bőrpapucs|filcpapucs|bárányszőr mamusz'
    }
  },
  {
    id: 'kr3_alt_taska_tipus',
    group: 'altalanos',
    topicTag: 'Öltözködés',
    prompt: 'Táskatípus vagy hordozható tok',
    hint: 'Pl. Hátizsák, bőrönd, pénztárca, sporttáska',
    person: false,
    wikiHints: ['táska', 'hátizsák', 'bőrönd', 'pénztárca', 'kézitáska'],
    enWikiHints: ['bag', 'backpack', 'suitcase'],
    tiers: {
      1: 'hátizsák|bőrönd|pénztárca|sporttáska|kézitáska|válltáska|övtáska|iskolatáska|utazótáska|bevásárlótáska|neszesszer',
      2: 'laptoptáska|aktatáska|borítéktáska|tote bag|vászontáska|szatyor|hűtőtáska|pelankázótáska|kozmetikai táska|sminktáska|szemüvegtok',
      3: 'telefontok|tablettok|fényképezőgép-táska|túrahátizsák|hegymászó hátizsák|gurulós bőrönd|kézipoggyász|kabinbőrönd|strandtáska|kosártáska|tornazsák',
      4: 'szerszámos táska|szerszámos láda|hangszertok|gitártok|hegedűtok|ékszerdoboz|óraőrző|kártyatartó|irattartó|erszény|tarisznya',
      5: 'postástáska|futártáska|crossbody táska|clutch|hobo táska|satchel|bowling táska|orvosi táska|diplomatatáska|pénzöv|nyakba akasztható pénztárca',
      6: 'bőröndszett|ruhazsák|öltönyzsák|síbőrönd|golfzsák|horgásztáska|vadásztáska|katonai hátizsák|duffel bag|weekender|holdall',
      7: 'fűzős erszény|retikül|ridikül|batyu|málhazsák|bőrtáska|szőrmetáska|fonott kosár|bambusz táska|kalapdoboz|pipere-táska'
    }
  },
  {
    id: 'kr3_alt_szemelyes_iratok',
    group: 'altalanos',
    topicTag: 'Mindennapok',
    prompt: 'Igazolvány, kártya vagy okmány a pénztárcában',
    hint: 'Pl. Személyi igazolvány, jogosítvány, lakcímkártya',
    person: false,
    wikiHints: ['személyi igazolvány', 'vezetői engedély', 'lakcímkártya', 'útlevél', 'bankkártya'],
    enWikiHints: ['identity document', 'passport', 'driver license'],
    tiers: {
      1: 'személyi igazolvány|jogosítvány|lakcímkártya|útlevél|TAJ-kártya|adókártya|bankkártya|hitelkártya|diákigazolvány|bérlet|névjegykártya',
      2: 'vezetői engedély|törzsvásárlói kártya|pontgyűjtő kártya|ajándékkártya|belépőkártya|munkahelyi belépő|könyvtárjegy|horgászjegy|vadászjegy|SZÉP-kártya|egészségpénztári kártya',
      3: 'európai egészségbiztosítási kártya|EHIC|nyugdíjas igazolvány|fegyvertartási engedély|forgalmi engedély|törzskönyv|nemzetközi jogosítvány|vízum|tartózkodási engedély|letelepedési engedély|születési anyakönyvi kivonat',
      4: 'házassági anyakönyvi kivonat|szavazókártya|katonai igazolvány|szolgálati igazolvány|sajtóigazolvány|bírói igazolvány|ügyvédi igazolvány|orvosi pecsétkártya|gépjármű-felelősségbiztosítás|zöldkártya|utazási biztosítás',
      5: 'bérletszelvény|menetjegy|parkolóbérlet|autópálya-matrica igazolás|garanciajegy|jótállási jegy|számla|blokk|nyugta|csekk|sorsjegy',
      6: 'védettségi igazolvány|oltási könyv|nemzetközi oltási kiskönyv|donor kártya|véradói igazolvány|vöröskeresztes igazolvány|cserkész igazolvány|sportolói igazolás|versenyzői licenc|búvárengedély|pilótaengedély',
      7: 'hajóvezetői engedély|rádióamatőr engedély|műhelybérlet|klubkártya|VIP-kártya|tiszteletjegy|meghatalmazás|öröklési bizonyítvány|erkölcsi bizonyítvány|adóigazolás|egészségügyi kiskönyv'
    }
  },
  {
    id: 'kr3_alt_kozmetikai_termek',
    group: 'altalanos',
    topicTag: 'Szépségápolás',
    prompt: 'Kozmetikai vagy sminktermék',
    hint: 'Pl. Rúzs, szemspirál, alapozó, arckrém',
    person: false,
    wikiHints: ['kozmetikum', 'smink', 'rúzs', 'alapozó', 'arckrém'],
    enWikiHints: ['cosmetics', 'makeup', 'lipstick'],
    tiers: {
      1: 'rúzs|szemspirál|alapozó|arckrém|púder|szemhéjpúder|szemceruza|szájfény|ajakbalzsam|körömlakk|parfüm',
      2: 'korrektor|pirosító|highlighter|bronzosító|szemhéjtus|szemöldökceruza|szemöldökzselé|sminklemosó|micellás víz|tonik|testápoló',
      3: 'kézkrém|naptej|napolaj|önbarnító|ajakceruza|ajakradír|arcradír|arcmaszk|fátyolmaszk|szérum|szemkörnyékápoló',
      4: 'BB krém|CC krém|primer|sminkfixáló|szempillagöndörítő|műszempilla|műköröm|körömlakklemosó|körömreszelő|alapozóecset|púderecset',
      5: 'dezodor|izzadásgátló|tusfürdő|habfürdő|testradír|testolaj|bőrradír|szappan|arctisztító gél|arctisztító hab|bőrápoló olaj',
      6: 'kontúrpaletta|strobing krém|setting spray|transparent púder|kőpúder|lausz púder|ajakolaj|ajakstain|szemhéjalapozó|szemöldökpúder|szempillaszérum',
      7: 'eau de toilette|eau de parfum|parfümolaj|testpermet|hajnövesztő szérum|retinol szérum|hialuronsav szérum|C-vitamin szérum|kémiai hámlasztó|agyagmaszk|bőrnyugtató balzsam'
    }
  },
  {
    id: 'kr3_alt_hajapolas_termek',
    group: 'altalanos',
    topicTag: 'Szépségápolás',
    prompt: 'Hajápolási eszköz vagy termék',
    hint: 'Pl. Sampon, hajvasaló, fésű, hajgumi',
    person: false,
    wikiHints: ['hajápolás', 'sampon', 'hajbalzsam', 'fésű', 'hajszárító'],
    enWikiHints: ['hair care', 'shampoo', 'hairdryer'],
    tiers: {
      1: 'sampon|hajbalzsam|hajvasaló|fésű|hajgumi|hajszárító|hajkefe|hajlakk|hajzselé|hajhab|hajfesték',
      2: 'hajpakolás|hajmaszk|hajolaj|szárazsampon|hajsütővas|hajcsavaró|hajcsat|hajtű|hajpánt|fejpánt|hajvágó olló',
      3: 'hajvágógép|szakállvágó|hővédő spray|fésülőspray|göndörítő krém|simító krém|hajwax|pomádé|hajpúder|hajtonik|hajszesz',
      4: 'diffúzor|körkefe|bontókefe|tangle teezer|sörtés kefe|ritkafogú fésű|tupírfésű|csipesz|krokodilcsipesz|scrunchie|hullámcsat',
      5: 'szőke sampon|hamvasító sampon|korpásodás elleni sampon|baba sampon|szilárd sampon|hajerősítő ampulla|hajnövesztő szérum|fejbőrradír|fejbőrmasszírozó|hajszínező|szőkítőpor',
      6: 'kreppelővas|hajgöndörítő pálca|forrólevegős hajformázó|hajhosszabbítás|póthaj|paróka|hajháló|selyem párnahuzat|mikroszálas törölköző|hajturbán|bambusz fésű',
      7: 'hajkréta|hajcsillám|hajspray|hajparfüm|keratinkezelés|argánolaj|kókuszolaj|ricinusolaj|rozmaringolaj|fóliacsík|ecset festéshez'
    }
  },
  {
    id: 'kr3_alt_fogapolas_termek',
    group: 'altalanos',
    topicTag: 'Egészség',
    prompt: 'Fogápolási vagy szájhigiéniai dolog',
    hint: 'Pl. Fogkefe, fogselyem, szájvíz, fogkrém',
    person: false,
    wikiHints: ['fogápolás', 'fogkefe', 'fogkrém', 'fogselyem', 'szájvíz'],
    enWikiHints: ['oral hygiene', 'toothbrush', 'toothpaste'],
    tiers: {
      1: 'fogkefe|fogselyem|szájvíz|fogkrém|elektromos fogkefe|fogpiszkáló|fogköz-tisztító|nyelvkaparó|rágógumi|fogpótlás|fogszabályzó',
      2: 'fogfehérítő csík|fogfehérítő krém|szájzuhany|interdentális kefe|fogkefe tartó|fogkefe kupak|pótfej|bambusz fogkefe|gyerek fogkefe|baba fogkefe|ujjra húzható fogkefe',
      3: 'fogsorragasztó|fogsortisztító tabletta|fogsordoboz|fogszabályzó viasz|fogszabályzó kefe|retainer|éjszakai harapásemelő|szájspray|leheletfrissítő|mentolos cukorka|xylitol rágó',
      4: 'fluoridos fogkrém|érzékenység elleni fogkrém|gyógynövényes fogkrém|szenes fogkrém|fehérítő fogkrém|fogpor|fogkőeltávolító|plakkfestő tabletta|tükör|fogászati tükör|szonda',
      5: 'szónikus fogkefe|ultrahangos fogkefe|vízszájzuhany|fogselyemtartó|viaszolt fogselyem|viaszolatlan fogselyem|szájöblítő|antiszeptikus szájvíz|klórhexidin|gyógyszájvíz|fogínygél',
      6: 'ajakbalzsam|fogkrémnyomó|homokóra|fogmosási időzítő|fogászati ék|gumiszalag|fogszabályzó kulcs|UV sterilizáló|utazó fogkefe|összecsukható fogkefe|szilikon fogkefe',
      7: 'miswak|rágóbot|fogcsiszoló por|fogtömő viasz|ideiglenes tömés|harapásvédő|sportfogvédő|szájkampó|nyálfogó|fogászati vattatekercs|fogzománc-erősítő'
    }
  },
  {
    id: 'kr3_alt_elsosegely_kellek',
    group: 'altalanos',
    topicTag: 'Egészség',
    prompt: 'Dolog, ami egy elsősegélydobozban van',
    hint: 'Pl. Sebtapasz, gézlap, fertőtlenítő, olló',
    person: false,
    wikiHints: ['elsősegély', 'sebtapasz', 'gézlap', 'kötszer', 'fertőtlenítő'],
    enWikiHints: ['first aid kit', 'bandage', 'antiseptic'],
    tiers: {
      1: 'sebtapasz|gézlap|fertőtlenítő|olló|fásli|kötszer|gumikesztyű|csipesz|lázmérő|fájdalomcsillapító|vatta',
      2: 'ragtapasz|szigetelőszalag|háromszögkendő|mentőfólia|izolációs fólia|biztosítótű|gyorskötszer|nyomókötés|steril mull-lap|szemöblítő|égési gél',
      3: 'jód|betadine|alkoholos törlőkendő|hidrogén-peroxid|szteril víz|fiziológiás sóoldat|jégakku|hideg borogatás|melegítő tasak|rugalmas pólya|kullancscsipesz',
      4: 'orvosikesztyű|nitril kesztyű|szájmaszk|lélegeztető maszk|lélegeztető kendő|szemkimosó|szemcsipesz|sebszélzáró csík|steri-strip|vérzéscsillapító|fásli kapocs',
      5: 'rugalmas háló|tubusos kötszer|parafinos géz|vízhólyagtapasz|herpesztapasz|rovarcsípés elleni krém|antihisztamin|lázcsillapító|görcsoldó|széntabletta|rehidratáló por',
      6: 'sín|ujjsín|tourniquet|érzorító|szorítókötés|vérnyomásmérő|pulzoximéter|zseblámpa|síp|térkép|segélyhívó lista',
      7: 'fecskendő|tű|szikepenge|varrókészlet|szemkötés|fülcsepp|szemcsepp|orrcsepp|gyomorsavlekötő|glükóztabletta|adrenalin injekció'
    }
  },
  {
    id: 'kr3_alt_orvosi_szakrendeles',
    group: 'altalanos',
    topicTag: 'Egészség',
    prompt: 'Orvosi szakág vagy rendelői részleg',
    hint: 'Pl. Fogászat, szemészet, bőrgyógyászat, sebészet',
    person: false,
    wikiHints: ['orvostudomány', 'fogászat', 'szemészet', 'bőrgyógyászat', 'kardiológia'],
    enWikiHints: ['medical specialty', 'cardiology', 'dermatology'],
    tiers: {
      1: 'fogászat|szemészet|bőrgyógyászat|sebészet|belgyógyászat|gyermekgyógyászat|nőgyógyászat|urológia|kardiológia|neurológia|ortopédia',
      2: 'fül-orr-gégészet|pszichiátria|reumatológia|tüdőgyógyászat|onkológia|endokrinológia|gasztroenterológia|allergológia|traumatológia|radiológia|labor',
      3: 'idegsebészet|szívsebészet|plasztikai sebészet|szájsebészet|érsebészet|gyermeksebészet|hematológia|immunológia|infektológia|nefrológia|patológia',
      4: 'aneszteziológia|intenzív osztály|sürgősségi osztály|rehabilitáció|fizioterápia|pszichológia|logopédia|dietetika|audiológia|szájhigiénia|fogszabályozás',
      5: 'diabetológia|hepatológia|proktológia|andrologia|neonatológia|geriátria|sportorvoslás|foglalkozás-egészségügy|igazságügyi orvostan|nukleáris medicina|genetika',
      6: 'parodontológia|endodoncia|protetika|gyermekfogászat|baleseti sebészet|kézsebészet|mellkassebészet|hassebészet|transzplantáció|égésplasztika|szexológia',
      7: 'addiktológia|szomnológia|foniátria|neuropszichiátria|gyermekpszichiátria|toxikológia|epidemiológia|társadalomorvostan|repülőorvostan|búvárorvostan|palliativ ellátás'
    }
  },
  {
    id: 'kr3_alt_egeszsegugyi_tunet',
    group: 'altalanos',
    topicTag: 'Egészség',
    prompt: 'Gyakori betegségtünet vagy panasz',
    hint: 'Pl. Láz, köhögés, fejfájás, szédülés',
    person: false,
    wikiHints: ['tünet', 'láz', 'köhögés', 'fejfájás', 'szédülés'],
    enWikiHints: ['symptom', 'fever', 'cough'],
    tiers: {
      1: 'láz|köhögés|fejfájás|szédülés|nátha|orrfolyás|torokfájás|hányinger|hányás|hasmenés|hőemelkedés',
      2: 'fáradtság|gyengeség|izomfájdalom|ízületi fájdalom|hátfájás|derékfájás|hasfájás|gyomorfájás|székrekedés|tüsszögés|orrdugulás',
      3: 'hidegrázás|borzongás|izzadás|bőrkiütés|viszketés|légszomj|nehézlégzés|mellkasi fájdalom|szívdobogás|ájulás|étvágytalanság',
      4: 'rekedtség|fülfájás|fogfájás|szemvörösség|könnyezés|fényérzékenység|homályos látás|fülzúgás|álmatlanság|aluszékonyság|szomjúság',
      5: 'nyirokcsomó-duzzanat|ödéma|vizesedés|zsibbadás|bizsergés|görcs|remegés|sápadtság|sárgaság|vérzés|orrvérzés',
      6: 'puffadás|gyomorégés|savas reflux|büfögés|szájszárazság|ízvesztés|szaglásvesztés|memóriazavar|koncentrációs zavar|szorongás|levertség',
      7: 'verítékezés|csonthártyafájdalom|hajhullás|körömtöredezés|kiszáradás|hipotermia|hipertermia|tachikardia|bradikardia|szikralátás|kettőslátás'
    }
  },
  {
    id: 'kr3_alt_egeszseges_szokas',
    group: 'altalanos',
    topicTag: 'Egészség',
    prompt: 'Egészséges életmódbeli szokás vagy tevékenység',
    hint: 'Pl. Futás, meditáció, vízfogyasztás, nyújtás',
    person: false,
    wikiHints: ['egészséges életmód', 'futás', 'meditáció', 'alvás', 'táplálkozás'],
    enWikiHints: ['healthy habit', 'exercise', 'meditation'],
    tiers: {
      1: 'futás|meditáció|vízfogyasztás|nyújtás|séta|alvás|úszás|kerékpározás|jóga|edzés|gyümölcsevése',
      2: 'zöldségfogyasztás|rendszeres étkezés|korán fekvés|fogmosás|kézmosás|túrázás|tánc|tornázás|pilates|légzőgyakorlat|olvasás',
      3: 'időszakos böjt|vitaminpótlás|zöld tea ivás|cukormegvonás|sócsökkentés|alkoholmentesség|dohányzás mellőzése|naptej használat|képernyőidő csökkentés|naplózás|hálaadás',
      4: 'erőnléti edzés|kardió edzés|bemelegítés|levezetés|lépésszámlálás|aktív pihenés|szaunázás|hideg vizes zuhany|természetjárás|szabadtéri sport|reggeli torna',
      5: 'rostfogyasztás|fehérjebevitel|omega-3 bevitel|probiotikumok|fermentált ételek|főzés otthon|ételtervezés|tudatos étkezés|szociális kapcsolatok|önkénteskedés|szabadtéri játék',
      6: 'súlyzós edzés|saját testsúlyos edzés|calisthenics|intervallum edzés|HIIT|mobility edzés|gerinctorna|úszástechnika|sziklamászás|evezés|síelés',
      7: 'vérnyomásmérés|szűrővizsgálat|fogászati ellenőrzés|szemészeti ellenőrzés|ergonómikus munkaállomás|álló asztal|mikroszünet|kékfény-szűrés|alváshigiénia|digitális detox|erdei fürdőzés'
    }
  },
  {
    id: 'kr3_alt_nyaralasi_tevekenyseg',
    group: 'altalanos',
    topicTag: 'Utazás',
    prompt: 'Tevékenység, amit nyaralás alatt szoktak csinálni',
    hint: 'Pl. Napozás, városnézés, úszás, fényképezés',
    person: false,
    wikiHints: ['nyaralás', 'napozás', 'városnézés', 'úszás', 'kirándulás'],
    enWikiHints: ['vacation activity', 'sightseeing', 'sunbathing'],
    tiers: {
      1: 'napozás|városnézés|úszás|fényképezés|fürdés|strandolás|pihenés|kirándulás|túrázás|olvasás|fagyizás',
      2: 'sznorkelezés|búvárkodás|szörfözés|vitorlázás|csónakázás|kajaksport|SUP|múzeumlátogatás|vásárlás|szuvenír vásárlás|étterembe járás',
      3: 'helyi ételek kóstolása|borkóstolás|kávézás|szabadtéri koncert|fesztiválozás|kempingezés|tábortűz|horgászat|kerékpározás|tájfotózás|naplemente nézés',
      4: 'hajókirándulás|katamaránozás|jet-ski|vízisí|ejtőernyőzés|siklóernyőzés|zip-line|kalandpark|vidámpark|állatkert|aquapark',
      5: 'várnézés|templomlátogatás|piaclátogatás|gasztrotúra|séta a parton|kagylógyűjtés|homokvárépítés|strandröplabda|strandfoci|tollaslabda|társasjátékozás',
      6: 'sétarepülés|helikopteres túra|delfinles|bálnales|szafari|barlangtúra|sziklamászás|hegymászás|vízesés nézés|fürdőzés|termálfürdő',
      7: 'főzőtanfolyam|kerámiaműhely|szelfizés|vlogolás|képeslapírás|bélyeggyűjtés|térképolvasás|geocaching|csillagnézés|hajnalnézés|piknikezés'
    }
  },
  {
    id: 'kr3_alt_szallodai_szolgaltatas',
    group: 'altalanos',
    topicTag: 'Utazás',
    prompt: 'Szállodai szolgáltatás, helyiség vagy felszerelés',
    hint: 'Pl. Recepció, minibár, szauna, reggeliző',
    person: false,
    wikiHints: ['szálloda', 'recepció', 'minibár', 'szauna', 'wellness'],
    enWikiHints: ['hotel amenity', 'concierge', 'room service'],
    tiers: {
      1: 'recepció|minibár|szauna|reggeliző|étterem|bár|medence|wellness|parkoló|lift|szobaszerviz',
      2: 'jacuzzi|pezsgőfürdő|gőzfürdő|masszázs|edzőterem|fitneszterem|konferenciaterem|wifi|klíma|légkondicionáló|tévé',
      3: 'széf|szobaszéf|hajszárító|köntös|papucs|törölköző|ágynemű|erkély|terasz|kert|játszótér',
      4: 'játszószoba|gyereksarok|bárpult|lobbi|társalgó|csomagszoba|mosoda|ruhatisztítás|vasalás|transzfer|reptéri transzfer',
      5: 'portaszolgálat|concierge|ébresztés|késői kijelentkezés|korai bejelentkezés|all inclusive|félpanzió|teljes panzió|svédasztal|bárterasz|tetőterasz',
      6: 'sószoba|infrakabin|finn szauna|aromaszauna|merülőmedence|élménymedence|gyerekmedence|napozóterasz|biliárdasztal|csocsó|bowling',
      7: 'kerékpárkölcsönzés|autókölcsönzés|pénzváltás|szépségszalon|fodrászat|ajándékbolt|újságos|business center|nyomtató|töltőállomás|elektromos autó töltő'
    }
  },
  {
    id: 'kr3_alt_utazas_jarmu_elem',
    group: 'altalanos',
    topicTag: 'Közlekedés',
    prompt: 'Autóban, vonaton vagy repülőn található elem',
    hint: 'Pl. Biztonsági öv, fejtámla, ablak, csomagtartó',
    person: false,
    wikiHints: ['gépjármű', 'biztonsági öv', 'kormánykerék', 'csomagtartó', 'légzsák'],
    enWikiHints: ['vehicle interior', 'seat belt', 'steering wheel'],
    tiers: {
      1: 'biztonsági öv|fejtámla|ablak|csomagtartó|ülés|kormány|fék|gázpedál|tükör|ajtó|klíma',
      2: 'légzsák|műszerfal|sebességváltó|kézifék|kesztyűtartó|kartámasz|szélvédő|ablaktörlő|napellenző|szőnyeg|pohártartó',
      3: 'lámpa|olvasólámpa|asztalka|lehajtható asztal|redőny|függöny|csomagtér|kalaptartó|poggyásztartó|kapaszkodó|fülhallgató',
      4: 'szivargyújtó|USB-csatlakozó|töltő|szellőző|fűtés|ülésfűtés|ülésállítás|gomb|vészfék|vészjelző|mentőmellény',
      5: 'oxigénmaszk|szemetes|hamutartó|szövetkárpit|lábtartó|bőrhuzat|üléskárpit|tolótető|napfénytető|tetőcsomagtartó|vonóhorog',
      6: 'sebességmérő|fordulatszámmérő|navigáció|rádió|hangszóró|mikrofon|kamera|tolatókamera|szenzor|tempomat|indítógomb',
      7: 'kuplung|pedál|kilincszár|gyerekzár|ablakemelő|tükörállító|fényerőszabályzó|biztosítéktábla|mentődoboz|elakadásjelző háromszög|tűzoltó készülék'
    }
  },
  {
    id: 'kr3_alt_kozlekedesi_tabla',
    group: 'altalanos',
    topicTag: 'Közlekedés',
    prompt: 'Közlekedési tábla vagy útburkolati jel',
    hint: 'Pl. Stoptábla, elsőbbségadás, zebra, körforgalom',
    person: false,
    wikiHints: ['közlekedési tábla', 'stoptábla', 'zebra', 'körforgalom', 'sebességkorlátozás'],
    enWikiHints: ['traffic sign', 'stop sign', 'crosswalk'],
    tiers: {
      1: 'stoptábla|elsőbbségadás|zebra|körforgalom|behajtani tilos|megállni tilos|várakozni tilos|parkoló|egyirányú út|sebességkorlátozás|vasúti átjáró',
      2: 'gyalogos átkelőhely|főútvonal|főútvonal vége|zsákutca|kijelölt gyalogosátkelő|kerékpárút|gyalogút|lakó-pihenő övezet|előzni tilos|kanyarodni tilos|megfordulni tilos',
      3: 'autópálya|autóút|település kezdete|település vége|veszélyes kanyar|lejtő|emelkedő|csúszós út|vadveszély|gyermekek|iskola',
      4: 'útfelbontás|útépítés|terelés|kikerülés|záróvonal|szaggatott vonal|kettős záróvonal|nyíl|buszsáv|buszmegálló|villamosmegálló',
      5: 'állati erővel vont jármű|kézikocsi|traktor|teherautó behajtani tilos|súlykorlátozás|magasságkorlátozás|szélességkorlátozás|tengelyterhelés|kötelező haladási irány|jobbra kanyarodni kötelező|balra kanyarodni kötelező',
      6: 'egyéb veszély|egyenrangú útkereszteződés|kétirányú forgalom|útbeszűkülés|bukkanó|kőfelverődés|oldalszél|forgalmi lámpa|alagút|híd|komp',
      7: 'zöld jelzés|piros jelzés|sárga jelzés|macskaszem|terelőbója|terelőkúp|sorompó|fényvisszaverő oszlop|útpadka|megállás helye|taxiállomás'
    }
  },
  {
    id: 'kr3_alt_utca_elem',
    group: 'altalanos',
    topicTag: 'Város',
    prompt: 'Dolog, amit egy városi utcán látsz',
    hint: 'Pl. Kandeláber, kuka, pad, tűzcsap',
    person: false,
    wikiHints: ['utcabútor', 'kandeláber', 'pad', 'tűzcsap', 'buszmegálló'],
    enWikiHints: ['street furniture', 'streetlight', 'fire hydrant'],
    tiers: {
      1: 'kandeláber|kuka|pad|tűzcsap|buszmegálló|járda|úttest|zebra|közlekedési lámpa|lámpaoszlop|fa',
      2: 'szemetes|postaláda|biciklitároló|kerékpártároló|szökőkút|virágcserép|virágláda|reklámtábla|hirdetőoszlop|utcanévtábla|házszámtábla',
      3: 'csatornafedél|aknafedél|víznyelő|szegélykő|járdaszegély|korlát|terelőoszlop|pollerek|fáklya|óra|köztéri óra',
      4: 'újságosstand|virágárus|kávézó terasz|napernyő|kirakat|kapualj|kapu|kerítés|sövény|bokor|gyep',
      5: 'parkolóóra|parkolóautomata|töltőoszlop|roller|elektromos roller|szobor|emlékmű|emléktábla|információs tábla|térkép|irányjelző',
      6: 'telefonfülke|bankautomata|ATM|csomagautomata|italautomata|sültgesztenye-árus|pavilon|bódé|aluljáró|felüljáró|gyalogoshíd',
      7: 'villamosvezeték|felsővezeték|díszburkolat|macskakő|térkő|vízszóró|kutyaürülék-gyűjtő|kutyaitató|madáretető|fali lámpa|kábelakna'
    }
  }
);
