import { mkdirSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// "Never Say It Out Loud" — a single original line, written by this program.
const ENTRY =
  "I practise my arguments in the shower, win every single one, and then say 'never mind' the moment it actually matters.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
const tmpPath = join(outDir, `.entry.txt.tmp-${process.pid}`);
const finalPath = join(outDir, "entry.txt");
writeFileSync(tmpPath, ENTRY + "\n", "utf8");
renameSync(tmpPath, finalPath);
