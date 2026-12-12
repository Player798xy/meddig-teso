# Meddig, tesó? — Záhony → Sopron (1200 km)

Magyar nyelvű, napi és gyakorló szókincs- és műveltségi utazós játék. A cél, hogy 8 forduló alatt minél különlegesebb, ritkább (de helyes!) válaszokkal eljuss Záhonytól (0 km) egészen Sopronig (1200 km) — vagy akár az Alpokig és azon is túl.

---

## Játék ismertetése

- **64 kategória, 4 csoportban** (*Magyarország*, *Általános*, *Játékos*, *Kvíz* — csoportonként 16 kategória, 8 napos ismétlésmentes napi forgással).
- **7 járműszint (+ Dugó)**:
  - `0 km` — Dugó az M0-son / MÁV felsővezeték-szakadás / Útépítés az M7-esen
  - `12 km` — Gyalog 🚶
  - `30 km` — MOL Bubi 🚲
  - `54 km` — MÁV 🚆
  - `84 km` — Ikarus / Volánbusz 🚌
  - `120 km` — Villogó fehér furgon 🚐
  - `150 km` — Wizz Air ✈️
  - `220 km` — Orbán magángépe 🛩️
- **Dokle-ritmusú időzítő**: az első **5 másodperc** olvasási előidőben a bevitel már aktív és **×1,3** villámgyors szorzót ér, majd **25 másodperc** aktív válaszadási idő következik (`×1,15` → `×1,0` → `×0,9`).
- **Nehezített körök (`🔥 Nehezített`)**: a napi járatban 3 kör (a gyakorlóban Normál módban 2, Nehéz módban 5 kör) extra megkötéssel indul (kezdőbetű, minimális szóhossz vagy Tier 1 tiltólista).
- **15 magyarországi megálló + interaktív SVG térkép**, ékezet- és elgépelés-tűrés, saját helyi szótár, napi archívum, statisztikák, WebAudio hangok, világos/sötét téma és telepíthető PWA (`manifest.webmanifest`).

---

## Élő Wikipédia API

Ha a játékos olyan választ ad meg, amely nem szerepel a beépített adatbázisban vagy a saját helyi szótárában, a játék — ha a fejlécben a `📚` gomb be van kapcsolva — élőben lekérdezi a magyar Wikipédiát:

1. Keresés és kategória/bevezető ellenőrzés a `https://hu.wikipedia.org/w/api.php` végponton (`WIKI_CATEGORY_HINTS` mind a 64 kategóriára).
2. Az aktív körök nehezítéseinek (`startsWith`, `minLength`, `exclude`) szigorú ellenőrzése a Wikipédia-találatra is.
3. A ritkaság meghatározása a `https://wikimedia.org/api/rest_v1/metrics/pageviews/` havi nézettségi adatai alapján (15 000+ nézettség → 1. szint ... <150 nézettség → 7. szint, *Orbán magángépe*!).
4. A hálózati hívás idejére az időzítő megáll, majd folytatódik. Offline állapotban vagy kikapcsolt `📚` módnál a játék teljesen hálózati kérés nélkül, 100%-osan lokálisan működik tovább.

---

## Napi generáló script (`scripts/generate-daily.mjs`)

A `scripts/generate-daily.mjs` külső `npm` csomagok nélkül (tiszta Node.js 22 ESM) frissíti a `daily-questions.json` fájlt:

- Udvarias `User-Agent: MeddigTesoBot/1.0 (https://github.com/meddig-teso)` fejléccel lekérdezi a magyar Wikipédia kategóriáinak szócikkeit (`action=query&list=categorymembers`).
- Feltölti a `wikiPools` listákat (pl. `hu_varos`, `hu_folyo_to`, `hu_iro`, `hu_szinesz`, `alt_eu_fovaros`, `kviz_kemia`, `jat_nemzeti_park`, `kviz_csata`), majd determinisztikusan előkészíti a következő **14 nap** ütemezési metaadatait (`days`).
- Offline környezetben vagy hálózati hiba esetén automatikusan elkapja a hibát, és érvényes tartalék JSON-t ír ki, így sosem törik el CI-ben sem.

### Hasznos parancsok helyben

```bash
# 1. Napi Wikipédia-kérdéscsomag frissítése
node scripts/generate-daily.mjs

# 2. Teljes ellenőrző tesztcsomag futtatása (64 kategória, motor, térkép, Wikipédia-kulcsszavak)
node verify.mjs

# 3. Önálló, egyfájlos HTML bundle készítése (meddig-teso-bundle.html)
node build-single.mjs
```

---

## Deploy lépések (3 parancsban)

A projekt 100% statikus (HTML/CSS/JS + `daily-questions.json`), nem igényel build szervert vagy `npm install`-t.

### 1. GitHub Pages (napi automatikus frissítéssel)

A `.github/workflows/daily-and-deploy.yml` minden `main` pushnál és minden éjjel **00:05 CET** időpontban (`cron: '5 23 * * *'`) frissíti a `daily-questions.json`-t, lefuttatja a `verify.mjs`-t, majd közzéteszi az oldalt (Repository *Settings → Pages → Source: GitHub Actions* beállítás után):

```bash
git init && git branch -M main
git add . && git commit -m "feat: Meddig, tesó? v2"
git remote add origin <REPO_URL> && git push -u origin main
```

### 2. Vercel (előre konfigurált `vercel.json`)

A `vercel.json` beállítja a statikus biztonsági fejléceket, az assetek gyorsítótárazását és a `daily-questions.json` azonnali frissítését (`no-cache`):

```bash
npm i -g vercel
vercel login
vercel --prod
```

### 3. Netlify (előre konfigurált `netlify.toml`)

A `netlify.toml` a gyökérkönyvtárat (`publish = "."`) és a `daily-questions.json` cache-mentességét kezeli:

```bash
npm i -g netlify-cli
netlify login
netlify deploy --prod --dir=.
```
