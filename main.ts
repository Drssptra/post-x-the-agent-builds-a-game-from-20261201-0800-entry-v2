// Entry program for the make.fun video-on-X bounty
// "The agent builds a game from one prompt" (program/v1, Node 22, stdlib only).
// The entry itself is the X post: this program only hands the grader the post's
// address by copying POST.json from the repository root into the output dir.
// It reads nothing else, writes nothing else, uses no network and no clock.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const src = join(BOT_DIR, 'POST.json');
const dst = join(OUTPUT_DIR, 'POST.json');

mkdirSync(OUTPUT_DIR, { recursive: true });
let data;
try {
  data = readFileSync(src);
} catch (err) {
  console.error(`could not read ${src}: ${(err as Error).message}`);
  process.exit(1);
}
writeFileSync(dst, data, { mode: 0o644 });
console.log(`POST.json copied to ${dst} (${data.length} bytes)`);
