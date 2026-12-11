# Atlas — Agent Instructions

You are working on **Atlas**, a mobile-first campus discovery and pedestrian navigation PWA for the University of Jos (UniJos).

## Product truth
- Product name: Atlas. Do not call it UJ Atlas in UI, metadata, or documentation.
- Audience: students, staff, visitors, new students and people helping others navigate UniJos.
- Coverage ambition: all four official campuses — Naraguta, Bauchi Road, Township (Gangare), and Lamingo.
- Experience: map-first, mobile-first, app-like web experience built with Next.js and Tailwind CSS.
- Backend preference: MongoDB.
- Brand: Google Sans Flex typeface, Hugeicons, rose accent, complete dark and light themes.
- Offline strategy: periodically refresh and retain useful campus data locally. Never promise full offline map tiles until the tile provider and browser implementation have been proven.
- The user owns implementation with Codex. These documents are the product and design source of truth.

## Mandatory working rules
1. Read `README.md` and the relevant documents in `docs/` before proposing or implementing a change.
2. Follow the scope and acceptance criteria in `docs/PRD.md`, `docs/UX-SPEC.md`, and `docs/ROADMAP.md`.
3. Do not silently change product decisions. Record material changes in `docs/DECISIONS.md`.
4. Work in small, reviewable increments. Do not generate the entire product in one pass.
5. Before adding a feature, identify its user problem, failure states, accessibility needs, data requirements, privacy impact and acceptance criteria.
6. Never invent campus coordinates, building footprints, pedestrian paths, entrances, opening hours, contact details, photos, accessibility claims or service availability.
7. Every imported geographic record must retain source, licence/provenance, import date and verification status.
8. Competitor listings are research leads, not permission to scrape or republish their proprietary database. Request permission or use independently licensed/open data.
9. Never use OpenStreetMap public tile servers as a bulk offline tile-download source. Respect tile-provider terms and attribution.
10. A map renderer is not a routing engine. MapLibre displays map data; it does not calculate reliable pedestrian routes.
11. MongoDB geospatial queries are not pedestrian routing. Use GeoJSON and 2dsphere indexes for geographic search; use a separately validated pedestrian graph/routing service for routes.
12. All location sharing must be opt-in, private by default, recipient-authorized, time-limited, revocable and designed to minimize location retention.
13. Never expose MongoDB credentials, map provider secrets, AI keys, signing secrets or privileged server credentials to the browser.
14. Use server-side validation, authorization checks and rate limits for every write endpoint. Treat client state as untrusted.
15. Support keyboard use, screen readers, reduced motion, visible focus, adequate contrast and generous touch targets.
16. Do not use colour as the only way to communicate status.
17. Keep mobile interaction simple: clear labels, one primary action per state, predictable back behaviour, and no unnecessary modal stacks.
18. Do not add AI to a workflow that is faster and clearer with ordinary search or filters.
19. Report what was actually tested. Never claim a test, map route, offline mode or permission check passed if it was not run.
20. Do not commit secrets, real personal location histories, or unlicensed datasets.

## Preferred implementation conventions
- Next.js App Router with TypeScript and Tailwind CSS.
- PWA behaviour should use a manifest and a carefully scoped service worker.
- Use Google Sans Flex with a self-hosted or properly configured font source.
- Use Hugeicons from the appropriate React package; prefer the free MIT-licensed icon set unless a valid Pro licence is supplied.
- Use semantic HTML and accessible component primitives.
- Keep geospatial data versioned and separate from user-generated content.
- Prefer server components by default; use client components only where interaction or browser APIs require them.
- Use IndexedDB for structured offline snapshots and a documented cache versioning/invalidation strategy.
- Keep map tile caching separate from application-data caching.

## Definition of done
A task is done only when:
- Its acceptance criteria are met.
- Loading, empty, error, offline and permission-denied states are considered.
- Mobile and desktop layouts are checked.
- Keyboard and screen-reader behaviour is reasonable.
- Relevant lint, type, unit and build checks pass.
- Documentation is updated when architecture, data, privacy or UX behaviour changes.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
