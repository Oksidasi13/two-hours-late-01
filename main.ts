// Two Hours Late, One Perfect Excuse
// Writes one short text to the boss after waking up two hours late.
const fs = require("node:fs");
const path = require("node:path");

// Revision: "cancelled work / thanked you" was vague. Naming dream-you and
// contrasting real me makes the twist land in one read, and drops a word.
const line =
  "Boss, I'm two hours late. I dreamed you cancelled this morning, thanked dream-you, and rolled over. Real me is dressed, sprinting, bringing coffee.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), line + "\n", "utf8");
