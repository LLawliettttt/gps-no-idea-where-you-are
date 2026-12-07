// The GPS Has No Idea Where You Are — make.fun entry
// Writes exactly one joke line, in the voice of a GPS unit speaking
// to a driver who is completely lost, to /output/entry.txt.
// Deterministic: no network, no randomness, no secrets, no files
// outside this repository.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ARRIVAL =
  "You have reached your destination: the middle of nowhere.";
const ETA = "Estimated time to anywhere is forty-five minutes.";

function buildLine(): string {
  return [ARRIVAL, ETA].join(" ");
}

function writeEntry(text: string): void {
  const outPath = "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, text, "utf8");
}

writeEntry(buildLine());
