// The One-Liner Room: Funniest Programmer Joke.
// Writes a single-line programmer joke to /output/entry.txt.
// Gate: UTF-8 text, 1-140 characters, not only whitespace, single line.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY = "My code worked on the first try, so I spent the rest of the day figuring out what I broke.";

if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be blank");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not start or end with whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
if ([...ENTRY].length > 140) {
  throw new Error(`entry is ${[...ENTRY].length} characters, over the 140-character cap`);
}

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error("round-trip check failed: entry.txt does not match the entry");
}
console.log(`wrote ${[...ENTRY].length} characters to ${outPath}`);
