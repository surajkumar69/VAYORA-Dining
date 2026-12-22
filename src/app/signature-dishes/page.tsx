import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Flame, Leaf, ShieldAlert, Wine } from "lucide-react";
import { MENU_ITEMS, RESTAURANT } from "@/data/restaurant";
import { LuxuryReveal, PageHero } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Signature Dishes",
  description:
    "A dedicated culinary showcase of Vegetarian and Non-Vegetarian signature creations crafted at VAYORA DINING.",
};

export default function SignatureDishesPage() {
  const signatures = MENU_ITEMS.filter((item) => item.featured);

  return (
    <>
      <PageHero
        breadcrumb="Signature Dishes"
        eyebrow="Chef's Emblems"
        title="Our Most Celebrated"
        accentWord="Creations"
        description="Presented across alternating warm ivory and deep espresso plates — balancing heirloom Indian aromatics, precision craft, and luminous visual artistry."
      />

      <div>
        {signatures.map((dish, idx) => {
          const isDark = idx % 2 === 1;
          const reverse = idx % 2 === 1;

          return (
            <section
              key={dish.id}
              className={`border-b py-18 sm:py-24 ${
                isDark
                  ? "border-[#d4b572]/22 bg-[#161310]"
                  : "border-[#e4d9c9] bg-[#faf6ef]"
              }`}
            >
              <LuxuryReveal className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
                <div className={`lg:col-span-6 ${reverse ? "lg:order-2" : ""}`}>
                  <div
                    className={`overflow-hidden rounded-sm border p-3 ${
                      isDark
                        ? "border-[#d4b572]/35 bg-[#211c17] shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
                        : "editorial-frame border-[#e0d3c0] bg-[#fffdf9]"
                    }`}
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-[#12100e]">
                      <Image
                        src={dish.image}
                        alt={dish.imageAlt}
                        fill
                        loading={idx === 0 ? "eager" : "lazy"}
                        priority={idx === 0}
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>

                <div className={`lg:col-span-6 ${reverse ? "lg:order-1" : ""}`}>
                  <div className="flex flex-wrap items-center gap-3">
                    <span
                      className={`text-[11px] font-semibold tracking-[0.28em] uppercase ${
                        isDark ? "text-[#dfc282]" : "text-[#9a742e]"
                      }`}
                    >
                      Signature 0{idx + 1}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-sm border px-2 py-0.5 text-[10px] font-semibold tracking-[0.14em] uppercase ${
                        dish.foodType === "veg"
                          ? isDark
                            ? "border-emerald-500/45 text-emerald-300"
                            : "border-[#2e7d32]/50 text-[#2e7d32]"
                          : isDark
                          ? "border-rose-400/45 text-rose-300"
                          : "border-[#a6302a]/50 text-[#a6302a]"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          dish.foodType === "veg" ? "bg-[#2e7d32]" : "bg-[#a6302a]"
                        }`}
                        aria-hidden="true"
                      />
                      {dish.foodType === "veg" ? "Vegetarian" : "Non-Vegetarian"}
                    </span>
                  </div>
                  <h2
                    className={`mt-3 font-display text-4xl leading-tight font-medium sm:text-5xl ${
                      isDark ? "text-[#f8f2e7]" : "text-[#231d17]"
                    }`}
                  >
                    {dish.name}
                  </h2>
                  <p
                    className={`mt-2 font-display text-2xl font-semibold ${
                      isDark ? "text-[#ebd298]" : "text-[#9a742e]"
                    }`}
                  >
                    {RESTAURANT.currency.symbol}
                    {dish.priceUSD.toLocaleString(RESTAURANT.currency.locale)}
                  </p>
                  <p
                    className={`mt-5 text-[15.5px] leading-[1.82] ${
                      isDark ? "text-[#cbc1b1]" : "text-[#5e564c]"
                    }`}
                  >
                    {dish.description}
                  </p>

                  <div
                    className={`mt-7 grid gap-3.5 rounded-sm border p-5 text-xs sm:grid-cols-2 ${
                      isDark
                        ? "border-[#d4b572]/28 bg-[#201b16]"
                        : "border-[#e4d9c9] bg-[#fffdf9]"
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <Flame className="mt-0.5 h-4 w-4 shrink-0 text-[#c9a45c]" aria-hidden="true" />
                      <div>
                        <span className={`block font-semibold tracking-[0.14em] uppercase ${isDark ? "text-[#f8f2e7]" : "text-[#231d17]"}`}>
                          Profile
                        </span>
                        <span className={isDark ? "text-[#bcb1a1]" : "text-[#5e564c]"}>{dish.spiceLevel}</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Wine className="mt-0.5 h-4 w-4 shrink-0 text-[#c9a45c]" aria-hidden="true" />
                      <div>
                        <span className={`block font-semibold tracking-[0.14em] uppercase ${isDark ? "text-[#f8f2e7]" : "text-[#231d17]"}`}>
                          Pairing
                        </span>
                        <span className={isDark ? "text-[#ebd298]" : "text-[#8f6b28]"}>{dish.pairingSuggestion}</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5 sm:col-span-2">
                      <Leaf className="mt-0.5 h-4 w-4 shrink-0 text-[#c9a45c]" aria-hidden="true" />
                      <div>
                        <span className={`font-semibold tracking-[0.14em] uppercase ${isDark ? "text-[#f8f2e7]" : "text-[#231d17]"}`}>
                          Ingredients:{" "}
                        </span>
                        <span className={isDark ? "text-[#bcb1a1]" : "text-[#5e564c]"}>{dish.ingredients.join(", ")}</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5 sm:col-span-2">
                      <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#c9a45c]" aria-hidden="true" />
                      <div>
                        <span className={`font-semibold tracking-[0.14em] uppercase ${isDark ? "text-[#f8f2e7]" : "text-[#231d17]"}`}>
                          Allergens:{" "}
                        </span>
                        <span className={isDark ? "text-[#bcb1a1]" : "text-[#5e564c]"}>
                          {dish.allergens.length ? dish.allergens.join(", ") : "None declared"}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap gap-4">
                    <Link
                      href="/reservations"
                      className={`inline-flex min-h-[46px] items-center gap-2 rounded-sm px-7 text-xs font-semibold tracking-[0.2em] uppercase transition-colors ${
                        isDark
                          ? "bg-[#c9a45c] text-[#14110e] hover:bg-[#e7cc90]"
                          : "bg-[#b68d40] text-[#fffdf9] hover:bg-[#9a742e]"
                      }`}
                    >
                      Reserve to Taste
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href="/menu"
                      className={`inline-flex min-h-[46px] items-center rounded-sm border px-6 text-xs font-semibold tracking-[0.18em] uppercase transition-colors ${
                        isDark
                          ? "border-[#d4b572]/45 text-[#f5efe4] hover:bg-white/8"
                          : "border-[#d8cbb7] bg-[#fffdf9] text-[#373028] hover:bg-[#f4ede2]"
                      }`}
                    >
                      Full Menu
                    </Link>
                  </div>
                </div>
              </LuxuryReveal>
            </section>
          );
        })}
      </div>
    </>
  );
}
