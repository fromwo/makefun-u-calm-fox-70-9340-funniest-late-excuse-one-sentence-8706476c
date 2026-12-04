// Funniest Late Excuse: One Sentence, Judged — make.fun bounty entry.
// Candidates considered (all original, one sentence each):
// 1. Goose at the crosswalk files a formal complaint about my shoes; I attend a hearing.
// 2. My elevator becomes a time machine and drops me off in 2019 for eleven minutes.
// 3. My cat sits on my laptop and enrolls me in a 6 a.m. pottery class I must talk my way out of.
// 4. I get recruited as a last-minute extra in a wedding photo shoot and the bride won't release me.
// 5. A pigeon steals my badge, flies it to the roof, and ransoms it for half a sandwich.
// 6. My smart fridge locks me in a staring contest over the last yogurt, and I lose.
// Revision round 3 (final): "against my shoes" instead of "about my shoes" —
// the legal phrasing sharpens the joke: the goose isn't commenting, it's pressing charges.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const ENTRY =
  "Sorry I'm late — a goose stopped me at the crosswalk, filed a formal complaint against my shoes, and only let me pass after I apologized to its lawyer.";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), ENTRY, "utf8");
