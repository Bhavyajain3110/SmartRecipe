import { getAISuggestion } from '../services/aiService.js';

export const suggestRecipe = async (req, res) => {
  const { ingredients } = req.body;
  if (!ingredients) return res.status(400).json({ error: 'ingredients required' });

  try {
    const aiResp = await getAISuggestion(ingredients);
    res.json({ success: true, data: aiResp });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'AI service error', details: err.message });
  }
};