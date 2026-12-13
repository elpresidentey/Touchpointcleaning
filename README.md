# Touchpoint Cleaning Hub - Digital Platform

Phase 0 landing page for The Touchpoint Cleaning Hub Ltd, a professional cleaning and pest control company in Lagos, Nigeria.

## Project Overview

This is a mobile-first website designed to:
- Convert visitors into quote requests
- Showcase services and credentials
- Provide easy contact via WhatsApp and phone
- Capture leads with Nigerian phone validation

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Styling**: Tailwind CSS
- **Font**: Inter (optimized for performance)
- **Deployment**: Ready for Vercel

## Getting Started

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Features Implemented (Phase 0)

- ✅ Mobile-first responsive design
- ✅ Hero section with value proposition
- ✅ Services listing (Cleaning & Pest Control)
- ✅ Trust strip (RC 9944776, PECAN Trained, EHCON Compliant)
- ✅ Quote request form with Nigerian phone validation
- ✅ WhatsApp integration for lead notifications
- ✅ Sticky mobile action bar (Call, WhatsApp, Get Quote)
- ✅ Areas served section
- ✅ About/Credentials section
- ✅ Contact section
- ✅ Performance optimizations (compression, WebP images, caching)
- ✅ Security headers
- ✅ Installable PWA (standalone mode, app icon, shortcuts)
- ✅ Service worker with offline app shell and offline fallback page
- ✅ Install prompt with iOS "Add to Home Screen" guidance

## Brand Colors

- Deep Green: #1a5f3a (headers, buttons)
- Leaf Green: #4a9c6d (accents)
- Pale Lime: #e8f5e0 (backgrounds)
- Yellow Accent: #f4d03f (highlights)

## Contact Information

- Phone: +234 814 978 2306
- WhatsApp: +234 814 978 2306
- Email: hello@touchpointcleaninghub.com.ng
- RC Number: RC 9944776

## Next Steps (Phase 1)

- Full booking flow with payments (Paystack/Monnify)
- Admin dashboard
- Customer portal
- Digital certificates
- Recurring plans
- SEO optimization

## PWA Notes

- `src/app/manifest.ts` defines the app manifest; icons are in `public/icons/`.
- The app icons and header logo were cropped from the brand business-card image into `public/logo.png`, `public/logo-mark.png` and `public/icons/`.
- `public/sw.js` precaches the app shell and serves it when the network is unavailable. Bump the cache names in that file when deploying breaking UI changes.
- Hero photo: `public/images/cleaner.webp` — free stock photo from Pexels (photo 7641546), optimized to WebP.
- Service worker registration is production-only (`npm run build && npm start`) so it does not interfere with dev hot reload.
- Installation prompts require HTTPS in production. On iOS, users install from Share → Add to Home Screen.

## Deployment

Deploy on Vercel:

```bash
vercel
```

Or connect to Vercel via their dashboard for automatic deployments.

## Admin panel

The client manages the homepage before & after gallery at **`/admin`**. Projects and photos are stored in Supabase, so updates appear for visitors without a redeploy.

One-time setup:

1. Create a project at [supabase.com/dashboard](https://supabase.com/dashboard).
2. Open the **SQL Editor** and run [`supabase/schema.sql`](supabase/schema.sql). It creates the `projects` table, the public `project-media` photo bucket and seeds the current showcase.
3. Copy `.env.example` to `.env.local` (and add the same variables in Vercel → Settings → Environment Variables):
   - `NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` from Supabase → Settings → API.
   - `ADMIN_PASSWORD` — the password the client types at `/admin`.
   - `ADMIN_SESSION_SECRET` — any long random string used to sign the session cookie.
4. Run `npm run dev` locally or redeploy on Vercel.

Until Supabase is configured, the public site keeps showing the built-in showcase and `/admin` explains the setup steps. If the table is empty, the homepage hides the gallery section.
