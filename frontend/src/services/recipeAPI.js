import axios from 'axios';
const BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const searchRecipes = async (filters) => {
  const res = await axios.get(`${BASE}/recipes/search`, { params: filters });
  return res.data;
};