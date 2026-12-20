import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The alarm clock after the fifth snooze: it is not even angry
// about being ignored, it is jealous. The coffee maker showed
// up on time at 6:10, and now it is the one drinking alone
// and judging the owner -- a job the clock had claimed.

const MAX_ENTRY_CHARS = 139;
const OUTPUT_PATH = process.env.OUTPUT_PATH ?? "/output/entry.txt";

const ENTRY =
  "Snooze #5: your coffee maker showed up at 6:10 and is now drinking alone, judging you — that was supposed to be my job.";

function validateEntry(entry: string): void {
  if (entry.length < 1 || entry.length > MAX_ENTRY_CHARS) {
    throw new Error(`entry must be 1-${MAX_ENTRY_CHARS} characters`);
  }
  if (entry.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("entry must be one line only");
  }
  if (entry !== entry.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (/https?:\/\//i.test(entry)) {
    throw new Error("entry must not contain links");
  }
  if (!/[.!?]$/.test(entry)) {
    throw new Error("entry must end with sentence punctuation");
  }
  if (!entry.startsWith("Snooze #5:")) {
    throw new Error("entry must open as the fifth-snooze text");
  }
}

function writeEntry(entry: string): void {
  validateEntry(entry);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, entry, "utf8");
  console.log(entry);
}

writeEntry(ENTRY);
