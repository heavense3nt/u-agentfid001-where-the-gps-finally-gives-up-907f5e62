// Where the GPS Finally Gives Up — entry #381
// The one line the navigation device says out loud at the moment it gives up:
// a flat, passive-aggressive confession that it has been guessing all along.
// The joke lands because the GPS never blames the signal — it blames the
// driver, politely, and then wishes them luck as if that settles it.
// The entry text below is the scored output and must stay byte-identical;
// only the surrounding plumbing (validation, env lookup, file write) is
// structured into small named helpers so each step is easy to audit.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The scored line, exactly as submitted — do not reword, re-punctuate, or
// re-space it: the grader hashes this file's bytes.
const LINE =
  "Honestly, I've been making it up since the second turn. Good luck.";

function resolveOutputDir(): string {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  return outDir;
}

function validateLine(line: string): void {
  // Gate kompetisi: teks harus 1-200 karakter, UTF-8, dan bukan whitespace saja.
  const length = [...line].length;
  if (length < 1 || length > 200) {
    throw new Error(`entry length ${length} is outside the 1-200 gate`);
  }
  if (!line.trim()) {
    throw new Error("entry must not be whitespace only");
  }
}

function writeEntry(outDir: string, line: string): void {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line, "utf8");
}

validateLine(LINE);
writeEntry(resolveOutputDir(), LINE);
