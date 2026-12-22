import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CalendarDays, Leaf, Quote, Sparkles, Star, UtensilsCrossed } from "lucide-react";
import { MENU_ITEMS, RESTAURANT, TESTIMONIALS, WHY_CHOOSE_VAYORA } from "@/data/restaurant";
import { VayoraLogo } from "@/components/VayoraLogo";
import { LuxuryReveal, SectionHeading } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: `${RESTAURANT.brandName} — ${RESTAURANT.tagline}`,
  description: RESTAURANT.heroSubheadline,
};

export default function HomePage() {
  const featuredDishes = MENU_ITEMS.filter((item) => item.featured).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: RESTAURANT.brandName,
    description: RESTAURANT.heroSubheadline,
    servesCuisine: ["Contemporary Indian", "Vegetarian", "Fine Dining"],
    priceRange: "₹₹₹₹",
    telephone: RESTAURANT.contact.phoneDisplay,
    email: RESTAURANT.contact.email,
    acceptsReservations: "True",
    address: {
      "@type": "PostalAddress",
      streetAddress: RESTAURANT.contact.addressLine1,
      addressLocality: RESTAURANT.contact.city,
      addressCountry: RESTAURANT.contact.country,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 1. Light Luxury Editorial Hero */}
      <section className="relative overflow-hidden border-b border-[#e4d9c9] bg-gradient-to-br from-[#fffdf9] via-[#faf6ef] to-[#f1eae0]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-0 h-[560px] w-[560px] rounded-full bg-[#d4b572]/18 blur-[120px]"
        />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-14 sm:py-20 lg:grid-cols-12 lg:gap-14 lg:px-8 lg:py-24">
          <div className="flex flex-col items-start lg:col-span-6">
            <VayoraLogo variant="crest" priority className="mb-7" />

            <div className="mb-4 flex items-center gap-3">
              <span className="gold-rule-left w-10" aria-hidden="true" />
              <span className="text-[11px] font-semibold tracking-[0.3em] text-[#9a742e] uppercase">
                {RESTAURANT.tagline}
              </span>
            </div>

            <h1 className="font-display text-5xl leading-[1.04] font-medium text-[#231d17] sm:text-6xl lg:text-[4.5rem]">
              Where Heritage Meets{" "}
              <span className="text-gold-luxury italic">Quiet Luxury</span>
            </h1>

            <p className="mt-6 max-w-xl text-[16px] leading-[1.82] text-[#5e564c]">
              {RESTAURANT.heroSubheadline}
            </p>

            <div className="mt-9 flex w-full flex-col gap-3.5 sm:w-auto sm:flex-row">
              <Link
                href="/reservations"
                className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-sm bg-[#b68d40] px-8 text-xs font-semibold tracking-[0.22em] text-[#fffdf9] uppercase shadow-[0_12px_28px_rgba(182,141,64,0.28)] transition-all hover:bg-[#9a742e]"
              >
                <CalendarDays className="h-4 w-4" aria-hidden="true" />
                Reserve a Table
              </Link>
              <Link
                href="/menu"
                className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-sm border border-[#b68d40]/60 bg-[#fffdf9] px-8 text-xs font-semibold tracking-[0.22em] text-[#8f6b28] uppercase transition-all hover:border-[#8f6b28] hover:bg-[#f4ede2]"
              >
                <UtensilsCrossed className="h-4 w-4" aria-hidden="true" />
                Explore Our Menu
              </Link>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#e0d4c3] pt-6 text-[11px] font-medium tracking-[0.18em] text-[#7c7368] uppercase">
              <span>100% Vegetarian</span>
              <span className="h-1 w-1 rounded-full bg-[#b68d40]" aria-hidden="true" />
              <span>Seven-Course Tasting</span>
              <span className="h-1 w-1 rounded-full bg-[#b68d40]" aria-hidden="true" />
              <span>Jain &amp; Vegan Options</span>
            </div>
          </div>

          {/* Right Framed Culinary Visual */}
          <div className="relative lg:col-span-6">
            <div className="editorial-frame relative overflow-hidden rounded-sm border border-[#d4b572]/55 bg-[#fffdf9] p-3 sm:p-4">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm">
                <Image
                  src="/images/gallery-catering.jpg"
                  alt="Candlelit luxury dining hall with hammered antique brass vessels and ivory orchids at VAYORA DINING"
                  fill
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="flex items-center justify-between px-2 pt-4 pb-1">
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.24em] text-[#9a742e] uppercase">
                    Evening Service
                  </p>
                  <p className="font-display text-xl text-[#231d17]">
                    The Golden Arc Tasting Ritual
                  </p>
                </div>
                <Link
                  href="/services#tasting"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#d4b572] text-[#8f6b28] transition-colors hover:bg-[#b68d40] hover:text-[#fffdf9]"
                  aria-label="Explore Tasting Ritual"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Brand Introduction Strip */}
      <section className="bg-[#fffdf9] py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <div className="editorial-frame overflow-hidden rounded-sm border border-[#e4d9c9] bg-[#faf6ef] p-3">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm">
                <Image
                  src="/images/dish-gucchi-pulao.jpg"
                  alt="Kashmiri Gucchi and Aged Saffron Pulao served in a stone handi with antique brass lid"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <SectionHeading
              align="left"
              eyebrow="Brand Introduction"
              title="Slow-Simmered Heritage, Presented in Light"
              description="VAYORA DINING reimagines India's royal vegetarian culinary traditions inside a serene, warm-ivory sanctuary. Single-origin Pampore saffron, wild Himalayan morels, heirloom grains, and heartfelt seva unite in every course."
            />
            <div className="mt-8 grid grid-cols-3 gap-6 border-y border-[#e4d9c9] py-6">
              <div>
                <p className="font-display text-3xl text-[#8f6b28] sm:text-4xl">100%</p>
                <p className="mt-1 text-[10.5px] font-medium tracking-[0.18em] text-[#7c7368] uppercase">
                  Pure Vegetarian
                </p>
              </div>
              <div>
                <p className="font-display text-3xl text-[#8f6b28] sm:text-4xl">24 hrs</p>
                <p className="mt-1 text-[10.5px] font-medium tracking-[0.18em] text-[#7c7368] uppercase">
                  Slow-Fire Craft
                </p>
              </div>
              <div>
                <p className="font-display text-3xl text-[#8f6b28] sm:text-4xl">7</p>
                <p className="mt-1 text-[10.5px] font-medium tracking-[0.18em] text-[#7c7368] uppercase">
                  Tasting Courses
                </p>
              </div>
            </div>
            <div className="mt-7">
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 border-b border-[#b68d40] pb-1 text-xs font-semibold tracking-[0.22em] text-[#8f6b28] uppercase transition-colors hover:border-[#231d17] hover:text-[#231d17]"
              >
                <span>Read Our Full Story</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured Dishes Preview */}
      <section className="border-t border-[#e4d9c9] bg-[#f4ede2] py-20 sm:py-26">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="Featured Dishes"
            title="Curated Highlights from Our Kitchen"
            description="A glimpse into the flavours defining VAYORA DINING. Explore the complete collection on our dedicated Signature Dishes and Menu pages."
          />

          <div className="mt-14 grid gap-7 md:grid-cols-3">
            {featuredDishes.map((dish, idx) => (
              <LuxuryReveal key={dish.id} delay={idx * 0.08}>
                <Link
                  href="/signature-dishes"
                  className="group flex h-full flex-col overflow-hidden rounded-sm border border-[#e0d4c2] bg-[#fffdf9] p-3 shadow-[0_14px_36px_rgba(35,29,23,0.06)] transition-all duration-400 hover:-translate-y-1 hover:border-[#b68d40] hover:shadow-[0_22px_50px_rgba(35,29,23,0.12)]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-[#e8ddd0]">
                    <Image
                      src={dish.image}
                      alt={dish.imageAlt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-2xl leading-snug text-[#231d17] group-hover:text-[#8f6b28]">
                        {dish.name}
                      </h3>
                      <span className="shrink-0 font-display text-xl font-semibold text-[#9a742e]">
                        ₹{dish.priceINR.toLocaleString("en-IN")}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#5e564c]">{dish.subtitle}</p>
                    <div className="mt-auto flex items-center gap-2 pt-4 text-[10.5px] font-semibold tracking-[0.18em] text-[#8f6b28] uppercase">
                      <Leaf className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{dish.spiceLevel}</span>
                    </div>
                  </div>
                </Link>
              </LuxuryReveal>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <Link
              href="/signature-dishes"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-sm bg-[#b68d40] px-7 text-xs font-semibold tracking-[0.2em] text-[#fffdf9] uppercase hover:bg-[#9a742e]"
            >
              View Signature Dishes
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/menu"
              className="inline-flex min-h-[48px] items-center rounded-sm border border-[#b68d40]/55 bg-[#fffdf9] px-7 text-xs font-semibold tracking-[0.2em] text-[#8f6b28] uppercase hover:bg-[#faf6ef]"
            >
              Browse Full Menu
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Restaurant Highlights */}
      <section className="border-t border-[#e4d9c9] bg-[#fffdf9] py-20 sm:py-26">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="Restaurant Highlights"
            title="The VAYORA Experience"
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_VAYORA.slice(0, 3).map((item, idx) => (
              <LuxuryReveal
                key={item.number}
                delay={idx * 0.08}
                className="rounded-sm border border-[#e4d9c9] bg-[#faf6ef] p-8"
              >
                <span className="font-display text-3xl text-[#b68d40]">{item.number}</span>
                <div className="gold-rule-left my-4 w-10" aria-hidden="true" />
                <h3 className="font-display text-2xl text-[#231d17]">{item.title}</h3>
                <p className="mt-3 text-sm leading-[1.78] text-[#5e564c]">{item.description}</p>
              </LuxuryReveal>
            ))}
          </div>

          <div className="mt-16 rounded-sm border border-[#e4d9c9] bg-[#f7f1e7] p-8 text-center sm:p-12">
            <Quote className="mx-auto h-7 w-7 text-[#b68d40]/60" aria-hidden="true" />
            <blockquote className="mx-auto mt-4 max-w-3xl font-display text-2xl leading-[1.45] text-[#231d17] italic sm:text-3xl">
              &ldquo;{TESTIMONIALS[0].quote}&rdquo;
            </blockquote>
            <div className="mt-5 flex items-center justify-center gap-1" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-[#b68d40] text-[#b68d40]" aria-hidden="true" />
              ))}
            </div>
            <p className="mt-2 text-xs font-semibold tracking-[0.2em] text-[#8f6b28] uppercase">
              {TESTIMONIALS[0].guestName}
            </p>
          </div>
        </div>
      </section>

      {/* 5. Reservation CTA */}
      <section className="relative overflow-hidden border-t border-[#e4d9c9] bg-gradient-to-r from-[#ede3d4] via-[#f6efe3] to-[#ede3d4] py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.28em] text-[#8f6b28] uppercase">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Evening &amp; Private Dining</span>
          </div>
          <h2 className="mt-4 font-display text-4xl font-medium text-[#231d17] sm:text-5xl">
            Allow Us to Prepare <span className="text-gold-luxury italic">Your Table</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[15.5px] leading-[1.8] text-[#5e564c]">
            Reserve online for weekday lunches, seven-course tasting rituals, or intimate private celebrations. Our concierge confirms every seating personally.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/reservations"
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-sm bg-[#b68d40] px-9 text-xs font-semibold tracking-[0.22em] text-[#fffdf9] uppercase shadow-[0_12px_28px_rgba(182,141,64,0.28)] hover:bg-[#9a742e]"
            >
              <CalendarDays className="h-4 w-4" aria-hidden="true" />
              Reserve Now
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-[52px] items-center justify-center rounded-sm border border-[#b68d40]/60 bg-[#fffdf9] px-9 text-xs font-semibold tracking-[0.22em] text-[#8f6b28] uppercase hover:bg-[#faf6ef]"
            >
              Contact Concierge
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
