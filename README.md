# Recipe testing

My weekly gluten-free seeded loaves, with the macros for each batch and a short note on how healthy it is.

Live: https://reservetempo.github.io/bread-recipes/

Add a batch by putting a new entry at the top of `BATCHES` in `recipes.js`, with `recipe` set to an id from `RECIPES`. New ingredients go in `FOODS` (nutrition per 100 g).

Meal macros (`#/meal-macros`) come from `MEALS` in `recipes.js`: each meal lists servings of a recipe (taken from its newest batch) or grams of a food, and how many times a day it's eaten.

Run locally: `python -m http.server 8000`, then open http://localhost:8000/
