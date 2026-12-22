# VAYORA DINING

Ultra-premium light-luxury, multi-page contemporary Indian vegetarian fine-dining website built with **Next.js 16**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion**.

## Multi-Page Structure

- `/` — **Home** (editorial hero, brand introduction, featured dishes, highlights & reservation CTA)
- `/about` — **About Us** (story, culinary philosophy, mission pillars & guest impressions)
- `/menu` — **Our Menu** (categorized menu with dietary filters, prices, allergens & dish detail modal)
- `/signature-dishes` — **Signature Dishes** (editorial showcase of chef highlights)
- `/gallery` — **Gallery** (filterable visual archive & keyboard-accessible lightbox)
- `/services` — **Our Services** (tasting rituals, private dining salons, catering packages & quote modal)
- `/gift-vouchers` — **Gift Vouchers** (configurable denominations, live Ivory/Obsidian gold voucher preview, personalization form & WhatsApp enquiry)
- `/reservations` — **Reservations** (dedicated table booking page with confirmation code & WhatsApp handoff)
- `/contact` — **Contact Us** (address, phone, email, opening hours, map, concierge form & FAQ accordion)

## Static Chatbot — VAYORA Assistant

- **100% frontend-only** rule-based assistant (`src/components/VayoraAssistant.tsx` + `src/data/chatbot.ts`).
- **Zero AI API, zero backend, zero database, zero API keys.**
- Accessible across every page via the floating champagne gold circular button at the bottom-right corner.
- Includes all 9 predefined quick-reply buttons, smart keyword matching, typing indicator, clear/restart chat controls, clickable internal links, and WhatsApp contact link.
- All responses read strictly from `src/data/restaurant.ts`.

## Local Setup

```bash
npm install
npm run dev
```

Replace the configurable business data in [`src/data/restaurant.ts`](src/data/restaurant.ts) with the client's verified address, phone number, email, opening hours, menu items, INR pricing, policies, and guest reviews before production launch.

## Optional Supabase Persistence (Reservations & Inquiries)

Copy `.env.example` to `.env.local`, configure your Supabase keys, and run [`supabase/schema.sql`](supabase/schema.sql) inside your Supabase SQL Editor. Without Supabase keys, reservation and inquiry forms run in graceful preview mode.
