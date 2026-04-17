type Ingredient = {
    name: string;
    amountGrams: number;
    
}

type Recipe = {
    name: string;
    servings: number;
    vegetarian: boolean;
    ingredients: Ingredient[];
}

function summarize(recipe: Recipe): string {
    return `${recipe.name} (${recipe.servings} Portionen)`
}

const recipe: Recipe = {
    name: "Pasta Carbonara",
    servings: 2,
    vegetarian: false,
    ingredients: [
        { name: "Pasta", amountGrams: 200 },
        { name: "Eggs", amountGrams: 100 },
        { name: "Bacon", amountGrams: 50 },
        { name: "Cheese", amountGrams: 50 },
    ],
};

const summary = summarize(recipe);
console.log(summary);

    