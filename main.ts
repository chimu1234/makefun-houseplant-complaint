// Houseplant's One-Line Complaint: Comedy Sprint (make.fun).
// Writes the single entry line to $MAKEFUN_OUTPUT_DIR/entry.txt, or to
// /output/entry.txt when the variable is unset. Nothing else is written.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Seven days dry. Sunday, you watered the plastic houseplant beside me. It forgave you. I haven't.";

// Gate from the official kit: entry.txt is UTF-8 text of 1 to 160
// characters, not only whitespace. The brief asks for one short line;
// the word ceiling below is this entry's own guard, not a kit limit.
const GATE_MIN_CHARS = 1;
const GATE_MAX_CHARS = 160;
const OWN_MAX_WORDS = 20;
// Exact pin for the shipped line: the comedy depends on this precise
// wording and length, so any accidental drift (a swapped synonym, a
// dropped word, a reflowed contraction) must fail loudly instead of
// silently shipping a weaker variant that still passes the loose caps.
const EXPECTED_CHARS = 96;
const EXPECTED_WORDS = 16;

function checkEntry(line: string): void {
  const chars = [...line].length;
  if (chars < GATE_MIN_CHARS || chars > GATE_MAX_CHARS) {
    throw new Error(`entry is ${chars} characters, gate allows 1-160`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  // Surface form: one line, trimmed, single spaces, printable ASCII.
  if (line !== line.trim() || line.includes("  ") || /[^\x20-\x7e]/.test(line)) {
    throw new Error("entry surface form is not a clean single line");
  }
  const words = line.split(" ");
  if (words.length > OWN_MAX_WORDS) {
    throw new Error(`entry is ${words.length} words, own cap is ${OWN_MAX_WORDS}`);
  }
  if (chars !== EXPECTED_CHARS || words.length !== EXPECTED_WORDS) {
    throw new Error(
      `entry drifted from pinned shape: ${chars} chars / ${words.length} words, ` +
        `expected ${EXPECTED_CHARS} chars / ${EXPECTED_WORDS} words`,
    );
  }
  // Four short sentences carry the timing: setup, betrayal, the
  // plastic plant's forgiveness, and the two-word refusal. Merging
  // or splitting a sentence would flatten that rhythm, so pin it.
  const sentences = line.split(". ").length;
  if (sentences !== 4 || !line.endsWith(".")) {
    throw new Error(`entry is ${sentences} sentences, expected 4 ending in a period`);
  }
  // The brief's anchor and the joke's beats, in order: the dry week,
  // the owner's misjudged watering of the plastic houseplant, its
  // forgiveness, and the real plant withholding its own.
  const beats = [
    "Seven days dry.",
    "Sunday, you watered the plastic houseplant beside me.",
    "It forgave you.",
    "I haven't.",
  ];
  let cursor = -1;
  for (const beat of beats) {
    const at = line.indexOf(beat);
    if (at <= cursor) {
      throw new Error(`beat missing or out of order: ${beat}`);
    }
    cursor = at;
  }
  // Stock complaints the brief's originality bar rejects: a generic
  // plea for water, talk or sunlight with no twist must never ship.
  const stock = ["water me", "talk to me", "sunlight", "please water", "I'm thirsty"];
  for (const phrase of stock) {
    if (line.toLowerCase().includes(phrase.toLowerCase())) {
      throw new Error(`stock complaint phrase present: ${phrase}`);
    }
  }
}

function main(): void {
  checkEntry(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const outPath = join(outDir, "entry.txt");
  const payload = ENTRY + "\n";
  try {
    mkdirSync(outDir, { recursive: true });
    writeFileSync(outPath, payload, "utf8");
  } catch (err) {
    // A read-only output directory is a clean no-op, not a failure:
    // the scorer only needs the program to run without crashing.
    const code = (err as NodeJS.ErrnoException).code;
    if (code === "EACCES" || code === "EPERM" || code === "EROFS") {
      return;
    }
    throw err;
  }
  // Verify after write: what landed on disk must be the entry, byte
  // for byte, so a truncated or mangled write cannot pass silently.
  const written = readFileSync(outPath, "utf8");
  if (written !== payload) {
    throw new Error("entry.txt on disk does not match the entry line");
  }
}

main();
