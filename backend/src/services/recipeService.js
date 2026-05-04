import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const recipesPath = path.resolve(__dirname, '../data/recipes.json');

export async function getRecipes() {
  const raw = await fs.readFile(recipesPath, 'utf-8');
  return JSON.parse(raw);
}

export async function getDailyPlan(category) {
  const recipes = await getRecipes();
  const pool = category ? recipes.filter((r) => r.category.toLowerCase() === category.toLowerCase()) : recipes;

  const pick = (mealType) => pool.find((r) => r.mealType === mealType) || null;

  return {
    kahvaltı: pick('kahvaltı'),
    öğle: pick('öğle'),
    akşam: pick('akşam')
  };
}

export async function suggestByIngredients(userIngredients = []) {
  const recipes = await getRecipes();
  const normalized = userIngredients.map((i) => i.toLowerCase().trim());

  return recipes.map((recipe) => {
    const missingIngredients = recipe.ingredients.filter(
      (ingredient) => !normalized.includes(ingredient.toLowerCase())
    );
    return {
      ...recipe,
      canCookNow: missingIngredients.length === 0,
      missingIngredients
    };
  });
}
