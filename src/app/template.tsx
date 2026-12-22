"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { LUXURY_EASE } from "@/components/MotionPrimitives";

export default function Template({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: LUXURY_EASE }}
    >
      {children}
    </motion.div>
  );
}
