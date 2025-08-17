# URL Shortener – Django + React (Vite)
This repository contains a Django REST API backend and a React (Vite) frontend.

## Quickstart

### 1) Backend
```bash
cd backend
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

Endpoints:
- `POST /api/shorten/` body: `{ "original_url": "https://...", "custom_code": "optional" }`
- `GET /<short_code>` → redirect

### 2) Frontend
```bash
cd frontend
npm install
npm run dev
```

Open the printed local URL (e.g., `http://127.0.0.1:5173`).

## Notes
- CORS is allowed for local dev in Django settings.
- The frontend keeps a session-only history of created links.
- `clicks` are tracked on each redirect.
