// Placard from 3026 — one museum wall card explaining a 2026 household object.
//
// The entry is a single sentence of curatorial copy, written in the flat
// voice of a year-3026 gallery label beside an ordinary countertop appliance.
// The gate accepts 1 to 280 characters of UTF-8 text, so the program checks
// its own placard before writing it: an invalid card fails here, loudly,
// instead of reaching the judge as a zero.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const placard =
  "Countertop air fryer, plastic and steel, 2026: a small convection oven " +
  "with a pull-out basket, in which frozen fries were cooked in circulating " +
  "hot air and described by their owners as fried without oil, the oil " +
  "having been applied earlier at the factory.";

function checkGate(text: string): void {
  if (text.length < 1 || text.length > 280) {
    throw new Error(`placard is ${text.length} characters; the gate allows 1 to 280`);
  }
  if (text.trim().length === 0) {
    throw new Error("placard is only white space");
  }
  // One wall card, one sentence: a single full stop, at the end.
  const stops = [...text].filter((ch) => ch === ".").length;
  if (stops !== 1 || !text.endsWith(".")) {
    throw new Error(`placard must be one sentence ending in a full stop; found ${stops}`);
  }
}

checkGate(placard);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), placard + "\n", "utf8");
console.log(`wrote entry.txt (${placard.length} characters, gate checks passed)`);
