import type { Page, Locator } from '@playwright/test';
import * as path from 'node:path';

export class AddRecipePage {
  readonly page: Page;
  readonly addRecipeLink: Locator;
  readonly titleInput: Locator;
  readonly descriptionInput: Locator;
  readonly cookingTimeInput: Locator;
  readonly caloriesInput: Locator;
  readonly categorySelect: Locator;
  readonly ingredientSelect: Locator;
  readonly ingredientAmountInput: Locator;
  readonly addIngredientButton: Locator;
  readonly instructionsInput: Locator;
  readonly photoInput: Locator;
  readonly publishButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.addRecipeLink = page.getByRole('link', {
      name: 'Add Recipe',
    });

    this.titleInput = page.getByTestId('recipe-title-input');

    this.descriptionInput = page.getByTestId(
      'recipe-description-input'
    );

    this.cookingTimeInput = page.getByTestId(
      'cooking-time-input'
    );

    this.caloriesInput = page.getByTestId('calories-input');

    this.categorySelect = page.getByRole('combobox', {
      name: /^Category/i,
    });

    this.ingredientSelect = page.getByRole('combobox', {
      name: /^Name/i,
    });

    this.ingredientAmountInput = page.getByTestId(
      'ingredients-amount-input'
    );

    this.addIngredientButton = page.getByRole('button', {
      name: 'Add new Ingredient',
    });

    this.instructionsInput = page.getByTestId(
      'instructions-input'
    );

    this.photoInput = page.locator('input[type="file"]');

    this.publishButton = page.getByRole('button', {
      name: 'Publish Recipe',
    });
  }

  async open(): Promise<void> {
    await this.addRecipeLink.click();
  }

  async fillGeneralInformation(
    title: string,
    description: string,
    cookingTime: string,
    calories: string
  ): Promise<void> {
    await this.titleInput.fill(title);
    await this.descriptionInput.fill(description);
    await this.cookingTimeInput.fill(cookingTime);
    await this.caloriesInput.fill(calories);
  }

  async selectCategory(category: string): Promise<void> {
    await this.categorySelect.fill(category);

    await this.page.getByRole('option', {
      name: category,
      exact: true,
    }).click();
  }

  async addIngredient(
    name: string,
    amount: string
  ): Promise<void> {
    await this.ingredientSelect.fill(name);

    await this.page.getByRole('option', {
      name,
      exact: true,
    }).click();

    await this.ingredientAmountInput.fill(amount);
    await this.addIngredientButton.click();
  }

  async fillInstructions(instructions: string): Promise<void> {
    await this.instructionsInput.fill(instructions);
  }

  async uploadPhoto(fileName: string): Promise<void> {
    const filePath = path.resolve(
      process.cwd(),
      'test-data',
      fileName
    );

    await this.photoInput.setInputFiles(filePath);
  }

  async publishRecipe(): Promise<void> {
    await this.publishButton.click();
  }
}

