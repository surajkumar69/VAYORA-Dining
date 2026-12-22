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

export function LuxuryReveal({ children, className = "", delay = 0, y = 26 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.85, delay, ease: LUXURY_EASE }}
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
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.65, ease: LUXURY_EASE }}
        className={`mb-4 flex items-center gap-3 ${isCenter ? "justify-center" : "justify-start"}`}
      >
        {isCenter && <span className="gold-rule w-10" aria-hidden="true" />}
        <span className="text-[11px] font-medium tracking-[0.28em] text-[#c9a45c] uppercase">
          {eyebrow}
        </span>
        <span
          className={isCenter ? "gold-rule w-10" : "gold-rule-left w-14"}
          aria-hidden="true"
        />
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.8, delay: 0.08, ease: LUXURY_EASE }}
        className="font-display text-4xl font-medium tracking-[0.015em] text-[#f5efe4] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
      >
        {title}
      </motion.h2>

      {description && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.75, delay: 0.16, ease: LUXURY_EASE }}
          className="mt-5 text-[15px] leading-[1.75] text-[#b6ada0] sm:text-base"
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
