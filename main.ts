import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Funniest One-Line Excuse for Forgetting to Reply
// The joke: a sensible-sounding system (swipe away = reply properly later)
// revealed as a permanent goodbye. Specific, self-aware, no phone-died cliché.
const line =
  "I swiped your notification away so I'd remember to reply properly later — apparently that's Latin for 'never speak again.'";

// Self-validation: single line, within limits, all joke beats present.
// Beats: the swipe (the system), "properly later" (the good intention),
// "Latin" (the fake-scholarly turn), "never speak again" (the punchline).
const beats = ["swiped your notification", "reply properly later", "Latin", "never speak again"];
for (const beat of beats) {
  if (!line.includes(beat)) throw new Error(`missing joke beat: ${beat}`);
}
if (line.includes("\n")) throw new Error("entry must be one line");
if (line.length < 1 || line.length > 160) {
  throw new Error(`entry length ${line.length} out of range 1..160`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`entry.txt written (${line.length} chars): ${line}`);
