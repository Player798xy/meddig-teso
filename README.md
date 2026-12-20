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
5. *(Opcionális)* Szemantikus AI-válaszellenőrzés (`/api/validate`, Edge Cache-sel) engedélyezéséhez add hozzá a `wrangler.jsonc`-hez az `"ai": { "binding": "AI" }` blokkot. Enélkül is 100%-ban működik a helyi szótár + Wikipédia + Wikidata validáció.
