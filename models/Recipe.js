class Recipe {
    constructor(title, time) {
        this.title = title;
        this.time = time;
        this.ingredients = [];
        this.instructions = [];
    }

    addIngredients(ingredient) {
        this.ingredients.push(ingredient);
    }

    removeIngredients() {
        this.ingredients.pop();
    }

    addInstructions(instruction) {
        this.instructions.push(instruction);
    }

    printRecipe() {
        console.log(`-----Recept-----`);
        console.log(`Titel: ${this.title}`);
        console.log(`Tidsåtgång: ${this.time}`);
        this.ingredients.forEach(ingredient => {
            console.log(ingredient);
        });
        this.instructions.forEach(instruction => {
            console.log(instruction);
        });

    }

}

export { Recipe };
