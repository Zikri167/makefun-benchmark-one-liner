// Entry program for the Honest AI Benchmark one-liner bounty.
// It writes exactly one judged line to entry.txt in the output folder.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "The nine losses live in footnote 14, printed in light gray at font size four.";
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error("entry line must be 1 to 200 characters");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
