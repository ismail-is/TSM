"use client";

import { m, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

interface FadeInSectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  delay?: number;
}

/**
 * Pure GPU-composited fade + 12px rise reveal (opacity + transform only for silky 60fps mobile speed).
 */
export function FadeInSection({
  children,
  className = "",
  id,
  delay = 0,
}: FadeInSectionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <m.div
      id={id}
      data-motion-reveal
      initial={prefersReduced ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.3,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </m.div>
  );
}
