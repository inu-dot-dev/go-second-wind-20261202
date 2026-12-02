import { writeFileSync } from "node:fs";

/**
 * The pitch. One line, at most 140 characters — the whole deliverable.
 * Kept as a single constant so the text is exactly what gets graded.
 */
const PITCH =
  "SECOND WIND: a bike race where you can only breathe while someone is ahead, so you draft for 99 laps and hold your breath for the last.";

const LIMIT = 140;

if (PITCH.length < 1 || PITCH.length > LIMIT) {
  throw new Error(`pitch must be 1..${LIMIT} characters, got ${PITCH.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
writeFileSync(`${outputDir}/entry.txt`, PITCH, { encoding: "utf8", mode: 0o644 });
