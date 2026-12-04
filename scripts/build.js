// Builds index.html from src/content/en.js + profile.js.
// Run after editing any copy: `npm run render`, then commit index.html.
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import en from '../src/content/en.js';
import { renderPage } from '../src/render.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
writeFileSync(join(root, 'index.html'), renderPage(en));
console.log('built index.html');
