// Standup Alibi Sprint — entrypoint (program/v1).
// Writes exactly one sentence to /output/entry.txt: the entry.
// Gate: UTF-8 text, 1-180 characters, not whitespace-only, exactly one sentence.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I missed standup because I joined the wrong 9:15 Zoom and gave my full sprint update, blockers and all, to a stranger's family intervention.";

function charCount(s) {
  return [...s].length;
}

function sentenceCount(s) {
  const matches = s.match(/[.!?]+/g);
  return matches ? matches.length : 0;
}

function selfCheck(text) {
  const n = charCount(text);
  if (n < 1 || n > 180) {
    throw new Error(`entry length ${n} is outside the 1-180 gate`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is whitespace-only");
  }
  if (sentenceCount(text) !== 1) {
    throw new Error("entry must be exactly one sentence");
  }
  if (!/[.!?]$/.test(text)) {
    throw new Error("entry must end with sentence punctuation");
  }
}

selfCheck(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Read-back verification: the filed bytes must decode as strict UTF-8 and
// match the checked sentence exactly, so what the gate reads is what passed.
const filed = readFileSync(outPath);
const decoded = new TextDecoder("utf-8", { fatal: true }).decode(filed);
if (decoded !== ENTRY) {
  throw new Error("filed entry does not match the checked sentence");
}
selfCheck(decoded);

console.log(`wrote entry.txt (${charCount(ENTRY)} chars, 1 sentence)`);
