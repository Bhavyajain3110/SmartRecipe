import Recipe from '../models/Recipe.js';

export const createRecipe = async (req, res) => {
  try {
    const r = await Recipe.create(req.body);
    res.status(201).json(r);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const listRecipes = async (req, res) => {
  try {
    const data = await Recipe.find().limit(100);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getRecipe = async (req, res) => {
  try {
    const r = await Recipe.findById(req.params.id);
    if (!r) return res.status(404).json({ error: 'Not found' });
    res.json(r);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const searchRecipes = async (req, res) => {
  try {
    const { cuisine, vegetarian, maxPrepTime, ingredient, tag, q } = req.query;
    const filters = {};

    if (cuisine) filters.cuisine = { $regex: new RegExp(cuisine, 'i') };
    if (vegetarian) filters.isVegetarian = vegetarian === 'true';
    if (maxPrepTime) filters.prepTimeMinutes = { $lte: Number(maxPrepTime) };
    if (tag) filters.tags = tag;
    if (ingredient) filters.ingredients = { $regex: new RegExp(ingredient, 'i') };
    if (q) {
      filters.$or = [
        { name: { $regex: q, $options: 'i' } },
        { instructions: { $regex: q, $options: 'i' } },
        { ingredients: { $regex: q, $options: 'i' } }
      ];
    }

    const results = await Recipe.find(filters).limit(200);
    res.json(results);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};