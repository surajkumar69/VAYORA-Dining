import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CalendarDays, Gift, Leaf, Quote, Sparkles, Star, UtensilsCrossed } from "lucide-react";
import { GIFT_VOUCHER_CONFIG, MENU_ITEMS, RESTAURANT, TESTIMONIALS, WHY_CHOOSE_VAYORA } from "@/data/restaurant";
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

      {/* 1. DARK BAND — Dramatic Obsidian & Gold Hero */}
      <section className="relative overflow-hidden border-b border-[#d4b572]/30 bg-gradient-to-br from-[#14110e] via-[#1c1712] to-[#110f0c]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 right-0 h-[560px] w-[560px] rounded-full bg-[#c9a45c]/14 blur-[130px]"
        />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-14 sm:py-20 lg:grid-cols-12 lg:gap-14 lg:px-8 lg:py-24">
          <div className="flex flex-col items-start lg:col-span-6">
            <VayoraLogo variant="crest" priority className="mb-7" />

            <div className="mb-4 flex items-center gap-3">
              <span className="gold-rule-left w-10" aria-hidden="true" />
              <span className="text-[11px] font-semibold tracking-[0.3em] text-[#dfc282] uppercase">
                {RESTAURANT.tagline}
              </span>
            </div>

            <h1 className="font-display text-5xl leading-[1.04] font-medium text-[#f8f2e7] sm:text-6xl lg:text-[4.5rem]">
              Where Heritage Meets{" "}
              <span className="text-[#e7cc90] italic">Light &amp; Obsidian</span>
            </h1>

            <p className="mt-6 max-w-xl text-[16px] leading-[1.82] text-[#cbc1b1]">
              {RESTAURANT.heroSubheadline}
            </p>

            <div className="mt-9 flex w-full flex-col gap-3.5 sm:w-auto sm:flex-row sm:flex-wrap">
              <Link
                href="/reservations"
                className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-sm bg-[#c9a45c] px-7 text-xs font-semibold tracking-[0.2em] text-[#14110e] uppercase shadow-[0_12px_30px_rgba(201,164,92,0.28)] transition-all hover:bg-[#e7cc90]"
              >
                <CalendarDays className="h-4 w-4" aria-hidden="true" />
                Reserve a Table
              </Link>
              <Link
                href="/menu"
                className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-sm border border-[#d4b572]/55 bg-white/[0.04] px-7 text-xs font-semibold tracking-[0.2em] text-[#f5efe4] uppercase transition-all hover:border-[#ebd298] hover:bg-white/[0.09]"
              >
                <UtensilsCrossed className="h-4 w-4 text-[#dfc282]" aria-hidden="true" />
                Explore Our Menu
              </Link>
              <Link
                href="/gift-vouchers"
                className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-sm border border-[#d4b572]/40 bg-[#c9a45c]/12 px-6 text-xs font-semibold tracking-[0.2em] text-[#ebd298] uppercase transition-all hover:border-[#ebd298] hover:bg-[#c9a45c] hover:text-[#14110e]"
              >
                <Gift className="h-4 w-4" aria-hidden="true" />
                Gift Vouchers
              </Link>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-6 text-[11px] font-medium tracking-[0.18em] text-[#b2a797] uppercase">
              <span>100% Vegetarian</span>
              <span className="h-1 w-1 rounded-full bg-[#d4b572]" aria-hidden="true" />
              <span>Seven-Course Tasting</span>
              <span className="h-1 w-1 rounded-full bg-[#d4b572]" aria-hidden="true" />
              <span>Jain &amp; Vegan Options</span>
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <div className="relative overflow-hidden rounded-sm border border-[#d4b572]/45 bg-[#1b1713] p-3 shadow-[0_30px_70px_rgba(0,0,0,0.55)] sm:p-4">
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
                  <p className="text-[10px] font-semibold tracking-[0.24em] text-[#dfc282] uppercase">
                    Evening Service
                  </p>
                  <p className="font-display text-xl text-[#f8f2e7]">
                    The Golden Arc Tasting Ritual
                  </p>
                </div>
                <Link
                  href="/services#tasting"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#d4b572]/60 text-[#ebd298] transition-colors hover:bg-[#c9a45c] hover:text-[#14110e]"
                  aria-label="Explore Tasting Ritual"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. LIGHT BAND — Warm Ivory Brand Introduction */}
      <section className="bg-[#faf6ef] py-20 sm:py-26">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <div className="editorial-frame overflow-hidden rounded-sm border border-[#e4d9c9] bg-[#fffdf9] p-3">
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
              title="Slow-Simmered Heritage, Balanced in Contrast"
              description="VAYORA DINING unites warm ivory serenity with candlelit obsidian intimacy. Single-origin Pampore saffron, wild Himalayan morels, heirloom grains, and heartfelt seva anchor every course."
            />
            <div className="mt-8 grid grid-cols-3 gap-6 border-y border-[#dfd3c2] py-6">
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

      {/* 3. DARK BAND — Deep Charcoal Featured Dishes Showcase */}
      <section className="border-y border-[#d4b572]/25 bg-[#161310] py-20 sm:py-26">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mb-4 flex items-center justify-center gap-3">
              <span className="gold-rule w-10" aria-hidden="true" />
              <span className="text-[11px] font-semibold tracking-[0.28em] text-[#dfc282] uppercase">
                Featured Dishes
              </span>
              <span className="gold-rule w-10" aria-hidden="true" />
            </div>
            <h2 className="font-display text-4xl font-medium text-[#f8f2e7] sm:text-5xl">
              Curated Highlights from Our Kitchen
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.78] text-[#bcb1a1]">
              A luminous preview against obsidian stone. Explore the complete collection on our dedicated Signature Dishes and Menu pages.
            </p>
          </div>

          <div className="mt-14 grid gap-7 md:grid-cols-3">
            {featuredDishes.map((dish, idx) => (
              <LuxuryReveal key={dish.id} delay={idx * 0.08}>
                <Link
                  href="/signature-dishes"
                  className="group flex h-full flex-col overflow-hidden rounded-sm border border-[#d4b572]/28 bg-[#201b16] p-3 shadow-[0_20px_50px_rgba(0,0,0,0.4)] transition-all duration-400 hover:-translate-y-1 hover:border-[#ebd298]/65"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-[#12100e]">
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
                      <h3 className="font-display text-2xl leading-snug text-[#f8f2e7] group-hover:text-[#ebd298]">
                        {dish.name}
                      </h3>
                      <span className="shrink-0 font-display text-xl font-semibold text-[#dfc282]">
                        ₹{dish.priceINR.toLocaleString("en-IN")}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#bcb1a1]">{dish.subtitle}</p>
                    <div className="mt-auto flex items-center gap-2 pt-4 text-[10.5px] font-semibold tracking-[0.18em] text-[#dfc282] uppercase">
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
              className="inline-flex min-h-[48px] items-center gap-2 rounded-sm bg-[#c9a45c] px-7 text-xs font-semibold tracking-[0.2em] text-[#14110e] uppercase hover:bg-[#e7cc90]"
            >
              View Signature Dishes
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/menu"
              className="inline-flex min-h-[48px] items-center rounded-sm border border-[#d4b572]/50 bg-transparent px-7 text-xs font-semibold tracking-[0.2em] text-[#f5efe4] uppercase hover:bg-white/6"
            >
              Browse Full Menu
            </Link>
          </div>
        </div>
      </section>

      {/* 4. LIGHT BAND — Soft Cream & Beige Highlights + Guest Quote */}
      <section className="bg-[#fffdf9] py-20 sm:py-26">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading eyebrow="Restaurant Highlights" title="The VAYORA Experience" />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_VAYORA.slice(0, 3).map((item, idx) => (
              <LuxuryReveal
                key={item.number}
                delay={idx * 0.08}
                className="rounded-sm border border-[#e4d9c9] bg-[#faf6ef] p-8 shadow-[0_6px_24px_rgba(35,29,23,0.04)]"
              >
                <span className="font-display text-3xl text-[#b68d40]">{item.number}</span>
                <div className="gold-rule-left my-4 w-10" aria-hidden="true" />
                <h3 className="font-display text-2xl text-[#231d17]">{item.title}</h3>
                <p className="mt-3 text-sm leading-[1.78] text-[#5e564c]">{item.description}</p>
              </LuxuryReveal>
            ))}
          </div>

          <div className="mt-16 rounded-sm border border-[#e0d3c0] bg-[#f4ede2] p-8 text-center sm:p-12">
            <Quote className="mx-auto h-7 w-7 text-[#b68d40]/70" aria-hidden="true" />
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

      {/* 5. SOFT BEIGE & GOLD BAND — Premium Gift Vouchers Highlight */}
      <section className="relative overflow-hidden border-t border-[#e0d3c0] bg-gradient-to-br from-[#f4ede2] via-[#efe5d5] to-[#f8f2e8] py-20 sm:py-26">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#d4b572]/22 blur-[100px]"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
          <div className="lg:col-span-6">
            <LuxuryReveal>
              <div className="mb-4 flex items-center gap-3">
                <span className="gold-rule-left w-10" aria-hidden="true" />
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.28em] text-[#9a742e] uppercase">
                  <Gift className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>The Art of Gifting</span>
                </span>
              </div>
              <h2 className="font-display text-4xl leading-[1.08] font-medium text-[#231d17] sm:text-5xl">
                Premium{" "}
                <span className="text-gold-luxury italic">Gift Vouchers</span>
              </h2>
              <p className="mt-5 max-w-xl text-[15.5px] leading-[1.82] text-[#5e564c]">
                Share an unhurried evening of candlelight, aroma, and warm vegetarian hospitality.
                Personalize your digital keepsake preview and enquire directly with our concierge via WhatsApp.
              </p>

              {/* Sample Denomination Pills */}
              <div className="mt-7 flex flex-wrap gap-2.5">
                {GIFT_VOUCHER_CONFIG.amounts.map((opt) => (
                  <Link
                    key={opt.value}
                    href="/gift-vouchers"
                    className={`rounded-sm border px-4 py-2 font-display text-lg font-semibold transition-colors ${
                      opt.featured
                        ? "border-[#b68d40] bg-[#b68d40] text-[#fffdf9] hover:bg-[#9a742e]"
                        : "border-[#d4b572]/70 bg-[#fffdf9] text-[#231d17] hover:border-[#b68d40] hover:text-[#8f6b28]"
                    }`}
                  >
                    {opt.label}
                  </Link>
                ))}
                <Link
                  href="/gift-vouchers"
                  className="rounded-sm border border-[#c8b89b] bg-transparent px-4 py-2 font-display text-lg font-medium text-[#5e564c] transition-colors hover:border-[#b68d40] hover:text-[#231d17]"
                >
                  Custom
                </Link>
              </div>
              <p className="mt-3 text-[11px] text-[#7c7368]">
                Sample configurable values · Enquiry via WhatsApp (no online payment)
              </p>

              <div className="mt-8">
                <Link
                  href="/gift-vouchers"
                  className="group inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-sm bg-[#161310] px-8 text-xs font-semibold tracking-[0.22em] text-[#ebd298] uppercase shadow-[0_14px_32px_rgba(22,19,16,0.2)] transition-all hover:bg-[#2a231c]"
                >
                  <Gift className="h-4 w-4 text-[#d4b572]" aria-hidden="true" />
                  <span>Personalize a Gift Voucher</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
            </LuxuryReveal>
          </div>

          {/* Interactive-style Dual-Tone Voucher Card Visual */}
          <div className="lg:col-span-6">
            <LuxuryReveal delay={0.12}>
              <Link
                href="/gift-vouchers"
                aria-label="Personalize a VAYORA DINING Gift Voucher"
                className="group relative block overflow-hidden rounded-md border border-[#d4b572]/60 bg-gradient-to-br from-[#211c16] via-[#15120e] to-[#0d0b09] p-7 text-[#f8f2e7] shadow-[0_28px_68px_rgba(35,29,23,0.24)] transition-transform duration-500 hover:-translate-y-1 sm:p-9"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3 rounded-sm border border-[#d4b572]/32 sm:inset-4"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-[#c9a45c]/22 blur-[65px] transition-opacity duration-500 group-hover:opacity-100"
                />

                <div className="relative z-10 flex min-h-[250px] flex-col justify-between gap-6 sm:min-h-[280px]">
                  <div className="flex items-start justify-between gap-4">
                    <VayoraLogo variant="navbar" tone="dark" />
                    <div className="text-right">
                      <span className="inline-block rounded-sm border border-[#d4b572]/45 bg-white/[0.05] px-2.5 py-1 text-[9.5px] font-semibold tracking-[0.22em] text-[#ebd298] uppercase">
                        Gift Voucher
                      </span>
                      <p className="mt-2 font-display text-4xl leading-none font-semibold text-[#e7cc90]">
                        ₹2,000
                      </p>
                    </div>
                  </div>

                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.26em] text-[#b2a797] uppercase">
                      Presented Exclusively To
                    </p>
                    <p className="mt-1 font-display text-3xl text-[#f8f2e7] italic sm:text-4xl">
                      Someone Extraordinary
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#cbc1b1]">
                      &ldquo;An invitation to pause, savor, and celebrate in warmth &amp; gold.&rdquo;
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#d4b572]/25 pt-4">
                    <span className="font-mono text-[10px] tracking-[0.18em] text-[#dfc282] uppercase">
                      Ivory &amp; Obsidian Editions
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold tracking-[0.18em] text-[#ebd298] uppercase transition-transform group-hover:translate-x-1">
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

      {/* 6. DARK BAND — Dramatic Espresso Reservation Call-to-Action */}
      <section className="relative overflow-hidden border-t border-[#d4b572]/30 bg-gradient-to-br from-[#1b1611] via-[#15120e] to-[#110f0c] py-20 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-[320px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#c9a45c]/12 blur-[120px]"
        />
        <div className="relative mx-auto max-w-3xl px-6 text-center">
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.28em] text-[#dfc282] uppercase">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Evening &amp; Private Dining</span>
          </div>
          <h2 className="mt-4 font-display text-4xl font-medium text-[#f8f2e7] sm:text-5xl">
            Allow Us to Prepare <span className="text-[#e7cc90] italic">Your Table</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[15.5px] leading-[1.8] text-[#cbc1b1]">
            Reserve online for weekday lunches, seven-course tasting rituals, or intimate private celebrations. Our concierge confirms every seating personally.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/reservations"
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-sm bg-[#c9a45c] px-9 text-xs font-semibold tracking-[0.22em] text-[#14110e] uppercase shadow-[0_12px_28px_rgba(201,164,92,0.25)] hover:bg-[#e7cc90]"
            >
              <CalendarDays className="h-4 w-4" aria-hidden="true" />
              Reserve Now
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-[52px] items-center justify-center rounded-sm border border-[#d4b572]/55 px-9 text-xs font-semibold tracking-[0.22em] text-[#f5efe4] uppercase hover:bg-white/6"
            >
              Contact Concierge
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
