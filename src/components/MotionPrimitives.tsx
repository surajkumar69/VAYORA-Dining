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

export function LuxuryReveal({ children, className = "", delay = 0, y = 20 }: RevealProps) {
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
  tone?: "light" | "dark";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  tone = "light",
  className = "",
}: SectionHeadingProps) {
  const isCenter = align === "center";
  const isDark = tone === "dark";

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
        <span
          className={`text-[11px] font-semibold tracking-[0.28em] uppercase ${
            isDark ? "text-[#dfc38e]" : "text-[#967236]"
          }`}
        >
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
        className={`font-display text-4xl font-medium tracking-[0.01em] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08] ${
          isDark ? "text-[#f7f2e9]" : "text-[#171411]"
        }`}
      >
        {title}
      </motion.h2>

      {description && (
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.7, delay: 0.14, ease: LUXURY_EASE }}
          className={`mt-5 text-[15.5px] leading-[1.8] sm:text-base ${
            isDark ? "text-[#c8bdb0]" : "text-[#4e453b]"
          }`}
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
    <section className="relative overflow-hidden border-b border-[#c9a96e]/30 bg-gradient-to-b from-[#171411] via-[#211c17] to-[#171411] py-16 sm:py-22 lg:py-26">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-[380px] w-[720px] -translate-x-1/2 rounded-full bg-[#c9a96e]/14 blur-[120px]"
      />
      <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-5 text-[11px] tracking-[0.22em] text-[#b4a897] uppercase">
          <span>Home</span>
          <span className="mx-2 text-[#c9a96e]" aria-hidden="true">
            /
          </span>
          <span className="font-medium text-[#e4cc9d]">{breadcrumb}</span>
        </nav>

        <div className="mb-4 flex items-center justify-center gap-3">
          <span className="gold-rule w-10" aria-hidden="true" />
          <span className="text-[11px] font-semibold tracking-[0.3em] text-[#dfc38e] uppercase">
            {eyebrow}
          </span>
          <span className="gold-rule w-10" aria-hidden="true" />
        </div>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.78, ease: LUXURY_EASE }}
          className="font-display text-[2.7rem] leading-[1.08] font-medium text-[#f7f2e9] sm:text-6xl lg:text-[4.25rem]"
        >
          {title}{" "}
          {accentWord && <span className="text-gold-dark italic">{accentWord}</span>}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.12, ease: LUXURY_EASE }}
          className="mx-auto mt-6 max-w-2xl text-[15px] leading-[1.82] text-[#cec4b6] sm:text-[17px]"
        >
          {description}
        </motion.p>
      </div>
    </section>
  );
}
