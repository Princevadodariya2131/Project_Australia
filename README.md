# AURELIA — Luxury Resort & Retreat

An editorial luxury hospitality website built as a commercial demonstration for resort, boutique hotel, and luxury accommodation clients.

> **Demo notice:** AURELIA is a fictional brand. The property, address, phone number, email address, guest stories, rates, and photography are illustrative. The site does not describe or sell a real hospitality business.

---

## What is included

| Page | Route | Purpose |
| --- | --- | --- |
| Home | `/` | Cinematic hero, brand introduction, suites, experiences, gallery, guest stories, booking CTA |
| Rooms & Suites | `/rooms` | Three detailed suite categories, rates, amenities, inclusions, per-room enquiries |
| Experiences | `/experiences` | Six editorial experience sections (wellness, dining, pool, nature, romance, celebrations) |
| Gallery | `/gallery` | 14-image filterable gallery with a keyboard-accessible lightbox |
| About | `/about` | Brand story, hospitality philosophy, design principles, property highlights |
| Contact | `/contact` | Contact details, WhatsApp, map placeholder, working general enquiry form |
| Booking Enquiry | `/booking` | Full validated enquiry form with room preselection and indicative stay estimate |
| Privacy / Terms | `/privacy`, `/terms` | Illustrative policy pages so footer links are never dead |
| Not found | automatic | On-brand 404 page |

Plus a floating WhatsApp button, newsletter form, sitemap, robots.txt, favicon, and page-specific SEO metadata.

## Stack

- **Next.js 16.4** (App Router, Cache Components enabled, Turbopack builds)
- **React 19** + **TypeScript** (strict)
- **Tailwind CSS 4** with design tokens in `src/app/globals.css`
- **Framer Motion** for restrained entrance and page transitions
- **lucide-react** for interface icons, custom inline SVG for social/WhatsApp marks
- **next/font** self-hosting Cormorant Garamond (display serif) and Jost (sans)
- **next/image** for responsive, AVIF/WebP image delivery

No database, CMS, paid UI kit, or analytics dependencies are required.

## Getting started

Prerequisites: **Node.js 20.9+** and npm.

```bash
npm install
cp .env.example .env.local   # optional for local demo
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The site runs without any environment variables. When no email provider is configured, enquiries are written to `.data/inquiries.jsonl` (git-ignored) and the UI explicitly says they were saved to the local demo inbox — it never claims an email was delivered.

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Production build (Turbopack) |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint (Next.js core web vitals + TypeScript rules) |
| `npm run typecheck` | `tsc --noEmit` strict type check |

## Environment variables

Copy `.env.example` to `.env.local`. Values prefixed `NEXT_PUBLIC_` are exposed to the browser; never put secrets there.

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical production URL used by metadata, sitemap, and robots. Defaults to `http://localhost:3000`. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Recommended | International number, **digits only**. The committed default `919876543210` is a placeholder and must be replaced. |
| `RESEND_API_KEY` | For email delivery | Resend API key. Server-side only. |
| `INQUIRY_EMAIL_TO` | For email delivery | Reservations inbox that receives enquiries. |
| `INQUIRY_EMAIL_FROM` | For email delivery | Verified sender, e.g. `AURELIA Website <website@yourdomain.com>`. |
| `INQUIRY_WEBHOOK_URL` | Alternative delivery | Automation endpoint (Formspree, Make, Zapier, internal CRM). Takes precedence over email when both are set. |

## How enquiries are delivered

`src/lib/inquiry-store.ts` chooses the first available provider:

1. **Webhook** — `INQUIRY_WEBHOOK_URL` receives the full JSON record plus `subject` and `text`. A non-2xx response is treated as a failure.
2. **Email** — Resend sends a formatted message to `INQUIRY_EMAIL_TO` with `reply_to` set to the guest. A non-2xx response is treated as a failure.
3. **Cloudflare D1** — on the deployed Freebuff Sites Worker, records are written to the `inquiries` table, which is created on first use. The live demo uses this mode.
4. **Local demo inbox** — appends a JSON line to `.data/inquiries.jsonl`. This is real persistence on a local/self-hosted machine, but **serverless filesystems are ephemeral**, so it is not a production delivery method.

Every response reports the mode that actually succeeded. If a configured provider fails, the API returns `502` with an honest message and no false success.

### Spam protection

- Hidden honeypot field (`company`)
- Minimum completion time (`elapsedMs >= 2000`)
- In-memory per-IP rate limiting (5 enquiries per 10 minutes)
- Server-side revalidation of every field

The rate limiter is per server instance. For production, add a durable limit at the edge (Vercel WAF, Upstash Ratelimit, or similar).

### Resend setup

1. Create a Resend account and verify your sending domain.
2. Add `RESEND_API_KEY`, `INQUIRY_EMAIL_TO`, and a `INQUIRY_EMAIL_FROM` on the verified domain to `.env.local`.
3. Restart the dev server and submit a test enquiry. The confirmation should read “sent to our reservations team”.

For permitted test sends before domain verification, Resend allows the `onboarding@resend.dev` sender to the account owner's address only.

## WhatsApp

The floating button, footer link, contact page, and booking CTA all build a `wa.me` URL from `NEXT_PUBLIC_WHATSAPP_NUMBER` with a prefilled message. Update the number in `.env.local` (digits only, including country code) and restart. The default number is fictional and must not be used for a live deployment.

## Content and imagery

- All photography in `public/images/` was **AI-generated for this demonstration**. Replace it with commissioned property photography before pitching a real resort.
- Room rates, inclusions, testimonials, contact details, and brand history are fictional. Demo disclosures appear in the footer, gallery, contact page, legal pages, and testimonial section.
- The email domain uses the reserved `.example` TLD so it cannot be mistaken for a live inbox.

## Project structure

```
src/
  app/
    layout.tsx              Root fonts, metadata, nav, footer, WhatsApp
    template.tsx            Subtle route transition
    page.tsx                Home
    rooms/page.tsx
    experiences/page.tsx
    gallery/page.tsx
    about/page.tsx
    contact/page.tsx
    booking/page.tsx
    privacy/page.tsx
    terms/page.tsx
    not-found.tsx
    globals.css             Design tokens, base styles, components layer
    icon.svg                Brand favicon
    sitemap.ts / robots.ts
    api/
      inquiries/route.ts    Booking enquiries
      contact/route.ts      General messages
      newsletter/route.ts   Newsletter sign-ups
  components/
    layout/                 navbar, mobile-menu, footer, legal-page
    sections/               hero, introduction, rooms, experiences,
                            gallery, testimonials, booking-cta, page-hero,
                            enquiry-band
    providers/              reduced-motion provider
    ui/                     button, section-heading, room-card,
                            experience-card, gallery-view, lightbox,
                            booking-form, contact-form, newsletter-form,
                            whatsapp-button, form-controls, logo, icons
  lib/
    config.ts               Brand, contact, navigation, WhatsApp config
    data.ts                 Rooms, experiences, gallery, testimonials
    validation.ts           Shared client/server validation
    inquiry-store.ts        Webhook / Resend / local delivery
    rate-limit.ts           In-memory form rate limiting
    metadata.ts             Page-level SEO + Open Graph helper
    utils.ts                Currency, dates, class helpers
public/images/              14 concept photographs
.env.example
```

## Design system

| Token | Value | Use |
| --- | --- | --- |
| `forest` | `#173D32` | Primary dark, section backgrounds |
| `forest-deep` | `#0E2A22` | Footer, overlays |
| `ivory` | `#F7F4ED` | Page and card surfaces |
| `champagne` | `#C6A66B` | Rules, eyebrows, accents |
| `sand` | `#E8E1D4` | Quiet contrast surfaces |
| `charcoal` | `#242824` | Body text |

Cormorant Garamond carries all display typography; Jost handles labels and body copy. Corners are intentionally square, spacing is generous, and animation is limited to slow reveals, image zooms, and a single hero ken-burns.

## QA report

Checks executed on **28 November 2026** against the local production/dev servers:

| Check | Result |
| --- | --- |
| `npm run typecheck` (`tsc --noEmit`) | Pass, 0 errors |
| `npm run lint` | Pass, 0 errors / 0 warnings |
| `npm run build` | Pass; 17 routes generated (static pages + dynamic API routes) |
| Route smoke test | `/`, `/rooms`, `/experiences`, `/gallery`, `/about`, `/contact`, `/booking`, `/privacy`, `/terms`, `/sitemap.xml`, `/robots.txt`, `/icon.svg` all `200` |
| Booking API — valid enquiry | `201`, reference issued, record persisted locally |
| Booking API — invalid fields/past dates | `422` with per-field errors |
| Booking API — honeypot | `400` rejected |
| Booking API — instant submission | `400` rejected by timing check |
| Contact API | `201`, persisted locally |
| Newsletter API | `422` invalid email / `201` valid |
| Booking form, browser | Preselected suite from `?room=`, required-field errors, focus moves to first invalid, departure-before-arrival error, successful submission with honest demo notice |
| Mobile menu, browser | Opens as modal, scroll locked, focus on Close, Escape closes and restores page |
| Gallery, browser | Filters work (Dining → 2 images), lightbox opens at `01 / 14`, arrow keys advance, Escape closes |
| Responsive overflow | No horizontal overflow at 360, 390, 768, 1024, or 1440 px; nav switches to hamburger below 1024 px; suite grid moves 1 → 2 → 3 columns |
| Nav geometry at 1024 px | No overlap between logo, links, and CTA |
| WhatsApp link | Correct `https://wa.me/919876543210?text=...` URL, digits stripped from env value |
| SEO | Page title/description/canonical/OG image present; sitemap and robots served |
| Browser console | No runtime errors; only dev/HMR info. The Next.js LCP hint on the hero was addressed with eager loading. |

**Not verified:** live Resend/webhook delivery (no credentials were provided), Safari/Firefox on physical devices, screen-reader passes, Lighthouse/Core Web Vitals field scores, and real payment/booking integration (out of scope — this is an enquiry form, not a booking engine).

## Live deployment (Freebuff Sites)

- **Production:** https://aurelia-luxury-resort-amp-retreat-uu5ra0.freebuff.site
- **Preview:** https://aurelia-luxury-resort-amp-retreat-uu5ra0-preview.freebuff.site
- **Runtime:** Cloudflare Workers through OpenNext (`@opennextjs/cloudflare`), built into `freebuff-sites-build/`.
- **Database:** D1 binding `DB`; enquiries are stored in the `inquiries` table as JSON payloads.

Free hosting allowances: 10,000 requests/day and 100,000/month, 100,000 database writes/month, and 100 MB of D1 storage. Requests beyond the allowance are rejected until the period resets.

The live deployment stores enquiries but sends no email notification. To enable email, add `RESEND_API_KEY` and `INQUIRY_EMAIL_TO` as Worker secrets and redeploy.

When rebuilding on Windows, stop `next dev` first: its local-bindings bridge holds `freebuff-sites-build/assets` and makes the preparation step fail with `EBUSY`.

## Deploying to Vercel

1. Push the repository to GitHub/GitLab/Bitbucket.
2. In Vercel, **Add New → Project** and import the repository. The Next.js preset is detected automatically; no build overrides are needed.
3. Add environment variables for Production (and Preview if desired):
   - `NEXT_PUBLIC_SITE_URL=https://your-domain.com`
   - `NEXT_PUBLIC_WHATSAPP_NUMBER=<digits-only number>`
   - `RESEND_API_KEY`, `INQUIRY_EMAIL_TO`, `INQUIRY_EMAIL_FROM` (recommended), or `INQUIRY_WEBHOOK_URL`
4. Deploy. Confirm the deployment URL loads and the booking form replies “sent to our reservations team”.
5. Point your domain at Vercel, then redeploy so canonical URLs and OG images use the final host.

**Important:** without an email or webhook provider, the local file fallback will not persist enquiries on Vercel. Configure Resend (or a webhook) before handling real guest data.

### Before going live with a real client

- Replace all demo copy, contact details, social links, legal pages, and testimonials.
- Replace AI concept imagery with commissioned photography.
- Set a verified sender domain and test deliverability.
- Add durable rate limiting and a privacy-reviewed enquiry retention policy.
- Re-test on real iOS/Android devices and with a screen reader.
- Wire the enquiry destination into the client's reservations workflow.

## License

Provided as a demonstration project. Photography and copy were generated for this concept and should be replaced for commercial use.
