import express from 'express';
import { nanoid } from 'nanoid';
import { readStore, writeStore } from '../services/storage.js';

const router = express.Router();

router.get('/', async (_req, res) => {
  const store = await readStore();
  res.json(store.shoppingList);
});

router.post('/', async (req, res) => {
  const { item } = req.body;
  const store = await readStore();
  store.shoppingList.push({ id: nanoid(8), item, bought: false });
  await writeStore(store);
  res.status(201).json(store.shoppingList);
});

router.patch('/:id', async (req, res) => {
  const store = await readStore();
  store.shoppingList = store.shoppingList.map((entry) =>
    entry.id === req.params.id ? { ...entry, bought: !entry.bought } : entry
  );
  await writeStore(store);
  res.json(store.shoppingList);
});

router.delete('/:id', async (req, res) => {
  const store = await readStore();
  store.shoppingList = store.shoppingList.filter((entry) => entry.id !== req.params.id);
  await writeStore(store);
  res.json(store.shoppingList);
});

export default router;
