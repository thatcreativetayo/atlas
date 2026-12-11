# Atlas design system

A restrained, map-first interface language for Atlas.

## Direction

- Minimal, calm and quietly confident.
- Negative space does the work; borders are exceptional, not default.
- Surfaces separate through tone and layout before shadow.
- Shadows stay nearly imperceptible and are reserved for floating layers.
- Sentence case throughout. No all-caps labels or decorative metadata.
- Google Sans Flex is the interface typeface; regular and medium carry most of the hierarchy.
- Atlas rose is used sparingly for primary actions, selected states and focus.
- Tailwind CSS v4 is the component styling layer. Shared semantic tokens are exposed through `@theme inline` in `src/app/globals.css`.

## Tokens

| Token | Light | Dark |
|---|---|---|
| Canvas | `#FAF8F9` | `#0D0B10` |
| Surface | `#FFFFFF` | `#151219` |
| Soft surface | `#F3F1F2` | `#1D1922` |
| Primary ink | `#21191E` | `#F8F5F7` |
| Secondary ink | `#62565D` | `#B7AEB8` |
| Muted ink | `#81747B` | `#8A818D` |
| Accent | `#E11D48` | `#FB7185` |
| Accent strong | `#BE123C` | `#F43F5E` |
| Accent soft | `#FFF1F2` | `#321923` |

## Type

Google Sans Flex with a compact scale: display 36/42, heading 28/34, subheading 22/28, card title 18/24, body 14/22, supporting 12/18 and caption 10/14. Prefer sentence case and weight 400/500.

## Layout and spacing

Use a 4px base rhythm: 4, 8, 12, 16, 20, 24, 32, 40 and 48. Give sections generous vertical room; keep related controls close. Prefer max-widths and aligned edges over extra containers.

## Components

- Buttons: one primary style, one quiet secondary style and text actions.
- Inputs: 48px control height, soft surface, visible label, clear focus state.
- Filters: compact rounded chips with a subtle selected surface.
- Tabs: soft grouped background; selected item sits on a surface with a near-invisible shadow.
- Navigation: low-chrome, icon-led, thumb-reachable.
- Feedback: short semantic messages with readable labels.
- Place cards: name first, context second, one useful action. Avoid nested panels.

## Accessibility

- Maintain readable contrast and visible keyboard focus.
- Never communicate status by colour alone.
- Respect reduced motion.
- Keep interactive targets comfortably touchable.
