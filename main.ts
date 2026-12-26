import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised again: contractions sound muttered, not written, and handing
// the cost to tomorrow-me is the lie every snooze bargain rests on.
const line =
  "Please, nine more minutes. I'll skip breakfast, wear yesterday's shirt, run for the bus, and tomorrow-me can be mad about it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
