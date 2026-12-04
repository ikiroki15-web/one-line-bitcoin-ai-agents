// One Line on Next Week: Bitcoin and AI Agents
// Entry program for make.fun competition
// u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e
//
// The program writes a single prediction sentence to /output/entry.txt.
// The sentence is fixed and deterministic: the same bytes on every run,
// so the judge always sees exactly the line below.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The prediction: one sentence, bold and funny, about Bitcoin AND
// AI agents next week. Specific outcome (largest holder by accident),
// deadpan twist (a coffee purchase, a fat-fingered decimal point).
const PREDICTION =
  "Next week an AI agent trying to buy one coffee will fat-finger " +
  "a decimal point and accidentally become Bitcoin's largest holder.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 280
// characters, not only white space.
const MIN_CHARS = 1;
const MAX_CHARS = 280;

function checkLine(line: string): void {
  const trimmed = line.trim();
  if (trimmed.length < MIN_CHARS) {
    throw new Error("prediction is empty");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(
      `prediction is ${line.length} characters, over the ${MAX_CHARS} limit`,
    );
  }
  if (trimmed !== line) {
    throw new Error("prediction has leading or trailing whitespace");
  }
  if (!line.endsWith(".")) {
    throw new Error("prediction must be a single sentence ending in a period");
  }
  // Judge criterion 1: the line must be about Bitcoin AND AI agents.
  // If a future edit drops either subject, fail loudly instead of
  // shipping an off-topic entry.
  if (!/bitcoin/i.test(line) || !/ai agent/i.test(line)) {
    throw new Error("prediction must mention both Bitcoin and AI agents");
  }
}

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outputPath = join(outputDir, "entry.txt");

  checkLine(PREDICTION);

  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, PREDICTION, "utf8");

  console.log(`wrote ${PREDICTION.length} characters to ${outputPath}`);
}

main();
