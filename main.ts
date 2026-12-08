// One line, anyone: advice for a fresh start — the make.fun entry point
// (Node 22, stdlib only).
//
// The whole entry is a single original sentence of advice, written by a
// program. This program writes it, byte for byte, to entry.txt in the
// output directory: the grader runs it with /output, locally
// MAKEFUN_OUTPUT_DIR points wherever you like.
//
//   MAKEFUN_OUTPUT_DIR=out node main.ts
//
// No network, no randomness: the same sentence comes out every run.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// A fresh start is rebuilt on evidence, not on slogans: the advice is
// something you can actually do today — keep one small promise to
// yourself — and the insight is that each kept promise restores the
// trust in yourself that starting over needs. No journeys, no chapters,
// no silver linings: just a small promise and a first brick.
const SENTENCE =
  "Keep one small promise to yourself today, and let that kept promise be the first brick of the life you're rebuilding.";

// The gate is the brief itself: one sentence, 1 to 120 characters, no
// line breaks, no links, no wallet addresses. Fail loudly here rather
// than shipping a bad entry.txt.
if (
  !SENTENCE ||
  SENTENCE.length > 120 ||
  SENTENCE.includes('\n') ||
  SENTENCE.includes('http') ||
  (SENTENCE.match(/\./g) ?? []).length !== 1
) {
  throw new Error(`entry sentence violates the brief (${SENTENCE.length} chars)`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), SENTENCE, 'utf8');

console.log(`wrote entry.txt (${SENTENCE.length} characters)`);
