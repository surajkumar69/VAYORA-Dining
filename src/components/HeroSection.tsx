"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDown, CalendarDays, UtensilsCrossed } from "lucide-react";
import { RESTAURANT } from "@/data/restaurant";
import { VayoraLogo } from "./VayoraLogo";
import { LUXURY_EASE } from "./MotionPrimitives";

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const mediaY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.15]);

  return (
    <section
      id="top"
      ref={heroRef}
      aria-label="Welcome to VAYORA DINING"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-[#080808] pt-28 pb-20 sm:pt-36"
    >
      {/* Full-bleed atmospheric background photograph with subtle parallax */}
      <motion.div
        style={{ y: mediaY }}
        className="absolute inset-0 -top-6 -bottom-16 will-change-transform"
      >
        <Image
          src="/images/gallery-catering.jpg"
          alt="Candlelit luxury dining hall with hammered brass vessels, ivory orchids, and black marble table at VAYORA DINING"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-center opacity-55"
        />
        {/* Deep matte obsidian architectural overlays for crisp legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_50%_46%,rgba(8,8,8,0.62)_0%,rgba(8,8,8,0.88)_65%,#080808_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#080808]/85 via-transparent to-[#080808]"
        />
      </motion.div>

      {/* Subtle architectural corner hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-5 hidden border border-[#c9a45c]/12 sm:block lg:inset-8"
      />

      {/* Centered Editorial Hero Composition */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 text-center"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.05, ease: LUXURY_EASE }}
          className="mb-3"
        >
          <VayoraLogo size="hero" priority />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.2, ease: LUXURY_EASE }}
          className="mb-5 flex items-center gap-3"
        >
          <span className="gold-rule w-8 sm:w-14" aria-hidden="true" />
          <span className="text-[11px] font-medium tracking-[0.34em] text-[#e6cb91] uppercase sm:text-xs">
            {RESTAURANT.tagline}
          </span>
          <span className="gold-rule w-8 sm:w-14" aria-hidden="true" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.34, ease: LUXURY_EASE }}
          className="font-display text-[2.75rem] leading-[1.06] font-normal tracking-[0.015em] text-[#f5efe4] sm:text-6xl lg:text-[4.85rem]"
        >
          Where Heritage Meets{" "}
          <span className="text-gold-editorial italic">Silence &amp; Gold</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5, ease: LUXURY_EASE }}
          className="mt-6 max-w-2xl text-[15px] leading-[1.8] font-light text-[#d5ccbe] sm:text-[17px]"
        >
          {RESTAURANT.heroSubheadline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.65, ease: LUXURY_EASE }}
          className="mt-10 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row"
        >
          <a
            href="#reservations"
            className="group inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-sm bg-[#c9a45c] px-8 py-3.5 text-xs font-semibold tracking-[0.22em] text-[#080808] uppercase transition-all duration-300 hover:bg-[#e6cb91] sm:w-auto"
          >
            <CalendarDays className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
            <span>Reserve a Table</span>
          </a>

          <a
            href="#menu"
            className="group inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-sm border border-[#c9a45c]/50 bg-[#0d0c0a]/60 px-8 py-3.5 text-xs font-medium tracking-[0.22em] text-[#f5efe4] uppercase backdrop-blur-sm transition-all duration-300 hover:border-[#e6cb91] hover:bg-[#c9a45c]/12 sm:w-auto"
          >
            <UtensilsCrossed className="h-4 w-4 text-[#c9a45c] transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
            <span>Explore Menu</span>
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[11px] tracking-[0.22em] text-[#a79e90] uppercase"
        >
          <span>100% Vegetarian Kitchen</span>
          <span className="h-1 w-1 rounded-full bg-[#c9a45c]/60" aria-hidden="true" />
          <span>Seven-Course Tasting</span>
          <span className="h-1 w-1 rounded-full bg-[#c9a45c]/60" aria-hidden="true" />
          <span>Jain &amp; Vegan Adaptations</span>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.a
        href="#story"
        aria-label="Scroll to our story"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.9 }}
        className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[#c9a45c]/80 transition-colors hover:text-[#e6cb91]"
      >
        <span className="text-[9.5px] tracking-[0.32em] uppercase">Scroll</span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
        </motion.span>
      </motion.a>
    </section>
  );
}
