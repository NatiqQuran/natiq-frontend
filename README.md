# natiq-frontend

Natiq introduction PWA and the reference implementation of the Natiq frontend architecture.

This repository is a React + Vite application built entirely with Yakad packages. Shared folders here are the source of truth for `yakad-template` after this app is verified.

## Architecture

See [ARCHITECTURE.md](./ARCHITECTURE.md).

Shared layers:

- `src/config` — identity, environment, navigation
- `src/core` — API client, health, cookies, storage, PWA, i18n
- `src/components/chrome` — header, menu, footer, status
- `src/components/features` — install, settings, theme, update
- `src/components/app` — Natiq-specific presentation
- `src/views` — page composition
- `src/layouts` — shells

`src/app` is reserved for a future Next.js adapter and is not used by this Vite app.

## Setup

```bash
cp .env.example .env
npm install
npm run dev
```

## Scripts

- `npm run dev` — start the Vite dev server
- `npm run build` — typecheck and production build
- `npm run lint` — ESLint
- `npm run test` — unit tests
- `npm run preview` — preview the production build

## Environment

| Variable | Purpose |
| --- | --- |
| `VITE_BASE_DOMAIN` | Parent domain for sibling apps and cookies |
| `VITE_API_URLS` | Comma-separated API hosts |
| `VITE_ENABLE_PWA_INSTALL_POPUP` | Show the install prompt |

## Yakad

- `@yakad/ui` for layout and typography
- `@yakad/ui/client` for interactive controls
- `@yakad/ui/styles.css` imported once in `src/main.tsx`
- `@yakad/symbols` for icons
- `@yakad/lib` for cookie settings context
