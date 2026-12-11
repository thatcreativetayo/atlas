# Atlas — Campus Data Strategy

## 1. Objective

Build a trustworthy, reusable geographic dataset for all four UniJos campuses without assuming that public listings are accurate or that competitor data is free to copy.

## 2. Official campus taxonomy

Use these four campus records as the canonical top-level campus list:
- Naraguta Campus
- Bauchi Road Campus
- Township (Gangare) Campus
- Lamingo Campus

The University of Jos website identifies this four-campus structure. Aliases should be stored separately so search can understand common names without corrupting canonical naming.

## 3. Data source tiers

### Tier A — Permissioned authoritative sources
- University of Jos facilities/works/physical planning records.
- Department/faculty administrative directories.
- Campus maps supplied by authorized university units.
- Directly permissioned exports from mapping projects.
- Field-verified surveys conducted with appropriate permission.

### Tier B — Openly licensed geographic data
- OpenStreetMap data under ODbL.
- Other datasets with clear reuse and attribution terms.

### Tier C — Public competitor listings as research leads
- UniGuide public directory.
- UniMaps public directory.

Use Tier C to identify names, categories, likely coverage gaps and people to contact. Do not copy a competitor's compiled database, hidden API or source geometry without permission or a valid legal basis.

### Tier D — Community submissions
- Suggested new place.
- Corrected name or alias.
- Corrected pin/entrance.
- Missing path or path closure.
- Photo or description update.

Community submissions remain pending until reviewed.

## 4. Competitor data leverage plan

### UniGuide
Public page advertises 151 buildings/places and walking directions. Its About page acknowledges OpenStreetMap, YouthMappers University of Jos Chapter and Building & Survey Department students from the Class of 2024.

Request:
- Whether a data export or API exists.
- Permission to reuse any place records and geometries.
- Licence and attribution requirements.
- Whether building polygons and pedestrian paths are available.
- Data timestamps and verification process.
- Whether path/access metadata exists.
- Whether the team can introduce Atlas to original mapping contributors.

### UniMaps
Public page advertises 71 Naraguta places and identifies three entrances. It warns that community data is still being verified.

Request:
- Whether source records or a public API exist.
- Reuse permission and licence.
- Whether coordinates, paths and photos can be shared.
- How updates and verification are managed.

### YouthMappers and relevant departments
Ask whether historical survey/mapping datasets are available and whether there is an appropriate process for reuse. Do not imply their endorsement.

## 5. Data ingestion and normalization

For each source:
1. Record source identity and terms.
2. Obtain data through permitted means.
3. Preserve original values.
4. Normalize names and categories into Atlas schema.
5. Convert geographic features to WGS84 GeoJSON.
6. Validate coordinate order and geographic bounds.
7. Detect duplicate candidates.
8. Compare against other sources.
9. Assign verification status.
10. Keep an audit record of every import and transformation.

Never merge records solely because their names are similar. Use geometry proximity, campus, category and human review.

## 6. Canonical place categories

Start with a flexible taxonomy:
- Academic: faculty, department, lecture hall, classroom, laboratory, studio.
- Student life: hostel, student centre, union/association office.
- Administration: registry, bursary, admissions, staff office.
- Learning: library, ICT centre, research centre.
- Health and support: health centre, counselling, security, fire service.
- Access and transport: gate, entrance, bus stop, parking, drop-off.
- Food and retail: cafeteria, restaurant, shop, business centre, bank/ATM.
- Recreation: sports complex, field, court, auditorium, event venue.
- Faith/community: chapel, church, mosque and other verified community facilities.
- Landmark: bridge, garden, plaza, sculpture, notable building.

Keep categories user-friendly. Avoid exposing internal taxonomy complexity in the UI.

## 7. Verification levels

Use explicit statuses:
- `unverified`: imported or submitted; not independently checked.
- `source_confirmed`: present in a credible source, not field-checked.
- `field_verified`: location/name checked on site or by an authorized survey.
- `community_confirmed`: multiple independent confirmations, pending formal review where needed.
- `needs_review`: conflicting evidence or stale information.
- `rejected`: known incorrect or duplicate record.

For paths, maintain separate access status:
- `open_verified`
- `closed_verified`
- `restricted_verified`
- `unknown`

Never infer accessibility from the existence of a line on a map.

## 8. Routing data requirements

A route graph requires more than building pins:
- Pedestrian path centerlines.
- Junction nodes.
- Gate and entrance nodes.
- Destination access points.
- Connectivity validation.
- Access restrictions.
- Surface/steps/slope where surveyed.
- Date and source of verification.

A building centroid is not necessarily a usable entrance. Routes should terminate at an entrance or an explicitly marked approximate destination.

## 9. Photo and content rights

For each photo store:
- Original creator/source.
- Licence or explicit permission.
- Date collected.
- Caption/alt text.
- Moderation state.
- Whether identifiable people appear.

Do not copy competitor photos or use random search-engine images as place photos. Avoid publishing personal data, vehicle plates or faces without an appropriate basis.

## 10. Data quality checks

Automated:
- Missing campus ID.
- Invalid GeoJSON.
- Latitude/longitude swapped.
- Duplicate slugs.
- Points outside expected campus boundary.
- Places without names/categories.
- Path edges without valid nodes.
- Disconnected graph components.
- Paths crossing restricted zones.
- Stale verification dates.

Human review:
- Is the name what students actually use?
- Is the pin at the correct building?
- Is the entrance usable?
- Is the path actually walkable?
- Is the route safe and allowed?
- Is the photo current and properly licensed?

## 11. Versioning and offline distribution

Publish campus snapshots independently:
- Campus slug.
- Data schema version.
- Dataset version.
- Generated timestamp.
- Record counts.
- Content hash.
- Minimum app version.
- Change summary.

Clients download a complete new snapshot and activate it atomically. Retain the previous snapshot until validation succeeds. Do not let a failed refresh erase working offline data.

## 12. Initial acquisition checklist

- [ ] Capture public directory category/name inventory for comparison only.
- [ ] Contact UniGuide for source data and permission.
- [ ] Contact UniMaps for source data and permission.
- [ ] Identify appropriate YouthMappers UniJos contact.
- [ ] Contact relevant University of Jos facilities/physical planning unit.
- [ ] Retrieve permitted OSM extract for the four campus areas.
- [ ] Establish campus boundary and gate references from authoritative sources.
- [ ] Compare and deduplicate candidate records.
- [ ] Validate a sample of places and path segments per campus.
- [ ] Publish only records that meet the documented confidence threshold.
