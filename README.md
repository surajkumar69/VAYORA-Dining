# VAYORA DINING

Ultra-premium contemporary Indian vegetarian fine-dining website built with **Next.js 16**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, **Google Gemini (`@google/genai`)**, and **Supabase**.

## Features

- **19 Complete Luxury Sections**: Announcement bar, scroll-aware navigation header with accessible mobile drawer, full-screen parallax hero, brand introduction & philosophy, signature tasting ritual, chef's specials, interactive course-based menu with dietary filters & dish detail modal, filterable gallery lightbox, distinction & seasonal offers, online table reservation system, private dining & catering packages with quote modal, testimonials, FAQ accordion, location map & hours, contact concierge form, and premium footer.
- **Official Brand Identity**: Uploaded VAYORA DINING logo blended seamlessly into the deep matte black (`#080808`), metallic gold (`#C9A45C`), champagne gold (`#E6CB91`), and warm ivory (`#F5EFE4`) palette.
- **VAYORA AI Digital Concierge**: Floating gold chat assistant backed by Google Gemini (`@google/genai` Interactions API, default `gemini-4-hydrogen`), grounded exclusively in `src/data/restaurant.ts` so prices, allergens, hours, and policies are never invented. Displays an explicit preview state until `GEMINI_API_KEY` is supplied.
- **Table Reservations & Event Inquiries**: Validated end-to-end with Zod and persisted to Supabase (`supabase/schema.sql`), with graceful preview confirmation codes when Supabase credentials are not yet configured.

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Configure environment variables:
   ```bash
   cp .env.example .env.local
   ```
   Fill in:
   - `GEMINI_API_KEY` (required for live **VAYORA AI** multi-turn responses)
   - `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` (required for persistent reservation & inquiry storage)
   - `NEXT_PUBLIC_SITE_URL` (your production domain for SEO metadata & sitemap)

3. Create Supabase tables:
   Run [`supabase/schema.sql`](supabase/schema.sql) inside your Supabase SQL Editor.

4. Replace configurable restaurant data:
   Edit [`src/data/restaurant.ts`](src/data/restaurant.ts) with the client's verified address, phone number, email, opening hours, menu items, INR pricing, allergens, policies, private dining capacities, catering packages, and testimonials.

5. Run the development server:
   ```bash
   npm run dev
   ```

## Deploying to Vercel

Push the repository to GitHub, import it in Vercel, configure the environment variables from `.env.example`, and deploy.
