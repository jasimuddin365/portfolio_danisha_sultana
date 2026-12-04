// Fails if a language file is missing a key that English has (or has extra ones),
// so a new string can't silently show up untranslated.
import en from '../src/content/en.js';
import da from '../src/content/da.js';

function keys(obj, prefix = '') {
  return Object.entries(obj).flatMap(([k, v]) =>
    v && typeof v === 'object' && !Array.isArray(v) ? keys(v, `${prefix}${k}.`) : [`${prefix}${k}`]
  );
}
const a = new Set(keys(en));
const b = new Set(keys(da));
const missing = [...a].filter((k) => !b.has(k));
const extra = [...b].filter((k) => !a.has(k));
if (missing.length || extra.length) {
  if (missing.length) console.error('Missing in da.js:\n  ' + missing.join('\n  '));
  if (extra.length) console.error('Only in da.js:\n  ' + extra.join('\n  '));
  process.exit(1);
}
console.log(`Copy check passed: ${a.size} keys in both languages.`);
