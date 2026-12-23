# Adatvédelmi tájékoztató, licenc és impresszum

Ez a tájékoztató a **Meddig, tesó?** webes játék adatkezelését, működését és felhasználási feltételeit írja le.

## 1. Impresszum

A *Meddig, tesó?* egy reklámmentes, nem kereskedelmi hobbi projekt és nyílt forráskódú játék. A fejlesztője és üzemeltetője `Player798xy` (`playerxy798@gmail.com`). A forráskód a https://github.com/Player798xy/meddig-teso címen érhető el, a tárhelyet és az adatbázist a Cloudflare, Inc. biztosítja EU Edge és EU D1 környezetben.

Ha a felületen megjelenik támogatói hivatkozás, az kizárólag önkéntes, ellenszolgáltatás nélküli hozzájárulás a projekt fenntartásához, külső követőkód és beágyazott widget nélkül.

## 2. Sütik és helyi tárolás

Az oldal nem használ sütiket (0 cookie), nem tartalmaz reklám- vagy közösségi követőkódot, és nem tölt be külső betűtípusokat (például Google Fonts) vagy harmadik féltől származó iframe-eket. A Cloudflare-en hosztolt webes verzió kizárólag a sütimentes, aggregált **Cloudflare Web Analytics** mérést használja az oldalmegtekintések és a betöltési teljesítmény követésére, sütik, személyes azonosítók és oldalak közötti követés nélkül (az offline egyfájlos verzió ezt nem tartalmazza).

Az ePrivacy irányelv 5. cikk (3) bekezdése alapján kizárólag a játék működéséhez szükséges helyi tárolót (`localStorage`) használja a böngészőben:

- `meddig_daily_history_v1`: napi játékállás és archívum
- `meddig_stats_v1`: helyi statisztikák
- `meddig_custom_dict_v1`: saját szótár
- `meddig_recent_practice_cats_v1`: gyakorló mód ismétlődés-elkerülő listája
- `meddig_daily_cache_v1`: napi kérdéscsomag gyorsítótára
- `meddig_theme_v1`, `meddig_muted_v1`, `meddig_wiki_enabled_v1`: téma-, hang- és online ellenőrzési beállítások

Ezek az adatok a böngészőben maradnak, nem továbbítódnak automatikusan szerverre, és a játékban a „Minden helyi adatom törlése” gombbal bármikor törölhetők.

## 3. Közösségi ritkaság, rate limiting és bot-ellenőrzés

Cloudflare Workers környezetben a hivatalos napi játék indulásakor a kliens egy gyorsítótárazott pillanatképet kér le (`/api/rarity/snapshot`), az utolsó forduló végén pedig egyetlen kötegelt kérésben (`/api/rarity/submit-batch`) küldi be az érvényes, nem saját szótáras válaszokat.

Az EU-s D1 adatbázis (`--jurisdiction=eu`) kizárólag anonim, aggregált számlálókat tárol: a nap sorszámát, a kategória azonosítóját, a kanonikus kulcsot, a darabszámot, az éjfél utáni véglegesített pillanatképet (`daily_final`) és az összesített kategória-előzményeket (`category_history`). Az előre nem szereplő (például Wikipédia-alapú) kulcsok egy külön, nem nyilvános ellenőrzési táblába (`pending_answers`) kerülnek, és nem jelennek meg a nyilvános statisztikában.

A visszaélések korlátozásához (rate limiting) az IP-címet kizárólag titkos sóval képzett HMAC-SHA-256 hash formájában, ideiglenesen kezeljük a memóriában. Sem az IP-címet, sem a hash-t, sem a User-Agent fejlécet, sem a Turnstile tokent nem mentjük adatbázisba és nem naplózzuk.

A kötegelt beküldést a hivatalos napi játék 8. fordulójának elején lustán betöltött Cloudflare Turnstile védi, amelyet a Cloudflare, Inc. adatfeldolgozóként üzemeltet. Saját sütit ez sem állít be.

## 4. Élő Wikipédia-, Wikidata- és AI-ellenőrzés

Cloudflare-en az élő Wikipédia- és Wikidata-lekérdezések szerveroldali EU-s proxyn (`/api/wiki-proxy`) mennek keresztül, a kliens IP-címének továbbítása nélkül. Statikus vagy helyi futtatásnál a kérések közvetlenül a Wikimedia API-k felé irányulnak.

Ha a helyi szótár és a Wikipédia sem talál egyezést, az opcionális `/api/validate` végpont szemantikus AI-ellenőrzést futtat (Gemini vagy Cloudflare Workers AI). Ez kizárólag a beküldött válaszszöveget és a kategória nevét küldi tovább, személyes adat vagy felhasználói azonosító nélkül.

A Beállításokban bármikor bekapcsolható a „Csak helyi szótár (100% offline)” mód, amely minden külső hálózati kérést letilt.

## 5. Felelősségkizárás

A játék ingyenes, nem kereskedelmi hobbi projekt, és „jelenlegi állapotában” (AS IS), mindenféle kifejezett vagy hallgatólagos garancia, szavatosság vagy rendelkezésre állási ígéret nélkül érhető el. A fejlesztő a jogszabályok által megengedett mértékig kizár minden felelősséget a játék használatából, elérhetetlenségéből, hibás működéséből vagy a helyi adatok elvesztéséből (például a böngésző `localStorage` törlődéséből) eredő károkért.

A kérdések, kategóriák, szótárak, ritkasági becslések, valamint a Wikipédiáról, Wikidatáról és AI-ból érkező találatok szórakoztatási célt szolgálnak; pontosságukért, teljességükért és az esetleges téves elfogadásokért vagy elutasításokért a fejlesztő nem vállal felelősséget.

A kiszolgálásban részt vevő harmadik felek (Cloudflare (Cloudflare Web Analytics, Turnstile), Wikimedia, illetve a felhasználó böngészője vagy internetszolgáltatója) által létrehozott technikai hálózati naplókért és azok adatkezelési gyakorlatáért a fejlesztő nem felel.

Tartalmi, jogi vagy adatvédelmi észrevételt a `playerxy798@gmail.com` címen lehet jelezni.

## 6. Licenc és forrásmegjelölés

A játék forráskódja MIT licenc alatt áll (lásd `LICENSE`). Enciklopédiai források: Wikipédia (CC BY-SA 4.0) és Wikidata (CC0).
