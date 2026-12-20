# Meddig, tesó?

Magyar nyelvű napi és gyakorló szókincs- és műveltségi utazós játék Záhonytól Sopronig (1200 km). A cél, hogy 8 forduló alatt minél ritkább, mégis helyes válaszokkal minél messzebbre juss az országon át.

## Főbb jellemzők

- **168 statikus kategória + 56 dinamikus Wikipédia-téma**: 4 témakör (*Magyarország*, *Általános*, *Játékos*, *Kvíz*), garantált 20 napos ismétlődésmentes napi rotációval, altéma-szűréssel és gyakorló mód ring-bufferrel.
- **Okos magyar válaszelfogadás**: ékezet-, elgépelés-, egybeírás/különírás-, római/arab szám- és magyar utótag-tűrés, plusz élő Wikipédia + Wikidata hibrid validáció.
- **5 + 25 mp időzítő**: az 5 másodperces olvasási előidőben már beküldhetsz választ (`×1,3`), majd 25 másodperc aktív idő következik (`×1,15` -> `×1,0` -> `×0,9`).
- **7 járműszint (+ Dugó)**:
  - `0 km` — Dugó az M0-son / Felsővezeték-szakadás / Terelés az M7-esen
  - `12 km` — Gyalog
  - `30 km` — Városi bringa
  - `54 km` — Személyvonat
  - `84 km` — Távolsági busz
  - `120 km` — Villogó fehér furgon
  - `150 km` — Fapados repülő
  - `220 km` — VIP magánjet
- **Interaktív 3D Magyarország térkép**: 100% offline HTML5 Canvas 3D domborzati térkép, 15 állomással, görgetésmentes nézettel, világos/sötét móddal és hangeffektekkel.
- **Egységes időzóna**: a napi sorszám, a dátum és a visszaszámláló kliensen és szerveren is `Europe/Budapest` szerint működik.
- **Adatvédelem és jogi megfelelés**: 0 cookie, 0 tracker, EU-s Cloudflare D1 közösségi ritkaság, EU-s Wikimedia proxy, egy kattintással kikapcsolható offline mód és CC BY-SA 4.0 / CC0 attribúció (részletek: `PRIVACY.md`, `LICENSE`).

## Helyi futtatás és ellenőrzés

A frontend tiszta HTML/CSS/JS, **runtime npm-függőségek nélkül** (a `package.json` csak a CI és a helyi dry-run számára rögzíti a `wrangler` fejlesztői eszközt). Helyi fejlesztéskor `/api/*` végpontok nélkül is 100%-ban működik: a kliens automatikusan helyi/közvetlen módra vált.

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

Minden nap hivatalos rejtvénye egyetlen, véglegesített, statikus JSON-fájlban készül (`days/<dayNum>.json`). A fájl egyszer jön létre a meglévő `engine.js` logikájával, utána soha nem módosul.

- **`days/<dayNum>.json` mezői**:
  - `schemaVersion` (`1`), `dayNum`, `date` (Budapest `YYYY-MM-DD`), `dateLabel` (`YYYY. MM. DD.`), `featuredNote`.
  - `categories` (8 végleges sorrendű kategória): `id`, `group`, `topicTag`, `prompt`, `hint`, `person`, `basic`, `harder`, `hard`, `isWikiTopic`, `constraint`, opcionális `externalNote`/`wikiHints`/`enWikiHints`, véglegesen beolvasztott `tiers` (`"1".."7"`), `aliases`, és előre kiszámolt `canonicalKeys` (`{ "norm:...": tier }`, későbbi szerveroldali ellenőrzéshez).
  - `gems` (8 gyöngyszem: `prompt`, `answer`, `tier`).
  - `contentHash`: `sha256:` kezdetű hash a fájl többi tartalmáról.
- **`days/index.json`**: az elérhető napok rendezett listája (`schemaVersion`, `latestDayNum`, `count`, `days: [{ dayNum, date, contentHash }]`).
- **Előregenerálás és változatlanság**: a `scripts/generate-daily.mjs` a `scripts/generate-days.mjs`-szel mindig a következő 14 nap fájljait is előállítja a meglévő `days/*.json` előzményeiből. A változatlansági szabály a `dayNum <= ma + 1` (Budapest) napokra kötelező: ezeket a fájlokat semmilyen módon nem szabad módosítani vagy törölni, és a CI `--check-immutability` ellenőrzése ilyenkor elbukik. A még el nem érkezett jövőbeli napok (`dayNum > ma + 1`) kizárólag a kifejezett `--regenerate-future` kapcsolóval generálhatók újra (pl. `node scripts/generate-daily.mjs --regenerate-future`), miközben a 20 napos ismétlésmentesség továbbra is a változatlan napokból van seedelve.
- **Kliens fallback**: a játék és az archívum elsőként a `./days/<dayNum>.json` fájlt tölti be. Offline módban, helyi fájlok nélküli futtatáskor vagy az egyfájlos `build-single.mjs` csomagban helyi fallbackre vált, „Nem hivatalos” jelzést mutat, és nem küld közösségi ritkasági adatot (`/api/rarity/submit-batch`). A gyakorló mód továbbra is a `data-*.js` fájlokból dolgozik.

## Közzététel Cloudflare Workersre (Free csomag + EU D1)

A játék egyetlen hoszton fut: **Cloudflare Workers + Static Assets + EU-jurisdikciójú D1 adatbázis**, a Workers Free csomag keretein belül.

1. Hozd létre az EU-jurisdikciójú D1 adatbázist:
   ```bash
   npx wrangler d1 create meddig-teso-eu --jurisdiction=eu
   ```
2. Másold be a kapott `database_id` értéket a `wrangler.jsonc` fájlba a `REPLACE_WITH_EU_D1_ID` helyőrző helyére (a `database_id` nem titok).
3. Futtasd a séma-migrációt és az első telepítést kézzel (vagy a GitHub Actions munkafolyamattal):
   ```bash
   npx wrangler d1 migrations apply meddig-teso-eu --remote
   node scripts/build-cf.mjs
   npx wrangler deploy
   ```
4. **Automatikus CI/CD (`.github/workflows/daily-and-deploy.yml`)**:
   - A munkafolyamat napi cronnál (`23:05 UTC`), `main` pushnál és kézi `workflow_dispatch`-re is lefut.
   - Sorrend: `generate-daily.mjs` -> `verify.mjs` -> `daily-questions.json` commit -> `build-cf.mjs` -> `d1 migrations apply meddig-teso-eu --remote` -> `wrangler deploy`.
   - Állítsd be a következő két GitHub Actions secretet a repository beállításaiban (*Settings -> Secrets and variables -> Actions*):
     - `CLOUDFLARE_API_TOKEN`
     - `CLOUDFLARE_ACCOUNT_ID`
5. **Közösségi ritkaság, cache busting és Turnstile (3. fázis)**:
   - A `scripts/build-cf.mjs` tartalom-hash-elt fájlnevekkel (`dist/assets/<név>.<hash>.<ext>`) építi a `.js`/`.css` fájlokat (`immutable` cache), az `index.html` pedig `no-cache` fejléccel érkezik.
   - A kliens és a Worker egy közös `rarity-shared.js` modult használ a normalizáláshoz és a Bayes-féle ritkaság-számításhoz.
   - Játékosonként legfeljebb 2 Worker-kérés: induláskor `GET /api/rarity/snapshot?day=N` (60 mp Edge Cache), a napi játék végén egyetlen `POST /api/rarity/submit-batch` (Turnstile-lal védve, szerveroldalon a `days/<dayNum>.json` alapján ellenőrizve; az ismeretlen/Wikipédia kulcsok a nem nyilvános `pending_answers` táblába kerülnek). A régi `/api/rarity/submit` végpont `410 Gone` választ ad.
   - Hozz létre egy ingyenes Cloudflare Turnstile widgetet (*Managed* vagy *Invisible* mód, a `workers.dev` / egyedi domain hostnévvel), állítsd be a nyilvános Site Key-t (`TURNSTILE_SITE_KEY` / `window.MEDDIG_TURNSTILE_SITE_KEY` az `app.js`-ben), majd a titkos kulcsot Worker secretként:
     ```bash
     npx wrangler secret put TURNSTILE_SECRET_KEY
     ```
   - *(Kötelező a 4. fázishoz)* A `migrations/0003_history_and_final.sql` létrehozza a `category_history`, `category_history_totals` és `daily_final` táblákat. A napi `35 23 * * *` (UTC) Cron Trigger éjfél után (`00:35 CET` / `01:35 CEST`) idempotensen véglegesíti az előző nap eloszlását (`GET /api/rarity/final?day=N`, hosszú immutable cache-sel) és inkrementálisan frissíti a kategória-történeti priorokat.
   - Állítsd be a HMAC rate-limiting sótitkot is Worker secretként (a rate limit `60/60 mp` IP-hash-enként, a magyar mobil CGNAT és iskolai hálózatok miatt):
     ```bash
     npx wrangler secret put RATE_LIMIT_SALT
     ```
   - *(Opcionális)* A `migrations/0002_optimize_rarity.sql` eldobja a felesleges indexet, a `daily_answers` táblát `WITHOUT ROWID`-ra alakítja (a meglévő sorok megőrzésével), és létrehozza a `pending_answers` táblát.
   - *(Opcionális)* Szemantikus AI-válaszellenőrzés (`/api/validate`, Edge Cache-sel) engedélyezéséhez add hozzá a `wrangler.jsonc`-hez az `"ai": { "binding": "AI" }` blokkot. Enélkül is 100%-ban működik a helyi szótár + Wikipédia + Wikidata validáció.
6. **Letisztult felület, gyors betöltés és keret-fallback (5. fázis)**:
   - A felső sáv asztali nézetben 5 gombra egyszerűsödött (*Archívum*, *Statisztika*, *Szabályok*, *Hang*, *Beállítások*). A *Saját szótáram*, a *Sötét mód*, az *Élő Wikipédia kapcsoló* és az *Adatvédelem / Impresszum* egy egységes *Beállítások* ablakban érhető el.
   - A `scripts/build-cf.mjs` `esbuild`-del 3 minifikált, tartalom-hash-elt csomagot készít a `dist/assets/` alá: `styles.<hash>.css`, `app.<hash>.js` és a csak igény szerint betöltődő `practice-data.<hash>.js` (a 9 `data-*.js` fájl csak gyakorló módban vagy offline fallbacknél töltődik le, így a napi hivatalos játék indulásakor jóval kisebb a kezdeti letöltés). A gyökér `index.html` és a `build-single.mjs` változatlanul működik build lépés nélkül.
   - Ha a közösségi statisztika túlterhelt (`429`/`503`) vagy nem érhető el, a játék nem akad el: világos magyar jelzéssel becsült ritkaságra vált vissza, és helyben elmenti az eredményt.
