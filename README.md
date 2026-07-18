# Udom Dennis Owodiong — Founder Website

A production-ready Next.js 15 (App Router) founder website, built to the
"Foundational Editorial" design system and the Stitch layout export.

## Stack

- Next.js 15 (App Router) + React 19 + TypeScript
- Tailwind CSS (design tokens wired 1:1 to the design system)
- Framer Motion available for future subtle animation (motion respects
  `prefers-reduced-motion` via `globals.css`)
- Lucide React icons
- Self-hosted fonts: `geist` (Vercel's official package) for Geist, and
  `@fontsource/inter` for Inter — no runtime calls to Google Fonts

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Project structure

```
app/                  Routes: layout, page, robots.ts, sitemap.ts, globals.css
components/           Page sections (Hero, About, Ventures, Timeline, …)
components/ui/        Reusable primitives (Container, Button, Card, SectionHeader)
lib/site-config.ts    Single source of truth for site copy and structured data
```

## Content

All copy, links, ventures, and timeline entries live in `lib/site-config.ts`.
Update that file to change site content without touching components.

- `siteConfig.email` / `siteConfig.social` — update contact + social links
- `siteConfig.url` — set this to the live production domain before deploying
  (used for canonical URL, Open Graph, sitemap, and JSON-LD)

## Notes

- The contact form composes a `mailto:` link on submit (no backend required).
  If you add a form backend later, swap the `handleSubmit` logic in
  `components/contact.tsx`.
- "Download Founder Profile" is a static call-to-action; wire it to a real
  PDF (e.g. host it in `/public` and link an `<a href>`) when the asset exists.
- Portrait and venture photography currently point at the placeholder image
  URLs from the Stitch export (`lh3.googleusercontent.com`). Replace with
  final assets in `/public/images` and update `next.config.ts`'s
  `remotePatterns` accordingly (or remove it once all images are local).

## Build

```bash
npm run build
npm run start
```
