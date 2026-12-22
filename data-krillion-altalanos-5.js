window.MEDDIG_CATEGORIES = window.MEDDIG_CATEGORIES || [];
window.MEDDIG_CATEGORIES.push(
  {
    id: 'kr3_alt_munkakor_it',
    group: 'altalanos',
    topicTag: 'Munka',
    prompt: 'Informatikai, mérnöki vagy tudományos szakma',
    hint: 'Pl. Programozó, tesztelő, adatelemző, mérnök',
    person: false,
    wikiHints: ['informatikai szakma', 'mérnöki szakma', 'szoftverfejlesztés', 'tudományos kutatás'],
    enWikiHints: ['information technology occupation', 'engineering profession', 'computer science career'],
    tiers: {
      1: 'programozó|szoftverfejlesztő|mérnök|informatikus|tesztelő|adatelemző|rendszergazda|webfejlesztő|villamosmérnök|gépészmérnök|fizikus',
      2: 'építészmérnök|vegyészmérnök|biológus|kémikus|matematikus|adatbázis-adminisztrátor|hálózatmérnök|kiberbiztonsági szakértő|projektmenedzser|UX designer|rendszermérnök',
      3: 'UI designer|termékmenedzser|scrum master|DevOps mérnök|mobilfejlesztő|játékfejlesztő|adatvédő|statisztikus|asztrofizikus|geológus|mikrobiológus',
      4: 'beágyazott fejlesztő|mechatronikai mérnök|robotikai mérnök|környezetmérnök|élelmiszermérnök|közlekedésmérnök|építőmérnök|űrmérnök|genetikus|bioinformatikus|meteorológus',
      5: 'felhőmérnök|adatmérnök|gépi tanulási mérnök|mesterséges intelligencia kutató|számítógépes nyelvész|kriptográfus|optikai mérnök|akusztikai mérnök|bányamérnök|hajómérnök|hidrológus',
      6: 'penetrációs tesztelő|biztonsági elemző|automatizálási mérnök|minőségbiztosítási mérnök|hardvermérnök|félvezetőmérnök|nukleáris mérnök|anyagmérnök|biokémikus|ökológus|oceanográfus',
      7: 'kvantumfizikus|plazmafizikus|sejtbiológus|virológus|paleontológus|vulkanológus|szeizmológus|topográfus|kartográfus|számítógépes grafikus|ergonómiai mérnök'
    }
  },
  {
    id: 'kr3_alt_kozlekedesi_hely',
    group: 'altalanos',
    topicTag: 'Közlekedés',
    prompt: 'Közlekedési létesítmény vagy csomópont',
    hint: 'Pl. Buszmegálló, vasútállomás, parkolóház, kikötő',
    person: false,
    wikiHints: ['közlekedési csomópont', 'vasútállomás', 'repülőtér', 'kikötő'],
    enWikiHints: ['transport hub', 'train station', 'airport terminal'],
    tiers: {
      1: 'buszmegálló|vasútállomás|repülőtér|kikötő|metróállomás|parkolóház|benzinkút|villamosmegálló|taxiállomás|pályaudvar|buszpályaudvar',
      2: 'autómosó|autópálya-felhajtó|felüljáró|aluljáró|körforgalom|kereszteződés|zebra|híd|alagút|kompkikötő|hajóállomás',
      3: 'terminál|váróterem|peron|vágány|sorompó|jegyiroda|csomagmegőrző|kerékpártároló|rollerállomás|töltőállomás|elektromos töltőpont',
      4: 'pihenőhely|autópálya-pihenő|kijárat|lehajtó|gyalogátkelő|felvonóállomás|siklóállomás|libegőállomás|helikopter-leszálló|repülőgép-hangár|dokk',
      5: 'móló|rakpart|átrakodó|teherpályaudvar|rendezőpályaudvar|kocsiszín|remíz|garázs|parkoló|mélygarázs|P+R parkoló',
      6: 'vámudvar|határátkelő|irányítótorony|forgalomirányító központ|vasúti átjáró|váltó|zsákutca|kanyarodósáv|buszsáv|kerékpárút|gyorsforgalmi út',
      7: 'zsilip|csatornakikötő|vitorláskikötő|szárazdokk|konténerterminál|logisztikai központ|vasúti depó|alállomás|trolibuszmegálló|elővárosi állomás|megállóhely'
    }
  },
  {
    id: 'kr3_alt_kerekpar_tipus',
    group: 'altalanos',
    topicTag: 'Közlekedés',
    prompt: 'Kerékpár- vagy mikromobilitási eszköztípus',
    hint: 'Pl. Mountain bike, roller, városi bicikli, e-bike',
    person: false,
    wikiHints: ['kerékpár típusok', 'elektromos roller', 'mikromobilitás', 'bicikli'],
    enWikiHints: ['bicycle types', 'electric scooter', 'micromobility vehicle'],
    tiers: {
      1: 'mountain bike|roller|városi bicikli|e-bike|országúti kerékpár|BMX|elektromos roller|tandem|tricikli|futóbicikli|összecsukható kerékpár',
      2: 'trekking kerékpár|cruiser|gyerekbicikli|egykerekű|gördeszka|görkorcsolya|hoverboard|segway|monowheel|elektromos gördeszka|cargo bike',
      3: 'gravel bike|cross kerékpár|fitnesz kerékpár|elektromos bicikli|pedelec|fixi|egysebességes kerékpár|kemping bicikli|női vázas bicikli|férfi vázas bicikli|összteleszkópos kerékpár',
      4: 'merevfarú kerékpár|downhill kerékpár|enduro kerékpár|dirt jump bicikli|trial bicikli|fekvőkerékpár|rekumbens|velomobil|teherkerékpár|háromkerekű kerékpár|longboard',
      5: 'penny board|waveboard|snakeboard|rollerkorcsolya|kétszemélyes roller|terep roller|freestyle roller|összecsukható roller|közösségi kerékpár|bérroller|elektromos tricikli',
      6: 'cyclocross kerékpár|időfutam kerékpár|triatlon kerékpár|fatbike|hóbicikli|vízibicikli|pályakerékpár|vintage kerékpár|retro bicikli|chopper bicikli|lowrider bicikli',
      7: 'tall bike|elliptikus bicikli|stepper roller|drift trike|quadricikli|riksa|pedicab|elektromos riksa|egyensúlyozó roller|e-unicycle|mini bike'
    }
  },
  {
    id: 'kr3_alt_auto_tipus_karosszeria',
    group: 'altalanos',
    topicTag: 'Közlekedés',
    prompt: 'Autó karosszériatípus vagy járműkategória',
    hint: 'Pl. Kombi, SUV, kabrió, limuzin, pickup',
    person: false,
    wikiHints: ['autó karosszériatípus', 'járműkategória', 'személygépkocsi', 'haszongépjármű'],
    enWikiHints: ['car body style', 'vehicle category', 'automobile classification'],
    tiers: {
      1: 'kombi|SUV|kabrió|limuzin|pickup|személyautó|kisbusz|teherautó|kamion|furgon|kupé',
      2: 'szupermini|ferdehátú|szabadidő-autó|terepjáró|egyterű|minivan|sportautó|versenyautó|lakóautó|lakókocsi|kisteherautó',
      3: 'hatchback|szán|sedan|szedán|roadster|targa|crossover|microcar|városi kisautó|családi autó|hibrid autó',
      4: 'elektromos autó|dízel autó|benzin autó|kompakt autó|középkategóriás autó|felsőkategóriás autó|luxusautó|veterán autó|oldtimer|sportkupé|túraautó',
      5: 'liftback|fastback|shooting brake|hardtop|spyder|buggy|quad|atv|platós teherautó|billencs|nyerges vontató',
      6: 'pótkocsis teherautó|tartálykocsi|hűtőkocsi|betonmixer|daruautó|mentőautó|tűzoltóautó|rendőrautó|halottaskocsi|pénzszállító|kukásautó',
      7: 'landaulet|phaeton|barchetta|berlinetta|gran turismo|muscle car|pony car|hot hatch|kei car|amphibia|monovolume'
    }
  },
  {
    id: 'kr3_alt_takaritasi_feladat',
    group: 'altalanos',
    topicTag: 'Otthon',
    prompt: 'Házimunka vagy takarítási tevékenység',
    hint: 'Pl. Porszívózás, felmosás, vasalás, ablaktisztítás',
    person: false,
    wikiHints: ['házimunka', 'takarítás', 'háztartási teendő', 'otthoni rendrakás'],
    enWikiHints: ['housekeeping', 'household chore', 'cleaning task'],
    tiers: {
      1: 'porszívózás|felmosás|vasalás|ablaktisztítás|mosogatás|mosás|portörlés|seprés|rendrakás|teregetés|szemétlevitel',
      2: 'ágyazás|ágyneműcsere|főzés|bevásárlás|hajtogatás|vízkőtelenítés|súrolás|fertőtlenítés|szőnyegtisztítás|pókhálózás|locsolás',
      3: 'tükörtisztítás|sütőtisztítás|hűtőtisztítás|mosógéptisztítás|cipőpucolás|függönymosás|kárpittisztítás|fényezés|polírozás|fűnyírás|levélseprés',
      4: 'szellőztetés|zsírtalanítás|lefolyótisztítás|csempetisztítás|fugatisztítás|parkettatisztítás|konyhatakarítás|fürdőszobatakarítás|WC-pucolás|kádsurolás|zuhanykabin-tisztítás',
      5: 'mikrohullámú-tisztítás|páraelszívó-tisztítás|radiátortisztítás|redőnytisztítás|ajtólemosás|kilincsfertőtlenítés|szekrényrendezés|kamrarendezés|fagyasztó-leolvasztás|kukafertőtlenítés|hamuzás',
      6: 'kárpitporszívózás|matracforgatás|gőzölés|szegélyléc-törlés|kapcsoló-törlés|lámpabúra-tisztítás|könyvportalanítás|képkeret-törlés|teraszseprés|garázstakarítás|pincetakarítás',
      7: 'padlássöprés|eresztisztítás|kéményseprés|hólapátolás|gyomlálás|lomtalanítás|szelektív válogatás|ruhaátválogatás|cipőtisztítás|ezüstpucolás|rézpucolás'
    }
  },
  {
    id: 'kr3_alt_mosogatasi_elem',
    group: 'altalanos',
    topicTag: 'Konyha',
    prompt: 'Mosogatáshoz használt dolog vagy gépalkatrész',
    hint: 'Pl. Szivacs, mosogatószer, gumikesztyű, csepegtető',
    person: false,
    wikiHints: ['mosogatás', 'mosogatógép', 'konyhai mosogató', 'tisztítószer'],
    enWikiHints: ['dishwashing', 'dishwasher part', 'kitchen sink supply'],
    tiers: {
      1: 'szivacs|mosogatószer|gumikesztyű|csepegtető|mosogatótálca|konyharuha|dörzsi|mosogatógép|csap|szűrő|lefolyó',
      2: 'mosogatókapszula|mosogatótabletta|öblítőszer|vízlágyító só|mosogatókefe|fémdörzsi|mosogatópor|dugó|szifon|csaptelep|edényszárító',
      3: 'evőeszközkosár|alsó kosár|felső kosár|szórókar|szűrőkosár|sóadagoló|mosogatószer-tartó|csepegtetőtálca|szivacstartó|szappanadagoló|törlőkendő',
      4: 'mikroszálas kendő|papírtörlő|tálcamatt|mosogatóalátét|konyhai kesztyű|kötény|vízforraló|melegvíz|zsíroldó|ecet|szódabikarbóna',
      5: 'mosogatószemcsés por|tisztítótabletta|gépfrissítő|géptisztító|tömítőgumi|ajtótömítés|zsanér|vízbevezető cső|kifolyócső|leeresztőszivattyú|fűtőszál',
      6: 'sótartály fedél|öblítőnyílás|indítógomb|programkapcsoló|kijelző|evőeszköztálca|pohártartó|tányértartó rács|görögkerék|kosárgörgő|lefolyószűrő',
      7: 'perlátor|zuhanyfej|kihúzható csapfej|sarokszelep|túlfolyó|szagelszívó|lefolyótisztító gél|pumpa|csőgörény|gumi alátét|fémcsiszoló'
    }
  },
  {
    id: 'kr3_alt_barkacsolas_elem',
    group: 'altalanos',
    topicTag: 'Műhely',
    prompt: 'Barkácsoláshoz vagy felújításhoz használt anyag',
    hint: 'Pl. Festék, gipszkarton, csempe, szilikon',
    person: false,
    wikiHints: ['építőanyag', 'barkácsolás', 'lakásfelújítás', 'festés'],
    enWikiHints: ['building material', 'home renovation supply', 'DIY material'],
    tiers: {
      1: 'festék|gipszkarton|csempe|szilikon|ragasztó|glett|fa|csavar|szeg|homok|cement',
      2: 'kavics|sóder|tégla|habarcs|vakolat|alapozó|lakk|pác|tapéta|parketta|laminált padló',
      3: 'járólap|fugázó|csemperagasztó|purhab|szigetelőanyag|kőzetgyapot|üveggyapot|hungarocell|OSB lap|rétegelt lemez|forgácslap',
      4: 'MDF lap|gipsz|vízmérték|szalag|maszkolószalag|szigetelőszalag|csiszolópapír|festőfólia|takarófólia|drót|huzal',
      5: 'fémprofil|CD profil|UD profil|dübel|tipli|alátét|anya|csavarmenetes szár|pánt|zsanér|szegélyléc',
      6: 'párnafák|deszka|gerenda|léc|lambéria|betonacél|drótháló|üvegszövet háló|párazáró fólia|vízszigetelés|bitumenes lemez',
      7: 'epoxigyanta|akril|tömítőpaszta|fémfesték|rozsdagátló|oldószer|hígító|terpentin|faolaj|méhviasz|mész'
    }
  },
  {
    id: 'kr3_alt_elektromos_alkatresz',
    group: 'altalanos',
    topicTag: 'Technika',
    prompt: 'Kábel, csatlakozó vagy elektronikai alkatrész',
    hint: 'Pl. USB-kábel, elem, biztosíték, kapcsoló',
    person: false,
    wikiHints: ['elektronikai alkatrész', 'kábel', 'csatlakozó', 'áramkör'],
    enWikiHints: ['electronic component', 'electrical connector', 'cable type'],
    tiers: {
      1: 'USB-kábel|elem|biztosíték|kapcsoló|konnektor|dugó|hosszabbító|elosztó|töltőkábel|HDMI-kábel|akkumulátor',
      2: 'villanykörte|LED|ellenállás|kondenzátor|tranzisztor|dióda|vezeték|kábelkötegelő|sorkapocs|adapter|tápegység',
      3: 'jack-kábel|AUX-kábel|Ethernet-kábel|LAN-kábel|koax-kábel|optikai kábel|SCART-kábel|VGA-kábel|DVI-kábel|DisplayPort-kábel|tápkábel',
      4: 'micro-USB|USB-C|Lightning-kábel|RCA-kábel|XLR-kábel|MIDI-kábel|antenna-kábel|hangszórókábel|zsinór|bannándugó|krokodilcsipesz',
      5: 'relé|tekercs|induktor|potenciométer|nyomógomb|váltókapcsoló|érzékelő|szenzor|fotóellenállás|LED-szalag|nyomtatott áramkör',
      6: 'mikrovezérlő|integrált áramkör|processzor|chip|kvarckristály|egyenirányító|transzformátor|feszültségszabályozó|hűtőborda|ventilátor|biztosítéktábla',
      7: 'földelés|csillárkapcsoló|keresztkapcsoló|dimmer|alkonykapcsoló|mozgásérzékelő|szigetelőszalag|zsugorcső|forrasztóón|gyanta|próbapanel'
    }
  },
  {
    id: 'kr3_alt_szamitogep_resztargy',
    group: 'altalanos',
    topicTag: 'Technika',
    prompt: 'Számítógépes vagy telefonos kiegészítő',
    hint: 'Pl. Egér, töltő, webkamera, fejhallgató',
    person: false,
    wikiHints: ['számítógép-periféria', 'telefonkiegészítő', 'hardver', 'külső eszköz'],
    enWikiHints: ['computer peripheral', 'phone accessory', 'input device'],
    tiers: {
      1: 'egér|töltő|webkamera|fejhallgató|billentyűzet|monitor|pendrive|fülhallgató|telefontok|kijelzővédő|egérpad',
      2: 'hangszóró|mikrofon|nyomtató|szkenner|külső merevlemez|SD-kártya|memóriakártya|powerbank|kábel|adapter|dokkoló',
      3: 'router|modem|wifi-erősítő|USB-hub|kártyaolvasó|headset|szelfibot|telefonállvány|autós tartó|vezeték nélküli töltő|stylus',
      4: 'rajztábla|játékvezérlő|kontroller|joystick|kormány|VR-szemüveg|okosóra|okoskarkötő|bluetooth-adapter|SSD-ház|laptopállvány',
      5: 'hűtőpad|laptoptáska|képernyővédő üveg|fólia|kamera védő|ring light|gyűrűfény|tripod|tartókar|csuklótámasz|billentyűzetvédő',
      6: 'numerikus billentyűzet|trackpad|érintőpad|vonalkódolvasó|kártyaíró|DVD-író|külső meghajtó|UPS|szünetmentes táp|kábelrendező|tisztítókészlet',
      7: 'sűrített levegő|mikroszálas kendő|webkamera fedél|privacy szűrő|hangkártya|videókártya külső ház|KVM-switch|RJ45-átalakító|HDMI-elosztó|OTG-kábel|mágneses kábel'
    }
  },
  {
    id: 'kr3_alt_hangositas_eszkoz',
    group: 'altalanos',
    topicTag: 'Technika',
    prompt: 'Hang- vagy videótechnikai eszköz',
    hint: 'Pl. Hangszóró, mikrofon, projektor, erősítő',
    person: false,
    wikiHints: ['hangtechnika', 'videótechnika', 'audiovizuális eszköz', 'stúdiótechnika'],
    enWikiHints: ['audio equipment', 'video equipment', 'sound reinforcement'],
    tiers: {
      1: 'hangszóró|mikrofon|projektor|erősítő|televízió|hangfal|fejhallgató|kamera|vetítővászon|rádió|magnó',
      2: 'keverőpult|mélynyomó|soundbar|DVD-lejátszó|Blu-ray lejátszó|set-top box|webcam|videókamera|felvevő|diktafon|mp3-lejátszó',
      3: 'csíptetős mikrofon|stúdiómikrofon|dinamikus mikrofon|kondenzátormikrofon|mikrofonállvány|pop-szűrő|hangkártya|audiointerfész|ekvalizer|tuner|deck',
      4: 'lemezjátszó|CD-lejátszó|házimozi|mélysugárzó|magassugárzó|monitorhangfal|aktív hangfal|passzív hangfal|előerősítő|végerősítő|vezeték nélküli mikrofon',
      5: 'vevőegység|adóegység|in-ear monitor|fülmonitor|dalszövegsúgó|teleprompter|gimbal|stabilizátor|monitor|stúdiómonitor|videókeverő',
      6: 'jelátalakító|splitter|osztó|aktív DI-box|kompresszor|limiter|effektprocesszor|visszhangosító|reverb|hangerőszabályzó|crossfader',
      7: 'patchbay|multicore kábel|megafon|sziréna|kihangosító|konferenciarendszer|tolmácspult|hangrögzítő|field recorder|boom rúd|szélfogó'
    }
  },
  {
    id: 'kr3_alt_muveszeti_eszkoz',
    group: 'altalanos',
    topicTag: 'Hobbi',
    prompt: 'Festéshez, rajzoláshoz vagy kézműveskedéshez használt eszköz',
    hint: 'Pl. Ecset, vászon, agyag, fonal, gyöngy',
    person: false,
    wikiHints: ['képzőművészeti eszköz', 'festészet', 'rajzeszköz', 'kézműveskedés'],
    enWikiHints: ['art supply', 'painting tool', 'craft material'],
    tiers: {
      1: 'ecset|vászon|agyag|fonal|gyöngy|ceruza|olló|ragasztó|papír|festék|zsírkréta',
      2: 'színes ceruza|filctoll|vízfesték|tempera|akrilfesték|olajfesték|paletta|festőállvány|rajzlap|vázlatfüzet|radír',
      3: 'hegyező|tű|cérna|gyurma|sókgyurma|szalag|csipke|dekupázspapír|szalvéta|ragasztópisztoly|csillámpor',
      4: 'szén|rajzszén|pasztellkréta|olajpasztell|tus|mártogatós toll|kalligráfiatoll|szikepenge|vágóalátét|vonalzó|körző',
      5: 'spakli|festőkés|henger|szivacs|hígító|terpentin|lakk|alapozó|gesso|modellezőfa|mintázószerszám',
      6: 'gyertyaöntő forma|kanóc|szappanöntő alap|bőrdarab|bőrlyukasztó|filcanyag|dekorgumi|krepp-papír|origamipapír|rizspapír|transzferfólia',
      7: 'linó|linómetsző kés|fametsző véső|szitakeret|rézlemez|maratótű|korong|máz|égetőkemence|nemezelő tű|gyapjú'
    }
  },
  {
    id: 'kr3_alt_varras_kellek',
    group: 'altalanos',
    topicTag: 'Hobbi',
    prompt: 'Varráshoz vagy kézimunkához használt dolog',
    hint: 'Pl. Tű, cérna, gyűszű, gomb, cipzár',
    person: false,
    wikiHints: ['varrás', 'kézimunka', 'szabás-varrás', 'textilipar'],
    enWikiHints: ['sewing supply', 'needlework tool', 'haberdashery item'],
    tiers: {
      1: 'tű|cérna|gyűszű|gomb|cipzár|olló|varrógép|anyag|textil|mérőszalag|gombostű',
      2: 'biztosítótű|tűpárna|hímzőfonal|horgolótű|kötőtű|gombolyag|szalag|gumi|patent|csat|tépőzár',
      3: 'csipke|szabásminta|szabókréta|bontó|varratbontó|ferdepánt|bélésanyag|vetex|tömőanyag|vatelin|szegőszalag',
      4: 'orsó|alsó szál|felső szál|varrótalp|zipzártalp|gomblyukazó talp|tűbefűző|szabóolló|cikkcakk olló|cérnavágó|fércelőcérna',
      5: 'hímzőráma|hímzőkeret|kongré|kanava|gobelin|szemjelölő|sorjelölő|kötésmérő|horgolófonal|gyapjúfonal|pamutfonal',
      6: 'selyemfonal|fémszál|gyöngy|flitter|strasszkő|vasalható matrica|rátét|folt|kapocs|akasztó|bújtatógumi',
      7: 'madzag|zsinór|paszomány|bojt|rojt|sújtás|tűfűző|szabóbaba|próbababa|gőzölős vasaló|ujjvasaló'
    }
  },
  {
    id: 'kr3_alt_fotozas_eszkoz',
    group: 'altalanos',
    topicTag: 'Hobbi',
    prompt: 'Fényképezéshez vagy videózáshoz használt eszköz',
    hint: 'Pl. Állvány, vaku, memóriakártya, objektív',
    person: false,
    wikiHints: ['fényképészet', 'fotófelszerelés', 'videózás', 'objektív'],
    enWikiHints: ['photography equipment', 'camera gear', 'videography tool'],
    tiers: {
      1: 'állvány|vaku|memóriakártya|objektív|fényképezőgép|kamera|akkumulátor|töltő|fotóstáska|objektívsapka|nyakpánt',
      2: 'szűrő|UV-szűrő|napellenző|távkioldó|monitor|lámpa|derítőlap|háttér|fotóháttér|gimbal|mikrofon',
      3: 'monopod|tripod|mini állvány|gyorscseretalp|gömbfej|szelfibot|kártyaolvasó|tisztítókendő|pumpa|fújópumpa|lenspen',
      4: 'polárszűrő|ND-szűrő|makró objektív|teleobjektív|nagylátószögű objektív|zoom objektív|fix objektív|adaptergyűrű|közgyűrű|előtétlencse|vaku-diffúzor',
      5: 'softbox|reflektor|stúdióvaku|derítőernyő|vakukioldó|szinkronkábel|vakuállvány|háttértartó|zöld háttér|green screen|ring light',
      6: 'slider|kamera sín|dolly|steadicam|drón|akciókamera|vízálló tok|búvártok|portrémarkolat|elemmarkolat|külső monitor',
      7: 'fénymérő|színhőmérséklet-mérő|szürkekártya|kalibrátor|matte box|follow focus|ND-fólia|fóliatartó|gobo|sátrak|tárgyfotósátor'
    }
  },
  {
    id: 'kr3_alt_gyujtemeny_targy',
    group: 'altalanos',
    topicTag: 'Hobbi',
    prompt: 'Dolog, amit az emberek gyakran gyűjtenek',
    hint: 'Pl. Bélyeg, érme, hűtőmágnes, ásvány',
    person: false,
    wikiHints: ['gyűjtőszenvedély', 'numizmatika', 'filatélia', 'gyűjtemény'],
    enWikiHints: ['collectible item', 'hobby collection', 'memorabilia'],
    tiers: {
      1: 'bélyeg|érme|hűtőmágnes|ásvány|könyv|bakelitlemez|képeslap|kártya|figura|plüssállat|játékautó',
      2: 'bankjegy|kitüntetés|jelvény|bögre|pohár|bor|szobor|festmény|óra|ékszer|kagyló',
      3: 'csiga|fosszília|kő|levél|virág|autogram|plakát|mozijegy|koncertjegy|söröskupak|címke',
      4: 'szalvéta|gyufásdoboz|kulcstartó|matrica|képregény|akciófigura|babaház|porcelánbaba|teáskanna|gyűszű|gomb',
      5: 'csengő|tányér|kanalak|poháralátét|reklámtoll|öngyújtó|pipa|fényképezőgép|írógép|rádió|régi telefon',
      6: 'modellvasút|repülőmodell|hajómodell|katonafigura|társasjáték|videojáték|kazetta|CD|DVD|VHS|szuperhős kártya',
      7: 'ex libris|térkép|metszet|ikon|antikváriumi kötet|századelős képeslap|nyakkendő|kalap|legyező|zsebóra|emlékérem'
    }
  },
  {
    id: 'kr3_alt_szabadidos_hely',
    group: 'altalanos',
    topicTag: 'Szórakozás',
    prompt: 'Hely, ahová szabadidőnkben kikapcsolódni megyünk',
    hint: 'Pl. Mozi, színház, bowlingpálya, múzeum',
    person: false,
    wikiHints: ['szabadidő', 'kikapcsolódás', 'kulturális intézmény', 'szórakozóhely'],
    enWikiHints: ['leisure venue', 'entertainment place', 'recreation facility'],
    tiers: {
      1: 'mozi|színház|bowlingpálya|múzeum|park|strand|állatkert|vidámpark|étterem|kávézó|könyvtár',
      2: 'koncertterem|kiállítás|galéria|uszoda|gyógyfürdő|termálfürdő|szauna|edzőterem|játszótér|kocsma|bár',
      3: 'diszkó|klub|karaoke bár|kaszinó|játékterem|szabadulószoba|társasjáték kávézó|biliárdterem|dartsklub|korcsolyapálya|sípálya',
      4: 'kalandpark|bobpálya|gokartpálya|paintball pálya|lézerharc aréna|mászóterem|trambulinpark|aquapark|vadaspark|botanikus kert|arborétum',
      5: 'planetárium|csillagvizsgáló|tropicarium|óceanárium|szabadtéri néprajzi múzeum|skanzen|kilátó|tanösvény|kirándulóhely|kemping|táborhely',
      6: 'operaház|bábszínház|cirkusz|stadion|sportcsarnok|lovarda|golfpálya|teniszpálya|minigolf pálya|strandröplabda-pálya|horgásztó',
      7: 'képtár|romkert|művelődési ház|közösségi ház|szabadtéri színpad|kertmozi|autósmozi|teaház|borozó|sörfőzde|kézműves műhely'
    }
  },
  {
    id: 'kr3_alt_rendezveny_tipus',
    group: 'altalanos',
    topicTag: 'Szórakozás',
    prompt: 'Rendezvény- vagy összejöveteltípus',
    hint: 'Pl. Esküvő, konferencia, koncert, születésnap',
    person: false,
    wikiHints: ['rendezvény', 'ünnepség', 'kulturális esemény', 'találkozó'],
    enWikiHints: ['event type', 'gathering', 'ceremony'],
    tiers: {
      1: 'esküvő|konferencia|koncert|születésnap|fesztivál|buli|bál|kiállítás|ünnepség|vacsora|ebéd',
      2: 'házibuli|kerti parti|névnap|keresztelő|ballagás|évforduló|tábor|kirándulás|előadás|szeminárium|tréning',
      3: 'workshop|műhelymunka|fórum|szimpózium|kerekasztal-beszélgetés|könyvbemutató|sajtótájékoztató|megnyitó|záróünnepség|díjátadó|gála',
      4: 'szalagavató|osztálytalálkozó|családi nap|céges buli|csapatépítő|karácsonyi parti|szilveszteri buli|halloweeni buli|jelmezbál|farsang|majális',
      5: 'búcsú|szüret|disznóvágás|piknik|grillezés|borkóstoló|sörfesztivál|gasztrofesztivál|vásár|piac|kirakodóvásár',
      6: 'árverés|aukció|börze|expo|szakkiállítás|bemutató|divatbemutató|jótékonysági est|adományszerzés|tüntetés|felvonulás',
      7: 'emléknap|koszorúzás|avatás|alapkőletétel|főpróba|premierre|közönségtalálkozó|dedikálás|kerekasztal|kongresszus|konzultáció'
    }
  },
  {
    id: 'kr3_alt_ajandek_otlet',
    group: 'altalanos',
    topicTag: 'Mindennapok',
    prompt: 'Gyakori ajándéktárgy születésnapra vagy ünnepre',
    hint: 'Pl. Könyv, parfüm, bögre, ajándékutalvány',
    person: false,
    wikiHints: ['ajándék', 'ünnep', 'meglepetés', 'ajándékozás'],
    enWikiHints: ['gift idea', 'present', 'birthday gift'],
    tiers: {
      1: 'könyv|parfüm|bögre|ajándékutalvány|virág|csokoládé|bonbon|ékszer|óra|ruha|játék',
      2: 'gyertya|illatgyertya|fürdőbomba|kozmetikai csomag|krém|bor|pezsgő|pénztárca|táska|sál|sapka',
      3: 'kesztyű|zokni|pizsama|köntös|papucs|képkeret|fotóalbum|dísztárgy|kulcstartó|hűtőmágnes|toll',
      4: 'napló|határidőnapló|társasjáték|kirakó|LEGO|plüssállat|fejhallgató|hangszóró|powerbank|okosóra|kávéfőző',
      5: 'tea|kávé|fűszercsomag|méz|lekvár|termékválogatás|színházjegy|koncertjegy|mozijegy|wellness utalvány|élményajándék',
      6: 'főzőtanfolyam|borkóstoló|szabadulószoba utalvány|masszázs utalvány|szobanövény|bonsai|szobor|váza|pohárkészlet|evőeszközkészlet|kézkészlet',
      7: 'kézműves szappan|illóolaj|diffúzor|karikatúra|portré|gravírozott pohár|egyedi póló|kötény|szerszámkészlet|bicska|távcső'
    }
  },
  {
    id: 'kr3_alt_viragcsokor_elem',
    group: 'altalanos',
    topicTag: 'Természet',
    prompt: 'Vágott virág vagy csokor-összetevő',
    hint: 'Pl. Rózsa, tulipán, liliom, bazsarózsa',
    person: false,
    wikiHints: ['vágott virág', 'virágcsokor', 'virágkötészet', 'dísznövény'],
    enWikiHints: ['cut flower', 'floral arrangement', 'bouquet flower'],
    tiers: {
      1: 'rózsa|tulipán|liliom|bazsarózsa|szegfű|gerbera|krizantém|orchidea|napraforgó|margareta|nárcisz',
      2: 'írisz|jácint|gyöngyvirág|orgona|ibolya|százszorszép|dália|kardvirág|frézia|kála|hortenzia',
      3: 'levendula|pitypang|pipacs|búzavirág|kamilla|szarkaláb|bársonyvirág|őszirózsa|nefelejcs|borostyán|páfrány',
      4: 'eukaliptusz|rezgő|gipszofila|törökszegfű|boglárka|ranunculus|szellőrózsa|anemone|lisianthus|eustoma|alstroemeria',
      5: 'inkaliliom|strelicia|papagájvirág|protea|flamingóvirág|anthurium|amaryllis|csillagfürt|liliomfa|cseresznyevirág|aranyeső',
      6: 'barka|magyal|fagyöngy|tuja|fenyőág|bambusz|ruscus|aspidistra|monstera levél|pálmalevél|pampafű',
      7: 'mákfej|szalmaág|búzakalász|zab|árpa|köles|kék iringó|bókoló amaránt|celózia|kakastaréj|szegfűszeg'
    }
  },
  {
    id: 'kr3_alt_nappali_program',
    group: 'altalanos',
    topicTag: 'Mindennapok',
    prompt: 'Tevékenység, amit egy esős hétvégén otthon csinálhatsz',
    hint: 'Pl. Olvasás, sütés, társasozás, filmnézés',
    person: false,
    wikiHints: ['otthoni szabadidő', 'kikapcsolódás otthon', 'esős nap', 'hobbi'],
    enWikiHints: ['indoor activity', 'rainy day activity', 'at-home pastime'],
    tiers: {
      1: 'olvasás|sütés|társasozás|filmnézés|sorozatnézés|főzés|aludás|zenehallgatás|rajzolás|festés|takarítás',
      2: 'videojátékozás|kirakózás|kártyázás|telefonozás|internetezés|fényképválogatás|rendrakás|pihenés|jóga|edzés|meditáció',
      3: 'kötés|horgolás|varrás|hímzés|barkácsolás|kézműveskedés|gyurmázás|naplóírás|levélírás|nyelvtanulás|online tanfolyam',
      4: 'számítógépezés|podcast-hallgatás|hangoskönyv-hallgatás|keresztrejtvény|sudoku|bűvös kockázás|bábozás|bújócska|kincskeresés|tánc|karaoke',
      5: 'növényátültetés|locsolás|szekrényrendszerezés|ruhaátválogatás|könyvrendezés|receptgyűjtés|utazástervezés|költségvetés-készítés|bevásárlólista-írás|bútorárendezés|képkeretezés',
      6: 'kísérletezés|origami|bélyegrendezés|érmegyűjtés|makettezés|modellépítés|gitározás|zongorázás|éneklés|versírás|történetírás',
      7: 'arcmaszkozás|otthoni spa|körömfestés|frizurapróba|teázás|kávézás|forrócsoki-készítés|palacsintasütés|kenyérsütés|befőzés|limonádékészítés'
    }
  },
  {
    id: 'kr3_alt_reggeli_rutin',
    group: 'altalanos',
    topicTag: 'Mindennapok',
    prompt: 'Tevékenység, ami a reggeli készülődés része',
    hint: 'Pl. Fogmosás, kávéfőzés, öltözködés, zuhanyzás',
    person: false,
    wikiHints: ['reggeli rutin', 'mindennapi készülődés', 'higiénia', 'ébredés'],
    enWikiHints: ['morning routine', 'daily habit', 'getting ready'],
    tiers: {
      1: 'fogmosás|kávéfőzés|öltözködés|zuhanyzás|ébredés|reggelizés|mosakodás|fésülködés|sminkelés|borotválkozás|ágyazás',
      2: 'szellőztetés|ébresztő leállítása|nyújtózás|teafőzés|vízivás|vitaminbevétel|kézmosás|törölközés|dezodorálás|parfümfújás|hajmosás',
      3: 'hajszárítás|hajvasalás|hajgöndörítés|szájöblítés|arcápolás|arcmosás|arckrémezés|borotvahabozás|arcszeszezés|cipőfűzés|táskabepakolás',
      4: 'szemüvegfelvétel|kontaktlencse-behelyezés|óra felcsatolása|ékszerfelvétel|kulcsok keresése|telefon töltőről levétele|e-mail ellenőrzés|hírolvasás|időjárás-ellenőrzés|uzsonnakészítés|kutyasétáltatás',
      5: 'állatetetés|gyerekebresztés|növénylocsolás|reggeli torna|futás|meditáció|szemhéjfestés|szempillaspirálozás|rúzsozás|púderezés|szemöldökigazítás',
      6: 'fogselymezés|nyelvtisztítás|testápolózás|ajakbalzsamozás|hajformázás|zselézés|hajlakkozás|ingvasalás|nyakkendőkötés|övbecsatolás|kabátfelvétel',
      7: 'fűtés állítása|lámpaoltás|ablakbezárás|ajtózárás|tükörbe nézés|pénztárca elrakása|bérlet ellenőrzése|buszra szaladás|autómelegítés|jégkaparás|köszöntés'
    }
  },
  {
    id: 'kr3_alt_esti_rutin',
    group: 'altalanos',
    topicTag: 'Mindennapok',
    prompt: 'Tevékenység, amit lefekvés előtt szoktunk csinálni',
    hint: 'Pl. Olvasás, ébresztő beállítása, szellőztetés',
    person: false,
    wikiHints: ['esti rutin', 'lefekvés', 'alvás előtti tevékenység', 'pihenés'],
    enWikiHints: ['bedtime routine', 'evening habit', 'before sleep'],
    tiers: {
      1: 'olvasás|ébresztő beállítása|szellőztetés|fogmosás|zuhanyzás|fürdés|átöltözés|pizsama felvétele|villanyoltás|tévezés|telefonozás',
      2: 'vetkőzés|sminklemosás|arcmosás|arckrémezés|kézkrémezés|ajtózárás|ablakbecsukás|redőnylehúzás|függönybehúzás|kutyasétáltatás|vacsorázás',
      3: 'mosogatás|rendrakás|táskabepakolás|ruha kikészítése|töltőre dugás|fogselymezés|szájöblítés|fésülködés|hajkefélés|bőrápolás|testápolózás',
      4: 'szemkrémezés|ajakbalzsamozás|meditáció|nyújtás|relaxálás|zenehallgatás|podcast-hallgatás|naplóírás|tervezés|másnapi listaírás|teázás',
      5: 'gyógyszerbevétel|kontaktlencse-kivétel|szemüveg levétele|óra levétele|ékszer levétele|fűtés letekerése|fényerő csökkentése|olvasólámpa kapcsolása|jóéjt-puszi|ölelkezés|beszélgetés',
      6: 'meseolvasás|altatódal éneklése|gyerekek lefektetése|macska beengedése|lámpa ellenőrzése|tűzhely ellenőrzése|vízcsap ellenőrzése|számítógép kikapcsolása|Wi-Fi kikapcsolása|repülő mód|takarózás',
      7: 'párna felrázása|víz odakészítése|kettőig számolás|bárányok számolása|szemmaszk felvétele|füldugó behelyezése|illóolaj csepegtetése|légzőgyakorlat|imádkozás|hálanapló|nyugodt zene'
    }
  }
);
window.MEDDIG_CATEGORIES.push(
  {
    id: 'kr3_alt_allattartas_tevekenyseg',
    group: 'altalanos',
    topicTag: 'Otthon',
    prompt: 'Háziállat gondozásához kapcsolódó tevékenység',
    hint: 'Pl. Sétáltatás, etetés, fésülés, állatorvosi vizit',
    person: false,
    wikiHints: ['állattartás', 'háziállat gondozása', 'kutyatartás', 'állatorvos'],
    enWikiHints: ['pet care', 'animal husbandry', 'dog care'],
    tiers: {
      1: 'sétáltatás|etetés|fésülés|állatorvosi vizit|itatás|fürdetés|játék|simogatás|alomcsere|oltás|fregyasztás',
      2: 'körmözés|fogsikálás|fültisztítás|kullancs-eltávolítás|bolhairtás|féreghajtás|szőrvágás|kutyakozmetika|szájkosár felvétele|pórázra kötés|chipelés',
      3: 'ivartalanítás|tanítás|idomítás|jutalmazás|dicséret|kutyaiskola|szocializáció|vízcsere|akváriumtisztítás|ketrectisztítás|terrariumtisztítás',
      4: 'szárítás|törölközés|szőrtelenítés|fogkőleszedés|szemtisztítás|tappancsápolás|karomvágás|hasmenés kezelése|gyógyszerbeadás|diéta|súlymérés',
      5: 'nyakörv állítása|hám felvétele|ürülékfelszedés|fekhelymosás|tálmosás|játékfertőtlenítés|szobatisztaságra nevelés|futtatás|labdadobás|apportírozás|nyomkövetés',
      6: 'uszatás|kutyapanzió|állatszitterkedés|tenyésztés|fedeztetés|születés levezetése|elválasztás|újszülött-gondozás|vitaminpótlás|tápváltás|étkezésidőzítés',
      7: 'madárkalitka-takarítás|hüllőmelegítés|páratartalom-mérés|szűrőtisztítás|haletetés|növénymetszés akváriumban|csőr- és karomkoptatás|búvóhely készítése|állatútlevél|karantén|utaztatás'
    }
  },
  {
    id: 'kr3_alt_baba_kellek',
    group: 'altalanos',
    topicTag: 'Család',
    prompt: 'Kisbabához vagy csecsemőgondozáshoz szükséges tárgy',
    hint: 'Pl. Babakocsi, cumi, pelenka, kiságy',
    person: false,
    wikiHints: ['csecsemőgondozás', 'babafelszerelés', 'babakocsi', 'pelenka'],
    enWikiHints: ['baby gear', 'infant care item', 'nursery equipment'],
    tiers: {
      1: 'babakocsi|cumi|pelenka|kiságy|cumisüveg|előke|pelenkázó|babaőr|bébiőr|játszószőnyeg|plüssállat',
      2: 'babaruha|body|rugdalózó|hálózsák|babakád|hintaszék|etetőszék|autósülés|babahordozó|popsitörlő|popsikrém',
      3: 'pelenkatároló|mellszívó|szoptatós párna|babatakaró|pólya|kiságymobil|rágóka|csörgő|szilikon kanál|kiskanál|babatányér',
      4: 'szívószálas pohár|itatópohár|sterilizáló|cumisüveg-melegítő|babaolaj|babasampon|fürdetőkrém|törölköző|kapucnis törölköző|orrszívó|lázmérő',
      5: 'vízhőmérő|babamérleg|kislábos|körömvágó olló|baba hajkefe|fésű|pelenkázó alátét|pelenkázótáska|napellenző|szúnyogháló|esővédő',
      6: 'bundle|kenguru|hordozókendő|mei tai|komód|rácsvédő|ágynemű|lepedő|matrac|légzésfigyelő|éjszakai fény',
      7: 'párásító|fehérzaj-gép|hintőpor|vattakorong|bimbóvédő|melltartóbetét|tejgyűjtő zacskó|fagyasztóedény|pároló|turmixgép|járóka'
    }
  },
  {
    id: 'kr3_alt_gyerek_jatekszer',
    group: 'altalanos',
    topicTag: 'Család',
    prompt: 'Klasszikus gyerekjáték vagy udvari játékszer',
    hint: 'Pl. LEGO, plüssállat, labda, kirakó',
    person: false,
    wikiHints: ['játék', 'gyerekjáték', 'játszótér', 'társasjáték'],
    enWikiHints: ['classic toy', 'playground equipment', 'children game'],
    tiers: {
      1: 'LEGO|plüssállat|labda|kirakó|baba|kisautó|hinta|csúszda|homokozó|bicikli|roller',
      2: 'társasjáték|kártya|dominó|építőkocka|vonat|babaház|játékfegyver|ugrálókötél|hulahopp karika|jojó|búgócsiga',
      3: 'üveggolyó|matchbox|Barbie|akciófigura|dinófigura|játékállat|játékétkészlet|játékpénztárgép|szerszámosláda|gyurma|homokozóvödör',
      4: 'lapát|gereblye|homokozóforma|dömper|buborékfújó|vízipisztoly|sárkány|frizbi|tollaslabda|trambulin|mászóka',
      5: 'libikóka|forgóhinta|szánkó|görkorcsolya|gördeszka|futóbicikli|tricikli|lábbal hajtós kisautó|hintaló|ugrálólabda|báb',
      6: 'kesztyűbáb|ujjbáb|marionett|kaleidoszkóp|teleszkóp|mikroszkóp|bűvészszett|varródoboz|gyöngyfűző|origami|színező',
      7: 'pörgettyű|kockakirakó|memóriajáték|mikádó|marokkó|ugróiskola|kötélhúzó|diabolo|tamagotchi|Rubikkocka|bőrlabda'
    }
  },
  {
    id: 'kr3_alt_csaladi_rokonsag',
    group: 'altalanos',
    topicTag: 'Család',
    prompt: 'Rokoni vagy családi kapcsolat megnevezése',
    hint: 'Pl. Nagybácsi, unokatestvér, anyós, keresztapa',
    person: false,
    wikiHints: ['rokonság', 'családi kapcsolat', 'családfa', 'hozzátartozó'],
    enWikiHints: ['kinship term', 'family relationship', 'relative'],
    tiers: {
      1: 'anya|apa|testvér|nagymama|nagypapa|nagybácsi|nagynéni|unokatestvér|fiú|lány|férj',
      2: 'feleség|anyós|após|sógor|sógornő|meny|vő|unoka|dédnagymama|dédnagypapa|keresztapa',
      3: 'keresztanya|keresztgyerek|keresztfia|keresztlánya|mostohaanya|mostohaapa|mostohatestvér|mostohagyerek|féltestvér|ikertestvér|nővér',
      4: 'húg|báty|öccs|fiútestvér|lánytestvér|unokaöccs|unokahúg|nagyszülő|dédszülő|ükapa|ükanya',
      5: 'szülő|gyermek|házastárs|élettárs|jegyese|vőlegény|menyasszony|elvált házastárs|özvegy|előd|utód',
      6: 'ős|leszármazott|másodunokatestvér|harmadunokatestvér|nagybácsik|nagynénik|nász|násza|nászaszony|örökbefogadott gyermek|nevelőszülő',
      7: 'vérrokon|sógorság|oldalági rokon|egyenesági rokon|apósom|anyósom|dédunoka|ükunoka|keresztszülő|nevelőapa|nevelőanya'
    }
  },
  {
    id: 'kr3_alt_tarsadalmi_ertek',
    group: 'altalanos',
    topicTag: 'Mindennapok',
    prompt: 'Emberi érték, erény vagy pozitív alapelv',
    hint: 'Pl. Őszinteség, tisztelet, türelem, barátság',
    person: false,
    wikiHints: ['erény', 'erkölcsi érték', 'etika', 'emberi értékek'],
    enWikiHints: ['human value', 'virtue', 'moral principle'],
    tiers: {
      1: 'őszinteség|tisztelet|türelem|barátság|szeretet|bizalom|bátorság|igazságosság|kedvesség|hűség|segítőkészség',
      2: 'empátia|együttérzés|megbízhatóság|felelősség|szorgalom|kitartás|bölcsesség|alázat|szerénység|nagylelkűség|önzetlenség',
      3: 'hála|megbocsátás|elfogadás|tolerancia|szolidaritás|együttműködés|társadalmi felelősség|becsület|tisztesség|igazmondás|méltóság',
      4: 'szabadság|egyenlőség|béke|összetartás|közösségszellem|nyitottság|rugalmasság|kreativitás|életöröm|optimizmus|remény',
      5: 'önfegyelem|önuralom|mérsékletesség|mértékletesség|igényesség|pontosság|rendszeretet|takarékosság|előrelátás|óvatosság|megfontoltság',
      6: 'lovagiasság|udvariasság|figyelmesség|tapintat|diszkréció|objektivitás|pártatlanság|korrektség|sportszerűség|vendégszeretet|hazaszeretet',
      7: 'önfeláldozás|könyörület|irgalom|jámborság|hősiesség|elhivatottság|hivatástudat|önállóság|hitelesség|következetesség|méltányosság'
    }
  },
  {
    id: 'kr3_alt_kommunikacios_mod',
    group: 'altalanos',
    topicTag: 'Mindennapok',
    prompt: 'Kommunikációs forma vagy üzenettípus',
    hint: 'Pl. Telefonhívás, levél, e-mail, gesztus',
    person: false,
    wikiHints: ['kommunikáció', 'üzenetküldés', 'távközlés', 'testbeszéd'],
    enWikiHints: ['communication method', 'message type', 'nonverbal communication'],
    tiers: {
      1: 'telefonhívás|levél|e-mail|gesztus|SMS|chat|videóhívás|beszélgetés|üzenet|postai levél|hangüzenet',
      2: 'képeslap|távirat|fax|interjú|előadás|beszéd|vita|tárgyalás|konferenciahívás|webinárium|poszt',
      3: 'komment|megjegyzés|lájk|emoji|matrica|GIF|szelfi|fénykép|videóüzenet|memó|jegyzet',
      4: 'hírlevél|sajtóközlemény|közlemény|felhívás|meghívó|búcsúlevél|köszönőlevél|panaszlevél|ajánlólevél|motivációs levél|önéletrajz',
      5: 'testbeszéd|mimika|arckifejezés|szemkontaktus|kézfogás|ölelés|bólintás|vállrándítás|intés|taps|fütty',
      6: 'jelnyelv|Braille-írás|morzekód|szemafor|füstjel|tűzjel|kürtszó|harangszó|sziréna|rádióüzenet|távíró',
      7: 'palackposta|postagalamb|futárposta|kódolt üzenet|rejtjeles levél|kiáltvány|röplap|plakát|graffiti|szlogen|jelszó'
    }
  },
  {
    id: 'kr3_alt_beszed_mufaj',
    group: 'altalanos',
    topicTag: 'Nyelv',
    prompt: 'Írásbeli vagy szóbeli szövegtípus',
    hint: 'Pl. Interjú, meghívó, recept, napló',
    person: false,
    wikiHints: ['szövegtípus', 'műfaj', 'írásmű', 'publicisztika'],
    enWikiHints: ['text type', 'literary genre', 'written form'],
    tiers: {
      1: 'interjú|meghívó|recept|napló|levél|regény|vers|mese|cikk|riport|esszé',
      2: 'novella|dráma|vígjáték|tragédia|életrajz|önéletrajz|hír|jegyzet|kritika|vélemény|szótár',
      3: 'lexikon|enciklopédia|tankönyv|tanulmány|szakdolgozat|diplomamunka|disszertáció|előadás|referátum|beszámoló|jelentés',
      4: 'jegyzőkönyv|határozat|törvény|rendelet|szerződés|nyilatkozat|kérvény|panasz|pályázat|ajánlólevél|motivációs levél',
      5: 'prédikáció|szónoklat|köszöntő|pohárköszöntő|búcsúbeszéd|avatóbeszéd|nyitóbeszéd|gyászbeszéd|feljegyzés|útinapló|használati utasítás',
      6: 'tájékoztató|szórólap|prospektus|katalógus|étlap|itallap|programfüzet|színlap|ajánló|fülszöveg|előszó',
      7: 'utószó|kivonat|összefoglaló|szinopszis|absztrakt|pamflet|gúnyirat|értekezés|szatíra|ballada|eposz'
    }
  },
  {
    id: 'kr3_alt_dokumentum_tipus',
    group: 'altalanos',
    topicTag: 'Iroda',
    prompt: 'Mindennapi nyomtatvány vagy hivatalos irat',
    hint: 'Pl. Szerződés, számla, bizonyítvány, recept',
    person: false,
    wikiHints: ['okirat', 'hivatalos irat', 'személyi okmány', 'nyomtatvány'],
    enWikiHints: ['official document', 'legal form', 'identification paper'],
    tiers: {
      1: 'szerződés|számla|bizonyítvány|recept|útlevél|személyi igazolvány|jogosítvány|lakcímkártya|TAJ-kártya|adókártya|diákigazolvány',
      2: 'nyugta|blokk|garancialevél|meghatalmazás|önéletrajz|igazolás|oklevél|diploma|anykönyvi kivonat|születési anyakönyvi kivonat|házassági anyakönyvi kivonat',
      3: 'halotti anyakönyvi kivonat|erkölcsi bizonyítvány|tulajdoni lap|forgalmi engedély|törzskönyv|műszaki vizsga|zöldkártya|beszállókártya|jegy|bérlet|utalvány',
      4: 'csekk|bankkivonat|átutalási megbízás|adóbevallás|bérpapír|munkaszerződés|bérleti szerződés|adásvételi szerződés|végrendelet|ajándékozási szerződés|zálogjegy',
      5: 'jegyzőkönyv|bírósági ítélet|idézés|felszólítás|fizetési meghagyás|kötvény|biztosítási kötvény|kárbejelentő|baleseti bejelentő|beutaló|zárójelentés',
      6: 'lelet|táppénzes papír|oltási kiskönyv|állatútlevél|szabadalom|védjegy|engedély|építési engedély|használatbavételi engedély|nyilatkozat|tanúsítvány',
      7: 'apostille|közjegyzői okirat|cégkivonat|aláírási címpéldány|működési engedély|tűzvédelmi szabályzat|munkaköri leírás|teljesítésigazolás|megrendelőlap|fuvarlevél|vámnyilatkozat'
    }
  },
  {
    id: 'kr3_alt_penzugyi_tevekenyseg',
    group: 'altalanos',
    topicTag: 'Pénzügy',
    prompt: 'Banki vagy pénzügyi művelet a mindennapokban',
    hint: 'Pl. Utalás, megtakarítás, hitelfelvétel, biztosítás',
    person: false,
    wikiHints: ['banki művelet', 'pénzügy', 'befektetés', 'hitel'],
    enWikiHints: ['banking transaction', 'personal finance', 'financial activity'],
    tiers: {
      1: 'utalás|megtakarítás|hitelfelvétel|biztosítás|befizetés|kifizetés|készpénzfelvétel|kártyás fizetés|pénzváltás|számlanyitás|törlesztés',
      2: 'befektetés|lekötés|betét|kölcsön|lízing|részletfizetés|csoportos beszedés|állandó átutalás|egyenleglekérdezés|számlazárás|kamatfizetés',
      3: 'kártyaletiltás|PIN-kód csere|limitállítás|netbank belépés|mobilfizetés|érintéses fizetés|QR-kódos fizetés|adófizetés|adóbevallás|visszaigénylés|osztalékfizetés',
      4: 'részvényvásárlás|kötvényvásárlás|alapkezelés|állampapír-vásárlás|nyugdíj-előtakarékosság|lakás-előtakarékosság|devizaváltás|valutaváltás|pénzfelvétel ATM-ből|csekkbefizetés|váltó',
      5: 'hitelkártya-törlesztés|folyószámlahitel|jelzáloghitel|személyi kölcsön|diákhitel|autóhitel|előtörlesztés|végtörlesztés|átütemezés|kiváltás|hitelfelülvizsgálat',
      6: 'fedezetbevonás|kezességvállalás|értékbecslés|kockázatelemzés|portfóliókezelés|rebalance|kárbejelentés|kárrendezés|díjfizetés|visszavásárlás|felszámolás',
      7: 'inkasszó|végrehajtás|faktorálás|lízingszerződés|árfolyamrögzítés|határidős ügylet|opció|árverés|vámfizetés|osztalékelőleg|konszolidáció'
    }
  },
  {
    id: 'kr3_alt_konyvtari_reszleg',
    group: 'altalanos',
    topicTag: 'Kultúra',
    prompt: 'Könyvtári vagy könyvesbolti műfaj, részleg',
    hint: 'Pl. Krimi, életrajz, útikönyv, sci-fi',
    person: false,
    wikiHints: ['irodalmi műfaj', 'könyvesbolt', 'könyvtár', 'szépirodalom'],
    enWikiHints: ['book genre', 'library section', 'literary category'],
    tiers: {
      1: 'krimi|életrajz|útikönyv|sci-fi|fantasy|romantikus|horror|szépirodalom|gyerekkönyv|szakácskönyv|történelem',
      2: 'ifjúsági irodalom|mese|képregény|vers|líra|dráma|thriller|kalandregény|dokumentumregény|pszichológia|önfejlesztés',
      3: 'filozófia|vallás|ezotéria|művészet|építészet|zene|színház|film|fotó|sport|egészség',
      4: 'orvostudomány|biológia|fizika|kémia|matematika|informatika|gazdaság|jog|politika|szociológia|pedagógia',
      5: 'nyelvkönyv|szótár|lexikon|enciklopédia|atlasz|térkép|magazin|folyóirat|napilap|hangoskönyv|e-könyv',
      6: 'kertészet|barkácsolás|kézimunka|hobbi|háziállat|gasztronómia|borászat|utazás|etnográfia|néprajz|régészet',
      7: 'családregény|társadalmi regény|történelmi regény|lélektani regény|detektívregény|kémregény|western|szatíra|humor|esszé|memoár'
    }
  },
  {
    id: 'kr3_alt_szemelyes_tulajdonsag_kulso',
    group: 'altalanos',
    topicTag: 'Mindennapok',
    prompt: 'Külső megjelenéssel kapcsolatos jellemző',
    hint: 'Pl. Göndör, szemüveges, szeplős, szakállas',
    person: false,
    wikiHints: ['külső megjelenés', 'testalkat', 'hajszín', 'arcvonás'],
    enWikiHints: ['physical appearance', 'physical trait', 'body feature'],
    tiers: {
      1: 'göndör|szemüveges|szeplős|szakállas|magas|alacsony|szőke|barna|fekete|vörös|kopasz',
      2: 'sovány|kövér|izmos|karcsú|atletikus|bajuszos|hosszú hajú|rövid hajú|ősz|hullámos|egyenes hajú',
      3: 'kékszemű|zöldszemű|barnaszemű|sápadt|barna bőrű|kreol|tetovált|piercinges|mosolygós|ráncos|fiatalos',
      4: 'telt|molett|zömök|nyúlánk|vékony|széles vállú|gödröcskés|pír|heges|anyajegyes|fogszabályzós',
      5: 'borostás|csupasz|pajeszos|copfos|kontyos|frufru|raszta|férfias|nőies|elegáns|sportos',
      6: 'ápolt|rendezett|széles homlokú|hegyes orrú|pisze|szögletes állú|telt ajkú|sűrű szemöldökű|hosszú lábú|görnyedt|egyenes tartású',
      7: 'vékony csontozatú|erős testalkatú|markáns vonású|babaképű|karakteres|dús hajú|ritkás hajú|kócos|fésült|sminkelt|natúr'
    }
  },
  {
    id: 'kr3_alt_edzes_kellek',
    group: 'altalanos',
    topicTag: 'Sport',
    prompt: 'Otthoni vagy edzőtermi edzőeszköz',
    hint: 'Pl. Jóga szőnyeg, kézisúlyzó, ugrálókötél, gumiszalag',
    person: false,
    wikiHints: ['fitneszeszköz', 'edzőterem', 'otthoni edzés', 'súlyzó'],
    enWikiHints: ['fitness equipment', 'gym gear', 'workout tool'],
    tiers: {
      1: 'jóga szőnyeg|kézisúlyzó|ugrálókötél|gumiszalag|súlyzó|rúd|pad|futópad|szobakerékpár|elliptikus tréner|evezőgép',
      2: 'kettlebell|medicinlabda|gimnasztikai labda|fitball|TRX|húzódzkodó rúd|fekvőtámasz keret|hasizomkerék|SMR henger|step pad|bokszkesztyű',
      3: 'boxzsák|súlytárcsa|egykezes súlyzó|kétkezes rúd|francia rúd|guggolóállvány|fekvenyomó pad|csigás gép|lábtológép|combtárogató|hátlehúzó',
      4: 'mellgép|evezőpad|bicepszpad|hyperhajlító|hordó|kézerősítő|csuklósúly|boka súly|súlymellény|ellenállás szalag|miniband',
      5: 'egyensúlypárna|bosu labda|jóga tégla|jóga heveder|pilates gyűrű|masszázsgolyó|hűsítő törölköző|edzőkesztyű|súlyemelő öv|csuklópánt|térdvédő',
      6: 'magnélia|magnéziumkréta|kötél|battle rope|szán|sledge|plyometrikus doboz|koordinációs létra|bója|stopperóra|pulzusmérő',
      7: 'taposógép|lépcsőzőgép|airbike|assault bike|smith gép|kábeles keret|gyűrű|paralette|nyújtópad|denevérpad|vibrációs tréner'
    }
  },
  {
    id: 'kr3_alt_sport_ruhacipo_resz',
    group: 'altalanos',
    topicTag: 'Sport',
    prompt: 'Sportcipő vagy sportöltözet része, jellemzője',
    hint: 'Pl. Fűző, talpbetét, cipzár, kapucni',
    person: false,
    wikiHints: ['sportcipő', 'sportruházat', 'cipőrész', 'öltözék'],
    enWikiHints: ['athletic shoe part', 'sportswear feature', 'shoe component'],
    tiers: {
      1: 'fűző|talpbetét|cipzár|kapucni|talp|nyelv|sarok|orr|bélés|zseb|ujj',
      2: 'gallér|mandzsetta|passzé|gumírozás|húzózsinór|tépőzár|fűzőlyuk|sarokkéreg|légpárna|szellőzőháló|fényvisszaverő csík',
      3: 'logó|márkajelzés|varrás|szegés|öv|derékpánt|patent|gomb|kapocs|szár|felsőrész',
      4: 'középtalp|külső talp|bordázat|stoplis|stopli|csavar|karbonlemez|gélpárna|habszivacs|memóriahab|vízálló membrán',
      5: 'lélegző anyag|gyorsan száradó anyag|kompressziós szövet|elasztikus betét|ragasztott varrás|hőszigetelés|szélálló réteg|bélésanyag|hálós bélés|szivacsozás|párnázás',
      6: 'orrborítás|sarokstabilizátor|húzófül|bokavédő|szárvédő|sípcsontvédő zseb|hüvelykujj-bújtató|szellőzőnyílás|hónaljbetét|hátzseb|kulcszseb',
      7: 'fűzőtartó|záróstop|vízelvezető csatorna|csúszásgátló|tapadókorong|fényvisszaverő szál|UV-védelem|antibakteriális réteg|izzadságelvezető|lapos varrás|raglan ujj'
    }
  },
  {
    id: 'kr3_alt_utazas_szolgaltatas',
    group: 'altalanos',
    topicTag: 'Utazás',
    prompt: 'Utazásszervezéssel kapcsolatos fogalom vagy szolgáltatás',
    hint: 'Pl. Beszállókártya, biztosítás, transzfer, poggyász',
    person: false,
    wikiHints: ['utazás', 'turizmus', 'légi közlekedés', 'szállásfoglalás'],
    enWikiHints: ['travel service', 'tourism term', 'flight travel'],
    tiers: {
      1: 'beszállókártya|biztosítás|transzfer|poggyász|foglalás|repülőjegy|szállás|vízum|útlevél|check-in|check-out',
      2: 'útiterv|idegenvezető|bőrönd|kézipoggyász|feladott poggyász|autóbérlés|utasbiztosítás|all inclusive|félpanzió|reggeli|turizmus',
      3: 'csomagfeladás|biztonsági ellenőrzés|vám|útlevél-ellenőrzés|beszállókapu|váróterem|lounge|átszállás|késés|törlés|járatmódosítás',
      4: 'elsőbbségi beszállás|ülésfoglalás|túlsúlydíj|elveszett poggyász|szobaszerviz|recepció|kijelentkezés|bejelentkezés|idegenforgalmi adó|kaució|előleg',
      5: 'fakultatív program|városnézés|csoportos út|egyéni út|last minute|early bird|fapados járat|charter járat|menetrend|gyorsjárat|shuttle busz',
      6: 'concierge|hordár|széf|minibár|wellness|gyógyfürdő|síbérlet|múzeumbérlet|városkártya|többnapos jegy|retúrjegy',
      7: 'egyirányú jegy|nyitott jegy|törzsutas program|mérföldgyűjtés|felminősítés|upgrade|túlfoglalás|overbooking|no-show|visszatérítés|lemondási feltétel'
    }
  },
  {
    id: 'kr3_alt_sator_kellek',
    group: 'altalanos',
    topicTag: 'Utazás',
    prompt: 'Kempingezéshez, sátorozáshoz vagy piknikhez használt tárgy',
    hint: 'Pl. Hálózsák, polifoam, hűtőtáska, zseblámpa',
    person: false,
    wikiHints: ['kempingezés', 'sátorozás', 'piknik', 'túrafelszerelés'],
    enWikiHints: ['camping gear', 'picnic item', 'outdoor equipment'],
    tiers: {
      1: 'hálózsák|polifoam|hűtőtáska|zseblámpa|sátor|pokróc|piknikkosár|kulacs|termosz|szúnyogriasztó|fejlámpa',
      2: 'kempingágy|kempingasztal|kemping szék|összecsukható szék|gázfőző|bogrács|tábortűz|gyufa|öngyújtó|bicska|multiszerszám',
      3: 'cövek|sátorvas|kalapács|kötél|függőágy|szélfogó|napernyő|esőponyva|alátét|felfújható matrac|pumpa',
      4: 'kullancsriasztó|naptej|elsősegélycsomag|edénykészlet|tányér|pohár|evőeszköz|konzervnyitó|sörnyitó|szemeteszsák|papírtörlő',
      5: 'nedves törlőkendő|kézfertőtlenítő|szappan|törölköző|fürdőruha|papucs|esőkabát|gumicsizma|powerbank|napelemes töltő|iránytű',
      6: 'térkép|síp|távcső|fűrész|kisbalta|gyújtós|szén|grillrács|hűtőakku|víztartály|vizeskanna',
      7: 'víztisztító tabletta|szűrő|tűzszerszám|szikravető|ponyva|tarp|karabiner|gyorsheveder|szigetelőlap|kempingzuhany|összecsukható vödör'
    }
  },
  {
    id: 'kr3_alt_idojaras_felho_tipus',
    group: 'altalanos',
    topicTag: 'Természet',
    prompt: 'Csapadék-, felhő- vagy égi jelenség',
    hint: 'Pl. Jégeső, szivárvány, köd, zivatar, dér',
    person: false,
    wikiHints: ['időjárási jelenség', 'csapadék', 'felhő', 'meteorológia'],
    enWikiHints: ['weather phenomenon', 'precipitation type', 'cloud type'],
    tiers: {
      1: 'jégeső|szivárvány|köd|zivatar|dér|eső|hó|vihar|villám|dörgés|szél',
      2: 'zápor|szitálás|ónos eső|havazás|hófúvás|harmat|zúzmara|pára|felhő|szélvihar|tornádó',
      3: 'hurrikán|tájfun|ciklon|anticiklon|forgószél|hózápor|hódara|ónos szitálás|fagy|fagyzug|hőhullám',
      4: 'szárazság|aszály|bárányfelhő|gomolyfelhő|rétegfelhő|pehelyfelhő|viharfelhő|szupercella|tölcsérfelhő|vízoszlop|porvihar',
      5: 'homokvihar|sarki fény|aurora borealis|haló|délibáb|alkonyat|hajnalpír|napfogyatkozás|holdfogyatkozás|hullócsillag|meteorzápor',
      6: 'cirusz|cumulus|stratus|nimbusz|cumulonimbus|altocumulus|altostratus|cirrocumulus|cirrostratus|nimbostratus|lenticularis',
      7: 'mammatus|noctilucent felhő|gyöngyházfelhő|szent Elmo tüze|gömbvillám|lecsapó villám|glória|brocken-kísértet|naposzlop|száraz zivatar|jégvirág'
    }
  },
  {
    id: 'kr3_alt_tel_kellek',
    group: 'altalanos',
    topicTag: 'Időjárás',
    prompt: 'Téli időben használt dolog vagy felszerelés',
    hint: 'Pl. Hólapát, jégkaparó, szánkó, só',
    person: false,
    wikiHints: ['tél', 'téli felszerelés', 'hóeltakarítás', 'téli sport'],
    enWikiHints: ['winter gear', 'snow removal tool', 'cold weather item'],
    tiers: {
      1: 'hólapát|jégkaparó|szánkó|só|sapka|sál|kesztyű|télikabát|csizma|síléc|korcsolya',
      2: 'téli gumi|hólánc|hóseprű|fagyálló|jégoldó|hóember|hógolyó|termosz|forró tea|forralt bor|fűtés',
      3: 'radiátor|kályha|kandalló|tűzifa|brikett|takaro|pléd|flanel ágynemű|meleg vizes palack|kézmelegítő|lábmelegítő',
      4: 'hótakaró|síbakancs|sífelszerelés|síbot|sísisak|síszemüveg|snowboard|sínadrág|sídzseki|alátétöltözet|thermo zokni',
      5: 'fülvédő|símaszk|csősál|bőrkesztyű|bélelt kesztyű|egyujjas kesztyű|gyapjú pulóver|kardigán|szövetkabát|pufidzseki|hótaposó',
      6: 'csúszásgátló|macska|hómacska|hótalp|hómaró|sószóró|útszóró só|homok|kőpor|ablakmosó folyadék|fagyálló zár',
      7: 'fűtőventilátor|olajradiátor|elektromos takaró|huzatfogó|ablakszigetelés|nyílászáró szalag|tűzhelyrács|szikrafogó|hamulapát|piszkavas|jégcsákány'
    }
  },
  {
    id: 'kr3_alt_nyar_kellek',
    group: 'altalanos',
    topicTag: 'Időjárás',
    prompt: 'Kánikulában vagy nyáron használt dolog',
    hint: 'Pl. Ventilátor, naptej, légkondi, jégkocka',
    person: false,
    wikiHints: ['nyár', 'kánikula', 'strandfelszerelés', 'hőség'],
    enWikiHints: ['summer item', 'heat wave essential', 'beach gear'],
    tiers: {
      1: 'ventilátor|naptej|légkondi|jégkocka|napszemüveg|napernyő|fürdőruha|papucs|kalap|törölköző|víz',
      2: 'fagylalt|jégkrém|limonádé|szúnyogriasztó|gumimatrac|strandlabda|strandszék|szalmakalap|baseball sapka|rövidnadrág|póló',
      3: 'szandál|flip-flop|strandtáska|strandtörölköző|napozókrém|napozás utáni krém|ajakbalzsam|termosz|kulacs|hűtőtáska|jégakku',
      4: 'felfújható medence|kerti zuhany|locsoló|párakapu|légkondicionáló|mobil klíma|toronyventilátor|állványos ventilátor|kézi ventilátor|legyező|vizes ruha',
      5: 'redőny|reluxa|sötétítő függöny|árnyékoló|napvitorla|pergola|szúnyogháló|rovarirtó|citromfüves gyertya|grillező|kerti bútor',
      6: 'búvárszemüveg|légzőcső|uszonypár|mentőmellény|karúszó|úszógumi|szemüvegtok|vízálló tok|frissítő spray|termálvíz spray|aloe vera',
      7: 'elektrolit por|izotóniás ital|jeges kávé|jeges tea|jégkása|dinnye|cseresznye|szilva|barack|légkeverő|hővédő fólia'
    }
  },
  {
    id: 'kr3_alt_lakas_hiba',
    group: 'altalanos',
    topicTag: 'Otthon',
    prompt: 'Gyakori háztartási probléma vagy meghibásodás',
    hint: 'Pl. Csőtörés, áramszünet, dugulás, penész',
    person: false,
    wikiHints: ['háztartási hiba', 'lakáskarbatartás', 'meghibásodás', 'beázás'],
    enWikiHints: ['household problem', 'home maintenance issue', 'appliance fault'],
    tiers: {
      1: 'csőtörés|áramszünet|dugulás|penész|beázás|zárlat|csöpögő csap|törött ablak|beragadt zár|kiégett izzó|fűtéshiba',
      2: 'szivárgás|gázszivárgás|vízkő|rozsda|nyikorgó ajtó|repedés|vakolathullás|málló festék|rossz konnektor|törött kilincs|elromlott mosógép',
      3: 'elromlott hűtő|elromlott sütő|elromlott tévé|rossz internet|nincs melegvíz|nincs fűtés|hideg radiátor|levegős radiátor|túlfolyó WC|folyó tartály|rossz redőny',
      4: 'elszakadt gurtni|szúnyogháló szakadás|felpúposodott parketta|elmozdult csempe|kiesett fuga|leázott plafon|salétrom|dohosság|rossz szag|csótány|hangya',
      5: 'moly|egér|patkány|ágyi poloska|darazsak|huzat|rossz szigetelés|párásodás|ablakpárásodás|túlfeszültség|levert biztosíték',
      6: 'eltörött cső|szétfagyott cső|eldugult eresz|elromlott kaputelefon|beragadt lift|törött üveg|lyukas tető|beázó tető|megsüllyedt padló|repedt fal|penészes fuga',
      7: 'elöregedett tömítés|szoros ajtó|vetemedett ablak|karcos felület|kopott lakkozás|szivárgó szifon|visszaáramlás|zaj|áthallás|szellőzési gond|kéménydugulás'
    }
  },
  {
    id: 'kr3_alt_terem_kellek',
    group: 'altalanos',
    topicTag: 'Otthon',
    prompt: 'Függöny, szőnyeg vagy lakástextil típus',
    hint: 'Pl. Sötétítő, ágytakaró, díszpárna, terítő',
    person: false,
    wikiHints: ['lakástextil', 'függöny', 'szőnyeg', 'ágynemű'],
    enWikiHints: ['home textile', 'curtain type', 'rug type'],
    tiers: {
      1: 'sötétítő|ágytakaró|díszpárna|terítő|függöny|szőnyeg|pléd|takaró|ágynemű|lepedő|törölköző',
      2: 'fényáteresztő függöny|sötétítő függöny|blackout függöny|vitrázs|roló|reluxa|szalagfüggöny|lábtörlő|fürdőszobaszőnyeg|konyharuha|szalvéta',
      3: 'futó|asztali futó|alátét|tányéralátét|székpárna|ülőpárna|kanapéhuzat|fotelhuzat|párnahuzat|paplanhuzat|gumis lepedő',
      4: 'matracvédő|párna|paplan|kispárna|nagy párna|plüss takaró|gyapjú takaró|polár takaró|kötött pléd|falvédő|gobelin',
      5: 'rongyszőnyeg|gyapjúszőnyeg|perzsaszőnyeg|bolyhos szőnyeg|shaggy szőnyeg|kerek szőnyeg|futószőnyeg|juta szőnyeg|bambusz szőnyeg|kültéri szőnyeg|babaszőnyeg',
      6: 'selyemfüggöny|csipkefüggöny|lenfüggöny|bársonyfüggöny|szaténfüggöny|pliszé függöny|római roló|lapfüggöny|panelefüggöny|zuhanyfüggöny|szúnyogháló',
      7: 'damaszt terítő|viasszosvászon|hímzett terítő|csipketerítő|gobelin terítő|tépőzáras párna|hengerpárna|szoptatós párna|díszszőnyeg|kárpit|textiltapéta'
    }
  }
);
