import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');

const PUBLIC_FILES = [
  'index.html',
  'styles.css',
  'manifest.webmanifest',
  'daily-questions.json',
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

export function buildCloudflareDist() {
  fs.rmSync(DIST_DIR, { recursive: true, force: true });
  fs.mkdirSync(DIST_DIR, { recursive: true });

  let totalBytes = 0;
  for (const rel of PUBLIC_FILES) {
    const src = path.join(ROOT_DIR, rel);
    if (!fs.existsSync(src)) {
      throw new Error(`Missing public frontend file: ${rel}`);
    }
    const dest = path.join(DIST_DIR, rel);
    fs.copyFileSync(src, dest);
    totalBytes += fs.statSync(dest).size;
  }

  const headersSrc = path.join(ROOT_DIR, 'public', '_headers');
  if (!fs.existsSync(headersSrc)) {
    throw new Error('Missing public/_headers');
  }
  const headersDest = path.join(DIST_DIR, '_headers');
  fs.copyFileSync(headersSrc, headersDest);
  totalBytes += fs.statSync(headersDest).size;

  // Verify no backend/script/config files leaked into ./dist
  for (const forbidden of FORBIDDEN_DIST_ENTRIES) {
    if (fs.existsSync(path.join(DIST_DIR, forbidden))) {
      throw new Error(`Forbidden entry leaked into dist/: ${forbidden}`);
    }
  }

  return {
    distDir: DIST_DIR,
    fileCount: PUBLIC_FILES.length + 1,
    totalBytes
  };
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const res = buildCloudflareDist();
  console.log(
    `Cloudflare Static Assets dist built successfully:\n` +
    `  Output: ${res.distDir}\n` +
    `  Files: ${res.fileCount}\n` +
    `  Total size: ${res.totalBytes} bytes`
  );
}
