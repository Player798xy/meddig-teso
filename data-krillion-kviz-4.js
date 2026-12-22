window.MEDDIG_CATEGORIES = window.MEDDIG_CATEGORIES || [];
window.MEDDIG_CATEGORIES.push(
  {
    id: 'kr3_kviz_emlos_rend',
    group: 'kviz',
    topicTag: 'Biológia',
    prompt: 'Emlősök rendje vagy állatcsoportja',
    hint: 'Pl. Főemlősök, ragadozók, cetek, erszényesek',
    person: false,
    wikiHints: ['emlősök', 'rendszertan', 'gerincesek', 'állatrend'],
    enWikiHints: ['mammal orders', 'taxonomy', 'Mammalia'],
    tiers: {
      1: 'Főemlősök|Ragadozók|Rágcsálók|Cetek|Erszényesek|Párosujjú patások|Páratlanujjú patások|Denevérek|Rovarevők|Ormányosok',
      2: 'Nyúlalakúak|Fókák|Páncélosok|Lajhárok|Hangyászok|Delfinek|Bálnák|Kérődzők|Macskafélék|Kutyafélék',
      3: 'Medvefélék|Menyétfélék|Hiénák|Cibethiéna-félék|Mongúzfélék|Mosómedvefélék|Rozmárfélék|Fülesfókák|Valódi fókák|Tobzoskák',
      4: 'Tengeri tehenek|Szirtiborzok|Földimalacok|Cickányalakúak|Vakondfélék|Sünfélék|Repülőmakik|Mókusfélék|Hódfélék|Sülfélék',
      5: 'Egérfélék|Pelefélék|Ugróegérfélék|Tengerimalacfélék|Kapybarafélék|Csincsillafélék|Kengurufélék|Koalafélék|Vombatfélék|Oposszumfélék',
      6: 'Törpeerszényesek|Erszényes vakondok|Erszényes ragadozók|Kloákások|Kacsacsőrű emlősök|Hangyászsünök|Ujjashangyászok|Csőrfogúak|Fátyolos denevérek|Közönséges denevérek',
      7: 'Bűzösborzfélék|Redősfogúak|Pókfarkú oposszumok|Cickányoposszumok|Bandikútok|Kúszóerszényesek|Repülőmókusok|Ugróerszényesek|Földi lajhárok|Sertéscetfélék'
    }
  },
  {
    id: 'kr3_kviz_madar_csoport',
    group: 'kviz',
    topicTag: 'Biológia',
    prompt: 'Madárrend vagy jellegzetes madárcsoport',
    hint: 'Pl. Gázlómadarak, énekesmadarak, papagájok, sirályok',
    person: false,
    wikiHints: ['madarak', 'madárrend', 'ornitológia', 'gerincesek'],
    enWikiHints: ['bird orders', 'ornithology', 'Aves'],
    tiers: {
      1: 'Énekesmadarak|Ragadozó madarak|Baglyok|Papagájok|Sirályok|Kacsák|Libák|Hattyúk|Gólyák|Darvak',
      2: 'Harkályok|Galambok|Pulykák|Fácánok|Struccok|Pingvinek|Flamingók|Pelikánok|Gémek|Récék',
      3: 'Kárókatonák|Fregattmadarak|Albatroszok|Viharmadarak|Gázlómadarak|Lilealakúak|Szalonkák|Cankók|Csérek|Alkaalakúak',
      4: 'Kolibrik|Sarlósfecskék|Jégmadarak|Búbosbankák|Gyurgyalagok|Szalakóták|Kakukkok|Fekete rigók|Cinkék|Fecskék',
      5: 'Pacsirták|Pintyek|Sármányok|Varjak|Hollók|Szarkák|Szajkók|Verebek|Seregélyek|Rigók',
      6: 'Kivi|Kazuár|Emu|Nandu|Tinamuk|Pusztaityúk-alakúak|Gólyaalkatúak|Íbiszek|Kanalasgémek|Tukánok',
      7: 'Hoacin|Turákók|Egérmadarak|Madagaszkári kakukkok|Kagú|Szövőseregélyek|Lappantyúk|Búvártyúkok|Fényfácánok|Kacagójancsik'
    }
  },
  {
    id: 'kr3_kviz_kozet_tipus',
    group: 'kviz',
    topicTag: 'Földtan',
    prompt: 'Kőzetfajta vagy földtani képződmény',
    hint: 'Pl. Gránit, bazalt, mészkő, márvány, homokkő',
    person: false,
    wikiHints: ['kőzet', 'földtan', 'geológia', 'ásványtan'],
    enWikiHints: ['rock type', 'geology', 'petrology'],
    tiers: {
      1: 'Gránit|Bazalt|Mészkő|Márvány|Homokkő|Pala|Dolomit|Láva|Magma|Kavics',
      2: 'Obszidián|Habkő|Andezit|Riolit|Kvarcit|Gneisz|Agyagpala|Konglomerátum|Breccsa|Gipsz',
      3: 'Tufa|Travertin|Sztalaktit|Sztalagmit|Cseppkő|Barlang|Szikla|Dűne|Lösz|Tőzeg',
      4: 'Kősó|Anhidrit|Krétakő|Kovakő|Tűzkő|Jáspis|Ametiszt|Kvarc|Földpát|Csillám',
      5: 'Diorit|Gabbró|Szienit|Peridotit|Kimberlit|Bauxit|Kaolin|Bentonit|Zeolit|Opalit',
      6: 'Eklogit|Amfibolit|Fillit|Márga|Aleurolit|Szandzsit|Ignimbrit|Pumit|Dacit|Trachit',
      7: 'Pegmatit|Aplit|Lamprofir|Karbonatit|Komatiit|Skarn|Milonit|Szilikatit|Sziltkő|Oolit'
    }
  },
  {
    id: 'kr3_kviz_oszlelet_faj',
    group: 'kviz',
    topicTag: 'Földtan',
    prompt: 'Őskori élőlény vagy földtani ősmaradvány',
    hint: 'Pl. Trilobita, ammonitesz, mamut, kardfogú tigris',
    person: false,
    wikiHints: ['őslénytan', 'paleontológia', 'fosszília', 'dinoszaurusz'],
    enWikiHints: ['fossil', 'paleontology', 'prehistoric life'],
    tiers: {
      1: 'Mamut|Kardfogú tigris|Tyrannosaurus rex|Triceratops|Stegosaurus|Velociraptor|Brachiosaurus|Trilobita|Ammonitesz|Pterodactylus',
      2: 'Diplodocus|Allosaurus|Ankylosaurus|Spinosaurus|Plesiosaurus|Ichthyosaurus|Mosasaurus|Barlangi medve|Óriásszarvas|Gyapjas orrszarvú',
      3: 'Archaeopteryx|Dimetrodon|Iguanodon|Parasaurolophus|Carnotaurus|Giganotosaurus|Pteranodon|Quetzalcoatlus|Belemnitesz|Nautilus',
      4: 'Brachiopoda|Graptolita|Tengerililiom|Meganeura|Arthropleura|Dunkleosteus|Megalodon|Titanozaurousz|Óriáslajhár|Dodo',
      5: 'Smilodon|Indricotherium|Andrewsarchus|Basilosaurus|Phorusrhacos|Tiktaalik|Coelacanth|Hallucigenia|Anomalocaris|Opabinia',
      6: 'Ediacara-fauna|Stromatolita|Nummulitesz|Rudista|Inoceramus|Mosaszaurusz|Kronosaurus|Liopleurodon|Gorgonopsida|Cynodonta',
      7: 'Wiwaxia|Mareia|Pikaia|Conodonta|Eurypterida|Tully-szörny|Helicoprion|Xiphactinus|Daeodon|Paraceratherium'
    }
  },
  {
    id: 'kr3_kviz_matematika_ag',
    group: 'kviz',
    topicTag: 'Matematika',
    prompt: 'A matematika egyik területe vagy fogalma',
    hint: 'Pl. Geometria, algebra, valószínűségszámítás, integrál',
    person: false,
    wikiHints: ['matematika', 'algebra', 'geometria', 'analízis'],
    enWikiHints: ['mathematics', 'branch of mathematics', 'calculus'],
    tiers: {
      1: 'Geometria|Algebra|Számtan|Trigonometria|Valószínűségszámítás|Statisztika|Integrál|Derivált|Egyenlet|Függvény',
      2: 'Mátrix|Vektor|Kombinatorika|Számelmélet|Logika|Halmazelmélet|Topológia|Analízis|Logaritmus|Hatvány',
      3: 'Törtek|Prímszám|Irracionális szám|Komplex szám|Sorozat|Határérték|Polinom|Determináns|Függvénytan|Gráfelmélet',
      4: 'Differenciálegyenlet|Vektoranalízis|Absztrakt algebra|Csoportelmélet|Gyűrűelmélet|Testelmélet|Kategóriaelmélet|Játékelmélet|Kódoláselmélet|Kriptográfia',
      5: 'Fraktál|Káoszelmélet|Operációkutatás|Lineáris programozás|Numerikus analízis|Diszkrét matematika|Mértékelmélet|Funkcionálanalízis|Harmónikus analízis|Differenciálgeometria',
      6: 'Algebrai geometria|Algebrai topológia|Homológia|Kohomológia|Csomóelmélet|Riemann-geometria|Projektív geometria|Euklideszi geometria|Nemeuklideszi geometria|Hiperbolikus geometria',
      7: 'Ergo-elmélet|K-elmélet|Toposz-elmélet|Modellelmélet|Bizonyításelmélet|Rekurzióelmélet|Sztochasztikus kalkulus|Izoperimetria|Tenzoranalízis|Lie-algebra'
    }
  },
  {
    id: 'kr3_kviz_statisztika_fogalom',
    group: 'kviz',
    topicTag: 'Matematika',
    prompt: 'Statisztikai vagy adatelemzési fogalom',
    hint: 'Pl. Átlag, medián, szórás, korreláció, grafikon',
    person: false,
    wikiHints: ['statisztika', 'adatelemzés', 'valószínűség', 'diagram'],
    enWikiHints: ['statistics', 'data analysis', 'probability'],
    tiers: {
      1: 'Átlag|Medián|Módusz|Szórás|Korreláció|Grafikon|Diagram|Százalék|Valószínűség|Minta',
      2: 'Populáció|Eloszlás|Normális eloszlás|Variancia|Kvartilis|Percentilis|Hisztogram|Oszlopdiagram|Kördiagram|Vonaldiagram',
      3: 'Regresszió|Hipotézisvizsgálat|Konfidenciaintervallum|P-érték|Szignifikancia|Kiugró érték|Ferde eloszlás|Csúcsosság|Kovariancia|Klaszterezés',
      4: 'Bayes-tétel|Chi-négyzet próba|T-próba|ANOVA|Faktoranalízis|Főkomponens-analízis|Idősor|Mozgóátlag|Autokorreláció|Mintavétel',
      5: 'Torzítás|Szórásnégyzet|Alapeloszlás|Binomiális eloszlás|Poisson-eloszlás|Exponenciális eloszlás|Egyenletes eloszlás|Z-pontszám|Box-plot|Szórásdiagram',
      6: 'Maximum likelihood|Bootstrap|Monte Carlo-szimuláció|Keresztvalidáció|Klaszteranalízis|Logisztikus regresszió|Multikollinearitás|Heteroszkedaszticitás|Endogenitás|R-négyzet',
      7: 'Cramer-Rao alsó korlát|Fisher-információ|Kullback-Leibler divergencia|Kolmogorov-Smirnov próba|Mann-Whitney próba|Kruskal-Wallis próba|Spearman-féle rangkorreláció|Kendall-tau|Kaplan-Meier görbe|Cox-modell'
    }
  },
  {
    id: 'kr3_kviz_informatika_fogalom',
    group: 'kviz',
    topicTag: 'Informatika',
    prompt: 'Informatikai vagy hálózati alapfogalom',
    hint: 'Pl. Algoritmus, adatbázis, IP-cím, titkosítás',
    person: false,
    wikiHints: ['informatika', 'számítástechnika', 'hálózat', 'adatbázis'],
    enWikiHints: ['computer science', 'networking', 'information technology'],
    tiers: {
      1: 'Algoritmus|Adatbázis|IP-cím|Titkosítás|Szerver|Kliens|Internet|Böngésző|Operációs rendszer|Hardver',
      2: 'Szoftver|Hálózat|Router|Switch|Modem|Wi-Fi|Bluetooth|DNS|HTTP|HTTPS',
      3: 'TCP/IP|UDP|FTP|SSH|SMTP|MAC-cím|Alhálózat|Átjáró|Proxy|VPN',
      4: 'Felhőalapú számítástechnika|Virtualizáció|Konténer|Docker|Kubernetes|API|REST|JSON|XML|SQL',
      5: 'NoSQL|Gyorsítótár|Memória|CPU|GPU|SSD|HDD|Fájlrendszer|Kernel|Folyamat',
      6: 'Szálkezelés|Holtpont|Semafor|Mutex|Terheléselosztás|CDN|Mikroszolgáltatás|Monolit|WebSocket|GraphQL',
      7: 'BGP|OSPF|MPLS|VLAN|NAT|ARP|ICMP|SNMP|LDAP|Kerberos'
    }
  },
  {
    id: 'kr3_kviz_programozas_fogalom',
    group: 'kviz',
    topicTag: 'Informatika',
    prompt: 'Programozási fogalom vagy adatszerkezet',
    hint: 'Pl. Ciklus, függvény, változó, tömb, objektum',
    person: false,
    wikiHints: ['programozás', 'adatszerkezet', 'szoftverfejlesztés', 'algoritmus'],
    enWikiHints: ['programming', 'data structure', 'software engineering'],
    tiers: {
      1: 'Ciklus|Függvény|Változó|Tömb|Objektum|Osztály|String|Logikai érték|Feltétel|Elágazás',
      2: 'Lista|Verem|Sor|Fa|Gráf|Hash tábla|Rekurzió|Iteráció|Metódus|Paraméter',
      3: 'Konstruktor|Öröklődés|Polimorfizmus|Egységbezárás|Absztrakció|Interfész|Generikus|Kivételkezelés|Mutató|Referencia',
      4: 'Szótár|Halmaz|Kupac|Láncolt lista|Bináris fa|AVL-fa|Trie|Lambda|Closure|Callback',
      5: 'Aszinkron|Promise|Async/Await|Generátor|Dekorátor|Névterület|Modul|Csomag|Könyvtár|Keretrendszer',
      6: 'Fordító|Értelmező|Bytecode|Virtuális gép|Szemétgyűjtés|Memóriaszivárgás|Veremtúlcsordulás|Túlterhelés|Szinguláris minta|Tervezési minta',
      7: 'Monád|Funktor|Kovariancia|Kontravariancia|Típuskövetkeztetés|Végrekurzió|Szimbolikus végrehajtás|Szemantikus elemzés|Lexikális elemzés|Absztrakt szintaxisfa'
    }
  },
  {
    id: 'kr3_kviz_ai_technologia',
    group: 'kviz',
    topicTag: 'Informatika',
    prompt: 'Mesterséges intelligenciával vagy gépi tanulással kapcsolatos fogalom',
    hint: 'Pl. Neurális háló, nagy nyelvi modell, chatbot',
    person: false,
    wikiHints: ['mesterséges intelligencia', 'gépi tanulás', 'neurális háló', 'AI'],
    enWikiHints: ['artificial intelligence', 'machine learning', 'deep learning'],
    tiers: {
      1: 'Neurális háló|Nagy nyelvi modell|Chatbot|Gépi tanulás|Mélytanulás|Prompt|Algoritmus|Adathalmaz|Tanítás|Előrejelzés',
      2: 'Felügyelt tanulás|Felügyelet nélküli tanulás|Megerősítéses tanulás|Képfelismerés|Beszédfelismerés|Természetes nyelvfeldolgozás|Transformer|Token|Hallucináció|Finomhangolás',
      3: 'Konvolúciós háló|Rekurrens háló|Döntési fa|Véletlen erdő|Támogatóvektor-gép|Lineáris regresszió|Klaszterezés|Túlillesztés|Alulillesztés|Súlyok',
      4: 'Visszaterjesztés|Gradiens ereszkedés|Aktivációs függvény|Veszteségfüggvény|Batch|Epoch|Tanulási ráta|Dropout|Normalizálás|Beágyazás',
      5: 'Figyelemmechanizmus|Önfigyelem|Generatív modell|Diffúziós modell|Autoenkóder|GAN|Transzfertanulás|Zero-shot|Few-shot|RAG',
      6: 'Kvantálás|Tudásdesztilláció|MoE|RLHF|LoRA|Vektoradatbázis|Szaliencia|Interpretálhatóság|Adversarial attack|Előítélet',
      7: 'Latens tér|Variációs autoenkóder|Markovi döntési folyamat|Q-tanulás|Policy gradient|Hyperparaméter-optimalizálás|Bayes-féle neurális háló|Gráf neurális háló|Kapszulaháló|Kolmogorov-Arnold háló'
    }
  },
  {
    id: 'kr3_kviz_kiberbiztonsag',
    group: 'kviz',
    topicTag: 'Informatika',
    prompt: 'Kiberbiztonsági fogalom, fenyegetés vagy védelem',
    hint: 'Pl. Tűzfal, jelszó, adathalászat, vírusirtó',
    person: false,
    wikiHints: ['kiberbiztonság', 'információbiztonság', 'vírus', 'tűzfal'],
    enWikiHints: ['cybersecurity', 'information security', 'malware'],
    tiers: {
      1: 'Tűzfal|Jelszó|Adathalászat|Vírusirtó|Vírus|Kártevő|Zsarolóvírus|Hacker|Titkosítás|VPN',
      2: 'Kétfaktoros hitelesítés|Trójai faló|Féreg|Kémprogram|Reklámprogram|DDoS|BIZTONSÁGI MENTÉS|Frissítés|Sérülékenység|Zero-day',
      3: 'Szociális manipuláció|Brute force|SQL injekció|XSS|Közbeékelődéses támadás|Botnet|Keylogger|Rootkit|Backdoor|Sandbox',
      4: 'Behatolásvizsgálat|Etikus hacker|SIEM|IDS|IPS|DMZ|WAF|MFA|SSO|OAuth',
      5: 'Nyilvános kulcsú titkosítás|Szimmetrikus titkosítás|Hash|Digitális aláírás|Tanúsítvány|PKI|TLS|SSL|AES|RSA',
      6: 'Nulla bizalom|Honeypot|Fuzzing|Kifeszítés|Red team|Blue team|Bug bounty|Threat intelligence|IOC|SOC',
      7: 'Side-channel attack|Spectre|Meltdown|Buffer overflow|ROP|Privilege escalation|Lateral movement|APT|STUXNET|Kerberoasting'
    }
  },
  {
    id: 'kr3_kviz_orvosi_vizsgalat',
    group: 'kviz',
    topicTag: 'Orvostudomány',
    prompt: 'Orvosi diagnosztikai eljárás vagy vizsgálat',
    hint: 'Pl. EKG, röntgen, MRI, vérvétel, ultrahang',
    person: false,
    wikiHints: ['diagnosztika', 'orvosi vizsgálat', 'radiológia', 'labor'],
    enWikiHints: ['medical test', 'diagnostic procedure', 'imaging'],
    tiers: {
      1: 'EKG|Röntgen|MRI|Vérvétel|Ultrahang|CT|Vizeletvizsgálat|Vérnyomásmérés|Lázmérés|Sztetoszkóp',
      2: 'Mammográfia|Endoszkópia|Kolonoszkópia|Gasztroszkópia|Biopszia|Allergiateszt|PCR-teszt|Gyorsteszt|Hallásvizsgálat|Látásvizsgálat',
      3: 'EEG|EMG|PET-CT|Szcintigráfia|Angiográfia|Szívkatéterezés|Spirometria|Ergometria|Holter-monitor|ABPM',
      4: 'Lumbálpunkció|Csontsűrűség-mérés|DEXA|Szövettan|Citológia|Kenetvétel|Vércukorterhelés|Hemoglobin A1c|CRP|Vérsüllyedés',
      5: 'Bronchoszkópia|Cisztozkópia|Artroszkópia|Laparoszkópia|Kolposzkópia|Dermatoszkópia|Otoszkópia|Oftalmoszkópia|Tonometria|Doppler-ultrahang',
      6: 'Echokardiográfia|Szívultrahang|Tranzesofageális echo|Kapszulaendoszkópia|Pletizmográfia|Kardiotokográfia|Amniocentézis|Kóriohártya-biopszia|Elasztográfia|Fluoreszcein-angiográfia',
      7: 'Elektronisztamográfia|Videolaringoszkópia|Impedancia-pH-metria|Manometria|Kvantitatív szenzoros tesztelés|Vizuális kiváltott válasz|Szomatosenzoros kiváltott válasz|Hibrid PET-MRI|Kettős energiájú CT|Mikroszkópos poliangiográfia'
    }
  },
  {
    id: 'kr3_kviz_orvosi_szakma',
    group: 'kviz',
    topicTag: 'Orvostudomány',
    prompt: 'Orvosi szakterület vagy szakorvos elnevezése',
    hint: 'Pl. Kardiológus, neurológus, ortopéd, altatóorvos',
    person: false,
    wikiHints: ['orvostudomány', 'szakorvos', 'gyógyászat', 'klinika'],
    enWikiHints: ['medical specialty', 'physician', 'medicine'],
    tiers: {
      1: 'Kardiológus|Neurológus|Ortopéd|Altatóorvos|Sebész|Gyermekorvos|Háziorvos|Fogorvos|Szemész|Fül-orr-gégész',
      2: 'Bőrgyógyász|Nőgyógyász|Urológus|Pszichiáter|Belgyógyász|Tüdőgyógyász|Gasztroenterológus|Endokrinológus|Onkológus|Radiológus',
      3: 'Reumatológus|Hematológus|Nefrológus|Traumatológus|Idegsebész|Plasztikai sebész|Szívsebész|Érsebész|Patológus|Infektológus',
      4: 'Allergológus|Immunológus|Szexológus|Andrológus|Gerontológus|Sportorvos|Üzemorvos|Mentőorvos|Igazságügyi orvosszakértő|Sürgősségi orvos',
      5: 'Neonatológus|Szájsebész|Parodontológus|Ortodoncia|Foniatria|Audiológus|Diabetológus|Hepatológus|Proktológus|Nukleáris medicina',
      6: 'Intenzív terápiás szakorvos|Oxiológus|Farmakológus|Epidemiológus|Genetikus|Mikrobiológus|Virológus|Toksikológus|Palliativ orvos|Fájdalomspecialista',
      7: 'Bariatriai sebész|Kraniofaciális sebész|Uro-onkológus|Neuro-radiológus|Intervenciós kardiológus|Gyermekpszichiáter|Perinatológus|Epileptológus|Szomnológus|Hematopatológus'
    }
  },
  {
    id: 'kr3_kviz_tapanyag_vitamin',
    group: 'kviz',
    topicTag: 'Orvostudomány',
    prompt: 'Tápanyag, ásványi anyag vagy étrend-összetevő',
    hint: 'Pl. Fehérje, szénhidrát, vas, kalcium, omega-3',
    person: false,
    wikiHints: ['tápanyag', 'vitamin', 'ásványi anyag', 'táplálkozás'],
    enWikiHints: ['nutrient', 'vitamin', 'mineral', 'nutrition'],
    tiers: {
      1: 'Fehérje|Szénhidrát|Zsír|Vas|Kalcium|Magnézium|C-vitamin|D-vitamin|A-vitamin|E-vitamin',
      2: 'B-vitamin|K-vitamin|Cink|Kálium|Nátrium|Foszfor|Jód|Szelén|Réz|Rost',
      3: 'Omega-3|Omega-6|Folsav|Biotin|Niacin|Riboflavin|Tiamin|B12-vitamin|B6-vitamin|Mangán',
      4: 'Króm|Molibdén|Fluor|Klór|Kén|Kolin|Inozitol|Aminosav|Esszenciális zsírsav|Antioxidáns',
      5: 'Bétakarotin|Likopin|Lutein|Zeaxantin|Kvercetin|Resveratrol|Polifenol|Flavonoid|Koffein|Taurin',
      6: 'L-karnitin|Kreatin|Glutamin|Leucin|Izoleucin|Valin|Lizin|Metionin|Triptofán|Fenilalanin',
      7: 'Kobalamin|Piridoxin|Pantoténsav|Tokoferol|Fillokinon|Menakinon|Retinol|Kolekalciferol|Ergokalciferol|Coenzim Q10'
    }
  },
  {
    id: 'kr3_kviz_immunitas_fogalom',
    group: 'kviz',
    topicTag: 'Orvostudomány',
    prompt: 'Immunrendszerrel vagy járványtannal kapcsolatos fogalom',
    hint: 'Pl. Antitest, vakcina, járvány, karantén, allergia',
    person: false,
    wikiHints: ['immunrendszer', 'járványtan', 'vakcina', 'antitest'],
    enWikiHints: ['immune system', 'epidemiology', 'vaccine'],
    tiers: {
      1: 'Antitest|Vakcina|Járvány|Karantén|Allergia|Fertőzés|Vírus|Baktérium|Fehérvérsejt|Gyulladás',
      2: 'Immunválasz|Antigén|Láz|Oltás|Védőoltás|Pandémia|Epidémia|Endémia|Tünet|Lappangási idő',
      3: 'T-sejt|B-sejt|Makrofág|Limfocita|Nyirokcsomó|Lép|Csecsemőmirigy|Autoimmun|Immunhiány|Anafilaxia',
      4: 'Citokin|Interferon|Komplement|Immunglobulin|Nyájimmunitás|Keresztreakció|Hordozó|Aszimptomatikus|Kórokozó|Elkülönítés',
      5: 'Incidencia|Prevalencia|Mortalitás|Letalitás|R-szám|Kontaktkutatás|Átfertőzöttség|Mutáció|Variáns|Klinikai vizsgálat',
      6: 'Veleszületett immunitás|Szerzett immunitás|Humorális immunitás|Sejtközvetített immunitás|Dendritikus sejt|Természetes ölősejt|Hisztamin|Hízósejt|Eozinofil|Bazofil',
      7: 'Citokinvihar|Antigénsodródás|Antigénváltás|Szeroprevalencia|Kórházi fertőzés|Nozokomiális|Zoonózis|Vektor|Rezervoár|Fagocitózis'
    }
  },
  {
    id: 'kr3_kviz_klasszikus_zene_hangszer',
    group: 'kviz',
    topicTag: 'Zene',
    prompt: 'Szimfonikus zenekarban használt hangszer',
    hint: 'Pl. Hegedű, cselló, oboa, üstdob, hárfa',
    person: false,
    wikiHints: ['szimfonikus zenekar', 'hangszer', 'komolyzene', 'zene'],
    enWikiHints: ['orchestra instrument', 'classical music', 'symphony'],
    tiers: {
      1: 'Hegedű|Brácsa|Cselló|Nagybőgő|Fuvola|Klarinét|Oboa|Fagott|Trombita|Hárfa',
      2: 'Kürt|Harsona|Tuba|Üstdob|Zongora|Cseleszta|Xilofon|Triangulum|Cintányér|Nagydob',
      3: 'Kisdob|Pikoló|Angolkürt|Basszusklarinét|Kontrafagott|Vibrafon|Marimba|Harangjáték|Gong|Tam-tam',
      4: 'Tamburin|Kasztanyetta|Krótali|Tubuláris harangok|Alt fuvola|Basszusfuvola|Kornett|Szárnykürt|Eufónium|Bazooka',
      5: 'Csembaló|Orgona|Klavichord|Lant|Mandolin|Szaxofon|Tenorharsona|Basszusharsona|Bassetkürt|Duda',
      6: 'Heckelfon|Oboa d amore|Viola da gamba|Barokkfagott|Serpent|Ophicleide|Wagner-tuba|Kettős hárfa|Csengőfa|Békasíp',
      7: 'Sarrusofon|Ondes Martenot|Teremin|Glass harmonika|Cimbalom|Kantele|Baryton|Lira|Pisztoly|Szélképző gép'
    }
  },
  {
    id: 'kr3_kviz_zenei_formak',
    group: 'kviz',
    topicTag: 'Zene',
    prompt: 'Komolyzenei műfaj vagy zenei forma',
    hint: 'Pl. Szimfónia, szonáta, fúga, koncert, rekviem',
    person: false,
    wikiHints: ['zenei forma', 'komolyzene', 'szimfónia', 'opera'],
    enWikiHints: ['musical form', 'classical genre', 'symphony'],
    tiers: {
      1: 'Szimfónia|Szonáta|Fúga|Koncert|Rekviem|Opera|Operett|Balett|Keringő|Etűd',
      2: 'Prelúdium|Noktürn|Rapszódia|Ballada|Szvit|Oratórium|Kantáta|Mise|Kánon|Szerenád',
      3: 'Vonósnégyes|Kamarazene|Variáció|Rondó|Scherzo|Menüett|Polonéz|Mazurka|Impromptu|Tokkáta',
      4: 'Passacaglia|Chaconne|Nyitány|Intermezzo|Dal|Madrigál|Motetta|Korál|Gregorián|Szimfonikus költemény',
      5: 'Szonátaforma|Téma és variációk|Kettősverseny|Concerto grosso|Sinfonia concertante|Passió|Magnificat|Te Deum|Stabat Mater|Liturgiás dráma',
      6: 'Fantázia|Kapricció|Humoreszk|Berceuse|Barcarolle|Bolero|Tarantella|Gavotte|Sarabande|Allemande',
      7: 'Ricercar|Canzona|Trio-szonáta|Körének|Organum|Kontrafaktum|Quodlibet|Basso ostinato|Szólókoncert|Dodekafónia'
    }
  },
  {
    id: 'kr3_kviz_muveszeti_technika',
    group: 'kviz',
    topicTag: 'Művészet',
    prompt: 'Képzőművészeti technika vagy eljárás',
    hint: 'Pl. Freskó, olajfestés, akvarell, rézkarc, mozaik',
    person: false,
    wikiHints: ['képzőművészet', 'festészet', 'grafika', 'technika'],
    enWikiHints: ['art technique', 'painting', 'printmaking'],
    tiers: {
      1: 'Freskó|Olajfestés|Akvarell|Rézkarc|Mozaik|Tempera|Pasztell|Akril|Gouache|Szénrajz',
      2: 'Ceruzarajz|Tusrajz|Kollázs|Linómetszet|Fametszet|Litográfia|Szitanyomás|Tűzzománc|Üvegfestés|Sgraffito',
      3: 'Frottázs|Drip-festészet|Impasto|Glazúr|Sfumato|Chiaroscuro|Pointillizmus|Kollódiumos eljárás|Szépiatónus|Cianotípia',
      4: 'Batik|Dekupázs|Origami|Kerámia|Fazekasság|Ötvösség|Zománckészítés|Tapisserie|Gobelin|Intarzia',
      5: 'Mezzotinta|Aquatinta|Hidegtű|Rézmetszet|Kőnyomat|Monotípia|Montázs|Asszamblázs|Readymade|Installáció',
      6: 'Enkausztika|Al secco|Buon fresco|Camaieu|Grisaille|Trompe-l oeil|Anamorfózis|Alla prima|Scumbling|Pointillálás',
      7: 'Kollagráfia|Száraztű|Cukorlitográfia|Lavis|Bistre|Szangvin|Ezüstvessző|Fémmetszet|Xylográfia|Holográfia'
    }
  },
  {
    id: 'kr3_kviz_epiteszeti_resz',
    group: 'kviz',
    topicTag: 'Építészet',
    prompt: 'Klasszikus építészeti elem vagy szerkezeti rész',
    hint: 'Pl. Kupola, oszlopfő, boltív, timpanon, ablakrózsa',
    person: false,
    wikiHints: ['építészet', 'épületelem', 'oszlop', 'boltív'],
    enWikiHints: ['architecture', 'architectural element', 'column'],
    tiers: {
      1: 'Kupola|Oszlopfő|Boltív|Timpanon|Ablakrózsa|Oszlop|Boltozat|Erkély|Torony|Lépcsőház',
      2: 'Párkány|Fríz|Arkitráv|Pilaszter|Árkád|Loggia|Bábkorlát|Ormozat|Vízvető|Vízköpő',
      3: 'Fiókos boltozat|Keresztboltozat|Dongaboltozat|Csúcsív|Körív|Szegmensív|Zárókő|Vállkő|Bázis|Törzs',
      4: 'Dór oszlopfő|Jón oszlopfő|Korinthoszi oszlopfő|Kariatida|Atlasz|Metopé|Triglif|Konbol|Gyámkő|Konsole',
      5: 'Rizalit|Manzárdtető|Oromfal|Belfő|Szentély|Apszis|Kórus|Hajó|Kereszthajó|Kripta',
      6: 'Tampon|Laterna|Pendentif|Tromp|Káptalanterem|Keresztjáró|Galéria|Trifórium|Ablakköz|Osztósudár',
      7: 'Akrotérion|Antefix|Abakusz|Echinusz|Voluta|Akanthus|Dentikulus|Modillion|Portikusz|Perisztülion'
    }
  },
  {
    id: 'kr3_kviz_szobraszat_anyag',
    group: 'kviz',
    topicTag: 'Művészet',
    prompt: 'Szobrászati anyag vagy stílusjegy',
    hint: 'Pl. Márvány, bronz, gipsz, fa, terrakotta',
    person: false,
    wikiHints: ['szobrászat', 'anyag', 'márvány', 'bronz'],
    enWikiHints: ['sculpture material', 'sculpting', 'bronze'],
    tiers: {
      1: 'Márvány|Bronz|Gipsz|Fa|Terrakotta|Kő|Agyag|Fém|Üveg|Gránit',
      2: 'Mészkő|Homokkő|Bazalt|Alabástrom|Elefántcsont|Vas|Acél|Alumínium|Réz|Sárgaréz',
      3: 'Ólom|Ón|Ezüst|Arany|Porcelán|Kerámia|Beton|Gumi|Műanyag|Gyanta',
      4: 'Jég|Hó|Homok|Viasz|Papír|Szövet|Bőr|Jáde|Obszidián|Porfír',
      5: 'Travertin|Tufa|Szerpentin|Talk|Steatit|Vörösréz|Horgany|Rozsdamentes acél|Korten-acél|Plexi',
      6: 'Üvegszál|Képlékeny gyurma|Modellagyag|Szilikon|Habkő|Balsa|Tölgyfa|Diófa|Hársfa|Ciprusfa',
      7: 'Gipszöntvény|Patina|Kontraposzt|Drapéria|Dombormű|Körszobor|Torzó|Plasztika|Mobil|Kinetikus szobor'
    }
  },
  {
    id: 'kr3_kviz_muveszet_iranyzat',
    group: 'kviz',
    topicTag: 'Művészet',
    prompt: 'Modern képzőművészeti irányzat vagy mozgalom',
    hint: 'Pl. Impresszionizmus, kubizmus, szürrealizmus, pop-art',
    person: false,
    wikiHints: ['művészettörténet', 'irányzat', 'avantgárd', 'modern művészet'],
    enWikiHints: ['art movement', 'modern art', 'avant-garde'],
    tiers: {
      1: 'Impresszionizmus|Kubizmus|Szürrealizmus|Pop-art|Expresszionizmus|Absztrakt művészet|Futurizmus|Dadaizmus|Szecesszió|Realizmus',
      2: 'Posztimpresszionizmus|Fauvizmus|Konstruktivizmus|Bauhaus|Minimalizmus|Koncepcionális művészet|Op-art|Street art|Graffiti|Hyperrealizmus',
      3: 'Absztrakt expresszionizmus|Akciófestészet|Szuprematizmus|De Stijl|Neoplaszticizmus|Metafizikus festészet|Új realizmus|Land art|Body art|Performansz',
      4: 'Pointillizmus|Szimbolizmus|Art deco|Art nouveau|Jugendstil|Preraffaeliták|Nabis|Die Brücke|Der Blaue Reiter|Orfizmus',
      5: 'Kinetikus művészet|Arte Povera|Fluxus|CoBrA|Tachizmus|Informel|Hard-edge|Color field|Fotórealizmus|Neoexpresszionizmus',
      6: 'Szociális realizmus|Vorticizmus|Purizmus|Precisionizmus|Szimultanizmus|Raionizmus|Biomorf absztrakció|Szkripció|Videóművészet|Hálózatművészet',
      7: 'Tonalizmus|Luminizmus|Kloazonizmus|Szintetizmus|Szakralizáló művészet|Suprematizmus|Sztil|Letrizmus|Szituacionizmus|Post-Internet'
    }
  },
  {
    id: 'kr3_kviz_foto_muveszet',
    group: 'kviz',
    topicTag: 'Művészet',
    prompt: 'Fényképészeti vagy filmes szakkifejezés',
    hint: 'Pl. Expozíció, kompozíció, vágás, mélységélesség',
    person: false,
    wikiHints: ['fotográfia', 'filmművészet', 'kamera', 'expozíció'],
    enWikiHints: ['photography', 'cinematography', 'film term'],
    tiers: {
      1: 'Expozíció|Kompozíció|Vágás|Mélységélesség|Záridő|Rekesz|ISO|Fókusz|Zoom|Vaku',
      2: 'Objektív|Látószög|Képkocka|Montázs|Svenk|Kistotál|Közeli|Totál|Ellenőrfény|Szűrő',
      3: 'Fehéregyensúly|Hisztogram|Bokeh|Vignettálás|RAW|JPEG|Szenzor|Tripod|Állvány|Teleobjektív',
      4: 'Nagylátószög|Halszem|Makró|HDR|Hosszú expozíció|Sorozatfelvétel|Timer|Képstabilizátor|Autofókusz|Manuális fókusz',
      5: 'Aranymetszés|Harmadolási szabály|Ellenpont|Párhuzamos vágás|Jump cut|Match cut|Fahrt|Daruzás|Steadycam|Dolly',
      6: 'Chroma key|Green screen|Storyboarding|Kameramozgás|Plán|Snitt|Szekvencia|Jelenet|Beállítás|Fővilágosító',
      7: 'Különbözeti kulcsolás|Anamorfikus objektív|T-stop|F-stop|Kromatikus aberráció|Moire|Dinamikatartomány|Banding|Tilt-shift|Time-lapse'
    }
  }
);
window.MEDDIG_CATEGORIES.push(
  {
    id: 'kr3_kviz_irodalmi_mufaj',
    group: 'kviz',
    topicTag: 'Irodalom',
    prompt: 'Szépirodalmi műfaj vagy versforma',
    hint: 'Pl. Regény, novella, szonett, tragédia, eposz',
    person: false,
    wikiHints: ['irodalom', 'műfaj', 'versforma', 'líra'],
    enWikiHints: ['literary genre', 'poetic form', 'literature'],
    tiers: {
      1: 'Regény|Novella|Szonett|Tragédia|Eposz|Dráma|Vígjáték|Elbeszélés|Mese|Ballada',
      2: 'Óda|Elégia|Epigramma|Himnusz|Dal|Anekdota|Monda|Legenda|Fábula|Parabola',
      3: 'Kisregény|Karcolat|Humoreszk|Pamflet|Esszé|Publicisztika|Napló|Levélregény|Önéletrajz|Életrajz',
      4: 'Haiku|Tanka|Rondó|Triolett|Villanella|Sestina|Gázela|Hexameter|Pentameter|Disztichon',
      5: 'Tragikomédia|Abszurd dráma|Bohózat|Kamaradráma|Monodráma|Krimiregény|Sci-fi|Fantasy|Kalandregény|Történelmi regény',
      6: 'Mítosz|Szága|Rege|Krónika|Geszta|Példázat|Allegória|Szatíra|Paródia|Groteszk',
      7: 'Ekloga|Idill|Ditirambus|Paeán|Threnos|Bujdosóének|Bordal|Kortárs próza|Posztmodern regény|Fejlődésregény'
    }
  },
  {
    id: 'kr3_kviz_stilisztikai_eszkoz',
    group: 'kviz',
    topicTag: 'Irodalom',
    prompt: 'Irodalmi vagy stilisztikai eszköz',
    hint: 'Pl. Metafora, hasonlat, alliteráció, megszemélyesítés',
    person: false,
    wikiHints: ['stilisztika', 'költői eszköz', 'retorika', 'irodalom'],
    enWikiHints: ['figure of speech', 'rhetorical device', 'stylistics'],
    tiers: {
      1: 'Metafora|Hasonlat|Alliteráció|Megszemélyesítés|Szimbólum|Irónia|Túlzás|Kérdés|Felkiáltás|Ismétlés',
      2: 'Metonímia|Szinekdokhé|Allegória|Eufemizmus|Szarkazmus|Paradoxon|Oximoron|Ellentét|Párhuzam|Fokozás',
      3: 'Hangutánzás|Hangulatfestés|Szójáték|Rím|Ritmus|Mérték|Soráthajlás|Anafora|Epifora|Kiazmus',
      4: 'Aposztrófa|Litotész|Hyperbola|Közhely|Klise|Idézet|Allúzió|Paródia|Groteszk|Abszurd',
      5: 'Aszindeton|Poliszindeton|Ellipszis|Inverzió|Epanalepzisz|Poliptoton|Zeugma|Szinesztézia|Katakrézis|Perifrázis',
      6: 'Anadiplózis|Szimploké|Tautológia|Pleonazmus|Retorikai kérdés|Antitézis|Aforizma|Sentencia|Proverbium|Epitheton',
      7: 'Enallagé|Hipallagé|Prolepszisz|Szillepszis|Hendiadüoin|Apozio pézisz|Praeteritio|Aposztróf|Anacoluthon|Isocolon'
    }
  },
  {
    id: 'kr3_kviz_mitologia_vilag',
    group: 'kviz',
    topicTag: 'Mitológia',
    prompt: 'Más (nem görög/római/északi) kultúrkör mitológiai alakja',
    hint: 'Pl. Quetzalcoatl, Siva, Visnu, Gilgames',
    person: false,
    wikiHints: ['mitológia', 'isten', 'egyiptomi', 'hindu'],
    enWikiHints: ['mythology', 'deity', 'world mythology'],
    tiers: {
      1: 'Quetzalcoatl|Siva|Visnu|Gilgames|Brahma|Káli|Ganésa|Ré|Ozirisz|Ízisz',
      2: 'Anubisz|Hórusz|Széth|Thot|Bastet|Krisna|Ráma|Indra|Hanumán|Amateraszu',
      3: 'Szuszanoo|Cukujomi|Inari|Marduk|Istár|Enki|Enlil|Baál|Asztarté|Ahura Mazdá',
      4: 'Mitra|Anahita|Tlaloc|Tezcatlipoca|Huitzilopochtli|Inti|Viracocha|Pachamama|Kukulkan|Chaac',
      5: 'Maui|Pele|Tangaroa|Pangu|Nüwa|Jade Császár|Majomkirály|Sun Wukong|Guanyin|Fuxi',
      6: 'Perun|Velesz|Svarog|Mokos|Dazsboh|Baba Jaga|Koscséj|Tengri|Kojot|Holló',
      7: 'Olorun|Shango|Ogun|Yemoja|Anansi|Eshu|Mami Wata|Seker|Khnum|Hathor'
    }
  },
  {
    id: 'kr3_kviz_filozofia_ag',
    group: 'kviz',
    topicTag: 'Filozófia',
    prompt: 'Filozófiai ágazat, irányzat vagy fogalom',
    hint: 'Pl. Etika, logika, sztoicizmus, egzisztencializmus',
    person: false,
    wikiHints: ['filozófia', 'etika', 'logika', 'ismeretelmélet'],
    enWikiHints: ['philosophy', 'ethics', 'epistemology'],
    tiers: {
      1: 'Etika|Logika|Sztoicizmus|Egzisztencializmus|Esztétika|Metafizika|Idealizmus|Materializmus|Realizmus|Szcetpicizmus',
      2: 'Ontológia|Epiztemológia|Racionalizmus|Empirizmus|Pragmatizmus|Pozitivizmus|Nihilizmus|Hedonizmus|Utilitarizmus|Deontológia',
      3: 'Platonizmus|Arisztotelész|Epikureizmus|Cinikizmus|Skolasztika|Humanizmus|Felvilágosodás|Romantika|Marxizmus|Fenomenológia',
      4: 'Hermeneutika|Strukturalizmus|Posztstrukturalizmus|Posztmodernizmus|Dekonstrukció|Analitikus filozófia|Kontinentális filozófia|Relativizmus|Abszolutizmus|Determinizmus',
      5: 'Szabad akarat|Dualizmus|Monizmus|Pluralizmus|Szolipszizmus|Agnoszticizmus|Ateizmus|Teizmus|Panteizmus|Deizmus',
      6: 'Kategoriális imperatívusz|Társadalmi szerződés|Cogito|Dialektika|Szillogizmus|Axióma|Tézis|Antitézis|Szintézis|Entrópia',
      7: 'Falszifikáció|Paradigma|Qualia|Intencionalitás|Aporeia|Epoche|Dasein|Lebenswelt|Différance|Szimulákrum'
    }
  },
  {
    id: 'kr3_kviz_pszichologia_iranyzat',
    group: 'kviz',
    topicTag: 'Pszichológia',
    prompt: 'Pszichológiai iskola, fogalom vagy jelenség',
    hint: 'Pl. Személyiség, empátia, trauma, tudattalan, memória',
    person: false,
    wikiHints: ['pszichológia', 'személyiség', 'viselkedés', 'kognitív'],
    enWikiHints: ['psychology', 'cognitive bias', 'behaviorism'],
    tiers: {
      1: 'Személyiség|Empátia|Trauma|Tudattalan|Memória|Érzelem|Motiváció|Intelligencia|Stressz|Szorongás',
      2: 'Depresszió|Fóbia|Kognitív pszichológia|Viselkedésterápia|Pszichoanalízis|Humanisztikus pszichológia|Alaklélektan|Én|Felettes én|Ösztön-én',
      3: 'Archetípus|Kollektív tudattalan|Elhárító mechanizmus|Elfojtás|Projekció|Racionalizálás|Szublimáció|Kötődés|Kondicionálás|Megerősítés',
      4: 'Kognitív disszonancia|Placebo-effektus|Bystander-hatás|Halo-effektus|Megerősítési torzítás|Önbeteljesítő jóslat|Flow|Kiégés|Reziliencia|Narcizmus',
      5: 'Neuroticizmus|Extraverzió|Introverzió|Nyitottság|Barátságosság|Lelkiismeretesség|Temperamentum|Karakter|Észlelés|Figyelem',
      6: 'Operáns kondicionálás|Klasszikus kondicionálás|Szociális tanulás|Modellkövetés|Tükörneuron|Pszichoszomatika|Katatónia|Disszociáció|Amnézia|Hallucináció',
      7: 'Dunning-Kruger-hatás|Imposztor-szindróma|Stockholm-szindróma|Zeigarnik-hatás|Pygmalion-effektus|Hawthorne-effektus|Sunk cost fallacy|Fundamental attribution error|Kognitív térkép|Metakogníció'
    }
  },
  {
    id: 'kr3_kviz_szociologia_fogalom',
    group: 'kviz',
    topicTag: 'Társadalom',
    prompt: 'Szociológiai vagy antropológiai fogalom',
    hint: 'Pl. Kultúra, normák, sztereotípia, rétegződés',
    person: false,
    wikiHints: ['szociológia', 'társadalom', 'antropológia', 'kultúra'],
    enWikiHints: ['sociology', 'anthropology', 'society'],
    tiers: {
      1: 'Kultúra|Normák|Sztereotípia|Rétegződés|Társadalom|Közösség|Család|Szerep|Státusz|Érték',
      2: 'Előítélet|Diszkrimináció|Asszimiláció|Integráció|Szegregáció|Szocializáció|Deviancia|Konformitás|Mobilitás|Osztály',
      3: 'Kasztrendszer|Elit|Tömeg|Szubkultúra|Ellenkultúra|Globalizáció|Urbanizáció|Migráció|Demográfia|Identitás',
      4: 'Hatalom|Tekintély|Bürokrácia|Intézmény|Társadalmi tőke|Kulturális tőke|Szolidaritás|Anómia|Elidegenedés|Hegemónia',
      5: 'Etnocentrizmus|Kulturális relativizmus|Szexizmus|Rasszizmus|Ksenofóbia|Szegénység|Kirekesztés|Emancipáció|Egyenlőtlenség|Meritokrácia',
      6: 'Gentrifikáció|Szuburbanizáció|Kettős tudat|Társadalmi háló|Közvélemény|Médiahatás|Ideológia|Diskurzus|Habitus|Mező',
      7: 'Bourdieu|Durkheim|Weber|Merton|Goffman|Dramaturgiai modell|Megbélyegzéselmélet|Racionális döntés|Szimbolikus interakcionizmus|Funkcionalizmus'
    }
  },
  {
    id: 'kr3_kviz_nyelveszeti_fogalom',
    group: 'kviz',
    topicTag: 'Nyelvészet',
    prompt: 'Nyelvészeti vagy nyelvtani fogalom',
    hint: 'Pl. Főnév, ragozás, szófaj, etimológia, dialektus',
    person: false,
    wikiHints: ['nyelvészet', 'nyelvtan', 'szófaj', 'etimológia'],
    enWikiHints: ['linguistics', 'grammar', 'phonetics'],
    tiers: {
      1: 'Főnév|Ragozás|Szófaj|Etimológia|Dialektus|Ige|Melléknév|Számnév|Névmás|Határozószó',
      2: 'Mondat|Alany|Állítmány|Tárgy|Határozó|Jelző|Kötőszó|Névelő|Igekötő|Szókincs',
      3: 'Fonetika|Fonológia|Morfológia|Szintaxis|Szemantika|Pragmatika|Morféma|Fonéma|Lexéma|Szótag',
      4: 'Magánhangzó|Mássalhangzó|Hangsúly|Hanglejtés|Mellérendelés|Alárendelés|Összetett szó|Szóképzés|Szinonima|Antonima',
      5: 'Homonima|Poliszémia|Jövevényszó|Idegen szó|Neologizmus|Archaizmus|Szleng|Zsargon|Köznyelv|Nyelvjárás',
      6: 'Agglutináció|Inflexió|Izoláló nyelv|Poliszintetikus|Hangrend|Illeszkedés|Hasonulás|Összeolvadás|Rövidülés|Nyúlás',
      7: 'Allofón|Allomorf|Diglosszia|Kódváltás|Szubsztrátum|Szupersztrátum|Kreol nyelv|Pidzsin|Deixis|Beszédaktus'
    }
  },
  {
    id: 'kr3_kviz_nyelvcsalad',
    group: 'kviz',
    topicTag: 'Nyelvészet',
    prompt: 'Nyelvcsalád vagy nyelvcsoport',
    hint: 'Pl. Indoeurópai, finnugor, szláv, germán, újlatin',
    person: false,
    wikiHints: ['nyelvcsalád', 'nyelvészet', 'indoeurópai', 'finnugor'],
    enWikiHints: ['language family', 'linguistics', 'Indo-European'],
    tiers: {
      1: 'Indoeurópai|Finnugor|Szláv|Germán|Újlatin|Uráli|Szémi|Török|Kínai-tibeti|Afroázsiai',
      2: 'Kelta|Balti|Indoiráni|Iráni|Indi|Görög|Albán|Örmény|Ugor|Finn-permi',
      3: 'Ausztronéz|Dravida|Niger-kongói|Bantu|Altaji|Mongol|Tunguz|Kartvéli|Kaukázusi|Japán',
      4: 'Koreai|Ausztróázsiai|Tai-kadai|Eszkimó-aleut|Na-dené|Uto-azték|Maja|Kecsúa|Tupi|Khoisan',
      5: 'Nyugati germán|Északi germán|Keleti szláv|Nyugati szláv|Déli szláv|Goidel|Britanniai|Itáliai|Anatóliai|Tokhár',
      6: 'Kusi|Berber|Csádi|Omotikus|Nílus-szaharai|Transz-új-guineai|Pama-nyunga|Algonkin|Sziú|Irokéz',
      7: 'Hmong-mien|Ainu|Baszk|Sumer|Elámi|Hurri|Kassú|Burusaszki|Nivkh|Ket'
    }
  },
  {
    id: 'kr3_kviz_kozgazdasag_mutato',
    group: 'kviz',
    topicTag: 'Gazdaság',
    prompt: 'Makrogazdasági vagy piaci fogalom',
    hint: 'Pl. Infláció, GDP, kamatláb, kereslet, tőzsde',
    person: false,
    wikiHints: ['közgazdaságtan', 'gazdaság', 'infláció', 'GDP'],
    enWikiHints: ['macroeconomics', 'economics', 'market'],
    tiers: {
      1: 'Infláció|GDP|Kamatláb|Kereslet|Kínálat|Tőzsde|Árfolyam|Adó|Költségvetés|Munkanélküliség',
      2: 'Recesszió|Defláció|Stagfláció|Valuta|Deviza|Hitel|Befektetés|Osztalék|Részvény|Kötvény',
      3: 'GNP|Mérleg|Külkereskedelem|Export|Import|Vám|Központi bank|Monetáris politika|Fiskális politika|Államadósság',
      4: 'Alapkamat|Likviditás|Bővülés|Konjunktúra|Válság|Monopólium|Oligopólium|Verseny|Piacgazdaság|Tervgazdaság',
      5: 'Elaszticitás|Haszon|Költség|Határköltség|Határhaszon|Alkalmi költség|Piaci kudarc|Externália|Közjószág|Szubvenció',
      6: 'Gini-index|Fogyasztói árindex|CPI|Termelői árindex|PPI|Kereskedelmi mérleg|Fizetési mérleg|Vásárlóerő-paritás|PPP|Szuverén csőd',
      7: 'Phillips-görbe|Laffer-görbe|IS-LM modell|Keynesianizmus|Monetarizmus|Kvantitatív lazítás|Yield curve|Hozamgörbe|Taylor-szabály|Okun-törvény'
    }
  },
  {
    id: 'kr3_kviz_vallasi_helyszin',
    group: 'kviz',
    topicTag: 'Vallás',
    prompt: 'Világhírű szakrális helyszín, zarándokhely vagy templom',
    hint: 'Pl. Mekka, Jeruzsálem, Vatikán, Lourdes, Gangesz',
    person: false,
    wikiHints: ['zarándokhely', 'templom', 'vallás', 'szakrális'],
    enWikiHints: ['pilgrimage site', 'sacred place', 'temple'],
    tiers: {
      1: 'Mekka|Jeruzsálem|Vatikán|Lourdes|Gangesz|Szent Péter-bazilika|Medina|Siratófal|Kába|Váránaszi',
      2: 'Fatima|Santiago de Compostela|Róma|Kairó|Isztambul|Hagia Sophia|Kék mecset|Sagrada Familia|Notre-Dame|Angkorvat',
      3: 'Bodh Gaya|Lumbini|Kailash-hegy|Sínai-hegy|Olajfák hegye|Betlehem|Názáret|Loreto|Assisi|Montserrat',
      4: 'Szikladóm|Al-Aksza mecset|Aranytemplom|Amritsar|Potala-palota|Lhásza|Ise-szentély|Fudzsijama|Uluru|Borobudur',
      5: 'Pannonhalma|Esztergom|Csíksomlyó|Máriapócs|Máriazell|Czestochowa|Altötting|Taizé|Canterbury|Westminsteri apátság',
      6: 'Meteorák|Áthosz-hegy|Szent Katalin-kolostor|Lalibela|Axum|Tiahuanaco|Machu Picchu|Teotihuacán|Chichén Itzá|Karnak',
      7: 'Badrinath|Kedarnath|Shirdi|Tirupati|Rameswaram|Puskhar|Nara|Kója-hegy|Qom|Mashhad'
    }
  },
  {
    id: 'kr3_kviz_szent_konyv_fogalom',
    group: 'kviz',
    topicTag: 'Vallás',
    prompt: 'Vallási ünnep, szertartás vagy szimbólum',
    hint: 'Pl. Ramadán, húsvét, keresztelő, meditáció, zarándoklat',
    person: false,
    wikiHints: ['vallás', 'ünnep', 'szertartás', 'szimbólum'],
    enWikiHints: ['religious holiday', 'ritual', 'symbol'],
    tiers: {
      1: 'Ramadán|Húsvét|Karácsony|Keresztelő|Meditáció|Zarándoklat|Ima|Böjt|Kereszt|Dávid-csillag',
      2: 'Félhold|Pünkösd|Hanuka|Jóm kippúr|Peszaḥ|Barmicva|Bérmálás|Esküvő|Temetés|Áldozás',
      3: 'Gyónás|Mise|Istentisztelet|Szabbat|Advent|Nagyböjt|Úrnapja|Mindenszentek|Halottak napja|Dívali',
      4: 'Holi|Vesak|Eid al-Fitr|Eid al-Adha|Hajj|Szumma|Dharma|Karma|Nirvána|Szamszára',
      5: 'Keresztút|Rózsafüzér|Ikon|Freskó|Tömjén|Gyertya|Szenteltvíz|Menóra|Jarmulka|Tóra',
      6: 'Korán|Biblia|Védák|Upanisadok|Tripitaka|Talmud|Kabbala|Szúfizmus|Zen|Jóga',
      7: 'Mantra|Mandala|Stúpa|Pagoda|Szatí|Púdzsa|Szadhana|Ahimsza|Moksa|Bódhiszattva'
    }
  },
  {
    id: 'kr3_kviz_klasszikus_festmeny_tema',
    group: 'kviz',
    topicTag: 'Művészet',
    prompt: 'Híres európai város művészeti vagy építészeti nevezetessége',
    hint: 'Pl. Louvre, Colosseum, Eiffel-torony, Acropolisz',
    person: false,
    wikiHints: ['Európa', 'nevezetesség', 'múzeum', 'építészet'],
    enWikiHints: ['European landmark', 'museum', 'architecture'],
    tiers: {
      1: 'Louvre|Colosseum|Eiffel-torony|Akropolisz|Sagrada Familia|Big Ben|Trevi-kút|Pisci ferde torony|Brandenburgi kapu|Parthenon',
      2: 'Notre-Dame|Diadalív|Vatikáni Múzeum|Sixtus-kápolna|Prado|Uffizi|Hermitázs|British Museum|Tower Bridge|Buckingham-palota',
      3: 'Pantheon|Versailles|Schönbrunn|Parlament|Károly-híd|Orloj|St. István-székesegyház|Dóm|Rialto-híd|Szent Márk tér',
      4: 'Alhambra|Alcázar|Park Güell|Casa Batlló|Guggenheim Bilbao|Rijksmuseum|Van Gogh Múzeum|Anne Frank-ház|Neuschwanstein|Kölni dóm',
      5: 'Mont-Saint-Michel|Chambord|Pompeii|Forum Romanum|Ponte Vecchio|Szent Pál-székesegyház|Stonehenge|Edinburghi vár|Vörös tér|Boldog Vazul-székesegyház',
      6: 'Tivoli|Nyhavn|Kis hableány|Vasa Múzeum|Skansen|Munch Múzeum|Belvedere|Kunsthistorisches Museum|Palazzo Vecchio|Hagia Sophia',
      7: 'Giralda|Mezquita|Szent Sír-templom|Szent Péter-bazilika|Zwingli-templom|Fraumünster|Grossmünster|Római fürdő|Alcázar de Segovia|Szent György-székesegyház'
    }
  },
  {
    id: 'kr3_kviz_kozepkori_var_vilag',
    group: 'kviz',
    topicTag: 'Történelem',
    prompt: 'Híres történelmi csatahely vagy emlékmű a világból',
    hint: 'Pl. Waterloo, Gettysburg, Trója, Thermopülé',
    person: false,
    wikiHints: ['csatahely', 'emlékmű', 'történelem', 'háború'],
    enWikiHints: ['battlefield', 'historical monument', 'battle'],
    tiers: {
      1: 'Waterloo|Gettysburg|Trója|Thermopülé|Normandia|Sztálingrád|Pearl Harbor|Hirosima|Nagaszaki|Austerlitz',
      2: 'Verdun|Somme|Dunkerque|Marathon|Szalamisz|Cannae|Hastings|Agincourt|Trafalgar|Borogyinó',
      3: 'Lepanto|Poitiers|Zama|Gaugamela|Isszosz|Actium|Teutoburgi erdő|Teutoburg|Midway|Iwo Jima',
      4: 'El-Alamein|Kurszk|Ardennek|Monte Cassino|Gallipoli|Ypres|Passchendaele|Jütland|Vicksburg|Antietam',
      5: 'Bunker Hill|Yorktown|Saratoga|Little Bighorn|Alamo|Dien Bien Phu|Khe Sanh|Inchon|Szekigahara|Rorke s Drift',
      6: 'Kádes|Megiddó|Karrhae|Adrianopolisz|Manzikert|Hattin|Acre|Orléans|Blenheim|Lipcse',
      7: 'Solvay|Mohács|Eger|Szigetvár|Nándorfehérvár|Buda|Várna|Rigómező|Pákozd|Isaszeg'
    }
  },
  {
    id: 'kr3_kviz_tortenelem_talalmany_kozlekedes',
    group: 'kviz',
    topicTag: 'Történelem',
    prompt: 'A közlekedés történetének mérföldköve vagy eszköze',
    hint: 'Pl. Gőzmozdony, gőzhajó, kerék, iránytű, repülőgép',
    person: false,
    wikiHints: ['közlekedés', 'találmány', 'történelem', 'jármű'],
    enWikiHints: ['transportation history', 'invention', 'vehicle'],
    tiers: {
      1: 'Gőzmozdony|Gőzhajó|Kerék|Iránytű|Repülőgép|Autó|Kerékpár|Vonat|Hajó|Helikopter',
      2: 'Metró|Villamos|Tengeralattjáró|Léghajó|Hőlégballon|Rakéta|Űrhajó|Motorkerékpár|Busz|Kamion',
      3: 'Szekér|Kocsi|Hintó|Vitorlás|Gálya|Karavella|Fregatt|Gőzös|Dízelmozdony|Villanymozdony',
      4: 'Sugárhajtású repülőgép|Concorde|Maglev|Shinkansen|TGV|Hovercraft|Légpárnás hajó|Katamarán|Kenu|Kajak',
      5: 'Szán|Kutyaszán|Riksa|Gördülő járdák|Sikló|Libegő|Felvonó|Láncos híd|Kengyel|Patkó',
      6: 'Asztrolábium|Szextáns|Kronométer|GPS|Radar|Szonár|Autopilóta|Fékrendszer|Váltó|Gumiabroncs',
      7: 'Belső égésű motor|Dízelmotor|Gőzgép|Kerekek nélküli vonat|Elektromos autó|Hibrid autó|Drón|Űrrepülőgép|Holdjáró|Marsjáró'
    }
  },
  {
    id: 'kr3_kviz_nyomtatas_media_tortenet',
    group: 'kviz',
    topicTag: 'Történelem',
    prompt: 'A kommunikáció és információátadás történetének találmánya',
    hint: 'Pl. Könyvnyomtatás, távíró, telefon, rádió, internet',
    person: false,
    wikiHints: ['kommunikáció', 'média', 'találmány', 'történelem'],
    enWikiHints: ['communication history', 'media invention', 'telecommunications'],
    tiers: {
      1: 'Könyvnyomtatás|Távíró|Telefon|Rádió|Internet|Televízió|Mobiltelefon|Okostelefon|E-mail|Újság',
      2: 'Írás|Papirusz|Pergamen|Papír|Levél|Posta|Morze-kód|Fax|Számítógép|Wi-Fi',
      3: 'Fényképezés|Film|Mozifilm|Fonográf|Gramofon|Lemezjátszó|Magnetofon|Kazetta|CD|DVD',
      4: 'Műhold|Optikai kábel|Bluetooth|Podcast|Blog|Közösségi média|Videóhívás|SMS|MMS|Chat',
      5: 'Ékírás|Hieroglifa|Ábécé|Nyomdagép|Linotípia|Rotációs nyomda|Írógép|Telefax|Pager|Walkie-talkie',
      6: 'Dagerrotípia|Kinetoszkóp|Színes televízió|Kábeltelevízió|VHS|Betamax|MP3|Streaming|5G|Blockchain',
      7: 'Szemafór|Füstjelek|Postagalamb|Futárszolgálat|Közvetítő állomás|Modem|BBS|Usenet|World Wide Web|Kvantumkommunikáció'
    }
  },
  {
    id: 'kr3_kviz_energiatermeles_mod',
    group: 'kviz',
    topicTag: 'Technika',
    prompt: 'Energiaforrás vagy energiatermelési technológia',
    hint: 'Pl. Napenergia, szélenergia, atomerőmű, vízerőmű',
    person: false,
    wikiHints: ['energia', 'erőmű', 'megújuló', 'technika'],
    enWikiHints: ['energy source', 'power generation', 'renewable energy'],
    tiers: {
      1: 'Napenergia|Szélenergia|Atomerőmű|Vízerőmű|Szén|Kőolaj|Földgáz|Geotermikus energia|Biomassza|Napelem',
      2: 'Szélerőmű|Szélturbina|Árapály-energia|Hullámenergia|Biogáz|Bioetanol|Biodízel|Hidrogén|Üzemanyagcella|Akkumulátor',
      3: 'Hőerőmű|Gázturbina|Gőzturbina|Kogeneráció|Szivattyús tározós erőmű|Távfűtés|Hőszivattyú|Fúziós energia|Maghasadás|Nukleáris reaktor',
      4: 'Naperőmű|Parabolavályús erőmű|Napkollektor|Naptorony|Tengeri szélerőmű|Szárazföldi szélerőmű|Mikro-vízerőmű|Faelgázosítás|Pellet|Faapríték',
      5: 'Lítium-ion akkumulátor|Szilárdtest akkumulátor|Szuperkondenzátor|Lendkerék|Sűrített levegős tárolás|Zöld hidrogén|Kék hidrogén|Szürke hidrogén|Palagáz|Olajpala',
      6: 'Tokamak|Sztellarátor|Gyorsneutronos reaktor|Tóriumreaktor|Kis moduláris reaktor|SMR|Piezoelektromos|Termoelektromos|MHD-generátor|Ozmotikus erőmű',
      7: 'Brimstone-energia|Mesterséges fotoszintézis|Perovszkit napelem|Kvantumpontos napelem|Bórenergie|Mélygeotermikus|Földhőszonda|Hidrotermális|Anaerob emésztés|Pirolízis'
    }
  },
  {
    id: 'kr3_kviz_meresi_rendszer',
    group: 'kviz',
    topicTag: 'Tudomány',
    prompt: 'Tudományos mérési skála vagy mértékegység-rendszer',
    hint: 'Pl. Celsius, Richter-skála, decibel, pH-érték',
    person: false,
    wikiHints: ['mértékegység', 'skála', 'fizika', 'tudomány'],
    enWikiHints: ['measurement scale', 'unit system', 'SI'],
    tiers: {
      1: 'Celsius|Richter-skála|Decibel|pH-érték|Fahrenheit|Kelvin|SI-rendszer|Méter|Kilogramm|Másodperc',
      2: 'Liter|Watt|Volt|Amper|Ohm|Hertz|Joule|Newton|Pascal|Kalória',
      3: 'Beaufort-skála|Mohs-skála|Fujita-skála|Mercalli-skála|Saffir-Simpson-skála|Karat|Csomó|Tengeri mérföld|Fényév|Csillagászati egység',
      4: 'Parsec|Lumen|Lux|Kandela|Becquerel|Sievert|Gray|Tesla|Weber|Henry',
      5: 'Farad|Coulomb|Mól|Bar|Atmoszféra|Torr|PSI|Mérföld|Láb|Hüvelyk',
      6: 'Font|Uncia|Gallon|Pint|Acre|Hektár|Tonna|Reaumur|Rankine|Delisle',
      7: 'Scoville-skála|Torinói skála|Palermo-skála|Kardasev-skála|Bortle-skála|Apgar-érték|Glasgow-kóma-skála|Hounsfield-skála|Rőngten|Curie'
    }
  },
  {
    id: 'kr3_kviz_ido_naptar_fogalom',
    group: 'kviz',
    topicTag: 'Történelem',
    prompt: 'Naptártípus, időszámítási fogalom vagy történelmi korhatár',
    hint: 'Pl. Gergely-naptár, szökőév, évezred, ókor',
    person: false,
    wikiHints: ['naptár', 'időszámítás', 'történelmi kor', 'évszázad'],
    enWikiHints: ['calendar', 'chronology', 'historical era'],
    tiers: {
      1: 'Gergely-naptár|Szökőév|Évezred|Ókor|Középkor|Újkor|Legújabb kor|Évszázad|Évtized|Őskor',
      2: 'Julián-naptár|Holdnaptár|Napnaptár|Kínai naptár|Iszlám naptár|Zsidó naptár|Maja naptár|Azték naptár|Időzóna|Nyári időszámítás',
      3: 'Napforduló|Napéjegyenlőség|Tavaszi napéjegyenlőség|Őszi napéjegyenlőség|Sztálinista|Kora újkor|Késő ókor|Reneszánsz|Barokk|Felvilágosodás',
      4: 'Korszak|Éra|Krisztus előtt|Krisztus után|Időszámításunk előtt|Időszámításunk szerint|Szökőmásodperc|Szökőnap|Hónap|Hét',
      5: 'Babiloni naptár|Egyiptomi naptár|Római naptár|Kopt naptár|Etióp naptár|Perzsa naptár|Indiai naptár|Francia forradalmi naptár|Baha i naptár|Szentév',
      6: 'Indikció|Olimpiád|Ab urbe condita|Hidzsra|Sziderikus év|Tropikus év|Anomalisztikus év|Szarosz-ciklus|Metón-ciklus|Kallipposz-ciklus',
      7: 'Szoláris ciklus|Holdciklus|Epacta|Aranyszám|Vasárnapi betű|Húsvétszámítás|Komputisztika|Szinkretizmus|Gergely-reform|Kronológia'
    }
  },
  {
    id: 'kr3_kviz_regeszeti_kor',
    group: 'kviz',
    topicTag: 'Történelem',
    prompt: 'Őskori vagy régészeti korszak',
    hint: 'Pl. Kőkorszak, bronzkor, vaskor, rézkor',
    person: false,
    wikiHints: ['őskor', 'régészet', 'kőkorszak', 'bronzkor'],
    enWikiHints: ['prehistoric era', 'archaeological period', 'Stone Age'],
    tiers: {
      1: 'Kőkorszak|Bronzkor|Vaskor|Rézkor|Paleolitikum|Neolitikum|Mezolitikum|Őskőkor|Újkőkor|Középső kőkor',
      2: 'Kora bronzkor|Középső bronzkor|Késő bronzkor|Kora vaskor|Késő vaskor|Hallstatt-kultúra|La Tène-kultúra|Népvándorlás kora|Honfoglalás kora|Római kor',
      3: 'Alsó paleolitikum|Középső paleolitikum|Felső paleolitikum|Eneolitikum|Kalkolitikum|Körös-kultúra|Vonaldiszes kerámia kultúrája|Bükk-kultúra|Tisza-kultúra|Baden-kultúra',
      4: 'Harangedényes kultúra|Zsinegdíszes kerámia kultúrája|Urnamezős kultúra|Halomsíros kultúra|Nagyrév-kultúra|Vatya-kultúra|Füzesabonyi kultúra|Gáva-kultúra|Kelták kora|Szkíta kor',
      5: 'Avar kor|Gepida kor|Hún kor|Szarmata kor|Dák kor|Illyr kor|Mükénéi kor|Minószi kor|Geometrikus kor|Archaikus kor',
      6: 'Olduvai-kultúra|Acheulei kultúra|Moustieri kultúra|Aurignaci kultúra|Gravetti kultúra|Magdaléni kultúra|Azili kultúra|Tardenoisi kultúra|Natúf-kultúra|Çatalhöyük',
      7: 'Prekeramikus neolitikum|PPNA|PPNB|Ubaid-kor|Uruk-kor|Dzsemdet Naszr-kor|Harappa-kultúra|Jomon-kor|Yayoi-kor|Kofun-kor'
    }
  },
  {
    id: 'kr3_kviz_hires_tudos_no',
    group: 'kviz',
    topicTag: 'Tudomány',
    prompt: 'Világhírű női tudós vagy feltaláló',
    hint: 'Pl. Marie Curie, Rosalind Franklin, Ada Lovelace',
    person: true,
    wikiHints: ['tudós', 'nő', 'feltaláló', 'Nobel-díj'],
    enWikiHints: ['female scientist', 'inventor', 'Nobel laureate'],
    tiers: {
      1: 'Marie Curie|Rosalind Franklin|Ada Lovelace|Jane Goodall|Katherine Johnson|Lise Meitner|Grace Hopper|Hedy Lamarr|Rachel Carson|Emmy Noether',
      2: 'Barbara McClintock|Dorothy Hodgkin|Irène Joliot-Curie|Tu Youyou|Jennifer Doudna|Emmanuelle Charpentier|Vera Rubin|Jocelyn Bell Burnell|Chien-Shiung Wu|Mary Anning',
      3: 'Sophie Germain|Szonja Kovalevszkaja|Maria Goeppert-Mayer|Gerty Cori|Rita Levi-Montalcini|Gertrude Elion|Christianne Nüsslein-Volhard|Carol Greider|Elizabeth Blackburn|Ada Yonath',
      4: 'May-Britt Moser|Donna Strickland|Andrea Ghez|Carolyn Bertozzi|Katalin Karikó|Anne L Huillier|Claudia Goldin|Caroline Herschel|Annie Jump Cannon|Henrietta Swan Leavitt',
      5: 'Cecilia Payne-Gaposchkin|Lilian Gilbreth|Stephanie Kwolek|Patricia Bath|Marie Tharp|Inge Lehmann|Dian Fossey|Biruté Galdikas|Lynn Margulis|Sylvia Earle',
      6: 'Margaret Hamilton|Radia Perlman|Fei-Fei Li|Maryam Mirzakhani|Karen Uhlenbeck|Frances Arnold|Nora Volkow|Hüpátia|Émilie du Châtelet|Laura Bassi',
      7: 'Maria Sibylla Merian|Elizabeth Blackwell|Nettie Stevens|Esther Lederberg|Rosalyn Yalow|Fabiola Gianotti|Sara Seager|Nancy Roman|Katharine Blodgett|Hertha Ayrton'
    }
  },
  {
    id: 'kr3_kviz_hires_irono',
    group: 'kviz',
    topicTag: 'Irodalom',
    prompt: 'Világhírű külföldi írónő vagy költőnő',
    hint: 'Pl. Jane Austen, Virginia Woolf, Agatha Christie',
    person: true,
    wikiHints: ['írónő', 'költőnő', 'irodalom', 'regényíró'],
    enWikiHints: ['female author', 'poetess', 'novelist'],
    tiers: {
      1: 'Jane Austen|Virginia Woolf|Agatha Christie|Mary Shelley|Emily Brontë|Charlotte Brontë|J. K. Rowling|Harper Lee|Margaret Atwood|Sylvia Plath',
      2: 'Emily Dickinson|George Eliot|Louisa May Alcott|Astrid Lindgren|Tove Jansson|Simone de Beauvoir|George Sand|Colette|Toni Morrison|Isabel Allende',
      3: 'Doris Lessing|Nadine Gordimer|Alice Munro|Olga Tokarczuk|Annie Ernaux|Han Kang|Elfriede Jelinek|Herta Müller|Svetlana Alexievich|Pearl S. Buck',
      4: 'Selma Lagerlöf|Grazia Deledda|Sigrid Undset|Gabriela Mistral|Nelly Sachs|Wisława Szymborska|Willa Cather|Edith Wharton|Flannery O Connor|Zora Neale Hurston',
      5: 'Daphne du Maurier|Shirley Jackson|Ursula K. Le Guin|Octavia Butler|Suzanne Collins|Stephenie Meyer|Gillian Flynn|Elena Ferrante|Sally Rooney|Chimamanda Ngozi Adichie',
      6: 'Szapphó|Muraszaki Sikibu|Christine de Pizan|Aphra Behn|Fanny Burney|Ann Radcliffe|Elizabeth Gaskell|Christina Rossetti|Elizabeth Barrett Browning|Anna Ahmatova',
      7: 'Marina Cvetajeva|Gertrude Stein|Djuna Barnes|Katherine Mansfield|Jean Rhys|Clarice Lispector|Natalia Ginzburg|Elsa Morante|Ingeborg Bachmann|Christa Wolf'
    }
  }
);
