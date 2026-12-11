# Atlas — Product and Design Research

**Research snapshot:** 11 December 2026  
**Purpose:** identify the real opportunity, reusable groundwork, design patterns, and product loopholes before implementation.

## 1. Executive view

Atlas is not entering an empty market. UniGuide already advertises a UniJos map with 151 buildings, walking directions, live location support, search, community updates and a mobile-first interface. UniMaps advertises 71 named Naraguta places, entrances and an offline-save concept, while warning that its community data is still being verified.

This changes the strategy: Atlas should not compete by merely placing more pins on a map. Its opportunity is to create a more dependable, inclusive and low-friction campus navigation system across all four official UniJos campuses, with clear data provenance, robust offline behaviour, route confidence, useful place information and a feedback loop.

The strongest differentiators to investigate are:
- Verified coverage across all four campuses, not only the two campuses visible in competitor listings.
- Better place search: nicknames, abbreviations, departments, misspellings and natural language.
- Clear distinction between a mapped destination, a routable destination and a verified entrance.
- Offline-first campus data that tells users exactly what is cached and how fresh it is.
- Honest route guidance that avoids unverified shortcuts, restricted areas and inaccessible paths.
- A low-friction correction workflow with visible moderation outcomes.
- Thoughtful mobile UX for first-time visitors, students in a hurry and people with weak connectivity.

Do not assume these gaps are proven competitor weaknesses. They are hypotheses to validate through hands-on competitor testing and user research.

## 2. University context and campus coverage

The University of Jos identifies a four-campus structure:
1. Naraguta Campus (Permanent Site)
2. Bauchi Road Campus
3. Township (Gangare) Campus
4. Lamingo Campus

The university's official website describes its historical campuses and its Freedom of Information page explicitly names the four-campus structure. Atlas should use those official names in its data model, while supporting common aliases in search.

**Coverage implication:** all four campuses are in the product scope, but a campus must not be labelled fully navigable until it has verified place data and a connected pedestrian path network. Campus availability and routing coverage are separate statuses.

## 3. Competitor and existing-work landscape

### UniGuide

Public UniJos page:
https://uniguideng.com/campus/unijos

Its page advertises:
- 151 buildings and places.
- Naraguta Campus, Bauchi Road Campus and Hostel Area groupings.
- Lecture halls, faculties, departments, hostels, administration, libraries, health, banking, food and recreation categories.
- Walking directions.
- Searchable locations.

Its About page describes:
- Real-time location support and turn-by-turn guidance.
- Community contributions for location data, photos and updates.
- Mobile-first design and advanced search.
- Acknowledgements for OpenStreetMap contributors, YouthMappers University of Jos Chapter and Building & Survey Department students from the Class of 2024.

**How Atlas should use this:** treat the public directory as a discovery and coverage checklist. Contact the team to request a data export, API or explicit licence/permission for reuse. Ask specifically whether they can share source GeoJSON, building polygons, path geometries, entrance points, category metadata, update history and contributor attribution. Do not scrape or republish their compiled database without permission.

### UniMaps

Public page:
https://unimaps.com.ng/campuses/unijos-jos

Its page advertises:
- 71 named Naraguta places.
- East, South and South-west entrances.
- Academic buildings, lecture halls, libraries, hostels and facilities.
- An interactive map and save-for-offline positioning.
- An explicit warning that community map data is still being verified.

**How Atlas should use this:** compare its visible place names and categories with UniGuide and independent sources. Contact its owner for permission or source data. Treat its warning as a reason to validate each item rather than assuming the map is authoritative.

### OpenStreetMap (OSM)

OSM provides openly licensed geographic data under the Open Database License (ODbL). The OSM Foundation requires attribution and explains share-alike obligations for adapted databases.

**How Atlas should use this:** query relevant campus areas through appropriate OSM data services or a licensed extract; inspect buildings, footways, roads, gates and amenities; retain attribution and licence metadata; and get legal/licensing review before combining OSM-derived data with other datasets or distributing a derivative database.

### University and student mapping networks

The official university website and relevant departments can help validate campus naming and administrative boundaries. UniGuide's acknowledgements identify YouthMappers UniJos and Building & Survey students as potential contacts for mapping expertise and source-data provenance.

**Recommended outreach:** ask for a short technical conversation and a permissioned data-sharing route. Do not imply endorsement or affiliation unless formally granted.

## 4. Competitor comparison — public claims, not verified product testing

| Capability | UniGuide public claims | UniMaps public claims | Atlas target |
|---|---|---|---|
| UniJos map | Yes | Yes | Yes |
| Visible coverage | 151 buildings; Naraguta, Bauchi Road, Hostel Area | 71 Naraguta places | All four campuses |
| Search | Yes | Yes | Names, aliases, category, department and typo tolerance |
| Walking routes | Yes | Not clearly described on directory page | Verified pedestrian graph and honest route states |
| Live location | Yes | Not established by cited page | Permission-based, graceful GPS handling |
| Offline | Not established by cited page | Save-for-offline claim | Versioned local data; tiles subject to provider feasibility |
| Community updates | Yes | Community data warning | Structured corrections, moderation and audit trail |
| Data verification | Contributors acknowledged | Explicitly says still being verified | Per-record and per-path provenance/confidence |

This table describes what the cited public pages say. It is not a benchmark of actual route accuracy, offline reliability, performance or usability. Those require hands-on testing.

## 5. User needs and high-value jobs

The core user jobs are:
- "I'm new here. Show me where this faculty/building is."
- "I know the department name, not the building's official name."
- "I need the nearest gate or a sensible campus entrance."
- "I have a class in an unfamiliar room and I'm running late."
- "I have weak data. I still need the place name and a previously saved route."
- "Someone is coming to meet me. I want to share a temporary location safely."
- "This pin/path is wrong. I want to report it without filling a long form."
- "I'm helping a visitor. I need to send a simple destination link."

### Personas to validate (working hypotheses)

**New student:** knows faculty/department names, not campus geography; needs aliases and plain-language search.

**Returning student:** needs fast repeat navigation, favourites, recent destinations and minimal taps.

**Visitor/parent:** may not know campus slang or abbreviations; needs clear place descriptions, gates and shareable directions.

**Staff member:** needs reliable building and office information; may notice outdated names or moved offices.

**Community contributor/moderator:** needs a simple way to submit corrections and verify evidence without allowing malicious edits to publish immediately.

Do not build separate persona-specific apps. The same simple navigation system should serve all of them.

## 6. Design research and interaction principles

### Map-first, not map-only
The map is the main canvas. Search is the main control. A compact bottom navigation and contextual bottom sheet keep the map visible. Always offer a list/search alternative because maps can be difficult for screen-reader users, low-vision users, users with poor GPS, and users on slow devices.

### Search should be forgiving
- Search place names, aliases, departments, faculties, abbreviations and categories.
- Support typo tolerance and common spelling variations.
- Keep recent searches locally.
- Show useful suggestions before the user finishes typing.
- Avoid requiring exact official naming.
- Distinguish "no result" from "offline results only".
- If a query could match multiple campuses, ask the user to choose instead of silently choosing one.

### Reduce decision load
- One prominent primary action per state.
- Use progressive disclosure: basic place details first; secondary metadata lower down.
- Avoid stacking dialogs and sheets.
- Preserve the user's search and map position when they go back.
- Use familiar labels ("Directions", "Save", "Share") rather than clever labels.

### One-handed use
- Keep the main search field and key controls within comfortable reach.
- Put the primary route action in the lower contextual panel.
- Do not place essential controls only in top corners.
- Make touch targets generously sized (design target 44–48 CSS px where practical).
- Avoid swipe-only actions; provide visible buttons too.

### Route confidence
A beautiful line is not enough. Show route status and source confidence. Avoid claiming "accessible" unless the path has been surveyed for relevant accessibility attributes. If no verified route exists, explain why and offer a map/list view rather than inventing a shortcut.

### Offline honesty
Show a small, understandable status such as "Campus data saved · updated 2 hours ago" and distinguish it from basemap availability. Make it possible to see which campus data is saved. Do not imply live GPS, live sharing, fresh opening hours or current path conditions work offline.

## 7. Research gaps to close before launch

1. What are the actual geographic boundaries and entrances of all four campuses?
2. Which campus place datasets can be lawfully reused, and under what licence?
3. Do existing competitors expose data exports or APIs?
4. Which pedestrian paths are public, safe, accessible and currently open?
5. Are there campus-specific names/nicknames that students use more often than official names?
6. Which mobile browsers/devices are most common among intended users?
7. How unreliable is connectivity in each campus area and which data sizes are realistic?
8. How often do building names, room locations, gates and paths change?
9. Who can verify and moderate submitted changes?
10. Which languages or local naming variants should search support?

## 8. Proposed validation programme

Before broad implementation, run:
- 5–8 short interviews with students from different campuses and year groups.
- 2–3 interviews with staff, security, facilities or student affairs representatives if access is granted.
- 5 task-based usability tests using a clickable prototype.
- A field walk for a small sample of destinations on each campus, with permission and safe daylight conditions.
- A source-data audit comparing competitor listings, OSM and university-provided information.
- A weak-network test with cached data and deliberate stale-data scenarios.

Ask participants to complete tasks, not to rate whether they "like the design". Measure time to find a place, wrong turns, failed searches, confidence and whether they understood offline status.

## 9. Research sources

- University of Jos: https://unijos.edu.ng/
- UniJos Freedom of Information / campus structure: https://unijos.edu.ng/freedom-information-request
- UniGuide UniJos map: https://uniguideng.com/campus/unijos
- UniGuide About and mapping acknowledgements: https://uniguideng.com/aboutus
- UniMaps UniJos map: https://unimaps.com.ng/campuses/unijos-jos
- OpenStreetMap copyright/licence: https://www.openstreetmap.org/copyright
- Next.js PWA guide: https://nextjs.org/docs/app/guides/progressive-web-apps
- MongoDB geospatial queries: https://www.mongodb.com/docs/manual/geospatial-queries/
- Hugeicons React overview: https://hugeicons.com/docs/integrations/react/overview
- Hugeicons repository/licensing: https://github.com/hugeicons/hugeicons
- Onest font metadata and OFL: https://github.com/google/fonts/blob/main/ofl/onest/METADATA.pb

## 10. Research conclusion

Atlas should use existing campus mapping as a head start, not as a substitute for verification. The defensible product advantage is the quality of the combined dataset and the trustworthiness of the navigation experience: all-campus coverage, aliases, verified entrances and paths, offline data that behaves predictably, and a correction process that keeps the map current.
