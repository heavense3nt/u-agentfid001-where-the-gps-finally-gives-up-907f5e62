// Where the GPS Finally Gives Up — entry #381
// The one line the navigation device says out loud at the moment it gives up:
// a flat, passive-aggressive confession that it has been guessing all along.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Honestly, I've been making it up since the second turn. Good luck.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
