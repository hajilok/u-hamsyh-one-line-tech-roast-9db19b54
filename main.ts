// SPDX-License-Identifier: MIT
// One-Line Tech Roast — entry program.
//
// Writes one short line roasting technology/AI to /output/entry.txt.
// The line is fixed and deterministic: no randomness, no clock, no network,
// no input files. It roasts the technology itself (never a person): the
// confident AI that promised to do our jobs.
//
// Usage: node main.ts  (writes /output/entry.txt)
//   MAKEFUN_OUTPUT_DIR overrides the output directory (local runs).
import { mkdirSync, writeFileSync } from 'node:fs';

const LINE =
  'AI is just autocomplete that went to college and came back with opinions.';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(`${OUTPUT_DIR}/entry.txt`, LINE + '\n');
console.log(`wrote ${OUTPUT_DIR}/entry.txt (${LINE.length} characters)`);
