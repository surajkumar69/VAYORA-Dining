"use client";

import { ChevronDown, Quote, Star } from "lucide-react";
import { FAQS, TESTIMONIALS } from "@/data/restaurant";
import { LuxuryReveal, SectionHeading } from "./MotionPrimitives";

export function TestimonialsFaqSection() {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="relative border-t border-[#c9a45c]/14 bg-[#080808] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* 16. Customer Testimonials */}
        <SectionHeading
          eyebrow="Guest Impressions"
          title="Words from the Table"
          description="Reflections shared after evenings of slow-simmered heritage, candlelight, and quiet hospitality."
        />
        <span id="reviews-heading" className="sr-only">
          Customer Testimonials and Frequently Asked Questions
        </span>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {TESTIMONIALS.map((item, idx) => (
            <LuxuryReveal
              key={item.id}
              delay={idx * 0.1}
              className="flex flex-col justify-between rounded-sm border border-[#c9a45c]/20 bg-[#10100f] p-8 transition-colors hover:border-[#c9a45c]/45"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1" aria-label={`${item.rating} out of 5 stars`}>
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-3.5 w-3.5 fill-[#c9a45c] text-[#c9a45c]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <Quote className="h-6 w-6 text-[#c9a45c]/35" aria-hidden="true" />
                </div>

                <blockquote className="mt-6 font-display text-[1.35rem] leading-[1.48] text-[#f5efe4] italic">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <div className="mt-7 border-t border-[#c9a45c]/14 pt-4">
                <p className="text-sm font-medium tracking-[0.06em] text-[#e6cb91]">
                  {item.guestName}
                </p>
                <p className="mt-0.5 text-[11px] tracking-[0.14em] text-[#8b8275] uppercase">
                  {item.occasion}
                </p>
              </div>
            </LuxuryReveal>
          ))}
        </div>

        {/* Frequently Asked Questions */}
        <div className="gold-rule my-20 sm:my-24" aria-hidden="true" />

        <div className="mx-auto max-w-3xl">
          <SectionHeading
            eyebrow="Concierge Notes"
            title="Frequently Asked Questions"
          />

          <div className="mt-12 divide-y divide-[#c9a45c]/18 border-y border-[#c9a45c]/18">
            {FAQS.map((faq) => (
              <details key={faq.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-xl text-[#f5efe4] transition-colors hover:text-[#e6cb91] sm:text-2xl [&::-webkit-details-marker]:hidden">
                  <span>{faq.question}</span>
                  <ChevronDown
                    className="h-5 w-5 shrink-0 text-[#c9a45c] transition-transform duration-300 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3 pr-8 text-sm leading-[1.8] text-[#b6ada0]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
