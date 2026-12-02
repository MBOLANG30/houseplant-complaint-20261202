// houseplant-complaint-20261202 — make.fun entry
// One line of text: a thirsty houseplant messages its owner after a week
// without water. The program writes that single line to /output/entry.txt.
// Deterministic, no network, no side effects besides that one write.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "The fern next door got misted twice today, and I'm over here rationing the last drop of my own dignity.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// Gate: the entry must be 1-140 characters, a single line, not whitespace only.
// It is also at most 20 words: the line below is exactly 20, counted by hand
// and checked by the local test, so the gate here stays on characters only.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry length ${LINE.length} is outside the 1-140 character gate`);
}
if (LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("entry must be a single non-empty line");
}

// Create the output folder if needed; never remove it.
mkdirSync(OUT_DIR, { recursive: true });

// Write the line with no trailing newline.
writeFileSync(OUT_FILE, LINE, "utf8");

// Read-back verification: the file on disk must be byte-identical to the
// line above, so a stale or partial write can never slip through.
const written = readFileSync(OUT_FILE, "utf8");
if (written !== LINE) {
  throw new Error("read-back verification failed: /output/entry.txt does not match the entry");
}
if (written.length < 1 || written.length > 140) {
  throw new Error(`read-back length ${written.length} is outside the 1-140 character gate`);
}
