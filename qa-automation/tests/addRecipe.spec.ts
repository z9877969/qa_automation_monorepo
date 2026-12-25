import { test, expect } from '../fixtures/base';
import { generateRecipe } from './helpers/recipeData';

test('User should successfully create a new recipe', async ({
  addRecipePage,
  authenticatedPage,
}) => {
  const recipe = generateRecipe();

  await addRecipePage.open();

  await addRecipePage.uploadPhoto(recipe.photo);

  await addRecipePage.fillGeneralInformation(
    recipe.title,
    recipe.description,
    recipe.cookingTime,
    recipe.calories
  );

  await addRecipePage.selectCategory(recipe.category);

  for (const ingredient of recipe.ingredients) {
    await addRecipePage.addIngredient(
      ingredient.name,
      ingredient.amount
    );
  }

  await addRecipePage.fillInstructions(
    recipe.instructions
  );

  await addRecipePage.publishRecipe();

  await expect(authenticatedPage).toHaveURL(
    /\/recipes\/\d+$/,
    { timeout: 15000 }
  );

  await expect(
    authenticatedPage.getByRole('heading', {
      name: recipe.title,
      exact: true,
    })
  ).toBeVisible();
});