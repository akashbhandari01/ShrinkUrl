# Django Backend (URL Shortener)
## Setup
```bash
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

## Endpoints
- `POST /api/shorten/` JSON body: `{ "original_url": "https://...", "custom_code": "optional" }`
  - Response: `{ id, original_url, short_code, short_url, clicks, created_at }`
- `GET /<short_code>` → Redirects to the original URL

CORS is enabled for local development.
