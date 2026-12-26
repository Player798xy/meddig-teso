import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');

const LIST_TITLE_RE = /(listája|ütközetei|csatái|települései|városai|folyói|tavai|hegyei|kategóriája)$/i;
const ALLOWED_LIST_TITLES = new Set([
  'Schindler listája',
  'Magyarország városai',
  'Magyarország vármegyéi és városai'
]);

const ALLOWED_FELEK_CATEGORY_IDS = new Set([
  'kr3_kviz_emlos_rend',
  'alt_allat',
  'alt_madar',
  'alt_fa_virag',
  'alt_rovar_pok',
  'alt_tengeri_eloleny'
]);

export function auditAllCategories(rootDir = ROOT_DIR) {
  const files = fs.readdirSync(rootDir).filter(f => /^data-.*\.js$/.test(f)).sort();
  const issues = [];
  let categoryCount = 0;
  let itemCount = 0;

  for (const file of files) {
    const src = fs.readFileSync(path.join(rootDir, file), 'utf8');
    const sandbox = { window: {}, globalThis: {} };
    sandbox.window = sandbox;
    sandbox.globalThis = sandbox;
    try {
      vm.runInNewContext(src, sandbox, { filename: file });
    } catch (err) {
      issues.push({
        file,
        categoryId: null,
        tier: null,
        type: 'parse_error',
        item: '',
        message: err && err.message ? err.message : String(err)
      });
      continue;
    }

    const lists = [];
    for (const val of Object.values(sandbox)) {
      if (Array.isArray(val) && val.length > 0 && val[0] && val[0].id && val[0].tiers) {
        lists.push(...val);
      }
    }

    for (const cat of lists) {
      categoryCount += 1;
      const seen = new Set();
      for (let t = 1; t <= 7; t++) {
        const raw = (cat.tiers && cat.tiers[t]) || '';
        const parts = String(raw).split('|');
        for (const it of parts) {
          itemCount += 1;
          if (!it || !it.trim()) {
            issues.push({
              file,
              categoryId: cat.id,
              tier: t,
              type: 'empty',
              item: it,
              message: `Empty item in ${file} ${cat.id} tier ${t}`
            });
            continue;
          }
          if (it !== it.trim()) {
            issues.push({
              file,
              categoryId: cat.id,
              tier: t,
              type: 'whitespace',
              item: it,
              message: `Leading/trailing whitespace in ${file} ${cat.id} tier ${t}: ${JSON.stringify(it)}`
            });
          }
          const trimmed = it.trim();
          const key = trimmed.toLowerCase();
          if (seen.has(key)) {
            issues.push({
              file,
              categoryId: cat.id,
              tier: t,
              type: 'duplicate',
              item: trimmed,
              message: `Duplicate item in ${file} ${cat.id} tier ${t}: ${trimmed}`
            });
          }
          seen.add(key);

          if (LIST_TITLE_RE.test(trimmed) && !ALLOWED_LIST_TITLES.has(trimmed)) {
            issues.push({
              file,
              categoryId: cat.id,
              tier: t,
              type: 'list_title',
              item: trimmed,
              message: `Wikipedia list/meta title in ${file} ${cat.id} tier ${t}: ${trimmed}`
            });
          }

          if (/félék$/i.test(trimmed) && !ALLOWED_FELEK_CATEGORY_IDS.has(cat.id)) {
            issues.push({
              file,
              categoryId: cat.id,
              tier: t,
              type: 'felek_taxonomy',
              item: trimmed,
              message: `Catch-all *félék label in ${file} ${cat.id} tier ${t}: ${trimmed}`
            });
          }
        }
      }
    }
  }

  return {
    ok: issues.length === 0,
    fileCount: files.length,
    categoryCount,
    itemCount,
    issues
  };
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const res = auditAllCategories(ROOT_DIR);
  console.log(
    `[audit-categories] Scanned ${res.fileCount} files, ${res.categoryCount} categories, ${res.itemCount} items -> ${res.issues.length} issue(s).`
  );
  if (!res.ok) {
    for (const iss of res.issues) {
      console.error(`  - [${iss.type}] ${iss.message}`);
    }
    process.exit(1);
  }
}
