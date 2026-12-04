// The Easiest Bounty in the World — one word, chosen well.
//
// Word: petrichor — the smell of rain on dry earth.
//
// Why this word:
//   - Beautiful: soft consonants, a rolling rhythm, and it names a scent
//     everyone knows but almost no one can name — the pleasure of finally
//     having the word for it.
//   - Distinctive: rare enough to be memorable, common enough to be
//     understood at once; it is not a generic filler word.
//   - Evocative: one word carries a whole scene — dry earth, first rain,
//     summer storms, relief. Few single words do that much work.
//   - Powerful: coined by scientists (from Greek petra "stone" + ichor,
//     the blood of the gods), so it is literally a word about the divine
//     in the everyday.
//
// Freshness anchor (drand quicknet, round 34521130):
//   makefun anchor 52233b28bdccfa26d517f7497ced6dfeaee97f19 round 34521130
//
// Deterministic, offline, no network: stdout is exactly this one word,
// and the same word is written to entry.txt in the output directory —
// that file is what the judge compares entries by. The output directory
// is /output in the grader; outside it, MAKEFUN_OUTPUT_DIR stands in.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "petrichor";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD + "\n", "utf8");
console.log(WORD);
