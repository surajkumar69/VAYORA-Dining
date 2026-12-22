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
  const cardY = useTransform(scrollYProgress, [0, 1], ["0%", "-4%"]);

  return (
    <section
      ref={sectionRef}
      aria-label="Welcome to VAYORA DINING"
      className="relative overflow-hidden border-b border-[#c9a96e]/28 bg-[#171411]"
    >
      {/* Atmospheric Full-Bleed Background Ambience with Gentle Parallax */}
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

      {/* Subtle Warm Gold Corner Accent Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-[8%] h-[420px] w-[420px] rounded-full bg-[#c9a96e]/14 blur-[120px]"
      />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-5 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-14 lg:px-8 lg:py-24">
        {/* Left Editorial Typography Column */}
        <div className="flex flex-col items-start lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: LUXURY_EASE }}
            className="mb-5 flex items-center gap-3"
          >
            <span className="gold-rule-left w-10" aria-hidden="true" />
            <span className="text-[11px] font-semibold tracking-[0.3em] text-[#dfc38e] uppercase">
              {RESTAURANT.tagline} · {RESTAURANT.contact.city}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: LUXURY_EASE }}
            className="font-display text-[2.85rem] leading-[1.06] font-normal tracking-[0.005em] text-[#f7f2e9] sm:text-6xl lg:text-[4.5rem]"
          >
            Where Heritage Meets{" "}
            <span className="text-gold-dark block italic sm:inline">
              Light &amp; Obsidian
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.24, ease: LUXURY_EASE }}
            className="mt-6 max-w-xl text-[15.5px] leading-[1.82] font-light text-[#d2c8ba] sm:text-[16.5px]"
          >
            {RESTAURANT.heroSubheadline}
          </motion.p>

          {/* Primary CTAs — Menu, Reservations & Gift Vouchers */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.36, ease: LUXURY_EASE }}
            className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap"
          >
            <Link
              href="/menu"
              className="group inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-sm bg-[#c9a96e] px-6 text-xs font-semibold tracking-[0.18em] text-[#171411] uppercase shadow-[0_14px_34px_rgba(201,169,110,0.24)] transition-all duration-300 hover:bg-[#e5cc99] sm:w-auto"
            >
              <UtensilsCrossed className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
              <span>Explore Our Menu</span>
            </Link>

            <Link
              href="/reservations"
              className="group inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-sm border border-[#c9a96e]/60 bg-white/[0.04] px-6 text-xs font-semibold tracking-[0.18em] text-[#f7f2e9] uppercase backdrop-blur-sm transition-all duration-300 hover:border-[#e5cc99] hover:bg-white/[0.1] sm:w-auto"
            >
              <CalendarDays className="h-4 w-4 text-[#dfc38e] transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
              <span>Reserve a Table</span>
            </Link>

            <Link
              href="/gift-vouchers"
              className="group inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-sm border border-[#c9a96e]/45 bg-[#c9a96e]/12 px-6 text-xs font-semibold tracking-[0.18em] text-[#e5cc99] uppercase backdrop-blur-sm transition-all duration-300 hover:border-[#e5cc99] hover:bg-[#c9a96e] hover:text-[#171411] sm:w-auto"
            >
              <Gift className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
              <span>Gift Vouchers</span>
            </Link>
          </motion.div>

          {/* Subtle Editorial Trust Details */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.55 }}
            className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/12 pt-6 text-[11px] font-medium tracking-[0.18em] text-[#bdb1a0] uppercase"
          >
            <span>100% Vegetarian</span>
            <span className="h-1 w-1 rounded-full bg-[#c9a96e]" aria-hidden="true" />
            <span>Seven-Course Tasting</span>
            <span className="h-1 w-1 rounded-full bg-[#c9a96e]" aria-hidden="true" />
            <span>Jain &amp; Vegan Care</span>
          </motion.div>
        </div>

        {/* Right Editorial Layered Culinary Frame */}
        <motion.div
          style={{ y: cardY }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.18, ease: LUXURY_EASE }}
          className="relative lg:col-span-6 will-change-transform"
        >
          {/* Decorative Hairline Outer Frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-3 -right-3 hidden h-full w-full rounded-sm border border-[#c9a96e]/30 sm:block"
          />

          <div className="relative overflow-hidden rounded-sm border border-[#c9a96e]/42 bg-[#29231d] p-2.5 shadow-[0_32px_74px_rgba(0,0,0,0.55)] sm:p-3.5">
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

            {/* Layered Plated Food Inset on Tablet/Desktop */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.45, ease: LUXURY_EASE }}
              className="mt-3 flex items-center justify-between gap-4 border-t border-[#c9a96e]/22 px-1 pt-3 sm:px-2"
            >
              <div>
                <p className="text-[10px] font-semibold tracking-[0.26em] text-[#dfc38e] uppercase">
                  Evening Service · {RESTAURANT.contact.locationName}
                </p>
                <p className="mt-0.5 font-display text-xl text-[#f7f2e9] sm:text-[1.4rem]">
                  The Golden Arc Tasting Ritual
                </p>
              </div>
              <div className="relative hidden h-14 w-20 shrink-0 overflow-hidden rounded-sm border border-[#c9a96e]/45 sm:block">
                <Image
                  src="/images/dish-paneer-roulade.jpg"
                  alt="Signature Malai Paneer Roulade plated in saffron sauce"
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
