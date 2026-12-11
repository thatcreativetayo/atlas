# Atlas design context

- Product: mobile-first campus discovery and navigation for the University of Jos.
- Tone: calm, precise, useful; never pretend unverified places or routes exist.
- Theme: dark-first, light theme supported.
- Font: Google Sans Flex.
- Accent: rose (#fb7185 dark, #e11d48 light).
- Surface hierarchy: canvas, surface, soft surface; use borders sparingly.
- Radius: 24px cards, 16px controls, fully rounded primary actions.
- Icons: Hugeicons, never substitute emoji or text glyphs for interface icons.
- Motion: purposeful micro-interactions only; honor reduced motion. React Bits Spotlight Card, Glare Hover and Magnet are adapted to Atlas tokens. A 21st.dev Shimmer Button example is used on the assistant send action.
- Avoid: generic dashboard grids, excessive cards, gradients, glass effects, huge display type, fake metrics and placeholder campus data.
- Layout: mobile-first, comfortable touch targets, stable map surface and responsive split view on desktop.
- Data: verified MongoDB records are the only source for campus places, guidance and routes.
