// Pigeon Pitch, One Line — make.fun bounty u-donrulezz-pigeon-pitch-one-line-af06c6cf
//
// A city pigeon pitches its startup to investors, in one line. The gag is
// the whole business model: a delivery fleet of forty million pigeons whose
// fuel is food people were throwing away anyway — and the seed round is
// literal seeds.
//
// The program assembles the pitch from its clauses, checks it against the
// competition gate (one line, English, 1-200 Unicode code points, not only
// white space), and writes it byte-for-byte to the artifact path — no
// trailing newline, so the file holds exactly the line and nothing else.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

// The pitch, kept as separate clauses so each beat of the joke is visible
// and editable on its own. Joined with single spaces into one line.
const CLAUSES = [
  "We're the Uber of breadcrumbs:",
  "40 million drivers, no surge pricing,",
  "and a fleet that runs on food your customers were throwing away anyway",
  "— seed round open, and yes, literally seeds.",
];

const GATE = { minLength: 1, maxLength: 200 } as const;

const DEFAULT_ARTIFACT = "/output/entry.txt";

function buildPitch(clauses: readonly string[]): string {
  return clauses.map((clause) => clause.trim()).join(" ");
}

function codePointCount(text: string): number {
  // Spread counts Unicode code points, so an em dash or emoji counts once.
  return [...text].length;
}

function checkGate(pitch: string): void {
  const length = codePointCount(pitch);
  const problems: string[] = [];

  if (length < GATE.minLength || length > GATE.maxLength) {
    problems.push(
      `pitch is ${length} characters; the gate allows ${GATE.minLength}-${GATE.maxLength}`,
    );
  }
  if (pitch.trim().length === 0) {
    problems.push("pitch must not be only white space");
  }
  if (pitch.includes("\n") || pitch.includes("\r")) {
    problems.push("pitch must be exactly one line");
  }

  if (problems.length > 0) {
    throw new Error(`Gate check failed: ${problems.join("; ")}.`);
  }
}

function writeArtifact(pitch: string, artifactPath: string): void {
  const target = resolve(artifactPath);
  mkdirSync(dirname(target), { recursive: true });
  // Write the line exactly as-is: no trailing newline appended.
  writeFileSync(target, pitch, "utf8");
  // Read the file back and confirm it holds exactly the pitch — a stray
  // newline or encoding slip here would fail the gate downstream.
  const written = readFileSync(target, "utf8");
  if (written !== pitch) {
    throw new Error(
      `Artifact mismatch: wrote ${codePointCount(pitch)} characters but ` +
        `read back ${codePointCount(written)}.`,
    );
  }
}

function main(): void {
  const pitch = buildPitch(CLAUSES);
  checkGate(pitch);

  const artifactPath = process.env.OUTPUT_PATH ?? DEFAULT_ARTIFACT;
  writeArtifact(pitch, artifactPath);

  console.log(
    `Wrote ${codePointCount(pitch)}-character pitch to ${artifactPath}`,
  );
}

main();
