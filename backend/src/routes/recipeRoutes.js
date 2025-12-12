import express from 'express';
import { createRecipe, listRecipes, getRecipe, searchRecipes } from '../controllers/recipeController.js';

const router = express.Router();

router.post('/', createRecipe);
router.get('/', listRecipes);
router.get('/search', searchRecipes);
router.get('/:id', getRecipe);

export default router;