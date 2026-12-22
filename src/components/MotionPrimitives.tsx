"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

export const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function LuxuryReveal({ children, className = "", delay = 0, y = 22 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.78, delay, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className = "",
}: SectionHeadingProps) {
  const isCenter = align === "center";

  return (
    <div
      className={`${
        isCenter ? "mx-auto max-w-2xl text-center" : "max-w-2xl text-left"
      } ${className}`}
    >
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.6, ease: LUXURY_EASE }}
        className={`mb-4 flex items-center gap-3 ${isCenter ? "justify-center" : "justify-start"}`}
      >
        {isCenter && <span className="gold-rule w-10" aria-hidden="true" />}
        <span className="text-[11px] font-semibold tracking-[0.28em] text-[#9a742e] uppercase">
          {eyebrow}
        </span>
        <span
          className={isCenter ? "gold-rule w-10" : "gold-rule-left w-14"}
          aria-hidden="true"
        />
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.75, delay: 0.06, ease: LUXURY_EASE }}
        className="font-display text-4xl font-medium tracking-[0.01em] text-[#231d17] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]"
      >
        {title}
      </motion.h2>

      {description && (
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.7, delay: 0.14, ease: LUXURY_EASE }}
          className="mt-5 text-[15.5px] leading-[1.78] text-[#5e564c] sm:text-base"
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}

interface PageHeroProps {
  eyebrow: string;
  title: string;
  accentWord?: string;
  description: string;
  breadcrumb: string;
}

export function PageHero({
  eyebrow,
  title,
  accentWord,
  description,
  breadcrumb,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-[#d4b572]/30 bg-gradient-to-b from-[#14110e] via-[#1a1612] to-[#12100e] py-16 sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[380px] w-[720px] -translate-x-1/2 rounded-full bg-[#c9a45c]/14 blur-[120px]"
      />
      <div className="relative mx-auto max-w-4xl px-6 text-center lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-5 text-[11px] tracking-[0.22em] text-[#a79c8d] uppercase">
          <span>Home</span>
          <span className="mx-2 text-[#d4b572]" aria-hidden="true">
            /
          </span>
          <span className="font-medium text-[#ebd298]">{breadcrumb}</span>
        </nav>

        <div className="mb-4 flex items-center justify-center gap-3">
          <span className="gold-rule w-10" aria-hidden="true" />
          <span className="text-[11px] font-semibold tracking-[0.3em] text-[#dfc282] uppercase">
            {eyebrow}
          </span>
          <span className="gold-rule w-10" aria-hidden="true" />
        </div>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.78, ease: LUXURY_EASE }}
          className="font-display text-5xl leading-[1.06] font-medium text-[#f8f2e7] sm:text-6xl lg:text-[4.25rem]"
        >
          {title}{" "}
          {accentWord && <span className="text-[#e7cc90] italic">{accentWord}</span>}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.12, ease: LUXURY_EASE }}
          className="mx-auto mt-6 max-w-2xl text-[15.5px] leading-[1.8] text-[#cbc1b1] sm:text-[17px]"
        >
          {description}
        </motion.p>
      </div>
    </section>
  );
}
