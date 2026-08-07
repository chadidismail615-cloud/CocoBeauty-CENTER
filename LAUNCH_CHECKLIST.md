# Coco Beauty Bar — Pre-Launch Checklist

Status as of 2026-08-07. Site builds clean (36 static pages), not yet deployed.

## 🔴 Blockers — must be resolved before the site goes live

- [ ] **Replace placeholder testimonials.** `src/data/reviewsData.ts` contains invented
      quotes attributed to named people. They are now labelled internally as samples and
      the false "Google" attribution has been removed from the UI, but they still read as
      real customer quotes. Either collect real permissioned reviews or pull them live
      from the Google Business Profile via the Places API.
- [ ] **Re-enable `aggregateRating` only with real data.** Removed from
      `src/components/JsonLd.tsx`. Emitting unverifiable ratings risks a Google manual action.
- [ ] **Replace all stock imagery.** Every photo is a hardcoded Unsplash URL
      (`Hero3D.tsx`, `TreatmentTimeline.tsx`, `BeforeAfterReveal.tsx`, `TeamSection.tsx`).
      `public/` is empty. Self-host real salon photography as WebP.
      See `marketing-assets/gbp-optimization-manifest.md` §3 for the shoot spec and
      file-naming convention.
- [ ] **Create the OG image.** `JsonLd.tsx` references `https://cocobeautybar.ma/og.jpg`
      which does not exist. Needs a real 1200×630 asset wired into `openGraph.images`.

## 🟠 High value, not blocking

- [ ] Name the team members. `src/data/team.ts` lists roles only; named, credentialed
      practitioners are a strong trust/E-E-A-T signal for a beauty business.
- [ ] Lazy-load the R3F hero below the fold and measure LCP with PageSpeed Insights
      once deployed. Homepage First Load JS is 164 kB vs 142 kB on service pages.
- [ ] Add `/[locale]/equipe`, `/[locale]/avis`, `/[locale]/contact` as real pages
      (currently homepage anchors only). Same hub/spoke pattern as `/soins`.
- [ ] Custom 404 page.
- [ ] Privacy policy — the footer links to "Confidentialité" but it is not a link.

## ✅ Done

- Git initialised; baseline snapshot at `c28d94d`.
- `/[locale]/soins` hub + `/[locale]/soins/[slug]` pages for all 7 treatments × 3 locales.
- Homepage treatment cards link through to service pages (no orphans).
- Breadcrumbs + `BreadcrumbList` schema; `Service` schema with price per treatment.
- Sitemap 3 → 27 URLs with per-path hreflang alternates.
- `x-default` hreflang, Twitter card, skip-to-content link, 308 locale redirect.
- Long-form per-locale copy and session steps for every treatment.

## Post-launch

- [ ] Submit sitemap to Google Search Console.
- [ ] Claim/optimise the Google Business Profile per `marketing-assets/gbp-optimization-manifest.md`.
- [ ] Set a review-acquisition funnel live (QR card + 24 h WhatsApp follow-up), then wire
      real reviews back into the site and restore `aggregateRating`.
