NewsPortal - Starter (React + Vite + Tailwind + Redux)
Features:
- Frontend-only auth (localStorage)
- Dark/Light theme toggle (persisted)
- Search, category filter, pagination
- Save articles (Redux + localStorage)
- Pages: Home, Saved, Login, Register, Profile

Commands:
npm install
npm run dev

Env:
Create .env with VITE_API_KEY and optional VITE_API_SOURCE ('currents' or 'newsdata')

Notes:
- API keys in frontend are public for demo only.
- If hitting CORS or API limits, switch provider or use serverless proxy.
