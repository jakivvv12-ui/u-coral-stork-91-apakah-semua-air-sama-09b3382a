import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "Tidak: air sama H2O, tetapi mineral, rasa, dan kenangan yang dibawanya membuat tiap tegukan berbeda.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
