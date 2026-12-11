# Atlas — UX Specification

## 1. Experience strategy

Atlas is map-first and mobile-first. The map is the primary context, but search and list views are equally important ways to navigate. The interface should feel like a focused mobile utility, not a desktop dashboard squeezed onto a phone.

### UX hierarchy
1. Find a destination.
2. Understand the result.
3. Get directions.
4. Save, share or report only when needed.

Avoid competing primary actions.

## 2. Navigation model

### Mobile
Use a compact bottom navigation with three primary destinations:
- **Explore** — map, search and nearby places.
- **Saved** — locally saved places and downloaded campus data.
- **More** — settings, feedback, about, privacy and account if enabled.

Directions and place details are contextual flows, not permanent bottom-nav tabs. When navigating, the app may replace the bottom nav with a route-focused control area.

### Desktop/tablet
Keep the same information architecture. The map remains central; a side panel may replace the mobile bottom sheet at wider widths. Do not create a separate desktop product.

## 3. Explore screen

### Default state
- Full-bleed map within the app shell.
- Top safe-area-aware search field with clear placeholder: "Search places, faculties, hostels…"
- Compact campus selector.
- Optional locate-me control, clearly disabled or explained when location permission is unavailable.
- Small map controls for zoom and orientation where useful.
- Bottom navigation.
- Avoid placing many floating buttons over the map.

### Search interaction
- Focus opens a dedicated search state while preserving the map behind it.
- Show recent searches and useful categories before typing.
- Results appear as the user types, with debouncing and cancellation of stale requests.
- Each result shows name, category and campus; verification status is secondary but visible.
- Group results by campus only when that helps disambiguate.
- Highlight the matched text without making result rows visually noisy.
- Empty state suggests alternate terms or categories.
- Offline state labels results as saved/offline data.
- Clear search returns to the previous map position.

### Campus selector
- Display the campus name in plain language.
- Selecting another campus animates/frames the map to its known bounds.
- Do not imply a walkable connection between campuses unless a real route exists.
- If the user is physically far from the selected campus, don't force recentering without consent.

## 4. Place detail bottom sheet

The selected place opens a draggable bottom sheet on mobile and a side panel on wider screens.

### Initial collapsed/peek state
- Place name.
- Category and campus.
- Verification status.
- Primary "Directions" action.
- Secondary "Save" and "Share" actions.

### Expanded state
- Short description.
- Photos, if licensed and available.
- Entrance information, if verified.
- Relevant facilities.
- Last verified/updated information.
- "Report a problem" action.

Do not display empty metadata rows. Never show invented opening hours, phone numbers, accessibility attributes or photos.

## 5. Directions flow

### Route preview
- Clear origin and destination.
- Distance and estimated walking time.
- Route confidence / data freshness note.
- Primary "Start route" action.
- Alternative route only if it is meaningfully different and verified.
- Route step list available without relying on map visuals.

### Active route
- Keep next instruction prominent.
- Show remaining distance and approximate time without excessive precision.
- Provide "Recenter" and "End route".
- Detect off-route only when GPS accuracy is sufficient; avoid noisy rerouting.
- If location permission is denied or GPS is weak, keep the route visible and allow manual progress.
- If route data is unavailable, state the limitation and show the destination on the map without inventing directions.

### ETA language
Use "about 6 min" rather than false precision such as "6 min 12 sec". State that walking time is an estimate. Never imply live traffic or path condition data if none exists.

## 6. Offline and connectivity states

### Status model
- Online and current.
- Online and refreshing.
- Offline with saved data.
- Offline with stale data.
- No saved data for selected campus.
- Basemap unavailable but place list/search available.
- Cached place data available but routing graph unavailable.
- Refresh failed; previous snapshot retained.

### UI rules
- Show offline status in a compact, non-alarming banner or status row.
- Show last-updated time and selected campus.
- Offer retry without blocking the user.
- Do not repeatedly show a blocking modal on network loss.
- Keep previously saved places accessible.
- Do not claim "offline maps" when only place records are cached.

## 7. Location permission and GPS

- Ask for location only after the user taps "Locate me" or starts directions from current location.
- Explain the immediate value before the browser permission prompt.
- If denied, offer manual origin selection.
- If accuracy is poor, show approximate position and avoid confident route snapping.
- Do not keep requesting permission after denial.
- Never store precise user location as general analytics.

## 8. Location sharing

### Share creation
- User chooses a recipient or creates a temporary link.
- Explain exactly what is shared: current location, update frequency/availability, and expiry.
- Default expiry should be short and explicit; user may choose a longer preset.
- Sharing must require an explicit confirmation.
- Show an always-visible active-sharing indicator while the app is open.

### Recipient view
- No public index or search of shares.
- Show who shared, when last updated and when access expires.
- Explain if location is stale or no longer updating.
- Never reveal unrelated profile or location history.

### Stop/expire
- Owner can revoke instantly.
- Expired/revoked links must stop resolving.
- Avoid caching live location payloads in service-worker caches, browser history or analytics.
- Background updates are browser-dependent; do not promise continuous background tracking.

## 9. Feedback and corrections

Separate two actions:
- **Report map information:** wrong pin, wrong name, missing place, wrong entrance, blocked path, duplicate, unsafe/closed path.
- **Send product feedback:** bug, confusing interaction, feature suggestion, general feedback.

Keep forms short. Ask for the minimum information. Let the user attach a note or photo optionally. When offline, save a local draft and make the pending state clear. Never imply a report has changed the live map until moderation is complete.

## 10. Atlas assistant

The assistant is an optional shortcut, not the primary way to navigate. Entry point may be a small labelled action such as "Ask Atlas".

Examples:
- "Where is the Faculty of Computing?"
- "Find a library near me."
- "How do I get to the main gate?"

The assistant should return place cards and route actions, not long conversational essays. It must use Atlas search and routing tools. If multiple matches exist, ask one focused question. If it cannot verify an answer, say so and direct the user to search.

## 11. Saved places and campus data

The Saved screen should clearly separate:
- Saved places.
- Downloaded campus data.
- Recent destinations.

For each campus download show:
- Download state.
- Data size if available.
- Last updated.
- Refresh action.
- Remove offline data action.

Do not label a campus as "downloaded offline" if the map tiles are not actually available offline. Use separate labels for "Place data saved" and "Map imagery saved".

## 12. Accessibility and inclusive interaction

- All core tasks must be possible without map gestures.
- Use semantic headings, buttons, labels and live regions appropriately.
- Provide a searchable list of places as a map alternative.
- Keep focus visible and logical after sheets/dialogs open and close.
- Ensure controls have accessible names; icon-only buttons need labels.
- Support keyboard navigation and Escape/back behaviour.
- Respect reduced-motion preference.
- Do not rely on rose/green/red alone to communicate status.
- Use sufficiently large touch targets and spacing.
- Make route steps understandable without colour or visual map interpretation.

## 13. Error and edge-case matrix

| Situation | Expected behaviour |
|---|---|
| No GPS permission | Manual origin and browse map remain available |
| Poor GPS accuracy | Show approximate state; don't snap confidently |
| Search offline | Search local snapshot and label results |
| No cached campus data | Explain unavailable data; offer retry |
| Place exists but no verified path | Show place; explain routing unavailable |
| Multiple same-name places | Show campus/category context and ask user to choose |
| Stale place record | Show last verified/update date |
| Map tiles fail | Keep list/search/place details usable |
| Route service fails | Keep destination and offer retry; no fabricated line |
| Share link expired | Explain that sharing has ended |
| Share owner stops sharing | Revoke access immediately |
| Report submitted offline | Store pending draft and sync later |
| User not signed in | Browse, search and local save still work |

## 14. Usability test tasks

1. Find a specified faculty using only a department name.
2. Find a hostel using a common nickname.
3. Switch campuses and locate a library.
4. Start directions without granting location permission.
5. Find the last-updated date of offline data.
6. Report a wrong entrance.
7. Stop a temporary location share.
8. Complete a place-finding task using the list instead of the map.

Record completion, time, wrong turns, hesitation and user confidence. Ask what they expected before explaining the intended interaction.
