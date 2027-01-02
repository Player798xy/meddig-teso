import { execFileSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import esbuild from 'esbuild';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');

const STATIC_ROOT_FILES = [
  'manifest.webmanifest',
  'daily-questions.json',
  'data-learned.json'
];

const PRACTICE_DATA_JS_FILES = [
  'data-magyarorszag.js',
  'data-altalanos.js',
  'data-jatekos.js',
  'data-kviz.js',
  'data-boost.js'
];

const CORE_JS_FILES = [
  'icons.js',
  'map-svg.js',
  'map-3d.js',
  'audio.js',
  'rarity-shared.js',
  'engine.js',
  'wiki-api.js',
  'app.js'
];

const ALL_SOURCE_SCRIPT_FILES = [...PRACTICE_DATA_JS_FILES, ...CORE_JS_FILES];

const CF_WEB_ANALYTICS_SNIPPET =
  `<!-- Cloudflare Web Analytics --><script type='module' src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{"token": "b92eda59dbc14294b920e1b5ffff1a9a"}'></script><!-- End Cloudflare Web Analytics -->`;

const SITE_ORIGIN = 'https://meddig-teso.meddigteso.workers.dev';
const SITE_URL = `${SITE_ORIGIN}/`;
const PUBLIC_SEO_FILES = [
  'robots.txt',
  'google16c3c4d5b70c79b1.html',
  'favicon.svg',
  'favicon.png',
  'favicon.ico',
  'icon-192.png',
  'icon-512.png',
  'icon-maskable-512.png',
  'og-card.png'
];
const CF_FAVICON_LINKS = [
  '<link rel="icon" href="/favicon.ico" sizes="any">',
  '  <link rel="icon" type="image/svg+xml" href="/favicon.svg">',
  '  <link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png">',
  '  <link rel="apple-touch-icon" sizes="192x192" href="/icon-192.png">'
].join('\n');
const SEO_JSON_LD = JSON.stringify({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}#website`,
      name: 'Meddig, tesó?',
      alternateName: 'Meddig tesó',
      url: SITE_URL,
      inLanguage: 'hu'
    },
    {
      '@type': 'WebApplication',
      '@id': `${SITE_URL}#webapp`,
      name: 'Meddig, tesó?',
      alternateName: 'Meddig tesó',
      url: SITE_URL,
      inLanguage: 'hu',
      applicationCategory: 'GameApplication',
      operatingSystem: 'Any',
      isAccessibleForFree: true,
      description: 'Magyar nyelvű napi és gyakorló utazós kvízjáték Záhonytól Sopronig (1200 km). Nyolc körben kell minél ritkább, mégis helyes válaszokat adnod 25 másodperc alatt.',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'HUF' }
    }
  ]
});
const SEO_HEAD_SNIPPET = [
  '  <meta name="robots" content="index, follow">',
  `  <link rel="canonical" href="${SITE_URL}">`,
  '  <meta property="og:type" content="website">',
  '  <meta property="og:locale" content="hu_HU">',
  '  <meta property="og:site_name" content="Meddig, tesó?">',
  '  <meta property="og:title" content="Meddig, tesó? | Napi magyar utazós kvízjáték">',
  '  <meta property="og:description" content="Napi magyar utazós szókincs- és kvízjáték Záhonytól Sopronig (1200 km). Adj minél ritkább, mégis helyes választ 8 körben, körönként 25 másodperc alatt.">',
  `  <meta property="og:url" content="${SITE_URL}">`,
  `  <meta property="og:image" content="${SITE_ORIGIN}/og-card.png">`,
  '  <meta property="og:image:width" content="1200">',
  '  <meta property="og:image:height" content="630">',
  '  <meta property="og:image:alt" content="Meddig, tesó? — Napi magyar utazós kvízjáték Záhonytól Sopronig">',
  '  <meta name="twitter:card" content="summary_large_image">',
  `  <meta name="twitter:image" content="${SITE_ORIGIN}/og-card.png">`,
  '  <meta name="twitter:title" content="Meddig, tesó? | Napi magyar utazós kvízjáték">',
  '  <meta name="twitter:description" content="Napi magyar utazós szókincs- és kvízjáték Záhonytól Sopronig (1200 km). Adj minél ritkább választ 25 másodperc alatt.">',
  `  <script type="application/ld+json">${SEO_JSON_LD}</script>`
].join('\n');
const SEO_NOSCRIPT_FALLBACK =
  '<noscript><section class="seo-noscript"><h1>Meddig, tesó?</h1><p>Ingyenes magyar nyelvű napi és gyakorló utazós kvízjáték Záhonytól Sopronig (1200 km). Nyolc körben kell minél ritkább, mégis helyes választ adnod körönként 25 másodperc alatt. A játék futtatásához engedélyezd a JavaScriptet.</p></section></noscript>';

const FORBIDDEN_DIST_ENTRIES = [
  'worker',
  'scripts',
  'migrations',
  'verify.mjs',
  'build-single.mjs',
  'wrangler.jsonc',
  'package.json',
  'package-lock.json',
  'node_modules',
  '.git',
  'README.md',
  'PRIVACY.md',
  'LICENSE'
];

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function computeShortHash(buffer) {
  return crypto.createHash('sha256').update(buffer).digest('hex').slice(0, 8);
}

function resolveBuildMeta() {
  let version = '2.5.2';
  try {
    const pkg = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'package.json'), 'utf8'));
    if (pkg && typeof pkg.version === 'string' && pkg.version.trim()) {
      version = pkg.version.trim();
    }
  } catch (_) {}

  let commit = 'dev';
  try {
    const sha = execFileSync('git', ['rev-parse', '--short', 'HEAD'], {
      cwd: ROOT_DIR,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore']
    }).trim();
    if (sha) commit = sha;
  } catch (_) {}

  const now = new Date();
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Budapest',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23'
  }).formatToParts(now);
  const pMap = Object.fromEntries(parts.map(p => [p.type, p.value]));
  const hour = pMap.hour === '24' ? '00' : pMap.hour;
  const builtAt = `${pMap.year}.${pMap.month}.${pMap.day} ${hour}:${pMap.minute}`;
  const shortLabel = `v${version}`;
  const label = commit ? `${shortLabel} (${commit})` : shortLabel;

  return {
    version,
    commit,
    shortLabel,
    label,
    builtAt,
    builtAtIso: now.toISOString()
  };
}

function readConcatenatedSources(files) {
  const parts = [];
  let rawBytes = 0;
  for (const rel of files) {
    const src = path.join(ROOT_DIR, rel);
    if (!fs.existsSync(src)) {
      throw new Error(`Missing public frontend asset: ${rel}`);
    }
    const text = fs.readFileSync(src, 'utf8');
    rawBytes += Buffer.byteLength(text, 'utf8');
    parts.push(text);
  }
  return { code: parts.join('\n;\n'), rawBytes };
}

export function buildCloudflareDist() {
  fs.rmSync(DIST_DIR, { recursive: true, force: true });
  fs.mkdirSync(DIST_DIR, { recursive: true });
  const assetsDir = path.join(DIST_DIR, 'assets');
  fs.mkdirSync(assetsDir, { recursive: true });

  let totalBytes = 0;

  // Copy unhashed root metadata files
  for (const rel of STATIC_ROOT_FILES) {
    const src = path.join(ROOT_DIR, rel);
    if (!fs.existsSync(src)) {
      throw new Error(`Missing public frontend file: ${rel}`);
    }
    const dest = path.join(DIST_DIR, rel);
    fs.copyFileSync(src, dest);
    totalBytes += fs.statSync(dest).size;
  }

  // Minify and content-hash the 3 Cloudflare bundles (CSS, core JS, lazy practice data JS)
  const assetMap = Object.create(null);

  const cssSrcPath = path.join(ROOT_DIR, 'styles.css');
  if (!fs.existsSync(cssSrcPath)) {
    throw new Error('Missing public frontend asset: styles.css');
  }
  const cssRawText = fs.readFileSync(cssSrcPath, 'utf8');
  const cssRawBytes = Buffer.byteLength(cssRawText, 'utf8');
  const cssMinCode = esbuild.transformSync(cssRawText, {
    loader: 'css',
    minify: true,
    charset: 'utf8'
  }).code;
  const cssBuf = Buffer.from(cssMinCode, 'utf8');
  const cssHashedName = `styles.${computeShortHash(cssBuf)}.css`;
  fs.writeFileSync(path.join(assetsDir, cssHashedName), cssBuf);
  assetMap['styles.css'] = `assets/${cssHashedName}`;
  totalBytes += cssBuf.byteLength;

  const coreJoined = readConcatenatedSources(CORE_JS_FILES);
  const coreMinCode = esbuild.transformSync(coreJoined.code, {
    loader: 'js',
    minify: true,
    charset: 'utf8',
    target: ['es2020']
  }).code;
  const coreBuf = Buffer.from(coreMinCode, 'utf8');
  const coreHashedName = `app.${computeShortHash(coreBuf)}.js`;
  fs.writeFileSync(path.join(assetsDir, coreHashedName), coreBuf);
  assetMap['app.js'] = `assets/${coreHashedName}`;
  totalBytes += coreBuf.byteLength;

  const practiceJoined = readConcatenatedSources(PRACTICE_DATA_JS_FILES);
  const practiceMinCode = esbuild.transformSync(practiceJoined.code, {
    loader: 'js',
    minify: true,
    charset: 'utf8',
    target: ['es2020']
  }).code;
  const practiceBuf = Buffer.from(practiceMinCode, 'utf8');
  const practiceHashedName = `practice-data.${computeShortHash(practiceBuf)}.js`;
  fs.writeFileSync(path.join(assetsDir, practiceHashedName), practiceBuf);
  assetMap['practice-data.js'] = `assets/${practiceHashedName}`;
  totalBytes += practiceBuf.byteLength;

  const bundleStats = {
    css: { rawBytes: cssRawBytes, minBytes: cssBuf.byteLength },
    coreJs: { rawBytes: coreJoined.rawBytes, minBytes: coreBuf.byteLength },
    practiceDataJs: { rawBytes: practiceJoined.rawBytes, minBytes: practiceBuf.byteLength }
  };

  // Rewrite index.html to point to minified hashed bundles + lazy practice-data meta tag
  const indexSrc = path.join(ROOT_DIR, 'index.html');
  if (!fs.existsSync(indexSrc)) {
    throw new Error('Missing index.html');
  }
  let html = fs.readFileSync(indexSrc, 'utf8');

  const cssLinkRe = new RegExp(
    `(<link\\b[^>]*\\bhref=["'])(?:\\.\\/)?${escapeRegExp('styles.css')}(["'][^>]*\\/?>)`,
    'gi'
  );
  const cssMatches = html.match(cssLinkRe) || [];
  if (cssMatches.length !== 1) {
    throw new Error(`Expected exactly 1 <link href="styles.css"> in index.html, found ${cssMatches.length}`);
  }
  html = html.replace(cssLinkRe, `$1${assetMap['styles.css']}$2`);

  const buildMeta = resolveBuildMeta();
  const versionMetaRe = /<meta\b[^>]*\bname=["']meddig-version["'][^>]*\/?>/i;
  if (!versionMetaRe.test(html)) {
    throw new Error('Missing <meta name="meddig-version"> placeholder in index.html');
  }
  html = html.replace(
    versionMetaRe,
    `<meta name="meddig-version" content="${buildMeta.label}">\n  <meta name="meddig-build-time" content="${buildMeta.builtAt}">`
  );

  const faviconLinkRe = /<link\b[^>]*\brel=["']icon["'][^>]*\bhref=["']data:image\/svg\+xml,[^"']*["'][^>]*\/?>/gi;
  const faviconMatches = html.match(faviconLinkRe) || [];
  if (faviconMatches.length !== 1) {
    throw new Error(`Expected exactly 1 inline SVG data-URI favicon <link> in index.html, found ${faviconMatches.length}`);
  }
  html = html.replace(faviconLinkRe, CF_FAVICON_LINKS);

  const headCloseRe = /<\/head\s*>/i;
  if (!headCloseRe.test(html)) {
    throw new Error('Missing </head> tag in index.html');
  }
  html = html.replace(
    headCloseRe,
    `  <meta name="meddig-practice-bundle" content="${assetMap['practice-data.js']}">\n${SEO_HEAD_SNIPPET}\n</head>`
  );

  const mainViewRe = /<main\s+id=["']main-view["']\s*><\/main>/i;
  if (!mainViewRe.test(html)) {
    throw new Error('Missing <main id="main-view"></main> placeholder in index.html');
  }
  html = html.replace(mainViewRe, `<main id="main-view">${SEO_NOSCRIPT_FALLBACK}</main>`);

  for (const rel of ALL_SOURCE_SCRIPT_FILES) {
    if (rel === 'app.js') {
      const appRe = new RegExp(
        `(<script\\b[^>]*\\bsrc=["'])(?:\\.\\/)?${escapeRegExp('app.js')}(["'][^>]*>\\s*<\\/script\\s*>)`,
        'gi'
      );
      const appMatches = html.match(appRe) || [];
      if (appMatches.length !== 1) {
        throw new Error(`Expected exactly 1 <script src="app.js"> in index.html, found ${appMatches.length}`);
      }
      html = html.replace(appRe, `$1${assetMap['app.js']}$2`);
    } else {
      const stripRe = new RegExp(
        `[ \\t]*<script\\b[^>]*\\bsrc=["'](?:\\.\\/)?${escapeRegExp(rel)}["'][^>]*>\\s*<\\/script\\s*>[ \\t]*\\r?\\n?`,
        'gi'
      );
      const matches = html.match(stripRe) || [];
      if (matches.length !== 1) {
        throw new Error(`Expected exactly 1 <script src="${rel}"> in index.html, found ${matches.length}`);
      }
      html = html.replace(stripRe, '');
    }
  }

  const bodyCloseRe = /<\/body\s*>/i;
  if (!bodyCloseRe.test(html)) {
    throw new Error('Missing </body> tag in index.html');
  }
  html = html.replace(bodyCloseRe, `  ${CF_WEB_ANALYTICS_SNIPPET}\n</body>`);

  const indexDest = path.join(DIST_DIR, 'index.html');
  fs.writeFileSync(indexDest, html, 'utf8');
  totalBytes += Buffer.byteLength(html, 'utf8');

  const headersSrc = path.join(ROOT_DIR, 'public', '_headers');
  if (!fs.existsSync(headersSrc)) {
    throw new Error('Missing public/_headers');
  }
  const headersDest = path.join(DIST_DIR, '_headers');
  fs.copyFileSync(headersSrc, headersDest);
  totalBytes += fs.statSync(headersDest).size;

  for (const rel of PUBLIC_SEO_FILES) {
    const src = path.join(ROOT_DIR, 'public', rel);
    if (!fs.existsSync(src)) {
      throw new Error(`Missing public SEO file: public/${rel}`);
    }
    const dest = path.join(DIST_DIR, rel);
    fs.copyFileSync(src, dest);
    totalBytes += fs.statSync(dest).size;
  }

  const sitemapSrc = path.join(ROOT_DIR, 'public', 'sitemap.xml');
  if (!fs.existsSync(sitemapSrc)) {
    throw new Error('Missing public/sitemap.xml');
  }
  const rawSitemap = fs.readFileSync(sitemapSrc, 'utf8');
  if (!rawSitemap.includes('</loc>')) {
    throw new Error('public/sitemap.xml is missing </loc> tag');
  }
  const budapestDate = buildMeta.builtAt.slice(0, 10).replace(/\./g, '-');
  const distSitemap = rawSitemap.replace('</loc>', `</loc>\n    <lastmod>${budapestDate}</lastmod>`);
  const sitemapDest = path.join(DIST_DIR, 'sitemap.xml');
  fs.writeFileSync(sitemapDest, distSitemap, 'utf8');
  totalBytes += Buffer.byteLength(distSitemap, 'utf8');

  const versionJsonStr = JSON.stringify(buildMeta, null, 2) + '\n';
  const versionDest = path.join(DIST_DIR, 'version.json');
  fs.writeFileSync(versionDest, versionJsonStr, 'utf8');
  totalBytes += Buffer.byteLength(versionJsonStr, 'utf8');

  // Copy immutable daily puzzle files (days/index.json + days/<n>.json)
  const daysSrcDir = path.join(ROOT_DIR, 'days');
  const daysIndexSrc = path.join(daysSrcDir, 'index.json');
  if (!fs.existsSync(daysIndexSrc)) {
    throw new Error('Missing days/index.json');
  }
  const daysDestDir = path.join(DIST_DIR, 'days');
  fs.mkdirSync(daysDestDir, { recursive: true });
  let dayFileCount = 0;
  let lexiconFileCount = 0;
  let auxDayFileCount = 0;
  for (const name of fs.readdirSync(daysSrcDir).sort()) {
    const isLexicon = /^\d+-lexicon\.json$/.test(name);
    const isPriors = name === 'priors.json';
    if (name !== 'index.json' && !/^\d+\.json$/.test(name) && !isLexicon && !isPriors) continue;
    const src = path.join(daysSrcDir, name);
    const dest = path.join(daysDestDir, name);
    fs.copyFileSync(src, dest);
    totalBytes += fs.statSync(dest).size;
    if (isLexicon) {
      lexiconFileCount += 1;
    } else if (isPriors) {
      auxDayFileCount += 1;
    } else {
      dayFileCount += 1;
    }
  }
  if (dayFileCount < 2) {
    throw new Error('days/ directory must contain index.json and at least one <dayNum>.json file');
  }

  // Copy lazy-loaded Practice CDN lexicon shards (if generated in ./lexicons)
  let practiceLexiconFileCount = 0;
  const lexSrcDir = path.join(ROOT_DIR, 'lexicons');
  if (fs.existsSync(lexSrcDir) && fs.existsSync(path.join(lexSrcDir, 'manifest.json'))) {
    const lexDestDir = path.join(DIST_DIR, 'lexicons');
    fs.mkdirSync(lexDestDir, { recursive: true });
    for (const name of fs.readdirSync(lexSrcDir).sort()) {
      if (name !== 'manifest.json' && !/^bucket-[0-9a-f]{2}\.[0-9a-f]{8}\.json$/.test(name)) continue;
      const src = path.join(lexSrcDir, name);
      const dest = path.join(lexDestDir, name);
      fs.copyFileSync(src, dest);
      totalBytes += fs.statSync(dest).size;
      practiceLexiconFileCount += 1;
    }
  }

  // Generate build-hash-stamped Service Worker (dist/sw.js)
  const swShellHash = computeShortHash(
    Buffer.from(`${assetMap['styles.css']}|${assetMap['app.js']}|${buildMeta.label}`, 'utf8')
  );
  const swCode = `/* Meddig, teso? Service Worker (${buildMeta.label}) */
const SHELL_CACHE = 'meddig-shell-${swShellHash}';
const RUNTIME_CACHE = 'meddig-runtime-v1';
const RUNTIME_MAX_ENTRIES = 120;
const PRECACHE_URLS = [
  './',
  './${assetMap['styles.css']}',
  './${assetMap['app.js']}',
  './manifest.webmanifest',
  './icon-192.png',
  './favicon.svg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((k) => k.startsWith('meddig-shell-') && k !== SHELL_CACHE)
          .map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

async function trimRuntimeCache(cache) {
  try {
    const keys = await cache.keys();
    if (keys.length > RUNTIME_MAX_ENTRIES) {
      const drop = keys.slice(0, keys.length - RUNTIME_MAX_ENTRIES);
      await Promise.all(drop.map((req) => cache.delete(req)));
    }
  } catch (_) {}
}

async function cacheFirst(request) {
  const cached = await caches.match(request);
  if (cached) return cached;
  const resp = await fetch(request);
  if (resp && resp.ok) {
    const cache = await caches.open(RUNTIME_CACHE);
    cache.put(request, resp.clone()).then(() => trimRuntimeCache(cache)).catch(() => {});
  }
  return resp;
}

async function staleWhileRevalidate(request) {
  const cache = await caches.open(RUNTIME_CACHE);
  const cached = await cache.match(request);
  const netPromise = fetch(request)
    .then((resp) => {
      if (resp && resp.ok) {
        cache.put(request, resp.clone()).then(() => trimRuntimeCache(cache)).catch(() => {});
      }
      return resp;
    })
    .catch(() => null);
  if (cached) return cached;
  const netResp = await netPromise;
  return netResp || Response.error();
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (!req || req.method !== 'GET') return;
  let url;
  try {
    url = new URL(req.url);
  } catch (_) {
    return;
  }
  if (url.origin !== self.location.origin) return;
  const p = url.pathname;
  // Never intercept API endpoints, version check, or the SW script itself
  if (p.startsWith('/api/') || p === '/version.json' || p === '/sw.js') return;

  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((resp) => {
          if (resp && resp.ok) {
            const copy = resp.clone();
            caches.open(SHELL_CACHE).then((c) => c.put('./', copy)).catch(() => {});
          }
          return resp;
        })
        .catch(() => caches.match('./').then((hit) => hit || Response.error()))
    );
    return;
  }

  if (
    p.startsWith('/assets/') ||
    p.startsWith('/lexicons/bucket-') ||
    /^\\/days\\/\\d+\\.json$/.test(p)
  ) {
    event.respondWith(cacheFirst(req));
    return;
  }

  if (
    /^\\/days\\/\\d+-lexicon\\.json$/.test(p) ||
    p === '/days/index.json' ||
    p === '/days/priors.json' ||
    p === '/lexicons/manifest.json'
  ) {
    event.respondWith(staleWhileRevalidate(req));
  }
});
`;
  const swDest = path.join(DIST_DIR, 'sw.js');
  fs.writeFileSync(swDest, swCode, 'utf8');
  totalBytes += Buffer.byteLength(swCode, 'utf8');

  // Verify no backend/script/config files leaked into ./dist
  for (const forbidden of FORBIDDEN_DIST_ENTRIES) {
    if (fs.existsSync(path.join(DIST_DIR, forbidden))) {
      throw new Error(`Forbidden entry leaked into dist/: ${forbidden}`);
    }
  }

  return {
    distDir: DIST_DIR,
    fileCount: 1 + STATIC_ROOT_FILES.length + Object.keys(assetMap).length + 2 + PUBLIC_SEO_FILES.length + 1 + 1 + dayFileCount + lexiconFileCount + auxDayFileCount + practiceLexiconFileCount,
    dayFileCount,
    lexiconFileCount,
    auxDayFileCount,
    practiceLexiconFileCount,
    totalBytes,
    assetMap,
    bundleStats,
    buildMeta
  };
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const res = buildCloudflareDist();
  const s = res.bundleStats;
  console.log(
    `Cloudflare Static Assets dist built successfully:\n` +
    `  Version: ${res.buildMeta.label} (${res.buildMeta.builtAt})\n` +
    `  Output: ${res.distDir}\n` +
    `  Files: ${res.fileCount} (${Object.keys(res.assetMap).length} minified hashed bundles in /assets/)\n` +
    `  styles: ${s.css.rawBytes} -> ${s.css.minBytes} bytes\n` +
    `  app.js: ${s.coreJs.rawBytes} -> ${s.coreJs.minBytes} bytes\n` +
    `  practice-data.js (lazy): ${s.practiceDataJs.rawBytes} -> ${s.practiceDataJs.minBytes} bytes\n` +
    `  Total size: ${res.totalBytes} bytes`
  );
}
