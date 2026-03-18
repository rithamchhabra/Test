# Autonomous AI Web IDE

Haan, ye **web app** hai ✅

Is project me 2 parts hain:
- **Frontend (Next.js)**: browser me IDE UI dikhata hai
- **Backend (Express API)**: AI planning, metadata, health APIs deta hai

Dono milke full app banate hain.

---

## Project Structure

- `apps/web` → Frontend (UI)
- `apps/server` → Backend (API)

---

## Run Kaise Kare (Easy)

### 1) Dependencies install karo

```bash
npm install
```

### 2) Frontend + backend dono ek saath start karo

```bash
npm run dev
```

Isse 2 servers chalenge:
- Frontend: `http://localhost:3000`
- Backend: `http://localhost:4000`

---

## Agar alag alag chalana ho

Terminal 1:

```bash
npm run dev:web
```

Terminal 2:

```bash
npm run dev:server
```

---

## App use kaise kare

1. Browser me `http://localhost:3000` kholo.
2. Aapko VS Code-style layout dikhega:
   - Left: File Explorer
   - Center: Editor
   - Right: AI Agents panel
   - Bottom: Terminal panel
3. Backend check karne ke liye:
   - `http://localhost:4000/api/health`
   - `http://localhost:4000/api/meta/capabilities`

---

## API Endpoints

- `GET /api/health`
- `POST /api/ai/plan` with `{ "prompt": "Build a todo app" }`
- `GET /api/meta/capabilities`

---


## GitHub me code bhejne ke steps

Agar aap chahte ho ki ye code GitHub pe chala jaye, ye commands run karo:

```bash
git remote add origin https://github.com/<YOUR_USERNAME>/<YOUR_REPO>.git
git push -u origin work
```

Agar remote pehle se add hai, to sirf:

```bash
git push
```

> Note: Is environment me GitHub remote configured nahi tha, isliye automatic push nahi ho saka bina aapke repo URL/auth ke.

---

## Build & Checks

```bash
npm run lint
npm run build
```

---

## Next Implementation Steps

1. Replace editor placeholder with Monaco Editor component and language services.
2. Wire xterm.js terminal to backend PTY execution.
3. Add file system CRUD endpoints with workspace sandboxing.
4. Integrate Google Gemini for planner/coder/debugger/tester agent prompts.
5. Add GitHub OAuth + REST integration for clone/commit/push workflows.
6. Implement Playwright UI-testing runner and screenshot capture hooks.
7. Add persistent project memory + semantic code search index.
