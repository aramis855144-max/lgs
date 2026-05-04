import { useEffect, useMemo, useState } from 'react';
import api from '../services/api';
import RecipeCard from '../components/RecipeCard';
import ShoppingList from '../components/ShoppingList';

const categories = ['', 'Sağlıklı', 'Lezzetli', 'Dengeli'];

export default function App() {
  const [recipes, setRecipes] = useState([]);
  const [dailyPlan, setDailyPlan] = useState({});
  const [shopping, setShopping] = useState([]);
  const [ingredientsInput, setIngredientsInput] = useState('');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(true);

  const loadAll = async () => {
    setLoading(true);
    const [recipesRes, planRes, shoppingRes] = await Promise.all([
      api.get('/recipes', { params: { q: query, category } }),
      api.get('/recipes/daily-plan', { params: { category } }),
      api.get('/shopping-list')
    ]);
    setRecipes(recipesRes.data);
    setDailyPlan(planRes.data);
    setShopping(shoppingRes.data);
    setLoading(false);
  };

  useEffect(() => { loadAll(); }, [query, category]);

  const suggest = async () => {
    const ingredients = ingredientsInput.split(',').map((i) => i.trim()).filter(Boolean);
    setLoading(true);
    const res = await api.post('/recipes/suggestions', { ingredients });
    setRecipes(res.data);
    setLoading(false);
  };

  const addMissingToShopping = async (missingIngredients) => {
    for (const ingredient of missingIngredients) {
      await api.post('/shopping-list', { item: ingredient });
    }
    const res = await api.get('/shopping-list');
    setShopping(res.data);
  };

  const toggleBought = async (id) => {
    const res = await api.patch(`/shopping-list/${id}`);
    setShopping(res.data);
  };

  const deleteItem = async (id) => {
    const res = await api.delete(`/shopping-list/${id}`);
    setShopping(res.data);
  };

  const dailyCards = useMemo(() => Object.values(dailyPlan).filter(Boolean), [dailyPlan]);

  return (
    <main className="container">
      <h1>🍽️ Yemek Planlama Uygulaması</h1>
      <section className="controls">
        <input placeholder="Yemek ara..." value={query} onChange={(e) => setQuery(e.target.value)} />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map((c) => <option key={c} value={c}>{c || 'Tüm Kategoriler'}</option>)}
        </select>
        <input
          placeholder="Evdeki malzemeler (virgül ile)"
          value={ingredientsInput}
          onChange={(e) => setIngredientsInput(e.target.value)}
        />
        <button onClick={suggest}>Malzemeye göre öner</button>
      </section>

      {loading ? <p>Yükleniyor...</p> : (
        <>
          <section>
            <h2>Günlük Plan (Kahvaltı / Öğle / Akşam)</h2>
            <div className="grid">{dailyCards.map((recipe) => <RecipeCard key={recipe.id} recipe={recipe} onAddMissing={addMissingToShopping} />)}</div>
          </section>
          <section>
            <h2>Tüm Tarifler</h2>
            <div className="grid">{recipes.map((recipe) => <RecipeCard key={recipe.id} recipe={recipe} onAddMissing={addMissingToShopping} />)}</div>
          </section>
          <ShoppingList items={shopping} onToggle={toggleBought} onDelete={deleteItem} />
        </>
      )}
    </main>
  );
}
