import { test, expect } from '../fixtures/base';

test.use({
  storageState: 'playwright/.auth/user.json',
});

test('User should successfully create a new recipe', async ({
  addRecipePage,
  authenticatedPage,
}) => {
  const recipeTitle = `Test Soup ${Date.now()}`;

  await addRecipePage.open();

  await addRecipePage.uploadPhoto('soup.png');

  await addRecipePage.fillGeneralInformation(
    recipeTitle,
    'Delicious homemade soup prepared for automated testing.',
    '30',
    '250'
  );

  await addRecipePage.selectCategory('Soup');

  await addRecipePage.addIngredient('Egg', '100g');

  await addRecipePage.fillInstructions(
    'Boil water in a large pot. Add the egg and cook for ten minutes. Mix all ingredients carefully and serve warm.'
  );

  await addRecipePage.publishRecipe();

  await expect(authenticatedPage).toHaveURL(
    /\/recipes\/\d+$/,
    { timeout: 15000 }
  );

  await expect(
    authenticatedPage.getByRole('heading', {
      name: recipeTitle,
      exact: true,
    })
  ).toBeVisible();
});