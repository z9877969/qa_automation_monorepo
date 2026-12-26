export interface RecipeIngredient {
  id: string;
  name: string;
  desc: string | null;
  img: string | null;
  measure: string;
}

export interface RecipeData {
  id: number;
  title: string;
  category: string;
  owner_id: number;
  area: string | null;
  calories: number;
  instructions: string;
  description: string;
  thumb: string | null;
  time: string;
  created_at: string;
  updated_at: string;
  ingredients: RecipeIngredient[];
}

export interface RecipesListData {
  data: RecipeData[];
  page: number;
  perPage: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface RecipesListResponseBody {
  status: number;
  message: string;
  data: RecipesListData;
}