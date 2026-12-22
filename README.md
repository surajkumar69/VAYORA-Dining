# VAYORA DINING

Contemporary Indian Fine Dining — dual-tone luxury multi-page restaurant website featuring both **Vegetarian** and **Non-Vegetarian** cuisine, **USD ($)** configurable pricing, **Gift Vouchers**, and the static **VAYORA Assistant** chatbot.

## Multi-Page Structure

- `/` — **Home** (cinematic obsidian hero with menu, reservation & gift voucher CTAs, brand intro, featured Veg & Non-Veg dishes, highlights, Gift Vouchers showcase & reservation CTA)
- `/about` — **About Us** (story, philosophy, mission pillars & guest impressions)
- `/menu` — **Our Menu** (separate **Vegetarian** & **Non-Vegetarian** categories with standard food indicators, descriptions, allergens & USD prices)
- `/signature-dishes` — **Signature Dishes** (alternating luxury showcase of Veg & Non-Veg creations)
- `/gallery` — **Gallery** (filterable visual archive & keyboard-accessible lightbox)
- `/services` — **Our Services** (tasting rituals, private dining salons, catering packages & quote modal)
- `/gift-vouchers` — **Gift Vouchers** (`$50`, `$100`, `$200`, `$250`, `Custom Amount`, live Ivory/Obsidian gold preview, copy/email summary & voice calling enquiry — zero online payment or backend)
- `/reservations` — **Reservations** (dedicated table booking page with confirmation code & Call Now handoff)
- `/contact` — **Contact Us** (`PB-Perth`, `42/276 Beaufort Street, Perth WA 6000, Australia`, voice-only phone `+61 8766 62810`, Call Now button, map, concierge form & FAQs)

## Static Chatbot — VAYORA Assistant

- **100% frontend-only** rule-based assistant (`src/components/VayoraAssistant.tsx` + `src/data/chatbot.ts`).
- **Zero AI API, zero backend, zero database, zero API keys.**
- Reflects Vegetarian & Non-Vegetarian menus, USD Gift Vouchers, opening hours, location, and voice-only contact details (`+61 8766 62810`).

## Local Setup

```bash
npm install
npm run dev
```

Replace the configurable sample menu items, USD prices, and policies in [`src/data/restaurant.ts`](src/data/restaurant.ts) with client-approved final details before production launch.
