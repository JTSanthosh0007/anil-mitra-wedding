# PRD — Anil & Mitra Wedding Invitation

## Original problem statement
"create me a website for wedding invite and it must be in indian stelay and also clone this websiet i need https://myshaadhilink.in/invitation/traditional-invitation?to=Guest&demo=true like this only see same and for wedding deatiles are this image seee and also i need in to langeages and google map fo rlocation also ok"
(3 photos of printed cards: English, Kannada, and illustrated card for Javalgere Thalepalli family — Chi. J.T. Anil weds Chi.Kum.Sou. Mitra.)

User choices: English + Kannada; background soft instrumental music with play/pause; guest name from `?to=` link with "Dear Guest" fallback; RSVP (default yes).

## Architecture
- React single-page invite (`/`, `/invitation`), framer-motion + Lenis smooth scroll, all copy in `src/lib/content.js` (en/kn).
- FastAPI: `POST /api/rsvp`, `GET /api/rsvp` (header X-Admin-Key = RSVP_ADMIN_KEY). Mongo collection `rsvps`.
- `/rsvps` page for the family to view replies with the key.
- Assets in `public/assets` (AI-generated Ganesha, gopuram, garland, elephants, couple illustration; veena music CC0 from archive.org "Kiravani – L. Ramakrishnan").
- Google Maps embed (no API key) + directions link.

## Implemented (2026-12-10)
- Temple-door opening gate with guest name, Ganesha, music start
- Hero with marigold toran, masked line reveal of names, 3D mouse tilt, gopuram parallax
- Marquee, blessings card (deities, shloka, panchanga, elders), bride & groom section, events (Reception 23 Jan 7pm, Muhurtham 24 Jan 9–9:45am Kumbha Lagnam), countdown, Tokyo the dog, venue map, RSVP, hosts/phones, WhatsApp share/copy link, add-to-calendar
- EN / ಕನ್ನಡ toggle, music toggle, favicon/logo mark

## GitHub Pages (2026-12-13)
- Repo JTSanthosh0007/anil-mitra-wedding (public), Pages from main → https://jtsanthosh0007.github.io/anil-mitra-wedding/
- Static build: PUBLIC_URL=/anil-mitra-wedding, REACT_APP_RSVP_WHATSAPP=918861312616 (RSVP opens WhatsApp), BUILD_PATH=/tmp/ghbuild, 404.html copy for SPA
- Asset paths use `asset()` helper so they work under the sub-path; preview still saves RSVPs to the backend

## Backlog
- P1: Real couple photos / gallery section
- P1: Per-guest personalised links generator
- P2: Devata Karya (23 Jan) event card if family wants it
- P2: Export RSVP list to CSV
