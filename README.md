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

## Eitaa mini app (برنامک)

Inside Eitaa the app loads the official SDK from `https://developer.eitaa.com/eitaa-web-app.js`, signs in with `window.Eitaa.WebApp.initData`, and stores the Knox `{token, expiry}` session from `POST /auth/messengers/eitaa/`. The frontend never holds the Eitaa app token. Outside Eitaa the SDK reports `platform: "unknown"` and the normal PWA path stays in place.

The messenger login endpoint is added by [nyzd/nq-api#56](https://github.com/nyzd/nq-api/pull/56). Until that backend is deployed, Eitaa login returns an error and the rest of the app still opens.

### Register the mini app

1. Open `@myminiapp_app` in Eitaa.
2. Create a program and set the button URL to the public **HTTPS** address of this app.
3. The URL must not redirect. Use the final address, for example `https://your-domain.example/` rather than an `http://` or trailing-slash hop.
4. Open the program on Eitaa Android, desktop, and web. Publishing also requires BackButton navigation and `openLink()` for payment or donation pages.

### Test locally

The SDK only becomes a real client inside Eitaa. A normal browser still loads the script, but `platform` stays `unknown` and `initData` is empty, so the app behaves as the regular PWA.

1. `cp .env.example .env && npm install && npm run dev`
2. Confirm the normal site still works at the Vite URL.
3. For a real mini-app check, serve the built app over HTTPS with no redirect (Eitaa does not open plain `http://localhost`). A tunnel such as Cloudflare Tunnel or ngrok is enough.
4. Point `@myminiapp_app` at that HTTPS URL and open it from Eitaa.
5. Debug with the official WebView tools: Android `chrome://inspect`, desktop Eitaa “Enable webview inspecting”. See [Eitaa debugging](https://developer.eitaa.com/docs/TestAndDebug).

The official SDK exposes `platform` and `initData` as getters, so a console assignment does not stick. Unit tests mock `window.Eitaa.WebApp` directly. A live mock needs a replacement object with a non-`unknown` `platform` and a raw `initData` string.

## Yakad

- `@yakad/ui` for layout and typography
- `@yakad/ui/client` for interactive controls
- `@yakad/ui/styles.css` imported once in `src/main.tsx`
- `@yakad/symbols` for icons
- `@yakad/lib` for cookie settings context
