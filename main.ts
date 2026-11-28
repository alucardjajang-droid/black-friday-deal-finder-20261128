// Deal Lantern hand-in (Node 22, standard library only): the site is app/
// (plain static files, no build step, deals in app/data.js), and the
// screenshots are screenshots/ (real browser renders of the site).
// This program copies app/ and screenshots/ beside this file to /output
// and writes /output/dossier.json with the vendored make.fun library.
// vendor/makefun-frontend.ts is the kit's copy, unchanged: the scorer
// requires dossier.json to be byte for byte what its copy writes.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Fail fast with a clear message when the site is missing, instead of
// copying a half-built tree and letting the dossier step fail later.
if (!existsSync(join(here, 'app', 'index.html'))) {
  throw new Error('app/index.html is missing: build the site in app/ first');
}

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// The gate wants 3 or 4 screenshots, each at most 256 KiB: refuse early
// when the folder holds the wrong count or an oversized image.
const shots = readdirSync(join(out, 'screenshots')).filter((f) => !f.startsWith('.'));
if (shots.length < 3 || shots.length > 4) {
  throw new Error(`screenshots/: expected 3 or 4 images, found ${shots.length}`);
}
for (const shot of shots) {
  const size = statSync(join(out, 'screenshots', shot)).size;
  if (size > 262144) throw new Error(`screenshots/${shot}: ${size} bytes, over the 256 KiB cap`);
}

writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);

// Post-write self-check: the dossier we just wrote must exist and parse.
const dossier = JSON.parse(readFileSync(join(out, 'dossier.json'), 'utf8'));
if (dossier.schema !== 'makefun/dossier/v1') {
  throw new Error(`dossier.json: unexpected schema ${String(dossier.schema)}`);
}
