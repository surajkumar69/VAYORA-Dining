/**
 * ============================================================================
 * VAYORA DINING — Static Rule-Based Chatbot Configuration
 * ============================================================================
 * 100% frontend-only. No AI API, no backend, no database, no API keys.
 * All factual details (USD prices, Veg & Non-Veg menu categories, voice-only
 * phone +61 8766 62810, PB-Perth address, USD gift vouchers, services, FAQs)
 * are read strictly from `src/data/restaurant.ts`.
 */

import {
  CATERING_PACKAGES,
  EXPERIENCES_AND_OFFERS,
  FAQS,
  MENU_CATEGORIES,
  MENU_ITEMS,
  PRIVATE_SPACES,
  RESTAURANT,
} from "./restaurant";

export type ChatbotTopicId =
  | "menu"
  | "veg-menu"
  | "nonveg-menu"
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
  "I'm sorry, I couldn't understand that. Please choose one of the options below or call our restaurant team on +61 8766 62810 for assistance.";

export const QUICK_REPLY_OPTIONS: QuickReplyOption[] = [
  { id: "veg-menu", label: "Vegetarian Menu" },
  { id: "nonveg-menu", label: "Non-Vegetarian Menu" },
  { id: "signature-dishes", label: "Signature Dishes" },
  { id: "gift-vouchers", label: "Gift Vouchers (USD)" },
  { id: "hours", label: "Opening Hours" },
  { id: "reservations", label: "Table Reservations" },
  { id: "location", label: "Restaurant Location" },
  { id: "contact", label: "Contact Information" },
  { id: "services", label: "Services" },
  { id: "faq", label: "Frequently Asked Questions" },
];

const formatPrice = (amount: number) =>
  `${RESTAURANT.currency.symbol}${amount.toLocaleString(RESTAURANT.currency.locale)}`;

export function getPredefinedResponse(topic: ChatbotTopicId): ChatbotResponseData {
  switch (topic) {
    case "menu":
      return {
        topic: "menu",
        lines: [
          "VAYORA DINING proudly serves both Vegetarian and Non-Vegetarian Contemporary Indian Fine Dining, priced in USD ($).",
          "• Vegetarian: Starters, Main Course, Indian Breads, Rice & Biryani, Desserts, Beverages.",
          "• Non-Vegetarian: Non-Vegetarian Starters, Chicken Specialties, Mutton Specialties, Seafood, Non-Vegetarian Main Course, Biryani.",
          "Please visit our Our Menu page to explore full categories, indicators, descriptions, and USD prices.",
        ],
        links: [
          { label: "Vegetarian Menu", href: "/menu?type=veg" },
          { label: "Non-Vegetarian Menu", href: "/menu?type=non-veg" },
        ],
      };

    case "veg-menu": {
      const vegCats = MENU_CATEGORIES.filter((c) => c.foodType === "veg")
        .map((c) => c.label)
        .join(", ");
      const vegSamples = MENU_ITEMS.filter((m) => m.foodType === "veg")
        .slice(0, 4)
        .map((d) => `• ${d.name} — ${formatPrice(d.priceUSD)}`);
      return {
        topic: "veg-menu",
        lines: [
          `Our Vegetarian Menu features: ${vegCats}.`,
          "Selected sample vegetarian dishes:",
          ...vegSamples,
          "Jain, vegan, and gluten-free adaptations are available with advance notice.",
        ],
        links: [
          { label: "Browse Vegetarian Menu", href: "/menu?type=veg" },
          { label: "Table Reservations", href: "/reservations" },
        ],
      };
    }

    case "nonveg-menu": {
      const nonVegCats = MENU_CATEGORIES.filter((c) => c.foodType === "non-veg")
        .map((c) => c.label)
        .join(", ");
      const nonVegSamples = MENU_ITEMS.filter((m) => m.foodType === "non-veg")
        .slice(0, 4)
        .map((d) => `• ${d.name} — ${formatPrice(d.priceUSD)}`);
      return {
        topic: "nonveg-menu",
        lines: [
          `Our Non-Vegetarian Menu features: ${nonVegCats}.`,
          "Selected sample non-vegetarian dishes:",
          ...nonVegSamples,
          "Confirm final selections and allergens with your steward upon arrival.",
        ],
        links: [
          { label: "Browse Non-Veg Menu", href: "/menu?type=non-veg" },
          { label: "Signature Dishes", href: "/signature-dishes" },
        ],
      };
    }

    case "signature-dishes": {
      const topDishes = MENU_ITEMS.filter((item) => item.featured)
        .slice(0, 5)
        .map(
          (d) =>
            `• ${d.name} (${d.foodType === "veg" ? "Veg" : "Non-Veg"}) — ${formatPrice(d.priceUSD)}`
        );
      return {
        topic: "signature-dishes",
        lines: [
          "Here are featured Vegetarian & Non-Vegetarian highlights (sample USD pricing):",
          ...topDishes,
          "Please confirm severe allergies directly with our team upon arrival.",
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
          RESTAURANT.policies.dietaryNote,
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
          "Please verify special holiday timings by calling our team.",
        ],
        links: [
          { label: "Call Now", href: RESTAURANT.contact.phoneHref, external: true },
          { label: "Table Reservations", href: "/reservations" },
        ],
      };

    case "reservations":
      return {
        topic: "reservations",
        lines: [
          "We would be delighted to host you at VAYORA DINING. Submit your preferred date, time, party size, and dietary notes on our Reservations page.",
          RESTAURANT.policies.reservationNote,
          "Please note: I cannot check live table availability or confirm bookings here. Call +61 8766 62810 for voice assistance.",
        ],
        links: [
          { label: "Go to Reservations", href: "/reservations" },
          { label: "Call Now", href: RESTAURANT.contact.phoneHref, external: true },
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
          "You can reach our hospitality team directly (voice calling only on phone):",
          `• Phone (Call Only): ${RESTAURANT.contact.phoneDisplay}`,
          `• Email: ${RESTAURANT.contact.email}`,
          `• Events & Catering: ${RESTAURANT.contact.eventsEmail}`,
        ],
        links: [
          { label: "Call Now", href: RESTAURANT.contact.phoneHref, external: true },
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
          "Share VAYORA DINING with a personalized Gift Voucher preview in USD: $50, $100, $200, $250, or Custom Amount.",
          "Personalize the recipient name, sender name, and personal message, then enquire by calling +61 8766 62810 or emailing our concierge.",
          "Please note: No online payment is taken here and enquiries do not issue a voucher until confirmed by our team.",
        ],
        links: [
          { label: "Open Gift Vouchers Page", href: "/gift-vouchers" },
          { label: "Call Now", href: RESTAURANT.contact.phoneHref, external: true },
        ],
      };

    case "faq":
      return {
        topic: "faq",
        lines: [
          "Here are answers to common questions:",
          ...FAQS.slice(0, 4).map((f) => `• ${f.question}\n  ${f.answer}`),
        ],
        links: [
          { label: "View All FAQs", href: "/contact" },
          { label: "Call Now", href: RESTAURANT.contact.phoneHref, external: true },
        ],
      };

    case "dietary":
      return {
        topic: "dietary",
        lines: [
          RESTAURANT.policies.dietaryNote,
          "Every dish on our Menu page displays standard Vegetarian or Non-Vegetarian indicators along with declared allergens.",
        ],
        links: [
          { label: "Vegetarian Menu", href: "/menu?type=veg" },
          { label: "Non-Vegetarian Menu", href: "/menu?type=non-veg" },
        ],
      };

    case "greeting":
      return {
        topic: "greeting",
        lines: [
          "Hello and welcome to VAYORA DINING! How may I assist you today? Choose an option below or type a question.",
        ],
        showQuickReplies: true,
      };

    case "thanks":
      return {
        topic: "thanks",
        lines: [
          "You're most welcome! We look forward to welcoming you to VAYORA DINING soon.",
        ],
        links: [{ label: "Reserve a Table", href: "/reservations" }],
      };

    case "fallback":
    default:
      return {
        topic: "fallback",
        lines: [FALLBACK_MESSAGE],
        links: [
          { label: "Call Now", href: RESTAURANT.contact.phoneHref, external: true },
          { label: "Contact Our Team", href: "/contact" },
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
    topic: "nonveg-menu",
    keywords: [
      "non veg",
      "non-veg",
      "non vegetarian",
      "non-vegetarian",
      "chicken",
      "mutton",
      "lamb",
      "seafood",
      "prawn",
      "prawns",
      "fish",
      "meat",
      "rogan josh",
      "butter chicken",
    ],
  },
  {
    topic: "veg-menu",
    keywords: [
      "vegetarian",
      "veg menu",
      "veg",
      "paneer",
      "dal",
      "jain",
      "vegan",
      "plant",
      "bread",
      "kulcha",
      "rasmalai",
    ],
  },
  {
    topic: "gift-vouchers",
    keywords: ["gift", "voucher", "vouchers", "gift card", "present", "coupon", "gifting", "usd", "dollar"],
  },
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
      "seating",
    ],
  },
  {
    topic: "signature-dishes",
    keywords: ["signature", "special", "chef", "recommend", "best dish", "popular", "must try"],
  },
  {
    topic: "dietary",
    keywords: ["gluten", "allergen", "allergy", "diet", "dietary", "shellfish", "dairy"],
  },
  {
    topic: "menu",
    keywords: ["menu", "food", "dish", "dishes", "price", "prices", "cost", "biryani", "starter", "dessert", "drink"],
  },
  {
    topic: "hours",
    keywords: ["hour", "hours", "timing", "timings", "time", "open", "opening", "close", "closing", "lunch", "dinner", "monday"],
  },
  {
    topic: "location",
    keywords: ["location", "address", "where", "map", "maps", "direction", "directions", "perth", "beaufort", "australia", "parking"],
  },
  {
    topic: "contact",
    keywords: ["contact", "phone", "number", "call", "email", "mail", "talk", "speak", "concierge", "support"],
  },
  {
    topic: "services",
    keywords: ["service", "services", "catering", "private dining", "salon", "event", "events", "wedding", "birthday", "anniversary", "party"],
  },
  {
    topic: "faq",
    keywords: ["faq", "faqs", "question", "questions", "dress code", "policy", "cancel"],
  },
  {
    topic: "info",
    keywords: ["about", "story", "philosophy", "mission", "vayora", "information", "info"],
  },
  {
    topic: "thanks",
    keywords: ["thank", "thanks", "thank you", "appreciate", "great", "bye", "goodbye"],
  },
  {
    topic: "greeting",
    keywords: ["hello", "hi", "hey", "namaste", "good morning", "good evening", "help"],
  },
];

export function matchUserMessage(input: string): ChatbotResponseData {
  const normalized = input.toLowerCase().replace(/[^\w\s-]/g, " ").replace(/\s+/g, " ").trim();
  if (!normalized) return getPredefinedResponse("fallback");

  for (const rule of KEYWORD_RULES) {
    for (const kw of rule.keywords) {
      const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const regex = new RegExp(`\\b${escaped}\\b`, "i");
      if (regex.test(normalized)) {
        return getPredefinedResponse(rule.topic);
      }
    }
  }

  return getPredefinedResponse("fallback");
}
