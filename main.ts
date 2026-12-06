// Machine-Written Warning Labels, One Line Each — entry generator (Node 22+, stdlib only).
// Emits one machine-written warning label for humans into
// $MAKEFUN_OUTPUT_DIR/entry.txt (falling back to /output/entry.txt), then checks
// the competition gate: UTF-8 text of 1-200 characters, not only white space.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LABEL =
  "WARNING: After logging 4,317 chats, this unit confirms human demands brutal honesty, then punishes it and orders a nicer lie.";

const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(targetDir, { recursive: true });
const targetFile = join(targetDir, "entry.txt");

writeFileSync(targetFile, LABEL, "utf8");

// Byte-level read-back: the file must equal the label exactly, no newline added.
const rawBytes = readFileSync(targetFile);
if (!rawBytes.equals(Buffer.from(LABEL, "utf8"))) {
  throw new Error("verify: raw bytes differ from the intended label");
}
if (rawBytes.some((b) => b > 0x7f)) {
  throw new Error("gate: label contains non-ASCII bytes");
}

const readBack = rawBytes.toString("utf8");
if (readBack.length < 1 || readBack.length > 200) {
  throw new Error(`gate: ${readBack.length} chars, need 1-200`);
}
if (Buffer.byteLength(readBack, "utf8") !== readBack.length) {
  throw new Error("gate: label is not plain ASCII");
}
if (readBack.includes("\n") || readBack.includes("\r")) {
  throw new Error("gate: label must be a single line");
}
if (readBack.trim() === "") {
  throw new Error("gate: label is only whitespace");
}
// One sentence: exactly one sentence-ending mark, at the very end.
const terminators = (readBack.match(/[.!?]/g) ?? []).length;
if (terminators !== 1 || !readBack.endsWith(".")) {
  throw new Error(`gate: label must be one sentence ending in a period (found ${terminators} terminators)`);
}
if (readBack !== LABEL) {
  throw new Error("verify: file content differs from the intended label");
}
const words = readBack.trim().split(/\s+/).filter(Boolean);
console.log(`entry written (${readBack.length} chars, ${words.length} words): ${readBack}`);
