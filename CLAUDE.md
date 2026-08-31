# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # start Vite dev server at http://localhost:3000
npm run build     # production build to dist/
npm run preview   # preview the production build locally
npm run lint      # run ESLint over the project
```

There is no test suite configured in this project (no test script, no test runner installed).

## Architecture

This is a single-page personal portfolio built with React 19 + Vite (using `rolldown-vite`, aliased via the `vite` package override in `package.json`) and Tailwind CSS v4.

- **Composition, not routing.** `src/App.jsx` simply stacks all sections in order (`Navbar`, `Hero`, `About`, `Projects`, `Experience`, `Testimonials`, `Contact`, `Footer`) inside one page — there is no router. Navigation is same-page anchor scrolling (`#about`, `#projects`, etc.), enabled by `scroll-behavior: smooth` in `src/index.css`.
- **`src/sections/*`** each correspond to one full-page `<section>` and are self-contained: content data (project lists, experience timeline, testimonials) is defined as a local array literal at the top of the section file and mapped over in JSX, rather than pulled from a shared data file or CMS. When editing portfolio content (projects, jobs, skills, testimonials, contact details), edit the array in the relevant section file directly.
- **`src/layout/*`** holds the two chrome components shared across the whole page: `Navbar` (fixed header, scroll-aware glass background, mobile menu state) and `Footer`.
- **`src/components/*`** holds small shared UI primitives (`Button`, `AnimatedBorderButton`) used across sections/layout.
- **Path alias:** `@/` maps to `src/` (configured in `vite.config.js`). Prefer `@/...` imports for cross-folder references (existing code is inconsistent — some files use relative imports like `../components/...` — but prefer the alias in new code).
- **Styling:** Tailwind v4 via `@tailwindcss/vite` (no `tailwind.config.js` — theme is defined inline in `src/index.css` using the `@theme` directive: CSS custom properties for `--color-*` design tokens like `background`, `primary`, `surface`, `muted`, etc.). Custom utility classes/animations (`.glass`, `.glow-text`, `.animate-fade-in`, `.animate-marquee`, `animation-delay-*`, etc.) are hand-written in `@layer components`/`@layer utilities` in `src/index.css` rather than via a plugin — check there before adding a new animation or glass-effect utility.
- **Icons:** `lucide-react` is the icon library used throughout.
- **Contact form:** `src/sections/Contact.jsx` sends messages via `@emailjs/browser` directly from the client. It requires three Vite env vars at runtime: `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY` (loaded from `.env`/`.env.local`, which are gitignored). Without them, form submission throws and shows the error state in the UI.
- **Static assets:** images referenced by section components (hero background, profile photo, project screenshots) live in `public/` and are referenced by absolute path (e.g. `/hero-bg.jpg`, `/projects/project1.png`), not imported from `src/assets`.
