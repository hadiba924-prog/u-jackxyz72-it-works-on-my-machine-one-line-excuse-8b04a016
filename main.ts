import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Because my ad blocker was hiding the cookie banner parked on top of Checkout — it only broke at 9:06 a.m. when our CEO tried to buy our own socks live.";

function validateEntry(value: string): void {
  const charCount = [...value].length;
  if (charCount < 1 || charCount > 200) {
    throw new Error(`entry must be 1-200 characters, got ${charCount}`);
  }
  if (value.includes("\n") || value.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (value !== value.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
}

validateEntry(line);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
