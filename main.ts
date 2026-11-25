import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

// The harness mounts the entry at MAKEFUN_BOT_DIR and expects the
// submission list at MAKEFUN_OUTPUT_DIR. Both fall back to the
// container defaults when the environment does not set them.
const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(botDir, 'POSTS.json');
const target = join(outDir, 'POSTS.json');

try {
  // Create the output folder first so the copy never fails on a
  // missing directory; copyFileSync itself does not create parents.
  mkdirSync(outDir, { recursive: true });
  copyFileSync(source, target);
} catch (err) {
  console.error(`Could not copy ${source} to ${target}:`, err);
  process.exit(1);
}
