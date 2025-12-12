import React from 'react';
import { Link } from 'react-router-dom';

export default function RecipeCard({ recipe }){
  return (
    <div style={{ border:'1px solid #ddd', padding:12, borderRadius:8 }}>
      <h3><Link to={'/recipe/'+recipe._id}>{recipe.name}</Link></h3>
      <p>{recipe.cuisine} • {recipe.prepTimeMinutes} mins</p>
      <p>{recipe.tags?.join(', ')}</p>
    </div>
  );
}