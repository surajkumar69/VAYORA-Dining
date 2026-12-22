/**
 * ============================================================================
 * VAYORA DINING — Single Source of Truth (Configurable Restaurant Data)
 * ============================================================================
 * Replace the sample values below with verified client details prior to
 * production launch. Both the website UI and VAYORA Assistant read
 * exclusively from this file so menu prices, ingredients, allergens, hours,
 * and policies remain 100% synchronized and grounded.
 */

export type MenuCategoryId =
  | "signature-small-plates"
  | "royal-mains"
  | "heirloom-grains-breads"
  | "artisan-desserts"
  | "zero-proof-elixirs";

export interface MenuItem {
  id: string;
  name: string;
  subtitle: string;
  category: MenuCategoryId;
  priceINR: number;
  description: string;
  ingredients: string[];
  allergens: string[];
  dietaryTags: Array<"Vegetarian" | "Vegan" | "Jain Option" | "Gluten-Free" | "Chef's Signature">;
  spiceLevel: "Mild" | "Medium" | "Bold" | "Sweet" | "Refreshing";
  pairingSuggestion: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  tagline: string;
  courseNumber: string;
}

export interface ExperienceOffer {
  id: string;
  eyebrow: string;
  title: string;
  priceNote: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  ctaHref: string;
}

export interface CateringPackage {
  id: string;
  tier: string;
  title: string;
  minGuests: number;
  pricePerGuestNote: string;
  summary: string;
  inclusions: string[];
  featured?: boolean;
}

export interface PrivateSpace {
  id: string;
  name: string;
  capacity: string;
  setting: string;
  description: string;
  features: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  guestName: string;
  occasion: string;
  rating: number;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "Cuisine" | "Ambience" | "Private Dining" | "Craft";
  image: string;
  alt: string;
  span: "wide" | "tall" | "standard";
}

export const RESTAURANT = {
  isConfigurableSampleData: true,
  brandName: "VAYORA DINING",
  shortName: "VAYORA",
  tagline: "Contemporary Indian Fine Dining",
  heroHeadline: "Where Heritage Meets Silence & Gold",
  heroSubheadline:
    "An intimate sanctuary of elevated vegetarian Indian gastronomy — slow-simmered traditions, botanical artistry, and heartfelt modern hospitality.",
  announcement:
    "Now accepting evening tasting-table reservations & private celebrations — Complimentary artisanal welcome elixir for confirmed bookings.",
  currency: {
    code: "INR",
    symbol: "₹",
    locale: "en-IN",
  },
  contact: {
    locationName: "PB-Perth",
    addressLine1: "42/276 Beaufort Street",
    city: "Perth WA 6000",
    country: "Australia",
    phoneDisplay: "+91 20 6740 8890",
    phoneHref: "tel:+912067408890",
    whatsappNumber: "912067408890",
    email: "concierge@vayoradining.com",
    eventsEmail: "events@vayoradining.com",
    mapEmbedQuery: "42/276 Beaufort Street, Perth WA 6000, Australia",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=42%2F276+Beaufort+Street,+Perth+WA+6000,+Australia",
  },
  hours: [
    { days: "Tuesday – Friday", lunch: "12:30 PM – 3:00 PM", dinner: "7:00 PM – 11:00 PM" },
    { days: "Saturday – Sunday", lunch: "12:00 PM – 3:30 PM", dinner: "6:30 PM – 11:30 PM" },
    { days: "Monday", lunch: "Closed", dinner: "Closed (Private Buyouts Only)" },
  ],
  policies: {
    dressCode: "Smart elegant or formal evening attire is warmly encouraged.",
    dietaryNote:
      "100% vegetarian kitchen. Jain, vegan, and gluten-free adaptations are gladly prepared with advance notice when reserving.",
    reservationNote:
      "Tables are held for 15 minutes past the reserved time. Live seating confirmation is issued by our concierge desk.",
    cateringLeadTime: "Minimum 20 guests; please inquire at least 7 days prior to your celebration.",
    cancellationPolicy:
      "For parties of 6 or more, please notify us at least 24 hours ahead for complimentary rescheduling.",
  },
  social: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    youtube: "https://youtube.com",
  },
  timeSlots: [
    "12:30 PM",
    "1:00 PM",
    "1:30 PM",
    "2:00 PM",
    "7:00 PM",
    "7:30 PM",
    "8:00 PM",
    "8:30 PM",
    "9:00 PM",
    "9:30 PM",
    "10:00 PM",
  ],
  seatingOptions: [
    "Main Dining Room",
    "Candlelit Alcove",
    "Chef's Tasting Counter",
    "Private Dining Salon (8–14 Guests)",
  ],
} as const;

export const STORY_PILLARS = [
  {
    number: "01",
    title: "Heirloom Sourcing",
    description:
      "Single-origin Pampore saffron, wild Himalayan morels, heirloom grains, and seasonal farm produce harvested at peak aroma.",
  },
  {
    number: "02",
    title: "Slow-Fire Craft",
    description:
      "Patience defines our kitchen — 24-hour coal-simmered lentils, hand-pounded spice blends, and clarified aromatics without shortcuts.",
  },
  {
    number: "03",
    title: "Heartfelt Seva",
    description:
      "Inspired by timeless Indian warmth where every guest is received as honored family, paired with quiet, attentive table choreography.",
  },
  {
    number: "04",
    title: "Pure Vegetarian Luxury",
    description:
      "Dedicated exclusively to plant-forward and artisanal dairy gastronomy, crafted with reverence for Jain, vegan, and mindful palates.",
  },
];

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "signature-small-plates",
    label: "Small Plates",
    tagline: "Sculptural beginnings layered with contrast, spice, and botanical brightness.",
    courseNumber: "Course I",
  },
  {
    id: "royal-mains",
    label: "Royal Mains",
    tagline: "Slow-simmered regional classics elevated with precision plating and deep aroma.",
    courseNumber: "Course II",
  },
  {
    id: "heirloom-grains-breads",
    label: "Grains & Breads",
    tagline: "Aged basmati compositions and tandoor-kissed artisanal breads.",
    courseNumber: "Course III",
  },
  {
    id: "artisan-desserts",
    label: "Desserts",
    tagline: "Delicate finishes infused with Kashmiri saffron, cardamom, and rose.",
    courseNumber: "Course IV",
  },
  {
    id: "zero-proof-elixirs",
    label: "Elixirs",
    tagline: "Small-batch smoked botanicals, house syrups, and ceremonial zero-proof pours.",
    courseNumber: "Pairing",
  },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "lotus-stem-tart",
    name: "Lotus Stem Crisp & Wild Berry Chaat",
    subtitle: "Whipped yoghurt snow, dark tamarind glaze, 24k gold leaf",
    category: "signature-small-plates",
    priceINR: 780,
    description:
      "Paper-thin caramelized lotus stem ribbons layered with aerated cardamom yoghurt mousse, aged tamarind reduction, seasonal berries, and ruby pomegranate pearls.",
    ingredients: ["Lotus stem", "Strained yoghurt", "Tamarind", "Wild berries", "Pomegranate", "Edible gold leaf", "Chaat spices"],
    allergens: ["Dairy"],
    dietaryTags: ["Vegetarian", "Gluten-Free", "Chef's Signature"],
    spiceLevel: "Mild",
    pairingSuggestion: "Smoked Kesar & Vetiver Elixir",
    image: "/images/dish-lotus-tart.jpg",
    imageAlt: "Lotus Stem Crisp and Wild Berry Chaat plated on matte charcoal porcelain with gold leaf",
    featured: true,
  },
  {
    id: "jackfruit-galouti",
    name: "Charred Jackfruit Galouti & Saffron Brioche",
    subtitle: "Crisp shallot lace, pomegranate reduction, smoked clove mist",
    category: "signature-small-plates",
    priceINR: 890,
    description:
      "Melt-in-mouth tender jackfruit slow-braised with thirty-two roasted aromatics, pan-seared over saffron-brushed miniature brioche rounds with tart pomegranate gel.",
    ingredients: ["Young jackfruit", "Saffron brioche", "Crispy shallots", "Pomegranate molasses", "Rose petals", "Roasted garam masala"],
    allergens: ["Gluten", "Dairy"],
    dietaryTags: ["Vegetarian", "Chef's Signature"],
    spiceLevel: "Medium",
    pairingSuggestion: "Smoked Kesar & Vetiver Elixir",
    image: "/images/dish-jackfruit-galouti.jpg",
    imageAlt: "Two charred jackfruit galouti medallions resting on saffron brioche with crispy shallots on black slate",
    featured: true,
  },
  {
    id: "heirloom-beet-tiki",
    name: "Smoked Beetroot & Goat Cheese Mille-Feuille",
    subtitle: "Pistachio praline dust, aged Kokum balsamic",
    category: "signature-small-plates",
    priceINR: 760,
    description:
      "Slow-roasted heirloom beetroot compressed into crisp golden layers with whipped artisanal chèvre, crushed Iranian pistachio, and tangy coastal kokum glaze.",
    ingredients: ["Heirloom beetroot", "Artisanal goat cheese", "Pistachio", "Kokum reduction", "Micro-sorrel"],
    allergens: ["Dairy", "Tree Nuts"],
    dietaryTags: ["Vegetarian", "Gluten-Free", "Jain Option"],
    spiceLevel: "Mild",
    pairingSuggestion: "Cardamom & White Peach Spritz",
    image: "/images/dish-lotus-tart.jpg",
    imageAlt: "Layered vegetarian starter with vibrant ruby tones and delicate herb garnish on dark stone",
  },
  {
    id: "truffle-dal-vayora",
    name: "Smoked Black Truffle Dal Vayora",
    subtitle: "24-hour coal-simmered black urad, saffron cream, shaved truffle",
    category: "royal-mains",
    priceINR: 1180,
    description:
      "Our house emblem — whole black urad lentils slow-simmered over glowing charcoal for twenty-four hours, finished with cultured butter, saffron cream swirl, and shaved black truffle.",
    ingredients: ["Black urad lentils", "Cultured butter", "Heirloom tomato", "Kashmiri saffron cream", "Black truffle", "Roasted fenugreek"],
    allergens: ["Dairy"],
    dietaryTags: ["Vegetarian", "Gluten-Free", "Jain Option", "Chef's Signature"],
    spiceLevel: "Mild",
    pairingSuggestion: "Saffron Truffle Kulcha",
    image: "/images/dish-paneer-roulade.jpg",
    imageAlt: "Slow-simmered velvet curry served inside a matte black ceramic vessel with warm golden accents",
    featured: true,
  },
  {
    id: "malai-paneer-roulade",
    name: "Charcoal-Kissed Malai Paneer Roulade",
    subtitle: "Emerald pistachio-cardamom mousse, saffron cashew makhani",
    category: "royal-mains",
    priceINR: 1290,
    description:
      "House-crafted velvet paneer rolled around an aromatic pistachio, green cardamom, and charred herb center, bathed in a silky amber saffron-cashew reduction.",
    ingredients: ["Artisanal paneer", "Pistachio", "Green cardamom", "Cashew nuts", "Saffron", "Fenugreek leaves", "Edible gold leaf"],
    allergens: ["Dairy", "Tree Nuts"],
    dietaryTags: ["Vegetarian", "Gluten-Free", "Jain Option", "Chef's Signature"],
    spiceLevel: "Medium",
    pairingSuggestion: "Kashmiri Gucchi & Aged Saffron Pulao",
    image: "/images/dish-paneer-roulade.jpg",
    imageAlt: "Sliced charcoal-kissed malai paneer roulade with pistachio spiral in amber saffron sauce",
    featured: true,
  },
  {
    id: "charred-aubergine-bharit",
    name: "Ember-Roasted Aubergine & Smoked Peanut Bharit",
    subtitle: "Heirloom millet crisps, cold-pressed sesame oil, garlic-chili oil",
    category: "royal-mains",
    priceINR: 940,
    description:
      "An elevated tribute to Maharashtra's timeless heritage — whole aubergine charred over live embers, folded with toasted peanuts, charred spring greens, and crisp bajra wafers.",
    ingredients: ["Heirloom aubergine", "Roasted peanuts", "Spring onion", "Green chili", "Millet crisps", "Cold-pressed sesame oil"],
    allergens: ["Peanuts", "Sesame"],
    dietaryTags: ["Vegetarian", "Vegan", "Gluten-Free"],
    spiceLevel: "Bold",
    pairingSuggestion: "Heirloom Jowar & Black Garlic Bhakri",
    image: "/images/dish-jackfruit-galouti.jpg",
    imageAlt: "Fire-roasted Indian heirloom vegetarian dish presented on obsidian slate",
  },
  {
    id: "gucchi-saffron-pulao",
    name: "Kashmiri Gucchi & Aged Saffron Pulao",
    subtitle: "Wild Himalayan morels, toasted pine nuts, rose-water steam",
    category: "heirloom-grains-breads",
    priceINR: 1650,
    description:
      "Two-year-aged long-grain basmati sealed under flaky saffron pastry with wild Kashmiri morel mushrooms, caramelized golden shallots, pine nuts, and delicate floral hydrosol.",
    ingredients: ["Aged basmati rice", "Himalayan gucchi morels", "Pampore saffron", "Pine nuts", "Rose water", "Clarified ghee", "Whole spices"],
    allergens: ["Dairy", "Tree Nuts"],
    dietaryTags: ["Vegetarian", "Gluten-Free", "Chef's Signature"],
    spiceLevel: "Mild",
    pairingSuggestion: "Smoked Black Truffle Dal Vayora",
    image: "/images/dish-gucchi-pulao.jpg",
    imageAlt: "Kashmiri Gucchi and Aged Saffron Pulao served in a matte black stone handi with antique brass lid",
    featured: true,
  },
  {
    id: "truffle-kulcha",
    name: "Wild Mushroom & Truffle Butter Kulcha",
    subtitle: "Flaky tandoor leavened bread, aged cheddar snow, sea salt",
    category: "heirloom-grains-breads",
    priceINR: 520,
    description:
      "Hand-stretched sourdough kulcha stuffed with sautéed forest mushrooms and caramelized leek, blistered in our clay tandoor and brushed with black truffle ghee.",
    ingredients: ["Refined wheat flour", "Forest mushrooms", "Aged cheddar", "Black truffle ghee", "Flaky sea salt", "Coriander"],
    allergens: ["Gluten", "Dairy"],
    dietaryTags: ["Vegetarian"],
    spiceLevel: "Mild",
    pairingSuggestion: "Smoked Black Truffle Dal Vayora",
    image: "/images/dish-jackfruit-galouti.jpg",
    imageAlt: "Artisanal flaky flatbread accompaniment with delicate herbs",
  },
  {
    id: "pistachio-rasmalai",
    name: "Saffron Pistachio Tres Leches Rasmalai",
    subtitle: "Spun golden sugar tuile, rose petals, 24k gold leaf",
    category: "artisan-desserts",
    priceINR: 690,
    description:
      "Our signature couture finale — pillowy cardamom sponge steeped in three infusions of saffron, roasted pistachio, and evaporated milk, crowned with delicate spun sugar.",
    ingredients: ["Milk solids", "Pampore saffron", "Roasted pistachios", "Green cardamom", "Damask rose petals", "Spun sugar", "Edible gold leaf"],
    allergens: ["Dairy", "Tree Nuts", "Gluten"],
    dietaryTags: ["Vegetarian", "Chef's Signature"],
    spiceLevel: "Sweet",
    pairingSuggestion: "Single-Origin Filter Kaapi Affogato",
    image: "/images/dish-pistachio-rasmalai.jpg",
    imageAlt: "Saffron Pistachio Tres Leches Rasmalai with spun sugar tuile, rose petals, and 24k gold leaf",
    featured: true,
  },
  {
    id: "smoked-kesar-elixir",
    name: "Smoked Kesar & Vetiver Elixir",
    subtitle: "Zero-proof saffron infusion, blood orange, aromatic smoke",
    category: "zero-proof-elixirs",
    priceINR: 540,
    description:
      "A luminous amber zero-proof aperitif uniting Kashmiri saffron threads, wild khus (vetiver) distillate, clarified blood orange, and a whisper of charred cinnamon smoke.",
    ingredients: ["Pampore saffron", "Vetiver (khus) hydrosol", "Blood orange", "Cinnamon smoke", "Cane nectar"],
    allergens: [],
    dietaryTags: ["Vegetarian", "Vegan", "Gluten-Free", "Jain Option", "Chef's Signature"],
    spiceLevel: "Refreshing",
    pairingSuggestion: "Lotus Stem Crisp & Wild Berry Chaat",
    image: "/images/dish-saffron-elixir.jpg",
    imageAlt: "Smoked Kesar and Vetiver Elixir glowing amber in a crystal coupe glass with rising smoke",
    featured: true,
  },
];

export const EXPERIENCES_AND_OFFERS: ExperienceOffer[] = [
  {
    id: "seven-course-tasting",
    eyebrow: "Signature Evening Ritual",
    title: "The Golden Arc — Seven-Course Tasting",
    priceNote: "₹4,200 per guest (excludes taxes)",
    description:
      "A curated chronological journey across India's culinary regions — from amuse-bouche chaat pearls and coal-smoked dals to artisanal saffron desserts, paired with botanical elixirs.",
    highlights: [
      "Seven handcrafted vegetarian courses",
      "Optional Jain & vegan tasting choreography",
      "Zero-proof botanical pairing available (+₹1,600)",
      "Advance table reservation recommended",
    ],
    ctaLabel: "Reserve Tasting Table",
    ctaHref: "/reservations",
  },
  {
    id: "midday-royal-table",
    eyebrow: "Weekday Lunch Edition",
    title: "Executive Heritage Lunch",
    priceNote: "₹1,650 per guest · Tue–Fri",
    description:
      "A composed three-course business or leisure luncheon celebrating comforting slow-simmered dishes, crisp small plates, heirloom breads, and artisanal dessert.",
    highlights: [
      "Choice of starter, royal main & dessert",
      "Complimentary welcome kokum-saffron cooler",
      "Quiet acoustics & swift 60-minute service",
    ],
    ctaLabel: "Book Weekday Lunch",
    ctaHref: "/reservations",
  },
  {
    id: "celebration-privilege",
    eyebrow: "Occasions & Milestones",
    title: "Anniversary & Celebration Table",
    priceNote: "Complimentary curation with booking",
    description:
      "Elevate birthdays, anniversaries, and proposals with bespoke printed keepsake menus, floral table styling, and a personalized gold-leaf dessert presentation.",
    highlights: [
      "Reserved candlelit alcove seating",
      "Personalized calligraphy menu card",
      "Chef's celebratory mithai & sparkler finish",
    ],
    ctaLabel: "Plan Your Evening",
    ctaHref: "/reservations",
  },
];

export const WHY_CHOOSE_VAYORA = [
  {
    number: "01",
    title: "100% Vegetarian Fine Dining",
    description: "Every broth, stock, reduction, and dessert is crafted exclusively within a pure vegetarian kitchen honoring Jain and vegan sensibilities.",
  },
  {
    number: "02",
    title: "Uncompromising Ingredient Provenance",
    description: "We partner directly with heirloom spice growers, orchardists, and small-batch dairy artisans across India.",
  },
  {
    number: "03",
    title: "Intimate Acoustic Architecture",
    description: "Matte charcoal acoustics, candlelight, and generous table spacing ensure effortless private conversation.",
  },
  {
    number: "04",
    title: "Bespoke Event & Catering Mastery",
    description: "From 12-guest private boardroom dinners to 300-guest luxury celebrations delivered with full brass serviceware.",
  },
  {
    number: "05",
    title: "VAYORA Assistant",
    description: "Instant rule-based guidance on menu courses, signature dishes, allergens, hours, services, and booking links — right in your browser.",
  },
  {
    number: "06",
    title: "Warm, Unhurried Hospitality",
    description: "Attentive table pacing shaped around your evening — never rushed, deeply personal, effortlessly refined.",
  },
];

export const PRIVATE_SPACES: PrivateSpace[] = [
  {
    id: "obsidian-salon",
    name: "The Obsidian Salon",
    capacity: "8 – 14 Guests",
    setting: "Private Monolithic Marble Table",
    description:
      "Enclosed behind fluted smoked-glass doors, complete with dedicated butler service, custom lighting mood, and bespoke tasting menus printed with your guest names.",
    features: ["Dedicated sommelier & steward", "Bespoke printed menus", "Integrated AV for presentations", "Custom floral styling on request"],
  },
  {
    id: "gilded-room",
    name: "The Gilded Dining Room",
    capacity: "18 – 36 Guests",
    setting: "Semi-Private Celebration Wing",
    description:
      "Designed for milestone anniversaries, intimate engagement dinners, and executive hosting with curated live-plated courses and signature zero-proof elixir bars.",
    features: ["Private arrival foyer", "Multi-course plated or family-style feasts", "Live zero-proof elixir station", "Dedicated event coordinator"],
  },
];

export const CATERING_PACKAGES: CateringPackage[] = [
  {
    id: "classic-celebration",
    tier: "Tier I",
    title: "Classic Heritage Feast",
    minGuests: 20,
    pricePerGuestNote: "Custom quote on inquiry",
    summary: "Ideal for intimate family gatherings, pujas, and executive luncheons hosted at your venue.",
    inclusions: [
      "2 artisanal small plates & 1 welcome cooler",
      "3 signature royal mains & aged pulao",
      "Assorted tandoor breads & accompaniments",
      "1 heritage dessert selection",
    ],
  },
  {
    id: "royal-vayora-feast",
    tier: "Tier II · Most Requested",
    title: "The Royal Vayora Experience",
    minGuests: 40,
    pricePerGuestNote: "Custom quote on inquiry",
    summary: "Complete luxury catering featuring hammered brass presentation, live stations, and uniformed hospitality stewards.",
    inclusions: [
      "4 sculptural small plates with live chaat counter",
      "4 slow-simmered royal mains & gucchi pulao",
      "Artisanal saffron-infused dessert quartet",
      "Brass chafing setup, linen & service team",
    ],
    featured: true,
  },
  {
    id: "celebration-at-vayora",
    tier: "In-House Buyout",
    title: "Celebration at Vayora",
    minGuests: 20,
    pricePerGuestNote: "Custom quote on inquiry",
    summary: "Host your occasion entirely inside our matte-black and gold dining sanctuary with curated lighting, florals, and bespoke tasting service.",
    inclusions: [
      "Exclusive salon or full restaurant reservation",
      "Multi-course plated menu or royal thali service",
      "Curated zero-proof elixir pairing bar",
      "Candlelight styling & personalized keepsake menus",
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    quote:
      "Every course arrives like a quiet work of art. The Smoked Black Truffle Dal and Saffron Pistachio Rasmalai redefined what vegetarian fine dining feels like.",
    guestName: "Ananya Deshmukh",
    occasion: "Anniversary Dinner · Configurable Guest Review",
    rating: 5,
  },
  {
    id: "t2",
    quote:
      "From the candlelit calm to the attentiveness toward our Jain dietary requests, VAYORA carried warmth and restraint in equal measure.",
    guestName: "Rohan & Meera Kulkarni",
    occasion: "Private Family Celebration · Configurable Guest Review",
    rating: 5,
  },
  {
    id: "t3",
    quote:
      "We hosted our executive leadership dinner in The Obsidian Salon. Unhurried pacing, remarkable elixirs, and unforgettable plating made it our finest evening in the city.",
    guestName: "Vikramaditya Mehta",
    occasion: "Corporate Hosting · Configurable Guest Review",
    rating: 5,
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    title: "Lotus Stem Crisp & Wild Berry Chaat",
    category: "Cuisine",
    image: "/images/dish-lotus-tart.jpg",
    alt: "Lotus stem crisp and wild berry chaat topped with 24k gold leaf",
    span: "standard",
  },
  {
    id: "g2",
    title: "Charcoal-Kissed Malai Paneer Roulade",
    category: "Cuisine",
    image: "/images/dish-paneer-roulade.jpg",
    alt: "Sliced malai paneer roulade with pistachio filling in saffron sauce",
    span: "wide",
  },
  {
    id: "g3",
    title: "Bespoke Event & Brass Table Styling",
    category: "Private Dining",
    image: "/images/gallery-catering.jpg",
    alt: "Luxury catering banquet on black marble with hammered antique brass vessels",
    span: "standard",
  },
  {
    id: "g4",
    title: "Kashmiri Gucchi & Aged Saffron Pulao",
    category: "Ambience",
    image: "/images/dish-gucchi-pulao.jpg",
    alt: "Kashmiri Gucchi and aged saffron pulao in matte black stone handi with brass lid",
    span: "standard",
  },
  {
    id: "g5",
    title: "Smoked Kesar & Vetiver Elixir",
    category: "Craft",
    image: "/images/dish-saffron-elixir.jpg",
    alt: "Amber saffron and vetiver zero-proof cocktail in a crystal coupe with smoke",
    span: "standard",
  },
  {
    id: "g6",
    title: "Charred Jackfruit Galouti",
    category: "Cuisine",
    image: "/images/dish-jackfruit-galouti.jpg",
    alt: "Charred jackfruit galouti on miniature saffron brioche discs",
    span: "standard",
  },
  {
    id: "g7",
    title: "Saffron Pistachio Tres Leches Rasmalai",
    category: "Craft",
    image: "/images/dish-pistachio-rasmalai.jpg",
    alt: "Saffron pistachio rasmalai dessert with spun golden sugar tuile",
    span: "wide",
  },
];

export const FAQS: FAQItem[] = [
  {
    question: "Is VAYORA DINING exclusively vegetarian?",
    answer:
      "Yes. Our entire kitchen is 100% vegetarian. We gladly craft Jain (no onion, no garlic, no root vegetables), vegan, and gluten-free variations with advance notice during reservation.",
  },
  {
    question: "How far in advance should I reserve a table?",
    answer:
      "For weekday dining, reserving 24–48 hours ahead is ideal. For Friday through Sunday evenings, the Chef's Tasting Table, or The Obsidian Salon, we recommend booking at least 5–7 days prior.",
  },
  {
    question: "Do you offer allergen information for each dish?",
    answer:
      "Yes. Common allergens including dairy, tree nuts, peanuts, gluten, and sesame are listed on every menu item and summarized through VAYORA Assistant. Please inform your steward of any severe allergies upon arrival.",
  },
  {
    question: "Can we host private dinners or off-site catering?",
    answer:
      "Certainly. Private dining is available for 8–36 guests in-house, and customized off-site catering starts from 20 guests with a minimum of 7 days' lead time.",
  },
  {
    question: "What is the dress code and parking arrangement?",
    answer:
      "Smart elegant or formal evening attire is warmly encouraged. Street and nearby parking details for Beaufort Street, Perth can be confirmed with our team prior to arrival.",
  },
];

/* --------------------------------------------------------------------------
 * Configurable Gift Voucher Settings (Sample Amounts & Policies)
 * Update amounts, validity, and terms to match the client's final offering.
 * -------------------------------------------------------------------------- */
export interface GiftVoucherAmountOption {
  value: number;
  label: string;
  tagline: string;
  featured?: boolean;
}

export const GIFT_VOUCHER_CONFIG = {
  isSampleConfigurable: true,
  minCustomAmount: 500,
  maxCustomAmount: 50000,
  validityNote: "Validity period & redemption terms are confirmed upon issuance by our concierge.",
  amounts: [
    {
      value: 500,
      label: "₹500",
      tagline: "A thoughtful token of warmth for artisanal elixirs & small plates.",
    },
    {
      value: 1000,
      label: "₹1,000",
      tagline: "Ideal for an intimate starter, dessert, or celebratory pairing.",
    },
    {
      value: 2000,
      label: "₹2,000",
      tagline: "A gracious gesture toward a composed lunch or dinner for two.",
      featured: true,
    },
    {
      value: 5000,
      label: "₹5,000",
      tagline: "Our signature luxury gifting tier for unforgettable tasting evenings.",
    },
  ] as GiftVoucherAmountOption[],
  howItWorks: [
    {
      step: "01",
      title: "Select Value & Finish",
      description:
        "Choose a sample denomination (₹500 – ₹5,000) or enter a custom amount, then pick your preferred Ivory & Gold or Obsidian & Gold card presentation.",
    },
    {
      step: "02",
      title: "Personalize Your Keepsake",
      description:
        "Add the recipient's name, your name, recipient email, and a heartfelt message. Watch your digital voucher preview update instantaneously.",
    },
    {
      step: "03",
      title: "Enquire via WhatsApp",
      description:
        "Send the pre-formatted enquiry directly to our restaurant concierge on WhatsApp. Our team confirms availability, payment instructions, and delivery personally.",
    },
  ],
  whyPerfectGifts: [
    {
      number: "01",
      title: "Timeless Shared Experience",
      description:
        "Gift an unhurried evening of candlelight, aroma, and conversation rather than an ordinary object.",
    },
    {
      number: "02",
      title: "Pure Vegetarian & Inclusive",
      description:
        "Crafted in a 100% vegetarian kitchen with Jain, vegan, and gluten-free care — welcoming every guest gracefully.",
    },
    {
      number: "03",
      title: "Refined Presentation",
      description:
        "Personalize with the recipient's name and a bespoke note, coordinated by our concierge for digital or in-person gifting.",
    },
    {
      number: "04",
      title: "Effortless Occasions",
      description:
        "Thoughtfully suited for weddings, anniversaries, Diwali & festive gifting, birthdays, and executive appreciation.",
    },
  ],
  faqs: [
    {
      question: "Does clicking 'Enquire on WhatsApp' purchase or issue a voucher immediately?",
      answer:
        "No. Submitting an enquiry only opens a pre-formatted WhatsApp message to our concierge desk. No online payment is collected here, and no voucher is issued until confirmed by our restaurant team.",
    },
    {
      question: "Are the listed voucher amounts fixed?",
      answer:
        "The ₹500, ₹1,000, ₹2,000, and ₹5,000 tiers shown on this page are configurable sample amounts. You can also enter a custom amount within the enquiry form, and our team will confirm available denominations.",
    },
    {
      question: "How are confirmed vouchers delivered?",
      answer:
        "Once payment and details are confirmed directly with our team, delivery options (digital e-voucher via email/WhatsApp or physical keepsake envelope at the restaurant) will be arranged by the concierge.",
    },
    {
      question: "Can the recipient use the voucher for dietary-specific tasting menus?",
      answer:
        "Yes — subject to confirmation of final redemption terms at issuance. Our kitchen welcomes Jain, vegan, and gluten-free adaptations with advance notice when reserving a table.",
    },
  ],
  terms: [
    "Sample denominations (₹500, ₹1,000, ₹2,000, ₹5,000, or Custom) are illustrative and subject to final confirmation by VAYORA DINING.",
    "Submitting a WhatsApp enquiry does not constitute a completed purchase, reservation, or issued gift voucher.",
    "Official voucher codes, validity periods, blackout dates (if any), and exact redemption policies are shared directly upon confirmation by our concierge team.",
    "Vouchers are intended for dine-in experiences at VAYORA DINING unless explicitly confirmed otherwise in writing at the time of issuance.",
    "For lost voucher assistance or balance queries after issuance, please contact our concierge desk with your original recipient details.",
  ],
};
