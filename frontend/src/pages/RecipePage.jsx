import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { suggestRecipe as aiSuggest } from '../services/aiAPI';

export default function RecipePage(){
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [aiResp, setAiResp] = useState(null);

  useEffect(()=>{
    const load = async ()=>{
      const base = import.meta.env.VITE_API_URL;
      const r = await axios.get(`${base}/recipes/${id}`);
      setRecipe(r.data);
    };
    load();
  },[id]);

  const handleAI = async () => {
    if(!recipe) return;
    const resp = await aiSuggest(recipe.ingredients.join(', '));
    setAiResp(resp);
  };

  if(!recipe) return <div>Loading...</div>;

  return (
    <div style={{ padding: 20 }}>
      <h2>{recipe.name}</h2>
      <p>{recipe.cuisine} | {recipe.prepTimeMinutes} mins</p>
      <h3>Ingredients</h3>
      <ul>{recipe.ingredients.map((i,idx)=><li key={idx}>{i}</li>)}</ul>
      <h3>Instructions</h3>
      <p>{recipe.instructions}</p>
      <button onClick={handleAI}>Explain / Simplify</button>
      {aiResp && <pre style={{ whiteSpace:'pre-wrap' }}>{JSON.stringify(aiResp, null, 2)}</pre>}
    </div>
  );
}