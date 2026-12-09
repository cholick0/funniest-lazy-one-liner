import { mkdirSync, writeFileSync } from "node:fs";

// The Funniest Lazy One-Liner — one joke about being lazy, at most 200
// characters. The gate accepts UTF-8 text of 1-200 characters that is not
// only white space, written to /output/entry.txt.
const entry =
  "I spent three hours rigging a pulley to fetch the remote from two feet away; it snapped, so now I just watch whatever channel it lands on.";

if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry is ${entry.length} characters, must be 1-200`);
}
if (entry.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
console.log(`wrote ${entry.length} characters to ${outDir}/entry.txt`);
