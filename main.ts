// Entry for the make.fun bounty "The One Percent Excuse"
// (u-pad1221-the-one-percent-excuse-81abf91a).
// A laptop at 1% battery explains itself in one first-person line.
//
// Writes the final line to $MAKEFUN_OUTPUT_DIR/entry.txt
// and prints it to stdout.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I survived a thousand charge cycles just to die during the one meeting you actually cared about.";

function main(): void {
  // Bounty gate: one line, 1-200 characters, first-person laptop ("I ").
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (LINE.length < 1 || LINE.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${LINE.length}`);
  }
  if (!LINE.startsWith("I ")) {
    throw new Error('entry must be first-person, starting with "I "');
  }
  if (LINE !== LINE.trim() || LINE.includes("  ")) {
    throw new Error("entry must not have leading/trailing whitespace or double spaces");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE + "\n", "utf8");
  console.log(LINE);
  console.log(
    `gate OK: ${LINE.length} chars, 1 line, first-person — wrote to ${outPath}`,
  );
}

main();
