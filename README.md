# Autonomous AI Web IDE

Ab project me placeholder-only demo nahi, balki **working IDE foundation** hai ✅

## Kya working hai abhi

- **Monaco editor integrated** with editable real code view
- **Workspace file explorer** backed by backend file APIs
- **Open + edit + save file flow** from frontend to backend
- **AI planner panel** jo backend `/api/ai/plan` se plan fetch karta hai
- **Browser terminal via xterm.js** with `help`, `clear`, `status`
- **Express backend APIs** for health, planner, metadata, and workspace files
- **Env-based config** for API URL, CORS, and workspace root

---

## Project Structure

- `apps/web` → Next.js frontend (IDE UI)
- `apps/server` → Express backend (AI + metadata + workspace APIs)
- `apps/server/workspace-data` or configured `WORKSPACE_ROOT` → editable files

---

## Env setup

### Backend env
`apps/server/.env`

```env
PORT=4000
ALLOWED_ORIGIN=http://localhost:3000
WORKSPACE_ROOT=workspace-data
GEMINI_API_KEY=your_gemini_api_key_here
```

### Frontend env
`apps/web/.env.local`

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:4000
```

> Examples included: `.env.example`, `apps/server/.env.example`, `apps/web/.env.local.example`

---

## Run Kaise Kare

```bash
npm install
npm run dev
```

Open:
- Frontend: `http://localhost:3000`
- Backend: `http://localhost:4000`

Alag run karna ho:

```bash
npm run dev:web
npm run dev:server
```

---

## Working API Endpoints

- `GET /api/health`
- `GET /api/meta/capabilities`
- `POST /api/ai/plan`
- `GET /api/workspace/tree`
- `GET /api/workspace/file?path=src/main.ts`
- `PUT /api/workspace/file`

Example save request:

```bash
curl -X PUT http://localhost:4000/api/workspace/file \
  -H "Content-Type: application/json" \
  -d '{"path":"README.md","content":"Updated from API"}'
```

---

## Current limitations

- Terminal abhi browser-simulated hai, host shell execution nahi karta.
- Gemini API key documented hai, lekin real LLM integration next step hai.
- GitHub clone/commit/push abhi in-app implemented nahi hai.

---

## Build & Checks

```bash
npm run lint
npm run build
```

---

## Deploy on Render

Repo me `render.yaml` add kar diya gaya hai so you can create both services from a Render Blueprint:

- `autonomous-ai-web-ide-api` → Express backend
- `autonomous-ai-web-ide-web` → Next.js frontend

### Render setup notes

- Backend service `ALLOWED_ORIGIN` ko frontend Render URL par set karo.
- Frontend service `NEXT_PUBLIC_API_BASE_URL` ko backend Render URL par set karo.
- Backend workspace files persist karne ke liye Render disk use karta hai at `/var/data/workspace`.
- `GEMINI_API_KEY` ko Render dashboard me manually set karna hoga jab aap real model integration add karoge.

### Deploy steps

1. Repo ko GitHub par push karo.
2. Render dashboard me **New + > Blueprint** select karo.
3. Is repo ko connect karo; Render `render.yaml` detect karega.
4. Required env values fill karo:
   - `ALLOWED_ORIGIN`
   - `NEXT_PUBLIC_API_BASE_URL`
   - `GEMINI_API_KEY`
5. Backend ke liye disk enable/keep karo so workspace file edits survive redeploys.

> Note: Backend workspace persistence Render disk par depend karta hai.
