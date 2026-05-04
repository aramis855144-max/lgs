import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import recipesRouter from './routes/recipes.js';
import shoppingRouter from './routes/shopping.js';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

app.get('/api/health', (_req, res) => res.json({ ok: true }));
app.use('/api/recipes', recipesRouter);
app.use('/api/shopping-list', shoppingRouter);

app.listen(PORT, () => {
  console.log(`Backend is running on http://localhost:${PORT}`);
});
