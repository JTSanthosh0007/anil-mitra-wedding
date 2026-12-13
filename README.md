# Anil & Mitra — Wedding Invitation

Javalgere Thalepalli Family's wedding invitation (English + ಕನ್ನಡ) — 24 January 2027, Ballari.

Live site: https://jtsanthosh0007.github.io/anil-mitra-wedding/ (served from the `gh-pages` branch)

## Structure
- `frontend/` — React app (src/ components, public/ assets, package.json)
- `backend/` — FastAPI + MongoDB for RSVP replies (`POST /api/rsvp`, `GET /api/rsvp` with `X-Admin-Key`)

## Run locally
- Frontend: `cd frontend && yarn install && yarn start` (copy `.env.example` to `.env`)
- Backend: `cd backend && pip install -r requirements.txt && uvicorn server:app --port 8001` (copy `.env.example` to `.env`)

## Build for GitHub Pages
```
cd frontend
PUBLIC_URL=/anil-mitra-wedding REACT_APP_BACKEND_URL= REACT_APP_RSVP_WHATSAPP=918861312616 yarn build
cp build/index.html build/404.html && touch build/.nojekyll
```
Publish the `build/` folder to the `gh-pages` branch.

Personal links: add `?to=Name`, e.g. `/anil-mitra-wedding/?to=Ravi`.
