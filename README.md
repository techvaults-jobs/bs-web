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
| `ENQUIRY_WEBHOOK_URL` | Optional. Contact-form submissions are POSTed here as JSON (Zapier, Make, Slack or an email service). Without it, enquiries are only written to the server log. |
| `SITE_URL` | Optional. Canonical URL for metadata. Falls back to `RAILWAY_PUBLIC_DOMAIN`. |

## Deploy (Railway)

Railway detects Next.js and runs `npm run build` then `npm start`. `next start` binds to Railway's `PORT` automatically.

## Images

Photography in `public/images` is from Unsplash (free licence) and stands in until commissioned photography is supplied.
