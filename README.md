# [sub.set.studios]*

The official website for Subset Studios — an independent architecture & interior design practice founded by Jagdish Bangari in New Delhi.

Built as an editorial monograph rather than a portfolio site.

**Live:** https://subset-studios.vercel.app

![Subset Studios cover](.github/screenshots/desktop-cover.png)

![Contents: twelve projects, 2019 to 2025](.github/screenshots/desktop-index.png)

<p align="center">
  <img src=".github/screenshots/mobile-cover.png" width="250" alt="Cover on a phone" />
  &nbsp;
  <img src=".github/screenshots/mobile-index.png" width="250" alt="Contents on a phone" />
</p>

---

## Stack

- **Next.js 15** (App Router, React 19, TypeScript)
- **Tailwind CSS** with custom design tokens (chartreuse, paper, ink)
- **GSAP + ScrollTrigger** — hero choreography, scroll-triggered reveals
- **Framer Motion** — page transitions, mobile menu
- **Three.js** via `@react-three/fiber` v9 + `drei` v10 — interactive spatial studies on project pages
- **next/font** — self-hosted Archivo Black, Fraunces (variable), Newsreader, Geist Mono

## What's in here

```
src/
├── app/
│   ├── layout.tsx                  # Root layout, fonts, metadata
│   ├── page.tsx                    # Home (Cover → Founder's Note → Contents → Feature → Studio → Press → Footer)
│   ├── globals.css                 # Tailwind + tokens + grain + reveal states
│   ├── not-found.tsx               # 404
│   ├── work/page.tsx               # Full archive
│   ├── studio/page.tsx             # Founder & studio profile
│   ├── contact/page.tsx            # Direct contact
│   └── projects/[slug]/page.tsx    # Dynamic project detail (with Three.js scene)
│
├── components/
│   ├── Cover.tsx                   # Animated chartreuse hero (clip-path sweep + height collapse)
│   ├── Nav.tsx                     # Sticky nav + Framer mobile overlay
│   ├── Wordmark.tsx                # Auto-fitting SVG wordmark
│   ├── Clock.tsx                   # Live IST clock
│   ├── SectionHead.tsx             # Numbered Nº badge + label
│   ├── Ornament.tsx                # [ · · · ] divider
│   ├── FoundersNote.tsx            # Section 01
│   ├── ContentsList.tsx            # Section 02 — projects with hover-preview
│   ├── Feature.tsx                 # Section 03 — Cover Story
│   ├── Profile.tsx                 # Section 04 — Studio profile
│   ├── Recognition / Clients.tsx   # Selected clients (Aku's Burgers, Lexi's Sandwiches)
│   ├── Footer.tsx                  # Colophon + giant wordmark
│   ├── ScrollReveal.tsx            # Global GSAP scroll reveals
│   ├── ProjectScene.tsx            # Three.js massing diagram
│   └── PageTransition.tsx          # Framer page transition wrapper
│
└── lib/
    ├── projects.ts                 # All 12 projects (typed, easy to swap for a CMS)
    └── site.ts                     # Global site config
```

---

## Get it running locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

That's it. No env vars, no API keys, no setup — Next.js + static data.

## Build for production

```bash
npm run build
npm run start
```

The build produces a fully static export of every page (including each project at `/projects/[slug]`). `generateStaticParams` pre-renders them at build time.

---

## Deploy to a live URL

### Option A — Vercel (current setup)

This repo is connected to the `subset-studios` Vercel project. **Every push to `main` deploys to production** at https://subset-studios.vercel.app. Branches and pull requests get their own preview URLs.

To set it up from scratch on another account: [vercel.com/new](https://vercel.com/new) → "Import Git Repository" → pick this repo → **Deploy** (Next.js is auto-detected).

5. **Custom domain:** Vercel dashboard → Settings → Domains → add `subsetstudio.com` (buy via Cloudflare Registrar for ~₹900/yr, point nameservers as Vercel instructs)

### Option B — Cloudflare Pages

Same flow as Vercel, at pages.cloudflare.com. Slightly faster CDN in India.

### Option C — Netlify

Same flow, at app.netlify.com.

All three are free for this site's traffic level.

---

## Where to update content

**Social links** — `src/lib/site.ts`, `SOCIAL` object. **LinkedIn URLs are TODOs** — Jagdish must paste his personal and company LinkedIn URLs before deploy.

**Clients** — `src/lib/site.ts`, `CLIENTS` array. Currently lists Aku's Burgers and Lexi's Sandwiches.

**Availability line** — `src/lib/site.ts`, `SITE.availability`. Shown at top of footer and on the Contact page.

**Founded year** — `src/lib/site.ts`, `SITE.founded` (2025).

## Adding a new project

Open `src/lib/projects.ts` and add an entry to the `PROJECTS` array:

```ts
{
  slug: 'new-project-slug',
  number: '013',
  name: 'Project Name',
  subtitle: 'A short descriptor',
  typology: 'Hospitality', // or 'Residence' | 'Retail' | 'Workspace'
  location: 'New Delhi',
  year: 2026,
  area: '3,200 sq.ft.',
  status: 'Completed',
  folio: 104,
  cover: '/images/projects/new-project-cover.jpg', // or a remote URL
  intro: 'The opening descriptor...',
  body: [
    'First paragraph of the editorial body...',
    'Second paragraph...',
  ],
  pullQuote: 'A memorable line worth pulling out.',
  gallery: [
    { src: '...', plate: 'Plate I', caption: '...' },
    { src: '...', plate: 'Plate II', caption: '...' },
  ],
},
```

The page at `/projects/new-project-slug` is generated automatically. Push to GitHub → Vercel rebuilds → live in 60 seconds.

---

## Moving to a real CMS (when ready)

Right now projects live in a TypeScript file. When Jagdish wants to add projects himself without touching code, swap `lib/projects.ts` for a Sanity/Contentful/Payload fetch. The component signatures (`Project` type) don't change — just the data source.

Recommended: **Sanity** — free tier covers 50+ projects, has a beautiful studio UI, and the migration is a one-evening job.

---

## Performance notes

- **All images are lazy-loaded** with explicit aspect ratios → no CLS
- **GSAP** dynamically imported → not in critical bundle
- **Three.js scene** code-split with `next/dynamic` + `ssr: false` → only loads on `/projects/[slug]` pages
- **Fonts** loaded via `next/font` → self-hosted, no FOUC
- **`prefers-reduced-motion`** honored throughout
- **`100svh`** instead of `100vh` → handles iOS Safari address bar correctly

Run `npm run build` and check the route summary for the per-page bundle sizes — every page is small.

---

## What's NOT included (deliberate)

- **Real project photography** — placeholders are Unsplash. Replace `cover` and `gallery[].src` in `projects.ts` with actual photos.
- **Real logo file** — site uses an SVG-rendered wordmark for sharpness. If you want to use a logo PNG/SVG file, drop it in `public/` and swap `Wordmark.tsx`.
- **Sanity CMS integration** — see "Moving to a real CMS" above.
- **Sitemap.xml & robots.txt** — Next.js can generate these; add when domain is final.
- **Analytics** — recommend Plausible (privacy-friendly) or Vercel Analytics (one-click).

---

## Troubleshooting

**`Cannot read properties of undefined (reading 'ReactCurrentBatchConfig')` on project pages.** Next.js 15's App Router always runs on React 19 internally. `@react-three/fiber` v8 / `drei` v9 read React 18 internals that no longer exist, so the 3D scene crashes. Keep React at 19, fiber at 9 and drei at 10 — don't downgrade any of them on their own.

---

## Brand

| Token | Hex | Role |
|---|---|---|
| `--char` | `#cad62a` | Signature chartreuse — spot color, hero, accents |
| `--paper` | `#f3eee2` | Warm paper background |
| `--ink` | `#0f0e0a` | Near-black text & footer |
| `--ink-soft` | `#4a4640` | Body copy |
| `--ink-faint` | `#8a8478` | Metadata, labels |

| Typeface | Role |
|---|---|
| Archivo Black | The `[sub.set.studios]*` wordmark, only |
| Fraunces (variable) | Display, italic emphasis, captions |
| Newsreader | Body copy in articles |
| Geist Mono | Section labels, technical metadata |

---

Built with care.
