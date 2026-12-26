# TSM Travels (Taxi Services Mangalore) — Website

Production Next.js (App Router, TypeScript), Tailwind CSS v4, and Framer Motion (`motion/react`) website for **TSM Travels**, Mangalore (`https://taxiservicesmangalore.in`).

---

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Production Check & Build

```bash
npm run typecheck
npm run build
npm run start
```

All 15 pages plus `/sitemap.xml`, `/robots.txt`, `/opengraph-image`, and `/icon` are statically prerendered at build time.

---

## Where to Edit Content (Single Source of Truth in `src/data/`)

You do not need to touch layout code to update phone numbers, fleet, routes, FAQs, reviews, or redirects:

| What you want to update | File |
| :--- | :--- |
| Business name, Hampankatta address, phone, WhatsApp, email, Instagram, Google Maps link, logo path, hero photo path | `src/data/business.ts` |
| Home Page two-column services list | `src/data/services.ts` |
| Fleet vehicles, seat counts, group filter buckets, and photo paths | `src/data/fleet.ts` |
| Popular outstation routes & approximate km distances | `src/data/routes.ts` |
| Mangalore temples, beaches & hill-station destination cards | `src/data/destinations.ts` |
| Home Page FAQs | `src/data/faqs.ts` |
| Customer reviews (hidden automatically while empty) | `src/data/reviews.ts` |
| 6 service pages (`/airport-taxi-mangalore`, `/outstation-taxi-mangalore`, `/innova-cab-mangalore`, `/tempo-traveller-mangalore`, `/mini-bus-hire-mangalore`, `/wedding-car-rental-mangalore`) | `src/data/service-pages.ts` |
| 4 route pages (`/mangalore-to-coorg-taxi`, `/mangalore-to-udupi-taxi`, `/mangalore-to-dharmasthala-taxi`, `/mangalore-to-kukke-subramanya-taxi`) | `src/data/route-pages.ts` |
| 301 redirects from legacy URLs | `src/data/redirects.ts` |

---

## Owner Launch Checklist (`TODO` Items)

### 1. Replace Vehicle Photo Placeholders with Real Photos
1. Drop real, horizontal photos of your vehicles into `public/images/` and `public/images/fleet/` using descriptive filenames (for example: `public/images/hero-tsm-cab-mangalore.jpg`, `public/images/fleet/innova-crysta-cab-mangalore.jpg`).
2. Update `heroPhoto.src` in `src/data/business.ts` and each vehicle's `imageSrc` in `src/data/fleet.ts` from `null` to `"/images/..."`.
3. Optional: If you have a transparent SVG or PNG version of the logo, save it to `public/images/` and update `BUSINESS.logo` in `src/data/business.ts` with its exact `width` and `height`.

### 2. Verify Approximate Route Distances
Review the road distances in `src/data/routes.ts` (`Udupi 60` through `Tirupati 602`) and adjust any number if you prefer a different benchmark.

### 3. Add Real Customer Reviews (Optional)
Open `src/data/reviews.ts` and add verified customer reviews to the `REVIEWS` array. As soon as at least one review exists, the Reviews section appears automatically on the Home Page. Keep it empty until you have real reviews.

### 4. Add Old Website 301 Redirects
Export your old indexed URLs from Google Search Console or your previous sitemap, then add each legacy path into `LEGACY_REDIRECTS` in `src/data/redirects.ts`. They are automatically wired as permanent `301` redirects in `next.config.ts`.

### 5. Set Google Search Console & Analytics (Optional)
Copy `.env.example` to `.env.local` (or set environment variables in your hosting dashboard):

```env
NEXT_PUBLIC_GSC_VERIFICATION=your-google-site-verification-code
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

When `NEXT_PUBLIC_GA_ID` is set, the site automatically tracks:
- `call_click` (all `tel:` buttons)
- `whatsapp_click` (all `wa.me` links and route/fleet fare buttons)
- `booking_form_submit` (Quick Cab Enquiry form submissions)

---

## Deploying to Production

### Option A: Vercel (Recommended for Next.js)
1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in [Vercel](https://vercel.com), add `NEXT_PUBLIC_GSC_VERIFICATION` and `NEXT_PUBLIC_GA_ID` under Environment Variables (if used), and click **Deploy**.
3. Attach your custom domain `taxiservicesmangalore.in` (and redirect `www.taxiservicesmangalore.in` -> `taxiservicesmangalore.in`) in Project Settings -> Domains.
4. Submit `https://taxiservicesmangalore.in/sitemap.xml` in Google Search Console.

### Option B: Self-Hosted Node.js Server (VPS / Hostinger / DigitalOcean)
1. Install Node.js 20+ on the server.
2. Run `npm ci && npm run build`.
3. Start with `npm run start` behind Nginx/Caddy with HTTPS enabled (port 3000 reverse-proxied to `https://taxiservicesmangalore.in`).
