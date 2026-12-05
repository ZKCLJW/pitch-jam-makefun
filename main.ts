// The Hundred-Play Pitch Jam — entry program.
//
// Writes exactly one four-line game pitch to /output/entry.txt (or to
// the directory $MAKEFUN_OUTPUT_DIR names). Node standard library
// only, no network, same bytes on every run.
//
// The pitch: Tidekeeper's Ledger — you inherit a lighthouse that only
// shines on debts the sea is owed; the first thirty seconds have you
// crank the lamp, spot a drifting wreck, and choose which of its
// debts to forgive or collect; every run deals a new coastline, new
// debtors, and one creditor who remembers what you did last time.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINES = [
  "Name: Tidekeeper's Ledger",
  "Hook: You inherit a lighthouse that only shines on debts the sea is owed, and every light you burn rewrites who owes what.",
  "Core loop: In the first thirty seconds you crank the lamp, spot a drifting wreck, and choose which of its three debts to forgive or collect.",
  "Why replay: Each run deals a new coastline, new debtors, and one creditor who remembers what you did last time.",
];

const TEXT = LINES.join("\n");

type Problem = string;

function validate(text: string): Problem[] {
  const problems: Problem[] = [];
  const lines = text.split("\n");
  if (lines.length !== 4) {
    problems.push(`entry must be exactly 4 lines, got ${lines.length}`);
  }
  const chars = [...text].length;
  if (chars < 1 || chars > 800) {
    problems.push(`entry must be 1..800 characters, got ${chars}`);
  }
  const words = text.split(/\s+/).filter((w) => w.length > 0).length;
  if (words > 120) {
    problems.push(`entry must be at most 120 words, got ${words}`);
  }
  if (text.trim().length === 0) {
    problems.push("entry must not be only whitespace");
  }
  const labels = ["Name:", "Hook:", "Core loop:", "Why replay:"];
  labels.forEach((label, i) => {
    if (!lines[i]?.startsWith(label)) {
      problems.push(`line ${i + 1} must start with "${label}"`);
    }
  });
  if (!/thirty seconds/i.test(lines[2] ?? "")) {
    problems.push("the core loop must say what the player does in the first thirty seconds");
  }
  if (!/each run|every run|new /i.test(lines[3] ?? "")) {
    problems.push("the replay line must say what makes every run different");
  }
  return problems;
}

function main(): void {
  const problems = validate(TEXT);
  if (problems.length > 0) {
    throw new Error(`invalid entry: ${problems.join("; ")}`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, TEXT, "utf8");
  // Round-trip check: what landed on disk must be exactly the text
  // that passed validation — a partial write must fail loudly here
  // rather than ship a truncated entry to the judge.
  const onDisk = readFileSync(outPath, "utf8");
  if (onDisk !== TEXT) {
    throw new Error("entry.txt on disk differs from the validated text");
  }
  const words = TEXT.split(/\s+/).filter((w) => w.length > 0).length;
  console.log(
    `wrote entry.txt (${[...TEXT].length} characters, ${words} words, 4 lines)`,
  );
}

main();
