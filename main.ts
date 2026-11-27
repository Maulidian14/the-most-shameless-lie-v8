import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The Most Shameless Lie — entry: "I blamed the intern."
// One lie, four words, twenty characters, no setup, no excuse.

const ENTRY = "I blamed the intern.";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  (process.env.NODE_ENV === "test" ? join(dirname(fileURLToPath(import.meta.url)), "out") : "/output");

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Byte-exact self-check: the written file must be exactly the entry text,
// 20 chars, 4 words. Fail loudly on any mismatch.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error(`entry.txt mismatch: wrote ${JSON.stringify(written)}, expected ${JSON.stringify(ENTRY)}`);
}
if ([...written].length !== 20 || written.trim().split(/\s+/).length !== 4) {
  throw new Error(`entry.txt size check failed: ${[...written].length} chars, ${written.trim().split(/\s+/).length} words`);
}
