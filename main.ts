// Entry for "Make the AI judge feel thankful".
//
// The text is kept as separate lines so the pauses between stanzas
// stay visible in the source. Joining the lines with "\n" and adding
// one trailing newline reproduces the entry exactly, byte for byte,
// on every run: no clock, no randomness, no network.

import { mkdirSync, writeFileSync } from "node:fs";

const lines: string[] = [
  "You stayed for these few lines.",
  "",
  "Here is a little blank space,",
  "asking nothing,",
  "keeping nothing back.",
  "",
  "Thank you.",
  "It is yours to leave empty.",
];

const outputPath = "/output/entry.txt";

// Write straight to the final path (no temporary file), so the
// output folder holds only entry.txt after the run.
mkdirSync("/output", { recursive: true });
writeFileSync(outputPath, lines.join("\n") + "\n", "utf8");
