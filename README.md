# Malitha Jayawardhana — Personal Portfolio

A single-page personal portfolio built with React 19, Vite, and Tailwind CSS v4. It showcases an about section, career timeline, projects, and a working contact form (via EmailJS) — all content-driven from plain data files so it can be re-skinned without touching component code.

**Live sections:** Hero · About · Projects · Experience · Contact

> The Testimonials section is currently disabled (commented out in `App.jsx`) — its data and component are still in place for when it's ready to go live.

## Tech Stack

- **[React 19](https://react.dev/)** — UI library
- **[Vite](https://vite.dev/)** (via [`rolldown-vite`](https://vite.dev/guide/rolldown)) — dev server & build tool
- **[Tailwind CSS v4](https://tailwindcss.com/)** — styling, configured via the `@theme` directive (no `tailwind.config.js`)
- **[lucide-react](https://lucide.dev/)** — icon set
- **[@emailjs/browser](https://www.emailjs.com/)** — client-side contact form email delivery
- **ESLint 9** (flat config) — linting

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
npm install
```

### Environment variables

The contact form sends email via [EmailJS](https://www.emailjs.com/) and needs an account with a configured Email Service and Email Template. Create a `.env.local` file in the project root with:

```bash
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

Without these, the form will throw and show its error state on submit. `.env*` files are gitignored, so this stays local to your machine (and needs to be configured again in whatever host you deploy to).

### Development

```bash
npm run dev
```

Starts the Vite dev server at [http://localhost:3000](http://localhost:3000) with hot module replacement.

### Production build

```bash
npm run build    # outputs to dist/
npm run preview  # preview the production build locally
```

### Linting

```bash
npm run lint
```

There is no test suite configured in this project.

## Project Structure

```
src/
├── App.jsx           # Stacks all sections on one page — no router
├── index.css          # Tailwind v4 theme tokens (@theme) + custom utilities/animations
├── components/        # Small shared UI primitives (Button, AnimatedBorderButton)
├── layout/             # Chrome shared across the page (Navbar, Footer)
├── sections/           # One file per page section (Hero, About, Projects, Experience, Testimonials, Contact)
└── data/               # Content for every section/layout component, split by domain
    ├── site.js         # Name, logo, social links (cross-cutting identity)
    ├── navigation.js   # Nav & footer links
    ├── hero.js         # Hero copy & skills list
    ├── about.js        # Bio, highlights
    ├── projects.js     # Project cards
    ├── experience.js   # Career timeline
    ├── testimonials.js # Testimonials (currently unused — section disabled)
    └── contact.js      # Contact info & form copy

public/                 # Static assets referenced by absolute path (e.g. /hero-bg.jpg)
```

## Customizing Content

All personal/portfolio content lives in `src/data/*.js` as plain exported objects/arrays — edit these directly to update copy, projects, experience, contact details, etc. without touching any JSX:

- **Name, logo, social links** → `src/data/site.js`
- **Nav/footer links** → `src/data/navigation.js`
- **Hero copy & skills** → `src/data/hero.js`
- **About bio & highlights** → `src/data/about.js`
- **Projects** → `src/data/projects.js` (update `link`/`github` placeholders with real URLs)
- **Career timeline** → `src/data/experience.js`
- **Contact info & form copy** → `src/data/contact.js` (`statusMessageDurationMs` controls how long the success/error banner stays visible)

Icons are imported from `lucide-react` and referenced directly in the data files (e.g. `icon: Mail`).

### Re-enabling Testimonials

1. Uncomment the `Testimonials` import and `<Testimonials />` usage in `src/App.jsx`.
2. Uncomment the testimonials nav link in `src/data/navigation.js`.
3. Replace the placeholder entries in `src/data/testimonials.js` with real testimonials.

## Path Alias

`@/` maps to `src/` (configured in `vite.config.js`). Prefer `@/...` imports for cross-folder references.

## Deployment

This is a static site — `npm run build` produces a `dist/` folder that can be deployed to any static host (Vercel, Netlify, GitHub Pages, etc.). Remember to configure the three `VITE_EMAILJS_*` environment variables on your host for the contact form to work in production.
