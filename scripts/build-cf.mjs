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
  'daily-questions.json'
];

const PRACTICE_DATA_JS_FILES = [
  'data-magyarorszag.js',
  'data-magyarorszag-2.js',
  'data-altalanos.js',
  'data-altalanos-2.js',
  'data-jatekos.js',
  'data-jatekos-2.js',
  'data-kviz.js',
  'data-kviz-2.js',
  'data-extra.js'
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
    minify: true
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

  const headCloseRe = /<\/head\s*>/i;
  if (!headCloseRe.test(html)) {
    throw new Error('Missing </head> tag in index.html');
  }
  html = html.replace(
    headCloseRe,
    `  <meta name="meddig-practice-bundle" content="${assetMap['practice-data.js']}">\n</head>`
  );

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

  // Copy immutable daily puzzle files (days/index.json + days/<n>.json)
  const daysSrcDir = path.join(ROOT_DIR, 'days');
  const daysIndexSrc = path.join(daysSrcDir, 'index.json');
  if (!fs.existsSync(daysIndexSrc)) {
    throw new Error('Missing days/index.json');
  }
  const daysDestDir = path.join(DIST_DIR, 'days');
  fs.mkdirSync(daysDestDir, { recursive: true });
  let dayFileCount = 0;
  for (const name of fs.readdirSync(daysSrcDir).sort()) {
    if (name !== 'index.json' && !/^\d+\.json$/.test(name)) continue;
    const src = path.join(daysSrcDir, name);
    const dest = path.join(daysDestDir, name);
    fs.copyFileSync(src, dest);
    totalBytes += fs.statSync(dest).size;
    dayFileCount += 1;
  }
  if (dayFileCount < 2) {
    throw new Error('days/ directory must contain index.json and at least one <dayNum>.json file');
  }

  // Verify no backend/script/config files leaked into ./dist
  for (const forbidden of FORBIDDEN_DIST_ENTRIES) {
    if (fs.existsSync(path.join(DIST_DIR, forbidden))) {
      throw new Error(`Forbidden entry leaked into dist/: ${forbidden}`);
    }
  }

  return {
    distDir: DIST_DIR,
    fileCount: 1 + STATIC_ROOT_FILES.length + Object.keys(assetMap).length + 1 + dayFileCount,
    dayFileCount,
    totalBytes,
    assetMap,
    bundleStats
  };
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const res = buildCloudflareDist();
  const s = res.bundleStats;
  console.log(
    `Cloudflare Static Assets dist built successfully:\n` +
    `  Output: ${res.distDir}\n` +
    `  Files: ${res.fileCount} (${Object.keys(res.assetMap).length} minified hashed bundles in /assets/)\n` +
    `  styles: ${s.css.rawBytes} -> ${s.css.minBytes} bytes\n` +
    `  app.js: ${s.coreJs.rawBytes} -> ${s.coreJs.minBytes} bytes\n` +
    `  practice-data.js (lazy): ${s.practiceDataJs.rawBytes} -> ${s.practiceDataJs.minBytes} bytes\n` +
    `  Total size: ${res.totalBytes} bytes`
  );
}
