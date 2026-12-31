# Natiq frontend architecture

This document is the finalized architecture for Natiq applications. `natiq-frontend` is the Vite reference implementation. `yakad-template` will adopt the same shared layers after this app is proven.

## Goals

- Production-ready React applications built on Yakad packages.
- One shared source layout for Vite PWAs and Next.js apps.
- Clear ownership: core infrastructure, shared chrome, application features, and pages.
- Import boundaries that keep template code independent of product routes.

## Framework adapters

`src/app` is reserved for the Next.js App Router. Vite apps must not put bootstrap files there.

| Concern | Vite (`natiq-frontend`) | Next.js (`yakad-template`) |
| --- | --- | --- |
| HTML entry | `index.html`, `src/main.tsx` | `src/app/layout.tsx` |
| Routing | `src/router.tsx` | `src/app/**/page.tsx` |
| Page UI | `src/views` | `src/views`, imported by `page.tsx` |
| Providers | `src/contexts/AppProviders.tsx` | `src/app/Providers.tsx` wrapping the same contexts |
| Env | `import.meta.env.VITE_*` | `process.env.NEXT_PUBLIC_*` |
| PWA | `vite-plugin-pwa` | optional, app-specific |

Shared code never imports `react-router-dom` or `next/*`. Navigation helpers live in views or in a thin adapter.

## Folder structure

```
src
├─ config/                 application identity, env, navigation, feature flags
├─ core/                   template infrastructure
│  ├─ api/                 HTTP client, cache, multi-server failover
│  ├─ health/              ping and health monitoring
│  ├─ cookies/             cross-domain cookie settings
│  ├─ storage/             device-local persistence helpers
│  ├─ pwa/                 install detection, reset, update
│  └─ i18n/                locale setup and RTL
├─ api/                    application endpoints
├─ components/
│  ├─ chrome/              header, menu, footer, status
│  ├─ features/            install, language, theme, update
│  └─ app/                 this product only
├─ layouts/                page shells
├─ views/                  page composition
├─ contexts/               React providers
├─ hooks/                  reusable hooks
├─ lib/                    framework and Yakad wrappers
├─ utils/                  pure functions, no React
├─ assets/svg/             icon components
├─ styles/                 application CSS using Yakad tokens
├─ main.tsx                Vite bootstrap
└─ router.tsx              Vite route table
```

Next.js templates add:

```
src/app/                   App Router
src/actions/               server actions
```

## Layer responsibilities

**config**  
Product name, logo, URLs, tab destinations, and feature flags. Reads env through `config/env.ts`. No UI.

**core**  
Reusable infrastructure copied into every Natiq app. No product copy, no route imports.

**api**  
Product HTTP endpoints. Uses `core/api`. Quran ayah fetching lives here in this app.

**components/chrome**  
Header, menu, footer, and connectivity status. Independent of route modules.

**components/features**  
Behavior plus UI for install, language, theme, and updates.

**components/app**  
Product-specific presentation. Other apps replace this folder.

**views**  
Compose layouts, chrome, and features into pages. Default exports.

**layouts**  
Shells only. No data fetching.

## Import boundaries

Allowed direction:

```
views → layouts, chrome, features, app, hooks, contexts, config
layouts → chrome, Yakad
chrome → features, core, config, contexts, hooks, Yakad
features → core, api, config, contexts, hooks, Yakad
app components → api, config, Yakad, utils
core → config, lib, utils, @yakad/lib
api → core/api, config
contexts → core, config, @yakad/lib
```

Forbidden:

- `core` importing views, chrome, or app components
- `chrome` importing views
- shared modules importing `src/router.tsx`

## Import order

1. React
2. Next.js
3. Other dependencies
4. Yakad packages (`@yakad/lib`, `@yakad/ui`, `@yakad/ui/client`, `@yakad/symbols`, `@yakad/x`)
5. `@/` local folders
6. Relative files
7. Styles

## Component conventions

- Yakad is the only UI library.
- Chrome, features, and app components use named exports.
- Views and layouts use default exports.
- SVG icons use default exports.
- Forwarded DOM props use `restProps`.
- Interactive Yakad pieces come from `@yakad/ui/client`.
- Layout and typography come from `@yakad/ui`.
- Icons come from `@yakad/symbols`.

## Configuration contract

| Variable | Purpose |
| --- | --- |
| `VITE_BASE_DOMAIN` | Parent domain for sibling apps and cookies |
| `VITE_API_URLS` | Comma-separated API hosts, tried in order |
| `VITE_ENABLE_PWA_INSTALL_POPUP` | Install prompt flag |

`config/app.ts` owns name, description, logo paths, and sibling URLs derived from the base domain.

Cookie domain is `.${VITE_BASE_DOMAIN}` on deployed hosts and host-only on localhost.

## Storage responsibilities

- Cross-subdomain preferences (theme, language, install prompt): cookies through `@yakad/lib` `createCookiesContext`.
- Device-only runtime state: memory or `localStorage` through `core/storage`.
- Cache of API responses: in-memory TTL cache in `core/api`.

## Yakad template and CLI

After this reference app is verified, `yakad-template` receives the shared folders and Next.js adapters. The CLI will then create, doctor, sync, and migrate projects from that proven tree.
