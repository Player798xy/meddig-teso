(function (root) {
  root.MEDDIG_CATEGORIES = root.MEDDIG_CATEGORIES || [];
  root.MEDDIG_CATEGORIES.push(
    {
      "id": "alt_eu_fovaros",
      "group": "altalanos",
      "topicTag": "capital",
      "style": "concrete",
      "prompt": "Európai főváros",
      "hint": "Pl. egy szomszédos vagy távolabbi európai ország fővárosa",
      "person": false,
      "wikiHints": [
        "europai orszagok fovarosai",
        "fovaros",
        "orszag fovarosa",
        "allam fovarosa"
      ],
      "tiers": {
        "1": "Budapest|Bécs|Párizs|London|Berlin|Róma|Madrid",
        "2": "Prága|Pozsony|Varsó|Bukarest|Belgrád|Zágráb|Amszterdam|Brüsszel|Athén|Lisszabon",
        "3": "Ljubljana|Szófia|Kijev|Stockholm|Oslo|Koppenhága|Helsinki|Dublin|Bern|Moszkva",
        "4": "Vilnius|Riga|Tallinn|Luxembourg|Reykjavík|Szarajevó|Szkopje|Podgorica|Tirana|Chisinau|Kisinyov",
        "5": "Valletta|Nicosia|Andorra la Vella|Monaco|San Marino|Vaduz|Minszk|Pristina|Vatikán",
        "6": "Tbiliszi|Jereván|Baku|Ankara|Nur-Szultán",
        "7": "Tórshavn|Nuuk|Mariehamn|Douglas|Saint Helier|Saint Peter Port|Gibraltár|Longyearbyen"
      },
      "aliases": {
        "vienna": "Bécs",
        "paris": "Párizs",
        "rome": "Róma",
        "prague": "Prága",
        "bratislava": "Pozsony",
        "warsaw": "Varsó",
        "bucharest": "Bukarest",
        "belgrade": "Belgrád",
        "zagreb": "Zágráb",
        "brussels": "Brüsszel",
        "athens": "Athén",
        "lisbon": "Lisszabon",
        "sofia": "Szófia",
        "kyiv": "Kijev",
        "kiev": "Kijev",
        "copenhagen": "Koppenhága",
        "moscow": "Moszkva",
        "reykjavik": "Reykjavík",
        "sarajevo": "Szarajevó",
        "skopje": "Szkopje",
        "kisinyov": "Kisinyov",
        "vatikanvaros": "Vatikán",
        "luxemburg": "Luxembourg"
      }
    },
    {
      "id": "alt_allat",
      "group": "altalanos",
      "topicTag": "animal",
      "style": "concrete",
      "prompt": "Állat",
      "hint": "Pl. emlős, hüllő, tengeri élőlény vagy rovar",
      "person": false,
      "basic": true,
      "wikiHints": [
        "allatfaj",
        "emlos",
        "hullo",
        "hullok",
        "keteltu",
        "halak",
        "rovar",
        "izeltlabu",
        "puhatestu",
        "gerinces",
        "ragadozo",
        "novenyevo",
        "madarfaj",
        "allatvilag"
      ],
      "tiers": {
        "1": "Kutya|Macska|Oroszlán|Tigris|Elefánt|Ló|Medve",
        "2": "Farkas|Róka|Zsiráf|Zebra|Majom|Kenguru|Panda|Delfin|Cápa|Bálna|Kígyó|Béka|Nyúl|Szarvas",
        "3": "Leopárd|Gepárd|Párduc|Jaguár|Víziló|Orrszarvú|Krokodil|Teknős|Pillangó|Csiga|Sün|Mókus|Borz|Őz|Vaddisznó|Bölény|Teve|Láma|Koala|Jegesmedve|Pingvin|Fóka",
        "4": "Gorilla|Csimpánz|Orángután|Pávián|Hiéna|Sakál|Hiúz|Vidra|Hód|Görény|Menyét|Nyest|Mosómedve|Vörös panda|Tapír|Hangyász|Lajhár|Tatu|Sül|Kacsacsőrű emlős|Polip|Tintahal|Rák|Medúza",
        "5": "Okapi|Szurikáta|Kapibara|Csincsilla|Tengerimalac|Hörcsög|Patkány|Egér|Vakond|Denevér|Kaméleon|Leguán|Gekkó|Varánusz|Komodói sárkány|Aligátor|Szalamandra|Gőte|Axolotl|Rája|Kardhal|Lazac|Harcsa|Ponty|Csuka",
        "6": "Rozsomák|Pézsmatulok|Szajga|Kőszáli kecske|Zerge|Muflon|Dámszarvas|Jávorszarvas|Rénszarvas|Karibu|Alpaka|Vikunya|Puma|Ocelot|Szervál|Karakál|Fossa|Lemur|Makimajom|Gibbon|Mandrill|Pók|Skorpió|Szarvasbogár|Imádkozó sáska|Szitakötő|Méh|Darázs|Hangya|Katica",
        "7": "Tarsier|Aye-aye|Kinkaju|Binturong|Nyílméregbéka|Narvál|Beluga|Lamantin|Dugong|Tengeri tehén|Tengeri vidra|Kardszárnyú delfin|Kék bálna|Bálnacápa|Pörölycápa|Manta rája|Tűzhal|Bohóchal|Csikóhal|Tengeri csillag|Tengeri sün|Korall|Kékgyűrűs polip|Nautilus|Tőrfarkú rák|Sügér|Keszeg|Fogas|Süllő|Kecsege|Viza|Angolna|Muréna|Kobra|Mamba|Csörgőkígyó|Anakonda|Pitón|Vipera|Sikló"
      },
      "aliases": {
        "cica": "Macska",
        "eb": "Kutya",
        "kameleon": "Kaméleon",
        "vizilo": "Víziló",
        "orrszarvu": "Orrszarvú",
        "rinocerosz": "Orrszarvú",
        "gepard": "Gepárd",
        "orka": "Kardszárnyú delfin",
        "kardszarnyu delfin": "Kardszárnyú delfin",
        "komodoi varanusz": "Komodói sárkány",
        "kenguru": "Kenguru",
        "csiga": "Csiga",
        "lepke": "Pillangó",
        "pillango": "Pillangó"
      }
    },
    {
      "id": "alt_gyumolcs_zoldseg",
      "group": "altalanos",
      "topicTag": "produce",
      "style": "concrete",
      "prompt": "Gyümölcs vagy zöldség",
      "hint": "Pl. gyümölcs, bogyós, hüvelyes vagy zöldségféle",
      "person": false,
      "basic": true,
      "wikiHints": [
        "gyumolcs",
        "zoldseg",
        "bogyos",
        "citrus",
        "novenyfaj",
        "termesztes",
        "eheto",
        "fuszernoveny",
        "gumos",
        "huvelyes",
        "kaposzta"
      ],
      "tiers": {
        "1": "Alma|Banán|Narancs|Eper|Paradicsom|Krumpli|Burgonya|Répa|Sárgarépa",
        "2": "Körte|Szőlő|Barack|Őszibarack|Sárgabarack|Cseresznye|Meggy|Citrom|Görögdinnye|Sárgadinnye|Uborka|Paprika|Hagyma|Vöröshagyma|Fokhagyma",
        "3": "Málna|Szeder|Áfonya|Ribizli|Szilva|Ananász|Kivi|Mangó|Mandarin|Grépfrút|Káposzta|Saláta|Brokkoli|Karfiol|Borsó|Zöldborsó|Bab|Kukorica|Tök|Cukkini",
        "4": "Spenót|Sóska|Retek|Zeller|Petrezselyem|Karalábé|Padlizsán|Cékla|Édesburgonya|Gomba|Póréhagyma|Lilahagyma|Metélőhagyma|Snidling|Kelbimbó|Kelkáposzta|Spárga|Avokádó|Gránátalma|Datolya|Füge",
        "5": "Egres|Köszméte|Fekete ribizli|Vörös áfonya|Földiszeder|Nektarin|Birs|Birsalma|Naspolya|Som|Galagonya|Csipkebogyó|Papaja|Maracuja|Passiógyümölcs|Licsi|Kókusz|Pomelo|Lime",
        "6": "Sütőtök|Patisszon|Csillagtök|Rukkola|Madársaláta|Endívia|Radicchio|Cikória|Fekete retek|Jégcsapretek|Paszternák|Torma|Édeskömény|Rebarbara|Articsóka|Mángold|Pak choi|Csicseriborsó|Lencse|Vöröslencse|Szójabab|Zöldbab",
        "7": "Kumquat|Kaki|Datolyaszilva|Hurma|Sárkánygyümölcs|Pitaja|Karambola|Csillaggyümölcs|Durián|Mangosztán|Rambután|Guava|Cserimoja|Kiwano|Fügekaktusz|Jujuba|Fanyarka|Homoktövis|Berkenye|Fekete berkenye|Kökény|Bodza|Zöldspárga|Fehér répa|Tarlórépa|Csicsóka|Vízitorma|Bambuszrügy|Okra|Bámia|Batáta|Manióka|Táró|Jamszgyökér"
      },
      "aliases": {
        "krumpli": "Burgonya",
        "repa": "Sárgarépa",
        "hagyma": "Vöröshagyma",
        "barack": "Őszibarack",
        "dinnye": "Görögdinnye",
        "grapefruit": "Grépfrút",
        "kaki": "Datolyaszilva",
        "batata": "Édesburgonya",
        "edeskrumpli": "Édesburgonya",
        "snidling": "Metélőhagyma",
        "koszmete": "Egres"
      }
    },
    {
      "id": "alt_szakma",
      "group": "altalanos",
      "topicTag": "job",
      "style": "concrete",
      "prompt": "Szakma vagy foglalkozás",
      "hint": "Pl. kézműves, irodai, egészségügyi vagy műszaki hivatás",
      "person": false,
      "basic": true,
      "wikiHints": [
        "foglalkozas",
        "szakma",
        "hivatas",
        "mesterseg",
        "munkakor",
        "iparag"
      ],
      "tiers": {
        "1": "Orvos|Tanár|Rendőr|Tűzoltó|Ügyvéd|Mérnök|Programozó",
        "2": "Szakács|Séf|Pincér|Pék|Hentes|Asztalos|Villanyszerelő|Vízvezeték-szerelő|Ács|Kőműves|Sofőr|Buszvezető|Taxisofőr|Futár|Takarító|Pilóta|Ápoló|Nővér|Fogorvos|Gyógyszerész",
        "3": "Könyvelő|Újságíró|Fotós|Színész|Énekes|Zenész|Festő|Fodrász|Kozmetikus|Autószerelő|Építész|Bíró|Katona|Postás|Eladó|Pénztáros|Ügyfélszolgálatos|Titkárnő|Asszisztens|Kamionsofőr|Mentős|Recepciós|Raktáros|Varrónő|Szabó",
        "4": "Állatorvos|Sebész|Pszichológus|Pszichiáter|Fizioterapeuta|Gyógytornász|Dietetikus|Személyi edző|Logopédus|Óvónő|Pedagógus|Egyetemi tanár|Kutató|Biológus|Kémikus|Fizikus|Matematikus|Csillagász|Geológus|Régész|Történész|Levélttáros|Könyvtáros|Közgazdász|Marketinges|HR-es|Ingatlanközvetítő",
        "5": "Lakatos|Eszerályos|Esztergályos|Hegesztő|Bádogos|Tetőfedő|Burkoló|Szobafestő|Mázoló|Kertész|Erdész|Vadász|Halász|Mezőgazdász|Borász|Méhész|Cukrász|Pultos|Bártender|Barista|Sommelier|Polgármester|Villamosvezető|Gázszerelő|Klímaszerelő|Hűtőszerelő|Karosszérialakatos|Autófényező|Gumis|Kárpitos|Cipész|Üveges",
        "6": "Stewardess|Légiutas-kísérő|Mozdonyvezető|Kalauz|Jegyző|Közjegyző|Végrehajtó|Adótanácsadó|Könyvvizsgáló|Bróker|Befektetési bankár|Projektmenedzser|Rendszergazda|Kiberbiztonsági szakértő|Grafikus|UX tervező|Operatőr|Vágó|Hangmérnök|Rendező|Dramaturg|Optikus|Fogtechnikus|Szociális munkás|Tolmács|Fordító|Idegenvezető|Pénzügyi tanácsadó|Biztosítási ügynök|Mentőtiszt|Gépkezelő|Daruvezető",
        "7": "Órás|Aranyműves|Ötvös|Kovács|Patkolókovács|Bognár|Kádár|Fazekas|Szűcs|Takács|Tímár|Üvegfúvó|Restaurátor|Hangszerkészítő|Lantkészítő|Kéményseprő|Bányász|Tűzszerész|Búvár|Légiforgalmi irányító|Hajóskapitány|Tengerész|Karmester|Koreográfus|Szinkronszínész|Kaszkadőr|Detektív|Magánnyomozó|Aktuárius|Statisztikus|Bioinformatikus|Epidemiológus|Radiológus|Aneszteziológus|Patológus|Szülész|Bába|Politológus|Szociológus|Kőfaragó"
      },
      "aliases": {
        "doktor": "Orvos",
        "fejleszto": "Programozó",
        "informatikus": "Programozó",
        "szoftverfejleszto": "Programozó",
        "nover": "Ápoló",
        "polgarmester": "Polgármester",
        "ovono": "Óvónő",
        "sef": "Szakács",
        "fodrasz": "Fodrász",
        "stewardess": "Légiutas-kísérő",
        "legiforgalmi iranyito": "Légiforgalmi irányító",
        "buszsofor": "Buszvezető",
        "busz vezeto": "Buszvezető",
        "autobusz vezeto": "Buszvezető",
        "autobuszesofor": "Buszvezető",
        "autobusz sofor": "Buszvezető",
        "taxis": "Taxisofőr",
        "kamionos": "Kamionsofőr",
        "mento": "Mentős",
        "mentoapoló": "Mentős",
        "mentoapolo": "Mentős"
      }
    },
    {
      "id": "alt_sportag",
      "group": "altalanos",
      "topicTag": "sport",
      "style": "concrete",
      "prompt": "Sportág",
      "hint": "Pl. labdajáték, küzdősport, vízisport vagy téli sport",
      "person": false,
      "wikiHints": [
        "sportag",
        "olimpiai sport",
        "labdajatek",
        "kuzdosport",
        "vizisport",
        "teli sport",
        "atletika",
        "csapatsport",
        "versenysport"
      ],
      "tiers": {
        "1": "Labdarúgás|Foci|Kosárlabda|Tenisz|Úszás|Kézilabda|Vízilabda",
        "2": "Röplabda|Atlétika|Kajak-kenu|Vívás|Torna|Box|Ökölvívás|Kerékpározás|Jégkorong|Hoki|Asztalitenisz|Pingpong|Forma-1|Autóversenyzés",
        "3": "Birkózás|Dzsiudzsicu|Cselgáncs|Judo|Karate|Taekwondo|Kajak|Kenu|Evezés|Vitorlázás|Síelés|Műkorcsolya|Gyorskorcsolya|Golf|Tollaslabda|Fallabda|Squash|Rögbi|Amerikai futball|Baseball",
        "4": "Öttusa|Triatlon|Maraton|Súlylökés|Gerelyhajítás|Magasugrás|Távolugrás|Rúdugrás|Súlyemelés|Sportlövészet|Íjászat|Lovaglás|Díjlovaglás|Díjugratás|Szinkronúszás|Műugrás|Hosszútávúszás|Biatlon|Sífutás|Síugrás|Snowboard",
        "5": "Floorball|Gyeplabda|Jéglabda|Curling|Bob|Szánkó|Szkeleton|Bobszánkó|Rövidpályás gyorskorcsolya|Korcsolyázás|Görkorcsolya|Gördeszkázás|BMX|Mountain bike|Országúti kerékpár|Pályakerékpár|Crossfit|Kettőspáros evezés|Sárkányhajózás|Kitesurf|Szörf|Hullámlovaglás",
        "6": "Krikett|Lacrosse|Póló|Lovaspóló|Snooker|Biliárd|Darts|Bowling|Teke|Petanque|Bocsa|Korfball|Strandfoci|Strandröplabda|Strandkézilabda|Ritmikus gimnasztika|Trambulin|Falmaszás|Sportmászás|Bouldering|Tájfutás|Kempo|Kick-box|Muay thai|MMA|Szumó",
        "7": "Sepak takraw|Kabaddi|Pelota|Hurling|Gael futball|Padel|Pickleball|Párbajtőr|Tőr|Kardvívás|Kétkezes evezés|Légiakrobatika|Siklóernyőzés|Vitorlázórepülés|Műrepülés|Rally|Motokrossz|Enduro|Speedway|Salakmotor|Vízisí|Wakeboard|Búvárkodás|Szabadtüdős merülés|Hőlégballonozás|Északi összetett|Jégtánc|Sziklamászás|Kötélhúzás|Célbalövés|Skeet|Trap"
      },
      "aliases": {
        "foci": "Labdarúgás",
        "pingpong": "Asztalitenisz",
        "hoki": "Jégkorong",
        "box": "Ökölvívás",
        "boksz": "Ökölvívás",
        "judo": "Cselgáncs",
        "kosar": "Kosárlabda",
        "kezi": "Kézilabda",
        "vizipolo": "Vízilabda",
        "squash": "Fallabda",
        "f1": "Forma-1",
        "falmaszas": "Sportmászás"
      }
    },
    {
      "id": "alt_madar",
      "group": "altalanos",
      "topicTag": "bird",
      "style": "concrete",
      "prompt": "Madár",
      "hint": "Pl. énekesmadár, ragadozó, vízimadár vagy egzotikus madár",
      "person": false,
      "wikiHints": [
        "madarfaj",
        "madarak",
        "madarfajok",
        "enekesmadar",
        "ragadozomadar",
        "vizimadar",
        "verebalaku",
        "galambfelek",
        "solyomfelek",
        "bagolyfelek",
        "harkaly"
      ],
      "tiers": {
        "1": "Galamb|Veréb|Sas|Gólya|Hattyú|Bagoly|Kacsa|Varjú",
        "2": "Fecske|Rigó|Fekete rigó|Cinke|Széncinke|Harkály|Fácán|Páva|Papagáj|Pingvin|Sirály|Strucc|Flamingó|Pulyka|Tyúk|Kakas|Liba",
        "3": "Sólyom|Vércse|Héja|Karvaly|Ölyv|Keselyű|Holló|Szarka|Csóka|Szajkó|Seregély|Pacsirta|Fülemüle|Vörösbegy|Kakukk|Búbos banka|Jégmadár|Gém|Szürke gém|Kócsag|Kormorán|Pelikán|Gödény|Daru",
        "4": "Szirti sas|Rétisas|Parlagi sas|Vándorsólyom|Kerecsensólyom|Uhu|Gyöngybagoly|Macskabagoly|Fülesbagoly|Kuvik|Túzok|Fogoly|Fürj|Bíbic|Szalonka|Gólyatöcs|Gulipán|Lile|Búbos vöcsök|Kárókatona|Tőkés réce|Nyári lúd|Albatrosz|Fregattmadár",
        "5": "Tukán|Kolibri|Ara|Kakadu|Hullámos papagáj|Nimfapapagáj|Kanári|Pinty|Zöldike|Tengelic|Süvöltő|Csíz|Ökörszem|Királyka|Csuszka|Fakusz|Barázdabillegető|Rozsdafarkú|Kerti rozsdafarkú|Sárgarigó|Csonttollú|Gyurgyalag|Lappantyú|Sarlósfecske",
        "6": "Emu|Kazuár|Nandu|Kivi|Kakapó|Kea|Lunda|Hoacin|Kígyászkeselyű|Titkármadár|Királypingvin|Császárpingvin|Marabu|Íbisz|Kanálcsőrű gém|Bölömbika|Haris|Vízirigó|Zöld küllő|Fekete harkály|Nagy fakopáncs|Búbos pacsirta|Mezei pacsirta|Kék vércse",
        "7": "Billegető|Bajszos sármány|Citromsármány|Kenderike|Keresztcsőrű|Meggyvágó|Léprigó|Énekes rigó|Fenyőrigó|Kék cinege|Fenyvescinege|Barátcinege|Őszapó|Függőcinege|Barkóscinege|Kerti poszáta|Barátposzáta|Nádirigó|Foltos nádiposzáta|Csilpcsalpfüzike|Fitiszfüzike|Tövisszúró gébics|Nagy őrgébics|Kék begymadár|Kékbegy|Kőforgató|Piroscsőrű csóka|Kék csóka|Vörös kánya|Barna kánya|Halászsas|Kígyászölyv|Békászó sas|Darázsölyv|Rétihéja|Fehér gólya|Fekete gólya|Dankasirály|Küszvágó csér|Kis csér|Füsti fecske|Molnárfecske|Partifecske|Sarki lúd|Vörösnyakú lúd|Cigányréce|Üstökösréce"
      },
      "aliases": {
        "csirke": "Tyúk",
        "bubosbanka": "Búbos banka",
        "jegmadar": "Jégmadár",
        "sargargo": "Sárgarigó",
        "kakapo": "Kakapó",
        "tokes rece": "Tőkés réce",
        "szencinke": "Széncinke",
        "fusti fecske": "Füsti fecske"
      }
    },
    {
      "id": "alt_fa_virag",
      "group": "altalanos",
      "topicTag": "plant",
      "style": "concrete",
      "prompt": "Fa vagy virág",
      "hint": "Pl. lombhullató fa, fenyő, kerti vagy vadvirág",
      "person": false,
      "wikiHints": [
        "novenyfaj",
        "viragos noveny",
        "viragok",
        "lombhullato",
        "fenyofelek",
        "disznoveny",
        "cserje",
        "cserjek",
        "fafaj",
        "gyogynoveny",
        "novenytan",
        "lombos fa"
      ],
      "tiers": {
        "1": "Tölgy|Tölgyfa|Fenyő|Fenyőfa|Rózsa|Tulipán|Napraforgó",
        "2": "Nyírfa|Bükk|Bükkfa|Hárs|Hársfa|Fűzfa|Szomorúfűz|Akác|Hóvirág|Ibolya|Liliom|Szegfű|Margaréta|Pipacs|Pitypang|Gyermekláncfű",
        "3": "Juhar|Juharfa|Gesztenye|Vadgesztenye|Diófa|Almafa|Cseresznyefa|Meggyfa|Barackfa|Szilvafa|Körtefa|Kőris|Éger|Nyárfa|Pálma|Orchidea|Nárcisz|Jácint|Krizantém|Levendula|Muskátli|Kaktusz",
        "4": "Ciprus|Cédrus|Lucfenyő|Erdeifenyő|Feketefenyő|Vörösfenyő|Tiszafa|Tuja|Platán|Eperfa|Fügefa|Olajfa|Mandulafa|Magnólia|Liliomfa|Orgona|Jázmin|Forsythia|Aranyeső|Bazsarózsa|Pünkösdi rózsa|Kamilla|Körömvirág|Búzavirág|Kéknefelejcs|Nefelejcs|Gyöngyvirág",
        "5": "Begónia|Petúnia|Dália|Kardvirág|Gladiólusz|Írisz|Nőszirom|Sáfrány|Krókusz|Kankalin|Szellőrózsa|Hérics|Tavaszi hérics|Kövirózsa|Aloe vera|Lótusz|Tavirózsa|Hibiszkusz|Leander|Rododendron|Hortenzia|Klemátisz|Borostyán|Fagyöngy",
        "6": "Bonsai|Mamutfenyő|Ginkgo|Páfrányfenyő|Baobab|Majomkenyérfa|Eukaliptusz|Bambusz|Mahagóni|Ébenfa|Teakfa|Szekvoja|Szilfa|Gyertyán|Som|Galagonya|Kökény|Bodza|Zelkova|Katalpa|Szivarfa|Császárfa|Paulownia|Fehér nyár|Rezgő nyár|Berkenye|Madárberkenye",
        "7": "Boglárka|Csillagvirág|Keltike|Odvas keltike|Tőzike|Kakukkfű|Orbáncfű|Zsálya|Rozmaring|Cickafark|Papsajt|Mályva|Mocsári gólyahír|Gólyahír|Sárga nőszirom|Békakonty|Kosbor|Boldogasszony papucsa|Leánykökörcsin|Kökörcsin|Magyar kikerics|Őszi kikerics|Szarvasgyökér|Tátika|Szarkaláb|Bársonyvirág|Büdöske|Pompás kúpvirág|Kúpvirág|Echinacea|Bíbor kasvirág|Pompás őszirózsa|Őszirózsa|Harangvirág|Pimpó|Zuzmó|Csarab|Hangafű|Havasi gyopár|Árvácska|Törökszegfű|Csillagfürt|Szentjánoskenyérfa|Tamariszkusz|Oleander|Banyánfa|Mangrove|Jukkapálma|Agávé"
      },
      "aliases": {
        "tolgy": "Tölgyfa",
        "bukk": "Bükkfa",
        "nyir": "Nyírfa",
        "hars": "Hársfa",
        "fuz": "Fűzfa",
        "fenyo": "Fenyőfa",
        "pitypang": "Gyermekláncfű",
        "punkosdi rozsa": "Bazsarózsa",
        "aranyeso": "Aranyeső",
        "gladiolus": "Kardvirág",
        "oleander": "Leander",
        "gyongyvirag": "Gyöngyvirág"
      }
    },
    {
      "id": "alt_testresz",
      "group": "altalanos",
      "topicTag": "body",
      "style": "concrete",
      "prompt": "Testrész vagy belső szerv",
      "hint": "Pl. végtag, csont, érzékszerv vagy belső szerv",
      "person": false,
      "basic": true,
      "wikiHints": [
        "testresz",
        "szerv",
        "anatomia",
        "csont",
        "izom",
        "ideg",
        "verer",
        "emberi test",
        "erzekszerv",
        "emeszto",
        "legzo",
        "mirigy",
        "szovet"
      ],
      "tiers": {
        "1": "Fej|Kéz|Láb|Szív|Szem|Fül|Orr|Száj",
        "2": "Kar|Ujj|Térd|Könyök|Váll|Hát|Has|Nyak|Fog|Nyelv|Tüdő|Máj|Vese|Gyomor|Agy|Bőr",
        "3": "Boka|Csukló|Comb|Lábszár|Vádli|Talp|Sarok|Lábujj|Hüvelykujj|Tenyér|Kézfej|Köröm|Haj|Szemöldök|Szempilla|Orca|Áll|Homlok|Mellkas|Csípő|Derék|Bél|Vakbél|Lép|Hasnyálmirigy",
        "4": "Koponya|Gerinc|Csigolya|Borda|Szegycsont|Kulcscsont|Lapocka|Medence|Combcsont|Sípcsont|Szárkapocscsont|Orsócsont|Singcsont|Felkarcsont|Térdkalács|Achilles-ín|Rekeszizom|Nyelőcső|Légcső|Gége|Garat|Mandula|Pajzsmirigy|Epehólyag|Húgyhólyag|Méh",
        "5": "Kisagy|Agytörzs|Hipotalamusz|Hipofízis|Agyalapi mirigy|Tobozmirigy|Mellékvese|Csecsemőmirigy|Nyirokcsomó|Hörgő|Hörgőcske|Tüdőhólyagocska|Szívkamra|Szívpitvar|Aorta|Ütőér|Véna|Hajszálér|Vékonybél|Vastagbél|Patkóbél|Végbél|Mellhártya|Hashártya",
        "6": "Szaruhártya|Szivárványhártya|Pupilla|Szemlencse|Recehártya|Retina|Látóideg|Dobhártya|Hallójárat|Hallócsontocska|Kalapács|Üllő|Kengyel|Csiga|Félkörös ívjárat|Ízlelőbimbó|Hangszál|Porc|Ínszalag|Bicepsz|Tricepsz|Négyfejű combizom|Farizom|Hasizom|Szívizom|Írisz",
        "7": "Fülcimpa|Orrsövény|Orrmelléküreg|Homloküreg|Arcüreg|Járomcsont|Állkapocs|Állcsont|Felső állcsont|Keresztcsont|Farokcsont|Kéztőcsont|Kézközépcsont|Ujjperc|Lábtőcsont|Sarokcsont|Ugrócsont|Meniszkusz|Porckorong|Gerincvelő|Csontvelő|Vörös csontvelő|Májkapuér|Koszorúér|Nyaki verőér|Vagus ideg|Bolygóideg|Ülőideg|Szaglóhám|Nyálmirigy|Fültőmirigy|Húgyvezeték|Húgycső|Petefészek|Prosztata|Felhám|Irha|Bőralja|Csuklyásizom|Szabóizom|Kengyelcsont|Üllőcsont"
      },
      "aliases": {
        "agyvelo": "Agy",
        "terdkalacs": "Térdkalács",
        "retikula": "Retina",
        "retina": "Recehártya",
        "irisz": "Szivárványhártya",
        "hipofizis": "Agyalapi mirigy",
        "szarukesztyu": "Szaruhártya",
        "hallójárat": "Hallójárat",
        "vadli": "Lábszár"
      }
    },
    {
      "id": "alt_afrika_azsia",
      "group": "altalanos",
      "topicTag": "country",
      "style": "concrete",
      "prompt": "Afrikai vagy ázsiai ország",
      "hint": "Pl. közel-keleti, távol-keleti vagy afrikai állam",
      "person": false,
      "wikiHints": [
        "afrika orszagai",
        "azsia orszagai",
        "szuveren allam",
        "kozel-kelet",
        "delkelet-azsia",
        "kelet-azsia",
        "allam afrikaban",
        "allam azsiaban",
        "koztarsasag",
        "kiralysag",
        "szultanatus",
        "szigetallam"
      ],
      "tiers": {
        "1": "Kína|Japán|India|Egyiptom|Dél-Afrika|Thaiföld|Törökország",
        "2": "Dél-Korea|Vietnám|Indonézia|Marokkó|Tunézia|Kenya|Nigéria|Izrael|Szaúd-Arábia|Irán|Irak",
        "3": "Fülöp-szigetek|Malajzia|Szingapúr|Pakisztán|Banglades|Srí Lanka|Nepál|Mongólia|Kazahsztán|Algéria|Etiópia|Ghána|Tanzánia|Madagaszkár|Egyesült Arab Emírségek",
        "4": "Észak-Korea|Tajvan|Mianmar|Kambodzsa|Laosz|Üzbegisztán|Katar|Kuvait|Jordánia|Libanon|Szíria|Omán|Jemen|Szudán|Líbia|Szenegál|Elefántcsontpart|Kamerun|Kongó|Angola|Namíbia|Botswana|Zimbabwe|Zambia|Mozambik",
        "5": "Örményország|Grúzia|Azerbajdzsán|Türkmenisztán|Kirgizisztán|Tádzsikisztán|Afganisztán|Bhután|Maldív-szigetek|Brunei|Kelet-Timor|Bahrein|Uganda|Ruanda|Mali|Niger|Csád|Mauritánia|Szomália|Eritrea|Dzsibuti|Malawi|Gabon|Togo|Benin",
        "6": "Kongói Demokratikus Köztársaság|Kongói Köztársaság|Közép-afrikai Köztársaság|Dél-Szudán|Burkina Faso|Guinea|Sierra Leone|Libéria|Gambia|Bissau-Guinea|Zöld-foki Köztársaság|Mauritius|Seychelle-szigetek|Comore-szigetek|Szváziföld|Eswatini|Lesotho|Burundi|Egyenlítői-Guinea",
        "7": "São Tomé és Príncipe|Nyugat-Szahara|Palesztina|Ceylon|Rhodézia|Burma|Sziám"
      },
      "aliases": {
        "emirsegek": "Egyesült Arab Emírségek",
        "eae": "Egyesült Arab Emírségek",
        "uae": "Egyesült Arab Emírségek",
        "del afrika": "Dél-Afrika",
        "del-afrikai koztarsasag": "Dél-Afrika",
        "del korea": "Dél-Korea",
        "eszak korea": "Észak-Korea",
        "fulop szigetek": "Fülöp-szigetek",
        "sri lanka": "Srí Lanka",
        "vietnam": "Vietnám",
        "georgia": "Grúzia",
        "eswatini": "Eswatini",
        "burma": "Mianmar",
        "zold-foki szigetek": "Zöld-foki Köztársaság"
      }
    },
    {
      "id": "alt_konyha",
      "group": "altalanos",
      "topicTag": "kitchen",
      "style": "concrete",
      "prompt": "Konyhai eszköz vagy gép",
      "hint": "Pl. evőeszköz, edény, sütőipari eszköz vagy kisgép",
      "person": false,
      "basic": true,
      "wikiHints": [
        "konyhai eszkoz",
        "konyhaeszkoz",
        "haztartasi gep",
        "evoeszkoz",
        "fozoedeny",
        "konyhatechnika",
        "kisgep",
        "kavefozo"
      ],
      "tiers": {
        "1": "Kés|Villa|Kanál|Serpenyő|Fazék|Lábas|Hűtő|Mikró|Sütő",
        "2": "Tányér|Pohár|Bögre|Vágódeszka|Tepsi|Botmixer|Turmixgép|Kávéfőző|Vízforraló|Kenyérpirító|Mosogatógép|Tűzhely",
        "3": "Merőkanál|Fakanál|Habverő|Reszelő|Zöldséghámozó|Hámozó|Konzervnyitó|Dugóhúzó|Sodrófa|Szűrő|Tésztaszűrő|Konyhamérleg|Krumplinyomó|Fokhagymaprés|Kukta|Wok|Air fryer|Forrólevegős sütő",
        "4": "Kávédaráló|Húsdaráló|Konyhai robotgép|Szendvicssütő|Gofri-sütő|Gofrisütő|Palacsintasütő|Pizzavágó|Olló|Konyhai olló|Fűszertartó|Mérőpohár|Kancsó|Teáskanna|Kotyogós|Kotyogós kávéfőző|Kézi mixer|Páraelszívó|Fagyasztó",
        "5": "Habzsák|Süteményes forma|Muffinformák|Muffinforma|Kuglófforma|Tortaforma|Ecset|Szilikonecset|Spatula|Húsklopfoló|Klopfoló|Húsvilla|Sajtreszelő|Szerecsendió-reszelő|Citromfacsaró|Gyümölcscentrifuga|Tojásszeletelő|Almacsutkázó|Krumplihámozó|Vajazókés",
        "6": "Sous-vide gép|Lassúfőző|Rizsfőző|Kenyérsütő|Párologtató|Párolóedény|Jénai|Római tál|Bogrács|Szódaszifon|Habverőgép|Habcső|Habkártya|Mandolin|Szeletelőgép|Vákumfóliázó|Vákuumozó|Aszalógép|Füstölő|Konyhai hőmérő|Húshőmérő|Időzítő",
        "7": "Flambírozó pisztoly|Szalamander|Krumplitörő|Mákdaráló|Diódaráló|Nokedliszaggató|Galuskaszaggató|Tésztagép|Gnocchi deszka|Szifon|Borsdaráló|Mozsár|Törő|Pattogatott kukorica készítő|Fagylaltgép|Fagyiadagoló|Dinnyevájó|Karalábévájó|Szűrőkanál|Habzsírszedő|Zúzó|Szakácsfáklya|Pácolótű|Osztrigakés|Sajtgyalu|Truffelgyalu|Halpucoló|Káposztagyalu|Tésztavágó"
      },
      "aliases": {
        "mikrohullamu suto": "Mikró",
        "hutoszekreny": "Hűtő",
        "airfryer": "Air fryer",
        "forrolevegos suto": "Air fryer",
        "kotyogos": "Kotyogós kávéfőző",
        "kiskanal": "Kanál",
        "teaskanal": "Kanál",
        "leveseskanal": "Kanál",
        "galuskaszaggato": "Nokedliszaggató",
        "husklopfolo": "Húsklopfoló",
        "jenai tal": "Jénai"
      }
    },
    {
      "id": "alt_ruha",
      "group": "altalanos",
      "topicTag": "clothing",
      "style": "concrete",
      "prompt": "Ruhadarab vagy kiegészítő",
      "hint": "Pl. felső, alsó, lábbeli, fejfedő vagy táska",
      "person": false,
      "basic": true,
      "wikiHints": [
        "ruhadarab",
        "ruhazat",
        "viselet",
        "oltozek",
        "labbeli",
        "fejfedo",
        "ruhazas"
      ],
      "tiers": {
        "1": "Póló|Nadrág|Cipő|Kabát|Sapka|Zokni|Pulóver|Ing",
        "2": "Szoknya|Ruha|Farmer|Rövidnadrág|Dzseki|Csizma|Szandál|Papucs|Sál|Kesztyű|Öv|Táska|Szemüveg|Napszemüveg",
        "3": "Zakó|Blézer|Öltöny|Nyakkendő|Csokornyakkendő|Mellény|Kardigán|Kapucnis pulóver|Melegítő|Alsónadrág|Bugyi|Melltartó|Harisnya|Harisnyanadrág|Magassarkú|Sportcipő|Bakancs|Kalap|Hátizsák|Kézitáska",
        "4": "Blúz|Tunika|Top|Trikó|Pizsama|Hálóing|Köntös|Fürdőköpeny|Fürdőruha|Bikini|Úszónadrág|Esőkabát|Széldzseki|Bőrdzseki|Bőrkabát|Balerinacipő|Mokaszin|Körömcipő|Csizmácska|Gumicsizma|Óra|Karóra|Fülbevaló|Nyaklánc|Karkötő|Gyűrű",
        "5": "Body|Overál|Kezzelő|Kantáros nadrág|Kertésznadrág|Leggings|Jeggings|Chino|Kordbársony nadrág|Sort|Melegítőalsó|Tornacipő|Edzőcipő|Bőrcipő|Flip-flop|Klumpa|Svájcisapka|Baret|Barell|Baseballsapka|Baseball sapka|Kötött sapka|Usánka|Kendő|Selyemsál",
        "6": "Bross|Mandzsettagomb|Nyakkendőtű|Hajpánt|Hajcsat|Hajgumi|Pántlika|Pénztárca|Övtáska|Hasitasi|Bőrönd|Aktatáska|Tornazsák|Neszesszer|Esernyő|Ujjatlan kesztyű|Félkesztyű|Hótaposó|Túra-bakancs|Túrabakancs|Kamásli|Lábszárvédő|Tollkabát|Pufidzseki|Parka",
        "7": "Frakk|Szmoking|Zsakett|Bocskai|Atilla|Mente|Dolmány|Kacagány|Pártázott|Párta|Kötény|Bőrkötény|Suba|Szűr|Ködmön|Bunda|Pelerin|Stóla|Kasmírsál|Cilinder|Keménykalap|Szalmakalap|Panamakalap|Sombrero|Fez|Turbán|Sátras|Tóga|Kimonó|Szári|Kilt|Dirndl|Lederhose|Fűző|Míder|Kombinezón|Kombiné|Alsószoknya|Krínolin|Hózentróger|Nadrágtartó|Mandzsetta|Gallér|Fátyol"
      },
      "aliases": {
        "pulcsi": "Pulóver",
        "polo": "Póló",
        "short": "Rövidnadrág",
        "hoodie": "Kapucnis pulóver",
        "kapucnis": "Kapucnis pulóver",
        "hasitasi": "Övtáska",
        "csokornyakkendo": "Csokornyakkendő",
        "hozentroger": "Nadrágtartó",
        "edzocipo": "Sportcipő",
        "bakancs": "Bakancs",
        "kalap": "Kalap"
      }
    },
    {
      "id": "alt_labda_nelkul_sport",
      "group": "altalanos",
      "topicTag": "sport",
      "style": "creative",
      "prompt": "Labda nélküli sportág",
      "hint": "Pl. nyári vagy téli olimpiai versenyszám, ahol nincs labda",
      "person": false,
      "harder": true,
      "wikiHints": [
        "olimpiai sportag",
        "sportag",
        "atletika",
        "uszas",
        "kuzdosport",
        "teli sport"
      ],
      "tiers": {
        "1": "Úszás|Atlétika|Vívás|Torna|Kajak-kenu",
        "2": "Ökölvívás|Birkózás|Cselgáncs|Kerékpározás|Evezés|Súlyemelés|Íjászat",
        "3": "Sportlövészet|Öttusa|Triatlon|Vitorlázás|Lovaglás|Műugrás|Szinkronúszás",
        "4": "Taekwondo|Karate|Sportmászás|Gördeszkázás|Szörf|Hullámlovaglás|Ritmikus gimnasztika|Trambulin",
        "5": "Alpesi sí|Sífutás|Síugrás|Biatlon|Műkorcsolya|Gyorskorcsolya|Rövidpályás gyorskorcsolya|Bob|Szánkó|Szkeleton",
        "6": "Snowboard|Síakrobatika|Északi összetett|Curling|Breaktánc|Maraton|Tízpróba|Hétpróba|Távolugrás|Magasugrás|Rúdugrás",
        "7": "Gerelyhajítás|Diszkoszvetés|Kalapácsvetés|Súlylökés|Gátfutás|Akadályfutás|Gyaloglás|Hármasugrás|Pályakerékpár|BMX|Hegyikerékpár|Szlalom kajak|Műkorcsolya páros|Jégtánc|Kötélhúzás|Párbajtőr|Tőr|Kard|Kötöttfogású birkózás|Szabadfogású birkózás"
      },
      "aliases": {
        "box": "Ökölvívás",
        "boksz": "Ökölvívás",
        "judo": "Cselgáncs",
        "dzsudo": "Cselgáncs",
        "short track": "Rövidpályás gyorskorcsolya",
        "kajak": "Kajak-kenu",
        "kenu": "Kajak-kenu"
      }
    },
    {
      "id": "alt_tengeri_eloleny",
      "group": "altalanos",
      "topicTag": "marine",
      "style": "concrete",
      "prompt": "Tengeri állat vagy hal",
      "hint": "Pl. óceánokban, tengerekben vagy édesvízben élő állat, hal, puhatestű",
      "person": false,
      "harder": true,
      "wikiHints": [
        "tengeri halak",
        "tengeri emlos",
        "tengeri eloleny",
        "capak",
        "balnak",
        "puhatestu",
        "tengeri rak"
      ],
      "tiers": {
        "1": "Cápa|Delfin|Bálna|Polip|Medúza",
        "2": "Lazac|Tonhal|Ponty|Harcsa|Csuka|Tengeri csillag|Rák",
        "3": "Kardszárnyú delfin|Kék bálna|Fehér cápa|Rája|Tintahal|Homár|Osztriga|Kagyló|Csikóhal",
        "4": "Bohóchal|Kardhal|Makréla|Hering|Szardínia|Tőkehal|Pisztráng|Sügér|Süllő|Muréna|Angolna",
        "5": "Pörölycápa|Cetcápa|Púpos bálna|Ámbráscet|Narvál|Beluga|Fóka|Rozmár|Oroszlánfóka|Lamantin|Tengeri vidra|Tengeri teknős",
        "6": "Piranha|Barrakuda|Gömbhal|Tűzhal|Repülőhal|Ördöghal|Lepényhal|Nyelvhal|Tokhal|Kecsege|Kárász|Dévérkeszeg|Amur|Busa|Tengeri sün|Tengeri uborka|Korall",
        "7": "Bojtosúszós hal|Királyrák|Languszta|Garnéla|Krévet|Szent Jakab-kagyló|Nautilus|Óriáskalmár|Vámpírtintahal|Hordószemű hal|Holdhal|Manta rája|Fűrészhal|Gitárhal|Tigriscápa|Bikacápa|Rókacápa|Kékcápa|Mako cápa|Kősüllő|Balin|Márna|Garda|Compó|Menyhal"
      },
      "aliases": {
        "orka": "Kardszárnyú delfin",
        "kagylo": "Kagyló",
        "szardella": "Szardínia",
        "garnela": "Garnéla"
      }
    },
    {
      "id": "alt_rovar_pok",
      "group": "altalanos",
      "topicTag": "insect",
      "style": "concrete",
      "prompt": "Rovar vagy pók",
      "hint": "Pl. bogár, lepke, hangya, pókszabású vagy más ízeltlábú",
      "person": false,
      "harder": true,
      "wikiHints": [
        "rovar",
        "rovarok",
        "pok",
        "pokok",
        "pokszabasu",
        "izeltlabu",
        "bogar",
        "lepke",
        "rakok",
        "crustacea",
        "szazlabu",
        "ezerlabu"
      ],
      "tiers": {
        "1": "Pók|Hangya|Méh|Darázs|Szúnyog|Légy|Katicabogár|Bogár|Lepke",
        "2": "Rák|Pillangó|Szitakötő|Szöcske|Sáska|Tücsök|Csótány|Kullancs",
        "3": "Szarvasbogár|Cserebogár|Szentjánosbogár|Poszméh|Lódarázs|Skorpió|Tarantula|Fekete özvegy|Homár|Garnéla",
        "4": "Keresztespók|Kaszáspók|Imádkozó sáska|Lótetű|Bögöly|Bolha|Tetű|Poloska|Moly|Hernyó|Folyami rák|Tarisznyarák",
        "5": "Orrszarvúbogár|Ganajtúró bogár|Futóbogár|Krumplibogár|Pattanóbogár|Cincér|Fülbemászó|Ezüstös pikkelyke|Százlábú|Ezerlábú|Ászka|Remeterák|Királyrák",
        "6": "Fecskefarkú lepke|Nappali pávaszem|Atalanta lepke|Halálfejes lepke|Nagy színjátszólepke|Káposztalepke|Tigrisszúnyog|Cecelegy|Termesz|Kabóca|Botos sáska|Vándorpoloska",
        "7": "Hőscincér|Havasi cincér|Magyar tarsza|Fűrészlábú szöcske|Szongáriai cselőpók|Darázspók|Ugrópók|Farkaspók|Karolópók|Vízimolnár|Molnárpoloska|Csíkbogár|Vízipók|Kérész|Tiszavirág|Fátyolka|Hangyaleső|Kőrisbogár|Kőristűzlepke|Góliátbogár|Herkulesbogár|Atlaszlepke"
      },
      "aliases": {
        "katica": "Katicabogár",
        "dongomeh": "Poszméh",
        "mego": "Méh",
        "burgonyabogar": "Krumplibogár",
        "cecele": "Cecelegy",
        "pokok": "Pók",
        "rakok": "Rák"
      }
    },
    {
      "id": "alt_szerszam",
      "group": "altalanos",
      "topicTag": "tool",
      "style": "concrete",
      "prompt": "Szerszám",
      "hint": "Pl. kéziszerszám, barkácsgép vagy mérőeszköz",
      "person": false,
      "wikiHints": [
        "szerszam",
        "keziszerszam",
        "barkacs",
        "gep",
        "meroeszkoz"
      ],
      "tiers": {
        "1": "Kalapács|Csavarhúzó|Fűrész|Fogó|Fúrógép",
        "2": "Villáskulcs|Csavarkulcs|Mérőszalag|Vízmérték|Flex|Sarokcsiszoló|Balta|Fejsze",
        "3": "Imbuszkulcs|Harapófogó|Kombinált fogó|Csípőfogó|Reszelő|Véső|Gyalú|Spakli|Kőműveskanál",
        "4": "Dekopírfűrész|Körfűrész|Láncfűrész|Csiszológép|Hegesztőgép|Forrasztópáka|Satu|Csavarszorító|Tűzőgép",
        "5": "Dugókulcs|Racsnis kulcs|Csőfogó|Franciakulcs|Svéd fogó|Blankoló|Krimpelő|Fázisceruza|Multiméter|Tolómérő",
        "6": "Fúrókalapács|Ütvecsavarozó|Hőlégfúvó|Ragasztópisztoly|Festékszóró|Gérvágó|Felsőmaró|Orrfűrész|Lombfűrész|Kézi gyalu|Pontozó|Központfúró",
        "7": "Mikrométer|Szögmérő|Derékszög|Körző|Függőón|Kicsapózsinór|Üllő|Kovácsfogó|Szeghúzó|Pajszer|Feszítővas|Ácsfejsze|Szekerce|Kacorkés|Metszőolló|Ágvágó|Sövényvágó|Kapa|Ásó|Lapát|Gereblye|Villa|Kasza|Sarló|Kaszakő|Menetfúró|Menetmetsző|Dörzsár|Kihúzó|Csapágylehúzó"
      },
      "aliases": {
        "furo": "Fúrógép",
        "imbusz": "Imbuszkulcs",
        "flex": "Sarokcsiszoló",
        "subler": "Tolómérő",
        "pajszer": "Feszítővas"
      }
    },
    {
      "id": "alt_app_weboldal",
      "group": "altalanos",
      "topicTag": "app",
      "style": "concrete",
      "prompt": "Mobilapp vagy weboldal",
      "hint": "Pl. közösségi média, üzenetküldő, streaming, térkép vagy böngésző",
      "person": false,
      "basic": true,
      "wikiHints": [
        "mobilalkalmazas",
        "kozossegi halozat",
        "weboldal",
        "alkalmazas",
        "szoftver",
        "platform",
        "uzenetkuldo",
        "streaming"
      ],
      "tiers": {
        "1": "YouTube|Instagram|TikTok|Facebook|Google|WhatsApp|Messenger|Spotify",
        "2": "Netflix|Snapchat|X|Twitter|Reddit|Discord|Telegram|Gmail|Google Maps|Waze|Wikipedia",
        "3": "Pinterest|LinkedIn|Twitch|BeReal|Viber|Skype|Zoom|Teams|Slack|Notion|Canva|Duolingo",
        "4": "HBO Max|Max|Disney+|Amazon Prime|Apple Music|Deezer|Shazam|SoundCloud|Strava|Uber|Bolt|Booking|Airbnb|TripAdvisor",
        "5": "Tinder|Bumble|Vinted|Ebay|Amazon|AliExpress|Temu|Shein|Steam|Epic Games|Trello|Figma|GitHub|Dropbox|OneDrive",
        "6": "Bluesky|Mastodon|Threads|Signal|CapCut|Lightroom|Photoshop|VS Code|Stack Overflow|Quora|Medium|Substack|Patreon|Kickstarter|Letterboxd",
        "7": "Goodreads|Last.fm|MyAnimeList|IMDb|Rotten Tomatoes|Metacritic|Wolfram Alpha|Archive.org|Bandcamp|Vimeo|Dailymotion|Flickr|DeviantArt|Behance|Dribbble|CodePen|Obsidian|Anki|Raindrop|Pocket|Feedly|ProtonMail|Bitwarden|1Password|Tailscale|Cloudflare"
      },
      "aliases": {
        "yt": "YouTube",
        "insta": "Instagram",
        "ig": "Instagram",
        "fb": "Facebook",
        "wp": "WhatsApp",
        "maps": "Google Maps",
        "wiki": "Wikipedia",
        "wikipedia": "Wikipedia",
        "prime video": "Amazon Prime",
        "disney plus": "Disney+",
        "ms teams": "Teams",
        "steam": "Steam"
      }
    },
    {
      "id": "alt_gyorsetel_streetfood",
      "group": "altalanos",
      "topicTag": "streetfood",
      "style": "concrete",
      "prompt": "Gyorsétel vagy street food",
      "hint": "Pl. hamburger, gyros, taco, lángos, sushi vagy más utcai kaja",
      "person": false,
      "basic": true,
      "wikiHints": [
        "gyorsetel",
        "street food",
        "etel",
        "szendvics",
        "hamburger",
        "pizza",
        "konyha",
        "fogas"
      ],
      "tiers": {
        "1": "Hamburger|Pizza|Hot dog|Gyros|Kebab|Sült krumpli|Lángos",
        "2": "Taco|Burrito|Nachos|Sushi|Ramen|Wrap|Panini|Szendvics|Döner",
        "3": "Quesadilla|Falafel|Shawarma|Waffle|Palacsinta|Fánk|Churros|Pretzel|Bagel|Corn dog",
        "4": "Phở|Pad Thai|Bánh mì|Gyoza|Dim sum|Spring roll|Baozi|Takoyaki|Okonomiyaki|Onigiri",
        "5": "Fish and chips|Cornish pasty|Currywurst|Bratwurst|Schnitzel|Kürtőskalács|Arancini|Calzone|Focaccia|Bruschetta|Piadina",
        "6": "Empanada|Arepa|Pupusa|Ceviche|Choripán|Elote|Tamales|Tostada|Samosa|Pakora|Vada pav|Pani puri",
        "7": "Burek|Ćevapi|Pljeskavica|Poutine|Lobster roll|Philly cheesesteak|Po' boy|Reuben|Cubano|Croque monsieur|Crêpe|Galette|Souvlaki|Spanakopita|Simit|Lahmacun|Pide|Gözleme|Kumpir|Tteokbokki|Kimchi pancake|Miso soup|Jianbing|Roujiamo|Satay|Nasi goreng|Laksa"
      },
      "aliases": {
        "burger": "Hamburger",
        "hotdog": "Hot dog",
        "sultkrumpli": "Sült krumpli",
        "doner": "Döner",
        "gyros pita": "Gyros",
        "szusi": "Sushi",
        "gozleme": "Gözleme",
        "pho": "Phở",
        "banh mi": "Bánh mì",
        "cevapi": "Ćevapi"
      }
    },
    {
      "id": "alt_telefon_tech",
      "group": "altalanos",
      "topicTag": "gadget",
      "style": "concrete",
      "prompt": "Telefon- vagy techmárka",
      "hint": "Pl. okostelefon, laptop, TV, fülhallgató vagy hardvergyártó",
      "person": false,
      "basic": true,
      "wikiHints": [
        "okostelefon",
        "elektronikai",
        "gyarto",
        "technologiai",
        "szamitastechnika",
        "marka",
        "mobiltelefon",
        "hardver"
      ],
      "tiers": {
        "1": "Apple|Samsung|Xiaomi|Huawei|Sony|LG|Nokia|Motorola",
        "2": "Google|Microsoft|HP|Dell|Lenovo|Asus|Acer|Canon|Nikon|Philips",
        "3": "OnePlus|Oppo|Vivo|Realme|Honor|Nothing|Intel|AMD|Nvidia|Bose|JBL",
        "4": "Sennheiser|Audio-Technica|Beats|Logitech|Razer|SteelSeries|Corsair|HyperX|Panasonic|Sharp|Toshiba|Bosch",
        "5": "Fujitsu|Siemens|BlackBerry|HTC|Sony Ericsson|ZTE|Meizu|Tecno|Infinix|Fairphone|Garmin|Polar|Fitbit|GoPro",
        "6": "DJI|Epson|Brother|Xerox|Western Digital|Seagate|Kingston|Crucial|SanDisk|TP-Link|Netgear|Ubiquiti|Anker|Ugreen|Baseus",
        "7": "Bang & Olufsen|Marshall|Bowers & Wilkins|Harman Kardon|Onkyo|Denon|Yamaha|Pioneer|Technics|Leica|Hasselblad|Pentax|Olympus|Ricoh|Sigma|Tamron|Rode|Shure|Neumann|Focusrite|Synology|QNAP|Raspberry Pi|Arduino|Valve|Framework|System76"
      },
      "aliases": {
        "iphone": "Apple",
        "pixel": "Google",
        "wd": "Western Digital",
        "b&o": "Bang & Olufsen",
        "playstation": "Sony",
        "xbox": "Microsoft",
        "jbl": "JBL"
      }
    },
    {
      "id": "alt_udito_energiaital",
      "group": "altalanos",
      "topicTag": "softdrink",
      "style": "concrete",
      "prompt": "Üdítő- vagy energiaitalmárka",
      "hint": "Pl. szénsavas üdítő, kóla, energiaital, gyümölcslé vagy jegestea",
      "person": false,
      "basic": true,
      "wikiHints": [
        "uditoital",
        "udito",
        "energiaital",
        "jegestea",
        "ital",
        "marka",
        "kola",
        "limonade"
      ],
      "tiers": {
        "1": "Coca-Cola|Pepsi|Fanta|Sprite|Red Bull|Monster|Hell",
        "2": "7Up|Schweppes|Mirinda|Mountain Dew|Fuse Tea|Lipton|Nestea|Cappy|Sió",
        "3": "Kinley|Dr Pepper|Rauch|Toma|Szentkirályi|NaturAqua|Apenta|Márka|Traubisoda|Bambi",
        "4": "Gyömbér|Tonik|Almdudler|Kofola|Cockta|Orangina|San Pellegrino|Perrier|Evian|Vittel|Hohes C",
        "5": "Powerade|Gatorade|Prime|Burn|Rockstar|Bang|Celsius|Reign|Nocco|Vitamin Water|Arizona|Innocent",
        "6": "Fritz-Kola|Club-Mate|Afri-Cola|Jarritos|Irn-Bru|Lucozade|Ribena|Vimto|Lilt|Tango|Cherry Coke|Vanilla Coke",
        "7": "Mio Mate|Karma Cola|Fentimans|Fever-Tree|Bionade|Paulaner Spezi|Mezzo Mix|Limo|Cappy Ice Fruit|Bravo|Topjoy|Kubu|Sió Citrus|Csíki Tiltott|Csíki|Mattoni|Magnesia|Radenska|Jamnica|Jana|Balfi|Theodora|Kékkúti"
      },
      "aliases": {
        "cola": "Coca-Cola",
        "koka kola": "Coca-Cola",
        "coke": "Coca-Cola",
        "redbull": "Red Bull",
        "hell energy": "Hell",
        "dr. pepper": "Dr Pepper",
        "traubi": "Traubisoda",
        "fusetea": "Fuse Tea",
        "mountaindew": "Mountain Dew"
      }
    },
    {
      "id": "alt_utazas_borond",
      "group": "altalanos",
      "topicTag": "travel_pack",
      "style": "creative",
      "prompt": "Dolog, amit bepakolsz a bőröndbe nyaralásra",
      "hint": "Pl. ruhák, iratok, piperecikkek, töltő vagy kiegészítők utazáshoz",
      "person": false,
      "basic": true,
      "wikiHints": [
        "utazas",
        "poggyasz",
        "borond",
        "ruhadarab",
        "utlevel",
        "felszereles",
        "turizmus",
        "kozlekedes"
      ],
      "tiers": {
        "1": "Fogkefe|Fogkrém|Póló|Nadrág|Fehérnemű|Zokni|Töltő|Útlevél|Pénztárca",
        "2": "Napszemüveg|Naptej|Fürdőruha|Törölköző|Sampon|Tusfürdő|Dezodor|Pizsama|Pulóver|Cipő",
        "3": "Papucs|Szandál|Kalap|Sapka|Esőkabát|Esernyő|Fésű|Borotva|Parfüm|Fülhallgató|Powerbank|Könyv",
        "4": "Személyi igazolvány|Jogosítvány|Repülőjegy|Biztosítás|Készpénz|Bankkártya|Gyógyszer|Sebtapasz|Kulacs|Hátizsák|Övtáska",
        "5": "Nyakpárna|Szemmaszk|Füldugó|Adapter|Térkép|Útikönyv|Fényképezőgép|Műanyag zacskó|Mosószer|Zsebkendő|Nedves törlőkendő",
        "6": "Búvárszemüveg|Légzőcső|Strandlepedő|Napozás utáni|Szúnyogriasztó|Kullancsriasztó|Kézfertőtlenítő|Körömcsipesz|Varrókészlet|Biztosítótű|Zseblámpa",
        "7": "Bőröndzár|Poggyászmérleg|Kompressziós zokni|Vákuumzsák|Utazó hajszárító|Útivasaló|Vízálló tok|Vízipisztoly|Vizes palack szűrővel|Szárítókötél|Csipesz|Kártyapakli|Fűszerkészlet|Thermos|Műszaki kábelrendező|E-könyv olvasó|Jegyzetfüzet|Golyóstoll|Lakatos kulcs|Tartalék szemüveg|Kontaktlencse folyadék"
      },
      "aliases": {
        "utlevel": "Útlevél",
        "szemelyi": "Személyi igazolvány",
        "jogsi": "Jogosítvány",
        "napozo krem": "Naptej",
        "krem": "Naptej",
        "telefon tolto": "Töltő",
        "kulsok": "Powerbank",
        "kulsotolto": "Powerbank"
      }
    },
    {
      "id": "alt_haziallat_haszonallat",
      "group": "altalanos",
      "topicTag": "pet",
      "style": "concrete",
      "prompt": "Háziállat vagy haszonállat",
      "hint": "Pl. kedvenc a lakásban, udvari állat vagy haszonállat",
      "person": false,
      "basic": true,
      "wikiHints": [
        "haziallat",
        "haszonallat",
        "emlos",
        "allatfaj",
        "madarfaj",
        "kutyafajta",
        "macskafajta",
        "baromfi"
      ],
      "tiers": {
        "1": "Kutya|Macska|Hörcsög|Tengerimalac|Nyúl|Ló|Tehén|Sertés|Tyúk",
        "2": "Kacsa|Liba|Pulyka|Juh|Kecske|Szamár|Papagáj|Aranyhal|Teknős|Guppi",
        "3": "Kanári|Hullámos papagáj|Degu|Csincsilla|Vadászgörény|Egér|Patkány|Kakadu|Páva|Gyöngytyúk",
        "4": "Bika|Bivaly|Öszvér|Mangalica|Bárány|Malac|Kakas|Csibe|Galamb|Fürj|Fácán",
        "5": "Axolotl|Kaméleon|Leopárdgekkó|Szakállas agáma|Királypiton|Gabonasikló|Botsáska|Imádkozósáska|Tarantula|Szíriai hörcsög",
        "6": "Bettahal|Vitorláshal|Neonhal|Koi ponty|Diszkoszhal|Afrikai óriáscsiga|Törpe nyúl|Angóra nyúl|Shetlandi póni|Póni|Alpaka|Láma",
        "7": "Törpesün|Cukormókus|Kinkaju|Minimalac|Csüngőhasú sertés|Házi strucc|Emu|Nandu|Fehér görény|Sáskarák|Törpe kecske|Kameruni juh|Racka|Magyar tarka|Szürkemarha|Selyemtyúk|Brahma tyúk|Olasz kakas|Német óriásnyúl|Oroszlánfejű nyúl|Kosorrú nyúl|Néma kacsa"
      },
      "aliases": {
        "cica": "Macska",
        "kutyus": "Kutya",
        "nyuszi": "Nyúl",
        "malac": "Sertés",
        "diszno": "Sertés",
        "birka": "Juh",
        "tyuk": "Tyúk",
        "csirke": "Tyúk",
        "poni": "Póni"
      }
    },
    {
      "id": "alt_kertes_udvar",
      "group": "altalanos",
      "topicTag": "garden",
      "style": "creative",
      "prompt": "Dolog, ami egy kertben vagy udvarban van",
      "hint": "Pl. kerti bútor, szerszám, növény, építmény vagy szabadtéri eszköz",
      "person": false,
      "basic": true,
      "wikiHints": [
        "kert",
        "kerteszetes",
        "kerti",
        "noveny",
        "szerszam",
        "udvar",
        "fa",
        "bokor"
      ],
      "tiers": {
        "1": "Fűnyíró|Locsolókanna|Ásó|Kapa|Gereblye|Kerti szék|Kerti asztal|Virág|Fa|Kerítés",
        "2": "Slag|Talicska|Metszőolló|Lombseprű|Kapu|Pad|Hinta|Trambulin|Medence|Grill|Bográcsozó",
        "3": "Hintaágy|Napernyő|Lugastetős|Pergola|Kerti tó|Sziklakert|Magaságyás|Üvegház|Fóliasátor|Komposztáló|Kuka|Kerti lámpa",
        "4": "Bozótvágó|Láncfűrész|Sövényvágó|Permetező|Öntözőrendszer|Szökőkút|Kút|Kerti csap|Tűzrakóhely|Filagória|Faház|Sufni|Garázs",
        "5": "Madáretető|Madárodú|Darázscsapda|Szélkakas|Napóra|Kerti törpe|Kőburkolat|Járólap|Kavicságy|Mulcs|Fenyőkéreg|Térkő|Drótkerítés",
        "6": "Bonsai|Sövény|Borostyán|Futórózsa|Rózsabokor|Kerti szegély|Vakondháló|Csöpögtető cső|Esővízgyűjtő|Kézikocsi|Balkonláda|Cserép|Kaspó",
        "7": "Kerti grillező|Kemence|Füstölő|Napkollektor|Napelem|Kerti zuhany|Dézsafürdő|Szaunaház|Homokozó|Csúszda|Mászóka|Tollasütő|Kerti hinta|Függőágy|Napozóágy|Kültéri kanapé|Rovarszálló|Méhkas|Gyepszellőztető|Magvető|Ültetőfa|Kézi ásó|Kerti villa|Hótoló|Kaszakő|Kasza|Sarlo"
      },
      "aliases": {
        "locsolo": "Locsolókanna",
        "tömlő": "Slag",
        "kerti tomlo": "Slag",
        "sutogeto": "Grill",
        "bogracs": "Bográcsozó",
        "sator": "Fóliasátor",
        "szerszamos": "Sufni",
        "fukasza": "Bozótvágó"
      }
    },
    {
      "id": "alt_epulet_hely_varosban",
      "group": "altalanos",
      "topicTag": "town_place",
      "style": "creative",
      "prompt": "Hely, ami szinte minden városban megtalálható",
      "hint": "Pl. középület, intézmény, bolt, park vagy közlekedési hely",
      "person": false,
      "basic": true,
      "wikiHints": [
        "epulet",
        "kozepulet",
        "intezmeny",
        "uzlet",
        "varos",
        "park",
        "konyvtar",
        "korhaz",
        "iskola"
      ],
      "tiers": {
        "1": "Iskola|Óvoda|Kórház|Posta|Bank|Bolt|Park|Játszótér|Templom|Polgármesteri hivatal",
        "2": "Könyvtár|Mozi|Színház|Múzeum|Piac|Vasútállomás|Buszmegálló|Gyógyszertár|Benzinkút|Rendőrség|Tűzoltóság",
        "3": "Pláza|Uszoda|Strand|Stadion|Sportcsarnok|Edzőterem|Kávézó|Étterem|Pékség|Cukrászda|Fodrászat|Könyvesbolt",
        "4": "Bíróság|Adóhivatal|Kormányablak|Okmányiroda|Művelődési ház|Orvosi rendelő|Állatorvos|Főiskola|Egyetem|Temető|Kocsma",
        "5": "Szálloda|Panzió|Hostel|Kempingszállás|Autómosó|Autószerelő|Gumisműhely|Virágbolt|Barkácsbolt|Trafik|Dohánybolt|Zálogház",
        "6": "Idősek otthona|Gyermekotthon|Mentőállomás|Víztorony|Erőmű|Szennyvíztisztító|Hulladékudvar|Kikötő|Parkolóház|Biciklitároló|Tér|Szökőkút",
        "7": "Bölcsőde|Zeneiskola|Sportpálya|Korcsolyapálya|Teniszpálya|Skatepark|Kutyafuttató|Arborétum|Botanikus kert|Csillagvizsgáló|Krematórium|Szemétlerakó|Vízmű|Hőerőmű|Vásárcsarnok|Iparterület|Logisztikai központ|Városháza|Főpostahivatal|Kulturális központ|Ifjúsági ház|Tájház|Képtár|Hangversenyterem"
      },
      "aliases": {
        "allomas": "Vasútállomás",
        "gyogyszertar": "Gyógyszertár",
        "patika": "Gyógyszertár",
        "rendelo": "Orvosi rendelő",
        "kocsma": "Kocsma",
        "bevasarlokozpont": "Pláza",
        "varoshaza": "Városháza",
        "muvhaz": "Művelődési ház",
        "suli": "Iskola",
        "ovi": "Óvoda"
      }
    },
    {
      "id": "kr_alt_haziallat_kellek",
      "group": "altalanos",
      "topicTag": "pet_supply",
      "style": "concrete",
      "prompt": "Háziállat-kellék",
      "hint": "Kutyának, macskának, halnak, madárnak vagy rágcsálónak szánt tárgyak és kiegészítők.",
      "person": false,
      "wikiHints": [
        "haziallat",
        "kutyakellek",
        "macskaalom",
        "akvarium",
        "poraz",
        "nyakorv",
        "kalitka"
      ],
      "enWikiHints": [
        "pet supply",
        "dog leash",
        "cat litter",
        "aquarium",
        "bird cage"
      ],
      "tiers": {
        "1": "Póráz|Nyakörv|Etetőtál|Itatótál|Macskaalom|Alomtálca|Kutyaház|Kutyafekhely|Kaparófa|Játékegér|Labda|Kefék|Kutyaeledel|Macskaeledel|Hám|Szállítóbox",
        "2": "Szájkosár|Kullancsnyakörv|Bolhanyakörv|Kutyaruha|Kutyacipő|Biléta|Alomlapát|Akvárium|Terrárium|Madárkalitka|Futókerék|Forgács|Széna|Itatópalack|Jutalomfalat-tartó|Rágócsont",
        "3": "Kutyafütyülő|Klikker|Szőrtelenítő kesztyű|Karomvágó|Kutyasampon|Fogkefe|Szűrő|Levegőpumpa|Vízmelegítő|Akváriumi világítás|Hőmérő|Ülőrúd|Madárfürdő|Odú|Búvóhely|Csőrendszer",
        "4": "Szállítótáska|Kutyakocsi|Védőgallér|Lépcső|Rámpa|Automata etető|Szökőkút|Kaparószőnyeg|Macskamenta|Játékbot|Sípolós játék|Kötéljáték|Frizbi|Agility akadály|Bója|Ketrec",
        "5": "UV lámpa|Hőspot|Páramérő|Aljzat|Kavics|Dekorációs gyökér|Műnövény|Kagyló|Etetőállomás|Tápoldat|Vízkezelő|Tesztcsík|Algaecset|Háló|Tisztító mágnes|Báránybőr takaró",
        "6": "Nyomkövető|GPS nyakörv|Ugatásgátló nyakörv|Kutyakabát|Esőkabát|Hűsítő matrac|Fűtőpárna|Alomszőnyeg|Szagtalanító|Kaparóoszlop|Függőágy|Alvóodú|Madárhintás|Csőrreszelő|Szépiacsont|Ásványi kő",
        "7": "Automata alomtisztító|Szállítóketrec|Kiképző síp|Nyomkövető póráz|Flexi póráz|Körömköszörű|Fülpucoló|Tappancsbalzsam|Szőrbontó fésű|Aljszőrkefe|Furminátor|Rezes csipesz|Kígyóhorog|Páraszabályozó|Ködgenerátor|CO2 diffúzor"
      },
      "aliases": {
        "poraz": "Póráz",
        "nyakorv": "Nyakörv",
        "eteto": "Etetőtál",
        "itato": "Itatótál",
        "alom": "Macskaalom",
        "alomtalca": "Alomtálca",
        "kutyahaz": "Kutyaház",
        "fekhely": "Kutyafekhely",
        "kaparofa": "Kaparófa",
        "ham": "Hám",
        "box": "Szállítóbox",
        "akvarium": "Akvárium",
        "kalitka": "Madárkalitka",
        "terrarium": "Terrárium",
        "szajkosar": "Szájkosár"
      }
    },
    {
      "id": "kr_alt_okostelefon_kivaltott",
      "group": "altalanos",
      "topicTag": "replaced_by_phone",
      "style": "creative",
      "prompt": "Eszköz, amit ma már az okostelefon helyettesít",
      "hint": "Régi vagy különálló hétköznapi eszközök, amelyek funkcióját ma a telefonunk végzi, például az ébresztőóra, a számológép vagy a zseblámpa.",
      "person": false,
      "wikiHints": [
        "okostelefon",
        "ebresztoora",
        "szamologep",
        "zseblampa",
        "iranytu",
        "terkep",
        "fényképezőgép"
      ],
      "enWikiHints": [
        "smartphone replaced",
        "alarm clock",
        "calculator",
        "flashlight",
        "compass",
        "camera"
      ],
      "tiers": {
        "1": "Ébresztőóra|Számológép|Zseblámpa|Fényképezőgép|Videokamera|Térkép|GPS navigáció|Naptár|Jegyzettömb|Iránytű|Rádió|MP3-lejátszó|Diktafon|Stopper|Vízszintező|Tükör",
        "2": "Újság|Telefonkönyv|Időzítő|Karóra|Falióra|Pénztárca|Hitelkártya|Vonalkód-leolvasó|QR-kód olvasó|Szkenner|Fax|Vezetékes telefon|Számítógép|E-könyv olvasó|Zsebóra|Nagyító",
        "3": "Vonalzó|Lépésszámláló|Pulzusmérő|Alvásfigyelő|Metronóm|Hangoló|Diktálógép|Szótár|Fordítógép|Útikönyv|Buszmenetrend|Vasúti menetrend|Beszállókártya|Jegy|Kuponszelvény|Bérlet",
        "4": "Képeslap|Levélpapír|Bélyeg|Személyi igazolvány|Diákigazolvány|Hűségkártya|Bankkártya|Kulcs|Távirányító|Játékkonzol|Kézikonzol|Sakkóra|Dobókocka|Érme|Pörgettyű|Lámpás",
        "5": "Hangrögzítő|Kazettás magnó|CD-lejátszó|Walkman|Discman|Hőmérő|Időjárás-állomás|Barométer|Zajszintmérő|Fénymérő|Szögmérő|Körző|Füzet|Határidőnapló|Névjegykártyatartó|Fotóalbum",
        "6": "Képkeret|Névjegyalbum|Receptkönyv|Konyhai időzítő|Zsebkönyv|Távcső|Mikroszkóp|Éjjellátó|Hőkamera|Bébifigyelő|Riadó|Kódolvasó|Aláírópad|Banki terminál|Kártyaolvasó|Kocogáskövető",
        "7": "Asztrolábium|Napóra|Homokóra|Abakusz|Logarléc|Sextáns|Szélkakas|Kalligráfia-sablon|Bélyegző|Színpaletta|Stroboszkóp|Oszcilloszkóp|Spektrumanalizátor|Frekvenciamérő|Térerőmérő|Goniométer"
      },
      "aliases": {
        "ebresztoora": "Ébresztőóra",
        "ebreszto": "Ébresztőóra",
        "szamologep": "Számológép",
        "zseblampa": "Zseblámpa",
        "fenykepezogep": "Fényképezőgép",
        "kamera": "Videokamera",
        "terkep": "Térkép",
        "gps": "GPS navigáció",
        "naptar": "Naptár",
        "iranytu": "Iránytű",
        "radio": "Rádió",
        "diktafon": "Diktafon",
        "stopper": "Stopper",
        "vizszintezo": "Vízszintező",
        "tukor": "Tükör",
        "karora": "Karóra",
        "vonalkodolvaso": "Vonalkód-leolvasó"
      }
    },
    {
      "id": "kr_alt_halevo_allat",
      "group": "altalanos",
      "topicTag": "fish_eater",
      "style": "creative",
      "prompt": "Állat, ami halat eszik",
      "hint": "Ragadozó halak, madarak, emlősök, hüllők és kétéltűek is számítanak, ha a hal az étrendjük része.",
      "person": false,
      "wikiHints": [
        "halevo",
        "medve",
        "vidra",
        "foka",
        "pingvin",
        "delfin",
        "goda",
        "krokodil",
        "capa"
      ],
      "enWikiHints": [
        "piscivore",
        "fish-eating animal",
        "otter",
        "penguin",
        "pelican",
        "shark",
        "dolphin"
      ],
      "tiers": {
        "1": "Barnamedve|Jegesmedve|Vidra|Fóka|Oroszlánfóka|Delfin|Kardszárnyú delfin|Pingvin|Pelikán|Gólya|Gém|Jégmadár|Krokodil|Aligátor|Nagy fehér cápa|Házimacska",
        "2": "Halászsas|Sirály|Kormorán|Kárókatona|Lunda|Albatrosz|Szula|Búvármadár|Vöcsök|Kacsa|Hattyú|Rozmár|Narvál|Beluga|Tigriscápa|Pörölycápa",
        "3": "Barrakuda|Csuka|Süllő|Harcsa|Tonhal|Lazac|Kardhal|Vitorláshal|Rája|Muréna|Polip|Tintahal|Kalmár|Anakonda|Vízisikló|Kajmán",
        "4": "Gaviál|Aligátorteknős|Közönséges fóka|Leopárdfóka|Elefántfóka|Közönséges delfin|Palackorrú delfin|Gyilkos bálna|Hosszúszárnyú delfin|Óriásvidra|Tengeri vidra|Halászmacska|Mosómedve|Nyérc|Görény|Rozsomák",
        "5": "Halászbagoly|Bakcsó|Kócsag|Ibisz|Kanálcsőrű|Fregattmadár|Sarki csér|Küszvágó csér|Közönséges lunda|Császárpingvin|Adélie-pingvin|Szamárpingvin|Királypingvin|Rétisas|Fehérfejű rétisas|Vándorsólyom",
        "6": "Bivalycsőrű pelikán|Króker|Kígyónyakú madár|Harkálycsőrű vöcsök|Törpegém|Szürke gém|Vörös gém|Bölömbika|Pocok- és vízi csuka|Farkashal|Fűrészesrája|Tüskésrája|Elektromos rája|Elektromos angolna|Piranha|Bichir",
        "7": "Botoscsiga|Kúposcsiga|Vízikígyó|Szürke tengeri kígyó|Matamata teknős|Ökörbéka|Karmosmókus|Vízicickány|Halászdenevér|Mocsári menyét|Laposfejű macska|Húsevő erszényes|Folyami delfin|Amazonasi folyamidelfin|Gangeszi folyamidelfin|Baikal-fóka"
      },
      "aliases": {
        "medve": "Barnamedve",
        "jegesmedve": "Jegesmedve",
        "vidra": "Vidra",
        "foka": "Fóka",
        "delfin": "Delfin",
        "orka": "Kardszárnyú delfin",
        "pingvin": "Pingvin",
        "pelikan": "Pelikán",
        "jegmadar": "Jégmadár",
        "capa": "Nagy fehér cápa",
        "macska": "Házimacska",
        "kormoran": "Kormorán",
        "halaszsas": "Halászsas",
        "mosomedve": "Mosómedve"
      }
    },
    {
      "id": "kr_alt_lencses_targy",
      "group": "altalanos",
      "topicTag": "has_lens",
      "style": "creative",
      "prompt": "Tárgy, amin lencse van",
      "hint": "Optikai lencsét tartalmazó használati, tudományos és hétköznapi eszközök, például a szemüveg, a fényképezőgép vagy a mikroszkóp.",
      "person": false,
      "wikiHints": [
        "lencse",
        "szemuveg",
        "fenykepezogep",
        "mikroszkop",
        "tavcso",
        "nagyito",
        "projektor"
      ],
      "enWikiHints": [
        "lens",
        "glasses",
        "camera",
        "microscope",
        "telescope",
        "magnifying glass",
        "projector"
      ],
      "tiers": {
        "1": "Szemüveg|Napszemüveg|Kontaktlencse|Fényképezőgép|Videokamera|Okostelefon|Mikroszkóp|Távcső|Nagyító|Projektor|Webkamera|Biztonsági kamera|Kukucskáló|Zseblámpa|Autólámpa|Látcső",
        "2": "Csillagászati távcső|Búvárszemüveg|Úszószemüveg|Védőszemüveg|Síszemüveg|VR-szemüveg|AR-szemüveg|3D szemüveg|Diavetítő|Írásvetítő|Mozivetítő|Reflektor|Kocsilámpa|Kerékpárlámpa|Fejlámpa|Fényszóró",
        "3": "Olvasószemüveg|Bifokális szemüveg|Multifokális szemüveg|Műtéti nagyító|Ékszerésznagyító|Lupe|Szkenner|Fénymásoló|Vonalkód-leolvasó|Lézerpointer|DVD-lejátszó|Blu-ray lejátszó|CD-lejátszó|Napelem|Közlekedési lámpa|Bója",
        "4": "Színpadi reflektor|Fotóvaku|Hőkamera|Éjjellátó|Akciókamera|Drónkamera|Autós fedélzeti kamera|Kaputelefon kamera|Szemfenéktükör|Otoszkóp|Endoszkóp|Laparoszkóp|Földmérő teodolit|Távmérő|Lézertávmérő|Házimozi projektor",
        "5": "Világítótorony|Keresőlámpa|Munkalámpa|Ködlámpa|Hátsó lámpa|Indexlámpa|Személyi nagyító|Bélyegnéző|Térképnagyító|Képkeretező kamera|Polaroid fényképezőgép|Tükörreflexes fényképezőgép|Objektív|Teleobjektív|Nagylátószögű objektív|Makróobjektív",
        "6": "Fresnel-lencse|Kollimátor|Spektroszkóp|Refraktométer|Interferométer|Polariméter|Periszkóp|Kaleidoszkóp|Kamerás szemüveg|Okosszemüveg|Szemműtét-lézer|Pisztolylámpa|Távcsöves irányzék|Célzó távcső|Red dot irányzék|Szkennelő mikroszkóp",
        "7": "Asztrológiai teleszkóp|Cassegrain-távcső|Refraktor távcső|Konfokális mikroszkóp|Fáziskontraszt mikroszkóp|Binokuláris sztereomikroszkóp|Kamerás kapszula|Kolonoszkóp|Bronchoszkóp|Kamerás endoszkóp|Színpadi moving head|Gobo projektor|Optikai egér|Száloptikai lencse|Kondenzorlencse|Aplanatikus lencse"
      },
      "aliases": {
        "szemuveg": "Szemüveg",
        "napszemuveg": "Napszemüveg",
        "kontaktlencse": "Kontaktlencse",
        "fenykepezogep": "Fényképezőgép",
        "kamera": "Videokamera",
        "telefon": "Okostelefon",
        "mikroszkop": "Mikroszkóp",
        "tavcso": "Távcső",
        "nagyito": "Nagyító",
        "projektor": "Projektor",
        "webkamera": "Webkamera",
        "kukucskalo": "Kukucskáló",
        "teleszkop": "Csillagászati távcső",
        "lupe": "Lupe"
      }
    },
    {
      "id": "kr_alt_szivas_eszkoz",
      "group": "altalanos",
      "topicTag": "uses_suction",
      "style": "creative",
      "prompt": "Szívóerőt használó tárgy vagy állat",
      "hint": "Minden, ami vákuummal vagy szívással működik, például a porszívó, a WC-pumpa, a polip vagy a szívószál.",
      "person": false,
      "wikiHints": [
        "szivoero",
        "porszivo",
        "pumpa",
        "vakuum",
        "polip",
        "pioca",
        "szivoszal",
        "szivokorong"
      ],
      "enWikiHints": [
        "suction",
        "vacuum cleaner",
        "plunger",
        "octopus",
        "leech",
        "straw",
        "suction cup"
      ],
      "tiers": {
        "1": "Porszívó|WC-pumpa|Szívószál|Polip|Pióca|Tapadókorong|Szívócső|Fecskendő|Pipetta|Cumi|Szúnyog|Páraelszívó|Elszívóventilátor|Légkondicionáló|Morzsaporszívó|Robotporszívó",
        "2": "Tintahal|Kalmár|Levelibéka|Tapadóhal|Kullancs|Bolha|Póka|Csiga|Szívóféreg|Orrszívó|Mellszívó|Tejleszívó|Köpöly|Vákuumos tárolótasak|Vákuumszivattyú|Vízszivattyú",
        "3": "Vákuumfóliázó|Duguláselhárító|Csatornatisztító autó|Utcaseprő autó|Lombfújó-szívó|Fúvószívó|Árnyékszék-szippantó|Szippantós kocsi|Olajleszívó|Üzemanyag-szívó|Szifon|Búvárszivattyú|Fogorvosi nyálszívó|Sebészi elszívó|Szívópisztoly|Porzsák",
        "4": "Autós porszívó|Központi porszívó|Kézi porszívó|Száraz-nedves porszívó|Gőztisztító-porszívó|Szőnyegtisztító gép|Ablaklehúzó-porszívó|Akváriumi aljzattisztító|Gyermek orrszívó porszívó|Gázelszívó|Kéményelszívó|Füstelszívó|Párafogó|Szagelszívó|Laboratóriumi szívó|Üvegvákuum",
        "5": "Kagyló|Ingola|Nyakascsiga|Vámpírdenevér|Harcsa|Algázó hal|Szívóharcsa|Gekkó|Tapadóujjú gyík|Buzogányos polip|Kékgyűrűs polip|Óriáspolip|Fésűsmedúza|Tengeri csillag|Tengeri uborka|Csikóhal",
        "6": "Vákuumos emelő|Üvegemelő tapadókorong|Autótartó tapadókorong|Zuhanytartó tapadókorong|Vákuumos telefonállvány|Horpadáskihúzó|Bőrtisztító vákuum|Arcvákuum|Köpölyöző pohár|Vákuumcső|Vákuumpalack|Termosz|Szívókosár|Szívószelep|Fojtószelep|Porlasztó",
        "7": "Venturi-cső|Ejektor|Injektor|Aspirátor|Büchner-tölcsér|Vízsugárszivattyú|Diffúziós szivattyú|Turbómolekuláris szivattyú|Krioszivattyú|Ion-szivattyú|Szívódugattyú|Gázelnyelő|Szorbens|Vákuumkamra|Exszikkátor|Liofilizátor"
      },
      "aliases": {
        "porszivo": "Porszívó",
        "wc pumpa": "WC-pumpa",
        "szivoszal": "Szívószál",
        "polip": "Polip",
        "pioca": "Pióca",
        "tapadokorong": "Tapadókorong",
        "fecskendo": "Fecskendő",
        "pipetta": "Pipetta",
        "cumi": "Cumi",
        "szunyog": "Szúnyog",
        "paraelszivo": "Páraelszívó",
        "robotporszivo": "Robotporszívó",
        "mellszivo": "Mellszívó",
        "orrszivo": "Orrszívó",
        "kullancs": "Kullancs"
      }
    },
    {
      "id": "kr_alt_csipo_allat",
      "group": "altalanos",
      "topicTag": "stinging_animal",
      "style": "creative",
      "prompt": "Csípő vagy szúró állat",
      "hint": "Minden élőlény, amely fullánkkal, csalánsejtekkel vagy tüskével szúr, csíp vagy mérgez.",
      "person": false,
      "wikiHints": [
        "fullank",
        "csipo",
        "meh",
        "darazs",
        "lodarazs",
        "szunyog",
        "skorpio",
        "meduza",
        "hangya"
      ],
      "enWikiHints": [
        "stinging animal",
        "bee",
        "wasp",
        "hornet",
        "scorpion",
        "jellyfish",
        "ant"
      ],
      "tiers": {
        "1": "Méh|Darázs|Lódarázs|Szúnyog|Skorpió|Medúza|Tűzhangya|Vöröshangya|Poszméh|Dongó|Bögöly|Bolha|Ágyi poloska|Kullancs|Tetű|Tüskésrája",
        "2": "Háziméh|Kecskedarázs|Német darázs|Papírdarázs|Közönséges darázs|Ázsiai lódarázs|Kocka medúza|Portugál gálya|Tengeri darázs|Tengeri anemone|Tengeri rózsa|Tengeri sün|Tűzhal|Pókhal|Százlábú|Ezerlábú",
        "3": "Vérpöttyös szúnyog|Tigrisszúnyog|Maláriaszúnyog|Muslica|Púposszúnyog|Homoklégy|Cecelégy|Istállólégy|Tűzcsipke|Csalán|Kúposcsiga|Tengeri csillag|Tengeri uborka|Csikóhal|Harcsa|Törpeharcsa",
        "4": "Bársonyos hangya|Fáraóhangya|Golyóhangya|Gyilkos méh|Afrikai méh|Földiméh|Kékdarazsak|Tarantula-darázs|Cazador|Sivatagi skorpió|Császárskorpió|Kárpáti skorpió|Halálleső skorpió|Fekete özvegy|Barna remetepók|Farkaspók",
        "5": "Bozótcsipkés|Púposlepke|Aranyfarú lepke|Fenyőbusa|Fűrészeslepke|Púpos szúnyog|Lótetű|Közönséges fülbemászó|Tüzes polip|Kékgyűrűs polip|Kígyófarkú csillag|Koronás tengeri csillag|Kőhal|Sárkányfejű hal|Bőgőhal|Oroszlánhal",
        "6": "Búvárpoloska|Hátúszó poloska|Vízi skorpió|Botpoloska|Csipkés poloska|Rablópoloska|Csókos poloska|Tölcsérpók|Sydneyn tölcsérhálós pók|Darázspók|Keresztespók|Csőszpók|Méhszúnyog|Zengőlégy|Darázscincér|Pókvadász darázs",
        "7": "Bátí-medúza|Irukandji medúza|Oroszlánsörényű medúza|Cézárféreg|Tűzféreg|Borsóféreg|Kő-skorpió|Ázsiai erdei skorpió|Vastagfarkú skorpió|Közönséges kúposcsiga|Földrajzi kúposcsiga|Csíkoshátú tengeri kígyó|Vízisikló|Sün-hal|Tüskés sügér|Fehérszegélyű rája"
      },
      "aliases": {
        "meh": "Méh",
        "darazs": "Darázs",
        "lodarazs": "Lódarázs",
        "szunyog": "Szúnyog",
        "skorpio": "Skorpió",
        "meduza": "Medúza",
        "tuzhangya": "Tűzhangya",
        "poszmeh": "Poszméh",
        "dongo": "Dongó",
        "bogoly": "Bögöly",
        "bolha": "Bolha",
        "kullancs": "Kullancs",
        "tetu": "Tetű",
        "agyi poloska": "Ágyi poloska",
        "tuskessaja": "Tüskésrája"
      }
    },
    {
      "id": "kr_alt_legfuvo_eszkoz",
      "group": "altalanos",
      "topicTag": "air_blower",
      "style": "creative",
      "prompt": "Levegőt fújó gép vagy eszköz",
      "hint": "Minden, amit levegő áramoltatására, szárításra, fűtésre, hűtésre vagy felfújásra terveztek.",
      "person": false,
      "wikiHints": [
        "ventilator",
        "hajszarito",
        "lombfujo",
        "pumpa",
        "kompresszor",
        "legkondi",
        "fujtato"
      ],
      "enWikiHints": [
        "air blower",
        "fan",
        "hair dryer",
        "leaf blower",
        "compressor",
        "pump",
        "bellows"
      ],
      "tiers": {
        "1": "Ventilátor|Hajszárító|Lombfújó|Légkondicionáló|Hőlégfúvó|Biciklipumpa|Légpumpa|Kompresszor|Legyező|Fújtató|Páraelszívó|Air fryer|Légkeveréses sütő|Kézszárító|Porszívó fúvó funkcióval|Fújtatós orgona",
        "2": "Mennyezeti ventilátor|Asztali ventilátor|Toronyventilátor|Autó fűtés|Klima|Légtisztító|Légfüggöny|Szélgép|Fújópisztoly|Festékszóró|Airbrush|Matracpumpa|Labdapumpa|Gumiabroncs-pumpa|Kovácstűzhely fújtató|Kéményventilátor",
        "3": "Légfűtő|Ventilátoros fűtőtest|Hőpisztoly|Főzőlap-elszívó|Konyhai szagelszívó|Fürdőszobai elszívó|Számítógép hűtőventilátor|Laptop hűtőpad|Autó hűtőventilátor|Szárítógép|Gőzölős szárító|Cipőszárító|Sísbakancs-szárító|Párátlanító|Párásító|Hidegpárásító",
        "4": "Kerti lombporszívó|Légseprű|Légcsatorna-ventilátor|Csőventilátor|Tetőventilátor|Ipari ventilátor|Csarnokventilátor|Radiálventilátor|Axiálventilátor|Műhelykompresszor|Olajmentes kompresszor|Csavarkompresszor|Dugattyús kompresszor|Búvárkompresszor|Oxigénkoncentrátor|Inhalátor",
        "5": "CPAP gép|Lélegeztetőgép|Oxigénmaszk|Fogorvosi levegőpisztoly|Sűrített levegős palack|Porfújó spray|Körömszárító|UV lámpás szárító|Autómosó szárító|Kapu légfúvó|Felfújható ugrálóvár ventilátor|Hőlégballon ventilátor|Szélcsatorna|Bárka fújtató|Harmonika|Trombitás tüdő",
        "6": "Légpárnás hajó|Légpárnás asztal|Léghoki asztal|Csőposta|Pneumatikus kalapács|Sűrített levegős csavarozó|Fújószárító|Szőnyegszárító|Falnedvesség-szárító|Gabonaszárító|Szénaszárító|Szárazjég-fújó|Homokfúvó|Vízszigetelő hőlégfúvó|Műanyag-hegesztő|Zugfúvó",
        "7": "Búvónyílás-szellőztető|Tűzoltási füstelszívó|Pozitív nyomású ventilátor|Turbófeltöltő|G-lader|Roots-fúvó|Centrifugális fúvó|Keresztáramú ventilátor|Tangenciális ventilátor|Laminar flow fülke|Szigorú tisztaszoba légkezelő|Rekuperátor|Hővisszanyerős szellőztető|Fűtőlevegős kemence|Szellőztető akna|Légkés"
      },
      "aliases": {
        "ventilator": "Ventilátor",
        "hajszarito": "Hajszárító",
        "lombfujo": "Lombfújó",
        "klima": "Légkondicionáló",
        "legkondi": "Légkondicionáló",
        "holegfuvo": "Hőlégfúvó",
        "pumpa": "Légpumpa",
        "biciklipumpa": "Biciklipumpa",
        "kompresszor": "Kompresszor",
        "legyezo": "Legyező",
        "fujtato": "Fújtató",
        "kezszarito": "Kézszárító",
        "airbrush": "Airbrush",
        "hopisztoly": "Hőpisztoly"
      }
    },
    {
      "id": "kr2_alt_furdoszoba",
      "group": "altalanos",
      "topicTag": "f_rd_szoba",
      "style": "concrete",
      "prompt": "Fürdőszobai tárgy vagy kellék",
      "hint": "Gondolj arra, amit a mosdónál, zuhanyzónál vagy a kádnál használsz!",
      "person": false,
      "wikiHints": [
        "fürdőszoba",
        "higiénia",
        "tusoló",
        "mosdó",
        "törölköző"
      ],
      "enWikiHints": [
        "bathroom",
        "hygiene"
      ],
      "tiers": {
        "1": "Törölköző|Fogkefe|Fogkrém|Szappan|Sampon|Zuhanyzó|Kád|Mosdó|WC-csésze|Tükör",
        "2": "WC-papír|Szivacs|Hajszárító|Fésű|Hajkefe|Tusfürdő|Balzsam|Fürdőköpeny|Fogmosópohár|Szappantartó",
        "3": "Zuhanyfüggöny|Fürdőszobaszőnyeg|Szennyestartó|Borotva|Borotvahab|Testápoló|Dezodor|Körömvágó olló|Fültisztító pálcika|Vattakorong",
        "4": "WC-kefe|Pumpás szappanadagoló|Fogkefetartó|Sminktükör|Mérleg|Bidé|Zuhanyfej|Csaptelep|Törölközőtartó|Papírzsebkendő",
        "5": "Fürdősó|Habfürdő|Arclemosó|Bőrradír|Kő|Habkő|Hajgumi|Hajcsat|Zuhanysapka|Kéztörlő",
        "6": "WC-ülőkefedél|Lefolyó|Szifon|Szellőzőventilátor|Páramentesítő|Fogpiszkáló|Fogselyem|Szájvíz|Villanyborotva|Epilátor",
        "7": "Lábáztató tál|Káddugó|Zuhanygégecső|Szappanreszelő|Borotvapamacs|Borotválkozó tál|Bidécsap|Kézszárító|Illatosító rúd|WC-ülőke"
      },
      "aliases": {
        "torolkozo": "Törölköző",
        "fogkefe": "Fogkefe",
        "wc papir": "WC-papír",
        "hajszarito": "Hajszárító"
      }
    },
    {
      "id": "kr2_alt_ekszer",
      "group": "altalanos",
      "topicTag": "_kszerek",
      "style": "concrete",
      "prompt": "Ékszer vagy divatkiegészítő",
      "hint": "Gondolj arra, amit a csuklón, nyakon, fülön vagy ujjadon viselsz!",
      "person": false,
      "wikiHints": [
        "ékszer",
        "gyűrű",
        "nyaklánc",
        "fülbevaló",
        "kiegészítő"
      ],
      "enWikiHints": [
        "jewelry",
        "fashion accessory"
      ],
      "tiers": {
        "1": "Gyűrű|Nyaklánc|Fülbevaló|Karkötő|Karóra|Bross|Medál|Nyakék|Eljegyzési gyűrű|Jegygyűrű",
        "2": "Karperec|Lánc|Bokalánc|Pecsétgyűrű|Hajpánt|Fejpánt|Napszemüveg|Szemüveg|Nyakkendő|Csokornyakkendő",
        "3": "Öv|Sál|Kendő|Bőröv|Mandzsettagomb|Nyakkendőtű|Hajcsat|Hajtű|Kitűző|Diadém",
        "4": "Tiara|Korona|Choker|Függő|Klisé|Piercing|Orrkarika|Köldökpiercing|Karkötőóra|Zsebóra",
        "5": "Amulett|Talizmán|Kamea|Gyöngysor|Szemüveglánc|Brossű|Mellbross|Fülklipsz|Kufflink|Cipőcsat",
        "6": "Mellékfülbevaló|Szoliter gyűrű|Koktélgyűrű|Rózsafüzér|Karkötőmedál|Charm|Kulcstartó|Pénztárca|Retikül|Kuplungtáska",
        "7": "Locket|Parure|Karpánt|Lábszárék|Fejdísz|Párta|Csipkeszalag|Korsázs|Melltű|Szíjcsat"
      },
      "aliases": {
        "gyuru": "Gyűrű",
        "nyaklanc": "Nyaklánc",
        "fulbevalo": "Fülbevaló",
        "karkoto": "Karkötő",
        "napszemuveg": "Napszemüveg"
      }
    },
    {
      "id": "kr2_alt_lakas_helyiseg",
      "group": "altalanos",
      "topicTag": "lak_s",
      "style": "concrete",
      "prompt": "Helyiség egy lakásban",
      "hint": "Gondolj a szobákra és a ház különböző részeire!",
      "person": false,
      "wikiHints": [
        "helyiség",
        "szoba",
        "lakás",
        "konyha",
        "fürdőszoba"
      ],
      "enWikiHints": [
        "room",
        "house interior"
      ],
      "tiers": {
        "1": "Nappali|Hálószoba|Konyha|Fürdőszoba|WC|Előszoba|Ebédlő|Gyerekszoba|Dolgozószoba|Folyosó",
        "2": "Spájz|Kamra|Mosókonyha|Gardrób|Garázs|Pince|Padlás|Erkély|Terasz|Lépcsőház",
        "3": "Vendégszoba|Társalgó|Előtér|Veranda|Télikert|Szauna|Konditerem|Műhely|Raktár|Zuhanyzó",
        "4": "Lépcsőforduló|Galéria|Közlekedő|Hall|Szalon|Könyvtárszoba|Billiárdszoba|Moziszoba|Borospince|Kazánház",
        "5": "Beépített szekrény|Fülke|Alkóv|Pantry|Kiszolgáló helyiség|Mellékhelyiség|Zsilip|Sátortető|Teraszajtó|Gépészeti helyiség",
        "6": "Váróterem|Recepció|Titkárság|Tárgyaló|Iroda|Archívum|Öltöző|Kantin|Menza|Ebédlőcsarnok",
        "7": "Bálterem|Trónterem|Előcsarnok|Kripta|Kápolna|Műterem|Atrium|Loggia|Kloiszter|Refektórium"
      },
      "aliases": {
        "haloszoba": "Hálószoba",
        "furdoszoba": "Fürdőszoba",
        "eloszoba": "Előszoba",
        "ebedlo": "Ebédlő",
        "spajz": "Spájz"
      }
    },
    {
      "id": "kr2_alt_iskolai_irodai",
      "group": "altalanos",
      "topicTag": "iroda_iskola",
      "style": "concrete",
      "prompt": "Iskolai vagy irodai eszköz",
      "hint": "Gondolj a tolltartóban vagy az íróasztalon lévő dolgokra!",
      "person": false,
      "wikiHints": [
        "irodaszer",
        "iskolaszer",
        "toll",
        "füzet",
        "papír"
      ],
      "enWikiHints": [
        "stationery",
        "office supplies"
      ],
      "tiers": {
        "1": "Toll|Ceruza|Radír|Hegyező|Vonalzó|Füzet|Könyv|Olló|Ragasztó|Papír",
        "2": "Körző|Szögmérő|Tolltartó|Mappa|Dosszié|Irattartó|Tűzőgép|Lyukasztó|Gémkapocs|Filctoll",
        "3": "Kiemelő|Színes ceruza|Zsírkréta|Kréta|Táblatörlő|Tinta|Tintapatron|Töltőtoll|Golyóstoll|Hibajavító",
        "4": "Boríték|Bélyeg|Post-it|Jegyzetfüzet|Határidőnapló|Naptár|Számológép|Tábla|Flipchart|Fólia",
        "5": "Genotherm|Gyűrűsmappa|Kapocskiszedő|Ragasztószalag|Vágókés|Vágólap|Stempel|Bélyegzőpárna|Tűzőkapocs|Iratrendező",
        "6": "Műszaki rajzlap|Pauszpapír|Milliméterpapír|Aquarellpapír|Pasztellkréta|Tus|Rajztábla|Sínvonalzó|Logarléc|Térkép",
        "7": "Nyomtatópapír|Toner|Patron|Laminálófólia|Spirálfűző|Iratszekrény|Iratmegsemmisítő|Projektor|Távirányító|Lézerpointer"
      },
      "aliases": {
        "radir": "Radír",
        "hegyezo": "Hegyező",
        "vonalzo": "Vonalzó",
        "fuzet": "Füzet",
        "tuzogep": "Tűzőgép"
      }
    },
    {
      "id": "kr2_alt_erzelem_hangulat",
      "group": "altalanos",
      "topicTag": "_rzelmek",
      "style": "concrete",
      "prompt": "Érzelem vagy hangulat",
      "hint": "Gondolj az emberi érzésekre, jó és rossz hangulatokra egyaránt!",
      "person": false,
      "wikiHints": [
        "érzelem",
        "hangulat",
        "öröm",
        "szomorúság",
        "félelem"
      ],
      "enWikiHints": [
        "emotion",
        "mood"
      ],
      "tiers": {
        "1": "Öröm|Szomorúság|Düh|Félelem|Szerelem|Boldogság|Harag|Bánat|Izgalom|Nyugalom",
        "2": "Unalom|Szégyen|Büszkeség|Féltékenység|Irigység|Hála|Meglepetés|Csalódás|Remény|Kétségbeesés",
        "3": "Szorongás|Pánik|Undor|Megvetés|Részvét|Empátia|Csodálat|Tisztelet|Kíváncsiság|Elégedettség",
        "4": "Bűntudat|Lelkiismeret-furdalás|Nosztalgia|Vágyakozás|Eufória|Melankólia|Apátia|Feszültség|Kimerültség|Zavarodottság",
        "5": "Káröröm|Megbánás|Bizonytalanság|Feszengés|Kényelmetlenség|Derű|Békesség|Rajongás|Elhivatottság|Hitetlenkedés",
        "6": "Mámor|Extázis|Depresszió|Frusztráció|Kudarcérzés|Kirekesztettség|Magány|Hontalanság|Vágy|Szenvedély",
        "7": "Ambiavalencia|Sérülékenység|Katarzis|Apathia|Spleen|Weltschmerz|Schadenfreude|Honi vágy|Keserűség|Döbbenet"
      },
      "aliases": {
        "orom": "Öröm",
        "szomorusag": "Szomorúság",
        "felelem": "Félelem",
        "boldogsag": "Boldogság",
        "izgalom": "Izgalom"
      }
    },
    {
      "id": "kr2_alt_labbeli",
      "group": "altalanos",
      "topicTag": "l_bbelik",
      "style": "concrete",
      "prompt": "Lábbeli vagy cipőtípus",
      "hint": "Gondolj a mindennapi, sport-, téli és nyári lábbelikre!",
      "person": false,
      "wikiHints": [
        "lábbeli",
        "cipő",
        "csizma",
        "szandál",
        "papucs"
      ],
      "enWikiHints": [
        "footwear",
        "shoes"
      ],
      "tiers": {
        "1": "Cipő|Csizma|Szandál|Papucs|Sportcipő|Bakancs|Tűsarkú|Balerinacipő|Tornacipő|Flip-flop",
        "2": "Bokacsizma|Gumicsizma|Mokaszin|Félcipő|Futócipő|Túrabakancs|Túraszandál|Mamusz|Körömcipő|Platformcipő",
        "3": "Lovaglócsizma|Munkavédelmi bakancs|Focicipő|Teniszcipő|Kosárlabdacipő|Korcsolya|Síbakancs|Görkorcsolya|Espadrilles|Klumpa",
        "4": "Oxford cipő|Derby cipő|Loafer|Chelsea csizma|Cowboy csizma|Ugg csizma|Sneaker|Deszkás cipő|Mászócipő|Úszócipő",
        "5": "Balerina|Magassarkú|Éktalpú|Törpesarkú|Slingback|Mule|Mary Jane|Gladiátor szandál|Sarus|Bőrcipő",
        "6": "Vízicipő|Balettcipő|Spicc-cipő|Szteppcipő|Tánccipő|Bowlingcipő|Golfcipő|Kerékpáros cipő|Mágnescipő|Búvártalp",
        "7": "Brogue|Monk strap|Chukka|Desert boot|Jodhpur|Wellington|Pumps|Sabot|Tabi|Huarache"
      },
      "aliases": {
        "cipo": "Cipő",
        "szandal": "Szandál",
        "sportcipo": "Sportcipő",
        "tusarku": "Tűsarkú",
        "tornacipo": "Tornacipő"
      }
    },
    {
      "id": "kr2_alt_kemping_felszereles",
      "group": "altalanos",
      "topicTag": "kemping_t_ra",
      "style": "concrete",
      "prompt": "Kemping- vagy túrafelszerelés",
      "hint": "Gondolj arra, amit sátorozáshoz vagy erdei túrához viszel magaddal!",
      "person": false,
      "wikiHints": [
        "kemping",
        "túra",
        "sátor",
        "hálózsák",
        "hátizsák"
      ],
      "enWikiHints": [
        "camping gear",
        "hiking"
      ],
      "tiers": {
        "1": "Sátor|Hálózsák|Hátizsák|Elemlámpa|Kulacs|Iránytű|Térkép|Bakancs|Derékalj|Zsebkés",
        "2": "Fejlámpa|Kempingfőző|Gázpalack|Öngyújtó|Gyufa|Termosz|Túrabot|Esőkabát|Szúnyogriasztó|Elsősegélycsomag",
        "3": "Függőágy|Kempingasztal|Kempingszék|Hűtőtáska|Bicska|Fejsze|Kötél|Karabiner|Cövek|Poncsó",
        "4": "Polifoam|Felfújható matrac|Vízszűrő|Edénykészlet|Csajka|Kanálgép|Bőrtok|Síp|Napkrém|Távcső",
        "5": "GPS|Powerbank|Napelemes töltő|Tűzgyújtó szikravető|Tábortűzrács|Ponyva|Sátorcövek|Feszítőzsinór|Víztartály|Lábszárvédő",
        "6": "Kamásli|Hómacska|Jégcsákány|Bivakzsák|Kempinglámpa|Szúnyogháló|Kéztörlő|Szárítókötél|Túraőrs|Multitool",
        "7": "Tárkonyos edény|Alkoholos főző|Hordozható WC|Zuhanyzsák|Szélfogó|Paracord|Túlélőfólia|Vízhatlan zsák|Rádió|Vízforraló kanna"
      },
      "aliases": {
        "sator": "Sátor",
        "halozsak": "Hálózsák",
        "hatizsak": "Hátizsák",
        "elemlampa": "Elemlámpa",
        "iranytu": "Iránytű"
      }
    },
    {
      "id": "kr2_alt_strand_kellek",
      "group": "altalanos",
      "topicTag": "strand",
      "style": "concrete",
      "prompt": "Strandkellék",
      "hint": "Gondolj arra, amit a strandra, vízpartra viszel!",
      "person": false,
      "wikiHints": [
        "strand",
        "nyár",
        "fürdőruha",
        "napernyő",
        "naptej"
      ],
      "enWikiHints": [
        "beach gear",
        "summer"
      ],
      "tiers": {
        "1": "Fürdőruha|Törölköző|Naptej|Napernyő|Napszemüveg|Papucs|Szalmakalap|Strandlabda|Gumimatrac|Strandtáska",
        "2": "Úszógumi|Karúszó|Búvárszemüveg|Légzőcső|Búvártalp|Napozóágy|Pléd|Hűtőtáska|Kulacs|Vödör",
        "3": "Lapát|Homokozóforma|Frizbi|Tollasütő|Strandröplabda|Strandfoci|Napozósátor|Szélfogó|Karszalag|Ajakír",
        "4": "Napozás utáni krém|Sildes sapka|Baseball sapka|Vízicipő|Úszószemüveg|Úszósapka|Kártyapakli|Könyv|Magazin|Powerbank",
        "5": "Vízhatlan telefontok|Vízipisztoly|Vízicsúszda|Gumicsónak|SUP|Kajak|Evező|Búvármaszk|Orrclip|Füldugó",
        "6": "Felfújható fotel|Felfújható unikornis|Strandkendő|Pareo|Kaftán|Napozóolaj|Bronzosító|Önbarnító|Rovarriasztó|Legyező",
        "7": "Vízisí|Wakeboard|Szörfdeszka|Kite|Párna|Pvc táska|Homokszita|Kagylógyűjtő háló|Napellenző|Vízágy"
      },
      "aliases": {
        "furdoruha": "Fürdőruha",
        "napernyo": "Napernyő",
        "napszemuveg": "Napszemüveg",
        "uszozumi": "Úszógumi",
        "buvarszemuveg": "Búvárszemüveg"
      }
    },
    {
      "id": "kr2_alt_repulo_eszkoz",
      "group": "altalanos",
      "topicTag": "rep_l_s",
      "style": "concrete",
      "prompt": "Repülő jármű vagy eszköz",
      "hint": "Gondolj mindenre, ami az égen repül vagy lebeg!",
      "person": false,
      "wikiHints": [
        "légi jármű",
        "repülőgép",
        "helikopter",
        "hőlégballon",
        "drón"
      ],
      "enWikiHints": [
        "aircraft",
        "aviation"
      ],
      "tiers": {
        "1": "Repülőgép|Helikopter|Hőlégballon|Drón|Vitorlázógép|Vadászgép|Rakéta|Űrhajó|Siklóernyő|Ejtőernyő",
        "2": "Utasszállító repülőgép|Teherszállító gép|Léghajó|Zeppelin|Hidroplán|Biplán|Kétfedelű repülő|Bombázó|Magángép|Katonai helikopter",
        "3": "Kvadrokopter|Sárkányrepülő|Motoros sárkány|Autógiro|Girokopter|Konvertiplán|Űrkomp|Holdkomp|Műhold|Űrállomás",
        "4": "Hőlégfúvó ballon|Meteorológiai ballon|Kísérleti repülőgép|Lopakodó|Sugárhajtású gép|Propelleres gép|Könnyűrepülő|Műrepülő|Mentőhelikopter|Tűzoltó repülő",
        "5": "Felderítőgép|Légi utántöltő|Drónrepülő|Pilóta nélküli gép|Kétszemélyes repülő|Sportrepülő|Képzőrepülő|Függőlegesen felszálló gép|Szuperszonikus gép|Vízirepülő",
        "6": "Ornitopter|Léghajó-gondola|Papírsárkány|Bumeráng|Repülő csészealj|Rakétahajtómű|Légpárnás|Légi jármű|Zeppelinek|Kötött ballon",
        "7": "Stratoliner|Hiperszonikus gép|Napelemes repülő|Elektromos repülő|Légitaxi|Ekranoplán|VTOL|Harrier|Concorde|Triplán"
      },
      "aliases": {
        "repulogep": "Repülőgép",
        "holegballon": "Hőlégballon",
        "dron": "Drón",
        "vitorlazogep": "Vitorlázógép",
        "ejtoernyo": "Ejtőernyő"
      }
    },
    {
      "id": "kr2_alt_unnep_kellek",
      "group": "altalanos",
      "topicTag": "_nnepek",
      "style": "concrete",
      "prompt": "Karácsonyi vagy ünnepi kellék",
      "hint": "Gondolj a karácsonyfa-, húsvét- és szilveszteri díszekre!",
      "person": false,
      "wikiHints": [
        "karácsony",
        "ünnep",
        "dísz",
        "fenyőfa",
        "ajándék"
      ],
      "enWikiHints": [
        "holiday decoration",
        "christmas"
      ],
      "tiers": {
        "1": "Karácsonyfa|Gömb|Fényfüzér|Csillagszóró|Adventi koszorú|Gyertya|Ajándék|Masni|Hóember|Girland",
        "2": "Szaloncukor|Csúcsdísz|Betlehem|Angyalka|Rénszarvas|Mikulás-sapka|Mikulás-csizma|Kandallódísz|Koszorú|Húsvéti tojás",
        "3": "Tojásfesték|Húsvéti nyúl|Bárányka|Konfetti|Szerpentin|Lufi|Tűzijáték|Pezsgő|Kalendárium|Adventi naptár",
        "4": "Fagyöngy|Magyal|Tobozdísz|Szalma dísz|Mézeskalács ház|Papírangyal|Csengő|Hógömb|Lampion|Üdvözlőlap",
        "5": "Csomagolópapír|Szalag|Névkártya|Bojtdísz|Fehér angyalhaj|Műhó|Csillag|Üstökös|Jászol|Szánkó dísz",
        "6": "Diótörő|Karácsonyi zokni|Ajtókoszorú|Asztali futó|Szalvéta|Gyertyatartó|Ünnepi terítő|Fenyőág|Mécsestartó|Fűzér",
        "7": "Krampusz-ág|Virgács|Búzaszem|Karácsonyi ostya|Kántálós csillag|Betlehemi csillag|Húsvéti sonka dísz|Locsolókölni|Busó álarc|Farsangi fánk dísz"
      },
      "aliases": {
        "karacsonyfa": "Karácsonyfa",
        "fenyfuzer": "Fényfüzér",
        "csillagszoro": "Csillagszóró",
        "ajandek": "Ajándék",
        "hoember": "Hóember"
      }
    },
    {
      "id": "kr2_alt_konyha_fuszernoveny",
      "group": "altalanos",
      "topicTag": "f_szerek",
      "style": "concrete",
      "prompt": "Fűszer vagy ízesítő",
      "hint": "Gondolj a fűszertartóban lévő őrölt és szemes fűszerekre!",
      "person": false,
      "wikiHints": [
        "fűszer",
        "ízesítő",
        "bors",
        "paprika",
        "só",
        "fahéj"
      ],
      "enWikiHints": [
        "spice",
        "seasoning"
      ],
      "tiers": {
        "1": "Só|Bors|Fűszerpaprika|Fahéj|Vanília|Fokhagyma|Petrezselyem|Bazsalikom|Oregánó|Rozmaring",
        "2": "Kakukkfű|Majoránna|Kapor|Tárkony|Babérlevél|Szegfűszeg|Szerecsendió|Gyömbér|Kurkuma|Curry",
        "3": "Kömény|Római kömény|Koriander|Mustármag|Chili|Cayenne-bors|Sáfrány|Kardamom|Csillagánizs|Ánizs",
        "4": "Zellerlevél|Lestyán|Zsálya|Borsikafű|Menta|Borsmenta|Citromfű|Snidling|Metélőhagyma|Szegfűbors",
        "5": "Fehér bors|Zöld bors|Rózsabors|Szumák|Zaatar|Garam masala|Harissa|Ras el hanout|Ötfűszer-keverék|Fekete bors",
        "6": "Fűszerkömény|Édeskömény|Görögszéna|Kaporlevél|Borókabogyó|Tonkabab|Szurokfű|Körömvirág|Levendula|Wasabi",
        "7": "Szecsuáni bors|Hosszú bors|Galangal|Citromnád|Kaffir lime levél|Asafoetida|Fekete só|Tengeri só|Füstölt paprika|Sáfrányos szeklice"
      },
      "aliases": {
        "so": "Só",
        "fuszerpaprika": "Fűszerpaprika",
        "fahej": "Fahéj",
        "vanilia": "Vanília",
        "oregano": "Oregánó"
      }
    },
    {
      "id": "kr2_alt_kave_tea_tipus",
      "group": "altalanos",
      "topicTag": "k_v_s_tea",
      "style": "concrete",
      "prompt": "Kávé- vagy forróital-típus",
      "hint": "Gondolj a kávéházak és teázók itallapjára!",
      "person": false,
      "wikiHints": [
        "kávé",
        "tea",
        "eszpresszó",
        "cappuccino",
        "forró csoki"
      ],
      "enWikiHints": [
        "coffee",
        "tea",
        "hot drink"
      ],
      "tiers": {
        "1": "Eszpresszó|Cappuccino|Latte|Americano|Fekete tea|Zöld tea|Forró csokoládé|Kakaó|Gyümölcstea|Kamillatea",
        "2": "Tejeskávé|Melange|Latte macchiato|Ristretto|Lungo|Fehér tea|Fekete kávé|Jegeskávé|Jegestea|Csipkebogyótea",
        "3": "Flat white|Cortado|Mocha|Ír kávé|Török kávé|Matcha|Oolong tea|Rooibos|Mentatea|Hársfatea",
        "4": "Earl Grey|Angol reggeli tea|Chai latte|Puncstea|Forralt bor|Puncs|Grog|Mate|Darjeeling|Assam",
        "5": "Affogato|Doppio|Frappé|Cold brew|Macchiato|Hosszú kávé|Koffeinmentes kávé|Koffeinmentes tea|Citromfűtea|Borsmentatea",
        "6": "Pu-erh|Sencha|Genmaicha|Jasmine tea|Lapsang souchong|Karkadé|Hibiszkusztea|Zöldbabkávé|Cikóriakávé|Aranytej",
        "7": "Chemex|V60|AeroPress|Moka pot|Turmixkávé|Dalgona kávé|Bulletproof kávé|Hojicha|Gyokuro|Kombucha"
      },
      "aliases": {
        "eszpresszo": "Eszpresszó",
        "forro csokolade": "Forró csokoládé",
        "tejeskave": "Tejeskávé",
        "zold tea": "Zöld tea",
        "ir kave": "Ír kávé"
      }
    },
    {
      "id": "kr2_alt_auto_alkatresz",
      "group": "altalanos",
      "topicTag": "aut_alkatr_szek",
      "style": "concrete",
      "prompt": "Autóalkatrész",
      "hint": "Gondolj arra, mi van egy autó motorterében, belsejében vagy kívül!",
      "person": false,
      "wikiHints": [
        "autóalkatrész",
        "autó",
        "motor",
        "fék",
        "kerék"
      ],
      "enWikiHints": [
        "car part",
        "automotive"
      ],
      "tiers": {
        "1": "Kerék|Gumiabroncs|Kormány|Fék|Motor|Akkumulátor|Kipufogó|Szélvédő|Ablaktörlő|Fényszóró",
        "2": "Visszapillantó tükör|Biztonsági öv|Légzsák|Kuplung|Sebességváltó|Gázpedál|Fékpedál|Ülés|Műszerfal|Rendszámtábla",
        "3": "Motorháztető|Csomagtartó|Lökhárító|Sárvédő|Ajtókilincs|Gyújtógyertya|Légszűrő|Olajszűrő|Hűtő|Generátor",
        "4": "Indítómotor|Vezérműszíj|Ékszíj|Féktárcsa|Fékbetét|Lengéscsillapító|Rugó|Felfüggesztés|Kormánymű|Duda",
        "5": "Katalizátor|Turbófeltöltő|Intercooler|Injektor|Üzemanyag-szivattyú|Vízhűtő|Termosztát|Kardántengely|Differenciálmű|Féltengely",
        "6": "Lambdaszonda|Légtömegmérő|Főtengely|Vezérműtengely|Dugattyú|Hengerfej|Szelep|Szíjtárcsa|Váltógomb|Kézifékkar",
        "7": "Brembo féknyereg|Kettőstömegű lendkerék|EGR-szelep|Részecskeszűrő|DPF|Vízpumpa|Olajpumpa|Különleges gyűrű|Toronycsapágy|Kormányoszlop"
      },
      "aliases": {
        "kerek": "Kerék",
        "kormany": "Kormány",
        "fek": "Fék",
        "szelvedo": "Szélvédő",
        "fenyszoro": "Fényszóró"
      }
    },
    {
      "id": "kr3_alt_elobaszoba_targy",
      "group": "altalanos",
      "topicTag": "otthon",
      "style": "creative",
      "prompt": "Tárgy vagy bútor az előszobában",
      "hint": "Pl. Fogas, cipősszekrény, tükör",
      "person": false,
      "wikiHints": [
        "előszoba",
        "fogas",
        "cipősszekrény",
        "lábtörlő",
        "esernyőtartó"
      ],
      "enWikiHints": [
        "hallway",
        "coat rack",
        "entryway"
      ],
      "tiers": {
        "1": "fogas|cipősszekrény|tükör|lábtörlő|pad|szekrény|ajtó|kilincs|kulcstartó|lámpa|villanykapcsoló",
        "2": "esernyőtartó|kabátfogas|cipőtartó|sámlik|cipőkanál|kulcsszekrény|szőnyeg|futószőnyeg|csengő|kaputelefon|villanyóra",
        "3": "előszobafal|fiókos komód|kalaptartó|falióra|képek|plakát|levéltartó|újságtartó|papucstartó|ülőke|puff|konzolasztal",
        "4": "cipőpucoló kefe|cipőkrém|impregnáló spray|ruhadarab|sálakasztó|törölközőtartó|szekrényajtó|tolóajtó|beépített szekrény|tárolódoboz|kosár",
        "5": "kültéri hőmérő|riasztóközpont|biztosítéktábla|gázóra|vízóra|szemetes|szennyestartó|levélnyílás|kémlelőnyílás|biztonsági lánc",
        "6": "esernyő|cipőszárító|cipőfűző|kapucsengő|névtábla|ajtótámasz|huzatfogó|szőnyegfogó|fali polc|dekortál|illatosító",
        "7": "vadászkalap-tartó|bőröndállvány|kalapdoboz|cipőnyújtó|sárkaparó|ajtócsengő|előtető-belső|viaszszobor|fali virágtartó|gardróbszekrény"
      }
    },
    {
      "id": "kr3_alt_haloszoba_targy",
      "group": "altalanos",
      "topicTag": "otthon",
      "style": "creative",
      "prompt": "Dolog a hálószobában",
      "hint": "Pl. Párna, éjjeli szekrény, takaró",
      "person": false,
      "wikiHints": [
        "hálószoba",
        "ágynemű",
        "matrac",
        "éjjeliszekrény",
        "takaró"
      ],
      "enWikiHints": [
        "bedroom",
        "pillow",
        "mattress"
      ],
      "tiers": {
        "1": "ágy|párna|takaró|paplan|lepedő|matrac|éjjeliszekrény|szekrény|gardrób|lámpa|ébresztőóra",
        "2": "ágyneműhuzat|párnahuzat|paplanhuzat|pléd|ágytakaró|függöny|sötétítő|szőnyeg|tükör|komód|olvasólámpa",
        "3": "ágyrács|fejtámla|díványpárna|díszpárna|ruhaakasztó|szobainas|fésülködőasztal|puff|éjjeli lámpa|redőny|reluxa",
        "4": "gumis lepedő|matracvédő|fedőmatrac|párnaközép|szoptatós párna|szúnyogháló|szemmaszk|füldugó|ékszerdoboz|parfüm|tárolókosár",
        "5": "baldachin|ágyfiók|ágyneműtartó|bölcső|kiságy|szennyeskosár|párásító|légtisztító|éjjeli fény|hangulatlámpa|falikép",
        "6": "kispárna|nagy párna|selyempárna|memóriahabos párna|steppelt takaró|gyapjútakaró|pehelypaplan|kasmírpléd|szatinlepedő|flanellepedő|kárpitozott pad",
        "7": "fésülködőtükör|paraván|hálószobai vitrin|ágyszoknya|szélharang|álomfogó|illatgyertya|melegítőpárna|vízágy|támlás szék|könyvespolc"
      }
    },
    {
      "id": "kr3_alt_nappali_targy",
      "group": "altalanos",
      "topicTag": "otthon",
      "style": "creative",
      "prompt": "Dolog a nappaliban",
      "hint": "Pl. Kanapé, dohányzóasztal, szőnyeg",
      "person": false,
      "wikiHints": [
        "nappali",
        "kanapé",
        "dohányzóasztal",
        "szőnyeg",
        "könyvespolc"
      ],
      "enWikiHints": [
        "living room",
        "sofa",
        "coffee table"
      ],
      "tiers": {
        "1": "kanapé|fotel|dohányzóasztal|szőnyeg|tévé|televízió|távirányító|könyvespolc|lámpa|függöny|szekrénysor",
        "2": "díszpárna|pléd|tálalószekrény|komód|váza|szobanövény|virágcserép|állólámpa|falióra|festmény|fényképkeret",
        "3": "sarokkanapé|puff|ülőke|hintaszék|tévéállvány|hangszóró|házimozi|játékkonzol|kandalló|könyv|magazin",
        "4": "alátét|gyertya|gyertyatartó|illatgyertya|diffúzor|asóterítő|terítő|polc|vitrin|képkeret|poszter",
        "5": "lemezjátszó|bakelitlemez|sakk-készlet|társasjáték|díszkönyv|szobor|dísztárgy|fali tükör|függönyrúd|sötétítőfüggöny|kandallópiszkáló",
        "6": "bőrkanapé|szövetkanapé|recliner fotel|bárszekrény|italos kocsi|magazintartó|távirányítótartó|szőnyegcsík|falikárpit|gobelin|bonsai",
        "7": "akvárium|terrárium|kandallórács|könyvtámasz|távcső|földgömb|kristályváza|ezüst gyertyatartó|vintage rádió|szőnyegbojt|díszdoboz"
      }
    },
    {
      "id": "kr3_alt_meroeszkoz",
      "group": "altalanos",
      "topicTag": "eszk_z",
      "style": "creative",
      "prompt": "Mérésre használt eszköz",
      "hint": "Pl. Mérőszalag, hőmérő, mérleg, stopper",
      "person": false,
      "wikiHints": [
        "mérőműszer",
        "mérleg",
        "hőmérő",
        "mérőszalag",
        "stopperóra"
      ],
      "enWikiHints": [
        "measuring instrument",
        "thermometer",
        "scale"
      ],
      "tiers": {
        "1": "mérőszalag|hőmérő|mérleg|stopper|óra|vonalzó|colstok|mérőpohár|konyhai mérleg|fürdőszobai mérleg|lázmérő",
        "2": "szögmérő|vízmérték|tolómérő|lépésszámláló|vérnyomásmérő|vércukormérő|időzítő|konyhai időzítő|homokóra|iránytű|barométer",
        "3": "higrométer|szélmérő|esőmérő|fénymérő|hangszintmérő|zajszintmérő|multiméter|feszültségmérő|árammérő|ellenállásmérő|km-óra",
        "4": "fordulatszámmérő|sebességmérő|üzemanyagszint-mérő|guminyomás-mérő|alkoholszonda|lézeres távolságmérő|mikrométer|hézagmérő|mérőkanál|mérőhenger|pipetta",
        "5": "pH-mérő|sósságmérő|cukorfokmérő|refraktométer|densitométer|nyomásmérő|manométer|vákuummérő|gázóra|villanyóra|vízóra",
        "6": "kaloriméter|spektrométer|oszcilloszkóp|geiger-müller-számláló|szeizmométer|szonár|radar|lidl-mérő|szintező|teodolit|goniométer",
        "7": "anemométer|piranométer|luxmérő|tenziométer|viszkoziméter|polariméter|planiméter|curviméter|szextáns|gnómon|astrolábium"
      }
    },
    {
      "id": "kr3_alt_irasi_eszkoz",
      "group": "altalanos",
      "topicTag": "iroda",
      "style": "concrete",
      "prompt": "Író- vagy rajzeszköz",
      "hint": "Pl. Toll, ceruza, filctoll, zsírkréta",
      "person": false,
      "wikiHints": [
        "írószer",
        "golyóstoll",
        "ceruza",
        "filctoll",
        "töltőtoll"
      ],
      "enWikiHints": [
        "writing implement",
        "pen",
        "pencil"
      ],
      "tiers": {
        "1": "toll|ceruza|filctoll|zsírkréta|golyóstoll|töltőtoll|színes ceruza|grafitceruza|kréta|szövegkiemelő|ecset",
        "2": "táblafilc|lakkfilc|alkoholos filc|rotring|mechanikus ceruza|zseléstoll|tűfilc|kalligráfiai toll|pasztellkréta|szénceruza|szén",
        "3": "irón|ácssceruza|kőművesceruza|szabókréta|viaszkréta|vékonyfilc|ecsetfilc|tustoll|mártogatós toll|lúdtoll|fémhegy",
        "4": "szivacsecset|vonalzó-toll|korektor|hibajavító|javítószalag|bélyegző|szövegpecsét|párna|tintapárna|rajzszög|körző",
        "5": "tus|tinta|akvarell ceruza|olajpasztell|krétapasztell|színezőtoll|aranytoll|ezüsttoll|láthatatlan tinta|UV toll|fényképtoll",
        "6": "sztilus|érintőtoll|digitális toll|stylus|grafikus tábla toll|kőceruza|viaszceruza|üvegceruza|festékszóró|airbrush|bőrnyomó",
        "7": "nádtoll|fémíró|íróvessző|krónikástoll|színes kréta|hólyagtoll|csontíró|párhuzamvonalzó|stenciltoll|műszaki rajztoll|rapidográf"
      }
    },
    {
      "id": "kr3_alt_edeny_fajta",
      "group": "altalanos",
      "topicTag": "konyha",
      "style": "concrete",
      "prompt": "Főző- vagy sütőedény",
      "hint": "Pl. Fazék, serpenyő, tepsi, tál",
      "person": false,
      "wikiHints": [
        "konyhai edény",
        "fazék",
        "serpenyő",
        "tepsi",
        "lábas"
      ],
      "enWikiHints": [
        "cookware",
        "saucepan",
        "frying pan"
      ],
      "tiers": {
        "1": "fazék|serpenyő|tepsi|tál|lábas|bogrács|wok|jéna|kuktak|keverőtál|tálca",
        "2": "palacsintasütő|grillserpenyő|püspökkenyér-forma|muffinsütő|tortaforma|piteforma|kuglófforma|salátástál|levesestál|mélytányér|lapostányér",
        "3": "mártásos edény|nyeles lábas|tejforraló|gőzölőedény|szűrőedény|tésztafőző|pörkölő|öntöttvas edény|római tál|cserépedény|kerámiatál",
        "4": "szufléforma|ramekin|sütőlap|tepsik|kacsaütő|húspároló|párolókosár|szószedény|öntőedény|kiöntő|tálalótál",
        "5": "kínálótál|tortatál|gyümölcstál|levesestál fedővel|pástétomforma|kávéfőző|mokka|ibrik|vízforraló|teáskanna|cukortartó",
        "6": "sauté serpenyő|paellasütő|tajine|kusz-kusz edény|fondüedény|raclette-sütő|szamovár|szódásszifon|vajtartó|szószkiöntő|fűszertartó",
        "7": "rézüst|vaslábas|bádogtál|fatál|teknő|köcsög|fazekas tál|porcelán tál|ezüsttálca|üvegbúra|kelesztőtál"
      }
    },
    {
      "id": "kr3_alt_eveszkoz_talalas",
      "group": "altalanos",
      "topicTag": "konyha",
      "style": "concrete",
      "prompt": "Evőeszköz vagy teríték",
      "hint": "Pl. Villa, merőkanál, szalvéta, pohár",
      "person": false,
      "wikiHints": [
        "evőeszköz",
        "teríték",
        "villa",
        "kanál",
        "kés"
      ],
      "enWikiHints": [
        "cutlery",
        "tableware",
        "napkin"
      ],
      "tiers": {
        "1": "villa|kanál|kés|merőkanál|szalvéta|pohár|tányér|teáskanál|evőkanál|kiskanál|bögre",
        "2": "borospohár|pezsgőspohár|söröskorsó|vizespohár|csésze|csészealj|szalvétatartó|terítő|tányéralátét|poháralátét|desszertvilla",
        "3": "desszertkanál|kávéskanál|mokkáskanál|salátáskanál|salátásvilla|tálalókanál|tésztaszedő|tortaszedő|szedőkanál|habverő|sütőlapát",
        "4": "halvilla|halkés|steak kés|vajkés|sajtkés|csigavilla|osztrigavilla|evőpálcika|szívószál|keverőpálca|jéglapát",
        "5": "fűszerszóró|sószóró|borsszóró|ecettartó|olajtartó|fogpiszkáló|fogpiszkálótartó|szalvétaszorító|asztaldísz|gyertyatartó|névkártya",
        "6": "leveseskanál|főzőkanál|fakanál|szűrőkanál|mártásos kanál|jégcsipesz|cukorcsipesz|süticsipesz|kávékiöntő|teakiöntő|tejszínes kiöntő",
        "7": "abszintkanál|grapefruitkanál|kaviárkanál|velőkanál|gyümölcskés|tájkés|ezüst evőeszköz|kristálypohár|talpas pohár|kupica|dekantáló"
      }
    },
    {
      "id": "kr3_alt_kenyertipus",
      "group": "altalanos",
      "topicTag": "_tel",
      "style": "concrete",
      "prompt": "Kenyérfajta vagy pékáru",
      "hint": "Pl. Bagett, kovászos kenyér, kifli, pita",
      "person": false,
      "wikiHints": [
        "kenyér",
        "bagett",
        "kovász",
        "pita",
        "ciabatta"
      ],
      "enWikiHints": [
        "bread",
        "sourdough",
        "baguette"
      ],
      "tiers": {
        "1": "bagett|kovászos kenyér|kifli|pita|zsemle|fehér kenyér|barna kenyér|rozskenyér|félbarna kenyér|briós|kalács",
        "2": "ciabatta|focaccia|naan|tortilla|bagel|croissant|perec|teljes kiőrlésű kenyér|magvas kenyér|burgonyás kenyér|lángos",
        "3": "tönkölykenyér|kukoricakenyér|zsúrkenyér|szendvicskenyér|toast kenyér|pumpernickel|chapati|lavash|roti|paratha|panettone",
        "4": "szódás kenyér|ír szódakenyér|barhesz|challah|kürtőskalács|pogácsa|bukta|beigli|fonott kalács|cipó|vekni",
        "5": "fűszeres kenyér|hagymás kenyér|fokhagymás kenyér|olívaolajos kenyér|diós kenyér|tökmagos kenyér|lenmagos kenyér|köleskenyér|gluténmentes kenyér|zabkenyér|pizzatészta",
        "6": "macesz|pászka|blini|injera|arepa|empanada|piadina|grissini|crostini|bruschetta|panini",
        "7": "stollen|babka|knish|simit|burek|khachapuri|damper|bannock|anadama|mantou|bao"
      }
    },
    {
      "id": "kr3_alt_salata_osszetevok",
      "group": "altalanos",
      "topicTag": "_tel",
      "style": "creative",
      "prompt": "Alapanyag, ami salátába kerül",
      "hint": "Pl. Uborka, paradicsom, feta, olívabogyó",
      "person": false,
      "wikiHints": [
        "saláta",
        "uborka",
        "paradicsom",
        "feta",
        "olívabogyó"
      ],
      "enWikiHints": [
        "salad",
        "lettuce",
        "vinaigrette"
      ],
      "tiers": {
        "1": "uborka|paradicsom|feta|olívabogyó|jégsaláta|fejes saláta|lilahagyma|paprika|kukorica|sárgarépa|retek",
        "2": "rukkola|madársaláta|spenót|bébispenót|mozzarella|parmezán|tonhal|csirkemell|avokádó|krúton|olívaolaj",
        "3": "cékla|káposzta|lila káposzta|kínai kel|újhagyma|póréhagyma|zeller|szárzeller|alma|körte|dió",
        "4": "koktélparadicsom|aszalt paradicsom|fokhagyma|balzsamecet|citromlé|mustár|méz|joghurt|tejföl|majonéz|kapribogyó",
        "5": "kígyóuborka|savanyú uborka|csicseriborsó|vörösbab|fehérbab|lencse|quinoa|bulgur|kuszkusz|tofu|főtt tojás",
        "6": "gránátalma|mangó|narancs|grapefruit|füge|szőlő|tökmag|napraforgómag|szezámmag|fenyőmag|kesudió",
        "7": "articsóka|spárga|édeskömény|cikória|endívia|radicchio|római saláta|lolli rosso|vizitorma|póréhagyma-csíra|retekcsíra"
      }
    },
    {
      "id": "kr3_alt_gyumolcsle_iz",
      "group": "altalanos",
      "topicTag": "ital",
      "style": "concrete",
      "prompt": "Gyümölcslé- vagy limonádéíz",
      "hint": "Pl. Narancslé, almalé, mangó, bodza",
      "person": false,
      "wikiHints": [
        "gyümölcslé",
        "smoothie",
        "limonádé",
        "narancslé",
        "almalé"
      ],
      "enWikiHints": [
        "fruit juice",
        "smoothie",
        "lemonade"
      ],
      "tiers": {
        "1": "narancs|alma|mangó|bodza|citrom|eper|málna|barack|őszibarack|ananász|körte",
        "2": "meggy|cseresznye|szőlő|áfonya|szilva|sárgabarack|dinnye|görögdinnye|sárgadinnye|kivi|banán",
        "3": "gránátalma|grapefruit|lime|ribizli|fekete ribizli|szeder|maracuja|passiógyümölcs|licsi|papaja|guava",
        "4": "gyömbér|menta|levendula|uborka|zeller|spenót|cékla|sárgarépa|paradicsom|vörösáfonya|tőzegáfonya",
        "5": "kókusz|füge|kaktuszfüge|sárkánygyümölcs|pomelo|mandarin|vérnarancs|bergamott|rebarbara|egres|szamóca",
        "6": "homoktövis|acai|goji|csipkebogyó|galagonya|som|birs|naspolya|szeder-citrom|eper-menta|mangó-maracuja",
        "7": "yuzu|kumquat|tamarind|soursop|durian|mangosztán|karambola|lóhere|hibiszkusz|rózsa|kardamom"
      }
    },
    {
      "id": "kr3_alt_citrus_egzotikus_gyumolcs",
      "group": "altalanos",
      "topicTag": "term_szet",
      "style": "concrete",
      "prompt": "Déli vagy trópusi gyümölcs",
      "hint": "Pl. Mangó, ananász, kivi, pomelo",
      "person": false,
      "wikiHints": [
        "déligyümölcs",
        "citrusfélék",
        "mangó",
        "ananász",
        "pomelo"
      ],
      "enWikiHints": [
        "tropical fruit",
        "citrus",
        "exotic fruit"
      ],
      "tiers": {
        "1": "narancs|citrom|banán|mangó|ananász|kivi|pomelo|mandarin|grapefruit|lime|kókuszdió",
        "2": "avokádó|gránátalma|papaja|maracuja|füge|datolya|licsi|sárkánygyümölcs|guava|vérnarancs|kumquat",
        "3": "klementin|tangerin|szatírgyümölcs|cédrátcitrom|kaki|datolyaszilva|kaktuszfüge|passiógyümölcs|csillaggyümölcs|karambola|rambután",
        "4": "mangosztán|durian|jackfruit|kenyérfa gyümölcse|cherimoya|annona|tamarillo|physalis|földicseresznye|longán|pitaya",
        "5": "yuzu|bergamott|kaffir lime|ugli|minneola|szatcuma|szapotilla|szapota|lulo|feijoa|brazil cseresznye",
        "6": "soursop|graviola|cupuacu|caimito|mamey|ackee|salak|kígyógyümölcs|kiwano|szarvasdinnye|jabuticaba",
        "7": "langsat|duku|santol|belimbi|ambarella|bael|noni|tamarind|marula|buddha keze|ujjcitrom"
      }
    },
    {
      "id": "kr3_alt_gyokerzoldseg",
      "group": "altalanos",
      "topicTag": "term_szet",
      "style": "concrete",
      "prompt": "Gyökérzöldség vagy gumós növény",
      "hint": "Pl. Répa, cékla, burgonya, retek",
      "person": false,
      "wikiHints": [
        "gyökérzöldség",
        "sárgarépa",
        "cékla",
        "burgonya",
        "retek"
      ],
      "enWikiHints": [
        "root vegetable",
        "carrot",
        "beetroot"
      ],
      "tiers": {
        "1": "sárgarépa|répa|cékla|burgonya|krumpli|retek|zeller|petrezselyemgyökér|fehérrépa|édesburgonya|batáta",
        "2": "karalábé|paszternák|torma|hónapos retek|jégcsapretek|fekete retek|csicsóka|gyömbér|kurkuma|vöröshagyma|fokhagyma",
        "3": "lilahagyma|mogyoróhagyma|salottahagyma|feketegyökér|bakszakáll|tarlórépa|karórépa|yam|jamgyökér|manióka|kasszava",
        "4": "taró|édesgyökér|wasabi|galangal|daikon|nyílgyökér|vízigesztenye|lótuszgyökér|pitypanggyökér|bojtorjángyökér|gyökérpetrezselyem",
        "5": "mángoldgyökér|szibériai hagyma|kálmosgyökér|orvosi ziliz|angelikagyökér|édeskömény-gumó|maca|jicama|yacón|oca|ulluco",
        "6": "salsify|scorzonera|parsnip|turnip|rutabaga|swede|celeriac|arracacha|konjac|mashua|tapióka",
        "7": "skirret|pignut|crosne|kínai articsóka|kudzu|tigrisdió|chufa|búzafűgyökér|rebarbaragyökér|spárgagyökér|gumbógyökér"
      }
    },
    {
      "id": "kr3_alt_olajos_mag",
      "group": "altalanos",
      "topicTag": "_tel",
      "style": "concrete",
      "prompt": "Dióféle vagy olajos mag",
      "hint": "Pl. Dió, mandula, mogyoró, szezámmag",
      "person": false,
      "wikiHints": [
        "olajos magvak",
        "dió",
        "mandula",
        "mogyoró",
        "szezámmag"
      ],
      "enWikiHints": [
        "nut",
        "seed",
        "almond"
      ],
      "tiers": {
        "1": "dió|mandula|mogyoró|szezámmag|földimogyoró|tökmag|napraforgómag|kesudió|pisztácia|mák|lenmag",
        "2": "chiamag|pekándió|makadámdió|brazil dió|paradió|fenyőmag|gesztenye|szelídgesztenye|kókusz|kakaóbab|kávébab",
        "3": "törökmogyoró|bükkmakk|makk|sárgadinnyemag|görögdinnyemag|kendermag|mustármag|köménymag|ánizsmag|édesköménymag|koriandermag",
        "4": "szőlőmag|barackmag|sárgabarackmag|szilvamag|cseresznyemag|almamag|avokádómag|tönköly|repce|szójabab|csillagánizs",
        "5": "pili dió|szerecsendió|kólamag|bételpálmamag|tigrisdió|chufa|szentjánoskenyér-mag|lótuszmag|babassu|sheadió|argándió",
        "6": "sacha inchi|kenderdió|moringa-mag|pálmamag|gyapotmag|sáfrányos szeklice|nigella|fekete kömény|zsázsamag|kálmosmag|pitypangmag",
        "7": "kandúrdió|vajszínű dió|fekete dió|hikori dió|kenguru-dió|bunya-dió|mongongo|marula-mag|okari|pachira|vörös gesztenye"
      }
    },
    {
      "id": "kr3_alt_teli_ruha",
      "group": "altalanos",
      "topicTag": "_lt_zk_d_s",
      "style": "creative",
      "prompt": "Hideg időben hordott ruhadarab",
      "hint": "Pl. Sál, kesztyű, pufidzseki, sapka",
      "person": false,
      "wikiHints": [
        "téli ruházat",
        "kabát",
        "sál",
        "kesztyű",
        "csizma"
      ],
      "enWikiHints": [
        "winter clothing",
        "coat",
        "scarf"
      ],
      "tiers": {
        "1": "sál|kesztyű|pufidzseki|sapka|kabát|télikabát|csizma|pulóver|kötött sapka|bőrkesztyű|síkabát",
        "2": "sínadrág|overál|télioverál|hótaposó|gyapjúzokni|vastag zokni|garbó|kardigán|mellény|fülvédő|csősál",
        "3": "aláöltözet|thermo nadrág|thermo felső|polárpulóver|gyapjúkabát|szövetkabát|irhabunda|bunda|prémsapka|egyujjas kesztyű|szövetkesztyű",
        "4": "szőrmegallér|kötött sál|kasmír sál|nyakmelegítő|kézmelegítő|lábszármelegítő|símaszk|balaclava|síkesztyű|túrabakancs|bélelt bakancs",
        "5": "parka|anorák|pehelykabát|szélkabát|esőkabát|pelerin|poncsó|kötött mellény|gyapjúpulóver|norvégmintás pulóver|flaneling",
        "6": "kordbársony nadrág|gyapjúnadrág|hócsizma|gumicsizma béléssel|ugg csizma|bokacsizma|szőrmecsizma|kucsma|usánka|svájcisapka|baret",
        "7": "stóla|boá|köpeny|duffle coat|trench coat|peacoat|kötött fejpánt|termoszokni|ujjatlan kesztyű|karmelegítő|hónaljmelegítő"
      }
    },
    {
      "id": "kr3_alt_nyari_ruha",
      "group": "altalanos",
      "topicTag": "_lt_zk_d_s",
      "style": "creative",
      "prompt": "Nyári ruhadarab vagy kiegészítő",
      "hint": "Pl. Rövidnadrág, póló, szalmakalap, bikinifelső",
      "person": false,
      "wikiHints": [
        "nyári ruházat",
        "rövidnadrág",
        "szandál",
        "szalmakalap",
        "fürdőruha"
      ],
      "enWikiHints": [
        "summer clothing",
        "shorts",
        "sandals"
      ],
      "tiers": {
        "1": "rövidnadrág|póló|szalmakalap|bikinifelső|bikini|fürdőruha|fürdőnadrág|szandál|papucs|napszemüveg|atléta",
        "2": "strandpapucs|flip-flop|nyári ruha|strandruha|szoknya|miniszoknya|maxiruha|top|trikó|siltes sapka|baseballsapka",
        "3": "lénvászon ing|lénvászon nadrág|capri nadrág|bermuda|farmer rövidnadrág|egyberészes fürdőruha|tankini|sarong|pareo|kaftán|strandkalap",
        "4": "szandálcipő|espadrilles|vászoncipő|balerinacipő|crocs|vízicipő|úszószemüveg|úszósapka|napellenző|kendő|fejkendő",
        "5": "spagettipántos felső|crop top|pánt nélküli felső|overál|rövid overál|playsuit|jumpsuit|tunikaruha|ingruha|polo ing|galléros póló",
        "6": "panamakalap|fedorakalap|bucket hat|halászkalap|szövetsapka|háromszögkendő|szoknyanadrág|culotte|palazzo nadrág|tengerészpóló|hawaii ing",
        "7": "bordás top|halter top|bardot felső|kimonó|boleró|bőr szandál|római szandál|platform szandál|papucscipő|nyári sál|selyemkendő"
      }
    },
    {
      "id": "kr3_alt_sportruhazat",
      "group": "altalanos",
      "topicTag": "_lt_zk_d_s",
      "style": "creative",
      "prompt": "Sportoláshoz viselt ruha vagy kiegészítő",
      "hint": "Pl. Melegítő, futócipő, sportszár, fejpánt",
      "person": false,
      "wikiHints": [
        "sportruházat",
        "futócipő",
        "melegítő",
        "mez",
        "leggings"
      ],
      "enWikiHints": [
        "sportswear",
        "activewear",
        "running shoes"
      ],
      "tiers": {
        "1": "melegítő|futócipő|sportszár|fejpánt|mez|sportmelltartó|leggings|sportcipő|edzőcipő|rövidnadrág|póló",
        "2": "csuklószorító|térdvédő|könyökvédő|sípcsontvédő|edzőkesztyű|kerékpáros kesztyű|kerékpáros nadrág|úszószemüveg|úszósapka|törölköző|szurkolói sál",
        "3": "futónadrág|futópóló|futómellény|kompressziós zokni|kompressziós nadrág|edzőnadrág|széldzseki|esődzseki|túracipő|stoplis cipő|teremcipő",
        "4": "kosárlabdacipő|teniszcipő|röplabdacipő|kerékpáros cipő|mászócipő|sícipő|korcsolya|síkabát|sínadrág|síszemüveg|sisak",
        "5": "bokszkesztyű|bandázs|fogvédő|gyorsasági öv|judo ruha|karate ruha|kimono|balettcipő|spicc-cipő|dressz|tornadressz",
        "6": "triatlon ruha|búvárruha|neoprén ruha|vívómaszk|vívóruha|lovaglócsizma|lovaglónadrág|kobak|golfkesztyű|golfcipő|szurkolói mez",
        "7": "evezős kesztyű|súlyemelő öv|súlyemelő cipő|gerelyhajító cipő|szöges cipő|spikec|futóöv|izotóniás mellény|lábsúly|csuklósúly|térdbandázs"
      }
    },
    {
      "id": "kr3_alt_taska_tipus",
      "group": "altalanos",
      "topicTag": "_lt_zk_d_s",
      "style": "concrete",
      "prompt": "Táskatípus",
      "hint": "Pl. Hátizsák, bőrönd, pénztárca, sporttáska",
      "person": false,
      "wikiHints": [
        "táska",
        "hátizsák",
        "bőrönd",
        "pénztárca",
        "kézitáska"
      ],
      "enWikiHints": [
        "bag",
        "backpack",
        "suitcase"
      ],
      "tiers": {
        "1": "hátizsák|bőrönd|pénztárca|sporttáska|kézitáska|válltáska|övtáska|iskolatáska|utazótáska|bevásárlótáska|neszesszer",
        "2": "laptoptáska|aktatáska|borítéktáska|tote bag|vászontáska|szatyor|hűtőtáska|pelankázótáska|kozmetikai táska|sminktáska|szemüvegtok",
        "3": "telefontok|tablettok|fényképezőgép-táska|túrahátizsák|hegymászó hátizsák|gurulós bőrönd|kézipoggyász|kabinbőrönd|strandtáska|kosártáska|tornazsák",
        "4": "szerszámos táska|szerszámos láda|hangszertok|gitártok|hegedűtok|ékszerdoboz|óraőrző|kártyatartó|irattartó|erszény|tarisznya",
        "5": "postástáska|futártáska|crossbody táska|clutch|hobo táska|satchel|bowling táska|orvosi táska|diplomatatáska|pénzöv|nyakba akasztható pénztárca",
        "6": "bőröndszett|ruhazsák|öltönyzsák|síbőrönd|golfzsák|horgásztáska|vadásztáska|katonai hátizsák|duffel bag|weekender|holdall",
        "7": "fűzős erszény|retikül|ridikül|batyu|málhazsák|bőrtáska|szőrmetáska|fonott kosár|bambusz táska|kalapdoboz|pipere-táska"
      }
    },
    {
      "id": "kr3_alt_szemelyes_iratok",
      "group": "altalanos",
      "topicTag": "mindennapok",
      "style": "creative",
      "prompt": "Irat a pénztárcádban",
      "hint": "Pl. Személyi igazolvány, jogosítvány, lakcímkártya",
      "person": false,
      "wikiHints": [
        "személyi igazolvány",
        "vezetői engedély",
        "lakcímkártya",
        "útlevél",
        "bankkártya"
      ],
      "enWikiHints": [
        "identity document",
        "passport",
        "driver license"
      ],
      "tiers": {
        "1": "személyi igazolvány|jogosítvány|lakcímkártya|útlevél|TAJ-kártya|adókártya|bankkártya|hitelkártya|diákigazolvány|bérlet|névjegykártya",
        "2": "vezetői engedély|törzsvásárlói kártya|pontgyűjtő kártya|ajándékkártya|belépőkártya|munkahelyi belépő|könyvtárjegy|horgászjegy|vadászjegy|SZÉP-kártya|egészségpénztári kártya",
        "3": "európai egészségbiztosítási kártya|EHIC|nyugdíjas igazolvány|fegyvertartási engedély|forgalmi engedély|törzskönyv|nemzetközi jogosítvány|vízum|tartózkodási engedély|letelepedési engedély|születési anyakönyvi kivonat",
        "4": "házassági anyakönyvi kivonat|szavazókártya|katonai igazolvány|szolgálati igazolvány|sajtóigazolvány|bírói igazolvány|ügyvédi igazolvány|orvosi pecsétkártya|gépjármű-felelősségbiztosítás|zöldkártya|utazási biztosítás",
        "5": "bérletszelvény|menetjegy|parkolóbérlet|autópálya-matrica igazolás|garanciajegy|jótállási jegy|számla|blokk|nyugta|csekk|sorsjegy",
        "6": "védettségi igazolvány|oltási könyv|nemzetközi oltási kiskönyv|donor kártya|véradói igazolvány|vöröskeresztes igazolvány|cserkész igazolvány|sportolói igazolás|versenyzői licenc|búvárengedély|pilótaengedély",
        "7": "hajóvezetői engedély|rádióamatőr engedély|műhelybérlet|klubkártya|VIP-kártya|tiszteletjegy|meghatalmazás|öröklési bizonyítvány|erkölcsi bizonyítvány|adóigazolás|egészségügyi kiskönyv"
      }
    },
    {
      "id": "kr3_alt_kozmetikai_termek",
      "group": "altalanos",
      "topicTag": "sz_ps_g_pol_s",
      "style": "concrete",
      "prompt": "Smink- vagy kozmetikai termék",
      "hint": "Pl. Rúzs, szemspirál, alapozó, arckrém",
      "person": false,
      "wikiHints": [
        "kozmetikum",
        "smink",
        "rúzs",
        "alapozó",
        "arckrém"
      ],
      "enWikiHints": [
        "cosmetics",
        "makeup",
        "lipstick"
      ],
      "tiers": {
        "1": "rúzs|szemspirál|alapozó|arckrém|púder|szemhéjpúder|szemceruza|szájfény|ajakbalzsam|körömlakk|parfüm",
        "2": "korrektor|pirosító|highlighter|bronzosító|szemhéjtus|szemöldökceruza|szemöldökzselé|sminklemosó|micellás víz|tonik|testápoló",
        "3": "kézkrém|naptej|napolaj|önbarnító|ajakceruza|ajakradír|arcradír|arcmaszk|fátyolmaszk|szérum|szemkörnyékápoló",
        "4": "BB krém|CC krém|primer|sminkfixáló|szempillagöndörítő|műszempilla|műköröm|körömlakklemosó|körömreszelő|alapozóecset|púderecset",
        "5": "dezodor|izzadásgátló|tusfürdő|habfürdő|testradír|testolaj|bőrradír|szappan|arctisztító gél|arctisztító hab|bőrápoló olaj",
        "6": "kontúrpaletta|strobing krém|setting spray|transparent púder|kőpúder|lausz púder|ajakolaj|ajakstain|szemhéjalapozó|szemöldökpúder|szempillaszérum",
        "7": "eau de toilette|eau de parfum|parfümolaj|testpermet|hajnövesztő szérum|retinol szérum|hialuronsav szérum|C-vitamin szérum|kémiai hámlasztó|agyagmaszk|bőrnyugtató balzsam"
      }
    },
    {
      "id": "kr3_alt_hajapolas_termek",
      "group": "altalanos",
      "topicTag": "sz_ps_g_pol_s",
      "style": "concrete",
      "prompt": "Hajápolási eszköz vagy termék",
      "hint": "Pl. Sampon, hajvasaló, fésű, hajgumi",
      "person": false,
      "wikiHints": [
        "hajápolás",
        "sampon",
        "hajbalzsam",
        "fésű",
        "hajszárító"
      ],
      "enWikiHints": [
        "hair care",
        "shampoo",
        "hairdryer"
      ],
      "tiers": {
        "1": "sampon|hajbalzsam|hajvasaló|fésű|hajgumi|hajszárító|hajkefe|hajlakk|hajzselé|hajhab|hajfesték",
        "2": "hajpakolás|hajmaszk|hajolaj|szárazsampon|hajsütővas|hajcsavaró|hajcsat|hajtű|hajpánt|fejpánt|hajvágó olló",
        "3": "hajvágógép|szakállvágó|hővédő spray|fésülőspray|göndörítő krém|simító krém|hajwax|pomádé|hajpúder|hajtonik|hajszesz",
        "4": "diffúzor|körkefe|bontókefe|tangle teezer|sörtés kefe|ritkafogú fésű|tupírfésű|csipesz|krokodilcsipesz|scrunchie|hullámcsat",
        "5": "szőke sampon|hamvasító sampon|korpásodás elleni sampon|baba sampon|szilárd sampon|hajerősítő ampulla|hajnövesztő szérum|fejbőrradír|fejbőrmasszírozó|hajszínező|szőkítőpor",
        "6": "kreppelővas|hajgöndörítő pálca|forrólevegős hajformázó|hajhosszabbítás|póthaj|paróka|hajháló|selyem párnahuzat|mikroszálas törölköző|hajturbán|bambusz fésű",
        "7": "hajkréta|hajcsillám|hajspray|hajparfüm|keratinkezelés|argánolaj|kókuszolaj|ricinusolaj|rozmaringolaj|fóliacsík|ecset festéshez"
      }
    },
    {
      "id": "kr3_alt_fogapolas_termek",
      "group": "altalanos",
      "topicTag": "eg_szs_g",
      "style": "concrete",
      "prompt": "Fogápolási dolog",
      "hint": "Pl. Fogkefe, fogselyem, szájvíz, fogkrém",
      "person": false,
      "wikiHints": [
        "fogápolás",
        "fogkefe",
        "fogkrém",
        "fogselyem",
        "szájvíz"
      ],
      "enWikiHints": [
        "oral hygiene",
        "toothbrush",
        "toothpaste"
      ],
      "tiers": {
        "1": "fogkefe|fogselyem|szájvíz|fogkrém|elektromos fogkefe|fogpiszkáló|fogköz-tisztító|nyelvkaparó|rágógumi|fogpótlás|fogszabályzó",
        "2": "fogfehérítő csík|fogfehérítő krém|szájzuhany|interdentális kefe|fogkefe tartó|fogkefe kupak|pótfej|bambusz fogkefe|gyerek fogkefe|baba fogkefe|ujjra húzható fogkefe",
        "3": "fogsorragasztó|fogsortisztító tabletta|fogsordoboz|fogszabályzó viasz|fogszabályzó kefe|retainer|éjszakai harapásemelő|szájspray|leheletfrissítő|mentolos cukorka|xylitol rágó",
        "4": "fluoridos fogkrém|érzékenység elleni fogkrém|gyógynövényes fogkrém|szenes fogkrém|fehérítő fogkrém|fogpor|fogkőeltávolító|plakkfestő tabletta|tükör|fogászati tükör|szonda",
        "5": "szónikus fogkefe|ultrahangos fogkefe|vízszájzuhany|fogselyemtartó|viaszolt fogselyem|viaszolatlan fogselyem|szájöblítő|antiszeptikus szájvíz|klórhexidin|gyógyszájvíz|fogínygél",
        "6": "ajakbalzsam|fogkrémnyomó|homokóra|fogmosási időzítő|fogászati ék|gumiszalag|fogszabályzó kulcs|UV sterilizáló|utazó fogkefe|összecsukható fogkefe|szilikon fogkefe",
        "7": "miswak|rágóbot|fogcsiszoló por|fogtömő viasz|ideiglenes tömés|harapásvédő|sportfogvédő|szájkampó|nyálfogó|fogászati vattatekercs|fogzománc-erősítő"
      }
    },
    {
      "id": "kr3_alt_egeszsegugyi_tunet",
      "group": "altalanos",
      "topicTag": "eg_szs_g",
      "style": "concrete",
      "prompt": "Gyakori betegségtünet",
      "hint": "Pl. Láz, köhögés, fejfájás, szédülés",
      "person": false,
      "wikiHints": [
        "tünet",
        "láz",
        "köhögés",
        "fejfájás",
        "szédülés"
      ],
      "enWikiHints": [
        "symptom",
        "fever",
        "cough"
      ],
      "tiers": {
        "1": "láz|köhögés|fejfájás|szédülés|nátha|orrfolyás|torokfájás|hányinger|hányás|hasmenés|hőemelkedés",
        "2": "fáradtság|gyengeség|izomfájdalom|ízületi fájdalom|hátfájás|derékfájás|hasfájás|gyomorfájás|székrekedés|tüsszögés|orrdugulás",
        "3": "hidegrázás|borzongás|izzadás|bőrkiütés|viszketés|légszomj|nehézlégzés|mellkasi fájdalom|szívdobogás|ájulás|étvágytalanság",
        "4": "rekedtség|fülfájás|fogfájás|szemvörösség|könnyezés|fényérzékenység|homályos látás|fülzúgás|álmatlanság|aluszékonyság|szomjúság",
        "5": "nyirokcsomó-duzzanat|ödéma|vizesedés|zsibbadás|bizsergés|görcs|remegés|sápadtság|sárgaság|vérzés|orrvérzés",
        "6": "puffadás|gyomorégés|savas reflux|büfögés|szájszárazság|ízvesztés|szaglásvesztés|memóriazavar|koncentrációs zavar|szorongás|levertség",
        "7": "verítékezés|csonthártyafájdalom|hajhullás|körömtöredezés|kiszáradás|hipotermia|hipertermia|tachikardia|bradikardia|szikralátás|kettőslátás"
      }
    },
    {
      "id": "kr3_alt_nyaralasi_tevekenyseg",
      "group": "altalanos",
      "topicTag": "utaz_s",
      "style": "creative",
      "prompt": "Tevékenység nyaralás alatt",
      "hint": "Pl. Napozás, városnézés, úszás, fényképezés",
      "person": false,
      "wikiHints": [
        "nyaralás",
        "napozás",
        "városnézés",
        "úszás",
        "kirándulás"
      ],
      "enWikiHints": [
        "vacation activity",
        "sightseeing",
        "sunbathing"
      ],
      "tiers": {
        "1": "napozás|városnézés|úszás|fényképezés|fürdés|strandolás|pihenés|kirándulás|túrázás|olvasás|fagyizás",
        "2": "sznorkelezés|búvárkodás|szörfözés|vitorlázás|csónakázás|kajaksport|SUP|múzeumlátogatás|vásárlás|szuvenír vásárlás|étterembe járás",
        "3": "helyi ételek kóstolása|borkóstolás|kávézás|szabadtéri koncert|fesztiválozás|kempingezés|tábortűz|horgászat|kerékpározás|tájfotózás|naplemente nézés",
        "4": "hajókirándulás|katamaránozás|jet-ski|vízisí|ejtőernyőzés|siklóernyőzés|zip-line|kalandpark|vidámpark|állatkert|aquapark",
        "5": "várnézés|templomlátogatás|piaclátogatás|gasztrotúra|séta a parton|kagylógyűjtés|homokvárépítés|strandröplabda|strandfoci|tollaslabda|társasjátékozás",
        "6": "sétarepülés|helikopteres túra|delfinles|bálnales|szafari|barlangtúra|sziklamászás|hegymászás|vízesés nézés|fürdőzés|termálfürdő",
        "7": "főzőtanfolyam|kerámiaműhely|szelfizés|vlogolás|képeslapírás|bélyeggyűjtés|térképolvasás|geocaching|csillagnézés|hajnalnézés|piknikezés"
      }
    },
    {
      "id": "kr3_alt_utazas_jarmu_elem",
      "group": "altalanos",
      "topicTag": "k_zleked_s",
      "style": "creative",
      "prompt": "Dolog, ami autóban vagy vonaton is van",
      "hint": "Pl. Biztonsági öv, fejtámla, ablak, csomagtartó",
      "person": false,
      "wikiHints": [
        "gépjármű",
        "biztonsági öv",
        "kormánykerék",
        "csomagtartó",
        "légzsák"
      ],
      "enWikiHints": [
        "vehicle interior",
        "seat belt",
        "steering wheel"
      ],
      "tiers": {
        "1": "biztonsági öv|fejtámla|ablak|csomagtartó|ülés|kormány|fék|gázpedál|tükör|ajtó|klíma",
        "2": "légzsák|műszerfal|sebességváltó|kézifék|kesztyűtartó|kartámasz|szélvédő|ablaktörlő|napellenző|szőnyeg|pohártartó",
        "3": "lámpa|olvasólámpa|asztalka|lehajtható asztal|redőny|függöny|csomagtér|kalaptartó|poggyásztartó|kapaszkodó|fülhallgató",
        "4": "szivargyújtó|USB-csatlakozó|töltő|szellőző|fűtés|ülésfűtés|ülésállítás|gomb|vészfék|vészjelző|mentőmellény",
        "5": "oxigénmaszk|szemetes|hamutartó|szövetkárpit|lábtartó|bőrhuzat|üléskárpit|tolótető|napfénytető|tetőcsomagtartó|vonóhorog",
        "6": "sebességmérő|fordulatszámmérő|navigáció|rádió|hangszóró|mikrofon|kamera|tolatókamera|szenzor|tempomat|indítógomb",
        "7": "kuplung|pedál|kilincszár|gyerekzár|ablakemelő|tükörállító|fényerőszabályzó|biztosítéktábla|mentődoboz|elakadásjelző háromszög|tűzoltó készülék"
      }
    },
    {
      "id": "kr3_alt_kozlekedesi_tabla",
      "group": "altalanos",
      "topicTag": "k_zleked_s",
      "style": "concrete",
      "prompt": "Közlekedési tábla vagy útjel",
      "hint": "Pl. Stoptábla, elsőbbségadás, zebra, körforgalom",
      "person": false,
      "wikiHints": [
        "közlekedési tábla",
        "stoptábla",
        "zebra",
        "körforgalom",
        "sebességkorlátozás"
      ],
      "enWikiHints": [
        "traffic sign",
        "stop sign",
        "crosswalk"
      ],
      "tiers": {
        "1": "stoptábla|elsőbbségadás|zebra|körforgalom|behajtani tilos|megállni tilos|várakozni tilos|parkoló|egyirányú út|sebességkorlátozás|vasúti átjáró",
        "2": "gyalogos átkelőhely|főútvonal|főútvonal vége|zsákutca|kijelölt gyalogosátkelő|kerékpárút|gyalogút|lakó-pihenő övezet|előzni tilos|kanyarodni tilos|megfordulni tilos",
        "3": "autópálya|autóút|település kezdete|település vége|veszélyes kanyar|lejtő|emelkedő|csúszós út|vadveszély|gyermekek|iskola",
        "4": "útfelbontás|útépítés|terelés|kikerülés|záróvonal|szaggatott vonal|kettős záróvonal|nyíl|buszsáv|buszmegálló|villamosmegálló",
        "5": "állati erővel vont jármű|kézikocsi|traktor|teherautó behajtani tilos|súlykorlátozás|magasságkorlátozás|szélességkorlátozás|tengelyterhelés|kötelező haladási irány|jobbra kanyarodni kötelező|balra kanyarodni kötelező",
        "6": "egyéb veszély|egyenrangú útkereszteződés|kétirányú forgalom|útbeszűkülés|bukkanó|kőfelverődés|oldalszél|forgalmi lámpa|alagút|híd|komp",
        "7": "zöld jelzés|piros jelzés|sárga jelzés|macskaszem|terelőbója|terelőkúp|sorompó|fényvisszaverő oszlop|útpadka|megállás helye|taxiállomás"
      }
    },
    {
      "id": "kr3_alt_utca_elem",
      "group": "altalanos",
      "topicTag": "v_ros",
      "style": "creative",
      "prompt": "Dolog, amit egy városi utcán látsz",
      "hint": "Pl. Kandeláber, kuka, pad, tűzcsap",
      "person": false,
      "wikiHints": [
        "utcabútor",
        "kandeláber",
        "pad",
        "tűzcsap",
        "buszmegálló"
      ],
      "enWikiHints": [
        "street furniture",
        "streetlight",
        "fire hydrant"
      ],
      "tiers": {
        "1": "kandeláber|kuka|pad|tűzcsap|buszmegálló|járda|úttest|zebra|közlekedési lámpa|lámpaoszlop|fa",
        "2": "szemetes|postaláda|biciklitároló|kerékpártároló|szökőkút|virágcserép|virágláda|reklámtábla|hirdetőoszlop|utcanévtábla|házszámtábla",
        "3": "csatornafedél|aknafedél|víznyelő|szegélykő|járdaszegély|korlát|terelőoszlop|pollerek|fáklya|óra|köztéri óra",
        "4": "újságosstand|virágárus|kávézó terasz|napernyő|kirakat|kapualj|kapu|kerítés|sövény|bokor|gyep",
        "5": "parkolóóra|parkolóautomata|töltőoszlop|roller|elektromos roller|szobor|emlékmű|emléktábla|információs tábla|térkép|irányjelző",
        "6": "telefonfülke|bankautomata|ATM|csomagautomata|italautomata|sültgesztenye-árus|pavilon|bódé|aluljáró|felüljáró|gyalogoshíd",
        "7": "villamosvezeték|felsővezeték|díszburkolat|macskakő|térkő|vízszóró|kutyaürülék-gyűjtő|kutyaitató|madáretető|fali lámpa|kábelakna"
      }
    },
    {
      "id": "kr3_alt_jatszoter_elem",
      "group": "altalanos",
      "topicTag": "v_ros",
      "style": "concrete",
      "prompt": "Játszótéri játék",
      "hint": "Pl. Hinta, csúszda, homokozó, mászóka",
      "person": false,
      "wikiHints": [
        "játszótér",
        "hinta",
        "csúszda",
        "homokozó",
        "mászóka",
        "körhinta"
      ],
      "enWikiHints": [
        "playground",
        "swing",
        "slide"
      ],
      "tiers": {
        "1": "hinta|csúszda|homokozó|mászóka|mérleghinta|körhinta|libikóka|fészekhinta|babahinta|trambulin",
        "2": "mászófal|kötélpálya|drótkötélpálya|vár|játékvár|hajó|kiskocsi|gumilap|pad|ivókút",
        "3": "rugós játék|rugós ló|rugós motor|egyensúlyozó|gerenda|alagút|mászóháló|piramis|kötélháló|létra",
        "4": "szélmalom|periszkóp|beszélőcső|hangcső|számláló|labirintus|távcső|kormánykerék|harang|xilofon",
        "5": "mezítlábas ösvény|sárkonyha|vizes játék|pumpa|csatorna|zsilip|homokmalom|vödör|lapát|gereblye",
        "6": "slackline|parkour elem|fitneszpark|húzódzkodó|tolódzkodó|bordásfal|lépcső|rámpa|híd|függőhíd",
        "7": "forgószék|bölcsőhinta|csigaház|kupola|fészek|pókháló|bambuszerdő|totemoszlop|napóra|krétatábla"
      }
    },
    {
      "id": "kr3_alt_erdo_elovilag_elem",
      "group": "altalanos",
      "topicTag": "term_szet",
      "style": "creative",
      "prompt": "Dolog, amit az erdőben látsz",
      "hint": "Pl. Gomba, moha, toboz, farönk, patak",
      "person": false,
      "wikiHints": [
        "erdő",
        "gomba",
        "moha",
        "toboz",
        "patak",
        "páfrány"
      ],
      "enWikiHints": [
        "forest",
        "mushroom",
        "moss"
      ],
      "tiers": {
        "1": "fa|bokor|levél|avar|gomba|moha|toboz|ág|gally|farönk",
        "2": "fatuskó|gyökér|patak|forrás|szikla|kő|ösvény|tisztás|fészek|odú",
        "3": "páfrány|borostyán|zuzmó|gyanta|kéreg|makk|gesztenye|csipkebogyó|galagonya|szeder",
        "4": "málna|vadepre|csiga|hangyaboly|pókháló|toll|agancs|lábnyom|vaddisznó|őz",
        "5": "róka|borz|mókus|sün|béka|szalamandra|harkály|bagoly|kakukk|szajkó",
        "6": "les|vadles|etető|sózó|turistajelzés|forrásház|esőbeálló|szénégető|favágás|farakás",
        "7": "humusz|tőzeg|gyöngyvirág|medvehagyma|hóvirág|kankalin|harangvirág|gyűszűvirág|szarvasgomba|taplógomba"
      }
    },
    {
      "id": "kr3_alt_tengerpart_elem",
      "group": "altalanos",
      "topicTag": "term_szet",
      "style": "creative",
      "prompt": "Dolog, amit a tengerparton látsz",
      "hint": "Pl. Kagyló, homokvár, hullám, napernyő",
      "person": false,
      "wikiHints": [
        "tengerpart",
        "kagyló",
        "homokvár",
        "hullám",
        "napernyő",
        "világítótorony"
      ],
      "enWikiHints": [
        "beach",
        "seashell",
        "sandcastle"
      ],
      "tiers": {
        "1": "homok|víz|hullám|kagyló|napernyő|törölköző|napozóágy|homokvár|kavics|szikla",
        "2": "csiga|rák|tengericsillag|medúza|hínár|alga|sirály|naptej|napszemüveg|szalmakalap",
        "3": "uszadékfa|csónak|vitorlás|jacht|hajó|móló|világítótorony|mentőöv|mentőcsónak|bója",
        "4": "szélzsák|zászló|zuhanyzó|öltöző|bár|sétány|pálmafa|dűne|öböl|fok",
        "5": "lagúna|korall|szivacs|tengerisün|polip|delfin|fóka|bálna|szemüveg|búvárszemüveg",
        "6": "pipa|uszony|szörfdeszka|vitorla|jet ski|banánhajó|vízibicikli|gumimatrac|strandlabda|frizbi",
        "7": "tajték|apály|dagály|sókristály|borostyán|palackposta|kagylóhéj|csigaház|halászháló|horgászbot"
      }
    },
    {
      "id": "kr3_alt_hegyvidek_elem",
      "group": "altalanos",
      "topicTag": "term_szet",
      "style": "creative",
      "prompt": "Dolog, amit a hegyekben látsz",
      "hint": "Pl. Sílift, hütté, szikla, menedékház",
      "person": false,
      "wikiHints": [
        "hegység",
        "sílift",
        "hütte",
        "szikla",
        "menedékház",
        "gleccser"
      ],
      "enWikiHints": [
        "mountain",
        "ski lift",
        "glacier"
      ],
      "tiers": {
        "1": "szikla|csúcs|hó|fenyő|sílift|sípálya|menedékház|hütte|ösvény|völgy",
        "2": "síléc|síbot|snowboard|bakancs|hátizsák|túrabot|távcső|iránytű|térkép|kulacs",
        "3": "gleccser|lavina|vízesés|patak|hegyi tó|szakadék|szurdok|barlang|gerinc|nyereg",
        "4": "felvonó|kabinos felvonó|üléses lift|hóágyú|hókotró|ratrak|zermatt|kereszt|kilátó|kőhalom",
        "5": "zergék|mormota|sas|havasi gyopár|tárnics|boróka|törpefenyő|alpesi rét|legelő|tehenek",
        "6": "kolomp|karabiner|kötél|hágóvas|jégcsákány|sisak|hálózsák|sátor|főző|termosz",
        "7": "morena|karr|dolina|zsomboly|karszt|mészkő|gránit|bazalt|vulkáni kráter|gejzír"
      }
    },
    {
      "id": "kr3_alt_farm_targy",
      "group": "altalanos",
      "topicTag": "vid_k",
      "style": "creative",
      "prompt": "Dolog, ami egy tanyán van",
      "hint": "Pl. Traktor, istálló, szalmabála, itató",
      "person": false,
      "wikiHints": [
        "tanya",
        "traktor",
        "istálló",
        "szalmabála",
        "itató",
        "siló"
      ],
      "enWikiHints": [
        "farm",
        "tractor",
        "barn"
      ],
      "tiers": {
        "1": "traktor|istálló|szalmabála|széna|pajta|ól|kerítés|kút|itató|vályú",
        "2": "pótkocsi|kombájn|eke|borona|kasza|villa|ásó|kapa|lapát|talicska",
        "3": "siló|magtár|csűr|góré|tyúkól|kacsaúsztató|karám|legelő|villanypásztor|kapu",
        "4": "fejőgép|tejeskanna|szita|daráló|morzsoló|szecskavágó|bálázó|vetőgép|permetező|műtrágyaszóró",
        "5": "lószerszám|nyereg|kantár|patkó|hám|szekér|kocsi|taliga|köszörűkő|fűrészbak",
        "6": "méhkas|kaptár|füstölő|pergető|keltetőgép|etetőautomata|szénaboglya|kazal|trágyadomb|komposztáló",
        "7": "szivattyú|szélkerék|aggregátor|láncfűrész|fűkasza|metszőolló|kötözőmadzag|zsák|mérleg|mázsa"
      }
    },
    {
      "id": "kr3_alt_noveny_resze",
      "group": "altalanos",
      "topicTag": "term_szet",
      "style": "concrete",
      "prompt": "Növény vagy virág része",
      "hint": "Pl. Gyökér, szár, levél, szirom, bimbó",
      "person": false,
      "wikiHints": [
        "növény",
        "virág",
        "gyökér",
        "szár",
        "levél",
        "szirom"
      ],
      "enWikiHints": [
        "plant",
        "flower",
        "root"
      ],
      "tiers": {
        "1": "gyökér|szár|levél|virág|szirom|bimbó|mag|termés|ág|törzs",
        "2": "porzó|bibe|csészelevél|virágpor|nektár|kacs|tüske|tövis|gyümölcs|kéreg",
        "3": "hagyma|gumó|rizóma|indák|gyökértörzs|hajszálgyökér|főgyökér|oldalgyökér|levélnyél|levéllemez",
        "4": "levélerezet|főér|mellékér|gázcserenyílás|kutikula|epidermisz|bél|háncs|kambium|évgyűrű",
        "5": "maghéj|sziklevél|csíra|gyököcske|rügy|csúcsrügy|oldalrügy|virágrügy|levélrügy|hónaljrügy",
        "6": "virágzat|fürt|ernyő|kalász|torzsa|fészek|bogernyő|füzér|buga|fellevelek",
        "7": "magház|petefészek|bibeszál|bibefeje|portok|porzószál|takarólevél|lepel|kocsány|virágágy"
      }
    },
    {
      "id": "kr3_alt_allati_hang",
      "group": "altalanos",
      "topicTag": "term_szet",
      "style": "concrete",
      "prompt": "Állathang",
      "hint": "Pl. Ugatás, nyávogás, csiripelés, bőgés",
      "person": false,
      "wikiHints": [
        "hangutánzó szó",
        "ugatás",
        "nyávogás",
        "csiripelés",
        "bőgés",
        "üvöltés"
      ],
      "enWikiHints": [
        "animal sound",
        "bark",
        "meow"
      ],
      "tiers": {
        "1": "ugatás|nyávogás|csiripelés|bőgés|üvöltés|ordítás|nyihogás|röfögés|bégetés|mekegés",
        "2": "gágogás|hápogás|kotkodácsolás|kukorékolás|csipogás|búgás|károgás|huhogás|brekegés|sziszegés",
        "3": "dorombolás|morgás|vakkantás|vinnyogás|vonítás|csaholás|nyüszítés|prüszkölés|horkantás|visítás",
        "4": "zümmögés|ciripelés|berregés|zsongás|döngés|csicsergés|fütyülés|trillázás|kattogás|csattogás",
        "5": "búgó hang|trombitálás|makogás|vijjogás|rikoltás|rikácsolás|gurgulázás|klattyogás|kelepelés|kopácsolás",
        "6": "cincogás|sípolás|nyekergés|búbú|kár|vau|miau|nyihaha|muu|bee",
        "7": "vicsorgás|háp|gágá|csip|kukurikú|brekeke|kwa|szisszenés|mormogás|dünnyögés"
      }
    },
    {
      "id": "kr3_alt_szarnyas_baromfi",
      "group": "altalanos",
      "topicTag": "term_szet",
      "style": "concrete",
      "prompt": "Baromfi vagy házi szárnyas",
      "hint": "Pl. Tyúk, kacsa, liba, pulyka, fürj",
      "person": false,
      "wikiHints": [
        "baromfi",
        "tyúk",
        "kacsa",
        "liba",
        "pulyka",
        "fürj"
      ],
      "enWikiHints": [
        "poultry",
        "chicken",
        "duck"
      ],
      "tiers": {
        "1": "tyúk|kakas|csirke|kacsa|liba|lúd|pulyka|gyöngytyúk|fürj|galamb",
        "2": "páva|strucc|emu|fácán|fogoly|néma kacsa|pézsma kacsa|pekingi kacsa|magyar kacsa|kendermagos",
        "3": "brahma|cochin|orpington|rhode island|leghorn|plymouth|sussex|australorp|bantam|selyemtyúk",
        "4": "erdélyi kopasznyakú|magyar tyúk|magyar sárga|magyar fehér|magyar lúd|fodros lúd|toulouse-i lúd|emdeni lúd|landesi lúd|indiai futókacsa",
        "5": "törpekakas|törpetyúk|búbos tyúk|szakállas tyúk|nandu|kivi|kagú|húsliba|tojólúd|tojótyúk",
        "6": "broyler|húscsirke|kappan|jérce|gácsér|gúnár|tojó|puli|pulykakakas|gyöngyös",
        "7": "karvalygalamb|postagalamb|díszgalamb|keringő|pávagalamb|budapesti magasröptű|szegedi magasszálló|egri kék|mondain|king"
      }
    },
    {
      "id": "kr3_alt_vadallat_eu",
      "group": "altalanos",
      "topicTag": "term_szet",
      "style": "concrete",
      "prompt": "Európai vadállat",
      "hint": "Pl. Szarvas, vaddisznó, róka, őz, borz",
      "person": false,
      "wikiHints": [
        "európa faunája",
        "gímszarvas",
        "vaddisznó",
        "vörös róka",
        "őz",
        "borz"
      ],
      "enWikiHints": [
        "wildlife of europe",
        "red deer",
        "wild boar"
      ],
      "tiers": {
        "1": "szarvas|őz|vaddisznó|róka|farkas|medve|nyúl|mókus|sün|borz",
        "2": "hiúz|vadmacska|vidra|hód|menyét|nyest|nyuszt|görény|denevér|vakond",
        "3": "dámszarvas|jávorszarvas|rénszarvas|muflon|zergék|kőszáli kecske|mormota|ürge|hörcsög|pelé",
        "4": "aranysakál|rozsomák|sarki róka|fóka|bölény|európai bölény|tarpan|przewalski-ló|vadnyúl|üregi nyúl",
        "5": "cickány|erdei cickány|mezei pocok|vízipocok|erdei egér|vándorpatkány|házi egér|pézsmacickány|pézsmapocok|nutria",
        "6": "törpeegér|szöcskeegér|mogyorós pele|nagy pele|erdei pele|kerti pele|nyestkutya|mosómedve|hermin|nyérc",
        "7": "ibériai hiúz|európai nyérc|alpesi mormota|szibériai mókus|kaukázusi medve|skandináv farkas|vadászgörény|bölénytehén|őzgida|szarvasbika"
      }
    },
    {
      "id": "kr3_alt_afrikai_allat",
      "group": "altalanos",
      "topicTag": "term_szet",
      "style": "concrete",
      "prompt": "Afrikai vadállat",
      "hint": "Pl. Oroszlán, zsiráf, elefánt, víziló, zebra",
      "person": false,
      "wikiHints": [
        "afrika faunája",
        "oroszlán",
        "zsiráf",
        "elefánt",
        "víziló",
        "zebra"
      ],
      "enWikiHints": [
        "wildlife of africa",
        "lion",
        "giraffe"
      ],
      "tiers": {
        "1": "oroszlán|zsiráf|elefánt|víziló|orrszarvú|zebra|leopárd|gepárd|hiéna|gorilla",
        "2": "csimpánz|pávián|makákó|krokodil|strucc|flamingo|szurikáta|antilop|gnú|gazella",
        "3": "kafferbivaly|varacskos disznó|sakál|karakál|szervál|vadkutya|okapi|bonobó|maki|gyűrűsfarkú maki",
        "4": "impala|kudu|nyala|elands|oryx|gemsbok|hartebeest|topi|víziantilop|bozótantilop",
        "5": "fossa|fenek|sivatagi róka|földimalac|tobzán|szirtiborz|galágó|lajhármaki|mandrill|dril",
        "6": "törpe víziló|afrikai elefánt|fekete orrszarvú|szélesszájú orrszarvú|szavannavarágy|nílusi krokodil|fekete mamba|zöld mamba|köpködő kobra|marabu",
        "7": "társas szövőmadár|titkármadár|papucscsőrű madár|góliátbéka|kaméleon|varánusz|gekkó|bóbitás gyöngytyúk|sörényes farkas|hegyi gorilla"
      }
    },
    {
      "id": "kr3_alt_elektromos_haztartasi_gep",
      "group": "altalanos",
      "topicTag": "otthon",
      "style": "concrete",
      "prompt": "Elektromos háztartási gép",
      "hint": "Pl. Mosógép, porszívó, hajszárító, mikró",
      "person": false,
      "wikiHints": [
        "háztartási gép",
        "mosógép",
        "porszívó",
        "hajszárító",
        "mikrohullámú sütő",
        "hűtőszekrény"
      ],
      "enWikiHints": [
        "home appliance",
        "washing machine",
        "vacuum cleaner"
      ],
      "tiers": {
        "1": "mosógép|hűtőszekrény|hűtő|fagyasztó|porszívó|hajszárító|mikró|mikrohullámú sütő|vasaló|mosogatógép",
        "2": "szárítógép|sütő|tűzhely|főzőlap|páraelszívó|szagelszívó|kávéfőző|vízforraló|kenyérpirító|botmixer",
        "3": "robotgép|turmixgép|gyümölcscentrifuga|szendvicssütő|gofrisütő|palacsintasütő|forrólevegős sütő|air fryer|rizsfőző|pároló",
        "4": "légkondi|klíma|ventilátor|párásító|párátlanító|légtisztító|hősugárzó|olajradiátor|bojlerek|bojler",
        "5": "robotporszívó|ablaktisztító|gőztisztító|gőzvasaló|gőzállomás|varrógép|hajvasaló|hajsütővas|borotva|epilátor",
        "6": "elektromos fogkefe|szájzuhany|mérleg|személymérleg|konyhai mérleg|szeletelő|húsdaráló|aszalógép|jégkockakészítő|fagylaltgép",
        "7": "borhűtő|minibár|táplálékpároló|lassúfőző|sous-vide|vákuumfóliázó|tojásfőző|popcornkészítő|vattacukorgép|kenyérsütő"
      }
    },
    {
      "id": "kr3_alt_iskolai_helyiseg",
      "group": "altalanos",
      "topicTag": "oktat_s",
      "style": "creative",
      "prompt": "Helyiség egy iskolában",
      "hint": "Pl. Tornaterem, tanári szoba, ebédlő, könyvtár",
      "person": false,
      "wikiHints": [
        "iskola",
        "tornaterem",
        "tanári szoba",
        "ebédlő",
        "könyvtár",
        "tanterem"
      ],
      "enWikiHints": [
        "school",
        "gymnasium",
        "library"
      ],
      "tiers": {
        "1": "tanterem|osztályterem|tornaterem|ebédlő|menza|könyvtár|tanári szoba|folyosó|udvar|mosdó",
        "2": "öltöző|zuhanyzó|portásfülke|büfé|igazgatói iroda|titkárság|orvosi szoba|informatika terem|fizika labor|kémia labor",
        "3": "biológia szertár|énekterem|rajzterem|műhely|technika terem|díszterem|aula|előadóterem|sportpálya|kert",
        "4": "irattár|raktár|gépészet|kazánház|takarítószertár|stúdió|iskolarádió|klubszoba|tanulószoba|napközi",
        "5": "számítógépterem|nyelvi labor|szakkör terem|fejlesztőszoba|logopédus szoba|pszichológus szoba|szülői szoba|váró|lépcsőház|pince",
        "6": "padlás|biciklitároló|parkoló|kuka tároló|játszótér|homokozó|futópálya|kosárpálya|focipálya|szabadtéri kondipark",
        "7": "laboratórium|szertár|kabinet|híradástechnikai szoba|fénymásoló|szerverszoba|büféraktár|konyha|mosogató|tálaló"
      }
    },
    {
      "id": "kr3_alt_bolti_reszleg",
      "group": "altalanos",
      "topicTag": "v_s_rl_s",
      "style": "creative",
      "prompt": "Részleg egy szupermarketben",
      "hint": "Pl. Pékáru, tejtermék, zöldség-gyümölcs, vegyi áru",
      "person": false,
      "wikiHints": [
        "szupermarket",
        "pékáru",
        "tejtermék",
        "zöldség",
        "gyümölcs",
        "vegyi áru"
      ],
      "enWikiHints": [
        "supermarket",
        "bakery",
        "dairy"
      ],
      "tiers": {
        "1": "pékáru|tejtermék|zöldség-gyümölcs|húspult|hentesáru|felvágott|vegyi áru|italok|édesség|fagyasztott áru",
        "2": "szárazáru|tészta|konzerv|fűszerek|kávé|tea|reggeliző|chips|sós rágcsálnivaló|alkohol",
        "3": "bor|sör|szeszes ital|ásványvíz|üdítő|gyümölcslé|babatermék|pelenka|kozmetika|illatszer",
        "4": "tisztítószer|mosószer|papíráru|állateledel|kertészeti részleg|barkács|autós részleg|irodaszer|könyv|újság",
        "5": "ruha|cipő|konyhai eszközök|edények|játék|sport|elektronika|szórakoztató elektronika|szezonális|karácsonyi",
        "6": "bio részleg|mentes részleg|vegán|gluténmentes|laktózmentes|diabetikus|nemzetközi konyha|ázsiai|olasz|mexikói",
        "7": "halpult|sajtpult|salátabár|pékség|csemegepult|pénztár|önkiszolgáló pénztár|vevőszolgálat|csomagmegőrző|gyógyszertár"
      }
    },
    {
      "id": "kr3_alt_uzlet_tipus",
      "group": "altalanos",
      "topicTag": "v_s_rl_s",
      "style": "concrete",
      "prompt": "Bolt- vagy üzlettípus",
      "hint": "Pl. Pékség, gyógyszertár, könyvesbolt, virágbolt",
      "person": false,
      "wikiHints": [
        "üzlet",
        "pékség",
        "gyógyszertár",
        "könyvesbolt",
        "virágbolt",
        "szupermarket"
      ],
      "enWikiHints": [
        "shop",
        "bakery",
        "pharmacy"
      ],
      "tiers": {
        "1": "pékség|gyógyszertár|patika|könyvesbolt|virágbolt|szupermarket|hipermarket|élelmiszerbolt|ruhabolt|cipőbolt",
        "2": "drogéria|parfüméria|játékbolt|sportbolt|ékszerbolt|órásszaküzlet|elektronikai bolt|műszaki bolt|bútorbolt|lakberendezés",
        "3": "barkácsbolt|kertészet|állateledel bolt|kisállatkereskedés|hentes|zöldséges|fűszerbolt|kávézó|cukrászda|fagylaltozó",
        "4": "szeszesital bolt|borbolt|dohánybolt|trafik|újságos|papír-írószer|művészellátó|hangszerbolt|kerékpárbolt|autósbolt",
        "5": "optika|szemüvegbolt|hallókészülék bolt|gyógyászati segédeszköz|szexshop|használtcikk bolt|turkáló|antikvárium|régiségbolt|bizományi",
        "6": "éjjel-nappali|kisbolt|abc|delikátesz|biobolt|reformbolt|kulcsmásoló|cipész|szabóság|varroda",
        "7": "fodrászat|kozmetika|körömszalon|szolárium|masszázsszalon|tetováló szalon|piercing szalon|állatorvosi rendelő|kutyakozmetika|fotólabor"
      }
    },
    {
      "id": "kr3_alt_gyujtemeny_targy",
      "group": "altalanos",
      "topicTag": "hobbi",
      "style": "creative",
      "prompt": "Dolog, amit az emberek gyűjtenek",
      "hint": "Pl. Bélyeg, érme, hűtőmágnes, ásvány",
      "person": false,
      "wikiHints": [
        "gyűjtőszenvedély",
        "numizmatika",
        "filatélia",
        "gyűjtemény"
      ],
      "enWikiHints": [
        "collectible item",
        "hobby collection",
        "memorabilia"
      ],
      "tiers": {
        "1": "bélyeg|érme|hűtőmágnes|ásvány|könyv|bakelitlemez|képeslap|kártya|figura|plüssállat|játékautó",
        "2": "bankjegy|kitüntetés|jelvény|bögre|pohár|bor|szobor|festmény|óra|ékszer|kagyló",
        "3": "csiga|fosszília|kő|levél|virág|autogram|plakát|mozijegy|koncertjegy|söröskupak|címke",
        "4": "szalvéta|gyufásdoboz|kulcstartó|matrica|képregény|akciófigura|babaház|porcelánbaba|teáskanna|gyűszű|gomb",
        "5": "csengő|tányér|kanalak|poháralátét|reklámtoll|öngyújtó|pipa|fényképezőgép|írógép|rádió|régi telefon",
        "6": "modellvasút|repülőmodell|hajómodell|katonafigura|társasjáték|videojáték|kazetta|CD|DVD|VHS|szuperhős kártya",
        "7": "ex libris|térkép|metszet|ikon|antikváriumi kötet|századelős képeslap|nyakkendő|kalap|legyező|zsebóra|emlékérem"
      }
    },
    {
      "id": "kr3_alt_szabadidos_hely",
      "group": "altalanos",
      "topicTag": "sz_rakoz_s",
      "style": "creative",
      "prompt": "Hely, ahová kikapcsolódni megyünk",
      "hint": "Pl. Mozi, színház, bowlingpálya, múzeum",
      "person": false,
      "wikiHints": [
        "szabadidő",
        "kikapcsolódás",
        "kulturális intézmény",
        "szórakozóhely"
      ],
      "enWikiHints": [
        "leisure venue",
        "entertainment place",
        "recreation facility"
      ],
      "tiers": {
        "1": "mozi|színház|bowlingpálya|múzeum|park|strand|állatkert|vidámpark|étterem|kávézó|könyvtár",
        "2": "koncertterem|kiállítás|galéria|uszoda|gyógyfürdő|termálfürdő|szauna|edzőterem|játszótér|kocsma|bár",
        "3": "diszkó|klub|karaoke bár|kaszinó|játékterem|szabadulószoba|társasjáték kávézó|biliárdterem|dartsklub|korcsolyapálya|sípálya",
        "4": "kalandpark|bobpálya|gokartpálya|paintball pálya|lézerharc aréna|mászóterem|trambulinpark|aquapark|vadaspark|botanikus kert|arborétum",
        "5": "planetárium|csillagvizsgáló|tropicarium|óceanárium|szabadtéri néprajzi múzeum|skanzen|kilátó|tanösvény|kirándulóhely|kemping|táborhely",
        "6": "operaház|bábszínház|cirkusz|stadion|sportcsarnok|lovarda|golfpálya|teniszpálya|minigolf pálya|strandröplabda-pálya|horgásztó",
        "7": "képtár|romkert|művelődési ház|közösségi ház|szabadtéri színpad|kertmozi|autósmozi|teaház|borozó|sörfőzde|kézműves műhely"
      }
    },
    {
      "id": "kr3_alt_ajandek_otlet",
      "group": "altalanos",
      "topicTag": "mindennapok",
      "style": "creative",
      "prompt": "Gyakori ajándék szülinapra",
      "hint": "Pl. Könyv, parfüm, bögre, ajándékutalvány",
      "person": false,
      "wikiHints": [
        "ajándék",
        "ünnep",
        "meglepetés",
        "ajándékozás"
      ],
      "enWikiHints": [
        "gift idea",
        "present",
        "birthday gift"
      ],
      "tiers": {
        "1": "könyv|parfüm|bögre|ajándékutalvány|virág|csokoládé|bonbon|ékszer|óra|ruha|játék",
        "2": "gyertya|illatgyertya|fürdőbomba|kozmetikai csomag|krém|bor|pezsgő|pénztárca|táska|sál|sapka",
        "3": "kesztyű|zokni|pizsama|köntös|papucs|képkeret|fotóalbum|dísztárgy|kulcstartó|hűtőmágnes|toll",
        "4": "napló|határidőnapló|társasjáték|kirakó|LEGO|plüssállat|fejhallgató|hangszóró|powerbank|okosóra|kávéfőző",
        "5": "tea|kávé|fűszercsomag|méz|lekvár|termékválogatás|színházjegy|koncertjegy|mozijegy|wellness utalvány|élményajándék",
        "6": "főzőtanfolyam|borkóstoló|szabadulószoba utalvány|masszázs utalvány|szobanövény|bonsai|szobor|váza|pohárkészlet|evőeszközkészlet|kézkészlet",
        "7": "kézműves szappan|illóolaj|diffúzor|karikatúra|portré|gravírozott pohár|egyedi póló|kötény|szerszámkészlet|bicska|távcső"
      }
    },
    {
      "id": "kr3_alt_viragcsokor_elem",
      "group": "altalanos",
      "topicTag": "term_szet",
      "style": "concrete",
      "prompt": "Virág csokorban",
      "hint": "Pl. Rózsa, tulipán, liliom, bazsarózsa",
      "person": false,
      "wikiHints": [
        "vágott virág",
        "virágcsokor",
        "virágkötészet",
        "dísznövény"
      ],
      "enWikiHints": [
        "cut flower",
        "floral arrangement",
        "bouquet flower"
      ],
      "tiers": {
        "1": "rózsa|tulipán|liliom|bazsarózsa|szegfű|gerbera|krizantém|orchidea|napraforgó|margareta|nárcisz",
        "2": "írisz|jácint|gyöngyvirág|orgona|ibolya|százszorszép|dália|kardvirág|frézia|kála|hortenzia",
        "3": "levendula|pitypang|pipacs|búzavirág|kamilla|szarkaláb|bársonyvirág|őszirózsa|nefelejcs|borostyán|páfrány",
        "4": "eukaliptusz|rezgő|gipszofila|törökszegfű|boglárka|ranunculus|szellőrózsa|anemone|lisianthus|eustoma|alstroemeria",
        "5": "inkaliliom|strelicia|papagájvirág|protea|flamingóvirág|anthurium|amaryllis|csillagfürt|liliomfa|cseresznyevirág|aranyeső",
        "6": "barka|magyal|fagyöngy|tuja|fenyőág|bambusz|ruscus|aspidistra|monstera levél|pálmalevél|pampafű",
        "7": "mákfej|szalmaág|búzakalász|zab|árpa|köles|kék iringó|bókoló amaránt|celózia|kakastaréj|szegfűszeg"
      }
    },
    {
      "id": "kr3_alt_nappali_program",
      "group": "altalanos",
      "topicTag": "mindennapok",
      "style": "creative",
      "prompt": "Tevékenység esős hétvégére otthon",
      "hint": "Pl. Olvasás, sütés, társasozás, filmnézés",
      "person": false,
      "wikiHints": [
        "otthoni szabadidő",
        "kikapcsolódás otthon",
        "esős nap",
        "hobbi"
      ],
      "enWikiHints": [
        "indoor activity",
        "rainy day activity",
        "at-home pastime"
      ],
      "tiers": {
        "1": "olvasás|sütés|társasozás|filmnézés|sorozatnézés|főzés|aludás|zenehallgatás|rajzolás|festés|takarítás",
        "2": "videojátékozás|kirakózás|kártyázás|telefonozás|internetezés|fényképválogatás|rendrakás|pihenés|jóga|edzés|meditáció",
        "3": "kötés|horgolás|varrás|hímzés|barkácsolás|kézműveskedés|gyurmázás|naplóírás|levélírás|nyelvtanulás|online tanfolyam",
        "4": "számítógépezés|podcast-hallgatás|hangoskönyv-hallgatás|keresztrejtvény|sudoku|bűvös kockázás|bábozás|bújócska|kincskeresés|tánc|karaoke",
        "5": "növényátültetés|locsolás|szekrényrendszerezés|ruhaátválogatás|könyvrendezés|receptgyűjtés|utazástervezés|költségvetés-készítés|bevásárlólista-írás|bútorárendezés|képkeretezés",
        "6": "kísérletezés|origami|bélyegrendezés|érmegyűjtés|makettezés|modellépítés|gitározás|zongorázás|éneklés|versírás|történetírás",
        "7": "arcmaszkozás|otthoni spa|körömfestés|frizurapróba|teázás|kávézás|forrócsoki-készítés|palacsintasütés|kenyérsütés|befőzés|limonádékészítés"
      }
    },
    {
      "id": "kr3_alt_reggeli_rutin",
      "group": "altalanos",
      "topicTag": "mindennapok",
      "style": "creative",
      "prompt": "Dolog a reggeli rutinban",
      "hint": "Pl. Fogmosás, kávéfőzés, öltözködés, zuhanyzás",
      "person": false,
      "wikiHints": [
        "reggeli rutin",
        "mindennapi készülődés",
        "higiénia",
        "ébredés"
      ],
      "enWikiHints": [
        "morning routine",
        "daily habit",
        "getting ready"
      ],
      "tiers": {
        "1": "fogmosás|kávéfőzés|öltözködés|zuhanyzás|ébredés|reggelizés|mosakodás|fésülködés|sminkelés|borotválkozás|ágyazás",
        "2": "szellőztetés|ébresztő leállítása|nyújtózás|teafőzés|vízivás|vitaminbevétel|kézmosás|törölközés|dezodorálás|parfümfújás|hajmosás",
        "3": "hajszárítás|hajvasalás|hajgöndörítés|szájöblítés|arcápolás|arcmosás|arckrémezés|borotvahabozás|arcszeszezés|cipőfűzés|táskabepakolás",
        "4": "szemüvegfelvétel|kontaktlencse-behelyezés|óra felcsatolása|ékszerfelvétel|kulcsok keresése|telefon töltőről levétele|e-mail ellenőrzés|hírolvasás|időjárás-ellenőrzés|uzsonnakészítés|kutyasétáltatás",
        "5": "állatetetés|gyerekebresztés|növénylocsolás|reggeli torna|futás|meditáció|szemhéjfestés|szempillaspirálozás|rúzsozás|púderezés|szemöldökigazítás",
        "6": "fogselymezés|nyelvtisztítás|testápolózás|ajakbalzsamozás|hajformázás|zselézés|hajlakkozás|ingvasalás|nyakkendőkötés|övbecsatolás|kabátfelvétel",
        "7": "fűtés állítása|lámpaoltás|ablakbezárás|ajtózárás|tükörbe nézés|pénztárca elrakása|bérlet ellenőrzése|buszra szaladás|autómelegítés|jégkaparás|köszöntés"
      }
    },
    {
      "id": "kr3_alt_esti_rutin",
      "group": "altalanos",
      "topicTag": "mindennapok",
      "style": "creative",
      "prompt": "Dolog lefekvés előtt",
      "hint": "Pl. Olvasás, ébresztő beállítása, szellőztetés",
      "person": false,
      "wikiHints": [
        "esti rutin",
        "lefekvés",
        "alvás előtti tevékenység",
        "pihenés"
      ],
      "enWikiHints": [
        "bedtime routine",
        "evening habit",
        "before sleep"
      ],
      "tiers": {
        "1": "olvasás|ébresztő beállítása|szellőztetés|fogmosás|zuhanyzás|fürdés|átöltözés|pizsama felvétele|villanyoltás|tévezés|telefonozás",
        "2": "vetkőzés|sminklemosás|arcmosás|arckrémezés|kézkrémezés|ajtózárás|ablakbecsukás|redőnylehúzás|függönybehúzás|kutyasétáltatás|vacsorázás",
        "3": "mosogatás|rendrakás|táskabepakolás|ruha kikészítése|töltőre dugás|fogselymezés|szájöblítés|fésülködés|hajkefélés|bőrápolás|testápolózás",
        "4": "szemkrémezés|ajakbalzsamozás|meditáció|nyújtás|relaxálás|zenehallgatás|podcast-hallgatás|naplóírás|tervezés|másnapi listaírás|teázás",
        "5": "gyógyszerbevétel|kontaktlencse-kivétel|szemüveg levétele|óra levétele|ékszer levétele|fűtés letekerése|fényerő csökkentése|olvasólámpa kapcsolása|jóéjt-puszi|ölelkezés|beszélgetés",
        "6": "meseolvasás|altatódal éneklése|gyerekek lefektetése|macska beengedése|lámpa ellenőrzése|tűzhely ellenőrzése|vízcsap ellenőrzése|számítógép kikapcsolása|Wi-Fi kikapcsolása|repülő mód|takarózás",
        "7": "párna felrázása|víz odakészítése|kettőig számolás|bárányok számolása|szemmaszk felvétele|füldugó behelyezése|illóolaj csepegtetése|légzőgyakorlat|imádkozás|hálanapló|nyugodt zene"
      }
    },
    {
      "id": "kr3_alt_gyerek_jatekszer",
      "group": "altalanos",
      "topicTag": "csal_d",
      "style": "concrete",
      "prompt": "Klasszikus gyerekjáték",
      "hint": "Pl. LEGO, plüssállat, labda, kirakó",
      "person": false,
      "wikiHints": [
        "játék",
        "gyerekjáték",
        "játszótér",
        "társasjáték"
      ],
      "enWikiHints": [
        "classic toy",
        "playground equipment",
        "children game"
      ],
      "tiers": {
        "1": "LEGO|plüssállat|labda|kirakó|baba|kisautó|hinta|csúszda|homokozó|bicikli|roller",
        "2": "társasjáték|kártya|dominó|építőkocka|vonat|babaház|játékfegyver|ugrálókötél|hulahopp karika|jojó|búgócsiga",
        "3": "üveggolyó|matchbox|Barbie|akciófigura|dinófigura|játékállat|játékétkészlet|játékpénztárgép|szerszámosláda|gyurma|homokozóvödör",
        "4": "lapát|gereblye|homokozóforma|dömper|buborékfújó|vízipisztoly|sárkány|frizbi|tollaslabda|trambulin|mászóka",
        "5": "libikóka|forgóhinta|szánkó|görkorcsolya|gördeszka|futóbicikli|tricikli|lábbal hajtós kisautó|hintaló|ugrálólabda|báb",
        "6": "kesztyűbáb|ujjbáb|marionett|kaleidoszkóp|teleszkóp|mikroszkóp|bűvészszett|varródoboz|gyöngyfűző|origami|színező",
        "7": "pörgettyű|kockakirakó|memóriajáték|mikádó|marokkó|ugróiskola|kötélhúzó|diabolo|tamagotchi|Rubikkocka|bőrlabda"
      }
    },
    {
      "id": "kr3_alt_csaladi_rokonsag",
      "group": "altalanos",
      "topicTag": "csal_d",
      "style": "concrete",
      "prompt": "Rokoni vagy családi kapcsolat",
      "hint": "Pl. Nagybácsi, unokatestvér, anyós, keresztapa",
      "person": false,
      "wikiHints": [
        "rokonság",
        "családi kapcsolat",
        "családfa",
        "hozzátartozó"
      ],
      "enWikiHints": [
        "kinship term",
        "family relationship",
        "relative"
      ],
      "tiers": {
        "1": "anya|apa|testvér|nagymama|nagypapa|nagybácsi|nagynéni|unokatestvér|fiú|lány|férj",
        "2": "feleség|anyós|após|sógor|sógornő|meny|vő|unoka|dédnagymama|dédnagypapa|keresztapa",
        "3": "keresztanya|keresztgyerek|keresztfia|keresztlánya|mostohaanya|mostohaapa|mostohatestvér|mostohagyerek|féltestvér|ikertestvér|nővér",
        "4": "húg|báty|öccs|fiútestvér|lánytestvér|unokaöccs|unokahúg|nagyszülő|dédszülő|ükapa|ükanya",
        "5": "szülő|gyermek|házastárs|élettárs|jegyese|vőlegény|menyasszony|elvált házastárs|özvegy|előd|utód",
        "6": "ős|leszármazott|másodunokatestvér|harmadunokatestvér|nagybácsik|nagynénik|nász|násza|nászaszony|örökbefogadott gyermek|nevelőszülő",
        "7": "vérrokon|sógorság|oldalági rokon|egyenesági rokon|apósom|anyósom|dédunoka|ükunoka|keresztszülő|nevelőapa|nevelőanya"
      }
    },
    {
      "id": "kr3_alt_edzes_kellek",
      "group": "altalanos",
      "topicTag": "sport",
      "style": "concrete",
      "prompt": "Otthoni vagy edzőtermi edzőeszköz",
      "hint": "Pl. Jóga szőnyeg, kézisúlyzó, ugrálókötél, gumiszalag",
      "person": false,
      "wikiHints": [
        "fitneszeszköz",
        "edzőterem",
        "otthoni edzés",
        "súlyzó"
      ],
      "enWikiHints": [
        "fitness equipment",
        "gym gear",
        "workout tool"
      ],
      "tiers": {
        "1": "jóga szőnyeg|kézisúlyzó|ugrálókötél|gumiszalag|súlyzó|rúd|pad|futópad|szobakerékpár|elliptikus tréner|evezőgép",
        "2": "kettlebell|medicinlabda|gimnasztikai labda|fitball|TRX|húzódzkodó rúd|fekvőtámasz keret|hasizomkerék|SMR henger|step pad|bokszkesztyű",
        "3": "boxzsák|súlytárcsa|egykezes súlyzó|kétkezes rúd|francia rúd|guggolóállvány|fekvenyomó pad|csigás gép|lábtológép|combtárogató|hátlehúzó",
        "4": "mellgép|evezőpad|bicepszpad|hyperhajlító|hordó|kézerősítő|csuklósúly|boka súly|súlymellény|ellenállás szalag|miniband",
        "5": "egyensúlypárna|bosu labda|jóga tégla|jóga heveder|pilates gyűrű|masszázsgolyó|hűsítő törölköző|edzőkesztyű|súlyemelő öv|csuklópánt|térdvédő",
        "6": "magnélia|magnéziumkréta|kötél|battle rope|szán|sledge|plyometrikus doboz|koordinációs létra|bója|stopperóra|pulzusmérő",
        "7": "taposógép|lépcsőzőgép|airbike|assault bike|smith gép|kábeles keret|gyűrű|paralette|nyújtópad|denevérpad|vibrációs tréner"
      }
    },
    {
      "id": "kr3_alt_sator_kellek",
      "group": "altalanos",
      "topicTag": "utaz_s",
      "style": "creative",
      "prompt": "Dolog kempingezéshez vagy piknikhez",
      "hint": "Pl. Hálózsák, polifoam, hűtőtáska, zseblámpa",
      "person": false,
      "wikiHints": [
        "kempingezés",
        "sátorozás",
        "piknik",
        "túrafelszerelés"
      ],
      "enWikiHints": [
        "camping gear",
        "picnic item",
        "outdoor equipment"
      ],
      "tiers": {
        "1": "hálózsák|polifoam|hűtőtáska|zseblámpa|sátor|pokróc|piknikkosár|kulacs|termosz|szúnyogriasztó|fejlámpa",
        "2": "kempingágy|kempingasztal|kemping szék|összecsukható szék|gázfőző|bogrács|tábortűz|gyufa|öngyújtó|bicska|multiszerszám",
        "3": "cövek|sátorvas|kalapács|kötél|függőágy|szélfogó|napernyő|esőponyva|alátét|felfújható matrac|pumpa",
        "4": "kullancsriasztó|naptej|elsősegélycsomag|edénykészlet|tányér|pohár|evőeszköz|konzervnyitó|sörnyitó|szemeteszsák|papírtörlő",
        "5": "nedves törlőkendő|kézfertőtlenítő|szappan|törölköző|fürdőruha|papucs|esőkabát|gumicsizma|powerbank|napelemes töltő|iránytű",
        "6": "térkép|síp|távcső|fűrész|kisbalta|gyújtós|szén|grillrács|hűtőakku|víztartály|vizeskanna",
        "7": "víztisztító tabletta|szűrő|tűzszerszám|szikravető|ponyva|tarp|karabiner|gyorsheveder|szigetelőlap|kempingzuhany|összecsukható vödör"
      }
    },
    {
      "id": "kr3_alt_tel_kellek",
      "group": "altalanos",
      "topicTag": "id_j_r_s",
      "style": "creative",
      "prompt": "Téli időben használt dolog",
      "hint": "Pl. Hólapát, jégkaparó, szánkó, só",
      "person": false,
      "wikiHints": [
        "tél",
        "téli felszerelés",
        "hóeltakarítás",
        "téli sport"
      ],
      "enWikiHints": [
        "winter gear",
        "snow removal tool",
        "cold weather item"
      ],
      "tiers": {
        "1": "hólapát|jégkaparó|szánkó|só|sapka|sál|kesztyű|télikabát|csizma|síléc|korcsolya",
        "2": "téli gumi|hólánc|hóseprű|fagyálló|jégoldó|hóember|hógolyó|termosz|forró tea|forralt bor|fűtés",
        "3": "radiátor|kályha|kandalló|tűzifa|brikett|takaro|pléd|flanel ágynemű|meleg vizes palack|kézmelegítő|lábmelegítő",
        "4": "hótakaró|síbakancs|sífelszerelés|síbot|sísisak|síszemüveg|snowboard|sínadrág|sídzseki|alátétöltözet|thermo zokni",
        "5": "fülvédő|símaszk|csősál|bőrkesztyű|bélelt kesztyű|egyujjas kesztyű|gyapjú pulóver|kardigán|szövetkabát|pufidzseki|hótaposó",
        "6": "csúszásgátló|macska|hómacska|hótalp|hómaró|sószóró|útszóró só|homok|kőpor|ablakmosó folyadék|fagyálló zár",
        "7": "fűtőventilátor|olajradiátor|elektromos takaró|huzatfogó|ablakszigetelés|nyílászáró szalag|tűzhelyrács|szikrafogó|hamulapát|piszkavas|jégcsákány"
      }
    },
    {
      "id": "kr3_alt_nyar_kellek",
      "group": "altalanos",
      "topicTag": "id_j_r_s",
      "style": "creative",
      "prompt": "Kánikulában használt dolog",
      "hint": "Pl. Ventilátor, naptej, légkondi, jégkocka",
      "person": false,
      "wikiHints": [
        "nyár",
        "kánikula",
        "strandfelszerelés",
        "hőség"
      ],
      "enWikiHints": [
        "summer item",
        "heat wave essential",
        "beach gear"
      ],
      "tiers": {
        "1": "ventilátor|naptej|légkondi|jégkocka|napszemüveg|napernyő|fürdőruha|papucs|kalap|törölköző|víz",
        "2": "fagylalt|jégkrém|limonádé|szúnyogriasztó|gumimatrac|strandlabda|strandszék|szalmakalap|baseball sapka|rövidnadrág|póló",
        "3": "szandál|flip-flop|strandtáska|strandtörölköző|napozókrém|napozás utáni krém|ajakbalzsam|termosz|kulacs|hűtőtáska|jégakku",
        "4": "felfújható medence|kerti zuhany|locsoló|párakapu|légkondicionáló|mobil klíma|toronyventilátor|állványos ventilátor|kézi ventilátor|legyező|vizes ruha",
        "5": "redőny|reluxa|sötétítő függöny|árnyékoló|napvitorla|pergola|szúnyogháló|rovarirtó|citromfüves gyertya|grillező|kerti bútor",
        "6": "búvárszemüveg|légzőcső|uszonypár|mentőmellény|karúszó|úszógumi|szemüvegtok|vízálló tok|frissítő spray|termálvíz spray|aloe vera",
        "7": "elektrolit por|izotóniás ital|jeges kávé|jeges tea|jégkása|dinnye|cseresznye|szilva|barack|légkeverő|hővédő fólia"
      }
    },
    {
      "id": "kr_alt_mosas_kellek",
      "group": "altalanos",
      "topicTag": "laundry_item",
      "style": "creative",
      "prompt": "Dolog, ami a mosáshoz kell",
      "hint": "Mosószerek, gépek, eszközök és házi szerek is számítanak, például a mosópor, az öblítő vagy a ruhaszárító.",
      "person": false,
      "wikiHints": [
        "mosas",
        "mosopor",
        "oblito",
        "mosogep",
        "folteltavolito",
        "vasalo",
        "szarito"
      ],
      "enWikiHints": [
        "laundry",
        "detergent",
        "washing machine",
        "fabric softener",
        "stain remover"
      ],
      "tiers": {
        "1": "Mosópor|Folyékony mosószer|Mosókapszula|Öblítő|Mosógép|Szárítógép|Ruhaszárító|Csipesz|Szennyeskosár|Mosószóda|Folteltávolító|Fehérítő|Vasaló|Vasalódeszka|Szappan|Színfogó kendő",
        "2": "Mosótojás|Mosódió|Ecet|Szódabikarbóna|Citromsav|Mosószappan|Mosózsák|Ruhakefe|Gőzölő|Bórax|Szárítólabda|Textilfrissítő|Mosóparfüm|Mosókefék|Lavor|Mosódeszka",
        "3": "Keményítő|Hidrogén-peroxid|Hipó|Oxigénes fehérítő|Aktív oxigén|Textilkeményítő|Szövetpuhító|Antisztatikus spray|Szöszeltávolító henger|Bozonttalanító|Mosószekrény|Mángorló|Szárítókötél|Álló szárító|Szennyeszsák|Mérőpohár",
        "4": "Adagológolyó|Epe szappan|Káliszappan|Marhaepeszappan|Glicerin|Szalmiákszesz|Denaturált szesz|Citromlé|Só|Hidegvízes mosószer|Gyapjúmosószer|Selyemmosószer|Sportmosószer|Babamosószer|Fekete ruhákhoz való mosószer|Fehér ruhákhoz való mosószer",
        "5": "Mosógéptisztító|Vízkőoldó|Szárítógép-kendő|Szárítókendő|Textilfertőtlenítő|Előmosó spray|Gallértisztító|Zsíroldó|Vízlágyító|Kalcium-karbonát|Nátrium-perkarbonát|Amiláz enzim|Proteáz enzim|Lipáz enzim|Optikai fehérítő|Kémiai folteltávolító",
        "6": "Mosószappanszelet|Mosószappandara|Csutkakefe|Dörzskefe|Gőzvazs|Vasalórongy|Szárítóháló|Pulóverszárító|Zoknicsipesz|Zoknipárosító|Szövetfesték|Ruhafesték|Impregnáló spray|Vízlepergető mosószer|Pehelymosószer|Lenmosószer",
        "7": "Mosópad|Mosóteknő|Sulyok|Mángorlórúd|Hamulúg|Fahamu|Búzaliszt-keményítő|Rizskeményítő|Kukoricakeményítő|Nátrium-karbonát|Nátrium-hidrogénkarbonát|Tetranátrium-pirofoszfát|Zeolit|Kationos tenzid|Anionos tenzid|Nemionos tenzid"
      },
      "aliases": {
        "mosopor": "Mosópor",
        "mososzer": "Folyékony mosószer",
        "kapszula": "Mosókapszula",
        "oblito": "Öblítő",
        "mosogep": "Mosógép",
        "szaritogep": "Szárítógép",
        "szarito": "Ruhaszárító",
        "csipesz": "Csipesz",
        "szennyeskosar": "Szennyeskosár",
        "mososzoda": "Mosószóda",
        "folteltavolito": "Folteltávolító",
        "feherito": "Fehérítő",
        "vasalo": "Vasaló",
        "vasalodeszka": "Vasalódeszka",
        "szinfogo": "Színfogó kendő",
        "ecet": "Ecet",
        "szodabikarbona": "Szódabikarbóna"
      }
    },
    {
      "id": "alt_automarka",
      "group": "altalanos",
      "topicTag": "car",
      "style": "concrete",
      "prompt": "Autómárka",
      "hint": "Pl. európai, japán, amerikai vagy koreai gyártó",
      "person": false,
      "wikiHints": [
        "automarka",
        "autogyarto",
        "gepjarmugyarto",
        "szemelygepkocsi",
        "autoipar",
        "gepkocsigyarto",
        "jarmugyarto",
        "sportauto"
      ],
      "tiers": {
        "1": "Volkswagen|BMW|Mercedes|Audi|Ford|Opel|Toyota|Suzuki",
        "2": "Skoda|Renault|Peugeot|Fiat|Honda|Mazda|Nissan|Hyundai|Kia|Volvo|Tesla",
        "3": "Citroen|Seat|Dacia|Mitsubishi|Subaru|Lexus|Porsche|Ferrari|Lamborghini|Jeep|Land Rover|Chevrolet|Mini|Smart",
        "4": "Alfa Romeo|Lancia|Maserati|Jaguar|Bentley|Rolls-Royce|Aston Martin|Bugatti|McLaren|Chrysler|Dodge|Cadillac|Lincoln|Buick|GMC|Infiniti|Acura|Saab|Cupra|DS",
        "5": "BYD|MG|Polestar|Rivian|Lucid|Nio|Geely|Chery|SsangYong|KGM|Isuzu|Daihatsu|Lada|Trabant|Wartburg|Zastava|Moszkvics|Datsun|Pontiac|Oldsmobile|Plymouth|Hummer|Ram",
        "6": "Koenigsegg|Pagani|Lotus|Caterham|Morgan|TVR|Alpine|Abarth|Pininfarina|DeLorean|Fisker|Karma|Genesis|Maybach|Brabus|Alpina|Tatra|Praga|ARO|Oltcit|Ikarus|Rába|Csepel",
        "7": "Spyker|Wiesmann|Gumpert|Apollo|Rimac|Donkervoort|Ginetta|Noble|Ariel|BAC|Radical|Hennessey|Saleen|Vector|Tucker|Studebaker|Packard|Hudson|Nash|Panhard|Delahaye|Talbot|Simca|Matra|Rover|MG Rover|Austin|Morris|Triumph|Vauxhall|Holden|Perodua|Proton|Tata|Mahindra|Hindustan|VinFast|Togg|Xpeng|Li Auto|Zeekr|Hongqi"
      },
      "aliases": {
        "vw": "Volkswagen",
        "merci": "Mercedes",
        "mercedes-benz": "Mercedes",
        "skoda": "Skoda",
        "škoda": "Skoda",
        "citroen": "Citroen",
        "citroën": "Citroen",
        "lambo": "Lamborghini",
        "alfa": "Alfa Romeo",
        "trabi": "Trabant",
        "zsiga": "Lada",
        "ziguli": "Lada",
        "chevy": "Chevrolet",
        "landrover": "Land Rover",
        "rolls": "Rolls-Royce"
      }
    },
    {
      "id": "kr2_alt_butor",
      "group": "altalanos",
      "topicTag": "lakberendez_s",
      "style": "concrete",
      "prompt": "Bútor vagy lakberendezési tárgy",
      "hint": "Gondolj a nappali, hálószoba vagy konyha berendezésére!",
      "person": false,
      "wikiHints": [
        "bútor",
        "lakberendezés",
        "otthon",
        "szék",
        "asztal",
        "szekrény"
      ],
      "enWikiHints": [
        "furniture",
        "home decor"
      ],
      "tiers": {
        "1": "Asztal|Szék|Ágy|Kanapé|Szekrény|Fotel|Polc|Íróasztal|Komód|Éjjeliszekrény",
        "2": "Kisasztal|Dohányzóasztal|Étkezőasztal|Könyvespolc|Ruhásszekrény|Bárpult|Bárszék|Heverő|Puff|Tükör",
        "3": "Szőnyeg|Függöny|Állólámpa|Falipolc|Vitrin|Tálaló|Pad|Sámli|Fogas|Cipősszekrény",
        "4": "Paraván|HINTASZÉK|Babzsákfotel|Fésülködőasztal|Tv-állvány|Kredenc|Előszobafal|Emeletes ágy|Franciaágy|Sarokkanapé",
        "5": "Bőröndtartó|Díszpárna|Ágytakaró|Faliszőnyeg|Állvány|Virágállvány|Zongoraszék|Gurigás szék|Írógépasztal|Konzolasztal",
        "6": "Sekreter|Ottomán|Sezlon|Kredencszekrény|Sublót|Láda|Kistükör|Képkeret|Váza|Dísztárgy",
        "7": "Büfészekrény|Konzol|Dívány|Trónus|Főúri szék|Katedra|Pamlag|Zsinórpadlás|Rácsos ágy|Mózeskosár"
      },
      "aliases": {
        "hintaszek": "HINTASZÉK",
        "hintaszék": "HINTASZÉK",
        "konyvespolc": "Könyvespolc",
        "ejjeliszekreny": "Éjjeliszekrény",
        "dohanyzoasztal": "Dohányzóasztal"
      }
    },
    {
      "id": "alt_hangszer",
      "group": "altalanos",
      "topicTag": "instrument",
      "style": "concrete",
      "prompt": "Hangszer",
      "hint": "Pl. vonós, fúvós, ütős vagy billentyűs hangszer",
      "person": false,
      "wikiHints": [
        "hangszer",
        "vonos",
        "fuvos",
        "utos",
        "pengetos",
        "billentyus",
        "zenei eszkoz",
        "elektrofon",
        "aerofon",
        "kordofon",
        "membranofon",
        "idiofon"
      ],
      "tiers": {
        "1": "Zongora|Gitár|Hegedű|Dob|Furulya",
        "2": "Fuvola|Trombita|Szaxofon|Cselló|Gordonka|Harmonika|Tangóharmonika|Klarinét|Elektromos gitár|Basszusgitár|Szintetizátor",
        "3": "Hárfa|Oboa|Fagott|Harsona|Kürt|Tuba|Brácsa|Mélyhegedű|Nagybőgő|Bőgő|Cimbalom|Orgona|Pianínó|Ukulele|Bendzsó|Mandolin",
        "4": "Xilofon|Marimba|Vibrafon|Üstdob|Timpani|Cin|Cintányér|Triangulum|Csörgődob|Tamburin|Konga|Bongó|Djembé|Kasznyetta|Kasztanyetta|Tárogató|Citera|Tekenyő|Tekerőlant",
        "5": "Duda|Skót duda|Pánsíp|Okarina|Szájharmonika|Csembaló|Klavikord|Spinét|Lant|Balalajka|Szitár|Didgeridoo|Kalimba|Mbira|Koto|Erhu|Buzuki|Trombitakagyló|Angolkürt|Pikoló",
        "6": "Basszusklarinét|Szopránszaxofon|Altszaxofon|Tenorszaxofon|Baritonszaxofon|Szárnykürt|Kornett|Eufónium|Helikon|Sousaphone|Harangjáték|Glockenspiel|Tubuláris harang|Gong|Tam-tam|Kajón|Cajon|Tabla|Darbuka|Bodorán|Bodhrán",
        "7": "Teremin|Theremin|Martenot-hullámok|Üvegharmonika|Nyckelharpa|Hurdy-gurdy|Kora|Oud|Úd|Saz|Baglama|Domra|Gusli|Zither|Autoharp|Aeolhárfa|Viola da gamba|Líra|Kitara|Aulosz|Szarvkürt|Alpi kürt|Vuvuzela|Kazoo|Doromb|Ütőgardon|Gardon|Koboz|Kantele|Bayan|Bandoneon|Hang|Handpan|Steelpan|Vihuela|Theorba"
      },
      "aliases": {
        "szintetizator": "Szintetizátor",
        "szinti": "Szintetizátor",
        "szaxofon": "Szaxofon",
        "szaxi": "Szaxofon",
        "elektromos gitar": "Elektromos gitár",
        "villanygitar": "Elektromos gitár",
        "basszus": "Basszusgitár",
        "gordonka": "Cselló",
        "nagybogo": "Nagybőgő",
        "bogo": "Nagybőgő",
        "bracsa": "Brácsa",
        "szajharmonika": "Szájharmonika",
        "tekerolant": "Tekerőlant",
        "cajon": "Kajón",
        "djembe": "Djembé"
      }
    },
    {
      "id": "kr2_alt_penznem",
      "group": "altalanos",
      "topicTag": "p_nznemek",
      "style": "concrete",
      "prompt": "Pénznem",
      "hint": "Gondolj különböző országok hivatalos fizetőeszközeire!",
      "person": false,
      "wikiHints": [
        "pénznem",
        "valuta",
        "forint",
        "euró",
        "dollár"
      ],
      "enWikiHints": [
        "currency",
        "money"
      ],
      "tiers": {
        "1": "Forint|Euró|Dollár|Font|Jen|Frank|Zloty|Korona|Rubel|Jüan",
        "2": "Peso|Rúpia|Líra|Dirham|Szekel|Dinár|Lej|Leva|Hrivnya|Won",
        "3": "Baht|Ringgit|Rupiáh|Real|Sol|Bolívar|Rand|Naira|Cedi|Shilling",
        "4": "Rial|Riyal|Tenge|Manat|Som|Dram|Lari|Tugrik|Kyat|Kip",
        "5": "Dong|Taka|Afghani|Ngultrum|Rufiyaa|Pataca|Kuna|Tolar|Márka|Peseta",
        "6": "Drachma|Escudo|Gulden|Líra olasz|Frank francia|Drahma|Márka német|Schilling osztrák|Súkr|Lek",
        "7": "Denár|Kwanza|Metical|Pula|Lilangeni|Loti|Nakfa|Birr|Ouguiya|Vatu"
      },
      "aliases": {
        "euro": "Euró",
        "dollar": "Dollár",
        "rupia": "Rúpia",
        "lira": "Líra",
        "juan": "Jüan"
      }
    },
    {
      "id": "kr2_alt_szinarnyalat",
      "group": "altalanos",
      "topicTag": "sz_nek",
      "style": "concrete",
      "prompt": "Szín vagy színárnyalat",
      "hint": "Gondolj az alapszínekre és a különleges árnyalatokra is!",
      "person": false,
      "wikiHints": [
        "szín",
        "árnyalat",
        "piros",
        "kék",
        "zöld"
      ],
      "enWikiHints": [
        "color",
        "shade"
      ],
      "tiers": {
        "1": "Piros|Kék|Zöld|Sárga|Fekete|Fehér|Szürke|Barna|Narancs|Lila",
        "2": "Rózsaszín|Türkiz|Bíbor|Bordó|Smaragdzöld|Olajzöld|Királykék|Égszínkék|Krém|Bézs",
        "3": "Arany|Ezüst|Bronz|Réz|Menta|Levendula|Ibolya|Kármin|Skarlát|Okker",
        "4": "Indigó|Kobaltkék|Azúr|Cián|Magenta|Fuxia|Lazac|Barack|Korall|Mályva",
        "5": "Antracit|Palaszürke|Grafitszürke|Elefántcsont|Pezsgő|Kávébarna|Csokoládébarna|Gesztenye|Mahagóni|Bükk",
        "6": "Sáfrány|Kurkuma|Mustár|Citromsárga|Napsárga|Pisztácia|Mohazöld|Fenyőzöld|Tengerkék|Búzavirágkék",
        "7": "Padlizsán|Szilva|Ciklámen|Burgundi|Terrakotta|Sziéna|Umbra|Sepia|Periwinkle|Chartreuse"
      },
      "aliases": {
        "kek": "Kék",
        "zold": "Zöld",
        "sarga": "Sárga",
        "feher": "Fehér",
        "szurke": "Szürke"
      }
    },
    {
      "id": "jat_kutya",
      "group": "altalanos",
      "topicTag": "dog",
      "style": "concrete",
      "prompt": "Kutyafajta",
      "hint": "Pl. magyar kutyafajta, népszerű házikedvenc vagy munkakutya",
      "person": false,
      "basic": true,
      "wikiHints": [
        "kutyafajta",
        "kutyafajtak",
        "kutya",
        "pasztorkutya",
        "vadaszkutya",
        "terrier",
        "agar",
        "juhaszkutya",
        "kutyak"
      ],
      "tiers": {
        "1": "Német juhász|Golden retriever|Labrador|Tacskó|Uszkár|Puli|Magyar vizsla",
        "2": "Francia bulldog|Angol bulldog|Bulldog|Beagle|Csivava|Szibériai husky|Yorkshire terrier|Mopsz|Boxer|Dalmata|Rottweiler|Dobermann",
        "3": "Komondor|Kuvasz|Pumi|Mudi|Erdélyi kopó|Magyar agár|Border collie|Ausztrál juhászkutya|Corgi|Shiba inu|Akita|Cocker spániel|Jack Russell terrier|Bernáthegyi|Újfundlandi|Bichon|Máltai selyemkutya",
        "4": "Basset hound|Véreb|Setter|Ír szetter|Pointer|Weimari vizsla|Foxterrier|Bullterrier|Staffordshire terrier|Pitbull|Amstaff|Cane corso|Német dog|Berni pásztorkutya|Alaszkai malamut|Szamojéd|Csau-csau|Shar pei|Shih tzu",
        "5": "Pekingi palotakutya|Cavalier King Charles spániel|Papillon|Pomerániai törpespicc|Spicc|Schnauzer|Óriás schnauzer|Airedale terrier|Skót terrier|West highland white terrier|Skót juhászkutya|Collie|Shetlandi juhászkutya|Bobtail|Whippet|Agár|Olasz agár|Orosz agár|Borzoi",
        "6": "Basenji|Rhodesian ridgeback|Dogo argentino|Filá brasileiro|Tibeti masztiff|Kaukázusi juhászkutya|Közép-ázsiai juhászkutya|Kangal|Leonbergi|Hovawart|Belgian malinois|Belga juhászkutya|Tervueren|Groenendael|Bouvier|Briard|Lagotto romagnolo|Portugál vízikutya",
        "7": "Drótszőrű magyar vizsla|Pireneusi hegyikutya|Landseer|Appenzelli havasi kutya|Entlebuchi havasi kutya|Bordeaux-i dog|Nápolyi masztiff|Angol masztiff|Tosa inu|Kai ken|Kishu|Hokkaido|Shikoku|Jindo|Xoloitzcuintli|Kínai meztelen kutya|Lhasa apso|Tibeti terrier|Tibeti spániel|Szaluki|Afganisztáni agár|Ír farkaskutya|Skót szarvasagár|Pharaoh hound|Podenco|Ibizai kopó|Coton de tulear|Havanese|Bolognese|Löwchen|Schipperke|Keeshond|Eurasier|Finn spicc|Norvég elghund"
      },
      "aliases": {
        "nemetjuhasz": "Német juhász",
        "golden": "Golden retriever",
        "labi": "Labrador",
        "labrador retriever": "Labrador",
        "tacsi": "Tacskó",
        "yorki": "Yorkshire terrier",
        "yorkshire": "Yorkshire terrier",
        "jack russell": "Jack Russell terrier",
        "malinois": "Belgian malinois",
        "westie": "West highland white terrier",
        "pomeraniai": "Pomerániai törpespicc",
        "berni pasztor": "Berni pásztorkutya",
        "shiba": "Shiba inu",
        "vizsla": "Magyar vizsla",
        "chihuahua": "Csivava",
        "husky": "Szibériai husky",
        "saluki": "Szaluki",
        "meztelen kutya": "Kínai meztelen kutya"
      }
    },
    {
      "id": "kr2_jat_sajtfajta",
      "group": "altalanos",
      "topicTag": "gasztron_mia",
      "style": "concrete",
      "prompt": "Sajtfajta",
      "hint": "Trappista, mozzarella, parmezán, brie és társaik",
      "person": false,
      "wikiHints": [
        "sajt",
        "sajtfajta",
        "tejtermék",
        "gasztronómia"
      ],
      "enWikiHints": [
        "cheese",
        "types of cheese"
      ],
      "tiers": {
        "1": "Trappista|Mozzarella|Parmezán|Cheddar|Gouda|Camembert|Brie|Feta|Mascarpone|Ricotta",
        "2": "Eidami|Emmentáli|Gorgonzola|Roquefort|Ementáli|Pannónia|Óvári|Lajta|Karaván|Anikó|Tihanyi",
        "3": "Edámi|Maasdam|Gruyère|Halloumi|Burrata|Pecorino|Provolone|Fontina|Asiago|Havarti|Monterey Jack",
        "4": "Comté|Raclette|Stilton|Manchego|Mimolette|Boursin|Taleggio|Scamorza|Caciocavallo|Kasseri|Mizithra",
        "5": "Reblochon|Époisses|Beaufort|Appenzeller|Tête de Moine|Sbrinz|Valençay|Crottin|Münster|Pont-l’Évêque",
        "6": "Cabrales|Idiazabal|Tetilla|Mahón|Zamorano|Garrotxa|Tomme de Savoie|Brie de Meaux|Cantal|Saint-Nectaire",
        "7": "Vacherin|Pule|Bitto|Casu Marzu|Oscypek|Bryndza|Korbácsika|Parenica|Freiburger|Morbier|Limburger"
      },
      "aliases": {
        "parmigiano": "Parmezán",
        "parmigiano reggiano": "Parmezán",
        "gruyere": "Gruyère",
        "comte": "Comté",
        "epoisses": "Époisses",
        "munster": "Münster",
        "mahon": "Mahón",
        "edami": "Edámi",
        "ementali": "Ementáli"
      }
    },
    {
      "id": "kr2_jat_levesfajta",
      "group": "altalanos",
      "topicTag": "gasztron_mia",
      "style": "concrete",
      "prompt": "Levesfajta",
      "hint": "Gulyásleves, húsleves, halászlé, ramen és társaik",
      "person": false,
      "wikiHints": [
        "leves",
        "gasztronómia",
        "magyar konyha",
        "étel"
      ],
      "enWikiHints": [
        "soup",
        "types of soup"
      ],
      "tiers": {
        "1": "Húsleves|Gulyásleves|Halászlé|Bableves|Paradicsomleves|Zöldségleves|Gombaleves|Gyümölcsleves|Ramen|Tárkonyos raguleves",
        "2": "Borsóleves|Lencseleves|Krumplileves|Karfiolleves|Brokkolikrémleves|Sütőtökkrémleves|Hagymaleves|Fokhagymakrémleves|Újházi tyúkhúsleves|Meggyleves",
        "3": "Palócleves|Jókai bableves|Korhelyleves|Orjaleves|Frankfurti leves|Zöldbabfőzelék helyett|Köménymagleves|Tojásleves|Lebbeleves|Káposztaleves",
        "4": "Minestrone|Pho|Tom Yum|Miso|Gazpacho|Borscs|Szoljanka|Csorba|Bouillabaisse|Vichyssoise",
        "5": "Clam chowder|Gumbo|Laksa|Tom Kha Gai|Mulligatawny|Pozole|Menudo|Ajiaco|Caldo verde|Avgolemono",
        "6": "Ribollita|Stracciatella leves|Zuppa toscana|Matzo ball|Consommé|Bisque|Velouté|Pot-au-feu|Pappa al pomodoro|Ramen tonkotsu",
        "7": "Samgyetang|Yukgaejang|Doenjang jjigae|Soto ayam|Bakso|Sinigang|Tinola|Mohinga|Shchi|Okroshka"
      },
      "aliases": {
        "gulyas": "Gulyásleves",
        "halaszle": "Halászlé",
        "husleves": "Húsleves",
        "borszcz": "Borscs",
        "jokai bableves": "Jókai bableves",
        "palocleves": "Palócleves"
      }
    },
    {
      "id": "kr2_jat_kerteszeti_eszkoz",
      "group": "altalanos",
      "topicTag": "h_ztart_s",
      "style": "concrete",
      "prompt": "Kerti szerszám",
      "hint": "Ásó, kapa, gereblye, fűnyíró, metszőolló és társaik",
      "person": false,
      "wikiHints": [
        "kerti szerszám",
        "kertészet",
        "szerszám",
        "kert"
      ],
      "enWikiHints": [
        "garden tool",
        "gardening equipment"
      ],
      "tiers": {
        "1": "Ásó|Kapa|Gereblye|Fűnyíró|Metszőolló|Locsolókanna|Slag|Talicska|Lapát|Vödör",
        "2": "Ágvágó|Sövényvágó|Fűkasza|Szegélynyíró|Lombseprű|Permetező|Kerti kesztyű|Ültetőlapát|Gyomláló|Vasvilla",
        "3": "Rotációs kapa|Láncfűrész|Bozótírtó|Lombfúvó|Lombporszívó|Kerti olló|Szórófej|Öntözőrendszer|Komposztáló|Kerti szék",
        "4": "Magvető|Henger|Gyeplazító|Gyepszellőztető|Talajfúró|Fűrészkocsi|Kézi fűrész|Balta|Fejsze|Ék",
        "5": "Karmantyú|Térdvédő|Kötöződrót|Növénytámasz|Karó|Fóliasátor|Melegágy|Vetőmagtálca|Cserép|Láda",
        "6": "Talajmérő|Esőmérő|Páramérő|Virágcserép|Önöntöző ládácska|Fűnyíró traktor|Robotfűnyíró|Ágaprító|Szivattyú|Esővízgyűjtő",
        "7": "Bozótolló|Kacorkés|Oltókés|Szemzőkés|Csákány|Csákányfej|Sarló|Kaszakő|Kaszanyél|Fűnyíró zsinór"
      },
      "aliases": {
        "aso": "Ásó",
        "funyiro": "Fűnyíró",
        "metszoollo": "Metszőolló",
        "locsolokanna": "Locsolókanna"
      }
    },
    {
      "id": "kr3_alt_bogyos_gyumolcs",
      "group": "altalanos",
      "topicTag": "term_szet",
      "style": "concrete",
      "prompt": "Bogyós gyümölcs",
      "hint": "Pl. Eper, málna, áfonya, ribizli",
      "person": false,
      "wikiHints": [
        "bogyótermés",
        "eper",
        "málna",
        "áfonya",
        "ribizli"
      ],
      "enWikiHints": [
        "berry",
        "strawberry",
        "blueberry"
      ],
      "tiers": {
        "1": "eper|málna|áfonya|ribizli|szeder|szőlő|meggy|cseresznye|egres|fekete ribizli|szamóca",
        "2": "piros ribizli|fehér ribizli|kék áfonya|vörös áfonya|tőzegáfonya|faeper|szederbogyó|köszméte|csipkebogyó|galagonya|bodza",
        "3": "homoktövis|goji|acai|som|kökény|berkenye|fekete szeder|josta|boysen-bogyó|logan-bogyó|arónia",
        "4": "fekete berkenye|vörös szamóca|erdei szamóca|erdei málna|sárga málna|fekete málna|kínai kúszómagnólia|schisandra|mézbogyó|kamcsatkai mézbogyó|ezüstfa",
        "5": "boróka|fagyöngy|mirtusz|mahónia|tiszafa|húsos som|veresgyűrű som|csarab|áfonya-mirtusz|málna-szeder|törpemálna",
        "6": "sarki szeder|mocsári szeder|mulberry|marionberry|tayberry|youngberry|olallieberry|salmonberry|thimbleberry|dewberry|cloudberry",
        "7": "huckleberry|lingonberry|bilberry|elderberry|gooseberry|currant|cranberry|chokeberry|serviceberry|juneberry|barberry"
      }
    },
    {
      "id": "alt_idojaras",
      "group": "altalanos",
      "topicTag": "weather",
      "style": "concrete",
      "prompt": "Időjárási jelenség",
      "hint": "Pl. csapadékforma, viharfajta, optikai légköri jelenség vagy neves szél",
      "person": false,
      "harder": true,
      "wikiHints": [
        "meteorologia",
        "idojaras",
        "szel",
        "csapadek",
        "legkori jelenseg",
        "vihar"
      ],
      "tiers": {
        "1": "Eső|Hó|Villám|Szivárvány|Tornádó|Hurrikán",
        "2": "Jégeső|Köd|Zivatar|Vihar|Szél|Fagy|Dér|Hóvihar",
        "3": "Tájfun|Ciklon|Anticiklon|Sarki fény|Ónos eső|Hózápor|Felhőszakadás|Aszály|Hőhullám",
        "4": "Monszun|Passzátszél|Főn|Bóra|Misztrál|Sirokkó|Zúzmara|Harmat|Pára|Délibáb",
        "5": "Szupercella|Tölcsérfelhő|Víztölcsér|Porördög|Homokvihar|Hóátfúvás|Szélvihar|Hidegfront|Melegfront|Okklúziós front",
        "6": "Gömbfény|Gömbvillám|Szent Elmo tüze|Haló|Melléknap|Ködív|Brocken-kísértet|Zöld villanás|Kettős szivárvány|Hódara|Jégdara|Szemerkélő eső",
        "7": "Tramontana|Levant|Khamszin|Harmattan|Chinook|Santa Ana|Zonda|Pampero|Buran|Blizzard|Derecho|Haboob|Squall line|Cumulonimbus|Cirrus|Stratus|Cumulus|Nimbostratus|Mammatus|Lenticularis|Kelvin–Helmholtz-felhő|Virga|Katabatikus szél|Főnszél|Hőmérsékleti inverzió|El Niño|La Niña"
      },
      "aliases": {
        "aurora borealis": "Sarki fény",
        "mennydorges": "Zivatar",
        "bura": "Bóra",
        "mistral": "Misztrál"
      }
    },
    {
      "id": "kr3_alt_elsosegely_kellek",
      "group": "altalanos",
      "topicTag": "eg_szs_g",
      "style": "creative",
      "prompt": "Dolog az elsősegélydobozban",
      "hint": "Pl. Sebtapasz, gézlap, fertőtlenítő, olló",
      "person": false,
      "wikiHints": [
        "elsősegély",
        "sebtapasz",
        "gézlap",
        "kötszer",
        "fertőtlenítő"
      ],
      "enWikiHints": [
        "first aid kit",
        "bandage",
        "antiseptic"
      ],
      "tiers": {
        "1": "sebtapasz|gézlap|fertőtlenítő|olló|fásli|kötszer|gumikesztyű|csipesz|lázmérő|fájdalomcsillapító|vatta",
        "2": "ragtapasz|szigetelőszalag|háromszögkendő|mentőfólia|izolációs fólia|biztosítótű|gyorskötszer|nyomókötés|steril mull-lap|szemöblítő|égési gél",
        "3": "jód|betadine|alkoholos törlőkendő|hidrogén-peroxid|szteril víz|fiziológiás sóoldat|jégakku|hideg borogatás|melegítő tasak|rugalmas pólya|kullancscsipesz",
        "4": "orvosikesztyű|nitril kesztyű|szájmaszk|lélegeztető maszk|lélegeztető kendő|szemkimosó|szemcsipesz|sebszélzáró csík|steri-strip|vérzéscsillapító|fásli kapocs",
        "5": "rugalmas háló|tubusos kötszer|parafinos géz|vízhólyagtapasz|herpesztapasz|rovarcsípés elleni krém|antihisztamin|lázcsillapító|görcsoldó|széntabletta|rehidratáló por",
        "6": "sín|ujjsín|tourniquet|érzorító|szorítókötés|vérnyomásmérő|pulzoximéter|zseblámpa|síp|térkép|segélyhívó lista",
        "7": "fecskendő|tű|szikepenge|varrókészlet|szemkötés|fülcsepp|szemcsepp|orrcsepp|gyomorsavlekötő|glükóztabletta|adrenalin injekció"
      }
    },
    {
      "id": "kr3_kviz_epiteszeti_anyag_korszak",
      "group": "altalanos",
      "topicTag": "_p_t_szet",
      "style": "concrete",
      "prompt": "Építőanyag",
      "hint": "Pl. Beton, üveg, acél, tégla, vályog, márvány",
      "person": false,
      "wikiHints": [
        "építőanyagok",
        "építészet",
        "építőipar",
        "hagyományos építőanyag"
      ],
      "enWikiHints": [
        "building material",
        "construction material",
        "architecture material"
      ],
      "tiers": {
        "1": "beton|üveg|acél|tégla|vályog|márvány|fa|kő|vas|gipszkarton",
        "2": "vasbeton|gránit|mészkő|homokkő|homok|kavics|cement|mész|habarcs|vakolat",
        "3": "alumínium|réz|cink|ólom|bádoglemez|cserép|pala|zsindely|nád|szalma",
        "4": "ytong|pórusbeton|bámusz|parafa|kenderbeton|üveggyapot|kőzetgyapot|polisztirol|nikecell|bitumen",
        "5": "terrazzo|travertin|bazalt|andezit|gneisz|porcelán|kerámia|grés|linóleum|vinil",
        "6": "epoxi|szilikon|poliuretán|polikarbonát|plexi|kompozit|karbonszál|üvegszál|laminátum|furnér",
        "7": "aerogél|transzparens beton|öntisztuló üveg|membrán|ETFE|cor-ten acél|glulam|CLT|cross-laminated timber|rammed earth"
      }
    },
    {
      "id": "kr2_kviz_tanc_vilag",
      "group": "altalanos",
      "topicTag": "t_ncok",
      "style": "concrete",
      "prompt": "Táncstílus",
      "hint": "Klasszikus, társastáncok, modern irányzatok és néptáncok",
      "person": false,
      "wikiHints": [
        "tánc",
        "néptánc",
        "társastánc",
        "koreográfia"
      ],
      "enWikiHints": [
        "dance",
        "folk dance",
        "ballroom dance",
        "choreography"
      ],
      "tiers": {
        "1": "Balett|Keringő|Tangó|Salsa|Szamba|Rumba|Csárdás|Hip-hop|Breaktánc|Rock and roll",
        "2": "Bécsi keringő|Angol keringő|Cha-cha-cha|Jive|Paso doble|Swing|Twist|Polka|Mazurka|Flamenco",
        "3": "Hastánc|Sztepptánc|Kortárs tánc|Jazz tánc|Bachata|Merengue|Mambo|Foxtrott|Quickstep|Charleston",
        "4": "Lindy hop|Boogie-woogie|Sirtaki|Kazacsok|Kolo|Hóra|Tarantella|Fandango|Bolero|Kánkán",
        "5": "Verbunkos|Ugrós|Legényes|Körtánc|Palotás|Botos tánc|Kanásztánc|Karikázó|Ír tánc|Skót kard tánc",
        "6": "Krakowiak|Oberek|Kujawiak|Fado-tánc|Zouk|Kizomba|Reggaeton|Vogue|Krumping|Popping",
        "7": "Locking|Waacking|Capoeira|Kathak|Bharatanatyam|Odissi|Kabuki-tánc|Hula|Haka|Céilí|Schuhplattler|Bourrée"
      },
      "aliases": {
        "keringo": "Keringő",
        "tango": "Tangó",
        "csardas": "Csárdás",
        "breaktanc": "Breaktánc",
        "becsi keringo": "Bécsi keringő",
        "hastanc": "Hastánc",
        "sztepptanc": "Sztepptánc",
        "kankan": "Kánkán"
      }
    },
    {
      "id": "alt_teli_sport",
      "group": "altalanos",
      "topicTag": "winter_sport",
      "style": "concrete",
      "prompt": "Téli sportág",
      "hint": "Pl. havas vagy jeges sportág, téli olimpiai versenyszám",
      "person": false,
      "harder": true,
      "wikiHints": [
        "teli sport",
        "olimpiai sport",
        "sieles",
        "korcsolya",
        "jegkorong"
      ],
      "tiers": {
        "1": "Síelés|Jégkorong|Műkorcsolya|Snowboard|Szánkózás",
        "2": "Síugrás|Biatlon|Sífutás|Bob|Curling|Gyorskorcsolya",
        "3": "Alpesi sí|Rövidpályás gyorskorcsolya|Szkeleton|Jégtánc|Műlesiklás|Óriás-műlesiklás|Lesiklás",
        "4": "Szuperóriás-műlesiklás|Északi összetett|Síakrobatika|Sítúra|Jégmászás|Kutyaszánhajtás",
        "5": "Bandy|Jéglabda|Jégvitorlázás|Hótalpazás|Síkrossz|Snowboardkrossz|Félcső|Slopestyle|Big Air",
        "6": "Mogul|Buckasí|Síbalett|Sírepülés|Szinkronkorcsolya|Jégspeedway|Téli úszás|Hórafting|Sízés|Telemark",
        "7": "Síorientáció|Sítájfutás|Broomball|Ringette|Ice stock|Eisstockschießen|Skijöring|Kitewing|Snowkiting|Monoski|Bi-ski|Para-alpesi sí|Jégpóló|Wok-verseny|Yukigassen|Jéghorgászat|Téli triatlon|Műkorcsolya páros"
      },
      "aliases": {
        "hoki": "Jégkorong",
        "jegkorong": "Jégkorong",
        "short track": "Rövidpályás gyorskorcsolya",
        "szlalom": "Műlesiklás",
        "super-g": "Szuperóriás-műlesiklás",
        "freestyle si": "Síakrobatika"
      }
    },
    {
      "id": "krn_alt_kisallat_kellek_vagy_finomsag_a",
      "group": "altalanos",
      "topicTag": "animal",
      "style": "concrete",
      "prompt": "Kisállat-kellék vagy finomság a kedvencednek",
      "hint": "Pl. játék, fekhely vagy jutalomfalat kutyának, macskának vagy rágcsálónak",
      "person": false,
      "wikiHints": [
        "kisallat",
        "kellek",
        "jutalomfalat",
        "poraz",
        "nyakorv",
        "macskaalom"
      ],
      "enWikiHints": [
        "pet supply",
        "dog treat",
        "cat litter",
        "leash",
        "collar"
      ],
      "tiers": {
        "1": "póráz|nyakörv|jutalomfalat|tálka|fekhely|labda|macskaalom",
        "2": "kaparófa|hám|szájkosár|szőrkefe|sampon|konzerv|száraztáp",
        "3": "hordozó|alomlapát|rágócsont|sípolós játék|macskamenta|ketrec|itató",
        "4": "bolhanyakörv|kullancsriasztó|karomvágó|kutyaruha|akvárium|szűrő|forgács",
        "5": "széna|fogtisztító pálcika|clicker|kutyapelenka|fészek|kerék|etetőautomata",
        "6": "bújócső|futókerék|fűzfagolyó|lézerpointer|nyomkövető|biléta|kutyaszállító box",
        "7": "szabályozható póráz|lassító tál|melegítőlámpa|terrarium talaj|haleleség|papagáj hinta|hámcsat"
      },
      "aliases": {
        "alom": "macskaalom",
        "táp": "száraztáp",
        "kefe": "szőrkefe",
        "rágóka": "rágócsont"
      }
    },
    {
      "id": "krn_alt_kutyu_amiben_van_beepitett_mikro",
      "group": "altalanos",
      "topicTag": "tech",
      "style": "creative",
      "prompt": "Kütyü, amiben van beépített mikrofon",
      "hint": "Pl. elektronikai eszköz, amivel beszélni, hangot rögzíteni vagy parancsot adni lehet",
      "person": false,
      "wikiHints": [
        "mikrofon",
        "kutyu",
        "okostelefon",
        "laptop",
        "headset",
        "elektronika"
      ],
      "enWikiHints": [
        "gadget",
        "microphone",
        "smartphone",
        "smart speaker",
        "headset"
      ],
      "tiers": {
        "1": "okostelefon|laptop|tablet|fülhallgató|fejhallgató|okosóra|webkamera",
        "2": "okoshangszóró|diktáfon|távirányító|játékkonzol-kontroller|Bluetooth hangszóró|telefon",
        "3": "kamera|akciókamera|autós kihangosító|walkie-talkie|bébiőr|kaputelefon|videókamera",
        "4": "okostévé|okosszemüveg|VR-szemüveg|konferenciahangszóró|rádió adóvevő|dashcam|drónvezérlő",
        "5": "soundbar|karaoke mikrofon|hangfelvevő|keverőpult|mobiltelefon|notebook|telefonkagyló",
        "6": "okoscsengő|biztonsági kamera|IP-kamera|hangvezérelt lámpa|MP3-lejátszó|okosotthon központ",
        "7": "tolmácsgép|hallókészülék|okosgyűrű|digitális kottatartó|videókaputelefon|pilótafülke sisak|rádiós mikrofon"
      },
      "aliases": {
        "mobil": "okostelefon",
        "füles": "fülhallgató",
        "fejes": "fejhallgató",
        "alexa": "okoshangszóró",
        "hangszóró": "Bluetooth hangszóró"
      }
    },
    {
      "id": "krn_alt_resz_vagy_zona_egy_repuloteren",
      "group": "altalanos",
      "topicTag": "travel",
      "style": "concrete",
      "prompt": "Rész vagy zóna egy repülőtéren",
      "hint": "Pl. olyan hely, amin áthaladsz a becsekkolástól a felszállásig",
      "person": false,
      "wikiHints": [
        "repuloter",
        "terminal",
        "kapu",
        "biztonsagi ellenorzes",
        "check-in",
        "kifutopalya"
      ],
      "enWikiHints": [
        "airport",
        "terminal",
        "gate",
        "security check",
        "runway"
      ],
      "tiers": {
        "1": "terminál|beszállókapu|biztonsági ellenőrzés|check-in pult|váróterem|poggyászfeladás|futópálya",
        "2": "duty-free bolt|útlevél-ellenőrzés|érkezési oldal|indulási oldal|poggyászkiadó|irányítótorony|vám",
        "3": "lounge|tranzitzóna|parkoló|kávézó|mosdó|információs pult|kifutópálya",
        "4": "csomagmegőrző|autókölcsönző|pénzváltó|gyógyszertár|játszószoba|imaszoba|dohányzózóna",
        "5": "hangár|gurulóút|előtér|beszállóhíd|buszállás|taximegálló|rendőrség",
        "6": "elveszett poggyász iroda|tax-free pult|tűzoltóállomás|műszaki bázis|rakodózóna|karanténzóna",
        "7": "elsőbbségi sor|vízumiroda|gyorsító sáv|bőröndfóliázó|pilótapihenő|irányítóközpont|szabadkereskedelmi zóna"
      },
      "aliases": {
        "gate": "beszállókapu",
        "check-in": "check-in pult",
        "duty free": "duty-free bolt",
        "torony": "irányítótorony",
        "váró": "váróterem"
      }
    },
    {
      "id": "krn_alt_nagyobb_testu_kutyafajta",
      "group": "altalanos",
      "topicTag": "animal",
      "style": "concrete",
      "prompt": "Nagyobb testű kutyafajta",
      "hint": "Pl. olyan kutya, ami felnőttként legalább 25-30 kilót nyom",
      "person": false,
      "wikiHints": [
        "kutyafajta",
        "nagytestu kutya",
        "nemet juhasz",
        "labrador",
        "golden retriever",
        "bernathegyi"
      ],
      "enWikiHints": [
        "large dog breed",
        "german shepherd",
        "labrador",
        "golden retriever",
        "great dane"
      ],
      "tiers": {
        "1": "német juhász|labrador|golden retriever|rottweiler|bernáthegyi|dán dog|dobermann",
        "2": "husky|alaszka malamut|boxer|kuvasz|komondor|mastiff|kaukázusi juhász",
        "3": "újfundlandi|berni pásztor|cane corso|dalmata|magyar vizsla|ír szetter|bordeaux-i dog",
        "4": "akita|szamojéd|rhodesian ridgeback|német dog|weiler|argentin dog|kangal",
        "5": "leonbergi|angol bulldog|bullmasztiff|nápolyi masztiff|amerikai bulldog|basset hound|agár",
        "6": "bobtail|skót juhász|bearded collie|óriás schnauzer|belga juhász|landseer|borzoi",
        "7": "ír farkaskutya|tibeti masztiff|anatóliai juhász|tosa inu|fekete orosz terrier|hovawart|moszkvai őrkutya"
      },
      "aliases": {
        "golden": "golden retriever",
        "labi": "labrador",
        "vizsla": "magyar vizsla",
        "németjuhász": "német juhász",
        "rotti": "rottweiler"
      }
    },
    {
      "id": "krn_alt_marka_aminek_allat_van_a_logojab",
      "group": "altalanos",
      "topicTag": "brand",
      "style": "creative",
      "prompt": "Márka, aminek állat van a logójában",
      "hint": "Pl. ismert ruházati, autós, ital- vagy technológiai márka állatos emblémával",
      "person": false,
      "wikiHints": [
        "marka",
        "logo",
        "allat",
        "puma",
        "lacoste",
        "ferrari",
        "red bull"
      ],
      "enWikiHints": [
        "brand logo",
        "animal logo",
        "puma",
        "lacoste",
        "ferrari",
        "red bull"
      ],
      "tiers": {
        "1": "Puma|Lacoste|Ferrari|Red Bull|Jaguar|Twitter|Porsche",
        "2": "Lamborghini|Peugeot|Polo Ralph Lauren|WWF|Nestlé|Bacardi|Playboy",
        "3": "Jägermeister|KFC|Milka|Toblerone|Dove|Barilla|Swarovski",
        "4": "Firefox|Linux|Duolingo|NBC|MGM|Kellogg's|Grey Goose",
        "5": "Abarth|Alfa Romeo|Holden|Hollister|Abercrombie|Le Coq Sportif|Bianchi",
        "6": "Smirnoff|Captain Morgan|Johnnie Walker|Cobra|Pony|Hooters|Chick-fil-A",
        "7": "Lufthansa|Qatar Airways|American Airlines|Emirates|Aeroflot|Penguin Books|O'Reilly"
      },
      "aliases": {
        "redbull": "Red Bull",
        "ralph lauren": "Polo Ralph Lauren",
        "lambo": "Lamborghini",
        "duo": "Duolingo",
        "jager": "Jägermeister"
      }
    },
    {
      "id": "krn_alt_app_vagy_oldal_ahol_szallast_jeg",
      "group": "altalanos",
      "topicTag": "tech",
      "style": "concrete",
      "prompt": "App vagy oldal, ahol szállást, jegyet vagy asztalt foglalsz",
      "hint": "Pl. népszerű online foglalási oldal vagy alkalmazás utazáshoz, étterembe vagy moziba",
      "person": false,
      "wikiHints": [
        "foglalas",
        "szallas",
        "repulojegy",
        "booking",
        "airbnb",
        "szallas.hu"
      ],
      "enWikiHints": [
        "booking app",
        "hotel booking",
        "airbnb",
        "opentable",
        "ticketmaster"
      ],
      "tiers": {
        "1": "Booking.com|Airbnb|Szallas.hu|Skyscanner|Trivago|Agoda|Expedia",
        "2": "Wizz Air|Ryanair|MÁV|FlixBus|Eventim|Ticketmaster|Cinema City",
        "3": "OpenTable|TheFork|Google Maps|Tripadvisor|Hotels.com|Hostelworld|Kayak",
        "4": "Jegy.hu|Cooltix|Tixa|InterTicket|Jegymester|Lufthansa|KLM",
        "5": "Vrbo|Couchsurfing|Momondo|Kiwi.com|eSky|Pelikan|Omio",
        "6": "Resy|DiningCity|Booked4Us|Salonic|Fresha|Booker|Spond",
        "7": "Trainline|Rail Europe|GetYourGuide|Klook|Viator|Fever|DICE"
      },
      "aliases": {
        "booking": "Booking.com",
        "szallas": "Szallas.hu",
        "wizz": "Wizz Air",
        "mav": "MÁV",
        "jegy hu": "Jegy.hu"
      }
    },
    {
      "id": "krn_alt_kup_alaku_targy_vagy_etel",
      "group": "altalanos",
      "topicTag": "home",
      "style": "creative",
      "prompt": "Kúp alakú tárgy vagy étel",
      "hint": "Pl. olyan dolog, ami alul széles, felfelé pedig csúcsosan elkeskenyedik",
      "person": false,
      "wikiHints": [
        "kup",
        "alaku",
        "torta",
        "fagyi",
        "boja",
        "boszorkanykalap"
      ],
      "enWikiHints": [
        "cone shape",
        "ice cream cone",
        "traffic cone",
        "funnel",
        "pyramid"
      ],
      "tiers": {
        "1": "fagylalttölcsér|forgalmi bója|karácsonyfa|parti sapka|tölcsér|boszorkánykalap|vulkán",
        "2": "sátor|sárgarépa|gyufahegy|ceruzahegy|kürtőskalács|tortaforma|megafon",
        "3": "fenyőtoboz|süveg|táblahegy|szökőkút|tűsarkú|harangvirág|csigaház",
        "4": "tömjénkúp|jégcsap|sütőpapír tölcsér|nyomózsák|kagyló|széna|szalma",
        "5": "szélzsák|fúrófej|lövedék|rakéta orra|teafilter|cserép|csészepárna",
        "6": "piramis|tipi|wigwam|cukorsüveg|sajtszelet|krémes|kupola",
        "7": "hangszóró membrán|fényszóró|tájfun|tornádó|homokóra fele|metronóm|kúpkerék"
      },
      "aliases": {
        "bója": "forgalmi bója",
        "tölcsér": "fagylalttölcsér",
        "répa": "sárgarépa",
        "süveg": "boszorkánykalap"
      }
    },
    {
      "id": "krn_alt_ismert_gyorsettermi_szendvics_va",
      "group": "altalanos",
      "topicTag": "food",
      "style": "concrete",
      "prompt": "Ismert gyorséttermi szendvics vagy kedvenc fogás",
      "hint": "Pl. ikonikus burger, csirkefalat vagy wrap a nagy gyorsétteremláncokból",
      "person": false,
      "wikiHints": [
        "gyorsetterem",
        "szendvics",
        "big mac",
        "whopper",
        "mcdonalds",
        "kfc"
      ],
      "enWikiHints": [
        "fast food",
        "big mac",
        "whopper",
        "cheeseburger",
        "chicken nuggets"
      ],
      "tiers": {
        "1": "Big Mac|Whopper|Sajtburger|McChicken|Chicken McNuggets|Hot Dog|Sült krumpli",
        "2": "Big Tasty|Double Cheeseburger|Twister|Zinger|Filet-O-Fish|McRoyal|Quarter Pounder",
        "3": "McFlurry|Wrap|Grander|Long Chicken|Crispy Chicken|Csirkeszárny|Hagymakarika",
        "4": "Subway B.M.T.|Tuna Melt|Teriyaki Chicken|Double Whopper|Chicken Royale|Steakhouse|Big King",
        "5": "McCrispy|McToast|Hash Brown|McMuffin|Apple Pie|Hot Wings|Bites",
        "6": "Bacon King|Chili Cheese Nuggets|Rodeo Burger|Spicy Chicken|Qurrito|Boxmaster|Kentucky Gold",
        "7": "McRib|Double Big Mac|Chicken Selects|Popcorn Chicken|Mozzarella Sticks|Quesadilla|Taco"
      },
      "aliases": {
        "bigmac": "Big Mac",
        "nuggets": "Chicken McNuggets",
        "hasábburgonya": "Sült krumpli",
        "cheeseburger": "Sajtburger",
        "zinger burger": "Zinger"
      }
    },
    {
      "id": "krn_alt_oriasi_elo_allat_ami_egy_autonal",
      "group": "altalanos",
      "topicTag": "animal",
      "style": "creative",
      "prompt": "Óriási élő állat, ami egy autónál is nehezebb",
      "hint": "Pl. olyan szárazföldi vagy vízi óriás, ami 1,5-2 tonnánál is nehezebb",
      "person": false,
      "wikiHints": [
        "oriasi allat",
        "elefant",
        "balna",
        "vizilo",
        "orrszarvu",
        "zsiraf"
      ],
      "enWikiHints": [
        "heavy animal",
        "whale",
        "elephant",
        "hippo",
        "rhino"
      ],
      "tiers": {
        "1": "kék bálna|afrikai elefánt|ázsiai elefánt|víziló|fehér orrszarvú|zsiráf|kardszárnyú delfin",
        "2": "hosszúszárnyú bálna|ámbráscet|grönlandi bálna|fekete orrszarvú|indiai orrszarvú|rozmár|nagy fehér cápa",
        "3": "cetcápa|óriáscápa|elefántfóka|bölény|kafferbivaly|gaur|jak",
        "4": "közönséges barázdásbálna|szürke bálna|narvál|beluga|tengeri tehén|dugong|óriás ördögrája",
        "5": "sós vízi krokodil|nílusi krokodil|óriás polip|óriáskalmár|sztyeppei bölény|törpe víziló|bivaly",
        "6": "kodiak-medve|jegesmedve|ló|camponotus|tápiír|óriásvidra|manátusz",
        "7": "kardszárnyú|sima bálna|tengeri elefánt|szumátrai orrszarvú|szélesszájú orrszarvú|szürke fóka|óriás gőte"
      },
      "aliases": {
        "elefánt": "afrikai elefánt",
        "orka": "kardszárnyú delfin",
        "bálna": "kék bálna",
        "orrszarvú": "fehér orrszarvú"
      }
    },
    {
      "id": "krn_alt_etel_vagy_hozzavalo_amit_reszeln",
      "group": "altalanos",
      "topicTag": "kitchen",
      "style": "creative",
      "prompt": "Étel vagy hozzávaló, amit reszelni szoktak",
      "hint": "Pl. olyan alapanyag, amit sajtreszelőn vagy almareszelőn szoktál lereszelni",
      "person": false,
      "wikiHints": [
        "reszelni",
        "sajt",
        "alma",
        "repa",
        "citromhej",
        "konyha"
      ],
      "enWikiHints": [
        "grated food",
        "cheese",
        "apple",
        "carrot",
        "lemon zest",
        "nutmeg"
      ],
      "tiers": {
        "1": "sajt|alma|sárgarépa|krumpli|citromhéj|torma|káposzta",
        "2": "cukkini|tök|gyömbér|szerecsendió|fokhagyma|csokoládé|parmezán",
        "3": "narancshéj|limehéj|cékla|retek|zeller|uborka|hagyma",
        "4": "trappista|edami|gouda|cheddar|zsemlemorzsa|száraz kenyér|vajas tészta",
        "5": "birsalma|körte|szerecsendió-virág|fahéj|tonkabab|édesburgonya|paszternák",
        "6": "feketegyökér|fehérrépa|karalábé|vöröskáposzta|pecorino|emmentáli|főtt tojás",
        "7": "szárított kókusz|mák|dió|mandula|mogyoró|margarin|vaj"
      },
      "aliases": {
        "répa": "sárgarépa",
        "burgonya": "krumpli",
        "csoki": "csokoládé",
        "citrom": "citromhéj",
        "narancs": "narancshéj"
      }
    },
    {
      "id": "krn_alt_weboldal_vagy_app_ahol_ertekelni",
      "group": "altalanos",
      "topicTag": "tech",
      "style": "creative",
      "prompt": "Weboldal vagy app, ahol értékelni lehet helyeket vagy filmeket",
      "hint": "Pl. csillagos értékelős oldal, ahol véleményt írsz étteremről, hotelről vagy filmről",
      "person": false,
      "wikiHints": [
        "ertekeles",
        "velemeny",
        "imdb",
        "google maps",
        "tripadvisor",
        "letterboxd"
      ],
      "enWikiHints": [
        "review site",
        "imdb",
        "google maps",
        "tripadvisor",
        "letterboxd",
        "rotten tomatoes"
      ],
      "tiers": {
        "1": "Google Maps|IMDb|Tripadvisor|Rotten Tomatoes|Booking.com|Letterboxd|Facebook",
        "2": "Goodreads|Yelp|Metacritic|Moly.hu|MAFAB|Port.hu|Szallas.hu",
        "3": "Trivago|Airbnb|Trustpilot|Árukereső|Wolt|Foodora|Uber",
        "4": "Bolt|App Store|Google Play|Steam|Amazon|eBay|Foursquare",
        "5": "Filmweb|Kinopoisk|MyAnimeList|AniList|RateYourMusic|Discogs|Album of the Year",
        "6": "OpenTable|TheFork|Glassdoor|Indeed|LinkedIn|Reddit|Quora",
        "7": "Serializd|TV Time|Trakt|MUBI|Douban|SensCritique|AlloCiné"
      },
      "aliases": {
        "google": "Google Maps",
        "imdb.com": "IMDb",
        "rt": "Rotten Tomatoes",
        "moly": "Moly.hu",
        "port": "Port.hu",
        "play store": "Google Play"
      }
    },
    {
      "id": "krn_alt_egy_cipo_resze",
      "group": "altalanos",
      "topicTag": "clothes",
      "style": "concrete",
      "prompt": "Egy cipő része",
      "hint": "Pl. a cipő bármelyik alkatrésze a talptól a fűzőig",
      "person": false,
      "wikiHints": [
        "cipo",
        "ciporesz",
        "talp",
        "fuzo",
        "sarok",
        "nyelv"
      ],
      "enWikiHints": [
        "shoe part",
        "sole",
        "shoelace",
        "heel",
        "tongue",
        "insole"
      ],
      "tiers": {
        "1": "talp|cipőfűző|sarok|nyelv|orr|talpbetét|bélés",
        "2": "felsőrész|sarokemelő|fűzőlyuk|tépőzár|cipzár|szár|külső talp",
        "3": "középtalp|sarokkéreg|varrás|logó|perem|sarkantyú|stopli",
        "4": "tűsarok|platform|csat|pánt|gumi|bőr|fémfűzőlyuk",
        "5": "fűzővég|acélbetét|sarokpárna|légpárna|memóriahabos talpbetét|bokaízület-támasz",
        "6": "talpfutó|bordázat|fűzőbújtató|orrburkolat|húzófül|sarokgumi|fémcsat",
        "7": "sarokvas|szteppvas|bőrtalp|varrott szegély|talpív|szellőzőlyuk|gélpárna"
      },
      "aliases": {
        "fűző": "cipőfűző",
        "betét": "talpbetét",
        "cipőorr": "orr",
        "ringli": "fűzőlyuk"
      }
    },
    {
      "id": "krn_alt_elegans_ruhadarab_eskuvore_vagy",
      "group": "altalanos",
      "topicTag": "clothes",
      "style": "creative",
      "prompt": "Elegáns ruhadarab esküvőre vagy bálra",
      "hint": "Pl. ünnepi viselet vagy kiegészítő, amit kiöltözéskor veszel fel",
      "person": false,
      "wikiHints": [
        "elegans ruha",
        "eskuvo",
        "bal",
        "oltony",
        "estelyi",
        "nyakkendo"
      ],
      "enWikiHints": [
        "formal wear",
        "suit",
        "tuxedo",
        "gown",
        "tie",
        "bowtie"
      ],
      "tiers": {
        "1": "öltöny|estélyi ruha|szmoking|ing|nyakkendő|csokornyakkendő|zakó",
        "2": "kosztüm|koktélruha|blúz|szoknya|mellény|bőrcipő|magassarkú",
        "3": "frakk|menyasszonyi ruha|koszorúslányruha|szaténruha|overál|stóla|díszzsebkendő",
        "4": "selyemsál|mandzsettagomb|tűsarkú|borítéktáska|fátyol|kesztyű|övtáska",
        "5": "zabot|zsakett|nadrágkosztüm|maxiruha|midiruha|csipkeruha|gyöngysor",
        "6": "szmokinging|öltönynadrág|élre vasalt nadrág|bőrszíj|lakkcipő|balerinacipő|tűzős nyakkendő",
        "7": "spencer|báli kesztyű|pelerin|tiara|fejdísz|selyemöv|francia mandzsetta"
      },
      "aliases": {
        "estélyi": "estélyi ruha",
        "csokornyakkendo": "csokornyakkendő",
        "menyasszonyi": "menyasszonyi ruha",
        "tűsarkú": "magassarkú"
      }
    },
    {
      "id": "krn_alt_platform_ahol_zenet_hallgatsz",
      "group": "altalanos",
      "topicTag": "music",
      "style": "concrete",
      "prompt": "Platform, ahol zenét hallgatsz",
      "hint": "Pl. streaming oldal, zenei app vagy közösségi platform",
      "person": false,
      "wikiHints": [
        "zene",
        "streaming",
        "spotify",
        "youtube music",
        "apple music",
        "deezer"
      ],
      "enWikiHints": [
        "music streaming",
        "spotify",
        "apple music",
        "youtube music",
        "soundcloud"
      ],
      "tiers": {
        "1": "Spotify|YouTube Music|Apple Music|YouTube|SoundCloud|Deezer|Tidal",
        "2": "Amazon Music|Shazam|TikTok|Bandcamp|Pandora|Qobuz|TuneIn",
        "3": "Mixcloud|Audacy|iHeartRadio|Last.fm|Napster|Audiomack|Boomplay",
        "4": "JioSaavn|Gaana|Anghami|VK Music|Yandex Music|QQ Music|NetEase Cloud Music",
        "5": "Plex|VLC|Winamp|foobar2000|Poweramp|AIMP|Roon",
        "6": "Radio.hu|Sláger FM|Rádió 1|Petőfi Rádió|Spotify Kids|Podcast Addict|Pocket Casts",
        "7": "Idagio|Primephonic|Stage+|Medici.tv|Fip|SomaFM|NTS Radio"
      },
      "aliases": {
        "yt music": "YouTube Music",
        "yt": "YouTube",
        "apple": "Apple Music",
        "sc": "SoundCloud"
      }
    },
    {
      "id": "krn_alt_minta_vagy_print_egy_ruhan",
      "group": "altalanos",
      "topicTag": "clothes",
      "style": "concrete",
      "prompt": "Minta vagy print egy ruhán",
      "hint": "Pl. csíkos, pöttyös, virágos vagy egyéb divatminta",
      "person": false,
      "wikiHints": [
        "minta",
        "ruha",
        "csikos",
        "pottyos",
        "kockas",
        "viragos"
      ],
      "enWikiHints": [
        "fabric pattern",
        "stripes",
        "polka dot",
        "plaid",
        "floral"
      ],
      "tiers": {
        "1": "csíkos|pöttyös|kockás|virágos|leopárdmintás|terepmintás|egyszínű",
        "2": "zebramintás|kígyómintás|tyúklábmintás|paisley|batikolt|halszálkamintás|absztrakt",
        "3": "geometrikus|skótkockás|szívecskés|csillagos|feliratos|grafikás|hímzett",
        "4": "cikkcakkos|chevron|rombuszos|argyle|pepita|bőrhatású|csipkés",
        "5": "ombre|színátmenetes|trópusi|pálmaleveles|állatmintás|karikás|hullámos",
        "6": "báránymintás|tigriscsíkos|zsiráfmintás|márványmintás|népi motívumos|kalocsai|matyó",
        "7": "toile|ikat|tartán|gingham|damaszt|brokát|moiré"
      },
      "aliases": {
        "kocka": "kockás",
        "csík": "csíkos",
        "pötty": "pöttyös",
        "kamuflázs": "terepmintás",
        "tie-dye": "batikolt"
      }
    },
    {
      "id": "krn_alt_apple_kutyu_vagy_szolgaltatas",
      "group": "altalanos",
      "topicTag": "tech",
      "style": "concrete",
      "prompt": "Apple-kütyü vagy -szolgáltatás",
      "hint": "Pl. iPhone, MacBook, iPad vagy az Apple ökoszisztéma bármelyik része",
      "person": false,
      "wikiHints": [
        "apple",
        "iphone",
        "ipad",
        "macbook",
        "airpods",
        "icloud"
      ],
      "enWikiHints": [
        "apple product",
        "iphone",
        "macbook",
        "ipad",
        "airpods",
        "icloud"
      ],
      "tiers": {
        "1": "iPhone|iPad|MacBook|Apple Watch|AirPods|iMac|iCloud",
        "2": "Apple Music|Apple TV|Apple Pay|MacBook Pro|MacBook Air|AirTag|Apple Pencil",
        "3": "Mac mini|Mac Studio|HomePod|FaceTime|iMessage|App Store|Safari",
        "4": "iPod|Mac Pro|AirPods Pro|AirPods Max|Apple Vision Pro|Apple Arcade|Apple Fitness+",
        "5": "Find My|AirDrop|CarPlay|Siri|Apple News|Apple Books|Apple Care",
        "6": "Magic Mouse|Magic Keyboard|MagSafe|Thunderbolt Display|Studio Display|Apple Card|GarageBand",
        "7": "iMovie|Final Cut Pro|Logic Pro|Keynote|Pages|Numbers|Time Machine"
      },
      "aliases": {
        "iphone": "iPhone",
        "mac": "MacBook",
        "watch": "Apple Watch",
        "pencil": "Apple Pencil",
        "vision pro": "Apple Vision Pro"
      }
    },
    {
      "id": "krn_alt_lapos_kenyer_vagy_palacsintafele",
      "group": "altalanos",
      "topicTag": "food",
      "style": "creative",
      "prompt": "Lapos kenyér vagy palacsintaféle a világkonyhából",
      "hint": "Pl. tortilla, naan, pita, crêpe vagy más lapos tésztaétel",
      "person": false,
      "wikiHints": [
        "lapos kenyer",
        "tortilla",
        "naan",
        "pita",
        "palacsinta",
        "vilagkonyha"
      ],
      "enWikiHints": [
        "flatbread",
        "tortilla",
        "naan",
        "pita",
        "crepe",
        "pancake"
      ],
      "tiers": {
        "1": "tortilla|pita|naan|palacsinta|lángos|pizza|amerikai palacsinta",
        "2": "crêpe|lavash|focaccia|chapati|roti|dosa|blini",
        "3": "arepa|pupusa|injera|paratha|khachapuri|lepény|tócsni",
        "4": "flammkuchen|ciabatta|matzo|gözleme|yufka|banitsa|burek",
        "5": "okonomiyaki|scallion pancake|bing|pajeon|uttapam|appam|krep",
        "6": "lefse|flatbrød|bannock|frybread|sopaipilla|tostada|quesadilla",
        "7": "bazlama|pide|lahmacun|manakish|markook|taboon|injera kenyer"
      },
      "aliases": {
        "crepe": "crêpe",
        "hacsapuri": "khachapuri",
        "macesz": "matzo",
        "amerikai": "amerikai palacsinta"
      }
    },
    {
      "id": "krn_alt_a_gyuruk_ura_egyik_szereploje",
      "group": "altalanos",
      "topicTag": "film",
      "style": "concrete",
      "prompt": "A Gyűrűk Ura egyik szereplője",
      "hint": "Pl. hobbit, varázsló, tünde, törp vagy gonosz lény Középföldéről",
      "person": false,
      "wikiHints": [
        "gyuruk ura",
        "frodo",
        "gandalf",
        "aragorn",
        "legolas",
        "gollam"
      ],
      "enWikiHints": [
        "lord of the rings",
        "frodo",
        "gandalf",
        "aragorn",
        "legolas",
        "gollum"
      ],
      "tiers": {
        "1": "Frodó|Gandalf|Aragorn|Legolas|Gimli|Gollam|Samu",
        "2": "Szauron|Szarumán|Boromir|Trufa|Pippin|Galadriel|Elrond",
        "3": "Arwen|Éowyn|Faramir|Théoden|Denethor|Bilbó|Éomer",
        "4": "Szilszakáll|Smaug|Nazgûl|Boszorkánykirály|Kígyónyelv|Celeborn|Haldir",
        "5": "Tom Bombadil|Glorfindel|Círdan|Radagast|Beorn|Thranduil|Thorin",
        "6": "Bard|Tauriel|Kili|Fili|Balin|Dwalin|Óin",
        "7": "Gloin|Bifur|Bofur|Bombur|Ori|Dori|Nori|Gríma"
      },
      "aliases": {
        "gollum": "Gollam",
        "sauron": "Szauron",
        "saruman": "Szarumán",
        "frodó zsákos": "Frodó",
        "sam": "Samu"
      }
    },
    {
      "id": "krn_alt_frizura_vagy_hajviselet",
      "group": "altalanos",
      "topicTag": "clothes",
      "style": "concrete",
      "prompt": "Frizura vagy hajviselet",
      "hint": "Pl. rövid, hosszú, fonott vagy felnyírt hajstílus",
      "person": false,
      "wikiHints": [
        "frizura",
        "hajviselet",
        "copf",
        "konty",
        "bob",
        "fonas"
      ],
      "enWikiHints": [
        "hairstyle",
        "ponytail",
        "bun",
        "bob cut",
        "braid",
        "fade"
      ],
      "tiers": {
        "1": "lófarok|konty|bob|fonat|raszta|frufru|kopasz",
        "2": "parkettafonás|afro|taréj|felnyírt|dauerolt|hullámos|egyenes",
        "3": "pixie|mullet|undercut|fade|pompadour|tüsi|félhosszú",
        "4": "francia fonás|holland fonás|halszálkafonás|balerina konty|messy bun|göndör|tupírozott",
        "5": "boxer braids|cornrows|dreadlocks|slick back|side part|middle part|curtain bangs",
        "6": "shag|wolf cut|buzz cut|crew cut|quiff|man bun|top knot",
        "7": "victory rolls|beehive|chignon|finger waves|mullet fade|taper fade|liberty spikes"
      },
      "aliases": {
        "copf": "lófarok",
        "rasztahaj": "raszta",
        "dauer": "dauerolt",
        "bubi": "bob"
      }
    },
    {
      "id": "krn_alt_salatatipus",
      "group": "altalanos",
      "topicTag": "food",
      "style": "concrete",
      "prompt": "Salátatípus",
      "hint": "Pl. friss zöldség-, tészta- vagy majonézes saláta",
      "person": false,
      "wikiHints": [
        "salata",
        "cezar",
        "gorog",
        "francia",
        "caprese",
        "coleslaw"
      ],
      "enWikiHints": [
        "salad",
        "caesar salad",
        "greek salad",
        "caprese",
        "coleslaw"
      ],
      "tiers": {
        "1": "cézársaláta|görög saláta|franciasaláta|káposztasaláta|uborkasaláta|paradicsomsaláta|krumplisaláta",
        "2": "caprese|coleslaw|tonhalsaláta|tésztasaláta|gyümölcssaláta|cékla saláta|jégsaláta",
        "3": "waldorf|nicoise|tabbouleh|fattoush|orosz saláta|tojássaláta|csirkesaláta",
        "4": "kukoricasaláta|babasaláta|lencsesaláta|quinoasaláta|kuszkuszsaláta|rukkola saláta|spenótsaláta",
        "5": "sopszka|bulgursaláta|avokádósaláta|lazacsaláta|ráksaláta|padlizsánsaláta|paprikasaláta",
        "6": "olivier|cobb|chef saláta|ambrosia|wakame|kimchi|fűszeres répasaláta",
        "7": "panzanella|salade lyonnaise|larb|som tam|goma-ae|sunomono|vinegret"
      },
      "aliases": {
        "cézár": "cézársaláta",
        "görög": "görög saláta",
        "francia": "franciasaláta",
        "káposzta": "káposztasaláta",
        "uborka": "uborkasaláta"
      }
    },
    {
      "id": "krn_alt_nintendo_jateksorozat",
      "group": "altalanos",
      "topicTag": "game",
      "style": "concrete",
      "prompt": "Nintendo-játéksorozat",
      "hint": "Pl. klasszikus vagy modern Nintendo franchise a Mario-tól a Zeldáig",
      "person": false,
      "wikiHints": [
        "nintendo",
        "jateksorozat",
        "mario",
        "zelda",
        "pokemon",
        "animal crossing"
      ],
      "enWikiHints": [
        "nintendo franchise",
        "mario",
        "zelda",
        "pokemon",
        "metroid",
        "kirby"
      ],
      "tiers": {
        "1": "Super Mario|The Legend of Zelda|Pokémon|Mario Kart|Animal Crossing|Super Smash Bros.|Kirby",
        "2": "Donkey Kong|Metroid|Splatoon|Fire Emblem|Luigi's Mansion|Pikmin|Yoshi's Island",
        "3": "Mario Party|Star Fox|F-Zero|Xenoblade Chronicles|EarthBound|WarioWare|Nintendogs",
        "4": "Wii Sports|Brain Age|Advance Wars|Golden Sun|Kid Icarus|Punch-Out!!|Ring Fit Adventure",
        "5": "Paper Mario|Mario & Luigi|Mario Tennis|Mario Golf|Paperboy|Rhythm Heaven|ARMS",
        "6": "Professor Layton|Bayonetta|Astral Chain|Fatal Frame|Chibi-Robo!|Custom Robo|Excitebike",
        "7": "Pilotwings|Ice Climber|Duck Hunt|Balloon Fight|Mother|Sin and Punishment|Famicom Detective Club"
      },
      "aliases": {
        "zelda": "The Legend of Zelda",
        "pokemon": "Pokémon",
        "smash": "Super Smash Bros.",
        "mario": "Super Mario"
      }
    },
    {
      "id": "krn_alt_edzotermi_gyakorlat",
      "group": "altalanos",
      "topicTag": "sport",
      "style": "concrete",
      "prompt": "Edzőtermi gyakorlat",
      "hint": "Pl. súlyzós, gépes vagy saját testsúlyos gyakorlat konditeremből",
      "person": false,
      "wikiHints": [
        "edzoterem",
        "gyakorlat",
        "fekvenyomas",
        "guggolas",
        "felhuzas",
        "huzodzkodas"
      ],
      "enWikiHints": [
        "gym exercise",
        "bench press",
        "squat",
        "deadlift",
        "pull-up",
        "plank"
      ],
      "tiers": {
        "1": "fekvenyomás|guggolás|felhúzás|húzódzkodás|fekvőtámasz|felülés|plank",
        "2": "bicepsz hajlítás|tricepsz nyújtás|vállból nyomás|kitörés|evezés|tolódzkodás|lábtolás",
        "3": "oldalemelés|tárogatás|lehúzás|vádliemelés|hip thrust|hasprés|russian twist",
        "4": "elölemelés|arnold nyomás|kalapács bicepsz|koponyatörés|bolgár guggolás|sumo felhúzás|román felhúzás",
        "5": "face pull|shrug|farmer séta|burpee|jumping jack|mountain climber|lábemelés",
        "6": "kábeles keresztezés|predikátor pad|scott pad|térdhajlítás|combközelítés|combtávolítás|hiperhajlítás",
        "7": "clean and jerk|snatch|turkish get-up|muscle up|pistol squat|dragon flag|zercher guggolás"
      },
      "aliases": {
        "deadlift": "felhúzás",
        "squat": "guggolás",
        "bench": "fekvenyomás",
        "pushup": "fekvőtámasz",
        "pullup": "húzódzkodás"
      }
    },
    {
      "id": "krn_alt_reggelizopehely_marka",
      "group": "altalanos",
      "topicTag": "brand",
      "style": "concrete",
      "prompt": "Reggelizőpehely-márka",
      "hint": "Pl. olyan gabonapehely vagy müzli, amit reggelire tejjel eszel",
      "person": false,
      "wikiHints": [
        "reggelizopehely",
        "gabonapehely",
        "nesquik",
        "chocapic",
        "kelloggs",
        "corn flakes"
      ],
      "enWikiHints": [
        "cereal brand",
        "kelloggs",
        "nestle",
        "nesquik",
        "cheerios",
        "corn flakes"
      ],
      "tiers": {
        "1": "Nesquik|Chocapic|Cini Minis|Corn Flakes|Cheerios|Kellogg's|Fitness",
        "2": "Lion|Cookie Crisp|Frosties|Coco Pops|Froot Loops|Müsli|Weetabix",
        "3": "Honey Pops|Choco Shells|Special K|Rice Krispies|Lucky Charms|Cinnamon Toast Crunch|Frosted Flakes",
        "4": "Cerbona|Sante|Lizi|Dobra|All-Bran|Trix|Cocoa Puffs",
        "5": "Reese's Puffs|Cap'n Crunch|Fruity Pebbles|Cocoa Pebbles|Apple Jacks|Grape-Nuts|Life",
        "6": "Kashi|Nature's Path|Quaker|Raisin Bran|Chex|Honey Bunches of Oats|Golden Grahams",
        "7": "Kornelius|Miel Pops|Krab|Shreddies|Alpen|Dorset Cereals|Jordans"
      },
      "aliases": {
        "kelloggs": "Kellogg's",
        "cini": "Cini Minis",
        "cornflakes": "Corn Flakes",
        "coco pops": "Coco Pops"
      }
    },
    {
      "id": "krn_alt_valami_amit_kinyitsz_amikor_haza",
      "group": "altalanos",
      "topicTag": "home",
      "style": "creative",
      "prompt": "Valami, amit kinyitsz, amikor hazaérsz",
      "hint": "Pl. ajtó, ablak, hűtő vagy csomag, amit az elsők között nyitsz ki otthon",
      "person": false,
      "wikiHints": [
        "hazaerni",
        "kinyitni",
        "ajto",
        "huto",
        "ablak",
        "taska"
      ],
      "enWikiHints": [
        "open at home",
        "door",
        "fridge",
        "window",
        "bag",
        "mail"
      ],
      "tiers": {
        "1": "bejárati ajtó|hűtő|ablak|táska|postaláda|kapu|szekrény",
        "2": "sörösüveg|csap|laptop|könyv|csomag|levél|ajtó",
        "3": "zár|konyhaszekrény|fiók|borosüveg|tévé|fürdőszobaajtó|ruhásszekrény",
        "4": "erkélyajtó|garázskapu|fagyasztó|sütő|mikró|mosógép|bőrönd",
        "5": "cipősdoboz|gyógyszeres doboz|uzsonnás doboz|kávéscsésze|üzenet|e-mail|kakaó",
        "6": "pénztárca|esernyő|redőny|reluxa|zsaluzia|villanykapcsoló|teraszajtó",
        "7": "spájz|padlásajtó|pinceajtó|kuka|sminkes táska|boríték|naptár"
      },
      "aliases": {
        "bejárati": "bejárati ajtó",
        "hűtőszekrény": "hűtő",
        "bor": "borosüveg",
        "sör": "sörösüveg"
      }
    },
    {
      "id": "krn_alt_valami_amit_telen_soznak_szornak",
      "group": "altalanos",
      "topicTag": "nature",
      "style": "creative",
      "prompt": "Valami, amit télen sóznak, szórnak vagy lapátolnak",
      "hint": "Pl. olyan felület vagy anyag, amivel télen a csúszás és a hó ellen küzdesz",
      "person": false,
      "wikiHints": [
        "tel",
        "ho",
        "jeg",
        "sozas",
        "lapatolas",
        "jarda"
      ],
      "enWikiHints": [
        "winter",
        "snow",
        "ice",
        "road salt",
        "shovel",
        "sidewalk"
      ],
      "tiers": {
        "1": "hó|jég|járda|út|lépcső|kocsibeálló|parkoló",
        "2": "sózott út|aszfalt|udvar|autóút|terasz|bejárat|kocsibejáró",
        "3": "kő|sóder|homok|hamu|murva|kavics|fűrészpor",
        "4": "hókupac|latyak|zúzmara|sarkantyú|hid|felüljáró|buszmegálló",
        "5": "bicikliút|gyalogátkelő|zebra|garázsfeljáró|kerti út|tér|sétány",
        "6": "kőlap|térkő|beton|macskakő|műjégpálya|iskolaudvar|kapualj",
        "7": "kocsi alja|tető|párkány|eresz|szállítórakomány|sótartó|sószóró"
      },
      "aliases": {
        "járda": "járda",
        "beálló": "kocsibeálló",
        "felhajtó": "garázsfeljáró",
        "úttest": "út"
      }
    },
    {
      "id": "krn_alt_dolog_ami_ragados_vagy_maszatol",
      "group": "altalanos",
      "topicTag": "home",
      "style": "creative",
      "prompt": "Dolog, ami ragadós vagy maszatol",
      "hint": "Pl. méz, ragasztó, lekvár vagy bármi, ami a kezedhez tapad és foltot hagy",
      "person": false,
      "wikiHints": [
        "ragados",
        "maszatol",
        "mez",
        "ragaszto",
        "lekvar",
        "festek"
      ],
      "enWikiHints": [
        "sticky",
        "messy",
        "honey",
        "glue",
        "jam",
        "paint"
      ],
      "tiers": {
        "1": "méz|ragasztó|lekvár|csokoládé|festék|kakaópor|fagylalt",
        "2": "ketchup|majonéz|mustár|szirup|rágógumi|cellux|szigetelőszalag",
        "3": "gyurma|slime|vaj|olaj|zsír|szappan|sár",
        "4": "paradicsomszósz|olvasztott sajt|mogyoróvaj|nutella|karamell|krém|lakk",
        "5": "gyanta|szurok|aszfalt|kátrány|hajzselé|hajlakk|ajakfény",
        "6": "ragtapasz|címke|matrica|tintapaca|töltőtoll|zsírkréta|szénpor",
        "7": "pókháló|bogáncs|ragacsos fű|nedves cukor|érett banán|tésztamaradék|májkrém"
      },
      "aliases": {
        "csoki": "csokoládé",
        "rágó": "rágógumi",
        "szigszalag": "szigetelőszalag",
        "fagyi": "fagylalt"
      }
    },
    {
      "id": "krn_alt_dolog_amire_az_idojaras_jelentes",
      "group": "altalanos",
      "topicTag": "nature",
      "style": "creative",
      "prompt": "Dolog, amire az időjárás-jelentés figyelmeztet",
      "hint": "Pl. vihar, fagy, kánikula vagy veszélyes csapadék",
      "person": false,
      "wikiHints": [
        "idojaras",
        "figyelmeztetes",
        "vihar",
        "fagy",
        "hoseg",
        "riaszto",
        "csapadek"
      ],
      "enWikiHints": [
        "weather warning",
        "storm",
        "heatwave",
        "frost",
        "meteorology"
      ],
      "tiers": {
        "1": "Vihar|Zivatar|Hőség|Fagy|Erős szél|Jégeső|Ónos eső|Köd",
        "2": "Havazás|Hófúvás|Felhőszakadás|Villámlás|UV-sugárzás|Hidegfront|Melegfront|Kánikula",
        "3": "Széllökés|Árvíz|Aszály|Szárazság|Csúszós út|Látótávolság csökkenése|Dörgés|Szélvihar",
        "4": "Tornádó|Ciklon|Hurrikán|Homokvihar|Hőriadó|Szélcsend|Szárazvihar|Légnyomásváltozás",
        "5": "Pollenkoncentráció|Szmog|Zúzmara|Harmat|Dér|Olvadás|Fagyveszély|Jégzajlás",
        "6": "Sarki fény|Trópusi vihar|Tájfun|Monszun|Villámárvíz|Jégpáncél|Hőhullám|Hideghullám",
        "7": "Szaharai por|Magas páratartalom|Fronthatás|Szélirányváltozás|Fúvás|Szitálás|Zápor"
      },
      "aliases": {
        "kanikula": "Kánikula",
        "uv": "UV-sugárzás",
        "onos eso": "Ónos eső",
        "jegeso": "Jégeső",
        "horiado": "Hőriadó",
        "pollen": "Pollenkoncentráció"
      }
    },
    {
      "id": "krn_alt_gyumolcs_aminek_szoros_erdes_vag",
      "group": "altalanos",
      "topicTag": "food",
      "style": "creative",
      "prompt": "Gyümölcs, aminek szőrös, érdes vagy szúrós a héja",
      "hint": "Pl. kivi, őszibarack, ananász vagy tüskés egzotikus gyümölcs",
      "person": false,
      "wikiHints": [
        "gyumolcs",
        "heja",
        "szoros",
        "szuros",
        "erdes",
        "egzotikus",
        "noveny"
      ],
      "enWikiHints": [
        "fruit",
        "kiwi",
        "peach",
        "pineapple",
        "rambutan",
        "durian"
      ],
      "tiers": {
        "1": "Kivi|Őszibarack|Ananász|Kókuszdió|Sárgabarack|Málna",
        "2": "Licsi|Szeder|Egres|Birsalma|Sárkánygyümölcs|Gesztenye",
        "3": "Rambután|Durián|Kaktuszfüge|Gránátalma|Füge|Mandula",
        "4": "Naspolya|Birs|Csipkebogyó|Eper|Jackfruit|Kenyérgyümölcs",
        "5": "Kiwano|Soursop|Szúrszop|Cserimója|Csillaggyümölcs|Brazildió",
        "6": "Tamarindusz|Kakaógyümölcs|Kókusz|Földicseresznye|Szúrós szeder|Szamóca",
        "7": "Pitaja|Pekan|Bársonybarack|Csicsóka|Mogyoró|Dió"
      },
      "aliases": {
        "barack": "Őszibarack",
        "kokusz": "Kókuszdió",
        "birs": "Birsalma",
        "dragonfruit": "Sárkánygyümölcs",
        "durian": "Durián"
      }
    },
    {
      "id": "krn_alt_allat_ami_nagyobb_vagy_nehezebb",
      "group": "altalanos",
      "topicTag": "animal",
      "style": "creative",
      "prompt": "Állat, ami nagyobb vagy nehezebb egy embernél",
      "hint": "Pl. elefánt, medve, ló, bálna vagy nagyobb patás állat",
      "person": false,
      "wikiHints": [
        "allat",
        "nagy",
        "nehez",
        "emlos",
        "vadallat",
        "hazallat"
      ],
      "enWikiHints": [
        "large animal",
        "elephant",
        "whale",
        "bear",
        "giraffe",
        "hippo"
      ],
      "tiers": {
        "1": "Elefánt|Zsiráf|Víziló|Orrszarvú|Bálna|Kék bálna|Ló|Tehén",
        "2": "Medve|Jegesmedve|Grizzli|Oroszlán|Tigris|Gorilla|Teve|Bivaly",
        "3": "Bölény|Jávorszarvas|Szarvas|Krokodil|Aligátor|Cápák|Nagy fehér cápa|Kardszárnyú delfin",
        "4": "Rozmár|Elefántfóka|Delfin|Strucc|Vaddisznó|Sertés|Ökör|Szamár",
        "5": "Láma|Alpaka|Jak|Zebra|Gnú|Antilop|Jaguár|Puma",
        "6": "Szibériai tigris|Barnamedve|Hosszúszárnyú bálna|Bálnacápa|Óriás teknős|Komodói varánusz|Anakonda",
        "7": "Tapír|Varacskos disznó|Kaszás|Okapi|Szarvasmarha|Kudu|Bongo|Fóka"
      },
      "aliases": {
        "kek balna": "Kék bálna",
        "rino": "Orrszarvú",
        "krokodil": "Krokodil",
        "feher capa": "Nagy fehér cápa",
        "orka": "Kardszárnyú delfin",
        "marha": "Szarvasmarha"
      }
    },
    {
      "id": "krn_alt_dolog_amit_gyufaval_vagy_ongyujt",
      "group": "altalanos",
      "topicTag": "home",
      "style": "creative",
      "prompt": "Dolog, amit gyufával vagy öngyújtóval gyújtunk meg",
      "hint": "Pl. gyertya, tábortűz, gáztűzhely vagy füstölő",
      "person": false,
      "wikiHints": [
        "gyufa",
        "ongyujto",
        "tuz",
        "gyertya",
        "tabortuz",
        "lang"
      ],
      "enWikiHints": [
        "match",
        "lighter",
        "fire",
        "candle",
        "campfire",
        "flame"
      ],
      "tiers": {
        "1": "Gyertya|Tábortűz|Gáztűzhely|Cigaretta|Szivar|Tűzijáték|Csillagszóró|Fáklya",
        "2": "Kandalló|Cserépkályha|Bográcstűz|Grill|Szalonnasütő|Füstölő|Közepes mécses|Mécses",
        "3": "Születésnapi gyertya|Pipa|Vízpipa|Gyújtós|Papír|Száraz gally|Széna|Petárda",
        "4": "Bunsen-égő|Szeszégő|Olajlámpa|Viharlámpa|Petroleummécses|Száraz levelek|Kéményseprő gyufa",
        "5": "Zúzott gyanta|Faszén|Szurok|Brikett|Tőzeg|Kocsonyás alkohol|Főzőalkohol",
        "6": "Gyújtóbomba|Kanóc|Kóc|Szalmaszál|Gyújtóskocka|Kályha|Tűzhely",
        "7": "Zsebmelegítő|Gázlámpa|Karbidlámpa|Üst|Kemence|Zsíros papír|Fűrészpor"
      },
      "aliases": {
        "cigi": "Cigaretta",
        "tuzhely": "Gáztűzhely",
        "mecses": "Mécses",
        "bunsen": "Bunsen-égő",
        "gyujtos": "Gyújtós"
      }
    },
    {
      "id": "krn_alt_atlatszo_szintelen_ital",
      "group": "altalanos",
      "topicTag": "drink",
      "style": "creative",
      "prompt": "Átlátszó, színtelen ital",
      "hint": "Pl. víz, ásványvíz, vodka, gin vagy átlátszó üdítő",
      "person": false,
      "wikiHints": [
        "ital",
        "atlatszo",
        "szintelen",
        "viz",
        "alkohol",
        "udito"
      ],
      "enWikiHints": [
        "clear drink",
        "water",
        "vodka",
        "gin",
        "sprite",
        "tonic"
      ],
      "tiers": {
        "1": "Víz|Ásványvíz|Szódavíz|Vodka|Gin|Sprite|7Up|Tequila",
        "2": "Tonik|Pálinka|Fehér rum|Fehérbor|Pezsgő|Sake|Csapvíz|Forrásvíz",
        "3": "Ouzo|Grappa|Soju|Kókuszvíz|Citromos víz|Mentás víz|Ginseng víz|Szénsavas víz",
        "4": "Sambuca|Schnapps|Aquavit|Bálinka|Szilvapálinka|Barackpálinka|Körtepálinka|Almapálinka",
        "5": "Mezcal|Cachaça|Pisco|Baijiu|Kukoricapálinka|Gyömbérsör|Almdudler|Tiszta szesz",
        "6": "Szűrt víz|Desztillált víz|Ízesített víz|Szénsavmentes víz|Rozmaringos víz|Uborkás víz|Tonic water",
        "7": "Szeszesital|Ánizspálinka|Búzapálinka|Rákija|Slivovitz|Arak|Raki"
      },
      "aliases": {
        "szoda": "Szódavíz",
        "viz": "Víz",
        "asvany": "Ásványvíz",
        "szilva": "Szilvapálinka",
        "tonic": "Tonik"
      }
    },
    {
      "id": "krn_alt_etel_amit_eves_elott_meg_kell_to",
      "group": "altalanos",
      "topicTag": "food",
      "style": "creative",
      "prompt": "Étel, amit evés előtt meg kell törni vagy pucolni",
      "hint": "Pl. dió, banán, narancs, tojás vagy kagyló",
      "person": false,
      "wikiHints": [
        "etel",
        "pucolas",
        "torles",
        "hej",
        "gyumolcs",
        "dio",
        "tojas"
      ],
      "enWikiHints": [
        "peel",
        "crack",
        "shell",
        "food",
        "nut",
        "egg"
      ],
      "tiers": {
        "1": "Banán|Narancs|Mandarin|Dió|Főtt tojás|Földimogyoró|Gesztenye|Fokhagyma",
        "2": "Mogyoró|Pisztácia|Mandula|Kókuszdió|Kivi|Ananász|Gránátalma|Vöröshagyma",
        "3": "Garnélarák|Rák|Kagyló|Osztriga|Homár|Szotyi|Tökmag|Pompelo",
        "4": "Pomelo|Avokádó|Mangó|Krumpli|Répa|Zeller|Kukorica|Articsóka",
        "5": "Licsi|Brazildió|Pekándió|Makadámiadió|Fenyőmag|Szúrós kaktusz|Dinnye|Görögdinnye",
        "6": "Sárgadinnye|Sárkánygyümölcs|Tök|Cukkini|Uborka|Alma|Körte|Őszibarack",
        "7": "Rambután|Mangosztán|Tamarindusz|Kesudió|Csigák|Tengeri sün|Tengeri csiga"
      },
      "aliases": {
        "tojas": "Főtt tojás",
        "mogyoro": "Földimogyoró",
        "kokusz": "Kókuszdió",
        "hagyma": "Vöröshagyma",
        "garnela": "Garnélarák"
      }
    },
    {
      "id": "krn_alt_fotoszerkeszto_alkalmazas",
      "group": "altalanos",
      "topicTag": "tech",
      "style": "concrete",
      "prompt": "Fotószerkesztő alkalmazás",
      "hint": "Pl. Photoshop, Lightroom, Canva vagy mobilos képszerkesztő",
      "person": false,
      "wikiHints": [
        "fotoszerkeszto",
        "alkalmazas",
        "program",
        "kep",
        "grafika",
        "app"
      ],
      "enWikiHints": [
        "photo editor",
        "image editing",
        "software",
        "app",
        "photoshop"
      ],
      "tiers": {
        "1": "Photoshop|Lightroom|Canva|GIMP|Snapseed|Picsart|VSCO|Instagram",
        "2": "Facetune|Adobe Express|Paint|Paint.NET|Pixlr|Photopea|CapCut|Meitu",
        "3": "Polarr|Remini|Afterlight|Bazaart|Fotor|BeFunky|Picasa|Google Fotók",
        "4": "Affinity Photo|Capture One|CorelDRAW|Krita|Darktable|RawTherapee|Pixelmator|Photoscape",
        "5": "PhotoDirector|AirBrush|YouCam Perfect|BeautyPlus|Lensa|Prisma|PicCollage|InShot",
        "6": "Luminar|DxO PhotoLab|Skylum|ON1 Photo RAW|ACDsee|IrfanView|FastStone|Zoner",
        "7": "Procreate|MediBang|FireAlpaca|PaintShop Pro|ArtRage|Pinta|MyPaint"
      },
      "aliases": {
        "ps": "Photoshop",
        "lr": "Lightroom",
        "ig": "Instagram",
        "google photos": "Google Fotók",
        "paintnet": "Paint.NET"
      }
    },
    {
      "id": "krn_alt_szallodalanc",
      "group": "altalanos",
      "topicTag": "travel",
      "style": "concrete",
      "prompt": "Szállodalánc",
      "hint": "Pl. Hilton, Marriott, Ibis vagy hazai szállodamárka",
      "person": false,
      "wikiHints": [
        "szalloda",
        "hotel",
        "szallodalanc",
        "turizmus",
        "utazas",
        "vendeglatas"
      ],
      "enWikiHints": [
        "hotel chain",
        "hospitality",
        "resort",
        "marriott",
        "hilton"
      ],
      "tiers": {
        "1": "Hilton|Marriott|Hyatt|Sheraton|Ibis|Holiday Inn|Radisson|Four Seasons",
        "2": "Novotel|Mercure|Best Western|Kempinski|InterContinental|Ritz-Carlton|Accor|Wyndham",
        "3": "Danubius|Hunguest|Sofitel|Fairmont|W Hotels|Westin|Courtyard|Crowne Plaza",
        "4": "Hampton by Hilton|DoubleTree|Waldorf Astoria|St. Regis|Le Méridien|Pullman|Moxy|Aloft",
        "5": "NH Hotels|Meliá|Riu|Iberostar|Mandarin Oriental|Shangri-La|Banyan Tree|Aman",
        "6": "Scandic|Motel One|B&B Hotels|Premier Inn|Travelodge|Days Inn|Super 8|Ramada",
        "7": "Lufthansa Seeheim|Hard Rock Hotel|Rosewood|Peninsula|Bulgari Hotels|Six Senses"
      },
      "aliases": {
        "ritz": "Ritz-Carlton",
        "ic": "InterContinental",
        "bw": "Best Western",
        "hampton": "Hampton by Hilton",
        "nh": "NH Hotels"
      }
    },
    {
      "id": "krn_alt_eszkoz_ami_a_sutemenysuteshez_ke",
      "group": "altalanos",
      "topicTag": "kitchen",
      "style": "creative",
      "prompt": "Eszköz, ami a süteménysütéshez kell",
      "hint": "Pl. habverő, tepsi, sodrófa vagy konyhai mérleg",
      "person": false,
      "wikiHints": [
        "sutemeny",
        "sutes",
        "konyha",
        "eszkoz",
        "tepsi",
        "habvero",
        "merleg"
      ],
      "enWikiHints": [
        "baking tool",
        "whisk",
        "baking pan",
        "rolling pin",
        "kitchen scale"
      ],
      "tiers": {
        "1": "Tepsi|Habverő|Sodrófa|Konyhai mérleg|Keverőtál|Sütőpapír|Spatula|Mérőpohár",
        "2": "Kézi mixer|Robotgép|Szita|Szilikon ecset|Tortakarika|Muffinsütő forma|Nyújtódeszka|Sütőkesztyű",
        "3": "Habzsák|Habkártya|Reszelő|Sütiforma|Pogácsaszaggató|Mézeskalács kiszúró|Kenőkés|Tésztavágó",
        "4": "Gőzölő tál|Forgótálca|Hűtőrács|Szilikon sütőlap|Mérőkanál|Tojáselválasztó|Sütő hőmérő|Vajkés",
        "5": "Piteforma|Kuglófforma|Őzgerincforma|Kapcsos tortaforma|Baguette tepsi|Habpatron|Mérlegkanál",
        "6": "Tésztagép|Pizzavágó|Fondüedény|Szilikon spatula|Citromhéj reszelő|Karamellizáló pisztoly|Szárazsütő",
        "7": "Zselatin szita|Marcipánformázó|Kiszúró szett|Sütőkefe|Tortaszeletelő|Tortaspatula"
      },
      "aliases": {
        "mixer": "Kézi mixer",
        "merleg": "Konyhai mérleg",
        "ecset": "Szilikon ecset",
        "szaggato": "Pogácsaszaggató",
        "muffin": "Muffinsütő forma"
      }
    },
    {
      "id": "krn_alt_funkcio_vagy_elem_az_instagramon",
      "group": "altalanos",
      "topicTag": "tech",
      "style": "concrete",
      "prompt": "Funkció vagy elem az Instagramon",
      "hint": "Pl. Story, Reels, like, komment vagy privát üzenet",
      "person": false,
      "wikiHints": [
        "instagram",
        "funkcio",
        "kozossegi media",
        "story",
        "reels",
        "poszt"
      ],
      "enWikiHints": [
        "instagram",
        "story",
        "reels",
        "direct message",
        "hashtag"
      ],
      "tiers": {
        "1": "Story|Reels|Poszt|Like|Komment|Üzenet|Hashtag|Követés",
        "2": "Közvetlen adás|Highlight|Mentés|Megosztás|Tagelés|Bio|Profilkép|Keresés",
        "3": "Felfedezés|Közeli barátok|Szűrő|Matrica|Zene|Szavazás|Kérdés matrica|Időzítő",
        "4": "Arhiválás|Némítás|Tiltás|Jelentés|Kollaboráció|Bejegyzés rögzítése|Képarány|Körhinta",
        "5": "Megjegyzés|Szálak|Threads|IgTV|Boomerang|Layout|Superzoom|Rewind",
        "6": "Közönség|Üzleti fiók|Alkotói fiók|Statisztikák|Hirdetés|Bolt|Kupon|Hivatkozás",
        "7": "Visszaszámlálás|Kviz matrica|Csúszka matrica|Saját avatar|Hangüzenet|Csoportos chat|Beállítások"
      },
      "aliases": {
        "dm": "Üzenet",
        "live": "Közvetlen adás",
        "close friends": "Közeli barátok",
        "filter": "Szűrő",
        "tag": "Tagelés"
      }
    },
    {
      "id": "krn_alt_tubusban_kaphato_termek",
      "group": "altalanos",
      "topicTag": "home",
      "style": "creative",
      "prompt": "Tubusban kapható termék",
      "hint": "Pl. fogkrém, kézkrém, mustár, majonéz vagy Piros Arany",
      "person": false,
      "wikiHints": [
        "tubus",
        "csomagolas",
        "fogkrem",
        "krem",
        "mustar",
        "majonez"
      ],
      "enWikiHints": [
        "tube",
        "toothpaste",
        "cream",
        "mustard",
        "ointment"
      ],
      "tiers": {
        "1": "Fogkrém|Kézkrém|Mustár|Majonéz|Piros Arany|Gulyáskrém|Erős Pista|Sűrített paradicsom",
        "2": "Ketchup|Naptej|Testápoló|Arckrém|Ajakír|Szemránckrém|Fokhagymakrém|Tormakrém",
        "3": "Pillanatragasztó|Ragasztó|Szilikon|Tömítőpaszta|Vízfesték|Olajfesték|Akrilfesték|Hajzselé",
        "4": "Hajbalzsam|Arctisztító|Borotvakrém|Kenőcs|Sebkenőcs|Fekete kenőcs|Gél|Cipőkrém",
        "5": "Szardellapaszta|Kaviárkrém|Fűszerkrém|Sajtkrém|Májkrém|Csokikrém|Méz|Sűrített tej",
        "6": "Körömlakklemosó gél|Bőrradír|Szemgél|Körömkrém|Popsikenőcs|Fájó izom krém|Lóbalzsam",
        "7": "Alapozó|BB krém|Korrektor|Szemhéjbázis|Bőrfesték|Ezüstpaszta|Polírpaszta"
      },
      "aliases": {
        "pista": "Erős Pista",
        "gulyas": "Gulyáskrém",
        "paradicsom": "Sűrített paradicsom",
        "krem": "Kézkrém",
        "zsele": "Hajzselé"
      }
    },
    {
      "id": "krn_alt_sport_ahol_van_kapus",
      "group": "altalanos",
      "topicTag": "sport",
      "style": "creative",
      "prompt": "Sport, ahol van kapus",
      "hint": "Pl. foci, kézilabda, jégkorong vagy vízilabda",
      "person": false,
      "wikiHints": [
        "sport",
        "kapus",
        "csapatsport",
        "labdajatek",
        "gol"
      ],
      "enWikiHints": [
        "sport",
        "goalkeeper",
        "football",
        "handball",
        "ice hockey"
      ],
      "tiers": {
        "1": "Foci|Kézilabda|Jégkorong|Vízilabda|Futsal|Gyeplabda|Lacrosse",
        "2": "Strandfoci|Strandkézilabda|Teremfoci|Floorball|Bandy|Hurling|Lovaspóló",
        "3": "Póló|Kerekesszékes foci|Görhoki|Inline hoki|Szánkóhoki|Görgős hoki|Camogie",
        "4": "Kajakkaja póló|Kajakpóló|Víz alatti hoki|Búvárhoki|Korcsolyás hoki|Fűhoki|Kézifoci",
        "5": "Kiszállós foci|Hétfős foci|Ötfős foci|Csocsó|Búvárfoci|Homokfoci|Hó-foci",
        "6": "Téli foci|Minifoci|Hoki|Strandrögbi|Amerikai hoki|Olasz foci|Labdarúgás",
        "7": "Jégpóló|Görpóló|Szalagfoci|Gátfoci|Rink hoki"
      },
      "aliases": {
        "labdarugas": "Foci",
        "kezin": "Kézilabda",
        "hoki": "Jégkorong",
        "vizipolo": "Vízilabda",
        "terem": "Teremfoci"
      }
    },
    {
      "id": "krn_alt_mod_ahogyan_tojast_el_lehet_kesz",
      "group": "altalanos",
      "topicTag": "food",
      "style": "creative",
      "prompt": "Mód, ahogyan tojást el lehet készíteni",
      "hint": "Pl. rántotta, tükörtojás, lágytojás vagy omlett",
      "person": false,
      "wikiHints": [
        "tojas",
        "etel",
        "konyha",
        "reggeli",
        "rantotta",
        "omlett"
      ],
      "enWikiHints": [
        "egg dish",
        "scrambled eggs",
        "omelette",
        "poached egg",
        "boiled egg"
      ],
      "tiers": {
        "1": "Rántotta|Tükörtojás|Főtt tojás|Lágytojás|Keménytojás|Omlett|Buggyantott tojás|Bundás kenyér",
        "2": "Tojáskrém|Töltött tojás|Tojássaláta|Benedict-tojás|Lecsós tojás|Gombás rántotta|Szalonnás rántotta|Frittata",
        "3": "Krakauer tojás|Kaszinótojás|Tojásleves|Tojásos nokedli|Fészektojás|Pácolt tojás|Szószos tojás",
        "4": "Shakshuka|Tamagoyaki|Quiche|Szuflé|Habcsók|Madártej|Tojáslikőr",
        "5": "Százéves tojás|Füstölt tojás|Grillezett tojás|Rántott tojás|Tojáslepény|Tojásrolád|Tojásmuffin",
        "6": "Posírozott tojás|Onsen tojás|Sült tojás|Piskóta|Tojásrántotta sajttal|Spenótos omlett|Paprikás tojás",
        "7": "Francia omlett|Amerikai rántotta|Japán omlett|Török tojás|Skót tojás|Rákoczi tojás"
      },
      "aliases": {
        "tukor": "Tükörtojás",
        "rantotta": "Rántotta",
        "lagy": "Lágytojás",
        "kemeny": "Keménytojás",
        "posirozott": "Posírozott tojás"
      }
    },
    {
      "id": "krn_alt_tejfajta_vagy_novenyi_tej",
      "group": "altalanos",
      "topicTag": "drink",
      "style": "concrete",
      "prompt": "Tejfajta vagy növényi tej",
      "hint": "Pl. tehéntej, laktózmentes tej, zabtej vagy mandulatej",
      "person": false,
      "wikiHints": [
        "tej",
        "novenyi tej",
        "ital",
        "laktozmentes",
        "zabtej",
        "mandulatej"
      ],
      "enWikiHints": [
        "milk",
        "plant milk",
        "oat milk",
        "almond milk",
        "soy milk"
      ],
      "tiers": {
        "1": "Tehéntej|Laktózmentes tej|Zabtej|Mandulatej|Szójatej|Kókusztej|Rizstej|Kecsketej",
        "2": "Juhtej|Teljes tej|Zsírszegény tej|Zsírmentes tej|UHT tej|Friss tej|ESL tej|Bio tej",
        "3": "Mogyorótej|Kesudiótej|Kakaós tej|Vaníliás tej|Kendertej|Borsótej|Pisztáciatej|Diótej",
        "4": "Bivalytej|Tevetej|Kancatej|Szamártej|Juharszirupos tej|Tönkölytej|Kölesstej|Quinoatej",
        "5": "Pasztőrözött tej|Nyers tej|Sűrített tej|Porított tej|Tejpor|Báránytej|Lámatej|Jaktej",
        "6": "Szójás zabtej|Kókusz-rizstej|Barista zabtej|Barista szójatej|Cukormentes mandulatej|Csokoládés szójatej",
        "7": "Rénszarvastej|Máktej|Szezámtej|Tökmagtej|Lenmagtej|Búzamagtej|Földimogyorótej"
      },
      "aliases": {
        "zab": "Zabtej",
        "mandula": "Mandulatej",
        "szoja": "Szójatej",
        "kokusz": "Kókusztej",
        "rizs": "Rizstej",
        "lm tej": "Laktózmentes tej"
      }
    },
    {
      "id": "krn_alt_google_szolgaltatas_vagy_termek",
      "group": "altalanos",
      "topicTag": "tech",
      "style": "concrete",
      "prompt": "Google-szolgáltatás vagy termék",
      "hint": "Pl. Gmail, YouTube, Google Maps, Chrome vagy Android",
      "person": false,
      "wikiHints": [
        "google",
        "szolgaltatas",
        "termek",
        "alkalmazas",
        "internet",
        "tech"
      ],
      "enWikiHints": [
        "google",
        "service",
        "product",
        "android",
        "youtube",
        "gmail"
      ],
      "tiers": {
        "1": "Google Kereső|Gmail|YouTube|Google Térkép|Google Chrome|Android|Google Drive|Google Fordító",
        "2": "Google Fotók|Google Naptár|Google Dokumentumok|Google Táblázatok|Google Play|Google Meet|Google Earth|Google Assistant",
        "3": "Google Pixel|Chromecast|Google Home|Google Nest|Google Classroom|Google Keep|Google Analytics|Google Ads",
        "4": "Google Forms|Google Slides|Google Sites|Google Chat|Google Voice|Google News|Google Scholar|Google Books",
        "5": "Google Pay|Google Wallet|Google Lens|Google Fi|Google Cloud|Google Workspace|Google Fonts|Blogger",
        "6": "Firebase|Waze|Fitbit|YouTube Music|YouTube TV|Gemini|Google Bard|NotebookLM",
        "7": "Google Trends|Google Alerts|Google Tag Manager|Google AdSense|Google Colab|Google Cardboard|Chromebook"
      },
      "aliases": {
        "maps": "Google Térkép",
        "chrome": "Google Chrome",
        "drive": "Google Drive",
        "translate": "Google Fordító",
        "docs": "Google Dokumentumok",
        "sheets": "Google Táblázatok"
      }
    },
    {
      "id": "krn_alt_sport_amit_utovel_vagy_bottal_ja",
      "group": "altalanos",
      "topicTag": "sport",
      "style": "creative",
      "prompt": "Sport, amit ütővel vagy bottal játszanak",
      "hint": "Pl. tenisz, pingpong, golf, baseball vagy jégkorong",
      "person": false,
      "wikiHints": [
        "sport",
        "uto",
        "bot",
        "labdajatek",
        "tenisz",
        "golf",
        "baseball"
      ],
      "enWikiHints": [
        "racket sport",
        "stick sport",
        "tennis",
        "golf",
        "baseball",
        "hockey"
      ],
      "tiers": {
        "1": "Tenisz|Asztalitenisz|Tollaslabda|Golf|Baseball|Jégkorong|Biliárd|Squash",
        "2": "Gyeplabda|Krikett|Softball|Lacrosse|Padel|Krokett|Floorball|Sznúker",
        "3": "Lovaspóló|Minigolf|Bandy|Hurling|Pickleball|Racketball|Pólo|Kajapóló",
        "4": "Görhoki|Inline hoki|Szánkóhoki|Búvárhoki|Sajtpóló|Korfball|Paddel|Teke",
        "5": "Pool|Carambol|Jégstock|Sepak|Rounders|Pesäpallo|Vigoro|Pelota",
        "6": "Jai alai|Shinty|Camogie|Kajakpóló|Osztrák tekézés|Légkorong|Tengerparti tenisz",
        "7": "Kerekes székes tenisz|Crossminton|Speedminton|Touchtennis|Paddleboard póló|Szálkás hoki"
      },
      "aliases": {
        "pingpong": "Asztalitenisz",
        "tollas": "Tollaslabda",
        "fallabda": "Squash",
        "hoki": "Jégkorong",
        "snooker": "Sznúker"
      }
    },
    {
      "id": "krn_alt_poszt_a_focipalyan",
      "group": "altalanos",
      "topicTag": "sport",
      "style": "concrete",
      "prompt": "Poszt a focipályán",
      "hint": "Pl. kapus, csatár, hátvéd vagy középpályás",
      "person": false,
      "wikiHints": [
        "foci",
        "labdarugas",
        "poszt",
        "kapus",
        "csatar",
        "hatved",
        "kozeppalyas"
      ],
      "enWikiHints": [
        "football position",
        "goalkeeper",
        "striker",
        "midfielder",
        "defender"
      ],
      "tiers": {
        "1": "Kapus|Csatár|Középpályás|Hátvéd|Védő|Szélső|Középcsatár|Középhátvéd",
        "2": "Jobbhátvéd|Balhátvéd|Védekező középpályás|Támadó középpályás|Balszélső|Jobbszélső|Irányító",
        "3": "Szárnyvédő|Belső védő|Belső középpályás|Ék|Hamis kilences|Söprögető|Beálló",
        "4": "Középső védő|Szélső hátvéd|Középső középpályás|Támadó|Befejező csatár|Összekötő|Csatárpár",
        "5": "Libero|Stopper|Hármas védő|Kettős szűrő|Szűrő|Árnyékék|Target man",
        "6": "Box-to-box középpályás|Deep-lying playmaker|Inverted winger|Trekuartista|Regista|Mezzala",
        "7": "Cserejátékos|Csapatkapitány|Tizenegyest lövő|Szögletrúgó|Szabadrúgás-specialista|Játékvezető"
      },
      "aliases": {
        "gk": "Kapus",
        "cb": "Középhátvéd",
        "rb": "Jobbhátvéd",
        "lb": "Balhátvéd",
        "cdm": "Védekező középpályás",
        "cam": "Támadó középpályás",
        "st": "Középcsatár"
      }
    },
    {
      "id": "krn_alt_nepszeru_netflix_sorozat",
      "group": "altalanos",
      "topicTag": "film",
      "style": "concrete",
      "prompt": "Népszerű Netflix-sorozat",
      "hint": "Pl. Stranger Things, A nagy pénzrablás, Wednesday vagy Squid Game",
      "person": false,
      "wikiHints": [
        "netflix",
        "sorozat",
        "streaming",
        "film",
        "drama",
        "thriller"
      ],
      "enWikiHints": [
        "netflix series",
        "tv show",
        "streaming",
        "original series"
      ],
      "tiers": {
        "1": "Stranger Things|Squid Game|A nagy pénzrablás|Wednesday|Vaják|Bridgerton|Black Mirror|A korona",
        "2": "Narcos|Ozark|Peaky Blinders|Sötétség|Te|Lucifer|Szexoktatás|Vezércsel",
        "3": "Cobra Kai|Lupin|Vikings: Valhalla|Az Esernyő Akadémia|Sandman|13 okom volt|Elit|A kísértetház",
        "4": "Mindhunter|BoJack Horseman|Arcane|Emily Párizsban|Outer Banks|Ginny és Georgia|Kegyetlen játékok",
        "5": "Heartstopper|One Piece|Édes fog|Shadow and Bone|Locke & Key|Manifest|All of Us Are Dead|Alice Határországban",
        "6": "Berlin|The Gentlemen|Háromtest-probléma|Baby Reindeer|Beef|Dahmer|Különös eset|A Bly-udvarház szelleme",
        "7": "Altered Carbon|Sense8|A Hill-ház szelleme|Narcos: Mexico|Derry Girls|Love, Death & Robots|Castlevania"
      },
      "aliases": {
        "la casa de papel": "A nagy pénzrablás",
        "the witcher": "Vaják",
        "the crown": "A korona",
        "dark": "Sötétség",
        "you": "Te",
        "queens gambit": "Vezércsel"
      }
    },
    {
      "id": "krn_alt_kresz_tabla_amit_mindenki_felism",
      "group": "altalanos",
      "topicTag": "vehicle",
      "style": "creative",
      "prompt": "KRESZ-tábla, amit mindenki felismer",
      "hint": "Pl. Stoptábla, elsőbbségadás kötelező, behajtani tilos vagy gyalogosátkelő",
      "person": false,
      "wikiHints": [
        "kresz",
        "tabla",
        "kozlekedes",
        "auto",
        "ut",
        "szabaly"
      ],
      "enWikiHints": [
        "traffic sign",
        "road sign",
        "stop sign",
        "yield",
        "driving"
      ],
      "tiers": {
        "1": "Stop tábla|Elsőbbségadás kötelező|Behajtani tilos|Megállni tilos|Várakozni tilos|Gyalogosátkelő|Sebességkorlátozás|Körforgalom",
        "2": "Egyirányú utca|Főútvonal|Főútvonal vége|Kanyar|Veszélyes kanyar|Vasúti átjáró|Iskola|Gyermekek",
        "3": "Parkoló|Kórház|Közforgalomtól elzárt terület|Zöld|Sárga|Piros|Jobbra kanyarodni tilos|Balra kanyarodni tilos",
        "4": "Megfordulni tilos|Előzni tilos|Kerékpárút|Gyalogút|Sétálóutca|Autópálya|Autópálya vége|Lakó-pihenő övezet",
        "5": "Hólepte út|Csúszós út|Kőfelverődés|Vadveszély|Háziállat|Meredele emelkedő|Meredek lejtő|Útépítés",
        "6": "Szűkülő úttest|Híd|Emelkedő|Minden tilalom feloldása|Mindkét irányból behajtani tilos|Kétirányú forgalom|Közlekedési lámpa",
        "7": "Súlykorlátozás|Magasságkorlátozás|Szélességkorlátozás|Hólánc kötelező|Duda tilos|Vám|Határátkelő"
      },
      "aliases": {
        "stop": "Stop tábla",
        "zebra": "Gyalogosátkelő",
        "haromszog": "Elsőbbségadás kötelező",
        "korforgalom": "Körforgalom",
        "autopalya": "Autópálya"
      }
    },
    {
      "id": "krn_alt_regi_arkadjatek",
      "group": "altalanos",
      "topicTag": "game",
      "style": "concrete",
      "prompt": "Régi árkádjáték",
      "hint": "Pl. Pac-Man, Space Invaders, Tetris vagy Street Fighter",
      "person": false,
      "wikiHints": [
        "arkadjatek",
        "retro",
        "videojatek",
        "jatekterem",
        "klasszikus",
        "pixel"
      ],
      "enWikiHints": [
        "arcade game",
        "retro gaming",
        "pac-man",
        "space invaders",
        "tetris"
      ],
      "tiers": {
        "1": "Pac-Man|Space Invaders|Tetris|Donkey Kong|Pong|Street Fighter|Mortal Kombat|Galaga",
        "2": "Frogger|Asteroids|Centipede|Bubble Bobble|Metal Slug|Tekken|Pinball|Breakout",
        "3": "Dig Dug|Q*bert|Ms. Pac-Man|Defender|Tempest|Missile Command|OutRun|Double Dragon",
        "4": "Golden Axe|Final Fight|Sunset Riders|Bomberman|Arkanoid|Joust|Tron|Track & Field",
        "5": "Zaxxon|Scramble|Phoenix|Robotron|Gauntlet|Paperboy|R-Type|Gradius",
        "6": "Time Crisis|House of the Dead|Virtua Fighter|Daytona USA|Crazy Taxi|DDR|Metal Slug X",
        "7": "Dragon's Lair|BurgerTime|Ghosts 'n Goblins|Shinobi|Alter Beast|Contra|King of Fighters"
      },
      "aliases": {
        "pacman": "Pac-Man",
        "sf": "Street Fighter",
        "mk": "Mortal Kombat",
        "dk": "Donkey Kong",
        "flipper": "Pinball"
      }
    },
    {
      "id": "krn_alt_vitamin_vagy_asvanyi_anyag",
      "group": "altalanos",
      "topicTag": "body",
      "style": "concrete",
      "prompt": "Vitamin vagy ásványi anyag",
      "hint": "Pl. C-vitamin, D-vitamin, magnézium, vas vagy kalcium",
      "person": false,
      "wikiHints": [
        "vitamin",
        "asvanyi anyag",
        "egeszseg",
        "taplalkozas",
        "magnezium",
        "kalcium"
      ],
      "enWikiHints": [
        "vitamin",
        "mineral",
        "nutrition",
        "magnesium",
        "calcium",
        "iron"
      ],
      "tiers": {
        "1": "C-vitamin|D-vitamin|A-vitamin|B-vitamin|E-vitamin|K-vitamin|Magnézium|Kalcium",
        "2": "Vas|Cink|Kálium|Nátrium|B12-vitamin|Folsav|Szelén|Jód",
        "3": "B1-vitamin|B2-vitamin|B3-vitamin|B6-vitamin|Biotin|Foszfor|Réz|Mangán",
        "4": "B5-vitamin|Króm|Molibdén|Fluor|Klór|Kén|Kolin|Bór",
        "5": "D3-vitamin|K2-vitamin|Niacin|Riboflavin|Tiamin|Pantoténsav|Béta-karotin|Cobalamin",
        "6": "D2-vitamin|E-vitamin olaj|K1-vitamin|Szilícium|Vanádium|Kobalt|Nikkel|Kálium-klorid",
        "7": "Aszkorbinsav|Tokoferol|Retinol|Piridoxin|Kobalamin|B9-vitamin|B7-vitamin"
      },
      "aliases": {
        "c vitamin": "C-vitamin",
        "d vitamin": "D-vitamin",
        "b12": "B12-vitamin",
        "d3": "D3-vitamin",
        "k2": "K2-vitamin",
        "mg": "Magnézium",
        "ca": "Kalcium"
      }
    },
    {
      "id": "krn_alt_csokiszelet_a_kassza_mellol",
      "group": "altalanos",
      "topicTag": "food",
      "style": "creative",
      "prompt": "Csokiszelet a kassza mellől",
      "hint": "Pl. Snickers, Mars, Twix, Bounty vagy Sport szelet",
      "person": false,
      "wikiHints": [
        "csokiszelet",
        "csokolade",
        "edesseg",
        "kassza",
        "bolt",
        "nasi"
      ],
      "enWikiHints": [
        "chocolate bar",
        "candy bar",
        "snickers",
        "mars",
        "twix"
      ],
      "tiers": {
        "1": "Snickers|Mars|Twix|Bounty|KitKat|Kinder Bueno|Sport szelet|Balaton szelet",
        "2": "Lion|Milky Way|Maltesers|Toblerone|Milka|Kinder csoki|Duplo|Hanuta",
        "3": "Knoppers|Ferrero Rocher|Raffaello|Smarties|Aero|M&M's|Boci|Tibi",
        "4": "Piros Mogyorós|Vadász|Kapucíner|Bohóc|Epres Balaton|Kókuszos Balaton|Csokis Banán",
        "5": "Crunch|Butterfinger|Reese's|Hershey's|3 Musketeers|Baby Ruth|PayDay|Twix White",
        "6": "Kinder Maxi|Kinder Country|Kinder Pingui|Milka Oreo|Milka Daim|Daim|Munch",
        "7": "Szamba|Lottó|Melba|Párizsi kocka|Rizscsoki|Boci étcsoki"
      },
      "aliases": {
        "bueno": "Kinder Bueno",
        "sport": "Sport szelet",
        "balaton": "Balaton szelet",
        "country": "Kinder Country",
        "maxi": "Kinder Maxi"
      }
    },
    {
      "id": "krn_alt_koktel_amit_egy_barban_kikerhets",
      "group": "altalanos",
      "topicTag": "drink",
      "style": "creative",
      "prompt": "Koktél, amit egy bárban kikérhetsz",
      "hint": "Pl. Mojito, Piña Colada, Aperol Spritz vagy Sex on the Beach",
      "person": false,
      "wikiHints": [
        "koktel",
        "bar",
        "ital",
        "alkohol",
        "mojito",
        "spritz"
      ],
      "enWikiHints": [
        "cocktail",
        "bar",
        "drink",
        "mojito",
        "margarita",
        "martini"
      ],
      "tiers": {
        "1": "Mojito|Piña Colada|Aperol Spritz|Sex on the Beach|Cuba Libre|Gin Tonic|Margarita|Bloody Mary",
        "2": "Cosmopolitan|Long Island Iced Tea|Daiquiri|Caipirinha|Tequila Sunrise|Espresso Martini|Negroni|Mai Tai",
        "3": "Old Fashioned|Manhattan|Whiskey Sour|Moscow Mule|Pisco Sour|French 75|Bellini|Mimosa",
        "4": "White Russian|Black Russian|B-52|Jägerbomb|Vodka Soda|Screwdriver|Tom Collins|Paloma",
        "5": "Hugo|Campari Spritz|Limoncello Spritz|Amaretto Sour|Kir Royale|Singapore Sling|Blue Lagoon|Zombie",
        "6": "Sidecar|Vesper|Sazerac|Mint Julep|Dark 'n' Stormy|Boulevardier|Aviation|Corpse Reviver",
        "7": "Clover Club|Penicillin|Paper Plane|Last Word|Bee's Knees|Painkiller|Hurricane|Bahama Mama"
      },
      "aliases": {
        "aperol": "Aperol Spritz",
        "pina colada": "Piña Colada",
        "long island": "Long Island Iced Tea",
        "gt": "Gin Tonic",
        "cosmo": "Cosmopolitan"
      }
    },
    {
      "id": "krn_alt_targy_amin_van_cipzar",
      "group": "altalanos",
      "topicTag": "clothes",
      "style": "creative",
      "prompt": "Tárgy, amin van cipzár",
      "hint": "Pl. kabát, nadrág, hátizsák, tolltartó vagy bőrönd",
      "person": false,
      "wikiHints": [
        "cipzar",
        "targy",
        "ruha",
        "taska",
        "kabat",
        "nadrag"
      ],
      "enWikiHints": [
        "zipper",
        "jacket",
        "backpack",
        "suitcase",
        "clothing"
      ],
      "tiers": {
        "1": "Kabát|Nadrág|Hátizsák|Bőrönd|Tolltartó|Pénztárca|Dzseki|Kapucnis pulcsi",
        "2": "Kézitáska|Sporttáska|Sátor|Hálózsák|Ágyneműhuzat|Díszpárna|Csizma|Bakancs",
        "3": "Szoknya|Ruha|Overál|Farmer|Sídzseki|Esőkabát|Bőrdzseki|Mellény",
        "4": "Piperetáska|Kozmetikai táska|Laptoptáska|Utazótáska|Kötény|Huzat|Üléshuzat|Bőrkabát",
        "5": "Zseb|Kistáska|Övtáska|Függöny|Szúnyogháló|Búvárruha|Neoprén ruha|Síruha",
        "6": "Székpárna|Kutyaruha|Cipő|Edzőcipő|Kesztyű|Sapka|Szatyor|Mappák",
        "7": "Dokumentumtartó|Szemüvegtok|Gitártok|Hangszer tok|Védőhuzat|Matrachuzat"
      },
      "aliases": {
        "pulcsi": "Kapucnis pulcsi",
        "kabat": "Kabát",
        "nadrag": "Nadrág",
        "hatizsak": "Hátizsák",
        "borond": "Bőrönd"
      }
    },
    {
      "id": "krn_alt_dolog_amit_az_auto_kesztyutartoj",
      "group": "altalanos",
      "topicTag": "vehicle",
      "style": "creative",
      "prompt": "Dolog, amit az autó kesztyűtartójában találsz",
      "hint": "Pl. forgalmi engedély, napszemüveg, papír zsebkendő vagy szervizkönyv",
      "person": false,
      "wikiHints": [
        "auto",
        "kesztyutarto",
        "forgalmi",
        "dokumentum",
        "utazas",
        "eszkoz"
      ],
      "enWikiHints": [
        "glove compartment",
        "car",
        "registration",
        "sunglasses",
        "manual"
      ],
      "tiers": {
        "1": "Forgalmi engedély|Biztosítási papír|Szervizkönyv|Gépkocsi kézikönyv|Napszemüveg|Papír zsebkendő|Toll|Baleseti bejelentő",
        "2": "Láthatósági mellény|Töltőkábel|Autóstöltő|Kézfertőtlenítő|Rágógumi|Parkolótárcsa|Aprópénz|Maszk",
        "3": "Zseblámpa|Térkép|Kesztyű|Nedves törlőkendő|Számlák|Bírság|Rövidített papírok|Biztosíték",
        "4": "Izzókészlet|Cigaretta|Öngyújtó|Gyógyszer|Fájdalomcsillapító|Ragtapasz|Illatosító|Bicska",
        "5": "Jégkaparó|Pótkulcs|Szemüvegtörlő|Szövetkendő|Pendrive|AUX kábel|Kártyatartó|Smink",
        "6": "Tűzőgép|Ragasztószalag|Víz|Kisüveges ital|Csoki|Müzliszelet|Fésű|Parfüm",
        "7": "Guminyomásmérő|Körömreszelő|Biztonsági övvágó|Üvegtörő|Teleszkópos tükör|Elemek|Jegyzetfüzet"
      },
      "aliases": {
        "forgalmi": "Forgalmi engedély",
        "zsepi": "Papír zsebkendő",
        "napcsi": "Napszemüveg",
        "rago": "Rágógumi",
        "keksz": "Baleseti bejelentő"
      }
    },
    {
      "id": "krn_alt_dolog_amit_tilos_felvinni_a_repu",
      "group": "altalanos",
      "topicTag": "travel",
      "style": "creative",
      "prompt": "Dolog, amit tilos felvinni a repülőre",
      "hint": "Pl. kés, olló, fegyver, tűzveszélyes anyag vagy nagy flakon folyadék",
      "person": false,
      "wikiHints": [
        "repulo",
        "tilos",
        "biztonsag",
        "repuloter",
        "kezitaska",
        "folyadek"
      ],
      "enWikiHints": [
        "prohibited item",
        "airplane",
        "airport security",
        "knife",
        "liquid"
      ],
      "tiers": {
        "1": "Kés|Olló|Lőfegyver|Robbanószer|Bomba|100 ml-nél nagyobb folyadék|Gázspray|Tűzijáték",
        "2": "Bicska|Borotvapenge|Gyúlékony folyadék|Benzin|Fehérítő|Festék|Hígító|Mérgező anyag",
        "3": "Sav|Radioaktív anyag|Csúzli|Baseball ütő|Golfütő|Jégcsákány|Feszítővas|Kalapács",
        "4": "Fúró|Fűrész|Csavarhúzó|Kőműveskanál|Kard|Tőr|Bozótvágó|Szigony",
        "5": "Töltény|Lőszer|Kézigránát|Petárda|Jelzőpisztoly|Áramütő|Sokkoló|Paprikaspray",
        "6": "Szárazjég|Mágnes|Higany|Lítium-ion akkumulátor|Nagy Powerbank|Oxigénpalack|Kempinggáz|Gázpalack",
        "7": "Szúrófegyver|Bunkósbot|Nunchaku|Íj|Nyíl|Síbot|Sátorvas|Búvárszigony"
      },
      "aliases": {
        "fegyver": "Lőfegyver",
        "borotva": "Borotvapenge",
        "spray": "Gázspray",
        "folyadek": "100 ml-nél nagyobb folyadék",
        "tuzijatek": "Tűzijáték"
      }
    },
    {
      "id": "krn_alt_valami_aminek_jo_ha_van_rajta_ku",
      "group": "altalanos",
      "topicTag": "home",
      "style": "creative",
      "prompt": "Valami, aminek jó, ha van rajta kupak",
      "hint": "Pl. palack, toll, fogkrém, dezodor vagy üveg",
      "person": false,
      "wikiHints": [
        "kupak",
        "targy",
        "palack",
        "toll",
        "uveg",
        "zaras"
      ],
      "enWikiHints": [
        "cap",
        "bottle",
        "pen",
        "lid",
        "container"
      ],
      "tiers": {
        "1": "Vizespalack|Üdítős palack|Fogkrém|Golyóstoll|Filctoll|Szövegkiemelő|Sörösüveg|Borosüveg",
        "2": "Sampon|Tusfürdő|Testápoló|Naptej|Parfüm|Dezodor|Ketchup|Majonéz",
        "3": "Mustár|Olaj|Ecet|Körömlakk|Rúzs|Szempillaspirál|Ragasztó|Festék",
        "4": "Termosz|Kulacs|Kávéspohár|Gyógyszeres üveg|Vitaminos doboz|Szemcsepp|Orrspray|Fülcsepp",
        "5": "Benzintank|Szelep|Objektív|Fényképezőgép lencse|USB-pendrive|Cigarettagyújtó|Fűszertartó|Sószóró",
        "6": "Tű|Kémcső|Befőttesüveg|Tejesdoboz|Gyümölcslé doboz|Szirup|Mézesüveg|Kézfertőtlenítő",
        "7": "Mosószer|Öblítő|Ablaktisztító|Bútorápoló|Konyhai tisztítószer|Lakk|Hígító"
      },
      "aliases": {
        "palack": "Vizespalack",
        "toll": "Golyóstoll",
        "filc": "Filctoll",
        "uveg": "Sörösüveg",
        "pendrive": "USB-pendrive"
      }
    },
    {
      "id": "krn_alt_hullofaj_ami_ma_is_el",
      "group": "altalanos",
      "topicTag": "animal",
      "style": "concrete",
      "prompt": "Hüllőfaj, ami ma is él",
      "hint": "Pl. kígyó, gyík, teknős vagy krokodilfaj",
      "person": false,
      "wikiHints": [
        "hullo",
        "kigyo",
        "gyik",
        "teknos",
        "krokodil",
        "allatfaj"
      ],
      "enWikiHints": [
        "reptile",
        "snake",
        "lizard",
        "turtle",
        "crocodile"
      ],
      "tiers": {
        "1": "Krokodil|Aligátor|Kobra|Piton|Kaméleon|Zöld gyík|Görög teknős",
        "2": "Anakonda|Viola|Vipera|Gekkó|Leguán|Mocsári teknős|Boa",
        "3": "Komodói varánusz|Kajmán|Keresztes vipera|Vízisikló|Párducgekkó|Leopárdgekkó|Királykobra|Csörgőkígyó",
        "4": "Mamba|Fekete mamba|Zöld leguán|Ékszerteknős|Sarkantyús teknős|Óriásteknős|Közönséges lábatlangyík|Fali gyík",
        "5": "Gavial|Haragos sikló|Rézsikló|Fürge gyík|Zöld anakonda|Tigrispiton|Királypiton|Szivárványos boa",
        "6": "Tuatara|Baziliszkusz|Galléros gyík|Moloch|Szirtigyík|Szemüveges kobra|Sivatagi vipera|Korallkígyó",
        "7": "Szakállas agáma|Kéknyelvű szkink|Tűzkígyó|Bőregérgyík|Kéregteknős|Aligátorteknős|Gyalogteknős|Sztyeppi vipera"
      },
      "aliases": {
        "kigyo": "Kobra",
        "teknos": "Görög teknős",
        "komodoi": "Komodói varánusz",
        "gekko": "Gekkó",
        "kameleon": "Kaméleon",
        "varanusz": "Komodói varánusz"
      }
    },
    {
      "id": "krn_alt_jarmu_vagy_mod_amivel_vizen_lehe",
      "group": "altalanos",
      "topicTag": "vehicle",
      "style": "concrete",
      "prompt": "Jármű vagy mód, amivel vízen lehet közlekedni",
      "hint": "Pl. hajó, csónak, sporteszköz vagy vízi jármű",
      "person": false,
      "wikiHints": [
        "vizi jarmu",
        "hajo",
        "csonak",
        "kajak",
        "kenu",
        "komp"
      ],
      "enWikiHints": [
        "watercraft",
        "boat",
        "ship",
        "kayak",
        "ferry"
      ],
      "tiers": {
        "1": "Hajó|Csónak|Kajak|Kenu|Vitorlás|Komp|Motorcsónak",
        "2": "Jet-ski|SUP|Gondola|Tutaj|Yacht|Kompátkelő|Evezős csónak",
        "3": "Katamarán|Tengeralattjáró|Komphajó|Felfújható csónak|Gumicsónak|Vízibicikli|Uszály|Vontatóhajó",
        "4": "Szörfdeszka|Wakeboard|Vízisí|Gőzhajó|Luxushajó|Halászhajó|Hadirendű hajó|Repülőgép-hordozó",
        "5": "Kite-szörf|Pirog|Szkiff|Bárka|Dereglye|Sétahajó|Kishajó|Kocsmahajó",
        "6": "Légpárnás hajó|Vízibusz|Vízitaxi|Körjárat|Szárnyashajó|Jégtörő|Tekerős vízibicikli|Evezős",
        "7": "Úszógumi|Gumimatrac|Úszás|Gyorshajó|Kerekes gőzös|Fregatt|Gálya|Vikinig hajó"
      },
      "aliases": {
        "jetski": "Jet-ski",
        "sup": "SUP",
        "vitorlas": "Vitorlás",
        "vizibicikli": "Vízibicikli",
        "gumicsonak": "Gumicsónak",
        "csonak": "Csónak"
      }
    },
    {
      "id": "krn_alt_vadmacska_vagy_vadkutya_fele",
      "group": "altalanos",
      "topicTag": "animal",
      "style": "concrete",
      "prompt": "Vadmacska vagy vadkutya féle",
      "hint": "Pl. nagymacska, róka, farkas vagy vadon élő ragadozó",
      "person": false,
      "wikiHints": [
        "vadmacska",
        "nagymacska",
        "farkas",
        "roka",
        "sakal",
        "hiena"
      ],
      "enWikiHints": [
        "wild cat",
        "big cat",
        "wolf",
        "fox",
        "canid"
      ],
      "tiers": {
        "1": "Oroszlán|Tigris|Leopárd|Gepárd|Farkas|Róka|Hiúz",
        "2": "Párduc|Puma|Jaguár|Hópárduc|Sakál|Prérifarkas|Dingo",
        "3": "Vadmacska|Aranysakál|Sarki róka|Sivatagi róka|Kojot|Vörös róka|Szervál|Karakál",
        "4": "Ocelot|Ködfoltos párduc|Foltos hiéna|Csíkos hiéna|Afrikai vadkutya|Szürke farkas|Vörös farkas|Manul",
        "5": "Pampamacska|Margay|Jaguarundi|Szibériai tigris|Bengáli tigris|Szumátrai tigris|Fekete párduc|Sivatagi hiúz",
        "6": "Korszak|Ázsiai vadkutya|Dól|Fülesróka|Szavannaróka|Ezüstróka|Tibeti homokróka|Karmos hiúz",
        "7": "Andoki hegyimacska|Borbuz|Mocsári hiúz|Halászmacska|Rozsdafoltos macska|Homoki macska|Fekete-lábú macska|Szemes róka"
      },
      "aliases": {
        "oroszlan": "Oroszlán",
        "leopard": "Leopárd",
        "gepard": "Gepárd",
        "roka": "Róka",
        "hiuz": "Hiúz",
        "fennek": "Sivatagi róka"
      }
    },
    {
      "id": "krn_alt_dolog_amit_a_borodre_ragasztasz",
      "group": "altalanos",
      "topicTag": "home",
      "style": "creative",
      "prompt": "Dolog, amit a bőrödre ragasztasz, majd később lehúzol",
      "hint": "Pl. ragtapasz, matrica, tapasz vagy kozmetikai maszk",
      "person": false,
      "wikiHints": [
        "ragtapasz",
        "tapasz",
        "matrica",
        "bor",
        "kozmetika",
        "maszk"
      ],
      "enWikiHints": [
        "bandage",
        "plaster",
        "sticker",
        "patch",
        "mask"
      ],
      "tiers": {
        "1": "Ragtapasz|Sebtapasz|Leukoplaszt|Kineziológiai tapasz|Pattanástapasz|Gyantacsík|Lemosható tetoválás",
        "2": "Fájdalomcsillapító tapasz|Hőtapasz|Vízhólyagtapasz|Mitesszer-eltávolító tapasz|Matrica|Fátyolmaszk|Szemmaszk",
        "3": "Nikotintapasz|Fogamzásgátló tapasz|Feszesítő tapasz|Szempillaspirál-védő|Sminkmatrica|Arcmaszk|Gyermekmatrica|Húsvéti matrica",
        "4": "Lázcsillapító tapasz|Köhögéscsillapító tapasz|Orrmatrica|Horkolásgátló tapasz|Mellbimbótapasz|Melltartótapasz|Szilikon tapasz|Kötés",
        "5": "Bőrbarát ragasztó|Céltapasz|Bemelegítő tapasz|Hűtőtapasz|Vízálló tapasz|Gézlap|Ragasztószalag|Cellux",
        "6": "Körömmatrica|Festőszalag|Szigetelőszalag|Tépőzár|Blyszter tapasz|Aromaterápiás tapasz|Vitamin tapasz|Gyógytapasz",
        "7": "EKG-elektróda|Ragasztós szenzor|Glükózszintmérő szenzor|Környezetvédelmi matrica|Csillogó strassz|Fémfólia matrica|Kézfejre ragasztott cetli|Színtapasz"
      },
      "aliases": {
        "sebtapasz": "Sebtapasz",
        "leukoplaszt": "Leukoplaszt",
        "kineziotapasz": "Kineziológiai tapasz",
        "pattanastapasz": "Pattanástapasz",
        "tetovalas": "Lemosható tetoválás",
        "gyantacsik": "Gyantacsík"
      }
    },
    {
      "id": "krn_alt_gyumolcs_vagy_zoldseg_ami_belul",
      "group": "altalanos",
      "topicTag": "food",
      "style": "creative",
      "prompt": "Gyümölcs vagy zöldség, ami belül fehér",
      "hint": "Pl. alma, banán, krumpli, karfiol vagy retek",
      "person": false,
      "wikiHints": [
        "gyumolcs",
        "zoldseg",
        "feher",
        "alma",
        "banan",
        "karfiol"
      ],
      "enWikiHints": [
        "white fruit",
        "white vegetable",
        "apple",
        "banana",
        "cauliflower"
      ],
      "tiers": {
        "1": "Alma|Banán|Körte|Burgonya|Karfiol|Retek|Hagyma",
        "2": "Fokhagyma|Kókuszdió|Gomba|Csiperkegomba|Karalábé|Zeller|Fehérrépa",
        "3": "Uborka|Cukkini|Padlizsán|Articsóka|Póréhagyma|Licsi|Mangosztán|Sárkánygyümölcs",
        "4": "Birs|Birsalma|Naspolya|Paszternák|Torma|Édeskömény|Káposzta|Fehér spárga",
        "5": "Hónapos retek|Jégcsapretek|Fekete retek|Vöröshagyma|Mogyoróhagyma|Tarlórépa|Kínai kel|Cikória",
        "6": "Kígyóuborka|Laskagomba|Júda füle|Csicseriborsó|Fehér bab|Hosszú fehér retek|Rambután|Süvegcukor cikória",
        "7": "Manióka|Taro|Batáta fehér húsú|Jamgyökér|Csicsóka|Gyömbér|Lótuszgyökér|Fehér eperfa termés"
      },
      "aliases": {
        "krumpli": "Burgonya",
        "kokusz": "Kókuszdió",
        "csiperke": "Csiperkegomba",
        "zeller": "Zeller",
        "feherrepa": "Fehérrépa",
        "pitaya": "Sárkánygyümölcs"
      }
    },
    {
      "id": "krn_alt_rantott_vagy_sult_csirkes_etel",
      "group": "altalanos",
      "topicTag": "food",
      "style": "concrete",
      "prompt": "Rántott vagy sült csirkés étel",
      "hint": "Pl. rántott csirkemell, csirkeszárny, nugget vagy sült csirke",
      "person": false,
      "wikiHints": [
        "csirke",
        "rantott csirke",
        "sult csirke",
        "csirkeszarny",
        "nuggets",
        "etel"
      ],
      "enWikiHints": [
        "fried chicken",
        "roast chicken",
        "chicken wings",
        "chicken nuggets"
      ],
      "tiers": {
        "1": "Rántott csirkemell|Sült csirke|Csirkeszárny|Csirkefalatok|Rántott csirkecomb|Sült csirkecomb|Csirkeburger",
        "2": "Chicken nuggets|Ropogós csirkecsík|BBQ csirkeszárny|Csípős csirkeszárny|Kijevi csirke|Gordon bleu|Csirkés wrap",
        "3": "Szezámmagos csirke|Cornflakes-es csirke|Pácolt csirke|Mézes-mustáros csirke|Fokhagymás csirkecomb|Grill csirke|Csirkesaslik|Csirkerolád",
        "4": "Tepsis csirke|Krakowi csirke|Fokhagymás-tejfölös csirke|Rántott csirkemáj|Rántott csirkezúza|Csirkés tortilla|Csirkés quesadilla|Teriyaki csirke",
        "5": "KFC csirkeszárny|Buffalo wings|Karaage|Katsu csirke|Tikka masala csirke|Tandoori csirke|Csirke nyárs|Csirke pörkölt sült verzió",
        "6": "Töltött csirke|Sajtkrémmel töltött csirkemell|Sonkával-sajttal töltött csirke|Bacönös csirkemell|Párizsi csirkemell|Bakonyi csirke|Cézár saláta csirkével|Csirkesült",
        "7": "Popcorn chicken|Panko morzsás csirke|Tempura csirke|Csirke strips|Sült csirkefarhát|Zöldségágyon sült csirke|Aszalt szilvás csirkemell|Gombás csirkerolád"
      },
      "aliases": {
        "nuggets": "Chicken nuggets",
        "rantott csirke": "Rántott csirkemell",
        "csirkeszarny": "Csirkeszárny",
        "kijevi": "Kijevi csirke",
        "gordon bleu": "Gordon bleu",
        "buffalo": "Buffalo wings"
      }
    },
    {
      "id": "krn_alt_termeszetesen_kek_lila_vagy_piro",
      "group": "altalanos",
      "topicTag": "nature",
      "style": "creative",
      "prompt": "Természetesen kék, lila vagy piros virág",
      "hint": "Pl. rózsa, levendula, pipacs, nefelejcs vagy tulipán",
      "person": false,
      "wikiHints": [
        "virag",
        "kek virag",
        "lila virag",
        "piros virag",
        "noveny",
        "kert"
      ],
      "enWikiHints": [
        "flower",
        "red flower",
        "purple flower",
        "blue flower",
        "botany"
      ],
      "tiers": {
        "1": "Rózsa|Pipacs|Tulipán|Levendula|Nefelejcs|Ibolya|Orgona",
        "2": "Búzavirág|Hortenzia|Orchidea|Írisz|Nőszirom|Krókusz|Jácint",
        "3": "Muskátli|Szegfű|Dália|Krizantém|Begónia|Petúnia|Hibiszkusz|Liliom",
        "4": "Babarózsa|Százszorszép|Pünkösdirózsa|Árvácska|Szarkaláb|Kankalin|Hajnalka|Vérfű",
        "5": "Klematisz|Kékcsillag|Harangvirág|Kikerics|Veronika|Ördögszem|Tátika|Körömvirág",
        "6": "Bíbor kasvirág|Zsálya|Macskamenta|Csarab|Alpenrózsa|Rhododendron|Kamélia|Vörös lóhere",
        "7": "Tűzliliom|Kék golgotavirág|Sarkantyúka|Kék len|Gyöngyike|Ciklámen|Százlevelű rózsa|Törökszegfű"
      },
      "aliases": {
        "rozsa": "Rózsa",
        "levendula": "Levendula",
        "tulipan": "Tulipán",
        "orchidea": "Orchidea",
        "muskatli": "Muskátli",
        "orgona": "Orgona"
      }
    },
    {
      "id": "krn_alt_feherjedus_etel_vagy_alapanyag",
      "group": "altalanos",
      "topicTag": "food",
      "style": "concrete",
      "prompt": "Fehérjedús étel vagy alapanyag",
      "hint": "Pl. csirkemell, tojás, túró, lencse vagy lazac",
      "person": false,
      "wikiHints": [
        "feherje",
        "taplalkozas",
        "etel",
        "csirkemell",
        "tojas",
        "turo"
      ],
      "enWikiHints": [
        "protein",
        "high protein",
        "food",
        "nutrition",
        "muscle"
      ],
      "tiers": {
        "1": "Csirkemell|Tojás|Túró|Marhahús|Tonhal|Lazac|Görög joghurt",
        "2": "Lencse|Csicseriborsó|Bab|Tofu|Sajt|Pulykamell|Fehérjepor",
        "3": "Mandula|Mogyoró|Dió|Mogyoróvaj|Sertéskaraj|Garnélarák|Kagyló|Tej",
        "4": "Quinoa|Zabpehely|Edamame|Szójabab|Tempeh|Szejtán|Cottage cheese|Kefir",
        "5": "Kender|Chia mag|Tökmag|Lenmag|Kacsa|Vadhús|Szardínia|Makréla",
        "6": "Skyr|Mozzarella|Parmezán|Borsó|Fekete bab|Vöröslencse|Hajdina|Amaránt",
        "7": "Spirulina|Élesztőpehely|Kollagén|Protein szelet|Kázin|Tojásfehérje|Máj|Szív"
      },
      "aliases": {
        "tojas": "Tojás",
        "turo": "Túró",
        "csirke": "Csirkemell",
        "mogyorovaj": "Mogyoróvaj",
        "protein": "Fehérjepor",
        "skyr": "Skyr"
      }
    },
    {
      "id": "krn_alt_asasra_hasznalt_szerszam",
      "group": "altalanos",
      "topicTag": "home",
      "style": "concrete",
      "prompt": "Ásásra használt szerszám",
      "hint": "Pl. ásó, lapát, csákány, kapa vagy markoló",
      "person": false,
      "wikiHints": [
        "szerszam",
        "aso",
        "lapat",
        "csakany",
        "kapa",
        "kerteszet"
      ],
      "enWikiHints": [
        "digging tool",
        "shovel",
        "spade",
        "pickaxe",
        "excavator"
      ],
      "tiers": {
        "1": "Ásó|Lapát|Csákány|Kapa|Kisásó|Földfúró|Markoló",
        "2": "Kotró|Kotelapát|Gereblye|Kerti villa|Ásóvilla|Kultivátor|Gyökérvágó",
        "3": "Gödörásó|Ültetőfa|Kézi ásó|Kézi kapa|Bozótírtó|Feszítővas|Bontókalapács|Csatornaásó",
        "4": "Szénás villa|Kotrógép|Buldózer|Exkavátor|Teleszkópos ásó|Összecsukható ásó|Gyalogsági ásó|Árokásó",
        "5": "Vakondcsapda-ásó|Fúrószár|Tőzegvágó|Sárkapa|Porhanyító|Lépcsőző kapa|Kettős ásó|Kézi talajfúró",
        "6": "Kőműveskanál|Jégcsákány|Homokozó lapát|Kagyló|Gém|Vályogvágó|Véső|Bányászcsákány",
        "7": "Geológiai kalapács|Régészeti ecset|Spakli|Vakolatkaparó|Földkeverő|Szántóvas|Eke|Sarkantyú"
      },
      "aliases": {
        "aso": "Ásó",
        "lapat": "Lapát",
        "csakany": "Csákány",
        "kapa": "Kapa",
        "markolo": "Markoló",
        "exkavator": "Exkavátor"
      }
    },
    {
      "id": "krn_alt_kerekek_nelkuli_jarmu",
      "group": "altalanos",
      "topicTag": "vehicle",
      "style": "creative",
      "prompt": "Kerekek nélküli jármű",
      "hint": "Pl. hajó, szán, repülő, siklóernyő vagy tengeralattjáró",
      "person": false,
      "wikiHints": [
        "jarmu",
        "hajo",
        "szan",
        "tengeralattjaro",
        "helikopter",
        "kozlekedes"
      ],
      "enWikiHints": [
        "vehicle",
        "boat",
        "sled",
        "submarine",
        "hovercraft"
      ],
      "tiers": {
        "1": "Hajó|Csónak|Szán|Szánkó|Kajak|Kenu|Tengeralattjáró",
        "2": "Helikopter|Légpárnás hajó|Hőlégballon|Vitorlás|Tutaj|Kutyaszán|Lovasszán",
        "3": "Motorcsónak|Jet-ski|SUP|Gondola|Komp|Yacht|Siklóernyő|Vitorlázórepülő",
        "4": "Űrhajó|Rakéta|Űrsikló|Léghajó|Zeppelin|Hódeszka|Sílec|Síkabát",
        "5": "Bob|Szkeleton|Curling-kő|Katamarán|Kite-szörf|Vízisí|Wakeboard|Vízijármű",
        "6": "Sikló|Hegyi felvonó|Libegő|Kötélpálya|Gondolafelvonó|Maglev vonat|Monorail|Űrállomás",
        "7": "Gyorsvonat mágneses|Jégszán|Hótaposó|Vitorlás szán|Víkingszán|Hókotró talpas|Lánctalpas jármű|Pirog"
      },
      "aliases": {
        "szanko": "Szánkó",
        "helikopter": "Helikopter",
        "holegballon": "Hőlégballon",
        "urhajo": "Űrhajó",
        "tengeralattjaro": "Tengeralattjáró",
        "libego": "Libegő"
      }
    },
    {
      "id": "krn_alt_jegyzetelesre_vagy_irasra_valo_a",
      "group": "altalanos",
      "topicTag": "tech",
      "style": "concrete",
      "prompt": "Jegyzetelésre vagy írásra való app",
      "hint": "Pl. Notion, Google Keep, Apple Notes vagy Word",
      "person": false,
      "wikiHints": [
        "jegyzeteles",
        "alkalmazas",
        "irodai szoftver",
        "szovegszerkeszto",
        "telefon",
        "app"
      ],
      "enWikiHints": [
        "note taking app",
        "writing app",
        "notion",
        "evernote",
        "google keep"
      ],
      "tiers": {
        "1": "Google Keep|Apple Notes|Microsoft Word|Google Docs|Notion|OneNote|Evernote",
        "2": "Samsung Notes|Obsidian|Notepad|Jegyzettömb|WordPad|Pages|LibreOffice Writer",
        "3": "Bear|Simplenote|Zoho Notebook|Dropbox Paper|Coda|Trello|GoodNotes|Notability",
        "4": "Scrivener|Ulysses|Joplin|Standard Notes|Typora|Roam Research|Logseq|Craft",
        "5": "Todoist|Any.do|TickTick|ColorNote|FiiNote|Squid|Inkodo|Nebo",
        "6": "Quip|Slite|ClickUp|Monday|Asana|Substack|Medium|Ghost",
        "7": "Vim|Emacs|Sublime Text|VS Code|Drafts|iA Writer|Day One|Journey"
      },
      "aliases": {
        "word": "Microsoft Word",
        "docs": "Google Docs",
        "keep": "Google Keep",
        "notion": "Notion",
        "onenote": "OneNote",
        "obsidian": "Obsidian"
      }
    },
    {
      "id": "krn_alt_elo_szinpadi_musor_vagy_eloadas",
      "group": "altalanos",
      "topicTag": "music",
      "style": "creative",
      "prompt": "Élő színpadi műsor vagy előadás",
      "hint": "Pl. színházi előadás, koncert, stand-up vagy balett",
      "person": false,
      "wikiHints": [
        "szinhaz",
        "koncert",
        "eloadas",
        "opera",
        "balett",
        "musical"
      ],
      "enWikiHints": [
        "live show",
        "stage performance",
        "concert",
        "theater",
        "opera"
      ],
      "tiers": {
        "1": "Koncert|Színház|Musical|Opera|Balett|Stand-up comedy|Cirkusz",
        "2": "Operett|Kabaré|Fesztivál|Bábszínház|Szimfonikus koncert|Rockkoncert|Pódiumest",
        "3": "Improvizációs est|Pantomim|Bűvészmutatvány|Táncház|Néptáncest|Gálaműsor|Felolvasóest|Monodráma",
        "4": "Kóruskoncert|Oratórium|Revue|Varieté|Bárzene|Jazzest|Slam poetry|Díjátadó",
        "5": "Szilveszteri műsor|Jótékonysági koncert|Állófogadásos est|Karmesteri hangverseny|Kamarazene|Versmondó est|Zsonglőr show|Tűzzsonglőr",
        "6": "Kísérleti színház|Utcaszínház|Performance|Kabaréjelenet|Paródiaest|Szinkronest|Rádiókabaré felvétel|Tehetségkutató élő show",
        "7": "Bábelőadás|Szoborjáték|Műjégshow|Delfinshow|Kutyashow|Fáklyás felvonulás|Dudaest|Kvartett"
      },
      "aliases": {
        "standup": "Stand-up comedy",
        "koncert": "Koncert",
        "szinhaz": "Színház",
        "musical": "Musical",
        "kabare": "Kabaré",
        "slam": "Slam poetry"
      }
    },
    {
      "id": "krn_alt_dolog_ami_rajta_van_az_elelmisze",
      "group": "altalanos",
      "topicTag": "food",
      "style": "creative",
      "prompt": "Dolog, ami rajta van az élelmiszerek tápérték-táblázatán",
      "hint": "Pl. energia, zsír, szénhidrát, cukor, fehérje vagy só",
      "person": false,
      "wikiHints": [
        "tapertek",
        "elelmiszer",
        "kaloria",
        "szenhidrat",
        "zsir",
        "feherje"
      ],
      "enWikiHints": [
        "nutrition facts",
        "calories",
        "carbohydrates",
        "fat",
        "protein"
      ],
      "tiers": {
        "1": "Energia|Zsír|Szénhidrát|Cukor|Fehérje|Só|Rost",
        "2": "Kalória|Kilojoule|Telített zsírsavak|Nátrium|Koleszterin|Vitamin|Ásványi anyag",
        "3": "Telítetlen zsírsavak|Transzzsír|Keményítő|Poliolok|Élelmi rost|Allergén|Kalcium|Vas",
        "4": "C-vitamin|D-vitamin|B-vitamin|Magnézium|Kálium|Cink|Foszfor|Jód",
        "5": "E-vitamin|K-vitamin|Folsav|Niacin|Riboflavin|Tiamin|B12-vitamin",
        "6": "Omega-3|Omega-6|Glükóz|Fruktóz|Szacharóz|Laktóz|Tápanyagérték|Napi beviteli érték",
        "7": "Referencia beviteli érték|RI%|Adagméret|100 g-ban|Egység|Szelén|Réz|Mangán"
      },
      "aliases": {
        "kcal": "Kalória",
        "szenhidrat": "Szénhidrát",
        "zsir": "Zsír",
        "feherje": "Fehérje",
        "cukor": "Cukor",
        "so": "Só"
      }
    },
    {
      "id": "krn_alt_szosz_az_azsiai_konyhabol",
      "group": "altalanos",
      "topicTag": "food",
      "style": "concrete",
      "prompt": "Szósz az ázsiai konyhából",
      "hint": "Pl. szójaszósz, teriyaki, wasabi, sriracha vagy édes-savanyú",
      "person": false,
      "wikiHints": [
        "azsiai konyha",
        "szosz",
        "szojaszoz",
        "teriyaki",
        "sriracha",
        "wasabi"
      ],
      "enWikiHints": [
        "asian sauce",
        "soy sauce",
        "teriyaki",
        "sriracha",
        "hoisin"
      ],
      "tiers": {
        "1": "Szójaszósz|Teriyaki szósz|Édes-savanyú szósz|Sriracha|Wasabi|Osztrigaszósz|Halszósz",
        "2": "Hoisin szósz|Szilvaszósz|Szezámszósz|Chili olaj|Csípős chili szósz|Curry paszta|Kókusztej",
        "3": "Miso paszta|Yakisoba szósz|Tamari|Ponzu|Gochujang|Susam olaj|Gyömbéres szósz|Rizsecet",
        "4": "Sambal oelek|Fekete bab szósz|Fokhagymás szósz|Mogyorószósz|Satay szósz|Sweet chili|Goma|Yuzu szósz",
        "5": "Kewpie majonéz|Tonkatsu szósz|Okonomiyaki szósz|Dashi|Mirin|Szaké|Körte szósz|Szecsuáni szósz",
        "6": "Ketchup manis|Kecap asin|Nuoc cham|Nam pla|Shrimp paste|Laksa paszta|Tamarind szósz|Vörös curry",
        "7": "Zöld curry|Sárga curry|Unagi szósz|Tare szósz|Ssamjang|Doenjang|Shichimi|Chili crisp"
      },
      "aliases": {
        "sojaszosz": "Szójaszósz",
        "teriyaki": "Teriyaki szósz",
        "sriracha": "Sriracha",
        "wasabi": "Wasabi",
        "hoisin": "Hoisin szósz",
        "sweet chili": "Sweet chili"
      }
    },
    {
      "id": "krn_alt_kartya_ami_a_penztarcadban_lehet",
      "group": "altalanos",
      "topicTag": "home",
      "style": "creative",
      "prompt": "Kártya, ami a pénztárcádban lehet",
      "hint": "Pl. bankkártya, személyi igazolvány, diákigazolvány vagy hűségkártya",
      "person": false,
      "wikiHints": [
        "kartya",
        "penztarca",
        "bankkartya",
        "szemelyi",
        "igazolvany",
        "husegkartya"
      ],
      "enWikiHints": [
        "wallet card",
        "credit card",
        "id card",
        "loyalty card",
        "license"
      ],
      "tiers": {
        "1": "Bankkártya|Személyi igazolvány|Lakcímkártya|TAJ-kártya|Jogosítvány|Diákigazolvány|Hűségkártya",
        "2": "Hitelkártya|SZÉP-kártya|Bérlet|Vásárlási utalvány|Ajándékkártya|Könyvtárjegy|Adókártya",
        "3": "Névjegykártya|Belépőkártya|Üzemanyagkártya|Munkáltatói igazolvány|Kártyanaptár|SuperShop kártya|Tesco Clubcard|DM kártya",
        "4": "IKEA Family kártya|Rossmann kártya|Lidl Plus|Decathlon kártya|MÁV bérlet|Országbérlet|Vármegyebérlet|Mozikártya",
        "5": "Egészségpénztári kártya|Nyugdíjas igazolvány|Mozgássérült igazolvány|Európai Egészségbiztosítási Kártya|Útlevélkártya|Klubkártya|Parkolókártya|Zöldkártya",
        "6": "VIP-kártya|Konditerem bérlet|Kávézós pecsétkártya|Törzsvásárlói kártya|Kuponkártya|SIM-kártya|Memóriakártya|Ajándékutalvány",
        "7": "Fotókártya|Telefonkártya|Hotelkulcs-kártya|Rádiókártya|Horgászjegy|Vadászjegy|Szakszervezeti kártya|Kereskedelmi kártya"
      },
      "aliases": {
        "szemelyi": "Személyi igazolvány",
        "jogsi": "Jogosítvány",
        "taj": "TAJ-kártya",
        "diak": "Diákigazolvány",
        "szep kartya": "SZÉP-kártya",
        "lakcim": "Lakcímkártya"
      }
    },
    {
      "id": "krn_alt_sport_ahol_el_kell_kapni_a_labda",
      "group": "altalanos",
      "topicTag": "sport",
      "style": "creative",
      "prompt": "Sport, ahol el kell kapni a labdát",
      "hint": "Pl. kézilabda, amerikai foci, baseball, röplabda vagy kosárlabda",
      "person": false,
      "wikiHints": [
        "sport",
        "labda",
        "kezilabda",
        "kosarlabda",
        "baseball",
        "roplabda"
      ],
      "enWikiHints": [
        "ball sport",
        "handball",
        "basketball",
        "baseball",
        "rugby"
      ],
      "tiers": {
        "1": "Kézilabda|Kosárlabda|Amerikai foci|Baseball|Rögbi|Vízilabda|Kidobós",
        "2": "Strandkézilabda|Softball|Krikett|Netball|Korball|Ultimate frisbee|Gaelic football",
        "3": "Ausztrál foci|Lacrosse|Flag football|Touch rugby|Strandfoci|Labdarúgás|Teremlabdarúgás|Futsal",
        "4": "Korfball|Kézilabda kapusposzt|Vízilabda kapus|Tchoukball|Bossaball|Gólball|Kerekesszékes kosárlabda|Strandkosárlabda",
        "5": "Röplabda|Strandröplabda|Fistball|Sepak takraw|Kin-Ball|Speedball|Rounders|Pesäpallo",
        "6": "Víz alatti rögbi|Kerekesszékes rögbi|Hurling|Camogie|Sáncjáték|Ütőlabda|Szivacslabdázás|Díjmentes dobóverseny",
        "7": "Kiszorítós|Labdázás|Célbadobás|Zsonglőrködés|Passzolás|Cikázás|Frizbi|Pöttyöslabda"
      },
      "aliases": {
        "kezi": "Kézilabda",
        "kosar": "Kosárlabda",
        "nfl": "Amerikai foci",
        "rogbi": "Rögbi",
        "vizilabda": "Vízilabda",
        "kidobos": "Kidobós"
      }
    },
    {
      "id": "krn_alt_olyan_gyumolcs_amit_nyersen_es_s",
      "group": "altalanos",
      "topicTag": "food",
      "style": "creative",
      "prompt": "Olyan gyümölcs, amit nyersen és sütve is szoktunk enni",
      "hint": "Pl. alma, körte, szilva, barack, banán vagy ananász",
      "person": false,
      "wikiHints": [
        "gyumolcs",
        "sult gyumolcs",
        "alma",
        "korte",
        "szilva",
        "barack"
      ],
      "enWikiHints": [
        "baked fruit",
        "roasted fruit",
        "apple",
        "pear",
        "peach"
      ],
      "tiers": {
        "1": "Alma|Körte|Szilva|Őszibarack|Sárgabarack|Banán|Ananász",
        "2": "Meggy|Cseresznye|Eper|Málna|Áfonya|Birs|Füge",
        "3": "Mangó|Narancs|Citrom|Grapefruit|Szőlő|Birsalma|Datolya|Kókuszdió",
        "4": "Rebarbara|Nektarin|Sárgadinnye|Görögdinnye|Egres|Ribizli|Szeder|Naspolya",
        "5": "Kivi|Papaja|Maracuja|Kaki|Datolyaszilva|Gránátalma|Avokádó|Fekete szeder",
        "6": "Kókusz|Banánchips|Sütőtök|Gesztenye|Sült banán|Vörös áfonya|Fekete áfonya|Som",
        "7": "Kumkvat|Mandarin|Pomelo|Licsi|Csillaggyümölcs|Guava|Fügefa termése|Sárkánygyümölcs"
      },
      "aliases": {
        "barack": "Őszibarack",
        "birs": "Birs",
        "datolya": "Datolya",
        "fuge": "Füge",
        "ananasz": "Ananász",
        "mango": "Mangó"
      }
    },
    {
      "id": "krn_alt_kezmuves_hobbi_amivel_ajandekot",
      "group": "altalanos",
      "topicTag": "hobby",
      "style": "creative",
      "prompt": "Kézműves hobbi, amivel ajándékot is csinálhatsz",
      "hint": "Pl. kötés, horgolás, hímzés, gyertyakészítés vagy kerámia",
      "person": false,
      "wikiHints": [
        "kezmuves",
        "hobbi",
        "ajandek",
        "kotes",
        "horgolas",
        "keramia"
      ],
      "enWikiHints": [
        "craft hobby",
        "diy gift",
        "knitting",
        "crochet",
        "pottery"
      ],
      "tiers": {
        "1": "Kötés|Horgolás|Hímzés|Gyertyakészítés|Szappankészítés|Festés|Rajzolás",
        "2": "Kerámiázás|Fazekasság|Ékszerkészítés|Gyöngyfűzés|Makramé|Decoupage|Origami",
        "3": "Varrás|Fafaragás|Bőrművesség|Üvegfestés|Selyemfestés|Kalligráfia|Scrapbook|Gipszöntés",
        "4": "Szövés|Nemezelés|Foltfedés|Patchwork|Quilling|Tűnemezelés|Horgolt figura|Amigurumi",
        "5": "Fémöntés|Zománcozás|Fonalgrafika|Kavicsfestés|Kötényvarrás|Gyurmaékszer|Süthető gyurma|Műgyanta ékszer",
        "6": "Környezetbarát kozmetikum|Fürdőbomba készítés|Illatgyertya|Kosárfonás|Csuhézás|Tojásfestés|Fűzés|Könyvkötés",
        "7": "Bélyegzőkészítés|Linómetszet|Pirográfia|Kézzel írt képeslap|Fotóalbum|Bútorfelújítás|Mozaikozás|Virágkötészet"
      },
      "aliases": {
        "kotes": "Kötés",
        "horgolas": "Horgolás",
        "makrame": "Makramé",
        "origami": "Origami",
        "gyertya": "Gyertyakészítés",
        "keramia": "Kerámiázás"
      }
    },
    {
      "id": "krn_alt_eheto_gombafajta",
      "group": "altalanos",
      "topicTag": "food",
      "style": "concrete",
      "prompt": "Ehető gombafajta",
      "hint": "Pl. csiperke, vargánya, rókagomba, laskagomba vagy shiitake",
      "person": false,
      "wikiHints": [
        "eheto gomba",
        "gomba",
        "csiperke",
        "varganya",
        "rokagomba",
        "laskagomba"
      ],
      "enWikiHints": [
        "edible mushroom",
        "mushroom",
        "porcini",
        "chanterelle",
        "shiitake"
      ],
      "tiers": {
        "1": "Csiperkegomba|Vargánya|Rókagomba|Laskagomba|Shiitake|Őzlábgomba|Szarvasgomba",
        "2": "Nagy őzlábgomba|Sárga rókagomba|Barna csiperke|Portobello|Ízletes vargánya|Kucsmagomba|Trombitagomba",
        "3": "Szekfűgomba|Gyűrűs tuskógomba|Mezei szegfűgomba|Sötét trombitagomba|Galambgomba|Császárgalóca|Ördögszekér-laskagomba|Kígyógomba",
        "4": "Enoki|Maitake|Oroszlánsörény gomba|Shimeji|Fafülgomba|Júdásfülegomba|Tintagomba|Gyapjas tintagomba",
        "5": "Barna tinóru|Érdesnyelű tinóru|Nyárfa érdestinóru|Királytinóru|Vöröses nyálkásgomba|Kékpereszke|Lila pereszke|Május pereszke",
        "6": "Óriáspöfeteg|Bimbós pöfeteg|Süveg-kucsmagomba|Fehér szarvasgomba|Nyári szarvasgomba|Fekete szarvasgomba|Kenyérgomba|Pecsétviaszgomba",
        "7": "Vörösödő őzlábgomba|Barna nyálkásgomba|Fűzfa-laskagomba|Kárminpiros galambgomba|Zöldike galambgomba|Sárga gévagomba|Júda füle|Húsos gomba"
      },
      "aliases": {
        "csiperke": "Csiperkegomba",
        "varganya": "Vargánya",
        "rokagomba": "Rókagomba",
        "laska": "Laskagomba",
        "szarvasgomba": "Szarvasgomba",
        "ozlab": "Őzlábgomba"
      }
    },
    {
      "id": "krn_alt_disney_hercegno",
      "group": "altalanos",
      "topicTag": "film",
      "style": "concrete",
      "prompt": "Disney-hercegnő",
      "hint": "Pl. Hófehérke, Hamupipőke, Belle, Ariel vagy Elsa",
      "person": false,
      "wikiHints": [
        "disney",
        "hercegno",
        "mese",
        "animacio",
        "film",
        "karakter"
      ],
      "enWikiHints": [
        "disney princess",
        "animation",
        "fairy tale",
        "movie character"
      ],
      "tiers": {
        "1": "Hófehérke|Hamupipőke|Ariel|Belle|Jázmin|Mulan|Aranyhaj",
        "2": "Elsa|Anna|Csipkerózsika|Auróra|Pocahontas|Tiana|Merida",
        "3": "Vaiana|Moana|Raya|Megara|Esmeralda|Kida|Giselle",
        "4": "Vanellope|Anasztázia|Nala|Sarabi|Lilo|Mulan hercegnő|Szófia",
        "5": "Elena|Elena hercegnő|Maid Marian|Susi|Tinkerbell|Csingiling|Jane|Wendy",
        "6": "Kígyó hercegnő|Hófehérke anyja|Tiana hercegnő|Bambi anyja|Alice|Szörnyella|Félicité|Arabella",
        "7": "Raya harcos|Asha|Kincsvadász|Eilonwy|Bibi|Királylány|Évi|Tündér"
      },
      "aliases": {
        "hofeherke": "Hófehérke",
        "hamupipoke": "Hamupipőke",
        "aranyhaj": "Aranyhaj",
        "csipkerozsika": "Csipkerózsika",
        "moana": "Moana",
        "vaiana": "Vaiana"
      }
    },
    {
      "id": "krn_alt_haztaji_allat",
      "group": "altalanos",
      "topicTag": "animal",
      "style": "concrete",
      "prompt": "Háztáji állat",
      "hint": "Pl. tyúk, kacsa, sertés, tehén, ló vagy juh",
      "person": false,
      "wikiHints": [
        "haztaji",
        "haziallat",
        "haszonallat",
        "tyuk",
        "diszno",
        "tehen"
      ],
      "enWikiHints": [
        "farm animal",
        "livestock",
        "poultry",
        "cattle",
        "pig"
      ],
      "tiers": {
        "1": "Tyúk|Kakas|Sertés|Disznó|Tehén|Ló|Juh",
        "2": "Kecske|Kacsa|Liba|Pulyka|Nyúl|Kutya|Macska",
        "3": "Szamár|Öszvér|Bivaly|Bárány|Malac|Csirke|Csikó|Gyöngytyúk",
        "4": "Fürj|Galamb|Páva|Fácán|Strucc|Emu|Méh|Selyemhernyó",
        "5": "Hízó|Koca|Kan|Bika|Üsző|Borjú|Gida|Bak",
        "6": "Kappan|Jérce|Gácsér|Gúnár|Jerke|Kos|Csődör|Kanca",
        "7": "Mangalica|Rackajuh|Szürkemarha|Magyar tarka|Hucul ló|Nóniusz|Kiskakas|Házinyúl"
      },
      "aliases": {
        "diszno": "Disznó",
        "tehen": "Tehén",
        "tyuk": "Tyúk",
        "mangalica": "Mangalica",
        "birka": "Juh",
        "malac": "Malac"
      }
    },
    {
      "id": "krn_alt_klasszikus_mese_amit_minden_gyer",
      "group": "altalanos",
      "topicTag": "film",
      "style": "creative",
      "prompt": "Klasszikus mese, amit minden gyerek ismer",
      "hint": "Pl. Piroska és a farkas, Hófehérke, Hamupipőke vagy Vuk",
      "person": false,
      "wikiHints": [
        "mese",
        "klasszikus mese",
        "nepmese",
        "gyerek",
        "piroska",
        "hofeherke"
      ],
      "enWikiHints": [
        "fairy tale",
        "classic story",
        "children story",
        "grimm"
      ],
      "tiers": {
        "1": "Piroska és a farkas|Hófehérke|Hamupipőke|Jancsi és Juliska|A három kismalac|Csipkerózsika|Borsószem királykisasszony",
        "2": "A farkas és a hét kecskegida|A csúnya kiskacsa|A brémai muzsikusok|A szépség és a szörnyeteg|Pinokkió|Aladdin|A kis hableány",
        "3": "Aranyhaj|Rumpelstiltskin|A császár új ruhája|A békakirály|A kis gyufaárus lány|Hüvelyk Matyi|Babszem Jankó|Vuk",
        "4": "Ludas Matyi|A kiskakas gyémánt félkrajcárja|Fehérlófia|A só|A kőleves|Az égig érő paszuly|Holle anyó|A kék madár",
        "5": "A tücsök és a hangya|A róka és a holló|A teknős és a nyúl|Märchen|Alice Csodaországban|Pán Péter|Óz, a nagy varázsló|Dzsungel könyve",
        "6": "Bambi|Dumbo|Oroszlánkirály|A hat hattyú|A tizenkét táncoló királylány|Az ezüst tó|Tündér Ilona|Csinibaba",
        "7": "Róka Rudi|Mézga család|Frakk|A nagy ho-ho-horgász|Pom Pom|Süsü, a sárkány|Vízipók-csodapók|Mazsola és Tádé"
      },
      "aliases": {
        "piroska": "Piroska és a farkas",
        "jancsi": "Jancsi és Juliska",
        "vuk": "Vuk",
        "susu": "Süsü, a sárkány",
        "ludas matyi": "Ludas Matyi",
        "pinokkio": "Pinokkió"
      }
    },
    {
      "id": "krn_alt_marvel_film",
      "group": "altalanos",
      "topicTag": "film",
      "style": "concrete",
      "prompt": "Marvel-film",
      "hint": "Pl. Bosszúállók, Vasember, Pókember, Thor vagy Fekete Párduc",
      "person": false,
      "wikiHints": [
        "marvel",
        "szuperhos",
        "bosszuallok",
        "vasember",
        "pokember",
        "film"
      ],
      "enWikiHints": [
        "marvel",
        "mcu",
        "avengers",
        "iron man",
        "spider man"
      ],
      "tiers": {
        "1": "Bosszúállók|Vasember|Pókember|Thor|Amerika Kapitány|Fekete Párduc|Doctor Strange",
        "2": "Bosszúállók: Végjáték|Bosszúállók: Végtelen háború|A galaxis őrzői|Hangya|Fekete Özvegy|Deadpool|Rozsomák",
        "3": "Marvel Kapitány|Shang-Chi|Örökkévalók|A Hihetetlen Hulk|Vasember 2|Vasember 3|Thor: Ragnarök|Pókember: Hazatérés",
        "4": "Pókember: Idegenben|Pókember: Nincs hazaút|Amerika Kapitány: Polgárháború|Amerika Kapitány: A tél katonája|Bosszúállók: Ultron kora|A galaxis őrzői vol. 2.|A galaxis őrzői vol. 3.|Doctor Strange az őrület multiverzumában",
        "5": "Thor: Sötét világ|Thor: Szerelem és mennydörgés|A Hangya és a Darázs|Fekete Párduc 2.|Marvelek|Venom|X-Men|Fantasztikus Négyes",
        "6": "Deadpool és Rozsomák|Penge|Szellemlovas|Daredevil|Pókember: Irány a Pókverzum|Hulk|X-Men: Az elsők|Logan",
        "7": "Amerika Kapitány: Az első bosszúálló|A Hangya és a Darázs: Kvantumánia|Venom 2.|Morbius|Madame Web|Kraven|X-Men: Eljövendő múlt napjai|Az új mutánsok"
      },
      "aliases": {
        "endgame": "Bosszúállók: Végjáték",
        "infinity war": "Bosszúállók: Végtelen háború",
        "vasember": "Vasember",
        "pokember": "Pókember",
        "deadpool": "Deadpool",
        "avengers": "Bosszúállók"
      }
    },
    {
      "id": "krn_alt_harry_potter_szereplo",
      "group": "altalanos",
      "topicTag": "film",
      "style": "concrete",
      "prompt": "Harry Potter-szereplő",
      "hint": "Pl. Harry, Hermione, Ron, Dumbledore, Piton vagy Voldemort",
      "person": false,
      "wikiHints": [
        "harry potter",
        "szereplo",
        "roxfot",
        "varazslo",
        "hermione",
        "voldemort"
      ],
      "enWikiHints": [
        "harry potter",
        "character",
        "hogwarts",
        "dumbledore",
        "snape"
      ],
      "tiers": {
        "1": "Harry Potter|Hermione Granger|Ron Weasley|Albus Dumbledore|Perselus Piton|Voldemort|Draco Malfoy",
        "2": "Rubeus Hagrid|Sirius Black|Dobby|Minerva McGalagony|Neville Longbottom|Luna Lovegood|Ginny Weasley",
        "3": "Fred Weasley|George Weasley|Molly Weasley|Arthur Weasley|Remus Lupin|Bellatrix Lestrange|Lucius Malfoy|Hedvig",
        "4": "Cedric Diggory|Cho Chang|Nymphadora Tonks|Alastor Mordon|Dolores Umbridge|Horatius Lumpsluck|Dudley Dursley|Vernon Dursley",
        "5": "Petunia Dursley|Gilderoy Lockhart|Filius Flitwick|Pomona Bimba|Argus Frics|Peeves|Félig Fej Nélküli Nick|Vérbáró",
        "6": "Krum Viktor|Fleur Delacour|Narcissa Malfoy|Peter Pettigrew|Bartemius Kupor|Barty Kupor Jr.|Cornelius Caramel|Rufus Scrimgeour",
        "7": "Sybill Trelawney|Poppy Pomfrey|Madam Hooch|Oliver Wood|Seamus Finnigan|Dean Thomas|Lavender Brown|Colin Creevey"
      },
      "aliases": {
        "harry": "Harry Potter",
        "hermione": "Hermione Granger",
        "ron": "Ron Weasley",
        "piton": "Perselus Piton",
        "hagrid": "Rubeus Hagrid",
        "dobby": "Dobby"
      }
    },
    {
      "id": "krn_alt_valami_amit_megnyomsz_es_torteni",
      "group": "altalanos",
      "topicTag": "home",
      "style": "creative",
      "prompt": "Valami, amit megnyomsz, és történik valami",
      "hint": "Pl. villanykapcsoló, csengő, liftgomb, billentyű vagy távirányító",
      "person": false,
      "wikiHints": [
        "gomb",
        "kapcsolo",
        "csengo",
        "lift",
        "taviranyito",
        "billentyuzet"
      ],
      "enWikiHints": [
        "button",
        "switch",
        "doorbell",
        "keyboard",
        "remote"
      ],
      "tiers": {
        "1": "Villanykapcsoló|Csengő|Liftgomb|Bekapcsológomb|WC-öblítő|Távirányító|Kürtgomb",
        "2": "Billentyű|Egérgomb|Exponálógomb|Szundigomb|Vészfék|Pedál|Gázpedál",
        "3": "Fékpedál|Indítógomb|Reset gomb|Kávéfőző gomb|Mikró gomb|Kijelző|Érintőképernyő|Kürt",
        "4": "Kézi lámpa kapcsoló|Lámpa|Fényképezőgép gomb|Sűrítettlevegő-síp|Pánikgomb|Közlekedési lámpa gomb|Ablakemelő|Központi zár",
        "5": "Kijárat gomb|Sürgősségi gomb|Mosógép indítógomb|Számológép gomb|Kasszagép gomb|Kassza|Játékvezérlő gomb|Kontroller",
        "6": "Kotyogó szelep|Gáztűzhely gyújtó|Szelep|Nyomógombos toll|Kattintós toll|Tűzőgép|Lyukasztó|Pecsétnyomó",
        "7": "Duda|Hangerőszabályzó|Némítás gomb|Play gomb|Szünet gomb|Leállítás gomb|Törlés gomb|Enter"
      },
      "aliases": {
        "kapcsolo": "Villanykapcsoló",
        "csengo": "Csengő",
        "duda": "Duda",
        "enter": "Enter",
        "szundi": "Szundigomb",
        "taviranyito": "Távirányító"
      }
    },
    {
      "id": "krn_alt_targy_amit_a_zsebedben_hordasz",
      "group": "altalanos",
      "topicTag": "home",
      "style": "creative",
      "prompt": "Tárgy, amit a zsebedben hordasz",
      "hint": "Pl. telefon, kulcs, pénztárca, zsebkendő vagy fülhallgató",
      "person": false,
      "wikiHints": [
        "zseb",
        "targy",
        "telefon",
        "kulcs",
        "penztarca",
        "zsebkendo"
      ],
      "enWikiHints": [
        "pocket",
        "everyday carry",
        "phone",
        "keys",
        "wallet"
      ],
      "tiers": {
        "1": "Telefon|Kulcs|Pénztárca|Zsebkendő|Fülhallgató|Ajakbalzsam|Aprópénz",
        "2": "Bankkártya|Lakáskulcs|Slusszkulcs|Szájfény|Rágógumi|Toll|Bérlet",
        "3": "Személyi igazolvány|Szemüveg|Napszemüveg|Öngyújtó|Gyufa|Kézkrém|Kézfertőtlenítő|Hajgumi",
        "4": "Zsebkés|Bicska|Bábu|Powerbank|Töltőkábel|Blokk|Bevásárlólista|Papírjegy",
        "5": "Körömcsipesz|Szemcsepp|Gyógyszer|Szőlőcukor|Mentolos cukorka|Fogpiszkáló|Fogselyem|Karkötő",
        "6": "Óra|Zsebóra|Fésű|Tükör|Kicsi füzet|Kicsi zseblámpa|Pendrive|SD-kártya",
        "7": "Szerencsehozó amulett|Kő|Gomb|Biztosítótű|Csipesz|Maszk|Kesztyű|Kártya"
      },
      "aliases": {
        "mobil": "Telefon",
        "kulcs": "Kulcs",
        "penztarca": "Pénztárca",
        "zsepi": "Zsebkendő",
        "fules": "Fülhallgató",
        "rago": "Rágógumi"
      }
    },
    {
      "id": "krn_alt_sportag_ahol_szabad_rugni_az_ell",
      "group": "altalanos",
      "topicTag": "sport",
      "style": "creative",
      "prompt": "Sportág, ahol szabad rúgni az ellenfelet",
      "hint": "Pl. küzdősport vagy harcművészet, ahol a rúgás alaptechnika",
      "person": false,
      "wikiHints": [
        "kuzdosport",
        "harcmuveszet",
        "kickbox",
        "taekwondo",
        "karate",
        "mma",
        "muay thai"
      ],
      "enWikiHints": [
        "combat sport",
        "martial arts",
        "kickboxing",
        "taekwondo",
        "muay thai"
      ],
      "tiers": {
        "1": "Kick-box|Thaibox|Taekwondo|Karate|MMA|Savate|Kempo",
        "2": "Kung-fu|Capoeira|Szanda|K-1|Kyokushin karate|Shotokan karate|Sanda",
        "3": "Kajukenbo|Jeet Kune Do|Krav maga|Systema|Silat|Vovinam|Hapkido",
        "4": "Tang Soo Do|Lethwei|Bokator|Kun Khmer|Shootboxing|Pankráció|Pradal Serey",
        "5": "Kudo|Sanda boksz|Wushu|Nippon Kempo|Shorinji Kempo|Seidokaikan|Full contact karate",
        "6": "Light contact kick-box|Point fighting|Low-kick|K1-szabályrendszer|Taekkyon|Subak|Bando",
        "7": "Gatka|Kalari Payattu|Musti-yuddha|Yoseikan Budo|Bartitsu|Cajique|Dambe"
      },
      "aliases": {
        "kickbox": "Kick-box",
        "muay thai": "Thaibox",
        "thai box": "Thaibox",
        "mma": "MMA",
        "kung fu": "Kung-fu"
      }
    },
    {
      "id": "krn_alt_labdajatek_ahol_labbal_is_beleer",
      "group": "altalanos",
      "topicTag": "sport",
      "style": "creative",
      "prompt": "Labdajáték, ahol lábbal is beleérhetsz a labdába",
      "hint": "Pl. foci és rokon sportágai, vagy ahol engedélyezett a lábbal érintés",
      "person": false,
      "wikiHints": [
        "labdajatek",
        "labdarugas",
        "futsal",
        "rogbi",
        "strandfoci",
        "labtenisz"
      ],
      "enWikiHints": [
        "ball game",
        "football",
        "rugby",
        "futsal",
        "sepak takraw"
      ],
      "tiers": {
        "1": "Labdarúgás|Futsal|Strandfoci|Rögbi|Amerikai futball|Lábtenisz|Ausztrál futball",
        "2": "Teremfoci|Minifoci|Hétfős foci|Gael futball|Sepak takraw|Teqball|Footgolf",
        "3": "Strandtenisz|Sárfoci|Kerekesszékes foci|Vakfoci|Asztali foci|Bujkálós foci|Rögbi liga",
        "4": "Rögbi unió|Hurling|Camogie|Siatkówka|Röplabda|Fistball|Vízilabda",
        "5": "Kosárlabda|Kézilabda|Dodgeball|Kin-ball|Bossaball|Footvolley|Jorkyball",
        "6": "Padel|Squash|Krikett|Baseball|Bandysport|Lacrosse|Gyeplabda",
        "7": "Calcio storico|Kemari|Cuju|Tsu chu|Chaza|Llargues|Balle pelote"
      },
      "aliases": {
        "foci": "Labdarúgás",
        "amfoci": "Amerikai futball",
        "rugby": "Rögbi",
        "strand foci": "Strandfoci"
      }
    },
    {
      "id": "krn_alt_engedely_amit_egy_app_elkerhet_a",
      "group": "altalanos",
      "topicTag": "tech",
      "style": "creative",
      "prompt": "Engedély, amit egy app elkérhet a telefonodon",
      "hint": "Pl. kamera, mikrofon vagy helymeghatározás telepítéskor",
      "person": false,
      "wikiHints": [
        "engedely",
        "app",
        "telefon",
        "kamera",
        "mikrofon",
        "helymeghatarozas"
      ],
      "enWikiHints": [
        "app permission",
        "android permission",
        "ios permission",
        "privacy"
      ],
      "tiers": {
        "1": "Kamera|Mikrofon|Helymeghatározás|Értesítések|Névjegyek|Fotók és videók|Tárhely",
        "2": "Telefon|SMS|Hívásnapló|Bluetooth|Wi-Fi|Naptár|Közeli eszközök",
        "3": "Fájlok és média|Mozgás és fitnesz|Fizikai aktivitás|Zene és hang|Biometria|Arcfelismerés|Ujjlenyomat",
        "4": "Háttérben futás|Automatikus indítás|Megjelenítés más appok felett|Képernyőfelvétel|Vágólap|Helyi hálózat|Mobiladat",
        "5": "Akkumulátoroptimalizálás figyelmen kívül hagyása|NFC|Testérzékelők|Egészségügyi adatok|Alvásadatok|Közösségi profil|E-mail cím",
        "6": "Rendszerbeállítások módosítása|Ne zavarjanak hozzáférés|Értesítések elolvasása|Ismeretlen appok telepítése|Tárhely törlése|Rezgés|Zseblámpa",
        "7": "Háttérben történő helymeghatározás|Fiókok lekérdezése|Hálózati állapot|Jelszókezelés|VPN-kapcsolat|Alvó mód letiltása|Hangképzés"
      },
      "aliases": {
        "gps": "Helymeghatározás",
        "lokacio": "Helymeghatározás",
        "kontaktok": "Névjegyek",
        "galeria": "Fotók és videók"
      }
    },
    {
      "id": "krn_alt_munka_ahol_egyenruhat_hordanak",
      "group": "altalanos",
      "topicTag": "job",
      "style": "creative",
      "prompt": "Munka, ahol egyenruhát hordanak",
      "hint": "Pl. rendvédelem, egészségügy vagy közlekedés területén dolgozók",
      "person": false,
      "wikiHints": [
        "egyenruha",
        "szakma",
        "rendor",
        "tuzolto",
        "orvos",
        "katona",
        "pilota"
      ],
      "enWikiHints": [
        "uniform",
        "occupation",
        "police",
        "firefighter",
        "pilot"
      ],
      "tiers": {
        "1": "Rendőr|Tűzoltó|Mentős|Katona|Pilóta|Légiutas-kísérő|Postás",
        "2": "Orvos|Ápoló|Pincér|Szakács|Biztonsági őr|Kalauz|Buszsofőr",
        "3": "Vámos|Határőr|Börtönőr|Mozdonyvezető|Metróvezető|Postai kézbesítő|Pénztáros",
        "4": "Fogorvos|Gyógyszerész|Állatorvos|Hajóskapitány|Matróz|Autószerelő|Kéményseprő",
        "5": "Búvár|Sípályaőr|Vízimentő|Parkőr|Erdész|Utcaseprő|Szemetes",
        "6": "Szobaszerviz dolgozó|Recepciós|Boy|Kikötői munkás|Repülőtéri rakodó|Villamosvezető|Taxisofőr",
        "7": "Légiforgalmi irányító|Katonaorvos|Tűzszerész|Mentőkutya-vezető|Kürtös|Díszőr|Bányaőr"
      },
      "aliases": {
        "stewardess": "Légiutas-kísérő",
        "mento": "Mentős",
        "tuzolt": "Tűzoltó",
        "biztonsagi or": "Biztonsági őr"
      }
    },
    {
      "id": "krn_alt_termeszetes_dolog_amit_az_egen_l",
      "group": "altalanos",
      "topicTag": "nature",
      "style": "creative",
      "prompt": "Természetes dolog, amit az égen láthatsz",
      "hint": "Pl. égitestek, időjárási jelenségek vagy állatok a magasban",
      "person": false,
      "wikiHints": [
        "eg",
        "egitest",
        "nap",
        "hold",
        "felho",
        "szivarvany",
        "csillag"
      ],
      "enWikiHints": [
        "sky",
        "celestial body",
        "cloud",
        "rainbow",
        "star"
      ],
      "tiers": {
        "1": "Nap|Hold|Csillag|Felhő|Szivárvány|Villám|Madár",
        "2": "Eső|Hó|Jégeső|Köd|Hullócsillag|Naplemente|Napkelte",
        "3": "Északi fény|Üstökös|Meteor|Tejút|Holdfogyatkozás|Napfogyatkozás|Pára",
        "4": "Bárányfelhő|Viharfelhő|Pehelyfelhő|Kettős szivárvány|Halójelenség|Sarki fény|Délibáb",
        "5": "Bolygó|Vénusz|Mars|Jupiter|Esthajnalcsillag|Sarkcsillag|Denevér",
        "6": "Tornádó|Szivárványos felhő|Mammatus felhő|Zivatarfelhő|Szárazvillám|Tűzgolyó|Éjszakai világító felhő",
        "7": "Vörös lidérc|Kék nyaláb|Szivárványos naposzlop|Csillaghalmaz|Ködös csillag|Meteorraj|Napszakasz"
      },
      "aliases": {
        "aurora": "Északi fény",
        "sarki feny": "Északi fény",
        "vihar": "Viharfelhő",
        "meteor": "Hullócsillag"
      }
    },
    {
      "id": "krn_alt_testresz_a_derek_alatt",
      "group": "altalanos",
      "topicTag": "body",
      "style": "concrete",
      "prompt": "Testrész a derék alatt",
      "hint": "Pl. a láb, a csípő vagy a lábfej részei",
      "person": false,
      "wikiHints": [
        "testresz",
        "lab",
        "terd",
        "boka",
        "csipo",
        "labfej",
        "labujj"
      ],
      "enWikiHints": [
        "body part",
        "leg",
        "knee",
        "ankle",
        "foot"
      ],
      "tiers": {
        "1": "Comb|Térd|Lábszár|Boka|Lábfej|Sarok|Lábujj",
        "2": "Csípő|Fenék|Vádli|Talp|Sípcsont|Lábikra|Térdkalács",
        "3": "Lábujjköröm|Nagylábujj|Kislábujj|Ágyék|Far|Farizom|Ülep",
        "4": "Combhajlat|Térdhajlat|Rüszt|Bütyök|Lábboltozat|Sarkantyú|Lábszárcsont",
        "5": "Szárkapocscsont|Combcsont|Achilles-ín|Csípőcsont|Keresztcsont|Farokcsont|Medence",
        "6": "Csípőízület|Térdízület|Bokaízület|Meniszkusz|Combizom|Négyfejű combizom|Térdín",
        "7": "Lábközépcsont|Ujjperc|Sarokcsont|Ugrócsont|Szalag|Vádliizom|Lábhát"
      },
      "aliases": {
        "fenek": "Fenék",
        "vadli": "Vádli",
        "nagylabujj": "Nagylábujj",
        "achilles": "Achilles-ín"
      }
    },
    {
      "id": "krn_alt_vedofelszereles_amit_nem_veszel",
      "group": "altalanos",
      "topicTag": "clothes",
      "style": "creative",
      "prompt": "Védőfelszerelés, amit nem veszel fel hétköznap",
      "hint": "Pl. munkavédelmi, sport- vagy katonai védőeszköz",
      "person": false,
      "wikiHints": [
        "vedofelszereles",
        "sisak",
        "vedoszemuveg",
        "terdvedo",
        "kesztyu",
        "golyóállómellény"
      ],
      "enWikiHints": [
        "protective gear",
        "helmet",
        "safety equipment",
        "body armor"
      ],
      "tiers": {
        "1": "Sisak|Bukósisak|Térdvédő|Könyökvédő|Csuklóvédő|Védőszemüveg|Fülvédő",
        "2": "Golyóálló mellény|Munkavédelmi bakancs|Acélbetétes cipő|Hegesztőmaszk|Gázálarc|Mentőmellény|Fogvédő",
        "3": "Sípcsontvédő|Láthatósági mellény|Mellkasvédő|Gerincvédő|Nyakvédő|Szemüvegpajzs|Védőkesztyű",
        "4": "Búvárruha|Tűzálló ruha|Vegyvédelmi ruha|Pajzs|Láncing|Páncél|Sisakrostély",
        "5": "Kapurészvédő|Ágyékvédő|Vállvédő|Combvédő|Bőrkötény|Mellény|Sípcsont- és lábfejvédő",
        "6": "Rezgéscsillapító kesztyű|Vágásbiztos kesztyű|Légzőkészülék|Zuhanásgátló heveder|Biztonsági kötél|Védőpajzs|Kámzsa",
        "7": "Ólomkötény|Röntgenköpeny|Kémiai védőruha|Fényvédő álarc|Hővédő overál|Súrlódásgátló betét|Hordozható pajzs"
      },
      "aliases": {
        "buko": "Bukósisak",
        "melleny": "Golyóálló mellény",
        "lathatosagi": "Láthatósági mellény",
        "gazalarcz": "Gázálarc"
      }
    },
    {
      "id": "krn_alt_ostya_vagy_keksz_van_benne_csoki",
      "group": "altalanos",
      "topicTag": "brand",
      "style": "creative",
      "prompt": "Ostya vagy keksz van benne: csokimárka",
      "hint": "Pl. népszerű ropogós csokiszeletek és kekszes csokik",
      "person": false,
      "wikiHints": [
        "csokolade",
        "ostya",
        "keksz",
        "kitkat",
        "twix",
        "kinder bueno",
        "balaton"
      ],
      "enWikiHints": [
        "chocolate bar",
        "wafer",
        "biscuit",
        "kit kat",
        "twix"
      ],
      "tiers": {
        "1": "KitKat|Twix|Kinder Bueno|Balaton szelet|Knoppers|Hanuta|Lion",
        "2": "Maltesers|Oreo csoki|Milka Oreo|Milka Lu|Milka Tuc|Duplo|Ferrero Rocher",
        "3": "Bisc&Twix|Schoko-Bons|Mannerszelet|Zieher|Nussini|Loacker|Pilóta keksz",
        "4": "Szafari|Krémes ostya|Csokis ostya|Caprice|Raffaello|Toffifee|Kinder Joy",
        "5": "Hit|Leibniz|Choco Leibniz|Pick Up!|Prince Polo|Horalky|Fidorka",
        "6": "Károly|Dr. Gerard|Roshen ostya|Milka Choco Wafer|Kex|Gofri szelet|Bambino",
        "7": "Tunnock's|Tim Tam|Pocky|Pepero|Glico|Meiji|Choco Pie"
      },
      "aliases": {
        "kit kat": "KitKat",
        "bueno": "Kinder Bueno",
        "balaton": "Balaton szelet",
        "rocher": "Ferrero Rocher"
      }
    },
    {
      "id": "krn_alt_extra_amiert_a_fapados_legitarsa",
      "group": "altalanos",
      "topicTag": "travel",
      "style": "creative",
      "prompt": "Extra, amiért a fapados légitársaságok plusz pénzt kérnek",
      "hint": "Pl. poggyász, ülőhely, beszállás vagy fedélzeti szolgáltatás",
      "person": false,
      "wikiHints": [
        "fapados",
        "legitarsasag",
        "poggyasz",
        "ulohely",
        "elsosorban",
        "beszallas"
      ],
      "enWikiHints": [
        "low-cost carrier",
        "airline fee",
        "baggage",
        "seat selection"
      ],
      "tiers": {
        "1": "Feladott poggyász|Kézipoggyász|Ülőhely-választás|Elsőbbségi beszállás|Étel a gépen|Ital a gépen|Extra lábtér",
        "2": "Repülőtéri utasfelvétel|Beszállókártya nyomtatása|Névváltoztatás|Dátumváltoztatás|Nagyobb bőrönd|Utazási biztosítás|Autóbérlés",
        "3": "Sportfelszerelés szállítása|Kerékpár szállítása|Hangszer szállítása|Háziállat szállítása|Gyorsított biztonsági ellenőrzés|Késés elleni védelem|Rugalmas jegy",
        "4": "Kávé|Szendvics|Snack|Párna|Takaró|Fejhallgató|Vámmentes termék",
        "5": "SMS-értesítés|Transzfer|Parkolás a reptéren|Szállásfoglalás|Változtatható járat|Különleges poggyász|Túlsúly díj",
        "6": "Külön ülés gyereknek|Babakocsi szállítása|Felszállási csoport|Lounge belépő|Wi-Fi a fedélzeten|Töltő bérlése|Párnázott szemfedő",
        "7": "Szén-dioxid-kompenzáció|Utolsó pillanatos jegymódosítás|Visszamondási opció|Speciális menü|Sürgősségi ülésválasztás|Folyóirat|Kézbesített beszállókártya"
      },
      "aliases": {
        "priority": "Elsőbbségi beszállás",
        "poggyasz": "Feladott poggyász",
        "labter": "Extra lábtér",
        "seat": "Ülőhely-választás"
      }
    },
    {
      "id": "krn_alt_funkcio_vagy_gomb_a_youtube_on",
      "group": "altalanos",
      "topicTag": "tech",
      "style": "concrete",
      "prompt": "Funkció vagy gomb a YouTube-on",
      "hint": "Pl. lejátszás, lájk, feliratkozás vagy beállítási lehetőségek",
      "person": false,
      "wikiHints": [
        "youtube",
        "funkcio",
        "gomb",
        "lejatszas",
        "feliratkozas",
        "like",
        "megosztas"
      ],
      "enWikiHints": [
        "youtube feature",
        "button",
        "subscribe",
        "playlist"
      ],
      "tiers": {
        "1": "Lejátszás|Szünet|Tetszik|Nem tetszik|Feliratkozás|Megosztás|Teljes képernyő",
        "2": "Hangerő|Némítás|Felirat|Lejátszási sebesség|Minőség|Mentés|Következő videó",
        "3": "Előző videó|Automatikus lejátszás|Keresés|Hozzászólás|Értesítési csengő|Shorts|Előzmények",
        "4": "Megnézendő videók|Lejátszási lista|Előretekerés|Visszatekerés|Mini lejátszó|Mozi mód|Kép a képben",
        "5": "Klip készítése|Letöltés|Jelentés|Közvetítés|Premiere|Élő adás|Kártyák",
        "6": "Fejezetek|Transcript|Sötét mód|Közösség|Csatlakozás|Szuperköszönet|Hurok lejátszás",
        "7": "Billentyűparancsok|Statisztikák geekeknek|Környezeti mód|Hangalapú keresés|Kivetítés|Értékelés elrejtése|Alapértelmezett nézet"
      },
      "aliases": {
        "like": "Tetszik",
        "dislike": "Nem tetszik",
        "subscribe": "Feliratkozás",
        "sub": "Feliratkozás",
        "play": "Lejátszás"
      }
    },
    {
      "id": "krn_alt_dolog_amiben_valamilyen_szuro_va",
      "group": "altalanos",
      "topicTag": "home",
      "style": "creative",
      "prompt": "Dolog, amiben valamilyen szűrő van",
      "hint": "Pl. háztartási gépek, autóalkatrészek vagy konyhai eszközök",
      "person": false,
      "wikiHints": [
        "szuro",
        "filter",
        "kavefozo",
        "porszivo",
        "vizszuro",
        "legkondicionalo"
      ],
      "enWikiHints": [
        "filter",
        "air filter",
        "water filter",
        "coffee filter"
      ],
      "tiers": {
        "1": "Kávéfőző|Porszívó|Vízszűrő kancsó|Páraelszívó|Légkondicionáló|Légtisztító|Teafilter",
        "2": "Autó|Olajszűrő|Légszűrő|Pollenszűrő|Üzemanyagszűrő|Mosógép|Mosogatógép",
        "3": "Fülhallgató|Maszk|Cigaretta|Akvárium|Medence|Zuhanyfej|Csap",
        "4": "Szárítógép|Hűtőszekrény|Kémény|Kályha|Központi szellőző|Gázálarc|Párásító",
        "5": "Büfé|Konyhai szita|Teaszűrő|Tölcsér|Vasaló|Számítógép ház|Keverőpult",
        "6": "Objektív|Fényképezőgép|Napszemüveg|Síszemüveg|Szemüveg|Kémlelőnyílás|Vízmű",
        "7": "Vese|Orr|Lép|Tüdő|Máj|Szemhéj|Bálnaszilák"
      },
      "aliases": {
        "klima": "Légkondicionáló",
        "brita": "Vízszűrő kancsó",
        "szagelszivo": "Páraelszívó",
        "kocsi": "Autó"
      }
    },
    {
      "id": "krn_alt_sport_amit_egyedul_is_lehet_vers",
      "group": "altalanos",
      "topicTag": "sport",
      "style": "creative",
      "prompt": "Sport, amit egyedül is lehet versenyszinten űzni",
      "hint": "Pl. egyéni olimpiai sportágak időre, pontra vagy távolságra",
      "person": false,
      "wikiHints": [
        "egyeni sport",
        "uszas",
        "futas",
        "atletika",
        "kerekparozas",
        "torna"
      ],
      "enWikiHints": [
        "individual sport",
        "swimming",
        "athletics",
        "cycling",
        "gymnastics"
      ],
      "tiers": {
        "1": "Úszás|Futás|Atlétika|Kerékpározás|Torna|Súlyemelés|Íjászat",
        "2": "Tenisz|Asztalitenisz|Golf|Síelés|Műkorcsolya|Gördeszka|Mászás",
        "3": "Triatlon|Öttusa|Maraton|Távolugrás|Magasugrás|Rúdugrás|Diszkoszvetés",
        "4": "Gerelyhajítás|Súlylökés|Kalapácsvetés|Kajak|Kenu|Evezés|Vitorlázás",
        "5": "Biatlon|Sífutás|Síugrás|Rövidpályás gyorskorcsolya|Hosszúpályás gyorskorcsolya|Snowboard|Műugrás",
        "6": "Sportlövészet|Darts|Biliárd|Snooker|Sakk|Lovaglás|Kardvívás",
        "7": "Szörfözés|Gyaloglás|Hármasugrás|Tájfutás|Szabadbúvárkodás|Siklóernyőzés|BMX"
      },
      "aliases": {
        "pingpong": "Asztalitenisz",
        "atleta": "Atlétika",
        "falmaszas": "Mászás",
        "bringa": "Kerékpározás"
      }
    },
    {
      "id": "krn_alt_sorozat_vagy_tevemufaj",
      "group": "altalanos",
      "topicTag": "film",
      "style": "concrete",
      "prompt": "Sorozat- vagy tévéműfaj",
      "hint": "Pl. a tévében vagy streamingen futó műsortípusok",
      "person": false,
      "wikiHints": [
        "mufaj",
        "sorozat",
        "tv",
        "vigjatek",
        "drama",
        "krimi",
        "dokumentumfilm"
      ],
      "enWikiHints": [
        "television genre",
        "drama",
        "comedy",
        "sitcom",
        "reality tv"
      ],
      "tiers": {
        "1": "Vígjáték|Dráma|Krimi|Akció|Horror|Sci-fi|Fantasy",
        "2": "Dokumentumfilm|Valóságshow|Tehetségkutató|Kvízműsor|Híradó|Talkshow|Szappanopera",
        "3": "Sitcom|Thriller|Romantikus|Történelmi|Animációs|Gyerekműsor|Sportközvetítés",
        "4": "Természetfilm|Gasztroműsor|Utazási műsor|Bűnügyi magazin|Politikai műsor|Reggeli műsor|Zenei műsor",
        "5": "Antológia|Minisorozat|Telenovella|Anime|Western|Musical|Katasztrófafilm",
        "6": "Mockumentary|Kórházsorozat|Ügyvédes sorozat|Kémsorozat|Noir|Szuperhős|Disztópia",
        "7": "Paródia|Kabaré|Bábműsor|Tudományos ismeretterjesztő|Barkácsműsor|Valódi bűnügy|Interjúműsor"
      },
      "aliases": {
        "reality": "Valóságshow",
        "doku": "Dokumentumfilm",
        "scifi": "Sci-fi",
        "hirado": "Híradó"
      }
    },
    {
      "id": "krn_alt_app_amin_videohivast_lehet_indit",
      "group": "altalanos",
      "topicTag": "tech",
      "style": "concrete",
      "prompt": "App, amin videóhívást lehet indítani",
      "hint": "Pl. chat- és konferencia-alkalmazások telefonra vagy gépre",
      "person": false,
      "wikiHints": [
        "videohivas",
        "app",
        "zoom",
        "teams",
        "messenger",
        "whatsapp",
        "facetime"
      ],
      "enWikiHints": [
        "video calling app",
        "zoom",
        "microsoft teams",
        "facetime",
        "whatsapp"
      ],
      "tiers": {
        "1": "Messenger|WhatsApp|Zoom|Microsoft Teams|FaceTime|Discord|Viber",
        "2": "Google Meet|Skype|Telegram|Instagram|Snapchat|Signal|TikTok",
        "3": "WeChat|Line|Slack|Webex|GoToMeeting|Jitsi|Marco Polo",
        "4": "Houseparty|Google Duo|Facebook|X|BlueJeans|Whereby|BigBlueButton",
        "5": "Zalo|KakaoTalk|Imo|Tango|Element|Wire|Keybase",
        "6": "VooV|DingTalk|Feishu|Chime|RingCentral|8x8|Lifesize",
        "7": "JusTalk|Botim|ToTok|BiP|VSee|Appear.in|Zoom Rooms"
      },
      "aliases": {
        "teams": "Microsoft Teams",
        "meet": "Google Meet",
        "fb messenger": "Messenger",
        "insta": "Instagram"
      }
    },
    {
      "id": "krn_alt_szektipus",
      "group": "altalanos",
      "topicTag": "home",
      "style": "concrete",
      "prompt": "Széktípus",
      "hint": "Pl. ülőalkalmatosságok az irodától a kertig",
      "person": false,
      "wikiHints": [
        "szek",
        "butor",
        "irodaszek",
        "fotel",
        "hokedli",
        "hintaszek",
        "barszek"
      ],
      "enWikiHints": [
        "chair",
        "office chair",
        "armchair",
        "stool",
        "rocking chair"
      ],
      "tiers": {
        "1": "Irodaszék|Forgószék|Étkezőszék|Konyhaszék|Bárszék|Fotel|Hintaszék",
        "2": "Hokedli|Babzsákfotel|Nyugágy|Kempingszék|Összecsukható szék|Gamer szék|Gyerekszék",
        "3": "Trón|Pad|Sámli|Puff|Zsámoly|Karosszék|Szófia",
        "4": "Kerekesszék|Fogorvosi szék|Fodrászszék|Masszázsfotel|Zongoraszék|Strandágy|Hintaágy",
        "5": "Kerti szék|Rakásolható szék|Fekvőszék|Székhely|Főnöki szék|Várótermi szék|Gyóntatószék",
        "6": "Papasan fotel|Chesterfield fotel|Barcelona szék|Eames szék|Thonet szék|Rendezőszék|Bírói szék",
        "7": "Katapultülés|Térdeplőszék|Gyalogszék|Szánkótalpas szék|Kagylószék|Függőszék|Kártyaszék"
      },
      "aliases": {
        "gamer szek": "Gamer szék",
        "babzsak": "Babzsákfotel",
        "samli": "Sámli",
        "karosszek": "Karosszék"
      }
    },
    {
      "id": "krn_alt_dolog_amit_spray_bol_fujnak_ki",
      "group": "altalanos",
      "topicTag": "home",
      "style": "creative",
      "prompt": "Dolog, amit spray-ből fújnak ki",
      "hint": "Pl. kozmetikumok, festékek vagy háztartási szerek",
      "person": false,
      "wikiHints": [
        "spray",
        "aeroszol",
        "dezodor",
        "parfum",
        "hajlakk",
        "festek"
      ],
      "enWikiHints": [
        "spray",
        "aerosol",
        "deodorant",
        "hairspray",
        "spray paint"
      ],
      "tiers": {
        "1": "Dezodor|Parfüm|Hajlakk|Festék|Légfrissítő|Tejszínhab|Ablaktisztító",
        "2": "Szúnyogriasztó|Kullancsriasztó|Orrspray|Torokspray|Sebfertőtlenítő|Naptej|Borspray",
        "3": "Izzadásgátló|Szárazsampon|Zsíroldó|Bútorápoló|Impregnálószer|Cipőápoló|Kenőolaj",
        "4": "WD-40|Sűrített levegő|Rovarirtó|Sütőtisztító|Féktisztító|Jégoldó|Olaj",
        "5": "Sütőspray|Textilfrissítő|Szagsemlegesítő|Szájfrissítő|Kezelés utáni spray|Fényvédő|Önbarnító",
        "6": "Kígyóriasztó|Paprikaspray|Műhó|Konfettispray|Színes hajspray|Poroltó hab|Vízlepergető",
        "7": "Grafittifesték|Alapozó|Lakk|Rozsdaoldó|Szilikonspray|Láncspray|Aromaterápiás permet"
      },
      "aliases": {
        "deo": "Dezodor",
        "hab": "Tejszínhab",
        "wd40": "WD-40",
        "lakk": "Hajlakk"
      }
    },
    {
      "id": "krn_alt_szakma_ahol_gyerekekkel_foglalko",
      "group": "altalanos",
      "topicTag": "job",
      "style": "creative",
      "prompt": "Szakma, ahol gyerekekkel foglalkoznak",
      "hint": "Pl. oktatás, nevelés, sport vagy egészségügy területén",
      "person": false,
      "wikiHints": [
        "gyerek",
        "szakma",
        "tanar",
        "ovono",
        "gyermekorvos",
        "edzo",
        "babysitter"
      ],
      "enWikiHints": [
        "childcare",
        "teacher",
        "pediatrician",
        "coach",
        "kindergarten"
      ],
      "tiers": {
        "1": "Tanár|Tanító|Óvónő|Gyermekorvos|Dajka|Bébiszitter|Edző",
        "2": "Iskolapszichológus|Logopédus|Gyógypedagógus|Napközis nevelő|Táborvezető|Védőnő|Csecsemőgondozó",
        "3": "Gyermekfogorvos|Gyermeksebész|Gyermekápoló|Szociális munkás|Koreográfus|Zenetanár|Képzőművészeti oktató",
        "4": "Bábjátékos|Bohóc|Animátor|Játszóházi dolgozó|Au pair|Gyermekkönyvtáros|Ifjúsági referens",
        "5": "Korrepetitor|Nyelvtanár|Úszásoktató|Síoktató|Lovasoktató|Kézműves oktató|Drámapedagógus",
        "6": "Szoptatási tanácsadó|Dúla|Szülésznő|Konduktor|Gyógytornász|Gyermekjogi képviselő|Gyám",
        "7": "Nevelőszülő|Gyermekvédelmi gyám|Különleges nevelési igényű pedagógus|Készségfejlesztő|Meseterapeuta|Játékpedagógus|Tábortűzfelelős"
      },
      "aliases": {
        "ovoda": "Óvónő",
        "bebiszitter": "Bébiszitter",
        "vedono": "Védőnő",
        "gyerekorvos": "Gyermekorvos"
      }
    },
    {
      "id": "krn_alt_gyorsetteremlanc",
      "group": "altalanos",
      "topicTag": "brand",
      "style": "concrete",
      "prompt": "Gyorsétteremlánc",
      "hint": "Pl. világhírű és hazai gyorséttermek a hamburgertől a pizzáig",
      "person": false,
      "wikiHints": [
        "gyorsetterem",
        "mcdonalds",
        "burger king",
        "kfc",
        "subway",
        "pizza hut"
      ],
      "enWikiHints": [
        "fast food chain",
        "mcdonalds",
        "burger king",
        "kfc",
        "subway"
      ],
      "tiers": {
        "1": "McDonald's|Burger King|KFC|Subway|Pizza Hut|Domino's|Starbucks",
        "2": "Taco Bell|Wendy's|Five Guys|Bamba Marha|Zing Burger|Padthai Wokbar|Vapiano",
        "3": "Nordsee|Bellozzo|Dürümös|Hummusbar|Pizzaking|Don Pepe|Simon's Burger",
        "4": "Chipotle|In-N-Out Burger|Shake Shack|Popeyes|Dunkin'|Krispy Kreme|Tim Hortons",
        "5": "Arby's|Jack in the Box|Carl's Jr.|Dairy Queen|Sonic|Little Caesars|Papa John's",
        "6": "Panda Express|Jimmy John's|Jersey Mike's|Chick-fil-A|Nando's|Pret A Manger|Greggs",
        "7": "Jollibee|Mos Burger|Lotteria|Quick|Hesburger|Max Burgers|Supermac's"
      },
      "aliases": {
        "meki": "McDonald's",
        "bk": "Burger King",
        "dominos": "Domino's",
        "zing": "Zing Burger"
      }
    },
    {
      "id": "krn_alt_erjesztett_etel_vagy_ital",
      "group": "altalanos",
      "topicTag": "food",
      "style": "creative",
      "prompt": "Erjesztett étel vagy ital",
      "hint": "Pl. fermentált élelmiszerek, sajtok vagy alkoholos italok",
      "person": false,
      "wikiHints": [
        "erjesztett",
        "fermentalt",
        "jogurt",
        "kefir",
        "savanyu kaposzta",
        "sor",
        "bor"
      ],
      "enWikiHints": [
        "fermented food",
        "yogurt",
        "sauerkraut",
        "kimchi",
        "beer",
        "wine"
      ],
      "tiers": {
        "1": "Joghurt|Kefir|Savanyú káposzta|Sör|Bor|Pezsgő|Kovászos kenyér",
        "2": "Kimchi|Kovászos uborka|Ecet|Szójaszósz|Sajt|Író|Tejföl",
        "3": "Kombucha|Miso|Tempeh|Szalámi|Pálinka|Vodka|Whisky",
        "4": "Kvasz|Almabor|Cider|Kéksajt|Camembert|Köménymagos savanyú|Natto",
        "5": "Kefirgombás ital|Lassi|Ayran|Szaké|Rum|Gin|Tequila",
        "6": "Tepache|Surströmming|Garum|Worcestershire-szósz|Halszósz|Balzsamecet|Fekete fokhagyma",
        "7": "Pulque|Kumisz|Koji|Shoyu|Tamari|Gochujang|Doenjang"
      },
      "aliases": {
        "kovaszos ubi": "Kovászos uborka",
        "savanyukaposzta": "Savanyú káposzta",
        "szojaszosz": "Szójaszósz",
        "kombucsa": "Kombucha"
      }
    },
    {
      "id": "krn_alt_app_ahol_rovid_videokat_porgetsz",
      "group": "altalanos",
      "topicTag": "tech",
      "style": "creative",
      "prompt": "App, ahol rövid videókat pörgetsz",
      "hint": "Pl. függőleges rövid videókat kínáló közösségi platformok",
      "person": false,
      "wikiHints": [
        "rovid video",
        "tiktok",
        "reels",
        "shorts",
        "instagram",
        "snapchat"
      ],
      "enWikiHints": [
        "short-form video",
        "tiktok",
        "youtube shorts",
        "instagram reels"
      ],
      "tiers": {
        "1": "TikTok|Instagram|YouTube|Facebook|Snapchat|X|Pinterest",
        "2": "Threads|Twitch|Reddit|BeReal|Vimeo|Dailymotion|Triller",
        "3": "Likee|Kwai|Byte|Dubsmash|Vine|Musical.ly|Clapper",
        "4": "Moj|Josh|Chingari|Roposo|Tiki|Vmate|Bigo Live",
        "5": "Douyin|Kuaishou|Weibo|Bilibili|Xiaohongshu|Red|Lemon8",
        "6": "Lomotif|Funimate|Firework|Rumble|Odysee|PeerTube|VK",
        "7": "Zigazoo|Fanbase|Happs|Cheddar|Verve|Mitron|MX TakaTak"
      },
      "aliases": {
        "insta": "Instagram",
        "yt": "YouTube",
        "fb": "Facebook",
        "twitter": "X"
      }
    },
    {
      "id": "krn_alt_ruhaanyag_vagy_textilia",
      "group": "altalanos",
      "topicTag": "clothes",
      "style": "concrete",
      "prompt": "Ruhaanyag vagy textília",
      "hint": "Pl. természetes és műszálas anyagok, amiből ruhát varrnak",
      "person": false,
      "wikiHints": [
        "ruhaanyag",
        "textil",
        "pamut",
        "gyapju",
        "selyem",
        "len",
        "farmer"
      ],
      "enWikiHints": [
        "textile",
        "fabric",
        "cotton",
        "wool",
        "silk",
        "linen"
      ],
      "tiers": {
        "1": "Pamut|Gyapjú|Selyem|Len|Farmer|Bőr|Poliészter",
        "2": "Bársony|Kasmír|Műbőr|Csipke|Flanel|Polár|Nylon",
        "3": "Viszkóz|Elasztán|Lycra|Szatén|Tüll|Kordbársony|Zsenília",
        "4": "Tweed|Kender|Bambusz|Alpaka|Angóra|Mohair|Neoprén",
        "5": "Frottír|Dzsörzé|Batik|Musszlin|Organza|Damaszt|Filc",
        "6": "Géz|Puplin|Vászon|Szőrme|Gore-Tex|Fleece|Kreppszövet",
        "7": "Brocade|Chiffon|Taffeta|Gabardin|Moleskin|Kamgarn|Lurex"
      },
      "aliases": {
        "denim": "Farmer",
        "mubor": "Műbőr",
        "kasmir": "Kasmír",
        "flanell": "Flanel"
      }
    },
    {
      "id": "krn_alt_rizses_etel",
      "group": "altalanos",
      "topicTag": "food",
      "style": "creative",
      "prompt": "Rizses étel",
      "hint": "Pl. magyar és nemzetközi fogások, amiknek alapja a rizs",
      "person": false,
      "wikiHints": [
        "rizs",
        "rizses etel",
        "rizotto",
        "szusi",
        "paella",
        "rizses hus",
        "tejberizs"
      ],
      "enWikiHints": [
        "rice dish",
        "risotto",
        "sushi",
        "paella",
        "fried rice",
        "biryani"
      ],
      "tiers": {
        "1": "Rizses hús|Rizottó|Szusi|Tejberizs|Paella|Sült rizs|Rizi-bizi",
        "2": "Töltött káposzta|Töltött paprika|Rizsfelfújt|Biryani|Piláf|Curry rizzsel|Chili con carne rizzsel",
        "3": "Arancini|Onigiri|Bibimbap|Kimbap|Jambalaya|Nasi goreng|Poke bowl",
        "4": "Maki|Nigiri|Húsgombóc rizzsel|Paradicsomos húsgombóc|Rizskoch|Sáfrányos rizs|Jázi rizs",
        "5": "Gombás rizottó|Zöldséges rizs|Kurkumás rizs|Kókuszos rizs|Mogyorós rizs|Káposztás rizs|Lencse-rizs",
        "6": "Mochi|Rizstészta|Rizsgombóc|Congee|Kheer|Kitchari|Tahdig",
        "7": "Dolma|Sarma|Jollof rizs|Plov|Kedgeree|Horchata|Risotto alla milanese"
      },
      "aliases": {
        "sushi": "Szusi",
        "rizibizi": "Rizi-bizi",
        "rizott": "Rizottó",
        "rizskoch": "Rizsfelfújt"
      }
    },
    {
      "id": "krn_alt_disney_gonosz",
      "group": "altalanos",
      "topicTag": "film",
      "style": "concrete",
      "prompt": "Disney-gonosz",
      "hint": "Pl. klasszikus Disney-rajzfilmek hírhedt antagonistái",
      "person": false,
      "wikiHints": [
        "disney",
        "gonosz",
        "zordon",
        "ursula",
        "jafar",
        "hadesz",
        "szornyella"
      ],
      "enWikiHints": [
        "disney villain",
        "scar",
        "ursula",
        "jafar",
        "maleficent",
        "cruella"
      ],
      "tiers": {
        "1": "Zordon|Ursula|Jafar|Szörnyella de Frász|Demóna|Gonosz királynő|Hook kapitány",
        "2": "Hádész|Gaston|Dr. Facilier|Frollo|Gothel anya|Kuzco ellensége Yzma|Hans herceg",
        "3": "Szívkirálynő|Sír Kán|Ká|Mostoha|Clayton|Ratcliffe kormányzó|Shan Yu",
        "4": "Radcliff|Bellwether|Syndrome|Lotso|Randall|Hopper|Kronk",
        "5": "Madame Medusa|Rattigan professzor|Pete|Chernabog|Szarvas király|Mordu|Ernesto de la Cruz",
        "6": "McLeach|Amos Slade|Edgar|Királyi macska|Si és Am|John Silver|Rourke",
        "7": "Oogie Boogie|Vénus|Káposztafej|Fekete Péter|Fantom|Maleficent hollója Diablo|Drizella és Anasztázia"
      },
      "aliases": {
        "scar": "Zordon",
        "maleficent": "Demóna",
        "cruella": "Szörnyella de Frász",
        "hook": "Hook kapitány"
      }
    },
    {
      "id": "krn_alt_fafajta_amit_az_erdoben_vagy_par",
      "group": "altalanos",
      "topicTag": "nature",
      "style": "creative",
      "prompt": "Fafajta, amit az erdőben vagy parkban látsz",
      "hint": "Pl. lombhullató és örökzöld fák Magyarországon",
      "person": false,
      "wikiHints": [
        "fa",
        "fafajta",
        "tolgy",
        "bukk",
        "fenyo",
        "nyirfa",
        "harsfa"
      ],
      "enWikiHints": [
        "tree",
        "oak",
        "beech",
        "pine",
        "birch",
        "maple"
      ],
      "tiers": {
        "1": "Tölgy|Bükk|Fenyő|Nyírfa|Hársfa|Juhar|Fűzfa",
        "2": "Akác|Gesztenye|Nyárfa|Platan|Cseresznyefa|Diófa|Kőris",
        "3": "Gyertyán|Szilfa|Éger|Lucfenyő|Erdeifenyő|Feketefenyő|Tiszafa",
        "4": "Tuja|Ciprus|Liliomfa|Vadgesztenye|Szelídgesztenye|Bíbor juhar|Ezüstfenyő",
        "5": "Vörösfenyő|Cédrus|Borsos mirtusz|Som|Galagonya|Kökény|Berkenye",
        "6": "Égerfa|Katalpa|Császárfa|Ecetfa|Bálványfa|Szivarfa|Páfrányfenyő",
        "7": "Cser|Kocsányos tölgy|Kocsánytalan tölgy|Molyhos tölgy|Jegenyenyár|Rezgőnyár|Szelíd dió"
      },
      "aliases": {
        "tolgyfa": "Tölgy",
        "bukkfa": "Bükk",
        "fenyofa": "Fenyő",
        "vadgesztenye": "Vadgesztenye"
      }
    },
    {
      "id": "krn_alt_konyhai_eszkoz_amihez_nem_kell_a",
      "group": "altalanos",
      "topicTag": "kitchen",
      "style": "creative",
      "prompt": "Konyhai eszköz, amihez nem kell áram",
      "hint": "Pl. kézi eszközök a főzéshez, sütéshez, tálaláshoz",
      "person": false,
      "wikiHints": [
        "konyhai eszkoz",
        "kes",
        "villa",
        "kanal",
        "fakanal",
        "vagodeszka",
        "reszelo"
      ],
      "enWikiHints": [
        "kitchen utensil",
        "knife",
        "wooden spoon",
        "cutting board",
        "grater"
      ],
      "tiers": {
        "1": "Kés|Villa|Kanál|Fakanál|Vágódeszka|Reszelő|Merőkanál",
        "2": "Habverő|Sodrófa|Szűrő|Tölcsér|Hámozó|Konzervnyitó|Dugóhúzó",
        "3": "Sörnyitó|Fokhagymanyomó|Krumplinyomó|Spátula|Szaggató|Tepsi|Lábos",
        "4": "Serpenyő|Fazék|Bögre|Tányér|Pattogatott kukorica tál|Mérőpohár|Konyhai olló",
        "5": "Krumplihámozó|Szeletelő|Zöldségspirálozó|Tojásszeletelő|Citrusprés|Konyhai csipesz|Tálalókanál",
        "6": "Kanna|Mozaikos mozsár|Mozsár|Fűszertartó|Sószóró|Borsszóró|Sajtreszelő",
        "7": "Kekszkiszúró|Habzsák|Ecset|Tésztahenger|Nokedliszaggató|Almaszeletelő|Gázöngyújtó"
      },
      "aliases": {
        "fakanal": "Fakanál",
        "vagodeszka": "Vágódeszka",
        "dugohuzo": "Dugóhúzó",
        "habvero": "Habverő"
      }
    },
    {
      "id": "krn_alt_harcmuveszet",
      "group": "altalanos",
      "topicTag": "sport",
      "style": "concrete",
      "prompt": "Harcművészet",
      "hint": "Pl. keleti és nyugati küzdősportok, önvédelmi rendszerek",
      "person": false,
      "wikiHints": [
        "harcmuveszet",
        "karate",
        "judo",
        "taekwondo",
        "kung fu",
        "aikido",
        "kendo"
      ],
      "enWikiHints": [
        "martial art",
        "karate",
        "judo",
        "taekwondo",
        "aikido",
        "bjj"
      ],
      "tiers": {
        "1": "Karate|Judo|Taekwondo|Kung-fu|Aikido|Krav maga|Kick-box",
        "2": "Brazíliai jiu-jitsu|Thaibox|Ökölvívás|Birkózás|Kendo|Capoeira|Sumo",
        "3": "Ninjutsu|Tai chi|Jiu-jitsu|Wing Chun|Hapkido|Savate|Kempo",
        "4": "Szambó|Jeet Kune Do|Eskrima|Arnis|Kali|Systema|Kudo",
        "5": "Shaolin kung-fu|Wushu|Kyokushin|Shotokan|Goju-ryu|Tang Soo Do|Kyudo",
        "6": "Iaido|Nagina|Silat|Vovinam|Lethwei|Sanda|Pankráció",
        "7": "Kalaripayattu|Gatka|Taekkyon|Bajiquan|Xingyiquan|Baguazhang|Hema"
      },
      "aliases": {
        "bjj": "Brazíliai jiu-jitsu",
        "box": "Ökölvívás",
        "muay thai": "Thaibox",
        "kung fu": "Kung-fu"
      }
    },
    {
      "id": "krn_alt_targy_amit_ket_kezzel_erdemes_fo",
      "group": "altalanos",
      "topicTag": "home",
      "style": "creative",
      "prompt": "Tárgy, amit két kézzel érdemes fogni",
      "hint": "Pl. nehéz, nagy vagy precíz fogást igénylő tárgyak",
      "person": false,
      "wikiHints": [
        "ket kez",
        "targy",
        "kormány",
        "lapát",
        "ásó",
        "fűrész",
        "bőrönd"
      ],
      "enWikiHints": [
        "two hands",
        "steering wheel",
        "shovel",
        "guitar",
        "bicycle"
      ],
      "tiers": {
        "1": "Kormány|Biciklikormány|Lapát|Ásó|Bőrönd|TV|Kard",
        "2": "Gitár|Hegedű|Fuvola|Kontroller|Tablett|Laptop|Tálca",
        "3": "Bögre leves|Nagy fazék|Vödör víz|Dinnye|Hátizsák|Kosárlabda|Vízilabdához kapu",
        "4": "Kézifűrész|Balta|Kalapács|Kalapácsnagy|Gereblye|Kapa|Láncfűrész",
        "5": "Fűnyíró|Porszívó|Mosókosár|Köteg fa|Kartondoboz|Fotóstáska|Teleszkóp",
        "6": "Távcső|Súlyzó|Rúd|Íj|Puska|Baseballütő|Golfütő",
        "7": "Hokibot|Evező|Evezőlapát|Bárdd|Lándzsa|Fáklya|Szobor"
      },
      "aliases": {
        "kormany": "Kormány",
        "borond": "Bőrönd",
        "tv": "TV",
        "furesz": "Kézifűrész"
      }
    },
    {
      "id": "krn_alt_dolog_aminek_kellemetlen_a_hangj",
      "group": "altalanos",
      "topicTag": "home",
      "style": "creative",
      "prompt": "Dolog, aminek kellemetlen a hangja, ha csikorog",
      "hint": "Pl. fém, üveg vagy ajtó, ami bántja a fület",
      "person": false,
      "wikiHints": [
        "csikorog",
        "hang",
        "kreta",
        "tabla",
        "ajto",
        "fek",
        "villa"
      ],
      "enWikiHints": [
        "squeaking sound",
        "chalkboard",
        "brakes",
        "door hinge"
      ],
      "tiers": {
        "1": "Kréta a táblán|Köröm a táblán|Fék|Ajtó|Villa a tányéron|Kés a tányéron|Abroncskerekek",
        "2": "Cipőtalp|Szék|Parketta|Lépcső|Fog|Ablak|Villamos",
        "3": "Hinta|Ágy|Szekrényajtó|Autógumi|Metró|Vonat|Kapu",
        "4": "Szivacs az ablakon|Hungarocell|Üveg|Rozsdás lánc|Fémhíd|Szélkakas|Kerekeskocsi",
        "5": "Bevásárlókocsi|Bútor|Fiók|Szúnyogháló|Kormány|Ékszíj|Ventilátor",
        "6": "Kilincs|Zár|Ablaktörlő|Kerékpárlánc|Láncszem|Zongorapedál|Harmonikaszekrény",
        "7": "Karcoló tárgy|Fémvonalzó|Tányérhalom|Jégkocka|Félénk zsanér|Pálca|Kopott csapágy"
      },
      "aliases": {
        "kreta": "Kréta a táblán",
        "fek": "Fék",
        "ajto": "Ajtó",
        "hungarocell": "Hungarocell"
      }
    },
    {
      "id": "krn_alt_dolog_amit_a_legtobb_iskolai_tas",
      "group": "altalanos",
      "topicTag": "school",
      "style": "creative",
      "prompt": "Dolog, amit a legtöbb iskolai táskában megtalálsz",
      "hint": "Pl. taneszközök és hétköznapi holmik a sulis hátizsákban",
      "person": false,
      "wikiHints": [
        "iskolai taska",
        "tolltarto",
        "fuzet",
        "konyv",
        "toll",
        "ceruza",
        "kulacs"
      ],
      "enWikiHints": [
        "school bag",
        "pencil case",
        "notebook",
        "textbook",
        "pen"
      ],
      "tiers": {
        "1": "Füzet|Könyv|Tolltartó|Toll|Ceruza|Radír|Kulacs",
        "2": "Uzsonnás doboz|Zsebkendő|Vonalzó|Hegyező|Számológép|Telefon|Kulcs",
        "3": "Olló|Ragasztó|Szövegkiemelő|Filctoll|Színes ceruza|Körző|Szögmérő",
        "4": "Tornazsák|Órarend|Ellenőrző|Bérlet|Pénztárca|Fülhallgató|Töltő",
        "5": "Szemüveg|Szájfény|Ajakír|Kézfertőtlenítő|Rágó|Csoki|Alma",
        "6": "Jegyzetfüzet|Szótár|Térképatlasz|Kresz-kártya|Zenehallgató|Gyógyszer|Hajgumi",
        "7": "Szivacs|Ecset|Vízfesték|Rajzlap|Mappa|Genotherm|Post-it"
      },
      "aliases": {
        "zsepi": "Zsebkendő",
        "tolltarto": "Tolltartó",
        "uzsi": "Uzsonnás doboz",
        "szamologep": "Számológép"
      }
    },
    {
      "id": "krn_alt_ruhamarka_amit_a_plazaban_is_meg",
      "group": "altalanos",
      "topicTag": "brand",
      "style": "concrete",
      "prompt": "Ruhamárka, amit a plázában is megtalálsz",
      "hint": "Pl. divatbolt vagy sportmárka nagy bevásárlóközpontokban",
      "person": false,
      "wikiHints": [
        "ruhamarka",
        "plaza",
        "divat",
        "h&m",
        "zara",
        "nike",
        "adidas"
      ],
      "enWikiHints": [
        "clothing brand",
        "fashion retailer",
        "zara",
        "h&m",
        "nike",
        "adidas"
      ],
      "tiers": {
        "1": "H&M|Zara|Nike|Adidas|Puma|Bershka|Pull&Bear",
        "2": "Stradivarius|Reserved|C&A|New Yorker|Mango|Levi's|Vans",
        "3": "Converse|Tommy Hilfiger|Calvin Klein|Lacoste|Under Armour|Reebok|Guess",
        "4": "Massimo Dutti|Oysho|Cropp|House|Sinsay|Mohito|Orsay",
        "5": "Promod|Springfield|Superdry|Hollister|Abercrombie & Fitch|Gant|Ralph Lauren",
        "6": "Decathlon|Intersport|Koton|LC Waikiki|Tally Weijl|Desigual|Esprit",
        "7": "Pepe Jeans|Diesel|Replay|Boss|Emporio Armani|United Colors of Benetton|Jack & Jones"
      },
      "aliases": {
        "hm": "H&M",
        "pull and bear": "Pull&Bear",
        "levis": "Levi's",
        "tommy": "Tommy Hilfiger",
        "ck": "Calvin Klein",
        "ca": "C&A"
      }
    },
    {
      "id": "krn_alt_szakma_ahol_sokat_kell_rajzolni",
      "group": "altalanos",
      "topicTag": "job",
      "style": "creative",
      "prompt": "Szakma, ahol sokat kell rajzolni",
      "hint": "Pl. művészeti, tervezői vagy mérnöki foglalkozás",
      "person": false,
      "wikiHints": [
        "szakma",
        "rajzolas",
        "grafikus",
        "epitesz",
        "tervezo",
        "tetovalomuvesz"
      ],
      "enWikiHints": [
        "architect",
        "graphic designer",
        "illustrator",
        "tattoo artist",
        "cartoonist"
      ],
      "tiers": {
        "1": "Építész|Grafikus|Illusztrátor|Tetoválóművész|Divattervező|Képregényrajzoló|Festőművész",
        "2": "Belsőépítész|Animátor|Tervezőmérnök|Gépészmérnök|Műszaki rajzoló|Formatervező|Karikaturista",
        "3": "Rajztanár|Térképész|Tájképépítész|Díszlettervező|Jelmeztervező|Webdesigner|UX/UI designer",
        "4": "Autótervező|Bútortervező|Játéktervező|Concept artist|Storyboard rajzoló|Ékszertervező|Könyvillusztrátor",
        "5": "Statikus|Várostervező|Hajótervező|Repülőgép-tervező|Textiltervező|Cipőtervező|Csomagolástervező",
        "6": "Tudományos illusztrátor|Kalligráfus|Portrérajzoló|Falfestő|Bábkészítő|Törvényszéki rajzoló",
        "7": "Rézmetsző|Litográfus|Heraldikus|Ornamentikatervező|Mozaikművész|Üvegfestő"
      },
      "aliases": {
        "epiteszmernok": "Építész",
        "tetovalo": "Tetoválóművész",
        "kepregeny": "Képregényrajzoló",
        "karikatura": "Karikaturista",
        "ui designer": "UX/UI designer",
        "ux designer": "UX/UI designer"
      }
    },
    {
      "id": "krn_alt_eszkoz_amivel_meriteni_lehet_val",
      "group": "altalanos",
      "topicTag": "kitchen",
      "style": "creative",
      "prompt": "Eszköz, amivel meríteni lehet valamit",
      "hint": "Pl. konyhai kanál, vödör vagy kerti szerszám",
      "person": false,
      "wikiHints": [
        "merokanal",
        "vodor",
        "kanál",
        "eszköz",
        "lapát",
        "szűrő"
      ],
      "enWikiHints": [
        "ladle",
        "scoop",
        "bucket",
        "shovel",
        "dipper"
      ],
      "tiers": {
        "1": "Merőkanál|Vödör|Kanál|Kancsó|Bögre|Pohár|Lapát",
        "2": "Fakanál|Tál|Lábos|Szűrőkanál|Kanna|Kéz|Fazék",
        "3": "Fagylaltkanál|Mérőedény|Mérőpohár|Kerti lapát|Ásó|Bürett|Pipetta",
        "4": "Szénlapát|Homokozó lapát|Teaszűrő|Habkanál|Mártásos kanál|Kávékanál|Teáskanál",
        "5": "Szaftkanál|Kombájnkanál|Kotrógép kanál|Vízmerítő|Csészécske|Félkupa|Kúp",
        "6": "Leveses merőkanál|Tésztafogó|Pálca helyetti merítő|Öntözőkanna|Vizeskorsó|Kőműveskanál",
        "7": "Bóraxkanál|Lábasfül|Szaunakanál|Mézcsurgató|Gabonalapát|Halászháló"
      },
      "aliases": {
        "merokanal": "Merőkanál",
        "vodor": "Vödör",
        "fagylaltkanal": "Fagylaltkanál",
        "fagyikanal": "Fagylaltkanál",
        "kavekanal": "Kávékanál",
        "teaskanal": "Teáskanál"
      }
    },
    {
      "id": "krn_alt_kihalt_allat_dino_vagy_barmi_mas",
      "group": "altalanos",
      "topicTag": "animal",
      "style": "concrete",
      "prompt": "Kihalt állat (dinó vagy bármi más gerinces)",
      "hint": "Pl. dinoszaurusz, mamut, kardfogú tigris vagy dodó",
      "person": false,
      "wikiHints": [
        "kihalt allat",
        "dinoszaurusz",
        "mamut",
        "dodo",
        "kardfogu tigris",
        "triceratops"
      ],
      "enWikiHints": [
        "extinct animal",
        "dinosaur",
        "mammoth",
        "dodo",
        "saber-toothed cat"
      ],
      "tiers": {
        "1": "Tyrannosaurus rex|Triceratops|Mamut|Dodó|Kardfogú tigris|Velociraptor|Stegosaurus",
        "2": "Brachiosaurus|Diplodocus|Pterodactylus|Megalodon|Ankylosaurus|Spinosaurus|Erszényesfarkas",
        "3": "Allosaurus|Iguanodon|Parasaurolophus|Plesiosaurus|Mosasaurus|Gyapjas orrszarvú|Barlangi medve",
        "4": "Óriáslajhár|Moa|Kovaképű madár|Archaeopteryx|Dimetrodon|Ichthyosaurus|Smilodon",
        "5": "Pachycephalosaurus|Carnotaurus|Giganotosaurus|Baryonyx|Therizinosaurus|Quetzalcoatlus|Titanoboa",
        "6": "Dunkleosteus|Helicoprion|Andrewsarchus|Indricotherium|Glyptodon|Megatherium|Aurochs",
        "7": "Steller-tengeritehén|Vándorgalamb|Nagy alka|Kvagga|Tarpan|Tasmán tigris"
      },
      "aliases": {
        "t-rex": "Tyrannosaurus rex",
        "trex": "Tyrannosaurus rex",
        "dodo": "Dodó",
        "gyapjas mamut": "Mamut",
        "raptor": "Velociraptor",
        "stegosaurus": "Stegosaurus"
      }
    },
    {
      "id": "krn_alt_hagymanal_kisebb_zoldseg",
      "group": "altalanos",
      "topicTag": "food",
      "style": "creative",
      "prompt": "Hagymánál kisebb zöldség",
      "hint": "Pl. apró zöldség, hüvelyes vagy fűszeres gumó",
      "person": false,
      "wikiHints": [
        "zoldseg",
        "borso",
        "retek",
        "fokhagyma",
        "koktelparadicsom",
        "olivabogyo"
      ],
      "enWikiHints": [
        "small vegetable",
        "pea",
        "radish",
        "garlic clove",
        "cherry tomato",
        "capers"
      ],
      "tiers": {
        "1": "Borsó|Retek|Koktélparadicsom|Fokhagymagerezd|Lencse|Bab|Csicseriborsó",
        "2": "Kukoricaszem|Kelbimbó|Olajbogyó|Chili paprika|Zöldbab|Szójabab|Kapribogyó",
        "3": "Mogyoróhagyma|Gyöngyhagyma|Mini répa|Mini uborka|Bébispenót|Rukkola|Petrezselyemlevél",
        "4": "Kapor|Snidling|Bazsalikomlevél|Spenótlevél|Szójacsíra|Lucernacsíra|Retekcsíra",
        "5": "Lóbab|Vörösbab|Feketebab|Mungóbab|Tarkabab|Fehérbab|Földimogyoró",
        "6": "Tökmag|Napraforgómag|Szezámmag|Lenmag|Chiamag|Kukorica|Póréhagyma-karika",
        "7": "Zöldborsó|Vöröslencse|Sárgalencse|Fekete lencse|Korianderlevél|Káposztalevél-csík"
      },
      "aliases": {
        "borso": "Borsó",
        "retek": "Retek",
        "fokhagyma": "Fokhagymagerezd",
        "koktelparadicsom": "Koktélparadicsom",
        "kelbimbo": "Kelbimbó",
        "oliva": "Olajbogyó"
      }
    },
    {
      "id": "krn_alt_allat_ami_foleg_rovarokat_eszik",
      "group": "altalanos",
      "topicTag": "animal",
      "style": "creative",
      "prompt": "Állat, ami főleg rovarokat eszik",
      "hint": "Pl. béka, sün, hangyász, fecske vagy kaméleon",
      "person": false,
      "wikiHints": [
        "rovarevo",
        "hangyasz",
        "sun",
        "beka",
        "kameleon",
        "denever",
        "fecske"
      ],
      "enWikiHints": [
        "insectivore",
        "anteater",
        "hedgehog",
        "frog",
        "chameleon",
        "bat"
      ],
      "tiers": {
        "1": "Béka|Gyík|Kaméleon|Sün|Hangyász|Fecske|Denevér",
        "2": "Pók|Vakond|Cickány|Harkály|Szitakötő|Imádkozó sáska|Gekko",
        "3": "Tobzoska|Tatú|Földimalac|Sivatagi róka|Rigó|Cinke|Rozsdafarkú",
        "4": "Gőte|Szalamandra|Varangy|Levelibéka|Békéscsabai helyett gekkó|Agáma|Leguán (fiatalkori)",
        "5": "Pókfarkú|Gyurgyalag|Sarlósfecske|Lappantyú|Légykapó|Búbos banka|Pinty",
        "6": "Szurikáta|Kobra (kicsi rovarokkal)|Kígyászdaru|Kivimadár|Tarsier|Aye-aye|Kicsi denevér",
        "7": "Galandféreg helyett futóbogár|Katicabogár|Fátyolka|Bársonyatka|Ugróvillás|Rablólégy"
      },
      "aliases": {
        "beka": "Béka",
        "sun": "Sün",
        "sunis": "Sün",
        "hangyasz": "Hangyász",
        "kameleon": "Kaméleon",
        "denever": "Denevér"
      }
    },
    {
      "id": "krn_alt_allat_ami_gyorsabban_fut_egy_emb",
      "group": "altalanos",
      "topicTag": "animal",
      "style": "creative",
      "prompt": "Állat, ami gyorsabban fut egy embernél",
      "hint": "Pl. nagyvad, ragadozó vagy fürge növényevő",
      "person": false,
      "wikiHints": [
        "gyors allat",
        "gepard",
        "lo",
        "oroszlán",
        "tigris",
        "agár",
        "szarvas"
      ],
      "enWikiHints": [
        "fastest animals",
        "cheetah",
        "lion",
        "horse",
        "greyhound",
        "ostrich"
      ],
      "tiers": {
        "1": "Gepárd|Oroszlán|Tigris|Ló|Agár|Szarvas|Zebra",
        "2": "Kenguru|Strucc|Farkas|Róka|Medve|Nyúl|Antilop",
        "3": "Puma|Leopárd|Jaguár|Hiéna|Gnú|Bivaly|Vaddisznó",
        "4": "Őz|Gazella|Impala|Zsiráf|Orrszarvú|Elefánt|Teve",
        "5": "Prérifarkas|Sakál|Vadkutya|Házikutya|Macska|Hiúz|Rozsomák",
        "6": "Emu|Nandu|Kazuár|Szamár|Öszvér|Láma|Alpaka",
        "7": "Koi|Varacskos disznó|Takín|Pézsmatulok|Sarki róka|Kafferbivaly"
      },
      "aliases": {
        "gepard": "Gepárd",
        "oroszlan": "Oroszlán",
        "lo": "Ló",
        "agar": "Agár",
        "nyul": "Nyúl",
        "strucc": "Strucc"
      }
    },
    {
      "id": "krn_alt_gyumolcs_amit_altalaban_hejastol",
      "group": "altalanos",
      "topicTag": "food",
      "style": "creative",
      "prompt": "Gyümölcs, amit általában héjastól eszel",
      "hint": "Pl. olyan gyümölcs, amit elég csak megmosni",
      "person": false,
      "wikiHints": [
        "gyumolcs",
        "alma",
        "korte",
        "szolo",
        "szilva",
        "cseresznye",
        "oszibarack"
      ],
      "enWikiHints": [
        "fruit eaten with skin",
        "apple",
        "pear",
        "grape",
        "plum",
        "cherry"
      ],
      "tiers": {
        "1": "Alma|Körte|Szőlő|Szilva|Cseresznye|Meggy|Őszibarack",
        "2": "Sárgabarack|Nektarin|Eper|Málna|Áfonya|Szeder|Ribizli",
        "3": "Egres|Füge|Datolya|Kumkvat|Vörösáfonya|Feketeáfonya|Som",
        "4": "Mirabella|Ringló|Birs|Naspolya|Kökény|Csipkebogyó|Gojibogyó",
        "5": "Kivi (néha)|Fehérszőlő|Vörösszőlő|Kékszőlő|Vadkörte|Vadalma|Szamóca",
        "6": "Földieper|Jujuba|Aronia|Fekete ribizli|Piros ribizli|Fehér ribizli|Csillaggyümölcs",
        "7": "Kakis|Fügefa termése|Málnaszeder|Tayberry|Boysenberry|Homoktövis"
      },
      "aliases": {
        "alma": "Alma",
        "korte": "Körte",
        "szolo": "Szőlő",
        "barack": "Őszibarack",
        "sargabarack": "Sárgabarack",
        "eper": "Eper"
      }
    },
    {
      "id": "krn_alt_por_allagu_dolog_a_konyhaban_vag",
      "group": "altalanos",
      "topicTag": "home",
      "style": "creative",
      "prompt": "Por állagú dolog a konyhában vagy a fürdőben",
      "hint": "Pl. alapanyag, fűszer, tisztítószer vagy kozmetikum",
      "person": false,
      "wikiHints": [
        "liszt",
        "cukor",
        "so",
        "szodabikarbona",
        "mosopor",
        "kakao",
        "paprika"
      ],
      "enWikiHints": [
        "flour",
        "sugar",
        "salt",
        "baking soda",
        "cocoa powder",
        "washing powder"
      ],
      "tiers": {
        "1": "Liszt|Cukor|Só|Kakaópor|Porcukor|Mosópor|Szódabikarbóna",
        "2": "Sütőpor|Fűszerpaprika|Bors|Fahéj|Vaníliás cukor|Instant kávé|Tejpor",
        "3": "Puddingpor|Kukoricakeményítő|Zsemlemorzsa|Kréta|Hintőpor|Súrolópor|Fehérítőpor",
        "4": "Kurkuma|Curry|Gyömbérpor|Fokhagymapor|Hagymapor|Szerecsendió|Kömény",
        "5": "Proteinpor|Matcha por|Zselatinpor|Citromsav|Vízkőoldó por|Fürdősó|Arcpúder",
        "6": "Szárazsampon|Bronzosító púder|Fixáló púder|Fogpor|Szemhéjfesték|Agypor|Kovaföld",
        "7": "Alginát por|Karamellpor|Sütőélesztő (por)|Tápélesztő|Rizsliszt|Mandulaliszt"
      },
      "aliases": {
        "szodabikarbona": "Szódabikarbóna",
        "sutopor": "Sütőpor",
        "paprika": "Fűszerpaprika",
        "kakao": "Kakaópor",
        "mosopor": "Mosópor",
        "hintopor": "Hintőpor"
      }
    },
    {
      "id": "krn_alt_tekercsben_arult_mindennapi_dolo",
      "group": "altalanos",
      "topicTag": "home",
      "style": "creative",
      "prompt": "Tekercsben árult mindennapi dolog",
      "hint": "Pl. papír, fólia, szalag vagy szőnyeg",
      "person": false,
      "wikiHints": [
        "wc papir",
        "papirtorlo",
        "ragasztoszalag",
        "alufolia",
        "folpack",
        "sutopapir"
      ],
      "enWikiHints": [
        "toilet paper",
        "paper towel",
        "tape",
        "aluminum foil",
        "plastic wrap",
        "wallpaper"
      ],
      "tiers": {
        "1": "WC-papír|Papírtörlő|Ragasztószalag|Alufólia|Folpack|Sütőpapír|Tapéta",
        "2": "Kötözőszalag|Gézpólya|Szigetelőszalag|Fásli|Kábelkötegelő helyett kábel|Szőnyeg|Linóleum",
        "3": "Műfű|Kerti tömlő|Drót|Spárga|Cérna|Szalag|Csomagolópapír",
        "4": "Buborékfólia|Nátronpapír|Krepp-papír|Pauzpapír|Kottatekercs|Filmtekercs|Festőszalag",
        "5": "Kétoldalú ragasztó|Washi tape|Fólia|Ponyva|Szigetelőgyapot|Kátránypapír|Szúnyogháló",
        "6": "Tépőzár szalag|Mérőszalag|Kasszaszalag|Nyugtaszalag|Szövetanyag|Bőrtekercs|Teflonszalag",
        "7": "Plombaszalag|Fülszalag|Szőnyegalátét|Gyógynövényes tapasz|Kineziológiai tapasz"
      },
      "aliases": {
        "wc papir": "WC-papír",
        "toalettpapir": "WC-papír",
        "papirtorlo": "Papírtörlő",
        "cellux": "Ragasztószalag",
        "alufolia": "Alufólia",
        "sutopapir": "Sütőpapír"
      }
    },
    {
      "id": "krn_alt_egy_ing_vagy_polo_resze",
      "group": "altalanos",
      "topicTag": "clothes",
      "style": "concrete",
      "prompt": "Egy ing vagy póló része",
      "hint": "Pl. gallér, ujj, gomb vagy szegély",
      "person": false,
      "wikiHints": [
        "ing",
        "polo",
        "galler",
        "gomb",
        "mandzsetta",
        "varras",
        "zseb"
      ],
      "enWikiHints": [
        "shirt part",
        "collar",
        "sleeve",
        "cuff",
        "button",
        "pocket"
      ],
      "tiers": {
        "1": "Gallér|Ujj|Gomb|Gomblyuk|Zseb|Eleje|Háta",
        "2": "Mandzsetta|Váll|Nyakrész|Szegély|Varrás|Címke|Mellzseb",
        "3": "Gomboláspánt|Alja|Hónalj|Belső varrás|Külső varrás|Kézelő|Minta",
        "4": "Felirat|Hímzés|Passzé|Hajtóka|Ráncolás|Slicc|Láb helyett oldalvarrás",
        "5": "Nyakszalag|Gallérbetét|Vállpánt|Hátbetét|Bélés|Fűzőlyuk|Patent",
        "6": "Szegőszalag|Varráshagyás|Gombcérna|Márkacímke|Méretcímke|Kezelési címke",
        "7": "Placket|Yoke|Tuck|Plisszé|Kontrasztvarrás|Férc"
      },
      "aliases": {
        "galler": "Gallér",
        "gomb": "Gomb",
        "mandzsetta": "Mandzsetta",
        "zseb": "Zseb",
        "cimke": "Címke",
        "varras": "Varrás"
      }
    },
    {
      "id": "krn_alt_eszkoz_ami_kozelebb_hozza_vagy_f",
      "group": "altalanos",
      "topicTag": "tech",
      "style": "creative",
      "prompt": "Eszköz, ami közelebb hozza vagy felnagyítja a dolgokat",
      "hint": "Pl. optikai eszköz, lencse vagy kamera",
      "person": false,
      "wikiHints": [
        "tavcso",
        "mikroszkop",
        "nagyito",
        "teleszkop",
        "szemuveg",
        "zoom",
        "kamera"
      ],
      "enWikiHints": [
        "telescope",
        "microscope",
        "magnifying glass",
        "binoculars",
        "zoom lens"
      ],
      "tiers": {
        "1": "Távcső|Mikroszkóp|Nagyító|Teleszkóp|Szemüveg|Kontaktlencse|Zoomos kamera",
        "2": "Látcső|Periszkóp|Teleobjektív|Okostelefon kamera|Lupa|Vetítő|Projektor",
        "3": "Olvasószemüveg|Bifokális szemüveg|Sztereomikroszkóp|Elektronmikroszkóp|Űrteleszkóp|Színházi látcső|Csillagászati távcső",
        "4": "Keresőtávcső|Éjjellátó távcső|Hőkamera|Makróobjektív|Fényképezőgép|Kamera|Képernyőnagyító",
        "5": "Endoszkóp|Otoszkóp|Szembetegség-vizsgáló|Fényerős lencse|Prismás távcső|Spektív|Szemüveglencse",
        "6": "Refraktor|Reflektor|Fresnel-lencse|Órás nagyító|Fogorvosi lupe|Vetőgép|Diafilmvetítő",
        "7": "Szkennelő alagútmikroszkóp|Atomerő-mikroszkóp|Fluoreszcencia mikroszkóp|Kollimátor|Teodolit"
      },
      "aliases": {
        "tavcso": "Távcső",
        "mikroszkop": "Mikroszkóp",
        "nagyito": "Nagyító",
        "teleszkop": "Teleszkóp",
        "szemuveg": "Szemüveg",
        "lupa": "Lupa"
      }
    },
    {
      "id": "krn_alt_kavezolanc",
      "group": "altalanos",
      "topicTag": "brand",
      "style": "concrete",
      "prompt": "Kávézólánc",
      "hint": "Pl. nemzetközi vagy magyar kávézófranchise",
      "person": false,
      "wikiHints": [
        "kavezolanc",
        "starbucks",
        "costa coffee",
        "caffe frei",
        "mccafe",
        "dunkin"
      ],
      "enWikiHints": [
        "coffee chain",
        "starbucks",
        "costa coffee",
        "tim hortons",
        "dunkin",
        "peets"
      ],
      "tiers": {
        "1": "Starbucks|Costa Coffee|Café Frei|McCafé|Dunkin'|Tchibo|Coffeeshop Company",
        "2": "Caffè Nero|Tim Hortons|Blue Bottle|Lavazza|Illy|Nespresso Boutique|California Coffee Company",
        "3": "Segafredo|Caffè Ritazza|Pret A Manger|Paul|Brioche Dorée|Caffe Vergnano|Julius Meinl",
        "4": "Peet's Coffee|Caribou Coffee|Dutch Bros|Gloria Jean's|The Coffee Bean|Espresso House|Wayne's Coffee",
        "5": "Joe & The Juice|Gail's|Caffe Pascucci|Juan Valdez|Luckin Coffee|Pacific Coffee|Bialetti Café",
        "6": "Caffè Trieste|La Colombe|Stumptown|Intelligentsia|Verve|Philz Coffee|Biggby Coffee",
        "7": "Doutor Coffee|Tully's|Komeda's Coffee|Caffe Veloce|Caffe Barbaro|Keurig Café"
      },
      "aliases": {
        "starbucks": "Starbucks",
        "costa": "Costa Coffee",
        "cafe frei": "Café Frei",
        "frei": "Café Frei",
        "mccafe": "McCafé",
        "dunkin": "Dunkin'"
      }
    },
    {
      "id": "krn_alt_microsoft_program_vagy_app",
      "group": "altalanos",
      "topicTag": "tech",
      "style": "concrete",
      "prompt": "Microsoft-program vagy -app",
      "hint": "Pl. irodai szoftver, böngésző, operációs rendszer vagy felhőszolgáltatás",
      "person": false,
      "wikiHints": [
        "microsoft",
        "word",
        "excel",
        "powerpoint",
        "outlook",
        "teams",
        "windows"
      ],
      "enWikiHints": [
        "microsoft software",
        "word",
        "excel",
        "powerpoint",
        "outlook",
        "teams"
      ],
      "tiers": {
        "1": "Word|Excel|PowerPoint|Outlook|Teams|Windows|Edge",
        "2": "OneNote|OneDrive|Paint|Skype|Access|Publisher|Xbox",
        "3": "Visual Studio|Visual Studio Code|SharePoint|Project|Visio|Bing|Copilot",
        "4": "Defender|Clipchamp|To Do|Whiteboard|Forms|Sway|Planner",
        "5": "Power BI|Power Automate|Power Apps|Azure|Dynamics 365|Intune|Exchange",
        "6": "Notepad|Calculator|Terminal|PowerShell|Paint 3D|Photos|Snipping Tool",
        "7": "Internet Explorer|Windows Media Player|WordPad|InfoPath|Lync|NetMeeting"
      },
      "aliases": {
        "vs code": "Visual Studio Code",
        "vscode": "Visual Studio Code",
        "ms word": "Word",
        "ms excel": "Excel",
        "ms teams": "Teams",
        "ie": "Internet Explorer"
      }
    },
    {
      "id": "krn_alt_taskafajta",
      "group": "altalanos",
      "topicTag": "clothes",
      "style": "concrete",
      "prompt": "Táskafajta",
      "hint": "Pl. mindennapi, utazó- vagy alkalmi táska",
      "person": false,
      "wikiHints": [
        "taska",
        "hatizsak",
        "kezitaska",
        "ovtaska",
        "borond",
        "sporttaska",
        "laptoptaska"
      ],
      "enWikiHints": [
        "bag type",
        "backpack",
        "handbag",
        "tote bag",
        "duffel bag",
        "fanny pack"
      ],
      "tiers": {
        "1": "Hátizsák|Kézitáska|Válltáska|Övtáska|Sporttáska|Laptoptáska|Utazótáska",
        "2": "Bevásárlótáska|Bőrönd|Aktatáska|Iskolatáska|Borítéktáska|Sminktáska|Neszeszer",
        "3": "Crossbody táska|Tote bag|Strandtaska|Pelenkázótáska|Hűtőtáska|Szerszámos táska|Fényképezőgép-táska",
        "4": "Pénztárca|Hétvégi táska|Duffel bag|Kardigántáska|Kosár|Szatyor|Vászontáska",
        "5": "Hátitáska|Futártáska|Postástáska|Biciklis táska|Kerékpáros táska|Orvosi táska|Doktortáska",
        "6": "Tornazsák|Ékszertáska|Cipőtáska|Síbőrönd|Hangszertok|Golf-táska",
        "7": "Minaudière|Hobo bag|Saddle bag|Satchel|Clutch|Bucket bag"
      },
      "aliases": {
        "hatizsak": "Hátizsák",
        "ovtaska": "Övtáska",
        "sporttaska": "Sporttáska",
        "laptoptaska": "Laptoptáska",
        "iskolataska": "Iskolatáska",
        "tote": "Tote bag"
      }
    },
    {
      "id": "krn_alt_jegkrem_vagy_fagylaltmarka",
      "group": "altalanos",
      "topicTag": "food",
      "style": "concrete",
      "prompt": "Jégkrém- vagy fagylaltmárka",
      "hint": "Pl. bolti jégkrém vagy híres fagylaltmárka",
      "person": false,
      "wikiHints": [
        "jegkrem",
        "fagylalt",
        "magnum",
        "algida",
        "cornetto",
        "ben and jerrys",
        "haagen dazs"
      ],
      "enWikiHints": [
        "ice cream brand",
        "magnum",
        "ben and jerrys",
        "haagen dazs",
        "cornetto",
        "baskin robbins"
      ],
      "tiers": {
        "1": "Magnum|Algida|Cornetto|Ben & Jerry's|Häagen-Dazs|Carte d'Or|Solero",
        "2": "Calippo|Twister|Feast|Viennetta|Raffaello jégkrém|Ferrero Rocher jégkrém|Oreo jégkrém",
        "3": "M&M's jégkrém|Snickers jégkrém|Mars jégkrém|Bounty jégkrém|Twix jégkrém|Kinder jégkrém|Milka jégkrém",
        "4": "Schöller|Mövenpick|Gelarto Rosa|Fragola|Levandula Fagylaltozó|Baskin-Robbins|Dairy Queen",
        "5": "Lidl Gelatelli|Aldi Mucci|Sparta|Nuii|Kaktusz jégkrém|Tibi jégkrém|Gofri fagyi",
        "6": "Breyers|Blue Bunny|Talenti|Halo Top|Grom|Amorino|Yogen Früz",
        "7": "Sammontana|Motta|Antica Gelateria del Corso|Klingele|Jeni's|Van Leeuwen"
      },
      "aliases": {
        "magnum": "Magnum",
        "algida": "Algida",
        "cornetto": "Cornetto",
        "ben and jerrys": "Ben & Jerry's",
        "haagen dazs": "Häagen-Dazs",
        "carte dor": "Carte d'Or"
      }
    },
    {
      "id": "krn_alt_bongeszo_amit_netezeshez_hasznal",
      "group": "altalanos",
      "topicTag": "tech",
      "style": "concrete",
      "prompt": "Böngésző, amit netezéshez használsz",
      "hint": "Pl. asztali vagy mobilos webböngésző",
      "person": false,
      "wikiHints": [
        "bongeszo",
        "chrome",
        "firefox",
        "safari",
        "edge",
        "opera",
        "brave"
      ],
      "enWikiHints": [
        "web browser",
        "chrome",
        "firefox",
        "safari",
        "edge",
        "opera"
      ],
      "tiers": {
        "1": "Google Chrome|Mozilla Firefox|Safari|Microsoft Edge|Opera|Brave|Internet Explorer",
        "2": "Opera GX|Vivaldi|DuckDuckGo|Tor Browser|Arc|Samsung Internet|UC Browser",
        "3": "Yandex Browser|Chromium|Waterfox|LibreWolf|Floorp|Zen Browser|Maxthon",
        "4": "Dolphin Browser|Puffin|Ecosia|Avast Secure Browser|Pale Moon|SeaMonkey|Midori",
        "5": "Falkon|Qutebrowser|Lynx|W3m|K-Meleon|Netscape Navigator|Konqueror",
        "6": "Epiphany|GNOME Web|Orion|SigmaOS|Sidekick|Wavebox",
        "7": "Basilisk|Slimjet|Cent Browser|Iridium|Ungoogled Chromium|IceCat"
      },
      "aliases": {
        "chrome": "Google Chrome",
        "firefox": "Mozilla Firefox",
        "edge": "Microsoft Edge",
        "ie": "Internet Explorer",
        "tor": "Tor Browser",
        "ddg": "DuckDuckGo"
      }
    },
    {
      "id": "krn_alt_konyhai_fozesi_vagy_sutesi_mod",
      "group": "altalanos",
      "topicTag": "kitchen",
      "style": "creative",
      "prompt": "Konyhai főzési vagy sütési mód",
      "hint": "Pl. ételkészítési technika tűzhelyen, sütőben vagy grillen",
      "person": false,
      "wikiHints": [
        "fozes",
        "sutes",
        "parolas",
        "grillezes",
        "abrolas",
        "boviben sutes",
        "konfitalas"
      ],
      "enWikiHints": [
        "cooking method",
        "boiling",
        "baking",
        "roasting",
        "grilling",
        "steaming"
      ],
      "tiers": {
        "1": "Főzés|Sütés|Párolás|Grillezés|Bő olajban sütés|Pirítás|Dinsztelés",
        "2": "Gőzölés|Füstölés|Rántás|Rostonsütés|Bográcsban főzés|Air fryerben sütés|Mikrózás",
        "3": "Blansírozás|Posírozás|Abálás|Konfitálás|Karamellizálás|Flambírozás|Sous-vide",
        "4": "Wokozás|Sautézás|Pácolás|Brezírozás|Gratinírozás|Aszalás|Főzés kuktában",
        "5": "Kenyérsütés|Tűzhelyen sütés|Kemencében sütés|Kőlapos sütés|Faszénen sütés|Klaszter sütés|Teflonon sütés",
        "6": "Szárazon pirítás|Olaj nélküli sütés|Lassú főzés|Párolva sütés|Szalonnával tűzdelés|Kérgesítés",
        "7": "Szuvidálás|Molekuláris gélképzés|Nitrogénes hűtés|Tandoorban sütés|En papillote"
      },
      "aliases": {
        "fozes": "Főzés",
        "sutes": "Sütés",
        "parolas": "Párolás",
        "grillezes": "Grillezés",
        "air fryer": "Air fryerben sütés",
        "sous vide": "Sous-vide"
      }
    },
    {
      "id": "krn_alt_gyakori_fobia_vagy_felelem",
      "group": "altalanos",
      "topicTag": "wordplay",
      "style": "creative",
      "prompt": "Gyakori fóbia vagy félelem",
      "hint": "Pl. tériszony, pókfélelem vagy bezártságtól való félelem",
      "person": false,
      "wikiHints": [
        "fobia",
        "felelem",
        "teriszony",
        "klausztrofobia",
        "arachnofobia",
        "agorafobia"
      ],
      "enWikiHints": [
        "phobia",
        "fear of heights",
        "claustrophobia",
        "arachnophobia",
        "agoraphobia"
      ],
      "tiers": {
        "1": "Tériszony|Klausztrofóbia|Arachnofóbia|Sötéttől való félelem|Félelem a kígyóktól|Repülésfélelem|Tűfóbia",
        "2": "Agorafóbia|Szociális fóbia|Vérfóbia|Fogorvosfélelem|Viharfélelem|Vízfélelem|Kutyafóbia",
        "3": "Bohócfóbia|Magasságfélelem|Tömegfélelem|Baktériumfóbia|Rovarfóbia|Hányásfélelem|Halálfélelem",
        "4": "Tripofóbia|Nyilvános beszédtől való félelem|Egyedülléttől való félelem|Tűzfóbia|Sötétségfélelem|Darázsfóbia|Egérfóbia",
        "5": "Thalasszofóbia|Megalofóbia|Mizofóbia|Hematofóbia|Pánikfélelem|Nomofóbia|Xenofóbia",
        "6": "Trikofóbia|Ailurofóbia|Ornitofóbia|Pirofóbia|Niktofóbia|Akrofóbia|Aerofóbia",
        "7": "Coulrofóbia|Triszkaidekafóbia|Emetofóbia|Gephyrofóbia|Scopofóbia|Atelofóbia"
      },
      "aliases": {
        "teriszony": "Tériszony",
        "pokfelelem": "Arachnofóbia",
        "klausztrofobia": "Klausztrofóbia",
        "agorafobia": "Agorafóbia",
        "bohocfobia": "Bohócfóbia",
        "tripofobia": "Tripofóbia"
      }
    },
    {
      "id": "krn_alt_dinoszauruszfaj",
      "group": "altalanos",
      "topicTag": "animal",
      "style": "concrete",
      "prompt": "Dinoszauruszfaj",
      "hint": "Pl. T-Rex, Triceratops, Velociraptor vagy Brachiosaurus",
      "person": false,
      "wikiHints": [
        "dinoszaurusz",
        "tyrannosaurus",
        "triceratops",
        "velociraptor",
        "stegosaurus",
        "brachiosaurus"
      ],
      "enWikiHints": [
        "dinosaur",
        "tyrannosaurus",
        "triceratops",
        "velociraptor",
        "stegosaurus",
        "brachiosaurus"
      ],
      "tiers": {
        "1": "Tyrannosaurus rex|Triceratops|Velociraptor|Stegosaurus|Brachiosaurus|Diplodocus|Ankylosaurus",
        "2": "Spinosaurus|Allosaurus|Iguanodon|Parasaurolophus|Apatosaurus|Brontosaurus|Pachycephalosaurus",
        "3": "Carnotaurus|Giganotosaurus|Deinonychus|Oviraptor|Gallimimus|Compsognathus|Dilophosaurus",
        "4": "Baryonyx|Therizinosaurus|Styracosaurus|Protoceratops|Maiasaura|Corythosaurus|Edmontosaurus",
        "5": "Troodon|Microraptor|Archaeopteryx|Plateosaurus|Coelophysis|Ceratosaurus|Megalosaurus",
        "6": "Argentinosaurus|Dreadnoughtus|Patagotitan|Utahraptor|Herrerasaurus|Eoraptor|Kentrosaurus",
        "7": "Psittacosaurus|Heterodontosaurus|Lesothosaurus|Yutyrannus|Carcharodontosaurus|Tarbosaurus"
      },
      "aliases": {
        "t-rex": "Tyrannosaurus rex",
        "trex": "Tyrannosaurus rex",
        "raptor": "Velociraptor",
        "bronto": "Brontosaurus",
        "spino": "Spinosaurus",
        "anky": "Ankylosaurus"
      }
    },
    {
      "id": "krn_alt_mitologiai_vagy_mesebeli_leny",
      "group": "altalanos",
      "topicTag": "history",
      "style": "creative",
      "prompt": "Mitológiai vagy mesebeli lény",
      "hint": "Pl. sárkány, unikornis, sellő, griff vagy kentaur",
      "person": false,
      "wikiHints": [
        "mitologiai leny",
        "sarkany",
        "unikornis",
        "sello",
        "griff",
        "kentaur",
        "fonix"
      ],
      "enWikiHints": [
        "mythical creature",
        "dragon",
        "unicorn",
        "mermaid",
        "griffin",
        "centaur"
      ],
      "tiers": {
        "1": "Sárkány|Unikornis|Sellő|Vámpír|Vérfarkas|Tündér|Griff",
        "2": "Kentaur|Pegazus|Főnix|Minotaurusz|Küklopsz|Medúza|Törpe",
        "3": "Tünde|Manó|Goblin|Troll|Ogre|Óriás|Baziliszkusz",
        "4": "Hidra|Kiméra|Kerberosz|Szfinx|Szirén|Hárpia|Gorgó",
        "5": "Krakken|Leviatán|Yeti|Nagyláb|Loch Ness-i szörny|Gólem|Dzsinn",
        "6": "Turul|Csodaszarvas|Lidérc|Boszorkány|Vízimanó|Banshee|Kitsune",
        "7": "Mantikór|Gorgon|Szatír|Nimfa|Valkűr|Jormungandr|Fenrir"
      },
      "aliases": {
        "sarkany": "Sárkány",
        "egyszarvu": "Unikornis",
        "sello": "Sellő",
        "fonix": "Főnix",
        "vampir": "Vámpír",
        "nessie": "Loch Ness-i szörny"
      }
    },
    {
      "id": "krn_alt_valami_amit_osszehajtogatsz_miel",
      "group": "altalanos",
      "topicTag": "home",
      "style": "creative",
      "prompt": "Valami, amit összehajtogatsz, mielőtt elteszed",
      "hint": "Pl. ruha, ágynemű, papír vagy kempingfelszerelés",
      "person": false,
      "wikiHints": [
        "ruha",
        "polo",
        "torolkozo",
        "terkep",
        "levél",
        "takaró",
        "agynemu"
      ],
      "enWikiHints": [
        "foldable items",
        "clothes",
        "towel",
        "map",
        "blanket",
        "paper"
      ],
      "tiers": {
        "1": "Póló|Nadrág|Törölköző|Takaró|Lepedő|Papírlap|Térkép",
        "2": "Ing|Pulóver|Zokni|Alsónemű|Ágytakaró|Abrosz|Szalvéta",
        "3": "Levél|Papírrepülő|Origami|Sátor|Napernyő|Esernyő|Hálózsák",
        "4": "Matrac|Jógamatrac|Kempingszék|Ruhaszárító|Vasalódeszka|Babakocsi|Kartondoboz",
        "5": "Konyharuha|Párnahuzat|Paplanhuzat|Sál|Konyhai kötény|Köntös|Fürdőruha",
        "6": "Kottatartó|Kártyalap|Szórólap|Újság|Kifestő|Szőnyeg|Ponyva",
        "7": "Pléd|Kárpit|Flag|Csomagolópapír|Plakát|Műanyag zacskó"
      },
      "aliases": {
        "polo": "Póló",
        "torolkozo": "Törölköző",
        "terkep": "Térkép",
        "esernyo": "Esernyő",
        "abrosz": "Abrosz",
        "lepedo": "Lepedő"
      }
    },
    {
      "id": "krn_alt_uszohartyas_labu_allat",
      "group": "altalanos",
      "topicTag": "animal",
      "style": "creative",
      "prompt": "Úszóhártyás lábú állat",
      "hint": "Pl. vízi madár, kétéltű vagy emlős, amelynek ujjai között úszóhártya van",
      "person": false,
      "wikiHints": [
        "uszohartya",
        "vizimadar",
        "allat",
        "kacsa",
        "beka",
        "vidra"
      ],
      "enWikiHints": [
        "webbed feet",
        "waterfowl",
        "amphibian",
        "aquatic animal"
      ],
      "tiers": {
        "1": "Kacsa|Liba|Hattyú|Béka|Pingvin|Vidra|Hód",
        "2": "Pelikán|Kormorán|Sirály|Kacsacsőrű emlős|Jegesmedve|Récé|Vízityúk",
        "3": "Varangy|Unka|Szalamandra|Gőte|Albatrosz|Lunda|Fregattmadár",
        "4": "Gólyatöcs|Flamingó|Búvármadár|Vöcsök|Kócsag|Kanálasgém",
        "5": "Tengeri vidra|Mocsári teknős|Pézsmapocok|Nutria|Fekete hattyú|Tőkés réce",
        "6": "Kárókatona|Sarki lunda|Kéklábú szula|Pele|Bütykös hattyú|Nyári lúd",
        "7": "Axolotl|Vízisikló|Óriásvidra|Közönséges vörösfülű teknős|Zöld levelibéka|Pápaszemes pingvin"
      },
      "aliases": {
        "tokes rece": "Tőkés réce",
        "kacsacsoru": "Kacsacsőrű emlős",
        "tengeri vidra": "Tengeri vidra",
        "luda": "Liba",
        "breki": "Béka"
      }
    },
    {
      "id": "krn_alt_halfajta_akar_a_tanyeron_akar_a",
      "group": "altalanos",
      "topicTag": "animal",
      "style": "concrete",
      "prompt": "Halfajta (akár a tányéron, akár a vízben)",
      "hint": "Pl. édesvízi vagy tengeri hal, horgászatból vagy éttermi étlapról",
      "person": false,
      "wikiHints": [
        "hal",
        "halfajta",
        "horgaszat",
        "ponty",
        "lazac",
        "tonhal"
      ],
      "enWikiHints": [
        "fish species",
        "freshwater fish",
        "saltwater fish",
        "seafood"
      ],
      "tiers": {
        "1": "Ponty|Harcsa|Csuka|Lazac|Tonhal|Pisztráng|Hekk",
        "2": "Süllő|Keszeg|Kárász|Amur|Busa|Tőkehal|Makréla",
        "3": "Szardínia|Hering|Tintahal|Angolna|Márna|Balin|Domolykó",
        "4": "Garda|Compó|Küllő|Dévér|Koi ponty|Aranyhal|Guppi",
        "5": "Bohóchal|Cápa|Rája|Muréna|Kardhal|Barrakuda|Gömbhal",
        "6": "Viza|Tokhal|Tengeri sügér|Dorado|Tilápia|Pangasius",
        "7": "Repülőhal|Holdhal|Lámpáshal|Kékúszójú tonhal|Sárgaúszójú tonhal|Sziámi harcoshal"
      },
      "aliases": {
        "sullo": "Süllő",
        "dever": "Dévér",
        "tokehal": "Tőkehal",
        "bohochal": "Bohóchal",
        "arany hal": "Aranyhal"
      }
    },
    {
      "id": "krn_alt_weboldal_vagy_app_tanulashoz",
      "group": "altalanos",
      "topicTag": "tech",
      "style": "concrete",
      "prompt": "Weboldal vagy app tanuláshoz",
      "hint": "Pl. online oktatási platform, nyelvtanuló app vagy kvízoldal",
      "person": false,
      "wikiHints": [
        "tanulas",
        "alkalmazas",
        "oktatas",
        "duolingo",
        "wikipedia",
        "weboldal"
      ],
      "enWikiHints": [
        "learning app",
        "education website",
        "e-learning",
        "online course"
      ],
      "tiers": {
        "1": "Duolingo|YouTube|Wikipédia|Quizlet|Google Classroom|Coursera|Khan Academy",
        "2": "Kahoot|Udemy|edX|Babbel|Busuu|Memrise|Redmenta",
        "3": "Photomath|Wolfram Alpha|GeoGebra|Canva|Notion|Anki|Brilliant",
        "4": "Skillshare|MasterClass|Codecademy|freeCodeCamp|SoloLearn|LeetCode|Moodle",
        "5": "Zanza.tv|Sulinet|Okosdoboz|NKP|MozaWeb|KRÉTA|Wordwall",
        "6": "Mentimeter|Padlet|Prezi|Scratch|Mimo|DataCamp|Udacity",
        "7": "Socratic|Symbolab|Grammarly|Rosetta Stone|Drops|Tandem|HelloTalk"
      },
      "aliases": {
        "wiki": "Wikipédia",
        "yt": "YouTube",
        "classroom": "Google Classroom",
        "khan": "Khan Academy",
        "kreta": "KRÉTA",
        "wolfram": "Wolfram Alpha"
      }
    },
    {
      "id": "krn_alt_szakma_ahol_elromlott_dolgokat_j",
      "group": "altalanos",
      "topicTag": "job",
      "style": "creative",
      "prompt": "Szakma, ahol elromlott dolgokat javítanak meg",
      "hint": "Pl. mesterember vagy technikus, akit hívunk, ha valami elromlik",
      "person": false,
      "wikiHints": [
        "szakma",
        "szerelo",
        "javitas",
        "autoszerelo",
        "villanyszerelo",
        "vizvezetek"
      ],
      "enWikiHints": [
        "repair job",
        "mechanic",
        "technician",
        "electrician",
        "plumber"
      ],
      "tiers": {
        "1": "Autószerelő|Villanyszerelő|Vízvezeték-szerelő|Gázszerelő|Asztalos|Lakatos|Órás",
        "2": "Cipész|Szabó|Klímaszerelő|Kazánszerelő|Telefon-szervizes|Számítógép-szerelő|Karosszérialakatos",
        "3": "Bicikliszerelő|Motoroszerelő|Háztartásigép-szerelő|TV-szerelő|Zongorahangoló|Hangszerkészítő",
        "4": "Bádogos|Kőműves|Tetőfedő|Festő-mázoló|Burkoló|Redőnyszerelő|Zárcsere-mester",
        "5": "Gépésztechnikus|Hegesztő|Elektronikai műszerész|Repülőgép-szerelő|Hajószerelő|Optikus",
        "6": "Restaurátor|Könyvkötő|Kárpitos|Kovácsmester|Ékszerész|Fényképezőgép-szerelő",
        "7": "Ipari alpinista|Orvosi műszerész|Varrógép-szerelő|Kávégép-szervizes|Lifteknikus|Lift-szerelő"
      },
      "aliases": {
        "autoszerelo": "Autószerelő",
        "villany szerelo": "Villanyszerelő",
        "vizvezetek szerelo": "Vízvezeték-szerelő",
        "pc szerelo": "Számítógép-szerelő",
        "mobilszerviz": "Telefon-szervizes"
      }
    },
    {
      "id": "krn_alt_allat_amelyik_ket_labon_jar_de_n",
      "group": "altalanos",
      "topicTag": "animal",
      "style": "creative",
      "prompt": "Állat, amelyik két lábon jár, de nem repül",
      "hint": "Pl. röpképtelen madár, kenguru vagy főemlős, ami két lábon közlekedik",
      "person": false,
      "wikiHints": [
        "ket labon",
        "allat",
        "strucc",
        "pingvin",
        "kenguru",
        "ember"
      ],
      "enWikiHints": [
        "bipedal animal",
        "flightless bird",
        "kangaroo",
        "ostrich",
        "penguin"
      ],
      "tiers": {
        "1": "Ember|Strucc|Pingvin|Kenguru|Emu|Tyúk|Majom",
        "2": "Csimpánz|Gorilla|Orangután|Kivi|Kazuár|Nandu|Dínó",
        "3": "T-Rex|Velociraptor|Wallaby|Ugróegér|Medve|Szurikáta|Kakas",
        "4": "Páva|Gólya|Pulyka|Fácán|Gém|Flamingó|Fajd",
        "5": "Bonobó|Gibbon|Pávián|Maki|Szekszárd madár|Kakapó|Takahe",
        "6": "Jerboa|Kengurupatkány|Basilisk gyík|Galléros gyík|Óriás lajhár",
        "7": "Pángolin|Rövidcsőrű kivi|Királypingvin|Császárpingvin|Afrikai strucc|Dél-amerikai nandu"
      },
      "aliases": {
        "trex": "T-Rex",
        "csirke": "Tyúk",
        "csimpanz": "Csimpánz",
        "orangutan": "Orangután",
        "dinoszaurusz": "Dínó"
      }
    },
    {
      "id": "krn_alt_ismert_tancmozdulat_vagy_stilus",
      "group": "altalanos",
      "topicTag": "music",
      "style": "concrete",
      "prompt": "Ismert táncmozdulat vagy stílus",
      "hint": "Pl. társastánc, utcai tánc vagy híres mozdulat, amit mindenki felismer",
      "person": false,
      "wikiHints": [
        "tanc",
        "tancstilus",
        "hiphop",
        "salsa",
        "keringo",
        "moonwalk"
      ],
      "enWikiHints": [
        "dance move",
        "dance style",
        "ballet",
        "salsa",
        "hip hop dance"
      ],
      "tiers": {
        "1": "Salsa|Tangó|Keringő|Balett|Hip-hop|Breakdance|Moonwalk",
        "2": "Csárdás|Macarena|Floss|Dab|Shuffle|Twerk|Robot",
        "3": "Rumba|Cha-cha-cha|Samba|Jive|Paso doble|Swing|Twist",
        "4": "Polka|Kánkán|Charleston|Boogie-woogie|Rock and roll|Zumba|Bachata",
        "5": "Kizomba|Flamenco|Hastánc|Ír sztepp|Sztepptánc|Vogue|Krump",
        "6": "Popping|Locking|Waacking|House|Dancehall|Afrobeat|Gangnam Style",
        "7": "Lambada|Hula|Sirtaki|Kalinka|Körtánc|Bécskeringő|Angolkeringő"
      },
      "aliases": {
        "hiphop": "Hip-hop",
        "break": "Breakdance",
        "chacha": "Cha-cha-cha",
        "sztepp": "Sztepptánc",
        "rocky": "Rock and roll",
        "gangnam": "Gangnam Style"
      }
    },
    {
      "id": "krn_alt_madar_ami_nagyobb_egy_tyuknal",
      "group": "altalanos",
      "topicTag": "animal",
      "style": "creative",
      "prompt": "Madár, ami nagyobb egy tyúknál",
      "hint": "Pl. nagy testű ragadozó, vízimadár vagy futómadár",
      "person": false,
      "wikiHints": [
        "madar",
        "nagy madar",
        "sas",
        "golya",
        "strucc",
        "hattyu"
      ],
      "enWikiHints": [
        "large bird",
        "eagle",
        "swan",
        "ostrich",
        "stork"
      ],
      "tiers": {
        "1": "Strucc|Sas|Gólya|Hattyú|Páva|Pulyka|Liba",
        "2": "Flamingó|Pelikán|Daru|Gém|Kócsag|Emu|Keselyű",
        "3": "Kondor|Bagoly|Sólyom|Héja|Ölyv|Albatrosz|Kormorán",
        "4": "Tukán|Ara papagáj|Kakadu|Kazuár|Nandu|Fácán|Túzok",
        "5": "Uhu|Bölömbika|Kárókatona|Fregattmadár|Rétisas|Szirti sas",
        "6": "Fekete gólya|Marabu|Titkármadár|Kacagójankó|Dél-amerikai kondor",
        "7": "Császárpingvin|Királypingvin|Bütykös hattyú|Énekes hattyú|Fakó keselyű|Kerecsensólyom"
      },
      "aliases": {
        "ara": "Ara papagáj",
        "golya": "Gólya",
        "hattyu": "Hattyú",
        "tuzok": "Túzok",
        "kormoran": "Kormorán"
      }
    },
    {
      "id": "krn_alt_tejalapu_ital",
      "group": "altalanos",
      "topicTag": "drink",
      "style": "concrete",
      "prompt": "Tejalapú ital",
      "hint": "Pl. tejjel készülő meleg vagy hideg ital, kávé vagy turmix",
      "person": false,
      "wikiHints": [
        "tej",
        "ital",
        "kakaó",
        "tejeskave",
        "kefir",
        "turmix"
      ],
      "enWikiHints": [
        "milk drink",
        "dairy beverage",
        "latte",
        "milkshake",
        "kefir"
      ],
      "tiers": {
        "1": "Kakaó|Tejeskávé|Cappuccino|Latte|Turmix|Kefir|Író",
        "2": "Forró csoki|Jegeskávé|Milkshake|Gyümölcsjoghurt-ital|Macchiato|Chai latte",
        "3": "Matcha latte|Karamellás tej|Vaníliás tej|Epres tej|Banánturmix|Fehérjeturmix",
        "4": "Flat white|Cortado|Café au lait|Mézes tej|Fahéjas tej|Kókuszos tejital",
        "5": "Ayran|Lassi|Kumi|Tejturmix|Maltás tej|Mogyorós kakaó",
        "6": "Kurkuma latte|Arany tej|Kávés turmix|Tökfűszeres latte|Csokoládés tej",
        "7": "Dalgona kávé|Affogato|Boba tejes tea|Tajtékos tej|Bivalytej-ital|Kecsketejes kakaó"
      },
      "aliases": {
        "capuccino": "Cappuccino",
        "forro csokolade": "Forró csoki",
        "jeges kave": "Jegeskávé",
        "shake": "Milkshake",
        "bananturmix": "Banánturmix",
        "protein shake": "Fehérjeturmix"
      }
    },
    {
      "id": "krn_alt_sportag_ahol_szaltoznak_vagy_buk",
      "group": "altalanos",
      "topicTag": "sport",
      "style": "creative",
      "prompt": "Sportág, ahol szaltóznak vagy bukfenceznek",
      "hint": "Pl. akrobatikus, tornász vagy extrém sport, ahol forognak a levegőben",
      "person": false,
      "wikiHints": [
        "szalto",
        "bukfenc",
        "torna",
        "muugras",
        "parkour",
        "sportag"
      ],
      "enWikiHints": [
        "flip sport",
        "gymnastics",
        "diving",
        "parkour",
        "trampoline"
      ],
      "tiers": {
        "1": "Torna|Műugrás|Trambulin|Parkour|Akrobatika|Műkorcsolya|Breakdance",
        "2": "Szertorna|Ritmikus gimnasztika|Cheerleading|Freestyle sí|Snowboard|BMX|Gördeszka",
        "3": "Szinkronúszás|Kötéltánc|Légtorna|Szöcskeugrás|Capoeira|Tricking|Freerunning",
        "4": "Ugrókötél|Tornászat|Akrobatikus rock and roll|Műrepülés|Wakeboard|Szörf",
        "5": "Motocross freestyle|Kitesurf|Síakrobatika|Lóakrobatika|Voltizsálás|Cirkuszi akrobatika",
        "6": "Sziklás ugrás|Cliff diving|Slackline|Rúdtánc|Karikás légtorna|Selyemtánc",
        "7": "Tumbling|Dupla mini trambulin|Power tumbling|Aerobic sport|Akrobatikus torna|Talajtorna"
      },
      "aliases": {
        "rg": "Ritmikus gimnasztika",
        "bmx": "BMX",
        "deszka": "Gördeszka",
        "fmx": "Motocross freestyle",
        "cliff diving": "Cliff diving"
      }
    },
    {
      "id": "krn_alt_parfummarka",
      "group": "altalanos",
      "topicTag": "brand",
      "style": "concrete",
      "prompt": "Parfümmárka",
      "hint": "Pl. világhírű luxus vagy drogériás parfüm- és divatház",
      "person": false,
      "wikiHints": [
        "parfum",
        "marka",
        "chanel",
        "dior",
        "gucci",
        "versace"
      ],
      "enWikiHints": [
        "perfume brand",
        "fragrance house",
        "luxury perfume",
        "cologne"
      ],
      "tiers": {
        "1": "Chanel|Dior|Gucci|Versace|Calvin Klein|Hugo Boss|Armani",
        "2": "Paco Rabanne|Dolce & Gabbana|Yves Saint Laurent|Burberry|Lancôme|Givenchy|Tom Ford",
        "3": "Jean Paul Gaultier|Carolina Herrera|Boucheron|Bvlgari|Prada|Hermès|Kenzo",
        "4": "Narciso Rodriguez|Chloe|Marc Jacobs|Michael Kors|Jimmy Choo|Valentino|Moschino",
        "5": "Jo Malone|Creed|Byredo|Diptyque|Maison Margiela|Acqua di Parma|Guerlain",
        "6": "Issey Miyake|Davidoff|Lacoste|Ralph Lauren|Tommy Hilfiger|DKNY|Elizabeth Arden",
        "7": "Mugler|Montblanc|Viktor & Rolf|Azzaro|Kilian|Parfums de Marly|Amouage"
      },
      "aliases": {
        "ck": "Calvin Klein",
        "ysl": "Yves Saint Laurent",
        "dg": "Dolce & Gabbana",
        "jpg": "Jean Paul Gaultier",
        "boss": "Hugo Boss",
        "lancome": "Lancôme"
      }
    },
    {
      "id": "krn_alt_dolog_amit_hasznalat_elott_fel_k",
      "group": "altalanos",
      "topicTag": "home",
      "style": "creative",
      "prompt": "Dolog, amit használat előtt fel kell rázni",
      "hint": "Pl. folyadék, flakon vagy keverék, amelynek összetevői leülepednek",
      "person": false,
      "wikiHints": [
        "felrazni",
        "flakon",
        "festek",
        "szirup",
        "udito",
        "spré"
      ],
      "enWikiHints": [
        "shake well",
        "spray can",
        "medicine bottle",
        "juice",
        "dressing"
      ],
      "tiers": {
        "1": "Festékspray|Rostosan préselt gyümölcslé|Tejszínhab-spray|Salátaöntet|Körömlakk|Ketchup|Dezodor",
        "2": "Lázcsillapító szirup|Antibiotikum szuszpenzió|Koktél|Fehérjeturmix|Hajlakk|Naptej|Orrspray",
        "3": "Mustár|Majonéz|Szemcsepp|Folyékony alapozó|Rúzs helyett szájfény|Hibajavító",
        "4": "Kakaó|Baracklé|Narancslé|Kókusztej|Olaj-ecet öntet|Folyékony mosószer",
        "5": "Szódabikarbónás víz|Agyagpakolás|Kétfázisú sminklemosó|Parfüm|Fehérítő|Bőrápoló olaj",
        "6": "Vízfesték tubus|Temperafesték|Szilikon spray|WD-40|Habfürdő|Pürésített leves",
        "7": "Hógömb|Rázós játék|Bárka-koktél|Kávélikőr|Élesztős víz|Permetező"
      },
      "aliases": {
        "wd40": "WD-40",
        "hibajavito": "Hibajavító",
        "narancsle": "Narancslé",
        "tejszinhab": "Tejszínhab-spray",
        "koromlakk": "Körömlakk"
      }
    },
    {
      "id": "krn_alt_asztaltipus_a_lakasban",
      "group": "altalanos",
      "topicTag": "home",
      "style": "concrete",
      "prompt": "Asztaltípus a lakásban",
      "hint": "Pl. bútor, amit étkezésre, munkára, tanulásra vagy tárolásra használunk",
      "person": false,
      "wikiHints": [
        "asztal",
        "butor",
        "lakas",
        "etkezoasztal",
        "iroasztal",
        "dohanyzoasztal"
      ],
      "enWikiHints": [
        "table type",
        "furniture",
        "dining table",
        "desk",
        "coffee table"
      ],
      "tiers": {
        "1": "Étkezőasztal|Íróasztal|Dohányzóasztal|Konyhaasztal|Éjjeliszekrény-asztal|Számítógép-asztal|Teraszasztal",
        "2": "Fésülködőasztal|Sminkasztal|Bárasztal|Összecsukható asztal|Lerlerakó asztal|Kisasztal",
        "3": "Konzolasztal|Munkapad|Vasalódeszka|Sarokasztal|Üvegasztal|Bővíthető asztal",
        "4": "Tárgyalóasztal|Pelenkázóasztal|Tévéasztal|Hifi-asztal|Kerti asztal|Kerek asztal",
        "5": "Biliárdasztal|Pingpongasztal|Társasjáték-asztal|Rajzasztal|Varróasztal|Szabászasztal",
        "6": "Különleges bárpult|Laptop-asztal|Ágyasztal|Zsúrkocsi|Pultasztal|Alacsony asztal",
        "7": "Márványasztal|Tömörfa asztal|Kihúzható asztal|Állítható magasságú asztal|Falra szerelhető asztal|Bambuszasztal"
      },
      "aliases": {
        "pc asztal": "Számítógép-asztal",
        "kavezoasztal": "Dohányzóasztal",
        "etkezo": "Étkezőasztal",
        "iroasztal": "Íróasztal",
        "konyha asztal": "Konyhaasztal"
      }
    },
    {
      "id": "krn_alt_tipikus_megfazasos_tunet",
      "group": "altalanos",
      "topicTag": "body",
      "style": "concrete",
      "prompt": "Tipikus megfázásos tünet",
      "hint": "Pl. kellemetlen panasz nátha, influenza vagy torokgyulladás esetén",
      "person": false,
      "wikiHints": [
        "megfazas",
        "natha",
        "tunet",
        "kohoges",
        "laz",
        "orrfolyas"
      ],
      "enWikiHints": [
        "cold symptom",
        "flu symptom",
        "cough",
        "fever",
        "sore throat"
      ],
      "tiers": {
        "1": "Orrfolyás|Orrdugulás|Tüsszögés|Köhögés|Torokfájás|Láz|Fejfájás",
        "2": "Hőemelkedés|Fáradtság|Gyengeség|Hidegrázás|Rekedtség|Végtagfájdalom|Izomfájdalom",
        "3": "Könnyezés|Rossz közérzet|Étvágytalanság|Fülfájás|Arcüreggyulladás|Kaparó torok",
        "4": "Izzadás|Szédülés|Szaglásvesztés|Ízérzékelés-csökkenés|Nyelési nehézség|Hörghurut",
        "5": "Kimerültség|Álmatlanság|Fehér lepedék a torokban|Mandulagyulladás|Vörös szem|Nyomásérzet az arcon",
        "6": "Köhögési roham|Hörgés|Légzési nehézség|Sápadtság|Duzzadt nyirokcsomó|Fázósság",
        "7": "Hangvesztés|Orrvérzés|Szájszárazság|Kábultság|Köhögéssel járó mellkasi fájdalom|Fejnyomás"
      },
      "aliases": {
        "torokfajas": "Torokfájás",
        "orrfolyas": "Orrfolyás",
        "kohoges": "Köhögés",
        "tusszoges": "Tüsszögés",
        "laz": "Láz"
      }
    },
    {
      "id": "krn_alt_kefe_vagy_ecsettipus",
      "group": "altalanos",
      "topicTag": "home",
      "style": "concrete",
      "prompt": "Kefe- vagy ecsettípus",
      "hint": "Pl. tisztításhoz, szépségápoláshoz vagy festéshez használt kefe vagy ecset",
      "person": false,
      "wikiHints": [
        "kefe",
        "ecset",
        "fogkefe",
        "hajkefe",
        "sminkecset",
        "festecset"
      ],
      "enWikiHints": [
        "brush type",
        "toothbrush",
        "hairbrush",
        "paintbrush",
        "makeup brush"
      ],
      "tiers": {
        "1": "Fogkefe|Hajkefe|WC-kefe|Fésűkefe|Sminkecset|Festőecset|Körömkefe",
        "2": "Cipőkefe|Ruhakefe|Súrolókefe|Tangle Teezer|Szempillaspirál-kefe|Fogközkefe|Borotvapamacs",
        "3": "Púderecset|Pirosítóecset|Alapozóecset|Szemhéjecset|Körömfestő ecset|Akvarellecset|Olajfestő ecset",
        "4": "Hengerecset|Radiátorecset|Laposecset|Körbecset|Mosogatókefe|Palackmosó kefe|Gőzölős kefe",
        "5": "Kéményseprő kefe|Drótkefe|Lókefe|Kutyakefe|Macskakefe|Furminator|Masszázskefe",
        "6": "Bambusz fogkefe|Elektromos fogkefe|Szilikon kefe|Sütőecset|Bútorkefe|Porszívókefe",
        "7": "Kalligráfia-ecset|Legyezőecset|Pöttyöző ecset|Tuss ecset|Kőműves ecset|Poroló ecset"
      },
      "aliases": {
        "wc kefe": "WC-kefe",
        "fog kefe": "Fogkefe",
        "haj kefe": "Hajkefe",
        "smink ecset": "Sminkecset",
        "drotozott kefe": "Drótkefe"
      }
    },
    {
      "id": "krn_alt_testresz_amivel_egy_allat_vedeke",
      "group": "altalanos",
      "topicTag": "animal",
      "style": "creative",
      "prompt": "Testrész, amivel egy állat védekezik vagy támad",
      "hint": "Pl. karom, fog, szarv, páncél vagy méregfullánk",
      "person": false,
      "wikiHints": [
        "allat",
        "testresz",
        "vedekezes",
        "karom",
        "szarv",
        "fullank"
      ],
      "enWikiHints": [
        "animal defense",
        "claws",
        "horns",
        "venom",
        "shell"
      ],
      "tiers": {
        "1": "Fog|Karom|Szarv|Fullánk|Páncél|Tüske|Csőr",
        "2": "Farok|Patája|Agancs|Olló|Agara|Méregfog|Csáp",
        "3": "Bűzmirigy|Sörény|Vastag bőr|Pikkely|Karmos láb|Állkapocs|Nyelv",
        "4": "Sarkantyú|Szúrós szőr|Elektromos szerv|Tintazsák|Szemölcs|Kőkemény koponya",
        "5": "Csonttaraj|Fejpajzs|Tüskés farok|Méregtüske|Szelvényes páncél|Csattogó állkapocs",
        "6": "Csípőkészülék|Csalánsejt|Vérfröcskölő szem|Fénykibocsátó szerv|Bőrvitorla",
        "7": "Hátpajzs|Csápkorona|Önmegcsonkító farok|Savmirigy|Gázmirigy|Sárga nyálka"
      },
      "aliases": {
        "pata": "Patája",
        "agyar": "Agara",
        "szarva": "Szarv",
        "karma": "Karom",
        "fullank": "Fullánk"
      }
    },
    {
      "id": "krn_alt_dolog_ami_megved_a_naptol",
      "group": "altalanos",
      "topicTag": "travel",
      "style": "creative",
      "prompt": "Dolog, ami megvéd a naptól",
      "hint": "Pl. ruhadarab, krém vagy árnyékoló, amit nyáron a napsütés ellen használunk",
      "person": false,
      "wikiHints": [
        "napvedelem",
        "naptej",
        "napszemuveg",
        "napernyo",
        "arnyek",
        "kalap"
      ],
      "enWikiHints": [
        "sun protection",
        "sunscreen",
        "sunglasses",
        "umbrella",
        "hat"
      ],
      "tiers": {
        "1": "Naptej|Napszemüveg|Sapka|Kalap|Napernyő|Árnyék|Fa",
        "2": "Napellenző|Pergola|Redőny|Függöny|Szalmakalap|UV-szűrős póló|Baldahin",
        "3": "Sátor|Szalmatető|Napvitorla|Kendő|Sál|Széles karimájú kalap|Reluxa",
        "4": "Fényvédő krém|Ajakír SPF-fel|Hosszú ujjú ing|Autós napvédő|Fólia az ablakon|Zsalugáter",
        "5": "Esernyő|Házfal|Szikla|Erdei lombkorona|Bozótvidék|Pavilon",
        "6": "UV-szűrős ruha|Napvédő spray|Cink-oxid kenőcs|Géz kendő|Sivatagi turbán",
        "7": "Sötétítő fólia|Árnyékoló háló|Gépkocsi tető|Napozóágy-ernyő|Bambusz roló|Vászonernyő"
      },
      "aliases": {
        "napvedokrem": "Fényvédő krém",
        "uv polo": "UV-szűrős póló",
        "szalmakalap": "Szalmakalap",
        "baseball sapka": "Sapka",
        "napernyo": "Napernyő"
      }
    },
    {
      "id": "krn_alt_a_piros_egy_arnyalata",
      "group": "altalanos",
      "topicTag": "wordplay",
      "style": "creative",
      "prompt": "A piros egy árnyalata",
      "hint": "Pl. mélyebb, világosabb vagy különlegesebb vörös/piros színárnyalat",
      "person": false,
      "wikiHints": [
        "piros",
        "voros",
        "szin",
        "arnyalat",
        "bordó",
        "karmin"
      ],
      "enWikiHints": [
        "shades of red",
        "crimson",
        "scarlet",
        "burgundy",
        "magenta"
      ],
      "tiers": {
        "1": "Vörös|Bordó|Skarlát|Kármin|Rózsaszín|Cseresznye|Málna",
        "2": "Rubin|Bíbor|Tűzpiros|Meggypiros|Paradicsompiros|Korall|Rozsdavörös",
        "3": "Cinóber|Burgundi|Mahagóni|Téglavörös|Rézvörös|Gránátalma|Eperpiros",
        "4": "Vérvörös|Pipacspiros|Lazac|Rózsavörös|Mályva|Bíborvörös|Vörösbor",
        "5": "Kárminvörös|Szilva|Padlizsán|Okkervörös|Terrakotta|Paprikapiros|Siena",
        "6": "Alizarin|Karmazsin|Skarlátvörös|Szamóca|Áfonya|Királyvörös",
        "7": "Velencei vörös|Angol vörös|Indiai vörös|Oxáldivörös|Színarany vörös|Korallpiros"
      },
      "aliases": {
        "bordo": "Bordó",
        "skarlat": "Skarlát",
        "karmin": "Kármin",
        "tuzpiros": "Tűzpiros",
        "bibor": "Bíbor"
      }
    },
    {
      "id": "krn_alt_ajtotipus",
      "group": "altalanos",
      "topicTag": "home",
      "style": "concrete",
      "prompt": "Ajtótípus",
      "hint": "Pl. lakásban, épületben vagy járművön található ajtófajta",
      "person": false,
      "wikiHints": [
        "ajto",
        "tolóajtó",
        "bejarati ajto",
        "erkelyajto",
        "epiteszet",
        "nyilaszaró"
      ],
      "enWikiHints": [
        "door type",
        "sliding door",
        "front door",
        "french door",
        "revolving door"
      ],
      "tiers": {
        "1": "Bejárati ajtó|Beltéri ajtó|Tolóajtó|Erkélyajtó|Teraszajtó|Üvegajtó|Garázsajtó",
        "2": "Lengőajtó|Forgóajtó|Harmonikaajtó|Páncélajtó|Tűzgátló ajtó|Kétszárnyú ajtó|Faajtó",
        "3": "Fémajtó|Műanyag ajtó|Pinceajtó|Padlásajtó|Főbejárat|Vészkijárat|Zuhanyajtó",
        "4": "Kutyabejáró|Macskaajtó|Zsilipajtó|Szekrényajtó|Hűtőajtó|Sütőajtó|Liftajtó",
        "5": "Autóajtó|Vonatajtó|Repülőgép-ajtó|Páncélterem-ajtó|Istállóajtó|Kovácsoltvas ajtó",
        "6": "Zsalus ajtó|Franciaajtó|Szárnyas ajtó|Bukó-nyíló ajtó|Billenőajtó|Szekcionált ajtó",
        "7": "Titkos ajtó|Csapóajtó|Reteszajtó|Fotocellás ajtó|Zajos lengőajtó|Függönyajtó"
      },
      "aliases": {
        "toloajto": "Tolóajtó",
        "erkely": "Erkélyajtó",
        "garazs": "Garázsajtó",
        "lengőajtó": "Lengőajtó",
        "francia ajto": "Franciaajtó"
      }
    },
    {
      "id": "krn_alt_allat_aminek_szarva_vagy_agancsa",
      "group": "altalanos",
      "topicTag": "animal",
      "style": "creative",
      "prompt": "Állat, aminek szarva vagy agancsa van",
      "hint": "Pl. kérődző, vadon élő vagy háziállat, amelynek fején szarv vagy agancs nő",
      "person": false,
      "wikiHints": [
        "szarv",
        "agancs",
        "szarvas",
        "tehén",
        "kecske",
        "orrszarvu"
      ],
      "enWikiHints": [
        "horned animal",
        "antlers",
        "deer",
        "goat",
        "rhinoceros"
      ],
      "tiers": {
        "1": "Szarvas|Őz|Tehén|Bika|Kecske|Kos|Orrszarvú",
        "2": "Jávorszarvas|Rénszarvas|Bivaly|Bölény|Zerge|Muflon|Dámszarvas",
        "3": "Antilop|Gazella|Gnú|Kőszáli kecske|Jak|Bivalybika|Zsiráf",
        "4": "Impala|Kudu|Oryx|Gáur|Szibériai kőszáli kecske|Vaddisznó helyett varacskos disznó|Szteppeszamár",
        "5": "Szarvasbogár|Orrszarvúbogár|Vikunya|Moose|Wapiti|Pézsmatulok",
        "6": "Magyar szürke marha|Skót felföldi marha|Bőgő szarvas|Kaffer bivaly|Fehér orrszarvú",
        "7": "Fekete orrszarvú|Indiai orrszarvú|Óriás jávorantilop|Gerenuk|Csavartszarvú kecske|Római szarvas"
      },
      "aliases": {
        "marha": "Tehén",
        "javorszarvas": "Jávorszarvas",
        "renszarvas": "Rénszarvas",
        "orrszarvu": "Orrszarvú",
        "damszarvas": "Dámszarvas"
      }
    },
    {
      "id": "krn_alt_bo_olajban_sult_etel",
      "group": "altalanos",
      "topicTag": "food",
      "style": "creative",
      "prompt": "Bő olajban sült étel",
      "hint": "Pl. rántott, fritőzben vagy olajban ropogósra sütött klasszikus étel",
      "person": false,
      "wikiHints": [
        "olajban sult",
        "rantott",
        "langos",
        "sult krumpli",
        "fank",
        "etel"
      ],
      "enWikiHints": [
        "deep fried food",
        "french fries",
        "schnitzel",
        "donut",
        "tempura"
      ],
      "tiers": {
        "1": "Lángos|Sült krumpli|Rántott hús|Rántott sajt|Fánk|Rántott gomba|Hagymakarika",
        "2": "Csirkeszárny|Rántott karfiol|Rántott cukkini|Tavaszi tekercs|Tempura|Churros|Falafel",
        "3": "Halrudacska|Rántott camembert|Rántott máj|Rántott velő|Corn dog|Sült kolbász",
        "4": "Arancini|Samosa|Pakora|Kroki|Chips|Tortilla chips|Kürtőskalács helyett forgácsfánk",
        "5": "Toltott paprika rántva|Rántott padlizsán|Rántott hagymakarika|Rántott tintahal|Calamari|Nuggets",
        "6": "Kacsamell rántva|Rántott csirkemell|Rántott hal|Rántott brokkoli|Rántott zeller",
        "7": "Rántott spárga|Rántott avokádó|Rántott fagylalt|Rántott banán|Rántott Mars csoki|Krumplilángos"
      },
      "aliases": {
        "hasab": "Sült krumpli",
        "ranthott hus": "Rántott hús",
        "csirke nuggets": "Nuggets",
        "kroki": "Kroki",
        "langos": "Lángos"
      }
    },
    {
      "id": "krn_alt_papirfajta_amivel_talalkozol_a_h",
      "group": "altalanos",
      "topicTag": "home",
      "style": "creative",
      "prompt": "Papírfajta, amivel találkozol a hétköznapokban",
      "hint": "Pl. íráshoz, csomagoláshoz, higiéniai célra vagy nyomtatáshoz használt papír",
      "person": false,
      "wikiHints": [
        "papir",
        "papirfajta",
        "nyomtato",
        "karton",
        "szalvetta",
        "zsebkendo"
      ],
      "enWikiHints": [
        "paper type",
        "cardboard",
        "tissue",
        "parchment",
        "newspaper"
      ],
      "tiers": {
        "1": "WC-papír|Papírzsebkendő|Szalvéta|Konyhai papírtörlő|A4-es papír|Kartonpapír|Újságpapír",
        "2": "Sütőpapír|Csomagolópapír|Fényes papír|Rajzlap|Post-it|Krepp-papír|Alufólia helyett zsírpapír",
        "3": "Itatóspapír|Fotópapír|Kottapapír|Selyempapír|Pauszpapír|Indigópapír|Öntapadós papír",
        "4": "Hullámpapír|Színes papír|Merített papír|Pergamen|Hőpapír|Nyugtapapír|Bankjegypapír",
        "5": "Környezetbarát papír|Újrahasznosított papír|Kartonlap|Nátronpapír|Milliméterpapír|Vonalas papír",
        "6": "Kockás papír|Sima papír|Tapéta|Borítékpapír|Csiszolópapír|Lakmuszpapír",
        "7": "Papirusz|Rizspapír|Bambuszpapír|Selyemfényű papír|Matt fotópapír|Holografikus papír"
      },
      "aliases": {
        "wc papir": "WC-papír",
        "zsepi": "Papírzsebkendő",
        "sutopapir": "Sütőpapír",
        "a4": "A4-es papír",
        "smirgli": "Csiszolópapír"
      }
    },
    {
      "id": "krn_alt_csokimarka_amit_biztosan_ettel_m",
      "group": "altalanos",
      "topicTag": "brand",
      "style": "concrete",
      "prompt": "Csokimárka, amit biztosan ettél már",
      "hint": "Pl. népszerű táblás csoki, szelet vagy bonbon a boltok polcairól",
      "person": false,
      "wikiHints": [
        "csokolade",
        "marka",
        "milka",
        "kinder",
        "snickers",
        "turo rudi"
      ],
      "enWikiHints": [
        "chocolate brand",
        "candy bar",
        "milka",
        "ferrero",
        "lindt"
      ],
      "tiers": {
        "1": "Milka|Kinder|Snickers|Mars|Twix|Bounty|KitKat",
        "2": "Boci|Tibi|Sport szelet|Balaton szelet|Lindt|Ritter Sport|Ferrero Rocher",
        "3": "Raffaello|Toffifee|Merci|Toblerone|M&M’s|Smarties|Lion",
        "4": "Kajmak helyett Konyakmeggy|Vadása|Szerencsi|Piros Mogyorós|Bohóc|Kapucíner|Szamba",
        "5": "Melba|Duna kavics|Francia drazsé|Negra|Toto|Knoppers|Duplo",
        "6": "After Eight|Galaxy|Cadbury|Hershey’s|Reese’s|Nussbeisser|Schogetten",
        "7": "Stühmer|Szamos|Ghraoui|Godiva|Ghirardelli|Cote d’Or|Tony’s Chocolonely"
      },
      "aliases": {
        "mms": "M&M’s",
        "sport": "Sport szelet",
        "balaton": "Balaton szelet",
        "ferrero": "Ferrero Rocher",
        "ritter": "Ritter Sport"
      }
    },
    {
      "id": "krn_alt_vilaghiru_youtuber_vagy_tartalom",
      "group": "altalanos",
      "topicTag": "person",
      "style": "creative",
      "prompt": "Világhírű youtuber vagy tartalomgyártó",
      "hint": "Pl. több millió követővel rendelkező külföldi videós, streamer vagy tiktoker",
      "person": true,
      "wikiHints": [
        "youtuber",
        "tartalomgyarto",
        "mrbeast",
        "pewdiepie",
        "streamer",
        "tiktok"
      ],
      "enWikiHints": [
        "famous youtuber",
        "content creator",
        "mrbeast",
        "pewdiepie",
        "streamer"
      ],
      "tiers": {
        "1": "MrBeast|PewDiePie|Markiplier|IShowSpeed|Logan Paul|Jake Paul|Dude Perfect",
        "2": "KSI|Casey Neistat|Marques Brownlee|Emma Chamberlain|Khaby Lame|Ninja|Dream",
        "3": "Linus Tech Tips|Veritasium|Vsauce|Kurzgesagt|Jacksepticeye|DanTDM|Mark Rober",
        "4": "Sidemen|Kai Cenat|xQc|Pokimane|Valkyrae|Sykkuno|Shroud",
        "5": "Binging with Babish|Gordon Ramsay|Nick DiGiovanni|Bayashi|Zach King|Lilly Singh",
        "6": "MKBHD|Unbox Therapy|JerryRigEverything|Tom Scott|Johnny Harris|CaspianReport",
        "7": "Charlie|MoistCr1TiKaL|Penguinz0|Ryan Trahan|Airrack|Faze Rug|SSSniperWolf"
      },
      "aliases": {
        "mr beast": "MrBeast",
        "mkbhd": "Marques Brownlee",
        "speed": "IShowSpeed",
        "linus": "Linus Tech Tips",
        "pewds": "PewDiePie"
      }
    },
    {
      "id": "krn_alt_horrorfilm_sorozat",
      "group": "altalanos",
      "topicTag": "film",
      "style": "concrete",
      "prompt": "Horrorfilm-sorozat",
      "hint": "Pl. több részből álló híres horrorfilm-széria vagy franchise",
      "person": false,
      "wikiHints": [
        "horror",
        "film",
        "sorozat",
        "sikoly",
        "furesz",
        "dzson"
      ],
      "enWikiHints": [
        "horror film series",
        "franchise",
        "halloween",
        "scream",
        "saw"
      ],
      "tiers": {
        "1": "Sikoly|Fűrész|Halloween|Péntek 13.|Rémálom az Elm utcában|Démonok között|Az",
        "2": "Paranormal Activity|Insidious|Végső állomás|Chucky|Annabelle|Texasi láncfűrészes",
        "3": "Az ördögűző|A kör|A démon arca|Halálos kitérő|Bőrpofa|Kaptár",
        "4": "A múmia|Alien|Ragadozó|Underworld|Drakula|Frankenstein|Közös átok",
        "5": "A tisztítás éjszakája|A sötétség áldozata|A barlang|A köd|Fekete karácsony|Gonosz halott",
        "6": "Hellraiser|Candyman|Leprechaun|Tremors|Critters|Poltergeist",
        "7": "A sziget|Az árva|A hangok|Kegyetlen játékok|Vérfarkas|A kísértet"
      },
      "aliases": {
        "scream": "Sikoly",
        "saw": "Fűrész",
        "it": "Az",
        "conjuring": "Démonok között",
        "resident evil": "Kaptár"
      }
    },
    {
      "id": "krn_alt_fank_vagy_peksutemeny_fajta",
      "group": "altalanos",
      "topicTag": "food",
      "style": "creative",
      "prompt": "Fánk- vagy péksütemény-fajta",
      "hint": "Pl. édes vagy sós péksütemény, fánk vagy kalácsfajta",
      "person": false,
      "wikiHints": [
        "fank",
        "peksutemeny",
        "kifli",
        "zsömle",
        "croissant",
        "kakaos csiga"
      ],
      "enWikiHints": [
        "pastry",
        "donut",
        "croissant",
        "bakery",
        "bun"
      ],
      "tiers": {
        "1": "Szalagos fánk|Csörögefánk|Kakaós csiga|Croissant|Kifli|Zsemle|Pogácsa",
        "2": "Túros batyu|Lekváros bukta|Kürtőskalács|Pizzás csiga|Briós|Kalács|Fánk lyukas",
        "3": "Fajta fánk|Amerikai fánk|Berliner|Churros|Vajas kifli|Sajtos rúd|Tepertős pogácsa",
        "4": "Fonott kalács|Diós csiga|Fahéjas csiga|Mákos patkó|Diós patkó|Képviselőfánk|Eclair",
        "5": "Krémes|Rétes|Almástáska|Túrós táska|Barackos táska|Szilvás bukta|Pozsonyi kifli",
        "6": "Bagel|Perecek|Sajtos kifli|Magvas zsemle|Focaccia|Ciabatta",
        "7": "Kouign-amann|Pain au chocolat|Cinnamon roll|Cannoli|Karamellás fánk|Vaníliás fánk"
      },
      "aliases": {
        "donut": "Amerikai fánk",
        "szalagos": "Szalagos fánk",
        "csiga": "Kakaós csiga",
        "pogacsa": "Pogácsa",
        "kurtoskalacs": "Kürtőskalács"
      }
    },
    {
      "id": "krn_alt_hires_hajo_a_valosagbol_vagy_fil",
      "group": "altalanos",
      "topicTag": "vehicle",
      "style": "creative",
      "prompt": "Híres hajó a valóságból vagy filmekből",
      "hint": "Pl. történelmi óceánjáró, kalózhajó, csatahajó vagy híres filmbeli hajó",
      "person": false,
      "wikiHints": [
        "hajo",
        "titanic",
        "fekete gyongy",
        "santa maria",
        "hajozas",
        "tortenelem"
      ],
      "enWikiHints": [
        "famous ship",
        "titanic",
        "black pearl",
        "mayflower",
        "battleship"
      ],
      "tiers": {
        "1": "Titanic|Fekete Gyöngy|Santa Maria|Mayflower|Bolygó Hollandi|HMS Victory|Bismarck",
        "2": "HMS Bounty|USS Enterprise|Queen Mary|Costa Concordia|Lusitania|Britannic|Olympic",
        "3": "Beagle|Endurance|Fram|Kon-Tiki|Cutty Sark|Nautilus|Pequod",
        "4": "Argo|Noé bárkája|Károly|Vasa|Yamato|Missouri|Arizona",
        "5": "HMS Beagle|USS Constitution|USS Nimitz|HMS Hood|Scharnhorst|Andrea Doria",
        "6": "Jolly Roger|Queen Anne’s Revenge|Silent Mary|Interceptor|HMS Endeavour|Niña",
        "7": "Pinta|Carpathia|Californian|Goya|Wilhelm Gustloff|SS Normandie"
      },
      "aliases": {
        "titanik": "Titanic",
        "black pearl": "Fekete Gyöngy",
        "flying dutchman": "Bolygó Hollandi",
        "enterprise": "USS Enterprise",
        "noe barkaja": "Noé bárkája"
      }
    },
    {
      "id": "krn_alt_pizzafeltet",
      "group": "altalanos",
      "topicTag": "food",
      "style": "concrete",
      "prompt": "Pizzafeltét",
      "hint": "Pl. hús, sajt, zöldség vagy szósz, amit szívesen teszel a pizzára",
      "person": false,
      "wikiHints": [
        "pizza",
        "feltet",
        "szalami",
        "sajt",
        "gomba",
        "oliva"
      ],
      "enWikiHints": [
        "pizza topping",
        "pepperoni",
        "mozzarella",
        "mushrooms",
        "olives"
      ],
      "tiers": {
        "1": "Sajt|Sonka|Szalámi|Gomba|Kukorica|Mozzarella|Paradicsom",
        "2": "Olívabogyó|Ananász|Bacon|Csirke|Pepperóni|Lilahagyma|Paprika",
        "3": "Tonhal|Rucola|Prosciutto|Parmezán|Gorgonzola|Jalapeno|Fokhagyma",
        "4": "Articsóka|Kapribogyó|Szardella|Tükörtojás|Spenót|Brokkoli|Cukkini",
        "5": "Padlizsán|Kolbász|Füstölt sajt|Kecskesajt|Kéksajt|Cheddar|Bologna",
        "6": "Garnéla|Kagyló|Tintahal|BBQ szósz|Fokhagymás tejföl|Pesto|Torma",
        "7": "Füge|Körte|Dió|Szarvasgomba|Aszalt paradicsom|Cékla|Sütőtök"
      },
      "aliases": {
        "mozzarella": "Mozzarella",
        "oliva": "Olívabogyó",
        "szalonna": "Bacon",
        "pepperoni": "Pepperóni",
        "sonkas": "Sonka"
      }
    },
    {
      "id": "krn_alt_mergezo_allat",
      "group": "altalanos",
      "topicTag": "animal",
      "style": "creative",
      "prompt": "Mérgező állat",
      "hint": "Pl. kígyó, pók, skorpió, medúza vagy béka, amely mérget termel",
      "person": false,
      "wikiHints": [
        "mergezo",
        "allat",
        "kigyo",
        "pok",
        "skorpio",
        "meduza"
      ],
      "enWikiHints": [
        "venomous animal",
        "poisonous animal",
        "snake",
        "spider",
        "scorpion"
      ],
      "tiers": {
        "1": "Kobra|Vipera|Fekete özvegy|Skorpió|Medúza|Darázs|Méh",
        "2": "Csörgőkígyó|Fekete mamba|Nyílméregbéka|Gömbsugárú hal|Kockamedúza|Tarantula|Százlábú",
        "3": "Keresztes vipera|Korallkígyó|Zöld mamba|Taipan|Kacsacsőrű emlős|Komodói varánusz|Kúpcsiga",
        "4": "Kékgyűrűs polip|Kőhal|Tűzhal|Pókszerűek|Barna remetepók|Brazíliai vándorpók|Lódarázs",
        "5": "Bütykös vipera|Mamba|Rája|Tüskés rája|Közönséges darázs|Hangya|Püspökfóka",
        "6": "Mérges gila|Mexikói viperagyík|Sárga csatornaskorpió|Halálhozó skorpió|Tengeri kígyó",
        "7": "Közönséges keresztespók|Bársonyos hangya|Mérges csók|Állati béka|Portugál gálya|Szarvasvipera"
      },
      "aliases": {
        "feketozvegy": "Fekete özvegy",
        "nyilmeregbeka": "Nyílméregbéka",
        "kekgyurus polip": "Kékgyűrűs polip",
        "gombhal": "Gömbsugárú hal",
        "komodoi varanusz": "Komodói varánusz"
      }
    },
    {
      "id": "krn_alt_dolog_ami_zajt_ad_amikor_elindul",
      "group": "altalanos",
      "topicTag": "tech",
      "style": "creative",
      "prompt": "Dolog, ami zajt ad, amikor elindul",
      "hint": "Pl. gép, jármű vagy háztartási eszköz, amely bekapcsoláskor hangos",
      "person": false,
      "wikiHints": [
        "zaj",
        "hang",
        "indulas",
        "motor",
        "gep",
        "porszivo"
      ],
      "enWikiHints": [
        "noisy start",
        "engine",
        "appliance",
        "vacuum",
        "alarm"
      ],
      "tiers": {
        "1": "Autó|Motor|Porszívó|Mosógép|Fűnyíró|Hajszárító|Turmixgép",
        "2": "Láncfűrész|Fúrógép|Repülőgép|Vonat|Busz|Traktor|Hűtőgép",
        "3": "Mikrohullámú sütő|Kávéfőző|Számítógép|Nyomtató|Légkondi|Lombporszívó|Flex",
        "4": "Mosogatógép|Szárítógép|Vízforraló|Párásító|Gőztisztító|Szellőztető|Ventilátor",
        "5": "Hajó|Helikopter|Hőlégballon|Tűzoltóautó|Mentőautó|Hómaró|Úthenger",
        "6": "Kombájn|Keverőgép|Robotgép|Sütő|Kenyérpirító|Játékautó|Riasztó",
        "7": "Generátor|Kompresszor|Söprőgép|Szivattyú|Gázkazán|Kültéri egység"
      },
      "aliases": {
        "mikro": "Mikrohullámú sütő",
        "pc": "Számítógép",
        "furo": "Fúrógép",
        "klima": "Légkondi",
        "motorbicikli": "Motor"
      }
    },
    {
      "id": "krn_alt_dolog_amit_ha_leejtesz_nagy_valo",
      "group": "altalanos",
      "topicTag": "home",
      "style": "creative",
      "prompt": "Dolog, amit ha leejtesz, nagy valószínűséggel összetörik",
      "hint": "Pl. törékeny üveg, kerámia, porcelán vagy elektronikai eszköz",
      "person": false,
      "wikiHints": [
        "torekeny",
        "uveg",
        "porcelan",
        "pohar",
        "tanyer",
        "telefon"
      ],
      "enWikiHints": [
        "fragile object",
        "glass",
        "ceramic",
        "egg",
        "phone screen"
      ],
      "tiers": {
        "1": "Pohár|Tányér|Telefon|Tojás|Tükör|Váza|Ablaküveg",
        "2": "Borospohár|Csésze|Bögre|Villanykörte|Parfümös üveg|Borosüveg|Befőttesüveg",
        "3": "Szemüveg|Laptop|Tablet|Óraüveg|Teáskanna|Porcelán baba|Kerámia szobor",
        "4": "Karácsonyfadísz|Képkeret|Kristálypohár|Kancsó|Szószos tál|Leveses tál|Hamutartó",
        "5": "Fényképezőgép-objektív|Fűszertartó üveg|Pálinkáspohár|Pezzsgőspohár|Söröskorsó|Üvegpalack",
        "6": "Kijelző|Karóra|Sminktükör|Púderdoboz|Szemhéjpaletta|Körömlakkos üveg",
        "7": "Kémcső|Lombik|Kvarcóra|Porcelán csészealj|Hógömb|Lámpabúra"
      },
      "aliases": {
        "mobil": "Telefon",
        "bortartaly": "Borosüveg",
        "eg": "Villanykörte",
        "disz": "Karácsonyfadísz",
        "boros pohar": "Borospohár"
      }
    },
    {
      "id": "krn_alt_dolog_ami_megduzzad_vagy_megno_v",
      "group": "altalanos",
      "topicTag": "science",
      "style": "creative",
      "prompt": "Dolog, ami megduzzad vagy megnő vízben",
      "hint": "Pl. élelmiszer, növényi mag vagy tárgy, ami vizet szív magába",
      "person": false,
      "wikiHints": [
        "megduzzad",
        "viz",
        "szivacs",
        "rizs",
        "chiamag",
        "teszta"
      ],
      "enWikiHints": [
        "swells in water",
        "sponge",
        "rice",
        "chia seeds",
        "pasta"
      ],
      "tiers": {
        "1": "Szivacs|Rizs|Tészta|Chia mag|Zabpehely|Bab|Lencse",
        "2": "Kenyér|Zsemle|Pelenka|Zselatingyöngy|Fa|Papír|Vattakorong",
        "3": "Sárgaborsó|Mazsola|Aszalt szilva|Aszalt sárgabarack|Körömpörkölt helyett tarhonya|Bulgur|Kuszkusz",
        "4": "Haj|Köröm|Bőr|Ujjbegy|Gomba|Fafüle gomba|Shiitake",
        "5": "Orbeez|Vízgyöngy|Agaragár|Lenmag|Útifűmaghéj|Pudingpor|Zselatin",
        "6": "Szárított gyümölcs|Száraz kenyér|Búzadara|Kukoricadara|Gersli|Köles",
        "7": "Hínár|Alga|Nori lap|Rizspapír|Karton|Rétegelt lemez"
      },
      "aliases": {
        "chia": "Chia mag",
        "zab": "Zabpehely",
        "vatta": "Vattakorong",
        "vizgyongy": "Vízgyöngy",
        "orbeez": "Orbeez"
      }
    },
    {
      "id": "krn_alt_regi_kutyu_amit_ma_mar_kivalt_a",
      "group": "altalanos",
      "topicTag": "tech",
      "style": "creative",
      "prompt": "Régi kütyü, amit ma már kivált a telefonod",
      "hint": "Pl. régi elektronikai eszköz, ami a fiók mélyén pihen",
      "person": false,
      "wikiHints": [
        "regi elektronika",
        "kutyu",
        "okostelefon",
        "technologia",
        "eszkoz",
        "retro"
      ],
      "enWikiHints": [
        "retro gadget",
        "obsolete technology",
        "consumer electronics",
        "smartphone"
      ],
      "tiers": {
        "1": "ébresztőóra|fényképezőgép|MP3-lejátszó|számológép|elemlámpa|naptár|karóra",
        "2": "GPS|iránytű|tükör|diktafon|walkman|discman|videokamera",
        "3": "telefonkönyv|térkép|zsebszámológép|rádió|magnó|jegyzetfüzet|stopper",
        "4": "vonalkódolvasó|szkenner|e-könyv olvasó|hordozható játékkonzol|kézi konzol|távirányító|bankkártya",
        "5": "vízmérték|lépésszámláló|pulzusmérő|hangológép|metronóm|tolmácskészülék|fordítógép",
        "6": "fax|telefonfülke|személyhívó|PDA|digitális képkeret|minidisc|kazettás magnó",
        "7": "diasorozat-vetítő|hordozható TV|GPS-es autós navigáció|digitális stopper|pocket PC|szótárgép|képnagyító"
      },
      "aliases": {
        "ebresztoora": "ébresztőóra",
        "fenykepezogep": "fényképezőgép",
        "mp3 lejatszo": "MP3-lejátszó",
        "szamologep": "számológép",
        "elemlampa": "elemlámpa",
        "iranytu": "iránytű"
      }
    },
    {
      "id": "krn_alt_sportag_ahol_sisakot_hordanak",
      "group": "altalanos",
      "topicTag": "sport",
      "style": "creative",
      "prompt": "Sportág, ahol sisakot hordanak",
      "hint": "Pl. védőfelszereléshez kötelező fejvédő tartozó sport",
      "person": false,
      "wikiHints": [
        "sportag",
        "sisak",
        "vedofelszereles",
        "kerekpar",
        "motorsport",
        "jegkorong"
      ],
      "enWikiHints": [
        "helmet sport",
        "protective gear",
        "cycling",
        "motorsport",
        "hockey"
      ],
      "tiers": {
        "1": "kerékpározás|jégkorong|amerikai foci|síelés|snowboard|motorozás|Forma-1",
        "2": "lovaglás|gördeszkázás|görkorcsolyázás|sziklamászás|baseball|krikett|boksz",
        "3": "BMX|motokrossz|rally|bob|szánkó|skeleton|gyorskorcsolya",
        "4": "kajak-kenu vadvízi|barlangászat|ejtőernyőzés|siklóernyőzés|vívás|lacrosse|hurling",
        "5": "görhoki|padlógörhoki|roller derby|gyeplabda kapus|kézilabda kapus|birkózás|taekwondo",
        "6": "bobszánkózás|hegyi kerékpározás|downhill|enduro|trial|salakmotor|vízilabda sapka helyett fejvédő",
        "7": "kendo|jégmászás|alpinizmus|kanyoning|bázisugrás|jet-ski|vízisí"
      },
      "aliases": {
        "kerekpar": "kerékpározás",
        "hoki": "jégkorong",
        "f1": "Forma-1",
        "gordeszkazas": "gördeszkázás",
        "sieles": "síelés",
        "vivas": "vívás"
      }
    },
    {
      "id": "krn_alt_deszkaval_vegzett_sport_a_tarsas",
      "group": "altalanos",
      "topicTag": "sport",
      "style": "creative",
      "prompt": "Deszkával végzett sport (a társasjáték nem ér)",
      "hint": "Pl. víz, hó vagy aszfalt felett deszkán állva űzött sport",
      "person": false,
      "wikiHints": [
        "deszkasport",
        "gordeszka",
        "snowboard",
        "szorf",
        "wakeboard",
        "sport"
      ],
      "enWikiHints": [
        "board sport",
        "skateboarding",
        "snowboarding",
        "surfing",
        "wakeboarding"
      ],
      "tiers": {
        "1": "gördeszkázás|snowboard|szörf|wakeboard|windszörf|SUP|longboard",
        "2": "kiteszörf|bodyboard|skimboard|waveboard|pennyboard|sandboard|wakesurf",
        "3": "wakeskate|kneeboard|mountainboard|streetboard|freeboard|flowboard|foilboard",
        "4": "hydrofoil|e-foil|jégdeszka|hódeszka|landboard|drift trike helyett casterboard|snakeboard",
        "5": "szörfözés|hegyi gördeszkázás|elektromos gördeszka|onewheel|hoverboard|ripstik|carver",
        "6": "paddlesurf|riversurf|wavesurf|wingfoil|kitefoil|snowkite|monoski",
        "7": "splitboard|túrasnowboard|freeride snowboard|slalom snowboard|szlalom gördeszka|cruiser|pintail"
      },
      "aliases": {
        "gordeszka": "gördeszkázás",
        "szorf": "szörf",
        "sup": "SUP",
        "windszorf": "windszörf",
        "kiteszorf": "kiteszörf",
        "hodeszka": "snowboard"
      }
    },
    {
      "id": "krn_alt_karamellas_csoki_vagy_edesseg",
      "group": "altalanos",
      "topicTag": "food",
      "style": "concrete",
      "prompt": "Karamellás csoki vagy édesség",
      "hint": "Pl. boltban kapható szelet, cukorka vagy desszert karamellával",
      "person": false,
      "wikiHints": [
        "karamell",
        "csokolade",
        "edesseg",
        "cukorka",
        "szelet",
        "desszert"
      ],
      "enWikiHints": [
        "caramel",
        "chocolate bar",
        "candy",
        "confectionery"
      ],
      "tiers": {
        "1": "Twix|Snickers|Mars|Milky Way|Lion|Werther's Original|Toffifee",
        "2": "Milka Caramel|Daim|Rolo|Caramac|Salted Caramel csoki|karamellás puding|karamellás fagyi",
        "3": "karamellás popcorn|karamellás nápolyi|Balaton szelet karamellás|Bounty helyett Cadbury Caramel|KitKat Caramel|M&M's Caramel|Riesen",
        "4": "karamellás tej|karamellás macchiato|krémkaramell|dulce de leche|karamellás keksz|karamellás waffel|Stroopwafel",
        "5": "karamellás alma|sós karamellás brownie|sós karamellás torta|karamellás fánk|karamellás croissant|karamellás muffin|karamellás bonbon",
        "6": "crème brûlée|flan|karamellás öntet|karamellás kávé|karamellás tejcsoki|karamellás tejkaramella|tejekaramella",
        "7": "Carambar|Crunchie|Wispa Gold|Double Decker|Picnic|Aero Caramel|Galaxy Caramel"
      },
      "aliases": {
        "twix": "Twix",
        "snickers": "Snickers",
        "mars": "Mars",
        "daim": "Daim",
        "toffifee": "Toffifee",
        "creme brulee": "crème brûlée"
      }
    },
    {
      "id": "krn_alt_toltott_etel_vagy_sutemeny",
      "group": "altalanos",
      "topicTag": "food",
      "style": "creative",
      "prompt": "Töltött étel vagy sütemény",
      "hint": "Pl. olyan fogás vagy édesség, aminek belsejében töltelék van",
      "person": false,
      "wikiHints": [
        "toltott etel",
        "sutemeny",
        "toltelek",
        "gasztronomia",
        "magyar konyha"
      ],
      "enWikiHints": [
        "stuffed food",
        "filled pastry",
        "cooking",
        "dessert"
      ],
      "tiers": {
        "1": "töltött káposzta|töltött paprika|palacsinta|fánk|derelye|bukta|bejgli",
        "2": "ravioli|tortellini|töltött csirke|töltött tojás|töltött cukkini|töltött gomba|kakaós csiga",
        "3": "rétes|croissant|túrós batyu|szilvás gombóc|túrógombóc|töltött burgonya|töltött padlizsán",
        "4": "calzone|empanada|gyoza|dim sum|pierogi|pelmenyi|kijevai csirkemell",
        "5": "cordon bleu|cannoli|profiterol|képviselőfánk|ekler fánk|töltött tök|töltött szőlőlevél",
        "6": "samosa|tavaszi tekercs|burrito|enchilada|taco|quesadilla|töltött karalábé",
        "7": "arancini|paskvil|pirog|töltött krumpli|töltött pulyka|töltött alma|töltött körte"
      },
      "aliases": {
        "toltott kaposzta": "töltött káposzta",
        "toltott paprika": "töltött paprika",
        "fank": "fánk",
        "szilvas gomboc": "szilvás gombóc",
        "kakaos csiga": "kakaós csiga",
        "ekler": "ekler fánk"
      }
    },
    {
      "id": "krn_alt_tesztas_etel_spagettitol_a_lasag",
      "group": "altalanos",
      "topicTag": "food",
      "style": "concrete",
      "prompt": "Tésztás étel (spagettitől a lasagnéig)",
      "hint": "Pl. főtt vagy sütött tésztaétel szósszal, sajttal vagy hússal",
      "person": false,
      "wikiHints": [
        "tesztaetel",
        "olasz konyha",
        "spagetti",
        "lasagne",
        "macaroni",
        "nokedli"
      ],
      "enWikiHints": [
        "pasta dish",
        "italian cuisine",
        "spaghetti",
        "lasagna",
        "noodles"
      ],
      "tiers": {
        "1": "spagetti|bolognai spagetti|carbonara|lasagne|krumplis tészta|túrós csusza|mákos tészta",
        "2": "diós tészta|kakaós tészta|sajtos-tejfölös tészta|káposztás tészta|grízes tészta|milánói makaróni|mac and cheese",
        "3": "ravioli|tortellini|penne arrabbiata|pesto tészta|tejszínes csirkés tészta|gnocchi|ramen",
        "4": "pad thai|fettuccine alfredo|tagliatelle|cannelloni|spätzle|nokedli|sztrapacska",
        "5": "slambuc|galuska|csuszatészta|tarhonya|fusilli|farfalle|rigatoni",
        "6": "linguine|bucatini|pappardelle|orecchiette|aglio e olio|amatriciana|puttanesca",
        "7": "udon|soba|pho|laksa|chow mein|lo mein|vermicelli"
      },
      "aliases": {
        "bolognai": "bolognai spagetti",
        "turos csusza": "túrós csusza",
        "krumplis teszta": "krumplis tészta",
        "makos teszta": "mákos tészta",
        "milanoi": "milánói makaróni",
        "lasagna": "lasagne"
      }
    },
    {
      "id": "krn_alt_sport_ahol_kesztyut_viselnek",
      "group": "altalanos",
      "topicTag": "sport",
      "style": "creative",
      "prompt": "Sport, ahol kesztyűt viselnek",
      "hint": "Pl. ütésvédelemre, fogásra vagy melegítésre kesztyűt igénylő sportág",
      "person": false,
      "wikiHints": [
        "sportag",
        "kesztyu",
        "okolvivas",
        "kapus",
        "vivas",
        "vedofelszereles"
      ],
      "enWikiHints": [
        "sport glove",
        "boxing",
        "goalkeeper",
        "fencing",
        "baseball"
      ],
      "tiers": {
        "1": "ökölvívás|labdarúgás kapus|kézilabda kapus|jégkorong|baseball|golf|vívás",
        "2": "MMA|kick-box|muay thai|síelés|snowboard|kerékpározás|amerikai foci",
        "3": "súlyemelés|testépítés|crossfit|sziklamászás|lovaglás|Forma-1|motorozás",
        "4": "krikett|softball|gyeplabda|görhoki|lacrosse|íjászat|evezés",
        "5": "kajak-kenu|vitorlázás|bob|szánkó|biatlon|sífutás|hegymászás",
        "6": "kendo|szabadfogású boksz helyett savate|rögbi|ausztrál foci|gokart|rally|enduro",
        "7": "biliárd|snooker|búvárkodás|jéghoki kapus|trapéz|szertorna|ejtőernyőzés"
      },
      "aliases": {
        "boksz": "ökölvívás",
        "mma": "MMA",
        "kickbox": "kick-box",
        "vivas": "vívás",
        "foci kapus": "labdarúgás kapus",
        "f1": "Forma-1"
      }
    },
    {
      "id": "krn_alt_kozlekedesi_szabalyszeges_amiert",
      "group": "altalanos",
      "topicTag": "travel",
      "style": "creative",
      "prompt": "Közlekedési szabályszegés, amiért büntetés jár",
      "hint": "Pl. KRESZ-szabály megszegése, amit rendőr vagy kamera büntet",
      "person": false,
      "wikiHints": [
        "kresz",
        "szabalyszeges",
        "buntetes",
        "kozlodes",
        "birsag",
        "rendorseg"
      ],
      "enWikiHints": [
        "traffic violation",
        "fine",
        "road rules",
        "speeding"
      ],
      "tiers": {
        "1": "gyorshajtás|piros lámpán áthajtás|ittas vezetés|tilosban parkolás|biztonsági öv mellőzése|telefonálás vezetés közben|elsőbbségadás elmulasztása",
        "2": "záróvonal átlépése|tilosba behajtás|szabálytalan előzés|szabálytalan kanyarodás|szabálytalan megfordulás|lejárt műszaki|nincs jogosítvány",
        "3": "nincs biztosítás|nincs autópálya-matrica|gyalogos elsőbbségának elmulasztása|követési távolság be nem tartása|világítás nélkül vezetés|dudálás ok nélkül|rossz sávválasztás",
        "4": "mozgássérült helyre parkolás|járdán parkolás|buszsáv használata|vasúti átjárón tilosban áthajtás|kijelöletlen helyen átkelés|piros jelzésen átkelés gyalog|sisak nélkül motorozás",
        "5": "lejárt forgalmi|rendszám nélküli vezetés|eldugott rendszám|túlsúlyos jármű|szabálytalan rakomány|szemetelés autóból|kábítószeres vezetés",
        "6": "cserbenhagyás|büntetőfékezés|káromkodás helyett veszélyeztetés|közúti veszélyeztetés|fékhiba melletti vezetés|kopott gumi|túl sötétített ablak",
        "7": "kettős záróvonal átlépése|előzés zebrán|előzés kanyarban|visszafordulás autópályán|tolatás autópályán|leállósáv használata|szabálytalan vontatás"
      },
      "aliases": {
        "gyorshajtas": "gyorshajtás",
        "piros lampa": "piros lámpán áthajtás",
        "ittas vezetes": "ittas vezetés",
        "tilosban parkolas": "tilosban parkolás",
        "nincs jogsi": "nincs jogosítvány",
        "biztonsagi ov": "biztonsági öv mellőzése"
      }
    },
    {
      "id": "krn_alt_igazolvany_vagy_engedely_amire_s",
      "group": "altalanos",
      "topicTag": "job",
      "style": "creative",
      "prompt": "Igazolvány vagy engedély, amire szükséged lehet",
      "hint": "Pl. hivatalos okmány vagy kártya a pénztárcádban",
      "person": false,
      "wikiHints": [
        "igazolvany",
        "engedely",
        "okmany",
        "hivatalos",
        "kartya",
        "bizonylat"
      ],
      "enWikiHints": [
        "identity document",
        "permit",
        "license",
        "passport"
      ],
      "tiers": {
        "1": "személyi igazolvány|lakcímkártya|útlevél|jogosítvány|diákigazolvány|TAJ-kártya|adókártya",
        "2": "bankkártya|bérlet|horgászengedély|vadászengedély|fegyvertartási engedély|munkavállalási engedély|tartózkodási engedély",
        "3": "építési engedély|parkolási engedély|behajtási engedély|szállítmányozási engedély|pilótaengedély|hajós jogosítvány|búvárigazolvány",
        "4": "törzskönyv|forgalmi engedély|TB-kártya|európai egészségbiztosítási kártya|rokkantigazolvány|nyugdíjas igazolvány|pedagógus igazolvány",
        "5": "sajtóigazolvány|szakszervezeti tagsági|könyvtári olvasójegy|törzsvásárlói kártya|belépőkártya|munkaköri engedély|tűzvédelmi vizsgaigazolvány",
        "6": "balesetvédelmi igazolvány|élelmiszer-higiéniai engedély|kutyatartási engedély|drónengedély|frekvenciaengedély|kamarai tagsági|ügyvédi igazolvány",
        "7": "orvosi működési engedély|járművezetői alkalmassági|vámszám|adószám|vállalkozói igazolvány|őrködési engedély|magánnyomozói engedély"
      },
      "aliases": {
        "szemelyi": "személyi igazolvány",
        "lakcimkartya": "lakcímkártya",
        "utlevel": "útlevél",
        "jogsi": "jogosítvány",
        "diak": "diákigazolvány",
        "taj kartya": "TAJ-kártya"
      }
    },
    {
      "id": "krn_alt_unnep_vagy_szertartas_egy_fontos",
      "group": "altalanos",
      "topicTag": "holiday",
      "style": "creative",
      "prompt": "Ünnep vagy szertartás egy fontos életszakasznál",
      "hint": "Pl. mérföldkő, amit családdal vagy barátokkal ünnepelnek",
      "person": false,
      "wikiHints": [
        "unnep",
        "szertartas",
        "eletszakasz",
        "hagyomany",
        "eskuvo",
        "keresztelo"
      ],
      "enWikiHints": [
        "rite of passage",
        "ceremony",
        "life event",
        "celebration"
      ],
      "tiers": {
        "1": "esküvő|keresztelő|születésnap|ballagás|érettségi bankett|diplomaosztó|temetés",
        "2": "eljegyzés|leánybúcsú|legénybúcsú|szalagavató|elsőáldozás|bérmálás|konfirmálás",
        "3": "búcsúztató|névadó ünnepség|babaváró buli|házassági évforduló|aranylakodalom|ezüstlakodalom|nyugdíjba vonulás",
        "4": "avatás|gólyabál|gólyatábor|szalagtűző|nyitóünnepség|díjátadó|búcsúbuli",
        "5": "lakodalom|polgári szertartás|egyházi esküvő|bar micvó|bat micvó|halotti tor|virrasztás",
        "6": "gyémántlakodalom|vaslakodalom|főiskolai avató|katonai eskü|eskütétel|beiktatás|kitüntetésátadó",
        "7": "gender reveal|baby shower|gyerekzsúr|jubileum|korszakzáró buli|diplomavédés|doktori avatás"
      },
      "aliases": {
        "eskuvo": "esküvő",
        "keresztelo": "keresztelő",
        "szulinap": "születésnap",
        "ballagas": "ballagás",
        "diplomaoszto": "diplomaosztó",
        "barmicvo": "bar micvó"
      }
    },
    {
      "id": "krn_alt_biztonsagi_eszkoz_a_lakasban",
      "group": "altalanos",
      "topicTag": "home",
      "style": "creative",
      "prompt": "Biztonsági eszköz a lakásban",
      "hint": "Pl. ami tűz, gáz, áramütés vagy betörés ellen véd otthon",
      "person": false,
      "wikiHints": [
        "biztonsagi eszkoz",
        "lakas",
        "tuzjelzo",
        "riaszto",
        "vedelem",
        "otthon"
      ],
      "enWikiHints": [
        "home safety",
        "security device",
        "smoke detector",
        "alarm"
      ],
      "tiers": {
        "1": "füstérzékelő|szén-monoxid érzékelő|riasztó|biztonsági ajtó|biztonsági zár|kamera|tűzoltó készülék",
        "2": "kémlelőnyílás|ajtólánc|mozgásérzékelő|FI-relé|kismegszakító|elsősegélydoboz|poroltó",
        "3": "gázérzékelő|széf|ablakzár|rács|okoszár|videó kaputelefon|vízszivárgás érzékelő",
        "4": "csúszásgátló|lépcsőkorlát|konnektorvédő|sarkvédő|babaőrző|ajtóék|redőny",
        "5": "tűzpokróc|tűzálló szekrény|betörésgátló fólia|pánikgomb|füstelszívó|védőkapcsoló|túlfeszültség-védő",
        "6": "gyerekzár|ablakrács|vészvilágítás|menekülési lámpa|sziréna|nyitásérzékelő|üvegtörés érzékelő",
        "7": "okos csengő|digitális kukucskáló|biztonsági hevederzár|tűzcsap|gyorselzáró csap|gáz elzárószelep|függőleges ajtóretesz"
      },
      "aliases": {
        "fusterzekelo": "füstérzékelő",
        "co erzekelo": "szén-monoxid érzékelő",
        "riaszto": "riasztó",
        "porolto": "poroltó",
        "szef": "széf",
        "fi rele": "FI-relé"
      }
    },
    {
      "id": "krn_alt_elektromos_barkacsgep",
      "group": "altalanos",
      "topicTag": "home",
      "style": "concrete",
      "prompt": "Elektromos barkácsgép",
      "hint": "Pl. fúró, fűrész vagy csiszoló a műhelyből",
      "person": false,
      "wikiHints": [
        "barkacsgep",
        "szerszam",
        "furo",
        "furesz",
        "csiszolo",
        "muhely"
      ],
      "enWikiHints": [
        "power tool",
        "drill",
        "saw",
        "sander",
        "workshop"
      ],
      "tiers": {
        "1": "fúrógép|csavarbehajtó|sarokcsiszoló|dekopírfűrész|láncfűrész|flex|ütvefúró",
        "2": "körfűrész|csiszológép|hőlégfúvó|ragasztópisztoly|forrasztópáka|gyalu|marógép",
        "3": "excentercsiszoló|rezgőcsiszoló|szalagcsiszoló|gérvágó fűrész|orrfűrész|keverőgép|fúrókalapács",
        "4": "vésőkalapács|multifunkciós gép|csempevágó|asztali körfűrész|szalagfűrész|oszlopos fúró|eszterga",
        "5": "festékszóró|magasnyomású mosó|hegesztőgép|akkus csavarhúzó|tűzőgép|szögbelövő|ipari porszívó",
        "6": "delta csiszoló|csővágó|lemezolló|dremel|mikromotor|horonymaró|felsőmaró",
        "7": "kettős köszörű|légkulcs|kompresszor|betonkeverő|lapvibrátor|ágdaráló|sövényvágó"
      },
      "aliases": {
        "furo": "fúrógép",
        "flex": "flex",
        "utvefuro": "ütvefúró",
        "lancfuresz": "láncfűrész",
        "ragasztopisztoly": "ragasztópisztoly",
        "dekopir": "dekopírfűrész"
      }
    },
    {
      "id": "krn_alt_laptopmarka",
      "group": "altalanos",
      "topicTag": "brand",
      "style": "concrete",
      "prompt": "Laptopmárka",
      "hint": "Pl. ismert számítógépgyártó cég",
      "person": false,
      "wikiHints": [
        "laptop",
        "notebook",
        "marka",
        "szamitogep",
        "gyarto",
        "elektronika"
      ],
      "enWikiHints": [
        "laptop brand",
        "notebook manufacturer",
        "computer hardware",
        "laptop"
      ],
      "tiers": {
        "1": "Apple|Lenovo|HP|Dell|Asus|Acer|MSI",
        "2": "Samsung|Huawei|Microsoft|LG|Sony|Toshiba|Fujitsu",
        "3": "Razer|Gigabyte|Xiaomi|Honor|Alienware|Packard Bell|Compaq",
        "4": "IBM|NEC|Panasonic|Dynabook|VAIO|Framework|System76",
        "5": "Medion|Clevo|Schenker|XMG|Tuxedo|Chuwi|Teclast",
        "6": "Albacomp|Prestigio|Umax|Sager|Eurocom|Aorus|Predator",
        "7": "ThinkPad|MacBook|Surface|ZenBook|IdeaPad|Aspire|Latitude"
      },
      "aliases": {
        "macbook": "MacBook",
        "thinkpad": "ThinkPad",
        "surface": "Surface",
        "hp": "HP",
        "msi": "MSI",
        "rog": "Asus"
      }
    },
    {
      "id": "krn_alt_dolog_amivel_edesiteni_lehet_a_k",
      "group": "altalanos",
      "topicTag": "drink",
      "style": "creative",
      "prompt": "Dolog, amivel édesíteni lehet a kávét",
      "hint": "Pl. cukor, szirup vagy természetes édesítőszer",
      "person": false,
      "wikiHints": [
        "kave",
        "edesito",
        "cukor",
        "mez",
        "szirup",
        "ital"
      ],
      "enWikiHints": [
        "coffee sweetener",
        "sugar",
        "honey",
        "syrup",
        "sweetener"
      ],
      "tiers": {
        "1": "cukor|méz|barna cukor|édesítőszer|stevia|vaníliás cukor|karamellszirup",
        "2": "kókuszcukor|nádcukor|xilit|eritrit|porcukor|kockacukor|sűrített tej",
        "3": "juharszirup|agávészirup|datolyaszirup|vaníliaszirup|mogyorószirup|fahéjszirup|kakaópor",
        "4": "csokoládészirup|nutella|tejszínhab|fagylalt|kávékrém|mályvacukor|csoki",
        "5": "aszpartám|szacharin|ciklamát|melasz|rizsszirup|malátaszirup|virágméz",
        "6": "akácméz|hársfaméz|fahéjas cukor|kandiscukor|cukorszirup|vaníliás tej|növényi tej",
        "7": "kókusztej|zabtej|mandulatej|ír krémlikőr|amaretto|kardamom helyett mézeskalács szirup|toffee szirup"
      },
      "aliases": {
        "mez": "méz",
        "barna cukor": "barna cukor",
        "nyirfacukor": "xilit",
        "edesito": "édesítőszer",
        "karamell szirup": "karamellszirup",
        "suritett tej": "sűrített tej"
      }
    },
    {
      "id": "krn_alt_allat_amivel_a_dzsungelben_talal",
      "group": "altalanos",
      "topicTag": "animal",
      "style": "creative",
      "prompt": "Állat, amivel a dzsungelben találkozhatsz",
      "hint": "Pl. trópusi esőerdőben élő emlős, madár, hüllő vagy rovar",
      "person": false,
      "wikiHints": [
        "dzsungel",
        "esoerdo",
        "allat",
        "tropusi",
        "vadvilag",
        "allatvilag"
      ],
      "enWikiHints": [
        "jungle animal",
        "rainforest",
        "wildlife",
        "tropical"
      ],
      "tiers": {
        "1": "majom|tigris|jaguár|papagáj|kígyó|tukán|gorilla",
        "2": "csimpánz|orangután|lajhár|anakonda|krokodil|párduc|leopárd",
        "3": "békák helyett levelibéka|piranha|tarantula|skorpion|hangyász|tatu|kapibara",
        "4": "ocelot|tapír|bőgőmajom|pókmajom|makákó|gibbon|kobra",
        "5": "boakígyó|piton|kaméleon|leguán|gekkó|kígyók helyett mamba|jaguár helyett puma",
        "6": "nyílméregbéka|arara|kolibri|harpya sas|paradicsommadár|orrú majom|koboldmaki",
        "7": "okapi|maláj medve|binturong|kacsaorrú helyett repülőkutya|góliátbogár|szarvasbogár|levélvágó hangya"
      },
      "aliases": {
        "jaguar": "jaguár",
        "tukan": "tukán",
        "csimpanz": "csimpánz",
        "orangutan": "orangután",
        "lajhar": "lajhár",
        "nyilmeregbeka": "nyílméregbéka"
      }
    },
    {
      "id": "krn_alt_cipofajta",
      "group": "altalanos",
      "topicTag": "clothes",
      "style": "concrete",
      "prompt": "Cipőfajta",
      "hint": "Pl. bármilyen lábbeli sporttól az alkalmiig",
      "person": false,
      "wikiHints": [
        "cipo",
        "labbeli",
        "cipofajta",
        "divat",
        "oltozkodes",
        "csizma"
      ],
      "enWikiHints": [
        "shoe",
        "footwear",
        "sneaker",
        "boot",
        "sandal"
      ],
      "tiers": {
        "1": "sportcipő|bakancs|csizma|szandál|papucs|magassarkú|balerinacipő",
        "2": "futócipő|stoplis|tornacipő|mokaszin|loafer|félcipő|túrabakancs",
        "3": "gumicsizma|flip-flop|klumpa|espadrilles|bokacsizma|combcsizma|szögescipő",
        "4": "kosárlabdacipő|teniszcipő|kerékpáros cipő|mászócipő|korcsolya|sícipő|munkavédelmi cipő",
        "5": "oxford cipő|derby cipő|brogue|monk strap|chelsea csizma|western csizma|cowboy csizma",
        "6": "tűsarkú|platformcipő|éktalpú cipő|körömcipő|slip-on|vászoncipő|tánccipő",
        "7": "mamusz|szobapapucs|úszócipő|vízicipő|szandálcipő|derby|bőrcsizma"
      },
      "aliases": {
        "sportcipo": "sportcipő",
        "magassarku": "magassarkú",
        "balerina": "balerinacipő",
        "futocipo": "futócipő",
        "tornacipo": "tornacipő",
        "tusarku": "tűsarkú"
      }
    },
    {
      "id": "krn_alt_extrem_sport",
      "group": "altalanos",
      "topicTag": "sport",
      "style": "concrete",
      "prompt": "Extrém sport",
      "hint": "Pl. magas kockázatú, adrenalinnal teli sportág",
      "person": false,
      "wikiHints": [
        "extrem sport",
        "adrenalin",
        "kockazat",
        "ejtoernyozes",
        "parkour",
        "bungee"
      ],
      "enWikiHints": [
        "extreme sport",
        "adrenaline",
        "skydiving",
        "parkour",
        "bungee jumping"
      ],
      "tiers": {
        "1": "ejtőernyőzés|bungee jumping|parkour|sziklamászás|hegymászás|siklóernyőzés|szörf",
        "2": "kiteszörf|wakeboard|snowboard|downhill|BMX|gördeszkázás|motokrossz",
        "3": "bázisugrás|szárnyasruhás repülés|jégmászás|barlangászat|vadvízi evezés|sziklaugrás|búvárkodás",
        "4": "freeride|freestyle sí|nagy hullámú szörf|szabadtüdős merülés|jégkorong helyett jégfürdőzés|slackline|highline",
        "5": "siklórepülés|hőlégballonozás|műrepülés|rally|drift|enduro|trial",
        "6": "kanyoning|via ferrata|alpinizmus|hegyi kerékpározás|homokdeszkázás|vulkánszörf|sárkányrepülés",
        "7": "jégmerülés|barlangi búvárkodás|hegyi futás|ultramaraton|ironman|szörfözés|jet-ski"
      },
      "aliases": {
        "ejtoernyozes": "ejtőernyőzés",
        "bungee": "bungee jumping",
        "bazisugras": "bázisugrás",
        "sziklamaszas": "sziklamászás",
        "rafting": "vadvízi evezés",
        "wingsuit": "szárnyasruhás repülés"
      }
    },
    {
      "id": "krn_alt_papagajfajta",
      "group": "altalanos",
      "topicTag": "animal",
      "style": "concrete",
      "prompt": "Papagájfajta",
      "hint": "Pl. színes, beszélő vagy kalitkában tartott papagáj",
      "person": false,
      "wikiHints": [
        "papagaj",
        "madar",
        "hullamos papagaj",
        "ara",
        "kakadu",
        "nimfa"
      ],
      "enWikiHints": [
        "parrot",
        "budgerigar",
        "cockatiel",
        "macaw",
        "cockatoo"
      ],
      "tiers": {
        "1": "hullámos papagáj|nimfapapagáj|jákópapagáj|ara|kakadu|törpepapagáj|amazonpapagáj",
        "2": "sárgafejű amazon|kék-sárga ara|vörös ara|jácintara|kecskepapagáj|rozella|sziklapapagáj",
        "3": "barátpapagáj|szenegáli papagáj|fischer törpepapagáj|rózsásfejű törpepapagáj|nagy sándor papagáj|kis sándor papagáj|nap-aratinga",
        "4": "lórí|edelpár|nemespapagáj|pálmakakadu|rózsás kakadu|sárgabóbitás kakadu|molukken kakadu",
        "5": "jandaya aratinga|királypapagáj|ékes lóri|szivárványos lóri|fejekehelyett feketefejű papagáj|fehérhasú papagáj|kékfejű papagáj",
        "6": "katalin papagáj|énekes papagáj|fűpapagáj|sárgásbarna papagáj|zöldarcú papagáj|patagóniai papagáj|kea",
        "7": "kakapó|törpe ara|katona-ara|vöröshomlokú amazon|sárgaszárnyú amazon|kékarcú amazon|vörösfarkú jákó"
      },
      "aliases": {
        "hullamos": "hullámos papagáj",
        "nimfa": "nimfapapagáj",
        "jako": "jákópapagáj",
        "kek sarga ara": "kék-sárga ara",
        "lori": "lórí",
        "kakapo": "kakapó"
      }
    },
    {
      "id": "krn_alt_teafajta",
      "group": "altalanos",
      "topicTag": "drink",
      "style": "concrete",
      "prompt": "Teafajta",
      "hint": "Pl. fekete, zöld, gyümölcs- vagy gyógynövénytea",
      "person": false,
      "wikiHints": [
        "tea",
        "teafajta",
        "zold tea",
        "fekete tea",
        "gyogynoveny",
        "ital"
      ],
      "enWikiHints": [
        "tea",
        "green tea",
        "black tea",
        "herbal tea",
        "oolong"
      ],
      "tiers": {
        "1": "fekete tea|zöld tea|gyümölcstea|kamillatea|csipkebogyótea|mentatea|Earl Grey",
        "2": "fehér tea|oolong|rooibos|hibiszkusztea|jázmintea|gyömbértea|hársfatea",
        "3": "matcha|sencha|darjeeling|assam|ceylon|chai|yerba mate",
        "4": "pu-erh|bancha|gyokuro|genmaicha|hojicha|gunpowder|lapsang souchong",
        "5": "citromfűtea|levendulatea|orbáncfűtea|csalántea|zsályatea|kakukkfűtea|bodzatea",
        "6": "bodorrózsatea|gyermekláncfűtea|köménymagtea|édesköménytea|ánizstea|lapacho|honeybush",
        "7": "kombucha|jégtea|királyi chai|yunnan|keemun|silver needle|white peony"
      },
      "aliases": {
        "earl grey": "Earl Grey",
        "zold tea": "zöld tea",
        "fekete tea": "fekete tea",
        "kamilla": "kamillatea",
        "csipkebogyo": "csipkebogyótea",
        "matcha": "matcha"
      }
    },
    {
      "id": "krn_alt_programozasi_nyelv",
      "group": "altalanos",
      "topicTag": "tech",
      "style": "concrete",
      "prompt": "Programozási nyelv",
      "hint": "Pl. szoftverfejlesztéshez használt nyelv",
      "person": false,
      "wikiHints": [
        "programozasi nyelv",
        "informatika",
        "kod",
        "szoftver",
        "fejlesztes"
      ],
      "enWikiHints": [
        "programming language",
        "software development",
        "coding",
        "computer science"
      ],
      "tiers": {
        "1": "Python|Java|JavaScript|C|C++|C#|PHP",
        "2": "TypeScript|Go|Rust|Kotlin|Swift|Ruby|SQL",
        "3": "R|MATLAB|Perl|Scala|Dart|Lua|Haskell",
        "4": "Elixir|Clojure|Erlang|F#|Objective-C|Assembly|Shell",
        "5": "Bash|PowerShell|Pascal|Delphi|Fortran|COBOL|Basic",
        "6": "Visual Basic|Groovy|Julia|Solidity|Zig|Nim|Crystal",
        "7": "Prolog|Lisp|Scheme|Ada|OCaml|Smalltalk|Elm"
      },
      "aliases": {
        "js": "JavaScript",
        "ts": "TypeScript",
        "cpp": "C++",
        "csharp": "C#",
        "py": "Python",
        "golang": "Go"
      }
    },
    {
      "id": "krn_alt_citrusfele",
      "group": "altalanos",
      "topicTag": "food",
      "style": "concrete",
      "prompt": "Citrusféle",
      "hint": "Pl. savanykás, lédús, C-vitaminban gazdag gyümölcs",
      "person": false,
      "wikiHints": [
        "citrus",
        "gyumolcs",
        "citrom",
        "narancs",
        "mandarin",
        "lime"
      ],
      "enWikiHints": [
        "citrus",
        "lemon",
        "orange",
        "lime",
        "grapefruit"
      ],
      "tiers": {
        "1": "citrom|narancs|mandarin|lime|grapefruit|pomelo|vérnarancs",
        "2": "kumquat|klementin|tangerin|bergamott|yuzu|keserűnarancs|édes citrom",
        "3": "szatuma|minneola|tangelo|limetta|ujjcitrom|buddha keze|kaffir lime",
        "4": "sudachi|kabosu|shikuwasa|calamansi|citron|cédrátcitrom|meyercitrom",
        "5": "édes narancs|sevillai narancs|navel narancs|valencia narancs|rózsaszín grapefruit|vörös grapefruit|fehér grapefruit",
        "6": "kínai citrom|japán citrom|perzsa lime|kulcs lime|sivatagi lime|ausztrál ujjlime|szicíliai citrom",
        "7": "pomelit|oroblanco|ugli|rangpur lime|dekopon|iyokan|hassaku"
      },
      "aliases": {
        "citrom": "citrom",
        "narancs": "narancs",
        "vernarancs": "vérnarancs",
        "grapefruit": "grapefruit",
        "yuzu": "yuzu",
        "pomelo": "pomelo"
      }
    },
    {
      "id": "krn_alt_valami_amit_csukott_szemmel_is_f",
      "group": "altalanos",
      "topicTag": "hobby",
      "style": "creative",
      "prompt": "Valami, amit csukott szemmel is felismersz az illatáról",
      "hint": "Pl. étel, fűszer, virág vagy hétköznapi dolog erős, jellegzetes szaggal",
      "person": false,
      "wikiHints": [
        "illat",
        "szag",
        "erzekeles",
        "kave",
        "fahej",
        "fokhagyma"
      ],
      "enWikiHints": [
        "smell",
        "scent",
        "aroma",
        "fragrance"
      ],
      "tiers": {
        "1": "kávé|fokhagyma|vöröshagyma|fahéj|vanília|citrom|friss kenyér",
        "2": "benzin|levendula|rózsa|narancs|banán|csokoládé|menta",
        "3": "frissen vágott fű|eső utáni föld|szénsavas kóla|ecet|alkohol|cigarettafüst|szúnyogriasztó",
        "4": "sült szalonna|pattogatott kukorica|pizzaszósz|fűszerpaprika|bors|szegfűszeg|gyömbér",
        "5": "fólia helyett fenyőgyanta|mézeskalács|karácsonyfa|forralt bor|parfüm|körömlakklemosó|festék",
        "6": "sült fokhagyma|friss kávézacc|kakaó|kókusz|mandula|szappan|öblítő",
        "7": "kén|ammónia|klór|tábortűz|bőrdzseki|régi könyv|tengervíz"
      },
      "aliases": {
        "kave": "kávé",
        "fahej": "fahéj",
        "vanilia": "vanília",
        "csoki": "csokoládé",
        "popcorn": "pattogatott kukorica",
        "ecet": "ecet"
      }
    },
    {
      "id": "krn_alt_valami_ami_nedvesen_jobb_mint_sz",
      "group": "altalanos",
      "topicTag": "home",
      "style": "creative",
      "prompt": "Valami, ami nedvesen jobb, mint szárazon (pl. szivacs)",
      "hint": "Pl. olyan tárgy vagy dolog, ami vízzel működik igazán jól",
      "person": false,
      "wikiHints": [
        "nedves",
        "viz",
        "szivacs",
        "felmoso",
        "fogkefe",
        "torolkozo"
      ],
      "enWikiHints": [
        "wet",
        "sponge",
        "mop",
        "toothbrush",
        "water"
      ],
      "tiers": {
        "1": "szivacs|felmosó|fogkefe|szappan|törlőkendő|ecset|agyag",
        "2": "homok|kő|haj|fű|erdő|bőr|kávézacc",
        "3": "mosdószivacs|mosogatószivacs|pörkölt helyett tészta|rizs|fagylalt|zöldség|gyümölcs",
        "4": "mosószappan|bőrradír|arcmaszk|gőzsütő|szaunakő|csúszda|úszómedence",
        "5": "csemperagasztó|vakolat|habarcs|cement|gipsz|vízfesték|akvarell",
        "6": "bélyeg|boríték|tapétaragasztó|szemüvegtörlő|ablaktörlő|autómosó kefe|mosogatórongy",
        "7": "kaktusz helyett moha|pálmalevél|faág|tengerpart|kádfürdő|szájvíz|kevert tészta"
      },
      "aliases": {
        "szivacs": "szivacs",
        "felmoso": "felmosó",
        "fogkefe": "fogkefe",
        "szappan": "szappan",
        "homok": "homok",
        "ecset": "ecset"
      }
    },
    {
      "id": "krn_alt_etel_amit_sokan_kezzel_esznek",
      "group": "altalanos",
      "topicTag": "food",
      "style": "creative",
      "prompt": "Étel, amit sokan kézzel esznek",
      "hint": "Pl. street food, péksütemény vagy gyümölcs, amihez nem kell villa",
      "person": false,
      "wikiHints": [
        "etel",
        "kezzel",
        "street food",
        "pizza",
        "hamburger",
        "szendvics"
      ],
      "enWikiHints": [
        "finger food",
        "street food",
        "pizza",
        "burger",
        "sandwich"
      ],
      "tiers": {
        "1": "pizza|hamburger|szendvics|sült krumpli|lángos|hot dog|kifli",
        "2": "csirkeszárny|csirkecomb|taco|burrito|gyros|kebab|szusi",
        "3": "nachos|popcorn|chips|perec|pogácsa|fánk|alma",
        "4": "banán|szőlő|mandarin|eper|cseresznye|csokiszelet|keksz",
        "5": "palacsinta|muffin|croissant|briós|bagett|pizzás csiga|sajtos rúd",
        "6": "empanada|samosa|tavaszi tekercs|falafel|quesadilla|wrap|tortilla",
        "7": "oldalas|sült gesztenye|főtt kukorica|piskóta|gofri|kürtőskalács|dinnye"
      },
      "aliases": {
        "pizza": "pizza",
        "burger": "hamburger",
        "sult krumpli": "sült krumpli",
        "langos": "lángos",
        "hotdog": "hot dog",
        "pogacsa": "pogácsa"
      }
    },
    {
      "id": "krn_alt_valami_amire_varni_kell_mire_elk",
      "group": "altalanos",
      "topicTag": "hobby",
      "style": "creative",
      "prompt": "Valami, amire várni kell, mire elkészül",
      "hint": "Pl. főzés, sütés, építés vagy mindennapi folyamat, ami időigényes",
      "person": false,
      "wikiHints": [
        "varakozas",
        "elkeszul",
        "fozes",
        "sutes",
        "epites",
        "ido"
      ],
      "enWikiHints": [
        "waiting",
        "cooking time",
        "baking",
        "construction"
      ],
      "tiers": {
        "1": "pörkölt|húsleves|sütemény|pizza|kenyér|kávé|tea",
        "2": "sült hús|tészta|rizs|főtt tojás|kocsonya|savanyú káposzta|befőtt",
        "3": "kovász|bor|sör|pálinka|lekvár|szappan|gyertya",
        "4": "házépítés|útépítés|festék száradása|ragasztó kötése|beton kötése|hajfestés|körömlakk száradása",
        "5": "szoftverfrissítés|letöltés|fénykép előhívása|3D nyomtatás|tetoválás|útlevelelkészítés|jogosítvány",
        "6": "pörkölt helyett gulyás|márvány szobor|festmény|regény|filmforgatás|diplomamunka|vakáció",
        "7": "növény növekedése|fa megnövése|gyermek születése|szőlőérés|jégkocka fagyása|vízforrás|gyógyulás"
      },
      "aliases": {
        "porkolt": "pörkölt",
        "husleves": "húsleves",
        "sutemeny": "sütemény",
        "kenyer": "kenyér",
        "lekvar": "lekvár",
        "kovasz": "kovász"
      }
    },
    {
      "id": "krn_alt_gyogyszerforma_tablettan_kivul_i",
      "group": "altalanos",
      "topicTag": "body",
      "style": "concrete",
      "prompt": "Gyógyszerforma (tablettán kívül is)",
      "hint": "Pl. kapszula, szirup, kenőcs, csepp, injekció",
      "person": false,
      "wikiHints": [
        "gyogyszer",
        "kapszula",
        "szirup",
        "kenocs",
        "injekcio",
        "patika"
      ],
      "enWikiHints": [
        "dosage form",
        "medicine",
        "capsule",
        "syrup",
        "ointment"
      ],
      "tiers": {
        "1": "tabletta|kapszula|szirup|kenőcs|krém|injekció|szemcsepp|orrspray",
        "2": "pezsgőtabletta|rágótabletta|fülcsepp|orrspay|kúp|gél|pasztilla|infúzió",
        "3": "szuszpenzió|oldat|tinktúra|balzsam|tapasz|inhalátor|púder|szopogató tabletta",
        "4": "filmtabletta|dražé|por|granulátum|emulzió|hab|spray|torokfertőtlenítő spray",
        "5": "végbélkúp|hüvelykúp|hüvelykrém|orrcsepp|szájöblítő|ecsetelő|borogatás|teakeverék",
        "6": "retard tabletta|bélben oldódó tabletta|nyelv alatti tabletta|transzdermális tapasz|ampulla|fiola|inhalációs por",
        "7": "ovula|szemkenőcs|szemgél|sziruppor|homeopátiás golyócska|injekciós toll|implantátum"
      },
      "aliases": {
        "drazse": "dražé",
        "szem csepp": "szemcsepp",
        "orr spray": "orrspray",
        "ful csepp": "fülcsepp",
        "pezsgotabletta": "pezsgőtabletta"
      }
    },
    {
      "id": "krn_alt_sport_vagy_jatek_amit_egyszerre",
      "group": "altalanos",
      "topicTag": "sport",
      "style": "creative",
      "prompt": "Sport vagy játék, amit egyszerre több labdával játszanak",
      "hint": "Pl. biliárd, bowling, pétanque, kidobós, snooker",
      "person": false,
      "wikiHints": [
        "sport",
        "jatek",
        "labda",
        "biliard",
        "snooker",
        "petanque"
      ],
      "enWikiHints": [
        "ball game",
        "billiards",
        "snooker",
        "petanque",
        "dodgeball"
      ],
      "tiers": {
        "1": "biliárd|snooker|kidobós|pétanque|bocsa|golyózás|üveggolyózás",
        "2": "pool biliárd|karambol|krokett|teke|bowling|zsonglőrködés|szabadulós kidobós",
        "3": "kétlabdás kidobós|mölkky|szőnyegbiliárd|mini biliárd|gokartfoci|kugli",
        "4": "asztali foci|lábtenisz gyakorlat|tenisz labdaedzés|bója kidobós|tűzharc|célbadobás több labdával|japán kidobós",
        "5": "dodgeball|gaga ball|nine-ball|eight-ball|kérdés-felelet labdával|körbe-körbe dobós|ten-ball",
        "6": "billiárd amerikai|billiárd angol|orosz piramis|billiárd karambol|szabadtéri boccia|kanasta golyó",
        "7": "krikett edzés|kosárlabda több labdás gyakorlat|focis cica több labdával|szinkron zsonglőrködés|kínai golyó"
      },
      "aliases": {
        "pool": "pool biliárd",
        "boccia": "szabadtéri boccia",
        "petanque": "pétanque",
        "kidobos": "kidobós",
        "zsonglorkodes": "zsonglőrködés"
      }
    },
    {
      "id": "krn_alt_testresz_derek_folott_a_fejet_ki",
      "group": "altalanos",
      "topicTag": "body",
      "style": "creative",
      "prompt": "Testrész derék fölött, a fejet kivéve",
      "hint": "Pl. váll, kar, mellkas, hát, kéz, nyak, könyök",
      "person": false,
      "wikiHints": [
        "testresz",
        "anatomia",
        "vall",
        "kar",
        "mellkas",
        "hat"
      ],
      "enWikiHints": [
        "body part",
        "anatomy",
        "shoulder",
        "arm",
        "chest"
      ],
      "tiers": {
        "1": "nyak|váll|kar|könyök|alkar|csukló|kéz|ujj",
        "2": "mellkas|hát|has|oldal|hónalj|kulcscsont|lapocka|bicepsz",
        "3": "tricepsz|tenyér|kézhát|hüvelykujj|mutatóujj|középső ujj|gyűrűsujj|kisujj",
        "4": "köröm|törzs|mell|borda|szegycsont|gerinc|tarkó|vállízület",
        "5": "felkar|deltaizom|csuklyásizom|mellizom|széles hátizom|derék|gyomor tájék|rekeszizom",
        "6": "ujjperc|kéztő|kézközépcsont|szingcsont|singcsont|orsócsont|felkarcsont|légcső",
        "7": "nyelőcső|pajzsmirigy|szív|tüdő|máj|lép|hasnyálmirigy|epeszacskó"
      },
      "aliases": {
        "vall": "váll",
        "konyok": "könyök",
        "hat": "hát",
        "csuklo": "csukló",
        "honalj": "hónalj"
      }
    },
    {
      "id": "krn_alt_dolog_a_termeszetben_ami_alapbol",
      "group": "altalanos",
      "topicTag": "nature",
      "style": "creative",
      "prompt": "Dolog a természetben, ami alapból kék",
      "hint": "Pl. ég, tenger, óceán, áfonya, nefelejcs, szarka",
      "person": false,
      "wikiHints": [
        "termeszet",
        "kek",
        "eg",
        "tenger",
        "ocean",
        "virag"
      ],
      "enWikiHints": [
        "nature",
        "blue",
        "sky",
        "ocean",
        "flower"
      ],
      "tiers": {
        "1": "ég|tenger|óceán|tó|folyó|áfonya|nefelejcs|szilva",
        "2": "kék szajkó|jégmadár|páva|kék bálna|zafír|türkiz|lapis lazuli|szarkaláb",
        "3": "búzavirág|kék hortenzia|írisz|jácint|kék pillangó|kék nyílméregbéka|kék gém",
        "4": "gleccser|jéghegy|kék lagúna|kék agáta|akvamarin|kék tölgy|kék szőlő",
        "5": "kék tengeri csillag|kék medúza|kék homár|kék rák|kék delfin|kék cápa|kék marlin",
        "6": "kék gyík|kék sárkány|kék kócsag|kék rigó|kék galamb|kék veréb|kék fecske",
        "7": "kék hold|kék szuperhold|kék gázláng|kék korall|kék algák|kék gránit|kék kvarc"
      },
      "aliases": {
        "egbolt": "ég",
        "afonya": "áfonya",
        "buzavirag": "búzavirág",
        "turkiz": "türkiz",
        "jegmadar": "jégmadár"
      }
    },
    {
      "id": "krn_alt_allva_hasznalt_kozlekedesi_vagy",
      "group": "altalanos",
      "topicTag": "vehicle",
      "style": "creative",
      "prompt": "Állva használt közlekedési vagy gurulós eszköz",
      "hint": "Pl. roller, gördeszka, szegvéj, síléc, snowboard, görkori",
      "person": false,
      "wikiHints": [
        "kozlekedes",
        "jarmu",
        "roller",
        "gordeszk",
        "allva",
        "gurulos"
      ],
      "enWikiHints": [
        "scooter",
        "skateboard",
        "segway",
        "standing vehicle",
        "roller"
      ],
      "tiers": {
        "1": "roller|elektromos roller|gördeszka|görkori|görkorcsolya|Segway|longboard",
        "2": "síléc|snowboard|wakeboard|szörfdeszka|SUP|onewheel|hoverboard",
        "3": "BMX|trükkroller|elektromos gördeszka|görsí|jégkorcsolya|kétkerekű roller|háromkerekű roller",
        "4": "mozgólépcső|mozgójárda|lift|sífelvonó|csákányos felvonó|tányéros felvonó|állva hajtható csónak",
        "5": "sárkányszörf|windsurf|jetski|gondola|vízisí|jégdeszka|mountainboard",
        "6": "freeline skate|waveboard|caster board|penny board|cruiser deszka|kickbike|monowheel",
        "7": "elektromos monocikli|EUC|trikke|streetboard|drift trike|snowskate|land paddleboard"
      },
      "aliases": {
        "e-roller": "elektromos roller",
        "gordeszk": "gördeszka",
        "segway": "Segway",
        "silec": "síléc",
        "gorkori": "görkori"
      }
    },
    {
      "id": "krn_alt_krumplibol_keszult_koret_vagy_et",
      "group": "altalanos",
      "topicTag": "food",
      "style": "concrete",
      "prompt": "Krumpliból készült köret vagy étel",
      "hint": "Pl. sült krumpli, krumplipüré, hasábburgonya, paprikás krumpli",
      "person": false,
      "wikiHints": [
        "krumpli",
        "burgonya",
        "koret",
        "etel",
        "sult",
        "pure"
      ],
      "enWikiHints": [
        "potato",
        "french fries",
        "mashed potatoes",
        "side dish",
        "hungarian food"
      ],
      "tiers": {
        "1": "sült krumpli|hasábburgonya|krumplipüré|főtt krumpli|paprikás krumpli|rakott krumpli|burgonyachips",
        "2": "steak burgonya|petrezselymes burgonya|hagymás tört krumpli|burgonyafőzelék|burgonyaleves|krumplisaláta|lángos",
        "3": "krokett|rösti|tócsni|lapcsánka|cicege|krumplis tészta|krumplifánk",
        "4": "gnocchi|gratin burgonya|héjában sült krumpli|töltött krumpli|burgonyagombóc|burgonyás pogácsa|krumplilángos",
        "5": "hercegnő burgonya|lyoni burgonya|párolt burgonya|fóliás krumpli|krumplifasírt|krumplilepény|smashed potato",
        "6": "dauphinoise|hasselback burgonya|pommes anna|pommes duchesse|aligot|tartiflette|boxty",
        "7": "patatas bravas|colcannon|champ|bubble and squeak|kartoffelpuffer|kugel|knish"
      },
      "aliases": {
        "sultkrumpli": "sült krumpli",
        "krumplipure": "krumplipüré",
        "chips": "burgonyachips",
        "paprikaskrumpli": "paprikás krumpli",
        "rakottkrumpli": "rakott krumpli"
      }
    },
    {
      "id": "krn_alt_online_fizetesre_vagy_utalasra_h",
      "group": "altalanos",
      "topicTag": "tech",
      "style": "concrete",
      "prompt": "Online fizetésre vagy utalásra használt app",
      "hint": "Pl. Revolut, PayPal, Apple Pay, Google Pay, Wise, SimplePay",
      "person": false,
      "wikiHints": [
        "fizetes",
        "utalas",
        "app",
        "revolut",
        "paypal",
        "bank"
      ],
      "enWikiHints": [
        "payment app",
        "money transfer",
        "revolut",
        "paypal",
        "apple pay"
      ],
      "tiers": {
        "1": "Revolut|PayPal|Apple Pay|Google Pay|Wise|SimplePay|OTP MobilBank",
        "2": "Barion|MBH Bank App|K&H Mobilbank|Erste George|Raiffeisen myRaiffeisen|UniCredit Mobil|CIB Mobil",
        "3": "Stripe|Venmo|Cash App|Zelle|Klarna|Samsung Pay|Garmin Pay",
        "4": "Skrill|Neteller|Payoneer|Paysafecard|Curve|N26|Monzo",
        "5": "Gránit eBank|MagNet Bank App|BinX|iCard|Monese|Bunq|Vivid",
        "6": "Alipay|WeChat Pay|Pix|Bizum|Swish|MB Way|iDEAL",
        "7": "Mollie|Adyen|Square|TransferGo|WorldRemit|Remitly|Western Union App"
      },
      "aliases": {
        "revo": "Revolut",
        "pp": "PayPal",
        "gpay": "Google Pay",
        "apay": "Apple Pay",
        "george": "Erste George"
      }
    },
    {
      "id": "krn_alt_sport_amit_altalaban_fuvon_jatsz",
      "group": "altalanos",
      "topicTag": "sport",
      "style": "creative",
      "prompt": "Sport, amit általában füvön játszanak",
      "hint": "Pl. foci, rögbi, golf, krikett, tenisz, amerikai foci",
      "person": false,
      "wikiHints": [
        "sport",
        "fu",
        "palyafoci",
        "rugby",
        "golf",
        "krikett"
      ],
      "enWikiHints": [
        "grass sport",
        "football",
        "rugby",
        "golf",
        "cricket"
      ],
      "tiers": {
        "1": "foci|labdarúgás|golf|rögbi|amerikai foci|tenisz|baseball",
        "2": "krikett|gyeplabda|lacrosse|krokett|frizbi|ultimate frisbee|softball",
        "3": "polo|lovaspóló|íjászat|diszkoszvetés|gerelyhajítás|kalapácsvetés|súlylökés",
        "4": "ausztrál foci|gaelic football|hurling|camogie|touch rugby|flag football|kubb",
        "5": "gyepbowling|pétanque|mölkky|szabadtéri tollaslabda|speedminton|lábtengó|strandröplabda füves",
        "6": "footgolf|discgolf|foci golf|mezei futás|mezei kerékpár|tájfutás|kutyás agility",
        "7": "shinty|bandy füves|kanadai foci|hetes rögbi|kerekesszékes rögbi|pólócross|lovas íjászat"
      },
      "aliases": {
        "rugby": "rögbi",
        "nfl": "amerikai foci",
        "hockey": "gyeplabda",
        "lovaspolo": "lovaspóló",
        "ijaszat": "íjászat"
      }
    },
    {
      "id": "krn_alt_elnevezes_egy_allat_lakhelyere",
      "group": "altalanos",
      "topicTag": "animal",
      "style": "creative",
      "prompt": "Elnevezés egy állat lakhelyére",
      "hint": "Pl. fészek, odú, barlang, istálló, akvárium, méhkas",
      "person": false,
      "wikiHints": [
        "allat",
        "lakhely",
        "feszek",
        "odu",
        "barlang",
        "istallo"
      ],
      "enWikiHints": [
        "animal habitat",
        "nest",
        "burrow",
        "den",
        "stable"
      ],
      "tiers": {
        "1": "fészek|odú|barlang|istálló|ól|akvárium|terrárium|méhkas",
        "2": "kutyaház|madárkalitka|tyúkól|kacsaól|széna|pókháló|hangyaboly|vár",
        "3": "vackor|vacok|üreg|gödör|csiga ház|kagyló|hódvár|rókalyuk",
        "4": "borzvár|vakondtúrás|nyúlketrec|lóistálló|tehénistálló|disznóól|juhakol|karám",
        "5": "kaptár|darázsfészek|lódarázsfészek|termithalom|csűr|galambdúc|kacsalábon forgó",
        "6": "halastó|medence|állatkerti kifutó|szafarik|rezervátum|menhely|ketrec|röpde",
        "7": "gubó|báb|korallzátony|tengeri barlang|hóbarlang|faodú|sziklaodú"
      },
      "aliases": {
        "feszek": "fészek",
        "odu": "odú",
        "istallo": "istálló",
        "ol": "ól",
        "mehkas": "méhkas"
      }
    },
    {
      "id": "krn_alt_egy_repulogep_resze_kivul_vagy_b",
      "group": "altalanos",
      "topicTag": "vehicle",
      "style": "concrete",
      "prompt": "Egy repülőgép része kívül vagy belül",
      "hint": "Pl. szárny, hajtómű, pilótafülke, farokrész, futómű, ülés",
      "person": false,
      "wikiHints": [
        "repulogep",
        "szarny",
        "hajtomu",
        "pilotafülke",
        "futomu",
        "torzs"
      ],
      "enWikiHints": [
        "aircraft part",
        "wing",
        "engine",
        "cockpit",
        "landing gear"
      ],
      "tiers": {
        "1": "szárny|hajtómű|pilótafülke|farok|futómű|kerék|ablak|ajtó",
        "2": "törzs|ülés|biztonsági öv|csomagtartó|mosdó|lépcső|kormány|szárnyvégek",
        "3": "oldalkormány|magassági kormány|csűrő|féklap|orrfutó|főfutó|vészcsúszda|vészajtó",
        "4": "oxigénmaszk|mentőmellény|fűtés|klíma|olvasólámpa|asztalka|folyosó|galley",
        "5": "feketedoboz|radar|antenna|navigációs fény|stroboszkóp|turbulencia|turbina|propeller",
        "6": "orr|szélvédő|szárnytő|függőleges vezérsík|vízszintes vezérsík|apu|segédhajtómű",
        "7": "pitot-cső|állásszög-érzékelő|transzponder|robotpilóta|altiméter|kompassz|gyorsítókar"
      },
      "aliases": {
        "szarny": "szárny",
        "hajtomu": "hajtómű",
        "cockpit": "pilótafülke",
        "futomu": "futómű",
        "blackbox": "feketedoboz"
      }
    },
    {
      "id": "krn_alt_legitarsasag",
      "group": "altalanos",
      "topicTag": "travel",
      "style": "concrete",
      "prompt": "Légitársaság",
      "hint": "Pl. Wizz Air, Ryanair, Lufthansa, KLM, Emirates, British Airways",
      "person": false,
      "wikiHints": [
        "legitarsasag",
        "repules",
        "wizz air",
        "ryanair",
        "lufthansa",
        "emirates"
      ],
      "enWikiHints": [
        "airline",
        "aviation",
        "wizz air",
        "ryanair",
        "lufthansa"
      ],
      "tiers": {
        "1": "Wizz Air|Ryanair|Lufthansa|Emirates|KLM|British Airways|Air France",
        "2": "EasyJet|Turkish Airlines|Qatar Airways|Austrian Airlines|Swiss|LOT|Iberia",
        "3": "Delta Air Lines|American Airlines|United Airlines|Etihad|Singapore Airlines|Cathay Pacific|ANA",
        "4": "JAL|Korean Air|Qantas|Air Canada|TAP Air Portugal|Alitalia|ITA Airways",
        "5": "SAS|Finnair|Norwegian|Vueling|Transavia|Eurowings|Jet2",
        "6": "Aeroflot|Air China|China Eastern|China Southern|Thai Airways|Malaysia Airlines|Garuda Indonesia",
        "7": "Aer Lingus|Icelandair|Brussel Airlines|Aegean Airlines|Czech Airlines|Smartwings|El Al"
      },
      "aliases": {
        "wizz": "Wizz Air",
        "wizzair": "Wizz Air",
        "ba": "British Airways",
        "klm": "KLM",
        "tk": "Turkish Airlines"
      }
    },
    {
      "id": "krn_alt_almafajta",
      "group": "altalanos",
      "topicTag": "food",
      "style": "concrete",
      "prompt": "Almafajta",
      "hint": "Pl. Jonagold, Gala, Golden Delicious, Granny Smith, Idared, Starking",
      "person": false,
      "wikiHints": [
        "alma",
        "almafajta",
        "gyumolcs",
        "jonagold",
        "gala",
        "idared"
      ],
      "enWikiHints": [
        "apple cultivar",
        "apple variety",
        "jonagold",
        "gala",
        "granny smith"
      ],
      "tiers": {
        "1": "Jonagold|Gala|Golden Delicious|Granny Smith|Idared|Starking|Jonathan",
        "2": "Fuji|Pink Lady|Red Delicious|Braeburn|Mutsu|Honeycrisp|Elstar",
        "3": "Gloster|Pinova|Topaz|Florina|Batul|Húsvéti rozmaring|Bőralma",
        "4": "Cripps Pink|Ambrosia|Jazz|Envy|Cosmic Crisp|Kanzi|Cameo",
        "5": "McIntosh|Cortland|Empire|Boskoop|Gravenstein|Cox Orange|Reinetta",
        "6": "Szabadkai szercsika|Pónyik alma|Téli aranyparmen|Vajki alma|Téli fehér kálvil|Asztraháni piros",
        "7": "Kovacs|Liberty|Enterprise|Rubinola|Rajka|Rosana|Ametiszt"
      },
      "aliases": {
        "golden": "Golden Delicious",
        "granny": "Granny Smith",
        "red delicious": "Red Delicious",
        "jonatan": "Jonathan",
        "husveti rozmaring": "Húsvéti rozmaring"
      }
    },
    {
      "id": "krn_alt_allat_amelyik_teli_almot_alszik",
      "group": "altalanos",
      "topicTag": "animal",
      "style": "creative",
      "prompt": "Állat, amelyik téli álmot alszik",
      "hint": "Pl. medve, sün, mormota, denevér, pele, mókus",
      "person": false,
      "wikiHints": [
        "allat",
        "teli alom",
        "hibernacio",
        "medve",
        "sun",
        "mormota"
      ],
      "enWikiHints": [
        "hibernation",
        "winter sleep",
        "bear",
        "hedgehog",
        "groundhog"
      ],
      "tiers": {
        "1": "medve|barna medve|sün|mormota|denevér|pele|borz",
        "2": "hörcsög|ürge|béka|kígyó|gyík|teknős|jegesmedve",
        "3": "nagy pele|mogyorós pele|erdei pele|kerti pele|békák|varangy|szalamandra",
        "4": "fekete medve|grizzly|mosómedve|nyestkutya|skunk|csíkos mókus|prérikutya",
        "5": "fűsikló|keresztes vipera|vízisikló|zöld gyík|lábatlan gyík|kerti csiga|éti csiga",
        "6": "szegélyes teknős|mocsári teknős|katicabogár|darazsak|poszméh|méhkirálynő|szúnyog",
        "7": "zsírfarkú törpemaki|szegényes lappantyú|földimalac|hangyászsün|mórteknős|szibériai csíkosmókus"
      },
      "aliases": {
        "maci": "medve",
        "sun": "sün",
        "denever": "denevér",
        "horcsog": "hörcsög",
        "urge": "ürge"
      }
    },
    {
      "id": "krn_alt_allat_amelyik_ejszaka_aktiv",
      "group": "altalanos",
      "topicTag": "animal",
      "style": "creative",
      "prompt": "Állat, amelyik éjszaka aktív",
      "hint": "Pl. bagoly, denevér, sün, róka, mosómedve, gekkó",
      "person": false,
      "wikiHints": [
        "ejszakai",
        "allat",
        "bagoly",
        "denever",
        "sun",
        "roka"
      ],
      "enWikiHints": [
        "nocturnal animal",
        "owl",
        "bat",
        "hedgehog",
        "raccoon"
      ],
      "tiers": {
        "1": "bagoly|denevér|sün|róka|mosómedve|macska|egér",
        "2": "uhubagoly|fülesbagoly|gyöngybagoly|borz|nyest|görény|farkas",
        "3": "hiéna|sakál|gepárd|leopárd|párduc|jaguar|puma",
        "4": "lajhár|kenguru|koala|oposszum|gekkó|kaméleon|piton",
        "5": "szúnyog|moly|éjjeli lepke|tücsök|csótány|skorpió|tarantula",
        "6": "kiwi|kakapó|tarsier|szemüveges maki|aye-aye|galágó|földimalac",
        "7": "fossa|tasmán ördög|wombat|bandikut|kuskusz|sivatagi róka|szervál"
      },
      "aliases": {
        "denever": "denevér",
        "roka": "róka",
        "sun": "sün",
        "mosomedve": "mosómedve",
        "fennek": "sivatagi róka"
      }
    },
    {
      "id": "krn_alt_lofajta",
      "group": "altalanos",
      "topicTag": "animal",
      "style": "concrete",
      "prompt": "Lófajta",
      "hint": "Pl. arab telivér, lipicai, fríz, shetlandi póni, mustáng, nóniusz",
      "person": false,
      "wikiHints": [
        "lo",
        "lofajta",
        "lipicai",
        "arab",
        "friz",
        "noniusz"
      ],
      "enWikiHints": [
        "horse breed",
        "arabian",
        "lipizzan",
        "friesian",
        "mustang"
      ],
      "tiers": {
        "1": "arab telivér|angol telivér|lipicai|fríz|shetlandi póni|mustáng|nóniusz",
        "2": "gidrán|furioso-north star|kisbéri félvér|mezőhegyesi sportló|hucul|shagya arab|shires",
        "3": "haflingi|fjord|izlandi póni|andalúz|luzitán|quarter horse|appaloosa",
        "4": "paint horse|morgan|hannoveri|holsteini|trakehni|vesztfáliai|belga hidegvérű",
        "5": "percheron|clydesdale|boulonnais|akhal-teke|orlov ügető|amerikai ügető|palomino",
        "6": "welsh póni|connemara|dartmoor|exmoor|fell|dales|new forest",
        "7": "knabstrupper|camargue|pottok|przewalski ló|tarpán|kladrubi|selle français"
      },
      "aliases": {
        "arab": "arab telivér",
        "friz": "fríz",
        "shetlandi": "shetlandi póni",
        "mustang": "mustáng",
        "noniusz": "nóniusz"
      }
    },
    {
      "id": "krn_alt_etelizesito_amit_az_asztalra_tes",
      "group": "altalanos",
      "topicTag": "food",
      "style": "creative",
      "prompt": "Ételízesítő, amit az asztalra teszünk",
      "hint": "Pl. só, bors, ketchup, mustár, majonéz, ecet, csípős szósz",
      "person": false,
      "wikiHints": [
        "etelizesito",
        "fuszer",
        "so",
        "bors",
        "ketchup",
        "mustar"
      ],
      "enWikiHints": [
        "condiment",
        "table seasoning",
        "salt",
        "pepper",
        "ketchup"
      ],
      "tiers": {
        "1": "só|bors|ketchup|mustár|majonéz|ecet|olaj|csípős szósz",
        "2": "paprika|Erős Pista|Piros Arany|szójaszósz|olívaolaj|citromlé|torma",
        "3": "tabasco|BBQ szósz|fokhagymaszósz|tartármártás|balzsamecet|cukor|méz",
        "4": "worcestershire szósz|sriracha|chilipehely|pirospaprika|oregánó|parmezán|tengeri só",
        "5": "csatni|relish|kimchi|wasabi|gyömbér|tahini|pesto",
        "6": "chutney|salsa|guacamole|humusz|ajvár|zakuszka|fokhagymakrém",
        "7": "gulyáskrém|ételízesítő por|maggi|halszósz|osztrigaszósz|teriyaki|hoisin"
      },
      "aliases": {
        "so": "só",
        "mustar": "mustár",
        "majonez": "majonéz",
        "eros pista": "Erős Pista",
        "piros arany": "Piros Arany"
      }
    },
    {
      "id": "krn_alt_szendvicstipus",
      "group": "altalanos",
      "topicTag": "food",
      "style": "concrete",
      "prompt": "Szendvicstípus",
      "hint": "Pl. klubszendvics, melegszendvics, panini, bagett, hamburger, BLT",
      "person": false,
      "wikiHints": [
        "szendvics",
        "etel",
        "klubszendvics",
        "melegszendvics",
        "panini",
        "blt"
      ],
      "enWikiHints": [
        "sandwich",
        "club sandwich",
        "panini",
        "blt",
        "baguette"
      ],
      "tiers": {
        "1": "klubszendvics|melegszendvics|panini|BLT|sonkás szendvics|sajtos szendvics|tonhalas szendvics",
        "2": "tojáskrémes szendvics|rántott húsos szendvics|csirkés szendvics|bagett szendvics|toast|hamburger|hot dog",
        "3": "croque monsieur|croque madame|reuben|philly cheesesteak|cubano|po' boy|banh mi",
        "4": "ciabatta szendvics|focaccia szendvics|wrap|tortilla tekercs|pita|gyrospita|szendvicstorta",
        "5": "monte cristo|sloppy joe|french dip|lobster roll|pulled pork szendvics|caprese szendvics|avokádós pirítós",
        "6": "smørrebrød|bologna szendvics|mogyoróvajas-lekváros szendvics|PB&J|muffuletta|katsu sando|tramezzino",
        "7": "bocadillo|torta|cemita|choripán|pan bagnat|francesinha|zapiekanka"
      },
      "aliases": {
        "klub": "klubszendvics",
        "melegszendvics": "melegszendvics",
        "blt": "BLT",
        "pbj": "PB&J",
        "philly": "philly cheesesteak"
      }
    },
    {
      "id": "krn_alt_tesztaforma",
      "group": "altalanos",
      "topicTag": "food",
      "style": "concrete",
      "prompt": "Tésztaforma",
      "hint": "Pl. spagetti, penne, fusilli, makaróni, lasagne, farfalle, tarhonya",
      "person": false,
      "wikiHints": [
        "teszta",
        "spagetti",
        "penne",
        "fusilli",
        "makaroni",
        "lasagne"
      ],
      "enWikiHints": [
        "pasta shape",
        "spaghetti",
        "penne",
        "fusilli",
        "lasagna"
      ],
      "tiers": {
        "1": "spagetti|penne|fusilli|makaróni|lasagne|farfalle|cérnametélt",
        "2": "csiga|szarvacska|kagyló|kockatészta|nagykocka|szélesmetélt|tagliatelle",
        "3": "rigatoni|ravioli|tortellini|fettuccine|gnocchi|tarhonya|levesgyöngy",
        "4": "orsó|masni|cső|csusza|fodros kocka|canneloni|linguine",
        "5": "pappardelle|bucatini|orzo|risoni|orecchiette|conchiglie|ziti",
        "6": "stelline|alfabeto|ditalini|farfalline|capellini|vermicelli|spaghettini",
        "7": "trofie|strozzapreti|cavatappi|rotini|gemelli|casarecce|paccheri"
      },
      "aliases": {
        "masni": "masni",
        "orso": "orsó",
        "makaroni": "makaróni",
        "cernametelt": "cérnametélt",
        "szelesmetelt": "szélesmetélt"
      }
    },
    {
      "id": "krn_alt_targy_amit_szinte_mindenki_elves",
      "group": "altalanos",
      "topicTag": "home",
      "style": "creative",
      "prompt": "Tárgy, amit szinte mindenki elveszít néha",
      "hint": "Pl. kulcs, telefon, szemüveg, toll, zokni, esernyő, pénztárca",
      "person": false,
      "wikiHints": [
        "targy",
        "elveszik",
        "kulcs",
        "telefon",
        "szemuveg",
        "zokni"
      ],
      "enWikiHints": [
        "lost item",
        "keys",
        "phone",
        "glasses",
        "sock"
      ],
      "tiers": {
        "1": "kulcs|telefon|pénztárca|szemüveg|toll|zokni|esernyő",
        "2": "távirányító|fülhallgató|hajgumi|napszemüveg|kesztyű|sál|sapka",
        "3": "töltő|USB kábel|pendrive|szájfény|ajakbalzsam|gyűrű|fülbevaló",
        "4": "bankkártya|személyi igazolvány|lakcímkártya|kulcstartó|öngyújtó|körömcsipesz|csipesz",
        "5": "gitárpengető|gombostű|csavar|olló|jegyzetfüzet|bérlet|parkolójegy",
        "6": "számla|recept|kulacskupak|tupperware fedő|töltőfej|adapter|SD kártya",
        "7": "hajcsat|mandzsettagomb|nyakkendőtű|bross|óraszíj csat|sim-tű|társasjáték bábu"
      },
      "aliases": {
        "szemuveg": "szemüveg",
        "esernyo": "esernyő",
        "taviranyito": "távirányító",
        "fulhallgato": "fülhallgató",
        "ongyujto": "öngyújtó"
      }
    },
    {
      "id": "krn_alt_dolog_aminek_fogantyuja_van",
      "group": "altalanos",
      "topicTag": "home",
      "style": "creative",
      "prompt": "Dolog, aminek fogantyúja van",
      "hint": "Pl. bögre, ajtó, serpenyő, táska, bőrönd, szekrény, esernyő",
      "person": false,
      "wikiHints": [
        "fogantyu",
        "kilincs",
        "ful",
        "bogre",
        "ajto",
        "taska"
      ],
      "enWikiHints": [
        "handle",
        "mug",
        "door",
        "suitcase",
        "pan"
      ],
      "tiers": {
        "1": "bögre|csésze|ajtó|fiók|szekrény|serpenyő|lábas|táska",
        "2": "bőrönd|esernyő|kanna|teáskanna|vödör|kosár|szatyor|ablak",
        "3": "hátizsák|bevásárlókosár|talicska|fűnyíró|porszívó|vasaló|kalapács|balta",
        "4": "fűrész|ásó|lapát|gereblye|seprű|felmosó|szemeteslapát|fakanál",
        "5": "reszelő|hámozó|dugóhúzó|konzervnyitó|mérőkanál|szűrő|sodrófa|húsklopfoló",
        "6": "hűtőszekrény|mikrohullámú sütő|sütőajtó|mosógépajtó|autóajtó|székes|kard",
        "7": "korsó|kancsó|vizeskanna|sziták|szerszámosláda|elsősegélyláda|koffer|aktatáska"
      },
      "aliases": {
        "bogre": "bögre",
        "serpenyo": "serpenyő",
        "borond": "bőrönd",
        "esernyo": "esernyő",
        "talicska": "talicska"
      }
    },
    {
      "id": "krn_alt_etel_ami_hidegen_es_melegen_is_f",
      "group": "altalanos",
      "topicTag": "food",
      "style": "creative",
      "prompt": "Étel, ami hidegen és melegen is finom",
      "hint": "Pl. pizza, palacsinta, rántott hús, lecsó, tésztasaláta, tejbegríz",
      "person": false,
      "wikiHints": [
        "etel",
        "hideg",
        "meleg",
        "pizza",
        "palacsinta",
        "lecso"
      ],
      "enWikiHints": [
        "food",
        "cold or hot",
        "pizza",
        "pancake",
        "schnitzel"
      ],
      "tiers": {
        "1": "pizza|palacsinta|rántott hús|tejbegríz|tejberizs|tészta|szendvics",
        "2": "lecsó|rakott krumpli|fasírt|sült csirke|kolbász|pogácsa|kalács",
        "3": "kuglóf|muffin|brownie|almás pite|meggyes pite|túrós rétes|kakaós csiga",
        "4": "lángos|melegszendvics|quiche|tortilla|wrap|tésztasaláta|sült zöldség",
        "5": "sült krumpli|gombóc|túrógombóc|szilvás gombóc|máktészta|diós tészta|grízes tészta",
        "6": "pástétom|húspástétom|kocsonya|töltött káposzta|rizskoch|máglyarakás|zserbó",
        "7": "somlói galuska|fánk|sós süti|kürtőskalács|lepény|focaccia|bruschetta"
      },
      "aliases": {
        "rantott hus": "rántott hús",
        "tejbegríz": "tejbegríz",
        "lecso": "lecsó",
        "fasirt": "fasírt",
        "pogacsa": "pogácsa"
      }
    },
    {
      "id": "krn_alt_targy_vagy_butor_ami_osszecsukha",
      "group": "altalanos",
      "topicTag": "home",
      "style": "creative",
      "prompt": "Tárgy vagy bútor, ami összecsukható",
      "hint": "Pl. esernyő, összecsukható szék, napernyő, laptop, bicska, babakocsi",
      "person": false,
      "wikiHints": [
        "osszecsukhato",
        "butor",
        "targy",
        "szek",
        "esernyo",
        "laptop"
      ],
      "enWikiHints": [
        "foldable",
        "furniture",
        "folding chair",
        "umbrella",
        "laptop"
      ],
      "tiers": {
        "1": "esernyő|laptop|szék|asztal|napernyő|bicska|babakocsi",
        "2": "kempingszék|napozóágy|létra|ruházati szárító|vasalódeszka|kártyaasztal|ágytakaró",
        "3": "pótágy|vendégágy|kempingágy|roller|összecsukható kerékpár|táska|bőrönd",
        "4": "paraván|sátor|hálózsák|polifoam|piknik takaró|térkép|legyező",
        "5": "napszemüveg|szemüveg|fejléc|fülhallgató|telefon|okostelefon|doboz",
        "6": "kartonpapír doboz|kosár|szatyor|bevásárlótáska|hordozható grill|asztali lámpa|tükör",
        "7": "kottatartó|festőállvány|háttérállvány|fényképezőgép állvány|tripod|bot|sétabot"
      },
      "aliases": {
        "esernyo": "esernyő",
        "kempingszek": "kempingszék",
        "vasalodeszka": "vasalódeszka",
        "letra": "létra",
        "bicska": "bicska"
      }
    },
    {
      "id": "krn_alt_kardioedzes_vagy_mozgasforma",
      "group": "altalanos",
      "topicTag": "sport",
      "style": "concrete",
      "prompt": "Kardióedzés vagy mozgásforma",
      "hint": "Pl. olyan sport vagy edzés, amitől megemelkedik a pulzusod",
      "person": false,
      "wikiHints": [
        "kardio",
        "edzes",
        "mozgasforma",
        "futas",
        "kerekpar",
        "uszas",
        "aerobik"
      ],
      "enWikiHints": [
        "cardio exercise",
        "aerobic exercise",
        "fitness",
        "workout"
      ],
      "tiers": {
        "1": "Futás|Kerékpározás|Úszás|Ugrálókötelezés|Séta|Lépcsőzés|Kocogás",
        "2": "Aerobik|Zumba|Spinning|Evezés|Eliptikus tréner|Túrázás|Tánc|Boksz",
        "3": "HIIT|Burpee|Jumping jack|Kick-box|Kajakozás|Görkorcsolyázás|Korcsolyázás|Sífutás",
        "4": "Taposógép|Futópad|Step aerobik|Kangoo|Trambulin|Fal mászás|CrossFit|Tenisz",
        "5": "Fallabda|Tollaslabda|Kosárlabda|Foci|Kézilabda|Vízilabda|Röplabda|Gyorsgyaloglás",
        "6": "Térdemelés|Sarokemelés|Mountain climber|Shadow boxing|Sprinting|Nordic walking|SUP|Síléc",
        "7": "Tabata|Köredzés|Aqua fitness|Jump rope|Bouldering|Parkour|Gördeszkázás|Evezőgép"
      },
      "aliases": {
        "biciklizés": "Kerékpározás",
        "kocogas": "Kocogás",
        "ugralokotel": "Ugrálókötelezés",
        "hiit": "HIIT",
        "spinning": "Spinning",
        "zumba": "Zumba"
      }
    },
    {
      "id": "krn_alt_kapcsolo_vagy_beallitas_a_telefo",
      "group": "altalanos",
      "topicTag": "tech",
      "style": "creative",
      "prompt": "Kapcsoló vagy beállítás a telefonodon",
      "hint": "Pl. amit a gyorsbeállításokban vagy a Beállítások menüben ki-be kapcsolsz",
      "person": false,
      "wikiHints": [
        "okostelefon",
        "beallitas",
        "wifi",
        "bluetooth",
        "repulo uzemmod",
        "fenyero",
        "hangero"
      ],
      "enWikiHints": [
        "smartphone settings",
        "mobile toggle",
        "wifi",
        "bluetooth"
      ],
      "tiers": {
        "1": "Wi-Fi|Bluetooth|Repülőgép üzemmód|Mobiladat|Fényerő|Hangerő|Némítás",
        "2": "Zseblámpa|Helymeghatározás|Elforgatás zárolása|Sötét mód|Ne zavarjanak|Energiatakarékos mód|Hotspot",
        "3": "Rezgés|NFC|Automatikus fényerő|Képernyőidő|Arcfelismerés|Ujjlenyomat|PIN-kód",
        "4": "Szemkímélő mód|Éjszakai mód|Automatikus mentés|Értesítések|Nyelv|Dátum és idő|Háttérkép",
        "5": "Betűméret|Csengőhang|Ébresztő|Billentyűzet|Helyesírás-ellenőrzés|Hangasszisztens|VPN",
        "6": "Adathasználat|Roaming|Képernyőkép|Képernyőfelvétel|Hozzáférhetőség|Kontraszt|Nagyítás",
        "7": "Fejlesztői beállítások|USB hibakeresés|Színséma|Képfrissítés|Haptikus visszajelzés|Alvás mód|Gyorsindítás"
      },
      "aliases": {
        "wifi": "Wi-Fi",
        "bt": "Bluetooth",
        "repulo mod": "Repülőgép üzemmód",
        "gps": "Helymeghatározás",
        "dark mode": "Sötét mód",
        "ne zavarj": "Ne zavarjanak"
      }
    },
    {
      "id": "krn_alt_gozzel_mukodo_dolog_vagy_gep",
      "group": "altalanos",
      "topicTag": "tech",
      "style": "creative",
      "prompt": "Gőzzel működő dolog vagy gép",
      "hint": "Pl. olyan eszköz, jármű vagy konyhai gép, ami vízgőzt használ",
      "person": false,
      "wikiHints": [
        "goz",
        "gozgep",
        "gozmozdony",
        "vasalo",
        "szauna",
        "kavefozo",
        "turbin"
      ],
      "enWikiHints": [
        "steam engine",
        "steam power",
        "steam iron",
        "sauna"
      ],
      "tiers": {
        "1": "Gőzmozdony|Gőzölős vasaló|Szauna|Gőzhajó|Gőzgép|Kotyogós kávéfőző",
        "2": "Gőztisztító|Gőzfürdő|Gőzturbina|Gőzpároló|Eszpresszó gép|Gőzsütő|Gőzös felmosó",
        "3": "Párásító|Inhalátor|Gőzhenger|Gőzborotva|Gőzfűtés|Gőzautó|Gőzvasaló állomás",
        "4": "Teáskanna|Kukta|Gőzkabin|Gőzös hajvasaló|Gőzös autómosó|Gőzgenerátor|Vízforraló",
        "5": "Gőzös sütő|Gőzös szárítógép|Gőzös mosógép|Gőzfúvó|Gőzös takarítógép|Gőzkazán|Gőzsíp",
        "6": "Bamburgo|Gőzsugár|Gőzláb|Gőztraktor|Gőzpumpa|Gőzpresszó|Gőzszűrő",
        "7": "Gőzös fűtőtest|Gőzoszlop|Gőzős lámpa|Gőzhajtómű|Gőzhűtő|Gőzbomba|Gőzkompresszor"
      },
      "aliases": {
        "gozmozdony": "Gőzmozdony",
        "vasalo": "Gőzölős vasaló",
        "szauna": "Szauna",
        "kotyogos": "Kotyogós kávéfőző",
        "gozhajo": "Gőzhajó",
        "goztisztito": "Gőztisztító"
      }
    },
    {
      "id": "krn_alt_sampon_vagy_tusfurdomarka",
      "group": "altalanos",
      "topicTag": "brand",
      "style": "concrete",
      "prompt": "Sampon- vagy tusfürdőmárka",
      "hint": "Pl. olyan flakon, amit drogériában vagy szupermarketben látsz",
      "person": false,
      "wikiHints": [
        "sampon",
        "tusfurdo",
        "marka",
        "nivea",
        "dove",
        "head and shoulders",
        "loreal"
      ],
      "enWikiHints": [
        "shampoo brand",
        "body wash brand",
        "cosmetics",
        "personal care"
      ],
      "tiers": {
        "1": "Head & Shoulders|Nivea|Dove|L'Oréal|Garnier|Pantene|Schauma",
        "2": "Syoss|Palmolive|Fa|Axe|Old Spice|Baba|Lactacyd|Vichy",
        "3": "Kérastase|Schwarzkopf|Gliss Kur|Herbal Essences|Tresemmé|Bioderma|La Roche-Posay|Eucerin",
        "4": "Alpecin|Balea|Isana|Cien|Natura Siberica|Lush|The Body Shop|Rituals",
        "5": "Elseve|Fructis|Nivea Men|Adidas|Rexona|Sanex|Kneipp|Weleda",
        "6": "Redken|Olaplex|Moroccanoil|Matrix|Tigi|John Frieda|Paul Mitchell|Kallos",
        "7": "Wu2|Bánkút|Ziaja|Eveline|Dr. Organic|Yves Rocher|CeraVe|Neutrogena"
      },
      "aliases": {
        "head and shoulders": "Head & Shoulders",
        "loreal": "L'Oréal",
        "hs": "Head & Shoulders",
        "old spice": "Old Spice",
        "gliss": "Gliss Kur",
        "elseve": "Elseve"
      }
    },
    {
      "id": "krn_alt_versenysport_ahol_a_leggyorsabb",
      "group": "altalanos",
      "topicTag": "sport",
      "style": "creative",
      "prompt": "Versenysport, ahol a leggyorsabb nyer",
      "hint": "Pl. olyan sportág, ahol stopperrel mérik, ki ér be először a célba",
      "person": false,
      "wikiHints": [
        "versenysport",
        "leggyorsabb",
        "futas",
        "uszas",
        "forma 1",
        "kerekpar",
        "korcsolya"
      ],
      "enWikiHints": [
        "racing sport",
        "speed sport",
        "athletics",
        "motorsport"
      ],
      "tiers": {
        "1": "100 méteres síkfutás|Úszás|Forma-1|Kerékpározás|Maraton|Gyorskorcsolya|MotoGP",
        "2": "200 méteres síkfutás|400 méteres síkfutás|Gátfutás|Váltófutás|Kajakozás|Kenuzás|Evezés|Lesiklás",
        "3": "Sífutás|Biatlon|Triatlon|Rali|NASCAR|IndyCar|Salakmotor|Rövidpályás gyorskorcsolya",
        "4": "Bob|Szánkó|Skeleton|Hegyi kerékpározás|BMX|Súgó|Lovasverseny|Vitorlázás",
        "5": "Drifting|Drag racing|Gokart|Enduro|Motokrossz|Hódeszka|Műlesiklás|Óriás-műlesiklás",
        "6": "Tájfutás|Akadályfutás|Hosszútávfutás|Gyorsgyaloglás|Görkorcsolya|Kötélmászás|Úszóváltó|Nyíltvízi úszás",
        "7": "Agárverseny|Galambverseny|Fogathajtás|Sárkányhajózás|Kitesurf|Szörf|Jetski|Motorcsónak"
      },
      "aliases": {
        "f1": "Forma-1",
        "forma 1": "Forma-1",
        "100m": "100 méteres síkfutás",
        "motogp": "MotoGP",
        "gyorskorcsolya": "Gyorskorcsolya",
        "uszas": "Úszás"
      }
    },
    {
      "id": "krn_alt_telefontartozek_vagy_kiegeszito",
      "group": "altalanos",
      "topicTag": "tech",
      "style": "concrete",
      "prompt": "Telefontartozék vagy kiegészítő",
      "hint": "Pl. amit a telefonod mellé veszel védelemre, töltésre vagy zenehallgatásra",
      "person": false,
      "wikiHints": [
        "telefontartozek",
        "tok",
        "tolto",
        "powerbank",
        "fulhallgato",
        "uvegfolia",
        "szelfibot"
      ],
      "enWikiHints": [
        "phone accessory",
        "phone case",
        "charger",
        "screen protector"
      ],
      "tiers": {
        "1": "Tok|Töltő|Fülhallgató|Üvegfólia|Powerbank|USB kábel",
        "2": "Autós tartó|Vezeték nélküli töltő|PopSocket|Szelfibot|Kijelzővédő fólia|Fejhallgató|Adapter",
        "3": "Memóriakártya|Okosóra|Hangszóró|Asztali állvány|Ring light|Gimbal|SIM-tű",
        "4": "Töltőfej|Hosszabbító kábel|Kamera lencsevédő|Vízálló tok|Pánt|Nyakszíj|Mikrofon",
        "5": "Autós töltő|Dokkoló|Töltőpad|Stylus|Hűtőventilátor|Játékvezérlő|Kártyatartós tok",
        "6": "Tükröződő fólia|Privacy fólia|Mágneses gyűrű|Kábelrendező|Porvédő dugó|Karpánt|Kerékpáros tartó",
        "7": "Bluetooth vevő|USB-C hub|OTG kábel|Mini tripod|Lencsekészlet|Hőkamera modul|Napelemes töltő"
      },
      "aliases": {
        "tok": "Tok",
        "tolto": "Töltő",
        "fules": "Fülhallgató",
        "power bank": "Powerbank",
        "folia": "Üvegfólia",
        "popsocket": "PopSocket"
      }
    },
    {
      "id": "krn_alt_okostelefon_marka",
      "group": "altalanos",
      "topicTag": "brand",
      "style": "concrete",
      "prompt": "Okostelefon-márka",
      "hint": "Pl. olyan gyártó, aminek a készülékét a zsebedben hordod",
      "person": false,
      "wikiHints": [
        "okostelefon",
        "marka",
        "apple",
        "samsung",
        "xiaomi",
        "huawei",
        "google"
      ],
      "enWikiHints": [
        "smartphone brand",
        "mobile phone",
        "apple",
        "samsung"
      ],
      "tiers": {
        "1": "Apple|Samsung|Xiaomi|Huawei|Google|Nokia",
        "2": "OnePlus|Motorola|Sony|Oppo|Honor|Realme|Vivo",
        "3": "Asus|Lenovo|LG|HTC|Nothing|ZTE|BlackBerry",
        "4": "Poco|Redmi|Meizu|Sharp|Panasonic|TCL|Alcatel",
        "5": "Infinix|Tecno|Ulefone|Doogee|Blackview|CAT|Fairphone",
        "6": "Wiko|Gigaset|Cubot|Oukitel|Itel|Lava|Micromax",
        "7": "Hisense|Kyocera|Fujitsu|LeEco|Nubia|RedMagic|IQOO"
      },
      "aliases": {
        "iphone": "Apple",
        "pixel": "Google",
        "galaxy": "Samsung",
        "redmi": "Redmi",
        "poco": "Poco",
        "moto": "Motorola"
      }
    },
    {
      "id": "krn_alt_dieta_vagy_etrend_tipus",
      "group": "altalanos",
      "topicTag": "food",
      "style": "concrete",
      "prompt": "Diéta vagy étrend típus",
      "hint": "Pl. olyan étkezési forma, amit fogyásért, egészségért vagy elvből követnek",
      "person": false,
      "wikiHints": [
        "dieta",
        "etrend",
        "vegan",
        "vegetarianus",
        "keto",
        "paleo",
        "glutenmentes"
      ],
      "enWikiHints": [
        "diet",
        "nutrition",
        "vegan",
        "keto"
      ],
      "tiers": {
        "1": "Vegetáriánus|Vegán|Ketogén|Paleo|Gluténmentes|Laktózmentes",
        "2": "Időszakos böjt|Mediterrán|Low-carb|Fehérjediéta|Cukormentes|Atkins|Pescetariánus",
        "3": "Flexitariánus|Nyerskoszt|DASH|FODMAP|90 napos|Dukan|Zsírszegény",
        "4": "Sózásmentes|Káposztaleves-diéta|Lédiéta|Szénhidrátcsökkentett|Tejmentes|Tojásmentes|Májdiéta",
        "5": "Autoimmun protokoll|GAPS|Whole30|Makrobiotikus|Sirtfood|Keto-vegán|Böjt",
        "6": "Gyümölcsdiéta|Nyersvegán|Vércsoport-diéta|Keto-diéta|Koleszterinszegény|Szívbarát|Inzulinrezisztencia-étrend",
        "7": "Alkalikus étrend|Okinawa diéta|Skandináv diéta|MIND diéta|TLC diéta|Zóna diéta|South Beach diéta"
      },
      "aliases": {
        "keto": "Ketogén",
        "vegan": "Vegán",
        "vegi": "Vegetáriánus",
        "glutenmentes": "Gluténmentes",
        "ir etrend": "Inzulinrezisztencia-étrend",
        "bojt": "Időszakos böjt"
      }
    },
    {
      "id": "krn_alt_sport_amit_halo_folott_jatszanak",
      "group": "altalanos",
      "topicTag": "sport",
      "style": "creative",
      "prompt": "Sport, amit háló fölött játszanak",
      "hint": "Pl. olyan labda- vagy ütős sport, ahol középen háló választja el a feleket",
      "person": false,
      "wikiHints": [
        "halo",
        "tenisz",
        "roplabda",
        "tollaslabda",
        "asztalitenisz",
        "strandroplabda",
        "padel"
      ],
      "enWikiHints": [
        "net sport",
        "tennis",
        "volleyball",
        "badminton"
      ],
      "tiers": {
        "1": "Tenisz|Röplabda|Tollaslabda|Asztalitenisz|Strandröplabda|Lábtenisz",
        "2": "Padel|Pickleball|Squash|Fűtenisz|Teremröplabda|Ülőröplabda",
        "3": "Sepak takraw|Strandtenisz|Speedminton|Crossminton|Kézisúly|Sárkánytenisz",
        "4": "Kerekesszékes tenisz|Kerekesszékes röplabda|Fussballtennis|Teqball|Headis|Vízitenisz",
        "5": "Hótenisz|Hóröplabda|Víziröplabda|Főnix-tenisz|Paddletenisz|Platform tenisz",
        "6": "Soft tenisz|Beachtenisz|Fistball|Jianzi|Kínai tollas|Bossaball",
        "7": "Wallyball|Ecua-volley|Newcomb ball|Hooverball|Shuttlecock|Real tennis"
      },
      "aliases": {
        "pingpong": "Asztalitenisz",
        "foci tenisz": "Lábtenisz",
        "tollas": "Tollaslabda",
        "strandropi": "Strandröplabda",
        "ropi": "Röplabda",
        "teqball": "Teqball"
      }
    },
    {
      "id": "krn_alt_allat_amelyik_csapatban_vagy_fal",
      "group": "altalanos",
      "topicTag": "animal",
      "style": "creative",
      "prompt": "Állat, amelyik csapatban vagy falkában él",
      "hint": "Pl. társas állat, ami nem egyedül, hanem csoportban vadászik vagy vándorol",
      "person": false,
      "wikiHints": [
        "falka",
        "csapat",
        "farkas",
        "oroszlan",
        "delfin",
        "elefant",
        "hangya"
      ],
      "enWikiHints": [
        "pack animal",
        "social animal",
        "wolf",
        "lion"
      ],
      "tiers": {
        "1": "Farkas|Oroszlán|Delfin|Elefánt|Hangya|Méh|Pingvin",
        "2": "Zebra|Gnú|Bölény|Hiéna|Vadkutya|Majom|Csimpánz",
        "3": "Szurikáta|Kardszárnyú delfin|Bárány|Kecske|Ló|Szarvas|Őz",
        "4": "Fóka|Rozmár|Sarki róka|Kutyafalkák|Flamingó|Darvak|Fecske",
        "5": "Denevér|Termesz|Darázs|Heringsereg|Szardínia|Tonhal|Farkaskutya",
        "6": "Pávián|Gorilla|Bonobó|Maki|Szarvasmarha|Jak|Teve",
        "7": "Láma|Alpaka|Vaddisznó|Bivaly|Víziló|Kék bálna|Sáska"
      },
      "aliases": {
        "farkas": "Farkas",
        "oroszlan": "Oroszlán",
        "delfin": "Delfin",
        "elefant": "Elefánt",
        "hangya": "Hangya",
        "meh": "Méh"
      }
    },
    {
      "id": "krn_alt_ismert_to_itthon_vagy_kulfoldon",
      "group": "altalanos",
      "topicTag": "geo_country",
      "style": "concrete",
      "prompt": "Ismert tó itthon vagy külföldön",
      "hint": "Pl. híres természetes vagy mesterséges tó Magyarországon vagy a világban",
      "person": false,
      "wikiHints": [
        "to",
        "balaton",
        "velencei to",
        "bajkal",
        "como",
        "garda",
        "viktoria to"
      ],
      "enWikiHints": [
        "famous lake",
        "lake baikal",
        "lake como",
        "great lakes"
      ],
      "tiers": {
        "1": "Balaton|Velencei-tó|Tisza-tó|Fertő-tó|Hévízi-tó|Loch Ness|Bajkál-tó",
        "2": "Garda-tó|Comói-tó|Genfi-tó|Boden-tó|Viktória-tó|Titicaca-tó|Holt-tenger",
        "3": "Bledi-tó|Plitvicei-tavak|Maggiore-tó|Felső-tó|Michigan-tó|Huron-tó|Erie-tó",
        "4": "Ontario-tó|Tanganyika-tó|Malawi-tó|Kaszpi-tenger|Aral-tó|Tahoe-tó|Louise-tó",
        "5": "Zürichi-tó|Chiemsee|Wolfgangsee|Wörthi-tó|Orfűi-tó|Szelidi-tó|Deseda-tó",
        "6": "Toba-tó|Vörös-tó|Szent Anna-tó|Gyilkos-tó|Bánki-tó|Tata Öreg-tó|Bohinji-tó",
        "7": "Hámori-tó|Csorba-tó|Poprádi-tó|Tengerszem|Morskie Oko|Salar de Uyuni|Crater Lake"
      },
      "aliases": {
        "balaton": "Balaton",
        "bajkal": "Bajkál-tó",
        "como": "Comói-tó",
        "garda": "Garda-tó",
        "bled": "Bledi-tó",
        "genfi to": "Genfi-tó"
      }
    },
    {
      "id": "krn_alt_tipikus_reggeli_etel_vagy_ital",
      "group": "altalanos",
      "topicTag": "food",
      "style": "creative",
      "prompt": "Tipikus reggeli étel vagy ital",
      "hint": "Pl. amit felkelés után eszel vagy iszol",
      "person": false,
      "wikiHints": [
        "reggeli",
        "rantotta",
        "kave",
        "piritos",
        "muzli",
        "kakaó",
        "szendvics"
      ],
      "enWikiHints": [
        "breakfast food",
        "morning drink",
        "coffee",
        "scrambled eggs"
      ],
      "tiers": {
        "1": "Rántotta|Kávé|Pirítós|Szendvics|Müzli|Kakaó|Tea",
        "2": "Bundáskenyér|Virsli|Tükörtojás|Croissant|Joghurt|Zabkása|Narancslé",
        "3": "Palacsinta|Omlett|Főtt tojás|Tejbegríz|Tejberizs|Kakaós csiga|Pogácsa",
        "4": "Vajas kenyér|Lekváros kenyér|Mézes kenyér|Májkrémes kenyér|Sonka|Sajt|Kefir",
        "5": "Smoothie|Gofris|Amerikai palacsinta|Granola|Avokádós pirítós|Bagel|Túrókrém",
        "6": "Kifli|Zsemle|Briós|Kalács|Kuglóf|Tej|Cappuccino",
        "7": "Latte|Eszpresszó|Zöld tea|Gyümölcssaláta|Chia puding|Lágy tojás|Túrós batyu"
      },
      "aliases": {
        "rantotta": "Rántotta",
        "kave": "Kávé",
        "piritos": "Pirítós",
        "bundaskenyer": "Bundáskenyér",
        "kakao": "Kakaó",
        "muzli": "Müzli"
      }
    },
    {
      "id": "krn_alt_shrek_szereplo",
      "group": "altalanos",
      "topicTag": "film",
      "style": "concrete",
      "prompt": "Shrek-szereplő",
      "hint": "Pl. ogre, beszélő állat vagy mesefigura a Shrek-filmekből",
      "person": false,
      "wikiHints": [
        "shrek",
        "szamar",
        "fiona",
        "csizmas kandur",
        "farquaad",
        "szereplo"
      ],
      "enWikiHints": [
        "shrek character",
        "donkey",
        "puss in boots",
        "fiona"
      ],
      "tiers": {
        "1": "Shrek|Szamár|Fiona|Csizmás, a kandúr|Lord Farquaad|Sárkány",
        "2": "Mézi|Pinokkió|Szőke herceg|Tündérkeresztanya|Harold király|Lillian királyné",
        "3": "Vak egerek|Három kismalac|Nagy gonosz farkas|Artúr|Rumpelstiltskin|Doris",
        "4": "Mabel|Gingy|Mongo|Robin Hood|Hófehérke|Csipkerózsika|Hamupipőke",
        "5": "Aranyhaj|Thelonious|Varázstükör|Kűküllő|Báró|Farkas|Király",
        "6": "Bátor|Bűbáj|Cukorfalat|Szörnyeteg|Püspök|Kapitány|Sárkányfiókák",
        "7": "Arthur Pendragon|Merlin|Pán Péter|Küklopsz|Hook kapitány|Békakirály|Fekete lovag"
      },
      "aliases": {
        "szamar": "Szamár",
        "fiona": "Fiona",
        "farquaad": "Lord Farquaad",
        "csizmas": "Csizmás, a kandúr",
        "mezi": "Mézi",
        "sarkany": "Sárkány"
      }
    },
    {
      "id": "krn_alt_edesvizi_hal",
      "group": "altalanos",
      "topicTag": "animal",
      "style": "concrete",
      "prompt": "Édesvízi hal",
      "hint": "Pl. olyan hal, ami folyóban vagy tóban él",
      "person": false,
      "wikiHints": [
        "edesvizi hal",
        "ponty",
        "harcsa",
        "csuka",
        "sullo",
        "pisztrang",
        "keszeg"
      ],
      "enWikiHints": [
        "freshwater fish",
        "carp",
        "catfish",
        "pike"
      ],
      "tiers": {
        "1": "Ponty|Harcsa|Csuka|Süllő|Pisztráng|Keszeg",
        "2": "Kárász|Busa|Amur|Márna|Sügér|Angolna|Lazac",
        "3": "Compó|Dévérkeszeg|Balin|Jászkeszeg|Paduc|Bodorka|Küsz",
        "4": "Veresszárnyú keszeg|Naphal|Törpeharcsa|Garda|Kőfúró csík|Vágó csík|Réti csík",
        "5": "Bucsó|Kősüllő|Viza|Tok|Kecsege|Sőreg|Pér",
        "6": "Piranha|Guppi|Aranyhal|Vitorláshal|Neonhal|Szivárványhal|Koi ponty",
        "7": "Bettahal|Diszkoszhal|Gurámi|Báró|Lótuszhal|Zebradánió|Sziámi harcoshal"
      },
      "aliases": {
        "ponty": "Ponty",
        "harcsa": "Harcsa",
        "csuka": "Csuka",
        "sullo": "Süllő",
        "pisztrang": "Pisztráng",
        "keszeg": "Keszeg"
      }
    },
    {
      "id": "krn_alt_star_wars_szereplo",
      "group": "altalanos",
      "topicTag": "film",
      "style": "concrete",
      "prompt": "Star Wars-szereplő",
      "hint": "Pl. jedi, sith, droid vagy csempész a Csillagok háborújából",
      "person": false,
      "wikiHints": [
        "star wars",
        "csillagok haboruja",
        "luke skywalker",
        "darth vader",
        "yoda",
        "han solo"
      ],
      "enWikiHints": [
        "star wars character",
        "darth vader",
        "yoda",
        "luke skywalker"
      ],
      "tiers": {
        "1": "Luke Skywalker|Darth Vader|Yoda|Han Solo|Leia hercegnő|R2-D2|C-3PO",
        "2": "Obi-Wan Kenobi|Chewbacca|Anakin Skywalker|Palpatine|Darth Maul|Boba Fett|Kylo Ren",
        "3": "Rey|Finn|Poe Dameron|BB-8|Ahsoka Tano|Mace Windu|Qui-Gon Jinn",
        "4": "Grogu|Mandalori|Padmé Amidala|Dooku gróf|Grievous tábornok|Lando Calrissian|Jabba",
        "5": "Darth Sidious|Jango Fett|Wedge Antilles|Grand Moff Tarkin|Admiral Ackbar|Mon Mothma|Cassian Andor",
        "6": "Jyn Erso|K-2SO|Bo-Katan|Sabine Wren|Ezra Bridger|Kanan Jarrus|Thrawn főadmirális",
        "7": "Plo Koon|Kit Fisto|Ki-Adi-Mundi|Asajj Ventress|Cad Bane|Hondo Ohnaka|Ponda Baba"
      },
      "aliases": {
        "vader": "Darth Vader",
        "luke": "Luke Skywalker",
        "han": "Han Solo",
        "leia": "Leia hercegnő",
        "obi wan": "Obi-Wan Kenobi",
        "mando": "Mandalori"
      }
    },
    {
      "id": "krn_alt_fejfedo_vagy_sapkafajta",
      "group": "altalanos",
      "topicTag": "clothes",
      "style": "concrete",
      "prompt": "Fejfedő vagy sapkafajta",
      "hint": "Pl. amit a fejeden hordasz hideg, nap vagy stílus miatt",
      "person": false,
      "wikiHints": [
        "fejfedo",
        "sapka",
        "kalap",
        "baseball sapka",
        "kotes sapka",
        "cilinder",
        "beret"
      ],
      "enWikiHints": [
        "headwear",
        "hat",
        "cap",
        "beanie"
      ],
      "tiers": {
        "1": "Baseballsapka|Kalap|Kötött sapka|Kucsma|Kapucni|Sisak|Korona",
        "2": "Svájcisapka|Baret|Szalmakalap|Cilinder|Keménykalap|Fedora|Usanka",
        "3": "Panamakalap|Sombrero|Turbán|Fez|Kipa|Kendő|Fejpánt",
        "4": "Bucket hat|Snapback|Trucker sapka|Pilot sapka|Búvársisak|Biciklis sisak|Sí-sisak",
        "5": "Bőrsapka|Tűzoltósisak|Rendőrsapka|Katonai sisak|Szakácssapka|Orvosi sapka|Szalag",
        "6": "Diadém|Tiara|Fátyol|Búb|Párta|Csákó|Gárdakucsma",
        "7": "Bowler|Trilby|Boater|Cloche|Deerstalker|Pork pie|Shako"
      },
      "aliases": {
        "baseball sapka": "Baseballsapka",
        "beanie": "Kötött sapka",
        "barett": "Baret",
        "szalmakalap": "Szalmakalap",
        "cilinder": "Cilinder",
        "sisak": "Sisak"
      }
    },
    {
      "id": "krn_alt_dolog_ami_elolvad_ha_kint_hagyod",
      "group": "altalanos",
      "topicTag": "nature",
      "style": "creative",
      "prompt": "Dolog, ami elolvad, ha kint hagyod a napon",
      "hint": "Pl. olyan étel, anyag vagy tárgy, ami melegben folyékonnyá válik",
      "person": false,
      "wikiHints": [
        "elolvad",
        "nap",
        "fagylalt",
        "jeg",
        "csokolade",
        "vaj",
        "gyertya"
      ],
      "enWikiHints": [
        "melts in the sun",
        "ice cream",
        "chocolate",
        "wax"
      ],
      "tiers": {
        "1": "Fagylalt|Jég|Csokoládé|Vaj|Hó|Gyertya|Jégkrém",
        "2": "Hóember|Margarin|Zsír|Gumicukor|Sajt|Karamell|Méhviasz",
        "3": "Műanyag|Cukormáz|Nutella|Kakaóvaj|Szájfény|Rúzs|Viasz",
        "4": "Krémsajt|Mascarpone|Tejszínhab|Túlolvadt aszfalt|Kátrány|Rágógumi|Cukorka",
        "5": "Zselatin|Kókuszzsír|Sheavaj|Szentjánoskenyér|Lanolin|Pálmaolaj|Sertészsír",
        "6": "Libazsír|Kacsazsír|Paraffin|Szurok|Faggyú|Méhsejt|Vízfesték",
        "7": "Pillecukor|Csokoládéöntet|Olvadós cukor|Nyalóka|Gesztenyemassza|Mogyoróvaj|Karamellás cukor"
      },
      "aliases": {
        "fagyi": "Fagylalt",
        "csoki": "Csokoládé",
        "jeg": "Jég",
        "ho": "Hó",
        "gyertya": "Gyertya",
        "vaj": "Vaj"
      }
    },
    {
      "id": "krn_alt_targy_ami_vilagit_de_nem_lampa",
      "group": "altalanos",
      "topicTag": "home",
      "style": "creative",
      "prompt": "Tárgy, ami világít, de nem lámpa",
      "hint": "Pl. olyan eszköz vagy tárgy, ami fényt ad, mégsem nevezik lámpának",
      "person": false,
      "wikiHints": [
        "vilagit",
        "gyertya",
        "telefon",
        "teve",
        "monitor",
        "zseblampa",
        "csillagszoro"
      ],
      "enWikiHints": [
        "light source",
        "candle",
        "flashlight",
        "screen"
      ],
      "tiers": {
        "1": "Gyertya|Telefon|Tévé|Monitor|Fáklya|Csillagszóró|Mécses",
        "2": "Tablet|Laptop|Okosóra|Vaku|Neonreklám|LED-szalag|Lámpás",
        "3": "Projektor|Lézerpointer|Világítótorony|Közlekedési lámpa|Jelzőfény|Gyufa|Öngyújtó",
        "4": "Műszerfal|Billentyűzet|Játékkonzol|Hűtőszekrény|Sütő|Mikrohullámú sütő|Óra",
        "5": "Világító kulcstartó|Láthatósági mellény|Priusz|Macskaszem|Fényvisszaverő|Fényrúd|Szentjánosbogár",
        "6": "Tábortűz|Kandalló|Gáztűzhely|Főzőlap|Búváróra|Karácsonyfaégő|Lampion",
        "7": "Plazmagömb|Optikai szál|Kijelző|Kameravaku|GPS|Töltőjelző|Standby LED"
      },
      "aliases": {
        "gyertya": "Gyertya",
        "mobil": "Telefon",
        "tv": "Tévé",
        "monitor": "Monitor",
        "faklya": "Fáklya",
        "csillagszoro": "Csillagszóró"
      }
    },
    {
      "id": "krn_alt_dolog_amihez_elem_vagy_tolto_kel",
      "group": "altalanos",
      "topicTag": "tech",
      "style": "creative",
      "prompt": "Dolog, amihez elem vagy töltő kell",
      "hint": "Pl. olyan hordozható eszköz, ami energiát tárol és újratölthető",
      "person": false,
      "wikiHints": [
        "elem",
        "tolto",
        "telefon",
        "taviranyito",
        "laptop",
        "zseblampa",
        "okosora"
      ],
      "enWikiHints": [
        "battery powered",
        "charger",
        "smartphone",
        "laptop"
      ],
      "tiers": {
        "1": "Telefon|Távirányító|Laptop|Okosóra|Zseblámpa|Fülhallgató|Játékkonzol",
        "2": "Tablet|Egér|Billentyűzet|Elektromos fogkefe|Borotva|Fényképezőgép|Karóra",
        "3": "Falióra|Ébresztőóra|Mérleg|Powerbank|Bluetooth hangszóró|Roller|Autó",
        "4": "Drón|E-book olvasó|Játék|Távirányítós autó|Lázmérő|Vérnyomásmérő|Hajnyíró",
        "5": "Akkus fúró|Akkus csavarozó|Robotporszívó|Kéziporszívó|Ventilátor|Fejhallgató|Dictafon",
        "6": "Számológép|Lézerpointer|Biciklilámpa|Fejlámpa|Rádió|Walkie-talkie|Babamonitor",
        "7": "Autókulcs|Füstérzékelő|Hallókészülék|Pacemaker|GPS|Okosgyűrű|Elektronikus cigaretta"
      },
      "aliases": {
        "mobil": "Telefon",
        "taviranyito": "Távirányító",
        "laptop": "Laptop",
        "okosora": "Okosóra",
        "zseblampa": "Zseblámpa",
        "fogkefe": "Elektromos fogkefe"
      }
    },
    {
      "id": "krn_alt_hang_amit_reggel_hallasz_ha_kiny",
      "group": "altalanos",
      "topicTag": "nature",
      "style": "creative",
      "prompt": "Hang, amit reggel hallasz, ha kinyitod az ablakot",
      "hint": "Pl. természeti vagy városi zaj, amivel a nap indul",
      "person": false,
      "wikiHints": [
        "hang",
        "reggel",
        "madarcsicserges",
        "forgalom",
        "szel",
        "kukaskocsi",
        "harang"
      ],
      "enWikiHints": [
        "morning sound",
        "birdsong",
        "traffic",
        "wind"
      ],
      "tiers": {
        "1": "Madárcsicsergés|Autók|Busz|Szélzúgás|Kutyaugatás|Harangszó|Kukásautó",
        "2": "Villamos|Vonat|Repülő|Emberek beszélgetése|Lépések|Kakas kukorékolása|Eső kopogása",
        "3": "Fűnyíró|Építkezés|Fúró|Kalapács|Kürt|Sziréna|Ajtócsapódás",
        "4": "Levélzörgés|Víz csobogása|Tücsökciripelés|Galambok búgása|Varjak károgása|Szomszéd|Gyerekzsivaj",
        "5": "Seprés|Kávéfőző|Rádió|Zene|Kerékpárcsengő|Motorzúgás|Duda",
        "6": "Trolibusz|Mentőautó|Rendőrautó|Tűzoltóautó|Gőzmozdony|Kürtölés|Ablakcsukás",
        "7": "Macskanyávogás|Báránybégetés|Tehénbőgés|Traktor|Láncfűrész|Szemétszedő|Postás"
      },
      "aliases": {
        "madarak": "Madárcsicsergés",
        "forgalom": "Autók",
        "szel": "Szélzúgás",
        "kutya": "Kutyaugatás",
        "harang": "Harangszó",
        "kukaskocsi": "Kukásautó"
      }
    },
    {
      "id": "krn_alt_dolog_ami_konnyen_osszegabalyodi",
      "group": "altalanos",
      "topicTag": "home",
      "style": "creative",
      "prompt": "Dolog, ami könnyen összegabalyodik",
      "hint": "Pl. hosszú, vékony vagy rugalmas tárgy, amire csomó kerül a táskában vagy fiókban",
      "person": false,
      "wikiHints": [
        "osszegabalyodik",
        "fulhallgato",
        "kabel",
        "haj",
        "nyaklanc",
        "fonal",
        "cerna"
      ],
      "enWikiHints": [
        "tangled",
        "earphones",
        "cable",
        "hair"
      ],
      "tiers": {
        "1": "Fülhallgató|Haj|Nyaklánc|Töltőkábel|Fonal|Cérna|Kötél",
        "2": "Karácsonyfaégő|Karkötő|Hosszabbító|Zsinór|Cipőfűző|Madzag|Szalag",
        "3": "Póráz|Horgászzsinór|Locsolócső|Drót|Huzal|Sál|Harisnya",
        "4": "Kötözőzsineg|Gumi|Lánc|Fülbevaló|Függöny|Füzetspirál|Ág",
        "5": "Kúszónövény|Borostyán|Hínár|Fű|Gyökér|Műszál|Vatta",
        "6": "Szálas tészta|Spagetti|Sajt|Rágógumi|Selyem|Öv|Selyemfonal",
        "7": "Sálak|Zoknik|Kábelköteg|Telefonzsinór|Mikrofonkábel|Gitárkábel|Számítógépkábel"
      },
      "aliases": {
        "fules": "Fülhallgató",
        "haj": "Haj",
        "nyaklanc": "Nyaklánc",
        "kabel": "Töltőkábel",
        "fonal": "Fonal",
        "cerna": "Cérna"
      }
    }
  );
})(typeof window !== 'undefined' ? window : globalThis);
