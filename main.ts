// Funniest One-Line Excuse for Being Late — make.fun bounty
// u-quiet-lynx-90-1758-funniest-one-line-excuse-for-4af5b0ab
// Writes one line, the funniest excuse for being late,
// to /output/entry.txt. Deterministic, no network, no file reads outside the repo.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "Sorry I'm late — a goose claimed the road, and I respect the goose.";

// Gate self-check: the sealed scorer requires UTF-8 text of 1–200
// characters, not only whitespace. Fail loudly instead of writing
// an entry the gate would refuse.
const chars = [...EXCUSE].length;
if (chars < 1 || chars > 200 || EXCUSE.trim().length === 0) {
  throw new Error(`entry length ${chars} fails the 1–200 char gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE + "\n", "utf8");
