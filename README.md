# Mohammed Ashiq M — Portfolio

An immersive, responsive portfolio for an aspiring AI Engineer and Python developer.
React + TypeScript + Vite, React Three Fiber for the 3D, Lenis for smooth scrolling, and a hand-written CSS design system. Fonts are self-hosted.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Develop

```sh
npm install
npm run dev        # use npm.cmd in Windows PowerShell
```

## Check and build

```sh
npm run typecheck
npm run build      # outputs to dist/
npm run preview
```

## What's inside

| Section | Composition |
| --- | --- |
| Hero | Fit-to-width condensed headline (cycles to "Building the future"), procedural black-chrome android in WebGL, HUD with live browser-time clock, magnetic "Let's talk" button |
| About | Editorial split with parallax ghost type and glass panels |
| Projects | NEXUS RAG V2: document-scan animation, Recall@5 ring, interactive hybrid-retrieval flow (click any stage), tech stack, GitHub CTA. Restaurant Data Analysis: tabbed analysis sheet with chart sketches |
| Experience | Self-drawing timeline, then education and certifications |
| Skills | Connected 3D node graph with a keyboard-accessible category panel |
| Contact | Email, GitHub, LinkedIn, location, magnetic email button, animated footer |

```text
src/
  components/
    hero/        Hero, headline, procedural 3D android, WebGL fallback
    sections/    About, Projects, Nexus, RetrievalFlow, Restaurant, Experience, Skills, Contact, Footer
    *.tsx        Header, Loader, Cursor, Magnetic, Tilt, Starfield, Marquee, SmoothScroll ...
  data/          portfolio.ts, the single source of truth for all content
  hooks/         useInView, useMedia, useScrollSpy, useParallax
  lib/           shared ticker (one rAF loop), motion state, springs, scroll helpers
  styles/        base.css, hero.css, sections.css, projects.css
public/          favicon.svg, robots.txt
```

## Engineering notes

- **No external 3D assets.** The android and its studio lighting are generated procedurally; reflections come from an environment map built in code.
- **Performance.** The 3D chunk is lazy-loaded, rendering pauses when off-screen, pixel ratio is capped, and low-power or touch devices get fewer segments and no shadow maps. One shared `requestAnimationFrame` loop drives every DOM animation and is cleaned up on unmount.
- **Accessibility.** Semantic landmarks, skip link, focus-visible styles, ARIA tabs with arrow-key support, focus-trapped mobile menu, `prefers-reduced-motion` (no smooth scroll, no cycling headline, static 3D frame), decorative layers hidden from assistive tech.
- **Fallbacks.** If WebGL is unavailable or the scene throws, a static SVG figure replaces the 3D.
- **Light theme.** Intentionally not included: the identity is a black-and-white 3D scene, and a light mode would break the black-chrome look.

## Deployment

The site is a static SPA. Publish `dist/` and serve `index.html` for unknown routes so the custom 404 page works. `vercel.json` already contains the SPA rewrite, a strict Content-Security-Policy and other security headers; on other hosts, configure equivalent rules.

## Content integrity

Everything shown comes from `src/data/portfolio.ts` and was supplied by the owner: the 0.850 Recall@5 result (50-question benchmark, with reranking), internship titles and organizations, skills, certifications and links. No dates, responsibilities, metrics or credentials were invented. The restaurant-analysis charts are labelled sketches, not results, and the document-scan and retrieval diagrams are schematics.
