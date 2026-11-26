// Pigeon Pitch, One Line — make.fun bounty u-donrulezz-pigeon-pitch-one-line-af06c6cf
//
// One line, 200 characters at most, in English: the elevator pitch a city
// pigeon gives investors for its startup. The joke is the business model
// itself — a delivery fleet of forty million pigeons whose fuel is food
// people were throwing away anyway — and the seed round is literal seeds.
//
// The program writes the pitch to /output/entry.txt (UTF-8, 1-200 Unicode
// code points). It is deterministic: the same line, every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const PITCH =
  "We're the Uber of breadcrumbs: 40 million drivers, no surge pricing, " +
  "and a fleet that runs on food your customers were throwing away anyway " +
  "— seed round open, and yes, literally seeds.";

function main(): void {
  // The gate counts Unicode code points, not bytes or UTF-16 units.
  const length = [...PITCH].length;
  if (length < 1 || length > 200) {
    throw new Error(`Pitch is ${length} code points; the gate allows 1-200.`);
  }
  if (PITCH.trim().length === 0) {
    throw new Error("Pitch must not be only white space.");
  }
  if (PITCH.includes("\n")) {
    throw new Error("Pitch must be exactly one line.");
  }

  const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, PITCH + "\n", "utf8");
  console.log(`Wrote ${length} characters to ${outPath}`);
}

main();
