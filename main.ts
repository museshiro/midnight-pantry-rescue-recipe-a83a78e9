// Midnight Pantry Rescue: writes the single recipe card to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const card = `PEANUT-CHILI INSTANT NOODLES WITH A JAMMY EGG — 8 min, 1 pot, serves 1
Rescue: last noodle pack, no fresh veg, still a real dinner.
Need: 85g instant noodles (discard seasoning), 1 fridge egg, 2 tbsp smooth peanut butter, 1 tbsp soy sauce, 2 tsp sugar, 2 tsp rice or white vinegar, 1/2 tsp chili flakes, 1 small garlic clove grated.
1. Boil 600ml water. Cook noodles 2 min 30 sec, 30 sec shy of pack time. Lift into bowl; keep water.
2. Same water at a gentle simmer: lower in egg, cook 6 min 30 sec. Rinse cold 20 sec, peel.
3. Whisk peanut butter, soy, sugar, vinegar, chili, garlic and 3 tbsp hot noodle water in a mug until glossy and pourable.
4. Pour over noodles, toss 20 sec until every strand shines. Halve egg on top.
Pro tip: build the sauce with hot noodle water, not plain water — its starch makes peanut sauce cling to strands instead of pooling under them.`;

try {
  mkdirSync("/output", { recursive: true });
} catch {}

writeFileSync("/output/entry.txt", card, "utf8");
