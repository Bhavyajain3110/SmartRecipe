# Smart Recipe Explorer - Full Submission

## Overview
This project is a MERN-stack application with GenAI integration placeholders. It includes
minimal automated tests (backend & frontend) to meet the assignment requirement.

## Contents
- backend/ : Express + Node app with MongoDB models, AI service placeholder, seed script and tests
- frontend/: React + Vite app with components, pages, services and UI tests (Vitest + Testing Library)
- postman_collection.json for quick API testing
- .env.example in both backend and frontend to help setup env variables

## Quick start (local)
1. Start backend:
   - cd backend
   - cp .env.example .env   # fill values (MONGO_URI, GEMINI_API_KEY)
   - npm install
   - npm run seed
   - npm run dev

2. Start frontend:
   - cd frontend
   - cp .env.example .env  # set VITE_API_URL to http://localhost:5000/api
   - npm install
   - npm run dev

## Run tests
- Backend tests (Jest + Supertest):
  cd backend
  npm test

- Frontend tests (Vitest + Testing Library):
  cd frontend
  npm run test

## Notes on AI integration
- The AI service uses a placeholder example for Google Generative Language (Gemini/Text-Bison).
- You must provide a valid API key in backend/.env as GEMINI_API_KEY or replace the implementation
  in src/services/aiService.js with another free provider (Hugging Face, OpenRouter, etc.).