# Adatvédelmi tájékoztató, Licenc és Impresszum — Meddig, tesó?

## 1. Impresszum (nem kereskedelmi hobbi projekt)

- **Projekt neve:** Meddig, tesó?
- **Jellege:** Reklámmentes, nem kereskedelmi célú szabadidős és nyílt forráskódú webes játék.
- **Üzemeltető / Fejlesztő:** Player798xy
- **Kapcsolat (e-mail):** playerxy798@gmail.com
- **Forráskód:** https://github.com/Player798xy/meddig-teso
- **Tárhelyszolgáltató:** Cloudflare, Inc. (EU Edge & EU D1 adatbázis).
- **Önkéntes támogatás:** Amennyiben a felületen megjelenik támogatói hivatkozás, az kizárólag önkéntes, ellenszolgáltatás nélküli hozzájárulás a hobbi projekt fenntartásához; nem minősül kereskedelmi szolgáltatásnak, és semmilyen külső követőkódot vagy beágyazott widgetet nem használ.

## 2. Sütimentes működés (GDPR és ePrivacy megfelelés)

- Az oldal **0 darab sütit (cookie)** és **0 darab analitikai, reklám- vagy közösségi követőkódot** használ.
- Nem tölt be külső betűtípusokat (Google Fonts), külső CDN szkripteket vagy harmadik féltől származó iframe-eket.
- Az ePrivacy irányelv 5. cikk (3) bekezdése alapján az alkalmazás kizárólag a játék működéséhez elengedhetetlen helyi tárolót (`localStorage`) használja a felhasználó saját eszközén:
  - napi játékállás és archívum (`meddig_daily_history_v1`),
  - helyi statisztikák (`meddig_stats_v1`),
  - saját szótár (`meddig_custom_dict_v1`),
  - gyakorló mód ismétlődés-elkerülő lista (`meddig_recent_practice_cats_v1`),
  - napi kérdéscsomag gyorsítótár (`meddig_daily_cache_v1`),
  - megjelenítési és hangbeállítások (`meddig_theme_v1`, `meddig_muted_v1`, `meddig_wiki_enabled_v1`).
- Ezek az adatok **soha nem hagyják el a felhasználó böngészőjét**, és a játékban található *„Minden helyi adatom törlése”* gombbal egy kattintással véglegesen törölhetők.

## 3. Közösségi ritkaságszámítás (EU D1 adatbázis), rate limiting és bot-ellenőrzés (Turnstile)

- Cloudflare Workers környezetben a napi hivatalos menet indulásakor a kliens egy gyorsítótárazott pillanatképet (`/api/rarity/snapshot`) kér le (amely a kategória történeti priorját is tartalmazza), és az utolsó forduló végén **egyetlen kötegelt kéréssel** (`/api/rarity/submit-batch`) küldi be az érvényes, nem saját szótáras válaszokat.
- Az adatbázis (`--jurisdiction=eu`) kizárólag anonim aggregált számlálókat tárol (nap sorszáma, kategória azonosítója, kanonikus kulcs, darabszám, véglegesített napi pillanatkép a `daily_final` táblában és összesített kategória-előzmények a `category_history` táblákban). Az előre nem szereplő (pl. Wikipédia-alapú) kulcsok külön, **nem nyilvános** ellenőrzési táblába (`pending_answers`) kerülnek, és nem jelennek meg a nyilvános statisztikában.
- **Visszaélés elleni védelem (rate limiting):** az IP-címet kizárólag a kérésszám ideiglenes korlátozásához, titkos sóval képzett HMAC-SHA-256 hash-ként, átmenetileg kezeljük a memóriában. **Az IP-címet, a hash-t, a User-Agentet, a felhasználói azonosítót és a Turnstile tokent sem az adatbázisba nem mentjük, sem a naplókban nem rögzítjük.**
- A kötegelt beküldést a napi hivatalos játék utolsó (8.) fordulójának elején lustán betöltött **Cloudflare Turnstile** védi, amelyet a **Cloudflare, Inc.** adatfeldolgozóként üzemeltet a visszaélések megelőzésére. Saját sütit nem használunk.

## 4. Élő Wikipédia- és Wikidata-ellenőrzés

- Cloudflare-en futtatva az élő Wikipédia- és Wikidata-lekérdezések szerveroldali, EU-s proxyn (`/api/wiki-proxy`) keresztül, kliens IP-cím továbbítása nélkül történnek, így a játékos IP-címe nem kerül át a Wikimedia szervereire.
- Statikus/helyi módban a lekérdezések közvetlenül a Wikimedia API-k felé mennek. A Beállításokban bármikor átkapcsolható a **„Csak helyi szótár (100% offline)”** mód, amely teljes mértékben letiltja a külső hálózati kéréseket.

## 5. Felelősségkizárás

- **Saját felelősségre történő használat („jelenlegi állapotában” / AS IS):** A játék ingyenes, nem kereskedelmi hobbi projekt, amely „jelenlegi állapotában” (AS IS), mindenféle kifejezett vagy hallgatólagos garancia, szavatosság vagy rendelkezésre állási ígéret nélkül érhető el. A fejlesztő a vonatkozó jogszabályok által megengedett legteljesebb mértékben kizár minden felelősséget a játék használatából, elérhetetlenségéből, hibás működéséből vagy helyi adatvesztéséből (pl. böngésző `localStorage` törlődése) eredő bármilyen közvetlen vagy közvetett kárért.
- **Tartalmi és adatbázis-hibák:** A kérdések, kategóriák, szótárak, válaszértékelések, ritkasági becslések, valamint a Wikipédiáról és Wikidatáról automatikusan lekért adatok kizárólag szórakoztatási célt szolgálnak; pontosságukért, teljességükért, naprakészségükért, illetve az esetleges elírásokért, hibás/téves találatokért, elfogadott vagy elutasított válaszokért a fejlesztő semmilyen felelősséget nem vállal.
- **Harmadik felek infrastruktúrája, technikai naplók és analitika:** A fejlesztő saját maga nem futtat sütiket és nem gyűjt személyes analitikai adatokat; az oldal kiszolgálásában vagy lekérdezéseiben részt vevő harmadik felek (pl. tárhelyszolgáltató és bot-ellenőrzés — Cloudflare / Turnstile —, tartalomszolgáltatók — Wikimedia / Wikipédia / Wikidata —, illetve a felhasználó böngészője vagy internetszolgáltatója) által automatikusan mentett technikai hálózati naplókért, statisztikákért, analitikai adatokért vagy azok adatkezelési gyakorlatáért a fejlesztő nem vállal felelősséget.
- **Hibajelzés és eltávolítási kérés:** Tartalmi, jogi vagy adatvédelmi észrevétel esetén írj a `playerxy798@gmail.com` e-mail-címre.

## 6. Licenc és forrásmegjelölés

- A játék forráskódja **MIT** licenc alatt áll (lásd `LICENSE`).
- Forrás: **Wikipédia (CC BY-SA 4.0)** · **Wikidata (CC0)**.
