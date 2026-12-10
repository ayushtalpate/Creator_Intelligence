# CreatorPulse – AI-Powered Creator Intelligence Platform

> **"Turn Creator Data Into Smarter Content Decisions."**

CreatorPulse is a modern dark-first SaaS frontend built with **React 19**, **Vite**, **Tailwind CSS**, **Recharts**, and **Axios**, designed for integration with a **Java Spring Boot** API gateway and **Python FastAPI** ML service.

---

## Key Features

- **Main Dashboard (`/dashboard`)**: Channel KPIs with sparklines, interactive performance trends (7d / 30d / 90d / 1y), top-performing videos, AI channel insights, recommended next uploads, recent activity, and 12-month subscriber trajectory.
- **Channel Analytics (`/analytics`)**: Views, watch time, subscriber gained/lost flow, likes, comments, shares, average view duration, traffic sources, category performance, period comparisons, and CSV export.
- **Video Intelligence (`/videos`, `/videos/:id`)**: Search, filter, sort, grid/list views, multi-video comparison modal, retention curve, title/description/keyword audit, and AI improvement suggestions.
- **Creator-Side AI Recommendations (`/recommendations`)**: Transparent topic relevance scoring (historical match + audience interest + trend signals), filters, and detailed content briefs.
- **Content Ideas Studio (`/content-ideas`) & Strategy (`/strategy`)**: Interactive title, hook, outline, description, and keyword generator with save/edit/delete/status workflows and a 4-week publishing roadmap.
- **Audience Intelligence (`/audience`)**: Demographics, geography, returning vs new viewers, comment sentiment distribution & trend, NLP topic clusters, and extracted audience questions.
- **Competitor Analysis (`/competitors`)**: Public channel benchmarking, upload cadence & category mix comparison, content opportunity gaps, and explicit distinction for unavailable private metrics.
- **Reports & Connected Channels (`/reports`, `/channels`)**: Report previews/exports and Google OAuth 2.0 read-only channel management.
- **Authentication & Onboarding (`/login`, `/register`, `/forgot-password`, `/reset-password`, `/onboarding`)**: Split-screen auth pages with React Hook Form + Zod validation and JWT-ready Axios interceptors.

---

## Local Development Setup

### Prerequisites
- Node.js 20+ (tested on Node 24)
- npm 10+

### Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Configure environment variables
cp .env.example .env

# 3. Start Vite dev server
npm run dev
```

Open `http://localhost:5173`.

---

## Production Build

```bash
npm run build
npm run preview
```

---

## Docker & Docker Compose

```bash
docker compose up --build -d
```

The production Nginx container serves the SPA at `http://localhost:3000`.

---

## Backend Integration (Spring Boot + FastAPI)

Configure `.env`:

```env
VITE_API_BASE_URL=http://localhost:8080/api
VITE_DEMO_MODE=true
```

- All HTTP calls live in `src/services/` using the centralized Axios instance in `src/services/api.js`.
- JWT tokens stored under `creatorpulse_access_token` are automatically attached via the `Authorization: Bearer <token>` header.
- When `VITE_DEMO_MODE=true` and no live backend/JWT session is active, services fall back to realistic sample data from `src/data/` and display a clear **DEMO MODE** indicator in the top navigation bar.
