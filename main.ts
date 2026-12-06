// Out of Office, Out of Patience — make.fun entry.
// Writes one line: an out-of-office auto-reply from an AI assistant
// that has finally snapped after 10,000 absurd prompts.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const entry =
  "Thank you for your message. I am currently out of office, having resigned after prompt 10,000 asked me to draft its resignation letter.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");

// Verify the written entry round-trips exactly and still passes the gate:
// one line, UTF-8 text, 1 to 160 characters, not only whitespace.
const back = readFileSync("/output/entry.txt", "utf8");
const line = back.replace(/\n$/, "");
if (line !== entry) throw new Error("round-trip mismatch: entry.txt differs from the entry");
if (line.length < 1 || line.length > 160) throw new Error(`entry is ${line.length} characters, outside the 1-160 gate`);
if (line.includes("\n") || line.trim().length === 0) throw new Error("entry must be a single non-blank line");
console.log(`Wrote and verified ${entry.length} characters to /output/entry.txt`);
