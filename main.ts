import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const text = "Friday, 5 PM: the hotfix ships; the weekend enters incident response.";
const characterCount = Array.from(text).length;
const isWithinCharacterLimit = characterCount >= 1 && characterCount <= 100;
const isSingleLine = !/[\r\n\u2028\u2029]/.test(text);

if (!isSingleLine) {
  throw new Error("Entry must be a single line.");
}

if (!isWithinCharacterLimit) {
  throw new Error("Entry must be 1 to 100 characters.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), `${text}\n`, "utf8");
