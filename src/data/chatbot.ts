/**
 * ============================================================================
 * VAYORA DINING — Static Rule-Based Chatbot Configuration
 * ============================================================================
 * 100% frontend-only. No AI API, no backend, no database, no API keys.
 * All factual details (menu items, prices, hours, address, phone, WhatsApp,
 * services, FAQs) are read directly from `src/data/restaurant.ts` so nothing
 * is invented or out of sync.
 */

import {
  CATERING_PACKAGES,
  EXPERIENCES_AND_OFFERS,
  FAQS,
  MENU_ITEMS,
  PRIVATE_SPACES,
  RESTAURANT,
} from "./restaurant";

export type ChatbotTopicId =
  | "menu"
  | "signature-dishes"
  | "info"
  | "hours"
  | "reservations"
  | "location"
  | "contact"
  | "services"
  | "gift-vouchers"
  | "faq"
  | "greeting"
  | "dietary"
  | "thanks"
  | "fallback";

export interface ChatbotLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface ChatbotResponseData {
  topic: ChatbotTopicId;
  lines: string[];
  links?: ChatbotLink[];
  showQuickReplies?: boolean;
}

export interface QuickReplyOption {
  id: ChatbotTopicId;
  label: string;
}

export const CHATBOT_NAME = "VAYORA Assistant";

export const WELCOME_MESSAGE =
  "Welcome to VAYORA DINING! ✨ I'm your virtual dining assistant. How may I help you today?";

export const FALLBACK_MESSAGE =
  "I'm sorry, I couldn't understand that. Please choose one of the options below or contact our restaurant team for assistance.";

export const QUICK_REPLY_OPTIONS: QuickReplyOption[] = [
  { id: "menu", label: "View Our Menu" },
  { id: "signature-dishes", label: "Signature Dishes" },
  { id: "info", label: "Restaurant Information" },
  { id: "hours", label: "Opening Hours" },
  { id: "reservations", label: "Table Reservations" },
  { id: "location", label: "Restaurant Location" },
  { id: "contact", label: "Contact Information" },
  { id: "services", label: "Services" },
  { id: "gift-vouchers", label: "Gift Vouchers" },
  { id: "faq", label: "Frequently Asked Questions" },
];

const formatPrice = (amount: number) =>
  `${RESTAURANT.currency.symbol}${amount.toLocaleString(RESTAURANT.currency.locale)}`;

const whatsappUrl = `https://wa.me/${RESTAURANT.contact.whatsappNumber}?text=${encodeURIComponent(
  `Hello ${RESTAURANT.brandName}, I would like assistance from your restaurant team.`
)}`;

export function getPredefinedResponse(topic: ChatbotTopicId): ChatbotResponseData {
  switch (topic) {
    case "menu":
      return {
        topic: "menu",
        lines: [
          "Our kitchen serves a 100% vegetarian contemporary Indian menu across five curated sections: Small Plates, Royal Mains, Grains & Breads, Artisan Desserts, and Zero-Proof Elixirs.",
          `${RESTAURANT.policies.dietaryNote}`,
          "Visit our Our Menu page to explore full dish photography, descriptions, INR prices, ingredients, and allergen details.",
        ],
        links: [
          { label: "View Our Menu", href: "/menu" },
          { label: "See Signature Dishes", href: "/signature-dishes" },
        ],
      };

    case "signature-dishes": {
      const topDishes = MENU_ITEMS.filter((item) => item.featured)
        .slice(0, 5)
        .map((d) => `• ${d.name} — ${formatPrice(d.priceINR)} (${d.spiceLevel})`);
      return {
        topic: "signature-dishes",
        lines: [
          "Here are our featured signature dishes from the verified menu:",
          ...topDishes,
          "Prices exclude applicable government taxes. Please confirm severe allergies with your steward upon arrival.",
        ],
        links: [
          { label: "Explore Signature Dishes", href: "/signature-dishes" },
          { label: "Browse Full Menu", href: "/menu" },
        ],
      };
    }

    case "info":
      return {
        topic: "info",
        lines: [
          `${RESTAURANT.brandName} — ${RESTAURANT.tagline}.`,
          RESTAURANT.heroSubheadline,
          `Kitchen focus: ${RESTAURANT.policies.dietaryNote}`,
          `Dress code: ${RESTAURANT.policies.dressCode}`,
        ],
        links: [
          { label: "About Us", href: "/about" },
          { label: "View Gallery", href: "/gallery" },
        ],
      };

    case "hours":
      return {
        topic: "hours",
        lines: [
          "Our opening hours are:",
          ...RESTAURANT.hours.map(
            (h) => `• ${h.days}: Lunch ${h.lunch} | Dinner ${h.dinner}`
          ),
          "Note: Hours listed are from our current website configuration. Please verify special holiday timings with our concierge.",
        ],
        links: [
          { label: "Table Reservations", href: "/reservations" },
          { label: "Contact Us", href: "/contact" },
        ],
      };

    case "reservations":
      return {
        topic: "reservations",
        lines: [
          "We would be delighted to host you at VAYORA DINING. Please submit your preferred date, time, party size, and dietary notes on our Reservations page.",
          RESTAURANT.policies.reservationNote,
          "Please note: I cannot check live table availability or confirm bookings here. Final confirmation is always issued directly by our concierge team.",
        ],
        links: [
          { label: "Go to Reservations", href: "/reservations" },
          { label: "Message on WhatsApp", href: whatsappUrl, external: true },
        ],
      };

    case "location":
      return {
        topic: "location",
        lines: [
          `Find ${RESTAURANT.brandName} (${RESTAURANT.contact.locationName}) at:`,
          `${RESTAURANT.contact.addressLine1}`,
          `${RESTAURANT.contact.city}, ${RESTAURANT.contact.country}`,
        ],
        links: [
          { label: "Open Google Maps", href: RESTAURANT.contact.mapUrl, external: true },
          { label: "Contact & Map Page", href: "/contact" },
        ],
      };

    case "contact":
      return {
        topic: "contact",
        lines: [
          "You can reach our hospitality team directly:",
          `• Phone: ${RESTAURANT.contact.phoneDisplay}`,
          `• Email: ${RESTAURANT.contact.email}`,
          `• Events & Catering: ${RESTAURANT.contact.eventsEmail}`,
        ],
        links: [
          { label: "Chat on WhatsApp", href: whatsappUrl, external: true },
          { label: "Contact Us Page", href: "/contact" },
        ],
      };

    case "services":
      return {
        topic: "services",
        lines: [
          "VAYORA DINING offers the following hospitality services:",
          `• Dining Rituals: ${EXPERIENCES_AND_OFFERS.map((e) => e.title).join(", ")}.`,
          `• Private Dining Salons: ${PRIVATE_SPACES.map((s) => `${s.name} (${s.capacity})`).join(", ")}.`,
          `• Catering Services: ${CATERING_PACKAGES.map((c) => c.title).join(", ")}.`,
          RESTAURANT.policies.cateringLeadTime,
        ],
        links: [
          { label: "Explore Our Services", href: "/services" },
          { label: "Gift Vouchers", href: "/gift-vouchers" },
        ],
      };

    case "gift-vouchers":
      return {
        topic: "gift-vouchers",
        lines: [
          "Share the VAYORA DINING experience with a personalized Gift Voucher preview (sample amounts ₹500, ₹1,000, ₹2,000, ₹5,000, or custom value).",
          "Choose Ivory Gold or Obsidian Gold styling, personalize your message, and enquire directly with our team on WhatsApp.",
          "Please note: Enquiries do not purchase or issue a voucher until confirmed by our concierge desk.",
        ],
        links: [
          { label: "Open Gift Vouchers Page", href: "/gift-vouchers" },
          { label: "Enquire on WhatsApp", href: whatsappUrl, external: true },
        ],
      };

    case "faq":
      return {
        topic: "faq",
        lines: [
          "Here are answers to our most frequently asked questions:",
          ...FAQS.slice(0, 4).map((f) => `• ${f.question}\n  ${f.answer}`),
        ],
        links: [
          { label: "View All FAQs", href: "/contact" },
          { label: "Reservations", href: "/reservations" },
        ],
      };

    case "dietary":
      return {
        topic: "dietary",
        lines: [
          RESTAURANT.policies.dietaryNote,
          "Common allergens (dairy, tree nuts, peanuts, gluten, sesame) are listed on every dish on our Menu page. Please notify your steward of any severe allergies upon arrival.",
        ],
        links: [
          { label: "Filter Menu by Diet", href: "/menu" },
          { label: "Reserve with Dietary Notes", href: "/reservations" },
        ],
      };

    case "greeting":
      return {
        topic: "greeting",
        lines: [
          "Hello and welcome to VAYORA DINING! How may I assist you today? Please select one of the options below or type a question.",
        ],
        showQuickReplies: true,
      };

    case "thanks":
      return {
        topic: "thanks",
        lines: [
          "You're most welcome! It is our pleasure to assist you. We look forward to welcoming you to VAYORA DINING soon.",
        ],
        links: [{ label: "Reserve a Table", href: "/reservations" }],
      };

    case "fallback":
    default:
      return {
        topic: "fallback",
        lines: [FALLBACK_MESSAGE],
        links: [
          { label: "Contact Our Team", href: "/contact" },
          { label: "WhatsApp Concierge", href: whatsappUrl, external: true },
        ],
        showQuickReplies: true,
      };
  }
}

interface KeywordRule {
  topic: ChatbotTopicId;
  keywords: string[];
}

const KEYWORD_RULES: KeywordRule[] = [
  {
    topic: "reservations",
    keywords: [
      "reservation",
      "reserve",
      "booking",
      "book a table",
      "book table",
      "table",
      "book",
      "availability",
      "available",
      "slot",
      "seat",
      "seating",
    ],
  },
  {
    topic: "signature-dishes",
    keywords: [
      "signature",
      "special",
      "chef",
      "recommend",
      "best dish",
      "popular",
      "famous",
      "must try",
      "rasmalai",
      "galouti",
      "gucchi",
      "pulao",
      "paneer",
      "truffle",
      "elixir",
    ],
  },
  {
    topic: "dietary",
    keywords: [
      "jain",
      "vegan",
      "gluten",
      "allergen",
      "allergy",
      "nut",
      "dairy",
      "vegetarian",
      "veg",
      "diet",
      "dietary",
      "onion",
      "garlic",
    ],
  },
  {
    topic: "menu",
    keywords: [
      "menu",
      "food",
      "dish",
      "dishes",
      "price",
      "prices",
      "cost",
      "rate",
      "starter",
      "main",
      "dessert",
      "drink",
      "eat",
      "cuisine",
      "tasting",
    ],
  },
  {
    topic: "hours",
    keywords: [
      "hour",
      "hours",
      "timing",
      "timings",
      "time",
      "open",
      "opening",
      "close",
      "closing",
      "lunch",
      "dinner",
      "monday",
      "weekend",
      "today",
      "when",
    ],
  },
  {
    topic: "location",
    keywords: [
      "location",
      "address",
      "where",
      "map",
      "maps",
      "direction",
      "directions",
      "find",
      "city",
      "area",
      "reach",
      "parking",
      "valet",
    ],
  },
  {
    topic: "contact",
    keywords: [
      "contact",
      "phone",
      "number",
      "call",
      "email",
      "mail",
      "whatsapp",
      "talk",
      "speak",
      "support",
      "concierge",
      "reach you",
    ],
  },
  {
    topic: "gift-vouchers",
    keywords: ["gift", "voucher", "vouchers", "gift card", "present", "coupon", "gifting"],
  },
  {
    topic: "services",
    keywords: [
      "service",
      "services",
      "catering",
      "private dining",
      "private",
      "salon",
      "event",
      "events",
      "wedding",
      "birthday",
      "anniversary",
      "party",
      "corporate",
      "celebration",
      "package",
      "offer",
    ],
  },
  {
    topic: "faq",
    keywords: ["faq", "faqs", "question", "questions", "dress code", "policy", "cancel", "cancellation"],
  },
  {
    topic: "info",
    keywords: ["about", "story", "history", "philosophy", "mission", "vayora", "information", "info", "who are you"],
  },
  {
    topic: "thanks",
    keywords: ["thank", "thanks", "thank you", "appreciate", "great", "awesome", "bye", "goodbye"],
  },
  {
    topic: "greeting",
    keywords: ["hello", "hi", "hey", "namaste", "good morning", "good evening", "good afternoon", "help"],
  },
];

/**
 * Matches free-text user messages against predefined keyword rules.
 * Runs 100% locally in the browser.
 */
export function matchUserMessage(input: string): ChatbotResponseData {
  const normalized = input.toLowerCase().replace(/[^\w\s]/g, " ").replace(/\s+/g, " ").trim();
  if (!normalized) return getPredefinedResponse("fallback");

  for (const rule of KEYWORD_RULES) {
    for (const kw of rule.keywords) {
      // Match whole word or multi-word phrase cleanly
      const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const regex = new RegExp(`\\b${escaped}\\b`, "i");
      if (regex.test(normalized)) {
        return getPredefinedResponse(rule.topic);
      }
    }
  }

  return getPredefinedResponse("fallback");
}
