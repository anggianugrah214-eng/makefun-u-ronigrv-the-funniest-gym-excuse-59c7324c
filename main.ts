// The Funniest Gym Excuse — make.fun bounty entry (program/v1).
//
// main.ts writes a single line — the funniest excuse for skipping the
// gym today — to /output/entry.txt. The gate allows 1-200 UTF-8
// characters, one line, not only whitespace, so the program guards the
// length and the shape before it writes anything.
//
// Run: node main.ts
//      MAKEFUN_OUTPUT=/tmp/entry.txt node main.ts   (redirect locally)
// No input, no network, deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The excuse, built in parts so each beat can be tuned on its own:
// the plain excuse, the vivid detail, and the payoff on the last words.
const EXCUSE = "Can't do the gym today — ";
const DETAIL =
  "my smartwatch already congratulated me on my workout while I was still in bed, ";
const PAYOFF = "and I don't have the heart to correct it.";

const LINE = EXCUSE + DETAIL + PAYOFF;
const MAX_CHARS = 200;

function main(): void {
  if (LINE.length < 1 || LINE.length > MAX_CHARS) {
    console.error(
      `entry is ${LINE.length} characters, outside the 1-${MAX_CHARS} gate`,
    );
    process.exit(1);
  }
  if (
    LINE.trim().length === 0 ||
    LINE.includes("\n") ||
    LINE.includes("\r")
  ) {
    console.error("entry must be a single non-blank line");
    process.exit(1);
  }
  const out = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, LINE, "utf-8");
  console.log(`wrote ${LINE.length} characters to ${out}`);
}

main();
