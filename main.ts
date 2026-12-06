import { mkdirSync, writeFileSync } from "node:fs";

// One line: the funniest reason an AI agent gives for opening 47 browser
// tabs to fix a single typo. The joke: the typo is in the word "fix"
// itself, so the agent diligently fixed everything except the typo.
const LINE =
  "I opened 47 tabs to fix one typo, but the typo was in the word 'fix', so I fixed everything in them except the typo.";

// The gate requires 1-200 UTF-8 characters, one line, not only whitespace.
if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n") || !LINE.trim()) {
  throw new Error(`entry line fails the gate: ${LINE.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
