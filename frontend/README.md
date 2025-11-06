# Vibe Commerce - Premium Shopping Cart

A **full-stack e-commerce cart** with **React + Node.js + SQLite** and **stunning modern UI**.

## Features
- Products from **Fake Store API** (fallback mock)
- Persistent cart with **SQLite**
- Add / update / remove items
- **Checkout → Animated receipt modal**
- **Glassmorphism cards**, gradients, animations
- Fully **responsive** (mobile-first)
- **Heroicons** for professional icons

## Tech Stack
- **Frontend**: React, Vite, Tailwind CSS, Heroicons
- **Backend**: Node.js, Express, SQLite
- **APIs**: RESTful (`/api/products`, `/api/cart`, `/api/checkout`)

## Setup

### Backend
```bash
cd backend
npm install
npx nodemon server.js

### Frontend
cd frontend
npm install
npm run dev