# Dire Print & Digital Center — Website

A premium, production-ready marketing site for a Printing & Digital Services
Center in Dire Dawa, Ethiopia. Built with **React + Vite + TypeScript +
Tailwind CSS + Framer Motion + Lucide React**.

## Features

- 15 sections: Hero, Business Overview, Services, Customer Segments, Service
  Packages, Investment Breakdown, Revenue & Expense Dashboard, Break-Even
  Strategy, 12-Month Roadmap, Why Choose Us, Workflow, Risk Management,
  About, Contact, Footer
- Dark / light mode with `localStorage` persistence and system-preference
  detection
- Framer Motion scroll-reveal and micro-interaction animations
  (`prefers-reduced-motion` respected)
- Fully responsive, mobile-first layout
- SEO metadata (Open Graph, Twitter cards, JSON-LD `LocalBusiness` schema)
- Accessible markup: semantic sections, labeled form fields, visible focus
  rings, sufficient color contrast
- All financial figures are clearly labeled **"Planning estimate"**
- "Download Business Plan (PDF)" button in the nav, hero, and footer
- Deployment-ready for **Vercel** and **Netlify**

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/
    sections/        # one component per homepage section
    Navbar.tsx
    Footer.tsx
    SectionHeading.tsx
    EstimateTag.tsx
    ThemeToggle.tsx
  context/
    ThemeContext.tsx  # dark/light mode provider
  lib/
    utils.ts          # cn() class helper, ETB currency formatter
  App.tsx
  main.tsx
  index.css
public/
  business-plan.pdf   # replace with your finalized business plan
  favicon.svg
  og-cover.svg
```

## Customizing content

- **Financials**: edit the constants at the top of
  `src/components/sections/Investment.tsx`, `Dashboard.tsx`, and
  `BreakEven.tsx`. All figures are illustrative planning estimates — update
  them as real data becomes available.
- **Services / packages**: edit the arrays in
  `src/components/sections/Services.tsx` and `Packages.tsx`.
- **Contact details**: edit `src/components/sections/Contact.tsx` and
  `src/components/Footer.tsx`.
- **Business Plan PDF**: replace `public/business-plan.pdf` with your own
  file (same filename, or update the `href` in `Navbar.tsx`, `Hero.tsx`,
  and `Footer.tsx`).
- **Brand color**: adjust the `navy` / `accent` palettes in
  `tailwind.config.ts`.

## Deployment

### Vercel
Import the repository in Vercel — `vercel.json` is already configured with
the build command and output directory.

### Netlify
Import the repository in Netlify — `netlify.toml` is already configured.

## Tech stack

| Tool | Purpose |
|---|---|
| React 18 + TypeScript | UI & type safety |
| Vite | Build tooling & dev server |
| Tailwind CSS | Styling & design tokens |
| Framer Motion | Animation |
| Lucide React | Icon set |

---

Financial figures throughout this site (ETB 250,000 startup capital,
ETB 60,000 monthly sales, ETB 38,000 monthly expenses, ETB 22,000 operating
surplus) are **illustrative planning estimates**, not guarantees of
performance.
