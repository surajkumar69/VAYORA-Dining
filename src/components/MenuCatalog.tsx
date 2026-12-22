"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Flame, Leaf, ShieldAlert, Wine, X } from "lucide-react";
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  RESTAURANT,
  type MenuCategoryId,
  type MenuItem,
} from "@/data/restaurant";
import { LUXURY_EASE } from "./MotionPrimitives";

const DIETARY_FILTERS = ["All", "Chef's Signature", "Vegan", "Jain Option", "Gluten-Free"] as const;
type DietaryFilter = (typeof DIETARY_FILTERS)[number];

const VALID_IDS = new Set(MENU_CATEGORIES.map((c) => c.id));

export function MenuCatalog() {
  const searchParams = useSearchParams();
  const initialParam = searchParams.get("category") as MenuCategoryId | null;
  const initialCategory: MenuCategoryId =
    initialParam && VALID_IDS.has(initialParam) ? initialParam : "all" as MenuCategoryId;

  const [activeCategory, setActiveCategory] = useState<MenuCategoryId | "all">(
    initialParam && VALID_IDS.has(initialParam) ? initialCategory : "all"
  );
  const [dietaryFilter, setDietaryFilter] = useState<DietaryFilter>("All");
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const visibleCategories = useMemo(() => {
    if (activeCategory === "all") return MENU_CATEGORIES;
    return MENU_CATEGORIES.filter((c) => c.id === activeCategory);
  }, [activeCategory]);

  const formatPrice = (amount: number) =>
    `${RESTAURANT.currency.symbol}${amount.toLocaleString(RESTAURANT.currency.locale)}`;

  const openDish = (dish: MenuItem) => {
    setSelectedDish(dish);
    dialogRef.current?.showModal();
  };

  const closeDish = () => {
    dialogRef.current?.close();
    setSelectedDish(null);
  };

  return (
    <section className="bg-[#faf6ef] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="Menu course categories"
          className="flex items-center gap-2 overflow-x-auto border-b border-[#dfd3c2] pb-0 sm:justify-center sm:gap-5"
        >
          <button
            role="tab"
            type="button"
            aria-selected={activeCategory === "all"}
            onClick={() => setActiveCategory("all")}
            className={`relative shrink-0 px-3 py-4 text-xs font-semibold tracking-[0.18em] whitespace-nowrap uppercase transition-colors ${
              activeCategory === "all" ? "text-[#8f6b28]" : "text-[#6b6257] hover:text-[#231d17]"
            }`}
          >
            All Courses
            {activeCategory === "all" && (
              <motion.span
                layoutId="menu-tab-line"
                className="absolute inset-x-0 bottom-0 h-[2px] bg-[#b68d40]"
              />
            )}
          </button>

          {MENU_CATEGORIES.map((category) => {
            const active = activeCategory === category.id;
            return (
              <button
                key={category.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveCategory(category.id)}
                className={`relative shrink-0 px-3 py-4 text-xs font-semibold tracking-[0.18em] whitespace-nowrap uppercase transition-colors ${
                  active ? "text-[#8f6b28]" : "text-[#6b6257] hover:text-[#231d17]"
                }`}
              >
                {category.label}
                {active && (
                  <motion.span
                    layoutId="menu-tab-line"
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[#b68d40]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Dietary Filters */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-2">
          {DIETARY_FILTERS.map((filter) => {
            const active = dietaryFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setDietaryFilter(filter)}
                className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full border px-4 text-[11px] font-medium tracking-[0.14em] uppercase transition-all ${
                  active
                    ? "border-[#b68d40] bg-[#b68d40] text-[#fffdf9]"
                    : "border-[#d8cbb7] bg-[#fffdf9] text-[#5e564c] hover:border-[#b68d40] hover:text-[#231d17]"
                }`}
              >
                {filter !== "All" && <Leaf className="h-3 w-3" aria-hidden="true" />}
                {filter}
              </button>
            );
          })}
        </div>

        {/* Course Sections */}
        <div className="mt-14 space-y-20">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeCategory}-${dietaryFilter}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: LUXURY_EASE }}
              className="space-y-16"
            >
              {visibleCategories.map((category) => {
                const items = MENU_ITEMS.filter(
                  (m) =>
                    m.category === category.id &&
                    (dietaryFilter === "All" || m.dietaryTags.includes(dietaryFilter))
                );

                if (items.length === 0) return null;

                return (
                  <div key={category.id}>
                    <div className="mb-8 flex flex-col items-start justify-between gap-2 border-b border-[#dfd3c2] pb-4 sm:flex-row sm:items-end">
                      <div>
                        <span className="text-[10.5px] font-semibold tracking-[0.26em] text-[#9a742e] uppercase">
                          {category.courseNumber}
                        </span>
                        <h2 className="mt-1 font-display text-3xl font-medium text-[#231d17] sm:text-4xl">
                          {category.label}
                        </h2>
                      </div>
                      <p className="max-w-md font-display text-lg text-[#6b6257] italic">
                        {category.tagline}
                      </p>
                    </div>

                    <div className="grid gap-6 md:grid-cols-2">
                      {items.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => openDish(item)}
                          className="group flex flex-col gap-5 rounded-sm border border-[#e4d9c9] bg-[#fffdf9] p-4 text-left shadow-[0_8px_28px_rgba(35,29,23,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#b68d40]/70 hover:shadow-[0_18px_40px_rgba(35,29,23,0.09)] sm:flex-row sm:items-center sm:p-5"
                        >
                          <div className="relative h-36 w-full shrink-0 overflow-hidden rounded-sm bg-[#ebe2d5] sm:h-32 sm:w-36">
                            <Image
                              src={item.image}
                              alt={item.imageAlt}
                              fill
                              loading="lazy"
                              sizes="(max-width: 640px) 100vw, 150px"
                              className="object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          </div>

                          <div className="flex flex-1 flex-col">
                            <div className="flex items-start justify-between gap-4">
                              <h3 className="font-display text-2xl leading-snug font-medium text-[#231d17] transition-colors group-hover:text-[#8f6b28]">
                                {item.name}
                              </h3>
                              <span className="shrink-0 font-display text-xl font-semibold text-[#9a742e]">
                                {formatPrice(item.priceINR)}
                              </span>
                            </div>

                            <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#5e564c]">
                              {item.description}
                            </p>

                            <div className="mt-3 flex flex-wrap items-center gap-2">
                              {item.dietaryTags.slice(0, 3).map((tag) => (
                                <span
                                  key={tag}
                                  className="rounded-sm border border-[#d4b572]/45 bg-[#f7f1e7] px-2 py-0.5 text-[10px] font-medium tracking-[0.12em] text-[#7a5a1f] uppercase"
                                >
                                  {tag}
                                </span>
                              ))}
                              {item.allergens.length > 0 && (
                                <span className="text-[11px] text-[#7c7368]">
                                  Contains: {item.allergens.join(", ")}
                                </span>
                              )}
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}

              {visibleCategories.every(
                (category) =>
                  MENU_ITEMS.filter(
                    (m) =>
                      m.category === category.id &&
                      (dietaryFilter === "All" || m.dietaryTags.includes(dietaryFilter))
                  ).length === 0
              ) && (
                <div className="rounded-sm border border-[#e4d9c9] bg-[#fffdf9] p-14 text-center">
                  <p className="font-display text-3xl text-[#231d17]">
                    No dishes match this filter.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setDietaryFilter("All");
                      setActiveCategory("all");
                    }}
                    className="mt-4 border-b border-[#b68d40] pb-0.5 text-xs font-semibold tracking-[0.2em] text-[#8f6b28] uppercase"
                  >
                    View Complete Menu
                  </button>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <p className="mt-14 text-center text-xs text-[#7c7368]">
          {RESTAURANT.policies.dietaryNote} Prices in INR exclude applicable government taxes.
        </p>
      </div>

      {/* Accessible Light-Theme Dish Detail Modal */}
      <dialog
        ref={dialogRef}
        aria-labelledby="dish-modal-title"
        onClose={() => setSelectedDish(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeDish();
        }}
        className="w-[min(94vw,760px)] overflow-hidden rounded-sm border border-[#d4b572]/60 !bg-[#fffdf9] shadow-2xl"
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
                onClick={closeDish}
                autoFocus
                aria-label="Close dish details"
                className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#d8cbb7] text-[#231d17] hover:bg-[#f3ece0]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <span className="text-[10.5px] font-semibold tracking-[0.26em] text-[#9a742e] uppercase">
                {MENU_CATEGORIES.find((c) => c.id === selectedDish.category)?.label}
              </span>
              <h1 id="dish-modal-title" className="mt-2 pr-8 font-display text-3xl text-[#231d17]">
                {selectedDish.name}
              </h1>
              <p className="mt-1 font-display text-2xl font-semibold text-[#9a742e]">
                {formatPrice(selectedDish.priceINR)}
              </p>

              <p className="mt-4 text-sm leading-[1.78] text-[#5e564c]">
                {selectedDish.description}
              </p>

              <div className="mt-5 space-y-3 border-t border-[#e4d9c9] pt-5 text-xs">
                <div className="flex items-start gap-2.5">
                  <Flame className="mt-0.5 h-4 w-4 shrink-0 text-[#b68d40]" aria-hidden="true" />
                  <div>
                    <span className="font-semibold tracking-[0.12em] text-[#231d17] uppercase">Profile:</span>{" "}
                    <span className="text-[#5e564c]">{selectedDish.spiceLevel}</span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Leaf className="mt-0.5 h-4 w-4 shrink-0 text-[#b68d40]" aria-hidden="true" />
                  <div>
                    <span className="font-semibold tracking-[0.12em] text-[#231d17] uppercase">Ingredients:</span>{" "}
                    <span className="text-[#5e564c]">{selectedDish.ingredients.join(", ")}</span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#b68d40]" aria-hidden="true" />
                  <div>
                    <span className="font-semibold tracking-[0.12em] text-[#231d17] uppercase">Allergens:</span>{" "}
                    <span className="text-[#5e564c]">
                      {selectedDish.allergens.length > 0
                        ? selectedDish.allergens.join(", ")
                        : "None declared — confirm severe allergies with your steward"}
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Wine className="mt-0.5 h-4 w-4 shrink-0 text-[#b68d40]" aria-hidden="true" />
                  <div>
                    <span className="font-semibold tracking-[0.12em] text-[#231d17] uppercase">Pairing:</span>{" "}
                    <span className="font-medium text-[#8f6b28]">{selectedDish.pairingSuggestion}</span>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex gap-3">
                <Link
                  href="/reservations"
                  onClick={closeDish}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-sm bg-[#b68d40] px-5 text-xs font-semibold tracking-[0.2em] text-[#fffdf9] uppercase hover:bg-[#9a742e]"
                >
                  Reserve a Table
                </Link>
                <button
                  type="button"
                  onClick={closeDish}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-sm border border-[#d8cbb7] px-4 text-xs font-medium tracking-[0.16em] text-[#373028] uppercase hover:bg-[#f3ece0]"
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
