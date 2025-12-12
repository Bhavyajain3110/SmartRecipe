import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Recipe from '../src/models/Recipe.js';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI;
if (!MONGO_URI) {
  console.error('Set MONGO_URI in .env to run seed script');
  process.exit(1);
}

const data = [
  {
    name: "Paneer Butter Masala",
    cuisine: "Indian",
    isVegetarian: true,
    prepTimeMinutes: 40,
    ingredients: ["paneer","tomato","cream","butter","spices"],
    difficulty: "medium",
    instructions: "Step 1: Prepare masala. Step 2: Cook paneer. Step 3: Garnish.",
    tags: ["dinner","rich","party"]
  },
  {
    name: "Tomato Basil Pasta",
    cuisine: "Italian",
    isVegetarian: true,
    prepTimeMinutes: 25,
    ingredients: ["pasta","tomato","basil","olive oil","garlic"],
    difficulty: "easy",
    instructions: "Boil pasta. Make tomato basil sauce. Mix and serve.",
    tags: ["quick","vegetarian"]
  }
];

const run = async () => {
  await mongoose.connect(MONGO_URI);
  await Recipe.deleteMany({});
  await Recipe.insertMany(data);
  console.log('Seeded recipes to DB');
  process.exit(0);
};

run().catch(err => { console.error(err); process.exit(1); });