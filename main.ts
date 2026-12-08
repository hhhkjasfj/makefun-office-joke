// The Office One-Liner Open — entry for make.fun.
// Writes one joke about office life to /output/entry.txt (1-280 UTF-8 chars).
// Node 22, no dependencies. Run: node main.ts
import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";

const JOKE =
  "I bought the office coffee machine a birthday card — it's the only coworker who never books a meeting, never misses a deadline, and still gets blamed when nothing works.";

// Guard the gate before writing: one line, 1-280 characters, no trailing newline.
if (JOKE.length < 1 || JOKE.length > 280 || JOKE.endsWith("\n")) {
  throw new Error(`joke must be 1-280 chars with no trailing newline, got ${JOKE.length}`);
}

mkdirSync("/output", { recursive: true });
// Atomic write: write to a temp file first, then rename, so a crash can never
// leave a half-written entry.txt behind. Then read it back and verify the
// bytes on disk are exactly the joke (no trailing newline added).
const TMP = "/output/.entry.txt.tmp";
writeFileSync(TMP, JOKE, "utf8");
renameSync(TMP, "/output/entry.txt");
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== JOKE) {
  throw new Error("entry.txt does not match the joke");
}
console.log(JOKE);
