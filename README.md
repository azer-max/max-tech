# MAX TECH

Marketing and services site for MAX TECH: company pages, service cards, integrations, and a live **domain search / register** flow. Frontend is React + Vite with GSAP motion. An Express server serves the built site and the domain API.

## Run

```bash
npm install
npm run dev          # Vite + domain API plugin
# or production-style:
npm run build && npm start
```

Default app port follows Vite; production server uses `PORT` or `4173`.

## Algorithm — domain search & register

```
Browser (DomainSearchBox)
   │  POST /api/domain-search  { domain }
   ▼
Express  →  domainSearch.handleDomainSearch
   │  normalize query → call provider(s) under server/providers
   │  aggregate availability / suggestions
   ▼
JSON response → UI lists results
   │
   │  POST /api/domain-register  { …payload }
   ▼
handleDomainRegister → provider register path → success/error JSON
```

1. User types a domain in `DomainSearchBox`.
2. Client calls `searchDomains` / `submitDomainRegistration` in `src/lib/domainApi.js`.
3. Server handlers in `server/domainSearch.js` talk to configured providers (no secrets in the repo — use env).
4. Marketing pages (`services`, `projects`, `about`) are static data modules under `src/data/`; GSAP/ScrollTrigger drive intro and scroll motion.

## Stack

- React 19, React Router, Vite, GSAP
- Express 5 for static + `/api/domain-*`
