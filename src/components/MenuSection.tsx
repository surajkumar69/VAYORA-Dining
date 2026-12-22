"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Flame, Leaf, ShieldAlert, Sparkles, X, Wine } from "lucide-react";
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  RESTAURANT,
  type MenuCategoryId,
  type MenuItem,
} from "@/data/restaurant";
import { LuxuryReveal, SectionHeading, LUXURY_EASE } from "./MotionPrimitives";

const DIETARY_FILTERS = ["All", "Chef's Signature", "Vegan", "Jain Option", "Gluten-Free"] as const;
type DietaryFilter = (typeof DIETARY_FILTERS)[number];

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>("signature-small-plates");
  const [dietaryFilter, setDietaryFilter] = useState<DietaryFilter>("All");
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const chefSpecials = useMemo(
    () => MENU_ITEMS.filter((item) => item.featured).slice(0, 4),
    []
  );

  const currentCategory = useMemo(
    () => MENU_CATEGORIES.find((c) => c.id === activeCategory) ?? MENU_CATEGORIES[0],
    [activeCategory]
  );

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesCategory = item.category === activeCategory;
      const matchesDiet =
        dietaryFilter === "All" || item.dietaryTags.includes(dietaryFilter);
      return matchesCategory && matchesDiet;
    });
  }, [activeCategory, dietaryFilter]);

  const openDishModal = (dish: MenuItem) => {
    setSelectedDish(dish);
    dialogRef.current?.showModal();
  };

  const closeDishModal = () => {
    dialogRef.current?.close();
    setSelectedDish(null);
  };

  const formatPrice = (amount: number) =>
    `${RESTAURANT.currency.symbol}${amount.toLocaleString(RESTAURANT.currency.locale)}`;

  return (
    <section
      id="menu"
      aria-labelledby="menu-section-heading"
      className="relative border-t border-[#c9a45c]/14 bg-[#0b0a09] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* 7. Chef's Special Dishes */}
        <SectionHeading
          eyebrow="Chef's Special Dishes"
          title="Signatures Crafted for Memory"
          description="Four emblematic expressions of our pure vegetarian kitchen — each plated to balance heritage depth with luminous modern restraint."
        />
        <span id="menu-section-heading" className="sr-only">
          Chef Special Dishes and Complete Food Menu
        </span>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {chefSpecials.map((dish, idx) => (
            <LuxuryReveal key={dish.id} delay={idx * 0.08}>
              <button
                type="button"
                onClick={() => openDishModal(dish)}
                className="group flex h-full w-full flex-col overflow-hidden rounded-sm border border-[#c9a45c]/20 bg-[#11100f] text-left transition-all duration-500 hover:-translate-y-1 hover:border-[#e6cb91]/55 hover:shadow-[0_24px_50px_rgba(0,0,0,0.65)]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#171614]">
                  <Image
                    src={dish.image}
                    alt={dish.imageAlt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#11100f] via-transparent to-transparent opacity-80"
                  />
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-sm border border-[#c9a45c]/45 bg-[#080808]/80 px-2.5 py-1 text-[10px] font-medium tracking-[0.18em] text-[#e6cb91] uppercase backdrop-blur-sm">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    Signature
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-xl leading-snug font-medium text-[#f5efe4] transition-colors group-hover:text-[#e6cb91]">
                      {dish.name}
                    </h3>
                    <span className="shrink-0 font-display text-lg font-medium text-[#c9a45c]">
                      {formatPrice(dish.priceINR)}
                    </span>
                  </div>
                  <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-[#a79e90]">
                    {dish.subtitle}
                  </p>
                  <div className="mt-auto flex items-center justify-between pt-4 text-[10.5px] tracking-[0.18em] text-[#c9a45c] uppercase">
                    <span>{dish.spiceLevel}</span>
                    <span className="border-b border-[#c9a45c]/40 pb-0.5 transition-colors group-hover:border-[#e6cb91]">
                      View Details
                    </span>
                  </div>
                </div>
              </button>
            </LuxuryReveal>
          ))}
        </div>

        {/* Hairline separator */}
        <div className="gold-rule my-20 sm:my-24" aria-hidden="true" />

        {/* 8. Premium Food Menu & 9. Food Categories */}
        <SectionHeading
          eyebrow="À La Carte Menu"
          title="Explore by Course"
          description="Select any dish to review verified ingredients, allergen disclosures, spice profile, and our steward's zero-proof pairing suggestion."
        />

        {/* Animated Category Tabs */}
        <div
          role="tablist"
          aria-label="Menu categories"
          className="mt-12 flex items-center gap-2 overflow-x-auto border-b border-[#c9a45c]/18 pb-0 sm:justify-center sm:gap-6"
        >
          {MENU_CATEGORIES.map((category) => {
            const isActive = category.id === activeCategory;
            return (
              <button
                key={category.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                aria-controls={`panel-${category.id}`}
                onClick={() => setActiveCategory(category.id)}
                className={`relative shrink-0 px-3 py-4 text-xs font-medium tracking-[0.2em] uppercase transition-colors sm:px-4 ${
                  isActive ? "text-[#e6cb91]" : "text-[#9c9386] hover:text-[#f5efe4]"
                }`}
              >
                <span className="block text-[9.5px] tracking-[0.22em] text-[#8b8275]">
                  {category.courseNumber}
                </span>
                <span className="mt-1 block whitespace-nowrap">{category.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="vayora-menu-tab-indicator"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[#c9a45c]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Dietary Filters */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          {DIETARY_FILTERS.map((filter) => {
            const active = dietaryFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setDietaryFilter(filter)}
                className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-full border px-4 text-[11px] tracking-[0.14em] uppercase transition-all ${
                  active
                    ? "border-[#c9a45c] bg-[#c9a45c]/16 text-[#e6cb91]"
                    : "border-white/12 text-[#a79e90] hover:border-[#c9a45c]/45 hover:text-[#f5efe4]"
                }`}
              >
                {filter !== "All" && <Leaf className="h-3 w-3 text-[#c9a45c]" aria-hidden="true" />}
                {filter}
              </button>
            );
          })}
        </div>

        {/* Active Course Tagline */}
        <p className="mt-6 text-center font-display text-lg text-[#b6ada0] italic">
          {currentCategory.tagline}
        </p>

        {/* Filtered Menu Grid */}
        <div
          id={`panel-${activeCategory}`}
          role="tabpanel"
          className="mt-10 min-h-[260px]"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeCategory}-${dietaryFilter}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: LUXURY_EASE }}
              className="grid gap-6 md:grid-cols-2"
            >
              {filteredItems.length === 0 ? (
                <div className="col-span-full rounded-sm border border-[#c9a45c]/18 bg-[#11100f] p-12 text-center">
                  <p className="font-display text-2xl text-[#f5efe4]">
                    No dishes match this filter in {currentCategory.label}.
                  </p>
                  <button
                    type="button"
                    onClick={() => setDietaryFilter("All")}
                    className="mt-4 border-b border-[#c9a45c] pb-0.5 text-xs tracking-[0.2em] text-[#e6cb91] uppercase"
                  >
                    Show All Dishes
                  </button>
                </div>
              ) : (
                filteredItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => openDishModal(item)}
                    className="group flex flex-col gap-5 rounded-sm border border-[#c9a45c]/18 bg-[#10100f] p-4 text-left transition-all duration-300 hover:border-[#c9a45c]/55 hover:bg-[#151412] sm:flex-row sm:items-center sm:p-5"
                  >
                    <div className="relative h-32 w-full shrink-0 overflow-hidden rounded-sm bg-[#1a1816] sm:h-28 sm:w-32">
                      <Image
                        src={item.image}
                        alt={item.imageAlt}
                        fill
                        loading="lazy"
                        sizes="(max-width: 640px) 100vw, 140px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    <div className="flex flex-1 flex-col">
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="font-display text-2xl leading-snug text-[#f5efe4] transition-colors group-hover:text-[#e6cb91]">
                          {item.name}
                        </h3>
                        <span className="shrink-0 font-display text-xl text-[#c9a45c]">
                          {formatPrice(item.priceINR)}
                        </span>
                      </div>
                      <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#a79e90]">
                        {item.subtitle}
                      </p>
                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        {item.dietaryTags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-sm border border-[#c9a45c]/22 bg-[#c9a45c]/[0.06] px-2 py-0.5 text-[10px] tracking-[0.12em] text-[#d5ccbe] uppercase"
                          >
                            {tag}
                          </span>
                        ))}
                        {item.allergens.length > 0 && (
                          <span className="text-[10.5px] text-[#8b8275]">
                            Contains: {item.allergens.join(", ")}
                          </span>
                        )}
                      </div>
                    </div>
                  </button>
                ))
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <p className="mt-10 text-center text-xs tracking-[0.06em] text-[#8b8275]">
          {RESTAURANT.policies.dietaryNote} Prices listed in INR exclude applicable government taxes.
        </p>
      </div>

      {/* Native Accessible <dialog> Dish Detail Modal */}
      <dialog
        ref={dialogRef}
        aria-labelledby="dish-modal-title"
        onClose={() => setSelectedDish(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeDishModal();
        }}
        className="w-[min(94vw,760px)] overflow-hidden rounded-sm border border-[#c9a45c]/35 !bg-[#0f0e0d] shadow-2xl"
      >
        {selectedDish && (
          <div className="grid max-h-[90svh] overflow-y-auto md:grid-cols-12">
            <div className="relative aspect-[4/3] md:col-span-5 md:aspect-auto">
              <Image
                src={selectedDish.image}
                alt={selectedDish.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 340px"
                className="object-cover"
              />
            </div>
            <div className="relative flex flex-col p-6 sm:p-8 md:col-span-7">
              <button
                type="button"
                onClick={closeDishModal}
                autoFocus
                aria-label="Close dish details"
                className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#c9a45c]/30 text-[#e6cb91] transition-colors hover:bg-[#c9a45c]/12"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <span className="text-[10.5px] font-medium tracking-[0.26em] text-[#c9a45c] uppercase">
                {MENU_CATEGORIES.find((c) => c.id === selectedDish.category)?.label}
              </span>
              <h1
                id="dish-modal-title"
                className="mt-2 pr-8 font-display text-3xl leading-tight text-[#f5efe4]"
              >
                {selectedDish.name}
              </h1>
              <p className="mt-1 font-display text-2xl text-[#e6cb91]">
                {formatPrice(selectedDish.priceINR)}
              </p>

              <p className="mt-4 text-sm leading-[1.75] text-[#b6ada0]">
                {selectedDish.description}
              </p>

              <div className="mt-5 grid gap-3 border-t border-[#c9a45c]/16 pt-5 text-xs">
                <div className="flex items-start gap-2.5">
                  <Flame className="mt-0.5 h-4 w-4 shrink-0 text-[#c9a45c]" aria-hidden="true" />
                  <div>
                    <span className="tracking-[0.14em] text-[#e2d9c8] uppercase">Profile:</span>{" "}
                    <span className="text-[#a79e90]">{selectedDish.spiceLevel}</span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Leaf className="mt-0.5 h-4 w-4 shrink-0 text-[#c9a45c]" aria-hidden="true" />
                  <div>
                    <span className="tracking-[0.14em] text-[#e2d9c8] uppercase">Key Ingredients:</span>{" "}
                    <span className="text-[#a79e90]">{selectedDish.ingredients.join(", ")}</span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#c9a45c]" aria-hidden="true" />
                  <div>
                    <span className="tracking-[0.14em] text-[#e2d9c8] uppercase">Allergens:</span>{" "}
                    <span className="text-[#a79e90]">
                      {selectedDish.allergens.length > 0
                        ? selectedDish.allergens.join(", ")
                        : "None declared — confirm severe allergies with your steward"}
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Wine className="mt-0.5 h-4 w-4 shrink-0 text-[#c9a45c]" aria-hidden="true" />
                  <div>
                    <span className="tracking-[0.14em] text-[#e2d9c8] uppercase">Suggested Pairing:</span>{" "}
                    <span className="text-[#e6cb91]">{selectedDish.pairingSuggestion}</span>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex gap-3">
                <a
                  href="#reservations"
                  onClick={closeDishModal}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-sm bg-[#c9a45c] px-5 text-xs font-semibold tracking-[0.2em] text-[#080808] uppercase transition-colors hover:bg-[#e6cb91]"
                >
                  Reserve a Table
                </a>
                <button
                  type="button"
                  onClick={closeDishModal}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-sm border border-[#c9a45c]/35 px-4 text-xs tracking-[0.18em] text-[#e2d9c8] uppercase transition-colors hover:border-[#e6cb91]"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
