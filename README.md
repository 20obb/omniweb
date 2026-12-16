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
- GitHub Actions workflow for automatic GitHub Pages deployment.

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

## Publish on GitHub Pages

1. Add the contents of this project to the repository where the website should live.
2. Make sure the default branch is `main`, or update `.github/workflows/deploy.yml` to match the branch you use.
3. Push the files to GitHub.
4. Open **Settings → Pages** in the repository and choose **GitHub Actions** as the build and deployment source.
5. The workflow deploys the `dist/` folder after each push to `main`. You can also run it manually from the Actions tab.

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

## Content notes

The website documents the OmniActivator workflows, tested device support, and setup steps maintained by the project. The checkm8 / SSH guide and the A5/A6 Wi-Fi guide are separate because they use different activation methods and requirements. The compatibility page lists the supported models and firmware versions.
