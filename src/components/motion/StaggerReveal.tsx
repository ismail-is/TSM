"use client";

import { m, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

const EASE = [0.16, 1, 0.3, 1] as const;

export function StaggerContainer({
  children,
  className = "",
  stagger = 0.045,
  delay = 0,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
  as?: "div" | "ul" | "ol" | "dl";
}) {
  const prefersReduced = useReducedMotion();
  const variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  };

  const Component = m[as];

  return (
    <Component
      variants={variants}
      initial={prefersReduced ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: "some" }}
      className={className}
    >
      {children}
    </Component>
  );
}

export function StaggerItem({
  children,
  className = "",
  as = "div",
  y = 12,
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "li" | "article";
  y?: number;
}) {
  const variants = {
    hidden: { opacity: 0, y, scale: 0.99 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.28, ease: EASE },
    },
  };

  const Component = m[as];

  return (
    <Component data-motion-reveal variants={variants} className={className}>
      {children}
    </Component>
  );
}

/**
 * Crisp heading + subtitle GPU transform reveal (12px once on viewport enter).
 */
export function HeadingReveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <m.div
      data-motion-reveal
      initial={prefersReduced ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.3, ease: EASE }}
      className={className}
    >
      {children}
    </m.div>
  );
}
