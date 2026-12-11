# Atlas

**Find your way around the University of Jos.**

Atlas is a mobile-first campus discovery and pedestrian navigation PWA. The frontend lives here; the backend is maintained separately in [atlas-api](https://github.com/thatcreativetayo/atlas-api).

## Stack
- Next.js App Router + TypeScript
- Tailwind CSS v4
- MapLibre GL JS + OpenFreeMap
- Google Sans Flex + Hugeicons
- React Bits: Spotlight Card, Glare Hover and Magnet
- 21st.dev-inspired Shimmer Button and command interactions
- IndexedDB for versioned campus snapshots
- PWA app-shell caching

## Local development
```bash
pnpm install
cp .env.example .env.local
pnpm dev
```
Set `NEXT_PUBLIC_ATLAS_API_URL` to the running atlas-api service. The default map style is OpenFreeMap Liberty; override `NEXT_PUBLIC_MAP_STYLE_URL` only if you have a suitable MapLibre style and have reviewed its licence.

## Screens
- `/` Explore, campus selection, verified place search, saved places and map.
- `/assistant` Atlas Assistant powered by NVIDIA Nemotron 3 Ultra with verified-data tools.
- `/directions` pedestrian directions between places with verified entrance connections.
- `/account` email OTP sign-in and account-backed saved places.
- `/sharing` consent-based temporary location sharing.
- `/share/:token` recipient consent and latest shared location.
- `/admin` private moderation, place review and data import.

## Data integrity
No fabricated building coordinates, campus centers, entrances, routes, opening hours or photos. Public place search and snapshots only expose records marked verified. Directions are available only when both places connect to a verified entrance node and verified open pedestrian graph. The admin import workflow records source attribution and rights.

## AI
The assistant uses the NVIDIA NIM OpenAI-compatible API. Configure `NVIDIA_API_KEY` in the backend. The selected model is `nvidia/nemotron-3-ultra-550b-a55b`. It has tools for verified place search/details, categories, campus coverage, walking routes, nearby places (only after explicit location sharing), reviewed campus knowledge, saved places and the signed-in user's own share-session status. It does not create or revoke shares and does not invent campus data.

NVIDIA's free endpoint is a development/testing endpoint subject to trial terms, availability and rate limits; it is not a guarantee of unlimited production inference.

## Location privacy
Location is never collected by default. The user explicitly enables it for nearby AI results or starts a share session. Share recipients must accept before the owner can publish updates. Shares expire automatically, can be revoked and store only the latest location, not a movement history. Browser updates run only while the owner page is active; background tracking is not promised.

## Deployment
Configure the backend secrets in [atlas-api](https://github.com/thatcreativetayo/atlas-api): MongoDB, admin token, session secret, Resend key/from address and NVIDIA key. Configure the frontend API URL and deployed CORS origin. Authentication requires a verified sender domain in Resend for production. No API keys belong in `NEXT_PUBLIC_*` variables.
