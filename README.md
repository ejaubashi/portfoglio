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

## Pointer effects

Project titles use the locally hosted Inter variable font (SIL Open Font License; see `public/fonts/Inter-LICENSE.txt`). Nearby letters smoothly increase from weight 400 to at most 620, with measured glyph widths to avoid layout shifts. The existing GoDaddy/Built for the bold preview uses an SVG displacement filter for a brief liquid ripple driven by pointer speed. Both enhancements are disabled for coarse pointers and reduced-motion preferences, settle after interaction, and clean up when changing routes. Other projects currently have no image preview assets.
