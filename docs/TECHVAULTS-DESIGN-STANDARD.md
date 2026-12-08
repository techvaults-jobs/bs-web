# Techvaults Website Design Standard
### Applied to: The Big Sek Group (December 2026)

> **Research. Rethink. Remake.** Each client site should look like the client, and every one of them should show the same Techvaults discipline.

---

## Current implementation: client-selected template (Lycka "Trendy" Home 02)

The client asked for the site to follow [Lycka Trendy, Home 02](https://lycka.bold-themes.com/trendy/home/home-02/) (Bold Themes, ThemeForest), adapted to their brand. **This supersedes Direction B** (section 6) for typography, layout and components. The standards in section 3 (accessibility, motion rules, performance, no invented facts) still apply.

**How the template was studied:** it was rendered in Chrome at 1440px and 390px; fonts, sizes, colours and button metrics were read from computed styles; the Remix Icon glyphs were identified by matching renders against the template.

| Template | Our implementation |
|---|---|
| Castoro 400 headings (hero 85px, section 56px), one italic accent word with an orange brush underline | Castoro 400, same scale; accent word italic with a **gold** brush underline that draws in on reveal (`Underline`) |
| Plus Jakarta Sans 16/28 body | Same |
| Remix Icon (`ri-service-line`, `ri-sun-line`, `ri-calendar-line`, `ri-login-circle-line` "Read More" arrow) | Identical icons via `@remixicon/react` |
| Charcoal #2B2C2E · teal #005F59 · orange #FF9245 · grey #F1F1F1 | **Big Sek deck palette** (client-confirmed): navy #181F30 is the main colour (buttons, top bar, dark cards, footer); gold #B99760 is the accent (underlines, checks, the "Book a Session" hero card and booking pill); ivory/sand surfaces; lavender (#6B5482 band) for The Resilient Soul; teal (#3B6364 band, #4C7B7C accents) for Southbridge. Light gold #F0E2C6 is used for small text on dark bands. All text pairs pass AA |
| Pill buttons, 14px, about 53px tall, circled arrow | `Button` variants `default` (teal), `gold`, `light`, `ghost`, `outline` |
| Teal top bar; transparent header over the hero; white sticky header after scroll | `Header`: top bar, transparent bar (`inert` once scrolled), solid bar slides in; one shared mobile Sheet |
| Hero photo slider + three cards (Psychotherapy, Counselling, Book a Session) | `Hero`: crossfade slider with pause and slide controls; the three cards with **titles and icons only** (client request); **full-width quick-booking form** (name, phone, email, session type) posting to `/api/booking` |
| Torn brush-stroke section edges (theme PNGs) | `TornEdge`: **original** SVG generated from a seeded PRNG (no theme assets) |
| Services masonry · teal feature band · therapy process · grey feature · photo "Get Matched" form · testimonials · newsletter · teal footer | `ServicesShowcase` · `DivisionFeature` (teal, Resilient Soul) · `ProcessSection` · `DivisionFeature` (sand, Southbridge) · `CtaBand` with glass `ContactForm` · `ValuesCarousel` (values, since **no testimonials exist yet**) · `LeadershipSection` · `Footer` |
| Line-art illustrations (theme artwork) | Photos of Nigerian people in circular frames with an original hand-drawn `Scribble` |

**Licensing:** the template's layout and visual language were recreated in our own Next.js code. No theme code, illustrations, images, brush PNGs or copy were copied. Fonts (OFL) and Remix Icon (Apache 2.0) are open-licence. If the client wants the actual WordPress theme, it must be purchased on ThemeForest.

**Imagery:** Nigerian subjects (Lagos, Jos, Enugu) from Unsplash under the free licence; Unsplash+ (paid) images were excluded. See `docs/image-credits.md`.

**Measured (Lighthouse mobile, throttled, local build):** accessibility, best practices and SEO all 100; performance 87–92; CLS 0; LCP 3.3–3.9s, dominated by the full-bleed photo hero and the web-font headline under simulated slow 4G. Animating the LCP headline was removed: the first hero headline paints immediately and later slides animate. Switching Castoro to `display: optional` gained only about 3 points on one page and risked visitors never seeing the brand font, so `swap` was kept.

## 0. Research scope: what was inspected and what was not

| Source | How it was inspected | Limits |
|---|---|---|
| interstatesecurities.com | Live HTML + inline CSS fetched; headings, nav, colours, fonts extracted | No visual or mobile inspection |
| remiandlara.org | Same | Same |
| sahcoplc.com | Same | Same; homepage exposes few semantic headings |
| sifaxgroup.com | Same | Same |
| honbarakah.vercel.app | Live HTML + compiled CSS bundle (design tokens, fonts, easing) | No visual or mobile inspection |
| techvaults.com | Homepage HTML only | `/projects/` and `/portfolio/` were **not** inspected |
| ThemeForest | Search results only (therapy/counselling and corporate/holding categories) | Individual theme demos, code quality and licences **not** reviewed |
| Big Sek corporate profile (.pptx) | Full text, brand colours and fonts extracted from slide XML | Slides were not rendered visually; the deck thumbnail is blank |

The five client sites were audited from source, not from rendered screenshots. Findings about responsive behaviour on those sites are therefore not claimed.

---

## 1. Reference audit summary

| Site | Stack | Type | Palette | Structure highlights |
|---|---|---|---|---|
| Interstate Securities | WordPress + Elementor | Cabin, Roboto, Poppins, Glacial Indifference | Deep red `#900000`, navy `#181B31` | Promise-led hero → services → mission/vision → testimonials → consultation CTA → "Group Companies" footer |
| Remi & Lara Foundation | WordPress + Elementor | Spartan, Inter, Roboto | Red `#BC0004` on white | Legacy statement → focus areas → causes → stories → team; 105 sections, so very long |
| SAHCO Plc | WordPress (STM theme) | Montserrat, Titillium Web, Open Sans | Orange `#DF7024`, charcoal `#292929` | Services, certifications, press releases |
| SIFAX Group | WordPress + Elementor | Poppins, Montserrat, Roboto | Orange `#E17226`, charcoal `#232323` | Conglomerate: businesses grid, "3 decades" stat, chairman, sustainability, events and media |
| Hon. Barakah (newest) | **Next.js + Tailwind v4 + shadcn tokens** | **IBM Plex Serif + Red Hat Display** | Deep green `#095C34`, gold `#EAB444`, warm ivory `#F8F7F2` | Editorial statements ("Not promises. Results."), mega-menu with descriptions, priorities, timeline, news, CTA |

---

## 2. Techvaults design DNA

### A. Established patterns (recur across our work)
1. **A dark anchor colour plus one confident brand accent.** Navy or charcoal paired with red, orange, green or gold.
2. **Statement-led heroes.** One big promise line and a clear primary CTA.
3. **A corporate narrative order:** promise → about → services or businesses → mission and vision → proof (stats, news, testimonials) → consultation CTA → rich footer.
4. **Mission and vision as a standalone pair.**
5. **Group or portfolio awareness.** Group companies appear in footers or grids (Interstate, SIFAX).
6. **A closing conversion band** ("Request a free consultation", "Begin your investment journey").
7. **A multi-column footer** with explore links, companies and contact details.

### B. Strong practices to make standard (strongest in honbarakah)
1. Next.js + Tailwind with **design tokens** instead of page-builder styling.
2. **A serif display face with a humanist sans for text.** The pairing reads as editorial and premium.
3. **Warm off-white surfaces** (ivory or sand) rather than pure white.
4. **Mega-menus with one-line descriptions** for multi-business clients.
5. **Short, declarative section titles** that carry meaning on their own.
6. A single easing curve, `cubic-bezier(.22,1,.36,1)`, used everywhere.

### C. Patterns not to carry forward
- **Font sprawl.** The WordPress builds load 4–9 families, including every weight from 100 to 900. Rule: a maximum of 2 families and only the weights actually used.
- **Template residue.** Interstate still shows placeholder blog titles ("How design teams level up", accounting quotes), and Remi & Lara shows ₦30k/₦100k placeholders repeated six times. Rule: no section ships with demo content.
- **Duplicated sections.** SIFAX repeats "Our Services" and "3 Decades"; Remi & Lara has 105 `<section>`s. Rule: every section must have one clear purpose.
- **Shouting headings.** All-caps H2s ("OUR SERVICES", "EVENTS UPDATE") reduce readability. Rule: sentence case, with uppercase reserved for small eyebrows.
- **Page-builder weight.** Elementor markup is 400–540 KB of HTML. Rule: static or pre-rendered pages and optimised images.

### D. Client-specific choices (do not impose on other clients)
- SIFAX and SAHCO orange, Interstate and Remi & Lara red, and Barakah green are each client's own brand equity.
- Campaign devices (ward maps, election countdowns) belong to political clients only.
- Donation progress bars belong to foundations only.

---

## 3. The standard

### Typography
- **Families:** at most 2, a display face and a text face, chosen by industry and personality. Load them with `next/font` (self-hosted, `display: swap`).
- **Big Sek choice (current):** **Castoro** (display) with **Plus Jakarta Sans** (text), per the client-selected template. The original choice of Newsreader + Manrope was superseded.
- **Fluid scale** (clamp, 360 → 1440px):

| Token | Size (mobile → desktop) | Line height | Use |
|---|---|---|---|
| `display` | 44 → 92px | 1.02 | Home and division hero H1 |
| `h1` | 40 → 72px | 1.05 | Interior page H1 |
| `h2` | 32 → 52px | 1.10 | Section titles |
| `h3` | 22 → 30px | 1.25 | Card titles, values |
| `h4` | 17 → 20px (sans, semibold) | 1.40 | Sub-heads, steps |
| `lead` | 18 → 21px | 1.60 | Intros |
| `body` | 16 → 17px | 1.70 | Paragraphs |
| `eyebrow` | 12px, uppercase, 0.16em tracking | 1.40 | Section labels |

- Serif headings at weight 400; the italic serif is reserved for one emphasised word per heading.
- Text width capped at about 65–75 characters (`max-w-xl` to `max-w-3xl`).
- `text-wrap: balance` on headings and `pretty` on paragraphs.

### Colour
- Derive the palette from the **client's own assets**, never from Techvaults' brand.
- Each palette defines an anchor (ink), surfaces (ivory, sand, white), a line colour, a muted text colour, one accent, and, for groups, one tint per sub-brand.
- Every text pairing is checked against **WCAG AA (4.5:1)**. Big Sek's results:

| Pair | Ratio |
|---|---|
| Ink `#181F30` on Ivory `#FAF8F4` | 15.5 |
| Muted `#5B606C` on Ivory | 5.94 |
| Gold-ink `#7D6234` on Ivory | 5.40 |
| Soul-ink `#6B5482` on Ivory | 6.16 |
| South-ink `#3B6364` on Ivory | 6.28 |
| Gold `#B99760` on Ink | 5.99 |

- The decorative brand colours (gold `#B99760`, lavender `#A98EC1`, teal `#4C7B7C`) appear as text only on navy. On light surfaces they are used for fills, rules and dots.
- **Dark sections** (ink background) are used no more than twice per page, to set rhythm (philosophy, values, CTA).

### Spacing and layout
- **8-point system.** Section padding is 72 / 96 / 128px (mobile / tablet / desktop) through the `section-y` utility.
- **Container:** max 1280px; gutters of 20 / 32 / 40px.
- **Grid:** 12 columns on desktop. The editorial default is a 7/5 or 5/7 split, with the label column left and content right.
- **Breakpoints:** Tailwind defaults (`sm` 640, `md` 768, `lg` 1024, `xl` 1280). Layouts change at `lg`, not just shrink.
- **Image ratios:** 4:5 for portrait heroes, 4:3 or 16:10 for cards, 1:1 for feature images. Corner radii are 24–32px on media and 16–24px on cards.

### Components (built in `src/components`)
| Component | Rules |
|---|---|
| Header | Sticky; blurs on scroll; desktop mega-menu with descriptions; full-screen mobile sheet; skip link; Escape and outside-click close |
| Button | Pill, at least 48px tall; primary (ink), secondary (outline), light, ghost; arrow nudges on hover |
| TextLink | Underlined, offset 6px, ↗ icon; colour follows the division tone |
| Eyebrow | 32px rule plus uppercase label; colour follows the tone |
| DivisionCard | Image, sector eyebrow, serif title, focus-area chips, CTA; the whole card is one link |
| Process | Numbered steps (italic serif numerals) in a hairline grid |
| CTA band | Ink panel with soft radial glows and one routed enquiry per division |
| Contact form | Labelled fields, inline errors with `aria-invalid` and `aria-describedby`, focus moves to the first error, honeypot, success state |
| Footer | Ink-950; brand statement, three link columns, contact details shown as "To be confirmed" until supplied |
| GroupStructure | Parent → divisions diagram (after deck slide 3); horizontal connectors on desktop, vertical stack on mobile |
| Faq | Native `<details>`/`<summary>` accordion: keyboard and screen-reader support with no JS; first item open; answers use only facts from the deck |
| Safety note | The wellness division carries a "not an emergency service" note on its page and on the contact page |
| Brand assets | `icon.svg` monogram, generated Apple touch icon, generated 1200×630 social-share image in the brand fonts |

### Interaction and motion
- **Duration:** 300ms for UI state and 700–800ms for reveals. **Easing:** `cubic-bezier(.22,1,.36,1)` only.
- **Reveal:** fade plus 24px rise, once per element. Content is hidden **only after JS confirms it is running** (a `.js` class on `<html>`), so pages never render blank. **Hero content is never animated**: an above-the-fold fade delayed LCP by about 3s in testing.
- **Reduced motion:** reveals and transitions are disabled and content shows immediately.
- **Focus:** a 2px gold outline with a 3px offset on every interactive element.

### Accessibility (WCAG 2.2 AA)
Semantic landmarks, a skip link, one H1 per page, logical heading order, AA contrast, touch targets of at least 44px, `aria-expanded` and `aria-controls` on menus, visible focus, labelled form controls, and alt text describing each image's content. Decorative elements carry `aria-hidden`.

### Performance
All pages are prerendered as static HTML. Images use `next/image` with responsive `sizes` and blur placeholders. Hero images use `preload` + `fetchPriority="high"` (`priority` is deprecated in Next 16). Source JPEGs are capped at 1600px. Fonts are self-hosted and **pinned to the weights in use**: pinning Newsreader to 400 cut font payload from 144KB to 71KB. No animation library (CSS plus IntersectionObserver). Also shipped: `sitemap.xml`, `robots.txt`, and Organization JSON-LD listing both divisions.

**Lighthouse (mobile, throttled), local production build, after the component and motion system:**

| Page | Perf | A11y | Best practices | SEO | LCP | CLS |
|---|---|---|---|---|---|---|
| Home | 91 | 100 | 100 | 100 | 3.5s | 0 |
| About | 96 | 100 | 100 | 100 | 2.8s | 0 |
| The Resilient Soul | 92 | 100 | 100 | 100 | 3.4s | 0 |
| Contact | 90 | 100 | 100 | 100 | 3.4s | 0 |
| Privacy | 98 | 100 | 100 | 100 | 2.5s | 0 |

The interactive layer (Radix, Lenis, form library) costs about 3–5 performance points versus the static first build. That trade was accepted for accessible components and richer motion. Toasts load only on Contact.

---

### Component system: shadcn/ui on Radix, restyled to the brand
Every interactive primitive comes from **shadcn/ui** (Radix base) and is restyled with the client's tokens. This is the standard for future Techvaults builds.
- **Token mapping:** shadcn's semantic variables (`--primary`, `--ring`, `--input`, `--border`…) point at the client palette in `globals.css`, so primitives inherit the brand without per-component overrides.
- **Buttons** (`ui/button.tsx`): pill shape; variants `default · outline · light · ghost · gold · link`; sizes `sm 40 · default 48 · lg 56 · icon 44`; arrow icons nudge on hover; a 4px gold focus ring.
- **Fields** (`ui/input.tsx` exports the shared `fieldStyles`): 52px height, 12px radius, white surface, a hover border, an ink border with a gold glow on focus, a red border and tint when invalid. Input, Textarea and SelectTrigger share this one definition.
- **Forms:** react-hook-form with a zod schema shared by the client and the API route (`lib/enquiry.ts`). Fields validate on blur, errors appear inline (`aria-invalid` + `aria-describedby`), focus moves to the first error, there is a character counter and a required consent checkbox, and success shows both an inline panel and a toast.
- **Navigation:** Radix NavigationMenu (desktop, keyboard-navigable) and Sheet (mobile, focus-trapped, closes on Escape or on link tap).
- **Disclosure:** Radix Accordion with animated height and a plus icon that rotates into a close icon.
- **Class merging:** `lib/utils.ts` configures `cn` with the custom type scale. Without this, `text-h2` is treated as a colour and silently dropped next to `text-ink`.

### Motion system
| Effect | Where | How |
|---|---|---|
| Hero entrance (masked line rise, staggered fades, image settle) | Every hero | CSS keyframes on load. The LCP image is only transformed, never hidden |
| Word-by-word heading reveal | Section titles, quotes, statements | `SplitText` + IntersectionObserver |
| Staggered reveals | Card grids, lists, steps, values | `Stagger` passes `--i` to each child; no wrapper elements |
| Image wipe | Feature images | `Reveal variant="wipe"` (clip-path) |
| Parallax | Hero and feature images | CSS scroll-driven animation (`animation-timeline: view()`) |
| Progress line | "How we work" | CSS view timeline on the steps grid |
| Values marquee | Home | CSS loop; pauses on hover; edges faded with a mask |
| Hide-on-scroll header, link underline draw | Global | CSS transitions |
| Page cross-fade + card → hero photo morph | Navigation | React `<ViewTransition>` (native View Transitions API) |
| Smooth wheel scrolling | Global | Lenis; disabled for reduced motion; stops while the menu is open |

**Rules:** content is never hidden without JS, and `prefers-reduced-motion` turns everything off. The LCP element is never faded or delayed. Use transforms, opacity and clip-path only, so no layout shift is possible (CLS stays 0). Prefer CSS over JS animation libraries: replacing Motion with CSS scroll-driven animations removed a dependency at no visual cost.

## 4. Theme and inspiration shortlist

| Reference | What we took | What we left |
|---|---|---|
| Therapy/counselling templates (e.g. *Healingy* Next.js, *Psylo*, found via ThemeForest search) | Calm tinted surfaces, compassionate imagery, a "first step" CTA, numbered service areas | Stock pastel overload, booking widgets, testimonial carousels with no real testimonials |
| Corporate holding-group templates (e.g. *BLO*, *Sitecore*, Nicepage holding layouts) | Parent-and-subsidiary architecture, division cards, values and governance sections | Investor-relations and news modules (no content exists yet) |
| honbarakah.vercel.app (our own work) | Serif + sans pairing, ivory surfaces, mega-menu with descriptions, easing curve, token architecture | Campaign green and gold, political devices |

Note: theme licences and code quality were not reviewed. We extracted patterns, not code.

---

## 5. The Big Sek Group: brand and business analysis

- **Business:** a parent group (founder and owner: Babatola Sekinat Moromoke) with two divisions:
  - **The Resilient Soul:** behavioural health and psychological wellness, for individuals and couples.
  - **Southbridge Consulting:** executive consulting and strategic advisory. The deck lists its services as *proposed*, and the site labels them that way.
- **Architecture decision:** a **corporate group architecture** with a strong parent identity and one dedicated page per division. Each division has its own tonal colour (lavender for Soul, teal for Southbridge) inside a shared navy, gold and ivory system.
- **Personality:** calm, trustworthy, discreet, professional, warm. Confidentiality is a core value and recurs throughout the UI.
- **Conversion goals:** routed enquiries (personal support vs business need vs general). Division CTAs deep-link with `?enquiry=` to preselect the form.
- **Brand assets in the deck:** navy `#181F30`, lavender `#A98EC1`, gold `#B99760`, ivory `#FAF8F4`, teal `#4C7B7C`, lilac `#E6E1E9`, grey `#70707A`; Aptos typeface.

### Missing information (needed from the client)
- [ ] Client sign-off on the redrawn logo (and a vector original from their designer, if one exists)
- [ ] Founder portrait (a styled monogram panel is in use; no stock photo stands in for her)
- [ ] Official email, telephone, social handles, domain
- [ ] Office location(s) and whether either division operates internationally today
- [ ] Credentials or licensing for The Resilient Soul's clinicians (important for trust and for regulatory wording)
- [ ] Whether Southbridge's "proposed" services are now live
- [ ] Testimonials, case studies or partner logos (none are invented; the template's testimonial slot shows core values until real reviews arrive)
- [ ] An enquiry inbox (set `RESEND_API_KEY` + `ENQUIRY_TO_EMAIL`, or `ENQUIRY_WEBHOOK_URL`)
- [ ] Legal review of the privacy notice for the client's jurisdiction
- [ ] Local emergency or crisis-line numbers to add to the safety note (a privacy notice and a generic safety note are already in place)

---

## 6. Three design directions

| | **A: Corporate Elegance** | **B: Modern Editorial** ✅ | **C: Premium Industry Experience** |
|---|---|---|---|
| Rationale | Quiet, institutional, timeless; reads like a private bank | Large serif typography, generous whitespace and warm photography; reads like a considered publication | Two near-separate microsites with heavy sector storytelling |
| Type | Manrope only, tight tracking | Newsreader display + Manrope text | Division-specific display faces |
| Colour | Navy and white, gold hairlines | Ivory base, navy anchors, gold accent, lavender and teal division tints | Full lavender world vs full teal world |
| Hero | Centred headline over a navy band | Split: oversized serif statement + tall portrait + floating "two brands" card | Full-bleed video or image per division |
| Navigation | Flat links | Mega-menu with division descriptions | Division switcher in the header |
| Risk | Can feel cold for a wellness brand | Needs real photography over time | Weakens the parent brand and doubles the content needed |

**Recommendation: B, Modern Editorial.** It is the only direction that holds both divisions at once: warm enough for therapy and composed enough for executive advisory. It also continues the strongest current Techvaults work (honbarakah) without copying its identity, and it works with the content the client actually has today.

---

## 6b. Logo: the client's BS monogram

- **Source:** the client supplied their logo, a high-contrast Didone "B" and "S" with the S dropped and overlapping, and "THE BIG SEK GROUP" running through a band cut out of both letters. The original is in `docs/brand/client-original-logo.jpg`.
- **Redraw:** rebuilt as outlined vector artwork from **Bodoni Moda**, the closest open-licence match (monogram at display size, weight 500; tagline at text size, weight 400). It was matched against the original by measurement, and the band cut-out is reproduced with an SVG mask. The original's soft drop shadow was left out so the logo stays crisp at every size and in print.
- **Variants:**
  - Primary stacked logo (standard, reverse, gold), used in the footer and social image.
  - **Horizontal lockup** (monogram plus one-line wordmark), used in the header. In a 48px header the stacked logo's tagline would be about 5px tall, so the header needs its own version.
  - **Monogram**, used for the favicon and app icon.
- **Colour:** monochrome (Ink on light, Ivory on dark), with a gold accent version. The site palette is unchanged.
- **Divisions:** the client has no sub-brand logos, so the divisions are identified by their tone colours (lavender and teal) rather than invented marks.
- **Archive:** Techvaults' earlier "Rise" concept is kept in `docs/brand/rise-concept/` for reference only.

## 7. Sitemap

```
/                         Home — hero, group overview, divisions, philosophy, approach, leadership + audience, CTA
/about                    Overview, founder, vision & mission, values, commitment, CTA
/the-resilient-soul       Division hero, focus areas, services, philosophy, approach, CTA + sibling
/southbridge-consulting   Same template, teal tone, "proposed service areas"
/contact                  Routed enquiry form, direct contact, divisions, confidentiality note
/privacy                  Privacy notice reflecting actual data handling (review before launch)
/brand                    Logo system, colours, type, downloads (noindex)
/api/enquiry              POST endpoint (forwards to ENQUIRY_WEBHOOK_URL if set)
```

---

## 8. Quality review checklist

- [x] Visual hierarchy: one display or H1 per page; sections alternate ivory, sand and ink for rhythm
- [x] Brand fit: palette taken from the client's deck; division tones from the same deck
- [x] Type scale fluid at every width; at most 2 families
- [x] Contrast: all text pairs ≥ 4.5:1 (table above)
- [x] No horizontal overflow at 390 / 834 / 1440px (measured with Playwright)
- [x] Mobile menu, mega-menu, enquiry preselect, validation, focus management and submission tested
- [x] Reduced motion honoured; no blank pages without JS
- [x] Lint and type-check clean; all pages statically prerendered
- [x] No invented facts: placeholders shown as "To be confirmed"
- [x] Lighthouse accessibility 100 on all pages; performance 94–98
- [x] Mobile menu fixed: `backdrop-filter` on the sticky header had collapsed the fixed-position menu (it creates a containing block). Rule: never blur a parent of a fixed overlay
- [ ] Replace stock imagery with commissioned photography when available
- [ ] Add analytics and a privacy policy before launch
