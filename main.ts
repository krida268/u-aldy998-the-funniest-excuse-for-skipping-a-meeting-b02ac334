// The Funniest Excuse for Skipping a Meeting
// Writes a single line — the funniest excuse for skipping a meeting —
// to /output/entry.txt (OUTPUT_DIR overrides the directory for local tests).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Can't make it — my houseplants called an emergency meeting about my watering schedule, and I'm the only one invited.";

const outDir = process.env.OUTPUT_DIR ?? "/output";

// The gate requires UTF-8 text of 1–140 characters, not only whitespace.
const length = [...EXCUSE].length;
if (length < 1 || length > 140 || EXCUSE.trim().length === 0) {
  throw new Error(`entry must be 1-140 characters, got ${length}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
