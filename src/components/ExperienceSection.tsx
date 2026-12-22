"use client";

import { ArrowUpRight, Check } from "lucide-react";
import { EXPERIENCES_AND_OFFERS, WHY_CHOOSE_VAYORA } from "@/data/restaurant";
import { LuxuryReveal, SectionHeading } from "./MotionPrimitives";

export function ExperienceSection() {
  return (
    <section
      id="experiences"
      aria-labelledby="experiences-heading"
      className="relative border-t border-[#c9a45c]/14 bg-[#0d0c0b] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* 11. Why Choose VAYORA DINING? */}
        <SectionHeading
          eyebrow="The VAYORA Distinction"
          title="Why Choose VAYORA DINING"
          description="Every detail — from sourcing single-origin saffron to acoustic silence and personalized dietary stewardship — exists to honor your evening."
        />
        <span id="experiences-heading" className="sr-only">
          Why Choose VAYORA Dining and Special Experiences
        </span>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_VAYORA.map((item, idx) => (
            <LuxuryReveal
              key={item.number}
              delay={idx * 0.06}
              className="group relative flex flex-col rounded-sm border border-[#c9a45c]/18 bg-[#121110]/85 p-7 transition-all duration-400 hover:border-[#c9a45c]/50 hover:bg-[#171513]"
            >
              <span className="font-display text-3xl text-[#c9a45c]/65 transition-colors group-hover:text-[#e6cb91]">
                {item.number}
              </span>
              <div className="gold-rule-left my-4 w-12" aria-hidden="true" />
              <h3 className="font-display text-2xl font-medium text-[#f5efe4]">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-[1.78] text-[#a79e90]">{item.description}</p>
            </LuxuryReveal>
          ))}
        </div>

        <div className="gold-rule my-24" aria-hidden="true" />

        {/* 12. Special Offers and Experiences */}
        <SectionHeading
          eyebrow="Special Offers & Curated Rituals"
          title="Seasonal Dining Experiences"
          description="Thoughtfully composed menus and milestone privileges crafted for weekday lunches, intimate anniversaries, and celebratory tasting evenings."
        />

        <div className="mt-14 grid gap-7 lg:grid-cols-3">
          {EXPERIENCES_AND_OFFERS.map((offer, idx) => (
            <LuxuryReveal
              key={offer.id}
              delay={idx * 0.1}
              className={`group flex flex-col justify-between rounded-sm border p-8 transition-all duration-500 ${
                idx === 0
                  ? "border-[#c9a45c]/55 bg-gradient-to-b from-[#1a1712] to-[#11100e] shadow-[0_24px_60px_rgba(0,0,0,0.5)]"
                  : "border-[#c9a45c]/20 bg-[#11100e] hover:border-[#c9a45c]/48"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[10.5px] font-medium tracking-[0.26em] text-[#c9a45c] uppercase">
                    {offer.eyebrow}
                  </span>
                  {idx === 0 && (
                    <span className="rounded-sm bg-[#c9a45c]/16 px-2.5 py-1 text-[9.5px] font-semibold tracking-[0.2em] text-[#e6cb91] uppercase">
                      Signature
                    </span>
                  )}
                </div>

                <h3 className="mt-4 font-display text-3xl leading-[1.15] text-[#f5efe4]">
                  {offer.title}
                </h3>
                <p className="mt-2 font-display text-xl text-[#e6cb91]">{offer.priceNote}</p>
                <p className="mt-4 text-sm leading-[1.78] text-[#b6ada0]">{offer.description}</p>

                <ul className="mt-6 space-y-2.5 border-t border-[#c9a45c]/14 pt-6">
                  {offer.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-[13.5px] text-[#d5ccbe]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#c9a45c]" aria-hidden="true" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={offer.ctaHref}
                className={`mt-8 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm px-5 py-3 text-xs font-semibold tracking-[0.2em] uppercase transition-all ${
                  idx === 0
                    ? "bg-[#c9a45c] text-[#080808] hover:bg-[#e6cb91]"
                    : "border border-[#c9a45c]/40 text-[#e6cb91] hover:border-[#e6cb91] hover:bg-[#c9a45c]/10"
                }`}
              >
                <span>{offer.ctaLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </LuxuryReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
