# Atlas Design System

> The tokens and components Atlas is built from. Change them here first, then reuse them across every product screen.

The live, rendered reference is available at **/design-system**. It is implemented with the same global theme variables as the app; this document records the decisions and usage rules.

## Direction

**Grounded, legible, quietly confident, campus-native, useful.**

- Warm neutral surfaces keep the map and place content in focus.
- Atlas rose is the single expressive brand accent.
- Typography is compact and calm; avoid oversized dashboard headings in everyday product UI.
- Use clear labels, generous touch targets and familiar navigation.
- Avoid gradient-heavy surfaces, glassmorphism as decoration, excessive pills, nested cards and ornamental metrics.

## Colour tokens

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` / `--background` | `#FAF8F9` | `#0D0B10` | App canvas |
| `--surface` / `--card` | `#FFFFFF` | `#151219` | Cards, menus, controls |
| `--surface-soft` / `--muted` | `#F4EFF1` | `#1D1922` | Quiet backgrounds |
| `--surface-raised` | `#FFFFFF` | `#26212C` | Raised surfaces |
| `--ink` / `--foreground` | `#21191E` | `#F8F5F7` | Primary text |
| `--ink-secondary` | `#62565D` | `#B7AEB8` | Body/supporting text |
| `--ink-muted` | `#81747B` | `#8A818D` | Captions, metadata |
| `--border` | `#E7DDE1` | `#342D39` | Dividers, outlines |
| `--accent` / `--brand` | `#E11D48` | `#FB7185` | Primary action, active state |
| `--accent-strong` | `#BE123C` | `#F43F5E` | Hover/pressed |
| `--accent-soft` | `#FFF1F2` | `#321923` | Selected/quiet brand surface |

Status colours are semantic and must not be substituted with the brand colour: success green, warning amber, danger red, info blue. Always pair colour with text or an icon.

## Typography

- Family: Onest.
- Intended weights: 400 Regular and 500 Medium for new components.
- Existing app shell may contain legacy 600/700 rules; migrate those when touching the corresponding component.
- Scale: display 36/42, H1 28/34, H2 22/28, H3 18/24, body 14/22, small 12/18, caption 10/14.
- Keep line lengths comfortable and avoid using display type for dense map interfaces.

## Spacing and radius

Spacing follows a 4px base: 4, 8, 12, 16, 20, 24, 32, 40, 48. Component radii: 8, 12, 16, 20, 24 and pill only for compact status/filter chips. Use one radius consistently within a component family.

## Components

- Buttons: primary, secondary, ghost, destructive; small/default/large; include focus and disabled states.
- Fields: visible labels, 44px control height, clear focus ring, helper and error text.
- Controls: tabs, filters, selects, checkbox and toggle.
- Status: verified, awaiting review, reported issue, unavailable, update.
- Navigation: desktop icon rail; mobile bottom navigation.
- Place cards: category, place name, campus/context, verification state and one clear action.
- Feedback: success, warning, error; include a useful next step.
- Empty/loading/offline states must explain what is happening without implying unavailable data exists.

## Accessibility

- Body text contrast target >= 4.5:1; large text >= 3:1.
- Visible keyboard focus; reduced-motion support.
- Controls should have accessible names and visible labels.
- Never use colour as the only status signal.
- Touch targets should be at least 44px where practical.

## Implementation rule

Every screen reads colour, type, spacing, radius and component rules from this page and the shared CSS tokens. Do not introduce ad-hoc hex values, radii or spacing. Add a new token here first when a real product need requires it.
