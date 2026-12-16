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
- **Adatvédelem és jogi megfelelés**: 0 cookie, 0 tracker, EU-s Cloudflare D1 közösségi ritkaság, EU-s Wikimedia proxy, egy kattintással kikapcsolható offline mód és CC BY-SA 4.0 / CC0 attribúció (részletek: `PRIVACY.md`, `LICENSE`).

## Helyi futtatás és ellenőrzés

A frontend tiszta HTML/CSS/JS, runtime npm-függőségek nélkül, backend nélkül is 100%-ban működik:

```bash
node scripts/generate-daily.mjs
node verify.mjs
node build-single.mjs
node scripts/build-cf.mjs
python3 -m http.server 8000
```

## Közzététel Cloudflare Workersre (EU D1)

1. Hozd létre az EU-jurisdikciójú D1 adatbázist:
   ```bash
   npx wrangler d1 create meddig-teso-eu --jurisdiction=eu
   ```
2. Másold be a kapott `database_id` értéket a `wrangler.jsonc` fájlba.
3. Futtasd a séma-migrációt:
   ```bash
   npx wrangler d1 migrations apply meddig-teso-eu --remote
   ```
4. Készítsd el a tiszta publikus `./dist` csomagot és telepítsd a Workert:
   ```bash
   node scripts/build-cf.mjs
   npx wrangler deploy
   ```
5. *(Opcionális)* Szemantikus AI-válaszellenőrzés (`/api/validate`, Edge Cache-sel) engedélyezéséhez add hozzá a `wrangler.jsonc`-hez az `"ai": { "binding": "AI" }` blokkot. Enélkül is 100%-ban működik a helyi szótár + Wikipédia + Wikidata validáció.

Statikus előnézetként GitHub Pages (`.github/workflows/daily-and-deploy.yml`), Netlify (`netlify.toml`) és Vercel (`vercel.json`) alatt is futtatható — a `/api/*` végpontok hiányakor a kliens automatikusan helyi/közvetlen módra vált.
