"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";
import { STORY_PILLARS } from "@/data/restaurant";
import { LuxuryReveal, SectionHeading, LUXURY_EASE } from "./MotionPrimitives";

export function StorySection() {
  return (
    <section
      id="story"
      aria-labelledby="story-heading"
      className="relative overflow-hidden border-t border-[#c9a45c]/14 bg-[#080808] py-24 sm:py-32"
    >
      {/* Subtle warm radial glow behind imagery */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 -left-40 h-[520px] w-[520px] rounded-full bg-[#c9a45c]/[0.045] blur-[120px]"
      />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* 4. Brand Introduction + 5. Our Story */}
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeading
              align="left"
              eyebrow="Brand Introduction & Philosophy"
              title="An Ode to Patient Indian Gastronomy"
            />
            <span id="story-heading" className="sr-only">
              Our Story and Restaurant Philosophy
            </span>

            <LuxuryReveal delay={0.14} className="mt-7 space-y-5 text-[15.5px] leading-[1.85] text-[#b6ada0]">
              <p>
                Born from the reverence of Indian culinary heritage and shaped by contemporary
                architectural restraint, <strong className="font-medium text-[#f5efe4]">VAYORA DINING</strong>{" "}
                is a sanctuary where time slows over candlelight, hammered brass, and deeply
                layered vegetarian cuisine.
              </p>
              <p>
                Inspired by timeless traditions of heartfelt hospitality — where a meal is never
                merely ordered, but offered as an experience of grace — our kitchen elevates
                slow-simmered lentils, wild Himalayan morels, heirloom grains, and delicate
                saffron infusions into refined courses tailored for modern palates.
              </p>
            </LuxuryReveal>

            <LuxuryReveal delay={0.22} className="mt-9 flex flex-wrap items-center gap-8 border-t border-[#c9a45c]/18 pt-7">
              <div>
                <p className="font-display text-3xl text-[#e6cb91]">100%</p>
                <p className="mt-1 text-[11px] tracking-[0.2em] text-[#8b8275] uppercase">
                  Pure Vegetarian
                </p>
              </div>
              <div className="h-10 w-px bg-[#c9a45c]/18" aria-hidden="true" />
              <div>
                <p className="font-display text-3xl text-[#e6cb91]">24 hrs</p>
                <p className="mt-1 text-[11px] tracking-[0.2em] text-[#8b8275] uppercase">
                  Coal-Simmered Craft
                </p>
              </div>
              <div className="h-10 w-px bg-[#c9a45c]/18" aria-hidden="true" />
              <div>
                <p className="font-display text-3xl text-[#e6cb91]">7 Courses</p>
                <p className="mt-1 text-[11px] tracking-[0.2em] text-[#8b8275] uppercase">
                  Signature Tasting
                </p>
              </div>
            </LuxuryReveal>
          </div>

          {/* Editorial layered photography */}
          <div className="relative lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, clipPath: "inset(8% 0% 8% 0%)" }}
              whileInView={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 1.05, ease: LUXURY_EASE }}
              className="relative aspect-[4/3] w-full overflow-hidden rounded-sm border border-[#c9a45c]/22 bg-[#11100e]"
            >
              <Image
                src="/images/dish-gucchi-pulao.jpg"
                alt="Kashmiri Gucchi and Aged Saffron Pulao served in a carved matte black stone handi with hammered antique brass lid"
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="scroll-parallax-media object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#080808]/65 via-transparent to-transparent"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.85, delay: 0.25, ease: LUXURY_EASE }}
              className="mt-4 flex items-center justify-between rounded-sm border border-[#c9a45c]/22 bg-[#10100f]/95 px-6 py-4 sm:absolute sm:-bottom-8 sm:-left-8 sm:mt-0 sm:max-w-[300px] sm:flex-col sm:items-start sm:gap-2"
            >
              <div className="flex items-center gap-2 text-[#c9a45c]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="text-[10px] font-medium tracking-[0.26em] uppercase">
                  Kitchen Ethos
                </span>
              </div>
              <p className="font-display text-lg leading-snug text-[#f5efe4] italic sm:text-xl">
                &ldquo;True luxury is patience, aroma, and unhurried grace.&rdquo;
              </p>
            </motion.div>
          </div>
        </div>

        {/* Philosophy Pillars */}
        <div className="mt-24 grid gap-px overflow-hidden rounded-sm border border-[#c9a45c]/16 bg-[#c9a45c]/16 sm:grid-cols-2 lg:mt-32 lg:grid-cols-4">
          {STORY_PILLARS.map((pillar, idx) => (
            <LuxuryReveal
              key={pillar.number}
              delay={idx * 0.08}
              className="group bg-[#0c0c0b] p-7 transition-colors duration-500 hover:bg-[#131210]"
            >
              <span className="font-display text-3xl text-[#c9a45c]/75 transition-colors group-hover:text-[#e6cb91]">
                {pillar.number}
              </span>
              <h3 className="mt-4 font-display text-2xl font-medium text-[#f5efe4]">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-[1.75] text-[#a79e90]">{pillar.description}</p>
            </LuxuryReveal>
          ))}
        </div>

        {/* 6. Signature Dining Experience Banner */}
        <div className="mt-24 grid overflow-hidden rounded-sm border border-[#c9a45c]/22 bg-[#0f0e0d] lg:mt-32 lg:grid-cols-12">
          <div className="relative aspect-[4/3] lg:col-span-6 lg:aspect-auto lg:min-h-[430px]">
            <Image
              src="/images/dish-saffron-elixir.jpg"
              alt="Smoked Kesar and Vetiver Elixir glowing amber in crystal coupe glass with wisps of aromatic smoke"
              fill
              loading="lazy"
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#0f0e0d]/90 hidden lg:block"
            />
          </div>

          <div className="flex flex-col justify-center p-8 sm:p-12 lg:col-span-6 lg:p-14">
            <span className="text-[11px] font-medium tracking-[0.3em] text-[#c9a45c] uppercase">
              Signature Dining Experience
            </span>
            <h3 className="mt-4 font-display text-3xl leading-[1.15] text-[#f5efe4] sm:text-4xl lg:text-[2.75rem]">
              The Golden Arc <span className="text-gold-editorial italic">Evening Ritual</span>
            </h3>
            <p className="mt-5 text-[15px] leading-[1.8] text-[#b6ada0]">
              Settle beneath soft amber light as our team orchestrates a seven-course seasonal
              tasting menu — opening with smoked botanical elixirs, unfolding through sculptural
              small plates and charcoal-simmered heirloom mains, and concluding with delicate
              saffron confections.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a
                href="#reservations"
                className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-sm bg-[#c9a45c] px-6 py-3 text-xs font-semibold tracking-[0.2em] text-[#080808] uppercase transition-colors hover:bg-[#e6cb91]"
              >
                <span>Reserve This Ritual</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </a>
              <span className="text-xs tracking-[0.14em] text-[#c9a45c]">
                ₹4,200 per guest · Advance booking recommended
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
