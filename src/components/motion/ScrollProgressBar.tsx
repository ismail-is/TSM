"use client";

import { m, useScroll, useSpring } from "motion/react";

/**
 * Subtle 2px brand-red reading progress indicator along the bottom edge of the sticky Header.
 * Hidden via CSS under prefers-reduced-motion so SSR and client trees always match.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <m.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-brand-red motion-reduce:hidden"
    />
  );
}
