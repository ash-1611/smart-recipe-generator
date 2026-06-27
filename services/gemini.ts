import { GoogleGenAI } from "@google/genai";
import { Recipe } from "@/types/recipe";
import { isValidIngredientCount } from "@/utils/ingredients";

const REQUEST_TIMEOUT_MS = 30_000;

// Connect to Gemini using the API key from .env
const ai = new GoogleGenAI({
  apiKey: process.env.EXPO_PUBLIC_GEMINI_API_KEY!,
});

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error("Request timed out"));
    }, ms);

    promise
      .then((value) => {
        clearTimeout(timer);
        resolve(value);
      })
      .catch((error) => {
        clearTimeout(timer);
        reject(error);
      });
  });
}

export async function generateRecipe(ingredients: string): Promise<Recipe> {
  if (!process.env.EXPO_PUBLIC_GEMINI_API_KEY) {
    throw new Error("Missing API key");
  }

  if (!isValidIngredientCount(ingredients)) {
    throw new Error("Invalid ingredients");
  }

  return withTimeout(callGemini(ingredients), REQUEST_TIMEOUT_MS);
}

async function callGemini(ingredients: string): Promise<Recipe> {
  // Step 1: Ask Gemini to create a recipe
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    config: {
      // Tell Gemini to reply with JSON instead of plain text
      responseMimeType: "application/json",
    },
    contents: `
You are a recipe generator.

Create ONE easy-to-follow recipe using ONLY these ingredients:
${ingredients}

Rules:
- Use ONLY the ingredients listed above
- Do not add salt, oil, water, or extra ingredients
- Write simple step-by-step instructions
- Return valid JSON only

Use this format:
{
  "title": "Recipe name",
  "description": "Short summary",
  "time": "e.g. 25 mins",
  "difficulty": "Easy",
  "calories": "e.g. 400 kcal",
  "ingredients": ["ingredient 1", "ingredient 2"],
  "instructions": ["Step 1", "Step 2"]
}
    `,
  });

  // Step 2: Read the response text
  const text = response.text?.trim();
  if (!text) {
    throw new Error("Empty response from AI");
  }

  // Step 3: Convert JSON text into a Recipe object
  let recipe: Recipe;
  try {
    recipe = JSON.parse(text) as Recipe;
  } catch {
    throw new Error("Invalid JSON from AI");
  }

  // Step 4: Check that the important fields exist
  if (!recipe.title || !recipe.ingredients?.length || !recipe.instructions?.length) {
    throw new Error("Invalid recipe from AI");
  }

  return recipe;
}
