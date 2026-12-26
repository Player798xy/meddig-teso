import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const SCRIPT_FILES = [
  'data-magyarorszag.js',
  'data-magyarorszag-2.js',
  'data-altalanos.js',
  'data-altalanos-2.js',
  'data-jatekos.js',
  'data-jatekos-2.js',
  'data-kviz.js',
  'data-kviz-2.js',
  'data-extra.js',
  'data-listak.js',
  'data-krillion-altalanos.js',
  'data-krillion-jatekos.js',
  'data-krillion-kviz.js',
  'data-krillion-magyar.js',
  'data-krillion-altalanos-2.js',
  'data-krillion-jatekos-2.js',
  'data-krillion-kviz-2.js',
  'data-krillion-magyar-2.js',
  'data-krillion-altalanos-3.js',
  'data-krillion-altalanos-4.js',
  'data-krillion-altalanos-5.js',
  'data-krillion-jatekos-3.js',
  'data-krillion-jatekos-4.js',
  'data-krillion-jatekos-5.js',
  'data-krillion-kviz-3.js',
  'data-krillion-kviz-4.js',
  'data-krillion-kviz-5.js',
  'data-krillion-magyar-3.js',
  'data-krillion-magyar-4.js',
  'data-krillion-magyar-5.js',
  'data-boost.js',
  'icons.js',
  'map-svg.js',
  'map-3d.js',
  'audio.js',
  'rarity-shared.js',
  'engine.js',
  'wiki-api.js',
  'app.js'
];

const VOID_HTML_TAGS = new Set([
  'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input',
  'link', 'meta', 'param', 'source', 'track', 'wbr'
]);

const RAW_TEXT_TAGS = new Set(['script', 'style', 'title', 'textarea']);

function parseArgs(argv) {
  let outPath = path.join(__dirname, 'meddig-teso-bundle.html');
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--out') {
      const next = argv[i + 1];
      if (!next || next.startsWith('--')) {
        throw new Error('Missing path value after --out');
      }
      outPath = path.resolve(process.cwd(), next);
      i += 1;
    } else if (arg.startsWith('--out=')) {
      const val = arg.slice('--out='.length);
      if (!val) throw new Error('Missing path value after --out=');
      outPath = path.resolve(process.cwd(), val);
    } else if (arg === '--help' || arg === '-h') {
      console.log('Usage: node build-single.mjs [--out <path>]');
      process.exit(0);
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }
  return { outPath };
}

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function escapeScriptClose(jsCode) {
  return jsCode.replace(/<\/script/gi, '<\\/script');
}

function escapeStyleClose(cssCode) {
  return cssCode.replace(/<\/style/gi, '<\\/style');
}

function inlineLocalFontUrls(cssCode) {
  const fontUrlRe = /url\(\s*["']?(?:\.\/)?fonts\/([a-zA-Z0-9._-]+\.woff2)["']?\s*\)/gi;
  return cssCode.replace(fontUrlRe, (_match, fileName) => {
    const fontPath = path.join(__dirname, 'fonts', fileName);
    if (!fs.existsSync(fontPath)) {
      throw new Error(`Missing local font file referenced by styles.css: fonts/${fileName}`);
    }
    const b64 = fs.readFileSync(fontPath).toString('base64');
    return `url("data:font/woff2;base64,${b64}")`;
  });
}

function isAllowedExternalUrl(cleaned) {
  return (
    cleaned === 'http://www.w3.org/2000/svg' ||
    cleaned.startsWith('https://hu.wikipedia.org/') ||
    cleaned.startsWith('https://en.wikipedia.org/') ||
    cleaned.startsWith('https://www.wikidata.org/') ||
    cleaned.startsWith('https://wikimedia.org/api/rest_v1/metrics/pageviews/') ||
    cleaned.startsWith('https://creativecommons.org/licenses/by-sa/4.0/') ||
    cleaned.startsWith('https://creativecommons.org/publicdomain/zero/1.0/') ||
    cleaned === 'https://github.com/Player798xy/meddig-teso' ||
    cleaned.startsWith('https://github.com/Player798xy/meddig-teso/') ||
    cleaned.startsWith('https://challenges.cloudflare.com/turnstile/v0/api.js')
  );
}

function validateNoExternalUrls(html) {
  if (/<script\b[^>]*\bsrc\s*=/i.test(html)) {
    throw new Error('Forbidden external <script src=...> detected in bundle');
  }
  if (/<link\b[^>]*\bhref\s*=\s*["']?\s*https?:/i.test(html)) {
    throw new Error('Forbidden external <link href="http..."> detected in bundle');
  }
  if (/<link\b[^>]*\brel\s*=\s*["']?manifest\b/i.test(html)) {
    throw new Error('Relative <link rel="manifest"> must be stripped from standalone bundle');
  }

  const urlRe = /https?:\/\/[^\s"'<>()`]+/gi;
  const matches = html.match(urlRe) || [];
  const forbidden = [];
  for (const raw of matches) {
    const cleaned = raw.replace(/[.,;]+$/, '');
    if (!isAllowedExternalUrl(cleaned)) {
      forbidden.push(cleaned);
    }
  }
  if (forbidden.length > 0) {
    throw new Error(`Forbidden external URL(s) detected: ${[...new Set(forbidden)].join(', ')}`);
  }

  const styleRe = /<style\b[^>]*>([\s\S]*?)<\/style\s*>/gi;
  let m;
  while ((m = styleRe.exec(html)) !== null) {
    const css = m[1].replace(/\/\*[\s\S]*?\*\//g, '');
    if (/@import\b/i.test(css)) {
      throw new Error('Forbidden @import rule detected in CSS');
    }
    if (/url\(\s*['"]?\s*https?:/i.test(css)) {
      throw new Error('Forbidden external url(...) detected in CSS');
    }
  }
}

function validateNoRootColorFallbacks(html) {
  const styleRe = /<style\b[^>]*>([\s\S]*?)<\/style\s*>/gi;
  let m;
  while ((m = styleRe.exec(html)) !== null) {
    const css = m[1].replace(/\/\*[\s\S]*?\*\//g, '');
    // Match any rule block whose selector list includes :root
    const ruleRe = /([^{}]+)\{([^{}]*)\}/g;
    let rm;
    while ((rm = ruleRe.exec(css)) !== null) {
      const selector = rm[1].trim();
      const body = rm[2];
      if (!/(?:^|[\s,])\:root(?=$|[\s,:.[#])/i.test(selector)) continue;

      const colorLiteralRe = /#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})\b|\b(?:rgba?|hsla?|oklch|oklab|lab|lch|color-mix)\s*\(/i;
      const colorPropRe = /(?:^|;|\s)(?:color|background|background-color|border-color|fill|stroke|--[a-z0-9-]*(?:bg|color|text|ink|muted|border|accent|tier|surface|card|brand|shadow|map|river|lake|route|pin|chip|badge|track|fill|warn|err|danger|success|urgent|readin)[a-z0-9-]*)\s*:/i;

      if (colorLiteralRe.test(body) || colorPropRe.test(body)) {
        throw new Error(`Forbidden color fallback detected in :root selector ("${selector}")`);
      }
    }
  }
}

function validateBalancedHtmlTags(html) {
  const stack = [];
  const len = html.length;
  let i = 0;

  while (i < len) {
    const lt = html.indexOf('<', i);
    if (lt === -1) break;

    // HTML comment <!-- ... -->
    if (html.startsWith('<!--', lt)) {
      const endComment = html.indexOf('-->', lt + 4);
      if (endComment === -1) {
        throw new Error(`Unclosed HTML comment starting at index ${lt}`);
      }
      i = endComment + 3;
      continue;
    }

    // <!DOCTYPE ...> or declaration
    if (html[lt + 1] === '!') {
      const gt = html.indexOf('>', lt + 2);
      if (gt === -1) {
        throw new Error(`Unclosed HTML declaration starting at index ${lt}`);
      }
      i = gt + 1;
      continue;
    }

    // Parse tag header respecting quoted attributes
    let p = lt + 1;
    let quote = null;
    while (p < len) {
      const ch = html[p];
      if (quote) {
        if (ch === quote) quote = null;
      } else {
        if (ch === '"' || ch === "'") {
          quote = ch;
        } else if (ch === '>') {
          break;
        }
      }
      p += 1;
    }
    if (p >= len) {
      throw new Error(`Unclosed HTML tag starting at index ${lt}`);
    }

    const rawTag = html.slice(lt + 1, p).trim();
    i = p + 1;

    if (!rawTag) continue;

    const isClosing = rawTag.startsWith('/');
    const nameMatch = (isClosing ? rawTag.slice(1) : rawTag).match(/^([a-zA-Z][a-zA-Z0-9:-]*)/);
    if (!nameMatch) {
      throw new Error(`Malformed HTML tag <${rawTag}> at index ${lt}`);
    }
    const tagName = nameMatch[1].toLowerCase();

    if (isClosing) {
      if (VOID_HTML_TAGS.has(tagName)) {
        throw new Error(`Unexpected closing tag </${tagName}> for void HTML element`);
      }
      const top = stack.pop();
      if (top !== tagName) {
        throw new Error(`Unbalanced HTML tag: expected </${top || 'EOF'}>, found </${tagName}> at index ${lt}`);
      }
      continue;
    }

    const isSelfClosing = rawTag.endsWith('/');
    if (VOID_HTML_TAGS.has(tagName)) {
      continue;
    }

    const inSvg = stack.includes('svg');
    if (isSelfClosing) {
      if (!inSvg && tagName !== 'svg') {
        throw new Error(`Non-void HTML tag <${tagName} /> cannot self-close outside <svg> at index ${lt}`);
      }
      continue;
    }

    if (RAW_TEXT_TAGS.has(tagName)) {
      const closeRe = new RegExp(`</${tagName}\\s*>`, 'gi');
      closeRe.lastIndex = i;
      const cm = closeRe.exec(html);
      if (!cm) {
        throw new Error(`Unclosed <${tagName}> tag starting at index ${lt}`);
      }
      i = cm.index + cm[0].length;
      continue;
    }

    stack.push(tagName);
  }

  if (stack.length > 0) {
    throw new Error(`Unclosed HTML tag(s) at EOF: ${stack.join(', ')}`);
  }
}

function validateInlineScriptsCompile(html) {
  const scriptRe = /<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi;
  let m;
  let count = 0;
  while ((m = scriptRe.exec(html)) !== null) {
    const attrs = m[1];
    const code = m[2];
    if (/\bsrc\s*=/i.test(attrs)) {
      throw new Error(`External <script src=...> remaining in bundle: <script${attrs}>`);
    }
    count += 1;
    new vm.Script(code, { filename: `inline-script-${count}.js` });
  }
  if (count === 0) {
    throw new Error('No inline <script> blocks found in bundled HTML');
  }
  return count;
}

function resolveBuildMeta() {
  let version = '2.5.0';
  try {
    const pkg = JSON.parse(fs.readFileSync(path.join(__dirname, 'package.json'), 'utf8'));
    if (pkg && typeof pkg.version === 'string' && pkg.version.trim()) {
      version = pkg.version.trim();
    }
  } catch (_) {}

  let commit = 'dev';
  try {
    const sha = execFileSync('git', ['rev-parse', '--short', 'HEAD'], {
      cwd: __dirname,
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

export function buildBundle(outPath) {
  const indexPath = path.join(__dirname, 'index.html');
  if (!fs.existsSync(indexPath)) {
    throw new Error(`Missing ${indexPath}`);
  }
  let html = fs.readFileSync(indexPath, 'utf8');

  const buildMeta = resolveBuildMeta();
  const versionMetaRe = /<meta\b[^>]*\bname=["']meddig-version["'][^>]*\/?>/i;
  if (versionMetaRe.test(html)) {
    html = html.replace(
      versionMetaRe,
      `<meta name="meddig-version" content="${buildMeta.label}">\n  <meta name="meddig-build-time" content="${buildMeta.builtAt}">`
    );
  }

  // Strip relative <link rel="manifest" ...> for standalone single-file bundle
  html = html.replace(/[ \t]*<link\b[^>]*\brel=["']?manifest["']?[^>]*\/?>[ \t]*\r?\n?/gi, '');

  // Inline styles.css
  const cssPath = path.join(__dirname, 'styles.css');
  if (!fs.existsSync(cssPath)) {
    throw new Error(`Missing ${cssPath}`);
  }
  const cssContent = escapeStyleClose(inlineLocalFontUrls(fs.readFileSync(cssPath, 'utf8')));
  const cssLinkRe = /<link\b[^>]*\bhref=["'](?:\.\/)?styles\.css["'][^>]*\/?>/gi;
  const cssMatches = html.match(cssLinkRe) || [];
  if (cssMatches.length !== 1) {
    throw new Error(`Expected exactly 1 <link href="styles.css"> in index.html, found ${cssMatches.length}`);
  }
  html = html.replace(cssLinkRe, () => `<style>\n${cssContent}\n</style>`);

  // Check no other stylesheet links remain
  if (/<link\b[^>]*rel=["']?stylesheet["']?[^>]*>/i.test(html)) {
    throw new Error('Unexpected external stylesheet <link> remaining after inlining styles.css');
  }

  // Inline JS files (marking standalone single-file bundle and embedding daily-questions.json right before app.js if present)
  const dailyJsonPath = path.join(__dirname, 'daily-questions.json');
  const singleBundleFlagScript = `<script>\nwindow.MEDDIG_SINGLE_BUNDLE = true;\n</script>\n`;
  const dailyPreloadScript = singleBundleFlagScript + (fs.existsSync(dailyJsonPath)
    ? `<script>\nwindow.MEDDIG_BUNDLED_DAILY = ${escapeScriptClose(fs.readFileSync(dailyJsonPath, 'utf8').trim())};\n</script>\n`
    : '');

  for (const file of SCRIPT_FILES) {
    const fullPath = path.join(__dirname, file);
    if (!fs.existsSync(fullPath)) {
      throw new Error(`Missing ${fullPath}`);
    }
    const jsContent = escapeScriptClose(fs.readFileSync(fullPath, 'utf8'));
    const scriptTagRe = new RegExp(
      `<script\\b[^>]*\\bsrc=["'](?:\\.\\/)?${escapeRegExp(file)}["'][^>]*>\\s*<\\/script\\s*>`,
      'gi'
    );
    const matches = html.match(scriptTagRe) || [];
    if (matches.length !== 1) {
      throw new Error(`Expected exactly 1 <script src="${file}"> in index.html, found ${matches.length}`);
    }
    const prefix = file === 'app.js' ? dailyPreloadScript : '';
    html = html.replace(scriptTagRe, () => `${prefix}<script>\n${jsContent}\n</script>`);
  }

  // Validate output HTML
  validateNoExternalUrls(html);
  validateNoRootColorFallbacks(html);
  validateBalancedHtmlTags(html);
  const scriptCount = validateInlineScriptsCompile(html);

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, html, 'utf8');

  return {
    outPath,
    bytes: Buffer.byteLength(html, 'utf8'),
    scriptCount
  };
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const { outPath } = parseArgs(process.argv.slice(2));
  const result = buildBundle(outPath);
  console.log(
    `Bundle built and validated successfully:\n` +
    `  Output: ${result.outPath}\n` +
    `  Size: ${result.bytes} bytes\n` +
    `  Inline scripts compiled: ${result.scriptCount}`
  );
}
