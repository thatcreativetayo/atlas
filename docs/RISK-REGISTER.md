# Atlas — Risk Register and Loophole Review

This document is intentionally blunt. These are the ways Atlas could look finished while failing users.

## Critical risks

| Risk | Why it matters | Mitigation / release gate |
|---|---|---|
| Wrong pins | Users arrive at the wrong building or side of campus | Provenance, field checks, entrance-level destinations, report flow |
| False routes | A line may cross walls, private areas or blocked paths | Verified pedestrian graph, path access status, field testing |
| Competitor data copied without permission | Legal and reputational risk | Request data export/licence; use OSM and permissioned sources |
| "Offline maps" claim is false | App may cache records but not map tiles | Separate cache layers and test on real devices; precise offline labels |
| Four campuses shown as fully covered prematurely | Users trust incomplete data | Campus-specific coverage status; no false completeness |
| Live location exposed | Serious privacy and personal safety risk | Opt-in, private, recipient-scoped, expiring, revocable sessions |
| AI invents route/place | User may follow false information | Constrained tools; AI cannot generate coordinates or paths |
| Poor GPS treated as exact | Route guidance becomes unreliable | Accuracy radius, manual origin, no overconfident snapping |
| Route graph disconnected | Routing silently fails for some buildings | Graph connectivity tests and destination entrance validation |
| Browser background tracking assumed | PWA may stop updating when suspended | State limitations; no continuous-background promise |

## UX loopholes

### 1. Map is unusable before location permission
**Fix:** show campus map and search without GPS. Ask permission only when needed.

### 2. Search only understands official names
**Fix:** aliases, abbreviations, department names, local names and typo tolerance.

### 3. Multiple campuses have similar building names
**Fix:** show campus and category in results; ask for clarification when ambiguous.

### 4. Search returns a pin but no route
**Fix:** clearly separate place existence from route availability. Provide manual directions only if verified.

### 5. Map is the only way to understand a route
**Fix:** provide text route steps and a searchable place list.

### 6. User loses context when opening details
**Fix:** preserve map camera, query, selected campus and previous state when navigating back.

### 7. Bottom sheet blocks the map
**Fix:** define peek/half/full states; keep route and destination visible; avoid stacking sheets.

### 8. App looks polished but fails on 320 px screens
**Fix:** test small screens, long names, large text and landscape.

### 9. Dark map and light UI clash
**Fix:** map style and app theme must be coordinated; test both modes.

### 10. User doesn't understand whether offline data is fresh
**Fix:** last updated time, campus scope and explicit stale status.

## Technical loopholes

### MongoDB is mistaken for a routing engine
MongoDB supports spatial querying but does not calculate pedestrian paths through a graph. Keep routing as a separate domain/service.

### MapLibre is mistaken for a data provider
MapLibre renders styles and sources; it does not supply a campus basemap, routing graph or legal tile rights.

### Service worker caches everything
Caching private share URLs, API responses or location data can leak sensitive information. Use explicit allowlists and never cache private location endpoints.

### Cache refresh destroys valid offline data
Use immutable/versioned snapshots, validation and atomic activation. Keep last-known-good data.

### Coordinate order is inconsistent
GeoJSON uses longitude then latitude. Validate input and add tests that catch swapped coordinates.

### No rate limits
Search, reports, uploads, AI and share creation can be abused. Add server-side rate limits and payload limits.

### Client-side role checks only
All privileged actions must be authorized on the server. Hiding a button is not access control.

### AI tool calls are unrestricted
Constrain the assistant to known place/route tools. Validate tool inputs and outputs. Do not let the model query arbitrary collections.

## Data loopholes

- Place point may be a building centroid, not the public entrance.
- A building may have multiple entrances.
- A gate may be closed at certain times.
- A footpath may be informal, private, unsafe or seasonally blocked.
- A source may be old or use an outdated building name.
- A category may be wrong even if the point is correct.
- Photos may depict a different entrance or outdated building.
- Similar records may be duplicates or different buildings.
- Data from one campus may be mistaken for another.
- A student report may be malicious or mistaken.

Mitigation: source metadata, verification states, audit log, moderation and clear confidence.

## Privacy and abuse loopholes

- Share link forwarded to an unintended person.
- Share token guessed or logged in analytics.
- Expired share remains accessible through cache.
- Location updates continue after user thinks sharing stopped.
- Public reports expose reporter identity or precise personal location.
- Uploaded photos contain EXIF GPS metadata.
- AI chat logs retain sensitive location queries.
- Admin account compromise changes campus data.

Mitigation:
- Hash bearer tokens at rest.
- High-entropy tokens, expiry and immediate revocation.
- No public share index.
- Exclude private endpoints from caches and analytics.
- Strip EXIF metadata from public uploads.
- Minimize retention.
- Require strong admin authentication and audit privileged edits.

## Operational loopholes

- No one owns data verification after launch.
- Moderation backlog makes map corrections stale.
- Map provider price/terms change.
- AI provider outage blocks search.
- External tile provider outage makes map blank.
- New browser update breaks offline cache.
- No backup or restore process for canonical data.

Mitigation:
- Assign a data steward/moderator role.
- Search and core place browsing must work without AI.
- Document provider fallback and budget limits.
- Monitor cache/provider errors.
- Back up canonical data and test restore.
- Maintain a release checklist and data refresh cadence.

## Launch blockers

Do not publicly claim Atlas has reliable walking navigation until:
- Each advertised route is field-validated.
- All route endpoints use verified entrances or are labelled approximate.
- Restricted/closed paths are handled.
- GPS uncertainty is visible.
- Offline claims are tested on actual target devices.
- Data licences and attribution are reviewed.
- Location-sharing consent, expiry and revocation are tested.
- Feedback reports reach an actual moderation workflow.
