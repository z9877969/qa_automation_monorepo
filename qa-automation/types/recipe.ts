export type Ingredient = {
  name: string;
  amount: string;
};

export type Recipe = {
  title: string;
  description: string;
  cookingTime: string;
  calories: string;
  category: string;
  ingredients: Ingredient[];
  instructions: string;
  photo: string;
};