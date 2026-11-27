# Mohammed Ashiq M — Portfolio

A responsive portfolio for an aspiring AI Engineer and Python developer. Built with React, TypeScript, Vite, and a custom CSS design system.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Local development

```sh
npm.cmd install
npm.cmd run dev
```

Vite prints the local development URL after startup.
In shells other than Windows PowerShell, use `npm` instead of `npm.cmd`.

## Checks and production build

```sh
npm.cmd run typecheck
npm.cmd run build
npm.cmd run preview
```

The production output is written to `dist/`.

## Deployment

The site is a static SPA and can be deployed to any static host that supports SPA fallback routing. Build with `npm run build`, then publish `dist/`. Configure unknown routes to serve `index.html` so the NEXUS case-study route and the custom not-found page load on direct visits. For GitHub Pages, use a workflow or action that publishes the `dist/` directory and configure an SPA fallback if deep links must work.

Replace the `example.com` placeholder in `public/robots.txt` and `public/sitemap.xml` with the deployment URL before publishing.

## Project structure

```text
src/
  components/    Shared navigation, theme, footer, and reveal components
  data/          Central profile, skills, certifications, and project data
  pages/         Home, NEXUS RAG V2 case study, and not-found page
  App.tsx        Routes and shared page frame
  styles.css     Responsive design system and page styles
public/          Favicon, robots.txt, and sitemap.xml
```

The hero centerpiece is a procedural black-chrome android built with React Three Fiber; it uses no external model assets. The scene loads after the initial page render, scales its pixel ratio for mobile, pauses when offscreen, and falls back to a CSS silhouette when 3D or motion is unavailable.

## Content integrity

The NEXUS RAG V2 case study uses the supplied Recall@5 result (0.850 with reranking on a 50-question benchmark). Internship entries are limited to the supplied titles and organizations. The contact action opens a real email draft; no nonfunctional form or unavailable resume download is presented.
