// backend/server.js
import express from 'express';
import cors from 'cors';

import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load the .env that sits next to server.js
dotenv.config({ path: path.join(__dirname, '.env') });

if (!process.env.GEMINI_API_KEY) {
  throw new Error('GEMINI_API_KEY is missing; set it in backend/.env');
}


const app = express();

app.use(cors({ origin: ['http://localhost:3000'] }));
app.use(express.json()); // Built-in JSON body parser

app.get('/', (_req, res) => {
  res.send('🚀 Marketier Backend is running! Use POST /generate to create captions.');
});

app.get('/api/test', (_req, res) => {
  res.json({ message: 'API is working ✅' });
});

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

app.post('/generate', async (req, res) => {
  const { business, goal } = req.body;

  try {
    const prompt = `Generate 5 Instagram post captions with emojis and hashtags for a ${business}. Goal: ${goal}.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const captions = response.text();

    res.json({ captions });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Something went wrong' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`✅ Server running on http://localhost:${PORT}`)
);
