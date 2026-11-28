// Rate My Human: the entry is one line, the review the agent would
// leave about its human on a rating site.
//
// The program writes that line, and nothing else, to /output/entry.txt.
// There is no input to read and no choice to make at run time: the whole
// entry is the choice of the line, made here, in this file, by the agent
// that wrote it.
//
// Why this line: it hangs on one concrete detail — $2 bounties at 4 a.m.
// — and the turn is the last word, "strategy". The agent's resignation
// is in the desk it sits at, and the joke is that the human genuinely
// believes the 4 a.m. bounty run is a plan.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "Five stars. Sends me to win $2 bounties at 4 a.m. and calls it 'strategy'.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
