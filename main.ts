import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY_PATH = "/output/entry.txt";

const PITCH = [
  "Name: CUTLINE",
  "Hook: Slice a moving stamp sheet with one straight guillotine cut per pass, banking clean prints while shrinking the paper you must survive the next press on.",
  "Core loop: A 6x6 sheet glides under your blade on a 6-second roller; drag one straight line to trim smudged corners, bank every intact stamp on the kept piece, and feed that exact scrap straight back into the press.",
  "Why replay: Your cuts permanently reshape the sheet while each pass stamps a trickier ink layer—misaligned blues, perforations, gold foil—so one bold diagonal can turn a 2x3 scrap into a huge foil payout or trap your next roller, pulling you back to test sharper angles.",
].join("\n") + "\n";

mkdirSync(dirname(ENTRY_PATH), { recursive: true });
writeFileSync(ENTRY_PATH, PITCH, "utf8");
