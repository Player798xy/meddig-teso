# Meddig, tesó?

Magyar nyelvű napi és gyakorló szókincs- és műveltségi játék Záhonytól Sopronig (1200 km). Nyolc forduló alatt kell minél ritkább, mégis helyes válaszokat adnod, hogy gyorsabb járművel juss el nyugat felé.

Élő játék: https://meddig-teso.meddigteso.workers.dev/

## Hogyan működik?

Minden nap új, nyolckategóriás rejtvény jelenik meg az `Europe/Budapest` időzóna szerint. A kérdések négy témakörből érkeznek (*Magyarország*, *Általános*, *Játékos*, *Kvíz*), összesen 665 aktív statikus kategóriával (a 4 fő adatfájlban + `data-boost.js`-ben) és élő Wikipédia/Wikidata/Wiktionary-alapú lexikonokkal. A napi sorsolás 20 napig nem ismétel kategóriát.

Körönként 5 másodperc előidőd van, amikor már írhatsz (`×1,3`), utána 25 másodperc aktív idő indul (`×1,15`, `×1,0`, majd `×0,9`). A rendszer tolerálja a hiányzó ékezeteket, a kisebb elgépeléseket, az egybeírást és a gyakori magyar toldalékokat. Ha egy válasz nincs a helyi szótárban, a játék a Wikipédián és a Wikidatán ellenőrzi (`/api/wiki-proxy`), opcionálisan pedig szemantikus AI-ellenőrzést is hív (`/api/validate`, Gemini vagy Cloudflare Workers AI). A saját válaszaidat a saját szótárba is felveheted.

A válasz ritkasága szabja meg, milyen járművel haladsz:

| Szint | Jármű | Távolság |
| --- | --- | --- |
| 0 | Dugó az M0-son / Felsővezeték-szakadás / Terelés az M7-esen | 0 km |
| 1 | Gyalog | 12 km |
| 2 | Városi bringa | 30 km |
| 3 | Személyvonat | 54 km |
| 4 | Távolsági busz | 84 km |
| 5 | Villogó fehér furgon | 120 km |
| 6 | Fapados repülő | 150 km |
| 7 | VIP magánjet | 220 km |

A térkép egy offline HTML5 Canvas 3D domborzati nézet 15 magyar állomással, világos és sötét témával, valamint kikapcsolható hangeffektekkel. Az oldal nem használ sütiket; a Cloudflare-verzió csak sütimentes, aggregált Cloudflare Web Analytics mérést használ. A részletek a [PRIVACY.md](PRIVACY.md) és a [LICENSE](LICENSE) fájlokban találhatók.

## Helyi futtatás és ellenőrzés

A frontend sima HTML, CSS és JavaScript, futási npm-függőségek nélkül. A `package.json` csak a buildhez és a Workers-telepítéshez szükséges `esbuild` és `wrangler` eszközöket tartalmazza. Ha helyben `/api/*` végpontok nélkül futtatod, a kliens automatikusan átvált helyi/közvetlen módra.

```bash
npm ci
node scripts/generate-daily.mjs
node verify.mjs
node build-single.mjs
node scripts/build-cf.mjs
npx wrangler deploy --dry-run
python3 -m http.server 8000
```

## Változtathatatlan napi fájlok (`days/`)

Minden nap hivatalos rejtvénye egyetlen statikus JSON-fájlban készül (`days/<dayNum>.json`). A fájlt az `engine.js` logikája állítja elő, és a dátum közeledtével már nem módosul.

Egy napi fájl ezeket tartalmazza: `schemaVersion` (`1`), `dayNum`, `date` (budapesti `YYYY-MM-DD`), `dateLabel`, `featuredNote`, a 8 véglegesített kategória (`id`, `group`, `topicTag`, `prompt`, `hint`, `person`, `isWikiTopic`, `tiers`, `aliases`, előre számolt `canonicalKeys`), a 8 `gems` gyöngyszem, valamint a `contentHash` (`sha256:`). A `days/index.json` az elérhető napok rendezett listája.

A `scripts/generate-daily.mjs` a `scripts/generate-days.mjs` segítségével a következő 14 nap fájljait is előre legyártja. A `dayNum <= ma + 1` (budapesti dátum) fájlokra szigorú változatlanság vonatkozik: a CI `--check-immutability` ellenőrzése hibával leáll, ha ezek közül bármelyik módosul vagy törlődik. A még távoli jövőbeli napok (`dayNum > ma + 1`) csak a `--regenerate-future` kapcsolóval gyárthatók újra.

A kliens először a `./days/<dayNum>.json` fájlt próbálja betölteni. Offline módban, hiányzó fájl esetén vagy az egyfájlos `build-single.mjs` csomagban helyi tartalékra vált, „Nem hivatalos” jelzést mutat, és nem küld közösségi ritkasági adatot. A gyakorló mód a 4+1 `data-*.js` fájlból és a 32 lusta CDN lexikon-csomagból (`lexicons/`) dolgozik.

## Közzététel Cloudflare Workersre

A játék Cloudflare Workers Free csomagon fut, statikus fájlokkal (`./dist`) és EU-jurisdikciójú D1 adatbázissal (`meddig-teso-eu`, séma a `migrations/0001..0005` fájlokban).

Alapvető lépések új környezet felhúzásakor:

1. Hozd létre az EU D1 adatbázist: `npx wrangler d1 create meddig-teso-eu --jurisdiction=eu`, és add meg a kapott `database_id` értéket a `wrangler.jsonc` fájlban.
2. Futtasd a migrációkat, építsd le a `dist/` mappát, majd telepíts:
   ```bash
   npx wrangler d1 migrations apply meddig-teso-eu --remote
   node scripts/build-cf.mjs
   npx wrangler deploy
   ```
3. Állítsd be a Worker secreteket:
   ```bash
   npx wrangler secret put TURNSTILE_SECRET_KEY
   npx wrangler secret put RATE_LIMIT_SALT
   ```
   A `GEMINI_API_KEY` opcionális; nélküle is fut a helyi szótár, a Wikipédia/Wikidata ellenőrzés, valamint a `wrangler.jsonc`-ben bekötött `AI` binding (Cloudflare Workers AI).
4. Ha saját Turnstile widgetet használsz, a nyilvános Site Key-t a `window.MEDDIG_TURNSTILE_SITE_KEY` változóban vagy az `app.js`-ben állítsd be.

A `.github/workflows/daily-and-deploy.yml` munkafolyamat napi cronra (`23:05 UTC`), `main` pushra és kézi indításra is lefut: legyártja a napi fájlokat, lefuttatja a `verify.mjs` ellenőrzéseit, commitolja a frissült napi JSON-okat, leépíti a `dist/` mappát, alkalmazza a D1 migrációkat és telepíti a Workert. A GitHub repository Settings -> Secrets and variables -> Actions alatt a `CLOUDFLARE_API_TOKEN` és a `CLOUDFLARE_ACCOUNT_ID` titkok szükségesek.

### Végpontok és csomagolás

Játékosonként a napi menet legfeljebb két közösségi kérést indít: induláskor `GET /api/rarity/snapshot?day=N` (60 másodperces Edge Cache, a kategória történeti priorjaival), a nyolcadik kör végén pedig egyetlen Turnstile-védett `POST /api/rarity/submit-batch`. A szerver a `days/<dayNum>.json` alapján ellenőrzi a kulcsokat; az ismeretlen vagy Wikipédia-alapú találatok a nem nyilvános `pending_answers` táblába kerülnek. A régi `/api/rarity/submit` végpont `410 Gone` választ ad.

A `35 23 * * *` (UTC) Cron Trigger éjfél után (`00:35 CET` / `01:35 CEST`) véglegesíti az előző nap eredményét (`GET /api/rarity/final?day=N`) és frissíti a `category_history` priorokat. A visszaélések ellen a rate limit (`60` kérés / `60` mp a beküldésnél, `20` / `60` mp az AI-ellenőrzésnél) sózott HMAC-SHA-256 IP-hash alapján fut a memóriában.

A `scripts/build-cf.mjs` három tartalom-hash-elt csomagot készít `esbuild`-del a `dist/assets/` alá (`styles.<hash>.css`, `app.<hash>.js`, valamint a csak gyakorló módban vagy tartalék esetében letöltődő `practice-data.<hash>.js`), bemásolja a 32 lusta gyakorló lexikon-csomagot (`dist/lexicons/`), és generál egy build-hash-elt Service Workert (`dist/sw.js`) a telepíthető mobil PWA-hoz és offline gyorsítótárazáshoz. A statikus JS/CSS fájlok és a lexikon-shardok `immutable`, az `index.html`, `sw.js` és `version.json` pedig `no-cache` fejlécet kapnak.

### Háromrétegű gyorsítótárazás és skálázhatóság

1. **Böngésző**: helyi szótár -> napi/gyakorló lexikon-csomag (`<1 ms`, 0 szerverhívás) -> tartós `localStorage` LRU Wikipédia-cache (`meddig_wiki_cache_v1`, max. 400 elem, 14 nap) -> Service Worker runtime cache.
2. **Cloudflare Edge Cache**: a `/api/validate` előbb az Edge Cache-t ellenőrzi (`EDGE-HIT`, 0 D1 olvasás), a D1 találatokat pedig visszaírja az Edge Cache-be (`D1-HIT`); a `/api/wiki-proxy` kanonizált URL-kulccsal 7 napig gyorsítótáraz.
3. **D1 és kötegelés**: a `submit-batch` egyetlen kötegelt `ai_verdict_cache` lekérdezéssel ellenőrzi az ismeretlen kulcsokat, nagy forgalomnál pedig a pufferelt szakaszokban újrahasznosítja a gyorsítótárazott snapshotot.

Ha a közösségi statisztika túlterhelt (`429` vagy `503`) vagy elérhetetlen, a kliens nem akad meg, hanem becsült ritkaságra vált és helyben elmenti az eredményt.
