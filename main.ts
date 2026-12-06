// Last Slice, One Line — make.fun entry (program/v1).
//
// Writes one line, in the voice of the last slice of pizza nobody took,
// to $OUTPUT_DIR/entry.txt (default /output). The line is 132 characters:
// the room argued about the slice's pineapple for twenty minutes, then
// closed the lid — and the slice answers back: it is not dinner, it is
// the verdict nobody wanted to eat. Concrete detail (pineapple, twenty
// minutes, the lid), one voice, punch at the end, and a fresh angle that
// sidesteps the obvious cold-cheese / nobody-loves-me complaint.
//
// Deterministic: the same bytes on every run. The program never deletes
// the output directory itself, only its known file, and it verifies the
// written bytes by read-back: 1-140 character gate, not-only-whitespace,
// a pinned 135-byte length (132 chars + one trailing newline), and a
// pinned sha256.

import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "They argued about my pineapple for twenty minutes, then closed the lid on me — I'm not dinner, I'm the verdict nobody wanted to eat.";

const EXPECTED_BYTES = 135;
const EXPECTED_CHARS = 132;
const EXPECTED_SHA256 =
  "2f3f63aaee60ad05c1af61cdda6dcdd53300c12a76c8148739ca8ab10669898e";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");

// Remove only our known file, never the output directory itself.
rmSync(outPath, { force: true });

const bytes = Buffer.from(LINE + "\n", "utf8");
writeFileSync(outPath, bytes);

// Verify by read-back.
const back = readFileSync(outPath);
if (back.length !== EXPECTED_BYTES) {
  throw new Error(`entry.txt is ${back.length} bytes, expected ${EXPECTED_BYTES}`);
}
if (createHash("sha256").update(back).digest("hex") !== EXPECTED_SHA256) {
  throw new Error("entry.txt sha256 mismatch");
}
const text = back.toString("utf8");
const line = text.slice(0, -1);
if (line.length !== EXPECTED_CHARS) {
  throw new Error(`entry line is ${line.length} chars, expected ${EXPECTED_CHARS}`);
}
if (line !== line.trim()) {
  throw new Error("entry line has leading or trailing whitespace");
}
if (text.length < 1 || text.length > 140) {
  throw new Error(`entry text is ${text.length} chars, outside the 1-140 gate`);
}
if (text.trim().length === 0) {
  throw new Error("entry text is only whitespace");
}
if (text.trim().includes("\n") || text.trim().includes("\r")) {
  throw new Error("entry text must be a single line");
}
if (!text.endsWith("\n") || text.endsWith("\n\n")) {
  throw new Error("entry text must end with exactly one trailing newline");
}

console.log(`wrote ${outPath} (${back.length} bytes, sha256 ${EXPECTED_SHA256.slice(0, 12)}...)`);
