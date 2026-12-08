# The Big Sek Group — Website

Corporate website for The Big Sek Group and its divisions, The Resilient Soul and Southbridge Consulting. Built by Techvaults.

- **Stack:** Next.js 16 (App Router, Cache Components), React 19, Tailwind CSS v4, lucide-react
- **Fonts:** Newsreader (display) and Manrope (text) via `next/font`
- **Design rationale and standards:** [`docs/TECHVAULTS-DESIGN-STANDARD.md`](docs/TECHVAULTS-DESIGN-STANDARD.md)

## Develop

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Content

All copy lives in `src/lib/site.ts` and is drawn from the client's corporate profile. Contact details are `null` until the client supplies them; the UI shows "To be confirmed" in their place.

Design tokens (colours, fluid type scale, easing) are in `src/app/globals.css`.

## Environment

| Variable | Purpose |
|---|---|
| `RESEND_API_KEY` + `ENQUIRY_TO_EMAIL` | Email each enquiry via [Resend](https://resend.com). `ENQUIRY_TO_EMAIL` accepts a comma-separated list. |
| `ENQUIRY_FROM_EMAIL` | Optional sender, e.g. `The Big Sek Group <enquiries@thebigsekgroup.com>`. Must be on a domain verified in Resend; the default `onboarding@resend.dev` only delivers to the Resend account owner. |
| `ENQUIRY_WEBHOOK_URL` | Optional. Enquiries are also POSTed here as JSON (Zapier, Make, Slack). |
| `SITE_URL` | Optional. Canonical URL for metadata. Falls back to `RAILWAY_PUBLIC_DOMAIN`. |

All enquiries are also written to the server log. If a delivery channel is configured but every channel fails, the visitor sees an error and can retry.

## Deploy (Railway)

Railway detects Next.js and runs `npm run build` then `npm start`. `next start` binds to Railway's `PORT` automatically.

## Brand

The "Rise" logo system (group + both divisions, SVG and PNG, standard and reverse) is in `public/brand/` and previewed at `/brand` (not indexed). The `Mark` component in `src/components/logo.tsx` renders the symbol inline. The rejected concepts are in `docs/brand/logo-concepts.png`.

To add the founder's portrait, import it in `src/lib/site.ts` and set `founderPortrait`.

## Images

Photography in `public/images` is from Unsplash (free licence) and stands in until commissioned photography is supplied.
