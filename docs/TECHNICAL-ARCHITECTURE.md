# Atlas — Technical Architecture

## 1. Architecture summary

Preferred stack:
- Next.js App Router
- TypeScript
- Tailwind CSS
- MongoDB Atlas
- MapLibre GL JS
- PWA manifest and service worker
- IndexedDB for structured offline snapshots
- Server-side route and AI integrations

This is a proposed architecture, not a mandate to add every service immediately. Choose the simplest option that meets the documented quality and reliability requirements.

## 2. High-level system

```text
Mobile browser / installed PWA
  ├─ Next.js UI (map, search, place sheets, route view)
  ├─ IndexedDB (versioned campus snapshots, saved places, drafts)
  ├─ Service worker (app shell and carefully scoped static assets)
  └─ Browser APIs (geolocation, share, network state)
             |
             v
Next.js server / API boundary
  ├─ Authentication and session checks
  ├─ Input validation and rate limits
  ├─ Place/search service
  ├─ Campus data/version service
  ├─ Routing adapter
  ├─ Report/moderation service
  ├─ Location-share service
  └─ AI tool gateway
             |
       ┌─────┴───────────────┐
       v                     v
MongoDB Atlas          External providers
  ├─ campuses             ├─ map style/tiles
  ├─ places               ├─ routing engine if selected
  ├─ path graph            └─ AI model if enabled
  ├─ reports
  ├─ users/preferences
  └─ ephemeral shares
```

## 3. Next.js application structure

Use App Router and server components by default. Keep browser-only map and geolocation components behind client boundaries. Do not put database access or secrets in client bundles.

Suggested logical modules:
- `app/`: routes, layouts and route handlers.
- `components/map/`: map canvas, controls, markers and layers.
- `components/search/`: search input, suggestions and results.
- `components/places/`: place sheets and details.
- `components/routes/`: route preview and steps.
- `components/navigation/`: bottom navigation and shell.
- `components/ui/`: accessible primitives.
- `lib/db/`: MongoDB connection and repositories.
- `lib/geo/`: GeoJSON validation and coordinate utilities.
- `lib/routing/`: routing provider adapter and route validation.
- `lib/offline/`: snapshot schema, IndexedDB and version checks.
- `lib/auth/`: session and authorization.
- `lib/validation/`: shared Zod schemas.
- `lib/ai/`: constrained tool definitions and response validation.
- `types/`: domain and API contracts.

## 4. MongoDB data model

Use GeoJSON in WGS84. Coordinate order is **longitude, latitude**. Add 2dsphere indexes where spatial queries require them.

### campuses
- `_id`
- `slug`
- `name`
- `aliases[]`
- `boundary` (Polygon/MultiPolygon, nullable until verified)
- `mapCenter` (Point, nullable until verified)
- `coverageStatus`
- `dataVersion`
- `updatedAt`

### places
- `_id`
- `campusId`
- `slug`
- `name`
- `aliases[]`
- `category`
- `description`
- `location` (GeoJSON Point)
- `footprint` (Polygon/MultiPolygon, optional)
- `entrances[]` (each with point, label, status, provenance)
- `photos[]` (URL, rights/source, caption, status)
- `accessibility[]` (only verified attributes)
- `verificationStatus`
- `verifiedAt`
- `sources[]`
- `createdAt`
- `updatedAt`

### pathEdges
- `_id`
- `campusId`
- `fromNodeId`
- `toNodeId`
- `geometry` (LineString)
- `lengthMeters`
- `surface` (nullable)
- `steps` (nullable)
- `slope` (nullable)
- `accessibilityStatus` (unknown/verified-accessible/not-accessible)
- `accessStatus` (open/closed/restricted/unknown)
- `verificationStatus`
- `sources[]`
- `verifiedAt`

### pathNodes
- `_id`
- `campusId`
- `location` (Point)
- `nodeType` (junction/entrance/gate/landmark)
- `verificationStatus`

### dataSources
- `_id`
- `name`
- `sourceUrl`
- `licence`
- `attributionText`
- `permissionStatus`
- `termsReviewedAt`
- `notes`

### reports
- `_id`
- `targetType`
- `targetId`
- `issueType`
- `note`
- `evidence[]`
- `status`
- `reporterId` (optional)
- `createdAt`
- `moderatedAt`
- `moderatorId`

### users / preferences
Keep the profile minimal. Preferences can include theme, saved places, selected campus and notification choices. Avoid collecting unnecessary profile data.

### shareSessions
- `_id`
- `tokenHash` (never store raw bearer token)
- `ownerId`
- `recipientScope`
- `createdAt`
- `expiresAt`
- `revokedAt`
- `lastLocation` (ephemeral, access-controlled)
- `lastUpdatedAt`

Do not create a general-purpose location history collection for the MVP.

## 5. Search

Search should combine:
- Exact canonical name and alias matches.
- Prefix matches.
- Category and department filters.
- Typo-tolerant search where useful.
- Campus context.
- Offline local index.

Evaluate MongoDB Atlas Search or a simple normalized index based on cost and deployment needs. Avoid introducing a separate search engine before the dataset and query patterns justify it.

Ranking proposal:
1. Exact canonical match.
2. Exact alias match.
3. Prefix match.
4. Department/category contextual match.
5. Fuzzy match.

Never silently collapse two real places with similar names.

## 6. Geospatial querying vs pedestrian routing

MongoDB 2dsphere indexes support proximity and geometry queries. They do not calculate a reliable pedestrian route through a campus.

Routing needs a graph:
- Nodes represent verified intersections, entrances and destination access points.
- Edges represent walkable path segments.
- Edges have access status and optional surface/slope metadata.
- Route algorithm can use A* or Dijkstra on a validated graph.
- Destination routing should snap to a verified entrance, not merely a building centroid.
- Restricted, closed or unknown paths must be handled conservatively.

Evaluate a routing engine (for example Valhalla, GraphHopper or a custom campus graph) against:
- Pedestrian profile support.
- Ability to use custom/private campus paths.
- Import/update workflow.
- Hosting and operational cost.
- Offline requirements.
- Route explanations and step output.

Do not choose a provider solely because its demo works on public roads.

## 7. Map rendering and tile provider

MapLibre GL JS is a renderer. A style URL, tile source, fonts, sprites, attribution and provider terms are separate dependencies.

Before choosing a provider, compare:
- Coverage quality in Jos and campus-level detail.
- Tile and style quality in dark/light modes.
- Free-tier and production pricing.
- Attribution requirements.
- Rate limits and caching rules.
- Offline/download permissions.
- Reliability and regional latency.

Do not use the public OpenStreetMap standard tile server for bulk prefetching or offline map downloads. If offline tiles are required, select a provider that explicitly permits the intended caching/download model or operate a compliant self-hosted stack.

## 8. Offline architecture

Separate three things:
1. **App shell cache:** versioned static assets required to launch the PWA.
2. **Atlas data cache:** campus, places, aliases, categories, route graph and saved records in IndexedDB.
3. **Map tile cache:** controlled by tile-provider policy and browser/service-worker constraints; do not assume arbitrary GL JS tiles can be downloaded as an offline region.

### Snapshot model
- Each campus snapshot has a schema version, data version, generated timestamp, record counts and checksum.
- Fetch snapshot manifest first.
- Download changed snapshot in background.
- Validate before activation.
- Keep previous known-good snapshot until new snapshot is complete.
- If refresh fails, retain previous snapshot.
- Never partially overwrite a valid dataset.
- Refresh on app launch when stale, when returning online, and on a reasonable periodic schedule.
- Avoid aggressive background polling that wastes data and battery.

### Freshness
Different data has different volatility:
- Building name/location: relatively stable; refresh less frequently.
- Path closures/access status: potentially volatile; require stronger freshness labels.
- Live user location: never part of static campus snapshots.
- Opening hours: omit unless verified and maintained.

The interface must show the last successful refresh. "Offline-ready" should be earned through actual device tests.

## 9. PWA and browser limitations

Next.js documents PWA setup through a manifest, service worker and install flow. PWA support differs across browsers and OS versions. Test:
- iOS Safari installed and browser modes.
- Android Chrome installed and browser modes.
- Permission behaviour.
- Cache persistence and eviction.
- Background/suspended tab behaviour.
- Share API fallback.
- Viewport and safe-area handling.

Do not promise continuous background geolocation from a browser PWA. Browser background execution is constrained and may be suspended.

## 10. Security and privacy

- Validate all payloads on the server.
- Enforce authorization in every route handler and data access path.
- Use secure, HttpOnly, SameSite cookies for sessions where appropriate.
- Apply rate limits to search abuse, reports, share creation and AI calls.
- Store share token hashes; use high-entropy random tokens.
- Set strict TTL and explicit revocation.
- Do not cache private share endpoints or location payloads in service workers.
- Keep AI and provider keys server-side.
- Use least-privilege database credentials.
- Validate uploaded file type, size and content; strip EXIF location metadata from public images unless explicitly needed and consented.
- Avoid logging precise coordinates or sensitive user text.
- Define retention and deletion rules before public launch.

## 11. AI assistant architecture

Use constrained server-side tools:
- `searchPlaces(query, campus?)`
- `getPlace(placeId)`
- `getRoute(origin, destination)`
- `getCampusStatus(campusId)`

The model should not invent map records or calculate routes from free-form knowledge. It should call tools and render structured results. Search must remain usable when the AI provider is down.

## 12. Observability and tests

Test:
- Coordinate order and GeoJSON validation.
- Geospatial indexes and nearby queries.
- Route graph connectivity and restricted-edge avoidance.
- Search aliases and duplicate handling.
- Snapshot atomicity, version migration and stale fallback.
- Authorization and share revocation.
- Report moderation permissions.
- PWA cache boundaries.
- Mobile layout and accessibility.
- Performance on constrained devices and networks.

Log operational metrics with privacy minimization. Never retain raw live-location trails as routine analytics.
