// Nutrition per 100 g (USDA FoodData Central / typical label values).
// kcal, protein, fat, carbs (total), fiber, sugar, sodium (mg).
// cup = grams in one US cup, used when an amount is given in cups.
export const FOODS = {
  "psyllium husk":     { kcal: 350, protein: 2,    fat: 0.5,  carbs: 85,   fiber: 80,   sugar: 0,   sodium: 50 },
  "ground flax":         { kcal: 534, protein: 18.3, fat: 42.2, carbs: 28.9, fiber: 27.3, sugar: 1.6, sodium: 30 },
  "hemp flour":        { kcal: 350, protein: 33,   fat: 11,   carbs: 35,   fiber: 30,   sugar: 2,   sodium: 10 },
  "amaranth flour":    { kcal: 371, protein: 13.6, fat: 7,    carbs: 65.3, fiber: 6.7,  sugar: 1.7, sodium: 4 },
  "buckwheat flour":   { kcal: 335, protein: 12.6, fat: 3.1,  carbs: 70.6, fiber: 10,   sugar: 2.6, sodium: 11 },
  "sorghum flour":     { kcal: 359, protein: 8.4,  fat: 3.3,  carbs: 76.6, fiber: 6.6,  sugar: 1.9, sodium: 3 },
  "brown rice flour":  { kcal: 363, protein: 7.2,  fat: 2.8,  carbs: 76.5, fiber: 4.6,  sugar: 0.9, sodium: 8 },
  "water":             { kcal: 0,   protein: 0,    fat: 0,    carbs: 0,    fiber: 0,    sugar: 0,   sodium: 0 },
  "salt":              { kcal: 0,   protein: 0,    fat: 0,    carbs: 0,    fiber: 0,    sugar: 0,   sodium: 38758 },
  "apple cider vinegar": { kcal: 21, protein: 0,   fat: 0,    carbs: 0.9,  fiber: 0,    sugar: 0.4, sodium: 5 },
  "brown sugar":       { kcal: 380, protein: 0.1,  fat: 0,    carbs: 98,   fiber: 0,    sugar: 97,  sodium: 28 },
  "instant yeast":     { kcal: 325, protein: 40.4, fat: 7.6,  carbs: 41.2, fiber: 26.9, sugar: 0,   sodium: 51 },
  "pumpkin seeds":     { kcal: 559, protein: 30.2, fat: 49.1, carbs: 10.7, fiber: 6,    sugar: 1.4, sodium: 7,  cup: 129 },
  "sesame seeds":      { kcal: 573, protein: 17.7, fat: 49.7, carbs: 23.4, fiber: 11.8, sugar: 0.3, sodium: 11, cup: 144 },
  "black sesame seeds": { kcal: 573, protein: 17.7, fat: 49.7, carbs: 23.4, fiber: 11.8, sugar: 0.3, sodium: 11, cup: 144 },
  "sunflower seeds":   { kcal: 584, protein: 20.8, fat: 51.5, carbs: 20,   fiber: 8.6,  sugar: 2.6, sodium: 9,  cup: 140 },
  "teff":              { kcal: 367, protein: 13.3, fat: 2.4,  carbs: 73.1, fiber: 8,    sugar: 1.8, sodium: 12, cup: 193 },
  "dates":             { kcal: 282, protein: 2.5,  fat: 0.4,  carbs: 75,   fiber: 8,    sugar: 63.4, sodium: 2 },
  "almonds":           { kcal: 579, protein: 21.2, fat: 49.9, carbs: 21.6, fiber: 12.5, sugar: 4.4, sodium: 1,  cup: 143 },
  "peanuts":           { kcal: 567, protein: 25.8, fat: 49.2, carbs: 16.1, fiber: 8.5,  sugar: 4.7, sodium: 18, cup: 146 },
  "rolled oats":       { kcal: 379, protein: 13.2, fat: 6.5,  carbs: 67.7, fiber: 10.1, sugar: 1,   sodium: 6,  cup: 81 },
  // Garden of Life Raw Organic Protein, unflavoured (label: 28 g scoop = 110 kcal, 22 g protein, 2.5 g fat, 2 g carbs, 1 g fibre, 0 g sugar, 150 mg sodium).
  "plant protein powder": { kcal: 393, protein: 78.6, fat: 8.9, carbs: 7.1, fiber: 3.6, sugar: 0,  sodium: 536, cup: 90 },
  "cocoa powder":      { kcal: 228, protein: 19.6, fat: 13.7, carbs: 57.9, fiber: 37,   sugar: 1.8, sodium: 21, cup: 86 },
  "chia seeds":        { kcal: 486, protein: 16.5, fat: 30.7, carbs: 42.1, fiber: 34.4, sugar: 0,   sodium: 16 },
  "walnuts":           { kcal: 654, protein: 15.2, fat: 65.2, carbs: 13.7, fiber: 6.7,  sugar: 2.6, sodium: 2,  cup: 117 },
};

// The recipes being tested, in the order they are listed.
// unit: what one serving is called. bakeLoss: share of the weight lost in the oven (0 for no-bake).
export const RECIPES = [
  { id: "seedy-loaf", name: "Seedy loaf", unit: "slice", bakeLoss: 0.12,
    about: "A gluten-free sourdough loaf of psyllium, flax, hemp and pseudo-grain flours, packed with seeds." },
  { id: "snack-bar", name: "Snack bar", unit: "piece", bakeLoss: 0,
    about: "A no-bake date and nut bar in the style of an RXBAR, with protein powder and cocoa." },
];

// One entry per batch, newest first. `recipe` is the id of the recipe in RECIPES.
// Servings: `loaves` × `slicesPerLoaf`, or `pieces`.
// `suggestions` is an optional list of { goal, items } shown after the recipe.
// An ingredient with `oneOf` is a choice that changes week to week:
// its nutrition is the average of the options (each at the given amount).
export const BATCHES = [
  {
    date: "2026-12-05",
    recipe: "snack-bar",
    title: "Date, nut & cocoa bars",
    note: "The ¼ cup of chocolate chips in the recipe was skipped. The chia and salt weren't measured: about 2 tbsp of chia and a pinch of salt are assumed. The protein powder is Garden of Life Raw Organic Protein (unflavoured); ½ cup is taken as about 45 g, a little over 1½ scoops.",
    makes: "1 pan",
    pieces: 15,
    ingredients: [
      { grams: 450, food: "dates", shown: "1 lb (450 g)" },
      { cups: 1, food: "almonds" },
      { cups: 0.75, food: "peanuts", shown: "¾ cup (~110 g)" },
      { cups: 0.25, food: "pumpkin seeds", shown: "¼ cup (~32 g)" },
      { cups: 0.5, food: "rolled oats", shown: "½ cup (~41 g)" },
      { cups: 0.5, food: "plant protein powder", shown: "½ cup (~45 g)" },
      { cups: 0.5, food: "cocoa powder", shown: "½ cup (~43 g)" },
      { grams: 24, food: "chia seeds", shown: "~2 tbsp" },
      { grams: 1, food: "salt", shown: "a pinch" },
    ],
    suggestions: [
      { goal: "More protein", items: [
        "Use 1 cup of protein powder instead of ½ cup: about 11.2 g protein a piece instead of 8.8 g.",
        "Swap the oats for ½ cup of hemp hearts: about 1.4 g more protein a piece, and slightly fewer carbs.",
      ] },
      { goal: "Fewer carbs", items: [
        "Use ¾ lb (340 g) of dates instead of 1 lb: about 25 g carbs a piece instead of 30 g. If it gets crumbly, add a spoon of nut butter or a splash of water.",
        "Leave out the oats: about 2 g fewer carbs a piece.",
      ] },
      { goal: "General health", items: [
        "The dates are almost all of the sugar (20 g a piece), so cutting them to ¾ lb brings it down to about 15 g.",
        "Raise the chia to 3–4 tbsp for more fibre and omega-3.",
        "Use unsalted raw or dry-roasted nuts and keep the salt to a pinch.",
      ] },
      { goal: "All together", items: [
        "¾ lb dates, 1 cup protein powder and hemp hearts instead of oats: about 240 kcal, 12.3 g protein, 24 g carbs and 15.3 g sugar a piece.",
      ] },
    ],
  },
  {
    date: "2026-12-05",
    recipe: "seedy-loaf",
    title: "Amaranth, buckwheat & black sesame",
    note: "200 g of the grain flour comes from the sourdough starter.",
    loaves: 4,
    slicesPerLoaf: 19,
    ingredients: [
      { grams: 100, food: "psyllium husk" },
      { grams: 250, food: "ground flax" },
      { grams: 150, food: "hemp flour" },
      { grams: 700, food: "amaranth flour" },
      { grams: 900, food: "buckwheat flour" },
      { grams: 2500, food: "water" },
      { grams: 43, food: "salt" },
      { grams: 60, food: "apple cider vinegar" },
      { grams: 40, food: "brown sugar" },
      { grams: 9, food: "instant yeast", shown: "1 tbsp" },
      { cups: 4, food: "black sesame seeds" },
    ],
    healthy:
      "Another strong everyday loaf. Swapping the rotating flours for amaranth and buckwheat (both pseudo-grains with complete-ish protein) " +
      "and more than doubling the hemp gives it more protein than last batch, and the sugar is halved to 40 g. " +
      "Fibre stays high from the psyllium, flax and seeds, and black sesame adds calcium, iron and magnesium.",
    improve:
      "Four cups of black sesame is about 575 g, so fat is now over 40% of the calories; it's good fat, but 2–3 cups would make a lighter slice. " +
      "Sodium (~225 mg a slice) is fine but could come down a little by cutting the salt to about 38 g.",
  },
  {
    date: "2026-11-22",
    recipe: "seedy-loaf",
    title: "Seeded gluten-free sourdough",
    note: "200 g of the flour comes from the sourdough starter.",
    loaves: 4,
    slicesPerLoaf: 19,
    ingredients: [
      { grams: 110, food: "psyllium husk" },
      { grams: 210, food: "ground flax" },
      { grams: 60, food: "hemp flour" },
      { grams: 1730, label: "flour", oneOf: ["buckwheat flour", "sorghum flour", "brown rice flour"] },
      { grams: 2600, food: "water" },
      { grams: 43, food: "salt" },
      { grams: 60, food: "apple cider vinegar" },
      { grams: 80, food: "brown sugar" },
      { cups: 6, label: "seeds", oneOf: ["pumpkin seeds", "sesame seeds", "sunflower seeds", "teff", "walnuts"] },
      { grams: 9, food: "instant yeast", shown: "1 tbsp" },
    ],
    healthy:
      "A very good everyday bread: about 2½× the fibre of white bread, no refined wheat, " +
      "and most of the fat is unsaturated, with a good dose of omega-3 from the ground flax (grinding is what makes it absorbable) and walnuts. " +
      "Added sugar is about 1 g a slice and sodium is below most store loaves.",
    improve:
      "Protein is only moderate, so lean the flour toward buckwheat (and the seeds toward pumpkin) rather than brown rice. " +
      "Doubling the hemp flour (it is about a third protein) would be the easiest protein boost. " +
      "The brown sugar could be halved; the sourdough and yeast don't need 80 g.",
  },
];
