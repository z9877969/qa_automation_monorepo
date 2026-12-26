import { test, expect } from '@playwright/test';
import type {
  RecipeData,
  RecipesListResponseBody,
} from '../types/api';

function buildMockRecipe(index: number): RecipeData {
  return {
    id: index,
    title: `Mock Recipe ${index}`,
    description: 'Recipe for pagination testing',
    category: 'Dessert',
    owner_id: 1,
    area: 'Ukraine',
    time: '30',
    calories: 200,
    instructions: 'Test cooking instructions',
    thumb: null,
    created_at: '2026-01-01T00:00:00.000Z',
    updated_at: '2026-01-01T00:00:00.000Z',
    ingredients: [
      {
        id: '640c2dd963a319ea671e3820',
        name: 'Egg',
        desc: null,
        img: null,
        measure: '100 g',
      },
    ],
  };
}

const mockRecipes = Array.from(
  { length: 12 },
  (_, index) => buildMockRecipe(index + 1)
);

test('Recipes pagination with mocked API response', async ({ page }) => {
  await page.route(
    url => url.pathname === '/api/recipes',
    async route => {
      const url = new URL(route.request().url());
      const currentPage = Number(url.searchParams.get('page') || '1');

      const response: RecipesListResponseBody = {
        status: 200,
        message: 'Successfully found recipes!',
        data: {
          data: currentPage === 1
            ? mockRecipes
            : [buildMockRecipe(13)],
          page: currentPage,
          perPage: 12,
          totalItems: 13,
          totalPages: 2,
          hasNextPage: currentPage === 1,
          hasPreviousPage: currentPage === 2,
        },
      };

      await route.fulfill({
        status: 200,
        json: response,
      });
    }
  );

  await page.goto('/');

  await expect(page.locator('article')).toHaveCount(12);

  await expect(
    page.getByRole('button', { name: '1', exact: true })
  ).toBeVisible();

  await expect(
    page.getByRole('button', { name: '2', exact: true })
  ).toBeVisible();

  await expect(
    page.getByRole('button', { name: '3', exact: true })
  ).toHaveCount(0);

  await page.getByRole('button', {
    name: '2',
    exact: true,
  }).click();

  await expect(page.locator('article')).toHaveCount(1);

  await expect(
    page.getByText('Mock Recipe 13', { exact: true })
  ).toBeVisible();

  await expect(
    page.getByText('Mock Recipe 1', { exact: true })
  ).toHaveCount(0);
});