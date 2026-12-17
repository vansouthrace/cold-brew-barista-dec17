// Cold brew concentrate one-liner entry (171 of 180 characters).
// 90g coffee to 540g water is a clean 1:6 concentrate; the raw-sugar grind
// cue needs no grinder chart, and dilution is stated in plain parts.
// The bitterness secret is a 12-hour rest, not the crowded salt or
// never-squeeze angles, and steps stay in the order a beginner does them.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "90g raw-sugar-coarse coffee + 540g cold filtered water in jar; stir once, fridge 16h, paper-filter, dilute 1 part to 1.5 water. Secret: rest 12h; harsh bitterness mellows.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
