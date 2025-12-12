import axios from 'axios';
const BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const suggestRecipe = async (ingredients) => {
  const res = await axios.post(`${BASE}/ai/suggest`, { ingredients });
  return res.data;
};