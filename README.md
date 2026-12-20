# Sarthak Kakkar: portfolio

Personal portfolio built with React, React Router, Tailwind CSS and Vite.
It is a static site deployed to Netlify (`netlify.toml` builds with
`npm run build` and serves `dist/` with an SPA fallback).

## Commands

```sh
npm install
npm run dev       # local dev server
npm run build     # production build into dist/
npm run preview   # serve the production build locally
npm run lint
npm run format
```

## Editing content

Most content is data, not markup:

| What                                               | Where                                                |
| -------------------------------------------------- | ---------------------------------------------------- |
| Roles, achievements, technologies, recommendations | `src/data/experience/experience.json`                |
| Projects                                           | `src/data/projects/projects.json`                    |
| Featured projects (top three)                      | `FEATURED` in `src/components/Projects/Projects.jsx` |
| Email, GitHub, LinkedIn, résumé path               | `src/lib/site.js`                                    |
| About text and areas of work                       | `src/components/About/About.jsx`                     |
| Page title, description, link preview              | `index.html`, `public/og-image.png`                  |

Each role gets its own page at `/experience/<id>`. The newest role should be
first in `experience.json`; the "Later role" and "Earlier role" links follow
that order.

Images live in `public/assets/`. Use WebP sized for how the image is shown
(logos ~240px, people ~200px, project images ~1200px wide).

## Design system

- **Type:** Schibsted Grotesk (variable, self-hosted via `@fontsource-variable`).
- **Colour:** tokens are CSS variables in `src/styles/index.css`, exposed to
  Tailwind as `paper`, `raised`, `ink`, `muted`, `rule`, `accent`,
  `accent-soft` and `on-accent`. Light and dark values are defined together;
  the theme follows the OS until the visitor picks one with the toggle.
- **Components:** `.btn-primary`, `.btn-quiet`, `.tag` and `.link` in
  `src/styles/index.css`; icons in `src/components/ui/icons.jsx`.
- **Motion:** one entrance on load, the hero slogan scatter on scroll (GSAP),
  and transitions that respond to clicks. Everything respects
  `prefers-reduced-motion`.
