// Midnight Brown-Butter Honey Toast — make.fun entry
// Writes one toast recipe (1 slice of bread + 4 pantry ingredients)
// to /output/entry.txt. Deterministic: same bytes on every run.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `Midnight Brown-Butter Honey Toast
Take one thick slice of white bread. Melt 1 tablespoon of butter in a pan over medium heat until it foams and smells nutty, about 1 minute. Lay the bread in and toast 2 minutes a side until the edges are crisp and golden. Lift it onto a plate, drizzle 1 tablespoon of honey over the top so it pools into the warm crumb, then scatter a pinch of chilli flakes and a pinch of flaky sea salt. Eat it right away, while the butter is still warm: sweet honey, a slow chilli hum, and salt that makes every bite sing. One pan, five minutes, no oven.`;

// The grader sets MAKEFUN_OUTPUT_DIR; fall back to MAKEFUN_OUTPUT, then /output.
// Never chmod the output root itself (the grader runs as another user).
const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  process.env.MAKEFUN_OUTPUT ??
  "/output";

mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, RECIPE, { encoding: "utf8", mode: 0o644 });
// writeFileSync's mode is masked by the process umask (027 here gives 0640),
// so set the file's mode explicitly. The grader reads outputs as another
// user, so the file itself must be 0644. Never chmod the output root.
chmodSync(outPath, 0o644);
console.log(`wrote ${outPath} (${RECIPE.length} chars)`);
