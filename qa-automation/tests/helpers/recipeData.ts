import type { Recipe } from '../../types/recipe';
import { uniqueRecipeTitle } from './unique-data';

export function generateRecipe(workerIndex: number): Recipe {
  return {
    title: uniqueRecipeTitle(workerIndex),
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
