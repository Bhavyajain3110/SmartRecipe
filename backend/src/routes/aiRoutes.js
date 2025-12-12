import express from 'express';
import { suggestRecipe } from '../controllers/aiController.js';

const router = express.Router();
router.post('/suggest', suggestRecipe);
export default router;