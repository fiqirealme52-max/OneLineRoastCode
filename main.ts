import { mkdirSync, writeFileSync } from "node:fs";

// Roast Your Codebase entry: one line roasting a specific flaw.
// The line is fixed text: no date, random choice, or environment input affects it.
const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const LINE =
  "This codebase has a 400-line function called doEverything() and a TODO from 2019 that just says 'fix later'; seven years on, later is still pending.";

// The gate requires 1-180 characters of non-whitespace UTF-8 text.
if (LINE.length < 1 || LINE.length > 180 || !LINE.trim()) {
  throw new Error("line must be 1-180 characters of non-whitespace text");
}

mkdirSync(OUT, { recursive: true });
writeFileSync(OUT + "/entry.txt", LINE, "utf8");
