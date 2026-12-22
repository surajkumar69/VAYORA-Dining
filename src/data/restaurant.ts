/**
 * ============================================================================
 * VAYORA DINING — Single Source of Truth (Configurable Restaurant Data)
 * ============================================================================
 * Replace the sample menu items, USD prices, hours, and policies below with
 * client-approved final details prior to production launch. Both the website
 * UI and the static VAYORA Assistant read strictly from this file.
 */

export type FoodType = "veg" | "non-veg";

export type MenuCategoryId =
  // Vegetarian Categories
  | "veg-starters"
  | "veg-mains"
  | "veg-breads"
  | "veg-rice-biryani"
  | "veg-desserts"
  | "veg-beverages"
  // Non-Vegetarian Categories
  | "nonveg-starters"
  | "nonveg-chicken"
  | "nonveg-mutton"
  | "nonveg-seafood"
  | "nonveg-mains"
  | "nonveg-biryani";

export interface MenuItem {
  id: string;
  name: string;
  subtitle: string;
  foodType: FoodType;
  category: MenuCategoryId;
  priceUSD: number;
  description: string;
  ingredients: string[];
  allergens: string[];
  dietaryTags: Array<
    "Vegetarian" | "Non-Vegetarian" | "Vegan" | "Jain Option" | "Gluten-Free" | "Chef's Signature"
  >;
  spiceLevel: "Mild" | "Medium" | "Bold" | "Sweet" | "Refreshing";
  pairingSuggestion: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export interface MenuCategory {
  id: MenuCategoryId;
  foodType: FoodType;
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
  copyrightYear: 2016,
  heroHeadline: "Where Heritage Meets Light & Obsidian",
  heroSubheadline:
    "An intimate sanctuary of elevated vegetarian and non-vegetarian Indian gastronomy — slow-simmered traditions, botanical artistry, and heartfelt modern hospitality.",
  announcement:
    "Now accepting evening tasting-table reservations & private celebrations — Call our concierge directly.",
  currency: {
    code: "USD",
    symbol: "$",
    locale: "en-US",
  },
  contact: {
    locationName: "PB-Perth",
    addressLine1: "42/276 Beaufort Street",
    city: "Perth WA 6000",
    country: "Australia",
    // Voice calling ONLY — never used for WhatsApp
    phoneDisplay: "+61 8766 62810",
    phoneHref: "tel:+61876662810",
    email: "concierge@vayoradining.com",
    eventsEmail: "events@vayoradining.com",
    mapEmbedQuery: "42/276 Beaufort Street, Perth WA 6000, Australia",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=42%2F276+Beaufort+Street,+Perth+WA+6000,+Australia",
  },
  hours: [
    { days: "Tuesday – Friday", lunch: "12:30 PM – 3:00 PM", dinner: "7:00 PM – 11:00 PM" },
    { days: "Saturday – Sunday", lunch: "12:00 PM – 3:30 PM", dinner: "6:30 PM – 11:30 PM" },
    { days: "Monday", lunch: "Closed", dinner: "Closed (Private Buyouts Only)" },
  ],
  policies: {
    dressCode: "Smart elegant or formal evening attire is warmly encouraged.",
    dietaryNote:
      "We proudly serve both vegetarian and non-vegetarian contemporary Indian cuisine. Jain, vegan, and gluten-free adaptations are gladly prepared with advance notice.",
    reservationNote:
      "Tables are held for 15 minutes past the reserved time. Live seating confirmation is issued directly by our concierge desk.",
    cateringLeadTime:
      "Minimum 20 guests; please enquire at least 7 days prior to your celebration.",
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
      "Single-origin saffron, wild Himalayan morels, coastal seafood, heritage cuts, and seasonal produce harvested at peak flavour.",
  },
  {
    number: "02",
    title: "Slow-Fire Craft",
    description:
      "Patience defines our kitchen — 24-hour coal-simmered lentils, slow-braised curries, hand-pounded spice blends, and clay-oven roasting.",
  },
  {
    number: "03",
    title: "Heartfelt Seva",
    description:
      "Inspired by timeless Indian warmth where every guest is received as honored family, paired with quiet, attentive table choreography.",
  },
  {
    number: "04",
    title: "Veg & Non-Veg Excellence",
    description:
      "Dedicated craftsmanship across both vegetarian and non-vegetarian Indian traditions, thoughtfully accommodating Jain, vegan, and gluten-free guests.",
  },
];

export const MENU_CATEGORIES: MenuCategory[] = [
  // Vegetarian Categories
  {
    id: "veg-starters",
    foodType: "veg",
    label: "Starters",
    tagline: "Sculptural vegetarian beginnings layered with texture, spice, and brightness.",
    courseNumber: "Vegetarian",
  },
  {
    id: "veg-mains",
    foodType: "veg",
    label: "Main Course",
    tagline: "Slow-simmered vegetarian classics elevated with precision plating and deep aroma.",
    courseNumber: "Vegetarian",
  },
  {
    id: "veg-breads",
    foodType: "veg",
    label: "Indian Breads",
    tagline: "Flaky tandoor-kissed artisanal kulchas and heirloom grain flatbreads.",
    courseNumber: "Vegetarian",
  },
  {
    id: "veg-rice-biryani",
    foodType: "veg",
    label: "Rice & Biryani",
    tagline: "Aged basmati rice infused with saffron, wild morels, and fragrant spices.",
    courseNumber: "Vegetarian",
  },
  {
    id: "veg-desserts",
    foodType: "veg",
    label: "Desserts",
    tagline: "Delicate finishes infused with Kashmiri saffron, cardamom, and rose.",
    courseNumber: "Vegetarian",
  },
  {
    id: "veg-beverages",
    foodType: "veg",
    label: "Beverages",
    tagline: "Small-batch smoked botanicals, house syrups, and ceremonial zero-proof pours.",
    courseNumber: "Vegetarian",
  },
  // Non-Vegetarian Categories
  {
    id: "nonveg-starters",
    foodType: "non-veg",
    label: "Non-Vegetarian Starters",
    tagline: "Charcoal-kissed kebabs and spiced coastal small plates from the clay oven.",
    courseNumber: "Non-Vegetarian",
  },
  {
    id: "nonveg-chicken",
    foodType: "non-veg",
    label: "Chicken Specialties",
    tagline: "Tandoor-roasted poultry simmered in velvety heirloom tomato and spice reductions.",
    courseNumber: "Non-Vegetarian",
  },
  {
    id: "nonveg-mutton",
    foodType: "non-veg",
    label: "Mutton Specialties",
    tagline: "Slow-braised royal lamb and goat preparations steeped in aromatic whole spices.",
    courseNumber: "Non-Vegetarian",
  },
  {
    id: "nonveg-seafood",
    foodType: "non-veg",
    label: "Seafood",
    tagline: "Coastal-inspired tiger prawns and delicately spiced ocean catches.",
    courseNumber: "Non-Vegetarian",
  },
  {
    id: "nonveg-mains",
    foodType: "non-veg",
    label: "Non-Vegetarian Main Course",
    tagline: "Rich regional gravies honoring North and South Indian culinary heritage.",
    courseNumber: "Non-Vegetarian",
  },
  {
    id: "nonveg-biryani",
    foodType: "non-veg",
    label: "Biryani",
    tagline: "Dum-sealed fragrant basmati layered with tender saffron-marinated meats.",
    courseNumber: "Non-Vegetarian",
  },
];

/**
 * Sample menu items — replace with client-approved dish names and USD pricing.
 */
export const MENU_ITEMS: MenuItem[] = [
  // ================= VEGETARIAN =================
  {
    id: "lotus-stem-tart",
    name: "Lotus Stem Crisp & Wild Berry Chaat",
    subtitle: "Whipped yoghurt snow, dark tamarind glaze, 24k gold leaf",
    foodType: "veg",
    category: "veg-starters",
    priceUSD: 18,
    description:
      "Paper-thin caramelized lotus stem ribbons layered with aerated cardamom yoghurt mousse, aged tamarind reduction, seasonal berries, and ruby pomegranate pearls.",
    ingredients: ["Lotus stem", "Strained yoghurt", "Tamarind", "Wild berries", "Pomegranate", "Edible gold leaf"],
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
    foodType: "veg",
    category: "veg-starters",
    priceUSD: 19,
    description:
      "Melt-in-mouth tender jackfruit slow-braised with thirty-two roasted aromatics, pan-seared over saffron-brushed miniature brioche rounds with tart pomegranate gel.",
    ingredients: ["Young jackfruit", "Saffron brioche", "Crispy shallots", "Pomegranate molasses", "Rose petals"],
    allergens: ["Gluten", "Dairy"],
    dietaryTags: ["Vegetarian"],
    spiceLevel: "Medium",
    pairingSuggestion: "Smoked Kesar & Vetiver Elixir",
    image: "/images/dish-jackfruit-galouti.jpg",
    imageAlt: "Two charred jackfruit galouti medallions resting on saffron brioche with crispy shallots on black slate",
  },
  {
    id: "truffle-dal-vayora",
    name: "Smoked Black Truffle Dal Vayora",
    subtitle: "24-hour coal-simmered black urad, saffron cream, shaved truffle",
    foodType: "veg",
    category: "veg-mains",
    priceUSD: 24,
    description:
      "Whole black urad lentils slow-simmered over glowing charcoal for twenty-four hours, finished with cultured butter, saffron cream swirl, and shaved black truffle.",
    ingredients: ["Black urad lentils", "Cultured butter", "Heirloom tomato", "Saffron cream", "Black truffle"],
    allergens: ["Dairy"],
    dietaryTags: ["Vegetarian", "Gluten-Free", "Jain Option"],
    spiceLevel: "Mild",
    pairingSuggestion: "Wild Mushroom & Truffle Kulcha",
    image: "/images/dish-paneer-roulade.jpg",
    imageAlt: "Slow-simmered velvet lentil dish served in dark artisanal ceramic vessel",
  },
  {
    id: "malai-paneer-roulade",
    name: "Charcoal-Kissed Malai Paneer Roulade",
    subtitle: "Emerald pistachio-cardamom mousse, saffron cashew makhani",
    foodType: "veg",
    category: "veg-mains",
    priceUSD: 26,
    description:
      "House-crafted velvet paneer rolled around an aromatic pistachio, green cardamom, and charred herb center, bathed in a silky amber saffron-cashew reduction.",
    ingredients: ["Artisanal paneer", "Pistachio", "Green cardamom", "Cashew nuts", "Saffron", "Fenugreek"],
    allergens: ["Dairy", "Tree Nuts"],
    dietaryTags: ["Vegetarian", "Gluten-Free", "Jain Option", "Chef's Signature"],
    spiceLevel: "Medium",
    pairingSuggestion: "Kashmiri Gucchi & Aged Saffron Pulao",
    image: "/images/dish-paneer-roulade.jpg",
    imageAlt: "Sliced charcoal-kissed malai paneer roulade with pistachio spiral in amber saffron sauce",
    featured: true,
  },
  {
    id: "truffle-kulcha",
    name: "Wild Mushroom & Truffle Butter Kulcha",
    subtitle: "Flaky tandoor leavened bread, aged cheddar snow, sea salt",
    foodType: "veg",
    category: "veg-breads",
    priceUSD: 11,
    description:
      "Hand-stretched sourdough kulcha stuffed with sautéed forest mushrooms and caramelized leek, blistered in our clay tandoor and brushed with black truffle ghee.",
    ingredients: ["Refined wheat flour", "Forest mushrooms", "Aged cheddar", "Black truffle ghee", "Sea salt"],
    allergens: ["Gluten", "Dairy"],
    dietaryTags: ["Vegetarian"],
    spiceLevel: "Mild",
    pairingSuggestion: "Smoked Black Truffle Dal Vayora",
    image: "/images/dish-jackfruit-galouti.jpg",
    imageAlt: "Artisanal flaky tandoor bread accompaniment on dark stone",
  },
  {
    id: "gucchi-saffron-pulao",
    name: "Kashmiri Gucchi & Aged Saffron Pulao",
    subtitle: "Wild Himalayan morels, toasted pine nuts, rose-water steam",
    foodType: "veg",
    category: "veg-rice-biryani",
    priceUSD: 32,
    description:
      "Two-year-aged long-grain basmati sealed under flaky saffron pastry with wild Kashmiri morel mushrooms, caramelized golden shallots, pine nuts, and delicate floral steam.",
    ingredients: ["Aged basmati rice", "Himalayan gucchi morels", "Saffron", "Pine nuts", "Rose water", "Ghee"],
    allergens: ["Dairy", "Tree Nuts"],
    dietaryTags: ["Vegetarian", "Gluten-Free", "Chef's Signature"],
    spiceLevel: "Mild",
    pairingSuggestion: "Smoked Black Truffle Dal Vayora",
    image: "/images/dish-gucchi-pulao.jpg",
    imageAlt: "Kashmiri Gucchi and Aged Saffron Pulao served in a matte black stone handi with antique brass lid",
    featured: true,
  },
  {
    id: "pistachio-rasmalai",
    name: "Saffron Pistachio Tres Leches Rasmalai",
    subtitle: "Spun golden sugar tuile, rose petals, 24k gold leaf",
    foodType: "veg",
    category: "veg-desserts",
    priceUSD: 16,
    description:
      "Pillowy cardamom sponge steeped in three infusions of saffron, roasted pistachio, and evaporated milk, crowned with delicate spun sugar and rose petals.",
    ingredients: ["Milk solids", "Pampore saffron", "Roasted pistachios", "Cardamom", "Rose petals", "Spun sugar"],
    allergens: ["Dairy", "Tree Nuts", "Gluten"],
    dietaryTags: ["Vegetarian", "Chef's Signature"],
    spiceLevel: "Sweet",
    pairingSuggestion: "Smoked Kesar & Vetiver Elixir",
    image: "/images/dish-pistachio-rasmalai.jpg",
    imageAlt: "Saffron Pistachio Tres Leches Rasmalai with spun golden sugar tuile, rose petals, and 24k gold leaf",
  },
  {
    id: "smoked-kesar-elixir",
    name: "Smoked Kesar & Vetiver Elixir",
    subtitle: "Zero-proof saffron infusion, blood orange, aromatic smoke",
    foodType: "veg",
    category: "veg-beverages",
    priceUSD: 14,
    description:
      "A luminous amber zero-proof aperitif uniting Kashmiri saffron threads, wild vetiver distillate, clarified blood orange, and a whisper of charred cinnamon smoke.",
    ingredients: ["Pampore saffron", "Vetiver (khus) hydrosol", "Blood orange", "Cinnamon smoke", "Cane nectar"],
    allergens: [],
    dietaryTags: ["Vegetarian", "Vegan", "Gluten-Free", "Jain Option"],
    spiceLevel: "Refreshing",
    pairingSuggestion: "Lotus Stem Crisp & Wild Berry Chaat",
    image: "/images/dish-saffron-elixir.jpg",
    imageAlt: "Smoked Kesar and Vetiver Elixir glowing amber in a crystal coupe glass with rising smoke",
  },

  // ================= NON-VEGETARIAN =================
  {
    id: "angara-chicken-tikka",
    name: "Smoked Cardamom Chicken Tikka",
    subtitle: "Charcoal-grilled morsels, saffron yoghurt marinade, mint chutney",
    foodType: "non-veg",
    category: "nonveg-starters",
    priceUSD: 22,
    description:
      "Free-range chicken thighs marinated overnight in strained yoghurt, green cardamom, charred garlic, and Kashmiri chili, blistered cleanly inside our clay tandoor.",
    ingredients: ["Chicken thigh", "Strained yoghurt", "Kashmiri chili", "Green cardamom", "Charred garlic", "Mint"],
    allergens: ["Dairy"],
    dietaryTags: ["Non-Vegetarian", "Gluten-Free"],
    spiceLevel: "Medium",
    pairingSuggestion: "Smoked Kesar & Vetiver Elixir",
    image: "/images/dish-butter-chicken.jpg",
    imageAlt: "Charcoal-grilled Indian spiced chicken appetizer served with warm saffron glaze",
  },
  {
    id: "smoked-butter-chicken",
    name: "Smoked Butter Chicken Supreme",
    subtitle: "Tandoor-charred chicken, heirloom tomato-cashew makhani, kasuri methi",
    foodType: "non-veg",
    category: "nonveg-chicken",
    priceUSD: 28,
    description:
      "Our signature royal chicken course — smoky tandoor-seared chicken nestled in a velvety roasted tomato, cashew, and cultured butter sauce scented with toasted fenugreek.",
    ingredients: ["Chicken", "Heirloom tomato", "Cashew nuts", "Cultured butter", "Cream", "Fenugreek leaves"],
    allergens: ["Dairy", "Tree Nuts"],
    dietaryTags: ["Non-Vegetarian", "Gluten-Free", "Chef's Signature"],
    spiceLevel: "Mild",
    pairingSuggestion: "Wild Mushroom & Truffle Butter Kulcha",
    image: "/images/dish-butter-chicken.jpg",
    imageAlt: "Smoked Butter Chicken Supreme in velvety amber-crimson sauce inside obsidian ceramic bowl",
    featured: true,
  },
  {
    id: "kashmiri-lamb-rogan-josh",
    name: "Kashmiri Lamb Rogan Josh",
    subtitle: "Slow-braised lamb shank, crimson Kashmiri chili & saffron reduction",
    foodType: "non-veg",
    category: "nonveg-mutton",
    priceUSD: 34,
    description:
      "Tender bone-in lamb slowly braised over low embers with Kashmiri red chilies, fennel, dry ginger, saffron threads, and aromatic whole spices.",
    ingredients: ["Lamb", "Kashmiri chili", "Saffron", "Fennel seed", "Dry ginger", "Crispy shallots"],
    allergens: [],
    dietaryTags: ["Non-Vegetarian", "Gluten-Free", "Chef's Signature"],
    spiceLevel: "Bold",
    pairingSuggestion: "Awadhi Dum Saffron Biryani",
    image: "/images/dish-lamb-rogan-josh.jpg",
    imageAlt: "Kashmiri Lamb Rogan Josh slow-braised in rich crimson saffron gravy inside a hammered dark handi",
    featured: true,
  },
  {
    id: "tandoori-king-prawns",
    name: "Charred Saffron Tandoori King Prawns",
    subtitle: "Jumbo coastal prawns, saffron-garlic butter, charred lemon",
    foodType: "non-veg",
    category: "nonveg-seafood",
    priceUSD: 36,
    description:
      "Plump jumbo king prawns brushed with saffron-infused garlic butter and coastal spices, flash-charred over live embers for delicate sweetness and smoky depth.",
    ingredients: ["King prawns", "Saffron butter", "Garlic", "Ajwain", "Lemon", "Coastal spices"],
    allergens: ["Shellfish", "Dairy"],
    dietaryTags: ["Non-Vegetarian", "Gluten-Free"],
    spiceLevel: "Medium",
    pairingSuggestion: "Smoked Kesar & Vetiver Elixir",
    image: "/images/dish-tandoori-prawns.jpg",
    imageAlt: "Charred Saffron Tandoori King Prawns plated with lime gel and fennel on matte basalt plate",
  },
  {
    id: "malabar-coast-curry",
    name: "Malabar Spiced Coastal Fish Moilee",
    subtitle: "Fresh white fish, toasted coconut emulsion, curry leaf oil",
    foodType: "non-veg",
    category: "nonveg-mains",
    priceUSD: 32,
    description:
      "Line-caught seasonal white fish gently poached in a delicate golden coconut milk broth tempered with crisp curry leaves, green chili, and crushed black pepper.",
    ingredients: ["Seasonal fish", "Coconut milk", "Curry leaves", "Turmeric", "Ginger", "Green chili"],
    allergens: ["Fish"],
    dietaryTags: ["Non-Vegetarian", "Gluten-Free"],
    spiceLevel: "Mild",
    pairingSuggestion: "Kashmiri Gucchi & Aged Saffron Pulao",
    image: "/images/dish-tandoori-prawns.jpg",
    imageAlt: "Contemporary Indian coastal seafood dish on matte dark plate",
  },
  {
    id: "awadhi-dum-biryani",
    name: "Awadhi Dum Lamb & Saffron Biryani",
    subtitle: "Sealed basmati layers, braised lamb, kewra mist, mint raita",
    foodType: "non-veg",
    category: "nonveg-biryani",
    priceUSD: 35,
    description:
      "Long-grain aged basmati rice and saffron-braised lamb slow-cooked under a sealed pastry lid (dum), finished with fried golden onions, mint, and rose essence.",
    ingredients: ["Aged basmati rice", "Braised lamb", "Saffron", "Ghee", "Caramelized onions", "Mint"],
    allergens: ["Dairy"],
    dietaryTags: ["Non-Vegetarian", "Gluten-Free"],
    spiceLevel: "Medium",
    pairingSuggestion: "Smoked Kesar & Vetiver Elixir",
    image: "/images/dish-gucchi-pulao.jpg",
    imageAlt: "Fragrant saffron-layered dum biryani served in a matte black stone handi with hammered brass lid",
  },
];

export const EXPERIENCES_AND_OFFERS: ExperienceOffer[] = [
  {
    id: "seven-course-tasting",
    eyebrow: "Signature Evening Ritual",
    title: "The Golden Arc — Seven-Course Tasting",
    priceNote: "$95 per guest (excludes taxes)",
    description:
      "A curated journey across India's culinary regions available in both Vegetarian and Non-Vegetarian editions — paired with zero-proof botanical elixirs.",
    highlights: [
      "Vegetarian & Non-Vegetarian tasting options",
      "Optional Jain & vegan choreography",
      "Zero-proof botanical pairing available (+$35)",
      "Advance table reservation recommended",
    ],
    ctaLabel: "Reserve Tasting Table",
    ctaHref: "/reservations",
  },
  {
    id: "midday-royal-table",
    eyebrow: "Weekday Lunch Edition",
    title: "Executive Heritage Lunch",
    priceNote: "$45 per guest · Tue–Fri",
    description:
      "A composed three-course business or leisure luncheon celebrating comforting slow-simmered dishes, crisp small plates, heirloom breads, and artisanal dessert.",
    highlights: [
      "Choice of Veg or Non-Veg starter & main",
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
      "Chef's celebratory mithai finish",
    ],
    ctaLabel: "Plan Your Evening",
    ctaHref: "/reservations",
  },
];

export const WHY_CHOOSE_VAYORA = [
  {
    number: "01",
    title: "Vegetarian & Non-Vegetarian Craft",
    description:
      "Equally devoted to delicate plant-forward Indian classics and slow-braised royal poultry, lamb, and coastal seafood.",
  },
  {
    number: "02",
    title: "Uncompromising Ingredient Provenance",
    description:
      "We partner with heirloom spice growers, orchardists, and trusted local producers across Australia and India.",
  },
  {
    number: "03",
    title: "Intimate Acoustic Architecture",
    description:
      "Warm ivory calm, candlelit obsidian textures, and generous table spacing ensure effortless private conversation.",
  },
  {
    number: "04",
    title: "Bespoke Event & Catering Mastery",
    description:
      "From 12-guest private boardroom dinners to 300-guest luxury celebrations delivered with full brass serviceware.",
  },
  {
    number: "05",
    title: "VAYORA Assistant",
    description:
      "Instant rule-based guidance on veg & non-veg menus, gift vouchers in USD, hours, services, and contact details.",
  },
  {
    number: "06",
    title: "Warm, Unhurried Hospitality",
    description:
      "Attentive table pacing shaped around your evening — never rushed, deeply personal, effortlessly refined.",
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
    features: [
      "Dedicated steward service",
      "Bespoke printed Veg & Non-Veg menus",
      "Integrated AV for presentations",
      "Custom floral styling on request",
    ],
  },
  {
    id: "gilded-room",
    name: "The Gilded Dining Room",
    capacity: "18 – 36 Guests",
    setting: "Semi-Private Celebration Wing",
    description:
      "Designed for milestone anniversaries, intimate engagement dinners, and executive hosting with curated live-plated courses and signature zero-proof elixir bars.",
    features: [
      "Private arrival foyer",
      "Multi-course plated or family-style feasts",
      "Live zero-proof elixir station",
      "Dedicated event coordinator",
    ],
  },
];

export const CATERING_PACKAGES: CateringPackage[] = [
  {
    id: "classic-celebration",
    tier: "Tier I",
    title: "Classic Heritage Feast",
    minGuests: 20,
    pricePerGuestNote: "Custom quote on enquiry",
    summary:
      "Ideal for intimate family gatherings, cultural celebrations, and executive luncheons hosted at your venue.",
    inclusions: [
      "2 artisanal starters (Veg & Non-Veg choices)",
      "3 signature mains & fragrant rice",
      "Assorted tandoor breads & accompaniments",
      "1 heritage dessert selection",
    ],
  },
  {
    id: "royal-vayora-feast",
    tier: "Tier II · Most Requested",
    title: "The Royal Vayora Experience",
    minGuests: 40,
    pricePerGuestNote: "Custom quote on enquiry",
    summary:
      "Complete luxury catering featuring hammered brass presentation, live stations, and uniformed hospitality stewards.",
    inclusions: [
      "4 sculptural starters (Veg & Non-Veg)",
      "4 slow-simmered royal mains & dum biryani",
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
    pricePerGuestNote: "Custom quote on enquiry",
    summary:
      "Host your occasion entirely inside our dual-tone dining sanctuary with curated lighting, florals, and bespoke tasting service.",
    inclusions: [
      "Exclusive salon or full restaurant reservation",
      "Multi-course plated menu or royal feast service",
      "Curated zero-proof elixir pairing bar",
      "Candlelight styling & personalized keepsake menus",
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    quote:
      "From the Smoked Butter Chicken Supreme to the Saffron Pistachio Rasmalai, every course arrives like a quiet work of art.",
    guestName: "Ananya Deshmukh",
    occasion: "Anniversary Dinner · Configurable Guest Review",
    rating: 5,
  },
  {
    id: "t2",
    quote:
      "Our table ordered both the Kashmiri Lamb Rogan Josh and the Malai Paneer Roulade — every guest, vegetarian and non-vegetarian alike, was delighted.",
    guestName: "Rohan & Meera Kulkarni",
    occasion: "Private Family Celebration · Configurable Guest Review",
    rating: 5,
  },
  {
    id: "t3",
    quote:
      "We hosted our executive leadership dinner in The Obsidian Salon. Unhurried pacing, remarkable elixirs, and unforgettable plating made it our finest evening in Perth.",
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
    title: "Smoked Butter Chicken Supreme",
    category: "Cuisine",
    image: "/images/dish-butter-chicken.jpg",
    alt: "Smoked butter chicken in velvety amber sauce with gold-rimmed obsidian bowl",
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
    title: "Kashmiri Lamb Rogan Josh",
    category: "Cuisine",
    image: "/images/dish-lamb-rogan-josh.jpg",
    alt: "Slow-braised Kashmiri lamb rogan josh inside hammered dark vessel",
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
    title: "Charred Saffron Tandoori King Prawns",
    category: "Cuisine",
    image: "/images/dish-tandoori-prawns.jpg",
    alt: "Tandoori king prawns garnished with lime gel and fennel on dark basalt plate",
    span: "wide",
  },
  {
    id: "g7",
    title: "Kashmiri Gucchi & Aged Saffron Pulao",
    category: "Ambience",
    image: "/images/dish-gucchi-pulao.jpg",
    alt: "Kashmiri Gucchi and aged saffron pulao in matte black stone handi with brass lid",
    span: "standard",
  },
  {
    id: "g8",
    title: "Saffron Pistachio Tres Leches Rasmalai",
    category: "Craft",
    image: "/images/dish-pistachio-rasmalai.jpg",
    alt: "Saffron pistachio rasmalai dessert with spun golden sugar tuile",
    span: "wide",
  },
];

export const FAQS: FAQItem[] = [
  {
    question: "Do you serve both vegetarian and non-vegetarian cuisine?",
    answer:
      "Yes. VAYORA DINING offers distinct Vegetarian and Non-Vegetarian menu selections, with standard Veg and Non-Veg indicators on every dish. Jain, vegan, and gluten-free adaptations are also prepared with advance notice.",
  },
  {
    question: "How far in advance should I reserve a table?",
    answer:
      "For weekday dining, reserving 24–48 hours ahead is ideal. For Friday through Sunday evenings, the Chef's Tasting Table, or The Obsidian Salon, we recommend booking at least 5–7 days prior.",
  },
  {
    question: "Do you offer allergen information for each dish?",
    answer:
      "Yes. Common allergens including dairy, tree nuts, shellfish, fish, gluten, and peanuts are listed on every menu item. Please inform your steward of any severe allergies upon arrival.",
  },
  {
    question: "Can we host private dinners or off-site catering?",
    answer:
      "Certainly. Private dining is available for 8–36 guests in-house, and customized off-site catering starts from 20 guests with a minimum of 7 days' lead time.",
  },
  {
    question: "What is the dress code and parking arrangement?",
    answer:
      "Smart elegant or formal evening attire is warmly encouraged. Street and nearby parking details for Beaufort Street, Perth can be confirmed by calling our team prior to arrival.",
  },
];

/* --------------------------------------------------------------------------
 * Configurable Gift Voucher Settings (USD Sample Denominations)
 * -------------------------------------------------------------------------- */
export interface GiftVoucherAmountOption {
  value: number;
  label: string;
  tagline: string;
  featured?: boolean;
}

export const GIFT_VOUCHER_CONFIG = {
  isSampleConfigurable: true,
  minCustomAmount: 25,
  maxCustomAmount: 2000,
  validityNote: "Validity period & redemption terms are confirmed upon issuance by our concierge.",
  amounts: [
    {
      value: 50,
      label: "$50",
      tagline: "A thoughtful token of warmth for artisanal elixirs & starters.",
    },
    {
      value: 100,
      label: "$100",
      tagline: "Ideal for an intimate dinner course or celebratory pairing.",
    },
    {
      value: 200,
      label: "$200",
      tagline: "A gracious gesture toward a composed tasting evening for two.",
      featured: true,
    },
    {
      value: 250,
      label: "$250",
      tagline: "Our signature luxury gifting tier for unforgettable celebrations.",
    },
  ] as GiftVoucherAmountOption[],
  howItWorks: [
    {
      step: "01",
      title: "Select Value & Finish",
      description:
        "Choose a denomination ($50, $100, $200, $250) or enter a custom USD amount, then pick your Ivory & Gold or Obsidian & Gold card design.",
    },
    {
      step: "02",
      title: "Personalize Your Keepsake",
      description:
        "Add the recipient's name, your name, recipient email, and a heartfelt message. Watch your live digital voucher preview update instantaneously.",
    },
    {
      step: "03",
      title: "Enquire With Our Team",
      description:
        "Copy your formatted enquiry summary and call our restaurant directly on +61 8766 62810 or email our concierge to confirm payment and delivery.",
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
      title: "Veg & Non-Veg Dining",
      description:
        "Welcome every palate gracefully — from slow-braised lamb and seafood to elevated vegetarian, Jain, and vegan plates.",
    },
    {
      number: "03",
      title: "Refined Presentation",
      description:
        "Personalize with the recipient's name and a bespoke note, arranged personally by our concierge team.",
    },
    {
      number: "04",
      title: "Effortless Occasions",
      description:
        "Thoughtfully suited for weddings, anniversaries, festive gifting, birthdays, and executive appreciation.",
    },
  ],
  faqs: [
    {
      question: "Does submitting an enquiry purchase or issue a voucher immediately?",
      answer:
        "No. No online payment is collected on this website, and no voucher is issued until our restaurant team confirms payment and details directly with you by phone or email.",
    },
    {
      question: "Are the listed USD voucher amounts fixed?",
      answer:
        "The $50, $100, $200, and $250 tiers shown are configurable sample denominations. You can also select Custom Amount and share your preferred value with our concierge.",
    },
    {
      question: "How can I enquire about a voucher?",
      answer:
        "Call us directly on +61 8766 62810 (voice calling only) or copy your personalized enquiry message and send it via email to concierge@vayoradining.com.",
    },
    {
      question: "Can the recipient enjoy both vegetarian and non-vegetarian dishes?",
      answer:
        "Yes — subject to confirmation of final redemption terms at issuance. Vouchers apply across our contemporary Indian vegetarian and non-vegetarian offerings.",
    },
  ],
  terms: [
    "Sample denominations ($50, $100, $200, $250, or Custom Amount in USD) are illustrative and subject to final confirmation by VAYORA DINING.",
    "Sending an enquiry by phone or email does not constitute a completed purchase, reservation, or issued gift voucher.",
    "Official voucher codes, validity periods, blackout dates (if any), and exact redemption policies are shared directly upon confirmation by our concierge team.",
    "Vouchers are intended for dine-in experiences at VAYORA DINING unless explicitly confirmed otherwise in writing at the time of issuance.",
    "For lost voucher assistance or balance queries after issuance, please call our concierge desk on +61 8766 62810.",
  ],
};
