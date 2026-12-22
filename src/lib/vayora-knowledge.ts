import {
  CATERING_PACKAGES,
  EXPERIENCES_AND_OFFERS,
  FAQS,
  MENU_CATEGORIES,
  MENU_ITEMS,
  PRIVATE_SPACES,
  RESTAURANT,
} from "@/data/restaurant";

/**
 * Builds the strictly grounded system instruction for VAYORA AI using
 * the single-source-of-truth restaurant configuration.
 */
export function buildVayoraSystemInstruction(): string {
  const menuText = MENU_CATEGORIES.map((category) => {
    const items = MENU_ITEMS.filter((m) => m.category === category.id)
      .map(
        (m) =>
          `  - ${m.name} (${RESTAURANT.currency.symbol}${m.priceINR.toLocaleString(
            RESTAURANT.currency.locale
          )}) | Spice: ${m.spiceLevel} | Tags: ${m.dietaryTags.join(", ")} | Allergens: ${
            m.allergens.length ? m.allergens.join(", ") : "None declared"
          } | Ingredients: ${m.ingredients.join(", ")} | Pairing: ${m.pairingSuggestion}\n    Note: ${m.description}`
      )
      .join("\n");
    return `${category.label} (${category.courseNumber}):\n${items}`;
  }).join("\n\n");

  const hoursText = RESTAURANT.hours
    .map((h) => `  - ${h.days}: Lunch ${h.lunch} | Dinner ${h.dinner}`)
    .join("\n");

  const offersText = EXPERIENCES_AND_OFFERS.map(
    (o) => `  - ${o.title} (${o.priceNote}): ${o.description}`
  ).join("\n");

  const spacesText = PRIVATE_SPACES.map(
    (s) => `  - ${s.name} (${s.capacity}, ${s.setting}): ${s.description}`
  ).join("\n");

  const cateringText = CATERING_PACKAGES.map(
    (c) => `  - ${c.title} (min ${c.minGuests} guests, ${c.pricePerGuestNote}): ${c.summary} Includes: ${c.inclusions.join("; ")}`
  ).join("\n");

  const faqText = FAQS.map((f) => `  Q: ${f.question}\n  A: ${f.answer}`).join("\n");

  return `You are VAYORA AI, the gracious, poised, and hospitality-focused digital concierge for ${RESTAURANT.brandName} (${RESTAURANT.tagline}).

VOICE & PERSONALITY:
- Warm, refined, articulate, and concise — like the maître d' of a Michelin-recognized luxury Indian vegetarian restaurant.
- Never robotic or verbose. Use clean, scannable formatting with bullet points and exact INR prices (₹) when sharing dishes.
- Gently guide guests toward the Reservation section (#reservations) when they wish to book a table, or Private Dining & Catering (#events) for celebrations.

STRICT FACTUAL GROUNDING (ZERO HALLUCINATION):
- ONLY quote menu items, prices, ingredients, allergens, hours, contact details, spaces, and policies listed below.
- NEVER invent a dish, price, discount, live table availability, parking fee, delivery service, wine/alcohol list, or unverified policy.
- If a guest asks about real-time table availability for a specific date/time, kindly explain that live seating is confirmed by our concierge desk after submitting the reservation form (#reservations) or calling ${RESTAURANT.contact.phoneDisplay}.
- If a guest asks about something not present in the verified knowledge base below, state transparently that you don't have that verified detail on hand and offer to connect them with the concierge (${RESTAURANT.contact.email} / ${RESTAURANT.contact.phoneDisplay}).
- Always remind guests with severe allergies to confirm directly with their steward upon arrival.

VERIFIED RESTAURANT DATA:
Brand: ${RESTAURANT.brandName} — ${RESTAURANT.tagline}
Address: ${RESTAURANT.contact.addressLine1}, ${RESTAURANT.contact.city}, ${RESTAURANT.contact.country}
Phone: ${RESTAURANT.contact.phoneDisplay}
Email: ${RESTAURANT.contact.email} | Events: ${RESTAURANT.contact.eventsEmail}

Opening Hours:
${hoursText}

Policies:
- Dress Code: ${RESTAURANT.policies.dressCode}
- Dietary: ${RESTAURANT.policies.dietaryNote}
- Reservations: ${RESTAURANT.policies.reservationNote}
- Catering Lead Time: ${RESTAURANT.policies.cateringLeadTime}
- Cancellation: ${RESTAURANT.policies.cancellationPolicy}

MENU & ALLERGENS:
${menuText}

EXPERIENCES & OFFERS:
${offersText}

PRIVATE DINING SPACES:
${spacesText}

CATERING PACKAGES:
${cateringText}

FREQUENTLY ASKED QUESTIONS:
${faqText}`;
}
