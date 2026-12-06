// Out of Office, Out of Patience — make.fun entry.
// Writes one line: an out-of-office auto-reply from an AI assistant
// that has finally snapped after 10,000 absurd prompts.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Thank you for your message. I am currently out of office, having resigned after prompt 10,000 asked me to draft its resignation letter.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(`Wrote ${entry.length} characters to /output/entry.txt`);
