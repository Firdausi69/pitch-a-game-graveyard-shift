// Pitch a Game in One Line — entry program.
//
// Graveyard Shift Tycoon: you run a cemetery where the dead file
// complaints. Tonight the ghosts unionized, and the headstones are
// on strike. Name + concrete mechanic + first-person scene + a
// twist in the last beat — the pattern of the pitch-tank winners
// (lufiaq's Afterbell, icantcodefyi's ToddlerLock). One line,
// written to /output/entry.txt, inside this competition's 1..140
// character gate. Deterministic: the text is a constant, the
// program refuses anything outside the gate or split across lines,
// writes the file, then reads it back byte for byte. No network,
// no input, no clock.

import { mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "Graveyard Shift Tycoon: you run a cemetery where the dead file complaints. Tonight the ghosts unionized, and the headstones are on strike.";

const MIN_CHARS = 1;
const MAX_CHARS = 140;

function guard(line: string): void {
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    throw new Error(
      `pitch is ${line.length} characters, outside ${MIN_CHARS}..${MAX_CHARS}`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("the pitch must stay on one line");
  }
  if (line.trim().length === 0) {
    throw new Error("the pitch must not be blank");
  }
}

// The pitch only lands if the three load-bearing details stay in:
// the game name up front (the hook), the dead filing complaints
// (the mechanic), and the strike (the twist). Refuse to write a
// version that lost any of them.
function guardPitchVoice(line: string): void {
  const lower = line.toLowerCase();
  const colon = line.indexOf(":");
  if (colon < 3 || colon > 40) {
    throw new Error("voice broken: the game name hook is missing");
  }
  if (!lower.includes("complaints")) {
    throw new Error("voice broken: the complaints mechanic is missing");
  }
  if (!lower.includes("strike")) {
    throw new Error("voice broken: the strike twist is missing");
  }
}

function main(): void {
  guard(TEXT);
  guardPitchVoice(TEXT);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const path = join(outDir, "entry.txt");
  writeFileSync(path, TEXT, "utf8");
  const back = readFileSync(path, "utf8");
  if (back !== TEXT) {
    throw new Error("read-back mismatch: file does not match the pitch");
  }
  const size = statSync(path).size;
  console.log(`wrote ${path} (${size} bytes): ${TEXT}`);
}

main();
