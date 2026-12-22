import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Quote, Star } from "lucide-react";
import { STORY_PILLARS, TESTIMONIALS, WHY_CHOOSE_VAYORA } from "@/data/restaurant";
import { LuxuryReveal, PageHero, SectionHeading } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover the story, culinary philosophy, vegetarian and non-vegetarian craft, and heartfelt hospitality behind VAYORA DINING.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        breadcrumb="About Us"
        eyebrow="Our Story & Philosophy"
        title="Crafted with Patience,"
        accentWord="Served with Grace"
        description="A sanctuary rooted in timeless Indian culinary heritage — reimagined for today inside an atmosphere of warm ivory calm and quiet champagne gold."
      />

      {/* Story Split */}
      <section className="bg-[#fffdf9] py-20 sm:py-26">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <span className="text-[11px] font-semibold tracking-[0.28em] text-[#9a742e] uppercase">
              Our Beginning
            </span>
            <h2 className="mt-3 font-display text-4xl font-medium text-[#231d17] sm:text-5xl">
              Where Silence Becomes Part of the Meal
            </h2>
            <div className="mt-6 space-y-5 text-[15.5px] leading-[1.85] text-[#5e564c]">
              <p>
                VAYORA DINING was conceived from a simple conviction: contemporary Indian cuisine
                — both vegetarian and non-vegetarian — deserves architectural stillness, patient
                craft, and heartfelt modern hospitality.
              </p>
              <p>
                Drawing inspiration from India&apos;s enduring ethos of heartfelt hospitality —
                where every guest is welcomed as honored family — our kitchen honors slow-fire
                tradition without shortcuts. Lentils rest over gentle charcoal embers for
                twenty-four hours, spice masalas are roasted and pounded fresh each morning, and
                seasonal produce arrives directly from partner growers.
              </p>
              <p>
                Whether you join us for an unhurried weekday lunch, a celebratory seven-course
                evening ritual, or an intimate gathering in our private salons, every moment is
                choreographed around warmth, elegance, and dietary mindfulness.
              </p>
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <div className="editorial-frame overflow-hidden rounded-sm border border-[#e4d9c9] bg-[#faf6ef] p-3">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm">
                <Image
                  src="/images/dish-gucchi-pulao.jpg"
                  alt="Artisanal Kashmiri Gucchi and Aged Saffron Pulao served in dark stone handi with brass lid"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="scroll-parallax-media object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Pillars — Deep Espresso Band */}
      <section className="border-y border-[#d4b572]/25 bg-[#161310] py-20 sm:py-26">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mb-4 flex items-center justify-center gap-3">
              <span className="gold-rule w-10" aria-hidden="true" />
              <span className="text-[11px] font-semibold tracking-[0.28em] text-[#dfc282] uppercase">
                Our Mission
              </span>
              <span className="gold-rule w-10" aria-hidden="true" />
            </div>
            <h2 className="font-display text-4xl font-medium text-[#f8f2e7] sm:text-5xl">
              Four Pillars of VAYORA
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.78] text-[#bcb1a1]">
              Every ingredient sourced, every sauce reduced, and every table styled follows four enduring standards.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STORY_PILLARS.map((pillar, idx) => (
              <LuxuryReveal
                key={pillar.number}
                delay={idx * 0.08}
                className="rounded-sm border border-[#d4b572]/28 bg-[#201b16] p-7 shadow-[0_14px_34px_rgba(0,0,0,0.3)]"
              >
                <span className="font-display text-3xl text-[#dfc282]">{pillar.number}</span>
                <h3 className="mt-4 font-display text-2xl text-[#f8f2e7]">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-[1.78] text-[#bcb1a1]">{pillar.description}</p>
              </LuxuryReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Dining Experience */}
      <section className="border-t border-[#e4d9c9] bg-[#faf6ef] py-20 sm:py-26">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="The Dining Room"
            title="Why Guests Return to VAYORA"
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_VAYORA.map((item) => (
              <div
                key={item.number}
                className="rounded-sm border border-[#e4d9c9] bg-[#fffdf9] p-7"
              >
                <span className="text-[11px] font-semibold tracking-[0.22em] text-[#9a742e]">
                  {item.number}
                </span>
                <h3 className="mt-2 font-display text-2xl text-[#231d17]">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-[1.78] text-[#5e564c]">{item.description}</p>
              </div>
            ))}
          </div>

          {/* Guest Impressions */}
          <div className="mt-20 grid gap-6 lg:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="rounded-sm border border-[#e4d9c9] bg-[#fffdf9] p-7">
                <div className="flex items-center justify-between">
                  <div className="flex gap-1">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-[#b68d40] text-[#b68d40]" aria-hidden="true" />
                    ))}
                  </div>
                  <Quote className="h-5 w-5 text-[#d4b572]" aria-hidden="true" />
                </div>
                <p className="mt-5 font-display text-xl leading-relaxed text-[#231d17] italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <p className="mt-5 text-xs font-semibold tracking-[0.16em] text-[#8f6b28] uppercase">
                  {t.guestName}
                </p>
                <p className="text-[11px] text-[#7c7368]">{t.occasion}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 text-center">
            <Link
              href="/reservations"
              className="inline-flex min-h-[50px] items-center gap-2 rounded-sm bg-[#b68d40] px-8 text-xs font-semibold tracking-[0.22em] text-[#fffdf9] uppercase hover:bg-[#9a742e]"
            >
              Experience VAYORA Firsthand
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
