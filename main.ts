import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Voice: the router itself, apologising for a bedtime it enforced by mistake.
// Twist: the parental-controls rule landed on the parent, not the kid.
const line =
  "Sorry, I grounded you — you set parental controls for your kid, I grabbed the wrong MAC address, and since 9:00 p.m. you are legally nine.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
