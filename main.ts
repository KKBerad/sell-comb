// sell-comb: sell a comb to a bald man in one line, written to /output/entry.txt
// Revised: closed on "own the shine" instead of a discount line.
import { mkdirSync, writeFileSync } from "node:fs";

const pitch =
  "Sir, this comb isn't for the hair you lost — it's for the beard, the eyebrows, and the grandkids who keep using your head as a mirror. Own the shine.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", pitch, "utf8");
console.log("entry written:", pitch.length, "chars");
