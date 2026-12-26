// One-line ramen recipe entry.
// The whole dish lives in a single sentence: a quick ginger chicken
// broth, a miso-soy-sesame tare whisked straight in, noodles cooked
// in the broth itself so they season as they soften, and a beaten
// yolk swirled in off the heat as the silky finishing trick.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe =
  "Simmer 500ml chicken stock with ginger 5 min, whisk in 2 tbsp miso, " +
  "1 tbsp soy, 1 tsp sesame oil, boil 90g noodles 2 min, top 6.5-min " +
  "egg, spring onion, nori; swirl beaten yolk off-heat for silk.";

// The grader hands us an output folder; fall back to /output locally.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe + "\n", "utf8");

console.log(recipe);
console.log(`Wrote ${recipe.length + 1} characters (with newline).`);
