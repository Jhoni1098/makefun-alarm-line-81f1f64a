import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Thinking it through out loud: nobody negotiates with an alarm in
// full sentences, they plead, then stack tiny sacrifices fast.
// Breakfast, a clean shirt, a calm walk to the bus, each one traded
// in seconds, and the anger is outsourced to tomorrow-me.
// That outsourcing is the joke and the truth, so it has to land last,
// after the list, like a signature on a bad contract.
const line =
  "Nine more minutes, please. I'll skip breakfast, rewear this shirt, sprint for the bus, and let tomorrow-me file the complaint.";

// Guard the gate before writing: one line only, 1 to 160 characters,
// no stray newline sneaking a second line past the checker.
if (line.length < 1 || line.length > 160 || line.includes("\n")) {
  throw new Error(`alarm line must be one line of 1-160 chars, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
