## Lô! — One-Page Landing Site

A modern, Gen-Z, Pinterest-aesthetic marketing/portfolio page for the Lô! app: explore & rank food/nightlife spots, build daily plans, follow friends, map nearby top spots, and book reservations (Lô Book).

### Look & Feel
- **Palette (Editorial Paper & Ink):** deep navy `#12203f`, paper `#faf8f3`, ink `#2d2d2d`, terracotta accent `#d98b6a`. Set as semantic tokens in `src/styles.css` (light theme, oklch).
- **Type:** Syne (display headings) + Plus Jakarta Sans (body), loaded via `<link>` in `__root.tsx`.
- **Motion:** framer-motion scroll-reveal (fade/slide up on view), staggered card entrances, subtle parallax on hero, hover-scale on cards. Restrained and tasteful.
- **Aesthetic:** editorial magazine feel — big serif headlines, generous whitespace, Pinterest-style masonry image collage, sticky/blur nav.

### Sections (full-width scrolling)
1. **Nav bar** — Lô! logo (navy serif), anchor links (Explore, Plan, Map, Lô Book), "Get the app" button. Blur-on-scroll.
2. **Hero** — Full-bleed warm Vietnam street/food image, oversized headline "Your vibe, your scene, your Lô!", subcopy, two CTAs (App Store / Google Play style buttons), floating phone mockup.
3. **Pinterest collage / "Discover your next favorite spot"** — masonry grid of food/cafe/street images with hover zoom.
4. **Feature sections (full-width bands, alternating):**
   - Explore & Rank — restaurants, cafés, bars, clubs, events, hidden gems.
   - Plan your day — build routines of where you go & eat, save & reuse.
   - Social — follow users, see where friends go, save their plans.
   - Map — nearby top-ranked spots on a map visual.
   - Lô Book — reserve tables in-app.
   Each with a phone-screen mockup + copy, scroll-reveal animation.
5. **Categories strip** — Restaurants, Cafés, Bars, Entertainment, Itineraries, Visits (icon chips, like the app).
6. **Vibes section** — Chill & Relaxed / Trendy & Aesthetic / Social & Lively / Unique & Hidden (colored cards from the app's step 3).
7. **Cities** — Hanoi, Ho Chi Minh City, Hoi An (image cards).
8. **Final CTA** — "Your city is waiting" with app download buttons.
9. **Footer** — logo, tagline, minimal links, socials, copyright.

### Assets
Generate on-brand imagery (hero, collage tiles, phone-screen mockups, city cards) with the image tool in the Pinterest/editorial style. The uploaded app screenshots are used as **design reference only**, not embedded.

### Technical
- Single route: replace `src/routes/index.tsx` placeholder with the landing page.
- Components under `src/components/landing/` (Nav, Hero, Collage, Feature, Vibes, Cities, CTA, Footer) + a reusable `Reveal` wrapper for scroll animations.
- Add `framer-motion` (`bun add framer-motion`).
- Design tokens + Syne/Plus Jakarta wired in `src/styles.css` and `__root.tsx`.
- SEO: real title/description/OG/Twitter tags for Lô! in the route head; single H1; alt text; responsive.
- No backend needed (one-page landing, no waitlist).

### Out of scope
Actual app functionality, auth, database, real map/booking logic — this is a marketing/portfolio page only.