export function uniqueRecipeTitle(workerIndex: number): string {
  return `Test Soup ${workerIndex}-${Date.now()}`;
}