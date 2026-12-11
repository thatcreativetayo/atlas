# Atlas — Decision Log

Record meaningful decisions here. Use newest entries first.

## Confirmed decisions

### 2026-12-11 — Product identity and experience
- Name: **Atlas**.
- Mobile-first, map-first.
- Coverage ambition: all four University of Jos campuses.
- Primary visual accent: rose.
- Typography: Onest.
- Icons: Hugeicons.
- Themes: dark and light.
- App should feel like a mobile app while being built with Next.js and Tailwind CSS.
- Preferred database: MongoDB.
- Offline behaviour should use periodically refreshed cached data.
- Include place details, routing, location sharing, AI assistance, accessibility and feedback/reporting capabilities.

### 2026-12-11 — Existing mapping should be leveraged
- Atlas should use existing mapping work as a head start.
- Competitor directories are research leads and comparison checklists.
- Obtain explicit permission or a valid licence before reusing competitor-owned data.
- Investigate OSM and university/student mapping sources.
- Every canonical geographic record must retain provenance and verification status.

## Recommended defaults (not yet user-approved)

- Browse without mandatory sign-in.
- Mobile bottom navigation: Explore, Saved, More.
- Search field remains the primary control on the map.
- First useful release focuses on map, search, place details, verified walking routes, offline place data and feedback.
- Location sharing and AI assistant follow after data/routing reliability is established.
- Use MongoDB GeoJSON and 2dsphere indexes for spatial search, with a separate pedestrian graph/routing system.
- Use IndexedDB for structured offline snapshots.
- Use MapLibre GL JS only after selecting a compatible map style/tile provider and validating terms.

## Open decisions

1. Which map style/tile provider meets Jos coverage, budget, attribution and caching needs?
2. Which routing engine or custom graph strategy is best for campus footpaths?
3. Can UniGuide and UniMaps share source data under explicit permission?
4. Which university unit or student mapping group can validate data?
5. Which authentication approach is justified for optional sync and location sharing?
6. Which AI provider, if any, meets cost and privacy requirements?
7. What campus data freshness targets are realistic?
8. Which offline map tile strategy, if any, is permitted and reliable on mobile web?
