import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import recipeRoutes from './routes/recipeRoutes.js';
import aiRoutes from './routes/aiRoutes.js';
import { connectDB } from './config/db.js';

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

if (process.env.MONGO_URI) {
  connectDB();
} else {
  console.warn('MONGO_URI not found in env — app will run but DB calls will fail');
}

app.use('/api/recipes', recipeRoutes);
app.use('/api/ai', aiRoutes);

app.get('/', (req, res) => res.json({ ok: true, message: 'Smart Recipe Explorer Backend' }));

app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));

export default app;