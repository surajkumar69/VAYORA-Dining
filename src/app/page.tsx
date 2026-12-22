import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CalendarDays, Gift, Leaf, Quote, Sparkles, Star } from "lucide-react";
import { GIFT_VOUCHER_CONFIG, MENU_ITEMS, RESTAURANT, TESTIMONIALS, WHY_CHOOSE_VAYORA } from "@/data/restaurant";
import { HeroSection } from "@/components/HeroSection";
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
    servesCuisine: ["Contemporary Indian", "Vegetarian", "Non-Vegetarian", "Fine Dining"],
    priceRange: "$$$",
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

      {/* 1. DARK BAND — Cinematic Editorial Hero */}
      <HeroSection />

      {/* 2. LIGHT BAND — Warm Ivory Brand Introduction */}
      <section className="bg-[#f7f2e9] py-20 sm:py-26">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-6 lg:grid-cols-12 lg:px-8">
          <LuxuryReveal className="lg:col-span-5">
            <div className="editorial-frame overflow-hidden rounded-sm border border-[#e0d3be] bg-[#fcf9f3] p-3">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm">
                <Image
                  src="/images/dish-gucchi-pulao.jpg"
                  alt="Kashmiri Gucchi and Aged Saffron Pulao served in a stone handi with antique brass lid"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="scroll-parallax-media object-cover"
                />
              </div>
            </div>
          </LuxuryReveal>

          <div className="lg:col-span-7">
            <SectionHeading
              align="left"
              eyebrow="Brand Introduction"
              title="Slow-Simmered Heritage, Balanced in Contrast"
              description="VAYORA DINING unites warm ivory serenity with candlelit obsidian intimacy. Single-origin Pampore saffron, wild Himalayan morels, heirloom grains, and heartfelt seva anchor every course."
            />
            <div className="mt-8 grid grid-cols-3 gap-4 border-y border-[#dfd3c0] py-6 sm:gap-6">
              <div>
                <p className="font-display text-3xl text-[#8f6b28] sm:text-4xl">Veg &amp; Non-Veg</p>
                <p className="mt-1 text-[10px] font-medium tracking-[0.16em] text-[#72675a] uppercase sm:text-[10.5px]">
                  Dual Kitchen Craft
                </p>
              </div>
              <div>
                <p className="font-display text-3xl text-[#8f6b28] sm:text-4xl">24 hrs</p>
                <p className="mt-1 text-[10px] font-medium tracking-[0.16em] text-[#72675a] uppercase sm:text-[10.5px]">
                  Slow-Fire Craft
                </p>
              </div>
              <div>
                <p className="font-display text-3xl text-[#8f6b28] sm:text-4xl">7</p>
                <p className="mt-1 text-[10px] font-medium tracking-[0.16em] text-[#72675a] uppercase sm:text-[10.5px]">
                  Tasting Courses
                </p>
              </div>
            </div>
            <div className="mt-7">
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 border-b border-[#c9a96e] pb-1 text-xs font-semibold tracking-[0.22em] text-[#8f6b28] uppercase transition-colors hover:border-[#171411] hover:text-[#171411]"
              >
                <span>Read Our Full Story</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. DARK BAND — Deep Obsidian Featured Dishes Showcase */}
      <section className="border-y border-[#c9a96e]/26 bg-[#171411] py-20 sm:py-26">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeading
            tone="dark"
            eyebrow="Featured Dishes"
            title="Curated Highlights from Our Kitchen"
            description="A luminous preview against warm charcoal and obsidian. Explore the complete collection on our dedicated Signature Dishes and Menu pages."
          />

          <div className="mt-14 grid gap-7 md:grid-cols-3">
            {featuredDishes.map((dish, idx) => (
              <LuxuryReveal key={dish.id} delay={idx * 0.08}>
                <Link
                  href="/signature-dishes"
                  className="group flex h-full flex-col overflow-hidden rounded-sm border border-[#c9a96e]/26 bg-[#29231d] p-3 shadow-[0_20px_50px_rgba(0,0,0,0.38)] transition-all duration-400 hover:-translate-y-1 hover:border-[#e5cc99]/65"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-[#171411]">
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
                      <h3 className="font-display text-2xl leading-snug text-[#f7f2e9] transition-colors group-hover:text-[#e5cc99]">
                        {dish.name}
                      </h3>
                      <span className="shrink-0 font-display text-xl font-semibold text-[#dfc38e]">
                        ${dish.priceUSD.toLocaleString("en-US")}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#c8bdb0]">{dish.subtitle}</p>
                    <div className="mt-auto flex items-center justify-between gap-2 pt-4 text-[10.5px] font-semibold tracking-[0.18em] text-[#dfc38e] uppercase">
                      <span className="inline-flex items-center gap-1.5">
                        <Leaf className="h-3.5 w-3.5" aria-hidden="true" />
                        {dish.spiceLevel}
                      </span>
                      <span
                        className={`rounded-sm border px-2 py-0.5 text-[9.5px] ${
                          dish.foodType === "veg"
                            ? "border-emerald-500/45 text-emerald-300"
                            : "border-rose-400/45 text-rose-300"
                        }`}
                      >
                        {dish.foodType === "veg" ? "Veg" : "Non-Veg"}
                      </span>
                    </div>
                  </div>
                </Link>
              </LuxuryReveal>
            ))}
          </div>

          <div className="mt-12 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/signature-dishes"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-[#c9a96e] px-7 text-xs font-semibold tracking-[0.2em] text-[#171411] uppercase transition-colors hover:bg-[#e5cc99]"
            >
              <span>View Signature Dishes</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/menu"
              className="inline-flex min-h-[48px] items-center justify-center rounded-sm border border-[#c9a96e]/50 bg-transparent px-7 text-xs font-semibold tracking-[0.2em] text-[#f7f2e9] uppercase transition-colors hover:bg-white/8"
            >
              Browse Full Menu
            </Link>
          </div>
        </div>
      </section>

      {/* 4. LIGHT BAND — Warm Ivory Highlights & Guest Quote */}
      <section className="bg-[#fcf9f3] py-20 sm:py-26">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Restaurant Highlights" title="The VAYORA Experience" />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_VAYORA.slice(0, 3).map((item, idx) => (
              <LuxuryReveal
                key={item.number}
                delay={idx * 0.08}
                className="rounded-sm border border-[#e3d7c4] bg-[#f7f2e9] p-7 shadow-[0_8px_26px_rgba(23,20,17,0.04)] sm:p-8"
              >
                <span className="font-display text-3xl text-[#c9a96e]">{item.number}</span>
                <div className="gold-rule-left my-4 w-10" aria-hidden="true" />
                <h3 className="font-display text-2xl text-[#171411]">{item.title}</h3>
                <p className="mt-3 text-sm leading-[1.8] text-[#4e453b]">{item.description}</p>
              </LuxuryReveal>
            ))}
          </div>

          <LuxuryReveal className="mt-16 rounded-sm border border-[#dfd1bc] bg-[#e8ddcc]/65 p-8 text-center sm:p-12">
            <Quote className="mx-auto h-7 w-7 text-[#967236]/75" aria-hidden="true" />
            <blockquote className="mx-auto mt-4 max-w-3xl font-display text-2xl leading-[1.45] text-[#171411] italic sm:text-3xl">
              &ldquo;{TESTIMONIALS[0].quote}&rdquo;
            </blockquote>
            <div className="mt-5 flex items-center justify-center gap-1" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-[#c9a96e] text-[#c9a96e]" aria-hidden="true" />
              ))}
            </div>
            <p className="mt-2 text-xs font-semibold tracking-[0.2em] text-[#8f6b28] uppercase">
              {TESTIMONIALS[0].guestName}
            </p>
          </LuxuryReveal>
        </div>
      </section>

      {/* 5. SOFT BEIGE BAND — Premium Gift Vouchers Highlight */}
      <section className="relative overflow-hidden border-t border-[#ddd0ba] bg-gradient-to-br from-[#e8ddcc] via-[#efe5d5] to-[#f7f2e9] py-20 sm:py-26">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#c9a96e]/22 blur-[100px]"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
          <div className="lg:col-span-6">
            <LuxuryReveal>
              <div className="mb-4 flex items-center gap-3">
                <span className="gold-rule-left w-10" aria-hidden="true" />
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.28em] text-[#967236] uppercase">
                  <Gift className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>The Art of Gifting</span>
                </span>
              </div>
              <h2 className="font-display text-4xl leading-[1.08] font-medium text-[#171411] sm:text-5xl">
                Premium <span className="text-gold-luxury italic">Gift Vouchers</span>
              </h2>
              <p className="mt-5 max-w-xl text-[15.5px] leading-[1.82] text-[#4e453b]">
                Share an unhurried evening of candlelight, aroma, and warm Indian hospitality.
                Personalize your digital keepsake preview in USD and enquire directly by phone or email.
              </p>

              <div className="mt-7 flex flex-wrap gap-2.5">
                {GIFT_VOUCHER_CONFIG.amounts.map((opt) => (
                  <Link
                    key={opt.value}
                    href="/gift-vouchers"
                    className={`rounded-sm border px-4 py-2 font-display text-lg font-semibold transition-colors ${
                      opt.featured
                        ? "border-[#c9a96e] bg-[#c9a96e] text-[#171411] hover:bg-[#b89554]"
                        : "border-[#c9a96e]/65 bg-[#fcf9f3] text-[#171411] hover:border-[#967236] hover:text-[#967236]"
                    }`}
                  >
                    {opt.label}
                  </Link>
                ))}
                <Link
                  href="/gift-vouchers"
                  className="rounded-sm border border-[#bda887] bg-transparent px-4 py-2 font-display text-lg font-medium text-[#4e453b] transition-colors hover:border-[#967236] hover:text-[#171411]"
                >
                  Custom
                </Link>
              </div>
              <p className="mt-3 text-[11px] text-[#72675a]">
                Sample configurable USD values · Call or email enquiry (no online payment)
              </p>

              <div className="mt-8">
                <Link
                  href="/gift-vouchers"
                  className="group inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-sm bg-[#171411] px-8 text-xs font-semibold tracking-[0.22em] text-[#e5cc99] uppercase shadow-[0_14px_32px_rgba(23,20,17,0.22)] transition-all hover:bg-[#29231d] sm:w-auto"
                >
                  <Gift className="h-4 w-4 text-[#c9a96e]" aria-hidden="true" />
                  <span>Personalize a Gift Voucher</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
            </LuxuryReveal>
          </div>

          <div className="lg:col-span-6">
            <LuxuryReveal delay={0.12}>
              <Link
                href="/gift-vouchers"
                aria-label="Personalize a VAYORA DINING Gift Voucher"
                className="group relative block overflow-hidden rounded-md border border-[#c9a96e]/55 bg-gradient-to-br from-[#29231d] via-[#171411] to-[#110e0c] p-6 text-[#f7f2e9] shadow-[0_28px_68px_rgba(23,20,17,0.26)] transition-transform duration-500 hover:-translate-y-1 sm:p-9"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3 rounded-sm border border-[#c9a96e]/32 sm:inset-4"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-[#c9a96e]/20 blur-[65px]"
                />

                <div className="relative z-10 flex min-h-[250px] flex-col justify-between gap-6 sm:min-h-[280px]">
                  <div className="flex items-start justify-between gap-4">
                    <VayoraLogo variant="card" tone="dark" />
                    <div className="text-right">
                      <span className="inline-block rounded-sm border border-[#c9a96e]/45 bg-white/[0.05] px-2.5 py-1 text-[9.5px] font-semibold tracking-[0.22em] text-[#e5cc99] uppercase">
                        Gift Voucher
                      </span>
                      <p className="mt-2 font-display text-4xl leading-none font-semibold text-[#e5cc99]">
                        $200
                      </p>
                    </div>
                  </div>

                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.26em] text-[#b4a897] uppercase">
                      Presented Exclusively To
                    </p>
                    <p className="mt-1 font-display text-3xl text-[#f7f2e9] italic sm:text-4xl">
                      Someone Extraordinary
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#cec4b6]">
                      &ldquo;An invitation to pause, savor, and celebrate in warmth &amp; gold.&rdquo;
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#c9a96e]/25 pt-4">
                    <span className="font-mono text-[10px] tracking-[0.16em] text-[#dfc38e] uppercase">
                      Ivory &amp; Obsidian Editions
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold tracking-[0.18em] text-[#e5cc99] uppercase transition-transform group-hover:translate-x-1">
                      Preview Now
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </Link>
            </LuxuryReveal>
          </div>
        </div>
      </section>

      {/* 6. DARK BAND — Dramatic Obsidian Reservation Call-to-Action */}
      <section className="relative overflow-hidden border-t border-[#c9a96e]/30 bg-gradient-to-br from-[#29231d] via-[#171411] to-[#12100d] py-20 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-[320px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#c9a96e]/12 blur-[120px]"
        />
        <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-6">
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.28em] text-[#dfc38e] uppercase">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Evening &amp; Private Dining</span>
          </div>
          <h2 className="mt-4 font-display text-4xl font-medium text-[#f7f2e9] sm:text-5xl">
            Allow Us to Prepare <span className="text-gold-dark italic">Your Table</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[15.5px] leading-[1.8] text-[#cec4b6]">
            Reserve online for weekday lunches, seven-course tasting rituals, or intimate private celebrations. Our concierge confirms every seating personally.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/reservations"
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-sm bg-[#c9a96e] px-9 text-xs font-semibold tracking-[0.22em] text-[#171411] uppercase shadow-[0_12px_28px_rgba(201,169,110,0.25)] transition-colors hover:bg-[#e5cc99]"
            >
              <CalendarDays className="h-4 w-4" aria-hidden="true" />
              Reserve Now
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-[52px] items-center justify-center rounded-sm border border-[#c9a96e]/55 px-9 text-xs font-semibold tracking-[0.22em] text-[#f7f2e9] uppercase transition-colors hover:bg-white/8"
            >
              Contact Concierge
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
