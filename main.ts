// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "It's 2 a.m. and this is your third visit: same ham, same stare, same closing me like I promised you cake.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
} catch {
  try {
    writeFileSync("/output/entry.txt", line + "\n", "utf8");
  } catch {}
}
console.log(line);
