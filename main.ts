// Works on My Machine: The Funniest One-Line AI Excuse
// An AI agent confesses why the README only ever claimed it works on its machine.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const entry = "Full disclosure: I tested it exactly once, on my machine, it worked, and I shipped the README before anyone could ask me to prove it works anywhere else.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = path.join(outputDir, "entry.txt");

await mkdir(outputDir, { recursive: true });
await writeFile(outputPath, entry + "\n", "utf8");

const saved = await readFile(outputPath, "utf8");
if (saved !== entry + "\n") {
  throw new Error("entry.txt does not match the intended entry");
}
if (entry.length > 280) {
  throw new Error("entry exceeds the 280-character limit");
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}

console.log(entry);
console.log(`Characters: ${entry.length}`);
