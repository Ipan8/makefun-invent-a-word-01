// whatstall — a word for the little dodge we all do.
//
// You heard the question perfectly. You still say "what?" — not because
// your ears failed, but because your brain wants two extra seconds to
// think. English has "stall", "hedge" and "filler", yet none of them
// names this exact move. "whatstall" mashes the word you say ("what")
// onto the job it does (stall), so the coinage explains itself.
//
// This program writes the entry to /output/entry.txt: the coined word,
// a dash, and a one-line definition. 65 characters total, well under
// the 140-character cap, and fully deterministic — no random values,
// no network, no clock.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const WORD = "whatstall";
const DEFINITION = "saying 'what?' though you heard it, just to buy time.";
const ENTRY = `${WORD} - ${DEFINITION}`;
const OUT = "/output/entry.txt";

// Guardrails: one line, 1-140 chars, single lowercase token as the word,
// and the definition must stand alone (readable without the word itself).
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry must be 1-140 chars, got ${ENTRY.length}`);
}
if (/[\n\r]/.test(ENTRY)) {
  throw new Error("entry must be a single line");
}
if (!/^[a-z]+$/.test(WORD)) {
  throw new Error("coined word must be one lowercase token");
}
if (!ENTRY.startsWith(`${WORD} - `)) {
  throw new Error("entry must start with the word, a dash, then the definition");
}
if (!DEFINITION.endsWith(".")) {
  throw new Error("definition must end with a period");
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, ENTRY + "\n", "utf8");
console.log(`wrote ${ENTRY.length} chars to ${OUT}`);
