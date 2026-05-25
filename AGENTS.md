# portfolio-eca

Vite + React 19 (JavaScript, no TypeScript) single-section portfolio site. No routing, no tests, no SSR.

## Commands

| Action | Command |
|--------|---------|
| Dev server | `npm run dev` |
| Production build | `npm run build` |
| Preview build | `npm run preview` |
| Lint | `npm run lint` |

## Conventions

- JSX files use `.jsx` extension (not `.js`)
- ESLint enforces `react-refresh/only-export-components` — wrap named exports from JSX files in `React.memo` if used outside the file
- No testing framework configured
- Static assets → `public/` (referenced via `/path`); imported assets → `src/assets/`
- Entrypoint: `src/main.jsx` → renders `App` from `src/App.jsx`
- Navigation is anchor-only — sections use `id` attributes for scroll-to (no router)

## Tailwind custom tokens

Defined in `tailwind.config.js` — use these instead of raw values:
- Colors: `primary` (#264d2f), `secondary` (#5f7d62), `light` (#f4f6f1), `accent` (#dbe7d8), `glass`
- Fonts: `font-heading` (Poppins), `font-body` (Inter)

Reusable CSS classes in `src/index.css` — prefer over raw Tailwind:
`.glass`, `.glass-card`, `.btn-primary`, `.btn-outline`, `.section-padding`, `.section-title`, `.section-subtitle`
