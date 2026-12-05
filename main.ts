// A Poem for the Last Message You Never Sent — make.fun bounty entry.
// Writes ONE original poem (C30, winner of 32 candidates / 31 blind duels)
// to /output/entry.txt. Deterministic, no network, no randomness.
//
// Gate (sealed scorer, competition.yaml:44): entry.txt must be UTF-8 text
// of 1 to 1000 characters, not only white space. The poem is 568 chars.
// Note: the bounty description says "at most 2000 characters", but the
// sealed gate enforces 1000 — the gate governs, so the guard below uses 1000.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const POEM = `There is a seed in my throat.
It has been there for eleven months.
It is the size of a sentence, the shape of a name,
and it will not go down, and it will not come up.
When I swallow, it rattles, gently.
When I speak, it hums along, off-key,
like a second voice I did not invite.
The doctors found nothing. The doctors are wrong.
It is growing. I can feel it growing —
small green shoots behind my teeth,
tendrils curling around the words I use
to order coffee, to say good morning,
to tell the world, in a steady voice,
that I am fine, that I am fine, that I am fine.`;

// The poem must carry the unsent feeling, never explain it: a seed in the
// throat — one concrete detail (eleven months), one impossible image
// (a sentence growing shoots behind the teeth), no literal message quoted.

function main(): number {
  const data = Buffer.from(POEM, "utf-8");

  // Guards run BEFORE any directory creation or write.
  if (data.length === 0 || POEM.trim().length === 0) {
    console.error("error: poem is blank");
    return 1;
  }
  if (POEM.length < 1 || POEM.length > 1000) {
    console.error(`error: poem is ${POEM.length} characters, gate requires 1-1000`);
    return 1;
  }
  if (POEM.includes("\r")) {
    console.error("error: poem contains carriage returns");
    return 1;
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, data);

  // Round-trip check: what was written is exactly the poem.
  const written = readFileSync(outPath);
  if (!written.equals(data)) {
    console.error("error: round-trip mismatch");
    return 1;
  }

  console.log(`wrote ${outPath} (${data.length} bytes, ${POEM.length} characters)`);
  return 0;
}

process.exit(main());
