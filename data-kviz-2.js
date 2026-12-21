(function (root) {
  root.MEDDIG_CATEGORIES = root.MEDDIG_CATEGORIES || [];
  root.MEDDIG_CATEGORIES.push(
    {
      id: 'kviz_orvostudomany',
      group: 'kviz',
      topicTag: 'medicine',
      harder: true,
      prompt: 'Vitamin, orvosi műszer vagy kórokozó',
      hint: 'Pl. vitamin, orvosi eszköz, baktérium, vírus vagy orvosi vizsgálat',
      person: false,
      tiers: {
        1: 'C-vitamin|D-vitamin|Sztetoszkóp|Lázmérő|Influenza',
        2: 'B-vitamin|A-vitamin|E-vitamin|Fecskendő|Röntgen|MRI|Penicillin|Szalmonella',
        3: 'K-vitamin|Folsav|B12-vitamin|Vérnyomásmérő|EKG|CT|Ultrahang|Szike|Defibrillátor|Tetanusz',
        4: 'B1-vitamin|B6-vitamin|Magnézium|Inzulin|Antibiotikum|Vakcina|Mikroszkóp|Endoszkóp|Lélegeztetőgép|Malária|Tuberkulózis',
        5: 'Tiamin|Riboflavin|Niacin|Biotin|Aszkorbinsav|Retinol|Tokoferol|Otoszkóp|Oftalmoszkóp|Reflexkalapács|Pulzoximéter|Spirométer|Staphylococcus|Streptococcus',
        6: 'E. coli|Helicobacter pylori|Borrelia|Mycobacterium|Pestis|Kolera|Tífusz|Diftéria|Kanyaró|Rubeola|Mumpsz|Bárányhimlő|Övsömör|Hepatitis|HPV|Ebola',
        7: 'Pantoténsav|Piridoxin|Kobalamin|Fillokinon|Kolekalciferol|Kolonoszkóp|Bronchoszkóp|Laparoszkóp|Artroszkóp|EEG|EMG|PET-CT|Dialízisgép|Pacemaker|Stent|Katéter|Kanül|Trokar|Kocher|Péan|Speculum|Laringoszkóp|Dermatoszkóp|Prion|Plasmodium|Toxoplasma|Candida|Trypanosoma|Treponema'
      },
      aliases: {
        'aszkorbinsav': 'C-vitamin',
        'ekg': 'EKG',
        'tbc': 'Tuberkulózis',
        'mri': 'MRI',
        'ct': 'CT',
        'uh': 'Ultrahang'
      }
    },
    {
      id: 'kviz_matematika',
      group: 'kviz',
      topicTag: 'math',
      harder: true,
      prompt: 'Matematikai fogalom, tétel vagy alakzat',
      hint: 'Pl. geometriai alakzat, híres tétel, függvény vagy számhalmaz',
      person: false,
      tiers: {
        1: 'Háromszög|Négyzet|Kör|Pitagorasz-tétel|Pi',
        2: 'Téglalap|Kocka|Gömb|Henger|Kúp|Prímszám|Logaritmus|Derivált|Integrál',
        3: 'Trapéz|Rombusz|Paralelogramma|Gúla|Hasáb|Mátrix|Vektor|Függvény|Egyenlet|Tört|Százalék',
        4: 'Szinusz|Koszinusz|Tangens|Kotangens|Parabola|Hiperbola|Ellipszis|Fibonacci-sorozat|Aranymetszés|Faktoriális|Valószínűség',
        5: 'Thalész-tétel|Fermat-tétel|Euler-formula|Gauss-görbe|Normális eloszlás|Komplex szám|Irracionális szám|Racionális szám|Természetes szám|Egész szám|Halmaz|Gráf|Fraktál',
        6: 'Möbius-szalag|Klein-palack|Tórusz|Tetraéder|Oktaéder|Dodekaéder|Ikozaéder|Aszimptota|Inflexiós pont|Határérték|Sorozat|Determináns|Sajátérték|Polinom|Binomiális tétel|Permutáció|Kombináció',
        7: 'Riemann-sejtés|Goldbach-sejtés|Gödel nemteljességi tétele|Cantor-halmaz|Mandelbrot-halmaz|Fourier-transzformáció|Laplace-transzformáció|Bayes-tétel|Cauchy-sorozat|Taylor-sor|L’Hospital-szabály|Bolyai-geometria|Hiperbolikus geometria|Topológia|Homeomorfizmus|Izomorfizmus|Bijekció|Injekció|Szürjekció|Kardinalitás|Alef-nulla|Euler-féle szám|Képzetes egység|Kvaternió|Tenzor|Simplex|Heurisztika'
      },
      aliases: {
        'pitagorasz': 'Pitagorasz-tétel',
        'fibonacci': 'Fibonacci-sorozat',
        'thalesz': 'Thalész-tétel',
        'mobius szalag': 'Möbius-szalag',
        'pi szam': 'Pi'
      }
    },
    {
      id: 'kviz_fizika_egyseg',
      group: 'kviz',
      topicTag: 'physics',
      harder: true,
      prompt: 'Fizikai mértékegység vagy törvény',
      hint: 'Pl. SI-mértékegység, alapvető fizikai törvény vagy állandó',
      person: false,
      tiers: {
        1: 'Méter|Kilogramm|Másodperc|Watt|Volt|Newton',
        2: 'Amper|Joule|Hertz|Kelvin|Celsius|Ohm|Gravitáció|Relativitáselmélet',
        3: 'Pascal|Bar|Kalória|Kilowattóra|Lóerő|Fényév|Csillagászati egység|Archimédész törvénye|Ohm törvénye',
        4: 'Coulomb|Tesla|Farad|Henry|Weber|Lumen|Lux|Becquerel|Sievert|Decibel|Mól|Kandela|Hooke-törvény',
        5: 'Planck-állandó|Avogadro-szám|Boltzmann-állandó|Fénysebesség|Termodinamika főtételei|Entrópia|Doppler-effektus|Fotoeffektus|Heisenberg-féle határozatlansági reláció',
        6: 'Kepler-törvények|Boyle–Mariotte-törvény|Gay-Lussac-törvény|Bernoulli-törvény|Pascal-törvény|Coulomb-törvény|Faraday-törvény|Lenz-törvény|Snellius–Descartes-törvény|Kirchhoff-törvények',
        7: 'Maxwell-egyenletek|Schrödinger-egyenlet|Dirac-egyenlet|Navier–Stokes-egyenlet|Stefan–Boltzmann-törvény|Wien-féle eltolódási törvény|Bragg-törvény|Pauli-elv|Higgs-bozon|Kvark|Neutrínó|Foton|Gluon|Müon|Pozitron|Parsec|Ångström|Elektronvolt|Gray|Katal|Siemens|Steradián|Radián|Mach-szám|Reynolds-szám'
      },
      aliases: {
        'kwh': 'Kilowattóra',
        'loero': 'Lóerő',
        'si': 'Méter',
        'db': 'Decibel',
        'ev': 'Elektronvolt'
      }
    },
    {
      id: 'kviz_csillagkep',
      group: 'kviz',
      topicTag: 'space',
      harder: true,
      prompt: 'Csillagkép vagy csillagászati jelenség',
      hint: 'Pl. állatövi vagy északi/déli csillagkép, napfogyatkozás, galaxis vagy kozmikus jelenség',
      person: false,
      tiers: {
        1: 'Nagy Medve|Göncölszekér|Orion|Napfogyatkozás|Holdfogyatkozás|Tejútrendszer',
        2: 'Kis Medve|Cassiopeia|Fekete lyuk|Szupernóva|Hullócsillag|Meteorraj|Androméda-galaxis|Nagy Bumm',
        3: 'Oroszlán|Skorpió|Ikrek|Bika|Kos|Szűz|Mérleg|Nyilas|Bak|Vízöntő|Halak|Rák',
        4: 'Hattyú|Lant|Sas|Pegazus|Perseus|Sárkány|Herkules|Kígyótartó|Nagy Kutya|Kis Kutya|Dél Keresztje|Perszeidák',
        5: 'Pulzár|Kvazár|Neutroncsillag|Vörös óriás|Fehér törpe|Barna törpe|Sötét anyag|Sötét energia|Gravitációs hullám|Napszél|Napkitörés',
        6: 'Bereniké haja|Vadászebek|Ökörhajcsár|Északi Korona|Pajzs|Nyíl|Delfin|Csikó|Gyík|Kefeusz|Zsiráf|Hiúz|Szekeres|Háromszög|Kék óriás|Kettőscsillag|Gömbhalmaz',
        7: 'Kentaur|Hajógerinc|Hajófar|Vitorla|Tájoló|Kígyó|Vízikígyó|Holló|Serleg|Szextáns|Egyszarvú|Nyúl|Galamb|Eridánusz|Kettős csillag|Magellán-felhők|Rák-köd|Orion-köd|Lófej-köd|Sas-köd|Gyűrűs-köd|Oort-felhő|Kuiper-öv|Roche-határ|Lagrange-pont|Vöröseltolódás|Kozmikus háttérsugárzás|Geminidák|Leonidák'
      },
      aliases: {
        'tejut': 'Tejútrendszer',
        'andromeda': 'Androméda-galaxis',
        'big bang': 'Nagy Bumm',
        'goncolszeker': 'Göncölszekér',
        'kassziopeia': 'Cassiopeia'
      }
    },
    {
      id: 'kviz_okori_varos',
      group: 'kviz',
      topicTag: 'ancient',
      harder: true,
      prompt: 'Ókori város vagy romváros',
      hint: 'Pl. az ókor nagy városa, régészeti lelőhely vagy elveszett civilizáció központja',
      person: false,
      tiers: {
        1: 'Róma|Athén|Pompeji|Trója|Babilon',
        2: 'Spárta|Karthágó|Alexandria|Machu Picchu|Petra|Aquincum|Jeruzsálem',
        3: 'Théba|Memphisz|Luxor|Gíza|Perszepolisz|Ninive|Ur|Mükéné|Knósszosz|Delphoi',
        4: 'Epheszosz|Korinthosz|Olümpia|Milétosz|Halikarnasszosz|Pergamon|Palmyra|Teotihuacán|Chichén Itzá|Tikal',
        5: 'Herculaneum|Ostia|Szürakuszai|Tarentum|Savaria|Sopianae|Gorsium|Scarbantia|Brigetio|Arrabona|Türosz|Szidón|Büblosz',
        6: 'Uruk|Lagash|Akkád|Assur|Hattusa|Szardeisz|Gordion|Szusza|Ekbatana|Ktesziphón|Szamarkand|Buhara|Mohendzsodáró|Harappa|Angkor',
        7: 'Çatalhöyük|Göbekli Tepe|Jerikó|Ugarit|Mári|Ebla|Nuzi|Pella|Amphipolisz|Thesszaloniké|Büzantion|Panticapaeum|Olbia|Leptis Magna|Cyrene|Volubilis|Timgad|Dzseras|Baalbek|Dura-Európosz|Hatra|Meroé|Akszúm|Cuzco|Tiwanaku|Tenocstitlán|Palenque|Copán|Uxmal|Monte Albán|Caral|Cahokia'
      },
      aliases: {
        'pompei': 'Pompeji',
        'delphi': 'Delphoi',
        'chichen itza': 'Chichén Itzá',
        'tenochtitlan': 'Tenocstitlán',
        'angkor wat': 'Angkor'
      }
    },
    {
      id: 'kviz_talalmany_vilag',
      group: 'kviz',
      topicTag: 'invention',
      harder: true,
      prompt: 'Világtörténelmi találmány',
      hint: 'Pl. a technikatörténetet megváltoztató eszköz, eljárás vagy felfedezés',
      person: false,
      tiers: {
        1: 'Kerék|Könyvnyomtatás|Izzólámpa|Telefon|Internet',
        2: 'Gőzgép|Repülőgép|Autó|Rádió|Televízió|Számítógép|Iránytű|Puskapor|Papír',
        3: 'Penicillin|Mikroszkóp|Távcső|Fényképezőgép|Film|Villanymotor|Generátor|Tranzisztor|Mikrochip|Lézer',
        4: 'Varrógép|Írógép|Távíró|Fonográf|Gramofon|Röntgen|Hűtőszekrény|Légkondicionáló|Belső égésű motor|Dízelmotor|Sugárhajtómű|Radar',
        5: 'Tűzgyújtás|Írás|Eke|Vízimalom|Szélmalom|Óra|Szemüveg|Barométer|Hőmérő|Villámhárító|Dinamit|Vulkanizált gumi|Műanyag|Nejlon',
        6: 'Szövőgép|Fonógép|Bessemer-acél|Haber–Bosch-eljárás|Pasztörizálás|Védőoltás|Érzéstelenítés|Inzulin|DNS-szekvenálás|CRISPR|Műhold|GPS|Wi-Fi|Bluetooth|Okostelefon|3D nyomtatás',
        7: 'Astrolábium|Szextáns|Kronométer|Mágneses iránytű|Lőpor|Kengyel|Vetőgép|Cséplőgép|Kombájn|Kardántengely|Golyóscsapágy|Fogaskerék|Hidraulika|Pneumatika|Bimetál|Elektromágnes|Transzformátor|Váltakozó áram|Katódsugárcső|Folyadékkristály|LED|Napelem|Lítiumion-akkumulátor|Üvegszál|Optikai kábel|World Wide Web|TCP/IP|Blokklánc|Kvantumszámítógép'
      },
      aliases: {
        'korte': 'Izzólámpa',
        'villanykorte': 'Izzólámpa',
        'nyomtatas': 'Könyvnyomtatás',
        'tv': 'Televízió',
        'pc': 'Számítógép',
        'www': 'World Wide Web',
        'wifi': 'Wi-Fi'
      }
    },
    {
      id: 'kviz_hires_hajo',
      group: 'kviz',
      topicTag: 'vehicle_history',
      harder: true,
      prompt: 'Híres történelmi hajó vagy repülőgép',
      hint: 'Pl. neves hajó, expedíciós vitorlás, csatahajó vagy ikonikus repülőgéptípus',
      person: false,
      tiers: {
        1: 'Titanic|Concorde|Santa María|Boeing 747|Mayflower',
        2: 'Bismarck|Lusitania|Airbus A380|Spitfire|Wright Flyer|Spirit of St. Louis',
        3: 'HMS Victory|HMS Beagle|Endeavour|Bounty|Auróra|Potyomkin|Yamato|Hindenburg|SR-71 Blackbird',
        4: 'Niña|Pinta|Victoria|Golden Hind|Cutty Sark|Vasa|Mary Rose|Queen Mary|Queen Elizabeth|Britannic|Olympic|Carpathia',
        5: 'USS Enterprise|USS Missouri|USS Arizona|USS Constitution|HMS Dreadnought|HMS Hood|Tirpitz|Graf Spee|Scharnhorst|Enola Gay|B-52|B-2 Spirit|F-16|F-22|MiG-21',
        6: 'Fram|Endurance|Terror|Erebus|Kon-Tiki|Ra II|Calypso|Rainbow Warrior|Andrea Doria|Costa Concordia|Estonia|Wilhelm Gustloff|DC-3|Messerschmitt Bf 109|P-51 Mustang|Zero|Antonov An-225|Tu-144',
        7: 'USS Monitor|CSS Virginia|HMS Belfast|HMS Ark Royal|USS Yorktown|USS Midway|USS Nautilus|Kurszk|Szent István csatahajó|SMS Viribus Unitis|Novara|Szent Jupát|Kisfaludy gőzös|Kossuth múzeumhajó|Lajta monitor|Junkers Ju 52|Heinkel He 111|Avro Lancaster|B-17 Flying Fortress|B-29 Superfortress|Lockheed U-2|Bell X-1|X-15|Harrier|Eurofighter Typhoon|Gripen|F-35|Boeing 707|Airbus A320'
      },
      aliases: {
        'santa maria': 'Santa María',
        'jumbo jet': 'Boeing 747',
        '747': 'Boeing 747',
        'a380': 'Airbus A380',
        'blackbird': 'SR-71 Blackbird',
        'an-225': 'Antonov An-225',
        'aurora': 'Auróra'
      }
    },
    {
      id: 'kviz_klasszikus_iro',
      group: 'kviz',
      topicTag: 'literature',
      harder: true,
      person: true,
      prompt: 'Külföldi klasszikus író vagy költő',
      hint: 'Pl. a világirodalom híres költője, drámaírója vagy regényírója',
      person: true,
      tiers: {
        1: 'William Shakespeare|Johann Wolfgang von Goethe|Lev Tolsztoj|Fjodor Dosztojevszkij|Homérosz',
        2: 'Victor Hugo|Charles Dickens|Franz Kafka|Ernest Hemingway|George Orwell|Jules Verne|Agatha Christie',
        3: 'Dante Alighieri|Miguel de Cervantes|Molière|Jane Austen|Mark Twain|Edgar Allan Poe|Oscar Wilde|Gabriel García Márquez|Stephen King',
        4: 'Aleksandr Puskin|Anton Csehov|Nyikolaj Gogol|Mihail Bulgakov|Honoré de Balzac|Émile Zola|Gustave Flaubert|Stendhal|Thomas Mann|Hermann Hesse|Friedrich Schiller',
        5: 'Vergilius|Ovidius|Szophoklész|Euripidész|Giovanni Boccaccio|Francesco Petrarca|Voltaire|Alexandre Dumas|Charles Baudelaire|Arthur Rimbaud|Emily Brontë|Charlotte Brontë|Mary Shelley|Jonathan Swift|Daniel Defoe',
        6: 'James Joyce|Virginia Woolf|F. Scott Fitzgerald|John Steinbeck|William Faulkner|J. D. Salinger|Ray Bradbury|Isaac Asimov|Arthur C. Clarke|J. R. R. Tolkien|Albert Camus|Jean-Paul Sartre|Marcel Proust|Umberto Eco|Milan Kundera|Haruki Murakami',
        7: 'Aiszkhülosz|Arisztophanész|Horatius|Catullus|Geoffrey Chaucer|John Milton|Lord Byron|Percy Bysshe Shelley|John Keats|William Blake|Walter Scott|Robert Louis Stevenson|Rudyard Kipling|Joseph Conrad|H. G. Wells|Aldous Huxley|Samuel Beckett|Rainer Maria Rilke|Bertolt Brecht|Heinrich Heine|E. T. A. Hoffmann|Stefan Zweig|Henrik Ibsen|August Strindberg|Hans Christian Andersen|Jorge Luis Borges|Julio Cortázar|Pablo Neruda|Federico García Lorca|Fernando Pessoa|Nikosz Kazantzakisz|Orhan Pamuk|Jaroslav Hašek|Karel Čapek|Adam Mickiewicz|Henryk Sienkiewicz|Stanisław Lem'
      },
      aliases: {
        'shakespeare': 'William Shakespeare',
        'goethe': 'Johann Wolfgang von Goethe',
        'tolsztoj': 'Lev Tolsztoj',
        'dosztojevszkij': 'Fjodor Dosztojevszkij',
        'kafka': 'Franz Kafka',
        'orwell': 'George Orwell',
        'verne': 'Jules Verne',
        'hemingway': 'Ernest Hemingway',
        'dante': 'Dante Alighieri',
        'cervantes': 'Miguel de Cervantes',
        'tolkien': 'J. R. R. Tolkien'
      }
    },
    {
      id: 'kviz_epiteszet_stilus',
      group: 'kviz',
      topicTag: 'architecture',
      harder: true,
      prompt: 'Építészeti stílus vagy híres építész',
      hint: 'Pl. építészettörténeti korszak/stílus vagy világhírű építész',
      person: false,
      tiers: {
        1: 'Gótika|Barokk|Reneszánsz|Antoni Gaudí|Bauhaus',
        2: 'Klasszicizmus|Szecesszió|Román stílus|Art Deco|Le Corbusier|Frank Lloyd Wright',
        3: 'Rokokó|Modernizmus|Brutalizmus|Minimalizmus|Posztmodern|Zaha Hadid|Norman Foster|Frank Gehry',
        4: 'Bizánci stílus|Neogótika|Neoreneszánsz|Neobarokk|Neoklasszicizmus|Eklektika|Historizmus|Ludwig Mies van der Rohe|Walter Gropius|Renzo Piano',
        5: 'Dór|Ión|Korinthoszi|Mór stílus|Mudéjar|Tudor|György-korabeli|Viktoriánus|Empire|Biedermeier|Deconstructivizmus|High-tech|Santiago Calatrava|Tadao Ando|I. M. Pei',
        6: 'Andrea Palladio|Filippo Brunelleschi|Gian Lorenzo Bernini|Christopher Wren|Gustave Eiffel|Alvar Aalto|Oscar Niemeyer|Rem Koolhaas|Bjarke Ingels|Peter Zumthor|Kengo Kuma|Daniel Libeskind|Richard Rogers',
        7: 'Vitruvius|Donato Bramante|Leon Battista Alberti|Francesco Borromini|Balthasar Neumann|Johann Bernhard Fischer von Erlach|Karl Friedrich Schinkel|Otto Wagner|Adolf Loos|Josef Hoffmann|Hector Guimard|Victor Horta|Charles Rennie Mackintosh|Louis Sullivan|Eero Saarinen|Louis Kahn|Philip Johnson|Kenzo Tange|Toyo Ito|Shigeru Ban|Álvaro Siza|Herzog és de Meuron|Organikus építészet|Konstruktivizmus|Futurizmus|Metabolizmus|International Style|Palladianizmus|Platereszk|Manuellinus'
      },
      aliases: {
        'gaudi': 'Antoni Gaudí',
        'romani': 'Román stílus',
        'mies van der rohe': 'Ludwig Mies van der Rohe',
        'corbusier': 'Le Corbusier',
        'hadid': 'Zaha Hadid'
      }
    },
    {
      id: 'kviz_foldtani_kor',
      group: 'kviz',
      topicTag: 'geology',
      harder: true,
      prompt: 'Földtani korszak vagy őskori élőlény',
      hint: 'Pl. geológiai időszak (jura, kréta...) vagy kihalt őslény (mamut, trilobita...)',
      person: false,
      tiers: {
        1: 'Jura|Kréta|Triász|Mamut|Kardfogú tigris',
        2: 'Jégkorszak|Kambrium|Devón|Karbon|Perm|Trilobita|Ammonitesz|Pterodaktilusz',
        3: 'Pleisztocén|Holocén|Pangea|Megalodon|Ősmadár|Archaeopteryx|Plezioszaurusz|Ichthyoszaurusz|Óriáslajhár',
        4: 'Mezozoikum|Paleozoikum|Kainozoikum|Proterozoikum|Ordovícium|Szilur|Paleogén|Neogén|Miocén|Pliocén|Oligocén|Eocén|Paleocén',
        5: 'Dodo|Gyapjas orrszarvú|Barlangi medve|Barlangi oroszlán|Ír óriásszarvas|Mosasaurus|Dimetrodon|Dunkleosteus|Anomalocaris|Quetzalcoatlus',
        6: 'Archaikum|Hadeikum|Prekambrium|Ediakara|Kambriumi robbanás|Gondwana|Laurázsia|Tethys-óceán|Tiktaalik|Coelacanth|Smilodon|Megatherium|Glyptodon|Paraceratherium|Titanoboa',
        7: 'Fanerozoikum|Kriogén|Tónium|Antropocén|Bükk-korszak|Pannon-tenger|Rudapithecus|Hallucigenia|Opabinia|Pikaia|Eurypterida|Tengeri skorpió|Orthoceras|Belemnitesz|Crinoidea|Meganeura|Arthropleura|Gorgonopsia|Lystrosaurus|Cynodontia|Deinosuchus|Sarcosuchus|Basilosaurus|Livyatan|Terror-madár|Phorusrhacos|Moa|Elefántmadár|Tasmán tigris|Erszényes farkas'
      },
      aliases: {
        'smilodon': 'Kardfogú tigris',
        'osmadar': 'Archaeopteryx',
        'jura kor': 'Jura',
        'kreta kor': 'Kréta',
        'triasz kor': 'Triász'
      }
    },
    {
      id: 'kviz_vallas_fogalom',
      group: 'kviz',
      topicTag: 'religion',
      harder: true,
      prompt: 'Világvallás, szent könyv vagy egyházi fogalom',
      hint: 'Pl. nagy vallás, szent irat, egyházi tisztség vagy liturgikus fogalom',
      person: false,
      tiers: {
        1: 'Kereszténység|Iszlám|Buddhizmus|Hinduizmus|Biblia|Korán',
        2: 'Judaizmus|Zsidó vallás|Tóra|Pápa|Püspök|Rabbi|Imám|Karma|Nirvána',
        3: 'Katolicizmus|Protestantizmus|Ortodoxia|Református|Evangélikus|Sintoizmus|Taoizmus|Konfucianizmus|Szikhizmus|Talmud|Védák',
        4: 'Bíboros|Érsek|Plébános|Lelkész|Szerzetes|Apáca|Apát|Dalai Láma|Muezzin|Ajatollah|Zarándoklat|Keresztség|Eucharisztia',
        5: 'Bencések|Ferencesek|Domonkosok|Jezsuiták|Pálosok|Ciszterciek|Karmeliták|Szunnita|Síita|Zen|Theraváda|Mahájána|Dzsainizmus|Zoroasztrizmus',
        6: 'Ószövetség|Újszövetség|Evangélium|Zsoltár|Upanisadok|Bhagavad-gítá|Tripitaka|Aveszta|Tao te king|Mekkai zarándoklat|Haddzs|Ramadán|Jom kippur|Hanuka|Pészah|Sábát|Böjt',
        7: 'Bahá’í|Kopt|Anglikán|Unitárius|Baptista|Metodista|Presbiteriánus|Kvéker|Mormon|Szúfizmus|Kabbala|Haszidizmus|Gnoszticizmus|Manicheizmus|Arianizmus|Kálvinizmus|Lutheranizmus|Pietizmus|Ökumenizmus|Kánonjog|Enciklika|Bulla|Konklávé|Szinódus|Zsinat|Liturgia|Vesperás|Matutinum|Ikonsztáz|Minaret|Mihráb|Sztúpa|Pagoda|Torii|Menóra'
      },
      aliases: {
        'zsido': 'Zsidó vallás',
        'zsidóság': 'Judaizmus',
        'reinkarnacio': 'Karma',
        'haddzs': 'Mekkai zarándoklat',
        'uj szovetseg': 'Újszövetség',
        'oszovetseg': 'Ószövetség'
      }
    },
    {
      id: 'kviz_nemzetkozi_szerv',
      group: 'kviz',
      topicTag: 'politics',
      harder: true,
      prompt: 'Nemzetközi szervezet vagy történelmi szerződés',
      hint: 'Pl. ENSZ, NATO, EU, szakosított szervezet vagy neves békeszerződés',
      person: false,
      tiers: {
        1: 'ENSZ|Európai Unió|NATO|UNESCO|WHO',
        2: 'UNICEF|Vöröskereszt|IMF|Világbank|OPEC|NOB|FIFA',
        3: 'WTO|OECD|EBESZ|Európa Tanács|Visegrádi Csoport|Schengeni egyezmény|Trianoni béke|Versailles-i béke',
        4: 'BRICS|G7|G20|G8|ASEAN|Afrikai Unió|Arab Liga|Nemzetközösség|Nemzetközi Bíróság|Interpol|Europol|CERN|ESA',
        5: 'FAO|ILO|UNHCR|IAEA|NAÜ|WMO|ITU|UPU|ICAO|IMO|Greenpeace|Amnesty International|Orvosok Határok Nélkül|WWF',
        6: 'Maastrichti szerződés|Lisszaboni szerződés|Római szerződés|Párizsi klímaegyezmény|Kiotói jegyzőkönyv|Genfi egyezmények|Vesztfáliai béke|Bécsi kongresszus|Jaltai konferencia|Potsdami konferencia',
        7: 'Népszövetség|Varsói Szerződés|KGST|EFTA|NAFTA|USMCA|Mercosur|ECOWAS|SADC|OIC|OAS|APEC|SCO|Sanghaji Együttműködési Szervezet|Bretton Woods|Breszt-litovszki béke|Utrechti béke|Augsburgi vallásbéke|Tordesillasi szerződés|Magna Carta|Helsinki záróokmány|Daytoni egyezmény|Camp David-i egyezmény|Oslói megállapodás|Antarktisz-egyezmény|Montreali jegyzőkönyv|NPT|START'
      },
      aliases: {
        'eu': 'Európai Unió',
        'un': 'ENSZ',
        'v4': 'Visegrádi Csoport',
        'schengen': 'Schengeni egyezmény',
        'voroskereszt': 'Vöröskereszt',
        'msf': 'Orvosok Határok Nélkül',
        'icj': 'Nemzetközi Bíróság'
      }
    },
    {
      id: 'kviz_hires_festmeny',
      group: 'kviz',
      topicTag: 'artwork',
      harder: true,
      prompt: 'Világhírű festmény vagy szobor',
      hint: 'Pl. ikonikus festmény, freskó vagy szobor a művészettörténetből',
      person: false,
      tiers: {
        1: 'Mona Lisa|Csillagos éj|A sikoly|Az utolsó vacsora|Dávid-szobor',
        2: 'Guernica|Leány gyöngy fülbevalóval|Vénusz születése|A gondolkodó|Éjjeli őrjárat|Az emlékezet állandósága',
        3: 'Ádám teremtése|Vízililiomok|Napraforgók|A szabadság vezeti a népet|Milói Vénusz|Szamothrakéi Niké|Majális|A magányos cédrus',
        4: 'Az athéni iskola|Tavasz|Primavera|A csók|Amerikai gótika|A nagy hullám Kanagavánál|Éjszakai baglyok|Las Meninas|Udvarhölgyek',
        5: 'A gyönyörök kertje|Bábel tornya|Vadászok a hóban|Arnolfini házaspár|Szabadság-szobor|Pietà|Mózes|Laokoón-csoport|Diszkoszvető',
        6: 'A Medúza tutaja|Reggeli a szabadban|Olympia|A bál a Moulin de la Galette-ben|Impresszió, a felkelő nap|Vasárnap délután a Grande Jatte szigeten|Kártyázók|A vándor a ködtenger felett|Ofélia|Ásító inas|Honfoglalás',
        7: 'Szent Máté elhivatása|Judit lefejezi Holofernészt|Szaturnusz felfalja gyermekét|1808. május 3.|A hinta|Marat halála|A sabin nők elrablása|A tutaj|Az ember fia|Kék lovas|Sárga-vörös-kék|Fekete négyzet|Kompozíció VIII|No. 5, 1948|Campbell’s leveskonzervek|Whistler anyja|Christina világa|Gótikus|Krisztus Pilátus előtt|Golgota|Ecce Homo|Zarándoklás a cédrusokhoz|Vihar a Balatonon|Rőzsehordó nő'
      },
      aliases: {
        'sikoly': 'A sikoly',
        'david': 'Dávid-szobor',
        'utolso vacsora': 'Az utolsó vacsora',
        'gyongy fulbevalos lany': 'Leány gyöngy fülbevalóval',
        'elfolyo orak': 'Az emlékezet állandósága',
        'maganyos cedrus': 'A magányos cédrus',
        'csok': 'A csók'
      }
    },
    {
      id: 'kviz_zenei_fogalom',
      group: 'kviz',
      topicTag: 'classical_music',
      harder: true,
      prompt: 'Komolyzenei fogalom, opera vagy hangnem',
      hint: 'Pl. zenei szakkifejezés (allegro, fúga...), tempójelzés, hangnem vagy híres műfaj',
      person: false,
      tiers: {
        1: 'Szimfónia|Opera|Forte|Piano|Allegro|Szonáta',
        2: 'Adagio|Andante|Presto|Crescendo|Dúr|Moll|Kórus|Zenekar|Karmester|Ária',
        3: 'Fúga|Kánon|Rapszódia|Koncert|Versenymű|Nyitány|Rekviem|Oratórium|Kantáta|Basso|Szoprán|Alt|Tenor|Bariton',
        4: 'Staccato|Legato|Pizzicato|Vibrato|Tremolo|Glissando|Fortissimo|Pianissimo|Decrescendo|Diminuendo|Moderato|Largo|Lento|Vivace',
        5: 'Vonósnégyes|Kamarazene|Etűd|Noktürn|Prelúdium|Toccata|Scherzo|Menüett|Szvit|Polonéz|Mazurka|Balett|Librettó|Partitúra',
        6: 'C-dúr|G-dúr|D-dúr|D-moll|E-moll|C-moll|Fisz|B|Kereszt|Oktáv|Kvint|Kvart|Terc|Szext|Szeptim|Prím|Szekund|Hármashangzat|Akkord|Arpeggio',
        7: 'Fermata|Rubato|A cappella|Bel canto|Coloratura|Recitativo|Leitmotiv|Vezérmotívum|Ellenpont|Polifónia|Homofónia|Monofónia|Dodekafónia|Szerializmus|Atonalitás|Pentatónia|Kromatikus skála|Diatonikus skála|Dór hangsor|Fríg hangsor|Líd hangsor|Mixolíd hangsor|Eol hangsor|Lokriszi hangsor|Basso continuo|Passacaglia|Chaconne|Rondó|Szonátaforma|Expozíció|Kidolgozás|Repríz|Kóda|Kadencia'
      },
      aliases: {
        'requiem': 'Rekviem',
        'dur': 'Dúr',
        'moll': 'Moll',
        'acappella': 'A cappella',
        'szonata': 'Szonáta'
      }
    },
    {
      id: 'kviz_biologia_sejt',
      group: 'kviz',
      topicTag: 'biology',
      harder: true,
      prompt: 'Biológiai fogalom, sejtalkotó vagy hormon',
      hint: 'Pl. sejtszervecske, genetikai fogalom, hormon, enzim vagy biológiai folyamat',
      person: false,
      tiers: {
        1: 'DNS|Fotoszintézis|Sejtmag|Adrenalin|Inzulin',
        2: 'RNS|Mitokondrium|Kromoszóma|Gén|Evolúció|Mutáció|Dopamin|Szerotonin|Hemoglobin',
        3: 'Riboszóma|Sejtmembrán|Sejtfal|Kloroplasztisz|Klorofill|Enzim|Fehérje|Aminosav|Glükóz|Tesztoszteron|Ösztrogén|Melatonin',
        4: 'Miózis|Mitózis|Meiózis|Ozmózis|Diffúzió|Sejtlégzés|ATP|Antitest|Antigén|Fehérvérsejt|Vörösvérsejt|Vérlemezke|Kortizol|Oxitocin|Endorfin',
        5: 'Golgi-készülék|Endoplazmatikus retikulum|Lizoszóma|Citoplazma|Vakuólum|Sejtváz|Szimbiózis|Parazitizmus|Kommenzalizmus|Homeosztázis|Metabolizmus|Anyagcsere|Progeszteron|Tiroxin|Növekedési hormon',
        6: 'mRNS|tRNS|rRNS|Transzkripció|Transzláció|Replikáció|Allél|Genotípus|Fenotípus|Homozigóta|Heterozigóta|Domináns|Recesszív|Szinapszis|Axon|Dendrit|Neuron|Mielinhüvely|Glükagon|Aldoszteron|Vazopresszin',
        7: 'Peroxiszóma|Centriólum|Plazmid|Bakteriofág|Retrovírus|Kapszid|Telomer|Epigenetika|Metiláció|Hiszton|Kodon|Antikodon|Exon|Intron|Splicing|Citromsavciklus|Szent-Györgyi–Krebs-ciklus|Glikolízis|Calvin-ciklus|Oxidatív foszforiláció|Apoptózis|Autofágia|Fagocitózis|Pinocitózis|Kemotaxis|Fototropizmus|Geotropizmus|Eritropoetin|Leptin|Ghrelin|Kalcitonin|Parathormon'
      },
      aliases: {
        'dna': 'DNS',
        'rna': 'RNS',
        'krebs ciklus': 'Szent-Györgyi–Krebs-ciklus',
        'er': 'Endoplazmatikus retikulum',
        'golgi': 'Golgi-készülék'
      }
    },
    {
      id: 'kviz_foldrajzi_fogalom',
      group: 'kviz',
      topicTag: 'geography',
      harder: true,
      prompt: 'Földrajzi vagy tektonikai fogalom',
      hint: 'Pl. felszínforma, éghajlati öv, kőzetlemez-jelenség vagy vízrajzi fogalom',
      person: false,
      tiers: {
        1: 'Egyenlítő|Gleccser|Félsziget|Sziget|Vulkán|Földrengés',
        2: 'Fjord|Delta|Kanyon|Gejzír|Cunami|Szavanna|Tundra|Tajga|Esőerdő|Oázis',
        3: 'Tektonika|Kőzetlemez|Sarkkör|Ráktérítő|Baktérítő|Hosszúsági kör|Szélességi kör|Greenwichi délkör|Délkör|Sztyeppe|Pampa|Préri',
        4: 'Karszt|Dolina|Cseppkő|Sztalaktit|Sztalagmit|Moréna|U-völgy|V-völgy|Meander|Holtág|Torkolat|Vízválasztó|Vízgyűjtő terület|Lagúna|Atoll|Korallzátony',
        5: 'Szubdukció|Rift|Árok|Hátság|Kaldera|Magmakamra|Láva|Piroklaszt|Lahar|Epicentrum|Hipocentrum|Richter-skála|Vetődés|Gyűrődés|Röghegység|Lánchegység',
        6: 'Izobár|Izoterma|Albedó|Permafroszt|Örökfagy|Löss|Hordalékkúp|Törmelékkúp|Sivatagi dűne|Barkán|Wadi|Száhel|Puszta|Mocsár|Láp|Berek|Ártér|Terasz|Belső-tenger|Self',
        7: 'Izosztázia|Orogenezis|Epirogenezis|Transzform vető|Szent András-törésvonal|Mariana-árok|Közép-atlanti-hátság|Peneplén|Inselberg|Tanúhegy|Kueszta|Graben|Horst|Belső-delta|Esztuárium|Tölcsértorkolat|Bifurkáció|Kriptodepresszió|Endorheikus medence|Freatikus kitörés|Fumarola|Szolfatára|Mofetta|Karr|Polje|Uvala|Zsomboly|Ponor|Víznyelő|Karsztforrás'
      },
      aliases: {
        'tsunami': 'Cunami',
        'meridian': 'Délkör',
        'zsomboly': 'Zsomboly',
        'kanyon': 'Kanyon',
        'esoerdo': 'Esőerdő'
      }
    },
    {
      id: 'kviz_kozepkori_uralkodo',
      group: 'kviz',
      topicTag: 'royalty',
      harder: true,
      person: true,
      prompt: 'Külföldi uralkodó, császár vagy hadvezér',
      hint: 'Pl. ókori, középkori vagy újkori külföldi király, császár, királynő vagy hadvezér',
      person: true,
      tiers: {
        1: 'Julius Caesar|Napóleon|Kleopátra|Nagy Sándor|II. Erzsébet',
        2: 'Nagy Károly|Dzsingisz kán|Augustus|VIII. Henrik|XIV. Lajos|Viktória királynő|I. Erzsébet|Nagy Péter',
        3: 'Néró|Hannibál|I. Szulejmán|Mária Terézia|Ferenc József|Attila|Oroszlánszívű Richárd|I. Katalin|Nagy Katalin|I. Frigyes Barbarossa',
        4: 'Marcus Aurelius|Constantinus|Traianus|Hadrianus|Caligula|Tiberius|Tutanhamon|II. Ramszesz|Hódító Vilmos|XVI. Lajos|Marie Antoinette|Nagy Frigyes|Rettegett Iván',
        5: 'I. Justinianus|Szaladin|Kubiláj kán|Timur Lenk|II. Mehmed|V. Károly|II. Fülöp|IV. Henrik|XIII. Lajos|II. József|II. Vilmos|II. Miklós|Círusz|Dareiosz|Xerxész',
        6: 'Boudica|Hatsepszut|Ehnaton|Hammurapi|Nabukodonozor|Asóka|Csin Si Huang-ti|Tokugava Iejaszu|Oda Nobunaga|Montezuma|Atahualpa|Mansa Musa|Haile Selassie|I. Ottó|II. Frigyes|Földnélküli János|V. Henrik|VII. Henrik|Stuart Mária',
        7: 'Diocletianus|Vespasianus|Claudius|Antoninus Pius|Septimius Severus|Theodosius|Herakleiosz|II. Baszileiosz|Hárún ar-Rasíd|I. Abd ar-Rahmán|Bábur|Akbar|Sáh Dzsahán|Aurangzeb|Kanghszi|Csien-lung|Meidzsi császár|Szedzsong király|Gusztáv Adolf|XII. Károly|III. Sobieski János|I. Kázmér|IV. Károly|Wenceslas|I. Ferenc|II. Lipót|III. György|IV. György|VII. Eduárd|I. Juan Carlos'
      },
      aliases: {
        'caesar': 'Julius Caesar',
        'napoleon': 'Napóleon',
        'kleopatra': 'Kleopátra',
        'dzsingisz': 'Dzsingisz kán',
        'szulejman': 'I. Szulejmán',
        'barbarossa': 'I. Frigyes Barbarossa',
        'napkiraly': 'XIV. Lajos',
        'erzsebet': 'II. Erzsébet'
      }
    },
    {
      id: 'kviz_kemiai_vegyulet',
      group: 'kviz',
      topicTag: 'chemistry',
      harder: true,
      prompt: 'Híres kémiai vegyület, sav vagy ötvözet',
      hint: 'Pl. mindennapi vagy ipari vegyület, sav, lúg, gáz vagy fémötvözet',
      person: false,
      tiers: {
        1: 'Víz|Szén-dioxid|Konyhasó|Acél|Bronz',
        2: 'Sósav|Kénsav|Ammónia|Metán|Alkohol|Etanol|Szódabikarbóna|Ecetsav|Sárgaréz',
        3: 'Salétromsav|Szénsav|Citromsav|Foszforsav|Ózon|Szén-monoxid|Hidrogén-peroxid|Nátrium-hidroxid|Mészkő|Glükóz|Szacharóz',
        4: 'Kálium-permanganát|Réz-szulfát|Kékgálic|Gipsz|Kloroform|Éter|Aceton|Benzol|Propán|Bután|Etán|Etilén|Fehérarany|Rozsdamentes acél',
        5: 'Dinitrogén-oxid|Kéjgáz|Kén-hidrogén|Kén-dioxid|Nitrogén-dioxid|Kálium-cianid|Cián|Arzén-trioxid|Koffein|Nikotin|Aszpirin|Paracetamol|Inox|Öntöttvas|Duralumínium',
        6: 'Bórsav|Tejsav|Almasav|Borkősav|Hangyasav|Oxálsav|Bór-trioxid|Szilícium-dioxid|Kvarc|Alumínium-oxid|Vas-oxid|Rozsda|Kálium-nitrát|Salétrom|Nátrium-karbonát|Mosószóda|Kalcium-oxid|Égetett mész|Oltott mész|Metanol|Glicerin|Fenol|Formaldehid',
        7: 'Királyvíz|Fluorsav|Hidrogén-fluorid|Perklórsav|Krómsav|Szelénsav|Nátrium-hipoklorit|Hypo|Ammonium-nitrát|Urea|Karbamid|Toluol|Xilol|Naftalin|Sztirol|Polietilén|Polipropilén|PVC|Teflon|PTFE|Polisztirol|Poliuretán|Nitroglicerin|TNT|Trinitrotoluol|Kordit|Alpakka|Újezüst|Konstantán|Invar|Amalgám|Elektron|Forrasztóón|Babbitt-fém|Nitinol|Titán-dioxid|Volfrám-karbid'
      },
      aliases: {
        'h2o': 'Víz',
        'co2': 'Szén-dioxid',
        'nacl': 'Konyhasó',
        'co': 'Szén-monoxid',
        'nh3': 'Ammónia',
        'ch4': 'Metán',
        'h2so4': 'Kénsav',
        'hcl': 'Sósav',
        'naoh': 'Nátrium-hidroxid',
        'hypo': 'Nátrium-hipoklorit'
      }
    },
    {
      id: 'kviz_mitologiai_hos',
      group: 'kviz',
      topicTag: 'myth_hero',
      harder: true,
      prompt: 'Klasszikus irodalmi vagy mitológiai hős',
      hint: 'Pl. görög, római, germán vagy világirodalmi hős, legendás alak',
      person: false,
      tiers: {
        1: 'Odüsszeusz|Akhilleusz|Héraklész|Artúr király|Robin Hood',
        2: 'Prométheusz|Ikarosz|Perszeusz|Thészeusz|Hamlet|Rómeó|Júlia|Don Quijote',
        3: 'Hektór|Párisz|Heléna|Orpheusz|Eurüdiké|Iaszón|Médeia|Oidipusz|Antigoné|Faust|Mefisztó|D’Artagnan',
        4: 'Aineiasz|Romulus|Remus|Bellerophontész|Daidalosz|Midász|Sziszüphosz|Tantalosz|Gilgames|Beowulf|Siegfried|Lancelot|Merlin',
        5: 'Toldi Miklós|János vitéz|Kukorica Jancsi|Lúdas Matyi|Csongor|Tünde|Bánk bán|Raszkolnyikov|Anna Karenina|Jean Valjean|Javert|Monte Cristo grófja|Edmond Dantès',
        6: 'Agamemnón|Meneláosz|Patroklosz|Aiasz|Diomédész|Priamosz|Kasszandra|Pénelopé|Télemakhosz|Kirké|Kalüpszó|Ariadné|Phaidra|Élektra|Oresztész|Atalanta|Hippomenész|Krimhilda|Brünhilda|Trisztán|Izolda|Parzival|Gawain|Morgana',
        7: 'Enkidu|Ráma|Szítá|Ardzsuna|Krisna|Bhíma|Hanumán|Cú Chulainn|Fionn mac Cumhaill|Väinämöinen|Ilmarinen|Lemminkäinen|Roland|El Cid|Till Eulenspiegel|Münchhausen báró|Gulliver|Robinson Crusoe|Péntek|Don Juan|Casanova|Werther|Othello|Macbeth|Lear király|Prospero|Gatsby|Jay Gatsby|Holden Caulfield|Ahab kapitány|Ishmael|Nemo kapitány|Phileas Fogg|Huckleberry Finn|Tom Sawyer|Oliver Twist|Ebenezer Scrooge|Dorian Gray|Dr. Jekyll|Mr. Hyde|Victor Frankenstein'
      },
      aliases: {
        'herkules': 'Héraklész',
        'artur': 'Artúr király',
        'achilles': 'Akhilleusz',
        'odysseus': 'Odüsszeusz',
        'romeo': 'Rómeó',
        'dartagnan': 'D’Artagnan',
        'monte cristo': 'Monte Cristo grófja',
        'toldi': 'Toldi Miklós'
      }
    },
    {
      id: 'kviz_gazdasag_fogalom',
      group: 'kviz',
      topicTag: 'economics',
      harder: true,
      prompt: 'Közgazdasági vagy pénzügyi fogalom',
      hint: 'Pl. makro- vagy mikrogazdasági fogalom, tőzsdei vagy banki kifejezés',
      person: false,
      tiers: {
        1: 'Infláció|GDP|Kamat|Tőzsde|Részvény|Adó',
        2: 'Hitel|ÁFA|Árfolyam|Deviza|Valuta|Kötvény|Osztalék|Monopólium|Recesszió|Válság',
        3: 'Kereslet|Kínálat|Defláció|Költségvetés|Államadósság|Alapkamat|Jegybank|Vám|Import|Export|Profit|Haszon|Csőd',
        4: 'GNP|Munkanélküliség|Stagfláció|Hiperinfláció|Likviditás|Befektetés|Portfólió|Index|Bika piac|Medve piac|Shortolás|Opció|Határidős ügylet|Kockázati tőke',
        5: 'Oligopólium|Kartell|Dömping|Subvenció|Támogatás|Kereskedelmi mérleg|Fizetési mérleg|Folyó fizetési mérleg|Fekete gazdaság|Szürkegazdaság|Mérleg|Eredménykimutatás|Cash flow|Amortizáció',
        6: 'THM|EBKM|BUBOR|EURIBOR|LIBOR|Kamatláb|Reálkamat|Nominálkamat|Hozam|Kockázat|Diverzifikáció|Fedezeti alap|Hedge fund|ETF|IPO|Tőzsdei bevezetés|Piaci kapitalizáció|EBITDA|ROI|ROE',
        7: 'Gini-együttható|Lorenz-görbe|Phillips-görbe|Laffer-görbe|Engel-törvény|Gresham-törvény|Pareto-hatékonyság|Nash-egyensúly|Komparatív előny|Abszolút előny|Határhaszon|Határköltség|Rugalmasság|Árrugalmasság|Externália|Közjószág|Potyautas probléma|Aszimmetrikus információ|Erkölcsi kockázat|Kontraszelekció|Keynesianizmus|Monetarizmus|Merkantilizmus|Fiziokratizmus|Kvantitatív lazítás|Arbitrázs|Tőkeáttétel|Derivatíva|Swap|CDS|Repo'
      },
      aliases: {
        'afa': 'ÁFA',
        'gdp': 'GDP',
        'thm': 'THM',
        'etf': 'ETF',
        'ipo': 'IPO',
        'bika': 'Bika piac',
        'medve': 'Medve piac'
      }
    },
    {
      id: 'kviz_pszichologia',
      group: 'kviz',
      topicTag: 'psychology',
      harder: true,
      prompt: 'Pszichológiai vagy filozófiai fogalom',
      hint: 'Pl. pszichológiai jelenség, személyiségelmélet, logikai vagy filozófiai irányzat',
      person: false,
      tiers: {
        1: 'Stressz|Depresszió|Empátia|Tudatalatti|Ego|Fóbia',
        2: 'Szorongás|Trauma|Placebo|Introvertált|Extrovertált|Önbizalom|Kiégés|Burnout|Etika|Logika',
        3: 'Kognitív disszonancia|Pavlov-reflex|Kondicionálás|Pszichoanalízis|Id|Szuperego|Archetípus|Flow|Maslow-piramis|Skizofrénia|Bipoláris zavar|ADHD|Autizmus',
        4: 'Nárcizmus|Paranoia|Obszesszív-kompulzív zavar|OCD|PTSD|Pánikroham|Amnézia|Hallucináció|Téveszme|Projekció|Elfojtás|Szublimáció|Racionalizálás|Sztoicizmus|Egzisztencializmus',
        5: 'Rorschach-teszt|IQ|Érzelmi intelligencia|EQ|Behaviorizmus|Gestalt|Kognitív terápia|Hipnózis|Szuggesztió|Stockholm-szindróma|Imposztor-szindróma|Dunning–Kruger-hatás|Holdudvarhatás|Bystander-effektus',
        6: 'Empirizmus|Racionalizmus|Idealizmus|Materializmus|Pragmatizmus|Pozitivizmus|Nihilizmus|Relativizmus|Hedonizmus|Utilitarizmus|Determinizmus|Szabad akarat|Dualizmus|Monizmus|Szkepticizmus|Cinicizmus|Epikureizmus',
        7: 'Fenomenológia|Hermeneutika|Strukturalizmus|Posztstrukturalizmus|Dekonstrukció|Dialektika|Kategorikus imperatívusz|Ockham borotvája|Barlanghasonlat|Társadalmi szerződés|Tabula rasa|Cogito ergo sum|Solipszizmus|Ontológia|Episztemológia|Metafizika|Esztétika|Axiológia|Nocebo|Pygmalion-effektus|Hawthorne-effektus|Megerősítési torzítás|Horgonyzás|Sunk cost|Anhedónia|Alexitímia|Disszociáció|Katarzis|Anima|Animus|Árnyék|Kollektív tudattalan'
      },
      aliases: {
        'dunning kruger': 'Dunning–Kruger-hatás',
        'maslow': 'Maslow-piramis',
        'ocd': 'OCD',
        'ptsd': 'PTSD',
        'eq': 'Érzelmi intelligencia',
        'imposztor': 'Imposztor-szindróma',
        'stockholm': 'Stockholm-szindróma'
      }
    },
    {
      id: 'kviz_feltalalo_mernok',
      group: 'kviz',
      topicTag: 'scientist',
      harder: true,
      person: true,
      prompt: 'Híres mérnök, informatikus vagy matematikus',
      hint: 'Pl. a matematika, a számítástechnika vagy a mérnöktudomány úttörője',
      person: true,
      tiers: {
        1: 'Nikola Tesla|Alan Turing|Thomas Edison|Neumann János|Pitagorasz',
        2: 'Archimédész|Euklidész|Leonardo da Vinci|Steve Jobs|Bill Gates|Elon Musk|Tim Berners-Lee',
        3: 'Carl Friedrich Gauss|Leonhard Euler|Ada Lovelace|Linus Torvalds|Grace Hopper|Bolyai János|Erdős Pál|Alexander Graham Bell',
        4: 'Blaise Pascal|Pierre de Fermat|René Descartes|Gottfried Wilhelm Leibniz|Bernhard Riemann|Kurt Gödel|Claude Shannon|Dennis Ritchie|Ken Thompson|Guglielmo Marconi',
        5: 'James Watt|George Stephenson|Wright fivérek|Henry Ford|Karl Benz|Rudolf Diesel|Gustave Eiffel|Isambard Kingdom Brunel|Wernher von Braun|Szergej Koroljov|Kármán Tódor|Bánki Donát|Kandó Kálmán',
        6: 'Donald Knuth|Edsger Dijkstra|Bjarne Stroustrup|Guido van Rossum|James Gosling|Brendan Eich|Vint Cerf|Bob Kahn|John McCarthy|Marvin Minsky|Geoffrey Hinton|Yann LeCun|Charles Babbage|Konrad Zuse|Hedy Lamarr',
        7: 'Al-Hvárizmi|Fibonacci|Évariste Galois|Niels Henrik Abel|Augustin-Louis Cauchy|Joseph-Louis Lagrange|Pierre-Simon Laplace|Joseph Fourier|Georg Cantor|David Hilbert|Henri Poincaré|Srinivasa Ramanujan|Emmy Noether|Szofja Kovalevszkaja|Andrew Wiles|Grigorij Perelman|Terence Tao|Lovász László|Szemerédi Endre|Simonyi Károly|Charles Simonyi|Andy Grove|Gróf András|Gordon Moore|Robert Noyce|Jack Kilby|William Shockley|John Bardeen|Walter Brattain|Douglas Engelbart|Ivan Sutherland|Alan Kay|Leslie Lamport|Barbara Liskov|Margaret Hamilton|Katherine Johnson'
      },
      aliases: {
        'tesla': 'Nikola Tesla',
        'turing': 'Alan Turing',
        'edison': 'Thomas Edison',
        'gauss': 'Carl Friedrich Gauss',
        'euler': 'Leonhard Euler',
        'torvalds': 'Linus Torvalds',
        'berners lee': 'Tim Berners-Lee',
        'ada': 'Ada Lovelace',
        'dijkstra': 'Edsger Dijkstra'
      }
    },
    {
      id: 'kviz_vilag_latnivalo',
      group: 'kviz',
      topicTag: 'landmark',
      prompt: 'Világhírű látnivaló vagy nevezetesség',
      hint: 'Pl. híres torony, szobor, híd, templom, romváros vagy természeti csoda',
      person: false,
      tiers: {
        1: 'Eiffel-torony|Szabadság-szobor|Colosseum|Gízai piramisok|Kínai nagy fal|Big Ben|Pisai ferde torony',
        2: 'Tádzs Mahal|Machu Picchu|Megváltó Krisztus szobor|Sydney-i Operaház|Golden Gate híd|Sagrada Família|Akropolisz|Niagara-vízesés',
        3: 'Brandenburgi kapu|Louvre|Buckingham-palota|Kreml|Stonehenge|Grand Canyon|Mount Rushmore|Tower Bridge|Notre-Dame|Trevi-kút',
        4: 'Petra|Angkorvat|Chichén Itzá|Vatikán|Sixtus-kápolna|Hagia Sophia|Kék Mecset|Alhambra|Neuschwanstein|Versailles|Hollywood felirat',
        5: 'Burj Khalifa|Times Square|Empire State Building|Central Park|Victoria-vízesés|Iguazú-vízesés|Uluru|Ayers Rock|Santorini|Pompeii|Moai szobrok',
        6: 'Vörös tér|Tiltott Város|Agyaghadsereg|Fudzsi|Matterhorn|Mont Saint-Michel|Cinque Terre|Plitvicei-tavak|Kappadókia|Pamukkale|Szent Márk tér|Burano',
        7: 'Borobudur|Bagan|Sigiriya|Potala palota|Kiyomizu-dera|Fushimi Inari|Szent Bazil székesegyház|Vaszilij Blazsennij|Dózsé-palota|Ponte Vecchio|Rialto híd|Charles Bridge|Károly híd|Szent Péter tér|Szent István-bazilika|Országház|Buda vára|Halászbástya|Hősök tere|La Rambla|Park Güell|Alcázar|Schönbrunn|Práter|Kék barlang|Bled-tó|Hallstatt|Trolltunga|Preikestolen|Skogafoss|Blue Lagoon'
      },
      aliases: {
        'eiffel': 'Eiffel-torony',
        'szabadsagszobor': 'Szabadság-szobor',
        'piramisok': 'Gízai piramisok',
        'taj mahal': 'Tádzs Mahal',
        'golden gate': 'Golden Gate híd',
        'pisa': 'Pisai ferde torony',
        'sagrada': 'Sagrada Família',
        'operahaz': 'Sydney-i Operaház',
        'angkor': 'Angkorvat',
        'chichen itza': 'Chichén Itzá',
        'burdzs kalifa': 'Burj Khalifa',
        'niagara': 'Niagara-vízesés',
        'karoly hid': 'Károly híd'
      }
    },
    {
      id: 'kviz_foldresz_terulet',
      group: 'kviz',
      topicTag: 'region',
      prompt: 'Földrész, félsziget vagy híres régió',
      hint: 'Pl. kontinens, nagy félsziget, történelmi vagy földrajzi régió a világból',
      person: false,
      tiers: {
        1: 'Európa|Ázsia|Afrika|Észak-Amerika|Dél-Amerika|Ausztrália|Antarktisz|Skandinávia',
        2: 'Balkán|Appennini-félsziget|Ibériai-félsziget|Szibéria|Közel-Kelet|Karib-térség|Közép-Amerika|Óceánia|Grönland|Kárpát-medence',
        3: 'Erdély|Toszkána|Bajorország|Provence|Katalónia|Andalúzia|Skócia|Wales|Szicília|Szardínia|Korzika|Krím-félsziget',
        4: 'Alaszka|Patagónia|Lappföld|Flandria|Bretagne|Normandia|Lotaringia|Szilézia|Morvaország|Dalmácia|Isztria|Peloponnészosz|Kréta',
        5: 'Jutland|Kola-félsziget|Kamcsatka|Jukatan|Florida|Kalifornia|Texas|Kasmír|Tibet|Mandzsúria|Bengál|Anatólia|Kaukázus|Mezopotámia',
        6: 'Levante|Magreb|Száhel|Polinézia|Melanézia|Mikronézia|Indokína|Maláj-félsziget|Koreai-félsziget|Dekán|Szumátra|Jáva|Borneó|Kálidónia',
        7: 'Baszkföld|Asztúria|Galícia|Lombardia|Piemont|Veneto|Campania|Szászország|Baden-Württemberg|Hessen|Tirol|Stájerország|Burgenland|Karintia|Bukovina|Besszarábia|Vajdaság|Felvidék|Kárpátalja|Partium|Székelyföld|Muravidék|Dobrudzsa|Trákia|Epirusz|Thesszália|Szahalin|Tasmánia|Tűzföld|Labrador|Yukon|Núbia|Fönícia|Katalánföld'
      },
      aliases: {
        'europa': 'Európa',
        'azsia': 'Ázsia',
        'eszak amerika': 'Észak-Amerika',
        'del amerika': 'Dél-Amerika',
        'iberia': 'Ibériai-félsziget',
        'appennin': 'Appennini-félsziget',
        'krim': 'Krím-félsziget',
        'karpat medence': 'Kárpát-medence',
        'yucatan': 'Jukatan',
        'kozel kelet': 'Közel-Kelet'
      }
    },
    {
      id: 'kviz_allat_rekorder',
      group: 'kviz',
      topicTag: 'wild_animal',
      prompt: 'Veszélyes, mérgező vagy egzotikus állat',
      hint: 'Pl. nagyragadozó, mérges kígyó, pók, egzotikus emlős vagy különleges faj',
      person: false,
      tiers: {
        1: 'Oroszlán|Tigris|Fehér cápa|Kobra|Fekete özvegy|Krokodil|Medve|Farkas',
        2: 'Jaguár|Leopárd|Gepárd|Puma|Anakonda|Csörgőkígyó|Vipera|Skorpió|Piraya|Aligátor|Komodói varánusz',
        3: 'Királykobra|Fekete mamba|Zöld mamba|Párduc|Hiéna|Víziló|Orrszarvú|Jegesmedve|Grizzly|Kodiak-medve|Tigriscápa|Bikacápa',
        4: 'Kékgyűrűs polip|Kockamedúza|Kőhal|Gömbhal|Nyílméregbéka|Gila monster|Taipán|Közönséges keresztesvipera|Rozsomák|Méhészborz',
        5: 'Tasmán ördög|Kacsacsőrű emlős|Hangyász|Lajhár|Okapi|Tapír|Kapibara|Kenguru|Koala|Vombat|Lemúr|Saki|Pávián',
        6: 'Mandrill|Tobzoska|Tatú|Fossa|Szervál|Karakál|Ocelot|Hópárduc|Ködfoltos párduc|Delfin|Kardszárnyú delfin|Elektromos angolna|Rája|Kakasfű',
        7: 'Búvárpók|Ausztrál tölcsérhálós pók|Hegedűpók|Góliátmadárpók|Kék bálna|Bálnacápa|Manta|Tüskés rája|Kúposcsiga|Tűzhal|Piranha|Barakuda|Csikóhal|Axolotl|Vámpírdenevér|Repülőkutya|Hárpia|Kazuár|Székely|Kígyászölyv|Titkár madár|Hosszúszárnyú denevér|Mocsári teknős|Alligátorteknős|Kajmán|Gaviál|Sós vízi krokodil|Kígyóhal|Darázspók|Lódarázs|Sáska|Gőte|Szalamandra|Ördöghal'
      },
      aliases: {
        'fehir capa': 'Fehér cápa',
        'fekete ozvegy': 'Fekete özvegy',
        'piranha': 'Piranha',
        'orca': 'Kardszárnyú delfin',
        'orka': 'Kardszárnyú delfin',
        'komodoi varanusz': 'Komodói varánusz',
        'kacsa csoru emlos': 'Kacsacsőrű emlős',
        'hippo': 'Víziló',
        'rhino': 'Orrszarvú',
        'gila': 'Gila monster'
      }
    },
    {
      id: 'kviz_tortenelmi_szemely_vilag',
      group: 'kviz',
      topicTag: 'world_history',
      prompt: 'Világhírű történelmi személy',
      hint: 'Pl. uralkodó, hadvezér, államférfi, forradalmár vagy emberi jogi ikon',
      person: true,
      tiers: {
        1: 'Julius Caesar|Napóleon Bonaparte|Kleopátra|Nagy Sándor|Abraham Lincoln|George Washington|Winston Churchill',
        2: 'Albert Einstein|Leonardo da Vinci|Kolumbusz Kristóf|Dzsingisz kán|I. Erzsébet|Viktória királynő|Martin Luther King|Nelson Mandela|Mahátma Gandhi',
        3: 'XIV. Lajos|VIII. Henrik|Nagy Péter|Nagy Katalin|Hannibál|Spartacus|Jeanne d\'Arc|Marie Antoinette|Franklin D. Roosevelt|John F. Kennedy',
        4: 'Augustus|Néró|Konstantin|Justinianus|Nagy Károly|Oroszlánszívű Richárd|Saladin|Szulejmán|IV. Iván|Otto von Bismarck|Garibaldi',
        5: 'Robespierre|Oliver Cromwell|Machiavelli|Lorenzo de\' Medici|Vasco da Gama|Magellán|Marco Polo|Cook kapitány|Florence Nightingale|Rosa Parks',
        6: 'Cyrus|Dareiosz|Ramszesz|Tutanhamon|Hammurapi|Konfuciusz|Szun-ce|Asóka|Tokugava Iejaszu|Oda Nobunaga|Simón Bolívar|Che Guevara',
        7: 'Harun al-Rashid|Ibn Battúta|Mansa Musza|Shaka Zulu|Montezuma|Atahualpa|Hernán Cortés|Francisco Pizarro|William Wallace|Boudica|Vercingetorix|Scipio Africanus|Pompeius|Marcus Antonius|Traianus|Hadrianus|Marcus Aurelius|Theodóra|Eleanor d\'Aquitaine|Isabella|V. Károly|II. Fülöp|Gustav Adolf|Nagy Frigyes|Metternich|Talleyrand|Benjamin Franklin|Thomas Jefferson|Ulysses S. Grant|Theodore Roosevelt|Dwight D. Eisenhower|Charles de Gaulle|Konrad Adenauer|Mikhail Gorbacsov|Golda Meir|Indira Gandhi'
      },
      aliases: {
        'caesar': 'Julius Caesar',
        'napoleon': 'Napóleon Bonaparte',
        'alexandrosz': 'Nagy Sándor',
        'lincoln': 'Abraham Lincoln',
        'washington': 'George Washington',
        'churchill': 'Winston Churchill',
        'gandhi': 'Mahátma Gandhi',
        'mandela': 'Nelson Mandela',
        'mlk': 'Martin Luther King',
        'jfk': 'John F. Kennedy',
        'kolumbusz': 'Kolumbusz Kristóf',
        'joan of arc': 'Jeanne d\'Arc',
        'bismarck': 'Otto von Bismarck'
      }
    },
    {
      id: 'kviz_talalmany_mindennapi',
      group: 'kviz',
      topicTag: 'everyday_tech',
      prompt: 'Fontos mindennapi találmány vagy technológia',
      hint: 'Pl. amit naponta használsz otthon, munkában vagy közlekedésben',
      person: false,
      tiers: {
        1: 'Okostelefon|Internet|Villanykörte|Autó|Repülőgép|Televízió|Számítógép|Hűtőszekrény|Mosógép',
        2: 'Rádió|Telefon|Fényképezőgép|Mikrohullámú sütő|Porszívó|Légkondi|Lift|Óra|Szemüveg|Bicikli',
        3: 'Wi-Fi|Bluetooth|GPS|USB|Nyomtató|Távirányító|Hajszárító|Vasaló|Kenyérpirító|Vízforraló|Kávéfőző|Mosogatógép',
        4: 'Iránytű|Gőzgép|Könyvnyomtatás|Puskapor|Papír|Kerék|Zsebóra|Karóra|Villámhárító|Szárítógép|Számológép|Cipzár',
        5: 'Tépőzár|Biztosítótű|Golyóstoll|Gyufa|Öngyújtó|Elemlámpa|Elem|Akkumulátor|Napelem|Nyelvcsap|Thermos|Ragasztószalag',
        6: 'QR-kód|Vonalkód|Bankkártya|ATM|Mikroszkóp|Távcső|Röntgen|CT|MRI|Lézernyomtató|3D nyomtató|Okosóra|Drón',
        7: 'LED|LCD|OLED|Touchscreen|Érintőképernyő|SSD|Hangszóró|Mikrofon|Webkamera|Router|Modem|Tűzfal|Kriptográfia|Légzsák|ABS|Biztonsági öv|Ablaktörlő|Katalizátor|Turbófeltöltő|Golyóscsapágy|Fogaskerék|Hidraulika|Pneumatika|Indukciós főzőlap|Szagelszívó|Robotporszívó|Légkeveréses sütő|Vízszűrő|Párásító|Párátlanító|Vezeték nélküli töltő'
      },
      aliases: {
        'wifi': 'Wi-Fi',
        'mikro': 'Mikrohullámú sütő',
        'huto': 'Hűtőszekrény',
        'tv': 'Televízió',
        'pc': 'Számítógép',
        'kerék': 'Kerék',
        'toll': 'Golyóstoll',
        'klima': 'Légkondi',
        'qrcode': 'QR-kód',
        'szamitogep': 'Számítógép'
      }
    },
    {
      id: 'kviz_termeszeti_jelenseg',
      group: 'kviz',
      topicTag: 'nature_phenom',
      prompt: 'Természeti jelenség vagy katasztrófa',
      hint: 'Pl. sarki fény, vulkánkitörés, földrengés, cunami vagy szivárvány',
      person: false,
      tiers: {
        1: 'Földrengés|Vulkánkitörés|Cunami|Tornádó|Hurrikán|Villám|Szivárvány|Sarki fény',
        2: 'Lavinák|Földcsuszamlás|Árvíz|Aszály|Erdőtűz|Jégeső|Homokvihar|Hóvihar|Köd|Harmat|Dér',
        3: 'Napfogyatkozás|Holdfogyatkozás|Meteorraj|Hullócsillag|Sárkány|Víztölcsér|Gejzír|Hőhullám|Hideghullám|Monsoon',
        4: 'Aurora borealis|Aurora australis|Délibáb|Fata morgana|Kettős szivárvány|Holdudvar|Gömbvillám|Tűzvihar|Lahar|Piroklasztár',
        5: 'Tájfun|Ciklon|Anticiklon|El Niño|La Niña|Paszát|Főn|Bóra|Misztrál|Sirokkó|Szimúm|Harmattán',
        6: 'Vízkitörés|Iszapár|Sziklaomlás|Talajsüllyedés|Vízkár|Hófúvás|Ónos eső|Zúzmara|Jégcsap|Fagyzug|Tengeribetegség',
        7: 'Bólida|Supercella|Derecho|Haboob|Dust devil|Szárazvihar|Vörös lidérc|Kék sugár|Elmo tüze|Szent Elmo tüze|Biolumineszcencia|Vörös árapály|Apály|Dagály|Szökőár|Permafrost|Jégkorszak|Tengerjég|Jéghegy|Gleccser|Karszt|Víznyelő|Földhasadék|Fumarola|Szolfatára|Kénforrás'
      },
      aliases: {
        'lavina': 'Lavinák',
        'tsunami': 'Cunami',
        'eszaki feny': 'Sarki fény',
        'aurora': 'Sarki fény',
        'monszun': 'Monsoon',
        'el nino': 'El Niño',
        'la nina': 'La Niña',
        'szupercella': 'Supercella',
        'arviz': 'Árvíz',
        'foldrenges': 'Földrengés'
      }
    },
    {
      id: 'kviz_szin_arnyalat',
      group: 'kviz',
      topicTag: 'color',
      basic: true,
      prompt: 'Szín vagy színárnyalat',
      hint: 'Pl. alapszín, pasztell, fémszín vagy különleges árnyalat',
      person: false,
      tiers: {
        1: 'Piros|Kék|Zöld|Sárga|Fekete|Fehér|Narancssárga|Lila|Rózsaszín|Barna|Szürke',
        2: 'Türkiz|Bordó|Bíbor|Bézs|Krémszínű|Arany|Ezüst|Bronz|Sötétkék|Világoskék|Citromsárga',
        3: 'Olajzöld|Keki|Menta|Levendula|Orgona|Korall|Lazac|Barack|Smaragd|Zafír|Rubin|Indigó',
        4: 'Okker|Terrakotta|Rozsdabarna|Csokoládé|Karamell|Kávébarna|Homokszín|Ekrü|Elefántcsont|Pezsgő|Réz|Ólom',
        5: 'Magenta|Cián|Fuchsia|Pink|Padlizsán|Szilva|Vörösbor|Kármin|Skarlát|Cinnabarit|Vermilion|Sáfrány',
        6: 'Kobaltkék|Ultramárin|Poroszkék|Égszínkék|Acélkék|Pávakék|Petrol|Tengerzöld|Pisztácia|Mohazöld|Fenyőzöld|Lime',
        7: 'Buzérvörös|Burgundi|Mahagóni|Gesztenye|Mogyoró|Fahéj|Púder|Mályva|Ametiszt|Ibólya|Kankalin|Mustár|Borostyán|Gépzsír|Hamuszürke|Galambszürke|Palaszürke|Antracit|Grafit|Obszidián|Gyöngyház|Pehelyfehér|Hófehér|Csontszín|Vanília|Ébenfekete|Koromfekete|Chartreuse|Periwinkle|Taupe|Viráglila|Királykék|Haditengerész|Teal'
      },
      aliases: {
        'voros': 'Piros',
        'narancs': 'Narancssárga',
        'rozsa': 'Rózsaszín',
        'krem': 'Krémszínű',
        'khaki': 'Keki',
        'navy': 'Sötétkék',
        'cyan': 'Cián',
        'fukszia': 'Fuchsia',
        'ultramarin': 'Ultramárin',
        'ibolya': 'Ibólya'
      }
    },
    {
      id: 'kviz_testmozgas_edzes',
      group: 'kviz',
      topicTag: 'fitness',
      basic: true,
      prompt: 'Edzésforma, gyakorlat vagy mozgásforma',
      hint: 'Pl. konditermi gyakorlat, kardió, nyújtás vagy csoportos edzés',
      person: false,
      tiers: {
        1: 'Fekvőtámasz|Guggolás|Felülés|Húzódzkodás|Plank|Futás|Séta|Kerékpározás|Úszás',
        2: 'Jóga|Pilates|Aerobik|Zumba|Spinning|CrossFit|Jumping jack|Kitörés|Burpee|Ugrókötelezés',
        3: 'Fekvenyomás|Felhúzás|Guggolás rúddal|Bicepsz hajlítás|Tolódzkodás|Vállból nyomás|Evezés|Hasprés|Lábemelés',
        4: 'HIIT|Tabata|Calisthenics|Stretching|Mobilitás|Súlyemelés|Kondi|Futópad|Elliptikus tréner|Szobabicikli|Kettlebell',
        5: 'Deadlift|Bench press|Squat|Pull-up|Push-up|Chin-up|Dips|Russian twist|Mountain climber|Box jump|Hip thrust',
        6: 'Vádliemelés|Csípőemelés|Kabeles lehúzás|Oldalemelés|Előreemelés|Szűk nyomás|Francia rúd|Húzódzkodás gépen|Plié guggolás|Bolgár guggolás',
        7: 'Superman|Hollow hold|L-sit|Handstand|Muscle-up|Pistol squat|Dragon flag|Front lever|Back lever|Human flag|Turkish get-up|Farmer walk|Battle rope|Sled push|Wall sit|Glute bridge|Bird dog|Dead bug|Cat-cow|Downward dog|Napüdvözlet|Nordic curl|Face pull|Shrug|Preacher curl|Hammer curl|Skull crusher|Arnold press|Good morning|Sumo deadlift'
      },
      aliases: {
        'fekvo': 'Fekvőtámasz',
        'huzodzkodas': 'Húzódzkodás',
        'felules': 'Felülés',
        'guggolas': 'Guggolás',
        'kettlebell': 'Kettlebell',
        'biciklizés': 'Kerékpározás',
        'yoga': 'Jóga',
        'crossfit': 'CrossFit',
        'kiteres': 'Kitörés',
        'dead lift': 'Deadlift',
        'hipthrust': 'Hip thrust'
      }
    },
    {
      id: 'kviz_vilag_orszag',
      group: 'kviz',
      topicTag: 'world_country',
      basic: true,
      prompt: 'Ország a világból (bármelyik kontinensről)',
      hint: 'Pl. európai, ázsiai, amerikai, afrikai vagy óceániai állam',
      person: false,
      tiers: {
        1: 'Magyarország|Németország|Franciaország|Olaszország|Spanyolország|Egyesült Államok|Egyesült Királyság|Japán|Kína|Oroszország',
        2: 'Ausztria|Svájc|Lengyelország|Románia|Horvátország|Görögország|Portugália|Hollandia|Belgium|Svédország|Norvégia|Kanada|Brazília|Ausztrália|Egyiptom',
        3: 'Dánia|Finnország|Izland|Írország|Csehország|Szlovákia|Szlovénia|Szerbia|Ukrajna|Bulgária|Törökország|India|Dél-Korea|Thaiföld|Mexikó|Argentína',
        4: 'Marokkó|Tunézia|Dél-Afrika|Kenya|Nigéria|Izrael|Szaúd-Arábia|Irán|Irak|Vietnám|Indonézia|Fülöp-szigetek|Malajzia|Új-Zéland|Chile|Kolumbia|Peru',
        5: 'Észtország|Lettország|Litvánia|Fehéroroszország|Moldova|Grúzia|Örményország|Azerbajdzsán|Kazahsztán|Pakisztán|Banglades|Nepál|Srí Lanka|Kuba|Jamaica|Costa Rica|Uruguay',
        6: 'Andorra|Monaco|San Marino|Liechtenstein|Vatikán|Málta|Ciprus|Luxemburg|Albánia|Észak-Macedónia|Montenegró|Bosznia-Hercegovina|Mianmar|Kambodzsa|Laosz|Mongólia|Üzbegisztán|Ghána|Etiópia|Tanzánia',
        7: 'Bhután|Brunei|Kelet-Timor|Maldív-szigetek|Seychelle-szigetek|Mauritius|Fidzsi|Szamoa|Tonga|Vanuatu|Palau|Nauru|Tuvalu|Kiribati|Suriname|Guyana|Belize|Paraguay|Bolívia|Ecuador|Panama|Guatemala|Honduras|Nicaragua|Barbados|Bahamák|Dominika|Haiti|Katar|Omán|Jordánia|Libanon|Kuvait|Bahrein|Botswana|Namíbia|Zambia|Zimbabwe|Madagaszkár|Szenegál|Elefántcsontpart|Algéria|Líbia|Kamerun|Szudán|Ruanda|Uganda|Egyesült Arab Emírségek'
      },
      aliases: {
        'usa': 'Egyesült Államok',
        'amerika': 'Egyesült Államok',
        'uk': 'Egyesült Királyság',
        'anglia': 'Egyesült Királyság',
        'nagy britannia': 'Egyesült Királyság',
        'costa rica': 'Costa Rica',
        'korea': 'Dél-Korea',
        'vietnam': 'Vietnám',
        'uae': 'Egyesült Arab Emírségek',
        'nemet': 'Németország',
        'francia': 'Franciaország',
        'olasz': 'Olaszország',
        'spanyol': 'Spanyolország'
      }
    },
    {
      id: 'kviz_vilag_fovaros',
      group: 'kviz',
      topicTag: 'world_capital',
      prompt: 'Európán kívüli főváros',
      hint: 'Pl. ázsiai, amerikai, afrikai vagy óceániai főváros',
      person: false,
      tiers: {
        1: 'Tokió|Peking|Washington|Kairó|Brazíliaváros|Újdelhi|Canberra|Szöul|Bangkok',
        2: 'Ottawa|Mexikóváros|Buenos Aires|Moszkva|Ankara|Jeruzsálem|Rijád|Nairobi|Fokváros|Pretoria|Szingapúr',
        3: 'Jakarta|Manila|Hanoi|Kuala Lumpur|Iszlámábád|Teherán|Bagdad|Damaszkusz|Bejrút|Ammán|Doha|Abu-Dzabi|Wellington',
        4: 'Santiago|Lima|Bogotá|Caracas|Montevideo|Havanna|Kingston|Panama|San José|Rabat|Algír|Tunisz|Tripoli|Addisz-Abeba',
        5: 'Dakka|Katmandu|Colombo|Ulaanbaatar|Asztana|Taskent|Biskek|Dusanbe|Asgabat|Tbiliszi|Jereván|Baku|Maszkat|Kuvaitváros|Manáma',
        6: 'Accra|Lagos|Abuja|Dakar|Kampala|Kigali|Dar es Salaam|Dodoma|Lusaka|Harare|Maputo|Windhoek|Gaborone|Antananarivo',
        7: 'Thimphu|Vientián|Phnompen|Najpjido|Bandar Seri Begawan|Dili|Malé|Suva|Apia|Nuku\'alofa|Port Vila|Honiara|Port Moresby|Ngerulmud|Majuro|Tarawa|Funafuti|Yaren|Asunción|La Paz|Sucre|Quito|Georgetown|Paramaribo|Belmopan|Managua|Tegucigalpa|San Salvador|Guatemala|Nassau|Bridgetown|Port-au-Prince|Santo Domingo|Brazzaville|Kinshasa|Luanda|Yaoundé|Libreville|Bamako|Ouagadougou|Niamey|Lomé|Cotonou|Kartúm|Juba|Mogadishu|Asmara|Dzsibuti'
      },
      aliases: {
        'tokyo': 'Tokió',
        'beijing': 'Peking',
        'new delhi': 'Újdelhi',
        'seoul': 'Szöul',
        'cairo': 'Kairó',
        'brasilia': 'Brazíliaváros',
        'mexico city': 'Mexikóváros',
        'abu dhabi': 'Abu-Dzabi',
        'washington dc': 'Washington',
        'singapore': 'Szingapúr'
      }
    },
    {
      id: 'kviz_unnep_vilag',
      group: 'kviz',
      topicTag: 'world_tradition',
      basic: true,
      prompt: 'Híres nemzetközi ünnep, szokás vagy világnap',
      hint: 'Pl. karácsony, halloween, kínai újév, riói karnevál vagy más jeles ünnep',
      person: false,
      tiers: {
        1: 'Karácsony|Húsvét|Szilveszter|Újév|Halloween|Valentin-nap|Farsang|Anyák napja',
        2: 'Hálaadás|Szent Patrik napja|Kínai újév|Oktoberfest|Riói karnevál|Velencei karnevál|Diwali|Holi|Ramadán|Hanuka',
        3: 'Föld napja|Nőnap|Gyereknap|Apák napja|Május elseje|Black Friday|Cyber Monday|Mikulás|Advent|Vízkereszt|Pünkösd',
        4: 'Día de los Muertos|Halottak napja|Mindenszentek|Csinco de Mayo|Függetlenség napja|Bastille-nap|Guy Fawkes-éj|Boxing Day|Eid al-Fitr|Jom Kippur',
        5: 'Ros Hasana|Pészah|Songkran|Loy Krathong|La Tomatina|San Fermín|Bikafuttatás|Mardi Gras|Szent Iván-éj|Midsommar|Burning Man',
        6: 'Víz világnapja|Állatok világnapja|Könyv világnapja|Férfinap|Környezetvédelmi világnap|Béke világnapja|Zene világnapja|Egészségügyi világnap|Pi nap|Star Wars nap',
        7: 'Kwanzaa|Novruz|Eid al-Adha|Purim|Szukkot|Vesak|Obon|Tanabata|Setsubun|Golden Week|Hanami|Cseresznyevirágzás|Chuseok|Seollal|Tet|Gion Matsuri|Inti Raymi|Junkanoo|Notting Hill Karnevál|Up Helly Aa|Hogmanay|Walpurgis-éj|Szent Lucia-nap|Háromkirályok|Befana|Szent Antal-nap|Fallas|Krampusznap'
      },
      aliases: {
        'szent patrik': 'Szent Patrik napja',
        'thanksgiving': 'Hálaadás',
        'valentin': 'Valentin-nap',
        'halottak': 'Halottak napja',
        'cinco de mayo': 'Csinco de Mayo',
        'may the 4th': 'Star Wars nap',
        'tomatina': 'La Tomatina',
        'dia de los muertos': 'Día de los Muertos',
        'szent ivan ej': 'Szent Iván-éj'
      }
    },
    {
      id: 'kviz_erzes_tulajdonsag',
      group: 'kviz',
      topicTag: 'emotion',
      basic: true,
      prompt: 'Emberi érzelem, hangulat vagy belső tulajdonság',
      hint: 'Pl. öröm, szomorúság, düh, bátorság, türelem vagy más jellemvonás',
      person: false,
      tiers: {
        1: 'Boldogság|Szomorúság|Düh|Félelem|Szerelem|Szeretet|Öröm|Harag|Bánat|Irigység',
        2: 'Büszkeség|Szégyen|Bűntudat|Meglepetés|Undor|Unalom|Feszültség|Stressz|Szorongás|Nyugalom|Hála',
        3: 'Bátorság|Türelem|Őszinteség|Hűség|Kedvesség|Empátia|Szolidaritás|Alázat|Szerénység|Kíváncsiság|Lelkesedés|Remény',
        4: 'Nosztalgia|Melankólia|Eufória|Exaltáció|Apátia|Közöny|Gyűlölet|Bosszúvágy|Káröröm|Féltékenység|Honvágy|Magány',
        5: 'Megbánás|Csalódottság|Frusztráció|Kétségbeesés|Pánik|Rettenet|Csodálat|Tisztelet|Bizalom|Bizonytalanság|Zavar|Félénkség',
        6: 'Önelégültség|Képzelődés|Hiúság|Elbizakodottság|Önzőség|Kapzsiság|Makacsság|Kishitűség|Szenvedély|Elhivatottság|Kitartás|Rugalmasság',
        7: 'Saudade|Schadenfreude|Weltschmerz|Wanderlust|Hygge|Katarzis|Derű|Áhítat|Meghatottság|Búskomorság|Enyhülés|Megkönnyebbülés|Mártírság|Jószívűség|Nagylelkűség|Lojalitás|Tapintat|Önuralom|Mértékletesség|Igazságérzet|Önfeláldozás|Érzékenység|Szarkazmus|Cinikusság|Pesszimizmus|Optimizmus|Realizmus|Kreativitás|Humorérzék|Karizma|Spontaneitás|Megbízhatóság|Pontosság|Rendesség'
      },
      aliases: {
        'orom': 'Öröm',
        'szomorusag': 'Szomorúság',
        'felelem': 'Félelem',
        'buntudat': 'Bűntudat',
        'szegyen': 'Szégyen',
        'buszkeseg': 'Büszkeség',
        'nyugi': 'Nyugalom',
        'nosztalgia': 'Nosztalgia',
        'karorom': 'Káröröm',
        'honvagy': 'Honvágy',
        'halas': 'Hála'
      }
    }
  );
})(typeof globalThis !== 'undefined' ? globalThis : window);
