# Atlas

**Find your way around the University of Jos.**

Atlas is a mobile-first campus discovery and pedestrian navigation experience for the University of Jos. It brings campus places, searchable directories, walking directions, saved destinations, community corrections and carefully controlled location sharing into one app-like web experience.

> Product preparation repository. Application implementation is intentionally not included in this initial documentation commit.

## Product direction

- **Name:** Atlas
- **Experience:** map-first, mobile-first, installable PWA
- **Coverage:** Naraguta, Bauchi Road, Township (Gangare), and Lamingo campuses
- **Stack direction:** Next.js App Router, TypeScript, Tailwind CSS, MongoDB
- **Map renderer:** MapLibre GL JS (provider/style to be selected after evaluation)
- **Typography:** Onest
- **Icons:** Hugeicons
- **Theme:** dark and light, with a restrained rose accent
- **Offline:** periodic local snapshots of campus data; offline basemap tiles are a separate provider/licensing/technical decision

## What Atlas should make easy

1. Open Atlas and understand where you are.
2. Search using a building name, department, nickname, category or plain-language query.
3. See the destination on the map and understand what it is.
4. Get a verified walking route with distance and a clearly qualified ETA.
5. Save places and access useful campus information with weak or no connectivity.
6. Suggest corrections and report incorrect places or blocked paths.
7. Share a live location only with explicit consent and clear expiry/revocation controls.

## Read the source of truth

| Document | Purpose |
|---|---|
| [Product research](docs/PRODUCT-RESEARCH.md) | Competitors, existing mapping work, user problems and research gaps |
| [PRD](docs/PRD.md) | Product scope, requirements and success measures |
| [UX specification](docs/UX-SPEC.md) | Navigation, screen behaviour, journeys and edge cases |
| [Design system](docs/DESIGN-SYSTEM.md) | Onest, Hugeicons, rose palette, themes and component rules |
| [Technical architecture](docs/TECHNICAL-ARCHITECTURE.md) | Next.js, MongoDB, maps, routing, PWA and security |
| [Campus data strategy](docs/DATA-STRATEGY.md) | Data sources, provenance, reuse and verification |
| [Risk register](docs/RISK-REGISTER.md) | Product, technical, legal and operational loopholes |
| [Roadmap](docs/ROADMAP.md) | Recommended implementation sequence |
| [Decision log](docs/DECISIONS.md) | Confirmed choices and unresolved decisions |

## Core product principles

- **Find first, explain second.** Search and directions should be immediately discoverable.
- **Map is the home, not the whole product.** A list/search alternative is essential for accessibility, weak GPS and low-end devices.
- **Never fake certainty.** Show whether a place or path is verified, approximate, outdated or community-submitted.
- **Offline is a feature, not a marketing claim.** Show what is available offline and when it was last refreshed.
- **Privacy by default.** Do not expose a person's live location publicly or retain location history without a clear need and consent.
- **Fast on real phones.** Prioritize low data use, responsive interactions and graceful failure on unstable networks.
- **Reuse responsibly.** Existing maps are valuable starting points, but data reuse must respect licensing and owner permissions.

## Current status

- [x] Product name and broad direction established
- [x] Four-campus coverage confirmed as the product ambition
- [x] Mobile-first, map-first approach established
- [x] Preferred stack and visual foundations recorded
- [x] Initial competitor and data-source research documented
- [ ] Verify and obtain reusable campus datasets
- [ ] Conduct student/staff usability interviews and field validation
- [ ] Select map style/tile provider and routing engine
- [ ] Validate offline behaviour on target mobile browsers
- [ ] Build and test the application

## Important research links

- [University of Jos](https://unijos.edu.ng/)
- [UniGuide UniJos map](https://uniguideng.com/campus/unijos)
- [UniGuide acknowledgements](https://uniguideng.com/aboutus)
- [UniMaps UniJos map](https://unimaps.com.ng/campuses/unijos-jos)
- [OpenStreetMap copyright and licence](https://www.openstreetmap.org/copyright)
- [Next.js PWA guide](https://nextjs.org/docs/app/guides/progressive-web-apps)
- [MongoDB geospatial queries](https://www.mongodb.com/docs/manual/geospatial-queries/)
- [Hugeicons React docs](https://hugeicons.com/docs/integrations/react/overview)
- [Onest font source](https://github.com/simpals/onest)

## Working agreement

Codex should read [AGENTS.md](AGENTS.md) before making changes. Implement one roadmap task at a time, show the result, run checks, and wait for review before moving to the next major phase.
