# Taanka — टाँका

Website for **Taanka**, the independent atelier of designer Shilpa (Instagram [@curatorshilpa](https://www.instagram.com/curatorshilpa/)). Every outfit is imagined, cut, stitched and finished by her.

Built with Next.js 15 (App Router, static generation), React 19, Motion and Tailwind CSS v4.

## Run

```bash
npm install
cp .env.example .env.local
npm run dev
npm run build && npm start
```

## Configure

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical domain used for SEO, sitemap and OG tags |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp number with country code, e.g. `919876543210`. Without it, enquiries open WhatsApp's contact picker |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Shown on contact page and footer when set |
| `NEXT_PUBLIC_CITY` | Studio city for the contact page and structured data |
| `ENQUIRY_WEBHOOK_URL` | Optional. Every enquiry is also POSTed here as JSON (Google Apps Script, Zapier, Make, Slack, Formspree…) |

Brand name, tagline, Instagram handle and hours live in `src/config/site.ts`.

## Managing the portfolio

1. Drop the photo into `src/assets/work/` (JPG, around 1600px on the long edge is plenty — Next.js generates AVIF/WebP and blur placeholders).
2. Import it at the top of `src/content/designs.ts`.
3. Add an entry to `designs` — name, meaning, categories, summary, story, details, palette and shots. Set `featured: true` to show it in the homepage lookbook.

Pages, collection counts, sitemap and structured data update automatically.

## Customer stories

`src/content/testimonials.ts` starts empty on purpose: only add real words from real customers. Visitors can send their story through the form on `/stories`; it arrives on WhatsApp with their permission line.

## Structure

```
src/
  app/            routes: /, /portfolio, /portfolio/[slug], /collections, /collections/[slug],
                  /custom, /process, /about, /stories, /contact, /api/enquiry,
                  sitemap, robots, manifest, opengraph-image
  components/     Header, Footer, Hero, Lookbook, CollectionIndex, PortfolioExplorer,
                  Gallery, CustomStudio, EnquiryForm, Testimonials, ProcessTape, …
  content/        designs, collections, process steps, testimonials
  config/site.ts  brand + contact settings
  lib/            WhatsApp message builders, SEO helpers
  assets/work/    photographs of her actual pieces
public/media/     atelier process clip
```

## How enquiries work

Forms validate on the client, send a copy to `/api/enquiry` (rate-limited, optionally forwarded to `ENQUIRY_WEBHOOK_URL`), then open WhatsApp with a formatted message. Nothing is sent until the customer presses send. Inspiration images picked in the Custom Studio are previewed locally and attached in the WhatsApp chat.
