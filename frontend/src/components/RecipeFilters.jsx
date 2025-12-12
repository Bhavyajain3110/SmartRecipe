import React, { useState } from 'react';

export default function RecipeFilters({ onSearch }){
  const [cuisine, setCuisine] = useState('');
  const [ingredient, setIngredient] = useState('');

  return (
    <div style={{ marginBottom: 12 }}>
      <input placeholder="Cuisine" value={cuisine} onChange={e=>setCuisine(e.target.value)} />
      <input placeholder="Ingredient" value={ingredient} onChange={e=>setIngredient(e.target.value)} style={{ marginLeft: 8 }} />
      <button onClick={()=> onSearch({ cuisine, ingredient }) } style={{ marginLeft: 8 }}>Search</button>
    </div>
  );
}