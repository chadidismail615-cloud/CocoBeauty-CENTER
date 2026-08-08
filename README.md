# Coco Beauty Bar

Marketing site for Coco Beauty Bar — a premium beauty salon in Gauthier/Maârif,
Casablanca. Trilingual (FR / EN / AR, with RTL), statically generated.

## Stack

| | |
|---|---|
| Framework | Next.js 14.2 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS 3.4 |
| Motion | Framer Motion 12 |
| Icons | lucide-react |
| AI | Anthropic SDK (Sara advisor) |
| Mail | Resend (contact form) |

## Getting started

```bash
npm install
cp .env.example .env.local   # all keys optional — see below
npm run dev
```

Open http://localhost:3000 — `/` redirects to `/fr`.

> **Do not run `npm run build` while `npm run dev` is running.** The build
> overwrites `.next` and corrupts the dev server's chunk cache, which makes every
> route return 500. If it happens: stop the server, `rm -rf .next`, restart.

## Environment

Every key is optional. Without them the site still builds and runs — the affected
feature degrades visibly rather than failing silently.

| Key | Unset behaviour |
|---|---|
| `ANTHROPIC_API_KEY` | Sara replies with a fallback pointing to WhatsApp/phone |
| `RESEND_API_KEY` + `CONTACT_FROM_EMAIL` | Contact form returns 503 and directs to WhatsApp. It never shows a fake success. |
| `CONTACT_TO_EMAIL` | Falls back to `BUSINESS.email` |

## Routes

```
/                          → 308 redirect to /{locale} (middleware)
/{locale}                  Home
/{locale}/soins            Treatments hub
/{locale}/soins/{slug}     One page per treatment (7)
/{locale}/confidentialite  Privacy notice (noindex)
/api/sara                  Sara chat
/api/contact               Contact form
```

`locale` ∈ `fr` | `en` | `ar`. 38 pages generated at build.

## Content lives in data, not components

Edit these rather than hunting through JSX:

| File | Contents |
|---|---|
| `src/lib/business.ts` | NAP, hours, socials, rating, price range |
| `src/data/treatments.ts` | The 7 treatments — names, prices, durations, long copy, session steps |
| `src/data/team.ts` | Practitioners |
| `src/data/reviewsData.ts` | Testimonials ⚠️ currently placeholders — see checklist |
| `src/i18n/dictionaries.ts` | All UI strings, per locale |

Adding a treatment to `treatments.ts` automatically creates its page, its sitemap
entry, its `Service` schema, and its slots in the hero rail and contact form.

## Architecture notes

- **`<html>` lives in `src/app/[locale]/layout.tsx`, not `src/app/layout.tsx`.**
  That is deliberate: `lang` and `dir` must be correct in server-rendered markup,
  which is impossible from a layout above the locale segment.
- **`SilkBackdrop.tsx` is pure CSS.** A video convincing enough to read as silk
  costs 1–3 MB on the LCP path; this is ~0 bytes and cannot 404.
- **Gold is split by purpose.** `bronze` is decorative only (hairlines, stars).
  Anything rendering as text uses `bronze-text` (#8A7043, 4.39:1) — the brighter
  #C5A059 failed WCAG AA on small uppercase labels.
- **Form validation is shared.** `src/lib/contactSchema.ts` runs on both client
  and server; the client copy is a courtesy, the server is the gate.

## Before deploying

See [`LAUNCH_CHECKLIST.md`](./LAUNCH_CHECKLIST.md). Two content blockers remain:
placeholder testimonials, and remaining stock photography.
