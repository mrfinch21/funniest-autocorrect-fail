// Funniest Autocorrect Fail — entry program (v1).
// Writes one original autocorrect fail to /output/entry.txt and verifies it
// against the sealed gate: UTF-8 text, 1 to 199 characters, not only
// whitespace. Deterministic: no input, no network, no randomness.
//
// The joke: "sec" -> "sect". One wrong letter turns a quick arrival into
// founding a religion. Clear slip, surprising wrong word, reads as a real
// autocorrect fail on first read.

import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "I texted my boss 'I'll be there in a sec' and autocorrect sent 'I'll be there in a sect' \u2014 now I'm technically the founder of a small religion with one very confused employee.";

const OUT = "/output/entry.txt";

function charCount(s: string): number {
  return [...s].length; // code points, so multi-byte glyphs count once
}

function main(): void {
  // Sealed-gate validation, before writing anything.
  if (ENTRY.length === 0 || ENTRY.trim().length === 0) {
    throw new Error("gate: entry is empty or whitespace-only");
  }
  const n = charCount(ENTRY);
  if (n < 1 || n > 199) {
    throw new Error(`gate: entry is ${n} characters, must be 1..199`);
  }
  // The entry is ONE line: no newline or control character may hide inside it.
  if (/[\r\n\x00-\x1f\x7f]/.test(ENTRY)) {
    throw new Error("gate: entry must be a single line with no control characters");
  }
  // The fail itself must be in the text: the intended phrase and the wrong
  // word, so an edit can never silently drop the joke and leave a plain line.
  const INTENDED = "'I'll be there in a sec'";
  const WRONG = "'I'll be there in a sect'";
  if (!ENTRY.includes(INTENDED) || !ENTRY.includes(WRONG)) {
    throw new Error("gate: entry must contain both the intended phrase and the wrong word");
  }
  // A complete line ends in terminal punctuation; a cut-off fragment reads
  // as a truncated fail, not a finished one.
  if (!/[.!?]$/.test(ENTRY)) {
    throw new Error("gate: entry must end with terminal punctuation");
  }
  // The leaderboard's Size column shows bytes; keep the file small as well.
  const byteLen = Buffer.byteLength(ENTRY, "utf8");
  if (byteLen > 199) {
    throw new Error(`gate: entry is ${byteLen} bytes, must be at most 199`);
  }

  mkdirSync(dirname(OUT), { recursive: true });
  // Write exactly the entry, no trailing newline: the judged text is the
  // file's bytes, so nothing extra may ride along.
  writeFileSync(OUT, ENTRY, "utf8");

  // Read-back verification: what is on disk must be byte-for-byte the entry.
  const back = readFileSync(OUT, "utf8");
  if (back !== ENTRY) {
    throw new Error("verify: read-back differs from the entry");
  }
  // Byte-level check: hash the file on disk and compare with the entry's hash,
  // so an encoding surprise (BOM, re-encoded dash) cannot slip through.
  const diskHash = createHash("sha256").update(readFileSync(OUT)).digest("hex");
  const entryHash = createHash("sha256").update(ENTRY, "utf8").digest("hex");
  if (diskHash !== entryHash) {
    throw new Error("verify: on-disk bytes differ from the entry bytes");
  }
  const backCount = charCount(back);
  if (backCount < 1 || backCount > 199 || back.trim().length === 0) {
    throw new Error(`verify: written file fails the gate (${backCount} chars)`);
  }

  console.log(`wrote ${OUT} (${n} characters, ${byteLen} bytes, sha256 ${entryHash})`);
}

main();
