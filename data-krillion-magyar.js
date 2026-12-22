(function (root) {
  root.MEDDIG_CATEGORIES = root.MEDDIG_CATEGORIES || [];
  root.MEDDIG_CATEGORIES.push(
    {
      id: 'kr_hu_vasutallomas',
      group: 'magyarorszag',
      topicTag: 'hu_railway_station',
      prompt: 'Magyar vasútállomás vagy főpályaudvar',
      hint: 'Pl. Keleti pályaudvar, Szeged, Győr vagy vidéki vasútállomás',
      person: false,
      wikiHints: ['vasutallomas', 'palyaudvar', 'mav', 'vasut', 'magyarorszag'],
      enWikiHints: [],
      tiers: {
        1: 'Keleti pályaudvar|Nyugati pályaudvar|Déli pályaudvar|Kelenföld|Győr|Debrecen|Szeged|Pécs|Miskolc-Tiszai',
        2: 'Székesfehérvár|Nyíregyháza|Kecskemét|Szolnok|Szombathely|Sopron|Veszprém|Zalaegerszeg|Kaposvár|Békéscsaba',
        3: 'Tatabánya|Esztergom|Cegléd|Vác|Gödöllő|Siófok|Keszthely|Balatonfüred|Nagykanizsa|Szekszárd|Eger|Salgótarján',
        4: 'Baja|Kalocsa|Makó|Orosháza|Hódmezővásárhely|Gyula|Hajdúszoboszló|Kiskunfélegyháza|Kiskunhalas|Jászberény|Hatvan|Füzesabony',
        5: 'Dunaújváros|Komárom|Mosonmagyaróvár|Pápa|Ajka|Tapolca|Paks|Mohács|Dombóvár|Celldömölk|Körmend|Sárvár|Záhony|Mátészalka',
        6: 'Csorna|Kapuvár|Hegyeshalom|Balatonszentgyörgy|Fonyód|Balatonboglár|Balatonlelle|Zamárdi|Balatonalmádi|Tiszafüred|Karcag|Mezőtúr|Szarvas|Kazincbarcika|Szerencs',
        7: 'Rákosrendező|Zugló|Kőbánya-Kispest|Pestszentlőrinc|Ferihegy|Vecsés|Monor|Pilis|Albertirsa|Újszász|Abony|Törökszentmiklós|Püspökladány|Berettyóújfalu|Kisvárda|Tokaj|Sátoraljaújhely|Ózd|Balassagyarmat|Aszód|Veresegyház|Dorog|Oroszlány|Bicske|Érd alsó|Martonvásár|Gárdony|Sárbogárd|Bátaszék|Bonyhád|Szigetvár|Barcs|Nagyatád|Lenti|Zalaszentiván|Zirc|Várpalota'
      },
      aliases: {
        'keleti': 'Keleti pályaudvar',
        'nyugati': 'Nyugati pályaudvar',
        'deli': 'Déli pályaudvar',
        'kelenfoldi palyaudvar': 'Kelenföld',
        'tiszai palyaudvar': 'Miskolc-Tiszai',
        'koki': 'Kőbánya-Kispest'
      }
    },
    {
      id: 'kr_hu_sportklub',
      group: 'magyarorszag',
      topicTag: 'hu_sports_club',
      prompt: 'Magyar sportklub vagy egyesület',
      hint: 'Pl. Ferencváros, Győri Audi ETO, Veszprém HC vagy regionális sportegyesület',
      person: false,
      wikiHints: ['sportklub', 'sportegyesulet', 'bajnoksag', 'csapat', 'magyarorszag'],
      enWikiHints: [],
      tiers: {
        1: 'Ferencvárosi TC|Újpest FC|Budapest Honvéd|MTK Budapest|Debreceni VSC|Győri Audi ETO KC|Veszprém HC|OTP Bank-Pick Szeged|Videoton',
        2: 'Vasas SC|Puskás Akadémia|Diósgyőri VTK|Paksi FC|Kisvárda Master Good|Zalaegerszegi TE|Nyíregyháza Spartacus|Győri ETO FC|Kecskeméti TE|Fehérvár AV19',
        3: 'BVSC-Zugló|Kaposvári Rákóczi|Haladás|Békéscsaba 1912 Előre|Pécsi MFC|Szeged-Csanád Grosics Akadémia|Budapest Wolves|Falco KC Szombathely|Alba Fehérvár|Atomerőmű SE',
        4: 'Szolnoki Olajbányász|Körmend KC|Debreceni EAC|MKB-MVM Veszprém|OSC Újbuda|Szolnoki Dózsa|Egri VK|FTC-Telekom Waterpolo|Tatabányai KC|Balatonfüredi KSE',
        5: 'Budakalász KC|Csurgói KK|Dunaújvárosi Kohász|Váci NKSE|Mosonmagyaróvári KC|Budaörs Handball|Siófok KC|Alba Fehérvár KC|Debreceni VSC Kézilabda|Békéscsabai Előre NKSE|Diósgyőri Kézilabda|Kaposvári RC|Kazincbarcikai RC|Pénzügyőr SE',
        6: 'Ceglédi KKSE|Gyöngyösi KK|Komlói Bányász|Mezőkövesd Zsóry FC|Soroksár SC|Budafoki MTE|Ajka FC|Tiszakécske LC|Kazincbarcika SC|Csákvár FC|Gyirmót FC|Szentlőrinc SE|Békéscsabai Röplabda SE|Dunaújvárosi Acélbikák|Újpesti TE Jégkorong',
        7: 'DVTK Jegesmedvék|MAC HKB Újbuda|Debreceni Egyetem Jégkorong|Békéscsaba Lions|Győr Sharks|Fehérvár Enthroners|Szentendrei Kinizsi|Dunakeszi VSE|Érdi VSE|Veszprém Futsal|Berettyóújfalu Futsal|Haladás VSE Futsal|MAFC|BEAC|Közgáz SC|Testnevelési Egyetem SE|Óbudai Egyetem SC|Kaposvári Vízilabda|Pécsi Vízilabda|Szegedi VE|Miskolci VLC|UVSE|III. Kerületi TVE|Budaörsi SC|Tatabányai SC|Soproni KC|Oroszlányi SE|Zalaegerszegi KK|NKA Universitas Pécs|Sopron Basket|Atomerőmű KSC Szekszárd|PEAC-Pécs|TFSE-MTK|DVTK-Hun-Therm'
      },
      aliases: {
        'fradi': 'Ferencvárosi TC',
        'ftc': 'Ferencvárosi TC',
        'ujpest': 'Újpest FC',
        'honved': 'Budapest Honvéd',
        'mtk': 'MTK Budapest',
        'dvsc': 'Debreceni VSC',
        'loki': 'Debreceni VSC',
        'pick szeged': 'OTP Bank-Pick Szeged',
        'gyori eto': 'Győri Audi ETO KC',
        'vasas': 'Vasas SC',
        'dvtk': 'Diósgyőri VTK',
        'zte': 'Zalaegerszegi TE',
        'falco': 'Falco KC Szombathely',
        'vidi': 'Videoton'
      }
    },
    {
      id: 'kr_hu_csata',
      group: 'magyarorszag',
      topicTag: 'hu_battle',
      prompt: 'Magyar történelmi csata vagy ütközet',
      hint: 'Pl. Mohácsi csata, Pozsonyi csata, Nándorfehérvár ostroma vagy szabadságharcos ütközet',
      person: false,
      wikiHints: ['csata', 'ostrom', 'utkozet', 'haboru', 'tortenelem'],
      enWikiHints: [],
      tiers: {
        1: 'Mohácsi csata|Nándorfehérvár ostroma|Eger ostroma|Pozsonyi csata|Isaszegi csata|Muhi csata|Buda visszafoglalása|Szigetvár ostroma',
        2: 'Augsburgi csata|Pákozdi csata|Világosi fegyverletétel|Segesvári csata|Temesvári csata|Kápolnai csata|Váczi csata|Buda ostroma 1849|Rákóczi-szabadságharc ütközetei|Don-kanyari csata',
        3: 'Ménfői csata|Mogyoródi csata|Rozgonyi csata|Kenyérmezei csata|Rigómezei csata|Várnai csata|Kőszeg ostroma|Drégely ostroma|Győr ostroma|Zentai csata|Szentgotthárdi csata|Köbölkúti csata',
        4: 'Komáromi csata|Hatvani csata|Tápióbicskei csata|Nagysallói csata|Szolnoki csata|Branyiszkói ütközet|Piski csata|Nagyszebeni csata|Schwechati csata|Móri csata|Keresztesi csata|Párkányi csata',
        5: 'Trenchéni csata|Romhányi csata|Zsibói csata|Tiszabecsi csata|Majtényi fegyverletétel|Székelyudvarhelyi ütközet|Fehéregyházi csata|Vízaknai csata|Déva ostroma|Bánffyhunyadi ütközet|Kaposvári csata|Szabadkai csata|Szegedi csata 1849|Szőregi csata',
        6: 'Báthori csata|Posadai csata|Lajtai csata|Marchfeldi csata|Dürnkruti csata|Csúti csata|Bányai csata|Bánovai csata|Kálmánszállási csata|Sárospataki ostrom|Munkácsi ostrom|Buda 1541-es bevétele|Temesvár 1552-es ostroma|Eger 1596-os ostroma|Kanizsa ostroma',
        7: 'Budaörsi csata|Csanád csata|Ajtony elleni csata|Koppány legyőzése|Szentendrei csata|Visegrádi ostrom|Esztergom 1543-as ostroma|Fülek ostroma|Székesfehérvár 1543-as ostroma|Tata 1597-es ostroma|Várpalota ostroma|Sárvári csata|Gyulafehérvár ostroma|Budaörsi ütközet 1921|Szolnok 1919-es ütközet|Párizsi-vágány ütközet|Miskolci csata 1919|Kassai csata|Selmecbányai csata|Eperjesi csata|Lőcsei csata|Kolozsvári csata|Tordai csata 1944|Debreceni tankcsata|Budapest ostroma 1944–1945|Balatoni csata 1945|Kőszegi ütközet|Siklósi ostrom|Harkányi csata|Pécsi ütközet|Kecskeméti csata|Jászberényi ütközet|Gyöngyösi ütközet|Gödöllői csata|Fóti ütközet|Zimony ostroma'
      },
      aliases: {
        'mohacs': 'Mohácsi csata',
        'nandorfehervar': 'Nándorfehérvár ostroma',
        'egri ostrom': 'Eger ostroma',
        'muhi': 'Muhi csata',
        'isaszeg': 'Isaszegi csata',
        'pakozd': 'Pákozdi csata',
        'vilagos': 'Világosi fegyverletétel',
        'segesvar': 'Segesvári csata',
        'don kanyar': 'Don-kanyari csata',
        'budapest ostroma': 'Budapest ostroma 1944–1945'
      }
    },
    {
      id: 'kr_hu_tajszo',
      group: 'magyarorszag',
      topicTag: 'hu_dialect_word',
      prompt: 'Magyar tájszó vagy régies kifejezés',
      hint: 'Pl. tengeri, murok, pityóka, paszuly, makuka vagy vidékies szó',
      person: false,
      wikiHints: ['tajszo', 'nyelvjaras', 'regies', 'magyar', 'szotar'],
      enWikiHints: [],
      tiers: {
        1: 'tengeri|pityóka|paszuly|murok|kukurica|makuka|krumpli|lángos|puliska|fusulyka',
        2: 'bicska|csákány|káposztafélék|törökbúza|kolompér|paradicsompaprika|vinkó|gánica|dödölle|túróscsusz|kófic|csürhe',
        3: 'spájz|veranda|gang|tábori|kredenc|stelázsi|lajbi|reklame|kóklér|bakter|ispán|parasztember|gazda|cseléd',
        4: 'sublót|almárium|kamra|tornác|szérű|csűr|pajta|istálló|akol|hodály|karám|kúria|tanya|dűlő|mezsgye',
        5: 'kátrány|szurok|guzsaly|rokka|szövőszék|gereblye|kasza|sarló|kapa|villa|lapát|ásó|cséplő|szekér|taliga|kordé',
        6: 'háj|zsírszalonna|tepertő|töpörtyű|szalonna|kocsonya|hurka|stifolder|szárazkolbász|gömböc|szalámiféle|disznósajt|laskatészta|tarhonya|lebbencs',
        7: 'csutora|kulacs|kantáros|korsó|köcsög|fazék|tepsi|lábas|üst|bogrács|szita|rosta|teknő|vályú|cseber|veder|puttony|kosár|szatyor|tarisznya|batyu|gúnya|ködmön|szűr|suba|guba|bekecs|bunda|csizma|bocskor|kucsma|kalap|pörge|kendő|kötény|pendely|alsószoknya|párta|konty|hajcsat|melles|kacagány|dolmány|mente|nadrág|csizmanadrág|bőgatya|pendelyes|bókol|dörgölőzik|sunnyog|kullog|ballag|bandukol|cammog|battyog|liheg|piheg|hortyog|szuszog|gubbaszt|kuporog|guggol|cövekel|ácsorog|dülöngél|tántorog|imbolyog|lötyög|kotyog|csörög|zörög|nyikorog|recseg|ropog|serceg| sistereg'
      },
      aliases: {
        'tengeri kukorica': 'tengeri',
        'krumplis': 'krumpli',
        'toportyu': 'tepertő'
      }
    },
    {
      id: 'kr_hu_mesealak',
      group: 'magyarorszag',
      topicTag: 'hu_fictional_character',
      prompt: 'Magyar irodalmi vagy filmes kitalált szereplő',
      hint: 'Pl. János vitéz, Boka János, Nemecsek Ernő, Indul a bakterház vagy Vuk',
      person: false,
      wikiHints: ['szereplo', 'kitalalt', 'irodalom', 'film', 'magyar'],
      enWikiHints: [],
      tiers: {
        1: 'Nemecsek Ernő|Boka János|János vitéz|Lúdas Matyi|Vuk|Süsü|Kukori|Kotkoda|Gombóc Artúr|Pom Pom',
        2: 'Toldi Miklós|Dobó István|Bornemissza Gergely|Cecey Éva|Jumurdzsák|Tímár Mihály|Noémi|Tímea|Athalie|Bánk bán',
        3: 'Melinda|Gertrudis|Baradlay Kázmér|Baradlay Richárd|Baradlay Jenő|Baradlay Ödön|Mikes Kelemen|Szulejmán szultán|Tóth Mari|Rózsa Sándor',
        4: 'Bánki Donát|Bodor Pál|Szőke Zsuzsi|Nyilas Misi|Török bácsi|Sarkadi|Gimesi|Bíró|Ortutay|Pásztor fivérek|Áts Feri|Csónakos',
        5: 'Geréb Dezső|Weisz|Barabás|Kolnay|Richter|Leszik|Csele|Kendeffy|Zebulon|Pál apostol|Fanni|Karnyóné|Liliomfi|Mariska',
        6: 'Szilvai professzor|Kányai fogadós|Csendes|Beretvás|Dancs|Bíró Lajos|Széll|Ráday|Mézga Géza|Mézga Paula|Mézga Kriszta|Mézga Aladár|MZ/X|Máris szomszéd',
        7: 'Frakk|Lukrécia|Szerénke|Károly bácsi|Irma néni|Dr. Bubó|Ursula|Sándor|József|Benedek|Misi mókus|Kockásfülű nyúl|Bóbita|Tündér Lala|Írisz|Aterpater|Gigi|Amalfi|Csil|Csol|Mazsola|Tádé|Manócska|Mirr-Murr|Oriza Triznyák|Bubu|Csőrmester|Picur|Dömdödöm|Mikkamakka|Bruckner Szigfrid|Aromo|Ló Szerafin|Vacskamati|Nagy Zoárd|Szörnyeteg Lajos|Kisvakond|Gergő|Fekete István kutyája|Bogáncs|Kele|Tüskevár Tutajos|Bütyök|Matula bácsi'
      },
      aliases: {
        'nemecsek': 'Nemecsek Ernő',
        'boka': 'Boka János',
        'kukorica jancsi': 'János vitéz',
        'toldi': 'Toldi Miklós',
        'mezga aladar': 'Mézga Aladár',
        'bubó': 'Dr. Bubó',
        'tutajos': 'Tüskevár Tutajos'
      }
    },
    {
      id: 'kr_hu_slager',
      group: 'magyarorszag',
      topicTag: 'hu_hit_song',
      prompt: 'Ismert magyar könnyűzenei dal vagy sláger',
      hint: 'Pl. Gyöngyhajú lány, Pálinka dal, Reptér, 220 felett vagy újkori sláger',
      person: false,
      wikiHints: ['slager', 'dal', 'zene', 'konnyuzene', 'magyar'],
      enWikiHints: [],
      tiers: {
        1: 'Gyöngyhajú lány|Reptér|220 felett|Szállj fel szabad madár|Pálinka dal|Azért vannak a jó barátok|Mikor a test örexik|Indulj el egy úton',
        2: 'Nád a házam teteje|Homokóra|Neoton Família Santa Maria|Trombitás Frédi|Ha én rózsa volnék|A felszarvazottak balladája|Kockahas|Kislány a zongoránál|Mindig az a perc|Kell egy kis őrültség',
        3: 'Európa|Szeretni valakit valamiért|Most múlik pontosan|Érik a szőlő|Tavaszi szél vizet áraszt|Keresem a szót|Hajolj bele a hajamba|Szerelem az utolsó vérig|Boldogság, gyere haza|A szerelem sötét verem',
        4: 'Mamma Maria|Holnap hajnalig|Don Quijote|Yo-yo|Ilyen a boksz|Sose múlik el|Egy darabot a szívemből|Nem vagyok én apáca|Gedeon bácsi|Zene nélkül mit érek én|Elmegyek|Szécsi Pál Csak egy tánc volt',
        5: 'Téged vártalak|Hajnali szél|Különös éjszaka volt|A csitári hegyek alatt|Kinek mondjam el vétkeimet|Vígadjunk|Én elmentem a vásárba|Kossuth-nóta|Az a szép|Szép vagy, gyönyörű vagy Magyarország|Fekete vonat|Magyarország dal',
        6: 'Őrült szerelem|Búcsúdal|Szerelemvonat|Ezt egy életen át kell játszani|Ringasd el magad|Csavargók angyala|Add már, Uram, az esőt|Téged vár|Jóbarát|A fák is siratják|Utazás|Zöld csillag|Kék fény|Várj, míg felkel majd a nap|Szabadon',
        7: 'Bál a városban|A város másik oldalán|Csak a zene|Vigyázz a madárra|Mindenki táncol|Táncolj még|Pezsgősdugó|Napsugár|Álomarcú lány|Csinibaba|Kicsit szomorkás|Lusta Dick|Kölyökidő|Szabad élet|Jég dupla whiskyvel|Hajnal|Tükörkép|Éjszakai vonat|Szeptember végén dal|Megszállott|Szédült világ|Hóesésben|Késő van|Szívből szeretni|Örök szerelem|Holdfényben|Szellő|Lángoló szív|Álmok útján|Túlélő|Fény és árnyék|Messze száll|Új hajnal|Visszatérés|Ködös reggel|Rózsa a hóban|Elfelejtett dallam|Búcsú a nyártól|Sárga rózsa|Tengerpart|Csillaghullás|Szívverés|Ébredés'
      },
      aliases: {
        'gyongyhaju': 'Gyöngyhajú lány',
        'repter dal': 'Reptér',
        'palinkadal': 'Pálinka dal',
        'santa maria': 'Neoton Família Santa Maria',
        'most mulik': 'Most múlik pontosan',
        'csak egy tanc volt': 'Szécsi Pál Csak egy tánc volt'
      }
    },
    {
      id: 'kr_hu_nepszokas',
      group: 'magyarorszag',
      topicTag: 'hu_folk_custom',
      prompt: 'Magyar népszokás, tánc vagy népművészeti motívum',
      hint: 'Pl. busójárás, locsolkodás, csárdás, kalocsai hímzés vagy matyó minta',
      person: false,
      wikiHints: ['nepszokas', 'nepmuveszet', 'neptanc', 'hagyomany', 'magyar'],
      enWikiHints: [],
      tiers: {
        1: 'busójárás|locsolkodás|csárdás|kalocsai hímzés|matyó hímzés|tojásfestés|farsang|betlehemezés',
        2: 'regölés|kiszézés|májusfa-állítás|pünkösdölés|luca-napi jóslás|szüreti mulatság|disznóvágás|lakodalmas szokások|verbunkos|palotás',
        3: 'ugrós|karikázó|botoló|kanásztánc|legényes|széki tánc|kalotaszegi tánc|mezőségi tánc|sárközi hímzés|höveji csipke|halasi csipke|buziási hímzés',
        4: 'fekete kerámia|mezőtúri fazekasság|miskakancsó|hollóházi porcelán|herendi porcelán|zsolnay kerámia|tiszafüredi kerámia|hódmezővásárhelyi kerámia|kékfestés|csipkeverés|szűcshímzés|bőrművesség',
        5: 'faragás|kopjafa|székelykapu|tulipános láda|subakészítés|szűrkészítés|ostorfonás|kosárfonás|csuhézás|gyékényezés|nemezelés|szövés|fonás|vertcsipke',
        6: 'búcsú|szentivánéji tűzugrás|aratóünnep|gergelyjárás|balázsjárás|csillagozás|kántálás|alakoskodás|maskarázás|székely népdal|somogyi ugrós|moldvai csángó tánc|gyimesi tánc|szatmári tánc',
        7: 'rábaközi hímzés|szigetközi hímzés|torockói hímzés|palóc hímzés|buzsáki hímzés|jászsági hímzés|kunsági hímzés|hódmezővásárhelyi hímzés|békési szőttes|sárközi szőttes|szabolcsi keresztszemes|beregi keresztszemes|tiszaháti hímzés|nyírségi hímzés|dunántúli csipke|székely szőttes|csángó szőttes|kalotaszegi írásos|torockói varrottas|mezőségi szőttes|kósa-tánc|gólyajárás|medvetáncoltatás|pásztorjáték|paradicsomjáték|szántó-vető játék|vízhordó tánc|üveges tánc|seprűtánc|párnás tánc|gyertyatartás|bokrétaavató|kontyozás|menyasszonytánc|kikérő|búcsúztató|nászmenet|vőfélyköszöntő|vendégvárás|kaláka|fonó|tollfosztás|kukoricafosztás|szőlőtaposás|mustkészítés'
      },
      aliases: {
        'busojaras': 'busójárás',
        'kalocsai': 'kalocsai hímzés',
        'matyo': 'matyó hímzés',
        'herendi': 'herendi porcelán',
        'zsolnay': 'zsolnay kerámia',
        'halasi': 'halasi csipke',
        'kekfestes': 'kékfestés'
      }
    },
    {
      id: 'kr_hu_sziget',
      group: 'magyarorszag',
      topicTag: 'hu_island',
      prompt: 'Magyar folyó- vagy tavi sziget',
      hint: 'Pl. Margitsziget, Csepel-sziget, Szentendrei-sziget vagy Óbudai-sziget',
      person: false,
      wikiHints: ['sziget', 'duna', 'tisza', 'foldrajz', 'magyarorszag'],
      enWikiHints: [],
      tiers: {
        1: 'Margitsziget|Csepel-sziget|Szentendrei-sziget|Óbudai-sziget|Hajógyári-sziget|Szigetköz|Kányavári-sziget',
        2: 'Népsziget|Luppa-sziget|Molnár-sziget|Koppány-sziget|Kopaszi-gát|Szalki-sziget|Mohácsi-sziget|Ercsi-sziget',
        3: 'Prímás-sziget|Helembai-sziget|Török-sziget|Bálványosi-sziget|Gerecse-sziget|Pilismaróti-sziget|Zebegényi-sziget|Visegrádi-sziget',
        4: 'Kisoroszi-szigetcsúcs|Tahitótfalui-sziget|Szigetmonostori-sziget|Dunabogdányi-sziget|Gödi-sziget|Horányi-sziget|Surányi-sziget|Ráckevei-sziget',
        5: 'Tököli-sziget|Szigethalmi-sziget|Szigetszentmiklósi-sziget|Makádi-sziget|Dunavarsányi-sziget|Adonyi-sziget|Rácalmási-sziget|Dunaföldvári-sziget|Paksi-sziget|Bogyiszlói-sziget',
        6: 'Báta-sziget|Gemenci-sziget|Veránka-sziget|Kádár-sziget|Kisteleki-sziget|Szegedi-sziget|Tisza-tavi szigetek|Poroszlói-sziget|Tiszafüredi-sziget|Abádszalóki-sziget|Tiszakécskei-sziget|Szolnoki-sziget',
        7: 'Bátai-sziget|Szentborbási-sziget|Dunaszekcsői-sziget|Bácsi-sziget|Csallóközi magyar szigetek|Mosoni-Dunai sziget|Halászi-sziget|Dunaszigeti-sziget|Dunakiliti-sziget|Hédervári-sziget|Ásványrárói-sziget|Kisbajcsi-sziget|Győrújfalui-sziget|Győr-sziget|Esztergomi-sziget|Süttői-sziget|Almásfüzitői-sziget|Komáromi-sziget|Gönyűi-sziget|Nagysziget|Kissziget|Nagy-sziget|Kis-sziget|Békásmegyeri-sziget|Római-sziget|Újpesti-sziget|Kossuth-sziget|Szúnyog-sziget|Angyali-sziget|Balatonföldvári-sziget|Tihanyi-félsziget|Siófoki-sziget|Keszthelyi-sziget|Fonyódi-sziget|Badacsonyi-sziget|Sümegi-sziget|Tiszabecs-sziget|Vásárosnaményi-sziget|Tokaji-sziget|Tiszalöki-sziget|Polgári-sziget|Kiskörei-sziget'
      },
      aliases: {
        'margit sziget': 'Margitsziget',
        'csepel sziget': 'Csepel-sziget',
        'szentendrei sziget': 'Szentendrei-sziget',
        'obudai sziget': 'Óbudai-sziget',
        'hajogyari': 'Hajógyári-sziget',
        'szunyogsziget': 'Szúnyog-sziget',
        'tihany': 'Tihanyi-félsziget'
      }
    },
    {
      id: 'kr_hu_hid_orszagos',
      group: 'magyarorszag',
      topicTag: 'hu_bridge',
      prompt: 'Magyar híd (Dunán, Tiszán vagy máshol)',
      hint: 'Pl. Lánchíd, Erzsébet híd, Megyeri híd, Mária Valéria híd vagy vidéki híd',
      person: false,
      wikiHints: ['hid', 'duna', 'tisza', 'kozlekedes', 'magyarorszag'],
      enWikiHints: [],
      tiers: {
        1: 'Széchenyi lánchíd|Erzsébet híd|Szabadság híd|Margit híd|Petőfi híd|Árpád híd|Rákóczi híd|Megyeri híd',
        2: 'Mária Valéria híd|Deák Ferenc híd|Kőröshegyi völgyhíd|Kilenclyukú híd|Monostori híd|Tiszavirág híd|Szent István híd|Tomori Pál híd',
        3: 'Erzsébet híd Komárom|Dunaföldvári Beszédes József híd|Pentele híd|Szent László híd|Türr István híd|M0 északi híd|M0 déli híd|Déli összekötő vasúti híd|Újpesti vasúti híd',
        4: 'Kossuth híd Győr|Petőfi híd Győr|Jedlik Ányos híd|Rába híd|Kunszentmártoni híd|Szolnoki Tisza-híd|Tiszafüredi híd|Tokaji Erzsébet királyné híd|Belvárosi híd Szeged|Bertalan híd Szeged|Móra Ferenc híd',
        5: 'Algyői Tisza-híd|Mindszenti híd|Csongrádi híd|Tiszakécskei híd|Kiskörei híd|Tiszacsegei híd|Polgári híd|Tiszalöki híd|Balsai híd|Záhonyi híd|Vásárosnaményi híd|Csapi híd|Tuzséri híd',
        6: 'Bócsai híd|Miskolci híd|Sajó-híd|Hernád-híd|Bodrog-híd|Zagyva-híd|Ipoly-híd|Balassagyarmati híd|Dráva-híd|Barcsi híd|Szentlőrinci híd|Mura-híd|Letenyei híd|Zala-híd|Kapos-híd',
        7: 'Budaörsi völgyhíd|Veszprémi Szent István völgyhíd|Biatorbágyi viadukt|Nagymarosi híd|Szentendrei híd|Váci híd|Gödöllői híd|Hatvani híd|Eger-patak híd|Kőszegi híd|Szombathelyi híd|Soproni híd|Pécsi híd|Kaposvári híd|Szekszárdi híd|Bajai híd|Mohácsi híd|Kalocsai híd|Paksi híd|Dunaujvárosi híd|Ráckevei híd|Kvassay híd|Gubacsi híd|Csepeli híd|Soroksári híd|Szigetszentmiklósi híd|Baja-Bátaszék híd|Tiszabecsi híd|Beregdaróci híd|Miskolci vasúti híd|Győri vasúti híd|Komáromi vasúti híd|Szolnoki vasúti híd|Szegedi vasúti híd|Tokaji vasúti híd|Kiskunfélegyházi híd|Kecskeméti híd|Debreceni híd|Nyíregyházi híd|Békéscsabai híd|Gyulai híd'
      },
      aliases: {
        'lanchid': 'Széchenyi lánchíd',
        'erzsebet hid': 'Erzsébet híd',
        'szabadsag hid': 'Szabadság híd',
        'margit hid': 'Margit híd',
        'petofi hid': 'Petőfi híd',
        'arpad hid': 'Árpád híd',
        'rakoczi hid': 'Rákóczi híd',
        'megyeri hid': 'Megyeri híd',
        'lagymanyosi hid': 'Rákóczi híd',
        'koroshegyi': 'Kőröshegyi völgyhíd',
        'kilenclyuku': 'Kilenclyukú híd',
        'maria valeria': 'Mária Valéria híd',
        'tiszavirag': 'Tiszavirág híd'
      }
    },
    {
      id: 'kr_hu_ter_utca',
      group: 'magyarorszag',
      topicTag: 'hu_square_street',
      prompt: 'Híres magyar tér, utca vagy sugárút',
      hint: 'Pl. Hősök tere, Andrássy út, Váci utca, Dobó István tér vagy Széchenyi tér',
      person: false,
      wikiHints: ['ter', 'utca', 'sugarut', 'varos', 'magyarorszag'],
      enWikiHints: [],
      tiers: {
        1: 'Hősök tere|Andrássy út|Váci utca|Kossuth Lajos tér|Deák Ferenc tér|Vörösmarty tér|Oktogon|Blaha Lujza tér|Nyugati tér',
        2: 'Széchenyi tér Pécs|Dobó István tér Eger|Dóm tér Szeged|Széchenyi tér Győr|Piac utca Debrecen|Széll Kálmán tér|Kálvin tér|Astoria|Nagykörút|Kiskörút',
        3: 'Rákóczi út|Üllői út|Bajcsy-Zsilinszky út|Teréz körút|Erzsébet körút|József körút|Ferenc körút|Margit körút|Szent István körút|Kodály körönd|Városligeti fasor|Károly körút',
        4: 'Szentháromság tér|Clark Ádám tér|Batthyány tér|Boráros tér|Móricz Zsigmond körtér|Kelemen László utca|Bartók Béla út|Pozsonyi út|Falk Miksa utca|Kazinczy utca|Király utca|Dohány utca',
        5: 'Wesselényi utca|Ráday utca|Lónyay utca|Vámház körút|Múzeum körút|Kossuth Lajos utca|József Attila utca|Podmaniczky utca|Thököly út|Dózsa György út|Kerepesi út|Váci út|Árpád út|Bécsi út',
        6: 'Széchenyi tér Szeged|Dugonics tér Szeged|Kárász utca Szeged|Király utca Pécs|Jókai tér Pécs|Kossuth tér Debrecen|Baltazár Dezső tér|Fő tér Sopron|Várkerület Sopron|Fő tér Szombathely|Óváros tér Veszprém|Kossuth tér Kaposvár|Fő tér Szentendre|Béla király tér Szekszárd',
        7: 'Budaörsi út|Fehérvári út|Hegyalja út|Szilágyi Erzsébet fasor|Hűvösvölgyi út|Budakeszi út|Fő utca|Lánchíd utca|Bem rakpart|Belgrád rakpart|Apáczai Csere János utca|Vigadó tér|Szervita tér|Ferenciek tere|Egyetem tér|Fővám tér|Bakáts tér|Corvin köz|Horváth Mihály tér|Baross utca|Kálvária tér|Teleki László tér|II. János Pál pápa tér|Keleti tér|Baross tér|Stadionok tér|Örs vezér tere|Bosnyák tér|Mexikói út|Lehel tér|Jászai Mari tér|Szent István park|Újpest-központ|Flórián tér|Kolosy tér|Puskás Ferenc tér|Mester utca|Soroksári út|Könyves Kálmán körút|Hungária körút|Róbert Károly körút|Szépvölgyi út|Zugligeti út'
      },
      aliases: {
        'hosok tere': 'Hősök tere',
        'andrassy': 'Andrássy út',
        'vaci': 'Váci utca',
        'kossuth ter': 'Kossuth Lajos tér',
        'deak ter': 'Deák Ferenc tér',
        'blaha': 'Blaha Lujza tér',
        'moszkva ter': 'Széll Kálmán tér',
        'szell kalman': 'Széll Kálmán tér',
        'moricz': 'Móricz Zsigmond körtér',
        'dobo ter': 'Dobó István tér Eger',
        'dom ter': 'Dóm tér Szeged'
      }
    },
    {
      id: 'kr_hu_szinhaz',
      group: 'magyarorszag',
      topicTag: 'hu_theater',
      prompt: 'Magyarországi színház vagy játszóhely',
      hint: 'Pl. Nemzeti Színház, Vígszínház, Operaház, Katona József Színház vagy vidéki színház',
      person: false,
      wikiHints: ['szinhaz', 'eloadas', 'szinesz', 'kultura', 'magyarorszag'],
      enWikiHints: [],
      tiers: {
        1: 'Nemzeti Színház|Vígszínház|Magyar Állami Operaház|Budapesti Operettszínház|Katona József Színház|Örkény István Színház|Radnóti Miklós Színház|Madách Színház',
        2: 'Erkel Színház|Thália Színház|Centrál Színház|József Attila Színház|Újszínház|Pesti Színház|Pesti Magyar Színház|Bárka Színház|Trafó|Müpa',
        3: 'Győri Nemzeti Színház|Pécsi Nemzeti Színház|Szegedi Nemzeti Színház|Miskolci Nemzeti Színház|Csokonai Nemzeti Színház Debrecen|Vörösmarty Színház Székesfehérvár|Katona József Színház Kecskemét|Weöres Sándor Színház Szombathely|Gárdonyi Géza Színház Eger|Móricz Zsigmond Színház Nyíregyháza',
        4: 'Csiky Gergely Színház Kaposvár|Békéscsabai Jókai Színház|Szigligeti Színház Szolnok|Petőfi Színház Veszprém|Hevesi Sándor Színház Zalaegerszeg|Jászai Mari Színház Tatabánya|Soproni Petőfi Színház|Bartók Kamaraszínház Dunaújváros|Német Színház Szekszárd|Budaörsi Latinovits Színház',
        5: 'Karinthy Színház|Átrium|Belvárosi Színház|Játékszín|Hatszín Teátrum|Pinceszínház|Kamra|Sufni|Stúdió K|Jurányi Ház|Bethlen Téri Színház|RS9 Színház|MU Színház|Kolibri Színház|Budapest Bábszínház|Ciróka Bábszínház|Vaskakas Bábszínház|Griff Bábszínház',
        6: 'Bóbita Bábszínház|Kövér Béla Bábszínház|Csodamalom Bábszínház|Harlekin Bábszínház|Napsugár Bábszínház|Kabóca Bábszínház|Magyar Színház|Karády Színház|Vidám Színpad|Turay Ida Színház|Gózon Gyula Kamaraszínház|Városmajori Szabadtéri Színpad|Margitszigeti Szabadtéri Színpad|Szegedi Szabadtéri Játékok|Gyulai Várszínház|Kőszegi Várszínház',
        7: 'Szarvasi Vízi Színház|Kisvárdai Várszínház|Sárospataki Várszínház|Esztergomi Várszínház|Sümegi Várszínház|Pécsi Nyári Színház|Kapolcsi Színház|Balatonföldvári Szabadtéri Színpad|Siófoki Kálmán Imre Kulturális Központ|Zalaegerszegi Griff Bábszínház|Kaposvári Bábszínház|Szolnoki Szigligeti Kamaraszínház|Miskolci Kamaraszínház|Miskolci Játékszín|Pécsi Kamaraszínház|Pécsi Harmadik Színház|Szegedi Pinceszínház|Zenthe Ferenc Színház Salgótarján|Magyarock Dalszínház Komárom|Komáromi Jókai Színház|Orlai Produkciós Iroda|Pesti Művész Színház|Klett Színpad|Füge Produkció|Káva Kulturális Műhely|Kerekasztal Színház|Kárpátaljai Megyei Magyar Drámai Színház|Újvidéki Színház|Tamási Áron Színház|Kolozsvári Állami Magyar Színház|Marosvásárhelyi Nemzeti Színház|Csíki Játékszín|Nagyváradi Szigligeti Színház|Sepsiszentgyörgyi Színház|Temesvári Csiky Gergely Színház|Szatmárnémeti Északi Színház|Kassai Thália Színház|Kultúrbrigád|Kretakör|TÁP Színház|Pintér Béla és Társulata'
      },
      aliases: {
        'nemzeti': 'Nemzeti Színház',
        'vigszinhaz': 'Vígszínház',
        'operahaz': 'Magyar Állami Operaház',
        'operett': 'Budapesti Operettszínház',
        'katona': 'Katona József Színház',
        'orkeny': 'Örkény István Színház',
        'radnoti': 'Radnóti Miklós Színház',
        'madach': 'Madách Színház',
        'erkel': 'Erkel Színház',
        'muveszetek palotaja': 'Müpa'
      }
    },
    {
      id: 'kr_hu_muzeum',
      group: 'magyarorszag',
      topicTag: 'hu_museum',
      prompt: 'Magyarországi múzeum, galéria vagy emlékhely',
      hint: 'Pl. Nemzeti Múzeum, Szépművészeti Múzeum, Terror Háza vagy Csontváry Múzeum',
      person: false,
      wikiHints: ['muzeum', 'galeria', 'kiallitas', 'emlekhely', 'magyarorszag'],
      enWikiHints: [],
      tiers: {
        1: 'Magyar Nemzeti Múzeum|Szépművészeti Múzeum|Magyar Nemzeti Galéria|Terror Háza Múzeum|Műcsarnok|Szentendrei Skanzen|Néprajzi Múzeum|Magyar Természettudományi Múzeum',
        2: 'Budapesti Történeti Múzeum|Aquincumi Múzeum|Magyar Mezőgazdasági Múzeum|Magyar Zene Háza|Vasarely Múzeum|Ludwig Múzeum|Robert Capa Kortárs Fotográfiai Központ|Csontváry Múzeum|Zsolnay Negyed|Déri Múzeum',
        3: 'Iparművészeti Múzeum|Petőfi Irodalmi Múzeum|Holokauszt Emlékközpont|Közlekedési Múzeum|Hadtörténeti Intézet és Múzeum|Semmelweis Orvostörténeti Múzeum|Zsidó Múzeum|Óbudai Múzeum|Bélyegmúzeum|Magyar Vasúttörténeti Park',
        4: 'Kiscelli Múzeum|Kassák Múzeum|Bajor Gizi Színészmúzeum|Róth Miksa Emlékház|Bartók Béla Emlékház|Liszt Ferenc Emlékmúzeum|Kodály Zoltán Emlékmúzeum|Ferenczy Múzeum|Kovács Margit Kerámiamúzeum|Tragor Ignác Múzeum',
        5: 'Modem Debrecen|Református Kollégium Múzeuma|Móra Ferenc Múzeum|Herman Ottó Múzeum|Szent István Király Múzeum|Savaria Múzeum|Laczkó Dezső Múzeum|Rippl-Rónai Múzeum|Göcseji Múzeum|Xántus János Múzeum',
        6: 'Balatoni Múzeum|Helikon Kastélymúzeum|Dobó István Vármúzeum|Egri Érseki Palota|Munkácsy Mihály Múzeum|Jósa András Múzeum|Damjanich János Múzeum|Wosinsky Mór Múzeum|Türr István Múzeum|Bakonyi Természettudományi Múzeum',
        7: 'Herendi Porcelánium|Zsolnay Múzeum|Janus Pannonius Múzeum|Vasarely Múzeum Pécs|Marcipán Múzeum|Szabadtéri Néprajzi Múzeum Ópusztaszer|Ópusztaszeri Nemzeti Történeti Emlékpark|Mohácsi Nemzeti Emlékhely|Pákozdi Katonai Emlékpark|Feszty-körkép|Sziklakórház Atombunker Múzeum|Flippermúzeum|Retro Élményközpont|Magyar Pénzmúzeum|Magyar Sportmúzeum|Postamúzeum|Rendőrmúzeum|Tűzoltómúzeum|Bányászati Múzeum|Középkori Zsidó Imaház|Nagytétényi Kastélymúzeum|Rákóczi Múzeum Sárospatak|Kazinczy Ferenc Múzeum|Kossuth Múzeum Cegléd|Széchenyi Emlékmúzeum Nagycenk|Soproni Múzeum|Kőszegi Vármúzeum|Váci Egyházmegyei Múzeum|Esztergomi Keresztény Múzeum|Vármúzeum Esztergom|Visegrádi Mátyás Király Múzeum|Tihanyi Bencés Apátság Múzeuma|Csongrádi Múzeum|Makói József Attila Múzeum|Hódmezővásárhelyi Tornyai János Múzeum|Gyulai Almásy-kastély|Szarvasi Szárazmalom|Kiskun Múzeum|Békéscsabai Munkácsy Emlékház|Salgótarjáni Dornyay Béla Múzeum|Palóc Múzeum Balassagyarmat'
      },
      aliases: {
        'nemzeti muzeum': 'Magyar Nemzeti Múzeum',
        'szepmuveszeti': 'Szépművészeti Múzeum',
        'nemzeti galeria': 'Magyar Nemzeti Galéria',
        'terror haza': 'Terror Háza Múzeum',
        'skanzen': 'Szentendrei Skanzen',
        'neprajzi': 'Néprajzi Múzeum',
        'termeszettudomanyi': 'Magyar Természettudományi Múzeum',
        'ludwig': 'Ludwig Múzeum',
        'csontvary': 'Csontváry Múzeum',
        'zene haza': 'Magyar Zene Háza',
        'sziklako': 'Sziklakórház Atombunker Múzeum'
      }
    },
    {
      id: 'kr_hu_konyv_regeny',
      group: 'magyarorszag',
      topicTag: 'hu_novel',
      prompt: 'Magyar regény, mesekönyv vagy kötelező olvasmány',
      hint: 'Pl. Egri csillagok, A Pál utcai fiúk, Légy jó mindhalálig vagy Tüskevár',
      person: false,
      wikiHints: ['regeny', 'konyv', 'olvasmany', 'irodalom', 'magyar'],
      enWikiHints: [],
      tiers: {
        1: 'Egri csillagok|A Pál utcai fiúk|Az arany ember|Légy jó mindhalálig|Tüskevár|Kincskereső kisködmön|A kőszívű ember fiai|Vuk regény',
        2: 'Abigél|A láthatatlan ember|Szent Péter esernyője|Ábel a rengetegben|Az ember tragédiája|Bánk bán|Toldi|János vitéz|Utas és holdvilág|Sorstalanság',
        3: 'Iskola a határon|A gyertyák csonkig égnek|Pacsirta|Édes Anna|Aranysárkány|Esti Kornél|Az ajtó|Rokonok|Úri muri|Sárarany',
        4: 'Árvácska|Különös házasság|Fekete város|Beszterce ostroma|A Noszty fiú esete Tóth Marival|Egy magyar nábob|Kárpáthy Zoltán|Fekete gyémántok|Szegény gazdagok|Bársony István',
        5: 'Téli berek|Bogáncs|Kele|Lutra|Hu|Csí|Tündér Lala|Bóbita|Misi mókus kalandjai|Árnyék a hídon|A két Lotti|A kis herceg|A négyszögletű kerek erdő|Szegény Dzsoni és Árnika|Rumini',
        6: 'Bogyó és Babóca|Maszat|Boribon|Marék Veronika Kippkopp|Gőgös Gúnár Gedeon|Ablak-Zsiráf|A kiskakas gyémánt félkrajcárja|Lúdas Matyi|A só|Szép Szűz Mária|Az őz|Freskó|Mózes egy, huszonkettő|Fűszermadár',
        7: 'Bűn és bűnhődés magyar fordítás|Édes Anna új|Szindbád|Vörös postakocsi|Napraforgó|A gólyakalifa|Néró, a véres költő|Kalandos élet|Ismeretlen város|A vörös oroszlán|Báró Wenckheim hazatér|Sátántangó|Az ellenállás melankóliája|Háború és háború|Harmonia Caelestis|Bevezetés a szépirodalomba|Párhuzamos történetek|Emlékiratok könyve|A londoni mackók|Csatangolások|Félelem és reszketés|A helység kalapácsa|Csongor és Tünde|A koppányi aga testamentuma|Rab Ráby|A mi kutyánk|Koppány|Székely népmesék|Magyar népmesék|Tündérország|Királykisasszony|Hétfejű sárkány|Aranyalma|Fehérlófia|Toldi estéje|Toldi szerelme|Buda halála|Az obsitos|Hári János|Családi kör|Falu végén kurta kocsma|Téli estéken'
      },
      aliases: {
        'pal utcai fiuk': 'A Pál utcai fiúk',
        'aranyember': 'Az arany ember',
        'koszivu': 'A kőszívű ember fiai',
        'legy jo': 'Légy jó mindhalálig',
        'tuskevar': 'Tüskevár',
        'abigel': 'Abigél',
        'edes anna': 'Édes Anna',
        'satantango': 'Sátántangó',
        'negyszogletu kerek erdo': 'A négyszögletű kerek erdő'
      }
    },
    {
      id: 'kr_hu_hazai_termek',
      group: 'magyarorszag',
      topicTag: 'hu_product',
      prompt: 'Ismert magyar élelmiszer- vagy háztartási termék',
      hint: 'Pl. Túró Rudi, Piros Arany, Erős Pista, Pöttyös, Pick téliszalámi vagy Unicum',
      person: false,
      wikiHints: ['termek', 'elelmiszer', 'marka', 'hazai', 'magyarorszag'],
      enWikiHints: [],
      tiers: {
        1: 'Túró Rudi|Piros Arany|Erős Pista|Pick téliszalámi|Unicum|Sport szelet|Balaton szelet|Pilóta keksz|Pöttyös|Gyulai kolbász',
        2: 'Csabai kolbász|Gulyáskrém|Pörköltkrém|Édes Anna|Márka üdítő|Traubisoda|Bambi|Szentkirályi ásványvíz|Theodora|Kubu|Zewa|Caola',
        3: 'Vénusz étolaj|Floriol|Boci csoki|Tibi csoki|Duna kavics|Francia drazsé|Negra|Mignon|Savanyú cukor|Mákos bejgli|Diós bejgli|Borsodi sör|Dreher sör|Soproni sör|Arany Ászok',
        4: 'Kőbányai sör|Pécsi sör|Pannonhalmi bor|Tokaji aszú|Egri bikavér|Szamorodni|Bütykös pálinka|Fütyülős|Kecső|Hubertus|Törley pezsgő|Hungaria pezsgő|BB pezsgő|Garamvári',
        5: 'Globus konzerv|Rege savanyúság|Vecsési savanyú káposzta|Makói hagyma|Szegedi fűszerpaprika|Kalocsai paprika|Gárdonyi tea|Herbária tea|Mecsek tea|Szofi|Rama margarin|Ligi|Mizo tej|Cserpes túró',
        6: 'Nádudvari túró|Kőröstej sajt|Hajdu sajt|Karaván sajt|Medve sajt|Mackó sajt|Pannónia sajt|Trappista sajt|Oroszlányi sajt|Tolnatej|Alföldi tej|Sole-Mizo|Parmalat|Knorr alap|Maggi kocka|Házi Piros',
        7: 'Baba szappan|Wu2 sampon|Bánfi hajszesz|Helia-D arckrém|Ilcsi kozmetikum|Kék Lukács|Almárium|Tompa|Sano|Biopon|Tomi mosópor|Ultra mosogatószer|Hipó|Domestos|Flóraszept|Sanytol|Rókus|Csillag|Szaloncukor Szamos|Stühmer csoki|Szerencsi csoki|Bonbonetti|Chio chips|Lay’s|Magyar Piskóta|Háztartási keksz|Albert keksz|Korponai|Dömötör|Cerbona müzli|Abonett|Mogyi|Péterke|Téli fagyi|Kakaós csiga|Kürtőskalács|Rákóczi túrós|Dobos torta|Eszterházy torta|Somlói galuska'
      },
      aliases: {
        'turo rudi': 'Túró Rudi',
        'piros arany': 'Piros Arany',
        'eros pista': 'Erős Pista',
        'pick szalami': 'Pick téliszalámi',
        'teliszalami': 'Pick téliszalámi',
        'sport': 'Sport szelet',
        'balaton': 'Balaton szelet',
        'pilota': 'Pilóta keksz',
        'gyulai': 'Gyulai kolbász',
        'csabai': 'Csabai kolbász',
        'borsodi': 'Borsodi sör',
        'dreher': 'Dreher sör',
        'soproni': 'Soproni sör'
      }
    },
    {
      id: 'kr_hu_mezogazdasag_regio',
      group: 'magyarorszag',
      topicTag: 'hu_region_agro',
      prompt: 'Magyar tájegység, kistáj vagy mezőgazdasági vidék',
      hint: 'Pl. Hortobágy, Kiskunság, Őrség, Ormánság, Rábaköz vagy Jászság',
      person: false,
      wikiHints: ['tajegyseg', 'kistaj', 'regio', 'mezogazdasag', 'magyarorszag'],
      enWikiHints: [],
      tiers: {
        1: 'Hortobágy|Alföld|Dunántúl|Kiskunság|Nagykunság|Őrség|Jászság|Bakony|Balaton-felvidék|Dunakanyar',
        2: 'Rábaköz|Szigetköz|Sárköz|Ormánság|Zselic|Hajdúság|Nyírség|Szatmár|Bereg|Mezőföld|Kemeneshát|Hegyhát',
        3: 'Viharsarok|Tiszazug|Körös-vidék|Körösök vidéke|Maros-szög|Duna–Tisza köze|Tiszántúl|Káli-medence|Tapolcai-medence|Tihanyi-félsziget|Göcsej|Hetés|Vasi-Hegyhát',
        4: 'Hanság|Sokoró|Szigetvár-vidék|Baranyai-dombság|Tolnai-hegyhát|Völgység|Hegyhát Tolna|Sió-völgy|Velencei-tó környéke|Gerecse-vidék|Vértes-alja|Pannonhalmi-dombság',
        5: 'Kisalföld|Kemenesalja|Marcal-medence|Zala-völgy|Zalai-dombság|Somogyi-dombság|Belső-Somogy|Külső-Somogy|Dráva-sík|Mohácsi-sík|Körös-Maros köze',
        6: 'Bihari-sík|Hajdúhát|Ecsedi-láp|Bodrogköz|Tiszahát|Hegyalja|Zemplén-alja|Cserehát|Bükkalja|Mátraalja|Cserhát-vidék|Ipoly-völgy|Börzsöny-alja',
        7: 'Budaörsi-medence|Pesti-síkság|Csepeli-sík|Gödöllői-dombság|Tápió-vidék|Gerje-Perje sík|Pilisi-medence|Zámolyi-medence|Móri-árok|Bársonyos|Által-ér völgye|Rábamenti-sík|Ikva-sík|Fertő-táj|Fertő-mellék|Alpokalja|Soproni-medence|Szombathelyi-sík|Őrségi-dombság|Völgységi-patak völgye|Kapos-völgy|Koppány-völgy|Fekete-víz völgye|Sárrét|Berettyó-völgy|Sebes-Körös mente|Fekete-Körös mente|Fehér-Körös mente|Tisza-tó vidéke|Borsodi-Mezőség|Taktaköz|Hernád-völgy|Bódva-völgy|Sajó-völgy|Ózdi-medence|Salgótarjáni-medence|Balassagyarmati-medence|Nógrádi-medence|Cserháti-dombság|Galga-völgy|Zagyva-völgy'
      },
      aliases: {
        'nagyalfold': 'Alföld',
        'balaton felvidek': 'Balaton-felvidék',
        'kali medence': 'Káli-medence',
        'ferto taj': 'Fertő-táj',
        'duna tisza koze': 'Duna–Tisza köze',
        'tiszantul': 'Tiszántúl'
      }
    },
    {
      id: 'kr_hu_gyogyfurdo',
      group: 'magyarorszag',
      topicTag: 'hu_thermal_bath',
      prompt: 'Magyar gyógyfürdő, strand vagy élményfürdő',
      hint: 'Pl. Széchenyi fürdő, Gellért, Rudas, Hévízi-tó, Hungarospa vagy Barlangfürdő',
      person: false,
      wikiHints: ['gyogyfurdo', 'furdo', 'strand', 'elmenyfurdo', 'magyarorszag'],
      enWikiHints: [],
      tiers: {
        1: 'Széchenyi gyógyfürdő|Gellért gyógyfürdő|Rudas gyógyfürdő|Lukács gyógyfürdő|Hévízi gyógyfürdő|Hungarospa Hajdúszoboszló|Miskolctapolcai Barlangfürdő|Egerszalóki Sódomb',
        2: 'Király gyógyfürdő|Dandár gyógyfürdő|Paskál gyógyfürdő|Dagály strandfürdő|Palatinus strandfürdő|Aquaworld Budapest|Római strandfürdő|Sárvári Gyógy- és Wellnessfürdő|Zalakarosi Fürdő|Bükfürdő Thermal',
        3: 'Gyulai Várfürdő|Harkányi Gyógyfürdő|Demjéni Termál Völgy|Zsóry Gyógyfürdő|Egri Termálfürdő|Orosháza-Gyopárosfürdő|Makói Hagymatikum|Napfényfürdő Aquapolis Szeged|Aquaticum Debrecen|Rába Quelle Győr',
        4: 'Kehida Termál|Lenti Termálfürdő|Igal Gyógyfürdő|Csiszta Fürdő|Cserkeszőlői Fürdő|Berekfürdői Gyógyfürdő|Szelestei Fürdő|Mesteri Termál|Pápai Várkertfürdő|Komáromi Brigetio Gyógyfürdő',
        5: 'Tatai Fényes Fürdő|Leányfalui Termálfürdő|Visegrádi Lepence|Gödöllői Strand|Kiskőrösi Rónaszéki Fürdő|Tiszakécskei Barack Thermal|Kiskunmajsai Jonathermál|Szentesi Fürdő|Békéscsabai Árpád Fürdő|Gyomaendrődi Liget Fürdő',
        6: 'Szarvasi Szent Klára Gyógyfürdő|Karcagi Akácliget|Mezőtúri Városi Strand|Tiszafüredi Termálfürdő|Kisvárdai Várfürdő|Vásárosnaményi Szilva Termál|Nyíregyháza-Sóstó Aquarius|Mátészalkai Strand|Fehérgyarmati Fürdő|Hajdúnánási Gyógyfürdő',
        7: 'Balmazújvárosi Kamilla Gyógyfürdő|Hajdúböszörményi Bocskai Fürdő|Nádudvari Fürdő|Püspökladányi Sárrét Kincse|Berettyóújfalui Bihar Termál|Kaba Fürdő|Szolnoki Liget Termál|Martfűi Termál|Bősi Fürdő|Békés Strand|Szeghalmi Fürdő|Tóalmási Szent András|Ceglédi Gyógyfürdő|Nagykőrösi Strand|Ráckevei Aqua Land|Pesterzsébeti Gyógyfürdő|Csillaghegyi Árpád Forrásfürdő|Csepeli Strand|Újpesti Uszoda|Kőbányai Uszoda|Törökbálinti Strand|Gárdonyi Agárdi Gyógyfürdő|Velence Spa|Székesfehérvári Árpád Fürdő|Kaposvári Virágfürdő|Szigetvári Gyógyfürdő|Pécsi Hullámfürdő|Siklósi Thermal Spa|Bonyhádi Strand|Tamási Termálfürdő|Dombóvár-Gunaras|Celldömölki Vulkán Gyógyfürdő|Szombathelyi Fedett Uszoda|Kőszegi Strand|Soproni Tómalom|Balfi Gyógyfürdő|Hegykői Termálfürdő|Mosonmagyaróvári Flexum Thermal|Kapuvári Flóra Termál|Csornai Termál|Zalagerszegi AquaCity|Bázakerettyei Strand|Nagykanizsai Uszoda'
      },
      aliases: {
        'szechenyi': 'Széchenyi gyógyfürdő',
        'gellert': 'Gellért gyógyfürdő',
        'rudas': 'Rudas gyógyfürdő',
        'lukacs': 'Lukács gyógyfürdő',
        'palatinus': 'Palatinus strandfürdő',
        'hungarospa': 'Hungarospa Hajdúszoboszló',
        'barlangfurdo': 'Miskolctapolcai Barlangfürdő',
        'hagymatikum': 'Makói Hagymatikum',
        'aquapolis': 'Napfényfürdő Aquapolis Szeged',
        'aquaticum': 'Aquaticum Debrecen',
        'bukfurdo': 'Bükfürdő Thermal'
      }
    },
    {
      id: 'kr_hu_utcai_etel',
      group: 'magyarorszag',
      topicTag: 'hu_street_food',
      prompt: 'Magyar utcai étel, péksütemény vagy édesség',
      hint: 'Pl. lángos, kürtőskalács, kakaós csiga, pogácsa, gesztenyepüré vagy rétes',
      person: false,
      wikiHints: ['etel', 'sutemeny', 'pekseg', 'desszert', 'magyar'],
      enWikiHints: [],
      tiers: {
        1: 'lángos|kürtőskalács|kakaós csiga|pogácsa|palacsinta|rétes|gesztenyepüré|fánk|kifli|zsemle',
        2: 'túrós batyu|tepertős pogácsa|sajtos pogácsa|kuglóf|beigli|bejgli|kalács|fonott kalács|kókuszkocka|kókuszgolyó|piskótatekercs|linzer|isler|mézeskalács',
        3: 'mákos rétes|túrós rétes|almás rétes|meggyes rétes|cseresznyés rétes|káposztás rétes|tökös-mákos rétes|bukta|lekváros bukta|túrós bukta|szilvás gombóc|túrógombóc|aranygaluska|máglyarakás|madártej',
        4: 'somlói galuska|rákóczi túrós|dobos torta|eszterházy torta|zserbó|krémes|francia krémes|rigó jancsi|puncsszelet|házi krémes|képviselőfánk|ekler fánk|barackos fánk|szalagos fánk|csörögefánk',
        5: 'tócsni|lapcsánka|mákos guba|diós guba|túrós csusza|káposztás tészta|grízes tészta|mákos tészta|diós tészta|szilvás lekvár|dödölle|gánica|kelt tészta|kifli csücsök|perec|sajtos rúd',
        6: 'sós perec|foszlós kalács|briós|bukta diós|búzás kenyér|rozskenyér|kovászos kenyér|ciabatta magyar|croissant|vaníliás csiga|fahéjas csiga|diós csiga|pizzás csiga|sonkás-sajtos kifli|virsli tésztában|hot dog magyar',
        7: 'burek magyar|gyros pita|lángosburger|töltött lángos|sajtos-tejfölös lángos|fokhagymás lángos|kapros-túrós lepény|tepsis lepény|töki pompos|langalló|kenyérlángos|kemencés lángos|szabolcsi almás|beregi szilvás|szatmári szilvalekváros|piskóta|babapiskóta|mézes krémes|hatlapos|zizi|tejszínes roló|habroló|sajtos tallér|ostya|törökméz|pörkölt mogyoró|kandírozott alma|vattacukor|fagylalt|tölcséres fagyi|puncs fagyi|csoki fagyi|vanília fagyi|túrófagylalt|jégkrém|nyalóka|kockacukor|karamella|grillázs|marcipán|szaloncukor|bonbon|csokoládé mousse|puding|tejbegríz|tejberizs'
      },
      aliases: {
        'langos': 'lángos',
        'kurtoskalacs': 'kürtőskalács',
        'kakaos csiga': 'kakaós csiga',
        'gesztenyepure': 'gesztenyepüré',
        'zserbo': 'zserbó',
        'rigo jancsi': 'rigó jancsi',
        'turogomboc': 'túrógombóc',
        'toki pompos': 'töki pompos',
        'kenyerlangos': 'kenyérlángos'
      }
    },
    {
      id: 'kr_hu_patak_csatorna',
      group: 'magyarorszag',
      topicTag: 'hu_creek_canal',
      prompt: 'Magyar patak, kisfolyó vagy csatorna',
      hint: 'Pl. Sió, Keleti-főcsatorna, Zagyva, Galga, Tápió vagy Rákos-patak',
      person: false,
      wikiHints: ['patak', 'csatorna', 'folyo', 'vizrajz', 'magyarorszag'],
      enWikiHints: [],
      tiers: {
        1: 'Sió|Keleti-főcsatorna|Nyugati-főcsatorna|Zagyva|Rákos-patak|Sajó|Hernád|Bodrog|Zala|Kapos',
        2: 'Galga|Tápió|Kraszna|Túr|Szamos|Ipoly|Répce|Lajta|Marcal|Rába|Pinka|Mura|Dráva|Körös',
        3: 'Hortobágy-Berettyó|Berettyó|Sebes-Körös|Fekete-Körös|Fehér-Körös|Kettős-Körös|Hármas-Körös|Tarna|Eger-patak|Bódva|Gaja|Sárvíz|Nádor-csatorna|Malom-csatorna',
        4: 'Bükkös-patak|Ördög-árok|Sződ-Rákos-patak|Morgó-patak|Kemence-patak|Börzsönyi-patak|Csörsz-árok|Duna–Tisza-csatorna|Ráckevei-Soroksári-Duna|Mosoni-Duna|Szentendrei-Duna|Benta-patak|Kenyérmezői-patak',
        5: 'Által-ér|Cuhai-Bakony-ér|Cuha-patak|Gerence-patak|Torna-patak|Séd-patak|Aszófői-séd|Lovasi-séd|Egervíz-patak|Lesence-patak|Zala-Somogyi-határárok|Fekete-víz|Pécsi-víz|Karasica|Völgységi-patak',
        6: 'Tolnai-Sárvíz|Jaba-patak|Koppány-patak|Baranya-csatorna|Fekete-ér|Csíkvár-patak|Fényes-patak|Hévíz-lefolyó|Keresztúri-árok|Kiskunsági-főcsatorna|Duna-völgyi-főcsatorna|Kurca|Maty-ér|Tiszamenti-csatorna|Száraz-ér|Élővíz-csatorna',
        7: 'Beke-patak|Csömöri-patak|Szilas-patak|Mogyoródi-patak|Csörnyebükk-patak|Aranyhegyi-patak|Barát-patak|Kőér-patak|Pesti-csatorna|Gomba-patak|Szűcsi-patak|Gyöngyös-patak|Bene-patak|Ágasvári-patak|Csóka-patak|Laskó-patak|Kánya-patak|Tardona-patak|Szinva-patak|Hejcő-patak|Bán-patak|Garadna-patak|Hámori-patak|Szerencs-patak|Takta|Belső-Szigetköz-csatorna|Ikva|Arany-patak|Perint-patak|Sorok-patak|Kerka|Kebele|Cserta|Principális-csatorna|Kiskomáromi-csatorna|Dévaványai-csatorna|Kálló-főcsatorna|Szilas-csatorna|Tócó-patak|Kondoros-patak|Kösely|Lónyai-főcsatorna|Belfő-csatorna|Mérges-patak|Csele-patak'
      },
      aliases: {
        'keleti focsatorna': 'Keleti-főcsatorna',
        'nyugati focsatorna': 'Nyugati-főcsatorna',
        'rakos patak': 'Rákos-patak',
        'ordog arok': 'Ördög-árok',
        'altal er': 'Által-ér',
        'kettos koros': 'Kettős-Körös',
        'harmas koros': 'Hármas-Körös',
        'sebes koros': 'Sebes-Körös',
        'fekete koros': 'Fekete-Körös',
        'feher koros': 'Fehér-Körös'
      }
    },
    {
      id: 'kr_hu_varosresz_videk',
      group: 'magyarorszag',
      topicTag: 'hu_district_rural',
      prompt: 'Vidéki magyar városrész vagy településrész',
      hint: 'Pl. Újszeged, Kertváros Pécs, Nádorváros Győr, Liliomtelep vagy Lillafüred',
      person: false,
      wikiHints: ['varosresz', 'telepulesresz', 'kerulet', 'videk', 'magyarorszag'],
      enWikiHints: [],
      tiers: {
        1: 'Lillafüred|Miskolctapolca|Újszeged|Kertváros Pécs|Nádorváros|Gyárváros|Belváros Debrecen|Sóstógyógyfürdő|Alsóváros Szeged|Felsőváros Szeged',
        2: 'Diósgyőr|Görömböly|Hejőcsaba|Avas|Tettye|Mecsekoldal|Uránváros|Rókus|Móraváros|Tarján|Tápé|Szőreg|Kiskundorozsma|Gyula-Városerdő',
        3: 'Győrszentiván|Marcalváros|Adyváros|Révfalu|Sziget Győr|Szabadhegy|Ménfőcsanak|Pinnyéd|Bácsa|Nagyerdő|Tócóskert|Vénkert|Újkert|Sestakert|Homokkert|Józsa',
        4: 'Örökösföld|Jósaváros|Borbánya|Oros|Sóstóhegy|Palotaváros|Víziváros Székesfehérvár|Öreghegy|Maroshegy|Feketehegy|Kisfalud|Börgönd|Csala',
        5: 'Dóczy-város|Csillaghegy vidéke|Kilián|Pereces|Lyukóvölgy|Martinkertváros|Szirma|Szemere|Bőcs-puszta|Szentgyörgyhegy|Tóváros|Öregtó-part|Tóvároskert',
        6: 'Búza tér|Selyemrét|Görögfalu|Meszes|Kovácsszénája|Patacs|Kovácstelep|Hird|Vasas Pécs|Somogy Pécs|Málom|Szentkút|Mecsekszabolcs|Rózsadomb Pécs|Donátus',
        7: 'Bőrfalva|Szentlászló-város|Szőlőskert|Alsóváros Székesfehérvár|Felsőváros Székesfehérvár|Tóváros Székesfehérvár|Sárosd|Ráckeve-Újtelep|Békés-Dánfok|Gyula-Póstelek|Gyulavári|Szanazug|Mályi-tópart|Bánréve-puszta|Cserépfalu-hegy|Eger-Felnémet|Eger-Hajtós|Eger-Lajosváros|Eger-Rácváros|Eger-Almagyar|Szépasszonyvölgy|Sárbogárd-Puszta|Dunaújváros-Római városrész|Dunaújváros-Béke|Dunaújváros-Technikum|Dunaújváros-Pálhalma|Veszprém-Jeruzsálemhegy|Veszprém-Cholnoky|Veszprém-Haszkovó|Veszprém-Kádárta|Veszprém-Gyulafirátót|Veszprém-Dózsaváros|Kaposvár-Toponár|Kaposvár-Töröcske|Kaposvár-Kaposfüred|Kaposvár-Cser|Kaposvár-Donner|Zalaegerszeg-Gébárt|Zalaegerszeg-Landorhegy|Zalaegerszeg-Kertváros|Zalaegerszeg-Ola|Zalaegerszeg-Pózva|Zalaegerszeg-Besenyő'
      },
      aliases: {
        'ujszeged': 'Újszeged',
        'diósgyor': 'Diósgyőr',
        'sosto': 'Sóstógyógyfürdő',
        'szepasszonyvolgy': 'Szépasszonyvölgy',
        'uranvaros': 'Uránváros',
        'nadorvaros': 'Nádorváros',
        'nagyerdő': 'Nagyerdő'
      }
    },
    {
      id: 'kr_hu_sztori_esemeny',
      group: 'magyarorszag',
      topicTag: 'hu_modern_event',
      prompt: 'Magyar történelmi évforduló, törvény vagy nevezetes esemény',
      hint: 'Pl. Aranybulla, kiegyezés, 1848. március 15., 1956-os forradalom vagy EU-csatlakozás',
      person: false,
      wikiHints: ['esemeny', 'evfordulo', 'torveny', 'szerzodes', 'tortenelem'],
      enWikiHints: [],
      tiers: {
        1: 'Honfoglalás|Államalapítás|Aranybulla|1848–49-es forradalom és szabadságharc|Kiegyezés|Trianoni békeszerződés|1956-os forradalom|Rendszerváltás|Európai Uniós csatlakozás',
        2: 'Tatárjárás|Mohácsi vész|Buda 1541-es elfoglalása|Buda 1686-os visszafoglalása|Rákóczi-szabadságharc|Reformkor|Millenniumi ünnepségek|Őszirózsás forradalom|Tanácsköztársaság|Páneurópai piknik',
        3: 'NATO-csatlakozás|Schengeni csatlakozás|Szatmári béke|Vasvári béke|Karlócai béke|Pozsareváci béke|Bécsi béke|Áprilisi törvények|Március 15.|Aradi vértanúk kivégzése|Batthyány Lajos kivégzése',
        4: 'Várnai keresztes hadjárat|Dózsa György-féle parasztfelkelés|Wesselényi-összeesküvés|Bocskai-szabadságharc|Bethlen Gábor hadjáratai|Mária Terézia megkoronázása|II. József reformjai|Martinovics-összeesküvés|Széchenyi István Hitel megjelenése|Lánchíd felavatása',
        5: 'Földalatti vasút megnyitása|Parlament építésének befejezése|Klebelsberg Kunó iskolareformja|Gödöllői cserkész világtalálkozó|Horthy Miklós kormányzóvá választása|Bécsi döntések|Magyarország német megszállása|Fegyverszüneti egyezmény 1945|Forint bevezetése 1946|Köztársaság kikiáltása 1946',
        6: 'Nagy Imre újratemetése|Szovjet csapatok kivonása|Varsói Szerződés felbomlása|Bős–nagymarosi vízlépcső vita|Expo 1996 visszavonása|Személyi jövedelemadó bevezetése|Taxisblokád|Kárpótlási törvény|Alkotmánybíróság felállítása|Magyarország Alaptörvénye',
        7: 'Szent István törvénykönyvei|Szent László törvényei|Könyves Kálmán boszorkánytörvénye|Pragmatica Sanctio|Ratio Educationis|Urbarialis szabályozás|Toleranciarendelet|Jobbágyfelszabadítás|Függetlenségi nyilatkozat 1849|Párizsi békeszerződés 1947|Első bécsi döntés|Második bécsi döntés|Kassai bombázás|Don-kanyari áttörés|Nyilas hatalomátvétel|Május 1. felvonulások|Gulyáskommunizmus|Új gazdasági mechanizmus|Kádár-korszak|Magyar Nemzeti Bank megalapítása|Pesti Hírlap első száma|Magyar Tudományos Akadémia megalapítása|Szózat megírása|Himnusz megírása|Nemzeti dal elszavalása|Vérszerződés|Pusztaszeri gyűlés|Visegrádi királytalálkozó|Visegrádi Együttműködés megalakulása|Békés-csaba 1956|Miskolci sortűz|Mosonmagyaróvári sortűz|Salgótarjáni sortűz|Kossuth téri sortűz|Rádió ostroma|Corvin köz harcai|Szabad Európa Rádió adásai|Magyar Televízió indulása|Magyar Rádió indulása|Szent Korona hazatérése 1978|Farkas Bertalan űrrepülése'
      },
      aliases: {
        'aranybulla': 'Aranybulla',
        'kiegyezes': 'Kiegyezés',
        'trianon': 'Trianoni békeszerződés',
        'eu csatlakozas': 'Európai Uniós csatlakozás',
        'nato csatlakozas': 'NATO-csatlakozás',
        '1956': '1956-os forradalom',
        '1848': '1848–49-es forradalom és szabadságharc',
        'taxisblokad': 'Taxisblokád',
        'paneuropai piknik': 'Páneurópai piknik',
        'szent korona hazaterese': 'Szent Korona hazatérése 1978'
      }
    }
  );
})(typeof window !== 'undefined' ? window : globalThis);
