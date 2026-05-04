import express from 'express';
import { getDailyPlan, getRecipes, suggestByIngredients } from '../services/recipeService.js';

const router = express.Router();

router.get('/', async (req, res) => {
  const recipes = await getRecipes();
  const { q, category } = req.query;

  const filtered = recipes.filter((r) => {
    const categoryOk = category ? r.category.toLowerCase() === category.toLowerCase() : true;
    const queryOk = q ? r.title.toLowerCase().includes(q.toLowerCase()) : true;
    return categoryOk && queryOk;
  });

  res.json(filtered);
});

router.get('/daily-plan', async (req, res) => {
  const data = await getDailyPlan(req.query.category);
  res.json(data);
});

router.post('/suggestions', async (req, res) => {
  const { ingredients = [] } = req.body;
  const data = await suggestByIngredients(ingredients);
  res.json(data);
});

export default router;
