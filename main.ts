// news-image-20261204: the entry image (entry.png, drawn in advance with PIL) is
// copied to the output directory. Node 22, standard library only, no network.
//
// Run locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const src = new URL('./entry.png', import.meta.url);
const dst = join(outDir, 'entry.png');

mkdirSync(outDir, { recursive: true });
copyFileSync(src, dst);

// Local sanity check against the gate's limits: a whole PNG of at most
// 1 MiB (1048576 bytes) and at most 1024 by 1024 pixels. The gate itself
// re-checks every chunk, so this is only an early warning, not a promise.
const bytes = statSync(dst).size;
const head = readFileSync(dst).subarray(0, 24);
const isPng =
  head.length >= 24 &&
  head[0] === 0x89 &&
  head[1] === 0x50 &&
  head[2] === 0x4e &&
  head[3] === 0x47;
const width = isPng ? head.readUInt32BE(16) : 0;
const height = isPng ? head.readUInt32BE(20) : 0;
if (!isPng) console.error('entry.png is not a PNG');
if (bytes > 1048576) console.error(`entry.png is ${bytes} bytes (max 1048576)`);
if (width > 1024 || height > 1024) console.error(`entry.png is ${width}x${height} (max 1024x1024)`);
