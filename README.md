# Matias Toreta · Portfolio

Single-page portfolio in plain React (Vite), no UI libraries. Visual language matches the CV: forest green, mint accents, timeline rail, plus the Fira Code and floating pill nav from the first `matias-portfolio`.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static site in dist/
```

## Editing content

All copy lives in `src/data/`. Components never need to change for content updates.

| File | What it holds |
| --- | --- |
| `projects.js` | Project cards and filter categories. **To add a project, copy an object and edit it.** `featured: true` makes it the wide card. |
| `experience.js` | Timeline entries, education, certifications, languages. |
| `profile.js` | Name, tagline, links, stats, the three pillars, skill chips. |
| `sections.js` | Nav items / section ids. |

CV PDFs are served from `public/cv/`. Replace them when the CV changes.

## Structure

```
src/
  App.jsx                 page composition, scroll-spy, reveal-on-scroll
  components/             SideNav, Hero, AgentTerminal, About (Venn), Experience, Projects, Contact, Icon
  hooks/                  useScrollSpy, useReveal (IntersectionObserver)
  data/                   all content
  index.css               design tokens + all styles
```

## Design notes

- One primary action per view ("See my work", then "email"); secondary actions are visually quieter.
- Five nav items (Hick's law), 44px+ hit targets (Fitts), bottom pill on mobile for thumb reach.
- The hero shows instead of tells: a looping AI SDLC harness run.
- Accessible: skip link, landmarks, `aria-current` nav, `aria-pressed` filters, visible focus, `prefers-reduced-motion` honoured, WCAG AA contrast on the dark palette.

## Deploy

Any static host works: `npm run build` and publish `dist/` (GitHub Pages, Vercel, Netlify, Cloudflare Pages).
