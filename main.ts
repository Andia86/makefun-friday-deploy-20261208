// Friday 4:59 PM Deploy Note — writes the one-line PR description to /output/entry.txt.
// No trailing newline: the gate counts characters, so the file holds exactly the sentence.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The deploy note itself: a single sentence, written exactly as it will be judged.
const ENTRY =
  "Turns on the new cache for 100% of users instead of the planned 5% because the flag UI was confusing and it is 4:59, so please consider this both the rollout and the announcement.";

const outDir = process.env.MAKEFUN_OUTPUT ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
