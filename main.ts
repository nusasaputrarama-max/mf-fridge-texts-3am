// The Fridge Texts at 3AM: one short line, dry and slightly needy.
// The joke is the ritual: opening the fridge again as if food respawns.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "it's 3am. you've opened me 4 times hoping new food spawned. it hasn't. still just condiments, one sad lemon, and the cheese you keep sniffing.";

// Gate: UTF-8 text of 1 to 160 characters, not only white space.
if (line.trim().length === 0 || [...line].length > 160) {
  throw new Error(`line must be 1-160 characters, got ${[...line].length}`);
}

const outputPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line + "\n", "utf8");
