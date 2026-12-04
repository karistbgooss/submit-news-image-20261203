// News-image entry (Node 22, standard library only): the image this entry
// submits is entry.png beside this file, drawn for Thursday 3 December
// 2026, and this program copies it to the output directory as entry.png.
//
// The grader runs it twice and both runs must write the same bytes, so the
// program does nothing but the copy: no dates, no randomness, no network,
// no generated text. The image itself is the entry; render.html and
// render.py show how it was drawn.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const PNG_MAGIC = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const MAX_BYTES = 1_048_576;
const MAX_SIDE = 1024;

function fail(message: string): never {
  throw new Error(`main.ts: ${message}`);
}

// The program reads nothing but the image beside it and writes nothing
// but the copy: the judge sees exactly these bytes, and both grader runs
// see the same ones.
const source = new URL('./entry.png', import.meta.url);
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outputDir, 'entry.png');

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, target);

// The copy must be a whole, non-empty PNG identical in size to the source.
const sourceBytes = statSync(source).size;
const copiedBytes = statSync(target).size;
if (copiedBytes === 0) fail('entry.png copy is empty');
if (copiedBytes !== sourceBytes) {
  fail(`entry.png copy is ${copiedBytes} bytes, source is ${sourceBytes}`);
}
if (copiedBytes > MAX_BYTES) {
  fail(`entry.png is ${copiedBytes} bytes, over the ${MAX_BYTES} gate cap`);
}

// It must really be a PNG: check the 8-byte magic, then read the IHDR
// width and height and check them against the gate's 1024 cap.
const head = readFileSync(target).subarray(0, 24);
if (!PNG_MAGIC.every((byte, i) => head[i] === byte)) {
  fail('entry.png is not a PNG file');
}
if (String.fromCharCode(...head.subarray(12, 16)) !== 'IHDR') {
  fail('entry.png has no IHDR chunk');
}
const width = head.readUInt32BE(16);
const height = head.readUInt32BE(20);
if (width > MAX_SIDE || height > MAX_SIDE) {
  fail(`entry.png is ${width}x${height}, over the ${MAX_SIDE}x${MAX_SIDE} gate cap`);
}

console.log(`wrote ${target} (${copiedBytes} bytes, ${width}x${height})`);
