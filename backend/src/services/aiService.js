import axios from 'axios';

export const getAISuggestion = async (ingredients) => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error('GEMINI_API_KEY not set in env');

  const prompt = `Given these ingredients: ${ingredients}. Suggest one vegetarian recipe (name, short summary, ingredients list, steps). Keep it concise.`;

  const body = { input: prompt };
  const url = 'https://generativelanguage.googleapis.com/v1beta2/models/text-bison-001:generateText';

  const resp = await axios.post(url, body, {
    params: { key: apiKey },
    headers: { 'Content-Type': 'application/json' },
    timeout: 20000
  });

  return resp.data;
};