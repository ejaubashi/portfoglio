# Adrián · Copywriter

A responsive portfolio recreation based on the supplied screen recording. Runs on Node.js 20+ with no external dependencies.

```sh
npm run dev
```

The development server listens on port 3000 (override with `PORT`). `npm run build` produces a static `dist/` directory. Configure static hosting to serve `index.html` for project and contact routes.

Includes project navigation, hover previews, persisted light/dark theme, list/grid views, and a draggable, keyboard-accessible project gallery.

The GoDaddy photograph is a still extracted from the user-provided reference recording. It is repeated to match the recorded gallery; original campaign videos were unavailable. Other project pages and contact details are placeholders and should be replaced with approved content before publication.

## GitHub Pages

The production build supports the repository URL `/t006/`:

```sh
SITE_BASE=/t006/ npm run build
```

The `gh-pages` branch contains the static production build. In the repository's **Settings → Pages**, select **Deploy from a branch**, branch **gh-pages**, folder **/ (root)**. The expected address is `https://ejaubashi.github.io/t006/` once GitHub confirms deployment. Project and contact routes have generated index files so direct links and page reloads work.
