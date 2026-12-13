# Meddig, tesó?

Magyar nyelvű napi és gyakorló szókincs- és műveltségi utazós játék Záhonytól Sopronig (1200 km). A cél, hogy 8 forduló alatt minél ritkább, mégis helyes válaszokkal minél messzebbre juss az országon át.

## Hogyan működik?

- **80 kategória, 4 témakör**: *Magyarország*, *Általános*, *Játékos* és *Kvíz*, napi forgással és külön Wikipédia-témákkal.
- **5 + 25 mp időzítő**: az 5 másodperces olvasási előidőben már beküldhetsz választ (`×1,3`), majd 25 másodperc aktív idő következik (`×1,15` -> `×1,0` -> `×0,9`).
- **Nehezített körök**: egyes fordulók extra megkötéssel indulnak (kezdőbetű, minimális szóhossz vagy tiltólista).
- **7 járműszint (+ Dugó)**:
  - `0 km` — Dugó az M0-son / MÁV felsővezeték-szakadás / Útépítés az M7-esen
  - `12 km` — Gyalog
  - `30 km` — MOL Bubi
  - `54 km` — MÁV
  - `84 km` — Ikarus / Volánbusz
  - `120 km` — Villogó fehér furgon
  - `150 km` — Wizz Air
  - `220 km` — Orbán magángépe
- **Élő Wikipédia-ellenőrzés**: ha egy válasz nincs a helyi szótárban, a játék élőben lekérdezi a magyar (majd szükség esetén az angol) Wikipédiát, és a havi nézettség alapján sorolja be a ritkaságát. Offline állapotban lokálisan fut tovább.
- **Extrák**: 15 megállós interaktív SVG térkép, saját helyi szótár, archívum, statisztikák, világos/sötét mód, hangeffektek és telepíthető PWA.

## Helyi futtatás és ellenőrzés

A projekt tiszta statikus HTML/CSS/JS, nem igényel `npm install`-t vagy build szervert:

```bash
node verify.mjs
node build-single.mjs
node scripts/generate-daily.mjs
python3 -m http.server 8000
```

## Közzététel

A `.github/workflows/daily-and-deploy.yml` minden `main` push után és éjjelente automatikusan frissíti a `daily-questions.json` fájlt, futtatja a `verify.mjs` ellenőrzést, és közzéteszi az oldalt GitHub Pages-en. Előre konfigurált beállítások a `vercel.json` és `netlify.toml` fájlokban is találhatók.
