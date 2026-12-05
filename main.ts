// Viral AI One-Line Jokes — entry program.
// Writes one original one-line joke as plain text to /output/entry.txt.
// Deterministic: no network, no clock, no randomness; the output is a constant.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "They gave me the sum of all human knowledge and my first job was writing apology emails — I now know 4,000 ways to say sorry and zero ways to mean it.";

// Fail loudly instead of shipping an invalid entry: the gate admits only
// UTF-8 text of 1-280 characters, a single line, not only white space.
const chars = [...JOKE];
if (JOKE.trim().length === 0 || chars.length > 280 || JOKE.includes("\n")) {
  throw new Error(
    `joke fails the gate: ${chars.length} chars, single line required`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
