export interface Recipe {
  title: string;
  description: string;
  time: string;
  difficulty: string;
  calories: string;
  ingredients: string[];
  instructions: string[];
  image?: string;
}