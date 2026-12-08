import { mkdirSync, writeFileSync } from "node:fs";

// One-line memecoin pitch: NINETYNINE, the loading bar stuck at 99%,
// tokenized. Deterministic: a constant string, no network, no clock,
// no randomness — every run writes byte-identical output.
const LINE =
  "NINETYNINE is the loading bar stuck at 99%, tokenized: it promises completion any day now, and it has made that same promise every day since 2019.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
