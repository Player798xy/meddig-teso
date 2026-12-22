(function (root) {
  const cats = root.MEDDIG_CATEGORIES;
  if (!Array.isArray(cats) || cats.length === 0) return;

  function norm(s) {
    return String(s || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, ' ')
      .replace(/\s+/g, ' ')
      .replace(/^(a|az)\s+/, '')
      .trim();
  }

  function applyBoost(id, additions, aliasMap) {
    const cat = cats.find(c => c && c.id === id);
    if (!cat || cat.closedSet || !cat.tiers) return;

    const seenNorm = new Set();
    const validVerbatim = new Set();
    for (let t = 1; t <= 7; t++) {
      const items = String(cat.tiers[t] || '').split('|').map(s => s.trim()).filter(Boolean);
      for (const item of items) {
        validVerbatim.add(item);
        const n = norm(item);
        if (n) seenNorm.add(n);
      }
    }

    if (additions && typeof additions === 'object') {
      for (let t = 1; t <= 7; t++) {
        const list = additions[t];
        if (!Array.isArray(list) || list.length === 0) continue;
        const existing = String(cat.tiers[t] || '').split('|').map(s => s.trim()).filter(Boolean);
        let changed = false;
        for (const raw of list) {
          const item = String(raw || '').trim();
          if (!item) continue;
          const n = norm(item);
          if (!n || seenNorm.has(n)) continue;
          seenNorm.add(n);
          validVerbatim.add(item);
          existing.push(item);
          changed = true;
        }
        if (changed) cat.tiers[t] = existing.join('|');
      }
    }

    if (aliasMap && typeof aliasMap === 'object') {
      cat.aliases = cat.aliases || {};
      for (const [k, target] of Object.entries(aliasMap)) {
        if (!k || !validVerbatim.has(target)) continue;
        if (!(k in cat.aliases)) cat.aliases[k] = target;
      }
    }
  }

  // 1. alt_szakma — everyday Hungarian jobs
  applyBoost('alt_szakma', {
    2: ['Buszvezető', 'Kamionsofőr', 'Futár', 'Postás', 'Villanyszerelő', 'Autószerelő', 'Raktáros', 'Festő-mázoló', 'Asztalos'],
    3: ['Burkoló', 'Ács', 'Tetőfedő', 'Vízi-gázszerelő', 'Lakatos', 'Hegesztő', 'Traktorvezető', 'Targoncavezető', 'Gumis', 'Kárpitos', 'Fényező'],
    4: ['Kombájnos', 'Darukezelő', 'Építésvezető', 'Kéményseprő', 'Gépkezelő', 'Kőműves', 'Szobafestő', 'Mázoló', 'Bádogos', 'Üveges', 'Redőnyös', 'Klímaszerelő', 'Fűtésszerelő', 'Vízvezeték-szerelő', 'Gázszerelő'],
    5: ['Karosszérialakatos', 'Autóvillamossági szerelő', 'Műszerész', 'Esztergályos', 'Marós', 'CNC-gépkezelő', 'Bútorasztalos', 'Épületasztalos', 'Parkettás', 'Gipszkartonozó', 'Hőszigetelő', 'Állványozó', 'Földmunkagép-kezelő', 'Exkavátoros', 'Úthengeres', 'Markolós', 'Betonozó', 'Vasszerelő', 'Zsaluzó', 'Tetőszigetelő'],
    6: ['Kardiószonográfus', 'Fogtechnikus', 'Látszerész', 'Hallásgondozó', 'Gyógytornász', 'Gyógymasszőr', 'Ergoterapeuta', 'Logopédus', 'Konduktor', 'Klinikai szakpszichológus', 'Laboráns', 'Mentőtiszt', 'Mentőápoló', 'Szülésznő', 'Dajka', 'Ápolási asszisztens', 'Röntgenasszisztens', 'Fogászati asszisztens', 'Állatorvosi asszisztens', 'Patikusasszisztens'],
    7: ['Kútfúró', 'Kőtörő', 'Kőfaragó', 'Kőszobrász', 'Kötélverő', 'Kádár', 'Bognár', 'Szíjgyártó', 'Nyerges', 'Takács', 'Fazekas', 'Tímár', 'Varga', 'Csizmadia', 'Szabó-varró', 'Kalapos', 'Gombkötő', 'Ötvös', 'Zománcozó', 'Galvanizáló', 'Hőkezelő', 'Kovács', 'Patkolókovács', 'Kéményszerelő', 'Kazánfűtő', 'Villamoshálózat-szerelő', 'Felvonószerelő', 'Liftes', 'Kábelszerelő', 'Antenna-szerelő', 'Optikus', 'Órás', 'Lakatkészítő', 'Kulcsmásoló', 'Bőrműves', 'Könyvkötő', 'Nyomdász', 'Szedő', 'Oftalmológus', 'Vámügyintéző', 'Speditőr', 'Fuvarszervező', 'Diszpécser', 'Logisztikus', 'Készletgazdálkodó', 'Minőségellenőr', 'Munkavédelmi mérnök', 'Tűzvédelmi előadó', 'Környezetvédelmi mérnök', 'Geodéta', 'Földmérő', 'Térképész', 'Statikus', 'Épületgépész', 'Kertészmérnök', 'Agronómus', 'Erdész', 'Vadőr', 'Halőr', 'Természetvédelmi őr']
  }, {
    'kamionos': 'Kamionsofőr',
    'buszos': 'Buszvezető',
    'villanyos': 'Villanyszerelő',
    'traktoros': 'Traktorvezető',
    'targoncás': 'Targoncavezető',
    'autos': 'Autószerelő',
    'kemenysepro': 'Kéményseprő'
  });

  // 2. jat_ruhamarka — retail/clothing/fashion/shoe brands
  applyBoost('jat_ruhamarka', {
    2: ['Next', 'Pepco', 'Sinsay', 'Reserved', 'Kik', 'Primark', 'Uniqlo', 'Decathlon', 'Deichmann', 'CCC', 'C&A', 'New Yorker'],
    3: ['Cropp', 'House', 'Mohito', 'Bershka', 'Pull&Bear', 'Stradivarius', 'Massimo Dutti', 'Oysho', 'Intersport', 'Humanic', 'Takko', 'Terranova', 'Orsay'],
    4: ['Tchibo', 'Springfield', 'Salsa Jeans', 'Mango', 'Guess', 'Tom Tailor', 's.Oliver', 'Esprit', 'Pepe Jeans', 'G-Star Raw', 'Jack & Jones', 'Vero Moda', 'Only', 'Selected', 'Name It'],
    5: ['Desigual', 'Benetton', 'Sisley', 'Kookaï', 'Morgan', 'Promod', 'Etam', 'Calzedonia', 'Intimissimi', 'Tezenis', 'Triumph', 'Women’secret', 'Parfois', 'Bijou Brigitte', 'Claire’s'],
    6: ['Timberland', 'The North Face', 'Patagonia', 'Columbia', 'Salomon', 'Merrell', 'Helly Hansen', 'Jack Wolfskin', 'Mammut', 'Deuter', 'Fjällräven', 'Napapijri', 'Superdry', 'Hollister', 'Abercrombie & Fitch'],
    7: ['Gant', 'Fred Perry', 'Lyle & Scott', 'Ted Baker', 'Barbour', 'Paul Smith', 'Vivienne Westwood', 'Stella McCartney', 'Kenzo', 'Issey Miyake', 'Yohji Yamamoto', 'Acne Studios', 'COS', 'Arket', '& Other Stories', 'Weekday', 'Monki', 'Zara Home', 'Massimo Dutti Studio', 'Sézane', 'Maje', 'Sandro', 'Claudie Pierlot', 'AllSaints', 'Reiss', 'Whistles', 'Jigsaw', 'Karen Millen', 'River Island', 'Boohoo', 'ASOS', 'Shein', 'Temu', 'Zalando', 'About You', 'Modivo', 'Answear', 'Glami', 'Remix', 'Vinted', 'Havaianas', 'Birkenstock', 'Crocs', 'Dr. Martens', 'Ugg', 'Rieker', 'Tamaris', 'Geox', 'Ecco', 'Clarks']
  }, {
    'pull and bear': 'Pull&Bear',
    'ca': 'C&A',
    'c and a': 'C&A',
    'newyorker': 'New Yorker',
    'north face': 'The North Face',
    'helly': 'Helly Hansen'
  });

  // 3. hu_bolt_lanc — Hungarian retail stores & clothing chains
  applyBoost('hu_bolt_lanc', {
    2: ['Pepco', 'Kik', 'Sinsay', 'Reserved', 'Decathlon', 'Deichmann', 'CCC', 'C&A', 'New Yorker', 'Next', 'Primark'],
    3: ['Cropp', 'House', 'Mohito', 'Bershka', 'Pull&Bear', 'Stradivarius', 'Orsay', 'Takko', 'Terranova', 'Humanic', 'Intersport', 'Uniqlo', 'Oysho', 'Massimo Dutti'],
    4: ['Ecofamily', 'Pirex', 'Regio Játék', 'Brendon', 'Fressnapf', 'Zooplus', 'Notino', 'Douglas', 'Marionnaud', 'Yves Rocher', 'Lush', 'The Body Shop', 'Kiko Milano', 'Sephora', 'M.A.C'],
    5: ['Libri', 'Líra', 'Bookline', 'Alexandra', 'Móra', 'Pagony', 'Auchan Korzó', 'IKEA', 'Jysk', 'Mömax', 'Möbelix', 'Kika', 'XXXutz', 'Diego', 'OBI', 'Praktiker', 'Bauhaus', 'Hornbach'],
    6: ['MediaMarkt', 'Euronics', 'Alza', 'eMAG', 'Aqua', 'iCentre', 'iStyle', 'BestByte', 'Miele Center', 'Butlers', 'Flying Tiger', 'Miniso', 'Tedi', 'Action', 'Sinsay Home', 'Zara Home', 'H&M Home'],
    7: ['Hervis', 'Mountex', 'Dockyard', 'Playersroom', 'Sizeer', 'Foot Locker', 'Office Shoes', 'Heavy Tools', 'Budmil', 'Devergo', 'Retro Jeans', 'Mayo Chix', 'Sugarbird', 'Nanushka', 'Tchibo üzlet', 'Nespresso Boutique', 'Coffeeshop Company', 'Frei Cafe', 'Koffein', 'Bortársaság', 'Veritas', 'Culinaris', 'Kifli.hu', 'Rohanás Bolt', 'Coop Szuper', 'CBA Príma', 'Reál Pont', 'Goods Market', 'Manna ABC', 'Roni ABC', 'Privát Élelmiszer', 'GRoby', 'Tücsök', 'Ázsia Center', 'Pólus', 'Westend', 'Aréna Mall', 'Allee', 'MOM Park', 'Mammut', 'Etele Plaza', 'KÖKI Terminál', 'Campona', 'Savoya Park', 'Duna Plaza', 'Árkád']
  });

  // 4. hu_egyetem
  applyBoost('hu_egyetem', {
    3: ['Miskolci Egyetem', 'Széchenyi István Egyetem', 'Pannon Egyetem', 'Soproni Egyetem', 'Eszterházy Károly Katolikus Egyetem', 'Magyar Agrár- és Élettudományi Egyetem'],
    4: ['Károli Gáspár Református Egyetem', 'Pázmány Péter Katolikus Egyetem', 'Nemzeti Közszolgálati Egyetem', 'Testnevelési Egyetem', 'Moholy-Nagy Művészeti Egyetem', 'Liszt Ferenc Zeneművészeti Egyetem', 'Színház- és Filmművészeti Egyetem', 'Magyar Képzőművészeti Egyetem', 'Magyar Táncművészeti Egyetem'],
    5: ['Óbudai Egyetem', 'Budapesti Gazdasági Egyetem', 'Budapesti Metropolitan Egyetem', 'Neumann János Egyetem', 'Nyíregyházi Egyetem', 'Tokaj-Hegyalja Egyetem', 'Dunaújvárosi Egyetem', 'Kodolányi János Egyetem', 'Milton Friedman Egyetem', 'Edutus Egyetem', 'Gábor Dénes Egyetem', 'Tomori Pál Főiskola'],
    6: ['Andrássy Gyula Budapesti Német Nyelvű Egyetem', 'Közép-európai Egyetem', 'Evangélikus Hittudományi Egyetem', 'Debreceni Református Hittudományi Egyetem', 'Országos Rabbiképző – Zsidó Egyetem', 'Apor Vilmos Katolikus Főiskola', 'Gál Ferenc Egyetem', 'Veszprémi Érseki Főiskola', 'Egri Érseki Hittudományi Főiskola', 'Győri Hittudományi Főiskola', 'Szent Atanáz Görögkatolikus Hittudományi Főiskola', 'Sárospataki Református Teológiai Akadémia', 'Pápai Református Teológiai Akadémia', 'Sapientia Szerzetesi Hittudományi Főiskola'],
    7: ['A Tan Kapuja Buddhista Főiskola', 'Bhaktivedanta Hittudományi Főiskola', 'Wesley János Lelkészképző Főiskola', 'Baptista Teológiai Akadémia', 'Pünkösdi Teológiai Főiskola', 'Adventista Teológiai Főiskola', 'Eötvös József Főiskola Baja', 'Nemzetközi Üzleti Főiskola', 'Wekerle Sándor Üzleti Főiskola', 'Kornis Gyula', 'Bánki Donát Műszaki Főiskola', 'Kandó Kálmán Műszaki Főiskola', 'Ybl Miklós Építéstudományi Kar', 'Állatorvostudományi Egyetem']
  }, {
    'mate': 'Magyar Agrár- és Élettudományi Egyetem',
    'sze': 'Széchenyi István Egyetem',
    'kre': 'Károli Gáspár Református Egyetem',
    'ppke': 'Pázmány Péter Katolikus Egyetem',
    'nke': 'Nemzeti Közszolgálati Egyetem',
    'mome': 'Moholy-Nagy Művészeti Egyetem',
    'bge': 'Budapesti Gazdasági Egyetem',
    'metu': 'Budapesti Metropolitan Egyetem',
    'oe': 'Óbudai Egyetem',
    'ceu': 'Közép-európai Egyetem'
  });

  // 5. kviz_dinasztia
  applyBoost('kviz_dinasztia', {
    2: ['Vasa-ház', 'Stuart-ház', 'Valois-ház', 'Plantagenet-ház', 'Lancaster-ház', 'York-ház', 'Hohenstaufen-ház', 'Karoling-ház', 'Meroving-ház'],
    3: ['Capeting-ház', 'Anjou-ház', 'Luxemburg-ház', 'Jagelló-ház', 'Premysl-ház', 'Piast-ház', 'Rurik-dinasztia', 'Ptolemaiosz-dinasztia', 'Szeleukida-dinasztia', 'Szász-Coburg–Gothai-ház'],
    4: ['Hannover-ház', 'Orániai-ház', 'Savoyai-ház', 'Bernadotte-ház', 'Oldenburg-ház', 'Glücksburg-ház', 'Wettin-ház', 'Wittelsbach-ház', 'Welf-ház', 'Babenberg-ház', 'Braganza-ház', 'Avis-ház'],
    5: ['Oszmán-dinasztia', 'Szafavida-dinasztia', 'Kádzsár-dinasztia', 'Pahlavi-dinasztia', 'Omajjád-dinasztia', 'Abbászida-dinasztia', 'Fátimida-dinasztia', 'Szeldzsuk-dinasztia', 'Timuridák', 'Maurja-dinasztia', 'Gupta-dinasztia', 'Csóla-dinasztia'],
    6: ['Szung-dinasztia', 'Jüan-dinasztia', 'Csou-dinasztia', 'Sang-dinasztia', 'Szi-dinasztia', 'Csoszon-dinasztia', 'Korjo-dinasztia', 'Silla-dinasztia', 'Jamato-dinasztia', 'Tokugava-sógunátus', 'Asikaga-sógunátus', 'Kamakura-sógunátus'],
    7: ['Nemanjić-dinasztia', 'Obrenović-dinasztia', 'Karađorđević-dinasztia', 'Petrović-Njegoš-dinasztia', 'Báthori-család', 'Rákóczi-család', 'Szapolyai-család', 'Hunyadi-család', 'Bethlen-család', 'Apafi-család', 'Esterházy-család', 'Zichy-család', 'Pálffy-család', 'Andrássy-család', 'Batthyány-család', 'Festetics-család', 'Nádasdy-család', 'Zrínyi-család', 'Thököly-család', 'Grimaldi-ház', 'Borja-család', 'Sforza-család', 'Visconti-család', 'Este-ház', 'Gonzaga-család', 'Farnese-család', 'Barberini-család', 'Colonna-család', 'Orsini-család']
  });

  // 6. alt_nem_eu_orszag
  applyBoost('alt_nem_eu_orszag', {
    2: ['Vatikán', 'Monakó', 'Liechtenstein', 'San Marino', 'Andorra'],
    3: ['Észak-Macedónia', 'Bosznia-Hercegovina', 'Montenegró', 'Albánia', 'Szerbia', 'Moldova', 'Fehéroroszország'],
    4: ['Örményország', 'Grúzia', 'Azerbajdzsán', 'Kazahsztán', 'Izland', 'Norvégia', 'Svájc', 'Egyesült Királyság', 'Ukrajna', 'Oroszország', 'Törökország'],
    5: ['Koszovó', 'Gibraltár', 'Feröer-szigetek', 'Man-sziget', 'Jersey', 'Guernsey', 'Grönland'],
    6: ['Skócia', 'Wales', 'Anglia', 'Észak-Írország', 'Abházia', 'Dél-Oszétia', 'Transznisztria', 'Észak-Ciprus'],
    7: ['Svalbard', 'Jan Mayen', 'Åland-szigetek', 'Vatican City', 'Principality of Monaco', 'Principality of Liechtenstein', 'Republic of San Marino', 'Principality of Andorra', 'Helvét Köztársaság', 'Orosz Föderáció', 'Belarusz', 'Macedónia', 'Nagy-Britannia']
  });

  // 7. hu_oshonos_allat
  applyBoost('hu_oshonos_allat', {
    2: ['Magyar szürke szarvasmarha', 'Mangalica', 'Racka juh', 'Puli', 'Pumi', 'Mudi', 'Komondor', 'Kuvasz', 'Magyar vizsla', 'Magyar agár', 'Erdélyi kopó'],
    3: ['Hucul ló', 'Nonius ló', 'Gidrán', 'Furioso-North Star', 'Kisbéri félvér', 'Mezőhegyesi sportló', 'Lipicai', 'Shagya-arab', 'Cigája juh', 'Cikta juh', 'Magyar tarka'],
    4: ['Erdélyi kopasznyakú tyúk', 'Magyar sárga tyúk', 'Magyar fehér tyúk', 'Magyar kendermagos tyúk', 'Fodros tollú magyar lúd', 'Magyar kacsa', 'Bronzpulyka', 'Rézpulyka', 'Kárpáti borzderes'],
    5: ['Sárga magyar galamb', 'Budapesti magasröptű keringő', 'Debreceni pergő', 'Szegedi magasröptű keringő', 'Magyar óriás galamb', 'Magyar szarka keringő', 'Kiskunfélegyházi keringő', 'Komáromi bukó', 'Bácskai keringő', 'Magyar díszgalamb'],
    6: ['Drótszőrű magyar vizsla', 'Rövidszőrű magyar vizsla', 'Szőke mangalica', 'Fecskehasú mangalica', 'Vörös mangalica', 'Fehér racka', 'Fekete racka', 'Gyimesi racka', 'Hortobágyi racka', 'Parlagi kecske', 'Magyar parlagi szamár'],
    7: ['Kárpáti szürke', 'Tisza-menti cigája', 'Bács-Kiskun racka', 'Bakonyi sertés', 'Szalontai sertés', 'Gömöri magyar', 'Muraközi ló', 'Magyar hidegvérű', 'Szilvásváradi lipicai', 'Magyar óriás nyúl', 'Debreceni fehér nyúl', 'Pannon fehér nyúl', 'Kárpáti méh', 'Magyarországi méhfajta', 'Sárgahátú magyar tyúk', 'Fekete magyar tyúk', 'Gatyás magyar tyúk', 'Búbos magyar tyúk', 'Erdélyi tyúk', 'Fehér magyar pulyka', 'Fekete magyar pulyka', 'Magyar fodros lúd', 'Szürke magyar lúd', 'Fehér magyar kacsa', 'Vadas magyar kacsa', 'Tarka magyar kacsa', 'Magyar páva', 'Szolnoki szamár', 'Hortobágyi bivaly', 'Magyar házi bivaly']
  });

  // 8. kviz_naprendszer_hold
  applyBoost('kviz_naprendszer_hold', {
    2: ['Plútó', 'Ceres', 'Eris', 'Makemake', 'Haumea', 'Sedna', 'Charon', 'Phobos', 'Deimos'],
    3: ['Io', 'Európa', 'Ganümédész', 'Kalliszto', 'Titán', 'Enceladus', 'Rhea', 'Iapetus', 'Dione', 'Tethys', 'Mimas', 'Hyperion', 'Phoebe'],
    4: ['Titania', 'Oberon', 'Umbriel', 'Ariel', 'Miranda', 'Triton', 'Proteus', 'Nereida', 'Larissa', 'Galatea', 'Despina', 'Thalassa', 'Naiad'],
    5: ['Amalthea', 'Himalia', 'Elara', 'Pasiphae', 'Sinope', 'Lysithea', 'Carme', 'Ananke', 'Leda', 'Thebe', 'Adrastea', 'Metis', 'Janus', 'Epimetheus', 'Helene', 'Telesto', 'Calypso', 'Atlas', 'Prometheus', 'Pandora'],
    6: ['Nix', 'Hydra', 'Kerberos', 'Styx', 'Dysnomia', 'Vanth', 'Weywot', 'Namaka', 'Hiʻiaka', 'Arrokoth', 'Vesta', 'Pallas', 'Hygiea', 'Juno', 'Psyche', 'Bennu', 'Ryugu', 'Itokawa'],
    7: ['Orcus', 'Quaoar', 'Gonggong', 'Varuna', 'Ixion', 'Salacia', '2002 MS4', 'Siren', 'Puck', 'Sycorax', 'Portia', 'Juliet', 'Belinda', 'Cressida', 'Rosalind', 'Bianca', 'Cordelia', 'Ophelia', 'Setebos', 'Prospero', 'Caliban', 'Halimede', 'Sao', 'Laomedeia', 'Psamathe', 'Neso', 'Pan', 'Daphnis', 'Methone', 'Pallene', 'Polydeuces', 'Anthe', 'Aegaeon', 'Siarnaq', 'Albiorix', 'Paaliaq', 'Kiviuq', 'Ijiraq', 'Ymir', 'Skathi', 'Narvi', 'Mundilfari', 'Suttungr', 'Thrymr', 'Farbauti', 'Aegir', 'Bestla', 'Greip', 'Hati', 'Loge', 'Skoll', 'Surtur']
  });

  // 9. hu_barokk_templom
  applyBoost('hu_barokk_templom', {
    2: ['Esztergomi bazilika', 'Szent István-bazilika', 'Mátyás-templom', 'Dohány utcai zsinagóga', 'Pannonhalmi Főapátság', 'Tihanyi Apátság', 'Szegedi Dóm', 'Pécsi bazilika', 'Egri bazilika'],
    3: ['Győri bazilika', 'Kalocsai székesegyház', 'Veszprémi székesegyház', 'Váci székesegyház', 'Szombathelyi székesegyház', 'Székesfehérvári bazilika', 'Kaposvári székesegyház', 'Debreceni Református Nagytemplom', 'Miskolci Avasi templom', 'Sárospataki református templom'],
    4: ['Ják-templom', 'Lébényi templom', 'Zsámbéki romtemplom', 'Bélapátfalvai apátság', 'Zirci apátság', 'Bakonybéli apátság', 'Máriagyűdi kegytemplom', 'Máriapócsi kegytemplom', 'Mátraverebély-Szentkút', 'Célldömölki kegytemplom'],
    5: ['Rumbach Sebestyén utcai zsinagóga', 'Kazinczy utcai zsinagóga', 'Szegedi Új Zsinagóga', 'Pécsi zsinagóga', 'Győri zsinagóga', 'Soproni Ózsinagóga', 'Miskolci zsinagóga', 'Debreceni zsinagóga', 'Kecskeméti zsinagóga', 'Kőszegi zsinagóga', 'Váci zsinagóga', 'Óbudai zsinagóga'],
    6: ['Belvárosi Plébániatemplom', 'Szent Anna-templom Budapest', 'Kálvin téri református templom', 'Deák téri evangélikus templom', 'Pálos sziklatemplom', 'Gellért-hegyi Sziklatemplom', 'Margitszigeti domonkos kolostor', 'Pálos kolostor Márianosztra', 'Szentendre Belgrád-székesegyház', 'Kecskeméti Nagytemplom'],
    7: ['Karmelita templom Győr', 'Bencés templom Győr', 'Karmelita templom Székesfehérvár', 'Ferences templom Szombathely', 'Piarista templom Vác', 'Minorita templom Eger', 'Minorita templom Miskolc', 'Görögkeleti templom Miskolc', 'Rác templom Szentendre', 'Blagovestenszka templom', 'Pozsareváci templom', 'Preobrazsenszka templom', 'Izraelita temető Kozma utca', 'Kőszegi Jézus Szíve-templom', 'Soproni Kecske-templom', 'Soproni Szent György-templom', 'Karmelita templom Sopron', 'Székesfehérvári Szent Imre-templom', 'Ciszterci templom Pécs', 'Gázi Kászim pasa dzsámija', 'Jakováli Hasszán dzsámija', 'Királyi kápolna Esztergom', 'Bakócz-kápolna', 'Káptalan-ház', 'Ciszterci templom Eger', 'Szegedi Alsóvárosi ferences templom', 'Kiskunfélegyházi Ótemplom', 'Karcagi református nagytemplom', 'Szolnoki Belvárosi templom', 'Hajdúböszörményi református templom']
  });

  // 10. hu_szinhaz_muzeum
  applyBoost('hu_szinhaz_muzeum', {
    3: ['Műcsarnok', 'Magyar Zene Háza', 'Aquincumi Múzeum', 'Kiscelli Múzeum', 'Vasarely Múzeum', 'Ludwig Múzeum', 'Trafó', 'Müpa', 'Erkel Színház', 'Thália Színház'],
    4: ['Pesti Színház', 'Centrál Színház', 'Újszínház', 'József Attila Színház', 'Radnóti Miklós Színház', 'Örkény István Színház', 'Katona József Színház', 'Madách Színház', 'Karinthy Színház', 'Átrium'],
    5: ['Győri Nemzeti Színház', 'Pécsi Nemzeti Színház', 'Szegedi Nemzeti Színház', 'Miskolci Nemzeti Színház', 'Csokonai Színház', 'Vörösmarty Színház', 'Weöres Sándor Színház', 'Gárdonyi Géza Színház', 'Móricz Zsigmond Színház', 'Csiky Gergely Színház'],
    6: ['Szigligeti Színház Szolnok', 'Petőfi Színház Veszprém', 'Hevesi Sándor Színház', 'Jászai Mari Színház', 'Békéscsabai Jókai Színház', 'Déri Múzeum', 'Móra Ferenc Múzeum', 'Herman Ottó Múzeum', 'Savaria Múzeum', 'Rippl-Rónai Múzeum', 'Balatoni Múzeum', 'Göcseji Múzeum'],
    7: ['Xántus János Múzeum', 'Munkácsy Mihály Múzeum', 'Jósa András Múzeum', 'Damjanich János Múzeum', 'Wosinsky Mór Múzeum', 'Türr István Múzeum', 'Helikon Kastélymúzeum', 'Dobó István Vármúzeum', 'Ferenczy Múzeum', 'Kovács Margit Múzeum', 'Tragor Ignác Múzeum', 'Szent István Király Múzeum', 'Laczkó Dezső Múzeum', 'Bakonyi Természettudományi Múzeum', 'Ópusztaszeri Emlékpark', 'Pannon Egyetem', 'Miskolci Egyetem', 'Széchenyi István Egyetem', 'Soproni Egyetem', 'Óbudai Egyetem', 'Budapesti Gazdasági Egyetem', 'Nemzeti Közszolgálati Egyetem', 'MOME', 'Zeneakadémia', 'Képzőművészeti Egyetem', 'Színház- és Filmművészeti Egyetem', 'Testnevelési Egyetem', 'Károli Gáspár Egyetem', 'Pázmány Péter Egyetem']
  });

  // 11. hu_nepdal_opera
  applyBoost('hu_nepdal_opera', {
    2: ['Tavaszi szél vizet áraszt', 'A csitári hegyek alatt', 'Érik a szőlő', 'Az a szép', 'Hull a szilva a fáról', 'Kossuth-nóta', 'Bánk bán opera', 'Hunyadi László opera'],
    3: ['A kékszakállú herceg vára', 'Háry János', 'János vitéz daljáték', 'Csárdáskirálynő', 'Marica grófnő', 'A víg özvegy', 'Székely fonó', 'A bajadér', 'Cirkuszhercegnő', 'Cigánybáró'],
    4: ['Pálinka dal', 'Gyöngyhajú lány', 'Reptér', '220 felett', 'Indulj el egy úton', 'A felszarvazottak balladája', 'Európa', 'Kinek mondjam el vétkeimet', 'Most múlik pontosan', 'Ha én rózsa volnék'],
    5: ['Szép vagy, gyönyörű vagy', 'Kék Duna keringő', 'Mikor én még legény voltam', 'Elindultam szép hazámból', 'Felszállott a páva', 'Még azt mondják, nem illik', 'Debrecenbe kéne menni', 'Megismerni a kanászt', 'Kocsmárosné', 'Házasodik a tücsök', 'Bújj, bújj, zöld ág', 'Gólya, gólya, gilice'],
    6: ['Süss fel nap', 'Kis kece lányom', 'Lánc, lánc, eszterlánc', 'Körtéfa', 'Hejhaj, édesanyám', 'Nád a házam teteje', 'Hej, Dunáról fúj a szél', 'Tisza vize tiszta', 'Zöld erdőben jártam', 'Akkor szép az erdő', 'Cifra palota', 'Csip-csip csóka', 'Borsót főztem', 'Kipp-kopp'],
    7: ['Kátai népdal', 'Moldvai csángó népdal', 'Gyimesi lassú magyaros', 'Kalotaszegi legényes', 'Széki csárdás', 'Mezőségi keserves', 'Palóc népdal', 'Somogyi népdal', 'Zalai népdal', 'Sárközi népdal', 'Szatmári népdal', 'Bodrogközi népdal', 'Rábaközi népdal', 'Matyó népdal', 'Kalocsai népdal', 'Jászsági népdal', 'Kunsági népdal', 'Békési népdal', 'Beregvidéki népdal', 'Szilágysági népdal', 'Udvarhelyi népdal', 'Csíki népdal', 'Háromszéki népdal', 'Küküllőmenti népdal', 'Tordai népdal', 'Kolozs megyei népdal', 'A kékszakállú', 'Sámson és Delila magyar', 'István, a király', 'Valahol Európában', 'A dzsungel könyve musical', 'Padlás']
  });

  // 12. jat_grand_slam_bajnok
  applyBoost('jat_grand_slam_bajnok', {
    2: ['Carlos Alcaraz', 'Jannik Sinner', 'Iga Świątek', 'Aryna Sabalenka', 'Coco Gauff', 'Elena Rybakina', 'Daniil Medvedev', 'Dominic Thiem'],
    3: ['Stan Wawrinka', 'Andy Murray', 'Juan Martín del Potro', 'Marin Čilić', 'Ashleigh Barty', 'Naomi Osaka', 'Bianca Andreescu', 'Emma Raducanu', 'Barbora Krejčíková', 'Markéta Vondroušová'],
    4: ['Simona Halep', 'Garbiñe Muguruza', 'Angelique Kerber', 'Caroline Wozniacki', 'Sloane Stephens', 'Jeļena Ostapenko', 'Flavia Pennetta', 'Samantha Stosur', 'Li Na', 'Marion Bartoli', 'Francesca Schiavone'],
    5: ['Ana Ivanović', 'Amélie Mauresmo', 'Kim Clijsters', 'Justine Henin', 'Mary Pierce', 'Jennifer Capriati', 'Lindsay Davenport', 'Martina Hingis', 'Arantxa Sánchez Vicario', 'Conchita Martínez', 'Iva Majoli'],
    6: ['Marat Safin', 'Lleyton Hewitt', 'Andy Roddick', 'Juan Carlos Ferrero', 'Albert Costa', 'Thomas Johansson', 'Goran Ivanišević', 'Gustavo Kuerten', 'Carlos Moyá', 'Jevgenyij Kafelnyikov', 'Petr Korda', 'Patrick Rafter'],
    7: ['Richard Krajicek', 'Thomas Muster', 'Sergi Bruguera', 'Jim Courier', 'Michael Stich', 'Michael Chang', 'Pat Cash', 'Mats Wilander', 'Yannick Noah', 'Guillermo Vilas', 'Ilie Năstase', 'Stan Smith', 'Arthur Ashe', 'Ken Rosewall', 'Roy Emerson', 'Ashley Cooper', 'Lew Hoad', 'Tony Trabert', 'Mervyn Rose', 'Sven Davidson', 'Neale Fraser', 'Fred Stolle', 'Manuel Santana', 'Andrés Gimeno', 'Jan Kodeš', 'Adriano Panatta', 'Vitas Gerulaitis', 'Johan Kriek', 'Brian Teacher', 'Roscoe Tanner', 'Mark Edmondson', 'John Newcombe', 'Taróczy Balázs', 'Asbóth József', 'Körmöczy Zsuzsa', 'Babos Tímea', 'Kristina Mladenovic', 'Virginia Wade', 'Sue Barker', 'Evonne Goolagong', 'Margaret Court', 'Billie Jean King', 'Althea Gibson', 'Maria Bueno', 'Maureen Connolly']
  });

  // 13. alt_usa_allam
  applyBoost('alt_usa_allam', {
    2: ['Connecticut', 'Delaware', 'Maryland', 'Massachusetts', 'New Hampshire', 'New Jersey', 'New York', 'North Carolina', 'South Carolina', 'Pennsylvania', 'Rhode Island', 'Virginia'],
    3: ['Georgia', 'Kentucky', 'Vermont', 'Tennessee', 'Ohio', 'Louisiana', 'Indiana', 'Mississippi', 'Illinois', 'Alabama', 'Maine', 'Missouri'],
    4: ['Arkansas', 'Michigan', 'Florida', 'Texas', 'Iowa', 'Wisconsin', 'California', 'Minnesota', 'Oregon', 'Kansas', 'West Virginia', 'Nevada'],
    5: ['Nebraska', 'Colorado', 'North Dakota', 'South Dakota', 'Montana', 'Washington', 'Idaho', 'Wyoming', 'Utah', 'Oklahoma', 'New Mexico', 'Arizona'],
    6: ['Alaska', 'Hawaii', 'Észak-Karolina', 'Dél-Karolina', 'Észak-Dakota', 'Dél-Dakota', 'Nyugat-Virginia', 'Új-Mexikó', 'Új-Jersey', 'Új-Hampshire', 'Kalifornia'],
    7: ['District of Columbia', 'Washington D.C.', 'Puerto Rico', 'Guam', 'Amerikai Szamoa', 'Amerikai Virgin-szigetek', 'Északi-Mariana-szigetek', 'Mass.', 'Penn.', 'Conn.', 'Mich.', 'Ill.', 'Wis.', 'Minn.', 'Tenn.', 'Ky.', 'Va.', 'NC', 'SC', 'Ga.', 'Fla.', 'Ala.', 'Miss.', 'La.', 'Ark.', 'Mo.', 'Okla.', 'Kan.', 'Neb.', 'Colo.', 'Ariz.', 'Nev.', 'Wash.', 'Ore.', 'Ida.', 'Mont.', 'Wyo.', 'N.M.', 'N.D.', 'S.D.', 'W.Va.', 'R.I.', 'Del.', 'Md.', 'Vt.', 'N.H.', 'N.J.', 'N.Y.', 'Calif.', 'Tex.']
  });

  // 14. hu_19sz_szemely
  applyBoost('hu_19sz_szemely', {
    2: ['Széchenyi István', 'Kossuth Lajos', 'Deák Ferenc', 'Batthyány Lajos', 'Petőfi Sándor', 'Arany János', 'Jókai Mór', 'Vörösmarty Mihály', 'Madách Imre', 'Liszt Ferenc', 'Erkel Ferenc', 'Semmelweis Ignác'],
    3: ['Eötvös József', 'Eötvös Loránd', 'Andrássy Gyula', 'Tisza Kálmán', 'Tisza István', 'Wekerle Sándor', 'Wesselényi Miklós', 'Kölcsey Ferenc', 'Kazinczy Ferenc', 'Csokonai Vitéz Mihály', 'Berzsenyi Dániel', 'Bajza József'],
    4: ['Klapka György', 'Görgei Artúr', 'Bem József', 'Damjanich János', 'Nagysándor József', 'Kiss Ernő', 'Knezich Károly', 'Láhner György', 'Lázár Vilmos', 'Leiningen-Westerburg Károly', 'Pöltenberg Ernő', 'Schweidel József', 'Török Ignác', 'Vécsey Károly', 'Aulich Lajos', 'Dessewffy Arisztid'],
    5: ['Gábor Áron', 'Táncsics Mihály', 'Vasvári Pál', 'Irinyi József', 'Bulyovszky Gyula', 'Szendrey Júlia', 'Laborfalvi Róza', 'Déryné Széppataki Róza', 'Blaha Lujza', 'Jászai Mari', 'Fedák Sári', 'Prielle Kornélia', 'Szigligeti Ede', 'Csiky Gergely', 'Mikszáth Kálmán'],
    6: ['Munkácsy Mihály', 'Szinyei Merse Pál', 'Benczúr Gyula', 'Barabás Miklós', 'Madarász Viktor', 'Lotz Károly', 'Székely Bertalan', 'Paál László', 'Mednyánszky László', 'Ybl Miklós', 'Steindl Imre', 'Schulek Frigyes', 'Lechner Ödön', 'Feszl Frigyes', 'Hild József', 'Pollack Mihály'],
    7: ['Bánki Donát', 'Csonka János', 'Bláthy Ottó Titusz', 'Déri Miksa', 'Zipernowsky Károly', 'Kandó Kálmán', 'Mechwart András', 'Ganz Ábrahám', 'Trefort Ágoston', 'Apponyi Albert', 'Széll Kálmán', 'Bánffy Dezső', 'Khuen-Héderváry Károly', 'Lukács László', 'Fejérváry Géza', 'Szapáry Gyula', 'Lónyay Menyhért', 'Szlávy József', 'Bittó István', 'Wenckheim Béla', 'Puskás Tivadar', 'Jedlik Ányos', 'Bolyai János', 'Bolyai Farkas', 'Irinyi János', 'Petzval József', 'Vásárhelyi Pál', 'Beszédes József', 'Herman Ottó', 'Kőrösi Csoma Sándor', 'Vámbéry Ármin', 'Reguly Antal', 'Xántus János', 'Teleki Sámuel', 'Magyar László', 'Szechenyi Béla', 'Lóczy Lajos', 'Tömörkény István', 'Gárdonyi Géza', 'Herczeg Ferenc', 'Bródy Sándor', 'Heltai Jenő', 'Ambrus Zoltán']
  });

  // 15. hu_esemeny_korszak
  applyBoost('hu_esemeny_korszak', {
    2: ['Árpád-kor', 'Anjou-kor', 'Hunyadi-kor', 'Jagelló-kor', 'Török hódoltság', 'Habsburg-korszak', 'Reformkor', 'Dualizmus', 'Horthy-korszak', 'Kádár-korszak'],
    3: ['Rákosi-korszak', 'Koalíciós időszak', 'Tanácsköztársaság', 'Őszirózsás forradalom', 'Millennium', 'Kiegyezés', 'Szabadságharc 1848–49', 'Rákóczi-szabadságharc', 'Bocskai-szabadságharc', 'Tizenöt éves háború'],
    4: ['Dózsa-parasztfelkelés', 'Aranybulla', 'Tatárjárás', 'Honfoglalás', 'Kalandozások kora', 'Államalapítás', 'Vata-féle lázadás', 'Pozsonyi csata', 'Muhi csata', 'Mohácsi vész', 'Buda 1541-es eleste', 'Buda 1686-os visszafoglalása'],
    5: ['Szatmári béke', 'Vasvári béke', 'Karlócai béke', 'Pozsareváci béke', 'Bécsi béke', 'Trianoni béke', 'Párizsi béke 1947', 'Bécsi döntések', 'Magyarország német megszállása', 'Nyilas uralom', 'Budapest ostroma', 'Forint bevezetése'],
    6: ['Rendszerváltás', 'Páneurópai piknik', 'Nagy Imre újratemetése', 'Szovjet csapatok kivonása', 'NATO-csatlakozás', 'EU-csatlakozás', 'Schengeni csatlakozás', 'Taxisblokád', 'Bokros-csomag', 'Alaptörvény elfogadása'],
    7: ['Középkor Magyarországon', 'Újkor Magyarországon', 'Legújabb kor Magyarországon', 'Várnai hadjárat', 'Nándorfehérvári diadal', 'Drégely ostroma', 'Eger ostroma', 'Szigetvár ostroma', 'Kőszeg ostroma', 'Wesselényi-összeesküvés', 'Martinovics-összeesküvés', 'Áprilisi törvények', 'Aradi vértanúk', 'Világosi fegyverletétel', 'Passzív ellenállás', 'Bach-korszak', 'Pesti forradalom', 'Március 15.', 'Október 23.', 'Október 6.', 'Augusztus 20.', 'Földreform 1945', 'Államosítás', 'Kollektivizálás', 'Új gazdasági mechanizmus', 'Gulyáskommunizmus', 'Soft dictatorship', 'Kárpótlás', 'Privatizáció', 'Devizahitel-válság', 'Paks II megállapodás', 'Covid-járvány Magyarországon']
  });

  // 16. hu_hegyseg_barlang
  applyBoost('hu_hegyseg_barlang', {
    2: ['Mátra', 'Bükk', 'Zempléni-hegység', 'Pilis', 'Börzsöny', 'Vértes', 'Gerecse', 'Bakony', 'Mecsek', 'Villányi-hegység', 'Kőszegi-hegység', 'Soproni-hegység'],
    3: ['Cserhát', 'Aggteleki-karszt', 'Budai-hegység', 'Visegrádi-hegység', 'Velencei-hegység', 'Keszthelyi-hegység', 'Baradla-barlang', 'Szabó-pallag', 'Pál-völgyi-barlang', 'Szemlő-hegyi-barlang', 'Tapolcai-tavasbarlang'],
    4: ['Szent István-barlang', 'Anna-barlang', 'Abaligeti-barlang', 'Csodabogyós-barlang', 'Lóczy-barlang', 'Miskolctapolcai Tavasbarlang', 'Rám-szakadék', 'Holdvilág-árok', 'Cuha-szurdok', 'Római-fürdő szurdok', 'Szalajka-völgy', 'Burok-völgy'],
    5: ['Kékestető', 'Galyatető', 'Írott-kő', 'Csóványos', 'Dobogókő', 'Pilis-tető', 'Nagy-Milic', 'Istállós-kő', 'Bálvány', 'Tar-kő', 'Zengő', 'Tubes', 'Jakab-hegy', 'Szársomlyó', 'Kab-hegy', 'Kőris-hegy'],
    6: ['Nagy-Kevély', 'Kis-Kevély', 'Csúcs-hegy', 'Hármashatár-hegy', 'János-hegy', 'Normafa', 'Sas-hegy', 'Gellért-hegy', 'Vár-hegy', 'Naszály', 'Prédikálószék', 'Vadálló-kövek', 'Ágasvár', 'Muzsla', 'Karancs', 'Medves'],
    7: ['Sátoraljaújhelyi Magas-hegy', 'Tokaji Kopasz-hegy', 'Ság-hegy', 'Somló', 'Badacsony', 'Szent György-hegy', 'Csobánc', 'Tóti-hegy', 'Gulács', 'Hegyesd', 'Szigligeti Várhegy', 'Hajdúszoboszlói domb', 'Zempléni Füzéri Várhegy', 'Regéci Várhegy', 'Boldogkői Várhegy', 'Siroki Várhegy', 'Egerszalóki barlanglakások', 'Noszvaji barlanglakások', 'Suba-lyuk barlang', 'Szeleta-barlang', 'Bükkösdi szurdok', 'Dera-szurdok', 'Spartacus-ösvény', 'Kárpátok előtere', 'Alpokalja', 'Vas-hegy', 'Kendig', 'Óház-tető', 'Károly-kilátó domb', 'Széchenyi-hegy', 'Nagy-Szénás', 'Kutya-hegy', 'Fekete-hegy', 'Nagy-Gete', 'Gerecse-csúcs', 'Bánya-hegy', 'Tés-fennsík', 'Bél-kő', 'Őr-kő', 'Vörös-kő', 'Fátyol-vízesés', 'Szinva-vízesés']
  });

  // 17. hu_hungarikum
  applyBoost('hu_hungarikum', {
    2: ['Tokaji aszú', 'Pick téliszalámi', 'Herz téliszalámi', 'Gyulai kolbász', 'Csabai kolbász', 'Kalocsai fűszerpaprika', 'Szegedi fűszerpaprika', 'Makói hagyma', 'Unicum', 'Pálinka', 'Kürtőskalács'],
    3: ['Gulyásleves', 'Halászlé', 'Dobos torta', 'Gundel-palacsinta', 'Somlói galuska', 'Zserbó', 'Rákóczi túrós', 'Túró Rudi', 'Erős Pista', 'Piros Arany', 'Herendi porcelán', 'Zsolnay porcelán', 'Hollóházi porcelán'],
    4: ['Matyó népművészet', 'Kalocsai népművészet', 'Busójárás', 'Halasi csipke', 'Höveji csipke', 'Kékfestés', 'Miskakancsó', 'Táncház módszer', 'Kodály-módszer', 'Kassai-féle lovasíjászat', 'Csikós hagyomány', 'Kocsi kocsikészítés'],
    5: ['Magyar szürke szarvasmarha', 'Mangalica', 'Racka juh', 'Puli', 'Pumi', 'Mudi', 'Komondor', 'Kuvasz', 'Magyar vizsla', 'Magyar agár', 'Erdélyi kopó', 'Akácméz', 'Magyar akác'],
    6: ['Hortobágyi Nemzeti Park', 'Aggteleki-karszt barlangjai', 'Hollókő ófalu', 'Pannonhalmi Főapátság', 'Tokaji borvidék', 'Fertő-táj', 'Pécsi ókeresztény sírkamrák', 'Budapest Duna-partja', 'Andrássy út', 'Hévízi-tó'],
    7: ['Bükk-vidék', 'Országos Kéktúra', 'Puskás Ferenc életmű', 'Béres Csepp', 'Ilcsi kozmetikumok', 'Gróf Széchenyi István szellemi öröksége', 'Kossuth Lajos öröksége', 'Feszty-körkép', 'Magyar huszár', 'Solymászat', 'Magyar operett', 'Magyar népmesék rajzfilmsorozat', 'Klasszikus magyar szablyavívás', 'Cimbalom', 'Trogir', 'Szentkirályi ásványvíz', 'Egri bikavér', 'Törley pezsgő', 'Szarvasi mozzarella', 'Vecsési savanyú káposzta', 'Szatmári szilvapálinka', 'Békési szilvapálinka', 'Gönczi barackpálinka', 'Kecskeméti barackpálinka', 'Szabolcsi almapálinka', 'Újfehértói meggypálinka', 'Pannonhalmi törkölypálinka', 'Törkölypálinka', 'Fröccs', 'Kárász', 'Vizsla', 'Tisza-tavi ökoszisztéma', 'Kiskunsági puszta', 'Gemenci erdő']
  });

  // 18. alt_eu_fovaros
  applyBoost('alt_eu_fovaros', {
    2: ['Podgorica', 'Szkopje', 'Tirana', 'Pristina', 'Chișinău', 'Minszk', 'Andorra la Vella', 'Vaduz', 'San Marino', 'Monaco', 'Vatikánváros'],
    3: ['Reykjavík', 'Valletta', 'Nicosia', 'Tallinn', 'Riga', 'Vilnius', 'Pozsony', 'Ljubljana', 'Zágráb', 'Szarajevó', 'Belgrád'],
    4: ['Bukarest', 'Szófia', 'Athén', 'Varsó', 'Prága', 'Budapest', 'Bécs', 'Bern', 'Luxembourg', 'Brüsszel', 'Amszterdam'],
    5: ['Dublin', 'London', 'Lisszabon', 'Madrid', 'Párizs', 'Róma', 'Berlin', 'Koppenhága', 'Oslo', 'Stockholm', 'Helsinki', 'Kijev', 'Moszkva'],
    6: ['Nicosia', 'Ankara', 'Tbiliszi', 'Jereván', 'Baku', 'Asztana', 'Haga', 'Belfast', 'Cardiff', 'Edinburgh', 'Tórshavn', 'Gibraltár'],
    7: ['Kisinov', 'Chisinau', 'Bratislava', 'Beograd', 'Warszawa', 'Praha', 'Wien', 'Lisboa', 'Roma', 'Bruxelles', 'Den Haag', 'København', 'Moskva', 'Kyiv', 'Sofija', 'București', 'Athina', 'Lefkosia', 'Valetta', 'Rejkjavik', 'Vilniusz', 'Podgoricza', 'Szkoplje', 'Prishtina', 'Tiranë', 'Minsk', 'Vaduc', 'Monako']
  });

  // 19. alt_szigetorszag
  applyBoost('alt_szigetorszag', {
    2: ['Fiji', 'Szamoa', 'Tonga', 'Vanuatu', 'Salamon-szigetek', 'Kiribati', 'Tuvalu', 'Nauru', 'Palau', 'Marshall-szigetek', 'Mikronézia'],
    3: ['Antigua és Barbuda', 'Barbados', 'Dominika', 'Grenada', 'Saint Kitts és Nevis', 'Saint Lucia', 'Saint Vincent és a Grenadine-szigetek', 'Trinidad és Tobago', 'Bahama-szigetek', 'Jamaica', 'Haiti', 'Dominikai Köztársaság', 'Kuba'],
    4: ['Seychelle-szigetek', 'Mauritius', 'Comore-szigetek', 'Madagaszkár', 'Zöld-foki-szigetek', 'São Tomé és Príncipe', 'Maldív-szigetek', 'Srí Lanka', 'Bahrein', 'Brunei', 'Szingapúr', 'Kelet-Timor', 'Fülöp-szigetek', 'Indonézia'],
    5: ['Japán', 'Tajvan', 'Új-Zéland', 'Pápua Új-Guinea', 'Ausztrália', 'Izland', 'Írország', 'Egyesült Királyság', 'Málta', 'Ciprus'],
    6: ['Grönland', 'Puerto Rico', 'Aruba', 'Curaçao', 'Bonaire', 'Bermuda', 'Kajmán-szigetek', 'Turks- és Caicos-szigetek', 'Brit Virgin-szigetek', 'Amerikai Virgin-szigetek', 'Martinique', 'Guadeloupe', 'Réunion', 'Mayotte', 'Új-Kaledónia', 'Francia Polinézia', 'Guam', 'Cook-szigetek', 'Niue'],
    7: ['Kabar', 'Szent Ilona', 'Falkland-szigetek', 'Feröer-szigetek', 'Man-sziget', 'Jersey', 'Guernsey', 'Åland', 'Zanzibár', 'Tasmania', 'Borneó', 'Szumátra', 'Jáva', 'Celebesz', 'Luzon', 'Mindanao', 'Hokkaido', 'Honsú', 'Kjúsú', 'Sikoku', 'Kréta', 'Rodosz', 'Szicília', 'Szardínia', 'Korzika', 'Mallorca', 'Menorca', 'Ibiza', 'Madeira', 'Azori-szigetek', 'Kanári-szigetek', 'Balik', 'Phuket', 'Bali', 'Lombok']
  });

  // 20. alt_teli_sport
  applyBoost('alt_teli_sport', {
    2: ['Alpesi sí', 'Sífutás', 'Síugrás', 'Északi összetett', 'Biatlon', 'Snowboard', 'Szabadstílusú sí', 'Műkorcsolya', 'Gyorskorcsolya', 'Rövidpályás gyorskorcsolya'],
    3: ['Jégkorong', 'Curling', 'Bob', 'Szánkó', 'Szkeleton', 'Sítúra', 'Sílövészet', 'Műlesiklás', 'Óriás-műlesiklás', 'Szuper-G', 'Lesiklás', 'Síakrobatika'],
    4: ['Snowboard cross', 'Halfpipe', 'Slopestyle', 'Big air', 'Parallel giant slalom', 'Mogul', 'Aerials', 'Símaraton', 'Jégtánc', 'Páros műkorcsolya', 'Szinkronkorcsolya'],
    5: ['Síorienteering', 'Telemark sí', 'Monosí', 'Sítalpas túra', 'Hótalpas túra', 'Jégvitorlázás', 'Jégmászás', 'Jégúszás', 'Bandy', 'Ringette', 'Broomball', 'Sled hockey'],
    6: ['Para alpesi sí', 'Para sífutás', 'Para biatlon', 'Para snowboard', 'Para jégkorong', 'Kerekesszékes curling', 'Kutyaszánhúzás', 'Síjöring', 'Snowkiting', 'Ice cross', 'Crashed Ice', 'Freeride sí', 'Heliskiing'],
    7: ['Wok racing', 'Szánkó-verseny', 'Bob négyes', 'Bob kettes', 'Monobob', 'Kettes szánkó', 'Egyes szánkó', 'Váltó szánkó', 'Síugrás sánc', 'Sírepülés', 'Tavaszi sí', 'Nappali sí', 'Éjszakai szlalom', 'Párhuzamos szlalom', 'Csapatverseny sí', 'Vegyes váltó biatlon', 'Tömegrajtos biatlon', 'Sprint biatlon', 'Üldözéses biatlon', 'Egyéni biatlon', 'Félcső', 'Szkeleton egyes', 'Szinkron sí', 'Korcsolya gyorsulás', 'Maratoni korcsolya', 'Természetes pálya szánkó', 'Jeges horgászat sport', 'Hóemberépítés verseny', 'Hógolyócsata sport', 'Yukigassen']
  });

  // 21. hu_etel_paprika_nelkul
  applyBoost('hu_etel_paprika_nelkul', {
    2: ['Rántott hús', 'Húsleves', 'Tyúkhúsleves', 'Zöldborsóleves', 'Zöldbableves', 'Gombaleves', 'Krumplileves', 'Babgulyás paprika nélkül', 'Főzelék', 'Spenótfőzelék', 'Sóskafőzelék', 'Tökfőzelék', 'Krumplifőzelék'],
    3: ['Lencsefőzelék', 'Borsófőzelék', 'Sárgaborsófőzelék', 'Káposztafőzelék', 'Kelkáposzta-főzelék', 'Lecsó paprika nélkül', 'Rakott krumpli', 'Rakott kel', 'Töltött káposzta paprika nélkül', 'Vadas marha', 'Marhahúsleves', 'Orjaleves', 'Palócleves paprika nélkül'],
    4: ['Kocsonya', 'Disznótoros', 'Sült oldalas', 'Sült csirkecomb', 'Rántott sajt', 'Rántott gomba', 'Rántott karfiol', 'Rántott cukkini', 'Rántott hal', 'Sült keszeg', 'Pisztráng roston', 'Rizibizi', 'Párolt rizs', 'Krumplipüré', 'Sült krumpli'],
    5: ['Petrezselymes burgonya', 'Tepsis krumpli', 'Túrós csusza', 'Káposztás tészta', 'Diós tészta', 'Mákos tészta', 'Grízes tészta', 'Lekváros tészta', 'Krumplis tészta paprika nélkül', 'Sajtos-tejfölös tészta', 'Nokedli', 'Galuska', 'Tarhonya natúr', 'Lebbencs', 'Dödölle', 'Tócsni', 'Lapcsánka'],
    6: ['Szilvás gombóc', 'Barackos gombóc', 'Túrógombóc', 'Aranygaluska', 'Máglyarakás', 'Madártej', 'Tejbegríz', 'Tejberizs', 'Palacsinta', 'Gundel-palacsinta', 'Túrós palacsinta', 'Kakaós palacsinta', 'Lekváros palacsinta', 'Császármorzsa', 'Smarni', 'Kuglóf', 'Kalács', 'Bejgli', 'Zserbó'],
    7: ['Dobos torta', 'Eszterházy torta', 'Rákóczi túrós', 'Somlói galuska', 'Krémes', 'Francia krémes', 'Rigó Jancsi', 'Puncsszelet', 'Mézeskalács', 'Linzer', 'Isler', 'Kókuszkocka', 'Kókuszgolyó', 'Gesztenyepüré', 'Rétes', 'Almás rétes', 'Túrós rétes', 'Mákos rétes', 'Meggyes rétes', 'Káposztás rétes', 'Tökös-mákos rétes', 'Bukta', 'Fánk', 'Csörögefánk', 'Képviselőfánk', 'Kürtőskalács', 'Lángos', 'Pogácsa', 'Tepertős pogácsa', 'Sajtos pogácsa', 'Kakaós csiga', 'Briós', 'Kifli', 'Zsemle', 'Kovászos kenyér', 'Bundás kenyér', 'Melegszendvics', 'Rántotta', 'Tükörtojás', 'Főtt tojás', 'Tojáskrém', 'Körözött paprika nélkül', 'Tejfölös uborkasaláta', 'Káposztasaláta', 'Cékla savanyúság', 'Almapaprika nélküli savanyúság', 'Kovászos uborka', 'Csalamádé']
  });

  // 22. hu_festo_epitesz
  applyBoost('hu_festo_epitesz', {
    2: ['Munkácsy Mihály', 'Csontváry Kosztka Tivadar', 'Szinyei Merse Pál', 'Rippl-Rónai József', 'Gulácsy Lajos', 'Ferenczy Károly', 'Vaszary János', 'Ybl Miklós', 'Lechner Ödön', 'Steindl Imre', 'Schulek Frigyes'],
    3: ['Benczúr Gyula', 'Barabás Miklós', 'Lotz Károly', 'Székely Bertalan', 'Paál László', 'Mednyánszky László', 'Madarász Viktor', 'Than Mór', 'Zichy Mihály', 'Hollósy Simon', 'Iványi-Grünwald Béla', 'Glatz Oszkár'],
    4: ['Kassák Lajos', 'Moholy-Nagy László', 'Victor Vasarely', 'Bernáth Aurél', 'Szőnyi István', 'Aba-Novák Vilmos', 'Egry József', 'Czóbel Béla', 'Berény Róbert', 'Tihanyi Lajos', 'Kernstok Károly', 'Pór Bertalan', 'Márffy Ödön', 'Orbán Dezső'],
    5: ['Kós Károly', 'Makovecz Imre', 'Pollack Mihály', 'Hild József', 'Feszl Frigyes', 'Hauszmann Alajos', 'Alpár Ignác', 'Rimanóczy Gyula', 'Lajta Béla', 'Medgyaszay István', 'Körösfői-Kriesch Aladár', 'Toroczkai Wigand Ede'],
    6: ['Amerigo Tot', 'Borsos Miklós', 'Varga Imre', 'Melocco Miklós', 'Kerényi Jenő', 'Somogyi József', 'Medgyessy Ferenc', 'Pátzay Pál', 'Kisfaludi Strobl Zsigmond', 'Stróbl Alajos', 'Fadrusz János', 'Zala György', 'Izsó Miklós', 'Ferenczy István'],
    7: ['Kádár Béla', 'Scheiber Hugó', 'Uitz Béla', 'Bortnyik Sándor', 'Korniss Dezső', 'Vajda Lajos', 'Anna Margit', 'Ámos Imre', 'Bálint Endre', 'Barcsay Jenő', 'Csernus Tibor', 'Kondor Béla', 'Szalay Lajos', 'Reich Károly', 'Hincz Gyula', 'Domanovszky Endre', 'Kmetty János', 'Derkovits Gyula', 'Borsos József', 'Liezen-Mayer Sándor', 'Mészöly Géza', 'Feszty Árpád', 'Bihari Sándor', 'Deák-Ébner Lajos', 'Spányi Béla', 'Csermák Antal', 'Finta József', 'Török Ferenc', 'Kévés György', 'Zalotay Elemér', 'Csete György', 'Vadkerty', 'Breuer Marcell', 'Molnár Farkas', 'Fischer József', 'Bierbauer Virgil', 'Kotsis Iván', 'Wälder Gyula', 'Árkay Aladár', 'Árkay Bertalan']
  });

  // 23. hu_dunantul_varos
  applyBoost('hu_dunantul_varos', {
    3: ['Budaörs', 'Szigetvár', 'Komló', 'Mohács', 'Siklós', 'Harkány', 'Bonyhád', 'Tamási', 'Dombóvár', 'Tolna', 'Paks', 'Dunaföldvár', 'Sárbogárd', 'Bicske', 'Mór'],
    4: ['Martonvásár', 'Gárdony', 'Velence', 'Polgárdi', 'Enying', 'Sárosd', 'Várpalota', 'Oroszlány', 'Dorog', 'Lábatlan', 'Nyergesújfalu', 'Tata', 'Kisbér', 'Bábolna', 'Komárom'],
    5: ['Ajka', 'Pápa', 'Devecser', 'Sümeg', 'Tapolca', 'Zirc', 'Balatonalmádi', 'Balatonfűzfő', 'Balatonkenese', 'Balatonboglár', 'Balatonlelle', 'Balatonföldvár', 'Fonyód', 'Marcali', 'Lengyeltóti', 'Nagyatád', 'Barcs', 'Csurgó'],
    6: ['Kadarkút', 'Tab', 'Igal', 'Zamárdi', 'Badacsonytomaj', 'Zalaszentgrót', 'Lenti', 'Letenye', 'Pacsa', 'Zalakaros', 'Körmend', 'Szentgotthárd', 'Vasvár', 'Répcelak', 'Csepreg', 'Bük', 'Sárvár', 'Celldömölk', 'Jánosháza', 'Őriszentpéter'],
    7: ['Fertőd', 'Fertőszentmiklós', 'Kapuvár', 'Csorna', 'Jánossomorja', 'Mosonmagyaróvár', 'Lébény', 'Pannonhalma', 'Tét', 'Győrszentiván', 'Kőszeg', 'Vép', 'Bicske', 'Ercsi', 'Rácalmás', 'Adony', 'Pusztaszabolcs', 'Bóly', 'Pécsvárad', 'Kozármisleny', 'Szentlőrinc', 'Sellye', 'Villány', 'Sásd', 'Mágocs', 'Harkányfürdő', 'Bátaszék', 'Simontornya', 'Nagymányok', 'Gyönk', 'Berhida', 'Herend', 'Városlőd', 'Ajkarendek', 'Bódvaszilas', 'Balatonmáriafürdő', 'Balatonszárszó', 'Balatonszemes', 'Siófok-Kiliti', 'Somogyjád']
  });

  // 24. hu_hid_ter
  applyBoost('hu_hid_ter', {
    2: ['Megyeri híd', 'Deák Ferenc híd', 'Rákóczi híd', 'Petőfi híd', 'Árpád híd', 'Szabadság híd', 'Erzsébet híd', 'Margit híd', 'Széchenyi lánchíd'],
    3: ['Kossuth Lajos tér', 'Hősök tere', 'Vörösmarty tér', 'Deák Ferenc tér', 'Blaha Lujza tér', 'Oktogon', 'Nyugati tér', 'Kálvin tér', 'Astoria', 'Széll Kálmán tér', 'Móricz Zsigmond körtér', 'Batthyány tér'],
    4: ['Clark Ádám tér', 'Szentháromság tér', 'Boráros tér', 'Ferenciek tere', 'Fővám tér', 'Egyetem tér', 'Szervita tér', 'Vigadó tér', 'Jászai Mari tér', 'Lehel tér', 'Örs vezér tere', 'Bosnyák tér', 'Flórián tér', 'Kolosy tér'],
    5: ['Andrássy út', 'Váci utca', 'Rákóczi út', 'Üllői út', 'Bajcsy-Zsilinszky út', 'Nagykörút', 'Kiskörút', 'Teréz körút', 'Erzsébet körút', 'József körút', 'Ferenc körút', 'Margit körút', 'Szent István körút', 'Károly körút', 'Múzeum körút', 'Vámház körút'],
    6: ['Kodály körönd', 'Bartók Béla út', 'Fehérvári út', 'Budaörsi út', 'Hegyalja út', 'Bécsi út', 'Váci út', 'Thököly út', 'Dózsa György út', 'Kerepesi út', 'Hungária körút', 'Könyves Kálmán körút', 'Róbert Károly körút', 'Soroksári út', 'Király utca', 'Dohány utca', 'Kazinczy utca', 'Ráday utca', 'Pozsonyi út', 'Falk Miksa utca'],
    7: ['Gubacsi híd', 'Kvassay híd', 'Újpesti vasúti híd', 'Déli összekötő vasúti híd', 'K-híd', 'H-híd', 'Hajógyári híd', 'Wesselényi utca', 'Lónyay utca', 'Kossuth Lajos utca', 'József Attila utca', 'Podmaniczky utca', 'Baross utca', 'Mester utca', 'Tompa utca', 'Bakáts tér', 'Corvin köz', 'Kálvária tér', 'Horváth Mihály tér', 'Teleki László tér', 'II. János Pál pápa tér', 'Baross tér', 'Keleti tér', 'Stadionok', 'Mexikói út', 'Szent István park', 'Újpest-központ', 'Békásmegyer tér', 'Budafok tér', 'Nagytétényi út', 'Hűvösvölgyi út', 'Budakeszi út', 'Szilágyi Erzsébet fasor', 'Városligeti fasor', 'Stefánia út', 'Kós Károly sétány', 'Olof Palme sétány', 'Párizsi udvar', 'Zugligeti út', 'Szépvölgyi út']
  });

  // 25. hu_alfold_telepules
  applyBoost('hu_alfold_telepules', {
    3: ['Békés', 'Gyomaendrőd', 'Mezőberény', 'Szeghalom', 'Vésztő', 'Sarkad', 'Dévaványa', 'Mezőkovácsháza', 'Battonya', 'Tótkomlós', 'Kiskunmajsa', 'Kiskőrös', 'Soltvadkert', 'Kunszentmiklós', 'Szabadszállás'],
    4: ['Tiszakécske', 'Lajosmizse', 'Kerekegyháza', 'Izsák', 'Jánoshalma', 'Bácsalmás', 'Mélykút', 'Kistelek', 'Mórahalom', 'Csongrád', 'Mindszent', 'Sándorfalva', 'Algyő', 'Röszke', 'Üllés', 'Bordány'],
    5: ['Szolnok', 'Törökszentmiklós', 'Kisújszállás', 'Kunhegyes', 'Kenderes', 'Fegyvernek', 'Martfű', 'Rákóczifalva', 'Újszász', 'Jászapáti', 'Jászárokszállás', 'Jászfényszaru', 'Jászkisér', 'Kunszentmárton', 'Tiszaföldvár', 'Mezőtúr', 'Abádszalók', 'Tiszafüred'],
    6: ['Hajdúnánás', 'Hajdúdorog', 'Hajdúhadház', 'Balmazújváros', 'Nádudvar', 'Püspökladány', 'Kaba', 'Berettyóújfalu', 'Derecske', 'Létavértes', 'Komádi', 'Biharkeresztes', 'Hajdúsámson', 'Téglás', 'Polgár', 'Tiszacsege', 'Nyírbátor', 'Mátészalka', 'Fehérgyarmat', 'Vásárosnamény'],
    7: ['Kisvárda', 'Záhony', 'Tiszavasvári', 'Tiszalök', 'Nagykálló', 'Újfehértó', 'Balkány', 'Ibrány', 'Kemecse', 'Demecser', 'Nyírtelek', 'Máriapócs', 'Nagyecsed', 'Csenger', 'Baktalórántháza', 'Dombrád', 'Mándok', 'Ajak', 'Tuzsér', 'Rakamazon', 'Szentmártonkáta', 'Nagykáta', 'Tapiószele', 'Tápiószecső', 'Abony', 'Albertirsa', 'Pilis', 'Monor', 'Üllő', 'Gyál', 'Ócsa', 'Dabas', 'Ráckeve', 'Szigetszentmiklós', 'Tököl', 'Halásztelek', 'Dunavarsány', 'Taksony', 'Bugyi', 'Sári', 'Kunsziget', 'Tiszabezdéd', 'Földes', 'Sárrétudvari']
  });

  // 26. hu_20sz_iro
  applyBoost('hu_20sz_iro', {
    2: ['Ady Endre', 'József Attila', 'Radnóti Miklós', 'Kosztolányi Dezső', 'Babits Mihály', 'Móricz Zsigmond', 'Karinthy Frigyes', 'Krúdy Gyula', 'Örkény István', 'Márai Sándor', 'Szabó Magda', 'Kertész Imre'],
    3: ['Weöres Sándor', 'Pilinszky János', 'Nagy László', 'Nemes Nagy Ágnes', 'Illyés Gyula', 'Németh László', 'Wass Albert', 'Nyírő József', 'Tamási Áron', 'Ottlik Géza', 'Déry Tibor', 'Szerb Antal'],
    4: ['Juhász Gyula', 'Tóth Árpád', 'Szabó Lőrinc', 'Kassák Lajos', 'Füst Milán', 'Csáth Géza', 'Molnár Ferenc', 'Rejtő Jenő', 'Fekete István', 'Lázár Ervin', 'Janikovszky Éva', 'Móra Ferenc', 'Gárdonyi Géza', 'Heltai Jenő'],
    5: ['Esterházy Péter', 'Nádas Péter', 'Krasznahorkai László', 'Spiró György', 'Bodor Ádám', 'Mándy Iván', 'Mészöly Miklós', 'Sarkadi Imre', 'Gelléri Andor Endre', 'Szentkuthy Miklós', 'Hamvas Béla', 'Sütő András', 'Kányádi Sándor', 'Csoóri Sándor'],
    6: ['Petri György', 'Tandori Dezső', 'Oravecz Imre', 'Tolnai Ottó', 'Hajnóczy Péter', 'Tar Sándor', 'Závada Pál', 'Tóth Krisztina', 'Dragomán György', 'Grecsó Krisztián', 'Háy János', 'Darvasi László', 'Parti Nagy Lajos', 'Kovács András Ferenc'],
    7: ['Kaffka Margit', 'Szép Ernő', 'Bródy Sándor', 'Gellért Oszkár', 'Lesznai Anna', 'Tersánszky Józsi Jenő', 'Zilahy Lajos', 'Herczeg Ferenc', 'Sinka István', 'Erdélyi József', 'Veres Péter', 'Darvas József', 'Kodolányi János', 'Szabó Pál', 'Vámos Miklós', 'Bächer Iván', 'Berkovics', 'Fodor András', 'Garai Gábor', 'Gergely Ágnes', 'Györe Balázs', 'Hercules', 'Jékely Zoltán', 'Képes Géza', 'Keresztury Dezső', 'Lator László', 'Rákos Sándor', 'Somlyó György', 'Szilágyi Domokos', 'Tornai József', 'Vas István', 'Vészi Endre', 'Zelk Zoltán', 'Békés Pál', 'Böszörményi Gyula', 'Lackfi János', 'Varró Dániel', 'Marék Veronika', 'Csukás István', 'Tótfalusi István']
  });

  // 27. hu_magyar_zeneszerzo
  applyBoost('hu_magyar_zeneszerzo', {
    2: ['Liszt Ferenc', 'Bartók Béla', 'Kodály Zoltán', 'Erkel Ferenc', 'Ligeti György', 'Kurtág György', 'Dohnányi Ernő', 'Goldmark Károly', 'Lehár Ferenc', 'Kálmán Imre'],
    3: ['Mosonyi Mihály', 'Hubay Jenő', 'Weiner Leó', 'Lajtha László', 'Eötvös Péter', 'Kocsis Zoltán', 'Schiff András', 'Fischer Iván', 'Fischer Ádám', 'Solti György', 'Ormándy Jenő', 'Doráti Antal'],
    4: ['Reiner Frigyes', 'Széll György', 'Kertész István', 'Ferencsik János', 'Ránki Dezső', 'Vásáry Tamás', 'Cziffra György', 'Kovács Dénes', 'Perényi Miklós', 'Banda Ede', 'Rost Andrea', 'Sass Sylvia', 'Marton Éva', 'Tokody Ilona'],
    5: ['Polgár László', 'Melis György', 'Simándy József', 'Svéd Sándor', 'Miklósa Erika', 'Komlósi Ildikó', 'Kelemen Barnabás', 'Körner György', 'Bátori Éva', 'Kállay Gábor', 'Várjon Dénes', 'Boglári', 'Takács-Nagy Gábor', 'Keller András'],
    6: ['Bárdos Lajos', 'Ádám Jenő', 'Járdányi Pál', 'Kadosa Pál', 'Farkas Ferenc', 'Veress Sándor', 'Szokolay Sándor', 'Durkó Zsolt', 'Bozay Attila', 'Jeney Zoltán', 'Vidovszky László', 'Sáry László', 'Dubrovay László', 'Petrovics Emil'],
    7: ['Vajda János', 'Selmeczi György', 'Fekete Gyula', 'Tallér Zsófia', 'Kocsák Tibor', 'Presser Gábor', 'Bródy János', 'Szörényi Levente', 'Fényes Szabolcs', 'Eisemann Mihály', 'Zerkovitz Béla', 'Ábrahám Pál', 'Huszka Jenő', 'Jacobi Viktor', 'Bihari János', 'Lavotta János', 'Csermák Antal', 'Rózsavölgyi Márk', 'Egressy Béni', 'Doppler Ferenc', 'Volkmann Róbert', 'Rózsa Miklós', 'Kaper Bronisław', 'Kosma József', 'Havas Gábor', 'Seress Rezső', 'Rezső', 'Kalmár Tibor', 'Vukán György', 'Pege Aladár', 'Gonda János', 'Szakcsi Lakatos Béla']
  });

  // 28. jat_90es_film
  applyBoost('jat_90es_film', {
    2: ['Schindler listája', 'A remény rabjai', 'Forrest Gump', 'Ponyvaregény', 'Harcosok klubja', 'Mátrix', 'Titanic', 'Jurassic Park', 'A bárányok hallgatnak', 'Ryan közlegény megmentése'],
    3: ['Goodfellas', 'Hetedik', 'A zöld mérföld', 'Hatodik érzék', 'Amerikai szépség', 'Fargo', 'A nagy Lebowski', 'Trainspotting', 'A Ravasz, az Agy és két füstölgő puskacső', 'Közönséges bűnözők'],
    4: ['Szemtől szemben', 'Casino', 'A tégla', 'Leon, a profi', 'Az ötödik elem', 'Függetlenség napja', 'Armageddon', 'Men in Black', 'A múmia', 'Rettenthetetlen', 'Az élet szép', 'Truman Show'],
    5: ['Reszkessetek, betörők!', 'Micsoda nő!', 'Csillagok között 1990', 'Aladdin', 'Az oroszlánkirály', 'Toy Story', 'Szépség és a szörnyeteg', 'A kis hableány', 'Speed', 'A szökevény', 'Terminátor 2', 'Total Recall'],
    6: ['Scream', 'Hatodik', 'Blair Witch Project', 'Idegenek', 'Twister', 'Deep Impact', 'Con Air', 'A szikla', 'Ál/Arc', 'Végveszélyben', 'Misszió: Lehetetlen', 'Szemfényvesztők 90', 'Gattaca', 'Dark City', '12 majom'],
    7: ['Pi', 'Mementó előd', 'Babe', 'Jumanji', 'Casper', 'Hocus Pocus', 'Mrs. Doubtfire', 'Ace Ventura', 'A Maszk', 'Dumb és Dumber', 'Austin Powers', 'Wayne világa', 'Clueless', '10 dolog, amit utálok benned', 'Amerikai pite', 'Notting Hill', 'Négy esküvő és egy temetés', 'Csajok, pasik, satöbbi', 'Kémkölykök', 'Rush Hour', 'Halálos fegyver 3', 'Drágán add az életed 3', 'GoldenEye', 'Zorro álarca', 'Gladiátor előzetes', 'Boogie Nights', 'Magnólia', 'Kutyaszorítóban', 'Jackie Brown', 'Szigorúan bizalmas', 'Alvilági játékok', 'Taxisofőr 90', 'Carlito útja', 'Bronxi mese', 'Good Will Hunting', 'Holt költők társasága 90']
  });

  // 29. jat_scifi_fantasy
  applyBoost('jat_scifi_fantasy', {
    2: ['Star Wars', 'Star Trek', 'A Gyűrűk Ura', 'Harry Potter', 'Trónok harca', 'Dűne', 'Mátrix', 'Mass Effect', 'The Witcher', 'Elder Scrolls'],
    3: ['Doctor Who', 'Csillagkapu', 'Battlestar Galactica', 'Firefly', 'The Expanse', 'Alapítvány', 'Hyperion', 'Végjáték', 'Neurománc'],
    4: ['Warcraft', 'Starcraft', 'Diablo', 'Warhammer 40,000', 'Fallout', 'Cyberpunk', 'Blade Runner', 'Alien', 'Predator', 'Terminátor', 'Avatar', 'Jurassic Park'],
    5: ['Narnia', 'Percy Jackson', 'Az éhezők viadala', 'Beavatott', 'Útvesztő', 'Az idő kereke', 'Köd-szülötte', 'Viharfény krónikák', 'Korongvilág', 'Földtenger'],
    6: ['Az ötödik elem', 'Babylon 5', 'Farscape', 'Andromeda', 'Csillagközi invázió', 'Szárnyas fejvadász', 'Westworld', 'Black Mirror', 'Stranger Things', 'Dark', 'Silo', 'Severance'],
    7: ['Gundam', 'Neon Genesis Evangelion', 'Attack on Titan', 'Fullmetal Alchemist', 'One Piece', 'Naruto', 'Dragon Ball', 'Bleach', 'Pokémon', 'Digimon', 'Halo', 'Destiny', 'Borderlands', 'BioShock', 'Half-Life', 'Portal', 'Doom', 'Quake', 'Metroid', 'Legend of Zelda', 'Final Fantasy', 'Chrono Trigger', 'Persona', 'Dark Souls', 'Elden Ring', 'Bloodborne', 'Hollow Knight', 'Baldur’s Gate', 'Dungeons & Dragons', 'Magic: The Gathering', 'Shadowrun', 'Cthulhu-mítosz', 'Conan, a barbár', 'Elric', 'Amber', 'Malazai bukottak könyve', 'Fekete torony', 'Sárkánydárda']
  });

  // 30. jat_2000es_film
  applyBoost('jat_2000es_film', {
    2: ['A Gyűrűk Ura: A Gyűrű Szövetsége', 'A sötét lovag', 'Gladiátor', 'Avatar', 'A Karib-tenger kalózai', 'Shrek', 'Némó nyomában', 'A Hihetetlen család', 'WALL-E', 'Fel!'],
    3: ['Becstelen brigantyk', 'Nem vénnek való vidék', 'Vérző olaj', 'A tégla', 'A zongorista', 'Egy csodálatos elme', 'Csodás álmok', 'Millió dolláros bébi', 'Gettómilliomos', 'A bombák földjén'],
    4: ['Donnie Darko', 'Mementó', 'A tökéletes trükk', 'Batman: Kezdődik', 'Vasember', 'Casino Royale', 'A Bourne-rejtély', 'Kill Bill', 'Sin City', '300', 'V mint vérbosszú'],
    5: ['Oldboy', 'Chihiro Szellemországban', 'A vándorló palota', 'Lecsó', 'Szörny Rt.', 'Jégkorszak', 'Madagaszkár', 'Kung Fu Panda', 'A faun labirintusa', 'Isten városa', 'Amélie csodálatos élete'],
    6: ['Mások élete', 'Az örök elme ragyogása', 'Keresd a nőt', 'Borat', 'Másnaposok', 'Superbad', 'Csajok, pasik', 'Igazából szerelem', 'Bridget Jones naplója', 'Büszkeség és balítélet', 'Az ördög Pradát visel'],
    7: ['Alkonyat', 'Harry Potter és a bölcsek köve', 'Pókember', 'X-Men', 'Transformers', 'Éjszaka a múzeumban', 'A nemzet aranya', 'A Da Vinci-kód', 'Angyalok és démonok', 'Sherlock Holmes 2009', 'A király visszatér', 'A két torony', 'Sweeney Todd', 'Nagy Hal', 'Ollókezű 2000', 'Különvélemény', 'Kapj el, ha tudsz', 'Terminál', 'A szigeten', 'München', 'Zodiákus', 'Benjamin Button', 'Harc a földért', 'District 9', 'Hold', 'Cloverfield', 'I Am Legend', '28 nappal később', 'Fűrész', 'Kör', 'A Grudge', 'Paranormális tevékenység', 'Juno', 'Kicsi Miss Sunshine', 'A közösségi háló előd']
  });

  // 31. hu_furdovaros
  applyBoost('hu_furdovaros', {
    2: ['Hévíz', 'Hajdúszoboszló', 'Bük', 'Sárvár', 'Zalakaros', 'Gyula', 'Harkány', 'Egerszalók', 'Demjén', 'Miskolctapolca'],
    3: ['Mezőkövesd', 'Eger', 'Debrecen', 'Szeged', 'Makó', 'Orosháza', 'Cserkeszőlő', 'Berekfürdő', 'Kehidakustány', 'Lenti', 'Igal', 'Szeleste'],
    4: ['Pápa', 'Komárom', 'Tata', 'Tiszakécske', 'Kiskunmajsa', 'Kiskőrös', 'Szentes', 'Gyomaendrőd', 'Szarvas', 'Karcag', 'Mezőtúr', 'Tiszafüred'],
    5: ['Kisvárda', 'Vásárosnamény', 'Nyíregyháza', 'Mátészalka', 'Hajdúnánás', 'Balmazújváros', 'Hajdúböszörmény', 'Püspökladány', 'Berettyóújfalu', 'Szolnok', 'Martfű', 'Cegléd'],
    6: ['Ráckeve', 'Leányfalu', 'Visegrád', 'Gárdony', 'Velence', 'Székesfehérvár', 'Kaposvár', 'Szigetvár', 'Siklós', 'Tamási', 'Dombóvár', 'Celldömölk', 'Balf', 'Hegykő', 'Mosonmagyaróvár'],
    7: ['Kapuvár', 'Csorna', 'Sümeg', 'Tapolca', 'Nagykanizsa', 'Zalaegerszeg', 'Csisztapuszta', 'Mesteri', 'Bőszénfa', 'Sárospatak', 'Bogács', 'Tiszalök', 'Tokaj', 'Sárbogárd', 'Szekszárd', 'Baja', 'Kalocsa', 'Kunszentmárton', 'Békéscsaba', 'Békés', 'Szeghalom', 'Tóalmás', 'Abádszalók', 'Poroszló', 'Csongrád', 'Algyő', 'Hódmezővásárhely', 'Római-part', 'Csillaghegy', 'Pesterzsébet', 'Budapest', 'Siófok', 'Balatonfüred', 'Balatonalmádi', 'Keszthely', 'Fonyód', 'Badacsony']
  });

  // 32. alt_labda_nelkul_sport
  applyBoost('alt_labda_nelkul_sport', {
    2: ['Úszás', 'Atlétika', 'Torna', 'Kerékpározás', 'Evezés', 'Kajak-kenu', 'Vívás', 'Birkózás', 'Cselgáncs', 'Ökölvívás', 'Taekwondo', 'Karate'],
    3: ['Súlyemelés', 'Íjászat', 'Sportlövészet', 'Triatlon', 'Öttusa', 'Lovaglás', 'Vitorlázás', 'Szörfözés', 'Sportmászás', 'Gördeszka', 'Break', 'Szinkronúszás'],
    4: ['Műugrás', 'Nyíltvízi úszás', 'Kardvívás', 'Tőrvívás', 'Párbajtőrvívás', 'Kötöttfogású birkózás', 'Szabadfogású birkózás', 'Futás', 'Maraton', 'Gyaloglás', 'Gátfutás', 'Akadályfutás', 'Váltófutás'],
    5: ['Távolugrás', 'Hármasugrás', 'Magasugrás', 'Rúdugrás', 'Súlylökés', 'Diszkoszvetés', 'Kalapácsvetés', 'Gerelyhajítás', 'Tízpróba', 'Hétpróba', 'Talajtorna', 'Lólengés', 'Gyűrű', 'Ugrás torna', 'Korlát', 'Nyújtó', 'Felemás korlát', 'Gerenda', 'Ritmikus gimnasztika', 'Trambulin'],
    6: ['Pályakerékpár', 'Országúti kerékpár', 'Hegyikerékpár', 'BMX', 'Kajak egyes', 'Kenu egyes', 'Egypárevezős', 'Kormányos nélküli négyes', 'Nyolcas evezés', 'Díjlovaglás', 'Díjugratás', 'Lovastusa', 'Kitesurf', 'Laser vitorlás', '49er'],
    7: ['Alpesi sí', 'Sífutás', 'Síugrás', 'Északi összetett', 'Biatlon', 'Snowboard', 'Szabadstílusú sí', 'Műkorcsolya', 'Gyorskorcsolya', 'Rövidpályás gyorskorcsolya', 'Bob', 'Szánkó', 'Szkeleton', 'Curling', 'Sílövészet', 'Műlesiklás', 'Lesiklás', 'Szuper-G', 'Óriás-műlesiklás', 'Jégtánc', 'Páros műkorcsolya', 'Gyorsúszás', 'Hátúszás', 'Mellúszás', 'Pillangóúszás', 'Vegyesúszás', 'Légpuska', 'Légpisztoly', 'Koronglövészet', 'Skeet', 'Trap', 'Gyorstüzelő pisztoly']
  });

  // 33. hu_ital_asvanyviz
  applyBoost('hu_ital_asvanyviz', {
    2: ['Szentkirályi', 'Theodora', 'Mizse', 'Naturaqua', 'Balfi', 'Apenta', 'Márka', 'Traubisoda', 'Bambi', 'Unicum', 'Pálinka', 'Törley'],
    3: ['Dreher', 'Borsodi', 'Soproni', 'Arany Ászok', 'Kőbányai', 'Pécsi sör', 'Csíki sör', 'Rizmajer', 'Mad Scientist', 'Horizont', 'First Craft Beer', 'Fehér Nyúl'],
    4: ['Tokaji aszú', 'Furmint', 'Hárslevelű', 'Egri bikavér', 'Kékfrankos', 'Kadarka', 'Olaszrizling', 'Rajnai rizling', 'Szürkebarát', 'Irsai Olivér', 'Cserszegi fűszeres', 'Juhfark', 'Ezerjó', 'Kéknyelű'],
    5: ['Szamorodni', 'Csókaszőlő', 'Zéta', 'Kabar', 'Kövérszőlő', 'Leányka', 'Királyleányka', 'Zenit', 'Zengő', 'Tramini', 'Muskotály', 'Sárgamuskotály', 'Ottonel muskotály', 'Portugieser', 'Zweigelt'],
    6: ['Hungaria pezsgő', 'BB pezsgő', 'Kreinbacher', 'Sauska', 'Gere Attila', 'Bock', 'Vylyan', 'Takler', 'Heimann', 'Jammertal', 'St. Andrea', 'Thummerer', 'Bolyki', 'Kovács Nimród', 'Disznókő'],
    7: ['Fütyülős', 'Hubertus', 'Rézangyal', 'Agárdi pálinka', 'Békési pálinka', 'Szicsek', 'Zwack Vilmos', 'Kecső', 'St. Hubertus', 'Unicum Szilva', 'Unicum Riserva', 'Unicum Barista', 'Sárkány', 'Zarándok', 'Szent András', 'Monyo', 'Reketye', 'Zip’s', 'Hedon', 'Kapolcs', 'Pannonhalmi apátsági sör', 'Kőszegi sör', 'Vaskakas sör', 'Fóti sör', 'Tóalmási ásványvíz', 'Fonyódi ásványvíz', 'Kékkúti', 'Kálvária', 'Parádi víz', 'Salvator víz', 'Mira víz', 'Hunyadi János víz', 'Ferenc József víz', 'Visegrádi ásványvíz', 'Pannon-Aqua', 'Averna magyar', 'Sió üdítő', 'Hohes C magyar', 'Rauch', 'Topjoy', 'Cappy magyar', 'Hell Energy', 'XIXO', 'Watt', 'Bomba', 'Adrenalin']
  });

  // 34. hu_focista
  applyBoost('hu_focista', {
    2: ['Puskás Ferenc', 'Szoboszlai Dominik', 'Hidegkuti Nándor', 'Kocsis Sándor', 'Czibor Zoltán', 'Bozsik József', 'Grosics Gyula', 'Albert Flórián', 'Détári Lajos', 'Király Gábor', 'Gera Zoltán', 'Dzsudzsák Balázs'],
    3: ['Kubala László', 'Tichy Lajos', 'Farkas János', 'Bene Ferenc', 'Fazekas László', 'Nyilasi Tibor', 'Törőcsik András', 'Kiprich József', 'Esterházy Márton', 'Sallai Roland', 'Gulácsi Péter', 'Orbán Willi', 'Kerkez Milos', 'Schäfer András'],
    4: ['Dibusz Dénes', 'Nagy Ádám', 'Varga Barnabás', 'Szalai Ádám', 'Szalai Attila', 'Fiola Attila', 'Botka Endre', 'Loic Nego', 'Kleinheisler László', 'Kalmár Zsolt', 'Bolla Bendegúz', 'Ádám Martin', 'Csoboth Kevin', 'Gazdag Dániel'],
    5: ['Juhász Roland', 'Bogdán Ádám', 'Elek Ákos', 'Priskin Tamás', 'Böde Dániel', 'Nikolics Nemanja', 'Lovrencsics Gergő', 'Lang Ádám', 'Kádár Tamás', 'Korcsmár Zsolt', 'Hajnal Tamás', 'Huszti Szabolcs', 'Lisztes Krisztián', 'Fehér Miklós'],
    6: ['Sebes Gusztáv', 'Baróti Lajos', 'Mészöly Kálmán', 'Mezey György', 'Bicskei Bertalan', 'Bozsik Péter', 'Egervári Sándor', 'Pintér Attila', 'Dárdai Pál', 'Bernd Storck', 'Marco Rossi', 'Lothar Matthäus', 'Erwin Koeman', 'Sisa Tibor'],
    7: ['Lóránt Gyula', 'Buzánszky Jenő', 'Zakariás József', 'Lantos Mihály', 'Budai László', 'Sándor Károly', 'Mészöly Kálmán edző', 'Göröcs János', 'Rákosi Gyula', 'Novák Dezső', 'Máté János', 'Kű Lajos', 'Várady Béla', 'Pölöskei Gábor', 'Róth Antal', 'Nagy Antal', 'Garaba József', 'Sallai Sándor', 'Disztl Péter', 'Bognár György', 'Vincze István', 'Kovács Kálmán', 'Kiprich', 'Sallói István', 'Sallói Dániel', 'Urbán Flórián', 'Hrutka János', 'Sebők Vilmos', 'Dragóner Attila', 'Korsós György', 'Torghelle Sándor', 'Szabics Imre', 'Rudolf Gergely', 'Koman Vladimir', 'Tőzsér Dániel', 'Pátkai Máté', 'Vida Máté', 'Nagy Zsolt', 'Styles Callum', 'Balogh Botond', 'Dárdai Márton', 'Dárdai Palkó', 'Dárdai Bence', 'Lisztes Krisztián jr', 'Tóth Alex', 'Vancsa Zalán', 'Gruber Zsombor']
  });

  // 35. hu_fesztival_rendezveny
  applyBoost('hu_fesztival_rendezveny', {
    2: ['Sziget Fesztivál', 'Balaton Sound', 'VOLT Fesztivál', 'Strand Fesztivál', 'Campus Fesztivál', 'EFOTT', 'SZIN', 'Művészetek Völgye', 'Busójárás', 'Debreceni Virágkarnevál'],
    3: ['FEZEN', 'Fishing on Orfű', 'Bánkitó Fesztivál', 'Kolorádó Fesztivál', 'Ozora Fesztivál', 'Samsara', 'B.my.Lake', 'Paloznaki Jazzpiknik', 'VeszprémFest', 'Utcazene Fesztivál Veszprém'],
    4: ['Szegedi Szabadtéri Játékok', 'Budapesti Tavaszi Fesztivál', 'CAFe Budapest', 'Bartók Plusz Operafesztivál', 'Miskolci Kocsonyafesztivál', 'Csabai Kolbászfesztivál', 'Bajai Halfőző Fesztivál', 'Makói Hagymafesztivál', 'Badacsonyi Borhetek', 'Egri Bikavér Ünnepe'],
    5: ['Budapesti Borfesztivál', 'Rosalia', 'Belvárosi Sörfesztivál', 'Főzdefeszt', 'Budapest Beer Week', 'Gourmet Fesztivál', 'Magyar Pálinka Ünnepe', 'Szüreti Fesztivál Tokaj', 'Villányi Vörösbor Fesztivál', 'Szekszárdi Szüreti Napok'],
    6: ['Kapolcsi Művészetek Völgye', 'Ördögkatlan Fesztivál', 'Pécsi POSZT', 'CineFest Miskolc', 'Titanic Filmfesztivál', 'Budapest Design Week', 'Budapesti Nemzetközi Könyvfesztivál', 'Ünnepi Könyvhét', 'Múzeumok Éjszakája', 'Kutatók Éjszakája', 'Lurdy Gaming', 'PlayIT', 'MondoCon', 'Comic Con Budapest'],
    7: ['Hungaroring Magyar Nagydíj', 'Balaton-átúszás', 'Kékszalag vitorlásverseny', 'Tiszai Halászléfőző Fesztivál', 'Hortobágyi Hídivásár', 'Püspökladányi Fesztivál', 'Gyulai Várjátékok', 'Kőszegi Ostromnapok', 'Savaria Történelmi Karnevál', 'Visegrádi Palotajátékok', 'Szentendrei Nyár', 'Esztergomi Ünnepi Játékok', 'Hollókői Húsvéti Fesztivál', 'Mezőkövesdi Matyó Fesztivál', 'Kalocsai Paprikafesztivál', 'Szegedi Paprikafesztivál', 'Karcagi Birkafőző Fesztivál', 'Tiszafüredi Halasnapok', 'Abádszalóki Nyár', 'Zamárdi Strand', 'Siófoki Halászlé Fesztivál', 'Fonyódi Kolbászfesztivál', 'KeszthelyFest', 'Tapolcai Pisztrángfesztivál', 'Pannonhalmi Levendulanapok', 'Tihanyi Levendulafesztivál', 'Gerecse 50', 'Bükk Maraton', 'Mátra 115', 'Országos Kéktúra napja', 'Budapest Marathon', 'Wizz Air Félmaraton', 'Vivicittá']
  });

  // 36. hu_autopalya_jarat
  applyBoost('hu_autopalya_jarat', {
    2: ['M0', 'M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7', 'M8', 'M30', 'M31', 'M35', 'M43', 'M44', 'M60', 'M70', 'M85', 'M86'],
    3: ['M15', 'M19', 'M25', 'M34', 'M49', 'M51', 'M76', 'M83', '1-es főút', '2-es főút', '3-as főút', '4-es főút', '5-ös főút', '6-os főút', '7-es főút', '8-as főút'],
    4: ['10-es főút', '11-es főút', '21-es főút', '31-es főút', '33-as főút', '37-es főút', '44-es főút', '47-es főút', '51-es főút', '55-ös főút', '61-es főút', '66-os főút', '67-es főút', '71-es főút', '76-os főút', '81-es főút', '82-es főút', '83-as főút', '84-es főút', '85-ös főút', '86-os főút'],
    5: ['4-es villamos', '6-os villamos', '1-es villamos', '2-es villamos', '14-es villamos', '17-es villamos', '19-es villamos', '24-es villamos', '28-as villamos', '37-es villamos', '41-es villamos', '47-es villamos', '49-es villamos', '50-es villamos', '56-os villamos', '61-es villamos', '69-es villamos'],
    6: ['M1 metró', 'M2 metró', 'M3 metró', 'M4 metró', 'H5 HÉV', 'H6 HÉV', 'H7 HÉV', 'H8 HÉV', 'H9 HÉV', '100E busz', '200E busz', '7-es busz', '9-es busz', '16-os busz', '20E busz', '30-as busz', '85-ös busz', '99-es busz', '105-ös busz', '133E busz'],
    7: ['70-es troli', '72-es troli', '73-as troli', '74-es troli', '75-ös troli', '76-os troli', '77-es troli', '78-as troli', '79-es troli', '80-as troli', '81-es troli', '82-es troli', '83-as troli', '901-es éjszakai', '907-es éjszakai', '908-as éjszakai', '914-es éjszakai', '950-es éjszakai', '973-as éjszakai', '979-es éjszakai', '990-es éjszakai', '5-ös busz', '8E busz', '11-es busz', '15-ös busz', '26-os busz', '27-es busz', '29-es busz', '32-es busz', '34-es busz', '39-es busz', '45-ös busz', '46-os busz', '53-as busz', '66-os busz', '68-as busz', '86-os busz', '91-es busz', '95-ös busz', '106-os busz', '107-es busz', '108E busz', '110-es busz', '112-es busz', '114-es busz', '115-ös busz', '120-as busz', '121-es busz', '123-as busz', '134-es busz', '136-os busz', '141-es busz', '148-as busz', '151-es busz', '153-as busz', '154-es busz', '155-ös busz', '156-os busz', '160-as busz', '161-es busz', '168E busz', '173-as busz', '178-as busz', '181-es busz', '182-es busz', '184-es busz', '193E busz', '194-es busz', '196-os busz', '198-as busz', '213-as busz', '214-es busz', '217-es busz', '224-es busz', '231-es busz', '250-es busz', '260-as busz', '276E busz', '281-es busz', '296-os busz']
  });

  // 37. jat_80as_film
  applyBoost('jat_80as_film', {
    2: ['Vissza a jövőbe', 'A Birodalom visszavág', 'A Jedi visszatér', 'Az elveszett frigyláda fosztogatói', 'E.T.', 'Ragyogás', 'Szellemirtók', 'Drágán add az életed', 'Terminátor', 'Szárnyas fejvadász'],
    3: ['A bolygó neve: Halál', 'A sebhelyesarcú', 'Top Gun', 'Karate kölyök', 'Rocky III', 'Rocky IV', 'Rambo', 'Vissza a jövőbe II', 'Indiana Jones és az utolsó kereszteslovag', 'Indiana Jones és a végzet temploma'],
    4: ['Dirty Dancing', 'Flashdance', 'Footloose', 'Ferris Bueller', 'Nulladik óra', 'Stand by Me', 'The Goonies', 'Szörnyecskék', 'Poltergeist', 'Rémálom az Elm utcában', 'Péntek 13', 'Predator'],
    5: ['Beverly Hills-i zsaru', 'Halálos fegyver', 'Robotzsaru', 'Akira', 'Totoro', 'Kiki a boszorkányfutár', 'Amadeus', 'A szakasz', 'Acéllövedék', 'Apokalipszis most', 'Kék bársony', 'Esőember'],
    6: ['Holt költők társasága', 'Mikor Harry találkozott Sallyvel', 'Herceg menyasszonya', 'A nagy kékség', 'Cinema Paradiso', 'Beetlejuice', 'Batman 1989', 'A légy', 'A dolog', 'Videodrome', 'Brazil', 'Labyrinth'],
    7: ['The NeverEnding Story', 'Willow', 'Conan, a barbár', 'Mad Max 2', 'Highlander', 'Big', 'Splash', 'Tootsie', 'Caddyshack', 'Airplane!', 'Csupasz pisztoly', 'Rendőrakadémia', 'Űrgolyhók', 'Egy hal neve: Wanda', 'A király ember', 'Gandhi', 'Tűzszekerek', 'Bíborszín', 'Távol Afrikától', 'Volt egyszer egy Amerika', 'Raging Bull', 'Keresztapa III előd', 'Wall Street', 'Veszélyes viszonyok', 'Az utolsó császár', 'Paris, Texas', 'Das Boot', 'Ran', 'Come and See', 'Birodalom', 'Nausicaä', 'Laputa', 'Szentjánosbogarak sírja']
  });

  // 38. hu_hazai_marka
  applyBoost('hu_hazai_marka', {
    2: ['MOL', 'OTP', 'Richter Gedeon', 'Pick', 'Zwack', 'Pöttyös', 'Túró Rudi', 'Univer', 'Hell Energy', 'Nanushka', 'Herend', 'Zsolnay'],
    3: ['Ikarus', 'Rába', 'Videoton', 'Orion', 'Tungsram', 'Ganz', 'MÁV', 'BKK', 'Wizz Air', 'Magyar Telekom', '4iG', 'Graphisoft'],
    4: ['Prezi', 'Ustream', 'LogMeIn', 'Tresorit', 'Shapr3D', 'AImotive', 'Balabit', 'Seon', 'MVM', 'Opus', 'Egis', 'Béres'],
    5: ['Szerencsi', 'Stühmer', 'Szamos', 'Bonbonetti', 'Cerbona', 'Mogyi', 'Abonett', 'Chio', 'Szentkirályi', 'Mizse', 'Theodora', 'Márka', 'Bambi', 'Traubisoda'],
    6: ['Heavy Tools', 'Budmil', 'Devergo', 'Retro Jeans', 'Mayo Chix', 'Sugarbird', 'Tisza Cipő', 'Aeron', 'Abodi', 'Use Unused', 'Nubu', 'Szarvas', 'Hajdu', 'Lehel', 'Csepel'],
    7: ['Hollóháza', 'Ajka Kristály', 'Pannónia', 'Danuvia', 'Vörös Csillag', 'FÉG', 'MOM', 'EMG', 'Beloiannisz', 'Főtaxi', 'Volánbusz', 'Bortársaság', 'Kifli', 'NetPincér', 'Foodora magyar', 'Teletál', 'Interfood', 'Cityfood', 'Don Pepe', 'Bellozzo', 'Zing Burger', 'Bamba Marha', 'Simon’s Burger', 'Padthai', 'Fellini', 'Állatkert', 'Libri', 'Líra', 'Helia-D', 'Ilcsi', 'Caola', 'Baba', 'Wu2', 'Bánfi', 'Floriol', 'Vénusz', 'Globus', 'Rege', 'Alföldi Tej', 'Sole-Mizo', 'Nádudvari', 'Cserpes', 'Tolnatej', 'Kőröstej', 'Gárdonyi', 'Herbária', 'Mecsek', 'Törley', 'Hungaria', 'BB', 'Garamvári', 'Kreinbacher', 'Sauska', 'Gere', 'Bock']
  });

  // 39. jat_animacios_film
  applyBoost('jat_animacios_film', {
    2: ['Shrek', 'Jégkorszak', 'Madagaszkár', 'Kung Fu Panda', 'Így neveld a sárkányodat', 'Gru', 'Minyonok', 'Énekelj!', 'A kis kedvencek titkos élete', 'A Lego-kaland'],
    3: ['Pókember: Irány a Pókverzum!', 'Pókember: A Pókverzumon át', 'A Mitchellék a gépek ellen', 'A tengeri szörny', 'Vad robot', 'Kötél', 'Kubo', 'Coraline', 'Halott menyasszony', 'Karácsonyi lidércnyomás', 'Csibefutam', 'Wallace és Gromit'],
    4: ['Szuper haver', 'Spirit', 'Egyiptom hercege', 'Irány Eldorádó', 'Sinbad', 'Megamind', 'Szörnyek az űrlények ellen', 'Turbo', 'Trollok', 'Bébi úr', 'A rosszfiúk', 'Csizmás, a kandúr'],
    5: ['Chihiro Szellemországban', 'A vándorló palota', 'Totoro', 'A vadon hercegnője', 'Kiki a boszorkányfutár', 'Ponyo', 'A szél támad', 'A fiú és a gém', 'A neved', 'Időjárás lánya', 'Suzume', 'Szentjánosbogarak sírja', 'Akira', 'Páncélba zárt szellem'],
    6: ['Rango', 'Anastasia', 'Titan A.E.', 'A dínók kora', 'Balto', 'Egérmese', 'Charlie: Minden kutya a mennybe jut', 'Suli-buli', 'Hotel Transylvania', 'Derült égből fasírt', 'Nagyon vadon', 'Vigyázz, kész, szörf!'],
    7: ['Klaus', 'Wolfwalkers', 'Song of the Sea', 'A kells-i titok', 'Persepolis', 'Keringő Bashirral', 'Triplettek Belleville-ből', 'Az illuzionista', 'Ernest és Celestine', 'Életem cukkiniként', 'Flee', 'A kenyérkereső', 'Del Toro: Pinokkió', 'Guillermo del Toro', 'Fantastic Mr. Fox', 'Kutyák szigete', 'Kék őszibarack', 'Horton', 'Rio', 'Ferdinánd', 'Spies in Disguise', 'A csodapark', 'Bájos', 'Éjszaka a farmon', 'Kis herceg 2015', 'A csillag', 'Nimona', 'Leo', 'Orion és a sötétség', 'Kensuke királysága', 'Flow']
  });

  // 40. kviz_hires_festmeny
  applyBoost('kviz_hires_festmeny', {
    2: ['Mona Lisa', 'Csillagos éj', 'A sikoly', 'Az utolsó vacsora', 'Guernica', 'Éjjeli őrjárat', 'Gyöngy fülbevalós lány', 'Vénusz születése', 'A nagy hullám', 'Az emlékezet állandósága'],
    3: ['Ádám teremtése', 'Athéni iskola', 'Napraforgók', 'Vízililiomok', 'Impresszió, a felkelő nap', 'Majális', 'Magányos cédrus', 'Ásító inas', 'A csók', 'Amerikai gótika', 'Éjszakai baglyok', 'A szív szava'],
    4: ['Dávid szobor', 'Pietà', 'Gondolkodó', 'Milói Vénusz', 'Szamothrakéi Niké', 'Diszkobolosz', 'Laokoón-csoport', 'Kőszáli kecske', 'Sírkövek', 'A szabadság vezeti a népet', 'Medúza tutaja', 'Vándor a ködtenger felett'],
    5: ['Kert a földi gyönyörökből', 'Arnolfini házaspár', 'Meninas', 'Las Meninas', 'Vénusz tükörrel', 'A csavargó', 'Bábel tornya', 'Vadászok a hóban', 'Parasztlakodalom', 'Tavaszi szellő', 'Tavasz Botticelli', 'Judith'],
    6: ['Kávézóterasz éjjel', 'Csillagos éj a Rhône felett', 'Hálószoba Arles-ban', 'Íriszek', 'Alvó cigánylány', 'Az álom', 'A piros szoba', 'A tánc', 'Les Demoiselles d’Avignon', 'Az öreg gitáros', 'Kék korszak', 'Három zenész'],
    7: ['Golconda', 'Az ember fia', 'Ez nem egy pipa', 'A szerelmesek', 'Kereszt az időben', 'Kompozíció VIII', 'Fekete négyzet', 'Kék pólusok', 'No. 5', 'Campbell leveskonzerv', 'Marilyn diptichon', 'Színtér', 'Christina világa', 'Szemlélődés', 'Bál a Moulin de la Galette-ben', 'Ebéd a fűben', 'Olympia', 'Bár a Folies-Bergère-ben', 'Vasárnap délután a Grande Jatte-szigeten', 'Sárga Krisztus', 'Honnan jövünk? Kik vagyunk? Hová megyünk?', 'Önarckép tüskés nyaklánccal', 'A két Frida', 'Honfoglalás Feszty', 'Krisztus Pilátus előtt', 'Ecce Homo', 'Golgota', 'Siralomház', 'Zarándoklat a cédrusokhoz', 'Öreg halász', 'Balatoni szél', 'Madonna gyermekkel']
  });

  // 41. hu_muemlek
  applyBoost('hu_muemlek', {
    2: ['Parlament', 'Budai Vár', 'Halászbástya', 'Mátyás-templom', 'Citadella', 'Lánchíd', 'Hősök tere', 'Vajdahunyad vára', 'Egri vár', 'Visegrádi fellegvár'],
    3: ['Pannonhalmi Főapátság', 'Tihanyi Apátság', 'Hollókő ófalu', 'Esztergomi bazilika', 'Szent István-bazilika', 'Dohány utcai zsinagóga', 'Pécsi ókeresztény sírkamrák', 'Gyulai vár', 'Siklósi vár', 'Szigetvári vár'],
    4: ['Sümegi vár', 'Boldogkői vár', 'Füzéri vár', 'Regéci vár', 'Siroki vár', 'Diósgyőri vár', 'Cseszneki vár', 'Sárvári vár', 'Kőszegi Jurisics-vár', 'Tatai vár', 'Eszterháza Fertőd', 'Gödöllői Grassalkovich-kastély'],
    5: ['Festetics-kastély Keszthely', 'Brunszvik-kastély Martonvásár', 'Almásy-kastély Gyula', 'Nádasdy-kastély Nádasdladány', 'Károlyi-kastély Fehérvárcsurgó', 'Széchenyi-kastély Nagycenk', 'Bory-vár', 'Andrássy-kastély Tiszadob', 'Wenckheim-kastély Szabadkígyós', 'Edelényi L’Huillier–Coburg-kastély'],
    6: ['Jáki templom', 'Lébényi templom', 'Zsámbéki romtemplom', 'Bélapátfalvai apátság', 'Zirci apátság', 'Bakonybéli apátság', 'Máriagyűdi kegytemplom', 'Máriapócsi kegytemplom', 'Szegedi Dóm', 'Pécsi székesegyház', 'Egri minaret', 'Pécsi dzsámi'],
    7: ['Tűztorony Sopron', 'Hősök kapuja Szeged', 'Víztorony Szeged', 'Víztorony Margitsziget', 'Cella Septichora', 'Római amfiteátrum Aquincum', 'Gorsium', 'Savaria', 'Scarbantia', 'Budaörsi Kőhegy', 'Vác diadalív', 'Kőkapu', 'Aggteleki-karszt', 'Hortobágyi Kilenclyukú híd', 'Csárda Hortobágy', 'Műcsarnok', 'Operaház', 'Zeneakadémia', 'Vigadó', 'New York-palota', 'Gresham-palota', 'Iparművészeti Múzeum', 'Szépművészeti Múzeum', 'Nemzeti Múzeum', 'Kossuth tér', 'Sándor-palota', 'Karmelita kolostor', 'Feszty-körkép', 'Ópusztaszer', 'Mohácsi emlékhely', 'Pákozdi obeliszk', 'Kossuth-mauzóleum', 'Batthyány-mauzóleum', 'Deák-mauzóleum', 'Kerepesi temető']
  });

  // 42. kviz_nobel_tudomany
  applyBoost('kviz_nobel_tudomany', {
    2: ['Albert Einstein', 'Marie Curie', 'Richard Feynman', 'Niels Bohr', 'Werner Heisenberg', 'Erwin Schrödinger', 'Max Planck', 'James Watson', 'Francis Crick', 'Karikó Katalin'],
    3: ['Drew Weissman', 'Krausz Ferenc', 'Szent-Györgyi Albert', 'Oláh György', 'Wigner Jenő', 'Gábor Dénes', 'Hevesy György', 'Harsányi János', 'Herskó Ferenc', 'Lénárd Fülöp', 'Bárány Róbert', 'Békésy György'],
    4: ['Peter Higgs', 'Stephen Hawking', 'Roger Penrose', 'Andrea Ghez', 'Reinhard Genzel', 'Kip Thorne', 'Rainer Weiss', 'Barry Barish', 'Enrico Fermi', 'Paul Dirac', 'Wolfgang Pauli', 'Louis de Broglie', 'Robert Millikan', 'Arthur Compton'],
    5: ['Wilhelm Röntgen', 'Hendrik Lorentz', 'Pieter Zeeman', 'Henri Becquerel', 'Pierre Curie', 'J. J. Thomson', 'Ernest Rutherford', 'Guglielmo Marconi', 'Max von Laue', 'William Bragg', 'Gustav Hertz', 'James Franck', 'C. V. Raman', 'Carl Anderson'],
    6: ['Linus Pauling', 'Dorothy Hodgkin', 'Rosalind Franklin', 'Frederick Sanger', 'Kary Mullis', 'Jennifer Doudna', 'Emmanuelle Charpentier', 'Ahmed Zewail', 'Roger Tsien', 'Martin Chalfie', 'Osamu Shimomura', 'Ada Yonath', 'Venkatraman Ramakrishnan', 'Thomas Steitz'],
    7: ['Alexander Fleming', 'Howard Florey', 'Ernst Chain', 'Ivan Pavlov', 'Robert Koch', 'Camillo Golgi', 'Santiago Ramón y Cajal', 'Karl Landsteiner', 'Frederick Banting', 'John Macleod', 'Otto Warburg', 'Hans Krebs', 'Barbara McClintock', 'Rita Levi-Montalcini', 'Tu Youyou', 'Shinya Yamanaka', 'John Gurdon', 'Yoshinori Ohsumi', 'Tasuku Honjo', 'James Allison', 'Svante Pääbo', 'Victor Ambros', 'Gary Ruvkun', 'John Hopfield', 'Geoffrey Hinton', 'David Baker', 'Demis Hassabis', 'John Jumper', 'Alain Aspect', 'John Clauser', 'Anton Zeilinger', 'Pierre Agostini', 'Anne L’Huillier']
  });

  // 43. hu_cukraszda_pekaru
  applyBoost('hu_cukraszda_pekaru', {
    2: ['Kakaós csiga', 'Pogácsa', 'Túrós batyu', 'Kifli', 'Zsemle', 'Kalács', 'Bejgli', 'Rétes', 'Palacsinta', 'Fánk', 'Kürtőskalács', 'Lángos'],
    3: ['Tepertős pogácsa', 'Sajtos pogácsa', 'Krumplis pogácsa', 'Medvehagymás pogácsa', 'Töpörtyűs pogácsa', 'Vajas kifli', 'Tejes kifli', 'Sós kifli', 'Magvas zsemle', 'Császárzsemle', 'Fonott kalács', 'Foszlós kalács', 'Briós', 'Bukta'],
    4: ['Lekváros bukta', 'Túrós bukta', 'Diós bukta', 'Mákos bejgli', 'Diós bejgli', 'Gesztenyés bejgli', 'Zserbó', 'Isler', 'Linzer', 'Mézeskalács', 'Kuglóf', 'Pozsonyi kifli', 'Hókifli', 'Kókuszgolyó', 'Kókuszkocka'],
    5: ['Dobos torta', 'Eszterházy torta', 'Rákóczi túrós', 'Somlói galuska', 'Krémes', 'Francia krémes', 'Házi krémes', 'Rigó Jancsi', 'Puncsszelet', 'Mignon', 'Lúdláb', 'Sacher-torta', 'Oroszkrém torta', 'Feketeerdő torta', 'Képviselőfánk', 'Ekler fánk'],
    6: ['Csörögefánk', 'Szalagos fánk', 'Túrófánk', 'Aranygaluska', 'Máglyarakás', 'Mákos guba', 'Diós guba', 'Túrógombóc', 'Szilvás gombóc', 'Barackos gombóc', 'Dödölle', 'Gánica', 'Tócsni', 'Lapcsánka', 'Sajtos rúd', 'Sós perec', 'Bajor perec'],
    7: ['Vaníliás csiga', 'Fahéjas csiga', 'Diós csiga', 'Mákos csiga', 'Pizzás csiga', 'Sonkás-sajtos croissant', 'Csokis croissant', 'Vajas croissant', 'Pain au chocolat', 'Kovászos kenyér', 'Fehér kenyér', 'Félbarna kenyér', 'Rozskenyér', 'Teljes kiőrlésű kenyér', 'Tönkölybúza kenyér', 'Burgonyás kenyér', 'Magvas kenyér', 'Ciabatta', 'Baguette', 'Focaccia', 'Pita', 'Naan', 'Tortilla', 'Lángosburger', 'Töki pompos', 'Langalló', 'Kenyérlángos', 'Kapros-túrós lepény', 'Szilvás lepény', 'Almás pite', 'Meggyes pite', 'Túrós pite', 'Körtés pite', 'Habroló', 'Tölcsér', 'Piskótatekercs', 'Babapiskóta', 'Mézes krémes', 'Hatlapos', 'Zizi', 'Sajtos tallér', 'Néró', 'Vaníliás karika', 'Győri édes', 'Pilóta keksz']
  });

  // 44. jat_vilag_fesztival
  applyBoost('jat_vilag_fesztival', {
    2: ['Coachella', 'Glastonbury', 'Tomorrowland', 'Lollapalooza', 'Rock am Ring', 'Reading', 'Leeds', 'Sziget', 'Burning Man', 'Oktoberfest'],
    3: ['Rio de Janeiró-i karnevál', 'Velencei karnevál', 'Mardi Gras', 'La Tomatina', 'Holi', 'Diwali', 'San Fermín', 'Szapporói Hófesztivál', 'Cannes-i filmfesztivál', 'Velencei filmfesztivál', 'Berlinale', 'Sundance'],
    4: ['Bonnaroo', 'Ultra Music Festival', 'EDC Las Vegas', 'Austin City Limits', 'Governors Ball', 'Rolling Loud', 'Primavera Sound', 'Sonar', 'Roskilde', 'Wacken Open Air', 'Download Festival', 'Hellfest'],
    5: ['Montreux Jazz Festival', 'Newport Folk Festival', 'Salzburgi Ünnepi Játékok', 'Bayreuthi Ünnepi Játékok', 'Edinburgh Festival Fringe', 'BBC Proms', 'Eurovíziós Dalfesztivál', 'Sanremo', 'Melodifestivalen', 'Fuji Rock', 'Summer Sonic'],
    6: ['Exit Festival', 'Balaton Sound', 'VOLT', 'Untold', 'Electric Castle', 'Colours of Ostrava', 'Pohoda', 'Rock Werchter', 'Pukkelpop', 'Lowlands', 'Pinkpop', 'Hurricane', 'Southside', 'Rock im Park', 'Lollapalooza Berlin'],
    7: ['Mad Cool', 'Bilbao BBK Live', 'NOS Alive', 'Super Bock Super Rock', 'I-Days', 'Firenze Rocks', 'Lucca Summer Festival', 'Open’er', 'Orange Warsaw', 'Kraków Live', 'Flow Festival', 'Way Out West', 'Øya Festival', 'Paléo', 'Gurtenfestival', 'Main Square', 'Solidays', 'Vieilles Charrues', 'Rock en Seine', 'Wireless', 'Hyde Park BST', 'Isle of Wight', 'Creamfields', 'Boomtown', 'Green Man', 'Latitude', 'End of the Road', 'Pitchfork Music Festival', 'Riot Fest', 'Shaky Knees', 'Outside Lands', 'Desert Trip', 'Stagecoach', 'CMA Fest', 'Lollapalooza Chicago', 'Lollapalooza Brasil', 'Lollapalooza Argentina', 'Estéreo Picnic', 'Vive Latino', 'Corona Capital']
  });

  // 45. jat_macskafajta
  applyBoost('jat_macskafajta', {
    2: ['Sziámi', 'Perzsa', 'Brit rövidszőrű', 'Maine Coon', 'Bengáli', 'Ragdoll', 'Szfinx', 'Orosz kék', 'Skót lógófülű', 'Norvég erdei macska'],
    3: ['Abesszin', 'Birman', 'Burmai', 'Chartreux', 'Devon Rex', 'Cornish Rex', 'Egzotikus rövidszőrű', 'Himalája', 'Manx', 'Munchkin', 'Ocicat', 'Keleti rövidszőrű'],
    4: ['Savannah', 'Szibériai', 'Szomáli', 'Tonkinézi', 'Török angóra', 'Török Van', 'Amerikai rövidszőrű', 'Amerikai görbefülű', 'Balinéz', 'Bombay', 'Burmilla', 'Egyiptomi mau'],
    5: ['Oroszlán', 'Tigris', 'Leopárd', 'Jaguár', 'Gepárd', 'Puma', 'Hópárduc', 'Ködfoltos párduc', 'Hiúz', 'Eurázsiai hiúz', 'Ibériai hiúz', 'Vörös hiúz', 'Kanak hiúz'],
    6: ['Ocelot', 'Szervál', 'Karakál', 'Margay', 'Oncilla', 'Kodkod', 'Geoffroy-macska', 'Andoki hegyimacska', 'Pallasz-macska', 'Manul', 'Rozsdafoltos macska', 'Fekete lábú macska', 'Homoki macska', 'Halászmacska'],
    7: ['Sivatagi macska', 'Mocsári hiúz', 'Márványmacska', 'Borneói vörösmacska', 'Ázsiai aranymacska', 'Afrikai aranymacska', 'Laposfejű macska', 'Szunda leopárdmacska', 'Leopárdmacska', 'Iriomote-macska', 'Vadmacska', 'Európai vadmacska', 'Afrikai vadmacska', 'Ázsiai vadmacska', 'Kínai hegyimacska', 'Jaguaryundi', 'Pampamacska', 'Tigrismacska', 'Lykoi', 'Peterbald', 'Donskoy', 'Korat', 'Singapura', 'Havana Brown', 'Ragamuffin', 'Selkirk Rex', 'LaPerm', 'American Bobtail', 'Japanese Bobtail', 'Kurilian Bobtail', 'Toyger', 'Chausie', 'Serengeti', 'Pixie-bob', 'Cymric', 'Snowshoe', 'Nebelung', 'Khao Manee', 'Sokoke']
  });

  // 46. hu_olimpiai_arany
  applyBoost('hu_olimpiai_arany', {
    2: ['Egerszegi Krisztina', 'Hosszú Katinka', 'Milák Kristóf', 'Papp László', 'Kovács Ágnes', 'Darnyi Tamás', 'Gyurta Dániel', 'Szilágyi Áron', 'Kárpáti Rudolf', 'Gerevich Aladár'],
    3: ['Keleti Ágnes', 'Balczó András', 'Kovács Pál', 'Kulcsár Győző', 'Nagy Tímea', 'Szász Emese', 'Kozák Danuta', 'Janics Natasa', 'Kovács Katalin', 'Kammerer Zoltán', 'Storcz Botond', 'Kőbán Rita'],
    4: ['Puskás Ferenc', 'Kocsis Sándor', 'Bozsik József', 'Grosics Gyula', 'Czibor Zoltán', 'Hidegkuti Nándor', 'Bene Ferenc', 'Farkas János', 'Novák Dezső', 'Magyar Zoltán', 'Borkai Zsolt', 'Berki Krisztián'],
    5: ['Csollány Szilveszter', 'Risztov Éva', 'Rasovszky Kristóf', 'Kós Hubert', 'Márton Viviana', 'Gulyás Michelle', 'Koch Máté', 'Siklósi Gergely', 'Andrásfi Tibor', 'Nagy Dávid', 'Kopasz Bálint', 'Tótka Sándor'],
    6: ['Liu Shaolin Sándor', 'Liu Shaoang', 'Knoch Viktor', 'Burján Csaba', 'Kovács István Kokó', 'Farkas Péter', 'Lőrincz Tamás', 'Majoros István', 'Varga János', 'Hegedűs Csaba', 'Növényi Norbert', 'Polyák Imre'],
    7: ['Hajós Alfréd', 'Halmay Zoltán', 'Bauer Rudolf', 'Csík Ferenc', 'Mező Ferenc', 'Petschauer Attila', 'Elek Ilona', 'Kabos Endre', 'Csák Ibolya', 'Harangi Imre', 'Székely Éva', 'Gyenge Valéria', 'Novák Éva', 'Novák Ilona', 'Németh Miklós', 'Török Ferenc', 'Kárpáti György', 'Gyarmati Dezső', 'Benedek Tibor', 'Kásás Tamás', 'Kiss Gergely', 'Biros Péter', 'Szécsi Zoltán', 'Molnár Tamás', 'Fodor Rajmund', 'Märcz Tamás', 'Steinmetz Barnabás', 'Varga Dénes', 'Varga Dániel', 'Hosnyánszky Norbert', 'Madaras Norbert', 'Vajda Attila', 'Kolonics György', 'Horváth Csaba', 'Pulai Imre', 'Novák Ferenc', 'Hüttner Csaba', 'Douchev-Janics Natasa', 'Csipes Tamara', 'Bodonyi Dóra', 'Kárász Anna', 'Szabó Gabriella', 'Fazekas-Zur Krisztina', 'Szűcs Luca', 'Földi Imre']
  });

  // 47. hu_eszak_dunakanyar
  applyBoost('hu_eszak_dunakanyar', {
    3: ['Zebegény', 'Nagymaros', 'Kismaros', 'Verőce', 'Vác', 'Göd', 'Dunakeszi', 'Szentendre', 'Leányfalu', 'Tahitótfalu', 'Kisoroszi', 'Pilismarót', 'Dömös', 'Visegrád', 'Esztergom'],
    4: ['Pilisvörösvár', 'Pilisszentkereszt', 'Pilisszántó', 'Dobogókő', 'Pomáz', 'Budakalász', 'Csobánka', 'Piliscsaba', 'Tinnye', 'Üröm', 'Solymár', 'Nagykovácsi'],
    5: ['Eger', 'Egerszalók', 'Demjén', 'Noszvaj', 'Szilvásvárad', 'Bélapátfalva', 'Lillafüred', 'Miskolctapolca', 'Bükkszentkereszt', 'Répáshuta', 'Felsőtárkány', 'Sirok', 'Recsk', 'Parád', 'Mátraháza', 'Kékestető', 'Galyatető'],
    6: ['Hollókő', 'Salgótarján', 'Somoskőújfalu', 'Balassagyarmat', 'Rétság', 'Bánk', 'Nógrád', 'Drégelypalánk', 'Kemence', 'Börzsöny', 'Királyrét', 'Nagybörzsöny', 'Szob', 'Ipolydamásd', 'Letkés'],
    7: ['Tokaj', 'Sárospatak', 'Sátoraljaújhely', 'Füzér', 'Regéc', 'Boldogkőváralja', 'Vizsoly', 'Gönc', 'Telkibánya', 'Mád', 'Tarcal', 'Tállya', 'Bodrogkeresztúr', 'Olaszliszka', 'Tolcsva', 'Szerencs', 'Aggtelek', 'Jósvafő', 'Szinpetri', 'Szendrő', 'Edelény', 'Kazincbarcika', 'Ózd', 'Putnok', 'Bánréve', 'Tardona', 'Dédestapolcsány', 'Uppony', 'Bogács', 'Cserépfalu', 'Cserépváralja', 'Mezőkövesd', 'Tibolddaróc', 'Kács', 'Sály', 'Bükkábrány', 'Hatvan', 'Gyöngyös', 'Gyöngyöstarján', 'Gyöngyöspata', 'Markaz', 'Abasár', 'Kisnána', 'Domoszló', 'Vécs', 'Verpelét']
  });

  // 48. jat_tabor_tura
  applyBoost('jat_tabor_tura', {
    2: ['Sátor', 'Hálózsák', 'Derékalj', 'Polifoam', 'Hátizsák', 'Túrabakancs', 'Fejlámpa', 'Zseblámpa', 'Kulacs', 'Termosz', 'Iránytű'],
    3: ['Túrabot', 'Esőkabát', 'Poncsó', 'Kempingfőző', 'Gázpalack', 'Csajka', 'Bicska', 'Multiszerszám', 'Tűzgyújtó', 'Gyufa', 'Öngyújtó', 'Kötél', 'Karabiner'],
    4: ['Függőágy', 'Tarp', 'Ponyva', 'Kempingasztal', 'Kempingszék', 'Felfújható matrac', 'Pumpa', 'Hűtőtáska', 'Jégakku', 'Szúnyogriasztó', 'Kullancsriasztó', 'Naptej', 'Napszemüveg', 'Baseball sapka'],
    5: ['Elsősegélycsomag', 'Sebtapasz', 'Kötszer', 'Fertőtlenítő', 'Csipesz', 'Kullancscsipesz', 'Mentőfólia', 'Síp', 'Térkép', 'GPS', 'Powerbank', 'Napelemes töltő', 'Rádió', 'Vízszűrő'],
    6: ['Víztisztító tabletta', 'Bögre', 'Evőeszköz', 'Spork', 'Vágódeszka', 'Konzervnyitó', 'Szivacs', 'Biológiailag lebomló mosogatószer', 'Szemeteszsák', 'Zsebkendő', 'WC-papír', 'Nedves törlőkendő', 'Mikroszálas törölköző', 'Szappantok'],
    7: ['Balta', 'Fűrész', 'Ásó', 'Kalapács', 'Cövek', 'Feszítőkötél', 'Duct tape', 'Szerszámkészlet', 'Pótelem', 'Kandallógyújtó', 'Szárazélesztő', 'Szalonna', 'Kolbász', 'Konzerv', 'Instant leves', 'Müzliszelet', 'Szőlőcukor', 'Aszalt gyümölcs', 'Diófélék', 'Téli sapka', 'Kesztyű', 'Sál', 'Kamásli', 'Vízálló huzat', 'Szárazzsák', 'Térdvédő', 'Távcső', 'Fényképezőgép', 'Napló', 'Toll', 'Kártyapakli', 'Társasjáték', 'Golyós dezodor', 'Fogkefe', 'Fogkrém', 'Fülfüggő', 'Füldugó', 'Szemmaszk', 'Párna', 'Nyakpárna']
  });

  // 49. hu_gyorsetterem_cukraszda
  applyBoost('hu_gyorsetterem_cukraszda', {
    2: ['McDonald’s', 'Burger King', 'KFC', 'Subway', 'Pizza Hut', 'Domino’s', 'Starbucks', 'Costa Coffee', 'Cafe Frei', 'Bellozzo', 'Zing Burger', 'Bamba Marha'],
    3: ['Simon’s Burger', 'Don Pepe', 'Forte', 'Pizza Me', 'Pizza King', 'Trofea', 'Padthai Wokbar', 'Bors GasztroBár', 'Hummus Bar', 'Wok to Walk', 'Nordsee', 'Vapiano', 'Jamie’s Italian'],
    4: ['Dunkin’ Donuts', 'Mr. Funk', 'The Box Donut', 'Kürtőskalács', 'Molnár’s kürtőskalács', 'Lipóti Pékség', 'Pékműhely', 'Albán pékség', 'Fornetti', 'Princess pékség', 'Jókenyér', 'Ceres', 'Piskóta'],
    5: ['Gerbeaud', 'Ruszwurm', 'Auguszt', 'Szamos Marcipán', 'Daubner', 'Zazzi', 'Málna The Pastry Shop', 'Édességgyár', 'Sugar! Design', 'Á Table!', 'Artizán', 'Freyja', 'Kaffeine', 'Espresso Embassy'],
    6: ['My Little Melbourne', 'Kontakt', 'Madal', 'Kelet Kávézó', 'Hadik', 'New York Kávéház', 'Centrál Kávéház', 'Művész Kávézó', 'Anna Café', 'Boci Café', 'Párisi Udvar', 'Kuglóf Bisztró', 'Mazel Tov'],
    7: ['Dobrumba', 'Kőleves', 'Menza', 'Két Szerecsen', 'Gettó Gulyás', 'Stand', 'Borkonyha', 'Onyx', 'Costes', 'Babel', 'Salt', 'Platán', 'Anyukám Mondta', 'Kistücsök', 'Neked Főztem', 'Pajta', 'Sárga Borház', 'Tiszavirág', 'Alabárdos', 'Lámpás', 'Szimpla', 'Instant', 'Fogas', 'Gozsdu', 'Karaván', 'Street Food Karaván', 'Taco Bell', 'Popeyes', 'Five Guys', 'In-N-Out', 'Wendy’s', 'Chipotle', 'Cinnabon', 'Auntie Anne’s', 'Krispy Kreme', 'Paul', 'Pret A Manger', 'Tim Hortons', 'Dunkin’', 'Nordsee magyar', 'Tchibo kávézó', 'McCafé', 'Coffeeshop Company', 'California Coffee Company']
  });

  // 50. alt_gyogynoveny
  applyBoost('alt_gyogynoveny', {
    2: ['Kamilla', 'Hársfa', 'Borsmenta', 'Citromfű', 'Zsálya', 'Csalán', 'Csipkebogyó', 'Bodza', 'Levendula', 'Körömvirág', 'Orbáncfű', 'Echinacea'],
    3: ['Ginseng', 'Gyömbér', 'Kurkuma', 'Rozmaring', 'Kakukkfű', 'Majoránna', 'Oregánó', 'Bazsalikom', 'Tárkony', 'Menta', 'Fodormenta', 'Cickafark', 'Aloe vera'],
    4: ['Pitypang', 'Gyermekláncfű', 'Bojtorján', 'Lándzsás útifű', 'Széles útifű', 'Mezei zsurló', 'Medveszőlő', 'Tőzegáfonya', 'Homoktövis', 'Galagonya', 'Fagyöngy', 'Macskagyökér'],
    5: ['Komló', 'Golgotavirág', 'Ashwagandha', 'Ginkgo biloba', 'Máriatövis', 'Aranyvessző', 'Pásztortáska', 'Libapimpó', 'Vérontófű', 'Fehér árvacsalán', 'Fekete nadálytő', 'Kék iringó'],
    6: ['Szemvidítófű', 'Fehérüröm', 'Kálmos', 'Angyalgyökér', 'Lestyán', 'Édeskömény', 'Ánizs', 'Kömény', 'Koriander', 'Kardamom', 'Szegfűszeg', 'Fahéj', 'Csillagánizs'],
    7: ['Rooibos', 'Mate', 'Matcha', 'Zöld tea', 'Fekete tea', 'Fehér tea', 'Oolong', 'Pu-erh', 'Hibiszkusz', 'Csalánlevél', 'Nyírfalevél', 'Málnalevél', 'Szederlevél', 'Eperlevél', 'Feketeribizli-levél', 'Diólevél', 'Zsurló', 'Kukoricabajusz', 'Mezei katáng', 'Közönséges párlófű', 'Vérehulló fecskefű', 'Orvosi székfű', 'Vadárvácska', 'Tüdőfű', 'Martilapu', 'Ökörfarkkóró', 'Izsóp', 'Borsikafű', 'Szurokfű', 'Lestyan', 'Zellerlevél', 'Petrezselyemgyökér', 'Vörös here', 'Sáfrány', 'Sáfrányos szeklice', 'Borsfű', 'Mályva', 'Orvosi ziliz', 'Fekete berkenye', 'Áfonya']
  });

  // 51. hu_balaton
  applyBoost('hu_balaton', {
    2: ['Siófok', 'Balatonfüred', 'Keszthely', 'Tihany', 'Zamárdi', 'Balatonlelle', 'Balatonboglár', 'Balatonföldvár', 'Fonyód', 'Balatonalmádi'],
    3: ['Badacsony', 'Badacsonytomaj', 'Révfülöp', 'Csopak', 'Alsóörs', 'Felsőörs', 'Balatonkenese', 'Balatonakarattya', 'Balatonvilágos', 'Balatonszárszó', 'Balatonszemes', 'Balatonfenyves'],
    4: ['Balatonmáriafürdő', 'Balatonberény', 'Balatonkeresztúr', 'Vonyarcvashegy', 'Gyenesdiás', 'Balatongyörök', 'Balatonederics', 'Szigliget', 'Ábrahámhegy', 'Zánka', 'Balatonakali', 'Balatonszepezd'],
    5: ['Aszófő', 'Örvényes', 'Udvari', 'Kővágóörs', 'Paloznak', 'Lovas', 'Balatonfűzfő', 'Balatonfőkajár', 'Kőröshegy', 'Szántód', 'Bálványos', 'Kereki'],
    6: ['Balatonújlak', 'Balatonszentgyörgy', 'Fenékpuszta', 'Hévíz', 'Zalavár', 'Tapolca', 'Sümeg', 'Barnag', 'Pécsely', 'Vászoly', 'Dörgicse', 'Mencshely', 'Szentantalfa', 'Balatoncsicsó'],
    7: ['Szentbékkálla', 'Köveskál', 'Mindszentkálla', 'Kékkút', 'Salföld', 'Pálköve', 'Balatonrendes', 'Nemestördemic', 'Hegymagas', 'Kisapáti', 'Badacsonyörs', 'Badacsonylábdihegy', 'Balatonszéplak', 'Sóstó', 'Kiliti', 'Ságvár', 'Som', 'Endréd', 'Lulla', 'Tab', 'Nagyberény', 'Ádánd', 'Enying', 'Polgárdi', 'Szabadbattyán', 'Fűzfőgyártelep', 'Fűzfőfürdőtelep', 'Káptalanfüred', 'Budatava', 'Vörösberény', 'Öreghegy', 'Szárszó', 'Teleki', 'Pusztaszemes', 'Ordacsehi', 'Buzsák', 'Lengyeltóti', 'Öreglak']
  });

  // 52. alt_sajtfajta
  applyBoost('alt_sajtfajta', {
    2: ['Trappista', 'Gouda', 'Edami', 'Ementáli', 'Cheddar', 'Mozzarella', 'Parmezán', 'Camembert', 'Brie', 'Feta', 'Roquefort', 'Gorgonzola'],
    3: ['Mascarpone', 'Ricotta', 'Halloumi', 'Provolone', 'Pecorino', 'Grana Padano', 'Gruyère', 'Appenzeller', 'Raclette', 'Comté', 'Reblochon', 'Münster'],
    4: ['Manchego', 'Idiazábal', 'Cabrales', 'Stilton', 'Leicester', 'Wensleydale', 'Lancashire', 'Cheshire', 'Maasdam', 'Leerdammer', 'Jarlsberg', 'Havarti', 'Danablu'],
    5: ['Fontina', 'Taleggio', 'Asiago', 'Montasio', 'Burrata', 'Stracciatella', 'Scamorza', 'Caciocavallo', 'Parmigiano Reggiano', 'Kasseri', 'Graviera', 'Saganaki', 'Labneh'],
    6: ['Karaván', 'Medve', 'Mackó', 'Pannónia', 'Óvári', 'Lajta', 'Anikó', 'Parenyica', 'Ostiepok', 'Korbáčik', 'Bryndza', 'Orda', 'Túró', 'Gomolya', 'Kecskesajt'],
    7: ['Juhtúró', 'Bivalymozzarella', 'Füstölt sajt', 'Krémfehér sajt', 'Tömlős sajt', 'Kockasajt', 'Lapka sajt', 'Sajtkrém', 'Cottage cheese', 'Krémsajt', 'Philadelphia', 'Boursin', 'Rondelé', 'Babybel', 'Laughing Cow', 'Saint-Agur', 'Bleu d’Auvergne', 'Fourme d’Ambert', 'Chèvre', 'Crottin de Chavignol', 'Pont-l’Évêque', 'Livarot', 'Mimolette', 'Beaufort', 'Abondance', 'Tête de Moine', 'Vacherin', 'Sbrinz', 'Limburger', 'Tilsiter', 'Allgäuer Bergkäse', 'Butterkäse', 'Rauchkäse', 'Esrom', 'Tybo', 'Prästost', 'Västerbotten', 'Paneer', 'Queso fresco', 'Cotija', 'Oaxaca', 'Monterey Jack', 'Colby', 'Pepper Jack', 'Provel', 'Cream cheese']
  });

  // 53. jat_teszta_pizza
  applyBoost('jat_teszta_pizza', {
    2: ['Spaghetti', 'Penne', 'Fusilli', 'Farfalle', 'Macaroni', 'Rigatoni', 'Tagliatelle', 'Fettuccine', 'Lasagne', 'Ravioli', 'Tortellini', 'Gnocchi'],
    3: ['Margherita', 'Pepperoni', 'Hawaii', 'Capricciosa', 'Quattro Formaggi', 'Quattro Stagioni', 'Prosciutto', 'Funghi', 'Diavola', 'Napolitana', 'Marinara', 'Calzone'],
    4: ['Orzo', 'Conchiglie', 'Orecchiette', 'Pappardelle', 'Linguine', 'Bucatini', 'Vermicelli', 'Capellini', 'Cannelloni', 'Manicotti', 'Cavatappi', 'Rotini', 'Ziti', 'Ditalini'],
    5: ['Paccheri', 'Strozzapreti', 'Trofie', 'Pici', 'Busiate', 'Garganelli', 'Malloreddus', 'Fregola', 'Cappelletti', 'Agnolotti', 'Tortelloni', 'Mezzelune', 'Culurgiones', 'Casarecce'],
    6: ['Tonno', 'Salame', 'Boscaiola', 'Frutti di Mare', 'Vegetariana', 'Ortolana', 'Bufalina', 'Romana', 'Siciliana', 'Pugliese', 'Calabrese', 'Parma', 'Rucola', 'Bolognese', 'Carbonara'],
    7: ['Pizza Bianca', 'Pizza al Taglio', 'Pizza Fritta', 'Pinsa', 'Focaccia', 'Stromboli', 'New York-style pizza', 'Chicago deep dish', 'Detroit-style pizza', 'Neapolitan pizza', 'St. Louis pizza', 'New Haven pizza', 'BBQ Chicken pizza', 'Meat Lovers', 'Supreme', 'Hawaiian', 'Magyaros pizza', 'Songoku', 'Sonkás-kukoricás', 'Tejfölös-csirkés', 'Bolognai pizza', 'Pesto pizza', 'Truffle pizza', 'Bigoli', 'Maltagliati', 'Stelline', 'Anelli', 'Acini di pepe', 'Pastina', 'Gemelli', 'Mafaldine', 'Radiatori', 'Ruote', 'Campanelle', 'Sagne', 'Cavatelli', 'Passatelli', 'Pizzoccheri', 'Corzetti', 'Testaroli', 'Scialatielli']
  });

  // 54. jat_kave_koktel
  applyBoost('jat_kave_koktel', {
    2: ['Espresso', 'Americano', 'Cappuccino', 'Latte', 'Flat White', 'Macchiato', 'Mocha', 'Ristretto', 'Lungo', 'Cortado', 'Frappuccino', 'Jegeskávé'],
    3: ['Mojito', 'Pina Colada', 'Margarita', 'Daiquiri', 'Cosmopolitan', 'Aperol Spritz', 'Negroni', 'Old Fashioned', 'Manhattan', 'Martini', 'Bloody Mary', 'Caipirinha'],
    4: ['Cuba Libre', 'Gin Tonic', 'Vodka Szóda', 'Long Island Iced Tea', 'Sex on the Beach', 'Tequila Sunrise', 'Blue Lagoon', 'Mai Tai', 'Zombie', 'Whiskey Sour', 'Amaretto Sour', 'Espresso Martini'],
    5: ['White Russian', 'Black Russian', 'B-52', 'Irish Coffee', 'Hugo', 'Bellini', 'Mimosa', 'Kir Royale', 'Sangria', 'Pimm’s Cup', 'Moscow Mule', 'Dark ’n’ Stormy'],
    6: ['Affogato', 'Doppio', 'Con panna', 'Café au lait', 'Café bombón', 'Turkish coffee', 'Greek coffee', 'Vietnamese iced coffee', 'Cold brew', 'Nitro cold brew', 'Dalgona', 'Pumpkin Spice Latte'],
    7: ['Bulletproof coffee', 'Red Eye', 'Black Eye', 'Galão', 'Bica', 'Café con leche', 'Cortadito', 'Melange', 'Einspänner', 'Verlängerter', 'Kapuziner', 'Kaffee verkehrt', 'Ristretto Bianco', 'V60', 'Chemex', 'Aeropress', 'French press', 'Moka pot', 'Kotyogós', 'Siphon', 'Sazerac', 'Boulevardier', 'Sidecar', 'French 75', 'Aviation', 'Last Word', 'Paper Plane', 'Penicillin', 'Bramble', 'Clover Club', 'Paloma', 'Mezcalita', 'Caipiroska', 'Batida', 'Painkiller', 'Hurricane', 'Singapore Sling', 'Mint Julep', 'Vesper', 'Gibson', 'Rob Roy', 'Rusty Nail', 'Godfather', 'Grasshopper', 'Brandy Alexander']
  });

  // 55. kviz_fizika_egyseg
  applyBoost('kviz_fizika_egyseg', {
    2: ['Méter', 'Kilogramm', 'Másodperc', 'Amper', 'Kelvin', 'Mól', 'Kandela', 'Newton', 'Joule', 'Watt', 'Pascal', 'Hertz'],
    3: ['Volt', 'Ohm', 'Coulomb', 'Farad', 'Henry', 'Tesla', 'Weber', 'Siemens', 'Lumen', 'Lux', 'Becquerel', 'Gray', 'Sievert'],
    4: ['Katal', 'Radián', 'Szteradián', 'Celsius', 'Fahrenheit', 'Kalória', 'Kilowattóra', 'Bar', 'Atmoszféra', 'Torr', 'Milliméter-higany', 'Lóerő', 'Decibel'],
    5: ['Elektronvolt', 'Csillagászati egység', 'Fényév', 'Parszek', 'Ångström', 'Fermi', 'Barn', 'Mérföld', 'Láb', 'Hüvelyk', 'Yard', 'Tengeri mérföld', 'Csomó'],
    6: ['Ohm törvénye', 'Newton I. törvénye', 'Newton II. törvénye', 'Newton III. törvénye', 'Hooke-törvény', 'Coulomb-törvény', 'Faraday-törvény', 'Ampère-törvény', 'Boyle–Mariotte-törvény', 'Gay-Lussac-törvény', 'Charles-törvény', 'Ideális gáztörvény', 'Energiamegmaradás'],
    7: ['Impulzusmegmaradás', 'Perdületmegmaradás', 'Tömegmegmaradás', 'Töltésmegmaradás', 'Snellius–Descartes-törvény', 'Brewster-törvény', 'Doppler-effektus', 'Fotoeffektus', 'Compton-szórás', 'Heisenberg-féle határozatlansági elv', 'Pauli-elv', 'Schrödinger-egyenlet', 'Maxwell-egyenletek', 'Bernoulli-egyenlet', 'Pascal-törvény', 'Archimédész-törvény', 'Stefan–Boltzmann-törvény', 'Wien-féle eltolódási törvény', 'Planck-törvény', 'Hubble-törvény', 'Kepler I. törvénye', 'Kepler II. törvénye', 'Kepler III. törvénye', 'Gravitációs törvény', 'Speciális relativitáselmélet', 'Általános relativitáselmélet', 'Termodinamika 0. főtétele', 'Termodinamika 1. főtétele', 'Termodinamika 2. főtétele', 'Termodinamika 3. főtétele', 'Lenz-törvény', 'Kirchhoff-törvények', 'Gauss-törvény', 'Biot–Savart-törvény', 'Lorentz-erő', 'Erg', 'Din', 'Poise', 'Stokes', 'Gauss', 'Oersted', 'Curie', 'Röntgen', 'Rem', 'Rad']
  });

  // 56. hu_tv_musor
  applyBoost('hu_tv_musor', {
    2: ['Barátok közt', 'Jóban Rosszban', 'A mi kis falunk', 'Drága örökösök', 'Keresztanyu', 'Mellékhatás', 'Aranyélet', 'Terápia', 'Társas játék', 'Munkaügyek'],
    3: ['Legyen Ön is milliomos!', 'ValóVilág', 'X-Faktor', 'Megasztár', 'Sztárban Sztár', 'Dancing with the Stars', 'Az Árulók', 'Nyerő Páros', 'Konyhafőnök', 'Séfek séfe', 'Házasodna a gazda', 'Farm VIP'],
    4: ['Sztárbox', 'Survivor', 'Exatlon Hungary', 'Ázsia Expressz', 'Ninja Warrior', 'Álarcos Énekes', 'Csillag Születik', 'A Dal', 'Virtuózok', 'Maradj talpon!', 'Szerencsekerék', 'Hal a tortán'],
    5: ['Activity', 'Showder Klub', 'Dumaszínház', 'Heti Hetes', 'Gálvölgyi Show', 'Irigy Hónaljmirigy', 'Fábry Show', 'Esti Showder', 'Mónika Show', 'Balázs Show', 'Joshi Bharat', 'Tények', 'Híradó', 'Fókusz'],
    6: ['Szomszédok', 'Família Kft.', 'Linda', 'Angyalbőrben', 'Kisváros', 'Pasik!', 'Szeret, nem szeret', 'Beugró', 'Magyarország, szeretlek!', 'Ridikül', 'Család-barát', 'Mokka', 'Reggeli', 'Napló'],
    7: ['Kékfény', 'Delta', 'On the Spot', 'Spektrum', 'Párbaj', 'Kvízjáték', 'Kapcsoltam', 'Mindent vagy semmit', 'Mindörökké', 'Zenebutik', 'Sláger TV', 'Sztár Limonádé', 'Fekete-fehér', 'Önkényes Mérvadó', 'Partizán', 'Telex After', '444', '24.hu', 'Friderikusz Show', 'Bochkor', 'Sebestyén Balázs', 'Liptai Claudia', 'Tilla', 'Ördög Nóra', 'Istenes Bence', 'Puskás-Dallos Peti', 'Hajdú Péter', 'Vágó István', 'Gundel Takács Gábor', 'Korda György', 'Szembenézés', 'Keresztanya', 'Hotel Margaret', 'Doktor Balaton', 'A Tanár', 'Válótársak', 'Csak színház és más semmi', 'Apatigris', 'Tündérkert', 'Hunyadi sorozat', 'Bróker Marcsi', 'A besúgó', 'A Király', 'Sztárban Sztár leszek!', 'Az élet showja', 'Kincsvadászok', 'Zsákbamacska']
  });

})(typeof window !== 'undefined' ? window : globalThis);
