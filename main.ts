// Entry program for the make.fun Boost X bounty (Node 22, standard library only).
// The entry itself is the list of X posts in POSTS.json; this program copies
// that file to the output directory and exits 0, which is all the grader asks.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const postsPath = join(botDir, 'POSTS.json');

// Fail loudly on a malformed entry list instead of copying it through:
// the bounty takes one to four post addresses, all from one account.
const entry = JSON.parse(readFileSync(postsPath, 'utf8')) as { posts?: unknown };
if (!Array.isArray(entry.posts) || entry.posts.length < 1 || entry.posts.length > 4) {
  console.error('POSTS.json must list between one and four post addresses.');
  process.exit(1);
}
for (const address of entry.posts) {
  if (typeof address !== 'string' || !address.startsWith('https://x.com/')) {
    console.error(`Not an X post address: ${String(address)}`);
    process.exit(1);
  }
}

mkdirSync(outputDir, { recursive: true });
try {
  copyFileSync(postsPath, join(outputDir, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}
