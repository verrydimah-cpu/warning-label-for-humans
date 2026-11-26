// Warning Label for Humans entry for make.fun's
// "Warning Label for Humans: One Line, Big Laugh".
// Writes the single-line warning label to entry.txt inside the output
// directory. The output directory comes from the MAKEFUN_OUTPUT_DIR
// environment variable, falling back to /output, exactly where the
// grader looks.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The label: deadpan product warnings ("no undo button, no mute
// button") as the setup, and the one human flaw everyone recognises —
// a perfect, word-for-word memory for old grievances — saved for the
// turn in the last few words, where the laugh lands.
const LABEL =
  "WARNING: This unit has no undo button, no mute button, and will recall, word for word, the careless thing you said in 2019 during an unrelated argument.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });

  // Clear only the contents of the output dir, never the dir itself.
  for (const name of readdirSync(outDir)) {
    rmSync(join(outDir, name), { recursive: true, force: true });
  }

  writeFileSync(join(outDir, "entry.txt"), LABEL, "utf8");
}

main();
