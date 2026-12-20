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

All content is data. Adding a role, project or certification means editing
JSON and dropping an image into `public/assets/`; no component or HTML changes.

| What                                                      | Where                                 |
| --------------------------------------------------------- | ------------------------------------- |
| Roles, achievements, technologies, recommendations        | `src/data/experience/experience.json` |
| Projects                                                  | `src/data/projects/projects.json`     |
| Certifications                                            | `src/data/certifications.json`        |
| About text, portrait and areas of work                    | `src/data/about.json`                 |
| Name, tagline, contact links, résumé, education           | `src/data/site.json`                  |
| Page title, description, link preview (`<head>` of index) | `src/data/site.json`                  |

Notes on the fields that change how things show:

- **Experience.** Each role gets its own page at `/experience/<id>`. Keep the
  newest role first; the "Later role" and "Earlier role" links follow file
  order. Mark the role you're in with `"current": true`: it gets the Current
  badge, and it fills the role line in the hero and About's "Currently". The
  optional `team`, `teamWebsite` and `location` fields show on its page. Empty
  `achievements`, `responsibilities` or `technologies` show a placeholder until
  filled. Certifications issued since a current role began are listed with it.
- **Projects.** `"featured": true` puts a project in the large cards at the
  top, in file order. `"imageFit": "contain"` sits a logo or icon inside its
  frame instead of filling it like a screenshot.
- **Certifications.** `image` is the badge art; without one a drawn seal with
  `issuerShort` is shown. `expires` and `credentialId` are hidden when empty.
- **`<head>` tags.** `index.html` reads `{{site.key}}` placeholders that are
  filled from `site.json` at build time; a misspelled key fails the build.

Images live in `public/assets/`, one folder per kind: `experience/` (logos
~240px, people ~200px), `projects/` (~1200px wide), `certifications/` (badges
240px). Use WebP. Paths in JSON start at the site root, e.g.
`/assets/projects/pawtograder.webp`. Files in `public/` are copied to `dist/`
as they are.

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
