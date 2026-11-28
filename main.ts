// The World in a Day — entry program for make.fun's news-image-20261127.
//
// The entry is a single newspaper front page, entry.png, that sums up the
// world news of Friday 27 November 2026. The page was drawn as an HTML
// poster (poster.html, kept in this repository as the image's source) and
// rendered to a 1024x1024 PNG. At grading time this program's whole job is
// to put that image where the scorer expects it: /output/entry.png.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const source = new URL('./entry.png', import.meta.url);
if (!existsSync(source)) {
  throw new Error('entry.png is missing beside main.ts — the entry cannot be graded without its image');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.png');

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

const copied = statSync(target).size;
if (copied !== statSync(source).size) {
  throw new Error(`copy of entry.png is incomplete: ${copied} bytes written`);
}
console.log(`entry.png -> ${target} (${copied} bytes, verified complete)`);
