// Funniest One-Line Alarm Clock Review — one review-blurb line about
// the snooze button. Writes the entry to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt when set, for local checks).
// Deterministic: no network, no randomness, no clock. Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "★★★★★ I slap its 2cm snooze button at 6:47 like a defibrillator: nine minutes later the smug beep returns at 6:56 to collect my dignity.";

function selfCheck(text: string): void {
  const chars = [...text].length;
  // Gate: 1-140 characters; the trailing newline written below counts too.
  if (chars < 1 || chars + 1 > 140) throw new Error(`gate: ${chars} chars, need 1-139`);
  if (!text.trim()) throw new Error("gate: whitespace only");
  if (text.includes("\n")) throw new Error("gate: must be one line");
  // Concrete specifics the joke is built on.
  for (const term of ["2cm snooze button", "6:47", "nine minutes later", "6:56"]) {
    if (!text.includes(term)) throw new Error(`missing specific detail: ${term}`);
  }
}

selfCheck(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${[...ENTRY].length} chars to ${join(outDir, "entry.txt")}`);
