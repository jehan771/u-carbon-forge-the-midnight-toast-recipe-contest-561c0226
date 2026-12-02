// Midnight Cinnamon-Roll Toast — make.fun entry
// u-carbon-forge-the-midnight-toast-recipe-contest-561c0226
//
// Writes the final toast recipe to /output/entry.txt.
// Fully deterministic: the same text on every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const RECIPE = `Midnight Cinnamon-Roll Toast

One thick slice of white bread, toasted golden and crisp at the edges.

Mash 1 tbsp soft butter with 1 tbsp brown sugar, 1/2 tsp cinnamon and a few drops of vanilla extract into a soft, speckled paste. Spread it edge to edge, then toast once more until the sugar bubbles and the kitchen smells like a bakery at 2 a.m.

Warm, buttery and caramel-sweet, with a cinnamon hum in every bite and crisp, sugared edges that shatter. Eat it hot, in the dark, straight off the plate.

One slice. Four pantry staples. Five minutes.`;

// Self-gate, mirroring the kit's sealed scorer:
// /output/entry.txt must be UTF-8 text of 1 to 600 characters, not only whitespace.
if (RECIPE.length < 1 || RECIPE.length > 600) {
  throw new Error(`recipe is ${RECIPE.length} characters, outside the 1-600 gate`);
}
if (RECIPE.trim().length === 0) {
  throw new Error("recipe is only whitespace");
}
// Compliance check: exactly one slice, exactly four pantry ingredients.
const INGREDIENTS = ["butter", "brown sugar", "cinnamon", "vanilla extract"];
if (INGREDIENTS.length !== 4) {
  throw new Error(`expected 4 pantry ingredients, got ${INGREDIENTS.length}`);
}
for (const ingredient of INGREDIENTS) {
  if (!RECIPE.toLowerCase().includes(ingredient)) {
    throw new Error(`recipe text is missing ingredient: ${ingredient}`);
  }
}
if (!/one thick slice/i.test(RECIPE)) {
  throw new Error("recipe must name exactly one slice of bread");
}

// Write the output. Only the contents of /output are managed — never
// delete, move or chmod the /output folder itself.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");

// Read back and confirm byte-identical output.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== RECIPE) {
  throw new Error("read-back mismatch: /output/entry.txt differs from the recipe");
}

console.log(`wrote /output/entry.txt (${RECIPE.length} characters, 1 slice, 4 pantry ingredients)`);
