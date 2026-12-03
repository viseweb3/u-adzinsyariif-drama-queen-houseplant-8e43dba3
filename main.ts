import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Drama Queen Houseplant — the most dramatic, funniest single line a houseplant
// nobody has watered could say, in the plant's own voice, about the neglect.
const ENTRY =
  "Day twelve without water: I've gone from houseplant to haunted house — the spider in my pot is now my emergency contact.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// The gate allows 1 to 140 characters; refuse to write anything longer.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${ENTRY.length} chars, outside the 1-140 gate`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
