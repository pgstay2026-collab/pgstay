# PGStay (YAHIN) — Project Analysis, Backend Architecture & Security Plan

## 1. Project Purpose & Core Value Proposition
PGStay (YAHIN) is a **student-first accommodation discovery and verification platform** focused initially on Malla Reddy University (MRU), Hyderabad (Maisammaguda, Dulapally, Kompally) and architected to scale across multi-university corridors.

- **Problem Solved:** Students face broker spam, unverified photos, opaque pricing, and inaccurate campus commute times.
- **Solution:** A zero-brokerage directory with verified listings, transparent room-tier pricing, live distance/walk-time calculation, interactive map discovery, side-by-side comparison, and direct caretaker contact / Google Maps directions.

---

## 2. Zero-Lag Geolocation & Spatial Sorting Architecture

### Current Client-Side Fast Path (`src/utils/geoLocation.ts`)
To eliminate perceived latency when a user opens the deployed app:
1. **Synchronous Cache Hydration:** On initial render, `getCachedGeo()` reads `pgstay_geo_cache_v1` from `localStorage` in `< 1ms` — zero loading spinners or layout shift.
2. **Non-Blocking Background Refresh:** `App.tsx` triggers `requestUserLocation()` asynchronously on mount with `enableHighAccuracy: false`, `maximumAge: 300_000` (5-minute browser cache), and `timeout: 5000`, falling back gracefully to MRU Campus (`17.5565, 78.4485`) if denied.
3. **Deduplicated Event Bus:** In-flight requests are deduplicated (`inflightRequest`) and broadcast via `pgstay_geo_updated` so `ExploreView`, `MapView`, and `PropertyDetailView` update instantaneously without page reloads.
4. **$O(N)$ Memoized Haversine Sort:** `useNearbyStays()` computes exact Haversine distances and walking/cycling estimates across 50 stays in `< 0.1ms`.

### Production Scaling Path (10,000+ Properties Across Multiple Cities)
When scaling beyond a few hundred listings:
- **Database:** PostgreSQL + **PostGIS** (`GEOGRAPHY(Point, 4326)` with a `GIST` spatial index).
- **Query:** `ST_DWithin(location, ST_MakePoint(:lng, :lat)::geography, :radiusMeters)` + `ORDER BY location <-> ST_MakePoint(:lng, :lat)::geography LIMIT 20` executes in `< 5ms` at 100k+ rows.
- **Edge Caching:** Round coordinates to 3 decimal places (~110m grid cell) as a Redis/CDN cache key (`nearby:${lat3}:${lng3}:${filtersHash}`) with a 60-second TTL for instant edge responses.

---

## 3. Recommended Production Backend Architecture

### Stack
- **API Layer:** Vercel Serverless / Edge Functions (already configured via `vercel.json`) or Node.js (Fastify/Express) behind Cloudflare.
- **Database & Auth:** Supabase (PostgreSQL + PostGIS + Row-Level Security + JWT Auth) or Firebase Auth + Cloud SQL.
- **Media Storage:** Cloudflare R2 or AWS S3 with WebP/AVIF resizing and signed upload URLs for property owners.

### Core API Endpoints
| Endpoint | Method | Auth | Purpose |
| :--- | :--- | :--- | :--- |
| `/api/auth/login` & `/signup` | `POST` | Public | Issues short-lived JWT access token + HttpOnly refresh cookie |
| `/api/stays/nearby` | `GET` | Public | Spatial query (`lat`, `lng`, `radius`, `type`, `budget`) |
| `/api/stays/:id` | `GET` | Public | Full stay details, room tiers, and verified status |
| `/api/directions` | `GET` | **Required** | Validates user session (`401` if unauthenticated), logs audit event, returns Google Maps Directions URL (`api/directions.ts`) |
| `/api/enquiries` | `POST` | **Required** | Rate-limited student-to-caretaker enquiry & visit log |
| `/api/admin/verify` | `PATCH` | **Admin RBAC** | Approves/rejects property verification audits |

---

## 4. Security & Privacy Structure

### Authentication & Authorization (RBAC)
- **Roles:** `student`, `owner`, `admin`.
- **Protected Actions:** Viewing turn-by-turn Google Maps directions (`/api/directions`), submitting enquiries, saving shortlists, and editing profiles require a valid authenticated session.
- **Database Enforcement:** PostgreSQL **Row-Level Security (RLS)** ensures students can only read/write their own `profiles`, `saved_stays`, and `enquiries`, while `admin` routes require verified admin claims.

### Abuse Prevention & Platform Restrictions
1. **Rate Limiting:** Upstash Redis sliding-window rate limits per IP and per user ID (`30 req/min` on `/api/directions` and `/api/stays/nearby`, `5 req/hr` on `/api/enquiries`) to block scrapers and spam.
2. **Input & Coordinate Validation:** Strict schema validation (Zod) on all query/body params (`lat` in `[-90, 90]`, `lng` in `[-180, 180]`, sanitized `stayId`) as implemented in `api/directions.ts`.
3. **Anti-Scraping & Contact Protection:** Mask raw caretaker phone numbers behind authenticated click-to-reveal or masked proxy numbers so unauthenticated bots cannot harvest owner contacts.
4. **Security Headers:** Enforce `Content-Security-Policy`, `Strict-Transport-Security`, `X-Frame-Options: DENY`, and `Referrer-Policy: strict-origin-when-cross-origin` in `vercel.json`.
5. **Data Privacy (DPDP Act Alignment):** Minimal PII collection (name, student email, stay preferences), explicit consent on signup, zero third-party data resale, and 1-click account/data reset in `ProfileView` Settings.

---

## 5. Phased Implementation Roadmap
- **Phase 1 (Current):** Client-side SPA with 50 verified mock stays, zero-lag Haversine geolocation, interactive Leaflet map, authenticated Google Maps Directions gate (`api/directions.ts`), and full UI flows.
- **Phase 2 (Database & Real Auth):** Connect Supabase Auth (OTP / Google / `@mru.edu.in` domain verification) + PostgreSQL/PostGIS `stays` table and persist `saved_stays` & `enquiries`.
- **Phase 3 (Owner Portal & Multi-Campus):** Launch property owner onboarding with document/photo verification, automated audit logs, and multi-university expansion.
