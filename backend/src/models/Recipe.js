import mongoose from 'mongoose';

const recipeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  cuisine: { type: String, default: "Unknown" },
  isVegetarian: { type: Boolean, default: true },
  prepTimeMinutes: { type: Number, default: 0 },
  ingredients: [String],
  difficulty: { type: String, enum: ["easy","medium","hard"], default: "easy" },
  instructions: { type: String },
  tags: [String]
}, { timestamps: true });

export default mongoose.model('Recipe', recipeSchema);