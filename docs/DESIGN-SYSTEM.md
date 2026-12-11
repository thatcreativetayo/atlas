# Atlas — Design System Direction

**Status:** Initial design direction; exact tokens must be validated in browser/device prototypes.

## 1. Brand principles

Atlas should feel:
- Calm and dependable.
- Modern, precise and approachable.
- Navigation-led, not dashboard-like.
- Distinctive without relying on gradients or decorative effects.
- Legible outdoors and in changing light.

## 2. Confirmed design choices

| Element | Decision |
|---|---|
| Typeface | Onest |
| Icon system | Hugeicons |
| Accent family | Rose |
| Themes | Dark and light |
| Layout | Mobile-first, app-like PWA |
| Primary surface | Map |
| Visual density | Restrained, high clarity |

## 3. Palette exploration

The following are proposed starting tokens, not final approved colours. Validate contrast, map visibility and real-device legibility before locking.

### Rose accent
- Rose 50: `#FFF1F2`
- Rose 100: `#FFE4E6`
- Rose 200: `#FECDD3`
- Rose 300: `#FDA4AF`
- Rose 400: `#FB7185`
- Rose 500: `#F43F5E`
- Rose 600: `#E11D48`
- Rose 700: `#BE123C`
- Rose 800: `#9F1239`
- Rose 900: `#881337`

Use one primary accent role. Do not scatter several competing pink/red shades through the interface.

### Dark theme proposal
- App background: `#0D0B10`
- Base surface: `#151219`
- Raised surface: `#1D1922`
- Elevated surface: `#26212C`
- Border: `#342D39`
- Primary text: `#F8F5F7`
- Secondary text: `#B7AEB8`
- Muted text: `#8A818D`
- Primary accent: `#FB7185`
- Accent pressed: `#F43F5E`

### Light theme proposal
- App background: `#FAF8F9`
- Base surface: `#FFFFFF`
- Raised surface: `#FFFFFF`
- Elevated surface: `#F4EFF1`
- Border: `#E7DDE1`
- Primary text: `#21191E`
- Secondary text: `#62565D`
- Muted text: `#81747B`
- Primary accent: `#E11D48`
- Accent pressed: `#BE123C`

### Semantic colours
Choose accessible semantic tokens for success, warning, danger and information independently of the brand accent. Every state must also include text, icon or shape cues; never colour alone.

## 4. Typography — Onest

Use Onest as the only primary UI family. It is a variable sans-serif with a broad weight axis and is available under the SIL Open Font License through the Google Fonts repository.

Recommended hierarchy:
- Display / hero: 28–32 px, weight 600, restrained use.
- Page title: 22–24 px, weight 600.
- Section title: 16–18 px, weight 600.
- Body: 14–16 px, weight 400–500.
- Supporting text: 12–14 px, weight 400.
- Numeric route metrics: 20–24 px, weight 600.

Avoid using heavy weights everywhere. Prioritize readable line height and avoid truncating essential place names.

## 5. Icons — Hugeicons

Use Hugeicons consistently:
- Prefer one style family throughout the product.
- The free React package provides a rounded stroke set; Pro styles require a valid Pro licence.
- Import only icons used so tree-shaking can reduce bundle size.
- Pair unfamiliar icons with text labels.
- Icon-only controls must have accessible names and tooltips where appropriate.
- Do not use emoji as interface icons.
- Avoid mixing Hugeicons with random icon packs.

Official references:
- https://hugeicons.com/docs/integrations/react/overview
- https://github.com/hugeicons/hugeicons

## 6. Layout and spacing

Use a consistent 4 px base scale. Suggested spacing tokens:
- 4, 8, 12, 16, 20, 24, 32, 40, 48, 64 px.

Mobile content gutters: 16 px baseline; allow 12 px only in dense map overlays where tested.
Cards/sheets: 16–20 px internal padding.
Touch targets: design for 44–48 px minimum wherever practical.
Safe areas: respect iOS top/bottom insets and browser viewport changes.
Bottom navigation: compact but comfortably tappable; never overlap the device home indicator.

## 7. Shape and elevation

- Use moderate corner radii: 12 px for controls, 16–20 px for sheets and major surfaces.
- Prefer subtle borders and layered surfaces over large shadows.
- Keep the map visually dominant.
- Avoid nested cards and excessive glassmorphism.
- Blur/translucency may be used sparingly for map overlays only when contrast remains strong.

## 8. Map visual language

The map must remain legible in both themes. Theme the map style separately from app chrome.

Suggested feature hierarchy:
- Campus boundary: subtle outline/fill.
- Buildings: neutral polygons with clear selected state.
- Paths: low-contrast lines until selected.
- Selected route: rose line with a contrasting casing/outline.
- Current location: clear dot and accuracy halo.
- Destination: distinctive pin/marker with label.
- Gates/entrances: consistent dedicated symbol.
- Restricted/closed path: explicit visual treatment and accessible text explanation.

Do not use the rose accent for every building or all paths. Preserve contrast between the selected route, buildings and background.

## 9. Components to define

- Search field with clear, loading and offline states.
- Campus selector.
- Search result row.
- Category chip.
- Place pin and selected pin.
- Place detail bottom sheet.
- Route preview panel.
- Route step row.
- Locate-me control.
- Offline status indicator.
- Save button.
- Share sheet.
- Report form.
- Feedback confirmation.
- Theme selector.
- Empty, loading, error and stale-data states.
- Bottom navigation.
- Accessible dialog/sheet primitives.

## 10. Motion

Motion should clarify state changes, not decorate:
- Short transitions for sheet expansion and selection.
- No long map flyovers that delay a user in a hurry.
- Respect `prefers-reduced-motion`.
- Never use motion as the only feedback.
- Avoid continuous pulsing or animated effects that drain battery.

## 11. Responsive rules

Design from 360–390 px mobile widths first, then test 320 px, 430 px, tablet and desktop.
- Mobile: full map, floating search, bottom sheet, bottom nav.
- Tablet: map plus optional side panel.
- Desktop: map and persistent results/detail panel.
- Keep touch-first interactions usable on touch laptops.
- Avoid hover-only functionality.

## 12. Design quality gates

Before a screen is accepted:
- Check dark and light theme.
- Check outdoor-like brightness and low contrast.
- Check long and duplicate place names.
- Check 320 px and 390 px widths.
- Check loading, empty, offline, stale and error states.
- Check keyboard focus and screen-reader labels.
- Check map overlays do not obscure important geography.
- Check controls remain reachable with one hand.
