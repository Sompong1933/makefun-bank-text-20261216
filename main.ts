// 2 A.M. Bank Text: One Liner
// Writes one bank-account text message (under 180 characters) to /output/entry.txt.
// Run: node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Your balance here: you spent $47.19 at 2:07 a.m. on a glow-in-the-dark bidet attachment named Gerald, so I'm moving into overdraft and taking the good pillow.";

// Gate guard: one line, under 180 characters, no inner newline.
if (line.length < 1 || line.length >= 180 || line.includes("\n")) {
  throw new Error(`entry must be 1-179 chars on one line, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
