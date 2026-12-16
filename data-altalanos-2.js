(function (root) {
  root.MEDDIG_CATEGORIES = root.MEDDIG_CATEGORIES || [];
  root.MEDDIG_CATEGORIES.push(
    {
      id: 'alt_nem_eu_orszag',
      group: 'altalanos',
      topicTag: 'country',
      harder: true,
      prompt: 'Európai ország, amely nem EU-tag',
      hint: 'Pl. az Európai Unión kívüli európai állam (a Kaukázus vagy törpeállamok is érnek)',
      person: false,
      tiers: {
        1: 'Svájc|Norvégia|Egyesült Királyság|Szerbia|Ukrajna',
        2: 'Izland|Törökország|Oroszország|Bosznia-Hercegovina|Montenegró|Albánia',
        3: 'Észak-Macedónia|Moldova|Fehéroroszország|Monaco|Vatikán|Liechtenstein',
        4: 'Andorra|San Marino|Grúzia|Örményország|Azerbajdzsán|Koszovó',
        5: 'Nagy-Britannia|Skócia|Wales|Anglia|Észak-Írország|Feröer-szigetek',
        6: 'Kazahsztán|Gibraltár|Jersey|Guernsey|Man-sziget|Åland',
        7: 'Belarusz|Georgia|Macedónia|Svalbard|Jan Mayen|Transznisztria|Abházia|Dél-Oszétia|Észak-Ciprus|Sark|Alderney|Herm|Akrotíri|Dekélia|Mount Athos'
      },
      aliases: {
        'uk': 'Egyesült Királyság',
        'anglia': 'Egyesült Királyság',
        'svajc': 'Svájc',
        'belarusz': 'Fehéroroszország',
        'macedonia': 'Észak-Macedónia',
        'bosznia': 'Bosznia-Hercegovina',
        'gruzia': 'Grúzia'
      }
    },
    {
      id: 'alt_szigetorszag',
      group: 'altalanos',
      topicTag: 'island',
      harder: true,
      prompt: 'Szigetország a világból',
      hint: 'Pl. teljes egészében szigeten vagy szigetcsoporton fekvő állam',
      person: false,
      tiers: {
        1: 'Japán|Egyesült Királyság|Izland|Kuba|Ausztrália',
        2: 'Új-Zéland|Írország|Ciprus|Málta|Madagaszkár|Indonézia',
        3: 'Fülöp-szigetek|Srí Lanka|Tajvan|Szingapúr|Jamaica|Maldív-szigetek|Bahamák',
        4: 'Dominikai Köztársaság|Haiti|Barbados|Fidzsi|Mauritius|Seychelle-szigetek|Zöld-foki Köztársaság',
        5: 'Trinidad és Tobago|Bahrein|Brunei|Kelet-Timor|Pápua Új-Guinea|Szamoa|Tonga|Vanuatu',
        6: 'Antigua és Barbuda|Saint Lucia|Grenada|Dominika|Saint Kitts és Nevis|Saint Vincent és a Grenadine-szigetek|Comore-szigetek|São Tomé és Príncipe',
        7: 'Salamon-szigetek|Kiribati|Tuvalu|Nauru|Palau|Marshall-szigetek|Mikronézia|Niue|Cook-szigetek|Kajmán-szigetek|Bermuda|Aruba|Curaçao|Bonaire|Montserrat|Anguilla|Turks- és Caicos-szigetek|Virgin-szigetek|Falkland-szigetek|Zanzibár'
      },
      aliases: {
        'uk': 'Egyesült Királyság',
        'maldiv': 'Maldív-szigetek',
        'fulop szigetek': 'Fülöp-szigetek',
        'sri lanka': 'Srí Lanka',
        'uj zeland': 'Új-Zéland'
      }
    },
    {
      id: 'alt_labda_nelkul_sport',
      group: 'altalanos',
      topicTag: 'sport',
      harder: true,
      prompt: 'Labda nélküli olimpiai sportág',
      hint: 'Pl. nyári vagy téli olimpiai versenyszám, ahol nincs labda',
      person: false,
      tiers: {
        1: 'Úszás|Atlétika|Vívás|Torna|Kajak-kenu',
        2: 'Ökölvívás|Birkózás|Cselgáncs|Kerékpározás|Evezés|Súlyemelés|Íjászat',
        3: 'Sportlövészet|Öttusa|Triatlon|Vitorlázás|Lovaglás|Műugrás|Szinkronúszás',
        4: 'Taekwondo|Karate|Sportmászás|Gördeszkázás|Szörf|Hullámlovaglás|Ritmikus gimnasztika|Trambulin',
        5: 'Alpesi sí|Sífutás|Síugrás|Biatlon|Műkorcsolya|Gyorskorcsolya|Rövidpályás gyorskorcsolya|Bob|Szánkó|Szkeleton',
        6: 'Snowboard|Síakrobatika|Északi összetett|Curling|Breaktánc|Maraton|Tízpróba|Hétpróba|Távolugrás|Magasugrás|Rúdugrás',
        7: 'Gerelyhajítás|Diszkoszvetés|Kalapácsvetés|Súlylökés|Gátfutás|Akadályfutás|Gyaloglás|Hármasugrás|Pályakerékpár|BMX|Hegyikerékpár|Szlalom kajak|Műkorcsolya páros|Jégtánc|Kötélhúzás|Párbajtőr|Tőr|Kard|Kötöttfogású birkózás|Szabadfogású birkózás'
      },
      aliases: {
        'box': 'Ökölvívás',
        'boksz': 'Ökölvívás',
        'judo': 'Cselgáncs',
        'dzsudo': 'Cselgáncs',
        'short track': 'Rövidpályás gyorskorcsolya',
        'kajak': 'Kajak-kenu',
        'kenu': 'Kajak-kenu'
      }
    },
    {
      id: 'alt_nemzetkozi_etel',
      group: 'altalanos',
      topicTag: 'food',
      harder: true,
      prompt: 'Külföldi nemzeti étel',
      hint: 'Pl. egy másik ország jellegzetes, világhírű fogása',
      person: false,
      tiers: {
        1: 'Pizza|Szusi|Hamburger|Paella|Taco',
        2: 'Lasagne|Rizottó|Gyros|Kebab|Curry|Ramen|Croissant',
        3: 'Tiramisu|Spagetti|Carbonara|Burrito|Nachos|Guacamole|Pad Thai|Pho',
        4: 'Bolognai|Gnocchi|Tzatziki|Muszaka|Hummusz|Falafel|Fish and Chips|Wiener Schnitzel',
        5: 'Fondü|Raclette|Ratatouille|Bouillabaisse|Quiche|Crêpe|Borscht|Borscs|Pelmenyi|Szoljanka|Bigos|Pierogi',
        6: 'Ceviche|Empanada|Feijoada|Churrasco|Kimchi|Bibimbap|Bulgogi|Pekingi kacsa|Dim Sum|Biryani|Tikka Masala|Samosa|Miso leves|Tempura|Udon',
        7: 'Shakshuka|Tajine|Kuszkusz|Baklava|Börek|Csevapi|Pljeskavica|Sarma|Kaiserschmarrn|Tafelspitz|Sauerbraten|Currywurst|Haggis|Poutine|Jambalaya|Gumbo|Clam Chowder|Smørrebrød|Köttbullar|Gravlax|Khachapuri|Khinkali|Plov|Nasi Goreng|Rendang|Laksa|Tom Yum'
      },
      aliases: {
        'sushi': 'Szusi',
        'becsi szelet': 'Wiener Schnitzel',
        'fondu': 'Fondü',
        'moussaka': 'Muszaka',
        'hummus': 'Hummusz',
        'csevap': 'Csevapi'
      }
    },
    {
      id: 'alt_sajtfajta',
      group: 'altalanos',
      topicTag: 'dairy',
      harder: true,
      prompt: 'Sajtfajta a világból',
      hint: 'Pl. francia, olasz, svájci, holland, görög vagy magyar sajt',
      person: false,
      tiers: {
        1: 'Trappista|Mozzarella|Parmezán|Cheddar|Gouda',
        2: 'Camembert|Brie|Feta|Ementáli|Edami|Gorgonzola|Mascarpone',
        3: 'Ricotta|Roquefort|Halloumi|Pecorino|Maasdam|Pannónia|Karaván',
        4: 'Grana Padano|Provolone|Burrata|Gruyère|Appenzeller|Raclette|Manchego|Stilton',
        5: 'Cottage cheese|Krémsajt|Parenyica|Oštiepok|Bryndza|Kaskaval|Comté|Reblochon|Münster|Boursin',
        6: 'Taleggio|Fontina|Asiago|Scamorza|Caciocavallo|Stracchino|Tilsiti|Limburgi|Havarti|Jarlsberg|Danablu|Morbier',
        7: 'Époisses|Saint-Nectaire|Cantal|Beaufort|Abondance|Tomme de Savoie|Chaource|Neufchâtel|Pont-l’Évêque|Maroilles|Cabrales|Idiazábal|Tetilla|Mahón|Red Leicester|Wensleydale|Lancashire|Caerphilly|Kefalotyri|Graviera|Kasseri|Mizithra|Paneer|Oaxaca|Queso Fresco|Gomolya|Orda|Lajta|Pálpusztai|Márványsajt'
      },
      aliases: {
        'parmigiano': 'Parmezán',
        'emmentali': 'Ementáli',
        'gruyere': 'Gruyère',
        'comte': 'Comté',
        'palpusztai': 'Pálpusztai'
      }
    },
    {
      id: 'alt_nemet_varos',
      group: 'altalanos',
      topicTag: 'city',
      harder: true,
      prompt: 'Német vagy osztrák város',
      hint: 'Pl. nagyváros vagy tartományi székhely Németországban vagy Ausztriában',
      person: false,
      tiers: {
        1: 'Berlin|München|Bécs|Hamburg|Frankfurt',
        2: 'Köln|Stuttgart|Düsseldorf|Salzburg|Graz|Innsbruck|Drezda',
        3: 'Lipcse|Nürnberg|Hannover|Dortmund|Bréma|Linz|Klagenfurt|Bonn',
        4: 'Essen|Bremen|Heidelberg|Augsburg|Karlsruhe|Freiburg|Aachen|Bregenz|Eisenstadt|St. Pölten',
        5: 'Potsdam|Rostock|Lübeck|Kiel|Bochum|Wuppertal|Bielefeld|Münster|Wiesbaden|Mainz|Villach|Wels|Steyr',
        6: 'Regensburg|Würzburg|Passau|Ulm|Erfurt|Weimar|Jéna|Halle|Magdeburg|Kassel|Göttingen|Braunschweig|Oldenburg|Osnabrück|Darmstadt|Kismarton',
        7: 'Bamberg|Bayreuth|Coburg|Konstanz|Tübingen|Trier|Koblenz|Speyer|Worms|Fulda|Marburg|Gießen|Paderborn|Siegen|Flensburg|Schwerin|Stralsund|Greifswald|Cottbus|Görlitz|Chemnitz|Zwickau|Hallstatt|Kitzbühel|Kufstein|Baden|Krems|Wiener Neustadt|Leoben|Dornbirn|Feldkirch'
      },
      aliases: {
        'wien': 'Bécs',
        'munich': 'München',
        'cologne': 'Köln',
        'leipzig': 'Lipcse',
        'dresden': 'Drezda',
        'nuremberg': 'Nürnberg',
        'bremen': 'Bréma'
      }
    },
    {
      id: 'alt_francia_spanyol_varos',
      group: 'altalanos',
      topicTag: 'city',
      harder: true,
      prompt: 'Francia vagy spanyol város',
      hint: 'Pl. város Franciaországban vagy Spanyolországban',
      person: false,
      tiers: {
        1: 'Párizs|Barcelona|Madrid|Marseille|Lyon',
        2: 'Nizza|Sevilla|Valencia|Toulouse|Bordeaux|Málaga|Bilbao',
        3: 'Strasbourg|Lille|Nantes|Cannes|Granada|Córdoba|Zaragoza|Palma de Mallorca',
        4: 'Montpellier|Rennes|Reims|Versailles|Avignon|Toledo|Salamanca|San Sebastián|Alicante|Murcia',
        5: 'Saint-Tropez|Dijon|Grenoble|Rouen|Tours|Orléans|Metz|Nancy|Cádiz|Pamplona|Vigo|Santander',
        6: 'Brest|Le Havre|Toulon|Nîmes|Aix-en-Provence|Perpignan|Clermont-Ferrand|Limoges|Besançon|Amiens|Caen|Oviedo|Gijón|Valladolid|Burgos|León|Segovia|Tarragona|Girona',
        7: 'Carcassonne|Colmar|Annecy|Chamonix|Biarritz|La Rochelle|Saint-Malo|Arles|Poitiers|Angers|Le Mans|Mulhouse|Pau|Bayonne|Lourdes|Santiago de Compostela|A Coruña|Logroño|Almería|Huelva|Jaén|Badajoz|Cáceres|Albacete|Cuenca|Ávila|Soria|Teruel|Huesca|Lleida|Marbella|Ronda'
      },
      aliases: {
        'nice': 'Nizza',
        'paris': 'Párizs',
        'palma': 'Palma de Mallorca',
        'san sebastian': 'San Sebastián'
      }
    },
    {
      id: 'alt_tengeri_eloleny',
      group: 'altalanos',
      topicTag: 'marine',
      harder: true,
      prompt: 'Tengeri állat vagy hal',
      hint: 'Pl. óceánokban, tengerekben vagy édesvízben élő állat, hal, puhatestű',
      person: false,
      tiers: {
        1: 'Cápa|Delfin|Bálna|Polip|Medúza',
        2: 'Lazac|Tonhal|Ponty|Harcsa|Csuka|Tengeri csillag|Rák',
        3: 'Kardszárnyú delfin|Kék bálna|Fehér cápa|Rája|Tintahal|Homár|Osztriga|Kagyló|Csikóhal',
        4: 'Bohóchal|Kardhal|Makréla|Hering|Szardínia|Tőkehal|Pisztráng|Sügér|Süllő|Muréna|Angolna',
        5: 'Pörölycápa|Cetcápa|Púpos bálna|Ámbráscet|Narvál|Beluga|Fóka|Rozmár|Oroszlánfóka|Lamantin|Tengeri vidra|Tengeri teknős',
        6: 'Piranha|Barrakuda|Gömbhal|Tűzhal|Repülőhal|Ördöghal|Lepényhal|Nyelvhal|Tokhal|Kecsege|Kárász|Dévérkeszeg|Amur|Busa|Tengeri sün|Tengeri uborka|Korall',
        7: 'Bojtosúszós hal|Királyrák|Languszta|Garnéla|Krévet|Szent Jakab-kagyló|Nautilus|Óriáskalmár|Vámpírtintahal|Hordószemű hal|Holdhal|Manta rája|Fűrészhal|Gitárhal|Tigriscápa|Bikacápa|Rókacápa|Kékcápa|Mako cápa|Kősüllő|Balin|Márna|Garda|Compó|Menyhal'
      },
      aliases: {
        'orka': 'Kardszárnyú delfin',
        'kagylo': 'Kagyló',
        'szardella': 'Szardínia',
        'garnela': 'Garnéla'
      }
    },
    {
      id: 'alt_rovar_pok',
      group: 'altalanos',
      topicTag: 'insect',
      harder: true,
      prompt: 'Rovar, pók vagy ízeltlábú',
      hint: 'Pl. bogár, lepke, hangya, pókszabású vagy más ízeltlábú',
      person: false,
      tiers: {
        1: 'Pók|Hangya|Méh|Darázs|Szúnyog|Légy|Katicabogár|Bogár|Lepke',
        2: 'Rák|Pillangó|Szitakötő|Szöcske|Sáska|Tücsök|Csótány|Kullancs',
        3: 'Szarvasbogár|Cserebogár|Szentjánosbogár|Poszméh|Lódarázs|Skorpió|Tarantula|Fekete özvegy|Homár|Garnéla',
        4: 'Keresztespók|Kaszáspók|Imádkozó sáska|Lótetű|Bögöly|Bolha|Tetű|Poloska|Moly|Hernyó|Folyami rák|Tarisznyarák',
        5: 'Orrszarvúbogár|Ganajtúró bogár|Futóbogár|Krumplibogár|Pattanóbogár|Cincér|Fülbemászó|Ezüstös pikkelyke|Százlábú|Ezerlábú|Ászka|Remeterák|Királyrák',
        6: 'Fecskefarkú lepke|Nappali pávaszem|Atalanta lepke|Halálfejes lepke|Nagy színjátszólepke|Káposztalepke|Tigrisszúnyog|Cecelegy|Termesz|Kabóca|Botos sáska|Vándorpoloska',
        7: 'Hőscincér|Havasi cincér|Magyar tarsza|Fűrészlábú szöcske|Szongáriai cselőpók|Darázspók|Ugrópók|Farkaspók|Karolópók|Vízimolnár|Molnárpoloska|Csíkbogár|Vízipók|Kérész|Tiszavirág|Fátyolka|Hangyaleső|Kőrisbogár|Kőristűzlepke|Góliátbogár|Herkulesbogár|Atlaszlepke'
      },
      aliases: {
        'katica': 'Katicabogár',
        'dongomeh': 'Poszméh',
        'mego': 'Méh',
        'burgonyabogar': 'Krumplibogár',
        'cecele': 'Cecelegy',
        'pokok': 'Pók',
        'rakok': 'Rák'
      }
    },
    {
      id: 'alt_sivatag_vulkan',
      group: 'altalanos',
      topicTag: 'landform',
      harder: true,
      prompt: 'Híres sivatag vagy vulkán',
      hint: 'Pl. a világ nagy sivatagjainak vagy híres tűzhányóinak egyike',
      person: false,
      tiers: {
        1: 'Szahara|Vezúv|Etna|Góbi|Fudzsi',
        2: 'Kalahári|Atacama|Kilimandzsáró|Krakatau|Stromboli|Mojave',
        3: 'Namib-sivatag|Arab-sivatag|Sonora|Popocatépetl|Saint Helens|Mauna Loa|Eyjafjallajökull',
        4: 'Takla-Makán|Kizil-kum|Kara-kum|Thár-sivatag|Kilauea|Mauna Kea|Teide|Cotopaxi|Pinatubo|Tambora',
        5: 'Nagy-Viktória-sivatag|Simpson-sivatag|Gibson-sivatag|Patagóniai-sivatag|Chihuahua-sivatag|Colorado-sivatag|Villarrica|Ojos del Salado|Chimborazo|Rainier',
        6: 'Negev|Júdeai-sivatag|Szíriai-sivatag|Rub el-Háli|Dasht-e Kavir|Dasht-e Lut|Hekla|Katla|Grímsvötn|Bárdarbunga|Merapi|Bromo|Szakuradzsima|Aso|Erebus',
        7: 'Sechura|Monte-sivatag|Danakil|Núbiai-sivatag|Líbiai-sivatag|Ténéré|Erg Chebbi|Ordosz|Badain Jaran|Tanami|Sturt-kősivatag|Nyiragongo|Ol Doinyo Lengai|Erta Ale|Piton de la Fournaise|Pelée|Soufrière|Arenal|Poás|Masaya|Fuego|Pacaya|Ruapehu|Taupo|Kljucsevszkaja|Semeru|Rinjani|Taal|Mayon'
      },
      aliases: {
        'fuji': 'Fudzsi',
        'vesuvius': 'Vezúv',
        'mt st helens': 'Saint Helens',
        'namib': 'Namib-sivatag',
        'thar': 'Thár-sivatag'
      }
    },
    {
      id: 'alt_to_vizeses',
      group: 'altalanos',
      topicTag: 'water',
      harder: true,
      prompt: 'Külföldi tó vagy vízesés',
      hint: 'Pl. híres európai vagy más kontinensen található tó vagy vízesés',
      person: false,
      tiers: {
        1: 'Niagara|Viktória-vízesés|Bajkál-tó|Garda-tó|Loch Ness',
        2: 'Angel-vízesés|Iguazú-vízesés|Genfi-tó|Comói-tó|Boden-tó|Holt-tenger|Kaszpi-tenger',
        3: 'Viktória-tó|Tanganyika-tó|Titicaca-tó|Felső-tó|Michigan-tó|Huron-tó|Erie-tó|Ontario-tó|Plitvicei-tavak',
        4: 'Bledi-tó|Bohinji-tó|Lago Maggiore|Zürichi-tó|Neusiedler See|Fertő-tó|Aral-tó|Balkas-tó|Csád-tó|Malawi-tó',
        5: 'Ladoga-tó|Onyega-tó|Vänern|Vättern|Saimaa|Inari-tó|Loch Lomond|Windermere|Krimmli-vízesés|Rajna-vízesés|Gullfoss|Skógafoss',
        6: 'Seljalandsfoss|Dettifoss|Yosemite-vízesés|Tugela-vízesés|Kaieteur-vízesés|Sutherland-vízesés|Nagy-Medve-tó|Nagy-Rabszolga-tó|Winnipeg-tó|Nagy-Sóstó|Tahoe-tó|Crater Lake|Ohridi-tó|Shkodrai-tó|Preszpa-tó',
        7: 'Lugano-tó|Iseo-tó|Trasimeno-tó|Bolsena-tó|Bracciano-tó|Hallstatti-tó|Wolfgangsee|Attersee|Traunsee|Wörthi-tó|Achensee|Königssee|Chiemsee|Starnbergi-tó|Ammersee|Vierwaldstätti-tó|Thuni-tó|Brienzi-tó|Neuchâteli-tó|Isszik-köl|Tonlé Sap|Biwa-tó|Taupo-tó|Eyre-tó|Maracaibo-tó|Nicaragua-tó|Turkana-tó|Albert-tó|Edward-tó|Kivu-tó'
      },
      aliases: {
        'niagara vizeses': 'Niagara',
        'bajkal': 'Bajkál-tó',
        'garda': 'Garda-tó',
        'como': 'Comói-tó',
        'iguazu': 'Iguazú-vízesés',
        'bled': 'Bledi-tó',
        'titicaca': 'Titicaca-tó'
      }
    },
    {
      id: 'alt_teli_sport',
      group: 'altalanos',
      topicTag: 'winter_sport',
      harder: true,
      prompt: 'Téli sportág',
      hint: 'Pl. havas vagy jeges sportág, téli olimpiai versenyszám',
      person: false,
      tiers: {
        1: 'Síelés|Jégkorong|Műkorcsolya|Snowboard|Szánkózás',
        2: 'Síugrás|Biatlon|Sífutás|Bob|Curling|Gyorskorcsolya',
        3: 'Alpesi sí|Rövidpályás gyorskorcsolya|Szkeleton|Jégtánc|Műlesiklás|Óriás-műlesiklás|Lesiklás',
        4: 'Szuperóriás-műlesiklás|Északi összetett|Síakrobatika|Sítúra|Jégmászás|Kutyaszánhajtás',
        5: 'Bandy|Jéglabda|Jégvitorlázás|Hótalpazás|Síkrossz|Snowboardkrossz|Félcső|Slopestyle|Big Air',
        6: 'Mogul|Buckasí|Síbalett|Sírepülés|Szinkronkorcsolya|Jégspeedway|Téli úszás|Hórafting|Sízés|Telemark',
        7: 'Síorientáció|Sítájfutás|Broomball|Ringette|Ice stock|Eisstockschießen|Skijöring|Kitewing|Snowkiting|Monoski|Bi-ski|Para-alpesi sí|Jégpóló|Wok-verseny|Yukigassen|Jéghorgászat|Téli triatlon|Műkorcsolya páros'
      },
      aliases: {
        'hoki': 'Jégkorong',
        'jegkorong': 'Jégkorong',
        'short track': 'Rövidpályás gyorskorcsolya',
        'szlalom': 'Műlesiklás',
        'super-g': 'Szuperóriás-műlesiklás',
        'freestyle si': 'Síakrobatika'
      }
    },
    {
      id: 'alt_gyogynoveny',
      group: 'altalanos',
      topicTag: 'plant',
      harder: true,
      prompt: 'Gyógynövény vagy teafű',
      hint: 'Pl. gyógyteák, főzetek, illóolajok alapanyaga vagy fűszernövény',
      person: false,
      tiers: {
        1: 'Kamilla|Menta|Csalán|Levendula|Csipkebogyó',
        2: 'Hársfa|Citromfű|Zsálya|Kakukkfű|Gyömbér|Aloe vera|Körömvirág',
        3: 'Bodza|Orbáncfű|Borsmenta|Echinacea|Bíbor kasvirág|Cickafark|Eukaliptusz|Ginzeng',
        4: 'Rozmaring|Bazsalikom|Oregánó|Édeskömény|Ánizs|Hibiszkusz|Rooibos|Zöld tea|Fekete tea|Maté',
        5: 'Macskagyökér|Valeriana|Ginkgo biloba|Páfrányfenyő|Lándzsás útifű|Martilapu|Mezei zsurló|Diófalevél|Gyermekláncfű|Pitypang',
        6: 'Máriatövis|Galagonya|Fehér fagyöngy|Szemvidítófű|Fekete nadálytő|Árnika|Kálmos|Üröm|Fehér üröm|Tárkony|Lestyán|Borsikafű|Izsóp|Koriander',
        7: 'Orvosi ziliz|Papsajtmályva|Kerek repkény|Veronika|Szurokfű|Közönséges párlófű|Apróbojtorján|Sárga tárnics|Ezerjófű|Angyalgyökér|Medvehagyma|Medveszőlő|Homoktövis|Fekete áfonya|Vörös áfonya|Szenna|Kutyabenge|Káliumfű|Ashwagandha|Kurkuma|Kardamom|Csillagánizs|Fehér árvacsalán|Kék iringó'
      },
      aliases: {
        'orvosi szekfu': 'Kamilla',
        'kasvirag': 'Bíbor kasvirág',
        'ginkgo': 'Ginkgo biloba',
        'pitypang': 'Gyermekláncfű'
      }
    },
    {
      id: 'alt_textil_anyag',
      group: 'altalanos',
      topicTag: 'material',
      harder: true,
      prompt: 'Textilanyag vagy szövet',
      hint: 'Pl. ruha- vagy lakástextil alapanyag, szövésfajta',
      person: false,
      tiers: {
        1: 'Pamut|Gyapjú|Selyem|Farmer|Bőr',
        2: 'Poliészter|Vászon|Len|Bársony|Csipke|Kasmír|Nejlon',
        3: 'Viszkóz|Elasztán|Lycra|Akril|Flanel|Kordbársony|Szatén|Tüll',
        4: 'Polár|Filc|Nemez|Tweed|Kender|Juta|Frottír|Műbőr|Velúr|Szarvasbőr',
        5: 'Dzsörzé|Sifon|Organza|Taft|Brokát|Damaszt|Batik|Karton|Poplin|Gáz|Muszlin',
        6: 'Merinó|Mohair|Alpaka|Angóra|Krepdesin|Krepp|Gabardin|Zsorzsett|Plüss|Mikroszál|Softshell|Gore-Tex|Neoprén',
        7: 'Bambuszrost|Modal|Lyocell|Tencel|Kupro|Acetat|Poliamid|Polipropilén|Kevlár|Aramid|Kasmírgyapjú|Vikunya|Shetland|Harris tweed|Lóden|Klott|Klopfolt|Káki|Moleskin|Drell|Kanavász|Szizál|Rami|Kapok|Bouclé|Jacquard|Piqué|Voilé|Batist|Chintz|Oszlány'
      },
      aliases: {
        'denim': 'Farmer',
        'nylon': 'Nejlon',
        'kord': 'Kordbársony',
        'jersey': 'Dzsörzé',
        'spandex': 'Elasztán'
      }
    },
    {
      id: 'alt_szerszam',
      group: 'altalanos',
      topicTag: 'tool',
      prompt: 'Szerszám vagy műhelyfelszerelés',
      hint: 'Pl. kéziszerszám, barkácsgép vagy mérőeszköz',
      person: false,
      tiers: {
        1: 'Kalapács|Csavarhúzó|Fűrész|Fogó|Fúrógép',
        2: 'Villáskulcs|Csavarkulcs|Mérőszalag|Vízmérték|Flex|Sarokcsiszoló|Balta|Fejsze',
        3: 'Imbuszkulcs|Harapófogó|Kombinált fogó|Csípőfogó|Reszelő|Véső|Gyalú|Spakli|Kőműveskanál',
        4: 'Dekopírfűrész|Körfűrész|Láncfűrész|Csiszológép|Hegesztőgép|Forrasztópáka|Satu|Csavarszorító|Tűzőgép',
        5: 'Dugókulcs|Racsnis kulcs|Csőfogó|Franciakulcs|Svéd fogó|Blankoló|Krimpelő|Fázisceruza|Multiméter|Tolómérő',
        6: 'Fúrókalapács|Ütvecsavarozó|Hőlégfúvó|Ragasztópisztoly|Festékszóró|Gérvágó|Felsőmaró|Orrfűrész|Lombfűrész|Kézi gyalu|Pontozó|Központfúró',
        7: 'Mikrométer|Szögmérő|Derékszög|Körző|Függőón|Kicsapózsinór|Üllő|Kovácsfogó|Szeghúzó|Pajszer|Feszítővas|Ácsfejsze|Szekerce|Kacorkés|Metszőolló|Ágvágó|Sövényvágó|Kapa|Ásó|Lapát|Gereblye|Villa|Kasza|Sarló|Kaszakő|Menetfúró|Menetmetsző|Dörzsár|Kihúzó|Csapágylehúzó'
      },
      aliases: {
        'furo': 'Fúrógép',
        'imbusz': 'Imbuszkulcs',
        'flex': 'Sarokcsiszoló',
        'subler': 'Tolómérő',
        'pajszer': 'Feszítővas'
      }
    },
    {
      id: 'alt_idojaras',
      group: 'altalanos',
      topicTag: 'weather',
      harder: true,
      prompt: 'Időjárási jelenség vagy szélfajta',
      hint: 'Pl. csapadékforma, viharfajta, optikai légköri jelenség vagy neves szél',
      person: false,
      tiers: {
        1: 'Eső|Hó|Villám|Szivárvány|Tornádó|Hurrikán',
        2: 'Jégeső|Köd|Zivatar|Vihar|Szél|Fagy|Dér|Hóvihar',
        3: 'Tájfun|Ciklon|Anticiklon|Sarki fény|Ónos eső|Hózápor|Felhőszakadás|Aszály|Hőhullám',
        4: 'Monszun|Passzátszél|Főn|Bóra|Misztrál|Sirokkó|Zúzmara|Harmat|Pára|Délibáb',
        5: 'Szupercella|Tölcsérfelhő|Víztölcsér|Porördög|Homokvihar|Hóátfúvás|Szélvihar|Hidegfront|Melegfront|Okklúziós front',
        6: 'Gömbfény|Gömbvillám|Szent Elmo tüze|Haló|Melléknap|Ködív|Brocken-kísértet|Zöld villanás|Kettős szivárvány|Hódara|Jégdara|Szemerkélő eső',
        7: 'Tramontana|Levant|Khamszin|Harmattan|Chinook|Santa Ana|Zonda|Pampero|Buran|Blizzard|Derecho|Haboob|Squall line|Cumulonimbus|Cirrus|Stratus|Cumulus|Nimbostratus|Mammatus|Lenticularis|Kelvin–Helmholtz-felhő|Virga|Katabatikus szél|Főnszél|Hőmérsékleti inverzió|El Niño|La Niña'
      },
      aliases: {
        'aurora borealis': 'Sarki fény',
        'mennydorges': 'Zivatar',
        'bura': 'Bóra',
        'mistral': 'Misztrál'
      }
    },
    {
      id: 'alt_legitarsasag_repter',
      group: 'altalanos',
      topicTag: 'aviation',
      harder: true,
      prompt: 'Nemzetközi légitársaság vagy nagy repülőtér',
      hint: 'Pl. polgári légitársaság vagy világhírű repülőtér',
      person: false,
      tiers: {
        1: 'Lufthansa|Ryanair|Emirates|Heathrow|JFK',
        2: 'British Airways|Air France|KLM|Turkish Airlines|Qatar Airways|Ferihegy|Charles de Gaulle',
        3: 'Delta|United Airlines|American Airlines|Swiss|Austrian Airlines|EasyJet|LOT|Schiphol|Frankfurt',
        4: 'Singapore Airlines|Etihad|ANA|Japan Airlines|Qantas|Air Canada|Iberia|TAP|SAS|Finnair|Changi|Haneda',
        5: 'Malév|Alitalia|ITA Airways|Aegean|Vueling|Norwegian|Eurowings|Volaris|LAX|Gatwick|Barajas|Fiumicino|Narita',
        6: 'Korean Air|Cathay Pacific|EVA Air|Thai Airways|Malaysia Airlines|Air India|El Al|Royal Jordanian|EgyptAir|Ethiopian Airlines|LATAM|Aeroméxico|O’Hare|Atlanta|Incheon|Dubai|Doha|El Prat',
        7: 'Air New Zealand|Icelandair|Aer Lingus|Brussels Airlines|Croatia Airlines|Air Serbia|TAROM|Air Baltic|Smartwings|Pegasus|SunExpress|JetBlue|Southwest|Alaska Airlines|WestJet|Avianca|Copa Airlines|Gol|Azul|Saudia|Oman Air|Gulf Air|Vietnam Airlines|Garuda Indonesia|Philippine Airlines|Stansted|Luton|Orly|Malpensa|Zaventem|Kloten|Schwechat|Arlanda|Kastrup|Václav Havel'
      },
      aliases: {
        'budapest airport': 'Ferihegy',
        'liszt ferenc repuloter': 'Ferihegy',
        'cdg': 'Charles de Gaulle',
        'lhr': 'Heathrow',
        'ams': 'Schiphol',
        'british': 'British Airways'
      }
    },
    {
      id: 'alt_skandinav_balti',
      group: 'altalanos',
      topicTag: 'city',
      harder: true,
      prompt: 'Skandináv vagy balti város',
      hint: 'Pl. város Svédországban, Norvégiában, Dániában, Finnországban, Izlandon vagy a Baltikumban',
      person: false,
      tiers: {
        1: 'Stockholm|Oslo|Koppenhága|Helsinki|Reykjavík',
        2: 'Tallinn|Riga|Vilnius|Göteborg|Malmö|Bergen|Tampere',
        3: 'Aarhus|Trondheim|Stavanger|Turku|Uppsala|Tromsø|Kaunas',
        4: 'Odense|Aalborg|Oulu|Rovaniemi|Tartu|Klaipėda|Jūrmala|Daugavpils|Espoo|Vantaa',
        5: 'Linköping|Örebro|Västerås|Helsingborg|Norrköping|Umeå|Luleå|Kiruna|Lund|Kristiansand|Drammen|Fredrikstad|Ålesund|Bodø|Narvik',
        6: 'Jyväskylä|Kuopio|Lahti|Pori|Vaasa|Joensuu|Lappeenranta|Akureyri|Keflavík|Esbjerg|Randers|Kolding|Roskilde|Helsingør|Pärnu|Narva|Šiauliai|Panevėžys|Liepāja|Ventspils',
        7: 'Visby|Kalmar|Karlstad|Gävle|Sundsvall|Östersund|Jönköping|Borås|Eskilstuna|Halmstad|Lillehammer|Hamar|Molde|Haugesund|Sandefjord|Tønsberg|Hammerfest|Alta|Longyearbyen|Kemi|Kajaani|Kotka|Rauma|Porvoo|Mariehamn|Odessa|Vejle|Horsens|Varde|Ribe|Billund|Skagen|Viljandi|Haapsalu|Kuressaare|Jelgava|Valmiera|Cēsis|Sigulda|Alytus|Marijampolė|Palanga|Trakai|Druskininkai'
      },
      aliases: {
        'goteborg': 'Göteborg',
        'tromso': 'Tromsø',
        'reykjavik': 'Reykjavík',
        'malmo': 'Malmö'
      }
    },
    {
      id: 'alt_vizisport_hajo',
      group: 'altalanos',
      topicTag: 'water_sport',
      harder: true,
      prompt: 'Vízisport vagy vízi jármű',
      hint: 'Pl. vízi sportág vagy hajótípus a csónaktól az óceánjáróig',
      person: false,
      tiers: {
        1: 'Úszás|Vízilabda|Kajak|Kenu|Vitorlás|Csónak',
        2: 'Evezés|Szörf|Búvárkodás|Jacht|Komp|Tengeralattjáró|Óceánjáró',
        3: 'SUP|Jet-ski|Vízisí|Wakeboard|Rafting|Katamarán|Gondola|Motorcsónak|Műugrás',
        4: 'Kitesurf|Windsurf|Szinkronúszás|Sárkányhajó|Tutaj|Dereglye|Uszály|Jégtörő|Repülőgép-hordozó',
        5: 'Gálya|Karavella|Fregatt|Galleon|Klipper|Gőzhajó|Szárnyashajó|Légpárnás hajó|Tankhajó|Konténerhajó',
        6: 'Skiff|Kielboat|Laser|Optimist|470-es|Finn dingi|Trimarán|Bárka|Kutter|Szkúner|Brigg|Korvett|Romboló|Cirkáló|Csatahajó',
        7: 'Víz alatti rögbi|Víz alatti hoki|Uszonyos úszás|Szabadtüdős merülés|Apnea|Flyboard|Bodyboard|Skimboard|Wakesurf|Kajakpóló|Vadvízi evezés|Kanyoning|Szkiff|Kormányos négyes|Nyolcas|Pirog|Dzsunka|Dhau|Feluka|Sampan|Birema|Trirema|Drakkar|Kogge|Hulk|Sloop|Ketch|Yawl|Bathyscaph|Búvárharang'
      },
      aliases: {
        'jetski': 'Jet-ski',
        'vizisi': 'Vízisí',
        'buvarkodas': 'Búvárkodás',
        'szorf': 'Szörf',
        'vitorlazas': 'Vitorlás'
      }
    },
    {
      id: 'alt_usa_allam',
      group: 'altalanos',
      topicTag: 'region',
      harder: true,
      prompt: 'Amerikai szövetségi állam (USA)',
      hint: 'Pl. az Amerikai Egyesült Államok 50 államának egyike',
      person: false,
      tiers: {
        1: 'Kalifornia|Texas|Florida|New York|Hawaii',
        2: 'Alaszka|Nevada|Arizona|Illinois|Washington|Colorado|Georgia',
        3: 'Ohio|Pennsylvania|Michigan|Massachusetts|Virginia|Észak-Karolina|New Jersey|Oregon',
        4: 'Tennessee|Louisiana|Utah|Új-Mexikó|Minnesota|Wisconsin|Indiana|Missouri|Maryland|Alabama',
        5: 'Montana|Wyoming|Idaho|Kansas|Nebraska|Oklahoma|Iowa|Arkansas|Mississippi|Kentucky|Dél-Karolina|Connecticut',
        6: 'Maine|Vermont|New Hampshire|Rhode Island|Delaware|Nyugat-Virginia|Észak-Dakota|Dél-Dakota',
        7: 'California|Alaska|New Mexico|North Carolina|South Carolina|North Dakota|South Dakota|West Virginia'
      },
      aliases: {
        'cali': 'Kalifornia',
        'ny': 'New York',
        'tx': 'Texas',
        'fl': 'Florida',
        'mass': 'Massachusetts'
      }
    },
    {
      id: 'alt_balkani_varos',
      group: 'altalanos',
      topicTag: 'city',
      harder: true,
      prompt: 'Balkáni vagy közép-európai város',
      hint: 'Pl. város Horvátországban, Szerbiában, Romániában, Szlovákiában, Csehországban, Lengyelországban vagy a Balkánon',
      person: false,
      tiers: {
        1: 'Prága|Krakkó|Zágráb|Belgrád|Dubrovnik|Athén',
        2: 'Pozsony|Varsó|Ljubljana|Split|Szófia|Bukarest|Szarajevó',
        3: 'Brno|Gdańsk|Wrocław|Kassa|Kolozsvár|Zára|Pula|Rijeka|Újvidék|Szaloniki',
        4: 'Ostrava|Plzeň|Poznań|Łódź|Katowice|Temesvár|Brassó|Nagyszeben|Nagyszombat|Zsolna|Maribor|Mostar|Kotor|Ohrid',
        5: 'Karlovy Vary|Český Krumlov|Olomouc|Zakopane|Lublin|Szczecin|Białystok|Eperjes|Besztercebánya|Nyitra|Eszék|Šibenik|Trogir|Rovinj|Szabadka|Niš|Plovdiv|Várna|Burgasz',
        6: 'Tirana|Szkopje|Podgorica|Pristina|Banja Luka|Kragujevac|Poreč|Opatija|Makarska|Korčula|Hvar|Bled|Koper|Piran|Celje|Iași|Konstanca|Craiova|Nagyvárad|Arad|Marosvásárhely|Patrasz|Iráklio',
        7: 'Kutná Hora|Liberec|České Budějovice|Hradec Králové|Pardubice|Toruń|Bydgoszcz|Gdynia|Sopot|Rzeszów|Kielce|Olsztyn|Opole|Poprád|Trencsén|Vukovár|Varasd|Károlyváros|Brăila|Galați|Ploiești|Pitești|Suceava|Segesvár|Gyulafehérvár|Prizren|Peja|Shkodra|Durrës|Vlora|Berat|Gjirokastra|Bitola|Veliko Tarnovo|Ruse|Sztara Zagora|Kalamata|Kavala|Joánina|Lárisza|Vólosz'
      },
      aliases: {
        'bratislava': 'Pozsony',
        'zadar': 'Zára',
        'novi sad': 'Újvidék',
        'subotica': 'Szabadka',
        'cluj': 'Kolozsvár',
        'timisoara': 'Temesvár',
        'kosice': 'Kassa',
        'thesszaloniki': 'Szaloniki'
      }
    },
    {
      id: 'alt_hegyseg_vilag',
      group: 'altalanos',
      topicTag: 'mountain',
      harder: true,
      prompt: 'Európán kívüli hegység vagy hegycsúcs',
      hint: 'Pl. hegyvonulat vagy híres csúcs Ázsiában, Amerikában, Afrikában vagy Óceániában',
      person: false,
      tiers: {
        1: 'Himalája|Mount Everest|Andok|Sziklás-hegység|Kilimandzsáró',
        2: 'K2|Fudzsi|Aconcagua|Atlasz-hegység|Karakoram|Appalache-hegység',
        3: 'Denali|McKinley|Annapurna|Kancsendzönga|Nanga Parbat|Lhoce|Makalu|Sierra Nevada|Kaskád-hegység',
        4: 'Pamír|Tien-san|Altaj|Hindukus|Zagrosz|Taurus|Drakensberg|Sárkány-hegység|Déli-Alpok|Nagy-Vízválasztó-hegység',
        5: 'Csomolungma|Dhaulagiri|Manaszlu|Cso-Oju|Gasherbrum|Broad Peak|Sisapangma|Logan-hegy|Orizaba|Huascarán|Alpamayo|Fitz Roy',
        6: 'Vinson-masszívum|Puncak Jaya|Kosciuszko|Cook-hegy|Aoraki|Kenya-hegy|Ruwenzori|Meru|Toukbal|Tibeszti|Ahaggar|Kunlun|Csilian-san|Khingán|Szihote-Aliny|Verhojanszki-hegység|Sztanovoj-hegység',
        7: 'Nanda Devi|Kamet|Rakaposhi|Masherbrum|Muztagh Ata|Kongur|Iszmoil Szomonij-csúcs|Győzelem-csúcs|Kán-Tengri|Beluha|Damávand|Ararát|Hermon|Sínai-hegy|Roraima|Chimborazo|Cotopaxi|Illimani|Sajama|Ojos del Salado|Mercedario|Whitney|Elbert|Rainier|Hood|Shasta|Robson|Fairweather|Saint Elias|Erebus'
      },
      aliases: {
        'everest': 'Mount Everest',
        'rockies': 'Sziklás-hegység',
        'fuji': 'Fudzsi',
        'mt kenya': 'Kenya-hegy',
        'ararat': 'Ararát'
      }
    }
  );
})(typeof globalThis !== 'undefined' ? globalThis : window);
