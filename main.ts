// Your Session Has Expired: The One-Line Version That Hurts — make.fun entry.
// Writes this entry's single rewritten session-expired notice to /output/entry.txt.
//
// The joke: the login screen treats you like an intruder and holds your
// unsaved work as evidence against you — so the "please log in again" lands
// as an order to prove you belong here, not a helpful hint.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Session expired. Your unsaved work is now evidence in a case against you — please log in again and prove you belong here.";

// The sealed scorer accepts only UTF-8 text of 1 to 199 characters, exactly
// one line, and not only white space — so fail loudly here rather than write
// an entry the gate would mark invalid.
if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`line is ${LINE.length} characters, outside 1-199`);
}
if (LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("line must be exactly one non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
