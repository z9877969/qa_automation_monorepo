import type { Recipe } from '../../types/recipe';

export function generateRecipe(): Recipe {
  return {
    title: `Test Soup ${Date.now()}`,
    description:
      'Delicious homemade soup prepared for automated testing.',
    cookingTime: '30',
    calories: '250',
    category: 'Soup',
    ingredients: [
      {
        name: 'Egg',
        amount: '100g',
      },
    ],
    instructions:
      'Boil water in a large pot. Add the egg and cook for ten minutes. Mix all ingredients carefully and serve warm.',
    photo: 'soup.png',
  };
}