import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve paths relative to this script, never process.cwd().
const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

// Sharpened after testing: "chlorine-wet" pins the scene to that one night
// (pool day, trunks still damp on the chair) and lands at exactly 100 chars.
const line =
  "3 a.m. on the chlorine-wet swim trunks over your chair, I bit your ankle's sunburn line. Still warm.";

if (line.length < 1 || line.length > 100 || line.includes("\n")) {
  throw new Error(`entry line must be one line of 1-100 chars, got ${line.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
