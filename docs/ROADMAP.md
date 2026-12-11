# Atlas — Implementation Roadmap

The user is implementing with Codex. This roadmap is ordered to reduce rework. Do not attempt to build every feature in one prompt.

## Phase 0 — Product and design foundation

- [ ] Review all project documents.
- [ ] Validate the Onest/Hugeicons/rose direction with a small design-system prototype.
- [ ] Confirm the first mobile screen structure.
- [ ] Create the component and token inventory.
- [ ] Create a research log for campus data and user interviews.
- [ ] Confirm hosting, MongoDB and map-provider constraints.

**Exit gate:** design tokens, app navigation and architecture decisions are documented and reviewed.

## Phase 1 — App shell and design system

- [ ] Initialize Next.js App Router, TypeScript and Tailwind.
- [ ] Configure Onest.
- [ ] Configure Hugeicons using the free set unless Pro licensing is confirmed.
- [ ] Implement light/dark theme tokens.
- [ ] Implement app shell, safe areas and mobile bottom navigation.
- [ ] Implement accessible search, buttons, sheets and status components.
- [ ] Create a temporary design-system route for visual QA.
- [ ] Verify 320, 360, 390, 430, tablet and desktop layouts.

**Exit gate:** the shell feels like a coherent mobile app and all core components work in both themes.

## Phase 2 — Map foundation

- [ ] Evaluate map providers and attribution/caching terms.
- [ ] Integrate MapLibre GL JS.
- [ ] Load a licensed map style and verify Jos coverage.
- [ ] Add campus switching.
- [ ] Add verified campus boundaries and place layers.
- [ ] Add selected-place and current-location states.
- [ ] Add map fallback/list mode.
- [ ] Verify map performance on a mid-range mobile device.

**Exit gate:** map works reliably without requiring location permission and has a useful list fallback.

## Phase 3 — Campus data foundation

- [ ] Create MongoDB schemas and indexes.
- [ ] Create source/provenance records.
- [ ] Import permitted initial data.
- [ ] Normalize place names, categories and aliases.
- [ ] Add verification status.
- [ ] Add campus snapshot endpoint and version metadata.
- [ ] Add duplicate and invalid-coordinate checks.
- [ ] Add moderation-only data publishing flow.

**Exit gate:** all displayed place data has provenance and honest confidence labels.

## Phase 4 — Search and place discovery

- [ ] Implement search by name, alias, category, department and campus.
- [ ] Add recent searches.
- [ ] Add category shortcuts.
- [ ] Add place detail sheet.
- [ ] Add saved places.
- [ ] Add empty, ambiguous, stale and offline states.
- [ ] Conduct task-based tests with students.

**Exit gate:** users can find common destinations without knowing exact official names.

## Phase 5 — Pedestrian routing

- [ ] Select routing approach after graph/provider evaluation.
- [ ] Build verified path nodes and edges.
- [ ] Validate graph connectivity.
- [ ] Connect building entrances to the graph.
- [ ] Implement route preview and text steps.
- [ ] Handle GPS denied, inaccurate and unavailable states.
- [ ] Add route confidence and data freshness.
- [ ] Field-test representative routes per campus.

**Exit gate:** no public claim of route coverage beyond what has been tested.

## Phase 6 — Offline capability

- [ ] Define campus snapshot schema and versions.
- [ ] Store snapshots in IndexedDB.
- [ ] Add background refresh while online.
- [ ] Keep last-known-good snapshots.
- [ ] Add manual refresh and campus download management.
- [ ] Add stale/offline indicators.
- [ ] Decide separately whether offline basemap tiles are legally and technically supported.
- [ ] Test cache eviction, app update, failed refresh and device restart on iOS/Android.

**Exit gate:** user can complete agreed place-finding tasks offline with clear limitations.

## Phase 7 — Reports and moderation

- [ ] Add map/place/path issue reporting.
- [ ] Add offline report drafts.
- [ ] Add server validation, spam controls and upload limits.
- [ ] Build moderator queue.
- [ ] Add audit trail and status updates.
- [ ] Test malicious/duplicate submissions.

**Exit gate:** reports have an accountable review process and cannot alter canonical data directly.

## Phase 8 — Accounts and location sharing

- [ ] Decide account/auth provider and minimal profile fields.
- [ ] Add optional sync for saved places.
- [ ] Add temporary share sessions with token hashing and TTL.
- [ ] Add recipient acceptance and share status.
- [ ] Add revocation and expiry.
- [ ] Exclude private share endpoints from caches and analytics.
- [ ] Test browser background limitations.

**Exit gate:** sharing is private, consent-based and reliably revocable.

## Phase 9 — Atlas assistant

- [ ] Define constrained search/place/route tools.
- [ ] Add server-side model integration.
- [ ] Validate tool output.
- [ ] Add ambiguity handling and fallback to normal search.
- [ ] Add rate limits and cost controls.
- [ ] Test hallucination resistance.

**Exit gate:** assistant only presents retrieved Atlas facts and does not block ordinary navigation.

## Phase 10 — Pilot and launch readiness

- [ ] Conduct usability tests across all campuses.
- [ ] Test accessibility and keyboard/screen reader flows.
- [ ] Test low-bandwidth and offline scenarios.
- [ ] Review data licences and attribution.
- [ ] Review privacy and security.
- [ ] Test backups and recovery.
- [ ] Add monitoring and error reporting.
- [ ] Publish clear data limitations and feedback channel.
- [ ] Launch a limited pilot before broad promotion.

## Codex execution rule

Take one checkbox or a tightly related small group at a time. Before implementation, ask Codex to:
1. State which docs it read.
2. Restate the task and acceptance criteria.
3. Identify files it expects to change.
4. Implement only that task.
5. Run relevant checks and report exact outcomes.
6. List remaining risks and questions.

Do not let Codex autonomously expand scope.
