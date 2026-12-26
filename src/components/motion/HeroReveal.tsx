"use client";

import { m, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.26,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

export function HeroRevealGroup({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <m.div
      variants={containerVariants}
      initial={prefersReduced ? false : "hidden"}
      animate="visible"
      className={className}
    >
      {children}
    </m.div>
  );
}

export function HeroRevealItem({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <m.div data-motion-reveal variants={itemVariants} className={className}>
      {children}
    </m.div>
  );
}
