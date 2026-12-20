import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');

const STATIC_ROOT_FILES = [
  'manifest.webmanifest',
  'daily-questions.json'
];

const HASHED_ASSET_FILES = [
  'styles.css',
  'data-magyarorszag.js',
  'data-magyarorszag-2.js',
  'data-altalanos.js',
  'data-altalanos-2.js',
  'data-jatekos.js',
  'data-jatekos-2.js',
  'data-kviz.js',
  'data-kviz-2.js',
  'data-extra.js',
  'icons.js',
  'map-svg.js',
  'map-3d.js',
  'audio.js',
  'rarity-shared.js',
  'engine.js',
  'wiki-api.js',
  'app.js'
];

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

  // Copy .js / .css files into dist/assets/ with content hashes for immutable caching
  const assetMap = Object.create(null);
  for (const rel of HASHED_ASSET_FILES) {
    const src = path.join(ROOT_DIR, rel);
    if (!fs.existsSync(src)) {
      throw new Error(`Missing public frontend asset: ${rel}`);
    }
    const buf = fs.readFileSync(src);
    const hash = computeShortHash(buf);
    const ext = path.extname(rel);
    const stem = path.basename(rel, ext);
    const hashedName = `${stem}.${hash}${ext}`;
    const dest = path.join(assetsDir, hashedName);
    fs.writeFileSync(dest, buf);
    assetMap[rel] = `assets/${hashedName}`;
    totalBytes += buf.byteLength;
  }

  // Rewrite index.html to point to content-hashed asset paths
  const indexSrc = path.join(ROOT_DIR, 'index.html');
  if (!fs.existsSync(indexSrc)) {
    throw new Error('Missing index.html');
  }
  let html = fs.readFileSync(indexSrc, 'utf8');
  for (const rel of HASHED_ASSET_FILES) {
    const mapped = assetMap[rel];
    if (rel.endsWith('.css')) {
      const linkRe = new RegExp(
        `(<link\\b[^>]*\\bhref=["'])(?:\\.\\/)?${escapeRegExp(rel)}(["'][^>]*\\/?>)`,
        'gi'
      );
      const matches = html.match(linkRe) || [];
      if (matches.length !== 1) {
        throw new Error(`Expected exactly 1 <link href="${rel}"> in index.html, found ${matches.length}`);
      }
      html = html.replace(linkRe, `$1${mapped}$2`);
    } else {
      const scriptRe = new RegExp(
        `(<script\\b[^>]*\\bsrc=["'])(?:\\.\\/)?${escapeRegExp(rel)}(["'][^>]*>\\s*<\\/script\\s*>)`,
        'gi'
      );
      const matches = html.match(scriptRe) || [];
      if (matches.length !== 1) {
        throw new Error(`Expected exactly 1 <script src="${rel}"> in index.html, found ${matches.length}`);
      }
      html = html.replace(scriptRe, `$1${mapped}$2`);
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
    fileCount: 1 + STATIC_ROOT_FILES.length + HASHED_ASSET_FILES.length + 1 + dayFileCount,
    dayFileCount,
    totalBytes,
    assetMap
  };
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const res = buildCloudflareDist();
  console.log(
    `Cloudflare Static Assets dist built successfully:\n` +
    `  Output: ${res.distDir}\n` +
    `  Files: ${res.fileCount} (${Object.keys(res.assetMap).length} hashed in /assets/)\n` +
    `  Total size: ${res.totalBytes} bytes`
  );
}
