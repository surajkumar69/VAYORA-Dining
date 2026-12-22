"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { CalendarDays, Gift, UtensilsCrossed } from "lucide-react";
import { RESTAURANT } from "@/data/restaurant";
import { LUXURY_EASE } from "./MotionPrimitives";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const cardY = useTransform(scrollYProgress, [0, 1], ["0%", "-3%"]);

  return (
    <section
      ref={sectionRef}
      aria-label="Welcome to VAYORA DINING"
      className="relative overflow-hidden border-b border-[#c9a96e]/28 bg-[#171411]"
    >
      {/* Atmospheric Background Ambience with Gentle Parallax */}
      <motion.div
        style={{ y: bgY }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -top-6 -bottom-10 will-change-transform"
      >
        <Image
          src="/images/gallery-catering.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-22"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#171411] via-[#171411]/92 to-[#171411]/72" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#171411] via-transparent to-[#171411]/65" />
      </motion.div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-[8%] h-[380px] w-[380px] rounded-full bg-[#c9a96e]/14 blur-[120px]"
      />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-16">
        {/* Left Editorial Typography Column */}
        <div className="flex min-w-0 flex-col items-start lg:col-span-6">
          <motion.div
            initial={{ opacity: 0.9, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: LUXURY_EASE }}
            className="mb-4 flex max-w-full items-center gap-3"
          >
            <span className="gold-rule-left w-8 shrink-0 sm:w-10" aria-hidden="true" />
            <span className="text-[10.5px] font-semibold tracking-[0.22em] text-[#dfc38e] uppercase sm:text-[11px] sm:tracking-[0.28em]">
              {RESTAURANT.tagline} · {RESTAURANT.contact.city}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0.92, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: LUXURY_EASE }}
            className="font-display text-[2.45rem] leading-[1.06] font-normal tracking-[0.005em] text-[#f7f2e9] sm:text-5xl lg:text-[4.15rem]"
          >
            Where Heritage Meets{" "}
            <span className="text-gold-dark block italic sm:inline">
              Light &amp; Obsidian
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0.9, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: LUXURY_EASE }}
            className="mt-5 max-w-xl text-[15px] leading-[1.78] font-light text-[#d6ccbe] sm:text-[16px]"
          >
            {RESTAURANT.heroSubheadline}
          </motion.p>

          {/* Primary CTAs — Immediately Visible & Balanced */}
          <div className="mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
            <Link
              href="/menu"
              className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm bg-[#c9a96e] px-5 text-[11.5px] font-semibold tracking-[0.16em] text-[#171411] uppercase shadow-[0_12px_30px_rgba(201,169,110,0.28)] transition-all duration-300 hover:bg-[#e5cc99] sm:w-auto"
            >
              <UtensilsCrossed className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
              <span className="whitespace-nowrap">Explore Our Menu</span>
            </Link>

            <Link
              href="/reservations"
              className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm border border-[#c9a96e]/70 bg-white/[0.06] px-5 text-[11.5px] font-semibold tracking-[0.16em] text-[#f7f2e9] uppercase backdrop-blur-sm transition-all duration-300 hover:border-[#e5cc99] hover:bg-white/[0.12] sm:w-auto"
            >
              <CalendarDays className="h-4 w-4 shrink-0 text-[#e5cc99] transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
              <span className="whitespace-nowrap">Reserve a Table</span>
            </Link>

            <Link
              href="/gift-vouchers"
              className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm border border-[#e5cc99]/80 bg-[#c9a96e]/22 px-5 text-[11.5px] font-semibold tracking-[0.16em] text-[#f8e7c2] uppercase shadow-[0_8px_24px_rgba(201,169,110,0.16)] backdrop-blur-sm transition-all duration-300 hover:bg-[#c9a96e] hover:text-[#171411] sm:w-auto"
            >
              <Gift className="h-4 w-4 shrink-0 text-[#e5cc99] transition-transform duration-300 group-hover:scale-110 group-hover:text-[#171411]" aria-hidden="true" />
              <span className="whitespace-nowrap">Gift Vouchers</span>
            </Link>
          </div>

          {/* Subtle Editorial Trust Details */}
          <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/14 pt-5 text-[10.5px] font-medium tracking-[0.18em] text-[#c8bdb0] uppercase">
            <span>Vegetarian &amp; Non-Vegetarian</span>
            <span className="h-1 w-1 rounded-full bg-[#c9a96e]" aria-hidden="true" />
            <span>Seven-Course Tasting</span>
            <span className="h-1 w-1 rounded-full bg-[#c9a96e]" aria-hidden="true" />
            <span>Gift Vouchers in USD</span>
          </div>
        </div>

        {/* Right Editorial Layered Culinary Frame */}
        <motion.div
          style={{ y: cardY }}
          initial={{ opacity: 0.9, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: LUXURY_EASE }}
          className="relative min-w-0 lg:col-span-6 will-change-transform"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-2.5 -right-2.5 hidden h-full w-full rounded-sm border border-[#c9a96e]/30 sm:block"
          />

          <div className="relative overflow-hidden rounded-sm border border-[#c9a96e]/42 bg-[#29231d] p-2.5 shadow-[0_28px_64px_rgba(0,0,0,0.52)] sm:p-3">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-[#171411]">
              <Image
                src="/images/gallery-catering.jpg"
                alt="Candlelit luxury dining hall with hammered antique brass vessels and ivory orchids at VAYORA DINING"
                fill
                priority
                fetchPriority="high"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#171411]/65 via-transparent to-transparent"
              />
            </div>

            <div className="mt-2.5 flex items-center justify-between gap-4 border-t border-[#c9a96e]/22 px-1 pt-2.5 sm:px-2">
              <div className="min-w-0">
                <p className="text-[10px] font-semibold tracking-[0.24em] text-[#dfc38e] uppercase">
                  Evening Service · {RESTAURANT.contact.locationName}
                </p>
                <p className="mt-0.5 truncate font-display text-lg text-[#f7f2e9] sm:text-[1.3rem]">
                  The Golden Arc Tasting Ritual
                </p>
              </div>
              <div className="relative hidden h-12 w-16 shrink-0 overflow-hidden rounded-sm border border-[#c9a96e]/45 sm:block">
                <Image
                  src="/images/dish-paneer-roulade.jpg"
                  alt="Signature Malai Paneer Roulade plated in saffron sauce"
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
