# OmniActivator Documentation Website

A React + Vite documentation website for OmniActivator. It is a static frontend designed for GitHub Pages; it does not require a backend or database.

## Features

- Brand-led home page using the official OmniActivator logo and banner.
- Live repository stars, forks, and watchers loaded from the public GitHub REST API.
- Statistics refresh automatically every 60 seconds and can also be refreshed manually.
- Searchable and filterable FAQ accordion.
- Separate checkm8 / SSH and A5/A6 Wi-Fi guides.
- Device compatibility tables, project information, and local-network / privacy notes.
- Responsive navigation and layouts for desktop, tablet, and mobile.
- English, Arabic (right-to-left), and Simplified Chinese languages with an in-header language switcher that remembers your choice.
- Classic `gh-pages` branch deployment (no GitHub Actions required).

## Run locally

Requirements: Node.js 20 or later and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

The static website is generated in `dist/`.

## Publish on GitHub Pages (classic branch deployment)

No GitHub Actions billing is required; the built `dist/` folder is pushed to a dedicated `gh-pages` branch.

1. Make sure Node.js 20 or later is installed, then from the project folder run:

   ```powershell
   powershell -ExecutionPolicy Bypass -File .\deploy-gh-pages.ps1
   ```

   This installs dependencies, builds the site, and force-pushes the contents of `dist/` (including `.nojekyll`) to the `gh-pages` branch.

2. On GitHub open **Settings → Pages → Build and deployment**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `gh-pages` / `/ (root)`
   - Click **Save**.
3. Wait for the "pages build and deployment" run to finish, then open the site URL.
4. If a `.github/workflows/deploy.yml` file exists on `main`, delete it: it is not used by this method and only fails when the account has a billing lock.

You can also upload the contents of `dist/` manually instead of using git: open the `gh-pages` branch on GitHub → **Add file → Upload files**, drag `index.html`, the `assets` folder, and `.nojekyll`, then commit.

The source branch `main` keeps only the React/Vite source; `gh-pages` keeps only the built static files. Re-run the script after every change to update the deployed site.

Vite is configured with `base: './'`, so the built assets work on a project site URL as well as a root/custom-domain URL. The website uses hash-based navigation, so direct links to its internal sections do not require server-side rewrite rules.

## Configure the live GitHub counters

Edit the constants at the top of `src/App.jsx` if the repository name changes:

```js
const OWNER = 'Omni-Activator'
const REPO = 'omni-activator-tool'
```

The website requests `https://api.github.com/repos/{OWNER}/{REPO}` directly from the browser. For a public repository, the API returns the current star, fork, and watcher counts. The request is unauthenticated and subject to GitHub's public API rate limits. If the repository is private, unavailable, renamed, or rate-limited, the counters show an unavailable state rather than fabricated numbers.

## Brand assets

The original uploaded assets are preserved in `public/assets/`:

- `omni-logo.webp` — square logo used in the header, footer, and favicon.
- `omni-banner.webp` — wide banner used in the home hero.

Replace these files only with updated official brand exports, keeping the same filenames to avoid changing the components.

## Languages

The interface and documentation are available in English (`en`), Arabic (`ar`, right-to-left), and Simplified Chinese (`zh`). On first visit the site follows the browser language; after that the selected language is remembered in `localStorage` (`omni-lang`). The active language sets `<html lang>` and `dir`, and loads script-appropriate fonts (Cairo for Arabic, Noto Sans SC for Chinese).

Translation strings live in `src/i18n/en.js`, `src/i18n/ar.js`, and `src/i18n/zh.js`. Shared helpers are in `src/i18n/index.js`.

## Content notes

The website documents the OmniActivator workflows, tested device support, and setup steps maintained by the project. The checkm8 / SSH guide and the A5/A6 Wi-Fi guide are separate because they use different activation methods and requirements. The compatibility page lists the supported models and firmware versions.
