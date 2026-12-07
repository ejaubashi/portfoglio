# Endi Jaubashi · Creative Developer

A responsive portfolio featuring Shift, Flyshare, Art Gallery, Benno’s Light, Sweet Tape, Gane, and Evoxa. Runs on Node.js 20+ with no external dependencies.

```sh
npm run dev
```

The development server listens on port 3000 (override with `PORT`). `npm run build` produces a static `dist/` directory. Configure static hosting to serve `index.html` for project and contact routes.

Includes project navigation, persisted light/dark theme, and list and grid views.

Edit `projects.js` to update the portfolio selection, copy, and links. The static build generates detail routes from the same project list.

## GitHub Pages

The production build supports the repository URL `/t006/`:

```sh
SITE_BASE=/t006/ npm run build
```

Deploy the contents of `dist/` to the `gh-pages` branch. In the repository's **Settings → Pages**, select **Deploy from a branch**, branch **gh-pages**, folder **/ (root)**. The expected address is `https://ejaubashi.github.io/t006/` once GitHub confirms deployment. Project and contact routes have generated index files so direct links and page reloads work.

## Pointer effects

Hover a project title or focus its link with the keyboard to reveal a screenshot. Pointer movement adds a brief ripple to the preview and increases the weight of nearby letters. A reduced-motion preference keeps the screenshot visible without animation. Project titles use the locally hosted Inter variable font (SIL Open Font License, see `public/fonts/Inter-LICENSE.txt`).
