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
  type FoodType,
  type MenuCategoryId,
  type MenuItem,
} from "@/data/restaurant";
import { LUXURY_EASE } from "./MotionPrimitives";

type SectionTab = "all" | FoodType;

const VALID_IDS = new Set(MENU_CATEGORIES.map((c) => c.id));

/** Standard Indian fine-dining Veg / Non-Veg symbol indicator */
function FoodTypeIndicator({ foodType, showLabel = false }: { foodType: FoodType; showLabel?: boolean }) {
  const isVeg = foodType === "veg";
  return (
    <span className="inline-flex shrink-0 items-center gap-1.5" title={isVeg ? "Vegetarian" : "Non-Vegetarian"}>
      <span
        aria-hidden="true"
        className={`inline-flex h-4 w-4 items-center justify-center rounded-[2px] border-[1.5px] ${
          isVeg ? "border-[#2e7d32]" : "border-[#a6302a]"
        }`}
      >
        <span
          className={`h-2 w-2 rounded-full ${isVeg ? "bg-[#2e7d32]" : "bg-[#a6302a]"}`}
        />
      </span>
      {showLabel && (
        <span
          className={`text-[10px] font-semibold tracking-[0.14em] uppercase ${
            isVeg ? "text-[#2e7d32]" : "text-[#a6302a]"
          }`}
        >
          {isVeg ? "Veg" : "Non-Veg"}
        </span>
      )}
    </span>
  );
}

export function MenuCatalog() {
  const searchParams = useSearchParams();
  const initialParam = searchParams.get("category") as MenuCategoryId | null;
  const initialType = searchParams.get("type") as FoodType | null;

  const [foodTypeFilter, setFoodTypeFilter] = useState<SectionTab>(() => {
    if (initialType === "veg" || initialType === "non-veg") return initialType;
    if (initialParam && VALID_IDS.has(initialParam)) {
      return MENU_CATEGORIES.find((c) => c.id === initialParam)?.foodType ?? "all";
    }
    return "all";
  });

  const [activeCategory, setActiveCategory] = useState<MenuCategoryId | "all">(
    initialParam && VALID_IDS.has(initialParam) ? initialParam : "all"
  );
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const availableCategories = useMemo(() => {
    if (foodTypeFilter === "all") return MENU_CATEGORIES;
    return MENU_CATEGORIES.filter((c) => c.foodType === foodTypeFilter);
  }, [foodTypeFilter]);

  const visibleCategories = useMemo(() => {
    if (activeCategory === "all") return availableCategories;
    return availableCategories.filter((c) => c.id === activeCategory);
  }, [availableCategories, activeCategory]);

  const formatPrice = (amount: number) =>
    `${RESTAURANT.currency.symbol}${amount.toLocaleString(RESTAURANT.currency.locale)}`;

  const handleFoodTypeChange = (type: SectionTab) => {
    setFoodTypeFilter(type);
    setActiveCategory("all");
  };

  const openDish = (dish: MenuItem) => {
    setSelectedDish(dish);
    dialogRef.current?.showModal();
  };

  const closeDish = () => {
    dialogRef.current?.close();
    setSelectedDish(null);
  };

  return (
    <section className="bg-[#f7f2e9] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Primary Vegetarian vs Non-Vegetarian Switcher */}
        <div
          role="group"
          aria-label="Filter menu by Vegetarian or Non-Vegetarian"
          className="mx-auto flex w-fit flex-wrap items-center justify-center gap-2 rounded-sm border border-[#d9cbb5] bg-[#fcf9f3] p-1.5 shadow-sm"
        >
          {[
            { id: "all" as const, label: "All Cuisine" },
            { id: "veg" as const, label: "Vegetarian" },
            { id: "non-veg" as const, label: "Non-Vegetarian" },
          ].map((tab) => {
            const active = foodTypeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={active}
                onClick={() => handleFoodTypeChange(tab.id)}
                className={`inline-flex min-h-[42px] items-center gap-2 rounded-sm px-5 text-[11px] font-semibold tracking-[0.18em] uppercase transition-all ${
                  active
                    ? "bg-[#171411] text-[#e5cc99] shadow-sm"
                    : "text-[#4e453b] hover:bg-[#e8ddcc] hover:text-[#171411]"
                }`}
              >
                {tab.id !== "all" && <FoodTypeIndicator foodType={tab.id} />}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Sub-Category Tabs */}
        <div
          role="tablist"
          aria-label="Menu course categories"
          className="mt-8 flex items-center gap-2 overflow-x-auto border-b border-[#dfd3c0] pb-0 sm:flex-wrap sm:justify-center sm:gap-4"
        >
          <button
            role="tab"
            type="button"
            aria-selected={activeCategory === "all"}
            onClick={() => setActiveCategory("all")}
            className={`relative shrink-0 px-3 py-3.5 text-[11px] font-semibold tracking-[0.16em] whitespace-nowrap uppercase transition-colors ${
              activeCategory === "all" ? "text-[#967236]" : "text-[#6c6154] hover:text-[#171411]"
            }`}
          >
            All Categories
            {activeCategory === "all" && (
              <motion.span
                layoutId="menu-tab-line"
                className="absolute inset-x-0 bottom-0 h-[2px] bg-[#c9a96e]"
              />
            )}
          </button>

          {availableCategories.map((category) => {
            const active = activeCategory === category.id;
            return (
              <button
                key={category.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveCategory(category.id)}
                className={`relative inline-flex shrink-0 items-center gap-1.5 px-3 py-3.5 text-[11px] font-semibold tracking-[0.14em] whitespace-nowrap uppercase transition-colors ${
                  active ? "text-[#967236]" : "text-[#6c6154] hover:text-[#171411]"
                }`}
              >
                <FoodTypeIndicator foodType={category.foodType} />
                <span>{category.label}</span>
                {active && (
                  <motion.span
                    layoutId="menu-tab-line"
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[#c9a96e]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Menu Sections */}
        <div className="mt-14">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${foodTypeFilter}-${activeCategory}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: LUXURY_EASE }}
              className="space-y-16"
            >
              {visibleCategories.map((category) => {
                const items = MENU_ITEMS.filter((m) => m.category === category.id);
                if (items.length === 0) return null;

                return (
                  <div key={category.id}>
                    <div className="mb-8 flex flex-col items-start justify-between gap-2 border-b border-[#dfd3c0] pb-4 sm:flex-row sm:items-end">
                      <div>
                        <div className="flex items-center gap-2">
                          <FoodTypeIndicator foodType={category.foodType} showLabel />
                        </div>
                        <h2 className="mt-1.5 font-display text-3xl font-medium text-[#171411] sm:text-4xl">
                          {category.label}
                        </h2>
                      </div>
                      <p className="max-w-md font-display text-lg text-[#6c6154] italic">
                        {category.tagline}
                      </p>
                    </div>

                    <div className="grid gap-6 md:grid-cols-2">
                      {items.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => openDish(item)}
                          className="group flex flex-col gap-5 rounded-sm border border-[#e3d7c4] bg-[#fcf9f3] p-4 text-left shadow-[0_8px_28px_rgba(23,20,17,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#c9a96e] hover:shadow-[0_18px_40px_rgba(23,20,17,0.09)] sm:flex-row sm:items-center sm:p-5"
                        >
                          <div className="relative h-36 w-full shrink-0 overflow-hidden rounded-sm bg-[#e8ddcc] sm:h-32 sm:w-36">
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
                            <div className="flex items-start justify-between gap-3">
                              <div className="flex items-start gap-2.5">
                                <span className="mt-1.5">
                                  <FoodTypeIndicator foodType={item.foodType} />
                                </span>
                                <h3 className="font-display text-2xl leading-snug font-medium text-[#171411] transition-colors group-hover:text-[#967236]">
                                  {item.name}
                                </h3>
                              </div>
                              <span className="shrink-0 font-display text-xl font-semibold text-[#967236]">
                                {formatPrice(item.priceUSD)}
                              </span>
                            </div>

                            <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#4e453b]">
                              {item.description}
                            </p>

                            <div className="mt-3 flex flex-wrap items-center gap-2">
                              {item.dietaryTags.slice(0, 3).map((tag) => (
                                <span
                                  key={tag}
                                  className="rounded-sm border border-[#c9a96e]/45 bg-[#f7f2e9] px-2 py-0.5 text-[10px] font-medium tracking-[0.12em] text-[#7c5c26] uppercase"
                                >
                                  {tag}
                                </span>
                              ))}
                              {item.allergens.length > 0 && (
                                <span className="text-[11px] text-[#72675a]">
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
            </motion.div>
          </AnimatePresence>
        </div>

        <p className="mt-14 text-center text-xs text-[#72675a]">
          {RESTAURANT.policies.dietaryNote} Sample menu pricing listed in USD — confirm final selections with our team.
        </p>
      </div>

      {/* Dish Detail Modal */}
      <dialog
        ref={dialogRef}
        aria-labelledby="dish-modal-title"
        onClose={() => setSelectedDish(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeDish();
        }}
        className="w-[min(94vw,760px)] overflow-hidden rounded-sm border border-[#c9a96e]/60 !bg-[#fcf9f3] shadow-2xl"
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
                className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#d7cbb8] text-[#171411] hover:bg-[#e8ddcc]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <FoodTypeIndicator foodType={selectedDish.foodType} showLabel />
              <h1 id="dish-modal-title" className="mt-2 pr-8 font-display text-3xl text-[#171411]">
                {selectedDish.name}
              </h1>
              <p className="mt-1 font-display text-2xl font-semibold text-[#967236]">
                {formatPrice(selectedDish.priceUSD)}
              </p>

              <p className="mt-4 text-sm leading-[1.78] text-[#4e453b]">
                {selectedDish.description}
              </p>

              <div className="mt-5 space-y-3 border-t border-[#e3d7c4] pt-5 text-xs">
                <div className="flex items-start gap-2.5">
                  <Flame className="mt-0.5 h-4 w-4 shrink-0 text-[#c9a96e]" aria-hidden="true" />
                  <div>
                    <span className="font-semibold tracking-[0.12em] text-[#171411] uppercase">Profile:</span>{" "}
                    <span className="text-[#4e453b]">{selectedDish.spiceLevel}</span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Leaf className="mt-0.5 h-4 w-4 shrink-0 text-[#c9a96e]" aria-hidden="true" />
                  <div>
                    <span className="font-semibold tracking-[0.12em] text-[#171411] uppercase">Ingredients:</span>{" "}
                    <span className="text-[#4e453b]">{selectedDish.ingredients.join(", ")}</span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#c9a96e]" aria-hidden="true" />
                  <div>
                    <span className="font-semibold tracking-[0.12em] text-[#171411] uppercase">Allergens:</span>{" "}
                    <span className="text-[#4e453b]">
                      {selectedDish.allergens.length > 0
                        ? selectedDish.allergens.join(", ")
                        : "None declared — confirm severe allergies with your steward"}
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Wine className="mt-0.5 h-4 w-4 shrink-0 text-[#c9a96e]" aria-hidden="true" />
                  <div>
                    <span className="font-semibold tracking-[0.12em] text-[#171411] uppercase">Pairing:</span>{" "}
                    <span className="font-medium text-[#967236]">{selectedDish.pairingSuggestion}</span>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex gap-3">
                <Link
                  href="/reservations"
                  onClick={closeDish}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-sm bg-[#c9a96e] px-5 text-xs font-semibold tracking-[0.2em] text-[#171411] uppercase hover:bg-[#e5cc99]"
                >
                  Reserve a Table
                </Link>
                <button
                  type="button"
                  onClick={closeDish}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-sm border border-[#d7cbb8] px-4 text-xs font-medium tracking-[0.16em] text-[#29231d] uppercase hover:bg-[#e8ddcc]"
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
