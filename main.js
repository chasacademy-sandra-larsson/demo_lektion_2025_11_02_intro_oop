import { Recipe } from "./models/Recipe.js";


const pancakes = new Recipe("Pannkakor", 10);
pancakes.printRecipe();
pancakes.addIngredients("3 ägg");
pancakes.addIngredients("6 mjölk");
pancakes.addIngredients("3 mjöl");
pancakes.addIngredients("nypa salt");
pancakes.printRecipe();
pancakes.addInstructions("Knägg äggen");
pancakes.addInstructions("Måtta upp mjölk och vispa");
pancakes.addInstructions("Hälla i mjölet och vispa klart!");
pancakes.printRecipe();
