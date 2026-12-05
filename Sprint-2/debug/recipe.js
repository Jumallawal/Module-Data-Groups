// Predict and explain first...

// This program should log out the title, how many it serves and the ingredients.
// Each ingredient should be logged on a new line
// How can you fix it?

const recipe = {
  title: "bruschetta",
  serves: 2,
  ingredients: ["olive oil", "tomatoes", "salt", "pepper"],
};

// Issue: interpolating the whole recipe object prints "[object Object]" instead of its ingredients.
console.log(`${recipe.title} serves ${recipe.serves}
  ingredients:`);

for (const ingredient of recipe.ingredients) {
  console.log(ingredient);
}
// Change made: print the title and serving count, then loop over ingredients to log each on its own line.
