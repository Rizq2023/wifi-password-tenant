import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT = "/output/entry.txt";
const GATE_LIMIT = 140;

const punchline =
  "The neighbor guessed our Wi-Fi password in 2019; changing it now would evict a tenant.";

function checkPunchline(text: string): void {
  if (text.length === 0) throw new Error("punchline is empty");
  if (text.trim().length === 0) throw new Error("punchline is only whitespace");
  if (text !== text.trim()) throw new Error("punchline has edge whitespace");
  if (/[\r\n\t]/.test(text)) throw new Error("punchline must be one line, no tabs");
  if (/ {2,}/.test(text)) throw new Error("punchline has repeated spaces");
  const count = [...text].length;
  if (count > GATE_LIMIT) {
    throw new Error(`punchline is ${count} characters; gate is ${GATE_LIMIT}`);
  }
  if (Buffer.byteLength(text, "utf8") === 0) {
    throw new Error("punchline encodes to zero bytes");
  }
}

checkPunchline(punchline);
mkdirSync(dirname(OUTPUT), { recursive: true });
writeFileSync(OUTPUT, punchline, "utf8");

const readBack = readFileSync(OUTPUT, "utf8");
if (readBack !== punchline) {
  throw new Error("entry.txt on disk differs from the intended punchline");
}
checkPunchline(readBack);
