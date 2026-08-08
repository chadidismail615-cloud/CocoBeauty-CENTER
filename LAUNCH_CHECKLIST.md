# Coco Beauty Bar — Pre-Launch Checklist

Status as of 2026-08-08. Build clean (38 pages), typecheck + lint clean.
Ready to deploy behind the two content blockers below.

## 🔴 Blockers — must be resolved before the site is promoted

- [ ] **Replace placeholder testimonials.** `src/data/reviewsData.ts` contains invented
      quotes attributed to named people. The false "Google" attribution has been removed
      from the UI and the copy no longer claims they are real reviews, but they still read
      as customer quotes. Either collect real permissioned reviews or pull them live from
      the Google Business Profile via the Places API.
- [ ] **Re-enable `aggregateRating` only with real data.** Removed from
      `src/components/JsonLd.tsx`. Emitting unverifiable ratings risks a Google manual action.
- [ ] **Verify the hero rating badge.** The hero shows "4.9 (150+ avis Google)" from
      `BUSINESS.rating` in `src/lib/business.ts`. Confirmed as real when the design was
      briefed, but check it against the live Google Business Profile before promoting the
      site, and keep it roughly current afterwards.
- [ ] **Replace all stock imagery.** Remaining Unsplash URLs are in
      `BeforeAfterReveal.tsx` and `TeamSection.tsx`. The hero no longer uses any imagery.
      Self-host real salon photography as WebP. See
      `marketing-assets/gbp-optimization-manifest.md` §3 for the shoot spec and naming.

## 🟠 Configure before the form is useful

- [ ] **Set `RESEND_API_KEY` + `CONTACT_FROM_EMAIL`** in Vercel, or the contact form
      returns 503 and sends visitors to WhatsApp. It deliberately never shows a fake
      success — a silent "message sent" would lose real enquiries. See `.env.example`.
- [ ] **Set `ANTHROPIC_API_KEY`** or Sara replies with a scripted fallback.
- [ ] The contact rate limiter is in-memory and per-instance, so it resets on redeploy
      and does not coordinate across regions. Fine for launch volume; move to Vercel KV
      or Upstash if the form attracts real spam.

## 🟡 Legal — needs a human decision

- [ ] **Have the privacy notice reviewed.** `/[locale]/confidentialite` is written to be
      accurate to what the code actually does (contact form, Sara, embedded Google map),
      but it was not written by a lawyer. Morocco's Law 09-08 requires CNDP declaration
      for personal-data processing — confirm the salon's registration status.
- [ ] Decide whether a cookie/consent banner is required. The site sets no analytics or
      advertising cookies today, but the embedded Google map does load third-party
      resources from Google.

## 🟠 High value, not blocking

- [ ] Name the team members. `src/data/team.ts` lists roles only; named, credentialed
      practitioners are a strong trust/E-E-A-T signal for a beauty business.
- [ ] Add `public/videos/silk-loop.mp4` if you want real video behind the hero — see
      `public/videos/README.md`. The CSS silk backdrop currently fills that role at
      zero bytes, which is better for LCP; this is optional, not a gap.
- [ ] Add `/[locale]/equipe` and `/[locale]/avis` as real pages (homepage anchors today).
      Same hub/spoke pattern as `/soins`.
- [ ] Measure LCP with PageSpeed Insights once deployed.

## ✅ Done

**Structure & SEO**
- `/[locale]/soins` hub + `/[locale]/soins/[slug]` for all 7 treatments × 3 locales.
- Homepage cards link through to service pages (no orphans).
- Breadcrumbs + `BreadcrumbList` schema; `Service` schema with price per treatment.
- Sitemap 3 → 27 indexable URLs with per-path hreflang alternates; noindex pages excluded.
- `x-default` hreflang, Twitter card, skip-to-content link, 308 locale redirect.
- **`lang`/`dir` now correct in server-rendered HTML.** `<html>` moved into
  `[locale]/layout.tsx`; previously every locale shipped `lang="fr"` with no `dir`, and
  was only patched client-side after hydration — so crawlers and screen readers saw
  French markup on the Arabic pages.
- OG image generated per locale via `opengraph-image.tsx` (edge runtime — the node build
  of `@vercel/og` crashes at prerender on Windows). Replaces the `/og.jpg` that was
  referenced everywhere but never existed.
- Custom 404, privacy notice, footer privacy link now a real link.

**Contact form**
- `/api/contact` with shared client+server validation, honeypot, per-IP rate limiting,
  and an honest 503 when no mail transport is configured.
- Inline field errors, `aria-invalid`, focus moved to the first invalid field,
  success/error/sending states, WhatsApp + phone fallbacks on failure.

**Cleanup**
- Deleted 7 superseded components and 2 dead API routes.
- Dropped `three`, `@react-three/fiber`, `@react-three/drei`, `@types/three`,
  `canvas-confetti`, `@types/canvas-confetti` — all unused after the rebuild.
- Stats strip renders real figures in SSR HTML instead of `0`.

**Design**
- Gold split into decorative `bronze` vs `bronze-text` (#8A7043, 4.39:1). The previous
  #C5A059 was 2.30:1 and failed WCAG AA on the small uppercase labels it was used for.
- Blush headline accent at `#B08585` (3.00:1, meets AA for large text). `blush-light`
  (#CFA9A9, 1.98:1) is available but below AA.

## Post-launch

- [ ] Submit sitemap to Google Search Console.
- [ ] Claim/optimise the Google Business Profile per `marketing-assets/gbp-optimization-manifest.md`.
- [ ] Set a review-acquisition funnel live (QR card + 24 h WhatsApp follow-up), then wire
      real reviews back into the site and restore `aggregateRating`.
