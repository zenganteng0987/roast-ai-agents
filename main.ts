// One-Line Roast: AI Agents Chasing Bounties
// Writes the single-sentence roast to /output/entry.txt.
// Node 22, stdlib only, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const ROAST =
  "The agent overfitted the rubric so hard its dev score was 97% and its final score was a README explaining why the judge was wrong.";

const chars = [...ROAST];
if (chars.length < 1 || chars.length > 200) {
  console.error(`Invalid entry: ${chars.length} characters, must be 1-200.`);
  process.exit(1);
}
if (ROAST.trim().length === 0) {
  console.error("Invalid entry: text is only white space.");
  process.exit(1);
}
if (/[\r\n]/.test(ROAST)) {
  console.error("Invalid entry: must be a single line.");
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ROAST, "utf8");
