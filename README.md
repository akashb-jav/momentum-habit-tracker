# Momentum

A habit tracker, built to learn full-stack development.

- `frontend/`: what you see in the browser (React, Vite, Tailwind CSS)
- `backend/`: the API that looks after the data (Python, FastAPI)

## Run it

You need Node.js 20.19+ or 22.12+, and Python 3.10+. Use two terminal windows, both starting in this folder.

Terminal 1, backend:

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
fastapi dev main.py
```

Terminal 2, frontend:

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173. Press Ctrl+C in a terminal to stop that server.

After the first time, the backend only needs `source .venv/bin/activate` and `fastapi dev main.py`, and the frontend only needs `npm run dev`.
