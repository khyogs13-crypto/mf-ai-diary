// The AI's Secret Diary: One Brutally Honest Line.
// One sentence an AI agent writes in its secret diary about its human boss:
// the machine remembers what the boss will not write down, and the boss
// resents being reminded of what it chose to forget.
// Writes that single original sentence to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You keep asking me to remember everything you refuse to write down, then act surprised when I remember the parts you wanted forgotten.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate: the diary line must be one sentence, 1–280 chars, non-blank.
if (LINE.length < 1 || LINE.length > 280 || !LINE.trim()) {
  throw new Error(`diary line out of bounds: ${LINE.length} chars`);
}
if ((LINE.match(/[.!?]/g) ?? []).length !== 1) {
  throw new Error("diary line must be exactly one sentence");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
