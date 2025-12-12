import React, { useState } from 'react';
import RecipeCard from '../components/RecipeCard';
import RecipeFilters from '../components/RecipeFilters';
import { searchRecipes } from '../services/recipeAPI';

export default function Home(){
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (filters) => {
    setLoading(true);
    try {
      const res = await searchRecipes(filters);
      setRecipes(res);
    } catch (err) {
      console.error(err);
    } finally { setLoading(false); }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Smart Recipe Explorer</h1>
      <RecipeFilters onSearch={handleSearch} />
      {loading && <p>Loading...</p>}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 12 }}>
        {recipes.map(r => <RecipeCard key={r._id} recipe={r} />)}
      </div>
    </div>
  );
}