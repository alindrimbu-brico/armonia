# ARMONIA · HARMONY — website

An artistic, bilingual (RO/EN) one-page experience for the book **ARMONIA / HARMONY**
by **Alin-Dragoș** — 21 short letters, each with a practice and an aphorism.
The site does not describe harmony; it *demonstrates* it.

Built with **Vite + React + TypeScript**, **Tailwind CSS**, **Framer Motion**, and a
lightweight **Canvas 2D** generative background.

---

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
```

> If `npm install` fails with `UNABLE_TO_VERIFY_LEAF_SIGNATURE` (corporate proxy / AV
> intercepting TLS), trust the system certificate store:
> `NODE_OPTIONS=--use-system-ca npm install` (PowerShell: `$env:NODE_OPTIONS="--use-system-ca"`).

## Build & preview

```bash
npm run build    # regenerates letters-full.json, type-checks, builds to dist/
npm run preview  # serves the production build locally
```

## Content

- **`src/data/site_content.json`** — canonical data: brand, books, the 21 letters
  (titles, maxims, practices) and the *situations* for "What do you need today?".
- **`src/data/source/*.md`** — the full manuscripts. `npm run letters` parses **only the
  letter bodies** into `src/data/letters-full.json` (used by the reading pages). The
  foreword is intentionally excluded — the site contains no reference to any named
  philosopher. A guard in `scripts/build-letters.mjs` fails the build if one leaks in.
- **`public/covers/`** — front-cover images (RO + EN).

## Buy links

Edit **`src/config/links.ts`**. Empty links hide their button automatically — no checkout
runs on the site, buttons just redirect to the platform.

```ts
export const BUY_LINKS = { amazon_ro: '', amazon_com: '', etsy: '', gumroad: '', site: '' };
```

## Deploy

The build is fully static (`dist/`). It works on any static host.

### GitHub Pages (project site)

A project page is served at `https://<user>.github.io/<repo>/`, so the app needs the repo
name as its base path.

```bash
# PowerShell
$env:BASE_PATH="/<repo>/"; npm run build
# bash
BASE_PATH=/<repo>/ npm run build
```

Then publish `dist/`. The included workflow `.github/workflows/deploy.yml` does this
automatically on every push to `main` — set the repo's **Pages → Source** to
**GitHub Actions**, and confirm `BASE_PATH` matches your repo name.

Deep links (e.g. `/<repo>/scrisoare/VIII`) are handled by `public/404.html`, which GitHub
Pages serves for unknown paths; it redirects back into the SPA.

> **User / custom-domain site** (served at the root): build with the default base
> (`npm run build`, no `BASE_PATH`) and set `pathSegmentsToKeep = 0` in `public/404.html`.

### Netlify / Vercel

- Build command: `npm run build`
- Publish directory: `dist`
- Add an SPA rewrite of all paths to `/index.html`
  (Netlify: `/*  /index.html  200`; Vercel: a catch-all rewrite to `/`).
- Leave `BASE_PATH` unset (root deploy).

## Accessibility & motion

- Respects `prefers-reduced-motion`: the generative field renders one calm static
  arrangement and large animations are reduced to minimal fades.
- Sound is **off by default** and only ever plays after the user enables it.
- Keyboard-navigable, visible focus states, real buttons, localized `<html lang>` + meta.
