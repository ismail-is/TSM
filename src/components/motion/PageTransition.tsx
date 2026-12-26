"use client";

import { usePathname } from "next/navigation";
import { m, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

/**
 * Ultra-fast GPU page enter transition on route change (200ms transform + opacity only).
 * Never blocks SSR readability and disables cleanly under prefers-reduced-motion.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();

  return (
    <m.div
      key={pathname}
      initial={prefersReduced ? false : { opacity: 0.92, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="flex-1"
    >
      {children}
    </m.div>
  );
}
