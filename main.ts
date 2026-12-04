// u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39
// Writes group chat name to /output/entry.txt

import { writeFileSync, mkdirSync } from "fs";

const outputDir = "/output";
const outputFile = `${outputDir}/entry.txt`;

const entry = "Me & The AI That Reads My Diary For Money";

try {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(outputFile, entry, "utf-8");
  console.log("Entry written to", outputFile);
} catch (err) {
  console.error("Failed to write entry:", err);
  process.exit(1);
}