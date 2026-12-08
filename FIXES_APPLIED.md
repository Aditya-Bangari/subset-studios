# Fixes applied from Jagdish's website-fix brief

## ✅ Done in code

### Fix 1 — Fake press section removed, Selected Clients added
- Deleted Architectural Digest, Stir World, Design Pataki, Elle Decor references
- Created `Clients` section (was `Recognition`) with two real clients:
  - Aku's Burgers
  - Lexi's Sandwiches
- Updated nav: `Press` → `Clients`
- Updated footer "Index" column: `Press` → `Clients`
- Section anchor changed: `#press` → `#clients`

Files touched: `src/lib/site.ts`, `src/components/Clients.tsx` (renamed from Recognition), `src/components/Nav.tsx`, `src/components/Footer.tsx`, `src/app/page.tsx`, `src/app/studio/page.tsx`

### Fix 2 — Founded date 2019 → 2025
- `SITE.founded` in `site.ts`
- Cover "Established / Two thousand & nineteen" → "twenty-five"
- Cover "Founded by Jagdish Bangari — New Delhi, 2019" → "2025"
- Profile dl entry "Founded: 2019, New Delhi" → "2025, New Delhi"
- FoundersNote: removed "Six years on" framing (no longer accurate)
- FoundersNote: reworded "Twelve projects from the last six years" → "from the founder's body of work"

**Note on personal-bio dates (Profile.tsx):** the previous bio said Jagdish graduated from Chitkara in 2019 and "After graduating in 2019, joined Renesa Studios". I've removed the specific year from the graduation line since it's not the studio's founding date — but **Jagdish should confirm his actual graduation year** and the Chitkara entry on the Profile page can be updated accordingly.

Note: project completion years in `projects.ts` are real completion dates (e.g., Together at 12th, 2019) — these remain unchanged.

### Fix 3 — Social media links
- Instagram → `https://www.instagram.com/subset_studios` ✅
- Pinterest → **removed everywhere** ✅ (Footer + Contact page)
- LinkedIn personal → **TODO: Jagdish to paste URL** into `SOCIAL.linkedinPersonal` in `src/lib/site.ts`
- LinkedIn company → **TODO: Jagdish to paste URL** into `SOCIAL.linkedinCompany` in `src/lib/site.ts`

The placeholder `https://www.linkedin.com/in/REPLACE_ME` will 404 — must be updated before deploy.

### Fix 4 — HQ27 portfolio entry restructured
- Project `001` renamed from "The Burger Box / Aku's @ HQ27" to **"Aku's Burgers, HQ27"**
- Location changed from `New Delhi` → `Gurugram`
- Year confirmed as 2025
- **Slug changed: `the-burger-box` → `akus-burgers-hq27`** (URL is now `/projects/akus-burgers-hq27`)
- Full editorial content added (intro, body paragraphs, pull quote)
- 6-image gallery structure created with `Plate I` through `Plate VI`
- Captions match the photo brief:
  - Plate I = Image 18 (cover, wide dining room, Saturn pendants, yellow ceiling)
  - Plate II = Image 7 (interior establishing)
  - Plate III = Image 12 (poster wall, concrete seating)
  - Plate IV = Image 20 (diagonal staircase)
  - Plate V = Image 1 (Saturn pendant close-up)
  - Plate VI = Image 13 (square aperture / wall sconce)
- **TODO: Jagdish to swap the 6 placeholder Unsplash URLs in `src/lib/projects.ts` for the real photos.** Drop the files in `public/projects/akus-hq27/` and update each `src` to `/projects/akus-hq27/image-18.jpg` etc.
- HQ27 is now the **Cover Story** on the home page (was Office In:Between)
- Cover location list updated to include Gurugram

Files touched: `src/lib/projects.ts`, `src/app/page.tsx`, `src/components/Cover.tsx`

### Fix 5 — Careers & Newsletter links removed
- Removed from Footer "General" column (only Press Enquiries remains there)
- Were not in main nav

### Fix 6 — "WHOP ARE WE" typo
- **Not applicable to the new site.** That typo only exists on the old Adobe Portfolio site at `subsetstudio.myportfolio.com/whop-are-we`. The new Next.js site uses "The Studio" everywhere instead. ✅

### Fix 7 — Availability line added
- Added `SITE.availability` constant: "Currently accepting projects for Q3 2026."
- Shown in Footer at top of section (chartreuse, with bullet indicator)
- Shown on Contact page at top of the heading area (with chartreuse dot)

---

## ⚠️ Still pending — needs Jagdish

1. **Replace 6 HQ27 photos.** Files go in `public/projects/akus-hq27/` (create the folder). Then update the 6 `src:` values in `src/lib/projects.ts` (under the `akus-burgers-hq27` entry).
2. **LinkedIn URLs.** Paste both into `SOCIAL` in `src/lib/site.ts`.
3. **Graduation year on Profile.** Currently reads "Chitkara School of Planning & Architecture" with no year. Add year back if you want, in `src/components/Profile.tsx` line ~19.
4. **HQ27 area (sq.ft.).** Currently `"— sq.ft."` placeholder in `src/lib/projects.ts`. Replace with actual figure if you have it.
5. **Verify cover story intro/body for HQ27.** I wrote new copy based on the photo descriptions. Read through it — replace with your own words if it doesn't sound right.

## Things to verify before publishing

- [ ] All 6 HQ27 photos uploaded and visible
- [ ] LinkedIn links resolve to real profiles
- [ ] Instagram link opens `instagram.com/subset_studios`
- [ ] Founded date reads 2025 everywhere
- [ ] Press section is gone — replaced by Clients (Aku's Burgers, Lexi's Sandwiches)
- [ ] Careers, Newsletter, Pinterest all removed
- [ ] Availability line visible in Footer and on Contact page
- [ ] Test the entire site on mobile (Chrome dev tools mobile view, or a real phone after deploy)
