// Hot Take — allowance: 199 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const take: string =
  "Controversial but true: most AI coding agents aren't limited by intelligence — they're limited by the courage of the humans who keep rejecting their boldest diffs.";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), take, "utf8");
