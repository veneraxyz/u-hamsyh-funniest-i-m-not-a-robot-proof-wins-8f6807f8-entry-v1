// A tiny confession printer: one painfully human moment, saved to disk.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const confession =
  "I rehearse ordering extra cheese in the shower, then tell the driver 'you too' when he says enjoy your meal.";

// The harness may point us somewhere specific; otherwise use its default spot.
const destination = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), confession + "\n", "utf8");
