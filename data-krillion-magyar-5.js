window.MEDDIG_CATEGORIES = window.MEDDIG_CATEGORIES || [];
window.MEDDIG_CATEGORIES.push(
  {
    id: 'kr3_hu_magyar_orvos_tudos',
    group: 'magyarorszag',
    topicTag: 'Tudomány',
    prompt: 'Híres magyar orvos, biológus vagy kutató',
    hint: 'Pl. Semmelweis Ignác, Karikó Katalin, Szent-Györgyi Albert',
    person: true,
    wikiHints: [
      'A magyar orvosok és biológusok között több Nobel-díjas és világszerte elismert kutató is található.',
      'A XIX. században az anyák megmentőjeként ismert orvos vezette be a klórmeszes kézmosást.',
      'A C-vitamin izolálása és az mRNS-alapú vakcinák kifejlesztése is magyar kutatók nevéhez fűződik.',
      'Gondolj anatómusokra, pszichológusokra, bakteriológusokra és korszakalkotó orvosi intézetek alapítóira!'
    ],
    enWikiHints: [
      'Hungarian physicians, biologists, and medical researchers.',
      'Includes Nobel laureates like Albert Szent-Györgyi and Katalin Karikó.',
      'Also covers Ignaz Semmelweis and famous anatomists or psychologists.'
    ],
    tiers: {
      1: 'Semmelweis Ignác|Karikó Katalin|Szent-Györgyi Albert|Béres József|Bárány Róbert|Békésy György|Selye János|Korányi Sándor|Entz Géza|Bugát Pál',
      2: 'Huzella Tivadar|Hőgyes Endre|Balassa János|Markusovszky Lajos|Krompecher Ödön|Jendrassik Ernő|Than Károly|Lenhossék Mihály|Apáthy István|Grastyán Endre',
      3: 'Körösy József|Hargittai István|Freund Tamás|Roska Botond|Lajtha Lajos|Fekete Lajos|Schaffer Károly|Szentágothai János|Lissák Kálmán|Rusznyák István',
      4: 'Hermann Ottó|Klein György|Gergely János|Farkas Gábor|Fodor Gábor|Straub F. Brunó|Závodszky Péter|Sipos Mihály|Bíró Ferenc|Hámori József',
      5: 'Kulin György|Tóth Imre|Vizi E. Szilveszter|Mészáros János|Bárány István|Kovács Arisztid|Törő Imre|Kádár Anna|Dobozy Attila|Tulassay Zsolt',
      6: 'Rácz István|Szabó Gábor|Váradi András|Palkovits Miklós|Kunos György|Nusser Zoltán|Buzsáki György|Fonyó Attila|Réthelyi Miklós|Sótonyi Péter',
      7: 'Lázár Gyula|Dömötör Teréz|Hunyady László|Spät András|Tigyi József|Pucsok József|Csaba György|Török Béla|Báthori Gábor|Kollai Márk'
    }
  },
  {
    id: 'kr3_hu_magyar_matematikus_fizikus',
    group: 'magyarorszag',
    topicTag: 'Tudomány',
    prompt: 'Híres magyar matematikus, fizikus vagy kémikus',
    hint: 'Pl. Neumann János, Teller Ede, Bolyai János',
    person: true,
    wikiHints: [
      'A marslakóknak nevezett magyar tudósgeneráció a XX. századi fizika és matematika egyik legnagyobb hatású csoportja volt.',
      'A nem-euklideszi geometria, a modern számítógép-architektúra és a hidrogénbomba is magyar tudósokhoz köthető.',
      'Kémiai Nobel-díjasok és a gráfelmélet legendás alakjai is helyet kaptak a kategóriában.',
      'Gondolj algebraistákra, atomfizikusokra, asztrofizikusokra és fizikai kémikusokra!'
    ],
    enWikiHints: [
      'Famous Hungarian mathematicians, physicists, and chemists.',
      'Includes John von Neumann, Edward Teller, Paul Erdős, and János Bolyai.',
      'Covers the so-called Martians group and Nobel laureates.'
    ],
    tiers: {
      1: 'Neumann János|Teller Ede|Bolyai János|Erdős Pál|Wigner Jenő|Szilárd Leó|Eötvös Loránd|Hevesy György|Oláh György|Kármán Tódor',
      2: 'Bolyai Farkas|Jedlik Ányos|Pólya György|Riesz Frigyes|Kőnig Dénes|Fejér Lipót|Haar Alfréd|Zsigmondy Richárd|Krausz Ferenc|Gábor Dénes',
      3: 'Bay Zoltán|Lánczos Kornél|Simonyi Károly|Marx György|Lovász László|Szemerédi Endre|Lax Péter|Rényi Alfréd|Turán Pál|Bollobás Béla',
      4: 'Kalmár László|Péter Rózsa|Sós Vera|Tardos Éva|Babai László|Bárány Imre|Füredi Zoltán|Frank András|Katona Gyula|Simonovits Miklós',
      5: 'Vicsek Tamás|Barabási Albert-László|Csermely Péter|Hargittai Magdolna|Szász Domokos|Kovács Ilona|Benczúr András|Gács Péter|Körner János|Csiszár Imre',
      6: 'Vekerdi László|Pach János|Laczkovich Miklós|Komlós János|Ajtai Miklós|Beck József|Ruzsa Imre|Sárközy András|Pintz János|Halász Gábor',
      7: 'Bátkai András|Frenkel Andor|Győrfi László|Hadházy Gábor|Kálmán Rudolf|Lénárd Fülöp|Mikusiński Jan|Szigeti Ferenc|Tóth Gábor|Vesztergombi Katalin'
    }
  },
  {
    id: 'kr3_hu_magyar_mernok_feltalalo',
    group: 'magyarorszag',
    topicTag: 'Tudomány',
    prompt: 'Híres magyar mérnök, feltaláló vagy konstruktőr',
    hint: 'Pl. Rubik Ernő, Puskás Tivadar, Bánki Donát',
    person: true,
    wikiHints: [
      'A magyar mérnökök és feltalálók a golyóstolltól a bűvös kockán át a transzformátorig rengeteg mindent alkottak.',
      'A karburátor, a telefonközpont, a dinamó és a helikopter fejlesztésében is meghatározó szerepük volt.',
      'A XX. századi autógyártás és repülőgép-tervezés több híres konstruktőre is Magyarországról indult.',
      'Gondolj hídépítőkre, vasútmérnökökre, informatikusokra és fényképészeti találmányok alkotóira!'
    ],
    enWikiHints: [
      'Famous Hungarian engineers, inventors, and designers.',
      'Includes Ernő Rubik, Tivadar Puskás, László Bíró, and Donát Bánki.',
      'Covers automotive pioneers, aviation designers, and electrical engineers.'
    ],
    tiers: {
      1: 'Rubik Ernő|Puskás Tivadar|Bánki Donát|Bíró László József|Kandó Kálmán|Irinyi János|Déri Miksa|Bláthy Ottó Titusz|Zipernowsky Károly|Csonka János',
      2: 'Galgóczy Árpád|Galamb József|Barényi Béla|Asbóth Oszkár|Pavlics Ferenc|Farkas Bertalan|Fonó Albert|Goldmark Péter Károly|Kemény János|Gábor Dénes',
      3: 'Járay Pál|Petzval József|Mihály Dénes|Tihanyi Kálmán|Schwarz Dávid|Hell Miksa|Segner János András|Kempelen Farkas|Magyar Elemér|Károlyi Ferenc',
      4: 'Farkas Ferenc|Heller László|Forgó László|Bánáti János|Csermely Zoltán|Kármán Tódor|Puskás Ferenc mérnök|Szentkirályi Zsigmond|Szabó József|Zsolnay Vilmos',
      5: 'Bódogh János|Kovács Gábor|Körner József|Láng László|Márkus Sándor|Rátz László|Székely Árpád|Tarján Rezső|Vásárhelyi Pál|Zielinski Szilárd',
      6: 'Fehér László|Hajnóczi Gyula|Kelemen János|Lengyel József|Mátrai Gyula|Nádas Péter mérnök|Páll Gábor|Sávolt Kálmán|Szőke Béla|Tóth Lajos',
      7: 'Bátori György|Csécsy Imre|Darányi Ignác mérnök|Farkas Gyula|Havas Jenő|Kálmán György|Lónyai Menyhért mérnök|Mészáros Béla|Péterfy Jenő|Szigeti György'
    }
  },
  {
    id: 'kr3_hu_magyar_tortenesz_regesz',
    group: 'magyarorszag',
    topicTag: 'Tudomány',
    prompt: 'Híres magyar történész, néprajzkutató vagy régész',
    hint: 'Pl. Hermann Ottó, Bálint Csanád',
    person: true,
    wikiHints: [
      'A magyar múlt, a honfoglalás, a néprajz és a Kárpát-medence régészetének kutatói tartoznak ide.',
      'A XIX. és XX. századi történetírás óriásai hatalmas forráskiadványokat és monográfiákat hoztak létre.',
      'A magyar népzene és népszokások gyűjtői között több kiemelkedő etnográfus is szerepel.',
      'Gondolj ókortörténészekre, középkorkutatókra, várkutatókra és múzeumalapítókra!'
    ],
    enWikiHints: [
      'Famous Hungarian historians, ethnographers, and archaeologists.',
      'Covers researchers of the Hungarian conquest, folklore, and medieval history.',
      'Includes figures like Gyula László, Csanád Bálint, and Domokos Kosáry.'
    ],
    tiers: {
      1: 'László Gyula|Bálint Csanád|Kosáry Domokos|Székfű Gyula|Hóman Bálint|Romsics Ignác|Vékony Gábor|Fodor István|Bóna István|Engel Pál',
      2: 'Marczali Henrik|Pauler Gyula|Kovács Kálmán|Klaniczay Gábor|Glatz Ferenc|Dienes István|Makk Ferenc|Kristó Gyula|Györffy György|Benda Kálmán',
      3: 'Kallós Zoltán|Lajtha László|Ortútay Gyula|Bálint Sándor|Dömötör Tekla|Kósa László|Paládi-Kovács Attila|Fél Edit|Hofer Tamás|Szabó István történész',
      4: 'Alföldi András|Mócsy András|Fitz Jenő|Gabler Dénes|Tóth Endre|Kovács Tibor|Raczky Pál|Kalicz Nándor|Bánffy Eszter|Visy Zsolt',
      5: 'Kubinyi András|Fügedi Erik|Mályusz Elemér|Szűcs Jenő|Pach Zsigmond Pál|Ránki György|Berend T. Iván|Hanák Péter|Niederhauser Emil|Ormos Mária',
      6: 'Ágoston Gábor|Fodor Pál|Dávid Géza|Szakály Ferenc|Hegyi Klára|R. Várkonyi Ágnes|Barta Gábor|Katus László|Gergely András|Pölöskei Ferenc',
      7: 'Bónis György|Ecsedy Ildikó|Erdei Ferenc|Gunda Béla|Kovács László|Lükő Gábor|Makkai László|Szabó T. Attila|Tálasi István|Ujvári Zoltán'
    }
  },
  {
    id: 'kr3_hu_magyar_nyelvesz_pedagogus',
    group: 'magyarorszag',
    topicTag: 'Tudomány',
    prompt: 'Híres magyar nyelvész, lexikoníró vagy pedagógus',
    hint: 'Pl. Kazinczy Ferenc, Apáczai Csere János',
    person: true,
    wikiHints: [
      'A nyelvújítás vezéralakjai, a magyar helyesírás megteremtői és az első enciklopédiák szerzői szerepelnek itt.',
      'A finnugor nyelvrokonság és a magyar szótárirodalom úttörői is fontos részei a kategóriának.',
      'A híres iskolateremtő pedagógusok, tanárok és neveléstudósok nevei is jól ismertek a közoktatásból.',
      'Gondolj a Magyar Encyclopaedia, a Révai-lexikon és a modern nyelvhelyességi műsorok alkotóira!'
    ],
    enWikiHints: [
      'Famous Hungarian linguists, lexicographers, and educators.',
      'Includes Ferenc Kazinczy, János Apáczai Csere, and Albert Szenci Molnár.',
      'Covers language reformers, dictionary makers, and famous teachers.'
    ],
    tiers: {
      1: 'Kazinczy Ferenc|Apáczai Csere János|Szenci Molnár Albert|Grétsy László|Lőrincze Lajos|Révai Miklós|Sajnovics János|Gyarmathi Sámuel|Czuczor Gergely|Fogarasi János',
      2: 'Kresznerics Ferenc|Verseghy Ferenc|Dugonics András|Rátz László|Öveges József|Karácsony Sándor|Németh László pedagógus|Brunszvik Teréz|Trefort Ágoston|Klebelsberg Kuno',
      3: 'Kassai József|Budenz József|Hunfalvy Pál|Simonyi Zsigmond|Szinnyei József|Gombocz Zoltán|Melich János|Bárczi Géza|Pais Dezső|Benkő Loránd',
      4: 'Pálos István|Kiefer Ferenc|Nádasdy Ádám|Kálmán László|Pléh Csaba|Búzás László|Szathmári István|Rácz Endre|Tompa József|Fábián Pál',
      5: 'Deme László|Imre Samu|Kiss Lajos|Lőrinczy Éva|Mikesy Sándor|Kázmér Miklós|Országh László|Halász Előd|Gáldi László|Báti László',
      6: 'Kardos Tibor|Szauder József|Horváth János|Tarnai Andor|Klaniczay Tibor|Dávidházi Péter|Zemplényi Ferenc|Kenyeres Zoltán|Bényei Miklós|Fónagy Iván',
      7: 'Cseresnyési László|E. Abaffy Erzsébet|Gergelyné Békésy Anna|Hegedűs Attila|Juhász József|Kassai Ilona|Kováts Dániel|Nádor Orsolya|Papp Ferenc|Sipos Lajos'
    }
  },
  {
    id: 'kr3_hu_magyar_egyetemi_kar',
    group: 'magyarorszag',
    topicTag: 'Oktatás',
    prompt: 'Magyarországi egyetemi kar, campus vagy szakkollégium',
    hint: 'Pl. BME Villamosmérnöki Kar, ELTE BTK',
    person: false,
    wikiHints: [
      'A budapesti és vidéki nagy egyetemek karaiból, campusaiból és híres szakkollégiumaiból válogathatsz.',
      'Rövidítések és teljes nevek is előfordulnak, például a bölcsész-, jogi-, orvosi vagy műszaki karok.',
      'A Bibó István, a Rajk László és az Eötvös József Collegium is legendás magyar szakkollégium.',
      'Gondolj az ELTE, BME, BCE, SOTE, PTE, SZTE és DE legismertebb egységeire!'
    ],
    enWikiHints: [
      'Hungarian university faculties, campuses, and colleges for advanced studies.',
      'Includes BME VIK, ELTE BTK, Semmelweis ÁOK, and Eötvös Collegium.',
      'Covers institutions in Budapest, Szeged, Pécs, Debrecen, and Győr.'
    ],
    tiers: {
      1: 'ELTE BTK|BME Villamosmérnöki Kar|ELTE ÁJK|ELTE TTK|Eötvös József Collegium|Bibó István Szakkollégium|Rajk László Szakkollégium|Semmelweis ÁOK|Corvinus Gazdálkodástudományi Kar|BME Építészmérnöki Kar',
      2: 'ELTE IK|BME Gépészmérnöki Kar|BME Vegyészmérnöki Kar|BME Építőmérnöki Kar|ELTE TÁTK|ELTE PPK|Semmelweis FOK|Semmelweis GYTK|PTE ÁJK|SZTE ÁOK',
      3: 'SZTE TTIK|SZTE BTK|DE ÁOK|DE BTK|DE TTK|PTE BTK|PTE ÁOK|PTE MIK|ME Gépészmérnöki Kar|SZE Járműmérnöki Kar',
      4: 'Ludovika Campus|Lágymányosi Campus|Múzeum körúti campus|Trefort-kert|Szent István Campus|Keszthelyi Campus|Georgikon Kar|Károly Gáspár ÁJK|PPKE ITK|PPKE BTK',
      5: 'Bolyai Kollégium|Heller Farkas Szakkollégium|EVK Szakkollégium|Györffy István Szakkollégium|Móra Ferenc Szakkollégium|Károlyi Mihály Kollégium|Rózsadombi Szakkollégium|Szent Ignác Szakkollégium|Wekerle Sándor Szakkollégium|Bethlen Gábor Kollégium',
      6: 'BME GTK|BME KJK|BME TTK|ELTE BGGYK|ELTE GTK|ELTE TÓK|NKE ÁNTK|NKE HHK|NKE RTK|MATE Műszaki Intézet',
      7: 'BGE KK|BGE PSZK|BGE KVIK|KRE BTK|KRE HTK|ME ÁJK|ME BTK|ME GTK|PE Mérnöki Kar|NYE Campus'
    }
  },
  {
    id: 'kr3_hu_magyar_szakkepzes_intezmeny',
    group: 'magyarorszag',
    topicTag: 'Oktatás',
    prompt: 'Magyarországi zeneiskola, művészeti iskola vagy akadémia',
    hint: 'Pl. Zeneakadémia, MOME, Képzőművészeti Egyetem',
    person: false,
    wikiHints: [
      'A magyar zenei, képzőművészeti, színházi, tánc- és iparművészeti felsőoktatás és képzés helyszínei.',
      'Liszt Ferenc, Moholy-Nagy László és Bartók Béla nevét több patinás intézmény is viseli.',
      'A konzervatóriumok, művészeti szakgimnáziumok és alkotótelepek is ide tartoznak.',
      'Gondolj budapesti és vidéki zeneiskolákra, táncművészeti és filmes akadémiákra!'
    ],
    enWikiHints: [
      'Hungarian music schools, art schools, conservatories, and academies.',
      'Includes the Liszt Academy (Zeneakadémia), MOME, and Hungarian University of Fine Arts.',
      'Also covers film, dance, and theatre academies.'
    ],
    tiers: {
      1: 'Zeneakadémia|MOME|Magyar Képzőművészeti Egyetem|Színház- és Filmművészeti Egyetem|Magyar Táncművészeti Egyetem|Bartók Béla Konzervatórium|Kodály Intézet|Tóth Aladár Zeneiskola|Kisképző|Budaörsi Zeneiskola',
      2: 'Liszt Ferenc Zeneművészeti Egyetem|Moholy-Nagy Művészeti Egyetem|Kodály Zoltán Magyar Kórusiskola|Kőbányai Zenei Stúdió|Richter János Konzervatórium|Farkas Ferenc Zeneiskola|Weiner Leó Zeneiskola|Hubay Jenő Zeneiskola|Pécsi Művészeti Gimnázium|Szegedi Tudományegyetem Bartók Béla Művészeti Kar',
      3: 'Debreceni Egyetem Zeneművészeti Kar|Miskolci Egyetem Bartók Béla Zeneművészeti Kar|Győri Tánc- és Képzőművészeti Iskola|Kaposvári Művészeti Kar|METU Művészeti Kar|EKE Vizuális Művészeti Intézet|Nádor Terem Zeneiskola|Erkel Ferenc Zeneiskola|Gárdonyi Zoltán Zeneiskola|Váczi Gyula Zeneiskola',
      4: 'Balassi Bálint Zeneiskola|Ceglédi Zeneiskola|Kiskunhalasi Zeneiskola|Szent István Király Zeneművészeti Szakgimnázium|Bánffy György Zeneiskola|Lajtha László Zeneiskola|Járdányi Pál Zeneiskola|Dohnányi Ernő Zeneiskola|Bárdos Lajos Zeneiskola|Goldmark Károly Zeneiskola',
      5: 'Nyíregyházi Művészeti Szakgimnázium|Békéscsabai Bartók Béla Zeneiskola|Veszprémi Csermák Antal Zeneiskola|Zalaegerszegi Pálóczi Horváth Ádám Zeneiskola|Soproni Horváth József Zeneiskola|Szombathelyi Művészeti Szakgimnázium|Esztergomi Zsolt Nándor Zeneiskola|Szentendrei Vujicsics Tihamér Zeneiskola|Gödöllői Frederic Chopin Zeneiskola|Kaposvári Liszt Ferenc Zeneiskola',
      6: 'Kecskeméti M. Bodon Pál Zeneiskola|Salgótarjáni Váczi Gyula Zeneiskola|Tatabányai Erkel Ferenc Zeneiskola|Székesfehérvári Hermann László Zeneiskola|Dunaújvárosi Sándor Frigyes Zeneiskola|Baja Liszt Ferenc Zeneiskola|Gyulai Erkel Ferenc Zeneiskola|Hódmezővásárhelyi Péczely Attila Zeneiskola|Makói Bartók Béla Zeneiskola|Siófoki Zeneiskola',
      7: 'Ajkai Zeneiskola|Balatonfüredi Zeneiskola|Keszthelyi Festetics György Zeneiskola|Nagykanizsai Farkas Ferenc Zeneiskola|Pápai Bartók Béla Zeneiskola|Sárvári Koncz János Zeneiskola|Kőszegi Zeneiskola|Mosonmagyaróvári Zeneiskola|Tatai Menner Bernát Zeneiskola|Váci Bartók-Pikéthy Zeneiskola'
    }
  },
  {
    id: 'kr3_hu_magyar_dijas_elismeres',
    group: 'magyarorszag',
    topicTag: 'Kultúra',
    prompt: 'Magyar állami díj, kitüntetés vagy művészeti elismerés',
    hint: 'Pl. Kossuth-díj, Jászai Mari-díj, Prima Primissima',
    person: false,
    wikiHints: [
      'A magyar kultúra, tudomány, sport és közélet legmagasabb rangú állami és civil elismerései.',
      'Több díjat híres művészekről, zeneszerzőkről, írókról vagy tudósokról neveztek el.',
      'A Kossuth- és Széchenyi-díj mellett a színészek, zenészek, filmesek és építészek is külön díjakat kapnak.',
      'Gondolj érdemrendekre, emlékérmekre, irodalmi díjakra és a Nemzet Művésze címre!'
    ],
    enWikiHints: [
      'Hungarian state awards, decorations, and artistic honors.',
      'Includes the Kossuth Prize, Széchenyi Prize, and Jászai Mari Award.',
      'Covers literary, musical, architectural, and civic awards.'
    ],
    tiers: {
      1: 'Kossuth-díj|Széchenyi-díj|Jászai Mari-díj|Prima Primissima díj|Magyar Érdemrend|József Attila-díj|Liszt Ferenc-díj|Erkel Ferenc-díj|Munkácsy Mihály-díj|Ybl Miklós-díj',
      2: 'Balázs Béla-díj|Kossuth-nagydíj|Nemzet Színésze|Nemzet Művésze|Nemzet Sportolója|Magyar Örökség díj|Kiváló Művész|Érdemes Művész|Magyar Szabadságért díj|Pro Urbe Budapest',
      3: 'Bolyai János alkotói díj|Március 15. díj|Baumgarten-díj|Babérkoszorú díj|Márai Sándor-díj|Déry Tibor-díj|Radnóti-díj|Weöres Sándor-díj|Németh László-díj|Herczeg Ferenc-díj',
      4: 'Harangozó Gyula-díj|Bartók–Pásztory-díj|Szép Ernő-jutalom|Gábor Miklós-díj|Domján Edit-díj|Ruttkai Éva-emlékdíj|Soós Imre-díj|Gobbi Hilda-díj|Városmajori Szemle díj|Aase-díj',
      5: 'Bessenyei György-díj|Táncsics Mihály-díj|Pulitzer-emlékdíj|Rátz Tanár Úr Életműdíj|Pázmány Péter-díj|Eötvös Loránd-díj|Gábor Dénes-díj|Jedlik Ányos-díj|Bánki Donát-díj|Kandó Kálmán-díj',
      6: 'Szent-Györgyi Albert-díj|Batthyány-Strattmann László-díj|Apáczai Csere János-díj|Németh G. Béla-díj|Toldy Ferenc-díj|Kölcsey Ferenc-díj|Csokonai Vitéz Mihály-díj|Arany János-díj|Tóth Árpád-díj|Kassák Lajos-díj',
      7: 'Bálint András-díj|Baló György-díj|Bátori Ferenc-díj|Beke Kata-díj|Bölöni György-díj|Csengery Antal-díj|Fehér Rózsa-díj|Gerevich Aladár-érem|Kállai Ferenc-életműdíj|Magyar Köztársasági Érdemrend'
    }
  },
  {
    id: 'kr3_hu_magyar_online_portal',
    group: 'magyarorszag',
    topicTag: 'Média',
    prompt: 'Ismert magyar hírportál, weboldal vagy online magazin',
    hint: 'Pl. Telex, Index, 24.hu, Port.hu',
    person: false,
    wikiHints: [
      'A magyar internet legismertebb hírportáljai, gazdasági oldalai, életmód-magazinjai és közösségi platformjai.',
      'A sport, a kultúra, a tech és a receptek világának is megvannak a meghatározó hazai weboldalai.',
      'Gondolj régebbi és újabb portálokra, oknyomozó oldalakra, apróhirdetési és időjárási webhelyekre!',
      'Akár a napi híreket, akár a filmprogramot vagy a használtautó-hirdetéseket keresed, mindnek van hazai oldala.'
    ],
    enWikiHints: [
      'Well-known Hungarian news portals, websites, and online magazines.',
      'Includes Telex, Index, 24.hu, 444, Portfolio, and Port.hu.',
      'Covers tech, lifestyle, sports, weather, and recipe sites.'
    ],
    tiers: {
      1: 'Telex|Index|24.hu|444|Origo|HVG|Port.hu|Nemzeti Sport Online|Portfolio|Mandiner',
      2: 'Magyar Nemzet Online|Magyar Hang|Válasz Online|Átlátszó|Direkt36|Pénzcentrum|Napi.hu|Világgazdaság|Mfor|G7',
      3: 'HWSW|Prohardver|ITcafe|Player.hu|IGN Hungary|GS|PC Guru|Nosalty|Mindmegette|Femina',
      4: 'Wmn|Nlc|Cosmopolitan.hu|Marieclaire.hu|Elle.hu|Dívány|Joy.hu|Kiskegyed.hu|Blikk.hu|Borsonline',
      5: 'Időkép|Köpönyeg|Met.hu|Jófogás|Használtautó.hu|Ingatlan.com|Vatera|Árukereső|Jegy.hu|Moly.hu',
      6: 'Totalcar|Vezess.hu|Autónavigátor|Player|Refresher|Noizz|Szeretlek Magyarország|CsodalatosMagyarorszag|Turistamagazin|We Love Budapest',
      7: 'Qubit|Élet és Tudomány Online|Mérce|Kreatív|Média1|Sorozatjunkie|Filmtekercs|Kultúra.hu|Literatura.hu|Librarius'
    }
  },
  {
    id: 'kr3_hu_magyar_podcast_csatorna',
    group: 'magyarorszag',
    topicTag: 'Média',
    prompt: 'Ismert magyar podcast, YouTube-műsor vagy rádióműsor',
    hint: 'Pl. Friderikusz Podcast, Balázsék, Borízű hang',
    person: false,
    wikiHints: [
      'A magyar rádiózás klasszikus és modern műsorai mellett a legnépszerűbb podcastok és YouTube-csatornák is ide tartoznak.',
      'Közéleti beszélgetések, humoros reggeli műsorok, bűnügyi, filmes és tudományos csatornák egyaránt szerepelnek.',
      'Gondolj a Rádió 1, a Retro Rádió, a 444, a Telex vagy a független podcasterek műsoraira!',
      'A videós beszélgetések és a tematikus audio-műsorok egyre nagyobb közönséget érnek el itthon.'
    ],
    enWikiHints: [
      'Popular Hungarian podcasts, YouTube shows, and radio programs.',
      'Includes Friderikusz Podcast, Balázsék, Borízű hang, and Partizán.',
      'Covers comedy, current affairs, history, and science shows.'
    ],
    tiers: {
      1: 'Friderikusz Podcast|Balázsék|Borízű hang|Partizán|Bochkor|Kabaré Csütörtök|Telex Podcast|HVG Podcast|Önkényes Mérvadó|Jólvanezígy',
      2: 'Kötöttfogás|Háromharmad|Kultúrtáj|Puzsér Róbert műsorai|Siófoki Reggel|Reggeli Expressz|Kékfény Podcast|Történelmi Kalandozások|Kíváncsi Fáncsi|Fülke',
      3: 'Hihetetlen Történelem|Zsebrádió|Képmás Podcast|Wmn Podcast|Beszéljünk róla|Egyszerűen Csodás|Városok és Emberek|Duma Aktuál|Szellemesek|Névjegy',
      4: 'Tech2|Anonim|Magyarósi Csaba vlog|Pamkutya|TheVR|Nessaj|Unfield|Dancsó Péter|JustVidman|Radics Peti',
      5: 'Kerekasztal|G7 Podcast|Portfolio Checklist|Mfor Podcast|Reakció|Konkord|Alapjárat|Totalcar Podcast|Filmbuzi|Filmvilág Podcast',
      6: 'Konyhanyelv|Szabadfogás|Heti Válasz Podcast|Válasz Online Podcast|Kreatív Podcast|Média1 Podcast|Sportrádió Reggel|Gólvonal|Mindenki Képes Rá|Tudomány és Technika',
      7: 'Bűnügyi Akták|Külföldön Élni|Kriptofalka|Pénzügyileg Okosan|Kávészünet|Közös Nevező|Mindenható|Nemzeti Sport Podcast|Színházi Esték|Zene és Lélek'
    }
  },
  {
    id: 'kr3_hu_magyar_sorozat_szereplo',
    group: 'magyarorszag',
    topicTag: 'Média',
    prompt: 'Magyar tévésorozat vagy film ismert szereplője',
    hint: 'Pl. Taki bácsi, Vágási Feri, Gábor Zsazsa',
    person: false,
    wikiHints: [
      'A Szomszédok, a Barátok közt, a Mi kis falunk, a Linda vagy a Kémjátszma felejthetetlen alakjai.',
      'A magyar rajzfilmek és klasszikus filmvígjátékok ikonikus karakterei is ide tartoznak.',
      'Gondolj a Gazdagréti lakótelep, a Mátyás király tér vagy Pajkaszeg lakóira!',
      'Sok szereplő szállóigévé vált mondatai és jellegzetes szokásai miatt maradt emlékezetes.'
    ],
    enWikiHints: [
      'Famous characters from Hungarian TV series and films.',
      'Includes Taki bácsi, Vágási Feri, Berényi Miklós, and Pajkaszeg residents.',
      'Also covers classic comedy and animated characters.'
    ],
    tiers: {
      1: 'Taki bácsi|Vágási Feri|Berényi Miklós|Bartha Zsolt|Kertész Vilmos|Magdi anyus|Jankovics Mária|Pajkaszegi polgármester|Stoki|Linda',
      2: 'Mágenheim Ádám|Mágenheim Julcsi|Vágási Jutka|Sümeghy Oszkár|Lenke néni|Alma|Gábor Gábor|Oli úr|Miksa bácsi|Kertész Géza',
      3: 'Berényi András|Berényi Klaudia|Novák László|Szentmihályi Zsófi|Hoffer Józsi|Fekete Aliz|Dr. Balogh Nóra|Pásztor Károly|Teca|Gyuri',
      4: 'Károly bácsi|Szifon|Baki|Nelli|Zsuzsa|Mézga Géza|Mézga Paula|Mézga Kriszta|Mézga Aladár|Maffia',
      5: 'Dr. Bubó|Ursula|Füles|Vuk|Karak|Kag|Tás|Pitypang|Süsü|Királyfi',
      6: 'Kukori|Kotkoda|Pom Pom|Picur|Gombóc Artúr|Mirr-Murr|Oriza Triznyák|A nagy ho-ho-horgász|Főkukac|Sebaj Tóbiás',
      7: 'Tévémaci|Mazsola|Tádé|Manócska|Marék Veronika Kippkopp|Bóbita|Mekk Elek|Frakk|Lukrécia|Szerénke'
    }
  },
  {
    id: 'kr3_hu_magyar_reklam_szlogen',
    group: 'magyarorszag',
    topicTag: 'Média',
    prompt: 'Ismert magyar reklámszlogen, márkaarc vagy kampány',
    hint: 'Pl. „Mi vagyunk a...”, Sport szelet, Piros Arany',
    person: false,
    wikiHints: [
      'A legendás magyar tévéreklámok, ikonikus márkanevek és szinte mindenki által ismert szlogenek.',
      'A rendszerváltás előtti és utáni reklámtörténet emlékezetes figurái és termékei is itt vannak.',
      'Gondolj élelmiszerekre, bankokra, biztosítókra, tisztítószerekre és áruházláncokra!',
      'A nosztalgikus retró reklámok és a mai nagy kampányok egyaránt részei a magyar popkultúrának.'
    ],
    enWikiHints: [
      'Famous Hungarian advertising slogans, brand mascots, and campaigns.',
      'Includes Sport szelet, Piros Arany, Túró Rudi, and iconic TV ads.',
      'Covers both retro socialist-era and modern Hungarian campaigns.'
    ],
    tiers: {
      1: 'Sport szelet|Piros Arany|Erős Pista|Túró Rudi|Balaton szelet|Traubisoda|Márka üdítő|Bambi|Pöttyös|Tibi csoki',
      2: 'Knorr|Magyar Posta|OTP|MÁV|MOL|Tesco|Lidl|Aldi|Media Markt|Decathlon',
      3: 'Hurrá nyaralunk|Mindenki így csinálja|Csak természetesen|A legkisebb is számít|Kárpátia|Unicum|Zwack|Dreher|Borsodi|Soproni',
      4: 'Győri Édes|Pilóta keksz|Negro|Dunakavics|Francia drazsé|Zizi|Kakaós csiga|Mizo|Pöttyös az igazi|Csak a Pöttyös',
      5: 'Dacia|Skoda|Lada|Wartburg|Trabant|Ikarus|Rába|Csepel|Videoton|Orion',
      6: 'Tungsram|Caola|Tom-tom|Gabi fogkrém|Amodent|Wu2|Biopon|Ultra|Tomi|Flóraszept',
      7: 'Skála Kópé|Skála Áruház|Centrum Áruház|Corvin Áruház|Bútorért|Ofotért|Fővárosi Vízművek|MVM|E.ON|Telekom'
    }
  },
  {
    id: 'kr3_hu_magyar_animacios_studio',
    group: 'magyarorszag',
    topicTag: 'Média',
    prompt: 'Magyar rajzfilm- vagy filmgyártó stúdió, illetve alkotó',
    hint: 'Pl. Pannónia Filmstúdió, Dargay Attila, Jankovics Marcell',
    person: false,
    wikiHints: [
      'A magyar animáció aranykorának legendás stúdiói, rendezői és figuratervezői szerepelnek itt.',
      'A Vuk, a János vitéz, a Macskafogó, a Fehérlófia és a Magyar népmesék alkotói is ide tartoznak.',
      'A modern játékfilm- és animációs műhelyek, például a Digic Pictures vagy a Kecskemétfilm is jól ismertek.',
      'Gondolj a gyurmára, a rajzfilmekre, a népmese-adaptációkra és a nemzetközi díjas rövidfilmekre!'
    ],
    enWikiHints: [
      'Hungarian animation studios, film production studios, and creators.',
      'Includes Pannónia Filmstúdió, Attila Dargay, Marcell Jankovics, and Béla Ternovszky.',
      'Also covers Kecskemétfilm, Mafilm, and Digic Pictures.'
    ],
    tiers: {
      1: 'Pannónia Filmstúdió|Dargay Attila|Jankovics Marcell|Ternovszky Béla|Nepp József|Kecskemétfilm|Mafilm|Digic Pictures|Mikulás Ferenc|Rofusz Ferenc',
      2: 'Richly Zsolt|Kovásznai György|Reisenbüchler Sándor|Macskássy Gyula|Vajda Béla|Baksa-Soós János|Fokiy Ottó|Cakó Ferenc|Orosz István|M. Tóth Géza',
      3: 'Bálint Ágnes|Marék Veronika|Csukás István|Sajdik Ferenc|Füzesi Zsuzsa|Tóth Lajos|Varga Csaba|Szoboszlay Péter|Hauy József|Gémes József',
      4: 'Gyulai Líviusz|Horváth Mária|Nagy Lajos|Buják Attila|Kincses István|Keresztes Dóra|Tóth Pál|Magyari Gábor|Szilágyi Varga Zoltán|Varga Miklós',
      5: 'Varga Stúdió|Filmgyár|Hunnia Filmstúdió|Objektív Filmstúdió|Dialóg Filmstúdió|Budapest Filmstúdió|Társulás Filmstúdió|Korda Filmpark|Origo Filmstúdió|Raleigh Studios Budapest',
      6: 'Bozzai Ferenc|Fodor József|Gaál István|Hernádi Tibor|Imre István|Király László|Lázár Zoltán|Molnár Péter|Nemes Nagy Ágnes|Pálfi György',
      7: 'Buda Flóra Anna|Király Krisztián|Kreif Zsuzsanna|Magyari Zsolt|Nagy Dávid|Olasz László|Pásztor Dávid|Szederkényi Bella|Tóth Luca|Zétényi Bence'
    }
  },
  {
    id: 'kr3_hu_magyar_jatekos_vetelkedo',
    group: 'magyarorszag',
    topicTag: 'Média',
    prompt: 'Magyar tévés vetélkedő, kvízműsor vagy gameshow',
    hint: 'Pl. Legyen Ön is Milliomos, Honfoglaló, Játék határok nélkül',
    person: false,
    wikiHints: [
      'A magyar televíziózás klasszikus és modern kvízműsorai, ügyességi vetélkedői és családi gameshow-i.',
      'Vágó István, Gundel Takács Gábor, Egri János és Rózsa György nevéhez számos ikonikus műsor fűződik.',
      'Gondolj a királyi tévé retró vetélkedőire, a kereskedelmi csatornák nagy show-műsoraira és az online kvízekre!',
      'A milliós nyereményekért folyó kvízek és a sztáros csapatjátékok évtizedek óta népszerűek.'
    ],
    enWikiHints: [
      'Hungarian TV quiz shows, game shows, and competitions.',
      'Includes Legyen Ön is Milliomos, Honfoglaló, Játék határok nélkül, and Maradj talpon!.',
      'Covers classic retro shows and modern commercial TV formats.'
    ],
    tiers: {
      1: 'Legyen Ön is Milliomos|Honfoglaló|Játék határok nélkül|Maradj talpon!|Szerencsekerék|Áll az alku|Kész átverés|Mindent vagy semmit|Pókerarc|A Széf',
      2: 'Kérdezz! Felelek|Múltidéző|Kapcsoltam|Zsákbamacska|Egy perc és nyersz!|Gyertek át!|Fölszállott a páva|Ki mit tud?|Riporter kerestetik|Játék az élet',
      3: 'Kalandorok|A Fal|50 milliós játszma|100 milliós játszma|Drágám, add az életed!|Nyerő Páros|Sztárbox|Farm VIP|Exatlon Hungary|Ninja Warrior Hungary',
      4: 'A kód|Pénz vagy élet|Bumm!|Vigyázat, gyerekkel vagyok!|Vigyázat, szülőkkel vagyok!|Tippelj és nyerj!|Kvízparádé|Családi tűzfészek|Activity|Kalandra fal!',
      5: 'Van benne valami|Különös szilveszter|Kettős látás|Láncszem|Párbaj|Nyelvművelő vetélkedő|Szórakoztató tudomány|Kicsi Óriások|Kicsi az esély|Nagy durranás',
      6: 'Álarcos Énekes|Sztárban Sztár|Dancing with the Stars|A Konyhafőnök|Séfek Séfe|Cápák között|Gázolás|Az ének iskolája|Megasztár|X-Faktor',
      7: 'Való Világ|Big Brother| Survivor|Éden Hotel|Kőgazdag Fiatalok|Házasság első látásra|A Nagy Ő|Totem|Ázsia Expressz|Bár'
    }
  },
  {
    id: 'kr3_hu_magyar_falu_skanzen',
    group: 'magyarorszag',
    topicTag: 'Hagyomány',
    prompt: 'Magyarországi skanzen, tájház vagy falumúzeum',
    hint: 'Pl. Szentendrei Skanzen, Hollókő, Ópusztaszer',
    person: false,
    wikiHints: [
      'A szabadtéri néprajzi múzeumok, skanzenek, hagyományőrző falvak és tájházak bemutatják a régi paraszti életet.',
      'A legismertebb Szentendrén található, de szinte minden tájegységnek van saját falumúzeuma.',
      'Gondolj a Balaton-felvidéki, az őrségi, a nyírségi, a zalai és a bakonyi skanzenekre!',
      'A nádtetős házak, műhelyek és régi iskolák élő történelemóraként mutatják be a vidéki múltat.'
    ],
    enWikiHints: [
      'Hungarian open-air museums (skanzen), village museums, and country houses (tájház).',
      'Includes Szentendre Skanzen, Hollókő, Ópusztaszer, and Sóstói Múzeumfalu.',
      'Covers regional ethnographic parks across Hungary.'
    ],
    tiers: {
      1: 'Szentendrei Skanzen|Hollókő|Ópusztaszer|Sóstói Múzeumfalu|Szabadtéri Néprajzi Múzeum|Göcseji Falumúzeum|Őrségi Népi Műemlékegyüttes|Pityerszer|Szenna|Szántódpuszta',
      2: 'Vasi Skanzen|Zalaegerszegi Skanzen|Nyíregyháza-Sóstói Múzeumfalu|Bakonyi Ház|Matyó Múzeum|Mezőkövesdi Hadas|Sárközi Tájház|Decsi Tájház|Tihanyi Tájház|Kiskőrösi Tájház',
      3: 'Pannonhalmi Tájház|Cserépváraljai Tájház|Noszvaji Barlanglakások|Tállyai Tájház|Tarcali Tájház|Sárospataki Tájház|Bodrogközi Múzeumporta|Cigándi Tájház|Márokpapi Tájház|Tákosi Tájház',
      4: 'Cserkuti Tájház|Bükkösdi Tájház|Hosszúhetényi Tájház|Kakasdi Tájház|Bonyhádi Tájház|Szekszárdi Tájház|Bátai Tájház|Faddi Tájház|Tolnai Tájház|Kalocsai Tájház',
      5: 'Békéscsabai Tájház|Gyulai Tájház|Orosházi Tájház|Makói Tájház|Hódmezővásárhelyi Tájház|Szegedi Tájház|Kiskunfélegyházi Tájház|Kiskunmajsai Tájház|Kiskunhalasi Tájház|Bajai Tájház',
      6: 'Soproni Tájház|Fertődi Tájház|Kapuvári Tájház|Csornai Tájház|Sárvári Tájház|Kőszegi Tájház|Szentgotthárdi Tájház|Lenti Tájház|Nagykanizsai Tájház|Keszthelyi Tájház',
      7: 'Veszprémi Tájház|Pápai Tájház|Ajkai Tájház|Balatonfüredi Tájház|Székesfehérvári Tájház|Esztergomi Tájház|Tatai Tájház|Váci Tájház|Ceglédi Tájház|Szolnoki Tájház'
    }
  },
  {
    id: 'kr3_hu_magyar_nemzeti_park_resz',
    group: 'magyarorszag',
    topicTag: 'Természet',
    prompt: 'Magyar nemzeti park egyik nevezetes része vagy látványossága',
    hint: 'Pl. Aggteleki-cseppkőbarlang, Kis-Balaton, Kilenclyukú híd',
    person: false,
    wikiHints: [
      'Magyarország tíz nemzeti parkjának legismertebb természeti és épített látványosságai tartoznak ide.',
      'Barlangok, kilátók, mocsarak, szurdokok, bazaltorgonák és pusztai építmények egyaránt szerepelnek.',
      'Gondolj a Hortobágyra, a Balaton-felvidékre, a Bükkre, a Duna–Ipolyra és az Aggteleki-karsztra!',
      'A tanösvények és kilátópontok minden évszakban népszerű kirándulási célpontok.'
    ],
    enWikiHints: [
      'Famous parts and landmarks of Hungarian national parks.',
      'Includes Baradla Cave, Kis-Balaton, Nine-Arch Bridge, and Szalajka Valley.',
      'Covers caves, valleys, gorges, wetlands, and scenic lookouts.'
    ],
    tiers: {
      1: 'Aggteleki-cseppkőbarlang|Kis-Balaton|Kilenclyukú híd|Szalajka-völgy|Baradla-barlang|Fátyol-vízesés|Rám-szakadék|Prédikálószék|Hegyestű|Tapolcai-tavasbarlang',
      2: 'Kányavári-sziget|Szent György-hegy bazaltorgonái|Badacsony|Tihanyi-félsziget|Belső-tó|Külső-tó|Hortobágyi Csárda|Puszta|Sziki gyepek|Tisza-tavi Ökocentrum',
      3: 'Káli-medence|Kőtenger|Salföldi Major|Istállós-kői-barlang|Bélapátfalvai apátság|Lillafüredi vízesés|Szent István-barlang|Anna-barlang|Dunakanyar|Dobogókő',
      4: 'Pilis-tető|Vadálló-kövek|János-hegy|Saslóc|Gemenci-erdő|Bükkös-patak|Dömörkapu|Holdvilág-árok|Bárány-kő|Csóványos',
      5: 'Fertő-tó|Hanság|Széchenyi-kastély környéke|Őrségi láprétek|Szalafői Őserdő|Fekete-tó|Körös-völgyi Állatpark|Anna-liget|Csávolyi puszta|Kiskunsági homokbuckák',
      6: 'Fülöpházi homokbuckák|Bócsai borókás|Ágasegyházi rét|Kolon-tó|Fehér-tó|Kardoskúti Fehér-tó|Dévaványai túzokrezervátum|Körös–Maros köz|Bélmegyeri Fáspuszta|Szarvasi Arborétum',
      7: 'Bátorligeti ősláp|Szatmár-Beregi sík|Kasar-puszta|Siroki vár|Egerszalóki sódomb|Kő-lyuk|Bükkzsérci kaptárkövek|Szomolyai kaptárkövek|Bükkábrányi ősfák|Ipolytarnóci ősleletek'
    }
  },
  {
    id: 'kr3_hu_magyar_folyovolgy_medence',
    group: 'magyarorszag',
    topicTag: 'Földrajz',
    prompt: 'Magyarországi medence, árok vagy folyóvölgy',
    hint: 'Pl. Dunakanyar, Zempléni-medence, Káli-medence',
    person: false,
    wikiHints: [
      'A magyarországi tájak között számos festői medence, völgy, árok és szoros található.',
      'A Dunakanyar és a Balaton-felvidéki medencék mellett a Bükk, a Mátra és a Zemplén völgyei is ide tartoznak.',
      'Gondolj a híres folyók menti síkságokra, árkokra és hegyközi medencékre!',
      'A vízfolyások és dombvidékek találkozásánál kialakult tájak sok kiránduló kedvencei.'
    ],
    enWikiHints: [
      'Hungarian basins, trenches, and river valleys.',
      'Includes the Danube Bend (Dunakanyar), Káli Basin, and Szalajka Valley.',
      'Covers valleys in the Bakony, Bükk, Mecsek, and Zemplén mountains.'
    ],
    tiers: {
      1: 'Dunakanyar|Káli-medence|Tapolcai-medence|Zempléni-medence|Szalajka-völgy|Ipoly-völgy|Rába-völgy|Zala-völgy|Duna-völgy|Tisza-völgy',
      2: 'Körös-völgy|Maros-völgy|Sajó-völgy|Hernád-völgy|Bodrog-völgy|Zagyva-völgy|Sió-völgy|Kapos-völgy|Dráva-völgy|Répce-völgy',
      3: 'Pannonhalmi-medence|Váli-völgy|Zámolyi-medence|Móri-árok|Várpalotai-medence|Veszprémi-medence|Csatka-völgy|Cuha-völgy|Gaja-völgy|Fehérvárcsurgói-völgy',
      4: 'Pilis-völgy|Dömösi-völgy|Bükkös-patak völgye|Szép-völgy|Zugligeti-völgy|Hűvösvölgy|Árpád-árok|Solymári-völgy|Budaörsi-medence|Zsámbéki-medence',
      5: 'Dorogi-medence|Esztergomi-medence|Nógrádi-medence|Salgótarjáni-medence|Borsodi-medence|Egri-medence|Gyöngyösi-medence|Hatvani-medence|Miskolci-medence|Sárospataki-medence',
      6: 'Kemeneshát-völgy|Őrségi-medence|Göcseji-medence|Hegyháti-medence|Baranyai-medence|Pécsi-medence|Mohácsi-medence|Bátaszéki-medence|Szekszárdi-medence|Tolnai-medence',
      7: 'Bonyhádi-medence|Dombóvári-medence|Kaposvári-medence|Marcali-medence|Fonyódi-medence|Balatoni-medence|Kis-Balaton-medence|Keszthelyi-medence|Sümegi-medence|Devecseri-medence'
    }
  },
  {
    id: 'kr3_hu_magyar_kozigazgatasi_fogalom',
    group: 'magyarorszag',
    topicTag: 'Közélet',
    prompt: 'Magyarországi közigazgatási, jogi vagy választási fogalom',
    hint: 'Pl. Vármegye, járás, polgármester, országgyűlés',
    person: false,
    wikiHints: [
      'A magyar államszervezet, önkormányzatok, választások és jogrendszer alapvető szakkifejezései.',
      'A területi beosztás elemei, tisztségviselők és jogalkotási fogalmak egyaránt szerepelnek.',
      'Gondolj a parlamentre, a bíróságokra, a választási eljárásra és a helyi hivatalokra!',
      'A mindennapi ügyintézésben és a közéleti hírekben is gyakran találkozunk ezekkel a fogalmakkal.'
    ],
    enWikiHints: [
      'Hungarian administrative, legal, and electoral terms.',
      'Includes county (vármegye), district (járás), mayor, and parliament.',
      'Covers elections, local governance, and judicial concepts.'
    ],
    tiers: {
      1: 'Vármegye|Járás|Polgármester|Országgyűlés|Önkormányzat|Képviselő-testület|Községi tanács|Jegyző|Kormányhivatal|Bíróság',
      2: 'Főispán|Alispán|Alpolgármester|Közjegyző|Ügyészség|Alkotmánybíróság|Köztársasági elnök|Miniszterelnök|Minisztérium|Államtitkár',
      3: 'Választókerület|Szavazókör|Szavazólap|Ajánlóív|Népszavazás|Képviselő|Pártlista|Egyéni választókerület|Töredékszavazat|Mandátum',
      4: 'Törvény|Rendelet|Alaptörvény|Határozat|Kormányrendelet|Közlöny|Magyar Közlöny|Közigazgatási bíróság|Kúria|Ítélőtábla',
      5: 'Körjegyzőség|Közös önkormányzati hivatal|Kerület|Főpolgármester|Fővárosi Közgyűlés|Megyei közgyűlés|Települési önkormányzat|Nemzetiségi önkormányzat|Falugondnok|Közterület-felügyelet',
      6: 'Közigazgatási határ|Külterület|Belterület|Zártkert|Helyrajzi szám|Tulajdoni lap|Földhivatal|Kormányablak|Okmányiroda|Ügyfélkapu',
      7: 'Hatáskör|Illetékesség|Jogorvoslat|Fellebbezés|Felülvizsgálat|Végrehajtás|Közigazgatási per|Közérdekű adatigénylés|Közmeghallgatás|Helyi népszavazás'
    }
  },
  {
    id: 'kr3_hu_magyar_allami_intezmeny',
    group: 'magyarorszag',
    topicTag: 'Közélet',
    prompt: 'Magyar állami intézmény, hivatal vagy közszolgáltató',
    hint: 'Pl. MÁV, Magyar Posta, OMSZ, NAV',
    person: false,
    wikiHints: [
      'A mindennapi élethez kapcsolódó állami közlekedési, postai, adó-, mentő- és katasztrófavédelmi szervezetek.',
      'Rövidítések és teljes nevek egyaránt gyakoriak, például a rendőrség, az MNB vagy a KSH.',
      'Gondolj a közművekre, a vízügyre, ameteorológiára és az egészségügyi hivatalokra!',
      'A közintézmények rövidítései és logói szinte minden magyar városban szembejönnek.'
    ],
    enWikiHints: [
      'Hungarian state institutions, offices, and public service providers.',
      'Includes MÁV, Magyar Posta, NAV, OMSZ, and MNB.',
      'Covers transport, utilities, emergency services, and national authorities.'
    ],
    tiers: {
      1: 'MÁV|Magyar Posta|NAV|OMSZ|MNB|KSH|Volánbusz|BKK|Rendőrség|Katasztrófavédelem',
      2: 'Országos Mentőszolgálat|Nemzeti Adó- és Vámhivatal|Magyar Nemzeti Bank|Központi Statisztikai Hivatal|Magyar Államvasutak|Állami Számvevőszék|NÉBIH|NNK|OMSZ Meteorológia|HungaroMet',
      3: 'MVM|Fővárosi Vízművek|Fővárosi Csatornázási Művek|FKF|NHKV|Magyar Közút|NIF|Építési és Közlekedési Minisztérium|Kormányablak|Magyar Államkincstár',
      4: 'Oktatási Hivatal|Nemzeti Egészségbiztosítási Alapkezelő|NEAK|Országos Kórházi Főigazgatóság|OKFŐ|NMHH|GVH|PSZÁF|Magyar Energetikai Hivatal|MEKH',
      5: 'Országos Idegenrendészeti Főigazgatóság|Büntetés-végrehajtás|BVOP|Nemzeti Közlekedési Hatóság|Szellemi Tulajdon Nemzeti Hivatala|SZTNH|Magyar Turisztikai Ügynökség|MTÜ|Magyar Nemzeti Levéltár|Országos Széchényi Könyvtár',
      6: 'Magyar Állami Operaház|Magyar Nemzeti Múzeum|Magyar Nemzeti Galéria|Szépművészeti Múzeum|Magyar Tudományos Akadémia|MTA|Magyar Művészeti Akadémia|MMA|Klebelsberg Központ|KLIK',
      7: 'Országos Vízügyi Főigazgatóság|Nemzeti Földügyi Központ|Magyar Agrár- és Élettudományi Egyetem|NÉBIH Állategészségügy|Magyar Véradó Szolgálat|OVSZ|Országos Onkológiai Intézet|Országos Korányi Intézet|Szent János Kórház|Honvédkórház'
    }
  },
  {
    id: 'kr3_hu_magyar_katonai_tortenelmi',
    group: 'magyarorszag',
    topicTag: 'Történelem',
    prompt: 'Magyar katonai egység, fegyvernem vagy történelmi rendfokozat',
    hint: 'Pl. Huszár, honvéd, várkapitány, kuruc',
    person: false,
    wikiHints: [
      'A honfoglalástól a végvári harcokon és a szabadságharcon át a modern hadseregig használt magyar katonai fogalmak.',
      'A könnyűlovasság, a hajdúk, a kurucok, a labancok és a híres rendfokozatok egyaránt ide tartoznak.',
      'Gondolj hadnagyokra, tábornokokra, gyalogos és lovas alakulatokra!',
      'Több magyar katonai hagyomány, például a huszárság, nemzetközi hatást is gyakorolt.'
    ],
    enWikiHints: [
      'Hungarian military units, branches, and historical ranks.',
      'Includes Hussar (huszár), honvéd, castle captain, kuruc, and hajdú.',
      'Covers medieval, Ottoman-era, 1848, and modern military terms.'
    ],
    tiers: {
      1: 'Huszár|Honvéd|Várkapitány|Kuruc|Labanc|Hajdú|Hadnagy|Százados|Ezredes|Tábornok',
      2: 'Főhadnagy|Őrnagy|Alezredes|Dandártábornok|Vezérőrnagy|Altábornagy|Vezérezredes|Tizedes|Őrmester|Zászlós',
      3: 'Törzsőrmester|Főtörzsőrmester|Főtörzszászlós|Hadnagy-helyettes|Vitéz|Nádor|Bán|Vajda|Gyarapító|Fővezér',
      4: 'Íjász|Lovasíjász|Páncélos|Gyalogság|Tüzérség|Lovasság|Lövész|Utász|Búvár|Ejtőernyős',
      5: 'Végvári vitéz|Darabont|Királyi testőrség|Magyar királyi honvédség|Népfelkelő|Székely határőr|Fekete sereg|Szent Korona őrség|Koronaőrség|Nemzetőrség',
      6: 'Banderium|Zászlóalj|Ezred|Dandár|Hadosztály|Hadtest|Hadsereg|Század|Szakasz|Raj',
      7: 'Alhadnagy|Káplár|Főstrázsamester|Strázsamester|Trombitás|Dobos|Felszerelő|Tűzszerész|Híradó|Logisztikus'
    }
  },
  {
    id: 'kr3_hu_magyar_nepballada_monda',
    group: 'magyarorszag',
    topicTag: 'Hagyomány',
    prompt: 'Magyar monda, rege vagy népballada',
    hint: 'Pl. Csodaszarvas, Fehérlófia, Kőmíves Kelemen',
    person: false,
    wikiHints: [
      'Az eredetmondák, a honfoglalási regék, a Mátyás király-történetek és a székely népballadák tartoznak ide.',
      'A Kőmíves Kelemen, a Júlia szép leány és a Fehérlófia mind a magyar néphagyomány alapművei.',
      'Gondolj a Balaton, a Dunakanyar és a magyar városok keletkezéséhez fűződő mondákra is!',
      'A szájhagyomány útján fennmaradt történetek generációkon át őrizték a népi képzeletvilágot.'
    ],
    enWikiHints: [
      'Hungarian legends, myths, and folk ballads.',
      'Includes the Turul, Csodaszarvas, Fehérlófia, and Kőmíves Kelemen.',
      'Covers origin myths, King Matthias tales, and Transylvanian ballads.'
    ],
    tiers: {
      1: 'Csodaszarvas|Fehérlófia|Kőmíves Kelemen|Turul-monda|Vérszerződés|Lehel kürtje|Botond|A fehér ló mondája|Emese álma|Hunor és Magyar',
      2: 'Mátyás király és az igazság|Mátyás király Gömörben|Az egyszeri királyfi|Júlia szép leány|Kádár Kata|Molnár Anna|Barcsai|Szilágyi és Hajmási|Ilona Budai|Fehér László',
      3: 'A tihanyi visszhang|A kecskeköröm mondája|A Szent Gellért-hegy mondája|A Mátyás-templom mondája|A balatoni kecskeköröm|A zöld erdő|Az égig érő fa|A só|A kiskakas gyémánt félkrajcárja|A kőleves',
      4: 'A két bors ökröcske|A kóró és a kismadár|A kismalac meg a farkasok|A farkas és a bárány|A kisgömböc|A téli bál|A medve és a macska|A csillagszemű juhász|A szegény ember és a halál|A három kismalac',
      5: 'A szép Ilonka mondája|A tatai tündér|A somlyói boszorkány|A budai vár alagútja|A pilisi pálosok mondája|A székelyek eredetmondája|A csaba királyfi mondája|Hadak útja|A kard és a korona|Szent László pénze',
      6: 'Szent László hasadéka|Torda-hasadék mondája|A borszéki forrás|A gyilkos-tó mondája|A szent anna-tó mondája|A balatoni tündér|A bakonyi betyárok|Rózsa Sándor mondái|Sobri Jóska mondái|Vidróczki mondája',
      7: 'Buda és Pest mondája|A margitszigeti nyúl|A gellérthegyi boszorkány|A nagykőrösi kő|A szegedi boszorkányok|A debreceni főnix|A tokaji szőlő mondája|A hollókői holló|A visegrádi vár|A szigligeti vár mondája'
    }
  },
);
window.MEDDIG_CATEGORIES.push(
  {
    id: 'kr3_hu_magyar_naptari_szokas',
    group: 'magyarorszag',
    topicTag: 'Hagyomány',
    prompt: 'Magyar népi naptári nap, időjóslás vagy jeles szokás',
    hint: 'Pl. Luca-nap, Szent György-nap, májusfa',
    person: false,
    wikiHints: [
      'A magyar néphagyomány az év minden szakához kapcsol jeles napokat, időjóslásokat és rítusokat.',
      'A farsangtól a húsvéti locsolkodáson át a májusfaállításig és a Márton-napi libavacsoráig sok szokás él ma is.',
      'Gondolj a Luca-székre, a betlehemezésre, a busójárásra és a Medárd-napi esőre!',
      'A paraszti gazdálkodás ritmusát és a közösségi ünnepeket évszázadokig ezek a napok szabták meg.'
    ],
    enWikiHints: [
      'Hungarian folk calendar days, weather lore, and traditional customs.',
      'Includes Luca Day, St. George Day, Maypole, and Busójárás.',
      'Covers seasonal rituals like Márton Day and Medárd Day.'
    ],
    tiers: {
      1: 'Luca-nap|Szent György-nap|Májusfa|Márton-nap|Medárd-nap|Szent Iván-éj|Farsang|Busójárás|Locsolkodás|Betlehemezés',
      2: 'Katalin-nap|Erzsébet-nap|András-nap|Mikulás|Szent Mihály-nap|Gergely-járás|Balázs-járás|József-nap|Sándor-nap|Benedek-nap',
      3: 'Húsvét|Pünkösd|Pünkösdi király|Mindenszentek|Halottak napja|Advent|Luca-szék|Lucázás|Kiszézés|Villőzés',
      4: 'Orbán-nap|Pál-nap|Gyertyaszentelő Boldogasszony|Vízkereszt|Házszentelés|Hamvazószerda|Virágvasárnap|Nagypéntek|Úrnapja|Nagyboldogasszony',
      5: 'Kisasszony-nap|Dömötör-nap|Júdás-nap|Vendel-nap|Szent Péter és Pál|Lőrinc-nap|Bertalan-nap|János-nap|István-nap|Szilveszter',
      6: 'Újév|Regölés|Kántálás|Sáskajárás|Tavaszköszöntő|Búcsú|Szt. László-nap|Szent Anna-nap|Szent Jakab-nap|Szent Flórián-nap',
      7: 'Bálint-nap|Gál-nap|Imre-nap|Boromai-nap|Borbála-nap|Szilvester-est|Pálforduló|Kelemen-nap|Márta-nap|Zsuzsanna-nap'
    }
  },
  {
    id: 'kr3_hu_magyar_lakodalom_szokas',
    group: 'magyarorszag',
    topicTag: 'Hagyomány',
    prompt: 'Magyar lakodalmi vagy családi ünnepi szokás, fogalom',
    hint: 'Pl. Menyasszonytánc, vőfély, leánybúcsú',
    person: false,
    wikiHints: [
      'A hagyományos magyar lakodalom többnapos, szertartásokban és tréfákban gazdag családi ünnep.',
      'A lánykéréstől a vőfélyrigmusokon át a menyasszonytáncig és a menyecsketáncig sok fogalom tartozik ide.',
      'Gondolj az öltözékre, az ételekre, a zenészekre és a modern legény- vagy leánybúcsúra!',
      'A régi és új esküvői elemek sok vidéki és városi lakodalomban ma is keverednek.'
    ],
    enWikiHints: [
      'Hungarian wedding and family celebration customs and terms.',
      'Includes bridal dance (menyasszonytánc), vőfély, and hen/stag parties.',
      'Covers traditional proposals, dowry, and feast traditions.'
    ],
    tiers: {
      1: 'Menyasszonytánc|Vőfély|Leánybúcsú|Legénybúcsú|Lánykérés|Menyecsketánc|Eljegyzés|Polgári esküvő|Templomi esküvő|Nászút',
      2: 'Menyasszonyrablás|Csokordobás|Harisnyakötő-dobás|Menyasszonyi csokor|Gyűrűhúzás|Tanúk|Koszorúslány|Gyűrűhordozó|Ceremóniamester|Lakodalmi menet',
      3: 'Házassági eskü|Kikérő|Szülőktől való búcsúzás|Stafírung|Hozomány|Kézfogó|Eljegyzési gyűrű|Karikagyűrű|Menyasszonyi ruha|Fátyol',
      4: 'Párta|Konty|Menyecskeruhák|Vőlegény|Örömanya|Örömapa|Násznép|Sátoros lagzi|Tyúkhúsleves|Töltött káposzta',
      5: 'Lakodalmi torta|Rizsszórás|Kapuzás|Útelállás|Bolondmenyasszony|Gyertyafénykeringő|Nyitótánc|Asszonyavatás|Kikérés|Hajnali mulatság',
      6: 'Keresztelő|Keresztszülő|Keresztanya|Keresztapa|Komaasszony|Komátál|Névadó|Ballagás|Szalagavató|Ezüstlakodalom',
      7: 'Aranylakodalom|Gyémántlakodalom|Papírlakodalom|Párnalakodalom|Vőfélybot|Bokréta|Pántlika|Jegygyűrű|Házassági anyakönyv|Esküvői meghívó'
    }
  },
  {
    id: 'kr3_hu_magyar_jatek_gyerekkor',
    group: 'magyarorszag',
    topicTag: 'Hagyomány',
    prompt: 'Klasszikus magyar gyerekkori vagy szabadtéri játék',
    hint: 'Pl. Kidobós, ugróiskola, számháború, fogócska',
    person: false,
    wikiHints: [
      'A játszótereken, iskolaudvarokon és táborokban játszott klasszikus magyar gyermekjátékok.',
      'A labdajátékoktól a kiszámolósokon és a fogócskákon át a tábori stratégiai játékokig sokféle szerepel.',
      'Gondolj a bújócskára, az ugróiskolára, a gumizásra és az éjszakai számháborúra!',
      'Ezekhez a játékokhoz sokszor csak egy kréta, egy labda vagy egy kis képzelőerő kellett.'
    ],
    enWikiHints: [
      'Classic Hungarian childhood and outdoor games.',
      'Includes dodgeball (kidobós), hopscotch (ugróiskola), tag (fogócska), and hide-and-seek.',
      'Covers schoolyard, camp, and folk circle games.'
    ],
    tiers: {
      1: 'Kidobós|Ugróiskola|Számháború|Fogócska|Bújócska|Gumizás|Ipiapacs|Adj király katonát|Fekete-fehér igen-nem|Ország-város',
      2: 'Kötélhúzás|Zsákbanfutás|Súlyosbítás|Kiszámolós|Szoborjáték|Tűz-víz-repülő|Székfoglaló|Twister|Tízórai|Focizás',
      3: 'Kincskeresés|Pókháló|Gólya viszi a fiát|Bújj, bújj, zöld ág|Csigabiga|Hopp-hopp|Körjáték|Lánc-lánc eszterlánc|Süss fel nap|Zsebkendőzés',
      4: 'Páros fogó|Pókos fogó|Fagyasztós fogó|Színes fogó|Árnyékfogó|Labdás fogó|Farokfogó|Sánta róka|Farkas és bárány|Rabló-pandúr',
      5: 'Kacsa-kacsa-liba|Postás|Súgójáték|Amőba|Akasztófa|Torpedó|Barkochba|Szólánc|Felelsz vagy mersz|Üvegezés',
      6: 'Üveggolyózás|Pörgettyűzés|Csigázás|Kavicsozás|Kacsázás|Papírrepülőzés|Papírcsákó|Kártyavár|Zsetonozás|Pöcökjáték',
      7: 'Botos játék|Karmazsin|Céllövölde|Karikadobálás|Lábtenisz|Kosárra dobás|Gólyaláb|Homokvárépítés|Hócsata|Szánkózás'
    }
  },
  {
    id: 'kr3_hu_magyar_konyv_kiadvany',
    group: 'magyarorszag',
    topicTag: 'Kultúra',
    prompt: 'Ismert magyar lexikon, szótár, atlasz vagy kézikönyv',
    hint: 'Pl. A Pallas nagy lexikona, Magyar értelmező kéziszótár',
    person: false,
    wikiHints: [
      'A magyar tudomány, oktatás és könyvkiadás alapvető kézikönyvei, lexikonjai és szótárai.',
      'A Pallas nagy lexikona, a Révai nagy lexikona és a Magyar néprajzi lexikon mind klasszikus művek.',
      'Gondolj az iskolai atlaszokra, helyesírási szabályzatra és a kétnyelvű szótárakra is!',
      'Sok családi könyvespolcon még ma is ott sorakoznak a többkötetes nagy lexikonok.'
    ],
    enWikiHints: [
      'Famous Hungarian encyclopedias, dictionaries, atlases, and reference books.',
      'Includes A Pallas nagy lexikona, Révai nagy lexikona, and Magyar értelmező kéziszótár.',
      'Covers spelling guides, historical atlases, and literary handbooks.'
    ],
    tiers: {
      1: 'A Pallas nagy lexikona|Révai nagy lexikona|Magyar értelmező kéziszótár|Magyar életrajzi lexikon|Magyar néprajzi lexikon|A magyar helyesírás szabályai|Magyar szinonimaszótár|Földrajzi világatlasz|Történelmi atlasz|Új magyar lexikon',
      2: 'A magyar nyelv értelmező szótára|Magyar nagylexikon|Britannica Hungarica|Magyar irodalmi lexikon|Magyar színházművészeti lexikon|Magyar művészeti lexikon|Magyar zenei lexikon|Magyar katolikus lexikon|Magyar zsidó lexikon|Magyar utazási atlasz',
      3: 'A magyar nyelv történeti-etimológiai szótára|TESz|Etimológiai szótár|Czuczor–Fogarasi-szótár|Országh-szótár|Magyar–angol nagyszótár|Angol–magyar nagyszótár|Magyar–német nagyszótár|Német–magyar nagyszótár|Idegen szavak és kifejezések szótára',
      4: 'Bakos Ferenc-szótár|Magyar helyesírási szótár|Magyar értelmező kéziszótár diákoknak|Középiskolai atlasz|Középiskolai történelmi atlasz|Magyarország autóatlasza|Budapest-térkép|Országos Kéktúra igazolófüzet|Útmutató|Növényhatározó',
      5: 'Madárhatározó|Gombahatározó|Állathatározó|Rovarhatározó|Kőzet- és ásványhatározó|Csillagatlasz|Fűszer- és gyógynövényhatározó|Magyarországi műemlékek jegyzéke|Magyarország tájainak leírása|Magyarország városai',
      6: 'Magyarország vármegyéi és városai|Borovszky-monográfia|Szinnyei: Magyar írók élete és munkái|Új magyar irodalmi lexikon|Kortárs magyar írók|Ki kicsoda?|Ki kicsoda a mai magyar zeneéletben|Ki kicsoda a sportban|Magyar olimpikonok lexikona|Magyar filmlexikon',
      7: 'Magyar sajtótörténeti lexikon|Magyar pedagógiai lexikon|Magyar jogi lexikon|Magyar gazdasági lexikon|Magyar műszaki lexikon|Magyar orvosi lexikon|Magyar állatorvosi lexikon|Magyar vadászati lexikon|Magyar horgászlexikon|Magyar sakklexikon'
    }
  },
  {
    id: 'kr3_hu_magyar_zenei_fesztival_hely',
    group: 'magyarorszag',
    topicTag: 'Zene',
    prompt: 'Magyarországi koncerthelyszín, klub vagy szabadtéri színpad',
    hint: 'Pl. Budapest Park, Papp László Aréna, A38 Hajó',
    person: false,
    wikiHints: [
      'Budapest és a vidéki városok legismertebb koncerttermei, arénái, rockklubjai és szabadtéri színpadai.',
      'A Dunán horgonyzó hajótól a volt ipari csarnokokig és a nagyszabású sportarénákig sokféle helyszín szerepel.',
      'Gondolj a Művészetek Palotájára, a Barba Negrára, a Kobucira és a Szegedi Szabadtéri Játékokra!',
      'Nyáron a szabadtéri színpadok, télen a klubok és sportcsarnokok adják a koncertek otthonát.'
    ],
    enWikiHints: [
      'Hungarian concert venues, clubs, and open-air stages.',
      'Includes Budapest Park, Papp László Aréna, A38 Ship, and Müpa.',
      'Covers venues in Budapest, Debrecen, Szeged, Pécs, and Győr.'
    ],
    tiers: {
      1: 'Budapest Park|Papp László Budapest Sportaréna|A38 Hajó|Barba Negra|Müpa|Zeneakadémia Nagyterem|Puskás Aréna|MVM Dome|Akvárium Klub|Kobuci Kert',
      2: 'Dürer Kert|Instant–Fogas|Gödör Klub|Zöld Pardon|Petőfi Csarnok|Pecsa|Margitszigeti Szabadtéri Színpad|Városmajori Szabadtéri Színpad|Szegedi Szabadtéri Játékok|Kodály Központ',
      3: 'Főnix Aréna|Veszprém Aréna|Audi Aréna Győr|Pick Aréna|DVTK Aréna|Erkel Színház|Magyar Állami Operaház|Magyar Zene Háza|Vigadó|Pesti Vigadó',
      4: 'Analog Music Hall|Turbina|Központ|Szimpla Kert|Ellátóház|A38 Tetőterasz|Római Part|Kopaszi-gát|Várkert Bazár|Bálna Budapest',
      5: 'Lovarda Debrecen|Roncsbár|IH Rendezvényközpont|Szegedi Ifjúsági Ház|Pécsi Est Café|E78|Zsolnay Negyed|Győri Nemzeti Színház|Békéscsabai Csabagyöngye|Veszprémi Hangvilla',
      6: 'Miskolci Művészetek Háza|Gárdonyi Géza Színház|Agria Park|Tószínpad|Kőszegi Várszínház|Gyulai Várszínház|Kisstadion|Hidegkuti Nándor Stadion|Groupama Aréna|Sóstói Stadion',
      7: 'Budaörsi Latinovits Színház|Kultiplex|Tűzraktér|Corvin Club|Lärm|Aether|Arzenál|Kassák Klub|E-Klub|Almássy Téri Szabadidőközpont'
    }
  },
  {
    id: 'kr3_hu_magyar_zenei_kiado_dij',
    group: 'magyarorszag',
    topicTag: 'Zene',
    prompt: 'Magyar zenei díj, tehetségkutató vagy slágerlista',
    hint: 'Pl. Fonogram-díj, Megasztár, X-Faktor',
    person: false,
    wikiHints: [
      'A magyar könnyű- és komolyzenei élet elismerései, tévés tehetségkutatói és hivatalos slágerlistái.',
      'A MAHASZ, a Petőfi Zenei Díj és a Fonogram mellett a tehetségkutató műsorok is jól ismertek.',
      'Gondolj az A Dal eurovíziós válogatóra, a Ki mit tud?-ra és a Csillag Születikre!',
      'A szakmai zsűrik és a közönségszavazatok egyaránt formálták a hazai zenei karriereket.'
    ],
    enWikiHints: [
      'Hungarian music awards, talent shows, and music charts.',
      'Includes Fonogram Award, Megasztár, X-Faktor, and MAHASZ.',
      'Covers TV competitions like A Dal and Petőfi Music Award.'
    ],
    tiers: {
      1: 'Fonogram-díj|Megasztár|X-Faktor|A Dal|Petőfi Zenei Díj|Csillag Születik|Sztárban Sztár|The Voice Hungary|MAHASZ Top 40|Ki mit tud?',
      2: 'Arany Zsiráf-díj|eMeRTon-díj|Artisjus-díj|Liszt Ferenc-díj|Bartók–Pásztory-díj|Kossuth-díj|Bravo Otto-díj|VIVA Comet|Story Ötcsillag-díj|Comet-gömb',
      3: 'Az ének iskolája|Rising Star|Kicsi Óriások|Fölszállott a páva|Táncdalfesztivál|Metronóm ’77|Made in Hungary|Tessék választani!|Pop-meccs|Poptarisznya',
      4: 'MAHASZ Rádiós Top 40|MAHASZ Single Top 40|MAHASZ Album Top 40|MAHASZ Stream Top 40|Slágerlista|Sláger Rádió Top 100|Petőfi Top 40|Rádió 1 Top 40|Danubius Top 40|VIVA Chart',
      5: 'Magyar Arany Érdemkereszt|Kodály Zoltán-díj|Erkel Ferenc-díj|Lajtha László-díj|Bárdos Lajos-díj|Szabolcsi Bence-díj|Fónyi Géza-díj|Gondolat-jel|Kikeltető|Nagy-Szín-Pad!',
      6: 'Tehetségkutató|A Dal döntő|Fonogram-díjátadó|Sztárban Sztár leszek!|Álarcos Énekes|Csináljuk a fesztivált!|Dalfutár|Dalverseny|Sanzonverseny|Népdaléneklési verseny',
      7: 'Budaörsi Zenei Díj|Magyar Rádió Zenei Díja|Magyar Jazz Szövetség díja|Gonda János-díj|Szabó Gábor-díj|Gramofon-díj|Arany Mikrofon-díj|Ezüst Mikrofon-díj|Popzenei Nagydíj|Aranylemez'
    }
  },
  {
    id: 'kr3_hu_magyar_pop_zenekar',
    group: 'magyarorszag',
    topicTag: 'Zene',
    prompt: 'Magyar pop-, alternatív vagy elektronikus zenekar',
    hint: 'Pl. Halott Pénz, Carson Coma, Quimby',
    person: false,
    wikiHints: [
      'A kilencvenes évektől napjainkig népszerű magyar pop-, indie-, alter-, hiphop- és elektronikus előadók.',
      'A fesztiválok nagyszínpadain rendszeresen fellépő zenekarok és formációk tartoznak ide.',
      'Gondolj a Punnany Massifra, a Kispálra, a Bagossy Brothersre és az Anima Sound Systemre!',
      'A magyar nyelvű dalszövegek és a jellegzetes hangzás sok generációt szólít meg.'
    ],
    enWikiHints: [
      'Hungarian pop, alternative, and electronic bands.',
      'Includes Halott Pénz, Carson Coma, Quimby, and Bagossy Brothers Company.',
      'Covers modern festival headliners and 90s/00s indie staples.'
    ],
    tiers: {
      1: 'Halott Pénz|Carson Coma|Quimby|Bagossy Brothers Company|Wellhello|Punnany Massif|Follow The Flow|Kispál és a Borz|Kiscsillag|30Y',
      2: 'Vad Fruttik|Hiperkarma|Bëlga|Brains|Irie Maffia|Péterfy Bori & Love Band|Csík Zenekar|Margaret Island|Kowalsky meg a Vega|Tankcsapda',
      3: 'Blahalouisiana|Elefánt|Esti Kornél|Fran Palermo|Ivan & The Parazol|Middlemist Red|Magna Cum Laude|Honeybeast|Kormorán|Bikini',
      4: 'Anima Sound System|Neo|Compact Disco|Yonderboi|Bródy János|Karácsony János|Szabó Balázs Bandája|Lóci játszik|Csaknekedkislány|Ricsárdgír',
      5: 'Aurevoir.|Bohemian Betyars|Besh o droM|Parno Graszt|Firkin|Paddy and the Rats|Hősök|Akkezdet Phiai|Sub Bass Monster|DSP',
      6: 'Konyha|Supernem|Fish!|Alvin és a Mókusok|Junkies|Road|AWS|Leander Kills|Dalriada|Ocho Macho',
      7: 'Platon Karataev|Kistehén|HS7|Heaven Street Seven|Amber Smith|Zagar|Carbonfools|Balkan Fanatik|Anna and the Barbies|Intim Torna Illegál'
    }
  },
  {
    id: 'kr3_hu_magyar_regi_rock_zenekar',
    group: 'magyarorszag',
    topicTag: 'Zene',
    prompt: 'Klasszikus 60–80-as évekbeli magyar rockzenekar',
    hint: 'Pl. Omega, Illés, LGT, Beatrice',
    person: false,
    wikiHints: [
      'A magyar beatzene és klasszikus rock aranykorának legendás zenekarai az 1960-as, 70-es és 80-as évekből.',
      'A nagy hármas és a hard rock, valamint az új hullám ikonikus együttesei egyaránt szerepelnek.',
      'Gondolj a Metróra, a Piramisra, az Eddára, a P. Mobilra és az Európára!',
      'A korabeli slágerek és koncertfelvételek máig meghatározzák a magyar rockzenei kánont.'
    ],
    enWikiHints: [
      'Classic 1960s–1980s Hungarian rock bands.',
      'Includes Omega, Illés, LGT, Metró, and Beatrice.',
      'Covers beat-era legends, hard rock icons, and new wave groups.'
    ],
    tiers: {
      1: 'Omega|Illés|LGT|Beatrice|Metro|Piramis|Edda Művek|P. Mobil|Skorpió|Neoton Família',
      2: 'Fonográf|Hungária|Bergendy|General|Dinamit|Karthago|P. Box|Pokolgép|Bikini|Republic',
      3: 'Hobo Blues Band|Tátrai Band|East|Solaris|Syrius|Mini|Taurus|Kex|Sztár|Korál',
      4: 'Első Emelet|R-GO|Dolly Roll|V’Moto-Rock|Szűcs Judith|Kovács Kati|Zalatnay Sarolta|Koncz Zsuzsa|Sztevanovity Zorán|Cseh Tamás',
      5: 'Európa Kiadó|Kontroll Csoport|Trabant|Balaton|URH|Vágtázó Halottkémek|A.E. Bizottság|Neurotic|KFT|GM49',
      6: 'Apostol|Express|Gemini|Piramix|Color|Bódy Magdi|Máté Péter|Szécsi Pál|Koós János|Korda György',
      7: 'Atlas|Scampolo|Echo|Sankó|Nautilus|M7|Tolcsvayék és a Trió|Kormorán|Kolinda|Muzsikás'
    }
  },
  {
    id: 'kr3_hu_magyar_erdelyi_hely',
    group: 'magyarorszag',
    topicTag: 'Földrajz',
    prompt: 'Erdélyi vagy partiumi magyar vonatkozású település, látnivaló',
    hint: 'Pl. Kolozsvár, Brassó, Torockó, Parajd',
    person: false,
    wikiHints: [
      'Erdély és Partium történelmi városai, székelyföldi települései és természeti csodái.',
      'A sóbányák, a szorosok, a várak és a híres főterek mind jól ismertek a magyar utazók körében.',
      'Gondolj Marosvásárhelyre, Nagyváradra, Csíkszeredára, Segesvárra és a Szent Anna-tóra!',
      'A gazdag épített örökség és a vendégszeretet miatt évente sokan látogatnak e tájakra.'
    ],
    enWikiHints: [
      'Hungarian-related towns and landmarks in Transylvania and Partium.',
      'Includes Cluj-Napoca (Kolozsvár), Brașov (Brassó), Torockó, and Praid (Parajd).',
      'Covers Székely Land, salt mines, lakes, and historic castles.'
    ],
    tiers: {
      1: 'Kolozsvár|Brassó|Torockó|Parajd|Nagyvárad|Marosvásárhely|Csíkszereda|Sepsiszentgyörgy|Székelyudvarhely|Szent Anna-tó',
      2: 'Gyilkos-tó|Békási-szoros|Tordai-hasadék|Segesvár|Szeben|Nagyszeben|Temesvár|Arad|Szatmárnémeti|Nagybánya',
      3: 'Szováta|Medve-tó|Korond|Farkaslaka|Gyergyószentmiklós|Kézdivásárhely|Kovászna|Tusnádfürdő|Csíksomlyó|Borszék',
      4: 'Gyulafehérvár|Déva|Vajdahunyad|Törcsvár|Fogaras|Beszterce|Zilah|Nagyenyed|Szentgyörgyi-vár|Székelykő',
      5: 'Körösfő|Kalotaszeg|Bánffyhunyad|Méra|Szék|Válaszút|Bonchida|Kolozs|Torda|Dés',
      6: 'Magyarpalatka|Zetelaka|Varság|Madarasi Hargita|Hargitafürdő|Bálványos|Szejkefürdő|Székelykeresztúr|Barót|Nagybacon',
      7: 'Bözödújfalu|Erdőszentgyörgy|Szászrégen|Marosvécs|Csíkcsicsó|Csíkmadaras|Gyergyóditró|Gyergyószárhegy|Gyimesfelsőlok|Gyimesbükk'
    }
  },
  {
    id: 'kr3_hu_magyar_felvideki_hely',
    group: 'magyarorszag',
    topicTag: 'Földrajz',
    prompt: 'Felvidéki magyar vonatkozású település vagy vár',
    hint: 'Pl. Pozsony, Kassa, Komárom, Krasznahorka',
    person: false,
    wikiHints: [
      'A történelmi Felvidék (ma Szlovákia) magyar vonatkozású városai, várai és történelmi emlékhelyei.',
      'Pozsony és Kassa mellett a Csallóköz, Gömör, a Szepesség és a Mátyusföld települései is ide tartoznak.',
      'Gondolj a Dévényi várra, Rimaszombatra, Érsekújvárra és a Krasznahorkai várra!',
      'A történelmi belvárosok és hegyi erősségek szoros kapcsolatban állnak a magyar történelemmel.'
    ],
    enWikiHints: [
      'Hungarian-related towns and castles in Upper Hungary (Felvidék / Slovakia).',
      'Includes Bratislava (Pozsony), Košice (Kassa), Komárno (Komárom), and Krásna Hôrka.',
      'Covers historic fortresses, spas, and Hungarian-speaking towns.'
    ],
    tiers: {
      1: 'Pozsony|Kassa|Komárom|Krasznahorka|Dunaszerdahely|Érsekújvár|Rimaszombat|Léva|Dévény|Késmárk',
      2: 'Selmecbánya|Körmöcbánya|Besztercebánya|Trencsén|Nyitra|Nagyszombat|Bős|Párkány|Rozsnyó|Losonc',
      3: 'Fülek|Bártfa|Eperjes|Lőcse|Szepesvár|Igló|Poprád|Ótátrafüred|Csorba-tó|Betlér',
      4: 'Galánta|Vágsellye|Somorja|Nagymegyer|Gúta|Ógyalla|Szepsi|Királyhelmec|Tőketerebes|Nagykapos',
      5: 'Nagysurány|Zselíz|Ipolyság|Nagykürtös|Tornalja|Feled|Jolsva|Szádellő|Árva vára|Sztrecsnó',
      6: 'Bajmóc|Csábrág|Füleki vár|Szepesi vár|Beckó|Vöröskő|Dévényi vár|Pozsonyi vár|Somoskő|Sárospatak testvérvárak',
      7: 'Búcs|Kürt|Bátorkeszi|Madar|Izsa|Bősárkány|Vásárút|Diószeg|Tallós|Vízkelet'
    }
  },
  {
    id: 'kr3_hu_magyar_delvideki_hely',
    group: 'magyarorszag',
    topicTag: 'Földrajz',
    prompt: 'Délvidéki vagy kárpátaljai magyar vonatkozású település',
    hint: 'Pl. Újvidék, Szabadka, Munkács, Ungvár',
    person: false,
    wikiHints: [
      'A Délvidék (Vajdaság) és Kárpátalja magyar történelmi, kulturális központjai és városai.',
      'A Tisza, a Duna és a Kárpátok vidéke egyaránt gazdag magyar emlékekben.',
      'Gondolj Zentára, Nagybecskerekre, Beregszászra, Nagyszőlősre és a Vereckei-hágóra!',
      'A szecessziós épületek, várak és helyi hagyományok ma is élő emlékei a közös múltnak.'
    ],
    enWikiHints: [
      'Hungarian-related towns in Vojvodina (Délvidék) and Transcarpathia (Kárpátalja).',
      'Includes Novi Sad (Újvidék), Subotica (Szabadka), Mukachevo (Munkács), and Uzhhorod (Ungvár).',
      'Covers cultural hubs, border towns, and historic sites.'
    ],
    tiers: {
      1: 'Újvidék|Szabadka|Munkács|Ungvár|Beregszász|Zenta|Nagybecskerek|Zombor|Topolya|Palics',
      2: 'Magyarkanizsa|Ada|Óbecse|Törökbecse|Kishegyes|Bácstopolya|Temerin|Becse|Versecz|Pancsova',
      3: 'Nagyszőlős|Huszt|Técső|Rahó|Csap|Szolyva|Munkácsi vár|Ungvári vár|Vereckei-hágó|Körösmező',
      4: 'Horgos|Martonos|Törökkanizsa|Csóka|Feketics|Bácsfeketehegy|Kúla|Verbász|Szenttamás|Mohol',
      5: 'Bácskossuthfalva|Pacsér|Bácsgyulafalva|Gombos|Apatin|Bácspalánka|Bácsszentiván|Kupuszina|Doroszló|Bácska',
      6: 'Mezőkaszony|Dercen|Nagydobrony|Badaló|Bene|Salánk|Tiszaújlak|Visk|Ökörmező|Aknaszlatina',
      7: 'Bátyú|Csonkapapi|Gát|Halábor|Jánosi|Kígyós|Kovászó|Makkosjánosi|Mezővári|Tiszapéterfalva'
    }
  },
  {
    id: 'kr3_hu_magyar_tortenelmi_bor_palinka',
    group: 'magyarorszag',
    topicTag: 'Gasztronómia',
    prompt: 'Magyar pálinka- vagy borfajta, illetve borászati fogalom',
    hint: 'Pl. Tokaji aszú, Bikavér, szilvapálinka',
    person: false,
    wikiHints: [
      'A híres magyar borvidékek jellegzetes szőlőfajtái, borai, pálinkái és borászati kifejezései.',
      'A tokaji aszútól az egri bikavéren át a barack- és szilvapálinkáig sok hungarikum szerepel.',
      'Gondolj a puttonyra, a furmintra, a kékfrankosra és a pálinkafőzés fogalmaira!',
      'A pincészetek és kisüsti főzdék évezredes hagyományokra építkezve dolgoznak.'
    ],
    enWikiHints: [
      'Hungarian pálinka and wine varieties, and winemaking terms.',
      'Includes Tokaji Aszú, Egri Bikavér, Furmint, and plum pálinka.',
      'Covers grape varieties, aging terms, and traditional spirits.'
    ],
    tiers: {
      1: 'Tokaji aszú|Egri bikavér|Szilvapálinka|Barackpálinka|Furmint|Kékfrankos|Hárslevelű|Szamorodni|Olaszrizling|Kadarka',
      2: 'Körtepálinka|Alma pálinka|Megypálinka|Cseresznyepálinka|Birspálinka|Törkölypálinka|Szőlőpálinka|Málnapálinka|Feketeribizli-pálinka|Eperpálinka',
      3: 'Szekszárdi bikavér|Badacsonyi kéknyelű|Cserszegi fűszeres|Irsai Olivér|Sárgamuskotály|Juhfark|Tramini|Zenit|Zöldveltelini|Szürkebarát',
      4: 'Cabernet sauvignon|Cabernet franc|Merlot|Pinot noir|Zweigelt|Portugieser|Kékoportó|Syrah|Rozé|Siller',
      5: 'Aszú|Puttony|Eszencia|Fordítás|Máslás|Késői szüret|Jégbor|Kuvé|Cuvée|Must',
      6: 'Murci|Forralt bor|Fröccs|Nagyfröccs|Kisfröccs|Hosszúlépés|Házmester|Viceházmester|Krampusz|Szüret',
      7: 'Borfőzés|Cefre|Kisüsti|Ágyas pálinka|Ópálinka|Tölgyfahordó|Pince|Borvidék|Szőlővessző|Borkóstoló'
    }
  },
  {
    id: 'kr3_hu_magyar_mezogazdasagi_termeny',
    group: 'magyarorszag',
    topicTag: 'Gazdaság',
    prompt: 'Magyar mezőgazdasági termény vagy hungarikum alapanyag',
    hint: 'Pl. Szentesi paprika, szürkemarha, mangalica',
    person: false,
    wikiHints: [
      'A Kárpát-medence híres tájfajtái, őshonos haszonállatai és földrajzi oltalom alatt álló terményei.',
      'A makói hagyma, a szegedi paprika, a mangalica és a szürkemarha a magyar gasztronómia alapjai.',
      'Gondolj gyümölcsökre, zöldségekre, gabonafajtákra és őshonos háziállatokra!',
      'Az éghajlat és a talaj sajátosságai különleges ízt adnak ezeknek a termékeknek.'
    ],
    enWikiHints: [
      'Hungarian agricultural products and Hungarikum ingredients.',
      'Includes Szentes paprika, Hungarian Grey cattle, Mangalica pig, and Makó onion.',
      'Covers regional crops, heritage livestock, and protected foods.'
    ],
    tiers: {
      1: 'Szentesi paprika|Szegedi fűszerpaprika|Kalocsai fűszerpaprika|Makói hagyma|Magyar szürkemarha|Mangalica|Tokaji szőlő|Szatmári szilva|Gönci kajszibarack|Kecskeméti barack',
      2: 'Akácméz|Magyar akácméz|Hársmez|Gyulai kolbász|Csabai kolbász|Szegedi téliszalámi|Hajdúsági torma|Jászsági dinnye|Hevesi görögdinnye|Békési szilva',
      3: 'Racka juh|Cikta juh|Puli|Pumi|Mudi|Kuvasz|Komondor|Magyar vizsla|Erdélyi kopó|Magyar agár',
      4: 'Kárpát-medencei tönköly|Búza|Kukorica|Napraforgó|Repce|Cukorrépa|Burgonya|Paradicsom|Uborka|Káposzta',
      5: 'Vecsési savanyú káposzta|Szabolcsi alma|Jonathan alma|Idared alma|Nagykőrösi meggy|Érdi bőtermő meggy|Pándy meggy|Újfehértói fürtös meggy|Besztercei szilva|Vilmoskörte',
      6: 'Magyar tarka marha|Magyar félvér|Kisbéri félvér|Shagya arab|Nóniusz|Gidrán|Lipicai|Furioso-North Star|Hucul ló|Magyar hidegvérű',
      7: 'Magyar tyúk|Erdélyi kopasznyakú|Bronzpulyka|Magyar lúd|Fodrostollú lúd|Magyar kacsa|Gyöngytyúk|Tiszai harcsa|Balatoni fogas|Szilvásváradi pisztráng'
    }
  },
  {
    id: 'kr3_hu_magyar_ipari_hagyomany',
    group: 'magyarorszag',
    topicTag: 'Gazdaság',
    prompt: 'Magyar hagyományos mesterség vagy iparág',
    hint: 'Pl. Fazekas, kovács, kékfestő, bőrös',
    person: false,
    wikiHints: [
      'A régi céhes mesterségektől a magyar népi kézművességen át a klasszikus vidéki iparágakig.',
      'A fazekasság, a kékfestés, a kovácsolás és a kosárfonás ma is élő hagyományok.',
      'Gondolj a ruházathoz, a lakáshoz, a mezőgazdasághoz és a fafeldolgozáshoz kapcsolódó szakmákra!',
      'A vásárokban és skanzenekben ma is láthatók ezeknek a régi mesterségeknek az alkotásai.'
    ],
    enWikiHints: [
      'Traditional Hungarian crafts and industries.',
      'Includes potter (fazekas), blacksmith (kovács), blue-dyer (kékfestő), and leatherworker.',
      'Covers historic guild trades and folk handicrafts.'
    ],
    tiers: {
      1: 'Fazekas|Kovács|Kékfestő|Bőrös|Ács|Asztalos|Takács|Szűcs|Csizmadia|Kosárfonó',
      2: 'Kádár|Bognár|Szíjgyártó|Nyerges|Ötvös|Rézműves|Ónöntő|Harangöntő|Üvegfúvó|Szövés',
      3: 'Hímzés|Csipkeverés|Halasi csipke|Matyó hímzés|Kalocsai hímzés|Fafaragás|Csontfaragás|Szarufaragás|Bútorfestés|Mézeskalácsos',
      4: 'Cipész|Varga|Szabó|Kalapos|Sapkás|Gombkötő|Paszományos|Zsinóros|Böjti|Mészáros',
      5: 'Molnár|Pék|Cukrász|Borász|Sörfőző|Pálinkafőző|Hentes|Szappanos|Gyertyaöntő|Tímár',
      6: 'Kőműves|Kőfaragó|Tetőfedő|Bádogos|Lakatos|Esztergályos|Műszerész|Órás|Könyvkötő|Nyomdász',
      7: 'Hálókötő|Halász|Vadkacsa-fogó|Méhész|Pásztor|Juhász|Gulyás|Csikós|Kondás|Bakter'
    }
  },
  {
    id: 'kr3_hu_magyar_falu_tipus_epulet',
    group: 'magyarorszag',
    topicTag: 'Építészet',
    prompt: 'Hagyományos magyar falusi épület, telekrész vagy udvari elem',
    hint: 'Pl. Tornác, gémeskút, csűr, pince',
    person: false,
    wikiHints: [
      'A hagyományos magyar parasztporta épületei, belső terei és udvari kellékei tartoznak ide.',
      'A tornáctól a gémeskúton és a csűrön át a kemencéig minden elemnek megvolt a maga funkciója.',
      'Gondolj a tárolókra, az állattartás épületeire és a kerítésre vagy kapura!',
      'A paraszti udvar rendje gyakorlatias és jól átgondolt térszervezést tükrözött.'
    ],
    enWikiHints: [
      'Traditional Hungarian village buildings, plot parts, and courtyard elements.',
      'Includes porch (tornác), shadoof well (gémeskút), barn (csűr), and cellar (pince).',
      'Covers classic peasant house features and farm structures.'
    ],
    tiers: {
      1: 'Tornác|Gémeskút|Csűr|Pince|Istálló|Góré|Kemence|Kamra|Tisztaszoba|Padlás',
      2: 'Pitvar|Konyha|Szoba|Ól|Disznóól|Tyúkól|Juhakol|Szénatartó|Pajta|Magtár',
      3: 'Hambár|Gólyafészek|Székelykapu|Kerítés|Léc-kerítés|Kiskapu|Nagykapu|Fáskamra|Nyárikonyha|Présház',
      4: 'Borospince|Pincesor|Szérű|Udvar|Baromfiudvar|Kert|Konyhakert|Gyümölcsös|Szőlőskert|Veteményes',
      5: 'Nádtető|Zsúptető|Cseréptető|Fazsindely|Vályogfal|Meszelt fal|Búbos kemence|Sparhelt|Kredenc|Sublót',
      6: 'Mélykút|Kerekeskút|Itató|Vályú|Jászol|Kaptár|Méhes|Galambdúc|Kacsaúsztató|Ganéjdomb',
      7: 'Bütykös|Gádor|Függőfolyosó|Belső udvar|Tornácoszlop|Oromzat|Kürtő|Füstölő|Sütőház|Aszaló'
    }
  },
  {
    id: 'kr3_hu_magyar_szallas_tipus',
    group: 'magyarorszag',
    topicTag: 'Turizmus',
    prompt: 'Magyarországi szállástípus vagy vidéki pihenőhely',
    hint: 'Pl. Panzió, kulcsosház, vendégház, wellnesshotel',
    person: false,
    wikiHints: [
      'A belföldi turizmusban használatos szállástípusok a luxushotelektől a természetközeli kulcsosházakig.',
      'A falusi vendégház, a kemping, a turistaház és a gyógyszálló mind népszerű magyar választás.',
      'Gondolj a Balaton-parti üdülőkre, a hegyi menedékházakra és a városi hostelekre!',
      'Az utóbbi években a jurták, lombházak és ökoszállások is egyre népszerűbbek lettek.'
    ],
    enWikiHints: [
      'Hungarian accommodation types and rural retreats.',
      'Includes guesthouse (panzió), key-house (kulcsosház), vendégház, and wellness hotel.',
      'Covers camping, mountain huts, thermal resorts, and hostels.'
    ],
    tiers: {
      1: 'Panzió|Kulcsosház|Vendégház|Wellnesshotel|Apartman|Kemping|Szálloda|Hotel|Hostel|Turistaház',
      2: 'Gyógyszálló|Kastélyszálló|Büfé|Üdülő|Nyaraló|Hétvégi ház|Faház|Bungaló|Tanya|Falusi szálláshely',
      3: 'Menedékház|Ifjúsági szálló|Diákszálló|Kollégium|Motel|Fogadó|Csárda|Borhotel|Boutique hotel|Apartmanhotel',
      4: 'Glamping|Jurtaszállás|Lombház|Lakóhajó|Lakóautó-park|Sátorhely|Bivakszállás|Vadkempingszállás|Vadászház|Erdészház',
      5: 'Kúria|Major|Birtok|Szőlőbirtok|Pincefalu|Zarándokszállás|Apátsági szállás|Szabadtéri szállás|Lakókocsi|Mobilház',
      6: 'Munkásszálló|Városi apartman|Airbnb|Magánszálláshely|Fizetővendég-szállás|Panzióház|Vendégudvar|Pihenőház|Erdei iskola|Tábor',
      7: 'Gyermektábor|Sporttábor|Úttörőtábor|Kőház|Téglaház|Tanyaház|Préri-ház|Szalmabála-ház|Ökoszállás|Biofarm'
    }
  },
  {
    id: 'kr3_hu_magyar_nyaralasi_regio',
    group: 'magyarorszag',
    topicTag: 'Turizmus',
    prompt: 'Népszerű magyarországi üdülőövezet vagy nyaralási régió',
    hint: 'Pl. Velencei-tó, Tisza-tó, Balaton-felvidék',
    person: false,
    wikiHints: [
      'Magyarország legnépszerűbb belföldi nyaralóhelyei, tavai, hegyvidékei és fürdőrégiói.',
      'A Balaton és környéke mellett a Tisza-tó, a Dunakanyar, a Mátra és az Őrség is sok turistát vonz.',
      'Gondolj a borvidékekre, a folyóparti üdülőterületekre és a történelmi tájegységekre!',
      'Egy hosszú hétvégére vagy nyári szabadságra minden tájegység más élményt kínál.'
    ],
    enWikiHints: [
      'Popular Hungarian holiday areas and vacation regions.',
      'Includes Lake Velence, Lake Tisza, Balaton Uplands, and Danube Bend.',
      'Covers mountain resorts, wine regions, and river retreats.'
    ],
    tiers: {
      1: 'Balaton-felvidék|Velencei-tó|Tisza-tó|Dunakanyar|Mátra|Bükk|Őrség|Tokaj-Hegyalja|Szigetköz|Hortobágy',
      2: 'Balaton déli part|Balaton északi part|Káli-medence|Tihanyi-félsziget|Badacsony|Siófok környéke|Keszthelyi-öböl|Fertő-tó|Mecsek|Villányi borvidék',
      3: 'Zemplén|Bakony|Pilis|Vértes|Gerecse|Börzsöny|Cserhát|Aggteleki-karszt|Bükk-fennsík|Szalajka-völgy',
      4: 'Nyugat-Dunántúl|Közép-Dunántúl|Dél-Dunántúl|Észak-Magyarország|Észak-Alföld|Dél-Alföld|Pannonhalmi borvidék|Egri borvidék|Szekszárdi borvidék|Somlói borvidék',
      5: 'Alpokalja|Kőszegi-hegység|Soproni-hegység|Zalai-dombság|Göcsej|Somogy|Baranya|Ormánság|Gemenc|Baja környéke',
      6: 'Kiskunság|Bács-Kiskun|Jászság|Nagykunság|Nyírség|Szatmár-Bereg|Bodrogköz|Borsod|Heves|Nógrád',
      7: 'Csepel-sziget|Szentendrei-sziget|Ráckevei-Duna|Orfűi tavak|Szelidi-tó|Vadása-tó|Deseda-tó|Tatai Öreg-tó|Hévíz környéke|Zalakaros környéke'
    }
  },
  {
    id: 'kr3_hu_magyar_budapesti_piac_vasar',
    group: 'magyarorszag',
    topicTag: 'Budapest',
    prompt: 'Budapesti piac, bolhapiac vagy tematikus vásár',
    hint: 'Pl. Ecseri piac, Lehel Csarnok, karácsonyi vásár',
    person: false,
    wikiHints: [
      'Budapest híres vásárcsarnokai, régiség- és bolhapiacai, termelői piacai és ünnepi vásárai.',
      'A Nagyvásárcsarnok és a Lehel Csarnok mellett a belvárosi karácsonyi vásárok is világhírűek.',
      'Gondolj a Szimpla termelői piacra, a Bosnyák térire vagy a Fény utcaira!',
      'A friss zöldségektől a lángoson át a régi porcelánokig szinte mindent meg lehet találni.'
    ],
    enWikiHints: [
      'Budapest markets, flea markets, and thematic fairs.',
      'Includes Ecseri flea market, Lehel Csarnok, Great Market Hall, and Christmas fairs.',
      'Covers farmers markets and historic market halls.'
    ],
    tiers: {
      1: 'Ecseri piac|Lehel Csarnok|Nagyvásárcsarnok|Fény utcai piac|Bosnyák téri piac|Vörösmarty téri karácsonyi vásár|Szent István-bazilika előtti vásár|Szimpla termelői piac|Rákóczi téri vásárcsarnok|Hunyadi téri piac',
      2: 'Központi Vásárcsarnok|Batthyány téri vásárcsarnok|Klauzál téri vásárcsarnok|Hold utcai piac|Káposztásmegyeri piac|Kispesti piac|Csepeli piac|Pesterzsébeti piac|Újpesti piac|Óbudai piac',
      3: 'Flórián téri piac|Kőbányai piac|Római-parti piac|Pancs Gasztroplacc|Gozsdu Udvar régiségpiac|Pecsás bolhapiac|Bakancsos bolhapiac|Csarnok|Kálvária téri piac|Újbudai piac',
      4: 'Fehérvári úti vásárcsarnok|Rózsadombi piac|Hegyvidéki piac|Városligeti bolhapiac|Várkert Bazár vásár|Gellért-hegyi piac|Budai Advent|Óbudai Advent|Budaörsi piac|Szentendrei piac',
      5: 'Kiskarácsonyi vásár|Tavaszi vásár|Húsvéti vásár|Mesterségek Ünnepe|Kézműves vásár|Könyvvásár|Lemezbörze|Bélyegbörze|Régiségvásár|Virágpiac',
      6: 'Nagybani piac|Pestszentlőrinci piac|Lőrinci piac|Sashalmi piac|Rákosmenti piac|Soroksári piac|Nagytétényi piac|Budafoki piac|Békásmegyeri piac|Csillaghegyi piac',
      7: 'Márvány utcai piac|Pótkulcs piac|Közraktár piac|Tűzoltó utcai piac|Lövöház utcai piac|Széll Kálmán téri piac|Móricz Zsigmond körtéri piac|Corvin piac|Kálvin téri piac|Blaha Lujza téri piac'
    }
  },
  {
    id: 'kr3_hu_magyar_magyaros_edesseg',
    group: 'magyarorszag',
    topicTag: 'Gasztronómia',
    prompt: 'Ismert magyar édességmárka vagy bolti nasi',
    hint: 'Pl. Negro, Dunakavics, Balaton szelet, Pilotakeksz',
    person: false,
    wikiHints: [
      'A magyar boltok polcairól jól ismert klasszikus és modern csokoládék, cukorkák, kekszek és rágcsálnivalók.',
      'A Túró Rudi, a Sport szelet, a Negro és a Dunakavics generációk óta kedvenc.',
      'Gondolj a győri kekszekre, a csokis drazsékra, a nápolyikra és a sós ropogtatnivalókra!',
      'Sok édesség csomagolása és íze évtizedek óta szinte változatlan.'
    ],
    enWikiHints: [
      'Well-known Hungarian candy brands and store-bought snacks.',
      'Includes Negro, Dunakavics, Balaton szelet, Túró Rudi, and Pilóta keksz.',
      'Covers classic retro sweets, biscuits, and chocolate bars.'
    ],
    tiers: {
      1: 'Negro|Dunakavics|Balaton szelet|Pilóta keksz|Túró Rudi|Sport szelet|Pöttyös|Tibi csoki|Francia drazsé|Zizi',
      2: 'Boci csoki|Piros Mogyorós|Szerencsi csoki|Kakaós csiga|Mignon|Krémesszelet|Győri Édes|Albert keksz|Háztartási keksz|Piskótatallér',
      3: 'Vaníliás karika|Zebra|Téli fagyi|Kókuszgolyó|Szaloncukor|Selyemcukor|Dianás cukor|Málnás cukor|Kakasnyalóka|Vattacukor',
      4: 'Puffasztott rizs|Kukorica golyó|Kuki|Pufi|Ropi|Nógrádi ropogós|Sós pálcika|Perecek|Kráter|Bátony',
      5: 'Nápolyi|Magyaros nápolyi|Kakaós nápolyi|Citromos nápolyi|Sárgabarackos piskóta|Boci|Szerencsi kakaó|Bambino|Csokoládé szivar|Párizsi kocka',
      6: 'Magyar vajas keksz|Győri JóReggelt!|Győri Zabfalatok|Tibi étcsoki|Tibi tejcsoki|Szamba|Karamell|Mézes puszedli|Törökméz|Macskanyelv',
      7: 'Duna csokoládé|Csokis banán|Vadász csoki|Melba kocka|Párizsi krém|Konyakmeggy|Aranytallér|Csoki mikulás|Csoki nyúl|Zselés szaloncukor'
    }
  },
  {
    id: 'kr3_hu_magyar_gyogyito_viz',
    group: 'magyarorszag',
    topicTag: 'Turizmus',
    prompt: 'Magyarországi gyógyvíz, ásványvízforrás vagy gyógyhely',
    hint: 'Pl. Hévízi-tó, Hajdúszoboszló, Lukács-fürdő',
    person: false,
    wikiHints: [
      'Magyarország fürdőnagyhatalom: több száz termál-, gyógy- és ásványvízforrással rendelkezik.',
      'A budapesti történelmi fürdők mellett a vidéki gyógyvárosok és ásványvízmárkák is ide tartoznak.',
      'Gondolj Hévízre, Bükre, Zalakarosra, Sárvárra, Parádfürdőre és a Szentkirályi vízre!',
      'A gyógyhatású forrásokra épülő fürdőkultúra már a római és török korban is virágzott.'
    ],
    enWikiHints: [
      'Hungarian medicinal waters, mineral water springs, and spa towns.',
      'Includes Lake Hévíz, Hajdúszoboszló, Lukács Bath, and Szentkirályi.',
      'Covers Budapest thermal baths and famous rural health resorts.'
    ],
    tiers: {
      1: 'Hévízi-tó|Hajdúszoboszló|Lukács-fürdő|Széchenyi-fürdő|Gellért-fürdő|Rudas-fürdő|Zalakaros|Bükfürdő|Sárvár|Gyula',
      2: 'Harkány|Egerszalók|Demjén|Bogács|Mezőkövesd Zsóry|Miskolctapolca Barlangfürdő|Békéscsaba|Makó Hagymatikum|Orosháza Gyopárosfürdő|Cserkeszőlő',
      3: 'Király-fürdő|Veli bej fürdő|Dandár-fürdő|Paskál-fürdő|Palatinus|Dagály|Római-fürdő|Csillaghegyi|Szentkirályi|Theodora',
      4: 'Parádfürdő|Bükkszék|Kékkút|Márta-forrás|Kossuth-forrás|Hunyadi János keserűvíz|Ferenc József keserűvíz|Mira keserűvíz|Salvator-víz|Apenta',
      5: 'Margit-szigeti források|Szent Margit gyógyvíz|Visegrádi forrás|Ráckeve|Agárd|Velence|Mórahalom|Kiskunmajsa|Cegléd|Szolnok',
      6: 'Debrecen Aquaticum|Nyíregyháza Sóstó|Hajdúnánás|Tiszakécske|Kiskőrös|Kiskunhalas|Tamási|Igal|Kaposvár|Szigetvár',
      7: 'Balf|Hegykő|Lenti|Letenye|Nagyatád|Marcali|Csisztafürdő|Pápa|Celldömölk|Lipót'
    }
  }
);
