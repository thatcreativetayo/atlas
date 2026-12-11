# Atlas

**Find your way around the University of Jos.**

Atlas is a mobile-first campus discovery and pedestrian navigation PWA for UniJos. It is designed around four campuses: Naraguta, Bauchi Road, Township (Gangare), and Lamingo.

## Stack

- Next.js App Router + TypeScript
- Tailwind CSS v4
- MongoDB (server-side integration)
- MapLibre GL JS (map renderer; provider configuration required)
- Onest typography
- Hugeicons
- PWA manifest and service worker

## Getting started

1. Install Node.js 22 or newer.
2. Copy `.env.example` to `.env.local`.
3. Install dependencies with your package manager.
4. Run `npm run dev`.
5. Open `http://localhost:3000`.

Environment variables are documented in `.env.example`. No credentials should be committed.

## Current implementation status

- [x] Next.js App Router foundation
- [x] Mobile-first Atlas application shell
- [x] Light and dark themes
- [x] Onest typography and Hugeicons integration
- [x] Four-campus selector and campus taxonomy endpoint
- [x] Search interaction for known campus records
- [x] PWA manifest and conservative app-shell service worker
- [ ] Verified campus place dataset and map coordinates
- [ ] Configured map style/tile provider
- [ ] Searchable places and place detail records
- [ ] Pedestrian graph and verified routing
- [ ] MongoDB persistence and moderation
- [ ] Versioned IndexedDB campus snapshots
- [ ] Authentication and saved-place sync
- [ ] Privacy-preserving location sharing
- [ ] Grounded AI assistant
- [ ] Automated and device-level test coverage

## Data integrity

The four campus names are the confirmed product taxonomy. This repository does not yet contain verified campus coordinates, building locations, entrances, pedestrian paths, photographs, opening hours or service information. The UI intentionally does not fabricate them.

MapLibre is a renderer, not a routing engine. MongoDB geospatial indexes are not pedestrian routing. Routing will only be enabled once verified pedestrian network data and a suitable routing strategy exist.

Offline app-shell caching is separate from campus-data snapshots and map tiles. No public tile server is used for bulk offline downloads.

## Source of truth

Read `AGENTS.md` and the documents in `docs/` before making product or architecture changes.
