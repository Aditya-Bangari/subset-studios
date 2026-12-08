# Deployment Guide — [sub.set.studios]\*

This is a [Next.js 15](https://nextjs.org) site (App Router) deployed on [Vercel](https://vercel.com).

---

## 1. Prerequisites

- **Node.js 20** (required — Next.js 15 will not run on Node 16/18-old).
  The repo pins this in `.nvmrc`. If you use [nvm](https://github.com/nvm-sh/nvm):

  ```bash
  nvm install 20   # first time only
  nvm use          # reads .nvmrc → Node 20
  ```

- npm (ships with Node).

## 2. Run locally

```bash
npm install        # install dependencies (first time)
npm run dev        # dev server → http://localhost:3000
```

To test on a **phone** on the same Wi-Fi:

```bash
npm run dev -- -H 0.0.0.0
# then open http://<your-computer-LAN-IP>:3000 on the phone
```

## 3. Production build (what Vercel runs)

Always test this before deploying — it catches issues `npm run dev` hides:

```bash
npm run build      # compile + static-generate all pages
npm start          # serve the production build → http://localhost:3000
```

A clean build ends with `✓ Generating static pages` and no errors.

## 4. Deploy to Vercel

The project is already linked to Vercel (`.vercel/` directory).

```bash
npm i -g vercel    # first time only
vercel login       # first time only

vercel             # deploy a PREVIEW (unique throwaway URL)
vercel --prod      # deploy to PRODUCTION (the live site)
```

**Live URL:** https://subset-studios.vercel.app

### Connect Git for auto-deploys (recommended)
Push the repo to GitHub, then in the Vercel dashboard → **Project → Settings → Git**,
connect it. After that every push to the main branch deploys to production automatically,
and every other branch/PR gets a preview URL.

### Custom domain
Vercel dashboard → **Project → Settings → Domains** → add your domain and follow the DNS steps.
After adding it, update `url` in `src/lib/site.ts` (see below).

## 5. Project settings to verify on Vercel

- **Node.js Version:** 20 (Settings → Build & Development → Node.js Version), to match `.nvmrc`.
- Framework preset: **Next.js** (auto-detected).
- Build command / output: defaults (no overrides needed).

---

## 6. Editing content (no code knowledge needed)

Most site-wide text lives in one place: **`src/lib/site.ts`**

- studio name, founder, founded year, HQ, email, press email
- `url` — **set this to the real domain** (feeds share/preview metadata)
- social links (Instagram set; LinkedIn marked `TODO` — paste real URLs)
- client list
- availability line

Projects (the work) live in **`src/lib/projects.ts`** — each entry has name, location,
year, cover image, gallery, and editorial text.

### Favicon
The browser-tab icon is `public/favi.png`, wired up in `src/app/layout.tsx`.
Replace that file (keep the name) to change it.

---

## 7. Outstanding content TODOs

- [ ] Replace the 6 placeholder gallery images for **Aku's Burgers / HQ27** with real photos
      (currently Unsplash placeholders in `src/lib/projects.ts`).
- [ ] Add real **LinkedIn URLs** (personal + company) in `src/lib/site.ts`.
- [ ] Confirm **HQ27 area** (sq.ft.) and editorial copy.
- [ ] Point `url` in `src/lib/site.ts` at the final domain.

---

## 8. Tech notes

- **Stack:** Next.js 15.5.19 · React 18 · TypeScript · Tailwind CSS · GSAP (scroll) ·
  Framer Motion (transitions) · React Three Fiber / Three.js (3D spatial study).
- The homepage hero intro is **pure CSS** so it can never fail to a blank screen;
  GSAP/3D are progressive enhancements wrapped to fail silently.
- The 3D scene is **device-tiered** — lower quality + no orbit-drag on phones, and only
  mounts when scrolled into view (saves battery).
- `next.config.mjs` intentionally does **not** use `experimental.optimizePackageImports`
  (it broke gsap and framer-motion in production builds).
</content>
