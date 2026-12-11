# Atlas — Product Requirements Document

**Status:** Draft v1.0  
**Product:** Atlas  
**Platform:** Mobile-first web app / installable PWA  
**Primary geography:** University of Jos, Nigeria

## 1. Product statement

Atlas helps students, staff and visitors find places and navigate the University of Jos campuses with confidence, including when connectivity is unreliable.

## 2. Problem

UniJos is a multi-campus university. People may know a faculty, department, lecturer, hall or service by a name that differs from the official building name. New students and visitors may not know which campus a destination belongs to, which entrance to use, or how to walk there. Existing map projects provide a useful starting point, but public information indicates differences in coverage and verification status.

Atlas should reduce the time, uncertainty and effort required to move from "I need to find this place" to "I know where to go and how to get there."

## 3. Goals

1. Make campus places discoverable through simple search and map browsing.
2. Provide accurate pedestrian directions where the underlying paths are verified.
3. Cover all four official campuses in a consistent information model.
4. Remain useful during weak or absent connectivity through periodic local data snapshots.
5. Make it easy to report incorrect information and improve the dataset.
6. Offer privacy-respecting location sharing.
7. Provide a natural-language assistant grounded in Atlas data.
8. Deliver an app-like, accessible, fast mobile experience.

## 4. Non-goals

- Turn-by-turn car navigation across Jos.
- A public social network or user directory.
- Publicly broadcasting live user locations.
- Emergency dispatch or safety guarantees.
- Unverified indoor positioning or room-level navigation.
- A promise that every path is wheelchair-accessible.
- Full offline satellite imagery.
- Replacing official university information systems.
- Automatically publishing user-submitted map edits without moderation.

## 5. Target users and primary jobs

- Students: find faculties, departments, lecture halls, hostels and services.
- New students: understand campus layout and unfamiliar names.
- Visitors/parents: find a destination and the right entrance.
- Staff: locate offices and report outdated information.
- Contributors/moderators: improve data with evidence and accountability.

## 6. Core user journeys

### Journey A — Find a place
1. User opens Atlas.
2. Atlas shows the selected/last-used campus map and a prominent search field.
3. User types a name, alias, department or category.
4. Results show name, category, campus and verification indicator.
5. User selects a result.
6. A place sheet appears with concise details and actions.
7. User can view on map, save, share or get directions.

### Journey B — Get walking directions
1. User selects a destination.
2. User chooses "Directions".
3. Atlas asks for location permission only if current location is needed.
4. If permission is denied, user can select a start point manually.
5. Atlas checks that origin and destination are on a connected, verified pedestrian graph.
6. It shows a route preview, approximate distance, estimated walking time and route confidence.
7. If route data is missing or stale, Atlas explains this and does not fabricate a route.

### Journey C — Use Atlas offline
1. While online, Atlas refreshes campus data on a schedule and when the user requests it.
2. Atlas stores a versioned snapshot locally.
3. When offline, Atlas shows saved place records, categories, aliases and supported route graph data.
4. Atlas indicates the last successful update and which features are unavailable.
5. On reconnection, Atlas checks snapshot version and refreshes safely.

### Journey D — Report an issue
1. User opens a place or route.
2. User chooses "Report a problem".
3. User chooses a short issue type and optionally adds a note/photo.
4. Atlas confirms submission or saves a draft if offline.
5. A moderator reviews the report.
6. The user can see a simple status if signed in or has a report reference.

### Journey E — Share location
1. User explicitly starts sharing.
2. User chooses a known contact or creates a temporary private link.
3. Recipient must open/accept the share.
4. Sharing shows a clear active state and expiry time.
5. Owner can stop sharing immediately.
6. Expiry automatically ends access and deletes/ages out transient location data.

### Journey F — Ask Atlas assistant
1. User asks a question such as "Where is the Faculty of Computing?" or "How do I get to the library?"
2. Assistant searches Atlas place and route data through constrained tools.
3. It presents matching place cards or a verified route.
4. If ambiguous, it asks one concise clarification.
5. If data is missing, it says so and offers ordinary search.
6. It never invents coordinates, routes, hours, campus services or live conditions.

## 7. Functional requirements

### P0 — Foundation
- FR-001: The app must work at mobile widths from 320 CSS px upward without horizontal overflow.
- FR-002: The default experience must be map-first with prominent search.
- FR-003: Users must be able to switch between all four campuses.
- FR-004: Campus selection must be preserved across sessions where practical.
- FR-005: Users must be able to browse without creating an account.
- FR-006: Dark mode is the default experience; users can switch to light mode and their preference is persisted locally.
- FR-007: All user-facing content must use Google Sans Flex and the Hugeicons icon system.
- FR-008: Search and map browsing must have accessible non-map alternatives.

### P1 — Places and discovery
- FR-101: Search by canonical name, aliases, department, category and campus.
- FR-102: Search results must identify campus and verification state.
- FR-103: Place pages/sheets must show available description, category, campus, photos and source/verification metadata as appropriate.
- FR-104: Users can save places locally without an account; account sync can be added later.
- FR-105: Users can access recent searches and recently viewed places.
- FR-106: Filters must be understandable and easy to clear.
- FR-107: Search must handle common misspellings and naming variations.

### P1 — Routing
- FR-201: Walking routes must follow a maintained pedestrian network, not straight-line segments.
- FR-202: Routes must avoid edges marked closed, private, restricted or unsafe.
- FR-203: Route results must include distance, qualified ETA, path confidence and last data update.
- FR-204: Users can choose a manual origin if GPS is unavailable or denied.
- FR-205: GPS uncertainty must be visible; the app must not imply exact positioning.
- FR-206: The route view must provide a list of steps as an alternative to the map line.
- FR-207: The app must distinguish no route, no verified route and temporary route-service failure.

### P1 — Offline
- FR-301: The app must cache versioned campus metadata, place records, aliases, categories and essential route graph data for selected campuses.
- FR-302: Refreshes must be scheduled when online and must not block the interface.
- FR-303: Users can manually refresh saved campus data.
- FR-304: The app must retain the last known-good snapshot if a refresh fails.
- FR-305: The app must show last-updated time and snapshot version.
- FR-306: Stale data must be labelled; safety-critical or volatile data must not be presented as current.
- FR-307: Basemap tile availability must be reported separately from cached campus data.
- FR-308: Offline support must be tested on supported iOS Safari and Android Chrome versions.

### P1 — Contributions and feedback
- FR-401: Users can report a wrong place, wrong name, missing place, incorrect entrance, blocked path or other issue.
- FR-402: Reports must include a category, target record when available, optional note and optional evidence.
- FR-403: Reports must be moderated before changing canonical data.
- FR-404: Moderators can approve, reject, request clarification and mark duplicate reports.
- FR-405: Canonical data changes must retain an audit trail.
- FR-406: Users can submit product feedback separately from map corrections.

### P2 — Location sharing
- FR-501: Sharing is off by default and requires an explicit user action.
- FR-502: A share link must be unguessable, revocable, time-limited and scoped to one share session.
- FR-503: Recipients must see the owner identity/display label and sharing expiry.
- FR-504: Owner can stop sharing immediately.
- FR-505: Do not expose a public directory of active locations.
- FR-506: Do not retain location history by default.
- FR-507: If background location is unavailable in a browser, communicate the limitation honestly.

### P2 — Atlas assistant
- FR-601: Assistant can search places, categories, aliases and route availability through server-side tools.
- FR-602: Assistant answers must cite or link to Atlas place records internally and use only retrieved facts.
- FR-603: Assistant must ask for clarification when multiple destinations match.
- FR-604: Assistant must fall back to normal search when data is missing or AI is unavailable.
- FR-605: API keys and provider credentials remain server-side.
- FR-606: Assistant must not claim live route conditions, opening status or accessibility unless Atlas has current verified data.

### P2 — Accounts and preferences
- FR-701: Optional account for syncing saved places and preferences.
- FR-702: Users can browse without an account.
- FR-703: Account deletion and data export processes must be documented before public launch.
- FR-704: Theme, selected campus and offline preferences can be stored locally.

## 8. Non-functional requirements

- Performance: prioritize fast first content and responsive search on mid-range Android devices and unstable mobile networks.
- Reliability: core place lookup should work from the latest valid local snapshot.
- Security: server-side authorization, validation, rate limiting, secure sessions and secret management.
- Privacy: collect minimum personal data; location sharing is opt-in and ephemeral.
- Accessibility: target WCAG 2.2 AA where applicable; design touch targets at 44–48 CSS px where practical.
- Observability: log operational errors without storing precise location histories or sensitive prompt content unnecessarily.
- Maintainability: typed API contracts, schema validation, tests for geospatial and offline edge cases.
- Data integrity: every canonical geographic feature has provenance and verification status.

## 9. Success measures

Initial product metrics to establish during pilot:
- Search success rate: percentage of task attempts that reach the correct place.
- Time to destination discovery: median time from opening Atlas to selecting the correct place.
- Route success: percentage of field-tested routes that follow the intended walkable path.
- Search zero-result rate and alias-assisted result rate.
- Offline task completion rate using a saved campus snapshot.
- Correction resolution time and percentage of reports resolved.
- Repeat usage and saved-place usage.
- Accessibility task completion with keyboard/screen reader.
- Performance on low/mid-range devices and constrained networks.

Do not optimize for raw downloads or AI chat volume at the expense of successful navigation.

## 10. MVP boundary

The first usable release should prioritize:
1. Campus selection and map browsing.
2. Search and place details.
3. Verified pedestrian routes for a limited, clearly labelled set of destinations.
4. Offline campus-data snapshots.
5. Reporting incorrect places and paths.
6. Light/dark theme, responsive mobile shell and accessibility basics.

Location sharing and the AI assistant should follow once the underlying place and route data is dependable. They are approved product capabilities, but not prerequisites for a useful first release.

## 11. Acceptance standard

A feature is not accepted merely because its happy path works. Each feature must have documented loading, empty, offline, stale-data, permission-denied, ambiguous-result and failure behaviour where relevant. See UX specification and risk register.
