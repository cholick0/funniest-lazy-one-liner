import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "I spent three hours rigging a pulley to fetch the remote from two feet away; it snapped, so now I just watch whatever channel it lands on.";

// The Funniest Lazy One-Liner — judge brief:
// A single line about being lazy, no longer than 200 characters. The judge
// weighs, in order: it is a lazy one-liner joke; the laugh lands (a twist
// or observation about laziness that pays off); freshness; tight wording;
// a likably lazy voice, not a try-hard quip. Length for its own sake does
// not count.
//
// Self-check gate: the entry must be 1-200 characters (counted as Unicode
// code points, matching the sealed scorer's character count), a single
// non-blank line, and valid UTF-8 when written.
const MIN_CHARS = 1;
const MAX_CHARS = 200;

function validateEntry(entry: string): number {
  const chars = [...entry];
  if (chars.length < MIN_CHARS || chars.length > MAX_CHARS) {
    throw new Error(
      `entry is ${chars.length} characters, must be ${MIN_CHARS}-${MAX_CHARS}`,
    );
  }
  if (entry.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  return chars.length;
}

const charCount = validateEntry(ENTRY);

// The output folder is a mounted volume in the grader: create it if absent
// (recursive mkdir is a no-op when it already exists) and never remove it.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = `${outDir}/entry.txt`;
writeFileSync(outPath, ENTRY, "utf8");

// Read-back verification: the file must be byte-for-byte identical,
// compared as raw bytes so no encoding normalisation can hide a change.
function verifyReadBack(path: string, expected: string): void {
  const readBack = readFileSync(path);
  const expectedBytes = Buffer.from(expected, "utf8");
  if (!readBack.equals(expectedBytes)) {
    throw new Error("read-back mismatch: entry.txt does not match ENTRY");
  }
}

verifyReadBack(outPath, ENTRY);
console.log(
  `wrote ${charCount} characters to ${outPath} (verified byte-for-byte)`,
);
