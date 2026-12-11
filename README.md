# Atlas

**Find your way around the University of Jos.**

Atlas is a mobile-first campus discovery and pedestrian navigation PWA for UniJos. It is designed around four campuses: Naraguta, Bauchi Road, Township (Gangare), and Lamingo.

## Stack

- Next.js App Router + TypeScript
- Tailwind CSS v4
- MongoDB (server-side integration planned)
- MapLibre GL JS (renderer; map provider configuration required)
- Google Sans Flex typography
- Hugeicons
- React Bits (locally owned Spotlight Card component)
- PWA manifest and conservative app-shell service worker

## Getting started

1. Install Node.js 22 or newer.
2. Copy \`.env.example\` to \`.env.local\`.
3. Install dependencies with pnpm.
4. Run \`pnpm dev\`.
5. Open \`http://localhost:3000\`.

## Current implementation

- [x] Responsive app shell with Explore, Saved and More screens
- [x] Dark-first theme with a persistent light-mode option
- [x] Four-campus selector and local campus preferences
- [x] Campus search and saved-campus list
- [x] Browser location permission request
- [x] Local feedback drafts
- [x] React Bits Spotlight Card interaction
- [x] PWA manifest and conservative app-shell service worker
- [ ] Verified campus place dataset and coordinates
- [ ] Configured map style/tile provider
- [ ] Place search, details and categories
- [ ] Verified pedestrian graph and routing
- [ ] MongoDB persistence and report moderation
- [ ] Versioned IndexedDB campus snapshots
- [ ] Authentication and saved-place sync
- [ ] Privacy-preserving location sharing
- [ ] Grounded AI assistant
- [ ] Automated and device-level test coverage

## Data integrity

The four campus names are the confirmed product taxonomy. This repository does not yet contain verified campus coordinates, building locations, entrances, pedestrian paths, photographs, opening hours or service information. The interface intentionally does not fabricate them.

MapLibre is a renderer, not a routing engine. MongoDB geospatial indexes are not pedestrian routing. Routing will only be enabled once verified pedestrian network data and a suitable routing strategy exist.

Offline app-shell caching is separate from campus-data snapshots and map tiles. No public tile server is used for bulk offline downloads.

## Source of truth

Read \`AGENTS.md\` and the documents in \`docs/\` before making product or architecture changes.
