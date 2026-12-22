import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Flame, Leaf, ShieldAlert, Wine } from "lucide-react";
import { MENU_ITEMS, RESTAURANT } from "@/data/restaurant";
import { LuxuryReveal, PageHero } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Signature Dishes",
  description:
    "A dedicated culinary showcase of the signature vegetarian creations crafted at VAYORA DINING.",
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
        description="Every signature plate represents months of testing — balancing heirloom Indian aromatics, modern plating restraint, and luminous visual artistry."
      />

      <section className="bg-[#faf6ef] py-18 sm:py-24">
        <div className="mx-auto max-w-7xl space-y-20 px-6 lg:px-8 sm:space-y-28">
          {signatures.map((dish, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <LuxuryReveal
                key={dish.id}
                className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16"
              >
                <div className={`lg:col-span-6 ${reverse ? "lg:order-2" : ""}`}>
                  <div className="editorial-frame overflow-hidden rounded-sm border border-[#e0d3c0] bg-[#fffdf9] p-3">
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-[#e8ddd0]">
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
                  <span className="text-[11px] font-semibold tracking-[0.28em] text-[#9a742e] uppercase">
                    Signature 0{idx + 1}
                  </span>
                  <h2 className="mt-3 font-display text-4xl leading-tight font-medium text-[#231d17] sm:text-5xl">
                    {dish.name}
                  </h2>
                  <p className="mt-2 font-display text-2xl font-semibold text-[#9a742e]">
                    {RESTAURANT.currency.symbol}
                    {dish.priceINR.toLocaleString(RESTAURANT.currency.locale)}
                  </p>
                  <p className="mt-5 text-[15.5px] leading-[1.82] text-[#5e564c]">
                    {dish.description}
                  </p>

                  <div className="mt-7 grid gap-3.5 rounded-sm border border-[#e4d9c9] bg-[#fffdf9] p-5 text-xs sm:grid-cols-2">
                    <div className="flex items-start gap-2.5">
                      <Flame className="mt-0.5 h-4 w-4 shrink-0 text-[#b68d40]" aria-hidden="true" />
                      <div>
                        <span className="block font-semibold tracking-[0.14em] text-[#231d17] uppercase">
                          Profile
                        </span>
                        <span className="text-[#5e564c]">{dish.spiceLevel}</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Wine className="mt-0.5 h-4 w-4 shrink-0 text-[#b68d40]" aria-hidden="true" />
                      <div>
                        <span className="block font-semibold tracking-[0.14em] text-[#231d17] uppercase">
                          Pairing
                        </span>
                        <span className="text-[#8f6b28]">{dish.pairingSuggestion}</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5 sm:col-span-2">
                      <Leaf className="mt-0.5 h-4 w-4 shrink-0 text-[#b68d40]" aria-hidden="true" />
                      <div>
                        <span className="font-semibold tracking-[0.14em] text-[#231d17] uppercase">
                          Ingredients:{" "}
                        </span>
                        <span className="text-[#5e564c]">{dish.ingredients.join(", ")}</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5 sm:col-span-2">
                      <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#b68d40]" aria-hidden="true" />
                      <div>
                        <span className="font-semibold tracking-[0.14em] text-[#231d17] uppercase">
                          Allergens:{" "}
                        </span>
                        <span className="text-[#5e564c]">
                          {dish.allergens.length ? dish.allergens.join(", ") : "None declared"}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap gap-4">
                    <Link
                      href="/reservations"
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-sm bg-[#b68d40] px-7 text-xs font-semibold tracking-[0.2em] text-[#fffdf9] uppercase hover:bg-[#9a742e]"
                    >
                      Reserve to Taste
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href="/menu"
                      className="inline-flex min-h-[46px] items-center rounded-sm border border-[#d8cbb7] bg-[#fffdf9] px-6 text-xs font-semibold tracking-[0.18em] text-[#373028] uppercase hover:bg-[#f4ede2]"
                    >
                      Full Menu
                    </Link>
                  </div>
                </div>
              </LuxuryReveal>
            );
          })}
        </div>
      </section>
    </>
  );
}
