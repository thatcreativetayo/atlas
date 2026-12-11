# Atlas

**Find your way around the University of Jos.**

Atlas is the mobile-first campus discovery and pedestrian navigation PWA for UniJos. The frontend lives here; the backend is maintained separately in [atlas-api](https://github.com/thatcreativetayo/atlas-api).

## Stack
- Next.js App Router + TypeScript
- Tailwind CSS v4
- MapLibre GL JS (renderer)
- Google Sans Flex + Hugeicons
- React Bits Spotlight Card and Glare Hover
- A command palette based on 21st.dev interaction patterns
- IndexedDB for versioned campus snapshots
- PWA app-shell caching

## Local development
```bash
pnpm install
cp .env.example .env.local
pnpm dev
```
Set `NEXT_PUBLIC_ATLAS_API_URL` to the running atlas-api service. Configure `NEXT_PUBLIC_MAP_STYLE_URL` only after choosing a provider whose terms permit your use. Do not use the public OSM standard tile service for bulk downloads.

## Current features
- Responsive Explore / Saved / More navigation
- Four campus selector and local campus preferences
- API-backed verified place search
- IndexedDB campus snapshots with stale/offline fallback
- MapLibre renderer for verified place records when a style provider is configured
- Saved campuses and places stored locally
- API-backed product feedback and map correction submissions
- Keyboard-accessible command palette (⌘K / Ctrl+K)
- Dark/light design system
- PWA app-shell cache

## Data integrity and release gates
No fabricated building coordinates, campus centers, entrances, routes, opening hours, or photos. Public place search and snapshots only expose records marked verified. Routing is only available when a connected, verified, explicitly open pedestrian graph exists.

The app shell cache, Atlas data snapshots and map tile cache are separate systems. A saved snapshot does not imply offline basemap tiles. See `docs/` and the backend repository for the full data and privacy model.
