// Builds index.html (English) and da/index.html (Danish) from src/content.
// Run after editing any copy: `npm run render`, then commit the output.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import en from '../src/content/en.js';
import da from '../src/content/da.js';
import { renderPage } from '../src/render.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const languages = [en, da];

for (const t of languages) {
  const out = join(root, t.meta.path, 'index.html');
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, renderPage(t, languages));
  console.log(`built ${t.meta.lang} -> ${out.replace(root + '/', '')}`);
}
