# Geo Food Products website

Next.js (App Router), TypeScript, Tailwind CSS, GSAP, Lenis and React Three Fiber.

## Setup
```bash
npm install
cp .env.example .env.local
npm run dev      # http://localhost:3000
npm run build && npm start
```
Company facts and page copy live in `src/content/site.ts`; products live in `src/content/products.ts`.

## Environment variables
| Name | Purpose |
|---|---|
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Digits only, with country code |
| `ENQUIRY_WEBHOOK_URL` | Receives each enquiry as JSON (n8n, Google Sheets, CRM). Without it, visitors are asked to send the enquiry on WhatsApp |
| `NEXT_PUBLIC_SITE_URL` | Canonical URLs, sitemap and social images |
| `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_META_PIXEL_ID` | Optional analytics |

`NEXT_PUBLIC_` values are fixed at build time, so rebuild after changing them.

## Product photos
**The packs shown now are illustrations.** The old site's server answered 403 to every image download, so the real photos are not in this project.

1. Put the original files in `assets/raw/` with these names: `mangobot1.png`, `mangobot2.png`, `mangobot3.png`, `appbot1.png`, `passionbot.png`. Optional: `midslider.jpg`, `Guava-PNG-Pic.png`, `pas_splash.png`.
2. Run `npm run assets`, then rebuild. Photos replace the illustrations everywhere, and the "Illustration" note disappears.

To use a new file name, change `image` in `src/content/products.ts`. Use cut-outs with a transparent background. Do not use `applebenfit.png` or `mangobenefit.png`: they make disease claims, and the script skips them.

The illustrations are in `public/art/`; their editable vector source is `assets/art/sprite.svg`.

## Scroll films
1. Make the clips from `VIDEO-PROMPTS.md` and save them in `assets/video/`.
2. Install ffmpeg and run `npm run frames` (on Windows, use Git Bash).
3. Commit `public/frames/` and rebuild. Any film that is missing keeps its illustrated scene.

## Deploy to Vercel
Push the project to a Git repository, import it in Vercel, add the environment variables and deploy. Then point the domain at Vercel. The old `.html` addresses redirect with a 301. The enquiry rate limit is kept in memory on each server instance; add a shared store if spam becomes a problem.

## TO CONFIRM
- FSSAI licence number (`fssai` in `src/content/site.ts`). It must be displayed; the footer shows it once set.
- That +91 89433 38872 is on WhatsApp.
- Product photos, ideally in high resolution.
- Pack volumes, units per case, minimum order and shelf life. The site says "Ask for case sizes".
- Facebook page address (`social.facebook`). The link stays hidden until set.
- Privacy page wording. It is marked as a draft on the page itself.
- Webhook address for enquiries.
